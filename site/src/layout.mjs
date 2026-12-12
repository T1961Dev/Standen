// Shared HTML: document shell, SEO head, navigation, call to action, footer and small components.
import { SITE, NAV, SERVICES } from "./data.mjs";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Text with "\n" becomes a desktop-only line break; mobile wraps naturally. */
export const br = (s) => esc(s).replace(/\n/g, '<br class="br-d"> ');
export const abs = (p) => SITE.origin + (p === "/" ? "/" : p);

export const MARK = `<svg viewBox="0 0 108 108" fill="currentColor" aria-hidden="true"><path d="M38.25 11.25H96.75V49.5H38.25C33.1777 49.5 28.3132 47.4851 24.7266 43.8984C21.14 40.3118 19.125 35.4473 19.125 30.375C19.125 25.3027 21.14 20.4382 24.7266 16.8516C28.3132 13.265 33.1777 11.25 38.25 11.25Z"/><path d="M11.25 58.5H69.75C74.8223 58.5 79.6868 60.5149 83.2734 64.1016C86.86 67.6882 88.875 72.5527 88.875 77.625C88.875 82.6973 86.86 87.5618 83.2734 91.1484C79.6868 94.735 74.8223 96.75 69.75 96.75H11.25V58.5Z"/></svg>`;
const ARROW = `<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const mark = () => `<span class="mark">${MARK}</span>`;
const ext = (href) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "");

/** type: primary | secondary | light | ink */
export function btn(type, label, href, attrs = "", cls = "") {
  const inner = `<span>${esc(label)}</span><span class="btn__arrow">${ARROW}${ARROW}</span>`;
  const c = `btn btn--${type}${cls ? " " + cls : ""}`;
  if (!href) return `<button class="${c}"${attrs ? " " + attrs : ""}>${inner}</button>`;
  return `<a class="${c}" href="${href}"${ext(href)}${attrs ? " " + attrs : ""}>${inner}</a>`;
}
export const tag = (label, href) => (href ? `<a class="tag" href="${href}">${esc(label)}</a>` : `<span class="tag">${esc(label)}</span>`);
export const pill = (label, attrs = "data-reveal") => `<p class="pill"${attrs ? " " + attrs : ""}><span class="bullet"></span>${esc(label)}</p>`;
export const lockup = (cls = "", href = "") =>
  href
    ? `<a class="lockup${cls ? " " + cls : ""}" href="${href}" aria-label="Standen home">${MARK}<span>Standen</span></a>`
    : `<span class="lockup${cls ? " " + cls : ""}" aria-hidden="true">${MARK}<span>Standen</span></span>`;

export function img({ name, widths, w, h, alt }, cls = "", sizes = "100vw", eager = false, attrs = "") {
  const src = (x) => `/assets/img/${name}-${x}.webp`;
  const srcset = widths.map((x) => `${src(x)} ${x}w`).join(", ");
  return `<img class="${cls}" src="${src(widths[widths.length - 1])}" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${attrs ? " " + attrs : ""}>`;
}
export const avatar = (file, alt, size = "") => `<img class="avatar${size ? " avatar--" + size : ""}" src="/assets/img/${file}" width="160" height="160" alt="${esc(alt)}" loading="lazy" decoding="async">`;

export function heading({ pill: p, title, lead, h = "h2" }) {
  return `<div class="heading">${p ? pill(p) : ""}<${h} class="t-title balance" data-split>${br(title)}</${h}>${lead ? `<p class="t-body-l c-muted pretty" data-reveal style="--d:120">${esc(lead)}</p>` : ""}</div>`;
}

export function crumbs(items) {
  return `<nav class="crumbs t-small" aria-label="Breadcrumb" data-reveal="fade"><ol>${items
    .map(([label, href], i) => (i === items.length - 1 || !href ? `<li${i === items.length - 1 ? ' aria-current="page"' : ""}>${esc(label)}</li>` : `<li><a class="link" href="${href}">${esc(label)}</a></li>`))
    .join("")}</ol></nav>`;
}

export function faqAccordion(items) {
  return `<div class="faq-list" data-reveal>${items
    .map(([q, a], i) => `<details class="faq"${i === 0 ? " open" : ""}><summary><h3 class="t-h3">${esc(q)}</h3><span class="faq__sign" aria-hidden="true"></span></summary><div class="faq__body"><p class="t-body c-muted">${esc(a)}</p></div></details>`)
    .join("")}</div>`;
}
export function faqStatic(items) {
  return `<div class="faq-list">${items.map(([q, a]) => `<div class="faq faq--static" data-reveal><h3 class="t-h3">${esc(q)}</h3><p class="t-body c-muted">${esc(a)}</p></div>`).join("")}</div>`;
}
export const emailLine = () => `<p class="more t-body" data-reveal><span class="c-muted">Something else?</span> <a class="link link--on" href="mailto:${SITE.email}">${SITE.email}</a></p>`;

/* ---------- Structured data ---------- */
const ORG_ID = SITE.origin + "/#organization";
const PERSON_ID = SITE.origin + "/about#tomas-jones";
export const ld = {
  org: () => ({
    "@type": "Organization", "@id": ORG_ID, name: SITE.name, url: SITE.origin + "/", email: SITE.email, description: SITE.entity,
    logo: { "@type": "ImageObject", url: SITE.origin + "/assets/img/logo.png", width: 512, height: 512 },
    founder: { "@id": PERSON_ID }, areaServed: "GB", address: { "@type": "PostalAddress", addressCountry: "GB" },
    knowsAbout: ["Proprietary software development", "Data and intelligence systems", "Applied AI", "Product development"],
  }),
  person: () => ({ "@type": "Person", "@id": PERSON_ID, name: "Tomas Jones", jobTitle: "Founder", description: SITE.founderBio, url: SITE.origin + "/about", image: SITE.origin + "/assets/img/tomas-jones.webp", worksFor: { "@id": ORG_ID }, sameAs: [SITE.linkedin] }),
  website: () => ({ "@type": "WebSite", "@id": SITE.origin + "/#website", url: SITE.origin + "/", name: SITE.name, description: SITE.tagline, publisher: { "@id": ORG_ID }, inLanguage: "en-GB" }),
  page: (type, p) => ({ "@type": type, "@id": abs(p.path) + "#webpage", url: abs(p.path), name: p.title, description: p.description, isPartOf: { "@id": SITE.origin + "/#website" }, about: { "@id": ORG_ID }, inLanguage: "en-GB" }),
  crumbs: (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(href) })) }),
  faq: (items) => ({ "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }),
  list: (items) => ({ "@type": "ItemList", itemListElement: items.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, url: abs(href) })) }),
  service: (s, path) => ({ "@type": "Service", name: s.h1, serviceType: s.name, description: s.answer, url: abs(path), provider: { "@id": ORG_ID }, areaServed: "GB" }),
  article: (a, path, extra = {}) => ({
    "@type": "Article", headline: a.title, description: a.excerpt || a.description, url: abs(path), mainEntityOfPage: abs(path), inLanguage: "en-GB",
    author: { "@id": PERSON_ID }, publisher: { "@id": ORG_ID }, image: abs(extra.image || "/assets/og/default.png"),
    ...(a.date ? { datePublished: a.date, dateModified: a.modified || a.date } : {}), ...(extra.fields || {}),
  }),
};

/* ---------- Document ---------- */
export function page(p) {
  const { path, title, description, body, schema = [], noindex = false, og = "/assets/og/default.png", ogType = "website", current = "", cta: withCta = true, head = "", version = "", core = false, funnel = false } = p;
  const canonical = abs(path);
  const graph = [ld.org(), ld.person(), ld.website(), ...schema];
  const v = version ? `?v=${version}` : "";
  return `<!DOCTYPE html>
<html lang="en-GB"${core ? ' class="core"' : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${description ? `<meta name="description" content="${esc(description)}">` : ""}
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}">
${noindex ? "" : `<link rel="canonical" href="${canonical}">`}
<meta name="author" content="Tomas Jones">
<meta name="theme-color" content="#ffffff">
<meta property="og:site_name" content="Standen">
<meta property="og:locale" content="en_GB">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
${description ? `<meta property="og:description" content="${esc(description)}">` : ""}
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${abs(og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.ogAlt || title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
${description ? `<meta name="twitter:description" content="${esc(description)}">` : ""}
<meta name="twitter:image" content="${abs(og)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/hanken-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css${v}">
<script>document.documentElement.classList.add("js");setTimeout(function(){if(!window.__standen)document.documentElement.classList.remove("js")},4000);addEventListener("pagereveal",function(e){window.__vt=e.viewTransition?e.viewTransition.finished:null})</script>
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/api/*"}}]},"eagerness":"moderate"}]}</script>
${head}<script src="/assets/js/site.js${v}" defer></script>
<script src="/assets/js/vercel-analytics.js${v}" defer></script>
<script src="/assets/js/ga4.js${v}" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${funnel ? funnelNav() : nav(current)}
<main id="main">
${body}
</main>
${withCta ? cta() : ""}
${funnel ? funnelFooter() : footer()}
</body>
</html>
`;
}

function nav(current) {
  const links = NAV.map(([label, href]) => `<a href="${href}"${current === href ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  return `<header class="nav">
<div class="nav__in">
${lockup("", "/")}
<nav class="nav__links" aria-label="Primary">${links}</nav>
${btn("ink", "Discuss your project", "/contact", "", "nav__cta")}
<button class="nav__burger" type="button" aria-controls="menu" aria-expanded="false" aria-label="Open menu"><i></i><i></i></button>
</div>
</header>
<div class="menu" id="menu">
<nav class="menu__links" aria-label="Mobile">${NAV.map(([label, href]) => `<a href="${href}"><span>${label}</span><span aria-hidden="true">→</span></a>`).join("")}</nav>
<div class="menu__bottom">${btn("primary", "Discuss your project", "/contact")}<p>Prefer email?<a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
</div>`;
}

export function cta() {
  return `<section class="cta" aria-labelledby="cta-title">
<div class="wrap">
<div class="cta__panel">
<h2 class="t-h1 balance" id="cta-title" data-split>What could your<br class="br-d"> business build next?</h2>
<p class="t-body-l lead pretty" data-reveal style="--d:150">Tell us what you’re working towards. We’ll explore how the right technology could help you get there.</p>
<div class="actions" data-reveal style="--d:250">${btn("primary", "Start a conversation", "/contact")}${btn("light", "Explore our work", "/work")}</div>
<p class="cta__email t-small" data-reveal style="--d:330"><span>Prefer email?</span> <a class="link" href="mailto:${SITE.email}">${SITE.email}</a></p>
</div>
</div>
</section>`;
}

function footer() {
  const col = (title, links, cls = "") => `<div class="footer__col${cls}"><h2>${title}</h2>${links.map(([l, h]) => `<a class="link" href="${h}"${ext(h)}>${l}</a>`).join("")}</div>`;
  return `<footer class="footer">
<div class="wrap footer__top">
<div class="footer__brand">${lockup("", "/")}<p class="t-body c-muted">${SITE.tagline}</p></div>
<div class="footer__cols">
${col("What we build", SERVICES.map((s) => [s.name, `/what-we-build/${s.slug}`]))}
${col("Company", [["Work", "/work"], ["Approach", "/approach"], ["About", "/about"], ["Contact", "/contact"]])}
${col("Resources", [["Insights", "/insights"], ["FAQs", "/faqs"], ["Custom vs off-the-shelf", "/compare/custom-build-vs-off-the-shelf"]])}
${col("Contact", [[SITE.email, `mailto:${SITE.email}`], ["LinkedIn", SITE.linkedin], ["Book a call", SITE.calendar]])}
${col("Legal", [["Privacy", "/privacy"], ["Terms", "/terms"]], " footer__col--legal")}
</div>
</div>
<div class="wrap"><hr class="rule"></div>
<div class="wrap footer__bottom t-small">
<p>© 2026 Standen Ltd</p>
<p class="footer__site">standen.io</p>
<p class="footer__legal-m"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></p>
</div>
<div class="wrap"><div class="wordmark" aria-hidden="true">${lockup()}</div></div>
</footer>`;
}

/* Dedicated campaign shell. Standard site navigation and footer are unchanged. */
function funnelNav() {
  return `<header class="nav sprint-nav"><div class="nav__in">${lockup("", "/")}${btn("primary", "Book a free fit call", "#book")}</div></header>`;
}
function funnelFooter() {
  return `<footer class="sprint-footer"><div class="wrap sprint-footer__in"><div>${lockup("", "/")}<p class="t-small c-muted">Independent product engineering.</p></div><div class="sprint-footer__links"><a href="/work">Our work</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="mailto:${SITE.email}">${SITE.email}</a></div><p class="t-small c-muted">© 2026 Standen Ltd</p></div></footer>`;
}
