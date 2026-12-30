// Startup Backlog Sprint: the startup version of the agency Sprint page (profit-sprint.mjs),
// composed from the same shared layout, components and motion.
import { SITE, CASES } from "./data.mjs";
import { esc, btn, pill, tag, img, avatar, heading, faqAccordion, emailLine, ld } from "./layout.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=startup_sprint";
// Every button goes straight to the calendar, so booking takes one tap from anywhere on the page.
const call = (type = "primary", label = "Book a free call") => btn(type, label, booking);
const head = (id, label, title, lead) => heading({ pill: label, title, lead }).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="' + id + '"');
const action = (note = "") => `<div class="actions" data-reveal>${call()}</div>${note ? `<p class="t-small c-muted center" data-reveal>${esc(note)}</p>` : ""}`;
const terms = (rows) => `<dl class="terms">${rows.map(([k, v]) => `<div><dt class="t-small">${esc(k)}</dt><dd class="t-body">${esc(v)}</dd></div>`).join("")}</dl>`;
const items = (values) => `<ul class="items">${values.map((t) => `<li><span class="bullet"></span><span class="t-body-l">${esc(t)}</span></li>`).join("")}</ul>`;
const num = (i) => String(i + 1).padStart(2, "0");
const person = (q) => `<div class="person">${avatar(q.img, q.name, "48")}<div><span class="t-label">${esc(q.name)}</span><span class="t-small c-on-ink">${esc(q.role)}</span></div></div>`;

// Real projects from the case studies. None of these are Sprint results.
const proof = [
  ["My first software business", "Built and sold"],
  ["FX Quant, for a client", "12 days"],
  ["ShelfExact, for a client", "Web, iOS, Android"],
  ["This Sprint", "$1,500, fixed"],
];
const pain = [
  ["Customers keep asking for it.", "You keep telling them it’s on the roadmap."],
  ["Someone’s doing it by hand.", "It was meant to last a week. Now it’s part of their job."],
  ["Your engineers are flat out.", "Every hour spent on this is an hour off the thing you promised investors or customers."],
  ["Hiring is too big a step.", "You’d spend weeks finding someone before you knew it was worth building."],
];
const deliverables = [
  "A small working version of the most useful thing on your list",
  "A plan for each thing on the list, showing how it fits your product",
  "What each would cost to build and to run",
  "A straight answer on what to build first, and what to drop",
];
const steps = [
  ["Pick", "Free call, then kickoff", "Show me up to three things that keep slipping. We choose which one gets a working version."],
  ["Build", "Two weeks", "I work alongside your team, using the access you’re happy with. I need one person who knows the product, for a few hours. Nothing touches your live product until you’ve reviewed it."],
  ["Decide", "Final call", "You try the working version and see what everything would cost. Build it with me, build it yourselves or, if nothing’s worth it, take the refund."],
];
const comparison = [
  ["What you pay first", "$1,500, once", "A salary, before you know it’s worth it", "Nothing, while the workaround carries on"],
  ["Your team’s time", "One person, for a few hours", "Interviews, onboarding and managing", "Whoever is doing it by hand"],
  ["In two weeks", "Something working, and a costed plan for each", "Most likely, still hiring", "The same list"],
  ["If it’s not worth building", "You get your money back", "You’ve still hired someone", "You still don’t know"],
];
const faqs = [
  ["What exactly is guaranteed?", "If nothing turns out to be worth building, you get the full $1,500 back. You decide that, and you tell me on the final call. You’d keep the plans, and the working version would stay with me. We agree the full terms before you pay."],
  ["Is it right for us?", "It works best if people already use your product, useful work keeps losing out to the roadmap, and a founder can make the decision at the end. If you’re still working out what the product is, or you need someone full time, it isn’t the right fit."],
  ["How small is the working version?", "One feature that does one useful thing, which your team can try for themselves. It shows you whether the idea is worth finishing. It isn’t a finished feature for all your customers."],
  ["What does it cost to build it properly?", "Builds start at $7,500, and you get a fixed quote before any work begins. If you sign within 30 days of the final call, the $1,500 you’ve paid comes off that first build."],
  ["Will you work with our developers?", "Yes. I can work in your stack, follow how your team already does things and hand over at the end. Your team can also take the plans and build it themselves."],
  ["Who owns the code?", "You do, once the Sprint is paid for and unless you’ve taken the refund. That’s subject to the terms we agree and any third-party licenses."],
  ["When do the two weeks start?", "When you’ve paid, I have the access and examples we agreed on, and we’ve had the kickoff. If something important arrives late, we agree on a new date."],
  ["Do you have Sprint case studies?", "Not yet. The projects on this page are software I’ve built, and they aren’t Sprint results. That’s one reason the fee is refundable."],
];

// Keep the campaign tags a visitor arrived with (LinkedIn, email) on the booking link, instead of the default website ones.
const keepTags = `<script>(function(){var q=new URLSearchParams(location.search);document.querySelectorAll('a[href*="calendly.com/standen"]').forEach(function(a){var u=new URL(a.href);["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){if(q.get(k))u.searchParams.set(k,q.get(k))});a.href=u})})()</script>`;

export function startupSprint() {
  const p = {
    path: "/startup-sprint",
    title: "Startup Backlog Sprint | Standen",
    description: "The feature you keep putting off, working in two weeks. A small working version and a costed plan for up to three things, for $1,500, refunded if nothing is worth building.",
    lang: "en-US",
    noindex: true,
    cta: false,
    core: true,
    navAction: ["Book a free call", booking],
  };
  const scrapr = CASES.find((c) => c.slug === "scrapr-io");
  const fx = CASES.find((c) => c.slug === "fx-quant-research-platform");
  const oh = CASES.find((c) => c.slug === "ohmypod");
  const beforeAfter = (c, title, before, after) => `<a class="work-card" href="/case-studies/${c.slug}" data-reveal>
<div class="work-card__media" data-cursor="View case study">${img(c.shot, "shot", "(max-width: 899px) 120vw, 700px")}</div>
<div class="work-card__row"><h3 class="t-h3">${esc(title)}</h3>${tag(c.name)}</div>${terms([["Before", before], ["After", after]])}</a>`;
  const cols = ["The Backlog Sprint", "Hire someone", "Leave it on the list"];
  const body = `<section class="wrap hero" aria-labelledby="hero-title">
${pill("For startups with a live product", 'data-reveal style="--d:80"')}
<div class="hero__copy">
<h1 class="t-h1 balance" id="hero-title" data-split style="--d:160">The feature you keep putting off,<br class="br-d"> <span class="c-cobalt">working in two weeks.</span></h1>
<p class="t-body-l c-muted lead pretty" data-reveal style="--d:320">Give me up to three things stuck on your backlog. I’ll work alongside your team, so your engineers stay on the roadmap. You get a small working version of the most useful one and a costed plan for each.</p>
</div>
<div class="actions" data-reveal style="--d:480">${call()}</div>
<p class="t-body center" data-reveal><strong>P.S.</strong> If nothing turns out to be worth building, you get your money back.</p>
</section>

<section class="wrap" aria-label="Track record and price">
<dl class="facts" data-reveal>
${proof.map(([k, v]) => `<div><dt class="t-small c-muted">${esc(k)}</dt><dd class="t-h3">${esc(v)}</dd></div>`).join("\n")}
</dl>
</section>

<section class="wrap section stack" aria-labelledby="pain-title">
${head("pain-title", "Sound familiar?", "It’s been “next sprint” for months.")}
<div class="grid-2" data-stagger>${pain.map(([t, d], i) => `<article class="card card--service" data-reveal><span class="t-label c-cobalt num">${num(i)}</span><div><h3 class="t-h2">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></article>`).join("")}</div>
<p class="t-h2 statement balance" data-reveal><strong>You don’t need another planning meeting.</strong> You need someone to build it.</p>
</section>

<section class="wrap section stack" id="what-you-get" aria-labelledby="deliverables-title">
${head("deliverables-title", "The Startup Backlog Sprint", "Two weeks from now, you’re trying it out.")}
<div class="panel panel--split" data-reveal>
<div class="split__head">${pill("What you get", "")}<h3 class="t-title">$1,500</h3><p class="t-body c-muted">One fixed price. Keep the plans and use them with me, your own team or anyone else.</p>${call("ink")}</div>
${items(deliverables)}
</div>
</section>

<section class="wrap section stack" id="sprint-work" aria-labelledby="work-title">
${head("work-title", "Selected work", "I’ve built my own product, and products for clients.")}
<div class="work-grid">
${beforeAfter(scrapr, "Built it. Sold it at seventeen.", "Slow manual research to find leads, check their details and export them.", "Collecting, enriching and exporting leads, all in one product.")}
${beforeAfter(fx, "A research platform in 12 days.", "Market data, backtesting and signals scattered across different places.", "One platform for market data, automated backtesting and analytics.")}
</div>
<figure class="quote-panel" data-reveal="scale"><blockquote class="t-title balance">${esc(oh.quote.long)}</blockquote><figcaption>${person(oh.quote)}</figcaption></figure>
${action("These are software projects and a client’s words about one. They aren’t Sprint results.")}
</section>

<section class="wrap section stack" aria-labelledby="method-title">
${head("method-title", "How it works", "You pick it. I build it. You decide.")}
<ol class="grid-3" data-stagger>${steps.map(([t, when, d], i) => `<li class="card card--step card--step-s" style="justify-content:flex-start;gap:40px" data-reveal><span class="t-title c-cobalt" aria-hidden="true">${num(i)}</span><div><span class="t-label c-muted">${esc(when)}</span><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></li>`).join("")}</ol>
${action()}
</section>

<section class="wrap section stack" aria-labelledby="comparison-title">
${head("comparison-title", "Side by side", "Three ways to deal with your backlog.")}
<table class="ctable" data-reveal>
<thead><tr><th scope="col"><span class="sr-only">Factor</span></th>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
<tbody>${comparison.map(([k, ...values]) => `<tr><th scope="row">${esc(k)}</th>${values.map((v, i) => `<td class="t-body" data-col="${esc(cols[i])}">${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
</table>
${action()}
</section>

<section class="wrap section stack" aria-labelledby="offer-title">
${head("offer-title", "The guarantee", "Worth building, or your money back.")}
<div class="grid-2" data-stagger>
<article class="option option--ink" data-reveal>
<div class="option__top"><span class="t-label c-on-ink">The Sprint</span><h3 class="t-h2">$1,500, and the risk is mine.</h3><p class="t-body c-muted">If nothing turns out to be worth building, you get all of it back.</p></div>
${terms([["Who decides", "You do, once you’ve tried the working version and seen the costs"], ["When", "On the final call"], ["What you keep", "The plans, either way"]])}
${call("light")}
</article>
<article class="option" id="fixed-quote" data-reveal>
<div class="option__top"><span class="t-label c-cobalt">Already know what you want?</span><h3 class="t-h2">Skip straight to the build.</h3><p class="t-body c-muted">If one thing clearly needs building, I’ll quote for it.</p></div>
${terms([["You get", "A fixed quote before any work begins, from $7,500"], ["You pay", "Half at the start and half once you’ve accepted it"], ["Worth knowing", "The refund belongs to the Sprint, so it doesn’t cover a build"]])}
${call("ink", "Get a quote")}
</article>
</div>
</section>

<section class="wrap section" aria-labelledby="founder-title">
<div class="founder">
<div class="founder__photo" data-reveal="clip"><img src="/assets/img/tomas-jones.webp" width="640" height="640" alt="Tomas Jones, founder of Standen" loading="lazy" decoding="async"></div>
<div class="founder__text">
${pill("Who builds it")}
<h2 class="t-title" id="founder-title" data-split>I’m Tomas. I’m eighteen,<br class="br-d"> and I’ve sold a software business.</h2>
<p class="t-body c-muted" data-reveal>I’ve been coding since I was ten. At seventeen I sold a lead generation platform I’d built, and now I build software for other companies through Standen.</p>
<p class="t-body c-muted" data-reveal>I’ll be on the first call, I’ll write the code and I’ll be on the last call. If something isn’t worth building, I’ll tell you.</p>
<div class="founder__name" data-reveal><span class="t-h3">Tomas Jones</span><span class="t-body c-muted">Founder, Standen</span></div>
<div data-reveal>${call("secondary")}</div>
</div>
</div>
</section>

<section class="wrap section stack" aria-labelledby="faq-title">
${head("faq-title", "FAQs", "Before you book")}
${faqAccordion(faqs)}
${emailLine()}
</section>

<section class="cta" id="book" aria-labelledby="cta-title">
<div class="wrap">
<div class="cta__panel">
<h2 class="t-h1 balance" id="cta-title" data-split>What would you build if someone had the time?</h2>
<p class="t-body-l lead pretty" data-reveal style="--d:150">Bring it to a free 30-minute call. I’ll tell you whether it fits the Sprint, and if it doesn’t, I’ll say so.</p>
<div class="actions" data-reveal style="--d:250">${call()}</div>
<p class="cta__email t-small" data-reveal style="--d:330"><span>Nothing to pay on the call. Prefer email?</span> <a class="link" href="mailto:${SITE.email}">${SITE.email}</a></p>
</div>
</div>
</section>
${keepTags}`;
  return { ...p, body, schema: [{ ...ld.page("WebPage", p), inLanguage: "en-US" }, ld.faq(faqs)] };
}
