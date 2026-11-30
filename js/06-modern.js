/* ===== 06-modern.js: additions that belong to the Modern interface only =====
   1. wide list: when the content area is roomy the song list grows and shows Artist, Album and Added columns;
      in a smaller window it falls back to the compact table (cover, title, artist, time)
   2. search keeps the select and sort buttons in view instead of covering them
   3. player bar: a long song name slides across to show itself in full (on song change and on hover) */

const WIDE={min:1060,compact:640,on:null};

/* ---- 1. wide list -------------------------------------------------------- */
SORTS.artistz=['Artist Z to A',(a,b)=>cmp(b.artist||'',a.artist||'')||cmp(a.name,b.name)];
SORTS.albumz=['Album / record Z to A',(a,b)=>cmp(albKey(b),albKey(a))||cmp(a.name,b.name)];

{const _row=rowHtml;rowHtml=function(s,i,withCover){
  let h=_row.apply(this,arguments);
  if(!withCover)return h;
  try{
    const lk=!selMode,al=albumOf(s),ar=artOf(s),ft=featOf(s),rc=recOf(s);
    const who=[ar?artLink(ar,lk):'',ft.length?'feat. '+ft.map(x=>artLink(x,lk)).join(', '):''].filter(Boolean).join(' ');
    const xs=[who,rc&&al?recLink(rc,lk):''].filter(Boolean).join(' \u00b7 ');/* no album: the record moves to the Album column */
    const nm=al?(lk?`<span class="alink" data-act="gotoalb" data-alb="${al.id}">${esc(al.name)}</span>`:esc(al.name)):(rc?recLink(rc,lk):'');
    const k='</span></div><span class="d">',j=h.indexOf(k);
    if(j>0)h=h.slice(0,j)+`</span><span class="xs">${xs}</span><span class="xa">${nm}</span><span class="xd">${s.added?fmtDate(s.added):''}</span></div><span class="d">`+h.slice(j+k.length);
  }catch(e){}
  return h;
}}

/* column headings: [first sort, second sort, first is ascending] */
const COLW={n:['oldest','added',true],t:['az','za',true],a:['artist','artistz',true],m:['album','albumz',true],e:['added','oldest',false],d:['short','long',true]};
const _colSortNarrow=colSort,_colHeadNarrow=colHead;
colSort=function(c){
  if(WIDE.on!==true)return _colSortNarrow(c);
  const p=COLW[c];if(!p)return;
  sortKey=sortKey===p[0]?p[1]:p[0];try{localStorage.setItem('tracks-sort',sortKey)}catch(e){}render();
};
colHead=function(){
  if(WIDE.on!==true)return _colHeadNarrow();
  const k=sortKey,on=c=>COLW[c][0]===k||COLW[c][1]===k,
    arrow=c=>on(c)?`<i class="ca" aria-hidden="true">${(COLW[c][0]===k)===COLW[c][2]?'\u25B2':'\u25BC'}</i>`:'',
    as=c=>on(c)?((COLW[c][0]===k)===COLW[c][2]?'ascending':'descending'):'none',
    b=(c,cls,label,tip)=>`<button type="button" class="${cls}${on(c)?' on':''}" data-col="${c}" aria-sort="${as(c)}" title="${tip}">${label}${arrow(c)}</button>`;
  return `<div class="chr" role="row">${b('n','cn','#','Sort by date added')}<span aria-hidden="true"></span>${b('t','ct','Title','Sort by title')}${b('a','','Artist','Sort by artist')}${b('m','','Album','Sort by album')}${b('e','','Added','Sort by date added')}${b('d','cd','Time','Sort by length')}<span aria-hidden="true"></span></div>`;
};

/* wide mode follows the real width of the list area (it changes with the navigation bar and the side panel) */
function wideSync(){
  const app=document.getElementById('app');if(!app)return;
  const cs=getComputedStyle(app),w=app.clientWidth-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0);/* the list area = app width minus the navigation bar and the side panel */
  const pcl=document.documentElement.dataset.layout==='pc',on=pcl&&w>=WIDE.min;
  /* small list area (narrow window, or a roomy side panel): Spotify style rows, title over artist, no separate artist column */
  document.documentElement.dataset.compact=(pcl&&!on&&w<WIDE.compact)?'on':'off';
  if(on===WIDE.on)return;
  const first=WIDE.on===null;WIDE.on=on;
  document.documentElement.dataset.wide=on?'on':'off';
  if(first)return;
  /* the rows already carry their extra cells (CSS shows or hides them), so only the heading row needs rebuilding: no full re-render */
  try{const h=document.querySelector('#main>.chr');if(h)h.outerHTML=colHead()}catch(e){}
}
/* observing #app (its padding follows the bar and the panel) keeps this out of the way of the app's own observers */
try{let q=0;new ResizeObserver(()=>{if(q)return;q=setTimeout(()=>{q=0;wideSync()},60)}).observe(document.getElementById('app'))}catch(e){}
addEventListener('resize',wideSync);
wideSync();

/* ---- 2. search never covers the select and sort buttons ---------------- */
openSearch=function(){
  const sb=$('#sb');if(!sb||sb.classList.contains('open'))return;
  $('#tb').classList.add('so');sb.classList.add('open');
  const w=sb.getBoundingClientRect().width;
  an(sb,[{width:'40px'},{width:w+'px'}],{duration:300,easing:EASE_OUT});
  $('#sq').focus();
};

/* ---- 3. long song name (player bar AND the Now playing panel): quick slide to show it in full ----
   plays by itself shortly after the song changes, and again every time the pointer or keyboard focus lands on the name */
const MQ=new WeakMap();
const mqReduce=matchMedia('(prefers-reduced-motion:reduce)');
const mqSt=el=>{let s=MQ.get(el);if(!s){s={raf:0,text:null,t:0};MQ.set(el,s)}return s};
function mqStop(el){const s=mqSt(el);if(s.raf)cancelAnimationFrame(s.raf);s.raf=0;el.classList.remove('mq');el.scrollLeft=0}
function mqReveal(el){
  const S=mqSt(el);
  if(!el||S.raf||mqReduce.matches)return;
  const over=el.scrollWidth-el.clientWidth;if(over<4)return;
  el.classList.add('mq');
  const go=Math.min(2400,Math.max(800,over*16)),hold=650,back=Math.round(go*.55),total=300+go+hold+back;
  const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  let t0=0;
  const step=ts=>{
    if(!t0)t0=ts;const t=ts-t0;
    let x;
    if(t<300)x=0;                                  /* short pause so the start is readable */
    else if(t<300+go)x=over*ease((t-300)/go);      /* slide to the end of the name */
    else if(t<300+go+hold)x=over;                  /* stay on the full ending */
    else x=over*(1-ease(Math.min(1,(t-300-go-hold)/back)));
    el.scrollLeft=x;
    if(t<total)S.raf=requestAnimationFrame(step);else{S.raf=0;mqStop(el)}
  };
  S.raf=requestAnimationFrame(step);
}
function mqWatch(id,zoneSel){
  const el=document.getElementById(id);if(!el)return false;
  const S=mqSt(el);
  const sync=()=>{
    const txt=el.textContent;if(txt===S.text)return;
    S.text=txt;el.title=txt;mqStop(el);clearTimeout(S.t);
    S.t=setTimeout(()=>mqReveal(el),900);        /* after the cover change has settled */
  };
  new MutationObserver(sync).observe(el,{childList:true,characterData:true,subtree:true});
  sync();
  const zone=el.closest(zoneSel)||el;
  zone.addEventListener('mouseenter',()=>mqReveal(el));
  zone.addEventListener('focusin',()=>mqReveal(el));
  return true;
}
[['nbt','.nt'],['npt','.npn']].forEach(([id,zone])=>(function wait(n){if(mqWatch(id,zone)||n<=0)return;setTimeout(()=>wait(n-1),250)})(80));

/* ---- 4. navigation bar hide / show: one layout change, then everything glides (no per-frame reflow) ----
   The bar slides on the GPU (CSS); the content area, the top row and the handle are moved from where they were to where they now are. */
const DK={ms:520,ease:'cubic-bezier(.32,.72,0,1)',t:0};
{const _dk=dkMinSet;dkMinSet=function(m){
  const R=document.documentElement,side=R.dataset.layout==='pc'&&(R.dataset.dock==='left'||R.dataset.dock==='right');
  if(!side||R.classList.contains('dkna')||mqReduce.matches||document.hidden||(R.dataset.dkmin==='on')===!!m)return _dk(m);
  const right=R.dataset.dock==='right',els=['#top','#main','#selbar','#dkhandle'].map(s=>document.querySelector(s)).filter(Boolean),
    pos=e=>{const r=e.getBoundingClientRect();return right?r.right:r.left},from=els.map(pos);
  clearTimeout(DK.t);R.classList.add('dkfl');   /* dkfl: the width variable jumps instead of animating */
  _dk(m);
  const to=els.map(pos);
  els.forEach((e,i)=>{const d=from[i]-to[i];if(Math.abs(d)<1)return;
    e.animate([{transform:`translate3d(${d}px,0,0)`},{transform:'translate3d(0,0,0)'}],{duration:DK.ms,easing:DK.ease});});
  DK.t=setTimeout(()=>R.classList.remove('dkfl'),DK.ms+60);
}}
