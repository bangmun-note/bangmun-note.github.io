// 인터넷이 없을 때도 열리도록 마지막 화면을 보관한다. 간호 기록은 여기 저장하지 않는다.
const C='visit-nursing-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith('http'))return;
  e.respondWith(caches.open(C).then(async c=>{
    const nav=e.request.mode==='navigate',key=nav?'./':e.request,font=/fonts\.(googleapis|gstatic)\.com/.test(e.request.url);
    if(font){const h=await c.match(key);if(h)return h}
    try{const r=await fetch(e.request);if(r.ok||(font&&r.type==='opaque'))c.put(key,r.clone());return r}
    catch(x){const h=await c.match(key);if(h)return h;throw x}
  }));
});
