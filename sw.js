const V="wassce-v8",FILES=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./sql-wasm.js","./sql-wasm.wasm","./lessons/english.js","./lessons/math.js","./lessons/biology.js","./lessons/physics.js","./lessons/chemistry.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(ch=>ch.put(e.request,c));return n}).catch(()=>caches.match("./index.html"))))});
