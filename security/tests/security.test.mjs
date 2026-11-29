import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash,randomUUID} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {createService} from '../../functions-security/service.mjs';
import {DEFAULTS,blocked,permittedSet,normalizeRows,riskUpdate,validateSettings,validateAsset,sourceURL} from '../../functions-security/policy.mjs';
import {shortcut,editable} from '../protection.js';
import {FakeFirestore,FakeTimestamp} from './fake-firestore.mjs';
const admin={uid:'owner',email:'deepakrajpant978@gmail.com',emailVerified:true};
async function fixture(){
  const db=new FakeFirestore();let clock=1800000000000;
  const service=createService({db,Timestamp:FakeTimestamp,now:()=>clock});
  const user={uid:'student',email:'student@example.test'};
  await db.collection('users').doc(user.uid).set({status:'active',email:user.email,premium:{expiry:FakeTimestamp.fromMillis(clock+86400000)}});
  await db.collection('users').doc('other').set({status:'active',email:'other@example.test'});
  await db.collection('users').doc(admin.uid).set({status:'active',email:admin.email});
  await db.collection('jftoctnovset').doc('QORwII8D7qLZ7wuCDW36').set({questions:[[1,'sv','Q1','','','','A','one','two','three','four'],[2,'sv','Q2','','','','B','a','b','c','d']]});
  const session=await service.handle(user,'start',{browser:'test browser',device:'test device'});
  const call=(action,data={})=>service.handle(user,action,{sessionId:session.sessionId,...data});
  return {db,service,user,session,call,advance:ms=>clock+=ms,now:()=>clock};
}
test('legacy backend returns only requested set with stable IDs and unchanged answers',async()=>{
  const f=await fixture(),set=await f.call('getSet',{setIdx:2});
  assert.equal(set.rows.length,1);assert.equal(set.rows[0].question,'Q2');assert.equal(set.rows[0].id,'legacy_1');assert.equal(set.rows[0].answer,'B');
});
test('unverified owner email cannot perform admin actions',async()=>{
  const f=await fixture();await assert.rejects(f.service.handle({...admin,emailVerified:false},'adminAction',{uid:'student',action:'warn',reason:'x',requestId:randomUUID()}),/Administrator/);
});
test('forged server events and foreign sessions are rejected',async()=>{
  const f=await fixture();await assert.rejects(f.call('events',{events:[{id:randomUUID(),type:'verified_violation',riskScore:100}]}),/Invalid browser signal/);
  await assert.rejects(f.service.handle({uid:'other'},'getSet',{sessionId:f.session.sessionId,setIdx:1}),/Valid|expired/);
});
test('duplicate client events are idempotent and never create permanent blocks',async()=>{
  const f=await fixture(),event={id:randomUUID(),type:'copy',time:f.now(),riskScore:100,source:'server'};
  await f.call('events',{events:[event,event]});
  const p=(await f.db.collection('security_profiles').doc('student').get()).data();assert.equal(p.suspiciousTotal,1);assert.equal(p.riskScore,2);
  assert.equal((await f.db.collection('student_blocks').doc('student').get()).exists,false);
});
test('warning threshold, reset, audit and immutable warning history',async()=>{
  const f=await fixture();await f.call('events',{events:[1,2,3].map(()=>({id:randomUUID(),type:'copy'}))});
  assert.equal((await f.db.collection('student_warnings').get()).size,1);
  await f.service.handle(admin,'adminAction',{uid:'student',action:'resetWarnings',reason:'reviewed',requestId:randomUUID()});
  assert.equal((await f.db.collection('security_profiles').doc('student').get()).data().warnings,0);
  assert.equal((await f.db.collection('student_warnings').get()).size,1);assert.equal((await f.db.collection('admin_audit_logs').get()).size,1);
});
test('temporary blocks expire at the boundary and unblock overrides automation',async()=>{
  const f=await fixture();await f.service.handle(admin,'adminAction',{uid:'student',action:'temporary',minutes:30,reason:'review',requestId:randomUUID()});
  await assert.rejects(f.call('getSet',{setIdx:1}),/blocked/);f.advance(1800000);
  const renewed=await f.service.handle(f.user,'start',{});const result=await f.service.handle(f.user,'getSet',{sessionId:renewed.sessionId,setIdx:1});assert.equal(result.rows.length,1);
  await f.service.handle(admin,'adminAction',{uid:'student',action:'unblock',reason:'cleared',requestId:randomUUID()});
  assert.ok((await f.db.collection('security_profiles').doc('student').get()).data().overrideUntil.toMillis()>f.now());
});
test('permanent block confirmation and admin action idempotency',async()=>{
  const f=await fixture(),data={uid:'student',action:'permanent',reason:'confirmed',requestId:randomUUID()};
  await assert.rejects(f.service.handle(admin,'adminAction',data),/confirmation/);
  await f.service.handle(admin,'adminAction',{...data,confirmation:'PERMANENT BLOCK'});await f.service.handle(admin,'adminAction',{...data,confirmation:'PERMANENT BLOCK'});
  assert.equal((await f.db.collection('admin_audit_logs').get()).size,1);await assert.rejects(f.call('getSet',{setIdx:1}),/blocked/);
});
test('automatic permanent blocking defaults off and requires explicit server config',async()=>{
  assert.equal(DEFAULTS.automaticPermanentBlocking,false);
  const f=await fixture();await assert.rejects(f.service.handle(admin,'settings',{values:{...DEFAULTS,automaticPermanentBlocking:true}}),/confirmation/);
  await f.service.handle(admin,'settings',{values:{...DEFAULTS,automaticPermanentBlocking:true},confirmation:'ENABLE AUTOMATIC PERMANENT BLOCKING'});
  await f.service.handle(admin,'adminAction',{uid:'student',action:'verifyViolation',reason:'independently verified',confirmation:'VERIFIED VIOLATION',requestId:randomUUID()});
  assert.equal((await f.db.collection('student_blocks').doc('student').get()).data().kind,'permanent');
});
test('browser signals never enforce serious blocks even with both automatic toggles enabled',async()=>{
  const f=await fixture();await f.service.handle(admin,'settings',{values:{...DEFAULTS,automaticTemporaryBlocking:true,automaticPermanentBlocking:true,temporaryThreshold:1,permanentThreshold:1},confirmation:'ENABLE AUTOMATIC PERMANENT BLOCKING'});
  await f.call('events',{events:Array.from({length:20},()=>({id:randomUUID(),type:'copy'}))});
  assert.equal((await f.db.collection('student_blocks').doc('student').get()).exists,false);
  assert.equal((await f.db.collection('security_profiles').doc('student').get()).data().riskScore,30);
});
test('media is private, set-bound and rechecks bank references',async()=>{
  const f=await fixture();const url='https://deepakrajpant.github.io/Info/photos/a.png',id=f.service.assetId(url,'image');
  await f.db.collection('security_media').doc(id).set({path:'protected-exams/a.png',mime:'image/png',sets:[1],enabled:true});
  await assert.rejects(f.call('media',{assetId:id}),/authorized current set/);
  await f.db.collection('jftoctnovset').doc('QORwII8D7qLZ7wuCDW36').set({questions:[[1,'sv','Q','','a.png','','A','a','b','c','d']]});
  const set=await f.call('getSet',{setIdx:1});assert.equal(set.rows[0].image,`https://dj-protected.invalid/${id}`);
  const media=await f.call('media',{assetId:id});assert.equal(media.privateMedia.path,'protected-exams/a.png');assert.match(media.privateMedia.watermark,/Dream Japan \| DJ-/);
  const p=(await f.db.collection('security_profiles').doc('student').get()).data();assert.equal(p.riskScore,8); // only the earlier denied request
});
test('missing private assets fail closed without public fallback',async()=>{
  const f=await fixture();await f.db.collection('jftoctnovset').doc('QORwII8D7qLZ7wuCDW36').set({questions:[[1,'sv','Q','','a.png','','A','a','b','c','d']]});
  await assert.rejects(f.call('getSet',{setIdx:1}),/not registered/);
});
test('legacy status remains authoritative after security unblock',async()=>{
  const f=await fixture();await f.db.collection('users').doc('student').update({status:'blocked'});
  await f.service.handle(admin,'adminAction',{uid:'student',action:'unblock',reason:'security clear',requestId:randomUUID()});await assert.rejects(f.call('getSet',{setIdx:1}),/blocked/);
});
test('expired session is rejected, heartbeat cannot revive an expired session',async()=>{
  const f=await fixture();f.advance(300001);await assert.rejects(f.call('heartbeat'),/expired/);
});
test('client settings disable copy monitoring server-side',async()=>{
  const f=await fixture();await f.service.handle(admin,'settings',{values:{...DEFAULTS,copyDetection:false}});
  await f.call('events',{events:[{id:randomUUID(),type:'copy'}]});assert.equal((await f.db.collection('security_profiles').doc('student').get()).data().suspiciousTotal,0);
});
test('verified repeated unauthorized media can trigger configured temporary blocking',async()=>{
  const f=await fixture();await f.service.handle(admin,'settings',{values:{...DEFAULTS,automaticTemporaryBlocking:true,temporaryThreshold:16}});
  await assert.rejects(f.call('media',{assetId:'a'.repeat(64)}),/unavailable/);
  await assert.rejects(f.call('media',{assetId:'b'.repeat(64)}),/unavailable/);
  const b=(await f.db.collection('student_blocks').doc('student').get()).data();assert.equal(b.kind,'temporary');assert.equal(b.actor,'automatic');
});
test('rapid requests are limited and only one abuse event is scored per bucket',async()=>{
  const f=await fixture();await f.service.handle(admin,'settings',{values:{...DEFAULTS,rapidRequestsPerMinute:3}});
  await f.call('heartbeat');await f.call('heartbeat');
  await assert.rejects(f.call('heartbeat'),/Too many/);await assert.rejects(f.call('heartbeat'),/Too many/);
  const p=(await f.db.collection('security_profiles').doc('student').get()).data();assert.equal(p.suspiciousTotal,1);assert.equal(p.verifiedRisk,10);
});
test('partial profile from manual warning gets a code without losing warning count',async()=>{
  const f=await fixture();await f.service.handle(admin,'adminAction',{uid:'other',action:'warn',reason:'manual warning',requestId:randomUUID()});
  const result=await f.service.handle({uid:'other',email:'other@example.test'},'start',{});assert.match(result.profile.studentCode,/^DJ-/);assert.equal(result.profile.warnings,1);
});
test('risk settings, block expiry, asset paths and published access are validated',()=>{
  assert.throws(()=>validateSettings({...DEFAULTS,behaviorCap:31}));assert.throws(()=>validateAsset({path:'protected-exams/../secret',mime:'image/png',sets:[1]}));
  assert.equal(blocked({active:true,kind:'temporary',until:FakeTimestamp.fromMillis(100)},100),false);
  assert.equal(permittedSet(7,{sets:{set_7:{access:'free',isPublished:false}}},{status:'active'},100),false);
  assert.equal(permittedSet(7,{sets:{set_7:{access:'free',isPublished:true}}},{status:'active'},100),true);
  assert.equal(permittedSet(1,{legacySplit:true,sets:{}},{status:'active',premium:{expiry:FakeTimestamp.fromMillis(999)}},100),false);
  assert.equal(sourceURL('x.mp3','audio'),'https://deepakrajpant.github.io/Info/audio/x.mp3');
});
test('Ctrl/Meta restrictions leave ordinary answer keys and editable inputs available',()=>{
  assert.equal(shortcut({key:'c',ctrlKey:true}),true);assert.equal(shortcut({key:'P',metaKey:true}),true);
  assert.equal(shortcut({key:'c'}),false);assert.equal(shortcut({key:'ArrowRight'}),false);assert.equal(shortcut({key:'+',ctrlKey:true}),false);
  assert.equal(editable({closest:selector=>selector.includes('input')?{}:null}),true);
});
test('original scoring, timer, navigation, Firebase configuration and CSS are preserved',()=>{
  const baseline=JSON.parse(readFileSync(new URL('./preservation-baseline.json',import.meta.url),'utf8'));
  const css=readFileSync(new URL('../../style.css',import.meta.url));assert.equal(createHash('sha256').update(css).digest('hex').toUpperCase(),baseline.files.find(f=>f.file==='style.css').sha256);
  for(const file of baseline.files.filter(f=>!['index.html','script.js','firestore.rules'].includes(f.file))){assert.equal(createHash('sha256').update(readFileSync(new URL('../../'+file.file,import.meta.url))).digest('hex').toUpperCase(),file.sha256,file.file+' must remain unchanged');}
  const source=readFileSync(new URL('../../script.js',import.meta.url),'utf8');
  for(const [name,digest] of Object.entries(baseline.functions)){
    const re=new RegExp('^(?:async )?function '+name+'\\(','m'),start=source.search(re),next=source.slice(start+1).search(/^(?:async )?function /m);
    assert.equal(createHash('sha256').update(source.slice(start,next<0?source.length:start+1+next)).digest('hex'),digest,`${name} must remain unchanged`);
  }
  assert.ok(source.includes('score=Math.round(score*ex.set.totalMarks/originalFullMarks)'));
  assert.ok(source.includes('const MAX_PLAYS = 2;'));assert.ok(source.includes('projectId: "dream-japan-9cad8"'));
  assert.ok(source.indexOf('djSecurity.getRows(idx)')<source.indexOf('return (await readLegacyBank()).filter'));
  const rules=readFileSync(new URL('../../firestore.rules',import.meta.url),'utf8');
  for(const collection of ['security_logs','student_blocks','security_profiles','admin_audit_logs'])assert.match(rules,new RegExp(`match /${collection}/`));
});
