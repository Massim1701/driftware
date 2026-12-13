/* Entwurfs-Werkzeug: Elemente per Maus/Finger verschieben. Nur im Entwurf, nicht auf cartae.online. */
(function(){
  var SEL={"Tannenbaum":"#cartae-hinweis-k","Tageskarte per Mail":"#cm-karte","Silvester":"#cartae-silv","Umfrage-Stern":"#cu-knopf","Moses-Leiste":"#cartae-moses"};
  var KEY="cartae-neu-layout-v1", on=true, st={};
  try{st=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
  function apply(n,el){var o=st[n];if(o)el.style.translate=o[0]+"px "+o[1]+"px"}
  var bound=new WeakSet();
  function bind(n,el){
    if(bound.has(el))return;bound.add(el);apply(n,el);
    var sx,sy,bx,by,drag=false,moved=false;
    el.addEventListener("pointerdown",function(e){
      if(!on)return;drag=true;moved=false;sx=e.clientX;sy=e.clientY;var o=st[n]||[0,0];bx=o[0];by=o[1];
      try{el.setPointerCapture(e.pointerId)}catch(_){}
      e.preventDefault();
    });
    el.addEventListener("pointermove",function(e){
      if(!drag)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;
      st[n]=[Math.round(bx+dx),Math.round(by+dy)];el.style.translate=st[n][0]+"px "+st[n][1]+"px";
    });
    el.addEventListener("pointerup",function(){if(drag){drag=false;save();out()}});
    el.addEventListener("click",function(e){if(on){e.preventDefault();e.stopPropagation()}},true);
  }
  function scan(){for(var n in SEL){var el=document.querySelector(SEL[n]);if(el)bind(n,el)}mark()}
  function mark(){
    for(var n in SEL){var el=document.querySelector(SEL[n]);if(!el)continue;
      el.style.outline=on?"2px dashed #D4AE5E":"";el.style.outlineOffset="4px";el.style.cursor=on?"move":"";el.style.touchAction=on?"none":"";}
  }
  var box=document.createElement("div");
  box.style.cssText="position:fixed;right:12px;bottom:12px;z-index:2147483000;background:#1E3328;color:#FBF6EC;font:500 13px/1.4 system-ui,sans-serif;padding:10px 12px;border-radius:6px;max-width:300px";
  box.innerHTML='<b>Layout verschieben</b><br><span id="cnl-t">Ziehe die gestrichelt umrandeten Elemente.</span><br><button id="cnl-an" style="margin:6px 6px 0 0">Verschieben: an</button><button id="cnl-r" style="margin-top:6px">Zurücksetzen</button><pre id="cnl-o" style="white-space:pre-wrap;margin:8px 0 0;font:12px/1.4 ui-monospace,monospace;color:#D4AE5E;user-select:all"></pre>';
  function out(){var s=[];for(var n in st)s.push(n+": "+st[n][0]+" / "+st[n][1]);box.querySelector("#cnl-o").textContent=s.length?"Werte (rechts / unten):\n"+s.join("\n"):""}
  document.addEventListener("DOMContentLoaded",function(){document.body.appendChild(box);
    box.querySelector("#cnl-an").onclick=function(){on=!on;this.textContent="Verschieben: "+(on?"an":"aus");mark()};
    box.querySelector("#cnl-r").onclick=function(){st={};save();for(var n in SEL){var el=document.querySelector(SEL[n]);if(el)el.style.translate=""}out()};
    out();scan();var t=0,iv=setInterval(function(){scan();if(++t>40)clearInterval(iv)},500);
  });
})();
