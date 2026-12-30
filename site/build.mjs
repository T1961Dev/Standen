// Builds the Standen site into public/.
//   node site/build.mjs                 production build (root-absolute URLs, for Vercel)
//   node site/build.mjs --relative      same pages with relative links, so the folder opens from anywhere
//   node site/build.mjs --out <dir>     write somewhere other than public/
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { SITE, SERVICES, CASES } from "./src/data.mjs";
import { page } from "./src/layout.mjs";
import * as P from "./src/pages.mjs";
import { profitSprint } from "./src/profit-sprint.mjs";
import { startupSprint } from "./src/startup-sprint.mjs";
import { opsAudit, waitlist } from "./src/resources.mjs";
import { loadInsights, insightsHub, article, comparison } from "./src/insights.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const args = process.argv.slice(2);
const RELATIVE = args.includes("--relative");
const OUT = path.resolve(ROOT, args.includes("--out") ? args[args.indexOf("--out") + 1] : "public");

const write = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
function copy(src, dest, filter = () => true) {
  if (!fs.existsSync(src)) return;
  if (fs.statSync(src).isDirectory()) { for (const n of fs.readdirSync(src)) copy(path.join(src, n), path.join(dest, n), filter); return; }
  if (!filter(src)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(src, dest);
}
const fileFor = (p) => (p === "/" ? "index.html" : p === "/404" ? "404.html" : `${p.slice(1)}/index.html`);

/** Rewrites root-absolute URLs to relative ones so the build can be opened without a web server at the domain root. */
function relativise(html, file) {
  const depth = file.split("/").length - 1;
  const up = depth ? "../".repeat(depth) : "./";
  const map = (u) => {
    if (!u.startsWith("/") || u.startsWith("//")) return u;
    const hash = u.includes("#") ? u.slice(u.indexOf("#") + 1) : "";
    const p = u.split("#")[0].split("?")[0]; // the ?v= cache key is only for the server
    const target = /\.[a-z0-9]+$/i.test(p) ? p.slice(1) : p === "/" ? "index.html" : `${p.slice(1)}/index.html`;
    return up + target + (hash ? "#" + hash : "");
  };
  return html
    .replace(/<script src="[^"]*\/(vercel-analytics|ga4)\.js[^"]*" defer><\/script>\n?/g, "") // a local copy reports no analytics
    .replace(/\b(href|src|data-success)="(\/[^"]*)"/g, (m, a, u) => `${a}="${map(u)}"`)
    .replace(/\bsrcset="([^"]*)"/g, (m, v) => `srcset="${v.split(", ").map((x) => { const [u, w] = x.split(" "); return map(u) + (w ? " " + w : ""); }).join(", ")}"`);
}

/* ---------- Clean and copy ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
copy(path.join(HERE, "static"), path.join(OUT, "assets"));
for (const f of ["favicon.svg", "favicon.png", "apple-touch-icon.png"]) copy(path.join(HERE, "static/icons", f), path.join(OUT, f));
fs.rmSync(path.join(OUT, "assets/icons"), { recursive: true, force: true });
copy(path.join(ROOT, "js/vercel-analytics.js"), path.join(OUT, "assets/js/vercel-analytics.js"));
copy(path.join(ROOT, "js/ga4.js"), path.join(OUT, "assets/js/ga4.js"));

// Kept from the previous site: the legal.standen.io pages, untouched, and the script that runs the waitlist form.
copy(path.join(ROOT, "legal"), path.join(OUT, "legal"));
copy(path.join(ROOT, "assets/fonts"), path.join(OUT, "assets/fonts"));
for (const [src, dest] of [["waitlist.js", "waitlist.js"], ["home.css", "home.css"], ["home.js", "home.js"], ["logo.png", "logo.png"], ["js/vercel-analytics.js", "js/vercel-analytics.js"], ["js/ga4.js", "js/ga4.js"], ["js/nav-menu.js", "js/nav-menu.js"]]) copy(path.join(ROOT, src), path.join(OUT, dest));

/* ---------- Pages ---------- */
const version = crypto.createHash("sha1").update(fs.readFileSync(path.join(HERE, "static/css/site.css"))).update(fs.readFileSync(path.join(HERE, "static/js/site.js"))).digest("hex").slice(0, 8);
const insights = loadInsights(path.join(HERE, "content/insights.json"));
const pages = [
  P.home(), P.work(), P.whatWeBuild(), ...SERVICES.map(P.service), P.approach(), P.about(), P.contact(),
  ...CASES.map(P.caseStudy), insightsHub(insights),
  ...insights.map((it) => (it.designed && it.type === "comparison" ? comparison(it, insights) : article(it, insights))),
  profitSprint(), startupSprint(), opsAudit(), waitlist(path.join(ROOT, "waitlist.html")), P.faqs(), P.legal("privacy"), P.legal("terms"), P.notFound(), P.thankYou(),
];
const seen = new Set();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error("Duplicate path " + p.path);
  seen.add(p.path);
  const file = fileFor(p.path);
  let html = page({ ...p, version });
  if (RELATIVE) html = relativise(html, file);
  write(file, html);
}

/* ---------- robots, sitemap, llms.txt ---------- */
const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !p.noindex);
const priority = (p) => (p.path === "/" ? "1.0" : /^\/(work|what-we-build|approach|about|contact|insights|faqs)$/.test(p.path) ? "0.9" : /^\/(what-we-build|case-studies)\//.test(p.path) ? "0.8" : /^\/(privacy|terms)$/.test(p.path) ? "0.3" : "0.6");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((p) => `  <url><loc>${SITE.origin}${p.path === "/" ? "/" : p.path}</loc><lastmod>${today}</lastmod><priority>${priority(p)}</priority></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8"));
const u = (p) => SITE.origin + p;
write("llms.txt", `# Standen

> ${SITE.entity}

## What we build
${SERVICES.map((s) => `- [${s.name}](${u("/what-we-build/" + s.slug)}): ${s.description}`).join("\n")}

## Case studies
${CASES.map((c) => `- [${c.name}](${u("/case-studies/" + c.slug)}): ${c.description}`).join("\n")}

## How we work
- Fixed quote before work begins; initial builds are billed 50% upfront and 50% on delivery
- 14 days for suitable, agreed-scope builds
- Ongoing work on a monthly retainer, scoped around the product
- Clients keep the custom software and source code, subject to agreed contractual terms and third-party licensing
- [Approach](${u("/approach")})
- [FAQs](${u("/faqs")})

## Company
- [About Standen and founder Tomas Jones](${u("/about")})
- [Work](${u("/work")})
- [Insights](${u("/insights")}): guides, comparisons and articles on scoping, building and owning software

## Contact
- Email: ${SITE.email}
- [Contact page](${u("/contact")})
`);

console.log(`Built ${pages.length} pages (${indexable.length} indexable) into ${path.relative(ROOT, OUT) || "."}${RELATIVE ? " with relative links" : ""} · assets v${version}`);
