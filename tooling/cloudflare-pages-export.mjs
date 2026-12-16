import { copyFile, cp, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

export const MAXIMUM_PAGES_FILES = 2_000;
export const MAXIMUM_PAGES_BYTES = 500 * 1024 * 1024;
export const MAXIMUM_PAGE_FILE_BYTES = 20 * 1024 * 1024;

export function isDynamicEntityDirectory(path) {
  const segments = path.split(sep);
  if (segments[0] === "jobs") return segments.length === 2;
  if (["authors", "users"].includes(segments[0])) return segments.length === 2;
  if (["communities", "community"].includes(segments[0])) return segments.length === 3;
  return false;
}

export async function prepareCloudflarePagesExport({
  source,
  target,
  maximumFiles = MAXIMUM_PAGES_FILES,
  maximumBytes = MAXIMUM_PAGES_BYTES,
  maximumFileBytes = MAXIMUM_PAGE_FILE_BYTES,
}) {
  const sourceRoot = resolve(source);
  const targetRoot = resolve(target);
  await rm(targetRoot, { recursive: true, force: true });
  await mkdir(targetRoot, { recursive: true });
  await cp(sourceRoot, targetRoot, {
    recursive: true,
    filter: async (sourcePath) => {
      const path = relative(sourceRoot, sourcePath);
      if (!path) return true;
      const metadata = await stat(sourcePath);
      return !metadata.isDirectory() || !isDynamicEntityDirectory(path);
    },
  });

  // Metadata is personalized by the publishing Worker, but the body must
  // resolve the requested URL instead of hydrating an unrelated entity.
  for (const [route, shell] of [
    ["jobs", "jobs"],
    ["authors", "entity/author"],
    ["users", "entity/author"],
    ["communities", "entity/community"],
    ["community", "entity/community"],
  ]) {
    const aliasDirectory = resolve(targetRoot, "route-indexes", route);
    await mkdir(aliasDirectory, { recursive: true });
    await copyFile(
      resolve(sourceRoot, shell, "index.html"),
      resolve(aliasDirectory, "index.html"),
    );
  }

  // Listing rewrites retain their own index, separate from entity shells.
  for (const route of ["authors", "users", "communities", "community"]) {
    const listingDirectory = resolve(targetRoot, "listing-indexes", route);
    await mkdir(listingDirectory, { recursive: true });
    await copyFile(
      resolve(sourceRoot, route, "index.html"),
      resolve(listingDirectory, "index.html"),
    );
  }

  // The generic shells must stay noindex for missing or expired entities.
  const sitemap = await readFile(resolve(sourceRoot, "sitemap.xml"), "utf8").catch((error) => {
    if (error.code === "ENOENT") return "";
    throw error;
  });
  const published = Array.from(
    sitemap.matchAll(/<loc>https:\/\/openings\.dev(\/(?:jobs|authors|communities)\/[^<]+)<\/loc>/gu),
    ([, path]) => path.replace(/\/$/u, ""),
  );
  await writeFile(resolve(targetRoot, "_worker.js"), `${pagesWorkerSource(published)}\n`, "utf8");

  const files = await collectFiles(targetRoot);
  if (files.length > maximumFiles) {
    throw new Error(
      `Cloudflare Pages shell has ${String(files.length)} files; limit is ${String(maximumFiles)}`,
    );
  }

  let totalBytes = 0;
  for (const file of files) {
    const metadata = await stat(file);
    totalBytes += metadata.size;
    if (metadata.size > maximumFileBytes) {
      throw new Error(`Cloudflare Pages file exceeds 25 MiB: ${relative(targetRoot, file)}`);
    }
  }

  if (totalBytes > maximumBytes) {
    throw new Error(
      `Cloudflare Pages shell has ${String(totalBytes)} bytes; limit is ${String(maximumBytes)}`,
    );
  }

  return { fileCount: files.length, totalBytes };
}

export function pagesWorkerSource(published = []) {
  return `const PLATFORM_ORIGIN = "https://publishing-platform-production.business-850.workers.dev";
const ENTITY_ROUTE = /^\\/(?:jobs\\/[^/]+|(?:authors|users)\\/[^/]+|(?:communities|community)\\/[^/]+\\/[^/]+)\\/?$/u;

const published = new Set(${JSON.stringify(published)});

// Keep withdrawn listings and social media off the public site, including cached origin responses.
const withdrawnJobs = new Set([
  "ba864e8bef6db004daabd3eec7f5e3af56cd171dbe5b50b6912deb3f65a3c8f9",
  "daaef9904b9b9f49311adedc82a18dfe1fa8851bbebaf69da1f85ec60a4e7efd",
  "ce6c6b8d7982e1bff6db12de8426dc98fa7a619eca9d387cc0e5b64feb128730",
]);

async function isWithdrawn(path) {
  let route;
  try { route = decodeURIComponent(path); } catch { return false; }
  const parts = route.split("/").filter(Boolean);
  if (parts[0] !== "jobs" || !parts[1]?.startsWith("gh_")) return false;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(parts[1]));
  const key = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  return withdrawnJobs.has(key);
}

function withEntityMetadata(response, path) {
  if (!published.has(path) || response.status !== 200 ||
      !response.headers.get("content-type")?.includes("text/html")) return response;

  const canonical = "https://openings.dev" + path + "/";
  // Keep Next.js hydration from restoring the generic shell metadata.
  const quoted = (value) => JSON.stringify(JSON.stringify(value)).slice(1, -1);
  let inline = "";
  const flight = {
    text(chunk) {
      inline += chunk.text;
      if (!chunk.lastInTextNode) {
        chunk.remove();
        return;
      }
      let content = inline;
      inline = "";
      if (content.includes("self.__next_f.push")) {
        const robots = quoted({ name: "robots", content: "noindex, follow" });
        content = content.replaceAll(robots, quoted({ name: "robots", content: "index, follow" }));
        for (const route of ["entity/author/", "entity/community/", "jobs/", ""]) {
          const link = quoted({ rel: "canonical", href: "https://openings.dev/" + route });
          content = content.replaceAll(link, quoted({ rel: "canonical", href: canonical }));
        }
      }
      chunk.replace(content, { html: true });
    },
  };
  const rewritten = new HTMLRewriter()
    .on("script:not([src])", flight)
    .on('meta[name="robots"]', { element(el) { el.setAttribute("content", "index, follow"); } })
    .on('link[rel="canonical"]', { element(el) { el.remove(); } })
    .on('head', { element(el) {
      el.append('<link rel="canonical" href="' + canonical + '">', { html: true });
    } })
    .transform(response);
  const result = new Response(rewritten.body, rewritten);
  result.headers.delete("X-Robots-Tag");
  return result;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.endsWith("/") ? url.pathname.slice(0, -1) : url.pathname;
    if (await isWithdrawn(path)) {
      return new Response("Gone", { status: 410, headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      } });
    }
    if (ENTITY_ROUTE.test(url.pathname)) {
      const target = new URL(\`/web/openings\${url.pathname}\`, PLATFORM_ORIGIN);
      try {
        const response = await fetch(new Request(target, request));
        if (response.ok) return withEntityMetadata(response, path);
      } catch {
        // The static client shell remains the availability fallback.
      }
    }
    const response = await env.ASSETS.fetch(request);
    return ENTITY_ROUTE.test(url.pathname) ? withEntityMetadata(response, path) : response;
  },
};`;
}

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? collectFiles(path) : [path];
  }));
  return nested.flat();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await prepareCloudflarePagesExport({
    source: "out",
    target: ".cloudflare/pages-production",
  });
  console.log(
    `Prepared Cloudflare Pages shell: ${String(result.fileCount)} files, ${String(result.totalBytes)} bytes.`,
  );
}
