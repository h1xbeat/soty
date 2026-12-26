const key='soty-v1';
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./icon.png','./manifest.webmanifest'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw Error();return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))};
