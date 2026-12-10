/* UI loader: picks the Classic or the Modern interface before anything is drawn.
   Automatic, no setting: a computer (mouse or trackpad, not a phone or tablet) with a window at least 640px wide gets the
   Modern interface; phones, tablets and narrow windows get the Classic one. Both share the same library, settings and cloud data.
   Resizing across the 640px limit swaps the interface (a reload that keeps your place). */
(function(){
  var s=document.currentScript,part=s&&s.getAttribute('data-part'),ui='classic',NARROW=640;
  /* parts: 'css' (head: pick the interface, load its stylesheet, watch for resizing), 'splash' (right after the splash markup),
     'js' (end of body: load the interface's single script) */
  if(part==='splash'){splash();return}
  /* computer test: a mouse-like main pointer, and not a phone / tablet (an iPad with a mouse or asking for the desktop site still counts as a tablet) */
  var pc=false;
  try{
    pc=matchMedia('(hover:hover) and (pointer:fine)').matches;
    if(pc&&/Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent||''))pc=false;
    if(pc&&navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)pc=false;
  }catch(e){}
  var small=function(){return innerWidth<NARROW};
  /* old saved choices from earlier versions (interface style, forced layout, top bar color) are forgotten */
  try{['tracks-ui','tracks-layout','tracks-topbar'].forEach(function(k){localStorage.removeItem(k)})}catch(e){}
  if(pc&&!small())ui='modern';
  window.__UI={mode:ui,pc:pc};
  var want=function(){return(pc&&!small())?'modern':'classic'};
  if(part==='css'){
    document.documentElement.setAttribute('data-ui',ui);
    var l=document.createElement('link');l.rel='stylesheet';l.href=ui+'.css';document.head.appendChild(l);
  }
  if(part==='js'){
    var e=document.createElement('script');e.src=ui+'.js';e.async=false;/* one file per interface: modern.js or classic.js */
    e.onerror=function(){console.error('traXz: could not load '+e.src)};
    (document.body||document.documentElement).appendChild(e);
  }
  if(part==='css'){
    /* resizing across the phone limit swaps the interface (a reload). Wait until the resizing stops, never while a dialog is open
       (it would lose what is being typed), and carry the song and the place in the library over */
    var rt=0;
    /* the moment the window crosses the limit the old interface is hidden (it would sit squeezed in the wrong size until the reload) */
    var st=document.createElement('style');st.textContent='html.swapui #app{visibility:hidden!important}'+
      /* a black cover over EVERYTHING (some buttons live outside #app) that fades in, the same black as the splash that follows, so the switch is one smooth fade: old interface > black > splash > new interface */
      'html::after{content:"";position:fixed;inset:0;z-index:2147483600;background:#000;opacity:0;pointer-events:none;transition:opacity .18s ease-out}'+
      'html.swapui::after{opacity:1;pointer-events:auto}';document.head.appendChild(st);
    var check=function(){
      document.documentElement.classList.toggle('swapui',want()!==ui);
      clearTimeout(rt);
      rt=setTimeout(function(){
        if(want()===ui)return;
        var ov=document.getElementById('ov');
        if(ov&&ov.classList.contains('open')){check();return}
        try{var a=document.getElementById('au');if(a&&!a.paused)sessionStorage.setItem('tracks-resume','1');if(typeof saveLast==='function')saveLast(true);if(window.__swapSave)window.__swapSave()}catch(e){}
        location.reload();
      },200);
    };
    /* three triggers, because a hosted copy (installed app, snapped or maximised window) does not always fire a plain resize: resize, the width media query, and coming back from the back/forward cache */
    addEventListener('resize',check);
    try{var mq=matchMedia('(max-width:'+(NARROW-1)+'px)');if(mq.addEventListener)mq.addEventListener('change',check);else if(mq.addListener)mq.addListener(check)}catch(e){}
    try{if(window.visualViewport)visualViewport.addEventListener('resize',check)}catch(e){}
    addEventListener('pageshow',function(ev){if(ev.persisted)check()});
    addEventListener('load',check);
  }

  /* ---- launch splash (was splash.js): the logo writes itself fast, then fades into the app ---- */
  function splash(){
  var sp=document.getElementById('tsp');if(!sp)return;
  var T=0.52,ready=false,wrote=false,gone=false,rm=false;
  try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
  function go(){if(gone)return;gone=true;sp.classList.add('go');setTimeout(function(){var d=document.getElementById('tspcss');sp.remove();if(d)d.remove()},350)}
  function tryGo(){if(ready&&wrote)go()}
  window.splashReady=function(){ready=true;tryGo()};
  function start(){
    if(rm){sp.classList.add('rm');wrote=true;setTimeout(tryGo,200);return}
    sp.classList.add('run');
    setTimeout(function(){wrote=true;tryGo()},T*1000+60);
  }
  requestAnimationFrame(function(){requestAnimationFrame(start)});
  setTimeout(function(){ready=true;wrote=true;go()},9000);}
})();
