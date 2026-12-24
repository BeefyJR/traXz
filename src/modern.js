/* ===== traXz Modern interface (computers) =====
   Merged from: 01-foundation.js, 02-media-ui.js, 03-player-actions.js, 04-layout-controls.js, 05-library-tools.js, 06-modern.js.
   Each original file starts at its own banner below and runs in the same order as before. ===== */

/* >>>>>>>>>> js/01-foundation.js >>>>>>>>>> */


/* ===== BEGIN 01-core.js ===== */
const $=s=>document.querySelector(s),au=$('#au');
/* Performance mode: Off / Auto / On. Auto switches on for weak devices, Data Saver and low battery. It only lightens the look (no frosted glass, no animated media, shorter animations); nothing is removed. */
/* Each feature can be lightened on its own: PF lists them. Off / Auto / On set all of them together; Custom lets you pick (checked = animated). PERF.f[key] is true when that feature runs in its light form. */
const PF=[['glass','Frosted glass','Blurred bars and sheets'],['ui','Interface animations','Sheets and list fades'],['bg','Moving background','Drifting color blobs'],['media','GIF and video covers','Animated instead of still'],['trans','Song change transitions','Slide, cube and flip in the big player']];
const PERF={m:'off',on:false,bat:false,f:{},c:{},sig:''};
try{const v=localStorage.getItem('tracks-perf');if(v==='on'||v==='auto'||v==='off'||v==='custom')PERF.m=v}catch(e){}
try{const c=JSON.parse(localStorage.getItem('tracks-perf-c')||'null');if(c&&typeof c==='object')PF.forEach(k=>{PERF.c[k[0]]=!!c[k[0]]});else PF.forEach(k=>{PERF.c[k[0]]=false})}catch(e){PF.forEach(k=>{PERF.c[k[0]]=false})}
function perfCalc(){
  if(PERF.m==='custom')return false;
  if(PERF.m==='on')return true;if(PERF.m==='off')return false;
  try{const n=navigator;return !!((n.deviceMemory&&n.deviceMemory<=2)||(n.hardwareConcurrency&&n.hardwareConcurrency<=4)||(n.connection&&n.connection.saveData)||PERF.bat)}catch(e){return false}
}
function perfApply(){
  PERF.on=perfCalc();
  PF.forEach(k=>{PERF.f[k[0]]=PERF.m==='custom'?!!PERF.c[k[0]]:PERF.on});
  const d=document.documentElement.dataset,F=PERF.f;
  d.perf=PERF.on?'on':'off';d.pgl=F.glass?'on':'off';d.pui=F.ui?'on':'off';d.pbg=F.bg?'on':'off';d.ptr=F.trans?'on':'off';
  PERF.sig=PF.map(k=>F[k[0]]?1:0).join('');
}
perfApply();
/* the screen is redrawn only when the effective state really changed */
function perfRefresh(){
  const was=PERF.sig;perfApply();
  if(was===PERF.sig)return;try{if(!db)return}catch(e){return}
  try{render()}catch(e){}
  miniSig=null;try{renderMini()}catch(e){}
  if($('#full').classList.contains('open')){fullSig=null;try{renderFull()}catch(e){}}
  try{applyBg();tbgApply();mvEval()}catch(e){}
}
function perfSaveC(){try{localStorage.setItem('tracks-perf-c',JSON.stringify(PERF.c))}catch(e){}}
function setPerf(m){
  m=(m==='on'||m==='auto'||m==='custom')?m:'off';
  if(m==='custom'&&PERF.m!=='custom'){PF.forEach(k=>{PERF.c[k[0]]=!!PERF.f[k[0]]});perfSaveC()}/* Custom starts from whatever is active right now */
  PERF.m=m;try{localStorage.setItem('tracks-perf',PERF.m)}catch(e){}perfRefresh()}
function setPerfF(key,lite){PERF.c[key]=!!lite;perfSaveC();if(PERF.m==='custom')perfRefresh()}
try{if(navigator.getBattery)navigator.getBattery().then(b=>{const f=()=>{PERF.bat=!b.charging&&b.level<=.2;if(PERF.m==='auto')perfRefresh()};b.addEventListener('levelchange',f);b.addEventListener('chargingchange',f);f()}).catch(()=>{})}catch(e){}
const PERF_NOTE={off:'Full looks and animations.',auto:'Lightens things on slow devices, Data Saver or low battery.',on:'Solid bars, still covers and short animations. Playback is not affected.',custom:'Pick which features stay fancy.'};
let lyOn=false;/* lyrics mode of the big player  */
const ICON={lysync:'M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z',cut:'M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm0 12c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3z',norm:'M7 3.5h10L12 9.5zM7 20.5h10L12 14.5zM3.5 11h17v2h-17z',rst:'M12 5V2L8 6l4 4V7c3.31 0 6 2.69 6 6 0 2.97-2.17 5.43-5 5.91v2.02c3.95-.49 7-3.85 7-7.93 0-4.42-3.58-8-8-8zm-6 8c0-1.65.67-3.15 1.76-4.24L6.34 7.34C4.9 8.79 4 10.79 4 13c0 4.08 3.05 7.44 7 7.93v-2.02c-2.83-.48-5-2.94-5-5.91z',fxi:'M10.5 4.5a1.5 1.5 0 013 0v15a1.5 1.5 0 01-3 0zM6 8a1.5 1.5 0 013 0v8a1.5 1.5 0 01-3 0zM15 8a1.5 1.5 0 013 0v8a1.5 1.5 0 01-3 0zM1.5 10.5a1.5 1.5 0 013 0v3a1.5 1.5 0 01-3 0zM19.5 10.5a1.5 1.5 0 013 0v3a1.5 1.5 0 01-3 0z',plist:'M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 5h-3v5.5c0 1.38-1.12 2.5-2.5 2.5S10 13.88 10 12.5s1.12-2.5 2.5-2.5c.57 0 1.08.19 1.5.51V5h4v2zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z',tune:'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',edit:'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',szs:'M3 3h5v5H3zM9.5 3h5v5h-5zM16 3h5v5h-5zM3 9.5h5v5H3zM9.5 9.5h5v5h-5zM16 9.5h5v5h-5zM3 16h5v5H3zM9.5 16h5v5h-5zM16 16h5v5h-5z',szm:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',szl:'M5 5h14v14H5z',play:'M8 5v14l11-7z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',next:'M6 6l9 6-9 6zM17 6h2v12h-2z',prev:'M18 6l-9 6 9 6zM5 6h2v12H5z',
more:'M12 8a2 2 0 100-4 2 2 0 000 4zm0 6a2 2 0 100-4 2 2 0 000 4zm0 6a2 2 0 100-4 2 2 0 000 4z',down:'M7 10l5 5 5-5z',
shuffle:'M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z',
repeat:'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z',
undo:'M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z',
repeat1:'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z',
plus:'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z',
search:'M15.5 14h-.8l-.3-.3A6.5 6.5 0 109.5 16a6.5 6.5 0 004.2-1.6l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 110-9 4.5 4.5 0 010 9z',
close:'M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z',
filter:'M3 6h18v2H3V6zm4 5h10v2H7v-2zm3 5h4v2h-4v-2z',
folder:'M10 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2h-8l-2-2z',
addpl:'M14 10H3v2h11v-2zm0-4H3v2h11V6zM3 16h7v-2H3v2zm11-2v3h-3v2h3v3h2v-3h3v-2h-3v-3h-2z',
clock:'M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z',
vol:'M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8v8a4.5 4.5 0 002.5-4z',
sun:'M12 7a5 5 0 100 10 5 5 0 000-10zM2 13h2v-2H2v2zm18 0h2v-2h-2v2zM11 2v2h2V2h-2zm0 18v2h2v-2h-2zM5.99 4.58L4.58 5.99l1.41 1.41 1.42-1.41-1.42-1.42zm12.02 12.02l-1.41 1.41 1.41 1.42 1.42-1.42-1.42-1.41zM18.01 5.99l1.41-1.41-1.41-1.42-1.42 1.42 1.42 1.41zM5.99 18.01l-1.41-1.41-1.42 1.41 1.42 1.42 1.41-1.42z',moon:'M12 3a9 9 0 109 9c0-.46-.04-.92-.1-1.36a5.5 5.5 0 01-4.51 2.36 5.5 5.5 0 01-5.5-5.5c0-1.85.92-3.49 2.33-4.48A9.1 9.1 0 0012 3z',volx:'M16.5 12A4.5 4.5 0 0014 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0021 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 003.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z',sel:'M22 7h-9v2h9V7zm0 8h-9v2h9v-2zM5.54 11L2 7.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 11zm0 8L2 15.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 19z',check:'M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z',palette:'M12 3a9 9 0 000 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.4c2 0 3.6-1.6 3.6-3.6C21 6.6 16.9 3 12 3zM6.5 12a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm3-4a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm5 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm3 4a1.5 1.5 0 110-3 1.5 1.5 0 010 3z',tag:'M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16z',arrow:'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',chev:'M15.4 7.4L14 6l-6 6 6 6 1.4-1.4L10.8 12z',dots:'M6 10a2 2 0 100 4 2 2 0 000-4zm12 0a2 2 0 100 4 2 2 0 000-4zm-6 0a2 2 0 100 4 2 2 0 000-4z',pencil:'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',image:'M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',trash:'M6 19a2 2 0 002 2h8a2 2 0 002-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',up:'M12 8l-6 6 1.4 1.4L12 10.8l4.6 4.6L18 14z',qm:'M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z'};
ICON.gear='M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z';ICON.phone='M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z';ICON.desk='M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z';ICON.devices='M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z';
ICON.goto='M5 11h11.17l-5.59-5.59L12 4l8 8-8 8-1.41-1.41L16.17 13H5z';ICON.album='M12 2a10 10 0 100 20 10 10 0 000-20zM12 4.4a7.6 7.6 0 110 15.2 7.6 7.6 0 010-15.2zM12 5.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM12 7.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zM12 8.1a3.9 3.9 0 100 7.8 3.9 3.9 0 000-7.8zM12 10.8a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z';const FLD='M10 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2h-8l-2-2z';ICON.folderplus=FLD+'M11 9h2v3h3v2h-3v3h-2v-3H8v-2h3z';ICON.filep='M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM11 12h2v2h2v2h-2v2h-2v-2H9v-2h2z';ICON.impfld=FLD+'M11 9h2v3h2.5L12 16l-3.5-4H11z';ICON.impalb=FLD+'M12 9a4 4 0 110 8 4 4 0 010-8zM12 11.6a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8z';ICON.imppl=FLD+'M13.6 9.5L16 11.4v1.8l-2.4-1.4zM12.2 9.5h1.4v6.5h-1.4zM10.5 14.6a1.6 1.6 0 110 3.2 1.6 1.6 0 010-3.2z';ICON.spotify='M12 2a10 10 0 100 20 10 10 0 000-20zM6 9Q12.2 6.8 18.2 10l-.7 1.5Q12 8.7 6.7 10.6zM7 12.6Q12 11 16.8 13.6l-.6 1.4Q11.8 12.6 7.5 14zM7.8 15.7Q12 14.6 15.6 16.6l-.5 1.3Q11.8 16.2 8.3 17.1z';ICON.trans='M9 7h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9a2 2 0 012-2zM1.5 12L5 8v8zM22.5 12L19 8v8z';ICON.minus='M12 2a10 10 0 100 20 10 10 0 000-20zm5 11H7v-2h10v2z';ICON.reorder='M3 15h18v-2H3v2zm0 4h18v-2H3v2zm0-8h18V9H3v2zm0-6v2h18V5H3z';ICON.unalb='M19 13H5v-2h14v2z';
ICON.albrec='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm0-5.5c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z';ICON.albjoin='M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z';ICON.albskip='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM4 12c0-4.42 3.58-8 8-8 1.85 0 3.55.63 4.9 1.69L5.69 16.9C4.63 15.55 4 13.85 4 12zm8 8c-1.85 0-3.55-.63-4.9-1.69L18.31 7.1C19.37 8.45 20 10.15 20 12c0 4.42-3.58 8-8 8z';
ICON.mic='M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z';
ICON.swaph='M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z';
ICON.note='M12 3v10.55A4 4 0 1014 17V7h4V3z';
ICON.share='M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z';
{const R='M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2zm2 0v14h14V5z';ICON.dkt=R+'M5 5h14v3H5z';ICON.dkl=R+'M5 5h3v14H5z';ICON.dkr=R+'M16 5h3v14h-3z';ICON.dkb=R+'M5 16h14v3H5z'}
{const B1='M5 15h3v5H5z',B2='M10.5 10h3v10h-3z',B3='M16 4h3v16h-3z',S1='M5 19h3v1H5z',S2='M10.5 19h3v1h-3z',S3='M16 19h3v1h-3z';
ICON.lvl1=B1+S2+S3;ICON.lvl2=B1+B2+S3;ICON.lvl3=B1+B2+B3}
ICON.wave='M3 10h2v4H3zm4-4h2v12H7zm4-3h2v18h-2zm4 6h2v6h-2zm4 2h2v2h-2z';
ICON.power='M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42A6.92 6.92 0 0119 12c0 3.87-3.13 7-7 7A6.995 6.995 0 017.58 6.58L6.17 5.17A8.932 8.932 0 003 12a9 9 0 0018 0c0-2.74-1.23-5.18-3.17-6.83z';
ICON.stopsq='M6 6h12v12H6z';
ICON.up='M7 14l5-5 5 5z';
ICON.pin='M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z';
ICON.unpin='M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3zM3.3 2.3L2 3.6 20.4 22l1.3-1.3z';
ICON.eye='M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17a5 5 0 110-10 5 5 0 010 10zm0-8a3 3 0 100 6 3 3 0 000-6z';
ICON.eyeoff='M2 4.27L3.27 3 21 20.73 19.73 22l-2.9-2.9A11.4 11.4 0 0112 19.5C7 19.5 2.73 16.39 1 12a11.7 11.7 0 013.6-4.9L2 4.27zM12 7a5 5 0 015 5c0 .65-.13 1.26-.36 1.83L14.8 12A3 3 0 0012 9l-1.1-1.1c.33-.6.7-.9 1.1-.9zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65a3 3 0 003 3c.22 0 .44-.03.65-.08l1.55 1.55A5 5 0 017.53 9.8zM12 4.5c5 0 9.27 3.11 11 7.5a11.8 11.8 0 01-2.67 3.9l-1.43-1.43A9.6 9.6 0 0020.8 12 9.8 9.8 0 0012 6.5c-.7 0-1.4.07-2.05.2L8.4 5a11.9 11.9 0 013.6-.5z';
ICON.reset='M12 5V2L8 6l4 4V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z';
ICON.out='M1 18v3h3c0-1.66-1.34-3-3-3zm0-4v2c2.76 0 5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4v2c4.97 0 9 4.03 9 9h2c0-6.08-4.93-11-11-11zm20-7H3c-1.1 0-2 .9-2 2v3h2V5h18v14h-7v2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z';
ICON.move='M10 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2h-8l-2-2zm4 7l4 4-4 4v-3H8v-2h6v-3z';
ICON.dlsel='M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z';
const _icC=new Map();
const ic=(n,s)=>{const k=n+'|'+(s||'');let v=_icC.get(k);if(v===void 0){v=`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${s?`style="width:${s}px;height:${s}px"`:''}><path d="${ICON[n]}"/></svg>`;_icC.set(k,v)}return v};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* images that reach an HTML attribute must be real image data (data:image/... or blob:), never free text from a backup, a sync file or a link */
const _SI=new Map(),SI_OK=/^(?:data:image\/[a-z0-9.+-]+(?:;[a-z0-9=.+-]+)*;base64,|data:image\/[a-z0-9.+-]+,|blob:)[^\s"'<>()\\]*$/i;
const safeImg=u=>{if(typeof u!=='string'||!u)return '';let r=_SI.get(u);if(r===undefined){r=SI_OK.test(u)?u:'';if(_SI.size>2000)_SI.clear();_SI.set(u,r)}return r};
const fmt=t=>{if(!t||!isFinite(t))return '0:00';t=Math.round(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
/* playback state shared by Trim and Transitions */
let uvol=1,TR=null;
const LP={g:null,u:null,key:null,busy:0,iv:0,vs:null},LPN={id:null,left:0,tail:0,t:0};   /* section loop state, see Section loop */
const XF={arm:0,id:null,pl:null,tm:0,pre:null,preId:null,g:null,gp:0,live:0,iv:0,ov:0,inr:0,mid:0,ended:0,pend:null};
ICON.cut='M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm0 12c-1.1 0-2-.89-2-2s.89-2 2-2 2 .89 2 2-.9 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3z';
const cmp=(a,b)=>String(a).localeCompare(String(b),undefined,{sensitivity:'base',numeric:true});
/* search folding: case and accents are ignored ("Beyonce" finds "Beyoncé", "Sigur Ros" finds "Sigur Rós"); punctuation is kept so "AC/DC" still matches as typed */
const FOLDX={'ø':'o','ł':'l','đ':'d','ð':'d','ß':'ss','æ':'ae','œ':'oe','þ':'th','ı':'i'};
const fold=t=>String(t==null?'':t).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[øłđðßæœþı]/g,c=>FOLDX[c]);

/* colors */
const hue=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h};
function hsl2rgb(h,s,l){h=((h%360)+360)%360/360;const f=n=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l);return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return [f(0),f(8),f(4)].map(v=>Math.round(v*255))}
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;let h=0;if(d){h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}const l=(M+m)/2;return [h,d?d/(1-Math.abs(2*l-1)):0,l]}
function dominant(img){
  const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.drawImage(img,0,0,24,24);
  const d=x.getImageData(0,0,24,24).data,bins=Array.from({length:12},()=>({w:0,r:0,g:0,b:0}));
  for(let i=0;i<d.length;i+=4){const [h,s,l]=rgb2hsl(d[i],d[i+1],d[i+2]),w=s*(1-Math.abs(2*l-1))+.02,b=bins[Math.floor(h/30)%12];b.w+=w;b.r+=d[i]*w;b.g+=d[i+1]*w;b.b+=d[i+2]*w}
  const b=bins.reduce((p,q)=>q.w>p.w?q:p),[h,s]=rgb2hsl(b.r/b.w,b.g/b.w,b.b/b.w);
  return hsl2rgb(h,Math.min(Math.max(s,.45),.85),.52);
}
const colorFromUrl=url=>new Promise(r=>{const i=new Image();i.onload=()=>{try{r(dominant(i))}catch(e){r(null)}};i.onerror=()=>r(null);i.src=url});

/* motion helpers (transform and opacity only, skipped for reduced motion) */
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const EASE='cubic-bezier(.22,.8,.24,1)',EASE_OUT='cubic-bezier(.16,1,.3,1)';
const SP=.6; /* global animation speed factor, lower is faster */
const an=(el,kf,o)=>{if(!el||RM.matches||!el.animate)return null;const k=PERF.f.ui?.3:SP;return el.animate(kf,Object.assign({},o,{duration:Math.max(1,Math.round((o.duration||0)*k)),delay:Math.round((o.delay||0)*k)}))};
const pop=el=>an(el,[{transform:'scale(.55)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.9,.3,1.35)'});
const rowOut=async id=>{const r=document.querySelector('#main .row[data-id="'+id+'"]');const a=an(r,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX(36px)'}],{duration:220,easing:EASE,fill:'forwards'});if(a)try{await a.finished}catch(e){}};
/* ===== motion v2 =====
   Spring pop (big popups) / Dialog pop (small dialogs) / Menu from anchor (context + dropdown menus) / Toast drop /
   Ripple (buttons) / Reveal on scroll (lists) / Lyric focus (lyrics). Timings and curves are the ones from the previews.
   Transform + opacity only. Skipped for reduced motion, shortened in Performance mode (Interface animations). */
const SPRING='cubic-bezier(.2,1.3,.4,1)',DLG_E='cubic-bezier(.2,.9,.3,1.15)',MENU_E='cubic-bezier(.2,.9,.3,1.1)',DROP_E='cubic-bezier(.2,1.1,.3,1.1)',SETTLE='cubic-bezier(.2,.8,.2,1)';
/* a normal animation at its true length (the older an() above is scaled by SP) */
const mo=(el,kf,o)=>{if(!el||RM.matches||!el.animate)return null;const k=PERF.f.ui?.35:1;return el.animate(kf,Object.assign({},o,{duration:Math.max(1,Math.round((o.duration||0)*k)),delay:Math.round((o.delay||0)*k)}))};
/* transform and opacity as two animations, so each keeps its own timing like in the previews. Returns the transform animation */
function tw(el,from,to,td,te,od,delay,oe){
  if(!el||RM.matches||!el.animate)return null;
  const k=PERF.f.ui?.35:1,d=Math.round((delay||0)*k);
  const a=el.animate([{transform:from},{transform:to||'none'}],{duration:Math.max(1,Math.round(td*k)),delay:d,easing:te,fill:'backwards'});
  el.animate([{opacity:0},{opacity:1}],{duration:Math.max(1,Math.round(od*k)),delay:d,easing:oe||'ease',fill:'backwards'});
  return a;
}
/* big popup: Spring pop (450ms, soft overshoot). A phone sheet sits on the bottom edge, so it also rises a little from there */
const springIn=el=>tw(el,'scale(.85)','none',450,SPRING,250);
/* small dialog (a question with a button row): Dialog pop (280ms, scale .88 > 1) */
const dlgLike=h=>h.length<900&&/class="bt"/.test(h)&&!/class="(it|ir|mh)\b/.test(h);
function popIn(sh,kind,ov,swap){
  const bottom=getComputedStyle(ov).alignItems==='flex-end';
  sh.style.transformOrigin=bottom?'50% 100%':'50% 50%';
  if(kind==='dlg')return tw(sh,'scale(.88)','none',280,DLG_E,200);
  if(swap)return tw(sh,'scale(.94)','none',350,SPRING,200);/* new content inside an open popup: a smaller pop */
  return tw(sh,(bottom?'translateY(28px) ':'')+'scale(.85)','none',450,SPRING,250);
}
function popOut(g,kind,bottom){/* the ghost copy of a closing popup: shrinks and fades (220ms, ease-in) */
  const sh=g.firstElementChild;if(!sh)return;
  const to=kind==='dlg'?'scale(.88)':(bottom?'translateY(28px) ':'')+'scale(.85)';
  mo(sh,[{transform:'none'},{transform:to}],{duration:220,easing:'ease-in',fill:'forwards'});
  mo(sh,[{opacity:1},{opacity:0}],{duration:200,easing:'ease-in',fill:'forwards'});
  mo(g,[{opacity:1},{opacity:0}],{duration:240,easing:'linear',fill:'forwards'});
}
/* Menu from anchor (200ms): grows out of the point it belongs to (ox, oy in px inside the menu), items drop in one after another */
function menuIn(el,ox,oy,items){
  if(!el)return;
  el.style.transformOrigin=Math.round(ox)+'px '+Math.round(oy)+'px';
  tw(el,'scale(.85)','none',200,MENU_E,150);
  if(items&&!PERF.f.ui)[...el.querySelectorAll(items)].forEach((it,i)=>{
    const d=(Math.min(i,5)+1)*40;
    tw(it,'translateY(-4px)','none',250,'ease',200,d);
  });
}
function menuOut(el){
  if(!el)return;el.style.pointerEvents='none';
  const a=mo(el,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.9)'}],{duration:140,easing:'ease-in',fill:'forwards'});
  if(a){a.onfinish=a.oncancel=()=>el.remove();setTimeout(()=>el.remove(),260)}else el.remove();
}
/* Toast drop (450ms, soft overshoot); it lifts away again when it leaves */
const toastDrop=t=>tw(t,'translate(-50%,-160%)','translate(-50%,0)',450,DROP_E,250);
function toastLift(t){const a=mo(t,[{opacity:1,transform:'translate(-50%,0)'},{opacity:0,transform:'translate(-50%,-160%)'}],{duration:280,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});setTimeout(()=>t.remove(),a?290:0)}

/* Ripple: expands from the tap point (550ms). The ripple lives in its own fixed layer on top of the button, so the button's own markup is never touched */
const RP_SEL='.pill,.chip,.ib,.ab,.plus,.gear,.qk,.ovx,.sheet .it,.onei,.tbmi,.lyswap,.lsopen,.lyx button,.setg';
function ripple(b,x,y){
  const r=b.getBoundingClientRect();if(r.width<10||r.height<10)return null;
  const cs=getComputedStyle(b),host=document.createElement('span'),dot=document.createElement('i');
  let rad=cs.borderTopLeftRadius;if(!parseFloat(rad)&&b.matches('.ib,.ab,.plus,.gear,.ovx'))rad='50%';
  host.className='rph';host.setAttribute('aria-hidden','true');
  host.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;border-radius:'+rad+';color:'+cs.color;
  const px=Math.max(0,Math.min(r.width,x-r.left)),py=Math.max(0,Math.min(r.height,y-r.top));
  dot.style.left=px+'px';dot.style.top=py+'px';
  host.appendChild(dot);document.body.appendChild(host);
  const far=Math.max(Math.hypot(px,py),Math.hypot(r.width-px,py),Math.hypot(px,r.height-py),Math.hypot(r.width-px,r.height-py)),sc=Math.max(12,far*2/20);
  const a=dot.animate([{transform:'scale(0)',opacity:.3},{transform:'scale('+sc+')',opacity:0}],{duration:550,easing:'ease-out',fill:'forwards'});
  const end=()=>host.remove();a.onfinish=end;setTimeout(end,700);
  return host;
}
addEventListener('pointerdown',e=>{
  if(e.button>0||RM.matches||PERF.f.ui||!e.target||!e.target.closest)return;
  const b=e.target.closest(RP_SEL);
  if(!b||b.disabled||b.getAttribute('aria-disabled')==='true'||b.classList.contains('off'))return;
  const h=ripple(b,e.clientX,e.clientY);
  if(h&&e.pointerType==='touch'){/* the browser took the touch for scrolling: let the ripple go */
    const kill=()=>{h.remove();removeEventListener('pointercancel',kill,true)};addEventListener('pointercancel',kill,true);setTimeout(()=>removeEventListener('pointercancel',kill,true),700);
  }
},{capture:true,passive:true});

/* Reveal on scroll: rows and cards fade and rise as they enter the list (staggered by 50ms in groups of 4).
   Rows that start out of view are hidden (.rvh) and shown when 35% of them is visible; nothing already on screen is touched,
   so redrawing the list (a like, a selection) never makes it flicker. */
const RV_SEL='.row,.acard,.fcard',RV_ROOTS='#main,#ql',RVIO=new Map();
/* rows / cards already shown once on this page: when the list is redrawn (a menu closed, a like, a sort) they are new elements, but they must not be hidden and revealed again. Cleared when you go to another page. */
const RV_SEEN=new Set(),rvKey=n=>{const d=n.dataset||{},i=d.id||d.gid||d.fid;return i?(n.closest&&n.closest('#ql')?'q:':'m:')+i:null};
const rvOn=()=>!RM.matches&&!PERF.f.ui&&typeof IntersectionObserver==='function';
function rvShow(t,k){t.classList.remove('rvh');tw(t,'translateY(18px)','none',500,SETTLE,450,k*50)}
function rvIO(root){
  let io=RVIO.get(root);if(io)return io;
  io=new IntersectionObserver(es=>{
    const on=rvOn();let k=0;
    es.forEach(e=>{
      const t=e.target;
      if(e.isIntersecting){const k0=rvKey(t);if(k0)RV_SEEN.add(k0)}
      if(!on){t.classList.remove('rvh');return}
      if(e.intersectionRatio>=.35){if(t.classList.contains('rvh'))rvShow(t,k++%4)}
      else if(!e.isIntersecting&&t.isConnected){const k1=rvKey(t);if(!(k1&&RV_SEEN.has(k1)))t.classList.add('rvh')}/* fully out of view: ready to be revealed again */
    });
  },{root,threshold:[0,.35]});
  RVIO.set(root,io);return io;
}
function rvAdd(list,root){
  const io=rvIO(root),on=rvOn(),rr=root.getBoundingClientRect();let below=false;
  for(const n of list){
    const kk=rvKey(n);
    if(on&&rr.height&&!(kk&&RV_SEEN.has(kk))){
      if(below)n.classList.add('rvh');
      else{const r=n.getBoundingClientRect();
        if(r.height){if(r.top>=rr.bottom){below=true;n.classList.add('rvh')}else if(r.bottom<=rr.top)n.classList.add('rvh')}}
    }
    io.observe(n);
  }
}
function rvStart(){
  if(typeof MutationObserver!=='function'||typeof IntersectionObserver!=='function')return;
  new MutationObserver(ms=>{
    const by=new Map();
    for(const m of ms){
      for(const n of m.removedNodes){
        if(n.nodeType!==1)continue;
        const io=RVIO.get(m.target.closest&&m.target.closest(RV_ROOTS)),all=n.matches(RV_SEL)?[n]:[...n.querySelectorAll(RV_SEL)];
        if(io)all.forEach(x=>io.unobserve(x));
      }
      if(!m.addedNodes.length)continue;
      const root=m.target.closest&&m.target.closest(RV_ROOTS);if(!root)continue;
      for(const n of m.addedNodes){
        if(n.nodeType!==1)continue;
        const all=n.matches(RV_SEL)?[n]:[...n.querySelectorAll(RV_SEL)];
        if(all.length){const a=by.get(root);if(a)a.push(...all);else by.set(root,all)}
      }
    }
    by.forEach((list,root)=>rvAdd(list,root));
  }).observe(document.body,{childList:true,subtree:true});
}
try{rvStart()}catch(e){}

/* Lyric focus: the line being sung is sharp and full, the lines around it fade, shrink and blur the further away they are (--d = distance, 0 to 4) */
function lyFocus(L,i,prev){
  const set=(a,b)=>{for(let k=Math.max(0,a);k<=Math.min(L.length-1,b);k++){const e=L[k];if(e.tagName!=='P')continue;const d=i<0?4:Math.min(4,Math.abs(k-i));if(e.style.getPropertyValue('--d')!==String(d))e.style.setProperty('--d',d)}};
  if(prev>=0&&prev!==i)set(prev-4,prev+4);
  set(i-4,i+4);
}

function enterAnim(m,dir){
  an(m,[{opacity:0,transform:'translateX('+(dir*20)+'px)'},{opacity:1,transform:'none'}],{duration:260,easing:EASE});
  if(!PERF.f.ui)[...m.querySelectorAll('.row,.card')].slice(0,8).forEach((el,i)=>an(el,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:260,delay:i*20,easing:EASE_OUT,fill:'backwards'}));
}


/* ===== END 01-core.js ===== */


/* ===== BEGIN 02-state.js ===== */
/* state */
let db=null,songs=[],albums=[],folders=[],playlists=[],pfolders=[],queue=[],upNext=[],ctxCur=null,qOpen=false,cur=null,shuffle=false,shOrig=[],repeat=0,curUrl=null,coverFor=null,seeking=false;
/* id -> song lookup used all over the player (it runs every frame and 40x a second): a map whose every hit is verified, with a scan as the fallback, so it can never return a stale song */
var _sIx=null,_sSrc=null,_sLen=-1;
function songById(id){
  if(id==null)return undefined;
  if(!_sIx||_sSrc!==songs||_sLen!==songs.length){_sIx=new Map();for(let i=0;i<songs.length;i++){const k=songs[i].id;if(!_sIx.has(k))_sIx.set(k,i)}_sSrc=songs;_sLen=songs.length}
  const i=_sIx.get(id);let x=i!=null?songs[i]:undefined;
  if(x&&x.id===id)return x;
  x=songs.find(y=>y.id===id);if(x)_sIx=null;/* array was re-sorted or edited in place: rebuild next time */
  return x;
}
const TABS=['albums','songs','playlists'];
let view={tab:'albums',folder:null,album:null,artist:null,rec:null,q:'',pf:null,pl:null};
let lastKey=null,lastDepth=0,lastTab=null,miniSig=null,miniFor=null,fullSig=null,fullFor=null;
const PAL=['#ff5a36','#ff9f1c','#f5d90a','#3fb950','#2dd4bf','#3b82f6','#8b5cf6','#ec4899','#9ca3af'];
/* sort and column name for "album": the album, or the record when the song has no album */
const albKey=s=>((albumOf(s)||{}).name||(s.rec||'')).trim();
const SORTS={
  added:['Recently added',(a,b)=>b.added-a.added],
  oldest:['Oldest first',(a,b)=>a.added-b.added],
  az:['Title A to Z',(a,b)=>cmp(a.name,b.name)],
  za:['Title Z to A',(a,b)=>cmp(b.name,a.name)],
  artist:['Artist A to Z',(a,b)=>cmp(a.artist||'\uffff',b.artist||'\uffff')||cmp(a.name,b.name)],
  album:['Album / record A to Z',(a,b)=>cmp(albKey(a)||'\uffff',albKey(b)||'\uffff')||cmp(a.name,b.name)],
  long:['Longest first',(a,b)=>effDur(b)-effDur(a)],
  short:['Shortest first',(a,b)=>effDur(a)-effDur(b)]
};
let sortKey='added';try{const k=localStorage.getItem('tracks-sort');if(SORTS[k])sortKey=k}catch(e){}

/* player background settings */
const BGST=[['mix','Blobs + cover'],['blobs','Blobs'],['img','Cover'],['grad','Gradient'],['solid','Solid']];
const BGR=[['spd','Speed',0,250,'%'],['dim','Dim',0,70,'%'],['sat','Saturation',0,200,'%'],['hue','Hue shift',-180,180,'\u00b0'],['bo','Blob opacity',20,100,'%'],['bz','Blob size',50,200,'%'],['cb','Image blur',0,100,'px'],['bio','Image opacity',10,100,'%']];
const BGREL={mix:['spd','dim','sat','hue','bo','bz','cb','bio'],blobs:['spd','dim','sat','hue','bo','bz'],img:['dim','sat','hue','cb','bio'],grad:['spd','dim','sat','hue'],solid:['dim','sat','hue']};
const BGD={st:'mix',spd:100,dim:18,sat:100,hue:0,bo:90,bz:100,cb:46,bio:70,col:null,mir:0};
const bgS=Object.assign({},BGD);
try{const j=JSON.parse(localStorage.getItem('tracks-bg')||'null');if(j&&typeof j==='object'){
  if(BGST.some(x=>x[0]===j.st))bgS.st=j.st;
  BGR.forEach(r=>{const v=j[r[0]];if(typeof v==='number'&&isFinite(v))bgS[r[0]]=Math.min(r[3],Math.max(r[2],v))});
  if(/^#[0-9a-f]{6}$/i.test(j.col||''))bgS.col=j.col}}catch(e){}
let bgImg=null,bgMed=null,bgCrop=null;try{bgImg=localStorage.getItem('tracks-bgimg')||null}catch(e){}
/* older versions kept one global look: it stays as the starting point for albums you have not customized */
const bgBase=Object.assign({},bgS,{st:'mix'}),bgBaseImg=bgImg;
function makeBgImage(file){return new Promise(res=>{
  const im=new Image(),u=URL.createObjectURL(file);
  im.onload=()=>{const k=Math.min(1,1024/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82))};
  im.onerror=()=>res(null);im.src=u})}
/* settings live on the album (or on the song itself when it has no album), so each album keeps its own look */
const bgTarget=s=>albumOf(s)||s;
const bgKeyOf=s=>(albumOf(s)?'a':'s')+bgTarget(s).id;
let bgKey=null,bgST=null;
function loadBg(s){
  const b=bgTarget(s).bg;
  Object.assign(bgS,bgBase);bgImg=bgBaseImg;bgMed=null;bgCrop=null;
  if(b&&typeof b==='object'){
    if(BGST.some(x=>x[0]===b.st))bgS.st=b.st;
    BGR.forEach(r=>{const v=b[r[0]];if(typeof v==='number'&&isFinite(v))bgS[r[0]]=Math.min(r[3],Math.max(r[2],v))});
    bgS.col=/^#[0-9a-f]{6}$/i.test(b.col||'')?b.col:null;
    bgS.mir=b.mir===1?1:0;
    bgImg=typeof b.img==='string'&&b.img?b.img:null;
    bgMed=bgImg&&b.mid&&typeof b.mid.id==='string'&&(b.mid.t==='gif'||b.mid.t==='video')?{id:b.mid.id,t:b.mid.t,p:Array.isArray(b.mid.p)&&b.mid.p.length===3&&b.mid.p.every(Number.isFinite)?b.mid.p:null}:null;
    bgCrop=cropOk(b.c)?{x:b.c.x,y:b.c.y,z:b.c.z,ia:b.c.ia}:null;
  }
  bgKey=bgKeyOf(s);applyBg();
}
function saveBg(){
  const s=songById(cur);if(!s)return;
  const t=bgTarget(s),st=albumOf(s)?'albums':'songs',b={};
  Object.keys(BGD).forEach(k=>{b[k]=bgS[k]});if(bgImg)b.img=bgImg;if(bgCrop)b.c=bgCrop;if(bgImg&&bgMed){b.mid={id:bgMed.id,t:bgMed.t};if(bgMed.p)b.mid.p=bgMed.p}
  clearTimeout(bgST);bgST=setTimeout(async()=>{const old=t.bg&&t.bg.mid?t.bg.mid.id:null;t.bg=b;await put(st,t);if(old&&(!b.mid||b.mid.id!==old))medGC([old])},350);
}
/* places the background picture / video with its crop for the frame it is shown in (re-runs when the window or screen shape changes) */
/* mirror edges: copies of a background layer around it, flipped every other step, so a moved / zoomed-out picture continues as a mirror image instead of showing an empty edge (pictures, covers and GIFs; a video layer cannot be copied) */
function bgMir(e,n){
  if(e._mn===n)return;e._mn=n;e.querySelectorAll(':scope>.bmc').forEach(x=>x.remove());
  for(let dy=-n;dy<=n;dy++)for(let dx=-n;dx<=n;dx++){if(!dx&&!dy)continue;
    const c=document.createElement('i');c.className='bmc';c.style.left=dx*100+'%';c.style.top=dy*100+'%';c.style.transform='scale('+(dx&1?-1:1)+','+(dy&1?-1:1)+')';e.appendChild(c)}
}
function bgPlace(){
  const f=$('#fbg'),bc=f.querySelector('.bcus'),bi=f.querySelector('.bimg'),vd=f.querySelector('.bvid');if(!bc||!vd||!bi)return;
  let tr='';const W=f.clientWidth*1.24,H=f.clientHeight*1.24;/* every layer is inset -12%, so its box is 124% of the frame (a hidden layer reports no size) */
  const gg=bgCrop&&W&&H?cropGeo(bgCrop,W,H):null;/* the picture is laid out at its true size (like the crop editor and the baked covers), then moved and zoomed */
  if(gg)tr='translate('+gg.tx+'px,'+gg.ty+'px) scale('+gg.z+')';
  else if(bgImg&&bgMed&&Array.isArray(bgMed.p)&&bgMed.p.length===3)tr='translate('+bgMed.p[0]+'%,'+bgMed.p[1]+'%) scale('+bgMed.p[2]+')';
  bc.style.transform=bgImg?tr:'';bi.style.transform=bgImg?'':tr;vd.style.transform=tr;
  /* a background / video can only paint inside its own box, so the box itself is made the picture's true size (centred), then moved and zoomed above */
  const sz=(e,on)=>{const s=e.style;if(on){s.right=s.bottom='auto';s.left=s.top='50%';s.width=gg.dw+'px';s.height=gg.dh+'px';s.marginLeft=-gg.dw/2+'px';s.marginTop=-gg.dh/2+'px'}else{s.right=s.bottom=s.left=s.top=s.width=s.height=s.marginLeft=s.marginTop=''}};
  sz(bc,!!(gg&&bgImg));bc.style.backgroundSize=gg&&bgImg?'100% 100%':'';sz(bi,!!(gg&&!bgImg));/* the album cover layer needs the same true-size box, or the moved picture leaves an empty strip */sz(vd,!!gg);vd.style.objectFit=gg?'fill':'';
  {const z=gg?gg.z:(bgImg&&bgMed&&Array.isArray(bgMed.p)&&bgMed.p.length===3?bgMed.p[2]:1),mn=bgS.mir&&tr&&(gg?z<1:true)?(z<.55?2:1):0;bgMir(bc,mn);bgMir(bi,mn)}
  if(!f._ro&&window.ResizeObserver){f._ro=new ResizeObserver(()=>bgPlace());f._ro.observe(f)}
}
function applyBg(){
  const f=$('#fbg'),st=f.style,o=bgS;
  BGST.forEach(x=>f.classList.toggle('st-'+x[0],x[0]===o.st));
  st.setProperty('--spd',Math.max(o.spd,5)/100);
  st.setProperty('--aps',o.spd===0?'paused':'running');
  st.setProperty('--dim',o.dim/100);
  st.setProperty('--bo',o.bo/100);
  st.setProperty('--bz',o.bz/100);
  st.setProperty('--cb',o.cb+'px');
  st.setProperty('--bio',o.bio/100);
  {const bc=f.querySelector('.bcus'),vd=f.querySelector('.bvid'),m=bgImg&&bgMed?medSrc(bgMed):null,cs=!bgImg&&cur?songById(cur):null,cc=cs?songCover(cs):null,cm=cc&&cc.cover&&cc.cmedia&&animOn(true)?medSrc(cc.cmedia):null,
   gif=m&&m.t==='gif'&&animOn(true)?m.url:null,vid=(m&&m.t==='video'&&animOn(true)?m.url:null)||(cm&&cm.t==='video'?cm.url:null),poster=bgImg||(cc&&cc.cover)||'',want=gif||bgImg||null;
   if(bc._im!==want){bc._im=want;bc.style.backgroundImage=want?'url("'+want+'")':'none';bc.classList.toggle('on',!!want)}
   bgPlace();
   f.classList.toggle('hascus',!!bgImg);f.classList.toggle('hasvid',!!vid);bgPlace();
   if(vd._u!==vid||vd._p!==poster){vd._u=vid;vd._p=poster;if(vid){vd.dataset.v=vid;vd.poster=poster}else{delete vd.dataset.v;vd.removeAttribute('poster')}mvEval()}}
  st.filter=(o.sat!==100||o.hue!==0)?'saturate('+o.sat/100+') hue-rotate('+o.hue+'deg)':'';
}
function bgSheet(){
  const o=bgS,cs=songById(cur),al=cs&&albumOf(cs);
  openOv(`<h3>Player background</h3><p class="dupn" style="margin-bottom:6px">Saved for ${al?'the album \u201c'+esc(al.name)+'\u201d':'this song'} only. A custom image, GIF or video also plays behind the mini player.</p><div class="bgs"><label>Style</label><div class="bgst" id="bgst">${BGST.map(x=>`<button type="button" class="chip" data-s="${x[0]}">${x[1]}</button>`).join('')}</div>
  <div class="cvrow" id="bgimgrow"><div class="thumb" id="bgth"></div><div class="cvb"><span id="bgcap" style="font-size:12px;color:var(--mute)"></span><button type="button" class="pill" id="bgip"></button><button type="button" class="pill" id="bgcr">Crop and position</button><button type="button" class="pill" id="bgir">Use album cover</button></div></div>
  <button type="button" class="srow bgmr" id="bgmir" role="switch" aria-checked="false"><span class="st"><b>Mirror edges</b><small>Fills any visible edge with mirrored copies of the picture</small></span><span class="stog"></span></button>
  <div id="bgcw"><label>Color</label><div class="sw" id="bgc"><button type="button" class="swb auto" data-c="" aria-label="Automatic color">${ic('close',14)}</button>${PAL.map(c=>`<button type="button" class="swb" data-c="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('')}<label class="swc" aria-label="Custom color"><input type="color" id="bgcc">${ic('palette',16)}</label></div></div>
  <div id="bgrows">${BGR.map(r=>`<div class="fop" data-k="${r[0]}"><span>${r[1]}</span><input type="range" class="rng" data-k="${r[0]}" min="${r[2]}" max="${r[3]}" aria-label="${r[1]}"><b></b><button type="button" class="rsb" data-r="${r[0]}" aria-label="Reset ${r[1]} to default" title="Reset to default">${ic('rst',16)}</button></div>`).join('')}</div></div>
  <div class="bt"><button class="pill mr" id="bgx">Reset</button><button class="pill acc" id="bgd">Done</button></div>`);
  const paint=()=>{
    document.querySelectorAll('#bgst .chip').forEach(c=>c.classList.toggle('on',c.dataset.s===o.st));
    document.querySelectorAll('#bgc .swb').forEach(b=>b.classList.toggle('on',(b.dataset.c||'').toLowerCase()===(o.col||'').toLowerCase()));
    $('#bgc .swc').classList.toggle('on',!!o.col&&!PAL.some(c=>c.toLowerCase()===o.col.toLowerCase()));
    $('#bgcc').value=o.col||'#ff5a36';
    const hc=!!(cs&&songCover(cs).cover);$('#bgcw').style.display=(o.st==='img'&&(bgImg||hc))?'none':'';
    $('#bgimgrow').style.display=(o.st==='img'||o.st==='mix')?'flex':'none';
    {const mb=$('#bgmir');mb.style.display=(o.st==='img'||o.st==='mix')?'':'none';mb.setAttribute('aria-checked',o.mir?'true':'false')}
    $('#bgth').innerHTML=bgImg?cover({cover:bgImg,name:'?'}):cs?cover(songCover(cs),cs.name):'<div class="cov" style="background:var(--surf2);color:var(--mute)">+</div>';
    $('#bgcap').textContent=bgImg?(bgMed?'Using your own '+(bgMed.t==='video'?'video':'GIF'):'Using your own image'):hc?'Using the album cover (default)':'No cover yet, showing blobs';
    $('#bgip').textContent=bgImg?'Change media':'Import image, GIF or video';$('#bgir').style.display=bgImg?'':'none';$('#bgcr').style.display=(bgImg||hc)?'':'none';
    BGR.forEach(r=>{
      const el=document.querySelector('#bgrows .fop[data-k="'+r[0]+'"]'),inp=el.querySelector('input'),v=o[r[0]];
      inp.value=v;inp.style.setProperty('--p',((v-r[2])/(r[3]-r[2])*100)+'%');
      el.querySelector('b').textContent=(r[0]==='spd'&&v===0)?'Off':v+r[4];el.classList.toggle('dflt',v===BGD[r[0]]);
      el.style.display=BGREL[o.st].includes(r[0])?'':'none';
    });
  };
  const ch=()=>{applyBg();const sg=songById(cur);if(sg){updateBg(sg);miniBg(sg)}saveBg();paint()};
  paint();
  $('#bgst').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;o.st=c.dataset.s;ch()};
  $('#bgip').onclick=()=>$('#bi').click();
  $('#bgmir').onclick=()=>{o.mir=o.mir?0:1;ch()};
  $('#bgir').onclick=()=>{bgImg=null;bgMed=null;bgCrop=null;ch()};
  $('#bgcr').onclick=async()=>{
    let blob,kind='img';
    if(bgImg){
      if(bgMed){const m=MED.get(bgMed.id);if(!m)return toast('That file is not on this device');blob=m.blob;kind=m.t==='video'?'video':'gif'}
      else{const u=bgImg.split(','),bin=atob(u[1]||''),arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);blob=new Blob([arr],{type:'image/jpeg'})}
    }else{
      const c=cs&&songCover(cs);if(!c||!c.cover)return;const m=c.cmedia&&MED.get(c.cmedia.id);
      if(m){blob=m.blob;kind=m.t==='video'?'video':'gif'}else{try{blob=await(await fetch(c.cover)).blob()}catch(e){return toast('Could not open the cover')}}
    }
    const cr=await cropSheet(blob,kind,scrAr(),bgCrop||(bgImg&&bgMed&&bgMed.p)||null,false,[.5625,1,1.7778],'bg');if(!cr)return;
    bgCrop=cropPack(cr);if(bgMed)bgMed.p=null;ch()};
  $('#bi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=await makeBgMedia(f);if(!r)return cvFail('Could not read that file');bgImg=r.data;bgCrop=r.c||null;bgMed=r.media?await medSave(r.media):null;if(o.st!=='mix')o.st='img';ch()};
  $('#bgc').onclick=e=>{const b=e.target.closest('.swb');if(!b)return;o.col=b.dataset.c||null;ch()};
  $('#bgcc').oninput=e=>{o.col=e.target.value;ch()};
  $('#bgrows').oninput=e=>{const k=e.target.dataset.k;if(!k)return;o[k]=+e.target.value;ch()};
  $('#bgrows').onclick=e=>{const b=e.target.closest('.rsb');if(!b)return;o[b.dataset.r]=BGD[b.dataset.r];ch()};
  $('#bgx').onclick=()=>{clearTimeout(bgST);const s=cur&&songById(cur);if(s){const tg=bgTarget(s),old=tg.bg&&tg.bg.mid?tg.bg.mid.id:null;delete tg.bg;put(albumOf(s)?'albums':'songs',tg);loadBg(s);updateBg(s);miniBg(s);if(old)medGC([old])}paint()};
  $('#bgd').onclick=()=>closeOv();
  $('#ov').onclick=e=>{if(e.target.id==='ov')closeOv()};
}


/* cover transition (big player) */
const TRS=[['slide','Slide'],['fade','Fade'],['zoom','Zoom'],['flip','Flip'],['cube','Cube'],['spin','Spin'],['stack','Stack'],['drop','Drop'],['blur','Blur'],['none','Off']];
const TRE={smooth:['Smooth','cubic-bezier(.22,.8,.24,1)'],snappy:['Snappy','cubic-bezier(.16,1,.3,1)'],soft:['Soft','cubic-bezier(.45,0,.25,1)'],bounce:['Bounce','cubic-bezier(.34,1.56,.64,1)'],linear:['Linear','linear']};
const TRR=[['dur','Duration',150,1500,'ms'],['dist','Distance',10,150,'%'],['rot','Rotation',0,360,'\u00b0'],['sc','Scale',40,150,'%'],['bl','Blur',0,40,'px'],['ov','Overlap',0,100,'%']];
const TRREL={slide:['dur','dist','sc','bl','ov'],fade:['dur','bl','ov'],zoom:['dur','sc','bl','ov'],flip:['dur','rot','bl','ov'],cube:['dur','bl','ov'],spin:['dur','rot','sc','bl','ov'],stack:['dur','dist','rot','sc','bl','ov'],drop:['dur','dist','sc','bl','ov'],blur:['dur','bl','ov'],none:[]};
const TRP={slide:{dist:100,sc:85,bl:0,ov:100},fade:{bl:0,ov:100},zoom:{sc:70,bl:0,ov:60},flip:{rot:90,bl:0,ov:0},cube:{bl:0,ov:100},spin:{rot:180,sc:60,bl:0,ov:100},stack:{dist:110,rot:90,sc:88,bl:0,ov:100},drop:{dist:80,sc:90,bl:0,ov:100},blur:{bl:16,ov:100}};
const TRD={st:'slide',ea:'smooth',dir:'auto',txt:1,dur:520,dist:100,rot:90,sc:85,bl:0,ov:100};
const trS=Object.assign({},TRD);let trDir=0;const trDef=k=>{const p=TRP[trS.st];return(p&&p[k]!=null)?p[k]:TRD[k]};
try{const j=JSON.parse(localStorage.getItem('tracks-tr')||'null');if(j&&typeof j==='object'){
  if(TRS.some(x=>x[0]===j.st))trS.st=j.st;
  if(TRE[j.ea])trS.ea=j.ea;
  if(j.dir==='auto'||j.dir==='fwd'||j.dir==='rev')trS.dir=j.dir;
  if(j.txt===0||j.txt===1)trS.txt=j.txt;
  TRR.forEach(r=>{const v=j[r[0]];if(typeof v==='number'&&isFinite(v))trS[r[0]]=Math.min(r[3],Math.max(r[2],v))})}}catch(e){}
/* plays the old cover out and the new one in; works on any two stacked elements, so the settings preview uses it too */
function trRun(oldEl,newEl,dir,o){
  if(RM.matches||o.st==='none'||!oldEl||!newEl||!newEl.animate)return Promise.resolve();
  const n=dir<0?-1:1,sc=o.sc/100,z=1+(1-sc)*1.2,tl=o.rot/4,d=o.dist,r=o.rot,bl=PERF.f.trans?0:o.bl,S=PERF.f.trans&&o.st==='blur'?'fade':o.st,W=newEl.offsetWidth||300;
  const B=v=>v?'blur('+v+'px)':'none',F=(t,op,b)=>({transform:t,opacity:op,filter:B(b||0)});
  let a,b;
  if(S==='fade'){a=[F('none',1),F('none',0,bl)];b=[F('none',0,bl),F('none',1)]}
  else if(S==='slide'){a=[F('none',1),F('translateX('+(-n*d)+'%) scale('+sc+')',0,bl)];b=[F('translateX('+(n*d)+'%) scale('+sc+')',0,bl),F('none',1)]}
  else if(S==='zoom'){a=[F('none',1),F('scale('+(n>0?z:1/z)+')',0,bl)];b=[F('scale('+(n>0?1/z:z)+')',0,bl),F('none',1)]}
  else if(S==='flip'){const P='perspective(900px) ';a=[F(P+'rotateY(0deg)',1),F(P+'rotateY('+(-n*r)+'deg)',0,bl)];b=[F(P+'rotateY('+(n*r)+'deg)',0,bl),F(P+'rotateY(0deg)',1)]}
  else if(S==='cube'){const P=g=>'perspective(1100px) translateZ('+(-W/2)+'px) rotateY('+g+'deg) translateZ('+(W/2)+'px)';a=[F(P(0),1),F(P(-n*90),1,bl)];b=[F(P(n*90),1,bl),F(P(0),1)]}
  else if(S==='spin'){a=[F('none',1),F('rotate('+(n*r)+'deg) scale('+sc+')',0,bl)];b=[F('rotate('+(-n*r)+'deg) scale('+sc+')',0,bl),F('none',1)]}
  else if(S==='stack'){a=[F('none',1),F('translateX('+(-n*d)+'%) rotate('+(-n*tl)+'deg)',0,bl)];b=[F('scale('+sc+')',1,bl),F('none',1)]}
  else if(S==='drop'){a=[F('none',1),F('translateY('+(-n*d)+'%) scale('+sc+')',0,bl)];b=[F('translateY('+(n*d)+'%) scale('+sc+')',0,bl),F('none',1)]}
  else if(S==='blur'){a=[F('none',1),F('scale(1.04)',0,bl||16)];b=[F('scale(.96)',0,bl||16),F('none',1)]}
  else return Promise.resolve();
  const T=PERF.f.trans?Math.min(o.dur,320):o.dur,ov=o.ov/100,dd=T/(2-ov),dl=T-dd,ease=(TRE[o.ea]||TRE.smooth)[1],st=S==='stack';
  oldEl.style.zIndex=st?2:1;newEl.style.zIndex=st?1:2;
  if(S==='flip'||S==='cube')oldEl.style.backfaceVisibility=newEl.style.backfaceVisibility='hidden';
  const A1=oldEl.animate(a,{duration:dd,easing:ease,fill:'forwards'}),A2=newEl.animate(b,{duration:dd,delay:dl,easing:ease,fill:'backwards'});
  return Promise.all([A1.finished,A2.finished]).catch(()=>{}).then(()=>{[oldEl,newEl].forEach(e=>{e.style.backfaceVisibility='';e.style.zIndex=''})});
}
/* called by the big player when the song changes: ghost is a copy of the previous cover */
function coverChange(ghost,hint){
  const o=trS,n=o.dir==='fwd'?1:o.dir==='rev'?-1:(hint||1),nc=$('#fc .cov'),host=$('#fc .fcv');
  if(RM.matches)return;
  if(ghost&&nc&&host&&o.st!=='none'){
    Object.assign(ghost.style,{position:'absolute',left:nc.offsetLeft+'px',top:nc.offsetTop+'px',margin:'0',pointerEvents:'none'});
    host.appendChild(ghost);
    trRun(ghost,nc,n,o).then(()=>ghost.remove());
  }
  if(o.txt)['h2','p'].forEach((t,i)=>{const e=$('#fc .fti '+t);if(e&&!RM.matches)e.animate([{opacity:0,transform:'translateX('+(n*22)+'px)'},{opacity:1,transform:'none'}],{duration:Math.round(Math.max(200,o.dur*.75)),delay:Math.round(o.dur*.12)+i*50,easing:EASE_OUT,fill:'backwards'})});
}
function trSheet(){
  const o=trS,cs=songById(cur),art=cs?cover(songCover(cs),cs.name):'<div class="cov"></div>';
  const chips=(id,list)=>`<div class="bgst" id="${id}">${list.map(x=>`<button type="button" class="chip" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`;
  openOv(`<h3>Cover transition</h3><p class="dupn" style="margin-bottom:6px">Plays on the big player cover when the song changes. Applies to every song.</p><div class="bgs">
  <div class="trpv"><div class="trl" id="tra"><div class="trin">${art}</div></div><div class="trl" id="trb" style="visibility:hidden"><div class="trin tralt">${art}</div></div></div>
  <label>Style</label>${chips('trst',TRS)}
  <div id="trmore"><label>Easing</label>${chips('tre',Object.keys(TRE).map(k=>[k,TRE[k][0]]))}<label>Direction</label>${chips('trd',[['auto','Follows skip'],['fwd','Always forward'],['rev','Always back']])}</div>
  <label>Title and artist</label>${chips('trt',[['1','Animate'],['0','Still']])}
  <div id="trrows">${TRR.map(r=>`<div class="fop tr" data-k="${r[0]}"><span>${r[1]}</span><input type="range" class="rng" data-k="${r[0]}" min="${r[2]}" max="${r[3]}" aria-label="${r[1]}"><b></b><button type="button" class="rsb" data-r="${r[0]}" aria-label="Reset ${r[1]} to default" title="Reset to default">${ic('rst',16)}</button></div>`).join('')}</div></div>
  <div class="bt"><button class="pill mr" id="trx">Reset</button><button class="pill" id="trp">Preview</button><button class="pill acc" id="trdn">Done</button></div>`);
  const L={a:$('#tra'),b:$('#trb')};let shown='a',alt=false,tk=0,pt=null;
  const keep=()=>{try{localStorage.setItem('tracks-tr',JSON.stringify(o))}catch(e){}};
  const paint=()=>{
    const on=(id,v)=>document.querySelectorAll('#'+id+' .chip').forEach(c=>c.classList.toggle('on',c.dataset.v===String(v)));
    on('trst',o.st);on('tre',o.ea);on('trd',o.dir);on('trt',o.txt);
    $('#trmore').style.display=o.st==='none'?'none':'';
    TRR.forEach(r=>{
      const el=document.querySelector('#trrows .fop[data-k="'+r[0]+'"]'),inp=el.querySelector('input'),v=o[r[0]];
      inp.value=v;inp.style.setProperty('--p',((v-r[2])/(r[3]-r[2])*100)+'%');
      el.querySelector('b').textContent=v+r[4];el.classList.toggle('dflt',v===trDef(r[0]));el.style.display=TRREL[o.st].includes(r[0])?'':'none';
    });
  };
  const run=async()=>{
    if(!L.a.isConnected||o.st==='none'||RM.matches)return;
    const k=++tk,x=L[shown],y=L[shown==='a'?'b':'a'];
    [x,y].forEach(l=>{l.getAnimations().forEach(g=>g.cancel());l.style.visibility='hidden'});
    x.style.visibility='visible';y.style.visibility='visible';
    await trRun(x,y,o.dir==='rev'?-1:o.dir==='fwd'?1:(alt?-1:1),o);
    if(k!==tk||!L.a.isConnected)return;
    x.getAnimations().forEach(g=>g.cancel());x.style.visibility='hidden';shown=shown==='a'?'b':'a';alt=!alt;
  };
  const ch=()=>{keep();paint();clearTimeout(pt);pt=setTimeout(run,260)};
  const pick=(id,fn)=>{$('#'+id).onclick=e=>{const c=e.target.closest('.chip');if(!c)return;fn(c.dataset.v);ch()}};
  pick('trst',v=>{o.st=v;Object.assign(o,TRP[v]||{})});
  pick('tre',v=>{o.ea=v});
  pick('trd',v=>{o.dir=v});
  pick('trt',v=>{o.txt=+v});
  $('#trrows').oninput=e=>{const k=e.target.dataset.k;if(!k)return;o[k]=+e.target.value;ch()};
  $('#trrows').onclick=e=>{const b=e.target.closest('.rsb');if(!b)return;o[b.dataset.r]=trDef(b.dataset.r);ch()};
  $('#trx').onclick=()=>{Object.assign(o,TRD);ch()};
  $('#trp').onclick=run;
  $('#trdn').onclick=()=>closeOv();
  $('#ov').onclick=e=>{if(e.target.id==='ov')closeOv()};
  paint();pt=setTimeout(run,450);
}


/* ===== END 02-state.js ===== */


/* ===== BEGIN 03-effects.js ===== */
/* audio graph: only used by "Normalize volume" (a gain node between the player and the speakers). Built the first time normalize needs it. */
let fxAC=null,fxGain=null,fxBass=null,fxOK=true;
function fxGraph(){
  if(fxGain)return true;if(!fxOK)return false;
  try{
    const C=window.AudioContext||window.webkitAudioContext;if(!C){fxOK=false;return false}
    fxAC=new C({latencyHint:'playback'});try{if(OUT.id&&fxAC.setSinkId)fxAC.setSinkId(OUT.id).catch(()=>{})}catch(_){}
    const src=fxAC.createMediaElementSource(au);
    fxGain=fxAC.createGain();   /* fxGain = volume normalization */
    fxBass=fxAC.createBiquadFilter();fxBass.type='lowshelf';fxBass.frequency.value=200;fxBass.gain.value=0;   /* fxBass = bass swap of Automix mixes (0 dB = untouched) */
    src.connect(fxGain);fxGain.connect(fxBass);fxBass.connect(fxAC.destination);
    fxAC.onstatechange=()=>{if(fxAC.state!=='running'&&!au.paused)fxAC.resume().catch(()=>{})};
  }catch(e){fxOK=false;fxGain=null}
  return !!fxGain;
}

/* normalize volume (v2)
   - Loudness is measured once per song with the ITU BS.1770 K-weighting (shelf + high-pass), 400 ms blocks with 75% overlap and the two standard gates, then cached.
   - The song is normalized BEFORE you hear it: a song that is not measured yet starts silent, is measured (usually well under a second or two), rewinds to where it began and only then lets the sound through.
   - The next songs in the queue are measured in the background, so most songs start instantly at the right level.
   - The correction is a gain node between the player and the speakers. Boosts never push the peaks past full scale.
   - Tap the button to switch on/off. Hold it (or right-click) for the target level and "analyse whole library". */
const NM_MAXUP=12,NM_MAXDN=-20,NM_V=2;
const NM_TG=[[-16,'Quiet','\u221216 LUFS'],[-14,'Standard','\u221214 LUFS'],[-11,'Loud','\u221211 LUFS']];
const nmTarget=()=>{let v=-14;try{v=parseFloat(localStorage.getItem('tracks-nmt'))}catch(e){}return NM_TG.some(t=>t[0]===v)?v:-14};
const nm={on:0,db:0,key:null,hold:null,busy:0,tk:0,all:0};
try{nm.on=localStorage.getItem('tracks-norm')==='1'?1:0}catch(e){}
let nmCache={};try{nmCache=JSON.parse(localStorage.getItem('tracks-loud')||'{}')||{}}catch(e){}
function nmSave(){try{if(songs.length)for(const k of Object.keys(nmCache))if(!songs.some(x=>x.id===k))delete nmCache[k];localStorage.setItem('tracks-loud',JSON.stringify(nmCache))}catch(e){}}
const nmEntry=s=>{const e=s&&s.blob&&nmCache[s.id];return e&&e.v===NM_V&&e.sz===s.blob.size?e:null};
/* K-weighting filters for any sample rate (same maths as the BS.1770 reference filters) */
function nmKW(fs){
  const f1=1681.974450955533,G=3.999843853973347,Q1=.7071752369554196,K1=Math.tan(Math.PI*f1/fs),Vh=Math.pow(10,G/20),Vb=Math.pow(Vh,.4996667741545416),a1=1+K1/Q1+K1*K1;
  const f2=38.13547087602444,Q2=.5003270373238773,K2=Math.tan(Math.PI*f2/fs),a2=1+K2/Q2+K2*K2;
  return [
    {b0:(Vh+Vb*K1/Q1+K1*K1)/a1,b1:2*(K1*K1-Vh)/a1,b2:(Vh-Vb*K1/Q1+K1*K1)/a1,a1:2*(K1*K1-1)/a1,a2:(1-K1/Q1+K1*K1)/a1},
    {b0:1,b1:-2,b2:1,a1:2*(K2*K2-1)/a2,a2:(1-K2/Q2+K2*K2)/a2}
  ];
}
async function nmMeasure(s){
  if(s.blob.size>150*1048576)throw new Error('too big');   /* decoding would need far too much memory */
  const buf=await s.blob.arrayBuffer(),OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  const ab=await new Promise((res,rej)=>{const p=new OC(1,1,44100).decodeAudioData(buf,res,rej);if(p&&p.catch)p.catch(rej)});
  const sr=ab.sampleRate,N=ab.length,sub=Math.max(1,Math.round(sr*.1)),nch=Math.min(2,ab.numberOfChannels),mul=nch===1?2:1;   /* mono counts as two matching channels */
  const [A,B]=nmKW(sr),chs=[],z=[];
  for(let c=0;c<nch;c++){chs.push(ab.getChannelData(c));z.push(new Float64Array(8))}
  const subs=[];let acc=0,cnt=0,pk=0;
  for(let i=0;i<N;i++){
    for(let c=0;c<nch;c++){
      const x=chs[c][i],ax=x<0?-x:x;if(ax>pk)pk=ax;const q=z[c];
      const y=A.b0*x+A.b1*q[0]+A.b2*q[1]-A.a1*q[2]-A.a2*q[3];q[1]=q[0];q[0]=x;q[3]=q[2];q[2]=y;
      const w=B.b0*y+B.b1*q[4]+B.b2*q[5]-B.a1*q[6]-B.a2*q[7];q[5]=q[4];q[4]=y;q[7]=q[6];q[6]=w;
      acc+=w*w;
    }
    if(++cnt===sub){subs.push(acc/sub*mul);acc=0;cnt=0;if(subs.length%80===0)await new Promise(r=>setTimeout(r,0))}
  }
  if(cnt>sub/2)subs.push(acc/cnt*mul);
  const blocks=[];for(let i=0;i+4<=subs.length;i++)blocks.push((subs[i]+subs[i+1]+subs[i+2]+subs[i+3])/4);
  if(!blocks.length&&subs.length)blocks.push(subs.reduce((t,x)=>t+x,0)/subs.length);
  const L=m=>10*Math.log10(m)-.691,mean=a=>a.reduce((t,x)=>t+x,0)/a.length;
  const ab70=blocks.filter(m=>m>0&&L(m)>-70);let l=-80;
  if(ab70.length){const rel=L(mean(ab70))-10,g=ab70.filter(m=>L(m)>rel);l=L(mean(g.length?g:ab70))}   /* absolute gate -70 LUFS, relative gate -10 LU */
  return {v:NM_V,sz:s.blob.size,l:+l.toFixed(2),pk:+(20*Math.log10(pk||1e-6)).toFixed(2)};
}
function nmGain(e){
  if(!e||e.l<=-60)return 0;
  const g=Math.min(NM_MAXUP,Math.max(NM_MAXDN,nmTarget()-e.l));
  return Math.min(g,Math.max(0,-.5-e.pk));   /* only the boost is limited by the peak */
}
/* one measuring job per song at a time; background jobs run one after another so the phone never decodes two songs at once */
const nmJobs=new Map(),nmBg={p:Promise.resolve()};
function nmGet(s,urgent){
  const k=s.id+':'+s.blob.size,hit=nmEntry(s);if(hit)return Promise.resolve(hit);
  const run=()=>{
    const e=nmEntry(s);if(e)return Promise.resolve(e);
    const j0=nmJobs.get(k);if(j0)return j0;
    const j=nmMeasure(s).then(r=>{nmCache[s.id]=r;nmSave();return r});
    nmJobs.set(k,j);const done=()=>{if(nmJobs.get(k)===j)nmJobs.delete(k)};j.then(done,done);return j;
  };
  if(urgent)return run();
  const p=nmBg.p.catch(()=>{}).then(run);nmBg.p=p;return p;
}
const nmTxt=d=>(d>=0?'+':'\u2212')+Math.abs(d).toFixed(1)+' dB';
function nmPaint(){
  document.querySelectorAll('.nmb').forEach(b=>{
    b.classList.toggle('on',!!nm.on);b.classList.toggle('busy',!!nm.busy);b.setAttribute('aria-pressed',nm.on?'true':'false');
    const t=nm.on?(nm.busy?'Analysing loudness\u2026':'Volume normalized ('+nmTxt(nm.db)+'). Click to turn off, hold for options'):'Normalize volume. Hold for options';
    b.title=t;b.setAttribute('aria-label',t);
  });
}
function nmLevel(v){   /* raw gain, no fade (used to keep a song silent until it is measured) */
  if(fxGain&&fxAC){const t=fxAC.currentTime;try{fxGain.gain.cancelScheduledValues(t);fxGain.gain.setValueAtTime(v,t)}catch(e){fxGain.gain.value=v}}
}
function nmSet(db,instant){
  nm.db=db;
  if(fxGain&&fxAC){const t=fxAC.currentTime,v=Math.pow(10,db/20);try{fxGain.gain.cancelScheduledValues(t);if(instant)fxGain.gain.setValueAtTime(v,t);else fxGain.gain.setTargetAtTime(v,t,.08)}catch(e){fxGain.gain.value=v}}
  nmPaint();
}
/* fresh = a song is starting (or resuming): keep it silent until it is measured. Not fresh = normalize was just switched on mid-song: play on, then ease to the new level. */
function nmEnsure(say,fresh){
  if(!nm.on){nm.hold=null;nm.busy=0;if(nm.db)nmSet(0,true);else nmPaint();return}
  const s=songById(cur);if(!s||!s.blob)return;
  const key=s.id+':'+s.blob.size;
  if(nm.key===key){if(say)toast('Volume normalized ('+nmTxt(nm.db)+')');return}
  if(nm.hold===key)return;
  if(!fxGraph()){nm.busy=0;nmPaint();if(say)toast('Normalize is not supported in this browser');return}   /* built right here, inside the tap */
  const my=++nm.tk,e=nmEntry(s);nm.hold=null;
  if(e){nm.key=key;nm.busy=0;nmSet(nmGain(e),!!fresh);nmWarm();if(say)toast('Volume normalized ('+nmTxt(nm.db)+')');return}
  nm.key=null;nm.busy=1;
  const p0=au.currentTime||0,t0=performance.now();
  if(fresh){nm.hold=key;nm.db=0;nmLevel(0)}else nmSet(0);
  nmPaint();
  const slow=fresh?setTimeout(()=>{if(my===nm.tk&&nm.busy)toast('Analysing loudness\u2026')},900):0;
  nmGet(s,true).then(r=>{
    clearTimeout(slow);if(my!==nm.tk)return;
    nm.busy=0;nm.hold=null;nm.key=key;
    if(fresh){const el=(performance.now()-t0)/1000;if(au.currentTime>=p0&&au.currentTime<p0+el+1.5){try{au.currentTime=p0}catch(_){}}}   /* the silent seconds are not lost */
    nmSet(nmGain(r),!!fresh);nmWarm();
    if(say)toast('Volume normalized ('+nmTxt(nm.db)+')');
  }).catch(()=>{
    clearTimeout(slow);if(my!==nm.tk)return;
    nm.busy=0;nm.hold=null;nm.key=key;nmSet(0,true);toast('Could not analyse this song, playing it as it is');
  });
}
/* measure the next songs in the background so they start instantly at the right level */
function nmWarm(){
  if(!nm.on)return;
  const ids=[...upNext],i=queue.indexOf(ctxCur);
  if(i>=0&&queue.length>1)for(let k=1;k<=2;k++)ids.push(queue[(i+k)%queue.length]);
  [...new Set(ids)].slice(0,3).forEach(id=>{if(id===cur)return;const s=songById(id);if(s&&s.blob&&!nmEntry(s))nmGet(s,false).catch(()=>{})});
}
async function nmAll(){
  if(nm.all){nm.all=0;return}
  const todo=songs.filter(s=>s.blob&&!nmEntry(s));
  if(!todo.length)return toast('Every song on this device is already analysed');
  nm.all=1;let n=0,bad=0;
  for(const s of todo){
    if(!nm.all)break;
    if(n%5===0)toast('Analysing '+(n+1)+' of '+todo.length+'\u2026 (open this menu again to stop)');n++;
    try{await nmGet(s,false)}catch(e){bad++}
  }
  const stopped=!nm.all;nm.all=0;
  toast(stopped?'Stopped after '+n+' of '+todo.length+' songs':'Library analysed'+(bad?' ('+bad+' could not be read)':''));
}
function nmToggle(){
  nm.on=nm.on?0:1;try{localStorage.setItem('tracks-norm',String(nm.on))}catch(e){}
  nm.tk++;nm.key=null;nm.hold=null;nm.busy=0;
  if(nm.on){if(cur)nmEnsure(true,false);else{toast('Normalize is on for every song you play');nmPaint()}}
  else{nmSet(0);toast('Normalize off')}
}
async function nmMenu(){
  const t=nmTarget();
  const items=NM_TG.map((x,i)=>({label:x[1]+' \u00b7 '+x[2],value:'t'+x[0],sel:nm.on&&x[0]===t,ic:'lvl'+(i+1)}));
  items.push({label:nm.all?'Stop analysing the library':'Analyse the whole library now',value:'all',ic:nm.all?'stopsq':'wave',gap:1});
  items.push({label:nm.on?'Turn normalize off':'Turn normalize on',value:'tog',ic:'power'});
  const r=await choose('Normalize volume',items);
  if(!r)return;
  if(r==='all')return nmAll();
  if(r==='tog')return nmToggle();
  try{localStorage.setItem('tracks-nmt',String(+r.slice(1)))}catch(e){}
  if(!nm.on)return nmToggle();
  const s=songById(cur),e=nmEntry(s);
  if(e){nm.key=s.id+':'+s.blob.size;nmSet(nmGain(e))}
  toast('Target level '+NM_TG.find(x=>x[0]===nmTarget())[2]);
}
/* hold the button (or right-click) for the options; the tap that follows a hold must not also toggle */
(()=>{
  let t=null,fired=0;
  const open=()=>{if(fired)return;fired=1;clearTimeout(t);try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}nmMenu()};
  const hit=e=>e.target&&e.target.closest&&e.target.closest('.nmb');
  document.addEventListener('pointerdown',e=>{if(!hit(e))return;fired=0;clearTimeout(t);t=setTimeout(open,520)},true);
  ['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>clearTimeout(t),true));
  document.addEventListener('click',e=>{if(fired&&hit(e)){fired=0;e.stopPropagation();e.preventDefault()}},true);
  document.addEventListener('contextmenu',e=>{if(!hit(e))return;e.preventDefault();open()},true);
})();
au.addEventListener('play',()=>nmEnsure(false,true));


/* ===== END 03-effects.js ===== */


/* ===== BEGIN 04-storage.js ===== */
/* storage */
function openDB(){return new Promise((res,rej)=>{try{const r=indexedDB.open('tracks-app',5);
  r.onupgradeneeded=()=>{const d=r.result;['songs','albums','folders','playlists','pfolders','lyrics','trash'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n,{keyPath:'id'})})};
  r.onblocked=()=>{try{toast('Close other traXz tabs to finish updating')}catch(_){}};
  r.onsuccess=()=>{const d=r.result;d.onversionchange=()=>{try{d.close()}catch(_){}if(db===d)db=null;try{toast('traXz was updated in another tab. Reload this page.',true)}catch(_){}};d.onclose=()=>{if(db===d)db=null};res(d)};r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
/* a failed write (storage full, evicted, aborted at commit) used to leave callers waiting forever with no message */
let _dbT=0;
function dbFail(e,mode){console.warn('IndexedDB '+mode+' failed',e);if(mode==='readwrite'&&Date.now()-_dbT>8000){_dbT=Date.now();try{toast('Could not save to this device. Storage may be full.')}catch(_){}}}
function tx(st,mode,fn){return new Promise(res=>{if(!db)return res([]);try{const t=db.transaction(st,mode),q=fn(t.objectStore(st));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>res([]);t.onabort=()=>{dbFail(t.error,mode);res([])}}catch(e){dbFail(e,mode);res([])}})}
const put=(st,v)=>{if(v&&typeof v==='object')v.mod=Date.now();cloudDirty();return tx(st,'readwrite',s=>s.put(v))};
const del=(st,id)=>{const t=tomb();t[st+':'+id]=Date.now();LS('tracks-tomb',JSON.stringify(t));cloudDirty();return tx(st,'readwrite',s=>s.delete(id))};

/* google drive sync */
const GCID=''; /* optional: paste your OAuth client ID here instead of in the app */
const GKEY0=''; /* optional: paste your own Google API key here instead of in the app (needed for share links: limited to the Drive API and your site address) */
const gkey=()=>GKEY0||LS('tracks-gkey')||'';
ICON.cloud='M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z';
const CL={tok:null,exp:0,fid:null,idx:{},busy:false,again:false,tc:null,st:'',t:null};
let _lsWarned=0;
const lsFull=e=>{if(_lsWarned||!e)return;if(e.name==='QuotaExceededError'||e.name==='NS_ERROR_DOM_QUOTA_REACHED'||e.code===22||e.code===1014){_lsWarned=1;try{toast('Browser storage is full. Some settings may not be saved.',true)}catch(_){}}};
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){lsFull(e)}};
if(LS('tracks-np-v35')!=='1'){LS('tracks-np','1');LS('tracks-np-v35','1')}/* the side player is the default now (one-time reset, the old on/off switch is gone) */
var NP={q:0,on:LS('tracks-np')!=='0',ly:true,w:Math.min(900,Math.max(280,+LS('tracks-npw')||305)),sig:null,id:null,T:[],I:-1,user:0,raf:0};
const cid=()=>GCID||LS('tracks-cid')||'';
const tomb=()=>{try{return JSON.parse(LS('tracks-tomb')||'{}')}catch(e){return{}}};
const DV='https://www.googleapis.com/drive/v3/files',DU='https://www.googleapis.com/upload/drive/v3/files';
function cloudDirty(){LS('tracks-dirty','1');if(LS('tracks-cloud')){clearTimeout(CL.t);CL.t=setTimeout(()=>cloudSync(false),4000)}}
function cloudSt(m){CL.st=m;const b=$('#cb');if(b)b.style.color=LS('tracks-cloud')?(cloudBad(m)?'#e5484d':'rgb(var(--ac))'):'';if($('#cld'))cloudPaint()}
const redir=()=>location.origin+location.pathname.replace(/index\.html$/,'');
function parseTok(){
  const m=/access_token=([^&]+)/.exec(location.hash),e=/expires_in=(\d+)/.exec(location.hash),st=/[#&]state=([^&]+)/.exec(location.hash);
  let want=null;if(m){try{want=localStorage.getItem('tracks-gstate');localStorage.removeItem('tracks-gstate')}catch(_){}}
  const ok=!!(m&&want&&st&&st[1]===want);/* a token in the address only counts if it answers a sign-in this tab started */
  if(m&&!ok)history.replaceState(null,'',location.pathname+location.search);
  if(ok){CL.tok=m[1];CL.exp=Date.now()+(+(e&&e[1])||3600)*1000;LS('tracks-tok',JSON.stringify({t:CL.tok,e:CL.exp}));LS('tracks-cloud','1');history.replaceState(null,'',location.pathname+location.search)}
  else{try{const j=JSON.parse(LS('tracks-tok')||'null');if(j&&j.e>Date.now()+60000){CL.tok=j.t;CL.exp=j.e}}catch(x){}}
}
async function token(inter){
  if(CL.tok&&Date.now()<CL.exp-60000)return CL.tok;
  if(!cid())throw new Error('Session expired. Paste a new token or add your client ID');
  if(!inter)throw new Error('reconnect');
  /* signing in leaves the page for accounts.google.com: without a connection that ends on the browser's error page, so check first */
  if(navigator.onLine===false)throw new Error('offline');
  const ping=async u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);try{await fetch(u,{mode:'no-cors',cache:'no-store',signal:c.signal})}finally{clearTimeout(t)}};
  /* if Google's test address is blocked (ad blocker, privacy shield, network filter) but this site answers, the device is online: go on to sign in */
  try{await ping('https://accounts.google.com/favicon.ico')}catch(_){try{await ping('./manifest.webmanifest?nosw=1')}catch(__){throw new Error('offline')}}
  const gst=b64u(crypto.getRandomValues(new Uint8Array(18)));try{localStorage.setItem('tracks-gstate',gst)}catch(_){throw new Error('Cannot sign in: browser storage is blocked')}
  location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:cid(),redirect_uri:redir(),response_type:'token',scope:'https://www.googleapis.com/auth/drive.file',state:gst});
  return new Promise(()=>{});
}
async function gapi(url,o={}){const t=await token(false);const r=await fetch(url,{...o,headers:{...(o.headers||{}),Authorization:'Bearer '+t}});if(r.status===401){CL.tok=null;LS('tracks-tok',null);throw new Error('Token expired. Paste a new one')}if(!r.ok)throw new Error('Drive '+r.status);return r}
async function dUp(name,blob,type,id,onp){
  type=type||'application/octet-stream';
  const r=await gapi(DU+(id?'/'+id:'')+'?uploadType=resumable&fields=id',{method:id?'PATCH':'POST',headers:{'Content-Type':'application/json','X-Upload-Content-Type':type},body:JSON.stringify(id?{}:{name,parents:[CL.fid]})});
  return shPut(r.headers.get('Location'),blob,type,onp);
}
async function dIdx(){
  CL.fid=CL.fid||LS('tracks-fid');
  if(CL.fid){try{const j=await (await gapi(DV+'/'+CL.fid+'?fields=trashed')).json();if(j.trashed)CL.fid=null}catch(e){CL.fid=null}}
  if(!CL.fid){
    const q=encodeURIComponent("name='Tracks' and mimeType='application/vnd.google-apps.folder' and trashed=false");
    const j=await (await gapi(DV+'?q='+q+'&fields=files(id)')).json();
    CL.fid=j.files[0]?j.files[0].id:(await (await gapi(DV,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Tracks',mimeType:'application/vnd.google-apps.folder'})})).json()).id;
    LS('tracks-fid',CL.fid);
  }
  CL.idx={};let pt='';
  do{const q=encodeURIComponent("'"+CL.fid+"' in parents and trashed=false");
    const j=await (await gapi(DV+'?q='+q+'&fields=nextPageToken,files(id,name)&pageSize=1000'+(pt?'&pageToken='+pt:''))).json();
    j.files.forEach(f=>CL.idx[f.name]=f.id);pt=j.nextPageToken||''}while(pt);
}
const strip=s=>{const {blob,orig,...m}=s;return m};
async function cloudSync(inter){
  if(CL.busy){CL.again=true;return}
  CL.busy=true;
  try{
    cloudSt('Syncing…');cloudPg({ind:1,label:'Connecting to Google…'});cloudPaint();await token(inter);cloudPg({ind:1,label:'Reading your Drive library…'});await dIdx();
    let rem={};
    if(CL.idx['library.json'])rem=await (await gapi(DV+'/'+CL.idx['library.json']+'?alt=media')).json();
    const tb=tomb();for(const k in rem.tomb||{})tb[k]=Math.max(tb[k]||0,rem.tomb[k]);
    LS('tracks-tomb',JSON.stringify(tb));
    cloudPg({ind:1,label:'Merging changes…'});
    const L={songs,albums,folders,playlists,pfolders},nx={};let ch=false;
    for(const st of ['songs','albums','folders','playlists','pfolders']){
      const lm=new Map(L[st].map(o=>[o.id,o])),m=new Map(lm);
      for(const r of (rem[st]||[])){const l=m.get(r.id);if(!l||(r.mod||0)>(l.mod||0))m.set(r.id,l&&l.blob&&(r.fv||0)<=(l.fv||0)?{...r,blob:l.blob,orig:l.orig}:r)}
      const out=[];
      for(const [id,o] of m){
        const t=tb[st+':'+id];
        if(t&&t>=(o.mod||0)){if(lm.has(id)){await tx(st,'readwrite',s=>s.delete(id));ch=true}continue}
        if(lm.get(id)!==o){await tx(st,'readwrite',s=>s.put(o));ch=true}
        out.push(o);
      }
      nx[st]=out;
    }
    songs=nx.songs.sort((a,b)=>a.added-b.added);albums=nx.albums;folders=nx.folders;playlists=nx.playlists;pfolders=nx.pfolders;
    /* manual lyrics: newest edit wins, same as the other stores */
    {const rl=new Map((rem.lyrics||[]).map(r=>[r.id,r])),sid=new Set(songs.map(x=>x.id));
     for(const r of rl.values()){const l=LYM.get(r.id);
       if(sid.has(r.id)&&(!l||!l.m||(r.mod||0)>(l.mod||0))){LYM.set(r.id,r);await tx('lyrics','readwrite',x=>x.put(r));lyBadge(r.id);if(r.id===lyFor)lyPaint(r);ch=true}}
     for(const l of LYM.values()){if(!l.m)continue;const r=rl.get(l.id);if(!r||(l.mod||0)>(r.mod||0))ch=true}}
    {
      let ru=[];try{ru=JSON.parse(LS('tracks-reup')||'[]')}catch(e){}
      const up=songs.filter(s=>s.blob&&(!CL.idx['a_'+s.id]||ru.includes(s.id)));let k=0;
      for(const s of up){
        const n='a_'+s.id,o={i:++k,n:up.length,name:s.name,f:0,label:'Uploading '+k+' of '+up.length},pr=f=>cloudPg({...o,f});
        cloudPg(o);
        if(!CL.idx[n]){CL.idx[n]=await dUp(n,s.blob,s.blob.type,null,pr);ch=true;ru=ru.filter(x=>x!==s.id)}
        else{await dUp(n,s.blob,s.blob.type,CL.idx[n],pr);ch=true;ru=ru.filter(x=>x!==s.id);LS('tracks-reup',JSON.stringify(ru))}   /* replaced file: overwrite the copy in Drive */
      }
      LS('tracks-reup',JSON.stringify(ru));
    }
    for(const k in tb)if(k.startsWith('songs:')){const n='a_'+k.slice(6);if(CL.idx[n]){await gapi(DV+'/'+CL.idx[n],{method:'DELETE'});delete CL.idx[n]}}
    if(LS('tracks-dirty')||ch||!CL.idx['library.json']){
      LS('tracks-dirty',null);cloudPg({ind:1,label:'Saving library…'});
      const lib=JSON.stringify({v:1,songs:songs.map(strip),albums,folders,playlists,pfolders,lyrics:[...LYM.values()].filter(x=>x.m),tomb:tb});
      CL.idx['library.json']=await dUp('library.json',new Blob([lib],{type:'application/json'}),'application/json',CL.idx['library.json']);
    }
    LS('tracks-cloud','1');render();cloudPg(null);
    cloudSt('Synced '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}));
  }catch(e){cloudPg(null);cloudSt(inter||CL.tok?'Sync failed: '+e.message:'Click to reconnect')}
  CL.busy=false;cloudPaint();if(CL.again){CL.again=false;setTimeout(()=>cloudSync(false),500)}
}
ICON.cinfo='M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z';
ICON.ccopy='M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z';
ICON.cdl='M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z';
ICON.cul='M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z';
ICON.csync='M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 0 0 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z';
/* copy to the clipboard, also where navigator.clipboard is blocked (wrapper apps, plain http) */
async function cpTxt(t){
  try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);return true}}catch(_){}
  try{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;left:-999px;top:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);const ok=document.execCommand('copy');a.remove();return ok}catch(_){return false}
}
/* progress of the running sync or download: {i,n,name,f,label,ind} (i of n files, f = 0..1 of the current file, ind = no measurable progress) */
function cloudPg(o){CL.pg=o||null;if(CL.pr)return;CL.pr=requestAnimationFrame(()=>{CL.pr=0;cloudPaint()})}
const cloudBad=m=>/^(Sync failed|Tap|Click|Download stopped|Session expired|Done, )/.test(m||'');
function cloudPaint(){
  const b=$('#cb');if(b)b.classList.toggle('csp',!!CL.pg);
  const w=$('#cld');if(!w)return;
  const on=!!LS('tracks-cloud'),bad=cloudBad(CL.st),p=CL.pg;
  $('#cdot').className='cdot '+(p?'busy':bad?'bad':on?'ok':'off');
  $('#cst').textContent=CL.st||(on?'Connected':'Not connected');
  const miss=songs.filter(s=>!s.blob).length,have=songs.length-miss;
  $('#cdv').textContent=on?(songs.length?have+' of '+songs.length+' songs saved on this device':'No songs yet'):'Sign in to back up and sync your library';
  $('#cdvb').hidden=!on||!songs.length;$('#cdvb').firstElementChild.style.transform='scaleX('+(songs.length?have/songs.length:0)+')';
  const pw=$('#cpg');pw.hidden=!p;
  if(p){
    const frac=p.n?Math.min(1,((p.i-1)+(p.f||0))/p.n):(p.f||0),bar=$('#cpb');
    $('#cpl').textContent=p.label||'Working…';$('#cpn').textContent=p.name||'';
    $('#cpp').textContent=p.ind?'':Math.round(frac*100)+'%';
    bar.classList.toggle('ind',!!p.ind);bar.firstElementChild.style.transform=p.ind?'':'scaleX('+frac+')';
    bar.setAttribute('aria-valuenow',p.ind?'':String(Math.round(frac*100)));
  }
  const g=$('#cg');g.disabled=!!(CL.busy||CL.dl);g.lastChild.textContent=CL.busy?'Syncing…':on?'Sync now':'Connect';
  const d=$('#cdb');if(d){d.disabled=!!(CL.busy||CL.dl);d.lastChild.textContent=CL.dl?'Downloading…':'Download all ('+miss+')';d.hidden=!miss}
  const t=$('#cct');if(t){const ok=!!(CL.tok&&Date.now()<CL.exp-60000);t.disabled=!ok;t.title=ok?'':'Sign in first to get a token'}
}
async function cloudFetch(s,inter=true,onp){
  await token(inter);
  if(!CL.idx['a_'+s.id])await dIdx();
  if(!CL.idx['a_'+s.id])throw new Error('Song not found in Drive');
  const r=await gapi(DV+'/'+CL.idx['a_'+s.id]+'?alt=media'),tot=+r.headers.get('Content-Length')||0;
  if(onp&&tot&&r.body&&r.body.getReader){
    const rd=r.body.getReader(),ch=[];let got=0;
    for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;onp(Math.min(1,got/tot))}
    s.blob=new Blob(ch,{type:r.headers.get('Content-Type')||'audio/mpeg'});
  }else s.blob=await r.blob();
  await tx('songs','readwrite',x=>x.put(s));
}
async function cloudDownloadAll(){
  if(CL.dl||CL.busy)return;CL.dl=true;
  try{
    cloudSt('Checking Drive…');cloudPg({ind:1,label:'Checking Drive…'});cloudPaint();
    await token(false);await dIdx();
    const todo=songs.filter(s=>!s.blob);let n=0,bad=0;
    for(const s of todo){
      n++;const o={i:n,n:todo.length,name:s.name,f:0,label:'Downloading '+n+' of '+todo.length};cloudSt('Downloading…');cloudPg(o);
      try{await cloudFetch(s,false,f=>cloudPg({...o,f}))}catch(e){if(e.message==='reconnect')throw e;bad++}
    }
    cloudPg(null);cloudSt(bad?'Done, '+bad+' song(s) could not be downloaded':'All songs are saved for offline play');
  }catch(e){cloudPg(null);cloudSt(e.message==='reconnect'?'Session expired. Press Sync now, then try again':'Download stopped: '+e.message)}
  CL.dl=false;cloudPaint();
}
function cloudSheet(){
  const on=!!LS('tracks-cloud');
  openOv(`<h3>Google Drive</h3><div id="cld" class="cld">
  <div class="scd"><h4>Status</h4>
    <div class="cl-r"><span class="cdot off" id="cdot"></span><div class="cl-t"><b id="cst" role="status" aria-live="polite"></b><span id="cdv"></span></div></div>
    <div class="cl-bar" id="cdvb" hidden><i></i></div>
    <div class="cl-pg" id="cpg" hidden><div class="cl-pr"><span id="cpl"></span><span id="cpp"></span></div><div class="cl-bar big" id="cpb" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="cl-pn" id="cpn"></div></div>
    <div class="cl-act">
      <button type="button" class="pill acc" id="cg">${ic('csync',18)}<span>Connect</span></button>
      <button type="button" class="pill" id="cdb" hidden>${ic('cdl',18)}<span>Download all</span></button>
      ${on?`<button type="button" class="pill" id="cct">${ic('ccopy',18)}<span>Copy token</span></button>`:''}
    </div>
  </div>
  ${GCID&&GKEY0?'':`<div class="scd"><h4>Connection setup</h4>
    ${GCID?'':`<label for="cidi">Google OAuth client ID <button type="button" class="cl-q" data-g="id" aria-label="How to get a client ID">${ic('cinfo',16)}</button></label><input type="text" id="cidi" placeholder="123456-abc.apps.googleusercontent.com" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(cid())}">
    <label>Authorized redirect URI (add it in Google Cloud)</label><div class="cl-uri"><code id="curi">${esc(redir())}</code><button type="button" class="cl-cp" id="cur" aria-label="Copy redirect URI">${ic('ccopy',18)}</button></div>`}
    ${GKEY0?'':`<label for="gki">Google API key (optional, for share links) <button type="button" class="cl-q" data-g="key" aria-label="How to get an API key">${ic('cinfo',16)}</button></label><input type="text" id="gki" placeholder="AIza…" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(gkey())}">`}
  </div>`}
  <div class="scd"><h4>Sign in with a token</h4>
    <p class="cl-n">Inside a wrapper app Google blocks sign-in. Sign in on your site in a normal browser, tap Copy token, and paste it here.</p>
    <input type="text" id="ctk" placeholder="Paste access token" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="cl-act"><button type="button" class="pill" id="cuse">Use token</button></div>
  </div>
  ${on?'<div class="scd"><button type="button" class="srow cl-dg" id="cx"><span class="st"><b>Disconnect</b><small>Stop syncing with Google Drive on this device</small></span></button></div>':''}
  </div>`);
  const hx=document.querySelector('#ov .sth');
  if(hx){const i=document.createElement('button');i.type='button';i.className='cl-i';i.id='cinf';i.title='Setup guide';i.setAttribute('aria-label','Setup guide for the Google client ID and API key');i.innerHTML=ic('cinfo',24);hx.insertBefore(i,hx.querySelector('.ovx'));i.onclick=()=>cloudGuide()}
  $('#cg').onclick=()=>{const i=$('#cidi');if(i)LS('tracks-cid',i.value.trim());const k=$('#gki');if(k)LS('tracks-gkey',k.value.trim());cloudSync(true)};
  $('#cdb').onclick=cloudDownloadAll;
  document.querySelectorAll('#cld .cl-q').forEach(q=>q.onclick=e=>{e.preventDefault();cloudGuide(q.dataset.g)});
  const cu=$('#cur');if(cu)cu.onclick=async()=>toast(await cpTxt(redir())?'Redirect URI copied':'Could not copy');
  const cc=$('#cct');if(cc)cc.onclick=async()=>{if(!(CL.tok&&Date.now()<CL.exp-60000))return toast('Sign in first to get a token');if(await cpTxt(CL.tok)){toast('Token copied, valid for about 1 hour');cc.lastChild.textContent='Copied';setTimeout(()=>{if(cc.isConnected)cc.lastChild.textContent='Copy token'},1800)}else toast('Could not copy')};
  $('#cuse').onclick=()=>{const v=$('#ctk').value.trim().replace(/^Bearer\s+/i,'');if(v.length<20)return toast('Paste the token first');CL.tok=v;CL.exp=Date.now()+55*60000;LS('tracks-tok',JSON.stringify({t:v,e:CL.exp}));cloudSync(false)};
  const x=$('#cx');if(x)x.onclick=()=>{LS('tracks-cloud',null);CL.tok=null;closeOv();cloudSt('Not connected')};
  cloudPaint();
}
/* in-app setup guide (i button): Google Cloud project, OAuth client ID, API key */
function cloudGuide(sec){
  const cp=(t,l)=>`<div class="cl-uri"><code>${esc(t)}</code><button type="button" class="cl-cp" data-cp="${esc(t)}" aria-label="Copy ${l}">${ic('ccopy',18)}</button></div>`,
    O=location.origin,R=redir();
  openOv(`<h3>Setup guide</h3><div class="cld cg">
  <p class="cl-n">traXz has no server. You create your own free Google credentials once (about 5 minutes) and they stay on this device. The app must be opened from an <b>https</b> address.</p>
  <div class="scd" id="cg-id"><h4>1. Client ID (needed for sync)</h4><ol class="cl-ol">
    <li>Open <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer">console.cloud.google.com</a> and create a project (any name).</li>
    <li><b>APIs &amp; Services, Library</b>: search <b>Google Drive API</b> and press <b>Enable</b>.</li>
    <li><b>OAuth consent screen</b>: choose <b>External</b>, fill in an app name and your email, save. Under <b>Test users</b> add your own Google account (and anyone else who will sign in).</li>
    <li><b>Credentials, Create credentials, OAuth client ID</b>, type <b>Web application</b>.</li>
    <li><b>Authorized JavaScript origins</b>, add:${cp(O,'origin')}</li>
    <li><b>Authorized redirect URIs</b>, add (must match exactly, with the trailing slash):${cp(R,'redirect URI')}</li>
    <li>Copy the <b>Client ID</b> (ends in <i>.apps.googleusercontent.com</i>), paste it into <b>Connection setup</b> and press <b>Connect</b>.</li>
  </ol><p class="cl-n">Google shows an "unverified app" warning: choose Advanced, then Continue. That is normal for your own project. The sign-in lasts about an hour, then Sync reconnects.</p></div>
  <div class="scd" id="cg-key"><h4>2. API key (optional, for share links)</h4><ol class="cl-ol">
    <li>In the same project: <b>Credentials, Create credentials, API key</b>.</li>
    <li>Open the key. <b>API restrictions</b>: Restrict key, tick <b>Google Drive API</b> only.</li>
    <li><b>Website restrictions</b>: add${cp(O+'/*','website restriction')}</li>
    <li>Paste the key into the <b>Google API key</b> field in Connection setup. Without a key everything works except share links.</li>
  </ol></div>
  <div class="scd"><h4>Common problems</h4><ul class="cl-ol cl-ul">
    <li><b>redirect_uri_mismatch</b>: the redirect URI in Google Cloud is not exactly the one above.</li>
    <li><b>Error 403: access_denied</b>: your account is not listed under Test users.</li>
    <li><b>Share link fails</b>: the API key is missing, not limited to the Drive API, or does not allow your site address.</li>
  </ul></div></div>`);
  const hx=document.querySelector('#ov .sth');
  if(hx){const b=document.createElement('button');b.type='button';b.className='pill';b.id='cgb';b.textContent='Back';hx.insertBefore(b,hx.querySelector('.ovx'));b.onclick=cloudSheet}
  document.querySelectorAll('.cg [data-cp]').forEach(b=>b.onclick=async()=>toast(await cpTxt(b.dataset.cp)?'Copied':'Could not copy'));
  const t=sec&&$('#cg-'+(sec==='key'?'key':'id'));if(t&&sec==='key')setTimeout(()=>t.scrollIntoView({block:'start',behavior:'smooth'}),80);
}

/* app updates: a new version waits until the person taps Install in Settings > Backup */
var SWU={reg:null,w:null,asked:false,t:0,check:null};
function swuBadge(){const g=document.getElementById('gear');if(g)g.classList.toggle('swu',!!SWU.w)}
function swuReady(w){SWU.w=w;swuBadge();try{toast('Update available. Open Settings > Backup to install it.')}catch(_){}}
/* No manual stamping: the page hashes its own latest files (fetched past the cache) and registers the worker as sw.js?v=<hash>.
   A new hash = a new worker URL = the browser installs it, and it waits until the person taps Install. */
async function swuHash(){
  const bufs=[];
  for(const u of ['index.html','ui.js','modern.css','classic.css','manifest.webmanifest','modern.js','classic.js']){
    const r=await fetch(u+'?nosw=1',{cache:'no-cache'});/* revalidates: a 304 costs almost nothing */
    if(!r.ok)throw new Error(u+' '+r.status);
    bufs.push(new Uint8Array(await r.arrayBuffer()));
  }
  const all=new Uint8Array(bufs.reduce((a,b)=>a+b.length,0));let o=0;
  for(const b of bufs){all.set(b,o);o+=b.length}
  const d=new Uint8Array(await crypto.subtle.digest('SHA-1',all));
  return Array.from(d.slice(0,4),x=>x.toString(16).padStart(2,'0')).join('');
}
async function swuRegister(){
  let v='';
  try{v=await swuHash();try{localStorage.setItem('tracks-swv',v)}catch(_){}}
  catch(_){try{v=localStorage.getItem('tracks-swv')||''}catch(__){}}/* offline: keep whatever version we last knew */
  if(!v){if(SWU.reg)return;v='0'}
  const r=await navigator.serviceWorker.register('sw.js?v='+v,{updateViaCache:'none'});
  if(!SWU.reg){
    SWU.reg=r;
    r.addEventListener('updatefound',()=>{const n=r.installing;if(n)n.addEventListener('statechange',()=>{if(n.state==='installed'&&navigator.serviceWorker.controller)swuReady(n)})});
  }
  if(r.waiting&&navigator.serviceWorker.controller)swuReady(r.waiting);
}
SWU.check=swuRegister;
if('serviceWorker' in navigator){
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(SWU.asked){SWU.asked=false;location.reload()}});
  addEventListener('load',()=>setTimeout(()=>swuRegister().catch(e=>console.warn('Service worker registration failed',e)),1500));
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&SWU.reg&&Date.now()-SWU.t>1800000){SWU.t=Date.now();swuRegister().catch(()=>{})}});
}

/* ===== END 04-storage.js ===== */
;

/* >>>>>>>>>> js/02-media-ui.js >>>>>>>>>> */


/* ===== BEGIN 05-media.js ===== */
/* helpers */
/* ===== animated media: GIF, animated WebP/APNG and video =====
   The still poster stays in the normal cover / background fields, so every older code path (accent colour, lock-screen art, mosaics, backups) keeps working unchanged.
   The animation itself lives in its own small IndexedDB ("tracks-media"): the main library database, its version and Drive sync are not touched. */
const MED=new Map();let mdb=null,MEDERR='';
const MED_LIM={gif:20*1048576,video:60*1048576};
const ANIM={m:'all'};{const v=LS('tracks-anim');if(v==='all'||v==='big'||v==='off')ANIM.m=v}
/* live = the big player, mini player and album / playlist page; everywhere else follows the "Animated media" setting */
const animM=()=>PERF.f.media?'off':ANIM.m;/* performance mode keeps GIF and video covers still */
const animOn=live=>{const a=animM();return !RM.matches&&a!=='off'&&(live===true||a==='all')};
function medOpen(){return new Promise(res=>{try{const r=indexedDB.open('tracks-media',1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('m'))d.createObjectStore('m',{keyPath:'id'})};r.onsuccess=()=>res(r.result);r.onerror=r.onblocked=()=>res(null)}catch(e){res(null)}})}
async function medLoad(){
  mdb=await medOpen();if(!mdb)return;
  const all=await new Promise(res=>{try{const q=mdb.transaction('m','readonly').objectStore('m').getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>res([])}catch(e){res([])}});
  for(const r of all)if(r&&r.id&&r.blob)MED.set(r.id,{blob:r.blob,t:r.t,poster:r.poster||''});
}
const medPut=r=>new Promise(res=>{if(!mdb)return res(false);try{const t=mdb.transaction('m','readwrite');t.objectStore('m').put(r);t.oncomplete=()=>res(true);t.onerror=t.onabort=()=>res(false)}catch(e){res(false)}});
const medDel=id=>new Promise(res=>{if(!mdb)return res(false);try{const t=mdb.transaction('m','readwrite');t.objectStore('m').delete(id);t.oncomplete=()=>res(true);t.onerror=t.onabort=()=>res(false)}catch(e){res(false)}});
/* ref = {id,t} saved in a record, or {url,t} for a not-yet-saved draft preview. Returns {url,t} or null when the file is not on this device (then the still poster is shown) */
function medSrc(ref){if(!ref)return null;if(ref.url&&ref.t)return ref;const m=MED.get(ref.id);if(!m)return null;if(!m.url)m.url=URL.createObjectURL(m.blob);return m}
async function medSave(m){
  const id='m'+uid();MED.set(id,{blob:m.blob,t:m.t});
  if(!(await medPut({id,blob:m.blob,t:m.t,mod:Date.now()}))){MED.delete(id);toast('Could not save the animation on this device');return null}
  const ref={id,t:m.t};if(m.p)ref.p=m.p;return ref;
}
function medRefs(){const s=new Set(),add=o=>{if(!o)return;if(o.cmedia&&o.cmedia.id)s.add(o.cmedia.id);if(o.crig&&o.crig.id)s.add(o.crig.id);if(o.bg&&o.bg.mid&&o.bg.mid.id)s.add(o.bg.mid.id)};songs.forEach(add);albums.forEach(add);folders.forEach(add);playlists.forEach(add);pfolders.forEach(add);if(bgMed)s.add(bgMed.id);try{uHist.forEach(e=>{const x=e.data||{};[...((x.sn&&x.sn.songs)||[]),x.ac,x.pc].forEach(add)})}catch(e){}return s}
/* delete files nothing points to any more */
async function medGC(ids){
  const used=medRefs();
  for(const id of ids){if(!id||id==='theme'||used.has(id)||!MED.has(id))continue;const m=MED.get(id);MED.delete(id);if(m.url)try{URL.revokeObjectURL(m.url)}catch(e){}await medDel(id)}
}
/* safety net for deleted songs / albums: a file must be unused on two app starts in a row before it is removed */
function medBootGC(){
  if(!db||!mdb)return;
  setTimeout(()=>{try{
    if(!songs.length&&!albums.length&&!playlists.length)return;
    const used=medRefs(),orph=[...MED.keys()].filter(id=>id!=='theme'&&!used.has(id));
    let prev=[];try{prev=JSON.parse(LS('tracks-medorph')||'[]')}catch(e){}
    LS('tracks-medorph',JSON.stringify(orph.filter(id=>!prev.includes(id))));
    const kill=orph.filter(id=>prev.includes(id));if(kill.length)medGC(kill);
  }catch(e){}},6000);
}
const VID_RE=/\.(mp4|m4v|mov|webm|ogv|mkv)$/i;
/* 'video' | 'gif' (any animated image) | 'img' */
async function mediaKind(f){
  const t=(f.type||'').toLowerCase();
  if(t.startsWith('video/')||(!t&&VID_RE.test(f.name||'')))return 'video';
  if(t==='image/gif')return 'gif';
  if(t==='image/webp'||t==='image/png'||t==='image/apng'){
    try{
      const b=new Uint8Array(await f.slice(0,t==='image/webp'?32:2048).arrayBuffer());
      if(t==='image/webp')return(b[12]===0x56&&b[13]===0x50&&b[14]===0x38&&b[15]===0x58&&(b[20]&2))?'gif':'img';
      for(let i=8;i<b.length-4;i++){
        if(b[i]===0x61&&b[i+1]===0x63&&b[i+2]===0x54&&b[i+3]===0x4c)return 'gif';   /* acTL chunk = APNG */
        if(b[i]===0x49&&b[i+1]===0x44&&b[i+2]===0x41&&b[i+3]===0x54)break;          /* IDAT reached first = plain PNG */
      }
    }catch(e){}
  }
  return 'img';
}
/* one still frame of a video as a JPEG blob */
function videoFrame(file){return new Promise(res=>{
  const v=document.createElement('video'),u=URL.createObjectURL(file);let done=false,tm=0;
  const fin=b=>{if(done)return;done=true;clearTimeout(tm);v.onerror=v.onloadeddata=v.onseeked=null;v.removeAttribute('src');try{v.load()}catch(e){}URL.revokeObjectURL(u);res(b)};
  tm=setTimeout(()=>fin(null),9000);
  v.muted=true;v.playsInline=true;v.preload='auto';
  v.onerror=()=>fin(null);
  v.onloadeddata=()=>{
    if(!v.videoWidth)return fin(null);
    const d=v.duration,t=isFinite(d)&&d>2?Math.min(1,d/4):0;
    const draw=()=>{try{const k=Math.min(1,800/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(v.videoWidth*k));c.height=Math.max(1,Math.round(v.videoHeight*k));c.getContext('2d').drawImage(v,0,0,c.width,c.height);c.toBlob(b=>fin(b),'image/jpeg',.85)}catch(e){fin(null)}};
    if(t>0){v.onseeked=draw;try{v.currentTime=t}catch(e){draw()}}else draw();
  };
  v.src=u;
})}
const imgScale=(file,max,q,asData)=>new Promise(res=>{const im=new Image(),u=URL.createObjectURL(file);
  im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);asData?res(c.toDataURL('image/jpeg',q)):c.toBlob(b=>res(b),'image/jpeg',q)};
  im.onerror=()=>{URL.revokeObjectURL(u);res(null)};im.src=u});
function medTooBig(file,kind){const k=kind==='video'?'video':'gif';if(file.size>MED_LIM[k]){MEDERR='That '+(k==='video'?'video':'animation')+' is too large (max '+Math.round(MED_LIM[k]/1048576)+' MB)';return true}return false}
/* cover import: still images behave exactly as before; a GIF or video also returns .media, with the still frame as the cover */
const cvFail=m=>{if(MEDERR!=='cancel')toast(MEDERR||m||'Could not read that image')};
const scrAr=()=>Math.min(1.8,Math.max(.55,innerWidth/innerHeight));
const posStyle=r=>{const p=r&&r.p;return Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)?'transform:translate('+p[0]+'%,'+p[1]+'%) scale('+p[2]+')':''};
/* ---- crop model: c={x,y,z,ia}. (x,y) is the spot of the picture (0..1) that sits in the middle of the frame, z the zoom (1 = just fills the frame), ia the picture's aspect.
   It does not depend on the frame's shape, so one crop frames correctly on every screen. The editor and the app use this same function (cropGeo). ---- */
const cropOk=c=>!!c&&[c.x,c.y,c.z,c.ia].every(Number.isFinite)&&c.ia>0;
const cropPack=cr=>cr.def?null:{x:+cr.x.toFixed(4),y:+cr.y.toFixed(4),z:+cr.z.toFixed(3),ia:+cr.ia.toFixed(4)};
function cropGeo(c,W,H,zmin){
  const ia=c.ia,z=Math.min(8,Math.max(zmin||.1,c.z)),wide=ia>=W/H,dw=wide?H*ia:W,dh=wide?H:W/ia;
  const lim=(d,f)=>Math.abs(d*z-f)/2,cl=(v,l)=>Math.max(-l,Math.min(l,v));
  return{z,dw,dh,tx:cl(-z*(c.x-.5)*dw,lim(dw,W)),ty:cl(-z*(c.y-.5)*dh,lim(dh,H))};
}
/* crop / position editor. Drag to move, pinch / wheel / slider to zoom (zooms around your fingers or cursor), double-tap to zoom, arrow keys nudge.
   init: a crop {x,y,z,ia} or an old [tx,ty,z] array. prev: optional frame shapes to preview. Resolves {x,y,z,ia,tx,ty,p,def} (tx,ty,p = old frame-percent form) or null when cancelled */
function cropSheet(file,kind,aspect,init,fit,prev,pv){
  return new Promise(res=>{
    const url=URL.createObjectURL(file),S={x:.5,y:.5,z:1,ia:1},ar0=Math.min(3,Math.max(.4,aspect||1)),pvm=pv||(Math.abs(ar0-1)<.01?'cover':'bg'),tg=kind==='img'||pvm==='bg';/* tg: the picture is drawn at its true size (what cropBake and the player background do); an animated cover / app background is still placed as a box (percent form) */
    let nw=0,nh=0,zm=1,done=false,lt=0,mv=0;const hasInit=cropOk(init)||(Array.isArray(init)&&init.length===3&&init.every(Number.isFinite));
    if(cropOk(init)){S.x=init.x;S.y=init.y;S.z=init.z}

    /* live preview: the same crop drawn the way each screen shows it. pvm = 'cover' (cover in the player + list), 'bg' (player background), 'theme' (app background) */
    const pvC=tg?'pvi cqg':'pvi',pvT=c=>'<div class="pvt '+c+'"><img class="'+pvC+'" alt=""></div>',pvP=c=>'<div class="pvt ph '+c+'"></div>',pvL=w=>'<span class="cql" style="width:'+w+'%"></span>',cv=pvm==='cover';
    const pvSide=()=>'<div class="pvside">'+[0,1,2].map(i=>'<div class="pvrow">'+(cv&&!i?pvT('sm'):pvP('sm'))+pvL(i?58:70)+'</div>').join('')+'</div>';
    const pvPhone='<div class="pvs">'+(cv?pvT('big'):pvP('big'))+pvL(64)+pvL(38)+(cv?'<div class="pvbar">'+pvT('sm')+pvL(52)+'</div>':'<div class="pvctl"><i></i><i></i><i></i></div>')+'</div>',
      pvPc='<div class="pvs cqpc">'+pvSide()+'<div class="pvmain">'+(cv?pvT('big'):pvP('big'))+pvL(60)+pvL(36)+'</div></div>',
      pvLay=pvm==='bg'?'<div class="pvlay x"><img class="'+pvC+'" alt=""></div>':pvm==='theme'?(kind==='img'?'<div class="cqb"><img class="'+pvC+'" alt=""></div>':'<div class="pvlay"><img class="'+pvC+'" data-k="p" alt=""></div>'):'',
      pvNote=cv?'Preview: how it looks in the player and in lists.':pvm==='bg'?'Preview: how it frames behind the player on each screen. Dim and blur are added on top.':kind==='img'?'Preview: this picture is cut to the shape of this screen, so other screens fill it from the middle.':'Preview: how it frames on each screen.',
      pvHtml='<div class="cpv" data-m="'+pvm+'" role="group" aria-label="Preview on phone and computer"><div class="cpvr"><figure class="cpd ph"><div class="cpsc">'+pvLay+(pvm==='cover'?'':'<div class="pvdim"></div>')+pvPhone+'</div><figcaption>Phone</figcaption></figure><figure class="cpd cqpc"><div class="cpsc">'+pvLay+(pvm==='cover'?'':'<div class="pvdim"></div>')+pvPc+'</div><figcaption>Computer</figcaption></figure></div><p class="cpn">'+pvNote+'</p></div>';
    const o=document.createElement('div');o.id='crop';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Crop and position');
    o.innerHTML='<div class="crp pvx"><h3>Crop and position</h3><p class="dupn">Drag to move. Pinch, scroll or use the slider to zoom. Double-click to zoom in.'+(fit?' Zoom out to fit the whole picture.':'')+'</p>'+(prev?'<div class="cpa">'+prev.map(r=>'<button type="button" class="chip" data-r="'+r+'">'+(r<.9?'Tall':r<1.2?'Square':'Wide')+'</button>').join('')+'</div>':'')+'<div class="cpst" tabindex="0" style="--ar:'+ar0+'"><i class="cpg"></i></div>'+pvHtml+'<div class="fop"><span>Zoom</span><input type="range" class="rng" id="cpz" min="10" max="400" value="100" aria-label="Zoom"><b>1.0\u00d7</b></div><div class="fop"><span>X</span><input type="range" class="rng" id="cpx" min="0" max="1000" value="500" aria-label="Horizontal position"><b>50</b></div><div class="fop"><span>Y</span><input type="range" class="rng" id="cpy" min="0" max="1000" value="500" aria-label="Vertical position"><b>50</b></div><div class="bt"><button type="button" class="pill mr" id="cpr">Reset</button><button type="button" class="pill" id="cpc">Cancel</button><button type="button" class="pill acc" id="cpd">Use</button></div></div>';
    const st=o.querySelector('.cpst'),zs=o.querySelector('#cpz'),zb=o.querySelector('.fop b'),xs=o.querySelector('#cpx'),ys=o.querySelector('#cpy');
    const el=document.createElement(kind==='video'?'video':'img');el.className='cpel'+(tg?' cqg':'');
    if(kind==='video'){el.muted=true;el.loop=true;el.playsInline=true;el.autoplay=true}else el.alt='';
    st.insertBefore(el,st.firstChild);
    const kd=e=>{if(e.key==='Escape'){e.stopPropagation();fin(null)}};
    const fin=v=>{if(done)return;done=true;document.removeEventListener('keydown',kd,true);if(kind==='video'){try{el.pause()}catch(e){}el.removeAttribute('src')}o.remove();URL.revokeObjectURL(url);res(v)};
    /* keep the picture covering the frame and the zoom in range; returns the frame + displayed picture size */
    const fix=()=>{const r=st.getBoundingClientRect(),W=r.width,H=r.height;if(!nw||!W||!H)return null;
      const ia=nw/nh,wide=ia>=W/H,dw=wide?H*ia:W,dh=wide?H:W/ia;S.ia=ia;zm=.1;S.z=Math.min(4,Math.max(.1,S.z));
      const hx=Math.abs(1-W/(dw*S.z))/2,hy=Math.abs(1-H/(dh*S.z))/2;S.x=Math.min(.5+hx,Math.max(.5-hx,S.x));S.y=Math.min(.5+hy,Math.max(.5-hy,S.y));return{W,H,dw,dh,r,hx,hy}};
    const pvv=o.querySelector('.cpv');
    const pvPaint=g=>{
      pvv.querySelectorAll('.cqb').forEach(b=>{const sc=b.parentElement,sw=sc.clientWidth,sh=sc.clientHeight;if(!sw||!sh)return;const f=g.W/g.H;let w,h;if(f>=sw/sh){h=sh;w=sh*f}else{w=sw;h=sw/f}b.style.width=w+'px';b.style.height=h+'px'});
      pvv.querySelectorAll('.pvi').forEach(im=>{
        if(im.dataset.k==='p'){const c=cropGeo(S,g.W,g.H,zm);im.style.transform='translate('+(c.tx/g.W*100)+'%,'+(c.ty/g.H*100)+'%) scale('+c.z+')';return}
        const p=im.parentElement,w=p.clientWidth,h=p.clientHeight;if(!w||!h)return;
        const c=cropGeo(S,w,h,zm);if(im.classList.contains('cqg')){im.style.width=c.dw+'px';im.style.height=c.dh+'px';im.style.marginLeft=-c.dw/2+'px';im.style.marginTop=-c.dh/2+'px'}im.style.transform='translate('+c.tx+'px,'+c.ty+'px) scale('+c.z+')'})};
    /* the preview pictures: a picture / GIF uses the file itself, a video uses one still frame (so a few small previews don't each run a video) */
    const pvSrc=src=>pvv.querySelectorAll('.pvi').forEach(im=>{im.src=src});
    const pvStill=()=>{try{const k=Math.min(1,480/Math.max(el.videoWidth,el.videoHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(el.videoWidth*k));c.height=Math.max(1,Math.round(el.videoHeight*k));c.getContext('2d').drawImage(el,0,0,c.width,c.height);pvSrc(c.toDataURL('image/jpeg',.75));paint()}catch(_){}};
    const paint=()=>{const g=fix();if(!g)return;const c=cropGeo(S,g.W,g.H,zm);if(tg){el.style.width=c.dw+'px';el.style.height=c.dh+'px';el.style.marginLeft=-c.dw/2+'px';el.style.marginTop=-c.dh/2+'px'}el.style.transform='translate('+c.tx+'px,'+c.ty+'px) scale('+c.z+')';pvPaint(g);
      zs.value=Math.round(S.z*100);zs.style.setProperty('--p',((S.z-.1)/3.9*100)+'%');zb.textContent=S.z.toFixed(S.z<1?2:1)+'\u00d7';
      const sl=(i,v,h)=>{const on=h>.0005;i.disabled=!on;i.value=on?Math.round((v-.5+h)/(2*h)*1000):500;i.style.setProperty('--p',i.value/10+'%');i.nextElementSibling.textContent=on?Math.round(i.value/10):'\u2013'};sl(xs,S.x,g.hx);sl(ys,S.y,g.hy)};
    /* zoom keeping the picture point under (px,py) (offset from the frame centre) where it is */
    const zoomAt=(nz,px,py)=>{const g=fix();if(!g)return;nz=Math.min(4,Math.max(.1,nz));S.x+=px/g.dw*(1/S.z-1/nz);S.y+=py/g.dh*(1/S.z-1/nz);S.z=nz};
    const pan=(dx,dy)=>{const g=fix();if(!g)return;S.x-=dx/(g.dw*S.z);S.y-=dy/(g.dh*S.z)};
    const meta=()=>{nw=kind==='video'?el.videoWidth:el.naturalWidth;nh=kind==='video'?el.videoHeight:el.naturalHeight;if(!nw||!nh)return fin(null);
      const g=fix();
      if(g&&Array.isArray(init)&&!cropOk(init)){const z=init[2],ia=nw/nh;S.z=z;S.x=.5-init[0]/100*g.W/(z*g.dw);S.y=.5-init[1]/100*g.H/(z*g.dh)}
      else if(g&&fit&&!hasInit)S.z=Math.min(1,g.W/g.dw,g.H/g.dh);
      paint()};
    if(kind==='video'){el.onloadedmetadata=meta;el.onloadeddata=pvStill}else el.onload=meta;
    el.onerror=()=>fin({x:.5,y:.5,z:1,ia:1,tx:0,ty:0,p:[0,0,1],def:true});
    const P=new Map(),dbl=e=>{const g=fix();if(!g)return;if(S.z>1.05){S.z=1;S.x=S.y=.5}else zoomAt(2.5,e.clientX-g.r.left-g.W/2,e.clientY-g.r.top-g.H/2);paint()};
    st.onpointerdown=e=>{try{st.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,[e.clientX,e.clientY]);mv=0};
    st.onpointermove=e=>{
      const q=P.get(e.pointerId);if(!q)return;
      if(P.size===1){mv+=Math.abs(e.clientX-q[0])+Math.abs(e.clientY-q[1]);pan(e.clientX-q[0],e.clientY-q[1]);P.set(e.pointerId,[e.clientX,e.clientY])}
      else if(P.size===2){
        const a=[...P.values()];P.set(e.pointerId,[e.clientX,e.clientY]);const b=[...P.values()],g=fix();mv+=9;
        if(g){const d0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1,d1=Math.hypot(b[0][0]-b[1][0],b[0][1]-b[1][1]),m0=[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2],m1=[(b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2];
          zoomAt(S.z*d1/d0,m0[0]-g.r.left-g.W/2,m0[1]-g.r.top-g.H/2);pan(m1[0]-m0[0],m1[1]-m0[1])}
      }else P.set(e.pointerId,[e.clientX,e.clientY]);
      paint();
    };
    st.onpointerup=st.onpointercancel=e=>{
      if(e.type==='pointerup'&&P.size===1&&mv<7){const t=Date.now();if(t-lt<320){lt=0;dbl(e)}else lt=t}
      P.delete(e.pointerId)};
    st.onwheel=e=>{e.preventDefault();const g=fix();if(!g)return;zoomAt(S.z*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),e.clientX-g.r.left-g.W/2,e.clientY-g.r.top-g.H/2);paint()};
    st.onkeydown=e=>{const k=e.key,d=e.shiftKey?40:10;
      if(k==='ArrowLeft')pan(d,0);else if(k==='ArrowRight')pan(-d,0);else if(k==='ArrowUp')pan(0,d);else if(k==='ArrowDown')pan(0,-d);
      else if(k==='+'||k==='=')zoomAt(S.z*1.1,0,0);else if(k==='-'||k==='_')zoomAt(S.z/1.1,0,0);else return;
      e.preventDefault();paint()};
    zs.oninput=()=>{zoomAt(zs.value/100,0,0);paint()};
    xs.oninput=()=>{const g=fix();if(!g)return;S.x=.5-g.hx+xs.value/1000*2*g.hx;paint()};
    ys.oninput=()=>{const g=fix();if(!g)return;S.y=.5-g.hy+ys.value/1000*2*g.hy;paint()};
    const pa=o.querySelector('.cpa');
    if(pa){const mark=()=>pa.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',Math.abs(+c.dataset.r-(+st.style.getPropertyValue('--ar')))<.01));mark();
      pa.onclick=e=>{const c=e.target.closest('.chip');if(!c)return;st.style.setProperty('--ar',c.dataset.r);mark();paint()}}
    o.querySelector('#cpr').onclick=()=>{S.x=S.y=.5;S.z=1;paint()};
    o.querySelector('#cpc').onclick=()=>fin(null);
    o.querySelector('#cpd').onclick=()=>{const g=fix();if(!g)return fin(null);const c=cropGeo(S,g.W,g.H,zm),tx=+(c.tx/g.W*100).toFixed(2),ty=+(c.ty/g.H*100).toFixed(2);
      fin({x:S.x,y:S.y,z:S.z,ia:S.ia,tx,ty,p:[tx,ty,+S.z.toFixed(3)],def:Math.abs(S.x-.5)<.0005&&Math.abs(S.y-.5)<.0005&&Math.abs(S.z-1)<.0005})};
    o.addEventListener('pointerdown',e=>{if(e.target===o)fin(null)});
    addEventListener('resize',paint);
    document.addEventListener('keydown',kd,true);
    document.body.appendChild(o);
    if(kind!=='video')pvSrc(url);
    el.src=url;if(kind==='video')el.play().catch(()=>{});
    paint();o.querySelector('#cpd').focus({preventScroll:true});
  });
}
/* bakes a crop into a new picture of the given shape: the very same maths (cropGeo) the editor and the app use */
const cropBake=(file,ar,maxSide,cr)=>new Promise(res=>{const im=new Image(),u=URL.createObjectURL(file);
  im.onload=()=>{const ow=ar>=1?maxSide:Math.round(maxSide*ar),oh=ar>=1?Math.round(maxSide/ar):maxSide,c=document.createElement('canvas');c.width=ow;c.height=oh;
    const x=c.getContext('2d'),g=cropGeo({x:cr.x,y:cr.y,z:cr.z,ia:im.width/im.height},ow,oh,.1);
    x.fillStyle='#000';x.fillRect(0,0,ow,oh);x.translate(ow/2+g.tx,oh/2+g.ty);x.scale(g.z,g.z);x.drawImage(im,-g.dw/2,-g.dh/2,g.dw,g.dh);
    URL.revokeObjectURL(u);c.toBlob(b=>res(b),'image/jpeg',.9)};
  im.onerror=()=>{URL.revokeObjectURL(u);res(null)};im.src=u});
/* cover import: crop first. The uncropped original comes back as .orig (so the crop can be redone later) and the crop as .c; a GIF or video also returns .media (the still frame is the cover) */
async function makeCoverX(file){
  MEDERR='';const kind=await mediaKind(file);
  if(kind!=='img'&&medTooBig(file,kind))return null;
  const cr=await cropSheet(file,kind,1,null,false,null,'cover');
  if(!cr){MEDERR='cancel';return null}
  let still=file;
  if(kind==='video'){still=await videoFrame(file);if(!still){MEDERR='Could not read that video';return null}}
  const orig=await imgScale(still,1600,.9);
  if(!cr.def){const b=await cropBake(still,1,1024,cr);if(b)still=b}
  const r=await makeCover(still);if(!r)return null;
  if(orig)r.orig=orig;r.c=cropPack(cr);
  if(kind!=='img'){r.media={blob:file,t:kind==='video'?'video':'gif'};if(!cr.def)r.media.p=cr.p}
  return r;
}
/* player background import: nothing is baked, the picture keeps its own shape and the crop (c) is applied for whichever screen it is shown on */
async function makeBgMedia(file){
  MEDERR='';const kind=await mediaKind(file);
  if(kind!=='img'&&medTooBig(file,kind))return null;
  const cr=await cropSheet(file,kind,scrAr(),null,false,[.5625,1,1.7778],'bg');if(!cr){MEDERR='cancel';return null}
  let still=file;
  if(kind==='video'){still=await videoFrame(file);if(!still){MEDERR='Could not read that video';return null}}
  const d=await makeBgImage(still);if(!d)return null;
  return{data:d,media:kind==='img'?null:{blob:file,t:kind==='video'?'video':'gif'},c:cropPack(cr)};
}
async function makeThemeMedia(file){
  MEDERR='';const kind=await mediaKind(file);
  if(kind==='img'){
    const ar=scrAr(),cr=await cropSheet(file,'img',ar,null,true,null,'theme');if(!cr){MEDERR='cancel';return null}
    const b=cr.def?await imgScale(file,1920,.86):await cropBake(file,ar,1920,cr);return b?{blob:b,t:'img',poster:''}:null;
  }
  if(medTooBig(file,kind))return null;
  const cr=await cropSheet(file,kind,scrAr(),null,true,null,'theme');if(!cr){MEDERR='cancel';return null}
  let still=file;
  if(kind==='video'){still=await videoFrame(file);if(!still){MEDERR='Could not read that video';return null}}
  const poster=await imgScale(still,1280,.8,true);if(!poster)return null;
  return {blob:file,t:kind==='video'?'video':'gif',poster,p:cr.def?null:[+cr.tx.toFixed(2),+cr.ty.toFixed(2),+cr.z.toFixed(3)]};
}
/* a pending (not yet saved) draft: {blob,t,url} for the preview */
const mdPrev=r=>r&&r.media?{blob:r.media.blob,t:r.media.t,p:r.media.p,url:URL.createObjectURL(r.media.blob),pend:1}:null;
/* on Save: write a pending draft to storage (or keep the existing reference) */
async function medCommit(d){
  if(d.cm){const r=await medSave(d.cm);try{URL.revokeObjectURL(d.cm.url)}catch(e){}d.cm=null;return r}
  return d.cmedia||null;
}
/* ---- play only what can be seen: few decoders running, less battery ---- */
const MV={io:null,vis:new Map(),flag:false,cap:matchMedia('(pointer:coarse)').matches?3:6};
const mvKeep='#full,#mini,#tbg,#np,#npb';
function mvOk(v){
  if(document.hidden||RM.matches||animM()==='off'||!v.dataset.v)return false;
  if($('#full').classList.contains('open')&&!v.closest('#full'))return false;
  return true;
}
function mvEval(){
  let n=0;
  for(const [v,vis] of MV.vis){
    if(!v.isConnected){MV.vis.delete(v);if(MV.io)MV.io.unobserve(v);continue}
    const keep=!!v.closest(mvKeep),u=v.dataset.v||'',want=vis&&mvOk(v)&&(keep||n<MV.cap);
    if(want){
      if(v.getAttribute('src')!==u)v.setAttribute('src',u);
      v.muted=true;v.loop=true;
      if(v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{})}
      if(!keep)n++;
    }else{
      if(!v.paused)v.pause();
      if((!u||(!vis&&!keep))&&v.hasAttribute('src')){v.removeAttribute('src');v.classList.remove('on');try{v.load()}catch(e){}}   /* back to the poster, frees the decoder */
    }
  }
}
let mvT=0;const mvSoon=()=>{if(!mvT)mvT=requestAnimationFrame(()=>{mvT=0;mvEval()})};
function mvInit(){
  const add=v=>{if(!MV.vis.has(v)){MV.vis.set(v,!MV.io);if(MV.io)MV.io.observe(v)}};
  if('IntersectionObserver' in window)MV.io=new IntersectionObserver(es=>{for(const e of es)MV.vis.set(e.target,e.isIntersecting);mvEval()},{rootMargin:'80px'});
  new MutationObserver(()=>{if(MV.flag){MV.flag=false;document.querySelectorAll('video.mv').forEach(add)}if(MV.vis.size)mvSoon()}).observe(document.body,{childList:true,subtree:true});
  document.querySelectorAll('video.mv').forEach(add);
  document.addEventListener('visibilitychange',mvEval);
  /* belt and braces: even if a browser ignores the loop attribute, a finished cover / background video starts again */
  document.addEventListener('ended',e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&v.classList.contains('mv')&&v.dataset.v){try{v.currentTime=0;const p=v.play();if(p&&p.catch)p.catch(()=>{})}catch(_){}}},true);
  document.addEventListener('playing',e=>{const v=e.target;if(v&&v.tagName==='VIDEO'&&(v.classList.contains('lay')||v.classList.contains('cmv')))v.classList.add('on')},true);
  new MutationObserver(mvEval).observe($('#full'),{attributes:true,attributeFilter:['class']});
  try{RM.addEventListener('change',()=>{tbgApply();mvEval()})}catch(e){}
  mvEval();
}
/* a copy of a cover (used by the cover transition) must not carry a running video */
function mvGhost(el){el.querySelectorAll('video').forEach(v=>{v.removeAttribute('src');v.removeAttribute('data-v');v.classList.remove('mv','on')});return el}
const VATTR='muted loop playsinline preload="none" disablepictureinpicture tabindex="-1" aria-hidden="true"';
/* folder tile cover (opacity is part of the look) */
function fcov(f){
  if(!f.cover)return '';
  const o=f.copac==null?1:f.copac,m=f.cmedia&&animOn(false)?medSrc(f.cmedia):null;
  const ps=m?posStyle(f.cmedia):'';
  if(m&&m.t==='video'){MV.flag=true;return ps?`<img class="fcov" src="${safeImg(f.cover)}" alt="" style="opacity:${o}"><video class="fcov cmv mv" data-v="${m.url}" ${VATTR} style="--o:${o};${ps}"></video>`:`<video class="fcov mv" data-v="${m.url}" poster="${safeImg(f.cover)}" ${VATTR} style="opacity:${o}"></video>`}
  return `<img class="fcov" src="${m?m.url:safeImg(f.cover)}" alt="" style="opacity:${o}${ps?';'+ps:''}">`;
}
/* mini player background: your own image / GIF / video when one is set for this album or song, the cover otherwise */
function miniBg(s){
  const m=$('#mini');if(!m||!s)return;
  let st=null,img=null,med=null;
  if(bgKey===bgKeyOf(s)){st=bgS.st;img=bgImg;med=bgMed}
  else{const b=bgTarget(s).bg;if(b&&typeof b==='object'){st=b.st;img=typeof b.img==='string'&&b.img?b.img:null;med=img&&b.mid?b.mid:null}}
  const use=(st==='img'||st==='mix')&&img,ms=use&&med?medSrc(med):null,cc=songCover(s),cm=!use&&cc.cover&&cc.cmedia&&animOn(true)?medSrc(cc.cmedia):null,
    vid=(ms&&ms.t==='video'&&animOn(true)?ms.url:null)||(cm&&cm.t==='video'?cm.url:null);
  const still=use?((ms&&ms.t==='gif'&&animOn(true))?ms.url:img):(cm&&cm.t==='gif'?cm.url:(cc.cover||''));
  const key=(vid?'v'+vid:'')+'|'+still.length+'|'+still.slice(-40);
  if(m._bk===key)return;m._bk=key;
  m.style.setProperty('--mcv',(still&&!vid)?'url("'+still+'")':'none');
  const vd=m.querySelector('.mbv');
  if(vd){
    m.classList.toggle('hasmv',!!vid);
    if(vid){vd.dataset.v=vid;vd.poster=(use?img:cc.cover)||''}else{delete vd.dataset.v;vd.removeAttribute('poster')}
    mvEval();
  }
}
/* theme background media */
const TBG={on:false,t:'img',dim:55,blur:0,p:null};
try{const j=JSON.parse(LS('tracks-tbg')||'null');if(j&&typeof j==='object'){TBG.on=!!j.on;if(j.t==='img'||j.t==='gif'||j.t==='video')TBG.t=j.t;if(typeof j.dim==='number'&&isFinite(j.dim))TBG.dim=Math.min(90,Math.max(0,j.dim));if(typeof j.blur==='number'&&isFinite(j.blur))TBG.blur=Math.min(30,Math.max(0,j.blur));if(Array.isArray(j.p)&&j.p.length===3&&j.p.every(Number.isFinite))TBG.p=j.p}}catch(e){}
const tbgSave=()=>LS('tracks-tbg',JSON.stringify(TBG));
function tbgApply(){
  const r=document.documentElement,el=$('#tbg');if(!el)return;
  const m=MED.get('theme'),on=TBG.on&&!!m,img=el.querySelector('img'),vd=el.querySelector('video');
  if(!on){
    r.removeAttribute('data-tbg');
    if(img._s){img._s='';img.removeAttribute('src')}
    if(vd._u){vd._u='';delete vd.dataset.v;vd.removeAttribute('poster')}
    mvEval();return;
  }
  r.setAttribute('data-tbg','1');
  el.style.setProperty('--tbd',TBG.dim/100);{const p=m.t!=='img'?TBG.p:null;el.style.setProperty('--tbx',p?p[0]+'%':'0%');el.style.setProperty('--tby',p?p[1]+'%':'0%');el.style.setProperty('--tbz',p?p[2]:1)}el.style.setProperty('--tbb',TBG.blur+'px');el.classList.toggle('tbl',TBG.blur>0);
  const anim=!RM.matches&&animM()!=='off',full=medSrc({id:'theme'}).url,poster=m.poster||'';
  const isrc=m.t==='img'?full:(m.t==='gif'&&anim?full:poster),vurl=m.t==='video'&&anim?full:'';
  if(img._s!==isrc){img._s=isrc;if(isrc)img.src=isrc;else img.removeAttribute('src')}
  if(vd._u!==vurl){vd._u=vurl;if(vurl){vd.dataset.v=vurl;vd.poster=poster}else{delete vd.dataset.v;vd.removeAttribute('poster')}}
  mvEval();
}
/* "Animated media" setting: everywhere / big players and album pages only / off */
function setAnim(v){
  ANIM.m=v;LS('tracks-anim',v);
  try{render()}catch(e){}
  miniSig=null;try{renderMini()}catch(e){}
  if($('#full').classList.contains('open')){fullSig=null;try{renderFull()}catch(e){}}
  applyBg();tbgApply();mvEval();
}
let _aIx=new Map(),_aSrc=null,_aLen=-1;
const _aBuild=()=>{_aIx=new Map();albums.forEach((a,i)=>_aIx.set(a.id,i));_aSrc=albums;_aLen=albums.length};
/* id -> index map, verified on every hit and rebuilt when the albums array changes, so it can never return a stale album */
const albumOf=s=>{const id=s&&s.album;if(!id)return undefined;
  if(_aSrc!==albums||_aLen!==albums.length)_aBuild();
  let i=_aIx.get(id),a=i!=null?albums[i]:undefined;
  if(a&&a.id===id)return a;
  _aBuild();i=_aIx.get(id);return i!=null?albums[i]:undefined};
/* a song's own cover only shows when the song has no album cover to follow, or when "keep my own cover" is on for it */
const ownCov=s=>{const a=albumOf(s);return !!s.cover&&(!!s.keepcov||!(a&&a.cover))};
const songCover=s=>{if(ownCov(s))return {cover:s.cover,name:s.name,cmedia:s.cmedia};const a=albumOf(s);if(s.color&&!(a&&a.cover))return {name:(a&&a.name)||s.name,color:s.color};return a||{name:s.name}};
const featOf=s=>Array.isArray(s.feat)?s.feat.filter(Boolean):[];
const featTxt=s=>{const f=featOf(s);return f.length?'feat. '+f.join(', '):''};
const artLine=s=>[s.artist||(albumOf(s)||{}).artist,featTxt(s)].filter(Boolean).join(' ');
const mArtist=s=>[s.artist,featTxt(s)].filter(Boolean).join(' ')||(albumOf(s)||{}).name||'Tracks';
const sub=s=>[artLine(s),(albumOf(s)||{}).name].filter(Boolean).join(' \u00b7 ');
const byOrd=(a,b)=>(a.ord??1e15)-(b.ord??1e15);
const isMainArt=(s,n)=>sameArt(artOf(s),n);
const hasFeat=(s,n)=>featOf(s).some(f=>sameArt(f,n));
const knownArts=()=>{const m=new Map(),add=x=>{x=(x||'').trim();if(x&&!m.has(x.toLowerCase()))m.set(x.toLowerCase(),x)};songs.forEach(s=>{add(s.artist);featOf(s).forEach(add)});albums.forEach(a=>{add(a.artist);albFeat(a).forEach(add)});return [...m.values()].sort(cmp)};
const albumSongs=id=>songs.filter(s=>s.album===id).sort((a,b)=>(a.pos??a.added)-(b.pos??b.added));
const artOf=s=>(s.artist||(albumOf(s)||{}).artist||'').trim();
const sameArt=(a,b)=>a.toLowerCase()===b.toLowerCase();
/* Record: a free-text group on a song (like an album, but separate). Songs with the same record name (any capitals) belong together. */
const recOf=s=>(s.rec||'').trim();
const sameRec=(a,b)=>a.toLowerCase()===b.toLowerCase();
const knownRecs=()=>{const m=new Map();songs.forEach(s=>{const r=recOf(s);if(r&&!m.has(r.toLowerCase()))m.set(r.toLowerCase(),r)});return [...m.values()].sort(cmp)};
const normRec=v=>{v=(v||'').replace(/\s+/g,' ').trim();if(!v)return '';const k=knownRecs().find(x=>sameRec(x,v));return k||v};
const recLink=(n,link=true)=>link?`<span class="alink" data-act="gotorec" data-rec="${esc(n)}">${esc(n)}</span>`:esc(n);
/* feat = a featuring artist: plain, it does not get the brighter main-artist look (class art) */
const artLink=(n,link=true,feat=false)=>link?`<span class="alink${feat?'':' art'}" data-act="gotoart" data-art="${esc(n)}">${esc(n)}</span>`:(feat?esc(n):`<span class="art">${esc(n)}</span>`);
const subHtml=(s,link=true,ap=false)=>{const al=albumOf(s),ar=artOf(s),ft=featOf(s);const nm=al?(link?`<span class="alink" data-act="gotoalb" data-alb="${al.id}">${esc(al.name)}</span>`:esc(al.name)):'';const who=[ar?artLink(ar,link):'',ft.length?'feat. '+ft.map(x=>artLink(x,link,true)).join(', '):''].filter(Boolean).join(' ');const rc=recOf(s);if(ap)return who;/* playlist page: artist only, no album or record next to it */return [who,nm||(rc?recLink(rc,link):'')].filter(Boolean).join(' \u00b7 ')};
/* full player: song name / artist / album or record, one under the other */
const fullSub=s=>{const al=albumOf(s),ar=artOf(s),ft=featOf(s),rc=recOf(s);const who=[ar?artLink(ar,true):'',ft.length?'feat. '+ft.map(x=>artLink(x,true,true)).join(', '):''].filter(Boolean).join(' ');const l2=al?`<span class="alink" data-act="gotoalb" data-alb="${al.id}">${esc(al.name)}</span>`:(rc?recLink(rc,true):'');return `<span class="fl">${who}</span>`+(l2?`<span class="fl fl2">${l2}</span>`:'')};
const fullKey=s=>s.id+'|'+s.name+'|'+sub(s)+'|'+recOf(s)+'|'+((songCover(s).cover||'').length)+'|'+(s.color||'')+'|'+((songCover(s).cmedia||{}).id||'')+'|'+animM()+(PERF.f.media?'|p':'');
/* readable accent: keeps the album's color but pulls it into a range that shows up on the UI.
   Grey, black, white or very dull art falls back to the traXz logo red, so the accent never vanishes. */
const ACC_DEF=[214,31,44];
function accentSafe(c){
  if(!c||c.length<3||c.some(v=>!isFinite(v)))return ACC_DEF.slice();
  const r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;
  if(d<.16)return ACC_DEF.slice();
  let l=(mx+mn)/2,h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4,s=d/(1-Math.abs(2*l-1));
  h*=60;if(h<0)h+=360;
  s=Math.min(.92,Math.max(.55,s));
  const light=document.documentElement.dataset.mode==='light';
  l=light?Math.min(.5,Math.max(.36,l)):Math.min(.68,Math.max(.5,l));
  /* nudge lightness until the accent reaches 4.5:1 against the UI background (blues and purples need this most) */
  const bgL=light?.92:.004,lum=x=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(x[0])+.7152*f(x[1])+.0722*f(x[2])};
  let o=hsl2rgb(h,s,l),k=0;
  while(k++<16&&(Math.max(lum(o),bgL)+.05)/(Math.min(lum(o),bgL)+.05)<4.5){l+=light?-.02:.02;o=hsl2rgb(h,s,l)}
  return o;
}
function accent(s){return accentSafe(accentRaw(s))}
function accentRaw(s){
  if(s.color)return hexRgb(s.color).split(',').map(Number);
  if(ownCov(s)&&s.ccol)return s.ccol;
  const a=albumOf(s);if(a&&a.cover&&a.ccol&&!ownCov(s))return a.ccol;
  return hsl2rgb(hue((a&&a.name)||s.name),.6,.5);
}
const CVU=new Map();
/* a cover is stored as a data URI (tens of KB of text). Pasting it into every row made the page HTML huge; a blob URL is shared by every row with the same cover */
function lurl(d){
  if(typeof d!=='string'||!d.startsWith('data:'))return d;
  let u=CVU.get(d);if(u)return u;
  if(CVU.size>=600)return d;
  try{const i=d.indexOf(','),h=d.slice(5,i);if(i<0||!/;base64$/.test(h))return d;
    const b=atob(d.slice(i+1)),a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);
    u=URL.createObjectURL(new Blob([a],{type:h.split(';')[0]||'image/jpeg'}));CVU.set(d,u);return u}catch(e){return d}
}
function cover(a,fallback,live){
  if(a&&a.cover){
    const m=a.cmedia&&animOn(live)?medSrc(a.cmedia):null;
    if(m){
      const ps=posStyle(a.cmedia);
      if(m.t==='video'){MV.flag=true;return ps?`<div class="cov cm"><img src="${safeImg(a.cover)}" alt="" decoding="async"><video class="cmv lay mv" data-v="${m.url}" ${VATTR} style="${ps}"></video></div>`:`<div class="cov cm"><video class="cmv mv" data-v="${m.url}" poster="${safeImg(a.cover)}" ${VATTR}></video></div>`}
      return `<div class="cov cm"><img src="${m.url}" alt="" loading="lazy" decoding="async"${ps?` style="${ps}"`:''}></div>`;
    }
    return `<div class="cov"><img src="${lurl(safeImg(a.cover))}" alt="" loading="lazy" decoding="async"></div>`;
  }
  const n=(a&&a.name)||fallback||'?',h=hue(n);
  if(a&&a.color)return `<div class="cov" style="background:linear-gradient(160deg,rgba(255,255,255,.2),rgba(0,0,0,.3)),${a.color}">${esc(n.trim().charAt(0).toUpperCase())}</div>`;
  return `<div class="cov" style="background:linear-gradient(135deg,hsl(${h} 60% 45%),hsl(${(h+50)%360} 65% 30%))">${esc(n.trim().charAt(0).toUpperCase())}</div>`;
}
const hexRgb=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(h||'');return m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)).join(','):'255,90,54'};
const folderTile=(f,P)=>{const k=(P?playlists:albums).filter(a=>a.folderId===f.id).slice(0,4);return `<div class="fold" style="--fa:${hexRgb(f.color)}">${fcov(f)}${k.length?k.map(a=>`<div class="fc">${P?plCover(a):cover(a)}</div>`).join(''):`<div class="fe">${ic('folder',48)}</div>`}</div>`};
const foldCard=f=>{const n=(foldCard.m||(foldCard.m=new Map())).get(f.id)||0;return `<div class="fcard" data-fid="${f.id}"><button class="card" data-act="openf" data-id="${f.id}">${folderTile(f)}<b>${esc(f.name)}</b><span>${n} ${n===1?'item':'items'}</span></button><button class="fm" data-act="foldermenu" data-id="${f.id}" aria-label="Folder options">${ic('dots',22)}</button></div>`};
/* screen-reader announcements: one persistent live region (a node that is created and filled in the same moment is often not read) */
let _sayT=0;
function say(m,urgent){const e=document.getElementById(urgent?'livea':'live');if(!e)return;clearTimeout(_sayT);e.textContent='';_sayT=setTimeout(()=>{e.textContent=String(m)},60)}
function toast(m,urgent){
  document.querySelectorAll('.toast').forEach(x=>x.remove());say(m,urgent);
  const t=document.createElement('div');t.className='toast';t.setAttribute('aria-hidden','true');t.textContent=m;t.style.bottom=(($('#app').classList.contains('hm')?($('#app').classList.contains('mh')?84:232):40)+(document.documentElement.dataset.dock==='bottom'?66:0))+'px';document.body.appendChild(t);
  toastDrop(t);
  setTimeout(()=>toastLift(t),2000);
}


/* ===== END 05-media.js ===== */


/* ===== BEGIN 06-ui.js ===== */
/* sheets */
/* gives every popup the settings structure: sticky header with a large title and close button, then a padded body where menu items sit in one card */
function ovLook(sh){
  const h=sh.firstElementChild;
  if(!h)return;
  const own=h.classList.contains('sth');/* a dialog that brings its own header row (title + its own button, e.g. Back) */
  if(h.tagName!=='H3'&&!own)return;
  const hd=document.createElement('div');hd.className='sthd';
  if(own){sh.insertBefore(hd,h);hd.appendChild(h)}
  else{
    const row=document.createElement('div');row.className='sth';
    sh.insertBefore(hd,h);hd.appendChild(row);row.appendChild(h);
    const x=document.createElement('button');x.type='button';x.className='ovx';x.setAttribute('aria-label','Close');x.innerHTML=ic('close',16);
    x.onclick=()=>$('#ov').click();
    row.appendChild(x);
  }
  const body=document.createElement('div');body.className='ovb';
  while(hd.nextSibling)body.appendChild(hd.nextSibling);
  sh.appendChild(body);
  let run=null;
  /* menu groups: a heading, a divider (gap) or a row of icon buttons all live inside one soft card per group */
  const newRun=n=>{run=document.createElement('div');run.className='scd mnu';body.insertBefore(run,n)};
  [...body.children].forEach(n=>{
    const c=n.classList;
    if(c.contains('mh')){newRun(n);run.appendChild(n)}
    else if(c.contains('it')||c.contains('ir')){if(!run||(c.contains('gap')&&run.children.length))newRun(n);run.appendChild(n)}
    else run=null;
  });
}
let ovFrom=null;
/* sheets announce themselves as dialogs, take focus, and give it back to what opened them */
function ovA11y(sh,was){
  if(!was)ovFrom=document.activeElement;
  sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.tabIndex=-1;
  const h=sh.querySelector('h3');if(h){h.id='ovt';sh.setAttribute('aria-labelledby','ovt')}else sh.setAttribute('aria-label','Dialog');
  try{sh.focus({preventScroll:true})}catch(_){}
}
document.addEventListener('keydown',e=>{
  const ov=document.getElementById('ov');if(!ov||!ov.classList.contains('open'))return;
  if(document.querySelector('#crop,#cmk'))return;
  const sh=ov.firstElementChild;if(!sh)return;
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();ov.dispatchEvent(new MouseEvent('click',{bubbles:true}));return}
  if(e.key!=='Tab')return;
  const f=[...sh.querySelectorAll('button,input,select,textarea,a[href],[tabindex]')].filter(x=>!x.disabled&&x.tabIndex>=0&&x.getClientRects().length),a=document.activeElement;
  if(!f.length){e.preventDefault();return}
  if(!sh.contains(a)||a===sh){e.preventDefault();(e.shiftKey?f[f.length-1]:f[0]).focus();return}
  if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}
  else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}
},true);
function openOv(html,kind){
  const ov=$('#ov'),was=ov.classList.contains('open');
  ov.classList.remove('ctx');ov.oncontextmenu=null;
  ov.innerHTML=`<div class="sheet">${html}</div>`;ov.classList.add('open');
  const sh=ov.firstElementChild;if(html.indexOf('<h3>Song details</h3>')>-1)sh.classList.add('sdet');
  if(!kind)kind=dlgLike(html)?'dlg':'big';/* 'big' = Spring pop, 'dlg' = Dialog pop, 'ctx' = Menu from anchor (the caller animates it) */
  ov.dataset.k=kind;
  ovLook(sh);ovA11y(sh,was);
  if(kind==='ctx')return;
  if(!was)mo(ov,[{opacity:0},{opacity:1}],{duration:300,easing:'linear'});
  popIn(sh,kind,ov,was);
}
function closeOv(){
  const ov=$('#ov');if(!ov.classList.contains('open'))return;
  const ctx=ov.classList.contains('ctx'),kind=ov.dataset.k||'big',bottom=getComputedStyle(ov).alignItems==='flex-end';
  const g=ctx||PERF.f.ui||RM.matches?null:ov.cloneNode(true);if(g){g.className='ovg';g.removeAttribute('id');g.removeAttribute('style');g.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'))}
  ov.classList.remove('open','ctx');ov.innerHTML='';ov.oncontextmenu=null;
  {const f=ovFrom;ovFrom=null;if(f&&f.isConnected&&f.focus)try{f.focus({preventScroll:true})}catch(_){}}
  if(!g)return;
  document.body.appendChild(g);
  popOut(g,kind,bottom);
  setTimeout(()=>g.remove(),280);
}
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')closeOv()});
function autoIc(it,t){const l=it.label||'';
  if(/^Unpin/i.test(l))return 'unpin';if(/^Pin /i.test(l))return 'pin';
  if(/^New album/i.test(l))return 'album';if(/^New playlist/i.test(l))return 'plist';if(/^New folder/i.test(l))return 'folderplus';
  if(/^Import folder as album/i.test(l))return 'impalb';if(/^Import folder as playlist/i.test(l))return 'imppl';if(/^Import Spotify/i.test(l))return 'spotify';if(/^Add files/i.test(l))return 'filep';if(/^Import folder$/i.test(l))return 'impfld';
  if(/^Delete/i.test(l))return 'trash';if(/^Customize/i.test(l))return 'palette';if(/^Edit/i.test(l))return 'pencil';
  if(/cover/i.test(l))return 'image';if(/^No folder/i.test(l))return 'minus';if(/^New /i.test(l))return 'plus';
  if(/folder/i.test(l)||/^Move to folder/i.test(t))return 'folder';if(/^Add songs/i.test(l))return 'addpl';
  if(/^Sort/i.test(t))return 'filter';return 'folder'}
function choose(title,items){return new Promise(res=>{
  items.forEach(it=>{if(!it.ic&&!it.noic&&!(it.cov||it.plus||it.pl))it.ic=autoIc(it,title)});
  openOv(`<h3>${esc(title)}</h3>`+(()=>{let o='',k=null;items.forEach((it,i)=>{const rw=it.row||null;if(k&&rw!==k){o+='</div>';k=null}
    if(it.head)o+=`<div class="mh ${it.gap?'gap':''}">${esc(it.head)}</div>`;
    if(rw&&rw!==k){o+=`<div class="ir ${it.gap?'gap':''}">`;k=rw}
    if(rw){o+=`<button class="it ib ${it.iconOnly?'io':'hi'} ${it.danger?'dg':''}" data-i="${i}"${it.iconOnly?` title="${esc(it.label)}" aria-label="${esc(it.label)}"`:''}>${ic(it.ic,20)}${it.iconOnly?'':`<span class="lb">${esc(it.label)}</span>`}</button>`;return}
    const hc=it.cov||it.plus||it.pl;o+=`<button class="it ${hc?'hc':''} ${it.ic?'hi':''} ${it.gap&&!it.head?'gap':''} ${it.danger?'dg':''} ${it.sel?'sel':''}" data-i="${i}"${it.sel?' aria-current="true"':''}>${it.ic?ic(it.ic,20):''}${it.cov?`<span class="mc">${cover(it.cov)}</span>`:it.pl?`<span class="mc">${plCover(it.pl)}</span>`:it.plus?`<span class="mc"><div class="cov" style="background:var(--surf2);color:var(--mute)">+</div></span>`:''}${hc||it.ic?`<span class="lb">${esc(it.label)}</span>`:esc(it.label)}</button>`});if(k)o+='</div>';return o})(),ctxAt?'ctx':undefined);
  if(ctxAt){const at=ctxAt;ctxAt=null;const ov=$('#ov'),sh=ov.firstElementChild;ov.classList.add('ctx');sh.getAnimations().forEach(x=>x.cancel());
    const w=sh.offsetWidth,h=sh.offsetHeight,m=8;
    sh.style.left=Math.max(m,Math.min(at.x,innerWidth-w-m))+'px';sh.style.top=Math.max(m,Math.min(at.y,innerHeight-h-m))+'px';
    menuIn(sh,at.x-parseFloat(sh.style.left),at.y-parseFloat(sh.style.top),'.it')}
  $('#ov .sheet').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;closeOv();res(items[b.dataset.i].value)};
  $('#ov').onclick=e=>{if(e.target.id==='ov'){closeOv();res(null)}};
  $('#ov').oncontextmenu=e=>{if($('#ov').classList.contains('ctx')){e.preventDefault();closeOv();res(null)}};
})}
function ask(title,val,ok){return new Promise(res=>{
  openOv(`<h3>${esc(title)}</h3><input type="text" id="qi" maxlength="80"><div class="bt"><button class="pill" id="qc">Cancel</button><button class="pill acc" id="qo">${ok||'Save'}</button></div>`);
  const i=$('#qi');i.value=val||'';setTimeout(()=>{i.focus();i.select()},60);
  const done=v=>{closeOv();res(v)};
  $('#qc').onclick=()=>done(null);$('#qo').onclick=()=>done(i.value.trim()||null);
  i.onkeydown=e=>{if(e.key==='Enter')done(i.value.trim()||null)};
  $('#ov').onclick=e=>{if(e.target.id==='ov')done(null)};
})}

/* rendering */
function rowHtml(s,i,withCover){
  return `<div class="row${withCover?' hc':''} ${cur===s.id?'on':''}" data-act="${selMode?'selrow':'play'}" data-id="${s.id}"><div class="n">${selMode?`<span class="ck ${selSet.has(s.id)?'on':''}">${selSet.has(s.id)?ic('check',14):''}</span>`:i+1}</div>${withCover?`<div class="th">${cover(songCover(s),s.name)}</div>`:''}<div class="t"><b>${esc(s.name)}</b><span>${view.album&&!withCover?fmtDate(s.added):((view.tab==='playlists'&&!!view.pl)?subHtml(s,!(selMode),true):subHtml(s,!(selMode),true))}</span></div><span class="d">${likeBadgeHtml(s)}${lyBadgeHtml(s.id)}<span class="tm">${fmt(effDur(s))}</span></span><button class="k" data-act="menu" data-id="${s.id}" aria-label="More options">${ic('dots',22)}</button></div>`;
}
function songsList(){
  const q=fold(view.q.trim());
  const l=q?songs.filter(s=>fold(s.name+' '+(s.artist||'')+' '+featOf(s).join(' ')+' '+((albumOf(s)||{}).name||'')+' '+recOf(s)+' '+artOf(s)).includes(q)):songs.slice();
  const S=SORTS[sortKey][1],A=view.artist;
  if(view.rec)return l.filter(s=>sameRec(recOf(s),view.rec)).sort(S);
  if(A)return l.filter(s=>isMainArt(s,A)).sort(S).concat(l.filter(s=>!isMainArt(s,A)&&hasFeat(s,A)).sort(S));
  return l.sort(S);
}
/* Artist profile picture (from Spotify) at the top of an artist page.
   Needs Spotify (same connection as the playlist import). Pictures are looked up once and kept on this device in their own small
   database (tracks-artimg), read into memory at start, so they show at once and offline. A miss is retried after a week. */
const ARTIMG={m:{},ready:false,db:null,busy:new Map,fail:new Map,hero:null,pop:null,pre:0,max:600};
ARTIMG.on=LS('tracks-artpic')==='1';
function artDbOpen(){return new Promise(res=>{try{const r=indexedDB.open('tracks-artimg',1);r.onupgradeneeded=()=>{r.result.createObjectStore('a',{keyPath:'k'})};r.onsuccess=()=>res(r.result);r.onerror=r.onblocked=()=>res(null)}catch(e){res(null)}})}
const artDbDo=(mode,f)=>new Promise(res=>{if(!ARTIMG.db)return res(null);try{const t=ARTIMG.db.transaction('a',mode),r=f(t.objectStore('a'));t.oncomplete=()=>res(r&&r.result);t.onerror=t.onabort=()=>res(null)}catch(e){res(null)}});
async function artImgInit(){
  ARTIMG.db=await artDbOpen();
  for(const e of (await artDbDo('readonly',s=>s.getAll()))||[])if(e&&e.k)ARTIMG.m[e.k]={u:e.u||'',t:e.t||0};
  /* the first version kept the pictures in localStorage: move them over once */
  try{const o=JSON.parse(LS('tracks-artimg')||'null');if(o&&typeof o==='object'){for(const k in o){if(!ARTIMG.m[k]&&o[k]){const e={u:o[k].u||'',t:o[k].t||0};ARTIMG.m[k]=e;artDbDo('readwrite',s=>s.put({k,u:e.u,t:e.t}))}}LS('tracks-artimg',null)}}catch(e){}
  ARTIMG.ready=true;
  try{if(view.artist&&view.tab==='songs')render()}catch(e){}
}
function artImgPut(key,u){
  const m=ARTIMG.m,t=Date.now();m[key]={u,t};artDbDo('readwrite',s=>s.put({k:key,u,t}));
  const ks=Object.keys(m);if(ks.length>ARTIMG.max)ks.sort((x,y)=>(m[x].t||0)-(m[y].t||0)).slice(0,ks.length-ARTIMG.max).forEach(k=>{delete m[k];artDbDo('readwrite',s=>s.delete(k))});
}
function artImgClear(){ARTIMG.m={};artDbDo('readwrite',s=>s.clear())}
const artImgCount=()=>Object.keys(ARTIMG.m).filter(k=>ARTIMG.m[k].u).length;
/* what is already known: a picture, '' for a recent miss, or null when it has to be looked up */
function artImgPeek(name){const e=ARTIMG.m[nkey(name)];return e&&(e.u||Date.now()-(e.t||0)<6048e5)?e.u||'':null}
async function artImgGet(name){
  const key=nkey(name);if(!key)return null;
  const known=artImgPeek(name);if(known!==null)return known||null;
  if(!spConnected()||navigator.onLine===false)return null;
  if(Date.now()-(ARTIMG.fail.get(key)||0)<6e4)return null;/* a failed lookup is not repeated on every redraw */
  if(ARTIMG.busy.has(key))return ARTIMG.busy.get(key);
  const job=(async()=>{
    let j;try{j=await spGet('/search?type=artist&limit=10&q='+encodeURIComponent(name))}catch(e){ARTIMG.fail.set(key,Date.now());return null}/* network or sign-in problem: do not remember it */
    const hits=((j&&j.artists&&j.artists.items)||[]).filter(a=>a&&nkey(a.name)===key&&a.images&&a.images.length).sort((a,b)=>(b.popularity||0)-(a.popularity||0));
    let u='';
    if(hits[0]){
      const im=hits[0].images.slice().sort((a,b)=>(a.width||0)-(b.width||0)),pick=im.find(x=>(x.width||0)>=300)||im[im.length-1];
      try{const r=await fetch(pick.url);if(r.ok)u=await imgScale(await r.blob(),320,.85,true)||''}catch(e){ARTIMG.fail.set(key,Date.now());return null}
    }
    artImgPut(key,u);
    return u||null;
  })().finally(()=>ARTIMG.busy.delete(key));
  ARTIMG.busy.set(key,job);return job;
}
/* Setting (Settings > Library > Artist pictures): off by default. When it is off, or when no picture exists for the artist,
   the artist page looks as it always did (the name in the top bar). Nothing is ever drawn as a stand-in. */
function artHeroHtml(h){
  return `<div class="ahero" role="group" aria-label="${esc(h.name)}"><span class="ahp"><img src="${safeImg(h.u)}" alt=""></span><div class="aht"><span class="ahe">Artist</span><h2>${esc(h.name)}</h2><p>${h.sub}</p></div></div>`;
}
/* the picture pops in, then the texts follow one by one */
function artHeroAnim(el){
  if(!el)return;
  const p=el.querySelector('.ahp'),t=el.querySelector('.aht');
  an(p,[{opacity:0,transform:'scale(.55)'},{opacity:1,transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.9,.3,1.3)',fill:'backwards'});
  if(t)[...t.children].forEach((c,i)=>an(c,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:520,delay:160+80*i,easing:EASE_OUT,fill:'backwards'}));
}
/* called by renderSongs for an artist page: remembers what the hero shows (or null) and starts the lookup when it is needed */
function artHeroPrep(name,sub,haveRows){
  ARTIMG.hero=null;
  if(!ARTIMG.on||!ARTIMG.ready||!spConnected())return false;
  const u=artImgPeek(name);
  if(u===null){
    artImgGet(name).then(r=>{if(r&&view.tab==='songs'&&view.artist===name){ARTIMG.pop=name;render()}});
    return false;
  }
  if(!u||!haveRows)return false;
  ARTIMG.hero={name,u,sub};return true;
}
/* Settings > Library > Artist pictures > Load all: look up every artist (and featured artist) that has not been checked yet.
   Opening it again while it runs stops it. */
async function artPreload(){
  if(ARTIMG.pre){ARTIMG.pre=0;return}
  if(!spConnected())return toast('Connect Spotify first');
  if(navigator.onLine===false)return toast('You are offline');
  if(!ARTIMG.ready)return toast('One moment, then try again');
  const seen=new Set(),names=[];
  for(const s of songs)for(const n of [artOf(s)].concat(featOf(s))){const k=nkey(n);if(!k||seen.has(k))continue;seen.add(k);if(artImgPeek(n)===null)names.push(n)}
  if(!names.length)return toast('Every artist has been checked already');
  ARTIMG.pre=1;let ok=0,none=0,bad=0;
  toast('Loading pictures for '+names.length+(names.length===1?' artist':' artists')+'… (open this again to stop)');
  for(let i=0;i<names.length&&ARTIMG.pre;i++){
    if(i&&i%10===0)toast('Loaded '+i+' of '+names.length+'…');
    ARTIMG.fail.delete(nkey(names[i]));
    const u=await artImgGet(names[i]);
    if(u){ok++;bad=0}else if(artImgPeek(names[i])!==null){none++;bad=0}else if(++bad>=3){ARTIMG.pre=0;return toast('Could not reach Spotify')}
    await new Promise(r=>setTimeout(r,250));
  }
  const stopped=!ARTIMG.pre;ARTIMG.pre=0;
  toast((stopped?'Stopped. ':'')+ok+(ok===1?' picture':' pictures')+' saved'+(none?' \u00b7 '+none+' not found':''));
}
artImgInit();
const artSpVal=()=>spConnected()?'Connected':'Not connected';
async function artSpMenu(){
  if(!spConnected())return spConnect();
  const c=await choose('Spotify',[{label:'Disconnect Spotify',value:'d',ic:'close',danger:true}]);
  if(c==='d'){spDisconnect();toast('Spotify disconnected');try{if(view.artist)render()}catch(e){}}
}
const fbar=(back,title,subt,extra,cls)=>`<div class="abar fbr${extra?' fx':''}${cls?' '+cls:''}"><button class="back" data-act="back" aria-label="Back to ${back}">${ic('arrow',24)}</button><div class="ft"><h2>${esc(title)}</h2><span>${subt}</span></div><div class="abtns">${extra}</div></div>`;
const FSZ_LAB={s:'Small',m:'Medium',l:'Large',c:'Custom'};
const fszBtns=()=>'';/* PC: the cover size button is no longer shown */
const FC={mn:64,mx:420,v:Math.min(420,Math.max(64,+LS('tracks-fcw')||160))};
const gridOpen=()=>`<div class="grid ${({s:'g3',l:'g1',c:'gc'}[fsz]||'')}${gMode?' gsm':''}"${fsz==='c'?` style="--gcw:${FC.v}px"`:''}>`;
function fcApply(){const g=document.querySelector('#main .grid');if(!g)return;g.classList.remove('g3','g1');g.classList.add('gc');g.style.setProperty('--gcw',FC.v+'px')}
function fcSheet(){
  openOv(`<h3>Custom size</h3><div class="fcs"><div class="bgs"><div class="fop"><span>Size</span><input type="range" class="rng" id="fcr" min="${FC.mn}" max="${FC.mx}" step="1" aria-label="Cover size"><b></b></div></div><div class="bt"><button type="button" class="pill" id="fcrs">Reset</button><button type="button" class="pill acc" id="fcok">Done</button></div></div>`);
  const r=$('#fcr'),ov=$('#ov'),val=r.parentNode.querySelector('b'),H=document.documentElement;
  let tgt=FC.v,raf=0;
  const clamp=v=>Math.min(FC.mx,Math.max(FC.mn,Math.round(v)));
  const save=()=>{LS('tracks-fsize','c');LS('tracks-fcw',String(tgt))};
  /* everything visual happens once per animation frame: one CSS variable on the grid, a few on the preview, no HTML rebuilt while sliding */
  const frame=()=>{
    raf=0;FC.v=tgt;fsz='c';fcApply();
    if(+r.value!==FC.v)r.value=FC.v;
    r.style.setProperty('--p',((FC.v-FC.mn)/(FC.mx-FC.mn)*100)+'%');val.textContent=FC.v+'px';
  };
  const flush=()=>{if(raf)cancelAnimationFrame(raf);frame()};
  const set=v=>{tgt=clamp(v);if(!raf)raf=requestAnimationFrame(frame)};
  const off=()=>{H.classList.remove('fcdrag');save()};
  r.addEventListener('pointerdown',()=>{H.classList.add('fcdrag');addEventListener('pointerup',off,{once:true});addEventListener('pointercancel',off,{once:true})});
  r.addEventListener('input',()=>set(+r.value));
  r.addEventListener('change',save);
  $('#fcrs').onclick=()=>{tgt=160;flush();save()};
  const end=e=>{if(e.target.id==='ov'||e.target.closest('#fcok')){ov.removeEventListener('click',end);if(raf){cancelAnimationFrame(raf);frame()}off();setTimeout(()=>{if(e.target.closest&&e.target.closest('#fcok'))closeOv();render()},0)}};
  ov.addEventListener('click',end);
  frame();
}
let _rsTok=0,_rsPend=null,sqT=0;
/* finish a chunked song list right now (drag-select needs every row in the page) */
function flushRows(){if(_rsPend){const f=_rsPend;_rsPend=null;f()}}
function renderSongs(m){
  const l=songsList(),A=view.artist,nf=A?l.filter(s=>!isMainArt(s,A)).length:0,keep=m.scrollTop;
  const mk=(s,i)=>(A&&nf&&i===0&&isMainArt(s,A)?'<div class="qs">Songs</div>':'')+(A&&nf&&!isMainArt(s,A)&&(i===0||isMainArt(l[i-1],A))?'<div class="qs">Featured on</div>':'')+rowHtml(s,i,true);
  if(view.rec)$('#fb').innerHTML=fbar('Songs',view.rec,`${l.length} ${l.length===1?'song':'songs'}`,'');
  if(view.artist){const sub=`${l.length} ${l.length===1?'song':'songs'}${nf?' \u00b7 '+nf+' featured':''}`,hero=artHeroPrep(view.artist,sub,l.length>0);$('#fb').innerHTML=fbar('Songs',view.artist,sub,'',hero?'nt':'')}
  if(!l.length){m.innerHTML=`<div class="empty">${view.artist||view.rec?'No songs found.':songs.length?'No matches.':'No songs yet.<br>Click the + button to import mp3, wav, flac, m4a and more from your phone.'}</div>`;return}
  const N=l.length,first=Math.max(120,Math.ceil((keep+innerHeight)/56)+30);
  if(N<=first+60){m.innerHTML=l.map(mk).join('');return}
  /* big library: paint enough rows to cover the scroll position, then add the rest a few at a time so the page stays responsive */
  let i=first,tm=0;const tok=_rsTok;
  m.innerHTML=l.slice(0,i).map(mk).join('');
  const done=()=>{clearTimeout(tm);if(tok!==_rsTok)return;if(i<N){m.insertAdjacentHTML('beforeend',l.slice(i).map((s,k)=>mk(s,i+k)).join(''));i=N}_rsPend=null};
  const step=()=>{if(tok!==_rsTok)return;const j=Math.min(N,i+160);m.insertAdjacentHTML('beforeend',l.slice(i,j).map((s,k)=>mk(s,i+k)).join(''));i=j;if(i<N)tm=setTimeout(step,12);else _rsPend=null};
  _rsPend=done;tm=setTimeout(step,0);
}
const szBar=(n)=>`<div class="abar fbr szr">${fszBtns()}${gBtn(n)}${n>1?`<button class="ab" data-act="reorder" aria-label="Reorder" title="Reorder">${ic('reorder',21)}</button>`:''}</div>`;
var fsz='m';try{fsz=localStorage.getItem('tracks-fsize')||'m'}catch(e){}
function renderAlbums(m){
  const inF=view.folder?folders.find(f=>f.id===view.folder):null;
  const list=albums.filter(a=>(a.folderId||null)===(inF?inF.id:null)).sort(byOrd);
  foldCard.m=new Map();for(const x of albums)if(x.folderId)foldCard.m.set(x.folderId,(foldCard.m.get(x.folderId)||0)+1);
  const cnt=new Map();for(const x of songs)if(x.album)cnt.set(x.album,(cnt.get(x.album)||0)+1);
  let h='';
  if(!inF)$('#fb').innerHTML=szBar(list.length);
  if(inF)$('#fb').innerHTML=fbar('Albums',inF.name,`${list.length} ${list.length===1?'album':'albums'}`,fszBtns()+`<span class="ftl">`+gBtn(list.length)+`<button class="ab" data-act="fmore" aria-haspopup="dialog" aria-label="More folder options" title="More">${ic('dots',22)}</button></span>`);
  h+=gridOpen()+(inF?'':folders.map(foldCard).join(''))+
    list.map(a=>{const n=cnt.get(a.id)||0;return `<div class="acard${gMode&&gSet.has(a.id)?' gon':''}" data-gid="${a.id}">${gMode?`<span class="gck">${gSet.has(a.id)?ic('check',15):''}</span>`:''}<button class="card" data-act="open" data-id="${a.id}">${cover(a)}<b>${esc(a.name)}</b><span>${(a.artist||albFeat(a).length)?esc((a.artist||'')+(albFeat(a).length?(a.artist?' ':'')+'feat. '+albFeat(a).join(', '):''))+' \u00b7 ':''}${n} ${n===1?'song':'songs'}</span></button><button class="alm" data-act="almenu" data-id="${a.id}" aria-label="Album options">${ic('dots',20)}</button></div>`}).join('')+'</div>';
  if(!list.length&&(inF||!folders.length))h+=`<div class="empty">${inF?'This folder is empty.<br>Click + to create an album here.':'No albums yet.<br>Click + to create an album or a folder.'}</div>`;
  m.innerHTML=h;
}
function renderAlbum(m){
  const a=albums.find(x=>x.id===view.album),list=albumSongs(a.id);
  const arts=[...new Set(list.map(s=>(s.artist||'').trim()).filter(Boolean))];
  const artTxt=arts.length>2?arts.slice(0,2).join(' & ')+' & more':arts.join(' & ');
  const tot=list.reduce((n,s)=>n+effDur(s),0);
  const afl=albFeat(a),artHtml=(a.artist?artLink(a.artist):arts.slice(0,2).map(x=>artLink(x)).join(' &amp; ')+(arts.length>2?' &amp; more':''))+(afl.length?' feat. '+afl.map(x=>artLink(x,true,true)).join(', '):'');
  const meta=[a.artist||artTxt,list.length+(list.length===1?' track':' tracks'),tot?Math.max(1,Math.round(tot/60))+' min':''].filter(Boolean).join(' \u00b7 ');
  $('#fb').innerHTML=`<div class="abar"><button class="back" data-act="back" aria-label="Back">${ic('arrow',26)}</button><div class="abtns"><button class="ab" data-act="addsongs" data-id="${a.id}" aria-label="Add songs" title="Add songs">${ic('addpl',22)}</button><button class="ab" data-act="albqueue" data-id="${a.id}" aria-label="Add album to queue" title="Add album to queue">${ic('qm',21)}</button><button class="ab${selMode?' acc':''}" data-act="select" aria-label="Select songs" title="Select songs">${ic('sel',21)}</button><button class="ab" data-act="albmenu" data-id="${a.id}" aria-label="More options" title="More">${ic('dots',22)}</button></div></div>`;
  m.innerHTML=`<div class="acv">${cover(a,undefined,true)}</div>
  <div class="at"><h2>${esc(a.name)}</h2><button class="ib sh" data-act="playshuf" data-id="${a.id}" aria-label="Shuffle play">${ic('shuffle',22)}</button><button class="pbig" data-act="playall" data-id="${a.id}" aria-label="Play">${ic('play',26)}</button></div>
  <p class="am">${[artHtml,list.length+(list.length===1?' track':' tracks'),tot?Math.max(1,Math.round(tot/60))+' min':''].filter(Boolean).join(' \u00b7 ')}</p>`+
    '<div class="rl">'+(list.length?list.map((s,i)=>rowHtml(s,i,false)).join(''):'<div class="empty">This album is empty.<br>Use the add songs button to pick from your library.</div>')+'</div>';
}
function render(){
  _rsTok++;_rsPend=null;
  const m=$('#main'),keep=m.scrollTop;
  if(view.album&&!albums.find(a=>a.id===view.album))view.album=null;
  if(view.folder&&!folders.find(f=>f.id===view.folder))view.folder=null;
  if(view.artist&&!songs.some(x=>isMainArt(x,view.artist)||hasFeat(x,view.artist)))view.artist=null;
  if(view.rec&&!songs.some(x=>sameRec(recOf(x),view.rec)))view.rec=null;
  if(view.pl&&!plGet(view.pl))view.pl=null;
  if(view.pf&&!pfolders.find(f=>f.id===view.pf))view.pf=null;
  const PT=view.tab==='playlists',depth=PT?(view.pl?2:view.pf?1:0):(view.album?2:(view.folder||view.artist||view.rec)?1:0),key=view.tab+':'+(PT?(view.pl||view.pf||''):(view.album||view.folder||view.artist||view.rec||'')),navd=key!==lastKey;
  let dir=depth>lastDepth?1:depth<lastDepth?-1:0;if(view.tab!==lastTab)dir=TABS.indexOf(view.tab)>TABS.indexOf(lastTab)?1:-1;else if(dir===0)dir=view.tab==='songs'?1:-1;
  if(navd&&selMode){selMode=false;selSet.clear()}if(gMode&&(navd||!gOk()))gOff();$('#app').classList.toggle('gmode',gMode);$('#t1').classList.toggle('on',view.tab==='albums');$('#t2').classList.toggle('on',view.tab==='songs');$('#t3').classList.toggle('on',PT);
  $('#tb').classList.toggle('show',view.tab==='songs');
  $('#app').classList.toggle('selmode',selMode&&canSel());{const rm=$('#selrm');if(rm)rm.style.display=(view.tab==='albums'&&view.album)||(view.tab==='playlists'&&view.pl)?'':'none'}$('#selbtn').classList.toggle('on',selMode);
  $('#app').classList.toggle('inalb',!!(view.album&&view.tab==='albums'));
  {const pb=$('#plus'),off=!!((view.tab==='albums'&&view.album)||(PT&&view.pl));pb.style.visibility='visible';pb.classList.toggle('off',off);pb.setAttribute('aria-disabled',off?'true':'false')}
  $('#plus').setAttribute('aria-label',view.tab==='songs'?'Import songs':'Create');
  const fl=$('#fl');if(fl)fl.textContent=SORTS[sortKey][0];{const ft=$('#flt');if(ft){ft.setAttribute('aria-label','Sort songs: '+SORTS[sortKey][0]);ft.title='Sort: '+SORTS[sortKey][0];ft.classList.toggle('chg',sortKey!=='added')}}
  if(navd)RV_SEEN.clear();/* another page: its rows are revealed fresh */
  $('#fb').innerHTML='';
  if(view.tab==='songs')renderSongs(m);else if(PT)renderPlaylists(m);else if(view.album)renderAlbum(m);else renderAlbums(m);
  m.scrollTop=navd?0:keep;
  if(navd)enterAnim(m,lastKey===null?0:dir);
  lastKey=key;lastDepth=depth;lastTab=view.tab;
  renderMini();
}
function syncCtl(){
  document.querySelectorAll('[data-act=shuffle]').forEach(b=>{b.classList.toggle('on',shuffle);if(!b.firstChild)b.innerHTML=ic('shuffle',22)});
  paintVol();
  document.querySelectorAll('[data-act=repeat]').forEach(b=>{b.classList.toggle('on',!!repeat);const k=repeat===2?'repeat1':'repeat';if(b.dataset.k!==k){b.dataset.k=k;b.innerHTML=ic(k,22)}});
}
function renderMini(){
  const s=songById(cur),mini=$('#mini'),was=mini.style.display==='flex';
  mini.style.display=s?'flex':'none';$('#app').classList.toggle('hm',!!s);
  if(!s)return;
  if(!was)an(mini,[{transform:'translateY(130%)',opacity:0},{transform:'none',opacity:1}],{duration:460,easing:EASE_OUT});
  mini.style.setProperty('--ac',accent(s).join(','));
  miniBg(s);{const lc=accent(s).join(',');$('#logo').style.setProperty('--lac',lc);document.documentElement.style.setProperty('--lac',lc);document.documentElement.style.setProperty('--ac',lc)}
  const sig=fullKey(s);
  if(sig!==miniSig){
    miniSig=sig;setSession(s);$('#mc').innerHTML=cover(songCover(s),s.name,true);$('#mt').textContent=s.name;$('#ms').innerHTML=subHtml(s)||'No album';
    {const k0=$('#msk');k0.value=0;k0.style.setProperty('--p','0%');$('#mct').textContent='0:00';$('#mdt').textContent=fmt(effDur(s))}
    if(miniFor!==s.id){miniFor=s.id;an($('#mc'),[{opacity:0,transform:'scale(.82)'},{opacity:1,transform:'none'}],{duration:340,easing:EASE_OUT});an($('#mini .t'),[{opacity:0,transform:'translateX(10px)'},{opacity:1,transform:'none'}],{duration:340,easing:EASE_OUT})}
  }
  const k=au.paused?'play':'pause',mp=$('#mp');
  if(mp.dataset.k!==k){mp.dataset.k=k;mp.innerHTML=ic(k,24);pop(mp.firstChild)}
  syncCtl();
  npRender(s);
  if($('#full').classList.contains('open'))syncFull();
  if(qOpen)renderQueue();
}
function updateBg(s){
  if(bgKey!==bgKeyOf(s))loadBg(s);
  const [r,g,b]=bgS.col?hexRgb(bgS.col).split(',').map(Number):accent(s),[h,sat]=rgb2hsl(r,g,b),c=[[r,g,b],hsl2rgb(h+38,sat,.46),hsl2rgb(h-32,sat*.9,.36)];
  ['.b1','.b2','.b3'].forEach((q,i)=>{$('#fbg '+q).style.backgroundColor='rgb('+c[i].join(',')+')'});
  {const f=$('#fbg').style;f.setProperty('--c0',c[0].join(','));f.setProperty('--c1',c[1].join(','));f.setProperty('--c2',c[2].join(','));f.setProperty('--c3',hsl2rgb(h,Math.min(sat,.8),.24).join(','))}
  {const bi=$('#fbg .bimg'),c=songCover(s),cv=c.cover||'',gm=c.cmedia&&cv&&animOn(true)?medSrc(c.cmedia):null,u=gm&&gm.t==='gif'?gm.url:cv;if(bi._cv!==u){bi._cv=u;bi.style.backgroundImage=u?'url("'+u+'")':'none';bi.classList.toggle('on',!!u)}$('#fbg').classList.toggle('hascov',!!cv)}
  applyBg();
}
function renderFull(){
  const s=songById(cur);if(!s)return closeFull();
  const p=vD()?vT()/vD():0;
  const oc=$('#fc .cov'),ghost=(oc&&fullFor!==null&&fullFor!==s.id)?mvGhost(oc.cloneNode(true)):null;
  $('#fc').innerHTML=`<div class="ftop"><button class="ib" data-act="closefull" aria-label="Close player">${ic('down',30)}</button><div class="tbm"><button class="ib tbmb" data-act="tbmenu" aria-haspopup="menu" aria-expanded="false" aria-label="Player options" title="Player options">${ic('tune',22)}</button><div class="tbmp" role="menu" aria-hidden="true"><button class="tbmi" role="menuitem" data-act="bgopts">${ic('image',24)}<span>Background</span></button><button class="tbmi" role="menuitem" data-act="tropts">${ic('trans',24)}<span>Transition</span></button><button class="tbmi" role="menuitem" data-act="lyedit">${ic('mic',24)}<span>Sync lyrics</span></button></div></div><button class="ib nmb fnm" data-act="norm" aria-pressed="false" aria-label="Normalize volume" title="Normalize volume">${ic('norm',22)}</button><button class="ib fedit" data-act="editfull" aria-label="Edit song details" title="Edit song details">${ic('edit',22)}</button><button class="ib flyb${lyOn?' on':''}" data-act="lyrics" aria-pressed="${lyOn}" aria-label="Lyrics" title="Lyrics (L)">${ic('mic',22)}</button></div><div class="fcv${lyOn?' ly':''}">${cover(songCover(s),s.name,true)}<div class="lyp" aria-hidden="${lyOn?'false':'true'}"><div class="lys" id="lys"></div><button type="button" class="lysync" data-act="lysync" tabindex="-1" aria-hidden="true" aria-label="Sync lyrics with the song" title="Sync with the song">${ic('lysync',20)}</button></div></div><div class="fti"><h2>${esc(s.name)}</h2><p>${fullSub(s)}</p></div>
  <div class="fsk"><i class="skg" style="--p:${p*100}%"></i><input type="range" class="rng seek" id="sk" min="0" max="1000" value="${Math.round(p*1000)}" style="--p:${p*100}%" aria-label="Seek"><div class="tm"><span id="ct">${fmt(vT())}</span><span id="dt2">${fmt(vD()||effDur(s))}</span></div></div>
  <div class="ctl"><button class="ib tg" data-act="shuffle" aria-label="Shuffle"></button><button class="ib" data-act="prev" aria-label="Previous">${ic('prev',28)}</button><button class="ib big" id="fp" data-k="${au.paused?'play':'pause'}" data-act="toggle" aria-label="Play or pause">${ic(au.paused?'play':'pause',34)}</button><button class="ib" data-act="next" aria-label="Next">${ic('next',28)}</button><button class="ib tg" data-act="repeat" aria-label="Repeat"></button></div>
  <div class="fbot"><div class="fg">${likeBtn(s)}${oneBtn()}<button class="ib" data-act="minialbum" aria-label="Add to album">${ic('album',22)}</button><button class="ib" data-act="miniplaylist" aria-label="Add to playlist">${ic('plist',22)}</button></div><div class="fvol"><button class="ib mt" data-act="mute" data-vi data-s="20" aria-label="Mute or unmute">${ic('vol',20)}</button><input type="range" class="rng" id="fvol" min="0" max="100" value="${Math.round(uvol*100)}" style="--p:${Math.round(uvol*100)}%;--f:#fff;--t:rgba(255,255,255,.28)" aria-label="Volume"></div><div class="fr"><button class="ib" data-act="qopen" aria-label="Queue">${ic('qm',24)}</button><button class="ib pcx" data-act="editfull" aria-label="Edit song details" title="Edit song details">${ic('edit',22)}</button></div></div>`;
  ppDecorate();
  const sk=$('#sk');
  sk.oninput=()=>{if(vD())vSeek(sk.value/1000*vD());sk.style.setProperty('--p',(sk.value/10)+'%');sk.previousElementSibling.style.setProperty('--p',(sk.value/10)+'%');$('#ct').textContent=fmt(vT())};
  sk.onpointerdown=()=>{seeking=true};
  $('#fvol').oninput=e=>setVol(e.target.value/100);nmPaint();
  const changed=fullFor!==null&&fullFor!==s.id,fresh=fullFor!==s.id;fullFor=s.id;fullSig=fullKey(s);
  syncCtl();updateBg(s);lyInit(s,fresh);
  if(changed)coverChange(ghost,trDir);
  if(!ppT)ppArm();
}
function syncFull(){
  const s=songById(cur);if(!s)return;
  if(fullSig!==fullKey(s))return renderFull();
  updateBg(s);
  const p=$('#fp');if(p){const k=au.paused?'play':'pause';if(p.dataset.k!==k){p.dataset.k=k;p.innerHTML=ic(k,34);pop(p.firstChild)}}
}
/* ===== PC player v2: the phone player's look (round buttons, "Now Playing", cover card that grows into a close-up that fades into the
   background, title row with the queue button) on a wide stage. Wide windows: cover stage on the left, the controls on the right; with
   lyrics the lyrics take the left side and the cover moves above the controls. Narrow windows: one column like the phone.
   Buttons keep their data-act, so every handler still applies. The cover is absolutely placed and its box is transitioned in CSS. ===== */
const PP_IDLE=6000,PP_WIDE=640;let ppRaf=0;
let ppImm=false,ppHold=false,ppT=0,ppRO=null,ppMvT=0;
function ppMoving(){const f=$('#full');f.classList.add('ppmv');clearTimeout(ppMvT);ppMvT=setTimeout(()=>f.classList.remove('ppmv'),820)}
function ppReset(){clearTimeout(ppT);ppT=0;ppImm=false;ppHold=false;$('#full').classList.remove('imm')}
function ppPlace(){
  const f=$('#full'),fc=$('#fc'),h=fc&&fc.querySelector(':scope>.fcv'),n=fc&&fc.querySelector(':scope>.ppn');
  if(!h||!n||!f.classList.contains('open'))return;
  const W=h.clientWidth,H=h.clientHeight;if(!W||!H)return;
  const first=!fc.style.getPropertyValue('--cs'),ly=h.classList.contains('ly'),v=(k,x)=>fc.style.setProperty(k,Math.round(x)+'px');
  if(first)f.classList.add('ppnt');/* the first placement does not animate */
  if(innerWidth>=PP_WIDE){
    /* one column: cover on top, title, seek bar and buttons under it, all as wide as the cover. With lyrics the column moves left and the lyrics fill the right. */
    const a=n.firstElementChild,z=n.lastElementChild,ph=a&&z?z.offsetTop+z.offsetHeight-a.offsetTop:0,gap=20,sp=56,
          c0=Math.max(200,Math.min(420,W,H-ph-gap-8)),c=ly?Math.min(c0,Math.max(280,W-sp-240)):c0,lw=Math.max(200,Math.min(560,W-c-sp)),x1=Math.max(0,(W-c-sp-lw)/2),x=ly?x1:(W-c)/2,y=Math.max(0,(H-c-gap-ph)/2);
    v('--cs',c);v('--cx',x);v('--cy',y);v('--pw',c);v('--px',x);v('--py',y+c+gap);v('--lx2',x1+c+sp);v('--lw2',lw);
  }else{
    const lim=Math.min(W,H-8),c=Math.max(96,Math.min(lim*.8,500));
    v('--cs',c);v('--cx',(W-c)/2);v('--cy',(H-c)/2);v('--ls',64);v('--lx',0);v('--lyy',0);v('--lw',W);
  }
  if(first){void fc.offsetHeight;requestAnimationFrame(()=>f.classList.remove('ppnt'))}
}
function ppArm(){clearTimeout(ppT);ppT=0}/* kept for its callers: there is no close-up any more */
function ppSet(){}
/* called by lyToggle: the close-up gives way to the lyrics and comes back after them */
function ppLy(on){ppMoving();ppPlace()}
function ppDecorate(){
  const f=$('#full'),fc=$('#fc');f.classList.add('pp');
  const q=x=>fc.querySelector(x),top=q('.ftop'),bot=q('.fbot'),ttl=q('.fti'),h=q('.fcv'),sk=q(':scope>.fsk'),ctl=q(':scope>.ctl'),
        el=(c,html)=>{const d=document.createElement('div');d.className=c;if(html)d.innerHTML=html;return d};
  const mid=el('mpnow'),L=el('mpl'),R=el('mpr'),qb=q('.fbot [data-act=qopen]'),tx=el('mptx'),fg=q('.fbot .fg'),vol=q('.fbot .fvol'),n=el('ppn');
  mid.textContent='Now Playing';
  L.append(q('.ftop .fnm'),q('.ftop .fedit'));R.append(q('.ftop .tbm'),q('.ftop .flyb'));
  top.append(mid,fg);
  tx.append(...ttl.childNodes);ttl.append(tx,qb);
  bot.replaceChildren(L,vol,R);
  const hd=el('lyhd');hd.append(tx.cloneNode(true),qb.cloneNode(true));h.append(hd);
  n.append(ttl,sk,ctl,bot);fc.append(n);
    ppPlace();
  if(window.ResizeObserver){if(ppRO)ppRO.disconnect();ppRO=new ResizeObserver(()=>{cancelAnimationFrame(ppRaf);ppRaf=requestAnimationFrame(ppPlace)});ppRO.observe(h);ppRO.observe(n);[...n.children].forEach(x=>ppRO.observe(x))/* the cover is sized from the height of the title, seek bar and buttons, so measure again whenever one of them changes */}
}
function ppCoverTap(){if(lyOn)lyToggle(false)}
$('#fc').addEventListener('click',e=>{if(e.target.closest('.fcv>.cov'))ppCoverTap()});
addEventListener('resize',()=>{if($('#full').classList.contains('open'))ppPlace()});
function openFull(){
  const f=$('#full');f.getAnimations().forEach(x=>x.cancel());
  f.classList.remove('closing');f.classList.add('open');fullSig=null;fullFor=null;renderFull();
  an(f,[{transform:'translateY(100%)'},{transform:'none'}],{duration:430,easing:EASE_OUT});
  [...$('#fc').children].forEach((c,i)=>{
    const kf=[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],o={duration:420,delay:130+i*40,easing:EASE_OUT,fill:'backwards'};
    /* PC: the Back button is placed against the player, not against its row. A row that is mid-animation carries a transform, which makes the row the button's anchor,
       so the button used to show up in the middle of the screen, late, and then jump to the corner. The button now stays put (it appears with the sliding player) and only the other buttons of the row animate. */
    const bk=c.classList.contains('ftop')?c.querySelector(':scope>[data-act=closefull]'):null;
    if(bk&&getComputedStyle(bk).position==='absolute')[...c.children].forEach(k=>{if(k!==bk)an(k,kf,o)});
    else an(c,kf,o);
  });
}
function closeFull(){
  const f=$('#full');if(!f.classList.contains('open'))return;
  ppReset();
  f.classList.add('closing');   /* lets the logo start gliding back at once */
  const a=an(f,[{transform:'none'},{transform:'translateY(100%)'}],{duration:320,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
  if(a)a.onfinish=()=>{f.classList.remove('open','closing');a.cancel()};else f.classList.remove('open','closing');
}


/* ===== END 06-ui.js ===== */


/* ===== BEGIN 07-lyrics.js ===== */
/* ===== Lyrics =====
   Sources, best first: ID3 SYLT (synced) -> LRC text inside USLT -> .lrc file next to the song or added by hand -> plain USLT (shown unsynced).
   Results live in their own IndexedDB store ("lyrics"), so scanning never rewrites a song's audio blob. */
const LYR_V=1;/* bump to make every song get rescanned */
const LY_LEAD=.2;/* seconds: light a line a hair early so it feels on the beat */
const LYM=new Map(),lyTmp=new Map(),lyBusy=new Map();
/*LYPURE*/
/* "[mm:ss.xx] text" -> [[ms,text],...]; handles several stamps per line, [offset:], and <mm:ss.xx> word stamps */
function parseLrc(txt){
  const out=[],tag=/^\s*\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/;let off=0;
  for(const raw of String(txt||'').replace(/^\uFEFF/,'').split(/\r\n|\r|\n/)){
    let rest=raw,m;const ts=[];
    while((m=tag.exec(rest))){ts.push((Number(m[1])*60+Number(m[2]))*1000+(m[3]?Math.round(parseFloat('0.'+m[3])*1000):0));rest=rest.slice(m[0].length)}
    if(!ts.length){const o=/^\s*\[offset:\s*([+-]?\d+)\s*\]/i.exec(raw);if(o)off=Number(o[1]);continue}
    const text=rest.replace(/<\d{1,3}:\d{1,2}(?:[.:]\d{1,3})?>/g,'').replace(/\s+/g,' ').trim();
    ts.forEach(t=>out.push([t,text]));
  }
  out.sort((a,b)=>a[0]-b[0]);
  if(off)out.forEach(x=>{x[0]=Math.max(0,x[0]-off)});
  return out;
}
const lyPlain=t=>String(t||'').replace(/^\uFEFF/,'').split(/\r\n|\r|\n/).map(x=>x.replace(/\s+$/,''));
/* -> {s:true,l:[[ms,text]...]} synced | {s:false,l:[text...]} plain | 0 none */
function lyMake(sylt,uslt){
  if(sylt&&sylt.length>=2)return {s:true,l:sylt};
  if(uslt){
    if(/^\s*\[\d{1,3}:\d{1,2}/m.test(uslt)){const l=parseLrc(uslt);if(l.filter(x=>x[1]).length>=2)return {s:true,l}}
    const l=lyPlain(uslt);while(l.length&&!l[0].trim())l.shift();while(l.length&&!l[l.length-1].trim())l.pop();
    if(l.length)return {s:false,l};
  }
  return 0;
}
function _unsync(u){const o=[];for(let i=0;i<u.length;i++){o.push(u[i]);if(u[i]===255&&u[i+1]===0)i++}return Uint8Array.from(o)}
/* frame flags: v2.3 0x80 compressed / 0x40 encrypted (skipped); v2.4 0x08 / 0x04 (skipped), 0x01 length indicator, 0x02 unsynchronised */
function _lyBody(b,ver,fl,tf){
  if(ver===3&&(fl&0xC0))return null;
  if(ver===4){if(fl&0x0C)return null;if(fl&1)b=b.subarray(4);if((fl&2)||(tf&0x80))b=_unsync(b)}
  return b;
}
function _lyDec(x,enc){try{return new TextDecoder(enc===0?'iso-8859-1':enc===3?'utf-8':enc===1&&x[0]===254&&x[1]===255?'utf-16be':enc===1?'utf-16le':'utf-16be').decode(x).replace(/^\uFEFF/,'')}catch(_){return ''}}
/* string ended by the encoding's terminator -> [text, position after it] */
function _lyStr(b,p,enc){
  const w=(enc===1||enc===2)?2:1;let e=p;
  if(w===1){while(e<b.length&&b[e])e++}else{while(e+1<b.length&&(b[e]||b[e+1]))e+=2}
  return [_lyDec(b.subarray(p,Math.min(e,b.length)),enc),Math.min(e+w,b.length)];
}
/* SYLT entries can be whole lines or single words with "\n" marking line breaks: fold both into lines */
function _lyLines(E){
  if(!E.length)return [];
  let L=[];
  if(!E.some(e=>/[\r\n]/.test(e.text)))L=E.map(e=>[e.ms,e.text]);
  else{
    let c=null;
    for(const e of E)e.text.split(/\r\n|\r|\n/).forEach((part,i)=>{
      if(i>0&&c){L.push(c);c=null}
      if(part){if(!c)c=[e.ms,''];c[1]+=part}
    });
    if(c)L.push(c);
  }
  L=L.map(x=>[x[0],x[1].replace(/\s+/g,' ').trim()]);
  L.sort((a,b)=>a[0]-b[0]);
  return L;
}
function _lyFrame(id,b,r){
  if(!b||b.length<6)return;
  const enc=b[0];
  if(id==='USLT'||id==='ULT'){
    const d=_lyStr(b,4,enc),t=_lyDec(b.subarray(d[1]),enc).replace(/\0+$/,'');
    if(t.trim()&&(!r.uslt||t.length>r.uslt.length))r.uslt=t;
    return;
  }
  const tf=b[4],ct=b[5];/* timestamp format (1 = MPEG frames, 2 = ms), content type (0 other, 1 lyrics) */
  if(ct>1)return;
  let p=_lyStr(b,6,enc)[1];const E=[];
  while(p<b.length){
    const s=_lyStr(b,p,enc);p=s[1];
    if(p+4>b.length)break;
    let ms=_be32(b,p);p+=4;
    if(tf===1)ms=Math.round(ms*1152/44.1);/* MPEG frames, assuming 44.1 kHz */
    E.push({ms,text:s[0]});
  }
  const L=_lyLines(E);
  if(L.length>(r.sylt?r.sylt.length:0))r.sylt=L;
}
/*ENDLYPURE*/
/* read lyrics out of an mp3's ID3 tag (only the tag bytes are read, never the audio) */
async function lyRead(blob){
  const h=new Uint8Array(await blob.slice(0,10).arrayBuffer());
  if(h[0]!==73||h[1]!==68||h[2]!==51)return 0;
  const t=id3(await blob.slice(0,((h[6]<<21)|(h[7]<<14)|(h[8]<<7)|h[9])+10).arrayBuffer());
  return t.lyr||0;
}
/* ---- library: which songs have lyrics ---- */
async function lyDbLoad(){
  try{
    const all=(await tx('lyrics','readonly',s=>s.getAll()))||[],ids=new Set(songs.map(s=>s.id));
    for(const r of all){if(ids.has(r.id))LYM.set(r.id,r);else tx('lyrics','readwrite',s=>s.delete(r.id))}
  }catch(e){}
}
function lySet(id,r,old,manual){
  if(old&&old.m&&!manual)return old;
  const rec={id,v:LYR_V,s:r?r.s:null,l:r?r.l:null};if(manual){rec.m=1;rec.mod=Date.now()}
  LYM.set(id,rec);tx('lyrics','readwrite',st=>st.put(rec));lyBadge(id);npLyRefresh(id);if(manual)cloudDirty();
  return rec;
}
function lyEnsure(s){
  const c=LYM.get(s.id);
  if(c&&c.v===LYR_V)return Promise.resolve(c);
  if(!s.blob)return Promise.resolve(c||null);
  if(lyBusy.has(s.id))return lyBusy.get(s.id);
  const p=(async()=>{
    let r;try{r=await lyRead(s.blob)}catch(e){return c||null}
    return lySet(s.id,r,c);
  })().finally(()=>lyBusy.delete(s.id));
  lyBusy.set(s.id,p);return p;
}
const lyBadgeHtml=id=>{const r=LYM.get(id);return r&&r.s?`<i class="lyb" title="Synced lyrics">${ic('mic',13)}</i>`:''};
function lyBadge(id){document.querySelectorAll(`.row[data-id="${id}"] .d`).forEach(d=>{if(!d.querySelector('.lyb'))d.insertAdjacentHTML('afterbegin',lyBadgeHtml(id))})}
let lyScanning=false;
async function lyScanAll(manual){
  if(lyScanning)return;lyScanning=true;
  try{
    const todo=songs.filter(s=>s.blob&&!(LYM.get(s.id)&&LYM.get(s.id).v===LYR_V));
    if(manual)toast(todo.length?'Scanning '+todo.length+' songs for lyrics\u2026':'Every song has already been scanned');
    let i=0;
    for(const s of todo){
      await lyEnsure(s);i++;
      if(manual&&todo.length>40&&i%40===0)toast('Scanned '+i+' of '+todo.length+'\u2026');
      await new Promise(r=>setTimeout(r,manual?0:60));
    }
    if(manual&&todo.length){const n=[...LYM.values()].filter(r=>r.s&&songs.some(s=>s.id===r.id)).length;toast(n?'Synced lyrics found in '+n+(n===1?' song':' songs'):'No synced lyrics found')}
  }finally{lyScanning=false}
}
function lyBoot(){let tries=0;const go=()=>{if(!songs.length&&tries++<6)return setTimeout(go,3000);lyScanAll(false)};setTimeout(go,4000)}
/* ===== LRCLIB: free online synced lyrics (https://lrclib.net) =====
   Used only for songs that have no lyrics yet (or only unsynced ones), and only while you look at lyrics. It sends that song's title, artist, album and length to lrclib.net.
   Found lyrics are stored locally like scanned ones. A miss is remembered for a week so the same song is not asked again and again. Switch: Settings > Library > Lyrics. */
const LRL={on:LS('tracks-lrclib')!=='0'},LRL_RETRY=7*864e5,lrBusy=new Map();
const lrTitle=n=>String(n||'').replace(/^\s*\d{1,3}\s*[-._)]\s*(?=\D)/,'').replace(/\s*[(\[][^)\]]*\b(lyrics?|lyric video|official|audio|video|hd|hq|remaster(ed)?)\b[^)\]]*[)\]]\s*/gi,' ').replace(/\s+/g,' ').trim();
async function lrGet(u){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);
  try{const r=await fetch(u,{signal:c.signal});if(r.status===404)return null;if(!r.ok)throw new Error('http '+r.status);return await r.json()}
  finally{clearTimeout(t)}
}
/* -> {s,l} (same shape as lyMake) | null when LRCLIB has nothing; throws when LRCLIB cannot be reached */
async function lrFind(s){
  const title=lrTitle(s.name),artist=artOf(s),al=albumOf(s),album=al?al.name:'',dur=Math.round(s.dur||0);
  if(!title||(!artist&&!dur))return null;/* a bare title is too vague to trust a match */
  const B='https://lrclib.net/api/',q=o=>Object.entries(o).filter(e=>e[1]).map(e=>e[0]+'='+encodeURIComponent(e[1])).join('&');
  const artOk=x=>{if(!artist)return true;const a=nkey(artist),b=nkey(x.artistName);return !!b&&(a.includes(b)||b.includes(a))};
  const pick=arr=>{
    let best=null;
    for(const x of Array.isArray(arr)?arr:[arr]){
      if(!x||x.instrumental||!artOk(x))continue;
      const sy=!!(x.syncedLyrics&&x.syncedLyrics.trim()),pl=!!(x.plainLyrics&&x.plainLyrics.trim());
      if(!sy&&!pl)continue;
      const dd=dur&&x.duration?Math.abs(x.duration-dur):0;
      if(dur&&x.duration&&dd>4)continue;/* different recording or edit: its timings would not line up */
      const sc=(sy?0:100)+dd;
      if(!best||sc<best.sc)best={x,sc};
    }
    return best&&best.x;
  };
  let x=null;
  if(artist&&album&&dur)x=pick(await lrGet(B+'get?'+q({track_name:title,artist_name:artist,album_name:album,duration:dur})));
  if(!x)x=pick(await lrGet(B+'search?'+q({track_name:title,artist_name:artist})));
  if(!x)return null;
  return lyMake(null,x.syncedLyrics)||lyMake(null,x.plainLyrics)||null;
}
/* does this song's lyrics record call for an online look? 1 = no lyrics at all, 2 = only unsynced lyrics, 0 = no */
function lyNeed(rec){
  if(rec&&rec.m)return 0;/* added by hand: never overridden */
  if(rec&&rec.o&&Date.now()-rec.o<LRL_RETRY)return 0;
  if(!rec||!rec.l||!rec.l.length)return 1;
  return rec.s?0:2;
}
const lyWant=(s,rec)=>LRL.on&&navigator.onLine!==false?lyNeed(rec):0;
/* -> {rec,ok} found and stored | {rec,miss} nothing better | {rec,err} LRCLIB unreachable (nothing is remembered, so it is tried again later) */
function lyOnline(s,force){
  if(lrBusy.has(s.id))return lrBusy.get(s.id);
  const p=(async()=>{
    const old=LYM.get(s.id);let hit;
    try{hit=await lrFind(s)}catch(e){return {rec:old||null,err:1}}
    const stamp=Date.now();
    if(hit&&(!old||!old.l||!old.l.length||(hit.s&&!old.s))){
      const rec={id:s.id,v:LYR_V,s:hit.s,l:hit.l,o:stamp,src:'lrclib'};
      if(force){rec.m=1;rec.mod=stamp}/* asked for by hand: keep it like a manual add */
      LYM.set(s.id,rec);tx('lyrics','readwrite',st=>st.put(rec));lyBadge(s.id);npLyRefresh(s.id);
      if(force)cloudDirty();
      if(s.id===lyFor)lyPaint(rec);
      return {rec,ok:1};
    }
    const rec={...(old||{id:s.id,v:LYR_V,s:null,l:null}),o:stamp};
    LYM.set(s.id,rec);tx('lyrics','readwrite',st=>st.put(rec));
    return {rec,miss:1};
  })().finally(()=>lrBusy.delete(s.id));
  lrBusy.set(s.id,p);return p;
}
const lyResolve=s=>lyEnsure(s).then(r=>lyWant(s,r)===1?lyOnline(s).then(o=>(o&&o.rec)||r):r);
async function lyFind(id){
  const s=songById(id);if(!s)return;
  if(navigator.onLine===false)return toast('You are offline');
  toast('Searching LRCLIB\u2026');
  await lyEnsure(s);
  const o=await lyOnline(s,true);
  if(o.err)return toast('Could not reach LRCLIB');
  toast(o.ok?(o.rec.s?'Synced lyrics found':'Lyrics found (not time-synced)'):'LRCLIB has nothing better for this song');
}
let lrBulk=false;
async function lyFindAll(){
  if(lrBulk)return;
  if(navigator.onLine===false)return toast('You are offline');
  const todo=songs.filter(s=>lyNeed(LYM.get(s.id)));
  if(!todo.length)return toast('Every song already has synced lyrics or was checked recently');
  lrBulk=true;let n=0,i=0,fail=0;
  toast('Searching LRCLIB for '+todo.length+(todo.length===1?' song':' songs')+'\u2026');
  try{
    for(const s of todo){
      i++;
      const r=await lyEnsure(s);if(!lyNeed(r))continue;/* the file itself had lyrics */
      const o=await lyOnline(s);
      if(o.err){if(++fail>=3)return toast('Could not reach LRCLIB')}else{fail=0;if(o.ok)n++}
      if(i%25===0)toast('Checked '+i+' of '+todo.length+'\u2026');
      await new Promise(r=>setTimeout(r,350));/* be gentle with a free service */
    }
    toast(n?'Lyrics found for '+n+(n===1?' song':' songs'):'No new lyrics found');
  }finally{lrBulk=false}
}

/* ===== Genius + cover finder helpers: Genius has no free API, so "Search in Genius" simply opens genius.com's own search page in a new tab with "Artist Song". ===== */
function geniusUrl(name,artist){
  const pm=songMeta(name||'',{}),ar=(artist||pm.artist||'').trim(),ti=(pm.title||name||'').replace(FEAT_RE,'').trim();
  return 'https://genius.com/search?q='+encodeURIComponent((ar+' '+ti).trim())
}
function geniusOpen(name,artist){try{window.open(geniusUrl(name,artist),'_blank','noopener,noreferrer')}catch(_){toast('Could not open genius.com')}}
/* cover suggestions from the free iTunes Search service (title + artist are sent): songs that match first, then albums by the same artist */
const FCC=new Map();
async function fcSearch(name,artist){
  const pm=songMeta(name||'',{}),ar=(artist||pm.artist||'').trim(),ti=(pm.title||name||'').replace(FEAT_RE,'').trim();
  if(!ti&&!ar)return {c:[]};
  const key=ar+'|'+ti,hit=FCC.get(key);if(hit)return hit;
  const big=u=>u.replace(/\d+x\d+(bb|cc)?(?=\.\w+$)/,'600x600bb'),sm=u=>u.replace(/\d+x\d+(bb|cc)?(?=\.\w+$)/,'200x200bb');
  const out=[],seen=new Set();
  const add=(u,label)=>{if(!u)return;const k=big(u);if(seen.has(k))return;seen.add(k);out.push({u:k,t:sm(u),l:label})};
  let err=0;
  try{const r=await omSearch({name:ti,artist:ar});if(r.err)err=1;else r.c.forEach(x=>add(x.cover,x.name+' \u00b7 '+x.artist+(x.album?' \u00b7 '+x.album:'')))}catch(_){err=1}
  if(out.length<4){
    const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),12000);
    try{
      const r=await fetch('https://itunes.apple.com/search?media=music&entity=album&limit=10&term='+encodeURIComponent((ar+' '+ti).trim()),{signal:ctl.signal});
      if(r.ok){
        const js=await r.json(),ak=nkey(ar),tk=tkey(ti);
        for(const x of (js.results||[])){
          if(!x.artworkUrl100)continue;
          const xa=nkey(x.artistName||''),okA=ak&&(xa===ak||xa.includes(ak)||ak.includes(xa)),okT=tk.length>=3&&tkey(x.collectionName||'').includes(tk);
          if(okA||(!ak&&okT))add(x.artworkUrl100,(x.collectionName||'Album')+' \u00b7 '+(x.artistName||''));
          if(out.length>=8)break;
        }
        err=0;
      }else if(!out.length)err=1;
    }catch(_){if(!out.length)err=1}finally{clearTimeout(tm)}
  }
  const res={c:out.slice(0,8),err};if(!err||out.length)FCC.set(key,res);return res;
}
/* ---- big player ---- */
let lyT=[],lyI=-1,lyRaf=0,lyUser=0,lyFor=null,lyFree=false;
/* lyFree: the person scrolled the lyrics away, so they stay where they are until the sync button (or a tap on a line, or a new song) brings them back */
function lyFreeSet(v){
  lyFree=!!v&&lyT.length>0;
  const p=document.querySelector('#fc .lyp');if(!p)return;p.classList.toggle('free',lyFree);
  const b=p.querySelector('.lysync');if(b){b.tabIndex=lyFree?0:-1;b.setAttribute('aria-hidden',lyFree?'false':'true')}
}
function lyResume(){lyFreeSet(false);lyUser=0;lySync(true)}
lyOn=LS('tracks-lyrics')==='1';
/* lyAuto: a new song was just shown while lyrics mode was on; if that song turns out to have no lyrics, lyrics mode switches itself off */
let lyAuto=false;
function lyInit(s,fresh){
  lyFor=s.id;lyT=[];lyI=-1;lyAuto=!!fresh&&lyOn;
  const rec=LYM.get(s.id),ok=!!(rec&&rec.v===LYR_V),need=ok?lyWant(s,rec):0;
  if(ok&&need!==1)lyPaint(rec);
  else{lyPaint(null,true);lyResolve(s).then(r=>{if(lyFor===s.id)lyPaint(r||0,false,true)})}
  if(ok&&need===2)lyOnline(s);/* has unsynced lyrics: quietly look for a synced version */
  lyKick();
}
function lyPaint(rec,loading,late){
  const sc=$('#lys');if(!sc)return;
  lyT=[];lyI=-1;lyFreeSet(false);
  const has=!!(rec&&rec.l&&rec.l.length),b=$('#fc .flyb');if(b&&!loading)b.classList.toggle('has',has);
  if(loading){sc.className='lys';sc.innerHTML='';return}
  if(!has&&lyAuto&&lyOn){lyAuto=false;lyToggle(false,!late)}/* answer known right away = instant, answer found after scanning = animated */
  lyAuto=false;
  if(!has){
    sc.className='lys none';
    sc.innerHTML='<div class="lyx"><b>No lyrics for this song</b><span>Import an MP3 with synced lyrics (SYLT), keep an .lrc file next to it, or add one now.</span><div class="lyxm"><button type="button" data-act="lyfind">Find on LRCLIB</button><button type="button" data-act="lyedit">Create synced lyrics</button></div><div class="lyxs"><button type="button" data-act="lygenius">Search in Genius</button><i></i><button type="button" data-act="lyload">Add .lrc file</button></div></div>';
    return;
  }
  if(rec.s){
    sc.className='lys sync';lyT=rec.l.map(x=>x[0]);
    sc.innerHTML=rec.l.map((x,i)=>`<p class="ll${x[1]?'':' gap'}" data-act="lyseek" data-i="${i}">${x[1]?esc(x[1]):'\u266A'}</p>`).join('')+'<div class="lyed"><button type="button" class="lsopen" data-act="lyedit">Edit timing</button></div>';
  }else{
    sc.className='lys plain';
    sc.innerHTML='<div class="lynw"><p class="lyn">Not time-synced</p><button type="button" class="lyswap" data-act="lyfind">Find synced online</button><button type="button" class="lyswap" data-act="lyedit">Sync these lyrics</button><button type="button" class="lyswap" data-act="lyload">Swap in .lrc file</button></div>'+rec.l.map(t=>`<p class="ll">${t.trim()?esc(t):'&nbsp;'}</p>`).join('');
  }
  sc.scrollTop=0;lySync(true);
}
/* highlight the line that is being sung and keep it near the top third; a manual scroll pauses the follow for a few seconds */
function lySync(force){
  if(!lyOn||!lyT.length)return;
  const sc=$('#lys'),f=$('#full');if(!sc||!f||!f.classList.contains('open'))return;
  const t=(vT()+LY_LEAD)*1000;
  let lo=0,hi=lyT.length-1,i=-1;
  while(lo<=hi){const m=(lo+hi)>>1;if(lyT[m]<=t){i=m;lo=m+1}else hi=m-1}
  if(i===lyI&&!force)return;
  const prev=lyI,L=sc.children;lyI=i;
  for(let k=0;k<L.length;k++){const on=k===i;if(L[k].classList.contains('on')!==on)L[k].classList.toggle('on',on)}lyFocus(L,i,prev);
  if(!force&&(lyFree||Date.now()-lyUser<3500))return;
  const e=i>=0?L[i]:null,top=e?e.offsetTop-sc.clientHeight*.38+e.offsetHeight/2:0;
  sc.scrollTo({top:Math.max(0,top),behavior:(RM.matches||(force&&prev<0)||Math.abs(i-prev)>6)?'auto':'smooth'});
}
function lyTick(){lyRaf=0;lySync();if(lyOn&&lyT.length&&!au.paused&&!document.hidden&&$('#full').classList.contains('open'))lyRaf=requestAnimationFrame(lyTick)}
function lyKick(){if(!lyRaf&&lyOn)lyRaf=requestAnimationFrame(lyTick)}
/* v25: lyrics mode switch. Layout changes in one step; everything that moved is then animated from where it was (FLIP) with transform/opacity only,
   so the compositor does the work and nothing re-flows while it plays. The lyrics panel fades in, or leaves as a lightweight copy when switching off. */
let lyAnims=[],lyGhost=null;
function lyToggle(want,instant){
  const h=$('#fc .fcv'),fc=$('#fc');if(!h||!cur)return;
  lyAuto=false;
  const on=typeof want==='boolean'?want:!lyOn;if(on===lyOn)return;
  const go=!instant&&!RM.matches&&$('#full').classList.contains('open');
  const mv=go?[...fc.children].filter(e=>e!==h&&e!==lyGhost&&e.matches('.fti,.fsk,.ctl,.fbot')).concat([...fc.querySelectorAll(':scope>.ftop>.ib:not([data-act=closefull]),:scope>.ftop>.tbm')]):[],
        cv=$('#full').classList.contains('pp')?null:h.querySelector('.cov'),lp=h.querySelector('.lyp'),sc=$('#lys');
  let f0=null,c0=null,l0=null,g=null;
  if(go){
    /* first positions (taken mid-flight too, so a quick double tap continues smoothly) */
    f0=mv.map(e=>e.getBoundingClientRect());c0=cv&&cv.getBoundingClientRect();l0=lp&&lp.getBoundingClientRect();
    const fr=fc.getBoundingClientRect();
    lyAnims.forEach(a=>a.cancel());lyAnims=[];if(lyGhost){lyGhost.remove();lyGhost=null}
    if(!on&&lp&&l0.width&&l0.height&&sc&&sc.children.length){
      g=lp.cloneNode(true);g.removeAttribute('aria-hidden');g.setAttribute('inert','');
      const gs=g.querySelector('.lys');if(gs)gs.removeAttribute('id');
      Object.assign(g.style,{position:'absolute',left:(l0.left-fr.left)+'px',top:(l0.top-fr.top)+'px',width:l0.width+'px',height:l0.height+'px',right:'auto',bottom:'auto',margin:'0',opacity:'1',visibility:'visible',transform:'none',pointerEvents:'none',zIndex:'0'});
      fc.insertBefore(g,fc.firstChild);if(gs&&sc)gs.scrollTop=sc.scrollTop;
      lyGhost=g;
    }
  }
  lyOn=on;LS('tracks-lyrics',on?'1':'0');
  h.classList.toggle('ly',on);try{ppLy(on)}catch(e){}
  if(lp)lp.setAttribute('aria-hidden',on?'false':'true');
  const b=$('#fc .flyb');if(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))}
  if(on){lyI=-1;lyUser=0;lyFreeSet(false);lySync(true);lyKick()}/* layout is already final, one sync is enough */
  if(go){
    const add=a=>{if(a)lyAnims.push(a);return a};
    const T=620;
    /* cover: slides and scales from its old box to its new one */
    if(cv&&c0&&c0.width){
      const c1=cv.getBoundingClientRect();
      if(c1.width)add(an(cv,[{transformOrigin:'0 0',transform:`translate(${c0.left-c1.left}px,${c0.top-c1.top}px) scale(${c0.width/c1.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:T,easing:EASE_OUT}));
    }
    /* title, seek bar and buttons: slide to wherever the new layout puts them */
    mv.forEach((e,i)=>{
      const r1=e.getBoundingClientRect(),dx=f0[i].left-r1.left,dy=f0[i].top-r1.top;
      if(Math.abs(dx)>.5||Math.abs(dy)>.5)add(an(e,[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:T,easing:EASE_OUT}));
    });
    if(on&&lp)add(an(lp,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:560,delay:150,easing:EASE_OUT,fill:'backwards'}));
    if(g){const a=an(g,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(14px)'}],{duration:340,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
      const done=()=>{g.remove();if(lyGhost===g)lyGhost=null};if(a)a.onfinish=a.oncancel=done;else done()}
  }
}
addEventListener('resize',()=>{if(lyOn&&!lyFree){lyI=-1;lySync(true)}});
function lySeek(b){
  const t=lyT[Number(b.dataset.i)];if(!(t>=0))return;
  vSeek(t/1000);
  lyUser=0;lyFreeSet(false);lySync(true);
}
/* read a lyrics file and store it as the song's lyrics (manual = beats anything found by scanning) */
async function lyApplyFile(f,s,quiet){
  try{
    const r=lyMake(null,await f.text());if(!r){if(!quiet)toast('That file has no lyrics');return false}
    const had=LYM.get(s.id),swap=!!(had&&had.l&&had.s===false),rec=lySet(s.id,r,null,true);
    if(s.id===lyFor)lyPaint(rec);
    if(!quiet)toast(r.s?(swap?'Swapped for synced lyrics':'Synced lyrics added'):(swap?'Lyrics replaced (still not time-synced)':'Lyrics added (not time-synced)'));
    return true;
  }catch(err){if(!quiet)toast('Could not read that file');return false}
}
$('#li').onchange=async e=>{
  const fs=[...e.target.files];e.target.value='';if(!fs.length)return;
  if(fs.length>1)return lyMassApply(fs);   /* several files picked: each one goes to the song it is named after */
  const s=songById(cur);if(!s)return;
  await lyApplyFile(fs[0],s);
};
/* ===== Lyrics sync editor =====
   A timed-lyrics maker: paste the words, play the song, tap to stamp each line as it is sung.
   Fine-tune with nudges, undo, a slower playback speed, then save. It is stored exactly like any other manual synced lyrics
   (so the player, side panel, backup and Drive sync all pick it up) and can also be exported as an .lrc file. */
const LSE={on:false,sid:null,lines:[],sel:0,mode:'sync',hist:[],dirty:false,edit:-1,rate:1,rate0:1,raf:0,drag:0,I:-1,pl:null,txt:'',oth:null};
const lsPad=n=>String(n).padStart(2,'0');
const lsMs=t=>{t=Math.max(0,Math.round(t/10)*10);return Math.floor(t/60000)+':'+lsPad(Math.floor(t%60000/1000))+'.'+lsPad(Math.floor(t%1000/10))};
const lsStamp=t=>{t=Math.max(0,Math.round(t/10)*10);return '['+lsPad(Math.floor(t/60000))+':'+lsPad(Math.floor(t%60000/1000))+'.'+lsPad(Math.floor(t%1000/10))+']'};
/* stored record -> editor lines [{t:ms|null, x:text}] */
function lsFromRec(rec){
  if(rec&&rec.l&&rec.l.length){
    if(rec.s)return rec.l.map(x=>({t:x[0],x:x[1]||''}));
    return rec.l.filter(t=>String(t).trim()).map(t=>({t:null,x:String(t).trim()}));
  }
  return [];
}
/* pasted text or a file: LRC with stamps keeps its times, plain text becomes untimed lines (blank lines are dropped) */
function lsFromText(txt){
  txt=String(txt||'');
  if(/^\s*\[\d{1,3}:\d{1,2}/m.test(txt)){const l=parseLrc(txt);if(l.length)return l.map(x=>({t:x[0],x:x[1]}))}
  return txt.replace(/^\uFEFF/,'').split(/\r\n|\r|\n/).map(x=>x.trim()).filter(Boolean).map(x=>({t:null,x}));
}
const lsToText=lines=>lines.filter(l=>l.x).map(l=>l.x).join('\n');
/* text was edited: lines that still read the same keep their time */
function lsMerge(old,neu){
  const used=new Set();let pos=0;
  return neu.map(n=>{
    if(n.t!=null)return n;
    let k=-1;for(let j=pos;j<old.length;j++){if(!used.has(j)&&old[j].t!=null&&old[j].x===n.x){k=j;break}}
    if(k>=0){used.add(k);pos=k+1;return {t:old[k].t,x:n.x}}
    return {t:null,x:n.x};
  });
}
const lsPush=()=>{LSE.hist.push(JSON.stringify(LSE.lines));if(LSE.hist.length>80)LSE.hist.shift();LSE.dirty=true};
function lsUndo(){
  if(!LSE.hist.length)return toast('Nothing to undo');
  if(LSE.mode==='text')return toast('Switch to Sync to undo');
  LSE.lines=JSON.parse(LSE.hist.pop());LSE.edit=-1;LSE.sel=Math.min(LSE.sel,Math.max(0,LSE.lines.length-1));lsUpd(true);
}
function lsRow(l,i){
  return `<div class="lsr${i===LSE.sel?' cur':''}${l.t==null?' un':''}" data-i="${i}"><button type="button" class="lstm" data-ls="seekl" data-i="${i}" aria-label="Jump to this line">${l.t==null?'--:--.--':lsMs(l.t)}</button>${LSE.edit===i?`<input class="lsi" id="lsin" value="${esc(l.x)}" maxlength="300" aria-label="Line text">`:`<span class="lstx${l.x?'':' gp'}">${l.x?esc(l.x):'\u266A instrumental'}</span>`}</div>`;
}
function lsBody(){
  const b=$('#lsb');if(!b)return;
  const st=b.scrollTop;LSE.I=-1;
  if(LSE.mode==='text'){
    b.innerHTML='<textarea id="lsta" class="lsta" spellcheck="false" aria-label="Lyrics text" placeholder="Paste or type the lyrics here, one line per row.\nBlank lines are ignored.\n\nThen switch to Sync, press play and tap along with the song."></textarea>';
    const t=$('#lsta');t.value=LSE.txt;t.oninput=()=>{LSE.txt=t.value;LSE.dirty=true};
    return;
  }
  b.innerHTML=LSE.lines.length?'<div class="lsl">'+LSE.lines.map(lsRow).join('')+'</div>':'<div class="lse0"><span>No lyrics yet. Paste the words first, then tap them in time with the song.</span><button type="button" class="pill acc" data-ls="m-text">Add lyrics</button></div>';
  b.scrollTop=st;
  if(LSE.edit>=0){const i=$('#lsin');if(i){i.focus();i.select()}}
}
function lsCount(){
  const c=$('#lsc'),n=LSE.lines.length,t=LSE.lines.filter(l=>l.t!=null).length;
  if(c)c.textContent=LSE.mode==='text'?'':(n?t+' / '+n+' timed':'');
  const u=$('#lse [data-ls="undo"]');if(u)u.disabled=!LSE.hist.length;
}
function lsUpd(reveal){lsBody();lsCount();if(reveal)lsReveal()}
function lsReveal(){
  const b=$('#lsb'),r=b&&b.querySelector('.lsr.cur');if(!r)return;
  const rb=r.getBoundingClientRect(),cb=b.getBoundingClientRect();
  if(rb.top<cb.top+30||rb.bottom>cb.bottom-30)b.scrollTo({top:b.scrollTop+(rb.top-cb.top)-cb.height*.35,behavior:RM.matches?'auto':'smooth'});
}
function lsMark(){
  const b=$('#lsb');if(!b)return;
  b.querySelectorAll('.lsr.cur').forEach(r=>r.classList.remove('cur'));
  const r=b.querySelector(`.lsr[data-i="${LSE.sel}"]`);if(r)r.classList.add('cur');
  lsReveal();
}
function lsShell(){
  const s=songById(LSE.sid);
  $('#lse').innerHTML=`<div class="lsw">
<div class="lsh"><button type="button" class="ib" data-ls="close" aria-label="Close editor">${ic('close',22)}</button><div class="lst"><b>Sync lyrics</b><span>${esc(s?s.name:'')}</span></div><button type="button" class="ib" data-ls="undo" aria-label="Undo" title="Undo (Ctrl+Z)">${ic('rst',22)}</button><button type="button" class="ib" data-ls="menu" aria-label="More tools">${ic('dots',22)}</button><button type="button" class="pill acc" data-ls="save">Save</button></div>
<div class="lsm"><div class="lsg" role="group" aria-label="Editor mode"><button type="button" data-ls="m-text" id="lsmt">Text</button><button type="button" data-ls="m-sync" id="lsms">Sync</button></div><span class="lsc" id="lsc"></span></div>
<div class="lsb" id="lsb"></div>
<div class="lsf" id="lsf">
<div class="lsk"><span id="lst1">0:00.00</span><input type="range" id="lsrg" min="0" max="1" step="0.01" value="0" aria-label="Seek"><span id="lst2">0:00</span></div>
<div class="lsp"><button type="button" class="ib" data-ls="back5" aria-label="Back 5 seconds"><b>-5</b></button><button type="button" class="ib lspp" data-ls="pp" id="lspp" aria-label="Play or pause">${ic('play',28)}</button><button type="button" class="ib" data-ls="fwd5" aria-label="Forward 5 seconds"><b>+5</b></button><button type="button" class="pill" data-ls="rate" id="lsrate" aria-label="Playback speed">1\u00d7</button><button type="button" class="lstap" data-ls="tap" id="lstap">TAP<small>stamp this line</small></button></div>
<div class="lstl" role="toolbar" aria-label="Line tools"><button type="button" class="pill" data-ls="prev">Prev line</button><button type="button" class="pill" data-ls="nm">\u22120.1s</button><button type="button" class="pill" data-ls="np">+0.1s</button><button type="button" class="pill" data-ls="now">Set to now</button><button type="button" class="pill" data-ls="edit">Edit text</button><button type="button" class="pill" data-ls="gap">+ \u266A gap</button><button type="button" class="pill" data-ls="clr">Clear time</button><button type="button" class="pill" data-ls="del">Delete</button></div>
<p class="lshint">Space/Enter stamp \u00b7 P play/pause \u00b7 \u2190 \u2192 seek 3s \u00b7 \u2191 \u2193 line \u00b7 [ ] nudge 0.1s \u00b7 Del clear time \u00b7 E edit \u00b7 Ctrl+Z undo \u00b7 Ctrl+S save</p>
</div></div>`;
}
function lsRender(){
  const t=LSE.mode==='text';
  $('#lsmt').classList.toggle('on',t);$('#lsms').classList.toggle('on',!t);
  $('#lsmt').setAttribute('aria-pressed',t);$('#lsms').setAttribute('aria-pressed',!t);
  $('#lsf').classList.toggle('tx',t);
  lsUpd(!t);
}
function lsOpen(id){
  const s=songById(id);if(!s||LSE.on)return;
  LSE.on=true;LSE.sid=id;LSE.hist=[];LSE.dirty=false;LSE.edit=-1;LSE.I=-1;LSE.pl=null;LSE.oth=null;LSE.rate=1;LSE.rate0=au.playbackRate||1;
  LSE.lines=lsFromRec(LYM.get(id));
  LSE.sel=Math.max(0,LSE.lines.findIndex(l=>l.t==null));
  LSE.mode=LSE.lines.length?'sync':'text';LSE.txt=lsToText(LSE.lines);
  if(cur!==id)playSong(id,null,true);
  lsShell();lsRender();
  $('#lse').classList.add('open');
  addEventListener('keydown',lsKey,true);
  LSE.raf=requestAnimationFrame(lsTick);
}
async function lsClose(force){
  if(!LSE.on)return;
  if(!force&&LSE.dirty){
    const v=await choose('Unsaved changes',[{label:'Save and close',value:'s',ic:'check'},{label:'Discard changes',value:'d',ic:'trash',danger:true},{label:'Keep editing',value:'k',ic:'pencil'}]);
    if(!v||v==='k')return;
    if(v==='s'&&!(await lsSave()))return;
  }
  LSE.on=false;cancelAnimationFrame(LSE.raf);removeEventListener('keydown',lsKey,true);
  try{au.playbackRate=LSE.rate0}catch(_){}
  const e=$('#lse');e.classList.remove('open');e.innerHTML='';
}
function lsApplyText(){
  if(LSE.txt===lsToText(LSE.lines))return;
  const neu=lsFromText(LSE.txt);
  lsPush();LSE.lines=lsMerge(LSE.lines,neu);
  LSE.sel=Math.max(0,LSE.lines.findIndex(l=>l.t==null));
}
function lsMode(m){
  if(m===LSE.mode)return;
  if(LSE.mode==='text')lsApplyText();else LSE.txt=lsToText(LSE.lines);
  LSE.edit=-1;LSE.mode=m;
  if(m==='sync')LSE.sel=Math.min(LSE.sel,Math.max(0,LSE.lines.length-1));
  lsRender();
}
async function lsSave(){
  if(LSE.mode==='text')lsApplyText();
  const timed=LSE.lines.filter(l=>l.t!=null);
  if(timed.length<2){toast('Stamp at least 2 lines first');return false}
  const skip=LSE.lines.length-timed.length;
  if(skip){
    const v=await choose(skip+(skip===1?' line has':' lines have')+' no time yet',[{label:'Save without '+(skip===1?'it':'them'),value:'y',ic:'check'},{label:'Keep editing',value:'n',ic:'pencil'}]);
    if(v!=='y')return false;
  }
  const l=timed.map(x=>[x.t,x.x]).sort((a,b)=>a[0]-b[0]);
  const rec=lySet(LSE.sid,{s:true,l},null,true);
  if(LSE.sid===lyFor)lyPaint(rec);
  LSE.dirty=false;lsCount();toast('Synced lyrics saved');return true;
}
function lsTap(){
  if(!LSE.lines.length||LSE.mode!=='sync')return;
  if(cur!==LSE.sid)return toast('Another song is playing');
  const i=LSE.sel;if(i<0||i>=LSE.lines.length)return;
  lsPush();LSE.lines[i].t=Math.round(vT()*100)*10;
  if(i<LSE.lines.length-1)LSE.sel=i+1;
  lsUpd(true);
}
function lsNudge(d){
  const l=LSE.lines[LSE.sel];if(!l)return;
  if(l.t==null)return toast('Stamp this line first');
  lsPush();l.t=Math.max(0,l.t+d);lsUpd();
}
function lsPP(){
  if(cur!==LSE.sid){playSong(LSE.sid,null,true);return}
  if(au.paused)au.play().catch(()=>{});else au.pause();
  renderMini();
}
function lsPrev(){
  if(LSE.sel<=0)return;
  LSE.sel--;
  let t=null;for(let j=LSE.sel;j>=0&&t==null;j--)t=LSE.lines[j].t;
  if(t!=null)vSeek(Math.max(0,t/1000-2));
  lsMark();
}
function lsCommit(v){
  const i=LSE.edit;if(i<0)return;
  LSE.edit=-1;v=String(v).trim();
  if(LSE.lines[i]&&v!==LSE.lines[i].x){lsPush();LSE.lines[i].x=v}
  lsUpd();
}
function lsLrc(){
  const s=songById(LSE.sid)||{},h=[],a=artOf(s);
  if(s.name)h.push('[ti:'+s.name+']');if(a)h.push('[ar:'+a+']');
  return h.concat(LSE.lines.filter(l=>l.t!=null).slice().sort((p,q)=>p.t-q.t).map(l=>lsStamp(l.t)+l.x)).join('\n')+'\n';
}
function lsLoadFile(){
  const i=document.createElement('input');i.type='file';i.accept='.lrc,.txt,text/plain';
  i.onchange=async()=>{
    const f=i.files[0];if(!f)return;
    try{
      const l=lsFromText(await f.text());if(!l.length)return toast('That file has no lyrics');
      if(LSE.mode==='text')LSE.mode='sync';
      lsPush();LSE.lines=l;LSE.edit=-1;LSE.sel=Math.max(0,l.findIndex(x=>x.t==null));
      lsRender();toast('Loaded '+l.length+(l.length===1?' line':' lines'));
    }catch(_){toast('Could not read that file')}
  };
  i.click();
}
async function lsMenu(){
  if(LSE.mode==='text')lsApplyText();
  const v=await choose('Lyrics tools',[
    {label:'Load .lrc or .txt file',value:'file',ic:'filep'},
    {label:'Shift all times\u2026',value:'shift',ic:'clock'},
    {label:'Export .lrc file',value:'exp',ic:'plist',gap:1},
    {label:'Copy as .lrc text',value:'copy',ic:'plist'},
    {label:'Clear all times',value:'clrall',ic:'minus',danger:true,gap:1}]);
  if(!v)return;
  if(v==='file')return lsLoadFile();
  if(v==='shift'){
    if(!LSE.lines.some(l=>l.t!=null))return toast('No times to shift yet');
    const r=await ask('Shift all times by (seconds)','0.5','Shift');if(!r)return;
    const d=Math.round(parseFloat(String(r).replace(',','.'))*1000);
    if(!isFinite(d)||!d)return toast('Enter a number like 0.5 or -1.2');
    lsPush();LSE.lines.forEach(l=>{if(l.t!=null)l.t=Math.max(0,l.t+d)});lsUpd();
    return toast('Shifted by '+(d>0?'+':'')+(d/1000).toFixed(2)+'s');
  }
  if(v==='exp'||v==='copy'){
    if(!LSE.lines.some(l=>l.t!=null))return toast('Stamp some lines first');
    const txt=lsLrc();
    if(v==='copy'){try{await navigator.clipboard.writeText(txt);toast('Copied')}catch(_){toast('Could not copy')}return}
    const s=songById(LSE.sid)||{};
    return dlBlob(new Blob([txt],{type:'text/plain'}),(s.name||'lyrics').replace(/[\\/:*?"<>|]+/g,'_')+'.lrc');
  }
  if(v==='clrall'){lsPush();LSE.lines.forEach(l=>{l.t=null});LSE.sel=0;lsUpd(true)}
}
function lsClick(e){
  if(!LSE.on)return;
  const b=e.target.closest('[data-ls]');
  if(!b){const r=e.target.closest('.lsr');if(r&&LSE.edit<0){LSE.sel=+r.dataset.i;lsMark()}return}
  if(b.tagName==='BUTTON')b.blur();
  const a=b.dataset.ls,L=LSE.lines;
  if(a==='close')return lsClose();
  if(a==='save')return lsSave();
  if(a==='undo')return lsUndo();
  if(a==='menu')return lsMenu();
  if(a==='m-text')return lsMode('text');
  if(a==='m-sync')return lsMode('sync');
  if(a==='pp')return lsPP();
  if(a==='back5')return vSeek(vT()-5);
  if(a==='fwd5')return vSeek(vT()+5);
  if(a==='rate'){const R=[1,.75,.5];LSE.rate=R[(R.indexOf(LSE.rate)+1)%R.length];au.playbackRate=LSE.rate;return}
  if(LSE.mode!=='sync')return;
  if(a==='seekl'){const i=+b.dataset.i;LSE.sel=i;if(L[i]&&L[i].t!=null)vSeek(L[i].t/1000);return lsMark()}
  if(a==='tap')return lsTap();
  if(a==='prev')return lsPrev();
  if(a==='nm')return lsNudge(-100);
  if(a==='np')return lsNudge(100);
  if(!L.length)return;
  const l=L[LSE.sel];
  if(a==='now'){if(cur!==LSE.sid)return toast('Another song is playing');lsPush();l.t=Math.round(vT()*100)*10;return lsUpd(true)}
  if(a==='edit'){LSE.edit=LSE.sel;return lsBody()}
  if(a==='gap'){lsPush();L.splice(LSE.sel+1,0,{t:null,x:''});LSE.sel++;return lsUpd(true)}
  if(a==='clr'){if(l.t==null)return;lsPush();l.t=null;return lsUpd()}
  if(a==='del'){lsPush();L.splice(LSE.sel,1);LSE.sel=Math.min(LSE.sel,Math.max(0,L.length-1));return lsUpd(true)}
}
function lsKey(e){
  if(!LSE.on||$('#ov').classList.contains('open'))return;
  const t=e.target,tag=t&&t.tagName,typing=tag==='TEXTAREA'||(tag==='INPUT'&&t.type!=='range');
  const stop=()=>{e.preventDefault();e.stopPropagation()};
  if(e.key==='Escape'){stop();if(LSE.edit>=0){LSE.edit=-1;lsUpd()}else if(typing)t.blur();else lsClose();return}
  if(e.ctrlKey||e.metaKey){
    if(e.key==='s'||e.key==='S'){stop();lsSave()}
    else if((e.key==='z'||e.key==='Z')&&!typing){stop();lsUndo()}
    return;
  }
  if(typing||e.altKey||LSE.mode!=='sync')return;
  const k=e.key,L=LSE.lines,mv=d=>{if(!L.length)return;LSE.sel=Math.max(0,Math.min(L.length-1,LSE.sel+d));lsMark()};
  if(k===' '||k==='Enter'){stop();lsTap()}
  else if(k==='p'||k==='P'||k==='k'||k==='K'){stop();lsPP()}
  else if(k==='ArrowLeft'){stop();vSeek(vT()-3)}
  else if(k==='ArrowRight'){stop();vSeek(vT()+3)}
  else if(k==='ArrowUp'){stop();mv(-1)}
  else if(k==='ArrowDown'){stop();mv(1)}
  else if(k==='['){stop();lsNudge(-100)}
  else if(k===']'){stop();lsNudge(100)}
  else if(k==='Backspace'||k==='Delete'){stop();const l=L[LSE.sel];if(l&&l.t!=null){lsPush();l.t=null;lsUpd()}}
  else if(k==='e'||k==='E'){stop();if(L.length){LSE.edit=LSE.sel;lsBody()}}
}
function lsTick(){
  LSE.raf=0;if(!LSE.on)return;
  const t=vT(),D=vD(),g=$('#lsrg');
  if(g&&!LSE.drag){g.max=D||1;g.value=t;g.style.setProperty('--p',D?Math.min(100,t/D*100):0)}
  const a=$('#lst1'),b=$('#lst2'),sa=lsMs(t*1000),sb=D?fmt(D):'0:00';
  if(a&&a.textContent!==sa)a.textContent=sa;
  if(b&&b.textContent!==sb)b.textContent=sb;
  const pl=cur===LSE.sid&&!au.paused;
  if(pl!==LSE.pl){LSE.pl=pl;const pp=$('#lspp');if(pp)pp.innerHTML=ic(pl?'pause':'play',28)}
  const oth=cur!==LSE.sid;
  if(oth!==LSE.oth){LSE.oth=oth;const tp=$('#lstap');if(tp)tp.classList.toggle('off',oth);if(oth)toast('Another song is playing. Press play to return to this one')}
  if(!oth&&Math.abs(au.playbackRate-LSE.rate)>.001)au.playbackRate=LSE.rate;
  const rt=$('#lsrate'),rs=LSE.rate+'\u00d7';if(rt&&rt.textContent!==rs)rt.textContent=rs;
  if(LSE.mode==='sync'&&!oth){
    const ms=t*1000;let k=-1,best=-1;
    for(let i=0;i<LSE.lines.length;i++){const x=LSE.lines[i].t;if(x!=null&&x<=ms&&x>=best){best=x;k=i}}
    if(k!==LSE.I){
      const R=$('#lsb').querySelectorAll('.lsr');
      if(LSE.I>=0&&R[LSE.I])R[LSE.I].classList.remove('now');
      if(k>=0&&R[k])R[k].classList.add('now');
      LSE.I=k;
    }
  }
  LSE.raf=requestAnimationFrame(lsTick);
}
{const e=$('#lse');
  e.addEventListener('click',lsClick);
  e.addEventListener('input',ev=>{if(ev.target.id==='lsrg'){LSE.drag=Date.now();vSeek(+ev.target.value);clearTimeout(LSE.dt);LSE.dt=setTimeout(()=>{LSE.drag=0},250)}});
  e.addEventListener('keydown',ev=>{if(ev.target.id==='lsin'&&ev.key==='Enter'){ev.preventDefault();lsCommit(ev.target.value)}});
  e.addEventListener('focusout',ev=>{if(ev.target.id==='lsin'&&LSE.edit>=0)lsCommit(ev.target.value)});
}

/* ===== mass lyrics: any number of .lrc / .txt files, each applied to the song it is named after =====
   Matching ignores case, accents, punctuation, track numbers ("01 - "), "(feat. ...)", "(Lyrics)" and the extension.
   A file can be named "Title", "Artist - Title" or "Title - Artist". When nothing matches exactly, a unique close name (one contains the other) is accepted and flagged for you to check. */
const LY_EXT=/\.(lrc|txt)$/i,lyStem=n=>String(n).replace(/\.(lrc|txt)$/i,'');
const lyFk=n=>tkey(String(n).replace(/^\s*\d{1,3}\s*[-._)]\s*(?=\D)/,'').replace(/\b(lyrics?|lrc|synced|karaoke)\b/gi,' '));
function lyCands(s){
  const ks=new Set(),k=lyFk(s.name),a=artOf(s);
  if(k)ks.add(k);
  if(k&&a){ks.add(lyFk(a+' '+s.name));ks.add(lyFk(s.name+' '+a))}
  return ks;
}
function lyMatch(files){
  const idx=new Map(),all=[];
  for(const s of songs){const ks=lyCands(s);all.push({s,k:lyFk(s.name)});for(const k of ks){if(!idx.has(k))idx.set(k,[]);idx.get(k).push(s)}}
  const taken=new Set(),res={ok:[],none:[],dup:[]};
  const fl=files.slice().sort((a,b)=>(/\.lrc$/i.test(b.name)?1:0)-(/\.lrc$/i.test(a.name)?1:0));   /* .lrc (synced) wins over .txt */
  for(const f of fl){
    const fk=lyFk(lyStem(f.name));let s=null,fz=false;
    if(fk){
      const ex=idx.get(fk);
      if(ex){s=ex.find(x=>!taken.has(x.id))||ex[0];if(ex.length>1)fz=true}   /* several songs share this name: pick one and ask you to check */
      else if(fk.length>=6){
        let best=null,tie=false;
        for(const o of all){
          const k=o.k;if(k.length<6)continue;
          if(k.includes(fk)||fk.includes(k)){
            const d=Math.abs(k.length-fk.length);
            if(!best||d<best.d){best={s:o.s,d};tie=false}else if(d===best.d&&o.s!==best.s)tie=true;
          }
        }
        if(best&&!tie){s=best.s;fz=true}
      }
    }
    if(!s)res.none.push(f);else if(taken.has(s.id))res.dup.push({f,s});else{taken.add(s.id);res.ok.push({f,s,fz})}
  }
  return res;
}
async function lyMassPick(){
  const v=await choose('Add lyric files',[{label:'Pick .lrc or .txt files',value:'f',ic:'filep'},{label:'Pick a folder',value:'d',ic:'impfld'}]);if(!v)return;
  if(v==='f')return $('#lmi').click();
  const i=document.createElement('input');i.type='file';i.multiple=true;i.webkitdirectory=true;
  i.onchange=()=>{const fs=[...i.files];if(fs.length)lyMassApply(fs)};i.click();
}
async function lyMassApply(files){
  files=[...files].filter(f=>LY_EXT.test(f.name)&&!/^\._/.test(f.name));
  if(!files.length)return toast('No lyric files found (.lrc or .txt)');
  if(!songs.length)return toast('Add songs first');
  if(files.length>2)toast('Reading '+files.length+' files\u2026');
  const r=lyMatch(files),rows=[],mk=async f=>{try{const t=await f.text();return {t,m:lyMake(null,t)}}catch(e){return {t:'',m:0}}};
  for(const m of r.ok){const x=await mk(m.f);rows.push({f:m.f,s:m.s,fz:m.fz,m:x.m})}
  const used=new Set(rows.map(z=>z.s.id));
  /* files the name did not match: try the [ti:] and [ar:] tags written inside the .lrc */
  for(const f of r.none.concat(r.dup.map(o=>o.f))){
    const x=await mk(f),z={f,s:null,m:x.m,fz:false},ti=/\[ti:([^\]]+)\]/i.exec(x.t),ar=/\[ar:([^\]]+)\]/i.exec(x.t);
    if(ti){const k=lyFk(ti[1]),c=songs.filter(s=>!used.has(s.id)&&lyCands(s).has(k)),a=ar?nkey(ar[1]):'',p=c.find(s=>!a||nkey(artOf(s)).includes(a)||a.includes(nkey(artOf(s))))||c[0];if(p){z.s=p;z.fz=true;z.hdr=true;used.add(p.id)}}
    rows.push(z);
  }
  const had=id=>{const h=LYM.get(id);return h&&h.l&&h.l.length?(h.s?'synced':'plain'):''};
  rows.forEach(z=>{z.had=z.s?had(z.s.id):'';z.on=!!(z.s&&z.m&&!(z.had==='synced'&&!z.m.s))});   /* never swap synced lyrics for plain text unless ticked by hand */
  const lab=s=>s.name+(artOf(s)?' \u2014 '+artOf(s):'');
  const rowH=(z,i)=>`<div class="rbr ${z.s?'':'no'}" data-i="${i}"><input type="checkbox" ${z.on?'checked':''} ${z.s&&z.m?'':'disabled'} aria-label="Add these lyrics"><div class="rbt"><b>${z.s?esc(z.s.name):(z.m?'No matching song':'No lyrics inside')}</b><span>${z.s?esc(artOf(z.s)||'No artist'):''}</span><small>${esc(z.f.name)}${z.m?' \u00b7 '+(z.m.s?'synced':'plain text'):''}${z.s&&z.had?' \u00b7 replaces '+z.had+' lyrics':''}${z.hdr?' \u00b7 matched by file tags':(z.fz?' \u00b7 check this match':'')}</small></div>${z.m?`<button type="button" class="pill" data-c="${i}">${z.s?'Change':'Pick'}</button>`:''}</div>`;
  const pick=async i=>{
    const z=rows[i],q=await ask('Search songs',z.s?z.s.name:'');if(!q)return show();
    const k=nkey(q),hits=songs.filter(s=>nkey(s.name).includes(k)||nkey(artOf(s)).includes(k)).slice(0,12);
    if(!hits.length){toast('No songs found');return show()}
    const id=await choose('Pick a song',hits.map(s=>({label:lab(s),value:s.id,noic:true})));
    if(id){rows.forEach(y=>{if(y!==z&&y.s&&y.s.id===id){y.s=null;y.on=false;y.had=''}});z.s=songById(id);z.fz=false;z.hdr=false;z.had=had(id);z.on=true}
    show();
  };
  const show=()=>{
    openOv(`<h3>Add lyrics</h3><p class="dupn" id="lm-n"></p><div class="rbl" id="lm-l">${rows.map(rowH).join('')}</div><div class="bt"><button type="button" class="pill" id="lm-c">Cancel</button><button type="button" class="pill acc" id="lm-g"></button></div>`);
    const upd=()=>{const n=rows.filter(z=>z.on&&z.s&&z.m).length,m=rows.filter(z=>z.s&&z.m).length,g=$('#lm-g');
      $('#lm-n').textContent=m+' of '+rows.length+(rows.length===1?' file matches':' files match')+' a song. Untick any you do not want, or click Change to pick another song.';
      g.textContent=n?'Add to '+n+(n===1?' song':' songs'):'Add lyrics';g.disabled=!n};
    $('#lm-l').onchange=e=>{const rw=e.target.closest('.rbr');if(rw){rows[+rw.dataset.i].on=e.target.checked;upd()}};
    $('#lm-l').onclick=e=>{const b=e.target.closest('[data-c]');if(b)pick(+b.dataset.c)};
    $('#lm-c').onclick=()=>closeOv();$('#ov').onclick=e=>{if(e.target.id==='ov')closeOv()};
    $('#lm-g').onclick=()=>{const sel=rows.filter(z=>z.on&&z.s&&z.m);closeOv();for(const z of sel){const rec=lySet(z.s.id,z.m,null,true);if(z.s.id===lyFor)lyPaint(rec)}toast('Lyrics added to '+sel.length+(sel.length===1?' song':' songs'))};
    upd();
  };
  show();
}
['wheel','touchstart','touchmove','pointerdown'].forEach(ev=>$('#fc').addEventListener(ev,e=>{if(e.target.closest&&e.target.closest('#lys')){lyUser=Date.now();if(ev==='wheel'||ev==='touchmove')lyFreeSet(true)}},{passive:true}));
['play'].forEach(ev=>au.addEventListener(ev,lyKick));
['pause','timeupdate'].forEach(ev=>au.addEventListener(ev,()=>lySync()));
au.addEventListener('seeked',()=>lySync(true));
document.addEventListener('visibilitychange',()=>{if(!document.hidden){lySync(true);lyKick()}});


/* ===== END 07-lyrics.js ===== */
;

/* >>>>>>>>>> js/03-player-actions.js >>>>>>>>>> */


/* ===== BEGIN 08-playback.js ===== */
/* remember the last song, position and queue across launches */
let lastSave=0,restoring=false;
function saveLast(force,t0){if(!cur||restoring)return;const n=Date.now();if(!force&&n-lastSave<(PERF.on?10000:4000))return;/* pause, hiding the page and leaving always save at once */lastSave=n;LS('tracks-last',JSON.stringify({id:cur,t:t0!=null?t0:(au.currentTime||0),q:queue,u:upNext,sh:shuffle,o:shOrig,rp:repeat}))}
function restoreLast(){
  let j=null;try{j=JSON.parse(LS('tracks-last')||'null')}catch(e){}
  const s=j&&songById(j.id);if(!s||!s.blob)return;
  const ok=a=>Array.isArray(a)?a.filter(i=>songs.some(x=>x.id===i)):[];
  queue=ok(j.q);if(!queue.includes(s.id))queue=[s.id];upNext=ok(j.u);ctxCur=s.id;shuffle=!!j.sh;shOrig=ok(j.o);repeat=+j.rp||0;
  cur=s.id;restoring=true;curUrl=URL.createObjectURL(s.blob);au.src=curUrl;trRefresh();
  const t=+j.t||0;au.addEventListener('loadedmetadata',()=>{if(t>0&&t<au.duration)au.currentTime=t;restoring=false},{once:true});
  if(nm.on){nmGet(s,false).catch(()=>{});nmWarm()}   /* measured before you press play */
  /* the page was reloaded only to swap Modern <-> Classic while music was playing: carry on (the browser may refuse; then it simply stays paused) */
  try{if(sessionStorage.getItem('tracks-resume')==='1'){sessionStorage.removeItem('tracks-resume');au.addEventListener('loadedmetadata',()=>{const p=au.play();if(p&&p.catch)p.catch(()=>{})},{once:true})}}catch(e){}
}
/* playback */
/* shuffle state: shPlayed = songs already heard this round, shHist = play order (for Previous) */
let shPlayed=new Set(),shHist=[],shBack=false;
/* Spotify-style shuffle: one shuffled order is built up front (the queue itself), so Next, Previous and the queue list all agree.
   Songs by the same artist are spread out instead of landing back to back. Turning shuffle off restores the original order (shOrig). */
function smartShuffle(ids){
  const by=new Map(songs.map(x=>[x.id,x])),g=new Map();
  for(const id of ids){const x=by.get(id),k=x&&nkey(artOf(x))||'#'+id;if(!g.has(k))g.set(k,[]);g.get(k).push(id)}
  const out=[];
  for(const a of g.values()){shuf(a);const n=a.length,off=Math.random()/n;a.forEach((id,i)=>out.push({id,p:i/n+off+(Math.random()-.5)*.6/n}))}
  return out.sort((a,b)=>a.p-b.p).map(o=>o.id);
}
function applyShuffle(){
  const piv=queue.includes(ctxCur)?ctxCur:null;
  if(shuffle){shOrig=queue.slice();queue=piv?[piv].concat(smartShuffle(queue.filter(x=>x!==piv))):smartShuffle(queue)}
  else{if(shOrig.length){const have=new Set(queue);queue=shOrig.filter(x=>have.has(x));if(piv&&!queue.includes(piv))queue.unshift(piv)}shOrig=[]}
}
/* ===== Trim: a start and an end point per song. The file itself is never touched.
   The seek bar, the time, the lyrics and the lock screen all use the trimmed timeline (0 = the trimmed start). ===== */
function effDur(s){
  if(!s)return 0;const D=s.dur||0;if(!s.trim)return D;
  const a=Math.max(0,+s.trim.a||0),b=s.trim.b!=null?Math.min(+s.trim.b,D||1e9):D;
  return b-a>=1?b-a:D;
}
function trRefresh(){
  TR=null;const s=songById(cur);if(!s||!s.trim)return;
  const D=(au.readyState>0&&isFinite(au.duration)&&au.duration>0)?au.duration:(s.dur||0);
  const a=Math.max(0,+s.trim.a||0);let b=s.trim.b!=null?+s.trim.b:D;if(D&&b>D)b=D;
  if(b-a>=1&&(a>=.05||(D&&b<D-.05)))TR={a,b};
}
function vA(){return TR?TR.a:0}
function vD(){const D=au.duration;if(!isFinite(D)||D<=0)return 0;return TR?Math.max(0,Math.min(TR.b,D)-TR.a):D}
function vT(){const t=au.currentTime||0;return TR?Math.max(0,Math.min(t-TR.a,vD())):t}
function vSeek(t){t=Math.max(0,+t||0);const d=vD();if(d)t=Math.min(t,d);try{au.currentTime=vA()+t}catch(_){}}
/* a song that only lives in Drive and cannot be fetched right now: a clear popup instead of a raw network error */
function notDownloadedSheet(s,why,retry){
  const off=why==='offline';
  openOv(`<h3>Song not downloaded</h3><p class="dupn" style="margin:2px 6px 14px">\u201c${esc(s.name)}\u201d is not saved on this device, and ${off?'you are offline':'traXz could not reach Google Drive'}. Connect to the internet to play it. To listen offline, download your songs while online (Settings \u203a Backup \u203a Google Drive sync \u203a Download all).</p><div class="bt"><button type="button" class="pill${retry&&!off?'':' acc'}" id="ndc">OK</button>${retry&&!off?'<button type="button" class="pill acc" id="ndr">Try again</button>':''}</div>`);
  $('#ndc').onclick=()=>closeOv();const r=$('#ndr');if(r)r.onclick=()=>{closeOv();retry()};
}
function playSong(id,list,keep){
  const s=songById(id);if(!s)return;
  if(!s.blob){
    if(navigator.onLine===false){notDownloadedSheet(s,'offline');return}
    const again=()=>playSong(id,list,keep);
    toast('Downloading from Drive…');
    cloudFetch(s).then(again).catch(e=>{
      const m=(e&&e.message)||'';
      if(navigator.onLine===false||/^offline$/i.test(m))notDownloadedSheet(s,'offline');
      else if(e instanceof TypeError||/failed to fetch|network|load failed/i.test(m))notDownloadedSheet(s,'net',again);
      else toast(m);
    });return}
  if(list){shOrig=shuffle?list.slice():[];queue=shuffle?[id].concat(smartShuffle(list.filter(x=>x!==id))):list.slice();ctxCur=id;shPlayed=new Set();shHist=[]}else if(!keep){if(!queue.includes(id))queue=[id];ctxCur=id}
  if(!shBack){shHist.push(id);if(shHist.length>500)shHist.shift()}
  shPlayed.add(id);
  cur=id;restoring=false;saveLast(true,0);
  if(curUrl)URL.revokeObjectURL(curUrl);
  curUrl=URL.createObjectURL(s.blob);au.src=curUrl;
  trRefresh();if(TR&&TR.a>0)try{au.currentTime=TR.a}catch(_){}
  nm.hold=null;nmEnsure(false,true);xfStart();au.play().catch(()=>{});   /* level is set (or the song is held silent) before play starts */
  setSession(s);render();
}
function step(d,auto){trDir=d>0?1:-1;try{return step0(d,auto)}finally{trDir=0}}
/* offline: a song that is not saved on this device cannot play, so Next / Previous / auto-advance pass over it */
function offSkip(id){const x=songById(id);return navigator.onLine===false&&!!x&&!x.blob}
function offNone(){au.pause();render();toast('You are offline and none of the next songs are downloaded')}
function step0(d,auto){
  if(!queue.length)return;
  let i=queue.indexOf(ctxCur),skipped=0;
  const told=()=>{if(skipped)toast('Skipped '+skipped+(skipped===1?' song':' songs')+' not downloaded for offline play')};
  if(auto&&repeat===2&&!offSkip(cur))return playSong(cur,null,true);
  if(d>0&&upNext.length){
    while(upNext.length&&offSkip(upNext[0])){upNext.shift();skipped++}
    if(upNext.length){told();return playSong(upNext.shift(),null,true)}
  }
  if(shuffle&&queue.length>1){
    if(d<0){
      for(let j=i-1;j>=0;j--){if(offSkip(queue[j])){skipped++;continue}told();return playSong(queue[j])}
      vSeek(0);return   /* nothing playable before this song: restart it */
    }
    for(let j=i+1;j<queue.length;j++){if(offSkip(queue[j])){skipped++;continue}told();return playSong(queue[j])}
    if(auto&&repeat!==1){au.pause();return render()}
    /* end of the round: reshuffle everything, and never open with the song that just played */
    const nq=smartShuffle(queue.slice());if(nq.length>1&&nq[0]===queue[queue.length-1])nq.push(nq.shift());
    const k=nq.findIndex(x=>!offSkip(x));
    if(k<0)return offNone();
    shOrig=queue.slice();queue=nq;skipped+=k;told();return playSong(queue[k]);
  }
  /* in order: walk in the chosen direction, wrapping round at most once, until a playable song turns up */
  for(let tries=0;tries<queue.length;tries++){
    i+=d;
    if(i>=queue.length){if(repeat===1||!auto)i=0;else return render()}
    if(i<0)i=queue.length-1;
    if(offSkip(queue[i])){skipped++;continue}
    told();return playSong(queue[i]);
  }
  offNone();
}
/* system media notification (Android lock screen / notification shade) */
function fallbackArt(s){
  try{
    const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
    const col=accent(s),g=x.createLinearGradient(0,0,512,512);
    g.addColorStop(0,'rgb('+col.join(',')+')');g.addColorStop(1,'rgb('+col.map(v=>Math.round(v*.55)).join(',')+')');
    x.fillStyle=g;x.fillRect(0,0,512,512);
    x.fillStyle='#fff';x.font='700 240px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';
    x.fillText((s.name||'?').trim().charAt(0).toUpperCase(),256,276);
    return c.toDataURL('image/png');
  }catch(e){return null}
}
/* Android wrapper bridge: window.AndroidMedia is injected by the native app (see MainActivity.kt) */
let nbKey=null;
function nativeMeta(s){
  const NB=window.AndroidMedia;if(!NB||!s)return;
  try{
    const a=albumOf(s),c=s.cover||(a&&a.cover),k=s.id+'|'+s.name+'|'+(s.artist||'')+featTxt(s)+'|'+(c?c.length:0)+'|'+(s.color||'');
    if(k===nbKey)return;nbKey=k;
    NB.setMeta(s.name,mArtist(s),a?a.name:'',c||fallbackArt(s)||'');
  }catch(e){}
}
function nativeState(){
  const NB=window.AndroidMedia;if(!NB)return;
  try{
    if(!cur)nbKey=null;
    NB.setState(!!cur,!au.paused,Math.round(vT()*1000),vD()?Math.round(vD()*1000):0);
  }catch(e){}
}
/* called by the native notification buttons */
window.nativeMedia=(a,v)=>{
  if(a==='play')au.play().catch(()=>{});
  else if(a==='pause'||a==='stop')au.pause();
  else if(a==='next')step(1);
  else if(a==='prev'){if(vT()>3)vSeek(0);else step(-1)}
  else if(a==='seek'&&isFinite(v)){vSeek(v/1000);nativeState()}
};
function setSession(s){
  nativeMeta(s);
  if(!('mediaSession' in navigator)||!s)return;
  try{
    const a=albumOf(s),c=s.cover||(a&&a.cover),src=c||fallbackArt(s);
    navigator.mediaSession.metadata=new MediaMetadata({
      title:s.name,
      artist:mArtist(s),
      album:a?a.name:'',
      artwork:src?[{src,sizes:c?'400x400':'512x512',type:c?'image/jpeg':'image/png'}]:[]
    });
    syncSessionState();
  }catch(e){}
}
function syncSessionState(){
  nativeState();
  if(!('mediaSession' in navigator))return;
  try{navigator.mediaSession.playbackState=cur?(au.paused?'paused':'playing'):'none'}catch(e){}
  if(!cur||!isFinite(au.duration)||au.duration<=0)return;
  try{navigator.mediaSession.setPositionState({duration:vD()||au.duration,playbackRate:au.playbackRate||1,position:Math.min(vT(),vD()||au.duration)})}catch(e){}
}
['play','pause','seeked','durationchange','loadedmetadata','ended'].forEach(ev=>au.addEventListener(ev,nativeState));
(function(){
  if(!('mediaSession' in navigator))return;
  const ms=navigator.mediaSession,on=(n,f)=>{try{ms.setActionHandler(n,f)}catch(e){}};
  on('play',()=>{au.play().catch(()=>{})});
  on('pause',()=>au.pause());
  on('stop',()=>{au.pause();vSeek(0)});
  on('previoustrack',()=>{if(vT()>3)vSeek(0);else step(-1)});
  on('nexttrack',()=>step(1));
  on('seekbackward',d=>{vSeek(vT()-((d&&d.seekOffset)||10))});
  on('seekforward',d=>{vSeek(vT()+((d&&d.seekOffset)||10))});
  on('seekto',d=>{if(d&&d.seekTime!=null&&isFinite(d.seekTime)){vSeek(d.seekTime);syncSessionState()}});
  ['play','pause','seeked','durationchange','ratechange','loadedmetadata','ended'].forEach(ev=>au.addEventListener(ev,syncSessionState));
})();
au.addEventListener('play',()=>{if(fxAC&&fxAC.state==='suspended')fxAC.resume().catch(()=>{})});au.addEventListener('play',renderMini);au.addEventListener('pause',renderMini);au.addEventListener('pause',()=>saveLast(true));
addEventListener('pagehide',()=>saveLast(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)saveLast(true)});
au.addEventListener('ended',()=>step(1,true));
au.addEventListener('loadedmetadata',()=>{trRefresh();if(TR&&au.currentTime<TR.a-.05)try{au.currentTime=TR.a}catch(_){}const d=$('#dt2');if(d)d.textContent=fmt(vD());const m=$('#mdt');if(m)m.textContent=fmt(vD())});
au.addEventListener('timeupdate',()=>{
  saveLast();
  const vd=vD(),vt=vT(),p=vd?vt/vd:0;
  const msk=$('#msk');if(msk&&!seeking&&vd){msk.value=Math.round(p*1000);msk.style.setProperty('--p',(p*100)+'%');$('#mct').textContent=fmt(vt)}
  const sk=$('#sk');if(sk&&!seeking&&vd){sk.value=Math.round(p*1000);sk.style.setProperty('--p',(p*100)+'%');sk.previousElementSibling.style.setProperty('--p',(p*100)+'%');$('#ct').textContent=fmt(vt)}
});
window.addEventListener('pointerup',()=>{seeking=false});

/* ===== v30: Spotify style side player (PC only). Right panel: cover, title and synced lyrics. Bottom bar: controls. Turn it on in Settings > Layout ===== */
ICON.npx='M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z';
function npOn(){return NP.on&&document.documentElement.dataset.layout==='pc'}
/* widest the side panel may be: the header keeps enough room (create/sync/search on the left, select/filter/settings on the right) so its buttons never run into each other */
function npMax(){
  const d=document.documentElement,p=$('#np'),t=$('#top'),cap=Math.max(280,Math.min(900,Math.round(innerWidth*.55)));
  if(!npOn()||!p||!t||!p.offsetWidth)return cap;
  const hx=Math.min(72,Math.max(28,innerWidth*.04)),docked=/^(left|right|bottom)$/.test(d.dataset.dock||'');
  const need=innerWidth<900?(docked?560:440):(docked?820+2*(hx+100):640);/* 820px centred content + the buttons on both sides */
  const avail=t.getBoundingClientRect().width+p.getBoundingClientRect().width+20;/* header + panel (with its gaps) stays constant while the panel is resized */
  return Math.max(280,Math.min(cap,Math.floor(avail-need)));
}
const NP_LISTMIN=560,NP_MINW=200;/* least room kept for the song list, narrowest panel shown */
function npApply(){
  const r=document.documentElement,on=npOn(),was=r.dataset.np==='on';
  r.dataset.np=on?'on':'off';
  r.style.setProperty('--npw',NP.w+'px');
  if(on&&NP.w>280){const m=npMax();if(NP.w>m)r.style.setProperty('--npw',m+'px')}/* saved width is kept; only the shown width is limited */
  /* the song list has priority: as the window gets smaller the panel narrows (down to ~200px) and then disappears */
  if(on){
    const dk=$('#dock'),ds=r.dataset.dock;let dw=0;
    if((ds==='left'||ds==='right')&&dk&&r.dataset.dkmin!=='on')dw=dk.getBoundingClientRect().width||0;
    const room=Math.floor(innerWidth-dw-NP_LISTMIN-12);
    if(room<NP_MINW+12)r.dataset.npfit='off';
    else{r.dataset.npfit='on';const cur=parseFloat(r.style.getPropertyValue('--npw'))||NP.w;if(room<cur)r.style.setProperty('--npw',room+'px')}
  }else r.dataset.npfit='on';
  const p=$('#np');if(p)p.classList.toggle('nol',!NP.ly);
  const lb=$('#npb [data-npa=ly]');if(lb)lb.classList.toggle('on',NP.ly);
  if(on&&!was&&p){NP.sig=null;renderMini()}
}
function npRender(s){
  if(!npOn()||!$('#np'))return;
  const ac=accent(s).join(',');
  $('#np').style.setProperty('--ac',ac);$('#npb').style.setProperty('--ac',ac);
  const sig=fullKey(s);
  if(NP.sig!==sig){
    const fresh=NP.id!==s.id;NP.sig=sig;NP.id=s.id;
    $('#npc').innerHTML=cover(songCover(s),s.name,true);
    $('#nbc').innerHTML=cover(songCover(s),s.name,true);
    $('#npt').textContent=s.name;$('#nps').innerHTML=subHtml(s,true,true);
    $('#nbt').textContent=s.name;$('#nbs').innerHTML=subHtml(s,true,true);
    const k=$('#nbsk');k.value=0;k.style.setProperty('--p','0%');$('#nbct').textContent='0:00';$('#nbdt').textContent=fmt(effDur(s));
    if(fresh){an($('#npc'),[{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:340,easing:EASE_OUT});an($('#nbc'),[{opacity:0,transform:'scale(.84)'},{opacity:1,transform:'none'}],{duration:300,easing:EASE_OUT})}
    npLy(s);
  }
  const k2=au.paused?'play':'pause',b=$('#nbp');
  if(b.dataset.k!==k2){b.dataset.k=k2;b.innerHTML=ic(k2,24);pop(b.firstChild)}
  npKick();
}
function npLy(s){
  const rec=LYM.get(s.id),ok=!!(rec&&rec.v===LYR_V),need=ok?lyWant(s,rec):0;
  if(ok&&need!==1)npLyPaint(rec);
  else{npLyPaint(null,true);lyResolve(s).then(r=>{if(NP.id===s.id)npLyPaint(r||0)})}
  if(ok&&need===2)lyOnline(s);
}
/* no lyrics for this song: the queue takes the lyrics' place in the panel */
function npQPaint(){
  const sc=$('#npl');if(!sc||!sc.classList.contains('npq'))return;
  const keep=sc.scrollTop,s=songById(cur);
  const ci=queue.indexOf(ctxCur),ctx=ci<0?[]:queue.slice(ci+1).map((id,j)=>({id,i:ci+1+j}));
  let h=NP.q?'<div class="npqh"><span>Queue</span><span style="display:flex;gap:6px"><button type="button" class="pill" data-act="qundo" aria-label="Undo last queue change" title="Undo" disabled>'+ic('undo',16)+'Undo</button><button type="button" class="pill" data-act="qclear">Clear all</button></span></div>':'<div class="npqh"><span>No lyrics for this song</span><span style="display:flex;gap:6px"><button type="button" class="pill" data-npa="lyfind">Find on LRCLIB</button><button type="button" class="pill" data-npa="lygenius">Search in Genius</button><button type="button" class="pill" data-npa="lyload">Add .lrc file</button></span></div>';
  h+='<div class="qs">Now playing</div>'+(s?qrow(s,'now',0):'<div class="empty">Nothing is playing.</div>');
  if(upNext.length)h+=`<div class="qs">Next in queue<span class="qcl"><i>${upNext.length}</i><button type="button" class="pill" data-act="qclearnext" aria-label="Clear the songs I added">Clear</button></span></div>`+upNext.map((id,i)=>{const x=songById(id);return x?qrow(x,'up',i):''}).join('');
  if(ctx.length)h+=`<div class="qs">Next up<span>${ctx.length}</span></div>`+ctx.map(o=>{const x=songById(o.id);return x?qrow(x,'ctx',o.i):''}).join('');
  if(!upNext.length&&!ctx.length)h+='<div class="empty">The queue is empty.<br>Use Play next or Add to queue on any song.</div>';
  sc.innerHTML=h;sc.scrollTop=keep;qUndoPaint();
}
function npQToggle(){NP.q=NP.q?0:1;npQApply()}
function npQApply(){
  const p=$('#np');if(!p)return;
  p.classList.toggle('nq',!!NP.q);
  document.querySelectorAll('#npb [data-act=qopen]').forEach(b=>b.classList.toggle('on',!!NP.q));
  const sc=$('#npl'),s=songById(cur);
  if(NP.q){if(sc){sc.className='npl npq';NP.T=[];NP.I=-1;npFree(false);npQPaint()}}
  else if(s)npLy(s);else if(sc){sc.className='npl';sc.innerHTML=''}
}
function npQRefresh(){if(npOn())npQPaint()}
function npLyRefresh(id){if(NP.id===id&&$('#npl'))npLyPaint(LYM.get(id)||0)}
function npLyPaint(rec,loading){
  const sc=$('#npl');if(!sc)return;
  NP.T=[];NP.I=-1;npFree(false);
  if(NP.q){sc.className='npl npq';npQPaint();return}
  if(loading){sc.className='npl';sc.innerHTML='';return}
  const has=!!(rec&&rec.l&&rec.l.length);
  if(!has){sc.className='npl npq';npQPaint();return}
  if(rec.s){
    sc.className='npl sync';NP.T=rec.l.map(x=>x[0]);
    sc.innerHTML=rec.l.map((x,i)=>`<p class="${x[1]?'':'gap'}" data-npa="seek" data-i="${i}">${x[1]?esc(x[1]):'\u266A'}</p>`).join('');
  }else{
    sc.className='npl plain';
    sc.innerHTML=rec.l.map(t=>`<p>${t.trim()?esc(t):'&nbsp;'}</p>`).join('');
  }
  sc.scrollTop=0;npSync(true);
}
/* NP.free: the person scrolled the panel's lyrics away, so they stay there until Resync (or a tap on a line, or a new song) */
function npFree(v){
  NP.free=!!v&&NP.T.length>0;
  const p=$('#np');if(!p)return;p.classList.toggle('free',NP.free);
  const b=p.querySelector('.npsync');if(b){b.tabIndex=NP.free?0:-1;b.setAttribute('aria-hidden',String(!NP.free))}
}
/* highlight the line that is being sung and keep it centred, unless the person scrolled away */
function npSync(force){
  if(!npOn()||!NP.T.length)return;
  const sc=$('#npl');if(!sc||!sc.offsetParent)return;
  const t=(vT()+LY_LEAD)*1000;
  let lo=0,hi=NP.T.length-1,i=-1;
  while(lo<=hi){const m=(lo+hi)>>1;if(NP.T[m]<=t){i=m;lo=m+1}else hi=m-1}
  if(i===NP.I&&!force)return;
  const prev=NP.I,L=sc.children;NP.I=i;
  for(let k=0;k<L.length;k++){const on=k===i;if(L[k].classList.contains('on')!==on)L[k].classList.toggle('on',on)}lyFocus(L,i,prev);
  if(NP.free||(!force&&Date.now()-NP.user<3500))return;
  const e=i>=0?L[i]:null,top=e?e.offsetTop-sc.clientHeight*.5+e.offsetHeight/2:0;
  sc.scrollTo({top:Math.max(0,top),behavior:(RM.matches||(force&&prev<0)||Math.abs(i-prev)>6)?'auto':'smooth'});
}
function npTick(){NP.raf=0;npSync();if(npOn()&&NP.T.length&&!au.paused&&!document.hidden)NP.raf=requestAnimationFrame(npTick)}
function npKick(){if(!NP.raf&&npOn()&&NP.T.length)NP.raf=requestAnimationFrame(npTick)}
function npTime(){
  if(!npOn())return;
  const vd=vD(),vt=vT(),p=vd?vt/vd:0,k=$('#nbsk');
  if(k&&!seeking&&vd){k.value=Math.round(p*1000);k.style.setProperty('--p',(p*100)+'%');$('#nbct').textContent=fmt(vt)}
  const d=$('#nbdt');if(d&&vd)d.textContent=fmt(vd);
}
/* drag the top-left corner (or the left edge) of the panel to make it wider or narrower */
(function(){
  let sx=0,sw=0,on=false,id=null;
  const max=npMax;
  const set=w=>{NP.w=Math.round(Math.min(max(),Math.max(280,w)));document.documentElement.style.setProperty('--npw',NP.w+'px')};
  document.addEventListener('pointerdown',e=>{
    const g=e.target.closest&&e.target.closest('#npg,#npge');if(!g||!npOn()||e.button>0)return;
    on=true;id=e.pointerId;sx=e.clientX;sw=$('#np').getBoundingClientRect().width+20;/* --npe is the panel plus its 10px gaps */
    try{g.setPointerCapture(id)}catch(_){}
    document.documentElement.classList.add('npdrag');e.preventDefault();
  });
  document.addEventListener('pointermove',e=>{if(!on||e.pointerId!==id)return;set(sw+(sx-e.clientX))});
  const end=e=>{if(!on||(e&&e.pointerId!==id))return;on=false;document.documentElement.classList.remove('npdrag');LS('tracks-npw',String(NP.w));NP.I=-1;npSync(true);const w=$('#npwr');if(w){const mx=npMax();w.max=mx;w.value=NP.w;w.style.setProperty('--p',(mx>280?Math.min(100,(NP.w-280)/(mx-280)*100):100)+'%');const b=w.parentNode.querySelector('b');if(b)b.textContent=NP.w+'px'}};
  document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
  document.addEventListener('dblclick',e=>{if(e.target.closest&&e.target.closest('#npg,#npge')){set(305);LS('tracks-npw','305');NP.I=-1;npSync(true)}});
  addEventListener('resize',()=>{if(npOn())npApply()});
})();
function npClick(e){
  const b=e.target.closest('[data-npa]');if(!b||e.target.closest('[data-act]'))return;
  const a=b.dataset.npa;
  if(a==='full')openFull();
  else if(a==='ly'){const wq=NP.q;if(wq){NP.q=0;NP.ly=true}else NP.ly=!NP.ly;LS('tracks-npl',NP.ly?'1':'0');npApply();if(wq)npQApply()}
  else if(a==='lyload')$('#li').click();
  else if(a==='lyfind'){if(cur)lyFind(cur)}
  else if(a==='lygenius'){const x=cur&&songById(cur);if(x)geniusOpen(x.name,artOf(x))}
  else if(a==='seek'){const t=NP.T[Number(b.dataset.i)];if(t>=0){vSeek(t/1000);NP.user=0;npFree(false);npSync(true)}}
  else if(a==='resync'){NP.user=0;npFree(false);npSync(true)}
}
au.addEventListener('timeupdate',()=>{npTime();npSync()});
au.addEventListener('loadedmetadata',npTime);
['play','seeked','pause'].forEach(ev=>au.addEventListener(ev,()=>{npKick();npSync()}));
document.addEventListener('visibilitychange',npKick);
addEventListener('resize',()=>{if(npOn()){NP.I=-1;npSync(true)}});


/* ===== END 08-playback.js ===== */


/* ===== BEGIN 09-import.js ===== */
/* importing */
/* ---- audio formats: the one list every import path uses. Whether a file really plays depends on the browser (getDur checks). ---- */
const AUD_RE=/\.(mp3|mp2|m4a|m4b|m4r|aac|flac|ogg|oga|opus|weba|mka|wav|wave|aif|aiff|aifc|caf|amr|ac3|ec3|wma)$/i;
const AUD_MIME={mp3:'audio/mpeg',mp2:'audio/mpeg',m4a:'audio/mp4',m4b:'audio/mp4',m4r:'audio/mp4',aac:'audio/aac',flac:'audio/flac',ogg:'audio/ogg',oga:'audio/ogg',opus:'audio/ogg',weba:'audio/webm',mka:'audio/x-matroska',wav:'audio/wav',wave:'audio/wav',aif:'audio/aiff',aiff:'audio/aiff',aifc:'audio/aiff',caf:'audio/x-caf',amr:'audio/amr',ac3:'audio/ac3',ec3:'audio/eac3',wma:'audio/x-ms-wma'};
const extOf=n=>String(n||'').split('.').pop().toLowerCase();
/* playlist files report an audio/ type but are not songs */
const isAudio=f=>AUD_RE.test(f.name)||(f.type.startsWith('audio/')&&!/\.(m3u8?|pls|cue|xspf|wpl)$/i.test(f.name));
/* some phones give .opus and other files no type (or a video/ one): set it from the file name, so export and sharing keep the right format */
const audFix=f=>{const t=AUD_MIME[extOf(f.name)];return !t||f.type.startsWith('audio/')?f:new File([f],f.name,{type:t,lastModified:f.lastModified})};
/* file extension for saving a song: the original file name's when known, otherwise from the type */
const audExt=b=>b.name&&AUD_RE.test(b.name)?extOf(b.name):xzExt(b);
const getDur=b=>new Promise(r=>{const a=new Audio(),u=URL.createObjectURL(b);a.preload='metadata';a.onloadedmetadata=()=>{r(a.duration);URL.revokeObjectURL(u)};a.onerror=()=>{r(0);URL.revokeObjectURL(u)};a.src=u});
/* duplicate detection: same title (ignoring case, accents, punctuation) or an identical file */
const nkey=t=>String(t||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[øłđðßæœþı]/g,c=>({'ø':'o','ł':'l','đ':'d','ð':'d','ß':'ss','æ':'ae','œ':'oe','þ':'th','ı':'i'})[c]).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const tkey=t=>nkey(String(t||'').replace(/[(\[][^)\]]*\b(feat|ft|featuring|remaster(ed)?|official|video|audio|lyrics?|hd|hq|explicit|clean|bonus|deluxe)\b[^)\]]*[)\]]/gi,' ').replace(/\b(feat|ft|featuring)\b\.?.*$/i,' '))||nkey(t);
const fmtSize=b=>b>=1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';
function findDup(s){
  const k=tkey(s.name),sa=nkey(artOf(s));let best=null;
  for(const e of songs){
    if(e.id===s.id)continue;
    if(e.blob&&s.blob&&e.blob.size>0&&e.blob.size===s.blob.size&&Math.abs((e.dur||0)-(s.dur||0))<1)return {song:e,why:'file'};
    const ek=tkey(e.name),ea=nkey(artOf(e));
    if(!best&&k&&((k===ek&&(!ea||!sa||ea===sa))||(ea&&k===ea+' '+ek)))best={song:e,why:'title'};
  }
  return best;
}
const freeName=n=>{let i=2,t;do{t=n+' ('+i+')';i++}while(songs.some(x=>nkey(x.name)===nkey(t)));return t};
/* Replace: the new file takes over the old song's name, artist, album, cover and playlist spots */
async function replaceSong(old,nw){
  const n={...old,id:nw.id,blob:nw.blob,dur:nw.dur};delete n.mod;
  songs=songs.filter(x=>x.id!==old.id);songs.push(n);
  await put('songs',n);await del('songs',old.id);
  for(const p of playlists)if((p.songs||[]).includes(old.id)){p.songs=p.songs.map(i=>i===old.id?n.id:i);await put('playlists',p)}
  const swap=a=>a.map(i=>i===old.id?n.id:i);queue=swap(queue);upNext=swap(upNext);if(ctxCur===old.id)ctxCur=n.id;
  if(cur===old.id){au.pause();au.removeAttribute('src');cur=null;closeFull()}
}
/* Replace audio file: the song keeps its id, so name, artist, album, cover, colour, playlists, queue spots, lyrics and play counts all stay. Only the sound changes. */
let rfTarget=null;
function replaceAudio(s){if(!s)return;rfTarget=s.id;const i=$('#rfi');i.value='';i.click()}
function rfConfirm(s,f,dur){return new Promise(res=>{
  const was=s.blob?fmt(s.dur)+' \u00b7 '+fmtSize(s.blob.size)+' \u00b7 '+qInfo(s.blob,s.dur):'Not on this device',dd=dur-(s.dur||0);
  const warn=s.dur&&Math.abs(dd)>=2?` The new file is ${fmt(Math.abs(dd))} ${dd>0?'longer':'shorter'}${LYM.get(s.id)&&LYM.get(s.id).s?', so synced lyrics may no longer line up':''}.`:'';
  openOv(`<h3>Replace audio file</h3><p class="dupn">${esc(s.name)} keeps its name, artist, album, cover, playlists and lyrics. Only the sound changes.${esc(warn)}</p>
  <div class="dtag">Current file</div><p class="dupn" style="margin:0 0 10px">${esc(was)}</p>
  <div class="dtag">New file</div><p class="dupn" style="margin:0 0 4px">${esc(f.name)}<br>${esc(fmt(dur)+' \u00b7 '+fmtSize(f.size)+' \u00b7 '+qInfo(f,dur))}</p>
  <div class="bt"><button class="pill" id="rfn">Cancel</button>${Math.abs(dd)>=1?'<button class="pill" id="rft">Replace and trim\u2026</button>':''}<button class="pill acc" id="rfy">Replace</button></div>`);
  const fin=v=>{closeOv();res(v)};
  $('#rfn').onclick=()=>fin(false);$('#rfy').onclick=()=>fin(true);{const rt=$('#rft');if(rt)rt.onclick=()=>fin('trim')}$('#ov').onclick=e=>{if(e.target.id==='ov')fin(false)};
})}
async function rfApply(s,f,dur,o){
  o=o||{};const prevLen=effDur(s);
  const wasCur=cur===s.id,t=wasCur?au.currentTime:0,wasPlaying=wasCur&&!au.paused;
  s.blob=f;s.dur=dur;s.fv=(s.fv||0)+1;
  /* remember how long the old version was, so Trim can bring the new file back in line (and lyrics keep matching) */
  {const ref=s.refDur>0?+s.refDur:prevLen;if(o.bake)delete s.refDur;else if(ref>0&&Math.abs(dur-ref)>=.5)s.refDur=+ref.toFixed(2);else delete s.refDur;delete s.trim;delete s.loop;
   if(o.trim&&s.refDur&&dur>s.refDur&&dur-s.refDur<=30)s.trim={a:0,b:+s.refDur.toFixed(2)}}   /* fv = file version: other devices drop their old copy and the next sync uploads the new one */
  delete nmCache[s.id];nmSave();
  await put('songs',s);
  try{const a=JSON.parse(LS('tracks-reup')||'[]');if(!a.includes(s.id))a.push(s.id);LS('tracks-reup',JSON.stringify(a))}catch(e){}
  /* lyrics read from the old file's tag are read again; lyrics you added yourself stay */
  if(!o.bake){const c=LYM.get(s.id);if(c&&!c.m){LYM.delete(s.id);tx('lyrics','readwrite',x=>x.delete(s.id));lyEnsure(s).then(r=>{if(lyFor===s.id)lyPaint(r||0,false,true)}).catch(()=>{})}}
  if(wasCur){
    au.pause();restoring=true;if(curUrl)URL.revokeObjectURL(curUrl);curUrl=URL.createObjectURL(f);au.src=curUrl;trRefresh();
    nm.key=null;nm.hold=null;nm.busy=0;nm.tk++;
    au.addEventListener('loadedmetadata',()=>{
      try{if(t>0&&t<au.duration)au.currentTime=t}catch(_){}
      restoring=false;
      if(wasPlaying){nmEnsure(false,true);au.play().catch(()=>{})}else nmEnsure();
    },{once:true});
    setSession(s);
  }
  if(!o.quiet){toast('Audio file replaced');render()}
}
$('#rfi').onchange=async e=>{
  let f=e.target.files[0];e.target.value='';const s=songById(rfTarget);rfTarget=null;
  if(!f||!s)return;
  f=audFix(f);
  if(!isAudio(f))return toast('Pick an audio file');
  let dur=await getDur(f);if(!isFinite(dur)||dur<=0)return toast('Could not read that audio file');
  {const r=await rfConfirm(s,f,dur);if(r){await rfApply(s,f,dur);if(r==='trim')trimSheet(s)}}
};
function dupDialog(dup,ns,file,left){return new Promise(res=>{
  const e=dup.song,pv=new Audio();let url=null,pvT=null,pvA=null;
  const sb=(b,on)=>{b.classList.toggle('go',on);b.innerHTML=ic(on?'pause':'play',16)+'<span>'+(on?'Stop':'10s preview')+'</span><i></i>'};
  const stopPv=()=>{clearTimeout(pvT);pv.onplaying=null;pv.onended=null;pv.pause();if(pvA){pvA.cancel();pvA=null}document.querySelectorAll('#ov .pvb:not(:disabled)').forEach(b=>sb(b,false))};
  const fin=r=>{stopPv();pv.removeAttribute('src');if(url)URL.revokeObjectURL(url);closeOv();res(r)};
  const play=b=>{
    const was=b.classList.contains('go');stopPv();if(was)return;
    const blob=b.dataset.w==='old'?e.blob:file;if(!blob)return;
    if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);pv.src=url;sb(b,true);
    pv.onplaying=()=>{pv.onplaying=null;clearTimeout(pvT);pvT=setTimeout(stopPv,10000);const f=b.querySelector('i');if(f&&f.animate&&!RM.matches)pvA=f.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:10000,easing:'linear',fill:'forwards'})};
    pv.onended=stopPv;
    pv.play().catch(()=>{stopPv();toast('Could not play this file')});
  };
  const meta=(d,b)=>fmt(d)+' \u00b7 '+(b==null?'Not on this device':fmtSize(b));
  const diff=[];
  if(e.blob){const d=file.size-e.blob.size;if(Math.abs(d)>=10240)diff.push(fmtSize(Math.abs(d))+(d>0?' larger':' smaller'))}
  const dd=(ns.dur||0)-(e.dur||0);if(e.dur&&ns.dur&&Math.abs(dd)>=1)diff.push(fmt(Math.abs(dd))+(dd>0?' longer':' shorter'));
  const main=`${left?`<label class="pk dall"><input type="checkbox" id="dalc"><span class="t"><b>Do this for the other duplicates too</b><small>Applies to Replace, Keep both and Don't import</small></span></label>`:''}<button class="it dg" data-d="replace">Replace existing song</button><button class="it" data-d="both">Keep both</button><button class="it" data-d="rename">Rename new song\u2026</button><button class="it" data-d="skip">Don't import</button>`;
  const ren=`<label for="dnm">New name for the incoming song</label><input type="text" id="dnm" maxlength="120"><div class="bt"><button class="pill" data-d="back">Back</button><button class="pill acc" data-d="ok">Add song</button></div>`;
  openOv(`<h3>Duplicate song</h3><p class="dupn">${dup.why==='file'?'This file looks identical to a song already in your library (same size and length).':'A song with the same title is already in your library.'}</p>
  <div class="dtag">In your library</div><div class="dupc"><div class="th">${cover(songCover(e),e.name)}</div><div class="t"><b>${esc(e.name)}</b><span>${esc(sub(e)||'No album')}</span><span>${esc(meta(e.dur,e.blob?e.blob.size:null))}</span></div><button type="button" class="pvb" data-w="old" ${e.blob?'':'disabled'}>${e.blob?ic('play',16)+'<span>10s preview</span><i></i>':'<span>No file</span>'}</button></div>
  <div class="dtag">New file</div><div class="dupc"><div class="th">${cover({name:ns.name})}</div><div class="t"><b>${esc(ns.name)}</b><span>${esc(file.name)}</span><span>${esc(meta(ns.dur,file.size))}</span></div><button type="button" class="pvb" data-w="new">${ic('play',16)}<span>10s preview</span><i></i></button></div>
  <p class="dsum">${diff.length?'New file is '+diff.join(' and ')+'. ':''}Replace keeps the existing song's name, artist, album and playlists, and swaps in the new file.</p><div id="dact">${main}</div>`);
  $('#ov .sheet').onclick=ev=>{
    const p=ev.target.closest('.pvb');if(p){if(!p.disabled)play(p);return}
    const d=ev.target.closest('[data-d]');if(!d)return;
    const a=d.dataset.d,all=!!($('#dalc')&&$('#dalc').checked);
    if(a==='rename'){stopPv();$('#dact').innerHTML=ren;const i=$('#dnm');i.value=freeName(ns.name);i.onkeydown=k=>{if(k.key==='Enter')fin({act:'rename',name:i.value.trim()||ns.name})};i.focus();i.select();return}
    if(a==='back'){$('#dact').innerHTML=main;return}
    if(a==='ok')return fin({act:'rename',name:$('#dnm').value.trim()||ns.name});
    fin({act:a,all});
  };
  $('#ov').onclick=ev=>{if(ev.target.id==='ov')fin({act:'skip'})};
})}
async function addFiles(files,opt){
  const aud=[...files].filter(f=>!/^\._/.test(f.name)&&isAudio(f)).map(audFix);
  let n=0,rep=0,skip=0,bad=0,all=(opt&&opt.dup)||null,paused=false;const got=[],dupIds=[];
  const lrcMap=new Map();[...files].forEach(x=>{if(/\.lrc$/i.test(x.name))lrcMap.set(lyFk(lyStem(x.name)),x)});
  for(let i=0;i<aud.length;i++){
    const f=aud[i];
    if(aud.length>5&&i&&i%5===0)toast('Importing '+i+' of '+aud.length+'\u2026');
    const s={id:uid(),name:f.name.replace(/\.[^.]+$/,''),artist:'',blob:f,album:null,dur:await getDur(f),added:Date.now()+n};
    if(!s.dur){bad++;continue}   /* this browser cannot play it */
    if(READ_TAGS_ON_IMPORT)await applyTags(s,f);
    let lyR=lyTmp.has(s.id)?lyTmp.get(s.id):undefined;lyTmp.delete(s.id);
    {const lf=lrcMap.get(lyFk(f.name.replace(/\.[^.]+$/,'')));if(lf&&!(lyR&&lyR.s)){try{const r=lyMake(null,await lf.text());if(r)lyR=r}catch(_){}}}
    const dup=all==='auto'?mfDup(s):findDup(s);
    if(dup){
      let r;
      if(all)r={act:all==='auto'?'skip':all};
      else{
        if(!paused&&cur&&!au.paused){au.pause();paused=true}
        r=await dupDialog(dup,s,f,aud.length-1-i);
        if(r.all&&r.act!=='rename')all=r.act;
      }
      if(r.act==='skip'){skip++;dupIds.push(dup.song.id);continue}
      if(r.act==='replace'){await replaceSong(dup.song,s);if(lyR!==undefined)lySet(s.id,lyR);rep++;got.push(s.id);continue}
      if(r.act==='rename')s.name=r.name;
    }
    tagAlbumApply(s);songs.push(s);await put('songs',s);if(lyR!==undefined)lySet(s.id,lyR);n++;got.push(s.id);
  }
  if(paused&&cur)au.play().catch(()=>{});
  const bits=[];if(n)bits.push(`Added ${n} ${n===1?'song':'songs'}`);if(rep)bits.push(`replaced ${rep}`);if(skip)bits.push(`skipped ${skip}`);if(bad)bits.push(`${bad} ${bad===1?'file':'files'} can't play in this browser`);
  toast(bits.length?bits.join(' \u00b7 ').replace(/^./,c=>c.toUpperCase()):'No audio files found');render();return {ids:got,dups:dupIds};
}
/* ===== Spotify zip import: reads the zip in place (no library), tags songs from ID3, builds an ordered playlist ===== */
const zU16=(d,o)=>d.getUint16(o,true),zU32=(d,o)=>d.getUint32(o,true),zU64=(d,o)=>Number(d.getBigUint64(o,true));
async function zipEntries(file){
  const tail=Math.min(file.size,65557),tb=new DataView(await file.slice(file.size-tail).arrayBuffer());
  let e=-1;for(let i=tail-22;i>=0;i--)if(zU32(tb,i)===0x06054b50){e=i;break}
  if(e<0)throw new Error('not a zip');
  let n=zU16(tb,e+10),sz=zU32(tb,e+12),off=zU32(tb,e+16);
  if((n===0xffff||off===0xffffffff)&&e>=20&&zU32(tb,e-20)===0x07064b50){
    const r=zU64(tb,e-12),z=new DataView(await file.slice(r,r+56).arrayBuffer());n=zU64(z,32);sz=zU64(z,40);off=zU64(z,48);
  }
  const cd=new DataView(await file.slice(off,off+sz).arrayBuffer()),u8=new Uint8Array(cd.buffer),out=[];
  for(let p=0,i=0;i<n&&p+46<=cd.byteLength;i++){
    const meth=zU16(cd,p+10),nl=zU16(cd,p+28),el=zU16(cd,p+30),cl=zU16(cd,p+32);
    let csz=zU32(cd,p+20),usz=zU32(cd,p+24),lo=zU32(cd,p+42);
    const name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl));
    if(csz===0xffffffff||usz===0xffffffff||lo===0xffffffff){
      for(let q=p+46+nl,end=q+el;q+4<=end;q+=4+zU16(cd,q+2))if(zU16(cd,q)===1){
        let r=q+4;if(usz===0xffffffff){usz=zU64(cd,r);r+=8}if(csz===0xffffffff){csz=zU64(cd,r);r+=8}if(lo===0xffffffff)lo=zU64(cd,r);
      }
    }
    out.push({name,meth,csz,usz,lo,dir:name.endsWith('/')});
    p+=46+nl+el+cl;
  }
  return out;
}
async function zipRead(file,en,type){
  const h=new DataView(await file.slice(en.lo,en.lo+30).arrayBuffer()),s=en.lo+30+zU16(h,26)+zU16(h,28),raw=file.slice(s,s+en.csz,type);
  if(en.meth===0)return raw;
  if(en.meth!==8)throw new Error('unsupported compression');
  return new Blob([await new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob()],{type});
}
/* ID3v2.2 / 2.3 / 2.4: title, artist, album artist, cover picture */
function id3(buf){
  let d=new Uint8Array(buf);const r={};
  if(d.length<10||d[0]!==73||d[1]!==68||d[2]!==51)return r;
  const ver=d[3],ss=o=>(d[o]<<21)|(d[o+1]<<14)|(d[o+2]<<7)|d[o+3];
  if(d[5]&0x80&&ver<4){const o=[];for(let i=0;i<d.length;i++){o.push(d[i]);if(d[i]===255&&d[i+1]===0)i++}d=Uint8Array.from(o)}
  const end=Math.min(10+ss(6),d.length),v22=ver===2,hl=v22?6:10;let p=10;
  if(d[5]&0x40)p+=ver===4?ss(p):((d[p]<<24)|(d[p+1]<<16)|(d[p+2]<<8)|d[p+3])+4;
  const txt=b=>{const e=b[0],x=b.subarray(1);try{return new TextDecoder(e===0?'iso-8859-1':e===3?'utf-8':e===1&&x[0]===255&&x[1]===254?'utf-16le':e===1&&x[0]===254&&x[1]===255?'utf-16be':e===1?'utf-16le':'utf-16be').decode(x).replace(/\0+$/,'')}catch(_){return ''}};
  while(p+hl<=end){
    const id=String.fromCharCode(...d.subarray(p,p+(v22?3:4)));
    if(!/^[A-Z0-9]{3,4}$/.test(id))break;
    const fs=v22?((d[p+3]<<16)|(d[p+4]<<8)|d[p+5]):ver===4?ss(p+4):(d[p+4]*16777216+((d[p+5]<<16)|(d[p+6]<<8)|d[p+7]));
    const b=d.subarray(p+hl,p+hl+fs);p+=hl+fs;
    if(!b.length)continue;
    if(id==='TIT2'||id==='TT2')r.title=txt(b);
    else if(id==='TPE1'||id==='TP1')r.artist=txt(b);
    else if(id==='TPE2'||id==='TP2')r.aartist=txt(b);
    else if(id==='TALB'||id==='TAL')r.album=txt(b);
    else if(id==='SYLT'||id==='SLT'||id==='USLT'||id==='ULT'){try{_lyFrame(id,_lyBody(b,ver,v22?0:d[p-hl-fs+9],d[5]),r)}catch(_){}}
    else if(id==='APIC'||id==='PIC'){
      let q=1;
      if(v22)q=4;else{while(q<b.length&&b[q])q++;q++}
      const front=b[q]===3;q++;
      if(b[0]===1||b[0]===2){while(q+1<b.length&&(b[q]||b[q+1]))q+=2;q+=2}else{while(q<b.length&&b[q])q++;q++}
      if((!r.img||front)&&q<b.length)r.img=new Blob([b.slice(q)],{type:b[q]===0x89?'image/png':'image/jpeg'});
    }
  }
  if(r.sylt||r.uslt)r.lyr=lyMake(r.sylt,r.uslt);
  delete r.sylt;delete r.uslt;
  return r;
}
/* ---- extra tag readers: M4A/MP4, FLAC, Ogg Vorbis/Opus (each returns {title,artist,artists,aartist,img} or {}) ---- */
const _u8=b=>new Uint8Array(b),_dec=(b,l='utf-8')=>{try{return new TextDecoder(l).decode(b)}catch(_){return ''}};
const _be32=(d,o)=>d[o]*16777216+((d[o+1]<<16)|(d[o+2]<<8)|d[o+3]),_le32=(d,o)=>d[o]+(d[o+1]<<8)+(d[o+2]<<16)+d[o+3]*16777216;
const _s4=(d,o)=>String.fromCharCode(d[o],d[o+1],d[o+2],d[o+3]);
/* MP4: find moov at top level, then moov > udta > meta > ilst */
async function mp4Tags(blob){
  const r={};let pos=0;
  while(pos+8<=blob.size){
    const h=_u8(await blob.slice(pos,pos+16).arrayBuffer());let sz=_be32(h,0),hl=8;const t=_s4(h,4);
    if(sz===1){if(h.length<16)break;sz=_be32(h,8)*4294967296+_be32(h,12);hl=16}else if(sz===0)sz=blob.size-pos;
    if(sz<hl)break;
    if(t==='moov'){
      if(sz>48*1048576)return r;
      const d=_u8(await blob.slice(pos+hl,pos+sz).arrayBuffer());
      const kids=(s,e,f)=>{for(let p=s;p+8<=e;){let z=_be32(d,p),q=p+8;if(z===1){z=_be32(d,p+12);q=p+16}else if(z===0)z=e-p;if(z<8||p+z>e)break;if(f(_s4(d,p+4),q,p+z)===false)return;p+=z}};
      kids(0,d.length,(t1,s1,e1)=>{if(t1!=='udta')return;
        kids(s1,e1,(t2,s2,e2)=>{if(t2!=='meta')return;
          kids(s2+4,e2,(t3,s3,e3)=>{if(t3!=='ilst')return;
            kids(s3,e3,(k,s4,e4)=>{
              kids(s4,e4,(dt,s5,e5)=>{if(dt!=='data')return;
                const fl=_be32(d,s5)&0xffffff,v=d.subarray(s5+8,e5);
                if(k==='\u00a9nam')r.title=_dec(v);
                else if(k==='\u00a9ART')r.artist=_dec(v);
                else if(k==='aART')r.aartist=_dec(v);
                else if(k==='\u00a9alb')r.album=_dec(v);
                else if(k==='covr'&&!r.img&&v.length)r.img=new Blob([v.slice()],{type:fl===14||v[0]===0x89?'image/png':'image/jpeg'});
                return false})})})})});
      return r;
    }
    pos+=sz;
  }
  return r;
}
/* Vorbis comment block (shared by FLAC and Ogg) -> fields, picture blobs */
function vorbisComments(d,r){
  if(d.length<8)return r;
  let p=4+_le32(d,0);if(p+4>d.length)return r;
  const n=_le32(d,p);p+=4;const arts=[];
  for(let i=0;i<n&&p+4<=d.length;i++){
    const l=_le32(d,p);p+=4;if(p+l>d.length)break;
    const s=_dec(d.subarray(p,p+l));p+=l;const q=s.indexOf('=');if(q<1)continue;
    const k=s.slice(0,q).toUpperCase(),v=s.slice(q+1);
    if(k==='TITLE'&&!r.title)r.title=v;
    else if(k==='ARTIST'&&v.trim())arts.push(v);
    else if(k==='ALBUMARTIST'&&!r.aartist)r.aartist=v;
    else if(k==='ALBUM'&&!r.album&&v.trim())r.album=v;
    else if(k==='METADATA_BLOCK_PICTURE'){try{const bin=atob(v),u=new Uint8Array(bin.length);for(let j=0;j<bin.length;j++)u[j]=bin.charCodeAt(j);flacPicture(u,r)}catch(_){}}
  }
  if(arts.length){r.artist=arts[0];if(arts.length>1)r.artists=arts}
  return r;
}
function flacPicture(d,r){
  if(d.length<32)return;
  const ty=_be32(d,0),ml=_be32(d,4);let p=8+ml;if(p+4>d.length)return;
  const dl=_be32(d,p);p+=4+dl+16;if(p+4>d.length)return;
  const n=_be32(d,p);p+=4;if(!n||p+n>d.length)return;
  const m=_dec(d.subarray(8,8+ml),'ascii').toLowerCase(),b=d.subarray(p,p+n);
  if(!r.img||ty===3)r.img=new Blob([b.slice()],{type:m.indexOf('png')>=0||b[0]===0x89?'image/png':'image/jpeg'});
}
async function flacTags(blob){
  const r={};let pos=4;
  while(pos+4<=blob.size){
    const h=_u8(await blob.slice(pos,pos+4).arrayBuffer()),last=h[0]&128,ty=h[0]&127,len=(h[1]<<16)|(h[2]<<8)|h[3];
    if(len>32*1048576)break;
    if(ty===4||ty===6){const d=_u8(await blob.slice(pos+4,pos+4+len).arrayBuffer());if(ty===4)vorbisComments(d,r);else flacPicture(d,r)}
    pos+=4+len;if(last)break;
  }
  return r;
}
/* Ogg: reassemble the first two packets (id header, comment header) across pages */
async function oggTags(blob){
  const d=_u8(await blob.slice(0,Math.min(blob.size,12*1048576)).arrayBuffer()),pk=[];let cur=[],p=0,ser=null;
  while(p+27<=d.length&&pk.length<2){
    if(_s4(d,p)!=='OggS')break;
    const ns=d[p+26],sn=_le32(d,p+14);if(ser===null)ser=sn;
    let q=p+27+ns,tot=0;if(q>d.length)break;
    for(let i=0;i<ns;i++)tot+=d[p+27+i];
    if(q+tot>d.length)break;
    if(sn===ser){let o=q;for(let i=0;i<ns;i++){const l=d[p+27+i];cur.push(d.subarray(o,o+l));o+=l;if(l<255){const a=new Uint8Array(cur.reduce((s,x)=>s+x.length,0));let w=0;cur.forEach(x=>{a.set(x,w);w+=x.length});pk.push(a);cur=[];if(pk.length>=2)break}}}
    p=q+tot;
  }
  const c=pk[1];if(!c)return {};
  const r={};
  if(c[0]===3&&_dec(c.subarray(1,7),'ascii')==='vorbis')return vorbisComments(c.subarray(7),r);
  if(_dec(c.subarray(0,8),'ascii')==='OpusTags')return vorbisComments(c.subarray(8),r);
  return r;
}
async function readTags(blob){
  const h=new Uint8Array(await blob.slice(0,12).arrayBuffer());
  if(h[0]===73&&h[1]===68&&h[2]===51)return id3(await blob.slice(0,((h[6]<<21)|(h[7]<<14)|(h[8]<<7)|h[9])+10).arrayBuffer());
  if(h[0]===0x66&&h[1]===0x4c&&h[2]===0x61&&h[3]===0x43)return flacTags(blob);
  if(h[0]===0x4f&&h[1]===0x67&&h[2]===0x67&&h[3]===0x53)return oggTags(blob);
  if(h[4]===0x66&&h[5]===0x74&&h[6]===0x79&&h[7]===0x70)return mp4Tags(blob);
  return {};
}
/* fill a freshly imported song from its embedded tags; leaves it exactly as before when the file has none */
const READ_TAGS_ON_IMPORT=true;
/* album names found in song tags: the song joins the album with that name (an existing one is reused, otherwise a new album is made).
   albTmp holds the name until the song is really added, so a skipped or replaced duplicate never leaves an empty album behind. */
const albTmp=new Map(),tagAlbNew=new Set();let _tpos=0;
function tagAlbumApply(s){
  const r=albTmp.get(s.id);albTmp.delete(s.id);if(!r)return false;
  const n=String(r.n||'').replace(/\0/g,'').replace(/\s+/g,' ').trim().slice(0,80);if(!n||s.album)return false;
  let a=albums.find(x=>nkey(x.name)===nkey(n));
  if(!a){a=newAlbum(n,null,String(r.a||'').replace(/\0/g,'').trim().slice(0,120));tagAlbNew.add(a.id)}
  s.album=a.id;s.pos=Date.now()+(_tpos++);return true;
}
async function dropEmptyTagAlbums(){
  for(const id of [...tagAlbNew]){
    tagAlbNew.delete(id);
    if(songs.some(x=>x.album===id))continue;
    albums=albums.filter(x=>x.id!==id);try{await del('albums',id)}catch(_){}
  }
}
/* Album name found in a file's tags goes where the setting says: Record, Album or nowhere (Settings > Library > Album name in song files) */
const ALBTAG_LBL={off:'Ignored',record:'Record',album:'Album'};
const albTagMode=()=>{const v=LS('tracks-albtag');return v==='off'||v==='album'||v==='record'?v:'record'};
function tagAlbumSet(s,t){
  if(!t||!t.album)return;const m=albTagMode();
  if(m==='record'){const r=normRec(String(t.album).replace(/\0/g,''));if(r)s.rec=r}
  else if(m==='album')albTmp.set(s.id,{n:t.album,a:t.aartist||''});
}
async function albTagSheet(){
  const t=await choose('Album name in song files',[{label:'Save as record',value:'record',ic:'albrec',sel:albTagMode()==='record'},{label:'Create or join an album',value:'album',ic:'albjoin',sel:albTagMode()==='album'},{label:'Ignore it',value:'off',ic:'albskip',sel:albTagMode()==='off'}]);
  if(!t)return;LS('tracks-albtag',t);toast('Album name from files: '+ALBTAG_LBL[t].toLowerCase());
}
/* Settings > Library: read the tags inside the song files again */
function tagRescan(){
  if(!songs.some(s=>s.blob))return toast('No song files on this device to scan');
  const m=albTagMode(),mt=m==='record'?'Goes into the record':m==='album'?'Songs join an album, or one is made':'Turned off in \u201cAlbum name in song files\u201d';
  openOv(`<h3>Rescan song files for tags</h3><p class="dupn" style="margin:2px 6px 10px">Reads the tags stored inside your song files again.</p>
  <label class="pk"><input type="checkbox" id="rs-n" checked><span class="t"><b>Name, artist and featuring</b></span></label>
  <label class="pk"><input type="checkbox" id="rs-a" ${m==='off'?'':'checked'} ${m==='off'?'disabled':''}><span class="t"><b>Album name</b><small>${mt}</small></span></label>
  <label class="pk"><input type="checkbox" id="rs-c"><span class="t"><b>Cover</b></span></label>
  <label class="pk"><input type="checkbox" id="rs-o"><span class="t"><b>Replace what is already filled in</b><small>Off: only empty fields are filled and names stay. On: your own edits are overwritten.</small></span></label>
  <div class="bt"><button type="button" class="pill" id="rs-x">Cancel</button><button type="button" class="pill acc" id="rs-go">Rescan</button></div>`);
  $('#rs-x').onclick=closeOv;$('#ov').onclick=e=>{if(e.target.id==='ov')closeOv()};
  $('#rs-go').onclick=async()=>{
    const o={n:$('#rs-n').checked,a:$('#rs-a').checked&&m!=='off',c:$('#rs-c').checked,r:$('#rs-o').checked};closeOv();
    if(!(o.n||o.a||o.c))return;
    const todo=songs.filter(s=>s.blob),list=[],had=albums.length;tagAlbNew.clear();
    for(let i=0;i<todo.length;i++){
      const s=todo[i];if(i&&i%10===0)toast('Rescanning '+i+' of '+todo.length+'\u2026');
      try{
        const t=await readTags(s.blob);if(!t)continue;
        const prev=uSnapSong(s),sig=()=>JSON.stringify(UE_KEYS.map(k=>s[k]));const b0=sig();
        if(o.n&&(t.title||t.artist||t.artists||t.aartist)){
          const x=songMeta(s.name,t);
          if(o.r){if(t.title&&x.title)s.name=x.title;if(x.artist)s.artist=x.artist;if(x.feat.length)s.feat=x.feat}
          else{if(!s.artist&&x.artist)s.artist=x.artist;if(!featOf(s).length&&x.feat.length)s.feat=x.feat}
          s.feat=featOf(s).filter(f=>!sameArt(f,s.artist||''));
        }
        if(o.a&&t.album){
          if(m==='record'){const r=normRec(String(t.album).replace(/\0/g,''));if(r&&(o.r||!recOf(s)))s.rec=r}
          else if(m==='album'&&(o.r||!s.album)){tagAlbumSet(s,t);if(o.r)s.album=null;tagAlbumApply(s)}
        }
        if(o.c&&t.img&&!s.keepcov&&(o.r||!s.cover)){const c=await makeCover(t.img);if(c){s.cover=c.data;s.ccol=c.color}}
        if(sig()!==b0){await put('songs',s);list.push({id:s.id,prev})}
      }catch(_){}
    }
    tagAlbNew.clear();
    if(!list.length)return toast('Nothing to update');
    uPush('Rescanned tags of '+list.length+(list.length===1?' song':' songs'),'songedits',{list});
    const made=albums.length-had;
    toast(list.length+(list.length===1?' song':' songs')+' updated'+(made>0?' \u00b7 '+made+(made===1?' new album':' new albums'):''));render();
  };
}
async function applyTags(s,f){
  try{
    const t=await readTags(f);
    lyTmp.set(s.id,(t&&t.lyr)||0);
    tagAlbumSet(s,t);
    if(!t||!(t.title||t.artist||t.artists||t.aartist||t.img))return;
    const m=songMeta(s.name,t);
    if(m.title)s.name=m.title;
    s.artist=m.artist||'';
    if(m.feat&&m.feat.length)s.feat=m.feat;
    if(t.img){const c=await makeCover(t.img);if(c){s.cover=c.data;s.ccol=c.color}}
  }catch(e){console.warn('tag read failed',e)}
}
/* tags first, file name ("Artist, Artist - Title") as fallback, "(feat. X)" moved out of the title into featuring */
const FEAT_RE=/\s*[\(\[]\s*(?:feat\.?|ft\.?|featuring|with)\s+([^\)\]]+?)\s*[\)\]]|\s+(?:-\s*)?(?:feat\.?|ft\.?|featuring)\s+(.+)$/i;
/* artist names that contain a comma and must NOT be split into artist + featuring. Built-in list plus your own (Settings > Library > Artist names with a comma) */
const NS_BUILTIN=['Tyler, The Creator','Earth, Wind & Fire','Crosby, Stills, Nash & Young','Crosby, Stills & Nash','Blood, Sweat & Tears','Emerson, Lake & Palmer','Peter, Paul and Mary','Peter, Paul & Mary'];
let nsUser=[];try{const j=JSON.parse(localStorage.getItem('tracks-nosplit')||'[]');if(Array.isArray(j))nsUser=j.filter(x=>typeof x==='string'&&x.trim())}catch(e){}
const nsAll=()=>NS_BUILTIN.concat(nsUser).filter(x=>x.includes(',')).sort((a,b)=>b.length-a.length);
const nsSave=()=>{try{localStorage.setItem('tracks-nosplit',JSON.stringify(nsUser))}catch(e){}};
/* "A feat. B" and "A, B" -> [A, B], except names on the exception list or already known in the library */
function nsSplit(a){
  const KN=new Set();try{knownArts().forEach(x=>KN.add(x.toLowerCase()))}catch(_){}
  const NS=nsAll();
  return String(a||'').split(/\s+(?:feat\.?|ft\.?|featuring)\s+/i).flatMap(p=>{
    if(KN.has(p.trim().toLowerCase()))return [p];
    const tk=[];let q=p;
    for(const n of NS){let i;while((i=q.toLowerCase().indexOf(n.toLowerCase()))>=0){tk.push(q.slice(i,i+n.length));q=q.slice(0,i)+'\u0001'+(tk.length-1)+'\u0002'+q.slice(i+n.length)}}
    return q.split(/\s*,\s*/).map(x=>x.replace(/\u0001(\d+)\u0002/g,(m,k)=>tk[+k]));
  });
}
async function nsSheet(){
  const draw=()=>{
    openOv(`<h3>Artist names with a comma</h3><p class="hint" style="margin:0 0 10px">These names are kept as one artist when you add songs (for example Tyler, The Creator). Any other comma in an artist tag moves the names after it into Featuring.</p>
    <div id="nsch" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${nsUser.length?nsUser.map((x,i)=>`<button type="button" class="chip on fx" data-r="${i}" aria-label="Remove ${esc(x)}">${esc(x)}${ic('close',12)}</button>`).join(''):'<small>No names of your own yet.</small>'}</div>
    <input type="text" id="nsi" maxlength="80" placeholder="Artist name with a comma">
    <div class="bt"><button class="pill" id="nsc">Close</button><button class="pill acc" id="nsa">Add</button></div>`);
    const i=$('#nsi'),add=()=>{const v=i.value.replace(/\s+/g,' ').trim();if(!v)return;if(!v.includes(','))return toast('That name has no comma, so it is never split');if(!nsAll().some(x=>x.toLowerCase()===v.toLowerCase())){nsUser.push(v);nsSave()}draw()};
    $('#nsa').onclick=add;i.onkeydown=e=>{if(e.key==='Enter')add()};$('#nsc').onclick=closeOv;
    $('#nsch').onclick=e=>{const c=e.target.closest('[data-r]');if(!c)return;nsUser.splice(+c.dataset.r,1);nsSave();draw()};
    $('#ov').onclick=e=>{if(e.target.id==='ov')closeOv()};
  };
  draw();
}
function songMeta(base,t){
  const clean=a=>a.map(x=>x.trim()).filter(Boolean);
  let title=(t.title||'').trim(),arts=t.artists?clean(t.artists):clean((t.artist||'').split(/\0|;|(?<!AC)\/(?!DC)/));
  if(!title||!arts.length){
    const i=base.indexOf(' - ');
    if(i>0){if(!arts.length)arts=clean([base.slice(0,i)]);if(!title)title=base.slice(i+3).trim()}
    else if(!title)title=base.trim();
  }
  if(!arts.length&&t.aartist)arts=[t.aartist.trim()];
  arts=clean(arts.flatMap(nsSplit));
  const feat=arts.slice(1);
  title=title.replace(FEAT_RE,(m,a,b)=>{feat.push(...clean((a||b).split(/,|&|\band\b/i)));return ''}).trim()||base;
  const artist=arts[0]||'';
  return {title,artist,feat:feat.filter((x,i)=>!sameArt(x,artist)&&feat.findIndex(y=>sameArt(x,y))===i)};
}
const zBase=n=>n.split('/').pop();
/* ---- Spotify connection (PKCE, no secret; token stays in this browser) ---- */
const SP_ID='';/* optional: paste your Client ID here, otherwise the app asks once */
const SP_SCOPE='playlist-read-private playlist-read-collaborative';
/* the address of this page is the Redirect URI to add in your Spotify dashboard (the Connect dialog shows it). Works on any https host, or http://127.0.0.1 */
const spRedirect=()=>{const u=location.origin+location.pathname.replace(/index\.html$/,'');return(/^https:\/\//.test(u)||/^http:\/\/127\.0\.0\.1(:|\/)/.test(u))?u:''};
const spLS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}return null};
const spCid=()=>SP_ID||spLS('sp-id');
const spConnected=()=>!!(spLS('sp-ref')||(Number(spLS('sp-exp'))>Date.now()&&spLS('sp-tok')));
const spDisconnect=()=>['sp-tok','sp-exp','sp-ref'].forEach(k=>spLS(k,null));
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function spAskId(){return new Promise(res=>{
  openOv(`<h3>Connect Spotify</h3><p class="dupn">In your Spotify developer dashboard, add this Redirect URI to your app, then paste its Client ID.</p>
  <label for="sru">Redirect URI</label><input type="text" id="sru" readonly>
  <label for="sid">Client ID</label><input type="text" id="sid" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Client ID">
  <div class="bt"><button class="pill" id="sx">Cancel</button><button class="pill acc" id="sg">Connect</button></div>`);
  $('#sru').value=spRedirect();$('#sru').onfocus=e=>e.target.select();
  const close=v=>{closeOv();res(v)};
  $('#sx').onclick=()=>close(null);
  $('#sg').onclick=()=>{const v=$('#sid').value.trim();if(!v){$('#sid').focus();return}close(v)};
  $('#ov').onclick=ev=>{if(ev.target.id==='ov')close(null)};
})}
async function spConnect(){
  if(!spRedirect()){openOv(`<h3>Spotify needs a secure address</h3><p class="dupn">Spotify only accepts https addresses (or 127.0.0.1) as a redirect. Open traXz from your own https site, for example GitHub Pages or Netlify, and connect there.</p><div class="bt"><button type="button" class="pill acc" id="spx2">OK</button></div>`);$('#spx2').onclick=closeOv;return}
  let id=spCid();if(!id){id=await spAskId();if(!id)return;spLS('sp-id',id)}
  const ver=b64u(crypto.getRandomValues(new Uint8Array(48))),st=b64u(crypto.getRandomValues(new Uint8Array(12)));
  const chal=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ver)));
  spLS('sp-ver',ver);spLS('sp-state',st);
  location.href='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:id,response_type:'code',redirect_uri:spRedirect(),scope:SP_SCOPE,code_challenge_method:'S256',code_challenge:chal,state:st});
}
async function spToken(body){
  try{
    const r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:spCid(),...body})});
    const j=await r.json();if(!r.ok||!j.access_token)return false;
    spLS('sp-tok',j.access_token);spLS('sp-exp',String(Date.now()+j.expires_in*1000-60000));if(j.refresh_token)spLS('sp-ref',j.refresh_token);
    return true;
  }catch(e){return false}
}
async function spCallback(){
  const q=new URLSearchParams(location.search);if(!q.has('code')&&!q.has('error'))return;
  const code=q.get('code'),ok=q.get('state')&&q.get('state')===spLS('sp-state');
  history.replaceState(null,'',location.pathname);
  if(!code||!ok)return toast('Spotify connection cancelled');
  toast(await spToken({grant_type:'authorization_code',code,redirect_uri:spRedirect(),code_verifier:spLS('sp-ver')})?'Spotify connected. Choose your zip again.':'Could not connect Spotify');
}
async function spGet(url,n=0){
  let t=Number(spLS('sp-exp'))>Date.now()&&spLS('sp-tok');
  if(!t){const ref=spLS('sp-ref');if(ref&&await spToken({grant_type:'refresh_token',refresh_token:ref}))t=spLS('sp-tok')}
  if(!t)throw new Error('auth');
  const r=await fetch(url.startsWith('http')?url:'https://api.spotify.com/v1'+url,{headers:{Authorization:'Bearer '+t}});
  if(r.status===429&&n<2){await new Promise(s=>setTimeout(s,(+r.headers.get('Retry-After')||1)*1000));return spGet(url,n+1)}
  if(!r.ok)throw new Error(r.status);
  return r.json();
}
async function spTracks(id){
  const out=[];let u=`/playlists/${id}/items?limit=100`;
  while(u){
    const j=await spGet(u);
    for(const e of j.items||[]){
      const t=e&&(e.item||e.track);if(!t||!t.name||t.type==='episode'||!Array.isArray(t.artists))continue;
      const im=(t.album&&t.album.images)||[];out.push({name:t.name,artists:t.artists.map(a=>a.name),img:(im[1]||im[0]||{}).url});
    }
    u=j.next;
  }
  return out;
}
const spImgC=new Map();
async function spImg(url){
  if(spImgC.has(url))return spImgC.get(url);
  let c=null;try{const r=await fetch(url);if(r.ok)c=await makeCover(await r.blob())}catch(e){}
  spImgC.set(url,c);return c;
}
/* match a file to the Spotify track it came from: title (exact, or found in the file name) plus artist */
function spMatch(T,used,base,m){
  const bk=nkey(base),mt=nkey(m.title),ma=nkey(m.artist);let best=-1,bs=0;
  T.forEach((t,i)=>{
    if(used.has(i))return;
    const tk=nkey(t.name);if(!tk)return;
    let s=0;
    if(tk===mt||(tk.length>3&&bk.includes(tk)))s=4;
    else if(tk.length>3&&mt.length>3&&(tk.includes(mt)||mt.includes(tk)))s=2;
    if(!s)return;
    if(t.artists.some(a=>{a=nkey(a);return a&&(a===ma||bk.includes(a))}))s+=3;
    if(s>bs){bs=s;best=i}
  });
  return bs>=4?best:-1;
}
/* ---- import dialog ---- */
function zipDialog(dflt,n,numbered,sp){return new Promise(res=>{
  openOv(`<h3>Import Spotify zip</h3><p class="dupn">${n} ${n===1?'song':'songs'} found${numbered?'. Numbered file names set the order':''}.</p>
  <label for="zn">Playlist name</label><input type="text" id="zn" maxlength="80" autocomplete="off">
  ${sp?`<div id="zspw"><label>Match with your Spotify playlist</label><div class="zsp" id="zsp"><div class="zmsg">Loading your playlists\u2026</div></div><button type="button" class="zdis" id="zdc">Disconnect Spotify</button></div>`:''}
  <label class="pk dall" id="zrl"><input type="checkbox" id="zr"><span class="t"><b>Reverse order</b><small>Use this if the playlist comes out upside down</small></span></label>
  <div class="bt"><button class="pill" id="zx">Cancel</button><button class="pill acc" id="zg">Import</button></div>`);
  let sel=null,touched=false;const nm=$('#zn');nm.value=dflt;nm.oninput=()=>{touched=true};
  const close=v=>{closeOv();res(v)};
  $('#zx').onclick=()=>close(null);
  $('#zg').onclick=()=>close({name:nm.value.trim()||dflt,rev:$('#zr').checked&&!(sel&&sel.rd),sp:sel});
  $('#ov').onclick=ev=>{if(ev.target.id==='ov')close(null)};
  if(!sp)return;
  $('#zdc').onclick=()=>{spDisconnect();sel=null;$('#zspw').remove();$('#zrl').style.display='';toast('Spotify disconnected')};
  (async()=>{
    let L=[];
    try{
      let me=null;try{me=await spGet('/me')}catch(e){}
      for(let u='/me/playlists?limit=50',i=0;u&&i<4;i++){const j=await spGet(u);L=L.concat((j.items||[]).filter(Boolean));u=j.next}
      L.forEach(p=>p.rd=!me||!!p.collaborative||!!(p.owner&&p.owner.id===me.id));
    }catch(e){const b=$('#zsp');if(b)b.innerHTML='<div class="zmsg">Could not load your Spotify playlists.</div>';return}
    const box=$('#zsp');if(!box)return;
    if(!L.length){box.innerHTML='<div class="zmsg">No playlists found.</div>';return}
    const paint=()=>{
      box.innerHTML=L.map((p,i)=>{const im=p.images&&p.images[p.images.length-1];return `<button type="button" class="zr${p===sel?' on':''}" data-i="${i}"><span class="zt">${im?`<img src="${esc(im.url)}" alt="">`:''}</span><span class="zn"><b>${esc(p.name)}</b><small>${p.rd?'Order, covers and artists':'Cover only'}</small></span></button>`}).join('');
      const r=$('#zrl');if(r)r.style.display=sel&&sel.rd?'none':'';
    };
    const k=nkey(dflt);
    sel=L.find(p=>nkey(p.name)===k)||L.find(p=>k.length>3&&nkey(p.name).length>3&&(nkey(p.name).includes(k)||k.includes(nkey(p.name))))||null;
    if(sel&&!touched)nm.value=sel.name;
    paint();
    box.onclick=ev=>{const b=ev.target.closest('[data-i]');if(!b)return;const p=L[+b.dataset.i];sel=sel===p?null:p;if(!touched)nm.value=sel?sel.name:dflt;paint()};
  })();
})}
async function importZip(file){
  let ents;try{ents=await zipEntries(file)}catch(e){return toast('Could not read that zip')}
  const ok=x=>!x.dir&&!/(^|\/)(__MACOSX\/|\._)/.test(x.name);
  let aud=ents.filter(x=>ok(x)&&AUD_RE.test(x.name));
  if(!aud.length)return toast('No audio files in that zip');
  /* fallback order (no Spotify): a leading number in the file name wins ("01 - ...", "002. ..."), otherwise the order inside the zip */
  const numRe=/^\s*(\d{1,4})\s*[-._)]\s*\S/,nums=aud.map(x=>{const m=numRe.exec(zBase(x.name));return m?+m[1]:null});
  const numbered=nums.filter(x=>x!=null).length>=aud.length*.8;
  if(numbered)aud=aud.map((x,i)=>({x,k:nums[i]??1e9,i})).sort((a,b)=>a.k-b.k||a.i-b.i).map(o=>o.x);
  const dflt=zBase(file.name).replace(/\.zip$/i,'').trim()||'Spotify playlist';
  const o=await zipDialog(dflt,aud.length,numbered,spConnected());if(!o)return;
  if(o.rev)aud.reverse();
  $('#ov').onclick=null;openOv('<h3>Importing playlist</h3><p class="dupn" id="zp">Starting\u2026</p>');
  /* playlist cover + track list: Spotify first, then a cover/folder image inside the zip */
  const name=o.name;let cov=null,T=null;
  if(o.sp){
    $('#zp').textContent='Reading your Spotify playlist\u2026';
    if(o.sp.images&&o.sp.images[0])cov=await spImg(o.sp.images[0].url);
    if(o.sp.rd){try{T=await spTracks(o.sp.id)}catch(e){toast('Spotify did not share this playlist\u2019s tracks')}}
  }
  if(!cov){
    const im=ents.filter(x=>ok(x)&&/\.(jpe?g|png|webp)$/i.test(x.name)),pick=im.find(x=>/cover|folder|playlist|front|artwork/i.test(zBase(x.name)))||(im.length===1?im[0]:null);
    if(pick){try{cov=await makeCover(await zipRead(file,pick,'image/jpeg'))}catch(e){}}
  }
  const items=[],used=new Set();let added=0,reused=0,failed=0,matched=0;
  for(let i=0;i<aud.length;i++){
    const en=aud[i],bn=zBase(en.name),ext=bn.split('.').pop().toLowerCase();
    const zp=$('#zp');if(zp)zp.textContent=`${i+1} / ${aud.length} \u00b7 ${bn}`;
    try{
      const blob=await zipRead(file,en,AUD_MIME[ext]||'audio/mpeg');
      const t=await readTags(blob).catch(()=>({}));
      const b0=bn.replace(/\.[^.]+$/,''),b1=numbered?b0.replace(/^\s*\d{1,4}\s*[-._)]\s*/,''):b0,m0=songMeta(b1,t);
      let ti=-1;if(T){ti=spMatch(T,used,b1,m0);if(ti>=0){used.add(ti);matched++}}
      const tr=ti>=0?T[ti]:null,m=tr?songMeta(b1,{title:tr.name,artists:tr.artists}):m0;
      const s={id:uid(),name:m.title,artist:m.artist,feat:m.feat,blob,album:null,dur:await getDur(blob),added:Date.now()+i};
      if(!s.dur){failed++;continue}
      const k=ti>=0?ti:1e9+i;
      const ex=songs.find(e=>e.blob&&e.blob.size===blob.size&&Math.abs((e.dur||0)-s.dur)<1)||songs.find(e=>nkey(e.name)===nkey(s.name)&&nkey(e.artist)===nkey(s.artist));
      if(ex){if(!items.some(x=>x.id===ex.id))items.push({id:ex.id,k});reused++;continue}
      let c=null;
      if(t.img)c=await makeCover(t.img);
      if(!c&&tr&&tr.img)c=await spImg(tr.img);
      if(c){s.cover=c.data;s.ccol=c.color}
      tagAlbumSet(s,t);tagAlbumApply(s);
      songs.push(s);await put('songs',s);lySet(s.id,t.lyr||0);items.push({id:s.id,k});added++;
    }catch(e){failed++}
  }
  items.sort((a,b)=>a.k-b.k);const ids=items.map(x=>x.id);
  const pl={id:uid(),name,desc:'',color:null,cover:cov?cov.data:null,folderId:view.pf||null,songs:ids,added:Date.now()};
  playlists.push(pl);await put('playlists',pl);
  closeOv();view.pl=pl.id;render();
  toast([`Imported ${ids.length} ${ids.length===1?'song':'songs'}`,T?`${matched} matched to Spotify`:'',reused?`${reused} already in library`:'',failed?`${failed} failed`:''].filter(Boolean).join(' \u00b7 '));
}
async function startZipImport(){
  if(spConnected())return $('#zi').click();
  const r=await choose('Import Spotify zip',[{label:'Connect Spotify for order and covers',value:'c'},{label:'Continue without Spotify',value:'n'}]);
  if(r==='c')return spConnect();
  if(r==='n')$('#zi').click();
}
$('#zi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)await importZip(f)};
setTimeout(spCallback,400);
$('#fi').onchange=async e=>{
  const fs=[...e.target.files];e.target.value='';
  if(fs.length&&!fs.some(isAudio)&&fs.some(f=>LY_EXT.test(f.name)))return lyMassApply(fs);   /* only lyric files chosen */
  await addFiles(fs);
};
$('#lmi').onchange=e=>{const fs=[...e.target.files];e.target.value='';if(fs.length)lyMassApply(fs)};

/* ===== END 09-import.js ===== */


/* ===== BEGIN 10-actions.js ===== */
/* ===== drag & drop (desktop): audio files, whole folders, and .lrc files ===== */
(()=>{
  const LRC=/\.(lrc|txt)$/i;
  const dz=document.createElement('div');dz.id='dz';dz.setAttribute('aria-hidden','true');
  dz.innerHTML='<div data-z="add">Add to library<span>Songs, folders or .lrc lyric files</span></div><div data-z="rep">Replace audio<span>Each file is matched to a song by name and artist</span></div>';document.body.appendChild(dz);
  let depth=0;
  const hasFiles=e=>!!(e.dataTransfer&&[...(e.dataTransfer.types||[])].includes('Files'));
  const zoneAt=e=>songs.length&&(innerWidth<=640?e.clientY>innerHeight/2:e.clientX>innerWidth/2)?'rep':'add';
  const hot=e=>{const z=zoneAt(e);dz.querySelectorAll('[data-z]').forEach(d=>d.classList.toggle('hot',d.dataset.z===z))};
  const hide=()=>{depth=0;dz.classList.remove('on')};
  const readDir=d=>new Promise(res=>{const r=d.createReader(),out=[];const go=()=>r.readEntries(b=>{if(!b.length)return res(out);out.push(...b);go()},()=>res(out));go()});
  async function walk(en,out,path){
    if(en.isFile){await new Promise(r=>en.file(f=>{try{Object.defineProperty(f,'webkitRelativePath',{value:path+f.name})}catch(_){}out.push(f);r()},()=>r()))}
    else if(en.isDirectory){for(const c of await readDir(en))await walk(c,out,path+en.name+'/')}
  }
  /* only lyric files were dropped: one file with the player open goes to that song; any other drop is matched to songs by file name */
  async function dropLyrics(files){
    if(files.length===1&&$('#full').classList.contains('open')){
      const s=songById(cur);
      if(s)return void await lyApplyFile(files[0],s);
    }
    return lyMassApply(files);
  }
  addEventListener('dragenter',e=>{if(!hasFiles(e))return;e.preventDefault();depth++;dz.classList.toggle('one',!songs.length);dz.classList.add('on');hot(e)});
  addEventListener('dragover',e=>{if(!hasFiles(e))return;e.preventDefault();e.dataTransfer.dropEffect='copy';hot(e)});
  addEventListener('dragleave',e=>{if(!hasFiles(e))return;if(--depth<=0)hide()});
  addEventListener('dragend',hide);addEventListener('blur',hide);
  addEventListener('drop',async e=>{
    if(!hasFiles(e))return;
    e.preventDefault();hide();const zone=zoneAt(e);
    /* entries and files must be grabbed before the first await, the browser clears them afterwards */
    const ents=[...(e.dataTransfer.items||[])].map(i=>i.kind==='file'&&i.webkitGetAsEntry?i.webkitGetAsEntry():null);
    const flat=[...e.dataTransfer.files];
    if($('#ov').classList.contains('open'))return toast('Close the open dialog first');
    let fs=[];
    if(ents.length&&ents.every(Boolean)){toast('Reading files\u2026');for(const en of ents)await walk(en,fs,'')}else fs=flat;
    fs=fs.filter(f=>!/^\._/.test(f.name));
    const aud=fs.filter(isAudio),lrc=fs.filter(f=>LRC.test(f.name));
    if(!aud.length){
      if(lrc.length)return dropLyrics(lrc);
      return toast(fs.length?'Drop audio files, a folder of songs or an .lrc file':'Nothing to add');
    }
    if(zone==='rep')return rfBulk(aud);
    fs.sort((a,b)=>cmp(a.webkitRelativePath||a.name,b.webkitRelativePath||b.name));
    await addFiles(fs);
  });
})();
let dirMode='songs';
$('#di').onchange=async e=>{const fs=[...e.target.files],mode=dirMode;dirMode='songs';e.target.value='';if(!fs.length)return toast('That folder is empty');
  fs.sort((a,b)=>cmp(a.webkitRelativePath||a.name,b.webkitRelativePath||b.name));
  const w=fs.find(f=>f.webkitRelativePath),root=w?w.webkitRelativePath.split('/')[0]:'';
  toast('Scanning folder\u2026');tagAlbNew.clear();const r=await addFiles(fs);
  if(mode!=='songs'&&root&&r)await folderTarget(mode,root,r)};
/* import folder as album / playlist: the folder name becomes the title; an existing one with the same name is reused */
async function folderTarget(mode,name,r){
  const key=nkey(name);
  if(mode==='album'){
    const ids=[...new Set(r.ids)];if(!ids.length)return;
    let a=albums.find(x=>nkey(x.name)===key);if(!a)a=newAlbum(name,view.folder);
    for(const id of ids){const s=songById(id);if(s){s.album=a.id;await put('songs',s)}}
    await dropEmptyTagAlbums();
    view.album=a.id;toast('Album "'+a.name+'" \u00b7 '+ids.length+(ids.length===1?' song':' songs'));render();
  }else{
    const ids=[...new Set(r.ids.concat(r.dups))];if(!ids.length)return;
    let p=playlists.find(x=>nkey(x.name)===key);
    if(!p){p={id:uid(),name,desc:'',color:null,cover:null,folderId:view.pf||null,songs:[],added:Date.now()};playlists.push(p)}
    const have=new Set(p.songs||[]);p.songs=(p.songs||[]).concat(ids.filter(id=>!have.has(id)));await put('playlists',p);
    view.pl=p.id;toast('Playlist "'+p.name+'" \u00b7 '+p.songs.length+(p.songs.length===1?' song':' songs'));render();
  }
}
/* redo the crop of an album cover from its saved original (or from the cover itself when there is none); animated covers only move the animation */
async function albumRecrop(a){
  const mm=a.cmedia&&MED.get(a.cmedia.id);
  if(mm){const cr=await cropSheet(mm.blob,mm.t==='video'?'video':'gif',1,a.cmedia.p||null,false,null,'cover');if(!cr)return;
    if(cr.def)delete a.cmedia.p;else a.cmedia.p=cr.p;await put('albums',a);render();return}
  const og=a.crig&&MED.get(a.crig.id);let src=og&&og.blob;
  if(!src){try{src=await(await fetch(a.cover)).blob()}catch(e){return toast('Could not open that cover')}}
  const cr=await cropSheet(src,'img',1,og&&cropOk(a.cc)?a.cc:null,false,null,'cover');if(!cr)return;
  const b=cr.def?src:await cropBake(src,1,1024,cr),r=b&&await makeCover(b);if(!r)return cvFail('Could not crop that cover');
  a.cover=r.data;a.ccol=r.color;if(og){const c=cropPack(cr);if(c)a.cc=c;else delete a.cc}
  await put('albums',a);render();toast('Cover updated');
}
function makeCover(file){return new Promise(res=>{
  const img=new Image(),u=URL.createObjectURL(file);
  img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=400;const x=c.getContext('2d'),m=Math.min(img.width,img.height);
    x.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,400,400);URL.revokeObjectURL(u);
    let col=null;try{col=dominant(c)}catch(e){}
    res({data:c.toDataURL('image/jpeg',.82),color:col})};
  img.onerror=()=>res(null);img.src=u})}
$('#ci').onchange=async e=>{
  const f=e.target.files[0],a=albums.find(x=>x.id===coverFor);e.target.value='';
  if(!f||!a)return;const r=await makeCoverX(f);if(!r)return cvFail('Could not read that image');
  const ref=r.media?await medSave(r.media):null,old=a.cmedia&&a.cmedia.id,oo=a.crig&&a.crig.id,nr=r.orig?await medSave({blob:r.orig,t:'img'}):null;
  a.cover=r.data;a.ccol=r.color;if(ref)a.cmedia=ref;else delete a.cmedia;if(nr)a.crig=nr;else delete a.crig;if(r.c)a.cc=r.c;else delete a.cc;await put('albums',a);render();medGC([old,oo]);
  an($('#main .ah .cov'),[{opacity:.2,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:380,easing:EASE_OUT});
};

/* actions: songs */
const albFeat=a=>Array.isArray(a.feat)?a.feat.filter(Boolean):[];
const newAlbum=(n,f,artist,feat)=>{const a={id:uid(),name:n,artist:artist||'',feat:(feat||[]).slice(),cover:null,folderId:f||null};albums.push(a);put('albums',a);return a};
function albumForm(title,a,ok){return new Promise(res=>{
  const arts=knownArts(),KA=knownArts(),d={feat:a?albFeat(a).slice():[]};
  openOv(`<h3>${esc(title)}</h3><label for="an">Album name</label><input type="text" id="an" maxlength="80" placeholder="Album name" autocomplete="off"><label for="aa">Artist (optional)</label><input type="text" id="aa" maxlength="80" placeholder="Artist name" list="arl" autocomplete="off"><datalist id="arl">${arts.slice(0,80).map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
  <label for="afi">Featuring (optional)</label><div class="chips wrap" id="afts"></div><div class="ftrow"><input type="text" id="afi" maxlength="120" placeholder="Add a featuring artist" autocomplete="off"><button type="button" class="pill" id="afa">Add</button></div><div class="chips sgl" id="afs"></div>
  <div class="bt"><button class="pill" id="ax">Cancel</button><button class="pill acc" id="as">${ok||'Save'}</button></div>`);
  $('#an').value=a?a.name:'';$('#aa').value=a&&a.artist||'';
  setTimeout(()=>$('#an').focus(),60);
  const fl=()=>{
    $('#afts').style.display=d.feat.length?'':'none';
    $('#afts').innerHTML=d.feat.map((x,i)=>`<button type="button" class="chip on fx" data-r="${i}" aria-label="Remove ${esc(x)}">${esc(x)}${ic('close',12)}</button>`).join('');
    const q=fold($('#afi').value.trim()),ma=$('#aa').value.trim();
    const sg=KA.filter(x=>!sameArt(x,ma)&&!d.feat.some(f=>sameArt(f,x))&&(!q||fold(x).includes(q))).slice(0,300);
    $('#afs').innerHTML=sg.map(x=>`<button type="button" class="chip" data-n="${esc(x)}">${esc(x)}</button>`).join('');
    $('#afs').style.display=sg.length?'':'none';
  };
  const addF=v=>{v=(v||'').replace(/\s+/g,' ').trim();if(v&&!d.feat.some(f=>sameArt(f,v))&&!sameArt(v,$('#aa').value.trim()))d.feat.push(v);$('#afi').value='';fl()};
  $('#afa').onclick=()=>addF($('#afi').value);
  $('#afi').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addF($('#afi').value)}};
  $('#afi').oninput=fl;$('#aa').oninput=fl;
  $('#afts').onclick=e=>{const c=e.target.closest('[data-r]');if(!c)return;d.feat.splice(+c.dataset.r,1);fl()};
  $('#afs').onclick=e=>{const c=e.target.closest('[data-n]');if(c)addF(c.dataset.n)};
  fl();
  const done=v=>{closeOv();res(v)};
  const go=()=>{const n=$('#an').value.trim();if(!n){$('#an').focus();return}
    const pend=($('#afi').value||'').replace(/\s+/g,' ').trim();if(pend&&!d.feat.some(f=>sameArt(f,pend)))d.feat.push(pend);
    const ar=$('#aa').value.trim();done({name:n,artist:ar,feat:d.feat.filter(x=>!sameArt(x,ar))})};
  $('#ax').onclick=()=>done(null);$('#as').onclick=go;
  $('#an').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#aa').focus()}};
  $('#aa').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#afi').focus()}};
  $('#ov').onclick=e=>{if(e.target.id==='ov')done(null)};
})}
async function moveSong(s){
  const opts=albums.map(a=>({label:a.name,value:a.id,sel:a.id===s.album,cov:a}));opts.push({label:'New album',value:'__new',plus:true});
  const t=await choose('Add to album',opts),pa=s.album||null;
  if(t==='__new'){const f=await albumForm('New album',null,'Create');if(f){const a=newAlbum(f.name,null,f.artist,f.feat);s.album=a.id;s.pos=Date.now();await put('songs',s)}}
  else if(t){s.album=t;s.pos=Date.now();await put('songs',s)}
  uAlbMoved(s,pa);
}
function editSong(s){return new Promise(res=>{
  const d={keep:!!s.keepcov,cover:s.cover||null,ccol:s.ccol||null,color:s.color||null,feat:featOf(s).slice(),cmedia:s.cmedia||null,cm:null},cur0=albumOf(s);
  const thumb=()=>{const w=$('#dkw');if(w){w.style.display=d.cover?'':'none';$('#dkp').classList.toggle('on',!!d.keep)}{const fb=$('#dfc');if(fb){const has=!!(d.cover||d.cmedia||d.cm);fb.style.display=has?'none':'';if(has){const p=$('#dfp');if(p)p.hidden=true}}}return cover({cover:d.cover,name:s.name||'?',cmedia:d.cm||d.cmedia},undefined,true)};
  openOv(`<h3>Song details</h3><div class="cvrow"><div class="thumb" id="dt">${thumb()}</div><div class="cvb"><button class="pill" id="dp">Import cover</button><button class="pill" id="dmk">Make cover</button><button class="pill" id="dfc"${(d.cover||d.cmedia)?' style="display:none"':''}>Find cover</button><button class="pill" id="dr">Remove cover</button></div></div>
  <div class="fcf" id="dfp" hidden></div>
  <div id="dkw" style="display:none;margin:2px 0 6px"><button type="button" class="chip" id="dkp">Keep this cover when the song is in an album</button></div>
  <label for="dn">Name</label><input type="text" id="dn" maxlength="120"><label for="da">Artist</label><input type="text" id="da" maxlength="120">
  <label for="dfi">Featuring (optional)</label><div class="chips wrap" id="fts"></div><div class="ftrow"><input type="text" id="dfi" maxlength="120" placeholder="Add a featuring artist" autocomplete="off"><button type="button" class="pill" id="dfa">Add</button></div><div class="chips sgl" id="fsg"></div>
  <label for="dl">Album (type your own or pick one)</label><input type="text" id="dl" maxlength="80" placeholder="No album"><div class="chips" id="chips">${albums.map(a=>`<button type="button" class="chip" data-n="${esc(a.name)}">${esc(a.name)}</button>`).join('')}</div>
  <label for="drc">Record (use either Album or Record, not both)</label><input type="text" id="drc" maxlength="80" placeholder="No record"><div class="chips" id="rchips">${knownRecs().map(r=>`<button type="button" class="chip" data-n="${esc(r)}">${esc(r)}</button>`).join('')}</div>
  <label>Color</label><div class="sw" id="scw"><button type="button" class="swb auto" data-c="" aria-label="Automatic color">${ic('close',14)}</button>${PAL.map(c=>`<button type="button" class="swb" data-c="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('')}<label class="swc" aria-label="Custom color"><input type="color" id="scc">${ic('palette',16)}</label></div>
  <label>Audio</label><div class="dact"><button type="button" id="drf"><span class="dai">${ic('swaph',20)}</span><span class="dtx"><b>Replace audio</b><small>Swap in a better file</small></span></button><button type="button" id="dtm"><span class="dai">${ic('cut',20)}</span><span class="dtx"><b>Trim &amp; loop</b><small>Cut, repeat or join parts</small></span></button></div>
  <div class="bt"><button class="pill" id="dc">Cancel</button><button class="pill acc" id="ds">Save</button></div>`);
  $('#dn').value=s.name;$('#da').value=s.artist||'';$('#dl').value=cur0?cur0.name:'';$('#drc').value=cur0?'':recOf(s);/* only one: a song with an album shows no record here */
  {const rm=()=>{const v=$('#drc').value.trim().toLowerCase();document.querySelectorAll('#rchips .chip').forEach(c=>c.classList.toggle('on',c.dataset.n.toLowerCase()===v))};rm();$('#drc').oninput=()=>{rm();if($('#drc').value.trim()){$('#dl').value='';$('#dl').dispatchEvent(new Event('input'))}};$('#rchips').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;$('#drc').value=c.dataset.n;$('#dl').value='';$('#dl').dispatchEvent(new Event('input'));rm()}}
  const KA=knownArts();
  const fl=()=>{
    $('#fts').style.display=d.feat.length?'':'none';
    $('#fts').innerHTML=d.feat.map((x,i)=>`<button type="button" class="chip on fx" data-r="${i}" aria-label="Remove ${esc(x)}">${esc(x)}${ic('close',12)}</button>`).join('');
    const q=fold($('#dfi').value.trim()),ma=$('#da').value.trim();
    const sg=KA.filter(x=>!sameArt(x,ma)&&!d.feat.some(f=>sameArt(f,x))&&(!q||fold(x).includes(q))).slice(0,300);
    $('#fsg').innerHTML=sg.map(x=>`<button type="button" class="chip" data-n="${esc(x)}">${esc(x)}</button>`).join('');
    $('#fsg').style.display=sg.length?'':'none';
  };
  const addF=v=>{v=(v||'').replace(/\s+/g,' ').trim();if(v&&!d.feat.some(f=>sameArt(f,v))&&!sameArt(v,$('#da').value.trim()))d.feat.push(v);$('#dfi').value='';fl()};
  $('#dfa').onclick=()=>addF($('#dfi').value);
  $('#dfi').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addF($('#dfi').value)}};
  $('#dfi').oninput=fl;$('#da').oninput=fl;
  $('#fts').onclick=e=>{const c=e.target.closest('[data-r]');if(!c)return;d.feat.splice(+c.dataset.r,1);fl()};
  $('#fsg').onclick=e=>{const c=e.target.closest('[data-n]');if(c)addF(c.dataset.n)};
  fl();
  const mark=()=>{const v=$('#dl').value.trim().toLowerCase();document.querySelectorAll('#chips .chip').forEach(c=>c.classList.toggle('on',c.dataset.n.toLowerCase()===v))};mark();
  $('#dl').oninput=()=>{mark();if($('#dl').value.trim()){const r=$('#drc');if(r.value){r.value='';r.dispatchEvent(new Event('input'))}}};
  $('#scc').value=/^#[0-9a-f]{6}$/i.test(d.color||'')?d.color:'#ff5a36';
  const smark=()=>{document.querySelectorAll('#scw .swb').forEach(b=>b.classList.toggle('on',(b.dataset.c||'').toLowerCase()===(d.color||'').toLowerCase()));$('#scw .swc').classList.toggle('on',!!d.color&&!PAL.some(c=>c.toLowerCase()===d.color.toLowerCase()))};smark();
  $('#scw').onclick=e=>{const b=e.target.closest('.swb');if(!b)return;d.color=b.dataset.c||null;smark()};
  $('#scc').oninput=e=>{d.color=e.target.value;smark()};
  $('#chips').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;$('#dl').value=c.dataset.n;$('#dl').dispatchEvent(new Event('input'))};
  const close=v=>{document.removeEventListener('paste',onPaste,true);closeOv();res(v)};
  $('#dp').onclick=()=>$('#si').click();
  $('#dmk').onclick=async()=>{const f=await covMaker({title:$('#dn').value,sub:$('#da').value,color:d.color});if(!f)return;const r=await makeCover(f);if(!r)return cvFail('Could not make the cover');d.cover=r.data;d.ccol=r.color;d.keep=true;d.cm=null;d.cmedia=null;$('#dt').innerHTML=thumb()};
  $('#dr').onclick=()=>{d.cover=null;d.ccol=null;d.cm=null;d.cmedia=null;$('#dt').innerHTML=thumb()};
  /* a copied picture (Copy image on Genius or anywhere): Ctrl+V while Song details is open, or the Paste image button */
  const pasteImg=async blob=>{
    if(!blob)return toast('There is no picture on the clipboard');
    const im=await makeCover(new File([blob],'cover.png',{type:blob.type||'image/png'}));
    if(!$('#dfp'))return;
    if(!im)return toast('Could not read that picture');
    d.cover=im.data;d.ccol=im.color;d.keep=true;d.cm=null;d.cmedia=null;$('#dt').innerHTML=thumb();$('#dfp').hidden=true;toast('Cover added. Tap Save to keep it');
  };
  const pasteBtn=async()=>{
    try{
      if(!navigator.clipboard||!navigator.clipboard.read)return toast('Press Ctrl+V to paste the picture');
      for(const it of await navigator.clipboard.read()){const ty=it.types.find(x=>/^image\//i.test(x));if(ty)return pasteImg(await it.getType(ty))}
      toast('There is no picture on the clipboard');
    }catch(_){toast('Could not read the clipboard. Press Ctrl+V instead')}
  };
  const onPaste=e=>{
    if(!$('#dfp')){document.removeEventListener('paste',onPaste,true);return}
    const fs=[...((e.clipboardData&&e.clipboardData.items)||[])].filter(x=>x.kind==='file'&&/^image\//i.test(x.type));
    if(!fs.length)return;/* plain text (an address, a name) pastes as usual */
    e.preventDefault();pasteImg(fs[0].getAsFile());
  };
  document.addEventListener('paste',onPaste,true);
  $('#dfc').onclick=async()=>{
    const p=$('#dfp');if(!p)return;
    if(!p.hidden){p.hidden=true;return}
    const nm=$('#dn').value.trim()||s.name,ar=$('#da').value.trim(),gen=()=>`<div class="fcr"><button type="button" class="pill" data-g="1">${ic('search',16)}Search covers in Genius</button><button type="button" class="pill" data-pi="1">${ic('image',16)}Paste image</button></div><div class="fcu"><input type="text" id="dfu" inputmode="url" placeholder="Paste the image address (https://\u2026)" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Image address"><button type="button" class="pill" data-u="1">Use</button></div><small>Found a cover on Genius? Right-click it and choose Copy image, then tap Paste image (or press Ctrl+V). Or choose Copy image address, paste it above and tap Use.</small>`;
    const kept=(p.querySelector('#dfu')||{}).value||'';/* keep what was typed when the panel is redrawn */
    const draw=h=>{const v=(p.querySelector('#dfu')||{}).value;p.innerHTML=h;const i=p.querySelector('#dfu');if(i)i.value=v!=null?v:kept};
    p.hidden=false;draw('<small>Looking for covers for \u201c'+esc((ar?ar+' \u2013 ':'')+nm)+'\u201d\u2026</small>'+gen());
    const tok=p._t=(p._t||0)+1;
    let r={c:[]};
    const take=im=>{d.cover=im.data;d.ccol=im.color;d.keep=true;d.cm=null;d.cmedia=null;$('#dt').innerHTML=thumb();p.hidden=true;toast('Cover added. Tap Save to keep it')};
    /* the image address: download that picture and use it as the cover */
    const useUrl=async()=>{
      const inp=p.querySelector('#dfu');if(!inp)return;
      let u=(inp.value||'').trim();
      if(!u)return toast('Paste an image address first');
      if(!/^https?:\/\//i.test(u)){if(/^[\w-]+(\.[\w-]+)+\//.test(u))u='https://'+u;else return toast('That is not a web address')}
      try{new URL(u)}catch(_){return toast('That is not a web address')}
      if(navigator.onLine===false)return toast('You are offline');
      const bt=p.querySelector('[data-u]');if(bt){bt.disabled=true;bt.textContent='\u2026'}
      let im=null,why='';
      try{
        const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),15000);
        try{const rs=await fetch(u,{signal:ctl.signal});if(!rs.ok)why='http';else{const bl=await rs.blob();if(bl.type&&!/^image\//i.test(bl.type))why='type';else im=await makeCover(new File([bl],'cover.jpg',{type:bl.type||'image/jpeg'}))}}finally{clearTimeout(tm)}
      }catch(_){why='cors'}
      if(!$('#dfp'))return;
      if(bt){bt.disabled=false;bt.textContent='Use'}
      if(!im)return toast(why==='type'?'That address is a web page, not a picture. Use Copy image address':why==='cors'?'That site does not let the app download it. Save the picture and use Import cover':'Could not download that picture');
      take(im);
    };
    p.onclick=async e=>{
      if(e.target.closest('[data-g]')){geniusOpen(nm,ar);return}
      if(e.target.closest('[data-u]')){useUrl();return}
      if(e.target.closest('[data-pi]')){pasteBtn();return}
      const b=e.target.closest('.fcs');if(!b||b.classList.contains('ld'))return;
      const c=r.c[+b.dataset.i];if(!c)return;
      b.classList.add('ld');
      const im=await omImg(c.u);
      if(!$('#dfp')){return}
      b.classList.remove('ld');
      if(!im)return toast('Could not download that cover');
      take(im);
    };
    p.onkeydown=e=>{if(e.key==='Enter'&&e.target.id==='dfu'){e.preventDefault();e.stopPropagation();useUrl()}};
    if(navigator.onLine===false)r={c:[],off:1};else r=await fcSearch(nm,ar);
    if(!$('#dfp')||p._t!==tok)return;
    const msg=r.off?'You are offline. You can still search on Genius when you are back online.':r.err&&!r.c.length?'Could not reach iTunes Search.':!r.c.length?'No cover found automatically for this song.':'Tap a cover to use it.';
    draw((r.c.length?`<div class="fcg">${r.c.map((x,i)=>`<button type="button" class="fcs" data-i="${i}" title="${esc(x.l)}" aria-label="Use this cover: ${esc(x.l)}"><img src="${esc(x.t)}" alt="" loading="lazy"></button>`).join('')}</div>`:'')+'<small>'+msg+(r.c.length?' Suggestions come from iTunes Search, which is sent the title and artist.':'')+'</small>'+gen());
  };
  $('#si').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=await makeCoverX(f);if(!r)return cvFail('Could not read that image');d.cover=r.data;d.ccol=r.color;d.keep=true;d.cm=mdPrev(r);d.cmedia=null;$('#dt').innerHTML=thumb()};
  $('#dkp').onclick=()=>{d.keep=!d.keep;$('#dt').innerHTML=thumb()};
  $('#dc').onclick=()=>close();
  $('#drf').onclick=()=>{close();replaceAudio(s)};
  $('#dtm').onclick=()=>{close();trimSheet(s)};
  $('#ds').onclick=async()=>{
    const uPrev=uSnapSong(s);
    s.name=$('#dn').value.trim()||s.name;s.artist=$('#da').value.trim();
    {const pend=($('#dfi').value||'').replace(/\s+/g,' ').trim();if(pend&&!d.feat.some(f=>sameArt(f,pend)))d.feat.push(pend)}
    s.feat=d.feat.filter(x=>!sameArt(x,s.artist));
    const an_=$('#dl').value.trim();let nb=null;
    if(an_){const ex=albums.find(a=>a.name.toLowerCase()===an_.toLowerCase());nb=ex?ex.id:newAlbum(an_).id}
    if(nb!==(s.album||null)){s.album=nb;s.pos=Date.now()}
    {const rc=nb?'':normRec($('#drc').value);if(rc)s.rec=rc;else delete s.rec}/* an album wins: a song has an album or a record, not both */
    const old=s.cmedia&&s.cmedia.id,ref=await medCommit(d);s.cover=d.cover;s.ccol=d.ccol;s.color=d.color;if(d.keep&&d.cover)s.keepcov=true;else delete s.keepcov;if(ref)s.cmedia=ref;else delete s.cmedia;await put('songs',s);uSongEdited(uPrev,s);if(cur===s.id)setSession(s);close();medGC([old]);
  };
  $('#ov').onclick=e=>{if(e.target.id==='ov')close()};
})}
async function songMenu(id,plId){
  const s=songById(id);if(!s)return;
  const pl0=plId?plGet(plId):null;
  const items=[];
  if(LIKE.on)items.push({label:s.liked?'Remove from Liked Songs':'Add to Liked Songs',value:'like',ic:s.liked?'likeOn':'likeOff'});
  items.push({label:'Add to playlist',value:'toplaylist',ic:'addpl'});items.push({label:'Add to album',value:'move',ic:'album'});
  items[0].head='Add to';
  items.push({label:'Play next',value:'next',ic:'next',head:'Queue',gap:1});items.push({label:'Add to queue',value:'queue',ic:'qm'});
  const abG=s.album?albums.find(x=>x.id===s.album):null,recG=recOf(s);
  /* "Go to" has its own section: it no longer sits under QUEUE */
  if(recG)items.push({label:'Go to '+recG,value:'gorec',ic:'goto',head:'Browse',gap:1});
  if(abG)items.push({label:'Go to '+abG.name,value:'goalb',ic:'goto',head:recG?null:'Browse',gap:!recG});
  const cvT=!s.cover?null:pl0&&!pl0.sys?{o:pl0,st:'playlists',w:'playlist'}:(view.tab==='albums'&&view.album&&albums.find(x=>x.id===view.album)?{o:albums.find(x=>x.id===view.album),st:'albums',w:'album'}:null);
  const mg=[];
  if(pl0&&!pl0.sys)mg.push({label:'Remove from this playlist',value:'plrm',ic:'minus'});
  if(s.album)mg.push({label:'Remove from album',value:'unalbum',ic:'unalb'});
  if(cvT)mg.push({label:'Use as '+cvT.w+' cover',value:'usecover',ic:'album'});
  if(mg.length){mg[0].head='Manage';mg[0].gap=1;mg.forEach(x=>items.push(x))}
  items.push({label:'Share',value:'sharelink',ic:'share',row:'se',gap:1});items.push({label:'Export',value:'share',ic:'plist',row:'se'});
  items.push({label:'Edit details',value:'edit',ic:'pencil',row:'ed',iconOnly:true,gap:1});items.push({label:'Replace audio file',value:'replacefile',ic:'swaph',row:'ed',iconOnly:true});items.push({label:'Trim & loop',value:'trim',ic:'cut',row:'ed',iconOnly:true});items.push({label:'Sync lyrics',value:'lyedit',ic:'mic',row:'ed',iconOnly:true});
  items.push({label:pl0?'Delete from library':'Delete song',value:'delete',danger:true,ic:'trash',gap:1});
  const r=await choose(s.name,items);
  if(r==='like')await toggleLike(id);
  if(r==='next')qadd(id,true);
  if(r==='queue')qadd(id,false);
  if(r==='usecover'&&cvT){const old=cvT.o.cmedia&&cvT.o.cmedia.id;cvT.o.cover=s.cover;if(cvT.st==='albums')cvT.o.ccol=s.ccol||null;if(s.cmedia)cvT.o.cmedia=Object.assign({},s.cmedia);else delete cvT.o.cmedia;await put(cvT.st,cvT.o);toast('Updated '+cvT.w+' cover');medGC([old])}
  if(r==='edit')await editSong(s);
  if(r==='replacefile')replaceAudio(s);
  if(r==='trim')trimSheet(s);
  if(r==='lyedit')lsOpen(id);
  if(r==='gorec'||r==='goalb'){if($('#full').classList.contains('open'))closeFull();if(qOpen)closeQ();closeSearch();selMode=false;selSet.clear();view.folder=null;view.artist=null;if(r==='gorec'){view.tab='songs';view.album=null;view.rec=recOf(s)}else{view.tab='albums';view.rec=null;view.album=s.album}return render()}
  if(r==='share')exportSong(s);
  if(r==='sharelink')shareSong(s);
  if(r==='move')await moveSong(s);
  if(r==='unalbum'){
    const ab=albums.find(x=>x.id===s.album);
    if(!await confirmBox('Remove from album?','\u201c'+esc(s.name)+'\u201d will be taken out of '+(ab?'\u201c'+esc(ab.name)+'\u201d':'its album')+'. The song stays in your library.','Remove'))return;
    const prev=s.album;s.album=null;await put('songs',s);
    uPush('Removed "'+s.name+'" from its album','alb',{prev:[[id,prev]]});toast('Removed from album. Undo is in Settings')}
  if(r==='toplaylist')await addToPlaylist([id]);
  if(r==='plrm'&&pl0){
    if(!await confirmBox('Remove from playlist?','\u201c'+esc(s.name)+'\u201d will be taken out of \u201c'+esc(pl0.name)+'\u201d. The song stays in your library.','Remove'))return;
    await rowOut(id);const old=(pl0.songs||[]).slice(),pid=pl0.id;pl0.songs=old.filter(x=>x!==id);await put('playlists',pl0);
    uPush('Removed "'+s.name+'" from "'+pl0.name+'"','plset',{pid,old});toast('Removed from '+pl0.name+'. Undo is in Settings')}
  if(r==='delete'){
    if(!await confirmBox('Delete \u201c'+esc(s.name)+'\u201d?','It will be removed from your library, playlists and the queue. You can undo it from Settings for the next 30 days.','Delete'))return;
    await rowOut(id);
    const sn=snapSongs([id]);await dropSongs([id]);
    uPush('Deleted song "'+s.name+'"','songs',{sn});toast('Deleted. Undo is in Settings');
  }
  render();
}
function pickSheet(title,cand,onAdd){
  const sel=new Set();
  openOv(`<h3>${esc(title)}</h3><div class="pkh"><input type="text" id="pks" placeholder="Search songs" autocomplete="off"><button class="pill" id="pka">All</button></div><div class="pl pc" id="pkl"></div><div class="bt"><button class="pill" id="pkc">Cancel</button><button class="pill acc" id="pko" disabled>Add</button></div>`);
  const L=$('#pkl'),B=$('#pko'),F=()=>{const q=fold($('#pks').value.trim());return q?cand.filter(s=>fold(s.name+' '+artOf(s)).includes(q)):cand};
  const cnt=()=>{B.disabled=!sel.size;B.textContent=sel.size?'Add '+sel.size:'Add'};
  const draw=()=>{const l=F();L.innerHTML=l.length?l.map(s=>`<div class="pr" data-id="${s.id}"><span class="ck ${sel.has(s.id)?'on':''}">${sel.has(s.id)?ic('check',14):''}</span><span class="pn">${esc(s.name)}</span><small>${esc(artOf(s))}</small></div>`).join(''):'<div class="dupn">No matches</div>';cnt()};
  draw();
  L.onclick=e=>{const r=e.target.closest('.pr');if(!r)return;const id=r.dataset.id;sel.has(id)?sel.delete(id):sel.add(id);const on=sel.has(id),ck=r.querySelector('.ck');ck.classList.toggle('on',on);ck.innerHTML=on?ic('check',14):'';cnt()};
  $('#pks').oninput=draw;
  $('#pka').onclick=()=>{const l=F();l.every(s=>sel.has(s.id))?l.forEach(s=>sel.delete(s.id)):l.forEach(s=>sel.add(s.id));draw()};
  $('#pkc').onclick=()=>closeOv();
  $('#pko').onclick=()=>{const ids=[...sel];closeOv();if(ids.length)onAdd(ids)};
}
function pickSongs(albumId){
  const cand=songs.filter(s=>s.album!==albumId),a=albums.find(x=>x.id===albumId);
  if(!cand.length)return toast('No other songs in your library');
  pickSheet('Add to '+(a?a.name:'album'),cand,async ids=>{let t=Date.now();const prev=[];for(const id of ids){const s=songById(id);if(s){prev.push([id,s.album||null]);s.album=albumId;s.pos=t++;await put('songs',s)}}if(prev.length)uPush('Added '+prev.length+(prev.length===1?' song':' songs')+' to "'+(a?a.name:'album')+'"','alb',{prev});toast(`Added ${ids.length} ${ids.length===1?'song':'songs'}`);render()});
}
async function addAllElsewhere(ids){
  if(!ids.length)return toast('No songs to add');
  const n=ids.length,t=await choose('Add '+n+(n===1?' song':' songs')+' to',[{label:'A playlist',value:'pl',ic:'plist'},{label:'Another album',value:'al',ic:'album'},{label:'Queue',value:'q',ic:'qm'}]);
  if(t==='pl')await addToPlaylist(ids);
  else if(t==='al')await bulkAlbum(ids);
  else if(t==='q')qaddMany(ids,false);
  render();
}

/* reorder albums/playlists inside a folder */
function reorderSheet(P){
  const fid=P?view.pf:view.folder,items=P?playlists:albums,st=P?'playlists':'albums';
  let list=items.filter(x=>(x.folderId||null)===fid).sort(byOrd);if(list.length<2)return toast('Nothing to reorder');
  openOv(`<h3>Reorder ${P?'playlists':'albums'}</h3><p class="dupn" style="margin-bottom:6px">Drag the handle or use the arrows.</p><div id="rolist"></div><div class="bt"><button class="pill acc" id="rod">Done</button></div>`);
  const L=$('#rolist');
  const draw=()=>{L.innerHTML=list.map((x,i)=>`<div class="rord" data-id="${x.id}"><span class="th">${P?plCover(x):cover(x)}</span><span class="nm">${esc(x.name)}</span><button class="mv" data-d="-1" ${i===0?'disabled':''} aria-label="Move up">${ic('up',20)}</button><button class="mv" data-d="1" ${i===list.length-1?'disabled':''} aria-label="Move down" style="transform:rotate(180deg)">${ic('up',20)}</button><span class="hd" aria-label="Drag">${ic('reorder',22)}</span></div>`).join('')};
  const save=async()=>{for(let i=0;i<list.length;i++){list[i].ord=i;await put(st,list[i])}};
  draw();
  L.onclick=async e=>{const b=e.target.closest('.mv');if(!b||b.disabled)return;const id=b.closest('.rord').dataset.id,i=list.findIndex(x=>x.id===id),j=i+ +b.dataset.d;if(j<0||j>=list.length)return;[list[i],list[j]]=[list[j],list[i]];draw();await save()};
  let dg=null;
  L.onpointerdown=e=>{const h=e.target.closest('.hd');if(!h)return;e.preventDefault();dg=h.closest('.rord');dg.classList.add('dragging');try{L.setPointerCapture(e.pointerId)}catch(_){}};
  L.onpointermove=e=>{if(!dg)return;const t=document.elementFromPoint(e.clientX,e.clientY),o=t&&t.closest?t.closest('.rord'):null;if(!o||o===dg||o.parentNode!==L)return;const k=[...L.children];k.indexOf(dg)<k.indexOf(o)?o.after(dg):o.before(dg)};
  const up=async()=>{if(!dg)return;dg.classList.remove('dragging');dg=null;const ids=[...L.children].map(r=>r.dataset.id);list=ids.map(id=>list.find(x=>x.id===id));draw();await save()};
  L.onpointerup=up;L.onpointercancel=up;
  $('#rod').onclick=()=>{closeOv();render()};
  $('#ov').onclick=e=>{if(e.target.id==='ov'){closeOv();render()}};
}
/* actions: folders */
function folderForm(f,P){return new Promise(res=>{
  const isNew=!f,d={name:f?f.name:'',color:f?f.color:PAL[(P?pfolders:folders).length%PAL.length],cover:f&&f.cover||null,cmedia:f&&f.cmedia||null,cm:null,op:f&&f.copac!=null?f.copac:1};
  openOv(`<h3>${isNew?'New folder':'Customize folder'}</h3><label for="fn">Name</label><input type="text" id="fn" maxlength="60" placeholder="Folder name"><label>Accent color</label>
  <div class="sw" id="sw">${PAL.map(c=>`<button type="button" class="swb" data-c="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('')}<label class="swc" aria-label="Custom color"><input type="color" id="fcc">${ic('palette',16)}</label></div>
  <label>Cover</label><div class="fcrow"><div class="fpv" id="fpv"></div><div class="fcb"><button type="button" class="pill" id="fca"></button><button type="button" class="pill" id="fcr">Delete cover</button><input type="file" id="fci" accept="image/*,video/*" hidden><div class="fop" id="fop"><span>Opacity</span><input type="range" class="rng" id="fco" min="0" max="100"><b id="fcv"></b></div></div></div>
  <div class="bt">${isNew?'':'<button class="pill mr" id="fd">Delete</button>'}<button class="pill" id="fx">Cancel</button><button class="pill acc" id="fs">Save</button></div>`);
  $('#fn').value=d.name;
  const pv=()=>{$('#fpv').innerHTML=folderTile({id:f?f.id:'',color:d.color,cover:d.cover,cmedia:d.cm||d.cmedia,copac:d.op},P);$('#fca').textContent=d.cover?'Change cover':'Add cover';$('#fcr').style.display=d.cover?'':'none';$('#fop').classList.toggle('off',!d.cover);const o=Math.round(d.op*100);$('#fco').value=o;$('#fco').style.setProperty('--p',o+'%');$('#fcv').textContent=o+'%'};
  $('#fca').onclick=()=>$('#fci').click();
  $('#fci').onchange=async e=>{const fl=e.target.files[0];e.target.value='';if(!fl)return;const r=await makeCoverX(fl);if(!r)return cvFail('Could not read that image');d.cover=r.data;d.cm=mdPrev(r);d.cmedia=null;pv()};
  $('#fcr').onclick=()=>{d.cover=null;d.cm=null;d.cmedia=null;pv()};
  $('#fco').oninput=e=>{d.op=e.target.value/100;pv()};$('#fcc').value=/^#[0-9a-f]{6}$/i.test(d.color)?d.color:'#ff5a36';
  const mark=()=>{document.querySelectorAll('#sw .swb').forEach(b=>b.classList.toggle('on',b.dataset.c.toLowerCase()===d.color.toLowerCase()));$('#sw .swc').classList.toggle('on',!PAL.some(c=>c.toLowerCase()===d.color.toLowerCase()));pv()};mark();
  $('#sw').onclick=e=>{const b=e.target.closest('.swb');if(!b)return;d.color=b.dataset.c;mark()};
  $('#fcc').oninput=e=>{d.color=e.target.value;mark()};
  const close=v=>{closeOv();res(v)};
  $('#fx').onclick=()=>close();
  $('#fs').onclick=async()=>{
    d.name=$('#fn').value.trim()||'Untitled folder';
    const ref=await medCommit(d);
    if(isNew){const nf={id:uid(),name:d.name,color:d.color,cover:d.cover,copac:d.op};if(ref)nf.cmedia=ref;(P?pfolders:folders).push(nf);await put(P?'pfolders':'folders',nf);close(nf)}
    else{const old=f.cmedia&&f.cmedia.id;f.name=d.name;f.color=d.color;f.cover=d.cover;f.copac=d.op;if(ref)f.cmedia=ref;else delete f.cmedia;await put(P?'pfolders':'folders',f);close(f);medGC([old])}
  };
  if(!isNew)$('#fd').onclick=async()=>{
    closeOv();
    const r=await choose('Delete "'+f.name+'"?',[{label:P?'Delete folder, keep playlists':'Delete folder, keep albums',value:1,danger:true}]);
    if(r)await delFolderP(f,P);
    res(null);
  };
  $('#ov').onclick=e=>{if(e.target.id==='ov')close()};
})}

/* ===== playlists: songs are referenced by id, so adding to a playlist never removes them from their album ===== */
const plSongs=id=>{const p=plGet(id);if(!p)return [];const m=new Map(songs.map(s=>[s.id,s]));return (p.songs||[]).map(i=>m.get(i)).filter(Boolean)};
const mcell=sc=>{
  if(safeImg(sc.cover))return `<img src="${safeImg(sc.cover)}" alt="" loading="lazy" decoding="async">`;
  const n=sc.name||'?',h=hue(n),bg=sc.color?`linear-gradient(160deg,rgba(255,255,255,.2),rgba(0,0,0,.3)),${sc.color}`:`linear-gradient(135deg,hsl(${h} 60% 45%),hsl(${(h+50)%360} 65% 30%))`;
  return `<i class="pmc" style="background:${bg}">${esc(n.trim().charAt(0).toUpperCase())}</i>`;
};
function plCover(p,live){
  if(p.cover)return cover({cover:p.cover,name:p.name,cmedia:p.cmedia},undefined,live);
  if(!p.color){
    const l=plSongs(p.id);
    if(l.length){
      const seen=new Set(),u=[];
      for(const s of l){const sc=songCover(s),k=sc.id||((sc.cover?sc.cover.length+sc.cover.slice(-30):'')+'|'+sc.name+'|'+(sc.color||''));if(!seen.has(k)){seen.add(k);u.push(sc)}}
      if(u.length>=4)return `<div class="cov pm"><div class="pmos">${u.slice(0,4).map(mcell).join('')}</div></div>`;
      return cover(u[0],l[0].name);
    }
  }
  return cover({name:p.name,color:p.color});
}
const pfoldCard=f=>{const n=playlists.filter(p=>p.folderId===f.id).length;return `<div class="fcard" data-fid="${f.id}"><button class="card" data-act="openpf" data-id="${f.id}">${folderTile(f,true)}<b>${esc(f.name)}</b><span>${n} ${n===1?'playlist':'playlists'}</span></button><button class="fm" data-act="pfmenu" data-id="${f.id}" aria-label="Folder options">${ic('dots',22)}</button></div>`};
function renderPlaylists(m){
  if(rotOn)rotBuild();
  if(view.pl&&plGet(view.pl))return renderPlaylist(m);
  const inF=view.pf?pfolders.find(f=>f.id===view.pf):null;
  const list=playlists.filter(p=>(p.folderId||null)===(inF?inF.id:null)).sort(byOrd);
  if(!inF)$('#fb').innerHTML=szBar(list.length);
  if(inF)$('#fb').innerHTML=fbar('Playlists',inF.name,`${list.length} ${list.length===1?'playlist':'playlists'}`,fszBtns()+`<span class="ftl">`+gBtn(list.length)+`<button class="ab" data-act="fmore" aria-haspopup="dialog" aria-label="More folder options" title="More">${ic('dots',22)}</button></span>`);
  let h=gridOpen()+(inF||!LIKE.on?'':likedCard())+(inF||!rotOn?'':rotCard())+(inF?'':pfolders.map(pfoldCard).join(''))+
    list.map(p=>{const n=plSongs(p.id).length;return `<div class="acard${gMode&&gSet.has(p.id)?' gon':''}" data-gid="${p.id}">${gMode?`<span class="gck">${gSet.has(p.id)?ic('check',15):''}</span>`:''}<button class="card" data-act="openpl" data-id="${p.id}">${plCover(p)}<b>${esc(p.name)}</b><span>${n} ${n===1?'song':'songs'}</span></button><button class="alm" data-act="plcard" data-id="${p.id}" aria-label="Playlist options">${ic('dots',20)}</button></div>`}).join('')+'</div>';
  if(!list.length&&(inF||!pfolders.length)&&!((rotOn||LIKE.on)&&!inF))h+=`<div class="empty">${inF?'This folder is empty.<br>Click + to create a playlist here.':'No playlists yet.<br>Click + to create a playlist or a folder.<br>Songs you add stay in their albums.'}</div>`;
  m.innerHTML=h;
}
function renderPlaylist(m){
  const p=plGet(view.pl),list=plSongs(p.id),tot=list.reduce((n,s)=>n+effDur(s),0);
  $('#fb').innerHTML=`<div class="abar"><button class="back" data-act="back" aria-label="Back">${ic('arrow',26)}</button><div class="abtns">${p.sys?'':`<button class="ab" data-act="pladd" data-id="${p.id}" aria-label="Add songs" title="Add songs">${ic('addpl',22)}</button>`}<button class="ab" data-act="plqueue" data-id="${p.id}" aria-label="Add playlist to queue" title="Add playlist to queue">${ic('qm',21)}</button>${p.sys?'':`<button class="ab${selMode?' acc':''}" data-act="select" aria-label="Select songs" title="Select songs">${ic('sel',21)}</button>`}<button class="ab" data-act="plmenu" data-id="${p.id}" aria-label="More options" title="More">${ic('dots',22)}</button></div></div>`;
  m.innerHTML=`<div class="acv">${plCover(p,true)}</div>
  <div class="at"><h2>${esc(p.name)}</h2><button class="ib sh" data-act="plshuf" data-id="${p.id}" aria-label="Shuffle play">${ic('shuffle',22)}</button><button class="pbig" data-act="plplay" data-id="${p.id}" aria-label="Play">${ic('play',26)}</button></div>
  <p class="am">${[list.length+(list.length===1?' track':' tracks'),tot?Math.max(1,Math.round(tot/60))+' min':''].filter(Boolean).join(' \u00b7 ')}</p>${p.desc?`<p class="am" style="margin-top:-8px">${esc(p.desc)}</p>`:''}`+
    '<div class="rl">'+(list.length?list.map((s,i)=>rowHtml(s,i,true)).join(''):(p.sys?(p.id===LIKEID?'<div class="empty">No liked songs yet.<br>Click the heart on a song to add it here.</div>':'<div class="empty">Nothing here yet.<br>Songs you play often will show up in Rotation on their own.</div>'):'<div class="empty">This playlist is empty.<br>Use the add songs button, or choose Add to playlist on any song.</div>'))+'</div>';
}
function plForm(p,fid){return new Promise(res=>{
  const isNew=!p,d={color:p?p.color||null:null,cover:p?p.cover||null:null,cmedia:p&&p.cmedia||null,cm:null};
  openOv(`<h3>${isNew?'New playlist':'Customize playlist'}</h3><div class="cvrow"><div class="thumb" id="lpt"></div><div class="cvb"><button type="button" class="pill" id="lpc"></button><button type="button" class="pill" id="lpm">Make cover</button><button type="button" class="pill" id="lpp">Crop and position</button><button type="button" class="pill" id="lpr">Remove cover</button></div></div>
  <label for="lpn">Name</label><input type="text" id="lpn" maxlength="80" placeholder="Playlist name" autocomplete="off">
  <label for="lpd">Description (optional)</label><input type="text" id="lpd" maxlength="140" placeholder="What is this playlist for?" autocomplete="off">
  <label>Color (automatic uses your songs' covers)</label><div class="sw" id="lpw"><button type="button" class="swb auto" data-c="" aria-label="Automatic color">${ic('close',14)}</button>${PAL.map(c=>`<button type="button" class="swb" data-c="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('')}<label class="swc" aria-label="Custom color"><input type="color" id="lpk">${ic('palette',16)}</label></div>
  <div class="bt">${isNew?'':'<button class="pill mr" id="lpx">Delete</button>'}<button class="pill" id="lpq">Cancel</button><button class="pill acc" id="lps">Save</button></div>`);
  $('#lpn').value=p?p.name:'';$('#lpd').value=p&&p.desc||'';
  $('#lpk').value=/^#[0-9a-f]{6}$/i.test(d.color||'')?d.color:'#ff5a36';
  const pv=()=>{$('#lpt').innerHTML=plCover({id:p?p.id:'__new',name:$('#lpn').value.trim()||'Playlist',color:d.color,cover:d.cover,cmedia:d.cm||d.cmedia},true);$('#lpc').textContent=d.cover?'Change cover':'Import cover';$('#lpr').style.display=d.cover?'':'none';$('#lpp').style.display=d.cover&&!d.cm&&!d.cmedia?'':'none'};
  const mark=()=>{document.querySelectorAll('#lpw .swb').forEach(b=>b.classList.toggle('on',(b.dataset.c||'').toLowerCase()===(d.color||'').toLowerCase()));$('#lpw .swc').classList.toggle('on',!!d.color&&!PAL.some(c=>c.toLowerCase()===d.color.toLowerCase()));pv()};mark();
  $('#lpw').onclick=e=>{const b=e.target.closest('.swb');if(!b)return;d.color=b.dataset.c||null;mark()};
  $('#lpk').oninput=e=>{d.color=e.target.value;mark()};
  $('#lpn').oninput=pv;
  $('#lpc').onclick=()=>$('#pi').click();
  $('#lpm').onclick=async()=>{const f=await covMaker({title:$('#lpn').value,sub:'',color:d.color});if(!f)return;const r=await makeCover(f);if(!r)return cvFail('Could not make the cover');d.cover=r.data;d.orig=null;d.cm=null;d.cmedia=null;pv()};
  $('#lpr').onclick=()=>{d.cover=null;d.orig=null;d.cm=null;d.cmedia=null;pv()};
  $('#lpp').onclick=async()=>{let src=d.orig;if(!src){try{src=await(await fetch(d.cover)).blob()}catch(e){return toast('Could not open that cover')}}
    const cr=await cropSheet(src,'img',1,d.orig?d.oc:null,false,null,'cover');if(!cr)return;const b=cr.def?src:await cropBake(src,1,1024,cr),r=b&&await makeCover(b);if(!r)return cvFail('Could not crop that cover');d.cover=r.data;if(d.orig)d.oc=cropPack(cr);pv()};
  $('#pi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=await makeCoverX(f);if(!r)return cvFail('Could not read that image');d.cover=r.data;d.orig=r.orig||null;d.oc=r.c||null;d.cm=mdPrev(r);d.cmedia=null;pv()};
  const close=v=>{closeOv();res(v)};
  $('#lpq').onclick=()=>close(null);
  $('#lps').onclick=async()=>{
    const name=$('#lpn').value.trim()||'Untitled playlist',desc=$('#lpd').value.trim();
    const ref=await medCommit(d);
    if(isNew){const np={id:uid(),name,desc,color:d.color,cover:d.cover,folderId:fid||null,songs:[],added:Date.now()};if(ref)np.cmedia=ref;playlists.push(np);await put('playlists',np);close(np)}
    else{const old=p.cmedia&&p.cmedia.id;p.name=name;p.desc=desc;p.color=d.color;p.cover=d.cover;if(ref)p.cmedia=ref;else delete p.cmedia;await put('playlists',p);close(p);medGC([old])}
  };
  if(!isNew)$('#lpx').onclick=async()=>{closeOv();await plDelete(p);res(null)};
  $('#lpn').onkeydown=e=>{if(e.key==='Enter')$('#lps').click()};
  $('#ov').onclick=e=>{if(e.target.id==='ov')close(null)};
  setTimeout(()=>{const i=$('#lpn');i.focus();i.select()},60);
})}
async function addToPlaylist(ids){
  ids=ids.filter(id=>songs.some(s=>s.id===id));if(!ids.length)return false;
  const opts=playlists.map(p=>{const f=p.folderId?pfolders.find(x=>x.id===p.folderId):null;return {label:(f?f.name+' \u00b7 ':'')+p.name,value:p.id,pl:p}});
  opts.push({label:'New playlist',value:'__new',plus:true});
  const t=await choose(ids.length===1?'Add to playlist':'Add '+ids.length+' songs to playlist',opts);
  if(!t)return false;
  let p;
  if(t==='__new'){p=await plForm(null,null);if(!p)return false}else p=playlists.find(x=>x.id===t);
  if(!p)return false;
  const have=new Set(p.songs||[]);let n=0;p.songs=p.songs||[];
  for(const id of ids)if(!have.has(id)){p.songs.push(id);have.add(id);n++}
  if(n)await put('playlists',p);
  toast(n?`Added ${n} ${n===1?'song':'songs'} to ${p.name}`:'Already in '+p.name);
  return true;
}
function pickForPlaylist(pid){
  const p=playlists.find(x=>x.id===pid);if(!p)return;
  const have=new Set(p.songs||[]),cand=songs.filter(s=>!have.has(s.id));
  if(!cand.length)return toast(songs.length?'All your songs are already here':'No songs in your library');
  pickSheet('Add to '+p.name,cand,async ids=>{p.songs=(p.songs||[]).concat(ids.filter(id=>!have.has(id)));await put('playlists',p);toast(`Added ${ids.length} ${ids.length===1?'song':'songs'}`);render()});
}
async function plMove(p){
  const opts=[{label:'No folder',value:'__none',sel:!p.folderId}].concat(pfolders.map(f=>({label:f.name,value:f.id,sel:f.id===p.folderId})));opts.push({label:'New folder',value:'__new'});
  const r=await choose('Move to folder',opts);
  if(r==='__new'){const f=await folderForm(null,true);if(f){p.folderId=f.id;await put('playlists',p)}}
  else if(r==='__none'){p.folderId=null;await put('playlists',p)}
  else if(r){p.folderId=r;await put('playlists',p)}
}
/* ---- confirm box and library undo ----
   Every delete / remove below records how to put things back. Settings has an Undo button that replays the newest entry.
   The history is kept on this device (a local 'trash' store, never synced or backed up): the last 10 steps, for 30 days, even after closing the app. */
function confirmBox(title,msg,ok){return new Promise(res=>{
  openOv(`<h3>${esc(title)}</h3><p class="dupn" style="margin:2px 6px 14px">${msg}</p><div class="bt"><button type="button" class="pill" id="cfc">Cancel</button><button type="button" class="pill dgr" id="cfo">${esc(ok||'Remove')}</button></div>`);
  const done=v=>{closeOv();res(v)};
  $('#cfc').onclick=()=>done(false);$('#cfo').onclick=()=>done(true);
  $('#ov').onclick=e=>{if(e.target.id==='ov')done(false)};
})}
const uHist=[],U_MAX=10,U_DAYS=30;
const UE_KEYS=['name','artist','feat','album','pos','rec','cover','ccol','color','keepcov'];
function uSnapSong(s){const p={};UE_KEYS.forEach(k=>{if(s[k]!==undefined)p[k]=Array.isArray(s[k])?s[k].slice():s[k]});if(s.cmedia)p.cmedia=JSON.parse(JSON.stringify(s.cmedia));return p}
function uSongEdited(prev,s){
  const same=k=>JSON.stringify(prev[k])===JSON.stringify(s[k]);
  if(UE_KEYS.every(same)&&same('cmedia'))return;
  const was=prev.name||s.name;
  uPush(s.name!==was?'Renamed \"'+was+'\" to \"'+s.name+'\"':'Edited details of \"'+s.name+'\"','songedit',{id:s.id,prev});
}
function uAlbMoved(s,pa){
  if((s.album||null)===(pa||null))return;
  const al=albums.find(a=>a.id===s.album);
  uPush(al?'Moved \"'+s.name+'\" to \"'+al.name+'\"':'Removed \"'+s.name+'\" from its album','alb',{prev:[[s.id,pa||null]]});
}
const uAgo=ts=>{const m=Math.round((Date.now()-ts)/6e4);if(m<1)return 'Just now';if(m<60)return m+' min ago';const h=Math.round(m/60);if(h<24)return h+(h===1?' hour ago':' hours ago');const d=Math.round(h/24);return d+(d===1?' day ago':' days ago')};
/* every undo step is plain data + a kind, so it can be saved and still work after a restart */
const UKIND={
  songs:async d=>{await restoreSongs(d.sn)},
  songedit:async d=>{
    const x=songById(d.id);if(!x)return;const p=d.prev;
    UE_KEYS.forEach(k=>{if(k in p)x[k]=Array.isArray(p[k])?p[k].slice():p[k];else delete x[k]});
    if(p.cmedia){if(MED.get(p.cmedia.id))x.cmedia=p.cmedia}else delete x.cmedia;
    await put('songs',x);try{if(cur===x.id)setSession(x)}catch(_){}
  },
  songedits:async d=>{for(const e of d.list)await UKIND.songedit(e)},
  plset:async d=>{const p=playlists.find(x=>x.id===d.pid);if(p){p.songs=d.old;await put('playlists',p)}},
  alb:async d=>{for(const [id,a] of d.prev){const x=songById(id);if(x){x.album=a;await put('songs',x)}}},
  pldel:async d=>{untomb('playlists',d.pc.id);if(!playlists.some(x=>x.id===d.pc.id))playlists.push(d.pc);await put('playlists',d.pc);if(d.sn)await restoreSongs(d.sn)},
  albdel:async d=>{untomb('albums',d.ac.id);if(!albums.some(x=>x.id===d.ac.id))albums.push(d.ac);await put('albums',d.ac);if(d.sn)await restoreSongs(d.sn);else for(const sid of d.ids){const x=songById(sid);if(x){x.album=d.ac.id;await put('songs',x)}}}
};
const uTrashPut=e=>{try{tx('trash','readwrite',s=>s.put(e))}catch(_){}};
const uTrashDel=id=>{try{tx('trash','readwrite',s=>s.delete(id))}catch(_){}};
function uPush(label,kind,data){
  const e={id:'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),ts:Date.now(),label,kind,data};
  uHist.push(e);while(uHist.length>U_MAX)uTrashDel(uHist.shift().id);
  uTrashPut(e);uPaint();
}
async function uTrashLoad(){
  const all=(await tx('trash','readonly',s=>s.getAll()))||[],now=Date.now(),keep=[];
  for(const e of all){if(!e||!e.id)continue;if(!UKIND[e.kind]||now-e.ts>U_DAYS*864e5){uTrashDel(e.id);continue}keep.push(e)}
  keep.sort((a,b)=>a.ts-b.ts);while(keep.length>U_MAX)uTrashDel(keep.shift().id);
  uHist.splice(0,uHist.length,...keep);uPaint();
}
function uPaint(){
  const top=uHist[uHist.length-1];
  document.querySelectorAll('[data-uundo]').forEach(b=>{b.disabled=!top;b.title=top?'Undo: '+top.label:'Nothing to undo'});
  const l=document.getElementById('st-ulab');if(l)l.textContent=top?top.label+(uHist.length>1?' ('+uHist.length+' steps)':''):'Nothing to undo';
  try{uHistPaint()}catch(_){}
}
async function uUndo(){
  const x=uHist.pop();uPaint();if(!x)return toast('Nothing to undo');
  try{await UKIND[x.kind](x.data);uTrashDel(x.id);toast('Undone: '+x.label)}catch(e){uHist.push(x);toast('Could not undo')}
  uPaint();try{render()}catch(_){}
}
/* Settings > Change history: the list of recorded changes (newest first). Going back to a step undoes it and every change made after it. */
function uHistPaint(){
  const L=document.getElementById('uhl');if(!L)return;
  L.innerHTML=uHist.length?uHist.slice().reverse().map((e,i)=>`<div class="srow uhr"><span class="st"><b>${esc(e.label)}</b><small>${uAgo(e.ts)}${i===0?' \u00b7 newest':''}</small></span><button type="button" class="pill${i===0?'':' acc'}" data-ug="${esc(e.id)}">${i===0?'Undo':'Go back here'}</button></div>`).join(''):'<p class="dupn" style="margin:10px 4px">No changes to go back to yet. Deleting, removing or editing songs shows up here.</p>';
  const c=document.getElementById('uhc');if(c)c.disabled=!uHist.length;
}
function uHistSheet(){
  openOv(`<h3>Change history</h3><p class="dupn" style="margin:2px 6px 10px">Going back to a step undoes it and everything changed after it. Only the last ${U_MAX} changes are kept, for ${U_DAYS} days, on this device.</p><div class="scd" id="uhl"></div><div class="bt"><button type="button" class="pill mr" id="uhc">Clear history</button><button type="button" class="pill acc" id="uhd">Done</button></div>`);
  const sh=$('#ov .sheet');if(!sh)return;
  uHistPaint();
  sh.onclick=async e=>{
    if(e.target.closest('#uhd')){closeOv();return}
    if(e.target.closest('#uhc')){
      if(!uHist.length)return;
      if(!await confirmBox('Clear history?','The recorded changes are removed from this device. Deleted songs in the history cannot be restored afterwards.','Clear')){uHistSheet();return}
      uHist.splice(0).forEach(x=>uTrashDel(x.id));uPaint();uHistSheet();return}
    const g=e.target.closest('[data-ug]');if(!g)return;
    const id=g.dataset.ug,i=uHist.findIndex(x=>x.id===id);if(i<0)return;
    const n=uHist.length-i;
    if(n>1&&!await confirmBox('Go back '+n+' steps?','This undoes \u201c'+uHist[i].label+'\u201d and the '+(n-1)+(n===2?' change':' changes')+' made after it.','Go back')){uHistSheet();return}
    await uGoTo(id);uHistSheet();
  };
}
async function uGoTo(id){
  const i=uHist.findIndex(x=>x.id===id);if(i<0)return;
  const want=uHist.length-i;let done=0,last='';
  while(uHist.length>i){
    const x=uHist[uHist.length-1];
    try{await UKIND[x.kind](x.data);uHist.pop();uTrashDel(x.id);done++;last=x.label}catch(err){toast('Could not undo \u201c'+x.label+'\u201d');break}
  }
  uPaint();try{render()}catch(_){}
  if(done&&done===want)toast(done===1?'Undone: '+last:'Went back '+done+' steps');
}
const untomb=(st,id)=>{const t=tomb();if(t[st+':'+id]){delete t[st+':'+id];LS('tracks-tomb',JSON.stringify(t))}};
function snapSongs(ids){
  const set=new Set(ids);
  return {songs:songs.filter(x=>set.has(x.id)),pls:playlists.filter(p=>(p.songs||[]).some(i=>set.has(i))).map(p=>({id:p.id,songs:p.songs.slice()}))};
}
async function restoreSongs(sn){
  for(const x of sn.songs)if(!songs.some(y=>y.id===x.id)){untomb('songs',x.id);songs.push(x);await put('songs',x)}
  for(const o of sn.pls){const p=playlists.find(y=>y.id===o.id);if(p){p.songs=o.songs.slice();await put('playlists',p)}}
}
async function dropSongs(ids){
  const set=new Set(ids);
  for(const id of ids)await del('songs',id);
  await purgePl(ids);
  songs=songs.filter(x=>!set.has(x.id));queue=queue.filter(x=>!set.has(x));upNext=upNext.filter(x=>!set.has(x));
  if(set.has(cur)){au.pause();au.removeAttribute('src');cur=null;closeFull()}
}
async function plDelete(p){
  const ids=(p.songs||[]).filter(i=>songById(i)),n=ids.length;
  const opts=[{label:'Delete playlist, keep songs',value:'keep',danger:true}];
  if(n&&!p.sys)opts.push({label:'Delete playlist and its '+n+(n===1?' song':' songs'),value:'all',danger:true});
  const r=await choose('Delete "'+p.name+'"?',opts);
  if(!r)return;
  if(r==='all'&&!await confirmBox('Delete '+n+(n===1?' song':' songs')+' too?','This removes '+(n===1?'the song':'these songs')+' from your library, from other playlists and from the queue. You can undo it from Settings for the next 30 days.','Delete all'))return;
  const pc=Object.assign({},p,{songs:(p.songs||[]).slice()}),sn=r==='all'?snapSongs(ids):null;
  playlists=playlists.filter(x=>x.id!==p.id);await del('playlists',p.id);
  if(view.pl===p.id){view.pl=null;view.pf=p.folderId||null}
  if(sn)await dropSongs(ids);
  uPush(r==='all'?'Deleted playlist "'+p.name+'" and its songs':'Deleted playlist "'+p.name+'"','pldel',{pc,sn});
  toast(r==='all'?'Deleted playlist and songs. Undo is in Settings':'Deleted playlist. Undo is in Settings');
}
async function plMenu(id,card){
  const p=plGet(id);if(!p)return;
  if(p.sys){const q=await choose(p.name,[{label:'Mix',value:'mix',ic:'shuffle'},{label:'Export playlist',value:'exppl',ic:'plist'}]);if(q==='exppl')exportColl('playlist',p);if(q==='mix')mxList('pl:'+id,p.name);return}
  const r=await choose(p.name,[{label:'Customize',value:'c'},{label:'Add songs',value:'add'},{label:'Move to folder',value:'mv'},{label:'Add all songs elsewhere',value:'else',ic:'addpl'},{label:'Share playlist',value:'shareplaylist',ic:'share'},{label:'Mix',value:'mix',ic:'shuffle'},{label:'Export playlist',value:'exppl',ic:'plist'},{label:pinOn('pl:'+id)?'Unpin from bar':'Pin to bar',value:'pinplaylist'},...(card?[]:[{label:'Sleep timer',value:'sleep',ic:'clock'}]),{label:'Delete playlist',value:'d',danger:true}]);
  if(r==='mix'){mxList('pl:'+id,p.name);return}
  if(r==='c')await plForm(p);
  if(r==='add')pickForPlaylist(id);
  if(r==='mv')await plMove(p);
  if(r==='else')await addAllElsewhere(plSongs(id).map(s=>s.id));
  if(r==='sleep')await sleepMenu();
  if(r==='exppl'){exportColl('playlist',p);return}
  if(r==='shareplaylist'){shareColl('playlist',p);return}
  if(r==='pinplaylist'){pinToggle('pl:'+id);return}
  if(r==='d')await plDelete(p);
  render();
}
async function delFolderP(f,P){
  const items=P?playlists:albums,st=P?'playlists':'albums';
  for(const a of items)if(a.folderId===f.id){a.folderId=null;await put(st,a)}
  if(P){pfolders=pfolders.filter(x=>x.id!==f.id);await del('pfolders',f.id);if(view.pf===f.id)view.pf=null}
  else{folders=folders.filter(x=>x.id!==f.id);await del('folders',f.id);if(view.folder===f.id)view.folder=null}
}
async function purgePl(ids){
  const set=new Set(ids);
  for(const p of playlists)if((p.songs||[]).some(id=>set.has(id))){p.songs=p.songs.filter(id=>!set.has(id));await put('playlists',p)}
}


/* ===== END 10-actions.js ===== */


/* ===== BEGIN 11-gestures.js ===== */
/* search and filter */
function openSearch(){
  const sb=$('#sb');if(sb.classList.contains('open'))return;
  const w=$('#tb').clientWidth-40;$('#tb').classList.add('so');sb.classList.add('open');
  an(sb,[{width:'44px'},{width:w+'px'}],{duration:320,easing:EASE_OUT});$('#sq').focus();
}
function closeSearch(){
  const sb=$('#sb');if(!sb.classList.contains('open'))return;
  clearTimeout(sqT);$('#sq').value='';view.q='';$('#sq').blur();
  const a=an(sb,[{width:sb.offsetWidth+'px'},{width:'44px'}],{duration:260,easing:EASE,fill:'forwards'});
  const fin=()=>{sb.classList.remove('open');$('#tb').classList.remove('so');if(a)a.cancel()};
  if(a)a.onfinish=fin;else fin();
  render();
}

/* long press (750 ms) to reorder songs inside an album */
let noClick=0,hold=null,drag=null;
function cancelHold(){if(hold){clearTimeout(hold.t);hold=null}}
function renumber(){[...document.querySelectorAll('#main .row')].forEach((r,i)=>{const n=r.querySelector('.n');if(n)n.textContent=i+1})}
function place(x,y){
  const t=document.elementFromPoint(x,y),row=t&&t.closest?t.closest('.row'):null;
  if(row&&row!==drag.el&&row.parentNode===drag.el.parentNode){
    const r=row.getBoundingClientRect();
    const all=[...document.querySelectorAll('#main .row')],tops=all.map(q=>q.getBoundingClientRect().top);
    if(y<r.top+r.height/2)row.parentNode.insertBefore(drag.el,row);else row.parentNode.insertBefore(drag.el,row.nextSibling);
    all.forEach((q,i)=>{const d=tops[i]-q.getBoundingClientRect().top;if(!d)return;const isD=q===drag.el;an(q,[{transform:'translateY('+d+'px)'+(isD?' scale(1.02)':'')},{transform:isD?'scale(1.02)':'none'}],{duration:230,easing:EASE})});
    renumber();
  }
}
function startDrag(){
  if(!hold)return;
  drag={el:hold.el,x:hold.x,y:hold.y};hold=null;
  drag.el.classList.add('drag');
  if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}
  drag.iv=setInterval(()=>{
    const m=$('#main');
    if(drag.y<150)m.scrollTop-=10;else if(drag.y>innerHeight-240)m.scrollTop+=10;else return;
    place(drag.x,drag.y);
  },16);
}
function endDrag(){
  cancelHold();
  if(!drag)return;
  clearInterval(drag.iv);drag.el.classList.remove('drag');drag=null;noClick=Date.now()+500;
  if(view.tab==='playlists'&&view.pl){const p=playlists.find(x=>x.id===view.pl);if(p){const ids=[...document.querySelectorAll('#main .row')].map(r=>r.dataset.id);p.songs=ids.concat((p.songs||[]).filter(id=>!ids.includes(id)));put('playlists',p)}}
  else [...document.querySelectorAll('#main .row')].forEach((r,i)=>{const s=songById(r.dataset.id);if(s){s.pos=i;put('songs',s)}});
  toast('Order saved');
}
$('#main').addEventListener('pointerdown',e=>{
  if(selMode||view.pl===ROTID||view.pl===LIKEID||!(view.album||(view.tab==='playlists'&&view.pl))||e.target.closest('.k'))return;
  const el=e.target.closest('.row');if(!el)return;
  cancelHold();
  hold={el,x:e.clientX,y:e.clientY,t:setTimeout(startDrag,750)};
});
$('#main').addEventListener('contextmenu',e=>{if(e.target.closest('.row'))e.preventDefault()});
window.addEventListener('pointermove',e=>{
  if(hold&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>10)cancelHold();
  if(!drag)return;
  drag.x=e.clientX;drag.y=e.clientY;place(drag.x,drag.y);
});
window.addEventListener('pointerup',endDrag);
window.addEventListener('pointercancel',endDrag);
document.addEventListener('touchmove',e=>{if((drag||ad)&&e.cancelable)e.preventDefault()},{passive:false});
/* Block Android pull-to-refresh: cancel downward swipes when the touched scroller is already at the top */
(()=>{let y0=0,sc=null;
const scroller=el=>{for(;el&&el!==document.documentElement;el=el.parentElement){
  if(el.scrollHeight>el.clientHeight+1){const o=getComputedStyle(el).overflowY;if(o==='auto'||o==='scroll')return el}}
  return null};
document.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;y0=e.touches[0].clientY;sc=scroller(e.target)},{passive:true});
document.addEventListener('touchmove',e=>{
  const dy=e.touches[0].clientY-y0;
  if(dy>0&&(!sc||sc.scrollTop<=0)&&e.cancelable)e.preventDefault();
},{passive:false});})();

/* swipe and hold to select many songs: hold a row (or drag from its checkbox), then slide up or down */
let ds=null;
const dsRows=()=>{flushRows();return [...document.querySelectorAll('#main .row[data-act="selrow"]')]};
function dsSet(r,on){if(selSet.has(r.dataset.id)===on)return;on?selSet.add(r.dataset.id):selSet.delete(r.dataset.id);const ck=r.querySelector('.ck');if(ck){ck.classList.toggle('on',on);ck.innerHTML=on?ic('check',14):''}}
function dsIndex(y){const R=ds.rows;let best=0,bd=1e9;for(let i=0;i<R.length;i++){const b=R[i].getBoundingClientRect();if(y>=b.top&&y<=b.bottom)return i;const d=Math.min(Math.abs(y-b.top),Math.abs(y-b.bottom));if(d<bd){bd=d;best=i}}return best}
function dsApply(){const i=dsIndex(ds.y),lo=Math.min(ds.a,i),hi=Math.max(ds.a,i);ds.rows.forEach((r,k)=>dsSet(r,k>=lo&&k<=hi?ds.mode:ds.base.has(r.dataset.id)));updateBar()}
function dsStart(){if(!ds||ds.on)return;ds.rows=dsRows();ds.a=ds.rows.indexOf(ds.row);if(ds.a<0){ds=null;return}ds.on=true;ds.base=new Set(selSet);ds.mode=!selSet.has(ds.row.dataset.id);dsApply();if(navigator.vibrate)navigator.vibrate(12);ds.raf=requestAnimationFrame(dsTick)}
function dsTick(){if(!ds||!ds.on)return;const m=$('#main').getBoundingClientRect(),bot=$('#selbar').getBoundingClientRect().top-24;let v=0;if(ds.y<m.top+80)v=-Math.min(18,(m.top+80-ds.y)/4+1);else if(ds.y>bot)v=Math.min(18,(ds.y-bot)/4+1);if(v){$('#main').scrollTop+=v;dsApply()}ds.raf=requestAnimationFrame(dsTick)}
function dsEnd(){if(!ds)return;clearTimeout(ds.t);cancelAnimationFrame(ds.raf);if(ds.on)noClick=Date.now()+350;ds=null}
$('#main').addEventListener('pointerdown',e=>{
  if(!selMode||e.target.closest('.k'))return;
  const row=e.target.closest('.row[data-act="selrow"]');if(!row)return;
  dsEnd();ds={row,sx:e.clientX,sy:e.clientY,y:e.clientY,on:false,fromCk:!!e.target.closest('.n'),t:setTimeout(dsStart,280)};
});
window.addEventListener('pointermove',e=>{
  if(!ds)return;ds.y=e.clientY;
  if(!ds.on&&Math.hypot(e.clientX-ds.sx,e.clientY-ds.sy)>7){if(ds.fromCk)dsStart();else{dsEnd();return}}
  if(ds&&ds.on)dsApply();
});
window.addEventListener('pointerup',dsEnd);window.addEventListener('pointercancel',dsEnd);
document.addEventListener('touchmove',e=>{if(ds&&ds.on&&e.cancelable)e.preventDefault()},{passive:false});
$('#main').addEventListener('contextmenu',e=>{if(selMode)e.preventDefault()});

/* swipe a song row to the right to add it to the queue (Spotify style): the row follows the finger, an accent strip with the queue icon
   shows behind it, and letting go past the threshold adds the song and snaps the row back. Swipes that start elsewhere still switch tabs. */
let rsw=null;
(()=>{
  const THR=72,MAXX=150,m=$('#main');
  const blocked=()=>selMode||drag||ad||ds||$('#ov').classList.contains('open')||$('#full').classList.contains('open')||qOpen;
  const soft=d=>d<=THR?d:Math.min(MAXX,THR+(d-THR)*.35);
  const clean=row=>{row.style.transition='';row.style.transform='';row.classList.remove('rsw','hit');const q=row.querySelector(':scope>.qsi');if(q)q.remove()};
  function back(row){
    if(RM.matches){clean(row);return}
    row.style.transition='transform .28s cubic-bezier(.22,.8,.24,1)';row.style.transform='translateX(0)';
    let done=false;const fin=()=>{if(done)return;done=true;clean(row)};
    row.addEventListener('transitionend',fin,{once:true});setTimeout(fin,380);
  }
  m.addEventListener('touchstart',e=>{
    rsw=null;
    if(e.touches.length!==1||blocked()||e.target.closest('.k'))return;
    const row=e.target.closest('.row[data-act="play"]');if(!row)return;
    rsw={row,x:e.touches[0].clientX,y:e.touches[0].clientY,h:false,v:false,hit:false,dx:0};
  },{passive:true});
  m.addEventListener('touchmove',e=>{
    const r=rsw;if(!r||r.v)return;
    const t=e.touches[0],dx=t.clientX-r.x,dy=t.clientY-r.y;
    if(!r.h){
      if(dx<-10||(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)*.8)){r.v=true;return}
      if(!(dx>10&&dx>Math.abs(dy)*1.2))return;
      r.h=true;cancelHold();
      r.row.classList.add('rsw');r.row.style.transition='none';
      const q=document.createElement('span');q.className='qsi';q.innerHTML=ic('qm',22);r.row.appendChild(q);
    }
    if(e.cancelable)e.preventDefault();
    r.dx=Math.max(0,dx);
    r.row.style.transform='translateX('+soft(r.dx)+'px)';
    const hit=r.dx>=THR;
    if(hit!==r.hit){r.hit=hit;r.row.classList.toggle('hit',hit);if(hit&&navigator.vibrate)try{navigator.vibrate(12)}catch(_){}}
  },{passive:false});
  const end=cancel=>{
    const r=rsw;if(!r)return;
    if(r.h){
      noClick=Date.now()+450;
      const id=r.row.dataset.id,add=!cancel&&r.hit;
      back(r.row);
      if(add)qadd(id,false);
    }
    setTimeout(()=>{if(rsw===r)rsw=null});/* the tab swipe below still reads rsw during this same touchend */
  };
  m.addEventListener('touchend',()=>end(false),{passive:true});
  m.addEventListener('touchcancel',()=>end(true),{passive:true});
})();

/* swipe left/right on the list to switch between Albums and Songs */
(()=>{let t0=null;const m=$('#main');
m.addEventListener('touchstart',e=>{
  t0=null;if(e.touches.length!==1||e.target.closest('input,.chips,.k'))return;
  t0={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()};
},{passive:true});
m.addEventListener('touchend',e=>{
  if(!t0)return;const t=e.changedTouches[0],dx=t.clientX-t0.x,dy=t.clientY-t0.y,dt=Date.now()-t0.t;t0=null;
  if(selMode||drag||ad||hold||ah||ds||(rsw&&rsw.h)||$('#ov').classList.contains('open')||$('#full').classList.contains('open')||qOpen)return;
  if(Math.abs(dx)<64||Math.abs(dx)<Math.abs(dy)*1.8||dt>700)return;
  const ti=TABS.indexOf(view.tab)+(dx<0?1:-1);if(ti<0||ti>=TABS.length)return;const to=TABS[ti];
  document.querySelector('[data-act=tab][data-t="'+to+'"]').click();
},{passive:true});
})();


/* swipe left = next song, swipe right = previous song, on the big player and on the mini player */
(()=>{
  let t0=null;
  const hs=el=>{for(;el&&el!==document.body;el=el.parentElement)if(el.scrollWidth>el.clientWidth+1){const o=getComputedStyle(el).overflowX;if(o==='auto'||o==='scroll')return true}return false};
  for(const sel of ['#full','#mini']){
    const h=$(sel);if(!h)continue;
    h.addEventListener('touchstart',e=>{
      t0=null;if(e.touches.length!==1||e.target.closest('input,canvas,button,textarea,select,a')||hs(e.target))return;
      t0={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()};
    },{passive:true});
    h.addEventListener('touchend',e=>{
      if(!t0)return;const t=e.changedTouches[0],dx=t.clientX-t0.x,dy=t.clientY-t0.y,dt=Date.now()-t0.t;t0=null;
      if(!cur||Math.abs(dx)<56||Math.abs(dx)<Math.abs(dy)*1.6||dt>800)return;
      const d=dx<0?1:-1;step(d);
      if(sel==='#mini'){const m=$('#mini .m1');if(m)an(m,[{opacity:0,transform:`translateX(${d*28}px)`},{opacity:1,transform:'none'}],{duration:260,easing:EASE_OUT})}
    },{passive:true});
  }
})();

/* hold an album, drag it onto a folder (or onto Back to move it out of a folder) */
let ah=null,ad=null;
function acancel(){if(ah){clearTimeout(ah.t);ah=null}}
function amove(){
  const d=ad;d.g.style.transform=`translate3d(${d.x-d.ox}px,${d.y-d.oy}px,0) scale(1.08)`;
  const t=document.elementFromPoint(d.x,d.y),h=t&&t.closest?t.closest('.fcard,[data-act="back"]'):null;
  if(h!==d.hot){if(d.hot)d.hot.classList.remove('hot');if(h)h.classList.add('hot');d.hot=h}
  if(!h&&d.wrap)aplace(d);
}
/* inside a folder: dragging over another item swaps places with it (others slide out of the way) */
function aplace(d){
  if(Date.now()-d.last<220)return;
  const t=document.elementFromPoint(d.x,d.y),w=t&&t.closest?t.closest('.acard'):null;
  const ws=d.ws||[d.wrap];if(!w||ws.includes(w)||w.parentNode!==d.wrap.parentNode)return;
  const par=d.wrap.parentNode,kids=[...par.children],i=kids.indexOf(d.wrap),j=kids.indexOf(w);
  const before=kids.map(k=>k.getBoundingClientRect());
  let ref=j>i?w.nextSibling:w;while(ref&&ws.includes(ref))ref=ref.nextSibling;ws.forEach(x=>par.insertBefore(x,ref));
  kids.forEach((k,n)=>{if(ws.includes(k))return;const r=k.getBoundingClientRect(),dx=before[n].left-r.left,dy=before[n].top-r.top;if(dx||dy)an(k,[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:240,easing:EASE})});
  d.moved=true;d.last=Date.now();
}
function astart(){
  if(!ah)return;
  const el=ah.el,cv=el.querySelector('.cov'),r=cv.getBoundingClientRect();
  const g=document.createElement('div');g.className='ghost';g.style.width=r.width+'px';g.style.height=r.height+'px';g.innerHTML=cv.outerHTML;
  document.body.appendChild(g);
  ad={el,g,id:el.dataset.id,w:r.width,h:r.height,x:ah.x,y:ah.y,ox:ah.x-r.left,oy:ah.y-r.top,hot:null,wrap:el.closest('.acard'),moved:false,last:0};ah=null;agroup(ad);
  el.style.opacity='.3';
  if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}
  amove();
  ad.iv=setInterval(()=>{const m=$('#main');if(ad.y<150)m.scrollTop-=10;else if(ad.y>innerHeight-120)m.scrollTop+=10;else return;amove()},16);
}
function aend(){
  acancel();if(!ad)return;
  const d=ad;ad=null;clearInterval(d.iv);noClick=Date.now()+500;
  d.el.style.opacity='';(d.ws||[]).forEach(w=>w.style.opacity='');if(d.hot)d.hot.classList.remove('hot');
  const PP=view.tab==='playlists',a=(PP?playlists:albums).find(x=>x.id===d.id);
  if(!d.hot&&d.moved&&d.wrap.parentNode){
    const items=PP?playlists:albums;
    [...d.wrap.parentNode.children].forEach((w,i)=>{const c=w.querySelector('.card'),o=c&&items.find(x=>x.id===c.dataset.id);if(o){o.ord=i;put(PP?'playlists':'albums',o)}});
    toast('Order saved');
  }
  if(d.hot&&a){
    const fid=d.hot.classList.contains('fcard')?d.hot.dataset.fid:null,tr=d.hot.getBoundingClientRect();
    const k=an(d.g,[{transform:d.g.style.transform,opacity:.95},{transform:`translate3d(${tr.left+tr.width/2-d.w/2}px,${tr.top+tr.height/2-d.h/2}px,0) scale(.2)`,opacity:0}],{duration:260,easing:EASE,fill:'forwards'});
    setTimeout(()=>d.g.remove(),k?270:0);
    for(const id of d.ids||[d.id]){const o=(PP?playlists:albums).find(x=>x.id===id);if(o&&!o.sys){o.folderId=fid;put(PP?'playlists':'albums',o)}}if(gMode&&d.ids&&d.ids.length>1)gOff();
    toast(fid?'Moved to '+(PP?pfolders:folders).find(f=>f.id===fid).name:'Moved out of the folder');
    render();
    if(fid)an(document.querySelector('.fcard[data-fid="'+fid+'"]'),[{transform:'scale(1.07)'},{transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.9,.3,1.35)'});
  }else{
    const c=d.el.querySelector('.cov').getBoundingClientRect();
    const k=an(d.g,[{transform:d.g.style.transform},{transform:`translate3d(${c.left}px,${c.top}px,0) scale(1)`}],{duration:240,easing:EASE_OUT,fill:'forwards'});
    setTimeout(()=>d.g.remove(),k?250:0);
  }
}
async function delFolder(f){
  const r=await choose('Delete "'+f.name+'"?',[{label:'Delete folder, keep albums',value:1,danger:true}]);
  if(r){for(const a of albums)if(a.folderId===f.id){a.folderId=null;await put('albums',a)}folders=folders.filter(x=>x.id!==f.id);await del('folders',f.id);if(view.folder===f.id)view.folder=null}
}
$('#main').addEventListener('pointerdown',e=>{
  if(!((view.tab==='albums'&&!view.album)||(view.tab==='playlists'&&!view.pl)))return;
  const el=e.target.closest('.card[data-act="open"],.card[data-act="openpl"]');if(!el||el.dataset.id===ROTID||el.dataset.id===LIKEID)return;
  acancel();ah={el,x:e.clientX,y:e.clientY,t:setTimeout(astart,gMode?420:750)};
});
$('#main').addEventListener('contextmenu',e=>{if(e.target.closest('.card'))e.preventDefault()});
window.addEventListener('pointermove',e=>{
  if(ah&&Math.hypot(e.clientX-ah.x,e.clientY-ah.y)>10)acancel();
  if(!ad)return;ad.x=e.clientX;ad.y=e.clientY;amove();
});
window.addEventListener('pointerup',aend);
window.addEventListener('pointercancel',aend);


/* several selected albums / playlists: hold one to drag them all (onto a folder, Back, or between other items) */
function agroup(d){
  const ids=gMode&&gSet.has(d.id)?[...gSet]:[d.id];
  d.ws=[...document.querySelectorAll('#main .acard[data-gid]')].filter(w=>ids.includes(w.dataset.gid));
  if(!d.ws.includes(d.wrap))d.ws=[d.wrap];
  d.ids=d.ws.map(w=>w.dataset.gid);d.ws.forEach(w=>w.style.opacity='.3');
  if(d.ws.length>1){const b=document.createElement('b');b.className='gbadge';b.textContent=d.ws.length;d.g.appendChild(b)}
}
/* position of the selection: start, end, or one by one */
async function gPos(){
  const P=view.tab==='playlists',items=P?playlists:albums,st=P?'playlists':'albums',fid=(P?view.pf:view.folder)||null;
  const ids=[...gSet].filter(id=>items.some(y=>y.id===id&&!y.sys));if(!ids.length)return false;
  const r=await choose('Position of '+ids.length+(ids.length===1?' item':' items'),[{label:'Move to start',value:'s',ic:'up'},{label:'Move to end',value:'e',ic:'down'},{label:'Reorder one by one',value:'r',ic:'reorder'}]);
  if(!r)return false;
  if(r==='r'){gOff();reorderSheet(P);return false}
  const list=items.filter(x=>(x.folderId||null)===fid&&!x.sys).sort(byOrd),mv=list.filter(x=>ids.includes(x.id)),rest=list.filter(x=>!ids.includes(x.id)),out=r==='s'?mv.concat(rest):rest.concat(mv);
  for(let i=0;i<out.length;i++){out[i].ord=i;await put(st,out[i])}
  toast('Order saved');return true;
}


/* ===== END 11-gestures.js ===== */
;

/* >>>>>>>>>> js/04-layout-controls.js >>>>>>>>>> */




/* ===== BEGIN 13-controls.js ===== */
/* click routing */
/* big player top bar menu: one button opens a pill (background, cover transition, beat effects) centred on the bar */
function tbmPlace(w){
  const p=w.querySelector('.tbmp'),bar=w.parentElement;if(!p||!bar)return;
  const wr=w.getBoundingClientRect(),br=bar.getBoundingClientRect(),pw=p.offsetWidth,m=8;
  let dx=br.left+br.width/2-pw/2-wr.left;
  const l=wr.left+dx;dx+=Math.max(0,m-l)-Math.max(0,l+pw-(innerWidth-m));
  p.style.left=dx+'px';p.style.setProperty('--ox',(wr.width/2-dx)+'px');
  w.classList.toggle('up',w.closest('.fbot')!==null&&innerHeight-wr.bottom<p.offsetHeight+24);
}
function tbmSet(open){
  const w=$('#fc .tbm');if(!w)return;
  if(open===w.classList.contains('open'))return;
  if(open)tbmPlace(w);
  w.classList.toggle('open',open);
  const b=w.querySelector('.tbmb'),p=w.querySelector('.tbmp');
  b.classList.toggle('on',open);b.setAttribute('aria-expanded',String(open));p.setAttribute('aria-hidden',String(!open));
}
document.addEventListener('pointerdown',e=>{if($('#fc .tbm.open')&&!e.target.closest('.tbm'))tbmSet(false)},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#fc .tbm.open')){tbmSet(false);e.preventDefault();e.stopImmediatePropagation()}},true);
addEventListener('resize',()=>tbmSet(false));
document.addEventListener('click',async e=>{
  if(Date.now()<noClick){e.preventDefault();return}
  if($('#vp')&&$('#vp').classList.contains('open')&&!e.target.closest('#vp,[data-act=vol]'))closeVp();
  if($('#mini.vm')&&!e.target.closest('#mini .m2,#mini .mvs'))miniVol(false);
  const b=e.target.closest('[data-act]');if(!b)return;
  const act=b.dataset.act,id=b.dataset.id;
  if(gMode&&(act==='open'||act==='openpl')&&b.closest('.acard[data-gid]')){e.stopPropagation();if(gSet.has(id))gSet.delete(id);else gSet.add(id);return gPaint()}
  if(act==='gselect'){if(gMode)gOff();else{gMode=true;gSet.clear()}render();gPaint();if(gMode)an($('#selbar'),[{opacity:0,transform:'translateY(100%)'},{opacity:1,transform:'none'}],{duration:340,easing:EASE_OUT});return}
  if(gMode&&act==='selexit'){gOff();return render()}
  if(gMode&&act==='selall'){const c=[...document.querySelectorAll('#main .acard[data-gid]')].map(el=>el.dataset.gid);if(c.every(x=>gSet.has(x)))gSet.clear();else c.forEach(x=>gSet.add(x));return gPaint()}
  if(gMode&&act==='gpos'){if(!gSet.size)return toast('Select something first');if(await gPos())gOff();return render()}
  if(gMode&&act==='gmove'){if(!gSet.size)return toast('Select something first');if(await gMove())gOff();return render()}
  if(gMode&&act==='gdel'){if(!gSet.size)return toast('Select something first');if(await gDelete())gOff();return render()}
  if(act==='tbmenu'){const w=b.closest('.tbm');if(w)tbmSet(!w.classList.contains('open'));return}
  if(act==='one'){e.stopPropagation();return oneOpen(b)}
  if(act==='like'){e.stopPropagation();return toggleLike(id||cur)}
  if(act==='npmore'){e.stopPropagation();if(cur)songMenu(cur,null);return}
  if(act==='gotoalb'){e.stopPropagation();const aid=b.dataset.alb;if(!albums.find(x=>x.id===aid))return;if($('#full').classList.contains('open'))closeFull();if(qOpen)closeQ();closeSearch();selMode=false;selSet.clear();view.tab='albums';view.folder=null;view.artist=null;view.rec=null;view.album=aid;return render()}
  if(act==='gotoart'){e.stopPropagation();const n=b.dataset.art;if(!n)return;if($('#full').classList.contains('open'))closeFull();if(qOpen)closeQ();closeSearch();selMode=false;selSet.clear();view.tab='songs';view.folder=null;view.album=null;view.rec=null;view.artist=n;return render()}
  if(act==='gotorec'){e.stopPropagation();const n=b.dataset.rec;if(!n)return;if($('#full').classList.contains('open'))closeFull();if(qOpen)closeQ();closeSearch();selMode=false;selSet.clear();view.tab='songs';view.folder=null;view.album=null;view.artist=null;view.rec=n;return render()}
  if(act==='menu'){e.stopPropagation();return songMenu(id,view.tab==='playlists'?view.pl:null)}
  if(act==='play'){const list=(view.tab==='playlists'&&view.pl)?plSongs(view.pl).map(s=>s.id):view.album?albumSongs(view.album).map(s=>s.id):songsList().map(s=>s.id);return playSong(id,list)}
  if(act==='tab'){closeSearch();selMode=false;selSet.clear();view.tab=b.dataset.t;view.album=null;view.folder=null;view.artist=null;view.rec=null;view.pl=null;view.pf=null;return render()}
  if(act==='plus'){
    if(b.classList.contains('off'))return;
    if(view.tab==='songs'){const r=await choose('Add songs',[{label:'Add files',value:'f'},{label:'Import folder',value:'d'}]);if(r==='f')$('#fi').click();else if(r==='d'){dirMode='songs';$('#di').click()}return}
    if(view.tab==='playlists'){
      const r=await choose('Create',[{label:'New playlist',value:'pl'}].concat(view.pf?[]:[{label:'New folder',value:'folder'}],[{label:'Import folder as playlist',value:'dir'},{label:'Import Spotify playlist',value:'zip'}]));
      if(r==='pl'){const p=await plForm(null,view.pf);if(p){view.pl=p.id;render()}}
      else if(r==='dir'){dirMode='pl';$('#di').click()}
      else if(r==='zip')startZipImport();
      else if(r==='folder'){const f=await folderForm(null,true);if(f)render()}
      return;
    }
    let r=await choose('Create',[{label:'New album',value:'album'}].concat(view.folder?[]:[{label:'New folder',value:'folder'}],[{label:'Import folder as album',value:'dir'}]));
    if(r==='dir'){dirMode='album';$('#di').click();return}
    if(r==='album'){const f=await albumForm('New album',null,'Create');if(f){const a=newAlbum(f.name,view.folder,f.artist,f.feat);view.album=a.id;render()}}
    else if(r==='folder'){const f=await folderForm(null);if(f)render()}
    return;
  }
  if(act==='search')return openSearch();
  if(act==='clearsearch')return closeSearch();
  if(act==='filter'){
    const r=await choose('Sort songs by',Object.keys(SORTS).map(k=>({label:SORTS[k][0],value:k,sel:k===sortKey})));
    if(r){sortKey=r;try{localStorage.setItem('tracks-sort',r)}catch(e){}render()}
    return;
  }
  if(act==='foldermenu'){const f=folders.find(x=>x.id===id);if(!f)return;const r=await choose(f.name,[{label:'Customize',value:'c'},{label:pinOn('af:'+id)?'Unpin from bar':'Pin to bar',value:'pin'},{label:'Delete folder',value:'d',danger:true}]);if(r==='pin'){pinToggle('af:'+id);return}if(r==='c')await folderForm(f);if(r==='d')await delFolder(f);return render()}
  if(act==='open'){view.album=id;return render()}
  if(act==='openf'){view.folder=id;return render()}
  if(act==='back'){if(view.tab==='playlists'){if(view.pl){const p=playlists.find(x=>x.id===view.pl);view.pl=null;view.pf=p?p.folderId||null:null}else view.pf=null;return render()}if(view.tab==='songs'&&(view.artist||view.rec)){view.artist=null;view.rec=null;return render()}if(view.album){const a=albums.find(x=>x.id===view.album);view.album=null;view.folder=a?a.folderId||null:null}else view.folder=null;return render()}
  if(act==='folderedit'){const f=await folderForm(folders.find(x=>x.id===id));render();return}
  if(act==='reorder'){return reorderSheet(view.tab==='playlists')}
  if(act==='fcustom')return fcSheet();
  if(act==='fszmenu'){
    const r=await choose('Cover size',[{label:'Small',value:'s',ic:'szs',sel:fsz==='s'},{label:'Medium',value:'m',ic:'szm',sel:fsz==='m'||!FSZ_LAB[fsz]},{label:'Large',value:'l',ic:'szl',sel:fsz==='l'},{label:'Custom\u2026',value:'c',ic:'tune',sel:fsz==='c'}]);
    if(!r)return;if(r==='c'){fsz='c';try{localStorage.setItem('tracks-fsize','c')}catch(e){}render();return fcSheet()}
    fsz=r;try{localStorage.setItem('tracks-fsize',fsz)}catch(e){}return render()}
  if(act==='fmore'){
    const P=view.tab==='playlists',f=P?pfolders.find(x=>x.id===view.pf):folders.find(x=>x.id===view.folder);if(!f)return;
    const n=(P?playlists:albums).filter(x=>(x.folderId||null)===f.id).length,items=[];
    if(n>1)items.push({label:P?'Reorder playlists':'Reorder albums',value:'reorder',ic:'reorder'});
    items.push({label:'Customize folder',value:P?'pfedit':'folderedit',ic:'palette'});
    const pid=(P?'pf:':'af:')+f.id;items.push({label:pinOn(pid)?'Unpin from bar':'Pin to bar',value:'pinfolder'});
    const r=await choose(f.name,items);
    if(r==='pinfolder'){pinToggle(pid);return}
    if(r){const t=document.createElement('button');t.dataset.act=r;t.dataset.id=f.id;t.style.display='none';document.body.appendChild(t);t.click();t.remove()}
    return}
  if(act==='fsize'){fsz=b.dataset.s;try{localStorage.setItem('tracks-fsize',fsz)}catch(e){}return render()}
  if(act==='addsongs')return pickSongs(id);
  if(act==='almenu'){
    const a=albums.find(x=>x.id===id);if(!a)return;
    let r=await choose(a.name,[{label:'Customize',value:'c'},{label:'Add all songs elsewhere',value:'allelse',ic:'addpl'},{label:'Mix',value:'mix',ic:'shuffle'},{label:'Share album',value:'sharealb',ic:'share'},{label:'Export album',value:'expalb',ic:'plist'},{label:pinOn(id)?'Unpin from bar':'Pin to bar',value:'pinalb'},{label:'Delete album',value:'delalbum',danger:true}]);
    if(r==='c')r=await choose('Customize album',[{label:'Edit name & artist',value:'rename'},{label:'Change cover',value:'cover'},{label:'Move to folder',value:'albfolder'}]);
    if(r==='mix'){const x=albums.find(v=>v.id===id);if(x)mxList('al:'+id,x.name);return}
    if(r==='sleep'){await sleepMenu();return}
    if(r==='pinalb'){pinToggle(id);return}
    if(r){const t=document.createElement('button');t.dataset.act=r;t.dataset.id=id;t.style.display='none';document.body.appendChild(t);t.click();t.remove()}
    return;
  }
  if(act==='albmenu'){
    const r=await choose('Album options',[{label:'Edit name & artist',value:'rename'},{label:'Change cover',value:'cover'},{label:'Move to folder',value:'albfolder'},{label:'Add all songs elsewhere',value:'allelse',ic:'addpl'},{label:'Mix',value:'mix',ic:'shuffle'},{label:'Share album',value:'sharealb',ic:'share'},{label:'Export album',value:'expalb',ic:'plist'},{label:'Sleep timer',value:'sleep',ic:'clock'},{label:pinOn(id)?'Unpin from bar':'Pin to bar',value:'pinalb'},{label:'Delete album',value:'delalbum',danger:true}]);
    if(r==='mix'){const x=albums.find(v=>v.id===id);if(x)mxList('al:'+id,x.name);return}
    if(r==='sleep'){await sleepMenu();return}
    if(r==='pinalb'){pinToggle(id);return}
    if(r){const t=document.createElement('button');t.dataset.act=r;t.dataset.id=id;t.style.display='none';document.body.appendChild(t);t.click();t.remove()}
    return;
  }
  if(act==='rename'){const a=albums.find(x=>x.id===id),f=await albumForm('Edit album',a,'Save');if(f){a.name=f.name;a.artist=f.artist;a.feat=f.feat||[];await put('albums',a);render()}return}
  if(act==='cover'){const a=albums.find(x=>x.id===id),w=a?await choose('Album cover',[{label:'Import image or video',value:'imp'},{label:'Make a cover',value:'mk'}].concat(a.cover?[{label:'Crop and position',value:'crop'}]:[])):'imp';if(w==='crop'){await albumRecrop(a);return}if(w==='mk'){const f=await covMaker({title:a.name,sub:a.artist||'',color:null});if(!f)return;const r=await makeCover(f);if(!r)return cvFail('Could not make the cover');const old=a.cmedia&&a.cmedia.id,oo=a.crig&&a.crig.id;a.cover=r.data;a.ccol=r.color;delete a.cmedia;delete a.crig;delete a.cc;await put('albums',a);render();medGC([old,oo]);return}if(w==='imp'){coverFor=id;$('#ci').click()}return}
  if(act==='albfolder'){
    const a=albums.find(x=>x.id===id),opts=[{label:'No folder',value:'__none',sel:!a.folderId}].concat(folders.map(f=>({label:f.name,value:f.id,sel:f.id===a.folderId})));opts.push({label:'New folder',value:'__new'});
    const r=await choose('Move to folder',opts);
    if(r==='__new'){const f=await folderForm(null);if(f){a.folderId=f.id;await put('albums',a)}}
    else if(r==='__none'){a.folderId=null;await put('albums',a)}
    else if(r){a.folderId=r;await put('albums',a)}
    return render();
  }
  if(act==='delalbum'){
    const a=albums.find(x=>x.id===id);if(!a)return;
    const own=songs.filter(x=>x.album===id),n=own.length;
    const opts=[{label:'Delete album, keep songs',value:'keep',danger:true}];
    if(n)opts.push({label:'Delete album and its '+n+(n===1?' song':' songs'),value:'all',danger:true});
    const r=await choose('Delete "'+a.name+'"?',opts);
    if(!r)return;
    if(r==='all'&&!await confirmBox('Delete '+n+(n===1?' song':' songs')+' too?','This removes '+(n===1?'the song':'these songs')+' from your library, from playlists and from the queue. You can undo it from Settings for the next 30 days.','Delete all'))return;
    const ac=Object.assign({},a),ids=own.map(x=>x.id),sn=r==='all'?snapSongs(ids):null;
    albums=albums.filter(x=>x.id!==id);await del('albums',id);
    if(sn)await dropSongs(ids);else for(const x of own){x.album=null;await put('songs',x)}
    view.album=null;
    uPush(r==='all'?'Deleted album "'+a.name+'" and its songs':'Deleted album "'+a.name+'"','albdel',{ac,ids,sn});
    toast(r==='all'?'Deleted album and songs. Undo is in Settings':'Deleted album. Undo is in Settings');
    render();return}
  if(act==='minihide'||act==='minishow'){const h=act==='minihide';$('#app').classList.toggle('mh',h);LS('tracks-mh',h?'1':null);return}
  if(act==='expalb'){const a=albums.find(x=>x.id===id);if(a)exportColl('album',a);return}
  if(act==='sharealb'){const a=albums.find(x=>x.id===id);if(a)shareColl('album',a);return}
  if(act==='allelse')return addAllElsewhere(albumSongs(id).map(s=>s.id));
  if(act==='playall'){const l=albumSongs(id).map(s=>s.id);if(l.length)playSong(l[0],l);else toast('Album is empty');return}
  if(act==='openpl'){view.pl=id;return render()}
  if(act==='openpf'){view.pf=id;return render()}
  if(act==='pfedit'){await folderForm(pfolders.find(x=>x.id===id),true);render();return}
  if(act==='pfmenu'){
    const f=pfolders.find(x=>x.id===id);if(!f)return;
    const r=await choose(f.name,[{label:'Customize',value:'c'},{label:pinOn('pf:'+id)?'Unpin from bar':'Pin to bar',value:'pin'},{label:'Delete folder',value:'d',danger:true}]);
    if(r==='pin'){pinToggle('pf:'+id);return}
    if(r==='c')await folderForm(f,true);
    if(r==='d'){const ok=await choose('Delete "'+f.name+'"?',[{label:'Delete folder, keep playlists',value:1,danger:true}]);if(ok)await delFolderP(f,true)}
    return render();
  }
  if(act==='plcard'||act==='plmenu')return plMenu(id,act==='plcard');
  if(act==='pladd')return pickForPlaylist(id);
  if(act==='plplay'){const l=plSongs(id).map(s=>s.id);if(l.length)playSong(l[0],l);else toast('Playlist is empty');return}
  if(act==='plshuf'){const l=plSongs(id).map(s=>s.id);if(!l.length)return toast('Playlist is empty');shuffle=true;syncCtl();return playSong(l[Math.floor(Math.random()*l.length)],l)}
  if(act==='plqueue'){const l=plSongs(id).map(s=>s.id);if(!l.length)return toast('Playlist is empty');return qaddMany(l,false)}
  if(act==='miniplaylist'){if(cur){await addToPlaylist([cur]);render()}return}
  if(act==='selpl'){if(!selSet.size)return toast('Select songs first');if(await addToPlaylist(selIds())){selMode=false;selSet.clear()}return render()}
  if(act==='lyedit'){e.stopPropagation();try{tbmSet(false)}catch(_){}if(cur)lsOpen(cur);return}
  if(act==='bgopts'){tbmSet(false);bgSheet();return}
  if(act==='tropts'){tbmSet(false);trSheet();return}
  if(act==='editfull'){const s=songById(cur);if(s){await editSong(s);render()}return}
  if(act==='minialbum'){const s=songById(cur);if(s){await moveSong(s);render()}return}
  if(act==='toggle'){e.stopPropagation();if(cur)xfTogglePlay();return renderMini()}
  if(act==='select'){selMode=!selMode;selSet.clear();render();updateBar();if(selMode)an($('#selbar'),[{opacity:0,transform:'translateY(100%)'},{opacity:1,transform:'none'}],{duration:340,easing:EASE_OUT});return}
  if(act==='selexit'){selMode=false;selSet.clear();return render()}
  if(act==='selrow'){if(selSet.has(id))selSet.delete(id);else selSet.add(id);const ck=b.querySelector('.ck'),on=selSet.has(id);ck.classList.toggle('on',on);ck.innerHTML=on?ic('check',14):'';return updateBar()}
  if(act==='selrm'){if(!selSet.size)return toast('Select songs first');const ids=[...selSet];
    const inPl=view.tab==='playlists'&&view.pl,pl=inPl?playlists.find(x=>x.id===view.pl):null,al=!inPl?albums.find(x=>x.id===view.album):null;
    const what=pl?'playlist':'album',nm=(pl||al||{}).name||'this list',n=ids.length;
    if(!await confirmBox('Remove '+n+(n===1?' song':' songs')+'?','They will be taken out of the '+what+' \u201c'+esc(nm)+'\u201d. The songs stay in your library.','Remove'))return;
    if(pl){const old=(pl.songs||[]).slice(),pid=pl.id;pl.songs=old.filter(x=>!selSet.has(x));await put('playlists',pl);
      uPush('Removed '+n+(n===1?' song':' songs')+' from "'+pl.name+'"','plset',{pid,old})}
    else{const prev=ids.map(id=>{const x=songById(id);return x?[id,x.album]:null}).filter(Boolean);
      for(const id of ids){const x=songById(id);if(x){x.album=null;await put('songs',x)}}
      uPush('Removed '+n+(n===1?' song':' songs')+' from "'+nm+'"','alb',{prev})}
    toast('Removed '+n+(n===1?' song':' songs')+'. Undo is in Settings');selMode=false;selSet.clear();return render()}
  if(act==='selall'){const l=curList();if(l.every(s=>selSet.has(s.id)))selSet.clear();else l.forEach(s=>selSet.add(s.id));render();return updateBar()}
  if(act==='selqueue'){if(!selSet.size)return toast('Select songs first');qaddMany(selIds(),false);selMode=false;selSet.clear();return render()}
  if(act==='seldel'){if(!selSet.size)return toast('Select songs first');if(await bulkDelete([...selSet])){selMode=false;selSet.clear()}return render()}
  if(act==='selalbum'){if(!selSet.size)return toast('Select songs first');if(await bulkAlbum([...selSet])){selMode=false;selSet.clear()}return render()}
  if(act==='selcolor'){if(!selSet.size)return toast('Select songs first');if(await bulkColor([...selSet])){selMode=false;selSet.clear()}return render()}
  if(act==='selexp'){if(!selSet.size)return toast('Select songs first');const l=selIds().map(songById).filter(Boolean);if(l.length===1)return exportSong(l[0]);exportColl('sel',{id:'__sel',name:'traXz songs'},l);return}
  if(act==='seltag'){if(!selSet.size)return toast('Select songs first');if(await bulkTag([...selSet])){selMode=false;selSet.clear()}return render()}
  if(act==='playshuf'){const l=albumSongs(id).map(s=>s.id);if(!l.length)return toast('Album is empty');shuffle=true;syncCtl();return playSong(l[Math.floor(Math.random()*l.length)],l)}
  if(act==='norm')return nmToggle();
  if(act==='mute')return toggleMute();
  if(act==='cloud')return cloudSheet();
  if(act==='theme')return setTheme(b.dataset.t,true);
  if(act==='settings')return openSettings();
  if(act==='qopen'){if(b.closest('#npb')&&npOn())return npQToggle();return openQ()}
  if(act==='qclose')return closeQ();
  if(act==='qundo')return qUndo();
  if(act==='qclearnext'){if(!upNext.length)return toast('Nothing to clear');qSnap();upNext=[];saveLast(true);renderQueue();return toast('Cleared the songs you added')}
  if(act==='qshuf'){qSnap();const ci=queue.indexOf(ctxCur);queue=queue.slice(0,ci+1).concat(shuf(queue.slice(ci+1)));shuf(upNext);renderQueue();return toast('Queue shuffled')}
  if(act==='qclear'){qSnap();upNext=[];const ci=queue.indexOf(ctxCur);if(ci>=0)queue=queue.slice(0,ci+1);renderQueue();return toast('Queue cleared')}
  if(act==='qplay'){const k=b.dataset.k,i=+b.dataset.i;if(k==='up'){qSnap();const sid=upNext[i];upNext=upNext.slice(i+1);return playSong(sid,null,true)}if(k==='ctx')return playSong(queue[i]);return}
  if(act==='qtop'){qSnap();const k=b.dataset.k,i=+b.dataset.i;if(k==='up'){const x=upNext.splice(i,1)[0];upNext.unshift(x)}else{const x=queue.splice(i,1)[0];upNext.unshift(x)}return renderQueue()}
  if(act==='qrm'){qSnap();const k=b.dataset.k,i=+b.dataset.i;if(k==='up')upNext.splice(i,1);else queue.splice(i,1);return renderQueue()}
  if(act==='albqueue'){const l=albumSongs(id).map(s=>s.id);if(!l.length)return toast('Album is empty');return qaddMany(l,false)}
  if(act==='vol'){if(b.closest('#mini')){const m=$('#mini');miniVol(!m.classList.contains('vm'));if(m.classList.contains('vm'))vpTimer();return}return toggleVp(b)}
  if(act==='next')return step(1);
  if(act==='prev'){if(vT()>3)vSeek(0);else step(-1);return}
  if(act==='shuffle'){shuffle=!shuffle;applyShuffle();shPlayed=new Set(cur?[cur]:[]);shHist=cur?[cur]:[];saveLast(true);syncCtl();return pop(b.firstChild)}
  if(act==='repeat'){repeat=(repeat+1)%3;syncCtl();return pop(b.firstChild)}
  if(act==='lyrics')return lyToggle();
  if(act==='lyseek'){e.stopPropagation();return lySeek(b)}
  if(act==='lysync'){e.stopPropagation();return lyResume()}
  if(act==='lyload')return $('#li').click();
  if(act==='lyfind'){e.stopPropagation();return cur?lyFind(cur):0}
  if(act==='lygenius'){e.stopPropagation();const x=cur&&songById(cur);if(x)geniusOpen(x.name,artOf(x));return}
  if(act==='closefull')return closeFull();
  if(act==='outdev')return outSheet();   /* the Now playing side panel keeps its output button; the big player no longer has one */
});

let vpT=null;
function closeVp(){const v=$('#vp');if(!v||!v.classList.contains('open')||v.dataset.cl)return;clearTimeout(vpT);v.dataset.cl='1';const a=mo(v,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.9)'}],{duration:150,easing:'ease-in',fill:'forwards'});const f=()=>{delete v.dataset.cl;v.classList.remove('open');if(a)a.cancel()};if(a)a.onfinish=f;else f()}
function layoutMiniVol(){/* layout is pure CSS now (the volume bar is a flex item that takes the leftover space), nothing to measure */}
function miniVol(on){const m=$('#mini');if(!m||m.classList.contains('vm')===on)return;m.classList.toggle('vm',on);if(on){paintVol();layoutMiniVol()}else m.classList.remove('tight','tighter')}
addEventListener('resize',layoutMiniVol);
function vpTimer(){clearTimeout(vpT);vpT=setTimeout(()=>{closeVp();miniVol(false)},3500)}
function toggleVp(btn){
  const v=$('#vp');if(v.classList.contains('open'))return closeVp();
  const r=(btn&&!btn.closest('#mini')?btn:$('#mini')).getBoundingClientRect(),a=$('#app').getBoundingClientRect();
  const inFull=btn&&!btn.closest('#mini');if(inFull){v.style.bottom='auto';v.style.top=(r.bottom-a.top+8)+'px'}else{v.style.top='auto';v.style.bottom=(a.bottom-r.top+8)+'px';v.style.left=(r.left-a.left+6)+'px';v.style.right='auto'}if(inFull&&document.documentElement.dataset.layout==='pc'){v.style.right='auto';v.style.left=Math.max(8,r.left-a.left-70)+'px'}v.classList.add('open');
  {const vr=v.getBoundingClientRect();menuIn(v,Math.max(0,Math.min(vr.width,r.left+r.width/2-vr.left)),inFull?0:vr.height)}vpTimer();
}

/* hold the queue button of the Spotify bar for 1 s (a ring fills up) to open the whole queue as a settings-style window; a normal tap shows the queue in the side panel */
(()=>{
  let t=null,fired=0,btn=null;
  const hit=e=>{const b=e.target&&e.target.closest&&e.target.closest('#npb [data-act=qopen]');return b&&npOn()?b:null};
  const stop=()=>{clearTimeout(t);if(btn){btn.classList.remove('qhold');btn=null}};
  document.addEventListener('pointerdown',e=>{
    const b=hit(e);if(!b||e.button>0)return;
    fired=0;stop();btn=b;b.classList.remove('qhold');void b.getBoundingClientRect();b.classList.add('qhold');
    t=setTimeout(()=>{fired=1;const x=btn;stop();try{navigator.vibrate&&navigator.vibrate(14)}catch(_){}openQ(true);if(x)x.blur()},500);
  },true);
  ['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,stop,true));
  document.addEventListener('click',e=>{if(fired&&hit(e)){fired=0;e.stopPropagation();e.preventDefault()}},true);
  document.addEventListener('contextmenu',e=>{if(hit(e))e.preventDefault()},true);
  /* settings-style window: a click outside closes it */
  /* the tap that closes it is only a close: it must not also press whatever sits behind (a song, a card, a button). The press is stopped here and the click that follows it is swallowed. Taps on a menu or popup (#ov) keep working as before. */
  let qSw=0;
  document.addEventListener('pointerdown',e=>{const p=$('#qp');if(p&&p.classList.contains('open')&&p.classList.contains('qset')&&!e.target.closest('#qp')&&!hit(e)){const ov=e.target.closest('#ov,.ovg');closeQ();if(!ov){qSw=Date.now()+700;e.stopPropagation()}}},true);
  document.addEventListener('click',e=>{if(!qSw)return;const live=Date.now()<qSw;qSw=0;if(live&&!e.target.closest('#qp,#ov,.ovg')){e.stopPropagation();e.preventDefault()}},true);
  document.addEventListener('contextmenu',e=>{if(qSw&&Date.now()<qSw&&!e.target.closest('#qp,#ov,.ovg')){e.preventDefault();e.stopPropagation()}},true);
})();

/* queue */
/* undo history: a snapshot of the queue is taken before every change, so Undo can bring back removed, cleared, shuffled or moved songs */
const qHist=[];
function qSnap(){qHist.push({q:queue.slice(),u:upNext.slice(),o:shOrig.slice()});if(qHist.length>40)qHist.shift();qUndoPaint()}
function qUndoPaint(){document.querySelectorAll('[data-act=qundo]').forEach(b=>{b.disabled=!qHist.length})}
function qUndo(){
  const x=qHist.pop();qUndoPaint();if(!x)return toast('Nothing to undo');
  const ok=a=>a.filter(i=>songById(i));
  queue=ok(x.q);upNext=ok(x.u);shOrig=ok(x.o);
  if(ctxCur!=null&&songById(ctxCur)&&!queue.includes(ctxCur))queue.unshift(ctxCur);
  saveLast(true);renderQueue();toast('Undone');
}
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function qadd(id,next){
  if(!songById(id))return;
  if(cur===null){playSong(id,[id]);return}
  qSnap();if(next)upNext.unshift(id);else upNext.push(id);
  toast(next?'Playing next':'Added to queue');if(qOpen)renderQueue();npQRefresh();
}
function qaddMany(ids,next){
  if(cur===null){playSong(ids[0],ids);return}
  qSnap();upNext=next?ids.concat(upNext):upNext.concat(ids);
  toast(`Added ${ids.length} ${ids.length===1?'song':'songs'} to the queue`);if(qOpen)renderQueue();npQRefresh();
}
function qrow(s,k,i){
  const acts=k==='now'?'':`<button class="k" data-act="qtop" data-k="${k}" data-i="${i}" aria-label="Play next">${ic('up',20)}</button><button class="k" data-act="qrm" data-k="${k}" data-i="${i}" aria-label="Remove from queue">${ic('close',20)}</button>`;
  return `<div class="row ${k==='now'?'on':''}" data-act="qplay" data-k="${k}" data-i="${i}"><div class="th">${cover(songCover(s),s.name)}</div><div class="t"><b>${esc(s.name)}</b><span>${esc(sub(s)||'No album')}</span></div>${acts}</div>`;
}
function renderQueue(){
  const l=$('#ql');if(!l)return;const keep=l.scrollTop,s=songById(cur);
  const ci=queue.indexOf(ctxCur),ctx=ci<0?[]:queue.slice(ci+1).map((id,j)=>({id,i:ci+1+j}));
  let h=s?`<div class="scd"><h4>Now playing</h4>${qrow(s,'now',0)}</div>`:'<div class="scd"><h4>Now playing</h4><div class="empty">Nothing is playing.</div></div>';
  if(upNext.length)h+=`<div class="scd"><h4>Next in queue<span class="qcl"><i>${upNext.length}</i><button type="button" class="pill" data-act="qclearnext" aria-label="Clear the songs I added">Clear</button></span></h4>`+upNext.map((id,i)=>{const x=songById(id);return x?qrow(x,'up',i):''}).join('')+'</div>';
  if(ctx.length)h+=`<div class="scd"><h4>Next up<span>${ctx.length}</span></h4>`+ctx.map(o=>{const x=songById(o.id);return x?qrow(x,'ctx',o.i):''}).join('')+'</div>';
  if(!upNext.length&&!ctx.length)h+='<div class="empty">The queue is empty.<br>Use Play next or Add to queue on any song.</div>';
  l.innerHTML=h;l.scrollTop=keep;npQRefresh();qUndoPaint();
}
function openQ(set){
  qOpen=true;const p=$('#qp');p.getAnimations().forEach(x=>x.cancel());p.classList.toggle('qset',set===true);p.classList.add('open');renderQueue();
  an(p,set===true?[{opacity:0,transform:'scale(.94) translateY(14px)'},{opacity:1,transform:'none'}]:[{transform:'translateY(100%)'},{transform:'none'}],{duration:set===true?320:400,easing:EASE_OUT});
  [...$('#ql').querySelectorAll('.row')].slice(0,12).forEach((r,i)=>an(r,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:340,delay:120+i*26,easing:EASE_OUT,fill:'backwards'}));
}
function closeQ(){
  qOpen=false;const p=$('#qp');if(!p.classList.contains('open'))return;
  const st=p.classList.contains('qset');
  const a=an(p,st?[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.96) translateY(10px)'}]:[{transform:'none'},{transform:'translateY(100%)'}],{duration:st?200:300,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
  if(a)a.onfinish=()=>{p.classList.remove('open','qset');a.cancel()};else p.classList.remove('open','qset');
}

/* select mode and bulk actions */
let selMode=false;const selSet=new Set();
let gMode=false;const gSet=new Set();/* several albums or playlists selected at once */
const gOk=()=>(view.tab==='albums'&&!view.album)||(view.tab==='playlists'&&!view.pl);
const gOff=()=>{gMode=false;gSet.clear()};
const gBtn=n=>n>0?`<button class="ab${gMode?' acc':''}" data-act="gselect" aria-label="Select ${view.tab==='playlists'?'playlists':'albums'}" title="Select">${ic('sel',21)}</button>`:'';
function gPaint(){
  const c=$('#selc');if(c)c.textContent=gSet.size+' selected';
  const cards=[...document.querySelectorAll('#main .acard[data-gid]')];
  cards.forEach(el=>{const on=gSet.has(el.dataset.gid);el.classList.toggle('gon',on);const k=el.querySelector('.gck');if(k)k.innerHTML=on?ic('check',15):''});
  const b=document.querySelector('[data-act=selall]');if(b)b.textContent=cards.length&&cards.every(el=>gSet.has(el.dataset.gid))?'Deselect all':'Select all';
}
async function gMove(){
  const P=view.tab==='playlists',arr0=P?playlists:albums,ids=[...gSet].filter(id=>arr0.some(y=>y.id===id&&!y.sys));if(!ids.length)return false;
  const arr=P?playlists:albums,st=P?'playlists':'albums',fl=P?pfolders:folders;
  const opts=[{label:'No folder',value:'__none'}].concat(fl.map(f=>({label:f.name,value:f.id})));opts.push({label:'New folder',value:'__new'});
  const r=await choose('Move '+ids.length+(P?(ids.length===1?' playlist':' playlists'):(ids.length===1?' album':' albums')),opts);
  if(r==null)return false;
  let fid=null;
  if(r==='__new'){const f=await folderForm(null,P);if(!f)return false;fid=f.id}else if(r!=='__none')fid=r;
  for(const id of ids){const x=arr.find(y=>y.id===id);if(x){x.folderId=fid;await put(st,x)}}
  toast('Moved '+ids.length+(ids.length===1?' item':' items'));return true;
}
async function gDelete(){
  const P=view.tab==='playlists',arr0=P?playlists:albums,ids=[...gSet].filter(id=>arr0.some(y=>y.id===id&&!y.sys)),n=ids.length;if(!n)return false;
  const r=await choose('Delete '+n+(P?(n===1?' playlist?':' playlists?'):(n===1?' album?':' albums?')),[{label:P?'Delete, keep songs':'Delete, keep songs',value:1,danger:true}]);
  if(!r)return false;
  const set=new Set(ids);
  if(P){playlists=playlists.filter(x=>!set.has(x.id));for(const id of ids)await del('playlists',id)}
  else{albums=albums.filter(x=>!set.has(x.id));for(const id of ids)await del('albums',id);for(const x of songs)if(set.has(x.album)){x.album=null;await put('songs',x)}}
  toast('Deleted '+n+(n===1?' item':' items'));return true;
}
const canSel=()=>view.tab==='songs'||(view.tab==='albums'&&!!view.album)||(view.tab==='playlists'&&!!view.pl);
const curList=()=>view.tab==='playlists'&&view.pl?plSongs(view.pl):view.tab==='albums'&&view.album?albumSongs(view.album):songsList();
function updateBar(){const c=$('#selc');if(c)c.textContent=selSet.size+' selected';const b=document.querySelector('[data-act=selall]');if(b){const l=curList();b.textContent=l.length&&l.every(x=>selSet.has(x.id))?'Deselect all':'Select all'}}
async function bulkAlbum(ids){
  const opts=albums.map(a=>({label:a.name,value:a.id,cov:a}));opts.push({label:'New album',value:'__new',plus:true});opts.push({label:'No album',value:'__none'});
  const t=await choose('Add '+ids.length+(ids.length===1?' song':' songs')+' to album',opts);if(!t)return false;
  let aid=null;
  if(t==='__new'){const f=await albumForm('New album',null,'Create');if(!f)return false;aid=newAlbum(f.name,null,f.artist,f.feat).id}else if(t!=='__none')aid=t;
  let p=Date.now();for(const id of ids){const s=songById(id);if(s){s.album=aid;s.pos=p++;await put('songs',s)}}
  toast('Updated '+ids.length+(ids.length===1?' song':' songs'));return true;
}
function pickColor(title){return new Promise(res=>{
  let c;
  openOv(`<h3>${esc(title)}</h3><div class="sw" id="pcw"><button type="button" class="swb auto" data-c="" aria-label="Automatic color">${ic('close',14)}</button>${PAL.map(x=>`<button type="button" class="swb" data-c="${x}" style="background:${x}" aria-label="Color ${x}"></button>`).join('')}<label class="swc" aria-label="Custom color"><input type="color" id="pcc" value="#ff5a36">${ic('palette',16)}</label></div><div class="bt"><button class="pill" id="pcx">Cancel</button><button class="pill acc" id="pco">Apply</button></div>`);
  const mark=()=>{document.querySelectorAll('#pcw .swb').forEach(b=>b.classList.toggle('on',c!==undefined&&(b.dataset.c||'').toLowerCase()===(c||'').toLowerCase()));$('#pcw .swc').classList.toggle('on',!!c&&!PAL.some(p=>p.toLowerCase()===c.toLowerCase()))};
  $('#pcw').onclick=e=>{const b=e.target.closest('.swb');if(!b)return;c=b.dataset.c;mark()};
  $('#pcc').oninput=e=>{c=e.target.value;mark()};
  const close=v=>{closeOv();res(v)};
  $('#pcx').onclick=()=>close(null);
  $('#pco').onclick=()=>close(c===undefined?null:c);
  $('#ov').onclick=e=>{if(e.target.id==='ov')close(null)};
})}
async function bulkColor(ids){
  const c=await pickColor('Color for '+ids.length+(ids.length===1?' song':' songs'));if(c===null)return false;
  for(const id of ids){const s=songById(id);if(s){s.color=c||null;await put('songs',s)}}
  toast('Color updated');return true;
}
function bulkTag(ids){return new Promise(res=>{
  openOv(`<h3>Tag ${ids.length} ${ids.length===1?'song':'songs'}</h3><label for="ta">Artist</label><input type="text" id="ta" maxlength="120" placeholder="Keep current"><label for="tf">Featuring artist (added to each song)</label><input type="text" id="tf" maxlength="120" placeholder="None"><label>Cover art (optional)</label><button type="button" class="pill" id="tcb">Choose image</button><span id="tcn" style="margin-left:10px;color:var(--mute);font-size:13px"></span><label for="tl">Album</label><input type="text" id="tl" maxlength="80" placeholder="Keep current"><div class="chips" id="tch">${albums.map(a=>`<button type="button" class="chip" data-n="${esc(a.name)}">${esc(a.name)}</button>`).join('')}</div><label for="trc">Record</label><input type="text" id="trc" maxlength="80" placeholder="Keep current"><div class="chips" id="trch">${knownRecs().map(r=>`<button type="button" class="chip" data-n="${esc(r)}">${esc(r)}</button>`).join('')}</div><label>Remove from these songs</label><div class="chips wrap" id="trm"><button type="button" class="chip" data-r="artist">Artist</button><button type="button" class="chip" data-r="feat">Featuring</button><button type="button" class="chip" data-r="album">Album</button><button type="button" class="chip" data-r="rec">Record</button><button type="button" class="chip" data-r="cover">Cover</button></div><div class="bt"><button class="pill" id="tx">Cancel</button><button class="pill acc" id="to">Apply</button></div>`);
  $('#tch').onclick=e=>{const c=e.target.closest('.chip');if(c)$('#tl').value=c.dataset.n};
  $('#trch').onclick=e=>{const c=e.target.closest('.chip');if(c)$('#trc').value=c.dataset.n};
  const RM=new Set(),RMF={artist:['#ta'],feat:['#tf'],album:['#tl','#tch'],rec:['#trc','#trch']};
  const rmSync=()=>{for(const k in RMF)RMF[k].forEach(q=>{const e=$(q);if(!e)return;if(e.tagName==='INPUT'){e.disabled=RM.has(k);if(RM.has(k))e.value=''}else{e.style.opacity=RM.has(k)?.4:'';e.style.pointerEvents=RM.has(k)?'none':''}});
    const cb=$('#tcb');cb.disabled=RM.has('cover');cb.style.opacity=RM.has('cover')?.4:'';if(RM.has('cover')){cvr=null;$('#tcn').textContent=''}};
  $('#trm').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;const k=c.dataset.r;RM.has(k)?RM.delete(k):RM.add(k);c.classList.toggle('on',RM.has(k));c.setAttribute('aria-pressed',RM.has(k));rmSync()};
  let cvr=null;const fi=document.createElement('input');fi.type='file';fi.accept='image/*,video/*';
  $('#tcb').onclick=()=>fi.click();
  fi.onchange=async()=>{const x=fi.files[0];if(!x)return;cvr=await makeCoverX(x);$('#tcn').textContent=cvr?x.name:(MEDERR==='cancel'?'':(MEDERR||'Could not read that image'))};
  {const A=[...new Set(ids.map(id=>{const x=songById(id);return x?artOf(x):''}))];if(A.length===1&&A[0])$('#ta').value=A[0]}
  const close=v=>{closeOv();res(v)};
  $('#tx').onclick=()=>close(false);
  $('#to').onclick=async()=>{
    const ar=$('#ta').value.trim(),al=$('#tl').value.trim(),ft=$('#tf').value.replace(/\s+/g,' ').trim();
    const rc=normRec($('#trc').value);
    if(!ar&&!al&&!ft&&!cvr&&!rc&&!RM.size)return close(false);
    let aid=null;if(al){const ex=albums.find(a=>a.name.toLowerCase()===al.toLowerCase());aid=ex?ex.id:newAlbum(al).id}
    const cref=cvr&&cvr.media?await medSave(cvr.media):null,oldm=[];
    if(cvr&&aid){const A=albums.find(a=>a.id===aid);if(A){oldm.push(A.cmedia&&A.cmedia.id);A.cover=cvr.data;A.ccol=cvr.color;if(cref)A.cmedia=Object.assign({},cref);else delete A.cmedia;await put('albums',A)}}let p=Date.now();
    const ulist=[];
    for(const id of ids){const s=songById(id);if(!s)continue;const prev=uSnapSong(s),b0=JSON.stringify(UE_KEYS.map(k=>s[k]));if(RM.has('artist'))delete s.artist;if(RM.has('feat'))s.feat=[];if(RM.has('album')){s.album=null;delete s.pos}if(RM.has('rec'))delete s.rec;if(RM.has('cover')){oldm.push(s.cmedia&&s.cmedia.id);delete s.cover;delete s.ccol;delete s.cmedia;delete s.keepcov}if(ar)s.artist=ar;if(ft){const f=featOf(s).slice();if(!f.some(x=>sameArt(x,ft)))f.push(ft);s.feat=f}if(ar||ft)s.feat=featOf(s).filter(x=>!sameArt(x,s.artist||''));if(aid){s.album=aid;s.pos=p++}if(rc)s.rec=rc;if(cvr){oldm.push(s.cmedia&&s.cmedia.id);s.cover=cvr.data;s.ccol=cvr.color;if(cref)s.cmedia=Object.assign({},cref);else delete s.cmedia}await put('songs',s);if(b0!==JSON.stringify(UE_KEYS.map(k=>s[k])))ulist.push({id:s.id,prev})}
    if(RM.size&&ulist.length)uPush('Removed tags from '+ulist.length+(ulist.length===1?' song':' songs'),'songedits',{list:ulist});
    toast(RM.size?'Tags removed. Undo is in Settings':'Tags updated');close(true);medGC(oldm);
  };
  $('#ov').onclick=e=>{if(e.target.id==='ov')close(false)};
})}

async function bulkDelete(ids){
  const r=await choose('Delete '+ids.length+(ids.length===1?' song?':' songs?'),[{label:'Delete from library',value:1,danger:true}]);if(!r)return false;
  const sn=snapSongs(ids);await dropSongs(ids);
  uPush('Deleted '+ids.length+(ids.length===1?' song':' songs'),'songs',{sn});
  toast('Deleted '+ids.length+(ids.length===1?' song':' songs')+'. Undo is in Settings');return true;
}
function selIds(){const l=curList().filter(s=>selSet.has(s.id)).map(s=>s.id);return l.concat([...selSet].filter(id=>!l.includes(id)))}

const fmtDate=t=>new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});

/* volume and mute */
let lastVol=1;
function paintVol(){const z=uvol===0;document.querySelectorAll('.mt2').forEach(e=>e.classList.toggle('on',z));document.querySelectorAll('[data-vi]').forEach(e=>{const k=z?'volx':'vol';if(e.dataset.k!==k){e.dataset.k=k;e.innerHTML=ic(k,+e.dataset.s||20)}})}
function setVol(v){v=Math.max(0,Math.min(1,v));uvol=v;if(!(XF.live||XF.ov||XF.inr||LP.busy))au.volume=v;if(v>0)lastVol=v;const p=Math.round(v*100);['#vol','#fvol','#mvl','#nbvl'].forEach(q=>{const r=$(q);if(r){r.value=p;r.style.setProperty('--p',p+'%')}});paintVol()}
function toggleMute(){const c=uvol;if(c>0){lastVol=c;setVol(0)}else setVol(lastVol||1);vpTimer()}

/* theme */
function curTheme(){return document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
/* custom theme: any background colour, every other colour derived for readable contrast */
const CT={hex:'#1e293b',mode:'dark',adj:false};
try{const h=localStorage.getItem('tracks-custom-bg');if(/^#[0-9a-f]{6}$/i.test(h||''))CT.hex=h.toLowerCase()}catch(e){}
const hex2rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const rgb2hex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const linC=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};
const lumC=c=>.2126*linC(c[0])+.7152*linC(c[1])+.0722*linC(c[2]);
const crC=(a,b)=>{const x=lumC(a),y=lumC(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const mixC=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function customVars(hex){
  let bg=hex2rgb(hex),adj=false;
  const WT=[244,244,242],BT=[17,17,17],dark=crC(bg,WT)>=crC(bg,BT),ext=dark?[0,0,0]:[255,255,255],text=dark?WT:BT;
  for(let i=0;i<40&&crC(bg,text)<6;i++){bg=mixC(bg,ext,.04);adj=true}
  const toward=dark?[255,255,255]:[0,0,0];
  let surf=mixC(bg,toward,.07),surf2=mixC(bg,toward,.14);
  for(let t=.14;t>0&&crC(text,surf2)<5.5;t-=.02)surf2=mixC(bg,toward,t);
  let mute=mixC(text,bg,.32);
  for(let t=.32;t>0&&(crC(mute,bg)<4.8||crC(mute,surf2)<4.5);t-=.04)mute=mixC(text,bg,t);
  let acct=[255,90,54];
  for(let t=0;t<1&&crC(acct,bg)<4.5;t+=.05)acct=mixC([255,90,54],text,t);
  const line=mixC(bg,text,.16);
  return{bg,surf,surf2,text,mute,line,acct,mode:dark?'dark':'light',adj,hex:rgb2hex(bg)}
}
function clearCustom(){const S=document.documentElement.style;['--bg','--surf','--surf2','--text','--mute','--line','--bgc','--sfc','--acct'].forEach(k=>S.removeProperty(k));S.colorScheme=''}
function applyCustom(hex){
  const c=customVars(hex),S=document.documentElement.style,j=a=>a.map(Math.round).join(',');
  S.setProperty('--bg',rgb2hex(c.bg));S.setProperty('--surf',rgb2hex(c.surf));S.setProperty('--surf2',rgb2hex(c.surf2));
  S.setProperty('--text',rgb2hex(c.text));S.setProperty('--mute',rgb2hex(c.mute));S.setProperty('--line',rgb2hex(c.line));
  S.setProperty('--bgc',j(c.bg));S.setProperty('--sfc',j(c.surf));S.setProperty('--acct',rgb2hex(c.acct));S.colorScheme=c.mode;
  CT.mode=c.mode;CT.adj=c.adj;CT.shown=c.hex;
}
function paintTheme(){
  const r=document.documentElement,t=curTheme();
  if(t==='custom'&&!r.style.getPropertyValue('--bg'))applyCustom(CT.hex);
  const mode=t==='custom'?CT.mode:(t==='dark'?'dark':'light');r.dataset.mode=mode;
  document.querySelectorAll('.setg[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='custom'?(CT.shown||CT.hex):(t==='dark'?'#0b0b0c':'#f6f6f4');
}
function setTheme(t,save){const r=document.documentElement;r.classList.add('tt');r.dataset.theme=t;if(t==='custom')applyCustom(CT.hex);else clearCustom();if(save)try{localStorage.setItem('tracks-theme',t)}catch(e){}paintTheme();setTimeout(()=>r.classList.remove('tt'),260)}
function setCustomBg(hex,save){CT.hex=hex.toLowerCase();if(save)try{localStorage.setItem('tracks-custom-bg',CT.hex)}catch(e){}setTheme('custom',save)}
(function(){try{if(localStorage.getItem('tracks-theme')==='custom'){document.documentElement.dataset.theme='custom';applyCustom(CT.hex)}}catch(e){}paintTheme();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',paintTheme)}catch(e){}})();

/* layout: always automatic (phone vs PC is detected). The old forced-layout and interface-style choices are forgotten */
/* the same computer-or-not test the loader (ui.js) used to pick the interface, plus a window wide enough for the PC layout */
function detectLayout(){return(window.__UI&&window.__UI.pc&&innerWidth>=640)?'pc':'phone'}
function curLayout(){return detectLayout()}
function applyLayout(){document.documentElement.dataset.layout=curLayout();try{dockSync()}catch(e){}if(typeof npApply==='function')npApply()}
applyLayout();
addEventListener('resize',()=>{applyLayout()});
/* mouse wheel over the player-bar volume button or slider changes the volume */
/* attached to the player bar itself (a non-passive wheel listener on the document slows down scrolling everywhere) */
function npbWheel(e){const t=e.target.closest&&e.target.closest('.nr .mt,#nbvl');if(!t)return;e.preventDefault();setVol(Math.min(1,Math.max(0,uvol+(e.deltaY<0?.05:-.05))))}
/* movable section bar: Albums / Songs / Playlists can sit on top (default), left, right or bottom. The same buttons move, so every existing handler keeps working */
const DOCKS=['left','right','bottom'];/* the top bar style is gone: the compact navigation bar sits left (default), right or bottom */
const getDock=()=>{const v=LS('tracks-dock');return DOCKS.includes(v)?v:'left'};
function applyDock(d){
  const tabs=document.querySelector('.tabs'),dock=$('#dock');
  document.documentElement.dataset.dock=d;
  if(!tabs||!dock)return;
  if(tabs.parentNode!==dock)dock.appendChild(tabs);
}
function setDock(d){if(!DOCKS.includes(d))return;LS('tracks-dock',d);applyDock(d);try{dockSync()}catch(e){}if(typeof npApply==='function')npApply();an($('#dock'),[{opacity:0},{opacity:1}],{duration:260,easing:EASE})}
[['t1','album'],['t2','note'],['t3','plist']].forEach(([id,k])=>{const b=$('#'+id);if(b&&!b.querySelector('.tic')){const t=b.textContent;b.innerHTML=ic(k,24).replace('class="ic"','class="ic tic"')+'<span class="tl">'+esc(t)+'</span>'}});
applyDock(getDock());
/* navigation bar size: drag the bar's inner edge to shrink it (never larger than the normal size); narrow enough = icons only */
const dkMax=()=>{const pc=document.documentElement.dataset.layout==='pc',d=getDock();return d==='bottom'?(pc?72:66):(pc?112:84)};
function dockSync(){
  const R=document.documentElement,d=getDock();let icons=false;
  R.style.removeProperty('--dw');R.style.removeProperty('--dbh');R.style.removeProperty('--dwf');R.style.removeProperty('--dbf');
  const pc=R.dataset.layout==='pc',mn=pc&&LS('tracks-dkmin')==='1';R.dataset.dkmin=mn?'on':'off';
  /* PC: one generous size for the navigation bar (labels and large covers); phones keep their own sizes */
  if(d==='left'||d==='right'){let w=+LS('tracks-dockw')||0;w=pc?92:((w&&w<dkMax())?Math.max(58,w):72);R.style.setProperty('--dwf',w+'px');R.style.setProperty('--dw',(mn?0:w)+'px');icons=pc?false:w<84}
  else if(d==='bottom'){let h=+LS('tracks-dockh')||0;h=pc?70:((h&&h<dkMax())?Math.max(54,h):54);R.style.setProperty('--dbf',h+'px');R.style.setProperty('--dbh',(mn?0:h)+'px');icons=pc?true:h<60}
  R.dataset.dockc=icons?'on':'off';
  try{hbPlace()}catch(e){}
}
/* custom icon layout: Add, Cloud sync, Queue and Settings can sit in the header (left or right), on a side or bottom bar, or be hidden. The same buttons move, so every handler keeps working */
const IC_KEYS=['plus','cloud','qk','gear'];
const IC_POS=[['hl','Top left'],['hr','Top right'],['nl','Bar start'],['nr','Bar end'],['off','Hide']];
/* look options: sh shape, bg background, sd shadow, bw border width (null = the style's own), gs icon size inside the button (%), col button colour and ink icon colour (null = automatic), tf = size and spacing also drive the tabs, ts = tab style */
const IC_SH=[['circle','Circle'],['round','Rounded'],['squircle','Squircle'],['square','Square'],['plain','Plain']];
const IC_BG=[['auto','Default'],['glass','Glass'],['solid','Solid'],['none','None'],['outline','Outline'],['soft','Soft tint'],['accent','Color'],['gradient','Gradient'],['neon','Neon']];
const IC_SD=[['auto','Default'],['none','None'],['soft','Soft'],['strong','Strong'],['glow','Glow']];
const IC_TS=[['auto','Default'],['pill','Pill'],['under','Underline'],['outline','Outline'],['soft','Soft tint']];
const IC_LIM={size:[24,80],gap:[0,48],gs:[30,90],bw:[0,6],bs:[24,96],off:[-60,60]};
/* look options: sh shape, bg background, sd shadow, bw border width (null = the style's own), gs icon size inside the button (%), col custom button colour (null = automatic),
   bs / bx / by = per button size and nudge (px), tsz / tgp = tab size and spacing (null = follow the buttons), ts = tab style */
const icDef=()=>({on:false,pos:{plus:'hl',cloud:'hl',qk:'hr',gear:'hr'},ord:IC_KEYS.slice(),tabs:['t1','t2','t3'],size:44,gap:8,sh:'circle',bg:'auto',sd:'auto',bw:null,gs:52,col:null,bs:{},bx:{},by:{},tsz:null,tgp:null,ts:'auto'});
const ICP=icDef();
/* loads (and sanitises) a saved or preset layout into ICP. Old saves still load; icon colour, accent icons and the linked tab switch were dropped */
/* sizes, spacing and positions are no longer customizable: whatever an old save or preset holds, the buttons keep the standard size and place */
function icFix(){const d=icDef();ICP.size=44;ICP.gap=8;ICP.gs=52;ICP.tsz=null;ICP.tgp=null;ICP.bs={};ICP.bx={};ICP.by={};ICP.ord=d.ord;ICP.tabs=d.tabs;ICP.pos=d.pos}
function icLoad(j){
  Object.keys(ICP).forEach(k=>delete ICP[k]);Object.assign(ICP,icDef());
  if(!j||typeof j!=='object')return;
  const num=(v,l)=>(v===null||v===undefined||v===''||!isFinite(v))?null:Math.min(l[1],Math.max(l[0],Math.round(+v)));
  ICP.on=!!j.on;
  IC_KEYS.forEach(k=>{if(j.pos&&IC_POS.some(p=>p[0]===j.pos[k]))ICP.pos[k]=j.pos[k]});
  if(Array.isArray(j.ord)&&j.ord.length===4&&IC_KEYS.every(k=>j.ord.includes(k)))ICP.ord=j.ord.slice();
  if(Array.isArray(j.tabs)&&j.tabs.length===3&&['t1','t2','t3'].every(k=>j.tabs.includes(k)))ICP.tabs=j.tabs.slice();
  let v;
  if((v=num(j.size,IC_LIM.size))!==null)ICP.size=v;
  if((v=num(j.gap,IC_LIM.gap))!==null)ICP.gap=v;
  if((v=num(j.gs,IC_LIM.gs))!==null)ICP.gs=v;
  ICP.bw=num(j.bw,IC_LIM.bw);
  ICP.tsz=num(j.tsz,IC_LIM.size);ICP.tgp=num(j.tgp,IC_LIM.gap);
  if(IC_SH.some(p=>p[0]===j.sh))ICP.sh=j.sh;
  if(IC_BG.some(p=>p[0]===j.bg))ICP.bg=j.bg;
  if(IC_SD.some(p=>p[0]===j.sd))ICP.sd=j.sd;
  if(IC_TS.some(p=>p[0]===j.ts))ICP.ts=j.ts;
  if(/^#[0-9a-f]{6}$/i.test(j.col||''))ICP.col=j.col.toLowerCase();
  [['bs',IC_LIM.bs],['bx',IC_LIM.off],['by',IC_LIM.off]].forEach(([m,l])=>{if(j[m]&&typeof j[m]==='object')IC_KEYS.forEach(k=>{const x=num(j[m][k],l);if(x!==null&&(m==='bs'||x!==0))ICP[m][k]=x})});
  if(ICP.pos.gear==='off')ICP.pos.gear='hr';
  icFix();
}
try{icLoad(JSON.parse(LS('tracks-icp')||'null'))}catch(e){}
icFix();
if(ICP.pos.gear==='off')ICP.pos.gear='hr';/* Settings can never be hidden, or there would be no way back */
/* the bar placements need a left, right or bottom bar: with the bar on top those buttons stay in the header */
const icEff=k=>({plus:'hl',cloud:'hl',qk:'hr',gear:'hr'})[k];/* fixed places: Add on the left, Settings on the right (the player bar takes both over while a song plays) */
/* readable icon colour on a custom button colour (automatic, there is no icon colour setting) */
const icInk=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16));return (0.299*v[0]+0.587*v[1]+0.114*v[2])>160?'#111111':'#ffffff'};
/* the look settings (shadow, border, colour, glyph size, tab size) become attributes and CSS variables on the page */
function icLook(R){
  const at=(a,v)=>{if(v===null||v===undefined)R.removeAttribute('data-'+a);else R.setAttribute('data-'+a,v)},pv=(n,v)=>{if(v===null||v===undefined)R.style.removeProperty(n);else R.style.setProperty(n,v)};
  pv('--ics',ICP.size+'px');pv('--icg',ICP.gap+'px');pv('--icgs',(ICP.gs/100).toFixed(2));
  pv('--icts',ICP.tsz===null?null:ICP.tsz+'px');pv('--ictg',ICP.tgp===null?null:ICP.tgp+'px');
  pv('--icbw',ICP.bw===null?null:ICP.bw+'px');pv('--icbase',ICP.col);pv('--ici',ICP.col?icInk(ICP.col):null);
  at('icsd',ICP.sd==='auto'?null:ICP.sd);at('icbw',ICP.bw===null?null:'on');at('iccol',ICP.col?'on':null);
  at('ict','on');at('icts',ICP.ts==='auto'?null:ICP.ts);
}
function icApply(){
  const R=document.documentElement,top=$('#top'),hrow=top&&top.querySelector('.hr'),tabs=document.querySelector('.tabs');
  if(!top||!hrow||!tabs)return;
  if(R.dataset.hb==='dock')delete R.dataset.hb;
  const mk=id=>$('#'+id)||Object.assign(document.createElement('div'),{id});
  const G={hl:mk('ihl'),hr:mk('ihr'),nl:mk('hbx'),nr:mk('hby')},host=tabs.parentNode;
  if(G.hl.parentNode!==hrow||hrow.firstChild!==G.hl)hrow.insertBefore(G.hl,hrow.firstChild);
  if(G.hr.parentNode!==hrow||hrow.lastChild!==G.hr)hrow.appendChild(G.hr);
  if(G.nl.parentNode!==host||G.nl.nextSibling!==tabs)host.insertBefore(G.nl,tabs);
  if(G.nr.parentNode!==host||G.nr.previousSibling!==tabs)host.insertBefore(G.nr,tabs.nextSibling);
  const B={plus:$('#plus'),cloud:$('#cb'),qk:$('#qk'),gear:$('#gear')},want={hl:[],hr:[],nl:[],nr:[]};
  ICP.ord.forEach(k=>{const b=B[k];if(!b)return;const p=icEff(k);b.classList.toggle('icoff',p==='off');if(p!=='off')want[p].push(b)});
  Object.keys(G).forEach(g=>{const cur=[...G[g].children].filter(x=>!x.classList.contains('icoff'));if(cur.length!==want[g].length||cur.some((x,i)=>x!==want[g][i]))want[g].forEach(b=>G[g].appendChild(b))});
  /* per button size and nudge */
  IC_KEYS.forEach(k=>{const b=B[k];if(!b)return;const s=ICP.bs[k],x=ICP.bx[k]||0,y=ICP.by[k]||0;
    if(s)b.style.setProperty('--bs',s+'px');else b.style.removeProperty('--bs');
    b.style.translate=(x||y)?x+'px '+y+'px':''});
  R.dataset.ic='on';R.dataset.icsh=ICP.sh;R.dataset.icb=ICP.bg;
  icLook(R);
  ICP.tabs.forEach((t,i)=>{const e=$('#'+t);if(e)e.style.order=String(i)});
}
function icRestore(){
  const R=document.documentElement,top=$('#top'),hrow=top&&top.querySelector('.hr'),plus=$('#plus'),gear=$('#gear'),cb=$('#cb'),qk=$('#qk');
  ['ic','icsh','icb','ica','icsd','icbw','iccol','icink','ict','icts'].forEach(a=>R.removeAttribute('data-'+a));
  ['--ics','--icg','--icgs','--icts','--ictg','--icbw','--icbase','--ici'].forEach(v=>R.style.removeProperty(v));
  [plus,cb,qk,gear].forEach(b=>{if(b){b.classList.remove('icoff');b.style.removeProperty('--bs');b.style.translate=''}});
  ['t1','t2','t3'].forEach(t=>{const e=$('#'+t);if(e)e.style.order=''});
  if(hrow&&plus&&gear){hrow.insertBefore(plus,hrow.firstChild);if(cb)plus.after(cb);hrow.appendChild(gear);if(qk&&top)top.insertBefore(qk,$('#tb'))}
  ['ihl','ihr','hbx','hby'].forEach(id=>{const g=$('#'+id);if(g)g.remove()});
}
function hbPlace(){/* keeps the header buttons in their default places unless the custom icon layout is on */
  if(ICP.on){icApply();return}
  if(document.documentElement.dataset.ic)icRestore();
}
try{new ResizeObserver(()=>{try{hbPlace()}catch(e){}}).observe($('#top'))}catch(e){}
try{hbPlace()}catch(e){}
(function(){
  const dock=$('#dock');if(!dock)return;
  document.querySelectorAll('.tab').forEach(t=>{t.title=t.textContent.trim()});
  dockSync();
})();
/* the old top bar color setting is gone: forget what it stored */
/* top bar look: transparency (0 = solid, 100 = clear) and blur, each with its own reset. null = the app's default look */
const TOPB={a:null,b:null},TOPB_D={a:34,b:18};/* 34% transparency + 18px blur = exactly the original look */
(function(){const rd=(k,mx)=>{try{const v=localStorage.getItem(k);if(v===null)return null;const n=Math.round(+v);return isFinite(n)?Math.min(mx,Math.max(0,n)):null}catch(e){return null}};TOPB.a=rd('tracks-tpa',100);TOPB.b=rd('tracks-tpb',40)})();
function topbApply(){
  const R=document.documentElement;
  if(TOPB.a===null&&TOPB.b===null){R.removeAttribute('data-tpb');['--tpa','--tpa1','--tpad','--tpbl'].forEach(v=>R.style.removeProperty(v));return}
  const a=TOPB.a===null?TOPB_D.a:TOPB.a,b=TOPB.b===null?TOPB_D.b:TOPB.b;
  const lo=1-a/100;/* lower edge of the bar; the top edge is a little more solid, as in the default gradient; the navigation bar is flat */
  R.setAttribute('data-tpb','1');R.style.setProperty('--tpa',lo.toFixed(2));R.style.setProperty('--tpa1',Math.min(1,lo*1.3636).toFixed(2));R.style.setProperty('--tpad',Math.min(1,lo*1.2121).toFixed(2));R.style.setProperty('--tpbl',b+'px');
}
function topbSet(k,v,save){TOPB[k]=v;if(save)try{const key='tracks-'+(k==='a'?'tpa':'tpb');v===null?localStorage.removeItem(key):localStorage.setItem(key,String(v))}catch(e){}topbApply()}
topbApply();
const BGP=['#000000','#1c1c1e','#0f172a','#102a1f','#2b1220','#241638','#f4ecd8','#e3f2e9','#dbeafe','#fde7ef'];
let setTab='app';
const HINT={on:LS('tracks-hints')!=='0'};
/* Songs toolbar: the classic round search, select and sort buttons */
function tbmApply(){document.documentElement.dataset.tbm='legacy';const sb=document.getElementById('sb');if(sb){sb.classList.remove('open');const t=document.getElementById('tb');if(t)t.classList.remove('so')}}
tbmApply();
const GEST={on:true};/* swipe from the edge to go back is always on */
/* PC: right-click empty space opens the Add / Create menu at the cursor; right-click a song, album, playlist or folder opens its 3-dots menu */
const RCA={on:LS('tracks-rcadd')!=='0'};
const RCI={on:LS('tracks-rcitem')!=='0'};
let ctxAt=null;
document.addEventListener('contextmenu',e=>{
  if((!RCA.on&&!RCI.on)||document.documentElement.dataset.layout!=='pc'||e.defaultPrevented)return;
  const t=e.target;if(!t||!t.closest||!t.closest('#main'))return;
  if($('#ov').classList.contains('open')||$('#full').classList.contains('open')||qOpen||selMode||gMode)return;
  const it=t.closest('.row,.acard,.fcard');
  if(it){
    if(!RCI.on)return;
    const d=it.querySelector('.k[data-act=menu],.alm,.fm');if(!d)return;
    e.preventDefault();d.click();return;/* same compact popup as the 3-dots button */
  }
  if(!RCA.on||t.closest('button,a,input,textarea,select,label,video,img,[data-act],[contenteditable]'))return;
  const p=$('#plus');if(!p||p.classList.contains('off'))return;
  e.preventDefault();p.click();
},true);
/* PC: right-click the cover or the song name in the big player, the player bar at the bottom and the Now playing panel opens the same song popup as the 3 dots (follows the "right-click a song" switch) */
document.addEventListener('contextmenu',e=>{
  if(!RCI.on||document.documentElement.dataset.layout!=='pc'||e.defaultPrevented)return;
  const t=e.target;if(!t||!t.closest)return;
  const inFull=!!t.closest('#fc .fcv>.cov,#fc .mptx'),inBar=!!t.closest('#npb .nc,#npb .nt,#np .npc,#np .npn');
  if(!inFull&&!inBar)return;
  if(inFull&&!$('#full').classList.contains('open'))return;
  if($('#ov').classList.contains('open'))return;
  const s=cur&&songById(cur);if(!s)return;
  e.preventDefault();songMenu(s.id,null);
},true);
const HDAC={on:LS('tracks-hdac')!=='0'};
const hdacApply=()=>document.documentElement.setAttribute('data-hdac',HDAC.on?'on':'off');
hdacApply();
const hintApply=()=>document.documentElement.setAttribute('data-hints',HINT.on?'on':'off');
hintApply();
function openSettings(){
  /* settings icons that the shared icon set does not have yet */
  {const SI={s_phones:'M12 1a9 9 0 00-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7a9 9 0 00-9-9z',
    s_bulb:'M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z',
    s_hist:'M13 3a9 9 0 00-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0013 21a9 9 0 000-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
    s_stats:'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z',
    s_disc:'M12 2a10 10 0 100 20 10 10 0 000-20zm0 14a4 4 0 110-8 4 4 0 010 8zm0-6a2 2 0 100 4 2 2 0 000-4z',
    s_user:'M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
    s_swap:'M9 3L5 7l4 4V8h7V6H9V3zm6 10v3H8v2h7v3l4-4-4-4z',
    s_globe:'M12 2a10 10 0 100 20 10 10 0 000-20zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14a8.2 8.2 0 010-4h3.38a16.5 16.5 0 000 4H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 015.08 16zm2.95-8H5.08a7.99 7.99 0 014.33-3.56A15.65 15.65 0 008.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66a14.7 14.7 0 010-4h4.68a14.7 14.7 0 010 4zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14a16.5 16.5 0 000-4h3.38a8.2 8.2 0 010 4h-3.38z',
    s_link:'M3.9 12a3.1 3.1 0 013.1-3.1h4V7H7a5 5 0 000 10h4v-1.9H7A3.1 3.1 0 013.9 12zM8 13h8v-2H8v2zm9-6h-4v1.9h4a3.1 3.1 0 010 6.2h-4V17h4a5 5 0 000-10z',
    s_shield:'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z',
    s_kbd:'M20 5H4c-1.1 0-1.99.9-1.99 2L2 17c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-1 2H5v-2h2v2zm0-3H5V8h2v2zm9 7H8v-2h8v2zm0-4h-2v-2h2v2zm0-3h-2V8h2v2zm3 3h-2v-2h2v2zm0-3h-2V8h2v2z',
    s_books:'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z'};
    for(const k in SI)if(!ICON[k])ICON[k]=SI[k]}
  const opt=(a,v,k,lb)=>`<button type="button" class="setg" ${a}="${v}" title="${lb}" aria-label="${lb}">${ic(k,17)}</button>`;
  const chev='<svg class="ch" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /* row that opens something (icon, label, optional value pill, chevron) */
  const row=(x,k,l,v,tip,hot)=>`<button type="button" class="tx-rw" data-x="${x}"${tip?` title="${tip}"`:''}>${ic(k,15)}<span class="l">${l}</span>${v?`<span class="v${hot?' hot':''}">${v}</span>`:''}${chev}</button>`;
  /* row with a switch; `a` is the attribute the click handler looks for */
  const tg=(a,k,l,tip)=>`<button type="button" class="tx-rw" ${a} role="switch" aria-checked="false"${tip?` title="${tip}"`:''}>${ic(k,15)}<span class="l">${l}</span><i class="tx-tg" aria-hidden="true"></i></button>`;
  /* slider row; `rst` adds the reset-to-default button */
  const sl=(id,l,min,max,rst,wid)=>`<div class="tx-sl${rst?' dflt':''}"${wid?` id="${wid}"`:''}><span>${l}</span><input type="range" class="rng" id="${id}" min="${min}" max="${max}" aria-label="${l}"><b></b>${rst?`<button type="button" class="rsb" data-tpr="${rst}" aria-label="Reset ${l.toLowerCase()} to default" title="Reset to default">${ic('rst',14)}</button>`:''}</div>`;
  const TABS=[['app','Look','palette'],['play','Playback','play'],['lib','Library','s_books'],['keys','Keybinds','s_kbd'],['data','Backup','cloud']];
  openOv(`<div class="tx-w"><div class="tx-sb"><h3>Settings</h3><div class="tx-tabs" role="tablist">${TABS.map(t=>`<button type="button" class="tx-tb" role="tab" data-tab="${t[0]}">${ic(t[2],16)}${t[1]}${t[0]==='data'&&SWU.w?'<i class="tdot"></i>':''}</button>`).join('')}</div>
    <div class="tx-ft"><button type="button" class="tx-fb" data-uundo="1" aria-label="Undo last change" disabled>${ic('undo',14)}Undo</button><button type="button" class="tx-fb ac" data-x="cloud" aria-label="Google Drive sync" title="Google Drive sync">${ic('cloud',14)}Sync</button></div><div class="tx-ul" id="st-ulab">Nothing to undo</div></div>
  <div class="tx-mn"><div class="tx-mh"><b id="tx-ttl">Look</b><button type="button" class="tx-x" id="st-done" aria-label="Close settings">${ic('close',16)}</button></div><div class="tx-pgs">
  <section class="tx-pg" data-p="app">
    <div class="tx-cd"><h4>Navigation bar</h4><div class="tx-bd"><div class="tx-sg">${opt('data-d','left','dkl','Left')}${opt('data-d','right','dkr','Right')}${opt('data-d','bottom','dkb','Bottom')}</div></div></div>
    <div class="tx-cd"><h4>Animations</h4><div class="tx-bd"><div class="tx-sg" id="anst"><button type="button" class="chip" data-v="all" title="Everywhere">All</button><button type="button" class="chip" data-v="big" title="Players and album pages">Players</button><button type="button" class="chip" data-v="off">Off</button></div></div></div>
    <div class="tx-cd"><h4>Theme</h4><div class="tx-bd"><div class="tx-sg">${opt('data-t','light','sun','Light')}${opt('data-t','dark','moon','Dark')}${opt('data-t','custom','palette','Custom')}</div>
      <div class="cset" id="cset" hidden><div class="sw" id="cbsw">${BGP.map(c=>`<button type="button" class="swb" data-c="${c}" style="background:${c}" aria-label="Background ${c}"></button>`).join('')}<label class="swc" aria-label="Custom color"><input type="color" id="cbk">${ic('palette',16)}</label></div><p class="tx-note" id="cnote"></p></div></div></div>
    <div class="tx-cd"><h4>Top bar</h4><div class="tx-bd">${sl('tpa','Transparency',0,100,'a','tpar')}${sl('tpb','Blur',0,40,'b','tpbr')}<p class="tx-note">Also applies to the navigation bar.</p></div></div>
    <div class="tx-cd eq"><h4>Background</h4><div class="tx-bd"><div class="tx-bg"><div class="thumb" id="tbth"></div><div class="tx-bgb"><span id="tbcap"></span><div class="tx-bgr"><button type="button" class="tx-ad" id="tbip"></button><button type="button" class="tx-ad" id="tbcr">Crop and position</button><button type="button" class="tx-ad dng" id="tbir">Remove</button></div></div></div>
      <div id="tbmore" hidden>${tg('id="tbon"','eye','Show behind the app')}${sl('tbd','Dim',0,90)}${sl('tbb','Blur',0,30)}</div></div></div>
    <div class="tx-cd eq"><h4>Performance mode</h4><div class="tx-bd"><div class="tx-sg" id="pfst"><button type="button" class="chip" data-pf="off">Off</button><button type="button" class="chip" data-pf="auto">Auto</button><button type="button" class="chip" data-pf="on">On</button><button type="button" class="chip" data-pf="custom">Custom</button></div><p class="tx-note" id="pfn"></p><div class="pfl" id="pfl" hidden>${PF.map(k=>`<button type="button" class="pfr" data-pfk="${k[0]}" role="switch" aria-checked="false" title="${k[2]}"><span class="pft"><b>${k[1]}</b></span><i class="pfs" aria-hidden="true"></i></button>`).join('')}</div></div></div>
  </section>
  <section class="tx-pg" data-p="play">
    <div class="tx-cd"><h4>Sound</h4>${row('outdev','s_phones','Output',esc(outName()),'Phone speaker, Bluetooth earbuds, headphones\u2026')}${row('xfopen','shuffle','Transitions',esc(xfSummary()),'Crossfade, gapless and Automix')}</div>
    <div class="tx-cd"><h4>Playlists</h4>${tg('data-lk="1"','heart','Liked Songs','Heart button and a Liked Songs playlist. Likes are kept if you turn it off.')}${tg('data-sp="1"','repeat','Rotation','Your recent favorites, updated automatically.')}</div>
    <div class="tx-cd"><h4>Player</h4>${tg('data-onebtn="1"','plus','Single + button','A single + in the players for Like, Album and Playlist.')}</div>
    <div class="tx-cd"><h4>Tips</h4>${tg('data-hint="1"','s_bulb','Page hints','Tips on empty pages.')}</div>
  </section>
  <section class="tx-pg" data-p="lib">
    <div class="tx-cd"><h4>Manage</h4>${row('uhist','s_hist','History',uHist.length?String(uHist.length):'','See what changed and go back to any step')}${row('stats','s_stats','Stats',null,'Top artists, songs and when you listen')}${row('dups','ccopy','Duplicates',null,'Review and remove extra copies')}${row('miss','search','Missing info',null,'Songs missing artist, album, cover or lyrics')}</div>
    <div class="tx-cd"><h4>Song files</h4>${row('albtag','s_disc','Album tag',ALBTAG_LBL[albTagMode()],'Where the album tag goes when you import songs')}${row('nssplit','s_user','Comma artists',null,'Names that must not be split into artist and featuring')}${tg('data-tagbake="1"','tag','Tags in exports','Write name, artist, album and cover into exported songs (MP3, M4A, FLAC)')}${row('tagscan','tag','Rescan tags',null,'Read the tags inside your files again')}${row('rfbulk','s_swap','Bulk replace',null,'Swap many files at once')}</div>
    <div class="tx-cd wide"><h4>Lyrics</h4><div class="tx-tri">${tg('data-lrl="1"','s_globe','Online','Looks up lyrics on lrclib.net when a song has none. Sends title, artist, album and length.')}${row('lyscan','search','Scan',null,'Look inside your song files')}${row('lymass','plus','Add .lrc',null,'Pick several .lrc files')}</div></div>
    <div class="tx-cd"><h4>Artist pictures</h4>${tg('data-aap="1"','image','Show pictures','Round picture, big name and song count at the top of an artist page. Off: only the name, as before.')}${row('artsp','spotify','Spotify',artSpVal(),'The pictures come from Spotify. This is the same connection as the playlist import.',!spConnected())}${row('artpre','cdl','Load all',artImgCount()?String(artImgCount()):'','Look up every artist now, so each page opens with its picture. Open it again to stop.')}${row('artclr','trash','Clear',null,'Forget the saved pictures')}</div>
    <div class="tx-cd wide"><h4>Music folder</h4><div class="tx-tri">${row('mfold','folder','Folder',mfRowVal(),'Choose the folder on this device')}${MF.fs?tg('data-mfauto="1"','lysync','Auto-check','Look for new songs when traXz opens and while you use it'):''}</div></div>
  </section>
  <section class="tx-pg" data-p="keys"></section>
  <section class="tx-pg" data-p="data">
    <div class="tx-cd eq"><h4>Sync</h4>${row('cloud','cloud','Google Drive',null,'Back up and sync devices')}${row('shares','s_link','Shares',shCount()?String(shCount()):'','Songs, albums and playlists you share with a link')}</div>
    <div class="tx-cd eq"><h4>Device</h4><button type="button" class="tx-rw two" data-x="persist" title="Ask the browser not to clear your songs">${ic('s_shield',15)}<span class="l">Keep on device<small id="stos">Checking\u2026</small></span><span class="v" id="stov"></span>${chev}</button>${row('swu','lysync',SWU.w?'Update available':'Updates',SWU.w?'Install':'',SWU.w?'Restart and update':'See if a new version is ready',SWU.w)}</div>
    <div class="tx-cd wide"><h4>Backup file</h4><div class="tx-tri">${row('bkfull','cdl','Full',null,'Everything in one file')}${row('bksmall','cdl','Small',null,'Playlists and details, no songs')}${row('imp','cul','Restore',null,'Pick a backup file')}</div></div>
  </section>
  </div></div></div>`);
  const sh=$('#ov .sheet');sh.classList.add('setsh','tx');
  const dkPaint=()=>{const d=getDock();sh.querySelectorAll('.setg[data-d]').forEach(b=>b.classList.toggle('on',b.dataset.d===d));sh.querySelectorAll('#anst .chip').forEach(c=>c.classList.toggle('on',c.dataset.v===ANIM.m))};
  const tbPaint=()=>{
    const m=MED.get('theme'),has=!!m;
    $('#tbth').innerHTML=has?`<div class="cov"><img src="${esc(m.poster||medSrc({id:'theme'}).url)}" alt=""></div>`:'<div class="cov" style="background:var(--surf2);color:var(--mute)">+</div>';
    $('#tbcap').textContent=has?(TBG.on?'Showing your '+({img:'image',gif:'GIF',video:'video'}[m.t]||'media')+' behind the app':'Saved, but switched off'):'Nothing added yet';
    $('#tbip').textContent=has?'Change media':'Add image, GIF or video';$('#tbir').style.display=has?'':'none';$('#tbcr').style.display=has?'':'none';
    $('#tbmore').hidden=!has;$('#tbon').setAttribute('aria-checked',!!(has&&TBG.on));
    [['tbd','dim','%'],['tbb','blur','px']].forEach(([id,k,u])=>{const i=$('#'+id);i.value=TBG[k];i.style.setProperty('--p',(TBG[k]/+i.max*100)+'%');i.parentNode.querySelector('b').textContent=TBG[k]+u});
  };
  const tpPaint=()=>{
    [['tpa','a','%'],['tpb','b','px']].forEach(([id,k,u])=>{const i=$('#'+id);if(!i)return;const v=TOPB[k]===null?TOPB_D[k]:TOPB[k];i.value=v;i.style.setProperty('--p',(v/+i.max*100)+'%');i.parentNode.querySelector('b').textContent=v+u;i.parentNode.classList.toggle('dflt',TOPB[k]===null)});
  };
  const npPaint=()=>{
    const m=$('#npmore'),n=$('#npn'),w=$('#npwr'),pc=document.documentElement.dataset.layout==='pc';
    if(m)m.hidden=!NP.on;
    if(w){const mx=npMax();w.max=mx;const v=Math.min(NP.w,mx);w.value=v;w.style.setProperty('--p',(mx>280?Math.min(100,(v-280)/(mx-280)*100):100)+'%');w.parentNode.querySelector('b').textContent=v+'px'}
    if(n)n.textContent=NP.on&&!pc?'Needs the PC layout or a wider window.':'';
  };
  const pfPaint=()=>{sh.querySelectorAll('#pfst .chip').forEach(c=>c.classList.toggle('on',c.dataset.pf===PERF.m));const pl_=$('#pfl');if(pl_){pl_.hidden=PERF.m!=='custom';pl_.querySelectorAll('.pfr').forEach(b=>{const an=!PERF.c[b.dataset.pfk];b.classList.toggle('on',an);b.setAttribute('aria-checked',an?'true':'false')})}const n=$('#pfn');if(n)n.textContent=PERF_NOTE[PERF.m]+(PERF.m==='auto'?(PERF.on?' Active right now.':' Not needed right now.'):'')};
  const paint=()=>{
    paintTheme();
    const cu=curTheme()==='custom';$('#cset').hidden=!cu;
    if(cu){const h=CT.shown||CT.hex;sh.querySelectorAll('#cbsw .swb').forEach(b=>b.classList.toggle('on',b.dataset.c===CT.hex));{const k_=$('#cbk');if(!k_._live&&k_.value!==CT.hex)k_.value=CT.hex}$('#cbsw .swc').classList.toggle('on',!BGP.includes(CT.hex));$('#cnote').textContent=CT.adj?'Adjusted to '+h+' for readable text.':'Text color adjusts automatically.'}
    sh.querySelectorAll('.tx-tb').forEach(b=>{const on=b.dataset.tab===setTab;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});{const t_=$('#tx-ttl'),c_=TABS.find(t=>t[0]===setTab)||TABS[0];if(t_)t_.textContent=c_[1]}
    sh.querySelectorAll('.tx-pg').forEach(p=>p.hidden=p.dataset.p!==setTab);
    if(setTab==='keys'){const kp=sh.querySelector('.tx-pg[data-p=keys]'),st=kp.scrollTop;kp.innerHTML=kbPage();kp.scrollTop=st}
    const sp=sh.querySelector('[data-sp]');if(sp)sp.setAttribute('aria-checked',!!rotOn);const lk_=sh.querySelector('[data-lk]');if(lk_)lk_.setAttribute('aria-checked',!!LIKE.on);const one_=sh.querySelector('[data-onebtn]');if(one_)one_.setAttribute('aria-checked',!!ONE.on);
    const hn=sh.querySelector('[data-hint]');if(hn)hn.setAttribute('aria-checked',!!HINT.on);uPaint();{const rc_=sh.querySelector('[data-rca]');if(rc_)rc_.setAttribute('aria-checked',!!RCA.on);const ri_=sh.querySelector('[data-rci]');if(ri_)ri_.setAttribute('aria-checked',!!RCI.on)}
    const lr_=sh.querySelector('[data-lrl]');if(lr_)lr_.setAttribute('aria-checked',!!LRL.on);const aa_=sh.querySelector('[data-aap]');if(aa_)aa_.setAttribute('aria-checked',!!ARTIMG.on);
    tbPaint();dkPaint();tpPaint();npPaint();pfPaint();{const tb_=sh.querySelector('[data-tagbake]');if(tb_)tb_.setAttribute('aria-checked',String(TB_ON()))}{const ma_=sh.querySelector('[data-mfauto]'),m_=mfMeta();if(ma_)ma_.setAttribute('aria-checked',String(!!(m_&&m_.auto!==false)))}
  };
  paint();stoPaint();
  sh.onclick=e=>{
    if(e.target.closest('#st-done')){closeOv();return}
    {const u_=e.target.closest('[data-uundo]');if(u_){if(!u_.disabled)uUndo();return}}
    {const ko=e.target.closest('[data-kbon]');if(ko){kbRecStop();KB.on=!KB.on;LS('tracks-kbon',KB.on?'1':'0');paint();toast(KB.on?'Keyboard shortcuts are on':'Keyboard shortcuts are off');return}
     if(!KB.on&&e.target.closest('[data-kbe],[data-kbr],[data-kbreset]'))return;
     const ke=e.target.closest('[data-kbe]');if(ke){const id=ke.dataset.kbe;if(KB.rec&&KB.rec.id===id)kbRecStop();else kbRecStart(id,paint);return}
     const kr=e.target.closest('[data-kbr]');if(kr){kbRecStop();kbSet(kr.dataset.kbr,kbDef(kr.dataset.kbr));paint();return}
     if(e.target.closest('[data-kbreset]')){kbRecStop();KB.m={};kbSave();paint();toast('Keys are back to the defaults');return}}
    const tb=e.target.closest('[data-tab]');if(tb){kbRecStop();setTab=tb.dataset.tab;paint();{const pg_=sh.querySelector('.tx-pgs');if(pg_)pg_.scrollTop=0}return}
    {const r_=e.target.closest('[data-tpr]');if(r_){topbSet(r_.dataset.tpr,null,true);tpPaint();return}}
    const pf_=e.target.closest('#pfst .chip');if(pf_){setPerf(pf_.dataset.pf);paint();return}
    const pfr_=e.target.closest('#pfl .pfr');if(pfr_){const k=pfr_.dataset.pfk;setPerfF(k,!PERF.c[k]);paint();return}
    const an_=e.target.closest('#anst .chip');if(an_){setAnim(an_.dataset.v);paint();return}
    const w=e.target.closest('#cbsw .swb');if(w){setCustomBg(w.dataset.c,true);paint();return}
    const aap_=e.target.closest('[data-aap]');if(aap_){ARTIMG.on=!ARTIMG.on;LS('tracks-artpic',ARTIMG.on?'1':'0');if(ARTIMG.on&&!spConnected())toast('Connect Spotify below to load the pictures');paint();try{if(view.artist)render()}catch(x){}return}
    const lrl_=e.target.closest('[data-lrl]');if(lrl_){LRL.on=!LRL.on;LS('tracks-lrclib',LRL.on?'1':'0');paint();return}
    const hn=e.target.closest('[data-hint]');if(hn){HINT.on=!HINT.on;LS('tracks-hints',HINT.on?'1':'0');hintApply();paint();return}
    const rci_=e.target.closest('[data-rci]');if(rci_){RCI.on=!RCI.on;LS('tracks-rcitem',RCI.on?'1':'0');paint();return}
    const rca_=e.target.closest('[data-rca]');if(rca_){RCA.on=!RCA.on;LS('tracks-rcadd',RCA.on?'1':'0');paint();return}
    const lkb_=e.target.closest('[data-lk]');if(lkb_){likeSet(!LIKE.on);paint();return}
    const onb_=e.target.closest('[data-onebtn]');if(onb_){oneSet(!ONE.on);paint();return}
    const sp=e.target.closest('[data-sp]');if(sp){rotSet(!rotOn);paint();return}
    {const tb_=e.target.closest('[data-tagbake]');if(tb_){LS('tracks-tagbake',TB_ON()?'0':'1');paint();return}}
    {const ma_=e.target.closest('[data-mfauto]');if(ma_){const m=mfMeta();if(!m)return toast('Choose a folder first');m.auto=m.auto===false;mfSave(m);paint();return}}
    const x=e.target.closest('[data-x]');
    if(x){const k=x.dataset.x;
      if(k==='stats'){closeOv();setTimeout(statsSheet,380)}
      else if(k==='cloud'){closeOv();setTimeout(cloudSheet,380)}
      else if(k==='shares'){closeOv();setTimeout(sharesSheet,380)}
      else if(k==='bkfull')bkExport(true);
      else if(k==='bksmall')bkExport(false);
      else if(k==='imp')importBackup();
      else if(k==='persist')stoAsk();
      else if(k==='dups'){closeOv();setTimeout(dupSheet,380)}
      else if(k==='uhist'){closeOv();setTimeout(uHistSheet,380)}
      else if(k==='albtag'){closeOv();setTimeout(albTagSheet,380)}
      else if(k==='tagscan'){closeOv();setTimeout(tagRescan,380)}
      else if(k==='artsp'){closeOv();setTimeout(artSpMenu,380)}
      else if(k==='artpre')artPreload();
      else if(k==='artclr'){artImgClear();toast('Saved artist pictures cleared');try{if(view.artist)render()}catch(x){}}
      else if(k==='mfold'){closeOv();setTimeout(mfSheet,380)}
      else if(k==='nssplit'){closeOv();setTimeout(nsSheet,380)}
      else if(k==='miss'){closeOv();setTimeout(()=>missSheet('all'),380)}
      else if(k==='swu')swuAct();
      else if(k==='lyscan')lyScanAll(true);
      else if(k==='lymass'){closeOv();setTimeout(lyMassPick,60)}
      else if(k==='outdev'){closeOv();setTimeout(outSheet,380)}
      else if(k==='xfopen'){closeOv();setTimeout(xfSheet,380)}
      
      else if(k==='rfbulk'){closeOv();rfBulkPick()}
      return}
    const b=e.target.closest('.setg');if(!b)return;
    if(b.dataset.t)setTheme(b.dataset.t,true);else if(b.dataset.d)setDock(b.dataset.d);paint()};
  /* native colour pickers (phones): while the picker is open the page is only recoloured, once per frame.
     No repaint of the sheet and no rewriting of the input's own value (that closes or resets the picker on Android and iOS),
     no transition class and no storage write per event. The colour is saved when the picker closes (change/blur) or after a short pause. */
  const liveColor=(inp,live,commit)=>{
    let raf=0,v='',tm=0;
    const flush=()=>{clearTimeout(tm);if(raf){cancelAnimationFrame(raf);raf=0}if(inp._live){inp._live=0;commit(inp.value||v)}};
    inp.addEventListener('input',()=>{
      v=inp.value;inp._live=1;
      if(!raf)raf=requestAnimationFrame(()=>{raf=0;live(v)});
      clearTimeout(tm);tm=setTimeout(flush,700);
    });
    inp.addEventListener('change',flush);inp.addEventListener('blur',flush);
  };
  liveColor($('#cbk'),v=>{CT.hex=v.toLowerCase();applyCustom(CT.hex);paintTheme()},v=>{setCustomBg(v,true);paint()});
  $('#tbip').onclick=()=>$('#tbi').click();
  $('#tbi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
    const r=await makeThemeMedia(f);if(!r)return cvFail('Could not read that file');
    const o=MED.get('theme');if(o&&o.url)try{URL.revokeObjectURL(o.url)}catch(_){}
    MED.set('theme',{blob:r.blob,t:r.t,poster:r.poster});TBG.p=r.p||null;
    if(!(await medPut({id:'theme',blob:r.blob,t:r.t,poster:r.poster,mod:Date.now()})))toast('Could not keep it on this device, it will be lost when you close the app');
    TBG.on=true;TBG.t=r.t;tbgSave();tbgApply();tbPaint()};
  $('#tbcr').onclick=async()=>{const m=MED.get('theme');if(!m)return;
    if(m.t==='img'){
      const ar=scrAr(),cr=await cropSheet(m.blob,'img',ar,null,true,null,'theme');if(!cr||cr.def)return;
      const nb=await cropBake(m.blob,ar,1920,cr);if(!nb)return;
      if(m.url)try{URL.revokeObjectURL(m.url)}catch(_){}
      MED.set('theme',{blob:nb,t:'img',poster:''});await medPut({id:'theme',blob:nb,t:'img',poster:'',mod:Date.now()});
      tbgApply();tbPaint();return}
    const cr=await cropSheet(m.blob,m.t==='video'?'video':'gif',scrAr(),TBG.p,true,null,'theme');if(!cr)return;
    TBG.p=cr.def?null:[+cr.tx.toFixed(2),+cr.ty.toFixed(2),+cr.z.toFixed(3)];tbgSave();tbgApply();tbPaint()};
  $('#tbir').onclick=async()=>{const o=MED.get('theme');MED.delete('theme');if(o&&o.url)try{URL.revokeObjectURL(o.url)}catch(_){}await medDel('theme');TBG.on=false;TBG.p=null;tbgSave();tbgApply();tbPaint()};
  $('#tbon').onclick=()=>{TBG.on=!TBG.on;tbgSave();tbgApply();tbPaint()};
  $('#tbd').oninput=e=>{TBG.dim=+e.target.value;tbgSave();tbgApply();tbPaint()};
  $('#tpa').oninput=e=>{topbSet('a',+e.target.value,true);tpPaint()};
  $('#tpb').oninput=e=>{topbSet('b',+e.target.value,true);tpPaint()};
  $('#tbb').oninput=e=>{TBG.blur=+e.target.value;tbgSave();tbgApply();tbPaint()};
}
/* ===== Keybinds (PC): one table of actions, each with a default key the person can change in Settings > Keybinds.
   Scope 'app' = the shortcuts of the main window, scope 'ed' = the Trim & loop editor. A key may repeat across scopes, never inside one.
   Only changes are stored (tracks-kb: {action: combo}); '' means "no key". Combos look like Space, M, Shift+ArrowRight, Ctrl+Enter. ===== */
const KBD=[
  ['play','app','Play / pause','Space'],['fwd','app','Skip forward 5 s','ArrowRight'],['back','app','Skip back 5 s','ArrowLeft'],
  ['next','app','Next song','Shift+ArrowRight'],['prev','app','Previous song','Shift+ArrowLeft'],
  ['volup','app','Volume up','Shift+ArrowUp'],['voldn','app','Volume down','Shift+ArrowDown'],['mute','app','Mute','M'],
  ['like','app','Like the song','K'],['queue','app','Open the queue','Q'],['search','app','Search','/'],['lyrics','app','Lyrics, in the full player','L'],
  ['ed_play','ed','Play / pause','Space'],['ed_start','ed','Set start at the playhead','I'],['ed_end','ed','Set end at the playhead','O'],
  ['ed_back','ed','Playhead back one beat','ArrowLeft'],['ed_fwd','ed','Playhead forward one beat','ArrowRight'],
  ['ed_zin','ed','Zoom in','+'],['ed_zout','ed','Zoom out','-'],
  ['ed_mt','ed','Tool: Trim','T'],['ed_mj','ed','Tool: Join parts','J'],['ed_ml','ed','Tool: Loop','L'],
  ['ed_add','ed','Add the part (Join parts)','A'],['ed_snap','ed','Snap on / off','S'],['ed_hear','ed','Hear the selection','H'],
  ['ed_prev','ed','Play the result preview','P'],['ed_save','ed','Save','Ctrl+Enter']
];
const KBG=[['app','Playback',['play','fwd','back','next','prev','volup','voldn','mute','like']],['app','Browse',['queue','search','lyrics']],
  ['ed','Trim &amp; loop editor',['ed_play','ed_start','ed_end','ed_back','ed_fwd','ed_zin','ed_zout','ed_mt','ed_mj','ed_ml','ed_add','ed_snap','ed_hear','ed_prev','ed_save']]];
const KB={m:(()=>{try{const o=JSON.parse(LS('tracks-kb')||'{}');return o&&typeof o==='object'?o:{}}catch(_){return {}}})(),rec:null,on:LS('tracks-kbon')!=='0'};/* on: all keyboard shortcuts, saved as tracks-kbon ('0' = off) */
const kbDef=id=>(KBD.find(x=>x[0]===id)||[])[3]||'';
const kbGet=id=>Object.prototype.hasOwnProperty.call(KB.m,id)?KB.m[id]:kbDef(id);
const kbName=id=>(KBD.find(x=>x[0]===id)||[])[2]||id;
const kbSave=()=>LS('tracks-kb',JSON.stringify(KB.m));
function kbSet(id,c){if(c===kbDef(id))delete KB.m[id];else KB.m[id]=c;kbSave()}
function kbFind(scope,c){if(!c)return null;const r=KBD.find(x=>x[1]===scope&&kbGet(x[0])===c);return r?r[0]:null}
/* a keydown event as a combo. Letters are upper case, symbols are what the key types on this keyboard (so layouts like Slovak work), AltGr is not Ctrl+Alt */
function kbCombo(e){
  const k=e.key;if(!k||['Shift','Control','Alt','Meta','AltGraph','Dead','Unidentified','CapsLock'].includes(k))return '';
  const ag=!!(e.getModifierState&&e.getModifierState('AltGraph')),ctrl=!ag&&(e.ctrlKey||e.metaKey),alt=!ag&&e.altKey;
  let n=k===' '?'Space':k.length===1?(/[a-z]/i.test(k)?k.toUpperCase():k):k;
  if(n==='=')n='+';
  const sh=e.shiftKey&&(n.length>1||/[A-Z]/.test(n));
  return (ctrl?'Ctrl+':'')+(alt?'Alt+':'')+(sh?'Shift+':'')+n;
}
const KBN={ArrowLeft:'\u2190',ArrowRight:'\u2192',ArrowUp:'\u2191',ArrowDown:'\u2193',Space:'Space',Escape:'Esc'};
const kbKeys=c=>c?c.split(/\+(?=.)/).map(x=>KBN[x]||x):[];
const kbHtml=c=>c?kbKeys(c).map(x=>`<kbd>${esc(x)}</kbd>`).join(''):'<span class="kbno">No key</span>';
const kbText=id=>kbKeys(kbGet(id)).join('+');
/* the settings page: groups of rows, each row a button that waits for the next key */
function kbPage(){
  const row=id=>{const c=kbGet(id),rec=KB.rec&&KB.rec.id===id,ch=c!==kbDef(id);
    return `<div class="kbr"><span class="l">${kbName(id)}</span><button type="button" class="kbk${rec?' rec':''}${c?'':' none'}" data-kbe="${id}" aria-label="${kbName(id)}: ${c?kbText(id):'no key'}. Press to change">${rec?'Press a key\u2026':kbHtml(c)}</button><button type="button" class="kbx" data-kbr="${id}" aria-label="Reset ${kbName(id)} to ${kbDef(id)||'no key'}" title="Back to ${kbKeys(kbDef(id)).join('+')||'no key'}"${ch?'':' hidden'}>${ic('rst',14)}</button></div>`};
  const pc=document.documentElement.dataset.layout==='pc',of=KB.on?'':' kboff';
  return `<div class="tx-cd wide kbt"><button type="button" class="tx-rw two" data-kbon="1" role="switch" aria-checked="${KB.on?'true':'false'}">${ic('s_kbd',15)}<span class="l">Keyboard shortcuts<small>${KB.on?'On. Every key below works.':'Off. No key does anything. Esc still closes dialogs.'}</small></span><i class="tx-tg" aria-hidden="true"></i></button></div>`
    +`<div class="tx-cd wide kbn${of}"><div class="tx-bd"><p class="tx-note">${pc?'Click a key, then press the new one. Esc cancels, Backspace clears it.':'Shortcuts work in the computer layout (a wide window with a mouse). Click a key, then press the new one.'}</p></div></div>`
    +KBG.map(g=>`<div class="tx-cd${g[0]==='ed'?' wide':''}${of}"><h4>${g[1]}</h4><div class="kbl${g[0]==='ed'?' two':''}">${g[2].map(row).join('')}</div></div>`).join('')
    +`<div class="tx-cd wide kbf${of}"><div class="kbl"><button type="button" class="tx-rw" data-kbreset="1">${ic('rst',15)}<span class="l">Reset all keys<small>Back to the keys traXz came with</small></span></button></div></div>`;
}
function kbRecStop(){const r=KB.rec;if(!r)return;KB.rec=null;window.removeEventListener('keydown',r.h,true);document.removeEventListener('pointerdown',r.pd,true);r.paint()}
function kbRecStart(id,paint){
  kbRecStop();
  const scope=(KBD.find(x=>x[0]===id)||[])[1],r={id,paint};
  r.h=e=>{
    e.preventDefault();e.stopImmediatePropagation();
    if(e.key==='Escape'){kbRecStop();return}
    if(e.key==='Backspace'||e.key==='Delete'){kbSet(id,'');kbRecStop();return}
    const c=kbCombo(e);if(!c)return;
    if(c==='Tab'||c==='Shift+Tab')return toast('Tab is used to move between buttons');
    if(/^(Ctrl|Alt)\+(Shift\+)?[A-Z0-9]$/.test(c))return toast('The browser keeps Ctrl and Alt with a letter for itself. Pick another key');
    const o=kbFind(scope,c);
    if(o&&o!==id){kbSet(o,'');toast('\u201c'+kbName(o).replace(/&amp;/g,'&')+'\u201d lost this key')}
    kbSet(id,c);kbRecStop();
  };
  r.pd=e=>{if(!e.target.closest('[data-kbe="'+id+'"]'))kbRecStop()};
  KB.rec=r;window.addEventListener('keydown',r.h,true);document.addEventListener('pointerdown',r.pd,true);paint();
}
/* keyboard shortcuts (PC mode) */
addEventListener('keydown',e=>{
  if(document.documentElement.dataset.layout!=='pc'||e.isComposing||KB.rec||(!KB.on&&e.key!=='Escape'))return;
  const t=e.target,tag=t&&t.tagName;if((tag==='INPUT'&&t.type!=='range')||tag==='TEXTAREA'||tag==='SELECT'||(t&&t.isContentEditable))return;
  if(e.key==='Escape'){if(e.ctrlKey||e.metaKey||e.altKey)return;if($('#ov').classList.contains('open'))closeOv();else if(typeof qOpen!=='undefined'&&qOpen)closeQ();else if($('#full').classList.contains('open'))closeFull();return}
  if($('#ov').classList.contains('open'))return;
  const c=kbCombo(e),id=kbFind('app',c);if(!id)return;
  if(tag==='BUTTON'&&(c==='Space'||c==='Enter'))return;
  if(tag==='INPUT'&&/Arrow/.test(c))return;   /* a focused slider keeps its own arrow keys */
  const full=$('#full').classList.contains('open');
  switch(id){
    case 'queue':e.preventDefault();$('#qp').classList.contains('open')?closeQ():openQ();break;
    case 'search':e.preventDefault();openSearch();break;
    case 'play':if(cur){e.preventDefault();xfTogglePlay();renderMini()}break;
    case 'fwd':e.preventDefault();if(vD())vSeek(vT()+5);break;
    case 'back':e.preventDefault();vSeek(vT()-5);break;
    case 'next':e.preventDefault();step(1);break;
    case 'prev':e.preventDefault();step(-1);break;
    case 'volup':e.preventDefault();setVol(uvol+.05);vpTimer();break;
    case 'voldn':e.preventDefault();setVol(uvol-.05);vpTimer();break;
    case 'mute':if(cur){e.preventDefault();toggleMute()}break;
    case 'like':if(cur&&LIKE.on){e.preventDefault();toggleLike(cur)}break;
    case 'lyrics':if(cur&&full){e.preventDefault();lyToggle()}break;
  }
});

/* announce the song that starts (screen readers): debounced so quick skips say only the last one */
let _npT=0;
au.addEventListener('loadstart',()=>{if(restoring)return;clearTimeout(_npT);_npT=setTimeout(()=>{const s=cur&&songById(cur);if(s)say('Now playing '+s.name+(artOf(s)?', '+artOf(s):''))},350)});
/* playback errors: say so, skip ahead, and give up after a few failures in a row */
let auErr=0;
au.addEventListener('error',()=>{
  if(!au.getAttribute('src'))return;
  auErr++;
  if(restoring||auErr>3||queue.length<2){toast('This file cannot be played');return}
  toast('Cannot play this file, skipping');step(1,true);
});
au.addEventListener('playing',()=>{auErr=0});
/* after the first tap: ask the browser not to evict the library, and warn when space is nearly full */
addEventListener('pointerdown',async()=>{try{
  if(!songs.length||!navigator.storage)return;
  if(navigator.storage.persist&&!(await navigator.storage.persisted()))await navigator.storage.persist();
  if(navigator.storage.estimate){const e=await navigator.storage.estimate();if(e.quota&&e.usage/e.quota>.9)toast('Storage is almost full, remove songs you no longer need')}
}catch(e){}},{once:true});


/* ===== END 13-controls.js ===== */


/* ===== BEGIN 14-transitions.js ===== */
/* sleep timer, crossfade or gapless, listening stats, export and share, Drive quota */
/* ===== Stats v2: daily listening log (feeds the listening page). One record per day: seconds, plays, seconds per hour, per artist and per song. Kept 400 days. ===== */
const SX=(()=>{let o=null;try{o=JSON.parse(LS('tracks-stx')||'null')}catch(e){}if(!o||typeof o.d!=='object'||!o.d)o={v:1,t0:0,d:{}};const cut=Date.now()-400*864e5;for(const k in o.d)if(new Date(k+'T00:00:00').getTime()<cut)delete o.d[k];return o})();
let sxDirty=0;
const sxKey=t=>{const D=new Date(t);return D.getFullYear()+'-'+String(D.getMonth()+1).padStart(2,'0')+'-'+String(D.getDate()).padStart(2,'0')};
function sxDay(){const k=sxKey(Date.now());return SX.d[k]||(SX.d[k]={s:0,n:0,h:new Array(24).fill(0),a:{},k:{}})}
function sxAdd(id,d){const s=songById(id);if(!s)return;const r=sxDay(),a=artOf(s)||'Unknown',x=r.k[id]||(r.k[id]=[0,0]);r.s+=d;r.h[new Date().getHours()]+=d;r.a[a]=(r.a[a]||0)+d;x[0]+=d;if(!SX.t0)SX.t0=Date.now();sxDirty=1}
function sxPlay(id){const r=sxDay(),x=r.k[id]||(r.k[id]=[0,0]);x[1]++;r.n++;sxDirty=1}
function sxSave(){if(!sxDirty)return;sxDirty=0;LS('tracks-stx',JSON.stringify(SX,(k,v)=>typeof v==='number'&&v%1?Math.round(v*10)/10:v))}
const ST=(()=>{try{return JSON.parse(LS('tracks-stats')||'{}')||{}}catch(e){return {}}})();
let stLast=0,stAcc=0,stDone=0;
let stDirty=0;
const stSave=()=>{stDirty=0;LS('tracks-stats',JSON.stringify(ST));sxSave()};
setInterval(()=>{if(stDirty)stSave()},15000);addEventListener('pagehide',()=>{if(stDirty)stSave()});
au.addEventListener('loadstart',()=>{stLast=0;stAcc=0;stDone=0});
au.addEventListener('timeupdate',()=>{
  if(!cur||au.paused){stLast=0;return}
  const d=au.currentTime-stLast;stLast=au.currentTime;if(d<=0||d>2)return;
  const r=ST[cur]||(ST[cur]={n:0,s:0});r.s+=d;stAcc+=d;stDirty=1;sxAdd(cur,d);
  if(!stDone&&stAcc>=Math.min(30,(au.duration||60)/2)){stDone=1;r.n++;sxPlay(cur);rotLog(cur)}
});
let slT=null,slEnd=false,slV='0',slI=null,slAlb=null;
const slAlbName=()=>{const a=albums.find(x=>x.id===slAlb);return a?a.name:'this album'};
function sleepSet(v){clearTimeout(slT);slT=null;slEnd=false;slAlb=null;slV=v;
  if(v==='end'){slEnd=true;toast('Stopping after this song')}
  else if(v==='album'){const s=cur&&songById(cur);if(!s||!s.album){slV='0';return toast('Play a song that is in an album first')}slAlb=s.album;toast('Stopping after the last song of '+slAlbName())}
  else if(+v>0){slT=setTimeout(sleepStop,v*60000);toast('Sleep timer: '+v+' min')}else toast('Sleep timer off')}
function sleepStop(){slT=null;slV='0';if(au.paused)return;const v0=au.volume,t0=Date.now();clearInterval(slI);
  slI=setInterval(()=>{const k=Math.min(1,(Date.now()-t0)/6000);au.volume=v0*(1-k);if(k>=1){clearInterval(slI);au.pause();au.volume=v0;renderMini()}},200)}
/* the song that just ended was the last one of the chosen album that is still ahead in the queue */
function slAlbumDone(){
  if(!slAlb)return false;
  const s=cur&&songById(cur);if(!s||s.album!==slAlb)return false;
  const i=queue.indexOf(ctxCur);if(i<0)return true;
  return !queue.slice(i+1).some(id=>{const x=songById(id);return x&&x.album===slAlb})}
async function sleepMenu(){
  const o=[['0','Off'],['15','15 minutes'],['30','30 minutes'],['60','60 minutes'],['end','End of this song'],['album','End of this album']];
  const r=await choose('Sleep timer',o.map(([v,l])=>({label:l,value:v,sel:v===slV,ic:v==='0'?'close':'clock'})));
  if(r)sleepSet(r)}
const _step=step;step=function(d,auto){if(auto&&(slEnd||slAlbumDone())){slEnd=false;slAlb=null;slV='0';au.pause();renderMini();toast('Sleep timer: stopped');return}return _step(d,auto)};
/* ===== Transitions: how one song moves into the next =====
   Off        each song plays to its end
   Gapless    a very short overlap closes the silent gap
   Crossfade  the end of one song fades out while the next fades in (the old song keeps playing on a second player)
   Dip        one song fades out completely, then the next fades in
   Songs can override the fade lengths (Trim &amp; loop), and albums can stay gapless. */
const XCV={
  lin:{n:'Linear',i:k=>k,o:k=>1-k},
  pow:{n:'Equal power',i:k=>Math.sin(k*Math.PI/2),o:k=>Math.cos(k*Math.PI/2)},
  smooth:{n:'Smooth',i:k=>k*k*(3-2*k),o:k=>1-k*k*(3-2*k)}
};
const XST=[['off','Off'],['gap','Gapless'],['cross','Crossfade'],['dip','Dip'],['auto','Automix']];
const XD={st:'off',dur:4,cv:'pow',skip:0,alb:1,sep:0,lo:4,li:4,pf:0,snap:0,pts:null,po:null,aml:1,bm:1,sil:1,eq:1};
/* custom curves: points joined by a monotone cubic, so the volume never overshoots between points */
let xfVer=0;const xfCC={};
const xfCl0=v=>Math.max(0,Math.min(1,v));
function xfMono(P){
  const n=P.length,x=P.map(q=>q[0]),y=P.map(q=>q[1]),d=[],m=[];
  for(let i=0;i<n-1;i++)d[i]=(y[i+1]-y[i])/(x[i+1]-x[i]);
  m[0]=d[0];m[n-1]=d[n-2];
  for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(let i=0;i<n-1;i++){
    if(d[i]===0){m[i]=0;m[i+1]=0;continue}
    const a=m[i]/d[i],b=m[i+1]/d[i],q=a*a+b*b;
    if(q>9){const t=3/Math.sqrt(q);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}
  }
  return t=>{
    if(t<=x[0])return y[0];if(t>=x[n-1])return y[n-1];
    let i=0;while(i<n-2&&t>x[i+1])i++;
    const h=x[i+1]-x[i],u=(t-x[i])/h,u2=u*u,u3=u2*u;
    return xfCl0((2*u3-3*u2+1)*y[i]+(u3-2*u2+u)*h*m[i]+(-2*u3+3*u2)*y[i+1]+(u3-u2)*h*m[i+1]);
  };
}
const xfMirror=P=>P.map(q=>[1-q[0],q[1]]).reverse();
const xfSample=(f,n)=>{n=n||7;return Array.from({length:n},(_,i)=>{const t=i/(n-1);return [t,xfCl0(f(t))]})};
function xfNorm(P,out){
  if(!Array.isArray(P)||P.length<2||P.length>16)return null;
  const a=P.map(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1])?[xfCl0(+q[0]),xfCl0(+q[1])]:null);
  if(a.includes(null))return null;
  a.sort((u,v)=>u[0]-v[0]);a[0][0]=0;a[a.length-1][0]=1;
  a[0][1]=out?1:0;a[a.length-1][1]=out?0:1;
  for(let i=1;i<a.length;i++)if(a[i][0]-a[i-1][0]<.02)return null;
  return a;
}
function xfCust(w){
  const c=xfCC[w];if(c&&c.v===xfVer)return c.f;
  let P=w==='i'?xfS.pts:(xfS.po||(xfS.pts?xfMirror(xfS.pts):null));
  if(!P)P=w==='i'?[[0,0],[1,1]]:[[0,1],[1,0]];
  const f=xfMono(P);xfCC[w]={v:xfVer,f};return f;
}
XCV.custom={n:'Custom',i:k=>xfCust('i')(k),o:k=>xfCust('o')(k)};
const xfS=Object.assign({},XD);
(()=>{try{
  const j=JSON.parse(LS('tracks-xf2')||'null');
  if(j&&typeof j==='object'){
    if(XST.some(x=>x[0]===j.st))xfS.st=j.st;
    if(isFinite(j.dur))xfS.dur=Math.min(12,Math.max(1,+j.dur));
    if(XCV[j.cv])xfS.cv=j.cv;
    if(isFinite(j.skip))xfS.skip=Math.min(5,Math.max(0,+j.skip));
    if(j.alb===0||j.alb===1)xfS.alb=j.alb;
    if(j.sep===1)xfS.sep=1;
    if(isFinite(j.lo))xfS.lo=Math.min(12,Math.max(0,+j.lo));
    if(isFinite(j.li))xfS.li=Math.min(12,Math.max(0,+j.li));
    if(isFinite(j.pf))xfS.pf=Math.min(3,Math.max(0,+j.pf));
    if(j.snap===1)xfS.snap=1;
    if(j.aml===0||j.aml===1||j.aml===2)xfS.aml=j.aml;
    if(j.bm===0)xfS.bm=0;
    if(j.sil===0)xfS.sil=0;
    if(j.eq===0)xfS.eq=0;
    const pn=xfNorm(j.pts,false);if(pn)xfS.pts=pn;
    const pq=xfNorm(j.po,true);if(pq)xfS.po=pq;
    if(xfS.cv==='custom'&&!xfS.pts)xfS.cv='pow';
  }else{   /* older versions: Off, Gapless, 3 or 6 seconds */
    const o=LS('tracks-xf');
    if(o==='gap')xfS.st='gap';else if(+o>0){xfS.st='cross';xfS.dur=+o;xfS.cv='lin';xfS.alb=0}
  }
}catch(e){}})();
const xfSave=()=>LS('tracks-xf2',JSON.stringify(xfS));
const xfCl=v=>Math.max(0,Math.min(1,v));
const xfSetVol=g=>{au.volume=xfCl(uvol*g)};
function xfRem(){const D=au.duration;if(!isFinite(D)||D<=0)return Infinity;return((TR?Math.min(TR.b,D):D)-au.currentTime)/(au.playbackRate||1)}
const xfNmGain=()=>(nm.on&&nm.db<0)?Math.pow(10,nm.db/20):1;   /* the old song is not on the normalizer, so it gets the same cut by volume */

/* what plays next, without changing anything (null when it cannot be known, e.g. at the end of a shuffle round) */
function xfPeek(){
  if(!cur||repeat===2)return null;
  let id=null;
  const un=upNext.find(x=>!offSkip(x));
  if(upNext.length&&un)id=un;
  else if(!upNext.length||upNext.every(offSkip)){
    const i=queue.indexOf(ctxCur);
    if(i>=0){for(let j=i+1;j<queue.length;j++)if(!offSkip(queue[j])){id=queue[j];break}
      if(!id&&repeat===1&&!shuffle&&queue.length>1)for(let j=0;j<i;j++)if(!offSkip(queue[j])){id=queue[j];break}}
  }
  return id?(songById(id)||null):null;
}
/* the plan for going from song a to song b: kind, fade-out and fade-in lengths, overlap window, curve */
function xfPlan0(a,b){
  if(!a||!b||!b.blob)return null;
  const st=xfS.st;let X=st==='off'?0:xfS.dur,alb=false;
  if(st==='gap')X=.25;
  if(st!=='off'&&st!=='gap'&&xfS.alb&&a.album&&a.album===b.album){X=.25;alb=true}
  const kind=(st==='dip'&&!alb)?'dip':'cross';
  const sp=xfS.sep&&(st==='cross'||st==='dip')&&!alb;
  let out=a.xo!=null?+a.xo:(sp?xfS.lo:X),inn=b.xi!=null?+b.xi:(sp?xfS.li:X);
  const la=effDur(a),lb=effDur(b);
  if(la)out=Math.min(out,Math.max(0,la/2-1));
  if(lb)inn=Math.min(inn,Math.max(0,lb/2-1));
  if(!(out>0||inn>0))return null;
  return {kind,out,inn,W:kind==='cross'?Math.max(out,inn):0,cv:(st==='gap'||alb)?'pow':xfS.cv};
}
const xfLead=p=>!p?0:(p.lead!=null?p.lead:(p.kind==='cross'?p.W:p.out));   /* lead = seconds before the end of the file when the mix starts (Automix and Skip silence set it) */

/* second player: holds the end of the song that is fading out */
function xfGhost(s){const g=new Audio();try{if(OUT.id&&g.setSinkId)g.setSinkId(OUT.id).catch(()=>{})}catch(_){}g.preload='auto';g.src=URL.createObjectURL(s.blob);g.volume=0;return g}
function xfPre(s){if(!s||!s.blob||XF.preId===s.id)return;xfDropPre();XF.pre=xfGhost(s);XF.preId=s.id;try{XF.pre.load()}catch(_){}}
function xfDropPre(){const g=XF.pre;XF.pre=null;XF.preId=null;if(g){try{g.pause();URL.revokeObjectURL(g.src);g.removeAttribute('src')}catch(_){}}}
function xfDropGhost(){clearInterval(XF.iv);XF.iv=0;XF.live=0;mxBassReset();const g=XF.g;XF.g=null;XF.gp=0;if(g){try{g.pause();URL.revokeObjectURL(g.src);g.removeAttribute('src')}catch(_){}}}
function xfKill(){clearInterval(XF.ez);XF.ez=0;clearInterval(XF.ov);XF.ov=0;clearInterval(XF.inr);XF.inr=0;xfDropGhost()}

/* watching the song that is playing; runs on every time update */
function xfWatch(){
  if(!cur||restoring||au.paused||XF.mid||LP.busy)return;
  const D=au.duration;if(!isFinite(D)||D<=0)return;
  if(TR&&!XF.ended&&au.currentTime>=Math.min(TR.b,D)-.03)return xfEnd1();   /* reached the trimmed end */
  if(XF.arm===2)return;
  if(lpPending())return;   /* a section loop is still due: no fade into the next song yet */
  const rem=xfRem();if(rem>Math.max(xfS.st==='auto'?80:(xfS.st==='cross'&&xfS.sil)?30:14,mxFar()))return;   /* Automix may start its mix long before the end */
  if(XF.arm===0){
    const s=songById(cur),b=(slEnd||slAlbumDone())?null:xfPeek(),pl=b?xfPlan(s,b,rem):null;
    if(pl&&pl.wait)return;   /* Automix is still analysing these songs */
    if(!pl&&!TR)return;   /* nothing special: the browser's own "ended" does the job */
    const lead=xfLead(pl);if(rem>lead+1.4)return;
    XF.arm=1;XF.id=cur;XF.pl=pl;
    if(pl&&pl.kind==='cross')xfPre(s);   /* the second player loads now, so it can start the instant it is needed */
    clearTimeout(XF.tm);XF.tm=setTimeout(xfAt,Math.max(0,(rem-lead)*1000));
    return;
  }
  if(rem<=xfLead(XF.pl)+.05)xfAt();   /* timers can run late in the background; the next time update catches up */
}
/* the trimmed end was reached: go on, or stop if there is nothing next */
function xfEnd1(){
  if(XF.ended)return;XF.ended=1;XF.arm=2;clearTimeout(XF.tm);
  const id=cur;step(1,true);
  if(cur===id&&au.readyState>0&&TR&&au.currentTime>=TR.b-1){au.pause();vSeek(0);renderMini()}
}
function xfAt(){
  clearTimeout(XF.tm);
  const id=XF.id,pl=XF.pl;
  if(cur!==id||au.paused||XF.arm!==1){if(XF.arm===1)XF.arm=0;return}
  const rem=xfRem(),lead=xfLead(pl);
  if(rem>lead+.4){XF.arm=0;return}   /* you seeked back: look again later */
  XF.arm=2;
  if(!pl)return xfEnd1();
  const s=songById(id),b=xfPeek();
  if(!s||!b||!b.blob){if(TR)xfEnd1();return}
  if(pl.kind==='dip')return xfDip(id,pl);
  if(rem<.8){if(TR)xfEnd1();return}   /* too late for a fade */
  const W=Math.min(pl.W,rem-.1);
  xfLaunch(s,Object.assign({},pl,{kind:'cross',W,out:Math.min(pl.out,W),inn:Math.min(pl.inn,W)}),()=>step(1,true));
}
/* Dip: the volume follows the song's own position, so seeking during the fade behaves */
function xfDip(id,pl){
  clearInterval(XF.ov);
  const tick=()=>{
    if(cur!==id){clearInterval(XF.ov);XF.ov=0;return}
    if(au.paused)return;
    const rem=xfRem(),cv=XCV[pl.cv]||XCV.pow;
    if(pl.out>0&&rem<=pl.out)xfSetVol(cv.o(xfCl(1-rem/pl.out)));else xfSetVol(1);
    if(rem<=pl.out+.6)XF.pend={len:pl.inn,cv:pl.cv,t:performance.now(),ttl:3500};   /* the next song fades in */
    if(rem<=.02){clearInterval(XF.ov);XF.ov=0}
  };
  XF.ov=setInterval(tick,30);tick();
}
/* Crossfade: the second player carries the old song while the main player starts the next one */
async function xfLaunch(s0,pl,advance){
  const id0=cur,cv=XCV[pl.cv]||XCV.pow;
  if(XF.ez){clearInterval(XF.ez);XF.ez=0;try{au.playbackRate=1}catch(_){}}   /* the old song was still easing back to its own speed */
  const g=(XF.pre&&XF.preId===s0.id)?XF.pre:xfGhost(s0);XF.pre=null;XF.preId=null;
  xfDropGhost();XF.g=g;XF.gp=0;mxRoute(g,pl);
  const gn=xfNmGain();
  try{g.currentTime=Math.max(0,Math.min(au.currentTime+.05,(isFinite(au.duration)?au.duration:1e9)-.05))}catch(_){}
  g.volume=xfCl(uvol*gn);
  await new Promise(r=>{let d=0;const f=()=>{if(!d){d=1;r()}};g.addEventListener('playing',f,{once:true});setTimeout(f,260);g.play().catch(f)});
  if(XF.g!==g||cur!==id0||au.paused||au.ended||g.paused){if(XF.g===g)xfDropGhost();xfSetVol(1);return}   /* the second player did not start: let the song end on its own */
  mxEqStart(pl,g);
  XF.mid=1;let ok=false;
  try{xfSetVol(0);advance();ok=cur!==id0}catch(e){}finally{XF.mid=0}
  if(!ok){xfDropGhost();xfSetVol(1);return}
  const lk=amBegin(pl,g);   /* Automix: where the new song starts, and its speed */
  XF.live=1;let el=0,last=performance.now();
  const tick=()=>{
    const n=performance.now();if(!au.paused)el+=(n-last)/1000;last=n;
    let gi,go;
    if(pl.mx&&MXV[pl.mx.vol]){const k=xfCl(el/pl.W),q=MXV[pl.mx.vol].f(k,pl.mx);go=q[0];gi=q[1];mxEqTick(pl,k,g)}
    else{gi=pl.inn>0?cv.i(xfCl(el/pl.inn)):1;go=pl.out>0?cv.o(xfCl((el-(pl.W-pl.out))/pl.out)):1}
    xfSetVol(gi);g.volume=xfCl(uvol*gn*go);
    if(lk&&XF.g===g)amTick(lk,g);
    if(el>=pl.W-.02&&el>=pl.inn-.02){xfDropGhost();xfSetVol(1);if(lk)amEase()}
  };
  XF.iv=setInterval(tick,30);tick();
}
/* Next / Previous with a short fade (the "On skip" setting) */
function xfManual(d,base){
  const s0=songById(cur),W=Math.min(xfS.skip,xfRem()-.3);
  if(!s0||!s0.blob||!(W>=.3))return base(d,false);
  xfLaunch(s0,{kind:'cross',W,out:W,inn:W,cv:xfS.cv},()=>base(d,false));
}
/* a new song starts (not through the crossfade above): clear leftovers, and fade it in after a Dip */
function xfStart(){
  if(XF.mid)return;
  xfKill();xfSetVol(1);
  const p=XF.pend;XF.pend=null;
  if(p&&performance.now()-p.t<p.ttl&&p.len>0)xfFadeIn(p.len,p.cv);
}
function xfFadeIn(len,key){
  const cv=XCV[key]||XCV.pow;let el=0,last=performance.now();
  xfSetVol(0);
  XF.inr=setInterval(()=>{
    const n=performance.now();if(!au.paused)el+=(n-last)/1000;last=n;
    const k=xfCl(el/len);xfSetVol(cv.i(k));
    if(k>=1){clearInterval(XF.inr);XF.inr=0;xfSetVol(1)}
  },30);
}
async function xfTest(){
  const s=songById(cur);
  if(!s||!(au.duration>0))return toast('Play a song first, then test');
  const b=xfPeek();if(!b)return toast('Add a next song to the queue to test');
  if(xfS.st==='auto'||(xfS.st==='cross'&&xfS.sil)){toast('Analysing the songs\u2026');try{await Promise.all([amGet(s,1),amGet(b,1)])}catch(e){}if(cur!==s.id)return}
  const pl=xfPlan(s,b,0);if(!pl)return toast('Transitions are off');
  const end=TR?TR.b:au.duration;
  try{au.currentTime=Math.max(vA(),end-xfLead(pl)-4)}catch(_){}
  if(au.paused)au.play().catch(()=>{});
  toast('Jumped to the end of this song');
}
/* pause and resume with a short fade (the "Pause fade" setting) */
function xfTogglePlay(){
  if(!cur)return;
  if(XF.pz){clearInterval(XF.pz);XF.pz=0;xfSetVol(1);return}   /* pressed again while fading out: carry on playing */
  if(au.paused){au.play().catch(()=>{});return}
  const len=xfS.pf;
  if(!(len>0)||XF.live||XF.ov||XF.inr||XF.mid){au.pause();return}
  const id=cur,cv=XCV[xfS.cv]||XCV.pow;let el=0,last=performance.now();
  XF.pz=setInterval(()=>{
    const n=performance.now();el+=(n-last)/1000;last=n;
    if(cur!==id||au.paused){clearInterval(XF.pz);XF.pz=0;xfSetVol(1);return}
    const k=xfCl(el/len);xfSetVol(cv.o(k));
    if(k>=1){clearInterval(XF.pz);XF.pz=0;au.pause();xfSetVol(1)}
  },30);
}
au.addEventListener('play',()=>{
  if(!(xfS.pf>0)||XF.live||XF.ov||XF.inr||XF.mid||XF.pz||au.currentTime<.4)return;
  xfFadeIn(xfS.pf,xfS.cv);
});
au.addEventListener('loadstart',()=>{if(XF.pz){clearInterval(XF.pz);XF.pz=0}XF.arm=0;XF.ended=0;clearTimeout(XF.tm);if(XF.preId&&XF.preId!==cur)xfDropPre()});
au.addEventListener('timeupdate',xfWatch);
au.addEventListener('pause',()=>{const g=XF.g;if(g&&!g.paused){g.pause();XF.gp=1}});
au.addEventListener('play',()=>{
  const g=XF.g;if(g&&XF.gp){XF.gp=0;g.play().catch(()=>{});return}
  if(!XF.live&&!XF.ov&&!XF.inr&&!XF.mid&&uvol>0&&Math.abs(au.volume-uvol)>.001)au.volume=uvol;   /* never stay silent after a fade */
});
const _stepX=step;
step=function(d,auto){
  if(!auto&&xfS.skip>0&&cur&&!au.paused&&!XF.mid&&!XF.live)return xfManual(d,_stepX);
  return _stepX(d,auto);
};
/* ===== Automix: smart transitions =====
   Automix listens to every song once (on this device, in the background) and finds: where the sound really starts and ends, where the outro begins,
   the tempo and the beat grid of the start and of the end. The result is saved in tracks-am.
   When a song is about to end, Automix picks a mix point on a bar line of the old song, starts the next song on one of its own bar lines,
   speeds the next song up or down a little (at most 8 %, pitch stays) so both beat at the same speed, and keeps the beats lined up while both play.
   Then the speed eases back to normal. If a song has no clear beat, or the tempos are too far apart, it does a plain fade at the real end of the old song
   and from the real start of the new one. Skip silence does the second part for Crossfade too.
   Pieces: amCore (analysis, also run in a Web Worker), amMixPlan (the plan), amSyncPos and amLock (beat lock), then the player glue below. */
/* AM-PURE-BEGIN */
/* Automix analysis. Self-contained on purpose: it is also sent to a Web Worker as text, so it may only use built-ins.
   x = mono samples, sr = sample rate. Returns where the sound starts and ends, where the outro starts, the tempo and the beat grid of the start and the end of the song. */
function amCore(x,sr){
  const H=128,N=x.length,F=Math.floor(N/H),fps=sr/H,hs=H/sr;
  if(F<fps*8)return null;
  const eA=new Float32Array(F),oN=new Float32Array(F),lL=new Float32Array(F),lH=new Float32Array(F);
  let l1=0,l2=0;const a=1-Math.exp(-2*Math.PI*180/sr);
  for(let f=0;f<F;f++){
    let sa=0,sl=0,sh=0;const o=f*H;
    for(let i=0;i<H;i++){const v=x[o+i];l1+=a*(v-l1);l2+=a*(l1-l2);const h=v-l1;sa+=v*v;sl+=l2*l2;sh+=h*h}
    eA[f]=sa/H;lL[f]=Math.max(-80,10*Math.log10(sl/H+1e-12));lH[f]=Math.max(-80,10*Math.log10(sh/H+1e-12));
  }
  /* onset strength: rises in the low band (kick, bass) and the rest, minus their local average */
  for(let f=1;f<F;f++){const dl=lL[f]-lL[f-1],dh=lH[f]-lH[f-1];oN[f]=(dl>0?Math.min(dl,12):0)+.5*(dh>0?Math.min(dh,12):0)}
  const cs=new Float64Array(F+1);for(let f=0;f<F;f++)cs[f+1]=cs[f]+oN[f];
  const R=Math.round(fps*.4),on=new Float32Array(F);
  for(let f=0;f<F;f++){const lo=Math.max(0,f-R),hi=Math.min(F,f+R+1),m=(cs[hi]-cs[lo])/(hi-lo);on[f]=Math.max(0,oN[f]-m*1.1)}
  /* loudness curve in dB, smoothed over about half a second */
  const ce=new Float64Array(F+1);for(let f=0;f<F;f++)ce[f+1]=ce[f]+eA[f];
  const W2=Math.round(fps*.25),env=new Float32Array(F);
  for(let f=0;f<F;f++){const lo=Math.max(0,f-W2),hi=Math.min(F,f+W2+1);env[f]=10*Math.log10((ce[hi]-ce[lo])/(hi-lo)+1e-12)}
  const W3=3,fine=new Float32Array(F);
  for(let f=0;f<F;f++){const lo=Math.max(0,f-W3),hi=Math.min(F,f+W3+1);fine[f]=10*Math.log10((ce[hi]-ce[lo])/(hi-lo)+1e-12)}
  const sorted=Array.from(env).sort((u,v)=>u-v),pc=q=>sorted[Math.min(F-1,Math.floor(q*F))];
  const L75=pc(.75),thr=Math.max(-62,L75-38);
  let f0=0;while(f0<F&&fine[f0]<thr)f0++;
  let f1=F-1;while(f1>f0&&fine[f1]<thr)f1--;
  if(f1-f0<fps*6)return null;
  const s0=f0*hs,s1=(f1+1)*hs;
  /* outro: the last time the song is still at its normal level; intro: the first time it gets there */
  const body=L75-5;let fo=f1;while(fo>f0&&env[fo]<body)fo--;
  let oi=(fo+1)*hs;oi=s1-oi>=3?Math.max(oi,s1-50):null;
  let fi=f0;while(fi<f1&&env[fi]<body)fi++;
  const ii=Math.min(fi*hs,s0+60);
  /* tempo: fold the onset curve on every candidate beat length; the right one piles the onsets up in few places */
  const K=32,fold=(from,to,P,KK,hist)=>{hist.fill(0);let ph=((from%P)+P)%P/P;const inc=1/P;for(let f=from;f<to;f++){hist[(ph*KK)|0]+=on[f];ph+=inc;if(ph>=1)ph-=1}};
  const peak=(hist,KK)=>{let tot=0,pk=0,pi=0;for(let k=0;k<KK;k++)tot+=hist[k];for(let k=0;k<KK;k++){const s=hist[(k+KK-1)%KK]+2*hist[k]+hist[(k+1)%KK];if(s>pk){pk=s;pi=k}}return{tot,pk,pi,frac:tot>0?pk/(4*tot):0}};
  const span=Math.round(fps*180),mid=(f0+f1)>>1,tf0=Math.max(f0,mid-(span>>1)),tf1=Math.min(f1,tf0+span);
  const hist=new Float64Array(64);let best=null;const allf=[];
  for(let bpm=70;bpm<=180;bpm+=.5){
    const P=60/bpm*fps;fold(tf0,tf1,P,K,hist);const q=peak(hist,K);
    const pr=Math.exp(-.5*Math.pow(Math.log2(bpm/118)/.75,2)),sc=q.frac*(.55+.45*pr);
    allf.push(q.frac);if(!best||sc>best.sc)best={sc,bpm,frac:q.frac};
  }
  /* how clearly the best tempo stands out from all the others (a steady beat is a sharp peak, noise or free rhythm is flat) */
  allf.sort((u,v)=>u-v);const z=best.frac/(allf[allf.length>>1]||1e-9),conf=Math.max(0,Math.min(1,(z-1.45)/.9));
  /* beat grid of one part of the song: a fine search of the beat length, the beat position, and which beat is the first of the bar */
  const grid=(from,to,after)=>{
    from=Math.max(f0,from);to=Math.min(f1,to);if(to-from<fps*5)return null;
    const KK=64,h2=new Float64Array(KK);let bp=60*fps/best.bpm,bq=null,bP=bp;
    for(let d=-.015;d<=.0151;d+=.0005){const P=bp*(1+d);fold(from,to,P,KK,h2);const q=peak(h2,KK);if(!bq||q.frac>bq.frac){bq=q;bP=P}}
    fold(from,to,bP,KK,h2);const q=peak(h2,KK),k=q.pi,l=h2[(k+KK-1)%KK],c=h2[k],r=h2[(k+1)%KK],den=l-2*c+r,dl=den<0?.5*(l-r)/den:0;
    const phi=((k+.5+dl)/KK+1)%1;
    const kA=Math.ceil(from/bP-phi),kB=Math.floor(to/bP-phi),str=[0,0,0,0];
    for(let b=kA;b<=kB;b++){const c0=Math.round((b+phi)*bP);let m=0;for(let u=-2;u<=2;u++){const v=on[c0+u];if(v>m)m=v}str[((b%4)+4)%4]+=m}
    let bi=0;for(let u=1;u<4;u++)if(str[u]>str[bi])bi=u;
    const gc=Math.max(0,Math.min(1,(q.frac/(allf[allf.length>>1]||1e-9)-1.45)/.9)),p=bP*hs;
    let kk=after?Math.floor(to/bP-phi):Math.ceil(from/bP-phi);while(((kk%4)+4)%4!==bi)kk+=after?-1:1;
    return{p,t:(kk+phi)*bP*hs,c:gc}
  };
  const gi=grid(f0,f0+Math.round(fps*50),false),go=grid(f1-Math.round(fps*50),f1,true);
  /* key: strength of the 12 note names from up to 40 s in the middle of the song, matched to major and minor profiles. ky: 0-11 major (C=0), 12-23 minor (C=12) */
  const ky=(()=>{try{
    const B=8192,len=Math.min(N-B,Math.round(sr*40)),st=Math.max(0,(((f0+f1)>>1)*H)-(len>>1));
    if(len<B*4)return{k:null,c:0};
    const hw=new Float32Array(B);for(let i=0;i<B;i++)hw[i]=.5-.5*Math.cos(2*Math.PI*i/B);
    const ch=new Float64Array(12);
    for(let m=48;m<=95;m++){
      const w=2*Math.cos(2*Math.PI*440*Math.pow(2,(m-69)/12)/sr);let tot=0;
      for(let o=st;o+B<=st+len;o+=B){let s1=0,s2=0;for(let i=0;i<B;i++){const s=x[o+i]*hw[i]+w*s1-s2;s2=s1;s1=s}tot+=Math.sqrt(Math.max(0,s1*s1+s2*s2-w*s1*s2))}
      ch[m%12]+=tot*(1+(95-m)/95);
    }
    const MJ=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],MN=[6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17];
    let mc=0;for(let i=0;i<12;i++)mc+=ch[i];mc/=12;let sc=0;for(let i=0;i<12;i++)sc+=(ch[i]-mc)*(ch[i]-mc);
    let best=-2,bk=0;
    for(let md=0;md<2;md++){const P=md?MN:MJ;let pm=0;for(let i=0;i<12;i++)pm+=P[i];pm/=12;let sp=0;for(let i=0;i<12;i++)sp+=(P[i]-pm)*(P[i]-pm);
      for(let t=0;t<12;t++){let s=0;for(let i=0;i<12;i++)s+=(ch[(t+i)%12]-mc)*(P[i]-pm);const r=s/Math.sqrt((sc*sp)||1e-9);if(r>best){best=r;bk=t+12*md}}}
    return{k:bk,c:Math.round(best*100)/100};
  }catch(e){return{k:null,c:0}}})();
  const r3=v=>Math.round(v*1000)/1000;
  return{ky:ky.k,kc:ky.c,z:Math.round(z*100)/100,s0:r3(s0),s1:r3(s1),oi:oi==null?null:r3(oi),ii:r3(ii),bpm:Math.round(best.bpm*10)/10,cf:Math.round(conf*100)/100,
    pi:gi?r3(gi.p*1000)/1000:null,ti:gi?r3(gi.t):null,ci:gi?Math.round(gi.c*100)/100:0,
    po:go?r3(go.p*1000)/1000:null,to:go?r3(go.t):null,co:go?Math.round(go.c*100)/100:0}
}

/* Automix plan for going from song A (playing) to song B. A, B = analysis results (null when unknown).
   o: {len: 0|1|2 (short, medium, long), bm: match the tempo, end: the end of A's playable part in seconds}
   Returns what the player needs: lead (seconds before A's end when the mix starts), W (overlap), tin (where B starts), rate (B's speed while mixing)
   and gr (the two beat grids, used to keep the beats lined up while both play). */
function amMixPlan(A,B,o){
  const Wd=[6,10,16][o.len==null?1:o.len]||10,end=o.end,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  if(!A||!B||!isFinite(end))return null;
  const sm=()=>{   /* no usable beat grid: a plain fade, but at the real end of A and from the real start of B */
    const out=A.oi!=null?A.s1-A.oi:0,fl=[4,6,9][o.len==null?1:o.len]||6;let W=cl(Math.max(out,fl),3.5,Math.min(Wd,10));
    W=Math.min(W,Math.max(1,A.s1-A.s0-2));const m0=A.s1-W;
    return{mode:'smart',W,lead:Math.max(W,end-m0),tin:B.s0>.15?B.s0:null,rate:1,gr:null}
  };
  if(!o.bm||!A.po||!B.pi||A.co<.45||B.ci<.45)return sm();
  let pick=null;
  for(const [sO,sI] of [[1,1],[1,2],[2,1]]){const r=B.pi*sI/(A.po*sO),d=Math.abs(Math.log(r));if(r>=.92&&r<=1.08&&(!pick||d<pick.d))pick={sO,sI,r,d}}
  if(!pick)return sm();
  const uO=4*A.po*pick.sO,uI=4*B.pi*pick.sI,qO=A.po*pick.sO,qI=B.pi*pick.sI;
  const outro=A.oi!=null?A.s1-A.oi:0,intro=Math.max(0,B.ii-B.s0);
  const fl=[4,6,9][o.len==null?1:o.len]||6,cap=Math.max(outro,intro)+uO,W0=Math.min(Wd,Math.max(fl,cap));   /* the preset is the least; a quiet outro or intro lets the mix run longer, up to the preset's top */
  let nb=Math.max(2,Math.round(W0/uO));
  const pref=Math.min(A.oi!=null?A.oi:1e9,A.s1-nb*uO);   /* start no later than the outro, and finish no later than the end of the sound */
  let k=Math.round((pref-A.to)/uO);
  while(nb>2&&A.to+k*uO+nb*uO>end-.05)nb--;
  while(A.to+k*uO+nb*uO>end-.05)k--;
  while(A.to+k*uO+nb*uO>A.s1+.6*uO&&A.to+(k-1)*uO>=pref-1.5*uO)k--;   /* do not run on long after A has gone quiet */
  const m0=A.to+k*uO;
  if(m0<A.s0+4||nb*uO>24)return sm();
  const tu=B.ti+Math.ceil((B.s0-1.5-B.ti)/uI)*uI;   /* the bar line of B at (or just before) its first sound */
  return{mode:'beat',W:nb*uO,lead:end-m0,tin:Math.max(0,tu),rate:pick.r,gr:{to:A.to,qO,uO,ti:B.ti,qI,uI}}
}
/* where B has to be so that its bars line up with A's bars right now (gt = A's time) */
function amSyncPos(gr,gt,tin){
  let ph=((gt-gr.to)/gr.uO)%1;if(ph<0)ph+=1;if(ph>.85)ph-=1;
  return Math.max(0,tin+ph*gr.uI)
}
/* beat lock: gt = A's time, it = B's time. Returns the factor to put on B's speed (1 = leave it) and the remaining error in beats */
function amLock(gr,gt,it){
  let e=(it-gr.ti)/gr.qI-(gt-gr.to)/gr.qO;e-=Math.round(e);
  if(Math.abs(e)<.006)return{f:1,e};
  return{f:1-cl2(e*.45,-.04,.04),e}
}
function cl2(v,a,b){return Math.max(a,Math.min(b,v))}
/* AM-PURE-END */

const AM_V=2;
let amCache={};try{amCache=JSON.parse(LS('tracks-am')||'{}')||{}}catch(e){}
const amFail=new Set(),amJobs=new Map(),amBg={p:Promise.resolve()},amPend=new Map();
let amSv=0,amSeq=0,amW=null,amAllOn=0;
function amSave(){amSv=0;try{if(songs.length){const ids=new Set(songs.map(x=>x.id));for(const k of Object.keys(amCache))if(!ids.has(k))delete amCache[k]}}catch(e){}LS('tracks-am',JSON.stringify(amCache))}
const amSaveSoon=()=>{clearTimeout(amSv);amSv=setTimeout(amSave,1500)};
addEventListener('pagehide',()=>{if(amSv){clearTimeout(amSv);amSave()}});
const amEntry=s=>{const e=s&&s.blob&&amCache[s.id];return e&&e.v===AM_V&&e.sz===s.blob.size?e:null};
const amUse=s=>{const e=amEntry(s);return e&&!e.x?e:null};
const amBusy=s=>!!s&&!!s.blob&&amJobs.has(s.id+':'+s.blob.size);
/* the analysis runs in a Web Worker so the player never stutters; where that is not possible it runs in the page */
function amWorker(){
  if(amW!==null)return amW;
  try{
    const src='self.onmessage=function(e){var r=null;try{r=('+amCore.toString()+')(e.data.x,e.data.sr)}catch(err){}self.postMessage({id:e.data.id,r:r})}';
    const w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
    w.onmessage=e=>{const f=amPend.get(e.data.id);if(f){amPend.delete(e.data.id);f(e.data.r)}};
    w.onerror=()=>{amW=false;try{w.terminate()}catch(_){}const all=[...amPend.values()];amPend.clear();all.forEach(f=>f(null))};
    amW=w;
  }catch(e){amW=false}
  return amW;
}
function amRun(x,sr){
  return new Promise(res=>{
    const w=amWorker();
    if(w){
      const id=++amSeq;let done=0;const fin=r=>{if(!done){done=1;res(r)}};
      amPend.set(id,fin);setTimeout(()=>{if(amPend.delete(id))fin(null)},90000);
      try{w.postMessage({id,x,sr},[x.buffer]);return}catch(e){amPend.delete(id)}
    }
    setTimeout(()=>{let r=null;try{r=amCore(x,sr)}catch(e){}res(r)},0);
  });
}
async function amDecode(s){
  const b=s.blob,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  if(!OC||b.size>80*1048576||(s.dur&&s.dur>900))return null;   /* decoding would need far too much memory */
  const buf=await b.arrayBuffer();
  const ab=await new Promise((res,rej)=>{const p=new OC(1,1,22050).decodeAudioData(buf,res,rej);if(p&&p.catch)p.catch(rej)});
  const n=ab.length,c0=ab.getChannelData(0),c1=ab.numberOfChannels>1?ab.getChannelData(1):null,x=new Float32Array(n);
  if(c1)for(let i=0;i<n;i++)x[i]=(c0[i]+c1[i])*.5;else x.set(c0);
  return{x,sr:ab.sampleRate};
}
async function amMeasure(s){
  const sz=s.blob.size,d=await amDecode(s);
  if(!d)return{v:AM_V,sz,x:1};
  const r=await amRun(d.x,d.sr);
  if(!r)return{v:AM_V,sz,x:1};
  delete r.z;r.v=AM_V;r.sz=sz;return r;
}
/* one analysis per song at a time; background jobs run one after another so a phone never decodes two songs at once */
function amGet(s,urgent){
  if(!s||!s.blob)return Promise.resolve(null);
  const k=s.id+':'+s.blob.size,hit=amEntry(s);if(hit)return Promise.resolve(hit);
  const j0=amJobs.get(k);if(j0)return j0;
  const run=async()=>{const e=amEntry(s);if(e)return e;const r=await amMeasure(s);amCache[s.id]=r;amSaveSoon();return r};
  let j;if(urgent)j=run();else{j=amBg.p.catch(()=>{}).then(run);amBg.p=j}
  const w=j.catch(()=>{amFail.add(k);return null}).then(r=>{amJobs.delete(k);amStatPaint();return r});
  amJobs.set(k,w);return w;
}
/* the song that plays now and the next few are analysed ahead of time */
function amWarm(){
  if(!(xfS.st==='auto'||(xfS.st==='cross'&&xfS.sil)))return;
  const s=songById(cur);if(!s||!s.blob)return;
  amGet(s);
  const q=[],nx=xfPeek();if(nx)q.push(nx.id);
  const i=queue.indexOf(ctxCur);for(let j=i+1;j<queue.length&&q.length<3;j++)if(!q.includes(queue[j]))q.push(queue[j]);
  q.forEach(id=>{const x=songById(id);if(x&&x.blob)amGet(x)});
}
au.addEventListener('loadedmetadata',amWarm);
const amEnd=()=>{const D=au.duration;return TR?Math.min(TR.b,D):D};
/* what the transition planner uses ---------------------------------------------------------------------- */
function amFallback(){const W=[4,6,9][xfS.aml]||6;return{kind:'cross',out:W,inn:W,W,cv:'pow',lead:W}}
function amPlan(a,b,rem){
  if(a.trim||b.trim||a.xo!=null||b.xi!=null)return null;   /* the person set this song's fades or trim by hand: respect that */
  const A=amUse(a),B=amUse(b);
  if(!A||!B){
    const ea=amEntry(a),eb=amEntry(b);
    if(!ea)amGet(a);if(!eb)amGet(b);
    if((amBusy(a)||amBusy(b))&&rem!=null&&rem>14)return{wait:1};   /* still being analysed: ask again on the next update */
    return amFallback();
  }
  const p=amMixPlan(A,B,{len:xfS.aml,bm:xfS.bm,end:amEnd()});
  if(!p)return amFallback();
  return{kind:'cross',out:p.W,inn:p.W,W:p.W,cv:'pow',lead:p.lead,tin:p.tin,rate:p.rate,gr:p.gr,auto:p.mode,mx:p.mode==='beat'?{vol:'smooth',eq:xfS.eq?'center':'none'}:null};
}
/* Skip silence for Crossfade: the fade runs against the real end of the old song and starts the new one at its first sound */
function amTrim(pl,a,b){
  const A=amUse(a),B=amUse(b);
  if(!A&&!B){amGet(a);amGet(b);return pl}
  if(a.trim||b.trim)return pl;
  const end=amEnd(),cut=A&&A.s1<end-.15?A.s1:end,tail=Math.max(0,end-cut),tin=B&&B.s0>.15?B.s0:null;
  if(!(tail>0)&&tin==null)return pl;
  return Object.assign({},pl,{lead:pl.W+tail,tin});
}
function xfPlan(a,b,rem){
  if(!a||!b||!b.blob)return null;
  const sv=mxSaved(a,b);if(sv)return sv;   /* a mix set on the album / playlist being played */
  const alb=!!(xfS.alb&&a.album&&a.album===b.album);
  if(xfS.st==='auto'){
    if(alb)return xfPlan0(a,b);   /* songs of one album stay gapless, like everywhere else */
    return amPlan(a,b,rem)||xfPlan0(a,b);
  }
  const pl=xfPlan0(a,b);
  if(pl&&xfS.st==='cross'&&xfS.sil&&pl.kind==='cross'&&!alb)return amTrim(pl,a,b);
  return pl;
}
/* running a planned mix -------------------------------------------------------------------------------- */
function amBegin(pl,g){
  if(pl.tin==null&&!pl.gr)return null;
  try{if(pl.tin!=null)au.currentTime=pl.tin}catch(_){}
  try{if(pl.rate&&pl.rate!==1)au.playbackRate=pl.rate}catch(_){}
  return pl.gr?{pl,g,sy:0,hold:0}:null;
}
/* every tick while both songs play: once, move the new song so the bars line up; then keep the beats lined up by nudging its speed */
function amTick(lk,g){
  if(au.paused||g.paused||au.readyState<3)return;
  const now=performance.now(),pl=lk.pl;
  if(!lk.sy){
    if(au.currentTime<=(pl.tin||0)+.02)return;   /* the new song has not started to sound yet */
    lk.sy=1;lk.hold=now+250;
    const tg=amSyncPos(pl.gr,g.currentTime+.05,pl.tin||0);
    if(Math.abs(tg-au.currentTime)>.02)try{au.currentTime=tg}catch(_){}
    return;
  }
  if(now<lk.hold)return;
  const r=amLock(pl.gr,g.currentTime,au.currentTime),want=Math.max(.9,Math.min(1.1,pl.rate*r.f));   /* never more than 10 % off */
  if(Math.abs(au.playbackRate-want)>.0004)try{au.playbackRate=want}catch(_){}
}
/* after the mix: the speed eases back to normal */
function amEase(){
  clearInterval(XF.ez);XF.ez=0;
  const r0=au.playbackRate;if(Math.abs(r0-1)<.001){try{au.playbackRate=1}catch(_){}return}
  const id=cur,t0=performance.now();
  XF.ez=setInterval(()=>{
    if(cur!==id){clearInterval(XF.ez);XF.ez=0;return}
    const k=Math.min(1,(performance.now()-t0)/8000),e=k*k*(3-2*k);
    try{au.playbackRate=1+(r0-1)*(1-e)}catch(_){}
    if(k>=1){clearInterval(XF.ez);XF.ez=0}
  },100);
}
/* analyse the whole library (the button in the sheet) */
const amCount=()=>{let d=0,t=0;for(const s of songs)if(s.blob){t++;if(amEntry(s))d++}return[d,t]};
function amStatPaint(){
  const el=document.getElementById('xf-as');if(!el)return;
  const[d,t]=amCount();
  el.innerHTML=`<p class="dupn" style="margin:8px 2px 4px">${d} of ${t} songs analysed. Songs are analysed once, on this device, and the result is kept.</p><div class="bt" style="justify-content:flex-start"><button type="button" class="pill" id="xf-aa">${amAllOn?'Stop':'Analyse all songs'}</button></div>`;
  const b=el.querySelector('#xf-aa');if(b)b.onclick=amAll;
}
async function amAll(){
  if(amAllOn){amAllOn=0;amStatPaint();return}
  const todo=songs.filter(s=>s.blob&&!amEntry(s)&&!amFail.has(s.id+':'+s.blob.size));
  if(!todo.length){toast('All songs are analysed');return}
  amAllOn=1;amStatPaint();let n=0;
  for(const s of todo){
    if(!amAllOn)break;
    try{await amGet(s)}catch(e){}
    n++;await new Promise(r=>setTimeout(r,40));
  }
  const stopped=!amAllOn;amAllOn=0;amStatPaint();
  toast(stopped?'Stopped after '+n+' songs':'Analysed '+n+' songs');
}
/* ===== Transitions sheet ===== */
const xfSummary=()=>{const o=xfS;if(o.st==='off')return 'Off';if(o.st==='gap')return 'Gapless';if(o.st==='auto')return 'Automix \u00b7 '+['Short','Medium','Long'][o.aml];return (o.st==='cross'?'Crossfade':'Dip')+' \u00b7 '+(o.sep?o.lo+' / '+o.li:o.dur)+' s'+(o.cv==='custom'?' \u00b7 Custom curve':'')};
/* the curve editor canvas: both curves, the one being edited drawn strong, handles when the curve is custom */
function xfDraw(c,o,tab,pv,hot){
  const r=window.devicePixelRatio||1,w=c.clientWidth||300,h=c.clientHeight||176;
  if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}
  const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);
  const P=14,X=t=>P+t*(w-2*P),Y=v=>h-P-v*(h-2*P),cv=XCV[o.cv]||XCV.pow,col=getComputedStyle(c).color;
  x.lineWidth=1;x.strokeStyle='rgba(128,128,128,.22)';x.beginPath();
  for(let i=0;i<=4;i++){const t=i/4;x.moveTo(X(t),Y(0));x.lineTo(X(t),Y(1));x.moveTo(X(0),Y(t));x.lineTo(X(1),Y(t))}
  x.stroke();
  const line=(f,al,lw)=>{x.globalAlpha=al;x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';x.lineCap='round';x.beginPath();
    for(let i=0;i<=90;i++){const t=i/90,px=X(t),py=Y(f(t));i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.globalAlpha=1};
  const ed=tab==='o'?'o':'i';
  line(ed==='i'?cv.o:cv.i,.3,2);line(ed==='i'?cv.i:cv.o,1,3);
  if(o.cv==='custom'){
    const Pt=ed==='i'?o.pts:(o.po||xfMirror(o.pts)),can=ed==='i'||!!o.po;
    if(Pt)Pt.forEach((q,i)=>{
      const end=i===0||i===Pt.length-1,rad=i===hot?9:7;
      x.beginPath();x.arc(X(q[0]),Y(q[1]),rad,0,Math.PI*2);
      x.globalAlpha=can?1:.4;
      x.fillStyle=end?getComputedStyle(document.documentElement).getPropertyValue('--bg')||'#000':col;x.fill();
      x.lineWidth=2.5;x.strokeStyle=col;x.stroke();x.globalAlpha=1;
    });
  }
  if(pv!=null){
    x.strokeStyle='rgba(128,128,128,.7)';x.lineWidth=1;x.beginPath();x.moveTo(X(pv),Y(0));x.lineTo(X(pv),Y(1));x.stroke();
    [cv.i(pv),cv.o(pv)].forEach(v=>{x.beginPath();x.arc(X(pv),Y(v),5,0,Math.PI*2);x.fillStyle=col;x.fill()});
  }
}
function xfSheet(){
  const o=xfS,DESC={
    off:'Each song plays to its end, then the next one starts.',
    gap:'Closes the silent gap between songs with a very short overlap.',
    cross:'The end of one song fades out while the next one fades in.',
    dip:'One song fades out completely, then the next one fades in.',
    auto:'Smart transitions: finds the quiet end of a song, lines up the beats and mixes the next song in on the beat.'};
  const SH=[['Linear',k=>k],['Slow start',k=>k*k],['Fast start',k=>1-(1-k)*(1-k)],['Late swell',k=>k*k*k],['S curve',k=>k*k*k*(k*(k*6-15)+10)]];
  const fop=(k,lb,mn,mx,st)=>`<div class="fop" data-k="${k}"><span>${lb}</span><input type="range" class="rng" min="${mn}" max="${mx}" step="${st}" aria-label="${lb}"><b></b><button type="button" class="rsb" data-r="${k}" aria-label="Reset ${lb}" title="Reset to default">${ic('rst',16)}</button></div>`;
  const swr=(k,t,sm)=>`<button type="button" class="srow" data-sw="${k}" role="switch" aria-checked="false"><span class="st"><b>${t}</b>${sm?`<small>${sm}</small>`:''}</span><span class="stog"></span></button>`;
  openOv(`<h3>Transitions</h3><p class="dupn" id="xf-ds"></p>
  <div class="scd"><h4>Style</h4><div class="bgst" id="xf-st">${XST.map(x=>`<button type="button" class="chip" data-s="${x[0]}">${x[1]}</button>`).join('')}</div></div>
  <div class="scd bgs" id="xf-c1"><h4>Length</h4>${fop('dur','Length',1,12,.5)}${fop('lo','Fade out',0,12,.5)}${fop('li','Fade in',0,12,.5)}${swr('sep','Different fade out and fade in','Set the end of one song and the start of the next separately')}</div>
  <div class="scd" id="xf-c2"><h4>Curve</h4><div class="bgst" id="xf-cv">${Object.keys(XCV).map(k=>`<button type="button" class="chip" data-c="${k}">${XCV[k].n}</button>`).join('')}</div>
    <div class="bgst" id="xf-tb" style="margin-top:10px"><button type="button" class="chip" data-e="i">Next song in</button><button type="button" class="chip" data-e="o">Current song out</button></div>
    <canvas class="xed" id="xf-ed" aria-label="Fade curve editor. Horizontal is time through the fade, vertical is volume."></canvas>
    <div class="xro" id="xf-ro"></div><p class="dupn" id="xf-hn" style="margin:0 2px 8px"></p>
    <div id="xf-cu"><div class="bgst" id="xf-sh">${SH.map((q,i)=>`<button type="button" class="chip" data-h="${i}">${q[0]}</button>`).join('')}</div>
      ${swr('mirror','Fade out mirrors fade in','Turn off to draw the fade out on its own')}${swr('snap','Snap to grid','Points jump to eighths')}</div>
    <div class="bt" style="margin-top:10px"><button type="button" class="pill" id="xf-pv">Preview</button></div></div>
  <div class="scd bgs" id="xf-c3"><h4>Skipping and pausing</h4>${fop('skip','On skip',0,5,.5)}${fop('pf','Pause fade',0,3,.1)}<p class="dupn" style="margin:4px 2px 0">On skip fades when you tap next or previous. Pause fade softens pausing and resuming. Both work with any style.</p></div>
  <div class="scd" id="xf-c4"><h4>Automix</h4><div class="bgst" id="xf-am">${['Short','Medium','Long'].map((n,i)=>`<button type="button" class="chip" data-a="${i}">${n}</button>`).join('')}</div>
    ${swr('bm','Match the tempo','Speeds the next song up or down a little, never more than 10 %, so both songs beat together')}${swr('eq','Bass swap','Cuts the bass of the old song and opens the bass of the new one in the middle of the mix, like a DJ')}<div id="xf-as"></div></div>
  <div class="scd" id="xf-c5">${swr('sil','Skip silence','Start the next song at its first sound and leave the old one at its last')}</div>
  <div class="scd" id="xf-aw">${swr('alb','Keep albums gapless','No fade between songs from the same album')}</div>
  
  <div class="bt"><button class="pill mr" id="xf-rs">Reset</button><button class="pill" id="xf-t">Test</button><button class="pill acc" id="xf-d">Done</button></div>`);
  const sh=$('#ov .sheet'),cc=$('#xf-ed');
  let tab='i',drag=-1,hit0=-1,t0=0,pvRaf=0;
  const mirrored=()=>!o.po;
  const cur=()=>tab==='o'&&o.po?o.po:o.pts;
  const draw=(h)=>xfDraw(cc,o,tab,null,h);
  const toCustom=fresh=>{
    if(o.cv==='custom')return;
    if(fresh||!o.pts){const f=XCV[o.cv]||XCV.pow;o.pts=xfSample(f.i);o.po=null}
    o.cv='custom';xfVer++;
  };
  const paint=()=>{
    const fade=o.st==='cross'||o.st==='dip',cu=o.cv==='custom';
    $('#xf-ds').textContent=DESC[o.st];
    sh.querySelectorAll('#xf-st .chip').forEach(c=>c.classList.toggle('on',c.dataset.s===o.st));
    sh.querySelectorAll('#xf-cv .chip').forEach(c=>c.classList.toggle('on',c.dataset.c===o.cv));
    $('#xf-c1').hidden=!fade;$('#xf-c2').hidden=!fade;$('#xf-aw').hidden=o.st==='off';
    $('#xf-c4').hidden=o.st!=='auto';$('#xf-c5').hidden=!(o.st==='cross'||o.st==='auto');
    sh.querySelectorAll('#xf-am .chip').forEach(c=>c.classList.toggle('on',+c.dataset.a===o.aml));
    if(o.st==='auto')amStatPaint();
    if(cu&&mirrored())tab='i';
    sh.querySelectorAll('#xf-tb .chip').forEach(c=>{c.hidden=!cu||(c.dataset.e==='o'&&mirrored());c.classList.toggle('on',c.dataset.e===tab)});
    $('#xf-tb').hidden=!cu||mirrored();
    $('#xf-cu').hidden=!cu;
    $('#xf-pv').parentNode.style.justifyContent='flex-start';
    sh.querySelectorAll('[data-sw]').forEach(b=>{const k=b.dataset.sw,v=k==='mirror'?mirrored():!!o[k];b.setAttribute('aria-checked',v?'true':'false')});
    sh.querySelectorAll('.fop').forEach(el=>{
      const k=el.dataset.k,inp=el.querySelector('input'),v=o[k],mn=+inp.min,mx=+inp.max;
      el.hidden=(k==='dur'&&!!o.sep)||((k==='lo'||k==='li')&&!o.sep);
      inp.value=v;inp.style.setProperty('--p',((v-mn)/(mx-mn)*100)+'%');
      el.querySelector('b').textContent=((k==='skip'||k==='pf')&&v===0)?'Off':(Math.round(v*10)/10)+' s';
      el.classList.toggle('dflt',v===XD[k]);
    });
    $('#xf-hn').textContent=!cu?'Click or drag on the curve to edit it freely.':(tab==='o'&&!o.po)?'':'Drag a point to shape the curve. Click empty space to add one, double-click a point to remove it.';
    draw();
  };
  const geo=()=>{const w=cc.clientWidth,h=cc.clientHeight,P=14;return{w,h,P,X:t=>P+t*(w-2*P),Y:v=>h-P-v*(h-2*P)}};
  const pos=e=>{const g=geo(),rc=cc.getBoundingClientRect(),px=e.clientX-rc.left,py=e.clientY-rc.top;return{px,py,t:xfCl0((px-g.P)/(g.w-2*g.P)),v:xfCl0((g.h-g.P-py)/(g.h-2*g.P)),g}};
  const roTxt=(t,v)=>{$('#xf-ro').textContent=t==null?'':'Time '+Math.round(t*100)+'%   Volume '+Math.round(v*100)+'%'};
  const stopPv=()=>{cancelAnimationFrame(pvRaf);pvRaf=0};
  cc.onpointerdown=e=>{
    stopPv();
    if(tab==='o'&&!o.po)return;
    if(o.cv!=='custom'){toCustom(true);tab='i';paint()}
    const P0=cur(),q=pos(e);let hit=-1,bd=22;
    P0.forEach((p,i)=>{const d=Math.hypot(q.g.X(p[0])-q.px,q.g.Y(p[1])-q.py);if(d<bd){bd=d;hit=i}});
    const now=performance.now();
    if(hit===0||(hit>0&&hit===P0.length-1))return;
    if(hit>0){
      if(hit0===hit&&now-t0<350){P0.splice(hit,1);hit0=-1;xfVer++;xfSave();paint();paint();return}
      hit0=hit;t0=now;drag=hit;
    }else{
      if(P0.length>=14)return;
      let t=q.t,v=q.v;if(o.snap){t=Math.round(t*8)/8;v=Math.round(v*8)/8}
      let j=0;while(j<P0.length-1&&P0[j+1][0]<t)j++;
      if(t-P0[j][0]<.04||P0[j+1][0]-t<.04)return;
      P0.splice(j+1,0,[t,v]);drag=j+1;hit0=drag;t0=now;xfVer++;
    }
    cc.setPointerCapture(e.pointerId);e.preventDefault();
    const p=P0[drag];roTxt(p[0],p[1]);draw(drag);
  };
  cc.onpointermove=e=>{
    if(drag<0)return;
    const P0=cur(),q=pos(e);let t=q.t,v=q.v;
    if(o.snap){t=Math.round(t*8)/8;v=Math.round(v*8)/8}
    t=Math.min(P0[drag+1][0]-.03,Math.max(P0[drag-1][0]+.03,t));
    P0[drag]=[t,xfCl0(v)];xfVer++;roTxt(t,xfCl0(v));draw(drag);
  };
  const up=()=>{if(drag<0)return;drag=-1;xfSave();roTxt(null);draw()};
  cc.onpointerup=up;cc.onpointercancel=up;
  sh.addEventListener('click',e=>{
    const t=e.target;let b;
    if(b=t.closest('#xf-st .chip')){o.st=b.dataset.s;xfSave();amWarm();return paint()}
    if(b=t.closest('#xf-am .chip')){o.aml=+b.dataset.a;xfSave();return paint()}
    if(b=t.closest('#xf-cv .chip')){const k=b.dataset.c;if(k==='custom')toCustom(false);else{o.cv=k;xfVer++}xfSave();return paint()}
    if(b=t.closest('#xf-tb .chip')){tab=b.dataset.e;return paint()}
    if(b=t.closest('#xf-sh .chip')){
      const f=SH[+b.dataset.h][1];
      if(tab==='o'&&o.po)o.po=xfSample(k=>f(1-k)).map(q=>[q[0],q[1]]);
      else{o.pts=xfSample(f,9);if(tab==='i'&&mirrored())o.po=null}
      xfVer++;xfSave();return paint();
    }
    if(b=t.closest('[data-sw]')){
      const k=b.dataset.sw;
      if(k==='mirror'){if(o.po){o.po=null;tab='i'}else o.po=xfMirror(o.pts||xfSample(XCV.pow.i));xfVer++}
      else o[k]=o[k]?0:1;
      xfSave();return paint();
    }
    if(b=t.closest('.rsb')){o[b.dataset.r]=XD[b.dataset.r];xfSave();return paint()}
    if(t.closest('#xf-pv')){
      stopPv();
      const len=Math.max(1.2,Math.min(8,o.sep?Math.max(o.lo,o.li):o.dur)),st=performance.now();
      const f=n=>{if(!cc.isConnected)return;const k=Math.min(1,(n-st)/(len*1000));xfDraw(cc,o,tab,k);if(k<1)pvRaf=requestAnimationFrame(f);else{pvRaf=0;setTimeout(draw,600)}};
      pvRaf=requestAnimationFrame(f);return;
    }
  });
  sh.addEventListener('input',e=>{const el=e.target.closest('.fop');if(!el||e.target.type!=='range')return;o[el.dataset.k]=+e.target.value;xfSave();paint()});
  $('#xf-rs').onclick=()=>{Object.assign(o,XD);xfVer++;tab='i';xfSave();paint()};
  $('#xf-t').onclick=()=>{closeOv();xfTest()};
  $('#xf-d').onclick=()=>closeOv();
  $('#ov').onclick=e=>{if(e.target.id==='ov')closeOv()};
  paint();
  setTimeout(draw,420);   /* the sheet is still sliding in on the first paint, so the canvas gets measured again once it has settled */
}


/* ===== END 14-transitions.js ===== */

/* navigation bar hide / show (PC): one handle that sits on the bar's edge, in the middle of it. Hidden, the bar slides away and the same handle waits at the screen edge, so hiding and showing are the same spot. */
function dkMinSet(m){LS('tracks-dkmin',m?'1':'0');dockSync();const h=$('#dkhandle');if(h){h.setAttribute('aria-expanded',String(!m));h.setAttribute('aria-label',m?'Show navigation bar':'Hide navigation bar');h.title=m?'Show navigation bar':'Hide navigation bar'}}
(function(){
  const app=$('#app');if(!app)return;
  document.querySelectorAll('#dkmin,#dkshow').forEach(x=>x.remove());
  if(!$('#dkhandle')){const b=document.createElement('button');b.type='button';b.id='dkhandle';b.setAttribute('aria-expanded','true');b.setAttribute('aria-label','Hide navigation bar');b.title='Hide navigation bar';
    b.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';app.appendChild(b)}
  document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('#dkhandle');if(h)dkMinSet(document.documentElement.dataset.dkmin!=='on')});
  const R=document.documentElement;R.classList.add('dkna');dockSync();dkMinSet(R.dataset.dkmin==='on');
  requestAnimationFrame(()=>requestAnimationFrame(()=>R.classList.remove('dkna')));
})();

/* interface swap: resizing across the phone limit reloads the page (Modern <-> Classic). Keep where the person was: tab, open folder / album / playlist, scroll position */
window.__swapSave=function(){try{const m=$('#main');sessionStorage.setItem('tracks-swap',JSON.stringify({v:{tab:view.tab,folder:view.folder,album:view.album,artist:view.artist,rec:view.rec,pf:view.pf,pl:view.pl},y:m?m.scrollTop:0}))}catch(e){}};
function swapRestore(){
  let o=null;try{o=JSON.parse(sessionStorage.getItem('tracks-swap')||'null');sessionStorage.removeItem('tracks-swap')}catch(e){}
  if(!o||!o.v||!['albums','songs','playlists'].includes(o.v.tab))return 0;
  const v=o.v,has=(a,id)=>!!id&&a.some(x=>x.id===id),str=x=>typeof x==='string'&&x?x:null;
  Object.assign(view,{tab:v.tab,folder:has(folders,v.folder)?v.folder:null,album:has(albums,v.album)?v.album:null,artist:str(v.artist),rec:str(v.rec),pf:has(pfolders,v.pf)?v.pf:null,pl:has(playlists,v.pl)?v.pl:null,q:''});
  return +o.y||0;
}
function swapScroll(y){const m=$('#main');if(!m||!y)return;const go=()=>{m.scrollTop=y};requestAnimationFrame(go);setTimeout(go,250)}
;

/* >>>>>>>>>> js/05-library-tools.js >>>>>>>>>> */


/* ===== BEGIN 15-trim.js ===== */
/* ===== Trim sheet: waveform you can play and skip through, trim handles, a smooth section loop, and per-song fades ===== */
/* ===== Section loop: repeats a part of the song a few extra times. The jump is a short equal-power crossfade
   between two players: the main one fades out at the loop end while a second one, parked and ready at the loop start,
   fades in. Then the main player moves to where the second one is and takes over again. ===== */
const LPX=.25;
function lpStop(){
  clearInterval(LP.iv);LP.iv=0;
  if(LP.busy&&LP.vs){try{LP.vs(1)}catch(_){}}
  LP.busy=0;LP.vs=null;LP.key=null;
  const g=LP.g;LP.g=null;
  if(g){try{g.pause();g.removeAttribute('src');g.load()}catch(_){}}
  if(LP.u){URL.revokeObjectURL(LP.u);LP.u=null}
}
function lpPrep(blob,a){
  const key=blob.size+':'+a;if(LP.g&&LP.key===key)return;
  lpStop();
  const g=new Audio();g.preload='auto';g.volume=0;LP.u=URL.createObjectURL(blob);g.src=LP.u;LP.g=g;LP.key=key;
  const park=()=>{try{g.currentTime=a}catch(_){}};
  if(g.readyState>0)park();else g.addEventListener('loadedmetadata',park,{once:true});
}
/* el = the player that is about to reach the loop end, vs(k) = sets its volume to k, gn() = extra gain for the second player */
function lpJump(el,vs,gn,X,a){
  const g=LP.g;if(!g||LP.busy)return false;
  LP.busy=1;LP.vs=vs;
  const vol=()=>xfCl(uvol*gn());
  let ph=0,t0=0,t1=0,tries=0,lead=.1;
  g.volume=0;
  const start=()=>{if(ph)return;ph=1;t0=performance.now();LP.iv=setInterval(step,16)};
  g.addEventListener('playing',start,{once:true});setTimeout(start,240);
  g.play().catch(()=>{if(LP.g===g){lpStop();try{el.currentTime=a}catch(_){}}});
  const done=()=>{ph=3;t1=performance.now()};
  const hand=()=>{
    tries++;
    el.addEventListener('seeked',()=>{
      if(LP.g!==g)return;
      const d=el.currentTime-g.currentTime;
      if(Math.abs(d)<=.04||tries>=3)done();else{lead=Math.max(0,lead-d);hand()}
    },{once:true});
    try{el.currentTime=g.currentTime+lead}catch(_){done()}
  };
  setTimeout(()=>{if(LP.g===g&&ph&&ph<3)done()},X*1000+2500);   /* never stay silent if a seek never reports back */
  function step(){
    if(LP.g!==g||el.paused){lpStop();return}
    if(ph===1){
      const k=Math.min(1,(performance.now()-t0)/(X*1000));
      vs(Math.cos(k*Math.PI/2));g.volume=xfCl(vol()*Math.sin(k*Math.PI/2));
      if(k>=1){ph=2;vs(0);g.volume=vol();hand()}
    }else if(ph===3){
      const k=Math.min(1,(performance.now()-t1)/80);
      vs(Math.sin(k*Math.PI/2));g.volume=xfCl(vol()*Math.cos(k*Math.PI/2));
      if(k>=1)lpStop();
    }
  }
  return true;
}
const lpId=s=>s.id+':'+s.loop.a+':'+s.loop.b+':'+s.loop.n+':'+(s.loop.m||'');
function lpPending(){
  const s=songById(cur),L=s&&s.loop;
  if(!L||!s.blob||LPN.id!==lpId(s))return false;
  if(L.m==='end')return LPN.tail<2||LPN.left>0;   /* the part is still to be added at the end */
  return LPN.left>0&&au.currentTime<L.b+.5;
}
/* "Add at the end": the song plays to its end, then the chosen part is crossfaded in and played, and the song ends where that part ends */
function lpTail(s,L,t,X){
  const D=au.duration;if(!isFinite(D)||D<=0)return;
  const e=(s.trim&&s.trim.b!=null)?Math.min(+s.trim.b,D):D;
  if(LPN.tail===1)LPN.tail=2;   /* the jump has finished */
  if(LPN.tail&&LPN.t>t+1.5){LPN.tail=0;LPN.left=L.n;trRefresh()}   /* you went back: play it normally again */
  LPN.t=t;
  if(!LPN.tail){
    if(t<e-3.5)return;
    lpPrep(s.blob,L.a);
    if(t>=e-X-.35&&LP.g&&LP.g.readyState>=2){
      LPN.left--;LPN.tail=1;
      TR={a:TR?TR.a:0,b:L.b};   /* from here on the song ends where the added part ends */
      lpJump(au,xfSetVol,xfNmGain,X,L.a);
    }
    return;
  }
  if(LPN.left>0){
    if(t<L.b-3.5)return;
    lpPrep(s.blob,L.a);
    if(t>=L.b-X-.04&&LP.g&&LP.g.readyState>=2){LPN.left--;LPN.tail=1;lpJump(au,xfSetVol,xfNmGain,X,L.a)}
  }else if(t>=L.b-.03)xfEnd1();
}
function lpTick(){
  if(!cur||au.paused||restoring||XF.mid)return;
  const t=au.currentTime;
  if(LP.busy){LPN.t=t;return}
  const s=songById(cur),L=s&&s.loop;
  if(!L||!s.blob)return;
  const id=lpId(s);if(LPN.id!==id){LPN.id=id;LPN.left=L.n;LPN.tail=0;LPN.t=t}
  const X=Math.min(L.x||LPX,(L.b-L.a)/3);
  if(L.m==='end')return lpTail(s,L,t,X);
  if(t<L.a-.3)LPN.left=L.n;
  if(LPN.left<=0||t>L.b+.4||t<L.b-3.5)return;
  lpPrep(s.blob,L.a);
  if(t>=L.b-X-.04){
    if(LP.g&&LP.g.readyState>=2){LPN.left--;lpJump(au,xfSetVol,xfNmGain,X,L.a)}
    else if(t>=L.b){LPN.left--;try{au.currentTime=L.a}catch(_){}}   /* the second player was not ready: a plain jump */
  }
}
let lpIv=0;
const lpRun=()=>{if(!lpIv)lpIv=setInterval(lpTick,25)},lpIdle=()=>{if(lpIv){clearInterval(lpIv);lpIv=0}};
['play','playing'].forEach(ev=>au.addEventListener(ev,lpRun));['pause','ended'].forEach(ev=>au.addEventListener(ev,lpIdle));
if(!au.paused)lpRun();
['ended','loadstart'].forEach(ev=>au.addEventListener(ev,()=>{if(LPN.tail){LPN.tail=0;trRefresh()}LPN.id=null;if(!LP.busy)lpStop()}));

/* ===== Tempo detection: onset envelope (low band + high band) -> autocorrelation for the tempo -> comb search for the exact BPM and where beat 1 falls.
   Returns {bpm, off (seconds of a beat line), conf (about 1 = random, 2.5+ = clear beat)} or null. ===== */
function bpmDetect(ab){
  const sr=ab.sampleRate,L=ab.length,c0=ab.getChannelData(0),c1=ab.numberOfChannels>1?ab.getChannelData(1):null;
  const hop=Math.max(32,Math.round(sr/200)),fr=sr/hop,n=Math.floor(L/hop);
  if(n<fr*6)return null;
  const el=new Float32Array(n),ef=new Float32Array(n),a=1-Math.exp(-2*Math.PI*180/sr);let y=0;
  for(let i=0;i<n;i++){
    let sl=0,sf=0;
    for(let j=i*hop,e=j+hop;j<e;j++){const x=c1?(c0[j]+c1[j])*.5:c0[j];y+=a*(x-y);sl+=y*y;const d=x-y;sf+=d*d}
    el[i]=Math.sqrt(sl/hop);ef[i]=Math.sqrt(sf/hop);
  }
  const prep=e=>{
    let mx=0;for(let i=0;i<n;i++)if(e[i]>mx)mx=e[i];
    if(!(mx>0))return null;
    const o=new Float32Array(n);let p=0,sum=0;
    for(let i=0;i<n;i++){const l=Math.log1p(200*e[i]/mx),d=l-p;p=l;o[i]=d>0?d:0;sum+=o[i]}
    const m=sum/n||1;for(let i=0;i<n;i++)o[i]/=m;return o;
  };
  const o1=prep(el),o2=prep(ef);if(!o1&&!o2)return null;
  const on=new Float32Array(n);for(let i=0;i<n;i++)on[i]=(o1?o1[i]:0)+(o2?o2[i]*.5:0);
  /* keep only the peaks: subtract a moving average */
  {const W=Math.max(2,Math.round(fr*.4)),cs=new Float64Array(n+1);for(let i=0;i<n;i++)cs[i+1]=cs[i]+on[i];
   const out=new Float32Array(n);for(let i=0;i<n;i++){const a0=Math.max(0,i-W),b0=Math.min(n,i+W+1),mean=(cs[b0]-cs[a0])/(b0-a0),v=on[i]-mean;out[i]=v>0?v:0}on.set(out)}
  /* analyse at most 5 minutes from the middle of the song */
  let i0=0,m=n;const cap=Math.floor(fr*300);if(n>cap){i0=Math.floor((n-cap)/2);m=cap}
  const env=on.subarray(i0,i0+m);
  const lagMin=Math.max(2,Math.floor(fr*60/190)),lagMax=Math.ceil(fr*60/60),top=Math.min(lagMax*2,m>>1);
  const ac=new Float64Array(top+2);
  for(let lag=lagMin-1;lag<=top;lag++){let s=0;const e=m-lag;for(let i=0;i<e;i++)s+=env[i]*env[i+lag];ac[lag]=s/e}
  let bl=0,bs=-1;
  for(let lag=lagMin;lag<=lagMax&&lag<top;lag++){
    const bpm=60*fr/lag,w=Math.exp(-.5*Math.pow(Math.log2(bpm/118)/.9,2));
    const s=(ac[lag]+(lag*2<=top?.5*ac[lag*2]:0))*w;
    if(s>bs){bs=s;bl=lag}
  }
  if(!bl||!(bs>0))return null;
  let lagf=bl;{const A=ac[bl-1],B=ac[bl],C=ac[bl+1],dn=A-2*B+C;if(dn<0)lagf=bl+.5*(A-C)/dn}
  let bpm0=60*fr/lagf;while(bpm0<70)bpm0*=2;while(bpm0>=180)bpm0/=2;
  /* one smoothed copy, so the comb search reads a single value per beat */
  const es=new Float32Array(m+2);for(let i=0;i<m;i++)es[i]=env[i]+.5*((i>0?env[i-1]:0)+(i<m-1?env[i+1]:0));
  const comb=(bpm,ph)=>{
    const T=60*fr/bpm;let best=-1,bp=0;
    for(let p=0;p<T;p+=ph){
      let s=0;
      for(let t=p;t<m-1;t+=T)s+=es[(t+.5)|0];
      if(s>best){best=s;bp=p}
    }
    return {bpm,s:best,p:bp,T};
  };
  let best=null;
  for(let c=bpm0*.985;c<=bpm0*1.015;c+=.03){const r=comb(c,1);if(!best||r.s>best.s)best=r}
  {const c0b=best.bpm;for(let c=c0b-.05;c<=c0b+.05;c+=.005){const r=comb(c,.5);if(r.s>best.s)best=r}}
  {const r0=Math.round(best.bpm);if(Math.abs(r0-best.bpm)<=.12){const r=comb(r0,.5);if(r.s>=best.s*.985)best=r}}
  let avg=0;for(let i=0;i<m;i++)avg+=env[i];avg/=m;
  const beats=Math.max(1,Math.floor(m/best.T)),conf=avg>0?best.s/(beats*avg*2):0,bsec=60/best.bpm;
  let off=(i0+best.p)/fr;off=((off%bsec)+bsec)%bsec;
  return {bpm:+best.bpm.toFixed(2),off,conf};
}
const WFC=new Map();
async function trWave(s){
  const k=s.id+':'+s.blob.size,h=WFC.get(k);if(h)return h;
  if(s.blob.size>120*1048576)throw new Error('too big');
  const buf=await s.blob.arrayBuffer(),OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  const ab=await new Promise((res,rej)=>{const p=new OC(1,1,44100).decodeAudioData(buf,res,rej);if(p&&p.catch)p.catch(rej)});
  const N=2400,L=ab.length,c0=ab.getChannelData(0),c1=ab.numberOfChannels>1?ab.getChannelData(1):null,pk=new Float32Array(N),bs=L/N;
  for(let i=0;i<N;i++){
    let m=0;const a=Math.floor(i*bs),b=Math.min(L,Math.floor((i+1)*bs)),st=Math.max(1,Math.floor((b-a)/400));
    for(let j=a;j<b;j+=st){let v=c0[j];if(v<0)v=-v;if(v>m)m=v;if(c1){let w=c1[j];if(w<0)w=-w;if(w>m)m=w}}
    pk[i]=m;
  }
  let mx=0;for(let i=0;i<N;i++)if(pk[i]>mx)mx=pk[i];
  if(mx>0)for(let i=0;i<N;i++)pk[i]=Math.pow(pk[i]/mx,.7);
  const r={p:pk,d:ab.duration};
  /* light mono copy (about 11 kHz) for the cut finder */
  {const fct=Math.max(1,Math.floor(ab.sampleRate/11025)),Lm=Math.floor(L/fct),mo=new Float32Array(Lm),nch=c1?2:1;
   for(let i=0;i<Lm;i++){let sm=0;const a=i*fct;for(let j=0;j<fct;j++){sm+=c0[a+j];if(c1)sm+=c1[a+j]}mo[i]=sm/(fct*nch)}
   r.m=mo;r.msr=ab.sampleRate/fct}
  /* the waveform shows at once; the tempo is worked out right after, so the sheet never waits for it */
  r.bpmP=(async()=>{await new Promise(x=>setTimeout(x,30));try{return bpmDetect(ab)}catch(e){console.warn('bpm failed',e);return null}})();
  WFC.set(k,r);if(WFC.size>5)WFC.delete(WFC.keys().next().value);return r;
}
/* ===== Bake: renders the trim and the section loop (same crossfade maths as the live player) into a new audio file.
   Saved files are 192 kbps MP3 (small = true); previews are 16-bit WAV, which is quicker to build. ===== */
/* MP3 encoder (lame.min.js), loaded the first time it is needed */
let lameP=null;
const lameLoad=()=>window.lamejs?Promise.resolve():(lameP||(lameP=new Promise((res,rej)=>{const e=document.createElement('script');e.src='lame.min.js';e.onload=res;e.onerror=()=>{lameP=null;e.remove();rej(new Error('no encoder'))};document.head.appendChild(e)})));
async function mp3Blob(ch,sr){
  await lameLoad();
  const n=ch[0].length,enc=new lamejs.Mp3Encoder(ch.length,sr,192),out=[],B=1152;
  const pcm=(c,a)=>{const x=c.subarray(a,a+B),y=new Int16Array(x.length);for(let i=0;i<x.length;i++){const v=Math.max(-1,Math.min(1,x[i]));y[i]=v<0?v*32768:v*32767}return y};
  for(let a=0,k=0;a<n;a+=B,k++){
    const d=enc.encodeBuffer(pcm(ch[0],a),ch[1]?pcm(ch[1],a):undefined);if(d.length)out.push(d);
    if(k%100===99)await new Promise(r=>setTimeout(r));
  }
  out.push(enc.flush());
  return new Blob(out,{type:'audio/mpeg'});
}
async function bakeLoop(blob,tr,lp,parts,small){
  const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,buf=await blob.arrayBuffer();
  const ab=await new Promise((res,rej)=>{const p=new OC(1,1,44100).decodeAudioData(buf,res,rej);if(p&&p.catch)p.catch(rej)});
  const sr=ab.sampleRate,nc=Math.min(2,ab.numberOfChannels),len=ab.length,src=[];
  for(let c=0;c<nc;c++)src.push(ab.getChannelData(c));
  const cl=v=>Math.max(0,Math.min(len,Math.round(v*sr)));
  let X,plan=[],seams=[];
  if(parts){   /* several parts, in list order, each joined to the next with a crossfade */
    const P=parts.map(q=>[cl(q.a),cl(q.b)]);
    X=Math.max(1,Math.round(Math.min(lp.x,Math.min(...P.map(q=>(q[1]-q[0])/sr))/3)*sr));
    P.forEach((q,k)=>{const last=k===P.length-1;plan.push(['p',k?q[0]+X:q[0],last?q[1]:q[1]-X]);if(!last)plan.push(['x',q[1]-X,P[k+1][0]])});
  }else{
    const only=lp.m==='only',A=only?cl(lp.a):cl(tr.a),B=only?cl(lp.b):cl(tr.b),la=cl(lp.a),lb=cl(lp.b),n=lp.n,end=lp.m==='end';
    X=Math.max(1,Math.round(Math.min(lp.x,(lp.b-lp.a)/3)*sr));
    let E=end?B:lb;plan.push(['p',A,E-X]);
    for(let k=1;k<=n;k++){plan.push(['x',E-X,la]);E=lb;plan.push(['p',la+X,k<n?lb-X:(end?lb:B)])}
  }
  let total=0;for(const q of plan)total+=q[0]==='x'?X:Math.max(0,q[2]-q[1]);
  if(total>sr*60*30)throw new Error('too long');
  const out=[];for(let c=0;c<nc;c++)out.push(new Float32Array(total));
  let w=0;
  for(const q of plan){
    if(q[0]==='p'){const m=Math.max(0,q[2]-q[1]);for(let c=0;c<nc;c++)out[c].set(src[c].subarray(q[1],q[1]+m),w);w+=m}
    else{seams.push((w+X/2)/sr);for(let c=0;c<nc;c++){const o=out[c],s=src[c];for(let i=0;i<X;i++){const k=(i+.5)/X*Math.PI/2;o[w+i]=s[q[1]+i]*Math.cos(k)+s[q[2]+i]*Math.sin(k)}}w+=X}
  }
  /* a crossfade of two similar passages can add up past full scale, and 16-bit clips hard there (crackle). If anything goes over, bring the whole file down just enough. */
  {let pk=0;for(let c=0;c<nc;c++){const o=out[c];for(let i=0;i<total;i++){const v=o[i]<0?-o[i]:o[i];if(v>pk)pk=v}}
   if(pk>.999){const g=.999/pk;for(let c=0;c<nc;c++){const o=out[c];for(let i=0;i<total;i++)o[i]*=g}}}
  if(small)try{return {blob:await mp3Blob(out,sr),dur:total/sr,seams}}catch(e){console.warn('MP3 encoding failed, saving WAV',e)}
  /* 16-bit PCM WAV */
  const bytes=total*nc*2,hd=new DataView(new ArrayBuffer(44)),ws=(o,t)=>{for(let i=0;i<t.length;i++)hd.setUint8(o+i,t.charCodeAt(i))};
  ws(0,'RIFF');hd.setUint32(4,36+bytes,true);ws(8,'WAVE');ws(12,'fmt ');hd.setUint32(16,16,true);hd.setUint16(20,1,true);hd.setUint16(22,nc,true);
  hd.setUint32(24,sr,true);hd.setUint32(28,sr*nc*2,true);hd.setUint16(32,nc*2,true);hd.setUint16(34,16,true);ws(36,'data');hd.setUint32(40,bytes,true);
  const chunks=[hd.buffer],CH=262144;
  for(let a=0;a<total;a+=CH){
    const m=Math.min(CH,total-a),pc=new Int16Array(m*nc);
    for(let i=0;i<m;i++)for(let c=0;c<nc;c++){let v=out[c][a+i];v=v<-1?-1:v>1?1:v;pc[i*nc+c]=v<0?v*32768:v*32767}
    chunks.push(pc.buffer);
    if((a/CH)%8===7)await new Promise(r=>setTimeout(r));   /* let the page breathe on long songs */
  }
  return {blob:new Blob(chunks,{type:'audio/wav'}),dur:total/sr,seams};
}
/* Undo: the audio file from before the first loop / join comes back */
async function undoBake(s,quiet){
  if(!s||!s.orig)return;
  const {blob,dur}=s.orig;delete s.orig;delete s.edit;
  await rfApply(s,blob,dur,{quiet:true,bake:true});
  if(!quiet){toast('Back to the original audio');render()}
}
/* remembered tempo corrections (typed, tapped or moved by hand), per song file */
const bpmLoad=k=>{try{return (JSON.parse(localStorage.getItem('tracks-bpm')||'{}'))[k]||null}catch(_){return null}};
const bpmKeep=(k,v)=>{try{const m=JSON.parse(localStorage.getItem('tracks-bpm')||'{}');delete m[k];m[k]=v;const ks=Object.keys(m);while(ks.length>80)delete m[ks.shift()];localStorage.setItem('tracks-bpm',JSON.stringify(m))}catch(_){}};
/* ===== Cut finder (experimental helper for Join parts and Loop): suggests where one piece of a song should end and the next begin so the blend sounds seamless.
   It works on a light mono copy of the song (w.m at w.msr Hz) and scores every candidate pair on what the ear notices at a crossfade:
   where it falls in the beat, whether the harmony (chroma) and loudness and tone match, and whether the waveforms line up in phase.
   Then the best few are nudged by a few milliseconds to the point where the waveforms agree best. ===== */
function cutFinder(w){
  const m=w.m,sr=w.msr,L=m.length,H=Math.max(1,Math.round(sr*.01)),nF=Math.floor(L/H);
  const E=new Float32Array(nF),BD=new Float32Array(nF);
  for(let f=0;f<nF;f++){let e=0,b=0,p=f*H?m[f*H-1]:0;for(let i=f*H,j=i+H;i<j;i++){const v=m[i],d=v-p;e+=v*v;b+=d*d;p=v}E[f]=e;BD[f]=b}
  const r3=v=>Math.round(v*1000)/1000,cl=(v,a,b)=>v<a?a:v>b?b:v;
  /* loudness (dB) and brightness (how much of the energy is high frequency) of a stretch */
  const feat=(t0,t1)=>{
    let a=cl(Math.round(t0*sr/H),0,nF),b=cl(Math.round(t1*sr/H),0,nF);if(b<=a){if(a>=nF)a=nF-1;b=a+1}
    let e=0,d=0;for(let f=a;f<b;f++){e+=E[f];d+=BD[f]}
    return {db:10*Math.log10(e/((b-a)*H)+1e-9),br:Math.log((d+1e-12)/(e+1e-12)+.01)};
  };
  /* harmony: 12-note chroma of a 0.28 s window that ends at t (role o) or starts at t (role i), from a Goertzel filter per note (C3 to B5) */
  const N=Math.max(256,Math.round(.28*sr)),win=new Float32Array(N),seg=new Float32Array(N),bins=[];
  for(let i=0;i<N;i++)win[i]=.5-.5*Math.cos(2*Math.PI*i/(N-1));
  for(let k=48;k<84;k++){const f=440*Math.pow(2,(k-69)/12);if(f<sr*.45)bins.push([k%12,2*Math.cos(2*Math.PI*f/sr)])}
  const CC=new Map();
  const chroma=(t,role)=>{
    const s=cl(Math.round(t*sr)-(role==='o'?N:0),0,Math.max(0,L-N)),key=s;let c=CC.get(key);if(c!==void 0)return c;
    for(let i=0;i<N;i++)seg[i]=(m[s+i]||0)*win[i];
    const v=new Float32Array(12);
    for(const [pc,co] of bins){let s1=0,s2=0;for(let i=0;i<N;i++){const s0=seg[i]+co*s1-s2;s2=s1;s1=s0}v[pc]+=Math.sqrt(Math.max(0,s1*s1+s2*s2-co*s1*s2))}
    let n=0;for(let i=0;i<12;i++)n+=v[i]*v[i];n=Math.sqrt(n);
    if(n>1e-6){for(let i=0;i<12;i++)v[i]/=n;c=v}else c=null;
    if(CC.size>4000)CC.clear();CC.set(key,c);return c;
  };
  /* waveform agreement over 40 ms at the middle of the blend, in samples */
  const Wn=Math.max(32,Math.round(.04*sr));
  const ncc=(ca,cb)=>{
    const a=Math.round(ca-Wn/2),b=Math.round(cb-Wn/2);if(a<0||b<0||a+Wn>L||b+Wn>L)return 0;
    let ab=0,aa=0,bb=0;for(let i=0;i<Wn;i++){const x=m[a+i],y=m[b+i];ab+=x*y;aa+=x*x;bb+=y*y}
    return aa>1e-9&&bb>1e-9?ab/Math.sqrt(aa*bb):0;
  };
  const circ=(d,p)=>{d=((d%p)+p)%p;return Math.min(d,p-d)};
  const WT={harm:.3,wave:.2,loud:.15,tone:.1,grid:.25};
  const score=(out,inn,X,grid)=>{
    const fo=feat(out-X,out),fi=feat(inn,inn+X),t={};
    t.loud=Math.exp(-Math.abs(fo.db-fi.db)/4);
    t.tone=Math.exp(-Math.abs(fo.br-fi.br)/.8);
    const co=chroma(out,'o'),ci=chroma(inn,'i');let cs;
    if(co&&ci){let d=0;for(let i=0;i<12;i++)d+=co[i]*ci[i];cs=cl((d-.35)/.6,0,1)}else cs=(!co&&!ci)?1:.3;
    t.harm=cs;
    t.wave=Math.max(0,ncc((out-X/2)*sr,(inn+X/2)*sr));
    let keys=['harm','wave','loud','tone'];
    if(grid&&grid.bpm>0){
      const bs=60/grid.bpm,po=(out-grid.off)/bs,pi=(inn-grid.off)/bs;
      const ao=Math.exp(-Math.pow(circ(po,1)/.05,2)),ai=Math.exp(-Math.pow(circ(pi,1)/.05,2));
      const gv=.5*Math.exp(-Math.pow(circ(pi-po,1)/.05,2))+.5*Math.exp(-Math.pow(circ(pi-po,4)/.07,2));
      t.grid=.25*(ao+ai)+.5*gv;keys=keys.concat('grid');
    }
    let sw=0,ss=0;for(const k of keys){sw+=WT[k];ss+=WT[k]*t[k]}
    return {s:ss/sw,t};
  };
  const why=t=>{
    const a=[];
    if(t.grid>=.8)a.push('on the beat');
    if(t.harm>=.8)a.push('same harmony');
    if(t.loud>=.8)a.push('even loudness');
    if(t.tone>=.8)a.push('similar tone');
    if(t.wave>=.5)a.push('waveforms line up');
    return a;
  };
  /* q: {out,inn,X,mv:'in'|'out'|'both',win,grid,oMin,oMax,iMin,iMax,ok(out,inn)} (times in seconds) */
  const run=q=>{
    const {X,mv,grid}=q,win=q.win||3;
    const span=(c,lo,hi,fixed)=>{
      if(fixed)return [c];
      const a=Math.max(lo,c-win),b=Math.min(hi,c+win);
      if(b<a)return [c];
      const arr=[];
      if(grid&&grid.bpm>0){const st=60/grid.bpm/2;for(let k=Math.ceil((a-grid.off)/st-1e-6);;k++){const t=grid.off+k*st;if(t>b+1e-6)break;arr.push(r3(t))}}
      else{const st=Math.max(.04,(b-a)/110);for(let t=a;t<=b+1e-9;t+=st)arr.push(r3(t))}
      return arr;
    };
    const O=span(q.out,q.oMin,q.oMax,mv==='in'),I=span(q.inn,q.iMin,q.iMax,mv==='out');
    const now=score(q.out,q.inn,X,grid),all=[];
    for(const a of O)for(const b of I){if(q.ok&&!q.ok(a,b))continue;const r=score(a,b,X,grid);all.push({out:a,inn:b,s:r.s,t:r.t})}
    all.sort((p,r)=>r.s-p.s);
    /* the best few are nudged by a few ms to where the waveforms agree best */
    const maxd=Math.round((grid&&grid.bpm>0?.008:.015)*sr),top=all.slice(0,12);
    for(const c of top){
      const mvIn=mv!=='out';let best=-2,bd=0;
      for(let d=-maxd;d<=maxd;d++){
        const o2=mvIn?c.out:c.out+d/sr,i2=mvIn?c.inn+d/sr:c.inn;
        const v=ncc((o2-X/2)*sr,(i2+X/2)*sr);if(v>best){best=v;bd=d}
      }
      if(bd){
        const o2=mvIn?c.out:r3(c.out+bd/sr),i2=mvIn?r3(c.inn+bd/sr):c.inn;
        if((q.ok?q.ok(o2,i2):true)&&o2>=q.oMin-1e-9&&o2<=q.oMax+1e-9&&i2>=q.iMin-1e-9&&i2<=q.iMax+1e-9){const r=score(o2,i2,X,grid);if(r.s>=c.s){c.out=o2;c.inn=i2;c.s=r.s;c.t=r.t}}
      }
    }
    top.sort((p,r)=>r.s-p.s);
    const pick=[];
    for(const c of top){if(pick.some(p=>Math.abs(p.out-c.out)<.12&&Math.abs(p.inn-c.inn)<.12))continue;pick.push(c);if(pick.length>=3)break}
    return {now:now.s,list:pick.map(c=>({out:c.out,inn:c.inn,s:c.s,why:why(c.t)}))};
  };
  return {run,score:(o,i,X,g)=>score(o,i,X,g).s};
}

const cfBox=k=>`<details class="cf" id="cf-${k}"><summary><span>${ic('search',18)}<b>Smooth the ${k==='j'?'cuts':'loop seam'}</b></span><em>Find a better cut point</em></summary><p class="trs">Looks through the waveform near your cut for the spot where the two sides blend best: matching the beat, harmony, loudness and waveform. It is a guide, so always listen before saving.</p><label>What may move</label><div class="bgst" data-cfm="${k}">${(k==='j'?[['in','Start of next part'],['out','End of previous part'],['both','Both']]:[['in','Loop start'],['out','Loop end'],['both','Both']]).map(x=>`<button type="button" class="chip" data-v="${x[0]}">${x[1]}</button>`).join('')}</div><div id="cf-${k}-l"></div></details>`;
function trimSheet(s){
  if(!s)return;
  if(!s.blob)return toast('Download this song from Drive first');
  const src=s.orig||s,T=s.orig?(s.edit||{}):s,D=src.dur||0;if(!(D>=2))return toast('This song is too short to trim');
  const o={a:Math.max(0,+(T.trim&&T.trim.a)||0),b:(T.trim&&T.trim.b!=null)?Math.min(D,+T.trim.b):D,xi:s.xi!=null?+s.xi:null,xo:s.xo!=null?+s.xo:null};
  if(o.b-o.a<1){o.a=0;o.b=D}
  const lp={on:false,a:0,b:0,n:2,x:.25,m:'only'};
  const jn={a:0,b:Math.min(D,8)};   /* the part being picked for Join parts: separate from the trim handles */
  const pl=(T.parts||[]).map(q=>({a:+q.a,b:+q.b}));
  if(T.loop){lp.a=+T.loop.a||0;lp.b=+T.loop.b||0;lp.n=Math.max(1,Math.min(8,Math.round(+T.loop.n)||2));lp.x=[.1,.25,.5,1].includes(+T.loop.x)?+T.loop.x:.25;lp.m=T.loop.m==='end'?'end':T.loop.m==='only'?'only':'in';lp.on=lp.b-lp.a>=1.5}
  const ref=s.refDur>0?+s.refDur:0;
  const ft=t=>{t=Math.max(0,t);const m=Math.floor(t/60),x=t-m*60;return m+':'+(x<10?'0':'')+x.toFixed(1)};
  const lch=(k,arr)=>arr.map(x=>`<button type="button" class="chip" data-lk="${k}" data-v="${x[1]}">${x[0]}</button>`).join('');
  /* a start / end box: typed time, nudges (the big step is one beat once the tempo is known) and a button that takes the playhead */
  const kh=id=>kbGet(id)?kbHtml(kbGet(id)):'';
  const hk=(ids,txt)=>ids.every(i=>kbGet(i))?`<span>${ids.map(i=>kbHtml(kbGet(i))).join('')} ${txt}</span>`:'';
  const tcol=(k,label)=>`<div class="tmc"><label for="tm-i-${k}">${label}</label><input type="text" inputmode="decimal" id="tm-i-${k}" aria-label="${label}, type m:ss.s" autocomplete="off"><div class="tmn"><button type="button" data-t="${k}" data-d="-B" data-bg="-"></button><button type="button" data-t="${k}" data-d="-.1">\u2212.1</button><button type="button" data-t="${k}" data-d=".1">+.1</button><button type="button" data-t="${k}" data-d="B" data-bg="+"></button></div><button type="button" class="pill" data-here="${k}">At playhead${kh(/b$/.test(k)?'ed_end':'ed_start')}</button></div>`;
  const wv=(k,aria)=>`<div class="trw"><canvas id="tw-${k}" aria-label="${aria}"></canvas><span class="trl" id="tl-${k}">Reading waveform\u2026</span></div><div class="trov" id="to-${k}"><i></i></div><input type="range" class="rng trsl" id="ts-${k}" min="0" max="1000" step="1" value="0" aria-label="Scroll the waveform"><div class="trz"><span class="trtm" id="tr-${k}"></span><div class="trzb"><button type="button" id="tzo-${k}" aria-label="Zoom out">\u2212</button><output id="tzl-${k}">1\u00d7</output><button type="button" id="tzi-${k}" aria-label="Zoom in">+</button></div></div>`;
  openOv(`<h3>Trim &amp; loop<small>${esc(s.name)}</small></h3>
  <div class="edmode">
    <div class="tmmd" id="tm-md" role="group" aria-label="Tool"><button type="button" class="chip" data-md="t"><i class="mdd"></i>Trim${kh('ed_mt')}</button><button type="button" class="chip" data-md="j"><i class="mdd"></i>Join parts<b class="cnt" id="tm-jc"></b>${kh('ed_mj')}</button><button type="button" class="chip" data-md="l"><i class="mdd"></i>Loop${kh('ed_ml')}</button></div>
    <p class="edhint" data-m="t">Drag the two handles to choose where the song starts and ends.</p>
    <p class="edhint" data-m="j">Mark a part with the orange handles and add it, then pick another. Parts play in list order, joined with a short crossfade. Saving builds a new audio file. Only this tool is applied.</p>
    <p class="edhint" data-m="l">Pick a section to keep on its own, repeat in place or add at the end. Saving builds a new audio file. Only this tool is applied.</p>
    ${s.orig?`<div class="edun"><span>Editing from the original file. Saving builds the edited audio again.</span><button type="button" class="pill acc" id="tm-un">Undo, back to original</button></div>`:''}
  </div>
  <div class="edstage">
    <div class="tmbar" id="tm-bar">
      <button type="button" class="trp sm" id="tm-pp" aria-label="Play">${ic('play',22)}</button>
      <div class="tmt"><b id="tm-t1">0:00.0</b><span id="tm-t2"></span></div>
      <div class="tmsp"></div>
      <button type="button" class="trk5" id="tm-bp" data-sg="-1">\u2039 beat</button><button type="button" class="trk5" id="tm-bn" data-sg="1">beat \u203a</button>
      <div class="tmsnw"><span id="tm-snl">Snap</span><div class="bgst tmsn" id="tm-sg" role="group" aria-label="Snap to"><button type="button" class="chip" data-sv="off">Off</button><button type="button" class="chip" data-sv="half">\u00bd</button><button type="button" class="chip" data-sv="beat">Beat</button><button type="button" class="chip" data-sv="bar">Bar</button></div></div>
    </div>
    <div class="edwv" data-m="t">${wv('t','Trim waveform. Click to move the playhead, drag the two handles to trim.')}</div>
    <div class="edwv" data-m="j">${wv('j','Join waveform. Click to move the playhead, drag the orange handles to pick a part.')}</div>
    <div class="edwv" data-m="l">${wv('l','Loop waveform. Click to move the playhead, drag the blue handles to choose the loop.')}</div>
  </div>
  <div class="edtool">
    <div class="trc tt" id="tm-ct"><div class="trh"><span>${ic('cut',18)}<b>Trim</b></span><output class="trsm" id="tm-ts"></output></div>
      <div class="tmcols">${tcol('a','Start')}${tcol('b','End')}</div>
      <div class="trx"><button type="button" class="pill tmp" id="tm-ps">Hear start</button><button type="button" class="pill tmp" id="tm-pe">Hear end</button>${ref?'<button type="button" class="pill" id="tm-m">Match old length</button>':''}</div>
      <div class="trs" id="tm-s"></div>
    </div>
    <div class="trc tj" id="tm-cj"><div class="trh"><span>${ic('plus',18)}<b>Join parts</b></span></div>
      <div class="tmbody">
        <div class="tmcols">${tcol('ja','Part start')}${tcol('jb','Part end')}</div>
        <div class="trx"><button type="button" class="pill acc" id="tm-pa">Add part${kh('ed_add')}</button><button type="button" class="pill tmp" id="tm-pjh">Hear part${kh('ed_hear')}</button></div>
        <div id="tm-pl"></div>
        <div id="tm-pb" style="display:none"><label>Blend at the join</label><div class="bgst" id="tm-px">${lch('x',[['Tight',.1],['Soft',.25],['Long',.5],['Wide',1]])}</div><div class="trs" id="tm-psum"></div>${cfBox('j')}</div>
      </div>
    </div>
    <div class="trc tl" id="tm-cl"><div class="trh"><span>${ic('repeat',18)}<b>Loop a section</b></span></div>
      <div class="tmbody" id="tm-lpb">
        <div class="tmcols">${tcol('la','From')}${tcol('lb','To')}</div>
        <div class="lpf">
          <label>Where it goes</label><div class="bgst" id="tm-lm"><button type="button" class="chip" data-lk="m" data-v="only">Only this part</button><button type="button" class="chip" data-lk="m" data-v="in">Repeat in place</button><button type="button" class="chip" data-lk="m" data-v="end">Add at the end</button></div>
          <label id="tm-lnl">Extra repeats</label><div class="bgst" id="tm-ln">${lch('n',[['1\u00d7',1],['2\u00d7',2],['3\u00d7',3],['4\u00d7',4],['6\u00d7',6],['8\u00d7',8]])}</div>
          <label>Blend at the join</label><div class="bgst" id="tm-lx">${lch('x',[['Tight',.1],['Soft',.25],['Long',.5],['Wide',1]])}</div>
        </div>
        <div class="trx"><button type="button" class="pill tmp" id="tm-lt">${ic('play',14)}Test loop${kh('ed_hear')}</button></div>
        <div class="trs" id="tm-ls"></div>
        ${cfBox('l')}
      </div>
    </div>
  </div>
  <div class="edside">
    <div class="trc" id="tm-tc"><div class="trh"><span class="tcl"><b>Tempo &amp; beat grid</b></span><output class="trsm" id="tm-bs"></output></div>
      <div class="tmb"><input type="text" inputmode="decimal" id="tm-bpm" aria-label="Beats per minute" autocomplete="off"><em>BPM</em><button type="button" class="pill" id="tm-h">\u00f72</button><button type="button" class="pill" id="tm-d">\u00d72</button><button type="button" class="pill" id="tm-tap">Tap</button><button type="button" class="pill b1" id="tm-b1">Beat 1 at playhead</button></div>
      <div class="trs" id="tm-bt"></div>
    </div>
    <div class="trc tp" id="tm-cp"><div class="trh"><span>${ic('play',18)}<b>Preview result</b></span><output class="trsm" id="tm-pst"></output></div>
      <p class="trs" id="tm-pn">Hear the whole song the way Save will make it, before anything is changed.</p>
      <div class="tmpl"><button type="button" class="trp sm" id="tm-rp" aria-label="Play preview">${ic('play',22)}</button>
        <div class="tmpr"><input type="range" class="rng" id="tm-rs" min="0" max="1000" step="1" value="0" aria-label="Preview position"><div class="tmpk" id="tm-rk"></div><div class="tmpt"><span id="tm-rt1">0:00.0</span><span id="tm-rt2">0:00.0</span></div></div></div>
      <div class="trx"><button type="button" class="pill" id="tm-re">Hear the ending</button><span class="trxi" id="tm-rj"></span></div>
    </div>
  </div>
  <div class="bt"><button class="pill" id="tm-r">Reset</button><div class="edkh">${hk(['ed_play'],'play')}${hk(['ed_start','ed_end'],'start / end')}${hk(['ed_back','ed_fwd'],'beat')}<span class="edk0">Ctrl + scroll zooms. Change keys in Settings</span></div><button class="pill" id="tm-x">Cancel</button><button class="pill acc" id="tm-ok">Save${kh('ed_save')}</button></div>`);
  let wf=null,head=o.a,resume=false,pLeft=lp.n,pTail=0,raf=0,pvU=null,pvStop=Infinity;
  let mode=pl.length?'j':lp.on?'l':'t',stash=null,jOpen=mode==='j';
  if(mode!=='t'){stash={a:o.a,b:o.b};o.a=0;o.b=D;head=0;if(mode==='l')lp.on=lp.b-lp.a>=1.5}   /* the trim is off while another tool is in use */
  const r2=v=>Math.round(v*1000)/1000;
  /* ---- tempo grid: bpm + the time of one beat line; snapping and the lines on every waveform use it ---- */
  const bKey=s.id+':'+src.blob.size,G={bpm:0,off:0,snap:'beat',on:true,state:'wait',conf:0};
  {const m=bpmLoad(bKey);if(m&&m.b>0){G.bpm=m.b;G.off=m.o||0;G.state='man'}}
  const beatSec=()=>G.bpm>0?60/G.bpm:0;
  const MUL={half:.5,beat:1,bar:4};
  const stepSec=()=>beatSec()*MUL[G.snap];
  const snapOn=()=>G.on&&G.bpm>0;
  const clampT=v=>Math.max(0,Math.min(D,v));
  const snapT=t=>{if(!snapOn())return t;const st=stepSec();return clampT(G.off+Math.round((t-G.off)/st)*st)};
  const stepGrid=(t,dir,st)=>{const k=(t-G.off)/st,nk=dir>0?Math.floor(k+1e-4)+1:Math.ceil(k-1e-4)-1;return clampT(G.off+nk*st)};
  const keepBpm=()=>bpmKeep(bKey,{b:G.bpm,o:G.off});
  const curT=()=>pv.paused?head:pv.currentTime;
  const cleanHead=()=>snapOn()?snapT(curT()):curT();
  const clampLoop=()=>{
    if(!lp.on)return;
    if(o.b-o.a<2.2){lp.on=false;return}
    lp.a=Math.max(o.a,lp.a);lp.b=Math.min(o.b-.2,lp.b);
    if(lp.b-lp.a<1.5){if(lp.a+1.5<=o.b-.2)lp.b=lp.a+1.5;else{lp.b=o.b-.2;lp.a=lp.b-1.5}}
    lp.a=r2(lp.a);lp.b=r2(lp.b);
  };
  clampLoop();
  /* ---- three waveforms, each with its own zoom and handles; the playhead is shared ---- */
  const FLAG={t:null,j:'255,170,60',l:'90,170,255'};
  const mkView=key=>{
    const cv=$('#tw-'+key),V={key,cv,ctx:cv.getContext('2d'),z:1,vs:0,drag:null,od:false,ac:null,tx:null};
    V.span=()=>D/V.z;
    V.clamp=()=>{V.vs=Math.max(0,Math.min(V.vs,D-V.span()))};
    V.px=t=>(t-V.vs)/V.span()*cv.clientWidth;
    V.tAt=x=>V.vs+Math.max(0,Math.min(1,x/(cv.clientWidth||1)))*V.span();
    V.fit=(a,b)=>{V.z=Math.max(1,Math.min(32,D/Math.max(1,(b-a)*1.5)));V.vs=(a+b)/2-V.span()/2;V.clamp()};
    return V;
  };
  const VS={t:mkView('t'),j:mkView('j'),l:mkView('l')},VL=[VS.t,VS.j,VS.l];
  if(lp.on)VS.l.fit(lp.a,lp.b);
  const handlesOf=V=>V.key==='t'?[['a',o.a],['b',o.b]]:V.key==='j'?[['ja',jn.a],['jb',jn.b]]:lp.on?[['la',lp.a],['lb',lp.b]]:[];
  const RH=26;   /* the ruler on top of every waveform */
  const rrect=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const inkOn=col=>{const m=String(col).match(/[\d.]+/g)||[0,0,0];return (.299*m[0]+.587*m[1]+.114*m[2])>150?'#17120a':'#fff'};
  /* a small label pill: side 1 sits right of x, -1 left of x, 0 centred */
  const flagAt=(c,txt,x,y,col,side,W)=>{
    c.font='700 11.5px system-ui,-apple-system,"Segoe UI",sans-serif';const tw=Math.ceil(c.measureText(txt).width)+14;
    let px=side>0?x+7:side<0?x-7-tw:x-tw/2;px=Math.max(3,Math.min(W-tw-3,px));
    c.fillStyle=col;rrect(c,px,y,tw,20,7);c.fill();c.fillStyle=inkOn(col);c.textBaseline='middle';c.fillText(txt,px+7,y+10.5);c.textBaseline='alphabetic';return tw;
  };
  const gripAt=(c,x,y,col)=>{c.fillStyle=col;rrect(c,x-7,y-19,14,38,6);c.fill();c.fillStyle=inkOn(col);c.globalAlpha=.85;c.fillRect(x-3,y-7,1.6,14);c.fillRect(x+1.4,y-7,1.6,14);c.globalAlpha=1};
  const drawV=V=>{
    const cv=V.cv,ctx=V.ctx,r=window.devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w)return;
    if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
    if(!V.ac){V.ac=getComputedStyle(cv).color;V.tx=getComputedStyle(document.documentElement).getPropertyValue('--text').trim()||'#fff'}
    ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,h);
    const k=V.key,ac=V.ac,sp=V.span(),N=wf?wf.p.length:0,mu='rgba(128,128,128,.4)',H2=h-RH,cy=RH+H2/2;
    const ra=k==='t'?o.a:k==='j'?jn.a:lp.a,rb=k==='t'?o.b:k==='j'?jn.b:lp.b,showR=k!=='l'||lp.on;
    const xa=V.px(ra),xb=V.px(rb),col=k==='t'?ac:k==='j'?'rgb(255,170,60)':'rgb(90,170,255)';
    const bs=beatSec();
    for(let x=0;x<w;x+=3){
      let v;
      if(wf){let i0=Math.max(0,Math.floor((V.vs+x/w*sp)/D*N)),i1=Math.min(N-1,Math.max(i0,Math.ceil((V.vs+(x+3)/w*sp)/D*N)-1));v=0;for(let i=i0;i<=i1;i++)if(wf.p[i]>v)v=wf.p[i]}
      else v=.14+.08*Math.sin((V.vs+x/w*sp)/D*120);
      const bh=Math.max(2,v*(H2-26));
      ctx.fillStyle=(showR&&x+2>=xa&&x<=xb)?(k==='t'?ac:col):mu;ctx.fillRect(x,cy-bh/2,2,bh);
    }
    if(k==='l'){   /* a loop lives inside the trim: show what is trimmed away as dimmed */
      ctx.fillStyle='rgba(0,0,0,.38)';const ta=V.px(o.a),tb=V.px(o.b);
      if(ta>0)ctx.fillRect(0,RH,Math.min(w,ta),H2);if(tb<w)ctx.fillRect(Math.max(0,tb),RH,w-Math.max(0,tb),H2);
      if(lp.on&&lp.m==='only'){const la=V.px(lp.a),lb=V.px(lp.b);if(la>0)ctx.fillRect(0,RH,Math.min(w,la),H2);if(lb<w)ctx.fillRect(Math.max(0,lb),RH,w-Math.max(0,lb),H2)}   /* only the picked part is kept */
    }
    /* beat lines: faint on the beat, stronger where a bar starts */
    if(bs>0){
      const ppb=bs/sp*w;
      if(ppb*4>=6){
        const k0=Math.ceil((V.vs-G.off)/bs),k1=Math.floor((V.vs+sp-G.off)/bs);
        ctx.fillStyle=V.tx;
        for(let q=k0;q<=k1;q++){
          const bar=((q%4)+4)%4===0;if(ppb<6&&!bar)continue;
          const x=Math.round(V.px(G.off+q*bs));
          ctx.globalAlpha=bar?.42:.16;ctx.fillRect(x,RH,bar?2:1,H2);
          if(G.snap==='half'&&ppb>=26){ctx.globalAlpha=.1;ctx.fillRect(Math.round(V.px(G.off+(q+.5)*bs)),cy-H2*.2,1,H2*.4)}
        }
        ctx.globalAlpha=1;
      }
    }
    /* the region: tinted, with its two edges */
    if(showR&&k!=='t'&&!(k==='l'&&!lp.on)){ctx.fillStyle=col;ctx.globalAlpha=k==='j'?.12:.14;ctx.fillRect(xa,RH,xb-xa,H2);ctx.globalAlpha=1}
    if(k==='j')pl.forEach((q,i)=>{const a=V.px(q.a),b=V.px(q.b);ctx.fillStyle='rgba(255,170,60,.2)';ctx.fillRect(a,RH,b-a,H2);ctx.fillStyle='rgba(255,170,60,.9)';ctx.fillRect(a,RH,2,H2);ctx.fillRect(b-2,RH,2,H2);ctx.font='700 12px system-ui,sans-serif';ctx.fillStyle=V.tx;ctx.fillText(String(i+1),a+7,h-9)});
    /* ruler: bar numbers when the tempo is known, otherwise times */
    ctx.fillStyle='rgba(128,128,128,.12)';ctx.fillRect(0,0,w,RH);ctx.fillStyle='rgba(128,128,128,.28)';ctx.fillRect(0,RH-1,w,1);
    ctx.fillStyle=V.tx;ctx.font='600 10.5px system-ui,-apple-system,"Segoe UI",sans-serif';ctx.textBaseline='middle';
    if(bs>0){
      const barPx=4*bs/sp*w,ev=[1,2,4,8,16,32,64].find(n=>barPx*n>=44)||128,b0=Math.max(0,Math.ceil((V.vs-G.off)/(4*bs))),b1=Math.floor((V.vs+sp-G.off)/(4*bs));
      for(let q=b0;q<=b1;q++){const x=Math.round(V.px(G.off+q*4*bs));ctx.globalAlpha=.55;ctx.fillRect(x,q%ev?RH-5:RH-11,1,q%ev?5:11);if(!(q%ev)){ctx.globalAlpha=.8;ctx.fillText(String(q+1),x+4,RH/2-1)}}
      if(bs/sp*w>=9){ctx.globalAlpha=.3;const k0=Math.ceil((V.vs-G.off)/bs),k1=Math.floor((V.vs+sp-G.off)/bs);for(let q=k0;q<=k1;q++)if(q%4)ctx.fillRect(Math.round(V.px(G.off+q*bs)),RH-4,1,4)}
    }else{
      const want=sp/(w/110),st=[.1,.2,.5,1,2,5,10,15,30,60,120,300,600].find(x=>x>=want)||900;
      for(let i=Math.ceil(V.vs/st);i*st<=V.vs+sp+1e-6;i++){const t=i*st,x=Math.round(V.px(t)),m=Math.floor(t/60),sc=t-m*60;ctx.globalAlpha=.55;ctx.fillRect(x,RH-9,1,9);ctx.globalAlpha=.8;ctx.fillText(m+':'+(sc<10?'0':'')+(st<1?sc.toFixed(1):Math.round(sc)),x+4,RH/2-1)}
    }
    ctx.globalAlpha=1;ctx.textBaseline='alphabetic';
    /* handles: a line, a grip and a flag with the time */
    if(showR){
      ctx.fillStyle=col;ctx.fillRect(xa-1,RH,2,H2);ctx.fillRect(xb-1,RH,2,H2);
      gripAt(ctx,Math.max(8,Math.min(w-8,xa)),cy,col);gripAt(ctx,Math.max(8,Math.min(w-8,xb)),cy,col);
      const fy=RH+7,wa=flagAt(ctx,ft(ra),xa,fy,col,1,w),wb=flagAt(ctx,ft(rb),xb,fy,col,-1,w);
      const c0=Math.max(xa,0),c1=Math.min(xb,w);
      if(c1-c0>wa+wb+120)flagAt(ctx,fmt(rb-ra),(c0+c1)/2,fy,'rgba(30,30,30,.72)',0,w);
    }
    if(V.hv!=null&&!V.drag){   /* a thin cursor with the time under the pointer */
      const t=V.tAt(V.hv),ts=snapOn()?snapT(t):t,x=Math.round(V.px(ts));
      ctx.fillStyle=V.tx;ctx.globalAlpha=.4;ctx.fillRect(x,RH,1,H2);ctx.globalAlpha=1;
      flagAt(ctx,ft(ts),x,h-27,'rgba(30,30,30,.82)',x>w-80?-1:1,w);
    }
    if(head>=V.vs&&head<=V.vs+sp){
      const x=Math.round(V.px(head));   /* always white with a dark edge, so it reads on any waveform and theme */
      ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(x-2.5,0,5,h);ctx.fillStyle='#fff';ctx.fillRect(x-1,0,2,h);
      ctx.lineJoin='round';ctx.lineWidth=1.5;ctx.strokeStyle='rgba(0,0,0,.65)';ctx.fillStyle='#fff';
      for(const [y,d] of [[0,1],[h,-1]]){ctx.beginPath();ctx.moveTo(x-8,y);ctx.lineTo(x+8,y);ctx.lineTo(x,y+d*12);ctx.closePath();ctx.fill();ctx.stroke()}
    }
  };
  const light=()=>{
    $('#tm-t1').textContent=ft(head);$('#tm-t2').textContent=' / '+ft(D);
    VL.forEach(V=>{
      const t=$('#to-'+V.key+' i');if(t){t.style.left=(V.vs/D*100)+'%';t.style.width=(100/V.z)+'%'}
      const sl=$('#ts-'+V.key);if(sl&&!V.sd){const rg=D-V.span();sl.value=rg>0?Math.round(V.vs/rg*1000):0;sl.style.setProperty('--p',(sl.value/10)+'%')}
      const e=$('#tr-'+V.key);if(e)e.textContent=V.z>1?ft(V.vs)+' \u2013 '+ft(V.vs+V.span()):'Whole song';
      drawV(V);
    });
  };
  const plPaint=()=>{
    const el=$('#tm-pl');if(!el)return;
    el.innerHTML=pl.map((q,i)=>`<div class="trn"><span class="trk">${i+1}</span><div class="trb"><output style="flex:1;min-width:0">${ft(q.a)} \u2013 ${ft(q.b)} (${fmt(q.b-q.a)})</output><button type="button" data-pp="hear" data-i="${i}" aria-label="Hear part ${i+1}">\u25b6</button><button type="button" data-pp="up" data-i="${i}" aria-label="Move up">\u2191</button><button type="button" data-pp="dn" data-i="${i}" aria-label="Move down">\u2193</button><button type="button" data-pp="ed" data-i="${i}" aria-label="Edit part">\u270e</button><button type="button" data-pp="rm" data-i="${i}" aria-label="Remove part">\u2715</button></div></div>`).join('');
    $('#tm-pb').style.display=pl.length?'':'none';
    document.querySelectorAll('#tm-px .chip').forEach(c=>c.classList.toggle('on',String(lp.x)===c.dataset.v));
    const tot=pl.reduce((n,q)=>n+q.b-q.a,0);
    $('#tm-psum').textContent=pl.length>1?`${pl.length} parts, about ${fmt(tot)} in total. Use the arrows to reorder, \u270e to load a part back into the handles, \u2715 to remove it.`:'Add one more part to join them. A single part is the same as a trim.';
  };
  const SNL={half:'\u00bd beat',beat:'beat',bar:'bar'};
  const paint=()=>{
    const bs=beatSec(),lab=bs?(G.on?SNL[G.snap]:'beat'):'1 s';
    document.querySelectorAll('#ov [data-bg]').forEach(e=>{e.textContent=(e.dataset.bg==='-'?'\u2212':'+')+lab});
    [['a',o.a],['b',o.b],['la',lp.a],['lb',lp.b],['ja',jn.a],['jb',jn.b]].forEach(([k,v])=>{const e=$('#tm-i-'+k);if(e&&document.activeElement!==e)e.value=ft(v)});
    const len=o.b-o.a,cut=o.a>=.05||o.b<D-.05;
    $('#tm-ts').textContent=cut?fmt(len)+' of '+fmt(D):'Whole song';
    let t=`Plays ${fmt(len)}${cut?' of '+fmt(D):''}`;
    if(ref){const d=len-ref;t+=Math.abs(d)<.5?'. Matches the song you replaced.':`. The song you replaced was ${fmt(ref)}, so this is ${fmt(Math.abs(d))} ${d>0?'longer':'shorter'}.`}
    $('#tm-s').textContent=t;
    $('#tm-ct').classList.toggle('off',mode!=='t');$('#tm-cj').classList.toggle('off',mode!=='j');$('#tm-cl').classList.toggle('off',mode!=='l');
    document.querySelectorAll('#tm-md .chip').forEach(c=>c.classList.toggle('on',c.dataset.md===mode));
    /* join */
    $('#ov .sheet').dataset.md=mode;$('#tm-jc').textContent=pl.length||'';
    /* loop */
    $('#tm-lpb').style.display=lp.on?'':'none';
    if(lp.on){
      document.querySelectorAll('#tm-lm .chip,#tm-ln .chip,#tm-lx .chip').forEach(c=>c.classList.toggle('on',String(lp[c.dataset.lk])===c.dataset.v));
      $('#tm-lnl').textContent=lp.m==='end'?'Times added at the end':lp.m==='only'?'Extra repeats of the part':'Extra repeats';
      const L=lp.b-lp.a;
      $('#tm-ls').textContent=lp.m==='only'?`Keeps only ${ft(lp.a)} to ${ft(lp.b)} (${fmt(L)}) and trims the rest of the song. The part plays ${lp.n+1} ${lp.n+1===1?'time':'times'}, about ${fmt(L*(lp.n+1))} in total.`:lp.m==='end'?`Plays the song, then adds ${ft(lp.a)} to ${ft(lp.b)} (${fmt(L)}) at the end${lp.n>1?', '+lp.n+' times':''}. That adds ${fmt(L*lp.n)} to the song.`:`Plays ${ft(lp.a)} to ${ft(lp.b)} (${fmt(L)}) ${lp.n} extra ${lp.n===1?'time':'times'}, then carries on. That adds ${fmt(L*lp.n)} to the song.`;
    }
    plPaint();cfPaint('j');cfPaint('l');
    /* tempo card and transport */
    const bi=$('#tm-bpm');if(bi&&document.activeElement!==bi)bi.value=G.bpm?String(+G.bpm.toFixed(2)):'';
    document.querySelectorAll('#tm-sg .chip').forEach(c=>{const v=c.dataset.sv;c.classList.toggle('on',v==='off'?!G.on:(G.on&&G.snap===v));c.classList.toggle('dis',!bs)});
    $('#tm-snl').textContent=bs?'Snap':'No grid';
    $('#tm-bp').textContent=bs?'\u2039 beat':'\u22123 s';$('#tm-bn').textContent=bs?'beat \u203a':'+3 s';
    $('#tm-bs').textContent=G.state==='wait'?'Listening\u2026':G.state==='none'&&!bs?'Not found':G.state==='man'?'Set by you':G.conf<1.8?'Unsure':'Detected';
    $('#tm-bt').textContent=G.state==='wait'?'Listening for the beat. You can keep editing meanwhile.':
      !bs?'No steady beat found. Type a BPM or tap the tempo, then move the playhead to a beat and press Beat 1 at playhead.':
      (G.state==='man'?'Faint lines are beats and bold lines start a bar.':G.conf<1.8?'The beat was hard to hear, so check the lines by ear. Try \u00f72 or \u00d72, or press Beat 1 at playhead on a beat.':'Faint lines are beats and bold lines start a bar. If they sit on the wrong beat, try \u00f72 or \u00d72, or press Beat 1 at playhead on a beat.');
    $('#tm-b1').disabled=!bs;
    rpSync();
    ['h','d'].forEach(i=>{$('#tm-'+i).disabled=!bs});
    const sz=VL.map(V=>{const z=Math.round(V.z*10)/10;$('#tzl-'+V.key).textContent=z+'\u00d7';$('#to-'+V.key).style.display=V.z>1?'':'none';$('#ts-'+V.key).style.display=V.z>1?'block':'none'});
    light();
  };
  const set=(k,v)=>{
    v=r2(v);
    if(k==='ja'){jn.a=Math.max(0,Math.min(v,jn.b-1));return paint()}
    if(k==='jb'){jn.b=Math.min(D,Math.max(v,jn.a+1));return paint()}
    if(k==='a')o.a=Math.max(0,Math.min(v,o.b-1));
    else if(k==='b')o.b=Math.min(D,Math.max(v,o.a+1));
    else if(!lp.on)return;
    else if(k==='la'){lp.a=v;if(lp.b-lp.a<1.5)lp.b=lp.a+1.5}
    else if(k==='lb'){lp.b=v;if(lp.b-lp.a<1.5)lp.a=lp.b-1.5}
    clampLoop();paint();
  };
  const val=k=>({a:o.a,b:o.b,la:lp.a,lb:lp.b,ja:jn.a,jb:jn.b})[k];
  /* hear it through a separate player, so the main one is left alone */
  const pv=new Audio();pv.preload='auto';
  const setPlaying=b=>{const p=$('#tm-pp');if(!p)return;p.classList.toggle('on',b);p.innerHTML=ic(b?'pause':'play',22);p.setAttribute('aria-label',b?'Pause':'Play')};
  const stopPv=()=>{
    pv.pause();lpStop();pv.volume=uvol;setPlaying(false);cancelAnimationFrame(raf);
    document.querySelectorAll('#ov .tmp').forEach(b=>b.classList.remove('acc'));
    if(!pv.paused||pv.currentTime)head=Math.min(D,pv.currentTime||head);
    if($('#tm-c')||$('#tw-t'))light();
  };
  const frame=()=>{
    if(pv.paused)return;
    head=pv.currentTime;
    if(!LP.busy&&head>=pvStop-.03){stopPv();return}
    VL.forEach(V=>{if(V.z>1&&(head>V.vs+V.span()*.92||head<V.vs)){V.vs=head-V.span()*.1;V.clamp()}});
    light();raf=requestAnimationFrame(frame);
  };
  const playPv=(from,to,btn)=>{
    if(!pvU){pvU=URL.createObjectURL(src.blob);pv.src=pvU}
    if(!au.paused){au.pause();resume=true}
    document.querySelectorAll('#ov .tmp').forEach(b=>b.classList.remove('acc'));
    rpStop();lpStop();cfStop();pvStop=to==null?Infinity:to;head=from;pLeft=lp.n;pTail=0;
    try{pv.currentTime=from}catch(_){}
    pv.volume=uvol;
    pv.play().then(()=>{setPlaying(true);if(btn)btn.classList.add('acc');cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}).catch(()=>toast('Could not play this file'));
  };
  pv.onended=stopPv;
  /* ---- preview of the result: built with the same code Save uses, then played in its own player. Nothing is stored. ---- */
  const rp=new Audio();rp.preload='auto';
  const rpS={key:'',u:null,off:0,dur:0,seams:[],kind:'',busy:false,on:false,sd:false,raf:0};
  const rpPlan=()=>{
    const t=mode==='t';let a=t?o.a:0,b=t?o.b:D,P=mode==='j'?pl.map(q=>({a:q.a,b:q.b})):[];
    if(P.length===1){a=P[0].a;b=P[0].b;P=[]}
    const join=P.length>=2,loop=!join&&mode==='l'&&lp.on&&lp.b-lp.a>=1.5;
    return {join,loop,a,b,P};
  };
  const rpKey=()=>{const p=rpPlan();return JSON.stringify([p.join?p.P.map(q=>[q.a,q.b]):0,p.loop?[lp.a,lp.b,lp.n,lp.m]:0,(p.join||p.loop)?lp.x:0,p.a,p.b])};
  const rpIc=b=>{const e=$('#tm-rp');if(!e)return;e.classList.toggle('on',b);e.innerHTML=ic(b?'pause':'play',22);e.setAttribute('aria-label',b?'Pause preview':'Play preview')};
  const rpStop=()=>{cancelAnimationFrame(rpS.raf);if(!rpS.on&&rp.paused)return;rp.pause();rpS.on=false;rpIc(false)};
  const rpT=()=>Math.max(0,Math.min(rpS.dur,rp.currentTime-rpS.off));
  const rpDraw=()=>{
    const e=$('#tm-rs');if(!e)return;const t=rpT();
    if(!rpS.sd)e.value=rpS.dur?Math.round(t/rpS.dur*1000):0;
    e.style.setProperty('--p',(e.value/10)+'%');
    $('#tm-rt1').textContent=ft(t);$('#tm-rt2').textContent=rpS.u?ft(rpS.dur):'0:00.0';
  };
  const rpFrame=()=>{
    if(rp.paused)return;
    if(rpT()>=rpS.dur-.03){rpStop();rpDraw();return}
    rpDraw();rpS.raf=requestAnimationFrame(rpFrame);
  };
  const rpFresh=()=>!!rpS.u&&rpS.key===rpKey();
  const rpSync=()=>{
    const st=$('#tm-pst');if(!st)return;
    const p=rpPlan(),fresh=rpFresh(),cut=p.a>=.05||p.b<D-.05;
    const what=p.join?'Joined parts':p.loop?(lp.m==='end'?'Part added at the end':lp.m==='only'?'Selected part only':'Looped section'):cut?'Trimmed song':'Whole song, no changes';
    st.textContent=rpS.busy?'Building\u2026':fresh?what+' \u00b7 '+fmt(rpS.dur):what;
    $('#tm-pn').textContent=rpS.busy?'Building the preview from your edits\u2026':!rpS.u||fresh?'Hear the whole song the way Save will make it, before anything is changed.':'You changed something since this preview was built. Press play to hear the new version.';
    $('#tm-rk').innerHTML=fresh?rpS.seams.map(t=>'<i style="left:'+(t/rpS.dur*100)+'%"></i>').join(''):'';
    $('#tm-rj').innerHTML=fresh?rpS.seams.map((t,i)=>'<button type="button" class="chip" data-sm="'+i+'">'+(rpS.kind==='j'?'Join ':'Loop ')+(i+1)+' \u00b7 '+ft(t)+'</button>').join(''):'';
    const b=$('#tm-rp');if(b)b.disabled=rpS.busy;
  };
  const rpBuild=async()=>{
    if(rpFresh())return true;
    const p=rpPlan(),key=rpKey();rpStop();rpS.busy=true;rpSync();
    try{
      let blob=src.blob,dur=p.b-p.a,off=p.a,seams=[];
      if(p.join||p.loop){const r=await bakeLoop(src.blob,{a:p.a,b:p.b},{a:lp.a,b:lp.b,n:lp.n,x:lp.x,m:lp.m},p.join?p.P:null);blob=r.blob;dur=r.dur;off=0;seams=r.seams||[]}
      if(!$('#tm-rp'))return false;   /* the sheet was closed while building */
      if(rpS.u)URL.revokeObjectURL(rpS.u);
      rpS.u=URL.createObjectURL(blob);rp.src=rpS.u;
      Object.assign(rpS,{key,off,dur,seams,kind:p.join?'j':'l'});
      return true;
    }catch(e){console.warn('preview failed',e);toast('Could not build the preview. This song may be too long.');return false}
    finally{rpS.busy=false;if($('#tm-rp')){rpSync();rpDraw()}}
  };
  const rpPlay=async from=>{
    if(rpS.busy)return;
    if(!(await rpBuild()))return;
    if(!pv.paused)stopPv();cfStop();
    if(!au.paused){au.pause();resume=true}
    const t=from!=null?from:(rpT()>=rpS.dur-.1?0:rpT());
    if(rp.readyState<1)await new Promise(r=>{rp.addEventListener('loadedmetadata',r,{once:true});setTimeout(r,1500)});
    try{rp.currentTime=rpS.off+Math.max(0,Math.min(rpS.dur-.05,t))}catch(_){}
    rp.volume=uvol;
    rp.play().then(()=>{rpS.on=true;rpIc(true);cancelAnimationFrame(rpS.raf);rpS.raf=requestAnimationFrame(rpFrame)}).catch(()=>toast('Could not play the preview'));
  };
  rp.onended=()=>{rpStop();rpDraw()};
  $('#tm-rp').onclick=()=>{if(rpS.on)rpStop();else rpPlay()};
  $('#tm-re').onclick=async()=>{if(rpS.busy)return;if(!(await rpBuild()))return;rpPlay(Math.max(0,rpS.dur-10))};
  $('#tm-rj').onclick=e=>{const b=e.target.closest('[data-sm]');if(b)rpPlay(Math.max(0,rpS.seams[+b.dataset.sm]-2.5))};
  {const e=$('#tm-rs');
   e.oninput=()=>{if(!rpS.u){e.value=0;return}rpS.sd=true;try{rp.currentTime=rpS.off+e.value/1000*rpS.dur}catch(_){}rpDraw()};
   e.onchange=e.onpointerup=e.onblur=()=>{rpS.sd=false}}
  const seekTo=t=>{
    head=Math.max(0,Math.min(D,t));pLeft=lp.n;pTail=0;
    if(LP.busy)lpStop();
    if(pvU){try{pv.currentTime=head}catch(_){}}
    light();
  };
  /* tap a waveform to move the playhead; drag a handle to move it. With Snap on, both land on the beat lines. */
  const hitV=(V,e)=>{
    const x=e.clientX-V.cv.getBoundingClientRect().left;
    let best=null,bd=28;
    for(const [k,t] of handlesOf(V)){const d=Math.abs(x-V.px(t));if(d<bd){bd=d;best=k}}
    return best;
  };
  const mvV=(V,e)=>{
    if(!V.drag)return;
    const rc=V.cv.getBoundingClientRect(),t=V.tAt(e.clientX-rc.left),q=V.span()/(rc.width||1)<.05?100:10,v=snapOn()?snapT(t):Math.round(t*q)/q;
    if(V.drag==='seek')seekTo(v);else set(V.drag,v);
  };
  const setZ=(V,n)=>{
    const c=(head>=V.vs&&head<=V.vs+V.span())?head:V.vs+V.span()/2;
    V.z=Math.max(1,Math.min(32,n));V.vs=c-V.span()/2;V.clamp();paint();
  };
  VL.forEach(V=>{
    V.cv.onpointerdown=e=>{V.hv=null;V.drag=hitV(V,e)||'seek';V.cv.style.cursor=V.drag==='seek'?'crosshair':'ew-resize';try{V.cv.setPointerCapture(e.pointerId)}catch(_){}mvV(V,e)};
    V.cv.onpointermove=e=>{mvV(V,e);if(V.drag)return;V.hv=e.clientX-V.cv.getBoundingClientRect().left;V.cv.style.cursor=hitV(V,e)?'ew-resize':'crosshair';drawV(V)};
    V.cv.onpointerup=V.cv.onpointercancel=()=>{V.drag=null};V.cv.onpointerleave=()=>{if(V.hv!=null){V.hv=null;drawV(V)}};
    V.cv.addEventListener('wheel',e=>{   /* desktop: ctrl + wheel zooms, a plain wheel scrolls along the song while zoomed in */
      if(e.ctrlKey||e.metaKey){e.preventDefault();const rc=V.cv.getBoundingClientRect(),t=V.tAt(e.clientX-rc.left);V.z=Math.max(1,Math.min(32,V.z*(e.deltaY<0?1.25:.8)));V.vs=t-(e.clientX-rc.left)/(rc.width||1)*V.span();V.clamp();paint()}
      else if(V.z>1){e.preventDefault();V.vs+=(e.deltaX||e.deltaY)/(V.cv.clientWidth||1)*V.span();V.clamp();light()}
    },{passive:false});
    $('#tzi-'+V.key).onclick=()=>setZ(V,V.z*2);$('#tzo-'+V.key).onclick=()=>setZ(V,V.z/2);
    const ov=$('#to-'+V.key),ovMv=e=>{if(!V.od)return;const rc=ov.getBoundingClientRect();V.vs=(e.clientX-rc.left)/rc.width*D-V.span()/2;V.clamp();light()};
    const ss=$('#ts-'+V.key);
    ss.oninput=()=>{V.sd=true;const rg=D-V.span();V.vs=rg>0?ss.value/1000*rg:0;V.clamp();light()};
    ss.onchange=ss.onpointerup=ss.onblur=()=>{V.sd=false};
    ov.onpointerdown=e=>{V.od=true;try{ov.setPointerCapture(e.pointerId)}catch(_){}ovMv(e)};
    ov.onpointermove=ovMv;ov.onpointerup=ov.onpointercancel=()=>{V.od=false};
  });
  const ppAct=(k,i)=>{
    const q=pl[i];if(!q)return;
    if(k==='rm')pl.splice(i,1);
    else if(k==='up'&&i>0)[pl[i-1],pl[i]]=[pl[i],pl[i-1]];
    else if(k==='dn'&&i<pl.length-1)[pl[i+1],pl[i]]=[pl[i],pl[i+1]];
    else if(k==='ed'){jn.a=q.a;jn.b=q.b;pl.splice(i,1);VS.j.fit(q.a,q.b)}
    else if(k==='hear'){stopPv();playPv(q.a,q.b,null);return}
    paint();
  };
  const pT=v=>{v=String(v).trim().replace(',','.');const m=v.split(':');if(m.length>3||m.some(x=>x===''||isNaN(+x)))return NaN;return m.reduce((n,x)=>n*60+(+x),0)};
  /* every time box can be typed into: 1:23.4 or 83.4, then Enter */
  ['a','b','la','lb','ja','jb'].forEach(k=>{const e=$('#tm-i-'+k);
    e.onchange=()=>{const v=pT(e.value);if(isFinite(v))set(k,Math.min(D,Math.max(0,v)));e.blur();paint()};
    e.onkeydown=ev=>{if(ev.key==='Enter')e.blur()};e.onfocus=()=>e.select()});
  /* tempo controls */
  const setBpm=(b,off)=>{G.bpm=Math.max(30,Math.min(300,r2(b)));if(off!=null)G.off=off;G.state='man';keepBpm();paint()};
  {const bi=$('#tm-bpm');
   bi.onchange=()=>{const v=parseFloat(String(bi.value).replace(',','.'));if(v>=30&&v<=300)setBpm(v);else paint();bi.blur()};
   bi.onkeydown=ev=>{if(ev.key==='Enter')bi.blur()};bi.onfocus=()=>bi.select()}
  $('#tm-h').onclick=()=>{if(G.bpm)setBpm(G.bpm/2)};
  $('#tm-d').onclick=()=>{if(G.bpm)setBpm(G.bpm*2)};
  $('#tm-b1').onclick=()=>{const b=beatSec();if(!b)return;const t=curT();G.off=((t%b)+b)%b;G.state='man';keepBpm();paint()};
  let taps=[];
  $('#tm-tap').onclick=()=>{
    const n=performance.now();if(taps.length&&n-taps[taps.length-1]>2500)taps=[];
    taps.push(n);if(taps.length>10)taps.shift();
    if(taps.length>=3){const iv=(taps[taps.length-1]-taps[0])/(taps.length-1);const b=60000/iv;if(b>=30&&b<=300){const keepOff=G.bpm>0?G.off:undefined;setBpm(b,keepOff)}}
    else toast('Keep tapping on the beat');
  };
  $('#ov .sheet').addEventListener('click',e=>{
    const pp=e.target.closest('[data-pp]');if(pp)return ppAct(pp.dataset.pp,+pp.dataset.i);
    const n=e.target.closest('[data-t]');
    if(n){
      const k=n.dataset.t,d=n.dataset.d,cur=val(k),bs=beatSec();
      if(d==='B'||d==='-B'){const dir=d[0]==='-'?-1:1;return set(k,bs?stepGrid(cur,dir,G.on?stepSec():bs):cur+dir)}
      return set(k,cur+parseFloat(d));
    }
    const hr=e.target.closest('[data-here]');if(hr)return set(hr.dataset.here,cleanHead());
    const sv=e.target.closest('[data-sv]');if(sv){if(!beatSec())return toast('Set a BPM first');const v=sv.dataset.sv;if(v==='off')G.on=false;else{G.on=true;G.snap=v}return paint()}
    const l=e.target.closest('.chip[data-lk]');if(l){lp[l.dataset.lk]=l.dataset.lk==='m'?l.dataset.v:+l.dataset.v;pLeft=lp.n;pTail=0;paint();return}
    const sg=e.target.closest('[data-sg]');if(sg){const d=+sg.dataset.sg,bs=beatSec();seekTo(bs?stepGrid(curT(),d,bs):curT()+d*3)}
  });
  $('#tm-pp').onclick=()=>{if(!pv.paused)return stopPv();playPv(head>=D-.1?o.a:head,null,null)};
  $('#tm-pa').onclick=()=>{if(jn.b-jn.a<1)return toast('Pick a longer part');pl.push({a:jn.a,b:jn.b});lp.on=false;paint()};
  $('#tm-pjh').onclick=e=>hearBtn(e.currentTarget,jn.a,jn.b);
  if(ref)$('#tm-m').onclick=()=>{
    let a=o.a,b=a+ref;if(b>D){b=D;a=Math.max(0,D-ref)}
    if(b-a<1)return toast('The old length is too short to match');
    o.a=r2(a);o.b=r2(b);clampLoop();paint();
  };
  const hearBtn=(btn,from,to)=>{const was=btn.classList.contains('acc');stopPv();if(was)return;playPv(from,to,btn)};
  $('#tm-ps').onclick=e=>hearBtn(e.currentTarget,o.a,Math.min(o.b,o.a+5));
  $('#tm-pe').onclick=e=>hearBtn(e.currentTarget,Math.max(o.a,o.b-5),o.b);
  $('#tm-lt').onclick=e=>{if(lp.on)hearBtn(e.currentTarget,lp.m==='end'?Math.max(0,o.b-5):lp.m==='only'?lp.a:Math.max(0,lp.a-3),lp.m==='end'||lp.m==='only'?null:Math.min(D,lp.b+4))};
  const enableLoop=()=>{
    if(o.b-o.a<2.2)return false;
    lp.on=true;
    if(!(lp.b-lp.a>=1.5)||lp.b<=o.a||lp.a>=o.b){
      const h=snapOn()?snapT(Math.max(o.a,Math.min(head,o.b-4))):Math.max(o.a,Math.min(head,o.b-4));
      lp.a=h;lp.b=Math.min(o.b-.2,h+(beatSec()?Math.max(1.5,Math.round(8/(beatSec()*4))*beatSec()*4):8));
      if(snapOn())lp.b=Math.min(o.b-.2,snapT(lp.b));
    }
    clampLoop();pLeft=lp.n;VS.l.fit(lp.a,lp.b);return lp.on;
  };
  /* ---- Smooth cuts: suggests better cut points for a join or a loop seam, from the waveform (see cutFinder) ---- */
  const CF={mv:{j:'in',l:'both'},sig:{j:'',l:''},res:{j:{},l:{}},tm:{j:0,l:0},fnd:null,fw:null,busy:false,ad:null,u:null};
  const cfFinder=()=>{if(!wf||!wf.m)return null;if(CF.fw!==wf){CF.fw=wf;CF.fnd=cutFinder(wf)}return CF.fnd};
  const cfGrid=()=>G.bpm>0?{bpm:G.bpm,off:G.off}:null;
  const cfX=k=>Math.max(.05,k==='l'?Math.min(lp.x,(lp.b-lp.a)/3):lp.x);
  const cfSeams=k=>{
    const S=[];
    if(k==='j'){
      for(let i=0;i+1<pl.length;i++){const A=pl[i],B=pl[i+1];
        S.push({label:'Part '+(i+1)+' \u2192 '+(i+2),nout:'end of part '+(i+1),nin:'start of part '+(i+2),out:A.b,inn:B.a,oMin:A.a+1,oMax:D,iMin:0,iMax:B.b-1,ok:null,set:(a,b)=>{A.b=a;B.a=b}})}
      if(pl.length&&jn.b-jn.a>=1){const A=pl[pl.length-1];
        S.push({label:'Part '+pl.length+' \u2192 the part you are picking',nout:'end of part '+pl.length,nin:'part start',out:A.b,inn:jn.a,oMin:A.a+1,oMax:D,iMin:0,iMax:jn.b-1,ok:null,set:(a,b)=>{A.b=a;jn.a=b}})}
    }else if(lp.on){
      S.push({label:'Loop end \u2192 loop start',nout:'loop end',nin:'loop start',out:lp.b,inn:lp.a,oMin:o.a+1.5,oMax:o.b-.2,iMin:o.a,iMax:o.b-1.7,ok:(a,b)=>a-b>=1.5,set:(a,b)=>{lp.a=b;lp.b=a}})}
    return S;
  };
  const cfDesc=(S,c)=>{const b=[];if(Math.abs(c.inn-S.inn)>5e-4)b.push(S.nin+' to '+ft(c.inn));if(Math.abs(c.out-S.out)>5e-4)b.push(S.nout+' to '+ft(c.out));return b.length?'Move '+b.join(' and '):'Keep both points'};
  const cfRes=(k,i)=>{
    const box=$('#cf-'+k+'-r'+i);if(!box)return;const h=CF.res[k][i],S=cfSeams(k)[i];
    if(!h||!S){box.innerHTML='';return}
    const L=h.r.list.filter(c=>c.s>h.r.now+.02);h.L=L;
    box.innerHTML=L.length?L.map((c,n)=>`<div class="cfc"><div class="cfct"><span><b>${Math.round(c.s*100)}%</b> fit</span><span>${cfDesc(S,c)}</span>${c.why.length?'<small>'+c.why.join(', ')+'</small>':''}</div><div class="trx cfcb"><button type="button" class="pill tmp" data-cfh="${k}:${i}:${n}">Hear</button><button type="button" class="pill acc" data-cfu="${k}:${i}:${n}">Use</button></div></div>`).join(''):'<p class="trs">Nothing better nearby. This cut already fits about as well as this part of the song allows.</p>';
  };
  const cfPaint=k=>{
    const host=$('#cf-'+k);if(!host)return;
    const S=cfSeams(k),ready=!!(wf&&wf.m),sig=S.map(x=>x.label).join('|')+'|'+(ready?1:0);
    if(sig!==CF.sig[k]){
      CF.sig[k]=sig;CF.res[k]={};
      $('#cf-'+k+'-l').innerHTML=S.length?S.map((x,i)=>`<div class="cfs"><div class="cfh"><b>${x.label}</b><span class="cfq" id="cf-${k}-q${i}"></span></div><div class="trx"><button type="button" class="pill acc" data-cfs="${k}:${i}">Find a better cut</button><button type="button" class="pill tmp" data-cfh="${k}:${i}:now">Hear this cut</button></div><div class="cfr" id="cf-${k}-r${i}"></div></div>`).join(''):'<p class="trs">'+(k==='j'?'Add a part first. The cut between two parts is what gets smoothed.':'Turn the loop on to smooth its seam.')+'</p>';
    }
    host.querySelectorAll('[data-cfm] .chip').forEach(c=>c.classList.toggle('on',c.dataset.v===CF.mv[k]));
    S.forEach((x,i)=>{const h=CF.res[k][i];if(h&&(Math.abs(h.from[0]-x.out)>5e-4||Math.abs(h.from[1]-x.inn)>5e-4)){delete CF.res[k][i];cfRes(k,i)}});   /* the points moved: old suggestions no longer apply */
    clearTimeout(CF.tm[k]);
    if(!ready||mode!==k)return;
    CF.tm[k]=setTimeout(()=>{
      const F=cfFinder(),g=cfGrid();if(!F)return;
      cfSeams(k).forEach((x,i)=>{const e=$('#cf-'+k+'-q'+i);if(!e)return;const p=Math.round(F.score(x.out,x.inn,cfX(k),g)*100);e.textContent=p+'% fit now';e.className='cfq '+(p>=80?'g':p>=55?'m':'r')});
    },160);
  };
  const cfStop=()=>{const a=CF.ad;if(a&&!a.paused)a.pause();document.querySelectorAll('#ov [data-cfh]').forEach(b=>b.classList.remove('acc'))};
  const cfDone=()=>{cfStop();if(CF.ad)CF.ad.removeAttribute('src');if(CF.u){URL.revokeObjectURL(CF.u);CF.u=null}};
  /* hear one cut: three seconds before it, the blend, three seconds after. Built with the same code Save uses. */
  const cfHear=async(out,inn,btn)=>{
    if(CF.busy)return;
    if(btn.classList.contains('acc')){cfStop();return}
    CF.busy=true;const old=btn.textContent;btn.textContent='Building\u2026';
    try{
      const r=await bakeLoop(src.blob,{a:0,b:D},{a:0,b:0,n:0,x:lp.x,m:'in'},[{a:Math.max(0,out-3),b:out},{a:inn,b:Math.min(D,inn+3)}]);
      if(!$('#tm-pa'))return;   /* the sheet was closed while building */
      if(!pv.paused)stopPv();rpStop();if(!au.paused){au.pause();resume=true}
      cfStop();if(CF.u)URL.revokeObjectURL(CF.u);CF.u=URL.createObjectURL(r.blob);
      const a=CF.ad||(CF.ad=new Audio());a.src=CF.u;a.volume=uvol;a.onended=cfStop;
      await a.play();btn.classList.add('acc');
    }catch(e){console.warn('cut preview failed',e);toast('Could not play this cut')}
    finally{CF.busy=false;btn.textContent=old}
  };
  const cfSuggest=async(k,i)=>{
    const F=cfFinder();
    if(!F)return toast(wf?'Waveform data is not available for this song':'Still reading the waveform\u2026');
    const S=cfSeams(k)[i];if(!S||CF.busy)return;
    CF.busy=true;const box=$('#cf-'+k+'-r'+i);box.innerHTML='<p class="trs">Listening to the waveform\u2026</p>';
    await new Promise(r=>setTimeout(r,40));
    try{
      const mv=CF.mv[k];
      const r=F.run({out:S.out,inn:S.inn,X:cfX(k),mv,win:mv==='both'?2:3.5,grid:cfGrid(),oMin:S.oMin,oMax:S.oMax,iMin:S.iMin,iMax:S.iMax,ok:S.ok});
      CF.res[k][i]={from:[S.out,S.inn],r};cfRes(k,i);
    }catch(e){console.warn('cut search failed',e);box.innerHTML='<p class="trs">Could not analyse this song.</p>'}
    finally{CF.busy=false}
  };
  const cfApply=(k,i,c)=>{
    const S=cfSeams(k)[i];if(!S)return;
    cfStop();S.set(c.out,c.inn);if(k==='l')clampLoop();
    delete CF.res[k][i];cfRes(k,i);paint();toast('Cut moved. Click Hear this cut to check it');
  };
  const cfClick=e=>{
    const t=e.target.closest('button');if(!t)return;
    const m=t.closest('[data-cfm]');
    if(m&&t.dataset.v){const k=m.dataset.cfm;CF.mv[k]=t.dataset.v;CF.res[k]={};CF.sig[k]='';paint();return}
    if(t.dataset.cfs){const [k,i]=t.dataset.cfs.split(':');cfSuggest(k,+i);return}
    if(t.dataset.cfu){const [k,i,n]=t.dataset.cfu.split(':'),h=CF.res[k][+i],c=h&&h.L&&h.L[+n];if(c)cfApply(k,+i,c);return}
    if(t.dataset.cfh){
      const [k,i,n]=t.dataset.cfh.split(':'),S=cfSeams(k)[+i];if(!S)return;
      if(n==='now')cfHear(S.out,S.inn,t);else{const h=CF.res[k][+i],c=h&&h.L&&h.L[+n];if(c)cfHear(c.out,c.inn,t)}
    }
  };
  $('#cf-j').onclick=cfClick;$('#cf-l').onclick=cfClick;
  /* one tool at a time: Trim, Join parts or Loop. The other two are switched off (their values are kept while you stay in the sheet). */
  const setMode=m=>{
    if(m===mode)return;
    if(!pv.paused)stopPv();rpStop();
    if(mode==='t'){stash={a:o.a,b:o.b};}   /* leaving Trim: the whole song is used until you come back */
    if(m==='t'){if(stash){o.a=stash.a;o.b=stash.b;stash=null}lp.on=false}
    else{if(mode==='t'){o.a=0;o.b=D}
      if(m==='j')lp.on=false;
      else{if(!enableLoop()){if(stash){o.a=stash.a;o.b=stash.b;stash=null}return toast('The song is too short to loop')}}}
    if(m!=='l'){const f=VS[mode],g=VS[m];g.z=f.z;g.vs=f.vs;g.clamp()}   /* trim and join share the same view of the song */
    mode=m;jOpen=m==='j';head=Math.min(head,D);paint();setTimeout(light,60);
  };
  $('#tm-md').onclick=e=>{const b=e.target.closest('[data-md]');if(b)setMode(b.dataset.md)};
  /* while previewing, the loop runs the same way as in the player */
  const pt=setInterval(()=>{
    if(!lp.on||pv.paused)return;
    if(lp.m==='only'&&pLeft<=0&&!LP.busy&&pv.currentTime>=lp.b-.03){stopPv();return}   /* the rest of the song is trimmed away */
    if(lp.m==='end'){   /* hear how the end sounds with the part added */
      if(LP.busy)return;
      const t=pv.currentTime,X=Math.min(lp.x,(lp.b-lp.a)/3),jump=()=>{pLeft--;pTail=1;pvStop=pLeft>0?Infinity:lp.b;lpJump(pv,k=>{pv.volume=xfCl(uvol*k)},()=>1,X,lp.a)};
      if(pTail===1)pTail=2;
      if(!pTail){if(pLeft>0&&t>=o.b-3.5&&t<o.b+.4){lpPrep(src.blob,lp.a);if(t>=o.b-X-.35&&LP.g&&LP.g.readyState>=2)jump()}}
      else if(pLeft>0&&t>=lp.b-3.5&&t<lp.b+.4){lpPrep(src.blob,lp.a);if(t>=lp.b-X-.04&&LP.g&&LP.g.readyState>=2)jump()}
      return;
    }
    if(LP.busy||pLeft<=0)return;
    const t=pv.currentTime,X=Math.min(lp.x,(lp.b-lp.a)/3);
    if(t>lp.b+.4||t<lp.b-3.5)return;
    lpPrep(src.blob,lp.a);
    if(t>=lp.b-X-.04){
      if(LP.g&&LP.g.readyState>=2){pLeft--;lpJump(pv,k=>{pv.volume=xfCl(uvol*k)},()=>1,X,lp.a)}
      else if(t>=lp.b){pLeft--;try{pv.currentTime=lp.a}catch(_){}}
    }
  },25);
  /* editor keys (Settings > Keybinds). Skipped while typing in a box; a pointer click lets go of its button so Space plays instead of re-pressing it */
  const edKey=ev=>{
    if(!$('#tm-pp')){document.removeEventListener('keydown',edKey);return}
    if(KB.rec||!KB.on||ev.isComposing)return;
    const t=ev.target,tag=t&&t.tagName;
    if((tag==='INPUT'&&t.type!=='range')||tag==='TEXTAREA'||tag==='SELECT')return;
    const c=kbCombo(ev),id=kbFind('ed',c);if(!id)return;
    if(tag==='BUTTON'&&(c==='Space'||c==='Enter'))return;
    if(tag==='INPUT'&&t.type==='range'&&(c==='ArrowLeft'||c==='ArrowRight'))return;
    ev.preventDefault();ev.stopPropagation();
    const V=VS[mode],ks={t:['a','b'],j:['ja','jb'],l:['la','lb']}[mode];
    switch(id){
      case 'ed_play':$('#tm-pp').click();break;
      case 'ed_start':set(ks[0],cleanHead());break;
      case 'ed_end':set(ks[1],cleanHead());break;
      case 'ed_back':case 'ed_fwd':{const d=id==='ed_back'?-1:1,bs=beatSec();seekTo(bs?stepGrid(curT(),d,bs):curT()+d*3);break}
      case 'ed_zin':setZ(V,V.z*2);break;
      case 'ed_zout':setZ(V,V.z/2);break;
      case 'ed_mt':setMode('t');break;
      case 'ed_mj':setMode('j');break;
      case 'ed_ml':setMode('l');break;
      case 'ed_add':if(mode==='j')$('#tm-pa').click();break;
      case 'ed_snap':if(!beatSec())return toast('Set a BPM first');G.on=!G.on;paint();break;
      case 'ed_hear':if(mode==='j')$('#tm-pjh').click();else if(mode==='l'&&lp.on)$('#tm-lt').click();else if(!pv.paused)stopPv();else playPv(o.a,o.b,null);break;
      case 'ed_prev':$('#tm-rp').click();break;
      case 'ed_save':$('#tm-ok').click();break;
    }
  };
  document.addEventListener('keydown',edKey);
  $('#ov .sheet').addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')return;const b=e.target.closest('button');if(b)setTimeout(()=>b.blur(),0)});
  const ros=[];
  const fin=()=>{
    document.removeEventListener('keydown',edKey);clearInterval(pt);cancelAnimationFrame(raf);
    rpStop();rp.removeAttribute('src');if(rpS.u){URL.revokeObjectURL(rpS.u);rpS.u=null}
    ros.forEach(r=>r.disconnect());cfDone();
    pv.pause();lpStop();pv.removeAttribute('src');if(pvU)URL.revokeObjectURL(pvU);
    if(resume&&cur)au.play().catch(()=>{});closeOv();
  };
  $('#tm-r').onclick=()=>{if(!pv.paused)stopPv();rpStop();o.a=0;o.b=D;o.xi=null;o.xo=null;lp.on=false;pl.length=0;head=0;stash=null;mode='t';jOpen=false;paint()};
  {const u=$('#tm-un');if(u)u.onclick=async()=>{if(!pv.paused)stopPv();u.disabled=true;await undoBake(s);fin()}}
  $('#ov .sheet').classList.add('ed');$('#ov .sheet').dataset.md=mode;
  $('#tm-x').onclick=fin;$('#ov').onclick=e=>{if(e.target.id==='ov')fin()};
  $('#tm-ok').onclick=async()=>{
    rpStop();
    delete s.xi;delete s.xo;
    if(mode!=='j')pl.length=0;if(mode!=='l')lp.on=false;if(mode!=='t'){o.a=0;o.b=D}   /* switched-off tools are not saved */
    if(pl.length===1){o.a=pl[0].a;o.b=pl[0].b;pl.length=0}
    const cut=o.a>=.05||o.b<D-.05,join=pl.length>=2,loop=!join&&lp.on&&lp.b-lp.a>=1.5;
    if(join||loop){   /* a loop or joined parts are built into the audio file itself */
      const btn=$('#tm-ok');if(btn.disabled)return;btn.disabled=true;btn.textContent='Building audio\u2026';
      if(!pv.paused)stopPv();
      try{
        const r=await bakeLoop(src.blob,{a:o.a,b:o.b},{a:lp.a,b:lp.b,n:lp.n,x:lp.x,m:lp.m},join?pl:null,true);
        const f=new File([r.blob],(s.name||'song').replace(/[\\/:*?"<>|]+/g,' ').trim()+(r.blob.type==='audio/mpeg'?'.mp3':'.wav'),{type:r.blob.type});
        const keep=s.orig||{blob:s.blob,dur:s.dur};
        const rec={trim:cut?{a:o.a,b:o.b}:null,loop:loop?{a:lp.a,b:lp.b,n:lp.n,x:lp.x,m:lp.m}:null,parts:join?pl.map(q=>({a:q.a,b:q.b})):null};
        await rfApply(s,f,r.dur,{quiet:true,bake:true});
        s.orig=keep;s.edit=rec;await put('songs',s);
        toast(join?'Parts joined and saved into the audio ('+fmt(r.dur)+')':lp.m==='end'?'Part added at the end and saved into the audio':lp.m==='only'?'Only the selected part is kept, saved into the audio ('+fmt(r.dur)+')':'Loop saved into the audio ('+fmt(r.dur)+')');fin();render();
      }catch(e){console.warn('bake failed',e);btn.disabled=false;btn.textContent='Save';toast('Could not build the audio. This song may be too long.')}
      return;
    }
    if(s.orig)await undoBake(s,true);   /* no loop or parts any more: back to the original file, with a plain trim */
    if(cut)s.trim={a:o.a,b:o.b>=D-.05?null:o.b};else delete s.trim;
    if(loop){s.loop={a:lp.a,b:lp.b,n:lp.n,x:lp.x};if(lp.m==='end')s.loop.m='end'}else delete s.loop;
    await put('songs',s);
    if(cur===s.id){
      LPN.tail=0;trRefresh();XF.arm=0;XF.ended=0;LPN.id=null;
      const t=au.currentTime;if(TR&&(t<TR.a-.05||t>TR.b-.5))vSeek(0);
      const d=$('#dt2');if(d)d.textContent=fmt(vD());const m=$('#mdt');if(m)m.textContent=fmt(vD());
      if(lyOn){lyI=-1;lySync(true)}
    }
    toast(loop?(lp.m==='end'?'Part will be added at the end':cut?'Trimmed, loop on':'Loop on'):cut?'Trimmed to '+fmt(o.b-o.a):'Trim removed');fin();render();
  };
  trWave({id:s.id+(s.orig?'o':''),blob:src.blob}).then(w=>{
    wf=w;document.querySelectorAll('#ov .trl').forEach(l=>l.remove());light();cfPaint('j');cfPaint('l');
    w.bpmP.then(res=>{
      if(!$('#tm-bpm'))return;   /* the sheet was closed meanwhile */
      if(G.state==='wait'){
        if(res&&res.bpm>0){G.bpm=res.bpm;G.off=res.off;G.conf=res.conf;G.state='ok'}else G.state='none';
        paint();
      }
    });
  }).catch(()=>{document.querySelectorAll('#ov .trl').forEach(l=>{l.textContent='Waveform not available, use the buttons'});G.state='none';paint()});
  VL.forEach(V=>{if(window.ResizeObserver){const r=new ResizeObserver(()=>drawV(V));r.observe(V.cv);ros.push(r)}});
  /* the transport stays in view under the sheet header while the sections scroll */
  {const hd=document.querySelector('#ov .sthd'),bar=$('#tm-bar'),place=()=>{bar.style.top=((hd?hd.offsetHeight:0)+4)+'px'};place();
   if(window.ResizeObserver&&hd){const r=new ResizeObserver(place);r.observe(hd);ros.push(r)}}
  requestAnimationFrame(paint);paint();
  setTimeout(light,420);   /* the sheet is still sliding in on the first paint */
}


/* ===== END 15-trim.js ===== */


/* ===== BEGIN 16-library.js ===== */
/* ===== Replace many audio files at once: each file is matched to a song by its tags and file name ===== */
async function rfBulkPick(){
  const v=await choose('Replace audio in bulk',[{label:'Pick audio files',value:'f',ic:'filep'},{label:'Pick a folder',value:'d',ic:'impfld'}]);if(!v)return;
  const i=document.createElement('input');i.type='file';i.multiple=true;
  if(v==='d')i.webkitdirectory=true;else i.accept='audio/*,.mp3,.mp2,.m4a,.m4b,.m4r,.aac,.flac,.ogg,.oga,.opus,.weba,.mka,.wav,.wave,.aif,.aiff,.aifc,.caf,.amr,.ac3,.ec3,.wma';
  i.onchange=()=>{const fs=[...i.files];if(fs.length)rfBulk(fs)};i.click();
}
const rfIndex=()=>songs.map(s=>({s,kt:tkey(s.name),sa:nkey(artOf(s)),full:nkey(artOf(s)+' '+s.name),nn:nkey(s.name)}));
function rfScore(r,x){
  let sc=0;const kt=r.kt;
  if(kt&&x.kt){
    if(kt===x.kt)sc=100;
    else if(Math.min(kt.length,x.kt.length)>=4&&(kt.includes(x.kt)||x.kt.includes(kt)))sc=62;
    else{const A=kt.split(' '),B=x.kt.split(' ');let n=0;for(const w of A)if(B.includes(w))n++;if(n/Math.max(A.length,B.length)>=.75)sc=70}
  }
  if(sc<100&&r.ns&&(r.ns===x.full||r.ns===x.nn))sc=100;   /* the whole file name can be "Artist Title" */
  if(!sc)return 0;
  if(r.ra&&x.sa){if(r.ra===x.sa||r.ra.includes(x.sa)||x.sa.includes(r.ra))sc+=30;else sc-=45}   /* a different artist is a strong warning */
  const dd=Math.abs((r.dur||0)-(effDur(x.s)||0));if(dd<=1.5)sc+=8;else if(dd<=4)sc+=3;
  return sc;
}
function rfMatch(rows){
  const idx=rfIndex(),prs=[];
  rows.forEach((r,i)=>{
    r.kt=tkey(r.title);r.ns=nkey(r.stem);r.ra=nkey(r.artist);r.song=null;r.score=0;
    if(r.bad)return;
    for(const x of idx){const sc=rfScore(r,x);if(sc>=55)prs.push([sc,i,x.s])}
  });
  prs.sort((a,b)=>b[0]-a[0]);const used=new Set();
  for(const [sc,i,s] of prs){const r=rows[i];if(r.song||used.has(s.id))continue;r.song=s;r.score=sc;used.add(s.id)}   /* best matches first, one file per song */
  return idx;
}
async function rfBulk(files){
  const aud=[...files].filter(f=>!/^\._/.test(f.name)&&isAudio(f)).map(audFix);
  if(!aud.length)return toast('Pick audio files');
  if(!songs.length)return toast('Add songs first, then replace their audio');
  if($('#ov').classList.contains('open'))closeOv();
  toast('Matching '+aud.length+(aud.length===1?' file':' files')+'\u2026');
  const rows=[];
  for(let i=0;i<aud.length;i++){
    const f=aud[i];if(aud.length>3&&i&&i%3===0)toast('Reading '+i+' of '+aud.length+'\u2026');
    let t=null;try{t=await readTags(f)}catch(_){}
    const stem=f.name.replace(/\.[^.]+$/,''),base=stem.replace(/^\s*\d{1,3}\s*[-._)]+\s*/,'')||stem,m=songMeta(base,t||{}),dur=await getDur(f);
    rows.push({f,stem,title:m.title,artist:m.artist,dur:isFinite(dur)?dur:0,bad:!(dur>0)});
  }
  const idx=rfMatch(rows);
  rows.forEach(r=>{r.on=!!r.song&&r.score>=100});
  const o={trim:false,add:false},lab=s=>s.name+(artOf(s)?' \u2014 '+artOf(s):'');
  const diff=r=>{if(!r.song)return '';const d=r.dur-effDur(r.song);return Math.abs(d)<1?'same length':fmt(Math.abs(d))+(d>0?' longer':' shorter')};
  const rowHtml=(r,i)=>`<div class="rbr ${r.song?'':'no'}" data-i="${i}"><input type="checkbox" ${r.on?'checked':''} ${r.song&&!r.bad?'':'disabled'} aria-label="Replace this song"><div class="rbt"><b>${r.song?esc(r.song.name):(r.bad?'Could not read this file':'No match found')}</b><span>${r.song?esc(artOf(r.song)||'No artist'):''}</span><small>${esc(r.f.name)} \u00b7 ${fmt(r.dur)}${r.song?' \u00b7 '+esc(diff(r)):''}${r.song?' \u00b7 '+esc(qInfo(r.song.blob,r.song.dur)+' \u2192 '+qInfo(r.f,r.dur)):''}</small></div>${r.bad?'':`<button type="button" class="pill" data-c="${i}">${r.song?'Change':'Pick'}</button>`}</div>`;
  const pick=async i=>{
    const r=rows[i],cand=idx.map(x=>({x,sc:rfScore(r,x)})).filter(c=>c.sc>0).sort((a,b)=>b.sc-a.sc).slice(0,8);
    const items=cand.map(c=>({label:lab(c.x.s),value:c.x.s.id,noic:true,sel:!!r.song&&r.song.id===c.x.s.id}));
    items.push({label:'Search all songs\u2026',value:'__q',ic:'search'});
    if(r.song)items.push({label:'Do not replace this one',value:'__x',noic:true,danger:true});
    const v=await choose(r.f.name,items);let id=v;
    if(v==='__q'){
      id=null;const q=await ask('Search songs','');
      if(q){const k=nkey(q),hits=songs.filter(s=>nkey(s.name).includes(k)||nkey(artOf(s)).includes(k)).slice(0,12);
        if(hits.length)id=await choose('Pick a song',hits.map(s=>({label:lab(s),value:s.id,noic:true})));else toast('No songs found')}
    }
    if(v==='__x'){r.song=null;r.on=false;r.score=0}
    else if(id){const s=songById(id);if(s){rows.forEach(z=>{if(z!==r&&z.song&&z.song.id===id){z.song=null;z.on=false;z.score=0}});r.song=s;r.score=1000;r.on=true}}
    show();
  };
  const show=()=>{
    const un=rows.filter(r=>!r.song&&!r.bad).length;
    openOv(`<h3>Replace audio files</h3><p class="dupn" id="rb-n"></p><div class="rbl" id="rb-l">${rows.map(rowHtml).join('')}</div><div class="bgst" id="rb-q"><button type="button" class="chip" data-q="all">Select all matches</button><button type="button" class="chip" data-q="none">None</button><button type="button" class="chip" data-q="up">Only quality upgrades</button></div>
    <label class="pk dall"><input type="checkbox" id="rb-t" ${o.trim?'checked':''}><span class="t"><b>Trim longer files to the old length</b><small>Cuts extra seconds off the end, up to 30 s</small></span></label>
    ${un?`<label class="pk dall"><input type="checkbox" id="rb-a" ${o.add?'checked':''}><span class="t"><b>Add ${un} unmatched ${un===1?'file':'files'} as new songs</b></span></label>`:''}
    <div class="bt"><button class="pill" id="rb-c">Cancel</button><button class="pill acc" id="rb-g"></button></div>`);
    const cnt=()=>rows.filter(r=>r.on&&r.song&&!r.bad).length;
    const upd=()=>{
      const n=cnt(),m=rows.filter(r=>r.song).length,g=$('#rb-g');
      $('#rb-n').textContent=`${m} of ${rows.length} ${rows.length===1?'file matches':'files match'} a song by name and artist. Name, artist, album, cover, playlists and lyrics stay. Only the sound changes.`;
      g.textContent=n?'Replace '+n+(n===1?' song':' songs'):(o.add&&un?'Add files':'Replace');g.disabled=!n&&!(o.add&&un);
    };
    $('#rb-l').onchange=e=>{const row=e.target.closest('.rbr');if(row){rows[+row.dataset.i].on=e.target.checked;upd()}};
    $('#rb-l').onclick=e=>{const b=e.target.closest('[data-c]');if(b)pick(+b.dataset.c)};
    $('#rb-t').onchange=e=>{o.trim=e.target.checked};
    $('#rb-q').onclick=e=>{const c=e.target.closest('[data-q]');if(!c)return;const q=c.dataset.q;rows.forEach(r=>{r.on=!!r.song&&!r.bad&&(q==='all'||(q==='up'&&(!r.song.blob||kbps(r.f,r.dur)>kbps(r.song.blob,r.song.dur)*1.15)))});show()};
    const ad=$('#rb-a');if(ad)ad.onchange=e=>{o.add=e.target.checked;upd()};
    $('#rb-c').onclick=()=>closeOv();$('#ov').onclick=e=>{if(e.target.id==='ov')closeOv()};
    $('#rb-g').onclick=async()=>{
      const sel=rows.filter(r=>r.on&&r.song&&!r.bad),rest=o.add?rows.filter(r=>!r.song&&!r.bad).map(r=>r.f):[];
      closeOv();let n=0;
      for(let k=0;k<sel.length;k++){
        toast('Replacing '+(k+1)+' of '+sel.length+'\u2026');
        try{await rfApply(sel[k].song,sel[k].f,sel[k].dur,{quiet:true,trim:o.trim});n++}catch(e){console.warn('replace failed',e)}
      }
      render();
      if(n)toast('Replaced '+n+(n===1?' song':' songs'));
      if(rest.length)await addFiles(rest);
    };
    upd();
  };
  show();
}
function dlBlob(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(a.href)},4000)}
/* ===== write tags into exported songs: MP3 (ID3v2), M4A (iTunes atoms), FLAC (Vorbis comment + picture) =====
   Only the fields traXz has a value for are written (name, artist, album artist, album, cover, track number in an
   album export). Everything else already in the file (genre, year, lyrics, ...) is kept. The audio itself is never touched.
   If anything looks unusual the original file is exported unchanged. Settings > Library > Tags in exports turns it off. */
const TB_ON=()=>LS('tracks-tagbake')!=='0';
const twCat=a=>{let n=0;for(const x of a)n+=x.length;const o=new Uint8Array(n);let p=0;for(const x of a){o.set(x,p);p+=x.length}return o};
const twU32=n=>new Uint8Array([n>>>24&255,n>>>16&255,n>>>8&255,n&255]),twL32=n=>new Uint8Array([n&255,n>>>8&255,n>>>16&255,n>>>24&255]);
const twSS=n=>new Uint8Array([n>>>21&127,n>>>14&127,n>>>7&127,n&127]);
const twRd=async(b,s,e)=>new Uint8Array(await b.slice(s,e).arrayBuffer());
const twR32=(d,o)=>d[o]*16777216+((d[o+1]<<16)|(d[o+2]<<8)|d[o+3]),twRL32=(d,o)=>d[o]+(d[o+1]<<8)+(d[o+2]<<16)+d[o+3]*16777216;
const twT4=(d,o)=>String.fromCharCode(d[o],d[o+1],d[o+2],d[o+3]);
const twAsc=s=>{const o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i)&255;return o};
const twUtf=s=>new TextEncoder().encode(s),twDec=d=>{try{return new TextDecoder('utf-8').decode(d)}catch(_){return ''}};
/* ID3 text: plain Latin-1 when it fits, else UTF-16 with a byte order mark (valid in ID3v2.3 and 2.4) */
function twId3Text(s){
  if(/^[\x00-\xff]*$/.test(s)){const o=new Uint8Array(s.length+1);o[0]=0;for(let i=0;i<s.length;i++)o[i+1]=s.charCodeAt(i);return o}
  const o=new Uint8Array(3+s.length*2);o[0]=1;o[1]=255;o[2]=254;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);o[3+i*2]=c&255;o[4+i*2]=c>>8}return o;
}
const twFrame=(id,body,v)=>twCat([twAsc(id),v===4?twSS(body.length):twU32(body.length),new Uint8Array(2),body]);
async function twMp3(blob,f){
  const h=await twRd(blob,0,10);let v=3,end=0;const keep=[];
  const drop=new Set();if(f.title)drop.add('TIT2');if(f.artist)drop.add('TPE1');if(f.aartist)drop.add('TPE2');if(f.album)drop.add('TALB');if(f.track)drop.add('TRCK');if(f.img)drop.add('APIC');
  if(h[0]===73&&h[1]===68&&h[2]===51&&h[3]>=2&&h[3]<=4&&h[4]!==255&&!((h[6]|h[7]|h[8]|h[9])&128)){
    const sz=(h[6]<<21)|(h[7]<<14)|(h[8]<<7)|h[9],fl=h[5];
    end=10+sz+(h[3]===4&&(fl&16)?10:0);
    if(end>blob.size)throw new Error('tag');
    if(h[3]>=3&&!(fl&128)){/* keep the frames we do not replace (lyrics, genre, year, ...) */
      v=h[3];const body=await twRd(blob,10,10+sz);let p=0;
      if(fl&64)p=v===4?((body[0]<<21)|(body[1]<<14)|(body[2]<<7)|body[3]):twR32(body,0)+4;
      while(p+10<=body.length){
        const id=twT4(body,p);if(!/^[A-Z0-9]{4}$/.test(id))break;
        const z=v===4?((body[p+4]<<21)|(body[p+5]<<14)|(body[p+6]<<7)|body[p+7]):twR32(body,p+4);
        if(p+10+z>body.length)break;
        if(!drop.has(id))keep.push(body.slice(p,p+10+z));
        p+=10+z;
      }
    }
  }
  const T=(id,s)=>twFrame(id,twId3Text(s),v),fr=[];
  if(f.title)fr.push(T('TIT2',f.title));if(f.artist)fr.push(T('TPE1',f.artist));if(f.aartist)fr.push(T('TPE2',f.aartist));if(f.album)fr.push(T('TALB',f.album));
  if(f.track)fr.push(T('TRCK',f.track+(f.total?'/'+f.total:'')));
  if(f.img)fr.push(twFrame('APIC',twCat([[0],twAsc(f.img.mime),[0,3,0],f.img.bytes].map(x=>x instanceof Uint8Array?x:new Uint8Array(x))),v));
  const all=[...fr,...keep],n=all.reduce((a,x)=>a+x.length,0);if(n>=268435456)throw new Error('big');
  return new Blob([twCat([twAsc('ID3'),new Uint8Array([v,0,0]),twSS(n)]),...all,blob.slice(end)],{type:blob.type});
}
/* M4A: rebuild moov > udta > meta > ilst. When moov sits in front of the audio (mdat) its size changes, so the chunk offsets in stco/co64 move with it. */
const twKids=(d,s,e)=>{const r=[];for(let p=s;p+8<=e;){const z=twR32(d,p);if(z<8||p+z>e)throw new Error('box');r.push({t:twT4(d,p+4),s:p,e:p+z});p+=z}return r};
const twBox=(t,...parts)=>{const b=twCat(parts.map(x=>x instanceof Uint8Array?x:new Uint8Array(x)));return twCat([twU32(8+b.length),twAsc(t),b])};
async function twM4a(blob,f){
  let pos=0,mp=-1,mz=0;
  while(pos+8<=blob.size){
    const h=await twRd(blob,pos,pos+16);let z=twR32(h,0),hl=8;const t=twT4(h,4);
    if(z===1){z=twR32(h,8)*4294967296+twR32(h,12);hl=16}else if(z===0)z=blob.size-pos;
    if(z<hl||pos+z>blob.size)throw new Error('box');
    if(t==='moof')return blob;/* fragmented file: leave it */
    if(t==='moov'){if(hl!==8)return blob;mp=pos;mz=z}
    pos+=z;
  }
  if(mp<0||mz>48*1048576)return blob;
  const d=await twRd(blob,mp+8,mp+mz),top=twKids(d,0,d.length),raw=k=>d.subarray(k.s,k.e);
  const item=(k,fl,pl)=>twBox(k,twBox('data',twU32(fl),twU32(0),pl));
  const rep=new Set();if(f.title)rep.add('\u00a9nam');if(f.artist)rep.add('\u00a9ART');if(f.aartist)rep.add('aART');if(f.album)rep.add('\u00a9alb');if(f.track)rep.add('trkn');if(f.img)rep.add('covr');
  const ud=top.find(k=>k.t==='udta');let udOther=[],hdlr=null,mOther=[],old=[];
  if(ud){
    const uk=twKids(d,ud.s+8,ud.e),mt=uk.find(k=>k.t==='meta');udOther=uk.filter(k=>k!==mt).map(raw);
    if(mt){for(const k of twKids(d,mt.s+12,mt.e)){if(k.t==='ilst')old=twKids(d,k.s+8,k.e).filter(x=>!rep.has(x.t)).map(raw);else if(k.t==='hdlr')hdlr=raw(k);else mOther.push(raw(k))}}
  }
  if(!hdlr)hdlr=twBox('hdlr',new Uint8Array(8),twAsc('mdir'),new Uint8Array(13));
  const add=[];
  if(f.title)add.push(item('\u00a9nam',1,twUtf(f.title)));if(f.artist)add.push(item('\u00a9ART',1,twUtf(f.artist)));if(f.aartist)add.push(item('aART',1,twUtf(f.aartist)));if(f.album)add.push(item('\u00a9alb',1,twUtf(f.album)));
  if(f.track)add.push(item('trkn',0,new Uint8Array([0,0,f.track>>8&255,f.track&255,(f.total||0)>>8&255,(f.total||0)&255,0,0])));
  if(f.img)add.push(item('covr',f.img.mime==='image/png'?14:13,f.img.bytes));
  const meta=twBox('meta',new Uint8Array(4),hdlr,twBox('ilst',...add,...old),...mOther),udta=twBox('udta',...udOther,meta);
  const parts=[];let placed=false;for(const k of top){if(k.t==='udta'){parts.push(udta);placed=true}else parts.push(raw(k))}if(!placed)parts.push(udta);
  const nm=twBox('moov',...parts),delta=nm.length-mz;
  if(delta){/* shift the chunk offsets that point behind the old moov */
    const dv=new DataView(nm.buffer,nm.byteOffset,nm.byteLength),lim=mp+mz;
    const walk=(s,e)=>{for(const k of twKids(nm,s,e)){
      if(k.t==='trak'||k.t==='mdia'||k.t==='minf'||k.t==='stbl')walk(k.s+8,k.e);
      else if(k.t==='stco'){const c=dv.getUint32(k.s+12);for(let i=0;i<c;i++){const o=k.s+16+i*4,x=dv.getUint32(o);if(x>=lim){if(x+delta>4294967295||x+delta<0)throw new Error('off');dv.setUint32(o,x+delta)}}}
      else if(k.t==='co64'){const c=dv.getUint32(k.s+12);for(let i=0;i<c;i++){const o=k.s+16+i*8,x=dv.getUint32(o)*4294967296+dv.getUint32(o+4);if(x>=lim){const y=x+delta;dv.setUint32(o,Math.floor(y/4294967296));dv.setUint32(o+4,y%4294967296)}}}
    }};
    walk(8,nm.length);
  }
  return new Blob([blob.slice(0,mp),nm,blob.slice(mp+mz)],{type:blob.type});
}
/* FLAC: replace the Vorbis comment block and the front cover picture, keep the other blocks, drop padding */
async function twFlac(blob,f){
  let p=4,last=false,vendor='traXz',com=[];const blocks=[];
  const rep=new Set();if(f.title)rep.add('TITLE');if(f.artist)rep.add('ARTIST');if(f.aartist)rep.add('ALBUMARTIST');if(f.album)rep.add('ALBUM');if(f.track){rep.add('TRACKNUMBER');rep.add('TRACKTOTAL');rep.add('TOTALTRACKS')}
  while(!last){
    if(p+4>blob.size)throw new Error('flac');
    const bh=await twRd(blob,p,p+4);last=!!(bh[0]&128);const t=bh[0]&127,z=(bh[1]<<16)|(bh[2]<<8)|bh[3];
    if(p+4+z>blob.size)throw new Error('flac');
    if(t===4){
      const x=await twRd(blob,p+4,p+4+z),vl=twRL32(x,0);vendor=twDec(x.subarray(4,4+vl));const n=twRL32(x,4+vl);let q=8+vl;
      for(let i=0;i<n&&q+4<=x.length;i++){const l=twRL32(x,q);com.push(twDec(x.subarray(q+4,q+4+l)));q+=4+l}
    }else if(t===6&&f.img&&twR32(await twRd(blob,p+4,p+8),0)===3){/* old front cover: replaced */}
    else if(t!==1)blocks.push({t,data:blob.slice(p+4,p+4+z)});
    p+=4+z;
  }
  com=com.filter(c=>{const k=c.split('=')[0].toUpperCase();return !rep.has(k)});
  if(f.title)com.push('TITLE='+f.title);if(f.artist)com.push('ARTIST='+f.artist);if(f.aartist)com.push('ALBUMARTIST='+f.aartist);if(f.album)com.push('ALBUM='+f.album);
  if(f.track){com.push('TRACKNUMBER='+f.track);if(f.total)com.push('TRACKTOTAL='+f.total)}
  const cs=com.map(twUtf),vb=twUtf(vendor);
  const vc=twCat([twL32(vb.length),vb,twL32(cs.length),...cs.flatMap(c=>[twL32(c.length),c])]);
  const out=[{t:4,data:vc}];
  if(f.img&&f.img.bytes.length<16000000){const m=twAsc(f.img.mime);out.push({t:6,data:twCat([twU32(3),twU32(m.length),m,twU32(0),twU32(0),twU32(0),twU32(0),twU32(0),twU32(f.img.bytes.length),f.img.bytes])})}
  const si=blocks.find(b=>b.t===0);if(!si)throw new Error('flac');
  const seq=[si,out[0],...blocks.filter(b=>b!==si),...out.slice(1)],hd=[];
  seq.forEach((b,i)=>{const z=b.data.size!=null?b.data.size:b.data.length;if(z>=16777216)throw new Error('big');hd.push(new Uint8Array([(i===seq.length-1?128:0)|b.t,z>>16&255,z>>8&255,z&255]),b.data)});
  return new Blob([twAsc('fLaC'),...hd,blob.slice(p)],{type:blob.type});
}
/* the song's file with traXz's tags written in: returns the original blob when switched off, unsupported or on any problem */
async function tagBake(s,o){
  const b=s&&s.blob;if(!b||!TB_ON())return b;
  try{
    const a=albumOf(s),f={title:((s.name||'').trim()+(featOf(s).length&&!FEAT_RE.test(s.name||'')?' (feat. '+featOf(s).join(', ')+')':'')).trim(),artist:(artOf(s)||'').trim(),aartist:((a&&a.artist)||'').trim(),album:((a&&a.name)||recOf(s)||'').trim(),track:o&&o.track,total:o&&o.total};
    const c=songCover(s).cover;
    if(typeof c==='string'&&/^data:image\/(jpeg|png);/.test(c)){try{const cb=await (await fetch(c)).blob();f.img={bytes:new Uint8Array(await cb.arrayBuffer()),mime:cb.type==='image/png'?'image/png':'image/jpeg'}}catch(_){}}
    if(!f.title&&!f.artist&&!f.aartist&&!f.album&&!f.img)return b;
    const h=await twRd(b,0,12);
    let r=b;
    if(twT4(h,4)==='ftyp')r=await twM4a(b,f);
    else if(twT4(h,0)==='fLaC')r=await twFlac(b,f);
    else if((h[0]===73&&h[1]===68&&h[2]===51)||(h[0]===255&&(h[1]&224)===224))r=await twMp3(b,f);
    return r;
  }catch(e){console.warn('tags not written',e);return b}
}
async function exportSong(s){
  if(!s.blob)return toast('Download this song from Drive first');
  const b=await tagBake(s),ext=audExt(s.blob);
  dlBlob(b,((s.name||'song').replace(/[\\/:*?"<>|]+/g,'_'))+'.'+ext);
  toast(b!==s.blob?'Song exported with tags':'Song exported')}

/* ===== export a whole album / playlist as one ZIP (stored, not re-compressed: audio does not shrink) =====
   Inside: a folder with the songs numbered in their order, an .m3u8 playlist file and the cover. */
const XZ_T=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
async function xzCrc(b){/* read in pieces so a long song is never held in memory twice */
  let c=0xffffffff;
  for(let o=0;o<b.size;o+=4194304){const u=new Uint8Array(await b.slice(o,o+4194304).arrayBuffer());for(let i=0;i<u.length;i++)c=XZ_T[(c^u[i])&255]^(c>>>8)}
  return (c^0xffffffff)>>>0}
function xzHead(len,fields){const u=new Uint8Array(len),d=new DataView(u.buffer);let p=0;for(const [n,v] of fields){if(n===2)d.setUint16(p,v,true);else d.setUint32(p,v,true);p+=n}return u}
function xzWriter(write){
  const cd=[],now=new Date(),time=(now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1),date=((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate();
  let off=0;
  const out=async x=>{await write(x);off+=x.size!==undefined?x.size:x.length};
  return {
    async add(name,blob){
      const nm=new TextEncoder().encode(name),crc=await xzCrc(blob),at=off;
      if(at+blob.size>0xfff00000)throw new Error('toobig');
      const com=[[2,20],[2,0x0800],[2,0],[2,time],[2,date],[4,crc],[4,blob.size],[4,blob.size],[2,nm.length],[2,0]];
      await out(xzHead(30,[[4,0x04034b50],...com]));await out(nm);await out(blob);
      cd.push(xzHead(46,[[4,0x02014b50],[2,20],...com,[2,0],[2,0],[2,0],[4,0],[4,at]]),nm);
    },
    async end(){
      const at=off;for(const x of cd)await out(x);
      await out(xzHead(22,[[4,0x06054b50],[2,0],[2,0],[2,cd.length/2],[2,cd.length/2],[4,off-at],[4,at],[2,0]]));
    }
  };
}
const xzName=(n,d)=>String(n||'').replace(/[\\/:*?"<>|\x00-\x1f]+/g,'_').trim().slice(0,100).replace(/[. ]+$/,'')||d;
const XZ_EXT={mpeg:'mp3',mp3:'mp3',mp4:'m4a','x-m4a':'m4a',m4a:'m4a',aac:'aac',flac:'flac','x-flac':'flac',ogg:'ogg',opus:'opus',wav:'wav','x-wav':'wav',wave:'wav',aiff:'aiff','x-aiff':'aiff','x-ms-wma':'wma',webm:'webm','x-matroska':'mka',matroska:'mka','x-caf':'caf',amr:'amr',ac3:'ac3',eac3:'ec3'};
const xzExt=b=>XZ_EXT[((b.type||'').split('/')[1]||'').split(';')[0].toLowerCase()]||'mp3';
let xzBusy=false;
function exportColl(kind,a,pick){
  if(xzBusy)return toast('An export is already running');
  const w=kind==='sel'?'selection':kind==='playlist'?'playlist':'album',list=(pick||(w==='playlist'?plSongs(a.id):albumSongs(a.id))).slice();
  if(!list.length)return toast('This '+w+' is empty');
  const have=list.filter(s=>s.blob).length,miss=list.length-have,signed=!!(CL.tok&&Date.now()<CL.exp-60000);
  if(!have&&!signed)return toast('Press Sync now first, so the songs can be downloaded from Drive');
  const mb=list.reduce((n,s)=>n+(s.blob?s.blob.size:0),0)/1048576;
  const note=!miss?'':signed?' '+miss+(miss===1?' song is':' songs are')+' in Drive only and will be downloaded first.':' '+miss+(miss===1?' song is':' songs are')+' in Drive only and will be left out. To include everything, press Sync now first.';
  openOv(`<h3>Export ${w}</h3><p class="dupn">Saves <b>${esc(a.name)}</b> (${list.length} ${list.length===1?'song':'songs'}${mb?', about '+Math.max(1,Math.round(mb))+' MB'+(miss?' on this device':''):''}) as one ZIP file.${note}</p><div class="bt"><button type="button" class="pill" id="xzn">Cancel</button><button type="button" class="pill acc" id="xzg">Export</button></div>`);
  $('#xzn').onclick=closeOv;$('#xzg').onclick=()=>xzRun(a,list,signed);
}
async function xzRun(a,list,signed){
  if(xzBusy)return;xzBusy=true;
  const title=xzName(a.name,'traXz');let file=null,done=false;
  try{
    /* where the browser can, write straight to the chosen file */
    if(window.showSaveFilePicker){try{file=await (await showSaveFilePicker({suggestedName:title+'.zip',types:[{description:'ZIP file',accept:{'application/zip':['.zip']}}]})).createWritable()}catch(e){if(e&&e.name==='AbortError')return}}
    openOv(`<h3>Exporting</h3><p class="dupn" id="xzp">Getting ready\u2026</p><div class="bt"><button type="button" class="pill" id="xzc">Cancel</button></div>`);
    const box=$('#xzp');$('#xzc').onclick=closeOv;
    const check=()=>{if(!box.isConnected)throw new Error('cancel')};/* closing the sheet in any way stops the export */
    const parts=[],zip=xzWriter(async x=>{if(file)await file.write(x);else parts.push(x)});
    const pad=Math.max(2,String(list.length).length),m3u=['#EXTM3U'];let n=0,left=0;
    for(let i=0;i<list.length;i++){
      const s=list[i];check();
      if(!s.blob&&signed){box.textContent='Downloading \u201c'+s.name+'\u201d from Drive\u2026';try{await cloudFetch(s,false)}catch(e){}check()}
      if(!s.blob){left++;continue}
      box.textContent='Adding song '+(i+1)+' of '+list.length+'\u2026';
      const who=artOf(s),fn=String(i+1).padStart(pad,'0')+' - '+xzName((who?who+' - ':'')+s.name,'song')+'.'+audExt(s.blob);
      await zip.add(title+'/'+fn,await tagBake(s,s.album&&s.album===a.id?{track:i+1,total:list.length}:undefined));n++;
      m3u.push('#EXTINF:'+(Math.round(s.dur||0)||-1)+','+((who?who+' - ':'')+s.name).replace(/[\r\n]+/g,' '),fn);
    }
    if(!n)throw new Error('none');
    check();box.textContent='Finishing\u2026';
    await zip.add(title+'/'+title+'.m3u8',new Blob([m3u.join('\n')+'\n']));
    if(typeof a.cover==='string'&&/^data:image\//.test(a.cover)){
      try{const c=await (await fetch(a.cover)).blob(),x=(c.type.split('/')[1]||'jpg').replace('jpeg','jpg').replace(/[^a-z0-9].*$/i,'');await zip.add(title+'/cover.'+x,c)}catch(e){}
    }
    await zip.end();check();
    if(file)await file.close();else dlBlob(new Blob(parts,{type:'application/zip'}),title+'.zip');
    done=true;closeOv();
    toast('Exported '+n+(n===1?' song':' songs')+(left?', '+left+' left out (not downloaded)':''));
  }catch(e){
    const m=(e&&e.message)||'';
    if(m!=='cancel'){closeOv();console.warn(e)}
    toast(m==='cancel'?'Export cancelled':m==='toobig'?'Too big for one ZIP (4 GB limit). Split it into smaller playlists.':m==='none'?'No songs could be downloaded':'Could not export. Check the free space on this device.');
  }finally{
    if(file&&!done)try{await file.abort()}catch(_){}
    xzBusy=false;
  }
}
function importBackup(){
  const f=document.createElement('input');f.type='file';f.accept='.trax,.json,application/json';
  f.onchange=async()=>{
    const file=f.files[0];if(!file)return;
    if(/\.trax$/i.test(file.name))return bkImport(file);
    try{
      const d=JSON.parse(await file.text());
      if(!d||d.app!=='traXz'||!Array.isArray(d.songs))return toast('That is not a traXz backup file');
      const keep=['blob','cover','cmedia'];
      const merge=(o,n)=>{const c={};for(const k of Object.keys(n||{}))if(bkSafeKey(k))c[k]=n[k];keep.forEach(k=>{if(o&&o[k]!==undefined)c[k]=o[k];else delete c[k]});return c};
      let upd=0,added=0;
      for(const n of d.songs){const o=songById(n.id);if(!o)continue;const m=merge(o,n);Object.assign(o,m);await put('songs',o);upd++}
      for(const [key,arr,list] of [['albums',d.albums,albums],['playlists',d.playlists,playlists]]){
        for(const n of (arr||[])){const i=list.findIndex(x=>x.id===n.id);
          if(i>=0){const m=merge(list[i],n);Object.assign(list[i],m);await put(key,list[i])}
          else{const m=merge(null,n);list.push(m);await put(key,m);added++}}}
      if(d.stats&&typeof d.stats==='object'){for(const [id,r] of Object.entries(d.stats)){const o=ST[id];ST[id]=o?{s:Math.max(o.s||0,r.s||0),n:Math.max(o.n||0,r.n||0)}:r}stSave()}
      render();
      toast('Backup imported: '+upd+' '+(upd===1?'song':'songs')+' updated'+(added?', '+added+' playlists/albums added':''));
    }catch(e){toast('Could not read that backup file')}
  };
  f.click()}
/* ===== Stats v3: the compact listening page (Settings > Manage > Stats), both interfaces. Range switch, top artist, six facts, calendar with hour and
   weekday bars, then top artists / songs / albums (tabs on narrow screens, side by side on wide ones). Artists and songs show 10 first, "Show top 20" opens 20.
   Today's totals come from the daily log (SX); All time uses the old per-song totals (ST). Artist pictures only exist in the computer interface (artImgPeek). ===== */
const SXR={r:'30',open:false,tab:'artists',na:10,ns:10,list:[],names:[]};
const SXRG=[['7','7 d'],['30','30 d'],['365','12 mo'],['0','All']];
const SXWD=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const sxHm=x=>!x?'0 min':x>=3600?String(Math.round(x/360)/10)+' h':Math.max(1,Math.round(x/60))+' min';
const sxN=n=>Number(n||0).toLocaleString('en-US');
const sxPl=n=>sxN(n)+(n===1?' play':' plays');
const sxPk=n=>typeof artImgPeek==='function'?artImgPeek(n):null;
function sxCalc(rg){
  const days=+rg,now=new Date(),t0=days?new Date(now.getFullYear(),now.getMonth(),now.getDate()-days+1).getTime():0;
  const lib=new Map(songs.map(x=>[String(x.id),x])),o={s:0,n:0,h:new Array(24).fill(0),w:new Array(7).fill(0),art:{},sng:{},alb:{},act:0,best:0,bestK:''};
  for(const k in SX.d){
    const t=new Date(k+'T00:00:00').getTime();if(t<t0)continue;const r=SX.d[k];if(!r||r.s<1)continue;
    o.act++;if(r.s>o.best){o.best=r.s;o.bestK=k}
    (r.h||[]).forEach((v,i)=>{o.h[i]+=v});o.w[(new Date(t).getDay()+6)%7]+=r.s;
    if(days)for(const id in r.k){if(!lib.has(id))continue;const e=o.sng[id]||(o.sng[id]={s:0,n:0});e.s+=r.k[id][0];e.n+=r.k[id][1]}
  }
  if(!days)for(const id in ST){if(!lib.has(id))continue;const r=ST[id];if((r.s||0)>=1||(r.n||0)>=1)o.sng[id]={s:r.s||0,n:r.n||0}}
  for(const id in o.sng){
    const s=lib.get(id),e=o.sng[id];o.s+=e.s;o.n+=e.n;
    const a=artOf(s)||'Unknown',x=o.art[a]||(o.art[a]={name:a,s:0,n:0,c:0,top:null,ts:-1});x.s+=e.s;x.n+=e.n;x.c++;if(e.s>x.ts){x.ts=e.s;x.top=s}
    const al=albumOf(s);if(al){const y=o.alb[al.id]||(o.alb[al.id]={al,s:0,n:0});y.s+=e.s;y.n+=e.n}
  }
  o.lib=lib;return o;
}
function sxStreak(){const d=new Date();d.setHours(12,0,0,0);const ok=()=>((SX.d[sxKey(d)]||{}).s||0)>=60;if(!ok())d.setDate(d.getDate()-1);let n=0;while(ok()){n++;d.setDate(d.getDate()-1)}return n}
function sxPic(name,top){
  const u=sxPk(name);
  return `<span class="sxp${u?' has':''}" data-pic="${esc(nkey(name))}">${u?`<img src="${safeImg(u)}" alt="" decoding="async">`:(top?cover(songCover(top),top.name):'')}</span>`;
}
function sxFill(name){
  const u=sxPk(name);if(!u)return;const k=nkey(name).replace(/["\\]/g,'');
  document.querySelectorAll('#sx [data-pic="'+k+'"]').forEach(n=>{if(!n.classList.contains('has')){n.innerHTML='<img src="'+safeImg(u)+'" alt="" decoding="async">';n.classList.add('has')}});
}
async function sxFetch(){
  if(typeof artImgGet!=='function'||!spConnected()||navigator.onLine===false)return;
  for(const n of SXR.names.slice()){
    if(!SXR.open)return;
    if(artImgPeek(n)!==null){sxFill(n);continue}
    const u=await artImgGet(n);if(u)sxFill(n);
    await new Promise(r=>setTimeout(r,200));
  }
}
function sxHeat(){
  const end=new Date();end.setHours(12,0,0,0);const W=26,start=new Date(end);start.setDate(end.getDate()-((end.getDay()+6)%7)-(W-1)*7);
  const cells=[];let mx=0;
  for(let i=0;i<W*7;i++){const d=new Date(start);d.setDate(start.getDate()+i);const fut=d>end,v=fut?-1:((SX.d[sxKey(d)]||{}).s||0);if(v>mx)mx=v;cells.push([d,v])}
  const lv=v=>v<=0?0:Math.min(4,1+Math.floor(v/mx*3.999));
  return `<div class="sxheat" role="img" aria-label="Calendar of daily listening for the last 6 months">${cells.map(([d,v])=>v<0?'<i class="fu"></i>':`<i class="l${lv(v)}" title="${esc(d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})+': '+(v>0?sxHm(v):'nothing played'))}"></i>`).join('')}</div>`;
}
function sxBars(arr,lab,wd){
  const mx=Math.max(...arr,1),pk=arr.indexOf(Math.max(...arr));
  return `<div class="sxbars" role="img" aria-label="${wd?'Listening by weekday':'Listening by hour of the day'}">${arr.map((v,i)=>`<i class="${v>0&&i===pk?'pk':''}" style="--v:${v/mx}" title="${esc(lab(i)+': '+sxHm(v))}"></i>`).join('')}</div>`;
}
function sxHtml(){
  const o=sxCalc(SXR.r);
  const arts=Object.values(o.art).filter(a=>a.name!=='Unknown').sort((a,b)=>b.s-a.s||b.n-a.n),
        sng=Object.entries(o.sng).map(([id,e])=>({s:o.lib.get(id),e})).sort((a,b)=>b.e.s-a.e.s||b.e.n-a.e.n),
        albs=Object.values(o.alb).sort((a,b)=>b.s-a.s);
  const seg=`<div class="sxseg" role="group" aria-label="Time range">${SXRG.map(x=>`<button type="button" data-sx="rg" data-v="${x[0]}" aria-pressed="${x[0]===SXR.r}" class="${x[0]===SXR.r?'on':''}">${x[1]}</button>`).join('')}</div>`;
  let h=`<div class="sxw"><div class="sxbar"><button type="button" class="ib sxx" data-sx="close" aria-label="Close stats">${ic('down',28)}</button><h1>Stats</h1>${seg}</div>`;
  SXR.names=[];SXR.list=[];
  if(!o.s&&!o.n)return h+`<p class="sxempty">Nothing played yet</p></div>`;
  const t=arts[0];
  if(t){SXR.names.push(t.name);h+=`<div class="sxtop">${sxPic(t.name,t.top)}<div><small>Top artist</small><h2><button type="button" data-act="gotoart" data-art="${esc(t.name)}">${esc(t.name)}</button></h2><p>${sxHm(t.s)} · ${sxPl(t.n)}</p></div></div>`}
  const st=sxStreak(),f=(v,l)=>`<div><dt>${l}</dt><dd>${v}</dd></div>`;
  h+=`<dl class="sxf">${f(sxHm(o.s),'Listened')}${f(sxN(o.n),'Plays')}${f(sxN(sng.length),'Songs')}${f(sxN(Object.keys(o.art).length),'Artists')}${f(st?st+' d':'0','Streak')}${f(o.best?sxHm(o.best):'-','Best day')}</dl>`;
  const hsum=o.h.reduce((a,b)=>a+b,0);
  h+=`<section class="sxc"><div class="sxhd"><h3>When you listen</h3>${hsum>0?`<span>Peak ${String(o.h.indexOf(Math.max(...o.h))).padStart(2,'0')}:00 · ${SXWD[o.w.indexOf(Math.max(...o.w))]}</span>`:''}</div><div class="sxact"><div>${sxHeat()}</div>`;
  if(hsum>0)h+=`<div class="sxtwo"><div>${sxBars(o.h,i=>String(i).padStart(2,'0')+':00',0)}<div class="sxax"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div><div>${sxBars(o.w,i=>SXWD[i],1)}<div class="sxax wd">${SXWD.map(x=>`<span>${x[0]}</span>`).join('')}</div></div></div>`;
  h+=`</div></section>`;
  h+=`<div class="sxtabs" role="tablist">${[['artists','Artists'],['songs','Songs'],['albums','Albums']].map(x=>`<button type="button" role="tab" data-sx="tab" data-v="${x[0]}" aria-selected="${SXR.tab===x[0]}" class="${SXR.tab===x[0]?'on':''}">${x[1]}</button>`).join('')}</div><div class="sxbody">`;
  const more=(k,n,len)=>len>n&&n<20?`<button type="button" class="sxmore" data-sx="more" data-k="${k}">Show top ${Math.min(len,20)}</button>`:'';
  const pn=(k,title,body,cls)=>`<section class="sxc sxpn${SXR.tab===k?'':' hide'}${cls||''}"><div class="sxhd"><h3>${title}</h3></div>${body}</section>`;
  const na=Math.min(SXR.na,arts.length),ma=arts[0]?arts[0].s:1;
  h+=pn('artists','Top artists',arts.slice(0,na).map((a,i)=>{SXR.names.push(a.name);return `<button type="button" class="sxr" data-act="gotoart" data-art="${esc(a.name)}"><span class="sxk">${i+1}</span>${sxPic(a.name,a.top)}<span class="sxt"><b>${esc(a.name)}</b><span>${a.c} ${a.c===1?'song':'songs'} · ${sxPl(a.n)}</span><u style="--v:${a.s/ma}"></u></span><span class="sxv">${sxHm(a.s)}</span></button>`}).join('')+more('na',na,arts.length));
  const ns=Math.min(SXR.ns,sng.length),ms=sng[0]?sng[0].e.s:1;
  sng.slice(0,20).forEach(x=>SXR.list.push(x.s.id));
  h+=pn('songs','Top songs',sng.slice(0,ns).map((x,i)=>`<button type="button" class="sxr" data-sx="play" data-i="${i}"><span class="sxk">${i+1}</span><span class="sxp sq has">${cover(songCover(x.s),x.s.name)}</span><span class="sxt"><b>${esc(x.s.name)}</b><span>${esc(artOf(x.s)||'Unknown artist')} · ${sxPl(x.e.n)}</span><u style="--v:${x.e.s/ms}"></u></span><span class="sxv">${sxHm(x.e.s)}</span></button>`).join('')+more('ns',ns,sng.length));
  if(albs.length){const mb=albs[0].s;h+=pn('albums','Top albums',`<div class="sxal">${albs.slice(0,12).map((x,i)=>`<button type="button" class="sxr" data-act="gotoalb" data-alb="${esc(x.al.id)}"><span class="sxk">${i+1}</span><span class="sxp sq has">${cover(x.al,x.al.name)}</span><span class="sxt"><b>${esc(x.al.name)}</b><span>${esc(x.al.artist||'')}</span><u style="--v:${x.s/mb}"></u></span><span class="sxv">${sxHm(x.s)}</span></button>`).join('')}</div>`,' wide')}
  return h+`</div></div>`;
}
function sxPaint(){const el=$('#sx');if(!el)return;const y=el.scrollTop;el.innerHTML=sxHtml();el.scrollTop=y}
function sxClick(e){
  const b=e.target.closest('[data-sx],[data-act]');if(!b)return;const a=b.dataset.sx;
  if(a==='close')return sxClose();
  if(a==='rg'){SXR.r=b.dataset.v;SXR.na=SXR.ns=10;sxPaint();sxFetch();return}
  if(a==='tab'){SXR.tab=b.dataset.v;sxPaint();sxFetch();return}
  if(a==='more'){SXR[b.dataset.k]=20;sxPaint();sxFetch();return}
  if(a==='play'){const id=SXR.list[+b.dataset.i];if(id!==undefined)playSong(id,SXR.list.slice());return}
  if(b.dataset.act==='gotoart'||b.dataset.act==='gotoalb')sxClose();/* the app's own handler then opens the page */
}
function sxOpen(){
  let el=$('#sx');
  if(!el){el=document.createElement('div');el.id='sx';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Listening stats');el.addEventListener('click',sxClick);$('#app').appendChild(el)}
  document.documentElement.classList.add('sxon');SXR.open=true;SXR.na=SXR.ns=10;sxPaint();el.classList.add('open');el.scrollTop=0;
  an(el,[{transform:'translateY(100%)'},{transform:'none'}],{duration:430,easing:EASE_OUT});
  sxFetch();
  try{el.querySelector('.sxx').focus({preventScroll:true})}catch(e){}
}
function sxClose(){
  const el=$('#sx');if(!el||!SXR.open)return;SXR.open=false;
  const a=an(el,[{transform:'none'},{transform:'translateY(100%)'}],{duration:320,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
  const fin=()=>{el.classList.remove('open');document.documentElement.classList.remove('sxon')};
  if(a)a.onfinish=()=>{fin();a.cancel()};else fin();
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&SXR.open&&!$('#ov').classList.contains('open')){e.stopPropagation();sxClose()}},true);
function statsSheet(){sxOpen()}
/* ===== Smart playlists: Rotation. Songs you play often fill it automatically; recent plays count more, so it drifts over time ===== */
const ROTID='__rot',ROT_HALF=14/* days until a play counts half as much */,ROT_MAX=50,ROT_IN=2.5/* score to get in */,ROT_STAY=1.5/* score to stay in (lower, so songs do not flicker) */,ROT_KEEP=90,ROT_CAP=40;
let rotOn=LS('tracks-smart')==='1',rotT=null,rotPlays={},rotIds=[];
try{rotPlays=JSON.parse(LS('tracks-plays')||'{}')||{}}catch(e){rotPlays={}}
try{rotIds=JSON.parse(LS('tracks-rot')||'[]')||[]}catch(e){rotIds=[]}
/* SVG covers: ' ( ) ! * must be percent-encoded too, or safeImg() refuses the data URI and the cover never shows */
const svgUri=x=>'data:image/svg+xml,'+encodeURIComponent(x).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
const ROT_COVER=svgUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#ff7a3d'/><stop offset='.55' stop-color='#e8386d'/><stop offset='1' stop-color='#6d3bd6'/></linearGradient><radialGradient id='r' cx='.3' cy='.2' r='.9'><stop offset='0' stop-color='#fff' stop-opacity='.28'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></radialGradient></defs><rect width='200' height='200' fill='url(#g)'/><rect width='200' height='200' fill='url(#r)'/><g fill='none' stroke='#fff' stroke-width='11' stroke-linecap='round'><path d='M52 100a48 48 0 0 1 82-34' opacity='.95'/><path d='M148 100a48 48 0 0 1-82 34' opacity='.95'/></g><path d='M138 38l4 36-34-8z' fill='#fff'/><path d='M62 162l-4-36 34 8z' fill='#fff'/><path d='M90 82v36l30-18z' fill='#fff'/></svg>");
const ROT={id:ROTID,name:'Rotation',cover:ROT_COVER,desc:'Your most played songs lately. It updates itself as your listening changes.',sys:true,songs:rotIds.slice()};
function plGet(id){return id===ROTID?(rotOn?ROT:null):id===LIKEID?(LIKE.on?(LIKEPL.songs=likedIds(),LIKEPL):null):playlists.find(x=>x.id===id)}
const rotSave=()=>LS('tracks-plays',JSON.stringify(rotPlays));
/* plays are logged even while the setting is off, so Rotation is already accurate when it is switched on */
function rotLog(id){
  if(!id)return;
  const a=rotPlays[id]||(rotPlays[id]=[]);a.push(Date.now());if(a.length>ROT_CAP)a.splice(0,a.length-ROT_CAP);
  clearTimeout(rotT);rotT=setTimeout(()=>{rotSave();rotBuild()},4000);
}
function rotBuild(){
  if(!songs.length)return;/* library not loaded yet: do not prune anything */
  const now=Date.now(),have=new Set(songs.map(x=>x.id)),cut=now-ROT_KEEP*864e5,prev=new Set(rotIds),sc=[];
  for(const id of Object.keys(rotPlays)){
    const a=rotPlays[id].filter(t=>t>cut);
    if(!a.length||!have.has(id)){delete rotPlays[id];continue}
    rotPlays[id]=a;
    let v=0;for(const t of a)v+=Math.pow(.5,(now-t)/864e5/ROT_HALF);
    if(v>=(prev.has(id)?ROT_STAY:ROT_IN))sc.push([id,v]);
  }
  sc.sort((x,y)=>y[1]-x[1]);
  const next=sc.slice(0,ROT_MAX).map(x=>x[0]);
  if(JSON.stringify(next)!==JSON.stringify(rotIds)){rotIds=next;LS('tracks-rot',JSON.stringify(rotIds))}
  ROT.songs=rotIds.slice();
}
function rotSet(on){
  if(on===rotOn)return;
  rotOn=on;LS('tracks-smart',on?'1':null);
  if(on)rotBuild();else if(view.pl===ROTID)view.pl=null;
  if(view.tab==='playlists')render();
  toast(on?'Rotation playlist is on':'Smart playlists are off');
}
function rotCard(){const n=ROT.songs.length;return `<div class="acard"><button class="card" data-act="openpl" data-id="${ROTID}">${plCover(ROT)}<b>Rotation</b><span>${n} ${n===1?'song':'songs'} \u00b7 Auto</span></button></div>`}
setInterval(()=>{if(rotOn)rotBuild()},3600000);
addEventListener('pagehide',rotSave);
document.addEventListener('visibilitychange',()=>{if(document.hidden)rotSave();else if(rotOn){rotBuild();if(view.tab==='playlists'&&!view.pl&&!$('#ov').classList.contains('open'))render()}});
/* ===== Liked songs. A liked song carries s.liked (the time it was liked) on the song itself, so it is saved, backed up and synced to Drive like every other song detail.
   The Liked Songs playlist is built from those songs (newest like first). The Settings switch only shows or hides the hearts and the playlist; likes are never deleted by it. ===== */
ICON.heart='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
ICON.heartO='M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z';
ICON.likeOff='M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z';
ICON.likeOn='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z';
const LIKEID='__liked';
var LIKE={on:LS('tracks-like')!=='0'};/* on unless switched off in Settings */
document.documentElement.dataset.like=LIKE.on?'on':'off';
const LIKED_COVER=svgUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#7c4dff'/><stop offset='.55' stop-color='#c04df0'/><stop offset='1' stop-color='#ff4d8d'/></linearGradient><radialGradient id='r' cx='.3' cy='.2' r='.9'><stop offset='0' stop-color='#fff' stop-opacity='.28'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></radialGradient></defs><rect width='200' height='200' fill='url(#g)'/><rect width='200' height='200' fill='url(#r)'/><path fill='#fff' transform='translate(46 46) scale(4.5)' d='"+ICON.heart+"'/></svg>");
const LIKEPL={id:LIKEID,name:'Liked Songs',cover:LIKED_COVER,desc:'Songs you have liked, newest first.',sys:true,songs:[]};
const likedIds=()=>songs.filter(s=>s.liked).sort((a,b)=>b.liked-a.liked).map(s=>s.id);
const likeBtn=s=>{const on=!!(s&&s.liked);return `<button class="ib lk${on?' on':''}" data-act="like" data-i="${on?1:0}" aria-pressed="${on}" aria-label="Like" title="${on?'Remove from Liked Songs':'Add to Liked Songs'}">${ic(on?'likeOn':'likeOff',22)}</button>`};
/* small filled heart in song rows (tap to like or unlike); hidden while selecting */
const likeBadgeHtml=s=>LIKE&&LIKE.on&&!selMode?`<button type="button" class="lkb${s.liked?' on':''}" data-act="like" data-id="${s.id}" aria-pressed="${!!s.liked}" aria-label="Like ${esc(s.name)}" title="${s.liked?'Remove from Liked Songs':'Add to Liked Songs'}">${ic(s.liked?'likeOn':'likeOff',18)}</button>`:'';
function likedCard(){const n=likedIds().length;return `<div class="acard"><button class="card" data-act="openpl" data-id="${LIKEID}">${plCover(LIKEPL)}<b>Liked Songs</b><span>${n} ${n===1?'song':'songs'}</span></button></div>`}
/* make every heart button (mini player, big player, side player bar) match the song that is playing */
function likePaint(){
  if(!LIKE)return;
  document.documentElement.dataset.like=LIKE.on?'on':'off';
  const s=songById(cur),on=!!(s&&s.liked);
  document.querySelectorAll('.one').forEach(b=>b.classList.toggle('on',on&&LIKE.on));
  document.querySelectorAll('.lk').forEach(b=>{
    b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label','Like');b.title=on?'Remove from Liked Songs':'Add to Liked Songs';
    const k=on?'1':'0';if(b.dataset.i!==k){b.dataset.i=k;b.innerHTML=ic(on?'likeOn':'likeOff',22)}
  });
}
function likeRows(id){
  const s=songById(id);if(!s)return;
  document.querySelectorAll('#main .row[data-id="'+id+'"] .d').forEach(d=>{const o=d.querySelector('.lkb');if(o)o.remove();const h=likeBadgeHtml(s);if(h)d.insertAdjacentHTML('afterbegin',h)});
}
async function toggleLike(id){
  if(!LIKE.on||!id)return;
  const s=songById(id);if(!s)return;
  const on=!s.liked;
  if(on)s.liked=Date.now();else delete s.liked;
  likePaint();likeRows(id);
  if(on&&id===cur)document.querySelectorAll('.lk svg').forEach(pop);
  toast(on?'Added to Liked Songs':'Removed from Liked Songs');
  await put('songs',s);/* stamps s.mod, so Drive sync picks the newest change */
  if(view.tab==='playlists'&&(!view.pl||view.pl===LIKEID))render();
}
function likeSet(on){
  if(on===LIKE.on)return;
  LIKE.on=on;LS('tracks-like',on?'1':'0');
  if(!on&&view.pl===LIKEID)view.pl=null;
  likePaint();render();
  toast(on?'Liked Songs is on':'Liked Songs is off. Your likes are kept.');
}

/* ===== One button for like / add to album / add to playlist. Switch: Settings > Playback > Player buttons.
   The button opens a small menu (role=menu): arrow keys / Home / End move, Enter or Space picks, Escape closes and gives focus back. ===== */
ICON.likeadd='M12.81 2.62 c-1.29 0 -2.52 0.6 -3.33 1.55 C8.67 3.22 7.44 2.62 6.15 2.62 3.87 2.62 2.08 4.41 2.08 6.69 c0 2.8 2.52 5.08 6.33 8.54 L9.48 16.2 l1.07 -0.98 C14.36 11.77 16.88 9.49 16.88 6.69 16.88 4.41 15.09 2.62 12.81 2.62zm-3.26 11.51 l-0.07 0.07 -0.07 -0.07 C5.88 10.94 3.56 8.83 3.56 6.69 3.56 5.21 4.67 4.1 6.15 4.1 c1.14 0 2.25 0.73 2.64 1.75 h1.38 C10.56 4.83 11.67 4.1 12.81 4.1 c1.48 0 2.59 1.11 2.59 2.59 0 2.14 -2.32 4.25 -5.85 7.44zM18 13.5h2v3.5h3.5v2H20v3.5h-2V19h-3.5v-2H18z';/* heart with a plus: unique, not confusable with the queue icon */
var ONE={on:LS('tracks-one')!=='0'};
document.documentElement.dataset.one=ONE.on?'on':'off';
const oneBtn=()=>{const c=songById(cur),l=!!(LIKE.on&&c&&c.liked);return `<button type="button" class="ib one${l?' on':''}" data-act="one" aria-haspopup="menu" aria-expanded="false" aria-label="Like or add to album or playlist" title="Like, add to album or playlist">${ic('likeadd',22)}</button>`};
let ONEM=null;
function oneClose(back){
  const m=ONEM;if(!m)return;ONEM=null;
  document.removeEventListener('pointerdown',m.pd,true);document.removeEventListener('keydown',m.kd,true);removeEventListener('resize',m.cl);
  menuOut(m.el);m.btn.setAttribute('aria-expanded','false');
  if(back&&m.btn.isConnected)try{m.btn.focus({preventScroll:true})}catch(_){}
}
function oneOpen(btn){
  const was=ONEM&&ONEM.btn===btn;oneClose(false);if(was){btn.focus();return}
  const id=cur,sg=id&&songById(id);if(!sg)return;
  const it=[];
  if(LIKE.on)it.push({k:'like',t:sg.liked?'Remove from Liked Songs':'Add to Liked Songs',i:sg.liked?'likeOn':'likeOff'});
  it.push({k:'album',t:'Add to album',i:'album'},{k:'pl',t:'Add to playlist',i:'plist'});
  const el=document.createElement('div');el.className='onem';el.setAttribute('role','menu');el.setAttribute('aria-label','Like or add '+sg.name);
  el.innerHTML=it.map(x=>`<button type="button" class="onei" role="menuitem" tabindex="-1" data-k="${x.k}">${ic(x.i,20)}<span>${esc(x.t)}</span></button>`).join('');
  document.body.appendChild(el);
  const r=btn.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;
  el.style.left=Math.max(8,Math.min(r.left+r.width/2-w/2,innerWidth-w-8))+'px';
  el.style.top=Math.max(8,r.top-h-8>=8?r.top-h-8:Math.min(r.bottom+8,innerHeight-h-8))+'px';
  btn.setAttribute('aria-expanded','true');
  menuIn(el,r.left+r.width/2-parseFloat(el.style.left),parseFloat(el.style.top)<r.top?h:0,'.onei');
  const items=[...el.querySelectorAll('.onei')];
  const m=ONEM={btn,el,
    pd:e=>{if(!el.contains(e.target)&&!btn.contains(e.target))oneClose(false)},
    kd:e=>{
      e.stopPropagation();/* player shortcuts (space = play / pause) must not fire while the menu is open */
      const i=items.indexOf(document.activeElement),k=e.key;
      if(k==='Escape'){e.preventDefault();oneClose(true)}
      else if(k==='ArrowDown'||k==='ArrowUp'||k==='Home'||k==='End'){
        e.preventDefault();
        const n=k==='Home'?0:k==='End'?items.length-1:i<0?(k==='ArrowDown'?0:items.length-1):(i+(k==='ArrowDown'?1:-1)+items.length)%items.length;
        items[n].focus();
      }else if(k==='Tab')oneClose(true);
    },
    cl:()=>oneClose(false)};
  document.addEventListener('pointerdown',m.pd,true);document.addEventListener('keydown',m.kd,true);addEventListener('resize',m.cl);
  el.addEventListener('click',async e=>{
    const b=e.target.closest('.onei');if(!b)return;e.stopPropagation();
    const k=b.dataset.k,s2=songById(id);oneClose(true);/* focus goes back to the button first, so the next sheet hands it back when it closes */
    if(!s2)return;
    if(k==='like')await toggleLike(id);
    else if(k==='album'){await moveSong(s2);render()}
    else if(k==='pl'){await addToPlaylist([id]);render()}
  });
  if(!PERF.f.ui&&!RM.matches)an(el,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:140,easing:EASE_OUT});
  items[0].focus();
}
function oneSet(on){
  if(on===ONE.on)return;
  ONE.on=on;LS('tracks-one',on?'1':'0');document.documentElement.dataset.one=on?'on':'off';oneClose(false);
  toast(on?'Like and add buttons are now one button':'Like and add buttons are shown separately');
}
{const _rm=renderMini;renderMini=function(){const r=_rm.apply(this,arguments);likePaint();return r}}
const _cs=cloudSheet;cloudSheet=function(){_cs.apply(this,arguments);cloudQuota()};
async function cloudQuota(){
  const B=x=>x>=1e9?(x/1e9).toFixed(1)+' GB':Math.round(x/1e6)+' MB';let h='';
  try{if(LS('tracks-cloud')&&CL.tok&&navigator.onLine){const r=await fetch('https://www.googleapis.com/drive/v3/about?fields=storageQuota',{headers:{Authorization:'Bearer '+CL.tok}});
    if(r.ok){const q=(await r.json()).storageQuota,l=+q.limit,u=+q.usage;h+=l?`Drive: ${(u/l*100).toFixed(1)}% used, ${B(l-u)} left of ${B(l)}`:`Drive: ${B(u)} used`}}}catch(e){}
  try{const q=await navigator.storage.estimate();if(q.quota)h+=(h?'<br>':'')+`This device: ${(q.usage/q.quota*100).toFixed(1)}% used, ${B(q.quota-q.usage)} left`}catch(e){}
  const e=$('#cdv');if(h&&e&&!$('#cqt'))e.insertAdjacentHTML('afterend',`<span id="cqt">${h}</span>`)}

/* ===== backup file (.trax), storage protection, duplicate finder, shared files, app update ===== */
{const st=document.createElement('style');st.textContent='#gear.swu{outline:2px solid rgb(var(--ac));outline-offset:-3px;border-radius:50%}';document.head.appendChild(st)}
const bkSafeKey=k=>k!=='__proto__'&&k!=='constructor'&&k!=='prototype';
const BK_MAGIC='TRAXBK1\n',BK_STORES=['songs','albums','folders','playlists','pfolders','lyrics'],BK_SKIP=/^tracks-(tok|cid|cloud|dirty|tomb|last|reup|perf|perf-c|mf)$/;
const bkAll=async n=>(await tx(n,'readonly',s=>s.getAll()))||[];
/* layout: magic | raw files | JSON index | 16-digit index length. Files are never loaded into memory, so big libraries work. */
async function bkExport(withAudio){
  const name='traXz-backup-'+new Date().toISOString().slice(0,10)+(withAudio?'':'-small')+'.trax';
  let w=null;
  if(window.showSaveFilePicker){try{w=await (await showSaveFilePicker({suggestedName:name,types:[{description:'traXz backup',accept:{'application/octet-stream':['.trax']}}]})).createWritable()}catch(e){if(e&&e.name==='AbortError')return}}
  try{
    toast('Preparing backup\u2026');
    const parts=[BK_MAGIC];let off=BK_MAGIC.length;
    const add=b=>{const o=off;parts.push(b);off+=b.size;return [o,b.size]};
    const pack=(v,d)=>{
      if(v instanceof Blob)return {$b:add(v),t:v.type};
      if(Array.isArray(v))return v.map(x=>pack(x,d+1));
      if(v&&typeof v==='object'&&d<4&&Object.getPrototypeOf(v)===Object.prototype){const o={};for(const k in v)o[k]=pack(v[k],d+1);return o}
      return v};
    const data={app:'traXz',kind:'full',v:2,date:new Date().toISOString(),audio:!!withAudio,stores:{},ls:{}};
    for(const n of BK_STORES)data.stores[n]=(await bkAll(n)).map(r=>{if(n==='songs'){r=Object.assign({},r);delete r.orig;if(!withAudio)delete r.blob}return pack(r,0)});
    for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^tracks-/.test(k)&&!BK_SKIP.test(k))data.ls[k]=localStorage.getItem(k)}
    const idx=new Blob([JSON.stringify(data)]);parts.push(idx,String(idx.size).padStart(16,'0'));
    if(w){for(const p of parts)await w.write(p);await w.close()}else dlBlob(new Blob(parts,{type:'application/octet-stream'}),name);
    toast(withAudio?'Full backup saved':'Small backup saved (no songs)');
  }catch(e){try{w&&await w.abort()}catch(_){}toast('Could not save the backup. For big libraries try the small backup plus Google Drive.')}
}
async function bkImport(file){
  try{
    if(await file.slice(0,BK_MAGIC.length).text()!==BK_MAGIC)return toast('That is not a traXz backup file');
    const n=+(await file.slice(-16).text()),end=file.size-16;if(!(n>0&&n<end))return toast('That backup file looks damaged');
    const d=JSON.parse(await file.slice(end-n,end).text());
    toast('Restoring\u2026');
    const un=v=>{if(Array.isArray(v))return v.map(un);if(v&&typeof v==='object'){if(v.$b)return file.slice(v.$b[0],v.$b[0]+v.$b[1],v.t||'');const r={};for(const k in v)if(bkSafeKey(k))r[k]=un(v[k]);return r}return v};
    const tm=tomb();let added=0;
    for(const n2 of BK_STORES){
      const have=new Map((await bkAll(n2)).map(r=>[r.id,r]));
      for(const r0 of d.stores[n2]||[]){
        const r=un(r0),o=have.get(r.id);
        if(o){if((r.mod||0)<=(o.mod||0))continue;if(n2==='songs'&&!r.blob&&o.blob)r.blob=o.blob}
        await tx(n2,'readwrite',s=>s.put(r));delete tm[n2+':'+r.id];added++}}
    LS('tracks-tomb',JSON.stringify(tm));
    for(const k in d.ls||{}){
      if(BK_SKIP.test(k)||!/^tracks-/.test(k)||typeof d.ls[k]!=='string'||d.ls[k].length>5e6)continue;/* only this app's own settings, only text */
      if(k==='tracks-stx'){try{const a=JSON.parse(LS(k)||'null')||{d:{}},b=JSON.parse(d.ls[k]);for(const day in b.d){const x=a.d[day];if(!x||(b.d[day].s||0)>(x.s||0))a.d[day]=b.d[day]}const t=Math.min(a.t0||Infinity,b.t0||Infinity);a.t0=isFinite(t)?t:0;a.v=1;LS(k,JSON.stringify(a));SX.d=a.d;SX.t0=a.t0}catch(_){}}
      else if(k==='tracks-stats'){try{const a=JSON.parse(LS(k)||'{}'),b=JSON.parse(d.ls[k]);for(const i in b){const x=a[i];a[i]=x?{s:Math.max(x.s||0,b[i].s||0),n:Math.max(x.n||0,b[i].n||0)}:b[i]}LS(k,JSON.stringify(a))}catch(_){}}
      else if(LS(k)===null)LS(k,d.ls[k])}
    cloudDirty();toast('Restored '+added+' items. Reloading\u2026');setTimeout(()=>location.reload(),1400);
  }catch(e){console.warn(e);toast('Could not restore that backup file')}
}
/* storage protection */
async function stoPaint(){
  const a=$('#stos'),b=$('#stov');if(!a||!navigator.storage||!navigator.storage.persisted){if(a)a.textContent='Not supported in this browser';return}
  try{const p=await navigator.storage.persisted(),q=navigator.storage.estimate?await navigator.storage.estimate():{};
    const u=q.quota?' ('+fmtSize(q.usage||0)+' used)':'';
    a.textContent=p?'Protected from automatic clearing.'+u:'Not protected. Click to protect your songs.'+u;
    b.textContent=p?'On':'Off'}catch(e){a.textContent='Could not check'}
}
async function stoAsk(){
  try{if(await navigator.storage.persisted()){toast('Already protected');return}
    const ok=navigator.storage.persist&&await navigator.storage.persist();
    toast(ok?'Library is now protected':'The browser said no. Installing the app to your home screen usually helps.')}catch(e){}
  stoPaint()}
/* duplicate finder */
function dupGroups(){
  const par={},f=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x},un=(a,b)=>{par[f(a)]=f(b)};
  const bySize={},byT={},pc={};
  for(const p of playlists)for(const i of p.songs||[])pc[i]=(pc[i]||0)+1;
  for(const s of songs)par[s.id]=s.id;
  for(const s of songs){
    if(s.blob&&s.blob.size>0){const k=s.blob.size+':'+Math.round(s.dur||0);if(bySize[k]!==undefined)un(bySize[k],s.id);else bySize[k]=s.id}
    const t=tkey(s.name);
    if(t){const k=t+'|'+nkey(artOf(s)),a=byT[k]||(byT[k]=[]);for(const o of a)if(!(s.dur&&o.dur)||Math.abs(s.dur-o.dur)<=4)un(o.id,s.id);a.push(s)}}
  const g={};for(const s of songs)(g[f(s.id)]||(g[f(s.id)]=[])).push(s);
  const sc=s=>[s.blob?1:0,((ST[s.id]&&ST[s.id].n)||0)+(pc[s.id]||0)+(s.liked?1:0),s.blob?s.blob.size:0];
  return Object.values(g).filter(a=>a.length>1).map(a=>a.sort((x,y)=>{const p=sc(x),q=sc(y);return q[0]-p[0]||q[1]-p[1]||q[2]-p[2]})).sort((a,b)=>tkey(a[0].name).localeCompare(tkey(b[0].name)));
}
async function dupMerge(k,r){
  let ch=false;
  if(!k.album&&r.album){k.album=r.album;ch=true}
  if(r.liked&&!k.liked){k.liked=r.liked;ch=true}
  if(!k.blob&&r.blob){k.blob=r.blob;ch=true}
  if(ch)await put('songs',k);
  for(const p of playlists)if((p.songs||[]).includes(r.id)){p.songs=p.songs.map(i=>i===r.id?k.id:i).filter((i,x,a)=>a.indexOf(i)===x);await put('playlists',p)}
  const a=ST[r.id];if(a){const b=ST[k.id]||{s:0,n:0};ST[k.id]={s:(b.s||0)+(a.s||0),n:(b.n||0)+(a.n||0)};delete ST[r.id];stSave()}
  const sw=x=>x.map(i=>i===r.id?k.id:i);queue=sw(queue);upNext=sw(upNext);if(ctxCur===r.id)ctxCur=k.id;
  if(cur===r.id){au.pause();au.removeAttribute('src');cur=null;closeFull()}
  await del('songs',r.id);songs=songs.filter(s=>s.id!==r.id);
}
function dupSheet(){
  const G=dupGroups(),mm=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
  if(!G.length){openOv('<h3>Duplicate songs</h3><p style="margin:0 0 14px;color:var(--mute)">No duplicates found. Your library is clean.</p><button type="button" class="pill acc" id="dpx">Close</button>');$('#dpx').onclick=closeOv;return}
  const rows=G.map((g,gi)=>`<div style="margin:14px 0 2px;font-size:13px;font-weight:700;color:var(--mute)">${esc(g[0].name)}</div>`+g.map((s,i)=>`<label class="pk"><input type="checkbox" data-k="${gi}:${i}"${i?' checked':''}><span class="t"><b>${esc(s.name)}${i?'':' (best copy, kept)'}</b><small>${esc(artOf(s)||'Unknown artist')} \u00b7 ${s.dur?mm(s.dur)+' \u00b7 ':''}${s.blob?fmtSize(s.blob.size):'not on this device'}</small></span></label>`).join('')).join('');
  openOv(`<h3>Duplicate songs</h3><p style="margin:0 0 4px;color:var(--mute)">${G.length} ${G.length===1?'song appears':'songs appear'} more than once. Ticked copies are removed; their playlist spots, likes and play counts move to the copy you keep.</p>${rows}<div class="bt" style="margin-top:14px"><button type="button" class="pill" id="dpx">Cancel</button><button type="button" class="pill acc" id="dpr"></button></div>`);
  const boxes=()=>[...document.querySelectorAll('#ov [data-k]')],lab=()=>{const n=boxes().filter(b=>b.checked).length;$('#dpr').textContent='Remove '+n;$('#dpr').disabled=!n};
  $('#ov').onchange=lab;lab();$('#dpx').onclick=closeOv;
  $('#dpr').onclick=async()=>{
    const on=new Set(boxes().filter(b=>b.checked).map(b=>b.dataset.k));let n=0;
    for(let gi=0;gi<G.length;gi++){
      let rm=G[gi].filter((s,i)=>on.has(gi+':'+i));if(rm.length===G[gi].length)rm=rm.slice(1);
      const k=G[gi].find(s=>!rm.includes(s));for(const r of rm){await dupMerge(k,r);n++}}
    closeOv();render();toast('Removed '+n+(n===1?' duplicate':' duplicates'))};
}
/* songs shared into the app from another app (Web Share Target, see sw.js) */
async function shareIntake(){
  try{
    if(!/[?&]shared=/.test(location.search))return;
    history.replaceState(null,'',location.pathname);
    const c=await caches.open('trax-share'),fs=[];
    for(const k of await c.keys()){const r=await c.match(k),b=await r.blob();fs.push(new File([b],decodeURIComponent(r.headers.get('X-Name')||'shared.mp3'),{type:r.headers.get('Content-Type')||b.type||'audio/mpeg'}));await c.delete(k)}
    if(fs.length)await addFiles(fs);
  }catch(e){toast('Could not import the shared songs')}
}
/* ===== share a song as a link =====
   Sender: the audio (and a small cover) go to the sender's Drive as "anyone with the link can view". The link is
   <app>/?play=<audioId>[.<coverId>]&t=<title>&a=<artist>&f=<feat|feat>.
   Receiver: the app opens on a play card that streams the file straight from Drive (nothing is saved or downloaded),
   with Add song / Export song / decline (X). Reading a public Drive file needs gkey(), a Google API key limited to the Drive API. */
const SH_API='https://www.googleapis.com/drive/v3/files/',SH_KEY='tracks-shared';
const shMap=()=>{try{return JSON.parse(LS(SH_KEY)||'{}')||{}}catch(e){return{}}};
const shSave=m=>LS(SH_KEY,JSON.stringify(m));
const shSafe=n=>String(n||'song').replace(/[\\/:*?"<>|]+/g,'_').trim().slice(0,100)||'song';
const shAuthErr=e=>/reconnect|Session expired|Token expired/.test((e&&e.message)||'');
const shBase=()=>redir();
const shLink=r=>shBase()+'?play='+r.a+(r.c?'.'+r.c:'')+'&t='+encodeURIComponent(r.t||'')+(r.r?'&a='+encodeURIComponent(r.r):'')+((r.f||[]).length?'&f='+encodeURIComponent(r.f.join('|')):'');

/* ---- sender ---- */
async function shFolder(){
  let f=LS('tracks-shfid');
  if(f){try{const j=await (await gapi(DV+'/'+f+'?fields=trashed')).json();if(!j.trashed)return f}catch(e){if(shAuthErr(e))throw e}}
  const q=encodeURIComponent("name='Tracks shared' and mimeType='application/vnd.google-apps.folder' and trashed=false");
  const j=await (await gapi(DV+'?q='+q+'&fields=files(id)')).json();
  f=j.files[0]?j.files[0].id:(await (await gapi(DV,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Tracks shared',mimeType:'application/vnd.google-apps.folder'})})).json()).id;
  LS('tracks-shfid',f);return f;
}
function shPut(url,blob,type,on){return new Promise((res,rej)=>{
  const x=new XMLHttpRequest();x.open('PUT',url);x.setRequestHeader('Content-Type',type);
  x.upload.onprogress=e=>{if(on&&e.lengthComputable)on(e.loaded/e.total)};
  x.onload=()=>{if(x.status>=200&&x.status<300){try{res(JSON.parse(x.responseText).id)}catch(e){rej(new Error('Upload failed'))}}else rej(new Error('Upload '+x.status))};
  x.onerror=()=>rej(new Error('Upload failed. Check your connection'));x.send(blob)})}
async function shUp(name,blob,type,parent,on){
  type=type||'application/octet-stream';
  const r=await gapi(DU+'?uploadType=resumable&fields=id',{method:'POST',headers:{'Content-Type':'application/json','X-Upload-Content-Type':type},body:JSON.stringify({name,parents:[parent]})});
  return shPut(r.headers.get('Location'),blob,type,on);
}
const shPub=id=>gapi(DV+'/'+id+'/permissions?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:'reader',type:'anyone',allowFileDiscovery:false})});
function shCoverBlob(src){return new Promise(res=>{
  if(!src)return res(null);
  const i=new Image();
  i.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=360;const m=Math.min(i.width,i.height);c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,360,360);c.toBlob(b=>res(b),'image/jpeg',.85)}catch(e){res(null)}};
  i.onerror=()=>res(null);i.src=src})}

function shSetup(){
  openOv(`<h3>Share links need one setup step</h3><p class="dupn">People who open your link are not signed in to your Google account, so the app reads the shared song with a Google API key of your own.</p><p class="dupn">1. In Google Cloud Console, open the project that has your OAuth client ID and make sure the Google Drive API is enabled.<br>2. Credentials, Create credentials, API key. Under API restrictions pick Google Drive API, and under Website restrictions add <b style="word-break:break-all">${esc(location.origin)}/*</b><br>3. Paste the key here.</p><input type="text" id="gki2" placeholder="Google API key" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-bottom:8px"><div class="bt"><button type="button" class="pill" id="shx">Close</button><button type="button" class="pill acc" id="shs">Save key</button></div>`);
  $('#shx').onclick=closeOv;
  $('#shs').onclick=()=>{const v=$('#gki2').value.trim();if(v.length<20)return toast('Paste the API key first');LS('tracks-gkey',v);closeOv();toast('API key saved. Try sharing again.')};
}
async function shareSong(s){
  if(!s.blob)return toast('Download this song from Drive first');
  if(!gkey())return shSetup();
  if(!LS('tracks-cloud')){toast('Connect Google Drive first');return cloudSheet()}
  const r=shMap()[s.id];
  if(r&&r.sz===s.blob.size)return shareSheet(s,r);
  openOv(`<h3>Share song</h3><p class="dupn">This uploads <b>${esc(s.name)}</b> to your Google Drive and lets anyone with the link play it in traXz. They can add it to their library or export it. You can stop sharing at any time.</p><div class="bt"><button type="button" class="pill" id="shn">Cancel</button><button type="button" class="pill acc" id="shg">Create link</button></div>`);
  $('#shn').onclick=closeOv;$('#shg').onclick=()=>shMake(s);
}
async function shMake(s){
  openOv(`<h3>Creating link</h3><p class="dupn" id="shp">Getting ready\u2026</p>`);
  const say=t=>{const e=$('#shp');if(e)e.textContent=t},ids=[];
  try{
    await token(false);
    const fo=await shFolder(),ty=s.blob.type||'audio/mpeg',ex=audExt(s.blob),nm=shSafe(s.name);
    const aid=await shUp(nm+'.'+ex,s.blob,ty,fo,p=>say('Uploading '+Math.round(p*100)+'%'));ids.push(aid);
    let cid2='';
    const cb=await shCoverBlob(s.cover||(albumOf(s)||{}).cover);
    if(cb){say('Adding the cover\u2026');cid2=await shUp(nm+'-cover.jpg',cb,'image/jpeg',fo);ids.push(cid2)}
    say('Making the link\u2026');
    for(const i of ids)await shPub(i);
    const m=shMap();m[s.id]={a:aid,c:cid2,t:s.name,r:artOf(s),f:featOf(s),sz:s.blob.size};shSave(m);
    shareSheet(s,m[s.id]);
  }catch(e){
    for(const i of ids)gapi(DV+'/'+i,{method:'DELETE'}).catch(()=>{});
    if(shAuthErr(e)){closeOv();toast('Connect Google Drive again first');cloudSheet();return}
    openOv(`<h3>Could not create the link</h3><p class="dupn">${esc((e&&e.message)||'Something went wrong')}</p><div class="bt"><button type="button" class="pill acc" id="shx">Close</button></div>`);
    $('#shx').onclick=closeOv;
  }
}
function shareSheet(s,r){
  const url=shLink(r),who=[r.r,(r.f||[]).length?'feat. '+r.f.join(', '):''].filter(Boolean).join(' ');
  openOv(`<h3>Share song</h3><p class="dupn">Anyone with this link can play <b>${esc(r.t||s.name)}</b>${who?' by '+esc(who):''} in traXz, then add it to their library or export it.</p><input type="text" id="shl" readonly value="${esc(url)}" style="margin-bottom:12px"><div class="bt"><button type="button" class="pill" id="shoff">Stop sharing</button><button type="button" class="pill" id="shcp">Copy link</button>${navigator.share?'<button type="button" class="pill acc" id="shnat">Share\u2026</button>':''}</div>`);
  const inp=$('#shl');inp.onfocus=()=>inp.select();
  $('#shcp').onclick=()=>navigator.clipboard.writeText(url).then(()=>toast('Link copied'),()=>{inp.focus();inp.select();toast('Press copy on the selected link')});
  const nat=$('#shnat');if(nat)nat.onclick=()=>navigator.share({title:r.t||s.name,text:'Listen to '+(r.t||s.name)+(who?' by '+who:''),url}).catch(()=>{});
  $('#shoff').onclick=()=>shStop(s,r);
}
async function shStop(s,r){
  try{
    for(const i of [r.a,r.c].filter(Boolean)){try{await gapi(DV+'/'+i,{method:'DELETE'})}catch(e){if(!/Drive 404/.test((e&&e.message)||''))throw e}}
  }catch(e){return toast(shAuthErr(e)?'Connect Google Drive again to stop sharing':'Could not stop sharing')}
  const m=shMap();delete m[s.id];shSave(m);closeOv();toast('Sharing stopped. The link no longer works');
}

/* ---- receiver: the play card ---- */
function shareOpen(){
  let q;try{q=new URLSearchParams(location.search)}catch(e){return}
  const p=q.get('play');if(p===null)return;
  const m=/^([\w-]{10,100})(?:\.([\w-]{10,100}))?$/.exec(p);
  const I={t:(q.get('t')||'').trim().slice(0,120)||'Shared song',a:(q.get('a')||'').trim().slice(0,120),f:(q.get('f')||'').split('|').map(x=>x.trim()).filter(Boolean).slice(0,6)};
  const url=(id,x)=>SH_API+id+'?'+(x||'')+'key='+encodeURIComponent(gkey());
  try{au.pause()}catch(e){}
  const root=document.createElement('div');root.id='shc';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Shared song');
  const a=new Audio();a.preload='metadata';
  let ext='mp3',mime='audio/mpeg',blobP=null,coverP=null,dead=false,seeking=false;
  const key=e=>{if(e.key==='Escape'){e.preventDefault();done()}};
  const done=()=>{
    dead=true;a.pause();a.removeAttribute('src');try{a.load()}catch(e){}
    document.removeEventListener('keydown',key,true);root.remove();
    try{history.replaceState(null,'',location.pathname)}catch(e){}
  };
  const bad=(t,msg)=>{
    dead=true;a.pause();
    root.innerHTML=`<div class="shk bad"><button type="button" class="ib shx" aria-label="Close">${ic('close',22)}</button><h3>${esc(t)}</h3><p class="dupn">${esc(msg)}</p><button type="button" class="pill acc" id="shbx">Close</button></div>`;
    root.querySelector('.shx').onclick=root.querySelector('#shbx').onclick=done;
  };
  document.body.appendChild(root);document.addEventListener('keydown',key,true);
  if(!m)return bad('Link not valid','This share link looks incomplete. Ask for a new one.');
  if(!gkey())return bad('Cannot open this song','This copy of the app is not set up to open shared songs yet.');
  const who=I.a+(I.f.length?(I.a?' ':'')+'feat. '+I.f.join(', '):'');
  root.innerHTML=`<div class="shk">
    <button type="button" class="ib shx" aria-label="Decline and close">${ic('close',22)}</button>
    <button type="button" class="pill acc sha" id="sha"><span>Add song</span></button>
    <div class="shcv">${cover({name:I.t})}</div>
    <button type="button" class="pill shb" id="shb"><span>Export song</span></button>
    <div class="shti"><b>${esc(I.t)}</b>${who?`<span>${esc(who)}</span>`:''}</div>
    <div class="shsk"><input type="range" class="rng" id="shsk" min="0" max="1000" value="0" aria-label="Seek"><div class="shtm"><span id="sht1">0:00</span><span id="sht2">0:00</span></div></div>
    <div class="shct"><button type="button" class="ib" id="shbk" aria-label="Back 10 seconds">${ic('prev',24)}</button><button type="button" class="ib shpl" id="shpl" aria-label="Play">${ic('play',30)}</button><button type="button" class="ib" id="shfw" aria-label="Forward 10 seconds">${ic('next',24)}</button></div>
    <div class="shvl">${ic('vol',18)}<input type="range" class="rng" id="shvl" min="0" max="100" value="100" aria-label="Volume"></div>
  </div>`;
  const g=s=>root.querySelector(s),sk=g('#shsk'),pl=g('#shpl'),vl=g('#shvl');
  const fill=el=>el.style.setProperty('--p',(el.value/el.max*100)+'%');
  const du=()=>isFinite(a.duration)?a.duration:0;
  const paint=()=>{if(!seeking&&du()){sk.value=a.currentTime/du()*1000;fill(sk)}g('#sht1').textContent=fmt(a.currentTime);g('#sht2').textContent=fmt(du())};
  a.ontimeupdate=a.onloadedmetadata=a.ondurationchange=paint;
  a.onplay=()=>{pl.innerHTML=ic('pause',30);pl.setAttribute('aria-label','Pause')};
  a.onpause=a.onended=()=>{pl.innerHTML=ic('play',30);pl.setAttribute('aria-label','Play')};
  a.onerror=()=>{if(!dead)bad('Song unavailable','This song could not be loaded. The link may have been turned off, or you may be offline.')};
  pl.onclick=()=>{if(a.paused)a.play().catch(()=>toast('Could not play this song'));else a.pause()};
  g('#shbk').onclick=()=>{a.currentTime=Math.max(0,a.currentTime-10)};
  g('#shfw').onclick=()=>{if(du())a.currentTime=Math.min(du(),a.currentTime+10)};
  sk.oninput=()=>{seeking=true;fill(sk);if(du())g('#sht1').textContent=fmt(sk.value/1000*du())};
  sk.onchange=()=>{if(du())a.currentTime=sk.value/1000*du();seeking=false};
  vl.oninput=()=>{a.volume=vl.value/100;fill(vl)};fill(sk);fill(vl);
  g('.shx').onclick=done;
  a.src=url(m[1],'alt=media&');
  /* cover and file details load in the background; the card is usable at once */
  const coverBlob=()=>coverP||(coverP=m[2]?fetch(url(m[2],'alt=media&')).then(r=>{if(!r.ok)throw 0;return r.blob()}):Promise.resolve(null));
  coverBlob().then(b=>{if(b&&!dead)g('.shcv').innerHTML=cover({cover:URL.createObjectURL(b),name:I.t})}).catch(()=>{});
  fetch(url(m[1],'fields=name,mimeType&')).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(j=>{
    const e=/\.([a-z0-9]{2,5})$/i.exec(j.name||'');if(e)ext=e[1].toLowerCase();
    mime=/^audio\//.test(j.mimeType||'')?j.mimeType:(AUD_MIME[ext]||mime);
  }).catch(c=>{if((c===404||c===403)&&!dead)bad('Song unavailable','This song is no longer shared.')});
  const blob=()=>blobP||(blobP=fetch(url(m[1],'alt=media&')).then(r=>{if(!r.ok)throw new Error('http '+r.status);return r.blob()}).catch(e=>{blobP=null;throw e}));
  const busy=(b,on,txt)=>{b.disabled=on;b.style.opacity=on?.6:'';b.querySelector('span').textContent=txt};
  g('#shb').onclick=async()=>{
    const b=g('#shb');busy(b,true,'Saving\u2026');
    try{const x=await blob();dlBlob(x,shSafe(I.t)+'.'+ext);toast('Song exported')}catch(e){toast('Could not download the song')}
    if(!dead)busy(b,false,'Export song');
  };
  g('#sha').onclick=async()=>{
    const b=g('#sha');busy(b,true,'Adding\u2026');
    let x,cv=null;
    try{x=await blob()}catch(e){busy(b,false,'Add song');return toast('Could not download the song')}
    try{const cb=await coverBlob();if(cb)cv=await makeCover(cb)}catch(e){}
    const f=new File([x],shSafe(I.t)+'.'+ext,{type:mime});
    done();/* close the card first: a duplicate question from the library has to be visible */
    const r=await addFiles([f]);
    const s=r&&r.ids&&r.ids[0]?songById(r.ids[0]):null;
    if(s){s.name=I.t;if(I.a)s.artist=I.a;if(I.f.length)s.feat=I.f;if(cv){s.cover=cv.data;s.ccol=cv.color}await put('songs',s);render()}
  };
  try{
    an(root,[{opacity:0},{opacity:1}],{duration:220,easing:'linear'});
    springIn(g('.shk'));
  }catch(e){}
  pl.focus({preventScroll:true});
}
/* ===== share an album or a playlist as a link =====
   Same Google Drive setup as Share song. Every song (and one small cover) is uploaded to "Tracks shared" as
   "anyone with the link can view", plus one tiny manifest .json that lists the songs in order. The link is
   <app>/?album=<id> or <app>/?playlist=<id>, so it stays short however long the list is.
   Receiver: the app opens a card that streams the songs from Drive. "Add album" / "Add playlist" downloads them all,
   adds them to the library in order and builds the album or playlist. Updating the link re-uses songs that did not change.
   Settings > Backup > Ongoing shares lists everything that is still shared and can stop it. */
const SA_KEY='tracks-shalb';
const saMap=()=>{try{return JSON.parse(LS(SA_KEY)||'{}')||{}}catch(e){return{}}};
const saSave=m=>LS(SA_KEY,JSON.stringify(m));
const saKind=k=>k==='p'||k==='playlist'?{k:'p',w:'playlist',list:o=>plSongs(o.id)}:{k:'a',w:'album',list:o=>albumSongs(o.id)};
const saLink=r=>shBase()+'?'+saKind(r.k).w+'='+r.m;
const saCov=(o,l)=>o.cover||l.map(s=>songCover(s).cover).find(Boolean)||null;/* a playlist without its own cover borrows the first song cover */
const saSig=(a,l)=>[a.name,a.artist||'',(a.feat||[]).join(','),saCov(a,l)?saCov(a,l).length:0].join('|')+'#'+l.map(s=>[s.id,s.blob?s.blob.size:'-',s.name,artOf(s),featOf(s).join(',')].join(':')).join('|');
/* delete Drive files; a file that is already gone (404) counts as deleted, any other failure is reported so nothing stays public by mistake */
const saDel=async ids=>{for(const i of ids.filter(Boolean)){try{await gapi(DV+'/'+i,{method:'DELETE'})}catch(e){if(!/Drive 404/.test((e&&e.message)||''))throw e}}};

/* ---- sender ---- */
async function shareColl(kind,a){
  const K=saKind(kind),list=K.list(a);
  if(!list.length)return toast('This '+K.w+' is empty');
  if(!gkey())return shSetup();
  if(!LS('tracks-cloud')){toast('Connect Google Drive first');return cloudSheet()}
  const r=saMap()[a.id];
  if(r)return saSheet(a,r);
  const mb=list.reduce((n,s)=>n+(s.blob?s.blob.size:0),0)/1048576,miss=list.filter(s=>!s.blob).length;
  openOv(`<h3>Share ${K.w}</h3><p class="dupn">This uploads the ${list.length} ${list.length===1?'song':'songs'} of <b>${esc(a.name)}</b>${mb?' (about '+Math.max(1,Math.round(mb))+' MB)':''} to your Google Drive and lets anyone with the link play the ${K.w} in traXz. They can add the whole ${K.w} to their library. You can stop sharing at any time in Settings, Backup, Ongoing shares.${miss?' '+miss+(miss===1?' song is':' songs are')+' still in Drive only and will be downloaded first.':''}</p><div class="bt"><button type="button" class="pill" id="shn">Cancel</button><button type="button" class="pill acc" id="shg">Create link</button></div>`);
  $('#shn').onclick=closeOv;$('#shg').onclick=()=>saMake(kind,a,null);
}
async function saMake(kind,a,old){
  const K=saKind(kind);
  openOv(`<h3>${old?'Updating link':'Creating link'}</h3><p class="dupn" id="shp">Getting ready\u2026</p>`);
  const say=t=>{const e=$('#shp');if(e)e.textContent=t},fresh=[];
  try{
    const list=K.list(a);
    if(!list.length)throw new Error('This '+K.w+' is empty');
    for(let i=0;i<list.length;i++)if(!list[i].blob){say('Downloading \u201c'+list[i].name+'\u201d from Drive\u2026');await cloudFetch(list[i],false)}
    await token(false);
    const fo=await shFolder(),prev=(old&&old.s)||{},keep={},tr=[];
    for(let i=0;i<list.length;i++){
      const s=list[i],p=prev[s.id],ty=s.blob.type||'audio/mpeg',ex=audExt(s.blob);
      let aid;
      if(p&&p.sz===s.blob.size)aid=p.a;/* unchanged since the last time: keep the uploaded file */
      else{
        aid=await shUp(shSafe(s.name)+'.'+ex,s.blob,ty,fo,pc=>say('Uploading song '+(i+1)+' of '+list.length+' \u00b7 '+Math.round(pc*100)+'%'));
        fresh.push(aid);say('Sharing song '+(i+1)+' of '+list.length+'\u2026');await shPub(aid);
      }
      keep[s.id]={a:aid,sz:s.blob.size,x:ex};
      tr.push({i:aid,t:s.name,a:artOf(s),f:featOf(s),d:Math.round(s.dur||0),x:ex});
    }
    const cs=saCov(a,list),ck=cs?cs.length:0;let cid2='',oldC='';
    if(old&&old.c&&old.ck===ck)cid2=old.c;
    else{
      oldC=(old&&old.c)||'';
      const cb=await shCoverBlob(cs);
      if(cb){say('Adding the cover\u2026');cid2=await shUp(shSafe(a.name)+'-cover.jpg',cb,'image/jpeg',fo);fresh.push(cid2);await shPub(cid2)}
    }
    say('Making the link\u2026');
    const man=new Blob([JSON.stringify({v:1,k:K.k,t:a.name,a:a.artist||'',f:(a.feat||[]).filter(Boolean),c:cid2,s:tr})],{type:'application/json'});
    let mid='';
    if(old){try{await dUp('share.json',man,'application/json',old.m);mid=old.m}catch(e){if(!/Drive 404/.test((e&&e.message)||''))throw e}}/* same id = same link */
    if(!mid){mid=await shUp(shSafe(a.name)+' ('+K.w+').json',man,'application/json',fo);fresh.push(mid);await shPub(mid)}
    const m=saMap();m[a.id]={k:K.k,m:mid,c:cid2,ck,s:keep,t:a.name,n:list.length,sig:saSig(a,list),ts:(old&&old.ts)||Date.now()};saSave(m);
    /* only now drop what the new list no longer needs */
    const gone=Object.keys(prev).filter(k=>!keep[k]).map(k=>prev[k].a);if(oldC)gone.push(oldC);
    try{await saDel(gone)}catch(e){}
    saSheet(a,m[a.id]);
  }catch(e){
    try{await saDel(fresh)}catch(_){}
    if(shAuthErr(e)){closeOv();toast('Connect Google Drive again first');cloudSheet();return}
    openOv(`<h3>Could not create the link</h3><p class="dupn">${esc((e&&e.message)||'Something went wrong')}</p><div class="bt"><button type="button" class="pill acc" id="shx">Close</button></div>`);
    $('#shx').onclick=closeOv;
  }
}
function saSheet(a,r){
  const K=saKind(r.k),url=saLink(r),stale=r.sig!==saSig(a,K.list(a)),who=a.artist||'';
  openOv(`<h3>Share ${K.w}</h3><p class="dupn">Anyone with this link can play <b>${esc(a.name)}</b>${who?' by '+esc(who):''} (${r.n} ${r.n===1?'song':'songs'}) in traXz, then add the whole ${K.w} to their library.${stale?' This '+K.w+' has changed since you made the link. Update it to share the new version (the link stays the same).':''}</p><input type="text" id="shl" readonly value="${esc(url)}" style="margin-bottom:12px"><div class="bt" style="flex-wrap:wrap"><button type="button" class="pill" id="shoff">Stop sharing</button>${stale?'<button type="button" class="pill" id="shup">Update</button>':''}<button type="button" class="pill" id="shcp">Copy link</button>${navigator.share?'<button type="button" class="pill acc" id="shnat">Share\u2026</button>':''}</div>`);
  const inp=$('#shl');inp.onfocus=()=>inp.select();
  $('#shcp').onclick=()=>navigator.clipboard.writeText(url).then(()=>toast('Link copied'),()=>{inp.focus();inp.select();toast('Press copy on the selected link')});
  const nat=$('#shnat');if(nat)nat.onclick=()=>navigator.share({title:a.name,text:'Listen to '+a.name+(who?' by '+who:''),url}).catch(()=>{});
  const up=$('#shup');if(up)up.onclick=()=>saMake(r.k,a,r);
  $('#shoff').onclick=async()=>{
    try{await saDrop({t:'col',id:a.id,ids:saIds(r)})}
    catch(e){return toast(shAuthErr(e)?'Connect Google Drive again to stop sharing':'Could not stop sharing')}
    closeOv();toast('Sharing stopped. The link no longer works');
  };
}
const saIds=r=>Object.values(r.s||{}).map(x=>x.a).concat([r.c,r.m]);

/* ---- Settings > Backup > Ongoing shares ---- */
function shItems(){
  const out=[],sm=shMap(),am=saMap();
  for(const id in sm){const r=sm[id],s=songById(id);out.push({t:'song',id,name:r.t||(s&&s.name)||'Song',sub:'Song'+(r.r?' \u00b7 '+r.r:''),ids:[r.a,r.c],url:shLink(r),gone:!s,open:s?()=>shareSheet(s,r):null,ts:0})}
  for(const id in am){
    const r=am[id],K=saKind(r.k),o=K.w==='playlist'?playlists.find(x=>x.id===id):albums.find(x=>x.id===id);
    out.push({t:'col',id,name:r.t||(o&&o.name)||K.w,sub:(K.w==='playlist'?'Playlist':'Album')+' \u00b7 '+r.n+(r.n===1?' song':' songs'),ids:saIds(r),url:saLink(r),gone:!o,open:o?()=>saSheet(o,r):null,ts:r.ts||0})
  }
  return out.sort((x,y)=>y.ts-x.ts);
}
const shCount=()=>Object.keys(shMap()).length+Object.keys(saMap()).length;
async function saDrop(it){/* delete the Drive files first; forget the share only when that worked */
  await saDel(it.ids);
  if(it.t==='song'){const m=shMap();delete m[it.id];shSave(m)}else{const m=saMap();delete m[it.id];saSave(m)}
}
function sharesSheet(){
  const items=shItems();
  openOv(`<div class="sth"><h3>Ongoing shares</h3><button type="button" class="pill acc" id="shdn">Back</button></div>
  <p class="dupn" style="margin:2px 2px 8px">Songs, albums and playlists you are still sharing with a link. Stopping deletes the shared copies from your Google Drive, so the link stops working. Your library is not touched.</p>
  ${items.length?`<div class="scd shl">${items.map((it,i)=>`<div class="shr" data-i="${i}"><button type="button" class="st shro" data-a="open"${it.open?'':' disabled'}><b>${esc(it.name)}</b><small>${esc(it.sub)}${it.gone?' \u00b7 removed from your library':''}</small></button><button type="button" class="pill" data-a="cp">Copy</button><button type="button" class="pill" data-a="st">Stop</button></div>`).join('')}</div><div class="bt"><button type="button" class="pill" id="shall">Stop all (${items.length})</button></div>`:`<div class="empty" style="padding:26px 8px">You are not sharing anything.<br>Use Share on a song, album or playlist to make a link.</div>`}`);
  const back=()=>{setTab='data';openSettings()};
  $('#shdn').onclick=back;
  const fail=e=>{if(shAuthErr(e)){toast('Connect Google Drive again to stop sharing');closeOv();cloudSheet()}else toast('Could not stop sharing')};
  const root=$('#ov .sheet');/* the sheet is rebuilt on every open, so this handler goes away with it */
  root.onclick=async e=>{
    const b=e.target.closest('[data-a]');if(!b)return;
    const it=items[+b.closest('.shr').dataset.i];if(!it)return;
    if(b.dataset.a==='open'){if(it.open)it.open();return}
    if(b.dataset.a==='cp')return navigator.clipboard.writeText(it.url).then(()=>toast('Link copied'),()=>toast('Could not copy the link'));
    if(b.dataset.a==='st'){
      b.disabled=true;b.textContent='Stopping\u2026';
      try{await saDrop(it)}catch(x){return fail(x)}
      toast('Sharing stopped');sharesSheet();
    }
  };
  const all=$('#shall');
  if(all)all.onclick=async()=>{
    const ok=await choose('Stop sharing everything?',[{label:'Stop all '+items.length+' shares',value:1,danger:true}]);
    if(!ok){sharesSheet();return}
    openOv(`<h3>Stopping shares</h3><p class="dupn" id="shp">Working\u2026</p>`);
    let n=0;
    for(const it of items){
      const e=$('#shp');if(e)e.textContent='Stopping '+(n+1)+' of '+items.length+'\u2026';
      try{await saDrop(it);n++}catch(x){return fail(x)}
    }
    toast('Stopped '+n+(n===1?' share':' shares'));sharesSheet();
  };
}

/* ---- receiver: the album / playlist card ---- */
function albumOpen(){
  let q;try{q=new URLSearchParams(location.search)}catch(e){return}
  const isP=q.get('playlist')!==null,p=isP?q.get('playlist'):q.get('album');if(p===null)return;
  let W=isP?'playlist':'album';
  const ID=/^[\w-]{10,100}$/,clip=(v,n)=>String(v==null?'':v).trim().slice(0,n);
  const url=(id,x)=>SH_API+id+'?'+(x||'')+'key='+encodeURIComponent(gkey());
  try{au.pause()}catch(e){}
  const root=document.createElement('div');root.id='shc';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Shared '+W);
  const a=new Audio();a.preload='none';
  let dead=false,seeking=false,I=-1,T=[],M=null,coverP=null;
  const key=e=>{if(e.key==='Escape'){e.preventDefault();done()}};
  const done=()=>{
    dead=true;a.pause();a.removeAttribute('src');try{a.load()}catch(e){}
    document.removeEventListener('keydown',key,true);root.remove();
    try{history.replaceState(null,'',location.pathname)}catch(e){}
  };
  const bad=(t,msg)=>{
    dead=true;a.pause();
    root.innerHTML=`<div class="sak bad"><button type="button" class="ib shx" aria-label="Close">${ic('close',22)}</button><h3>${esc(t)}</h3><p class="dupn">${esc(msg)}</p><button type="button" class="pill acc" id="shbx">Close</button></div>`;
    root.querySelector('.shx').onclick=root.querySelector('#shbx').onclick=done;
  };
  document.body.appendChild(root);document.addEventListener('keydown',key,true);
  if(!ID.test(p))return bad('Link not valid','This share link looks incomplete. Ask for a new one.');
  if(!gkey())return bad('Cannot open this '+W,'This copy of the app is not set up to open shared '+W+'s yet.');
  root.innerHTML=`<div class="sak bad"><button type="button" class="ib shx" aria-label="Close">${ic('close',22)}</button><h3>Opening ${W}\u2026</h3></div>`;
  root.querySelector('.shx').onclick=done;
  fetch(url(p,'alt=media&')).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(j=>{
    if(dead)return;
    const cl=v=>(Array.isArray(v)?v:[]).map(x=>clip(x,120)).filter(Boolean).slice(0,6);
    T=(Array.isArray(j&&j.s)?j.s:[]).slice(0,300).filter(x=>x&&ID.test(x.i||'')).map(x=>({i:x.i,t:clip(x.t,120)||'Song',a:clip(x.a,120),f:cl(x.f),d:+x.d||0,x:/^[a-z0-9]{2,5}$/i.test(x.x||'')?x.x.toLowerCase():'mp3'}));
    if(!T.length)throw 404;
    W=isP||(j&&j.k==='p')?'playlist':'album';
    M={k:W==='playlist'?'p':'a',t:clip(j.t,120)||'Shared '+W,a:clip(j.a,120),f:cl(j.f),c:ID.test(j.c||'')?j.c:''};
    build();
  }).catch(c=>{if(!dead)bad(c===404||c===403?(W[0].toUpperCase()+W.slice(1))+' unavailable':'Could not open the '+W,c===404||c===403?'This '+W+' is no longer shared.':'It could not be loaded. Check your connection and try again.')});

  function build(){
    const who=M.a+(M.f.length?(M.a?' ':'')+'feat. '+M.f.join(', '):''),tot=T.reduce((n,t)=>n+t.d,0),mins=Math.round(tot/60);
    root.innerHTML=`<div class="sak">
      <button type="button" class="ib shx" aria-label="Close">${ic('close',22)}</button>
      <div class="sah"><div class="sacv">${cover({name:M.t})}</div><div class="sati"><b>${esc(M.t)}</b>${who?`<span>${esc(who)}</span>`:''}<span>${T.length} ${T.length===1?'song':'songs'}${mins?' \u00b7 '+mins+' min':''}</span></div></div>
      <div class="sals">${T.map((t,i)=>`<button type="button" class="sar" data-i="${i}"><span class="san">${i+1}</span><span class="sat"><b>${esc(t.t)}</b>${t.a&&t.a!==M.a?`<i>${esc(t.a+(t.f.length?' feat. '+t.f.join(', '):''))}</i>`:''}</span><span class="sad">${t.d?fmt(t.d):''}</span></button>`).join('')}</div>
      <div class="shsk"><input type="range" class="rng" id="shsk" min="0" max="1000" value="0" aria-label="Seek"><div class="shtm"><span id="sht1">0:00</span><span id="sht2">0:00</span></div></div>
      <div class="shct"><button type="button" class="ib" id="shbk" aria-label="Previous song">${ic('prev',24)}</button><button type="button" class="ib shpl" id="shpl" aria-label="Play">${ic('play',30)}</button><button type="button" class="ib" id="shfw" aria-label="Next song">${ic('next',24)}</button></div>
      <button type="button" class="pill acc" id="saa" style="width:100%;justify-content:center;margin-top:14px"><span>Add ${W}</span></button>
    </div>`;
    const g=s=>root.querySelector(s),sk=g('#shsk'),pl=g('#shpl');
    const fill=el=>el.style.setProperty('--p',(el.value/el.max*100)+'%');
    const du=()=>isFinite(a.duration)?a.duration:0;
    const paint=()=>{if(!seeking&&du()){sk.value=a.currentTime/du()*1000;fill(sk)}g('#sht1').textContent=fmt(a.currentTime);g('#sht2').textContent=fmt(du())};
    const mark=()=>root.querySelectorAll('.sar').forEach((e,k)=>e.classList.toggle('on',k===I));
    const play=i=>{if(i<0||i>=T.length)return;I=i;a.src=url(T[i].i,'alt=media&');a.play().catch(()=>toast('Could not play this song'));mark();paint()};
    a.ontimeupdate=a.onloadedmetadata=a.ondurationchange=paint;
    a.onplay=()=>{pl.innerHTML=ic('pause',30);pl.setAttribute('aria-label','Pause')};
    a.onpause=()=>{pl.innerHTML=ic('play',30);pl.setAttribute('aria-label','Play')};
    a.onended=()=>{if(I<T.length-1)play(I+1);else{I=-1;mark()}};
    a.onerror=()=>{if(!dead&&I>=0)toast('This song could not be loaded')};
    pl.onclick=()=>{if(I<0)play(0);else if(a.paused)a.play().catch(()=>toast('Could not play this song'));else a.pause()};
    g('#shbk').onclick=()=>{if(I<0)return;if(a.currentTime>3)a.currentTime=0;else play(I-1)};
    g('#shfw').onclick=()=>{if(I<0)play(0);else play(I+1)};
    g('.sals').onclick=e=>{const r=e.target.closest('.sar');if(r)play(+r.dataset.i)};
    sk.oninput=()=>{seeking=true;fill(sk);if(du())g('#sht1').textContent=fmt(sk.value/1000*du())};
    sk.onchange=()=>{if(du())a.currentTime=sk.value/1000*du();seeking=false};
    fill(sk);g('.shx').onclick=done;
    /* the cover loads in the background */
    coverP=M.c?fetch(url(M.c,'alt=media&')).then(r=>{if(!r.ok)throw 0;return r.blob()}):Promise.resolve(null);
    coverP.then(b=>{if(b&&!dead)g('.sacv').innerHTML=cover({cover:URL.createObjectURL(b),name:M.t})}).catch(()=>{});
    const busy=(b,on,txt)=>{b.disabled=on;b.style.opacity=on?.6:'';b.querySelector('span').textContent=txt};
    g('#saa').onclick=async()=>{
      const b=g('#saa'),fs=[];busy(b,true,'Downloading\u2026');a.pause();
      try{
        for(let i=0;i<T.length;i++){
          if(dead)return;
          b.querySelector('span').textContent='Downloading '+(i+1)+' of '+T.length+'\u2026';
          const r=await fetch(url(T[i].i,'alt=media&'));if(!r.ok)throw new Error('http '+r.status);
          const bl=await r.blob();
          fs.push(new File([bl],shSafe(T[i].t)+'.'+T[i].x,{type:AUD_MIME[T[i].x]||(/^audio\//.test(bl.type)?bl.type:'audio/mpeg')}));
        }
      }catch(e){if(!dead)busy(b,false,'Add '+W);return toast('Could not download the '+W)}
      let cv=null;try{const cb=await coverP;if(cb)cv=await makeCover(cb)}catch(e){}
      done();/* close the card first: a duplicate question from the library has to be visible */
      saImport(M,T,fs,cv);
    };
    try{
      an(root,[{opacity:0},{opacity:1}],{duration:220,easing:'linear'});
      springIn(g('.sak'));
    }catch(e){}
  }
}
/* songs are added one at a time so each one is matched to its place in the list, even when the library already has some of them */
async function saImport(M,T,fs,cv){
  const got=[];
  for(let i=0;i<fs.length;i++){
    const r=await addFiles([fs[i]]);
    if(r&&r.ids&&r.ids[0]){const s=songById(r.ids[0]);if(s){s.name=T[i].t;if(T[i].a)s.artist=T[i].a;if(T[i].f.length)s.feat=T[i].f;await put('songs',s);got.push({s,fresh:true})}}
    else if(r&&r.dups&&r.dups[0]){const s=songById(r.dups[0]);if(s)got.push({s,fresh:false})}/* already in the library */
  }
  if(!got.length)return;
  const key=nkey(M.t);
  if(M.k==='p'){/* playlist: every song joins it in order, and songs keep whatever album they have */
    let pl=playlists.find(x=>nkey(x.name)===key);
    if(!pl){pl={id:uid(),name:M.t,desc:'',color:null,cover:null,folderId:null,songs:[],added:Date.now()};playlists.push(pl)}
    const have=new Set(pl.songs||[]);
    pl.songs=(pl.songs||[]).concat([...new Set(got.map(x=>x.s.id))].filter(id=>!have.has(id)));
    if(cv&&!pl.cover)pl.cover=cv.data;
    await put('playlists',pl);
    view.tab='playlists';view.pf=null;view.pl=pl.id;
    toast('Playlist \u201c'+pl.name+'\u201d \u00b7 '+pl.songs.length+(pl.songs.length===1?' song':' songs'));render();return;
  }
  let al=albums.find(x=>nkey(x.name)===key);
  if(!al)al=newAlbum(M.t,null,M.a,M.f);
  let p=Date.now(),n=0;
  for(const {s,fresh} of got){
    if(!fresh&&s.album&&s.album!==al.id)continue;/* already in another album: leave it there */
    s.album=al.id;s.pos=p++;await put('songs',s);n++;
  }
  if(cv&&!al.cover){al.cover=cv.data;al.ccol=cv.color;await put('albums',al)}
  view.tab='albums';view.album=al.id;
  toast('Album \u201c'+al.name+'\u201d \u00b7 '+n+(n===1?' song':' songs'));render();
}
/* app update */
function swuAct(){
  if(SWU.w){SWU.asked=true;SWU.w.postMessage('SKIP_WAITING');toast('Updating\u2026');return}
  if(!SWU.reg)return toast('Updates are not available here');
  toast('Checking\u2026');swuRegister().catch(()=>{});
  setTimeout(()=>{if(SWU.w){setTab='data';openSettings()}else toast('You have the newest version')},2500);
}

/* ===== audio quality helpers, missing info finder ===== */
const kbps=(b,d)=>b&&d>0?Math.round(b.size*8/d/1000):0;
const qInfo=(b,d)=>{if(!b)return '';const t=b.type||b.name?audExt(b):'',k=kbps(b,d);return (t?t.toUpperCase():'?')+(k?' '+k+' kbps':'')};
const missOf=s=>{const al=albumOf(s),m=[],L=LYM.get(s.id);if(!artOf(s))m.push('artist');if(!s.album)m.push('album');if(!s.cover&&!s.cmedia&&!(al&&(al.cover||al.cmedia)))m.push('cover');if(!(L&&L.l&&L.l.length))m.push('lyrics');return m};
let missF='all';
function missSheet(f){
  if(f)missF=f;
  const all=songs.map(s=>({s,m:missOf(s)})).filter(o=>o.m.length),cnt=k=>all.filter(o=>o.m.includes(k)).length;
  if(!all.length){openOv('<h3>Missing info</h3><p class="dupn">Every song has an artist, album, cover and lyrics.</p><div class="bt"><button type="button" class="pill acc" id="msx">Close</button></div>');$('#msx').onclick=closeOv;return}
  const F=[['all','All',all.length],['artist','No artist',cnt('artist')],['album','No album',cnt('album')],['cover','No cover',cnt('cover')],['lyrics','No lyrics',cnt('lyrics')]];
  const rows=all.filter(o=>missF==='all'||o.m.includes(missF)).sort((a,b)=>cmp(a.s.name,b.s.name)),shown=rows.slice(0,200),showLy=missF==='lyrics'||missF==='all';
  openOv(`<h3>Missing info</h3><p class="dupn">Tick songs to look them up online or fix their tags. With nothing ticked, every song in the list is used.</p>
  <div class="mschips" id="msf">${F.map(x=>`<button type="button" class="chip${x[0]===missF?' on':''}" data-f="${x[0]}">${x[1]}<em>${x[2]}</em></button>`).join('')}</div>
  <div class="msslide" id="mss" aria-hidden="true"><i></i></div>
  <div class="pl" id="msl">${shown.map(o=>`<label class="msrow"><input type="checkbox" data-id="${esc(o.s.id)}"><span class="mst"><b>${esc(o.s.name)}</b><span class="mstags">${o.m.map(k=>`<i data-m="${k}">${k}</i>`).join('')}</span></span><button type="button" class="msedit" data-e="${esc(o.s.id)}" aria-label="Edit ${esc(o.s.name)}">${ic('pencil',16)}</button></label>`).join('')}</div>${rows.length>shown.length?`<p class="dupn">Showing the first ${shown.length} of ${rows.length}.</p>`:''}
  <div class="msbar"><div class="mshd"><span id="msc"></span><button type="button" class="mslink" id="msa">Select all</button></div>
  <div class="msgrid"><button type="button" class="msact" id="msn">${ic('search',20)}<span>Find online</span></button>${showLy?`<button type="button" class="msact" id="msy">${ic('mic',20)}<span>Find lyrics</span></button>`:''}<button type="button" class="msact acc" id="msb">${ic('tag',20)}<span>Edit tags</span></button></div></div>`);
  const find=d=>songs.find(x=>String(x.id)===d),ids=()=>[...document.querySelectorAll('#msl input:checked')].map(b=>find(b.dataset.id)).filter(Boolean).map(s=>s.id);
  const lab=()=>{
    const n=ids().length,b=[...document.querySelectorAll('#msl input')];
    $('#msb span').textContent=n?'Edit tags ('+n+')':'Edit tags';
    $('#msc').textContent=n?n+' selected':rows.length+(rows.length===1?' song':' songs');
    $('#msa').textContent=b.length&&b.every(x=>x.checked)?'Clear':'Select all';
  };lab();
  $('#msl').onchange=lab;
  $('#msf').onclick=e=>{const c=e.target.closest('[data-f]');if(c)missSheet(c.dataset.f)};
  {const f=$('#msf'),tr=$('#mss'),th=tr.firstChild,on=f.querySelector('.on');
  if(on)f.scrollLeft+=on.getBoundingClientRect().left-f.getBoundingClientRect().left-(f.clientWidth-on.offsetWidth)/2;/* keep the chosen filter in view */
  const paint=()=>{const over=f.scrollWidth-f.clientWidth;tr.classList.toggle('on',over>2);if(over<=2)return;const W=tr.clientWidth,w=Math.max(28,W*f.clientWidth/f.scrollWidth);th.style.width=w+'px';th.style.left=(f.scrollLeft/over*(W-w))+'px'};
  f.addEventListener('scroll',paint,{passive:true});paint();requestAnimationFrame(paint);
  f.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&f.scrollWidth>f.clientWidth){f.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  /* drag (or tap) the slider to move the row */
  const to=x=>{const r=tr.getBoundingClientRect(),w=th.offsetWidth,over=f.scrollWidth-f.clientWidth;f.scrollLeft=Math.max(0,Math.min(1,(x-r.left-w/2)/(r.width-w)))*over};
  tr.addEventListener('pointerdown',e=>{tr.setPointerCapture(e.pointerId);to(e.clientX);const mv=ev=>to(ev.clientX),up=()=>{tr.removeEventListener('pointermove',mv);tr.removeEventListener('pointerup',up);tr.removeEventListener('pointercancel',up)};tr.addEventListener('pointermove',mv);tr.addEventListener('pointerup',up);tr.addEventListener('pointercancel',up)})}
  $('#msa').onclick=()=>{const b=[...document.querySelectorAll('#msl input')],on=b.some(x=>!x.checked);b.forEach(x=>x.checked=on);lab()};
  $('#msl').onclick=async e=>{const b=e.target.closest('[data-e]');if(!b)return;e.preventDefault();const s=find(b.dataset.e);if(s){await editSong(s);render();setTimeout(missSheet,300)}};
  $('#msb').onclick=async()=>{const a=ids();if(!a.length)return toast('Tick some songs first');await bulkTag(a);render();setTimeout(missSheet,380)};
  $('#msn').onclick=()=>{const a=ids();omSheet(a.length?a:rows.map(o=>o.s.id))};
  const y=$('#msy');if(y)y.onclick=async()=>{closeOv();await lyFindAll();setTimeout(missSheet,300)};
}
/* ===== find missing info online (iTunes Search: cover, song name, artist, featuring, album) ===== */
const OM={cache:new Map(),busy:false};
const omTitle=t=>{const feat=[];let title=String(t||'').replace(FEAT_RE,(m,a,b)=>{feat.push(...(a||b).split(/,|&|\band\b/i).map(x=>x.trim()).filter(Boolean));return ''}).trim()||String(t||'').trim();return {title,feat}};
async function omSearch(s){
  const pm=songMeta(s.name||'',{}),ar=(s.artist||artOf(s)||pm.artist||'').trim(),ti=(pm.title||s.name||'').replace(FEAT_RE,'').trim();
  if(!ti)return {c:[]};
  const q=(ar+' '+ti).trim(),hit=OM.cache.get(q);if(hit)return hit;
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),12000);
  let js;
  try{
    const r=await fetch('https://itunes.apple.com/search?media=music&entity=song&limit=12&term='+encodeURIComponent(q),{signal:ctl.signal});
    if(!r.ok)return {err:1};
    js=await r.json();
  }catch(e){return {err:1}}finally{clearTimeout(tm)}
  const tk=tkey(ti),ak=nkey(ar),out=[];
  for(const x of (js.results||[])){
    if(!x.trackName||!x.artistName)continue;
    const o=omTitle(x.trackName),ck=tkey(o.title);let sc=0;
    if(ck===tk)sc+=3;else if(tk.length>=4&&ck.length>=4&&(ck.includes(tk)||tk.includes(ck)))sc+=1.5;else continue;
    if(ak){const xa=nkey(x.artistName);if(xa===ak||xa.includes(ak)||ak.includes(xa))sc+=2;else sc-=1}
    if(sc<1.5)continue;
    let album=(x.collectionName||'').trim();if(/\s-\s(single|ep)$/i.test(album))album='';
    out.push({name:o.title,artist:x.artistName.trim(),feat:o.feat.filter(f=>!sameArt(f,x.artistName)),album,cover:x.artworkUrl100?x.artworkUrl100.replace(/\d+x\d+(bb|cc)?(?=\.\w+$)/,'600x600bb'):'',sc});
  }
  const seen=new Set(),c=out.sort((a,b)=>b.sc-a.sc).filter(x=>{const k=nkey(x.name+'|'+x.artist+'|'+x.album);if(seen.has(k))return false;seen.add(k);return true}).slice(0,5);
  const res={c};OM.cache.set(q,res);return res;
}
async function omImg(u){
  try{const r=await fetch(u);if(!r.ok)return null;const b=await r.blob();return await makeCover(new File([b],'cover.jpg',{type:b.type||'image/jpeg'}))}catch(e){return null}
}
/* which fields would change, and which of them are switched on by default (only the ones that are missing) */
function omDiff(s,c){
  const f=[],on=new Set(),cur=s.name||'';
  if(c.cover&&!s.cover&&!s.cmedia){f.push('cover');on.add('cover')}
  if(c.name&&c.name!==cur){f.push('name');if(/^\d{1,3}[\s._-]|\s-\s|_/.test(cur))on.add('name')}
  if(c.artist&&!sameArt(c.artist,s.artist||'')){f.push('artist');if(!artOf(s))on.add('artist')}
  if(c.feat.length&&featOf(s).join('|').toLowerCase()!==c.feat.join('|').toLowerCase()){f.push('feat');if(!featOf(s).length)on.add('feat')}
  if(c.album&&!s.album){f.push('album');on.add('album')}
  return {f,on};
}
const OM_LAB={cover:'Cover',name:'Song name',artist:'Artist',feat:'Featuring',album:'Album'};
async function omSheet(ids){
  if(OM.busy)return;
  if(navigator.onLine===false)return toast('You are offline');
  const list=ids.map(id=>songById(id)).filter(Boolean);
  if(!list.length)return toast('Nothing to look up');
  let stop=false,fail=0;const R=[];
  openOv(`<h3>Find online</h3><p class="dupn" id="omp">Searching 0 of ${list.length}\u2026</p><p class="dupn">Uses the free iTunes Search service. It is sent the song title and artist. About 3 seconds per song.</p><div class="bt"><button type="button" class="pill acc" id="omx">Stop and review</button></div>`);
  $('#omx').onclick=()=>{stop=true};
  OM.busy=true;
  try{
    for(let i=0;i<list.length&&!stop;i++){
      const s=list[i],r=await omSearch(s);
      if(r.err){if(++fail>=3){toast('Could not reach iTunes Search');break}}
      else{fail=0;if(r.c.length)R.push({s,c:r.c,i:0,on:null})}
      const p=$('#omp');if(!p)return;/* sheet was closed */
      p.textContent='Searching '+(i+1)+' of '+list.length+' \u00b7 '+R.length+' matched';
      if(i<list.length-1&&!r.fromCache)await new Promise(z=>setTimeout(z,3000));
    }
  }finally{OM.busy=false}
  if(!$('#omp'))return;
  omReview(R,list.length);
}
function omReview(R,total){
  const init=r=>{const d=omDiff(r.s,r.c[r.i]);r.f=d.f;r.on=new Set(d.on)};
  R.forEach(init);
  const act=()=>R.filter(r=>r.on.size).length;
  const row=(r,k)=>{
    const c=r.c[r.i],cv=c.cover?`<img src="${esc(c.cover)}" alt="" loading="lazy" style="width:56px;height:56px;border-radius:8px;object-fit:cover;flex:none;background:rgba(128,128,128,.2)">`:'<div style="width:56px;height:56px;border-radius:8px;flex:none;background:rgba(128,128,128,.2)"></div>';
    return `<div class="omr" data-k="${k}" style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)">${cv}<div style="flex:1;min-width:0"><b style="display:block">${esc(c.name)}</b><small style="display:block;color:var(--mute)">${esc(c.artist)}${c.feat.length?' feat. '+esc(c.feat.join(', ')):''}${c.album?' \u00b7 '+esc(c.album):''}</small><small style="display:block;color:var(--mute);margin-top:2px">Now: ${esc(r.s.name)}${artOf(r.s)?' \u00b7 '+esc(artOf(r.s)):''}</small><div class="bgst" style="margin-top:8px">${r.f.length?r.f.map(x=>`<button type="button" class="chip${r.on.has(x)?' on':''}" data-f="${x}">${OM_LAB[x]}</button>`).join(''):'<small style="color:var(--mute)">Nothing new to add</small>'}${r.c.length>1?`<button type="button" class="pill" data-nx="1">Other match ${r.i+1}/${r.c.length}</button>`:''}</div></div></div>`};
  openOv(`<h3>Found online</h3><p class="dupn">${R.length} of ${total} songs matched. Switched-on items will be saved. Click an item to switch it on or off. Existing names, artists and covers stay unless you switch them on.</p><div class="pl" id="oml">${R.map(row).join('')||'<p class="dupn">No confident matches found.</p>'}</div><div class="bt"><button type="button" class="pill" id="omc">Cancel</button>${R.length?'<button type="button" class="pill acc" id="oma"></button>':''}</div>`);
  const lab=()=>{const b=$('#oma');if(b){const n=act();b.textContent=n?'Apply ('+n+')':'Apply';b.disabled=!n}};lab();
  $('#omc').onclick=()=>{closeOv();setTimeout(missSheet,300)};
  $('#oml').onclick=e=>{
    const rw=e.target.closest('.omr');if(!rw)return;const k=+rw.dataset.k,r=R[k];
    const ch=e.target.closest('[data-f]');
    if(ch){const f=ch.dataset.f;r.on.has(f)?r.on.delete(f):r.on.add(f)}
    else if(e.target.closest('[data-nx]')){r.i=(r.i+1)%r.c.length;init(r)}
    else return;
    rw.outerHTML=row(r,k);lab();
  };
  const ap=$('#oma');if(ap)ap.onclick=async()=>{
    ap.disabled=true;let n=0,cf=0;
    for(const r of R){
      if(!r.on.size)continue;const s=r.s,c=r.c[r.i];
      if(r.on.has('name'))s.name=c.name;
      if(r.on.has('artist'))s.artist=c.artist;
      if(r.on.has('feat')||r.on.has('artist')){const ft=r.on.has('feat')?c.feat:featOf(s);s.feat=ft.filter(x=>!sameArt(x,s.artist||''))}
      if(r.on.has('album')&&c.album){const ex=albums.find(a=>a.name.toLowerCase()===c.album.toLowerCase());s.album=ex?ex.id:newAlbum(c.album).id;s.pos=Date.now()}
      if(r.on.has('cover')&&c.cover){toast('Downloading cover for '+s.name+'\u2026');const im=await omImg(c.cover);if(im){s.cover=im.data;s.ccol=im.color}else cf++}
      await put('songs',s);if(cur===s.id)setSession(s);n++;
    }
    render();closeOv();
    toast('Updated '+n+(n===1?' song':' songs')+(cf?' \u00b7 '+cf+' cover'+(cf===1?'':'s')+' could not be downloaded':''));
    setTimeout(missSheet,380);
  };
}

/* ===== END 16-library.js ===== */


/* ===== BEGIN 17-covermaker.js ===== */
/* ===== cover maker: draws a square cover (gradients, patterns, photo, text) and hands back a JPEG file ===== */
const CM_PAL=[['#ff5a36','#ffb199','#2b1220'],['#2563eb','#7dd3fc','#0f172a'],['#10b981','#a7f3d0','#052e2b'],['#a855f7','#f0abfc','#1e1033'],['#f59e0b','#fde68a','#3b1d05'],['#ef4444','#fca5a5','#111827'],['#111827','#6b7280','#f9fafb'],['#f472b6','#fbcfe8','#4a044e'],['#14b8a6','#fde047','#134e4a'],['#e5e7eb','#9ca3af','#111827']];
const CM_STY=[['mesh','Mesh'],['grad','Gradient'],['aurora','Aurora'],['halftone','Halftone'],['liquid','Liquid'],['vinyl','Vinyl'],['photo','Photo']];
/* fonts use system stacks (the app works offline); [weight/style, stack, caps, label] */
const CM_FONT={
  sans:['800',"'Helvetica Neue',Arial,sans-serif",0,'Bold'],
  thin:['300',"'Helvetica Neue',Helvetica,Arial,sans-serif",0,'Light'],
  serif:['italic 700',"Georgia,'Times New Roman',serif",0,'Serif'],
  classic:['700',"'Palatino Linotype',Palatino,'Book Antiqua',serif",0,'Classic'],
  fashion:['700',"Didot,'Bodoni MT','Bodoni 72',Georgia,serif",0,'Fashion'],
  slab:['800',"Rockwell,'Roboto Slab','Courier New',serif",0,'Slab'],
  mono:['700',"ui-monospace,Menlo,Consolas,monospace",0,'Mono'],
  type:['400',"'Courier New',Courier,monospace",0,'Typewriter'],
  cond:['800',"'Arial Narrow','Helvetica Neue',Arial,sans-serif",1,'Caps'],
  poster:['400',"Impact,Haettenschweiler,'Arial Narrow Bold',sans-serif",1,'Poster'],
  wide:['900',"Verdana,'DejaVu Sans',sans-serif",1,'Wide'],
  geo:['700',"Futura,'Century Gothic','Avenir Next','Trebuchet MS',sans-serif",1,'Geometric'],
  round:['800',"'Arial Rounded MT Bold',ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif",0,'Round'],
  human:['600',"'Gill Sans','Gill Sans MT',Calibri,'Trebuchet MS',sans-serif",0,'Humanist'],
  engr:['700',"Copperplate,'Copperplate Gothic Light',Papyrus,fantasy",1,'Engraved'],
  script:['italic 400',"'Brush Script MT','Snell Roundhand','Segoe Script','Lucida Handwriting',cursive",0,'Script'],
  marker:['700',"'Marker Felt','Chalkboard SE','Comic Sans MS',cursive",0,'Marker']
};
const CM_FX=[['none','None'],['shadow','Shadow'],['glow','Glow'],['neon','Neon'],['outline','Outline'],['glitch','Glitch'],['retro','3D']];
const CM_IFX=[['none','None'],['glow','Glow'],['neon','Neon'],['glitch','Glitch'],['blur','Blur'],['vignette','Vignette'],['duotone','Duotone']];
/* several image effects can be on together; they are applied in this order whatever order they were tapped in */
const CM_IORD=['duotone','blur','neon','glow','glitch','vignette'];
const cmCv=w=>{const c=document.createElement('canvas');c.width=c.height=w;return c};
/* soft blur that works in every browser (no ctx.filter): shrink in halves, then grow back in halves */
function cmBlur(src,W,r){
  const t=Math.max(2,Math.round(W/Math.max(1,r)));let w=W,c=src;
  const step=nw=>{const n=cmCv(nw),g=n.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,0,0,nw,nw);c=n};
  while(w>t){w=Math.max(t,Math.round(w/2));step(w)}
  while(w<W){w=Math.min(W,w*2);step(w)}
  return c}
/* image effects: drawn on the finished background, before the grain */
function cmFx(x,S,W){
  const list=CM_IORD.filter(k=>(S.ifx||[]).includes(k)),am=(S.ifa==null?50:S.ifa)/100;if(!list.length)return;
  const [c0,c1,c2]=S.c,tint=S.igc&&S.igc!=='auto'?S.igc:null;
  const copy=()=>{const t=cmCv(W);t.getContext('2d').drawImage(x.canvas,0,0);return t};
  const reset=()=>{x.globalCompositeOperation='source-over';x.globalAlpha=1};
  const bloom=(r,a)=>{
    let b=cmBlur(copy(),W,r),t=cmCv(W),g=t.getContext('2d');
    g.drawImage(b,0,0);g.globalCompositeOperation='lighter';g.drawImage(b,0,0);
    if(tint){g.globalCompositeOperation='multiply';g.fillStyle=tint;g.fillRect(0,0,W,W)}
    x.globalCompositeOperation='screen';x.globalAlpha=Math.min(1,a);x.drawImage(t,0,0);reset()};
  list.forEach(fx=>{
  if(fx==='glow'){bloom(34+am*120,.4+am*.5);bloom(10+am*30,.22+am*.38)}
  else if(fx==='neon'){
    x.globalCompositeOperation='saturation';x.globalAlpha=.5+am*.5;x.fillStyle='#f00';x.fillRect(0,0,W,W);reset();
    x.globalCompositeOperation='overlay';x.globalAlpha=.5+am*.4;x.drawImage(copy(),0,0);reset();
    x.globalAlpha=.12+am*.25;x.fillStyle='#000';x.fillRect(0,0,W,W);reset();
    bloom(26+am*90,.55+am*.4);bloom(8+am*24,.4)}
  else if(fx==='glitch'){
    const R=cmRng((S.seed|0)+7),d=Math.round(6+am*40),src=copy(),out=cmCv(W),g=out.getContext('2d');
    g.fillStyle='#000';g.fillRect(0,0,W,W);g.globalCompositeOperation='lighter';
    [['#f00',-d],['#0f0',0],['#00f',d]].forEach(([col,dx])=>{const t=cmCv(W),h=t.getContext('2d');h.drawImage(src,0,0);h.globalCompositeOperation='multiply';h.fillStyle=col;h.fillRect(0,0,W,W);g.drawImage(t,dx,0)});
    g.globalCompositeOperation='source-over';
    const snap=cmCv(W);snap.getContext('2d').drawImage(out,0,0);
    for(let i=0,n=Math.round(4+am*14);i<n;i++){const y=R()*W,h=8+R()*(30+am*60),sx=(R()-.5)*(60+am*220);g.drawImage(snap,0,y,W,h,sx,y,W,h)}
    x.drawImage(out,0,0)}
  else if(fx==='blur'){x.drawImage(cmBlur(copy(),W,4+am*60),0,0)}
  else if(fx==='vignette'){
    const g=x.createRadialGradient(W/2,W/2,W*(.62-am*.4),W/2,W/2,W*.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(.35+am*.6).toFixed(3)+')');
    x.fillStyle=g;x.fillRect(0,0,W,W)}
  else if(fx==='duotone'){
    const id=x.getImageData(0,0,W,W),d=id.data,A=cmRgb(c2),B=cmRgb(c1),C=cmRgb(c0),m=.2+.8*am;
    for(let i=0;i<d.length;i+=4){
      const l=(.299*d[i]+.587*d[i+1]+.114*d[i+2])/255,lo=l<.5,k=lo?l*2:(l-.5)*2,P=lo?A:B,Q=lo?B:C;
      d[i]+=(P[0]+(Q[0]-P[0])*k-d[i])*m;d[i+1]+=(P[1]+(Q[1]-P[1])*k-d[i+1])*m;d[i+2]+=(P[2]+(Q[2]-P[2])*k-d[i+2])*m}
    x.putImageData(id,0,0)}
  });
}
function cmRng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function cmRgb(h){h=String(h||'#000').replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16)||0;return[n>>16&255,n>>8&255,n&255]}
const cmLum=h=>{const c=cmRgb(h);return .299*c[0]+.587*c[1]+.114*c[2]};
const cmMixW=(h,t)=>{const c=cmRgb(h);return 'rgb('+c.map(v=>Math.round(v+(255-v)*t)).join(',')+')'};
/* the background is drawn once and cached; moving or restyling text only re-draws the text on top */
function cmBg(S){
  const W=1024,key=[S.style,S.seed,S.c.join(),S.grain,S.dim,S.imgUrl||'',(S.ifx||[]).join('+'),S.ifa,S.igc].join('|');
  if(S._bk===key&&S._bc)return S._bc;
  const cv=S._bc||(S._bc=document.createElement('canvas'));cv.width=cv.height=W;
  const x=cv.getContext('2d',{willReadFrequently:true}),R=cmRng(S.seed),[c0,c1,c2]=S.c,st=S.style;
  x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle=c2;x.fillRect(0,0,W,W);
  if(st==='grad'){const a=R()*Math.PI*2,cx=W/2,cy=W/2,r=W*.75,g=x.createLinearGradient(cx-Math.cos(a)*r,cy-Math.sin(a)*r,cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.addColorStop(0,c0);g.addColorStop(.55,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,W,W)}
  else if(st==='mesh'){for(let i=0;i<6;i++){const px=R()*W,py=R()*W,r=W*(.35+R()*.5),g=x.createRadialGradient(px,py,0,px,py,r),c=i%2?c1:c0;g.addColorStop(0,c);g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(0,0,W,W)}}
  else if(st==='aurora'){
    x.fillStyle=c2;x.fillRect(0,0,W,W);
    for(let i=0;i<70;i++){x.globalAlpha=.15+R()*.6;x.fillStyle='#fff';const s=R()<.15?3:2;x.fillRect(R()*W,R()*W*.75,s,s)}
    x.globalAlpha=1;x.globalCompositeOperation='screen';
    for(let b=0;b<4;b++){
      const col=b%2?c1:c0,ph=R()*6.28,amp=W*(.06+R()*.12),fr=.8+R()*1.4,by=W*(.3+R()*.4);
      for(let i=0;i<=64;i++){
        const t=i/64,px=-W*.1+t*W*1.2,py=by+Math.sin(t*fr*6.28+ph)*amp,r=W*(.07+.03*Math.sin(t*9+ph)),g=x.createRadialGradient(0,0,0,0,0,r);
        g.addColorStop(0,col+'2e');g.addColorStop(1,col+'00');
        x.save();x.translate(px,py);x.scale(1,3.2);x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore();
      }
    }
    x.globalCompositeOperation='source-over';
  }
  else if(st==='halftone'){
    x.fillStyle=c2;x.fillRect(0,0,W,W);
    const a=R()*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a),sp=32,q=Math.SQRT1_2;
    const dots=(col,off,inv,k)=>{x.fillStyle=col;x.beginPath();for(let i=-46;i<=46;i++)for(let j=-46;j<=46;j++){const u=(i+off)*sp,v=(j+off)*sp,px=W/2+(u-v)*q,py=W/2+(u+v)*q;if(px<-sp||py<-sp||px>W+sp||py>W+sp)continue;let t=((px-W/2)*ca+(py-W/2)*sa)/(W*.8)*.5+.5;t=Math.max(0,Math.min(1,t));if(inv)t=1-t;const r=sp*k*t;if(r<.6)continue;x.moveTo(px+r,py);x.arc(px,py,r,0,7)}x.fill()};
    dots(c1,.5,true,.55);dots(c0,0,false,.78);
  }
  else if(st==='liquid'){
    const n=240,t=document.createElement('canvas');t.width=t.height=n;const tx=t.getContext('2d'),id=tx.createImageData(n,n),p1=R()*6.28,p2=R()*6.28,p3=R()*6.28,fq=2.4+R()*2.4,A=cmRgb(c0),B=cmRgb(c1),C=cmRgb(c2);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const u=i/n*fq,w=j/n*fq;
      let f=(Math.sin(u+1.8*Math.sin(w*1.2+p1)+p2)+Math.sin(w+1.6*Math.sin(u*1.1+p3))+.6*Math.sin((u+w)*.8+p2))/2.6*.5+.5;
      f=f*f*(3-2*f);
      const lo=f<.5,k=lo?f*2:(f-.5)*2,P=lo?C:A,Q=lo?A:B,o=(j*n+i)*4;
      id.data[o]=P[0]+(Q[0]-P[0])*k;id.data[o+1]=P[1]+(Q[1]-P[1])*k;id.data[o+2]=P[2]+(Q[2]-P[2])*k;id.data[o+3]=255;
    }
    tx.putImageData(id,0,0);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(t,0,0,W,W);
  }
  else if(st==='vinyl'){const g=x.createRadialGradient(W*.3,W*.3,0,W/2,W/2,W);g.addColorStop(0,c0);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,W,W);const cx=W/2,cy=W/2;x.fillStyle='#0a0a0a';x.beginPath();x.arc(cx,cy,W*.46,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=2;for(let r=W*.2;r<W*.45;r+=11){x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}x.fillStyle=c1;x.beginPath();x.arc(cx,cy,W*.16,0,7);x.fill();x.fillStyle='#0a0a0a';x.beginPath();x.arc(cx,cy,W*.02,0,7);x.fill()}
  else if(st==='photo'){if(S.img){const im=S.img,k=Math.max(W/im.width,W/im.height),w=im.width*k,h=im.height*k;x.drawImage(im,(W-w)/2,(W-h)/2,w,h);x.fillStyle='rgba(0,0,0,'+(S.dim/100)+')';x.fillRect(0,0,W,W)}else{x.fillStyle=c0;x.fillRect(0,0,W,W)}}
  cmFx(x,S,W);
  if(S.grain>0){const n=document.createElement('canvas');n.width=n.height=256;const nx=n.getContext('2d'),d=nx.createImageData(256,256),G=cmRng(7);for(let i=0;i<d.data.length;i+=4){const v=G()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}nx.putImageData(d,0,0);x.globalCompositeOperation='overlay';x.globalAlpha=S.grain/100*.6;x.fillStyle=x.createPattern(n,'repeat');x.fillRect(0,0,W,W);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
  let lum=0,kk=0;for(let i=1;i<6;i++)for(let j=1;j<6;j++){const p=x.getImageData(i*W/6|0,j*W/6|0,1,1).data;lum+=(.299*p[0]+.587*p[1]+.114*p[2]);kk++}
  S._lum=lum/kk;S._bk=key;return cv;
}
function cmDraw(cv,S,clean){
  const W=1024,bg=cmBg(S);cv.width=cv.height=W;const x=cv.getContext('2d');x.drawImage(bg,0,0);
  const lum=S._lum;let moved=false;
  S.T.forEach(T=>{
    if(T.hid){T.bb=null;return}
    if(T.type==='img'){cmImgDraw(x,T,W);return}
    const title=(T.title||'').trim(),sub=(T.sub||'').trim();if(!title&&!sub){T.bb=null;return}
    const col0=T.tc==='white'?'#fff':T.tc==='black'?'#111':/^#/.test(T.tc||'')?T.tc:(lum>150?'#111':'#fff');
    /* gradient fill: the first stop acts as the text's base color for outlines and glows */
    const gg=!!T.gr,g1=T.g1||S.c[0],g2=T.g2||S.c[1],col=gg?g1:col0;
    const F=CM_FONT[T.font]||CM_FONT.sans,px=T.size*2.2,pad=84,mw=W-pad*2,lh=1.06;
    const fit=(txt,size,wt)=>{x.font=wt+' '+size+'px '+F[1];const out=[];let line='';for(const w of txt.split(/\s+/)){const t=line?line+' '+w:w;if(x.measureText(t).width>mw&&line){out.push(line);line=w}else line=t}if(line)out.push(line);return out};
    const tt=F[2]?title.toUpperCase():title,tl=title?fit(tt,px,F[0]):[],sp=px*.4,sl=sub?fit(F[2]?sub.toUpperCase():sub,sp,F[0]):[];
    const th=tl.length*px*lh,sh=sl.length*sp*1.3,gap=tl.length&&sl.length?px*.18:0,tot=th+gap+sh;
    let bw=0;x.font=F[0]+' '+px+'px '+F[1];tl.forEach(l=>{bw=Math.max(bw,x.measureText(l).width)});x.font=F[0]+' '+sp+'px '+F[1];sl.forEach(l=>{bw=Math.max(bw,x.measureText(l).width)});
    T.bb={w:bw,h:tot};
    if(T.pv||T.x==null){const k=T.pv||'b';T.pv=null;T.y=Math.round((k==='t'?pad+tot/2:k==='c'?W/2:W-pad-tot/2)/W*100);T.x=50;moved=true}
    const fxs=Array.isArray(T.fx)?T.fx:[],has=k=>fxs.includes(k),am=(T.fa==null?50:T.fa)/100,contrast=cmLum(col)>140?'#000':'#fff';
    const ac=k=>T.gc&&T.gc!=='auto'?T.gc:(k==='outline'||k==='retro'?contrast:col);
    /* run draws every line of this text with the current canvas style; a = opacity of the title, the subtitle is a little softer */
    const run=(op,a)=>{let y=-tot/2;x.font=F[0]+' '+px+'px '+F[1];x.globalAlpha=a;tl.forEach((l,i)=>op(l,0,y+i*px*lh));y+=th+gap;x.font=F[0]+' '+sp+'px '+F[1];x.globalAlpha=a*.8;sl.forEach((l,i)=>op(l,0,y+i*sp*1.3));x.globalAlpha=1};
    const fill=(t,X,y)=>x.fillText(t,X,y);
    const noSh=()=>{x.shadowColor='rgba(0,0,0,0)';x.shadowBlur=0;x.shadowOffsetX=0;x.shadowOffsetY=0};
    x.save();x.translate(T.x/100*W,T.y/100*W);x.rotate((T.rot||0)*Math.PI/180);x.textAlign='center';x.textBaseline='top';x.lineJoin='round';
    /* the gradient is made after the move and turn, so it travels with the text */
    let fs=col;
    if(gg){const a=(T.ga==null?90:T.ga)*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),L=Math.abs(ca)*(bw/2+8)+Math.abs(sa)*(tot/2+8),gr=x.createLinearGradient(-ca*L,-sa*L,ca*L,sa*L);gr.addColorStop(0,g1);gr.addColorStop(1,g2);fs=gr}
    x.fillStyle=fs;
    /* effects stack in a fixed order, back to front: 3D, shadow, glitch, glow, neon, outline, then the letters themselves */
    if(has('retro')){const n=Math.round(4+am*26);x.fillStyle=ac('retro');for(let i=n;i>=1;i--)run((t,X,y)=>x.fillText(t,X+i*.75,y+i*.75),1)}
    if(has('shadow')){x.fillStyle=fs;x.shadowColor='rgba(0,0,0,'+(.1+am*.4)+')';x.shadowBlur=8+am*34;x.shadowOffsetY=3+am*10;run(fill,1);noSh()}
    if(has('glitch')){const d=6+am*26;x.fillStyle='#ff2a6d';run((t,X,y)=>x.fillText(t,X-d,y+d*.15),.85);x.fillStyle='#00e5ff';run((t,X,y)=>x.fillText(t,X+d,y-d*.15),.85)}
    if(has('glow')){const b=20+am*90,g=ac('glow');x.fillStyle=fs;x.shadowColor=g;x.shadowBlur=b;run(fill,1);x.shadowBlur=b*.45;run(fill,1);noSh()}
    if(has('neon')){const b=18+am*70,g=ac('neon');x.fillStyle=g;x.shadowColor=g;x.shadowBlur=b*1.4;run(fill,1);x.shadowBlur=b*.6;run(fill,1);x.shadowBlur=b*.2;run(fill,1);noSh()}
    if(has('outline')){x.lineWidth=4+am*24;x.strokeStyle=ac('outline');run((t,X,y)=>x.strokeText(t,X,y),1)}
    x.fillStyle=(has('neon')&&!gg)?cmMixW(col,.7):fs;run(fill,1);
    x.restore();
  });
  if(!clean)cmGuideDraw(x,S,W);
  return moved;
}
/* ---- guides: lines the text snaps to. Canvas units (1024). Margins match the 84px text padding. ---- */
const cmGX=()=>[84,1024/3,512,2048/3,940];
function cmSnap(S,T){
  const A={x:[],y:[]};if(S.snap===false||!T.bb||T.x==null)return A;
  const W=1024,th=(T.rot||0)*Math.PI/180,c=Math.abs(Math.cos(th)),n=Math.abs(Math.sin(th)),hw=T.bb.w/2*c+T.bb.h/2*n,hh=T.bb.w/2*n+T.bb.h/2*c,TH=14;
  const gx=cmGX(),gy=cmGX();
  S.T.forEach(o=>{if(o!==T&&o.bb&&o.x!=null){gx.push(o.x/100*W);gy.push(o.y/100*W)}});
  const fit=(p,h,gs)=>{let best=null;for(const g of gs)for(const e of [-h,0,h]){const d=g-(p+e);if(Math.abs(d)<=TH&&(!best||Math.abs(d)<Math.abs(best.d)))best={d,g}}return best};
  const bx=fit(T.x/100*W,hw,gx),by=fit(T.y/100*W,hh,gy);
  if(bx){T.x=(T.x/100*W+bx.d)/W*100;A.x.push(bx.g)}
  if(by){T.y=(T.y/100*W+by.d)/W*100;A.y.push(by.g)}
  return A;
}
/* image layers: the picture is kept as a canvas (already shrunk to 1400px) and drawn at size% of the cover width */
function cmImgDraw(x,T,W){
  const im=T.im;if(!im){T.bb=null;return}
  const w=Math.max(8,T.size/100*W),h=w*T.ar,r=Math.min(w,h)/2*((T.rad||0)/50);T.bb={w,h};
  x.save();x.translate(T.x/100*W,T.y/100*W);x.rotate((T.rot||0)*Math.PI/180);if(T.flip)x.scale(-1,1);
  x.globalAlpha=(T.op==null?100:T.op)/100;
  if(r>.5){x.beginPath();x.moveTo(-w/2+r,-h/2);x.arcTo(w/2,-h/2,w/2,h/2,r);x.arcTo(w/2,h/2,-w/2,h/2,r);x.arcTo(-w/2,h/2,-w/2,-h/2,r);x.arcTo(-w/2,-h/2,w/2,-h/2,r);x.closePath();x.clip()}
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,-w/2,-h/2,w,h);x.restore();
}
function cmLoadImg(f){return new Promise((ok,no)=>{
  const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{
    URL.revokeObjectURL(u);
    if(!im.naturalWidth||!im.naturalHeight)return no();
    const k=Math.min(1,1400/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*k)),h=Math.max(1,Math.round(im.naturalHeight*k));
    const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h);
    const t=document.createElement('canvas'),tk=80/Math.max(w,h);t.width=Math.max(1,Math.round(w*tk));t.height=Math.max(1,Math.round(h*tk));t.getContext('2d').drawImage(c,0,0,t.width,t.height);
    const ar=h/w;
    ok({type:'img',name:((f.name||'Image').replace(/\.[^.]+$/,'').slice(0,24))||'Image',im:c,thumb:t.toDataURL('image/png'),ar,x:50,y:50,size:Math.round(Math.min(60,60/ar)),sz0:Math.round(Math.min(60,60/ar)),rot:0,op:100,rad:0,flip:false,hid:false,bb:null});
  };
  im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u;
})}
/* the selected layer gets a dashed frame and a round handle at its bottom right corner to resize it; neither is saved into the cover */
function cmHandle(T){const W=1024,p=T.type==='img'?0:14,hw=T.bb.w/2+p,hh=T.bb.h/2+p,a=(T.rot||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[T.x/100*W+hw*c-hh*s,T.y/100*W+hw*s+hh*c]}
function cmSelDraw(x,S,W){
  const T=S.T[S.k];if(!T||!T.bb||T.x==null||S.tab!=='tx')return;
  const p=T.type==='img'?0:14,hw=T.bb.w/2+p,hh=T.bb.h/2+p;
  x.save();x.globalCompositeOperation='source-over';x.globalAlpha=1;
  x.translate(T.x/100*W,T.y/100*W);x.rotate((T.rot||0)*Math.PI/180);
  x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.95)';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=4;x.setLineDash([16,10]);x.strokeRect(-hw,-hh,hw*2,hh*2);
  x.setLineDash([]);x.shadowBlur=0;x.fillStyle='#fff';x.strokeStyle='#ff3d81';x.lineWidth=5;x.beginPath();x.arc(hw,hh,17,0,7);x.fill();x.stroke();
  x.restore();
}
function cmGuideDraw(x,S,W){
  cmSelDraw(x,S,W);
  const A=S.ga||{x:[],y:[]};if(!S.grid&&!A.x.length&&!A.y.length&&!S.drag)return;
  x.save();x.globalCompositeOperation='source-over';x.globalAlpha=1;x.setLineDash([14,12]);
  const line=(a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
  if(S.grid||S.drag){x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.55)';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=3;cmGX().forEach(g=>{line(g,0,g,W);line(0,g,W,g)});x.shadowBlur=0}
  x.setLineDash([]);x.lineWidth=3;x.strokeStyle='#ff3d81';x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=4;
  A.x.forEach(g=>line(g,0,g,W));A.y.forEach(g=>line(0,g,W,g));
  x.restore();
}
const cmLayer=(i,t,u)=>({title:t||'',sub:u||'',font:'sans',x:null,y:null,rot:0,pv:i?'c':'b',size:i?36:46,sz0:i?36:46,tc:'auto',gc:'auto',fx:['shadow'],fa:50,gr:false,g1:null,g2:null,ga:90,bb:null});
function covMaker(o){return new Promise(res=>{
  o=o||{};
  const S={style:'mesh',pal:0,c:CM_PAL[0].slice(),seed:(Math.random()*1e6|0)+1,T:[cmLayer(0,(o.title||'').slice(0,80),(o.sub||'').slice(0,80))],k:0,grain:18,dim:35,ifx:[],ifa:50,igc:'auto',img:null,imgUrl:null,tab:'bg',snap:true,grid:false,ga:null,drag:false};
  if(/^#[0-9a-f]{6}$/i.test(o.color||'')){S.c=[o.color,S.c[1],S.c[2]];S.pal=-1}
  const NOL=cmLayer(0,'');const cur=()=>S.T[S.k]||NOL;/* NOL: stand-in when no layer is selected, edits to it draw nothing */
  const e=document.createElement('div');e.id='cmk';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Make cover');
  const chips=(id,list,st)=>`<div class="cmg" id="${id}">${list.map(l=>`<button type="button" class="chip" data-v="${l[0]}"${st&&st[l[0]]?` style="${st[l[0]]}"`:''}>${l[1]}</button>`).join('')}</div>`;
  const fst={};Object.keys(CM_FONT).forEach(k=>{const F=CM_FONT[k],w=/\d+/.exec(F[0]),it=/italic/.test(F[0]);fst[k]=`font-family:${F[1]};font-weight:${w?w[0]:400};font-style:${it?'italic':'normal'}`});
  const swatches=`<button type="button" class="cmsw" data-sw="0" aria-label="Palette color 1"></button><button type="button" class="cmsw" data-sw="1" aria-label="Palette color 2"></button><button type="button" class="cmsw" data-sw="2" aria-label="Palette color 3"></button>`;
  e.innerHTML=`<div class="cmd"><h3>Make cover</h3><div class="cmp"><canvas id="cmv" width="1024" height="1024"></canvas></div>
  <div class="cmtb"><div class="cmtabs" id="cmtab"><button type="button" class="chip" data-v="bg">Background</button><button type="button" class="chip" data-v="tx">Layers</button></div></div>
  <div class="cmc">
  <div id="cmbg">
    <div class="cmsec"><div class="cml">Style</div>${chips('cms',CM_STY)}
      <div class="cmw" id="cmph" hidden><button type="button" class="pill" id="cmpb">Choose a photo\u2026</button><input type="file" id="cmpf" accept="image/*" hidden></div>
      <div class="fop" id="cmdw" hidden><span>Dim photo</span><input type="range" class="rng" id="cmd2" min="0" max="85" aria-label="Dim photo"><b></b></div>
    </div>
    <div class="cmsec"><div class="cml">Colors</div><div class="cmw" id="cmpl">${CM_PAL.map((p,i)=>`<button type="button" class="cmpal" data-i="${i}" aria-label="Palette ${i+1}" style="background:linear-gradient(135deg,${p[0]} 0 40%,${p[1]} 40% 70%,${p[2]} 70%)"></button>`).join('')}</div>
      <div class="cmw cmcr"><input type="color" class="cmcol" data-k="0" aria-label="Main color"><input type="color" class="cmcol" data-k="1" aria-label="Second color"><input type="color" class="cmcol" data-k="2" aria-label="Background color"><button type="button" class="pill" id="cmsh">${ic('shuffle',16)}Shuffle</button></div>
    </div>
    <div class="cmsec"><div class="cml">Finish</div>
      <div class="fop"><span>Grain</span><input type="range" class="rng" id="cmg" min="0" max="100" aria-label="Grain"><b></b></div>
      <div class="cml sub">Image effect</div>${chips('cmie',CM_IFX)}<div class="cmh" style="margin-top:8px">Click more than one to combine them.</div>
      <div id="cmio" hidden>
        <div class="fop" style="margin-top:12px"><span>Strength</span><input type="range" class="rng" id="cmia" min="0" max="100" aria-label="Image effect strength"><b></b></div>
        <div class="cml sub" id="cmil">Glow color</div><div class="cmw" id="cmic"><button type="button" class="chip" data-v="auto">Auto</button>${swatches}<button type="button" class="cmsw" data-sw="w" aria-label="White" style="background:#fff"></button><label class="cmcl" aria-label="Custom effect color"><input type="color" id="cmici"></label></div>
      </div>
    </div>
  </div>
  <div id="cmtx" hidden>
    <div class="cmsec"><div class="cml">Layers</div><div class="cmh">The top of the list is the front. Click a layer to edit it, click the eye to hide it, drag the handle to reorder. You can also click a layer on the preview, drag it, or drag its round corner handle to resize.</div>
      <div id="cmll" role="list"></div>
      <div class="cmw" style="margin-top:10px"><button type="button" class="pill" data-add="1">${ic('plus',14)}Add text</button><button type="button" class="pill" data-addimg="1">${ic('image',16)}Add image</button></div>
      <div class="cmw" id="cmod" style="margin-top:8px"><button type="button" class="pill" id="cmfw">${ic('up',16)}Bring forward</button><button type="button" class="pill" id="cmbk">${ic('down',16)}Send backward</button></div>
      <input type="file" id="cmlf" accept="image/*" multiple hidden><input type="file" id="cmlr2" accept="image/*" hidden>
    </div>
    <div id="cmtp">
    <div class="cmsec"><div class="cml">Text</div>
      <div class="cmw cmtxr"><input type="text" id="cmt" maxlength="80" placeholder="Title" autocomplete="off"><button type="button" class="cmdel" id="cmdel" aria-label="Delete this text" title="Delete this text">${ic('trash',20)}</button></div>
      <input type="text" id="cmu" maxlength="80" placeholder="Subtitle (optional)" autocomplete="off">
    </div>
    <div class="cmsec"><div class="cml">Font</div>${chips('cmf',Object.keys(CM_FONT).map(k=>[k,CM_FONT[k][3]]),fst)}</div>
    <div class="cmsec"><div class="cml">Color</div><div class="cmg" id="cmfm" style="margin-bottom:10px"><button type="button" class="chip" data-v="solid">Solid</button><button type="button" class="chip" data-v="grad">Gradient</button></div>
      <div id="cmgo" hidden>
        <div class="cml sub">Start color</div><div class="cmw" id="cmg1">${swatches}<button type="button" class="cmsw" data-sw="w" aria-label="White" style="background:#fff"></button><button type="button" class="cmsw" data-sw="k" aria-label="Black" style="background:#111"></button><label class="cmcl" aria-label="Custom start color"><input type="color" id="cmg1i"></label></div>
        <div class="cml sub">End color</div><div class="cmw" id="cmg2">${swatches}<button type="button" class="cmsw" data-sw="w" aria-label="White" style="background:#fff"></button><button type="button" class="cmsw" data-sw="k" aria-label="Black" style="background:#111"></button><label class="cmcl" aria-label="Custom end color"><input type="color" id="cmg2i"></label></div>
        <div class="fop" style="margin-top:12px"><span>Angle</span><input type="range" class="rng" id="cmga" min="0" max="360" aria-label="Gradient angle"><b></b></div>
        <div class="cmw" style="margin-top:6px"><button type="button" class="pill" id="cmgsw">Swap colors</button></div>
      </div>
      <div class="cmw" id="cmtc"><button type="button" class="chip" data-v="auto">Auto</button><button type="button" class="chip" data-v="white">White</button><button type="button" class="chip" data-v="black">Black</button>${swatches}<label class="cmcl" aria-label="Custom text color"><input type="color" id="cmtci"></label></div></div>
    <div class="cmsec"><div class="cml">Effect</div>${chips('cme',CM_FX)}<div class="cmh" style="margin-top:8px">Click more than one to combine them. They share one strength and one color.</div>
      <div id="cmfo">
        <div class="fop" style="margin-top:12px"><span>Strength</span><input type="range" class="rng" id="cmfa" min="0" max="100" aria-label="Effect strength"><b></b></div>
        <div class="cml sub" id="cmgl">Effect color</div><div class="cmw" id="cmgc"><button type="button" class="chip" data-v="auto">Auto</button>${swatches}<button type="button" class="cmsw" data-sw="w" aria-label="White" style="background:#fff"></button><label class="cmcl" aria-label="Custom effect color"><input type="color" id="cmgci"></label></div>
      </div>
    </div>
    <div class="cmsec"><div class="cml">Size and position</div>
      <div class="fop"><span>Size</span><input type="range" class="rng" id="cmz" min="20" max="90" aria-label="Text size"><b></b></div>
      <div class="fop"><span>Rotate</span><input type="range" class="rng" id="cmsr" min="-180" max="180" aria-label="Text rotation"><b></b></div>
      <div class="cmg" id="cmpp"><button type="button" class="pill" data-p="t">Top</button><button type="button" class="pill" data-p="c">Middle</button><button type="button" class="pill" data-p="b">Bottom</button></div>
    </div>
    </div>
    <div id="cmip" hidden>
      <div class="cmsec"><div class="cml">Image</div>
        <div class="cmw"><button type="button" class="pill" id="cmmrp">Replace image\u2026</button><button type="button" class="pill" id="cmmfl">Flip</button><button type="button" class="cmdel r" id="cmmdel" aria-label="Delete this image" title="Delete this image">${ic('trash',20)}</button></div>
      </div>
      <div class="cmsec"><div class="cml">Size and position</div>
        <div class="fop"><span>Size</span><input type="range" class="rng" id="cmmz" min="5" max="200" aria-label="Image size"><b></b></div>
        <div class="fop"><span>X</span><input type="range" class="rng" id="cmmx" min="0" max="100" aria-label="Horizontal position"><b></b></div>
        <div class="fop"><span>Y</span><input type="range" class="rng" id="cmmy" min="0" max="100" aria-label="Vertical position"><b></b></div>
        <div class="fop"><span>Rotate</span><input type="range" class="rng" id="cmmr" min="-180" max="180" aria-label="Image rotation"><b></b></div>
        <div class="fop"><span>Opacity</span><input type="range" class="rng" id="cmmo" min="0" max="100" aria-label="Image opacity"><b></b></div>
        <div class="fop"><span>Corners</span><input type="range" class="rng" id="cmmc" min="0" max="50" aria-label="Rounded corners"><b></b></div>
        <div class="cmw" style="margin-top:10px"><button type="button" class="pill" id="cmmct">Center</button><button type="button" class="pill" id="cmmfit">Fit</button><button type="button" class="pill" id="cmmfill">Fill cover</button></div>
      </div>
    </div>
    <div class="cmsec"><div class="cml">Guides</div><div class="cmw" id="cmgd"><button type="button" class="chip" data-v="snap">Snap to guides</button><button type="button" class="chip" data-v="grid">Show guides</button></div><div class="cmh" style="margin-top:8px">Text snaps to the center, the thirds, the margins and your other texts. Guides always appear while you drag. They are never saved into the cover.</div></div>
  </div>
  </div>
  <div class="bt"><button type="button" class="pill" id="cmx">Cancel</button><button type="button" class="pill acc" id="cmok">Use cover</button></div></div>`;
  const q=s=>e.querySelector(s),qa=s=>[...e.querySelectorAll(s)];
  let done=false;
  const kd=ev=>{if(ev.key==='Escape'){ev.stopPropagation();fin(null)}};
  const fin=v=>{if(done)return;done=true;document.removeEventListener('keydown',kd,true);if(S.imgUrl)URL.revokeObjectURL(S.imgUrl);e.remove();res(v)};
  const sl=()=>{const T=cur();[['#cmsr',T.rot,'\u00b0',-180,180],['#cmga',T.ga==null?90:T.ga,'\u00b0',0,360],['#cmz',T.size,'',20,90],['#cmfa',T.fa==null?50:T.fa,'%',0,100],['#cmg',S.grain,'%',0,100],['#cmia',S.ifa==null?50:S.ifa,'%',0,100],['#cmd2',S.dim,'%',0,85]].concat(T.type==='img'?[['#cmmz',T.size,'%',5,200],['#cmmx',T.x==null?50:T.x,'%',0,100],['#cmmy',T.y==null?50:T.y,'%',0,100],['#cmmr',T.rot||0,'\u00b0',-180,180],['#cmmo',T.op==null?100:T.op,'%',0,100],['#cmmc',T.rad||0,'%',0,50]]:[]).forEach(([id,v,u,mn,mx])=>{const i=q(id);i.value=v;i.style.setProperty('--p',((v-mn)/(mx-mn)*100)+'%');i.parentNode.querySelector('b').textContent=Math.round(v)+u});q('#cmz').dataset.def=T.sz0||46;q('#cmmz').dataset.def=T.sz0||(T.type==='img'?T.size:50)};
  const EYE1='<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M12 5C7 5 3 9.5 2 12c1 2.5 5 7 10 7s9-4.5 10-7c-1-2.5-5-7-10-7zm0 11.5a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-7a2.5 2.5 0 100 5 2.5 2.5 0 000-5z"/></svg>',EYE0='<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M12 5C7 5 3 9.5 2 12c1 2.5 5 7 10 7s9-4.5 10-7c-1-2.5-5-7-10-7zm0 11.5a4.5 4.5 0 110-9 4.5 4.5 0 010 9z" opacity=".35"/><path d="M3.2 4.6l1.4-1.4 16.2 16.2-1.4 1.4z"/></svg>',GRIP='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M5 7h14v2H5zm0 4h14v2H5zm0 4h14v2H5z"/></svg>',LOCK='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17 9V7a5 5 0 00-10 0v2H5v12h14V9h-2zM9 7a3 3 0 016 0v2H9V7z"/></svg>';
  const lay=()=>{
    const n=S.T.length;let h='';
    for(let d=0;d<n;d++){
      const i=n-1-d,T=S.T[i],img=T.type==='img',nm=img?T.name:((T.title||'').trim().slice(0,22)||'Text '+(i+1));
      h+=`<div class="cmlr${i===S.k?' on':''}${T.hid?' off':''}" data-r="${i}" role="listitem"><button type="button" class="cmeye" data-eye="${i}" aria-label="${T.hid?'Show':'Hide'} ${esc(nm)}" aria-pressed="${!T.hid}">${T.hid?EYE0:EYE1}</button><button type="button" class="cmlm" data-l="${i}"><span class="cmth">${img?`<img src="${T.thumb}" alt="">`:'<b>T</b>'}</span><span class="cmln">${esc(nm)}</span></button><button type="button" class="cmgrip" data-grip="${i}" aria-label="Drag to reorder ${esc(nm)}">${GRIP}</button></div>`;
    }
    h+=`<div class="cmlr bgr" role="listitem"><span class="cmlk" title="Locked">${LOCK}</span><button type="button" class="cmlm" data-bgl="1"><span class="cmth" style="background:linear-gradient(135deg,${S.c[0]},${S.c[1]},${S.c[2]})"></span><span class="cmln">Background</span></button></div>`;
    q('#cmll').innerHTML=h;
  };
  const load=()=>{const T=cur();q('#cmt').value=T.title||'';q('#cmu').value=T.sub||''};
  let raf=0;const draw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{if(cmDraw(q('#cmv'),S))sl()})};
  const same=(a,b)=>String(a||'').toLowerCase()===String(b||'').toLowerCase();
  const sync=()=>{
    const T=cur(),fxs=Array.isArray(T.fx)?T.fx:[];
    qa('#cmtab .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===S.tab));q('#cmbg').hidden=S.tab!=='bg';q('#cmtx').hidden=S.tab!=='tx';
    qa('#cms .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===S.style));
    qa('#cmf .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===T.font));
    qa('#cme .chip').forEach(b=>b.classList.toggle('on',b.dataset.v==='none'?!fxs.length:fxs.includes(b.dataset.v)));
    qa('#cmgd .chip').forEach(b=>b.classList.toggle('on',b.dataset.v==='snap'?S.snap!==false:!!S.grid));
    qa('#cmfm .chip').forEach(b=>b.classList.toggle('on',(b.dataset.v==='grad')===!!T.gr));
    q('#cmgo').hidden=!T.gr;q('#cmtc').hidden=!!T.gr;
    {const g1=T.g1||S.c[0],g2=T.g2||S.c[1],hx2=v=>/^#/.test(v);
     [['#cmg1',g1,'#cmg1i'],['#cmg2',g2,'#cmg2i']].forEach(([id,v,ii])=>{qa(id+' .cmsw').forEach(b=>b.classList.toggle('on',same(v,b.dataset.c)));q(ii).value=hx2(v)?v:'#ffffff';q(ii).parentNode.classList.toggle('on',![...qa(id+' .cmsw')].some(b=>same(v,b.dataset.c)))})}
    qa('#cmpl .cmpal').forEach(b=>b.classList.toggle('on',+b.dataset.i===S.pal));
    qa('.cmcol').forEach(i=>i.value=S.c[+i.dataset.k]);
    qa('.cmsw').forEach(b=>{const c=b.dataset.sw==='w'?'#ffffff':b.dataset.sw==='k'?'#111111':S.c[+b.dataset.sw];b.style.background=c;b.dataset.c=c});
    const tc=T.tc||'auto',gc=T.gc||'auto',hx=v=>/^#/.test(v);
    qa('#cmtc .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===tc));
    qa('#cmtc .cmsw').forEach(b=>b.classList.toggle('on',hx(tc)&&same(tc,b.dataset.c)));
    q('#cmtci').value=hx(tc)?tc:'#ffffff';q('#cmtci').parentNode.classList.toggle('on',hx(tc)&&![...qa('#cmtc .cmsw')].some(b=>same(tc,b.dataset.c)));
    qa('#cmgc .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===gc));
    qa('#cmgc .cmsw').forEach(b=>b.classList.toggle('on',hx(gc)&&same(gc,b.dataset.c)));
    q('#cmgci').value=hx(gc)?gc:'#ffffff';q('#cmgci').parentNode.classList.toggle('on',hx(gc)&&![...qa('#cmgc .cmsw')].some(b=>same(gc,b.dataset.c)));
    const ies=S.ifx||[],ig=S.igc||'auto';
    qa('#cmie .chip').forEach(b=>b.classList.toggle('on',b.dataset.v==='none'?!ies.length:ies.includes(b.dataset.v)));
    qa('#cmic .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===ig));
    qa('#cmic .cmsw').forEach(b=>b.classList.toggle('on',hx(ig)&&same(ig,b.dataset.c)));
    q('#cmici').value=hx(ig)?ig:'#ffffff';q('#cmici').parentNode.classList.toggle('on',hx(ig)&&![...qa('#cmic .cmsw')].some(b=>same(ig,b.dataset.c)));
    q('#cmio').hidden=!ies.length;q('#cmic').hidden=q('#cmil').hidden=!(ies.includes('glow')||ies.includes('neon'));
    q('#cmfo').hidden=!fxs.length;q('#cmgc').hidden=q('#cmgl').hidden=!fxs.some(k=>k==='glow'||k==='neon'||k==='outline'||k==='retro');
    q('#cmph').hidden=S.style!=='photo';q('#cmdw').hidden=S.style!=='photo'||!S.img;
    q('#cmpb').textContent=S.img?'Change photo\u2026':'Choose a photo\u2026';
    {const has=!!S.T[S.k],isImg=has&&T.type==='img';
     q('#cmtp').hidden=!has||isImg;q('#cmip').hidden=!isImg;q('#cmod').hidden=!has;
     q('#cmfw').disabled=!has||S.k>=S.T.length-1;q('#cmbk').disabled=!has||S.k<=0}
    lay();sl();draw();
  };
  e.addEventListener('click',ev=>{
    const b=ev.target.closest('button');if(!b)return;
    const grp=b.parentNode.id,v=b.dataset.v,T=cur();
    if(grp==='cmtab'){S.tab=v;q('.cmc').scrollTop=0}
    else if(grp==='cms'){S.style=v;if(v==='photo'&&!S.img)q('#cmpf').click()}
    else if(grp==='cmf')T.font=v;else if(grp==='cme'){if(v==='none')T.fx=[];else{const a=(Array.isArray(T.fx)?T.fx:[]).slice(),i=a.indexOf(v);if(i>=0)a.splice(i,1);else a.push(v);T.fx=a}}
    else if(grp==='cmtc'){if(b.dataset.sw!=null)T.tc=b.dataset.c;else T.tc=v}
    else if(grp==='cmgc'){if(b.dataset.sw!=null)T.gc=b.dataset.c;else T.gc=v}
    else if(grp==='cmie'){if(v==='none')S.ifx=[];else{const a=(S.ifx||[]).slice(),i=a.indexOf(v);if(i>=0)a.splice(i,1);else a.push(v);S.ifx=a}}
    else if(grp==='cmic'){if(b.dataset.sw!=null)S.igc=b.dataset.c;else S.igc=v}
    else if(grp==='cmfm')T.gr=v==='grad';
    else if(grp==='cmg1'){if(b.dataset.sw!=null)T.g1=b.dataset.c}
    else if(grp==='cmg2'){if(b.dataset.sw!=null)T.g2=b.dataset.c}
    else if(grp==='cmgd'){if(v==='snap')S.snap=S.snap===false;else S.grid=!S.grid}
    else if(b.id==='cmgsw'){const a=T.g1||S.c[0];T.g1=T.g2||S.c[1];T.g2=a}
    else if(b.dataset.p)T.pv=b.dataset.p;
    else if(b.dataset.eye!=null){const L=S.T[+b.dataset.eye];if(L)L.hid=!L.hid}
    else if(b.dataset.grip!=null)return;
    else if(b.dataset.bgl){S.tab='bg';q('.cmc').scrollTop=0}
    else if(b.dataset.l!=null){S.k=+b.dataset.l;load()}
    else if(b.dataset.add){if(S.T.length>=12)return toast('That is enough layers for one cover');S.T.push(cmLayer(1,'New text'));S.k=S.T.length-1;load();S.tab='tx';sync();q('#cmt').focus();q('#cmt').select();return}
    else if(b.dataset.addimg)return q('#cmlf').click();
    else if(b.id==='cmdel'||b.id==='cmmdel'){if(S.k>=0){S.T.splice(S.k,1);S.k=Math.min(S.k,S.T.length-1);load()}}
    else if(b.id==='cmfw'){if(S.k>=0&&S.k<S.T.length-1){const t=S.T[S.k];S.T[S.k]=S.T[S.k+1];S.T[S.k+1]=t;S.k++}}
    else if(b.id==='cmbk'){if(S.k>0){const t=S.T[S.k];S.T[S.k]=S.T[S.k-1];S.T[S.k-1]=t;S.k--}}
    else if(b.id==='cmmrp')return q('#cmlr2').click();
    else if(b.id==='cmmfl'){if(T.type==='img')T.flip=!T.flip}
    else if(b.id==='cmmct'){if(T.type==='img'){T.x=50;T.y=50}}
    else if(b.id==='cmmfit'){if(T.type==='img'){T.x=50;T.y=50;T.rot=0;T.size=Math.min(100,100/T.ar)}}
    else if(b.id==='cmmfill'){if(T.type==='img'){T.x=50;T.y=50;T.rot=0;T.size=Math.min(200,Math.max(100,100/T.ar))}}
    else if(b.classList.contains('cmpal')){S.pal=+b.dataset.i;S.c=CM_PAL[S.pal].slice()}
    else if(b.id==='cmsh'){S.seed=(Math.random()*1e6|0)+1;if(S.pal>=0){S.pal=Math.floor(Math.random()*CM_PAL.length);S.c=CM_PAL[S.pal].slice()}}
    else if(b.id==='cmpb')return q('#cmpf').click();
    else if(b.id==='cmx')return fin(null);
    else if(b.id==='cmok'){cmDraw(q('#cmv'),S,true);return q('#cmv').toBlob(bl=>fin(bl?new File([bl],'cover.jpg',{type:'image/jpeg'}):null),'image/jpeg',.92)}
    else return;
    sync();
  });
  q('#cmt').oninput=ev=>{cur().title=ev.target.value;lay();draw()};q('#cmu').oninput=ev=>{cur().sub=ev.target.value;draw()};
  q('#cmsr').oninput=ev=>{cur().rot=+ev.target.value;sync()};q('#cmfa').oninput=ev=>{cur().fa=+ev.target.value;sync()};
  q('#cmz').oninput=ev=>{cur().size=+ev.target.value;sync()};q('#cmg').oninput=ev=>{S.grain=+ev.target.value;sync()};q('#cmd2').oninput=ev=>{S.dim=+ev.target.value;sync()};
  q('#cmtci').oninput=ev=>{cur().tc=ev.target.value;sync()};q('#cmg1i').oninput=ev=>{cur().g1=ev.target.value;sync()};q('#cmg2i').oninput=ev=>{cur().g2=ev.target.value;sync()};q('#cmga').oninput=ev=>{cur().ga=+ev.target.value;sync()};q('#cmgci').oninput=ev=>{cur().gc=ev.target.value;sync()};
  q('#cmia').oninput=ev=>{S.ifa=+ev.target.value;sync()};
  /* image sliders only redraw the preview and refresh the value labels: no list rebuild per tick */
  [['#cmmz','size'],['#cmmx','x'],['#cmmy','y'],['#cmmr','rot'],['#cmmo','op'],['#cmmc','rad']].forEach(([id,k])=>{q(id).oninput=ev=>{const T=cur();if(T.type!=='img')return;T[k]=+ev.target.value;sl();draw()}});
  q('#cmlf').onchange=async ev=>{
    const fs=[...ev.target.files];ev.target.value='';let bad=0;
    for(const f of fs){
      if(S.T.length>=12){toast('That is enough layers for one cover');break}
      try{S.T.push(await cmLoadImg(f));S.k=S.T.length-1}catch(_){bad++}
    }
    if(bad)toast('Could not read that image');
    S.tab='tx';load();sync();
  };
  q('#cmlr2').onchange=async ev=>{const f=ev.target.files[0];ev.target.value='';const T=cur();if(!f||T.type!=='img')return;try{const L=await cmLoadImg(f);T.im=L.im;T.thumb=L.thumb;T.ar=L.ar;T.name=L.name;sync()}catch(_){toast('Could not read that image')}};
  /* drag a layer by its handle to reorder; the rows move live, the order is applied on release */
  q('#cmll').addEventListener('pointerdown',ev=>{
    const g=ev.target.closest('.cmgrip');if(!g)return;ev.preventDefault();
    const row=g.closest('.cmlr'),list=q('#cmll');try{g.setPointerCapture(ev.pointerId)}catch(_){}
    row.classList.add('drag');
    const mv=e2=>{
      for(const r of list.querySelectorAll('.cmlr:not(.bgr)')){
        if(r===row)continue;const bx=r.getBoundingClientRect();
        if(e2.clientY>bx.top&&e2.clientY<bx.bottom){
          const below=!!(row.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING),mid=bx.top+bx.height/2;
          if(below&&e2.clientY>mid)r.after(row);else if(!below&&e2.clientY<mid)r.before(row);
          break}}
    };
    const up=()=>{
      g.removeEventListener('pointermove',mv);g.removeEventListener('pointerup',up);g.removeEventListener('pointercancel',up);
      row.classList.remove('drag');
      const sel=S.T[S.k],order=[...list.querySelectorAll('.cmlr:not(.bgr)')].reverse().map(r=>S.T[+r.dataset.r]);
      if(order.length===S.T.length&&order.every(Boolean)){S.T=order;S.k=S.T.indexOf(sel)}
      sync();
    };
    g.addEventListener('pointermove',mv);g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);
  });q('#cmici').oninput=ev=>{S.igc=ev.target.value;sync()};
  qa('.cmcol').forEach(i=>i.oninput=ev=>{S.c[+i.dataset.k]=ev.target.value;S.pal=-1;sync()});
  {const cv=q('#cmv');let dr=null,rw=[50,50],sc=null;
   const pt=ev=>{const r=cv.getBoundingClientRect();return[(ev.clientX-r.left)/r.width*1024,(ev.clientY-r.top)/r.height*1024]};
   const lim=T=>T.type==='img'?[5,200]:[20,90];
   /* tap a layer on the preview to pick it (topmost first), then drag to move it; the round corner handle resizes it */
   const hit=ev=>{const [px,py]=pt(ev),W=1024;
     for(let i=S.T.length-1;i>=0;i--){const T=S.T[i];if(!T.bb||T.x==null)continue;const dx=px-T.x/100*W,dy=py-T.y/100*W,a=-(T.rot||0)*Math.PI/180,rx=dx*Math.cos(a)-dy*Math.sin(a),ry=dx*Math.sin(a)+dy*Math.cos(a);if(Math.abs(rx)<=T.bb.w/2+30&&Math.abs(ry)<=T.bb.h/2+30)return i}return -1};
   cv.onpointerdown=ev=>{try{cv.setPointerCapture(ev.pointerId)}catch(_){}
     const T0=S.T[S.k],[px,py]=pt(ev);
     if(S.tab==='tx'&&T0&&T0.bb&&T0.x!=null){const c=cmHandle(T0);if(Math.hypot(px-c[0],py-c[1])<=48){const d0=Math.hypot(px-T0.x/100*1024,py-T0.y/100*1024);if(d0>20){sc={T:T0,d0,s0:T0.size};dr=null;S.drag=false;return}}}
     const i=hit(ev);if(i>=0){if(i!==S.k){S.k=i;load()}S.tab='tx';sync()}dr=[ev.clientX,ev.clientY];{const T=cur();rw=[T.x==null?50:T.x,T.y==null?50:T.y];S.drag=true}};
   cv.onpointermove=ev=>{
     if(sc){const [px,py]=pt(ev),T=sc.T,d=Math.hypot(px-T.x/100*1024,py-T.y/100*1024),[a,b]=lim(T);T.size=Math.max(a,Math.min(b,sc.s0*d/sc.d0));cmDraw(cv,S);return}
     if(!dr)return;const T=cur(),r=cv.getBoundingClientRect();rw[0]=Math.max(0,Math.min(100,rw[0]+(ev.clientX-dr[0])/r.width*100));rw[1]=Math.max(0,Math.min(100,rw[1]+(ev.clientY-dr[1])/r.height*100));dr=[ev.clientX,ev.clientY];T.x=rw[0];T.y=rw[1];S.ga=cmSnap(S,T);cmDraw(cv,S)};
   cv.onpointerup=cv.onpointercancel=()=>{const was=S.drag||sc;dr=null;sc=null;S.drag=false;S.ga=null;if(was){cmDraw(cv,S);sl()}};
   cv.addEventListener('wheel',ev=>{const T=S.T[S.k];if(S.tab!=='tx'||!T||!T.bb)return;ev.preventDefault();const [a,b]=lim(T);T.size=Math.max(a,Math.min(b,T.size*(ev.deltaY<0?1.06:.94)));cmDraw(cv,S);sl()},{passive:false})}
  q('#cmpf').onchange=ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{if(S.imgUrl)URL.revokeObjectURL(S.imgUrl);S.imgUrl=u;S.img=im;S.style='photo';sync()};im.onerror=()=>{URL.revokeObjectURL(u);toast('Could not read that image')};im.src=u};
  e.addEventListener('pointerdown',ev=>{if(ev.target===e)fin(null)});
  document.addEventListener('keydown',kd,true);
  document.body.appendChild(e);load();sync();
})}

/* ===== END 17-covermaker.js ===== */


/* ===== BEGIN 18-init.js ===== */
/* static UI and init */
function ui(){
  try{const t=localStorage.getItem('tracks-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;else if(t==='custom'){document.documentElement.dataset.theme='custom';applyCustom(CT.hex)}}catch(e){}
  if(LS('tracks-mh'))$('#app').classList.add('mh');
  $('#app').insertAdjacentHTML('beforeend',`<button id="mshow" data-act="minishow" aria-label="Show player">${ic('chev',18)}</button>`);
  $('#plus').innerHTML=ic('plus',26);$('#qk').innerHTML=ic('qm',22);
  $('#app').insertAdjacentHTML('beforeend',`<div id="selbar"><div class="sr"><button class="ib" data-act="selexit" aria-label="Done">${ic('close',22)}</button><span id="selc">0 selected</span><button class="pill" data-act="selall">All</button></div><div class="sg"><button class="ib" data-act="selalbum" aria-label="Add to album">${ic('album',22)}</button><button class="ib" data-act="selpl" aria-label="Add to playlist">${ic('plist',22)}</button><button class="ib" data-act="selqueue" aria-label="Add to queue">${ic('qm',23)}</button><button class="ib" data-act="selcolor" aria-label="Change color">${ic('palette',22)}</button><button class="ib" data-act="seltag" aria-label="Tag artist and album">${ic('tag',22)}</button><button class="ib" data-act="selexp" aria-label="Export selected songs">${ic('dlsel',22)}</button><button class="ib" id="selrm" data-act="selrm" aria-label="Remove from this list">${ic('minus',22)}</button><button class="ib" data-act="seldel" aria-label="Delete songs">${ic('trash',22)}</button><button class="ib gb" data-act="gmove" aria-label="Move to folder">${ic('move',22)}</button><button class="ib gb" data-act="gpos" aria-label="Change position">${ic('reorder',22)}</button><button class="ib gb" data-act="gdel" aria-label="Delete">${ic('trash',22)}</button></div></div>`);
  $('#gear').innerHTML=ic('gear',24);paintTheme();applyLayout();
  new ResizeObserver(()=>document.documentElement.style.setProperty('--tp',$('#top').offsetHeight+'px')).observe($('#top'));
  $('#tb').innerHTML=`<div class="sb" id="sb"><button class="sbi" data-act="search" aria-label="Search">${ic('search',22)}</button><input id="sq" type="search" placeholder="Search songs, artists, albums" autocomplete="off" enterkeyhint="search" aria-label="Search songs"><button class="sbx" data-act="clearsearch" aria-label="Clear search">${ic('close',20)}</button></div><button class="pill" id="selbtn" data-act="select" aria-label="Select songs">${ic('sel',20)}</button><button class="pill" id="flt" data-act="filter">${ic('filter',18)}<span id="fl"></span></button>`;
  tbmApply();
  let sqA=0;
  $('#sq').oninput=()=>{view.q=$('#sq').value;clearTimeout(sqT);if(songs.length<400)render();else sqT=setTimeout(render,160);
    clearTimeout(sqA);const q=view.q.trim();if(q)sqA=setTimeout(()=>{const n=document.querySelectorAll('#main .row').length;say(n?n+(n===1?' song found':' songs found'):'No songs found')},700)};
  $('#sq').onblur=()=>{if(!$('#sq').value)closeSearch()};
  $('#mini').innerHTML=`<video class="mbv mv" muted loop playsinline preload="none" disablepictureinpicture tabindex="-1" aria-hidden="true"></video><button class="mhide" data-act="minihide" aria-label="Hide player">${ic('chev',18)}</button><div class="m1"><div class="mcv" id="mc"></div><div class="t"><b id="mt"></b><span id="ms"></span></div>${likeBtn()}${oneBtn()}<button class="ib" data-act="minialbum" aria-label="Add to album">${ic('album',22)}</button><button class="ib" data-act="miniplaylist" aria-label="Add to playlist">${ic('plist',22)}</button></div>
  <div class="m3"><span id="mct">0:00</span><input type="range" class="rng" id="msk" min="0" max="1000" value="0" style="--f:rgb(var(--ac))" aria-label="Seek"><span id="mdt">0:00</span></div><div class="m2"><button class="ib" data-act="vol" data-vi data-s="22" aria-label="Volume">${ic('vol',22)}</button><div class="mvs"><input type="range" class="rng" id="mvl" min="0" max="100" value="${Math.round(uvol*100)}" style="--p:${Math.round(uvol*100)}%;--f:rgb(var(--ac))" aria-label="Volume"><button class="ib mt2" data-act="mute" aria-label="Mute or unmute">${ic('volx',16)}</button><button class="ib nmb mnm" data-act="norm" aria-pressed="false" aria-label="Normalize volume" title="Normalize volume">${ic('norm',17)}</button></div><button class="ib tg" data-act="shuffle" aria-label="Shuffle"></button><button class="ib" data-act="prev" aria-label="Previous">${ic('prev',24)}</button><button class="ib mp" id="mp" data-act="toggle" aria-label="Play or pause"></button><button class="ib" data-act="next" aria-label="Next">${ic('next',24)}</button><button class="ib tg" data-act="repeat" aria-label="Repeat"></button><button class="ib" data-act="qopen" aria-label="Queue">${ic('qm',22)}</button></div>`;
  $('#app').insertAdjacentHTML('beforeend',`<div id="vp"><button class="ib mt" data-act="mute" data-vi data-s="20" aria-label="Mute or unmute">${ic('vol',20)}</button><input type="range" class="rng" id="vol" min="0" max="100" value="${Math.round(uvol*100)}" style="--p:${Math.round(uvol*100)}%" aria-label="Volume"></div>`);
  $('#vol').oninput=e=>{setVol(e.target.value/100);vpTimer()};
  $('#mvl').oninput=e=>{setVol(e.target.value/100);vpTimer()};nmPaint();
  $('#msk').oninput=e=>{if(vD())vSeek(e.target.value/1000*vD());e.target.style.setProperty('--p',(e.target.value/10)+'%');$('#mct').textContent=fmt(vT())};
  $('#msk').onpointerdown=()=>{seeking=true};
  $('#app').insertAdjacentHTML('beforeend',`<div id="qscrim" aria-hidden="true"></div><div id="qp"><div class="qh"><h3>Queue</h3><div class="qa"><button class="ovx" data-act="qshuf" aria-label="Shuffle upcoming songs">${ic('shuffle',18)}</button><button class="ovx" id="qundo" data-act="qundo" aria-label="Undo last queue change" title="Undo" disabled>${ic('undo',18)}</button><button class="pill" data-act="qclear" title="Remove everything after the current song">Clear all</button><button class="ovx" data-act="qclose" aria-label="Close queue">${ic('close',16)}</button></div></div><div id="ql"></div></div>`);
  $('#mini .m1').addEventListener('click',e=>{if(e.target.closest('[data-act]'))return;openFull()});
  $('#app').insertAdjacentHTML('beforeend',`<aside id="np" aria-label="Now playing"><div class="npg" id="npg" role="separator" aria-orientation="vertical" aria-label="Drag to resize the panel" title="Drag to resize (double-click to reset)"></div><div class="npge" id="npge"></div><div class="nph"><b>Now playing</b><span class="nphr"><button class="ib" data-npa="full" aria-label="Open full player" title="Full screen player">${ic('npx',22)}</button></span></div><div class="npc" id="npc" data-npa="full"></div><div class="npi"><div class="npn"><h2 id="npt"></h2><p id="nps"></p></div>${likeBtn()}${oneBtn()}</div><div class="npl" id="npl"></div><button type="button" class="npsync" data-npa="resync" tabindex="-1" aria-hidden="true" aria-label="Sync lyrics with the song" title="Sync with the song">${ic('lysync',18)}<span>Resync</span></button></aside><div id="npb"><div class="nl"><div class="nc" id="nbc" data-npa="full"></div><div class="nt"><b id="nbt"></b><span id="nbs"></span></div><div class="npa">${likeBtn()}${oneBtn()}<button class="ib" data-act="minialbum" aria-label="Add to album" title="Add to album">${ic('album',22)}</button><button class="ib" data-act="miniplaylist" aria-label="Add to playlist" title="Add to playlist">${ic('plist',22)}</button><button class="ib" data-act="editfull" aria-label="Edit song details" title="Edit song details">${ic('edit',22)}</button><button class="ib npm" data-act="npmore" aria-label="More options" title="Like, add to album or playlist, edit details">${ic('dots',22)}</button></div></div><div class="nm"><div class="nctl"><button class="ib tg" data-act="shuffle" aria-label="Shuffle"></button><button class="ib" data-act="prev" aria-label="Previous">${ic('prev',24)}</button><button class="ib mp" id="nbp" data-act="toggle" aria-label="Play or pause"></button><button class="ib" data-act="next" aria-label="Next">${ic('next',24)}</button><button class="ib tg" data-act="repeat" aria-label="Repeat"></button></div><div class="nsk"><span id="nbct">0:00</span><input type="range" class="rng" id="nbsk" min="0" max="1000" value="0" aria-label="Seek"><span id="nbdt">0:00</span></div></div><div class="nr"><button class="ib${NP.ly?' on':''}" data-npa="ly" aria-label="Show lyrics" title="Lyrics">${ic('mic',22)}</button><button class="ib nmb pnm" data-act="norm" aria-pressed="false" aria-label="Normalize volume" title="Normalize volume">${ic('norm',22)}</button><button class="ib" data-act="qopen" aria-label="Queue" title="Queue (hold for the full queue)">${ic('qm',22)}<svg class="qring" viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="17"/></svg></button><span class="nvg"><button class="ib" data-act="outdev" aria-label="Output device" title="Output device">${ic('out',22)}</button><button class="ib mt" data-act="mute" data-vi data-s="20" aria-label="Mute or unmute">${ic('vol',20)}</button><input type="range" class="rng" id="nbvl" min="0" max="100" value="${Math.round(uvol*100)}" style="--p:${Math.round(uvol*100)}%" aria-label="Volume"></span></div></div>`);
  $('#np').addEventListener('click',npClick);$('#npb').addEventListener('click',npClick);$('#npb').addEventListener('wheel',npbWheel,{passive:false});nmPaint();
  $('#nbsk').oninput=e=>{if(vD())vSeek(e.target.value/1000*vD());e.target.style.setProperty('--p',(e.target.value/10)+'%');$('#nbct').textContent=fmt(vT())};
  $('#nbsk').onpointerdown=()=>{seeking=true};
  $('#nbvl').oninput=e=>setVol(e.target.value/100);
  ['wheel','touchstart','touchmove','pointerdown'].forEach(ev=>$('#npl').addEventListener(ev,()=>{NP.user=Date.now();if(ev==='wheel'||ev==='touchmove')npFree(true)},{passive:true}));
  npApply();
  syncCtl();
}
/* ===== Mix editor (Spotify-style Automix extras, both interfaces) =====
   - Volume shapes (MXV) and bass-swap shapes (MXE): pure functions of k (0..1 through the overlap), used by the live mix (xfLaunch) and by the editor preview.
   - Saved mixes per album / playlist and pair of songs in tracks-mx: {p preset, vol, eq, W length, m0 where the mix starts in the old song, tin where the new song starts, rate, gr beat grids}.
   - The bass swap uses a low-shelf filter on each song (fxBass for the player, g._bass for the fading ghost), only when the audio graph is already running.
   - Mixes belong to an album or playlist (menu > Mix, mxList) and only play while the queue comes from it.
   - mxEdit(a,b,collectionKey) opens the full-screen editor: two waveforms, the curves, presets, volume and EQ pickers, a preview. */
const MXS=t=>{t=t<0?0:t>1?1:t;return t*t*(3-2*t)};
const mxC=(v,a,b)=>v<a?a:v>b?b:v;
const MXV={
  smooth:{n:'Smooth crossfade',f:k=>{const s=MXS(k);return[Math.cos(s*Math.PI/2),Math.sin(s*Math.PI/2)]}},
  lin:{n:'Linear crossfade',f:k=>[1-k,k]},
  fade:{n:'Fade out, then in',f:k=>[1-MXS(k/.6),MXS((k-.4)/.6)]},
  rise:{n:'Rise',f:k=>[1-MXS((k-.45)/.55),MXS(k/.9)]},
  hold:{n:'Hold both loud',f:k=>[1-MXS((k-.75)/.25),MXS(k/.25)]},
  slow:{n:'Slow burn',f:k=>[1-k*k*k,k*k]},
  quick:{n:'Quick in, long out',f:k=>[1-MXS((k-.2)/.8),MXS(k/.25)]},
  dip:{n:'Dip to silence',f:k=>[1-MXS(k/.45),MXS((k-.55)/.45)]},
  cut:{n:'Cut at center',f:k=>k<.5?[1,0]:[0,1]},
  custom:{n:'Custom',f:(k,o)=>{const c=(o&&o.c)||MXC;return[1-MXS((k-c[0])/Math.max(.02,c[1]-c[0])),MXS((k-c[2])/Math.max(.02,c[3]-c[2]))]}}
};
const MXC=[.2,1,0,.8],MXB=[.5,.06];   /* custom volume: old fades from..to, new fades from..to. custom bass: swap point, swap width (all 0..1 of the overlap) */
const mxSw=(k,at,w)=>{const s=MXS((k-(at-w/2))/w);return[1-s,s]};
const MXE={
  none:{n:'None',f:k=>[1,1]},
  center:{n:'Center bass swap',f:k=>mxSw(k,.5,.06)},
  early:{n:'Early bass swap',f:k=>mxSw(k,.31,.06)},
  late:{n:'Late bass swap',f:k=>mxSw(k,.69,.06)},
  blend:{n:'Gradual bass blend',f:k=>mxSw(k,.5,.6)},
  clear:{n:'Old bass leaves early',f:k=>[1-MXS(k/.25),1]},
  build:{n:'New bass drops at the end',f:k=>[1-MXS((k-.6)/.2),MXS((k-.8)/.06)]},
  custom:{n:'Custom swap',f:(k,o)=>{const b=(o&&o.b)||MXB;return mxSw(k,b[0],Math.max(.02,b[1]))}}
};
const MXP={auto:{n:'Auto'},fade:{n:'Fade',vol:'fade',eq:'none',W:5},rise:{n:'Rise',vol:'rise',eq:'early',W:10},blend:{n:'Blend',vol:'smooth',eq:'center',W:16},cut:{n:'Cut',vol:'cut',eq:'none',W:2},
  djswap:{n:'DJ swap',vol:'hold',eq:'center',W:12},long:{n:'Long mix',vol:'smooth',eq:'blend',W:24},burn:{n:'Slow burn',vol:'slow',eq:'late',W:18},slam:{n:'Slam',vol:'quick',eq:'clear',W:4},
  drop:{n:'Drop',vol:'rise',eq:'build',W:12},breath:{n:'Breather',vol:'dip',eq:'none',W:6},radio:{n:'Radio',vol:'quick',eq:'none',W:8}};
/* presets the person made: [{id,n,vol,eq,W,c,b}] */
let mxUP=[];try{const j=JSON.parse(LS('tracks-mxp')||'[]');if(Array.isArray(j))mxUP=j.filter(q=>q&&q.id&&MXV[q.vol]&&MXE[q.eq]&&q.W>0)}catch(e){}
const mxUPSave=()=>LS('tracks-mxp',JSON.stringify(mxUP));
const mxPre=id=>MXP[id]||mxUP.find(q=>q.id===id);
/* put a preset on a mix, keeping the point where the mix ends */
function mxApply(m,id,dA){
  const q=mxPre(id);if(!q||!q.vol)return;const end=m.m0+m.W;
  m.p=id;m.vol=q.vol;m.eq=q.eq;m.c=q.c?q.c.slice():null;m.b=q.b?q.b.slice():null;
  m.W=mxC(q.W,2,Math.max(2,Math.min(24,dA)));m.m0=mxC(end-m.W,0,Math.max(0,dA-m.W));
}
const mxRec=m=>({p:m.p,vol:m.vol,eq:m.eq,c:m.c||null,b:m.b||null,W:Math.round(m.W*100)/100,m0:Math.round(m.m0*1000)/1000,tin:Math.round(m.tin*1000)/1000,rate:m.rate||1,gr:m.gr||null});
let mxMap={};try{mxMap=JSON.parse(LS('tracks-mx')||'{}')||{}}catch(e){}
/* keys: "al:<album id>/<song a>><song b>" or "pl:<playlist id>/...". Pair-only keys from the older editor are not used any more */
const mxKey=(k,a,b)=>k+'/'+a.id+'>'+b.id;
const mxColl=k=>k.slice(0,3)==='al:'?albumSongs(k.slice(3)):plSongs(k.slice(3));
function mxSave(){try{if(songs.length){const ids=new Set(songs.map(x=>x.id));for(const k of Object.keys(mxMap)){const p=k.slice(k.indexOf('/')+1).split('>');if(k.indexOf('/')>0&&(p.length!==2||!ids.has(p[0])||!ids.has(p[1])))delete mxMap[k]}}}catch(e){}LS('tracks-mx',JSON.stringify(mxMap))}
/* the mix for a -> b that belongs to the album / playlist being played: everything in the queue has to come from it */
function mxFind(a,b){
  const tail='/'+a.id+'>'+b.id;let best=null,size=Infinity;
  for(const k of Object.keys(mxMap)){
    if(!k.endsWith(tail))continue;
    const ids=new Set(mxColl(k.slice(0,-tail.length)).map(x=>x.id));
    if(queue.length&&ids.size<size&&queue.every(i=>ids.has(i))){best=mxMap[k];size=ids.size}
  }
  return best;
}
/* how long before the end a saved mix needs the player to start watching (0 = none) */
function mxFar(){
  if(!Object.keys(mxMap).length)return 0;
  const a=songById(cur),b=a&&xfPeek(),p=b&&mxSaved(a,b);return p?p.lead+3:0;
}
const mxEnd=s=>s.id===cur&&isFinite(au.duration)&&au.duration>0?amEnd():(effDur(s)||s.dur||0);
/* the plan the player uses for a pair the person saved (null = none) */
function mxSaved(a,b){
  const m=mxFind(a,b),end=mxEnd(a);if(!m||!end||!(m.W>0))return null;
  const W=Math.min(m.W,end-m.m0-.1);if(W<.5||m.m0<0)return null;
  return{kind:'cross',out:W,inn:W,W,cv:'pow',lead:end-m.m0,tin:m.tin||0,rate:m.rate||1,gr:m.gr||null,auto:'user',mx:{vol:m.vol,eq:m.eq,c:m.c,b:m.b}};
}
/* what Auto would do for this pair, as an editable record */
function mxAuto(a,b){
  const A=amUse(a),B=amUse(b),end=mxEnd(a),Wd=[4,6,9][xfS.aml]||6;let p=null;
  try{if(A&&B&&end)p=amMixPlan(A,B,{len:xfS.aml,bm:xfS.bm,end})}catch(e){}
  if(p)return{p:'auto',vol:'smooth',eq:(xfS.eq&&p.mode==='beat')?'center':'none',W:p.W,m0:Math.max(0,end-p.lead),tin:p.tin||0,rate:p.rate||1,gr:p.gr||null};
  return{p:'auto',vol:'smooth',eq:'none',W:Wd,m0:Math.max(0,end-Wd),tin:(B&&B.s0>.15)?B.s0:0,rate:1,gr:null};
}
/* bass swap in the live mix */
function mxRoute(g,pl){
  g._bass=null;
  if(!pl||!pl.mx||!MXE[pl.mx.eq]||pl.mx.eq==='none'||!fxGain||!fxAC||fxAC.state!=='running')return;
  try{const s=fxAC.createMediaElementSource(g),f=fxAC.createBiquadFilter();f.type='lowshelf';f.frequency.value=200;f.gain.value=0;s.connect(f);f.connect(fxAC.destination);g._bass=f}catch(e){g._bass=null}
}
function mxBass(f,b){if(!f)return;try{f.gain.setTargetAtTime(-30*(1-b),f.context.currentTime,.02)}catch(e){}}
function mxEqStart(pl,g){if(g._bass&&fxBass)mxBass(fxBass,MXE[pl.mx.eq].f(0,pl.mx)[1])}
function mxEqTick(pl,k,g){if(!g._bass||!fxBass)return;const q=MXE[pl.mx.eq].f(k,pl.mx);mxBass(fxBass,q[1]);mxBass(g._bass,q[0])}
function mxBassReset(){try{if(fxBass&&fxAC){const t=fxAC.currentTime;fxBass.gain.cancelScheduledValues(t);fxBass.gain.setTargetAtTime(0,t,.05)}}catch(e){}}
/* the audio graph has to be made inside a tap, so the first tap or key press builds it when Automix wants a bass swap */
function mxPrime(){if(!fxGain&&((xfS.st==='auto'&&xfS.eq)||Object.values(mxMap).some(m=>m.eq&&m.eq!=='none')))fxGraph()}
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,mxPrime,true));
/* Camelot keys */
const mxCam=k=>{if(k==null)return null;const mn=k>=12,t=k%12,r=mn?(t+3)%12:t,n=((7+(r*7)%12)%12)+1;return{n,l:mn?'A':'B',s:n+(mn?'A':'B')}};
const mxKeyOK=(p,q)=>{if(!p||!q)return true;if(p.l===q.l){const d=Math.abs(p.n-q.n);return d===0||d===1||d===11}return p.n===q.n};
/* waveform peaks, 20 per second, kept in memory only */
const mxPkC=new Map();
async function mxPk(s){
  const k=s.id+':'+s.blob.size;if(mxPkC.has(k))return mxPkC.get(k);
  let r={pk:new Float32Array(0),sc:1};
  try{
    const d=await amDecode(s);
    if(d){const st=Math.max(1,Math.round(d.sr*.05)),n=Math.ceil(d.x.length/st),pk=new Float32Array(n);
      for(let i=0;i<n;i++){let m=0;const e=Math.min(d.x.length,(i+1)*st);for(let j=i*st;j<e;j++){const v=d.x[j]<0?-d.x[j]:d.x[j];if(v>m)m=v}pk[i]=m}
      const so=Array.from(pk).sort((u,v)=>u-v);r={pk,sc:Math.max(.02,so[Math.floor(so.length*.97)]||1)}}
  }catch(e){}
  if(mxPkC.size>6)mxPkC.delete(mxPkC.keys().next().value);
  mxPkC.set(k,r);return r;
}
function mxEdit(a,b,ck,done){
  const old=document.getElementById('mxed');if(old)old.remove();
  const was=!au.paused;if(was)au.pause();
  const key=mxKey(ck,a,b),saved=mxMap[key];let m=Object.assign({},saved||mxAuto(a,b)),dirty=0,PA=null,PB=null,pv=null,ac=null,head=null;
  const dA=()=>mxEnd(a),dB=()=>mxEnd(b);
  const el=document.createElement('div');el.id='mxed';el.className='mxed';
  const card=(s,id)=>`<div class="mxt"><div class="mxcv">${cover(songCover(s),s.name)}</div><div class="mxtx"><b>${esc(s.name)}</b><span>${esc(s.artist||'')}</span></div><div class="mxmt" id="${id}"></div></div>`;
  el.innerHTML=`<div class="mxw"><div class="mxh"><button type="button" class="mxi mxclose" id="mx-x" aria-label="Close">${ic('close',24)}</button><span></span><button type="button" class="mxi" id="mx-k" aria-label="More">\u22EE</button><button type="button" class="mxsv" id="mx-s">Save</button></div>
  <div class="mxmn" id="mx-mn" hidden><button type="button" data-a="auto">Reset to Auto</button><button type="button" data-a="del">Remove this mix</button></div>
  ${card(a,'mx-ia')}
  <div class="mxpl"><canvas id="mx-c" aria-label="Transition editor. Drag the top or bottom waveform sideways to move the mix."></canvas><button type="button" class="mxpb" id="mx-p" aria-label="Preview"></button></div>
  ${card(b,'mx-ib')}
  <div class="mxsc"><span>Presets</span></div>
  <div class="mxpr" id="mx-pr"></div>
  <div class="mxsc"><span>Customize</span></div>
  <label class="mxdd"><i style="background:#3aa7e3"></i><span>Volume</span><select id="mx-v">${Object.keys(MXV).map(k=>`<option value="${k}">${MXV[k].n}</option>`).join('')}</select></label>
  <label class="mxdd"><i style="background:#f7c531"></i><span>EQ</span><select id="mx-e">${Object.keys(MXE).map(k=>`<option value="${k}">${MXE[k].n}</option>`).join('')}</select></label>
  <label class="mxdd"><i style="background:#888"></i><span>Length</span><input type="range" id="mx-l" min="2" max="24" step=".5"><b id="mx-lv"></b></label>
  <div id="mx-cv">${['Old: fade starts','Old: fade ends','New: fade starts','New: fade ends'].map((n,i)=>`<label class="mxdd mxsub"><span>${n}</span><input type="range" data-c="${i}" min="0" max="100" step="1"><b></b></label>`).join('')}</div>
  <div id="mx-ce">${['Bass swap point','Swap smoothness'].map((n,i)=>`<label class="mxdd mxsub"><span>${n}</span><input type="range" data-b="${i}" min="${i?2:5}" max="${i?100:95}" step="1"><b></b></label>`).join('')}</div>
  <label class="mxdd"><i style="background:#8a63d2"></i><span>Match tempo</span><input type="checkbox" id="mx-tm"></label>
  <div class="mxown"><input type="text" id="mx-nm" maxlength="24" placeholder="Name this preset" aria-label="Preset name"><button type="button" class="mxbtn" id="mx-sp">Save preset</button><button type="button" class="mxbtn dg" id="mx-dp">Delete preset</button></div></div>`;
  const chips=()=>{$e('#mx-pr').innerHTML=Object.keys(MXP).concat(mxUP.map(q=>q.id)).map(k=>`<button type="button" data-p="${esc(k)}" class="${k===m.p?'on':''}">${k==='auto'?'\u2726 ':''}${esc(mxPre(k).n)}</button>`).join('')};
  document.body.appendChild(el);
  const $e=s=>el.querySelector(s),c=$e('#mx-c'),btn=$e('#mx-p');
  const pad=n=>String(n).padStart(2,'0'),dt=t=>pad(Math.floor(t/60))+':'+pad(Math.round(t%60));
  const head2=(s,id,ca,other)=>{
    const A=amUse(s),k=A&&A.ky!=null?mxCam(A.ky):null,ok=mxKeyOK(k,other),beat=!!m.gr&&Math.abs((m.rate||1)-1)<.1;
    $e('#'+id).innerHTML=`<div class="mxbp ${beat||!A?'':'bad'}">${beat||!A?'':'<i>!</i>'}${A&&A.bpm?Math.round(A.bpm)+' bpm':'\u2014'}</div><div class="mxkd">${k?`<em class="${ok?'':'bad'}">${k.s}</em>`:''}<span>${dt(mxEnd(s))}</span></div>`;
  };
  const keyOf=s=>{const A=amUse(s);return A&&A.ky!=null?mxCam(A.ky):null};
  const paintHead=()=>{head2(a,'mx-ia',0,keyOf(b));head2(b,'mx-ib',0,keyOf(a))};
  const geo=()=>{const w=c.clientWidth,h=c.clientHeight,x0=w*.152,x1=w*.848;return{w,h,x0,x1,pps:(x1-x0)/m.W,A0:h*.055,A1:h*.445,B0:h*.555,B1:h*.945}};
  function draw(){
    const r=devicePixelRatio||1,g=geo();
    if(c.width!==Math.round(g.w*r)||c.height!==Math.round(g.h*r)){c.width=Math.round(g.w*r);c.height=Math.round(g.h*r)}
    const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,g.w,g.h);
    x.fillStyle='rgba(128,128,128,.16)';x.beginPath();x.roundRect?x.roundRect(g.x0,0,g.x1-g.x0,g.h,26):x.rect(g.x0,0,g.x1-g.x0,g.h);x.fill();
    const wave=(P,tOf,c1,c2,y0,y1,dim)=>{
      if(!P){x.fillStyle='rgba(128,128,128,.5)';x.font='13px sans-serif';x.fillText('Loading waveform\u2026',12,(y0+y1)/2);return}
      const cy=(y0+y1)/2,hh=(y1-y0)/2*.92;
      for(let px=0;px<g.w;px+=3){
        const t=tOf(px),i=Math.floor(t/.05);if(t<0||i<0||i>=P.pk.length)continue;
        const v=Math.min(1,Math.max(P.pk[i],.012*P.sc)/P.sc),d=dim(px);x.globalAlpha=d?.32:1;
        x.fillStyle=c1;x.fillRect(px,cy-hh*v,2,hh*v*2);x.fillStyle=c2;x.fillRect(px,cy-hh*v*.5,2,hh*v);
      }x.globalAlpha=1;
    };
    wave(PA,px=>m.m0+(px-g.x0)/g.pps,'#2f55e6','#1d36a8',g.A0,g.A1,px=>px>g.x1);
    wave(PB,px=>m.tin+(px-g.x0)/g.pps*(m.rate||1),'#d98f33','#8a4f1f',g.B0,g.B1,px=>px<g.x0);
    const V=(MXV[m.vol]||MXV.smooth).f,E=(MXE[m.eq]||MXE.none).f,vf=k=>V(k,m),ef=k=>E(k,m);
    const line=(fn,idx,y0,y1,col)=>{x.strokeStyle=col;x.lineWidth=4;x.lineJoin='round';x.lineCap='round';x.beginPath();
      for(let i=0;i<=100;i++){const k=i/100,v=fn(k)[idx],px=g.x0+k*(g.x1-g.x0),py=y1-v*(y1-y0);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()};
    line(vf,0,g.A0,g.A1,'#3aa7e3');line(vf,1,g.B0,g.B1,'#3aa7e3');
    if(m.eq!=='none'){line(ef,0,g.A0,g.A1,'#f7c531');line(ef,1,g.B0,g.B1,'#f7c531')}
    if(head!=null){const px=g.x0+(head-m.m0)*g.pps;x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=2;x.beginPath();x.moveTo(px,0);x.lineTo(px,g.h);x.stroke()}
  }
  const sync=()=>{
    chips();
    $e('#mx-v').value=m.vol;$e('#mx-e').value=m.eq;const l=$e('#mx-l');l.value=m.W;l.style.setProperty('--p',((m.W-2)/22*100)+'%');$e('#mx-lv').textContent=(Math.round(m.W*10)/10)+' s';
    $e('#mx-cv').hidden=m.vol!=='custom';$e('#mx-ce').hidden=m.eq!=='custom';
    el.querySelectorAll('[data-c],[data-b]').forEach(i=>{const v=Math.round((i.dataset.c!=null?(m.c||MXC)[+i.dataset.c]:(m.b||MXB)[+i.dataset.b])*100);i.value=v;i.nextElementSibling.textContent=v+'%'});
    $e('#mx-tm').checked=!!m.gr||(m.rate||1)!==1;
    $e('#mx-dp').hidden=!mxUP.some(q=>q.id===m.p);
    paintHead();draw();
  };
  const clampM=()=>{m.W=mxC(m.W,2,Math.max(2,Math.min(24,dA())));m.m0=mxC(m.m0,0,Math.max(0,dA()-m.W));m.tin=mxC(m.tin,0,Math.max(0,dB()-2))};
  const stop=()=>{
    if(!pv)return;const p=pv;pv=null;clearInterval(p.iv);head=null;
    try{p.ga.pause();p.gb.pause();URL.revokeObjectURL(p.ga.src);URL.revokeObjectURL(p.gb.src)}catch(e){}
    p.nodes.forEach(n=>{try{n.disconnect()}catch(e){}});btn.classList.remove('on');draw();
  };
  async function play(){
    if(pv)return stop();
    try{
      if(!ac){const C=window.AudioContext||window.webkitAudioContext;ac=new C({latencyHint:'playback'});try{if(OUT.id&&ac.setSinkId)ac.setSinkId(OUT.id).catch(()=>{})}catch(_){}}
      await ac.resume();
    }catch(e){return toast('Preview is not supported in this browser')}
    const ga=xfGhost(a),gb=xfGhost(b);ga.volume=1;gb.volume=1;
    const mk=g=>{const s=ac.createMediaElementSource(g),f=ac.createBiquadFilter(),gn=ac.createGain();f.type='lowshelf';f.frequency.value=200;f.gain.value=0;s.connect(f);f.connect(gn);gn.connect(ac.destination);return{s,f,gn}};
    const A=mk(ga),B=mk(gb);B.gn.gain.value=0;
    const mm=Object.assign({},m),V=(MXV[mm.vol]||MXV.smooth).f,E=(MXE[mm.eq]||MXE.none).f,vf=k=>V(k,mm),ef=k=>E(k,mm);
    try{gb.playbackRate=mm.rate||1}catch(_){}
    try{ga.currentTime=Math.max(0,mm.m0-5)}catch(_){}
    const me={ga,gb,nodes:[A.s,A.f,A.gn,B.s,B.f,B.gn],started:0,sy:0,hold:0};pv=me;btn.classList.add('on');
    await new Promise(r=>{ga.addEventListener('canplay',r,{once:true});setTimeout(r,1500)});
    if(pv!==me)return;
    ga.play().catch(()=>{});
    me.iv=setInterval(()=>{
      if(pv!==me)return;
      const t=ga.currentTime,now=ac.currentTime;head=t;
      if(!me.started&&t>=mm.m0-.02){me.started=1;try{gb.currentTime=mm.tin}catch(_){}gb.play().catch(()=>{})}
      const k=me.started?(t-mm.m0)/mm.W:-1;
      if(me.started&&mm.gr){
        if(!me.sy&&gb.currentTime>mm.tin+.02){me.sy=1;me.hold=performance.now()+250;const tg=amSyncPos(mm.gr,ga.currentTime+.05,mm.tin);if(Math.abs(tg-gb.currentTime)>.02)try{gb.currentTime=tg}catch(_){}}
        else if(me.sy&&performance.now()>me.hold){const q=amLock(mm.gr,ga.currentTime,gb.currentTime);try{gb.playbackRate=Math.max(.9,Math.min(1.1,(mm.rate||1)*q.f))}catch(_){}}
      }
      const kk=mxC(k,0,1),v=k<0?[1,0]:(k>1?[0,1]:vf(kk)),q=k<0?[1,0]:ef(kk);
      A.gn.gain.setTargetAtTime(v[0],now,.012);B.gn.gain.setTargetAtTime(v[1],now,.012);
      A.f.gain.setTargetAtTime(-30*(1-q[0]),now,.02);B.f.gain.setTargetAtTime(-30*(1-q[1]),now,.02);
      draw();
      if(t>mm.m0+mm.W+4||ga.ended)stop();
    },25);
  }
  const close=()=>{stop();try{ac&&ac.close()}catch(e){}el.remove();removeEventListener('keydown',esc2);removeEventListener('resize',draw);if(was)au.play().catch(()=>{});if(done)done()};
  const esc2=e=>{if(e.key==='Escape')close()};addEventListener('keydown',esc2);
  btn.onclick=play;$e('#mx-x').onclick=close;
  $e('#mx-s').onclick=()=>{mxMap[key]=mxRec(m);mxSave();mxPrime();toast('Transition saved');close()};
  $e('#mx-k').onclick=()=>{const mn=$e('#mx-mn');mn.hidden=!mn.hidden};
  $e('#mx-mn').onclick=e=>{
    const b2=e.target.closest('button');if(!b2)return;$e('#mx-mn').hidden=true;stop();
    if(b2.dataset.a==='del'){delete mxMap[key];mxSave();toast('Mix removed');return close()}
    dirty=0;Object.assign(m,{c:null,b:null},mxAuto(a,b));sync();
  };
  $e('#mx-pr').onclick=e=>{
    const b2=e.target.closest('button');if(!b2)return;const id=b2.dataset.p;stop();dirty=1;
    if(id==='auto')Object.assign(m,{c:null,b:null},mxAuto(a,b));else mxApply(m,id,dA());
    sync();
  };
  const edit=()=>{stop();dirty=1;m.p='custom'};
  /* switching to Custom starts from sensible points */
  $e('#mx-v').onchange=e=>{edit();m.vol=e.target.value;if(m.vol==='custom'&&!m.c)m.c=MXC.slice();sync()};
  $e('#mx-e').onchange=e=>{edit();m.eq=e.target.value;if(m.eq==='custom'&&!m.b)m.b=MXB.slice();sync()};
  $e('#mx-l').oninput=e=>{edit();const end=m.m0+m.W;m.W=+e.target.value;m.m0=end-m.W;clampM();sync()};
  el.querySelectorAll('[data-c]').forEach(i=>i.oninput=()=>{
    edit();const n=+i.dataset.c,c=(m.c||MXC).slice();c[n]=+i.value/100;
    const o=n^1;if(n%2===0&&c[o]<c[n])c[o]=c[n];if(n%2===1&&c[o]>c[n])c[o]=c[n];   /* a fade cannot end before it starts */
    m.c=c;sync();
  });
  el.querySelectorAll('[data-b]').forEach(i=>i.oninput=()=>{edit();const v=(m.b||MXB).slice();v[+i.dataset.b]=+i.value/100;m.b=v;sync()});
  $e('#mx-tm').onchange=e=>{
    stop();dirty=1;
    if(e.target.checked){const q=mxAuto(a,b);m.rate=q.rate;m.gr=q.gr;m.tin=q.tin;if(!q.gr)toast('These two songs cannot be beat-matched')}
    else{m.rate=1;m.gr=null}
    sync();
  };
  $e('#mx-sp').onclick=()=>{
    const n=$e('#mx-nm').value.trim();if(!n)return $e('#mx-nm').focus();
    const old=mxUP.find(q=>q.n.toLowerCase()===n.toLowerCase()),q={id:old?old.id:'u'+Date.now().toString(36),n,vol:m.vol,eq:m.eq,W:m.W,c:m.c?m.c.slice():null,b:m.b?m.b.slice():null};
    if(old)mxUP[mxUP.indexOf(old)]=q;else mxUP.push(q);
    mxUPSave();m.p=q.id;dirty=1;$e('#mx-nm').value='';sync();toast('Preset saved');
  };
  $e('#mx-dp').onclick=()=>{mxUP=mxUP.filter(q=>q.id!==m.p);mxUPSave();m.p='custom';sync();toast('Preset deleted')};
  let dr=null;
  c.onpointerdown=e=>{stop();const rc=c.getBoundingClientRect();dr={lane:e.clientY-rc.top<rc.height/2?'a':'b',x:e.clientX,m0:m.m0,tin:m.tin};c.setPointerCapture(e.pointerId);e.preventDefault()};
  c.onpointermove=e=>{
    if(!dr)return;const g=geo(),d=(e.clientX-dr.x)/g.pps;dirty=1;
    if(dr.lane==='a')m.m0=mxC(dr.m0-d,0,Math.max(0,dA()-m.W));else m.tin=mxC(dr.tin-d*(m.rate||1),0,Math.max(0,dB()-2));
    draw();
  };
  const up=()=>{
    if(!dr)return;const ln=dr.lane;dr=null;
    if(m.gr){   /* snap to the nearest bar line */
      if(ln==='a'){const u=m.gr.uO,v=m.gr.to+Math.round((m.m0-m.gr.to)/u)*u;if(v>=0&&v<=dA()-m.W)m.m0=v}
      else{const u=m.gr.uI,v=m.gr.ti+Math.round((m.tin-m.gr.ti)/u)*u;if(v>=0&&v<=dB()-2)m.tin=v}
    }
    m.p='custom';sync();
  };
  c.onpointerup=up;c.onpointercancel=up;
  sync();
  Promise.all([amGet(a,1),amGet(b,1)]).then(()=>{if(!el.isConnected)return;if(!saved&&!dirty)Object.assign(m,mxAuto(a,b));sync()});
  mxPk(a).then(r=>{PA=r;draw()});mxPk(b).then(r=>{PB=r;draw()});
  addEventListener('resize',draw);
}

/* the Mix screen of an album / playlist: its songs in order, with the transition between each two */
function mxList(ck,title){
  const list=mxColl(ck);if(list.length<2)return toast('Add at least two songs to mix');
  const old=document.getElementById('mxls');if(old)old.remove();
  const el=document.createElement('div');el.id='mxls';el.className='mxed mxls';let busy=0,arm=0;
  const pairs=list.slice(1).map((b,i)=>[list[i],b]);
  const label=m=>{const q=mxPre(m.p);return(q?q.n:'Custom')+' \u00b7 '+(Math.round(m.W*10)/10)+' s'};
  const song=(s,i)=>`<div class="mxrow"><em>${i+1}</em><div class="mxcv">${cover(songCover(s),s.name)}</div><div class="mxtx"><b>${esc(s.name)}</b><span>${esc(s.artist||'')}${s.blob?'':' \u00b7 not downloaded'}</span></div></div>`;
  const paint=()=>{
    const y=el.scrollTop,n=pairs.filter(p=>mxMap[mxKey(ck,p[0],p[1])]).length;
    el.innerHTML=`<div class="mxw"><div class="mxh"><button type="button" class="mxi mxclose" data-x="close" aria-label="Close">${ic('close',24)}</button><div class="mxtt"><b>Mix</b><small>${esc(title)}</small></div><button type="button" class="mxsv" data-x="play">Play</button></div>
    <div class="mxsc"><span>Apply to all transitions</span></div>
    <div class="mxpr">${Object.keys(MXP).filter(k=>k!=='auto').concat(mxUP.map(q=>q.id)).map(k=>`<button type="button" data-p="${esc(k)}">${esc(mxPre(k).n)}</button>`).join('')}</div>
    <p class="mxnote" id="mx-st">${n} of ${pairs.length} transitions set. The others follow Settings \u203a Sound \u203a Transitions.</p>
    ${list.map((s,i)=>{if(i===list.length-1)return song(s,i);const m=mxMap[mxKey(ck,s,list[i+1])];return song(s,i)+`<button type="button" class="mxjn ${m?'on':''}" data-j="${i}">${m?esc(label(m)):'Default'}<span>Edit</span></button>`}).join('')}
    ${n?'<button type="button" class="mxbtn dg mxra" data-x="reset">Remove all mixes</button>':''}</div>`;
    el.scrollTop=y;
  };
  const close=()=>{busy=0;el.remove();removeEventListener('keydown',key)};
  const key=e=>{if(e.key==='Escape'&&!document.getElementById('mxed'))close()};
  async function all(id){
    if(busy)return;busy=1;let n=0,skip=0;
    for(const [a,b] of pairs){
      if(!busy||!el.isConnected)return;
      const st=el.querySelector('#mx-st');if(st)st.textContent='Preparing transition '+(n+skip+1)+' of '+pairs.length+'\u2026';
      if(!a.blob||!b.blob){skip++;continue}
      try{await Promise.all([amGet(a,1),amGet(b,1)])}catch(e){}
      if(!busy||!el.isConnected)return;
      const m=Object.assign({},mxMap[mxKey(ck,a,b)]||mxAuto(a,b)),d=mxEnd(a);
      if(!(d>2)){skip++;continue}
      mxApply(m,id,d);mxMap[mxKey(ck,a,b)]=mxRec(m);n++;
    }
    busy=0;mxSave();mxPrime();paint();
    toast(mxPre(id).n+' set on '+n+(n===1?' transition':' transitions')+(skip?', '+skip+' skipped (not downloaded)':''));
  }
  el.onclick=e=>{
    const t=e.target.closest('button');if(!t)return;
    if(t.dataset.x==='close')return close();
    if(busy)return;
    if(t.dataset.x==='play'){close();playSong(list[0].id,list.map(s=>s.id));return}
    if(t.dataset.x==='reset'){
      if(!arm){arm=1;t.textContent='Tap again to remove all';return}
      arm=0;pairs.forEach(p=>delete mxMap[mxKey(ck,p[0],p[1])]);mxSave();return paint();
    }
    if(t.dataset.p)return all(t.dataset.p);
    if(t.dataset.j!=null){
      const [a,b]=pairs[+t.dataset.j];
      if(!a.blob||!b.blob)return toast('Download both songs first');
      mxEdit(a,b,ck,()=>{if(el.isConnected)paint()});
    }
  };
  document.body.appendChild(el);addEventListener('keydown',key);paint();
}

/* ===== Music folder (Settings > Library): pick a folder on this device and the songs in it are added by themselves.
   Chrome / Edge on a computer remember the folder (File System Access API), so "Scan now" and "Scan when traXz opens" only add new files.
   Phones, Safari and Firefox cannot keep a folder: the folder is picked again and files that were added before are skipped.
   When songs were added, a popup offers "Upload to cloud" (Google Drive) and "Download all for offline play". ===== */
const MF={busy:false,t:0,p:null,fs:typeof window.showDirectoryPicker==='function'};
const MF_LRC=/\.lrc$/i;
/* what the folder is called, when it was last checked, how many songs it brought (this device only: tracks-mf is left out of backups) */
function mfMeta(){try{const m=JSON.parse(LS('tracks-mf')||'null');return m&&typeof m.name==='string'?m:null}catch(e){return null}}
function mfSave(m){LS('tracks-mf',m?JSON.stringify(m):null)}
const mfWhen=t=>{try{return new Date(t).toLocaleString([],{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
/* the folder handle and the list of files already added live in their own small database: never in backups, never in Drive sync */
function mfIdb(){return MF.p||(MF.p=new Promise(res=>{try{const r=indexedDB.open('tracks-folder',1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('h'))r.result.createObjectStore('h',{keyPath:'id'})};
  r.onsuccess=()=>{const d=r.result;d.onversionchange=()=>{try{d.close()}catch(_){}MF.p=null};res(d)};
  r.onerror=r.onblocked=()=>{MF.p=null;res(null)}}catch(e){MF.p=null;res(null)}}))}
async function mfIo(mode,fn){const d=await mfIdb();if(!d)return null;return new Promise(res=>{try{const t=d.transaction('h',mode),q=fn(t.objectStore('h'));t.oncomplete=()=>res(q?q.result:true);t.onerror=t.onabort=()=>res(null)}catch(e){res(null)}})}
const mfGet=id=>mfIo('readonly',s=>s.get(id)),mfPut=v=>mfIo('readwrite',s=>s.put(v)),mfDel=id=>mfIo('readwrite',s=>s.delete(id));
async function mfSeen(){const r=await mfGet('seen');return new Set(r&&Array.isArray(r.keys)?r.keys:[])}
/* every song and .lrc file inside a folder handle, subfolders included; hidden folders (.thumbnails, .Trash) are skipped */
async function mfWalk(dir){
  const out=[];
  const go=async(d,p,depth)=>{
    for await(const h of d.values()){
      const nm=h.name;
      if(/^\._/.test(nm))continue;
      if(h.kind==='directory'){if(nm[0]!=='.'&&depth<12)await go(h,p+nm+'/',depth+1);continue}
      if(AUD_RE.test(nm)||MF_LRC.test(nm))out.push({h,path:p+nm,lrc:MF_LRC.test(nm)});
    }
  };
  await go(dir,dir.name+'/',0);
  return out;
}
/* src: {handle} (a remembered folder) or {files,root} (a folder picked with the file input). opt.boot: started by itself, so it stays quiet unless songs were added */
/* a song that is surely the same as one in the library: an identical file, or the same title and artist with (nearly) the same length; "Song (1)" and "Song - copy" count as the same title. Different recordings with one title stay apart. */
function mfDup(s){
  const cl=n=>String(n||'').replace(/\s*[(\[]\d{1,2}[)\]]\s*$|\s*-?\s*copy(\s*\(\d+\))?\s*$/i,''),k=tkey(cl(s.name)),sa=nkey(artOf(s));
  for(const e of songs){
    if(e.id===s.id)continue;
    if(e.blob&&s.blob&&e.blob.size>0&&e.blob.size===s.blob.size&&Math.abs((e.dur||0)-(s.dur||0))<1)return {song:e,why:'file'};
    const ek=tkey(cl(e.name)),ea=nkey(artOf(e));
    if(k&&k===ek&&(!ea||!sa||ea===sa)&&(!s.dur||!e.dur||Math.abs(s.dur-e.dur)<=1.5))return {song:e,why:'title'};
  }
  return null;
}
async function mfRun(src,opt){
  opt=opt||{};
  if(MF.busy)return;
  MF.busy=true;mfPaint();
  let name=src.root||'';
  try{
    let all;
    if(src.handle){name=src.handle.name;if(!opt.boot)toast('Reading \u201c'+name+'\u201d\u2026');all=await mfWalk(src.handle)}
    else all=src.files.map(f=>({f,path:f.webkitRelativePath||f.name,lrc:MF_LRC.test(f.name)})).filter(e=>!e.path.split('/').slice(1).some(s=>s[0]==='.'||/^\._/.test(s)));
    const seen=await mfSeen(),isNew=e=>!e.lrc&&!seen.has(e.path),total=all.filter(e=>!e.lrc).length;
    if(!all.some(isNew)){
      mfTouch(0);
      if(!opt.boot)toast(total?'No new songs in \u201c'+name+'\u201d':'No songs found in \u201c'+name+'\u201d');
      return;
    }
    /* new songs plus every .lrc file (lyrics are matched to songs by name) */
    const files=[],fresh=[];
    for(const e of all){
      const nw=isNew(e);if(!nw&&!e.lrc)continue;
      let f=e.f;if(!f){try{f=await e.h.getFile()}catch(_){continue}}
      if(!f.webkitRelativePath){try{Object.defineProperty(f,'webkitRelativePath',{value:e.path})}catch(_){}}
      files.push(f);if(nw)fresh.push(e.path);
    }
    files.sort((a,b)=>cmp(a.webkitRelativePath||a.name,b.webkitRelativePath||b.name));
    tagAlbNew.clear();
    const r=await addFiles(files,{dup:'auto'});
    fresh.forEach(p=>seen.add(p));await mfPut({id:'seen',keys:[...seen]});
    mfTouch(r.ids.length);
    if(!r.ids.length){toast('Nothing new in \u201c'+name+'\u201d: '+(r.dups.length===1?'that song was':'those '+r.dups.length+' songs were')+' already in your library');return}
    const ov=$('#ov');
    if((ov.classList.contains('open')&&!$('#mfw')&&!$('#ov .setsh'))||(opt.boot&&$('#full').classList.contains('open')))toast('Added '+r.ids.length+(r.ids.length===1?' song':' songs')+' from \u201c'+name+'\u201d');/* never replace a dialog the person is using */
    else mfDone({added:r.ids.length,dups:r.dups.length,name});
  }catch(e){
    console.warn('Music folder',e);
    toast(e&&(e.name==='NotFoundError'||e.name==='NotAllowedError')?'Could not read \u201c'+name+'\u201d. Choose the folder again.':'Could not read the folder');
  }finally{MF.busy=false;mfPaint()}
}
function mfTouch(n){const m=mfMeta();if(!m)return;m.last=Date.now();m.n=(m.n||0)+n;mfSave(m)}
/* pick a folder: a computer remembers it, other browsers read it once */
async function mfChoose(){
  if(MF.busy)return toast('Still adding songs from the folder\u2026');
  if(MF.fs){
    let h;
    try{h=await window.showDirectoryPicker({id:'traxz-music',mode:'read'})}
    catch(e){if(!e||e.name!=='AbortError')toast('The browser cannot open that folder. Try a folder inside it.');return}
    const old=await mfGet('dir'),m=mfMeta();let same=false;
    try{same=!!(old&&old.handle&&await old.handle.isSameEntry(h))}catch(_){}
    if(!same)await mfDel('seen');
    const ok=await mfPut({id:'dir',handle:h}),keep=same&&m;
    mfSave({name:h.name,fs:!!ok,auto:keep?m.auto!==false:true,last:keep?m.last||0:0,n:keep?m.n||0:0});
    return mfRun({handle:h});
  }
  const i=document.createElement('input');i.type='file';i.multiple=true;i.webkitdirectory=true;
  i.onchange=async()=>{
    const fs=[...i.files];if(!fs.length)return toast('That folder is empty');
    const w=fs.find(f=>f.webkitRelativePath),root=w?w.webkitRelativePath.split('/')[0]:'Folder',m=mfMeta(),keep=m&&m.name===root;
    if(!keep)await mfDel('seen');
    await mfDel('dir');mfSave({name:root,fs:false,auto:false,last:0,n:keep?m.n||0:0});
    await mfRun({files:fs,root});
  };
  i.click();
}
/* check the remembered folder again (needs a tap: the browser asks for permission on a tap) */
async function mfScan(){
  if(MF.busy)return;
  const r=await mfGet('dir'),h=r&&r.handle;
  if(!h)return toast('Choose the folder again');
  try{
    let p=await h.queryPermission({mode:'read'});
    if(p!=='granted')p=await h.requestPermission({mode:'read'});
    if(p!=='granted')return toast('traXz needs permission to read the folder');
  }catch(e){return toast('Choose the folder again')}
  await mfRun({handle:h});
}
/* quiet check: when traXz opens, comes back to the front, and every minute while open. Only if the folder is remembered, auto-check is on and the browser still allows reading it without asking. */
let _mfT=0;
async function mfBoot(){
  if(document.hidden||MF.busy||!db||Date.now()-_mfT<15000)return;
  const m=mfMeta();if(!m||!m.fs||m.auto===false||!MF.fs)return;
  const r=await mfGet('dir'),h=r&&r.handle;if(!h)return;
  try{if(await h.queryPermission({mode:'read'})!=='granted')return}catch(e){return}
  _mfT=Date.now();
  await mfRun({handle:h},{boot:true});
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)mfBoot().catch(()=>{})});
setInterval(()=>mfBoot().catch(()=>{}),60000);
/* the "Check for new songs" row: a remembered folder is scanned, otherwise the folder is picked (again) */
function mfRefresh(){const m=mfMeta();return m&&m.fs?mfScan():mfChoose()}
async function mfNeedPerm(){const m=mfMeta();if(!m||!m.fs)return false;const r=await mfGet('dir');try{return !!(r&&r.handle&&await r.handle.queryPermission({mode:'read'})!=='granted')}catch(e){return false}}
const mfRowVal=()=>{const m=mfMeta();return m?esc(m.name):''};
const mfCloudOk=()=>!!(LS('tracks-cloud')||cid()||(CL.tok&&Date.now()<CL.exp-60000));
/* Settings > Library > Music folder */
function mfSheet(){
  openOv(`<h3>Music folder</h3><div class="cld" id="mfw">
  <div class="scd"><h4>Folder on this device</h4>
    <div class="cl-r"><span class="cdot off" id="mfdot"></span><div class="cl-t"><b id="mfnm"></b><span id="mfsb" role="status" aria-live="polite"></span></div></div>
    <div class="cl-act"><button type="button" class="pill acc" id="mfch">${ic('folder',18)}<span>Choose folder</span></button><button type="button" class="pill mfi" id="mfsc" hidden aria-label="Check for new songs" title="Check for new songs">${ic('csync',20)}</button></div>
  </div>
  <p class="cl-n" id="mfnt"></p>
  <div class="scd" id="mfaw" hidden><button type="button" class="srow" id="mfau" role="switch" aria-checked="false"><span class="st"><b>Scan when traXz opens</b><small>Songs you add to the folder show up by themselves</small></span><span class="stog"></span></button></div>
  <div class="scd" id="mfxw" hidden><button type="button" class="srow cl-dg" id="mfx"><span class="st"><b>Forget this folder</b><small>Your songs stay in traXz. Choosing the folder again adds everything in it.</small></span></button></div>
  </div>`);
  mfPaint();
  $('#mfch').onclick=mfChoose;$('#mfsc').onclick=mfRefresh;
  $('#mfau').onclick=()=>{const m=mfMeta();if(!m)return;m.auto=m.auto===false;mfSave(m);mfPaint()};
  $('#mfx').onclick=async()=>{if(MF.busy)return;await mfDel('dir');await mfDel('seen');mfSave(null);mfPaint();toast('Folder forgotten')};
}
function mfPaint(){
  const w=$('#mfw');if(!w)return;
  const m=mfMeta(),busy=MF.busy;
  $('#mfdot').className='cdot '+(busy?'busy':m?'ok':'off');
  $('#mfnm').textContent=m?m.name:'No folder chosen';
  $('#mfsb').textContent=busy?'Adding songs\u2026':m?(m.last?'Checked '+mfWhen(m.last)+' \u00b7 '+(m.n||0)+((m.n||0)===1?' song':' songs')+' added':'Not checked yet'):'Pick a folder and its songs are added for you';
  const ch=$('#mfch');ch.disabled=busy;ch.lastChild.textContent=m?'Choose another folder':'Choose folder';
  const sc=$('#mfsc');sc.hidden=!m;sc.disabled=busy;sc.title=m&&m.fs?'Check for new songs':'Pick the folder again to check for new songs';
  $('#mfaw').hidden=!(m&&m.fs);$('#mfau').setAttribute('aria-checked',String(!!(m&&m.auto!==false)));
  $('#mfxw').hidden=!m;
  mfNeedPerm().then(n=>{const e=$('#mfsb');if(n&&e&&!MF.busy)e.textContent='The browser needs your OK to read the folder again. Tap the refresh button.'});
  $('#mfnt').textContent=MF.fs?'traXz remembers this folder. After you restart the browser it may ask for permission again. Songs inside subfolders are added too.':(window.isSecureContext===false?'This page is not on https, so the browser cannot keep the folder open. ':navigator.brave?'Brave switches folder access off: turn on brave://flags/#file-system-access-api to let traXz remember the folder. ':'This browser cannot keep a folder open. ')+'The refresh button opens the folder picker again: choose the same folder and only the new songs are added.';
}
/* the popup after songs were added: upload to Google Drive, download everything for offline play */
function mfDone(o){
  document.querySelectorAll('.toast').forEach(x=>x.remove());/* the popup says what the import toast said */
  openOv(`<h3>${o.added} ${o.added===1?'song':'songs'} added</h3><div class="cld" id="mfp">
  <p class="cl-n">From \u201c${esc(o.name)}\u201d.${o.dups?' '+o.dups+(o.dups===1?' song was':' songs were')+' already in your library.':''} They are saved on this device, so they play offline.</p>
  <div class="scd"><h4>Google Drive</h4>
    <div class="cl-r"><span class="cdot off" id="mfpd"></span><div class="cl-t"><b id="mfps" role="status" aria-live="polite"></b><span id="mfpv"></span></div></div>
    <div class="cl-pg" id="mfpg" hidden><div class="cl-pr"><span id="mfpl"></span><span id="mfpp"></span></div><div class="cl-bar big" id="mfpb" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="cl-pn" id="mfpn"></div></div>
    <div class="cl-act"><button type="button" class="pill acc" id="mfup">${ic('cul',18)}<span>Upload to cloud</span></button><button type="button" class="pill" id="mfdl" hidden>${ic('cdl',18)}<span>Download all for offline play</span></button></div>
  </div>
  <div class="cl-act"><button type="button" class="pill" id="mfno">Not now</button></div>
  </div>`);
  $('#mfno').onclick=closeOv;
  const need=what=>{closeOv();setTimeout(()=>{cloudSheet();toast('Connect Google Drive to '+what)},380)};
  $('#mfup').onclick=()=>{if(CL.busy||CL.dl)return;if(!mfCloudOk())return need('upload');cloudSync(true);setTimeout(mfTick,60)};
  $('#mfdl').onclick=()=>{if(CL.busy||CL.dl)return;if(!mfCloudOk())return need('download');cloudDownloadAll();setTimeout(mfTick,60)};
  clearInterval(MF.t);MF.t=setInterval(mfTick,300);mfTick();
}
/* keeps the popup in step with the running sync / download (same state the Google Drive sheet shows) */
function mfTick(){
  if(!$('#mfp')){clearInterval(MF.t);MF.t=0;return}
  const on=!!LS('tracks-cloud'),p=CL.pg,busy=!!(CL.busy||CL.dl),bad=cloudBad(CL.st),miss=songs.filter(s=>!s.blob).length;
  $('#mfpd').className='cdot '+(p||busy?'busy':bad?'bad':on?'ok':'off');
  $('#mfps').textContent=(CL.st||'').replace(/Press Sync now/,'Tap Upload to cloud')||(on?'Connected':'Not connected');
  $('#mfpv').textContent=!on&&!mfCloudOk()?'Set up Google Drive to back up and sync your songs.':!on?'Upload signs you in to Google first.':miss?miss+(miss===1?' song is':' songs are')+' only in Drive. Download them to play offline.':'All '+songs.length+(songs.length===1?' song is':' songs are')+' saved on this device for offline play.';
  const up=$('#mfup'),dl=$('#mfdl');
  up.disabled=busy;up.lastChild.textContent=CL.busy?'Syncing\u2026':'Upload to cloud';
  dl.hidden=!miss;dl.disabled=busy;dl.lastChild.textContent=CL.dl?'Downloading\u2026':'Download all for offline play ('+miss+')';
  const pg=$('#mfpg');pg.hidden=!p;
  if(p){
    const frac=p.n?Math.min(1,((p.i-1)+(p.f||0))/p.n):(p.f||0),bar=$('#mfpb');
    $('#mfpl').textContent=p.label||'Working\u2026';$('#mfpn').textContent=p.name||'';
    $('#mfpp').textContent=p.ind?'':Math.round(frac*100)+'%';
    bar.classList.toggle('ind',!!p.ind);bar.firstElementChild.style.transform=p.ind?'':'scaleX('+frac+')';
    bar.setAttribute('aria-valuenow',p.ind?'':String(Math.round(frac*100)));
  }
}

(async()=>{
  try{db=await openDB();songs=(await tx('songs','readonly',s=>s.getAll()))||[];albums=(await tx('albums','readonly',s=>s.getAll()))||[];folders=(await tx('folders','readonly',s=>s.getAll()))||[];playlists=(await tx('playlists','readonly',s=>s.getAll()))||[];pfolders=(await tx('pfolders','readonly',s=>s.getAll()))||[];await lyDbLoad();await uTrashLoad()}catch(e){db=null}
  try{await medLoad()}catch(e){}
  songs.sort((a,b)=>a.added-b.added);
  /* a song keeps either an album or a record, never both: when it has both (older data) the record is removed */
  try{for(const s of songs){if(s.album&&(s.rec||'').trim()&&albumOf(s)){delete s.rec;try{await put('songs',s)}catch(e){}}}}catch(e){}
  ui();mvInit();tbgApply();applyBg();restoreLast();const _sy=swapRestore();render();swapScroll(_sy);if(window.splashReady)window.splashReady();
  $('#plus').insertAdjacentHTML('afterend',`<button class="ib" id="cb" data-act="cloud" aria-label="Google Drive sync" title="Google Drive sync" style="margin-left:10px;margin-right:auto">${ic('cloud',24)}</button>`);$('#qk').title='Queue (Q)';try{hbPlace()}catch(e){}$('#gear').title='Settings';$('#plus').title='Create / import';
  parseTok();if(LS('tracks-cloud')){cloudSt('Connected');if(navigator.onLine)cloudSync(false)}
  if(!db)toast('Storage unavailable, songs last until you close this page');
  const SS=new Set(songs);
  for(const o of [...songs,...albums]){
    if(o.cover&&!o.ccol){const c=await colorFromUrl(o.cover);if(c){o.ccol=c;await put(SS.has(o)?'songs':'albums',o)}}
  }
  renderMini();lyBoot();medBootGC();shareIntake();shareOpen();albumOpen();
  setTimeout(()=>mfBoot().catch(()=>{}),2500);
})();
/* ===== Edge swipe = back =====
   Swipe in from the left or right screen edge: closes the top-most layer (sheet, queue, full player, search, selection)
   or goes up one level in the library (song > album > folder). Settings > Layout > Gestures switches it off.
   One history entry is kept in reserve so the phone's own back gesture / back button does the same instead of closing the app. */
(()=>{
  const ZONE=24,ZONE2=44,MIN=64,MAXW=()=>innerWidth;/* phones' own back gesture owns roughly the outer 24px, so the page also accepts swipes that start a little further in (not on a song row: that swipe adds to the queue) */
  const vis=el=>!!(el&&el.getClientRects().length);
  function backStep(){
    const mx=document.querySelectorAll('.mxed');if(mx.length){mx[mx.length-1].querySelector('.mxclose').click();return true}
    if(document.querySelector('#crop,#cmk,#fpbar'))return true;/* editors: swallow, they have their own buttons */
    const ov=$('#ov');
    if(ov&&ov.classList.contains('open')){ov.dispatchEvent(new MouseEvent('click',{bubbles:true}));return true}
    if(qOpen){closeQ();return true}
    if($('#full').classList.contains('open')){closeFull();return true}
    if(selMode){selMode=false;selSet.clear();render();return true}
    const sb=$('#sb');if(sb&&sb.classList.contains('open')){closeSearch();return true}
    const b=[...document.querySelectorAll('#app [data-act="back"]')].find(vis);
    if(b){b.click();return true}
    return false;
  }
  /* finger-following back bubble in the accent colour */
  let ind=null,st=null;
  const mk=()=>{if(ind)return ind;ind=document.createElement('div');ind.id='gbk';ind.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';document.body.appendChild(ind);return ind};
  const paintInd=(side,dx,y)=>{
    const el=mk(),p=Math.min(1,dx/MIN),w=46;
    el.classList.toggle('r',side==='r');
    el.style.display='flex';el.style.top=Math.max(60,Math.min(innerHeight-60,y))+'px';el.style.marginTop='-23px';
    const off=-w+p*(w+14);/* slides in from off-screen */
    el.style.left=side==='l'?'0':'auto';el.style.right=side==='r'?'0':'auto';
    el.style.transform='translateX('+(side==='l'?off:-off)+'px) scale('+(.7+.3*p)+')';
    el.style.opacity=String(.35+.65*p);
  };
  const hideInd=(done)=>{
    if(!ind)return;const el=ind;
    if(done&&!RM.matches){el.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards'});setTimeout(()=>{el.style.display='none';el.getAnimations().forEach(a=>a.cancel())},170)}
    else{el.style.display='none'}
  };
  addEventListener('touchstart',e=>{
    st=null;
    if(!GEST.on||e.touches.length!==1)return;
    const t=e.touches[0],x=t.clientX,w=MAXW();
    const near=e.target.closest&&e.target.closest('.row[data-act="play"],input[type=range],canvas,.chips');
    const z=near?ZONE:ZONE2;
    const side=x<=z?'l':x>=w-z?'r':null;
    if(!side)return;
    st={side,sx:x,sy:t.clientY,lock:false,hit:false,dx:0};
  },{passive:true,capture:true});
  addEventListener('touchmove',e=>{
    if(!st)return;
    if(e.touches.length!==1){st=null;hideInd();return}
    const t=e.touches[0],dx=st.side==='l'?t.clientX-st.sx:st.sx-t.clientX,dy=Math.abs(t.clientY-st.sy);
    if(!st.lock){
      if(dy>14&&dy>dx*1.2){st=null;return}/* it is a vertical scroll */
      if(dx>8&&dx>dy*.9)st.lock=true;else return;
    }
    st.dx=Math.max(0,dx);
    if(e.cancelable)e.preventDefault();
    e.stopPropagation();
    if(!st.hit&&st.dx>=MIN){st.hit=true;try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}}
    else if(st.hit&&st.dx<MIN)st.hit=false;
    paintInd(st.side,st.dx,t.clientY);
  },{passive:false,capture:true});
  const end=ok=>{
    if(!st)return;
    const go=ok&&st.lock&&st.dx>=MIN;st.lock&&hideInd(go);st=null;
    if(go)backStep();
  };
  addEventListener('touchend',()=>end(true),{passive:true,capture:true});
  addEventListener('touchcancel',()=>end(false),{passive:true,capture:true});

  /* the phone's own back gesture / button: keep one spare history entry and use it to step back inside the app */
  let armed=false,tried=false;
  const arm=()=>{try{history.pushState({trax:1},'',location.href);armed=true}catch(_){}};
  const EV=['pointerup','touchend','click','keydown'];
  const first=()=>{if(tried)return;tried=true;EV.forEach(n=>removeEventListener(n,first,true));arm()};/* browsers skip history entries made before a completed tap or key press, so wait for one */
  EV.forEach(n=>addEventListener(n,first,true));
  addEventListener('popstate',()=>{
    if(!armed)return;
    armed=false;
    if(GEST.on&&backStep()){arm();return}
    try{history.back()}catch(_){}/* nothing left to close: let the phone leave the app as usual */
  });
})();


/* ===== Audio output device =====
   Chrome and Edge (desktop and Android) can send sound to a chosen output with setSinkId. Safari and iOS cannot:
   there the system decides (Control Centre, AirPlay), so the sheet offers the AirPlay picker when the browser has one. */
const OUT={id:LS('tracks-outdev')||'',label:LS('tracks-outlbl')||''};
const outCan=()=>typeof au.setSinkId==='function';
const outName=()=>OUT.id?(OUT.label||'Selected device'):'System default';
async function outApply(){
  if(!outCan())return true;
  try{await au.setSinkId(OUT.id||'')}catch(e){return false}
  try{if(fxAC&&fxAC.setSinkId)await fxAC.setSinkId(OUT.id||'')}catch(e){}
  return true;
}
async function outDevices(){
  try{return(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audiooutput'&&d.deviceId!=='communications')}catch(e){return[]}
}
const outKind=l=>/bluetooth|buds|airpods|earphone|earbud|headset|headphone|hands-?free/i.test(l)?'Bluetooth or headphones':/speaker|built-?in|internal|phone|earpiece/i.test(l)?'Speaker':/hdmi|display|tv|monitor/i.test(l)?'Screen or TV':/usb|dock|dac/i.test(l)?'USB audio':'Audio output';
function outSave(id,label){OUT.id=id||'';OUT.label=id?(label||''):'';LS('tracks-outdev',OUT.id||null);LS('tracks-outlbl',OUT.label||null)}
async function outPick(id,label){
  const prev={id:OUT.id,label:OUT.label};
  outSave(id,label);
  const ok=await outApply();
  if(!ok){outSave(prev.id,prev.label);await outApply();toast('Could not switch to that device');return false}
  toast(id?'Playing on '+(label||'the selected device'):'Playing on the system default');
  return true;
}
function outSheet(){
  const known=outCan(),pick=typeof navigator.mediaDevices?.selectAudioOutput==='function',air=typeof au.webkitShowPlaybackTargetPicker==='function';
  openOv(`<h3>Output device</h3><div class="scd" id="outl"><p class="dupn" style="margin:6px">Looking for devices\u2026</p></div><div id="outx"></div><div class="bt"><button type="button" class="pill acc" id="outdn">Done</button></div>`);
  const sh=$('#ov .sheet');if(!sh)return;
  const L=()=>sh.querySelector('#outl'),X=()=>sh.querySelector('#outx');
  const row=(id,t,d,on)=>`<button type="button" class="srow" data-od="${esc(id)}" data-ol="${esc(t)}" role="radio" aria-checked="${on}"><span class="st"><b>${esc(t)}</b>${d?`<small>${esc(d)}</small>`:''}</span><span class="sv">${on?'Playing here':''}</span></button>`;
  let busy=false;
  const paint=async()=>{
    if(!L())return;
    const dev=known?await outDevices():[];if(!L())return;
    const named=dev.filter(d=>d.label),seen=new Set();
    let h=row('','System default','Phone or computer speaker, or whatever the system is connected to',!OUT.id);
    named.forEach(d=>{if(d.deviceId==='default'||seen.has(d.deviceId))return;seen.add(d.deviceId);h+=row(d.deviceId,d.label,outKind(d.label),OUT.id===d.deviceId)});
    if(OUT.id&&!seen.has(OUT.id))h+=row(OUT.id,OUT.label||'Selected device','Not seen right now',true);
    L().innerHTML=h;
    const nameless=dev.length>0&&!named.length;let x='';
    if(known&&pick)x+=`<div class="bt" style="margin-top:6px"><button type="button" class="pill" id="outsel">Choose another device\u2026</button></div>`;
    if(known&&!pick&&(!named.length||nameless))x+=`<div class="bt" style="margin-top:6px"><button type="button" class="pill" id="outperm">Show device names</button></div><p class="dupn" style="margin:6px">Your browser only shows names after the microphone permission is allowed. Nothing is recorded.</p>`;
    if(air)x+=`<div class="bt" style="margin-top:6px"><button type="button" class="pill" id="outair">${ic('out',16)}AirPlay and Bluetooth\u2026</button></div>`;
    if(!known)x+=`<p class="dupn" style="margin:8px 6px">${air?'This browser lets the system choose the speaker. Use the button above, or the audio output control in your phone settings.':'This browser cannot switch the speaker from inside the app. Connect your Bluetooth earbuds or speaker in the phone settings, and sound moves there automatically.'}</p>`;
    X().innerHTML=x;
  };
  sh.addEventListener('click',async e=>{
    if(e.target.closest('#outdn')){closeOv();return}
    if(busy)return;
    const r=e.target.closest('[data-od]');
    if(r){if(!known){toast('This browser cannot switch the output');return}busy=true;await outPick(r.dataset.od,r.dataset.ol);busy=false;paint();return}
    if(e.target.closest('#outsel')){busy=true;try{const d=await navigator.mediaDevices.selectAudioOutput();if(d&&d.deviceId)await outPick(d.deviceId,d.label)}catch(_){}busy=false;paint();return}
    if(e.target.closest('#outperm')){busy=true;try{const st=await navigator.mediaDevices.getUserMedia({audio:true});st.getTracks().forEach(t=>t.stop())}catch(_){toast('Permission was not given')}busy=false;paint();return}
    if(e.target.closest('#outair')){try{au.webkitShowPlaybackTargetPicker()}catch(_){}return}
  });
  sh.addEventListener('outrefresh',paint);
  paint();
}
/* an output that disappears (earbuds switched off) falls back to the system default */
try{navigator.mediaDevices&&navigator.mediaDevices.addEventListener('devicechange',async()=>{
  if(OUT.id){const d=await outDevices();if(d.length&&!d.some(x=>x.deviceId===OUT.id)){outSave('','');await outApply();toast('Output device disconnected. Using the system default')}}
  const b=$('#outl')&&$('#ov .sheet');if(b)b.dispatchEvent(new CustomEvent('outrefresh'));
})}catch(_){}
if(OUT.id)outApply().then(ok=>{if(!ok){outSave('','')}});

/* ===== Reset buttons next to sliders =====
   Every adjustment slider gets the round reset arrow; volume, seek, scroll and preview sliders never do.
   A reset sets the default and fires the slider's own input and change events, so each sheet reacts as if you dragged there. */
const RST_DEF={cpz:100,cpx:500,cpy:500,fcr:160,fco:100,icsz:44,icgp:8,tbd:55,tbb:0,npwr:360,cmd2:35,cmg:18,cmia:50,cmga:90,cmfa:50,cmsr:0,cmmx:50,cmmy:50,cmmr:0,cmmo:100,cmmc:0};
const RST_NAME={cpz:'Zoom',cpx:'X',cpy:'Y'};
function rstClick(btn){
  const f=btn.closest('.fop'),i=f&&f.querySelector('input.rng');if(!i)return;
  const id=i.id;
  let d=i.dataset.def!=null&&i.dataset.def!==''?+i.dataset.def:RST_DEF[id];
  if(d==null||!isFinite(d))return;
  d=Math.min(+i.max,Math.max(+i.min,d));
  i.value=d;
  i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));
  try{navigator.vibrate&&navigator.vibrate(6)}catch(_){}
}
function rstScan(){
  document.querySelectorAll('.fop').forEach(f=>{
    if(f.querySelector('.rsb'))return;
    const i=f.querySelector('input.rng');if(!i||!i.id)return;
    if(!(i.id in RST_DEF)&&i.dataset.def==null&&i.id!=='cmz'&&i.id!=='cmmz')return;
    const lb=i.getAttribute('aria-label')||RST_NAME[i.id]||'slider';
    const b=document.createElement('button');b.type='button';b.className='rsb';b.dataset.rg='1';
    b.setAttribute('aria-label','Reset '+lb+' to default');b.title='Reset to default';b.innerHTML=ic('rst',16);
    f.appendChild(b);
  });
}
{
  let q=0;const sched=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;try{rstScan()}catch(_){}})};
  const hit=n=>n.nodeType===1&&(n.classList.contains('fop')||n.querySelector('.fop'));
  const mo=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(hit(n)){sched();return}});
  mo.observe(document.body,{childList:true});
  const ov=document.getElementById('ov');if(ov)mo.observe(ov,{childList:true,subtree:true});
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('.rsb[data-rg]');if(!b)return;
    e.preventDefault();e.stopPropagation();rstClick(b);
  },true);
  sched();
}

/* last-resort safety net: a stray error must never freeze the app silently. Log it, tell the person once in a while, keep playing. */
(function(){let t=0;const warn=e=>{console.error('traXz',e);if(Date.now()-t<10000)return;t=Date.now();try{toast('Something went wrong. If it keeps happening, reload the page.')}catch(_){}};
  addEventListener('unhandledrejection',ev=>{warn(ev.reason)});
  addEventListener('error',ev=>{if(ev&&ev.target&&ev.target!==window)return;if(ev&&/ResizeObserver loop/.test(ev.message||''))return;/* a harmless browser notice, not a fault */warn(ev&&(ev.error||ev.message))})})();

/* ===== END 18-init.js ===== */

/* ===== v3.9 UI revamp ===== */
/* --- pinned albums and playlists in the navigation bar: pin from an album's or playlist's menu (Pin to bar), right-click or hold a pin to open its menu and unpin.
   Albums are stored by their id, playlists as "pl:" + id. The bar starts empty: only what you pin is shown --- */
const PIN={ids:[],max:24,open:[]};
try{const j=JSON.parse(LS('tracks-pins')||'null');if(j&&Array.isArray(j.ids))PIN.ids=j.ids.filter(x=>typeof x==='string').slice(0,PIN.max)}catch(e){}
try{const j=JSON.parse(LS('tracks-pinsopen')||'null');if(Array.isArray(j))PIN.open=j.filter(x=>typeof x==='string')}catch(e){}
const pinSave=()=>{LS('tracks-pins',JSON.stringify({ids:PIN.ids||[]}));LS('tracks-pinsopen',JSON.stringify(PIN.open||[]))};
/* ids: album = its id, playlist = "pl:"+id, album folder = "af:"+id, playlist folder = "pf:"+id */
const pinKind=id=>{id=String(id);return id.startsWith('pl:')?'pl':id.startsWith('af:')?'af':id.startsWith('pf:')?'pf':'al'};
const pinRaw=id=>String(id).replace(/^(pl|af|pf):/,'');
const pinIsFolder=id=>{const k=pinKind(id);return k==='af'||k==='pf'};
const pinItem=id=>{const k=pinKind(id),r=pinRaw(id);return k==='pl'?playlists.find(p=>p.id===r):k==='af'?folders.find(f=>f.id===r):k==='pf'?pfolders.find(f=>f.id===r):albums.find(a=>a.id===id)};
const pinKids=id=>{const r=pinRaw(id);return pinKind(id)==='pf'?playlists.filter(p=>p.folderId===r).sort(byOrd).map(p=>'pl:'+p.id):albums.filter(a=>a.folderId===r).sort(byOrd).map(a=>a.id)};
const pinIds=()=>(PIN.ids||[]).filter(id=>!!pinItem(id));
const pinExp=id=>(PIN.open||[]).includes(String(id));
function pinExpand(id,on){id=String(id);const w=pinExp(id);if(on===undefined)on=!w;PIN.open=(PIN.open||[]).filter(x=>x!==id);if(on)PIN.open.push(id);pinSave();PIN.anim=on&&!w?id:null;const box=$('#pins');if(box)delete box.dataset.sig;pinsRender()}
function pinOn(id){return pinIds().includes(id)}
function pinToggle(id){
  try{
    id=String(id);
    const cur=pinIds(),was=cur.includes(id);
    PIN.ids=was?cur.filter(x=>x!==id):cur.concat(id).slice(-PIN.max);
    if(was&&pinIsFolder(id))PIN.open=(PIN.open||[]).filter(x=>x!==id);
    pinSave();
    const box=$('#pins');if(box)delete box.dataset.sig;
    pinsRender();
    if(typeof toast==='function')toast(was?'Unpinned from the bar':'Pinned to the bar');
  }catch(e){console.error('traXz pin',e);try{toast('Could not pin: '+((e&&e.message)||e))}catch(_){}}
}
const pinTile=(x,pl)=>{try{return pl?plCover(x):cover(x)}catch(e){console.error('traXz pin cover',e);return cover({name:x.name})}};
/* a folder tile: its own cover if it has one, otherwise a 2x2 of what is inside (or a folder icon when empty) */
function pinFolderTile(f,P){
  try{
    const k=(P?playlists:albums).filter(a=>a.folderId===f.id).sort(byOrd).slice(0,4);
    const own=f.cover?fcov(f):'';
    return `<span class="pft" style="--fa:${hexRgb(f.color)}">${own||(k.length?k.map(a=>`<span class="pfc">${pinTile(a,P)}</span>`).join(''):`<span class="pfe">${ic('folder',22)}</span>`)}</span>`;
  }catch(e){console.error('traXz pin folder',e);return `<span class="pft"><span class="pfe">${ic('folder',22)}</span></span>`}
}
function pinIsOpen(id){
  const k=pinKind(id),r=pinRaw(id),T=view.tab;
  return k==='pl'?(T==='playlists'&&view.pl===r):k==='pf'?(T==='playlists'&&view.pf===r&&!view.pl):k==='af'?(T==='albums'&&view.folder===r&&!view.album):(T==='albums'&&view.album===id);
}
function pinSigOf(id){const x=pinItem(id);return id+'|'+x.name+'|'+(x.cover?String(x.cover).length:0)+'|'+(x.color||'')+'|'+(pinIsOpen(id)?1:0)}
function pinBtn(id,kid){
  const x=pinItem(id);if(!x)return '';
  const k=pinKind(id),fo=k==='af'||k==='pf',pl=k==='pl',nm=esc(x.name);
  const inner=fo?pinFolderTile(x,k==='pf'):pinTile(x,pl);
  const lab=fo?'folder':pl?'playlist':'album';
  return `<button type="button" class="pin${fo?' pf':''}${kid?' kid':''}${pinIsOpen(id)?' on':''}" data-pin="${esc(id)}"${kid?' data-kid="1"':''} title="${nm}" aria-label="${fo&&!kid?(pinExp(id)?'Collapse':'Expand'):'Open'} ${lab} ${nm}"${fo?` aria-expanded="${pinExp(id)?'true':'false'}"`:''}>${inner}</button>`;
}
function pinsRender(){
  const dock=$('#dock');if(!dock)return;
  let box=$('#pins');
  if(!box){box=document.createElement('div');box.id='pins';box.setAttribute('role','group');box.setAttribute('aria-label','Pinned albums, playlists and folders')}
  const tabs=dock.querySelector(':scope>.tabs');
  if(tabs){if(box.parentNode!==dock||box.previousElementSibling!==tabs)tabs.after(box)}else if(box.parentNode!==dock)dock.appendChild(box);
  const ids=pinIds();
  const sig=ids.map(id=>{let t=pinSigOf(id);if(pinIsFolder(id)){const ex=pinExp(id);t+='|'+(ex?1:0)+'|'+pinKids(id).length;if(ex)t+='['+pinKids(id).map(pinSigOf).join(',')+']';else t+='['+pinKids(id).slice(0,4).map(k=>{const y=pinItem(k);return y?k+(y.cover?String(y.cover).length:0):k}).join(',')+']'}return t}).join(',');
  box.classList.toggle('has',ids.length>0);
  if(box.dataset.sig===sig)return;
  box.dataset.sig=sig;
  const an=PIN.anim;PIN.anim=null;
  box.innerHTML=ids.map(id=>{
    if(!pinIsFolder(id))return pinBtn(id,false);
    const x=pinItem(id),ex=pinExp(id),kids=ex?pinKids(id):[],nm=esc(x.name);
    return `<div class="pg${ex?' ex':''}" data-g="${esc(id)}" style="--fa:${hexRgb(x.color)}">${pinBtn(id,false)}${ex?`<div class="pk${an===id?' new':''}">${kids.length?kids.map(k=>pinBtn(k,true)).join(''):'<span class="pke">Empty</span>'}</div>`:''}</div>`;
  }).join('');
}
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{pinsRender()}catch(e){}return x}}


/* --- column header row above the song list (click a heading to sort; click again to flip) --- */
const COLS={n:['oldest','added'],t:['az','za'],a:['album','albumz'],d:['short','long']};
function colSort(c){const p=COLS[c];if(!p)return;sortKey=sortKey===p[0]?p[1]:p[0];try{localStorage.setItem('tracks-sort',sortKey)}catch(e){}render()}
function colHead(){
  const k=sortKey,on=c=>COLS[c].includes(k),ar=c=>on(c)?`<i class="ca" aria-hidden="true">${c==='a'||k===COLS[c][0]?'\u25B2':'\u25BC'}</i>`:'',as=c=>on(c)?(c==='a'||k===COLS[c][0]?'ascending':'descending'):'none';
  return `<div class="chr" role="row"><button type="button" class="cn${on('n')?' on':''}" data-col="n" aria-sort="${as('n')}" title="Sort by date added">#${ar('n')}</button><span aria-hidden="true"></span><button type="button" class="ct${on('t')?' on':''}" data-col="t" aria-sort="${as('t')}" title="Sort by title">Title${ar('t')}</button><button type="button" class="${on('a')?'on':''}" data-col="a" aria-sort="${as('a')}" title="Sort by album">Album${ar('a')}</button><button type="button" class="cd${on('d')?' on':''}" data-col="d" aria-sort="${as('d')}" title="Sort by length">Time${ar('d')}</button><span aria-hidden="true"></span></div>`;
}
{const _rs=renderSongs;renderSongs=function(m){_rs.apply(this,arguments);try{if(m&&m.querySelector(':scope>.row'))m.insertAdjacentHTML('afterbegin',colHead())}catch(e){}try{if(m&&view.artist&&ARTIMG.hero&&ARTIMG.hero.name===view.artist){m.insertAdjacentHTML('afterbegin',artHeroHtml(ARTIMG.hero));if(('songs:'+view.artist)!==lastKey||ARTIMG.pop===view.artist){ARTIMG.pop=null;artHeroAnim(m.querySelector(':scope>.ahero'))}}}catch(e){}}}

function pinOpen(pid){
  try{if(typeof closeSearch==='function')closeSearch()}catch(e){}selMode=false;selSet.clear();
  view.folder=null;view.artist=null;view.rec=null;view.pf=null;view.album=null;view.pl=null;
  const k=pinKind(pid),r=pinRaw(pid);
  if(k==='pl'){view.tab='playlists';view.pl=r}
  else if(k==='pf'){view.tab='playlists';view.pf=r}
  else if(k==='af'){view.tab='albums';view.folder=r}
  else{view.tab='albums';view.album=pid}
  render();
}
async function pinMenu(pid){
  const x=pinItem(pid);if(!x)return;
  const on=pinOn(pid),items=[{label:pinIsFolder(pid)?'Open folder':'Open',value:'o',ic:pinIsFolder(pid)?'folder':'album'}];
  if(pinIsFolder(pid)&&on)items.push({label:pinExp(pid)?'Collapse in bar':'Expand in bar',value:'x',ic:pinExp(pid)?'up':'down'});
  items.push({label:on?'Unpin from bar':'Pin to bar',value:'u',ic:on?'unpin':'pin'});
  const r=await choose(x.name,items);
  if(r==='u')pinToggle(pid);else if(r==='o')pinOpen(pid);else if(r==='x')pinExpand(pid);
}
let pinHold=0,pinHeld=0;
document.addEventListener('click',e=>{
  const p=e.target.closest('#pins .pin');
  if(p){
    e.preventDefault();if(Date.now()<pinHeld)return;
    const id=p.dataset.pin;
    /* a pinned folder is a bar-only control: clicking it just unfolds / folds it in the bar and never changes the main screen.
       To open the folder's screen use "Open folder" in its menu (right-click or hold) */
    if(pinIsFolder(id)&&!p.dataset.kid){
      try{pinExpand(id)}catch(err){console.error('traXz pin expand',err)}
      return}
    pinOpen(id);return}
  const c=e.target.closest('.chr [data-col]');if(c)colSort(c.dataset.col);
});
/* hold a pinned album / playlist / folder, then drag it to a new place in the bar (same idea as reordering albums and playlists).
   Hold and let go without moving: the menu opens as before. Pins inside an unfolded folder follow the folder's own order, so they only get the menu. */
let pinDrag=null;
const pinTop=box=>[...box.children].filter(n=>n.dataset&&(n.dataset.pin||n.dataset.g));
const pinNodeId=n=>n.dataset.pin||n.dataset.g;
function pinDragPlace(){
  const d=pinDrag,box=$('#pins');if(!d||!box)return;
  const col=getComputedStyle(box).flexDirection.startsWith('column'),pos=col?d.y:d.x;
  const sib=pinTop(box).filter(n=>n!==d.node),before=sib.map(n=>{const r=n.getBoundingClientRect();return col?r.top:r.left});
  const me=d.node.getBoundingClientRect(),meB=col?me.top:me.left;
  let ref=null;
  for(const n of sib){const r=n.getBoundingClientRect(),c=col?r.top+r.height/2:r.left+r.width/2;if(pos<c){ref=n;break}}
  if((ref?ref.previousElementSibling:box.lastElementChild)===d.node)return;
  box.insertBefore(d.node,ref);
  sib.forEach((n,i)=>{const r=n.getBoundingClientRect(),dl=before[i]-(col?r.top:r.left);if(dl)an(n,[{transform:col?`translateY(${dl}px)`:`translateX(${dl}px)`},{transform:'none'}],{duration:200,easing:EASE})});
  const r2=d.node.getBoundingClientRect(),dl2=meB-(col?r2.top:r2.left);
  if(dl2)an(d.node,[{transform:(col?`translateY(${dl2}px)`:`translateX(${dl2}px)`)+' scale(1.1)'},{transform:'scale(1.1)'}],{duration:200,easing:EASE});
}
function pinDragEnd(cancel){
  const d=pinDrag;clearTimeout(pinHold);if(!d)return;
  pinDrag=null;clearInterval(d.iv);
  const box=$('#pins');
  if(d.on){
    d.node.classList.remove('pdrag');if(box)box.classList.remove('pdragging');
    pinHeld=Date.now()+700;
    if(box&&!cancel){
      const order=pinTop(box).map(pinNodeId),rest=(PIN.ids||[]).filter(id=>!order.includes(id));
      PIN.ids=order.concat(rest).slice(0,PIN.max);pinSave();
      delete box.dataset.sig;pinsRender();
      try{toast('Order saved')}catch(_){}
    }
  }else if(d.armed&&!cancel){pinHeld=Date.now()+700;pinMenu(d.id)}
}
document.addEventListener('pointerdown',e=>{
  const p=e.target.closest&&e.target.closest('#pins .pin');if(!p||e.button>0)return;
  clearTimeout(pinHold);pinDragEnd(true);
  const pid=p.dataset.pin;
  if(p.dataset.kid){pinHold=setTimeout(()=>{pinHeld=Date.now()+700;pinMenu(pid)},520);return}
  const node=p.parentNode&&p.parentNode.id==='pins'?p:p.closest('.pg');
  pinDrag={id:pid,node,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,armed:false,on:false};
  pinHold=setTimeout(()=>{if(!pinDrag)return;pinDrag.armed=true;pinHeld=Date.now()+700;if(navigator.vibrate)try{navigator.vibrate(25)}catch(_){}},380);
});
window.addEventListener('pointermove',e=>{
  const d=pinDrag;if(!d)return;
  d.x=e.clientX;d.y=e.clientY;
  if(!d.armed){if(Math.hypot(d.x-d.sx,d.y-d.sy)>8){clearTimeout(pinHold);pinDrag=null}return}/* moved before the hold finished: it is a scroll or a click, not a drag */
  if(!d.on){
    if(Math.hypot(d.x-d.sx,d.y-d.sy)<=6)return;
    const box=$('#pins');if(!box||!d.node||d.node.parentNode!==box){pinDrag=null;return}
    d.on=true;d.node.classList.add('pdrag');box.classList.add('pdragging');
    d.iv=setInterval(()=>{
      const b=$('#pins');if(!b||!pinDrag)return;
      const r=b.getBoundingClientRect(),col=getComputedStyle(b).flexDirection.startsWith('column'),v=col?d.y:d.x,lo=col?r.top:r.left,hi=col?r.bottom:r.right;
      let st=0;if(v<lo+36)st=-10;else if(v>hi-36)st=10;
      if(!st)return;
      if(col)b.scrollTop+=st;else b.scrollLeft+=st;
      pinDragPlace();
    },16);
  }
  pinDragPlace();
});
window.addEventListener('pointerup',()=>pinDragEnd(false));
window.addEventListener('pointercancel',()=>pinDragEnd(true));
document.addEventListener('touchmove',e=>{if(pinDrag&&pinDrag.armed&&e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('scroll',()=>{if(pinDrag&&!pinDrag.armed){clearTimeout(pinHold);pinDrag=null}},true);
document.addEventListener('contextmenu',e=>{
  const p=e.target.closest('#pins .pin');if(!p)return;
  e.preventDefault();e.stopPropagation();
  if(pinDrag&&pinDrag.armed)return;/* a touch hold: the drag or the menu on release takes it from here */
  clearTimeout(pinHold);
  if(Date.now()<pinHeld)return;
  pinHeld=Date.now()+700;pinMenu(p.dataset.pin);
},true);

/* --- Add (+) and Settings live in the player bar while it is showing (PC, side panel on, a song loaded); otherwise they stay in the header.
   The very same buttons move, so every handler, label and layout-editor setting keeps working --- */
function npbPlace(){
  const R=document.documentElement,bar=$('#npb'),app=$('#app'),plus=$('#plus'),gear=$('#gear'),dock=$('#dock');
  if(!bar||!app||!plus||!gear)return;
  const pc=R.dataset.layout==='pc',side=pc&&(R.dataset.dock==='left'||R.dataset.dock==='right')&&!!dock;
  const np=$('#np'),nphr=np&&np.querySelector('.nph .nphr'),panel=pc&&R.dataset.np==='on'&&app.classList.contains('hm')&&!!nphr;
  /* Add (+): at the top of the navigation rail whenever the rail is on the left or right */
  if(side){
    const tabs=dock.querySelector(':scope>.tabs');
    if(plus.parentNode!==dock||(tabs&&plus.nextElementSibling!==tabs))dock.insertBefore(plus,tabs||dock.firstChild);
    R.dataset.rplus='on';
  }else delete R.dataset.rplus;
  /* Settings: top right corner of the Now playing panel while it is showing (song loaded), otherwise it stays in the header */
  if(side&&panel){
    if(gear.parentNode!==nphr||nphr.lastChild!==gear)nphr.appendChild(gear);
    R.dataset.npbi='on';
  }else{
    const was=R.dataset.npbi==='on';
    if(was)delete R.dataset.npbi;
    const hr=$('#top .hr');
    if(hr){
      if(!side&&plus.parentNode!==hr)hr.insertBefore(plus,hr.firstChild);
      if(gear.parentNode!==hr)hr.appendChild(gear);
    }
    if(was)try{hbPlace()}catch(e){}
  }
}
{
  /* CSP has no eval, so wrap each function by name */
  const w=f=>function(){const x=f.apply(this,arguments);try{npbPlace()}catch(e){}return x};
  renderMini=w(renderMini);npApply=w(npApply);hbPlace=w(hbPlace);icApply=w(icApply);
}
try{pinsRender();npbPlace()}catch(e){}
;

/* >>>>>>>>>> js/06-modern.js >>>>>>>>>> */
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
    const who=[ar?artLink(ar,lk):'',ft.length?'feat. '+ft.map(x=>artLink(x,lk,true)).join(', '):''].filter(Boolean).join(' ');
    const xs=who;/* artist only: the album or record is in the Album column, never next to the artist */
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
  const pcl=document.documentElement.dataset.layout==='pc',on=false;/* one song list layout at every window size: the compact table (cover, title over artist, time). The wide table with the Artist / Album / Added columns is not used any more */
  document.documentElement.dataset.compact=pcl?'on':'off';
  document.documentElement.dataset.albc=(pcl&&w>=WIDE.min)?'on':'off';/* roomy list area: the list grows and the album / record gets its own column */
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

/* ---- 3. long song name (player bar AND the Now playing panel): slides to show it in full, over and over ----
   starts by itself shortly after the song changes and keeps looping (rest, slide, rest...) without any pointer; hovering or focusing the name plays it right away */
const MQ=new WeakMap();
const mqReduce=matchMedia('(prefers-reduced-motion:reduce)'),MQ_PAUSE=2600;
const mqSt=el=>{let s=MQ.get(el);if(!s){s={raf:0,text:null,t:0,lt:0};MQ.set(el,s)}return s};
function mqStop(el){const s=mqSt(el);if(s.raf)cancelAnimationFrame(s.raf);s.raf=0;clearTimeout(s.lt);s.lt=0;el.classList.remove('mq');el.scrollLeft=0}
function mqReveal(el){
  const S=mqSt(el);
  if(!el||S.raf||mqReduce.matches)return;
  clearTimeout(S.lt);S.lt=0;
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
    if(t<total)S.raf=requestAnimationFrame(step);
    else{mqStop(el);S.lt=setTimeout(()=>{S.lt=0;mqReveal(el)},MQ_PAUSE)}   /* rest on the start of the name, then slide again: loops for as long as the name is cut off */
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
  /* a name that becomes cut off later (window or panel resized, panel opened) starts looping too */
  try{new ResizeObserver(()=>{if(S.raf||S.lt)return;S.lt=setTimeout(()=>{S.lt=0;mqReveal(el)},500)}).observe(el)}catch(_){}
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
  const right=R.dataset.dock==='right',els=['#main','#selbar','#dkhandle'].map(s=>document.querySelector(s)).filter(Boolean),
    pos=e=>{const r=e.getBoundingClientRect();return right?r.right:r.left},from=els.map(pos);
  /* the top bar is not slid sideways (its width jumps, so it showed a gap and its blurred background and buttons twitched): its own edge glides instead, so it resizes together with the content under it */
  const tp=document.querySelector('#top'),ap=document.querySelector('#app'),
    edge=()=>{if(!tp||!ap)return 0;const a=ap.getBoundingClientRect(),r=tp.getBoundingClientRect();return right?a.right-r.right:r.left-a.left},t0=edge();
  clearTimeout(DK.t);R.classList.add('dkfl');   /* dkfl: the width variable jumps instead of animating */
  _dk(m);
  const to=els.map(pos),t1=edge();
  if(tp&&Math.abs(t0-t1)>=1){const k=right?'right':'left';tp.animate([{[k]:t0+'px'},{[k]:t1+'px'}],{duration:DK.ms,easing:DK.ease})}
  els.forEach((e,i)=>{const d=from[i]-to[i];if(Math.abs(d)<1)return;
    e.animate([{transform:`translate3d(${d}px,0,0)`},{transform:'translate3d(0,0,0)'}],{duration:DK.ms,easing:DK.ease});});
  DK.t=setTimeout(()=>R.classList.remove('dkfl'),DK.ms+60);
}}
;


/* PC: clean scrollbar for the main list. It sits between the header and the bottom bar (the native one ran under both),
   shows while scrolling or when the pointer is at the right edge, and can be dragged or clicked like a normal one. */
(()=>{
  const m=document.getElementById('main');if(!m)return;
  const bar=document.createElement('div');bar.id='vsb';bar.innerHTML='<i></i>';document.body.appendChild(bar);
  const th=bar.firstChild;
  let raf=0,hideT=0,drag=null,geo={max:1};
  const insets=r=>{
    let top=0,bot=0;
    const t=document.getElementById('top');
    if(t){const q=t.getBoundingClientRect();if(q.height>0&&q.bottom>r.top)top=q.bottom-r.top}
    document.querySelectorAll('#npb,#mini,#dock,#selbar').forEach(e=>{
      const q=e.getBoundingClientRect(),cs=getComputedStyle(e);
      if(cs.display==='none'||cs.visibility==='hidden'||q.height<=0||q.width<r.width*.5)return;
      if(q.top<r.bottom&&q.bottom>r.bottom-48)bot=Math.max(bot,r.bottom-q.top);
    });
    return [top,bot];
  };
  let lastSH=-1,lastCH=-1;
  function upd(){
    raf=0;
    const full=document.getElementById('full'),ov=document.getElementById('ov');
    const sh=m.scrollHeight,ch=m.clientHeight;lastSH=sh;lastCH=ch;
    if(document.documentElement.dataset.layout!=='pc'||!m.getClientRects().length||sh<=ch+1||(full&&full.classList.contains('open'))||(ov&&ov.classList.contains('open'))){bar.style.display='none';bar.classList.remove('on');return}
    const r=m.getBoundingClientRect(),ins=insets(r);
    const top=r.top+ins[0]+6,h=Math.max(40,r.height-ins[0]-ins[1]-12);
    bar.style.display='block';bar.style.top=top+'px';bar.style.height=h+'px';bar.style.left=(r.right-13)+'px';
    const tl=Math.min(h,Math.max(36,h*ch/sh)),max=Math.max(1,h-tl),p=Math.min(1,Math.max(0,m.scrollTop/(sh-ch)));
    th.style.height=tl+'px';th.style.transform='translateY('+Math.round(max*p)+'px)';geo={max};
  }
  const sched=()=>{if(!raf)raf=requestAnimationFrame(upd)};
  const flash=()=>{bar.classList.add('on');clearTimeout(hideT);hideT=setTimeout(()=>{if(!drag&&!bar.matches(':hover'))bar.classList.remove('on')},1300)};
  m.addEventListener('scroll',()=>{sched();flash()},{passive:true});
  addEventListener('resize',sched);
  try{const ro=new ResizeObserver(sched);ro.observe(m);const t=document.getElementById('top');if(t)ro.observe(t)}catch(e){}
  try{new MutationObserver(sched).observe(m,{childList:true})}catch(e){}
  ['full','ov'].forEach(id=>{const e=document.getElementById(id);if(e)try{new MutationObserver(sched).observe(e,{attributes:true,attributeFilter:['class']})}catch(_){}});
  setInterval(()=>{if(!document.hidden&&(m.scrollHeight!==lastSH||m.clientHeight!==lastCH))sched()},900);/* content that grows after it was drawn (covers loading): only redo the layout work when the size really changed */
  th.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{th.setPointerCapture(e.pointerId)}catch(_){}drag={y:e.clientY,s:m.scrollTop};bar.classList.add('on','drag')});
  th.addEventListener('pointermove',e=>{if(!drag)return;m.scrollTop=drag.s+(e.clientY-drag.y)*((m.scrollHeight-m.clientHeight)/geo.max)});
  const up=()=>{if(!drag)return;drag=null;bar.classList.remove('drag');flash()};
  th.addEventListener('pointerup',up);th.addEventListener('pointercancel',up);
  bar.addEventListener('pointerdown',e=>{if(e.target!==bar)return;const q=th.getBoundingClientRect();m.scrollBy({top:(e.clientY<q.top?-1:1)*m.clientHeight*.9,behavior:'smooth'})});
  bar.addEventListener('mouseenter',()=>{clearTimeout(hideT);bar.classList.add('on')});
  bar.addEventListener('mouseleave',flash);
  sched();
})();
