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

/* Tageskarte-Anmeldung auf den Kartenseiten (09.12.2026): kompakter Block vor der Fusszeile, gleicher Dienst wie auf der Startseite */
(function () {
  var p = location.pathname;
  if (!/^\/(karten|tarot-karten|en\/lenormand-cards|en\/tarot-cards|es\/cartas-lenormand|es\/cartas-de-tarot|it\/carte-lenormand|it\/carte-dei-tarocchi|fr\/cartes-lenormand|fr\/cartes-de-tarot)(\/|$)/.test(p)) return;
  if (document.getElementById("cartae-kn")) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: { h: "Jeden Morgen eine Karte für dich", t: "Kostenlos per Mail, kurz und warm gelesen aus unseren Büchern. Mit einem Klick wieder abbestellt.", b: "Tageskarte bestellen", ph: "deine@mail.de", n: "Ein Klick in der Bestätigungsmail, dann bist du dabei. Deine Adresse geben wir nie weiter. Mehr in der", d: "Datenschutzerklärung", dp: "/privacy.html", ok: "Fast geschafft. Wir haben dir eine Mail geschickt. Ein Klick darin, und du bist dabei. Schau auch im Spam-Ordner nach.", er: "Das hat nicht geklappt. Bitte prüfe die Adresse.", s: "Wird gesendet …", l: "Deine E-Mail-Adresse" },
    en: { h: "A card for you, every morning", t: "Free by email, read briefly and warmly from our books. One click to unsubscribe.", b: "Get the daily card", ph: "your@mail.com", n: "One click in the confirmation email and you are in. We never pass on your address. More in the", d: "privacy policy", dp: "/en/privacy-policy/", ok: "Almost done. We have sent you an email. One click in it and you are in. Please check your spam folder too.", er: "That did not work. Please check the address.", s: "Sending …", l: "Your email address" },
    es: { h: "Cada mañana, una carta para ti", t: "Gratis por correo, leída con calidez desde nuestros libros. Te das de baja con un clic.", b: "Recibir la carta diaria", ph: "tu@correo.es", n: "Un clic en el correo de confirmación y ya estás dentro. Nunca cedemos tu dirección. Más en la", d: "política de privacidad", dp: "/es/politica-de-privacidad/", ok: "Casi listo. Te hemos enviado un correo. Un clic en él y ya estás dentro. Mira también en la carpeta de spam.", er: "No ha funcionado. Revisa la dirección.", s: "Enviando …", l: "Tu correo electrónico" },
    it: { h: "Ogni mattina una carta per te", t: "Gratis via e-mail, letta con calore dai nostri libri. Ti disiscrivi con un clic.", b: "Ricevi la carta del giorno", ph: "tua@mail.it", n: "Un clic nell'email di conferma e sei dentro. Non cediamo mai il tuo indirizzo. Di più nell'", d: "informativa privacy", dp: "/it/informativa-privacy/", ok: "Quasi fatto. Ti abbiamo inviato un'e-mail. Un clic e sei dentro. Controlla anche la cartella spam.", er: "Non ha funzionato. Controlla l'indirizzo.", s: "Invio in corso …", l: "Il tuo indirizzo e-mail" },
    fr: { h: "Chaque matin, une carte pour toi", t: "Gratuit par e-mail, lu avec chaleur dans nos livres. Un clic pour se désabonner.", b: "Recevoir la carte du jour", ph: "ton@mail.fr", n: "Un clic dans l'e-mail de confirmation et tu es des nôtres. Nous ne transmettons jamais ton adresse. Plus dans la", d: "politique de confidentialité", dp: "/fr/confidentialite/", ok: "Presque fini. Nous t'avons envoyé un e-mail. Un clic et tu es des nôtres. Regarde aussi dans les spams.", er: "Ça n'a pas fonctionné. Vérifie l'adresse.", s: "Envoi …", l: "Ton adresse e-mail" }
  };
  var x = T[L] || T.de;
  var st = document.createElement("style");
  st.textContent =
    "#cartae-kn{background:#1E3328;color:#FBF6EC;padding:28px 20px;margin:32px 0 0;text-align:center;font-family:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif}" +
    "#cartae-kn h2{font-weight:500;font-size:clamp(1.4rem,2.4vw,1.9rem);margin:0 0 8px;color:#FBF6EC}#cartae-kn p{margin:0 auto 12px;max-width:34em;line-height:1.45}" +
    "#cartae-kn form{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;max-width:36em;margin:0 auto}#cartae-kn label{position:absolute;left:-9999px}" +
    "#cartae-kn input[type=email]{flex:1 1 12em;min-height:46px;padding:0 18px;border:0;border-radius:999px;background:#FBF6EC;color:#1E3328;font:inherit;font-size:1.05rem}" +
    "#cartae-kn button{min-height:46px;padding:0 22px;border:0;border-radius:999px;background:#D4AE5E;color:#1E3328;font-weight:600;font-size:1.05rem;font-family:inherit;cursor:pointer}#cartae-kn button[disabled]{opacity:.7;cursor:wait}" +
    "#cartae-kn input:focus-visible,#cartae-kn button:focus-visible{outline:3px solid #D4AE5E;outline-offset:3px}" +
    "#cartae-kn .kn-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}#cartae-kn .kn-n{font-size:.88rem;color:#D9D3C4;margin-top:10px}#cartae-kn .kn-n a{color:#FBF6EC}" +
    "#cartae-kn .kn-m{min-height:1.4em;color:#D4AE5E;font-size:1.1rem;margin-top:10px}";
  document.head.appendChild(st);
  var s = document.createElement("section");
  s.id = "cartae-kn";
  s.setAttribute("aria-labelledby", "cartae-kn-h");
  s.innerHTML = '<h2 id="cartae-kn-h"></h2><p class="kn-t"></p><form action="/news/anmelden" method="post"><label for="cartae-kn-m"></label><input id="cartae-kn-m" type="email" name="email" required autocomplete="email" maxlength="120"><input class="kn-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><input type="hidden" name="lang"><button type="submit"></button></form><p class="kn-m" role="status" aria-live="polite"></p><p class="kn-n"></p>';
  s.querySelector("h2").textContent = x.h;
  s.querySelector(".kn-t").textContent = x.t;
  s.querySelector("label").textContent = x.l;
  s.querySelector("input[type=email]").placeholder = x.ph;
  s.querySelector("input[name=lang]").value = L in T ? L : "de";
  s.querySelector("button").textContent = x.b;
  s.querySelector(".kn-n").innerHTML = x.n + ' <a href="' + x.dp + '#tageskarte-mail"></a>.';
  s.querySelector(".kn-n a").textContent = x.d;
  var f = s.querySelector("form"), m = s.querySelector(".kn-m");
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var b = f.querySelector("button"), t = b.textContent;
    b.disabled = true; b.textContent = x.s;
    fetch(f.action, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        m.textContent = j.ok ? x.ok : (j.msg || x.er);
        if (j.ok) { f.style.display = "none"; s.querySelector(".kn-n").style.display = "none"; } else { b.disabled = false; b.textContent = t; }
      })
      .catch(function () { m.textContent = x.er; b.disabled = false; b.textContent = t; });
  });
  var ft = document.querySelector("footer");
  if (ft && ft.parentNode) ft.parentNode.insertBefore(s, ft); else document.body.appendChild(s);
})();
