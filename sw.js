const C='makhzanak-app';
const FILES=['index.html','version.json','manifest.json','icon-192-v2.png','icon-512-v2.png','icon-maskable-v2.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('t'))return;
  const key=e.request.mode==='navigate'?'index.html':e.request;
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||fetch(e.request)));
});
