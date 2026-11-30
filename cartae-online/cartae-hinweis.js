(function () {
  if (document.getElementById("cartae-hinweis")) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: { t: "Lenormand- und Tarotkarten sind gratis", a: "Lenormand ausdrucken", b: "Tarot ausdrucken", pa: "/lenormand/", pb: "/Tarot/" },
    en: { t: "Lenormand and Tarot cards are free", a: "Print Lenormand", b: "Print Tarot", pa: "/lenormand/en/", pb: "/Tarot/en/" },
    es: { t: "Las cartas de Lenormand y Tarot son gratis", a: "Imprimir Lenormand", b: "Imprimir Tarot", pa: "/lenormand/es/", pb: "/Tarot/es/" },
    it: { t: "Le carte Lenormand e Tarocchi sono gratis", a: "Stampa Lenormand", b: "Stampa Tarocchi", pa: "/lenormand/it/", pb: "/Tarot/it/" },
    fr: { t: "Les cartes Lenormand et Tarot sont gratuites", a: "Imprimer Lenormand", b: "Imprimer Tarot", pa: "/lenormand/fr/", pb: "/Tarot/fr/" }
  };
  var x = T[L] || T.de;
  var fan = document.getElementById("faecher");
  if (fan) {
    var st = document.createElement("style");
    st.textContent =
      "#cartae-hinweis-k{position:absolute;z-index:6;left:calc(100% + 26px);top:50%;transform:translateY(-50%);width:248px;box-sizing:border-box;background:rgba(251,246,236,.94);color:#1F4130;border:1px solid #BCD2C3;border-radius:14px;padding:16px 18px;text-align:left;box-shadow:0 6px 20px rgba(31,43,37,.12);font-family:inherit}" +
      "#cartae-hinweis-k b{display:block;font-size:17px;line-height:1.3;margin-bottom:12px;font-weight:700}" +
      "#cartae-hinweis-k a{display:block;background:#46705A;color:#fff;text-decoration:none;font-weight:600;font-size:15px;text-align:center;border-radius:99px;padding:9px 12px;margin-top:8px}" +
      "#cartae-hinweis-k a:hover,#cartae-hinweis-k a:focus-visible{background:#1F4130}" +
      "#cartae-hinweis-k.nb{position:static;transform:none;margin:0 auto clamp(18px,3vw,30px);width:min(320px,88vw);text-align:center}";
    document.head.appendChild(st);
    var k = document.createElement("div");
    k.id = "cartae-hinweis-k";
    k.setAttribute("role", "note");
    var kb = document.createElement("b");
    kb.textContent = x.t;
    var ka = document.createElement("a"); ka.href = x.pa; ka.textContent = x.a;
    var kc = document.createElement("a"); kc.href = x.pb; kc.textContent = x.b;
    k.appendChild(kb); k.appendChild(ka); k.appendChild(kc);
    var mq = window.matchMedia("(max-width:1180px)");
    function place() {
      if (mq.matches) { k.className = "nb"; fan.parentNode.insertBefore(k, fan.nextSibling); }
      else { k.className = ""; fan.appendChild(k); }
    }
    place();
    if (mq.addEventListener) mq.addEventListener("change", place); else mq.addListener(place);
    return;
  }
  var css = document.createElement("style");
  css.textContent =
    "#cartae-hinweis{box-sizing:border-box;width:100%;background:#1F4130;color:#F3F5F1;text-align:center;padding:9px 16px;font:600 15px/1.4 inherit;font-family:inherit;display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:center;align-items:center;position:relative;z-index:30}" +
    "#cartae-hinweis a{background:#F3F5F1;color:#1F4130;text-decoration:none;font-weight:700;border-radius:99px;padding:3px 14px;white-space:nowrap}" +
    "#cartae-hinweis a:hover,#cartae-hinweis a:focus-visible{background:#DCE8DF}";
  document.head.appendChild(css);
  var bar = document.createElement("div");
  bar.id = "cartae-hinweis";
  bar.setAttribute("role", "note");
  var s = document.createElement("span");
  s.textContent = x.t + ":";
  var a = document.createElement("a");
  a.href = x.pa; a.textContent = x.a;
  var b = document.createElement("a");
  b.href = x.pb; b.textContent = x.b;
  bar.appendChild(s); bar.appendChild(a); bar.appendChild(b);
  document.body.insertBefore(bar, document.body.firstChild);
  // Seitenkopf, der absolut ueber dem Hero liegt, unter den Balken schieben
  function nudge() {
    var top = document.querySelector(".top");
    if (top && getComputedStyle(top).position === "absolute") top.style.top = bar.offsetHeight + "px";
  }
  nudge();
  window.addEventListener("resize", nudge);
  window.addEventListener("load", nudge);
})();
