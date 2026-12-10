/* Basis fuer Barrierefreiheit und Datenschutz auf allen Seiten. Aendert das Design nicht. */
(function(){
  if(window.__dwBasis)return;window.__dwBasis=1;
  var d=document,de=(d.documentElement.lang||"de").slice(0,2);
  var XX={de:{skip:"Zum Inhalt springen",del:"Daten löschen lassen",set:"Datenschutz-Einstellungen"},
   en:{skip:"Skip to content",del:"Request data deletion",set:"Privacy settings"},
   it:{skip:"Vai al contenuto",del:"Richiedi la cancellazione dei dati",set:"Impostazioni privacy"},
   fr:{skip:"Aller au contenu",del:"Demander la suppression des données",set:"Paramètres de confidentialité"},
   es:{skip:"Ir al contenido",del:"Solicitar la eliminación de datos",set:"Ajustes de privacidad"}};
  var L=XX[de]?de:"de",X=XX[L];
  function css(h){var l=d.createElement("link");l.rel="stylesheet";l.href=h;d.head.appendChild(l)}
  function js(s){var e=d.createElement("script");e.src=s;e.defer=true;d.head.appendChild(e)}
  if(!window.__dwNoA11y){css("/a11y.css?v=2");css("/dw-kontrast.css?v=1")}css("/datenschutz-einstellungen.css?v=2");js("/datenschutz-einstellungen.js?v=2");
  function ready(f){if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",f);else f()}
  ready(function(){
    // Skip-Link nur, wenn die Seite keinen hat
    var has=[].some.call(d.querySelectorAll("a[href^='#']"),function(a){return /skip|inhalt|content|contenido|contenuto|contenu/i.test(a.className+" "+a.textContent)&&a.getBoundingClientRect&&true});
    if(!has){
      var t=d.querySelector("main,[role=main],#inhalt,#content,#main")||d.querySelector("h1");
      if(t){if(!t.id)t.id="dw-main";t.setAttribute("tabindex","-1");
        var a=d.createElement("a");a.className="dw-skip";a.href="#"+t.id;a.textContent=X.skip;d.body.insertBefore(a,d.body.firstChild)}
    }
    // Footer-Links (uebernehmen Stil der Nachbar-Links)
    var ft=d.querySelector("footer");
    if(ft&&!ft.querySelector("[data-dw-consent-open]")){
      var ref=ft.querySelector("a[href*='impressum'],a[href*='datenschutz'],a[href*='privacy']")||ft.querySelector("a");
      function mk(txt,href,attr){var a=d.createElement("a");a.textContent=txt;a.href=href;if(ref&&ref.className)a.className=ref.className;if(attr)a.setAttribute(attr,"");return a}
      var host=ref?ref.parentNode:ft,sp=function(){return d.createTextNode(" ")};
      host.appendChild(sp());host.appendChild(mk(X.del,"/datenloeschung.html?l="+L));
      host.appendChild(sp());host.appendChild(mk(X.set,"#","data-dw-consent-open"));
    }
  });
})();
