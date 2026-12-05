// Cache only the public application shell. Firebase, payments, profiles,
// question banks, results and external audio never enter this cache.
const CACHE='dream-japan-shell-v5-spark';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('dream-japan-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
 const file=url.pathname.split('/').pop();if(!['','index.html','script.js','style.css','manifest.webmanifest','icon-192.png','icon-512.png','icon.svg'].includes(file))return;
 event.respondWith((async()=>{try{const response=await fetch(event.request);if(response.ok){const cache=await caches.open(CACHE);await cache.put(event.request,response.clone());}return response;}catch(error){const cached=await caches.match(event.request);if(cached)return cached;throw error;}})());
});
