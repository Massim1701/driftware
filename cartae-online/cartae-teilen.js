/* Tageskarte teilen: Knopfreihe im Karten-Fenster (#tk). Nichts wird geladen oder gesendet, bevor jemand klickt. */
(function(){
  var dlg=document.getElementById('tk');if(!dlg)return;
  var acts=dlg.querySelector('.lb-acts');if(!acts)return;
  var lang=(document.documentElement.lang||'de').slice(0,2);
  var T={
    de:{h:'Teilen:',t:'Meine Tageskarte: {n}. {k}',b:'/karten/',u:'https://cartae.online/',c:'Link kopieren',ok:'Link kopiert.',l:'Gefällt mir'},
    en:{h:'Share:',t:'My daily card: {n}. {k}',b:'/en/lenormand-cards/',u:'https://cartae.online/en/',c:'Copy link',ok:'Link copied.',l:'Like'},
    es:{h:'Compartir:',t:'Mi carta del día: {n}. {k}',b:'/es/cartas-lenormand/',u:'https://cartae.online/es/',c:'Copiar enlace',ok:'Enlace copiado.',l:'Me gusta'},
    it:{h:'Condividi:',t:'La mia carta del giorno: {n}. {k}',b:'/it/carte-lenormand/',u:'https://cartae.online/it/',c:'Copia link',ok:'Link copiato.',l:'Mi piace'},
    fr:{h:'Partager :',t:'Ma carte du jour : {n}. {k}',b:'/fr/cartes-lenormand/',u:'https://cartae.online/fr/',c:'Copier le lien',ok:'Lien copié.',l:'J’aime'}
  }[lang]||null;
  if(!T)return;
  var IC={"WhatsApp": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z", "Telegram": "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z", "Facebook": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "X": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z", "Pinterest": "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"};
  var IS={SMS:'<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',L:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'};
  var FC={WhatsApp:'#25D366',Telegram:'#26A5E4',Facebook:'#1877F2',Pinterest:'#E60023'};
  function svg(n){return '<svg viewBox="0 0 24 24" aria-hidden="true" class="tk-ic">'+(IC[n]?'<path d="'+IC[n]+'" fill="'+(FC[n]||'currentColor')+'"/>':IS[n]||'')+'</svg>';}
  var E=encodeURIComponent;
  var ziele=[
    ['WhatsApp',function(x){return 'https://wa.me/?text='+E(x.t+' '+x.u);}],
    ['Telegram',function(x){return 'https://t.me/share/url?url='+E(x.u)+'&text='+E(x.t);}],
    ['Facebook',function(x){return 'https://www.facebook.com/sharer/sharer.php?u='+E(x.u);}],
    ['X',function(x){return 'https://twitter.com/intent/tweet?text='+E(x.k)+'&url='+E(x.u);}],
    ['Pinterest',function(x){return 'https://www.pinterest.com/pin/create/button/?url='+E(x.u)+'&media='+E(x.m)+'&description='+E(x.t);}],
    ['SMS',function(x){return 'sms:?&body='+E(x.t+' '+x.u);}]
  ];
  var st=document.createElement('style');
  st.textContent='.tk-share{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:14px 0 0}.tk-share-h{font-size:.9rem;opacity:.8;margin-right:2px}.tk-share-b,.tk-herz{font:inherit;font-size:.9rem;line-height:1;display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;text-decoration:none;cursor:pointer;opacity:.9}.tk-share-b:hover,.tk-herz:hover{opacity:1;background:rgba(184,145,63,.18)}.tk-ic{width:16px;height:16px;flex:none}.tk-herz svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8}.tk-herz[aria-pressed=true]{color:#B8913F;border-color:#B8913F}.tk-herz[aria-pressed=true] svg{fill:#B8913F}.tk-share-i{font-size:.85rem;opacity:.85}';
  document.head.appendChild(st);
  var herz=document.createElement('button');herz.type='button';herz.className='tk-herz';herz.setAttribute('aria-pressed','false');
  herz.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" stroke-linejoin="round"/></svg><span></span>';
  herz.lastChild.textContent=T.l;
  function nm(){return ((document.getElementById('tk-name')||{}).textContent||'').replace(/ /g,' ').trim();}
  function lies(){try{return JSON.parse(localStorage.getItem('cartae-herz')||'{}');}catch(e){return {};}}
  function zeigeHerz(){var n=nm();herz.setAttribute('aria-pressed',n&&lies()[n]?'true':'false');}
  herz.addEventListener('click',function(){var n=nm();if(!n)return;var h=lies();if(h[n])delete h[n];else h[n]=1;try{localStorage.setItem('cartae-herz',JSON.stringify(h));}catch(e){}zeigeHerz();});
  var tn=document.getElementById('tk-name');
  if(tn&&window.MutationObserver)new MutationObserver(zeigeHerz).observe(tn,{childList:true,characterData:true,subtree:true});
  var p=document.createElement('p');p.className='tk-share';p.appendChild(herz);
  var hh=document.createElement('span');hh.className='tk-share-h';hh.textContent=T.h;p.appendChild(hh);
  var as=[];
  ziele.forEach(function(z){
    var a=document.createElement('a');a.className='tk-share-b';a.innerHTML=svg(z[0])+'<span>'+z[0]+'</span>';a.setAttribute('aria-label',z[0]);
    if(z[0]!=='SMS'){a.target='_blank';a.rel='noopener noreferrer';}
    a.href='#';a._f=z[1];p.appendChild(a);as.push(a);
  });
  var cp=document.createElement('button');cp.type='button';cp.className='tk-share-b';cp.innerHTML=svg('L')+'<span></span>';cp.lastChild.textContent=T.c;p.appendChild(cp);
  var info=document.createElement('span');info.className='tk-share-i';info.setAttribute('role','status');info.setAttribute('aria-live','polite');p.appendChild(info);
  acts.parentNode.insertBefore(p,acts.nextSibling);
  function daten(){
    var n=(document.getElementById('tk-name')||{}).textContent||'';n=n.replace(/ /g,' ').trim();
    var im=document.getElementById('tk-bild'),m='';
    if(im&&im.getAttribute('src')&&im.getAttribute('src').indexOf('data:')!==0){try{m=new URL(im.getAttribute('src'),location.href).href;}catch(e){}}
    var kw=((document.getElementById('tk-kw')||{}).textContent||'').replace(/\s+/g,' ').trim();
    var s=n.toLowerCase();if(lang==='de')s=s.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue');s=s.replace(/œ/g,'oe').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
    var u=s?'https://cartae.online'+T.b+s+'/?utm_source=teilen':T.u;
    function tx(id){return ((document.getElementById(id)||{}).textContent||'').replace(/\s+/g,' ').trim();}
    var kern=tx('tk-kern'),rat=tx('tk-rat'),re_=document.getElementById('tk-rat'),rb=re_&&re_.parentNode?re_.parentNode.querySelector('b'):null,rl=rb?rb.textContent.trim():'';
    var kopf=T.t.split('{n}')[0]+n+(kw?'\n'+kw:''),rz=rat?rl+' '+rat:'';
    var voll=[kopf,kern,rz].filter(Boolean).join('\n\n');
    var kurz=voll;
    if(kurz.length>250)kurz=[kopf,rz].filter(Boolean).join('\n\n');
    if(kurz.length>250){var r2=kurz.slice(0,249),i=r2.lastIndexOf(' ');kurz=(i>kopf.length?r2.slice(0,i):r2)+'\u2026';}
    return {t:voll,k:kurz,u:u,m:m||'https://cartae.online/img/t/de-17.jpg'};
  }
  function setze(){var x=daten();as.forEach(function(a){a.href=a._f(x);});}
  as.forEach(function(a){a.addEventListener('click',setze);a.addEventListener('focus',setze);a.addEventListener('pointerdown',setze);});
  cp.addEventListener('click',function(){
    var x=daten(),s=x.t+' '+x.u;
    function fertig(){info.textContent=T.ok;}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(fertig).catch(function(){});}
  });
  setze();
})();
