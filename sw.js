const PREFIX = 'vh-netvaerk-' + self.registration.scope + '-';
const CACHE = PREFIX + '1.2.3';
const FILES = ["./vh-theme.css","./vh-logo.png",'./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f,{cache:'reload'}))))));
self.addEventListener('message', e => {if(e.data?.type === 'SKIP_WAITING') self.skipWaiting();});
self.addEventListener('activate', e => e.waitUntil((async()=>{for(const k of await caches.keys()) if(k.startsWith(PREFIX)&&k!==CACHE) await caches.delete(k); await self.clients.claim();})()));
self.addEventListener('fetch', e => {
 const r=e.request; if(r.method!=='GET'||!r.url.startsWith(self.registration.scope)) return;
 if(r.mode==='navigate') {e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(v=>v||fetch(r)));return;}
 e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(v=>v||fetch(r)));
});

const VH_SHARED=['../vh-faelles/vh-header.css','../vh-faelles/vh-header.js','../vh-faelles/vh-logo.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(VH_SHARED.map(f=>c.add(new Request(new URL(f,self.registration.scope),{cache:'reload'})).catch(()=>{}))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!VH_SHARED.some(f=>new URL(f,self.registration.scope).href===e.request.url))return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(e.request,r.clone());return r;}return await c.match(e.request)||r;}catch{return await c.match(e.request)||Response.error();}})());});
