// Keeps one complete copy of the game on the phone. Never mixes files of two versions.
const CACHE='shuttumaniyude-4.5-8c4621f2a3',FILES=["./","art.js","baloo.woff2","baloo6.woff2","customers.js","data.js","drone.svg","fieldSounds.js","foley.js","game.css","game.js","gardenSounds.js","habitats.js","haven.css","haven.js","icon-180.png","icon-192.png","icon-512.png","icon-mask.png","island.js","landscape.js","life.js","looks.js","manifest.webmanifest","news.js","pastimes.js","people.js","ranger.svg","sky.js","sound.js","three.min.js","transfer.js","treeline.svg","valley.svg","web.css","web.js","wildlife.js"];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('shuttumaniyude-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('message',e=>{if(e.data==='use')skipWaiting()});
addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
 const page=e.request.mode==='navigate';
 e.respondWith(caches.open(CACHE).then(c=>c.match(page?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
