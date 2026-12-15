// Cloudflare Worker that serves the static site from KV (filled from GitHub, synced on a cron).
const RAW = "https://raw.githubusercontent.com/b1laldev/Ieltsboost/ccr-e0d19c13-jpu1rm/docs";
const APEX = "ieltsboost.site";
const T = { html: "text/html; charset=utf-8", css: "text/css; charset=utf-8", js: "application/javascript; charset=utf-8", json: "application/json", txt: "text/plain; charset=utf-8", xml: "application/xml; charset=utf-8", png: "image/png", webp: "image/webp", jpg: "image/jpeg", ico: "image/x-icon", webmanifest: "application/manifest+json", svg: "image/svg+xml", woff2: "font/woff2", woff: "font/woff" };
const SEC = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "x-frame-options": "SAMEORIGIN", "permissions-policy": "camera=(), microphone=(), geolocation=()", "strict-transport-security": "max-age=31536000; includeSubDomains" };

function headersFor(p, status) {
  const ext = (p.split(".").pop() || "").toLowerCase();
  let cc = "public, max-age=300, stale-while-revalidate=86400";
  if (p.startsWith("/_next/static/")) cc = "public, max-age=31536000, immutable";
  else if (p.startsWith("/img/")) cc = "public, max-age=86400, stale-while-revalidate=604800";
  const h = new Headers(SEC);
  h.set("content-type", status === 404 ? T.html : T[ext] || "application/octet-stream");
  h.set("cache-control", status === 404 ? "public, max-age=60" : cc);
  return h;
}

async function load(env, ctx, p) {
  const kv = await env.SITE.get(p, { type: "arrayBuffer" });
  if (kv) return kv;
  const up = await fetch(RAW + p, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!up.ok) return null;
  const buf = await up.arrayBuffer();
  ctx.waitUntil(env.SITE.put(p, buf, { metadata: { h: "lazy" } }));
  return buf;
}

export default {
  async fetch(req, env, ctx) {
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405 });
    const url = new URL(req.url);
    if (url.hostname === "www." + APEX) return Response.redirect(`https://${APEX}${url.pathname}${url.search}`, 301);
    let p;
    try { p = decodeURIComponent(url.pathname); } catch { return new Response("Bad request", { status: 400 }); }
    if (p.includes("..") || p.includes("//")) return new Response("Bad request", { status: 400 });
    if (p.endsWith("/")) p += "index.html";
    else if (!/\.[a-z0-9]+$/i.test(p)) p += "/index.html";
    if (p === "/files.json") return new Response("Not found", { status: 404 });

    const cache = caches.default;
    const key = new Request(url.origin + p);
    let res = await cache.match(key);
    if (res) return res;

    let body = await load(env, ctx, p);
    let status = 200;
    if (!body) { body = await load(env, ctx, "/404.html"); status = 404; }
    if (!body) return new Response("Not found", { status: 404 });
    res = new Response(req.method === "HEAD" ? null : body, { status, headers: headersFor(p, status) });
    if (status === 200 && req.method === "GET") ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(sync(env));
  },
};

async function sync(env) {
  const r = await fetch(RAW + "/files.json", { cf: { cacheTtl: 0 } });
  if (!r.ok) return;
  const { files } = await r.json();
  const have = {};
  let cursor;
  do {
    const l = await env.SITE.list({ cursor });
    for (const k of l.keys) have[k.name] = k.metadata && k.metadata.h;
    cursor = l.list_complete ? undefined : l.cursor;
  } while (cursor);
  for (const [p, h] of Object.entries(files)) {
    if (have[p] === h) continue;
    const up = await fetch(RAW + p, { cf: { cacheTtl: 0 } });
    if (up.ok) await env.SITE.put(p, await up.arrayBuffer(), { metadata: { h } });
  }
  for (const p of Object.keys(have)) if (!(p in files)) await env.SITE.delete(p);
}
