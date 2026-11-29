import {doc,onSnapshot,collection,query,where,orderBy,limit} from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
import {SECURITY_ENDPOINT,APP_CHECK_SITE_KEY} from './config.js';
import {installProtection,watermark} from './protection.js';
import {createMedia} from './media.js';
import {mountAdmin} from './admin.js';
export function createSecurity({app,auth,db,context,notify,onBlocked,openProfile}) {
  let sessionId=null, profile=null, block=null, policy={copyDetection:true,rightClickMonitoring:true,keyboardMonitoring:true,imageMonitoring:true,audioMonitoring:true};
  let generation=0,startJob=null,heartbeatTimer,flushTimer,expiryTimer,queue=[],subscriptions=[],adminCleanup=null,adminHost=null;
  let lastWarning=null,seenWarningBaseline=false,blockedState=false,appCheckJob;
  const recent=new Map();
  const isBlocked=()=>!context().isAdmin && !!block?.active && (block.kind==='permanent' || timestamp(block.until)>Date.now());
  const media=createMedia({request,context});
  function timestamp(value){return value?.toMillis?.() ?? (value?._seconds || value?.seconds || 0)*1000;}
  async function request(action,data={},raw=false,retried=false) {
    const user=auth.currentUser;if(!user)throw Error('Please sign in first');
    if(!['start','adminAction','settings','resolveAlert'].includes(action))await ensureSession();
    if(auth.currentUser?.uid!==user.uid)throw Error('Account changed');
    const uid=user.uid, token=await user.getIdToken(retried);
    const headers={'Content-Type':'application/json',Authorization:`Bearer ${token}`};
    if(APP_CHECK_SITE_KEY){
      appCheckJob ||= import('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-check.js').then(mod=>({mod,check:mod.initializeAppCheck(app,{provider:new mod.ReCaptchaEnterpriseProvider(APP_CHECK_SITE_KEY),isTokenAutoRefreshEnabled:true})}));
      const {mod,check}=await appCheckJob;headers['X-Firebase-AppCheck']=(await mod.getToken(check)).token;
    }
    const response=await fetch(SECURITY_ENDPOINT,{method:'POST',headers,body:JSON.stringify({action,data:{...data,sessionId:data.sessionId || sessionId}}),signal:AbortSignal.timeout(60000)});
    if(auth.currentUser?.uid!==uid)throw Error('Account changed');
    if(response.status===401 && !retried)return request(action,data,raw,true);
    if(!response.ok){
      const body=await response.json().catch(()=>({}));
      if(response.status===403 && /Security session expired/.test(body.error || '') && !retried){reset();await ensureSession();return request(action,data,raw,true);}
      const error=Error(body.error || 'Security service unavailable');error.status=response.status;throw error;
    }
    return raw?response:response.json();
  }
  async function ensureSession() {
    if(sessionId)return;
    if(startJob)return startJob;
    const current=generation;
    startJob=(async()=>{
      let browserId;
      try {browserId=localStorage.getItem('dj_security_browser');if(!browserId){browserId=crypto.randomUUID();localStorage.setItem('dj_security_browser',browserId);}}catch{browserId=crypto.randomUUID();}
      const result=await request('start',{browser:navigator.userAgent,device:`${navigator.platform || 'browser'} | ${browserId}`});
      if(current!==generation)throw Error('Account changed');
      sessionId=result.sessionId;profile=result.profile;policy=result.settings;block=result.block;
      subscriptions.push(onSnapshot(doc(db,'student_blocks',auth.currentUser.uid),snap=>{block=snap.data();applyBlock();},()=>notify('Security status could not refresh. Reconnect before starting another exam.','err')));
      subscriptions.push(onSnapshot(doc(db,'security_profiles',auth.currentUser.uid),snap=>{profile=snap.data() || profile;afterRender();},()=>{}));
      subscriptions.push(onSnapshot(query(collection(db,'student_warnings'),where('uid','==',auth.currentUser.uid),orderBy('timestamp','desc'),limit(1)),snap=>{
        const row=snap.docs[0];if(row && row.id!==lastWarning){lastWarning=row.id;if(seenWarningBaseline || Date.now()-timestamp(row.data().timestamp)<60000)notify(`Security warning: ${row.data().message}`,'warn');}seenWarningBaseline=true;
      },()=>{}));
      heartbeatTimer=setInterval(()=>{if(!document.hidden)void heartbeat().catch(()=>{});},90000);
      flushTimer=setInterval(()=>void flush(),10000);applyBlock();afterRender();
    })().finally(()=>{if(current===generation)startJob=null;});
    return startJob;
  }
  async function heartbeat() {
    const result=await request('heartbeat');block=result.block;profile=result.profile;policy=result.settings;applyBlock();return result;
  }
  function applyBlock(){
    clearTimeout(expiryTimer);const current=isBlocked();
    if(current && !blockedState){blockedState=true;media.clear();onBlocked();notify('Your exam access is blocked. Contact the administrator.','warn');}
    if(!current)blockedState=false;
    if(current && block.kind==='temporary')expiryTimer=setTimeout(applyBlock,Math.max(100,Math.min(2147483000,timestamp(block.until)-Date.now()+50)));
    afterRender();
  }
  async function assertAllowed(){await ensureSession();await heartbeat();if(isBlocked())throw Error('Your account is temporarily or permanently blocked. Contact the administrator.');}
  function report(type,key=''){
    if(!sessionId || !context().user || context().isAdmin)return;
    const bucket=`${type}:${key}`,now=Date.now();if(now-(recent.get(bucket)||0)<1500)return;recent.set(bucket,now);
    if(queue.length<60)queue.push({id:crypto.randomUUID(),type,key,time:now});
  }
  async function flush(){
    if(!sessionId || !queue.length || document.hidden || flush.pending)return;
    const current=generation,events=queue.splice(0,20);flush.pending=true;
    try{await request('events',{events});}catch(error){if(current===generation && error.status!==400 && error.status!==403)queue=[...events,...queue].slice(0,60);}
    finally{flush.pending=false;}
  }
  function reset(){
    generation++;clearInterval(heartbeatTimer);clearInterval(flushTimer);clearTimeout(expiryTimer);
    for(const unsubscribe of subscriptions)unsubscribe();subscriptions=[];
    adminCleanup?.();adminCleanup=null;adminHost=null;media.clear();
    sessionId=null;profile=null;block=null;startJob=null;queue=[];recent.clear();lastWarning=null;seenWarningBaseline=false;blockedState=false;
    document.querySelector('[data-dj-status]')?.remove();
  }
  async function logout(){try{if(sessionId){await flush();await request('end');}}catch{}finally{reset();}}
  function afterRender(){
    const ctx=context(),host=document.getElementById('djSecurityHost');
    if(host!==adminHost){adminCleanup?.();adminCleanup=null;adminHost=host;if(host && ctx.isAdmin)adminCleanup=mountAdmin({host,db,request,notify,initialUid:ctx.securityUid});}
    if(!ctx.user || ctx.isAdmin)return;
    if(profile){
      const value=`Dream Japan · ${profile.studentCode || 'Student'} · ${(sessionId || '').slice(0,8)}`;
      document.querySelectorAll('#app .q-card,.image-viewer .zoom-scroll').forEach(target=>watermark(target,value,policy.copyDetection));
    }
    const status=document.querySelector('[data-dj-status]');
    if(isBlocked() && !status){const message=document.createElement('div');message.dataset.djStatus='';message.className='dj-security-status';message.setAttribute('role','status');message.textContent=`Exam access blocked${block.kind==='temporary'?' until '+new Date(timestamp(block.until)).toLocaleString():''}. Contact the administrator.`;document.body.append(message);}
    else if(!isBlocked())status?.remove();
    media.bind();
  }
  installProtection({context,settings:()=>policy,report});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden && sessionId)void heartbeat().catch(error=>{if(error.status===403){sessionId=null;void ensureSession().catch(()=>{});}});});
  // Delegation survives the existing SPA's replaced student list rows.
  document.addEventListener('click',event=>{const button=event.target.closest?.('[data-dj-profile]');if(button && context().isAdmin)openProfile(button.dataset.djProfile);});
  return {login:ensureSession,reset,logout,assertAllowed,afterRender,isBlocked,request,
    getRows:async idx=>{await assertAllowed();return (await request('getSet',{setIdx:idx})).rows;},
    mediaURL:media.url,mediaAttributes:media.attributes,bindMedia:media.bind};
}
