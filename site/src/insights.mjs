// Insights hub, article template and comparison template.
import fs from "fs";
import { SITE, FEATURED_ARTICLE, FEATURED_COMPARISON, INSIGHTS_ORDER } from "./data.mjs";
import { esc, btn, tag, pill, avatar, crumbs, faqStatic, ld } from "./layout.mjs";

const TYPE = { article: ["Article", "Articles"], guide: ["Guide", "Guides"], comparison: ["Comparison", "Comparisons"] };
const slugify = (t) => t.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const longDate = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** All Insights entries: the two pages designed in Figma plus everything carried over from the previous site. */
export function loadInsights(file) {
  const legacy = JSON.parse(fs.readFileSync(file, "utf8"));
  const designed = { [FEATURED_ARTICLE.slug]: FEATURED_ARTICLE, [FEATURED_COMPARISON.slug]: FEATURED_COMPARISON };
  const items = legacy.map((it) => (designed[it.slug] ? { ...it, ...designed[it.slug], designed: true } : it));
  const rank = (it) => { const i = INSIGHTS_ORDER.indexOf(it.slug); return i < 0 ? 100 : i; };
  return items.map((it, i) => ({ ...it, _i: i })).sort((a, b) => rank(a) - rank(b) || a._i - b._i);
}

const meta = (it) => (it.type === "comparison" ? `Updated ${it.updated}` : TYPE[it.type][0]);
export const postCard = (it) => `<a class="post-card" href="${it.url}" data-type="${it.type}" data-reveal><div>${tag(TYPE[it.type][0])}<h3 class="t-h3">${esc(it.title)}</h3><p class="t-body c-muted">${esc(it.excerpt)}</p></div><span class="t-small c-muted">${meta(it)}</span></a>`;

const byline = (line, size = "") => `<div class="byline" data-reveal style="--d:380">${avatar("tomas-jones-avatar.webp", "Tomas Jones", size)}<div><a class="t-label link" href="/about">Tomas Jones</a><span class="t-small c-muted">${line}</span></div></div>`;
const authorBox = () => `<aside class="author" data-reveal aria-label="About the author">${avatar("tomas-jones-avatar.webp", "Tomas Jones", "64")}<div><h2 class="t-h3">Written by Tomas Jones</h2><p class="t-body c-muted">${SITE.founderBio}</p></div></aside>`;
const related = (items, title = "Keep reading") => `<section class="wrap section stack" aria-labelledby="related-title">
<div class="heading">${pill("Insights")}<h2 class="t-title balance" id="related-title" data-split>${title}</h2></div>
<div class="grid-3 grid-3--md2" data-stagger>${items.map(postCard).join("\n")}</div>
</section>`;
const inShort = (text) => `<section class="wrap section--72" aria-labelledby="short-title"><div class="panel answer" data-reveal><h2 class="t-label c-cobalt" id="short-title">In short</h2><p class="t-h3 pretty">${esc(text)}</p></div></section>`;

/* ---------- Hub ---------- */
export function insightsHub(items) {
  const p = { path: "/insights", title: "Insights on building and owning software | Standen", description: "Guides, comparisons and articles on scoping, building and owning software." };
  const feat = items.find((i) => i.slug === FEATURED_ARTICLE.slug);
  const rest = items.filter((i) => i !== feat);
  const filters = `<div class="filters" role="group" aria-label="Filter insights" data-reveal style="--d:420"><button class="tag" type="button" data-filter="all" aria-pressed="true">All</button>${["article", "guide", "comparison"].map((t) => `<button class="tag" type="button" data-filter="${t}" aria-pressed="false">${TYPE[t][1]}</button>`).join("")}</div>`;
  const body = `<header class="wrap page-head page-head--narrow">
${pill("Insights", 'data-reveal style="--d:60"')}
<h1 class="t-h1 balance" data-split style="--d:120">Insights on building and owning software</h1>
<p class="t-body-l c-muted lead pretty" data-reveal style="--d:320">${p.description}</p>
${filters}
</header>
<section class="wrap section--72" aria-label="Featured" data-featured="article">
<a class="panel featured" href="${feat.url}" data-reveal>${tag("Article")}<h2 class="t-title balance">${esc(feat.title)}</h2><p class="t-body-l c-muted pretty">${esc(feat.excerpt)}</p><div class="byline">${avatar("tomas-jones-avatar.webp", "Tomas Jones", "40")}<div><span class="t-label">Tomas Jones</span><span class="t-small c-muted">${longDate(feat.date)}</span></div></div><span class="btn btn--ink" aria-hidden="true"><span>Read article</span><span class="btn__arrow"><svg viewBox="0 0 18 18" fill="none"><path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 18 18" fill="none"><path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span></a>
</section>
<section class="wrap section--24" aria-label="Latest" data-insights>
<div class="grid-3 grid-3--md2">
${rest.map(postCard).join("\n")}
</div>
<p class="empty t-body" data-empty hidden>Nothing here yet.</p>
<nav class="pager" aria-label="Pages" data-pager></nav>
</section>`;
  return { ...p, current: "/insights", body, schema: [ld.page("CollectionPage", p), ld.list(items.map((i) => [i.title, i.url])), ld.crumbs([["Home", "/"], ["Insights", p.path]])] };
}

/* ---------- Article ---------- */
/** Splits carried-over body HTML into an intro and h2 sections so the layout and "On this page" work. */
function sectionsFromHtml(html) {
  const parts = html.split(/<h2>/);
  const intro = parts.shift();
  const sections = parts.map((x) => { const i = x.indexOf("</h2>"); return { h: x.slice(0, i), html: x.slice(i + 5) }; });
  return { intro, sections };
}
const designedSections = (a) => a.sections.map((s) => ({ h: esc(s.h), html: s.list ? `<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : `<p>${s.p}</p>` }));

export function article(it, all) {
  const [one, many] = TYPE[it.type];
  const { intro, sections } = it.designed && it.type === "article" ? { intro: "", sections: designedSections(it) } : sectionsFromHtml(it.body);
  const ids = new Set();
  const withIds = sections.map((s) => { let id = slugify(s.h) || "section"; while (ids.has(id)) id += "-2"; ids.add(id); return { ...s, id }; });
  const line = it.type === "article" ? `Founder, Standen · Published ${longDate(it.date)}` : it.type === "comparison" ? `Founder, Standen · Last updated ${it.updated}` : "Founder, Standen";
  const lead = it.excerpt;
  const opening = it.intro || it.lead;
  const rel = (it.related ? it.related.map((s) => all.find((x) => x.slug === s)).filter(Boolean) : []).concat(all.filter((x) => x !== it && x.type === it.type), all.filter((x) => x !== it)).filter((x, i, a) => x !== it && a.indexOf(x) === i).slice(0, 3);
  const hasToc = withIds.length > 1;
  const trail = [["Insights", "/insights"], [many, `/insights#${it.type}s`], [it.title]];
  const body = `<div class="progress" aria-hidden="true"></div>
<header class="wrap page-head page-head--narrow">
${crumbs(trail).replace('class="crumbs ', 'class="crumbs crumbs--trim ')}${pill(one, 'data-reveal style="--d:60"')}
<h1 class="t-h1 balance" data-split style="--d:120">${esc(it.title)}</h1>
<p class="t-body-l c-muted lead pretty" data-reveal style="--d:300">${esc(lead)}</p>
${byline(line)}
</header>
${it.answer && !it.designed ? inShort(it.answer) : ""}
<div class="wrap section--72">
<div class="article${hasToc ? "" : " article--solo"}">
${hasToc ? `<nav class="toc" aria-label="On this page" data-reveal><h2 class="t-label">On this page</h2>${withIds.map((s) => `<a href="#${s.id}"><span>${s.h.replace(/<[^>]+>/g, "")}</span></a>`).join("")}</nav>` : ""}
<article class="prose" data-progress>
${it.takeaways ? `<aside class="takeaways" data-reveal aria-labelledby="takeaways-title"><h2 class="t-label c-cobalt" id="takeaways-title">Key takeaways</h2><ul class="blist t-body">${it.takeaways.map((t) => `<li><span>${esc(t)}</span></li>`).join("")}</ul></aside>` : ""}
${opening ? `<p class="t-body-l pretty" data-reveal>${esc(opening)}</p>` : ""}
${intro ? `<div class="rich" data-reveal>${intro}</div>` : ""}
${withIds.map((s) => `<section id="${s.id}" data-reveal><h2 class="t-h2">${s.h}</h2><div class="rich">${s.html}</div></section>`).join("\n")}
${authorBox()}
</article>
</div>
</div>
${it.faqs && it.faqs.length && !it.designed ? `<section class="wrap section stack" aria-labelledby="faq-title"><div class="heading">${pill("FAQs")}<h2 class="t-title balance" id="faq-title" data-split>Frequently asked questions</h2></div>${faqStatic(it.faqs.map((f) => [f.q, f.a]))}</section>` : ""}
${related(rel)}`;
  const title = `${it.title} | Standen`;
  const schema = [ld.article(it, it.url, { image: it.designed ? "/assets/og/article.png" : "/assets/og/default.png" }), ld.crumbs([["Home", "/"], ["Insights", "/insights"], [it.title, it.url]])];
  if (it.faqs && it.faqs.length && !it.designed) schema.push(ld.faq(it.faqs.map((f) => [f.q, f.a])));
  return { path: it.url, title, description: lead.length > 158 ? lead.slice(0, 155).replace(/\s+\S*$/, "") + "…" : lead, current: "/insights", body, schema, ogType: "article", og: it.designed ? "/assets/og/article.png" : "/assets/og/default.png" };
}

/* ---------- Comparison (designed) ---------- */
export function comparison(it, all) {
  const c = FEATURED_COMPARISON;
  const rel = all.filter((x) => x.slug !== c.slug && x.type === "comparison").concat(all.filter((x) => x.slug === "build-vs-buy-scorecard")).slice(0, 3);
  const body = `<div class="progress" aria-hidden="true"></div>
<header class="wrap page-head page-head--narrow">
${crumbs([["Insights", "/insights"], ["Comparisons", "/insights#comparisons"], [c.title]]).replace('class="crumbs ', 'class="crumbs crumbs--trim ')}${pill("Comparison", 'data-reveal style="--d:60"')}
<h1 class="t-h1 balance" data-split style="--d:120">${esc(c.title)}</h1>
${byline(`Founder, Standen · Last updated ${c.updated}`)}
</header>
${inShort(c.answer)}
<section class="wrap section--96 stack" aria-labelledby="table-title" data-progress>
<div class="heading">${pill("Side by side")}<h2 class="t-title balance" id="table-title" data-split>How the two options compare</h2></div>
<table class="ctable" data-reveal>
<thead><tr><th scope="col"><span class="sr-only">Factor</span></th>${c.cols.map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead>
<tbody>${c.rows.map(([k, a, b]) => `<tr><th scope="row">${k}</th><td class="t-body" data-col="${c.cols[0]}">${esc(a)}</td><td class="t-body" data-col="${c.cols[1]}">${esc(b)}</td></tr>`).join("")}</tbody>
</table>
</section>
<div class="wrap section--96">
<div class="article article--solo">
<article class="prose">
${c.sections.map(([h, p]) => `<section data-reveal><h2 class="t-h2">${esc(h)}</h2><div class="rich"><p>${esc(p)}</p></div></section>`).join("\n")}
</article>
</div>
</div>
<section class="wrap section stack" aria-labelledby="faq-title"><div class="heading">${pill("FAQs")}<h2 class="t-title balance" id="faq-title" data-split>Frequently asked questions</h2></div>${faqStatic(c.faqs)}</section>`;
  const p = { path: c.url, title: "Custom build vs off-the-shelf software | Standen", description: c.answer };
  return { ...p, current: "/insights", body, ogType: "article", schema: [ld.article({ title: c.title, excerpt: c.answer }, c.url), ld.faq(c.faqs), ld.crumbs([["Home", "/"], ["Insights", "/insights"], [c.title, c.url]])] };
}
