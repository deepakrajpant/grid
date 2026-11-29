import {collection,doc,query,where,orderBy,limit,startAfter,getDocs,getDoc,onSnapshot,getCountFromServer,getAggregateFromServer,sum} from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
const escape=value=>String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const time=value=>value?.toDate ? value.toDate().toLocaleString():value?new Date((value._seconds || value.seconds || 0)*1000).toLocaleString():'—';
const toggles={automaticWarnings:'Automatic warnings',automaticTemporaryBlocking:'Automatic temporary blocking',automaticPermanentBlocking:'Automatic permanent blocking',copyDetection:'Copy, cut, paste and selection detection',rightClickMonitoring:'Right-click monitoring',keyboardMonitoring:'Restricted keyboard monitoring',imageMonitoring:'Image access monitoring',audioMonitoring:'Audio access monitoring',rapidRequestDetection:'Rapid request monitoring',riskMonitoring:'Risk score monitoring'};
const numbers={warningThreshold:'Warning risk threshold',warningCooldownSeconds:'Warning cooldown (seconds)',temporaryThreshold:'Temporary block verified risk threshold',permanentThreshold:'Permanent block verified risk threshold',temporaryMinutes:'Automatic block duration (minutes)',behaviorCap:'Browser risk cap (maximum 30)',rapidRequestsPerMinute:'Request limit per minute',maxSessions:'Concurrent device alert threshold',mediumRisk:'Medium risk starts at',highRisk:'High risk starts at',criticalRisk:'Critical risk starts at'};
export function mountAdmin({host,db,request,notify,initialUid}) {
  let stopped=false,unsubscribers=[],cursor=null,filterToken=0,settingsValue={},profileCleanup=[],profileUid=initialUid || '';
  const abort=new AbortController(),find=name=>host.querySelector(`[data-dj="${name}"]`);
  host.className='dj-security-panel';
  host.innerHTML=`<div class="flex-between"><h3>Advanced Security Monitoring</h3><button class="btn btn-ghost" data-dj="refresh">Refresh totals</button></div>
    <p class="muted small">Browser signals are unverified. Device labels are approximate. Active means a heartbeat within five minutes; abrupt exits expire automatically.</p>
    <p data-dj="error" role="status"></p><div class="dj-security-metrics" data-dj="totals">Loading totals…</div>
    <details open><summary>Live active students and sessions</summary><div data-dj="sessions"></div></details>
    <details><summary>Recent block records</summary><div data-dj="blocks"></div></details>
    <details open><summary>Security alerts</summary><div data-dj="alerts"></div></details>
    <section><h3>Individual student security profile</h3><form data-dj="profileForm" class="dj-security-controls"><label>Student UID<input class="input" data-dj="uid" required maxlength="128"></label><button class="btn btn-primary">Open profile</button></form><div data-dj="profile"></div></section>
    <section><h3>Activity and audit history</h3><div class="dj-security-controls"><label>Collection<select class="input" data-dj="collection"><option value="security_logs">Activity logs</option><option value="student_warnings">Warning history</option><option value="admin_audit_logs">Admin action history</option><option value="student_sessions">Login / logout / session history</option></select></label><label>Student UID (optional)<input class="input" data-dj="filterUid" maxlength="128"></label><label>Activity type<select class="input" data-dj="type"><option value="">All activity types</option>${['copy','cut','paste','selection','shortcut','context_menu','image_drag','image_access','audio_access','media_denied','set_access','set_denied','tab_hidden','tab_visible','rapid_requests','concurrent_sessions','verified_violation','session_started','session_ended'].map(type=>`<option>${type}</option>`).join('')}</select></label><button class="btn btn-ghost" data-dj="load">Load history</button></div><div data-dj="history"></div><button class="btn btn-ghost" data-dj="more" hidden>Load next 25</button></section>
    <details><summary>Security settings</summary><form data-dj="settings"><p>Loading settings…</p></form></details>`;
  const showError=error=>{if(!stopped)find('error').textContent=error.message;};
  const listen=(q,apply)=>onSnapshot(q,snap=>{if(!stopped)apply(snap);},showError);
  function row(data,id){return `<article class="dj-security-record"><strong>${escape(data.type || data.action || data.kind || 'Record')}</strong> <span>${escape(time(data.timestamp || data.startedAt))}</span><p>${escape(data.studentCode || '')} ${escape(data.uid || '')} ${escape(data.email || '')}</p>${data.riskScore!=null?`<p>Risk ${escape(data.riskScore)} · ${escape(data.reliability || '')} · ${escape(data.actionTaken || '')}</p>`:''}<p>${escape(data.message || data.reason || data.resolution || '')}</p>${data.browser || data.device || data.ip ? `<details><summary>Device / browser / network</summary><p>${escape(data.device)}<br>${escape(data.browser)}<br>IP: ${escape(data.ip || 'Unavailable')} (${escape(data.ipSource || 'Transport peer; may be a proxy')})</p></details>`:''}${data.expiresAt ? `<p>Last seen ${escape(time(data.lastSeen))} · ${data.endedAt?'Logged out '+escape(time(data.endedAt)):new Date(data.expiresAt.toMillis()).getTime()>Date.now()?'Active':'Expired (logout not confirmed)'}</p>`:''}${data.uid?`<button class="btn btn-ghost btn-sm" data-open-uid="${escape(data.uid)}">Open security profile</button>`:''}${data.status==='open' ? `<button class="btn btn-ghost btn-sm" data-resolve="${escape(id)}">Resolve alert</button>`:''}</article>`;}
  function drawRecords(target,snapshot){target.innerHTML=snapshot.empty?'<p class="muted">No records.</p>':snapshot.docs.map(d=>row(d.data(),d.id)).join('');}
  async function totals(){
    try{
      const now=new Date(),[profiles,warnings,active]=await Promise.all([
        getAggregateFromServer(collection(db,'security_profiles'),{suspicious:sum('suspiciousTotal')}),
        getCountFromServer(collection(db,'student_warnings')),
        getCountFromServer(query(collection(db,'student_sessions'),where('isAdmin','==',false),where('endedAt','==',null),where('expiresAt','>',now)))
      ]);
      if(!stopped)find('totals').innerHTML=[['Total suspicious activities',profiles.data().suspicious || 0],['Warning history records',warnings.data().count],['Active sessions',active.data().count]].map(([title,n])=>`<div><strong>${n}</strong><span>${title}</span></div>`).join('');
    }catch(error){showError(error);}
  }
  let sessionUnsubscribe;
  function activeSessions(){
    sessionUnsubscribe?.();
    sessionUnsubscribe=listen(query(collection(db,'student_sessions'),where('isAdmin','==',false),where('endedAt','==',null),where('expiresAt','>',new Date()),orderBy('expiresAt','desc'),limit(50)),snap=>{
      const unique=new Set(snap.docs.map(d=>d.data().uid));find('sessions').innerHTML=`<p>${unique.size} distinct students in the latest ${snap.size} active sessions (maximum 50 shown).</p>`;
      const records=document.createElement('div');drawRecords(records,snap);find('sessions').append(records);
    });
  }
  activeSessions();
  const timer=setInterval(()=>{if(!document.hidden){activeSessions();void totals();}},60000);
  unsubscribers.push(listen(query(collection(db,'student_blocks'),orderBy('timestamp','desc'),limit(50)),snap=>{
    find('blocks').innerHTML=snap.empty?'<p>No security block records.</p>':snap.docs.map(d=>{const data=d.data(),active=data.active && (data.kind==='permanent' || data.until?.toMillis()>Date.now());return `<p><button class="btn btn-ghost btn-sm" data-open-uid="${escape(d.id)}">${escape(d.id)}</button> ${active?'Blocked':'Unblocked / expired'} · ${escape(data.kind)} · ${escape(time(data.until))}</p>`;}).join('');
  }));
  unsubscribers.push(listen(query(collection(db,'security_alerts'),where('status','==','open'),orderBy('timestamp','desc'),limit(25)),snap=>drawRecords(find('alerts'),snap)));
  async function history(append=false){
    const token=++filterToken,collectionName=find('collection').value,uid=find('filterUid').value.trim(),type=find('type').value;
    if(!append){cursor=null;find('history').textContent='Loading…';}
    const constraints=[];
    if(uid)constraints.push(where('uid','==',uid));
    if(type && collectionName==='security_logs')constraints.push(where('type','==',type));
    constraints.push(orderBy(collectionName==='student_sessions'?'startedAt':'timestamp','desc'));
    if(append && cursor)constraints.push(startAfter(cursor));constraints.push(limit(25));
    try{
      const snap=await getDocs(query(collection(db,collectionName),...constraints));
      if(stopped || token!==filterToken)return;
      if(append)find('history').insertAdjacentHTML('beforeend',snap.docs.map(d=>row(d.data(),d.id)).join(''));
      else drawRecords(find('history'),snap);
      cursor=snap.docs.at(-1);find('more').hidden=snap.size<25;
    }catch(error){showError(error);if(!append)find('history').textContent='Could not load history.';}
  }
  async function open(uid){
    if(!uid || uid.includes('/'))return;
    profileUid=uid;find('uid').value=uid;for(const unsub of profileCleanup)unsub();profileCleanup=[];
    const [userSnap,profileSnap,blockSnap]=await Promise.all([getDoc(doc(db,'users',uid)),getDoc(doc(db,'security_profiles',uid)),getDoc(doc(db,'student_blocks',uid))]);
    if(stopped || uid!==profileUid)return;
    if(!userSnap.exists()){find('profile').textContent='Student not found.';return;}
    const user=userSnap.data();
    const draw=(p={},b={})=>{
      if(stopped || uid!==profileUid)return;
      find('profile').innerHTML=`<article class="dj-security-record"><h4>${escape(user.name || user.email)} · ${escape(p.studentCode || 'No security session yet')}</h4><p>${escape(user.email)} · UID ${escape(uid)}</p><p>Risk: <strong>${escape(p.riskLabel || 'Low')} (${escape(p.riskScore || 0)})</strong> · Warnings: ${escape(p.warnings || 0)} · Suspicious activities: ${escape(p.suspiciousTotal || 0)}</p><p>Legacy account: ${escape(user.status)} · Security block: ${b.active && (b.kind==='permanent' || b.until?.toMillis()>Date.now())?escape(b.kind)+(b.until?' until '+escape(time(b.until)):''):'None'}</p><p class="muted small">Unblock releases security blocks. A legacy block is managed with the existing Students controls. Manual unblock suppresses automatic blocks for 24 hours.</p><label>Reason / warning message<textarea class="input" data-dj="reason" maxlength="500" rows="2"></textarea></label><div class="dj-security-controls"><label>Temporary duration<select class="input" data-dj="duration"><option value="30">30 minutes</option><option value="60">1 hour</option><option value="1440">24 hours</option><option value="custom">Custom minutes</option></select></label><label>Custom minutes<input type="number" class="input" min="1" max="43200" data-dj="custom" value="120"></label></div><div class="dj-security-actions">${[['warn','Send warning'],['temporary','Temporary block'],['permanent','Permanent block'],['unblock','Unblock student'],['resetWarnings','Reset warning count'],['verifyViolation','Confirm verified severe violation']].map(([action,title])=>`<button class="btn btn-ghost" data-security-action="${action}">${title}</button>`).join('')}<button class="btn btn-primary" data-dj="fullHistory">View full activity history</button></div></article>`;
    };
    let p=profileSnap.data(),b=blockSnap.data();draw(p,b);
    // Updating only the summary avoids replacing an administrator's typed reason.
    let latestP=JSON.stringify(p),latestB=JSON.stringify(b);
    profileCleanup.push(listen(doc(db,'security_profiles',uid),snap=>{const next=JSON.stringify(snap.data());if(next!==latestP){latestP=next;p=snap.data();if(!find('reason')?.value)draw(p,b);}}));
    profileCleanup.push(listen(doc(db,'student_blocks',uid),snap=>{const next=JSON.stringify(snap.data());if(next!==latestB){latestB=next;b=snap.data();if(!find('reason')?.value)draw(p,b);}}));
    find('filterUid').value=uid;find('type').value='';find('collection').value='security_logs';await history();
  }
  async function loadSettings(){
    const result=await request('settings');if(stopped)return;settingsValue=result.settings;
    find('settings').innerHTML=`<p class="muted small">Permanent automation is OFF by default. Only administrator-confirmed severe violations qualify; browser events never qualify. Request safety limits remain active when monitoring is off.</p><div class="dj-security-settings">${Object.entries(toggles).map(([key,title])=>`<label><input type="checkbox" name="${key}" ${settingsValue[key]?'checked':''}> ${title}</label>`).join('')}${Object.entries(numbers).map(([key,title])=>`<label>${title}<input class="input" type="number" min="1" name="${key}" value="${settingsValue[key]}"></label>`).join('')}</div><button class="btn btn-primary">Save security settings</button>`;
  }
  host.addEventListener('submit',event=>{
    event.preventDefault();
    if(event.target===find('profileForm')){void open(find('uid').value.trim()).catch(showError);return;}
    if(event.target===find('settings')){
      const values={};for(const key of Object.keys(toggles))values[key]=event.target.elements[key].checked;
      for(const key of Object.keys(numbers))values[key]=Number(event.target.elements[key].value);
      let confirmation='';if(values.automaticPermanentBlocking){if(!confirm('Enable automatic permanent blocking for administrator-confirmed severe violations?'))return;confirmation='ENABLE AUTOMATIC PERMANENT BLOCKING';}
      const button=event.target.querySelector('button');button.disabled=true;
      void request('settings',{values,confirmation}).then(()=>notify('Security settings saved','ok')).catch(showError).finally(()=>button.disabled=false);
    }
  },{signal:abort.signal});
  host.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.dataset.openUid){void open(button.dataset.openUid).catch(showError);return;}
    if(button.dataset.resolve){const reason=prompt('Resolution reason');if(reason)void request('resolveAlert',{id:button.dataset.resolve,reason}).catch(showError);return;}
    if(button===find('refresh')){void totals();return;}
    if(button===find('load') || button===find('fullHistory')){void history();return;}
    if(button===find('more')){void history(true);return;}
    const action=button.dataset.securityAction;if(!action)return;
    const reason=find('reason').value.trim();if(!reason){notify('Enter a reason or warning message first','err');return;}
    let confirmation='';
    if(action==='permanent'){if(!confirm('Permanently block this student? This requires an administrator to unblock.'))return;confirmation='PERMANENT BLOCK';}
    if(action==='verifyViolation'){if(!confirm('Confirm that you independently verified a severe security violation? Enabled permanent automation may block this account.'))return;confirmation='VERIFIED VIOLATION';}
    const duration=find('duration').value,minutes=Number(duration==='custom'?find('custom').value:duration);
    button.disabled=true;
    void request('adminAction',{uid:profileUid,action,reason,minutes,confirmation,requestId:crypto.randomUUID()}).then(()=>{notify('Security action recorded','ok');return open(profileUid);}).catch(showError).finally(()=>button.disabled=false);
  },{signal:abort.signal});
  void totals();void history();void loadSettings().catch(showError);
  if(initialUid)void open(initialUid).catch(showError);
  return ()=>{stopped=true;abort.abort();clearInterval(timer);sessionUnsubscribe?.();unsubscribers.forEach(fn=>fn());profileCleanup.forEach(fn=>fn());};
}
