/* Umschalter Lenormand | Tarot auf den fünf Startseiten, dazu der Block Mitmachen. */
(function(){
  var F=document.querySelector('.hero-neu .faecher'),dlg=document.getElementById('tk');if(!F||!dlg)return;
  var lang=(document.documentElement.lang||'de').slice(0,2),base=lang==='de'?'/':'/'+lang+'/';
  var L={
   de:{waehlen:'Kartenwelt wählen',tarotseite:'/tarot-karten/',entdecken:'Tarot Karten entdecken, kostenlos',alle:'Alle 78 Karten mit Bedeutung · kostenlos',frei:'Kostenlos, ohne Anmeldung',h2:'Entdecke die 78 Tarot Karten',lead:'Fang mit den großen Arkana an. Jede Karte mit Bild, Bedeutung, Licht und Schatten.',zieh:'Zieh deine Tageskarte. Tippe eine Karte an.',deine:'Deine Tarot Tageskarte: ',heute:'Deine Tarot Tageskarte heute: ',lheute:'Deine Tageskarte heute: ',tippe:'. Tippe sie an.',eine:'Pro Tag gibt es eine Karte. Deine: ',karte:'Karte ziehen',zuT:'Und was sagt Tarot dazu?',zuL:'Und was sagt Lenormand dazu?',teilen:'Teilen:',kopie:'Link kopieren',kopiert:'Kopiert',meine:'Meine Tarot Tageskarte: '},
   en:{waehlen:'Choose your cards',tarotseite:'/en/tarot-cards/',entdecken:'Explore Tarot cards, free',alle:'All 78 cards with meanings · free',frei:'Free, no sign-up',h2:'Explore the 78 Tarot cards',lead:'Start with the Major Arcana. Every card with picture, meaning, light and shadow.',zieh:'Draw your daily card. Tap one.',deine:'Your Tarot daily card: ',heute:'Your Tarot daily card today: ',lheute:'Your daily card today: ',tippe:'. Tap it.',eine:'One card per day. Yours: ',karte:'Draw a card',zuT:'And what does Tarot say?',zuL:'And what does Lenormand say?',teilen:'Share:',kopie:'Copy link',kopiert:'Copied',meine:'My Tarot daily card: '},
   es:{waehlen:'Elige tus cartas',tarotseite:'/es/cartas-de-tarot/',entdecken:'Descubrir las cartas de Tarot, gratis',alle:'Las 78 cartas con su significado · gratis',frei:'Gratis, sin registro',h2:'Descubre las 78 cartas del Tarot',lead:'Empieza por los arcanos mayores. Cada carta con imagen, significado, luz y sombra.',zieh:'Saca tu carta del día. Toca una.',deine:'Tu carta de Tarot del día: ',heute:'Tu carta de Tarot de hoy: ',lheute:'Tu carta de hoy: ',tippe:'. Tócala.',eine:'Una carta al día. La tuya: ',karte:'Sacar una carta',zuT:'¿Y qué dice el Tarot?',zuL:'¿Y qué dice el Lenormand?',teilen:'Compartir:',kopie:'Copiar enlace',kopiert:'Copiado',meine:'Mi carta de Tarot del día: '},
   it:{waehlen:'Scegli le tue carte',tarotseite:'/it/carte-dei-tarocchi/',entdecken:'Scopri i tarocchi, gratis',alle:'Tutte le 78 carte con significato · gratis',frei:'Gratis, senza registrazione',h2:'Scopri le 78 carte dei tarocchi',lead:'Comincia dagli arcani maggiori. Ogni carta con immagine, significato, luce e ombra.',zieh:'Pesca la tua carta del giorno. Toccane una.',deine:'La tua carta dei tarocchi del giorno: ',heute:'La tua carta dei tarocchi di oggi: ',lheute:'La tua carta di oggi: ',tippe:'. Toccala.',eine:'Una carta al giorno. La tua: ',karte:'Pesca una carta',zuT:'E cosa dicono i tarocchi?',zuL:'E cosa dice il Lenormand?',teilen:'Condividi:',kopie:'Copia link',kopiert:'Copiato',meine:'La mia carta dei tarocchi del giorno: '},
   fr:{waehlen:'Choisis tes cartes',tarotseite:'/fr/cartes-de-tarot/',entdecken:'Découvrir les cartes de Tarot, gratuit',alle:'Les 78 cartes et leur signification · gratuit',frei:'Gratuit, sans inscription',h2:'Découvre les 78 cartes du Tarot',lead:'Commence par les arcanes majeurs. Chaque carte avec image, signification, lumière et ombre.',zieh:'Tire ta carte du jour. Touche une carte.',deine:'Ta carte de Tarot du jour : ',heute:'Ta carte de Tarot aujourd’hui : ',lheute:'Ta carte du jour : ',tippe:'. Touche-la.',eine:'Une carte par jour. La tienne : ',karte:'Tirer une carte',zuT:'Et que dit le Tarot ?',zuL:'Et que dit le Lenormand ?',teilen:'Partager :',kopie:'Copier le lien',kopiert:'Copié',meine:'Ma carte de Tarot du jour : '}
  }[lang];if(!L)return;
  var heute=new Date().toISOString().slice(0,10),T=null;
  function $(s,r){return (r||document).querySelector(s);}
  function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
  function start(){
    var q=new URLSearchParams(location.search).get('welt');if(q==='tarot'||q==='lenormand')return q;
    try{var s=localStorage.getItem('cartae-welt');if(s)return s;}catch(e){}
    var p='';try{var r=new URL(document.referrer);if(r.host===location.host)p=r.pathname;}catch(e){}
    return /^\/(karten|lenormand|lernen|((en|es|it|fr)\/(learn|aprender|imparare|apprendre|lenormand-cards|cartas-lenormand|carte-lenormand|cartes-lenormand)))(\/|$)/.test(p)?'lenormand':'tarot';
  }
  var welt=start();
  function tarot(){return welt==='tarot';}
  var st=document.createElement('style');
  st.textContent=
   '.welt{display:inline-flex;gap:4px;padding:5px;border-radius:999px;background:rgba(255,255,255,.82);border:1px solid #D4AE5E;box-shadow:0 8px 24px -14px rgba(30,30,60,.45);position:relative;z-index:4}'
  +'.welt button{font:600 1.05rem/1 var(--serif,Georgia,serif);border:0;border-radius:999px;padding:12px 26px;background:transparent;color:#1E3328;cursor:pointer;transition:background .25s,color .25s}'
  +'.welt button[data-w=lenormand][aria-pressed=true]{background:#2C5A44;color:#FBF6EC}'
  +'.welt button[data-w=tarot][aria-pressed=true]{background:#3B57B5 !important;color:#FFF3CF !important}'
  +'.welt.oben{margin:0 0 12px}@media(max-width:700px){html body .hero-neu .welt.oben{order:0 !important;margin:14px 0 14px}}'
  +'.welt.fest{position:fixed;left:50%;bottom:16px;transform:translateX(-50%) translateY(90px);opacity:0;pointer-events:none;z-index:40;transition:.3s}.welt.fest.da{transform:translateX(-50%);opacity:1;pointer-events:auto}.welt.fest button{padding:10px 20px;font-size:.95rem}'
  +'html[data-welt=tarot] .hero-neu h1,html[data-welt=tarot] .hero-neu .tag,html[data-welt=tarot] .hero-neu .hint{color:#1B2A5A}'
  +'html[data-welt=tarot] .hero-neu .pill.gruen{background:#1B2A5A;border-color:#1B2A5A}'
  +'html[data-welt=tarot] #lernpfad{display:none}html:not([data-welt=tarot]) #tarotpfad{display:none}'
  +'#tarotpfad .lp-ue,#tarotpfad h2{color:#1B2A5A}'
  +'html[data-welt=tarot] #tk .lb-kern:has(#tk-rat),html[data-welt=tarot] #tk .tk-share,html[data-welt=tarot] #tk-teilen{display:none}html:not([data-welt=tarot]) #w-teilen{display:none}'
  +'#w-teilen{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}#w-teilen a,#w-teilen button{font:inherit;font-size:.9rem;color:inherit;text-decoration:none;background:transparent;border:1px solid currentColor;border-radius:999px;padding:8px 14px;cursor:pointer}'
  +'#w-bruecke{display:block;margin-top:16px;width:100%;font:600 1rem var(--serif,Georgia,serif);border:1px solid #D4AE5E;border-radius:999px;padding:12px 18px;background:#F3DC9C;color:#1B2A5A;cursor:pointer}'
  +'.welt[hidden]{display:none !important}';
  document.head.appendChild(st);

  function schalter(cls){
    var d=document.createElement('div');d.className='welt '+cls;d.setAttribute('role','group');d.setAttribute('aria-label',L.waehlen);
    [['lenormand','Lenormand'],['tarot','Tarot']].forEach(function(w){var b=document.createElement('button');b.type='button';b.dataset.w=w[0];b.textContent=w[1];b.addEventListener('click',function(){setze(w[0]);});d.appendChild(b);});
    return d;
  }
  var hz=$('.hero-neu .hintzeile')||F,oben=schalter('oben');hz.parentNode.insertBefore(oben,hz);
  var fest=schalter('fest');document.body.appendChild(fest);
  /* Der mitlaufende Schalter sitzt immer ueber der Kaufleiste, nie darauf */
  var kl=document.getElementById('kaufleiste');
  function scroll(){
    var fu=document.querySelector('footer');
    fest.classList.toggle('da',oben.getBoundingClientRect().bottom<0&&!(fu&&fu.getBoundingClientRect().top<innerHeight-60));
    fest.style.bottom=(kl&&kl.classList.contains('zeigen')?kl.offsetHeight+10:16)+'px';
  }
  if(kl&&window.MutationObserver)new MutationObserver(scroll).observe(kl,{attributes:true,attributeFilter:['class']});
  addEventListener('scroll',scroll,{passive:true});

  /* Der Schalter steht ueber den Karten und rutscht nie unter die Kopfleiste */
  var kopf=$('header.top');
  function platz(){
    oben.style.marginTop='';
    for(var i=0;i<4&&scrollY<5;i++){var d=kopf.getBoundingClientRect().bottom+10-oben.getBoundingClientRect().top;if(d<=0)break;oben.style.marginTop=(parseFloat(getComputedStyle(oben).marginTop)+d)+'px';}
  }
  addEventListener('resize',platz);

  /* Tarot-Abschnitt an der Stelle des Lenormand-Lernwegs */
  var lp=document.getElementById('lernpfad');
  var tp=document.createElement('section');tp.className='lernpfad';tp.id='tarotpfad';
  tp.innerHTML='<p class="lp-ue">'+L.frei+'</p><h2>'+L.h2+'</h2><p class="lp-lead">'+L.lead+'</p><div class="lp-grid"></div>';
  lp.parentNode.insertBefore(tp,lp);

  var lGold=$('.hero-neu .cta a.pill.gold:not([data-tk])'),lDecks=$('.hero-neu .vidhint a[href="#lernpfad"]'),jahr=$('.hero-neu .vidhint a[href$="/2027/"]');
  var alt={g:lGold&&[lGold.getAttribute('href'),lGold.textContent],v:lDecks&&[lDecks.getAttribute('href'),lDecks.innerHTML]};
  var lbilder=$$('.k img',F).map(function(i){return i.getAttribute('src');}),klick=!!$('button.k',F);

  /* Dialog: Teilen und Bruecke */
  var txt=$('.lb-txt',dlg);
  var tl=document.createElement('div');tl.id='w-teilen';txt.appendChild(tl);
  var br=document.createElement('button');br.type='button';br.id='w-bruecke';txt.appendChild(br);
  br.addEventListener('click',function(){setze(tarot()?'lenormand':'tarot');oeffnen();});

  function daten(){return T?Promise.resolve(T):fetch(base+'galerie.json',{cache:'force-cache'}).then(function(r){return r.json();}).then(function(g){T=g.filter(function(x){return x.typ==='t';});return T;});}
  function merk(){try{var m=JSON.parse(localStorage.getItem('cartae-tageskarte-t')||'null');if(m&&m.d===heute)return T[m.n];}catch(e){}return null;}
  function waehle(){var k=merk();if(!k){k=T[Math.floor(Math.random()*T.length)];try{localStorage.setItem('cartae-tageskarte-t',JSON.stringify({d:heute,n:T.indexOf(k)}));}catch(e){}}return k;}
  var knoepfe=$$('button.k',F);
  function zu(){F.classList.remove('gezogen');knoepfe.forEach(function(b){b.classList.remove('um','sofort');b.setAttribute('aria-label',L.karte);var v=$('.vorn',b);v.removeAttribute('src');});}
  function auf(b,k){var v=$('.vorn',b);v.src=k.g;v.alt=k.name;b.classList.add('um');F.classList.add('gezogen');b.setAttribute('aria-label',L.deine+k.name);}
  function hinweis(t){var h=document.getElementById('hint');if(h)h.textContent=t;}

  function fuelle(k){
    var i=document.getElementById('tk-bild');i.src=k.g;i.alt=k.name;
    ['name','kw','kern'].forEach(function(f){document.getElementById('tk-'+f).textContent=k[f];});
    var l=document.getElementById('tk-lernen');if(l)l.href=k.url;
    var u='https://cartae.online'+k.url+'?utm_source=teilen',t=L.meine+k.name+'. '+k.kw,E=encodeURIComponent;
    tl.innerHTML='<span>'+L.teilen+'</span>';
    [['WhatsApp','https://wa.me/?text='+E(t+' '+u)],['Facebook','https://www.facebook.com/sharer/sharer.php?u='+E(u)],['X','https://twitter.com/intent/tweet?text='+E(t)+'&url='+E(u)]].forEach(function(z){var a=document.createElement('a');a.href=z[1];a.textContent=z[0];a.target='_blank';a.rel='noopener noreferrer';tl.appendChild(a);});
    var c=document.createElement('button');c.type='button';c.textContent=L.kopie;c.addEventListener('click',function(){navigator.clipboard.writeText(t+' '+u).then(function(){c.textContent=L.kopiert;});});tl.appendChild(c);
  }
  function oeffnen(){
    if(!tarot()){br.textContent=L.zuT;var tn=document.getElementById('tk-lernen');if(tn)tn.href='/lernen/';var a=$('.pill.gold[data-tk]');if(a)a.click();return;}
    br.textContent=L.zuL;
    daten().then(function(){var k=waehle();fuelle(k);dlg.classList.add('offen');dlg.setAttribute('aria-hidden','false');document.getElementById('tk-x').focus();});
  }
  /* Tarot faengt die Klicks ab, bevor das Lenormand-Skript sie sieht */
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('#faecher button.k'),a=e.target.closest&&e.target.closest('[data-tk]');
    if(!tarot()){if(a||b)br.textContent=L.zuT;return;}
    if(!b&&!a)return;
    e.preventDefault();e.stopPropagation();
    if(a){oeffnen();return;}
    daten().then(function(){
      var k=waehle();
      if(b.classList.contains('um')){oeffnen();return;}
      if(F.classList.contains('gezogen')){hinweis(L.eine+k.name+L.tippe);return;}
      auf(b,k);hinweis(L.deine+k.name);setTimeout(oeffnen,900);
    });
  },true);

  var kSpan=kl&&$('span',kl),kA=kl&&$('a',kl),kAlt=kA&&[kSpan.innerHTML,kA.getAttribute('href'),kA.textContent];
  var kTarot=$('a[href="/api/kaufen?p=tarot'+(lang==='de'?'':'-'+lang)+'"]');
  var kName={de:'Tarot-Buch',en:'The Tarot book',es:'El libro de Tarot',it:'Il libro sui Tarocchi',fr:'Le livre sur le Tarot'}[lang];
  function leisteSetzen(){
    if(!kA||!kTarot)return;
    kSpan.innerHTML=tarot()?'<b>'+kName+'</b> · PDF':kAlt[0];
    kA.setAttribute('href',tarot()?kTarot.getAttribute('href'):kAlt[1]);
    kA.textContent=tarot()?kTarot.textContent.trim():kAlt[2];
  }
  function setze(w){
    welt=w;try{localStorage.setItem('cartae-welt',w);}catch(e){}
    document.documentElement.dataset.welt=w;
    $$('.welt button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.w===w));});
    dlg.classList.remove('offen');dlg.setAttribute('aria-hidden','true');
    zu();
    $$('.rueck',F).forEach(function(i){i.src=tarot()?'/img/tarot-rueckseite.webp?v=2':'/img/rueckseite.webp';});
    /* Fester Fächer (EN, ES, IT, FR): Bilder je nach Welt */
    if(!klick)$$('.k img',F).forEach(function(i,n){i.src=tarot()?'/img/galerie/'+lang+'/t-'+['17','19','18'][n%3]+'-g.webp':lbilder[n];});
    if(lGold){lGold.href=tarot()?L.tarotseite:alt.g[0];(lGold.querySelector('span')||lGold).textContent=tarot()?L.entdecken:alt.g[1].trim();}
    if(lDecks){lDecks.href=tarot()?'#tarotpfad':alt.v[0];lDecks.innerHTML=tarot()?'<span class="pl" aria-hidden="true">▶</span>'+L.alle:alt.v[1];}
    if(jahr)jahr.parentNode.style.display=tarot()?'none':'';
    hinweis(L.zieh);leisteSetzen();
    if(tarot()){
      daten().then(function(){
        if(!tarot())return;var k=merk();if(k&&klick){auf(knoepfe[1],k);hinweis(L.heute+k.name+L.tippe);}
        var g=$('.lp-grid',tp);if(!g.childNodes.length)[0,1,2].forEach(function(i){var c=T[i],a=document.createElement('a');a.className='lp-k';a.href=c.url;a.innerHTML='<img src="'+c.g.replace('-g.webp','-s.webp')+'" alt="'+c.name+'" width="560" height="866" loading="lazy"><b>'+(c.nr)+'</b><span class="lp-t">'+c.name+'</span><span class="lp-r">'+c.kw+'</span>';g.appendChild(a);});
      });
    }else if(klick){
      fetch(base+'karten-daten.json').then(function(r){return r.json();}).then(function(d){
        if(tarot())return;try{var m=JSON.parse(localStorage.getItem('cartae-tageskarte')||'null');if(m&&m.d===heute){var k=d.filter(function(x){return x.n===m.n;})[0];auf(knoepfe[1],{g:'/img/k/karte-'+(k.n<10?'0':'')+k.n+'.jpg?v=2',name:k.name});hinweis(L.lheute+k.name+L.tippe);}}catch(e){}
      });
    }
  }
  /* Mitmachen: Einladung an Kartenleger und Creator, Bitte um Rezensionen */
  (function(){
    var E=encodeURIComponent,mail='info@driftware.online';
    function ml(betreff,text){return 'mailto:'+mail+'?subject='+E(betreff)+'&body='+E(text);}
    var url='https://cartae.online'+base;
    var M={
     de:{satz:'Lenormand und Tarot lernen, Karten gratis ausdrucken:',h1:'Du legst Karten oder gestaltest Decks?',p1:'Zeig uns deine Arbeit. Wir verlinken dein Deck und deine Webseite hier auf Cartae, kostenlos. Und wenn dir Cartae gefällt, freuen wir uns, wenn du es weitergibst.',k1:'Deck oder Webseite vorstellen',b1:'Mein Deck auf Cartae',t1:'Name:\nWebseite:\nDeck oder Angebot:\nKurz über mich (2 bis 3 Sätze):\n',h2:'Wie gefällt dir Cartae?',p2:'Schreib uns ein paar Sätze: was dir hilft, was dir fehlt, was besser werden soll. Jede ehrliche Meinung zählt, auch eine kritische.',k2:'Rezension schreiben',b2:'Meine Rezension zu Cartae',t2:'Meine Meinung:\n\n\nDarf der Text mit meinem Vornamen auf cartae.online erscheinen? (ja/nein):\nVorname:\n',nur:'Veröffentlicht wird nur mit deinem Ja. Adresse: '},
     en:{satz:'Learn Lenormand and Tarot, print the cards for free:',h1:'Do you read cards or design decks?',p1:'Show us your work. We will link your deck and your website here on Cartae, free of charge. And if you like Cartae, we are happy when you pass it on.',k1:'Introduce your deck or website',b1:'My deck on Cartae',t1:'Name:\nWebsite:\nDeck or offer:\nAbout me (2 to 3 sentences):\n',h2:'How do you like Cartae?',p2:'Send us a few sentences: what helps you, what is missing, what should be better. Every honest opinion counts, critical ones too.',k2:'Write a review',b2:'My review of Cartae',t2:'My opinion:\n\n\nMay this text appear on cartae.online with my first name? (yes/no):\nFirst name:\n',nur:'We publish only with your yes. Address: '},
     es:{satz:'Aprende Lenormand y Tarot e imprime las cartas gratis:',h1:'¿Echas las cartas o diseñas barajas?',p1:'Enséñanos tu trabajo. Enlazamos tu baraja y tu web aquí en Cartae, gratis. Y si te gusta Cartae, nos alegra que lo compartas.',k1:'Presentar tu baraja o web',b1:'Mi baraja en Cartae',t1:'Nombre:\nWeb:\nBaraja o servicio:\nSobre mí (2 o 3 frases):\n',h2:'¿Qué te parece Cartae?',p2:'Escríbenos unas frases: qué te ayuda, qué te falta, qué se puede mejorar. Toda opinión sincera cuenta, también la crítica.',k2:'Escribir una reseña',b2:'Mi reseña de Cartae',t2:'Mi opinión:\n\n\n¿Puede aparecer este texto en cartae.online con mi nombre? (sí/no):\nNombre:\n',nur:'Solo publicamos con tu sí. Dirección: '},
     it:{satz:'Impara Lenormand e tarocchi e stampa le carte gratis:',h1:'Leggi le carte o crei mazzi?',p1:'Mostraci il tuo lavoro. Mettiamo qui su Cartae il link al tuo mazzo e al tuo sito, gratis. E se Cartae ti piace, siamo felici se lo fai conoscere.',k1:'Presenta il tuo mazzo o sito',b1:'Il mio mazzo su Cartae',t1:'Nome:\nSito:\nMazzo o servizio:\nQualcosa su di me (2 o 3 frasi):\n',h2:'Ti piace Cartae?',p2:'Scrivici qualche frase: cosa ti aiuta, cosa ti manca, cosa si può migliorare. Ogni opinione sincera conta, anche critica.',k2:'Scrivi una recensione',b2:'La mia recensione di Cartae',t2:'La mia opinione:\n\n\nQuesto testo può apparire su cartae.online con il mio nome? (sì/no):\nNome:\n',nur:'Pubblichiamo solo con il tuo sì. Indirizzo: '},
     fr:{satz:'Apprendre le Lenormand et le Tarot, imprimer les cartes gratuitement :',h1:'Tu tires les cartes ou tu crées des jeux ?',p1:'Montre-nous ton travail. Nous mettons ici sur Cartae un lien vers ton jeu et ton site, gratuitement. Et si Cartae te plaît, nous sommes heureux quand tu en parles.',k1:'Présenter ton jeu ou ton site',b1:'Mon jeu sur Cartae',t1:'Nom :\nSite :\nJeu ou offre :\nQuelques mots sur moi (2 à 3 phrases) :\n',h2:'Que penses-tu de Cartae ?',p2:'Écris-nous quelques phrases : ce qui t’aide, ce qui manque, ce qui peut être amélioré. Chaque avis sincère compte, même critique.',k2:'Écrire un avis',b2:'Mon avis sur Cartae',t2:'Mon avis :\n\n\nCe texte peut-il paraître sur cartae.online avec mon prénom ? (oui/non) :\nPrénom :\n',nur:'Nous publions seulement avec ton accord. Adresse : '}
    }[lang],satz=M.satz;
    var css=document.createElement('style');
    css.textContent='@media(max-width:860px){html body .hero-neu .hintzeile{margin-bottom:30px}}#mitmachen{padding:22px var(--m,24px)}#mitmachen .mm{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:12px;max-width:920px;margin:0 auto;text-align:center}'
      +'#mitmachen summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 20px;border:1px solid #D4AE5E;border-radius:999px;font:600 1rem var(--serif,Georgia,serif)}#mitmachen summary::-webkit-details-marker{display:none}#mitmachen summary::after{content:"\\25BE"}#mitmachen details[open]>summary::after{content:"\\25B4"}'
      +'#mitmachen details[open]{flex-basis:100%}#mitmachen .box{max-width:560px;margin:12px auto 4px;font-size:.95rem}'
      +'#mitmachen p{margin:0 0 12px;line-height:1.5}#mitmachen .kn{display:inline-block;background:#D4AE5E;color:#14261c;border-radius:999px;padding:10px 20px;text-decoration:none;font:600 .98rem var(--serif,Georgia,serif)}'
      +'#mitmachen .mm-tl{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px}#mitmachen .mm-tl a,#mitmachen .mm-tl button{font:inherit;font-size:.85rem;color:inherit;background:transparent;border:1px solid currentColor;border-radius:999px;padding:6px 12px;text-decoration:none;cursor:pointer}#mitmachen small{display:block;margin-top:10px;opacity:.8}';
    document.head.appendChild(css);
    var sec=document.createElement('section');sec.id='mitmachen';
    sec.innerHTML='<div class="mm"><details><summary>'+M.h1+'</summary><div class="box"><p>'+M.p1+'</p><a class="kn" href="'+ml(M.b1,M.t1)+'">'+M.k1+'</a>'
     +'<div class="mm-tl"><a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+E(satz+' '+url)+'">WhatsApp</a><a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u='+E(url)+'">Facebook</a><a target="_blank" rel="noopener noreferrer" href="https://twitter.com/intent/tweet?text='+E(satz)+'&url='+E(url)+'">X</a><button type="button" id="mm-kopie">'+L.kopie+'</button></div></div></details>'
     +'<details><summary>'+M.h2+'</summary><div class="box"><p>'+M.p2+'</p><a class="kn" href="'+ml(M.b2,M.t2)+'">'+M.k2+'</a><small>'+M.nur+mail+'</small></div></details></div>';
    var m=document.querySelector('main');m.appendChild(sec);
    var k=document.getElementById('mm-kopie');k.addEventListener('click',function(){navigator.clipboard.writeText(url).then(function(){k.textContent=L.kopiert;});});
  })();

  /* Deckt das Lenormand-Skript spaet noch eine Karte auf, waehrend Tarot gewaehlt ist, wird sie zurueckgenommen */
  if(klick&&window.MutationObserver)new MutationObserver(function(){
    if(!tarot()||!$$('img.vorn',F).some(function(i){return (i.getAttribute('src')||'').indexOf('/img/k')===0;}))return;
    zu();daten().then(function(){var k=merk();if(k){auf(knoepfe[1],k);hinweis(L.heute+k.name+L.tippe);}else hinweis(L.zieh);});
  }).observe(F,{subtree:true,attributes:true,attributeFilter:['src']});
  setze(welt);scroll();platz();
  setTimeout(platz,600);setTimeout(platz,1800);
})();
