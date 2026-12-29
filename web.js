// Only in the web app version. Loaded before the game: fits it to iPhone, offline use and updates.
(()=>{
 const iphone=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 const installed=navigator.standalone===true||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
 if(installed)document.documentElement.classList.add('installed');

 // Safari only lets sound start when a finger is lifted, and stops it after a call or another app's sound.
 const Audio=self.AudioContext||self.webkitAudioContext;
 if(Audio){
  const open=[];
  self.AudioContext=self.webkitAudioContext=class extends Audio{constructor(...a){super(...a);open.push(this)}};
  const resume=()=>{if(!document.hidden)for(const a of open)if(a.state!=='running'&&a.state!=='closed')a.resume().catch(()=>{})};
  for(const e of['pointerup','touchend','click'])addEventListener(e,resume,true);
 }

 // No pinch or double tap zoom over the game.
 addEventListener('gesturestart',e=>e.preventDefault());
 // Nor may the page itself move or bounce under the finger while walking.
 addEventListener('touchmove',e=>{if(e.target.id==='c'&&e.cancelable)e.preventDefault()},{passive:false});

 // Pictures go through the iPhone's share list, which has "Save Image". A home screen app cannot download.
 if(iphone&&navigator.canShare){
  const send=async(what,data,name)=>{
   const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0)),files=[new File([bytes],name,{type:'image/jpeg'})];
   try{
    if(!navigator.canShare({files}))throw Error('no file sharing');
    await navigator.share({files});gamePhoto(what,true);
   }catch(e){if(what==='save'||e.name!=='AbortError')gamePhoto(what,false)}
  };
  self.AndroidPhoto={save:(data,name)=>send('save',data,name),share:data=>send('share',data,'shuttumaniyude.jpg')};
 }

 // Keep the screen on while playing, like the Android app.
 let lock;
 const awake=async()=>{
  if(document.hidden||lock&&!lock.released)return;
  try{lock=await navigator.wakeLock?.request('screen')}catch(e){}
 };
 addEventListener('visibilitychange',awake);addEventListener('pointerup',awake);

 // Works without internet once opened. A new version is put in place while the game is in the background.
 if('serviceWorker'in navigator&&location.protocol!=='file:'){
  const had=!!navigator.serviceWorker.controller;let stale=false;
  const swap=()=>{if(stale&&document.hidden)location.reload()};
  navigator.serviceWorker.addEventListener('controllerchange',()=>{stale=had;swap()});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>addEventListener('visibilitychange',()=>{
   if(document.hidden){r.waiting?.postMessage('use');swap()}else r.update().catch(()=>{});
  })).catch(e=>console.warn('Offline play unavailable',e));
 }

 // In Safari, show how to install first: the installed game keeps its own progress.
 if(iphone&&!installed)addEventListener('DOMContentLoaded',()=>{
  const d=document.createElement('div');d.id='install';
  d.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="installh"><img src="icon-180.png" alt=""><h2 id="installh">Install the game</h2>
<ol><li>Tap <b>Share</b> <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/></svg> in Safari. It may be under the <b>…</b> button</li><li>Tap <b>Add to Home Screen</b></li><li>Tap <b>Add</b>, then open the game from its new icon</li></ol>
<p>Tap Save as you play. Safari and the installed game keep separate saves. Use Valley → Saves &amp; transfer to move your farm.</p><button>Play here for now</button></div>`;
  d.querySelector('button').onclick=()=>d.remove();
  document.body.append(d);
 });
})();
