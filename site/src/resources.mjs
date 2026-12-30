// Two pages that came over from the previous site, now in the same design as the rest.
import fs from "fs";
import { SITE } from "./data.mjs";
import { esc, btn, pill, ld } from "./layout.mjs";

const leaks = [
  ["Onboarding still happens in docs and email", "If every new customer needs a custom checklist, repeated access chasing and manual setup notes, the product is leaking value before users reach the first useful moment.", "a focused onboarding workflow with status, required inputs, owner, due date and handover notes."],
  ["Product and revenue data live in separate views", "Activation, retention, subscriptions and CRM context often sit in different tools. Founders end up exporting data instead of making product decisions.", "one product dashboard that shows the handful of KPIs that decide what ships next."],
  ["Support and account work has no owner", "Requests arrive through email, chat, Slack and spreadsheets. The team knows the work exists, but not who owns it or what is blocked.", "a simple admin queue for users, accounts, blockers and next actions."],
  ["Pricing experiments happen outside the product", "Trials, add-ons, discounts and plan rules drift when they live in docs and one-off Stripe changes. That makes sales slower and support messier.", "a pricing workflow that captures plan logic, upgrade paths and the handoff into checkout or billing."],
  ["The team cannot safely extend the product", "When deployment, permissions, data model and handover notes are unclear, every improvement depends on the same person being available.", "a clean owned codebase with deployment access, documentation and one narrow workflow shipped properly."],
];

export function opsAudit() {
  const p = { path: "/audit", title: "SaaS Ops Audit | 5 Workflow Leaks | Standen", description: "Five places SaaS founders lose hours, margin and delivery speed, and what to build first for each one." };
  const body = `<header class="wrap page-head">
${pill("SaaS ops resource", 'data-reveal style="--d:60"')}
<h1 class="t-h1 balance" data-split style="--d:120">The 14 Day SaaS Ops Audit</h1>
<p class="t-body-l c-muted lead pretty" data-reveal style="--d:320">Five places SaaS founders lose hours, margin and delivery speed. Most don’t need to rebuild the whole platform first. They need one owned workflow that removes the slowest manual step.</p>
</header>
<section class="wrap section--96" aria-label="The five leaks">
<div class="rows">
${leaks.map(([t, d, b], i) => `<div class="row row--story" data-reveal><div><span class="t-label c-cobalt" aria-hidden="true">0${i + 1}</span><h2 class="t-h2" style="margin-top:12px">${esc(t)}</h2></div><div><p class="t-body-l c-muted pretty">${esc(d)}</p><p class="t-body" style="margin-top:20px"><strong style="font-weight:600">Build first:</strong> ${esc(b)}</p></div></div>`).join("\n")}
</div>
</section>`;
  return { ...p, core: true, body, schema: [ld.page("WebPage", p), ld.crumbs([["Home", "/"], ["SaaS ops audit", p.path]])] };
}

const css = `<style>
.wl{min-height:min(70vh,640px);display:grid;align-content:center;padding-top:var(--s96)}
.wl-progress{height:4px;background:var(--stone)}.wl-progress__fill{display:block;height:100%;width:20%;border-radius:0 4px 4px 0;background:var(--cobalt);transition:width .5s var(--ease)}
.wl-step[hidden],.wl [hidden]{display:none}.wl-step:focus{outline:none}
.wl-in{display:flex;flex-direction:column;align-items:center;gap:24px;max-width:760px;margin:0 auto;text-align:center}
.wl-row{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:8px}
.wl-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:100%}
.wl-choice{display:flex;align-items:center;gap:14px;padding:18px 20px;border-radius:18px;background:var(--paper);font-weight:500;text-align:left;transition:background-color .2s,box-shadow .2s}
.wl-choice:hover{background:var(--stone)}.wl-choice.is-on{background:var(--cobalt-soft);box-shadow:inset 0 0 0 2px var(--cobalt)}
.wl-choice__n{color:var(--cobalt)}
.wl-field{width:100%;max-width:520px;text-align:left}
.wl-err{margin-top:10px;font-size:14px;color:#c4321f}
.wl-next{width:100%;padding:28px;border-radius:var(--r-m);background:var(--paper);text-align:left}.wl-next ol{display:grid;gap:12px;margin-top:16px;padding-left:20px;list-style:decimal}
.wl-hp{position:absolute;left:-9999px}
@media (max-width:599px){.wl-choices{grid-template-columns:minmax(0,1fr)}.wl-row,.wl-row .btn{width:100%}}
</style>`;

export function waitlist(source) {
  const p = { path: "/waitlist", title: "Free AI Agency Systems Workshops | Standen", description: "Join Standen’s free workshop series for founder-led B2B agencies and learn how to build AI-enabled internal delivery systems." };
  const go = (kind, label, attrs, type = "button") => btn(kind, label, "", `type="${type}" ${attrs}`).replace("<span>", '<span class="btn__text">');
  // The questions, ids and data attributes stay exactly as waitlist.js expects; only the presentation classes change.
  let html = fs.readFileSync(source, "utf8").match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
  html = html
    .replace(/<button type="(button|submit)" class="btn btn--(outline|accent)[^"]*"([^>]*)>([\s\S]*?)<\/button>/g, (m, type, kind, attrs, inner) => go(kind === "outline" ? "secondary" : "primary", inner.match(/btn__text">([^<]*)/)?.[1] || inner.trim(), attrs.trim(), type))
    .replace(/<a href="\/work\.html"[^>]*>[\s\S]*?<\/a>/, btn("secondary", "Explore our work", "/work"))
    .replace(/<a href="https:\/\/calendly[^"]*"[^>]*>[\s\S]*?<\/a>/, btn("primary", "Book a call", SITE.calendar))
    .replace(/<p class="hero-badge">[\s\S]*?<\/span>\s*([^<]*)<\/p>/g, (m, t) => pill(t.trim().replace("'", "’"), ""))
    .replace(/class="wl-step hero( is-on)?"/g, 'class="wl-step$1"')
    .replace(/class="wrap wl-step__center"/g, 'class="wrap"').replace(/class="hero-content"/g, 'class="wl-in"')
    .replace(/<h1 /g, '<h1 class="t-h1 balance" ').replace(/<h2 /g, '<h2 class="t-title balance" ')
    .replace(/class="hero-lead"/g, 'class="t-body-l c-muted pretty"').replace(/class="wl-fine"/g, 'class="t-small c-muted"')
    .replace(/class="module-tag[^"]*"/g, 'class="t-label c-cobalt"').replace(/class="wl-field"/g, 'class="wl-field field"')
    .replace(/>You're in, /, ">You’re in, ");
  return { ...p, core: true, cta: false, head: css, body: `${html}\n<script src="/waitlist.js" defer></script>`, schema: [ld.page("WebPage", p)] };
}
