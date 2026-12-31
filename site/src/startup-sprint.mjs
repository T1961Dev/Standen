// Engineering Time Audit (at /startup-sprint): the startup version of the agency Sprint page (profit-sprint.mjs),
// composed from the same shared layout, components and motion.
import { SITE, CASES } from "./data.mjs";
import { esc, btn, pill, img, faqAccordion, emailLine, ld } from "./layout.mjs";
import { head, terms, person, pictures, stepList, story, swap, css, keepTags, motion } from "./sprint-kit.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=startup_sprint";
// Every button goes straight to the calendar, so booking takes one tap from anywhere on the page.
const call = (type = "primary", label = "Book a free fit call") => btn(type, label, booking);
// The audit leads and the guarantee closes it.
const headline = `We’ll find $15,000 a year of engineering time you’re losing to manual work, <span class="c-muted">or you get</span> <span class="u nb">your money back.</span>`;

const art = pictures({
  belt: [["Log checks", "Leave it"], ["Weekly reports", "Fix next"], ["Customer setup", "Fix first"], ["Data fixes", ""], ["Refund requests", ""], ["CSV imports", ""], ["User access", ""]],
  built: "Customer setup",
  rank: ["Customer setup", "Data fixes", "Log checks"],
  costed: ["Customer setup", "Data fixes"],
  ends: [["Build it with us", "From $7,500"], ["Use your own team", "The plan is yours"], ["Leave it", "Not worth fixing"]],
});
const pool = ["Customer setup", "Data fixes", "Weekly reports", "Refund requests", "CSV imports", "User access", "Failed payments", "Support tickets", "Test accounts", "Invoice edits", "Log checks", "Config changes"];
const steps = [
  {
    t: "You show us what pulls engineers away", d: "Pick up to three jobs that keep taking your engineers off the roadmap, like setting up customers by hand, fixing data or pulling reports.",
    label: "Your manual jobs", art: "audit",
    notes: [["Three at most", "A short list means each one gets a proper answer."], ["Your team keeps shipping", "We need one engineer who knows the jobs, for a few hours."]],
  },
  {
    t: "We count the hours", d: "We look at how often each job happens, how long it takes and what that time costs you in a year.",
    label: "Your jobs in order", art: "order",
    notes: [["Your real numbers", "We use your team’s own hours and what an engineer costs you."], ["Where the $15,000 comes from", "We add up the hours a fix would give back."]],
  },
  {
    t: "We price each fix", d: "You see what it would take to fix each job, what it would cost and when it would pay for itself.",
    label: "Your costed plan", art: "cost",
    notes: [["Build and running costs", "You see what a fix costs to make and to keep running."], ["A straight answer", "If a job isn’t worth fixing, we say so."]],
  },
  {
    t: "You decide on the final call", d: "We go through the numbers together and you choose what happens next.",
    label: "Your three options", art: "decide",
    notes: [["No pressure to carry on", "The plan is yours, so your team can build from it without us."], ["We check the guarantee together", "If it comes to less than $15,000 a year, we refund you."]],
  },
  {
    t: "We build the fix into your system", d: "If you want it built, we work in your code and your tools, alongside your engineers.",
    label: "Your codebase", art: "build",
    notes: [["No handover", "It’s in your codebase from day one, so there’s nothing to hand over at the end."], ["Your live product is safe", "Nothing goes live until your team has reviewed it."]],
  },
];

// How the guarantee is worked out. The example is invented and labelled as such; every figure in it has to add up.
// $95 an hour: $65.38 median wage (BLS, 2025) divided by 0.686, the wage share of compensation for professional workers (BLS, September 2026).
const example = [
  ["Customer setup", "$13,680 a year. A fix would save 4 hours a week, which is 192 hours a year. We count 144 of them, because no fix gets used every single time."],
  ["Data fixes", "$6,840 a year. A fix would save 2 hours a week, which is 96 hours a year. We count 72."],
  ["Weekly reports", "Leave it. It only takes 20 minutes a week, so we count $0."],
  ["New running costs", "Minus $1,200 a year for hosting and upkeep."],
  ["Cost to build", "$7,500 once for customer setup, so it would pay for itself in just over seven months."],
];
const src = (label, url) => `<a class="link" href="${url}" target="_blank" rel="noopener">${label}</a>`;

const faqs = [
  ["What do I get for $1,500?", "We look at up to three jobs that keep pulling your engineers off the roadmap. For each one you see how many hours it takes, what that costs you in a year, what a fix would cost and when it would pay for itself. You also get a call to go through it."],
  ["Does the audit include any software?", "No. The audit finds the time and the build gets it back. If you want us to build a fix, that’s a separate project with its own fixed quote, from $7,500."],
  ["What exactly is guaranteed?", "If the audit can’t find at least $15,000 a year of engineering time you could get back, you get the full $1,500 back and you keep the plan. We agree the method and full terms before you pay."],
  ["How do you calculate the $15,000?", "We take the hours a fix would save each week and multiply them by the weeks you work and by what an engineer costs you. We reduce the total for realistic use and subtract any new running costs. We leave out hoped-for revenue, and we never count the same hour twice."],
  ["Is that $15,000 in cash?", "No. It’s engineering time, and it’s what we find on paper. You’ll still pay your engineers, and they’ll have those hours for the roadmap. You only get the time back once the fix is built and in use."],
  ["Is there really no handover?", "Yes. We build in your codebase, with your tools and your way of reviewing work, so your engineers see it the whole way through. There’s no separate system to learn or move over at the end."],
  ["Who will I be working with?", "Tomas Jones, who founded Standen. Tomas has been coding since the age of ten, sold a software business at seventeen and builds products for other founders. The person on your first call also does the work."],
  ["What do you need from us?", "Up to three jobs you want looked at, the access you’re happy to give, and one engineer who knows the jobs for a few hours."],
  ["What does a build cost?", "Builds start at $7,500, and a build at that price takes two weeks. You get a fixed quote before any work begins, and you pay half at the start and half once you’ve accepted it. If you sign within 30 days of the final call, the $1,500 you’ve paid comes off that first build."],
  ["When does the audit start?", "When you’ve paid, we have the access and examples we agreed on, and we’ve had the kickoff. You get your results two weeks later. If something important arrives late, we agree on a new date."],
  ["Who owns the plan and the code?", "The plan is yours to use with anyone. If we build something for you, you own the code once the build is paid for, subject to the terms we agree and any third-party licenses."],
  ["Are the results on this page from audits?", "No. They come from full products we’ve built, and the audit is a newer way to start. That’s one reason the fee is refundable."],
];

export function startupSprint() {
  const p = {
    path: "/startup-sprint",
    title: "Engineering Time Audit for Startups | Standen",
    description: "We find at least $15,000 a year of engineering time you’re losing to manual work, or refund the full $1,500. Then we build the fix inside your existing system.",
    lang: "en-US",
    noindex: true,
    cta: false,
    core: true,
    bare: true,
    head: css,
  };
  const by = (slug) => CASES.find((c) => c.slug === slug);
  const [oh, shelf, fx, scrapr] = ["ohmypod", "shelfexact", "fx-quant-research-platform", "scrapr-io"].map(by);
  const bigCall = (note) => `<div class="ss-act ss-big" data-reveal>${call()}${note ? `<p class="t-small c-muted">${esc(note)}</p>` : ""}</div>`;
  const body = `<section class="wrap hero ss-hero" aria-labelledby="hero-title">
<p class="t-small c-muted">OhMyPod launched in 21 days. FX Quant built in 12. Scrapr built and sold.</p>
${pill("For startup founders", "")}
<h1 class="t-h1 balance" id="hero-title">${headline}</h1>
<p class="t-body-l c-muted lead pretty">We audit up to three jobs that keep pulling your engineers off the roadmap. Then we build the fix inside your existing system, alongside your team, with no handover.</p>
<div class="actions">${call()}</div>
<p class="t-body">P.S. If we can’t find $15,000 a year, you get all $1,500 back. <a class="link" style="text-decoration:underline;text-underline-offset:.2em" href="#calculation">See how we work it out</a></p>
</section>

<section class="wrap" aria-label="Products we’ve built">
<figure class="ss-shots"><div class="ss-shots__in">${img(scrapr.shot, "l", "(max-width: 899px) 55vw, 590px", true)}${img(fx.shot, "r", "(max-width: 899px) 55vw, 590px", true)}${img(shelf.shot, "c", "(max-width: 899px) 80vw, 740px", true)}</div><figcaption class="t-small c-muted">Scrapr, ShelfExact and FX Quant, all built by Standen</figcaption></figure>
</section>

<section class="wrap section stack" id="how-it-works" aria-labelledby="method-title">
${head("method-title", "How it works", "How we give your engineers their time back.")}
${stepList(steps, art)}
<div class="ss-two" id="offer"><h3 class="t-title balance center" data-reveal>Find the time first. Then get it back.</h3>
<div class="grid-2" data-stagger>
<article class="option" data-reveal>
<div class="option__top"><span class="t-label c-cobalt">Step 1: the audit</span><h4 class="t-h2">$1,500</h4><p class="t-body c-muted">Find out where your engineers’ time goes.</p></div>
${terms([["You get", "Up to three jobs timed and priced, with a plan to fix each one"], ["Software", "None. This is the plan"], ["It takes", "Two weeks"], ["You pay", "Once, upfront"], ["Guarantee", "$15,000 a year of engineering time found, or a full refund"]])}
${call("ink")}
</article>
<article class="option option--ink" id="fixed-quote" data-reveal>
<div class="option__top"><span class="t-label c-on-ink">Step 2: the build, if you want it</span><h4 class="t-h2">From $7,500</h4><p class="t-body c-muted">Already know which job to fix? Start here.</p></div>
${terms([["You get", "The job automated inside your existing system"], ["Software", "Yes, built in your code alongside your team"], ["It takes", "Two weeks for a $7,500 build"], ["You pay", "A fixed price: half at the start and half once you’ve accepted it"], ["Handover", "None. Your engineers see it the whole way through"]])}
${call("light", "Get a quote")}
</article>
</div>
</div>
</section>

<section class="wrap section stack ss-cases" id="results" aria-labelledby="work-title">
${head("work-title", "Case studies", "Scattered, manual work, turned into software.", "Four builds, and the work each one took over.")}
<div class="ss-stack">
${story(oh, "Built in 21 days", "Five ways of booking a podcast guest, replaced by one.", "Hosts and guests pieced each booking together through DMs, email, Calendly links, spreadsheets and forms.", ["Matching, scheduling and requests in one product", "A fixed price, agreed before the build", "Tom’s team has kept building on the code since"], swap(oh))}
${story(fx, "Built in 12 days", "Trading ideas tested automatically.", "Market data, backtesting and signals were scattered, so it was hard to get from raw data to a decision.", ["Backtests run automatically", "Live market data feeds into one place", "Tests and signals side by side in one dashboard"])}
${story(scrapr, "Built and sold", "Sales leads found without the manual research.", "Sales teams researched leads themselves, or bought lists that were often out of date.", ["Leads collected, enriched and exported in one place", "Email addresses and phone numbers for decision-makers"])}
${story(shelf, "Web, iOS and Android", "Five stock jobs, handled in one app.", "Growing businesses held stock in several places, with no single way to keep track of it.", ["Scan, receive, move, track and audit stock in one app", "Works across every location"])}
</div>
<figure class="quote-panel" data-reveal="scale"><blockquote class="t-title balance">${esc(oh.quote.long)}</blockquote><figcaption>${person(oh.quote)}</figcaption></figure>
${bigCall()}
</section>

<section class="wrap section stack" id="calculation" aria-labelledby="calc-title">
${head("calc-title", "What you’ll receive", "Look inside an audit.", "Here’s an example with three jobs, so you can see how the $15,000 is worked out.")}
<p class="t-h2 statement balance" data-reveal><strong>3.5 hours a week × 48 weeks × $95 an hour = $15,960 a year.</strong> That’s one engineer losing less than half a day a week.</p>
<div class="panel panel--split" data-reveal>
<div class="split__head">${pill("Invented example", "")}<h3 class="t-title">$19,320 a year</h3><p class="t-body-l">For a made-up startup whose engineers cost $95 an hour.</p><p class="t-small c-muted">This shows how the sum works. It isn’t a client result or a forecast.</p></div>
<div>
${terms(example)}
<p class="t-small c-muted" style="margin-top:20px">We estimated $95 from US government figures: the ${src("median software developer wage", "https://www.onetonline.org/link/localwages/15-1252.00")} of about $65 an hour, plus ${src("typical benefits", "https://www.bls.gov/news.release/archives/ecec_12162026.htm")}. Your numbers will be different. If they come to less than $15,000 a year, you get your $1,500 back.</p>
</div>
</div>
${bigCall()}
</section>

<section class="wrap section stack" aria-labelledby="faq-title">
${head("faq-title", "FAQs", "Frequently asked questions")}
${faqAccordion(faqs)}
${bigCall("A free 30-minute call. If we don’t think there’s $15,000 a year to find, we’ll tell you before you pay anything.")}
${emailLine()}
</section>

${keepTags}${motion(pool)}`;
  return { ...p, body, schema: [{ ...ld.page("WebPage", p), inLanguage: "en-US" }, ld.faq(faqs)] };
}
