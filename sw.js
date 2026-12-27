const key='jingxin-a15047e825';
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./index.html','./app.webmanifest','./icon.png'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jingxin-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.url.startsWith(self.registration.scope)&&e.request.method==='GET')e.respondWith(caches.open(key).then(c=>c.match(e.request.mode==='navigate'?'./index.html':e.request)).then(r=>r||fetch(e.request)))}