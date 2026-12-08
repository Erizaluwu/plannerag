const CACHE='agplanner-v2.0';
const ROOT=new URL('./',self.registration.scope);
const FILES=['./','index.html','app.js?v=2.0','manifest.json','logo.png','logo-192.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(f=>new Request(new URL(f,ROOT),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys()){if((key.startsWith('agplanner-')||key.startsWith('novelflow-'))&&key!==CACHE)await caches.delete(key)}await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(req);if(res.ok&&res.type==='basic')await cache.put(req,res.clone());return res}catch{const cached=await cache.match(req);if(cached)return cached;if(req.mode==='navigate'){const page=await cache.match(new URL('index.html',ROOT));if(page)return page}return new Response('Offline',{status:503})}})())});
