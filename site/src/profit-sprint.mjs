// Profit Sprint: conversion-focused content, composed entirely from the main site's
// Figma-derived layout, typography, shared components, responsive rules and motion.
import { SITE, CASES } from "./data.mjs";
import { esc, btn, pill, tag, mark, img, avatar, heading, faqAccordion, emailLine, ld } from "./layout.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=workflow_sprint";
const call = (type = "primary", label = "Book a free fit call") => btn(type, label, "#book");
const head = (id, label, title, lead) => heading({pill: label, title, lead}).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="' + id + '"');
const action = () => `<div class="actions" data-reveal>${call()}</div>`;
const terms = (rows) => `<dl class="terms">${rows.map(([k,v]) => `<div><dt class="t-small">${esc(k)}</dt><dd class="t-body">${esc(v)}</dd></div>`).join("")}</dl>`;
const items = (values) => `<ul class="items">${values.map(t => `<li><span class="bullet"></span><span class="t-body-l">${esc(t)}</span></li>`).join("")}</ul>`;
const num = i => String(i+1).padStart(2,"0");
const person = q => `<div class="person">${avatar(q.img,q.name,"48")}<div><span class="t-label">${esc(q.name)}</span><span class="t-small c-on-ink">${esc(q.role)}</span></div></div>`;

const pain = [
  ["Reports get rebuilt every week.", "Someone copies numbers out of three tools, pastes them into the same template and fixes the formatting again."],
  ["The same research gets done twice.", "One person checks a lead for the list. Another opens the same tabs to write the email."],
  ["More clients means more hours.", "Every new account brings another round of lists, checks and handoffs, so you hire before you want to."],
  ["Nobody knows which job to fix first.", "You have plenty of ideas for tools and automation, and no numbers to tell you which one is worth paying for."],
];
const steps = [
  ["01", "Fit call", "Free", "We talk through the jobs your team repeats. If I don’t think there’s $15,000 a year to find, I’ll tell you."],
  ["02", "Walkthrough", "60 minutes", "You show us real, finished work from up to three of those jobs. We agree what to measure and how."],
  ["03", "Profit Map", "Within 14 days", "We time each job, price the options and work out what each fix would cost and when it would pay for itself."],
  ["04", "Decision call", "At the end", "We go through the Map together and you decide what to do first. That can be nothing."],
];
const deliverables = [
  "How each job is done now, step by step, and how long it takes",
  "How it could be done, including fixes that need no new software",
  "What each fix would cost to build and to run",
  "When each fix would pay for itself",
  "Costs you could cut and time you could sell, shown separately",
  "A clear order: what to do first, and what to leave alone",
];
const calc = [
  ["We start with finished work.", "How often the job happens and how long it takes, taken from work your team has already delivered."],
  ["We count only the time a fix would save.", "Then we take some off, because no team uses a new process every single time."],
  ["We ask what you’d do with the hours.", "An hour counts if you could sell it or stop paying for it. If you have no use for it, it counts as $0."],
  ["We subtract the running costs.", "New software, hosting and upkeep come off the total. The one-off build cost is shown next to it."],
];
const faqs = [
  ["What exactly is guaranteed?", "If the Profit Map can’t show at least $15,000 a year in time you could sell and costs you could cut, we refund the full $1,500. The $15,000 is what we find on paper. We don’t promise you’ll bank it, because that depends on what you do next. We agree the method and full terms before you pay."],
  ["How do you calculate the $15,000?", "We multiply how often a job happens by the time a fix would save, reduce it for realistic use, and count only hours you could sell or stop paying for. We add costs you could cancel and subtract new running costs. We leave out hoped-for sales, and we never count the same saving twice."],
  ["What if I already know what I want fixed?", "Skip the Sprint. Tell me the job on a free call. If it’s something I can build, I’ll send you a fixed quote. You’d pay half at the start and half once you’ve accepted it."],
  ["Do you have Sprint case studies?", "Not published ones yet. The projects on this page are software we’ve built, and they aren’t Sprint results. That’s one reason the fee is refundable."],
  ["What do you need from my team?", "Someone who can make the decision, someone who does the work, and real finished examples of each job. Redacted samples are fine, and we use read-only access where we can."],
  ["When do the 14 days start?", "When you’ve paid, we have the examples we agreed on and we’ve confirmed kickoff. If something important arrives late, we agree on a new date with you."],
  ["Do I have to hire Standen afterward?", "No. The Profit Map is yours to use with your own team or another developer. If you want us to build something from it and you sign within 30 days of getting your Map, the $1,500 comes off that first build. A $7,500 build would then cost you another $6,000, half at the start and half once you’ve accepted it."],
  ["Do I get software for $1,500?", "No. You get a costed plan. Any software is scoped and quoted separately, and sometimes the plan will say you don’t need any."],
  ["Where are you based?", "London. Standen Ltd is a company registered in England and Wales, and the Sprint is priced in US dollars. We can do the whole Sprint over video calls."],
];

const comparison = [
  ["Starts with", "The jobs your team repeats", "A tool someone recommended", "Whatever is annoying this week"],
  ["Evidence", "Your finished work, timed and priced", "The vendor’s demo", "Your team’s best guess, or time they have to find"],
  ["What you learn", "What each fix is worth, costs and pays back", "Whether you like the tool", "Depends who has time to do it"],
  ["What you pay first", "$1,500, refundable if we miss $15,000", "A subscription and the setup time", "Your team’s hours"],
  ["What you’re left with", "A plan you can use with anyone", "Another login", "A list of ideas"],
];

// Keep the campaign tags a visitor arrived with (LinkedIn, email) on the booking link, instead of the default website ones.
const keepTags = `<script>(function(){var q=new URLSearchParams(location.search);document.querySelectorAll('a[href*="calendly.com/standen"]').forEach(function(a){var u=new URL(a.href);["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){if(q.get(k))u.searchParams.set(k,q.get(k))});a.href=u})})()</script>`;

export function profitSprint() {
  const p = {
    path: "/sprint",
    title: "Agency Workflow Sprint for B2B Agencies | Standen",
    description: "A 14-day costed plan for the jobs your agency repeats. We find at least $15,000 a year in time and costs, or refund the full $1,500.",
    lang: "en-US",
    noindex: true,
    cta: false,
    core: true,
    navAction: ["Book a free fit call", "#book"],
  };
  const scrapr = CASES.find(c => c.slug === "scrapr-io");
  const fx = CASES.find(c => c.slug === "fx-quant-research-platform");
  const oh = CASES.find(c => c.slug === "ohmypod");
  const workCard = (c, description) => `<a class="work-card" href="/case-studies/${c.slug}" data-reveal>
<div class="work-card__media" data-cursor="View case study">${img(c.shot,"shot","(max-width: 899px) 120vw, 700px")}</div>
<div class="work-card__row"><h3 class="t-h3">${esc(c.name)}</h3>${tag(c.category)}</div><p class="t-body c-muted">${esc(description)}</p></a>`;
  const cols = ["Agency Workflow Sprint", "Buy a tool first", "Work it out yourself"];
  const body = `<section class="wrap hero" aria-labelledby="hero-title">
${pill("Agency Workflow Sprint", 'data-reveal style="--d:80"')}
<div class="hero__copy">
<h1 class="t-h1 balance" id="hero-title" data-split style="--d:160">We’ll find $15,000 a year in the work your agency repeats.<br class="br-d"> Or you get your money back.</h1>
<p class="t-body-l c-muted lead pretty" data-reveal style="--d:320">A 14-day costed plan for the jobs your team repeats, for US B2B marketing agencies with 2 to 10 people. See what each job costs you, what fixing it would cost and when it would pay for itself.</p>
</div>
<div class="actions" data-reveal style="--d:480">${call()}${btn("secondary", "See how we calculate it", "#calculation")}</div>
<p class="t-small c-muted center" data-reveal>The $15,000 is what we find on paper, in time you could sell and costs you could cut. We don’t promise you’ll bank it.</p>
</section>

<section class="wrap" aria-label="Offer at a glance">
<dl class="facts" data-reveal>
<div><dt class="t-small c-muted">Price</dt><dd class="t-h3">$1,500 upfront</dd></div>
<div><dt class="t-small c-muted">What we look at</dt><dd class="t-h3">Up to three jobs</dd></div>
<div><dt class="t-small c-muted">Your plan arrives</dt><dd class="t-h3">Within 14 days</dd></div>
<div><dt class="t-small c-muted">If we miss $15,000</dt><dd class="t-h3">Full refund</dd></div>
</dl>
</section>

<section class="wrap section stack" aria-labelledby="pain-title">
${head("pain-title","Sound familiar?","The same jobs, every week, by hand.")}
<div class="grid-2" data-stagger>${pain.map(([t,d],i) => `<article class="card card--service" data-reveal><span class="t-label c-cobalt num">${num(i)}</span><div><h3 class="t-h2">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></article>`).join("")}</div>
<p class="t-h2 statement balance" data-reveal><strong>Price the job first.</strong> Then decide whether to fix it, buy something, hire someone or leave it alone.</p>
</section>

<section class="wrap section stack" aria-labelledby="deliverables-title">
${head("deliverables-title","What you get","A Profit Map for up to three jobs.","A plan you can act on, with a cost and a payback time next to every recommendation.")}
<div class="panel panel--split" data-reveal>
<div class="split__head">${pill("The Profit Map","")}<h3 class="t-h2">Know what’s worth fixing, and what isn’t.</h3><p class="t-body c-muted">It’s yours to keep and use with anyone.</p>${call("ink")}</div>
${items(deliverables)}
</div>
</section>

<section class="wrap section stack" id="calculation" aria-labelledby="calc-title">
${head("calc-title","How we calculate it","An hour saved isn’t money until you can use it.","So we only count the hours you could sell or stop paying for.")}
<ol class="grid-2" data-stagger>${calc.map(([t,d],i) => `<li class="card card--step card--step-s" data-reveal><span class="t-title c-cobalt" aria-hidden="true">${num(i)}</span><div><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></li>`).join("")}</ol>
<p class="t-h2 statement balance" data-reveal><strong>10 hours a week × 48 weeks × $32 an hour = $15,360 a year.</strong> That’s roughly what it takes to pass $15,000 on time alone. Costs you can cut bring the hours down.</p>
<div class="panel panel--split" data-reveal>
<div class="split__head">${pill("Invented example","")}<h3 class="t-title">$17,400 a year</h3><p class="t-body-l">For a made-up agency with eight clients.</p><p class="t-small c-muted">This shows how the sum works. It isn’t a client result or a forecast.</p></div>
<div>
${terms([["Client reports","$10,800. 384 reports a year, 50 minutes saved on each, is 320 hours. We count 240 of them at $45, because there’s client work waiting for that time."],["List checks","$6,300. 120 lists a year, two hours saved on each, is 240 hours. We count 180 of them at $35, the freelancer’s rate they’d stop paying."],["Tools to cancel","$1,800. Two subscriptions that do the same thing as a third."],["New running costs","Minus $1,500. Software, hosting and upkeep."],["Cost to build","$7,500 once, so it would pay for itself in just over five months once it’s in use."]])}
<p class="t-small c-muted">Your numbers will be different. If they come to less than $15,000, you get your $1,500 back.</p>
</div>
</div>
${action()}
</section>

<section class="wrap section stack" aria-labelledby="method-title">
${head("method-title","How it works","Four steps, and it starts with a free call.")}
<ol class="grid-2" data-stagger>${steps.map(([n,t,days,d]) => `<li class="card card--step card--step-s" data-reveal><span class="t-title c-cobalt" aria-hidden="true">${esc(n)}</span><div><span class="t-label c-muted">${esc(days)}</span><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></li>`).join("")}</ol>
</section>

<section class="wrap section stack" id="sprint-work" aria-labelledby="work-title">
${head("work-title","Selected work","The person doing your Sprint builds software too.","So the costs in your plan come from someone who has built this kind of thing.")}
<div class="work-grid">
${workCard(scrapr,"A lead generation platform that brought collecting, enriching and exporting leads into one place. Tomas built it and sold it at seventeen.")}
${workCard(fx,"A research platform with market data, automated backtesting and analytics, delivered in 12 days.")}
</div>
<figure class="quote-panel" data-reveal="scale"><blockquote class="t-title balance">${esc(oh.quote.long)}</blockquote><figcaption>${person(oh.quote)}</figcaption></figure>
<p class="t-small c-muted center" data-reveal>These are software projects and a client’s words about one. They aren’t Sprint results.</p>
</section>

<section class="wrap section stack" aria-labelledby="offer-title">
${head("offer-title","Price and guarantee","$1,500. Refunded if we can’t find $15,000.")}
<div class="grid-2" data-stagger>
<article class="option" data-reveal>
<div class="option__top"><span class="t-label c-cobalt">The Sprint</span><h3 class="t-h2">$1,500</h3><p class="t-body c-muted">One payment, upfront, after the fit call.</p></div>
${terms([["Covers","Up to three jobs your team repeats"],["Includes","The walkthrough, the Profit Map and a call to go through it"],["Delivered","Within 14 days of kickoff"]])}
${call("ink")}
</article>
<article class="option option--ink" data-reveal>
<div class="option__top"><span class="t-label c-on-ink">The guarantee</span><h3 class="t-h2">$15,000 or a full refund.</h3><p class="t-body c-muted">If your Profit Map can’t show at least $15,000 a year, you get all $1,500 back, and you keep the Map.</p></div>
${terms([["Counts","Time you could sell and costs you could cut, after running costs"],["Doesn’t count","Hoped-for sales, hours you have no use for, or the same saving twice"],["To be clear","It’s what we find on paper. We don’t promise you’ll bank it"]])}
${call("light")}
</article>
</div>
<div class="panel panel--split" id="fixed-quote" data-reveal>
<div class="split__head">${pill("Already know what’s broken?","")}<h3 class="t-h2">Skip the Sprint and get a quote.</h3><p class="t-body c-muted">If you know which job you want fixed, you don’t need me to go looking for it.</p>${btn("ink","Tell me the job","#book")}</div>
${terms([["Start with","A free call about the job, and a look at a finished example"],["You get","A fixed quote for building the fix, before any work begins"],["You pay","Half at the start and half once you’ve accepted it"],["Worth knowing","The $15,000 guarantee belongs to the Sprint, so it doesn’t cover a build on its own"]])}
</div>
</section>

<section class="wrap section stack" aria-labelledby="comparison-title">
${head("comparison-title","Side by side","Why not just buy a tool?","Sometimes you should. It helps to know what the problem costs first.")}
<table class="ctable" data-reveal>
<thead><tr><th scope="col"><span class="sr-only">Factor</span></th>${cols.map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
<tbody>${comparison.map(([k,...values]) => `<tr><th scope="row">${esc(k)}</th>${values.map((v,i)=>`<td class="t-body" data-col="${esc(cols[i])}">${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
</table>
</section>

<section class="wrap section" aria-labelledby="founder-title">
<div class="founder">
<div class="founder__photo" data-reveal="clip"><img src="/assets/img/tomas-jones.webp" width="640" height="640" alt="Tomas Jones, founder of Standen" loading="lazy" decoding="async"></div>
<div class="founder__text">
${pill("Who you’ll work with")}
<h2 class="t-title" id="founder-title" data-split>I’m Tomas. I’m eighteen,<br class="br-d"> and I’ve sold a software business.</h2>
<p class="t-body c-muted" data-reveal>I’ve been coding since I was ten. At seventeen I sold a lead generation platform I’d built. This year I’ve built software for a demand generation agency in London, so I’ve worked on these problems up close.</p>
<p class="t-body c-muted" data-reveal>One of the more useful things I can do is tell you not to build something. If the numbers aren’t there, I’ll say so and refund you.</p>
<div class="founder__name" data-reveal><span class="t-h3">Tomas Jones</span><span class="t-body c-muted">Founder, Standen</span></div>
<div data-reveal>${call("secondary")}</div>
</div>
</div>
</section>

<section class="wrap section stack" aria-labelledby="fit-title">
${head("fit-title","Who this is for","Under 11 hours a week? Don’t hire me.","If your team spends less than that on repeat jobs, $15,000 a year is hard to find.")}
<div class="panel panel--split" data-reveal>
<div class="split__head"><h3 class="t-h2">A good fit</h3></div>
${items(["US B2B marketing agencies with 2 to 10 people","Demand generation, ABM, lead generation, appointment setting or B2B content","At least 11 hours a week on the same research, checks, reports and handoffs","A founder or owner who can show us real finished work"])}
</div>
<div class="panel panel--split" data-reveal>
<div class="split__head"><h3 class="t-h2">Not a fit</h3></div>
${items(["Agencies without paying clients yet","Teams where every project is different","Anyone who needs a promise of extra revenue","Anyone expecting finished software for $1,500"])}
</div>
</section>

<section class="wrap section stack" aria-labelledby="faq-title">
${head("faq-title","FAQs","Frequently asked questions")}
${faqAccordion(faqs)}
${emailLine()}
</section>

<section class="cta" id="book" aria-labelledby="cta-title">
<div class="wrap">
<div class="cta__panel">
<h2 class="t-h1 balance" id="cta-title" data-split>Bring me the job your team is sick of doing.</h2>
<p class="t-body-l lead pretty" data-reveal style="--d:150">On a free call we’ll work out roughly what it costs you and whether the Sprint is worth it. Already know what’s broken? Tell me the job and I’ll quote for fixing it.</p>
<div class="actions" data-reveal style="--d:250">${btn("primary","Book a free fit call",booking)}${btn("light","See our work","/work")}</div>
<p class="cta__email t-small" data-reveal style="--d:330"><span>Nothing to pay on the call. Prefer email?</span> <a class="link" href="mailto:${SITE.email}">${SITE.email}</a></p>
</div>
</div>
</section>
${keepTags}`;
  return { ...p, body, schema: [{ ...ld.page("WebPage", p), inLanguage: "en-US" }, ld.faq(faqs)] };
}
