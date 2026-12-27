const CACHE='sakura-drift-v1',CORE=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"],EXTRA=["https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).then(()=>Promise.all(EXTRA.map(u=>c.add(u).catch(()=>{}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sakura-drift-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const keep=(key,res)=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(key,copy))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith(r.mode==='navigate'?fetch(r).then(res=>keep('./index.html',res)).catch(()=>caches.match('./index.html')):caches.match(r).then(hit=>hit||fetch(r).then(res=>keep(r,res))))});
