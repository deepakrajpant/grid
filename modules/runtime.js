// Browser-independent primitives are also tested directly by Node.
export function createReadCache({scope = () => '', now = Date.now, max = 128, entries = new Map()} = {}) {
  return {
    read(key, loader, ttl = 15000) {
      const id = scope() + ':' + key, old = entries.get(id);
      if (old && (old.pending || now() - old.at < ttl)) return old.promise;
      const entry = {pending:true, at:now()};
      entry.promise = Promise.resolve().then(loader).then(value => {
        entry.pending=false; entry.at=now(); return value;
      }, error => {if(entries.get(id)===entry) entries.delete(id); throw error;});
      entries.set(id, entry);
      if(entries.size>max) for(const [k,v] of entries) if(!v.pending && k!==id){entries.delete(k);break;}
      return entry.promise;
    },
    clear(...keys) {if(!keys.length) entries.clear(); else for(const key of keys) entries.delete(scope()+':'+key);}
  };
}

export function isRetryable(error) {
  const code=String(error?.code||'').replace(/^firestore\//,'');
  return ['unavailable','deadline-exceeded','aborted','resource-exhausted','network-request-failed'].includes(code)
    || error instanceof TypeError;
}

export function remainingSeconds(exam, {wall=Date.now(), mono=performance.now(), anchorLeft, anchorMono}={}) {
  const duration=Number(exam.set.duration)*60;
  const wallLeft=duration-Math.max(0,(wall-exam.startedAt)/1000);
  const monotonicLeft=anchorLeft-Math.max(0,(mono-anchorMono)/1000);
  return Math.max(0,Math.min(exam.left,wallLeft,Number.isFinite(monotonicLeft)?monotonicLeft:duration));
}

export function createOutbox(storage, key, {maxBytes=2400000, maxItems=8}={}) {
  // One record per attempt prevents updates in another tab being overwritten.
  if(typeof storage.keys==='function'){
    const prefix=key+':attempt:';
    function list(){return storage.keys().filter(k=>k.startsWith(prefix)).map(k=>{const record=JSON.parse(storage.getItem(k));if(record?.schema!==1||!record.result?.attemptId)throw Error('Pending result data needs recovery. Do not clear browser storage.');return record.result;}).sort((a,b)=>String(a.submittedAt||'').localeCompare(String(b.submittedAt||'')));}
    return {
      list,
      put(result){const others=list().filter(r=>r.attemptId!==result.attemptId);if(others.length>=maxItems)throw Error('Sync pending results before submitting another test.');const value=JSON.stringify({schema:1,result});if(new TextEncoder().encode(JSON.stringify(others)+value).length>maxBytes)throw Error('Pending results storage is full. Sync or export first.');storage.setItem(prefix+encodeURIComponent(result.attemptId),value);},
      remove(id){storage.removeItem(prefix+encodeURIComponent(id));},
      clear(){for(const name of storage.keys())if(name.startsWith(prefix))storage.removeItem(name);}
    };
  }
  function load(){const raw=storage.getItem(key);if(!raw)return [];const data=JSON.parse(raw);if(data.schema!==1||!Array.isArray(data.items))throw Error('Pending results need recovery; export browser data before clearing storage.');return data.items;}
  function write(items){const value=JSON.stringify({schema:1,items});if(new TextEncoder().encode(value).length>maxBytes)throw Error('Pending results storage is full. Sync or export existing results first.');storage.setItem(key,value);}
  return {
    list:load,
    put(result){const items=load(),i=items.findIndex(r=>r.attemptId===result.attemptId);if(i<0&&items.length>=maxItems)throw Error('Sync pending results before submitting another test.');const clean=JSON.parse(JSON.stringify(result));if(i<0)items.push(clean);else items[i]=clean;write(items);},
    remove(id){write(load().filter(r=>r.attemptId!==id));},
    clear(){storage.removeItem(key);}
  };
}

export function combineRankings(groups, top=20) {
  const users=new Map();
  for(const rows of groups) for(const row of rows){
    const count=Number(row.setCount)||0;if(!count)continue;
    const current=users.get(row.uid)||{uid:row.uid,name:String(row.name||'Student').slice(0,80),setCount:0,points:0,totalTimeUsed:0};
    current.setCount+=count;
    current.points+=Number.isFinite(row.totalPercentage)?row.totalPercentage:Math.round(Number(row.averagePercentage)*count);
    current.totalTimeUsed+=Number(row.totalTimeUsed)||0;users.set(row.uid,current);
  }
  return [...users.values()].map(r=>({...r,averagePercentage:Math.round(r.points/r.setCount*100)/100}))
    .sort((a,b)=>b.averagePercentage-a.averagePercentage||b.setCount-a.setCount||a.totalTimeUsed-b.totalTimeUsed||(a.uid<b.uid?-1:a.uid>b.uid?1:0)).slice(0,top);
}

export function rubyMarkup(base, reading) {
  const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  if(!String(base).trim()||!String(reading).trim())throw Error('Enter both the word and its reading.');
  return '<ruby>'+escape(base)+'<rp>(</rp><rt>'+escape(reading)+'</rt><rp>)</rp></ruby>';
}

// Rebuild an allowlisted HTML tree: no arbitrary attributes, URLs or interactive nodes.
export function richHTML(value, mode='auto', documentRef=document) {
  const text=String(value??'');
  const tags=new Set('P BR DIV SPAN B STRONG I EM U S MARK SMALL SUB SUP RUBY RT RP UL OL LI BLOCKQUOTE TABLE THEAD TBODY TFOOT TR TH TD H3 H4 FONT'.split(' '));
  const escape=v=>v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  if(mode==='plain'||mode==='auto'&&!/<\/?(?:p|br|div|span|b|strong|i|em|u|s|mark|small|sub|sup|ruby|rt|rp|ul|ol|li|blockquote|table|thead|tbody|tfoot|tr|th|td|h3|h4|font|script|style|iframe|svg|math|img|object|template)\b/i.test(text))return escape(text).replace(/\r?\n/g,'<br>');
  const input=documentRef.createElement('template');input.innerHTML=text;
  const output=documentRef.createElement('div');
  const reject=new Set('SCRIPT STYLE IFRAME OBJECT EMBED SVG MATH TEMPLATE NOSCRIPT'.split(' '));
  function copy(parent,target){for(const node of parent.childNodes){
    if(node.nodeType===3){target.append(documentRef.createTextNode(node.textContent));continue;}
    if(node.nodeType!==1||reject.has(node.tagName))continue;
    if(!tags.has(node.tagName)){copy(node,target);continue;}
    const clean=documentRef.createElement(node.tagName==='FONT'?'span':node.tagName.toLowerCase());
    for(const property of ['color','background-color','font-weight','font-style','text-decoration','text-align']){
      const v=node.style.getPropertyValue(property);if(v&&!/url|expression|var\(/i.test(v))clean.style.setProperty(property,v);
    }
    const size=node.style.fontSize;if(/^(?:1[2-9]|2\d|3[0-2])px$/.test(size))clean.style.fontSize=size;
    if(node.tagName==='FONT'&&/^#[\da-f]{3,8}$/i.test(node.getAttribute('color')||''))clean.style.color=node.getAttribute('color');
    copy(node,clean);target.append(clean);
  }}
  copy(input.content,output);return output.innerHTML;
}
