// Startup Backlog Sprint: the startup version of the agency Sprint page (profit-sprint.mjs),
// composed from the same shared layout, components and motion.
import { SITE, CASES } from "./data.mjs";
import { esc, btn, pill, img, avatar, heading, faqAccordion, ld } from "./layout.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=startup_sprint";
// Every button goes straight to the calendar, so booking takes one tap from anywhere on the page.
const call = (type = "primary", label = "Book a free call") => btn(type, label, booking);
const head = (id, label, title, lead) => heading({ pill: label, title, lead }).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="' + id + '"');
const terms = (rows) => `<dl class="terms">${rows.map(([k, v]) => `<div><dt class="t-small">${esc(k)}</dt><dd class="t-body">${esc(v)}</dd></div>`).join("")}</dl>`;
const num = (i) => String(i + 1).padStart(2, "0");
const person = (q) => `<div class="person">${avatar(q.img, q.name, "48")}<div><span class="t-label">${esc(q.name)}</span><span class="t-small c-on-ink">${esc(q.role)}</span></div></div>`;


// Results from the case studies, the client's own account and Tomas's record. None of these are Sprint results.
const results = [
  ["Launch", "21 days", "to get OhMyPod built and live"],
  ["Demand", "About 500", "people signed up for OhMyPod’s beta"],
  ["Speed", "12 days", "to build FX Quant’s research platform"],
  ["Exit", "Sold", "Tomas’s first SaaS, at seventeen"],
];

// Three headers to choose from. Same offer, same page underneath.
const headers = {
  a: `We’ll plan and price up to 3 stuck features and get the best one working in 14 days <span class="c-muted">by building alongside your team, so you go from “it’s on the roadmap” to</span> <span class="u nb">“here, try it.”</span>`,
  b: `OhMyPod was live in 21 days. FX Quant took 12. Give us 14 and we’ll get your most wanted feature working, <span class="c-muted">so you go from “it’s on the roadmap” to</span> <span class="u nb">“here, try it.”</span>`,
  c: `Up to 3 stuck features planned and priced, and the best one working in 14 days. <span class="c-muted">If none of them is worth building,</span> <span class="u">you get your money back.</span>`,
};

const row = (a, b, on = false) => `<li${on ? ' class="on"' : ""}><span>${esc(a)}</span><span>${esc(b)}</span></li>`;
const steps = [
  {
    t: "Pick what’s stuck", d: "You bring up to three features that keep slipping. Together we choose the one to get working first.",
    label: "Your backlog", note: "Example",
    art: `<ul class="ex">${row("Bulk import for new customers", "Working version", true)}${row("Usage reports", "Plan and price", true)}${row("Approval flow for bigger teams", "Plan and price", true)}${row("Dark mode", "Can wait")}</ul>`,
    notes: [["Three at most", "A short list means each one gets a proper answer."], ["One goes first", "We pick the feature your customers or your team would use soonest."]],
  },
  {
    t: "Get the best one working", d: "We build alongside your team while your engineers stay on the roadmap. We need one person who knows the product, for a few hours.",
    label: "ShelfExact", note: "Actual screenshot",
    art: "shot",
    notes: [["You can use it", "It’s software your team can click through, so you’re judging the real thing."], ["Your live product is safe", "Nothing touches it until you’ve reviewed the work."]],
  },
  {
    t: "Know what each one costs", d: "Every feature on your list gets a plan and a price, so you can decide with real numbers in front of you.",
    label: "Your costed plan", note: "Example",
    art: `<ul class="ex">${row("Bulk import", "$7,500", true)}${row("Usage reports", "$9,000", true)}${row("Approval flow", "Not worth it yet")}</ul>`,
    notes: [["Build and running costs", "You see what it takes to finish each feature and to keep it running."], ["A straight answer", "If something isn’t worth building, the plan says so."]],
  },
  {
    t: "Decide on the final call", d: "Try the working version, look at the prices and choose what happens next.",
    label: "Your three options", note: "You choose",
    art: `<ul class="ex">${row("Finish it with us", "Fixed quote", true)}${row("Hand the plans to your team", "Yours to keep", true)}${row("Nothing’s worth building", "$1,500 back", true)}</ul>`,
    notes: [["No pressure to carry on", "The plans are written so any good developer can use them."], ["The refund is your call", "You tell us on the final call, and we send the money back."]],
  },
];

const faqs = [
  ["What will I have after two weeks?", "A small working version of one feature that your team can try, and a costed plan for up to three. It shows you whether the idea is worth finishing. It isn’t a finished feature for all your customers."],
  ["What exactly is guaranteed?", "If nothing turns out to be worth building, you get the full $1,500 back. You decide that, and you tell us on the final call. You’d keep the plans, and the working version would stay with us. We agree the full terms before you pay."],
  ["What do you need from us?", "Up to three features you want looked at, the access you’re happy to give, and one person who knows the product for a few hours."],
  ["We already have developers. Does this still work?", "Yes. We can work in your stack, follow how your team already does things and hand over at the end. Your team can also take the plans and build from them."],
  ["What does it cost to finish a feature?", "Builds start at $7,500, and you get a fixed quote before any work begins. If you sign within 30 days of the final call, the $1,500 you’ve paid comes off that first build."],
  ["When do the 14 days start?", "When you’ve paid, we have the access and examples we agreed on, and we’ve had the kickoff. If something important arrives late, we agree on a new date."],
  ["Who owns the code?", "You do, once the Sprint is paid for and unless you’ve taken the refund. That’s subject to the terms we agree and any third-party licenses."],
  ["Are the results on this page from Sprints?", "No. They come from full products we’ve built, and the Sprint is a newer, smaller way to start. That’s one reason the fee is refundable."],
];

// Keep the campaign tags a visitor arrived with (LinkedIn, email) on the booking link, instead of the default website ones.
const keepTags = `<script>(function(){var q=new URLSearchParams(location.search);document.querySelectorAll('a[href*="calendly.com/standen"]').forEach(function(a){var u=new URL(a.href);["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){if(q.get(k))u.searchParams.set(k,q.get(k))});a.href=u})})()</script>`;


// Only this page: one button and no menu, a header that can hold a long headline, result cards and the step timeline.
const css = `<style>
.nav__links,.nav__burger,.menu{display:none!important}
.nav .nav__cta{display:inline-flex!important}
.ss-hero h1{max-width:1120px;line-height:1.08;text-wrap:balance}
.ss-hero .nb{white-space:nowrap}.ss-hero .u{text-decoration:underline;text-decoration-color:var(--cobalt);text-decoration-thickness:.07em;text-underline-offset:.13em}
.ss-hero.hero{padding-top:36px;padding-bottom:var(--s56);gap:24px}
.ss-hero .lead{max-width:800px}
.ss-hero .btn,.ss-big .btn{height:64px;border-radius:32px;padding:0 32px 0 34px;font-size:20px}
.ss-act{display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center}
.ss-results{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin:0}
.ss-results>div{display:flex;flex-direction:column;gap:14px;padding:var(--s32);border-radius:var(--r-m);background:var(--ink);color:var(--white)}
.ss-results dd{margin:0}.ss-results .n{white-space:nowrap;font-size:clamp(25px,3.4vw,48px)}
.ss-steps{width:100%;max-width:1040px;display:flex;flex-direction:column;gap:var(--s72)}
.ss-steps>li{position:relative;display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 28px}
.ss-steps>li:not(:last-child)::after{content:"";position:absolute;left:31.5px;top:80px;bottom:calc(-1*var(--s72) + 16px);width:1px;background:var(--line)}
.ss-n{display:grid;place-items:center;width:64px;height:32px;border-radius:0 16px 16px 0;background:var(--cobalt);color:var(--white);margin-top:4px}
.ss-steps h3{margin-bottom:10px}
.ss-art{margin-top:28px;border-radius:var(--r-m);background:var(--paper);overflow:hidden}
.ss-art__bar{display:flex;justify-content:space-between;gap:16px;padding:18px 28px;border-bottom:1px solid var(--line)}
.ss-art__in{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:36px;padding:28px;align-items:center}
.ss-art img{width:100%;height:auto;border-radius:14px;box-shadow:0 0 0 1px var(--line)}
.ex{background:var(--white);border-radius:16px;box-shadow:0 0 0 1px var(--line);padding:6px 22px}
.ex li{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:17px 0;font-size:16px;line-height:1.35;color:var(--muted)}
.ex li+li{border-top:1px solid var(--line)}
.ex li.on span:first-child{color:var(--ink);font-weight:500}.ex li span:last-child{text-align:right;flex:none;max-width:48%}
.ex li.on span:last-child{color:var(--ink)}
.ss-notes{display:flex;flex-direction:column;gap:24px}
.ss-notes li{display:flex;gap:14px}.ss-notes .bullet{margin-top:8px}
.ss-notes strong{display:block;font-weight:600;margin-bottom:4px}
.ss-cases .work-card__media{height:clamp(220px,27vw,350px)}
.ss-ba{display:grid;gap:16px}
.ss-ba li{display:flex;gap:12px}.ss-ba li+li{margin-top:8px}.ss-ba .bullet{margin-top:8px}
.ss-ba>div{padding-top:16px;border-top:1px solid var(--line)}
@media (max-width:899px){
.ss-cases .work-card__media--quote{height:auto;gap:28px}
.ss-hero.hero{padding-top:12px;gap:18px}.ss-hero h1{font-size:31px;line-height:1.12}
.ss-hero .lead{font-size:17px;line-height:1.45}
.ss-hero .actions,.ss-hero .btn,.ss-big .btn{width:100%}
.ss-results{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.ss-results>div{padding:20px 18px;gap:10px}.ss-results .n{font-size:25px}
.ss-steps>li{grid-template-columns:minmax(0,1fr);gap:16px}.ss-steps>li::after{display:none}
.ss-n{width:52px;height:26px;margin:0}
.ss-art{margin-top:20px}.ss-art__bar{padding:14px 18px}.ss-art__in{grid-template-columns:minmax(0,1fr);gap:24px;padding:18px}
.ex{padding:4px 16px}.ex li{font-size:15px;padding:14px 0}
}
</style>`;

export function startupSprint(version = "a") {
  const p = {
    path: version === "a" ? "/startup-sprint" : `/startup-sprint-${version}`,
    title: "Startup Backlog Sprint | Standen",
    description: "Up to three stuck features planned and priced, and the best one working in 14 days. $1,500, refunded if nothing is worth building.",
    lang: "en-US",
    noindex: true,
    cta: false,
    core: true,
    navAction: ["Book a free call", booking],
    head: css,
  };
  const by = (slug) => CASES.find((c) => c.slug === slug);
  const [oh, shelf, fx, scrapr] = ["ohmypod", "shelfexact", "fx-quant-research-platform", "scrapr-io"].map(by);
  const bigCall = (note) => `<div class="ss-act ss-big" data-reveal>${call()}${note ? `<p class="t-small c-muted">${esc(note)}</p>` : ""}</div>`;
  const result = (c, title, before, after) => `<a class="work-card" href="/case-studies/${c.slug}" data-reveal>
${c.shot ? `<div class="work-card__media" data-cursor="View case study">${img(c.shot, "shot", "(max-width: 899px) 120vw, 700px")}</div>` : `<div class="work-card__media work-card__media--quote" data-cursor="View case study"><p class="t-h2 balance">${esc(c.quote.short)}</p>${person(c.quote)}</div>`}
<div><h3 class="t-h2 balance">${esc(title)}</h3></div>
<div class="ss-ba"><div><p class="t-label c-muted">Before</p><p class="t-body">${esc(before)}</p></div>
<div><p class="t-label c-muted">After</p><ul>${after.map((t) => `<li class="t-body"><span class="bullet"></span><span>${esc(t)}</span></li>`).join("")}</ul></div></div></a>`;
  const body = `<section class="wrap hero ss-hero" aria-labelledby="hero-title">
<p class="t-small c-muted">From the people who built OhMyPod, ShelfExact and FX Quant</p>
${pill("For startup founders", "")}
<h1 class="t-title" id="hero-title">${headers[version]}</h1>
<p class="t-body-l c-muted lead pretty">You choose the features. We plan and price them all and build the best one with your team, while your engineers stay on the roadmap. <strong style="color:var(--ink);font-weight:600">$1,500, fixed.</strong></p>
<div class="actions">${call()}</div>
<p class="t-body">P.S. ${version === "c" ? "You decide that on the final call, and you keep the plans either way." : "If nothing turns out to be worth building, you get your money back."}</p>
</section>

<section class="wrap" aria-label="Products we’ve built">
<div class="showcase" data-reveal="scale">
<figure class="showcase__l">${img(scrapr.shot, "", "45vw")}</figure>
<figure class="showcase__c">${img(shelf.shot, "", "(max-width: 899px) 120vw, 840px", true)}</figure>
<figure class="showcase__r">${img(fx.shot, "", "45vw")}</figure>
</div>
</section>

<section class="wrap section--24" aria-label="Results">
<dl class="ss-results" data-stagger>${results.map(([k, n, d]) => `<div data-reveal><dt class="t-label c-on-ink">${esc(k)}</dt><dd class="t-title n">${esc(n)}</dd><dd class="t-body c-on-ink">${esc(d)}</dd></div>`).join("")}</dl>
</section>

<section class="wrap section stack" id="how-it-works" aria-labelledby="method-title">
${head("method-title", "How it works", "How we get a stuck feature working in 14 days.")}
<ol class="ss-steps">${steps.map((s, i) => `<li><span class="ss-n t-label" aria-hidden="true">${num(i)}</span><div><h3 class="t-h2">${esc(s.t)}</h3><p class="t-body-l c-muted pretty">${esc(s.d)}</p>
<div class="ss-art" data-reveal><div class="ss-art__bar"><span class="t-label">${esc(s.label)}</span><span class="t-small c-muted">${esc(s.note)}</span></div><div class="ss-art__in">${s.art === "shot" ? img(shelf.shot, "", "(max-width: 899px) 90vw, 540px") : s.art}<ul class="ss-notes">${s.notes.map(([a, b]) => `<li><span class="bullet"></span><p class="t-body c-muted"><strong class="c-ink" style="color:var(--ink)">${esc(a)}</strong>${esc(b)}</p></li>`).join("")}</ul></div></div></div></li>`).join("")}</ol>
${bigCall()}
</section>

<section class="wrap section stack ss-cases" id="results" aria-labelledby="work-title">
${head("work-title", "Case studies", "Shipped, launched and sold.", "Four products we’ve built, and what happened next.")}
<div class="work-grid">
${result(oh, "Live in 21 days. About 500 beta sign-ups.", "A founder with a clear idea and no product to show for it.", ["Built and live in 21 days", "About 500 people signed up for the beta", "The founder owns the code, database and hosting"])}
${result(fx, "A full research platform in 12 days.", "Market data, backtesting and signals scattered across different places.", ["Everything in one platform", "Automated backtesting", "Delivered in 12 days"])}
${result(shelf, "One product on web, iOS and Android.", "Stock in several locations, with no single place to keep track of it.", ["Three platforms, one inventory system", "Scan, receive, move and audit stock in one place"])}
${result(scrapr, "Built from scratch, then sold.", "Slow manual research to find leads, check them and export them.", ["Collecting, enriching and exporting leads in one product", "Sold by Tomas at seventeen"])}
</div>
${bigCall("These were full product builds. The Sprint is a smaller way to start.")}
</section>

<section class="wrap section stack" aria-labelledby="offer-title">
${head("offer-title", "The offer", "Worth building, or your money back.")}
<div class="grid-2" data-stagger>
<article class="option option--ink" data-reveal>
<div class="option__top"><span class="t-label c-on-ink">The Startup Backlog Sprint</span><h3 class="t-title">$1,500</h3><p class="t-body c-muted">If nothing turns out to be worth building, you get all of it back.</p></div>
${terms([["You get", "One feature working, and a costed plan for up to three"], ["It takes", "Two weeks, alongside your team"], ["You keep", "The plans, either way"]])}
${call("light")}
</article>
<article class="option" id="fixed-quote" data-reveal>
<div class="option__top"><span class="t-label c-cobalt">Already know what you want?</span><h3 class="t-title">From $7,500</h3><p class="t-body c-muted">If one feature clearly needs building, skip the Sprint and get a quote.</p></div>
${terms([["You get", "The finished feature, for a fixed price agreed first"], ["You pay", "Half at the start and half once you’ve accepted it"], ["Worth knowing", "The refund belongs to the Sprint, so it doesn’t cover a build"]])}
${call("ink", "Get a quote")}
</article>
</div>
</section>

<section class="wrap section" aria-labelledby="founder-title">
<div class="founder">
<div class="founder__photo" data-reveal="clip"><img src="/assets/img/tomas-jones.webp" width="640" height="640" alt="Tomas Jones, founder of Standen" loading="lazy" decoding="async"></div>
<div class="founder__text">
${pill("Who builds it")}
<h2 class="t-title" id="founder-title" data-split>I’ve built and sold my own software. Now I’ll build yours.</h2>
<p class="t-body c-muted" data-reveal>I’m Tomas. I’ve been coding since I was ten, I sold my first software business at seventeen, and I build products for other founders through Standen.</p>
<p class="t-body c-muted" data-reveal>I’ll be on the first call, I’ll write the code and I’ll be on the last call. If something isn’t worth building, I’ll tell you.</p>
<div class="founder__name" data-reveal><span class="t-h3">Tomas Jones</span><span class="t-body c-muted">Founder, Standen</span></div>
</div>
</div>
</section>

<section class="wrap section stack" aria-labelledby="faq-title">
${head("faq-title", "FAQs", "Frequently asked questions")}
${faqAccordion(faqs)}
</section>

<section class="cta" id="book" aria-labelledby="cta-title">
<div class="wrap">
<div class="cta__panel ss-big">
<h2 class="t-h1 balance" id="cta-title" data-split>Which feature would you want working in 14 days?</h2>
<p class="t-body-l lead pretty" data-reveal style="--d:150">Bring it to a free 30-minute call. We’ll tell you whether it fits the Sprint, and if it doesn’t, we’ll say so.</p>
<div class="actions" data-reveal style="--d:250">${call()}</div>
<p class="cta__email t-small" data-reveal style="--d:330"><span>P.S. If nothing turns out to be worth building, you get your money back.</span></p>
</div>
</div>
</section>
${keepTags}`;
  return { ...p, body, schema: [{ ...ld.page("WebPage", p), inLanguage: "en-US" }, ld.faq(faqs)] };
}
