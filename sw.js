const C='giochi-9e798453';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icona-180.png','icona-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x.startsWith('giochi-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// prima la rete per avere l'ultima versione, dopo 3 secondi o senza rete la copia salvata
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith((async()=>{const c=await caches.open(C),k=e.request.mode=='navigate'?'./':e.request,old=await c.match(k);const net=fetch(e.request).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])})())});
