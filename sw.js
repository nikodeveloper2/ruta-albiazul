// Red primero; si no hay cobertura, la última copia guardada.
const C='ruta-1';self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','ruta.bin'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((async()=>{const c=await caches.open(C);try{const t=new AbortController(),i=setTimeout(()=>t.abort(),8000),r=await fetch(e.request.url,{signal:t.signal,credentials:'omit'});clearTimeout(i);if(r.ok)c.put(e.request.url,r.clone());return r}catch(x){const r=await c.match(e.request,{ignoreSearch:true});if(r)return r;throw x}})())});
