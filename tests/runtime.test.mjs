import test from 'node:test';
import assert from 'node:assert/strict';
import {createReadCache,createOutbox,isRetryable,remainingSeconds,combineRankings,rubyMarkup} from '../modules/runtime.js';
const storage=()=>{const values=new Map();return {getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};};
test('parallel reads coalesce; UID and role isolate values; expiry and invalidation reload',async()=>{
 let scope='alice:student',clock=0,calls=0;const cache=createReadCache({scope:()=>scope,now:()=>clock});
 const loader=async()=>++calls;
 assert.deepEqual(await Promise.all([cache.read('x',loader,100),cache.read('x',loader,100)]),[1,1]);
 clock=50;assert.equal(await cache.read('x',loader,100),1);scope='bob:student';assert.equal(await cache.read('x',loader,100),2);
 scope='alice:admin';assert.equal(await cache.read('x',loader,100),3);scope='alice:student';clock=101;assert.equal(await cache.read('x',loader,100),4);
 cache.clear('x');assert.equal(await cache.read('x',loader,100),5);
});
test('an invalidated failed read cannot delete a newer successful entry',async()=>{
 const cache=createReadCache();let reject;const old=cache.read('x',()=>new Promise((_,r)=>reject=r));await Promise.resolve();cache.clear('x');await cache.read('x',()=>42);reject(Error('old failure'));await assert.rejects(old);assert.equal(await cache.read('x',()=>99),42);
});
test('outbox survives reload, deduplicates attempts and separates accounts',()=>{
 const disk=storage(),alice=createOutbox(disk,'alice'),bob=createOutbox(disk,'bob');alice.put({attemptId:'a',score:20});alice.put({attemptId:'a',score:30});
 assert.equal(createOutbox(disk,'alice').list()[0].score,30);assert.equal(bob.list().length,0);alice.remove('a');assert.deepEqual(alice.list(),[]);
});
test('separate outbox records keep concurrent tab results and only remove the chosen attempt',()=>{
 const disk=storage(),keys=new Set();const multi={...disk,keys:()=>[...keys],setItem:(k,v)=>{keys.add(k);disk.setItem(k,v);},removeItem:k=>{keys.delete(k);disk.removeItem(k);}};
 const tabA=createOutbox(multi,'alice'),tabB=createOutbox(multi,'alice');tabA.put({attemptId:'one'});tabB.put({attemptId:'two'});tabA.remove('one');assert.deepEqual(tabB.list().map(r=>r.attemptId),['two']);
});
test('storage failures, corruption and capacity never silently erase pending results',()=>{
 const disk=storage(),box=createOutbox(disk,'x',{maxItems:1,maxBytes:200});box.put({attemptId:'a'});assert.throws(()=>box.put({attemptId:'b'}));assert.equal(box.list().length,1);
 disk.setItem('x','broken');assert.throws(()=>box.list());assert.throws(()=>box.put({attemptId:'c'}));assert.equal(disk.getItem('x'),'broken');
 assert.throws(()=>createOutbox({getItem:()=>null,setItem:()=>{throw Error('quota');}},'x').put({attemptId:'a'}),/quota/);
});
test('clock moving backwards cannot increase remaining time; background wall time counts',()=>{
 const exam={set:{duration:60},startedAt:100000,left:3500};
 assert.equal(remainingSeconds(exam,{wall:90000,mono:110000,anchorLeft:3500,anchorMono:100000}),3490);
 assert.equal(remainingSeconds(exam,{wall:300000,mono:100000,anchorLeft:3500,anchorMono:100000}),3400);
 assert.equal(remainingSeconds(exam,{wall:4000000,mono:100000,anchorLeft:3500,anchorMono:100000}),0);
});
test('combined rankings include lower-source positions; deterministic ties and retake totals',()=>{
 const top=combineRankings([[{uid:'a',name:'A',setCount:1,averagePercentage:100,totalTimeUsed:10},{uid:'z',name:'Z',setCount:4,averagePercentage:90,totalTimeUsed:20}],[{uid:'a',name:'A',setCount:10,averagePercentage:0,totalTimeUsed:1},{uid:'z',name:'Z',setCount:1,averagePercentage:90,totalTimeUsed:10}]]);
 assert.equal(top[0].uid,'z');assert.equal(top[0].setCount,5);assert.equal(top[0].averagePercentage,90);
 const ties=combineRankings([[{uid:'b',setCount:2,averagePercentage:80,totalTimeUsed:10},{uid:'a',setCount:2,averagePercentage:80,totalTimeUsed:10}]]);assert.equal(ties[0].uid,'a');
});
test('only recoverable service/network failures retry automatically',()=>{
 for(const code of ['unavailable','firestore/deadline-exceeded','resource-exhausted'])assert.equal(isRetryable({code}),true);
 for(const code of ['permission-denied','failed-precondition','unauthenticated'])assert.equal(isRetryable({code}),false);
});
test('furigana markup escapes both word and reading; requires both fields',()=>{
 assert.equal(rubyMarkup('日本','にほん'),'<ruby>日本<rp>(</rp><rt>にほん</rt><rp>)</rp></ruby>');
 assert.ok(rubyMarkup('<img>','&').includes('&lt;img&gt;'));assert.throws(()=>rubyMarkup('','reading'));
});
