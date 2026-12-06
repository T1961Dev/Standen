// One-off: lifts the body copy of the previous site's guides, articles and comparisons
// into site/content/insights.json so the new templates can render them.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const load = (file) => { const w = {}; new Function("window", read(file))(w); return w; };
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&rsquo;/g, "’").replace(/&lsquo;/g, "‘").replace(/&ldquo;/g, "“").replace(/&rdquo;/g, "”").replace(/&middot;/g, "·").replace(/&nbsp;/g, " ").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const text = (s) => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const pick = (html, re) => { const m = html.match(re); return m ? m[1].trim() : ""; };

const LINKS = [
  [/^\/?blog\.html$|^\/blog\/?$|^\/guides(\.html)?\/?$|^\/resources(\.html)?\/?$|^\/compare(\/index\.html)?\/?$/, "/insights"],
  [/^\/work\.html$|^\/case-studies(\.html)?\/?$/, "/work"],
  [/^\/about\.html$/, "/about"],
  [/^\/audit(\.html)?$|^\/waitlist(\.html)?$|^\/#contact$|^\/contact(\.html)?$/, "/contact"],
  [/^\/#(services|service-[a-z]+)$|^\/services(\/.*)?$|^\/(saas|custom-software)-development-uk(\.html)?$/, "/what-we-build"],
  [/^\/#(process|pricing)$|^\/(process|pricing)$/, "/approach"],
  [/^\/#faqs?$|^\/faqs$/, "/faqs"],
  [/^\/(index\.html)?$/, "/"],
];
function fixHref(h) {
  let u = h.replace(/^https?:\/\/(www\.)?standen\.io/, "") || "/";
  if (/^https?:|^mailto:|^#/.test(u)) return u;
  u = u.replace(/^(\/(?:blog|guides|compare|case-studies)\/[a-z0-9-]+)\.html$/, "$1");
  for (const [re, to] of LINKS) if (re.test(u)) return to;
  return u;
}
function clean(body) {
  let b = body;
  b = b.replace(/<p class="guide-article__lead">[\s\S]*?<\/p>/g, "");
  b = b.replace(/<p class="seo-answer">[\s\S]*?<\/p>/g, "");
  b = b.replace(/<p class="guide-article__close">[\s\S]*?<\/p>/g, "");
  b = b.replace(/<section class="seo-faq"[\s\S]*?<\/section>/g, "");
  b = b.replace(/<(script|style)[\s\S]*?<\/\1>/g, "");
  b = b.replace(/<a\s+([^>]*?)href="([^"]*)"([^>]*)>/g, (m, a, href) => {
    const u = fixHref(href); const ext = /^https?:/.test(u);
    return `<a href="${u}"${ext ? ' target="_blank" rel="noopener"' : ""}>`;
  });
  b = b.replace(/<(h2|h3|p|ul|ol|li|table|thead|tbody|tr|th|td|blockquote|div|span|figure|figcaption)\s[^>]*>/g, "<$1>");
  b = b.replace(/<\/?(div|span)>/g, "");
  b = decode(b).replace(/&(?![a-z#0-9]+;)/g, "&amp;");
  return b.replace(/>\s+</g, "><").trim();
}
function faqs(html) {
  const sec = pick(html, /<section class="seo-faq"[^>]*>([\s\S]*?)<\/section>/);
  const out = [];
  for (const m of sec.matchAll(/<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)) out.push({ q: text(m[1]), a: text(m[2]) });
  return out;
}
function bodyOf(html) {
  const i = html.indexOf('<div class="guide-article__body">');
  if (i < 0) return "";
  const j = html.indexOf("</article>", i);
  return html.slice(i + 33, j).replace(/(\s*<\/div>){2}\s*$/, "");
}

const items = [];
for (const g of load("guides-data.js").GUIDES) {
  const html = read(`guides/${g.slug}.html`);
  items.push({ type: "guide", slug: g.slug, url: `/guides/${g.slug}`, title: g.title, excerpt: g.excerpt, category: g.category,
    lead: text(pick(html, /<p class="guide-article__lead">([\s\S]*?)<\/p>/)), answer: text(pick(html, /<p class="seo-answer">([\s\S]*?)<\/p>/)),
    body: clean(bodyOf(html)), faqs: faqs(html) });
}
for (const p of load("blog-data.js").BLOG_POSTS) {
  items.push({ type: "article", slug: p.slug, url: `/blog/${p.slug}`, title: p.title, excerpt: p.excerpt, date: p.date, lead: "", answer: "", body: clean(p.body), faqs: [] });
}
for (const f of fs.readdirSync(path.join(ROOT, "compare")).filter((f) => f !== "index.html")) {
  const html = read(`compare/${f}`); const slug = f.replace(".html", "");
  const lead = text(pick(html, /<p class="guide-article__lead">([\s\S]*?)<\/p>/));
  items.push({ type: "comparison", slug, url: `/compare/${slug}`, title: text(pick(html, /<h1[^>]*>([\s\S]*?)<\/h1>/)), excerpt: pick(html, /<meta name="description" content="([^"]*)"/) || lead,
    updated: text(pick(html, /<p class="seo-updated">([\s\S]*?)<\/p>/)).replace(/^Last updated\s*/i, ""), lead, answer: text(pick(html, /<p class="seo-answer">([\s\S]*?)<\/p>/)), body: clean(bodyOf(html)), faqs: faqs(html) });
}
fs.writeFileSync(path.join(ROOT, "site/content/insights.json"), JSON.stringify(items, null, 1));
const tags = {}; const hrefs = {};
for (const it of items) { for (const m of it.body.matchAll(/<([a-z0-9]+)/g)) tags[m[1]] = (tags[m[1]] || 0) + 1; for (const m of it.body.matchAll(/href="([^"]+)"/g)) hrefs[m[1]] = (hrefs[m[1]] || 0) + 1; }
console.log(items.length, "items", JSON.stringify(tags)); console.log(hrefs);
console.log("empty body:", items.filter((i) => i.body.length < 200).map((i) => i.slug + ":" + i.body.length).join(" "));
console.log("mention £:", items.filter((i) => /£/.test(i.body)).length, "with faqs:", items.filter((i) => i.faqs.length).length, "with answer:", items.filter((i) => i.answer).length);
