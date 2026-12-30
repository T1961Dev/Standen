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


// What they get, kept apart from how the work runs.
const gets = [
  ["The audit", "For each feature: who needs it, how it would fit your product, and whether to build it, wait or drop it."],
  ["The costed plan", "What each one takes to build and to run, written so any good developer can pick it up."],
  ["One of them working", "A small version of the best one, ready for your team to try on the final call."],
];

// The audit leads, the client results support it.
const headline = `We’ll audit your backlog, price up to 3 stuck features and get the best one working in 14 days, <span class="c-muted">so you go from “it’s on the roadmap” to</span> <span class="u nb">“here, try it.”</span>`;

// The step pictures. The markup is a complete frame, so it reads without JavaScript or motion; the script below keeps every one moving.
const chip = (t, on = false) => `<b class="chip${on ? " on" : ""}">${esc(t)}</b>`;
const wires = ["M0 50 C55 50 45 16 100 16", "M0 50 L100 50", "M0 50 C55 50 45 84 100 84"];
const art = {
  audit: `<div class="win belt"><ul>${[["Dark mode", "Drop it"], ["Usage reports", "Price it"], ["Bulk import", "Build first"], ["Approval flow", ""], ["Team roles", ""], ["Saved filters", ""], ["CSV export", ""]].map(([n, c], i) => `<li style="transform:translateY(${i * 60 - 30}px)"><span class="n">${n}</span>${chip(c, c === "Build first")}</li>`).join("")}</ul><span class="lens"></span></div>`,
  build: `<div class="win made"><div class="code"><div class="code__in">${[48, 72, 56, 66, 40, 60, 82, 44, 70, 90, 52, 76, 38, 64, 84].map((w, i) => `<i style="width:${w}%;margin-left:${[0, 8, 16, 16, 8, 16, 24, 8, 0, 8][i % 10]}%"${i % 3 === 1 ? ' class="b"' : ""}></i>`).join("")}</div></div><div class="ui"><p class="n">Usage reports</p><div class="tabs">${["Day", "Week", "Month"].map((t, i) => `<span${i === 1 ? ' class="on"' : ""}>${t}</span>`).join("")}</div><div class="cols">${[45, 62, 38, 74, 56, 88, 70, 96].map((h) => `<i style="transform:scaleY(${h / 100})"></i>`).join("")}</div></div><svg class="cur" viewBox="0 0 24 24" width="24" height="24"><path d="M4 2l15 11.5-6.6 1.1L9 21z" fill="#1f1f1f" stroke="#fff" stroke-width="1.6"/></svg></div>`,
  cost: `<div class="deck">${[["Bulk import", [1500, 3500, 1500, 1000], "$7,500", "Build first"], ["Usage reports", [2000, 4000, 1800, 1200], "$9,000", "Build next"]].map(([n, v, total, c], k) => `<div class="win plan" style="transform:translateX(${k * 108}%)"><div class="plan__top"><span class="n">${n}</span>${chip(c, !k)}</div>${["Design", "Build", "Testing", "Launch"].map((t, i) => `<div class="item"><span>${t}</span><span class="track"><i style="transform:scaleX(${v[i] / 5400})"></i></span><span class="amt">$${v[i].toLocaleString("en-US")}</span></div>`).join("")}<div class="sum"><span>Total to build</span><strong>${total}</strong></div></div>`).join("")}</div>`,
  decide: `<div class="fork"><span class="hub">Final call</span><div class="wires"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${wires.map((d) => `<path d="${d}"/>`).join("")}</svg></div><div class="ends">${[["Finish it with us", "Fixed quote agreed"], ["Use your own team", "Plans handed over"], ["Not worth building", "$1,500 refunded"]].map(([n, d], i) => `<div class="win end${i ? "" : " on"}"><span class="n">${n}</span><small>${d}</small></div>`).join("")}</div></div>`,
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
.ss-shots{max-width:1180px;margin:0 auto}
.ss-shots__in{position:relative;display:grid;align-items:center;justify-items:center}
.ss-shots img{grid-area:1/1;display:block;height:auto;border-radius:clamp(8px,1.2vw,16px);box-shadow:0 0 0 1px var(--line)}
.ss-shots .c{position:relative;width:64%;z-index:1;box-shadow:0 0 0 1px var(--line),0 24px 60px -24px rgba(31,31,31,.35)}
.ss-shots .l{width:50%;justify-self:start}.ss-shots .r{width:50%;justify-self:end}
.ss-shots figcaption{margin-top:22px;text-align:center}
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
.scene{position:relative;font-size:16px;line-height:1.3}
.win{background:var(--white);border-radius:18px;box-shadow:0 0 0 1px var(--line),0 18px 40px -26px rgba(31,31,31,.3);overflow:hidden}
.scene .n{font-weight:500}
.chip{flex:none;font-size:14px;font-weight:500;line-height:1;padding:8px 11px;border-radius:14px;background:var(--paper);color:var(--ink);transition:transform .35s var(--ease)}
.chip.on{background:var(--cobalt);color:var(--white)}.chip:empty{transform:scale(0);transition:none}
.belt{position:relative;height:330px}
.belt li{position:absolute;inset:0 0 auto;height:60px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 24px;border-bottom:1px solid var(--line);will-change:transform}
.lens{position:absolute;left:8px;right:8px;top:135px;height:60px;border-radius:14px;box-shadow:inset 0 0 0 2px var(--cobalt);overflow:hidden}
.lens::before{content:"";position:absolute;inset:0;width:45%;background:linear-gradient(90deg,transparent,rgba(47,75,255,.2));animation:ss-sweep 1.5s linear infinite}
@keyframes ss-sweep{from{transform:translateX(-100%)}to{transform:translateX(225%)}}
.made{position:relative;height:330px;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1fr)}
.code{background:var(--ink);overflow:hidden;position:relative}
.code__in{position:absolute;inset:auto 18px 18px;display:grid;gap:14px}
.code i{display:block;height:9px;border-radius:0 5px 5px 0;background:#6b6b69;max-width:76%}.code i.b{background:var(--white)}
.code i.type{background:var(--cobalt);box-shadow:5px 0 0 -1px var(--white)}
.ui{display:flex;flex-direction:column;gap:16px;padding:22px 20px;min-width:0}
.tabs{display:flex;gap:4px;padding:4px;border-radius:18px;background:var(--paper);font-size:14px;line-height:1}
.tabs span{flex:1;text-align:center;padding:9px 4px;border-radius:14px;transition:background-color .2s,color .2s}.tabs .on{background:var(--cobalt);color:var(--white)}
.cols{flex:1;display:flex;align-items:stretch;gap:7px}.cols i{flex:1;background:var(--ink);border-radius:5px 5px 0 0;transform-origin:50% 100%}.cols i:last-child{background:var(--cobalt)}
.cur{position:absolute;left:0;top:0;transform:translate(300px,230px)}
.deck{position:relative;height:330px;overflow:hidden;margin:-8px;padding:8px;border-radius:24px}
.plan{position:absolute;inset:8px;display:flex;flex-direction:column;padding:0 22px;will-change:transform}
.plan__top{display:flex;align-items:center;justify-content:space-between;height:66px;border-bottom:1px solid var(--line)}
.item{flex:1;display:grid;grid-template-columns:62px minmax(0,1fr) 58px;gap:14px;align-items:center;font-size:15px}
.track{position:relative;height:12px;border-radius:0 6px 6px 0;background:var(--stone);overflow:hidden}.track i{display:block;height:100%;background:var(--ink);transform-origin:0 50%;border-radius:0 6px 6px 0}
.track::after{content:"";position:absolute;inset:0;width:40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);animation:ss-sweep 1.3s linear infinite}
.amt,.sum strong{text-align:right;font-variant-numeric:tabular-nums}
.sum{display:flex;align-items:center;justify-content:space-between;height:66px;border-top:1px solid var(--line)}.sum strong{font-size:26px;font-weight:700;letter-spacing:-.03em}
.fork{height:330px;display:grid;grid-template-columns:auto minmax(50px,1fr) minmax(0,210px);align-items:stretch}
.hub{align-self:center;background:var(--ink);color:var(--white);font-weight:500;font-size:15px;line-height:1.15;padding:16px 18px;border-radius:0 28px 28px 0;position:relative;z-index:1}
.wires{position:relative}.wires svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.wires path{fill:none;stroke:#bdbbb3;stroke-width:2;vector-effect:non-scaling-stroke;stroke-dasharray:5 7;animation:ss-flow .7s linear infinite}
@keyframes ss-flow{to{stroke-dashoffset:-12}}
.dot{position:absolute;width:24px;height:12px;margin:-6px 0 0 -12px;border-radius:0 6px 6px 0;background:var(--cobalt)}
.ends{display:grid;gap:12px;position:relative;z-index:1}.end{display:flex;flex-direction:column;justify-content:center;gap:4px;padding:0 18px;transition:box-shadow .25s,background-color .25s}
.end small{font-size:14px;color:var(--muted);transition:color .25s}.end.on{background:var(--cobalt-soft);box-shadow:0 0 0 2px var(--cobalt)}.end.on small{color:var(--ink)}
.is-off .lens::before,.is-off .track::after,.is-off path{animation-play-state:paused}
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
.ss-shots .c{width:76%}.ss-shots .l,.ss-shots .r{width:54%}
.ss-steps>li{grid-template-columns:minmax(0,1fr);gap:16px}.ss-steps>li::after{display:none}
.ss-n{width:52px;height:26px;margin:0}
.ss-art{margin-top:20px}.ss-art__bar{padding:14px 18px}.ss-art__in{grid-template-columns:minmax(0,1fr);gap:24px;padding:18px}
.belt li{padding:0 20px}.code__in{inset:auto 12px 14px}.made{grid-template-columns:minmax(0,.55fr) minmax(0,1fr)}.ui{padding:18px 14px}.plan{padding:0 16px}.item{grid-template-columns:54px minmax(0,1fr) 52px;gap:10px;font-size:14px}.fork{grid-template-columns:auto minmax(36px,1fr) minmax(0,166px)}.hub{padding:14px 12px;width:66px;font-size:14px}.end{padding:0 14px;font-size:15px}.end small{font-size:13px}
}
</style>`;

// Keeps the four step pictures moving the whole time they're on screen, with random content each time round. People who ask for less motion get a still frame and a Play button.
const motion = `<script>(function(){
if(!("IntersectionObserver" in window))return;
var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
var pool=["Bulk import","Usage reports","Approval flow","Team roles","Dark mode","Saved filters","CSV export","Billing alerts","Audit log","Shared links","Custom fields","Slack updates"];
var R=Math.random,rnd=function(n){return Math.floor(R()*n)},$=function(e,q){return [].slice.call(e.querySelectorAll(q))},usd=function(n){return "$"+n.toLocaleString("en-US")};
var ease=function(x){x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
var bag=[],next=function(){if(!bag.length)bag=pool.slice().sort(function(){return R()-.5});return bag.pop()};
var chip=function(c,t){c.textContent=t;c.className="chip"+(t=="Build first"?" on":"")};
var scenes={
audit:function(e){var H=60,n=0,rows=$(e,"li").map(function(l,i){return{l:l,n:$(l,".n")[0],c:$(l,".chip")[0],y:i*H-30,done:i<3}});
return function(dt){rows.forEach(function(r){r.y-=34*dt;
if(!r.done&&r.y<128){r.done=true;n++;chip(r.c,n%3==0?"Build first":R()<.5?"Price it":"Drop it")}
if(r.y<-H){r.y+=rows.length*H;r.done=false;var u=rows.map(function(q){return q.n.textContent}),v;do{v=next()}while(u.indexOf(v)>-1);r.n.textContent=v;chip(r.c,"")}
r.l.style.transform="translateY("+r.y+"px)"})}},
build:function(e){var box=$(e,".made")[0],code=$(e,".code__in")[0],bars=$(e,".cols i"),tabs=$(e,".tabs span"),cur=$(e,".cur")[0],line,w,to,ind=0;
var h=bars.map(function(b){return +b.style.transform.slice(7,-1)}),goal=h.slice(),at=1,go=0,t=0,T=1.1,x=260,y=220,fx=x,fy=y,tx,ty,wander=true,time=0;
var type=function(){if(line)line.className=R()<.35?"b":"";line=code.firstElementChild;code.appendChild(line);ind=Math.max(0,Math.min(3,ind+rnd(3)-1));line.style.marginLeft=ind*8+"%";line.className="type";w=2;to=34+rnd(42);line.style.width="2%"};type();
var aim=function(){var b=box.getBoundingClientRect(),q;fx=x;fy=y;t=0;wander=!wander;
if(wander){q=$(e,".cols")[0].getBoundingClientRect();tx=q.left-b.left+q.width*(.15+R()*.7);ty=q.top-b.top+q.height*(.2+R()*.5);T=1.2+R()*.5}
else{go=(at+1+rnd(2))%3;q=tabs[go].getBoundingClientRect();tx=q.left-b.left+q.width*.5;ty=q.top-b.top+q.height*.5;T=.9+R()*.3}};aim();
return function(dt){time+=dt;w+=dt*75;line.style.width=Math.min(w,to)+"%";if(w>=to)type();
t+=dt;var k=ease(t/T);x=fx+(tx-fx)*k;y=fy+(ty-fy)*k+Math.sin(k*Math.PI)*-14;
if(t>=T){if(!wander){at=go;tabs.forEach(function(s,i){s.className=i==at?"on":""});goal=goal.map(function(_,i){return .3+R()*.5+i*.025})}aim()}
cur.style.transform="translate("+(x-4)+"px,"+(y-2)+"px)";
bars.forEach(function(b,i){h[i]+=(goal[i]-h[i])*Math.min(1,dt*6);b.style.transform="scaleY("+Math.min(1,h[i]+Math.sin(time*2.6+i*.9)*.035)+")"})}},
cost:function(e){var pl=$(e,".plan").map(function(p){return{p:p,n:$(p,".n")[0],c:$(p,".chip")[0],b:$(p,".track i"),a:$(p,".amt"),s:$(p,"strong")[0]}}),t=0,F=3.6,S=4.1,E=4.8,seq=["Build first","Build next","Drop it"],k=0;
var deal=function(p){var total=[7500,8000,9000,9500,10500,12000][rnd(6)],a=Math.round(total*(.17+R()*.06)/100)*100,c=Math.round(total*(.17+R()*.06)/100)*100,d=Math.round(total*(.1+R()*.05)/100)*100;p.v=[a,total-a-c-d,c,d];p.w=seq[k++%3];p.n.textContent=next();draw(p,0)};
var draw=function(p,t){var sum=0;p.v.forEach(function(v,i){var q=ease((t-i*F*.21)/(F*.36)),m=Math.round(v*q/10)*10;sum+=m;p.b[i].style.transform="scaleX("+v*q/7400+")";p.a[i].textContent=usd(m)});p.s.textContent=usd(sum);var on=t>F-.15?p.w:"";if(p.c.textContent!=on)chip(p.c,on)};
deal(pl[0]);deal(pl[1]);
return function(dt){t+=dt;draw(pl[0],t);var q=ease((t-S)/(E-S));pl[0].p.style.transform="translateX("+-108*q+"%)";pl[1].p.style.transform="translateX("+108*(1-q)+"%)";draw(pl[1],Math.max(0,t-S-.25));
if(t>=E){pl.reverse();t=E-S-.25;deal(pl[1]);pl[1].p.style.transform="translateX(108%)"}}},
decide:function(e){var w=$(e,".wires")[0],ends=$(e,".end"),dots=[],wait=0,last=0,Y=[16,50,84];
var bz=function(a,b,c,d,q){var p=1-q;return p*p*p*a+3*p*p*q*b+3*p*q*q*c+q*q*q*d};
return function(dt){wait-=dt;if(wait<=0){wait=.75+R()*.35;last=(last+1+rnd(2))%3;var d=document.createElement("span");d.className="dot";w.appendChild(d);dots.push({d:d,i:last,t:0})}
dots=dots.filter(function(o){o.t+=dt/1.35;var q=o.t,y=Y[o.i],x=bz(0,55,45,100,q);
if(q>=1){o.d.remove();ends.forEach(function(n,i){n.classList.toggle("on",i==o.i)});return false}
o.d.style.left=x+"%";o.d.style.top=bz(50,50,y,y,q)+"%";return true})}}};
$(document,".scene").forEach(function(e){var on=false,paused=still,raf=0,prev=0,step,btn=e.closest(".ss-art").querySelector(".ss-play");
var tick=function(now){step(Math.min(.05,(now-prev)/1000));prev=now;raf=requestAnimationFrame(tick)};
var sync=function(){e.classList.toggle("is-off",paused);btn.classList.toggle("is-off",paused);btn.lastChild.textContent=paused?"Play":"Pause";btn.setAttribute("aria-label",(paused?"Play":"Pause")+" animation");
if(on&&!paused){if(!raf){step=step||scenes[e.dataset.scene](e);prev=performance.now();raf=requestAnimationFrame(tick)}}else{cancelAnimationFrame(raf);raf=0}};
new IntersectionObserver(function(x){on=x[x.length-1].isIntersecting;sync()}).observe(e);
btn.addEventListener("click",function(){paused=!paused;sync()});sync()})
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

<section class="wrap" aria-label="Products we’ve built">
<figure class="ss-shots"><div class="ss-shots__in">${img(scrapr.shot, "l", "(max-width: 899px) 55vw, 590px", true)}${img(fx.shot, "r", "(max-width: 899px) 55vw, 590px", true)}${img(shelf.shot, "c", "(max-width: 899px) 80vw, 740px", true)}</div><figcaption class="t-small c-muted">Scrapr, ShelfExact and FX Quant, all built by Standen</figcaption></figure>
</section>

<section class="wrap section stack" id="what-you-get" aria-labelledby="gets-title">
${head("gets-title", "What you get", "Know what to build, with the best one already working.")}
<div class="grid-3 ss-gets" data-stagger>${gets.map(([t, d]) => `<article class="card card--step card--step-s" data-reveal><span class="mark">${MARK}</span><div><h3 class="t-h3">${esc(t)}</h3><p class="t-body c-muted">${esc(d)}</p></div></article>`).join("")}</div>
${bigCall("$1,500, fixed. If nothing turns out to be worth building, you get your money back.")}
</section>

<section class="wrap section stack" id="how-it-works" aria-labelledby="method-title">
${head("method-title", "How it works", "How the two‑week audit works.")}
<ol class="ss-steps">${steps.map((s, i) => `<li><span class="ss-n t-label" aria-hidden="true">${num(i)}</span><div><h3 class="t-h2">${esc(s.t)}</h3><p class="t-body-l c-muted pretty">${esc(s.d)}</p>
<div class="ss-art"><div class="ss-art__bar"><span class="t-label">${esc(s.label)} <span class="c-muted">(example)</span></span><button class="ss-play" type="button" aria-label="Pause animation"><span>Pause</span></button></div><div class="ss-art__in"><div class="scene" data-scene="${s.art}" role="img" aria-label="Example: ${esc(s.label.toLowerCase())}">${art[s.art]}</div><ul class="ss-notes">${s.notes.map(([a, b]) => `<li><span class="bullet"></span><p class="t-body c-muted"><strong class="c-ink" style="color:var(--ink)">${esc(a)}</strong>${esc(b)}</p></li>`).join("")}</ul></div></div></div></li>`).join("")}</ol>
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
