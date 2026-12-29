const V='chutyo-v1',F=['./','index.html','cards.json','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('chutyo-v')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r});
  // карточки: сначала свежие из сети, без связи — последние сохранённые
  e.respondWith(u.pathname.endsWith('cards.json')?net().catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request,{ignoreSearch:true}).then(r=>r||net()))});
