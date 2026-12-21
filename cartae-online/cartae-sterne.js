/* Sterne-Voting (21.12.2026): kleines Fenster unten links, einmal pro Besucher. Stimme = Beacon /zz/stern (nur Protokollzeile), Auswertung kommt aus /zz/sterne.json. Kein Cookie. */
(function () {
  var LIVE = false; // false = nur sichtbar mit ?sterne=1 (Test); true = fuer alle
  var p = location.pathname.replace(/\/+$/, "");
  if (!/^(\/(en|es|it|fr))?$/.test(p)) return;
  var K = "cartae.sterne", T0 = Date.now();
  try {
    if (/[?&]sterne=1/.test(location.search)) { localStorage.setItem(K + ".t", "1"); localStorage.removeItem(K); }
    if (/[?&]sterne=0/.test(location.search)) localStorage.removeItem(K + ".t");
    if (localStorage.getItem(K)) return;
    if (!LIVE && !localStorage.getItem(K + ".t")) return;
  } catch (e) { return; }
  if (navigator.webdriver) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var TX = {
    de: { h: "Gefällt dir Cartae?", s: "Ein Klick genügt, ohne Anmeldung.", d: "Danke für deine Stimme!", w: "Das freut uns. Schön, dass du da bist.", v: "von 5", c: "Schließen", st: ["1 Stern", "2 Sterne", "3 Sterne", "4 Sterne", "5 Sterne"], g: "Sterne von 1 bis 5" },
    en: { h: "Do you like Cartae?", s: "One click is enough, no sign-up.", d: "Thank you for your vote!", w: "We are glad you are here.", v: "out of 5", c: "Close", st: ["1 star", "2 stars", "3 stars", "4 stars", "5 stars"], g: "Stars from 1 to 5" },
    es: { h: "¿Te gusta Cartae?", s: "Basta un clic, sin registrarte.", d: "¡Gracias por tu voto!", w: "Nos alegra que estés aquí.", v: "de 5", c: "Cerrar", st: ["1 estrella", "2 estrellas", "3 estrellas", "4 estrellas", "5 estrellas"], g: "Estrellas de 1 a 5" },
    it: { h: "Ti piace Cartae?", s: "Basta un clic, senza registrazione.", d: "Grazie per il tuo voto!", w: "Siamo felici che tu sia qui.", v: "su 5", c: "Chiudi", st: ["1 stella", "2 stelle", "3 stelle", "4 stelle", "5 stelle"], g: "Stelle da 1 a 5" },
    fr: { h: "Cartae vous plaît ?", s: "Un clic suffit, sans inscription.", d: "Merci pour votre vote !", w: "Nous sommes heureux que vous soyez là.", v: "sur 5", c: "Fermer", st: ["1 étoile", "2 étoiles", "3 étoiles", "4 étoiles", "5 étoiles"], g: "Étoiles de 1 à 5" }
  };
  var x = TX[L] || TX.de, ev = "", box, done = 0;
  ["scroll", "touchstart", "pointermove", "keydown", "click"].forEach(function (n) {
    addEventListener(n, function (e) { if (e.isTrusted !== false && !ev) { ev = n; pruefen(); } }, { passive: true, once: true });
  });
  addEventListener("scroll", function () { pruefen(); }, { passive: true });
  function pruefen() {
    if (box || !ev || document.visibilityState === "hidden") return;
    var h = document.documentElement, f = (scrollY + innerHeight) / Math.max(h.scrollHeight, 1);
    if (Date.now() - T0 >= 20000 || f >= 0.5) zeigen(); else setTimeout(pruefen, 1000);
  }
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2 6.4 20.2l1.1-6.3L2.9 9.5l6.3-.9z"/></svg>';
  function zeigen() {
    if (box) return;
    var st = document.createElement("style");
    st.textContent =
      "#cartae-sterne{position:fixed;left:18px;bottom:18px;z-index:45;width:300px;max-width:calc(100vw - 36px);box-sizing:border-box;padding:20px 20px 16px;text-align:center;background:#FBF6EC;color:#1E3328;border:1px solid #D9CDB0;border-radius:16px;box-shadow:0 14px 40px -10px rgba(30,51,40,.35);font-family:'Iowan Old Style','Palatino Linotype',Palatino,'Book Antiqua',Georgia,serif;animation:cs-ein .6s cubic-bezier(.2,.8,.2,1)}" +
      "@keyframes cs-ein{from{transform:translateY(calc(100% + 40px))}}#cartae-sterne.cs-aus{transform:translateY(calc(100% + 40px));transition:transform .45s cubic-bezier(.5,0,.75,0)}" +
      "#cartae-sterne h2{margin:0 0 4px;font-size:1.15rem;font-weight:600;padding:0 18px;line-height:1.25}" +
      "#cartae-sterne .cs-s{margin:0 0 12px;color:#5d6a60;font-size:.88rem;line-height:1.35}" +
      "#cartae-sterne .cs-x{all:unset;position:absolute;top:8px;right:10px;width:30px;height:30px;display:grid;place-items:center;cursor:pointer;color:#5d6a60;font-size:1.3rem;line-height:1;border-radius:8px}" +
      "#cartae-sterne .cs-x:hover{background:#F3EBD8}#cartae-sterne .cs-x:focus-visible,#cartae-sterne .cs-r button:focus-visible{outline:2px solid #1E3328;outline-offset:2px}" +
      "#cartae-sterne .cs-r{display:inline-flex;gap:4px}#cartae-sterne .cs-r button{all:unset;cursor:pointer;width:40px;height:40px;display:grid;place-items:center;border-radius:10px;transition:transform .15s}" +
      "#cartae-sterne .cs-r button:hover{transform:translateY(-2px)}#cartae-sterne svg{width:30px;height:30px;fill:none;stroke:#D4AE5E;stroke-width:1.6;stroke-linejoin:round}#cartae-sterne .cs-r button.v svg{fill:#D4AE5E}" +
      "#cartae-sterne .cs-n{font-size:2.2rem;line-height:1;margin:10px 0 2px;font-weight:600}#cartae-sterne .cs-n small{font-size:1rem;color:#5d6a60;font-weight:400}" +
      "#cartae-sterne .cs-b{margin:12px auto 0;text-align:left}#cartae-sterne .cs-b div{display:grid;grid-template-columns:28px 1fr;align-items:center;gap:10px;font-size:.8rem;margin:4px 0;color:#5d6a60}" +
      "#cartae-sterne .cs-b i{display:block;height:7px;border-radius:99px;background:#E6DAB9;overflow:hidden}#cartae-sterne .cs-b b{display:block;height:100%;background:#D4AE5E;border-radius:99px}" +
      "@media(max-width:640px){#cartae-sterne{left:10px;bottom:10px;width:auto;max-width:calc(100vw - 20px);right:10px;padding:14px 14px 10px}}" +
      "@media(prefers-reduced-motion:reduce){#cartae-sterne{animation:none}#cartae-sterne.cs-aus{transition:none}}";
    document.head.appendChild(st);
    box = document.createElement("section");
    box.id = "cartae-sterne"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", x.h);
    box.innerHTML = '<button class="cs-x" type="button" aria-label="' + x.c + '">×</button><h2>' + x.h + '</h2><p class="cs-s">' + x.s + '</p><div class="cs-r" role="group" aria-label="' + x.g + '"></div>';
    var r = box.querySelector(".cs-r");
    function mal(n) { [].forEach.call(r.children, function (b) { b.classList.toggle("v", +b.dataset.n <= n); }); }
    for (var i = 1; i <= 5; i++) {
      var b = document.createElement("button"); b.type = "button"; b.dataset.n = i; b.innerHTML = STAR; b.setAttribute("aria-label", x.st[i - 1]); r.appendChild(b);
    }
    r.addEventListener("mouseover", function (e) { var b = e.target.closest("button"); if (b) mal(+b.dataset.n); });
    r.addEventListener("mouseleave", function () { mal(0); });
    r.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) abgeben(+b.dataset.n); });
    box.querySelector(".cs-x").addEventListener("click", function () { merken(); weg(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.parentNode) { merken(); weg(); } });
    document.body.appendChild(box);
  }
  function weg() { if (!box || !box.parentNode) return; box.classList.add("cs-aus"); var b = box; setTimeout(function () { if (b.parentNode) b.remove(); }, 480); }
  function merken() { try { localStorage.setItem(K, "1"); } catch (e) {} }
  function abgeben(n) {
    if (done) return; done = 1; merken();
    var u = "/zz/stern?n=" + n + "&l=" + L + "&e=" + ev + "&s=" + Math.round((Date.now() - T0) / 1000);
    try { if (navigator.sendBeacon) navigator.sendBeacon(u); else fetch(u, { method: "POST", keepalive: true }); } catch (e) {}
    var inner = '<button class="cs-x" type="button" aria-label="' + x.c + '">×</button><h2>' + x.d + '</h2>';
    box.setAttribute("aria-live", "polite");
    fetch("/zz/sterne.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.ok) {
        var bal = "";
        for (var k = 5; k >= 1; k--) bal += "<div><span>" + k + " ★</span><i><b style=\"width:" + Math.max(0, Math.min(100, j.d[k - 1])) + "%\"></b></i></div>";
        box.innerHTML = inner + '<div class="cs-n">' + String(j.avg).replace(".", L === "en" ? "." : ",") + " <small>" + x.v + '</small></div><div class="cs-b">' + bal + "</div>";
      } else box.innerHTML = inner + '<p class="cs-s" style="margin:0">' + x.w + "</p>";
    }).catch(function () { box.innerHTML = inner + '<p class="cs-s" style="margin:0">' + x.w + "</p>"; }).then(function () {
      var c = box.querySelector(".cs-x"); if (c) c.addEventListener("click", weg);
      setTimeout(weg, 2800);
    });
  }
})();
