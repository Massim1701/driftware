// Impressum auf cartae.online: Rücklink führt zu Cartae statt zu Driftware (Text kommt aus gemeinsamer Quelle)
(function () {
  if (location.pathname !== "/impressum.html") return;
  function fix() {
    var a = document.querySelector("a.back");
    if (!a) return;
    var m = (document.referrer || "").match(/^https?:\/\/cartae\.online\/(en|es|it|fr)(\/|$)/);
    var lang = m ? m[1] : "de";
    var T = { de: "← Zurück zu Cartae", en: "← Back to Cartae", es: "← Volver a Cartae", it: "← Torna a Cartae", fr: "← Retour à Cartae" };
    a.href = lang === "de" ? "/" : "/" + lang + "/";
    a.textContent = T[lang];
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix); else fix();
})();
(function () {
  if (document.getElementById("cartae-hinweis")) return;
  // Weihnachtsaktion: bis einschliesslich 27.12.2026, danach zeigt das Skript nichts mehr an
  if (Date.now() >= Date.parse("2026-12-28T00:00:00+01:00")) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: { z: "Bis 27.12.", g: "Gratis", t: "Tarot und Lenormand zum Download", a: "Lenormand", b: "Tarot", pa: "/lenormand/", pb: "/Tarot/" },
    en: { z: "Until Dec 27", g: "Free", t: "Tarot and Lenormand to download", a: "Lenormand", b: "Tarot", pa: "/lenormand/en/", pb: "/Tarot/en/" },
    es: { z: "Hasta el 27/12", g: "Gratis", t: "Tarot y Lenormand para descargar", a: "Lenormand", b: "Tarot", pa: "/lenormand/es/", pb: "/Tarot/es/" },
    it: { z: "Fino al 27/12", g: "Gratis", t: "Tarocchi e Lenormand da scaricare", a: "Lenormand", b: "Tarocchi", pa: "/lenormand/it/", pb: "/Tarot/it/" },
    fr: { z: "Jusqu\u2019au 27/12", g: "Gratuit", t: "Tarot et Lenormand à télécharger", a: "Lenormand", b: "Tarot", pa: "/lenormand/fr/", pb: "/Tarot/fr/" }
  };
  var TREE = '<svg viewBox="0 0 32 38" width="__W__" height="__H__" aria-hidden="true" focusable="false"><path d="M16 9 7 21h4.5L5 30h22l-6.5-9H25z" fill="#2F6B4F"/><rect x="14" y="30" width="4" height="5" rx="1" fill="#1F4130"/><path d="M16 1.5l1.7 3.9 4.1.4-3.1 2.7.9 4-3.6-2.1-3.6 2.1.9-4-3.1-2.7 4.1-.4z" fill="#C9A24A"/></svg>';
  var BAUM = '<svg class="baum" viewBox="0 0 320 440" aria-hidden="true" focusable="false">' +
      '<polygon points="100,240 220,240 306,400 14,400" fill="#1F4130"/>' +
      '<polygon points="120,130 200,130 278,290 42,290" fill="#285C43"/>' +
      '<polygon points="152,40 168,40 238,166 82,166" fill="#2F6B4F"/>' +
      '<rect x="142" y="400" width="36" height="34" rx="2" fill="#16301F"/>' +
      '<circle cx="112" cy="152" r="8" fill="#C23B30"/><circle cx="109.2" cy="149.2" r="2.1" fill="#fff" opacity=".5"/><rect x="109.5" y="141" width="5" height="3.2" rx="1" fill="#C9A24A"/><circle cx="208" cy="150" r="7" fill="#D9B35A"/><circle cx="205.6" cy="147.6" r="1.8" fill="#fff" opacity=".5"/><rect x="205.5" y="140" width="5" height="3.2" rx="1" fill="#C9A24A"/><circle cx="78" cy="278" r="9" fill="#C23B30"/><circle cx="74.8" cy="274.9" r="2.3" fill="#fff" opacity=".5"/><rect x="75.5" y="266" width="5" height="3.2" rx="1" fill="#C9A24A"/><circle cx="246" cy="272" r="8" fill="#D9B35A"/><circle cx="243.2" cy="269.2" r="2.1" fill="#fff" opacity=".5"/><rect x="243.5" y="261" width="5" height="3.2" rx="1" fill="#C9A24A"/><circle cx="46" cy="386" r="9" fill="#C23B30"/><circle cx="42.9" cy="382.9" r="2.3" fill="#fff" opacity=".5"/><rect x="43.5" y="374" width="5" height="3.2" rx="1" fill="#C9A24A"/><circle cx="282" cy="384" r="8" fill="#D9B35A"/><circle cx="279.2" cy="381.2" r="2.1" fill="#fff" opacity=".5"/><rect x="279.5" y="373" width="5" height="3.2" rx="1" fill="#C9A24A"/><circle cx="122" cy="392" r="8" fill="#D9B35A"/><circle cx="119.2" cy="389.2" r="2.1" fill="#fff" opacity=".5"/><rect x="119.5" y="381" width="5" height="3.2" rx="1" fill="#C9A24A"/><circle cx="204" cy="392" r="9" fill="#C23B30"/><circle cx="200.8" cy="388.9" r="2.3" fill="#fff" opacity=".5"/><rect x="201.5" y="380" width="5" height="3.2" rx="1" fill="#C9A24A"/>' +
      '<path d="M160 0l6.2 14.2 15.3 1.5-11.5 10 3.4 15-13.4-7.8-13.4 7.8 3.4-15-11.5-10 15.3-1.5z" fill="#C9A24A"/></svg>'
  var x = T[L] || T.de;
  function addCss(t) { var st = document.createElement("style"); st.textContent = t; document.head.appendChild(st); }

  // Tannenbaum (gross): Gratis, Zeile, Datum-Schild, zwei Knoepfe
  function makeTree(cls) {
    var k = document.createElement("div");
    k.id = "cartae-hinweis-k";
    k.className = cls;
    k.setAttribute("role", "note");
    k.innerHTML = BAUM;
    var kz = document.createElement("i"); kz.textContent = x.z;
    var kb = document.createElement("b"); kb.textContent = x.g;
    var kt = document.createElement("span"); kt.textContent = x.t;
    var kc = document.createElement("a"); kc.className = "k1"; kc.href = x.pb; kc.textContent = x.b;
    var ka = document.createElement("a"); ka.className = "k2"; ka.href = x.pa; ka.textContent = x.a;
    k.appendChild(kz); k.appendChild(kb); k.appendChild(kt); k.appendChild(kc); k.appendChild(ka);
    return k;
  }
  addCss(
    "#cartae-hinweis-k{position:absolute;z-index:6;width:320px;height:440px;font-family:inherit;color:#F3F5F1;text-align:center;filter:drop-shadow(0 8px 14px rgba(31,43,37,.18))}" +
    "#cartae-hinweis-k svg.baum{position:absolute;inset:0;width:100%;height:100%}" +
    "#cartae-hinweis-k i{position:absolute;left:50%;top:104px;transform:translateX(-50%);display:block;white-space:nowrap;background:#C23B30;color:#fff;font-style:normal;font-weight:800;font-size:12px;letter-spacing:.06em;text-transform:uppercase;line-height:1;padding:6px 12px;border-radius:99px}" +
    "#cartae-hinweis-k b{position:absolute;left:0;right:0;top:178px;display:block;font-weight:800;font-size:42px;line-height:1;letter-spacing:-.01em;color:#fff}" +
    "#cartae-hinweis-k span{position:absolute;left:68px;right:68px;top:232px;display:block;font-size:14px;line-height:1.3;font-weight:600}" +
    "#cartae-hinweis-k a{position:absolute;left:100px;right:auto;width:120px!important;min-width:0!important;max-width:none!important;box-sizing:border-box;padding:0!important;margin:0!important;height:34px;line-height:34px;background:#F3F5F1;color:#1F4130;text-decoration:none;font-weight:700;font-size:15px;border-radius:99px}" +
    "#cartae-hinweis-k a.k1{top:298px}#cartae-hinweis-k a.k2{top:340px}" +
    "#cartae-hinweis-k a:hover,#cartae-hinweis-k a:focus-visible{background:#DCE8DF}" +
    "#cartae-hinweis-k.fk{left:calc(100% + 64px);top:62%;zoom:.9;transform:translateY(-50%) rotate(-5deg);transform-origin:50% 60%}" +
    "#cartae-hinweis-k.nb{position:relative;left:auto;top:auto;transform:rotate(-3deg);zoom:.72;margin:0 auto 6px}" +
    "#cartae-hinweis-k.sb{display:none;right:22px;top:96px;zoom:.72;transform:rotate(-5deg);transform-origin:50% 50%}" +
    "@media (min-width:1400px){#cartae-hinweis-k.sb{display:block}#cartae-hinweis{display:none!important}}"
  );

  var fan = document.getElementById("faecher") || document.querySelector(".faecher");
  if (fan) {
    // Startseite: Baum neben den Karten, auf schmalen Bildschirmen darunter
    var k = makeTree("fk");
    var mq = window.matchMedia("(max-width:1180px)");
    function place() {
      if (mq.matches) { k.className = "nb"; fan.parentNode.insertBefore(k, fan.nextSibling); }
      else { k.className = "fk"; fan.appendChild(k); }
    }
    place();
    if (mq.addEventListener) mq.addEventListener("change", place); else mq.addListener(place);
    return;
  }

  // Unterseiten: schmaler Balken oben, auf breiten Bildschirmen stattdessen der Baum oben rechts
  addCss(
    "#cartae-hinweis{box-sizing:border-box;width:100%;background:#1F4130;color:#F3F5F1;text-align:center;padding:9px 16px;font:600 15px/1.4 inherit;font-family:inherit;display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:center;align-items:center;position:relative;z-index:30}" +
    "#cartae-hinweis a{background:#F3F5F1;color:#1F4130;text-decoration:none;font-weight:700;border-radius:99px;padding:3px 14px;white-space:nowrap}" +
    "#cartae-hinweis a:hover,#cartae-hinweis a:focus-visible{background:#DCE8DF}"
  );
  var bar = document.createElement("div");
  bar.id = "cartae-hinweis";
  bar.setAttribute("role", "note");
  var s = document.createElement("span");
  var sg = document.createElement("b");
  sg.innerHTML = TREE.replace("__W__", "26").replace("__H__", "31");
  sg.appendChild(document.createTextNode(" " + x.g + " "));
  sg.style.cssText = "font-size:21px;font-weight:800;display:inline-flex;align-items:center;gap:6px;margin-right:4px;vertical-align:middle";
  s.appendChild(sg);
  s.appendChild(document.createTextNode(x.t));
  var a = document.createElement("a");
  a.href = x.pa; a.textContent = x.a;
  var b = document.createElement("a");
  b.href = x.pb; b.textContent = x.b;
  bar.appendChild(s); bar.appendChild(b); bar.appendChild(a);
  document.body.insertBefore(bar, document.body.firstChild);
  document.body.appendChild(makeTree("sb"));
  // Seitenkopf, der absolut ueber dem Hero liegt, unter den Balken schieben
  function nudge() {
    var top = document.querySelector(".top");
    if (top && getComputedStyle(top).position === "absolute") top.style.top = (bar.offsetHeight || 0) + "px";
  }
  nudge();
  window.addEventListener("resize", nudge);
  window.addEventListener("load", nudge);
})();
