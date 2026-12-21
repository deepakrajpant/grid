const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync('script.js','utf8'),begin=code.indexOf('async function setPastPublication('),end=code.indexOf('function bindPastPublicationPanel()',begin);
const id='past_example',other='past_other',meta={id,idx:800001,version:4,isPublished:true,access:'premium'},row2={id:other,idx:800002,version:1,isPublished:true},sections=['sv','ce','lc','rc'];
let catalog={sets:[meta,row2],byId:{[id]:meta,[other]:row2}},bank={rows:sections.map(section=>({section})),published:true,version:4},writes=[];
const ctx={state:{isAdmin:true},deploymentReadOnly:()=>false,db:{},SECTIONS:sections.map(key=>({key})),doc:(_db,...parts)=>parts.join('/'),runTransaction:async(_db,fn)=>fn({get:async ref=>({exists:()=>ref.includes('pastQuestionBanks')?!!bank:true,data:()=>ref.includes('pastQuestionBanks')?bank:catalog}),update:(ref,data)=>writes.push({ref,data})})};
vm.createContext(ctx);vm.runInContext(code.slice(begin,end),ctx);
(async()=>{
 const unpub=await ctx.setPastPublication(id,false);assert.equal(unpub[0].isPublished,false);assert.equal(unpub[0].version,4);assert.equal(unpub[1].isPublished,true);assert.equal(writes.length,2);assert.equal(writes[0].data.byId[id].isPublished,false);assert.equal(writes[0].data.byId[other].isPublished,true);assert.deepEqual(Object.keys(writes[1].data),['published']);
 catalog={...catalog,...writes[0].data};bank={...bank,...writes[1].data};writes=[];
 await ctx.setPastPublication(id,false);assert.equal(writes.length,0);
 await ctx.setPastPublication(id,true);assert.equal(writes.length,2);assert.equal(writes[0].data.byId[id].isPublished,true);
 writes=[];bank=null;await assert.rejects(()=>ctx.setPastPublication(id,true),/matching question bank/);assert.equal(writes.length,0);
 ctx.state.isAdmin=false;await assert.rejects(()=>ctx.setPastPublication(id,false),/Admin access/);
 assert.match(code,/id="djPastPublicationPanel"/);assert.match(code,/id="djAddPastSet"/);assert.match(code,/data-past-edit=/);assert.match(code,/data-past-delete=/);assert.match(code,/confirmAction\('Permanently delete /);assert.match(code,/s.past=canonicalExtraSets/);
 console.log('PASS: Past test publication updates catalogue array and access index atomically, keeps set ID/version and other sets unchanged; repeated operation no writes; invalid bank and non-admin rejected; Add/Edit/Delete panel controls and delete confirmation present.');
})().catch(e=>{console.error(e);process.exitCode=1;});
