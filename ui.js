/* UI loader: picks the Classic or the Modern interface before anything is drawn.
   The choice lives in localStorage ('tracks-ui'); ?ui=classic or ?ui=modern in the address also sets it.
   Both interfaces share the same library, settings and cloud data. Switching reloads the page.
   A narrow window (under 640px, same limit as the phone layout) always gets the Classic interface, because that is the native
   mobile layout; widening the window brings the Modern one back. Only when the layout is on Auto: Settings > Layout can force PC. */
(function(){
  var s=document.currentScript,part=s&&s.getAttribute('data-part'),ui='classic',pref='modern',pc=false,auto=true,NARROW=640;
  /* the Modern look is for PC only: same test the app uses for its PC layout (mouse or trackpad, not touch) */
  try{var l=localStorage.getItem('tracks-layout');auto=l!=='pc'&&l!=='phone';pc=l==='pc'?true:l==='phone'?false:matchMedia('(hover:hover) and (pointer:fine)').matches}catch(e){}
  var small=function(){return auto&&innerWidth<NARROW};
  try{var q=new URLSearchParams(location.search).get('ui');if(pc&&(q==='classic'||q==='modern'))localStorage.setItem('tracks-ui',q);pref=localStorage.getItem('tracks-ui')==='classic'?'classic':'modern'}catch(e){}
  if(pc&&pref==='modern'&&!small())ui='modern';
  var d=ui==='classic'?'classic/':'';
  window.__UI={mode:ui,dir:d,pc:pc};
  var want=function(){return(pc&&pref==='modern'&&!small())?'modern':'classic'};
  if(part==='css'){document.documentElement.setAttribute('data-ui',ui);document.write('<link rel="stylesheet" href="'+d+'style.css">')}
  if(part==='js'){
    var L=(ui==='classic'?['00-oldlogo']:[]).concat(['01-foundation','02-media-ui','03-player-actions','04-layout-controls','05-library-tools'],ui==='modern'?['06-modern']:[]);
    L.forEach(function(n){document.write('<script src="'+d+'js/'+n+'.js"><\/script>')});
  }
  if(part==='css'){
    /* resizing across the phone limit swaps the interface (a reload). Wait until the resizing stops, and carry the song on */
    var rt=0;
    var check=function(){
      clearTimeout(rt);
      rt=setTimeout(function(){
        if(want()===ui)return;
        try{var a=document.getElementById('au');if(a&&!a.paused)sessionStorage.setItem('tracks-resume','1');if(typeof saveLast==='function')saveLast(true)}catch(e){}
        location.reload();
      },350);
    };
    /* three triggers, because a hosted copy (installed app, snapped or maximised window) does not always fire a plain resize: resize, the width media query, and coming back from the back/forward cache */
    addEventListener('resize',check);
    try{var mq=matchMedia('(max-width:'+(NARROW-1)+'px)');if(mq.addEventListener)mq.addEventListener('change',check);else if(mq.addListener)mq.addListener(check)}catch(e){}
    try{if(window.visualViewport)visualViewport.addEventListener('resize',check)}catch(e){}
    addEventListener('pageshow',function(ev){if(ev.persisted)check()});
    addEventListener('load',check);
    /* Settings > Look > Interface style */
    document.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('[data-uisw]');if(!b)return;
      var v=b.getAttribute('data-uisw');if(v===ui)return;
      try{localStorage.setItem('tracks-ui',v)}catch(x){}
      b.disabled=true;b.textContent='Switching\u2026';
      setTimeout(function(){location.reload()},120);
    });
  }
})();
