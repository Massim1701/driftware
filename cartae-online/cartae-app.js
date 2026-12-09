(function () {
  if (document.getElementById("cartae-app-hinweis")) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: { n: "Neu:", t: "Cartae App", p: "/app/" },
    en: { n: "New:", t: "Cartae app", p: "/en/app/" },
    es: { n: "Nuevo:", t: "app Cartae", p: "/es/app/" },
    it: { n: "Novità:", t: "app Cartae", p: "/it/app/" },
    fr: { n: "Nouveau :", t: "appli Cartae", p: "/fr/app/" }
  };
  var x = T[L] || T.de;
  if (location.pathname.replace(/\/+$/, "") === x.p.replace(/\/+$/, "")) return; // nicht auf der App-Seite selbst
  var st = document.createElement("style");
  st.textContent =
    "#cartae-app-hinweis{display:inline-flex;align-items:center;gap:7px;box-sizing:border-box;margin:0 auto 0 14px;padding:6px 13px 6px 10px;border-radius:999px;background:#DCE8DF;border:1px solid #46705A;color:#1F4130;font:600 13px/1.2 ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;text-decoration:none;white-space:nowrap;letter-spacing:0;transition:background .2s,transform .2s}" +
    "#cartae-app-hinweis:hover,#cartae-app-hinweis:focus-visible{background:#BCD2C3}#cartae-app-hinweis:active{transform:scale(.97)}" +
    "#cartae-app-hinweis svg{flex:none}#cartae-app-hinweis b{font-weight:700;color:#385C49}" +
    "#cartae-app-hinweis.fix{position:fixed;left:12px;top:12px;z-index:50;margin:0;box-shadow:0 4px 14px rgba(31,43,37,.16)}" +
    "@media (max-width:640px){#cartae-app-hinweis{margin-left:8px;padding:5px 10px 5px 8px;font-size:12px}#cartae-app-hinweis b{display:none}}";
  document.head.appendChild(st);
  var a = document.createElement("a");
  a.id = "cartae-app-hinweis";
  a.href = x.p;
  a.innerHTML = '<svg viewBox="0 0 16 22" width="11" height="15" aria-hidden="true" focusable="false"><rect x="1" y="1" width="14" height="20" rx="3" fill="none" stroke="#1F4130" stroke-width="1.6"/><circle cx="8" cy="17.5" r="1.1" fill="#1F4130"/></svg><span><b>' + x.n + "</b> " + x.t + "</span>";
  var brand = document.querySelector("header .brand") || document.querySelector(".brand");
  if (brand && brand.parentNode) brand.parentNode.insertBefore(a, brand.nextSibling);
  else { a.className = "fix"; document.body.appendChild(a); }
})();
