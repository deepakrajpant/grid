import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';
const root=path.resolve(import.meta.dirname,'..');
test('hashed build HTML and service worker reference files present in dist',()=>{
 const html=fs.readFileSync(path.join(root,'dist/index.html'),'utf8'),worker=fs.readFileSync(path.join(root,'dist/sw.js'),'utf8');
 const files=JSON.parse(worker.match(/^const FILES=(.*);$/m)[1]);for(const file of files)assert.ok(fs.existsSync(path.join(root,'dist',file)),file);
 assert.match(html,/assets\/script-[A-Z0-9]+\.js/);assert.doesNotMatch(html,/\.\/script\.js\?v=/);
});
function workerHarness(busy){const handlers={},sent=[];let skipped=0;
 const client={id:'one',postMessage:message=>{sent.push(message);queueMicrotask(()=>handlers.message({data:{type:'EXAM_STATUS',token:message.token,busy},source:client}));}};
 const self={location:{href:'https://example.invalid/Info/sw.js'},clients:{matchAll:async()=>[client]},skipWaiting:async()=>{skipped++;},addEventListener:(name,fn)=>handlers[name]=fn};
 vm.runInNewContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),{self,URL,Map,Math,Date,queueMicrotask,setTimeout:fn=>{queueMicrotask(fn);},caches:{},fetch(){throw Error('Unexpected fetch');}});
 return {handlers,sent,get skipped(){return skipped;},client};}
test('install does not force activation; a busy exam tab defers the update',async()=>{const h=workerHarness(true);assert.equal(h.skipped,0);let done;h.handlers.message({data:{type:'ACTIVATE_WHEN_IDLE'},source:h.client,waitUntil:p=>done=p});await done;assert.equal(h.skipped,0);assert.equal(h.sent.at(-1).type,'UPDATE_DEFERRED');});
test('worker activation requires an idle response from every open tab',async()=>{const h=workerHarness(false);let done;h.handlers.message({data:{type:'ACTIVATE_WHEN_IDLE'},source:h.client,waitUntil:p=>done=p});await done;assert.equal(h.skipped,1);});
