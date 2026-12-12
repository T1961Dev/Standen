// Profit Sprint: conversion-focused content, composed entirely from the main site's
// Figma-derived layout, typography, shared components, responsive rules and motion.
import { SITE, CASES } from "./data.mjs";
import { esc, btn, pill, tag, mark, img, avatar, heading, faqAccordion, emailLine, ld } from "./layout.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=profit_sprint";
const call = (type = "primary", label = "Book a free fit call") => btn(type, label, "#book");
const head = (id, label, title, lead) => heading({pill: label, title, lead}).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="' + id + '"');
const action = () => `<div class="actions" data-reveal>${call()}</div>`;
const terms = (rows) => `<dl class="terms">${rows.map(([k,v]) => `<div><dt class="t-small">${esc(k)}</dt><dd class="t-body">${esc(v)}</dd></div>`).join("")}</dl>`;
const items = (values) => `<ul class="items">${values.map(t => `<li><span class="bullet"></span><span class="t-body-l">${esc(t)}</span></li>`).join("")}</ul>`;
const num = i => String(i+1).padStart(2,"0");
const person = q => `<div class="person">${avatar(q.img,q.name,"48")}<div><span class="t-label">${esc(q.name)}</span><span class="t-small c-on-ink">${esc(q.role)}</span></div></div>`;

const pain = [
  ["Reporting eats into every account.", "Your team is copying numbers into spreadsheets and reformatting reports that look almost identical to last week’s."],
  ["Quality checks still need a person.", "Research, enrichment and client data checks take longer than they should because the tools don’t speak to each other."],
  ["Growth means another hire.", "Taking on more clients means adding more delivery hours, even when a lot of that work is repeatable."],
  ["You have ideas for automation, not a business case.", "It’s hard to justify a software project when no one has measured the problem or worked out the likely return."],
];
const steps = [
  ["01", "Map", "Days 1–2", "Trace up to three agreed recurring workflows with your team. Identify the handovers, tools, bottlenecks and exceptions."],
  ["02", "Measure", "Days 3–5", "Establish a baseline from actual volumes, time, cost and representative evidence."],
  ["03", "Validate", "Days 6–9", "Check technical feasibility, compare realistic options and calculate conservative net recurring opportunities."],
  ["04", "Prioritise", "Days 10–14", "Deliver the Profit Map, ranked recommendations, estimated costs and payback. Review it together."],
];
const deliverables = [
  "A map of up to three agreed operational workflows",
  "Evidence-backed annual opportunity calculations",
  "Cash savings and commercially usable capacity shown separately",
  "Feasibility checks, dependencies and implementation risks",
  "A prioritised roadmap with indicative build costs and payback",
  "A handover walkthrough with your decision-maker",
];
const faqs = [
  ["What exactly is guaranteed?", "If the agreed Profit Map cannot document at least £10,000 in qualifying annual operational opportunities, we refund the full £1,000 assessment fee. This is a guarantee of identified potential, not realised profits, savings or future revenue. We agree the method and full terms before payment."],
  ["How are opportunities calculated?", "We distinguish avoidable cash costs from staff capacity. Capacity qualifies only where there is an evidenced commercial use for it. We subtract incremental recurring costs, exclude speculative revenue and double counting, and report estimated implementation cost and payback separately."],
  ["What happens on the first call?", "We discuss your recurring workflows and establish whether there is a credible opportunity. If the Sprint is a fit, we agree the scope, evidence requirements, calculation method and fee before kickoff."],
  ["What do you need from my team?", "A decision-maker and someone who understands the agreed workflows, plus representative examples and baseline data such as task volumes, time and relevant costs. We prefer redacted samples and read-only access where practical."],
  ["Do I get production software?", "No. The Sprint is an assessment and a prioritised technical roadmap. We may test a narrow sample where useful, but any production software is separately scoped and quoted."],
  ["When does the 14-day period start?", "When payment, the agreed inputs and kickoff are complete. If essential inputs are delayed, we agree a revised date."],
  ["Do I have to hire Standen afterwards?", "No. You can use the Profit Map independently. If you choose Standen for the first agreed implementation arising from it, the full assessment fee is credited against the build."],
  ["What if we already use AI and automation?", "We look at what is still manual, expensive or unreliable and what a change would be worth. If there is no credible opportunity, we will say so on the free initial call."],
];

const comparison = [
  ["Starting point", "A measured operational problem", "A tool or proposed solution", "Your own internal assessment"],
  ["Evidence", "Your volumes, time and actual costs", "Depends on the provider and scope", "Depends on time and expertise available"],
  ["Financial decision", "Net annual value, estimated build cost and payback", "Usually assessed during scoping", "Your team models the business case"],
  ["What you pay for first", "Fixed £1,000 assessment", "Software or development, as quoted", "Internal time and any tools"],
  ["After the assessment", "Standalone plan; optional build with fee credit", "Depends on contract and supplier", "Your team selects and executes a solution"],
];


export function profitSprint() {
  const p = {
    path: "/sprint",
    title: "£10K Profit Sprint for B2B Agencies | Standen",
    description: "Identify £10,000+ in annual operational opportunities in 14 days, or get your £1,000 assessment fee back. Book a free fit call.",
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
  const cols = ["Standen Profit Sprint", "Buy software first", "Review internally"];
  const body = `<section class="wrap hero" aria-labelledby="hero-title">
${pill("The £10K Profit Sprint", 'data-reveal style="--d:80"')}
<div class="hero__copy">
<h1 class="t-h1 balance" id="hero-title" data-split style="--d:160">Find £10,000+ in annual operational opportunities.<br class="br-d"> Or get your money back.</h1>
<p class="t-body-l c-muted lead pretty" data-reveal style="--d:320">For established B2B agencies. In 14 days, we identify where repeated delivery work is costing you time and money, and give you a costed plan for what to change.</p>
</div>
<div class="actions" data-reveal style="--d:480">${call()}${btn("secondary", "Explore our work", "#sprint-work")}</div>
<p class="t-small c-muted center" data-reveal>Free initial call. Guarantee covers documented potential, not realised profit. Full terms before payment.</p>
</section>

<section class="wrap" aria-label="Offer at a glance">
<dl class="facts" data-reveal>
<div><dt class="t-small c-muted">Annual opportunity</dt><dd class="t-h3">£10,000+</dd></div>
<div><dt class="t-small c-muted">Assessment delivery</dt><dd class="t-h3">14 days from kickoff</dd></div>
<div><dt class="t-small c-muted">Fixed fee</dt><dd class="t-h3">£1,000</dd></div>
<div><dt class="t-small c-muted">Implementation credit</dt><dd class="t-h3">100% of fee</dd></div>
</dl>
</section>

<section class="wrap section stack" aria-labelledby="pain-title">
${head("pain-title","Sound familiar?","The work you repeat is costing more than you think.")}
<div class="grid-2" data-stagger>${pain.map(([t,d],i) => `<article class="card card--service" data-reveal><span class="t-label c-cobalt num">${num(i)}</span><div><h3 class="t-h2">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></article>`).join("")}</div>
<p class="t-h2 statement balance" data-reveal><strong>Measure the problem first.</strong> Before buying another tool or hiring another person, find out where the money and time are actually going.</p>
</section>

<section class="wrap section stack" id="sprint-work" aria-labelledby="work-title">
${head("work-title","Selected work","Real software. Real workflows.","We turn repeated processes into software people can use. Here are two examples of existing work.")}
<div class="work-grid">
${workCard(scrapr,"Tomas built a lead-generation SaaS bringing collection, enrichment and export into one workflow. The business was subsequently sold.")}
${workCard(fx,"A research platform with market data views, automated backtesting and analytics, delivered in 12 days.")}
</div>
<figure class="quote-panel" data-reveal="scale"><blockquote class="t-title balance">${esc(oh.quote.long)}</blockquote><figcaption>${person(oh.quote)}</figcaption></figure>
<p class="t-small c-muted center" data-reveal>These are existing software projects and a client testimonial, not Profit Sprint savings or results.</p>
${action()}
</section>

<section class="wrap section stack" aria-labelledby="deliverables-title">
${head("deliverables-title","What you receive","One complete assessment. A plan you can use.","The Standen Profit Map gives you an evidence-backed commercial and technical roadmap, whether you choose us to implement it or not.")}
<div class="panel panel--split" data-reveal>
<div class="split__head">${pill("The Standen Profit Map","")}<h3 class="t-h2">Know what is worth building, and why.</h3><p class="t-body c-muted">A standalone assessment, not a commitment to commission software.</p>${call("ink")}</div>
${items(deliverables)}
</div>
<div class="panel panel--split" data-reveal>
<div class="split__head">${pill("Illustrative example","")}<h3 class="t-title">£15,450</h3><p class="t-body-l">Potential qualifying annual value, net of recurring costs.</p><p class="t-small c-muted">A fictional example of the calculations in a Profit Map. Not a client result or forecast.</p></div>
<div>
${terms([["Reporting","£10,350/year — 345 hours at £30/hour of evidenced avoidable contractor spend"],["List QA","£4,500/year — 180 hours at £25/hour of evidenced avoidable contractor spend"],["Tools","£2,400/year — cancelled duplicate subscriptions"],["Running costs","−£1,800/year — incremental software and hosting costs"],["One-off build","£6,000 estimated total, including assessment credit"]])}
<p class="t-small c-muted">Actual values depend on evidence, feasibility and adoption. This assumes contractor costs and subscriptions are genuinely avoidable. One-off implementation costs and ramp-up are assessed separately.</p>
</div>
</div>
${action()}
</section>

<section class="wrap section stack" aria-labelledby="comparison-title">
${head("comparison-title","Side by side","Why not just buy another automation tool?","There are good reasons to buy software, hire an engineer or build internally. Start by deciding what is worth solving.")}
<table class="ctable" data-reveal>
<thead><tr><th scope="col"><span class="sr-only">Factor</span></th>${cols.map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
<tbody>${comparison.map(([k,...values]) => `<tr><th scope="row">${esc(k)}</th>${values.map((v,i)=>`<td class="t-body" data-col="${esc(cols[i])}">${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
</table>
<p class="t-small c-muted center" data-reveal>Qualitative comparison of approaches, not a claim about individual suppliers or guaranteed results.</p>
</section>

<section class="wrap section stack" aria-labelledby="method-title">
${head("method-title","Approach","Four steps. Fourteen days.","A consistent method, applied to your actual workflows.")}
<ol class="grid-2" data-stagger>${steps.map(([n,t,days,d]) => `<li class="card card--step card--step-s" data-reveal><span class="t-title c-cobalt" aria-hidden="true">${esc(n)}</span><div><span class="t-label c-muted">${esc(days)}</span><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></li>`).join("")}</ol>
${action()}
</section>

<section class="wrap section stack" aria-labelledby="offer-title">
${head("offer-title","How we work together","A fixed fee. A clear financial test.","Establish whether the problem is worth solving before investing in software.")}
<div class="grid-2" data-stagger>
<article class="option" data-reveal>
<div class="option__top"><span class="t-label c-cobalt">The assessment</span><h3 class="t-h2">£1,000</h3><p class="t-body c-muted">One standalone Profit Map, delivered in 14 days from ready kickoff.</p></div>
${terms([["Scope","Up to three agreed workflows"],["Guarantee","Full assessment fee refunded if we cannot document £10,000 in qualifying annual opportunities"],["Credit","100% of the assessment fee against the first agreed implementation arising from the Map"]])}
${call("ink")}
</article>
<article class="option option--ink" data-reveal>
<div class="option__top"><span class="t-label c-on-ink">Our guarantee</span><h3 class="t-h2">£10,000 or your money back.</h3><p class="t-body c-muted">If we cannot document the qualifying threshold against the agreed criteria, we refund your full assessment fee.</p></div>
${terms([["Evidence","Technically feasible, evidenced annual opportunities"],["Calculation","Net of incremental recurring costs; cash savings and usable capacity separated"],["Terms","No unsupported estimates, speculative revenue or double counting"]])}
${call("light")}
</article>
</div>
<p class="t-small c-muted center" data-reveal>We guarantee identification of qualifying potential, not realised profit or implementation performance. Scope, calculation method, payment and full terms are agreed before you pay. Implementation is optional and separately quoted.</p>
</section>

<section class="wrap section" aria-labelledby="founder-title">
<div class="founder">
<div class="founder__photo" data-reveal="clip"><img src="/assets/img/tomas-jones.webp" width="640" height="640" alt="Tomas Jones, founder of Standen" loading="lazy" decoding="async"></div>
<div class="founder__text">
${pill("Founder")}
<h2 class="t-title" id="founder-title" data-split>Built by someone who has<br class="br-d"> built a business.</h2>
<p class="t-body c-muted" data-reveal>I’m Tomas, founder of Standen. I built and sold my first B2B software business at seventeen. I now work directly with founders and product leaders to build technology around how their businesses operate.</p>
<p class="t-body c-muted" data-reveal>The point of the Sprint is simple: establish what a change is worth before you pay to build it. If the business case isn’t there, we’ll tell you.</p>
<div class="founder__name" data-reveal><span class="t-h3">Tomas Jones</span><span class="t-body c-muted">Founder, Standen</span></div>
<div data-reveal>${call("secondary")}</div>
</div>
</div>
</section>

<section class="wrap section stack" aria-labelledby="fit-title">
${head("fit-title","Who this is for","Is your agency a good fit?","We check fit before taking payment. The best starting point is a real business with real recurring work.")}
<div class="panel panel--split" data-reveal>
<div class="split__head"><h3 class="t-h2">Built for</h3><p class="t-body c-muted">Established B2B businesses with recurring client delivery.</p></div>
${items(["Established B2B agencies with paying clients","Teams delivering recurring research, campaigns or reports","Founders or operational leads who can provide representative evidence","Businesses interested in improving margin or unlocking usable delivery capacity"])}
</div>
<div class="panel panel--split" data-reveal>
<div class="split__head"><h3 class="t-h2">Not the right fit</h3><p class="t-body c-muted">The Sprint is an assessment of a measurable operational problem.</p></div>
${items(["Pre-revenue businesses without repeatable delivery","Teams looking for guaranteed realised profit or revenue","Businesses unable to share a workable baseline","Anyone expecting a full software build for the assessment fee"])}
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
<h2 class="t-h1 balance" id="cta-title" data-split>Let’s see if the Sprint makes sense for your agency.</h2>
<p class="t-body-l lead pretty" data-reveal style="--d:150">Bring one repeated process you suspect is costing you time or money. We’ll discuss how the work is done, explore a rough value calculation and decide whether the Sprint is a fit.</p>
<div class="actions" data-reveal style="--d:250">${btn("primary","Book a free fit call",booking)}${btn("light","Explore our work","/work")}</div>
<p class="cta__email t-small" data-reveal style="--d:330"><span>No payment or commitment required. Prefer email?</span> <a class="link" href="mailto:${SITE.email}">${SITE.email}</a></p>
</div>
</div>
</section>`;
  return { ...p, body, schema: [ld.page("WebPage", p), ld.faq(faqs)] };
}
