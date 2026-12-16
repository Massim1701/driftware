/* Zählt Klicks auf die PDF-Downloads (Lenormand-Seiten). Kein Cookie, keine Personendaten: nur Dateiname, Seite und (falls vorhanden) die Kampagne aus dem Link. */
(function () {
  try {
    var q = new URLSearchParams(location.search), c = q.get("utm_campaign");
    if (c) sessionStorage.setItem("cz_c", c.slice(0, 40));
  } catch (e) {}
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var m = (a.getAttribute("href") || "").match(/([^\/?#]+\.pdf)/i);
    if (!m) return;
    var c = "";
    try { c = sessionStorage.getItem("cz_c") || ""; } catch (x) {}
    var u = "/zz/dl?f=" + encodeURIComponent(m[1]) + "&p=" + encodeURIComponent(location.pathname) + (c ? "&c=" + encodeURIComponent(c) : "");
    try { if (navigator.sendBeacon) navigator.sendBeacon(u); else fetch(u, { method: "POST", keepalive: true }); } catch (x) {}
  }, true);
})();
