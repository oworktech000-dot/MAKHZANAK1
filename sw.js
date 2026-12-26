// v1.0.9
const C='makhzanak-app';
const CORE=['index.html','version.json','manifest.json'];
const EXTRA=['icon-192-v2.png','icon-512-v2.png','icon-maskable-v2.png'];
// بعض الاستضافات بتحوّل index.html لعنوان تاني، والرد المحوَّل ما ينفعش يفتح صفحة
const clean=async r=>r.redirected?new Response(await r.blob(),{status:r.status,statusText:r.statusText,headers:r.headers}):r;
const save=async(c,f)=>{const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok)throw new Error(f);await c.put(f,await clean(r));};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{
  await Promise.all(CORE.map(f=>save(c,f)));
  await Promise.all(EXTRA.map(f=>save(c,f).catch(()=>{})));
}).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('t'))return;
  const nav=e.request.mode==='navigate';
  e.respondWith(caches.open(C).then(c=>c.match(nav?'index.html':e.request)).then(async r=>r?(nav?clean(r):r):fetch(e.request)));
});
