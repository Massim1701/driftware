/* Einwilligung fuer das Kontaktformular (Versand ueber formsubmit.co, USA). Selbst gehostet.
   Keine Einwilligung noetig fuer: Sprache, Bestellvorgang. YouTube hat eigene Zwei-Klick-Einwilligung (dw_yt_consent).
   Speicher: localStorage "dw_consent" = {v:1,t,formular}. Widerruf: Link mit data-dw-consent-open. */
(function(){
  var KEY="dw_consent",V=1,box,pending=null;
  function read(){try{var o=JSON.parse(localStorage.getItem(KEY));return o&&o.v===V?o:null}catch(e){return null}}
  function save(f){try{localStorage.setItem(KEY,JSON.stringify({v:V,t:new Date().toISOString(),formular:!!f}))}catch(e){}}
  window.dwConsent={has:function(k){var o=read();return !!(o&&o[k])},open:function(){show()}};
  var lang=(document.documentElement.lang||"de").slice(0,2);
  var TT={
   de:{h:"Datenschutz-Einstellungen",p:"Unser Kontaktformular leitet deine Nachricht über den Dienst formsubmit.co (USA) an unser Postfach weiter. Werbe- oder Analyse-Dienste setzen wir nicht ein. Willigst du in diese Übermittlung ein? Du kannst das jederzeit über „Datenschutz-Einstellungen“ im Seitenende widerrufen.",y:"Kontaktformular erlauben",n:"Nicht erlauben",l:"Datenschutzerklärung"},
   en:{h:"Privacy settings",p:"Our contact form sends your message through the service formsubmit.co (USA) to our mailbox. We use no advertising or analytics services. Do you agree to this transfer? You can withdraw your consent at any time via “Privacy settings” at the bottom of the page.",y:"Allow contact form",n:"Do not allow",l:"Privacy policy"},
   it:{h:"Impostazioni privacy",p:"Il nostro modulo di contatto inoltra il tuo messaggio tramite il servizio formsubmit.co (USA) alla nostra casella. Non usiamo servizi pubblicitari o di analisi. Acconsenti a questo trasferimento? Puoi revocare il consenso in qualsiasi momento tramite «Impostazioni privacy» in fondo alla pagina.",y:"Consenti il modulo",n:"Non consentire",l:"Informativa sulla privacy"},
   fr:{h:"Paramètres de confidentialité",p:"Notre formulaire de contact transmet votre message via le service formsubmit.co (États-Unis) à notre boîte mail. Nous n’utilisons aucun service publicitaire ni d’analyse. Acceptez-vous cette transmission ? Vous pouvez retirer votre consentement à tout moment via « Paramètres de confidentialité » en bas de page.",y:"Autoriser le formulaire",n:"Ne pas autoriser",l:"Politique de confidentialité"},
   es:{h:"Ajustes de privacidad",p:"Nuestro formulario de contacto envía tu mensaje a través del servicio formsubmit.co (EE. UU.) a nuestro buzón. No usamos servicios de publicidad ni de análisis. ¿Aceptas esta transmisión? Puedes retirar el consentimiento en cualquier momento mediante «Ajustes de privacidad» al final de la página.",y:"Permitir el formulario",n:"No permitir",l:"Política de privacidad"}};
  var T=TT[lang]||TT.de;
  function show(){
    if(!box){
      box=document.createElement("div");box.className="dw-cb";box.setAttribute("role","dialog");box.setAttribute("aria-labelledby","dw-cb-t");
      box.innerHTML='<h2 id="dw-cb-t">'+T.h+'</h2><p>'+T.p+'</p><p><a href="/privacy.html">'+T.l+'</a></p><div class="zeile"><button type="button" id="dw-n">'+T.n+'</button><button type="button" id="dw-y">'+T.y+'</button></div>';
      document.body.appendChild(box);
      box.querySelector("#dw-n").onclick=function(){save(0);close(false)};
      box.querySelector("#dw-y").onclick=function(){save(1);close(true)};
      box.addEventListener("keydown",function(e){if(e.key==="Escape"){save(0);close(false)}});
    }
    box.hidden=false;box.querySelector("#dw-n").focus();
  }
  function close(ok){box.hidden=true;var f=pending;pending=null;if(ok&&f){f.setAttribute("data-dw-ok","1");if(f.requestSubmit)f.requestSubmit();else f.submit()}else if(f){var b=f.querySelector("[type=submit],button");if(b)b.focus()}}
  document.addEventListener("submit",function(e){
    var f=e.target;if(!f||!f.action||f.action.indexOf("formsubmit.co")<0)return;
    if(f.getAttribute("data-dw-ok")==="1"||window.dwConsent.has("formular"))return;
    e.preventDefault();e.stopImmediatePropagation();pending=f;show();
  },true);
  document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-dw-consent-open]");if(t){e.preventDefault();pending=null;show()}});
})();
