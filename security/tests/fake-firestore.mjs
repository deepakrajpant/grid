import {randomUUID} from 'node:crypto';
export class FakeTimestamp {
  constructor(ms){this.ms=ms;}
  toMillis(){return this.ms;}
  static fromMillis(ms){return new FakeTimestamp(ms);}
}
const val=value=>value?.toMillis?.() ?? value;
export class FakeFirestore {
  constructor(){this.records=new Map();this.serial=Promise.resolve();}
  collection(name){return new FakeQuery(this,name);}
  async getAll(...refs){return Promise.all(refs.map(r=>r.get()));}
  async runTransaction(fn){
    const execute=async()=>{
      const writes=[];let written=false;
      const result=await fn({get:async r=>{if(written)throw Error('Firestore reads must precede writes');return r.get();},set:(r,data,options)=>{written=true;writes.push(()=>r.set(data,options));},update:(r,data)=>{written=true;writes.push(()=>r.update(data));}});
      for(const write of writes)await write();return result;
    };
    const next=this.serial.then(execute,execute);this.serial=next.catch(()=>{});return next;
  }
}
class FakeRef {
  constructor(db,path){this.db=db;this.path=path;this.id=path.split('/').at(-1);}
  async get(){const value=this.db.records.get(this.path);return {id:this.id,exists:value!==undefined,data:()=>value};}
  async set(data,options){this.db.records.set(this.path,options?.merge?{...this.db.records.get(this.path),...data}:{...data});}
  async update(data){if(!this.db.records.has(this.path))throw Error('Missing document');await this.set(data,{merge:true});}
}
class FakeQuery {
  constructor(db,name,filters=[],max=Infinity){Object.assign(this,{db,name,filters,max});}
  doc(id=randomUUID().replaceAll('-','')){return new FakeRef(this.db,`${this.name}/${id}`);}
  where(field,op,value){return new FakeQuery(this.db,this.name,[...this.filters,{field,op,value}],this.max);}
  limit(max){return new FakeQuery(this.db,this.name,this.filters,max);}
  async get(){
    const docs=[];
    for(const [path,data] of this.db.records){
      if(!path.startsWith(`${this.name}/`))continue;
      if(!this.filters.every(f=>f.op==='=='?val(data[f.field])===val(f.value):f.op==='>'?val(data[f.field])>val(f.value):false))continue;
      docs.push({id:path.split('/').at(-1),data:()=>data});if(docs.length===this.max)break;
    }
    return {docs,size:docs.length,empty:!docs.length};
  }
}
