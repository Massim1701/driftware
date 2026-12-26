/* Eine App-Pille oben links (23.12.): beide Apps stehen auf derselben Seite */
(function () {
  var TAROT_LIVE = false; // auf true setzen, sobald Apple die Tarot-App freigegeben hat
  if (document.getElementById("cartae-app-pillen")) return;
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var P = { de: "/app/", en: "/en/app/", es: "/es/app/", it: "/it/app/", fr: "/fr/app/" };
  var p = P[L] || P.de;
  var V = { de: "Ohne Werbung · Ohne Konto · Ohne Abo · Einmalzahlung", en: "No ads · No account · No subscription · Pay once",
    es: "Sin publicidad · Sin cuenta · Sin suscripción · Pago único", it: "Senza pubblicità · Senza account · Senza abbonamento · Paghi una volta",
    fr: "Sans publicité · Sans compte · Sans abonnement · Paiement unique" };
  if (location.pathname.replace(/\/+$/, "") === p.replace(/\/+$/, "")) return; // nicht auf der App-Seite selbst
  var st = document.createElement("style");
  st.textContent =
    "#cartae-app-pillen{display:inline-flex;gap:8px;margin:0 auto 0 14px;vertical-align:middle}" +
    "#cartae-app-pillen a{display:inline-flex;align-items:center;min-height:32px;padding:0 13px;border-radius:999px;border:1px solid;font:600 13px/1.2 ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;text-decoration:none;white-space:nowrap;margin:0;letter-spacing:0;transition:filter .2s,transform .2s}" +
    "#cartae-app-pillen a:hover,#cartae-app-pillen a:focus-visible{filter:brightness(.94)}#cartae-app-pillen a:active{transform:scale(.97)}" +
    "#cartae-app-pillen .t{background:#e4e8f4;border-color:#2f4a7a;color:#1f3157}" +
    "#cartae-app-pillen .t.live{background:#2f4a7a;color:#fff;box-shadow:0 0 0 3px rgba(212,174,94,.65)}" +
    "#cartae-app-pillen .l{background:#DCE8DF;border-color:#46705A;color:#1F4130}" +
    "#cartae-app-pillen.fix{display:flex;margin:0;padding:10px 0 0}body>#cartae-app-pillen.fix{padding:10px 12px 0}" +
    "@media (max-width:640px){#cartae-app-pillen{gap:5px;margin-left:8px}#cartae-app-pillen a{padding:0 9px;font-size:11.5px;min-height:30px}#cartae-app-pillen .w{display:none}}";
  /* Wie auf der Startseite: Gold mit beiden App-Symbolen (26.12.) */
  st.textContent += "#cartae-app-pillen a.l{display:inline-flex!important;align-items:center;gap:6px;background:#D4AE5E!important;border-color:#D4AE5E!important;color:#1b1b14!important}\n#cartae-app-pillen a.l::before{content:\"\";width:22px;height:22px;border-radius:6px;background:url(/img/app/start/icon-lenormand.png) center/cover}\n#cartae-app-pillen a.l::after{content:\"\";width:22px;height:22px;border-radius:6px;background:url(/img/app/start/icon-tarot.png) center/cover}\n@media(max-width:640px){#cartae-app-pillen a.l::before,#cartae-app-pillen a.l::after{display:none}}";
  document.head.appendChild(st);
  var d = document.createElement("span");
  d.id = "cartae-app-pillen";
  d.innerHTML = '<a class="l" href="' + p + '">Apps</a>';
  d.title = V[L] || V.de;
  var brand = document.querySelector("header .brand") || document.querySelector(".brand");
  if (brand && brand.parentNode) brand.parentNode.insertBefore(d, brand.nextSibling);
  else { d.className = "fix"; var m = document.querySelector("main") || document.body; m.insertBefore(d, m.firstChild); }
})();

/* Tageskarte-Anmeldung auf den Kartenseiten (09.12.2026): kompakter Block vor der Fusszeile, gleicher Dienst wie auf der Startseite */
(function () {
  var p = location.pathname;
  if (!/^\/(karten|tarot-karten|en\/lenormand-cards|en\/tarot-cards|es\/cartas-lenormand|es\/cartas-de-tarot|it\/carte-lenormand|it\/carte-dei-tarocchi|fr\/cartes-lenormand|fr\/cartes-de-tarot|Kipper|en\/kipper-cards|es\/cartas-kipper|it\/carte-kipper|fr\/cartes-kipper)(\/|$)/.test(p)) return;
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

/* Einblendung Promo-Codes (14.12.2026): 10 App-Store-Codes per Mail, endet 12.01.2027 oder wenn der Hinweis entfernt wird */
(function () {
  if (document.getElementById("cartae-code")) return;
  if (Date.now() >= Date.parse("2027-01-12T00:00:00+01:00")) return;
  var p = location.pathname;
  if (/\/app\/?$/.test(p) || /(impressum|datenschutz|privacy|widerruf|verkaufsbedingungen|disclaimer|politica|confidentialite|informativa|danke)/i.test(p)) return;
  var KEY = "cartae-code-zu";
  try { var z = parseInt(localStorage.getItem(KEY) || "0", 10); if (z && Date.now() < z) return; } catch (e) {}
  var L = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: { k: "10 Codes zu verschenken", h: "Die Cartae App gratis", t: "Die Lenormand-App für iPhone kostet sonst 2,99 €. Schreib uns eine Mail, wer zuerst kommt, bekommt einen Code.", b: "Code per Mail anfordern", z: "Schließen", s: "Cartae App-Code", m: "Hallo, ich möchte gern einen Cartae-Code.\n\nMein Vorname:\n" },
    en: { k: "10 codes to give away", h: "The Cartae app for free", t: "The Lenormand app for iPhone normally costs €2.99. Send us an email, first come, first served.", b: "Request a code by email", z: "Close", s: "Cartae app code", m: "Hello, I would like a Cartae code.\n\nMy first name:\n" },
    es: { k: "10 códigos de regalo", h: "La app Cartae gratis", t: "La app de Lenormand para iPhone cuesta 2,99 €. Escríbenos un correo, quien llegue primero se lleva un código.", b: "Pedir un código por correo", z: "Cerrar", s: "Código de la app Cartae", m: "Hola, me gustaría recibir un código de Cartae.\n\nMi nombre:\n" },
    it: { k: "10 codici in regalo", h: "L'app Cartae gratis", t: "L'app di Lenormand per iPhone costa 2,99 €. Scrivici un'e-mail, chi arriva prima riceve un codice.", b: "Richiedi un codice via e-mail", z: "Chiudi", s: "Codice app Cartae", m: "Ciao, vorrei un codice Cartae.\n\nIl mio nome:\n" },
    fr: { k: "10 codes à offrir", h: "L'appli Cartae gratuite", t: "L'appli Lenormand pour iPhone coûte 2,99 €. Écris-nous un e-mail, premier arrivé, premier servi.", b: "Demander un code par e-mail", z: "Fermer", s: "Code appli Cartae", m: "Bonjour, je voudrais un code Cartae.\n\nMon prénom :\n" }
  };
  var x = T[L] || T.de;
  var st = document.createElement("style");
  st.textContent =
    "#cartae-code{position:fixed;right:16px;bottom:16px;z-index:40;width:min(340px,calc(100vw - 32px));box-sizing:border-box;padding:18px 20px 18px;border-radius:16px;background:#1E3328;color:#FBF6EC;border:1px solid #D4AE5E;box-shadow:0 12px 36px rgba(0,0,0,.35);font-family:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;transform:translateY(24px);opacity:0;transition:transform .5s cubic-bezier(.2,.7,.2,1),opacity .5s}" +
    "#cartae-code.an{transform:none;opacity:1}" +
    "#cartae-code .ck{font:700 11px/1.2 ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#D4AE5E;margin:0 26px 6px 0}" +
    "#cartae-code h2{font-weight:500;font-size:1.4rem;line-height:1.15;margin:0 0 6px;color:#FBF6EC}" +
    "#cartae-code p{margin:0 0 14px;font-size:.98rem;line-height:1.4;color:#E4DECF}" +
    "#cartae-code a.cb{display:flex;align-items:center;justify-content:center;min-height:46px;padding:0 18px;border-radius:999px;background:#D4AE5E;color:#1E3328;font:600 1rem/1.1 ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;text-decoration:none;text-align:center}" +
    "#cartae-code a.cb:hover{background:#E6C36A}" +
    "#cartae-code button{position:absolute;right:8px;top:8px;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:#FBF6EC;font-size:22px;line-height:1;cursor:pointer}" +
    "#cartae-code button:hover{background:rgba(255,255,255,.12)}" +
    "#cartae-code a:focus-visible,#cartae-code button:focus-visible{outline:3px solid #D4AE5E;outline-offset:2px}" +
    "@media(max-width:640px){#cartae-code{right:10px;left:10px;bottom:10px;width:auto}}" +
    "@media(prefers-reduced-motion:reduce){#cartae-code{transition:none}}";
  document.head.appendChild(st);
  var d = document.createElement("aside");
  d.id = "cartae-code";
  d.setAttribute("aria-labelledby", "cartae-code-h");
  var href = "mailto:info@driftware.online?subject=" + encodeURIComponent(x.s) + "&body=" + encodeURIComponent(x.m);
  d.innerHTML = '<p class="ck"></p><h2 id="cartae-code-h"></h2><p class="ct"></p><a class="cb"></a><button type="button"></button>';
  d.querySelector(".ck").textContent = x.k;
  d.querySelector("h2").textContent = x.h;
  d.querySelector(".ct").textContent = x.t;
  var a = d.querySelector("a"); a.textContent = x.b; a.href = href;
  var bt = d.querySelector("button"); bt.textContent = "×"; bt.setAttribute("aria-label", x.z);
  function zu(tage) { try { localStorage.setItem(KEY, String(Date.now() + tage * 864e5)); } catch (e) {} d.classList.remove("an"); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 600); }
  bt.addEventListener("click", function () { zu(3); });
  a.addEventListener("click", function () { zu(30); });
  function show() { document.body.appendChild(d); setTimeout(function () { d.classList.add("an"); }, 30); }
  setTimeout(show, 5000);
})();
