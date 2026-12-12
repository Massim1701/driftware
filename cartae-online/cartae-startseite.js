/* Cartae Startseite: (1) Umfrage als kleiner Knopf links im oberen Drittel, Fragen oeffnen sich per Klick, Verlosung optional.
   (2) Karte "Tageskarte per Mail" rechts neben dem Tannenbaum. Nur auf den 5 Startseiten. Keine Cookies, nur localStorage-Merker. */
(function(){
"use strict";
if(!window.CARTAE_VORSCHAU&&!/^\/((en|es|it|fr)\/?)?$/.test(location.pathname))return;
var TX={"de": {"t": "Fünf kurze Fragen", "n": "Frage", "von": "von", "q": [["Was hat dich heute zu Cartae geführt?", ["Ich möchte Tarot lernen", "Ich möchte Lenormand lernen", "Karten für mich selbst", "Ein Geschenk", "Ich bin nur neugierig"]], ["Hast du hier gefunden, was du gesucht hast?", ["Ja", "Teilweise", "Nein"]], ["Was hält dich davon ab, heute zu kaufen?", ["Ich möchte erst mehr sehen", "Es ist mir zu teuer", "Ich weiß nicht, ob es zu mir passt", "Ich möchte lieber ein Taschenbuch", "Nichts, ich kaufe bald"]], ["Wie bist du auf uns gestoßen?", ["YouTube", "Google-Suche", "KI-Assistent (z. B. ChatGPT)", "Empfehlung", "Anders"]]], "w": "Wenn du einen Wunsch frei hättest: Was sollte Cartae unbedingt haben oder besser machen?", "f": "Deine Antwort (freiwillig)", "win": "Mit dem Absenden nimmst du an der Verlosung teil: 1 Buch deiner Wahl (PDF).", "mail": "E-Mail für die Verlosung (freiwillig)", "ok": "Ich bin mit der Speicherung meiner E-Mail-Adresse für die Verlosung einverstanden und habe die", "tb": "Teilnahmebedingungen", "tbu": "/verkaufsbedingungen/#verlosung", "ok2": "gelesen.", "s": "Absenden", "x": "Nein danke", "b": "Zurück", "d": "Danke dir! Das hilft uns sehr.", "dm": "Du nimmst an der Verlosung teil, Ziehung bis ", "e": "Das hat leider nicht geklappt. Bitte versuch es später noch einmal.", "ch": "Bitte wähle eine Antwort.", "k": "Fünf kurze Fragen · Buch gewinnen"}, "en": {"t": "Five quick questions", "n": "Question", "von": "of", "q": [["What brought you to Cartae today?", ["I want to learn tarot", "I want to learn Lenormand", "Cards for myself", "A gift", "I am just curious"]], ["Did you find what you were looking for here?", ["Yes", "Partly", "No"]], ["What keeps you from buying today?", ["I want to see more first", "It is too expensive", "I am not sure it is right for me", "I would rather have a paperback", "Nothing, I will buy soon"]], ["How did you find us?", ["YouTube", "Google search", "AI assistant (e.g. ChatGPT)", "Recommendation", "Other"]]], "w": "If you had one wish: what should Cartae definitely have or do better?", "f": "Your answer (optional)", "win": "By sending this you enter our draw: 1 book of your choice (PDF).", "mail": "Email for the draw (optional)", "ok": "I agree that my email address is stored for the draw and I have read the", "tb": "terms of participation", "tbu": "/en/terms/#verlosung", "ok2": ".", "s": "Send", "x": "No thanks", "b": "Back", "d": "Thank you! This helps us a lot.", "dm": "You are in the draw, winner chosen by ", "e": "Sorry, that did not work. Please try again later.", "ch": "Please choose an answer.", "k": "Five quick questions · win a book"}, "es": {"t": "Cinco preguntas breves", "n": "Pregunta", "von": "de", "q": [["¿Qué te ha traído hoy a Cartae?", ["Quiero aprender tarot", "Quiero aprender Lenormand", "Cartas para mí", "Un regalo", "Solo tengo curiosidad"]], ["¿Has encontrado aquí lo que buscabas?", ["Sí", "En parte", "No"]], ["¿Qué te impide comprar hoy?", ["Quiero ver más primero", "Es demasiado caro", "No sé si es para mí", "Prefiero un libro en papel", "Nada, compraré pronto"]], ["¿Cómo nos has encontrado?", ["YouTube", "Búsqueda en Google", "Asistente de IA (p. ej. ChatGPT)", "Recomendación", "Otro"]]], "w": "Si tuvieras un deseo: ¿qué debería tener o mejorar Cartae?", "f": "Tu respuesta (opcional)", "win": "Al enviar participas en el sorteo: 1 libro a tu elección (PDF).", "mail": "Correo electrónico para el sorteo (opcional)", "ok": "Acepto que se guarde mi correo electrónico para el sorteo y he leído las", "tb": "bases de participación", "tbu": "/es/condiciones/#verlosung", "ok2": ".", "s": "Enviar", "x": "No, gracias", "b": "Atrás", "d": "¡Gracias! Nos ayuda mucho.", "dm": "Participas en el sorteo, resultado hasta el ", "e": "No ha funcionado. Inténtalo más tarde.", "ch": "Elige una respuesta.", "k": "Cinco preguntas · gana un libro"}, "it": {"t": "Cinque brevi domande", "n": "Domanda", "von": "di", "q": [["Cosa ti ha portato oggi su Cartae?", ["Voglio imparare i tarocchi", "Voglio imparare Lenormand", "Carte per me", "Un regalo", "Sono solo curioso/a"]], ["Hai trovato qui quello che cercavi?", ["Sì", "In parte", "No"]], ["Cosa ti impedisce di acquistare oggi?", ["Voglio vedere di più prima", "È troppo caro", "Non so se fa per me", "Preferisco un libro cartaceo", "Niente, comprerò presto"]], ["Come ci hai trovato?", ["YouTube", "Ricerca su Google", "Assistente IA (es. ChatGPT)", "Consiglio", "Altro"]]], "w": "Se avessi un desiderio: cosa dovrebbe avere o migliorare Cartae?", "f": "La tua risposta (facoltativa)", "win": "Inviando partecipi all'estrazione: 1 libro a tua scelta (PDF).", "mail": "E-mail per l'estrazione (facoltativo)", "ok": "Acconsento al salvataggio del mio indirizzo e-mail per l'estrazione e ho letto il", "tb": "regolamento", "tbu": "/it/condizioni/#verlosung", "ok2": ".", "s": "Invia", "x": "No, grazie", "b": "Indietro", "d": "Grazie! Ci aiuta molto.", "dm": "Partecipi all'estrazione, entro il ", "e": "Non ha funzionato. Riprova più tardi.", "ch": "Scegli una risposta.", "k": "Cinque domande · vinci un libro"}, "fr": {"t": "Cinq questions rapides", "n": "Question", "von": "sur", "q": [["Qu'est-ce qui t'amène sur Cartae aujourd'hui ?", ["Je veux apprendre le tarot", "Je veux apprendre le Lenormand", "Des cartes pour moi", "Un cadeau", "Simple curiosité"]], ["As-tu trouvé ici ce que tu cherchais ?", ["Oui", "En partie", "Non"]], ["Qu'est-ce qui t'empêche d'acheter aujourd'hui ?", ["Je veux d'abord en voir plus", "C'est trop cher", "Je ne sais pas si cela me convient", "Je préfère un livre broché", "Rien, j'achèterai bientôt"]], ["Comment nous as-tu trouvés ?", ["YouTube", "Recherche Google", "Assistant IA (p. ex. ChatGPT)", "Recommandation", "Autre"]]], "w": "Si tu avais un vœu : que devrait avoir ou améliorer Cartae ?", "f": "Ta réponse (facultatif)", "win": "En envoyant, tu participes au tirage : 1 livre au choix (PDF).", "mail": "E-mail pour le tirage (facultatif)", "ok": "J'accepte que mon adresse e-mail soit enregistrée pour le tirage et j'ai lu le", "tb": "règlement", "tbu": "/fr/conditions/#verlosung", "ok2": ".", "s": "Envoyer", "x": "Non merci", "b": "Retour", "d": "Merci ! Cela nous aide beaucoup.", "dm": "Tu participes au tirage, jusqu'au ", "e": "Cela n'a pas fonctionné. Réessaie plus tard.", "ch": "Choisis une réponse.", "k": "Cinq questions · gagne un livre"}};
var MAIL={"de": ["Tageskarte per Mail", "Jeden Morgen deine Karte, gratis", "Jetzt anmelden"], "en": ["Daily card by email", "Your card every morning, free", "Sign up now"], "es": ["Tarjeta del día por correo", "Tu carta cada mañana, gratis", "Apuntarme"], "it": ["Carta del giorno via e-mail", "La tua carta ogni mattina, gratis", "Iscriviti"], "fr": ["Carte du jour par e-mail", "Ta carte chaque matin, gratuite", "M'inscrire"]};
var L=(document.documentElement.lang||"de").slice(0,2);
if(!TX[L])L="de"; var T=TX[L];
var KEY="cartae-umfrage-v2", API="/api/umfrage";
function gefragt(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function merke(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function el(t,a,c){var e=document.createElement(t);for(var k in a)e.setAttribute(k,a[k]);(c||[]).forEach(function(x){e.appendChild(typeof x==="string"?document.createTextNode(x):x)});return e}

/* ---------- Umfrage ---------- */
var STERN='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M12 2l2.6 6.2 6.7.6-5.1 4.4 1.6 6.6L12 16.2l-5.8 3.6 1.6-6.6L2.7 8.8l6.7-.6z" fill="#D4AE5E"/></svg>';
var knopf=null, box=null;
function zeigeKnopf(){
  if(gefragt()==="ok"||document.getElementById("cu-knopf"))return;
  knopf=el("button",{type:"button",id:"cu-knopf",class:"cu-knopf","aria-label":T.k,title:T.k});
  knopf.innerHTML=STERN;knopf.appendChild(el("span",{},[T.k]));
  knopf.onclick=function(){knopf.style.display="none";oeffne()};
  document.body.appendChild(knopf);
}
function schliesse(){if(box){box.remove();box=null}if(knopf)knopf.style.display=""}
function oeffne(){
  if(box)return;
  box=el("div",{id:"cartae-umfrage",class:"cu-box",role:"dialog","aria-label":T.t});
  var ant=[],schritt=0,N=T.q.length+1;
  function kopf(){box.textContent="";var k=el("button",{type:"button",class:"cu-x","aria-label":T.x},["×"]);k.onclick=schliesse;box.appendChild(el("div",{class:"cu-kopf"},[el("span",{},[T.n+" "+(schritt+1)+" "+T.von+" "+N]),k]))}
  function frage(){
    kopf();var q=T.q[schritt];
    box.appendChild(el("div",{class:"cu-f"},[q[0]]));
    q[1].forEach(function(o){var b=el("button",{type:"button",class:"cu-o"},[o]);b.onclick=function(){ant[schritt]=o;schritt++;schritt<T.q.length?frage():ende()};box.appendChild(b)});
    if(schritt>0){var z=el("button",{type:"button",class:"cu-z"},[T.b]);z.onclick=function(){schritt--;frage()};box.appendChild(z)}
  }
  function ende(){
    kopf();
    box.appendChild(el("div",{class:"cu-f"},[T.w]));
    var f=el("textarea",{rows:"3",maxlength:"500",placeholder:T.f,"aria-label":T.f,class:"cu-feld"});box.appendChild(f);
    box.appendChild(el("div",{class:"cu-win"},[T.win]));
    var m=el("input",{type:"email",maxlength:"120",placeholder:T.mail,"aria-label":T.mail,autocomplete:"email",class:"cu-feld"});box.appendChild(m);
    var c=el("input",{type:"checkbox",id:"cu-ok",class:"cu-cb"});
    var a=el("a",{href:T.tbu,target:"_blank",rel:"noopener"},[T.tb]);
    var cl=el("label",{for:"cu-ok",class:"cu-ein",style:"display:none"},[c,T.ok+" ",a," "+T.ok2]);box.appendChild(cl);
    m.addEventListener("input",function(){cl.style.display=m.value?"block":"none"});
    var msg=el("div",{role:"status",class:"cu-msg"});box.appendChild(msg);
    var row=el("div",{class:"cu-reihe"});
    var s=el("button",{type:"button",class:"cu-s"},[T.s]);
    var z=el("button",{type:"button",class:"cu-z2"},[T.b]);
    row.appendChild(s);row.appendChild(z);box.appendChild(row);
    z.onclick=function(){schritt=T.q.length-1;frage()};
    s.onclick=function(){
      if(m.value&&!c.checked){msg.textContent=T.ok+" … "+T.tb;return}
      s.disabled=true;
      var body={lang:L,antwort:ant.join(" | ").slice(0,300),text:f.value.trim().slice(0,500),quelle:"startseite",seite:location.pathname.slice(0,120)};
      if(m.value&&c.checked){body.email=m.value.trim();body.einwilligung=1}
      fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw 0;merke("ok");box.textContent="";box.appendChild(el("div",{class:"cu-f"},[T.d+(body.email?" "+T.dm+ZIEHUNG+".":"")]));if(knopf){knopf.remove();knopf=null}setTimeout(function(){if(box){box.remove();box=null}},7000)}).catch(function(){s.disabled=false;msg.textContent=T.e});
    };
  }
  frage();document.body.appendChild(box);
}
var ZIEHUNG="06.01.2027";
function start(){zeigeKnopf();mailKarte()}

/* ---------- Tageskarte per Mail: Karte rechts neben dem Tannenbaum ---------- */
function mailKarte(){
  var pill=document.querySelector("a.tkm"); var fan=document.getElementById("faecher")||document.querySelector(".faecher");
  if(!pill||!fan||document.getElementById("cm-karte"))return;
  var M=MAIL[L]||MAIL.de;
  var k=el("a",{id:"cm-karte",class:"cm-karte",href:pill.getAttribute("href")});
  k.innerHTML='<svg viewBox="0 0 48 34" width="46" height="33" aria-hidden="true" focusable="false"><rect x="2" y="2" width="44" height="30" rx="4" fill="#FBF6EC" stroke="#2C5A44" stroke-width="2"/><path d="M3 4l21 15L45 4" fill="none" stroke="#2C5A44" stroke-width="2" stroke-linejoin="round"/><path d="M38 0l1.3 3.1 3.2.3-2.4 2.1.7 3.2L38 7l-2.8 1.7.7-3.2-2.4-2.1 3.2-.3z" fill="#D4AE5E"/></svg>';
  k.appendChild(el("i",{},[M[0]]));k.appendChild(el("b",{},[M[1]]));
  k.appendChild(el("span",{class:"cm-knopf"},[M[2]]));
  fan.appendChild(k);
  document.documentElement.classList.add("cm-an");
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
