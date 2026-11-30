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
  var css = document.createElement("style");
  css.textContent =
    "#cartae-hinweis{box-sizing:border-box;width:100%;background:#4a2c1e;color:#f4ead5;text-align:center;padding:9px 16px;font:600 15px/1.4 inherit;font-family:inherit;display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:center;align-items:center;position:relative;z-index:30}" +
    "#cartae-hinweis a{background:#e3b862;color:#3a2214;text-decoration:none;font-weight:700;border-radius:99px;padding:3px 14px;white-space:nowrap}" +
    "#cartae-hinweis a:hover,#cartae-hinweis a:focus-visible{background:#f0cb82}";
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
