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
