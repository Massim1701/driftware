/* Schalter fuer die Ruhe-Gestaltung: ?ruhe=1 an, ?ruhe=0 aus, wird im Browser gemerkt. Laeuft im <head>, damit nichts aufblitzt. */
(function(){try{var m=location.search.match(/[?&]ruhe=([01])/);if(m)localStorage.setItem("cartae-ruhe",m[1]);
if(localStorage.getItem("cartae-ruhe")==="1"||window.CARTAE_RUHE_STANDARD===1&&localStorage.getItem("cartae-ruhe")!=="0")document.documentElement.classList.add("ruhe")}catch(e){}})();
