/* Weihnachtsaktion: endet 23.12.2026 23:59:59 MEZ (22:59:59 UTC). Danach kehren alle Preise automatisch zurueck. */
(function(){
  var ENDE=Date.UTC(2026,11,23,22,59,59);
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
