// Shared by the two Sprint landing pages, /sprint (agencies) and /startup-sprint (startups):
// the page styles, the always-moving step pictures and the case study panels. The copy lives in each page's own file.
import { esc, img, avatar, heading } from "./layout.mjs";

export const head = (id, label, title, lead) => heading({ pill: label, title, lead }).replace('<h2 class="t-title balance"', '<h2 class="t-title balance" id="' + id + '"');
export const terms = (rows) => `<dl class="terms">${rows.map(([k, v]) => `<div><dt class="t-small">${esc(k)}</dt><dd class="t-body">${esc(v)}</dd></div>`).join("")}</dl>`;
export const num = (i) => String(i + 1).padStart(2, "0");
export const person = (q) => `<div class="person">${avatar(q.img, q.name, "48")}<div><span class="t-label">${esc(q.name)}</span><span class="t-small c-on-ink">${esc(q.role)}</span></div></div>`;

// The step pictures. The markup is a complete frame, so it reads without JavaScript or motion; the script below keeps every one moving.
const chip = (t, on = false) => `<b class="chip${on ? " on" : ""}">${esc(t)}</b>`;
const wires = ["M0 50 C55 50 45 16 100 16", "M0 50 L100 50", "M0 50 C55 50 45 84 100 84"];
// belt: seven [job, verdict] rows. rank: three jobs, best first. costed: two priced jobs. ends: three [choice, detail] pairs.
export const pictures = ({ belt, built, rank, costed, ends }) => ({
  audit: `<div class="win belt"><ul>${belt.map(([n, c], i) => `<li style="transform:translateY(${i * 60 - 30}px)"><span class="n">${n}</span>${chip(c, c === "Fix first")}</li>`).join("")}</ul><span class="lens"></span></div>`,
  build: `<div class="win made"><div class="code"><div class="code__in">${[48, 72, 56, 66, 40, 60, 82, 44, 70, 90, 52, 76, 38, 64, 84].map((w, i) => `<i style="width:${w}%;margin-left:${[0, 8, 16, 16, 8, 16, 24, 8, 0, 8][i % 10]}%"${i % 3 === 1 ? ' class="b"' : ""}></i>`).join("")}</div></div><div class="ui"><p class="n">${built}</p><div class="tabs">${["Day", "Week", "Month"].map((t, i) => `<span${i === 1 ? ' class="on"' : ""}>${t}</span>`).join("")}</div><div class="cols">${[45, 62, 38, 74, 56, 88, 70, 96].map((h) => `<i style="transform:scaleY(${h / 100})"></i>`).join("")}</div></div><svg class="cur" viewBox="0 0 24 24" width="24" height="24"><path d="M4 2l15 11.5-6.6 1.1L9 21z" fill="#1f1f1f" stroke="#fff" stroke-width="1.6"/></svg></div>`,
  order: `<div class="rank">${[[rank[0], .92, .4], [rank[1], .68, .55], [rank[2], .2, .7]].map(([n, a, b], i) => `<div class="win rk${i ? "" : " on"}" style="transform:translateY(${i * 112}px)"><span class="pos">${i + 1}</span><div><span class="n">${n}</span>${[["Time", a], ["Cost", b]].map(([t, v]) => `<div class="meter"><span>${t}</span><span class="track"><i style="transform:scaleX(${v})"></i></span></div>`).join("")}</div>${chip(["Fix first", "Fix next", "Leave it"][i], !i)}</div>`).join("")}</div>`,
  cost: `<div class="deck">${[[costed[0], [1500, 3500, 1500, 1000], "$7,500", "Fix first"], [costed[1], [2000, 4000, 1800, 1200], "$9,000", "Fix next"]].map(([n, v, total, c], k) => `<div class="win plan" style="transform:translateX(${k * 108}%)"><div class="plan__top"><span class="n">${n}</span>${chip(c, !k)}</div>${["Design", "Build", "Testing", "Launch"].map((t, i) => `<div class="item"><span>${t}</span><span class="track"><i style="transform:scaleX(${v[i] / 5400})"></i></span><span class="amt">$${v[i].toLocaleString("en-US")}</span></div>`).join("")}<div class="sum"><span>Total to build</span><strong>${total}</strong></div></div>`).join("")}</div>`,
  decide: `<div class="fork"><span class="hub">Final call</span><div class="wires"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${wires.map((d) => `<path d="${d}"/>`).join("")}</svg></div><div class="ends">${ends.map(([n, d], i) => `<div class="win end${i ? "" : " on"}"><span class="n">${n}</span><small>${d}</small></div>`).join("")}</div></div>`,
});

export const stepList = (steps, art) => `<ol class="ss-steps">${steps.map((s, i) => `<li><span class="ss-n t-label" aria-hidden="true">${num(i)}</span><div><h3 class="t-h2">${esc(s.t)}</h3><p class="t-body-l c-muted pretty">${esc(s.d)}</p>
<div class="ss-art"><div class="ss-art__bar"><span class="t-label">${esc(s.label)} <span class="c-muted">(example)</span></span><button class="ss-play" type="button" aria-label="Pause animation"><span>Pause</span></button></div><div class="ss-art__in"><div class="scene" data-scene="${s.art}" role="img" aria-label="Example: ${esc(s.label.toLowerCase())}">${art[s.art]}</div><ul class="ss-notes">${s.notes.map(([a, b]) => `<li><span class="bullet"></span><p class="t-body c-muted"><strong class="c-ink" style="color:var(--ink)">${esc(a)}</strong>${esc(b)}</p></li>`).join("")}</ul></div></div></div></li>`).join("")}</ol>`;

// One wide panel per project, told as the manual work it took over. Every fact comes from CASES or the client's own case study form.
export const story = (c, tag, title, before, after, art) => `<article class="ss-case" data-reveal>
<div class="ss-case__top"><h3 class="t-label">${esc(c.name)}</h3><span class="t-label c-cobalt">${esc(tag)}</span></div>
<div class="ss-case__in"><div class="ss-case__copy"><p class="t-title balance">${esc(title)}</p>
<div class="ss-ba"><div><p class="t-label c-muted">Before</p><p class="t-body-l">${esc(before)}</p></div>
<div><p class="t-label c-muted">Now</p><ul>${after.map((t) => `<li class="t-body-l"><span class="bullet"></span><span>${esc(t)}</span></li>`).join("")}</ul></div></div></div>
<div class="ss-case__pic">${art || img(c.shot, "", "(max-width: 899px) 120vw, 900px")}</div></div></article>`;
export const swap = (c) => `<div class="ss-swap"><ul aria-label="What it replaced">${["DMs", "Email", "Calendly links", "Spreadsheets", "Forms"].map((t) => `<li>${t}</li>`).join("")}</ul><img src="/assets/img/${c.logo}" width="240" height="240" alt="OhMyPod logo" loading="lazy" decoding="async"></div>`;

// Keep the campaign tags a visitor arrived with (LinkedIn, email) on the booking link, instead of the default website ones.
export const keepTags = `<script>(function(){var q=new URLSearchParams(location.search);document.querySelectorAll('a[href*="calendly.com/standen"]').forEach(function(a){var u=new URL(a.href);["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){if(q.get(k))u.searchParams.set(k,q.get(k))});a.href=u})})()</script>`;


// Only the two Sprint pages: a header that can hold a long headline, the product shots and the step timeline.
export const css = `<style>
.ss-hero h1{max-width:1240px}
.ss-hero .nb{white-space:nowrap}.ss-hero .u{text-decoration:underline;text-decoration-color:var(--cobalt);text-decoration-thickness:.07em;text-underline-offset:.13em}
.ss-hero.hero{padding-top:28px;padding-bottom:var(--s56);gap:24px}
.ss-hero .lead{max-width:800px}
.ss-act{display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center}
.ss-shots{max-width:1180px;margin:0 auto}
.ss-shots__in{position:relative;display:grid;align-items:center;justify-items:center}
.ss-shots img{grid-area:1/1;display:block;height:auto;border-radius:clamp(8px,1.2vw,16px);box-shadow:0 0 0 1px var(--line)}
.ss-shots .c{position:relative;width:64%;z-index:1;box-shadow:0 0 0 1px var(--line),0 24px 60px -24px rgba(31,31,31,.35)}
.ss-shots .l{width:50%;justify-self:start}.ss-shots .r{width:50%;justify-self:end}
.ss-shots figcaption{margin-top:22px;text-align:center}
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
/* The browser keeps its place on the page by watching what is on screen. Without this it follows the moving pictures and scrolls the page by itself. */
.scene{overflow-anchor:none;position:relative;font-size:16px;line-height:1.3}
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
.rank{position:relative;height:330px}
.rk{position:absolute;inset:0 0 auto;height:106px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:16px;align-items:center;padding:0 20px;will-change:transform;transition:box-shadow .3s}
.rk.on{box-shadow:0 0 0 2px var(--cobalt)}.rk .chip{align-self:start;margin-top:14px}
.pos{display:grid;place-items:center;width:36px;height:28px;border-radius:0 14px 14px 0;background:var(--ink);color:var(--white);font-weight:500;font-size:15px;transition:background-color .3s}.on .pos{background:var(--cobalt)}
.meter{display:grid;grid-template-columns:40px minmax(0,1fr);gap:10px;align-items:center;font-size:14px;color:var(--muted);margin-top:6px}.meter .track{height:9px}
.meter:nth-of-type(1) i{background:var(--cobalt)}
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
.faq-list .faq{padding-bottom:12px}.faq-list .faq summary{padding-bottom:16px}.faq-list .faq__body{margin-top:0}.faq-list .faq__body p{padding-bottom:16px}
@media (max-width:899px){.faq-list .faq{padding-bottom:8px}.faq-list .faq summary{padding-bottom:12px}.faq-list .faq__body p{padding-bottom:12px}}
.ss-stack{width:100%;display:grid;gap:24px}
.ss-case{background:var(--paper);border-radius:24px;overflow:hidden}
.ss-case__top{display:flex;justify-content:space-between;gap:16px;padding:20px 32px;border-bottom:1px solid var(--line)}
.ss-case__in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)}
.ss-case__copy{display:flex;flex-direction:column;justify-content:space-between;gap:36px;padding:32px}
.ss-case__copy .t-title{font-size:clamp(28px,3vw,44px)}
.ss-case__pic{position:relative;overflow:hidden;background:var(--stone);min-height:440px}
.ss-case__pic>img{position:absolute;left:40px;top:40px;height:calc(100% - 40px);width:auto;max-width:none;border-radius:16px 0 0;object-fit:cover;object-position:0 0}
.ss-swap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:32px;padding:32px}
.ss-swap ul{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:400px}
.ss-swap li{background:var(--white);color:var(--muted);border-radius:0 20px 20px 0;padding:10px 18px 10px 14px;font-size:16px;line-height:1.2;text-decoration:line-through;text-decoration-color:var(--cobalt);text-decoration-thickness:2px}
.ss-swap img{width:200px;height:200px}
.ss-ba{display:grid;gap:16px}
.ss-ba li{display:flex;gap:12px}.ss-ba li+li{margin-top:8px}.ss-ba .bullet{margin-top:8px}
.ss-case .ss-ba>div>.t-label{margin-bottom:8px}.ss-ba>div{padding-top:16px;border-top:1px solid var(--line)}
@media (max-width:899px){
.ss-hero.hero{padding-top:12px;gap:18px}.ss-hero h1{font-size:34px;line-height:1.06}
.ss-shots .c{width:76%}.ss-shots .l,.ss-shots .r{width:54%}
.ss-steps>li{grid-template-columns:minmax(0,1fr);gap:16px}.ss-steps>li::after{display:none}
.ss-n{width:52px;height:26px;margin:0}
.ss-art{margin-top:20px}.ss-art__bar{padding:14px 18px}.ss-art__in{grid-template-columns:minmax(0,1fr);gap:24px;padding:18px}
.belt li{padding:0 20px}.code__in{inset:auto 12px 14px}.made{grid-template-columns:minmax(0,.55fr) minmax(0,1fr)}.ui{padding:18px 14px}.rk{padding:0 14px;gap:12px}.rk .chip{font-size:13px;padding:7px 9px}.plan{padding:0 16px}.item{grid-template-columns:54px minmax(0,1fr) 52px;gap:10px;font-size:14px}.fork{grid-template-columns:auto minmax(36px,1fr) minmax(0,166px)}.hub{padding:14px 12px;width:66px;font-size:14px}.end{padding:0 14px;font-size:15px}.end small{font-size:13px}
}
@media (max-width:899px){.ss-case__top{padding:16px 20px}.ss-case__in{grid-template-columns:minmax(0,1fr)}.ss-case__copy{padding:24px 20px;gap:24px}.ss-case__pic{min-height:260px}.ss-case__pic>img{left:20px;top:20px;height:calc(100% - 20px)}.ss-swap{position:static;gap:20px;padding:28px 20px}.ss-swap img{width:140px;height:140px}}
.ss-two{width:100%;display:flex;flex-direction:column;gap:var(--s56);padding-top:var(--s56)}
</style>`;

// Keeps the step pictures moving the whole time they're on screen, with random content each time round. People who ask for less motion get a still frame and a Play button.
export const motion = (pool) => `<script>(function(){
if(!("IntersectionObserver" in window))return;
var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
var pool=${JSON.stringify(pool)};
var R=Math.random,rnd=function(n){return Math.floor(R()*n)},$=function(e,q){return [].slice.call(e.querySelectorAll(q))},usd=function(n){return "$"+n.toLocaleString("en-US")};
var ease=function(x){x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
var bag=[],next=function(){if(!bag.length)bag=pool.slice().sort(function(){return R()-.5});return bag.pop()};
var chip=function(c,t){c.textContent=t;c.className="chip"+(t=="Fix first"?" on":"")};
var scenes={
audit:function(e){var H=60,n=0,rows=$(e,"li").map(function(l,i){return{l:l,n:$(l,".n")[0],c:$(l,".chip")[0],y:i*H-30,done:i<3}});
return function(dt){rows.forEach(function(r){r.y-=34*dt;
if(!r.done&&r.y<128){r.done=true;n++;chip(r.c,n%3==0?"Fix first":R()<.5?"Fix next":"Leave it")}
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
order:function(e){var H=112,time=0,wait=1.1,rows=$(e,".rk").map(function(l,i){return{l:l,p:$(l,".pos")[0],n:$(l,".n")[0],c:$(l,".chip")[0],b:$(l,".track i"),r:i,y:i*H,v:[[.92,.4],[.68,.55],[.2,.7]][i],g:null}});rows.forEach(function(q){q.g=q.v.slice()});
var W=["Fix first","Fix next","Leave it"];
return function(dt){time+=dt;wait-=dt;
if(wait<=0){wait=1.7+R()*.5;var a=rnd(2),up=rows.filter(function(q){return q.r==a+1})[0],dn=rows.filter(function(q){return q.r==a})[0];up.r=a;dn.r=a+1;
rows.forEach(function(q){q.g=[[.85,.6,.2][q.r]+R()*.12,[.3,.45,.68][q.r]+R()*.2];q.p.textContent=q.r+1;chip(q.c,W[q.r]);q.l.classList.toggle("on",q.r==0);q.l.style.zIndex=q==up?2:1})}
rows.forEach(function(q,i){q.y+=(q.r*H-q.y)*Math.min(1,dt*6);q.l.style.transform="translateY("+q.y.toFixed(1)+"px)";
q.b.forEach(function(b,k){q.v[k]+=(q.g[k]-q.v[k])*Math.min(1,dt*4);b.style.transform="scaleX("+Math.max(.05,Math.min(1,q.v[k]+Math.sin(time*2.4+i*1.7+k*2.3)*.045))+")"})})}},
cost:function(e){var pl=$(e,".plan").map(function(p){return{p:p,n:$(p,".n")[0],c:$(p,".chip")[0],b:$(p,".track i"),a:$(p,".amt"),s:$(p,"strong")[0]}}),t=0,F=3.6,S=4.1,E=4.8,seq=["Fix first","Fix next","Leave it"],k=0;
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
