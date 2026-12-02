const V='ubic-v3';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./plantilla.xlsx','./logo-danper.png','./logo-blanco.png','./fondos/arandano.jpg','./fondos/pimiento.jpg','./fondos/palto.jpg','./fondos/esparrago.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // red primero (para recibir versiones nuevas); sin señal, usa la copia guardada
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
});
