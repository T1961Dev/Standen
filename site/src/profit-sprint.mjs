// Agency Workflow Sprint (at /sprint): the landing page for US B2B marketing agencies.
// Same layout, step pictures and motion as the startup page (startup-sprint.mjs), from sprint-kit.mjs.
import { SITE, CASES } from "./data.mjs";
import { esc, btn, pill, img, faqAccordion, emailLine, ld } from "./layout.mjs";
import { head, terms, person, pictures, stepList, story, swap, css, keepTags, motion } from "./sprint-kit.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=workflow_sprint";
// Every button goes straight to the calendar, so booking takes one tap from anywhere on the page.
const call = (type = "primary", label = "Book a free fit call") => btn(type, label, booking);
// The $15,000 leads and the guarantee closes it.
const headline = `We’ll find $15,000 a year in the work your agency repeats, <span class="c-muted">or you get</span> <span class="u nb">your money back.</span>`;

const art = pictures({
  belt: [["CRM updates", "Leave it"], ["List checks", "Fix next"], ["Client reports", "Fix first"], ["Lead research", ""], ["Campaign setup", ""], ["Meeting prep", ""], ["Onboarding", ""]],
  built: "Client reports",
  rank: ["Client reports", "List checks", "CRM updates"],
  costed: ["Client reports", "List checks"],
  ends: [["Build it with us", "Fixed quote first"], ["Use your own team", "The Map is yours"], ["Leave it", "Not worth fixing"]],
});
const pool = ["Client reports", "List checks", "Lead research", "Campaign setup", "CRM updates", "Meeting prep", "Onboarding", "Call notes", "Content briefs", "Ad reports", "Team handoffs", "Inbox sorting"];
const steps = [
  {
    t: "You show us the work your team repeats", d: "Pick up to three jobs your team does again and again, like client reports, list checks or lead research. We go through real, finished work together in 60 minutes.",
    label: "Your repeat jobs", art: "audit",
    notes: [["Three at most", "A short list means each one gets a proper answer."], ["Finished work, not guesses", "Redacted examples are fine."]],
  },
  {
    t: "We count what each job costs you", d: "We look at how often each job happens, how long it takes and what that adds up to in a year.",
    label: "Your jobs in order", art: "order",
    notes: [["Only hours you can use", "An hour counts if you could sell it or stop paying for it."], ["Costs you can cut", "If you pay for two tools that do the same thing, that counts too."]],
  },
  {
    t: "We price each fix", d: "Within 14 days you get your Profit Map. It shows what each fix would cost and when it would pay for itself.",
    label: "Your Profit Map", art: "cost",
    notes: [["Build and running costs", "You see what a fix costs to make and to keep running."], ["A straight answer", "If the best fix needs no new software, we say so."]],
  },
  {
    t: "You decide on the final call", d: "We go through the Map together and you choose what happens next.",
    label: "Your three options", art: "decide",
    notes: [["No pressure to carry on", "The Map is yours to use with your own team or another developer."], ["We check the guarantee together", "If it comes to less than $15,000 a year, we refund you."]],
  },
  {
    t: "We build the fix, if you want it", d: "You get a fixed quote first. Then we build software that takes the job off your team’s hands.",
    label: "Your new tool", art: "build",
    notes: [["Half now, half when you’re happy", "You pay the second half once you’ve accepted the work."], ["Already know what to fix?", "Skip the Sprint and ask for a quote."]],
  },
];

// How the guarantee is worked out. The example is invented and labelled as such; every figure in it has to add up.
const example = [
  ["Client reports", "$10,800 a year. Saving 50 minutes on each of 384 reports is 320 hours a year. We count 240 of them at $45 an hour, because there’s client work waiting for that time."],
  ["List checks", "$6,300 a year. Saving two hours on each of 120 lists is 240 hours a year. We count 180 of them at $35 an hour, the freelancer’s rate they’d stop paying."],
  ["Tools to cancel", "$1,800 a year. Two subscriptions do the same thing as a third."],
  ["New running costs", "Minus $1,500 a year for software, hosting and upkeep."],
  ["Cost to build", "$7,500 once, so it would pay for itself in just over five months once it’s in use."],
];

const faqs = [
  ["What do I get for $1,500?", "We look at up to three jobs your team repeats and give you a Profit Map. For each job it shows how it’s done now, how it could be done, what a fix would cost and when it would pay for itself. You also get a call to go through it."],
  ["Does the Sprint include any software?", "No. The Sprint finds the money and tells you what to fix. If you want us to build a fix, that’s a separate project with its own fixed quote."],
  ["What exactly is guaranteed?", "If the Profit Map can’t show at least $15,000 a year in time you could sell and costs you could cut, you get the full $1,500 back and you keep the Map. We agree the method and full terms before you pay."],
  ["How do you calculate the $15,000?", "We multiply how often a job happens by the time a fix would save. We reduce the total for realistic use and count only hours you could sell or stop paying for. Then we add costs you could cancel and subtract new running costs. We leave out hoped-for sales, and we never count the same saving twice."],
  ["Is that $15,000 in cash?", "No. It’s what we find on paper. We don’t promise you’ll bank it, because that depends on what you fix and how you use the time."],
  ["Is my agency a good fit?", "The Sprint is for US B2B marketing agencies with 2 to 10 people that do demand generation, ABM, lead generation, appointment setting or B2B content. It works best when your team spends at least 11 hours a week on repeat jobs. Below that, $15,000 is hard to find, and we’ll tell you on the free call."],
  ["What if I already know what I want fixed?", "Skip the Sprint and tell us the job on a free call. If we can build it, you’ll get a fixed quote. You’d pay half at the start and half once you’ve accepted it. The $15,000 guarantee belongs to the Sprint, so it doesn’t cover a build on its own."],
  ["Who will I be working with?", "Tomas Jones, who founded Standen. Tomas has been coding since the age of ten, sold a lead generation platform at seventeen and has built software for a demand generation agency in London. The person on your first call also does the work."],
  ["What do you need from my team?", "Someone who can make the decision, someone who does the work, and real finished examples of each job. Redacted samples are fine, and we use read-only access where we can."],
  ["When do the 14 days start?", "When you’ve paid, we have the examples we agreed on and we’ve confirmed kickoff. If something important arrives late, we agree on a new date."],
  ["Do I have to hire Standen afterward?", "No. The Profit Map is yours to use with anyone. If you want us to build something from it and you sign within 30 days of getting your Map, the $1,500 you’ve paid comes off that first build."],
  ["Are the results on this page from Sprints?", "No. They come from software we’ve built, and the Sprint is a newer way to start. That’s one reason the fee is refundable."],
  ["Where are you based?", "London. Standen Ltd is a company registered in England and Wales, and the Sprint is priced in US dollars. We can do the whole Sprint over video calls."],
];

export function profitSprint() {
  const p = {
    path: "/sprint",
    title: "Agency Workflow Sprint for B2B Agencies | Standen",
    description: "A 14-day costed plan for the jobs your agency repeats. We find at least $15,000 a year in time and costs, or refund the full $1,500.",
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
${pill("For B2B marketing agencies", "")}
<h1 class="t-h1 balance" id="hero-title">${headline}</h1>
<p class="t-body-l c-muted lead pretty">In the Agency Workflow Sprint, we look at up to three jobs your team repeats, like client reports, list checks and lead research. Within 14 days you’ll know what each one costs you and which to fix first.</p>
<div class="actions">${call()}</div>
<p class="t-body">P.S. If we can’t find $15,000 a year, you get all $1,500 back. <a class="link" style="text-decoration:underline;text-underline-offset:.2em" href="#calculation">See how we work it out</a></p>
</section>

<section class="wrap" aria-label="Products we’ve built">
<figure class="ss-shots"><div class="ss-shots__in">${img(scrapr.shot, "l", "(max-width: 899px) 55vw, 590px", true)}${img(fx.shot, "r", "(max-width: 899px) 55vw, 590px", true)}${img(shelf.shot, "c", "(max-width: 899px) 80vw, 740px", true)}</div><figcaption class="t-small c-muted">Scrapr, ShelfExact and FX Quant, all built by Standen</figcaption></figure>
</section>

<section class="wrap section stack" id="how-it-works" aria-labelledby="method-title">
${head("method-title", "How it works", "How we find the $15,000.")}
${stepList(steps, art)}
<div class="ss-two" id="offer"><h3 class="t-title balance center" data-reveal>Find the money first. Then decide what to fix.</h3>
<div class="grid-2" data-stagger>
<article class="option" data-reveal>
<div class="option__top"><span class="t-label c-cobalt">Step 1: the Sprint</span><h4 class="t-h2">$1,500</h4><p class="t-body c-muted">Find out what your repeat work costs you.</p></div>
${terms([["You get", "A Profit Map: up to three jobs timed and priced, with a plan to fix each one"], ["Software", "None. This is the plan"], ["It takes", "14 days from kickoff"], ["You pay", "Once, upfront, after a free fit call"], ["Guarantee", "$15,000 a year found on paper, or a full refund"]])}
${call("ink")}
</article>
<article class="option option--ink" id="fixed-quote" data-reveal>
<div class="option__top"><span class="t-label c-on-ink">Step 2: the build, if you want it</span><h4 class="t-h2">Fixed quote</h4><p class="t-body c-muted">Already know which job to fix? Start here.</p></div>
${terms([["You get", "Software that takes the job off your team’s hands"], ["Software", "Yes, built for the way your agency works"], ["Price", "Agreed before any work begins"], ["You pay", "Half at the start and half once you’ve accepted it"], ["Guarantee", "The $15,000 guarantee covers the Sprint only"]])}
${call("light", "Get a quote")}
</article>
</div>
</div>
</section>

<section class="wrap section stack ss-cases" id="results" aria-labelledby="work-title">
${head("work-title", "Case studies", "Repeated, manual work, turned into software.", "Four builds, and the work each one took over.")}
<div class="ss-stack">
${story(scrapr, "Built and sold", "Sales leads found without the manual research.", "Sales teams researched leads themselves, or bought lists that were often out of date.", ["Leads collected, enriched and exported in one place", "Email addresses and phone numbers for decision-makers"])}
${story(oh, "Built in 21 days", "Five ways of booking a podcast guest, replaced by one.", "Hosts and guests pieced each booking together through DMs, email, Calendly links, spreadsheets and forms.", ["Matching, scheduling and requests in one product", "A fixed price, agreed before the build", "Tom’s team has kept building on the code since"], swap(oh))}
${story(fx, "Built in 12 days", "Scattered data, brought into one dashboard.", "Market data, backtesting and signals were scattered, so it was hard to get from raw data to a decision.", ["Live market data feeds into one place", "Backtests run automatically", "Tests and signals side by side in one dashboard"])}
${story(shelf, "Web, iOS and Android", "Five stock jobs, handled in one app.", "Growing businesses held stock in several places, with no single way to keep track of it.", ["Scan, receive, move, track and audit stock in one app", "Works across every location"])}
</div>
<figure class="quote-panel" data-reveal="scale"><blockquote class="t-title balance">${esc(oh.quote.long)}</blockquote><figcaption>${person(oh.quote)}</figcaption></figure>
${bigCall()}
</section>

<section class="wrap section stack" id="calculation" aria-labelledby="calc-title">
${head("calc-title", "What you’ll receive", "Look inside a Profit Map.", "Here’s an example, so you can see how the $15,000 is worked out.")}
<p class="t-h2 statement balance" data-reveal><strong>10 hours a week × 48 weeks × $32 an hour = $15,360 a year.</strong> That’s one person losing two hours a day.</p>
<div class="panel panel--split" data-reveal>
<div class="split__head">${pill("Invented example", "")}<h3 class="t-title">$17,400 a year</h3><p class="t-body-l">For a made-up agency with eight clients.</p><p class="t-small c-muted">This shows how the sum works. It isn’t a client result or a forecast.</p></div>
<div>
${terms(example)}
<p class="t-small c-muted" style="margin-top:20px">Your numbers will be different. If they come to less than $15,000 a year, you get your $1,500 back.</p>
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
