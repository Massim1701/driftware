(async()=>{
/* Seiten ohne Fußzeile (Druckseiten u. a.) bekommen die der Startseite in ihrer Sprache (25.12.) */
if(!document.querySelector('footer')){
  try{
    const l=(document.documentElement.lang||'de').slice(0,2).toLowerCase(), home=['en','es','it','fr'].includes(l)?'/'+l+'/':'/';
    const r=await fetch(home); if(r.ok){
      const q=new DOMParser().parseFromString(await r.text(),'text/html').querySelector('footer');
      if(q){
        q.querySelectorAll('a[href^="#"]').forEach(a=>{const h=a.getAttribute('href'); if(h!=='#top') a.setAttribute('href',home+h); a.removeAttribute('data-tk');});
        const s=document.createElement('style');
        s.textContent='html body footer{clear:both;box-sizing:border-box;color:#E9EFEA;text-align:left;font:400 16px/1.5 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}html body footer *{box-sizing:border-box}html body footer .cols{display:grid;grid-template-columns:repeat(4,1fr) 1.4fr;gap:24px}html body footer .cols a{display:block;color:#E9EFEA;text-decoration:none;border:0;background:none;padding:0;font-weight:400}html body footer .cols a:hover{text-decoration:underline}html body footer .last{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;color:#C4D0C8;font-size:.9rem}html body footer .last .btn{display:inline-flex;align-items:center;width:auto;min-height:40px;margin:0;padding:0 18px;border:0;border-radius:10px;background:#DCE8DF;color:#1E3328;font-size:.9rem;font-weight:600;text-decoration:none}@media(max-width:700px){html body footer .cols{grid-template-columns:1fr 1fr}}@media print{html body footer{display:none!important}}';
        document.head.appendChild(s);
        if(!document.getElementById('top')) document.body.id=document.body.id||'top';
        document.body.appendChild(document.importNode(q,true));
      }
    }
  }catch(e){}
}
/* Cartae-Footer "Milchglas": stellt den großen CARTAE-Footer um (22.12.). Seiten ohne .mark bleiben unberührt. */
(()=>{
  // Mailadresse lesbar machen, wo Cloudflares Entschlüsselungs-Skript fehlt
  const klar=h=>{const r=parseInt(h.slice(0,2),16);let o='';for(let i=2;i<h.length;i+=2)o+=String.fromCharCode(parseInt(h.substr(i,2),16)^r);return o};
  document.querySelectorAll('footer .__cf_email__[data-cfemail]').forEach(e=>{
    const m=klar(e.dataset.cfemail), a=e.closest('a');
    if(a){a.href='mailto:'+m;} e.replaceWith(m);
  });
  document.querySelectorAll('footer a[href*="/cdn-cgi/l/email-protection#"]').forEach(a=>{a.href='mailto:'+klar(a.getAttribute('href').split('#')[1])});
  const f=document.querySelector('footer'), mark=f&&f.querySelector(':scope>.mark');
  if(!mark) return;
  const l=(document.documentElement.lang||'de').slice(0,2).toLowerCase();
  const spr=['de','en','es','it','fr'].includes(l)?l:'de';
  const st=document.createElement('style');
  st.textContent=`
footer.glasfuss{position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;min-height:860px;padding:0;background:#e9ddc9 url(/img/hero-rechts.jpg) center/cover;color:#E9EFEA}
.glasfuss .faecher{position:absolute;left:0;right:0;top:70px;display:flex;justify-content:center}
.glasfuss .faecher img{width:min(19vw,250px);height:auto;aspect-ratio:320/495;margin:0 -1.5vw;border-radius:12px;box-shadow:0 24px 50px rgba(30,51,40,.35)}
.glasfuss .faecher img:nth-child(1){transform:rotate(-12deg) translateY(46px)}
.glasfuss .faecher img:nth-child(2){transform:rotate(-6deg) translateY(12px)}
.glasfuss .faecher img:nth-child(4){transform:rotate(6deg) translateY(12px)}
.glasfuss .faecher img:nth-child(5){transform:rotate(12deg) translateY(46px)}
.glasfuss .glas{position:relative;margin:0 clamp(10px,2vw,28px) clamp(10px,2vw,28px);padding:40px clamp(20px,4vw,56px) 28px;border-radius:26px;background:rgba(30,51,40,.72);border:1px solid rgba(212,174,94,.4)}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glasfuss .glas{background:rgba(30,51,40,.66);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3)}}
.glasfuss .marke{font:400 44px/1 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;color:#D4AE5E;margin:0 0 24px}
@media(max-width:700px){footer.glasfuss{min-height:0;background-size:auto 118%;background-position:center bottom}
.glasfuss .faecher{position:relative;top:0;padding:36px 0 0;margin-bottom:-70px}
.glasfuss .faecher img{width:25vw;margin:0 -2.6vw;border-radius:8px}
.glasfuss .glas{padding-top:30px}.glasfuss .marke{font-size:36px}}
body:has(#kaufleiste.zeigen) footer.glasfuss .glas{margin-bottom:82px}`;
  document.head.appendChild(st);
  const fan=document.createElement('div');
  fan.className='faecher'; fan.setAttribute('aria-hidden','true');
  for(const k of ['l-24','t-17','l-32','t-01','l-31']){
    const i=new Image(320,495); i.alt=''; i.loading='lazy'; i.src=`/img/galerie/${spr}/${k}-s.webp`; fan.appendChild(i);
  }
  const glas=document.createElement('div'); glas.className='glas';
  const marke=document.createElement('p'); marke.className='marke'; marke.textContent='Cartae';
  glas.appendChild(marke);
  [...f.children].forEach(x=>{ if(x!==mark) glas.appendChild(x); });
  mark.remove(); f.append(fan,glas); f.classList.add('glasfuss');
})();

/* Flacherer Footer (23.12.) */
(function(){if(!document.querySelector('footer.glasfuss'))return;var s=document.createElement('style');s.textContent='@media(min-width:701px){html body footer.glasfuss{min-height:600px}html body .glasfuss .faecher{top:36px}html body .glasfuss .faecher img{width:min(14vw,180px)}html body .glasfuss .glas{padding-top:26px}}@media(max-width:700px){html body .glasfuss .faecher{padding-top:14px;margin-bottom:-54px}html body .glasfuss .faecher img{width:19vw}html body .glasfuss .glas{padding:20px 18px 16px}html body .glasfuss .marke{font-size:30px;margin-bottom:12px}html body .glasfuss .cols{gap:12px!important}html body .glasfuss .cols a{margin:0!important;padding:1px 0!important;line-height:1.5!important;min-height:0!important}html body .glasfuss .last{margin-top:10px!important;padding-top:10px!important;gap:8px!important}}@media(min-width:701px){html body footer.glasfuss{min-height:450px}html body .glasfuss .faecher{top:18px}html body .glasfuss .faecher img{width:min(10vw,128px)}html body .glasfuss .glas{padding:18px clamp(20px,4vw,56px) 14px;margin-bottom:12px}html body .glasfuss .marke{font-size:30px;margin-bottom:10px}html body .glasfuss .cols a{margin:0!important;padding:1px 0!important;line-height:1.55!important;min-height:0!important}html body .glasfuss .last{margin-top:10px!important;padding-top:10px!important}}@media(max-width:700px){html body .glasfuss .faecher{padding-top:8px;margin-bottom:-40px}html body .glasfuss .faecher img{width:14vw}html body .glasfuss .glas{padding:12px 14px 10px}html body .glasfuss .marke{font-size:24px;margin-bottom:8px}html body .glasfuss .cols{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}html body .glasfuss .cols a,html body .glasfuss .cols p{font-size:.8rem!important;line-height:1.45!important;overflow-wrap:anywhere;margin-top:0!important}html body .glasfuss .last{font-size:.8rem;margin-top:6px!important;padding-top:6px!important;gap:4px!important;flex-direction:row!important;align-items:center}}@media(min-width:701px){html body .glasfuss .cols{margin:0!important;padding:0!important}html body .glasfuss .marke{margin-bottom:6px}html body .glasfuss .glas{padding-top:12px;padding-bottom:10px}html body .glasfuss .cols a,html body .glasfuss .cols p{font-size:.9rem!important;line-height:1.4!important;margin-top:0!important}html body .glasfuss .faecher{top:10px}}@media(max-width:700px){html body .glasfuss .cols{display:block!important;columns:2;column-gap:16px;margin:0!important}html body .glasfuss .cols>div{display:contents}html body .glasfuss .cols a,html body .glasfuss .cols p{display:block!important;overflow-wrap:normal}html body .glasfuss .faecher{padding-top:10px;margin-bottom:-22px}}';document.head.appendChild(s);})();

/* Handy: Footer ein- und ausfahren (25.12.) */
(()=>{
  const f=document.querySelector('footer.glasfuss'); if(!f) return;
  const l=(document.documentElement.lang||'de').slice(0,2).toLowerCase();
  const T={de:['Fußbereich hochfahren','Fußbereich runterfahren'],en:['Show footer','Hide footer'],es:['Mostrar pie de página','Ocultar pie de página'],it:['Mostra il piè di pagina','Nascondi il piè di pagina'],fr:['Afficher le pied de page','Masquer le pied de page']}[l]||['Show footer','Hide footer'];
  const s=document.createElement('style');
  s.textContent=`.fussknopf{display:none}
@media(max-width:700px){
html body footer.glasfuss .fussknopf{display:flex;align-items:center;justify-content:space-between;width:calc(100% - 20px);margin:10px 10px calc(10px + env(safe-area-inset-bottom));padding:0 18px;min-height:52px;border-radius:16px;border:1px solid rgba(212,174,94,.45);background:#1e3328;color:#D4AE5E;font:400 24px/1 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;cursor:pointer}
.fussknopf i{font-style:normal;font-size:14px;width:30px;height:30px;border-radius:50%;background:#D4AE5E;color:#1e3328;display:grid;place-items:center}
.fussklapp{display:grid;grid-template-rows:1fr;transition:grid-template-rows .35s ease}
.fussklapp>div{min-height:0;overflow:hidden}
footer.glasfuss.zu .fussklapp{grid-template-rows:0fr}
html body footer.glasfuss.zu{background:none}
html body footer.glasfuss .glas .marke{display:none}
body:has(#kaufleiste.zeigen) footer.glasfuss .glas{margin-bottom:10px}
body:has(#kaufleiste.zeigen) footer.glasfuss{padding-bottom:82px}}
@media(prefers-reduced-motion:reduce){.fussklapp{transition:none}}`;
  document.head.appendChild(s);
  const klapp=document.createElement('div'), innen=document.createElement('div');
  klapp.className='fussklapp'; innen.append(...f.children); klapp.append(innen);
  const b=document.createElement('button'); b.type='button'; b.className='fussknopf';
  b.innerHTML='<span>Cartae</span><i aria-hidden="true"></i>';
  f.append(b,klapp);
  const handy=matchMedia('(max-width:700px)'); let zu=true;
  const stell=()=>{
    const z=zu&&handy.matches; f.classList.toggle('zu',z); klapp.inert=z;
    b.lastChild.textContent=z?'▲':'▼'; b.setAttribute('aria-expanded',String(!z)); b.setAttribute('aria-label',T[z?0:1]);
  };
  b.addEventListener('click',()=>{
    zu=!zu; stell();
    if(!zu){ const ende=performance.now()+420; (function mit(){window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}); if(performance.now()<ende) requestAnimationFrame(mit);})(); }
  });
  handy.addEventListener('change',stell); stell();
})();

})();
