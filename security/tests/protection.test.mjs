import test from 'node:test';
import assert from 'node:assert/strict';
import {installProtection} from '../protection.js';

test('protection scopes clipboard/context/shortcuts without changing typing or answer keys',()=>{
  const oldDocument=globalThis.document,oldWindow=globalThis.window,handlers=new Map(),events=[];
  let admin=false,selected=null;
  const policy={copyDetection:true,rightClickMonitoring:true,keyboardMonitoring:true,imageMonitoring:true};
  const body={},html={};
  const document={body,documentElement:html,hidden:false,querySelector:()=>({}),addEventListener:(type,fn)=>handlers.set(type,fn)};
  const window={getSelection:()=>({anchorNode:selected?{parentElement:selected}:null}),addEventListener:(type,fn)=>handlers.set(type,fn)};
  globalThis.document=document;globalThis.window=window;
  const question={tagName:'P',closest:selector=>selector==='[data-dj-protected]'?{}:null};
  const input={tagName:'INPUT',closest:selector=>selector.includes('input')?{}:null};
  const outside={closest:()=>null};
  const event=(target,values={})=>({target,preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;},...values});
  try{
    const uninstall=installProtection({context:()=>({isAdmin:admin}),settings:()=>policy,report:(...data)=>events.push(data)});
    let e=event(question);handlers.get('copy')(e);assert.equal(e.prevented,true);assert.equal(events.at(-1)[0],'copy');
    e=event(input);handlers.get('paste')(e);assert.equal(e.prevented,undefined);
    e=event(outside);handlers.get('contextmenu')(e);assert.equal(e.prevented,undefined);
    e=event(question,{ctrlKey:true,key:'C'});handlers.get('keydown')(e);assert.equal(e.prevented,true);assert.equal(e.stopped,true);
    e=event(question,{key:'c'});handlers.get('keydown')(e);assert.equal(e.prevented,undefined);
    e=event(question,{key:'ArrowRight'});handlers.get('keydown')(e);assert.equal(e.prevented,undefined);
    e=event(body,{metaKey:true,key:'p'});handlers.get('keydown')(e);assert.equal(e.prevented,true);
    e=event(input,{ctrlKey:true,key:'v'});handlers.get('keydown')(e);assert.equal(e.prevented,undefined);
    policy.copyDetection=false;e=event(question);handlers.get('copy')(e);assert.equal(e.prevented,undefined);
    admin=true;e=event(question);handlers.get('contextmenu')(e);assert.equal(e.prevented,undefined);
    uninstall();
  }finally{globalThis.document=oldDocument;globalThis.window=oldWindow;}
});
