/* Umschalter Lenormand | Tarot | Sibilla | Kipper auf den fünf Startseiten, dazu der Block Mitmachen. */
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
  var WELTEN=['lenormand','tarot','sibilla','kipper'];
  var DECK={
    sibilla:{name:'Sibilla',n:52,seite:{de:'/sibilla/',en:'/en/sibilla-cards/',es:'/es/cartas-sibila/',it:'/it/carte-sibilla/',fr:'/fr/cartes-sibylle/'},rueck:'/img/sibilla/BACK.webp',key:'cartae-tageskarte-s'},
    kipper:{name:'Kipper',n:36,seite:{de:'/Kipper/',en:'/en/kipper-cards/',es:'/es/cartas-kipper/',it:'/it/carte-kipper/',fr:'/fr/cartes-kipper/'},rueck:'/img/kipper/Rueckseite.jpg',key:'cartae-tageskarte-k'}
  };
  var HORO={de:'horoskop',en:'horoscope',es:'horoscopo',it:'oroscopo',fr:'horoscope'}[lang];
  /* {d} = Deckname, {n} = Anzahl */
  var N={
   de:{entdecken:'{d} Karten entdecken, kostenlos',alle:'Alle {n} Karten mit Bedeutung · kostenlos',h2:'Entdecke die {n} {d} Karten',lead:'Jede Karte mit Bild, Bedeutung, Rat und Kombinationen.',deine:'Deine {d} Tageskarte: ',heute:'Deine {d} Tageskarte heute: ',zu:'Und was sagt {d} dazu?',meine:'Meine {d} Tageskarte: '},
   en:{entdecken:'Explore {d} cards, free',alle:'All {n} cards with meanings · free',h2:'Explore the {n} {d} cards',lead:'Every card with picture, meaning, advice and combinations.',deine:'Your {d} daily card: ',heute:'Your {d} daily card today: ',zu:'And what does {d} say?',meine:'My {d} daily card: '},
   es:{entdecken:'Descubrir las cartas {d}, gratis',alle:'Las {n} cartas con su significado · gratis',h2:'Descubre las {n} cartas {d}',lead:'Cada carta con imagen, significado, consejo y combinaciones.',deine:'Tu carta {d} del día: ',heute:'Tu carta {d} de hoy: ',zu:'¿Y qué dice {d}?',meine:'Mi carta {d} del día: '},
   it:{entdecken:'Scopri le carte {d}, gratis',alle:'Tutte le {n} carte con significato · gratis',h2:'Scopri le {n} carte {d}',lead:'Ogni carta con immagine, significato, consiglio e combinazioni.',deine:'La tua carta {d} del giorno: ',heute:'La tua carta {d} di oggi: ',zu:'E cosa dice {d}?',meine:'La mia carta {d} del giorno: '},
   fr:{entdecken:'Découvrir les cartes {d}, gratuit',alle:'Les {n} cartes et leur signification · gratuit',h2:'Découvre les {n} cartes {d}',lead:'Chaque carte avec image, signification, conseil et combinaisons.',deine:'Ta carte {d} du jour : ',heute:'Ta carte {d} aujourd’hui : ',zu:'Et que dit {d} ?',meine:'Ma carte {d} du jour : '}
  }[lang];
  function dname(w){return w==='sibilla'&&lang==='fr'?'Sibylle':w==='sibilla'&&lang==='es'?'Sibila':w==='tarot'?'Tarot':w==='lenormand'?'Lenormand':DECK[w].name;}
  function satz(k){var w=welt;if(w==='tarot'){return {entdecken:L.entdecken,alle:L.alle,h2:L.h2,lead:L.lead,deine:L.deine,heute:L.heute,meine:L.meine}[k];}
    return N[k].replace('{d}',dname(w)).replace('{n}',DECK[w].n);}
  function $(s,r){return (r||document).querySelector(s);}
  function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
  function start(){
    var q=new URLSearchParams(location.search).get('welt');if(WELTEN.indexOf(q)>=0)return q;
    try{var s=localStorage.getItem('cartae-welt');if(WELTEN.indexOf(s)>=0)return s;}catch(e){}
    var p='';try{var r=new URL(document.referrer);if(r.host===location.host)p=r.pathname;}catch(e){}
    if(/sibil|sibyl/i.test(p))return 'sibilla';if(/kipper/i.test(p))return 'kipper';
    return /^\/(karten|lenormand|lernen|((en|es|it|fr)\/(learn|aprender|imparare|apprendre|lenormand-cards|cartas-lenormand|carte-lenormand|cartes-lenormand)))(\/|$)/.test(p)?'lenormand':'tarot';
  }
  var welt=start();
  /* eigen = alles ausser Lenormand: eigener Faecher, eigene Tageskarte */
  function eigen(){return welt!=='lenormand';}
  var st=document.createElement('style');
  st.textContent=
   '.welt{display:inline-flex;gap:4px;padding:5px;border-radius:999px;background:rgba(255,255,255,.82);border:1px solid #D4AE5E;box-shadow:0 8px 24px -14px rgba(30,30,60,.45);position:relative;z-index:4}'
  +'.welt button{font:600 1.05rem/1 var(--serif,Georgia,serif);border:0;border-radius:999px;padding:12px 26px;background:transparent;color:#1E3328;cursor:pointer;transition:background .25s,color .25s}'
  +'.welt button[data-w=lenormand][aria-pressed=true]{background:#2C5A44;color:#FBF6EC}'
  +'.welt button[data-w=tarot][aria-pressed=true]{background:#3B57B5 !important;color:#FFF3CF !important}'
  +'.welt button[data-w=sibilla][aria-pressed=true]{background:#8A3B3B !important;color:#FFF3CF !important}.welt button[data-w=kipper][aria-pressed=true]{background:#6B4A2A !important;color:#FFF3CF !important}'
  +'.wall .reihe[data-typ]{display:none}html:not([data-welt]) .wall .reihe[data-typ=l],html[data-welt=lenormand] .wall .reihe[data-typ=l],html[data-welt=tarot] .wall .reihe[data-typ=t],html[data-welt=sibilla] .wall .reihe[data-typ=s],html[data-welt=kipper] .wall .reihe[data-typ=k]{display:block}.wall .welt.reihen{justify-self:center;align-self:center;width:max-content;max-width:100%;display:flex;margin:0 auto}html body section.wall .head{display:grid!important;grid-template-columns:auto minmax(0,1fr)!important;column-gap:24px;row-gap:18px;align-items:center}html body section.wall .head h2{grid-column:1;grid-row:2;margin:0}html body section.wall .head .welt.reihen{grid-column:2;grid-row:2}html body section.wall .head p{grid-column:2;grid-row:1;justify-self:end;max-width:34em;margin:0}@media(max-width:860px){html body section.wall .head{grid-template-columns:minmax(0,1fr)!important}html body section.wall .head h2{grid-column:1;grid-row:1}html body section.wall .head .welt.reihen{grid-column:1;grid-row:2}html body section.wall .head p{grid-column:1;grid-row:3;justify-self:start}}html body section.wall .kart{flex:0 0 clamp(115px,11.9vw,170px)!important}html body section.wall .kart,html body section.wall .kart img{height:188px!important}@media(max-width:700px){html body section.wall .kart,html body section.wall .kart img{height:163px!important}}html body .welt.fest.doppelt{opacity:0;pointer-events:none}'
  +'@media(max-width:700px){html body .welt button{padding:11px 11px;font-size:.92rem}html body .welt.fest{white-space:nowrap;max-width:calc(100vw - 16px)}html body .welt.fest button{padding:10px 10px;font-size:.88rem}}@media(max-width:360px){html body .welt button{padding:10px 8px;font-size:.82rem}}'
  +'.welt.oben{margin:0 0 12px}@media(max-width:700px){html body .hero-neu .welt.oben{order:0 !important;margin:14px 0 14px}}'
  +'.welt.fest{position:fixed;left:50%;bottom:16px;transform:translateX(-50%) translateY(90px);opacity:0;pointer-events:none;z-index:40;transition:.3s}.welt.fest.da{transform:translateX(-50%);opacity:1;pointer-events:auto}.welt.fest button{padding:10px 20px;font-size:.95rem}'
  +'html[data-welt=tarot] .hero-neu h1,html[data-welt=tarot] .hero-neu .tag,html[data-welt=tarot] .hero-neu .hint{color:#1B2A5A}'
  +'html[data-welt=tarot] .hero-neu .pill.gruen{background:#1B2A5A;border-color:#1B2A5A}'
  +'html:not([data-welt=lenormand]) #lernpfad{display:none}html[data-welt=lenormand] #tarotpfad{display:none}'
  +'#tarotpfad .lp-ue,#tarotpfad h2{color:#1B2A5A}'
  +'html:not([data-welt=lenormand]) #tk .lb-kern:has(#tk-rat),html:not([data-welt=lenormand]) #tk .tk-share,html:not([data-welt=lenormand]) #tk-teilen{display:none}html[data-welt=lenormand] #w-teilen{display:none}'
  +'#w-teilen{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}#w-teilen a,#w-teilen button{font:inherit;font-size:.9rem;color:inherit;text-decoration:none;background:transparent;border:1px solid currentColor;border-radius:999px;padding:8px 14px;cursor:pointer}'
  +'#w-bruecke{display:block;margin-top:16px;width:100%;font:600 1rem var(--serif,Georgia,serif);border:1px solid #D4AE5E;border-radius:999px;padding:12px 18px;background:#F3DC9C;color:#1B2A5A;cursor:pointer}'
  +'.welt[hidden]{display:none !important}';
  document.head.appendChild(st);

  function schalter(cls){
    var d=document.createElement('div');d.className='welt '+cls;d.setAttribute('role','group');d.setAttribute('aria-label',L.waehlen);
    WELTEN.map(function(w){return [w,dname(w)];}).forEach(function(w){var b=document.createElement('button');b.type='button';b.dataset.w=w[0];b.textContent=w[1];b.addEventListener('click',function(){setze(w[0]);});d.appendChild(b);});
    return d;
  }
  var hz=$('.hero-neu .hintzeile')||F,oben=schalter('oben');hz.parentNode.insertBefore(oben,hz);
  var fest=schalter('fest');document.body.appendChild(fest);
  /* Eine Kartenreihe mit Umschalter (26.12.): gezeigt wird das gewaehlte Deck */
  var wand=$('section.wall'),wfuss=wand&&$('.wall-fuss a',wand),wlink=wand&&$('.head p a',wand),wreihe=null;
  if(wand&&$('.reihe[data-typ=s]',wand)){
    wreihe=schalter('reihen');$('.head',wand).appendChild(wreihe);
    if(window.IntersectionObserver)new IntersectionObserver(function(e){fest.classList.toggle('doppelt',e[0].isIntersecting);}).observe($('.wall-fuss',wand).parentNode);
    /* beim Umschalten bleibt der Umschalter an seiner Stelle, auch wenn sich weiter oben etwas aendert */
    wreihe.addEventListener('click',function(){var y=wreihe.getBoundingClientRect().top,f=function(){var d=wreihe.getBoundingClientRect().top-y;if(d)scrollBy({top:d,behavior:'instant'});};[0,60,350,900].forEach(function(z){setTimeout(f,z);});},true);
  }
  var W={de:{l:'Die Bedeutung jeder {d}-Karte nachlesen',d:'{d}-Karten gratis ausdrucken'},en:{l:'Read the meaning of every {d} card',d:'Print the {d} cards for free'},
    es:{l:'Lee el significado de cada carta {d}',d:'Imprimir gratis las cartas {d}'},it:{l:'Leggi il significato di ogni carta {d}',d:'Stampa gratis le carte {d}'},fr:{l:'Lire la signification de chaque carte {d}',d:'Imprimer gratuitement les cartes {d}'}}[lang];
  var LEX={lenormand:{de:'/karten/',en:'/en/lenormand-cards/',es:'/es/cartas-lenormand/',it:'/it/carte-lenormand/',fr:'/fr/cartes-lenormand/'},tarot:{de:'/tarot-karten/',en:'/en/tarot-cards/',es:'/es/cartas-de-tarot/',it:'/it/carte-dei-tarocchi/',fr:'/fr/cartes-de-tarot/'}};
  function drucken(w){
    if(w==='lenormand')return lang==='de'?'/lenormand/':'/lenormand/'+lang+'/';
    if(w==='tarot')return lang==='de'?'/Tarot/':'/Tarot/'+lang+'/';
    if(w==='kipper')return lang==='de'?'/Kipper/drucken/':'/Kipper/drucken/'+lang+'/';
    return DECK.sibilla.seite[lang]+{de:'drucken',en:'print-cards',es:'imprimir-cartas',it:'stampare',fr:'imprimer-cartes'}[lang]+'/';
  }
  function reihe(w){
    if(!wreihe)return;
    if(wfuss){wfuss.href=drucken(w);wfuss.textContent=W.d.replace('{d}',dname(w));}
    if(wlink){wlink.href=(LEX[w]||DECK[w].seite)[lang];wlink.textContent=W.l.replace('{d}',dname(w));}
  }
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

  var lGold=$('.hero-neu .cta a.pill.gold:not([data-tk])'),lDecks=$('.hero-neu .vidhint a[href="#lernpfad"]');
  var alt={g:lGold&&[lGold.getAttribute('href'),lGold.textContent],v:lDecks&&[lDecks.getAttribute('href'),lDecks.innerHTML]};
  var lbilder=$$('.k img',F).map(function(i){return i.getAttribute('src');}),klick=!!$('button.k',F);

  /* Dialog: Teilen und Bruecke */
  var txt=$('.lb-txt',dlg);
  var tl=document.createElement('div');tl.id='w-teilen';txt.appendChild(tl);
  var br=document.createElement('button');br.type='button';br.id='w-bruecke';txt.appendChild(br);
  br.addEventListener('click',function(){setze(eigen()?'lenormand':'tarot');oeffnen();});

  var lager={};
  function daten(){
    var w=welt;if(lager[w]){T=lager[w];return Promise.resolve(T);}
    var q=w==='tarot'?fetch(base+'galerie.json',{cache:'force-cache'}).then(function(r){return r.json();}).then(function(g){return g.filter(function(x){return x.typ==='t';});})
      :fetch(DECK[w].seite[lang]+HORO+'/karten.json').then(function(r){return r.json();}).then(function(g){return g.map(function(x){return {nr:x.n,g:x.img,name:x.name,kw:x.kw,kern:x.kern,url:x.url};});});
    return q.then(function(g){lager[w]=g;if(welt===w)T=g;return g;});
  }
  function schluessel(){return welt==='tarot'?'cartae-tageskarte-t':DECK[welt].key;}
  function merk(){try{var m=JSON.parse(localStorage.getItem(schluessel())||'null');if(m&&m.d===heute)return T[m.n];}catch(e){}return null;}
  function waehle(){var k=merk();if(!k){k=T[Math.floor(Math.random()*T.length)];try{localStorage.setItem(schluessel(),JSON.stringify({d:heute,n:T.indexOf(k)}));}catch(e){}}return k;}
  var knoepfe=$$('button.k',F);
  function zu(){F.classList.remove('gezogen');knoepfe.forEach(function(b){b.classList.remove('um','sofort');b.setAttribute('aria-label',L.karte);var v=$('.vorn',b);v.removeAttribute('src');});}
  function auf(b,k){var v=$('.vorn',b);v.src=k.g;v.alt=k.name;b.classList.add('um');F.classList.add('gezogen');b.setAttribute('aria-label',(eigen()?satz('deine'):L.deine)+k.name);}
  function hinweis(t){var h=document.getElementById('hint');if(h)h.textContent=t;}

  function fuelle(k){
    var i=document.getElementById('tk-bild');i.src=k.g;i.alt=k.name;
    ['name','kw','kern'].forEach(function(f){document.getElementById('tk-'+f).textContent=k[f];});
    var l=document.getElementById('tk-lernen');if(l)l.href=k.url;
    var u='https://cartae.online'+k.url+'?utm_source=teilen',kopf=satz('meine')+k.name+(k.kw?'\n'+k.kw:''),t=[kopf,k.kern].filter(Boolean).join('\n\n'),x=t,E=encodeURIComponent;
    if(x.length>250){var r=x.slice(0,249),p=r.lastIndexOf('. '),a=r.lastIndexOf(' ');x=p>kopf.length+40?r.slice(0,p+1):(a>kopf.length?r.slice(0,a):kopf)+'\u2026';}
    tl.innerHTML='<span>'+L.teilen+'</span>';
    [['WhatsApp','https://wa.me/?text='+E(t+' '+u)],['Facebook','https://www.facebook.com/sharer/sharer.php?u='+E(u)],['X','https://twitter.com/intent/tweet?text='+E(x)+'&url='+E(u)]].forEach(function(z){var a=document.createElement('a');a.href=z[1];a.textContent=z[0];a.target='_blank';a.rel='noopener noreferrer';tl.appendChild(a);});
    var c=document.createElement('button');c.type='button';c.textContent=L.kopie;c.addEventListener('click',function(){navigator.clipboard.writeText(t+' '+u).then(function(){c.textContent=L.kopiert;});});tl.appendChild(c);
  }
  function oeffnen(){
    if(!eigen()){br.textContent=L.zuT;var tn=document.getElementById('tk-lernen');if(tn)tn.href='/lernen/';var a=$('.pill.gold[data-tk]');if(a)a.click();return;}
    br.textContent=L.zuL;
    daten().then(function(){var k=waehle();fuelle(k);dlg.classList.add('offen');dlg.setAttribute('aria-hidden','false');document.getElementById('tk-x').focus();});
  }
  /* Tarot faengt die Klicks ab, bevor das Lenormand-Skript sie sieht */
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('#faecher button.k'),a=e.target.closest&&e.target.closest('[data-tk]');
    if(!eigen()){if(a||b)br.textContent=L.zuT;return;}
    if(!b&&!a)return;
    e.preventDefault();e.stopPropagation();
    if(a){oeffnen();return;}
    daten().then(function(){
      var k=waehle();
      if(b.classList.contains('um')){oeffnen();return;}
      if(F.classList.contains('gezogen')){hinweis(L.eine+k.name+L.tippe);return;}
      auf(b,k);hinweis(satz('deine')+k.name);setTimeout(oeffnen,900);
    });
  },true);

  var kSpan=kl&&$('span',kl),kA=kl&&$('a',kl),kAlt=kA&&[kSpan.innerHTML,kA.getAttribute('href'),kA.textContent];
  var kTarot=$('a[href="/api/kaufen?p=tarot'+(lang==='de'?'':'-'+lang)+'"]');
  var kName={de:'Tarot-Buch',en:'The Tarot book',es:'El libro de Tarot',it:'Il libro sui Tarocchi',fr:'Le livre sur le Tarot'}[lang];
  function leisteSetzen(){
    if(!kA||!kTarot)return;
    /* fuer Sibilla und Kipper gibt es noch kein Buch: keine Kaufleiste */
    kl.style.display=DECK[welt]?'none':'';var mb=document.getElementById('tk-mehr');if(mb)mb.style.display=DECK[welt]?'none':'';
    kSpan.innerHTML=welt==='tarot'?'<b>'+kName+'</b> · PDF':kAlt[0];
    kA.setAttribute('href',welt==='tarot'?kTarot.getAttribute('href'):kAlt[1]);
    kA.textContent=welt==='tarot'?kTarot.textContent.trim():kAlt[2];
  }
  function setze(w){
    welt=w;try{localStorage.setItem('cartae-welt',w);}catch(e){}
    document.documentElement.dataset.welt=w;
    $$('.welt button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.w===w));});
    dlg.classList.remove('offen');dlg.setAttribute('aria-hidden','true');
    zu();
    var w=welt;$$('.rueck',F).forEach(function(i){i.src=w==='tarot'?'/img/tarot-rueckseite.webp?v=2':DECK[w]?DECK[w].rueck:'/img/rueckseite.webp';});
    /* Fester Fächer (EN, ES, IT, FR): Bilder je nach Welt */
    if(!klick)$$('.k img',F).forEach(function(i,n){if(w==='lenormand'){i.src=lbilder[n];return;}daten().then(function(g){if(welt===w)i.src=g[[17,19,18][n%3]].g;});});
    var seite=w==='tarot'?L.tarotseite:DECK[w]&&DECK[w].seite[lang];
    if(lGold){lGold.href=eigen()?seite:alt.g[0];(lGold.querySelector('span')||lGold).textContent=eigen()?satz('entdecken'):alt.g[1].trim();}
    if(lDecks){lDecks.href=eigen()?'#tarotpfad':alt.v[0];lDecks.innerHTML=eigen()?'<span class="pl" aria-hidden="true">▶</span>'+satz('alle'):alt.v[1];}
    if(eigen()){tp.querySelector('h2').textContent=satz('h2');tp.querySelector('.lp-lead').textContent=satz('lead');tp.querySelector('.lp-grid').innerHTML='';}
    hinweis(L.zieh);leisteSetzen();reihe(w);
    if(eigen()){
      daten().then(function(){
        if(welt!==w)return;var k=merk();if(k&&klick){auf(knoepfe[1],k);hinweis(satz('heute')+k.name+L.tippe);}
        var g=$('.lp-grid',tp);if(!g.childNodes.length)[0,1,2].forEach(function(i){var c=T[i],a=document.createElement('a');a.className='lp-k';a.href=c.url;a.innerHTML='<img src="'+c.g.replace('-g.webp','-s.webp')+'" alt="'+c.name+'" loading="lazy"><b>'+(c.nr)+'</b><span class="lp-t">'+c.name+'</span><span class="lp-r">'+c.kw+'</span>';g.appendChild(a);});
      });
    }else if(klick){
      fetch(base+'karten-daten.json').then(function(r){return r.json();}).then(function(d){
        if(eigen())return;try{var m=JSON.parse(localStorage.getItem('cartae-tageskarte')||'null');if(m&&m.d===heute){var k=d.filter(function(x){return x.n===m.n;})[0];auf(knoepfe[1],{g:'/img/k/karte-'+(k.n<10?'0':'')+k.n+'.jpg?v=2',name:k.name});hinweis(L.lheute+k.name+L.tippe);}}catch(e){}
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
      +'#mitmachen .mm-tl{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px}#mitmachen .mm-tl a,#mitmachen .mm-tl button{font:inherit;font-size:.85rem;color:inherit;background:transparent;border:1px solid currentColor;border-radius:999px;padding:6px 12px;text-decoration:none;cursor:pointer}#mitmachen small{display:block;margin-top:10px;opacity:.8}'
      +'#mitmachen .mm-f{display:flex;flex-direction:column;gap:12px;text-align:left;max-width:440px;margin:0 auto}#mitmachen .mm-f label{display:flex;flex-direction:column;gap:4px;font-weight:600}'
      +'#mitmachen .mm-f input:not([type=radio]):not([type=checkbox]),#mitmachen .mm-f textarea{font:inherit;font-size:16px;font-weight:400;color:inherit;background:transparent;border:1px solid #D4AE5E;border-radius:10px;padding:10px 12px;width:100%;box-sizing:border-box}'
      +'#mitmachen .mm-f .mm-ja{flex-direction:row;align-items:flex-start;gap:10px;font-weight:400}#mitmachen .mm-ja input{width:20px;height:20px;flex:none;accent-color:#D4AE5E}'
      +'#mitmachen .mm-f .kn{border:0;cursor:pointer;align-self:center}#mitmachen .mm-f .kn[disabled]{opacity:.6}#mitmachen .mm-m{margin:0;text-align:center;font-weight:600}#mitmachen .mm-m:empty{display:none}#mitmachen .mm-f small{margin:0;text-align:center}#mitmachen .mm-f small a{color:inherit}'
      +'#mitmachen .mm-hp{position:absolute!important;left:-9999px!important;width:1px!important;opacity:0}'
      +'#mitmachen .mm-s{border:0;margin:0;padding:0;display:flex;flex-direction:row-reverse;justify-content:flex-end;flex-wrap:wrap}#mitmachen .mm-s legend{font-weight:600;padding:0;margin-bottom:2px}#mitmachen .mm-s input{position:absolute;opacity:0;width:1px;height:1px}'
      +'#mitmachen .mm-s label{font-size:2rem;line-height:1.2;padding:0 4px;cursor:pointer;color:#8a8f86}#mitmachen .mm-s input:checked~label,#mitmachen .mm-s label:hover,#mitmachen .mm-s label:hover~label{color:#D4AE5E}#mitmachen .mm-s input:focus-visible+label{outline:2px solid #D4AE5E}#mitmachen .mm-u{position:absolute;left:-9999px}'
      +'#mm-band{display:flex;align-items:center;gap:8px;max-width:920px;margin:0 auto 16px;position:relative;border-top:1px solid rgba(212,174,94,.55);border-bottom:1px solid rgba(212,174,94,.55)}#mm-band[hidden]{display:none}'
      +'#mm-band .mm-fenster{flex:1;min-width:0;overflow:hidden;white-space:nowrap;cursor:pointer;padding:9px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}'
      +'#mm-band .mm-zug{display:inline-flex;gap:56px;font-size:.92rem;will-change:transform}#mm-band .mm-zug>span{display:inline-flex;gap:10px;align-items:baseline}#mm-band b{color:#D4AE5E;font-weight:400;letter-spacing:1px}#mm-band cite{font-style:italic;opacity:.7}'
      +'#mm-band .mm-info summary{min-height:0;border:0;padding:4px 6px;font-size:.95rem;opacity:.6}#mm-band .mm-info summary::after{content:none}#mitmachen #mm-band details[open]{flex-basis:auto}#mm-band .mm-info small{position:absolute;right:0;bottom:calc(100% + 6px);width:min(320px,90vw);padding:10px 12px;border:1px solid #D4AE5E;border-radius:12px;background:#FBF6EC;color:#1E3328;text-align:left;white-space:normal;z-index:5;margin:0}';
    document.head.appendChild(css);
    var sec=document.createElement('section');sec.id='mitmachen';
    /* Formulare statt E-Mail (23.12.2026): kein Mailprogramm noetig, nichts erscheint ohne Freigabe */
    var F5={
     de:{name:'Name oder Spitzname',sterne:'Deine Wertung',st:'Sterne',text:'Dein Text (bis 500 Zeichen)',web:'Adresse deiner Webseite',dtext:'Kurz zu dir und deinem Deck (bis 500 Zeichen)',jaR:'Name, Sterne und Text dürfen auf cartae.online veröffentlicht werden.',jaD:'Name, Webadresse und Text dürfen auf cartae.online veröffentlicht werden.',send:'Absenden',danke:'Danke! Wir lesen deinen Eintrag, bevor er erscheint. Deine Nummer zum Löschen: ',fehl:'Das hat nicht geklappt. Bitte versuche es später noch einmal.',f:{name:'Bitte gib einen Namen an.',sterne:'Bitte wähle 1 bis 5 Sterne.',text:'Bitte schreib mindestens 10 Zeichen.',url:'Bitte prüfe die Webadresse.',ja:'Bitte setze das Häkchen.',oft:'Zu viele Einträge. Bitte versuche es in einer Stunde noch einmal.'},ohne:'Ohne E-Mail. Wir speichern keine IP-Adresse.',ds:'Datenschutz',dp:'/privacy.html',hinweis:'Rezensionen lesen wir vor der Veröffentlichung. Ob die Verfasser Cartae genutzt haben, prüfen wir nicht. Kritik veröffentlichen wir genauso, Werbung, Beleidigungen, politische Parolen und persönliche Daten nicht.',von:'von 5'},
     en:{name:'Name or nickname',sterne:'Your rating',st:'stars',text:'Your text (up to 500 characters)',web:'Your website address',dtext:'A few words about you and your deck (up to 500 characters)',jaR:'Name, stars and text may be published on cartae.online.',jaD:'Name, web address and text may be published on cartae.online.',send:'Send',danke:'Thank you! We read your entry before it appears. Your number for deletion: ',fehl:'That did not work. Please try again later.',f:{name:'Please enter a name.',sterne:'Please choose 1 to 5 stars.',text:'Please write at least 10 characters.',url:'Please check the web address.',ja:'Please tick the box.',oft:'Too many entries. Please try again in an hour.'},ohne:'No email needed. We do not store your IP address.',ds:'Privacy',dp:'/en/privacy-policy/',hinweis:'We read reviews before publishing them. We do not check whether the authors have used Cartae. We publish criticism too, but no advertising, insults, political slogans or personal data.',von:'out of 5'},
     es:{name:'Nombre o apodo',sterne:'Tu valoración',st:'estrellas',text:'Tu texto (hasta 500 caracteres)',web:'Dirección de tu web',dtext:'Unas palabras sobre ti y tu baraja (hasta 500 caracteres)',jaR:'El nombre, las estrellas y el texto pueden publicarse en cartae.online.',jaD:'El nombre, la dirección web y el texto pueden publicarse en cartae.online.',send:'Enviar',danke:'¡Gracias! Leemos tu texto antes de que aparezca. Tu número para borrarlo: ',fehl:'No ha funcionado. Inténtalo más tarde.',f:{name:'Escribe un nombre.',sterne:'Elige de 1 a 5 estrellas.',text:'Escribe al menos 10 caracteres.',url:'Revisa la dirección web.',ja:'Marca la casilla.',oft:'Demasiados envíos. Inténtalo dentro de una hora.'},ohne:'Sin correo. No guardamos tu dirección IP.',ds:'Privacidad',dp:'/es/politica-de-privacidad/',hinweis:'Leemos las reseñas antes de publicarlas. No comprobamos si sus autores han usado Cartae. También publicamos las críticas, pero no publicidad, insultos, consignas políticas ni datos personales.',von:'de 5'},
     it:{name:'Nome o soprannome',sterne:'La tua valutazione',st:'stelle',text:'Il tuo testo (fino a 500 caratteri)',web:'Indirizzo del tuo sito',dtext:'Due parole su di te e sul tuo mazzo (fino a 500 caratteri)',jaR:'Nome, stelle e testo possono essere pubblicati su cartae.online.',jaD:'Nome, indirizzo web e testo possono essere pubblicati su cartae.online.',send:'Invia',danke:'Grazie! Leggiamo il tuo testo prima che appaia. Il tuo numero per cancellarlo: ',fehl:'Non ha funzionato. Riprova più tardi.',f:{name:'Inserisci un nome.',sterne:'Scegli da 1 a 5 stelle.',text:'Scrivi almeno 10 caratteri.',url:'Controlla l’indirizzo web.',ja:'Spunta la casella.',oft:'Troppi invii. Riprova tra un’ora.'},ohne:'Senza e-mail. Non salviamo il tuo indirizzo IP.',ds:'Privacy',dp:'/it/informativa-privacy/',hinweis:'Leggiamo le recensioni prima di pubblicarle. Non verifichiamo se gli autori hanno usato Cartae. Pubblichiamo anche le critiche, ma non pubblicità, insulti, slogan politici o dati personali.',von:'su 5'},
     fr:{name:'Prénom ou pseudo',sterne:'Ta note',st:'étoiles',text:'Ton texte (500 caractères max.)',web:'Adresse de ton site',dtext:'Quelques mots sur toi et ton jeu (500 caractères max.)',jaR:'Le nom, les étoiles et le texte peuvent être publiés sur cartae.online.',jaD:'Le nom, l’adresse web et le texte peuvent être publiés sur cartae.online.',send:'Envoyer',danke:'Merci ! Nous lisons ton message avant qu’il apparaisse. Ton numéro pour le supprimer : ',fehl:'Cela n’a pas fonctionné. Réessaie plus tard.',f:{name:'Indique un nom.',sterne:'Choisis de 1 à 5 étoiles.',text:'Écris au moins 10 caractères.',url:'Vérifie l’adresse web.',ja:'Coche la case.',oft:'Trop d’envois. Réessaie dans une heure.'},ohne:'Sans e-mail. Nous n’enregistrons pas ton adresse IP.',ds:'Confidentialité',dp:'/fr/confidentialite/',hinweis:'Nous lisons les avis avant de les publier. Nous ne vérifions pas si leurs auteurs ont utilisé Cartae. Nous publions aussi les critiques, mais pas la publicité, les insultes, les slogans politiques ni les données personnelles.',von:'sur 5'}
    }[lang];
    function formular(art){
      var r=art==='rezension',h='<form class="mm-f" data-art="'+art+'" novalidate><label>'+F5.name+'<input name="name" maxlength="40" autocomplete="nickname"></label>';
      if(r){h+='<fieldset class="mm-s"><legend>'+F5.sterne+'</legend>';for(var i=5;i>0;i--)h+='<input type="radio" name="sterne" id="mm-s'+i+'" value="'+i+'"><label for="mm-s'+i+'" title="'+i+' '+F5.st+'"><span class="mm-u">'+i+' '+F5.st+'</span>★</label>';h+='</fieldset>';}
      else h+='<label>'+F5.web+'<input name="url" maxlength="200" inputmode="url" autocomplete="url" autocapitalize="off"></label>';
      return h+'<label>'+(r?F5.text:F5.dtext)+'<textarea name="text" rows="4" maxlength="500"></textarea></label>'
       +'<input class="mm-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'
       +'<label class="mm-ja"><input type="checkbox" name="ja"><span>'+(r?F5.jaR:F5.jaD)+'</span></label>'
       +'<button type="submit" class="kn">'+F5.send+'</button><p class="mm-m" role="status" aria-live="polite"></p>'
       +'<small>'+F5.ohne+' <a href="'+F5.dp+'#rezensionen">'+F5.ds+'</a></small></form>';
    }
    sec.innerHTML='<div class="mm"><details><summary>'+M.h1+'</summary><div class="box"><p>'+M.p1+'</p>'+formular('deck')
     +'<div class="mm-tl"><a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+E(satz+' '+url)+'">WhatsApp</a><a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u='+E(url)+'">Facebook</a><a target="_blank" rel="noopener noreferrer" href="https://twitter.com/intent/tweet?text='+E(satz)+'&url='+E(url)+'">X</a><button type="button" id="mm-kopie">'+L.kopie+'</button></div></div></details>'
     +'<details><summary>'+M.h2+'</summary><div class="box"><p>'+M.p2+'</p>'+formular('rezension')+'</div></details></div>';
    var m=document.querySelector('main');m.appendChild(sec);
    var k=document.getElementById('mm-kopie');k.addEventListener('click',function(){navigator.clipboard.writeText(url).then(function(){k.textContent=L.kopiert;});});
    [].forEach.call(sec.querySelectorAll('form.mm-f'),function(f){
      f.addEventListener('submit',function(e){
        e.preventDefault();
        var art=f.getAttribute('data-art'),m=f.querySelector('.mm-m'),b=f.querySelector('button[type=submit]'),el=f.elements;
        var d={art:art,sprache:lang,name:el.name.value,text:el.text.value,ja:el.ja.checked,website:el.website.value};
        if(art==='rezension'){var w=f.querySelector('input[name=sterne]:checked');d.sterne=w?+w.value:0;}else d.url=el.url.value;
        var fehl=d.name.trim().length<2?'name':art==='rezension'&&!d.sterne?'sterne':art==='deck'&&!d.url.trim()?'url':d.text.trim().length<10?'text':!d.ja?'ja':'';
        if(fehl){m.textContent=F5.f[fehl];return;}
        b.disabled=true;m.textContent='';
        fetch('/post/neu',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
          .then(function(r){return r.json();}).then(function(j){
            if(j.ok){f.innerHTML='<p class="mm-m">'+F5.danke+'<b></b></p>';f.querySelector('b').textContent=j.nummer;}
            else{b.disabled=false;m.textContent=F5.f[j.feld]||F5.fehl;}
          }).catch(function(){b.disabled=false;m.textContent=F5.fehl;});
      });
    });
    /* Laufband mit den freigegebenen Rezensionen; Texte nur als Text einsetzen */
    var band=document.createElement('div');band.id='mm-band';band.hidden=true;
    band.innerHTML='<div class="mm-fenster" tabindex="0"><div class="mm-zug"></div></div><details class="mm-info"><summary>ⓘ</summary><small></small></details>';
    sec.insertBefore(band,sec.firstChild);
    var fenster=band.firstChild,zug=fenster.firstChild,lauf=null,halt={};
    band.querySelector('small').textContent=F5.hinweis;band.querySelector('summary').setAttribute('aria-label',F5.hinweis);
    function stopp(warum,an){halt[warum]=an;if(!lauf)return;if(halt.maus||halt.fokus||halt.tipp||halt.weg)lauf.pause();else lauf.play();}
    fenster.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')stopp('maus',true);});
    fenster.addEventListener('pointerleave',function(){stopp('maus',false);});
    fenster.addEventListener('focus',function(){stopp('fokus',fenster.matches(':focus-visible'));});
    fenster.addEventListener('blur',function(){stopp('fokus',false);});
    fenster.addEventListener('click',function(){stopp('tipp',!halt.tipp);});
    function starten(){
      if(matchMedia('(prefers-reduced-motion: reduce)').matches||!zug.animate){fenster.style.overflowX='auto';return;}
      var w=fenster.clientWidth,z=zug.scrollWidth;if(lauf)lauf.cancel();
      lauf=zug.animate([{transform:'translateX('+w+'px)'},{transform:'translateX(-'+z+'px)'}],{duration:(w+z)/45*1000,iterations:Infinity});
      /* beim ersten Blick ist schon Text zu sehen */
      lauf.currentTime=w*.85/45*1000;stopp('',false);
    }
    function laden(){
      fetch('/post/rezensionen').then(function(r){return r.json();}).then(function(j){
        if(!j.ok||!j.liste.length)return;
        j.liste.forEach(function(x){
          var q=document.createElement('span'),st=document.createElement('b'),p=document.createElement('span'),c=document.createElement('cite'),n=x.sterne;
          st.textContent='★★★★★'.slice(0,n)+'☆☆☆☆☆'.slice(0,5-n);st.setAttribute('aria-label',n+' '+F5.von);
          p.textContent='„'+x.text.replace(/\s+/g,' ')+'“';p.lang=x.sprache;c.textContent=x.name;
          q.appendChild(st);q.appendChild(p);q.appendChild(c);zug.appendChild(q);
        });
        band.hidden=false;starten();
      }).catch(function(){});
    }
    if(window.IntersectionObserver){var io=new IntersectionObserver(function(a){
      var da=a[0].isIntersecting;if(da&&!io.geladen){io.geladen=1;laden();}stopp('weg',!da);},{rootMargin:'300px'});io.observe(sec);}
    else laden();
    addEventListener('resize',function(){if(lauf&&!band.hidden)starten();});
  })();

  /* Deckt das Lenormand-Skript spaet noch eine Karte auf, waehrend Tarot gewaehlt ist, wird sie zurueckgenommen */
  if(klick&&window.MutationObserver)new MutationObserver(function(){
    if(!eigen()||!$$('img.vorn',F).some(function(i){return (i.getAttribute('src')||'').indexOf('/img/k/')===0;}))return;
    zu();daten().then(function(){var k=merk();if(k){auf(knoepfe[1],k);hinweis(satz('heute')+k.name+L.tippe);}else hinweis(L.zieh);});
  }).observe(F,{subtree:true,attributes:true,attributeFilter:['src']});
  setze(welt);scroll();platz();
  setTimeout(platz,600);setTimeout(platz,1800);
})();

/* Weniger Scrollen (23.12.): engere Startseite */
(function(){var s=document.createElement('style');s.textContent='html body section.price,html body section.wall{padding-top:34px!important;padding-bottom:34px!important}html body section.lernpfad{padding-top:18px!important;padding-bottom:18px!important}@media(max-width:700px){html body section.lernpfad .lp-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}html body section.lernpfad a.lp-k{grid-column:auto!important;padding:8px 4px!important;min-width:0}html body section.lernpfad a.lp-k img{width:100%!important;max-width:92px!important;height:auto!important}html body section.lernpfad a.lp-k .lp-r{display:none}html body section.price .buecher{gap:10px!important}html body section.price .buecher .blatt{display:grid!important;grid-template-columns:88px minmax(0,1fr);column-gap:14px;align-content:center;align-items:center;text-align:left;padding:12px!important;min-height:0!important}html body section.price .buecher .blatt>.fig{display:contents!important}html body section.price .buecher .blatt>.fig>.cover{grid-column:1!important;grid-row:1/span 4;width:88px!important;height:auto!important;margin:0!important;align-self:center}html body section.price .buecher .cover img{width:88px!important;height:auto!important}html body section.price .buecher .cover .siegel{display:none!important}html body section.price .buecher .blatt>.eyebrow-b,html body section.price .buecher .blatt>.titel-b{grid-column:2;margin:0!important;min-height:0!important;text-align:left}html body section.price .buecher .fig>.n,html body section.price .buecher .fig>.cur,html body section.price .buecher .fig>.per{grid-column:2;justify-self:start}html body section.price .buecher .fig>.n{grid-row:3;font-size:2rem!important;line-height:1.1}html body section.price .buecher .fig>.cur{grid-row:3;margin-left:4.9rem;align-self:start}html body section.price .buecher .fig>.per{grid-row:4;font-size:.85rem}html body section.price .buecher .fig>.per br{display:none}html body section.price .buecher .blatt>.bk-d{grid-column:1/-1;margin-top:8px}html body section.price .paket{padding-top:16px!important;padding-bottom:16px!important;gap:8px!important}html body section.price .paket-bilder{display:none!important}}';document.head.appendChild(s);})();

/* Leichter Nebel im Feld "Beide Buecher zusammen" (24.12.) */
(function(){
  var feld=document.querySelector('div.paket');
  if(!feld||feld.querySelector('canvas.nebel'))return;
  var s=document.createElement('style');
  s.textContent='div.paket{position:relative;isolation:isolate;overflow:hidden}canvas.nebel{position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none}@media print{canvas.nebel{display:none}}';
  document.head.appendChild(s);
  var cv=document.createElement('canvas');cv.className='nebel';cv.setAttribute('aria-hidden','true');feld.appendChild(cv);
  var x=cv.getContext('2d');if(!x)return;
  var W=0,H=0,dunkel=false,geprueft=-1e9,sichtbar=false,laeuft=false;
  var ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var HELL=['70,125,95','60,75,140','255,255,255','184,145,63'],DUNKEL=['120,185,145','120,140,230','200,210,225','212,174,94'];
  var z=7;function zufall(){z=(z*16807)%2147483647;return z/2147483647;}
  var n=[];for(var i=0;i<14;i++)n.push({f:i%4,x:zufall(),y:zufall(),r:.5+zufall()*.7,v:(.012+zufall()*.02)*(i%2?1:-1),p:zufall()*6.3});
  function mass(){var d=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);}
  function bild(ms){
    if(ms-geprueft>600||ruhig){geprueft=ms;var m=(getComputedStyle(feld).backgroundColor.match(/[\d.]+/g)||[255,255,255]).map(Number);dunkel=m[0]+m[1]+m[2]<300;}
    if(cv.clientWidth!==W||cv.clientHeight!==H)mass();
    var t=ms/1000+9;x.clearRect(0,0,W,H);
    n.forEach(function(w){
      var r=H*w.r*.6,b=r*2.4,l=W+b*2,cx=(((w.x+t*w.v)%1+1)%1)*l-b,cy=H*(w.y+.22*Math.sin(t*.35+w.p));
      var basis=dunkel?(w.f===2?.09:.13):(w.f===2?.55:.13),a=basis*(.7+.3*Math.sin(t*.5+w.p*2)),f=(dunkel?DUNKEL:HELL)[w.f];
      x.save();x.translate(cx,cy);x.scale(2.4,.8+.25*Math.sin(t*.27+w.p));
      var g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba('+f+','+a+')');g.addColorStop(.55,'rgba('+f+','+a*.45+')');g.addColorStop(1,'rgba('+f+',0)');
      x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore();
    });
  }
  function lauf(ms){if(!sichtbar||document.hidden){laeuft=false;return;}bild(ms);requestAnimationFrame(lauf);}
  function start(){if(ruhig){bild(0);return;}if(!laeuft&&sichtbar&&!document.hidden){laeuft=true;requestAnimationFrame(lauf);}}
  new IntersectionObserver(function(e){sichtbar=e[0].isIntersecting;if(sichtbar)start();}).observe(feld);
  document.addEventListener('visibilitychange',start);
  if(ruhig){new MutationObserver(function(){setTimeout(start,100);}).observe(document.documentElement,{attributes:true});addEventListener('resize',start);}
})();
