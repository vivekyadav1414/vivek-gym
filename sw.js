self.addEventListener('install',e=>e.waitUntil(caches.open('vgym').then(c=>c.add('./'))));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open('vgym').then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./'))))});
