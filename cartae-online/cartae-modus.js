/* Cartae: Hell, Waldnacht, Anthrazit, Nachtblau (23.12.2026) und Sprachauswahl.
   Dunkle Farben gelten nur am Bildschirm; die Originale bleiben, der Ausdruck ist immer hell.
   Die Wahl steht nur im Browser (localStorage cartae-modus, cartae-ton). */
(function(){
"use strict";
if(window.__cartaeModus)return;window.__cartaeModus=1;
var DRUCK=/\/(druck|print|imprimir|stampa|imprimer)\//.test(location.pathname);
if(DRUCK)return;
const T={wald:{n:"Waldnacht",bg:"#121A15",s:"#1B261F",s2:"#223027",deep:"#0C120E",t:"#EDE6D3",m:"#A9B5AB"},
 anthrazit:{n:"Anthrazit",bg:"#161616",s:"#202020",s2:"#2A2A2A",deep:"#0E0E0E",t:"#ECE8DF",m:"#ABA79E"},
 blau:{n:"Nachtblau",bg:"#0F1424",s:"#182036",s2:"#212B47",deep:"#090D19",t:"#E9E6DC",m:"#A4ACC2"}};
const lies=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, merke=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const GOLD="#D4AE5E", RX=/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b|\bblack\b/g;
const gueltig=k=>k==="hell"||!!T[k];
let key=gueltig(lies("cartae-modus"))?lies("cartae-modus"):(matchMedia("(prefers-color-scheme: dark)").matches?"wald":"hell"), th=T[key];
let letzter={x:innerWidth-80,y:80};
if(th)merke("cartae-ton",key);
const ton=()=>T[lies("cartae-ton")]?lies("cartae-ton"):"wald";
function parse(c){let m;if(c[0]==="#"){let h=c.slice(1);if(h.length<5)h=[...h].map(x=>x+x).join("");return [0,2,4].map(i=>parseInt(h.substr(i,2),16)).concat(h.length>6?parseInt(h.substr(6,2),16)/255:1)}
 if(c==="white")return[255,255,255,1];if(c==="black")return[0,0,0,1];
 m=c.match(/[\d.]+%?/g);return m?[+m[0],+m[1],+m[2],m[3]===undefined?1:m[3].endsWith("%")?parseFloat(m[3])/100:+m[3]]:null}
function hsl([r,g,b]){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),n=Math.min(r,g,b),l=(M+n)/2,d=M-n;if(!d)return[0,0,l];
 const s=d/(1-Math.abs(2*l-1));let h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[(h*60+360)%360,s,l]}
const rgba=(hex,a)=>{const p=parse(hex);return a>=1?hex:`rgba(${p[0]},${p[1]},${p[2]},${a})`};
function map(c,role){const p=parse(c);if(!p)return c;const [h,s,l]=hsl(p),a=p[3];if(a===0)return c;
 const gold=h>30&&h<52&&s>.38&&l>.4&&l<.8;
 if(role==="bg"){if(gold)return c;
  if(l>.985)return rgba(th.s,a<1?Math.min(a,.9):1);
  if(l>.91)return rgba(th.bg,a);
  if(l>.66)return rgba(th.s2,a);
  if(l<.24&&s>.08)return rgba(th.deep,a);return c}
 if(role==="fg"){if(h>30&&h<52&&s>.38&&l<=.45)return rgba(GOLD,a);
  if(l<.27)return rgba(th.t,a); if(l<.55&&!gold)return rgba(th.m,a);return c}
 if(role==="line"){if(gold)return c;if(l>.6||l<.3)return rgba(th.t,.18*Math.max(a,.6));return c}
 return c}
/* Farbvariablen der Seite: Name egal, an der Verwendungsstelle aufgeloest und nach Aufgabe umgefaerbt */
let FARBEN={};
const VAR=/var\(\s*(--[\w-]+)\s*(?:,\s*((?:[^()]|\([^()]*\))*))?\)/g;
function aufloesen(v,t){return (t||0)>4?v:v.replace(VAR,(m,n,ers)=>{const w=FARBEN[n]!==undefined?FARBEN[n]:ers;
  if(w===undefined)return m;const x=aufloesen(w.trim(),(t||0)+1);return x.match(RX)||x==="transparent"?x:m})}
function sammle(list){for(const r of list){if(r.style){const root=/:root|^html/.test(r.selectorText||"");
   for(const p of r.style)if(p.startsWith("--")&&(root||FARBEN[p]===undefined))FARBEN[p]=r.style.getPropertyValue(p)}
  if(r.cssRules&&!(r.media&&/print/.test(r.media.mediaText)))sammle(r.cssRules)}}
function roleOf(p){if(p.startsWith("--"))return null;if(p.startsWith("background"))return"bg";if(p==="color"||p==="fill"||p==="-webkit-text-fill-color")return"fg";if(p.startsWith("border")||p.startsWith("outline"))return"line";return null}

/* Uebersteuerungen als eigenes Stylesheet, Originalregeln bleiben unveraendert */
function neu(st){const aus=[];
 const bgRaw=aufloesen((st.getPropertyValue("background-color")||"")+(st.getPropertyValue("background")||"")+(st.getPropertyValue("background-image")||""));
 const goldBg=/#d4ae5e|#f4d98a|212, ?174, ?94|244, ?217, ?138/i.test(bgRaw);
 const namen=new Set([...st]);["background","color","border","border-color","border-top","border-bottom"].forEach(n=>st.getPropertyValue(n)&&namen.add(n));
 for(const p of namen){const role=roleOf(p);if(!role)continue;const v=st.getPropertyValue(p);if(!v)continue;
  let w=aufloesen(v);
  if(!(goldBg&&role==="fg"))w=w.replace(RX,c=>role==="fg"&&/^#(2c5a44|46705a|244c39|1f4130)$/i.test(c)?"#9FC5AD":map(c,role));
  aus.push(p+":"+w+(st.getPropertyPriority(p)?" !important":""))}
 return aus.join(";")}
function regeln(list){let out="";for(const r of list){
 if(r.selectorText){const d=neu(r.style);const kinder=r.cssRules&&r.cssRules.length?regeln(r.cssRules):"";if(d||kinder)out+=r.selectorText+"{"+d+";"+kinder+"}"}
 else if(r.media&&r.cssRules){if(/print/.test(r.media.mediaText))continue;const i=regeln(r.cssRules);if(i)out+="@media "+r.media.mediaText+"{"+i+"}"}
 else if(r.conditionText!==undefined&&r.cssRules){const i=regeln(r.cssRules);if(i)out+=r.cssText.slice(0,r.cssText.indexOf("{"))+"{"+i+"}"}}
 return out}
const blatt=document.createElement("style");blatt.id="cartae-dunkel";blatt.media="screen";
let merker=[];
function setze(e,p,v){merker.push([e,p,e.style.getPropertyValue(p),e.style.getPropertyPriority(p),v]);e.style.setProperty(p,v,"important")}
function fest(){return `
html{color-scheme:dark;background:${th.bg}}
html body .aktion{background:${th.deep}!important;color:${th.t}!important;border-bottom:1px solid rgba(212,174,94,.45)!important}
html body .aktion span{color:${th.t}!important}html body .aktion b{color:${GOLD}!important}
html body .aktion a.rnlink{color:${GOLD}!important;background:transparent!important}
html body .btn.kauf{background:${GOLD}!important;color:#14211a!important;border-color:${GOLD}!important}
@media(max-width:860px){html body .top nav a{color:${th.t}!important}}
html body .top .menu i{background:${th.t}!important}`}
function faerbe(){let out="";FARBEN={};for(const sh of document.styleSheets){try{sammle(sh.cssRules)}catch(e){}}for(const sh of document.styleSheets){const n=sh.ownerNode;if(n===blatt||/print/.test(sh.media.mediaText))continue;
  try{const t=regeln(sh.cssRules);const m=sh.media.mediaText;out+=m&&m!=="all"?"@media "+m+"{"+t+"}":t}catch(e){}}
 blatt.textContent=out+fest();
 const ziel=document.body||document.head;if(ziel.lastElementChild!==blatt)ziel.append(blatt);
 document.querySelectorAll("[style]:not([data-cd]):not(#dm-schalter)").forEach(e=>{e.dataset.cd=1;
  for(const p of [...e.style]){const role=roleOf(p);if(!role)continue;const v=e.style.getPropertyValue(p),w=aufloesen(v).replace(RX,c=>map(c,role));if(w!==v)setze(e,p,w)}})}
const lum=p=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(p[0])+.7152*f(p[1])+.0722*f(p[2])};
const kontrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const mix=(o,u)=>[0,1,2].map(i=>o[i]*o[3]+u[i]*(1-o[3]));
function grund(e){const lagen=[];for(;e;e=e.parentElement){const s=getComputedStyle(e),p=parse(s.backgroundColor);
 const g=s.backgroundImage.includes("gradient")&&(s.backgroundImage.match(RX)||[]).map(parse).filter(x=>x&&x[3]>.6)[0];
 if(g){lagen.push(g);break} if(p&&p[3]>0){lagen.push(p);if(p[3]>.9)break}}
 let u=parse(th.bg);for(const l of lagen.reverse())u=mix(l,u);return u}
function lesbar(){document.querySelectorAll("body *:not(script):not(style):not(#dm-schalter)").forEach(e=>{
 if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return;
 const s=getComputedStyle(e),f=parse(s.color);if(!f)return;const bg=grund(e);
 if(kontrast(mix(f,bg),bg)<3.5){const neu=kontrast(parse(th.t),bg)>=kontrast(parse("#14211a"),bg)?th.t:"#14211a";
  setze(e,"color",neu);setze(e,"-webkit-text-fill-color",neu)}});
 document.querySelectorAll("a,button,summary").forEach(e=>{const s=getComputedStyle(e),p=parse(s.backgroundColor);
  if(!p||p[3]<.6||!e.parentElement||e.closest("nav,#dm-schalter"))return;
  if(kontrast(p,grund(e.parentElement))<1.25||lum(p)<.05)setze(e,"box-shadow","inset 0 0 0 1.5px "+GOLD)})}
function schalter(){const top=document.querySelector(".top");const host=document.createElement("span");host.id="dm-schalter";
 host.style.cssText="display:inline-flex;align-items:center;align-self:center;vertical-align:middle;justify-content:center;flex:none;margin:0 8px;position:relative;z-index:30";
 const r=host.attachShadow({mode:"open"}), an=!!th;
 const sonne='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
 const mond='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';
 r.innerHTML=`<style>button{position:relative;width:60px;height:32px;padding:0;border-radius:999px;cursor:pointer;border:1.5px solid ${an?"#D4AE5E":"#2C5A44"};background:${an?"#223027":"#DCE8DF"};box-sizing:border-box}
 button:focus-visible{outline:3px solid #D4AE5E;outline-offset:3px}
 .i{position:absolute;top:50%;transform:translateY(-50%);display:flex;color:${an?"#8f9a90":"#46705A"}}.s{left:8px}.m{right:8px}
 .k{position:absolute;top:2.5px;left:2.5px;width:24px;height:24px;border-radius:50%;background:${an?"#D4AE5E":"#fff"};color:${an?"#14211a":"#B8892A"};display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px #0005;transform:translateX(${an?28:0}px);transition:transform .25s}
 @media(prefers-reduced-motion:reduce){.k{transition:none}}</style>
 <button type="button" role="switch" aria-checked="${an}" aria-label="Dunkelmodus" title="Hell / Dunkel"><span class="i s">${sonne}</span><span class="i m">${mond}</span><span class="k">${an?mond:sonne}</span></button>`;
 r.querySelector("button").onclick=ev=>{const b=ev.currentTarget.getBoundingClientRect();wechsel(an?"hell":ton(),b.left+b.width/2,b.top+b.height/2)};
 /* Am Handy steht der Hell/Dunkel-Schalter in der Kopfzeile, nicht im Menue (23.12.) */
 const menu=top&&top.querySelector(".menu");
 if(menu){const kurz=document.createElement("span");kurz.id="dm-kurz";const kr=kurz.attachShadow({mode:"open"});
  kr.innerHTML=r.innerHTML;kr.querySelector("button").onclick=r.querySelector("button").onclick;menu.parentNode.insertBefore(kurz,menu);
  host.dataset.kurz=1;r.querySelector("style").textContent+="@media(max-width:860px){:host([data-kurz]) button[role=switch]{display:none}}"}
 const nav=top&&top.querySelector(":scope > nav"), mq=matchMedia("(max-width:860px)");
 const platz=()=>{if(!nav){if(top)top.append(host);else{host.style.cssText+=';position:fixed;top:10px;right:10px;z-index:60';document.body.append(host)}return}mq.matches?nav.prepend(host):nav.append(host);sprache(host,mq.matches)};platz();mq.addEventListener("change",platz,{signal:horcher.signal})}
function toene(){const host=document.getElementById("dm-schalter"),r=host.shadowRoot, L=(document.documentElement.lang||"de").slice(0,2);
 const N={de:["Hell","Waldnacht","Anthrazit","Nachtblau","Farbton"],en:["Light","Forest night","Anthracite","Night blue","Colour theme"],es:["Claro","Noche de bosque","Antracita","Azul noche","Tono"],it:["Chiaro","Notte nel bosco","Antracite","Blu notte","Tono"],fr:["Clair","Nuit en forêt","Anthracite","Bleu nuit","Teinte"]}[L]||["Hell","Waldnacht","Anthrazit","Nachtblau","Farbton"];
 const F=[["hell","#FBF6EC"],["wald","#121A15"],["anthrazit","#161616"],["blau","#0F1424"]];
 const c=th?{bg:th.s2,t:th.t,l:"#ffffff22",h:"#ffffff14",r:"#D4AE5E"}:{bg:"#fff",t:"#1E3328",l:"#1e332822",h:"#DCE8DF",r:"#2C5A44"};
 const w=document.createElement("span");w.className="tn";
 w.innerHTML=`<style>.tn{position:relative;display:inline-flex;font:500 16px ui-sans-serif,system-ui,-apple-system,sans-serif;margin-left:3px}
 .tb{display:flex;align-items:center;justify-content:center;width:28px;height:32px;padding:0;border-radius:999px;border:1.5px solid ${c.r};background:${c.bg};color:${c.t};cursor:pointer}
 .tb:focus-visible,.tl button:focus-visible{outline:3px solid #D4AE5E;outline-offset:2px}
 .tl{position:absolute;top:40px;right:0;min-width:210px;padding:6px;border-radius:14px;background:${c.bg};border:1px solid ${c.l};box-shadow:0 18px 40px #0006;text-align:left}.tl[hidden]{display:none}@media(max-width:860px){.tl{right:-64px}}
 .tl button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 12px;border:0;border-radius:9px;background:none;color:${c.t};cursor:pointer;font:inherit;text-align:left;white-space:nowrap}
 .tl button:hover{background:${c.h}}.ha{width:14px;color:#D4AE5E;font-weight:700}.pk{width:18px;height:18px;border-radius:50%;border:1.5px solid #D4AE5E}</style>
 <button type="button" class="tb" aria-haspopup="true" aria-expanded="false" aria-label="${N[4]}" title="${N[4]}"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 3.5 5 6.5l3-3"/></svg></button>
 <div class="tl" hidden>${F.map(([k,f],i)=>`<button type="button" data-k="${k}" aria-pressed="${k===key}"><span class="ha">${k===key?"✓":""}</span><span class="pk" style="background:${f}"></span>${N[i]}</button>`).join("")}</div>`;
 r.querySelector("button[role=switch]").after(w);const b=w.querySelector(".tb"),l=w.querySelector(".tl");
 const auf=v=>{l.hidden=!v;b.setAttribute("aria-expanded",v)};
 b.onclick=e=>{e.stopPropagation();auf(l.hidden)};
 l.querySelectorAll("button").forEach(x=>x.onclick=()=>{const q=b.getBoundingClientRect();auf(false);wechsel(x.dataset.k,q.left+q.width/2,q.top+q.height/2)});
 r.addEventListener("click",e=>{if(!e.composedPath().includes(w))auf(false);else e.stopPropagation()});
 document.addEventListener("click",e=>{if(e.target!==host)auf(false)},{signal:horcher.signal});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")auf(false)},{signal:horcher.signal})}
function sprache(host){const r=host.shadowRoot;if(r.querySelector(".sp"))return;
 const links=[...document.querySelectorAll(".top nav a[hreflang]")], ich=(document.documentElement.lang||"de").slice(0,2);
 const N={de:["🇩🇪","Deutsch","/"],en:["🇬🇧","English","/en/"],es:["🇪🇸","Español","/es/"],it:["🇮🇹","Italiano","/it/"],fr:["🇫🇷","Français","/fr/"]};
 const ziel=k=>{const l=links.find(a=>a.getAttribute("hreflang")===k);return l?l.getAttribute("href"):N[k][2]};
 const c=th?{bg:th.s2,t:th.t,l:"#ffffff22",h:"#ffffff14",r:"#D4AE5E"}:{bg:"#fff",t:"#1E3328",l:"#1e332822",h:"#DCE8DF",r:"#2C5A44"};
 const w=document.createElement("span");w.className="sp";
 w.innerHTML=`<style>:host{align-items:center;gap:8px}.sp{position:relative;display:inline-flex;font:500 15px ui-sans-serif,system-ui,-apple-system,sans-serif;margin-left:8px}
 .b{display:flex;align-items:center;gap:5px;height:32px;padding:0 10px;border-radius:999px;border:1.5px solid ${c.r};background:${c.bg};color:${c.t};cursor:pointer;font:inherit;font-size:16px}
 .b:focus-visible,.l a:focus-visible{outline:3px solid #D4AE5E;outline-offset:2px}
 .l{position:absolute;top:40px;right:0;min-width:200px;padding:6px;border-radius:14px;background:${c.bg};border:1px solid ${c.l};box-shadow:0 18px 40px #0006;text-align:left}
 .l[hidden]{display:none}.l a{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 12px;border-radius:9px;color:${c.t};text-decoration:none;font-size:16px}
 .l a+a{border-top:1px solid ${c.l}}.l a:hover{background:${c.h}}.h{width:14px;color:#D4AE5E;font-weight:700}</style>
 <button type="button" class="b" aria-haspopup="true" aria-expanded="false" aria-label="Sprache / Language">${N[ich][0]}<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 3.5 5 6.5l3-3"/></svg></button>
 <div class="l" hidden>${Object.keys(N).map(k=>`<a href="${ziel(k)}" lang="${k}"><span class="h">${k===ich?"✓":""}</span><span>${N[k][0]}</span>${N[k][1]}</a>`).join("")}</div>`;
 r.append(w);const b=w.querySelector(".b"),l=w.querySelector(".l");
 const auf=v=>{l.hidden=!v;b.setAttribute("aria-expanded",v)};
 b.onclick=e=>{e.stopPropagation();auf(l.hidden)};
 document.addEventListener("click",e=>{if(e.target!==host)auf(false)},{signal:horcher.signal});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")auf(false)},{signal:horcher.signal})}

const enger=()=>{const s=document.createElement("style");s.textContent="html body header.top.top nav#hnav a[hreflang][hreflang]{display:none!important}@media(min-width:861px) and (max-width:1300px){html body .top nav a:not([hreflang]){margin-left:4px;padding:0 8px;font-size:.8rem}html body .top .brand{font-size:1.15rem}}@media print{#dm-schalter,#dm-kurz{display:none!important}}#dm-kurz{display:none}@media(max-width:860px){#dm-kurz{display:inline-flex;flex:none;align-items:center;margin-left:auto;position:relative;z-index:30}html body header.top.top .menu{margin-left:8px}}@media(max-width:480px){html body header.top.top{padding-left:12px;padding-right:12px}html body .top .brand{font-size:1rem;min-width:0;gap:6px}html body .top .cartae-app-pillen{margin-left:4px;gap:4px}html body .top .cartae-app-pillen a{padding-left:8px;padding-right:8px;margin-left:0}html body .top .menu{flex:none;margin-left:auto}}@media(max-width:374px){html body .top .brand svg{display:none}html body .top .brand{font-size:.92rem}}@media(max-width:340px){html body header.top.top{padding-left:8px;padding-right:8px}html body .top .brand{font-size:.8rem}html body .top .cartae-app-pillen a{font-size:.68rem;padding-left:6px;padding-right:6px}html body .top .menu{width:34px;min-width:34px;padding-left:4px;padding-right:4px}}";document.head.append(s)};
function kopfzeile(){enger();schalter();toene()}
let w1,w2;
/* Auch Teile ausserhalb des Bildschirms sofort neu berechnen, sonst haengen dort Knoepfe in der alten Farbe */
function neuberechnen(){document.querySelectorAll("body *").forEach(e=>{void getComputedStyle(e).backgroundColor})}
/* Farbwechsel ohne Neuladen: hell->dunkel zieht Nebel von oben herab, dunkel->hell brechen Sonnenstrahlen herein */
function umfaerben(k){
 const ruhe=document.createElement("style");ruhe.textContent="*,*::before,*::after{transition:none!important}";document.head.append(ruhe);
 for(let i=merker.length-1;i>=0;i--){const[e,p,v,pr]=merker[i];v?e.style.setProperty(p,v,pr):e.style.removeProperty(p)}
 merker=[];document.querySelectorAll("[data-cd]").forEach(e=>delete e.dataset.cd);blatt.remove();blatt.textContent="";
 key=k;th=T[k];if(th)merke("cartae-ton",k);
 horcher.abort();horcher=new AbortController();
 const alt=document.getElementById("dm-schalter");if(alt)alt.remove();
 const kurz=document.getElementById("dm-kurz");if(kurz)kurz.remove();
 if(th){faerbe();lesbar()}schalter();toene();
 neuberechnen();
 /* CSS-Uebergaenge erst wieder zulassen, wenn der Farbwechsel fertig ist, sonst bleiben Knoepfe in der alten Farbe haengen */
 return ()=>setTimeout(()=>{neuberechnen();ruhe.remove();neuberechnen();
  document.getAnimations().forEach(a=>{if(window.CSSTransition&&a instanceof CSSTransition)a.finish()})},60)}
let horcher=new AbortController(), laufend=null;
function wechsel(k,x,y){
 if(k===key)return;merke("cartae-modus",k);
 if(!document.startViewTransition||matchMedia("(prefers-reduced-motion: reduce)").matches){umfaerben(k)();return}
 const warDunkel=!!th, wz=document.documentElement;
 /* nur zwischen Hell und Dunkel inszenieren; zwischen zwei Dunkeltoenen kurz ueberblenden */
 const art=warDunkel===(k!=="hell")?"ton":(warDunkel?"sonne":"nebel");
 wz.dataset.wipe=art;wz.style.setProperty("--sx",x+"px");wz.style.setProperty("--sy",y+"px");
 let frei=()=>{};const v=document.startViewTransition(()=>{frei=umfaerben(k)});laufend=v;
 const ende=new AbortController(), weg=()=>v.skipTransition();
 ["pointerdown","keydown","wheel","touchstart"].forEach(n=>addEventListener(n,weg,{capture:true,passive:true,signal:ende.signal}));
 const laeuft=[];
 v.finished.finally(()=>{frei();ende.abort();laeuft.forEach(a=>a.cancel());if(laufend===v){laufend=null;delete wz.dataset.wipe}});
 v.ready.then(()=>{const neu="::view-transition-new(root)", alt="::view-transition-old(root)";
  const r0=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  const lauf=(f,p,o)=>laeuft.push(wz.animate(f,Object.assign({duration:art==="ton"?900:4500,fill:"both",pseudoElement:p},o)));
  if(art==="ton"){lauf([{opacity:0},{opacity:1}],neu,{})}
  else if(art==="sonne"){
   lauf([{"--w":"0.5deg","--o":0,"--d":"0px",offset:0},{"--w":"3deg","--o":.8,"--d":r0*.25+"px",offset:.3},{"--w":"8deg","--o":.95,"--d":r0*.9+"px",offset:.65},{"--w":"16deg","--o":1,"--d":r0*2.3+"px",offset:1}],neu,{easing:"cubic-bezier(.4,0,.6,1)"});
   lauf([{filter:"sepia(.55) saturate(1.5) brightness(1.18)",offset:0},{filter:"sepia(.35) saturate(1.3) brightness(1.1)",offset:.6},{filter:"sepia(0) saturate(1) brightness(1)",offset:1}],neu,{});
  }else{
   lauf([{maskPosition:"0 100%"},{maskPosition:"0 0"}],neu,{easing:"cubic-bezier(.45,0,.55,1)"});
  }}).catch(()=>{})}
function start(){
 const vt=document.createElement("style");vt.textContent="::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}@property --w{syntax:'<angle>';inherits:false;initial-value:0deg}@property --o{syntax:'<number>';inherits:false;initial-value:0}@property --d{syntax:'<length>';inherits:false;initial-value:0px}html[data-wipe=sonne]::view-transition-new(root){mask-image:radial-gradient(circle at var(--sx) var(--sy),#000 calc(var(--d) * .5),transparent var(--d)),repeating-conic-gradient(from 7deg at var(--sx) var(--sy),rgba(0,0,0,var(--o)) 0deg,rgba(0,0,0,var(--o)) var(--w),transparent calc(var(--w) + 2deg),transparent 13deg,rgba(0,0,0,var(--o)) 15deg)}html[data-wipe=nebel]::view-transition-new(root){-webkit-mask-image:linear-gradient(#000 40%,transparent 60%);mask-image:linear-gradient(#000 40%,transparent 60%);mask-size:100% 250%;mask-repeat:no-repeat;mask-position:0 100%}";document.head.append(vt);
 if(th)faerbe();
  const neue=ms=>ms.flatMap(m=>m.target===blatt?[]:[...m.addedNodes]).filter(n=>n.nodeType===1&&n!==blatt);
  new MutationObserver(ms=>{const n=neue(ms);if(!n.length||!th)return;
   if(n.some(e=>e.matches("style,link[rel=stylesheet]")||e.querySelector("style"))){clearTimeout(w1);w1=setTimeout(faerbe,60)}
   clearTimeout(w2);w2=setTimeout(()=>{faerbe();lesbar()},400)}).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener("click",()=>setTimeout(()=>th&&lesbar(),500));
  addEventListener("beforeprint",()=>{for(let i=merker.length-1;i>=0;i--){const[e,p,v,pr]=merker[i];v?e.style.setProperty(p,v,pr):e.style.removeProperty(p)}});
  addEventListener("afterprint",()=>merker.forEach(([e,p,,,v])=>e.style.setProperty(p,v,"important")));
 document.addEventListener("DOMContentLoaded",()=>{kopfzeile();if(th)faerbe()});
 addEventListener("load",()=>{if(th){faerbe();setTimeout(lesbar,600)}});
}
/* Zurueck-Taste: Safari holt die alte Ansicht aus dem Speicher, die Wahl kann sich inzwischen geaendert haben */
addEventListener("pageshow",ev=>{const w=lies("cartae-modus");if(ev.persisted&&gueltig(w)&&w!==key)location.reload()});
start();
})();
