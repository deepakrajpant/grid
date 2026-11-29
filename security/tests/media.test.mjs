import test from 'node:test';
import assert from 'node:assert/strict';
import {createMedia} from '../media.js';
test('media caches authorized bytes per user and releases them on logout',async()=>{
  let count=0,user={uid:'first'};
  const media=createMedia({context:()=>({user,isAdmin:false}),request:async(action,data,raw)=>{count++;assert.equal(action,'media');assert.match(data.assetId,/^[a-f0-9]{64}$/);assert.equal(raw,true);return {blob:async()=>new Blob(['private audio'],{type:'audio/mpeg'})};}});
  const source='https://dj-protected.invalid/'+'a'.repeat(64);
  const [one,two]=await Promise.all([media.url(source,'audio'),media.url(source,'audio')]);assert.equal(one,two);assert.equal(count,1);
  media.clear();user={uid:'second'};const next=await media.url(source,'audio');assert.notEqual(next,one);assert.equal(count,2);media.clear();
});
test('an in-flight private fetch cannot attach a previous user blob after reset',async()=>{
  let finish;const response=new Promise(resolve=>finish=resolve),media=createMedia({context:()=>({user:{uid:'first'},isAdmin:false}),request:()=>response});
  const pending=media.url('https://dj-protected.invalid/'+'b'.repeat(64));
  media.clear();finish({blob:async()=>new Blob(['old-user-data'])});await assert.rejects(pending,/session changed/);
});
