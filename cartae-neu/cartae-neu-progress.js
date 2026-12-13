/* Lesefortschritt: goldener Strich oben links, wird beim Scrollen länger. */
(function(){
  var b=document.createElement("div");
  b.setAttribute("aria-hidden","true");
  b.style.cssText="position:fixed;left:0;top:0;height:4px;width:0;background:#D4AE5E;z-index:2147483000;pointer-events:none";
  function u(){var d=document.documentElement,m=d.scrollHeight-innerHeight;b.style.width=(m>0?Math.min(100,scrollY/m*100):0)+"%"}
  document.addEventListener("DOMContentLoaded",function(){document.body.appendChild(b);u()});
  addEventListener("scroll",u,{passive:true});addEventListener("resize",u);
})();
