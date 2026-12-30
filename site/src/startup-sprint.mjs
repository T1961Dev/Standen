// Startup Backlog Audit (at /startup-sprint): the startup version of the agency Sprint page (profit-sprint.mjs),
// composed from the same shared layout, components and motion.
import { SITE, CASES } from "./data.mjs";
import { esc, btn, pill, img, avatar, heading, faqAccordion, ld, MARK } from "./layout.mjs";

const booking = SITE.calendar + "?utm_source=standen&utm_medium=website&utm_campaign=startup_sprint";
// Every button goes straight to the calendar, so booking takes one tap from anywhere on the page.
const call = (type = "primary", label = "Book a free call") => btn(type, label, booking);
const head = (id, label, title, lead) => heading({ pill: label, title, lead }).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="' + id + '"');
const terms = (rows) => `<dl class="terms">${rows.map(([k, v]) => `<div><dt class="t-small">${esc(k)}</dt><dd class="t-body">${esc(v)}</dd></div>`).join("")}</dl>`;
const num = (i) => String(i + 1).padStart(2, "0");
const person = (q) => `<div class="person">${avatar(q.img, q.name, "48")}<div><span class="t-label">${esc(q.name)}</span><span class="t-small c-on-ink">${esc(q.role)}</span></div></div>`;


// Results from the case studies, the client's own account and Tomas's record. None of these are Sprint results.
const results = [
  ["21", "days", "OhMyPod, a podcast platform, built and launched"],
  ["~500", "sign-ups", "for OhMyPod’s beta"],
  ["12", "days", "FX Quant, a full research platform for forex trading"],
  ["1", "exit", "Scrapr, built and sold by our founder at seventeen"],
];

// What they get, kept apart from how the work runs.
const gets = [
  ["The audit", "For each feature: who needs it, how it would fit your product, and whether to build it, wait or drop it."],
  ["The costed plan", "What each one takes to build and to run, written so any good developer can pick it up."],
  ["One of them working", "A small version of the best one, ready for your team to try on the final call."],
];

// The audit leads, the client results support it.
const headline = `We’ll audit your backlog, price up to 3 stuck features and get the best one working in 14 days, <span class="c-muted">so you go from “it’s on the roadmap” to</span> <span class="u nb">“here, try it.”</span>`;

// The step pictures. The markup is a finished frame, so it reads without JavaScript or motion; the script below loops them with varied examples.
const chip = (t, on = false) => `<b class="chip${on ? " on" : ""}">${esc(t)}</b>`;
const art = {
  audit: `<ul class="win rows">${[["Bulk import", "Build first", 1], ["Usage reports", "Price it"], ["Dark mode"], ["Approval flow", "Price it"], ["Team roles"]].map(([n, c, on]) => `<li class="${c ? "hit" : ""}${on ? " pick" : ""}"><span class="n">${n}</span>${chip(c || "", on)}</li>`).join("")}</ul>`,
  build: `<div class="win app"><div class="app__top"><span class="n">Bulk import</span>${chip("Working", true)}</div><div class="app__body"><div class="bk line"></div><div class="bk line s"></div><span class="bk go">Import file</span><div class="bk bar"><i style="width:100%"></i></div><p class="bk msg">240 customers imported</p></div><svg class="cur" viewBox="0 0 24 24" width="26" height="26"><path d="M4 2l15 11.5-6.6 1.1L9 21z" fill="#1f1f1f" stroke="#fff" stroke-width="1.6"/></svg></div>`,
  cost: `<ul class="win rows cost">${[["Bulk import", "$7,500", "$40", "Build first", 1], ["Usage reports", "$9,000", "$60", "Build next"], ["Approval flow", "$12,000", "$90", "Drop it"]].map(([n, b, m, c, on]) => `<li class="hit"><span class="n">${n}</span><span class="p"><strong>${b}</strong><small>${m} a month</small></span>${chip(c, on)}</li>`).join("")}</ul>`,
  decide: `<div class="opts">${[["Finish it with us", "Fixed quote agreed"], ["Take the plans to your team", "Plans handed over"], ["Nothing’s worth building", "$1,500 refunded"]].map(([n, d], i) => `<div class="win opt${i ? "" : " on"}"><span class="tick"></span><span class="n">${n}</span><span class="done">${d}</span></div>`).join("")}</div>`,
};
const steps = [
  {
    t: "We audit what’s stuck", d: "You bring up to three features that keep slipping. We look at who needs them and how they’d fit your product, then choose one to get working first.",
    label: "Your backlog", art: "audit",
    notes: [["Three at most", "A short list means each one gets a proper answer."], ["One goes first", "We pick the feature your customers or your team would use soonest."]],
  },
  {
    t: "We get the best one working", d: "We build alongside your team while your engineers stay on the roadmap. We need one person who knows the product, for a few hours.",
    label: "Working version", art: "build",
    notes: [["You can use it", "It’s software your team can click through, so you’re judging the real thing."], ["Your live product is safe", "Nothing touches it until you’ve reviewed the work."]],
  },
  {
    t: "You see what each one costs", d: "Every feature on your list gets a plan and a price, so you can decide with real numbers in front of you.",
    label: "Your costed plan", art: "cost",
    notes: [["Build and running costs", "You see what it takes to finish each feature and to keep it running."], ["A straight answer", "If something isn’t worth building, the plan says so."]],
  },
  {
    t: "You decide on the final call", d: "Try the working version, look at the prices and choose what happens next.",
    label: "Your three options", art: "decide",
    notes: [["No pressure to carry on", "Your team can build from the plans without us."], ["The refund is your call", "You tell us on the final call, and we send the money back."]],
  },
];

const faqs = [
  ["What will I have after two weeks?", "An audit of up to three features, with a costed plan for each and a small working version of the best one that your team can try. It shows you whether the idea is worth finishing. It isn’t a finished feature for all your customers."],
  ["What exactly is guaranteed?", "If nothing turns out to be worth building, you get the full $1,500 back. You decide that, and you tell us on the final call. You’d keep the plans, and the working version would stay with us. We agree the full terms before you pay."],
  ["How do you decide what’s worth building?", "We look at who’s asking for it, what it would change for them, and what it costs to build and run. You see the reasoning for each feature, and the decision is yours."],
  ["What do you need from us?", "Up to three features you want looked at, the access you’re happy to give, and one person who knows the product for a few hours."],
  ["We already have developers. Does this still work?", "Yes. We can work in your stack, follow how your team already does things and hand over at the end. Your team can also take the plans and build from them."],
  ["What does it cost to finish a feature?", "Builds start at $7,500, and you get a fixed quote before any work begins. If you sign within 30 days of the final call, the $1,500 you’ve paid comes off that first build."],
  ["When do the 14 days start?", "When you’ve paid, we have the access and examples we agreed on, and we’ve had the kickoff. If something important arrives late, we agree on a new date."],
  ["Who owns the code?", "You do, once the audit is paid for and unless you’ve taken the refund. That’s subject to the terms we agree and any third-party licenses."],
  ["Are the results on this page from audits?", "No. They come from full products we’ve built, and the audit is a newer, smaller way to start. That’s one reason the fee is refundable."],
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
.ss-shot{max-width:1040px;margin:0 auto}
.ss-shot__box{aspect-ratio:16/9;overflow:hidden;border-radius:var(--r-m);border:8px solid var(--white);box-shadow:0 0 0 1px var(--line),0 30px 70px -30px rgba(31,31,31,.28);background:var(--white)}
.ss-shot img{width:100%;height:100%;object-fit:cover;object-position:left top;border-radius:20px}
.ss-shot figcaption{margin-top:18px;text-align:center}
.ss-results{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0}
.ss-results>div{display:flex;flex-direction:column;gap:14px;padding:4px clamp(12px,1.8vw,28px)}
.ss-results>div:first-child{padding-left:0}.ss-results>div+div{border-left:1px solid var(--line)}
.ss-results dt{display:flex;align-items:baseline;gap:8px;white-space:nowrap;font-weight:700;letter-spacing:-.04em;line-height:1;font-size:clamp(36px,4.4vw,64px)}
.ss-results dt span{font-size:clamp(16px,1.6vw,22px);font-weight:600;letter-spacing:-.015em}
.ss-results dd{margin:0;max-width:240px}
.ss-gets .card{gap:var(--s56);min-height:0;justify-content:space-between}
.ss-steps{width:100%;max-width:1040px;display:flex;flex-direction:column;gap:var(--s72)}
.ss-steps>li{position:relative;display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 28px}
.ss-steps>li:not(:last-child)::after{content:"";position:absolute;left:31.5px;top:80px;bottom:calc(-1*var(--s72) + 16px);width:1px;background:var(--line)}
.ss-n{display:grid;place-items:center;width:64px;height:32px;border-radius:0 16px 16px 0;background:var(--cobalt);color:var(--white);margin-top:4px}
.ss-steps h3{margin-bottom:10px}
.ss-art{margin-top:28px;border-radius:var(--r-m);background:var(--paper);overflow:hidden}
.ss-art__bar{display:flex;justify-content:space-between;gap:16px;padding:18px 28px;border-bottom:1px solid var(--line)}
.ss-art__in{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:36px;padding:28px;align-items:center}
.ss-art__bar{align-items:center}
.ss-play{display:inline-flex;align-items:center;gap:8px;font-size:14px;line-height:1;color:var(--muted);padding:8px 0}
.ss-play::before{content:"";width:9px;height:11px;border:solid currentColor;border-width:0 3px}
.ss-play.is-off::before{border-width:5.5px 0 5.5px 9px;border-color:transparent transparent transparent currentColor;width:0;height:0}
html:not(.js) .ss-play{display:none}
.scene{position:relative;min-height:318px;display:grid;align-content:center;font-size:16px;line-height:1.3}
.win{background:var(--white);border-radius:18px;box-shadow:0 0 0 1px var(--line),0 18px 40px -26px rgba(31,31,31,.3);overflow:hidden}
.rows li{position:relative;display:flex;align-items:center;justify-content:space-between;gap:14px;height:60px;padding:0 20px;color:var(--muted);transition:color .4s,background-color .4s}
.rows li+li{border-top:1px solid var(--line)}
.rows li::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,var(--cobalt-soft) 70%,transparent);transform:translateX(-101%)}
.rows li.scan::before{transform:translateX(101%);transition:transform .8s var(--ease-io)}
.rows li>*{position:relative}.rows .hit .n{color:var(--ink);font-weight:500}.rows .pick{background:var(--cobalt-soft)}
.chip{flex:none;font-size:14px;font-weight:500;line-height:1;padding:8px 11px;border-radius:14px;background:var(--paper);color:var(--ink);transition:opacity .35s,transform .45s var(--ease)}
.chip.on{background:var(--cobalt);color:var(--white)}
.chip:empty,.chip.off{opacity:0;transform:scale(.7)}
.cost li{height:84px}.cost .n{flex:1}.cost .p{text-align:right;font-variant-numeric:tabular-nums;transition:opacity .4s}.cost .p.off{opacity:0}.cost strong{display:block;color:var(--ink);font-weight:600}.cost small{font-size:13px}
.cost .chip{min-width:88px;text-align:center}
.app{position:relative;height:300px}.app__top{display:flex;justify-content:space-between;align-items:center;height:58px;padding:0 20px;border-bottom:1px solid var(--line);font-weight:500}
.app__body{position:relative;padding:22px 20px;display:flex;flex-direction:column;align-items:flex-start;gap:14px}
.bk{transition:opacity .5s,transform .6s var(--ease)}.bk.off{opacity:0;transform:translateY(12px)}
.line{height:12px;width:62%;border-radius:0 6px 6px 0;background:var(--stone)}.line.s{width:40%}
.go{background:var(--cobalt);color:var(--white);border-radius:20px;padding:11px 18px;font-weight:500;font-size:15px;line-height:1.1;transition:opacity .5s,transform .3s var(--ease)}.go.down{transform:scale(.93)}
.bar{width:100%;height:12px;border-radius:0 6px 6px 0;background:var(--stone);overflow:hidden}.bar i{display:block;height:100%;width:0;background:var(--cobalt);border-radius:inherit;transition:width 1.3s var(--ease-io)}
.cols{display:flex;align-items:flex-end;gap:8px;width:100%;height:74px}.cols i{flex:1;height:4px;background:var(--ink);border-radius:5px 5px 0 0;transition:height .8s var(--ease)}.cols i:last-child{background:var(--cobalt)}
.reqs{width:100%;display:grid;gap:8px}.reqs span{display:flex;justify-content:space-between;padding:10px 14px;border-radius:12px;background:var(--paper);font-size:15px}.reqs em{font-style:normal;color:var(--muted);transition:color .3s}.reqs .ok em{color:var(--cobalt);font-weight:600}
.msg{font-weight:500}.cur{position:absolute;left:72%;top:78%;transition:left .9s var(--ease-io),top .9s var(--ease-io)}
.opts{display:grid;gap:12px}.opt{display:flex;align-items:center;gap:14px;height:78px;padding:0 20px;transition:box-shadow .3s,background-color .3s}
.opt .n{flex:1;font-weight:500}.opt .done{font-size:14px;color:var(--cobalt);font-weight:600;opacity:0;transform:translateX(10px);transition:opacity .4s,transform .5s var(--ease);text-align:right}
.tick{width:22px;height:11px;border-radius:0 6px 6px 0;background:var(--stone);transition:background-color .3s,width .4s var(--ease)}
.opt.hov{box-shadow:0 0 0 2px var(--cobalt)}.opt.on{box-shadow:0 0 0 2px var(--cobalt);background:var(--white)}.opt.on .tick{background:var(--cobalt);width:32px}.opt.on .done{opacity:1;transform:none}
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
.ss-shot__box{aspect-ratio:4/3;border-width:5px}
.ss-results{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 0}.ss-results>div{padding:0 0 0 18px;gap:10px}.ss-results dt{font-size:34px;gap:6px}.ss-results dt span{font-size:15px}.ss-results>div:nth-child(odd){padding:0 12px 0 0;border-left:0}
.ss-steps>li{grid-template-columns:minmax(0,1fr);gap:16px}.ss-steps>li::after{display:none}
.ss-n{width:52px;height:26px;margin:0}
.ss-art{margin-top:20px}.ss-art__bar{padding:14px 18px}.ss-art__in{grid-template-columns:minmax(0,1fr);gap:24px;padding:18px}
.scene{min-height:0}.rows li{padding:0 14px;height:56px;font-size:15px}.cost li{height:80px;gap:10px}.cost .chip{min-width:0}.cost small{font-size:12px}.opt{padding:0 14px;gap:10px;font-size:15px}.opt .done{max-width:88px}
}
@media (prefers-reduced-motion:reduce){.ss-play{display:none}}
</style>`;

// Loops the four step pictures with varied examples. Runs only while a picture is on screen, can be paused, and stays still for reduced motion.
const motion = `<script>(function(){
if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
var pool=["Bulk import","Usage reports","Approval flow","Team roles","Dark mode","Saved filters","CSV export","Billing alerts","Audit log","Shared links","Custom fields","Slack updates"];
var rnd=function(n){return Math.floor(Math.random()*n)},mix=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a};
var $=function(e,q){return [].slice.call(e.querySelectorAll(q))},usd=function(n){return "$"+n.toLocaleString("en-US")};
var scenes={
audit:async function(e,w){var li=$(e,"li"),names=mix(pool);
li.forEach(function(l){l.className="";$(l,".chip")[0].className="chip off"});await w(420);
li.forEach(function(l,i){$(l,".n")[0].textContent=names[i]});await w(500);
var three=mix([0,1,2,3,4]).slice(0,3);
for(var i of three){li[i].classList.add("scan");await w(480);li[i].classList.add("hit");var c=$(li[i],".chip")[0];c.textContent="Price it";c.classList.remove("off");await w(560)}
var p=li[three[rnd(3)]],k=$(p,".chip")[0];await w(400);k.classList.add("off");await w(280);k.textContent="Build first";k.className="chip on";p.classList.add("pick");await w(2600+rnd(900))},
build:async function(e,w){var kinds=[["Bulk import","Import file",'<div class="bk bar off"><i></i></div>',function(b){$(b,".bar i")[0].style.width="100%"},(120+rnd(60)*10)+" customers imported"],
["Usage reports","Show usage",'<div class="bk cols off">'+Array(9).join("<i></i>")+"</div>",function(b){$(b,".cols i").forEach(function(x,i){x.style.height=(18+rnd(40)+i*2)+"px"})},"Report ready to share"],
["Approval flow","Approve both",'<div class="bk reqs off"><span>New supplier<em>Waiting</em></span><span>Refund request<em>Waiting</em></span></div>',function(b){$(b,".reqs span").forEach(function(x,i){setTimeout(function(){x.className="ok";x.lastChild.textContent="Approved"},i*420)})},"Both approved in one click"]];
var last=+e.dataset.k||0,n=(last+1+rnd(2))%3,k=kinds[n];e.dataset.k=n;
var top=$(e,".app__top")[0],b=$(e,".app__body")[0],cur=$(e,".cur")[0],ch=$(top,".chip")[0];
$(b,".bk").forEach(function(x){x.classList.add("off")});ch.classList.add("off");cur.style.left="78%";cur.style.top="84%";await w(500);
$(top,".n")[0].textContent=k[0];ch.textContent="Building";ch.className="chip";
b.innerHTML='<div class="bk line off"></div>'+(n?"":'<div class="bk line s off"></div>')+'<span class="bk go off">'+k[1]+"</span>"+k[2]+'<p class="bk msg off">'+k[4]+"</p>";await w(300);
var parts=$(b,".bk");for(var i=0;i<parts.length-1;i++){parts[i].classList.remove("off");await w(380)}
var g=$(b,".go")[0],a=$(e,".app")[0].getBoundingClientRect(),r=g.getBoundingClientRect();
cur.style.left=(r.left-a.left+r.width*.7)+"px";cur.style.top=(r.top-a.top+r.height*.5)+"px";await w(1050);
g.classList.add("down");await w(170);g.classList.remove("down");k[3](b);await w(1350);
parts[parts.length-1].classList.remove("off");ch.textContent="Working";ch.classList.add("on");await w(2500+rnd(900))},
cost:async function(e,w){var li=$(e,"li"),names=mix(pool),price=mix([7500,8000,9000,10500,12000]),run=mix([20,40,60,90]),v=mix(["Build first","Build next","Drop it"]);
li.forEach(function(l){l.className="";$(l,".chip")[0].className="chip off";$(l,".p")[0].classList.add("off")});await w(420);
li.forEach(function(l,i){$(l,".n")[0].textContent=names[i];$(l,"small")[0].textContent=usd(run[i])+" a month"});await w(300);
for(var i=0;i<3;i++){li[i].className="hit scan";$(li[i],".p")[0].classList.remove("off");var s=$(li[i],"strong")[0];for(var t=1;t<=14;t++){s.textContent=usd(t<14?Math.round(price[i]*t/14/50)*50:price[i]);await w(38)}await w(260)}
for(i=0;i<3;i++){var c=$(li[i],".chip")[0];c.textContent=v[i];c.className="chip"+(v[i]=="Build first"?" on":"");await w(420)}await w(2600+rnd(900))},
decide:async function(e,w){var o=$(e,".opt"),last=o.findIndex(function(x){return x.classList.contains("on")});o.forEach(function(x){x.classList.remove("on","hov")});await w(600);
var end=(last+1+rnd(2))%3,hops=3+rnd(3),at=rnd(3);for(var i=0;i<hops;i++){o.forEach(function(x){x.classList.remove("hov")});at=i==hops-1?end:(at+1+rnd(2))%3;o[at].classList.add("hov");await w(420+rnd(260))}
o[end].classList.remove("hov");o[end].classList.add("on");await w(2700+rnd(900))}};
$(document,".scene").forEach(function(e){var on=false,paused=false,busy=false,btn=e.closest(".ss-art").querySelector(".ss-play");
var w=async function(ms){await new Promise(function(r){setTimeout(r,ms)});while(!on||paused)await new Promise(function(r){setTimeout(r,200)})};
var go=async function(){if(busy)return;busy=true;await w(500+rnd(900));for(;;)await scenes[e.dataset.scene](e,w)};
new IntersectionObserver(function(x){on=x[x.length-1].isIntersecting;if(on)go()},{threshold:.35}).observe(e);
btn.addEventListener("click",function(){paused=!paused;btn.classList.toggle("is-off",paused);btn.lastChild.textContent=paused?"Play":"Pause";btn.setAttribute("aria-label",(paused?"Play":"Pause")+" animation")})})
})()</script>`;

export function startupSprint() {
  const p = {
    path: "/startup-sprint",
    title: "Startup Backlog Audit | Standen",
    description: "A two-week audit of your backlog: up to three stuck features priced, and the best one working in 14 days. $1,500, refunded if nothing is worth building.",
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
<p class="t-small c-muted">OhMyPod launched in 21 days. FX Quant built in 12. Scrapr built and sold.</p>
${pill("For startup founders", "")}
<h1 class="t-title" id="hero-title">${headline}</h1>
<p class="t-body-l c-muted lead pretty">A two-week audit alongside your team. You’ll know what’s worth building, what it costs and what to drop, and you’ll have the best feature to try. <strong style="color:var(--ink);font-weight:600">$1,500, fixed.</strong></p>
<div class="actions">${call()}</div>
<p class="t-body">P.S. If nothing turns out to be worth building, you get your money back.</p>
</section>

<section class="wrap" aria-label="A product we’ve built">
<figure class="ss-shot" data-reveal><div class="ss-shot__box">${img(fx.shot, "", "(max-width: 1100px) 125vw, 1040px", true)}</div><figcaption class="t-small c-muted">FX Quant, a forex research platform we built for a client in 12 days</figcaption></figure>
</section>

<section class="wrap section--96" aria-label="Results">
<dl class="ss-results" data-stagger>${results.map(([n, unit, d]) => `<div data-reveal><dt>${esc(n)}<span>${esc(unit)}</span></dt><dd class="t-body c-muted">${esc(d)}</dd></div>`).join("")}</dl>
</section>

<section class="wrap section stack" id="what-you-get" aria-labelledby="gets-title">
${head("gets-title", "What you get", "Know what to build, with the best one already working.")}
<div class="grid-3 ss-gets" data-stagger>${gets.map(([t, d]) => `<article class="card card--step card--step-s" data-reveal><span class="mark">${MARK}</span><div><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></article>`).join("")}</div>
${bigCall("$1,500, fixed. If nothing turns out to be worth building, you get your money back.")}
</section>

<section class="wrap section stack" id="how-it-works" aria-labelledby="method-title">
${head("method-title", "How it works", "How the two‑week audit works.")}
<ol class="ss-steps">${steps.map((s, i) => `<li><span class="ss-n t-label" aria-hidden="true">${num(i)}</span><div><h3 class="t-h2">${esc(s.t)}</h3><p class="t-body-l c-muted pretty">${esc(s.d)}</p>
<div class="ss-art" data-reveal><div class="ss-art__bar"><span class="t-label">${esc(s.label)} <span class="c-muted">(example)</span></span><button class="ss-play" type="button" aria-label="Pause animation"><span>Pause</span></button></div><div class="ss-art__in"><div class="scene" data-scene="${s.art}" role="img" aria-label="Example: ${esc(s.label.toLowerCase())}">${art[s.art]}</div><ul class="ss-notes">${s.notes.map(([a, b]) => `<li><span class="bullet"></span><p class="t-body c-muted"><strong class="c-ink" style="color:var(--ink)">${esc(a)}</strong>${esc(b)}</p></li>`).join("")}</ul></div></div></div></li>`).join("")}</ol>
${bigCall()}
</section>

<section class="wrap section stack ss-cases" id="results" aria-labelledby="work-title">
${head("work-title", "Case studies", "Shipped, launched and sold.", "Four products we’ve built, and what happened next.")}
<div class="work-grid">
${result(oh, "Launched in 21 days. About 500 beta sign-ups.", "A founder with a clear idea and no product to show for it.", ["Built and launched in 21 days", "About 500 people signed up for the beta", "The founder owns the code, database and hosting"])}
${result(fx, "A full research platform in 12 days.", "Market data, backtesting and signals scattered across different places.", ["Everything in one platform", "Automated backtesting", "Delivered in 12 days"])}
${result(shelf, "One product on web, iOS and Android.", "Stock in several locations, with no single place to keep track of it.", ["Three platforms, one inventory system", "Scan, receive, move and audit stock in one place"])}
${result(scrapr, "Built from scratch, then sold.", "Slow manual research to find leads, check them and export them.", ["Collecting, enriching and exporting leads in one product", "Sold by Tomas at seventeen"])}
</div>
${bigCall("These were full product builds. The audit is a smaller way to start.")}
</section>

<section class="wrap section stack" aria-labelledby="offer-title">
${head("offer-title", "The offer", "Worth building, or your money back.")}
<div class="grid-2" data-stagger>
<article class="option option--ink" data-reveal>
<div class="option__top"><span class="t-label c-on-ink">The Startup Backlog Audit</span><h3 class="t-title">$1,500</h3><p class="t-body c-muted">If nothing turns out to be worth building, you get all of it back.</p></div>
${terms([["You get", "An audit of up to three features, a costed plan for each and the best one working"], ["It takes", "Two weeks, alongside your team"], ["You keep", "The plans, either way"]])}
${call("light")}
</article>
<article class="option" id="fixed-quote" data-reveal>
<div class="option__top"><span class="t-label c-cobalt">Already know what you want?</span><h3 class="t-title">From $7,500</h3><p class="t-body c-muted">If one feature clearly needs building, skip the audit and get a quote.</p></div>
${terms([["You get", "The finished feature, for a fixed price agreed first"], ["You pay", "Half at the start and half once you’ve accepted it"], ["Worth knowing", "The refund belongs to the audit, so it doesn’t cover a build"]])}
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
<p class="t-body-l lead pretty" data-reveal style="--d:150">Bring it to a free 30-minute call. We’ll tell you whether it fits the audit, and if it doesn’t, we’ll say so.</p>
<div class="actions" data-reveal style="--d:250">${call()}</div>
<p class="cta__email t-small" data-reveal style="--d:330"><span>P.S. If nothing turns out to be worth building, you get your money back.</span></p>
</div>
</div>
</section>
${keepTags}${motion}`;
  return { ...p, body, schema: [{ ...ld.page("WebPage", p), inLanguage: "en-US" }, ld.faq(faqs)] };
}
