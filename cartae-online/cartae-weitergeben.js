/* Cartae: Teilen auf jeder Seite, kleines Popup links in der Mitte. Nichts wird geladen oder gesendet, bevor jemand klickt. */
(function(){
"use strict";
var p=location.pathname;
if(window.__cartaeWeiter||/\/(druck|print|imprimir|stampa|imprimer)\/|impressum|privacy|datenschutz|datenloeschung|disclaimer|widerruf|verkaufsbedingungen|\/danke|\/agb/i.test(p))return;window.__cartaeWeiter=1;
try{if(/[?&]teilen=1/.test(location.search))sessionStorage.removeItem('cartae.teilen');if(sessionStorage.getItem('cartae.teilen'))return}catch(e){}
var lang=(document.documentElement.lang||'de').slice(0,2);
var T={
de:{karte:"Teil uns mit deinen Freunden",frage:"Teil uns mit deinen Freunden",jahr:"Teil uns mit deinen Freunden",sonst:"Teil uns mit deinen Freunden",los:'Teilen',kop:'Link kopieren',ok:'Link kopiert.'},
en:{karte:"Share us with your friends",frage:"Share us with your friends",jahr:"Share us with your friends",sonst:"Share us with your friends",los:'Share',kop:'Copy link',ok:'Link copied.'},
es:{karte:"Compártenos con tus amigos",frage:"Compártenos con tus amigos",jahr:"Compártenos con tus amigos",sonst:"Compártenos con tus amigos",los:'Compartir',kop:'Copiar enlace',ok:'Enlace copiado.'},
it:{karte:"Condividici con i tuoi amici",frage:"Condividici con i tuoi amici",jahr:"Condividici con i tuoi amici",sonst:"Condividici con i tuoi amici",los:'Condividi',kop:'Copia link',ok:'Link copiato.'},
fr:{karte:"Partagez-nous avec vos amis",frage:"Partagez-nous avec vos amis",jahr:"Partagez-nous avec vos amis",sonst:"Partagez-nous avec vos amis",los:'Partager',kop:'Copier le lien',ok:'Lien copié.'}}[lang];
if(!T)return;
var art=/\/(karten|tarot-karten|lenormand-cards|tarot-cards|cartas-lenormand|cartas-de-tarot|carte-lenormand|carte-dei-tarocchi|cartes-lenormand|cartes-de-tarot)\/[^/]+\//.test(p)?'karte':
 /rauhnaechte\/fragen/.test(p)?'frage':/horoskop|horoscope|horoscopo|oroscopo|orakel|oracle|oraculo|oracolo/.test(p)?'jahr':'sonst';
var h1=document.querySelector('h1'),titel=((h1&&h1.textContent)||document.title).replace(/\s+/g,' ').replace(/\s*\|\s*Cartae.*$/,'').trim();
var c=document.querySelector('link[rel=canonical]'),basis=c?c.href:'https://cartae.online'+p;
function url(n){var u=new URL(basis);u.searchParams.set('utm_source','teilen');u.searchParams.set('utm_medium',n);return u.href}
var enc=encodeURIComponent;
var st=document.createElement('style');
st.textContent="#cw{position:fixed;left:10px;top:50%;transform:translateY(-50%);z-index:44;width:196px;box-sizing:border-box;padding:8px 8px 6px;background:#FBF6EC;color:#1E3328;border:1px solid #D9CDB0;border-radius:12px;box-shadow:0 10px 28px -10px rgba(30,51,40,.4);font-family:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;animation:cw-ein .5s cubic-bezier(.2,.8,.2,1)}"+
"@keyframes cw-ein{from{transform:translate(calc(-100% - 20px),-50%)}}"+
"#cw h2{margin:0 0 4px;padding:0 24px 0 4px;font-size:.85rem;font-weight:600;line-height:1.25;color:#1E3328;text-align:left}"+
"#cw div{display:grid;grid-template-columns:repeat(5,34px);gap:2px}"+
"#cw div a,#cw div button{all:unset;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;cursor:pointer;color:#1E3328}"+
"#cw div a:hover,#cw div button:hover{background:#F3EBD8}#cw div a[title=SMS]{font:700 .62rem system-ui,sans-serif}#cw div a[title=E-Mail]{font-size:1.15rem}#cw svg{width:16px;height:16px;fill:currentColor}"+
"#cw .x{all:unset;position:absolute;top:6px;right:6px;width:24px;height:24px;display:grid;place-items:center;cursor:pointer;color:#5d6a60;font-size:1.1rem;border-radius:6px}"+
"#cw p{margin:0;text-align:center;font:.7rem system-ui,sans-serif;color:#5d6a60}#cw p:empty{display:none}"+
"#cw :focus-visible{outline:2px solid #D4AE5E;outline-offset:1px}"+
"@media print{#cw{display:none}}@media(prefers-reduced-motion:reduce){#cw{animation:none}}";
document.head.appendChild(st);
var box=document.createElement('section');box.id='cw';box.setAttribute('aria-label',T.los);
var h=document.createElement('h2');h.textContent=T[art];box.appendChild(h);
var reihe=document.createElement('div');box.appendChild(reihe);
var meld=document.createElement('p');meld.setAttribute('role','status');box.appendChild(meld);
var IC={"WhatsApp": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z", "Facebook": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "X": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z", "Telegram": "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"};
IC.kopie='M3.9 12a3.100 3.100 0 0 1 3.1-3.100h4V7H7a5 5 0 0 0 0 10h4v-1.900H7A3.100 3.100 0 0 1 3.9 12zM8 13h8v-2H8v2zm9-6h-4v1.900h4a3.100 3.100 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10z';
IC.app='M18 16.100c-.8 0-1.400.3-2 .8l-7.1-4.2c.1-.2.1-.5.1-.7s0-.5-.1-.7L16 7.200c.5.5 1.200.8 2 .8a3 3 0 1 0-3-3c0 .2 0 .5.1.7L8 9.800A3 3 0 1 0 8 14.200l7.1 4.2c-.1.2-.1.4-.1.6a2.900 2.900 0 1 0 3-2.900z';
function zeichen(n){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[n]+'"/></svg>'}
function knopf(n,name,fn){var b=document.createElement('button');b.type='button';b.innerHTML=zeichen(n);b.title=name;b.setAttribute('aria-label',name);b.onclick=fn;reihe.appendChild(b)}
function link(n,href){var a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener';a.innerHTML=zeichen(n);a.title=n;a.setAttribute('aria-label',n);reihe.appendChild(a)}
link('WhatsApp','https://wa.me/?text='+enc(titel+' '+url('whatsapp')));
IC.Instagram="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077";
knopf('Instagram','Instagram',function(){var u=url('instagram');
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({title:titel,url:u}).catch(function(){});return}
 window.open('https://www.instagram.com/','_blank','noopener');navigator.clipboard.writeText(u).then(function(){meld.textContent=T.ok})});
link('Facebook','https://www.facebook.com/sharer/sharer.php?u='+enc(url('facebook')));
link('X','https://twitter.com/intent/tweet?text='+enc(titel)+'&url='+enc(url('x')));
link('Telegram','https://t.me/share/url?url='+enc(url('telegram'))+'&text='+enc(titel));
function wort(t,name,href){var a=document.createElement('a');a.href=href;a.textContent=t;a.title=name;a.setAttribute('aria-label',name);reihe.appendChild(a)}
wort('\u2709\uFE0E','E-Mail','mailto:?subject='+enc(titel)+'&body='+enc(url('mail')));
wort('SMS','SMS','sms:?&body='+enc(titel+' '+url('sms')));
knopf('kopie',T.kop,function(){navigator.clipboard.writeText(url('kopie')).then(function(){meld.textContent=T.ok})});
if(navigator.share)knopf('app',T.los,function(){navigator.share({title:titel,url:url('app')}).catch(function(){})});
var x=document.createElement('button');x.type='button';x.className='x';x.textContent='×';x.setAttribute('aria-label',{de:'Schließen',en:'Close',es:'Cerrar',it:'Chiudi',fr:'Fermer'}[lang]);box.appendChild(x);
/* schmale Bildschirme: erst nach dem Weiterscrollen, damit die Knoepfe oben frei bleiben */
var weg=false;
function da(){if(!box.isConnected&&!weg)document.body.appendChild(box)}
if(innerWidth>=700)setTimeout(da,2000);
else addEventListener('scroll',function s(){if(scrollY>innerHeight*0.9){removeEventListener('scroll',s);da()}},{passive:true});
function zu(){try{sessionStorage.setItem('cartae.teilen','1')}catch(e){}weg=true;box.remove()}
x.onclick=zu;
})();
