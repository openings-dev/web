// Self-contained because the static exporter embeds this function in the Pages Worker.
export async function routeListing(request, env, withdrawn, withMetadata) {
  const url = new URL(request.url);
  const restricted = status => new Response(null, { status, headers: {
    "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow",
    ...(status === 503 ? { "Retry-After": "300" } : {}),
  } });
  let path;
  try { path = decodeURIComponent(url.pathname).replace(/\/{2,}/gu, "/"); }
  catch { return restricted(400); }
  const sitemap = path === "/sitemap.xml";
  const feed = path === "/feed.xml" || /^\/feeds\/[a-z-]+\.xml$/u.test(path);
  const [, section, id, ...tail] = path.split("/");
  if (!sitemap && !feed && (section !== "jobs" || !id)) return null;
  const valid = value => typeof value === "string" && /^gh_[a-f0-9]{24}$/u.test(value);
  let key;
  if (!sitemap && !feed) {
    if (!valid(id)) return restricted(404);
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(id));
    key = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
    if (withdrawn.has(key)) return restricted(410);
  }

  let visibility;
  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/openings-dev/data-pipeline/main/snapshots/opportunities/api/visibility.json",
      // Pages runtimes without fetch_redirect_error only support manual or follow.
      // Keep redirects local so the status check below rejects them.
      { redirect: "manual", cf: { cacheTtl: 60, cacheEverything: true }, signal: AbortSignal.timeout(4000) },
    );
    if (!response.ok) return restricted(503);
    visibility = await response.json();
    if (visibility.version !== 1 || !visibility.active || !visibility.aliases ||
        !Array.isArray(visibility.gone)) return restricted(503);
  } catch {
    return restricted(503);
  }

  const { active, aliases, gone } = visibility;
  if (sitemap || feed) {
    const source = await env.ASSETS.fetch(request);
    if (!source.ok || request.method === "HEAD") return source;
    const xml = await source.text();
    if (feed) {
      const fresh = xml.replace(/<entry>[\s\S]*?<\/entry>/gu, entry => {
        const job = /<id>https:\/\/openings\.dev\/jobs\/(gh_[a-f0-9]{24})\/?<\/id>/u.exec(entry)?.[1];
        const updated = /<updated>([^<]+)<\/updated>/u.exec(entry)?.[1];
        return job && active[job] === updated ? entry : "";
      });
      return new Response(fresh, { headers: { "Content-Type": "application/atom+xml; charset=utf-8", "Cache-Control": "no-store" } });
    }
    const jobEntries = Object.entries(active)
      .filter(([job, date]) => valid(job) && Number.isFinite(Date.parse(date)))
      .map(([job, date]) => "<url><loc>https://openings.dev/jobs/" + job + "/</loc><lastmod>" +
        new Date(date).toISOString() + "</lastmod></url>").join("\n");
    const next = xml.replace(/<url>\s*<loc>https:\/\/openings\.dev\/jobs\/[^<]*<\/loc>[\s\S]*?<\/url>/gu, "")
      .replace("</urlset>", jobEntries + "\n</urlset>");
    return new Response(next, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" } });
  }
  if (gone.includes(key)) return restricted(410);
  const canonical = aliases[id] ?? id;
  if (!valid(canonical) || !Object.hasOwn(active, canonical) || tail.some(Boolean)) return restricted(404);
  if (id !== canonical) return new Response(null, { status: 302, headers: {
    Location: "/jobs/" + canonical + "/", "Cache-Control": "no-store",
  } });
  // Never serve pre-migration HTML or an image from the publication cache.
  const shell = await env.ASSETS.fetch(new Request(new URL("/jobs/", url), { method: request.method }));
  const result = new Response(shell.body, shell);
  result.headers.set("Cache-Control", "no-store");
  result.headers.delete("ETag");
  return withMetadata(result, "/jobs/" + id, true);
}
