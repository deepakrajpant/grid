// Only the public shell. Never cache Firestore, profile, question, audio or result responses.
const PREFIX='dream-japan-shell-'+encodeURIComponent(new URL('./',self.location.href).pathname)+'-';
const CACHE=PREFIX+'v6.7.33-furigana.3';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),base=new URL('./',self.location.href);
 if(e.request.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;
 const file=u.pathname.slice(base.pathname.length);
 if(!['','index.html','script.js','style.css','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png'].includes(file))return;
 const versioned=['script.js','style.css'].includes(file)&&u.searchParams.has('v');
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(versioned){const old=await cache.match(e.request);if(old)return old;}
  try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){try{await cache.put(e.request,r.clone());}catch{}}return r;}
  catch(error){const old=await cache.match(e.request);if(old)return old;throw error;}
 })());
});
