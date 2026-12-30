// Page templates. Structure, copy and measurements follow the Figma page frames.
import { SITE, PRINCIPLES, STATEMENT, STEPS, TYPICAL, FAQS, HOME_FAQS, FAQ_GROUPS, SERVICES, CASES, LEGAL } from "./data.mjs";
import { esc, br, btn, tag, pill, mark, img, avatar, heading, crumbs, faqAccordion, faqStatic, emailLine, ld } from "./layout.mjs";

const num = (i) => String(i + 1).padStart(2, "0");
const caseBy = (slug) => CASES.find((c) => c.slug === slug);
const caseUrl = (c) => `/case-studies/${c.slug}`;
const faqItems = (keys) => keys.map((k) => FAQS[k]);

/* ---------- Shared sections ---------- */
function pageHead({ pill: p, h1, lead, trail, narrow = false, hero = false, extra = "" }) {
  return `<header class="wrap page-head${narrow ? " page-head--narrow" : ""}">
${trail ? crumbs(trail) : ""}${p ? pill(p, 'data-reveal style="--d:60"') : ""}
<h1 class="${hero ? "t-hero" : "t-h1"} balance" data-split style="--d:120">${br(h1)}</h1>
${lead ? `<p class="t-body-l c-muted lead pretty" data-reveal style="--d:320">${esc(lead)}</p>` : ""}${extra}
</header>`;
}

function principles() {
  return `<section class="wrap section stack" aria-label="Principles">
<p class="t-h2 statement balance" data-reveal><strong>${esc(STATEMENT[0])}</strong>${esc(STATEMENT[1])}</p>
<div class="grid-3" data-stagger>
${PRINCIPLES.map(([t, d]) => `<article class="card card--principle" data-reveal>${mark()}<div><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></article>`).join("\n")}
</div>
</section>`;
}

const stepsGrid = (small = false) => `<ol class="grid-3" data-stagger>
${STEPS.map(([t, d], i) => `<li class="card card--step${small ? " card--step-s" : ""}" data-reveal><span class="t-title c-cobalt" aria-hidden="true">${num(i)}</span><div><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></li>`).join("\n")}
</ol>`;

function engagement() {
  const terms = (rows) => `<dl class="terms">${rows.map(([k, v]) => `<div><dt class="t-small">${k}</dt><dd class="t-body">${v}</dd></div>`).join("")}</dl>`;
  return `<section class="wrap section stack" aria-labelledby="engagement-title">
<div class="heading">${pill("How we work together")}<h2 class="t-title balance" id="engagement-title" data-split>Start with a project.<br class="br-d"> Build a partnership.</h2><p class="t-body-l c-muted pretty" data-reveal style="--d:120">Whether you have a clearly defined product idea or an existing roadmap that needs more engineering capacity, we structure the engagement around your requirements.</p></div>
<div class="grid-2" data-stagger>
<article class="option" data-reveal>
<div class="option__top"><span class="t-label c-cobalt">01</span><h3 class="t-h2">Initial product build</h3><p class="t-body c-muted">A clearly defined software project designed around a specific commercial objective.</p></div>
${terms([["Delivery", "14 days for suitable, agreed-scope projects"], ["Terms", "50% upfront, 50% on delivery"], ["Ownership", "You keep the custom software and source code"]])}
${btn("ink", "Discuss your project", "/contact")}
</article>
<article class="option option--ink" data-reveal>
<div class="option__top"><span class="t-label c-on-ink">02</span><h3 class="t-h2">Ongoing engineering partnership</h3><p class="t-body c-muted">We work alongside your product team to keep improving and expanding your technology.</p></div>
${terms([["Work", "Feature development and roadmap execution"], ["Upkeep", "Maintenance, monitoring and performance"], ["Terms", "Monthly retainer, scoped around your product"]])}
${btn("light", "Discuss your roadmap", "/contact")}
</article>
</div>
<p class="t-small c-muted center" data-reveal>Ownership is subject to agreed contractual terms and third-party licensing.</p>
</section>`;
}

const faqSection = (title, items, accordion) => `<section class="wrap section stack" aria-labelledby="faq-title">
<div class="heading">${pill("FAQs")}<h2 class="t-title balance" id="faq-title" data-split>${esc(title)}</h2></div>
${accordion ? faqAccordion(items) : faqStatic(items)}
${accordion ? emailLine() : ""}
</section>`;

const person = (q, cls = "") => `<div class="person${cls}">${avatar(q.img, q.name, "48")}<div><span class="t-label">${esc(q.name)}</span><span class="t-small c-on-ink">${esc(q.role)}</span></div></div>`;

/** A client's words always sit in their own wide box, never in a project's picture. */
const quotePanel = (q) => `<figure class="quote-panel" data-reveal="scale"><blockquote class="t-title balance">${esc(q.long)}</blockquote><figcaption>${person(q)}</figcaption></figure>`;
const logoImg = (c) => `<img class="logo" src="/assets/img/${c.logo}" width="240" height="240" alt="${esc(c.name)} logo" loading="lazy" decoding="async">`;

/* ---------- Home ---------- */
export function home() {
  const shot = (c, cls, sizes, eager) => img(c.shot, cls, sizes, eager);
  const [oh, shelf, fx, scrapr] = CASES;
  const workCard = (c) => {
    const media = `<div class="work-card__media" data-cursor="View case study">${c.shot ? shot(c, "shot", "(max-width: 899px) 120vw, 700px") : logoImg(c)}</div>`;
    return `<a class="work-card" href="${caseUrl(c)}" data-reveal>${media}<div class="work-card__row"><h3 class="t-h3">${esc(c.name)}</h3>${tag(c.category)}</div><p class="t-body c-muted">${esc(c.summary)}</p></a>`;
  };
  const body = `<section class="wrap hero" aria-labelledby="hero-title">
${pill("Independent product engineering", 'data-reveal style="--d:80"')}
<div class="hero__copy">
<h1 class="t-hero balance" id="hero-title" data-split style="--d:160">Build technology your<br class="br-d"> competitors can’t buy.</h1>
<p class="t-body-l c-muted lead pretty" data-reveal style="--d:480">We work alongside ambitious B2B businesses to develop proprietary software that strengthens their services and creates lasting commercial value.</p>
</div>
<div class="actions" data-reveal style="--d:600">${btn("primary", "Discuss your project", "/contact")}${btn("secondary", "Explore our work", "/work")}</div>
</section>
<div class="wrap">
<div class="showcase" role="img" aria-label="Software built by Standen: ShelfExact, Scrapr and FX Quant">
<figure class="showcase__l" data-parallax-scroll="0.05">${shot(scrapr, "", "44vw", false).replace(/alt="[^"]*"/, 'alt=""')}</figure>
<figure class="showcase__r" data-parallax-scroll="0.09">${shot(fx, "", "44vw", false).replace(/alt="[^"]*"/, 'alt=""')}</figure>
<figure class="showcase__c" data-parallax-scroll="-0.03">${shot(shelf, "", "(max-width: 899px) 120vw, 66vw", true).replace(/alt="[^"]*"/, 'alt=""')}</figure>
</div>
</div>
${principles()}
<section class="wrap section stack" aria-labelledby="build-title">
${heading({ pill: "What we build", title: "Engineering for the way\nyour business works.", lead: "Software built around how your business sells and delivers its services, so that it becomes part of what makes you different." }).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="build-title"')}
<div class="grid-2" data-stagger>
${SERVICES.map((s, i) => `<a class="card card--service" href="/what-we-build/${s.slug}" data-reveal><span class="t-label c-cobalt num">${num(i)}</span><div><h3 class="t-h2">${esc(s.name)}</h3><p class="t-body c-muted">${esc(s.lead)}</p></div></a>`).join("\n")}
</div>
<div class="involved" data-reveal><p class="t-label c-muted">Typical projects</p><ul class="tags">${TYPICAL.map((t) => `<li>${tag(t)}</li>`).join("")}</ul></div>
<div data-reveal>${btn("secondary", "Explore what we build", "/what-we-build")}</div>
</section>
<section class="wrap section stack" aria-labelledby="work-title">
${heading({ pill: "Selected work", title: "Good engineering starts with\nunderstanding the business.", lead: "Genuine projects, described as they are: the business context, what we developed and how the software fits into the client’s operations." }).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="work-title"')}
<div class="work-grid">
${[oh, shelf, fx, scrapr].map(workCard).join("\n")}
</div>
${quotePanel(oh.quote)}
<div data-reveal>${btn("secondary", "All work", "/work")}</div>
</section>
<section class="wrap section stack" aria-labelledby="approach-title">
${heading({ pill: "Approach", title: "An extension of your product team.", lead: "You work directly with Standen throughout, from the first product discussion to delivery and continued development." }).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="approach-title"')}
${stepsGrid()}
</section>
${engagement()}
<section class="wrap section" aria-labelledby="founder-title">
<div class="founder">
<div class="founder__photo" data-reveal="clip"><img src="/assets/img/tomas-jones.webp" width="640" height="640" alt="Tomas Jones, founder of Standen" loading="lazy" decoding="async"></div>
<div class="founder__text">
${pill("Founder")}
<h2 class="t-title" id="founder-title" data-split>Built by someone who has<br class="br-d"> built a business.</h2>
<p class="t-body c-muted" data-reveal>Standen was founded by Tomas Jones, a British software entrepreneur who built and sold his first B2B software business at seventeen. Having seen both the technical and commercial sides of developing software, he set up Standen to help other businesses build technology with a clear purpose.</p>
<p class="t-body c-muted" data-reveal>Today Standen works directly with founders and product leaders, combining entrepreneurial understanding with hands-on engineering.</p>
<div class="founder__name" data-reveal><span class="t-h3">Tomas Jones</span><span class="t-body c-muted">Founder, Standen</span></div>
<div data-reveal>${btn("secondary", "Connect with Tomas on LinkedIn", SITE.linkedin)}</div>
</div>
</div>
</section>
${faqSection("Frequently asked questions", faqItems(HOME_FAQS), true)}`;
  return {
    path: "/", current: "/", body, core: true,
    title: "Standen | Proprietary software for B2B businesses",
    description: "Standen builds proprietary software for ambitious B2B businesses: products you own, built around how you sell and deliver your services.",
    schema: [ld.page("WebPage", { path: "/", title: "Standen | Proprietary software for B2B businesses", description: SITE.entity }), ld.faq(faqItems(HOME_FAQS))],
  };
}

/* ---------- Work ---------- */
export function work() {
  const p = { path: "/work", title: "Work and case studies | Standen", description: "Genuine projects, described as they are: the business context, what we developed and how the software fits into the client’s operations." };
  const project = (c) => {
    const media = `<a class="project__media" href="${caseUrl(c)}" data-reveal="clip" data-cursor="View case study" aria-label="${esc(c.name)} case study">${c.shot ? img(c.shot, "", "(max-width: 899px) 115vw, 1040px", false, 'data-parallax="-0.05"') : logoImg(c)}</a>`;
    return `<article class="project">${media}
<div class="project__info"><div class="project__id" data-reveal>${tag(c.category)}<h2 class="t-h2">${esc(c.name)}</h2>${btn("secondary", "View case study", caseUrl(c), `aria-label="View the ${esc(c.name)} case study"`, "only-d")}</div><p class="t-body-l c-muted pretty" data-reveal style="--d:100">${esc(c.summary)}</p>${btn("secondary", "View case study", caseUrl(c), `aria-label="View the ${esc(c.name)} case study" data-reveal`, "only-m")}</div>
</article>`;
  };
  const body = `${pageHead({ pill: "Work", h1: "Good engineering starts with\nunderstanding the business.", lead: p.description })}
<div class="wrap projects">
${CASES.map(project).join("\n")}
</div>
<section class="wrap section" aria-label="Testimonial">${quotePanel(CASES.find((c) => c.quote).quote)}</section>`;
  return { ...p, current: "/work", body, core: true, schema: [ld.page("CollectionPage", p), ld.list(CASES.map((c) => [c.name, caseUrl(c)])), ld.crumbs([["Home", "/"], ["Work", "/work"]])] };
}

/* ---------- What we build ---------- */
export function whatWeBuild() {
  const p = { path: "/what-we-build", title: "What we build: proprietary software and applied AI | Standen", description: "Proprietary products, data and intelligence systems, applied AI and product development, built around how your business works." };
  const body = `${pageHead({ pill: "What we build", h1: "Engineering for the way\nyour business works.", lead: "Software built around how your business sells and delivers its services, so that it becomes part of what makes you different." })}
<section class="wrap section--96" aria-label="Expertise">
<div class="rows">
${SERVICES.map((s, i) => `<a class="row row--expertise" href="/what-we-build/${s.slug}" data-reveal><span class="t-label c-cobalt">${num(i)}</span><h2 class="t-h2">${esc(s.name)}</h2><p class="t-body-l c-muted pretty">${esc(s.lead)}</p></a>`).join("\n")}
</div>
</section>
<section class="wrap section--120" aria-labelledby="typical-title">
<div class="panel panel--split" data-reveal>
<div class="split__head">${pill("In practice", "")}<h2 class="t-title" id="typical-title">Typical projects</h2></div>
<ul class="items">${TYPICAL.map((t) => `<li><span class="bullet"></span><span class="t-body-l">${esc(t)}</span></li>`).join("")}</ul>
</div>
</section>
${principles()}`;
  return { ...p, current: "/what-we-build", body, core: true, schema: [ld.page("CollectionPage", p), ld.list(SERVICES.map((s) => [s.h1, `/what-we-build/${s.slug}`])), ld.crumbs([["Home", "/"], ["What we build", p.path]])] };
}

/* ---------- Approach ---------- */
export function approach() {
  const p = { path: "/approach", title: "How we work: understand, build, evolve | Standen", description: "You work directly with Standen throughout, from the first product discussion to delivery and continued development." };
  const body = `${pageHead({ pill: "Approach", h1: "An extension of\nyour product team.", lead: p.description })}
<section class="wrap section--96" aria-label="How a project runs">
${stepsGrid()}
</section>
${engagement()}
${faqSection("Frequently asked questions", faqItems(HOME_FAQS), true)}`;
  return { ...p, current: "/approach", body, core: true, schema: [ld.page("WebPage", p), ld.faq(faqItems(HOME_FAQS)), ld.crumbs([["Home", "/"], ["Approach", p.path]])] };
}

/* ---------- About ---------- */
export function about() {
  const p = { path: "/about", title: "About Standen and founder Tomas Jones", description: "Standen was founded by Tomas Jones, a British software entrepreneur who built and sold his first B2B software business at seventeen." };
  const scrapr = caseBy("scrapr-io");
  const body = `${pageHead({ pill: "About", h1: "Built by someone who\nhas built a business.", lead: "Standen works directly with founders and product leaders, combining entrepreneurial understanding with hands-on engineering." })}
<section class="wrap section--96" aria-label="Founder">
<div class="founder founder--about">
<div class="founder__photo" data-reveal="clip"><img src="/assets/img/tomas-jones.webp" width="640" height="640" alt="Tomas Jones, founder of Standen" fetchpriority="high" decoding="async"></div>
<div class="founder__text">
${pill("Founder")}
<h2 class="t-h2" data-reveal>Standen was founded by Tomas Jones, a British software entrepreneur who built and sold his first B2B software business at seventeen.</h2>
<p class="t-body-l c-muted pretty" data-reveal>Having seen both the technical and commercial sides of developing software, he set up Standen to help other businesses build technology with a clear purpose.</p>
<p class="t-body-l c-muted pretty" data-reveal>Today Standen works directly with founders and product leaders, combining entrepreneurial understanding with hands-on engineering.</p>
<div class="founder__name" data-reveal><span class="t-h3">Tomas Jones</span><span class="t-body c-muted">Founder, Standen</span></div>
<div data-reveal>${btn("secondary", "Connect with Tomas on LinkedIn", SITE.linkedin)}</div>
</div>
</div>
</section>
${principles()}
<section class="wrap section--120" aria-labelledby="own-title">
<div class="panel own" data-reveal>
<div class="own__text">${pill("Built and sold", "")}<h2 class="t-h2" id="own-title">Work for clients, and a product built and sold.</h2><p class="t-body c-muted">Scrapr is a lead-generation platform bringing lead collection, enrichment and export into one workflow. Built and developed by Tomas.</p>${btn("ink", "Explore our work", "/work")}</div>
<a class="own__shot" href="${caseUrl(scrapr)}" aria-label="Scrapr case study" data-cursor="View case study">${img(scrapr.shot, "", "(max-width: 899px) 130vw, 860px")}</a>
</div>
</section>`;
  return { ...p, current: "/about", body, core: true, schema: [ld.page("AboutPage", p), ld.crumbs([["Home", "/"], ["About", p.path]])] };
}

/* ---------- Contact ---------- */
export function contact() {
  const p = { path: "/contact", title: "Contact Standen: discuss your project", description: "Tell us what you’re working towards. We’ll explore how the right technology could help you get there." };
  const field = (id, label, input, error) => `<div class="field"><label for="f-${id}">${label}</label>${input}<span class="field__error" id="e-${id}">${error}</span></div>`;
  const body = `${pageHead({ pill: "Contact", h1: "What could your\nbusiness build next?", lead: p.description })}
<section class="wrap section--96 section--end" aria-label="Enquiry">
<div class="contact">
<form class="form" action="https://formsubmit.co/ajax/${SITE.email}" method="post" data-contact data-success="/contact/thank-you" novalidate data-reveal>
<h2 class="t-h2">Start a conversation</h2>
<div class="form__row">
${field("name", "Name", `<input id="f-name" name="name" type="text" autocomplete="name" placeholder="Your name" required aria-describedby="e-name">`, "Please add your name.")}
${field("email", "Work email", `<input id="f-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required aria-describedby="e-email">`, "Please add a valid email address.")}
</div>
${field("company", "Company", `<input id="f-company" name="company" type="text" autocomplete="organization" placeholder="Company name">`, "")}
${field("message", "What are you working towards?", `<textarea id="f-message" name="message" placeholder="Tell us about the product, your timing and what you need built." required aria-describedby="e-message"></textarea>`, "Please tell us a little about the project.")}
<input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="form__foot">${btn("primary", "Start a conversation", "", 'type="submit"')}<p class="t-small c-muted">Prefer email? <a class="link link--on" href="mailto:${SITE.email}">${SITE.email}</a></p><p class="form__status" role="alert"></p></div>
</form>
<div class="ways" data-stagger>
<a class="way" href="mailto:${SITE.email}" data-reveal><span class="t-label c-muted">Email</span><span class="t-h3">${SITE.email}</span></a>
<a class="way" href="${SITE.calendar}" target="_blank" rel="noopener" data-reveal><span class="t-label c-muted">Book a discovery call</span><span class="t-h3">Book a call</span><span class="t-body c-muted">Bring your idea or existing product.</span></a>
<a class="way" href="${SITE.linkedin}" target="_blank" rel="noopener" data-reveal><span class="t-label c-muted">LinkedIn</span><span class="t-h3">Connect with Tomas</span></a>
<div class="way way--ink" data-reveal><h2 class="t-h3">${esc(FAQS.first[0])}</h2><p class="t-body c-on-ink">${esc(FAQS.first[1])}</p></div>
</div>
</div>
</section>`;
  return { ...p, current: "", cta: false, body, core: true, schema: [ld.page("ContactPage", p), ld.crumbs([["Home", "/"], ["Contact", p.path]])] };
}

/* ---------- Case study ---------- */
export function caseStudy(c, i) {
  const next = CASES[(i + 1) % CASES.length];
  const path = caseUrl(c);
  const trail = [["Work", "/work"], ["Case studies", "/work"], [c.name]];
  const media = c.logo
    ? `<img class="logo" src="/assets/img/${c.logo}" width="240" height="240" alt="${esc(c.name)} logo" decoding="async">`
    : img(c.shot, "shot", "(max-width: 899px) 115vw, 1080px", true, 'data-parallax="-0.04"');
  const body = `${pageHead({ pill: `Case study · ${c.category}`, h1: c.name, lead: c.lead, trail, narrow: true, hero: true })}
<section class="wrap section--72 overview" aria-label="Overview">
<div class="cs-media" data-reveal="clip" style="--d:200">${media}</div>
<dl class="facts" data-reveal>${c.facts.map(([k, v]) => `<div><dt class="t-small c-muted">${k}</dt><dd class="t-h3">${esc(v)}</dd></div>`).join("")}</dl>
</section>
<section class="wrap section--96" aria-label="Story">
<div class="rows">
<div class="row row--story" data-reveal><h2 class="t-h2">The challenge</h2><p class="t-body-l c-muted pretty">${esc(c.challenge)}</p></div>
<div class="row row--story" data-reveal><h2 class="t-h2">What we delivered</h2><p class="t-body-l c-muted pretty">${esc(c.delivered)}</p></div>
</div>
</section>
<section class="wrap section stack" aria-labelledby="results-title">
<div class="heading">${pill("Outcome")}<h2 class="t-title" id="results-title" data-split>Results</h2></div>
<ol class="${c.results.length === 3 ? "grid-3" : "grid-2"}" data-stagger>
${c.results.map((r, n) => `<li class="card card--result" data-reveal><span class="t-label c-cobalt" aria-hidden="true">${num(n)}</span><p class="t-h3">${esc(r)}</p></li>`).join("\n")}
</ol>
<div class="involved" data-reveal><h3 class="t-label c-muted">What it involved</h3><ul class="tags">${c.involved.map((t) => `<li>${tag(t)}</li>`).join("")}</ul></div>
</section>
${c.quote ? `<section class="wrap section" aria-label="Testimonial">${quotePanel(c.quote)}</section>` : ""}
<section class="wrap section" aria-label="Next case study">
<a class="panel next" href="${caseUrl(next)}" data-reveal><div><span class="t-label c-muted">Next case study</span><span class="t-title">${esc(next.name)}</span>${tag(next.category)}</div><span class="btn btn--ink" aria-hidden="true"><span>View case study</span><span class="btn__arrow"><svg viewBox="0 0 18 18" fill="none"><path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 18 18" fill="none"><path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span></a>
</section>`;
  const og = `/assets/og/${c.slug}.png`;
  const schema = [
    ld.article({ title: `${c.name} case study`, excerpt: c.description }, path, { image: og, fields: { about: c.facts.map(([k, v]) => ({ "@type": "PropertyValue", name: k, value: v })) } }),
    ld.crumbs([["Home", "/"], ["Work", "/work"], [c.name, path]]),
  ];
  if (c.quote) schema.push({ "@type": "Review", itemReviewed: { "@id": SITE.origin + "/#organization" }, author: { "@type": "Person", name: c.quote.name, jobTitle: c.quote.role }, reviewBody: c.quote.long.replace(/[“”]/g, "") });
  return { path, title: c.title, description: c.description, current: "/work", body, schema, og, ogType: "article" };
}

/* ---------- Service ---------- */
export function service(s) {
  const path = `/what-we-build/${s.slug}`;
  const related = s.related.map(caseBy);
  const body = `${pageHead({ pill: "What we build", h1: s.h1, lead: s.lead, trail: [["What we build", "/what-we-build"], [s.name]], narrow: true, extra: `\n<div class="actions" data-reveal style="--d:420">${btn("primary", "Discuss your project", "/contact")}${btn("secondary", "Explore our work", "/work")}</div>` })}
<section class="wrap section--72" aria-labelledby="short-title">
<div class="panel answer" data-reveal><h2 class="t-label c-cobalt" id="short-title">In short</h2><p class="t-h3 pretty">${esc(s.answer)}</p></div>
</section>
<section class="wrap section" aria-labelledby="covers-title">
<div class="split">
<div class="split__head">${pill("Scope")}<h2 class="t-title" id="covers-title" data-split>What this covers</h2></div>
<ul class="items items--ruled" data-reveal>${s.covers.map((t) => `<li><span class="bullet"></span><span class="t-body-l">${esc(t)}</span></li>`).join("")}</ul>
</div>
</section>
<section class="wrap section stack" aria-labelledby="runs-title">
<div class="heading">${pill("Approach")}<h2 class="t-title balance" id="runs-title" data-split>How a project runs</h2></div>
${stepsGrid(true)}
</section>
<section class="wrap section stack" aria-labelledby="related-title">
<div class="heading">${pill("Selected work")}<h2 class="t-title balance" id="related-title" data-split>Related work</h2></div>
<div class="grid-2" data-stagger>
${related.map((c) => `<a class="related-card card-link" href="${caseUrl(c)}" data-reveal>${tag(c.category)}<h3 class="t-h2">${esc(c.name)}</h3><p class="t-body c-muted">${esc(c.short || c.lead)}</p><span class="arrow-link">View case study <i aria-hidden="true">→</i></span></a>`).join("\n")}
</div>
</section>
${faqSection("Frequently asked questions", s.faqs, false)}`;
  const p = { path, title: s.title, description: s.description };
  return { ...p, current: "/what-we-build", body, schema: [ld.page("WebPage", p), ld.service(s, path), ld.faq(s.faqs), ld.crumbs([["Home", "/"], ["What we build", "/what-we-build"], [s.name, path]])] };
}

/* ---------- FAQs ---------- */
export function faqs() {
  const p = { path: "/faqs", title: "FAQs: pricing, timelines and code ownership | Standen", description: "Straight answers on how projects are priced, how long a build takes, what happens after launch and who owns the code." };
  const all = FAQ_GROUPS.flatMap(([, keys]) => faqItems(keys));
  const body = `${pageHead({ pill: "FAQs", h1: "Frequently asked questions", lead: "Straight answers on pricing, timelines, ownership and how we work.", narrow: true })}
<section class="wrap section--96" aria-label="Questions">
<div class="rows">
${FAQ_GROUPS.map(([g, keys]) => `<div class="row row--faq" data-reveal><h2 class="t-h2">${g}</h2><div class="qa-list">${faqItems(keys).map(([q, a]) => `<div class="qa"><h3 class="t-h3">${esc(q)}</h3><p class="t-body-l c-muted pretty">${esc(a)}</p></div>`).join("")}</div></div>`).join("\n")}
</div>
<div style="padding-top:48px">${emailLine()}</div>
</section>`;
  return { ...p, current: "", body, schema: [ld.page("WebPage", p), ld.faq(all), ld.crumbs([["Home", "/"], ["FAQs", p.path]])] };
}

/* ---------- Legal ---------- */
export function legal(key) {
  const d = LEGAL[key];
  const path = `/${key}`;
  const id = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const body = `<header class="wrap page-head page-head--narrow">${pill("Legal", 'data-reveal style="--d:60"')}<h1 class="t-h1 balance" data-split style="--d:120">${d.h1}</h1><p class="t-small c-muted" data-reveal style="--d:300">Last updated: ${d.updated}</p></header>
<section class="wrap section--72 section--end">
<div class="article">
<nav class="toc" aria-label="On this page" data-reveal><h2 class="t-label">On this page</h2>${d.sections.map(([t]) => `<a href="#${id(t)}">${t}</a>`).join("")}</nav>
<div class="legal-text" data-reveal>
<p class="t-body-l">${esc(d.intro)}</p>
${d.sections.map(([t, x]) => `<section id="${id(t)}"><h2 class="t-h2">${t}</h2><div class="rich"><p>${x}</p></div></section>`).join("\n")}
</div>
</div>
</section>`;
  const p = { path, title: d.title, description: d.description };
  return { ...p, cta: false, body, schema: [ld.page("WebPage", p), ld.crumbs([["Home", "/"], [d.h1, path]])] };
}

/* ---------- 404 and thank you ---------- */
export function notFound() {
  const body = `<section class="wrap message">
<p class="t-display" aria-hidden="true" data-reveal="scale">404</p>
<h1 class="t-title balance" data-split style="--d:150">This page doesn’t exist.</h1>
<p class="t-body-l c-muted lead" data-reveal style="--d:300">The link may be out of date, or the page may have moved.</p>
<div class="actions" data-reveal style="--d:400">${btn("ink", "Back to home", "/")}${btn("secondary", "Explore our work", "/work")}</div>
<nav class="quick" aria-label="Popular pages" data-reveal style="--d:500">${[["What we build", "/what-we-build"], ["Approach", "/approach"], ["Insights", "/insights"], ["FAQs", "/faqs"], ["Contact", "/contact"]].map(([l, h]) => tag(l, h)).join("")}</nav>
</section>`;
  return { path: "/404", title: "Page not found | Standen", description: "", noindex: true, cta: false, body };
}

export function thankYou() {
  const body = `<section class="wrap message message--thanks">
<div data-reveal="scale">${mark()}</div>
<h1 class="t-title balance" data-split style="--d:150">Thank you. Your enquiry is with us.</h1>
<p class="t-body-l c-muted lead pretty" data-reveal style="--d:300">On the first call, we talk through your idea or existing product, what you need built and your intended timing. From there, we agree the next step towards a scope and quote.</p>
<div class="actions" data-reveal style="--d:400">${btn("ink", "Back to home", "/")}${btn("secondary", "Explore our work", "/work")}</div>
</section>`;
  return { path: "/contact/thank-you", title: "Thank you | Standen", description: "", noindex: true, cta: false, body };
}
