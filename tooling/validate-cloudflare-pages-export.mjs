import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, copyFile, mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { pagesWorkerSource, prepareCloudflarePagesExport } from "./cloudflare-pages-export.mjs";
import { routeListing } from "./listing-visibility.mjs";

const root = await mkdtemp(join(tmpdir(), "openings-pages-export-"));
const source = join(root, "out");
const target = join(root, "preview");

try {
  await mkdir(join(source, "_next", "static"), { recursive: true });
  await mkdir(join(source, "jobs", "job-123"), { recursive: true });
  await mkdir(join(source, "authors", "alice"), { recursive: true });
  await mkdir(join(source, "users", "alice"), { recursive: true });
  await mkdir(join(source, "communities", "acme", "jobs"), { recursive: true });
  await mkdir(join(source, "community", "acme", "jobs"), { recursive: true });
  await mkdir(join(source, "entity", "author"), { recursive: true });
  await mkdir(join(source, "entity", "community"), { recursive: true });
  await writeFile(join(source, "entity", "author", "index.html"), "runtime-author-shell");
  await writeFile(join(source, "entity", "community", "index.html"), "runtime-community-shell");
  await writeFile(join(source, "index.html"), "home");
  await writeFile(join(source, "_next", "static", "app.js"), "asset");
  await copyFile(new URL("../public/_routes.json", import.meta.url), join(source, "_routes.json"));
  await writeFile(join(source, "jobs", "index.html"), "job-shell");
  await writeFile(join(source, "jobs", "job-123", "index.html"), "job");
  await writeFile(join(source, "authors", "index.html"), "authors");
  await writeFile(join(source, "authors", "alice", "index.html"), "author");
  await writeFile(join(source, "users", "index.html"), "users");
  await writeFile(join(source, "users", "alice", "index.html"), "user");
  await writeFile(join(source, "communities", "index.html"), "communities");
  await writeFile(join(source, "communities", "acme", "jobs", "index.html"), "community");
  await writeFile(join(source, "community", "index.html"), "community-index");
  await writeFile(join(source, "community", "acme", "jobs", "index.html"), "legacy-community");

  const result = await prepareCloudflarePagesExport({ source, target, maximumFiles: 20_000 });

  for (const [route, expected] of [
    ["authors", "authors"],
    ["users", "users"],
    ["communities", "communities"],
    ["community", "community-index"],
  ]) {
    assert.equal(
      await readFile(join(target, "listing-indexes", route, "index.html"), "utf8"),
      expected,
      `${route} listing must not serve a representative entity profile`,
    );
  }
  const redirects = await readFile(new URL("../public/_redirects", import.meta.url), "utf8");
  for (const route of ["authors", "users", "communities", "community"]) {
    assert.ok(redirects.includes(`/${route}/ /listing-indexes/${route}/ 200`));
  }
  assert.equal(result.fileCount, 20);
  const routes = JSON.parse(await readFile(join(target, "_routes.json"), "utf8"));
  assert.equal(routes.version, 1);
  assert.deepEqual(routes.include, ["/*"], "All paths must retain listing visibility checks by default");
  assert.ok(routes.exclude.includes("/_next/static/*"));
  for (const path of routes.exclude) {
    if (path === "/_next/static/*") continue;
    assert.match(path, /^\/[a-z-]+\.(?:svg|png|ico)$/u, "Only fixed root brand assets can bypass the Worker");
    await access(new URL("../public" + path, import.meta.url));
  }
  await assert.rejects(
    prepareCloudflarePagesExport({ source, target: join(root, "tiny"), maximumFileBytes: 4 }),
    /limit is 4 bytes/u,
  );
  assert.equal(await readFile(join(target, "index.html"), "utf8"), "home");
  assert.equal(await readFile(join(target, "_next", "static", "app.js"), "utf8"), "asset");
  assert.equal(await readFile(join(target, "authors", "index.html"), "utf8"), "authors");
  assert.equal(await readFile(join(target, "users", "index.html"), "utf8"), "users");
  assert.equal(await readFile(join(target, "communities", "index.html"), "utf8"), "communities");
  assert.equal(await readFile(join(target, "community", "index.html"), "utf8"), "community-index");
  assert.equal(await readFile(join(target, "jobs", "index.html"), "utf8"), "job-shell");
  const worker = await readFile(join(target, "_worker.js"), "utf8");
  assert.match(worker, /publishing-platform-production\.business-850\.workers\.dev/u);
  assert.doesNotMatch(worker, /publishing-platform-staging/u);
  assert.match(worker, /\/web\/openings/u);
  assert.match(worker, /env\.ASSETS\.fetch/u);
  assert.match(worker, /response\.ok/u);
  assert.match(worker, /catch/u);
  for (const [route, expected] of [
    ["jobs", "job-shell"],
    ["authors", "runtime-author-shell"],
    ["users", "runtime-author-shell"],
    ["communities", "runtime-community-shell"],
    ["community", "runtime-community-shell"],
  ]) {
    assert.equal(await readFile(join(target, "route-indexes", route, "index.html"), "utf8"), expected,
      `${route} must resolve the requested URL at runtime, never hydrate a representative entity`);
  }
  await assert.rejects(access(join(target, "jobs", "job-123", "index.html")));
  await assert.rejects(access(join(target, "authors", "alice", "index.html")));
  await assert.rejects(access(join(target, "users", "alice", "index.html")));
  await assert.rejects(access(join(target, "communities", "acme", "jobs", "index.html")));
  await assert.rejects(access(join(target, "community", "acme", "jobs", "index.html")));

  const generatedWorker = (await import(`data:text/javascript,${encodeURIComponent(pagesWorkerSource())}`)).default;
  const originalFetch = globalThis.fetch;
  const assets = { fetch: async () => new Response("static-shell") };
  try {
    const requestProfile = (method) => generatedWorker.fetch(new Request("https://preview.test/authors/alice?ref=private", {
      method, headers: { Cookie: "private", Authorization: "private" },
    }), { ASSETS: assets });
    const upstream = [];
    globalThis.fetch = async (target, init) => {
      upstream.push(new Request(target, init));
      return new Response("platform-entity");
    };
    assert.equal(await (await requestProfile("GET")).text(), "platform-entity");
    assert.equal((await requestProfile("HEAD")).status, 200);
    assert.equal((await requestProfile("POST")).status, 405);
    assert.deepEqual(upstream.map(({ method }) => method), ["GET", "HEAD"]);
    for (const request of upstream) {
      assert.equal(request.url, "https://publishing-platform-production.business-850.workers.dev/web/openings/authors/alice");
      assert.equal(request.redirect, "manual");
      assert.equal(request.headers.has("Cookie"), false);
      assert.equal(request.headers.has("Authorization"), false);
    }
    assert.match(worker, /const PLATFORM_TIMEOUT_MS = 4000;/u);
    assert.match(worker, /signal: AbortSignal\.timeout\(PLATFORM_TIMEOUT_MS\)/u);
    globalThis.fetch = async () => Object.defineProperty(new Response("unexpected origin"), "url", {
      value: "https://other.example/authors/alice",
    });
    assert.equal(await (await requestProfile("GET")).text(), "static-shell");
    globalThis.fetch = async () => Response.redirect("https://other.example/", 302);
    assert.equal(await (await requestProfile("GET")).text(), "static-shell");
    globalThis.fetch = async () => { throw new DOMException("timeout", "TimeoutError"); };
    assert.equal(await (await requestProfile("GET")).text(), "static-shell");
    globalThis.fetch = async () => new Response("unavailable", { status: 503 });
    assert.equal(await (await generatedWorker.fetch(new Request("https://preview.test/authors/alice"), { ASSETS: assets })).text(), "static-shell");
    globalThis.fetch = async () => { throw new Error("network unavailable"); };
    assert.equal(await (await generatedWorker.fetch(new Request("https://preview.test/communities/acme/jobs"), { ASSETS: assets })).text(), "static-shell");
    const base = "https://preview.test/jobs/";
    const id = "gh_" + "a".repeat(24), gone = "gh_" + "b".repeat(24), alias = "gh_" + "c".repeat(24);
    const withdrawn = "gh_" + "e".repeat(24);
    const goneAlias = "gh_" + "1".repeat(24), withdrawnAlias = "gh_" + "2".repeat(24);
    const hash = value => createHash("sha256").update(value).digest("hex");
    const exclusions = new Set([hash(withdrawn)]);
    const lookup = suffix => generatedWorker.fetch(new Request(base + suffix), { ASSETS: assets });
    assert.equal((await lookup(id)).status, 503);
    // A cached registry can still list withdrawn jobs as active, even with matching timestamps.
    const stamp = "2026-01-01T00:00:00Z";
    const registry = {
      version: 1,
      active: { [id]: stamp, [gone]: stamp, [withdrawn]: stamp },
      aliases: { [alias]: id, [goneAlias]: gone, [withdrawnAlias]: withdrawn },
      gone: [hash(gone)],
    };
    const excluded = await routeListing(new Request(base + withdrawn), {}, exclusions);
    assert.equal(excluded.status, 404, "Local exclusions must return 404 even if the registry is offline");
    let redirectMode;
    globalThis.fetch = async (url, options) => {
      redirectMode = options.redirect;
      return Response.redirect("https://other.example/", 302);
    };
    assert.equal((await lookup(id)).status, 503);
    assert.equal(redirectMode, "manual", "Pages must reject redirects without requiring the fetch_redirect_error flag");
    globalThis.fetch = async url => {
      assert.match(String(url), /raw\.githubusercontent\.com.*visibility\.json$/u);
      return Response.json(registry);
    };
    for (const suffix of ["", "/", "?ref=link", "/opengraph-image.png"]) {
      const missing = await lookup(gone + suffix);
      assert.equal(missing.status, 404);
      assert.equal(missing.headers.get("X-Robots-Tag"), "noindex, nofollow");
      assert.equal(await missing.text(), "");
    }
    assert.equal((await lookup(gone.replace("gh_", "%67h_"))).headers.get("Cache-Control"), "no-store");
    const encoded = new Request("https://preview.test/%6Aobs/" + gone);
    assert.equal((await generatedWorker.fetch(encoded, { ASSETS: assets })).status, 404);
    assert.equal((await lookup("gh_" + "d".repeat(24))).status, 404);
    assert.equal((await lookup(alias)).headers.get("Location"), "/jobs/" + id + "/");
    for (const removedAlias of [goneAlias, withdrawnAlias]) {
      const response = await routeListing(new Request(base + removedAlias), {}, exclusions);
      assert.equal(response.status, 404);
      assert.equal(response.headers.get("Location"), null);
      assert.equal(response.headers.get("Cache-Control"), "no-store");
    }
    assert.equal(await (await lookup(id)).text(), "static-shell");
    assert.equal((await lookup(id + "/stale-image")).status, 404);
    const map = await routeListing(new Request("https://preview.test/sitemap.xml"), {
      ASSETS: { fetch: () => new Response("<urlset><url><loc>https://openings.dev/jobs/" + gone +
        "/</loc></url><url><loc>https://openings.dev/privacy/</loc></url></urlset>") },
    }, exclusions);
    for (const route of ["/feed.xml", "/feeds/remote.xml"]) {
      const entry = (job, stamp) => "<entry><id>https://openings.dev/jobs/" + job + "/</id><updated>" +
        stamp + "</updated></entry>";
      const feed = await routeListing(new Request("https://preview.test" + route), {
        ASSETS: { fetch: () => new Response("<feed>" + entry(gone, stamp) + entry(withdrawn, stamp) +
          entry(id, "old") + entry(id, stamp) + "</feed>") },
      }, exclusions);
      assert.equal(await feed.text(), "<feed>" + entry(id, stamp) + "</feed>");
    }
    const body = await map.text();
    assert.equal(body.includes(gone), false);
    assert.equal(body.includes(withdrawn), false);
    assert.ok(body.includes(id) && body.includes("privacy"));
  } finally {
    globalThis.fetch = originalFetch;
  }
} finally {
  await rm(root, { recursive: true, force: true });
}

console.log("Cloudflare Pages shell export contract is valid.");
