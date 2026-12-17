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
  const encoder = new TextEncoder();
  const hash = async job => {
    const bytes = await crypto.subtle.digest("SHA-256", encoder.encode(job));
    return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
  };
  let key;
  if (!sitemap && !feed) {
    if (!valid(id)) return restricted(404);
    key = await hash(id);
    if (withdrawn.has(key)) return restricted(404);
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
  // Removals take precedence over stale active entries and alias targets.
  const blocked = new Set([...withdrawn, ...gone]);
  const isPublished = async job => valid(job) && Object.hasOwn(active, job) &&
    (aliases[job] ?? job) === job && !blocked.has(job === id ? key : await hash(job));
  if (sitemap || feed) {
    const source = await env.ASSETS.fetch(request);
    if (!source.ok || request.method === "HEAD") return source;
    const xml = await source.text();
    if (feed) {
      const pattern = /<entry>[\s\S]*?<\/entry>/gu;
      const visible = new Set();
      for (const entry of xml.match(pattern) ?? []) {
        const job = /<id>https:\/\/openings\.dev\/jobs\/(gh_[a-f0-9]{24})\/?<\/id>/u.exec(entry)?.[1];
        const updated = /<updated>([^<]+)<\/updated>/u.exec(entry)?.[1];
        if (job && active[job] === updated && await isPublished(job)) visible.add(entry);
      }
      const fresh = xml.replace(pattern, entry => visible.has(entry) ? entry : "");
      return new Response(fresh, { headers: { "Content-Type": "application/atom+xml; charset=utf-8", "Cache-Control": "no-store" } });
    }
    const jobEntries = [];
    for (const [job, date] of Object.entries(active)) {
      if (!Number.isFinite(Date.parse(date)) || !await isPublished(job)) continue;
      jobEntries.push("<url><loc>https://openings.dev/jobs/" + job + "/</loc><lastmod>" +
        new Date(date).toISOString() + "</lastmod></url>");
    }
    const next = xml.replace(/<url>\s*<loc>https:\/\/openings\.dev\/jobs\/[^<]*<\/loc>[\s\S]*?<\/url>/gu, "")
      .replace("</urlset>", jobEntries.join("\n") + "\n</urlset>");
    return new Response(next, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" } });
  }
  if (blocked.has(key) || tail.some(Boolean)) return restricted(404);
  const canonical = aliases[id] ?? id;
  if (!await isPublished(canonical)) return restricted(404);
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
