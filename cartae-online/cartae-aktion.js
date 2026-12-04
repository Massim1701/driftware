/* Weihnachtsaktion: endet 31.12.2026 23:59:59 MEZ (22:59:59 UTC). Danach kehren alle Preise automatisch zurueck. */
(function(){
  var ENDE=Date.UTC(2026,11,31,22,59,59);
  function p2(n){return (n<10?'0':'')+n;}
  function tick(){
    var rest=ENDE-Date.now();
    if(rest<=0){
      document.documentElement.classList.add('aktion-aus');
      [].forEach.call(document.querySelectorAll('[data-reg]'),function(e){e.textContent=e.getAttribute('data-reg');});
      [].forEach.call(document.querySelectorAll('[data-reg-href]'),function(e){e.setAttribute('href',e.getAttribute('data-reg-href'));});
      return;
    }
    var d=Math.floor(rest/864e5),h=Math.floor(rest%864e5/36e5),m=Math.floor(rest%36e5/6e4),s=Math.floor(rest%6e4/1e3);
    var t=(d>0?d+(d===1?' Tag ':' Tage '):'')+p2(h)+':'+p2(m)+':'+p2(s);
    [].forEach.call(document.querySelectorAll('.aktion-zeit'),function(e){e.textContent=t;});
    setTimeout(tick,1000);
  }
  tick();
})();

(function(){
  var START=new Date(2026,11,24,18,0,0).getTime();
  function p2(n){return (n<10?'0':'')+n;}
  function t(){
    var els=document.querySelectorAll('.rn-count');if(!els.length)return;
    var r=START-Date.now();
    if(r<=0){[].forEach.call(els,function(e){e.parentNode.innerHTML='Die Rauhnächte haben begonnen. <b>Öffne deine Karte.</b>';});return;}
    var d=Math.floor(r/864e5),h=Math.floor(r%864e5/36e5),m=Math.floor(r%36e5/6e4),s=Math.floor(r%6e4/1e3);
    var x=(d>0?d+(d===1?' Tag ':' Tagen '):'')+p2(h)+':'+p2(m)+':'+p2(s);
    [].forEach.call(els,function(e){e.textContent=x;});setTimeout(t,1000);
  }
  t();
})();
