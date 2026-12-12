// Offer-focused outbound page; uses the existing Standen brand and component library.
import { SITE, CASES } from "./data.mjs";
import { esc, btn, pill, img, avatar, faqAccordion, ld } from "./layout.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=profit_sprint";
const call = (label = "Book a free fit call") => btn("primary", label, "#book");
const iconCheck = '<span class="sprint-check" aria-hidden="true">✓</span>';
const iconCross = '<span class="sprint-cross" aria-hidden="true">×</span>';
const sectionHead = (label, title, lead = "") => `<div class="sprint-heading"><p class="sprint-eyebrow">${esc(label)}</p><h2 class="t-title balance">${esc(title)}</h2>${lead ? `<p class="t-body-l c-muted pretty">${esc(lead)}</p>` : ""}</div>`;
const ctaRow = () => `<div class="sprint-action">${call()}<p class="t-small c-muted">Free initial call. No obligation to commission a build.</p></div>`;
const list = (items, cross = false) => `<ul class="sprint-list">${items.map(t => `<li>${cross ? iconCross : iconCheck}<span>${esc(t)}</span></li>`).join("")}</ul>`;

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

const css = `
<style>
/* Campaign-only presentation; all colours, type and radii use Standen tokens. */
.sprint-nav .nav__in{max-width:1280px;margin:auto;padding:18px var(--gutter)}
.sprint-nav.is-hidden{transform:none}
.sprint-nav.is-scrolled .nav__in{transform:none}
.sprint-nav.is-scrolled::before{bottom:0}
.sprint-nav .btn{display:inline-flex}
.sprint-footer{background:var(--paper);border-top:1px solid var(--line);padding:32px 0}
.sprint-footer__in{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
.sprint-footer__in>div:first-child{display:grid;gap:10px}
.sprint-footer__links{display:flex;flex-wrap:wrap;gap:16px 24px;font-size:15px}
.sprint-footer__links a:hover{text-decoration:underline}
.sprint-page{--sp-max:1060px;--sp-gap:clamp(64px,8vw,112px);--sp-pad:clamp(22px,4vw,48px)}
.sprint-wrap{width:min(100% - 2 * var(--gutter),var(--sp-max));margin-inline:auto}
.sprint-section{padding-block:var(--sp-gap)}
.sprint-section+.sprint-section{padding-top:0}
.sprint-band{background:var(--paper);padding-block:var(--sp-gap)}
.sprint-hero{padding:clamp(48px,7vw,92px) 0 clamp(42px,6vw,72px);text-align:center}
.sprint-hero__inner{max-width:1050px;display:grid;justify-items:center;gap:24px}
.sprint-hero .t-h1{font-size:clamp(44px,6.5vw,82px);line-height:1.02;max-width:1050px}
.sprint-hero .lead{max-width:690px}
.sprint-hero .pill{white-space:normal;text-align:left;height:auto;min-height:36px;padding-block:7px}
.sprint-action{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;margin-top:28px}
.sprint-hero .sprint-action{margin-top:0}
.sprint-terms-note{max-width:690px;font-size:14px;line-height:1.55;color:var(--muted)}
.sprint-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--line);border-radius:var(--r-m);background:var(--paper);margin-top:24px;text-align:left;overflow:hidden;width:100%}
.sprint-stat{display:flex;flex-direction:column;gap:6px;padding:clamp(20px,3.6vw,36px)}
.sprint-stat+.sprint-stat{border-left:1px solid var(--line)}
.sprint-stat strong{font-size:clamp(30px,4vw,49px);line-height:1;font-weight:700;letter-spacing:-.045em;color:var(--cobalt)}
.sprint-stat span{font-size:15px;color:var(--muted)}
.sprint-heading{display:grid;justify-items:center;gap:14px;text-align:center;margin-bottom:clamp(28px,4.5vw,46px)}
.sprint-heading .t-title{max-width:850px}
.sprint-heading .t-body-l{max-width:700px}
.sprint-eyebrow{font-size:13px;font-weight:700;color:var(--cobalt);letter-spacing:.09em;text-transform:uppercase}
.sprint-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.sprint-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.sprint-card{border:1px solid var(--line);border-radius:var(--r-m);padding:var(--sp-pad);background:var(--white);display:grid;align-content:start;gap:12px;min-width:0}
.sprint-card p{color:var(--muted)}
.sprint-pain .sprint-card{position:relative;padding:clamp(22px,3vw,32px);grid-template-columns:auto 1fr;align-items:start;gap:14px}
.sprint-pain .sprint-card div{display:grid;gap:8px}
.sprint-cross,.sprint-check{display:inline-grid;place-items:center;flex:none;width:25px;height:25px;border-radius:50%;font-size:17px;font-weight:700;line-height:1}
.sprint-cross{background:var(--stone);color:var(--muted)}
.sprint-check{background:var(--cobalt-soft);color:var(--cobalt-deep)}
.sprint-bridge{text-align:center;font-size:clamp(21px,2.8vw,30px);font-weight:600;line-height:1.25;letter-spacing:-.02em;max-width:750px;margin:28px auto 0}
.sprint-proof-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.sprint-proof{border:1px solid var(--line);border-radius:var(--r-m);overflow:hidden;background:var(--white);display:flex;flex-direction:column;min-width:0}
.sprint-proof__body{padding:clamp(22px,3vw,32px);display:grid;gap:12px;align-content:start}
.sprint-proof__media{background:var(--paper);padding:16px 16px 0;border-bottom:1px solid var(--line);overflow:hidden;aspect-ratio:1.9;display:flex;align-items:flex-start}
.sprint-proof__media img{width:100%;height:auto;border:1px solid var(--line);border-radius:12px 12px 0 0}
.sprint-proof__body .t-small{color:var(--muted)}
.sprint-proof__body .t-h3{font-weight:700}
.sprint-proof__body .link{color:var(--cobalt);justify-self:start}
.sprint-quote{display:grid;grid-template-columns:1fr auto;align-items:center;gap:24px;padding:clamp(24px,4vw,42px);border:1px solid var(--line);border-radius:var(--r-m);margin-top:18px;background:var(--paper)}
.sprint-quote blockquote{font-size:clamp(20px,2.5vw,30px);font-weight:600;line-height:1.25;letter-spacing:-.02em}
.sprint-quote__person{display:flex;align-items:center;gap:12px;margin-top:18px}
.sprint-quote__person img{width:44px;height:44px;border-radius:50%;object-fit:cover}
.sprint-label{font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.sprint-proof-note{margin-top:16px;text-align:center;color:var(--muted);font-size:14px}
.sprint-product{display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr);gap:clamp(28px,5vw,60px);align-items:center;background:var(--paper);border-radius:var(--r-l);padding:var(--sp-pad)}
.sprint-product__copy{display:grid;gap:16px}
.sprint-list{display:grid;gap:14px}
.sprint-list li{display:flex;align-items:flex-start;gap:12px;line-height:1.45}
.sprint-list li .sprint-check,.sprint-list li .sprint-cross{margin-top:1px}
.sprint-report{background:var(--white);border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:0 20px 50px rgba(31,31,31,.07)}
.sprint-report__top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:18px 20px;border-bottom:1px solid var(--line);font-size:14px;font-weight:600}
.sprint-report__body{padding:clamp(16px,2.8vw,28px);display:grid;gap:18px}
.sprint-report__number{background:var(--cobalt-soft);border-radius:14px;padding:18px;display:grid;gap:6px}
.sprint-report__number strong{font-size:clamp(34px,4vw,54px);color:var(--cobalt-deep);line-height:1;letter-spacing:-.04em}
.sprint-report__number span{font-size:13px;color:var(--ink)}
.sprint-report__rows{display:grid;gap:12px}
.sprint-report__row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;align-items:center;font-size:14px}
.sprint-report__row strong{font-weight:600;white-space:nowrap}
.sprint-meter{height:7px;grid-column:1/-1;background:var(--paper);border-radius:8px;overflow:hidden}
.sprint-meter span{display:block;height:100%;background:var(--cobalt);border-radius:8px}
.sprint-report__cost{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding-top:12px;font-size:14px}
.sprint-report__caption{font-size:12px;color:var(--muted);line-height:1.5}
.sprint-table-scroll{overflow-x:auto;border:1px solid var(--line);border-radius:var(--r-m);max-width:100%;background:var(--white)}
.sprint-table{width:100%;border-collapse:collapse;min-width:720px;table-layout:fixed;font-size:15px;line-height:1.45}
.sprint-table caption{padding:16px;text-align:left;font-size:14px;color:var(--muted)}
.sprint-table th,.sprint-table td{padding:18px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}
.sprint-table th:first-child{width:21%}
.sprint-table thead th{font-size:16px;font-weight:700;background:var(--paper)}
.sprint-table tbody th{font-weight:600}
.sprint-table th:nth-child(2),.sprint-table td:nth-child(2){background:var(--cobalt-soft)}
.sprint-table tr:last-child th,.sprint-table tr:last-child td{border-bottom:0}
.sprint-table-note{font-size:14px;color:var(--muted);margin-top:12px;text-align:center}
.sprint-timeline{display:grid;gap:0;border-top:1px solid var(--line)}
.sprint-step{display:grid;grid-template-columns:60px minmax(0,180px) minmax(0,1fr);gap:20px;padding:clamp(24px,3vw,36px) 0;border-bottom:1px solid var(--line);align-items:start}
.sprint-step__num{color:var(--cobalt);font-size:32px;font-weight:700;line-height:1}
.sprint-step__title{display:grid;gap:6px}
.sprint-step__title span{font-size:14px;color:var(--muted)}
.sprint-offer{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:20px;border-radius:var(--r-l);padding:var(--sp-pad);background:var(--ink);color:var(--white)}
.sprint-offer__main{display:grid;align-content:start;gap:18px;padding:8px 0}
.sprint-offer__main .sprint-eyebrow{color:#b4bfff}
.sprint-offer__price{font-size:clamp(48px,7vw,80px);font-weight:700;line-height:1;letter-spacing:-.055em}
.sprint-offer__main .c-muted{color:var(--muted-on-ink)}
.sprint-offer__main .btn{justify-self:start}
.sprint-guarantee{background:var(--white);color:var(--ink);border-radius:20px;display:grid;gap:14px;align-content:start;padding:clamp(22px,3vw,34px)}
.sprint-guarantee .t-h3{font-weight:700}
.sprint-guarantee .t-small{color:var(--muted)}
.sprint-founder{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1fr);gap:clamp(24px,6vw,70px);align-items:center}
.sprint-founder__photo{background:var(--paper);border-radius:var(--r-l);overflow:hidden;aspect-ratio:1.08}
.sprint-founder__photo img{width:100%;height:100%;object-fit:cover;object-position:50% 38%}
.sprint-founder__copy{display:grid;justify-items:start;gap:18px}
.sprint-fit{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.sprint-fit .sprint-card{gap:22px}
.sprint-fit .sprint-card:first-child{background:#f4f5ff;border-color:#dce1ff}
.sprint-faq .faq-list{margin-inline:auto}
.sprint-book{background:var(--ink);color:var(--white);border-radius:var(--r-l);padding:var(--sp-pad);display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:clamp(28px,5vw,54px);align-items:center}
.sprint-book__copy{display:grid;gap:18px}
.sprint-book__copy .sprint-eyebrow{color:#b4bfff}
.sprint-book__steps{display:grid;gap:16px;margin-top:4px}
.sprint-book__steps li{display:grid;grid-template-columns:34px 1fr;gap:12px}
.sprint-book__steps strong{color:#b4bfff;font-size:17px}
.sprint-book__steps h3{font-size:18px;font-weight:600;margin-bottom:3px}
.sprint-book__steps p{color:var(--muted-on-ink);font-size:15px}
.sprint-book__card{background:var(--white);color:var(--ink);border-radius:22px;padding:clamp(22px,4vw,36px);display:grid;justify-items:start;gap:18px}
.sprint-book__card .btn{width:100%;height:auto;min-height:52px;white-space:normal;text-align:center}
.sprint-book__card .t-small a{text-decoration:underline;overflow-wrap:anywhere}
#book{scroll-margin-top:100px}
@media(max-width:760px){
.sprint-nav .nav__in{padding-block:12px;gap:12px}
.sprint-nav .lockup{font-size:23px}
.sprint-nav .btn{height:43px;font-size:13px;padding:0 13px;gap:6px}
.sprint-nav .btn__arrow{width:16px}
.sprint-hero{padding-top:38px}
.sprint-hero__inner{gap:18px}
.sprint-hero .t-h1{font-size:clamp(35px,9.7vw,54px)}
.sprint-stats{grid-template-columns:1fr;text-align:left;margin-top:8px}
.sprint-stat{padding:17px 20px;flex-direction:row;align-items:center;gap:16px}
.sprint-stat strong{min-width:88px;font-size:30px}
.sprint-stat+.sprint-stat{border-left:0;border-top:1px solid var(--line)}
.sprint-two,.sprint-three,.sprint-proof-grid,.sprint-product,.sprint-offer,.sprint-founder,.sprint-fit,.sprint-book{grid-template-columns:1fr}
.sprint-quote{grid-template-columns:1fr;gap:14px}
.sprint-step{grid-template-columns:45px 1fr;gap:12px 14px}
.sprint-step>p{grid-column:2}
.sprint-step__num{font-size:27px}
.sprint-table{min-width:650px}
.sprint-table th,.sprint-table td{padding:13px;font-size:14px}
.sprint-founder__photo{aspect-ratio:1.4;max-height:340px}
.sprint-footer__in{align-items:flex-start;flex-direction:column}
}
@media(max-width:360px){.sprint-nav .lockup{font-size:20px}.sprint-nav .btn{font-size:12px;padding-inline:10px}.sprint-hero .t-h1{font-size:34px}}
</style>`;

export function profitSprint() {
  const p = {
    path: "/sprint",
    title: "£10K Profit Sprint for B2B Agencies | Standen",
    description: "Identify £10,000+ in annual operational opportunities in 14 days, or get your £1,000 assessment fee back. Book a free fit call.",
    noindex: true,
    cta: false,
    core: true,
    funnel: true,
    head: css,
  };
  const scrapr = CASES.find(c => c.slug === "scrapr-io");
  const fx = CASES.find(c => c.slug === "fx-quant-research-platform");
  const oh = CASES.find(c => c.slug === "ohmypod");
  const proof = (c, label, headline, copy) => `<article class="sprint-proof"><div class="sprint-proof__media">${img(c.shot, "", "(max-width: 760px) 95vw, 500px")}</div><div class="sprint-proof__body"><p class="sprint-label">${esc(label)}</p><h3 class="t-h3">${esc(headline)}</h3><p class="t-body c-muted">${esc(copy)}</p><a class="link link--on t-small" href="/case-studies/${c.slug}">Read the case study →</a></div></article>`;
  const body = `<div class="sprint-page">
<section class="sprint-hero" aria-labelledby="sprint-title">
<div class="sprint-wrap sprint-hero__inner">
${pill("The £10K Profit Sprint · For established B2B agencies", "")}
<h1 class="t-h1 balance" id="sprint-title">Find <span class="c-cobalt">£10,000+</span> in annual operational opportunities.<br class="br-d"> Or get your money back.</h1>
<p class="t-body-l c-muted lead pretty">We examine how your agency delivers for clients, find the repeatable work eating into your margins and give you a costed plan for what to change. In 14 days, before you invest in software.</p>
${ctaRow()}
<p class="sprint-terms-note">For qualifying agencies and agreed workflows. The guarantee covers documented potential, net of recurring operating costs, not realised profit. Full terms before payment.</p>
<div class="sprint-stats" aria-label="Offer at a glance">
<div class="sprint-stat"><strong>£10k+</strong><span>Qualifying annual opportunity or a full refund</span></div>
<div class="sprint-stat"><strong>14 days</strong><span>From ready kickoff to your Profit Map</span></div>
<div class="sprint-stat"><strong>£1,000</strong><span>Fixed assessment fee, fully credited towards an agreed implementation</span></div>
</div>
</div>
</section>

<section class="sprint-section sprint-wrap sprint-pain">
${sectionHead("Sound familiar?", "The work you repeat is costing more than you think.")}
<div class="sprint-two">${pain.map(([t,d]) => `<article class="sprint-card">${iconCross}<div><h3 class="t-h3">${esc(t)}</h3><p class="t-body">${esc(d)}</p></div></article>`).join("")}</div>
<p class="sprint-bridge">Before buying another tool or hiring another person, find out where the money and time are actually going.</p>
</section>

<section class="sprint-band">
<div class="sprint-wrap">
${sectionHead("Engineering experience", "Real software. Real workflows.", "We know what it takes to turn a repeated process into software that people can use. Here are examples of work we’ve built.")}
<div class="sprint-proof-grid">
${proof(scrapr, "Scrapr · Data and lead generation", "From research to export in one workflow.", "Tomas built a lead-generation SaaS bringing collection, enrichment and export together. The business was subsequently sold.")}
${proof(fx, "FX Quant · Data and intelligence", "Market data and research in one place.", "We built a research platform with market data views, automated backtesting and analytics, delivered in 12 days.")}
</div>
<div class="sprint-quote">
<div><p class="sprint-label">OhMyPod · Client software project</p><blockquote>${esc(oh.quote.short)}</blockquote><div class="sprint-quote__person">${avatar(oh.quote.img, oh.quote.name)}<div><strong>${esc(oh.quote.name)}</strong><p class="t-small c-muted">${esc(oh.quote.role)}</p></div></div></div>
<a class="link link--on t-small" href="/case-studies/ohmypod">Read the case study →</a>
</div>
<p class="sprint-proof-note">These are existing software projects and a client testimonial, not Profit Sprint savings or results.</p>
${ctaRow()}
</div>
</section>

<section class="sprint-section sprint-wrap">
${sectionHead("What you receive", "One complete assessment. A plan you can use.", "The Standen Profit Map is an evidence-backed commercial and technical roadmap, whether you choose us to implement it or not.")}
<div class="sprint-product">
<div class="sprint-product__copy">
<p class="sprint-eyebrow">Your deliverables</p>
<h3 class="t-h2">Know what is worth building, and why.</h3>
${list(deliverables)}
</div>
<figure class="sprint-report" aria-label="Fictional illustration of a Profit Map report">
<div class="sprint-report__top"><span>Standen Profit Map</span><span class="sprint-label">Illustrative sample</span></div>
<div class="sprint-report__body">
<div class="sprint-report__number"><span>Potential qualifying annual value</span><strong>£15,450</strong><span>Net recurring opportunity · fictional example</span></div>
<div class="sprint-report__rows">
<div class="sprint-report__row"><span>Client reporting · avoidable contractor cost</span><strong>£10,350</strong><div class="sprint-meter" aria-hidden="true"><span style="width:100%"></span></div></div>
<div class="sprint-report__row"><span>List QA · avoidable contractor cost</span><strong>£4,500</strong><div class="sprint-meter" aria-hidden="true"><span style="width:43.48%"></span></div></div>
<div class="sprint-report__row"><span>Redundant tools · avoidable cost</span><strong>£2,400</strong><div class="sprint-meter" aria-hidden="true"><span style="width:23.19%"></span></div></div>
</div>
<div class="sprint-report__cost"><span>Incremental running costs</span><strong>−£1,800/yr</strong></div>
<div class="sprint-report__cost"><span>Estimated one-off build (including fee credit)</span><strong>£6,000</strong></div>
<figcaption class="sprint-report__caption">Example only, not a client result or forecast. Assumes 345 reporting hours at £30/hour, 180 QA hours at £25/hour, demonstrably avoidable contractor costs and cancelled tools. Actual values depend on your evidence, adoption and feasibility; one-off build costs and ramp-up are assessed separately.</figcaption>
</div>
</figure>
</div>
${ctaRow()}
</section>

<section class="sprint-section sprint-wrap">
${sectionHead("A different starting point", "Why not just buy another automation tool?", "There are good reasons to buy off-the-shelf software, hire an engineer or build internally. The Sprint helps you decide what is worth solving before committing to any of those routes.")}
<div class="sprint-table-scroll" tabindex="0" role="region" aria-label="Comparison of approaches; scroll horizontally if needed">
<table class="sprint-table"><thead><tr><th scope="col">Approach</th><th scope="col">Standen Profit Sprint</th><th scope="col">Buy software first</th><th scope="col">Review internally</th></tr></thead><tbody>${comparison.map(r => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(t => `<td>${esc(t)}</td>`).join("")}</tr>`).join("")}</tbody></table>
</div>
<p class="sprint-table-note">Qualitative comparison of approaches, not a claim about individual suppliers or guaranteed results.</p>
</section>

<section class="sprint-band">
<div class="sprint-wrap">
${sectionHead("How it works", "Four steps. Fourteen days.", "A consistent method, applied to your actual workflows.")}
<ol class="sprint-timeline">${steps.map(([n,t,days,d]) => `<li class="sprint-step"><span class="sprint-step__num" aria-hidden="true">${n}</span><div class="sprint-step__title"><h3 class="t-h3">${esc(t)}</h3><span>${esc(days)}</span></div><p class="t-body-l c-muted">${esc(d)}</p></li>`).join("")}</ol>
${ctaRow()}
</div>
</section>

<section class="sprint-section sprint-wrap">
${sectionHead("Your investment", "A fixed fee. A clear financial test.")}
<div class="sprint-offer">
<div class="sprint-offer__main">
<p class="sprint-eyebrow">The £10K Profit Sprint</p>
<p class="sprint-offer__price">£1,000</p>
<p class="t-body-l">One standalone assessment. Up to three agreed workflows. Delivered within 14 days of ready kickoff.</p>
<p class="t-body c-muted">If you choose us for the first agreed implementation arising from the Map, we credit the entire assessment fee against the build. No obligation to proceed.</p>
${call()}
</div>
<div class="sprint-guarantee">
<p class="sprint-eyebrow">Our guarantee</p>
<h3 class="t-h3">£10,000 in qualifying annual opportunities, or a full refund.</h3>
<p class="t-body">If we cannot document the threshold against the agreed criteria, we refund your £1,000 assessment fee.</p>
<p class="t-small">Qualifying opportunities must be evidenced, technically feasible and net of incremental recurring costs. Cash savings and usable capacity are separated; unsupported estimates, speculative revenue and double counting are excluded.</p>
<p class="t-small">This is not a guarantee of realised profit or implementation performance. Full terms, scope and payment details are agreed before you pay.</p>
</div>
</div>
</section>

<section class="sprint-section sprint-wrap">
<div class="sprint-founder">
<div class="sprint-founder__photo"><img src="/assets/img/tomas-jones.webp" width="640" height="640" alt="Tomas Jones, founder of Standen" loading="lazy" decoding="async"></div>
<div class="sprint-founder__copy">
<p class="sprint-eyebrow">Meet your engineer</p>
<h2 class="t-title">Built by someone who has built a business.</h2>
<p class="t-body-l c-muted">I’m Tomas, founder of Standen. I built and sold my first B2B software business at seventeen. I now work directly with founders and product leaders to build technology around how their businesses operate.</p>
<p class="t-body c-muted">The point of the Sprint is simple: establish what a change is worth before you pay to build it. If the business case isn’t there, we’ll tell you.</p>
<div><strong class="t-h3">Tomas Jones</strong><p class="t-small c-muted">Founder, Standen</p></div>
${call()}
</div>
</div>
</section>

<section class="sprint-band">
<div class="sprint-wrap">
${sectionHead("Who this is for", "Is your agency a good fit?", "We check fit before taking payment. The best starting point is a real business with real recurring work.")}
<div class="sprint-fit">
<article class="sprint-card"><h3 class="t-h3">Built for</h3>${list(["Established B2B agencies with paying clients","Teams delivering recurring research, campaigns or reports","Founders or operational leads who can provide representative evidence","Businesses interested in improving margin or unlocking usable delivery capacity"])}</article>
<article class="sprint-card"><h3 class="t-h3">Not the right fit</h3>${list(["Pre-revenue businesses without repeatable delivery","Teams looking for a guaranteed realised profit or revenue increase","Businesses unable to share a workable baseline","Anyone expecting a full software build for the assessment fee"],true)}</article>
</div>
</div>
</section>

<section class="sprint-section sprint-wrap sprint-faq">
${sectionHead("FAQ", "A few things you might be wondering.")}
${faqAccordion(faqs)}
${ctaRow()}
</section>

<section class="sprint-wrap sprint-section" id="book" aria-labelledby="book-title">
<div class="sprint-book">
<div class="sprint-book__copy">
<p class="sprint-eyebrow">The next step</p>
<h2 class="t-title" id="book-title">Let’s see if the Sprint makes sense for your agency.</h2>
<p class="t-body-l c-on-ink">Bring one repeated process you suspect is costing you time or money. We’ll work through it together.</p>
<ol class="sprint-book__steps">
<li><strong>01</strong><div><h3>Understand</h3><p>Discuss how the work is done today and where the bottleneck lies.</p></div></li>
<li><strong>02</strong><div><h3>Estimate</h3><p>Explore a rough value calculation and whether a credible £10k opportunity exists.</p></div></li>
<li><strong>03</strong><div><h3>Decide</h3><p>If it’s a fit, we agree the next step. If not, there’s no obligation.</p></div></li>
</ol>
</div>
<div class="sprint-book__card">
<div class="sprint-quote__person" style="margin-top:0">${avatar("tomas-jones.webp","Tomas Jones")}<div><strong>Tomas Jones</strong><p class="t-small c-muted">Founder, Standen</p></div></div>
<h3 class="t-h2">Book your free fit call.</h3>
<p class="t-body c-muted">Choose a time that works for you on our calendar. No payment or commitment required.</p>
${btn("primary", "Choose a time", booking)}
<p class="t-small c-muted">Prefer email? <a href="mailto:${SITE.email}">${SITE.email}</a></p>
</div>
</div>
</section>
</div>`;
  return { ...p, body, schema: [ld.page("WebPage", p), ld.faq(faqs)] };
}
