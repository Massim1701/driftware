/* Countdown zu den Rauhnaechten. Die Paket-Aktion ist jetzt Dauerpreis. */
(function(){
  var START=new Date(2026,11,24,18,0,0).getTime();
  var L=(document.documentElement.getAttribute('lang')||'de').slice(0,2);
  var W={de:['Tag ','Tagen ','Die Rauhnächte haben begonnen.'],en:['day ','days ','The Rauhnächte have begun.'],es:['día ','días ','Las Rauhnächte han empezado.'],it:['giorno ','giorni ','Le Rauhnächte sono iniziate.'],fr:['jour ','jours ','Les Rauhnächte ont commencé.']}[L]||['Tag ','Tagen ','Die Rauhnächte haben begonnen.'];
  function p2(n){return (n<10?'0':'')+n;}
  function t(){
    var els=document.querySelectorAll('.rn-count');if(!els.length)return;
    var r=START-Date.now();
    if(r<=0){[].forEach.call(els,function(e){e.parentNode.textContent=W[2];});return;}
    var d=Math.floor(r/864e5),h=Math.floor(r%864e5/36e5),m=Math.floor(r%36e5/6e4),s=Math.floor(r%6e4/1e3);
    var x=(d>0?d+' '+(d===1?W[0]:W[1]):'')+p2(h)+':'+p2(m)+':'+p2(s);
    [].forEach.call(els,function(e){e.textContent=x;});setTimeout(t,1000);
  }
  t();
})();
