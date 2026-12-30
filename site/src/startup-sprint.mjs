// Startup Backlog Sprint: the startup version of the agency Sprint page (profit-sprint.mjs),
// composed from the same shared layout, components and motion.
import { SITE, CASES } from "./data.mjs";
import { esc, btn, pill, tag, img, avatar, heading, faqAccordion, emailLine, ld } from "./layout.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=startup_sprint";
const call = (type = "primary", label = "Book a free call") => btn(type, label, "#book");
const head = (id, label, title, lead) => heading({ pill: label, title, lead }).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="' + id + '"');
const terms = (rows) => `<dl class="terms">${rows.map(([k, v]) => `<div><dt class="t-small">${esc(k)}</dt><dd class="t-body">${esc(v)}</dd></div>`).join("")}</dl>`;
const items = (values) => `<ul class="items">${values.map((t) => `<li><span class="bullet"></span><span class="t-body-l">${esc(t)}</span></li>`).join("")}</ul>`;
const num = (i) => String(i + 1).padStart(2, "0");
const person = (q) => `<div class="person">${avatar(q.img, q.name, "48")}<div><span class="t-label">${esc(q.name)}</span><span class="t-small c-on-ink">${esc(q.role)}</span></div></div>`;

const pain = [
  ["It’s been “next sprint” for months.", "Everyone agrees it should exist. It just never beats the roadmap."],
  ["Someone does it by hand for now.", "The workaround was meant to last a week, and now it’s part of somebody’s job."],
  ["Customers spot the problem first.", "You’d love to catch it before they write in, but nobody has had time to build the check."],
  ["Hiring for it feels like too much.", "It’s real work, but it isn’t a full-time job, and your engineers are already busy."],
];
const deliverables = [
  "A small working version of the most useful one, for your team to try",
  "A plan for each thing on the list: what to build and how it fits what you already have",
  "What each one would cost to build and to run",
  "A clear order: what to do first, and what to leave alone",
];
const alongside = [
  ["You choose the list.", "Up to three things, picked with you on the first call. Your roadmap stays yours."],
  ["Your team stays on their own work.", "I need one person who knows the product and can answer questions. Everyone else can carry on."],
  ["I use the access you’re happy with.", "Read-only where possible, and sample data if you’d rather not share the real thing."],
  ["Nothing goes live without you.", "The working version stays separate from your live product until your team has reviewed it."],
];
const steps = [
  ["Free call", "Before you pay", "You tell me what’s stuck. If I don’t think I can help, I’ll say so."],
  ["Kickoff", "60 minutes", "We go through up to three things with someone from your team, and agree which one gets a working version."],
  ["Plans and build", "Two weeks", "I cost all three and build a small version of the one you’d use most, checking in with your team as I go."],
  ["Final call", "At the end", "You try the working version, we go through the plans and you decide what happens next. That can be nothing."],
];
const faqs = [
  ["What exactly is guaranteed?", "If nothing turns out to be worth building, you get the full $1,500 back. You decide that, and you tell me on the final call. You’d keep the plans, and the working version would stay with me. We agree the full terms before you pay."],
  ["How small is the working version?", "One feature that does one useful thing, which your team can try for themselves. It’s there to show whether the idea is worth finishing. It won’t be ready for all of your customers on day one."],
  ["What if I already know what I want built?", "Skip the Sprint. Tell me about it on a free call, and if it’s something I can build, I’ll send you a fixed quote. You’d pay half at the start and half once you’ve accepted it."],
  ["What does it cost to build it properly?", "Builds start at $7,500, and you get a fixed quote before any work begins. If you sign within 30 days of the final call, the $1,500 you’ve paid comes off that first build."],
  ["Will you work with our developers?", "Yes. I can work in your stack, follow how your team already does things and hand over at the end. Your team can also take the plans and build it themselves."],
  ["Who owns the code?", "You do, once the Sprint is paid for and unless you’ve taken the refund. That’s subject to the terms we agree and any third-party licenses."],
  ["When do the two weeks start?", "When you’ve paid, I have the access and examples we agreed on, and we’ve had the kickoff. If something important arrives late, we agree on a new date."],
  ["Do you have Sprint case studies?", "Not yet. The projects on this page are software I’ve built, and they aren’t Sprint results. That’s one reason the fee is refundable."],
  ["Where are you based?", "The UK. Standen Ltd is a company registered in England and Wales, and the Sprint is priced in US dollars. We can do all of it over video calls."],
];

// Keep the campaign tags a visitor arrived with (LinkedIn, email) on the booking link, instead of the default website ones.
const keepTags = `<script>(function(){var q=new URLSearchParams(location.search);document.querySelectorAll('a[href*="calendly.com/standen"]').forEach(function(a){var u=new URL(a.href);["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){if(q.get(k))u.searchParams.set(k,q.get(k))});a.href=u})})()</script>`;

export function startupSprint() {
  const p = {
    path: "/startup-sprint",
    title: "Startup Backlog Sprint | Standen",
    description: "Two weeks on up to three things your startup never gets to. A costed plan for each and a small working version of one. Refunded if nothing is worth building.",
    lang: "en-US",
    noindex: true,
    cta: false,
    core: true,
    navAction: ["Book a free call", "#book"],
  };
  const scrapr = CASES.find((c) => c.slug === "scrapr-io");
  const fx = CASES.find((c) => c.slug === "fx-quant-research-platform");
  const oh = CASES.find((c) => c.slug === "ohmypod");
  const workCard = (c, description) => `<a class="work-card" href="/case-studies/${c.slug}" data-reveal>
<div class="work-card__media" data-cursor="View case study">${img(c.shot, "shot", "(max-width: 899px) 120vw, 700px")}</div>
<div class="work-card__row"><h3 class="t-h3">${esc(c.name)}</h3>${tag(c.category)}</div><p class="t-body c-muted">${esc(description)}</p></a>`;
  const body = `<section class="wrap hero" aria-labelledby="hero-title">
${pill("Startup Backlog Sprint", 'data-reveal style="--d:80"')}
<div class="hero__copy">
<h1 class="t-h1 balance" id="hero-title" data-split style="--d:160">Get your backlog moving in two weeks.</h1>
<p class="t-body-l c-muted lead pretty" data-reveal style="--d:320">Pick up to three things stuck on your startup’s list. I’ll work through them alongside your team, then give you a costed plan for each and a small working version of the most useful one. If nothing turns out to be worth building, you get your money back.</p>
</div>
<div class="actions" data-reveal style="--d:480">${call()}${btn("secondary", "See what you get", "#what-you-get")}</div>
</section>

<section class="wrap" aria-label="Offer at a glance">
<dl class="facts" data-reveal>
<div><dt class="t-small c-muted">Price</dt><dd class="t-h3">$1,500 upfront</dd></div>
<div><dt class="t-small c-muted">What it covers</dt><dd class="t-h3">Up to three things</dd></div>
<div><dt class="t-small c-muted">How long it takes</dt><dd class="t-h3">Two weeks</dd></div>
<div><dt class="t-small c-muted">Nothing worth building?</dt><dd class="t-h3">Full refund</dd></div>
</dl>
</section>

<section class="wrap section stack" aria-labelledby="pain-title">
${head("pain-title", "Sound familiar?", "You know what to build. Nobody’s free to build it.")}
<div class="grid-2" data-stagger>${pain.map(([t, d], i) => `<article class="card card--service" data-reveal><span class="t-label c-cobalt num">${num(i)}</span><div><h3 class="t-h2">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></article>`).join("")}</div>
</section>

<section class="wrap section stack" id="what-you-get" aria-labelledby="deliverables-title">
${head("deliverables-title", "What you get", "Something working, and a plan for the rest.")}
<div class="panel panel--split" data-reveal>
<div class="split__head">${pill("After two weeks", "")}<h3 class="t-h2">Try it before you pay for the full build.</h3><p class="t-body c-muted">The plans are yours to keep. Use them with your own team, with me or with anyone else.</p>${call("ink")}</div>
${items(deliverables)}
</div>
</section>

<section class="wrap section stack" aria-labelledby="team-title">
${head("team-title", "Alongside your team", "An extra pair of hands, without another thing to manage.")}
<div class="grid-2" data-stagger>${alongside.map(([t, d]) => `<article class="card card--step card--step-s" style="min-height:0" data-reveal><div><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></article>`).join("")}</div>
</section>

<section class="wrap section stack" aria-labelledby="method-title">
${head("method-title", "How it works", "Four steps, and it starts with a free call.")}
<ol class="grid-2" data-stagger>${steps.map(([t, when, d], i) => `<li class="card card--step card--step-s" data-reveal><span class="t-title c-cobalt" aria-hidden="true">${num(i)}</span><div><span class="t-label c-muted">${esc(when)}</span><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></li>`).join("")}</ol>
</section>

<section class="wrap section stack" id="sprint-work" aria-labelledby="work-title">
${head("work-title", "Selected work", "I’ve built products from nothing, and sold one.")}
<div class="work-grid">
${workCard(scrapr, "A lead generation platform that brought collecting, enriching and exporting leads into one place. I built it and sold it at seventeen.")}
${workCard(fx, "A research platform with market data, automated backtesting and analytics, delivered in 12 days.")}
</div>
<figure class="quote-panel" data-reveal="scale"><blockquote class="t-title balance">${esc(oh.quote.long)}</blockquote><figcaption>${person(oh.quote)}</figcaption></figure>
<p class="t-small c-muted center" data-reveal>These are software projects and a client’s words about one. They aren’t Sprint results.</p>
</section>

<section class="wrap section stack" aria-labelledby="offer-title">
${head("offer-title", "Price and guarantee", "$1,500. Refunded if nothing’s worth building.")}
<div class="grid-2" data-stagger>
<article class="option" data-reveal>
<div class="option__top"><span class="t-label c-cobalt">The Sprint</span><h3 class="t-h2">$1,500</h3><p class="t-body c-muted">One payment, upfront, after the free call.</p></div>
${terms([["Covers", "Up to three things from your list"], ["Includes", "A costed plan for each, and a small working version of one"], ["Takes", "Two weeks from kickoff"]])}
${call("ink")}
</article>
<article class="option option--ink" data-reveal>
<div class="option__top"><span class="t-label c-on-ink">The guarantee</span><h3 class="t-h2">Worth building, or a full refund.</h3><p class="t-body c-muted">If nothing turns out to be worth building, you get all $1,500 back.</p></div>
${terms([["Who decides", "You do, once you’ve tried the working version and seen the costs"], ["When", "On the final call"], ["What you keep", "The plans, either way"]])}
${call("light")}
</article>
</div>
<div class="panel panel--split" id="fixed-quote" data-reveal>
<div class="split__head">${pill("Already know what you want?", "")}<h3 class="t-h2">Skip the Sprint and get a quote.</h3><p class="t-body c-muted">If one thing clearly needs building, we can go straight to it.</p>${btn("ink", "Tell me what it is", "#book")}</div>
${terms([["Start with", "A free call about what you need"], ["You get", "A fixed quote before any work begins, from $7,500"], ["You pay", "Half at the start and half once you’ve accepted it"], ["Worth knowing", "The refund belongs to the Sprint, so it doesn’t cover a build on its own"]])}
</div>
</section>

<section class="wrap section" aria-labelledby="founder-title">
<div class="founder">
<div class="founder__photo" data-reveal="clip"><img src="/assets/img/tomas-jones.webp" width="640" height="640" alt="Tomas Jones, founder of Standen" loading="lazy" decoding="async"></div>
<div class="founder__text">
${pill("Who you’ll work with")}
<h2 class="t-title" id="founder-title" data-split>I’m Tomas. I’m eighteen,<br class="br-d"> and I’ve sold a software business.</h2>
<p class="t-body c-muted" data-reveal>I’ve been coding since I was ten. At seventeen I sold a lead generation platform I’d built, and now I build software for other companies through Standen.</p>
<p class="t-body c-muted" data-reveal>You’ll deal with me from the first call to the last. If something on your list isn’t worth building, I’ll tell you.</p>
<div class="founder__name" data-reveal><span class="t-h3">Tomas Jones</span><span class="t-body c-muted">Founder, Standen</span></div>
<div data-reveal>${call("secondary")}</div>
</div>
</div>
</section>

<section class="wrap section stack" aria-labelledby="fit-title">
${head("fit-title", "Who this is for", "Startups with a live product and a long list.")}
<div class="panel panel--split" data-reveal>
<div class="split__head"><h3 class="t-h2">A good fit</h3></div>
${items(["You have a product people already use", "Useful work keeps losing out to the roadmap", "Someone who knows the product can spare a few hours", "A founder can decide what happens at the end"])}
</div>
<div class="panel panel--split" data-reveal>
<div class="split__head"><h3 class="t-h2">Not a fit</h3></div>
${items(["You’re still working out what the product is", "You need a finished feature for $1,500", "You want someone full time"])}
</div>
</section>

<section class="wrap section stack" aria-labelledby="faq-title">
${head("faq-title", "FAQs", "Fair questions")}
${faqAccordion(faqs)}
${emailLine()}
</section>

<section class="cta" id="book" aria-labelledby="cta-title">
<div class="wrap">
<div class="cta__panel">
<h2 class="t-h1 balance" id="cta-title" data-split>What does your team never get to?</h2>
<p class="t-body-l lead pretty" data-reveal style="--d:150">Bring it to a free call and I’ll tell you whether the Sprint makes sense. Already know exactly what you want? I’ll quote for that instead.</p>
<div class="actions" data-reveal style="--d:250">${btn("primary", "Book a free call", booking)}${btn("light", "See our work", "/work")}</div>
<p class="cta__email t-small" data-reveal style="--d:330"><span>Nothing to pay on the call. Prefer email?</span> <a class="link" href="mailto:${SITE.email}">${SITE.email}</a></p>
</div>
</div>
</section>
${keepTags}`;
  return { ...p, body, schema: [{ ...ld.page("WebPage", p), inLanguage: "en-US" }, ld.faq(faqs)] };
}
