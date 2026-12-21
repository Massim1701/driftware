(function () {
  if (document.getElementById("cartae-moses")||document.querySelector("header.top nav#hnav")) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: { t: "Neu: Das 6. und 7. Buch Moses, kommentiert", l: "PDF ansehen", u: "/#moses-drucken" },
    en: { t: "New: The 6th and 7th Books of Moses, annotated", l: "See the PDF", u: "/en/#moses-print" },
    es: { t: "Nuevo: Los libros 6.º y 7.º de Moisés, comentados", l: "Ver el PDF", u: "/es/#moses-imprimir" },
    it: { t: "Novità: I libri 6º e 7º di Mosè, commentati", l: "Vedi il PDF", u: "/it/#moses-stampa" },
    fr: { t: "Nouveau : Les 6ᵉ et 7ᵉ livres de Moïse, commentés", l: "Voir le PDF", u: "/fr/#moses-imprimer" }
  }[L];
  if (!T || false) return;
  var bar = document.createElement("div");
  bar.id = "cartae-moses";
  bar.setAttribute("role", "note");
  bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;justify-content:center;padding:8px 14px;background:#0c0c10;color:#e6c978;font:500 15px/1.3 'Iowan Old Style',Palatino,Georgia,serif;text-align:center;border-bottom:1px solid rgba(230,201,120,.4)";
  var s = document.createElement("span"); s.textContent = T.t;
  var a = document.createElement("a"); a.href = T.u; a.textContent = T.l + " →";
  a.style.cssText = "color:#0c0c10;background:#e6c978;padding:4px 14px;border-radius:999px;text-decoration:none;font-weight:600;white-space:nowrap";
  bar.appendChild(s); bar.appendChild(a);
  document.body.insertBefore(bar, document.body.firstChild);
  // Seitenkopf (.top, absolut ueber dem Hero) unter die Leiste schieben
  function nudge() {
    var top = document.querySelector(".top");
    if (!top || getComputedStyle(top).position !== "absolute") return;
    var h = bar.offsetHeight || 0;
    if (!top.hasAttribute("data-m0")) top.setAttribute("data-m0", parseFloat(getComputedStyle(top).top) || 0);
    top.style.setProperty("top", (parseFloat(top.getAttribute("data-m0")) + h) + "px", "important");
  }
  nudge();
  window.addEventListener("resize", nudge);
  window.addEventListener("load", nudge);
})();
