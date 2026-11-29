export function createMedia({request, context}) {
  const jobs = new Map(), ready = new Map(); let generation=0;
  const protectedId = source => String(source).match(/^https:\/\/dj-protected\.invalid\/([a-f0-9]{64})$/)?.[1];
  async function assetId(source, kind) {
    const known=protectedId(source);if(known)return known;
    const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(`${kind}|${source}`));
    return [...new Uint8Array(bytes)].map(n=>n.toString(16).padStart(2,'0')).join('');
  }
  // Admin previews also need private delivery once the public originals close.
  const needsProtection = source => !!source && /^https?:/.test(source);
  async function url(source, kind='image') {
    if (!needsProtection(source)) return source;
    const owner=context().user?.uid,current=generation;
    const id=await assetId(source,kind),key=`${owner}:${id}`;
    if(current!==generation || context().user?.uid!==owner)throw Error('Media session changed');
    if(ready.has(key)) {const value=ready.get(key);ready.delete(key);ready.set(key,value);return value;}
    if(jobs.has(key))return jobs.get(key);
    const promise=(async()=>{
      const response=await request('media',{assetId:id},true);
      const blob=await response.blob();
      if(current!==generation || context().user?.uid!==owner)throw Error('Media session changed');
      const result=URL.createObjectURL(blob);ready.set(key,result);
      // Bounded per-login cache. Keep recent assets and release oldest blobs.
      while(ready.size>48) {const old=ready.keys().next().value;URL.revokeObjectURL(ready.get(old));ready.delete(old);}
      return result;
    })().finally(()=>{if(jobs.get(key)===promise)jobs.delete(key);});
    jobs.set(key,promise);return promise;
  }
  function attributes(source, escape) {
    return needsProtection(source) ? `data-dj-media="${escape(source)}"`:`src="${escape(source)}"`;
  }
  function bind(root=document) {
    root.querySelectorAll('[data-dj-media]').forEach(el=>{
      if(el.dataset.djLoading)return;el.dataset.djLoading='true';
      const source=el.dataset.djMedia;
      void url(source,el.tagName==='AUDIO'?'audio':'image').then(value=>{
        if(!el.isConnected || el.dataset.djMedia!==source)return;el.src=value;el.removeAttribute('data-dj-media');
      }).catch(error=>{
        if(!el.isConnected)return;
        const status=el.parentElement.querySelector('.image-error');if(status){status.hidden=false;status.textContent='Protected media unavailable. Retry loading or contact the admin.';}
        el.dispatchEvent(new Event('error'));console.warn('Protected media failed',error.message);
      });
    });
  }
  function clear() {generation++;for(const value of ready.values())URL.revokeObjectURL(value);ready.clear();jobs.clear();}
  return {url,attributes,bind,clear};
}
