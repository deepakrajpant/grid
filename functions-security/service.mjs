import {createHash, randomUUID} from 'node:crypto';
import {DEFAULTS, CLIENT_EVENTS, SERVER_EVENTS, blocked, millis, riskUpdate, validateSettings, normalizeRows, sourceURL, permittedSet, validateAsset} from './policy.mjs';
export class SecurityError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const deny = message => { throw new SecurityError(403, message); };
const bad = message => { throw new SecurityError(400, message); };
const hash = value => createHash('sha256').update(value).digest('hex');
const text = (value, length = 200) => String(value ?? '').slice(0, length);
export function createService({db, Timestamp, now = Date.now}) {
  // Request-local server symbols survive our actor spreads, never client input.
  const ACCOUNT=Symbol('account'),CATALOG=Symbol('catalog');
  const ref = (collection, id) => db.collection(collection).doc(id);
  const stamp = value => Timestamp.fromMillis(value);
  const get = async (collection, id) => (await ref(collection, id).get()).data();
  const admin = actor => actor.email === 'deepakrajpant978@gmail.com' && actor.emailVerified === true;
  const requireAdmin = actor => { if (!admin(actor)) deny('Administrator required'); };
  async function settings() { return {...DEFAULTS, ...await get('security_settings', 'current')}; }
  async function ensureProfile(actor) {
    const profileRef = ref('security_profiles', actor.uid);
    return db.runTransaction(async tx => {
      const snap = await tx.get(profileRef);
      if (snap.exists && snap.data().studentCode) return snap.data();
      const code = `DJ-${hash(actor.uid).slice(0, 20).toUpperCase()}`;
      const reservation = ref('security_student_codes', code);
      const reserved = await tx.get(reservation);
      if (reserved.exists && reserved.data().uid !== actor.uid) throw Error('Student code collision; contact administrator');
      const profile = {warnings:0, suspiciousTotal:0, riskScore:0, riskLabel:'Low', behaviorRisk:0, verifiedRisk:0, riskUpdatedAt:now(), createdAt:stamp(now()),...snap.data(),uid:actor.uid, email:text(actor.email), studentCode:code, codeSource:'generated'};
      tx.set(reservation, {uid:actor.uid}); tx.set(profileRef, profile); return profile;
    });
  }
  async function account(actor, allowBlocked = false) {
    actor[ACCOUNT] ||= Promise.all([get('users', actor.uid), get('student_blocks', actor.uid)]);
    const [user, block] = await actor[ACCOUNT];
    if (!user) deny('Student profile is not ready; reload after registration');
    if (!admin(actor) && !allowBlocked && (user.status !== 'active' || blocked(block, now()))) deny('This account is blocked or unavailable');
    return user;
  }
  async function currentCatalog(actor) {actor[CATALOG] ||= get('appConfig','mockTests').then(value=>value || {});return actor[CATALOG];}
  function envelope(actor, session, type, source, info = {}) {
    return {uid:actor.uid, email:text(actor.email), type, sessionId:session || null, source,
      reliability:source === 'client' ? 'browser signal (unverified)' : 'server observed',
      timestamp:stamp(now()), ip:actor.ip || null, ipSource:actor.ip ? 'transport peer' : 'unavailable',
      browser:text(actor.browser, 300), device:text(actor.device, 150), ...info};
  }
  async function record(actor, session, type, source = 'server', info = {}, eventId = randomUUID()) {
    if (source === 'client' && !Object.hasOwn(CLIENT_EVENTS, type)) bad('Unknown browser event');
    if (source === 'server' && !Object.hasOwn(SERVER_EVENTS, type) && type !== 'verified_violation') bad('Unknown server event');
    const policy = await settings();
    if (source === 'client' && CLIENT_EVENTS[type][0] && !policy[CLIENT_EVENTS[type][0]]) return;
    if (type === 'image_access' && !policy.imageMonitoring || type === 'audio_access' && !policy.audioMonitoring) return;
    const eventRef = ref('security_logs', hash(`${actor.uid}|${session}|${source}|${eventId}`));
    const profileRef = ref('security_profiles', actor.uid), blockRef = ref('student_blocks', actor.uid);
    const warningRef = db.collection('student_warnings').doc();
    const alertRef = db.collection('security_alerts').doc();
    await db.runTransaction(async tx => {
      const delta = source === 'client' ? CLIENT_EVENTS[type][1] : type === 'verified_violation' ? 100 : SERVER_EVENTS[type];
      const risky = delta > 0;
      const [existing, profileSnap, blockSnap] = await Promise.all([tx.get(eventRef), tx.get(profileRef), risky?tx.get(blockRef):Promise.resolve(null)]);
      if (existing.exists) return;
      const profile = profileSnap.data() || {}, oldBlock = blockSnap?.data();
      const risk = riskUpdate(profile, delta, source, policy, now());
      let warnings = profile.warnings || 0, lastWarningAt = profile.lastWarningAt || 0, action = 'recorded';
      const override = millis(profile.overrideUntil) > now();
      if (risky && policy.automaticWarnings && risk.riskScore >= policy.warningThreshold && now() - millis(lastWarningAt) >= policy.warningCooldownSeconds * 1000) {
        warnings++; lastWarningAt = stamp(now()); action = 'warning';
        tx.set(warningRef, {uid:actor.uid, message:'Unusual exam activity was recorded. Please follow the exam rules. Contact the admin if this is unexpected.', timestamp:stamp(now()), actor:'automatic', eventId:eventRef.id});
      }
      // A browser claim can never invoke serious enforcement. Manual override wins.
      if (!override && source === 'server' && risky && !blocked(oldBlock, now())) {
        const permanent = type === 'verified_violation' && policy.automaticPermanentBlocking && risk.verifiedRisk >= policy.permanentThreshold;
        const temporary = policy.automaticTemporaryBlocking && risk.verifiedRisk >= policy.temporaryThreshold;
        if (permanent || temporary) {
          action = permanent ? 'permanent_block' : 'temporary_block';
          tx.set(blockRef, {uid:actor.uid, active:true, kind:permanent ? 'permanent' : 'temporary', until:permanent ? null : stamp(now() + policy.temporaryMinutes * 60000), reason:type, actor:'automatic', timestamp:stamp(now())});
          tx.set(ref('admin_audit_logs', eventRef.id), {uid:actor.uid, actor:'automatic', action, reason:type, timestamp:stamp(now()), policyRevision:policy.revision});
        }
      }
      const suspiciousTotal = (profile.suspiciousTotal || 0) + (risky ? 1 : 0);
      if(risky)tx.set(profileRef, {...risk, warnings, lastWarningAt, suspiciousTotal, lastActivity:stamp(now())}, {merge:true});
      tx.set(eventRef, envelope(actor, session, type, source, {studentCode:profile.studentCode || null, riskScore:risk.riskScore, riskDelta:policy.riskMonitoring ? delta : 0, actionTaken:action, policyRevision:policy.revision, ...info}));
      // Bounded alerts: escalation and verified categories, not one per ordinary click.
      if (action.includes('block') || type === 'verified_violation' || type === 'concurrent_sessions' || (source === 'server' && risky && profile.riskScore < policy.highRisk && risk.riskScore >= policy.highRisk)) {
        tx.set(alertRef, {uid:actor.uid, type, severity:risk.riskLabel, status:'open', timestamp:stamp(now()), eventId:eventRef.id});
      }
    });
  }
  async function rate(actor, group, maximum) {
    const minute = Math.floor(now() / 60000), key = hash(`${actor.uid}|${group}|${minute}`);
    const result = await db.runTransaction(async tx => {
      const r = ref('security_rate_limits', key), snap = await tx.get(r), count = (snap.data()?.count || 0) + 1;
      // Saturate to avoid write amplification after a limit has already been hit.
      if (count <= maximum + 1) tx.set(r, {count, expiresAt:stamp(now() + 3600000)});
      return count;
    });
    if (result > maximum) {
      if ((await settings()).rapidRequestDetection) await record(actor, null, 'rapid_requests', 'server', {}, `${group}:${minute}`);
      throw new SecurityError(429, 'Too many requests. Wait a minute and retry.');
    }
  }
  async function session(actor, id, allowBlocked = false) {
    if (!/^[a-zA-Z0-9-]{20,80}$/.test(id || '')) deny('Valid security session required');
    const data = await get('student_sessions', id);
    if (!data || data.uid !== actor.uid || data.endedAt || millis(data.expiresAt) <= now()) deny('Security session expired; reload and retry');
    await account(actor, allowBlocked);
    return data;
  }
  async function startSession(actor, data) {
    await account(actor, true);
    await ensureProfile(actor);
    await rate(actor, 'start', 8);
    const sessionId = randomUUID(), timestamp = stamp(now());
    const browser = text(data.browser, 300), device = text(data.device, 150);
    await ref('student_sessions', sessionId).set({uid:actor.uid, email:text(actor.email), isAdmin:admin(actor), startedAt:timestamp, lastSeen:timestamp, expiresAt:stamp(now()+300000), endedAt:null, browser, device, ip:actor.ip || null});
    const active = await db.collection('student_sessions').where('uid','==',actor.uid).where('expiresAt','>',timestamp).limit(12).get();
    const activeDevices = new Set(active.docs.filter(s => !s.data().endedAt).map(s => s.data().device));
    const policy = await settings();
    if (activeDevices.size > policy.maxSessions) await record({...actor,browser,device}, sessionId, 'concurrent_sessions');
    await record({...actor,browser,device}, sessionId, 'session_started');
    return {sessionId, profile:await get('security_profiles', actor.uid), settings:policy, block:await get('student_blocks', actor.uid)};
  }
  async function rowsFor(actor, idx) {
    const user = await account(actor), catalog = await currentCatalog(actor);
    if (!permittedSet(idx, catalog, user, now()) && !admin(actor)) deny('This set is not published or your membership does not permit it');
    const legacy = idx <= 6 && catalog.legacySplit !== true;
    const bank = await get(idx <= 6 ? 'jftoctnovset' : 'jftdecjanset', legacy ? 'QORwII8D7qLZ7wuCDW36' : `set_${idx}`);
    if (!bank) throw new SecurityError(404, 'Question set was not found');
    const version=catalog.sets?.[`set_${idx}`]?.version;
    if (!legacy && (!Number.isInteger(version) || version<1 || bank.version !== version)) throw new SecurityError(409, 'This set changed; reload it');
    // Stable legacy IDs are assigned before filtering, matching the existing frontend.
    return {rows:normalizeRows(bank).filter(r => r.set === idx), catalog};
  }
  const assetId = (value, kind) => hash(`${kind}|${sourceURL(value, kind)}`);
  async function getSet(actor, data) {
    const currentSession=await session(actor, data.sessionId);
    actor={...actor,browser:currentSession.browser,device:currentSession.device};
    const idx = Number(data.setIdx);
    try {
      const {rows, catalog} = await rowsFor(actor, idx);
      const wanted = new Map();
      for (const row of rows) for (const kind of ['image','audio']) {
        const value = sourceURL(row[kind], kind);
        if (value && !/^(scene:|tts:|data:)/.test(value)) wanted.set(assetId(value, kind), {value,kind});
      }
      const ids = [...wanted.keys()];
      const assets = ids.length ? await db.getAll(...ids.map(id => ref('security_media',id))) : [];
      const available = new Map(assets.filter(s=>s.exists).map(s=>[s.id,s.data()]));
      for (const row of rows) for (const kind of ['image','audio']) {
        const value = sourceURL(row[kind], kind);
        if (!value || /^(scene:|tts:|data:)/.test(value)) continue;
        const id = assetId(value, kind), asset = available.get(id);
        if (!asset || asset.enabled !== true || !asset.sets.includes(idx)) throw new SecurityError(409, 'Private exam media is not registered. Contact the administrator.');
        validateAsset(asset);
        row[kind] = `https://dj-protected.invalid/${id}`;
      }
      await record(actor, data.sessionId, 'set_access', 'server', {setIdx:idx});
      const fields=['id','set','section','question','passage','image','audio','answer','A','B','C','D','marks','explanation'];
      return {rows:rows.map(row=>Object.fromEntries(fields.filter(key=>row[key]!==undefined).map(key=>[key,row[key]]))), version:catalog.sets?.[`set_${idx}`]?.version || 0};
    } catch (error) {
      if (error.status === 403) await record(actor, data.sessionId, 'set_denied', 'server', {setIdx:Number.isInteger(idx) ? idx : null});
      throw error;
    }
  }
  async function media(actor, data) {
    const sessionData = await session(actor, data.sessionId);
    actor={...actor,browser:sessionData.browser,device:sessionData.device};
    const id = text(data.assetId, 64);
    try {
      if (!/^[a-f0-9]{64}$/.test(id)) deny('Unknown asset');
      const asset = await get('security_media', id);
      if (!asset || asset.enabled !== true) deny('Media unavailable');
      const kind = validateAsset(asset);
      const user = await account(actor), catalog = await currentCatalog(actor);
      const candidates = asset.sets.filter(idx => permittedSet(idx, catalog, user, now()) || admin(actor));
      let authorized = false;
      // A manifest entry alone cannot authorize an asset removed from the current bank.
      for (const idx of candidates) {
        const {rows} = await rowsFor(actor,idx);
        if (rows.some(row => assetId(row[kind],kind) === id)) { authorized = true; break; }
      }
      if (!authorized) deny('This media does not belong to an authorized current set');
      const profile = await get('security_profiles', actor.uid);
      await record({...actor,browser:sessionData.browser,device:sessionData.device}, data.sessionId, `${kind}_access`, 'server', {assetId:id});
      return {privateMedia:{path:asset.path,mime:asset.mime,kind,watermark:`Dream Japan | ${profile.studentCode} | ${data.sessionId.slice(0,8)}`}};
    } catch (error) {
      if (error.status === 403) await record(actor, data.sessionId, 'media_denied', 'server', {assetId:id});
      throw error;
    }
  }
  async function adminAction(actor, data) {
    requireAdmin(actor);
    const uid = text(data.uid,128), reason = text(data.reason,500).trim();
    if (!uid || uid.includes('/') || !reason || !/^[a-zA-Z0-9-]{16,80}$/.test(data.requestId || '')) bad('Student, reason and request ID are required');
    const user = await get('users',uid);
    if (!user || user.email === 'deepakrajpant978@gmail.com') bad('Select a student account');
    const actions = ['warn','temporary','permanent','unblock','resetWarnings','verifyViolation'];
    if (!actions.includes(data.action)) bad('Unknown administrator action');
    if (data.action === 'permanent' && data.confirmation !== 'PERMANENT BLOCK') bad('Permanent block confirmation required');
    if (data.action === 'verifyViolation' && data.confirmation !== 'VERIFIED VIOLATION') bad('Verified violation confirmation required');
    const minutes = Number(data.minutes);
    if (data.action === 'temporary' && (!Number.isInteger(minutes) || minutes < 1 || minutes > 43200)) bad('Duration must be 1–43200 minutes');
    const auditRef = ref('admin_audit_logs',hash(`${actor.uid}|${data.requestId}`)), profileRef = ref('security_profiles',uid);
    const warningRef = db.collection('student_warnings').doc();
    const applied = await db.runTransaction(async tx => {
      const [old, profile] = await Promise.all([tx.get(auditRef),tx.get(profileRef)]);
      if (old.exists) return false;
      const timestamp = stamp(now());
      if (data.action === 'warn') {
        tx.set(warningRef,{uid,message:reason,actor:actor.uid,timestamp});
        tx.set(profileRef,{warnings:(profile.data()?.warnings || 0)+1,lastWarningAt:timestamp},{merge:true});
      }
      if (['temporary','permanent'].includes(data.action)) tx.set(ref('student_blocks',uid),{uid,active:true,kind:data.action === 'permanent' ? 'permanent':'temporary',until:data.action === 'permanent' ? null:stamp(now()+minutes*60000),actor:actor.uid,reason,timestamp});
      if (data.action === 'unblock') {
        tx.set(ref('student_blocks',uid),{uid,active:false,kind:null,until:null,actor:actor.uid,reason,timestamp});
        tx.set(profileRef,{overrideUntil:stamp(now()+86400000)},{merge:true});
      }
      if (data.action === 'resetWarnings') tx.set(profileRef,{warnings:0},{merge:true});
      tx.set(auditRef,{uid,actor:actor.uid,actorEmail:actor.email,action:data.action,reason,minutes:data.action === 'temporary' ? minutes:null,timestamp,requestId:data.requestId});
      return true;
    });
    if (data.action === 'verifyViolation') {
      // Idempotent even when an earlier request committed its audit but lost the response.
      await ensureProfile({uid,email:user.email});
      await record({uid,email:user.email},null,'verified_violation','server',{reviewedBy:actor.uid,reason},`verified:${auditRef.id}`);
    }
    return {ok:true, applied};
  }
  async function handle(actor, action, data = {}) {
    if (!actor?.uid) throw new SecurityError(401,'Sign in first');
    if (!data || typeof data !== 'object' || Array.isArray(data)) bad('Request object required');
    // Fixed hard limits are always enforced even when optional monitoring is off.
    const policy = await settings();
    await rate(actor,'all',admin(actor) ? 300:policy.rapidRequestsPerMinute);
    if (action === 'start') return startSession(actor,data);
    if (action === 'adminAction') return adminAction(actor,data);
    if (action === 'settings') {
      requireAdmin(actor);
      if (data.values) {
        const next = validateSettings(data.values);
        if (next.automaticPermanentBlocking && data.confirmation !== 'ENABLE AUTOMATIC PERMANENT BLOCKING') bad('Explicit automatic permanent blocking confirmation required');
        await db.runTransaction(async tx => {
          const r = ref('security_settings','current'), old = await tx.get(r);
          const value = {...next,revision:(old.data()?.revision || 0)+1,updatedAt:stamp(now()),updatedBy:actor.uid};
          tx.set(r,value);
          tx.set(db.collection('admin_audit_logs').doc(),{uid:null,actor:actor.uid,action:'settings',before:old.data() || DEFAULTS,after:value,timestamp:stamp(now())});
        });
      }
      return {settings:await settings()};
    }
    if (action === 'resolveAlert') {
      requireAdmin(actor);
      if (!/^[a-zA-Z0-9]{1,100}$/.test(data.id || '')) bad('Invalid alert');
      const r = ref('security_alerts',data.id), reason = text(data.reason,500).trim();
      if (!reason) bad('Resolution reason required');
      await db.runTransaction(async tx => {
        const old = await tx.get(r); if (!old.exists) bad('Alert missing');
        tx.update(r,{status:'resolved',resolvedAt:stamp(now()),resolvedBy:actor.uid,resolution:reason});
        tx.set(db.collection('admin_audit_logs').doc(),{uid:old.data().uid,actor:actor.uid,action:'resolveAlert',reason,alertId:data.id,timestamp:stamp(now())});
      }); return {ok:true};
    }
    if (action === 'getSet') return getSet(actor,data);
    if (action === 'media') return media(actor,data);
    const current = await session(actor,data.sessionId,true);
    actor = {...actor,browser:current.browser,device:current.device};
    if (action === 'heartbeat') {
      await ref('student_sessions',data.sessionId).update({lastSeen:stamp(now()),expiresAt:stamp(now()+300000)});
      return {block:await get('student_blocks',actor.uid),profile:await get('security_profiles',actor.uid),settings:policy};
    }
    if (action === 'end') {
      await ref('student_sessions',data.sessionId).update({endedAt:stamp(now()),expiresAt:stamp(now()),endReason:'logout'});
      await record(actor,data.sessionId,'session_ended'); return {ok:true};
    }
    if (action === 'events') {
      if (!Array.isArray(data.events) || data.events.length > 20) bad('Maximum 20 events');
      await rate(actor,'events',12);
      for (const event of data.events) {
        if (!event || !Object.hasOwn(CLIENT_EVENTS,event.type) || !/^[a-zA-Z0-9-]{16,80}$/.test(event.id || '')) bad('Invalid browser signal');
      }
      for (const event of data.events) await record(actor,data.sessionId,event.type,'client',{key:text(event.key,30),occurredAt:Number.isFinite(event.time) ? event.time:null},event.id);
      return {ok:true};
    }
    bad('Unknown security action');
  }
  return {handle:async (actor,action,data)=>{
    // New actor per invocation prevents cross-request account/cache reuse.
    actor=actor?{uid:actor.uid,email:actor.email,emailVerified:actor.emailVerified,ip:actor.ip}:actor;
    try{return await handle(actor,action,data);}catch(error){
      // Covers block/session/role denials outside the selected-set/media handlers.
      if(error.status===403 && actor?.uid){
        let sessionInfo;
        if(/^[a-zA-Z0-9-]{20,80}$/.test(data?.sessionId || ''))sessionInfo=await get('student_sessions',data.sessionId).catch(()=>null);
        const attributed=sessionInfo?.uid===actor.uid?{...actor,browser:sessionInfo.browser,device:sessionInfo.device}:actor;
        await record(attributed,null,'access_denied','server',{deniedAction:text(action,40)}).catch(()=>{});
      }
      throw error;
    }
  },assetId};
}
