// Dedicated outbound pilot landing page. No changes to the main site positioning.
import { SITE } from "./data.mjs";
import { esc, btn, pill, heading, faqAccordion, ld } from "./layout.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=profit_sprint";
const call = () => btn("primary", "Book a free fit call", booking);
const steps = [
  ["Map", "Trace up to three agreed workflows: what goes in, who does the work, where it gets stuck and what comes out."],
  ["Measure", "Use your actual volumes, time and costs to establish an evidence-backed baseline."],
  ["Validate", "Assess feasibility and estimate conservative cash savings or commercially usable capacity, net of ongoing costs."],
  ["Prioritise", "Receive a costed roadmap, clear next steps and the assumptions behind each opportunity."],
];
const faqs = [
  ["What happens on the first call?", "We discuss your agency’s recurring workflows and check whether a credible opportunity exists. If the Sprint is a fit, we agree the scope, evidence requirements, calculation method and fee before kickoff."],
  ["What exactly is guaranteed?", "We refund your full £1,000 assessment fee if the agreed Profit Map cannot document at least £10,000 in qualifying annual operational opportunities. We identify potential, not guaranteed realised profits, savings or revenue. The full terms are provided before payment."],
  ["How are opportunities calculated?", "We distinguish avoidable cash costs from staff capacity. Capacity qualifies only where there is an evidenced commercial use for it. We subtract incremental recurring costs and report estimated implementation cost and payback separately."],
  ["Do I get production software?", "No. The Sprint delivers an evidence-backed assessment and a prioritised implementation plan. Where useful we may test a sample workflow for feasibility; production implementation is quoted separately."],
  ["When does the 14-day period start?", "When payment, the agreed inputs and kickoff are complete. We agree a revised date if essential inputs are delayed."],
  ["Do I need to hire Standen afterwards?", "No. The Profit Map is yours to use. If you choose to proceed with Standen for the first agreed implementation arising from it, your full assessment fee is credited against that build."],
  ["Is my agency a fit?", "The Sprint is intended for established B2B agencies with paying clients, recurring delivery and repeatable work. We need a decision-maker and representative workflow evidence. If we do not see a credible path to the threshold, we will say so on the free call."],
];
const pain = [
  ["Lead research and data checks", "Repeated list production, enrichment and QA across client campaigns."],
  ["Reporting and handovers", "Copying numbers between tools, assembling reports and reformatting client deliverables."],
  ["Repeated delivery work", "Manual content production, approvals and operations that consume the same hours every week."],
];
const deliverables = ["A map of up to three agreed workflows", "Evidence-backed annual opportunity calculations", "Cash savings and usable capacity shown separately", "Feasibility, dependencies and implementation risks", "A prioritised, costed roadmap with estimated payback", "A walkthrough with your decision-maker"];
export function profitSprint() {
  const p = {
    path: "/profit-sprint",
    title: "£10K Profit Sprint for B2B Agencies | Standen",
    description: "Identify £10,000+ in potential annual agency operational opportunities in 14 days, or get your £1,000 assessment fee back. Book a free fit call.",
    noindex: true, // Direct-link pilot. Remove after claims and publication review.
    cta: false,
    core: true,
  };
  const body = `<section class="wrap hero" aria-labelledby="sprint-title">
${pill("For established B2B agencies")}
<div class="hero__copy">
<h1 class="t-h1 balance" id="sprint-title">Find £10,000+ in annual operational opportunities within your agency, or get your money back.</h1>
<p class="t-body-l c-muted lead pretty">The £10K Profit Sprint shows where repeated delivery work is costing you time and money, what software could change, and what that improvement could be worth.</p>
</div>
<div class="actions">${call()}</div>
<p class="t-label">£1,000 fixed assessment · 14 days from ready kickoff · Fully credited towards implementation</p>
<p class="t-small c-muted pretty" style="max-width:720px">For qualifying agencies and agreed workflows. The guarantee covers documented potential, net of recurring operating costs, not realised profit. Full terms before payment.</p>
</section>

<section class="wrap" aria-labelledby="example-title">
<div class="panel panel--split">
<div class="split__head">
${pill("Illustrative example", "")}
<h2 class="t-title" id="example-title">What is a repeated task really costing?</h2>
<p class="t-body c-muted">A fictional agency example, not a client result. Actual values depend on your evidence, the feasibility of the change and what the recovered time can genuinely be used for.</p>
</div>
<div>
<dl class="terms">
<div><dt class="t-small">Volume</dt><dd class="t-body">20 reports a week × 46 working weeks</dd></div>
<div><dt class="t-small">Time recovered</dt><dd class="t-body">30 minutes per report × 75% adoption = 345 hours/year</dd></div>
<div><dt class="t-small">Avoidable spend</dt><dd class="t-body">£30/hour contractor cost × 345 hours = £10,350/year, if evidenced and genuinely avoidable</dd></div>
<div><dt class="t-small">Running cost</dt><dd class="t-body">£1,200/year incremental cost (illustrative)</dd></div>
</dl>
<p class="t-h2 c-cobalt" style="margin-top:24px">£9,150 potential annual net value</p>
<p class="t-small c-muted" style="margin-top:8px">Before one-off implementation cost. This workflow alone would not meet the £10,000 guarantee threshold.</p>
</div>
</div>
</section>

<section class="wrap section stack" aria-labelledby="pain-title">
<div class="heading"><h2 class="t-title balance" id="pain-title">Your margins shouldn’t disappear into work you do every week.</h2><p class="t-body-l c-muted pretty">Each task seems manageable on its own. Multiplied across an agency, it can become a serious operational cost. We look at how your team actually works, not a generic list of AI tools.</p></div>
<div class="grid-3">
${pain.map(([name, description]) => `<article class="card card--principle"><div><h3 class="t-h3">${esc(name)}</h3><p class="t-body c-muted">${esc(description)}</p></div></article>`).join("")}
</div>
</section>

<section class="wrap section stack" aria-labelledby="mechanism-title">
<div class="heading">${pill("Our mechanism", "")}<h2 class="t-title balance" id="mechanism-title">The Standen Profit Map.</h2><p class="t-body-l c-muted pretty">Four steps. One practical roadmap. No obligation to commission software.</p></div>
<ol class="grid-2">
${steps.map(([name, description], i) => `<li class="card card--step card--step-s"><span class="t-title c-cobalt" aria-hidden="true">0${i + 1}</span><div><h3 class="t-h3">${esc(name)}</h3><p class="t-body c-muted">${esc(description)}</p></div></li>`).join("")}
</ol>
</section>

<section class="wrap section--120" aria-labelledby="deliverable-title">
<div class="panel panel--split">
<div class="split__head">${pill("What you receive", "")}<h2 class="t-title" id="deliverable-title">A plan you can actually use.</h2><p class="t-body c-muted">Whether you commission Standen to build it or take the plan elsewhere, you receive a standalone, evidence-backed assessment.</p></div>
<ul class="items">${deliverables.map(d => `<li><span class="bullet"></span><span class="t-body-l">${esc(d)}</span></li>`).join("")}</ul>
</div>
</section>

<section class="wrap section stack" aria-labelledby="offer-title">
<div class="heading"><h2 class="t-title balance" id="offer-title">A fixed fee. A clear financial test.</h2><p class="t-body-l c-muted pretty">Before you invest in software, establish whether the problem is worth solving.</p></div>
<div class="grid-2">
<article class="option">
<div class="option__top"><p class="t-label c-cobalt">The assessment</p><h3 class="t-title">£1,000</h3><p class="t-body c-muted">A standalone Profit Map delivered in 14 days from ready kickoff.</p></div>
<dl class="terms">
<div><dt class="t-small">Scope</dt><dd class="t-body">Up to three agreed workflows</dd></div>
<div><dt class="t-small">Guarantee</dt><dd class="t-body">Full assessment fee refunded if the agreed qualifying annual opportunity is below £10,000</dd></div>
<div><dt class="t-small">Credit</dt><dd class="t-body">100% of the fee against the first agreed implementation arising from the Map</dd></div>
</dl>
${call()}
</article>
<article class="option option--ink">
<div class="option__top"><p class="t-label c-on-ink">Only if you choose to proceed</p><h3 class="t-h2">Implementation</h3><p class="t-body c-muted">Bespoke software built around the opportunity we have identified. No commitment to buy.</p></div>
<dl class="terms">
<div><dt class="t-small">Price</dt><dd class="t-body">Fixed quote after scoping</dd></div>
<div><dt class="t-small">Delivery</dt><dd class="t-body">Agreed separately; 14 days for suitable builds</dd></div>
<div><dt class="t-small">Ownership</dt><dd class="t-body">Your custom software and source code, subject to agreed terms and third-party licensing</dd></div>
</dl>
${btn("light", "See our existing work", "/work")}
</article>
</div>
<p class="t-small c-muted center" style="max-width:780px">Qualifying value is evidenced, technically feasible avoidable cash costs and commercially usable capacity, less incremental recurring costs. We agree the method before payment and exclude speculative revenue, unsubstantiated estimates and double counting. Actual performance depends on implementation and adoption.</p>
</section>

<section class="wrap section" aria-labelledby="founder-sprint-title">
<div class="founder">
<div class="founder__photo"><img src="/assets/img/tomas-jones.webp" width="640" height="640" alt="Tomas Jones, founder of Standen" loading="lazy" decoding="async"></div>
<div class="founder__text">
${pill("Independent product engineering", "")}
<h2 class="t-title" id="founder-sprint-title">Built by someone who has built a business.</h2>
<p class="t-body c-muted">Standen develops proprietary software for B2B businesses, including contact intelligence, data processing and client-facing tools. Founder Tomas Jones built and sold Scrapr, a professional contact-data platform.</p>
<p class="t-body c-muted">We start with how your business operates. The Profit Sprint is a new assessment offer; our previous software projects demonstrate engineering experience, not results from this assessment.</p>
<div>${btn("secondary", "Explore the Scrapr case study", "/case-studies/scrapr-io")}</div>
</div>
</div>
</section>

<section class="wrap section stack" aria-labelledby="sprint-faq">
<div class="heading">${pill("FAQs", "")}<h2 class="t-title balance" id="sprint-faq">Before you book.</h2></div>
${faqAccordion(faqs)}
</section>

<section class="wrap section--120 section--end" aria-labelledby="sprint-final">
<div class="cta__panel">
<h2 class="t-h1 balance" id="sprint-final">Find out if your agency is a fit.</h2>
<p class="t-body-l lead pretty">Tell us how you deliver for clients. We’ll discuss your repeated workflows and whether a Profit Sprint would make commercial sense.</p>
<div class="actions">${call()}</div>
<p class="t-small c-on-ink">No obligation. If we cannot see a credible opportunity, we will tell you.</p>
</div>
</section>`;
  return { ...p, body, schema: [ld.page("WebPage", p), ld.faq(faqs)] };
}
