(function () {
  if (document.getElementById("cartae-hinweis")) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: { g: "Gratis", t: "Tarot und Lenormand zum Download", a: "Lenormand", b: "Tarot", pa: "/lenormand/", pb: "/Tarot/" },
    en: { g: "Free", t: "Tarot and Lenormand to download", a: "Lenormand", b: "Tarot", pa: "/lenormand/en/", pb: "/Tarot/en/" },
    es: { g: "Gratis", t: "Tarot y Lenormand para descargar", a: "Lenormand", b: "Tarot", pa: "/lenormand/es/", pb: "/Tarot/es/" },
    it: { g: "Gratis", t: "Tarocchi e Lenormand da scaricare", a: "Lenormand", b: "Tarocchi", pa: "/lenormand/it/", pb: "/Tarot/it/" },
    fr: { g: "Gratuit", t: "Tarot et Lenormand à télécharger", a: "Lenormand", b: "Tarot", pa: "/lenormand/fr/", pb: "/Tarot/fr/" }
  };
  // Weihnachtsbaum, flach, zwei Gruentoene und goldener Stern
  var TREE = '<svg viewBox="0 0 32 38" width="__W__" height="__H__" aria-hidden="true" focusable="false"><path d="M16 9 7 21h4.5L5 30h22l-6.5-9H25z" fill="#2F6B4F"/><rect x="14" y="30" width="4" height="5" rx="1" fill="#1F4130"/><path d="M16 1.5l1.7 3.9 4.1.4-3.1 2.7.9 4-3.6-2.1-3.6 2.1.9-4-3.1-2.7 4.1-.4z" fill="#C9A24A"/></svg>';
  var x = T[L] || T.de;
  var fan = document.getElementById("faecher");
  if (fan) {
    var st = document.createElement("style");
    st.textContent =
      "#cartae-hinweis-k{position:absolute;z-index:6;left:calc(100% + 26px);top:50%;transform:translateY(-50%);width:248px;box-sizing:border-box;background:rgba(251,246,236,.94);color:#1F4130;border:1px solid #BCD2C3;border-radius:14px;padding:16px 18px;text-align:left;box-shadow:0 6px 20px rgba(31,43,37,.12);font-family:inherit}" +
      "#cartae-hinweis-k b{display:flex;align-items:center;gap:10px;font-weight:800;font-size:40px;line-height:1;letter-spacing:-.01em;color:#1F4130}#cartae-hinweis-k b svg{flex:none}#cartae-hinweis-k span{display:block;font-size:15px;line-height:1.35;margin:8px 0 12px;font-weight:600}" +
      "#cartae-hinweis-k a{display:block;background:#46705A;color:#fff;text-decoration:none;font-weight:600;font-size:15px;text-align:center;border-radius:99px;padding:9px 12px;margin-top:8px}" +
      "#cartae-hinweis-k a:hover,#cartae-hinweis-k a:focus-visible{background:#1F4130}" +
      "#cartae-hinweis-k.nb{position:static;transform:none;margin:0 auto clamp(18px,3vw,30px);width:min(320px,88vw);text-align:center}";
    document.head.appendChild(st);
    var k = document.createElement("div");
    k.id = "cartae-hinweis-k";
    k.setAttribute("role", "note");
    var kb = document.createElement("b");
    kb.innerHTML = TREE.replace("__W__", "42").replace("__H__", "50");
    kb.appendChild(document.createTextNode(x.g));
    var kt = document.createElement("span");
    kt.textContent = x.t;
    var ka = document.createElement("a"); ka.href = x.pa; ka.textContent = x.a;
    var kc = document.createElement("a"); kc.href = x.pb; kc.textContent = x.b;
    k.appendChild(kb); k.appendChild(kt); k.appendChild(kc); k.appendChild(ka);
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
  // Seitenkopf, der absolut ueber dem Hero liegt, unter den Balken schieben
  function nudge() {
    var top = document.querySelector(".top");
    if (top && getComputedStyle(top).position === "absolute") top.style.top = bar.offsetHeight + "px";
  }
  nudge();
  window.addEventListener("resize", nudge);
  window.addEventListener("load", nudge);
})();
