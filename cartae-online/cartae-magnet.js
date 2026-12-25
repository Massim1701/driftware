/* Cartae: magnetischer Effekt fuer die vorhandenen Knoepfe "Neu: Cartae App", "Buecher" (Kopfzeile) und "Tageskarte per Mail". Keine neuen Elemente, kein Cookie. Nutzt die CSS-Eigenschaft translate, damit vorhandene Hover-Effekte unberuehrt bleiben. */
(function(){
"use strict";
if(!matchMedia("(hover:hover)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var SEL='#cartae-app-hinweis, header a[href="#buch"], header a[href$="/#buch"], a.tkm';
var S=new WeakMap(),ev=null,raf=0;
function alle(){return [].slice.call(document.querySelectorAll(SEL))}
function schritt(){
  raf=0;var weiter=false;
  alle().forEach(function(el){
    var s=S.get(el);if(!s){s={x:0,y:0};S.set(el,s)}
    var tx=0,ty=0;
    if(ev){var r=el.getBoundingClientRect();if(r.width){var dx=ev.clientX-(r.left+r.width/2)-s.x,dy=ev.clientY-(r.top+r.height/2)-s.y;
      if(Math.hypot(dx,dy)<90+r.width/4){tx=Math.max(-12,Math.min(12,dx*.28));ty=Math.max(-8,Math.min(8,dy*.35))}}}
    s.x+=(tx-s.x)*.2;s.y+=(ty-s.y)*.2;
    if(Math.abs(s.x)<.05&&Math.abs(s.y)<.05&&!tx&&!ty){s.x=s.y=0;el.style.translate=""}
    else{el.style.translate=s.x.toFixed(2)+"px "+s.y.toFixed(2)+"px";weiter=true}
  });
  if(weiter)raf=requestAnimationFrame(schritt);
}
addEventListener("mousemove",function(e){ev=e;if(!raf)raf=requestAnimationFrame(schritt)},{passive:true});
document.addEventListener("mouseleave",function(){ev=null;if(!raf)raf=requestAnimationFrame(schritt)});

/* Tilt-Effekt fuer die 3 Karten der Startseite (#faecher .k): neigt sich zur Maus. Nutzt die CSS-Eigenschaft rotate (kollidiert nicht mit Faecher-Drehung, Hover und Umdrehen). */
var F=document.getElementById("faecher");
if(F){
  var st=document.createElement("style");st.textContent=".hero-neu button.k{outline:none}.hero-neu button.k:focus-visible{outline:2px solid #2C5A44;outline-offset:4px}";document.head.appendChild(st);
  F.style.perspective="1000px";
  var MAX=14,T=[].slice.call(F.querySelectorAll("button.k")).map(function(k){return {k:k,x:0,y:0,tx:0,ty:0,r:0}}),tr=0;
  function tick(){tr=0;var w=false;T.forEach(function(c){
    c.x+=(c.tx-c.x)*.15;c.y+=(c.ty-c.y)*.15;
    var m=Math.hypot(c.x,c.y);
    if(m<.05&&!c.tx&&!c.ty){c.x=c.y=0;c.k.style.rotate=""}
    else{c.k.style.rotate=c.x.toFixed(2)+" "+c.y.toFixed(2)+" 0 "+m.toFixed(2)+"deg";w=true}});
    if(w)tr=requestAnimationFrame(tick)}
  function los(){if(!tr)tr=requestAnimationFrame(tick)}
  T.forEach(function(c){
    c.k.addEventListener("pointermove",function(e){if(e.pointerType!=="mouse"||c.k.classList.contains("um"))return;
      var r=c.k.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      c.ty=px*MAX*2;c.tx=-py*MAX*2;los()});
    c.k.addEventListener("pointerleave",function(){c.tx=c.ty=0;los()});
    c.k.addEventListener("click",function(){c.tx=c.ty=0;los()});
  });
}

})();
(function(){
"use strict";
/* Mitlaufende Kopfzeile (sticky Navigation): header.top bleibt oben, bekommt beim Scrollen Hintergrund + Unschaerfe. */
var HD=document.querySelector("header.top");
if(HD){
  var sx=document.createElement("style");
  sx.textContent="header.top{position:fixed!important;z-index:30!important;transition:top .3s,background-color .3s,padding .3s,box-shadow .3s,backdrop-filter .3s}"+
  "header.top.cm-s{background:rgba(251,246,236,.88);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);top:0!important;padding-top:10px!important;padding-bottom:10px;box-shadow:0 1px 0 #D9CDB0,0 8px 24px -12px rgba(30,51,40,.25)}"+
  "@media(max-width:860px){header.top.cm-s{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(251,246,236,.97)}}html{scroll-padding-top:110px}@media(prefers-reduced-motion:reduce){header.top{transition:none}}";
  document.head.appendChild(sx);
  var an=0;function sc(){an=0;var on=scrollY>24;HD.classList.toggle("cm-s",on);if(on){if(HD.dataset.t0===undefined)HD.dataset.t0=HD.style.getPropertyValue("top");var AK=document.getElementById("aktion");HD.style.setProperty("top",(AK&&!document.documentElement.classList.contains("aktion-aus")&&getComputedStyle(AK).display!=="none"?AK.offsetHeight:0)+"px","important")}else if(HD.dataset.t0!==undefined){if(parseFloat(HD.dataset.t0))HD.style.setProperty("top",HD.dataset.t0,"important");else HD.style.removeProperty("top");delete HD.dataset.t0}}
  addEventListener("scroll",function(){if(!an)an=requestAnimationFrame(sc)},{passive:true});addEventListener("resize",function(){if(!an)an=requestAnimationFrame(sc)});sc();
}

})();
/* Scroll-Reveal neu: Karten/Buecher kippen von unten ein (mit Unschaerfe), Text steigt weich auf (mit leichter Unschaerfe). Greift auf die vorhandene Klasse .rv/.in zu. */
(function(){
"use strict";
var K=".buch,.paket,.einstieg,.gift,.why,.b";
var c="@media(prefers-reduced-motion:no-preference){"+
"html .rv{opacity:0;transform:translateY(20px);filter:blur(3px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1),filter .7s cubic-bezier(.2,.7,.2,1)}"+
"html .rv.in{opacity:1;transform:none;filter:none}"+
"html .rv:is("+K+"){transform:perspective(900px) translateY(40px) rotateX(-12deg) scale(.97);transform-origin:50% 100%;filter:blur(5px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.8,.25,1),filter .7s cubic-bezier(.2,.7,.2,1)}"+
"html .rv.in:is("+K+"){transform:none;filter:none}}";
var st=document.createElement("style");st.textContent=c;document.head.appendChild(st);
})();
(function(){
"use strict";
/* Ruhe-Modus: Aktionszeile ohne Countdown-Text ("Endet in ..."), kein Zeitdruck */
if(!document.documentElement.classList.contains("ruhe"))return;
function ruhig(){var a=document.getElementById("aktion");if(!a)return;var sp=a.querySelector("span");if(!sp)return;
  [].slice.call(sp.childNodes).forEach(function(n){if(n.nodeType===3&&/Endet in|Ends in|Termina en|Termina tra|Se termine dans|Endet/.test(n.textContent))n.textContent=n.textContent.replace(/\s*(Endet in|Ends in|Termina en|Termina tra|Se termine dans)\s*/,"")})}
ruhig();setTimeout(ruhig,800);
})();
(function(){
"use strict";
/* Handy: Tannenbaum deutlich kleiner (weniger dominant). Etwas groesserer Tippbereich fuer die zwei Knoepfe. */
var st=document.createElement("style");
st.textContent="@media(max-width:700px){#cartae-hinweis-k.nb{zoom:.5!important;margin:0 auto -6px!important}#cartae-hinweis-k.nb a::after{content:'';position:absolute;left:-12px;right:-12px;top:-4px;bottom:-4px}}";
document.head.appendChild(st);
})();
(function(){
"use strict";
/* Buecher nebeneinander: Titel, Vorteile, Bild-/Preiszeile gleich hoch, damit Probeseiten und Knoepfe auf einer Linie stehen. Nur bei nebeneinanderliegenden Spalten. */
var SEL=[".eyebrow-b",".titel-b",".fig",".vorteile",".proseite",".blick"];
function gleich(){
  var bs=[].slice.call(document.querySelectorAll("#buch article.buch"));if(bs.length<2)return;
  SEL.forEach(function(s){bs.forEach(function(b){var e=b.querySelector(".blatt "+s);if(e)e.style.minHeight=""})});
  var tops=bs.map(function(b){return b.offsetTop});
  if(Math.max.apply(null,tops)-Math.min.apply(null,tops)>8)return; /* untereinander: nichts tun */
  SEL.forEach(function(s){var es=bs.map(function(b){return b.querySelector(".blatt "+s)}).filter(Boolean);if(es.length<2)return;
    var m=Math.max.apply(null,es.map(function(e){return e.offsetHeight}));es.forEach(function(e){e.style.minHeight=Math.ceil(m)+"px"})});
}
var t=0;function spaeter(){clearTimeout(t);t=setTimeout(gleich,120)}
addEventListener("resize",spaeter);addEventListener("load",spaeter);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(spaeter);
setTimeout(gleich,300);setTimeout(gleich,1500);
})();
(function(){
"use strict";
/* Desktop: Tannenbaum kleiner und naeher an den Tageskarten (vorher zoom .9, 64 px Abstand) */
var st=document.createElement("style");
st.textContent="@media(min-width:701px){#cartae-hinweis-k.fk{zoom:.68!important;left:calc(100% - 116px)!important}}";
document.head.appendChild(st);
})();
/* Zurueck-Knopf: kommt man vom Horoskop (#zurueck=zeichen), fuehrt der vorhandene Startseiten-Knopf zurueck zum Horoskop */
(function(){var m=/^#zurueck=([a-z]+)$/.exec(location.hash);if(!m)return;var b=document.querySelector("a.homebtn");if(!b)return;
var P={de:["/horoskop/","← Zurück zum Horoskop"],en:["/en/horoscope/","← Back to the horoscope"],es:["/es/horoscopo/","← Volver al horóscopo"],it:["/it/oroscopo/","← Torna all\x27oroscopo"],fr:["/fr/horoscope/","← Retour à l\x27horoscope"]}[document.documentElement.lang||"de"];
if(!P)return;b.href=P[0]+"#"+m[1];b.textContent=P[1]})();
/* Handy-Menue: bei vielen Eintraegen nicht oben abschneiden (Safari), scrollbar, kompakter */
(function(){var st=document.createElement("style");
st.textContent="@media(max-width:860px){.top nav{justify-content:safe center!important;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:92px 0 36px;height:100vh;height:100dvh}.top nav a,.top nav a:nth-child(n){font-size:1.7rem!important;padding:7px 0!important}.top nav a[hreflang]{font-size:1.15rem!important;padding:6px 0!important}}";
document.head.appendChild(st)})();
/* Handy-Menue: Liste beginnt unter der Kopfzeile (Aktionsleiste + Logo), egal wie hoch die Leiste ist */
(function(){var h=document.querySelector("header.top"),n=h&&h.querySelector("nav");if(!h||!n)return;
function pad(){if(innerWidth>860){n.style.paddingTop="";return}var r=h.getBoundingClientRect();n.style.paddingTop=Math.max(92,Math.round(r.bottom+10))+"px"}
new MutationObserver(pad).observe(h,{attributes:true,attributeFilter:["class"]});addEventListener("resize",pad);addEventListener("scroll",function(){if(h.classList.contains("offen"))pad()},{passive:true});pad()})();
/* Menuepunkt Horoskop: goldene Pille wie Lernen */
(function(){var st=document.createElement("style");var a=["/horoskop/","/horoscope/","/horoscopo/","/oroscopo/"].map(function(x){return ".top nav a[href$=\""+x+"\"]"});
st.textContent=a.join(",")+"{background:#D4AE5E;border-color:#B8892A;color:#1E3328;font-weight:600;box-shadow:0 2px 10px rgba(184,137,42,.45)}"+a.map(function(x){return x+":hover"}).join(",")+"{background:#DDB767;border-color:#B8892A}@media(max-width:860px){"+a.join(",")+"{background:transparent!important;box-shadow:none!important;border-color:transparent!important;font-weight:500!important}}";
document.head.appendChild(st)})();
/* Handy-Menue: Flaggen nebeneinander, grosse Tippflaechen */
(function(){var st=document.createElement("style");
st.textContent="@media(max-width:860px){.top nav{flex-direction:row!important;flex-wrap:wrap;align-content:safe center;justify-content:center!important;gap:0 6px!important}.top nav a:not([hreflang]),.top nav a:not([hreflang]):nth-child(n){flex:0 0 100%;text-align:center}.top nav a[hreflang],.top nav a[hreflang]:nth-child(n){flex:0 0 auto;min-width:64px;min-height:52px;padding:14px 12px!important;text-align:center;display:flex!important;align-items:center;justify-content:center;font-size:1.5rem!important;margin-top:14px!important}}";
document.head.appendChild(st)})();
/* Handy-Menue offen: schwebende Knoepfe (Umfrage) ausblenden, sie verdecken die Flaggen */
(function(){var st=document.createElement("style");st.textContent="body:has(.top.offen) .cu-knopf,body:has(.top.offen) #cartae-silv,body:has(.top.offen) #cartae-hinweis-k{opacity:0!important;pointer-events:none!important}";document.head.appendChild(st)})();
