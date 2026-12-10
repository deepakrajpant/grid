// Public shell only: no Firebase, profile, question, result or audio response cache.
const VERSION='6.7.0',BASE=new URL('./',self.location.href);
const PREFIX='dream-japan-shell-'+encodeURIComponent(BASE.pathname)+'-',CACHE=PREFIX+VERSION;
const FILES=['index.html','script.js?v='+VERSION,'style.css?v='+VERSION,'modules/runtime.js?v='+VERSION,'modules/enhancements.js?v='+VERSION,'modules/ranking-admin.js?v='+VERSION,'modules/accessibility.css?v='+VERSION,'manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(file=>new URL(file,BASE).href)))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
const pending=new Map();
self.addEventListener('message',event=>{
 if(event.data?.type==='EXAM_STATUS'){const check=pending.get(event.data.token);if(check&&event.source?.id)check.set(event.source.id,event.data.busy===true);return;}
 if(event.data?.type!=='ACTIVATE_WHEN_IDLE')return;
 event.waitUntil((async()=>{
  const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true}),token=String(Date.now())+Math.random(),answers=new Map();pending.set(token,answers);
  for(const client of clients)client.postMessage({type:'CHECK_EXAM_STATUS',token});
  await new Promise(resolve=>setTimeout(resolve,1200));pending.delete(token);
  if(clients.every(c=>answers.has(c.id)&&answers.get(c.id)===false))await self.skipWaiting();
  else event.source?.postMessage({type:'UPDATE_DEFERRED'});
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request,u=new URL(request.url);if(request.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;
 const relative=u.pathname.slice(BASE.pathname.length),navigation=request.mode==='navigate'&&(relative===''||relative==='index.html');
 const asset=FILES.some(file=>new URL(file,BASE).href===u.href);if(!navigation&&!asset)return;
 const response=(async()=>{
  const cache=await caches.open(CACHE),key=navigation?new URL('index.html',BASE).href:request;
  if(!navigation){const cached=await cache.match(key);if(cached)return cached;}
  try{const fresh=await fetch(request,{cache:'no-cache'});if(fresh.ok)await cache.put(key,fresh.clone());return fresh;}
  catch(error){const cached=await cache.match(key);if(cached)return cached;throw error;}
 })();event.respondWith(response);event.waitUntil(response.then(()=>{},()=>{}));
});
