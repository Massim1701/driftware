(function () {
  if (document.getElementById("cartae-moses")) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: { t: "Neu: Das 6. und 7. Buch Moses, kommentiert", l: "PDF und Taschenbuch ansehen", u: "/moses/" },
    en: { t: "New: The 6th and 7th Books of Moses, annotated", l: "See the PDF and paperback", u: "/en/moses/" }
  }[L];
  if (!T || location.pathname.indexOf("/moses/") !== -1) return;
  var bar = document.createElement("div");
  bar.id = "cartae-moses";
  bar.setAttribute("role", "note");
  bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;justify-content:center;padding:8px 14px;background:#0c0c10;color:#e6c978;font:500 15px/1.3 'Iowan Old Style',Palatino,Georgia,serif;text-align:center;border-bottom:1px solid rgba(230,201,120,.4)";
  var s = document.createElement("span"); s.textContent = T.t;
  var a = document.createElement("a"); a.href = T.u + "?utm_source=hinweis"; a.textContent = T.l + " →";
  a.style.cssText = "color:#0c0c10;background:#e6c978;padding:4px 14px;border-radius:999px;text-decoration:none;font-weight:600;white-space:nowrap";
  bar.appendChild(s); bar.appendChild(a);
  document.body.insertBefore(bar, document.body.firstChild);
})();
