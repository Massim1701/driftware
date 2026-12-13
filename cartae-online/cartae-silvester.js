/* Silvester-Banner auf den Startseiten. Zeigt sich nur bis einschliesslich 02.01.2027, danach nichts mehr. */
(function () {
  if (document.getElementById("cartae-silv")) return;
  if (Date.now() >= Date.parse("2027-01-03T00:00:00+01:00")) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: { k: "Silvester", u: "/silvesterbraeuche/", t: "Silvesterbräuche aus aller Welt", s: "25 Rituale für Glück, Liebe und Neubeginn", a: "Silvester-Special: Feuerwerk, 2027" },
    en: { k: "New Year’s Eve", u: "/en/new-years-eve-traditions/", t: "New Year’s Eve around the world", s: "25 rituals for luck, love and new beginnings", a: "New Year’s Eve special: fireworks, 2027" },
    es: { k: "Nochevieja", u: "/es/tradiciones-nochevieja/", t: "Nochevieja en el mundo", s: "25 rituales para la suerte, el amor y nuevos comienzos", a: "Especial de Nochevieja: fuegos artificiales, 2027" },
    it: { k: "Capodanno", u: "/it/tradizioni-capodanno/", t: "Capodanno nel mondo", s: "25 rituali per fortuna, amore e nuovi inizi", a: "Speciale Capodanno: fuochi d’artificio, 2027" },
    fr: { k: "Saint-Sylvestre", u: "/fr/traditions-saint-sylvestre/", t: "La Saint-Sylvestre dans le monde", s: "25 rituels pour la chance, l’amour et les nouveaux départs", a: "Spécial Saint-Sylvestre : feu d’artifice, 2027" }
  };
  var x = T[L] || T.de;
  var BASE = window.CARTAE_SILV_BASE || "/silvesterbraeuche/clip/";
  var st = document.createElement("style");
  st.textContent =
    "#cartae-silv{display:block;position:relative;overflow:hidden;background:#0B1233;color:#F6F0DE;text-decoration:none;font-family:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;width:100%;max-width:420px;height:110px;margin:0 0 14px;z-index:3;border-radius:999px}" +
    "#cartae-silv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block}" +
    "#cartae-silv .si{position:absolute;left:0;right:0;bottom:0;padding:8px 18px;background:rgba(7,11,34,.62);text-align:center}" +
    "#cartae-silv b{display:block;font-size:1.9rem;line-height:.95;color:#E6C36A;letter-spacing:.02em;font-weight:700}" +
    "#cartae-silv span{display:block;font-size:1rem;line-height:1.25}" +
    "#cartae-silv .sk{display:none}.hero-neu>#cartae-silv .sk{display:block}.hero-neu>#cartae-silv .stt{display:none}#cartae-silv:hover b{color:#fff}#cartae-silv:focus-visible{outline:3px solid #E6C36A;outline-offset:2px}" +
    "@media(min-width:900px){.hero-neu>#cartae-silv{position:absolute;left:clamp(14px,2vw,32px);top:21%;width:clamp(150px,13vw,200px);height:clamp(150px,13vw,200px);margin:0;border-radius:50%;}.hero-neu>#cartae-silv .si{padding:14px 10px 20px}.hero-neu>#cartae-silv span{font-size:.9rem}.hero-neu>#cartae-silv b{font-size:1.7rem}}" +
    "#cartae-silv.oben{max-width:none;height:clamp(110px,14vw,170px);margin:0}";
  document.head.appendChild(st);
  var a = document.createElement("a");
  a.id = "cartae-silv"; a.href = x.u + "?utm_source=startseite&utm_medium=banner&utm_campaign=silvester2027"; a.setAttribute("aria-label", x.t + " – " + x.s);
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var v = document.createElement("img");
  v.src = BASE + (reduce ? "ban-sq.jpg" : "ban.gif"); v.alt = ""; v.width = 240; v.height = 240; v.decoding = "async";
  a.appendChild(v);
  var d = document.createElement("div"); d.className = "si";
  d.innerHTML = "<b>2027</b><span class=\"sk\">" + x.k + "</span><span class=\"stt\">" + x.t + "</span>";
  a.appendChild(d);
  function put() {
    var hero = document.querySelector(".hero-neu");
    if (hero) { var hz = hero.querySelector(".hintzeile"); hero.insertBefore(a, hz || hero.firstChild); }
    else { a.className = "oben"; var ref = document.getElementById("aktion"); if (ref && ref.parentNode) ref.parentNode.insertBefore(a, ref.nextSibling); else document.body.insertBefore(a, document.body.firstChild); }
  }
  if (document.body) put(); else document.addEventListener("DOMContentLoaded", put);
})();
