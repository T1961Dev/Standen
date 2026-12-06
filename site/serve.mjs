// Local preview server for the built site. Mirrors how Vercel serves it:
// clean URLs from folder indexes, the redirects in vercel.json, and the 404 page.
//   node site/serve.mjs            build once, then serve public/ on http://localhost:4173
//   node site/serve.mjs --watch    also rebuild when anything in site/ changes
import http from "http";
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import { fileURLToPath } from "url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const PUBLIC = path.join(ROOT, "public");
const PORT = Number(process.env.PORT) || 4173;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".ico": "image/x-icon" };

const build = () => spawnSync(process.execPath, [path.join(HERE, "build.mjs")], { stdio: "inherit" });
build();
if (process.argv.includes("--watch")) {
  let t = null;
  fs.watch(HERE, { recursive: true }, (e, f) => { if (f && /node_modules/.test(f)) return; clearTimeout(t); t = setTimeout(build, 150); });
}

const redirects = (JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8")).redirects || []).filter((r) => !(r.has || []).some((h) => h.type === "host"));
function redirectFor(url) {
  for (const r of redirects) {
    // "has" values are full-match patterns, as on Vercel; named groups can be used in the destination.
    const got = {};
    if (r.has && !r.has.every((h) => { if (h.type !== "query") return false; const v = url.searchParams.get(h.key); const hit = v == null ? null : v.match(new RegExp("^(?:" + h.value + ")$")); if (hit) Object.assign(got, hit.groups || {}); return !!hit; })) continue;
    const names = [];
    const re = new RegExp("^" + r.source.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/:([a-z]+)\*/gi, (m, n) => { names.push(n); return "(.*)"; }).replace(/:([a-z]+)/gi, (m, n) => { names.push(n); return "([^/]+)"; }) + "$");
    const m = url.pathname.match(re);
    if (m) return r.destination.replace(/:([a-z]+)\*?/gi, (x, n) => (names.includes(n) ? m[names.indexOf(n) + 1] : got[n]) || "");
  }
  return null;
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const to = redirectFor(url);
  if (to) { res.writeHead(308, { Location: to }); return res.end(); }
  let p = decodeURIComponent(url.pathname);
  // Vercel injects its analytics script in production; locally it is an empty file.
  if (p.startsWith("/_vercel/")) { res.writeHead(200, { "Content-Type": "text/javascript" }); return res.end(""); }
  if (p.length > 1 && p.endsWith("/")) { res.writeHead(308, { Location: p.slice(0, -1) + url.search }); return res.end(); }
  const base = path.join(PUBLIC, p);
  if (!base.startsWith(PUBLIC)) { res.writeHead(403); return res.end(); }
  const file = [base, path.join(base, "index.html"), base + ".html"].find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
  if (!file) {
    res.writeHead(404, { "Content-Type": TYPES[".html"] });
    return res.end(fs.readFileSync(path.join(PUBLIC, "404.html")));
  }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`Standen preview: http://localhost:${PORT}`));
