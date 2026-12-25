/* ============================================================
   Dream Japan — JFT Mock Test (3-file SPA)
   v6.7.33 — Furigana render-only integration (v6.7.31 live baseline)
   ============================================================ */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult,
  onAuthStateChanged, signOut, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, sendPasswordResetEmail, sendEmailVerification
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore, doc, getDoc as djSdk_getDoc, setDoc as firebase_setDoc, updateDoc as firebase_updateDoc,
  collection, query, where, getDocs as djSdk_getDocs, addDoc as firebase_addDoc, serverTimestamp, getDocFromServer as djSdk_getDocFromServer, orderBy, limit, startAfter, runTransaction as firebase_runTransaction, deleteDoc as firebase_deleteDoc, writeBatch as firebase_writeBatch, getCountFromServer as djSdk_getCountFromServer, onSnapshot as djSdk_onSnapshot, increment, getAggregateFromServer as djSdk_getAggregateFromServer, sum, getDocsFromServer as djSdk_getDocsFromServer, documentId, Timestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";





// Local-only read diagnostics; one bounded map per browser runtime, no paths or personal data.
// Counts are SDK call attempts and server snapshot notifications, NOT billed Firestore reads.
const djReadDiagnostics=new Map();
const djDiagPages=new Set(["loading","login","signup","home","tests","sets","start","exam","result","review","profile","premium","practice","bookmarks","leaderboard","past-sets","ai-tests"]);
const djDiagAdminTabs=new Set(["overview","students","requests","questions","experience","reports","settings","security"]);
function djDiagPage(){
 try{if(state.screen==="admin")return "admin/"+(djDiagAdminTabs.has(adminTab)?adminTab:"other");return djDiagPages.has(state.screen)?state.screen:"other";}catch{return "startup";}
}
function djDiagCount(kind){
 try{const page=djDiagPage(),row=djReadDiagnostics.get(page)||{document:0,query:0,aggregate:0,listeners:0,snapshots:0};row[kind]++;djReadDiagnostics.set(page,row);}catch{}
}
function getDoc(...args){djDiagCount("document");return djSdk_getDoc(...args);}
function getDocFromServer(...args){djDiagCount("document");return djSdk_getDocFromServer(...args);}
function getDocs(...args){djDiagCount("query");return djSdk_getDocs(...args);}
function getDocsFromServer(...args){djDiagCount("query");return djSdk_getDocsFromServer(...args);}
function getCountFromServer(...args){djDiagCount("aggregate");return djSdk_getCountFromServer(...args);}
function getAggregateFromServer(...args){djDiagCount("aggregate");return djSdk_getAggregateFromServer(...args);}
function onSnapshot(...args){
 djDiagCount("listeners");
 // All application subscribers use the function callback overload. Preserve SDK arguments,
 // error handling, unsubscribe semantics, and delivery even if diagnostics are unavailable.
 const nextIndex=typeof args[1]==="function"?1:typeof args[2]==="function"?2:-1;
 if(nextIndex>=0){const next=args[nextIndex];args[nextIndex]=function(snap){if(snap?.metadata?.fromCache===false&&!snap?.metadata?.hasPendingWrites)djDiagCount("snapshots");return next(snap);};}
 return djSdk_onSnapshot(...args);
}
function djMountReadDiagnostics(){
 if(!state.isAdmin||state.screen!=="admin"||adminTab!=="settings"||$("djReadDiagnostic"))return;
 const host=document.createElement("details");host.id="djReadDiagnostic";host.className="admin-feature-panel mt-2";
 host.innerHTML='<summary>Local Read Diagnostics</summary><div class="card"><p class="muted small">This tab only, since page load. No database reads to display this report. Calls are not billed reads; transaction internals, rules checks and reconnect billing may differ.</p><button type="button" class="btn btn-ghost btn-sm" id="djShowReadDiagnostics">Show / Refresh local counts</button><div id="djReadDiagnosticRows"></div></div>';
 $("adminContent")?.append(host);
 function draw(){if(!state.isAdmin||!$("djReadDiagnosticRows"))return;
  const entries=[...djReadDiagnostics].sort((a,b)=>Object.values(b[1]).reduce((x,y)=>x+y,0)-Object.values(a[1]).reduce((x,y)=>x+y,0));
  $("djReadDiagnosticRows").innerHTML='<p class="muted small">Document calls · Query calls · Count calls · Listener starts · Server snapshot callbacks</p>'+entries.map(([page,r])=>'<p class="small"><strong>'+esc(page)+'</strong>: '+[r.document,r.query,r.aggregate,r.listeners,r.snapshots].join(" · ")+'</p>').join("");
 }
 $("djShowReadDiagnostics").onclick=draw;
 host.addEventListener("toggle",()=>{if(host.open)draw();});
}

// GitHub Pages repositories share an origin. Keep staging state/auth separate.
const DJ_EXISTING_PRODUCTION=(location.origin==='https://deepakrajpant.github.io'&&/^\/Info(?:\/|$)/.test(location.pathname))||location.origin==='https://drpant.com.np';
const DJ_DIRECTORY=location.pathname.endsWith('/')?location.pathname:location.pathname.slice(0,location.pathname.lastIndexOf('/')+1);
const DJ_STORAGE_SCOPE=DJ_EXISTING_PRODUCTION?'':'dj_scope_'+encodeURIComponent(DJ_DIRECTORY)+':';
const DJ_AUTH_APP=DJ_EXISTING_PRODUCTION?'[DEFAULT]':'dj-staging-'+Array.from(DJ_DIRECTORY).reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261).toString(16);
const djLocalStorage={getItem:k=>window.localStorage.getItem(k==='dj_device_v2'?k:DJ_STORAGE_SCOPE+k),setItem:(k,v)=>window.localStorage.setItem(k==='dj_device_v2'?k:DJ_STORAGE_SCOPE+k,v),removeItem:k=>window.localStorage.removeItem(k==='dj_device_v2'?k:DJ_STORAGE_SCOPE+k)};
const djSessionStorage={getItem:k=>window.sessionStorage.getItem(DJ_STORAGE_SCOPE+k),setItem:(k,v)=>window.sessionStorage.setItem(DJ_STORAGE_SCOPE+k,v),removeItem:k=>window.sessionStorage.removeItem(DJ_STORAGE_SCOPE+k)};

/* ============ CONFIG ============ */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD_JxMqTdYiW2DF8lgAlojh1quO32M0CuI",
  authDomain: "dream-japan-9cad8.firebaseapp.com",
  projectId: "dream-japan-9cad8",
  storageBucket: "dream-japan-9cad8.firebasestorage.app",
  messagingSenderId: "587561440248",
  appId: "1:587561440248:web:5a97ae4d2366e3b5583c0d",
  measurementId: "G-V3M5626QM5"
};
const ADMIN_EMAIL = "deepakrajpant978@gmail.com";
const REPO_BASE = "https://deepakrajpant.github.io/Info/";
const QUESTIONS_DOC = "jftoctnovset/QORwII8D7qLZ7wuCDW36";
const CACHE_KEY = "dj_q_cache_v5";               // v5: localStorage + 60min

const PLANS_CACHE_KEY = "dj_plans_v1";
const PLANS_TTL = 6 * 60 * 60 * 1000;
const PROFILE_CACHE_KEY = "dj_profile_v1";
const PROFILE_TTL = 24 * 60 * 60 * 1000;
const RESULTS_CACHE_KEY = "dj_results_v1";
const RESULTS_TTL = 60 * 60 * 1000;
const LAST_LOGIN_KEY = "dj_last_login_update";
const MAX_PLAYS = 2;
const EXAM_STATE_KEY = "dj_exam_state";
const RESULT_KEY = "dj_result";
const REDIRECT_AFTER_KEY = "dj_redirect_after";

const SECTIONS = [
  { key:"sv", name:"Script & Vocabulary", short:"Script & Vocabulary", marks:3, icon:"" },
  { key:"ce", name:"Conversation & Expression", short:"Conversation & Expression", marks:4, icon:"" },
  { key:"lc", name:"Listening Comprehension", short:"Listening Comprehension", marks:6, icon:"" },
  { key:"rc", name:"Reading Comprehension", short:"Reading Comprehension", marks:7, icon:"" }
];
const SET_NAMES = [
  { name:"SHIMEMASU", kana:"1" },{ name:"HARE", kana:"2" },
  { name:"GAKUSEI", kana:"3" },{ name:"ORIMASU", kana:"4" },
  { name:"KONPYUTA", kana:"5" },{ name:"MAGARIMASU", kana:"6" }
];

const GROUPS = {
  jftoctnovset: {label:"October – November", first:1, names:SET_NAMES.map(set => set.name), leaderboard:"leaderboard"},
  jftdecjanset: {label:"December – January", first:7, names:["SAIFU","OKIMAS","KUTCHUSITA","KUROI","KHUDAMONO","JITENSYA"], leaderboard:"leaderboardDecJan"}
};
const GROUP_IDS = Object.keys(GROUPS);
const [OCT, DEC] = GROUP_IDS;
const ALL_SET_IDS = Array.from({length:12}, (_, i) => i + 1);
const defaultSets = Object.fromEntries(GROUP_IDS.flatMap(group =>
  GROUPS[group].names.map((name, i) => {
    const idx = GROUPS[group].first + i;
    return [idx, {idx, group, number:i+1, name, kana:String(i+1), duration:60, totalMarks:250,
      passMarks:200, order:i+1, access:"premium", isPublished:group === OCT, version:0, questionCount:null}];
  })
));
const setKey = idx => `set_${idx}`;
const setNumber = idx => defaultSets[idx]?.number || idx;
const groupFor = idx => defaultSets[idx]?.group || OCT;
const studentGroup = () => GROUPS[state.params.group] ? state.params.group : OCT;
const groupSetIds = group => ALL_SET_IDS.filter(idx => groupFor(idx) === group);
const catalogRef = () => doc(db, "appConfig", "mockTests");
const bankRef = idx => doc(db, groupFor(idx), setKey(idx));
let catalog = {legacySplit:false, sets:{}};
const setMeta = idx => {
 const meta={...defaultSets[idx], ...catalog.sets?.[setKey(idx)]};
 if(idx===7&&String(meta.name||"").trim().toUpperCase()==="SIFU")meta.name="SAIFU";
 return meta;
};
const groupSets = group => groupSetIds(group).map(setMeta).sort((a, b) => a.order - b.order || a.number - b.number);
const groupOptions = selected => GROUP_IDS.map(group =>
  `<option value="${group}" ${group === selected ? "selected" : ""}>${GROUPS[group].label}</option>`).join("");
// Test visibility is a presentation preference; publication, access rules and saved attempts stay intact.
function djTestModes(){return [[DEC,"December – January Mock Tests"],[OCT,"October – November Mock Tests"],["past","Past Mock Tests"],["random","Random Mock Tests"],["practice","Section Practice"],["ai","AI Mock Tests"],["sample","Sample Mock Test"],["guide","JFT-Basic Guide Book"],["leaderboard","Leaderboard (Quick Access)"]];}
// Visibility applies to learning screens for every account; admin management stays independent.
function djIsTestShown(key,config=appConfig){const value=config.testVisibility?.[key];return typeof value==="boolean"?value:key!=="leaderboard";}
function djOriginalShown(idx){return djIsTestShown(groupFor(idx))&&djIsTestShown("set_"+idx);}
function djTestRouteShown(screen,params=state.params){
 if(screen==="sets")return djIsTestShown(GROUPS[params?.group]?params.group:OCT);
 if(screen==="start")return djOriginalShown(Number(params?.set||0)+1);
 if(screen==="past-sets")return djIsTestShown("past");
 if(screen==="ai-tests")return djIsTestShown("ai");
 if(screen==="practice")return !!state.practice||djIsTestShown("practice");
 if(screen==="leaderboard")return djIsTestShown("leaderboard");
 return true;
}
// Stable original form IDs must not change with the displayed, sequential numbers.
function djGoogleFormVisibilityKey(sourceNumber){return "google_form_"+sourceNumber;}
function djVisibilityRow(key,label){
 return '<label class="plan-row"><span>'+esc(label)+'</span><input type="checkbox" data-test-visibility="'+esc(key)+'" '+(djIsTestShown(key)?'checked':'')+'> Show</label>';
}
function djTestVisibilityOptions(){
 return '<details id="djVisibilityPanel" class="admin-feature-panel mb-2"><summary>Test visibility · Hide / Show</summary><div class="card"><p class="muted small">Hide tests or the Leaderboard from learning screens for students and the admin preview. No questions, rankings or results are deleted.</p>'+djTestModes().map(([key,label])=>djVisibilityRow(key,label)).join('')+'<details class="admin-feature-panel mt-2"><summary>Previous Google Forms</summary><p class="muted small">Choose which individual forms students can see. Original numbers identify the form; students see a continuous list of visible sets.</p>'+PAST_SETS.map(([sourceNumber,name])=>djVisibilityRow(djGoogleFormVisibilityKey(sourceNumber),'Original form '+sourceNumber+' · '+name)).join('')+'</details><button type="button" class="btn btn-primary mt-2" id="djSaveTestVisibility">Save visibility</button><p class="muted small">Individual official sets: open Mock Test Settings. Individual imported AI/past sets: use existing publication controls.</p></div></details>';
}
async function djSaveTestVisibility(changes){
 if(!state.isAdmin||deploymentReadOnly())throw Error("Admin access required.");
 const actor=state.user?.uid;
 const valid=new Set([...djTestModes().map(([key])=>key),...ALL_SET_IDS.map(idx=>"set_"+idx),...PAST_SETS.map(([n])=>djGoogleFormVisibilityKey(n))]);
 const entries=Object.entries(changes);
 if(entries.some(([key,value])=>!valid.has(key)||typeof value!=="boolean"))throw Error("Invalid visibility setting.");
 if(!entries.length)return;
 // Visibility is presentation metadata, not a question-bank or global cache change.
 // Use the unwrapped transaction to avoid the generic appConfig write wrapper
 // stripping contentVersions or updating unrelated cache domains.
 const saved=await firebase_runTransaction(db,async tx=>{
  if(!state.isAdmin||state.user?.uid!==actor||deploymentReadOnly())throw Error("Admin access required.");
  const ref=doc(db,"appConfig","main"),snap=await tx.get(ref),current=snap.data()||{};
  const visibility=djContentVersion("visibility",current);
  if(entries.every(([key,value])=>djIsTestShown(key,current)===value))return {testVisibility:current.testVisibility||{},visibility};
  const testVisibility={...(current.testVisibility||{}),...changes};
  tx.set(ref,{testVisibility,contentVersions:{visibility:visibility+1}},{merge:true});
  return {testVisibility,visibility:visibility+1};
 });
 if(!state.isAdmin||state.user?.uid!==actor)return;
 if(djContentVersion("visibility")<=saved.visibility){
  appConfig={...appConfig,testVisibility:saved.testVisibility,contentVersions:{...appConfig.contentVersions,visibility:saved.visibility}};
  clearFastReads("config");void publicCache("main",appConfig);
 }
}
function djBindTestVisibility(){
 const button=$("djSaveTestVisibility");if(!button)return;
 button.onclick=async()=>{
  button.disabled=true;
  try{
   const fields=[...$("djVisibilityPanel").querySelectorAll("[data-test-visibility]")];
   // Save only altered choices, preserving another admin's changes to unrelated sets.
   const next=Object.fromEntries(fields.filter(el=>el.checked!==el.defaultChecked).map(el=>[el.dataset.testVisibility,el.checked]));
   await djSaveTestVisibility(next);
   for(const el of fields){el.checked=djIsTestShown(el.dataset.testVisibility);el.defaultChecked=el.checked;}
   toast("Test visibility saved","ok");
  }catch(e){toast(e.message,"err");}finally{button.disabled=false;}
 };
}
function seriesStatus(group) {
  if(state.isAdmin&&state.screen==="home"){
   const entry=appConfig.publicContent?.questions;try{if(entry?.version===djContentVersion("questions")&&typeof entry.payload==="string"){const source=JSON.parse(entry.payload)?.catalog?.sets;if(source){const n=groupSetIds(group).filter(idx=>source[setKey(idx)]?.isPublished&&djOriginalShown(idx)).length;return `<span class="home-status home-status-${n?"live":"soon"}">${n?n+" available":"Coming Soon"}</span>`;}}}catch{}
   return '<span class="home-status home-status-library">Explore sets</span>';
  }
  const available = groupSets(group).filter(set => set.isPublished).length;
  return `<span class="home-status home-status-${available ? "live" : "soon"}">${available ? `${available} available` : "Coming Soon"}</span>`;
}
const questionCache = new Map();
const PUBLIC_CACHE_TTL = 6 * 60 * 60 * 1000;
const DJ_CONTENT_TTL=PUBLIC_CACHE_TTL;

function publicStore() {
  if (!("indexedDB" in window)) return Promise.resolve(null);
  return new Promise(resolve => {
    const request = indexedDB.open("dj_public_metadata"+DJ_STORAGE_SCOPE, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("settings");
    request.onsuccess = () => resolve(request.result);
    request.onerror = request.onblocked = () => resolve(null);
  });
}

async function publicCache(key, value, ttl=PUBLIC_CACHE_TTL, includeTime=false) {
  try {
    const store = await publicStore();
    if (!store) return null;
    return await new Promise(resolve => {
      const tx = store.transaction("settings", value === undefined ? "readonly" : "readwrite");
      const records = tx.objectStore("settings");
      const request = value === undefined ? records.get(key) : records.put({time:Date.now(), value}, key);
      const versioned=typeof key==="string"&&/^v7:([^:]+):(\d+):(\d+):(.+)$/.exec(key);
      if(value!==undefined&&versioned){
        const cursor=records.openCursor();
        cursor.onsuccess=()=>{const item=cursor.result;if(!item)return;const old=typeof item.key==="string"&&/^v7:([^:]+):(\d+):(\d+):(.+)$/.exec(item.key);
          if(old&&old[1]===versioned[1]&&old[4]===versioned[4]&&(Number(old[2])<Number(versioned[2])||old[2]===versioned[2]&&Number(old[3])<Number(versioned[3])))item.delete();item.continue();};
      }
      tx.oncomplete = () => {
        store.close();
        const record = value === undefined ? request.result : null;
        resolve(record && Number.isFinite(record.time) && (ttl===Infinity || Date.now() >= record.time && Date.now() - record.time < ttl) ? (includeTime?record:record.value) : null);
      };
      tx.onerror = tx.onabort = () => {store.close(); resolve(null);};
    });
  } catch { return null; }
}

function djContentVersion(domain, cfg=appConfig) {return Number(cfg?.contentVersions?.[domain])||0;}
function djContentKey(domain,key){return "v7:"+domain+":"+djDataVersion()+":"+djContentVersion(domain)+":"+key;}
async function djPersistedRead(domain,key,loader){
 const scoped=djContentKey(domain,key);
 return memoRead(scoped,async()=>{const cached=await publicCache(scoped,undefined,Infinity);if(cached!==null)return cached;
 const value=await loader();if(value!==undefined&&value!==null)await publicCache(scoped,value);else clearFastReads(scoped);return value;},Infinity);
}
async function readCatalog(fresh = false) {
  const key=djContentKey("questions","catalog");
  const actor=state.user?.uid,role=state.isAdmin;
  if(!fresh&&djHydrateCatalogDisplay())return catalog;
  const next = await memoRead(fresh ? "catalog-server" : key, async () => {
    if (!fresh) {
      const cached = await publicCache(key,undefined,Infinity);
      if (cached) return cached;
      const shared=await djReadSmallSummary("questions","catalog");
      if(shared?.catalog)return shared.catalog;
    }
    return (await getDocFromServer(catalogRef())).data() || {legacySplit:false, sets:{}};
  }, fresh?0:Infinity);
  if(state.user?.uid!==actor||state.isAdmin!==role||key!==djContentKey("questions","catalog")){
    if(fresh)throw Error("Question access changed. Try again.");
    return catalog;
  }
  catalog = next;
  djSaveCatalogDisplay(key,next);
  return next;
}
let djCatalogDisplayKey="";
function djHydrateCatalogDisplay(){
 const key=djContentKey("questions","catalog");
 if(djCatalogDisplayKey===key)return true;
 let data=null;
 try{const saved=JSON.parse(djLocalStorage.getItem("dj_official_catalog_display")||"null");if(saved?.key===key&&saved.data?.sets)data=saved.data;}catch{}
 if(!data){
  try{const entry=appConfig.publicContent?.questions;if(entry?.version===djContentVersion("questions")&&typeof entry.payload==="string")data=JSON.parse(entry.payload)?.catalog;}catch{}
 }
 if(!data?.sets)return false;
 catalog=djPublicOriginalCatalog(data);djCatalogDisplayKey=key;return true;
}
function djSaveCatalogDisplay(key,data){
 const safe=djPublicOriginalCatalog(data);
 djCatalogDisplayKey=key;
 try{const previous=JSON.parse(djLocalStorage.getItem("dj_official_catalog_display")||"null");if(previous?.key!==key||JSON.stringify(previous.data)!==JSON.stringify(safe))djLocalStorage.setItem("dj_official_catalog_display",JSON.stringify({key,data:safe}));}catch{}
 void publicCache(key,safe);
}

function visibleSet(idx) {
  const meta = setMeta(idx);
  return meta.isPublished === true;
}

function canUseSet(idx) {
  return !!state.user && (state.isAdmin || (state.profile?.status === "active" && !securityIsBlocked(state.profile) &&
    (setMeta(idx).access === "free" || hasPremium())));
}

function comingSoon() {
  modal("Coming Soon!", "<p>This mock test will be available soon. Please stay tuned.</p>");
}

const app  = initializeApp(FIREBASE_CONFIG,DJ_AUTH_APP);
const auth = getAuth(app);
const db   = getFirestore(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });
const TAB_ID = `tab_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;

/* ============ STATE ============ */
const state = {
  user: null, profile: null, isAdmin: false,
  screen: "loading", params: {},
  sets: [], plans: [], results: [],
  exam: null, practice: null,
  bookmarks: [], leaderboard: [],
  _tick: null, _audio: null,
  _perfStart: 0, _perfLeftAtStart: 0, _timeupShown: false, _lockTick: null,
  _allStudents: null, _allQs: null,
  _confirmedLeave: false,        // leave-exam flow
  totalQ: 0, fullMarks: 250, passMarks: 200
};
let _backHandling = false;
let _lastHandledHash = location.hash;

/* Fast response: short-lived reads, immediate busy feedback, compact exam saves. */
const fastReads=new Map(),fastJobs=new Map(),warmMedia=new Map();
const EXAM_SNAPSHOT_KEY=EXAM_STATE_KEY+"_questions";
let savedSnapshotFor="";
function readScope(key){return `${state.user?.uid||"guest"}:${state.isAdmin?"admin":"student"}:${key}`;}
function memoRead(key,loader,ttl=15000){
 const scoped=readScope(key),entry=fastReads.get(scoped),now=Date.now();
 if(entry && (entry.pending || now-entry.time<ttl))return entry.promise;
 const next={pending:true,time:now,promise:null};
 next.promise=Promise.resolve().then(loader).then(value=>{next.pending=false;next.time=Date.now();return value;},error=>{if(fastReads.get(scoped)===next)fastReads.delete(scoped);throw error;});
 fastReads.set(scoped,next);
 if(fastReads.size>128){for(const [oldKey,oldEntry] of fastReads){if(!oldEntry.pending){fastReads.delete(oldKey);break;}}}
 return next.promise;
}
function clearFastReads(...keys){
 if(!keys.length){fastReads.clear();return;}
 for(const key of keys)fastReads.delete(readScope(key));
}
function onceJob(key,work){
 const scoped=readScope(key);if(fastJobs.has(scoped))return fastJobs.get(scoped);
 const job=Promise.resolve().then(work).finally(()=>{if(fastJobs.get(scoped)===job)fastJobs.delete(scoped);});
 fastJobs.set(scoped,job);return job;
}
function debounce(fn,delay=100){let timer;return (...args)=>{clearTimeout(timer);timer=setTimeout(()=>fn(...args),delay);};}
function bindFastButtons(root=document){
 root.querySelectorAll("button").forEach(button=>{
  const handler=button.onclick;
  if(!handler || handler._djFast || ["playBtn","prevBtn","nextBtn"].includes(button.id))return;
  const wrapped=function(event){
   if(button._djPending)return;
   const original=button.innerHTML,disabled=button.disabled;
   let result;
   try{result=handler.call(this,event);}catch(error){console.error(error);toast(error.message||"Unable to complete action","err");return;}
   if(!result || typeof result.then!=="function")return result;
   button._djPending=true;button.disabled=true;button.setAttribute("aria-busy","true");
   if(button.isConnected)button.textContent=button.dataset.busyLabel||"Please wait…";
   const restore=()=>{button._djPending=false;button.removeAttribute("aria-busy");if(button.isConnected){button.innerHTML=original;button.disabled=disabled;}};
   return Promise.resolve(result).then(value=>{restore();return value;},error=>{restore();console.error(error);toast(error.message||"Request failed. Please retry.","err");});
  };
  wrapped._djFast=true;button.onclick=wrapped;
 });
}

/* ============ UTILS ============ */
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;")
  .replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const pad = n => String(n).padStart(2, "0");

let _toastTimer;
function toast(msg, type="") {
  const t = $("toast"); t.textContent = msg;const icon=document.createElement("img");icon.src="./icons/icon-512.png";icon.alt="Dream Japan";icon.width=38;icon.height=38;icon.style.cssText="display:block;margin:0 auto 12px;border-radius:10px";t.prepend(icon);t.setAttribute("role",type==="err"||type==="warn"?"alert":"status"); t.className = "toast show" + (type ? " " + type : "");
  clearTimeout(_toastTimer); _toastTimer = setTimeout(() => t.classList.remove("show"), 3000);
}
function modal(title, bodyHTML, buttons) {
  const m = $("modal");
  m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
  const btns = buttons || [{ label: "OK", cls: "btn-primary" }];
  const btnHtml = btns.map((b, i) => `<button class="btn ${b.cls || "btn-primary"}" data-idx="${i}">${b.label}</button>`).join("");
  m.innerHTML = `<div class="modal-card"><h3>${esc(title)}</h3><div>${bodyHTML}</div><div class="modal-actions">${btnHtml}</div></div>`;
  m.classList.add("show");
  m.querySelectorAll(".modal-actions button").forEach(btn => {
    btn.onclick = () => {
      m.classList.remove("show");
      const b = btns[+btn.dataset.idx];
      if (b && b.keepOpen) m.classList.add("show");
      if (b && b.onClick) return b.onClick();
    };
  });
  bindFastButtons(m);
}
function closeModal() { $("modal").querySelectorAll("audio").forEach(a=>a.pause()); $("modal").classList.remove("show"); }

function fmtDate(ts) {
  if (!ts) return "—";
  const d = ts.toDate ? ts.toDate() : (ts.seconds||ts._seconds) ? new Date((ts.seconds||ts._seconds)*1000) : new Date(ts);
  return d.toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
}
function daysLeft(ts) {
  if (!ts) return 0;
  const d = ts.toDate ? ts.toDate() : (ts.seconds||ts._seconds) ? new Date((ts.seconds||ts._seconds)*1000) : new Date(ts);
  return Math.max(0, Math.ceil((d - Date.now()) / 86400000));
}
function resolveUrl(url) {
  if (!url) return "";
  url = String(url).trim();
  if (!url) return "";
  if (url.startsWith("data:") || url.startsWith("blob:")) return url;
  if (url.startsWith("scene:") || url.startsWith("tts:")) return url;
  const gh = url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i);
  if (gh) return `https://raw.githubusercontent.com/${gh[1]}/${gh[2]}/${gh[3]}`;
  if (url.startsWith("//")) return "https:" + url;
  if (/^https?:\/\//.test(url)) return url;
  return REPO_BASE + url.replace(/^\/+/, "");
}
function sceneData(kind) {
  const sky = { rain:"#7f94a8", sun:"#6ec1f2", snow:"#c8d6e5", cloud:"#9fb3c4" }[kind] || "#6ec1f2";
  let x = kind === "sun" ? `<circle cx="300" cy="55" r="30" fill="#ffd23f"/>`
    : `<ellipse cx="110" cy="52" rx="55" ry="22" fill="#fff" opacity=".88"/><ellipse cx="255" cy="44" rx="60" ry="24" fill="#fff" opacity=".88"/>`;
  if (kind === "rain") for (let i = 0; i < 24; i++) x += `<line x1="${20+i*15}" y1="${90+(i*37)%60}" x2="${14+i*15}" y2="${110+(i*37)%60}" stroke="#d8ecff" stroke-width="2"/>`;
  if (kind === "snow") for (let i = 0; i < 22; i++) x += `<circle cx="${15+i*16}" cy="${95+(i*53)%90}" r="3" fill="#fff"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200"><rect width="360" height="200" fill="${sky}"/>${x}<rect y="165" width="360" height="35" fill="#5d8a4e"/><polygon points="170,165 215,95 260,165" fill="#c94536"/></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
const LOGO_SVG = `<img class="app-brand-image" src="./icons/icon-512.png" alt="Dream Japan">`;

/* ============ LOCALSTORAGE CACHES (new) ============ */
function saveProfileCache(uid, profile) {
  try { djLocalStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify({ uid, profile, ts: Date.now() })); } catch {}
}
function loadProfileCache(uid) {
  try {
    const raw = djLocalStorage.getItem(PROFILE_CACHE_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw);
    if (!c || c.uid !== uid) return null;
    if (Date.now() - c.ts > PROFILE_TTL) return null;
    return c.profile;
  } catch { return null; }
}
function clearProfileCache() { try { djLocalStorage.removeItem(PROFILE_CACHE_KEY); } catch {} }

let djPlanCacheMemory=null;
function djPlanStorageKey(){return PLANS_CACHE_KEY+(state.isAdmin?":admin:"+String(state.user?.uid||""):"");}
function savePlansCache(plans,cacheVersion=djDataVersion(),contentVersion=djContentVersion("plans")) {
  djPlanCacheMemory={ts:Date.now(),cacheVersion,contentVersion,scope:djPlanStorageKey(),plans};
  try { djLocalStorage.setItem(djPlanStorageKey(), JSON.stringify(djPlanCacheMemory)); } catch {}
}
function loadPlansCache(allowStale=false) {
  let c=djPlanCacheMemory?.scope===djPlanStorageKey()?djPlanCacheMemory:null;
  try {const persisted=JSON.parse(djLocalStorage.getItem(djPlanStorageKey())||"null");if(persisted&&(!c||persisted.ts>=c.ts))c=persisted;}catch{}
  if(!c||c.scope!==djPlanStorageKey()||!Array.isArray(c.plans)||(Number(c.cacheVersion)||1)!==djDataVersion()||(Number(c.contentVersion)||0)!==djContentVersion("plans"))return null;
  return c.plans;
}

function readLocalAttempts(uid){try{return JSON.parse(djLocalStorage.getItem("dj_attempt_history_"+uid)||"[]");}catch{return [];}}

function resultTime(result) {
  return membershipUntil(result.submittedAt) || 0;
}

function latestBySet(rows) {
  const sets = new Map();
  const seen = new Set();
  for (const row of [...rows].sort((a, b) => resultTime(b) - resultTime(a))) {
    const setIdx = Number(row.setIdx);
    if (!Number.isInteger(setIdx) || setIdx < 1 || setIdx > ALL_SET_IDS.length) continue;
    const id = row.attemptId || row.id;
    if (seen.has(id)) continue;
    seen.add(id);
    const group = sets.get(setIdx);
    if (!group) sets.set(setIdx, { latest: row, legacy: row.attemptCount ? 0 : 1, count: row.attemptCount || 0 });
    else if (row.attemptCount) group.count = Math.max(group.count, row.attemptCount);
    else group.legacy++;
  }
  return [...sets.values()].map(({ latest, legacy, count }) => ({
    ...latest, attemptCount: Math.max(legacy, count)
  }));
}
function saveLocalAttempts(){if(!state.user)return;try{djLocalStorage.setItem("dj_attempt_history_"+state.user.uid,JSON.stringify(state.results.map(resultWithoutQuestions)));}catch{toast("Browser storage is full; keep this result open until cloud saving completes.","warn");}}
const djResultsCacheMemory=new Map();
function djResultsRecord(uid){
 let record=djResultsCacheMemory.get(uid)||null;
 try{const disk=JSON.parse(djLocalStorage.getItem(`${RESULTS_CACHE_KEY}_${uid}`)||"null");if(disk&&(!record||(disk.updatedAt||disk.ts)>(record.updatedAt||record.ts)))record=disk;}catch{}
 return record;
}
function saveResultsCache(uid, results, preserveSyncTime=false) {
 if(state.user?.uid!==uid)return;
 let ts=Date.now(),cacheVersion=djDataVersion();
 if(preserveSyncTime){
   const old=djResultsRecord(uid);
   if(!old||!Number.isFinite(old.ts)||!Array.isArray(old.results))return;
   ts=old.ts;cacheVersion=Number(old.cacheVersion)||1;
 }
 const record={ts,updatedAt:Date.now(),cacheVersion,results:results.map(resultWithoutQuestions)};
 djResultsCacheMemory.set(uid,record);
 try{djLocalStorage.setItem(`${RESULTS_CACHE_KEY}_${uid}`,JSON.stringify(record));}catch{}
}
function loadResultsCache(uid, allowStale = false) {
 const c=djResultsRecord(uid);
 if(!c||!Array.isArray(c.results)||!allowStale&&((Number(c.cacheVersion)||1)!==djDataVersion()||Date.now()<c.ts||Date.now()-c.ts>djCacheMs("progressMinutes")))return null;
 return c.results;
}
const djStartResultMemory=new Map();
function djStartResultKey(uid,idx){return "dj_latest_attempt_v1_"+uid+"_"+idx;}
function djStartResultEntry(uid,idx){const key=djStartResultKey(uid,idx);let entry=djStartResultMemory.get(key);
 try{const saved=JSON.parse(djLocalStorage.getItem(key)||"null");if(saved&&(!entry||saved.ts>=entry.ts))entry=saved;}catch{}
 return entry?.uid===uid&&entry.idx===idx&&entry.cacheVersion===djDataVersion()&&Date.now()>=entry.ts&&Date.now()-entry.ts<djCacheMs("progressMinutes")?entry:null;
}
function djRememberStartResult(uid,idx,row){if(state.user?.uid!==uid)return;const key=djStartResultKey(uid,idx),entry={uid,idx,ts:Date.now(),cacheVersion:djDataVersion(),row:row?resultWithoutQuestions(row):null};djStartResultMemory.set(key,entry);try{djLocalStorage.setItem(key,JSON.stringify(entry));}catch{}}
function invalidateResultsCache(uid) {
  djResultsCacheMemory.delete(uid);
  try { djLocalStorage.removeItem(`${RESULTS_CACHE_KEY}_${uid}`); } catch {}
  for(const idx of ALL_SET_IDS){const key=djStartResultKey(uid,idx);djStartResultMemory.delete(key);try{djLocalStorage.removeItem(key);}catch{}}
}

/* ============ EXAM LOCK ============ */
function examLockKey(setIdx) { return `dj_exam_lock_${setIdx}`; }
function readExamLock(setIdx) {
  try { const raw = djLocalStorage.getItem(examLockKey(setIdx)); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function isExamLockedByOther(setIdx) {
  const lock = readExamLock(setIdx);
  if (!lock) return false;
  return lock.tab !== TAB_ID && (Date.now() - lock.ts) < 90000;
}
function acquireExamLock(setIdx) {
  try { djLocalStorage.setItem(examLockKey(setIdx), JSON.stringify({ ts: Date.now(), tab: TAB_ID })); } catch {}
}
function refreshExamLock(setIdx) {
  try { djLocalStorage.setItem(examLockKey(setIdx), JSON.stringify({ ts: Date.now(), tab: TAB_ID })); } catch {}
}
function releaseExamLock(setIdx) {
  try { const lock = readExamLock(setIdx); if (lock && lock.tab === TAB_ID) djLocalStorage.removeItem(examLockKey(setIdx)); } catch {}
}

/* ============ HISTORY / ROUTER ============ */
/**
 * App-like history:
 *   - Home is at position 0 (seeded once)
 *   - Non-home screens at position 1 (push on leave-home, replace between non-home)
 *   - Back from any non-home → home (popstate)
 *   - Back from home → exits browser (native)
 *   - Exam back → intercepted → leave-modal → back again → home
 */
function initHistory() {
  const { screen, params } = parseHash();
  if(history.state?.djDepth>=0&&history.state?.screen===screen){_lastHandledHash=location.hash;return;}
  if (!screen || screen === "home" || screen === "login" || screen === "signup") {
    history.replaceState({ screen, params, djDepth:0 }, "", location.hash || "#/home");
  } else {
    history.replaceState({ screen: "home", params: {}, djDepth:0 }, "", "#/home");
    const search = new URLSearchParams(params).toString();
    const hash = "#/" + screen + (search ? "?" + search : "");
    history.pushState({ screen, params, djDepth:1, djParent:"home" }, "", hash);
  }
  _lastHandledHash = location.hash;
}

function parseHash() {
  const raw = location.hash || "#/home";
  const [screen, qs] = raw.slice(2).split("?");
  const params = {};
  if (qs) new URLSearchParams(qs).forEach((v, k) => params[k] = v);
  return { screen: screen || "home", params };
}

function djIsDrillDown(from,to){
  return (from==="sets"&&to==="start")||(from==="start"&&to==="result")||(from==="result"&&to==="review");
}
function navigate(screen, params = {}) {
  const from=state.screen,depth=Number(history.state?.djDepth)||0;
  const search = new URLSearchParams(params).toString();
  const hash = "#/" + screen + (search ? "?" + search : "");
  if(screen==="home"){
    if(from==="home"){if(location.hash!=="#/home")history.replaceState({screen:"home",params:{},djDepth:0},"","#/home");return;}
    if(depth>0){history.go(-depth);return;}
    replaceNavigate("home");return;
  }
  // UI Back matches native phone Back for intentional detail screens.
  if ((from==="review"&&screen==="result"&&history.state?.djParent==="result")||
      (from==="start"&&screen==="sets"&&history.state?.djParent==="sets")){history.back();return;}
  if (from === "home" || !from || djIsDrillDown(from,screen)) {
    history.pushState({screen,params,djDepth:depth+1,djParent:from||"home"},"",hash);
  } else {
    history.replaceState({screen,params,djDepth:depth,djParent:history.state?.djParent},"",hash);
  }
  state.screen=screen;state.params=params;
  _lastHandledHash=location.hash;stopAudio();render();window.scrollTo(0,0);
}
function replaceNavigate(screen, params = {}) {
  const search = new URLSearchParams(params).toString();
  const hash = "#/" + screen + (search ? "?" + search : "");
  history.replaceState({screen,params,djDepth:screen==="home"?0:Number(history.state?.djDepth)||0,djParent:screen==="home"?undefined:history.state?.djParent},"",hash);
  state.screen=screen;state.params=params;
  _lastHandledHash=location.hash;stopAudio();render();window.scrollTo(0,0);
}

window.addEventListener("popstate", (e) => {
  // Exam interceptor
  if (state.screen === "exam" && state.exam && !state._confirmedLeave) {
    if (_backHandling) return;
    _backHandling = true;
    const search = new URLSearchParams(state.params || {}).toString();
    const hash = "#/exam" + (search ? "?" + search : "");
    history.pushState({screen:"exam",params:state.params,djDepth:(Number(history.state?.djDepth)||0)+1,djParent:history.state?.screen||"sets"},"",hash);
    _lastHandledHash = hash;
    askLeaveExam();
    setTimeout(() => { _backHandling = false; }, 400);
    return;
  }

  // Confirmed leave flow
  if (state._confirmedLeave) {
    state._confirmedLeave = false;
    const savedSetIdx = state.exam?.setIdx;
    state.exam = null;
    clearExamState();
    if (state._tick) { clearInterval(state._tick); state._tick = null; }
    if (state._lockTick) { clearInterval(state._lockTick); state._lockTick = null; }
    if (savedSetIdx !== undefined) releaseExamLock(savedSetIdx);
  }

  const { screen, params } = parseHash();
  state.screen = screen || "home";
  state.params = params;
  _lastHandledHash = location.hash;
  stopAudio();
  render();
});

// Defensive: handle typed-in URLs / external hash links
window.addEventListener("hashchange", () => {
  if (location.hash === _lastHandledHash) return;
  _lastHandledHash = location.hash;
  if (state.screen === "exam" && state.exam) {
    // Don't allow URL typing to silently leave an active exam
    const search = new URLSearchParams(state.params || {}).toString();
    const hash = "#/exam" + (search ? "?" + search : "");
    history.replaceState({screen:"exam",params:state.params,djDepth:Number(history.state?.djDepth)||1,djParent:history.state?.djParent},"",hash);
    _lastHandledHash = hash;
    return;
  }
  const { screen, params } = parseHash();
  if (screen === state.screen && JSON.stringify(params) === JSON.stringify(state.params)) return;
  state.screen = screen;
  state.params = params;
  stopAudio();
  render();
});

/* ============ AUTH ============ */
function djAllowAuthInteraction(){
 if(!deploymentReadOnly())return true;
 toast("Read-only preview. To test sign-in safely, use a separate Firebase test project and enable live mode there.","warn");
 return false;
}
let djGoogleSignInBusy=false;
function djGoogleSignInMessage(code){
 const messages={
  "auth/popup-closed-by-user":"Sign-in cancelled. Tap Continue with Google to try again.",
  "auth/cancelled-popup-request":"Sign-in cancelled. Please try again.",
  "auth/network-request-failed":"Connection problem. Check the internet and try again.",
  "auth/unauthorized-domain":"Google sign-in is not configured for this website address. Contact Dream Japan support.",
  "auth/web-storage-unsupported":"This browser blocks login storage. Open Dream Japan in Chrome or Safari outside private mode.",
  "auth/missing-initial-state":"Google sign-in could not finish. Open Dream Japan in Chrome or Safari and try again.",
  "auth/account-exists-with-different-credential":"Use the original sign-in method for this email, or contact support.",
  "auth/too-many-requests":"Too many login attempts. Wait briefly and try again."
 };
 return messages[code]||"Google sign-in could not finish. Please retry or use your existing email account.";
}
async function djGoogleRedirect(){
 if(!djAllowAuthInteraction())return;
 if(djGoogleSignInBusy||state.user)return;
 djGoogleSignInBusy=true;
 try{try{djSessionStorage.setItem(REDIRECT_AFTER_KEY,"#/home");}catch{}await signInWithRedirect(auth,provider);}
 catch(e){try{djSessionStorage.removeItem(REDIRECT_AFTER_KEY);}catch{}toast(djGoogleSignInMessage(e.code),"err");}
 finally{djGoogleSignInBusy=false;}
}
async function signInGoogle() {
 if(!djAllowAuthInteraction())return;
 if(djGoogleSignInBusy||state.user)return;
 if(navigator.onLine===false)return toast("You are offline. Connect to the internet and try again.","warn");
 djGoogleSignInBusy=true;
 const button=$("gLogin"),original=button?.innerHTML;
 if(button){button.disabled=true;button.textContent="Connecting to Google…";button.setAttribute("aria-busy","true");}
 try{await signInWithPopup(auth,provider);}
 catch(e){
  if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment"].includes(e.code)){
   modal("Google sign-in",' <p>Your browser could not open Google sign-in. Try again in Chrome or Safari, or continue using a separate sign-in page.</p>',[
    {label:"Cancel",cls:"btn-ghost"},{label:"Continue in browser",cls:"btn-primary",onClick:djGoogleRedirect}
   ]);
  }else toast(djGoogleSignInMessage(e.code),e.code==="auth/popup-closed-by-user"?"warn":"err");
 }finally{djGoogleSignInBusy=false;if(button?.isConnected){button.disabled=false;button.innerHTML=original;button.removeAttribute("aria-busy");}}
}
async function signInEmail(email, pass) {
  if(!djAllowAuthInteraction())return false;
  try { await signInWithEmailAndPassword(auth, email, pass); return true; }
  catch (e) {
    const map = {
      "auth/user-not-found":"No account with this email",
      "auth/wrong-password":"Incorrect password",
      "auth/invalid-email":"Invalid email",
      "auth/invalid-credential":"Invalid email or password"
    };
    toast(map[e.code] || "Login failed", "err");
    return false;
  }
}
async function signUpEmail(email,pass,name) {
 if(!djAllowAuthInteraction())return;
 try {
  state._signupName=name;
  const cred=await createUserWithEmailAndPassword(auth,email,pass);
  await sendEmailVerification(cred.user);
  toast("Account created. Check your email to verify.","ok");return true;
 }catch(e){toast(e.message||"Signup failed","err");return false;}
}
async function resetPassword(email) {
 if(!djAllowAuthInteraction())return;
  try { await sendPasswordResetEmail(auth, email); toast("Reset link sent", "ok"); }
  catch (e) { toast("Failed: " + e.message, "err"); }
}
async function confirmLogout(){
 const uid=state.user?.uid;
 if(!uid||!await confirmAction("Are you sure you want to log out?"))return;
 if(state.user?.uid===uid)await logout();
}
async function logout() {
  await securityLogOut();
  clearFastReads();warmMedia.clear();
  if (state._lockTick) { clearInterval(state._lockTick); state._lockTick = null; }
  if (state._tick) { clearInterval(state._tick); state._tick = null; }
  stopAudio();
  clearProfileCache();clearExamState();clearResult();clearQCache();state.practice=null;
  if (state.user) invalidateResultsCache(state.user.uid);
  try { djLocalStorage.removeItem(LAST_LOGIN_KEY); } catch {}
  await signOut(auth);
}

// Record genuine Firebase authentication events, not periodic reloads.
const djLoginAuthMemory=new Map();
function djLoginAuthMark(uid){
 const memory=djLoginAuthMemory.get(uid)||0;
 try{return Math.max(memory,Number(djLocalStorage.getItem(LAST_LOGIN_KEY+":"+uid+":auth"))||0);}catch{return memory;}
}
function djRememberLoginAuth(uid,authAt){
 djLoginAuthMemory.set(uid,authAt);try{djLocalStorage.setItem(LAST_LOGIN_KEY+":"+uid+":auth",String(authAt));}catch{}
}
async function touchLastLogin(uid,signInTime,profile){
 const authAt=typeof signInTime==="string"?Date.parse(signInTime):Number(signInTime);
 if(!Number.isFinite(authAt)||authAt<=0||auth.currentUser?.uid!==uid||authAt<=Math.max(djLoginAuthMark(uid),membershipUntil(profile?.lastLogin)||0))return;
 const write=async()=>{
  if(auth.currentUser?.uid!==uid||authAt<=Math.max(djLoginAuthMark(uid),membershipUntil(profile?.lastLogin)||0))return;
  const now=Date.now(),previousSeen=Math.max(djPresenceLast(uid),membershipUntil(profile?.lastSeen)||0);
  const combine=!state.isAdmin&&profile?.status==="active"&&!securityIsBlocked(profile)&&document.visibilityState==="visible"&&navigator.onLine!==false&&now-previousSeen>=DJ_PRESENCE_HEARTBEAT_MS;
  try{
   const ref=doc(db,"users",uid);
   if(combine){
    // Compatible add-only rule permits the two timestamps in one update.
    try{await updateDoc(ref,{lastLogin:serverTimestamp(),lastSeen:serverTimestamp()});djRememberPresence(uid,now);}
    catch(e){if(e.code!=="permission-denied")throw e;await updateDoc(ref,{lastLogin:serverTimestamp()});}
   }else await updateDoc(ref,{lastLogin:serverTimestamp()});
   djRememberLoginAuth(uid,authAt);
  }catch(error){console.warn("Last login update deferred",error.code||error.message);}
 };
 await onceJob("presence",()=>navigator.locks?.request?navigator.locks.request(DJ_STORAGE_SCOPE+"dj-presence:"+uid,write):write());
}

async function createNewProfile(user) {
  const isAdmin = user.email === ADMIN_EMAIL;
  const profile = {
    name: state._signupName || user.displayName || (user.email || "").split("@")[0],
    email: user.email || "", photoURL: user.photoURL || "",
    emailVerified: !!user.emailVerified,
    role: "student", status: "active",
    practiceAccess: false, premium: null, bookmarks: [],
    streak: { count: 0, last: null }, bestScore: 0,
    createdAt: serverTimestamp(), lastLogin: serverTimestamp(), directoryStudent:!isAdmin
  };
  profile.searchGrams = studentGrams(profile);
  try {
    const chosen=await runTransaction(db,async tx=>{
      const ref=doc(db,"users",user.uid),existing=await tx.get(ref);
      if(existing.exists())return {uid:user.uid,...existing.data()};
      tx.set(ref,profile);return {uid:user.uid,...profile};
    });
    try{djLocalStorage.setItem(`${LAST_LOGIN_KEY}:${user.uid}`, String(Date.now()));}catch{} // A saved account remains valid even if local storage is unavailable.
    return chosen;
  } catch (e) { throw e; }
}

// NO cache → getDoc; has cache → return cache (background refresh handled elsewhere)
async function ensureUserProfile(user,authoritativeSnap=null) {
  const ref = doc(db, "users", user.uid);
  try {
    const snap = authoritativeSnap || await getDocFromServer(ref);
    if (auth.currentUser?.uid !== user.uid) throw new Error("Please sign in again");
    if (snap.exists()) {
      const profile = { uid: user.uid, ...snap.data() };
      saveProfileCache(user.uid, profile);
      void touchLastLogin(user.uid,user.metadata?.lastSignInTime,profile).catch(e=>console.warn("Optional last login update unavailable",e.code||e.message)); // actual sign-in, never blocks auth
      if (!("directoryStudent" in profile)) void updateDoc(ref,{directoryStudent:user.email!==ADMIN_EMAIL,searchGrams:studentGrams(profile)}).catch(console.warn);
      return profile;
    }
    const fresh = await createNewProfile(user);
    saveProfileCache(user.uid, fresh);
    return fresh;
  } catch (e) {
    // Bootstrap retains the sign-in while displaying a recoverable error.
    throw e;
  }
}

/* ============ DATA ============ */
function normalizeRow(r) {
  if (!r) return null;
  if (Array.isArray(r)) r = {set:r[0],section:r[1],question:r[2],passage:r[3],image:r[4],audio:r[5],answer:r[6],A:r[7],B:r[8],C:r[9],D:r[10],marks:r[11]??null,explanation:r[12]??""};
  const clean = v => /^(NA|null|undefined)$/i.test(String(v).trim()) ? "" : String(v ?? "").trim();
  const row = {...r, id:clean(r.id),set:Number(r.set)||1,section:clean(r.section||"sv").toLowerCase()};
  for (const k of ["question","passage","image","audio","answer","A","B","C","D"]) row[k]=clean(r[k]);
  row.answer=(row.answer||"A").toUpperCase();
  if ("marks" in row) row.marks=clean(row.marks) || null;
  if ("explanation" in row) row.explanation=clean(row.explanation);
  if(row.image && !/^(https?:|data:|scene:|photos\/)/.test(row.image)) row.image="photos/"+row.image;
  if(row.audio && !/^(?:https?:|\/\/|tts:|data:|blob:)/i.test(row.audio)) {
    row.audio = row.audio.replace(/^\/+/, "");
    if (!row.audio.startsWith("audio/")) row.audio = "audio/" + row.audio;
  }
  return row;
}

// NEW: localStorage instead of sessionStorage
function clearQCache() {
  questionCache.clear();
  clearFastReads("legacy-bank");
  try { djLocalStorage.removeItem(CACHE_KEY); djSessionStorage.removeItem("dj_q_cache_v4"); } catch {}
}

async function readLegacyBank() {
  return memoRead("legacy-bank", async () => {
    securityBankRequest();
    const snapshot = await getDocFromServer(doc(db, QUESTIONS_DOC));
    if (!snapshot.exists()) throw new Error("October–November question bank was not found");
    return rowList(snapshot.data());
  }, 0);
}

async function readSetRows(idx, {fresh = false, admin = false} = {}) {
  const uid = requireSession();
  const meta = setMeta(idx);
  if (!state.isAdmin && securityRateLimited()) throw new Error("Too many question requests. Retry in a minute.");
  if (!admin && (!visibleSet(idx) || !canUseSet(idx))) return [];
  if(!admin&&!state.isAdmin&&!fresh){
    const access=meta.group===OCT&&!catalog.legacySplit?"premium":meta.access;
    const packed=await djReadQuestionPack(meta.group,access);
    const entry=packed?.original?.[idx];
    if(entry&&entry.version===Number(meta.version||0)&&Array.isArray(entry.rows))return entry.rows;
  }
  if (meta.group === OCT && !catalog.legacySplit) {
    return (await (admin||fresh?readLegacyBank():djPersistedRead("questions","legacy:"+uid,readLegacyBank))).filter(row => row.set === idx);
  }
  if (!meta.version) return [];
  const key = `${uid}:${idx}:${meta.version}:${djDataVersion()}:${djContentVersion("questions")}`;
  if (!fresh&&!admin&&questionCache.has(key)) return questionCache.get(key).rows;
  const persistedKey=djContentKey("questions","set:"+key);
  if(!fresh&&!admin){const saved=await publicCache(persistedKey,undefined,Infinity);if(Array.isArray(saved))return saved;}
  return memoRead(`bank:${key}`, async () => {
    securityBankRequest();
    const snapshot = await getDocFromServer(bankRef(idx));
    const data = snapshot.data();
    if (!data || data.version !== meta.version) throw new Error("This set changed. Please try again.");
    if (state.user?.uid !== uid) throw new Error("Please sign in again");
    const rows = rowList(data);
    questionCache.set(key, {time:Date.now(),rows});
    if(!fresh&&!admin)await publicCache(persistedKey,rows);
    if (questionCache.size > 8) questionCache.delete(questionCache.keys().next().value);
    return rows;
  }, 0);
}

function examSet(idx, rows) {
  return buildSets(rows)[idx - 1];
}
function buildSets(rows) {
  const sets = ALL_SET_IDS.map(idx => ({
    ...setMeta(idx),
    sections: SECTIONS.map(s => ({
      key: s.key, name: s.name, short: s.short, marks: s.marks, count: 0, questions: [], icon: s.icon
    }))
  }));
  rows.forEach(r => {
    const row = normalizeRow(r);
    if (!row || row.set < 1 || row.set > 12) return;
    const set = sets[row.set - 1];
    const sec = set.sections.find(s => s.key === row.section);
    if (!sec) return;
    const ansIdx = Math.max(0, Math.min(3, row.answer.charCodeAt(0) - 65));
    sec.questions.push({
      id: row.id, set: row.set, section: row.section, q: row.question, p: row.passage || null,
      marks: Number(row.marks)>0&&Number(row.marks)<=250 ? Number(row.marks) : sec.marks,
      explanation: String(row.explanation || ""),
      img: row.image ? (row.image.startsWith("scene:") ? sceneData(row.image.slice(6)) : resolveUrl(row.image)) : null,
      au: row.audio || null,
      o: [row.A, row.B, row.C, row.D],
      a: ansIdx, sel: undefined, locked: false, played: 0
    });
  });
  sets.forEach(set => set.sections.forEach(section => {
    section.count = section.questions.length;
    section.questions.forEach((question,index) => {question.originalIndex=index;});
  }));
  return sets;
}

function resultRows(snapshot) {
  return snapshot.docs.map(entry => ({ ...entry.data(), id: entry.id }));
}

async function loadSetResult(uid,idx,knownMissing = false) {
  if (!defaultSets[idx]) return null;
  return memoRead(`latest:${idx}`, async () => {
    if (!knownMissing) {
      const direct = await getDocFromServer(doc(db,"users",uid,"latestResults",setKey(idx)));
      if (direct.exists()) return {...direct.data(),id:direct.id};
    }
    if (groupFor(idx)!==OCT) return null;
    const oldResults = collection(db,"users",uid,"results");
    const selector = where("setIdx","==",idx);
    const latest = await getDocsFromServer(query(oldResults,selector,orderBy("submittedAt","desc"),limit(1)));
    if (latest.empty) return null;
    const count = await getCountFromServer(query(oldResults,selector));
    const row = latest.docs[0];
    return {...row.data(),id:row.id,attemptCount:count.data().count};
  },djCacheMs("progressMinutes"));
}

async function djLoadStartResult(uid,idx){
 if(state.user?.uid!==uid)return null;
 // A complete, current Home/Profile cache includes verified absence as well as results.
 let shared=loadResultsCache(uid);
 const pending=fastReads.get(readScope("progress-results"));
 if(!shared&&pending?.pending){await pending.promise;if(state.user?.uid!==uid)return null;shared=loadResultsCache(uid);}
 const entry=djStartResultEntry(uid,idx);
 const latest=rows=>latestBySet(rows.filter(row=>row&&Number(row.setIdx)===idx)).find(row=>Number(row.setIdx)===idx)||null;
 if(shared)return latest([...shared,...(entry?.row?[entry.row]:[]),...readLocalAttempts(uid)]);
 if(entry)return latest([...(entry.row?[entry.row]:[]),...readLocalAttempts(uid)]);
 const row=await loadSetResult(uid,idx);
 if(state.user?.uid!==uid)return null;
 djRememberStartResult(uid,idx,row);
 return latest([...(row?[row]:[]),...readLocalAttempts(uid)]);
}
async function loadResults(uid) {
  try {
    const cloud = resultRows(await getDocsFromServer(collection(db,"users",uid,"latestResults")));
    if (state.user?.uid !== uid) return [];
    const missing = groupSetIds(OCT).filter(idx => !cloud.some(row => row.setIdx===idx));
    if (missing.length) {
      const oldResults = collection(db,"users",uid,"results");
      const hasLegacy = await memoRead("has-legacy", () => getDocsFromServer(query(oldResults,limit(1))).then(snap => !snap.empty),djCacheMs("progressMinutes"));
      if (hasLegacy) cloud.push(...(await Promise.all(missing.map(idx => loadSetResult(uid,idx,true)))).filter(Boolean));
    }
    const merged = latestBySet([...cloud,...readLocalAttempts(uid)]);
    saveResultsCache(uid,merged);
    for(const idx of ALL_SET_IDS)djRememberStartResult(uid,idx,merged.find(row=>Number(row.setIdx)===idx)||null);
    return merged;
  } catch (error) {
    console.warn("Could not refresh result history",error);
    return latestBySet([...(loadResultsCache(uid,true)||[]),...readLocalAttempts(uid)]);
  }
}
async function loadPlans() {
  const cacheVersion=djDataVersion(),contentVersion=djContentVersion("plans");
  try {
    const summary=!state.isAdmin?await djReadSmallSummary("plans","plans"):null;
    if(Array.isArray(summary)){savePlansCache(summary,cacheVersion,contentVersion);return summary;}
    const snap = await getDocsFromServer(collection(db, "plans"));
    const plans = [];
    snap.forEach(d => plans.push({ id: d.id, ...d.data() }));
    plans.sort((a, b) => (a.price || 0) - (b.price || 0));
    savePlansCache(plans,cacheVersion,contentVersion);
    return plans;
  } catch { return loadPlansCache(true) || []; }
}
async function loadPlansCached() {
  const cached = loadPlansCache();
  if (cached) return cached;
  return await loadPlans();
}

async function bumpStreak() {
  if(deploymentReadOnly())return;
  if (!state.user || !state.profile) return;
  const streak = state.profile.streak || { count: 0, last: null };
  const last = streak.last ? new Date(streak.last) : null;
  const now = new Date();
  let newCount = streak.count || 0;
  if (!last) newCount = 1;
  else {
    const diff = Math.floor((now - last) / 86400000);
    if (diff === 0) return;
    newCount = diff === 1 ? newCount + 1 : 1;
  }
  try {
    await updateDoc(doc(db, "users", state.user.uid), { streak: { count: newCount, last: now.toISOString() } });
    if (state.profile) state.profile.streak = { count: newCount, last: now.toISOString() };
    saveProfileCache(state.user.uid, state.profile);
  } catch {}
}
async function requestAccess() { navigate("premium"); }
async function requestPremium(planId) { return openPayment(planId); }
async function toggleBookmark(setIdx, secKey, qi) {
  if (!state.user) return;
  const p = state.profile || {};
  const bms = [...(p.bookmarks || [])];
  const activeExam = state.practice || state.exam;
  const qid = activeExam?.sections[activeExam.si]?.questions[activeExam.qi]?.id;
  const idx = bms.findIndex(b => qid&&b.id ? b.id===qid && b.set===setIdx : b.set === setIdx && b.section === secKey && b.qi === qi);
  if (idx >= 0) bms.splice(idx, 1);
  else bms.push({ id:qid||"", set: setIdx, section: secKey, qi, addedAt: Date.now() });
  try {
    await updateDoc(doc(db, "users", state.user.uid), { bookmarks: bms });
    state.profile.bookmarks = bms;
    saveProfileCache(state.user.uid, state.profile);
    loadedViews.delete(`${state.user.uid}:bookmarks`);
    toast(idx >= 0 ? "Bookmark removed" : "Bookmarked ", "ok");
  } catch (e) { toast("Failed: " + e.message, "err"); }
}

/* ============ EXAM STATE PERSIST ============ */
function saveExamState(ex) {
 if(!ex || !state.user)return;
 try{
  const owner=`${state.user.uid}:${ex.attemptId||ex.startedAt}`;
  if(savedSnapshotFor!==owner){
   djSessionStorage.setItem(EXAM_SNAPSHOT_KEY,JSON.stringify({owner,set:ex.set}));savedSnapshotFor=owner;
  }
  djSessionStorage.setItem(EXAM_STATE_KEY,JSON.stringify({uid:state.user.uid,attemptId:ex.attemptId,setIdx:ex.setIdx,startedAt:ex.startedAt,si:ex.si,qi:ex.qi,left:ex.left,maxReachable:ex.maxReachable,
   answers:ex.sections.map(s=>s.questions.map(q=>q.sel??null)),
   played:ex.sections.map(s=>s.questions.map(q=>q.played||0)),
   locked:ex.sections.map(s=>s.questions.map(q=>!!q.locked))}));
 }catch{}
}
function loadExamState(){
 try{
  const raw=djSessionStorage.getItem(EXAM_STATE_KEY);if(!raw)return null;
  const saved=JSON.parse(raw);
  if(!saved.snapshot){const snapshot=JSON.parse(djSessionStorage.getItem(EXAM_SNAPSHOT_KEY)||"null");if(snapshot?.owner===`${saved.uid}:${saved.attemptId||saved.startedAt}`)saved.snapshot=snapshot.set;}
  return saved;
 }catch{return null;}
}
function clearExamState() { savedSnapshotFor="";try {djSessionStorage.removeItem(EXAM_STATE_KEY);djSessionStorage.removeItem(EXAM_SNAPSHOT_KEY);}catch{} }
let djResultInMemory=null;
function saveResult(res) {
 const row={...res,ownerUid:state.user?.uid};djResultInMemory=row;
 try{djSessionStorage.setItem(RESULT_KEY,JSON.stringify(row));return true;}catch{return false;}
}
function loadResult() {
 if(djResultInMemory?.ownerUid===state.user?.uid)return djResultInMemory;
 try{const row=JSON.parse(djSessionStorage.getItem(RESULT_KEY)||"null");return row?.ownerUid===state.user?.uid?row:null;}catch{return null;}
}
function clearResult(){djResultInMemory=null;try{djSessionStorage.removeItem(RESULT_KEY);}catch{}}

/* ============ RENDER ============ */
function render() {
  if(state.screen!=="admin"||adminTab!=="overview"||!state.isAdmin){djOverviewVisit=null;}
  const root = $("app");
  const s = state.screen;
  if(s!=="review"){djReviewContext=null;state.reviewAllowed=null;}
  syncStartupLoader();
  if(state.user&&(state.accountLoadError||!state.authoritativeProfile&&navigator.onLine===false||!state.isAdmin&&experienceSession?.error)){renderSignedInRecovery(root);$("installBanner")?.remove();return;}
  if (!(state.user && !state.isAdmin && securityIsBlocked(state.profile)) && experienceGate(root)) {$("djNotifications")?.setAttribute("hidden","");$("installBanner")?.remove();return;}
  if (s !== "admin" || adminTab !== "security" || !state.isAdmin) securityCloseAdmin();
  if (state.user && !state.isAdmin && securityIsBlocked(state.profile)) {
    $("djNotifications")?.setAttribute("hidden","");$("installBanner")?.remove();
    root.innerHTML = securityBlockedHTML();
    if ($("securityLogout")) $("securityLogout").onclick = logout;
    return;
  }
  if(state.user&&!djTestRouteShown(s)){
    root.innerHTML=topbarHTML()+'<main class="wrap page-space"><button type="button" class="btn btn-ghost" data-go="tests">← All tests</button><div class="card mt-2"><h3>Currently hidden</h3><p class="muted">Choose another feature to continue.</p></div></main>'+bottomNavHTML("tests");
    postRender();bindFastButtons(root);return;
  }
  let html = "";

  if (!state.user) {
    if (s === "signup") html = renderSignup();
    else html = renderLogin();
  } else if (s === "loading") html = renderLoading();
  else if (s === "login" || s === "signup" || s === "home") html = renderHomeScreen();
  else if (s === "tests") html = renderTestsHub();
  else if (s === "ai-tests") html = renderAIList();
  else if (s === "sets") html = renderSets();
  else if (s === "past-sets") html = renderPastSets();
  else if (s === "start") html = renderStart();
  else if (s === "exam") html = renderExam();
  else if (s === "result") html = renderResult();
  else if (s === "review") html = renderReview();
  else if (s === "profile") html = renderProfile();
  else if (s === "premium") html = renderPremium();
  else if (s === "practice") html = renderPractice();
  else if (s === "bookmarks") html = renderBookmarks();
  else if (s === "leaderboard") html = renderLeaderboard();
  else if (s === "admin") html = state.isAdmin ? renderAdmin() : renderHomeScreen();
  else html = renderHomeScreen();

  root.innerHTML = html;
  securityProtect(root);
  postRender();bindMedia();updateInstallBanner();bindFastButtons(root);bindAddedFeatures();updateRenewalNotice();experienceAfterRender();djMountReadDiagnostics();
  void loadRouteData();
}

function topbarHTML() {
  if (!state.user) return "";
  const p = state.profile || {};
  const initial = (p.name || state.user.email || "U")[0].toUpperCase();
  const avatar = p.photoURL
    ? `<img src="${esc(p.photoURL)}" class="avatar" alt="" loading="lazy">`
    : `<div class="avatar">${initial}</div>`;
  return `<div class="topbar"><div class="topbar-inner">
    <div class="logo" data-go="home">${LOGO_SVG}</div>
    <div class="brand" data-go="home"><h1>Dream Japan</h1><p>JFT MOCK TEST</p></div>
    <button class="user-btn" data-go="profile">${avatar}
      <span>${esc(p.name || state.user.email)}</span></button>${state.isAdmin?`<button class="btn btn-ghost btn-sm" id="pendingAdminButton">Requests <b id="pendingAdminCount">${djPendingBadge()}</b></button>`:""}
  </div></div>`;
}
function bottomNavHTML(active) {
  if (!state.user) return "";
  const items = [
    { key:"home", icon:"", label:"Home" },
    { key:"tests", icon:"", label:"Tests" },
    { key:"premium", icon:"", label:"Premium" },
    { key:"profile", icon:"", label:"Profile" }
  ];
  return `<nav class="bottom-nav"><div class="bnav-inner">${items.map(it => `
    <button class="bnav-item ${active === it.key ? "on" : ""}" data-nav="${it.key}">
      <span class="ic">${navIcon(it.key === "tests" ? "sets" : it.key)}</span><span>${it.label}</span>
    </button>`).join("")}</div></nav>`;
}

function renderLoading(){return '<div class="boot-placeholder" aria-busy="true"></div>';}


function renderLogin() {
  return `<div class="login-wrap"><div class="login-card">
    ${djOpenChromeRow()}<div class="login-logo">${LOGO_SVG}</div>
    <div class="dj-auth-eyebrow">DREAM JAPAN · 日本語</div>
    <h1>JFT-Basic Mock Test</h1>
    <p class="sub">Prepare with timed Japanese practice. Build confidence in all four exam sections.</p>
    <div class="dj-auth-benefits"><span>✓ Exam-style practice</span><span>✓ Your progress</span></div><div id="djLoginInstallSlot"></div>
    <button class="gbtn" id="gLogin">
      <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
      Continue with Google
    </button>
    <div class="divider">or</div>
    <div class="field"><label for="loginEmail">Email</label><input type="email" id="loginEmail" autocomplete="username" class="input" placeholder="you@example.com"></div>
    <div class="field"><label for="loginPass">Password</label><input type="password" id="loginPass" autocomplete="current-password" class="input" placeholder="••••••••"></div>
    <button class="btn btn-primary btn-block mt-2" id="emailLogin">Sign In</button>
    <div class="dj-login-help"><button type="button" id="forgotLink" class="dj-forgot-link">Forgot Password?</button></div><div class="dj-login-new"><button type="button" id="signupLink" class="btn btn-block dj-create-account">Create Account <span aria-hidden="true">→</span></button></div>
    <div id="djLoginInstallHelpSlot"></div>
  </div></div>`;
}

function renderSignup() {
  return `<div class="login-wrap"><div class="login-card">
    <div class="login-logo">${LOGO_SVG}</div>
    <h2>Create Account</h2>
    <p class="sub">Join Dream Japan and start practising</p>
    <div class="field"><label>Name</label><input type="text" id="signName" class="input" placeholder="Your name"></div>
    <div class="field"><label>Email</label><input type="email" id="signEmail" class="input" placeholder="you@example.com"></div>
    <div class="field"><label>Password</label><input type="password" id="signPass" class="input" placeholder="6+ characters"></div>
    <div class="field"><label>Confirm Password</label><input type="password" id="signPass2" class="input" placeholder="Re-enter"></div>
    <button class="btn btn-primary btn-block mt-2" id="emailSignup">Create Account</button>
    <div class="login-link">Already have an account? <a id="backLogin">Sign in</a></div>
  </div></div>`;
}

function homeIcon(key) {
  const paths = {
    arrow:'M5 12h14m-6-6 6 6-6 6',
    book:'M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-2H4V4Zm9 3a3 3 0 0 1 3-3h4v15h-4a4 4 0 0 0-3 2',
    chart:'M4 19h16M7 15v-4m5 4V5m5 10V8',
    bookmark:'M6 3h12v18l-6-4-6 4V3Z',
    trophy:'M8 3h8v6a4 4 0 0 1-8 0V3Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v6m-4 2h8',
    crown:'m3 6 5 5 4-7 4 7 5-5-2 14H5L3 6Z',
    calendar:'M5 5h14v16H5V5Zm3-3v6m8-6v6M5 11h14m-10 4h2',
    layers:'m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
    sparkle:'m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z',
    check:'m5 12 4 4L19 6'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]||paths.arrow}"/></svg>`;
}
// Shared browser result cache; computing these statistics performs no network request.
function djProgressStats(){
  const results=latestBySet([...(state.user?loadResultsCache(state.user.uid,true)||[]:[]),...(state.results||[])]);
  const attempts=results.reduce((sum,row)=>sum+(row.attemptCount||1),0);
  const best=results.length?Math.max(...results.map(r=>Number(r.percentage)||0)):null;
  const avg=results.length?Math.round(results.reduce((sum,r)=>sum+(Number(r.percentage)||0),0)/results.length*100)/100:null;
  return {results,attempts,best,avg};
}
function renderHomeScreen() {
  const p = state.profile || {};
  const {results,attempts,best}=djProgressStats();
  const active = !!(p.premium && daysLeft(p.premium.expiry) > 0);
  const hasAccess = active || state.isAdmin;
  const streak = Number(p.streak?.count) || 0;
  return `<div class="home-shell dj-home-v2">${topbarHTML()}<main class="home-main">
    ${djOpenChromeRow()}
    <header class="home-intro dj-hero dj-unified-hero"><div class="dj-hero-top"><div class="dj-hero-copy"><p class="home-kicker">JFT-BASIC</p><h2>One Step Closer to Japan.</h2><p class="dj-hero-detail">Practice today. Pass with confidence.</p></div><span class="home-member ${hasAccess ? "is-premium" : ""}">${homeIcon(hasAccess ? "crown" : "book")}${state.isAdmin ? "Admin access" : active ? "Premium member" : "Student account"}</span></div>
    <section class="home-quick-stats dj-hero-stats" aria-label="Your practice overview"><div><span class="home-stat-icon">${homeIcon("layers")}</span><p><strong>${results.length}<small> / ${ALL_SET_IDS.length}</small></strong><span>Sets Completed</span></p></div><div><span class="home-stat-icon">${homeIcon("book")}</span><p><strong>${attempts}</strong><span>Total Attempts</span></p></div><div><span class="home-stat-icon">${homeIcon("trophy")}</span><p><strong>${best === null ? "—" : best + "%"}</strong><span>Best Score</span></p></div><button type="button" class="home-stats-refresh" id="refreshHomeStats" aria-label="Refresh stats" title="Saved stats appear immediately. Refresh to check the cloud.">↻</button></section>
    </header>
    <section class="home-tests" aria-labelledby="homeTestsTitle"><div class="home-section-title"><div><p class="dj-section-kicker">PRACTICE LIBRARY</p><h3 id="homeTestsTitle">Choose your mock test</h3></div></div><div class="home-collections">
      ${djIsTestShown(DEC)?`<button type="button" class="home-series-button" id="upcomingMockButton"><span class="home-collection-icon">${homeIcon("calendar")}</span><span class="home-collection-copy"><strong>December – January Mock Test</strong><small>Latest official-pattern series</small></span><span class="home-collection-end">${seriesStatus(DEC)}<span class="home-collection-arrow">${homeIcon("arrow")}</span></span></button>`:""}
      ${djIsTestShown(OCT)?`<button type="button" class="home-series-button" data-go="sets"><span class="home-collection-icon">${homeIcon("book")}</span><span class="home-collection-copy"><strong>October – November Mock Test</strong><small>Full-length practice series</small></span><span class="home-collection-end">${seriesStatus(OCT)}<span class="home-collection-arrow">${homeIcon("arrow")}</span></span></button>`:""}
      ${djIsTestShown("past")?`<button type="button" class="home-series-button" data-go="past-sets"><span class="home-collection-icon">${homeIcon("layers")}</span><span class="home-collection-copy"><strong>Past Mock Tests</strong></span><span class="home-collection-end"><span class="home-status home-status-library">Explore sets</span><span class="home-collection-arrow">${homeIcon("arrow")}</span></span></button>`:""}
      ${djIsTestShown("sample")?`<button type="button" class="home-series-button" data-open-jft-guide="mocks"><span class="home-collection-icon">${homeIcon("layers")}</span><span class="home-collection-copy"><strong>Sample Mock Test</strong><small>7 full-length practice tests</small></span><span class="home-collection-end"><span class="home-status home-status-library">7 sets</span><span class="home-collection-arrow">${homeIcon("arrow")}</span></span></button>`:""}
      ${djIsTestShown("guide")?`<button type="button" class="home-series-button" data-open-jft-guide><span class="home-collection-icon">${homeIcon("book")}</span><span class="home-collection-copy"><strong>JFT-Basic Guide Book</strong></span><span class="home-collection-end"><span class="home-status home-status-library">Study guide</span><span class="home-collection-arrow">${homeIcon("arrow")}</span></span></button>`:""}
    </div></section>
    <section class="home-progress-cta" aria-labelledby="homeProgressTitle"><div class="home-progress-mark">${homeIcon("chart")}</div><div class="home-progress-copy"><h3 id="homeProgressTitle">Your progress</h3><p>Results, weak areas &amp; tips.</p></div><button type="button" class="home-progress-button" id="homeProgressButton">View progress${homeIcon("arrow")}</button></section>
    <section class="home-toolkit" aria-labelledby="homeToolkitTitle"><div class="home-section-title"><div><h3 id="homeToolkitTitle">Quick access</h3></div>${streak > 0 ? `<span class="home-streak">${streak}-day streak</span>` : ""}</div><div class="home-tools-grid">${[
      ...(state.isAdmin?[["admin","chart","Admin Dashboard","Manage students and settings"]]:[]),
      ["practice","book","Quick practice","Focus on one skill"],
      ["bookmarks","bookmark","Bookmarks",`${(p.bookmarks || []).length} saved questions`],
      ["leaderboard","trophy","Leaderboard","See how you compare"],
      ["premium","crown","Premium",active ? `${daysLeft(p.premium.expiry)} days remaining` : "Explore premium plans"]
    ].filter(([go])=>(go!=="practice"&&go!=="leaderboard")||djIsTestShown(go)).map(([go,icon,title,description])=>`<button type="button" class="home-tool" data-go="${go}"><span class="home-tool-icon">${homeIcon(icon)}</span><span class="home-tool-copy"><strong>${title}</strong><span>${description}</span></span><span class="home-tool-arrow">${homeIcon("arrow")}</span></button>`).join("")}</div></section>
    ${!hasAccess ? `<aside class="home-access"><span class="home-access-icon">${homeIcon("crown")}</span><div><h3>Unlock Premium</h3><p>All mock tests &amp; practice.</p></div><div class="home-access-actions"><button type="button" class="btn btn-prem btn-sm" data-go="premium">View plans${homeIcon("arrow")}</button><button type="button" class="home-text-button" id="reqAccessBtn">Request access</button></div></aside>` : ""}

  </main>${bottomNavHTML("home")}</div>`;
}


/* Previous Google Forms: separate from the premium Firestore question bank. */
const PAST_SETS = [
  [1,"KOUEN","https://forms.gle/84UAEy8fbNk2L4F38"],
  [2,"TOIRE","https://forms.gle/oGivZzEUkubeyX4TA"],
  [3,"CHICHI","https://forms.gle/GdpnBd9xjJmskvFa6"],
  [4,"BASU","https://forms.gle/fxeDNxuMP4Npuy7YA"],
  [5,"JITENSHA","https://forms.gle/T8B7xjDQLx78tdjV8"],
  [6,"TANA","https://forms.gle/j8wn5T7soFx6nhmt8"],
  [7,"KAGI","https://forms.gle/MCxEogDjeP35Wbqu9"],
  [10,"SARADA","https://forms.gle/6AXNWdoCakJ6dUiN8"],
  [11,"BASU","https://forms.gle/EtRoXF9wNcBYWTLG6"],
  [12,"CHICHI","https://forms.gle/QS72Eu13JQvZPhdm9"]
];
function renderPastSets(){
 const s=experienceSession,sets=(s?.past||[]).filter(x=>x.isPublished);
 const forms=PAST_SETS.filter(([sourceNumber])=>djIsTestShown("past")&&djIsTestShown(djGoogleFormVisibilityKey(sourceNumber)));
 let imported=sets.map(set=>'<button class="set-card" data-past-start="'+esc(set.id)+'"><span class="set-kana">P</span><span class="set-info"><strong>'+esc(set.name)+'</strong><em>'+set.duration+' min</em></span><span class="badge badge-info">'+(set.access==='free'?'Free':'Premium')+'</span></button>').join('');
 // No misleading placeholder when no imported sets have been published;
 // retain the pending state, failure text and explicit retry button.
 if(!sets.length&&!s?.pastLoaded)imported+='<p class="muted">'+esc(s?.pastError||'Loading…')+'</p>';
 const googleForms=forms.length?'<section class="mt-3"><h3>Previous Google Forms</h3>'+(hasPremium()?'<div class="past-password"><p>Form password</p><div class="past-password-value"><code>myreservasi</code><button id="copyPastPassword" type="button">Copy Password</button></div></div><div class="past-grid">'+forms.map(([,name,url],index)=>'<a class="past-set" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><span class="past-set-number">SET '+(index+1)+'</span><strong>'+esc(name)+'</strong><span>Open form ↗</span></a>').join('')+'</div><p class="past-note">Forms open in a new tab.</p>':'<p class="muted">Premium members can open the previous Google Forms.</p><button class="btn btn-prem" data-go="premium">View premium</button>')+'</section>':'';
 return topbarHTML()+'<main class="wrap past-page"><button class="past-back" data-go="tests">← Tests</button><section class="past-hero"><h2>Past Mock Tests</h2><p>Practise previous mock-test questions.</p></section><section><h3 class="mt-2 mb-2">Mock test sets</h3>'+imported+'<button class="btn btn-ghost" id="retryPastList">Refresh sets</button></section>'+googleForms+'</main>'+bottomNavHTML('tests');
}

function renderSets() {
  const group = studentGroup();
  if(!djHydrateCatalogDisplay()&&!Object.keys(catalog.sets||{}).length)return topbarHTML()+'<main class="wrap page-space"><button class="btn btn-ghost btn-sm" data-go="home">← Back</button><h2>'+esc(GROUPS[group].label)+' Mock Tests</h2><p class="muted" role="status">Loading saved sets…</p></main>'+bottomNavHTML("tests");
  return `${topbarHTML()}<div class="wrap" style="padding-top:16px;padding-bottom:80px">
    <button class="btn btn-ghost btn-sm mb-2" data-go="home">← Back</button>
    <h2 class="mb-2">${GROUPS[group].label} Mock Tests</h2>
    <div class="field"><label for="mockGroup">Mock test group</label><select id="mockGroup" class="input">${GROUP_IDS.filter(g=>djIsTestShown(g)).map(g=>`<option value="${g}" ${g===group?"selected":""}>${GROUPS[g].label}</option>`).join("")}</select></div>
    ${groupSets(group).filter(set=>!set.deleted&&djOriginalShown(set.idx)).map(set => `
      <button type="button" class="set-card mock-set-card" data-set="${set.idx-1}">
        <span class="set-kana">${set.kana}</span>
        <span class="set-info">
          <small>SET ${set.number}</small><strong>${esc(set.name)}</strong>
          <em>${set.questionCount == null ? "" : `${set.questionCount} questions · `}${set.duration} min</em>
        </span>
        ${set.isPublished ? `<span class="badge ${set.access === "free" ? "badge-success" : "badge-prem"}">${set.access === "free" ? "Free" : "Premium"}</span>` : '<span class="badge badge-info">Coming Soon</span>'}
      </button>`).join("")}
  </div>${bottomNavHTML("tests")}`;
}
function passageHTML(value){
 const template=document.createElement("template");template.innerHTML=String(value||"");
 const tags=new Set("P BR DIV SPAN B STRONG I EM U S MARK SMALL SUB SUP RUBY RT RP UL OL LI BLOCKQUOTE TABLE THEAD TBODY TR TH TD H3 H4 FONT".split(" "));
 const properties=new Set(["color","background-color","font-weight","font-style","text-decoration","text-decoration-line","text-align","font-size"]);
 function clean(parent){for(const node of [...parent.childNodes]){
  if(node.nodeType===8){node.remove();continue;}if(node.nodeType!==1)continue;
  if(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","SVG","MATH","TEMPLATE"].includes(node.tagName)){node.remove();continue;}
  clean(node);
  if(!tags.has(node.tagName)){node.replaceWith(...node.childNodes);continue;}
  const styles=[];for(const property of properties){const v=node.style.getPropertyValue(property);if(v && !/url|expression|var\(/i.test(v) && (property!=="font-size" || /^(?:\d{1,2}(?:\.\d+)?(?:px|pt)|[12](?:\.\d+)?em|small|medium|large)$/.test(v)))styles.push([property,v]);}
  const color=node.tagName==="FONT"?node.getAttribute("color"):null;
  const spans=["TH","TD"].includes(node.tagName)?["colspan","rowspan"].map(name=>[name,node.getAttribute(name)]).filter(([,v])=>/^[1-9]\d?$/.test(v||"")&&Number(v)<=20):[];
  for(const a of [...node.attributes])node.removeAttribute(a.name);
  for(const [name,v] of spans)node.setAttribute(name,v);
  for(const [property,v] of styles)node.style.setProperty(property,v);
  if(color && CSS.supports("color",color))node.style.color=color;
 }}clean(template.content);return template.innerHTML;
}
const djFuriganaPattern=/((?:[0-9０-９]+[かカケヶヵ箇])?[おご]?[\p{Script=Han}々〆ヶ0-9０-９]+)([ \t]*(?:\r?\n[ \t]*)?)(・?[ \t]*)(?:\(([ぁ-ゖァ-ヺー \t]+)\)|（([ぁ-ゖァ-ヺー \t]+)）)/gu;
function djConvertFuriganaText(text){
 let count=0;
 const out=String(text).replace(djFuriganaPattern,(all,raw,space,dot,read1,read2,offset,whole)=>{
   let reading=(read1||read2).replace(/[ \t]/g,"");
   let base=raw,prefix="";
   // An explicit counter-only reading must cover only the counter, not the numeral.
   const counterOnly={
      "円":["えん"],"時":["じ"],"分":["ふん","ぷん"],"秒":["びょう"],
      "日":["にち","ひ"],"月":["がつ","げつ","つき"],"年":["ねん","とし"],
      "階":["かい","がい"],"枚":["まい"],"冊":["さつ"],"本":["ほん","ぼん","ぽん"],
      "人":["にん","ひと"],"個":["こ"],"台":["だい"],"回":["かい"],"番":["ばん"],
      "番線":["ばんせん"],"週間":["しゅうかん"],"週間分":["しゅうかんぶん"],
      "月分":["げつぶん"],"日分":["にちぶん","ひぶん"],"歳":["さい"],
      "万":["まん"],"千":["せん"],"百":["ひゃく","びゃく","ぴゃく"],
      "時間":["じかん"],"ヶ月":["かげつ"],"か月":["かげつ"],"カ月":["かげつ"],
      "種類":["しゅるい"],"倍":["ばい"],"度":["ど"],"点":["てん"]
   };
   const numeric=base.match(/^([0-9０-９]+)(.+)$/u);
   if(numeric && counterOnly[numeric[2]]?.includes(reading)){
      prefix=numeric[1];base=numeric[2];
   }

   // A numeric-only or kana-only label is not a kanji reading.
   if(!/[\p{Script=Han}々〆ヶ]/u.test(base))return all;
   if(/^[おご]/u.test(base)&&!reading.startsWith(base[0])){prefix=base[0];base=base.slice(1);}
   count++;
   return prefix+"<ruby>"+base+"<rt>"+reading+"</rt></ruby>"+(dot.includes("・")?"・":"");
 });
 return {value:out,count};
}
function djConvertFuriganaMarkup(value){
 let depth=0,count=0;
 const parts=String(value).split(/(<(?:!--[\s\S]*?--|(?:[^>"']|"[^"]*"|'[^']*')*)>)/g);
 const result=parts.map(part=>{
   if(part.startsWith("<")&&part.endsWith(">")){
     if(/^<ruby(?:\s|>)/i.test(part))depth++;
     if(/^<\/ruby\s*>/i.test(part))depth=Math.max(0,depth-1);
     return part;
   }
   if(depth)return part;
   const c=djConvertFuriganaText(part);count+=c.count;return c.value;
 }).join("");
 return {value:result,count};
}

// Presentation only. Do not mutate stored questions, results, audio, cache or import data.
function djFuriganaPlain(value){return djConvertFuriganaMarkup(esc(value)).value;}
function djFuriganaPassage(value){return djConvertFuriganaMarkup(passageHTML(value)).value;}
// Preserve the existing HTML allow-list; render Furigana only in the question display.
function questionHTML(value){
 const text=String(value??"");
 return /<\/?[a-z][^>]*>/i.test(text)?djFuriganaPassage(text):djFuriganaPlain(text);
}
function questionActions(){const sourceExam=state.practice||state.exam;if(sourceExam?.sections[sourceExam.si]?.questions[sourceExam.qi]?.extraBankId)return `<div class="question-actions"><button type="button" class="question-tool" data-report>⚑ Report</button></div>`;if(state.exam?.set?.idx>12)return `<div class="question-actions"><button type="button" class="question-tool" data-report>⚑ Report</button></div>`;return `<div class="question-actions"><button type="button" class="question-tool" data-report>⚑ Report</button><button type="button" class="question-tool" data-bookmark="current">Bookmark</button></div>`;}
function showPreparing(title,detail){modal(title,`<div class="preparing-panel" role="status" aria-live="polite"><div class="prep-orbit"><span><img class="app-brand-image" src="./icons/icon-512.png" alt="Dream Japan"></span></div><p>${esc(detail)}</p><div class="prep-track"><i></i></div><small>Please wait a moment</small></div>`,[]);}
function sectionPercent(section){const items=section.items||[];return items.length?Math.round(items.filter(it=>it.yourAns!=null&&it.yourAns===it.correctAns).length/items.length*100):0;}

function attemptHistory(set) {
  const latest = state.results.find(row => Number(row.setIdx) === set.idx);
  if (!latest) return "";
  const count = latest.attemptCount || 1;
  return `<button type="button" class="latest-attempt" data-attempt="${esc(latest.attemptId || latest.id)}">
    <span class="latest-attempt-icon">${actionIcon("history")}</span>
    <span class="latest-attempt-copy"><strong>Latest attempt</strong>
      <small>${Math.round(latest.score)} / ${latest.maxScore || 250} · ${latest.percentage}% · ${fmtDate(latest.submittedAt)}</small></span>
    <span class="latest-attempt-count">${count} ${count === 1 ? "attempt" : "attempts"}</span>
    <span aria-hidden="true" class="action-chevron">›</span>
  </button>`;
}
function renderStart() {
const idx = Number(state.params.set || 0) + 1;
  if (!defaultSets[idx]) return renderSets();
  const set = setMeta(idx);
  if (!set.isPublished) return `${topbarHTML()}<main class="wrap page-space"><div class="card"><h2>Coming Soon!</h2><p>This mock test will be available soon. Please stay tuned.</p><button class="btn btn-ghost mt-2" id="backToGroup">Back to Sets</button></div></main>`;
  const hasAccess = canUseSet(idx);
  if (!hasAccess) {
    return `${topbarHTML()}<div class="wrap" style="padding-top:16px">
      <button class="btn btn-ghost btn-sm mb-2" id="backToGroup">← Back</button>
      <div class="card center">
        <div style="font-size:48px;margin-bottom:12px"></div>
        <h2>Access Required</h2>
        <p class="muted mt-1 mb-3">Premium is needed to start exams.</p>
        <button class="btn btn-primary btn-block mb-1" data-go="premium">View Plans</button>
        
      </div>
    </div>`;
  }

  return `${topbarHTML()}<div class="wrap" style="padding-top:16px;padding-bottom:40px">
    <button class="btn btn-ghost btn-sm mb-2" id="backToGroup">← Back</button>
    <div class="card card-lg exam-start-card">
      <div class="exam-set-symbol" style="width:70px;height:70px;border-radius:50%;background:var(--grad);color:#fff;
        display:grid;place-items:center;font-size:32px;font-weight:800;margin:0 auto 16px">${set.kana}</div>
      <h2 class="center">${esc(set.name)}</h2>
      <p class="center muted mt-1" style="font-size:11px;letter-spacing:1.2px;font-weight:800;color:var(--purple)">JFT-BASIC PRACTICE MOCK TEST</p>
      <div class="grid-2 mt-3 mb-3 exam-start-metrics">
        <div class="center" style="background:var(--bg);border-radius:12px;padding:14px">
          <div style="font-size:22px;font-weight:900">${set.questionCount ?? "—"}</div><div class="muted small">Questions</div></div>
        <div class="center" style="background:var(--bg);border-radius:12px;padding:14px">
          <div style="font-size:22px;font-weight:900">${set.totalMarks}</div><div class="muted small">Total Marks</div></div>
        <div class="center" style="background:var(--bg);border-radius:12px;padding:14px">
          <div style="font-size:22px;font-weight:900">${set.duration}</div><div class="muted small">Minutes</div></div>
        <div class="center" style="background:var(--bg);border-radius:12px;padding:14px">
          <div style="font-size:22px;font-weight:900">${set.passMarks}</div><div class="muted small">Pass Mark</div></div>
      </div>
      ${attemptHistory(set)}
      <section class="exam-rules dj-static-exam-rules" aria-labelledby="djExamRulesTitle"><h3 id="djExamRulesTitle">Exam Rules</h3>
      <ol class="muted" style="padding-left:18px;font-size:12.5px;line-height:1.7">
        <li>Once you finish a section you cannot return to it</li>
        <li>Timer auto-submits the exam at 00:00</li>
        <li>Answer each question before moving forward</li>
        <li>Audio can be replayed ${MAX_PLAYS} times per question</li>
        <li>Pass mark: ${set.passMarks} / ${set.totalMarks}</li>
        <li>Your progress is saved if you refresh the page</li>
      </ol></section>
      <label class="flex" style="background:var(--bg);padding:12px;border-radius:10px;cursor:pointer">
        <input type="checkbox" id="agree" style="width:18px;height:18px;accent-color:var(--purple)">
        <span style="font-size:12.5px;font-weight:600">I understand the rules and am ready</span>
      </label>
      <button class="btn btn-primary btn-block mt-2" id="startBtn" disabled>${state.results.some(r=>Number(r.setIdx)===set.idx)?"RETAKE EXAM":"START EXAM"}</button>
    </div>
  </div>`;
}

function renderExam() {
  if (!state.exam) {
    const saved = loadExamState();
    if (saved) {
      setTimeout(() => resumeExamFromSaved(saved), 0);
      return renderLoading();
    }
    setTimeout(() => replaceNavigate("sets"), 10);
    return renderLoading();
  }
  const ex = state.exam;
  const sec = ex.sections[ex.si];
  const q = sec.questions[ex.qi];
  const isLastQ = ex.qi === sec.questions.length - 1;
  const isLastSec = ex.si === ex.sections.length - 1;
  const nextLabel = isLastQ ? (isLastSec ? "Submit Exam " : "Finish Section →") : "Next →";

  const mediaHTML = mediaMarkup(q);

  const optsHTML = q.o.slice(0, q.o[3] ? 4 : 3).map((t, i) => `
    <button class="opt ${q.sel === i ? "sel" : ""}" data-opt="${i}" aria-pressed="${q.sel===i}">
      <div class="opt-ltr">${"ABCD"[i]}</div>
      <div class="opt-tx">${djFuriganaPlain(t)}</div>
    </button>`).join("");

  return `<div class="exam-bar"><div class="exam-bar-inner">
    <button class="xback" id="leaveBtn" aria-label="Leave test"></button>
    <div class="exam-info">
      <b>${ex.set.idx<=12?`Set ${ex.set.number} · `:""}${esc(ex.set.name)}</b>
      <span>Section ${ex.si + 1} of ${ex.sections.length} — ${esc(sec.name)}</span>
    </div>
    <div class="timer ${ex.left <= 600 ? "low" : ""}" id="timerDisplay">
   <span>${pad(Math.floor(Math.ceil(ex.left) / 60))}:${pad(Math.ceil(ex.left) % 60)}</span></div>
  </div></div>
  <div class="wrap" style="padding-bottom:40px">
    <div class="steps">${ex.sections.map((s, i) =>
      `<div class="step ${i === ex.si ? "cur" : i < ex.si ? "done" : ""}">${s.short}</div>`).join("")}</div>
    <div class="progress-bar"><i id="progressFill" style="width:${(ex.answeredCount / sec.questions.length) * 100}%"></i></div>
    <div class="palette">${sec.questions.map((qq, i) => {
      const disabled = i > ex.maxReachable || qq.locked;
      return `<button class="pal-btn ${qq.sel !== undefined ? "ans" : ""} ${i === ex.qi ? "cur" : ""}"
        ${disabled ? "disabled" : ""} data-jump="${i}">${i + 1}</button>`;
    }).join("")}</div>
    <div class="q-card">
      <div class="q-meta">
        <span class="q-num">Q ${ex.qi + 1} of ${sec.questions.length}</span>
        <span class="q-tag">${esc(sec.short)}</span>
      </div>
      <div class="q-text">${questionHTML(q.q)}</div>
      ${q.p ? `<div class="passage">${djFuriganaPassage(q.p)}</div>` : ""}
      ${mediaHTML}
      <div class="opts" id="opts">${optsHTML}</div>${questionActions()}
    </div>
    <div class="exam-nav">
      <button class="btn btn-ghost" id="prevBtn" ${ex.qi === 0 ? "disabled" : ""}>← Previous</button>
      <button class="btn btn-primary" id="nextBtn" ${q.sel === undefined ? "disabled" : ""}>${nextLabel}</button>
    </div>
  </div>`;
}

function djPracticeReference(score,maximum){
 const raw=Number(score),max=Number(maximum);
 if(!Number.isFinite(raw)||!Number.isFinite(max)||max<=0)return null;
 const value=Math.max(0,Math.min(250,Math.round(raw/max*250)));
 const band=value>=200?'A2.2':value>=175?'A2.1':value>=145?'A1':'Below A1';
 return {value,band,marker:Math.max(0,Math.min(100,(value-10)/240*100)),belowRange:value<10};
}
function djResultSectionPercentage(section){
 const items=section.items||[];
 if(!items.length||items.some(x=>x.correctAns===undefined||x.correctAns===null))return null;
 return Math.round(items.filter(x=>x.yourAns!=null&&x.yourAns===x.correctAns).length/items.length*100);
}
function djAssessmentSheet({score,maxScore,reference,band,sections,name='',email='',note='',targetReached=null,metrics=[]}){
 const e=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const levels=[{at:10,label:''},{at:145,label:'A1'},{at:175,label:'A2.1'},{at:200,label:'A2.2 (A2)'},{at:250,label:''}];
 const pos=n=>Math.min(100,Math.max(0,(n-10)/240*100));
 const names=[['文字と語彙','Script and Vocabulary'],['会話と表現','Conversation and Expression'],['聴解','Listening Comprehension'],['読解','Reading Comprehension']];
 const ref=Number.isFinite(reference)?reference:null;
 return `<section class="dj-assess-sheet" aria-label="Dream Japan Mock Test Result">
 <header class="dj-assess-simple-header"><h2>Dream Japan Mock Test</h2>${name||email?`<div class="dj-assess-identity">${name?`<span><b>Name:</b> ${e(name)}</span>`:""}${email?`<span><b>Email:</b> ${e(email)}</span>`:""}</div>`:""}<h3 class="dj-assess-summary-heading">Result Summary</h3><div class="dj-assess-top-summary"><div><span>Score</span><strong>${e(score)}<small> / ${e(maxScore)}</small></strong></div><div><span>Assessment</span><strong>${e(band==="Below A1"?"* Below A1":band==="A2.2"?"A2.2 (A2)":band||"—")}</strong></div><div class="dj-assess-status ${targetReached===true?'is-pass':targetReached===false?'is-fail':''}"><span>Mock status</span><strong>${targetReached===true?'PASS':targetReached===false?'FAIL':'Not assessed'}</strong></div></div>${metrics.length?`<div class="dj-assess-metrics">${metrics.map(([label,value,tone])=>`<div><span>${e(label)}</span><strong class="${tone==='g'?'g':tone==='r'?'r':''}">${e(value)}</strong></div>`).join('')}</div>`:""}</header>
 <section class="dj-assess-results">
 <div class="dj-assess-summary"><div><div class="dj-assess-score-row"><div><b lang="ja">総合得点：</b><span>Total Score</span></div><strong>${e(score)}<small> / ${e(maxScore)}</small></strong></div><div class="dj-assess-score-row"><div><b lang="ja">判定結果：</b><span>Assessment Results</span></div><strong>${e(band==='Below A1'?'＊':band==='A2.2'?'A2.2 (A2)':band||'—')}</strong></div></div><div class="dj-assess-thresholds"><b>得点範囲：10–250</b><span>Official reference range</span><b>判定基準点　A1: 145, A2.1: 175, A2.2 (A2): 200</b><span>Reference thresholds</span>${targetReached!==null?`<small>${targetReached?'A2 target reached in this practice':'Below the practice target'}</small>`:''}</div></div>
 ${ref!==null?`<div class="dj-assess-scale" role="img" aria-label="Practice reference score ${ref} of 250; reference thresholds 145, 175 and 200"><div class="dj-assess-gradient"></div>${levels.map(t=>`<i class="dj-assess-tick" style="left:${pos(t.at)}%"></i><span class="dj-assess-tick-label" style="left:${pos(t.at)}%">${t.at}<b>${t.label}</b></span>`).join('')}<div class="dj-assess-marker" style="left:${pos(ref)}%"><span>${ref}</span><i></i></div></div>`:''}
 <h3 class="dj-assess-section-title" lang="ja">セクション毎の正答率：</h3><p class="dj-assess-section-subtitle">The percentage of correct answers for each section</p>
 ${names.map(([jp,en],i)=>{const row=sections[i]||{},p=Number.isFinite(row.percent)?Math.max(0,Math.min(100,row.percent)):null;return `<div class="dj-assess-section"><div><b lang="ja">${jp}</b><span>${en}</span>${row.note?`<small>${e(row.note)}</small>`:''}</div><div class="dj-assess-section-bar" role="img" aria-label="${en}: ${p===null?'unavailable':p+' percent correct'}">${p===null?'<span class="dj-assess-na">—</span>':`<div class="dj-assess-section-marker" style="left:${p}%"><span>${p}%</span><i></i></div>`}</div></div>`}).join('')}
 </section>
 <p class="dj-assess-disclaimer">Practice score only; not an official JFT scaled score, assessment or certificate. ${e(note)} <a href="https://www.jpf.go.jp/jft-basic/e/about/" target="_blank" rel="noopener">Official score information</a>.</p>
 </section>`;
}
function renderResult() {
  const r = loadResult();
  if (!r) return renderHomeScreen();
  const target = r.passMarks ?? 200;
  const maximum = r.maxScore || 250;
  const pass = r.score >= target;
  const pct = r.percentage;
  const ref=djPracticeReference(r.score,maximum);
  return `${topbarHTML()}<div class="wrap dj-result-wrap" style="padding:16px 0 40px">
    ${history.state?.djParent==="start"||history.state?.djParent==="home"?'<button type="button" id="djResultBack" class="btn btn-ghost btn-sm mb-2">← Back</button>':""}
    ${djAssessmentSheet({score:Math.round(r.score),maxScore:maximum,reference:ref?.value,band:ref?.band,sections:(r.sections||[]).map(s=>({percent:djResultSectionPercentage(s)})),name:state.profile?.name||state.user?.displayName||"Student",email:state.user?.email||state.profile?.email||"",targetReached:pass,metrics:[["Correct",r.correct,"g"],["Wrong",r.wrong,"r"],["Skipped",r.unanswered],["Percent",pct+"%"],["Time used",audioClock(r.timeUsed)],["Attempts",r.attemptCount||1]],note:maximum!==250?"Reference scale normalized to 250 points.":ref?.belowRange?"Raw mock score below official reference range.":""})}
    ${r.cloudSaved===false?`<p class="muted small">Saved on this browser. Cloud saving is pending.</p><button id="retryCloud" class="btn btn-ghost btn-sm">Retry cloud save</button>`:""}
    <div class="grid-2 mt-2">
      <button class="btn btn-ghost" data-review="all">All Answers</button>
      <button class="btn btn-ghost" data-review="wrong">Wrong Only</button>
    </div>
    <button class="btn btn-teal btn-block mt-1" id="shareBtn"> Share Result</button>
    <button class="btn btn-primary btn-block mt-1" id="retryBtn">Try Again</button>
    <button class="btn btn-ghost btn-block mt-1" data-go="sets">Back to Sets</button>
  </div>`;
}

var djReviewContext=null;
function djReviewContextValid(result){
 const ctx=djReviewContext;
 if(!result||!ctx||ctx.uid!==state.user?.uid||ctx.generation!==authGeneration||ctx.attemptId!==result.attemptId||Date.now()<ctx.at||Date.now()-ctx.at>=15*60000||ctx.questions!==djContentVersion("questions")||ctx.visibility!==djContentVersion("visibility")||state.reviewAllowed!==result.attemptId)return false;
 return state.isAdmin||state.authoritativeProfile&&state.profile?.status==="active"&&!securityIsBlocked(state.profile)&&(!ctx.premium||hasPremium())&&(result.setIdx>12||(visibleSet(result.setIdx)&&djOriginalShown(result.setIdx)&&canUseSet(result.setIdx)));
}
async function openResultReview(filter) {
  const result = loadResult();
  if (!result) return;
  const uid = requireSession(),generation=authGeneration,questions=djContentVersion("questions"),visibility=djContentVersion("visibility");
  if(state.screen==="review"&&djReviewContextValid(result)){navigate("review",{filter});return;}
  state.reviewAllowed=null;djReviewContext=null;
  try {
    if (result.setIdx <= 12 && !await ensureSetAccess(result.setIdx)) return;
    if (result.setIdx > 12) await rebuildExtraReview(result);
    if (!result.sections?.some(section => section.items?.some(item => typeof item.q === "string")) && result.savedAt) {
      const snap = await memoRead(`review:${result.attemptId}`, () =>
        getDocFromServer(doc(db,"users",uid,"resultReviews",setKey(result.setIdx))), 30000);
      if (snap.data()?.attemptId === result.attemptId) result.sections = snap.data().sections;
    }
    if (state.user?.uid !== uid||authGeneration!==generation||questions!==djContentVersion("questions")||visibility!==djContentVersion("visibility")||loadResult()?.attemptId!==result.attemptId) return;
    if (!result.sections?.some(section => section.items?.some(item => typeof item.q === "string"))) {
      return toast("Detailed answers are unavailable for this attempt.", "warn");
    }
    saveResult(result);
    state.reviewAllowed = result.attemptId;
    djReviewContext={uid,generation,attemptId:result.attemptId,at:Date.now(),questions,visibility,premium:result.setIdx<=12?(setMeta(result.setIdx).access!=="free"||groupFor(result.setIdx)===OCT&&!catalog.legacySplit):hasPremium()};
    if(djReviewContextValid(result))navigate("review",{filter});
  } catch (error) {toast(error.message,"err");}
}

function renderReview() {
  const r = loadResult();
  const filter = state.params.filter || "all";
  if (!r) return renderHomeScreen();
  if (!djReviewContextValid(r)) return renderResult();
  return `${topbarHTML()}<div class="wrap" style="padding:16px 0 40px">
    <button class="btn btn-ghost btn-sm mb-2" data-go="result">← Back</button>
    <div class="flex-between mb-2">
      <h2>Answer Review</h2>
      <div class="flex" style="gap:6px">
        <button class="btn btn-sm ${filter === "all" ? "btn-primary" : "btn-ghost"}" data-review="all">All</button>
        <button class="btn btn-sm ${filter === "correct" ? "btn-primary" : "btn-ghost"}" data-review="correct">Right</button>
        <button class="btn btn-sm ${filter === "wrong" ? "btn-primary" : "btn-ghost"}" data-review="wrong">Wrong</button>
      </div>
    </div>
    ${r.sections.map(s => {
      const items = (s.items || []).filter(it => filter === "all" || (filter === "correct" ? it.yourAns != null && it.yourAns === it.correctAns : it.yourAns !== it.correctAns));
      if (!items.length) return "";
      return `<h3 class="mt-2 mb-1" style="color:var(--purple);font-size:12px;letter-spacing:.8px;text-transform:uppercase">${esc(s.name)}</h3>
        ${items.map(it => `
          <div class="card q-card mb-1" data-dj-set="${Number(r.setIdx)}" data-dj-question="${esc(SECTIONS.find(section=>section.short===s.short)?.key || "")}:${Number(it.idx)+1}" style="border-left:4px solid ${it.yourAns === it.correctAns ? "var(--green)" : "var(--red)"}">
            <div style="font-size:11px;font-weight:800;color:var(--muted);margin-bottom:6px">Q${it.idx + 1}${it.yourAns == null ? " · not answered" : ""}</div>
            <div class="q-text">${questionHTML(it.q)}</div>${it.p ? `<div class="passage">${djFuriganaPassage(it.p)}</div>` : ""}
            ${it.img ? `<img src="${esc(it.img)}" loading="lazy" style="width:100%;border-radius:10px;margin-bottom:8px" onerror="this.style.display='none'">` : ""}
            ${it.au && !it.au.startsWith("tts:") ? nativeAudioMarkup(it.au) : ""}
            
            ${(it.o || []).map((txt, i) => {
              if (i === 3 && !txt) return "";
              const isC = i === it.correctAns, isY = i === it.yourAns;
              const style = isC ? "background:#d1fae5;border-color:var(--green)" : (isY && !isC ? "background:#fee2e2;border-color:var(--red)" : "");
              return `<div style="padding:9px 11px;border:1px solid var(--border);border-radius:9px;margin-top:6px;font-size:12.5px;${style}">
                ${"ABCD"[i]}. ${djFuriganaPlain(txt)} ${isC ? " Correct" : ""} ${isY && !isC ? " Your answer" : ""}</div>`;
            }).join("")}
            ${it.explanation ? `<p class="muted small mt-2">${djFuriganaPlain(it.explanation)}</p>` : ""}
          </div>`).join("")}`;
    }).join("")}
  </div>`;
}


function actionIcon(name) {
  const paths = {
    admin: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    bookmarks: '<path d="M6 4h12v17l-6-4-6 4z"/>',
    leaderboard: '<path d="M8 21h8M12 17v4M7 4h10v7a5 5 0 0 1-10 0V4ZM7 6H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4"/>',
    premium: '<path d="m3 7 5 5 4-7 4 7 5-5-2 12H5z"/>',
    logout: '<path d="M10 4H4v16h6m-1-8h12m-4-4 4 4-4 4"/>',
    feedback: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/>',
    history: '<path d="M3 12a9 9 0 1 1 2.6 6.4M3 5v7h7m2-5v5l3 2"/>',
    support: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/><path d="M8 9.5c.5 2.5 2 4 4.5 4.5l1-1 2 1c-.3 1-1 1.5-2 1.5-3.5 0-6.5-3-6.5-6.5 0-1 .5-1.7 1.5-2l1 2-1 1Z"/>'
  };
  return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

function profileAction(name, label, detail = "") {
  const action = name === "feedback" ? 'id="shareSuccessBtn"' : name === "logout" ? 'id="logoutBtn"' : name === "support" ? 'id="supportBtn"' : `data-go="${name}"`;
  return `<button type="button" class="profile-action profile-action-${name}" ${action}>
    <span class="profile-action-icon">${actionIcon(name)}</span>
    <strong>${label}</strong>${detail ? `<span class="profile-action-detail">${detail}</span>` : ""}
    <span aria-hidden="true" class="action-chevron">›</span>
  </button>`;
}

function renderProfile() {
  const p = state.profile || {};
  const premActive = p.premium && daysLeft(p.premium.expiry) > 0;
  const streak = (p.streak && p.streak.count) || 0;
  const {results,attempts,best,avg}=djProgressStats();
  return `${topbarHTML()}<div class="wrap" style="padding-bottom:80px">
    <div class="profile-header dj-profile-unified">
      ${p.photoURL ? `<img src="${esc(p.photoURL)}" class="profile-avatar" loading="lazy">`
        : `<div class="profile-avatar">${(p.name || "U")[0].toUpperCase()}</div>`}
      <h2>${esc(p.name || "Student")}</h2><p>${esc(p.email || "")}</p>
      <div class="role-badge">${state.isAdmin ? " Administrator" : premActive ? " Premium" : "Student"}</div>
      <section class="dj-profile-status" aria-label="Account status">
      <h3 class="mb-2">Account Status</h3>
      <div class="flex-between" style="padding:8px 0"><span class="muted small">Account</span>
        <span class="badge ${p.status === "blocked" ? "badge-danger" : "badge-success"}">${p.status === "blocked" ? "Blocked" : "Active"}</span></div>
      <div class="flex-between" style="padding:8px 0;border-top:1px solid var(--border)">
        <span class="muted small">Practice Access</span>
        <span class="badge ${premActive||state.isAdmin ? "badge-success" : "badge-muted"}">${premActive||state.isAdmin ? "Premium access" : "Premium required"}</span></div>
      <div class="flex-between" style="padding:8px 0;border-top:1px solid var(--border)">
        <span class="muted small">Premium</span>
        <span class="badge ${premActive ? "badge-prem" : "badge-muted"}">${premActive ? `${esc(p.premium.plan)} · ${daysLeft(p.premium.expiry)}d` : "Inactive"}</span></div>
      <div class="flex-between" style="padding:8px 0;border-top:1px solid var(--border)">
        <span class="muted small">Member Since</span>
        <span style="font-size:12px;font-weight:700">${fmtDate(p.createdAt)}</span></div>
    </section>
    </div>
    <section class="card dj-profile-progress mt-2" aria-label="Your Progress">
      <h3>Your Progress</h3><div class="dj-profile-progress-grid">
        <article><span class="dj-profile-stat-icon">${homeIcon("layers")}</span><strong>${results.length}<small> / ${ALL_SET_IDS.length}</small></strong><span>Sets Completed</span></article>
        <article><span class="dj-profile-stat-icon">${homeIcon("book")}</span><strong>${attempts}</strong><span>Total Attempts</span></article>
        <article><span class="dj-profile-stat-icon">${homeIcon("trophy")}</span><strong>${best===null?"—":best+"%"}</strong><span>Best Score</span></article>
      </div><div class="dj-profile-progress-foot"><span>Streak: ${streak} days</span><span>Latest average: ${avg===null?"—":avg+"%"}</span></div>
    </section>


    <div class="profile-actions" aria-label="Account shortcuts">
      ${state.isAdmin ? profileAction("admin", "Open Admin Dashboard") : ""}
      ${profileAction("bookmarks", "My Bookmarks", (p.bookmarks || []).length || "")}
      ${djIsTestShown("leaderboard")?profileAction("leaderboard", "Leaderboard"):""}
      ${profileAction("premium", "View Premium Plans")}
      ${profileAction("support", "WhatsApp Support", "Chat with us")}
      ${profileAction("feedback", "Share your success")}
    </div>
    <div class="dj-profile-logout dj-logout-bottom">${profileAction("logout", "Logout")}</div>
  </div>${bottomNavHTML("profile")}`;
}

function renderPremium() {
 const cached=loadPlansCache(true);if(cached)state.plans=cached;else if(!state.isAdmin)state.plans=[];
 const p=state.profile||{}, active=p.premium && daysLeft(p.premium.expiry)>0;
 return `${topbarHTML()}<main class="wrap page-space"><div class="premium-status"><p>YOUR NEXT STEP</p><h2>Practice with confidence</h2><p>All sets, listening practice and progress in one place.</p></div>
 ${p.premium?`<div class="card mt-2"><h3>${active?"Active":"Expired"}: ${esc(p.premium.plan)}</h3><p>${fmtDate(p.premium.start)} to ${fmtDate(p.premium.expiry)} · ${daysLeft(p.premium.expiry)} days remaining</p><p class="muted">Access is tied to the browser used for payment.</p></div>`:""}
 ${renewalEligible()?`<div class="renewal-offer mt-2"><span class="badge badge-prem">LOYALTY REWARD · ${djRenewalPercent()}% OFF</span><h3>Premium लिइसक्नुभएको छ? सस्तोमा renew गर्नुहोस्।</h3><p>तलको plan छान्नुहोस् र WhatsApp बाट discounted renewal माग्नुहोस्। Admin verification required.</p></div>`:""}<h3 class="mt-3 mb-2">Available plans</h3>${state.plans.length?state.plans.filter(pl=>pl.active!==false).map(pl=>`<article class="plan-card"><div class="flex-between"><h3>${esc(pl.name)}</h3><div><b class="price">NPR ${Number(pl.price||0).toLocaleString()}</b><p>${Number(pl.days)} days</p></div></div><ul class="benefits">${(pl.benefits||[]).map(b=>`<li>${esc(b)}</li>`).join("")}</ul>${renewalEligible()?`<div class="renewal-plan-price"><span class="badge badge-success">${djRenewalPercent()}% OFF RENEWAL</span><strong>NPR ${renewalPrice(pl).toLocaleString()}</strong><small>Regular price: NPR ${Number(pl.price||0).toLocaleString()}</small></div><button class="btn btn-teal btn-block mt-2" data-renew-plan="${esc(pl.id)}">Renew on WhatsApp · Save ${djRenewalPercent()}%</button>`:""}<button class="btn dj-wa-chat btn-block mt-2" data-chat-plan="${esc(pl.id)}">WhatsApp Chat</button><button class="btn ${renewalEligible()?"btn-ghost":"btn-primary"} btn-block mt-2" data-plan="${esc(pl.id)}">${renewalEligible()?"Standard-price eSewa payment":active?"Extend or choose plan":"Get Premium"}</button></article>`).join(""):"<div class='card'>Loading premium plans… If no plans appear, contact the admin.</div>"}
 <div class="card"><p>Payment is verified manually. A request does not activate premium automatically.</p></div></main>${bottomNavHTML("premium")}`;
}

function renderPractice(){return topbarHTML()+'<main class="wrap page-space"><button class="btn btn-ghost" data-go="tests">← Tests</button><h2 class="mb-1">Section Practice</h2><p class="muted mb-3">50 different questions from accessible, published December – January and October – November sets. No timer.</p>'+SECTIONS.map(s=>'<button type="button" class="practice-card" data-practice="'+s.key+'"><strong>'+esc(s.name)+'</strong><span>50 random questions →</span></button>').join('')+'</main>'+bottomNavHTML('tests');}

function renderBookmarks() {
  const p = state.profile || {};
  if(state.contentError)return `${topbarHTML()}<main class="wrap page-space"><div class="card">${esc(state.contentError)}<button class="btn btn-primary" id="retryContent">Retry loading</button></div></main>`;
  const bms = p.bookmarks || [];
  if (bms.length && !state.sets.length) return `${topbarHTML()}<main class="wrap page-space"><div class="card">${esc(state.bookmarkError || "Loading bookmarks…")}<button class="btn btn-ghost" id="retryContent">Retry</button></div></main>`;
  if (!bms.length) {
    return `${topbarHTML()}<div class="wrap" style="padding:16px 0 40px">
      <button class="btn btn-ghost btn-sm mb-2" data-go="home">← Back</button>
      <h2 class="mb-2">My Bookmarks</h2>
      <div class="empty"><div class="big"></div>No bookmarks yet.<br>Tap the bookmark icon on any question during practice.</div>
    </div>`;
  }
  return `${topbarHTML()}<div class="wrap" style="padding:16px 0 80px">
    <button class="btn btn-ghost btn-sm mb-2" data-go="home">← Back</button>
    <h2 class="mb-2">My Bookmarks (${bms.length})</h2>
    ${bms.map((bm, i) => {
      const set = state.sets[bm.set - 1]; if (!set) return "";
      const sec = set.sections.find(s => s.key === bm.section); if (!sec) return "";
      const q = bm.id ? sec.questions.find(q=>q.id===bm.id) : sec.questions[bm.qi];
      if (!q) return `<div class="card mb-1 flex-between"><span>Set ${set.number} · Question unavailable</span><button class="btn btn-sm btn-ghost" data-rm-bm="${i}">Remove</button></div>`;
      return `<div class="card q-card mb-1" data-dj-set="${Number(bm.set)}" data-dj-question="${esc(sec.key)}:${Number(q.originalIndex ?? bm.qi)+1}">
        <div class="flex-between mb-1">
          <span class="badge badge-info">Set ${set.number} · ${sec.short}</span>
          <button class="btn btn-sm btn-ghost" data-rm-bm="${i}">Remove</button>
        </div>
        <div style="font-size:13.5px;line-height:1.5;margin-bottom:8px">${questionHTML(q.q)}</div>${previewMedia(q)}
        ${q.o.map((t, oi) => t ? `<div style="padding:7px 10px;font-size:12px;color:var(--muted);border-radius:6px;margin-top:4px;${oi === q.a ? "background:#d1fae5;color:#047857;font-weight:700" : ""}">
          ${"ABCD"[oi]}. ${djFuriganaPlain(t)} ${oi === q.a ? "" : ""}</div>` : "").join("")}
      </div>`;
    }).join("")}
  </div>`;
}

function renderLeaderboard(){const rows=(state.combinedLeaderboard||[]).slice(0,10);return topbarHTML()+'<main class="wrap page-space dj-leaderboard"><button class="btn btn-ghost" data-go="home">← Home</button><div class="dj-lb-hero"><h2>Top 10 Students</h2></div><div class="card">'+(rows.length?rows.map((u,i)=>'<div class="lb-row lb-place-'+(i+1)+'"><div class="lb-rank '+(['gold','silver','bronze'][i]||'')+'">'+(i+1)+'</div><div class="lb-info"><b>'+esc(u.name)+'</b></div></div>').join(''):'<div class="empty">'+(state.leaderboardError||'No rankings available yet.')+'</div>')+'</div><p class="muted small">Last checked: '+(state.rankingUpdatedAt?esc(new Date(state.rankingUpdatedAt).toLocaleString()):'Not checked')+'</p></main>'+bottomNavHTML('tests');}

/* ============ ADMIN ============ */
let adminTab = "overview";
function renderAdmin() {
  const tabs = [
    { id:"overview", label:"Overview" },{ id:"students", label:"Students" },
    { id:"requests", label:"Requests" },{ id:"questions", label:"Questions" },
    { id:"experience", label:"App & rewards" },{ id:"reports", label:"Reports" },{ id:"settings", label:"Settings" },{ id:"security", label:"Security" }
  ];
  const contentMap = {
    experience: renderExperienceAdmin, overview: adminOverviewHTML, students: adminStudentsHTML, requests: adminRequestsHTML,
    questions: adminQuestionsHTML, reports: adminReportsHTML, settings: adminSettingsHTML, security: securityAdminHTML
  };
  return `${topbarHTML()}<div class="wrap" style="padding:16px 0 80px">
    <button class="btn btn-ghost btn-sm mb-2" data-go="profile">← Back</button>
    <h2 class="mb-2"> Admin Dashboard</h2>
    <div class="admin-tabs">
      ${tabs.map(t => `<button class="admin-tab ${adminTab === t.id ? "on" : ""}" data-admin-tab="${t.id}">${t.label}</button>`).join("")}
    </div>
    <div id="adminContent">${contentMap[adminTab]()}</div>
  </div>`;
}
function adminOverviewHTML() {
  return `<div class="flex-between mb-2"><h3>Overview</h3><button class="btn btn-ghost btn-sm" id="refreshStats">Refresh Data</button></div>
  <div class="grid-2 admin-overview">
    <button class="stat-card" data-stat="statTotal" data-admin-tab="students"><div class="num" id="statTotal">…</div><div class="lbl">Total Students</div></button>
    <button class="stat-card" data-stat="statActive" data-admin-tab="students"><div class="num" id="statActive">…</div><div class="lbl">Active</div></button>
    <button class="stat-card" data-stat="statBlocked" data-admin-tab="students"><div class="num" id="statBlocked">…</div><div class="lbl">Blocked</div></button>
    <button class="stat-card" data-stat="statPremium" data-admin-tab="students"><div class="num" id="statPremium">…</div><div class="lbl">Premium</div></button>
    <button class="stat-card" data-stat="statPending" data-admin-tab="requests"><div class="num" id="statPending">…</div><div class="lbl">Pending Requests</div></button>
    <button class="stat-card" data-stat="statQuestions" data-admin-tab="questions"><div class="num" id="statQuestions">…</div><div class="lbl">Questions</div></button>
    <button class="stat-card" data-stat="statOnline" data-admin-tab="students"><div class="num" id="statOnline">…</div><div class="lbl">Online students</div><small>Seen in last 20 min · <span id="djOnlineChecked">Not refreshed</span></small></button>
    <button class="stat-card" data-stat="statToday" data-admin-tab="students"><div class="num" id="statToday">…</div><div class="lbl">Premium started today</div><small>Nepal time</small></button>
    <button class="stat-card" data-stat="statExpired" data-admin-tab="students"><div class="num" id="statExpired">…</div><div class="lbl">Premium expired</div></button>
    <button class="stat-card" data-admin-tab="reports"><div class="num" id="statReports">…</div><div class="lbl">Open question reports</div></button>
  </div>
  <p class="muted small">Saved counts only. Press Refresh Data for current counts. All statistics, including online students, reflect the last manual refresh. <span id="djOverviewChecked"></span></p><p class="muted small" id="statsLoadMessage" role="status" hidden></p>
  <div class="card mt-2"><h3 class="mb-1">Quick Actions</h3>
    <div class="grid-2">
      <button class="btn btn-primary btn-sm" data-admin-tab="students">Students</button>
      <button class="btn btn-teal btn-sm" data-admin-tab="questions">Questions</button>
      <button class="btn btn-ghost btn-sm" data-admin-tab="requests">Requests</button>
    </div>
  </div>`;
}
function adminStudentsHTML() {
  return `<form id="djStudentSearchForm" class="field dj-student-search" role="search"><input type="text" id="studentSearch" class="input" placeholder="Search by name or email…" aria-label="Search by name or email"><button type="submit" class="btn btn-primary">Search</button></form>
    <select class="input mb-2" id="studentFilter"><option value="all">All students</option><option value="active">Active</option><option value="blocked">Blocked</option><option value="premium">Premium</option><option value="expired">Expired premium</option><option value="online">Online recently</option><option value="today">Premium started today</option><option value="free">Free (no current membership)</option><option value="premium-date">Premium start date range</option></select><div id="djStudentDates" hidden><label>Start date (Nepal)<input type="date" class="input" id="djDateFrom"></label><label>End date (inclusive)<input type="date" class="input" id="djDateTo"></label><button class="btn btn-sm btn-ghost" id="djApplyDate">Apply date range</button><button class="btn btn-sm btn-danger" id="djBulkRevoke">Remove active Premium in range</button></div><div class="mock-admin-actions"><button class="btn btn-ghost btn-sm" id="djCsvExport">Download matching email CSV</button><button class="btn btn-ghost btn-sm" id="djGlobalAudit">Admin action history</button></div><p id="djStudentListStatus" class="muted small" role="status"></p><div id="studentsList"><p class="muted center" style="padding:24px">Loading…</p></div><div id="studentPaging" class="mock-admin-actions"></div>`;
}
function adminRequestsHTML() {
  return `<div class="flex-between mb-2"><h3>Requests</h3><button id="djRefreshRequests" class="btn btn-ghost btn-sm">Refresh Data</button></div><p id="djRequestsChecked" class="muted small" role="status">Not refreshed</p><div id="requestsList"><p class="muted center" style="padding:24px">No saved request list. Press Refresh Data.</p></div>`;
}

function adminReportsHTML() {
  return `<div class="flex-between mb-2"><h3>Question reports</h3>
    <button class="btn btn-ghost btn-sm" id="refreshReports">Refresh</button></div>
    <select class="input mb-2" id="reportFilter" aria-label="Report status">
      <option value="open">Open reports</option><option value="resolved">Resolved reports</option>
    </select><div id="questionReportsList" aria-live="polite"></div>`;
}

async function loadQuestionReports(cursor) {
  const list = $("questionReportsList");
  const filter = $("reportFilter");
  if (!state.isAdmin || !list || !filter) return;
  const status = filter.value;
  if (!cursor) list.innerHTML = '<p class="muted center">Loading reports…</p>';
  try {
    const snapshot = await memoRead("admin-report-page:"+djDataVersion()+":"+status+":"+(cursor?.id||"first"),()=>getDocsFromServer(query(collection(db,"questionReports"),where("status","==",status),orderBy("createdAt","desc"),...(cursor?[startAfter(cursor)]:[]),limit(20))),5*60000);
    if (!list.isConnected || filter.value !== status) return;
    const reports = resultRows(snapshot).sort((a, b) => membershipUntil(b.createdAt) - membershipUntil(a.createdAt));
    const rows = reports.map(report => `<article class="admin-q-item question-report">
      <div class="flex-between"><h4>${GROUPS[groupFor(report.setIdx)].label} · Set ${setNumber(report.setIdx)} · ${esc(SECTIONS.find(section => section.key === report.section)?.short || report.section)} · Q${report.questionNumber}</h4>
        <span class="badge ${status === "open" ? "badge-warn" : "badge-success"}">${status}</span></div>
      <p class="muted small">${esc(report.email)} · ${fmtDate(report.createdAt)} · ID ${esc(report.questionId)}</p>
      <p class="question-report-text">${esc(report.question)}</p>
      <p class="question-report-reason">${esc(report.reason)}</p>
      ${status === "open" ? `<button class="btn btn-ghost btn-sm mt-1" data-resolve-report="${esc(report.id)}">Mark resolved</button>` : ""}
    </article>`).join("");
    $("moreReports")?.remove();
    if (cursor) list.insertAdjacentHTML("beforeend",rows); else list.innerHTML=rows || '<p class="empty">No reports in this view.</p>';
    if (snapshot.size===20) {
      list.insertAdjacentHTML("beforeend",'<button class="btn btn-ghost mt-2" id="moreReports">Load more reports</button>');
      $("moreReports").onclick=() => loadQuestionReports(snapshot.docs.at(-1));
    }
    list.querySelectorAll("[data-resolve-report]").forEach(button => {
      button.onclick = async () => {
        await updateDoc(doc(db, "questionReports", button.dataset.resolveReport), {
          status: "resolved", resolvedAt: serverTimestamp()
        });
        djInvalidateAdminPages("admin-report-page:");clearFastReads("adminOpenReports");djInvalidateAdminStats(["statReports"]);
        toast("Report resolved", "ok");
        await loadQuestionReports();
      };
    });
    bindFastButtons(list);
  } catch (error) {
    if (list.isConnected && filter.value === status) list.textContent = "Could not load reports. Click Refresh to try again.";
  }
}

function adminQuestionsHTML() {
  return `<div class="flex-between mb-2">
    <h3>Questions</h3>
    <div class="flex" style="gap:6px">
      <button class="btn btn-ghost btn-sm" id="refreshQ2">↻</button>
      <button class="btn btn-primary btn-sm" id="addQBtn">+ Add</button>
    </div>
  </div>
  <div class="card" style="background:var(--bg);padding:12px;margin-bottom:12px">
    <p class="muted small" style="line-height:1.6">
      <b> GitHub Media:</b> Put images in <code>photos/</code> and audio in <code>audio/</code> in your repo.<br>
      Base URL: <code>${REPO_BASE}</code>
    </p>
  </div>
  <div class="field"><input type="text" id="qSearch" class="input" placeholder="Search questions…"></div>
  ${adminSetPicker()}
  <button type="button" class="btn btn-primary mb-2" id="applyQuestionFilters">Apply filters / load questions</button><p class="muted small" id="qCount" aria-live="polite"></p>
  <div class="toolbar"><select class="input" id="qSection"><option value="">All sections</option>${SECTIONS.map(x=>`<option value="${x.key}">${x.name}</option>`).join("")}</select></div><div class="toolbar mb-2"><button class="btn btn-ghost" id="setPreview">Preview filtered questions</button><button class="btn btn-danger" id="deleteSelected">Delete selected</button><label><input type="checkbox" id="selectAll"> Select all shown</label></div><div id="questionsList"><p class="muted center" style="padding:24px">Loading…</p></div>`;
}
let adminQuestionGroup = OCT;
let adminQuestionSet = 1;
let djQuestionEditorSelection = {};
let questionLoadId = 0;

function adminSetPicker() {
  return `<div class="toolbar">
    <label>Question group<select class="input" id="qGroup">${groupOptions(adminQuestionGroup)}</select></label>
    <label>Mock test set<select class="input" id="qSet">${groupSets(adminQuestionGroup).map(set =>
      `<option value="${set.idx}" ${set.idx===adminQuestionSet?"selected":""}>Set ${set.number} · ${esc(set.name)}</option>`).join("")}</select></label>
  </div>`;
}

function adminSettingsHTML() {
  return djTestVisibilityOptions()+`<details id="djMockSettingsPanel" class="admin-feature-panel mb-2">
    <summary>Mock Test Settings</summary><div class="card"><div id="mockSettingsRows"><p class="muted">Open to load Mock Test Settings.</p></div><button id="djRefreshMockSettings" class="btn btn-ghost btn-sm mt-2">Refresh settings</button><button type="button" id="djOpenMergePanel" class="btn btn-ghost btn-sm mt-2">Update All Sets / Merge data</button></div>
  </details>
  ${djPublicMergePanelHTML()}
  <details id="djPastPublicationPanel" class="admin-feature-panel mb-2">
    <summary>Past Mock Tests</summary><div class="card"><p class="muted small">Publish or unpublish individual past sets. Questions and saved results are preserved.</p><button type="button" id="djAddPastSet" class="btn btn-primary btn-sm mb-2">Add Past Mock Test</button><div id="djPastPublicationRows">Open to load past sets.</div><button type="button" id="djPastPublicationRefresh" class="btn btn-ghost btn-sm mt-2">Refresh settings</button></div>
  </details>
  <div id="djLegacyDataSetup" hidden inert style="display:none" class="card mb-2"><h3 class="mb-2">Data Setup</h3>
    <p id="legacySetupStatus" class="muted small"></p>
    <div class="mock-admin-actions"><button class="btn btn-ghost btn-sm" id="exportLegacy">Back up original October–November bank</button>
    <button class="btn btn-primary btn-sm" id="splitLegacy">Split October–November bank</button>
    <button class="btn btn-ghost btn-sm" id="indexStudents">Build student search index</button></div>
    <p id="studentIndexStatus" class="muted small" role="status"></p>
  </div>
  <details class="admin-feature-panel mb-2"><summary>Export / Import</summary><div class="card">
    ${adminSetPicker()}
    <button class="btn btn-primary btn-sm mb-2" id="exportBtn">Download selected set</button>
    <label>Questions JSON<textarea id="importText" class="input" placeholder='{"questions": [...]}' rows="4"></textarea></label>
    <button class="btn btn-teal btn-sm mt-2" id="importBtn">Import questions</button>
  </div></details>` + enhancedSettings();
}

function bindMockSettingsPanel(){
  djBindTestVisibility();
 djMountPackUpdate();
 const panel=$("djMockSettingsPanel"),target=$("mockSettingsRows");
 if(!panel||!target)return;
 async function load(force=false){
  if(!state.isAdmin||adminTab!=="settings"||!panel.isConnected||!panel.open||panel.dataset.loading==="true"||(!force&&panel.dataset.loaded==="true"))return;
  panel.dataset.loading="true";target.textContent="Loading settings…";
  if(force)clearFastReads("admin-catalog");
  try{await memoRead("admin-catalog",()=>readCatalog(true),30000);if(panel.isConnected&&panel.open){renderMockSettings();panel.dataset.loaded="true";}}
  catch(error){if(target.isConnected)target.textContent=error.message;}finally{delete panel.dataset.loading;}
 }
 panel.ontoggle=()=>{if(panel.open)void load();};
 $("djRefreshMockSettings").onclick=()=>load(true);bindFastButtons(panel);
}
// Publication changes metadata only; existing question versions and result IDs stay stable.
async function setPastPublication(id,published){
 if(!state.isAdmin||deploymentReadOnly())throw Error('Admin access required.');
 if(!/^past_[a-zA-Z0-9_-]{1,60}$/.test(id)||typeof published!=='boolean')throw Error('Invalid past set.');
 const ref=doc(db,'appConfig','pastTests'),bankRef=doc(db,'pastQuestionBanks',id);
 return runTransaction(db,async tx=>{
  const [snapshot,bank]=await Promise.all([tx.get(ref),tx.get(bankRef)]);
  const data=snapshot.data()||{},sets=Array.isArray(data.sets)?data.sets:[],old=sets.find(s=>s.id===id),indexed=data.byId?.[id];
  if(!old||!indexed||old.idx!==indexed.idx||old.version!==indexed.version)throw Error('Set metadata changed or is incomplete. Re-save the set in Set management.');
  if(published&&(!bank.exists()||bank.data()?.version!==old.version||!Array.isArray(bank.data()?.rows)||!bank.data().rows.length||SECTIONS.some(section=>!bank.data().rows.some(r=>r.section===section.key))))throw Error('A complete, matching question bank is required before publishing.');
  if(old.isPublished===published&&indexed.isPublished===published&&(!bank.exists()||bank.data()?.published===published))return sets;
  const next=sets.map(s=>s.id===id?{...s,isPublished:published}:s);
  tx.update(ref,{sets:next,byId:{...data.byId,[id]:{...indexed,isPublished:published}}});
  if(bank.exists())tx.update(bankRef,{published});
  return next;
 });
}
function bindPastPublicationPanel(){
 const panel=$('djPastPublicationPanel'),host=$('djPastPublicationRows'),refresh=$('djPastPublicationRefresh'),add=$('djAddPastSet');
 if(!panel||!host||!refresh)return;
 let busy=false,loaded=false,knownSets=[];
 const current=()=>state.isAdmin&&state.screen==='admin'&&adminTab==='settings'&&panel.isConnected;
 function paint(sets){
  if(!current())return;knownSets=sets;
  host.innerHTML=sets.map(set=>'<div class="plan-row mock-setting-row"><div><b>'+esc(set.name)+'</b><p class="muted small">'+esc(set.access||'premium')+' · '+Number(set.questionCount||0)+' questions</p></div><span class="badge '+(set.isPublished?'badge-success':'badge-muted')+'">'+(set.isPublished?'Published':'Unpublished')+'</span><button type="button" class="btn btn-primary btn-sm" data-past-publication="'+esc(set.id)+'">'+(set.isPublished?'Unpublish':'Publish')+'</button><button type="button" class="btn btn-ghost btn-sm" data-past-edit="'+esc(set.id)+'">Edit</button><button type="button" class="btn btn-danger btn-sm" data-past-delete="'+esc(set.id)+'">Delete</button></div>').join('')||'<p class="muted">No imported past sets yet.</p>';
  host.querySelectorAll('[data-past-publication]').forEach(button=>button.onclick=async()=>{
   if(busy||!current())return;busy=true;button.disabled=true;refresh.disabled=true;
   const set=sets.find(s=>s.id===button.dataset.pastPublication),publish=!set.isPublished;
   try{
    if(!await confirmAction((publish?'Publish ':'Unpublish ')+set.name+'? Existing results are preserved.'))return;
    if(!current())return;
    const next=await setPastPublication(set.id,publish);
    if(experienceSession){experienceSession.pastLoaded=false;experienceSession.pastError='';}
    paint(next);toast('Publication status updated','ok');
   }catch(error){toast(error.message,'err');}finally{busy=false;refresh.disabled=false;if(button.isConnected)button.disabled=false;}
  });
  host.querySelectorAll('[data-past-edit]').forEach(button=>button.onclick=async()=>{
   if(busy||!current())return;busy=true;button.disabled=true;
   try{const set=sets.find(s=>s.id===button.dataset.pastEdit),bank=await getDocFromServer(doc(db,'pastQuestionBanks',set.id));if(!bank.exists())throw Error('Question bank not found.');if(current())openPastEditor({...set,rows:bank.data().rows||[]});}
   catch(error){toast(error.message,'err');}finally{busy=false;if(button.isConnected)button.disabled=false;}
  });
  host.querySelectorAll('[data-past-delete]').forEach(button=>button.onclick=async()=>{
   if(busy||!current())return;busy=true;button.disabled=true;refresh.disabled=true;
   try{const set=sets.find(s=>s.id===button.dataset.pastDelete);if(!await confirmAction('Permanently delete '+set.name+' and its questions? Saved results remain. Use Unpublish to hide it without deleting; export a backup first.'))return;
    if(!current()||deploymentReadOnly())return;
    await deleteManagedSet(extraCollection('past'),set.id);
    if(experienceSession){experienceSession.pastLoaded=false;experienceSession.pastError='';}
    loaded=false;busy=false;await load(true);toast('Past set deleted; saved results preserved.','ok');
   }catch(error){toast(error.message,'err');}finally{busy=false;refresh.disabled=false;if(button.isConnected)button.disabled=false;}
  });
 }
 function openPastEditor(data){
  if(!current())return;
  adminTab='experience';render();
  const kind=$('extraKind'),editor=$('aiBankJSON'),details=document.querySelector('details[data-feature="sets"]');
  if(!kind||!editor||!details)return;
  kind.value='past';editor.value=JSON.stringify(data,null,2);details.open=true;drawExtraQuestions();editor.scrollIntoView({block:'start'});
 }
 add.onclick=()=>{if(busy||!current())return;const draft=extraTemplate('past');draft.id='past_'+uuid().replaceAll('-','');draft.idx=Math.max(800000,...knownSets.map(s=>Number(s.idx)||0))+1;draft.name='New Past Mock Test';draft.rows=[];openPastEditor(draft);};
 async function load(force=false){
  if(!current()||!panel.open||busy||(!force&&loaded))return;
  busy=true;refresh.disabled=true;host.textContent='Loading past sets…';
  try{const snap=await getDocFromServer(doc(db,'appConfig','pastTests'));if(current()){paint(snap.data()?.sets||[]);loaded=true;}}
  catch(error){if(current())host.textContent=error.message;}finally{busy=false;refresh.disabled=false;}
 }
 panel.ontoggle=()=>{if(panel.open)void load();};refresh.onclick=()=>load(true);
}
function renderMockSettings() {
  const target = $("mockSettingsRows");
  if (!target) return;
  target.innerHTML = GROUP_IDS.map(group => `<section class="mb-2"><h4>${GROUPS[group].label} Mock Tests</h4>
    ${groupSets(group).map(set => `<div class="plan-row mock-setting-row">
      <div><b>Set ${set.number} · ${esc(set.name)}</b><p class="muted small">${set.duration} min · ${set.passMarks}/${set.totalMarks} pass · ${set.access} · ${set.questionCount ?? "—"} questions</p></div>
      <span class="badge ${set.isPublished ? "badge-success" : "badge-muted"}">${set.isPublished ? "Published" : "Unpublished"}</span>
      <button class="btn btn-ghost btn-sm" data-edit-set="${set.idx}">Edit</button><button class="btn btn-danger btn-sm" data-delete-official="${set.idx}" ${group===OCT&&!catalog.legacySplit?"disabled":""}>Delete set</button>
      <button type="button" class="btn btn-ghost btn-sm" data-hide-set="${set.idx}">${appConfig.testVisibility?.["set_"+set.idx]===false?"Show set":"Hide set"}</button>
      <button class="btn btn-primary btn-sm" data-publish-set="${set.idx}" ${group===OCT&&!catalog.legacySplit?"disabled":""}>${set.isPublished?"Unpublish":"Publish"}</button>
    </div>`).join("")}</section>`).join("");
  target.querySelectorAll("[data-hide-set]").forEach(button=>button.onclick=async()=>{
    button.disabled=true;try{const key="set_"+Number(button.dataset.hideSet);await djSaveTestVisibility({[key]:appConfig.testVisibility?.[key]===false});renderMockSettings();toast("Set visibility saved","ok");}catch(error){toast(error.message,"err");}finally{button.disabled=false;}
  });
  target.querySelectorAll("[data-edit-set]").forEach(button => button.onclick = () => editSetSettings(+button.dataset.editSet));
  target.querySelectorAll("[data-publish-set]").forEach(button => button.onclick = async () => {
    try {
      await updateSetSettings(+button.dataset.publishSet, meta => ({isPublished:!meta.isPublished}));
      renderMockSettings();
      toast("Publication status updated","ok");
    } catch (error) {toast(error.message,"err");}
  });
  $("legacySetupStatus").textContent = catalog.legacySplit ? "October–November uses set-level question documents."
    : "Split the October–November bank before editing its questions or publication controls.";
  $("splitLegacy").disabled = catalog.legacySplit;
  target.querySelectorAll("[data-delete-official]").forEach(b=>b.onclick=()=>deleteOriginalOfficialSet(Number(b.dataset.deleteOfficial)));
  bindFastButtons(target);
}

function editSetSettings(idx) {
  const set = setMeta(idx);
  modal("Edit mock test set", `<label>Name<input id="msName" class="input" maxlength="100" value="${esc(set.name)}"></label>
    <div class="grid-2"><label>Minutes<input id="msDuration" type="number" min="1" max="180" class="input" value="${set.duration}"></label>
    <label>Order<input id="msOrder" class="input" type="number" min="1" max="99" value="${set.order}"></label>
    <label>Total marks<input id="msTotal" class="input" type="number" min="1" max="1000" value="${set.totalMarks}"></label>
    <label>Pass marks<input id="msPass" class="input" type="number" min="0" class="input" value="${set.passMarks}"></label></div>
    <label>Access<select id="msAccess" class="input" ${set.group===OCT&&!catalog.legacySplit?"disabled":""}>
      <option value="premium">Premium</option><option value="free" ${set.access==="free"?"selected":""}>Free</option></select></label>`,
    [{label:"Cancel",cls:"btn-ghost"},{label:"Save",keepOpen:true,onClick:async () => {
      try {
        const changes = {name:$("msName").value.trim(),duration:+$("msDuration").value,order:+$("msOrder").value,
          totalMarks:+$("msTotal").value,passMarks:+$("msPass").value,access:$("msAccess").value};
        const inRange = (value,min,max) => Number.isInteger(value) && value>=min && value<=max;
        if (!changes.name || !inRange(changes.duration,1,180) || !inRange(changes.order,1,99) ||
            !inRange(changes.totalMarks,1,1000) || !inRange(changes.passMarks,0,changes.totalMarks)) {
          throw new Error("Check the set name, duration, marks and display order.");
        }
        await updateSetSettings(idx, () => changes);
        closeModal();renderMockSettings();toast("Set saved","ok");
      } catch (error) {toast(error.message,"err");}
    }}]);
}

function cachedCatalog(next) {
  catalog = next;
  clearFastReads("catalog","catalog-server","admin-catalog");
  loadedViews.delete(`${state.user?.uid}:catalog`);
  for (const key of fastReads.keys()) if (key.includes(":stat:statQuestions")) fastReads.delete(key);
  djSaveCatalogDisplay(djContentKey("questions","catalog"),next);
  questionCache.clear();
}

function catalogEntry(data,idx) {
  const {name,duration,order,totalMarks,passMarks,access,isPublished,version,questionCount,deleted=false} =
    {...defaultSets[idx],...data.sets?.[setKey(idx)]};
  return {name,duration,order,totalMarks,passMarks,access,isPublished,version,questionCount,deleted};
}

async function updateSetSettings(idx, transform) {
  if (!state.isAdmin || !defaultSets[idx]) throw new Error("Admin access required.");
  const next = await runTransaction(db, async tx => {
    const snapshot = await tx.get(catalogRef());
    const data = snapshot.data() || {legacySplit:false,sets:{}};
    const prior = catalogEntry(data,idx);
    const updated = {...prior,...transform(prior)};
    if(updated.isPublished)updated.deleted=false;
    if (groupFor(idx) === OCT && !data.legacySplit && (!updated.isPublished || updated.access === "free"))
      throw new Error("Split the legacy bank before changing its access.");
    if (updated.isPublished && !updated.questionCount && (groupFor(idx) === DEC || data.legacySplit))
      throw new Error("Upload questions before publishing this set.");
    data.sets = {...data.sets,[setKey(idx)]:updated};
    tx.set(catalogRef(),data);
    return data;
  });
  cachedCatalog(next);
}

function bindSetPicker(reload) {
  $("qGroup").onchange = () => {
    adminQuestionGroup = $("qGroup").value;
    adminQuestionSet = GROUPS[adminQuestionGroup].first;
    $("qSet").innerHTML = groupSets(adminQuestionGroup).map(set =>
      `<option value="${set.idx}" ${set.idx===adminQuestionSet?"selected":""}>Set ${set.number} · ${esc(set.name)}</option>`).join("");
    reload?.();
  };
  $("qSet").onchange = () => {adminQuestionSet = +$("qSet").value;if(adminTab==="questions")djRememberQuestionSelection(adminQuestionSet);reload?.();};
}
/* ============ POST-RENDER ============ */
function postRender() {
  if($("djResultBack"))$("djResultBack").onclick=()=>history.back();
  document.querySelectorAll("[data-attempt]").forEach(button => {
    button.onclick = () => {
      const result = state.results.find(row => (row.attemptId || row.id) === button.dataset.attempt);
      if (!result) return;
      saveResult(result);
      navigate("result");
    };
  });
  if($("copyPastPassword")) $("copyPastPassword").onclick=async()=>{try{await navigator.clipboard.writeText("myreservasi");toast("Password copied","ok");}catch(e){const el=document.createElement("textarea");el.value="myreservasi";document.body.append(el);el.select();const ok=document.execCommand("copy");el.remove();toast(ok?"Password copied":"Please copy the password manually",ok?"ok":"err");}};
  if($("retryCloud"))$("retryCloud").onclick=async()=>{const r=loadResult();if(!r)return;try{await saveResultToDb(r);render();toast("Saved to cloud","ok");}catch(e){toast(e.message,"err");}};
  if($("pendingAdminButton"))$("pendingAdminButton").onclick=()=>{adminTab="requests";navigate("admin");};
  if($("retryContent"))$("retryContent").onclick=()=>loadDataInBackground();
  document.querySelectorAll("[data-go]").forEach(el => {
    el.onclick = () => navigate(el.dataset.go);
  });
  document.querySelectorAll("[data-nav]").forEach(el => {
    el.onclick = () => navigate(el.dataset.nav);
  });
  document.querySelectorAll("[data-admin-tab]").forEach(el => {
    el.onclick = () => { if(el.dataset.adminTab==="overview")djOverviewVisit=null;const keepFilter=adminTab==="students"&&el.dataset.adminTab==="students"&&!el.dataset.stat?state._studentFilter:null;adminTab = el.dataset.adminTab;state._djFreshStudentsEntry=adminTab==="students"; state._studentSearch="";state._studentDraft="";state._studentPage=0;state._studentAll=false;state._studentFilter=({statActive:"active",statBlocked:"blocked",statPremium:"premium",statOnline:"online",statToday:"today",statExpired:"expired"})[el.dataset.stat]||keepFilter||"all"; render(); if($("studentFilter")) $("studentFilter").value=state._studentFilter; };
  });
  document.querySelectorAll("[data-review]").forEach(el => {
    el.onclick = () => openResultReview(el.dataset.review);
  });

  if (!state.user && state.screen !== "signup") {
    $("gLogin").onclick = signInGoogle;
    $("emailLogin").onclick = async () => {
      const e = $("loginEmail").value.trim(), p = $("loginPass").value;
      if (!e || !p) return toast("Email and password required", "err");
      const btn=$("emailLogin");btn.disabled=true;btn.textContent="Signing in…";try{await signInEmail(e,p);}finally{btn.disabled=false;btn.textContent="Sign In";}
    };
    $("signupLink").onclick = () => navigate("signup");
    $("forgotLink").onclick = () => {
      const email = $("loginEmail").value.trim();
      if (!email) return toast("Enter your email first", "err");
      resetPassword(email);
    };
  }
  if (state.screen === "signup" && !state.user) {
    $("backLogin").onclick = () => navigate("login");
    $("emailSignup").onclick = async () => {
      const name = $("signName").value.trim();
      const email = $("signEmail").value.trim();
      const p1 = $("signPass").value, p2 = $("signPass2").value;
      if (!email || !p1) return toast("All fields required", "err");
      if (p1 !== p2) return toast("Passwords don't match", "err");
      if (p1.length < 6) return toast("Password 6+ characters", "err");
      await signUpEmail(email, p1, name);
    };
  }

  const reqBtn = $("reqAccessBtn");
  if (reqBtn) reqBtn.onclick = requestAccess;

  // Opening the non-sensitive set information is instant. Drafts and permissions
  // are checked again authoritatively before any real question data is requested.
  document.querySelectorAll("[data-set]").forEach(el => {
    el.onclick = () => {
      const idx = Number(el.dataset.set) + 1;
      if (!defaultSets[idx]) return;
      if (!visibleSet(idx)) { comingSoon(); return; }
      navigate("start", {set:idx-1,group:groupFor(idx)});
    };
  });

if ($("mockGroup")) $("mockGroup").onchange = e => navigate("sets", {group:e.target.value});
  if ($("backToGroup")) $("backToGroup").onclick = () => navigate("sets", {group:groupFor(Number(state.params.set || 0)+1)});
  const agree = $("agree"), startBtn = $("startBtn");
  if (agree && startBtn) {
    agree.onchange = () => { startBtn.disabled = !agree.checked; };
    startBtn.onclick = () => {
      if (!agree.checked) return toast("Please agree to the rules", "err");
      return beginExam(Number(state.params.set) || 0);
    };
  }
  const reqAcc2 = $("reqAcc2");
  if (reqAcc2) reqAcc2.onclick = requestAccess;

  if (state.screen === "exam" && state.exam && $("nextBtn")) bindExamEvents();

  const shareBtn = $("shareBtn");
  if (shareBtn) shareBtn.onclick = shareResult;
  const retryBtn = $("retryBtn");
  if (retryBtn) retryBtn.onclick = () => {
    const r = loadResult();
    if (r?.setIdx > 12) void retryExtraResult(r);
    else if (r) navigate("start", {set:r.setIdx-1,group:groupFor(r.setIdx)});
  };
  if (state.screen === "result") {
    setTimeout(() => {
      const r = loadResult();
      const ring = $("resultRing");
      if (ring && r) ring.style.strokeDashoffset = 427.3 * (1 - r.percentage / 100);
    }, 100);
  }

  const logoutBtn = $("logoutBtn");
  if (logoutBtn) logoutBtn.onclick = confirmLogout;
  const supportBtn = $("supportBtn");
  if (supportBtn) supportBtn.onclick = () => {
    const number = String(appConfig.whatsappNumber || "").replace(/\D/g, "");
    if (!number) return toast("WhatsApp support number is not configured.", "err");
    const message = `नमस्ते Dream Japan Support, मलाई JFT Mock Test सम्बन्धमा सहयोग चाहिएको छ।\nनाम: ${state.profile?.name || ""}\nईमेल: ${state.profile?.email || state.user?.email || ""}`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  document.querySelectorAll("[data-chat-plan]").forEach(el=>{
    el.onclick=()=>{const plan=state.plans.find(p=>p.id===el.dataset.chatPlan),number=String(appConfig.whatsappNumber||"").replace(/\D/g,"");if(!plan||!/^\d{7,15}$/.test(number))return toast("WhatsApp support is unavailable.","warn");const message="Namaste Dream Japan! I would like to know more about "+plan.name+".";window.open("https://wa.me/"+number+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");};
  });
  document.querySelectorAll("[data-plan]").forEach(el => {
    el.onclick = () => requestPremium(el.dataset.plan);
  });

  document.querySelectorAll("[data-practice]").forEach(el => {
    el.onclick = () => startPractice(el.dataset.practice);
  });

  document.querySelectorAll("[data-rm-bm]").forEach(el => {
    el.onclick = async () => {
      const bms = [...(state.profile.bookmarks || [])];
      bms.splice(+el.dataset.rmBm, 1);
      try {
        await updateDoc(doc(db, "users", state.user.uid), { bookmarks: bms });
        state.profile.bookmarks = bms;
        saveProfileCache(state.user.uid, state.profile);
        render();
        toast("Removed", "ok");
      } catch (e) { toast("Failed: " + e.message, "err"); }
    };
  });

  if ($("leaderboardGroup")) $("leaderboardGroup").onchange = e => navigate("leaderboard", {group:e.target.value});
  if (state.screen === "admin" && state.isAdmin) bindAdminTab();
}

/* ============ EXAM ENGINE ============ */
async function beginExam(setIdx, force = false) {
  if(!djOriginalShown(setIdx+1))return toast("This test is currently hidden.","warn");
  return onceJob("beginExam", async () => {
    const idx = setIdx + 1;
    const uid = requireSession();
    if (!force && isExamLockedByOther(setIdx)) {
      modal("Another tab has this exam", "This exam is open in another tab.", [
        {label:"Cancel",cls:"btn-ghost"},
        {label:"Start Anyway",onClick:() => beginExam(setIdx, true)}
      ]);
      return;
    }
    showPreparing("Preparing your exam", "Getting your questions ready…");
    try {
      if (!await ensureSetAccess(idx)) return;
      const rows = await readSetRows(idx);
      if (state.user?.uid !== uid || state.screen !== "start") {closeModal(); return;}
      const set = examSet(idx, rows);
      set.sections = set.sections.filter(section => section.questions.length);
      if (!set.sections.length) throw new Error("This set has no questions.");
      void warmAsset(set.sections[0].questions[0].img,"high");
      const sections = structuredClone(set.sections);
      state.exam = {set,setIdx,sections,attemptId:uuid(),si:0,qi:0,left:set.duration*60,paused:false,
        answeredCount:0,maxReachable:0,startedAt:Date.now()};
      acquireExamLock(setIdx);
      saveExamState(state.exam);
      startTimer();
      void bumpStreak();
      closeModal();
      navigate("exam");
      void djLogMaterial("mock-test","set_"+String(idx));
    } catch (error) {closeModal(); toast(error.message,"err");}
  });
}

async function resumeExamFromSaved(saved) {
  return onceJob("resumeExam", async () => {
    if (saved.snapshot?.idx > 12) return resumeExtraExam(saved);
    const idx = saved.setIdx + 1;
    const failure = () => {clearExamState(); replaceNavigate("sets", {group:groupFor(idx)});};
    try {
      if (saved.uid !== state.user?.uid) return failure();
      if (!await ensureSetAccess(idx)) return failure();
      const current = setMeta(idx);
      const set = saved.snapshot;
      if (!set || (set.version ?? 0) !== current.version || saved.uid !== state.user?.uid) return failure();
      Object.assign(set, {duration:set.duration ?? current.duration,totalMarks:set.totalMarks ?? current.totalMarks,
        passMarks:set.passMarks ?? current.passMarks,number:setNumber(idx)});
      const sections = set.sections.map((section, si) => ({
        ...section,
        questions: section.questions.map((q, qi) => ({
          ...q,sel:saved.answers?.[si]?.[qi] ?? undefined,
          locked:!!saved.locked?.[si]?.[qi],played:saved.played?.[si]?.[qi] || 0
        }))
      }));
      const si = saved.si || 0;
      state.exam = {set,setIdx:saved.setIdx,attemptId:saved.attemptId,sections,si,qi:saved.qi||0,
        left:Math.max(0,set.duration*60-(Date.now()-saved.startedAt)/1000),paused:false,
        answeredCount:sections[si].questions.filter(q => q.sel !== undefined).length,
        maxReachable:saved.maxReachable||0,startedAt:saved.startedAt};
      startTimer();
      render();
    } catch (error) {failure(); toast(error.message,"err");}
  });
}
function startTimer() {
  if (state._tick) clearInterval(state._tick);
  if (state._lockTick) clearInterval(state._lockTick);
  state._perfStart = performance.now();
  state._perfLeftAtStart = state.exam.left;
  state._timeupShown = false;
  state._tick = setInterval(tick, 500);
  state._lockTick = setInterval(() => {
    if (state.exam) refreshExamLock(state.exam.setIdx);
  }, 15000);
  refreshExamLock(state.exam.setIdx);
}

function tick() {
  if(state.exam&&!examAccessAllowed(state.exam.set)){const premium=state.exam.set.access!=="free"&&!hasPremium();clearInterval(state._tick);stopAudio();state.exam=null;clearExamState();navigate(premium?"premium":"tests");return;}
  const ex = state.exam;
  if (!ex) { clearInterval(state._tick); return; }
  if (ex.paused) {
    state._perfStart = performance.now();
    state._perfLeftAtStart = ex.left;
    return;
  }
  const elapsedSec = (Date.now()-ex.startedAt)/1000;
  ex.left = Math.max(0, ex.set.duration*60-elapsedSec);
  const el = $("timerDisplay");
  if (el) {
    const secs = Math.ceil(ex.left);
    const label=el.querySelector("span")||el,text=`${pad(Math.floor(secs/60))}:${pad(secs%60)}`;
    if(label.textContent!==text)label.textContent=text;
    el.classList.toggle("low", ex.left <= 600);
  }
  if (ex.left <= 0 && !state._timeupShown) {
    state._timeupShown = true;
    clearInterval(state._tick);
    if (state._lockTick) { clearInterval(state._lockTick); state._lockTick = null; }
    finishExam();
  }
}

function bindExamEvents() {
  const ex = state.exam;
  const sec = ex.sections[ex.si];
  const q = sec.questions[ex.qi];

  document.querySelectorAll("[data-opt]").forEach(el => {
    el.onclick = () => selectOpt(+el.dataset.opt);
  });
  document.querySelectorAll("[data-jump]").forEach(el => {
    el.onclick = () => { if (!el.disabled) jumpTo(+el.dataset.jump); };
  });
  $("prevBtn").onclick = prevQ;
  $("nextBtn").onclick = nextQ;
  $("leaveBtn").onclick = askLeaveExam;
  const pb = $("playBtn");
  if (pb) pb.onclick = () => playAudio(q);
  const rb = $("replayBtn");
  if (rb) rb.onclick = () => playAudio(q);
}

function selectOpt(i) {
  const ex = state.exam;
  if (!ex) return;
  const sec = ex.sections[ex.si];
  const q = sec.questions[ex.qi];
  if (q.locked) return;
  q.sel = i;
  ex.answeredCount = sec.questions.filter(x => x.sel !== undefined).length;
  document.querySelectorAll(".opt").forEach((el, idx) => {el.classList.toggle("sel", idx === i);el.setAttribute("aria-pressed",String(idx===i));});
  const nextBtn = $("nextBtn"); if (nextBtn) nextBtn.disabled = false;
  const palette = document.querySelectorAll(".pal-btn");
  if (palette[ex.qi]) palette[ex.qi].classList.add("ans");
  const pbar = $("progressFill");
  if (pbar) pbar.style.width = (ex.answeredCount / sec.questions.length * 100) + "%";
  saveExamState(ex);
}

function jumpTo(i) {
  const ex = state.exam;
  if (!ex) return;
  const sec = ex.sections[ex.si];
  if (!sec) return;
  if (i < 0 || i >= sec.questions.length) return;
  if (i > ex.maxReachable) return;
  if (sec.questions[i]?.locked) return;
  stopAudio();
  ex.qi = i;
  saveExamState(ex);
  render();
}
function prevQ() {
  const ex = state.exam;
  if (!ex) return;
  if (ex.qi > 0) { stopAudio(); ex.qi--; saveExamState(ex); render(); }
}
function nextQ() {
  const ex = state.exam;
  if (!ex) return;
  const sec = ex.sections[ex.si];
  const q = sec.questions[ex.qi];
  if (q.sel === undefined) return;
  if (ex.qi < sec.questions.length - 1) {
    stopAudio();
    ex.qi++;
    if (ex.qi > ex.maxReachable) ex.maxReachable = ex.qi;
    saveExamState(ex);
    render();
  } else {
    finishSection();
  }
}
function finishSection() {
  const ex = state.exam;
  const sec = ex.sections[ex.si];
  const unanswered = sec.questions.filter(x => x.sel === undefined).length;
  const isLast = ex.si === ex.sections.length - 1;
  modal(isLast ? "Submit your exam?" : "Complete this section?",
    (unanswered ? `${unanswered} unanswered. ` : "") +
    (isLast ? "You cannot change answers after submitting." : "You cannot return to this section."),
    [
      { label: "Cancel", cls: "btn-ghost" },
      { label: isLast ? "Submit" : "Continue", cls: "btn-primary", onClick: () => {
        sec.questions.forEach(q => q.locked = true);
        if (isLast) finishExam();
        else {
          ex.si++; ex.qi = 0; ex.maxReachable = 0; ex.answeredCount=0; stopAudio();
          saveExamState(ex);
          render();
        }
      }}
    ]);
}

function askLeaveExam() {
  if (!state.exam) return;
  state.exam.paused = true;
  stopAudio();
  modal("Leave the exam?", "Progress will be lost and timer stops.",
    [
      { label: "Stay", cls: "btn-ghost", onClick: () => { if (state.exam) state.exam.paused = false; } },
      { label: "Leave", cls: "btn-danger", onClick: () => {
        state._confirmedLeave = true;
        history.back();
      }}
    ]);
}

async function finishExam() {
  if (state._tick) clearInterval(state._tick);
  if (state._lockTick) { clearInterval(state._lockTick); state._lockTick = null; }
  stopAudio();
  const ex = state.exam,submitUid=state.user?.uid;
  if (!ex || !submitUid || state._submitting) return;
  state._submitting=true;
  showPreparing("Preparing your result", "Calculating your score and section performance…");
  await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)));
  if(state.user?.uid!==submitUid||state.exam!==ex){state._submitting=false;return;} // Avoid saving an old exam to a changed account.
  const used = Math.min(ex.set.duration*60,Math.max(0,Math.round(ex.set.duration * 60 - ex.left)));

  let score = 0, correct = 0, unanswered = 0;
  const sections = ex.sections.map(s => {
    const items = s.questions.map((q, idx) => ({
      idx, q: q.q, p: q.p, img: q.img, au: q.au, o: q.o, explanation:q.explanation || "",
      ...(q.extraBankId?{sourceId:q.extraBankId,questionId:q.id}:{}),
      correctAns: q.a, yourAns: q.sel
    }));
    let c = 0, u = 0;
    s.questions.forEach(q => {
      if (q.sel === undefined) u++;
      else if (q.sel === q.a) c++;
    });
    const max = s.questions.reduce((sum,q) => sum + (q.marks || s.marks), 0);
    const sc = s.questions.reduce((sum,q) => sum + (q.sel === q.a ? (q.marks || s.marks) : 0), 0);
    score += sc; correct += c; unanswered += u;
    return { name: s.name, short: s.short, marks: s.marks, score: sc, max, items };
  });

  const totalQ=ex.sections.reduce((n,s)=>n+s.questions.length,0);
  const originalFullMarks=sections.reduce((n,s)=>n+s.max,0);
  sections.forEach(s=>{s.score=+(s.score*ex.set.totalMarks/originalFullMarks).toFixed(2);s.max=+(s.max*ex.set.totalMarks/originalFullMarks).toFixed(2);});
  score=Math.round(score*ex.set.totalMarks/originalFullMarks);
  const wrong = totalQ - correct - unanswered;
  const percentage = Math.round(score / ex.set.totalMarks * 100);
  const attemptId = `attempt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const previous = state.results.find(row => row.setIdx === ex.set.idx);
  const result = {
    ownerUid:submitUid,
    attemptCount: (previous?.attemptCount || 0) + 1,
    cloudSaved: false, attemptId: ex.attemptId || attemptId,
    setIdx: ex.set.idx, setName: ex.set.name, passMarks:ex.set.passMarks,
    ...(ex.set.idx>12?{source:ex.set.source||"ai",sourceId:ex.set.extraId||ex.set.aiId||"random",sourceVersions:ex.set.sources||[{id:ex.set.extraId||ex.set.aiId,version:ex.set.version}]}:{}),
    score, maxScore: ex.set.totalMarks, percentage,
    correct, wrong, unanswered, sections, timeUsed: used,
    startedAt: new Date(ex.startedAt).toISOString(),
    submittedAt: new Date().toISOString()
  };

  const sessionSaved=saveResult(result),pendingSaved=djQueuePendingResult(state.user?.uid,result);
  if(!pendingSaved)toast("Keep this page open until cloud saving completes.","warn");
  if (result.setIdx <= 12) {
    state.results = latestBySet([result, ...state.results, ...(loadResultsCache(submitUid,true)||[])]);
    // Update the existing complete progress snapshot immediately. Do not turn
    // an absent snapshot into a misleading partial cache.
    saveResultsCache(submitUid, state.results, true);
  }
  saveLocalAttempts();
  clearExamState();
  // The new attempt is already in state and browser storage; do not force a cloud refresh.

  state._submitting=false;
  const setIdx = ex.setIdx;
  state.exam = null;
  releaseExamLock(setIdx);

  closeModal();
  replaceNavigate("result");
  saveResultToDb(result).then(()=>{if(state.screen==="result" && loadResult()?.setIdx===result.setIdx)render();}).catch(error=>{console.warn("Result kept on this browser",error);if(state.screen==="result")toast(pendingSaved?"Result kept on this browser. Cloud save is pending.":"Cloud save is pending. Keep this page open and retry.","warn");});
}


function resultWithoutQuestions(row) {
  const sections=(row.sections||[]).map(({items,...section}) => ({...section,items:items?.map(({yourAns,correctAns}) => ({yourAns,correctAns}))||[]}));
  return {...row,sections};
}

function cloudResult(row) {
  const {attemptId,setIdx,setName,score,maxScore,percentage,correct,wrong,unanswered,timeUsed,startedAt,attemptCount,passMarks} = row;
  const {sections} = resultWithoutQuestions(row);
  return JSON.parse(JSON.stringify({
    attemptId: attemptId || row.id, setIdx, setName, score, maxScore, percentage, passMarks,
    correct, wrong, unanswered, sections, timeUsed, startedAt, attemptCount,
    cloudSaved: true, scoreSource: "browser"
  }));
}

function leaderboardSummary(rows) {
  const percentageSum = rows.reduce((sum, row) => sum + row.percentage, 0);
  const totalTimeUsed = rows.reduce((sum, row) => sum + row.timeUsed, 0);
  return {
    averagePercentage: Math.round(percentageSum * 100 / rows.length) / 100,
    setCount: rows.length, completedSets: rows.map(row => row.setIdx), totalTimeUsed
  };
}

async function writeLatestResultsLegacy(uid, incoming) {
  const group = incoming ? groupFor(incoming.setIdx) : OCT;
  const ids = groupSetIds(group);
  const refs = ids.map(idx => doc(db,"users",uid,"latestResults",setKey(idx)));
  const userRef = doc(db, "users", uid);
  return runTransaction(db, async tx => {
    const [user, ...snapshots] = await Promise.all([tx.get(userRef), ...refs.map(ref => tx.get(ref))]);

    if (!user.exists() || (!state.isAdmin && user.data().status !== "active")) {
      throw new Error("Active premium is required to save results");
    }
    const existing = snapshots.filter(snapshot => snapshot.exists()).map(snapshot => snapshot.data());
    const rows = new Map(existing.map(row => [row.setIdx, row]));
    const changes = new Map();

    if (incoming) {
      const previous = changes.get(incoming.setIdx) || rows.get(incoming.setIdx);
      const sameAttempt = previous?.attemptId === incoming.attemptId;
      if (!sameAttempt && (!previous || resultTime(incoming) >= resultTime(previous))) {
        changes.set(incoming.setIdx, {
          ...incoming, attemptCount: Math.max((previous?.attemptCount || 0) + 1, incoming.attemptCount || 1)
        });
      }
    }
    for (const [setIdx, row] of changes) {
      const data = {
        ...cloudResult(row),
        submittedAt: row.submittedAt?.toMillis ? row.submittedAt : new Date(resultTime(row)),
        savedAt: serverTimestamp()
      };
      tx.set(refs[ids.indexOf(setIdx)], data);
      if (row.sections?.some(section => section.items?.some(item => typeof item.q === "string"))) {
        tx.set(doc(db,"users",uid,"resultReviews",setKey(setIdx)), {
          attemptId:data.attemptId, sections:JSON.parse(JSON.stringify(row.sections)), savedAt:serverTimestamp()
        });
      }
      rows.set(setIdx, { ...data, submittedAt: row.submittedAt, savedAt: Date.now() });
    }
    const latest = [...rows.values()];
    if (changes.size) {
      const currentRanking={...leaderboardSummary(latest),name:String(user.data().name||"Student").slice(0,80),streak:Number(user.data().streak?.count)||0,scoreSource:"browser",updatedAt:serverTimestamp()};
      tx.set(doc(db,GROUPS[group].leaderboard,uid),currentRanking);

    }
    return latest;
  });
}

// Use existing per-student ranking as a delta summary. Legacy fallback retains
// exact old reconciliation and all security rules still verify all six results.
class DJRankRepair extends Error {}
function djRankDelta(rank, previous, incoming, ids) {
  const sets = rank?.completedSets;
  if (!Array.isArray(sets) || sets.length !== rank.setCount ||
      new Set(sets).size !== sets.length || sets.some(x=>!ids.includes(x)) ||
      sets.includes(incoming.setIdx) !== !!previous ||
      !Number.isFinite(rank.averagePercentage) || !Number.isFinite(rank.totalTimeUsed)) throw new DJRankRepair('Legacy ranking needs reconciliation');
  const total = Math.round(rank.averagePercentage * rank.setCount) - (previous?.percentage||0) + incoming.percentage;
  const time = rank.totalTimeUsed - (previous?.timeUsed||0) + incoming.timeUsed;
  const completedSets = [...new Set([...sets,incoming.setIdx])].sort((a,b)=>a-b);
  if (total < 0 || total > completedSets.length*100 || time < 0) throw new DJRankRepair('Invalid aggregate');
  return {averagePercentage:Math.round(total*100/completedSets.length)/100,
    setCount:completedSets.length,completedSets,totalTimeUsed:time};
}
async function writeLatestResults(uid,incoming) {
  if (!incoming) return writeLatestResultsLegacy(uid,incoming);
  const group=groupFor(incoming.setIdx), ids=groupSetIds(group);
  const userRef=doc(db,'users',uid), resultRef=doc(db,'users',uid,'latestResults',setKey(incoming.setIdx)),
    rankRef=doc(db,GROUPS[group].leaderboard,uid);
  try {
    return await runTransaction(db,async tx=>{
      const [user,old,ranking]=await Promise.all([tx.get(userRef),tx.get(resultRef),tx.get(rankRef)]);
      if (!user.exists() || (!state.isAdmin && user.data().status!=='active')) throw Error('Active account is required to save results');
      const before=old.data();
      if (before && (before.attemptId===incoming.attemptId || resultTime(before)>resultTime(incoming))) return [before];
      if (!ranking.exists()) throw new DJRankRepair('Existing ranking not initialized');
      const summary=djRankDelta(ranking.data(),before,incoming,ids);
      const row={...incoming,attemptCount:Math.max((before?.attemptCount||0)+1,incoming.attemptCount||1)};
      const data={...cloudResult(row),submittedAt:row.submittedAt?.toMillis?row.submittedAt:new Date(resultTime(row)),savedAt:serverTimestamp()};
      tx.set(resultRef,data);
      if(row.sections?.some(section=>section.items?.some(item=>typeof item.q==='string')))
        tx.set(doc(db,'users',uid,'resultReviews',setKey(row.setIdx)),{attemptId:data.attemptId,sections:JSON.parse(JSON.stringify(row.sections)),savedAt:serverTimestamp()});
      tx.set(rankRef,{...summary,name:String(user.data().name||'Student').slice(0,80),streak:Number(user.data().streak?.count)||0,scoreSource:'browser',updatedAt:serverTimestamp()});
      return [{...data,submittedAt:row.submittedAt,savedAt:Date.now()}];
    });
  } catch(e) {
    // Rules still check each result; an inconsistent historical summary cannot commit.
    // Only fall back for reconciliation/validation, never retry an uncertain network commit.
    if(e instanceof DJRankRepair) return writeLatestResultsLegacy(uid,incoming);
    throw e;
  }
}
// Persist compact pending attempts by account/attempt, not entire question bank data.
const djPendingMemory=new Map();
const djPendingPrefix=uid=>"dj_pending_result_"+encodeURIComponent(uid)+":";
function djPendingKey(uid,id){return djPendingPrefix(uid)+encodeURIComponent(id);}
function djQueuePendingResult(uid,result){
 if(!uid||!result?.attemptId||result.cloudSaved||deploymentReadOnly())return false;
 const key=djPendingKey(uid,result.attemptId);
 const compact=result.setIdx<=12?resultWithoutQuestions(result):compactExtraResult(result);
 delete compact.ownerUid;djPendingMemory.set(key,compact);
 try{djLocalStorage.setItem(key,JSON.stringify(compact));return true;}catch{return false;}
}
function djPendingResults(uid){
 const prefix=djPendingPrefix(uid),out=new Map([...djPendingMemory].filter(([k])=>k.startsWith(prefix)));
 try{for(let i=0;i<window.localStorage.length;i++){const name=window.localStorage.key(i);if(!name?.startsWith(DJ_STORAGE_SCOPE+prefix))continue;const key=name.slice(DJ_STORAGE_SCOPE.length),row=JSON.parse(djLocalStorage.getItem(key)||"null");if(row?.attemptId&&row.cloudSaved===false)out.set(key,row);}}catch{}
 return [...out.values()].sort((a,b)=>resultTime(a)-resultTime(b));
}
function djClearPendingResult(uid,id){const key=djPendingKey(uid,id);djPendingMemory.delete(key);try{djLocalStorage.removeItem(key);}catch{}}
let djPendingRetry=null;
const djResultRetryMemory=new Map();
function djResultRetryKey(uid){return "dj_pending_retry_"+uid;}
function djResultRetryUntil(uid){let until=djResultRetryMemory.get(uid)||0;try{until=Math.max(until,Number(djLocalStorage.getItem(djResultRetryKey(uid)))||0);}catch{}return until;}
function djRecordResultRetry(uid,error){const until=Date.now()+djOptionalRetryDelay(error,300000);djResultRetryMemory.set(uid,until);try{djLocalStorage.setItem(djResultRetryKey(uid),String(until));}catch{}}
function djClearResultRetry(uid){djResultRetryMemory.delete(uid);try{djLocalStorage.removeItem(djResultRetryKey(uid));}catch{}}
async function djResumePendingResults(){
 const uid=state.user?.uid;if(!uid||!state.authoritativeProfile||state.exam||state.practice||document.hidden||navigator.onLine===false||deploymentReadOnly()||securityIsBlocked(state.profile)||djPendingRetry||Date.now()<djResultRetryUntil(uid))return;
 const rows=djPendingResults(uid);if(!rows.length)return;
 const job=(async()=>{for(const row of rows){
  if(state.user?.uid!==uid||state.exam||state.practice||document.hidden||navigator.onLine===false)break;
  const current=loadResult(),result=current?.attemptId===row.attemptId?current:row;
  try{await saveResultToDb(result);}catch(e){console.warn("Pending result remains on device",e.code||e.message);break;}
 }if(state.screen==="result"&&state.user?.uid===uid)render();})();djPendingRetry=job;try{await job;}finally{if(djPendingRetry===job)djPendingRetry=null;}
}
async function saveResultToDb(result){
 const uid=requireSession();
 if(result.ownerUid&&result.ownerUid!==uid)throw Error("This result belongs to another account.");
 return onceJob("persist-attempt:"+result.attemptId,async()=>{
  djQueuePendingResult(uid,result);
  try{const saved=await djSaveResultToDbCore(result);djClearPendingResult(uid,result.attemptId);djClearResultRetry(uid);return saved;}catch(error){djRecordResultRetry(uid,error);throw error;}
 });
}
async function djSaveResultToDbCore(result) {
  if (result.setIdx > 12) return result.source==='official'?saveAdditionalOfficialResult(result):saveExtraResult(result);
  return onceJob(`save-result:${result.attemptId}`, async () => {
    const uid = requireSession();
    const group = groupFor(result.setIdx);

    if (state.user?.uid !== uid) throw new Error("Please sign in again");
    const latest = await writeLatestResults(uid, result);
    djQueueRankSync(uid,true);
    if (state.user?.uid !== uid) return;
    const saved = latest.find(row => row.setIdx === result.setIdx);
    state.results = latestBySet([...latest, ...state.results.filter(row => row.attemptId !== result.attemptId)]);
    saveLocalAttempts();
    if (saved?.attemptId === result.attemptId && loadResult()?.attemptId === result.attemptId) saveResult({...result,...saved,sections:result.sections});
    saveResultsCache(uid, state.results, true);
    if(saved)djRememberStartResult(uid,result.setIdx,saved);
    clearFastReads("progress-results",`latest:${result.setIdx}`,`leaderboard:${groupFor(result.setIdx)}`);
    loadedViews.delete(`${uid}:results`);
    loadedViews.delete(`${uid}:start-result:${result.setIdx}`);
    loadedViews.delete(`${uid}:leaderboard:${groupFor(result.setIdx)}`);
  });
}
let audioPlayer;

const PAGE_AUDIO = REPO_BASE + "audio/";
const RAW_AUDIO = "https://raw.githubusercontent.com/deepakrajpant/Info/main/audio/";
const SITE_AUDIO = "https://drpant.com.np/audio/";
const MAX_AUDIO_BYTES = 12 * 1024 * 1024;

function audioSources(source) {
  const url = resolveUrl(source);
  const base = [PAGE_AUDIO, RAW_AUDIO, SITE_AUDIO].find(prefix => url.startsWith(prefix));
  if (!base) return [url];
  const path = url.slice(base.length);
  const primary = location.origin === "https://drpant.com.np" ? SITE_AUDIO : PAGE_AUDIO;
  return [primary + path, RAW_AUDIO + path];
}

function shouldPrepareAudio(sources) {
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return appleMobile && sources.some(url => url.startsWith(RAW_AUDIO) && /\.mp3(?:[?#]|$)/i.test(url));
}

function detectedAudioType(bytes, declaredType) {
  const tag = (position, value) => [...value].every((letter, index) =>
    bytes[position + index] === letter.charCodeAt(0));
  if (tag(4, "ftyp")) return "audio/mp4";
  if (tag(0, "ID3") || (bytes[0] === 0xff && (bytes[1] & 0xe6) === 0xe2)) return "audio/mpeg";
  if (tag(0, "RIFF") && tag(8, "WAVE")) return "audio/wav";
  if (tag(0, "OggS")) return "audio/ogg";
  if (tag(0, "fLaC")) return "audio/flac";
  const type = (declaredType || "").split(";")[0].toLowerCase().trim();
  return type.startsWith("audio/") ? type : "";
}

async function fetchPlayableAudio(sources, signal) {
  for (const url of sources) {
    if (signal.aborted) break;
    if (!/^https?:\/\//i.test(url)) continue;
    const request = new AbortController();
    const abort = () => request.abort();
    signal.addEventListener("abort", abort, {once: true});
    const timer = setTimeout(abort, 10000);
    try {
      const response = await fetch(url, {signal: request.signal});
      if (!response.ok || response.status === 206 ||
          Number(response.headers.get("Content-Length")) > MAX_AUDIO_BYTES) continue;
      const file = await response.blob();
      if (!file.size || file.size > MAX_AUDIO_BYTES) continue;
      const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
      const type = detectedAudioType(head, file.type);
      if (type) return file.slice(0, file.size, type);
    } catch {
      // A blocked or unavailable host can still have a working mirror.
    } finally {
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
    }
  }
  return null;
}

function prepareAudio(playback) {
  const controller = new AbortController();
  playback.download = controller;
  playback.triedPrepared = true;
  updateAudioUI(playback);
  void fetchPlayableAudio(playback.sources, controller.signal).then(file => {
    if (state._audio !== playback || controller.signal.aborted) return;
    playback.download = null;
    if (file) {
      playback.blobUrl = URL.createObjectURL(file);
      startAudio(playback, playback.blobUrl);
    } else if (!playback.triedDirect) {
      startAudio(playback, playback.sources[0]);
    } else {
      failAudio(playback);
    }
  });
}

function failAudio(playback) {
  playback.attempt++;
  playback.failed = true;
  playback.player.pause();
  updateAudioUI(playback);
  toast("Audio could not load. Check your connection and tap Play to try again.", "err");
}
function nativeAudioMarkup(source) {
  const sources = audioSources(source);
  return '<audio controls preload="none">' +
    sources.map(url => '<source src="' + esc(url) + '">').join("") +
    '</audio>';
}

function stopAudio(keep=null) {
  document.querySelectorAll("audio").forEach(a=>{if(a!==keep)a.pause();});
  stopJapaneseSpeech();
  const playback = state._audio;
  state._audio = null;
  if (playback) {
    clearTimeout(playback.timer);
    playback.download?.abort();
    const a = playback.player;
    a.onwaiting=a.onstalled=a.oncanplay=null;
    a.onerror = a.onplaying = a.ontimeupdate = a.onloadedmetadata =
      a.onpause = a.onplay = a.onended = null;
    a.pause();
    a.removeAttribute("src");
    a.load();
    if (playback.blobUrl) URL.revokeObjectURL(playback.blobUrl);
  }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

function updateAudioUI(playback){if(state._audio!==playback)return;const {player:a,question,unlimited,offset}=playback,time=playback.failed?offset:a.currentTime,loading=!!playback.download||!a.paused&&a.readyState<2,button=$('playBtn'),clock=$('audioTime'),progress=$('audioProgress'),left=$('audioLeft');if(button){button.textContent=playback.failed?'Retry':loading?'Loading…':a.paused?'Play':'Pause';button.setAttribute('aria-label',playback.failed?'Retry audio':loading?'Audio loading':a.paused?'Play audio':'Pause audio');}if(clock)clock.textContent=audioClock(time)+' / '+audioClock(a.duration);if(progress)progress.value=Number.isFinite(a.duration)&&a.duration>0?time/a.duration*100:0;if(left)left.textContent=(playback.failed?'Audio unavailable. Tap Retry. ':loading?'Loading audio… ':a.ended?'Finished. ':a.paused?(a.readyState>=2?'Ready / paused. ':'Ready. '):'Playing. ')+(unlimited?'Unlimited practice':Math.max(0,MAX_PLAYS-(question.played||0))+' plays left');}

function startAudio(playback, source) {
  const {player: a, sources} = playback;
  const attempt = ++playback.attempt;
  const isCurrent = () => state._audio === playback && playback.attempt === attempt;
  clearTimeout(playback.timer);

  const recover = () => {
    if (!isCurrent()) return;
    clearTimeout(playback.timer);
    if (Number.isFinite(a.currentTime) && a.currentTime > 0) playback.offset = a.currentTime;
    if (playback.blobUrl && a.src === playback.blobUrl) {
      a.removeAttribute("src");
      a.load();
      URL.revokeObjectURL(playback.blobUrl);
      playback.blobUrl = null;
      if (!playback.triedDirect) {
        startAudio(playback, sources[0]);
        return;
      }
    } else {
      if (playback.index + 1 < sources.length) {
        startAudio(playback, sources[++playback.index]);
        return;
      }
      if (!playback.triedPrepared) {
        playback.attempt++;
        a.pause();
        prepareAudio(playback);
        return;
      }
    }
    failAudio(playback);
  };

  a.onerror = recover;
  a.onwaiting=a.onstalled=a.oncanplay=()=>updateAudioUI(playback);
  a.onplaying = () => {
    if (!isCurrent()) return;
    clearTimeout(playback.timer);
    if (!playback.counted) {
      playback.question.played = (playback.question.played || 0) + 1;
      playback.counted = true;
      if (state.exam) saveExamState(state.exam);
    }
    updateAudioUI(playback);
  };
  if (source) {
    if (source !== playback.blobUrl) playback.triedDirect = true;
    playback.failed = false;
    a.onloadedmetadata = () => {
      if (state._audio !== playback) return;
      if (playback.offset > 0 && (!Number.isFinite(a.duration) || playback.offset < a.duration)) {
        try { a.currentTime = playback.offset; } catch {}
      }
      updateAudioUI(playback);
    };
    a.src = source;
  }

  playback.timer = setTimeout(recover, 15000);
  // Keep the first play() call inside the original Play tap for mobile browsers.
  a.play()?.catch(error => {
    if (!isCurrent()) return;
    if (error.name === "NotAllowedError") {
      clearTimeout(playback.timer);
      updateAudioUI(playback);
      toast("Audio ready. Tap Play to start it.", "warn");
      return;
    }
    recover();
  });
}

function playAudio(q) {
  if(ttsPlayback?.q===q){stopJapaneseSpeech();if($("playBtn"))$("playBtn").textContent="Play";return;}
  if (!q?.au) return;
  const current = state._audio;
  if (current?.question === q && !current.player.ended) {
    if (current.download) return;
    if (current.failed) {
      current.index = 0;
      current.failed = false;
      current.triedDirect = current.triedPrepared = false;
      beginAudio(current);
    } else if (current.player.paused) {
      startAudio(current);
    } else {
      current.attempt++;
      clearTimeout(current.timer);
      current.player.pause();
      updateAudioUI(current);
    }
    return;
  }

  const unlimited = !!state.practice;
  if (!unlimited && (q.played || 0) >= MAX_PLAYS) return toast("Audio playback limit reached", "warn");
  stopAudio();
  if (q.au.startsWith("tts:")) { speakJapanese(q,unlimited); return; }

  if (!audioPlayer) {
    audioPlayer = new Audio();
    audioPlayer.preload = "none";
  }
  const playback = state._audio = {
    player: audioPlayer, question: q, unlimited, sources: audioSources(q.au),
    index: 0, offset: 0, attempt: 0, timer: null, counted: false, failed: false,
    triedPrepared: false, triedDirect: false, download: null, blobUrl: null
  };
  audioPlayer.ontimeupdate = audioPlayer.onpause = audioPlayer.onplay =
    audioPlayer.onended = () => updateAudioUI(playback);
  beginAudio(playback);
}

function beginAudio(playback) {
  if (shouldPrepareAudio(playback.sources)) {
    prepareAudio(playback);
  } else {
    startAudio(playback, playback.sources[0]);
  }
}

/* ============ PRACTICE ============ */
async function startPractice(sectionKey) {
 if(!djIsTestShown("practice"))return toast("Section practice is currently hidden.","warn");
 if (!SECTIONS.some(s=>s.key===sectionKey)) return;
 return onceJob("practice-pool",async()=>{
  const uid=requireSession();showPreparing("Section practice","Preparing 50 different questions…");
  try {const pool=await mixedQuestionPool();if(uid!==state.user?.uid || state.screen!=="practice")return;
   const questions=shuffleQuestions(pool.filter(q=>q.section===sectionKey)).slice(0,50);
   if(questions.length<50)throw Error("This section needs at least 50 published questions. Ask admin to add more.");
   const meta=SECTIONS.find(s=>s.key===sectionKey);state.practice={sections:[{...meta,questions,count:50}],si:0,qi:0,answeredCount:0,maxReachable:0};
   closeModal();renderPracticeScreen();void djLogMaterial("section-practice",sectionKey);
  }catch(e){toast(e.message,"err");}finally{closeModal();}
 });
}

function renderPracticeScreen() {
  const root = $("app");
  const pr = state.practice;
  if (!pr) return renderPractice();
  const sec = pr.sections[0];
  const q = sec.questions[pr.qi];
  const mediaHTML = mediaMarkup(q);
  const optsHTML = q.o.slice(0, q.o[3] ? 4 : 3).map((t, i) => `
    <button class="opt ${q.sel === i ? "sel" : ""}" data-popt="${i}" aria-pressed="${q.sel===i}">
      <div class="opt-ltr">${"ABCD"[i]}</div>
      <div class="opt-tx">${djFuriganaPlain(t)}</div>
    </button>`).join("");
  const isLast = pr.qi === sec.questions.length - 1;
  root.innerHTML = `
    <div class="exam-bar"><div class="exam-bar-inner">
      <button class="xback" id="leaveBtn" aria-label="Leave test"></button>
      <div class="exam-info">
        <b>Practice · ${esc(sec.name)}</b>
        <span>Q ${pr.qi + 1} of ${sec.questions.length}</span>
      </div>
    </div></div>
    <div class="wrap" style="padding-bottom:40px">
      <div class="progress-bar"><i id="progressFill" style="width:${(pr.answeredCount / sec.questions.length) * 100}%"></i></div>
      <div class="palette">${sec.questions.map((qq, i) =>
        `<button class="pal-btn ${qq.sel !== undefined ? "ans" : ""} ${i === pr.qi ? "cur" : ""}"
          ${i > pr.maxReachable ? "disabled" : ""} data-pjump="${i}">${i + 1}</button>`).join("")}</div>
      <div class="q-card">
        <div class="q-meta">
          <span class="q-num">Q ${pr.qi + 1} of ${sec.questions.length}</span>
          <span class="q-tag">${esc(sec.short)}</span>
        </div>
        <div class="q-text">${questionHTML(q.q)}</div>
        ${q.p ? `<div class="passage">${djFuriganaPassage(q.p)}</div>` : ""}
        ${mediaHTML}
        <div class="opts">${optsHTML}</div>${questionActions()}
      </div>
      <div class="exam-nav">
        <button class="btn btn-ghost" id="prevBtn" ${pr.qi === 0 ? "disabled" : ""}>← Previous</button>
        <button class="btn btn-primary" id="nextBtn" ${q.sel === undefined ? "disabled" : ""}>${isLast ? "Finish " : "Next →"}</button>
      </div>
    </div>`;
  document.querySelectorAll("[data-popt]").forEach(el => el.onclick = () => practiceSelect(+el.dataset.popt));
  document.querySelectorAll("[data-pjump]").forEach(el => el.onclick = () => {
    if (!el.disabled) { stopAudio(); pr.qi = +el.dataset.pjump; renderPracticeScreen(); }
  });
  $("prevBtn").onclick = () => { if (pr.qi > 0) { stopAudio(); pr.qi--; renderPracticeScreen(); } };
  $("nextBtn").onclick = () => {
    if (q.sel === undefined) return;
    if (pr.qi < sec.questions.length - 1) {
      stopAudio(); pr.qi++;
      if (pr.qi > pr.maxReachable) pr.maxReachable = pr.qi;
      renderPracticeScreen();
    } else finishPractice();
  };
  $("leaveBtn").onclick = () => {
    modal("Leave practice?", "Your progress will not be saved.",
      [{ label:"Stay", cls:"btn-ghost" },
       { label:"Leave", cls:"btn-danger", onClick: () => { stopAudio(); state.practice = null; navigate("practice"); } }]);
  };
  if ($("playBtn")) $("playBtn").onclick = () => playAudio(q);
  securityProtect(root);
  bindMedia();
  bindFastButtons(root);
}
function practiceSelect(i) {
  const pr = state.practice;
  if (!pr) return;
  const sec = pr.sections[0];
  sec.questions[pr.qi].sel = i;
  pr.answeredCount = sec.questions.filter(x => x.sel !== undefined).length;
  document.querySelectorAll(".opt").forEach((el, idx) => {el.classList.toggle("sel", idx === i);el.setAttribute("aria-pressed",String(idx===i));});
  const nb = $("nextBtn"); if (nb) nb.disabled = false;
  const palette = document.querySelectorAll(".pal-btn");
  if (palette[pr.qi]) palette[pr.qi].classList.add("ans");
  const pb = $("progressFill");
  if (pb) pb.style.width = (pr.answeredCount / sec.questions.length * 100) + "%";
}
function finishPractice() {
  const sec = state.practice.sections[0];
  let correct = 0;
  sec.questions.forEach(q => { if (q.sel === q.a) correct++; });
  const total = sec.questions.length;
  modal("Practice Complete", `<div class="center">
    <div style="font-size:48px;margin-bottom:8px">${correct/total >= 0.7 ? "" : ""}</div>
    <h3 style="font-size:32px;color:var(--purple);margin-bottom:4px">${correct}/${total}</h3>
    <p class="muted">${Math.round(correct/total*100)}% correct</p>
  </div>`, [{ label: "Done", cls: "btn-primary", onClick: () => {
    stopAudio();state.practice = null;
    navigate("home");
  }}]);
}

/* ============ SHARE ============ */
async function shareResult() {
  const r = loadResult();
  if (!r) return;
  const pass = r.score >= (r.passMarks ?? state.passMarks);
  const text = ` I scored ${Math.round(r.score)}/${r.maxScore} (${r.percentage}%) on Dream Japan JFT Mock Test!\n${r.setIdx<=12?`Set ${setNumber(r.setIdx)} · `:""}${r.setName}\n${pass ? " PASSED" : " Practicing hard"}\n#JFT #DreamJapan`;
  if (navigator.share) {
    try { await navigator.share({ title: "Dream Japan JFT Result", text }); return; } catch {}
  }
  try { await navigator.clipboard.writeText(text); toast("Copied to clipboard ", "ok"); }
  catch { modal("Share Result", `<p style="white-space:pre-line;font-size:13px">${esc(text)}</p>`); }
}

/* ============ ADMIN BINDINGS ============ */
function bindAdminTab() {
  if (adminTab === "experience") {bindExperienceAdmin();return;}
  if (adminTab === "security") securityBindAdmin();
  if (adminTab === "overview") {
    loadStats();
    $("refreshStats").onclick = () => loadStats(true);
  }
  if (adminTab === "students") {
const search = $("studentSearch");
    search.value = state._studentDraft ?? state._studentSearch ?? "";
    $("studentFilter").value = state._studentFilter || "all";
    search.oninput=()=>{state._studentDraft=search.value;};
    $("djStudentSearchForm").onsubmit=event=>{event.preventDefault();state._studentDraft=search.value;void filterStudents(true);};
    $("studentFilter").onchange = () => { $("djStudentDates").hidden=$("studentFilter").value!=="premium-date"; if($("djStudentDates").hidden) filterStudents(false,true); };
    $("djDateFrom").value=state._djDateFrom||""; $("djDateTo").value=state._djDateTo||"";
    $("djStudentDates").hidden=$("studentFilter").value!=="premium-date";
    $("djApplyDate").onclick=()=>{try{djDateRange();state._djDateFrom=$("djDateFrom").value;state._djDateTo=$("djDateTo").value;filterStudents(false,true);}catch(e){toast(e.message,"err");}};
    $("djCsvExport").onclick=()=>djAdminRowsAction("csv");
    $("djBulkRevoke").onclick=()=>djAdminRowsAction("revoke");
    $("djGlobalAudit").onclick=()=>djOpenAudit(null);
    const freshEntry=!!state._djFreshStudentsEntry;state._djFreshStudentsEntry=false;void loadStudents(freshEntry);
  }
  if (adminTab === "requests") loadRequests();
  if (adminTab === "reports") {
    $("reportFilter").onchange = () => loadQuestionReports();
    $("refreshReports").onclick = () => {djInvalidateAdminPages("admin-report-page:");djInvalidateAdminPages("admin-extra-report:");$("extraReportList")?.closest("section")?.remove();void mountExtraReports();return loadQuestionReports();};
    loadQuestionReports();
  }
  if (adminTab === "questions") {
    $("qSearch").oninput = debounce(filterQuestions);
    bindSetPicker(clearQuestionFilterResults);
    $("qSection").onchange=()=>{if($("qSection").value)djRememberQuestionSelection(undefined,$("qSection").value);filterQuestions();};
    $("setPreview").onclick=()=>previewSet();
    $("deleteSelected").onclick=deleteSelected;
    $("selectAll").onchange=e=>document.querySelectorAll("[data-qcheck]").forEach(c=>c.checked=e.target.checked);
    $("addQBtn").onclick = () => openQEditor(null);
    $("refreshQ2").onclick = ()=>{clearQCache();clearQuestionFilterResults();};
    $("applyQuestionFilters").onclick=loadQs;clearQuestionFilterResults();
  }
  if (adminTab === "settings") {
    $("saveConfig").onclick=async()=>{try{appConfig={...appConfig,esewaNumber:$("cfgEsewa").value.trim(),whatsappNumber:$("cfgWhatsapp").value.trim(),qrPath:$("cfgQR").value.trim(),installPromptEnabled:$("cfgInstall").checked};await setDoc(doc(db,"appConfig","main"),{esewaNumber:appConfig.esewaNumber,whatsappNumber:appConfig.whatsappNumber,qrPath:appConfig.qrPath,installPromptEnabled:appConfig.installPromptEnabled},{merge:true});clearFastReads("config");void publicCache("main",appConfig);toast("Settings saved","ok");}catch(e){toast(e.message,"err");}};
    $("djSaveRenewal").onclick=async()=>{try{if(!state.isAdmin)throw Error("Admin required");const raw=$("djRenewalPercent").value,pct=Number(raw);if(raw===""||!Number.isInteger(pct)||pct<0||pct>100)throw Error("Enter a whole percentage from 0 to 100.");const offer={renewalEnabled:$("djRenewalOn").checked,renewalPercent:pct,renewalCondition:$("djRenewalCondition").value,renewalBegins:$("djRenewalBegin").value,renewalEnds:$("djRenewalEnd").value};if(offer.renewalBegins&&offer.renewalEnds&&offer.renewalBegins>offer.renewalEnds)throw Error("Offer end must be on or after start.");if(!await confirmAction("Save this renewal offer for future verified purchases?"))return;const batch=writeBatch(db);batch.set(doc(db,"appConfig","main"),offer,{merge:true});batch.set(doc(collection(db,"adminAuditLogs")),{admin:requireSession(),action:"renewalOfferSettings",offer,createdAt:serverTimestamp()});await batch.commit();djInvalidateAuditPages();appConfig={...appConfig,...offer};clearFastReads("config");void publicCache("main",appConfig);toast("Renewal offer saved","ok");}catch(e){toast(e.message,"err");}};
    $("djViewRenewalOffer").onclick=()=>djViewSavedRenewalOffer();
    $("addPlan").onclick=()=>editPlan();
    document.querySelectorAll("[data-edit-plan]").forEach(b=>b.onclick=()=>editPlan(b.dataset.editPlan));
bindSetPicker();
    $("exportBtn").onclick = exportJSON;
    $("importBtn").onclick = importJSON;
    $("exportLegacy").onclick = exportLegacyBank;
    $("splitLegacy").onclick = splitLegacyBank;
    $("indexStudents").onclick = indexStudentDirectory;
    bindMockSettingsPanel();
    bindPastPublicationPanel();
  }
}

const studentCountQueries = {
  statTotal:"all",statActive:"active",statBlocked:"blocked",statPremium:"premium",
  statOnline:"online",statToday:"today",statExpired:"expired"
};
const djStudentEntryJobs=new Map();
let studentQueryEpoch = 0;
let studentLoadToken = 0;
let studentQueryClock = Date.now();
let djStudentOnlinePageClock=0,djStudentOnlineEpoch=0;
const djStudentRowChanges=new Map();
function djRememberStudentChange(uid,patch){if(!state.isAdmin||!uid||!patch)return;clearFastReads("student-detail:"+uid);const key=readScope("student-change:"+uid);const old=djStudentRowChanges.get(key);djStudentRowChanges.set(key,{patch:{...(old?.patch||{}),...patch},at:Date.now()});if(djStudentRowChanges.size>500)djStudentRowChanges.delete(djStudentRowChanges.keys().next().value);}
function djStudentMatchesFilter(u,filter,now){const expiry=membershipUntil(u.premium?.expiry),start=membershipUntil(u.premium?.start);switch(filter){case "active":case "blocked":return u.status===filter;case "free":return !u.premium;case "premium":return expiry>now;case "expired":return expiry>0&&expiry<=now;case "online":return u.status==="active"&&membershipUntil(u.lastSeen)>now-DJ_PRESENCE_WINDOW_MS;case "today":{const offset=345*60000,day=Math.floor((now+offset)/86400000)*86400000-offset;return start>=day&&start<day+86400000;}case "premium-date":{const [a,b]=djDateRange();return start>=+a&&start<+b;}default:return true;}}
function djStudentPageRow(entry,readAt){const changed=djStudentRowChanges.get(readScope("student-change:"+entry.id));return {...entry.data(),...(changed&&changed.at>=readAt?changed.patch:{}),uid:entry.id};}

function studentSearchText(user) {
  return [user.name,user.email,user.note,user.premium?.note].join(" ").normalize("NFKC").toLowerCase();
}

function djStudentSearchGram(term){const chars=Array.from(term);if(chars.length<=3)return term;const words=term.split(/\s+/).filter(Boolean).sort((a,b)=>Array.from(b).length-Array.from(a).length);const best=Array.from(words[0]||term);return best.length>=3?best.slice(Math.max(0,Math.floor((best.length-3)/2)),Math.floor((best.length-3)/2)+3).join(""):chars.slice(0,3).join("");}

function studentGrams(user) {
  const chars = Array.from(studentSearchText(user));
  const grams = new Set();
  for (let i=0; i<chars.length; i++) {
    for (let n=1; n<=3 && i+n<=chars.length; n++) grams.add(chars.slice(i,i+n).join(""));
  }
  return [...grams];
}

function studentConstraints(filter, now) {
  const constraints = [where("directoryStudent","==",true)];
  let sort = "createdAt";
  switch (filter) {
    case "active": case "blocked": constraints.push(where("status","==",filter)); break;
    case "free": constraints.push(where("premium","==",null));break;
    case "premium-date": {
      sort="premium.start"; const [from,to]=djDateRange();
      constraints.push(where(sort,">=",from),where(sort,"<",to));break;
    }
    case "premium": case "expired":
      sort = "premium.expiry";

      constraints.push(where(sort,filter === "premium" ? ">" : "<=",new Date(now)));
      if (filter === "expired") constraints.push(where(sort,">",new Date(0)));
      break;
    case "online":
      sort = "lastSeen";
      constraints.push(where("status","==","active"),where(sort,">",new Date(now-DJ_PRESENCE_WINDOW_MS)));
      break;
    case "today": {
      sort = "premium.start";
      const nepalOffset = 345*60000;
      const midnight = Math.floor((now+nepalOffset)/86400000)*86400000-nepalOffset;
      constraints.push(where(sort,">=",new Date(midnight)),where(sort,"<",new Date(midnight+86400000)));
      break;
    }
  }
  return {constraints,sort};
}

function djAdminOnlineInterval(){return 10*60000;} // Legacy compatibility helper; presence lists now refresh manually.
const djSecurityOnlineMemory=new Map(),djStudentsOnlineMemory=new Map(),djOnlineJobs=new Map();
function djResetAdminOnline(nextUid=null){
 djOnlineJobs.clear();djOverviewJobs.clear();djRequestJobs.clear();djAdminHydrations.clear();
 // A same-admin auth notification or token renewal is not a reason to discard data already read.
 // Actual account/role changes remove all other in-memory private snapshots.
 for(const map of [djOverviewMemory,djRequestMemory,djRequestRevisions,djSecurityOnlineMemory,djStudentsOnlineMemory])for(const uid of map.keys())if(uid!==nextUid)map.delete(uid);
 for(const key of djAdminStorageStates.keys())if(!nextUid||!key.endsWith(":"+nextUid))djAdminStorageStates.delete(key);
}
function djInvalidateAdminStats(ids){
 if(!state.isAdmin||!state.user)return;
 for(const id of ids)clearFastReads("stat:"+id); // Never delete the manually refreshed display snapshot.
}
function djInvalidateAdminPages(prefix){
 const scope=readScope(prefix);for(const key of [...fastReads.keys()])if(key.startsWith(scope))fastReads.delete(key);
}
const djOverviewMemory=new Map(),djOverviewJobs=new Map(),djAdminHydrations=new Map(),djAdminStorageStates=new Map();
const djOverviewKey=uid=>"dj_manual_overview_v1_"+uid;
const djOverviewIds=()=>[...Object.keys(studentCountQueries),"statPending","statReports","statQuestions"];
const djAdminDisplayMemory=kind=>kind==="overview"?djOverviewMemory:kind==="security-online"?djSecurityOnlineMemory:kind==="students-online"?djStudentsOnlineMemory:djRequestMemory;
const djAdminDisplayKey=(kind,uid)=>kind==="overview"?djOverviewKey(uid):kind==="security-online"||kind==="students-online"?"dj_manual_"+kind+"_v1_"+uid:djRequestKey(uid);
const djAdminStoreKey=(kind,uid)=>kind+":"+uid;
function djAdminCanDisplay(uid){return !!uid&&state.isAdmin&&state.user?.uid===uid;}
function djValidateAdminSnapshot(kind,uid,entry){
 if(!entry||entry.uid!==uid||!Number.isFinite(entry.at)||entry.at<0||!Number.isFinite(entry.updatedAt))return null;
 // Do not expire manually retrieved display data because the browser/server clock was corrected.
 if(kind==="overview"){
  if(!entry.values||typeof entry.values!=="object")return null;
  const values={};for(const id of djOverviewIds()){const v=entry.values[id];if(typeof v==="number"&&Number.isFinite(v)&&v>=0||id==="statQuestions"&&typeof v==="string")values[id]=v;}
  return {...entry,values};
 }
 return Array.isArray(entry.rows)?entry:null;
}
function djReadAdminSnapshot(kind,uid){
 if(!djAdminCanDisplay(uid))return null;
 const map=djAdminDisplayMemory(kind),key=djAdminDisplayKey(kind,uid);
 let entry=djValidateAdminSnapshot(kind,uid,map.get(uid));
 // Retain the freshest valid copy even if one of the browser storage APIs is unavailable.
 for(const source of ["local","session"]){
  try{const store=source==="local"?djLocalStorage:djSessionStorage,disk=djValidateAdminSnapshot(kind,uid,JSON.parse(store.getItem(key)||"null"));if(disk&&(!entry||disk.updatedAt>entry.updatedAt))entry=disk;}catch{}
 }
 if(entry)map.set(uid,entry);return entry;
}
function djReadOverviewSnapshot(uid){return djReadAdminSnapshot("overview",uid);}
function djAdminStorageStatus(kind,uid){return djAdminStorageStates.get(djAdminStoreKey(kind,uid));}
function djAdminStorageWarning(kind,uid){
 const status=djAdminStorageStatus(kind,uid);
 if(!status||status.durable||status.saving)return "";
 if(status.session)return "Browser storage is limited: saved in this tab only.";
 if(status.failed)return "Browser storage is unavailable; data is retained only while this app is open.";
 return "";
}
// Dedicated, private, version-independent snapshot store. Completion and timeout are explicit;
// a blocked IDB request must not prevent the dashboard from opening or manual refreshing.
function djAdminDiskOperation(kind,uid,value){
 return new Promise(resolve=>{
  let done=false,db=null,timer=null;
  const finish=result=>{if(done)return;done=true;clearTimeout(timer);try{db?.close();}catch{}resolve(result);};
  try{
   const idb=window.indexedDB;if(!idb){finish(null);return;}
   timer=setTimeout(()=>finish(null),2000);
   const request=idb.open("dj_admin_display_v1"+DJ_STORAGE_SCOPE,1);
   request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains("snapshots"))request.result.createObjectStore("snapshots");};
   request.onerror=request.onblocked=()=>finish(null);
   request.onsuccess=()=>{
    db=request.result;if(done){db.close();return;}
    try{
     const tx=db.transaction("snapshots",value===undefined?"readonly":"readwrite"),store=tx.objectStore("snapshots"),key=djAdminStoreKey(kind,uid),read=store.get(key);
     if(value!==undefined)read.onsuccess=()=>{const old=read.result;if(!old||!Number.isFinite(old.updatedAt)||old.updatedAt<=value.updatedAt)store.put(value,key);};
     tx.oncomplete=()=>finish(value===undefined?{ok:true,value:read.result??null}:{ok:true});
     tx.onerror=tx.onabort=()=>finish(null);
    }catch{finish(null);}
   };
  }catch{finish(null);}
 });
}
function djRefreshAdminCacheDisplay(kind,uid){
 if(!djAdminCanDisplay(uid)||state.screen!=="admin")return;
 if(kind==="overview"&&adminTab==="overview"&&!djOverviewJobs.has(uid))void loadStats();
 if(kind==="requests"&&adminTab==="requests"&&!djRequestJobs.has(uid))void loadRequests();
 if(kind==="security-online"&&adminTab==="security"&&!djOnlineJobs.has(djAdminStoreKey(kind,uid)))securityAdminPanel?.showCachedPresence?.();
 if(kind==="students-online"&&adminTab==="students"&&$("studentFilter")?.value==="online"&&!djOnlineJobs.has(djAdminStoreKey(kind,uid)))void loadStudentsOnline();
}
function djHydrateAdminSnapshot(kind,uid){
 if(!djAdminCanDisplay(uid))return Promise.resolve(null);
 const key=djAdminStoreKey(kind,uid),prior=djAdminHydrations.get(key);if(prior)return prior;
 const generation=authGeneration;
 const status={...(djAdminStorageStatus(kind,uid)||{}),loading:true};djAdminStorageStates.set(key,status);
 const operation=djAdminDiskOperation(kind,uid).then(result=>{
  if(authGeneration!==generation||!djAdminCanDisplay(uid))return null;
  const latest=djReadAdminSnapshot(kind,uid),disk=djValidateAdminSnapshot(kind,uid,result?.value),entry=disk&&(!latest||disk.updatedAt>latest.updatedAt)?disk:latest;
  if(entry)djAdminDisplayMemory(kind).set(uid,entry);
  const current=djAdminStorageStatus(kind,uid)||status;current.loading=false;if(disk&&disk.updatedAt===entry?.updatedAt)current.durable=true;
  if(!result&&!current.durable&&!current.session&&!entry)current.failed=true;
  djAdminStorageStates.set(key,current);return entry;
 });
 djAdminHydrations.set(key,operation);
 operation.then(()=>{if(authGeneration===generation&&djAdminCanDisplay(uid))djRefreshAdminCacheDisplay(kind,uid);});
 return operation;
}
function djSaveAdminSnapshot(kind,uid,entry){
 if(!djAdminCanDisplay(uid))return Promise.resolve(false);
 const old=djReadAdminSnapshot(kind,uid),saved={...entry,uid,updatedAt:Math.max(Date.now(),(old?.updatedAt||0)+1)},key=djAdminStoreKey(kind,uid),storageKey=djAdminDisplayKey(kind,uid);
 djAdminDisplayMemory(kind).set(uid,saved);
 const status={loading:false,saving:true,durable:false,session:false,failed:false};
 try{djLocalStorage.setItem(storageKey,JSON.stringify(saved));status.durable=true;}catch{}
 try{djSessionStorage.setItem(storageKey,JSON.stringify(saved));status.session=true;}catch{}
 djAdminStorageStates.set(key,status);
 const generation=authGeneration;
 return djAdminDiskOperation(kind,uid,saved).then(result=>{
  status.saving=false;status.durable ||= !!result?.ok;status.failed=!status.durable&&!status.session;
  if(authGeneration===generation&&djAdminCanDisplay(uid)&&djAdminStorageStates.get(key)===status){djRefreshAdminCacheDisplay(kind,uid);}
  return status.durable||status.session;
 });
}
function djSaveOverviewSnapshot(uid,entry){return djSaveAdminSnapshot("overview",uid,entry);}
function djPendingBadge(){
 const v=djReadOverviewSnapshot(state.user?.uid)?.values.statPending;
 return Number.isFinite(v)?String(v):"—";
}
function djInvalidateMembershipCounts(){
 if(!state.isAdmin)return;
 djInvalidateAdminStats(["statPremium","statToday","statExpired","statActive","statBlocked"]);
}
var djOverviewVisit=null;
function djPaintOverview(visit){
 if(djOverviewVisit!==visit||state.user?.uid!==visit.uid||state.screen!=="admin"||adminTab!=="overview"||!state.isAdmin)return;
 for(const id of djOverviewIds())if($(id))$(id).textContent=String(visit.values[id]??"—");
 if($("pendingAdminCount"))$("pendingAdminCount").textContent=String(visit.values.statPending??"—");
 if($("djOverviewChecked"))$("djOverviewChecked").textContent=visit.at?"Last manual refresh: "+new Date(visit.at).toLocaleString():"Not refreshed";
 if($("djOnlineChecked"))$("djOnlineChecked").textContent=visit.onlineAt?"Checked "+new Date(visit.onlineAt).toLocaleString():"Not refreshed";
 if($("refreshStats"))$("refreshStats").disabled=!!visit.pending;
 const message=$("statsLoadMessage"),status=djAdminStorageStatus("overview",visit.uid),warning=djAdminStorageWarning("overview",visit.uid);
 if(message){
  const text=visit.pending?"Refreshing…":status?.loading&&!visit.at?"Looking for saved overview…":visit.failed?"Some counts could not be refreshed. Previously saved counts are retained. Press Refresh Data to retry.":!visit.at?"No saved overview yet. Press Refresh Data.":"";
  message.textContent=[text,warning].filter(Boolean).join(" ");message.hidden=!message.textContent;
 }
}
async function djReadQuestionCount(){
 // Metadata alone supplies question totals, not any question-bank read.
 const meta=await readCatalog(true),known=ALL_SET_IDS.reduce((total,idx)=>total+(Number(meta?.sets?.[setKey(idx)]?.questionCount)||0),0);
 return meta?.legacySplit?known:String(known)+" + legacy";
}
async function loadStats(force=false) {
 if(!$("statsLoadMessage")||!state.isAdmin||!state.user||state.screen!=="admin"||adminTab!=="overview")return;
 const uid=state.user.uid,generation=authGeneration;
 const hydration=djHydrateAdminSnapshot("overview",uid);
 // A manual refresh must preserve any older saved metrics if one of its server counts fails.
 if(force){await hydration;if(authGeneration!==generation||!djAdminCanDisplay(uid)||state.screen!=="admin"||adminTab!=="overview")return;}
 const existing=djOverviewJobs.get(uid),saved=djReadOverviewSnapshot(uid);
 if(existing){djOverviewVisit=existing;djPaintOverview(existing);return existing.promise;}
 const visit=djOverviewVisit={uid,values:{...(saved?.values||{})},at:saved?.at||0,onlineAt:saved?.onlineAt||0,failed:!!saved?.failed,pending:false};
 djPaintOverview(visit);
 // No network call on first entry, navigation, session resume, cache expiry or version change.
 if(!force)return;
 const now=Date.now();
 visit.pending=true;visit.failed=false;djOverviewJobs.set(uid,visit);djPaintOverview(visit);
 const counts=Object.entries(studentCountQueries).map(([id,filter])=>[id,()=>getCountFromServer(query(collection(db,"users"),...studentConstraints(filter,now).constraints,...(filter==="premium"?[where("status","==","active")]:[]))).then(x=>x.data().count)]);
 counts.push(["statPending",()=>getCountFromServer(query(collection(db,"accessRequests"),where("status","==","pending"))).then(x=>x.data().count)],["statReports",()=>getCountFromServer(query(collection(db,"questionReports"),where("status","==","open"))).then(x=>x.data().count)],["statQuestions",djReadQuestionCount]);
 visit.promise=Promise.allSettled(counts.map(async ([id,load])=>[id,await load()])).then(async results=>{
  if(authGeneration!==generation||!state.isAdmin||state.user?.uid!==uid)return;
  for(const r of results){if(r.status==="fulfilled"){const [id,value]=r.value;visit.values[id]=value;if(id==="statOnline")visit.onlineAt=Date.now();}}
  if(results.some(r=>r.status==="fulfilled"))visit.at=Date.now();
  visit.failed=results.some(r=>r.status==="rejected");visit.pending=false;
  // Memory is updated synchronously before waiting for durable storage. Render the numbers
  // immediately; wait for the local durable write so a quick app reload will not lose them.
  const persisted=djSaveOverviewSnapshot(uid,{values:visit.values,at:visit.at,onlineAt:visit.onlineAt,failed:visit.failed});
  if($("pendingAdminCount"))$("pendingAdminCount").textContent=djPendingBadge();
  djPaintOverview(visit);
  await persisted;djPaintOverview(visit);
 }).finally(()=>{if(djOverviewJobs.get(uid)===visit)djOverviewJobs.delete(uid);});
 return visit.promise;
}
function clearStudentPages() {
  studentQueryEpoch++;djStudentOnlineEpoch++;djStudentRowChanges.clear();djStudentEntryJobs.clear();
  studentQueryClock = Date.now();
  for (const key of fastReads.keys()) if (key.includes(":students-page:")) fastReads.delete(key);
}
function djClearOnlineStudentPages(){
 djStudentOnlineEpoch++;
 for(const key of fastReads.keys())if(/^.*:students-page:online-\d+:online:/.test(key))fastReads.delete(key);
}

async function loadStudents(freshEntry=false) {
  const list = $("studentsList"), paging = $("studentPaging");
  if (!list || !paging || !state.isAdmin || !state.user) return;
  const actor=state.user.uid,generation=authGeneration;
  const token = ++studentLoadToken;
  const filter = $("studentFilter").value;
  if(filter==="online")return loadStudentsOnline(freshEntry);
  const term = String(state._studentSearch||"").trim().normalize("NFKC").toLowerCase();
  const expanded = state._studentAll || filter !== "all" || !!term;
  const page = expanded ? state._studentPage || 0 : 0;
  const perPage = state._studentAll || term ? 20 : 5;
  const fresh=!!freshEntry&&!page&&!term;
  const queryAt=Date.now();
  let constraints,sort;try{({constraints,sort}=studentConstraints(filter,queryAt));}catch(e){list.textContent=e.message;return;}
  const rawTerm=String(state._studentSearch||"").trim();
  const fullEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(term);
  if (term) constraints.push(where("searchGrams","array-contains",djStudentSearchGram(term)));
  const epoch = filter==="online"?"online-"+djStudentOnlineEpoch:studentQueryEpoch;
  const rangeSuffix=filter==="premium-date"?":"+state._djDateFrom+":"+state._djDateTo:"";
  const key = number => `students-page:${epoch}:${filter}:${perPage}:${term}:${number}`+rangeSuffix;
  const prior = page ? fastReads.get(readScope(key(page-1)))?.promise : null;
  try {
    if (page && !prior) {state._studentPage=0; return loadStudents();}
    const cursor = prior ? (await prior).docs.at(-1) : null;
    if (page && !cursor) {state._studentPage=page-1; return loadStudents();}
const latest = !page && state._studentAll && filter==="all" && !term ?
      fastReads.get(readScope(`students-page:${epoch}:all:5::0`))?.promise : null;
    const scoped=readScope(key(page)),priorEntry=fastReads.get(scoped);
    const load=async () => {
      const readAt=Date.now();
      // Equality lookups bypass the three-character index and page-limit filtering.
      const exactMode=page?((await prior).exactMode||null):null;
      if(term&&(filter==="all"||fullEmail)&&(!page||exactMode)){
        const mode=exactMode||(fullEmail?"email":"name");
        const values=mode==="email"&&rawTerm!==term?[rawTerm,term]:[mode==="email"?term:rawTerm];
        const exact=await getDocsFromServer(query(collection(db,"users"),where(mode,values.length>1?"in":"==",values.length>1?values:values[0]),...(cursor?[startAfter(cursor)]:[]),limit(perPage)));
        if(exact.size||fullEmail||exactMode)return {docs:exact.docs,size:exact.size,exactMode:mode,readAt};
      }
      const preview = latest ? (await latest).docs : [];
      if (latest && preview.length < 5) return {docs:preview,size:preview.length,readAt:(await latest).readAt||0};
      const anchor = cursor || preview.at(-1);
      const fetchPage=last=>getDocsFromServer(query(collection(db,"users"),...constraints,orderBy(sort,"desc"),...(last?[startAfter(last)]:[]),limit(perPage-preview.length)));
      let result=await fetchPage(anchor),scanned=result.size;
      // One additional bounded page only when a search returns zero actual matches.
      // Avoid exhaustive collection scans; further pages are explicitly requested.
      if(term&&result.size===perPage&&!result.docs.some(entry=>studentSearchText(entry.data()).includes(term))){
        result=await fetchPage(result.docs.at(-1));scanned+=result.size;
      }
      const docs=[...preview,...result.docs];
      return {docs,size:docs.length,scanned,readAt:preview.length?(await latest).readAt||0:readAt};
    };
    const paint=(snap,cached,refreshing=false)=>{
    if (token !== studentLoadToken || !list.isConnected || !state.isAdmin || state.user?.uid!==actor || authGeneration!==generation) return;
    const students=snap.docs.map(entry=>djStudentPageRow(entry,snap.readAt||0));
    state._allStudents=students.filter(student=>student.email!==ADMIN_EMAIL&&student.directoryStudent!==false&&djStudentMatchesFilter(student,filter,Date.now())&&(!term||studentSearchText(student).includes(term)));
    const status=$("djStudentListStatus");
    if(status)status.textContent=refreshing?"Checking newest 5…":"";
    renderStudentRows(state._allStudents);
    paging.innerHTML = expanded
      ? `<button class="btn btn-ghost btn-sm" id="studentPrev" ${page===0?"disabled":""}>Previous</button><span>Page ${page+1}</span><button class="btn btn-ghost btn-sm" id="studentNext" ${snap.size<perPage?"disabled":""}>Next</button>`
      : '<button class="btn btn-primary btn-sm" id="studentAll">See All Students</button>';
    if (!state._allStudents.length && term && snap.size === perPage) {
      list.innerHTML = '<p class="muted center">No matching student in these candidates. Select Next to continue, or search with the complete email for a direct lookup.</p>';
    }
    if ($("studentAll")) $("studentAll").onclick = () => {state._studentAll=true;return loadStudents();};
    if ($("studentPrev")) $("studentPrev").onclick = () => {state._studentPage=page-1;return loadStudents();};
    if ($("studentNext")) $("studentNext").onclick = () => {state._studentPage=page+1;return loadStudents();};
    bindFastButtons(paging);
    };
    if(fresh&&priorEntry&&!priorEntry.pending){
      const saved=await priorEntry.promise;paint(saved,true,true);
      try{
        let job=djStudentEntryJobs.get(scoped);
        if(!job){job=load();djStudentEntryJobs.set(scoped,job);job.then(()=>{if(djStudentEntryJobs.get(scoped)===job)djStudentEntryJobs.delete(scoped);},()=>{if(djStudentEntryJobs.get(scoped)===job)djStudentEntryJobs.delete(scoped);});}
        const snap=await job; // deliberate first-page refresh; old cache retained on error
        if(authGeneration!==generation||state.user?.uid!==actor||!state.isAdmin||studentQueryEpoch!==epoch)return;
        const prefix=readScope(`students-page:${epoch}:${filter}:`);
        // Old page cursors are invalid after replacement, but leave unrelated filters/searches intact.
        for(const k of fastReads.keys())if((k.startsWith(prefix+"5::")||filter==="all"&&k.startsWith(prefix+"20::"))&&(!rangeSuffix||k.endsWith(rangeSuffix)))fastReads.delete(k);
        fastReads.set(scoped,{pending:false,time:Date.now(),promise:Promise.resolve(snap)});
        paint(snap,false);
        // A render during the request may have replaced the original DOM; update only the same visible view.
        if(token!==studentLoadToken&&state.screen==="admin"&&adminTab==="students"&&$("studentFilter")?.value===filter&&!state._studentSearch&&!state._studentPage&&!state._studentAll)void loadStudents();
      }catch(error){if(token===studentLoadToken&&list.isConnected){paint(saved,true);const status=$("djStudentListStatus");if(status)status.textContent="Refresh failed; saved list retained. "+error.message;}}
    }else{
      const snap=await memoRead(key(page),load,Infinity);paint(snap,!!priorEntry);
    }
  } catch (error) {
    if (token === studentLoadToken && list.isConnected) list.innerHTML = `<p class="muted" role="alert">${esc(error.message)}</p>`;
  }
}
const DJ_STUDENT_ONLINE_PAGE=5,DJ_SECURITY_ONLINE_PAGE=25;
function djOnlineDisplayRow(docSnap){
 const u=docSnap.data(),stamp=v=>membershipUntil(v)||0;
 const premium=u.premium?{plan:String(u.premium.plan||""),planId:String(u.premium.planId||""),note:String(u.premium.note||""),start:stamp(u.premium.start),expiry:stamp(u.premium.expiry)}:null;
 return {uid:docSnap.id,name:String(u.name||""),email:String(u.email||""),role:String(u.role||""),status:String(u.status||""),directoryStudent:u.directoryStudent===true,lastSeen:stamp(u.lastSeen),createdAt:stamp(u.createdAt),lastLogin:stamp(u.lastLogin),securityBlockUntil:stamp(u.securityBlockUntil),securityResetAt:stamp(u.securityResetAt),note:String(u.note||""),practiceAccess:!!u.practiceAccess,premium,premiumEverActivated:!!u.premiumEverActivated,renewalNotes:Array.isArray(u.renewalNotes)?u.renewalNotes.slice(-20).map(n=>({plan:String(n.plan||""),days:Number(n.days)||0,renewedAt:stamp(n.renewedAt),expiry:stamp(n.expiry)})):[]};
}
function djOnlineCursor(docSnap){
 const t=docSnap?.data()?.lastSeen;
 return t&&Number.isInteger(t.seconds)&&Number.isInteger(t.nanoseconds)?{seconds:t.seconds,nanoseconds:t.nanoseconds,id:docSnap.id}:null;
}
function djOnlineListStatus(kind,uid,saved,pending,error=""){
 const status=djAdminStorageStatus(kind,uid),text=error||(pending?"Refreshing online students…":saved?"Last checked: "+new Date(saved.at).toLocaleString()+" · Seen in the preceding 35 minutes.":"");
 return [text|| (status?.loading?"Looking for saved online students…":kind==="students-online"?"No saved online list. Select Online to load.":"No saved online list. Press Refresh Data."),djAdminStorageWarning(kind,uid)].filter(Boolean).join(" ");
}
async function djRefreshOnlineSnapshot(kind,uid,cursor=null){
 if(!djAdminCanDisplay(uid))return null;
 const generation=authGeneration,key=djAdminStoreKey(kind,uid);
 await djHydrateAdminSnapshot(kind,uid);
 if(authGeneration!==generation||!djAdminCanDisplay(uid))return null;
 const existing=djOnlineJobs.get(key);if(existing)return existing;
 const saved=djReadAdminSnapshot(kind,uid),at=cursor&&saved?saved.at:Date.now();
 const constraints=kind==="security-online"?[where("lastSeen",">",new Date(at-DJ_PRESENCE_WINDOW_MS))]:studentConstraints("online",at).constraints,
       pageSize=kind==="security-online"?DJ_SECURITY_ONLINE_PAGE:DJ_STUDENT_ONLINE_PAGE;
 const job=(async()=>{
  const snap=await getDocsFromServer(query(collection(db,"users"),...constraints,orderBy("lastSeen","desc"),orderBy(documentId(),"desc"),...(cursor?[startAfter(new Timestamp(cursor.seconds,cursor.nanoseconds),cursor.id)]:[]),limit(pageSize)));
  if(authGeneration!==generation||!djAdminCanDisplay(uid))return null;
  const page=snap.docs.map(djOnlineDisplayRow),last=djOnlineCursor(snap.docs.at(-1));
  const merged=cursor?[...(saved?.rows||[]),...page]:page;
  const rows=[...new Map(merged.map(row=>[row.uid,row])).values()];
  const snapshot={at,rows,more:snap.size===pageSize&&!!last,cursor:last};
  await djSaveAdminSnapshot(kind,uid,snapshot);return snapshot;
 })();
 djOnlineJobs.set(key,job);
 try{return await job;}finally{if(djOnlineJobs.get(key)===job){djOnlineJobs.delete(key);if(authGeneration===generation)djRefreshAdminCacheDisplay(kind,uid);}}
}
function djOnlineStudentRows(saved){
 return (saved?.rows||[]).map(row=>{
  const changed=djStudentRowChanges.get(readScope("student-change:"+row.uid));
  return {...row,...(changed&&changed.at>=saved.at?changed.patch:null)};
 });
}
function djRenderStudentsOnline(uid,saved,pending=false,error=""){
 if(!djAdminCanDisplay(uid)||state.screen!=="admin"||adminTab!=="students"||$("studentFilter")?.value!=="online")return;
 const list=$("studentsList"),paging=$("studentPaging"),status=$("djStudentListStatus");
 if(!list||!paging)return;
 if(status)status.textContent=error||(pending?"Checking online students…":saved?djAdminStorageWarning("students-online",uid):"Select Online to load.");
 if(!saved){state._allStudents=[];list.textContent="No saved online list. Select Online to load.";paging.innerHTML="";return;}
 const term=String(state._studentSearch||"").trim().normalize("NFKC").toLowerCase();
 const rows=djOnlineStudentRows(saved).filter(u=>u.email!==ADMIN_EMAIL&&u.role!=="admin"&&u.directoryStudent===true&&djStudentMatchesFilter(u,"online",saved.at)&&(!term||studentSearchText(u).includes(term)));
 const page=Math.min(state._studentPage||0,Math.max(0,Math.ceil(rows.length/DJ_STUDENT_ONLINE_PAGE)-1));state._studentPage=page;
 state._allStudents=rows.slice(page*DJ_STUDENT_ONLINE_PAGE,(page+1)*DJ_STUDENT_ONLINE_PAGE);renderStudentRows(state._allStudents);
 const localNext=(page+1)*DJ_STUDENT_ONLINE_PAGE<rows.length;
 paging.innerHTML='<button class="btn btn-ghost btn-sm" id="studentPrev" '+(pending||!page?'disabled':'')+'>Previous</button><span>Saved page '+(page+1)+'</span><button class="btn btn-ghost btn-sm" id="studentNext" '+(pending||!localNext?'disabled':'')+'>Next</button>'+(saved.more?'<button class="btn btn-ghost btn-sm" id="djMoreOnline" '+(pending?'disabled':'')+'>Load more online (reads)</button>':'');
 if($("studentPrev"))$("studentPrev").onclick=()=>{state._studentPage=Math.max(0,page-1);return loadStudentsOnline();};
 if($("studentNext"))$("studentNext").onclick=()=>{state._studentPage=page+1;return loadStudentsOnline();};
 if($("djMoreOnline"))$("djMoreOnline").onclick=()=>loadStudentsOnline(true,saved.cursor);
 bindFastButtons(paging);
}
async function loadStudentsOnline(force=false,cursor=null){
 if(!state.isAdmin||!state.user||state.screen!=="admin"||adminTab!=="students"||$("studentFilter")?.value!=="online")return;
 const uid=state.user.uid,generation=authGeneration,kind="students-online",key=djAdminStoreKey(kind,uid),hydration=djHydrateAdminSnapshot(kind,uid);
 const saved=djReadAdminSnapshot(kind,uid),inFlight=djOnlineJobs.get(key);
 djRenderStudentsOnline(uid,saved,force||!!inFlight);
 if(!force)return;
 await hydration;
 if(authGeneration!==generation||!djAdminCanDisplay(uid)||state.screen!=="admin"||adminTab!=="students"||$("studentFilter")?.value!=="online")return;
 try{
  const snapshot=await djRefreshOnlineSnapshot(kind,uid,cursor);
  if(authGeneration===generation&&djAdminCanDisplay(uid)){if(!cursor)state._studentPage=0;else if(!state._studentSearch)state._studentPage=Math.max(0,Math.ceil((snapshot?.rows.length||0)/DJ_STUDENT_ONLINE_PAGE)-1);djRenderStudentsOnline(uid,djReadAdminSnapshot(kind,uid));}
 }catch(error){if(authGeneration===generation&&djAdminCanDisplay(uid))djRenderStudentsOnline(uid,djReadAdminSnapshot(kind,uid),false,"Online refresh failed. Saved list retained. "+error.message);}
}

function djNotePreview(text,max=85){
 const chars=Array.from(String(text||"").replace(/\s+/g," ").trim());return {text:chars.slice(0,max).join("")+(chars.length>max?"…":""),truncated:chars.length>max};
}
function djStudentNoteSummary(u){
 const preview=djNotePreview(u.note||u.premium?.note||"No note");
 const latest=Array.isArray(u.renewalNotes)?u.renewalNotes.at(-1):null;
 return '<p class="muted small dj-note-preview">Note: '+esc(preview.text)+'</p>'+(latest?'<p class="small dj-note-renewed">Renewed '+esc(fmtDate(latest.renewedAt))+' · +'+esc(latest.days)+' days</p>':'');
}
function djFullStudentNotes(u){
 return '<section class="dj-full-note"><h4>Notes</h4><p>'+esc(u.note||u.premium?.note||"No note")+'</p>'+djRenewalNotesHTML(u)+'</section>';
}
function djStudentDates(u){
 const fields=[["Join Date",u.createdAt],["Premium Started",u.premium?.start],["Premium Expires",u.premium?.expiry]];
 return '<dl class="dj-student-dates">'+fields.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+esc(fmtDate(value))+'</dd></div>').join("")+'</dl>';
}
function djRenewalBadge(u){
 return Array.isArray(u.renewalNotes)&&u.renewalNotes.length?'<span class="badge dj-badge-renewed">Renewed</span>':"";
}
function renderStudentRows(users) {
  const list = $("studentsList");
  if (!list) return;
  if (!users.length) { list.innerHTML = `<p class="muted center" style="padding:24px">No students found.</p>`; return; }
  list.innerHTML = users.map(u => {
    const premActive = u.premium && daysLeft(u.premium.expiry) > 0;
    return `<div class="admin-q-item">
      <div class="flex-between mb-1">
        <div><h4>${esc(u.name || "Unnamed")}</h4><p class="muted small">${esc(u.email)}</p></div>
        <div class="badges">
          ${u.status === "blocked" ? '<span class="badge badge-danger">Blocked</span>' : securityIsBlocked(u) ? '<span class="badge badge-warn">Temporarily restricted</span>' : '<span class="badge badge-success">Active</span>'}
          ${premActive ? '<span class="badge badge-prem">Premium</span>' : u.premium ? '<span class="badge badge-warn">Expired</span>' : '<span class="badge badge-muted">Free</span>'}
          ${djRenewalBadge(u)}
          ${u.practiceAccess ? '<span class="badge badge-info">Practice</span>' : ""}
        </div>
      </div>
      ${djStudentDates(u)}${djStudentNoteSummary(u)}<div class="actions">
        <button data-djdetail="${esc(u.uid)}" class="dj-view-details">View Details</button>
        <button data-uact="grant-prem" data-uid="${u.uid}">Grant Premium</button>
        <button data-uact="revoke" data-uid="${u.uid}">Remove Premium</button><button data-uact="note" data-uid="${u.uid}">Edit Note</button><button data-uact="device" data-uid="${u.uid}">Reset Device</button>
        <button class="${u.status === "blocked" ? "preview" : "del"}" data-uact="toggle-block" data-uid="${u.uid}" data-status="${u.status}">${u.status === "blocked" ? "Unblock" : "Block"}</button>
      </div>
    </div>`;
  }).join("");
  list.querySelectorAll("[data-djdetail]").forEach(b=>b.onclick=()=>djStudentDetail(b.dataset.djdetail));
  list.querySelectorAll("[data-uact]").forEach(b => {
    b.onclick = () => {
      if (["revoke","device","note"].includes(b.dataset.uact)) return studentAction(b.dataset.uact,b.dataset.uid);
      if (b.dataset.uact === "grant-prem") return grantPremium(b.dataset.uid);
      else if (b.dataset.uact === "toggle-practice") return togglePractice(b.dataset.uid, b.dataset.val === "true");
      else if (b.dataset.uact === "toggle-block") return toggleBlock(b.dataset.uid, b.dataset.status);
    };
  });
  bindFastButtons(list);
}
function filterStudents(applySearch=false,freshEntry=false) {
  if(applySearch)state._studentSearch = $("studentSearch").value;
  state._studentFilter = $("studentFilter").value;
  state._studentPage = 0;
  // Filter-specific saved pages never mix; selecting Online explicitly requests its snapshot.
  return loadStudents(freshEntry);
}
function djInvalidateRequestPages(){
 djInvalidateAdminPages("adminRequests");djInvalidateAdminPages("requests-after:");djInvalidateAdminStats(["statPending"]);
}
const DJ_REQUEST_LATEST_LIMIT=5,DJ_REQUEST_HISTORY_LIMIT=10;
const djRequestMemory=new Map(),djRequestJobs=new Map(),djRequestRevisions=new Map();
const djRequestKey=uid=>"dj_manual_requests_v1_"+uid;
function djReadRequestSnapshot(uid){return djReadAdminSnapshot("requests",uid);}
function djSaveRequestSnapshot(uid,snapshot){return djSaveAdminSnapshot("requests",uid,snapshot);}
function djRequestDisplayRow(d){
 const r=d.data(),t=r.createdAt;return {id:d.id,uid:String(r.uid||""),name:String(r.name||""),email:String(r.email||""),type:String(r.type||""),planId:String(r.planId||""),planName:String(r.planName||""),days:Number(r.days)||0,planPrice:Number(r.planPrice)||0,paymentRef:String(r.paymentRef||""),status:String(r.status||""),activationStatus:String(r.activationStatus||""),createdAt:t?.toMillis?t.toMillis():membershipUntil(t),cursor:t&&Number.isInteger(t.seconds)&&Number.isInteger(t.nanoseconds)?{seconds:t.seconds,nanoseconds:t.nanoseconds}:null};
}
async function djPaintRequestDecision(rid,status,activationStatus){
 if(!state.isAdmin||!state.user)return;const uid=state.user.uid,generation=authGeneration;
 djRequestRevisions.set(uid,(djRequestRevisions.get(uid)||0)+1);
 await djHydrateAdminSnapshot("requests",uid);
 if(authGeneration!==generation||!djAdminCanDisplay(uid))return;
 const saved=djReadRequestSnapshot(uid);
 if(saved){void djSaveRequestSnapshot(uid,{...saved,rows:saved.rows.map(r=>r.id===rid?{...r,status,activationStatus:activationStatus||r.activationStatus}:r)});}
 // Transactions validate the current Firestore request; cached data is display-only.
 if(state.screen==="admin"&&adminTab==="requests")void loadRequests();
}
function djRenderRequests(saved,pending=false,error=""){
 const list=$("requestsList"),refresh=$("djRefreshRequests"),checked=$("djRequestsChecked");
 if(!list||!state.isAdmin||state.screen!=="admin"||adminTab!=="requests")return;
 if(refresh){refresh.disabled=pending;refresh.onclick=()=>loadRequests(null,true);bindFastButtons(refresh.parentElement);}
 if(checked){const uid=state.user?.uid,status=djAdminStorageStatus("requests",uid);
  checked.textContent=[error||(pending?"Refreshing…":saved?"Last refreshed: "+new Date(saved.at).toLocaleString():status?.loading?"Looking for saved requests…":"No saved list. Press Refresh Data."),djAdminStorageWarning("requests",uid)].filter(Boolean).join(" ");
 }
 if(!saved){list.innerHTML='<p class="muted center" style="padding:24px">No saved request list. Press Refresh Data.</p>';return;}
 const rows=saved.rows.map(r=>`
      <div class="admin-q-item" data-dj-request-id="${esc(r.id)}">
        <div class="flex-between mb-1">
          <div><h4>${esc(r.name || r.email || r.uid)}</h4>
            <p class="muted small">${esc(r.type)}${r.planName ? " · " + esc(r.planName) : ""} · ${fmtDate(r.createdAt)}</p></div>
          <span class="badge badge-${r.status === "pending" ? "warn" : r.status === "approved" ? "success" : "danger"}">${esc(r.status)}</span>
        </div>
        <p class="muted small">${esc(r.email||"")} · ${Number(r.days||0)} days · NPR ${Number(r.planPrice||0)}</p><p class="muted small">Transaction: ${esc(r.paymentRef||"Legacy request")}</p>${r.status === "approved" && r.activationStatus === "pending" ? '<p class="muted small">Approved · Manage Premium in Students.</p>' : ""}${r.status === "pending" ? `<div class="actions">
          <button class="preview" data-ract="approve" data-rid="${esc(r.id)}" data-uid="${esc(r.uid)}" data-type="${esc(r.type)}" data-plan="${esc(r.planId||"")}" ${pending?"disabled":""}>Approve</button>
          <button class="del" data-ract="reject" data-rid="${esc(r.id)}" ${pending?"disabled":""}>Reject</button>
        </div>` : ""}
      </div>`).join("");
 list.innerHTML=rows||'<p class="muted center" style="padding:24px">No requests at the last refresh.</p>';
 if(saved.more&&saved.cursor){list.insertAdjacentHTML("beforeend",'<button class="btn btn-ghost mt-2" id="moreRequests">Load more requests</button>');const b=$("moreRequests");b.disabled=pending;b.onclick=()=>loadRequests(saved.cursor,true);}
 list.querySelectorAll("[data-ract]").forEach(b=>{b.onclick=()=>b.dataset.ract==="approve"?approveRequest(b.dataset.rid,b.dataset.uid,b.dataset.type,b.dataset.plan):rejectRequest(b.dataset.rid);});
 bindFastButtons(list);
}
async function loadRequests(cursor=null,force=false){
 if(!$("requestsList")||!state.isAdmin||!state.user||state.screen!=="admin"||adminTab!=="requests")return;
 const uid=state.user.uid,generation=authGeneration,hydration=djHydrateAdminSnapshot("requests",uid);
 if(force){await hydration;if(authGeneration!==generation||!djAdminCanDisplay(uid)||state.screen!=="admin"||adminTab!=="requests")return;}
 const saved=djReadRequestSnapshot(uid),pending=djRequestJobs.get(uid);
 if(pending){djRenderRequests(saved,true);return pending;}
 djRenderRequests(saved,force);
 if(!force)return; // Entry and cached history never auto-query.
 const revision=djRequestRevisions.get(uid)||0;
 const job=(async()=>{
  try{
   const constraints=[orderBy("createdAt","desc"),orderBy(documentId(),"desc"),...(cursor?[startAfter(new Timestamp(cursor.seconds,cursor.nanoseconds),cursor.id)]:[]),limit(cursor?DJ_REQUEST_HISTORY_LIMIT:DJ_REQUEST_LATEST_LIMIT)];
   const snap=await getDocsFromServer(query(collection(db,"accessRequests"),...constraints));
   if(authGeneration!==generation||!state.isAdmin||state.user?.uid!==uid)return;
   // If a decision completed while the query was in progress, keep its updated cached state.
   if((djRequestRevisions.get(uid)||0)!==revision){djRenderRequests(djReadRequestSnapshot(uid),false,"A request changed while refreshing. Press Refresh Data for the latest list.");return;}
   const page=snap.docs.map(djRequestDisplayRow),last=page.at(-1),all=cursor?[...(saved?.rows||[]),...page]:page;
   const rows=[...new Map(all.map(r=>[r.id,r])).values()],next={at:cursor?saved.at:Date.now(),rows,more:snap.size===(cursor?DJ_REQUEST_HISTORY_LIMIT:DJ_REQUEST_LATEST_LIMIT)&&!!last?.cursor,cursor:last?.cursor?{...last.cursor,id:last.id}:null};
   const persisted=djSaveRequestSnapshot(uid,next);djRenderRequests(next);await persisted;if(authGeneration===generation&&djAdminCanDisplay(uid))djRenderRequests(djReadRequestSnapshot(uid));
  }catch(error){if(authGeneration===generation&&state.user?.uid===uid&&state.isAdmin)djRenderRequests(djReadRequestSnapshot(uid),false,"Refresh failed. Saved requests are retained. "+error.message);}
 })();
 djRequestJobs.set(uid,job);
 try{return await job;}finally{if(djRequestJobs.get(uid)===job)djRequestJobs.delete(uid);}
}

async function loadQs() {
  const list = $("questionsList");
  if (!list) return;
  try {
const idx = adminQuestionSet;
    const token = ++questionLoadId;
    state._allQs = [];
    list.innerHTML = '<p class="muted center">Loading…</p>';
    $("qCount").textContent = "";
    await memoRead("admin-catalog", () => readCatalog(true), 30000);
    const rows = await readSetRows(idx,{admin:true});
    if (!list.isConnected || token !== questionLoadId || idx !== adminQuestionSet) return;
    state._allQs = rows;state._questionsFilterReady=true;
    $("qCount").textContent = `${rows.length} questions`;
    filterQuestions();
  } catch (e) { list.innerHTML = `<p class="muted" style="color:var(--red)">${esc(e.message)}</p>`; }
}
function filterQuestions() {
 if(!state._questionsFilterReady){if($("questionsList"))$("questionsList").innerHTML="<p>Apply filters to load questions.</p>";return;}
 const q=($("qSearch")?.value||"").toLowerCase(), set=$("qSet")?.value, sec=$("qSection")?.value;
 state._visibleQs=(state._allQs||[]).filter(r=>(!set||r.set===+set)&&(!sec||r.section===sec)&&[r.question,r.passage].join(" ").toLowerCase().includes(q));
 renderQRows(state._visibleQs);
}
function renderQRows(rows) {
  const list = $("questionsList");
  if (!list) return;
  if (!rows.length) { list.innerHTML = `<p class="muted center" style="padding:24px">No questions.</p>`; return; }
  list.innerHTML = rows.map((r, i) => `
    <div class="admin-q-item">
      <div class="badges">
        <span class="badge badge-info">Set ${setNumber(r.set)}</span>
        <span class="badge badge-muted">${esc((SECTIONS.find(s => s.key === r.section) || {}).short || r.section)}</span>
        <span class="badge badge-muted">Ans: ${esc(r.answer)}</span>
        ${r.image ? '<span class="badge badge-muted"></span>' : ""}
        ${r.audio ? '<span class="badge badge-muted"></span>' : ""}
      </div>
      <label><input type="checkbox" data-qcheck="${esc(r.id)}"> Select question</label><div class="qtxt">${esc((r.question || "").slice(0, 200))}</div>
      <div class="actions">
        <button class="preview" data-qact="preview" data-i="${i}">Preview</button><button data-qact="download" data-i="${i}">Download</button>
        <button data-qact="up" data-i="${i}">Move up</button><button data-qact="down" data-i="${i}">Move down</button><button class="edit" data-qact="edit" data-i="${i}">Edit</button>
        <button class="del" data-qact="del" data-i="${i}">Delete</button>
      </div>
    </div>`).join("");
  list.querySelectorAll("[data-qact]").forEach(b => {
    b.onclick = () => {
      const row = rows[+b.dataset.i];
      if(["up","down"].includes(b.dataset.qact)) return moveQuestion(row,b.dataset.qact==="up"?-1:1);
      if (b.dataset.qact === "preview") previewQ(row);
      else if (b.dataset.qact === "download") downloadJSON(`question-${row.id}.json`,row);
      else if (b.dataset.qact === "edit") openQEditor(row);
      else if (b.dataset.qact === "del") deleteQ(row);
    };
  });
  bindFastButtons(list);
}
function djRememberQuestionSelection(set,section){
 const previous=djQuestionEditorSelection[adminQuestionGroup]||{};
 djQuestionEditorSelection[adminQuestionGroup]={set:groupSets(adminQuestionGroup).some(x=>x.idx===set)?set:previous.set,section:SECTIONS.some(x=>x.key===section)?section:previous.section};
}
function djQuestionEditorDefaults(){
 const remembered=djQuestionEditorSelection[adminQuestionGroup]||{};
 return {set:groupSets(adminQuestionGroup).some(x=>x.idx===remembered.set)?remembered.set:adminQuestionSet,section:SECTIONS.some(x=>x.key===remembered.section)?remembered.section:"sv"};
}
function openQEditor(rowOrNull) {
  const isEdit = !!rowOrNull;
  const r = rowOrNull || { ...djQuestionEditorDefaults(), question:"", passage:"", image:"", audio:"", answer:"A", A:"", B:"", C:"", D:"" };
  modal(isEdit ? "Edit Question" : "Add Question", `
    <div class="grid-2">
      <div class="field"><label>Set</label>
        <select id="qeSet" class="input">${groupSets(adminQuestionGroup).map(s =>
          `<option value="${s.idx}" ${r.set===s.idx?"selected":""}>${esc(s.name)}</option>`).join("")}</select></div>
      <div class="field"><label>Section</label>
        <select id="qeSec" class="input">${SECTIONS.map(s =>
          `<option value="${s.key}" ${r.section === s.key ? "selected" : ""}>${s.name}</option>`).join("")}</select></div>
    </div>
    <div class="field"><label for="qeQ">Question (text or HTML)</label><textarea id="qeQ" class="input" rows="4">${esc(r.question)}</textarea><p class="muted small">Supports bold, colors, line breaks and tables. Scripts and unsafe attributes are removed from the display.</p><details class="dj-question-html-preview"><summary>HTML preview</summary><div id="qeQPreview" class="q-text"></div></details></div>
    <div class="field"><label>Passage (optional · HTML supported)</label><textarea id="qeP" class="input">${esc(r.passage || "")}</textarea></div>
    <div class="field"><label>Image</label><input type="text" id="qeImg" class="input" value="${esc(r.image || "")}" placeholder="photos/q1.jpg"></div>
    <div class="field"><label>Audio</label><input type="text" id="qeAu" class="input" value="${esc(r.audio || "")}" placeholder="audio/q1.mp3"></div>
    <div class="field"><label>Marks (optional)<input id="qeMarks" type="number" min="1" max="250" class="input" value="${esc(r.marks ?? "")}"></label></div>
    <div class="field"><label>Explanation (optional)<textarea id="qeExplain" class="input">${esc(r.explanation || "")}</textarea></label></div>
    <div class="field"><label>Correct</label>
      <select id="qeAns" class="input">${"ABCD".split("").map(l =>
        `<option value="${l}" ${r.answer === l ? "selected" : ""}>${l}</option>`).join("")}</select></div>
    <div class="grid-2">
      <div class="field"><label>A</label><input type="text" id="qeA" class="input" value="${esc(r.A)}"></div>
      <div class="field"><label>B</label><input type="text" id="qeB" class="input" value="${esc(r.B)}"></div>
      <div class="field"><label>C</label><input type="text" id="qeC" class="input" value="${esc(r.C)}"></div>
      <div class="field"><label>D (optional)</label><input type="text" id="qeD" class="input" value="${esc(r.D)}"></div>
    </div>`,
    [
      { label: "Cancel", cls: "btn-ghost" },
      { label: isEdit ? "Update" : "Add", cls: "btn-primary", keepOpen:true,onClick: () => saveQ(rowOrNull, isEdit) }
    ]);
  // Remember only choices; question text/options remain blank on the next add.
  const previewQuestion=()=>{$("qeQPreview").innerHTML=questionHTML($("qeQ").value);};
  $("qeQ").oninput=previewQuestion;previewQuestion();
  $("qeSet").onchange=()=>djRememberQuestionSelection(+$("qeSet").value,$("qeSec").value);
  $("qeSec").onchange=()=>djRememberQuestionSelection(+$("qeSet").value,$("qeSec").value);
}
async function saveQ(original, isEdit) {
  const row = {
    ...original,id:original?.id||uuid(),set:+$("qeSet").value,section:$("qeSec").value,
    question:$("qeQ").value.trim(),passage:$("qeP").value.trim(),
    image:$("qeImg").value.trim(),audio:$("qeAu").value.trim(),answer:$("qeAns").value,
    marks:$("qeMarks").value === "" ? null : Number($("qeMarks").value),
    explanation:$("qeExplain").value.trim()
  };
  for (const key of "ABCD") row[key] = $(`qe${key}`).value.trim();
  if (!validQuestion(row)) return toast("Check the question, options, correct answer and marks.","err");
  try {
    const source = original?.set || row.set;
    await writeBanks([...new Set([source,row.set])], banks => {
      const rows = banks.get(source);
      if (isEdit) {
        const index = rows.findIndex(item => item.id === original.id);
        if (index < 0) throw new Error("This question was removed. Reload and try again.");
        if (source === row.set) {rows[index] = row; return;}
        rows.splice(index,1);
      }
      banks.get(row.set).push(row);
    });
    djRememberQuestionSelection(row.set,row.section);
    if(!isEdit){adminQuestionSet=row.set;if($("qSet"))$("qSet").value=String(row.set);}
    closeModal();toast(isEdit ? "Updated" : "Added","ok");
    await loadQs();
  } catch (error) {toast(error.message,"err");}
}

function validQuestion(row) {
  return row && Number.isInteger(row.set) && defaultSets[row.set] && SECTIONS.some(section => section.key===row.section)
    && row.question && row.A && row.B && row.C && /^[ABCD]$/.test(row.answer) && !!row[row.answer]
    && (row.marks == null || row.marks === "" || (Number(row.marks)>0 && Number(row.marks)<=250));
}

function previewQ(row) { if(row){modal("Question preview",questionPreview(row));bindMedia();} }

async function deleteQ(row) {
  modal("Delete question?","This removes the question from the set.",[{label:"Cancel",cls:"btn-ghost"},
    {label:"Delete",cls:"btn-danger",onClick:async () => {
      try {await mutateQuestions(row.set, rows => rows.filter(item => item.id!==row.id)); await loadQs();}
      catch (error) {toast(error.message,"err");}
    }}]);
}

function downloadJSON(filename,content) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(content,null,2)],{type:"application/json"}));
  const link = document.createElement("a");
  link.href=url;link.download=filename;link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}

async function exportJSON() {
  const idx = adminQuestionSet;
  try {
    await readCatalog(true);
    const rows = await readSetRows(idx,{admin:true});
    downloadJSON(`${groupFor(idx)}-${setKey(idx)}.json`,{
      group:groupFor(idx),questions:rows.map(row => ({...row,set:setNumber(row.set)}))
    });
  } catch (error) {toast(error.message,"err");}
}

async function importJSON() {
  const group = adminQuestionGroup;
  const selected = adminQuestionSet;
  try {
    const parsed = JSON.parse($("importText").value);
    const input = Array.isArray(parsed) ? parsed : parsed.questions;
    if (!Array.isArray(input) || !input.length) throw new Error("Provide a nonempty questions array.");
    if (parsed.group && parsed.group!==group) throw new Error("Select the group named in the JSON.");
    const grouped = new Map();
    for (const source of input) {
      const raw = Array.isArray(source) ? source[0] : source?.set;
      const number = raw == null || raw === "" ? setNumber(selected) : Number(raw);
      const idx = GROUPS[group].first+number-1;
      if (!Number.isInteger(number) || number<1 || number>6) throw new Error("Each set number must be between 1 and 6.");
      validateRawQuestion(source);
      const row = normalizeRow(source);
      if (!row) throw new Error("Invalid question row.");
      row.set=idx;row.id ||= uuid();
      if (!validQuestion(row)) throw new Error(`Invalid question in set ${number}. Check its section, answer, options and marks.`);
      if (!grouped.has(idx)) grouped.set(idx,[]);
      grouped.get(idx).push(row);
    }
    const targets = [...grouped.keys()].map(setNumber).sort((a,b)=>a-b).join(", ");
    if (!await confirmAction(`Replace ${GROUPS[group].label} set(s) ${targets} with ${input.length} questions? Export existing questions first.`)) return;
    await writeBanks([...grouped.keys()], banks => {
      for (const [idx,rows] of grouped) banks.set(idx,rows);
    });
    renderMockSettings();toast(`Imported ${input.length} questions`,"ok");
  } catch (error) {toast(error.message,"err");}
}
function djPlanDuration(plan){const n=Number(plan?.days);return Number.isInteger(n)&&n>=1&&n<=3650?n:"";}
async function grantPremium(uid) {
 if(!state.isAdmin)return;
 const actor=requireSession(),student=(state._allStudents||[]).find(u=>u.uid===uid);
 try{
  // Only query a selected student after the admin explicitly opens Grant Premium.
  const page=await memoRead("approved-payment:"+uid,()=>getDocsFromServer(query(collection(db,"accessRequests"),where("uid","==",uid),where("status","==","approved"),where("activationStatus","==","pending"),limit(10))),60000);
  if(!state.isAdmin||state.user?.uid!==actor||adminTab!=="students")return;
  const rows=page.docs.map(d=>({id:d.id,...d.data()})).filter(r=>r.type==="premium"&&!r.premiumActivatedAt);
  if(!rows.length)return djManualGrantPremium(uid);
  modal("Manage Premium", '<p class="muted small">'+esc(student?.name||student?.email||"Selected student")+'</p><p>Approved request awaiting activation:</p><label>Payment request<select id="djApprovedPayment" class="input">'+rows.map(r=>'<option value="'+esc(r.id)+'">'+esc(r.planName||"Premium")+' · '+Number(r.days||0)+' days · NPR '+Number(r.planPrice||0)+' · '+esc(r.paymentRef||"")+'</option>').join("")+'</select></label><p class="muted small">Activate only after verifying payment. Manual grant does not settle this payment request.</p>',[
   {label:"Cancel",cls:"btn-ghost"},
   {label:"Manual Grant",cls:"btn-ghost",onClick:()=>djManualGrantPremium(uid)},
   {label:"Activate Approved Request",cls:"btn-primary",keepOpen:true,onClick:async()=>{if(state.user?.uid!==actor||!state.isAdmin)return;const r=rows.find(r=>r.id===$("djApprovedPayment")?.value);if(r)await activateApprovedRequest(r.id,uid);}}
  ]);
 }catch(e){toast("Unable to check approved requests: "+e.message,"err");}
}
async function djManualGrantPremium(uid) {
 if(!state.isAdmin)return;
 const plans=state.plans.length ? state.plans : await memoRead("admin-plans",loadPlansCached,60000);
 if(!plans.length)return toast("Create a premium plan in Settings first.","warn");
 const student=(state._allStudents||[]).find(u=>u.uid===uid),actor=requireSession();
 modal("Grant Premium",`<p class="muted small">${esc(student?.name||student?.email||"Selected student")}</p><label>Plan</label><select class="input" id="grantPlan">${plans.map(p=>`<option value="${esc(p.id)}">${esc(p.name)} · ${esc(djPlanDuration(p))} days</option>`).join("")}</select><label>Number of days</label><input id="grantDays" class="input" type="number" min="1" max="3650" step="1" value="${djPlanDuration(plans[0])}"><p class="muted small">Automatically filled from the plan. You may edit the duration.</p><label>Admin note</label><textarea id="grantNote" class="input"></textarea>`,[
 {label:"Cancel",cls:"btn-ghost"},{label:"Review & Confirm",keepOpen:true,onClick:async()=>{
  if(state.user?.uid!==actor||!state.isAdmin)return;
  const days=Number($("grantDays").value),planId=$("grantPlan").value,note=$("grantNote").value,plan=plans.find(p=>p.id===planId);
  if(!plan||!Number.isInteger(days)||days<1||days>3650)return toast("Select a plan and enter 1 to 3650 whole days","err");
  if(!await confirmAction("Grant "+days+" days of "+plan.name+" to "+(student?.name||student?.email||"this student")+"? Existing unexpired Premium will be extended."))return;
  if(state.user?.uid!==actor||!state.isAdmin)return;
  if(await safeAction("adminMembership",{action:"grant",uid,planId,days,note})){toast("Premium activated","ok");loadStudents();}
 }}]);
 $("grantPlan").onchange=()=>{$("grantDays").value=djPlanDuration(plans.find(p=>p.id===$("grantPlan").value));};
}

async function djAdminProfileUpdate(uid,delta,action){
 if(!state.isAdmin)throw Error("Admin required");const actor=requireSession(),generation=authGeneration;
 const batch=writeBatch(db);
 batch.update(doc(db,"users",uid),delta);
 const cached=(state._allStudents||[]).find(u=>u.uid===uid)||{};
 batch.set(doc(collection(db,"adminAuditLogs")),{uid,admin:requireSession(),action,studentName:String(cached.name||"").slice(0,120),studentEmail:String(cached.email||"").slice(0,254),createdAt:serverTimestamp()});
 await batch.commit();if(state.isAdmin&&state.user?.uid===actor&&authGeneration===generation){djRememberStudentChange(uid,delta);djInvalidateAuditPages();}
}
async function togglePractice(uid, value) {
  try {
    await djAdminProfileUpdate(uid,{practiceAccess:value},value?"practice-granted":"practice-revoked");
    toast(`Practice ${value ? "granted" : "revoked"} `, "ok");
    loadStudents();
  } catch (e) { toast("Failed: " + e.message, "err"); }
}
async function toggleBlock(uid, currentStatus) {
  const newStatus = currentStatus === "blocked" ? "active" : "blocked";
  modal(`${newStatus === "blocked" ? "Block" : "Unblock"} user?`, `Status will change to "${newStatus}".`,
    [{ label: "Cancel", cls: "btn-ghost" },
     { label: "Confirm", cls: newStatus === "blocked" ? "btn-danger" : "btn-primary", onClick: async () => {
       try {
         await securityAction(uid,newStatus === "blocked" ? "permanent-block" : "unblock");djInvalidateMembershipCounts();
         clearStudentPages();
         toast(`User ${newStatus}`, "ok"); loadStudents();
       } catch (e) { toast("Failed: " + e.message, "err"); }
     }}]);
}
async function approveRequest(rid,uid,type,planId) {
 const actor=state.user?.uid,generation=authGeneration;if(!actor||!state.isAdmin)return;
 if(type!=="premium") return toast("Legacy practice requests cannot activate paid access. Choose Grant Premium in Students.","warn");
 if(!await confirmAction("Approve this request only? Premium will not be activated. Manage Premium in Students.")||state.user?.uid!==actor||authGeneration!==generation||!state.isAdmin)return;
 if(await safeAction("adminMembership",{action:"approve",rid,uid,planId})&&state.isAdmin&&state.user?.uid===actor&&authGeneration===generation){clearFastReads("approved-payment:"+uid);toast("Request approved. Manage Premium in Students.","ok");await djPaintRequestDecision(rid,"approved","pending");}
}
async function rejectRequest(rid) {
  const actor=state.user?.uid,generation=authGeneration;if(!actor||!state.isAdmin)return;
  if(!await confirmAction("Reject this request? Premium will not change.")||state.user?.uid!==actor||authGeneration!==generation||!state.isAdmin)return;
  try {
    await runTransaction(db,async tx=>{const ref=doc(db,"accessRequests",rid),snap=await tx.get(ref);if(!snap.exists()||snap.data().status!=="pending")throw Error("Request is no longer pending");const r=snap.data();tx.update(ref,{status:"rejected"});tx.set(doc(collection(db,"adminAuditLogs")),{admin:requireSession(),uid:r.uid,studentName:String(r.name||"").slice(0,120),studentEmail:String(r.email||"").slice(0,254),action:"rejectRequest",requestId:rid,createdAt:serverTimestamp()});});djInvalidateAuditPages();
    if(state.user?.uid!==actor||authGeneration!==generation||!state.isAdmin)return;
    djInvalidateRequestPages();clearFastReads("stat:statPending");
    toast("Rejected", "ok"); await djPaintRequestDecision(rid,"rejected");
  } catch (e) { toast("Failed: " + e.message, "err"); }
}

/* ============ AUTH LISTENER & BOOT ============ */
function renderWithBootTarget(screen, params) {
  // Normal links and a fresh login open Home for every account.
  // Preserve an intentional admin deep link or reload of the admin dashboard.
  if(screen==="admin"&&!state.isAdmin){
    replaceNavigate("home");
  } else if (screen === "loading" || screen === "login" || screen === "signup") {
    replaceNavigate("home");
  } else if (screen === "exam") {
    const saved = loadExamState();
    if (saved) {
      state.screen = "exam";
      state.params = params;
      void resumeExamFromSaved(saved);
    } else {
      replaceNavigate("sets");
    }
  } else {
    state.screen = screen;
    state.params = params;
    render();
  }
}

const loadedViews = new Map();

async function loadView(key, load, apply, ttl = 60000) {
  const uid = state.user?.uid;
  const screen = state.screen;
  const tab = adminTab;
  const scoped = `${uid}:${key}`;
  const previous = loadedViews.get(scoped);
  if (previous?.pending || (previous && Date.now() - previous.time < ttl)) return;
  const entry = {pending:true,time:Date.now()};
  loadedViews.set(scoped, entry);
  try {
    const value = await load();
    if (state.user?.uid !== uid || loadedViews.get(scoped) !== entry) return;
    apply(value);
    entry.time = Date.now();
    if (!state.exam && !state.practice && state.screen===screen && (screen!=="admin" || tab===adminTab)) render();
  } catch (error) {
    entry.time = Date.now();
    toast(error.message || "Could not load this view", "err");
  } finally { entry.pending = false; }
}

function djApplyDataGeneration(oldVersion){
 // Called only after a new saved configuration is read. Never clear an active exam or its local pending result.
 clearFastReads("catalog","catalog-server","progress-results");
 for(const key of [...fastReads.keys()])if(key.startsWith(readScope("latest:"))||key.startsWith(readScope("bank:"))||key.startsWith(readScope("extra-bank:")))fastReads.delete(key);
 questionCache.clear();void publicCache("catalog:"+oldVersion,null);
 if(!state.isAdmin)state.plans=[]; // Do not present old plan prices after an observed generation change.
 for(const key of ["catalog","results","premium-plans"])loadedViews.delete(`${state.user?.uid}:${key}`);
 for(const key of [...loadedViews.keys()])if(key.startsWith(`${state.user?.uid}:start-result:`))loadedViews.delete(key);
 if(experienceSession){experienceSession.reviewsAt=0;experienceSession.optionalNoticesAt=0;experienceSession.optionalScreen=null;experienceSession.aiLoaded=false;experienceSession.aiError="";experienceSession.pastLoaded=false;experienceSession.pastError="";experienceSession.officialLoaded=false;experienceSession.officialError="";}
 if(!state.exam&&!state.practice&&state.screen!=="admin")queueMicrotask(()=>loadRouteData());
}
function djAcceptMainConfig(data,initialServer=false){
 const previous=appConfig,oldVersion=Number(previous.optimization?.version)||1;
 if(!initialServer&&((Number(data.optimization?.version)||1)<oldVersion||Object.keys(previous.contentVersions||{}).some(k=>djContentVersion(k,data)<djContentVersion(k,previous))))return appConfig;
 appConfig={...previous,...data,testVisibility:{...(previous.testVisibility||{}),...(data.testVisibility||{})}};
 const changed=["questions","ai","past","plans","notices","reviews","config","visibility"].filter(k=>djContentVersion(k,previous)!==djContentVersion(k));
 const visibilityKeys=new Set([...Object.keys(previous.testVisibility||{}),...Object.keys(appConfig.testVisibility||{})]);
 if([...visibilityKeys].some(k=>djIsTestShown(k,previous)!==djIsTestShown(k,appConfig))&&!changed.includes("visibility"))changed.push("visibility");
 // Update saved visibility controls without overwriting user edits in the rest of Settings.
 if(changed.includes("visibility")&&state.isAdmin&&state.screen==="admin"&&adminTab==="settings"){
  for(const el of $("djVisibilityPanel")?.querySelectorAll("[data-test-visibility]")||[]){
   const fresh=djIsTestShown(el.dataset.testVisibility),edited=el.checked!==el.defaultChecked;
   if(!edited)el.checked=fresh;
   el.defaultChecked=fresh;
  }
 }
 if((Number(appConfig.optimization?.version)||1)!==oldVersion)djApplyDataGeneration(oldVersion);
 if(changed.includes("questions")){questionCache.clear();clearFastReads("catalog","catalog-server");loadedViews.delete(state.user?.uid+":catalog");}
 if(changed.includes("plans")){djPlanCacheMemory=null;try{djLocalStorage.removeItem(djPlanStorageKey());}catch{}state.plans=[];loadedViews.delete(state.user?.uid+":premium-plans");}
 if(experienceSession){const x=experienceSession;if(changed.includes("notices"))x.optionalNoticesAt=0;
 if(changed.includes("reviews"))x.reviewsAt=0;
 if(changed.includes("ai")){x.aiLoaded=false;x.aiError="";}if(changed.includes("past")){x.pastLoaded=false;x.pastError="";}if(changed.includes("questions")){x.officialLoaded=false;x.officialError="";}}
 if(changed.length&&!state.exam&&!state.practice&&state.user)queueMicrotask(()=>{if(state.exam||state.practice)return;if(!state.isAdmin&&changed.some(k=>k!=="visibility"))loadRouteData();if(["home","tests","sets","start","premium","past-sets","ai-tests","practice","profile","leaderboard"].includes(state.screen))render();});
 return appConfig;
}

// A small public config check, not a bulk-content expiry timer.
function djContentCheckIntervalMs(){return 60*60000;}
let djMainCheckedAt=0,djMainCheckPending=null,djMainErrorUntil=0,djMainRetryDelay=0,djMainServerRevision=0,djMainCacheHydrated=false;
function djOptionalRetryDelay(error,previous=0){const code=String(error?.code||"").replace(/^firestore\//,"");if(code==="resource-exhausted")return 30*60000;if(["permission-denied","unauthenticated","failed-precondition","invalid-argument"].includes(code))return 15*60000;return Math.min(15*60000,Math.max(60000,(Number(previous)||30000)*2));}
function djConfigCheckDue(now=Date.now()){
 return now>=djMainErrorUntil&&(!djMainCheckedAt||now<djMainCheckedAt||now-djMainCheckedAt>=djContentCheckIntervalMs());
}
function djMainListenerHealthy(){return !state.isAdmin&&!!experienceSession?.versionWatch&&!!experienceSession.versionServerSeen&&!!experienceSession.versionConnected;}
function djNoteMainServer(data){
 djAcceptMainConfig(data,!djMainCheckedAt);djMainCheckedAt=Date.now();djMainServerRevision++;djMainErrorUntil=0;djMainRetryDelay=0;
 void publicCache("main",appConfig);if(state.isAdmin&&state.authoritativeProfile&&!state.exam&&!state.practice){mountFeedback();mountNotifications();mountHomeNotices();}return appConfig;
}
async function readAppConfig(force=false) {
 if(!force&&(djMainListenerHealthy()||!djConfigCheckDue()))return appConfig;
 if(djMainCheckPending)return djMainCheckPending;
 const job=(async()=>{
  if(!djMainCacheHydrated){
   djMainCacheHydrated=true;
   const before=djMainServerRevision,cached=await publicCache("main",undefined,Infinity,true);
   if(cached&&before===djMainServerRevision&&!djMainCheckedAt)djAcceptMainConfig(cached.value||{});
  }
  // The cached copy is usable for display but never counts as a server check.
  if(!force&&(djMainListenerHealthy()||!djConfigCheckDue()))return appConfig;
  try{
   const before=djMainServerRevision,value=(await getDocFromServer(doc(db,"appConfig","main"))).data()||{};
   // A listener may have delivered a newer server state while this request was in flight.
   if(before!==djMainServerRevision)return appConfig;
   return djNoteMainServer(value);
  }catch(e){djMainRetryDelay=djOptionalRetryDelay(e,djMainRetryDelay);djMainErrorUntil=Date.now()+djMainRetryDelay;throw e;}
 })();
 djMainCheckPending=job;
 try{return await job;}finally{if(djMainCheckPending===job)djMainCheckPending=null;}
}
function djWatchContentVersions(session){
 if(!session||session.versionWatch||state.isAdmin)return;
 session.versionWatch=true;session.versionWatchStartedAt=Date.now();session.versionConnected=false;
 // Cached copy can be shown immediately; the server listener confirms it.
 if(!djMainCacheHydrated){djMainCacheHydrated=true;const before=djMainServerRevision;
  void publicCache("main",undefined,Infinity,true).then(cached=>{
   if(cached&&experienceSession===session&&session.versionWatch&&!session.versionServerSeen&&before===djMainServerRevision&&!djMainCheckedAt)djAcceptMainConfig(cached.value||{});
  }).catch(()=>{});
 }
 session.stops.push(onSnapshot(doc(db,"appConfig","main"),{includeMetadataChanges:true},snap=>{
  if(experienceSession!==session||snap.metadata.hasPendingWrites)return;
  if(snap.metadata.fromCache){session.versionConnected=false;return;}
  const first=!session.versionServerSeen;session.versionServerSeen=true;session.versionConnected=true;
  djNoteMainServer(snap.data()||{});
  if(first&&state.screen==="leaderboard"&&djIsTestShown("leaderboard"))loadRouteData();
 },e=>{session.versionWatch=false;session.versionConnected=false;console.warn("Content version update unavailable",e.code);}));
 // Required rules and user security listeners remain independent.
}
function djAdminConfigTick(){
 if(!state.user||!state.isAdmin||deploymentReadOnly()||document.hidden||navigator.onLine===false||state.exam||state.practice||!djConfigCheckDue())return;
 void readAppConfig().catch(e=>console.warn("App configuration check unavailable",e.code));
}
setInterval(djAdminConfigTick,60000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)djAdminConfigTick();});
function djLoadSharedProgress(uid){
 if(!state.user||state.user.uid!==uid||state.exam||state.practice||!["home","profile"].includes(state.screen))return;
 // This read-only summary is not an access decision. Cached results (including
 // a confirmed empty snapshot) remain usable until explicitly refreshed.
 const cached=loadResultsCache(uid,true);
 if(cached!==null){state.results=latestBySet([...cached,...state.results]);return Promise.resolve(cached);}
 return loadView("results",()=>memoRead("progress-results",()=>loadResults(uid),djCacheMs("progressMinutes")),rows=>{state.results=latestBySet([...rows,...state.results]);},djCacheMs("progressMinutes"));
}
function loadRouteData() {
  if(!djTestRouteShown(state.screen))return;
  if (!state.user || !state.profile || (!state.isAdmin && securityIsBlocked(state.profile))) return;
  const uid = state.user.uid;
  const screen = state.screen;
  if (["sets","start"].includes(screen)||screen==="home"&&!state.isAdmin) {
    void loadView("catalog", () => readCatalog(), () => {}, PUBLIC_CACHE_TTL);
  }
  if (screen === "start") {
    const idx = Number(state.params.set || 0)+1;
    if (defaultSets[idx] && visibleSet(idx)) void loadView(`start-result:${idx}`, () => djLoadStartResult(uid,idx), row => {
      if (row) state.results=latestBySet([row,...state.results]);
    },djCacheMs("progressMinutes"));
  }
  if(screen==="profile")void memoRead("support-config",readAppConfig,PUBLIC_CACHE_TTL).catch(console.warn);
  if(!state.isAdmin&&(screen==="profile"||screen==="home"))void djLoadSharedProgress(uid);
  if (screen === "profile") {
    if(!djProfileLive(uid))void loadView("profile-refresh", freshProfile, () => {}, 60000);
  }
  if (screen === "premium"&&!loadPlansCache()) {
    void loadView("premium-plans",loadPlansCached,plans=>{state.plans=plans;},60000);
  }
  if (screen === "admin" && adminTab === "settings") {
    void loadView("plans", async () => Promise.all([loadPlansCached(),readAppConfig()]), ([plans]) => {state.plans = plans;},DJ_CONTENT_TTL);
  }
  // Pending count is a manual Overview snapshot, not a background read.
  if (screen === "leaderboard") {
    if(!djMainCheckedAt)return; // Wait for cached or authoritative visibility metadata before any ranking read.
    void loadView("combined-leaderboard",sparkLoadLeaderboard,rows=>{state.combinedLeaderboard=rows;},djCacheMs("rankingMinutes"));
  }
  if (screen === "bookmarks") {
    void loadView("bookmarks", async () => {try {state.bookmarkError=null;return await loadBookmarkSets();} catch(error) {state.bookmarkError=error.message;return []; }}, sets => {state.sets = sets;}, 30000);
  }
}

async function freshProfile() {
  const uid = requireSession();
  return memoRead("profile-server", async () => {
    const snap = await getDocFromServer(doc(db, "users", uid));
    if (state.user?.uid !== uid || !snap.exists()) throw new Error("Please sign in again");
    state.profile = {uid, ...snap.data()};
    saveProfileCache(uid, state.profile);
    return state.profile;
  }, 0);
}


// The main document's summary is a convenience for navigation, not proof of
// current authorization: older admin clients can still edit canonical banks.
const DJ_ACCESS_OPERATION_MS=60000;
async function djOfficialAccessContext(){
 const uid=requireSession(),generation=authGeneration,isAdmin=state.isAdmin;
 const profile=await assertExperienceAccess();
 const questionsVersion=djContentVersion("questions"),visibilityVersion=djContentVersion("visibility");
 const [original,extra]=await Promise.all([readCatalog(true),getDocFromServer(doc(db,"appConfig","officialExtras"))]);
 if(state.user?.uid!==uid||authGeneration!==generation||state.isAdmin!==isAdmin)throw Error("Please sign in again");
 if(questionsVersion!==djContentVersion("questions")||visibilityVersion!==djContentVersion("visibility"))throw Error("Question access changed. Try again.");
 return {uid,generation,isAdmin,profile,original,extra:extra.data()||{},checkedAt:Date.now(),questionsVersion,visibilityVersion,premium:false};
}
function djAccessContextCurrent(ctx){
 const now=Date.now();
 return !!ctx&&ctx.uid===state.user?.uid&&ctx.generation===authGeneration&&ctx.isAdmin===state.isAdmin&&now>=ctx.checkedAt&&now-ctx.checkedAt<DJ_ACCESS_OPERATION_MS&&
  ctx.questionsVersion===djContentVersion("questions")&&ctx.visibilityVersion===djContentVersion("visibility")&&
  (state.isAdmin||state.authoritativeProfile&&state.profile?.status==="active"&&!securityIsBlocked(state.profile)&&(!ctx.premium||hasPremium()));
}
async function djAuthorizeContextPremium(ctx){
 if(!djAccessContextCurrent(ctx))throw Error("Account or question access changed. Try again.");
 if(!ctx.premium){await checkFreeAccess(ctx.profile);if(!djAccessContextCurrent(ctx))throw Error("Account or question access changed. Try again.");ctx.premium=true;}
}
async function ensureSetAccess(idx,profile,ctx=null){
 if(!defaultSets[idx])throw Error('Invalid mock test set');
 const shared=djAccessContextCurrent(ctx);
 if(shared){profile=ctx.profile;catalog=ctx.original;}
 else{profile ||= await assertExperienceAccess();await readCatalog(true);}
 if(!visibleSet(idx)||!djOriginalShown(idx)){comingSoon();return false;}
 if(state.isAdmin)return true;
 if(profile.status!=='active'||securityIsBlocked(profile)||securityIsBlocked(state.profile))throw Error('This account is unavailable.');
 if(setMeta(idx).access==='free'&&!(groupFor(idx)===OCT&&!catalog.legacySplit))return true;
 if(shared)await djAuthorizeContextPremium(ctx);else await checkFreeAccess(profile);return true;
}
async function loadBookmarkSets(){
 const ids=[...new Set((state.profile.bookmarks||[]).map(mark=>mark.set))];if(!ids.length)return [];
 const profile=await assertExperienceAccess();await readCatalog(true);
 const permitted=ids.filter(idx=>defaultSets[idx]&&visibleSet(idx)&&djOriginalShown(idx)&&canUseSet(idx));
 if(permitted.some(idx=>setMeta(idx).access==='premium'||groupFor(idx)===OCT&&!catalog.legacySplit))await checkFreeAccess(profile);
 return buildSets((await Promise.all(permitted.map(idx=>readSetRows(idx)))).flat());
}

function loadDataInBackground() {
  loadedViews.clear();
  clearFastReads("catalog", "catalog-server");
  return loadRouteData();
}

// Presence writes at most every 30 minutes per active browser/account.
const DJ_PRESENCE_HEARTBEAT_MS=30*60000;
const DJ_PRESENCE_WINDOW_MS=35*60000;
const djPresenceMemory=new Map(),djPresenceRetryAt=new Map();
let presenceTimer;
function djPresenceEligible(uid){
 return !!uid&&state.user?.uid===uid&&!state.isAdmin&&state.authoritativeProfile&&state.profile?.status==="active"&&!securityIsBlocked(state.profile)&&document.visibilityState==="visible"&&!deploymentReadOnly();
}
function djPresenceLast(uid){
 const raw=state.user?.uid===uid?state.profile?.lastSeen:null;
 const server=raw?.toMillis?raw.toMillis():raw?.seconds!=null?raw.seconds*1000:Number(raw)||0;
 const mem=Math.max(Number(djPresenceMemory.get(uid))||0,server);
 try{return Math.max(mem,Number(djLocalStorage.getItem("dj_presence_"+uid))||0);}catch{return mem;}
}
function djRememberPresence(uid,now){
 djPresenceMemory.set(uid,now);djPresenceRetryAt.delete(uid);
 try{djLocalStorage.setItem("dj_presence_"+uid,String(now));}catch{}
}
function djSchedulePresence(uid){
 clearTimeout(presenceTimer);
 if(!djPresenceEligible(uid))return;
 const last=djPresenceLast(uid),now=Date.now(),wait=now>=last?DJ_PRESENCE_HEARTBEAT_MS-(now-last):0;
 presenceTimer=setTimeout(touchPresence,Math.max(60000,wait,(djPresenceRetryAt.get(uid)||0)-now));
}
function startPresence(){
 clearTimeout(presenceTimer);
 if(djPresenceEligible(state.user?.uid))void touchPresence();
}
async function touchPresence(){
 const uid=state.user?.uid;
 if(!djPresenceEligible(uid))return;
 try{
  await onceJob("presence",async()=>{
   const write=async()=>{
    if(!djPresenceEligible(uid)||navigator.onLine===false||Date.now()<(djPresenceRetryAt.get(uid)||0))return;
    const now=Date.now(),last=djPresenceLast(uid);
    if(now>=last&&now-last<DJ_PRESENCE_HEARTBEAT_MS)return;
    const key="dj_presence_"+uid;
    djPresenceMemory.set(uid,now);
    try{djLocalStorage.setItem(key,String(now));}catch{}
    try{await updateDoc(doc(db,"users",uid),{lastSeen:serverTimestamp()});djRememberPresence(uid,now);}
    catch(e){
     if(djPresenceMemory.get(uid)===now)djPresenceMemory.delete(uid);
     try{if(Number(djLocalStorage.getItem(key))===now)djLocalStorage.removeItem(key);}catch{}
     djPresenceRetryAt.set(uid,Date.now()+djOptionalRetryDelay(e,150000));throw e;
    }
   };
   if(navigator.locks?.request)await navigator.locks.request(DJ_STORAGE_SCOPE+"dj-presence:"+uid,{ifAvailable:true},lock=>lock?write():undefined);
   else await write();
  });
 }catch(e){console.warn("Could not update recent activity",e);}
 finally{if(state.user?.uid===uid)djSchedulePresence(uid);}
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") void touchPresence();
});


function djAuthoritativeListener(ref,onError=()=>{}){
 let latest=null,accepted=false,closed=false,consumer=null,off=()=>{},timer,resolveFirst,rejectFirst;
 const first=new Promise((resolve,reject)=>{resolveFirst=resolve;rejectFirst=reject;});
 const stop=()=>{
  if(closed)return;closed=true;clearTimeout(timer);off();
  if(!accepted)rejectFirst(Object.assign(new Error("Authoritative account check cancelled"),{code:"cancelled"}));
 };
 timer=setTimeout(()=>{
  if(accepted||closed)return;
  accepted=true;rejectFirst(Object.assign(new Error("Server account check timed out"),{code:"unavailable"}));stop();
 },15000);
 try{
  off=onSnapshot(ref,{includeMetadataChanges:true},snap=>{
   if(closed||snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;
   latest=snap;
   if(!accepted){accepted=true;clearTimeout(timer);resolveFirst(snap);}
   if(consumer)consumer(snap);
  },error=>{
   if(closed)return;
   if(!accepted){accepted=true;clearTimeout(timer);rejectFirst(error);}
   onError(error);stop();
  });
  if(closed)off();
 }catch(error){if(!accepted){accepted=true;clearTimeout(timer);rejectFirst(error);}stop();}
 return {first,latest:()=>latest,active:()=>!closed,stop,subscribe(fn){consumer=fn;if(latest&&!closed)fn(latest);}};
}
let authGeneration = 0;let authHasResolved=false;
async function handleAuthSession(user) {
  authHasResolved=true;const generation = ++authGeneration;djAdminPreviewSession=null;djAdminScopedMemory=null;
  securityStop();
  resetExperienceSession();
  experienceConfig={...EXPERIENCE_DEFAULTS};state.authoritativeProfile=false;state.accountLoadError=null;
  const previousUid = state.user?.uid;
  djOverviewVisit=null;djResetAdminOnline(user?.email===ADMIN_EMAIL&&user.emailVerified?user.uid:null);
  clearInterval(presenceTimer);
  clearInterval(state._tick);
  clearInterval(state._lockTick);
  stopAudio();
  clearFastReads();
  fastJobs.clear();
  loadedViews.clear();
  questionCache.clear();
  warmMedia.clear();
  state._djFreshStudentsEntry=false;state._studentSearch="";state._studentDraft="";state._studentFilter="all";state._studentPage=0;state._studentAll=false;state.reviewAllowed=null;state._pendingCount=null;
  adminQuestionGroup=OCT;adminQuestionSet=1;djQuestionEditorSelection={};adminTab="overview";
  clearStudentPages();
  if (previousUid && previousUid !== user?.uid) {
    clearProfileCache();
    clearExamState();
    clearResult();
    invalidateResultsCache(previousUid);
  }
  Object.assign(state, {user,profile:null,isAdmin:false,sets:[],results:[],plans:[],leaderboards:{},exam:null,
    practice:null,_allStudents:null,_allQs:null,_paymentDraft:null});
  if (!user) {
    if(!deploymentReadOnly())void readAppConfig().then(updateInstallBanner).catch(()=>{});
    closeModal();
    const {screen} = parseHash();
    replaceNavigate(screen === "signup" ? "signup" : "login", ["signup","login","home"].includes(screen) ? {} : {next:screen});
    return;
  }
  state.isAdmin = user.email === ADMIN_EMAIL && user.emailVerified;
  if(state.isAdmin&&!deploymentReadOnly())void readAppConfig().then(()=>{updateInstallBanner();if(state.user?.uid===user.uid&&state.isAdmin&&["home","tests","sets","start","past-sets","ai-tests","practice","profile","leaderboard"].includes(state.screen)&&state.authoritativeProfile&&!state.exam&&!state.practice)render();if(state.screen==="leaderboard")loadRouteData();}).catch(()=>{});
  state.results = latestBySet([...(loadResultsCache(user.uid,true) || []), ...readLocalAttempts(user.uid)]);
  let redirectTarget;
  try { redirectTarget = djSessionStorage.getItem(REDIRECT_AFTER_KEY); djSessionStorage.removeItem(REDIRECT_AFTER_KEY); } catch {}
  if (redirectTarget?.startsWith("#/")) history.replaceState({}, "", redirectTarget);
  const {screen,params} = parseHash();
  const cached = loadProfileCache(user.uid);
  if (!state.isAdmin && cached && cached.status === "active" && ["home","login","signup"].includes(screen) && !params.next) {
    state.profile = cached;
    state.screen = "home";
    render();
  }
  let bootProfile=null,profileHandedOff=false;
  try {
    if(navigator.onLine===false)throw Object.assign(new Error('Offline'),{code:'unavailable'});
    if(!state.isAdmin){
     bootProfile=djAuthoritativeListener(doc(db,"users",user.uid),error=>console.warn("Security profile update",error.code));
     securityUnsubscribe=bootProfile.stop;
    }
    const first=bootProfile?await bootProfile.first:null;
    if(generation!==authGeneration||auth.currentUser?.uid!==user.uid){bootProfile?.stop();return;}
    const profile = await ensureUserProfile(user,first);
    if (generation !== authGeneration || auth.currentUser?.uid !== user.uid) {bootProfile?.stop();return;}
    state.profile = profile;state.authoritativeProfile=true;
    loadedViews.set(`${user.uid}:profile-refresh`,{time:Date.now()});
    securityStart(user,bootProfile);profileHandedOff=true;
    djResumeRankSync();
    if (!state.isAdmin) void loadExperienceSession();
    if (!state.isAdmin && securityIsBlocked(state.profile)) {
      replaceNavigate("home");
      return;
    }
    if (state.profile?.status !== "active" && !state.isAdmin) {
      state.screen = "home";
      render();
      modal("Account Blocked", "<p>Your account is unavailable. Contact the administrator.</p>",
        []);
      return;
    }
    if (!state.isAdmin && state.screen === "home" && cached && ["home","login","signup"].includes(screen) && !params.next) {
      if (screen !== "home") replaceNavigate("home");
      else render();
    } else renderWithBootTarget(screen, params);
    startPresence();void djResumePendingResults();
  } catch (error) {
    if(!profileHandedOff)bootProfile?.stop();
    if(generation!==authGeneration||auth.currentUser?.uid!==user.uid)return;
    // A failed Firestore account check does not invalidate Firebase Auth.
    console.warn('Account check unavailable',error.code||error.message);
    state.authoritativeProfile=false;state.accountLoadError={code:error.code||'',message:error.message||'Account check unavailable'};
    render();
  }
}
let djReturningFromGoogle=false;try{djReturningFromGoogle=!!djSessionStorage.getItem(REDIRECT_AFTER_KEY);}catch{}
onAuthStateChanged(auth,handleAuthSession);
if(djReturningFromGoogle&&!deploymentReadOnly())void getRedirectResult(auth).then(result=>{if(!result&&!auth.currentUser){try{djSessionStorage.removeItem(REDIRECT_AFTER_KEY);}catch{}toast("Google sign-in did not complete. Please try again.","warn");}}).catch(error=>{try{djSessionStorage.removeItem(REDIRECT_AFTER_KEY);}catch{}toast(djGoogleSignInMessage(error.code),"err");});
// Save one compact checkpoint when the page is hidden; elapsed time uses startedAt.
window.addEventListener("pagehide",()=>{if(state.exam)saveExamState(state.exam);});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&state.exam)saveExamState(state.exam);});
/* Keyboard shortcuts for exam */
window.addEventListener("keydown", (e) => {
  if (state.screen !== "exam") return;
  if (e.target.matches("input, textarea, select")) return;
  if (document.querySelector(".overlay.show")) return;
  const k = e.key.toLowerCase();
  if (["a","b","c","d"].includes(k)) {
    const opt = document.querySelector(`[data-opt="${"abcd".indexOf(k)}"]`);
    if (opt) opt.click();
  } else if (k === "arrowright") $("nextBtn")?.click();
  else if (k === "arrowleft") $("prevBtn")?.click();
});

/* Firestore-only edition: no Cloud Functions. */
let appConfig={esewaNumber:"",whatsappNumber:"97766157755",qrPath:"photos/esewa.jpg",installPromptEnabled:true};
let deferredInstall=null;
function navIcon(key){const paths={home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',sets:'M5 3h14v18H5ZM8 8h8M8 12h8M8 16h5',premium:'m3 7 5 4 4-7 4 7 5-4-2 13H5Z',profile:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-3a8 8 0 0 1 16 0v3'};return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]||paths.home}"/></svg>`;}

function uuid(){const bytes=crypto.getRandomValues(new Uint8Array(16));return Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");}
function deviceId(){
 let id=djLocalStorage.getItem("dj_device_v2");
 if(!id || !/^[a-f0-9]{64}$/i.test(id)){id=uuid()+uuid();djLocalStorage.setItem("dj_device_v2",id);}
 return id;
}
/* BEGIN FIRESTORE ACTIONS: browser-managed transactions; no paid server runtime. */
function membershipUntil(value){
 if(value?.toMillis)return value.toMillis();
 if(value?.toDate)return value.toDate().getTime();
 if(value && typeof value==='object' && (value.seconds??value._seconds)!=null)return (value.seconds??value._seconds)*1000;
 return value ? new Date(value).getTime() : 0;
}
function requireSession(){if(!state.user)throw new Error('Please sign in first');return state.user.uid;}
function activeProfile(profile){return !!profile && profile.status!=='blocked' && membershipUntil(profile.premium?.expiry)>Date.now();}
function rowList(data){
 const raw=Array.isArray(data?.questions)?data.questions:Object.values(data||{}).find(Array.isArray)||[];
 return raw.map(normalizeRow).filter(Boolean).map((r,i)=>({...r,id:r.id||`legacy_${i}`}));
}
async function checkFreeAccess(profile) {
  const uid = requireSession();
  if (state.isAdmin) return {ok:true};
  await getDocFromServer(doc(db,"premiumProbes",uid));
  const current = profile || await freshProfile();
  if (securityIsBlocked(current)) throw new Error("This account is restricted.");
  if (!activeProfile(current)) throw new Error("An active premium plan is required.");
  const browser = deviceId();
  return onceJob("browser-access", async () => {
    const ref = doc(db, "deviceBindings", uid);
    const binding = await getDocFromServer(ref);
    if (state.user?.uid !== uid) throw new Error("Please sign in again");
    if (binding.exists()) {
      if (binding.data().deviceId !== browser) throw new Error("Premium is linked to another browser. Ask the admin to reset your device.");
    } else {
      try { await setDoc(ref, {deviceId:browser,boundAt:serverTimestamp()}); }
      catch (error) {
        const existing = await getDocFromServer(ref);
        if (!existing.exists() || existing.data().deviceId !== browser) throw error;
      }
    }
    return {ok:true};
  });
}
async function createPremiumRequest(data){
 const uid=requireSession();
 if(typeof data.planId!=='string'||!data.planId||data.planId.includes('/'))throw new Error('Select a valid plan');
 const reference=String(data.paymentRef||'').trim();if(!reference||reference.length>120)throw new Error('Enter a valid eSewa transaction reference');
 // Preserve pending requests created by the older version as well.
 const legacy=await getDocsFromServer(query(collection(db,'accessRequests'),where('uid','==',uid),where('status','==','pending'),limit(1)));
 if(!legacy.empty)throw new Error('You already have a pending request. Please wait for admin verification.');
 const requestRef=doc(db,'accessRequests',uid),browser=deviceId();
 await runTransaction(db,async tx=>{
  const [u,p,r,b]=await Promise.all([tx.get(doc(db,'users',uid)),tx.get(doc(db,'plans',data.planId)),tx.get(requestRef),tx.get(doc(db,'deviceBindings',uid))]);
  if(!u.exists()||u.data().status==='blocked')throw new Error('Account unavailable');
  if(r.exists()&&(r.data().status==='pending'||r.data().status==='approved'&&r.data().activationStatus==='pending'))throw new Error('You already have a pending request');
  if(!p.exists()||p.data().active===false)throw new Error('This plan is unavailable');
  const plan=p.data();
  if(typeof plan.name!=='string'||!plan.name.trim()||!Number.isInteger(plan.days)||plan.days<1||plan.days>3650||typeof plan.price!=='number'||!Number.isFinite(plan.price)||plan.price<0)throw new Error('Admin must save a valid plan name, numeric price and whole number of days in Settings');
  if(b.exists()&&b.data().deviceId!==browser)throw new Error('Use your linked browser, or ask admin to reset the device');
  tx.set(requestRef,{uid,email:state.user.email||'',name:String(u.data().name||'Student').slice(0,100),type:'premium',planId:data.planId,planName:plan.name,planPrice:plan.price,days:plan.days,paymentRef:reference,deviceId:browser,status:'pending',createdAt:serverTimestamp()});
 });
 return {requestId:uid};
}
function djRenewalRecord(profile,plan,days,now,expiry){
 if(!profile?.premium&&!profile?.premiumEverActivated)return null;
 return {renewedAt:new Date(now),plan:String(plan||"Premium").slice(0,100),days,expiry:new Date(expiry)};
}
function djRenewalNoteLine(entry){
 return "Renewed · "+securityWhen(entry.renewedAt)+" · "+String(entry.plan||"Premium")+" · +"+Number(entry.days)+" days · Expires "+fmtDate(entry.expiry);
}
function djRenewalNotesHTML(profile,limit=20){
 const rows=Array.isArray(profile?.renewalNotes)?profile.renewalNotes.slice(-limit).reverse():[];
 return rows.length?'<div class="dj-renewal-notes"><h4>Renewal Notes</h4>'+rows.map(row=>'<p>'+esc(djRenewalNoteLine(row))+'</p>').join("")+'</div>':"";
}
async function changeMembership(data){
 const actor=requireSession(),generation=authGeneration;if(!state.isAdmin)throw new Error('Verified admin required');
 const uid=data.uid,action=data.action;
 if(typeof uid!=='string'||!uid||uid.includes('/'))throw new Error('Invalid student');
 if(!['approve','activate','grant','revoke','resetDevice'].includes(action))throw new Error('Invalid membership action');
 if(['approve','activate'].includes(action)&&(typeof data.rid!=='string'||!data.rid||data.rid.includes('/')))throw new Error('Invalid request');
 const auditRef=doc(collection(db,'adminAuditLogs'));
 const studentPatch=await runTransaction(db,async tx=>{
  const userRef=doc(db,'users',uid),bindingRef=doc(db,'deviceBindings',uid);
  const u=await tx.get(userRef);if(!u.exists())throw new Error('Student not found');
  if(action==='revoke'&&data.expectedPremiumStart!==undefined){
    if(!u.data().premium||membershipUntil(u.data().premium.start)!==data.expectedPremiumStart||membershipUntil(u.data().premium.expiry)!==data.expectedPremiumExpiry||data.expectedPremiumExpiry<=Date.now())throw Error('Membership changed or expired; skipped');
  }
  let reqRef=null,request=null,plan=null,days=Number(data.days),planId=data.planId||'',browser=null;
  if(action==='approve'||action==='activate'){
   reqRef=doc(db,'accessRequests',data.rid);const snap=await tx.get(reqRef);
   if(!snap.exists())throw new Error('Request not found');request=snap.data();
   if(request.uid!==uid||request.type!=='premium'||(action==='approve'?request.status!=='pending':request.status!=='approved'||request.activationStatus!=='pending'||request.premiumActivatedAt))throw new Error('Request is not eligible for this action');if(action==='approve'){tx.update(reqRef,{status:'approved',activationStatus:'pending',reviewedAt:serverTimestamp(),reviewedBy:state.user.uid,resolvedAt:serverTimestamp()});tx.set(auditRef,{admin:state.user.uid,uid,action:'approveRequest',requestId:data.rid,studentName:String(u.data().name||'').slice(0,120),studentEmail:String(u.data().email||'').slice(0,254),createdAt:serverTimestamp()});return;}
   planId=request.planId||planId;
   if(planId && !planId.includes('/')){const p=await tx.get(doc(db,'plans',planId));if(p.exists())plan=p.data();}
   days=Number(request.days??plan?.days);
   plan={name:request.planName||plan?.name||'Premium'};browser=request.deviceId||null;
  }else if(action==='grant'){
   if(typeof planId!=='string'||!planId||planId.includes('/'))throw new Error('Select a plan first');
   const p=await tx.get(doc(db,'plans',planId));if(!p.exists())throw new Error('Plan not found');plan=p.data();
  }
  const referralCommit=await sparkPrepareMembershipReferral(tx,uid,u.data(),action,{rid:data.rid,request});
  // All transaction reads above this point, all writes below.
  referralCommit?.();
  let renewalEntry=null,enteredNote="",patch=null;
  if(action==='revoke'){patch={premium:null,premiumEverActivated:!!u.data().premium||!!u.data().premiumEverActivated,practiceAccess:false,searchGrams:studentGrams({...u.data(),premium:null})};tx.update(userRef,patch);}
  else if(action==='resetDevice')tx.delete(bindingRef);
  else {
   if(!Number.isInteger(days)||days<1||days>3650)throw new Error('Enter 1 to 3650 whole days');
   const now=Date.now(),existing=membershipUntil(u.data().premium?.expiry)||0;
   enteredNote=String(data.note??(action==='activate'?'Verified payment activation':'')).trim().slice(0,1000);
   const priorNote=String(u.data().note||u.data().premium?.note||"");
   const combined=priorNote&&enteredNote&&enteredNote!==priorNote?priorNote+"\n"+enteredNote:priorNote||enteredNote;
   const note=combined.length<=1000?combined:priorNote; // Preserve old manual note; full new admin note is logged in audit.
   const premium={plan:String(plan.name||"Premium"),planId,start:new Date(now),expiry:new Date(Math.max(now,existing)+days*86400000),note};
   renewalEntry=djRenewalRecord(u.data(),premium.plan,days,now,premium.expiry.getTime());
   const priorRenewals=Array.isArray(u.data().renewalNotes)?u.data().renewalNotes:[];
   const renewalFields=renewalEntry?{renewalNotes:[...priorRenewals,renewalEntry].slice(-20)}:{};
   patch={premium,practiceAccess:false,note,premiumEverActivated:true,premiumActivationType:action,approvedPaymentRequest:action==="activate"?data.rid:null,searchGrams:studentGrams({...u.data(),note,premium}),...renewalFields};tx.update(userRef,patch);
   if(browser)tx.set(bindingRef,{deviceId:browser,boundAt:serverTimestamp()});
   if(reqRef)tx.update(reqRef,{status:'approved',activationStatus:'active',premiumActivatedAt:serverTimestamp(),activatedBy:state.user.uid,resolvedAt:serverTimestamp()});
  }
  tx.set(auditRef,{admin:state.user.uid,uid,action,studentName:String(u.data().name||"").slice(0,120),studentEmail:String(u.data().email||"").slice(0,254),previousPremium:u.data().premium||null,createdAt:serverTimestamp(),...(renewalEntry?{renewal:renewalEntry}:{}),...(enteredNote?{adminNote:enteredNote}:{})});
  return patch;
 });
 if(state.isAdmin&&state.user?.uid===actor&&authGeneration===generation){djRememberStudentChange(uid,studentPatch);djInvalidateMembershipCounts();djInvalidateAuditPages();}
 return {ok:true};
}
async function firestoreAction(name,data={}){
 requireSession();
 switch(name){
  case 'requestPremium':return createPremiumRequest(data);
  case 'adminMembership':return changeMembership(data);

  default:throw new Error('Unknown app action');
 }
}
async function safeAction(name,data={}){
 try{const result=await onceJob("action:"+name+":"+JSON.stringify(data),()=>firestoreAction(name,data));if(name==="requestPremium"||name==="adminMembership"&&["approve","activate"].includes(data.action)){djInvalidateRequestPages();clearFastReads("pendingRequests");}if(name==="adminMembership"&&data.action!=="approve")clearFastReads("approved-payment:"+data.uid);return result;}catch(error){
  console.error('Dream Japan Firestore action failed',{action:name,code:error.code||'app/error',message:error.message});
  const code=String(error.code||'');
  const message=code.includes('permission-denied')?(state.isAdmin?'Access denied. Verify the deployed Firestore rules and sign in again.':'This action is unavailable. Refresh or contact support.'):code.includes('unavailable')?'Connection unavailable. Reconnect and try again.':error.message||'Unable to complete this action';
  toast(message,'err');return null;
 }
}
/* END FIRESTORE ACTIONS */

function hasPremium(){return !!state.user && !securityIsBlocked(state.profile) && (state.isAdmin || !!state.profile?.premium && daysLeft(state.profile.premium.expiry)>0);}

function audioClock(sec){return Number.isFinite(sec)?`${pad(Math.floor(sec/60))}:${pad(Math.floor(sec%60))}`:"00:00";}
function mediaMarkup(q){return `<div class="media fixed-media">${q.img?`<div class="image-slot"><img src="${esc(resolveUrl(q.img))}" alt="Question illustration" decoding="async" fetchpriority="high" data-question-img><span class="image-error" hidden>Image unavailable</span><button type="button" class="image-zoom" aria-label="Zoom in image" data-image-zoom>⊕</button></div>`:""}${q.au?`<div class="audio-row" id="audRow"><button class="play-btn" id="playBtn" aria-label="Play or pause audio">Play</button><div class="audio-details"><span id="audioTime">00:00 / 00:00</span><progress id="audioProgress" value="0" max="100" aria-label="Audio progress"></progress><small id="audioLeft">${state.practice?"Unlimited practice":Math.max(0,MAX_PLAYS-(q.played||0))+" plays left"}</small></div></div>`:""}</div>`;}
function previewMedia(q){return `${q.img?`<div class="image-slot"><img src="${esc(resolveUrl(q.img))}" alt="Question illustration" loading="lazy" data-question-img><span class="image-error" hidden>Image unavailable</span><button type="button" class="image-zoom" aria-label="Zoom in image" data-image-zoom>⊕</button></div>`:""}${q.au? q.au.startsWith("tts:")?"<p>Japanese speech audio</p>":nativeAudioMarkup(q.au):""}`;}

function djReportSourceSet(question,exam){
 const n=Number(question?.extraBankIdx??question?.set??exam?.set?.idx);
 return Number.isInteger(n)&&n>=1?n:0;
}
function openQuestionReport() {
  const exam = state.practice || state.exam;
  const section = exam?.sections[exam.si];
  const question = section?.questions[exam.qi];
  if (!question || !state.user) return;
  const sourceSet=djReportSourceSet(question,exam);
  if(sourceSet>=1001)return openExtraQuestionReport();
  if(sourceSet<1||sourceSet>12)return toast("Unable to identify this question's source.","err");
  const ref = doc(collection(db, "questionReports"));
  const uid = state.user.uid;
  const questionNumber = Number.isInteger(question.originalIndex)&&question.originalIndex>=0?question.originalIndex+1:exam.qi+1;
  modal("Report this question", `
    <p>Set ${setNumber(sourceSet)} · ${esc(section.name)} · Q${questionNumber}</p>
    <label class="field mt-2">What needs fixing?
      <textarea id="reportReason" class="input" maxlength="1000" rows="3" required></textarea>
    </label><p class="muted small">Your report goes to the Dream Japan admin dashboard.</p>`,
    [{label: "Cancel", cls: "btn-ghost"}, {label: "Submit report", keepOpen: true, onClick: async () => {
      const reason = $("reportReason")?.value.trim();
      if (!reason) return toast("Describe the issue first", "warn");
      if (state.user?.uid !== uid) return toast("Please sign in again", "err");
      try {
        await setDoc(ref, {
          uid, email: state.user.email || "", setIdx: sourceSet,
          section: section.key, questionId: String(question.id || "").slice(0, 160), questionNumber,
          question: String(question.q || "").slice(0, 500), reason, status: "open",
          createdAt: serverTimestamp()
        });
        if ($("reportReason")) closeModal();
        clearFastReads("adminOpenReports");
        toast("Report submitted to the admin", "ok");
      } catch (error) {
        toast("Could not submit report. Please try again.", "err");
        console.warn("Question report", error);
      }
    }}]);
}

function bindMedia(){
 document.querySelectorAll("audio").forEach(a=>{a.onplay=()=>{document.querySelectorAll("audio").forEach(other=>{if(other!==a)other.pause();});if(state._audio?.player!==a)stopAudio(a);};});
 prefetchUpcoming();
 document.querySelectorAll("[data-image-zoom]").forEach(b=>b.onclick=()=>{const img=b.parentElement.querySelector("img");if(img?.naturalWidth)openImageZoom(img.src,img.closest(".q-card"));});

 document.querySelectorAll("[data-report]").forEach(button => button.onclick = openQuestionReport);
 document.querySelectorAll("[data-question-img]").forEach(img=>{img.onerror=()=>{img.style.visibility="hidden";const e=img.parentElement.querySelector(".image-error");if(e)e.hidden=false;};});
 document.querySelectorAll("[data-bookmark]").forEach(b=>{
  const ex=state.practice||state.exam, sec=ex?.sections[ex.si], q=sec?.questions[ex.qi];
  if(!q)return;
  const qi=q.originalIndex??ex.qi;
  const selected=(state.profile?.bookmarks||[]).some(v=>v.set===q.set&&(q.id&&v.id ? v.id===q.id : v.section===q.section&&v.qi===qi));
  b.textContent=selected?"▣ Bookmarked":"▢ Bookmark";b.setAttribute("aria-pressed",String(selected));
  b.onclick=async()=>{await toggleBookmark(q.set,q.section,qi);bindMedia();};
 });
}

const mediaJobs=new Map(),heldMedia=new Map();
function warmAsset(source,priority="low"){
 const url=resolveUrl(source);if(!url||/^(tts:|scene:)/.test(url))return Promise.resolve(true);
 if(Date.now()-(warmMedia.get(url)||0)<300000)return Promise.resolve(true);
 if(mediaJobs.has(url))return mediaJobs.get(url);
 const job=new Promise(resolve=>{
  const el=new Image();heldMedia.set(url,el);
  let done=false;
  const finish=ok=>{if(done)return;done=true;clearTimeout(timer);el.onload=el.onerror=null;if(ok)warmMedia.set(url,Date.now());else heldMedia.delete(url);resolve(ok);};
  const timer=setTimeout(()=>finish(false),10000);
  el.onerror=()=>finish(false);
  el.decoding="async";el.fetchPriority=priority;el.onload=()=>finish(true);
  el.src=url;
 });mediaJobs.set(url,job);job.finally(()=>mediaJobs.delete(url));return job;
}
function prefetchUpcoming(){
 const ex=state.practice||state.exam;if(!ex)return;
 const upcoming=ex.sections.flatMap((s,i)=>i<ex.si?[]:i===ex.si?s.questions.slice(ex.qi+1):s.questions).slice(0,3);
 upcoming.forEach(q=>void warmAsset(q.img));
}

function openImageZoom(src,card){
 const dialog=document.createElement("dialog");dialog.className="image-viewer";
 dialog.innerHTML=`<div class="zoom-toolbar"><button type="button" data-scale aria-label="Zoom in">⊕</button><button type="button" data-close aria-label="Zoom out and close">⊖ Close</button></div><div class="zoom-scroll"><img src="${esc(src)}" alt="Enlarged question image"></div>`;
 document.body.append(dialog);let large=false;const button=dialog.querySelector("[data-scale]");button.onclick=()=>{large=!large;dialog.classList.toggle("magnified",large);button.textContent=large?"⊖":"⊕";button.setAttribute("aria-label",large?"Zoom out":"Zoom in");};
 dialog.querySelector("[data-close]").onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();
  if (card?.dataset.djSet) dialog.dataset.djSet = card.dataset.djSet;
  if (card?.dataset.djQuestion) dialog.dataset.djQuestion = card.dataset.djQuestion;
  dialog.showModal();securityProtect(dialog);
}
async function copyText(value){try{await navigator.clipboard.writeText(value);toast("Copied","ok");}catch{modal("Copy this value",`<input class="input" readonly value="${esc(value)}" onclick="this.select()">`);}}
async function openPayment(planId){
 let plan=state.plans.find(p=>p.id===planId);if(!plan)return;
 const actor=requireSession();
 const token=state._paymentOpenToken=(state._paymentOpenToken||0)+1;
 modal("Opening payment",`<p>Loading payment details…</p>`,[{label:"Cancel",cls:"btn-ghost"}]);
 let pending;
 try{const [requests,current,config]=await Promise.all([getDocsFromServer(query(collection(db,"accessRequests"),where("uid","==",actor),where("status","==","pending"),limit(1))),getDocFromServer(doc(db,"plans",planId)),getDocFromServer(doc(db,"appConfig","main"))]);if(state.user?.uid!==actor)return;pending=requests;if(!current.exists()||current.data().active===false)return modal("Plan unavailable","This plan is no longer available.");plan={id:planId,...current.data()};djAcceptMainConfig(config.data()||{});await publicCache("main",appConfig);djMainCheckedAt=Date.now();}catch(error){if(token===state._paymentOpenToken)closeModal();toast("Could not check payment details. Try again.","err");return;}
 if(token!==state._paymentOpenToken||!$("modal").classList.contains("show"))return;
 if(!pending.empty)return modal("Request already pending","Your payment request is waiting for admin verification. Please do not submit again.");
 const email=state.user.email||"";
 modal("Pay with eSewa",`<p><b>${esc(plan.name)} · NPR ${Number(plan.price)}</b> · ${Number(plan.days)} days</p><img class="payment-qr" src="${esc(resolveUrl(appConfig.qrPath))}" alt="Admin eSewa payment QR"><p>eSewa number</p><button class="copy-value" id="copyEsewa">${esc(appConfig.esewaNumber||"Admin must configure the payment number")} · Copy</button><p class="mt-2">Payment remark: your email</p><button class="copy-value" id="copyEmail">${esc(email)} · Copy</button><label class="field mt-2">eSewa transaction reference<input id="paymentRef" class="input" maxlength="120" value="${esc(state._paymentDraft?.planId===planId?state._paymentDraft.reference:"")}" placeholder="Enter transaction ID" required></label><p class="muted small">Use this same browser after payment. Admin verification is required.</p>`,[{label:"Cancel",cls:"btn-ghost"},{label:"Payment completed",keepOpen:true,onClick:async()=>{
 const ref=$("paymentRef").value.trim();state._paymentDraft={planId,reference:ref};if(!ref)return toast("Enter your eSewa transaction reference","err");
 if(state._requestSubmitting)return;
 state._requestSubmitting=true;
 let r;try{r=await safeAction("requestPremium",{planId,paymentRef:ref});}finally{state._requestSubmitting=false;}
 if(!r)return;
 closeModal();
 const msg=`Dream Japan premium payment verification\nEmail: ${email}\nPlan: ${plan.name}\nAmount: NPR ${plan.price}\nReference: ${ref}\nRequest: ${r.requestId}`;
 modal("Payment request submitted",`<p>The admin can now see your pending request in Requests.</p><a class="btn btn-primary mt-2" target="_blank" rel="noopener noreferrer" href="https://wa.me/${esc(String(appConfig.whatsappNumber).replace(/\D/g,""))}?text=${encodeURIComponent(msg)}">Open WhatsApp message</a><p class="muted small mt-2">Review and send the message in WhatsApp.</p>`);
 }}]);
 $("copyEsewa").onclick=()=>copyText(appConfig.esewaNumber||"");$("copyEmail").onclick=()=>copyText(email);
}
function questionPreview(row){const q=buildSets([row])[row.set-1]?.sections.find(s=>s.key===row.section)?.questions[0];if(!q)return "Invalid question";return `<article class="q-card"><p class="muted">Set ${setNumber(row.set)} · ${esc(row.section)}</p><div class="q-text">${questionHTML(q.q)}</div>${q.p?`<div class="passage">${djFuriganaPassage(q.p)}</div>`:""}${previewMedia(q)}<div class="opts">${q.o.map((v,i)=>v?`<div class="opt ${i===q.a?"sel":""}"><div class="opt-ltr">${"ABCD"[i]}</div><div class="opt-tx">${djFuriganaPlain(v)}</div></div>`:"").join("")}</div><p class="muted small">Admin answer: ${esc(row.answer)}</p>${q.explanation ? `<p class="small">${djFuriganaPlain(q.explanation)}</p>` : ""}</article>`;}
function previewSet(){const rows=state._visibleQs||[];if(!rows.length)return toast("No questions to preview","warn");modal("Set preview",rows.map(questionPreview).join(""));bindMedia();}
const MAX_BANK_BYTES = 700000;

function serializeBank(rows, version) {
  if (new Set(rows.map(row => row.id)).size !== rows.length) throw new Error("Question IDs must be unique within each set.");
  const payload = {version,questions:rows};
  if (new TextEncoder().encode(JSON.stringify(payload)).length > MAX_BANK_BYTES) {
    throw new Error("This set exceeds the size budget. Use media URLs and shorten oversized question fields.");
  }
  return {...payload,updatedAt:serverTimestamp()};
}

async function writeBanks(ids, transform) {
  if (!state.isAdmin) throw new Error("Admin access required.");
  const next = await runTransaction(db, async tx => {
    const snapshot = await tx.get(catalogRef());
    const data = snapshot.data() || {legacySplit:false,sets:{}};
    if (ids.some(idx => groupFor(idx)===OCT) && !data.legacySplit)
      throw new Error("Split the October–November bank in Settings first.");
    const refs = ids.map(bankRef);
    const snapshots = await Promise.all(refs.map(ref => tx.get(ref)));
    const banks = new Map(ids.map((idx,i) => [idx,rowList(snapshots[i].data())]));
    transform(banks);
    data.sets ||= {};
    for (let i=0; i<ids.length; i++) {
      const idx = ids[i], rows = banks.get(idx);
      const meta = catalogEntry(data,idx);
      const version = meta.version+1;
      data.sets[setKey(idx)] = {...meta,version,questionCount:rows.length,
        isPublished:meta.isPublished && rows.length>0};
      tx.set(refs[i],serializeBank(rows,version));
    }
    tx.set(catalogRef(),data);
    return data;
  });
  cachedCatalog(next);
}

function mutateQuestions(idx, transform) {
  return writeBanks([idx],banks => banks.set(idx,transform(banks.get(idx))));
}

async function moveQuestion(row,delta) {
  try {
    await mutateQuestions(row.set, rows => {
      const at = rows.findIndex(item => item.id===row.id);
      if (at < 0) throw new Error("Question was removed.");
      const same = rows.map((item,i) => item.section===row.section ? i : -1).filter(i => i>=0);
      const other = same[same.indexOf(at)+delta];
      if (other!==undefined) [rows[at],rows[other]]=[rows[other],rows[at]];
      return rows;
    });
    await loadQs();
  } catch (error) {toast(error.message,"err");}
}

function deleteSelected() {
  const ids = new Set([...document.querySelectorAll("[data-qcheck]:checked")].map(input => input.dataset.qcheck));
  if (!ids.size) return toast("Select questions first","warn");
  const idx = adminQuestionSet;
  modal("Delete selected questions?",`${ids.size} questions will be removed.`,[{label:"Cancel",cls:"btn-ghost"},
    {label:"Delete",cls:"btn-danger",onClick:async () => {
      try {await mutateQuestions(idx,rows => rows.filter(row => !ids.has(row.id))); await loadQs();}
      catch (error) {toast(error.message,"err");}
    }}]);
}

async function exportLegacyBank() {
  try {
    const snapshot = await getDocFromServer(doc(db,QUESTIONS_DOC));
    if (!snapshot.exists()) throw new Error("Original bank was not found.");
    downloadJSON("dream-japan-original-octnov-bank.json",snapshot.data());
  } catch (error) {toast(error.message,"err");}
}

function splitLegacyBank() {
  modal("Split the October–November bank", "<p>Back up the original bank first. This copies the six sets into separate documents and switches the app to those copies.</p>",
    [{label:"Cancel",cls:"btn-ghost"},{label:"Split bank",onClick:async () => {
      try {
        const next = await runTransaction(db, async tx => {
          const [meta,source,...existing] = await Promise.all([
            tx.get(catalogRef()),tx.get(doc(db,QUESTIONS_DOC)),...groupSetIds(OCT).map(idx => tx.get(bankRef(idx)))
          ]);
          const data = meta.data() || {legacySplit:false,sets:{}};
          if (data.legacySplit) return data;
          if (!source.exists() || existing.some(snap => snap.exists())) throw new Error("Original bank is missing or target documents already exist.");
          const rows = rowList(source.data());
          if (!rows.length || rows.some(row => !groupSetIds(OCT).includes(row.set))) throw new Error("Original bank contains unknown set numbers.");
          data.sets ||= {};
          for (const idx of groupSetIds(OCT)) {
            const bank = rows.filter(row => row.set===idx);
            const previous = catalogEntry(data,idx);
            data.sets[setKey(idx)] = {...previous,version:1,questionCount:bank.length};
            tx.set(bankRef(idx),serializeBank(bank,1));
          }
          data.legacySplit=true;
          tx.set(catalogRef(),data);
          return data;
        });
        cachedCatalog(next);renderMockSettings();toast("October–November bank split","ok");
      } catch (error) {toast(error.message,"err");}
    }}]);
}

function indexStudentDirectory() {
  modal("Build student search index","<p>This setup reads existing profiles in batches and writes searchable fields. Leave this tab open until it completes.</p>",
    [{label:"Cancel",cls:"btn-ghost"},{label:"Build index",onClick:backfillStudentDirectory}]);
}

async function backfillStudentDirectory() {
  const uid = requireSession();
  const progress = $("studentIndexStatus");
  let cursor, checked=0, changed=0;
  try {
    while (state.user?.uid===uid && state.isAdmin) {
      const snapshot = await getDocs(query(collection(db,"users"),orderBy("__name__"),
        ...(cursor?[startAfter(cursor)]:[]),limit(100)));
      if (snapshot.empty) break;
      await Promise.all(snapshot.docs.map(profile => runTransaction(db,async tx => {
        const current = await tx.get(profile.ref);
        if (!current.exists()) return;
        const data = current.data();
        const directoryStudent = current.id!==uid && data.email!==ADMIN_EMAIL;
        const searchGrams = studentGrams(data);
        const createdAt = data.createdAt || data.lastLogin || new Date(0);
        if (data.directoryStudent===directoryStudent && JSON.stringify(data.searchGrams)===JSON.stringify(searchGrams) && data.createdAt) return;
        tx.update(profile.ref,{directoryStudent,searchGrams,createdAt});
        return true;
      }))).then(updates => {changed+=updates.filter(Boolean).length;});
      checked+=snapshot.size;
      cursor=snapshot.docs.at(-1);
      if (progress?.isConnected) progress.textContent=`Checked ${checked} accounts. Updated ${changed}.`;
      if (snapshot.size<100) break;
    }
    if (state.user?.uid !== uid || !state.isAdmin) return;
    await setDoc(doc(db,"appConfig","studentDirectory"),{version:1,initializedAt:serverTimestamp()});
    clearStudentPages();
    if (progress?.isConnected) progress.textContent=`Student index ready. Checked ${checked} accounts. Updated ${changed}.`;
    toast("Student search index ready","ok");
  } catch (error) {toast(error.message,"err");}
}
async function studentAction(action,uid){
 if(action==="note"){const u=state._allStudents?.find(u=>u.uid===uid);modal("Student note",`<textarea class="input" id="studentNote">${esc(u?.note||"")}</textarea>${djRenewalNotesHTML(u||{})}`,[{label:"Cancel",cls:"btn-ghost"},{label:"Save",onClick:async()=>{try{const note=$("studentNote").value.slice(0,1000);await djAdminProfileUpdate(uid,{note,searchGrams:studentGrams({...u,note})},"student-note-updated");loadStudents();}catch(e){toast(e.message,"err");}}}]);return;}
 modal(action==="device"?"Reset this student's device?":"Remove premium?",action==="device"?"The next browser to access premium will become the bound browser.":"Paid tests and practice will be disabled.",[{label:"Cancel",cls:"btn-ghost"},{label:"Confirm",onClick:async()=>{if(await safeAction("adminMembership",{uid,action:action==="device"?"resetDevice":"revoke"})){toast("Updated","ok");loadStudents();}}}]);
}
// Installation state is local to the browser; it never needs a Firestore read.
let djAndroidInstalled=null,djInstallCheckToken=0,djInstallPending=false,djInstallAcceptedAt=0,djManualInstallDismissed=false,djInstallChecked=false;
function djAlreadyInstalledCount(){try{return Math.max(0,Math.min(3,Number(djLocalStorage.getItem("dj_android_already_installed_count"))||0));}catch{return 0;}}
function djResetAndroidInstallPreference(){try{djLocalStorage.removeItem("dj_android_already_installed_count");djLocalStorage.removeItem("dj_android_verified_installed");}catch{}djManualInstallDismissed=false;}
function djAlreadyInstalledClick(){if(djManualInstallDismissed)return;djManualInstallDismissed=true;try{djLocalStorage.setItem("dj_android_already_installed_count",String(Math.min(3,djAlreadyInstalledCount()+1)));}catch{}$("installBanner")?.remove();djHideLoginInstallHelp();}
function djInstallDevice(){return {ios:/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android:/Android/i.test(navigator.userAgent)};}
function djStandalone(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}


function djIsAndroidChrome(){const ua=navigator.userAgent||'';return /Android/i.test(ua)&&/\bChrome(?:\/|\b)/i.test(ua)&&!/(SamsungBrowser|EdgA|OPR\/|Opera|UCBrowser|MiuiBrowser|DuckDuckGo|Vivaldi|YaBrowser|HuaweiBrowser|HeyTapBrowser|VivoBrowser|Firefox|FBAN|FBAV|Instagram|Threads|Line\/|GSA\/|; wv\)|Version\/4\.0)/i.test(ua);}
function djOpenChromeRow(){
 const {android,ios}=djInstallDevice(),ua=navigator.userAgent||'';
 if(djStandalone()||!android&&!ios||android&&djIsAndroidChrome()||ios&&/CriOS\//i.test(ua))return '';
 const url=new URL(location.href);if(url.protocol!=='https:')return '';
 url.hash=''; // Install entry points are Login / Home, preserve same-site path and referral query.
 const target=ios?'googlechromes://'+url.host+url.pathname+url.search:'intent://'+url.host+url.pathname+url.search+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(url.href)+';end';
 return '<div class="dj-open-chrome-row"><a class="btn btn-ghost dj-open-chrome" href="'+esc(target)+'" title="Chrome must be installed. If it does not open, continue here or copy the link into Chrome.">Open in Chrome ↗</a></div>';
}

function markDreamJapanInstalled(){
 const {ios}=djInstallDevice();
 if(ios){try{djLocalStorage.setItem('dj_install_confirmed','1');}catch{}}
 else{djAndroidInstalled=true;djInstallAcceptedAt=Date.now();djInstallCheckToken++;} // no persistent Android marker
 $('installBanner')?.remove();djHideLoginInstallHelp();
}
function djCheckInstalledApp(){
 const {android}=djInstallDevice();
 if(!android||djStandalone()||deferredInstall||typeof navigator.getInstalledRelatedApps!=='function'||djInstallPending)return;
 const manifest=document.querySelector('link[rel="manifest"]')?.href;
 if(!manifest){djInstallChecked=true;return;}
 const token=++djInstallCheckToken;djInstallPending=true;
 Promise.resolve().then(()=>navigator.getInstalledRelatedApps()).then(apps=>{
  if(token!==djInstallCheckToken)return;
  const installed=Array.isArray(apps)&&apps.some(app=>app.platform==='webapp'&&app.url===manifest);
  if(!installed&&Date.now()-djInstallAcceptedAt<30000)return; // Android may still be finishing installation.
  if(installed){try{djLocalStorage.setItem('dj_android_verified_installed','1');}catch{}}else{try{if(djLocalStorage.getItem('dj_android_verified_installed')==='1')djResetAndroidInstallPreference();}catch{}}
  djAndroidInstalled=installed;
 }).catch(()=>{}).finally(()=>{djInstallPending=false;djInstallChecked=true;updateInstallBanner();});
}
window.addEventListener("beforeinstallprompt",e=>{
 e.preventDefault();deferredInstall=e;djAndroidInstalled=false;djInstallAcceptedAt=0;djInstallCheckToken++;
 if(djInstallDevice().android&&!djManualInstallDismissed&&djAlreadyInstalledCount()>=3)djResetAndroidInstallPreference();
 try{if(djInstallDevice().android&&djLocalStorage.getItem('dj_install_confirmed')==='1'){djLocalStorage.removeItem('dj_install_confirmed');djSessionStorage.removeItem('dj_install_dismiss');}}catch{}
 $('installBanner')?.remove();updateInstallBanner();
});
window.addEventListener("appinstalled",()=>{deferredInstall=null;markDreamJapanInstalled();});
window.addEventListener('pageshow',djCheckInstalledApp);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)djCheckInstalledApp();});
function djOpenInstallHelp(){
 modal("Install Dream Japan",'<div class="dj-install-guide"><section><h4>Android · Chrome</h4><ol><li>Open Dream Japan in Chrome.</li><li>Tap the <b>⋮ menu</b>.</li><li>Choose <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Confirm and open the new icon.</li></ol></section><section><h4>iPhone / iPad · Safari</h4><ol><li>Open Dream Japan in Safari.</li><li>Tap <b>Share</b> (square with arrow), or Page Menu → Share.</li><li>Choose <b>Add to Home Screen</b>.</li><li>If shown, enable <b>Open as Web App</b>; tap <b>Add</b>.</li></ol></section><section><h4>iPhone · Chrome or another browser</h4><ol><li>Use its <b>Share</b> menu.</li><li>Select <b>Add to Home Screen</b>, if available, then <b>Add</b>.</li><li>If absent, open the same site in Safari and follow the steps above.</li></ol></section><section><h4>Can’t find the install option?</h4><ul><li>Open in a full browser, not an in-app browser or private tab.</li><li>On Safari, scroll the Share menu and check <b>Edit Actions</b>.</li><li>On Android, try the current Chrome app or use its shortcut option.</li><li>Already added? Open the Dream Japan icon on your Home Screen.</li></ul></section><p class="muted small">This is a web app. Internet is needed for login, live questions and saving results. Use your existing account.</p><p class="muted small">Official help: <a href="https://support.apple.com/en-au/guide/iphone/iph42ab2f3a7/ios" target="_blank" rel="noopener noreferrer">Apple</a> · <a href="https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&amp;hl=en" target="_blank" rel="noopener noreferrer">Android</a> · <a href="https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DiOS&amp;hl=en" target="_blank" rel="noopener noreferrer">iPhone Chrome</a></p></div>',[{label:"Close",cls:"btn-ghost"}]);
}
function djHideLoginInstallHelp(){const host=$('djLoginInstallHelpSlot');if(host)host.textContent='';}
function djLoginInstallHelp(visible,ios,android){
 const host=$('djLoginInstallHelpSlot');if(!host)return;
 if(!visible){host.textContent='';return;}
 if(host.innerHTML)return;
 const advice=ios?'Share → Add to Home Screen → Add.':android&&!djIsAndroidChrome()?'Open in Chrome → ⋮ menu → Install app.':'Chrome ⋮ menu → Install app or Add to Home Screen.';
 host.innerHTML='<p class="dj-install-instruction">'+advice+'</p><button type="button" class="btn btn-ghost dj-install-help" id="djLoginInstallGuide">Install Help Guide</button>';
 $('djLoginInstallGuide').onclick=djOpenInstallHelp;
}
function updateInstallBanner(){
 const old=$('installBanner'),slot=$('djLoginInstallSlot'),prelogin=!state.user&&!!slot;
 const {ios,android}=djInstallDevice();
 let dismissed=false,iosAdded=false;try{dismissed=djSessionStorage.getItem('dj_install_dismiss')==='1';iosAdded=ios&&djLocalStorage.getItem('dj_install_confirmed')==='1';}catch{}
 if(djStandalone()){old?.remove();djHideLoginInstallHelp();return;}
 // Wait for supported device detection before first paint, avoiding a flash for installed users.
 if(android&&!deferredInstall&&!djInstallChecked&&typeof navigator.getInstalledRelatedApps==="function"){void djCheckInstalledApp();old?.remove();djHideLoginInstallHelp();return;}
 if(appConfig.installPromptEnabled===false||dismissed||android&&(djManualInstallDismissed||!deferredInstall&&djAlreadyInstalledCount()>=3)||(!prelogin&&(!state.user||state.screen!=='home'))||(!deferredInstall&&(iosAdded||android&&djAndroidInstalled===true))||(!deferredInstall&&!ios&&!android)){old?.remove();djHideLoginInstallHelp();return;}
 djLoginInstallHelp(prelogin&&(ios||android),ios,android);
 if(android&&!djIsAndroidChrome()){old?.remove();return;}
 if(old&&old.parentElement===(prelogin?slot:document.body))return;old?.remove();
 const div=document.createElement('aside');div.id='installBanner';div.className='install-banner dj-install'+(prelogin?' dj-install-login':'');div.setAttribute('aria-label','Install Dream Japan');
 const primary=ios?'Add to Home Screen':'Install app';
 div.innerHTML='<div class="dj-install-icon"><img class="app-brand-image" src="./icons/icon-512.png" alt="Dream Japan"></div><div><strong>Dream Japan on your home screen</strong><p>'+(ios?'Add the app for quick access.':'Install for quick access.')+'</p><button type="button" class="btn btn-primary" id="installNow">'+primary+'</button>'+(deferredInstall&&!android?'<button type="button" class="btn btn-ghost dj-install-help" id="djInstallHelp">Help Guide</button>':'')+'<button type="button" class="btn btn-ghost" id="dismissInstall">Later</button>'+((ios||android)?'<button type="button" class="btn btn-ghost" id="alreadyInstalled">'+(android?'Already installed':'Already added')+'</button>':'')+'</div>';
 (prelogin?slot:document.body).append(div);
 if($('djInstallHelp'))$('djInstallHelp').onclick=djOpenInstallHelp;
 if($('alreadyInstalled'))$('alreadyInstalled').onclick=android?djAlreadyInstalledClick:markDreamJapanInstalled;
 $('dismissInstall').onclick=()=>{try{djSessionStorage.setItem('dj_install_dismiss','1');}catch{}div.remove();djHideLoginInstallHelp();};
 $('installNow').onclick=async()=>{const prompt=deferredInstall;if(!prompt){djOpenInstallHelp();return;}deferredInstall=null;try{await prompt.prompt();const choice=await prompt.userChoice;if(choice?.outcome==='accepted')markDreamJapanInstalled();else div.remove();}catch{div.remove();updateInstallBanner();djOpenInstallHelp();}};
}

function enhancedSettings(){return `<details class="admin-feature-panel mt-2"><summary>Payment and install settings</summary><div class="card"><label>eSewa number<input class="input" id="cfgEsewa" value="${esc(appConfig.esewaNumber)}"></label><label>WhatsApp number with country code<input class="input" id="cfgWhatsapp" value="${esc(appConfig.whatsappNumber)}"></label><label>QR path<input class="input" id="cfgQR" value="${esc(appConfig.qrPath)}"></label><label><input type="checkbox" id="cfgInstall" ${appConfig.installPromptEnabled?"checked":""}> Show install suggestion</label><button class="btn btn-primary mt-2" id="saveConfig">Save settings</button></div></details><details class="admin-feature-panel mt-2"><summary>Returning-member renewal offer</summary><div class="card"><label><input type="checkbox" id="djRenewalOn" ${appConfig.renewalEnabled!==false?"checked":""}> Enable offer</label><label>Discount (%)<input type="number" id="djRenewalPercent" min="0" max="100" step="1" class="input" value="${djRenewalPercent()}"></label><label>Eligibility<select id="djRenewalCondition" class="input"><option value="all" ${appConfig.renewalCondition!=="expired"?"selected":""}>Existing or expired premium</option><option value="expired" ${appConfig.renewalCondition==="expired"?"selected":""}>Expired only</option></select></label><label>Offer begins (Nepal date, optional)<input type="date" id="djRenewalBegin" class="input" value="${esc(appConfig.renewalBegins||"")}"></label><label>Offer ends (inclusive, optional)<input type="date" id="djRenewalEnd" class="input" value="${esc(appConfig.renewalEnds||"")}"></label><button class="btn btn-primary" id="djSaveRenewal">Save renewal offer</button> <button class="btn btn-ghost" id="djViewRenewalOffer" type="button">View Offer</button></div></details><details class="admin-feature-panel mt-2"><summary>Premium plans</summary><div class="card"><div id="adminPlans">${state.plans.map(p=>`<div class="plan-row"><b>${esc(p.name)}</b><span>NPR ${Number(p.price)} · ${Number(p.days)} days · ${p.active!==false?"Active":"Hidden"}</span><button class="btn btn-sm btn-ghost" data-edit-plan="${esc(p.id)}">Edit</button></div>`).join("")}</div><button id="addPlan" class="btn btn-primary mt-2">Add plan</button></div></details>`; }
function editPlan(id){const p=state.plans.find(p=>p.id===id)||{name:"",price:500,days:15,active:true,benefits:[]};modal(id?"Edit plan":"Add plan",`<label>Name<input id="planName" class="input" value="${esc(p.name)}"></label><label>Price NPR<input id="planPrice" class="input" type="number" min="0" value="${Number(p.price)}"></label><label>Days<input id="planDays" class="input" type="number" min="1" value="${Number(p.days)}"></label><label>Benefits, one per line<textarea id="planBenefits" class="input">${esc(p.benefits.join("\n"))}</textarea></label><label><input id="planActive" type="checkbox" ${p.active!==false?"checked":""}> Available for purchase</label>`,[{label:"Cancel",cls:"btn-ghost"},{label:"Save",onClick:async()=>{const plan={name:$("planName").value.trim(),price:Number($("planPrice").value),days:Number($("planDays").value),active:$("planActive").checked,benefits:$("planBenefits").value.split("\n").map(v=>v.trim()).filter(Boolean)};if(!plan.name||!Number.isFinite(plan.price)||plan.price<0||!Number.isInteger(plan.days)||plan.days<1||plan.days>3650)return toast("Enter valid plan details","err");try{await setDoc(doc(db,"plans",id||uuid()),plan);state.plans=await loadPlans();render();}catch(e){toast(e.message,"err");}}}]);}
window.addEventListener("unhandledrejection",e=>{console.error(e.reason);toast(e.reason?.message||"Request failed. Please retry.","err");});
window.addEventListener("offline",()=>toast("Connection lost. Current media may remain available; reconnect to save results.","warn"));

/* Requested additions: renewal, upcoming series and home learning insights. */
function djSavedRenewalOfferHTML(config){
 const configured=Object.prototype.hasOwnProperty.call(config,"renewalPercent");
 const n=Number(config.renewalPercent??40),pct=Number.isInteger(n)&&n>=0&&n<=100?n:40;
 const enabled=config.renewalEnabled!==false&&pct>0;
 return '<div class="dj-detail-identity"><span class="badge '+(enabled?"badge-success":"badge-muted")+'">'+(enabled?"Enabled":"Disabled")+'</span><h3>'+pct+'% Renewal Discount</h3><p>Eligibility: '+(config.renewalCondition==="expired"?"Expired Premium only":"Existing or expired Premium members")+'</p><p>Starts: '+esc(config.renewalBegins||"No start date")+'</p><p>Ends: '+esc(config.renewalEnds||"No end date")+'</p><small>'+ (configured?"Saved offer from database.":"No custom percentage saved; default shown.")+'</small></div>';
}
async function djViewSavedRenewalOffer(){
 if(!state.isAdmin)return;
 const actor=requireSession();
 try{
  const snap=await getDocFromServer(doc(db,"appConfig","main"));
  if(state.user?.uid!==actor||!state.isAdmin||adminTab!=="settings")return;
  modal("Saved Renewal Offer",djSavedRenewalOfferHTML(snap.data()||{}),[{label:"Close",cls:"btn-ghost"}]);
 }catch(e){toast("Unable to load saved renewal offer: "+e.message,"err");}
}
function djRenewalPercent(){const n=Number(appConfig.renewalPercent??40);return Number.isInteger(n)&&n>=0&&n<=100?n:40;}
function renewalEligible(profile = state.profile) {
  const now=Date.now(),start=appConfig.renewalBegins?Date.parse(appConfig.renewalBegins+"T00:00:00+05:45"):-Infinity,end=appConfig.renewalEnds?Date.parse(appConfig.renewalEnds+"T00:00:00+05:45")+86400000:Infinity;
  if(Number.isNaN(start)||Number.isNaN(end)||now<start||now>=end)return false;
  if(appConfig.renewalEnabled===false||djRenewalPercent()<=0||appConfig.renewalCondition==="expired"&&membershipUntil(profile?.premium?.expiry)>Date.now())return false;
  return !!state.user && !state.isAdmin && !securityIsBlocked(profile) &&
    !!profile?.premium && Number.isFinite(membershipUntil(profile.premium.expiry)) &&
    membershipUntil(profile.premium.expiry) > 0;
}
function renewalPrice(plan) {
  return Math.round(Number(plan.price) * (100-djRenewalPercent())) / 100;
}
function renewalNoticeHTML() {
  if (!renewalEligible() || membershipUntil(state.profile.premium.expiry) > Date.now()) return "";
  return `<aside id="renewalNotice" class="renewal-notice wrap" aria-label="Premium expiry notification"><div><span class="badge badge-danger">Premium expired</span><h3>Your next chapter starts with ${djRenewalPercent()}% off</h3><p>${state.screen === "home" ? `Your premium expired on ${esc(fmtDate(state.profile.premium.expiry))}. Renew with your ${djRenewalPercent()}% returning-member discount.` : `तपाईंको premium ${esc(fmtDate(state.profile.premium.expiry))} मा सकिएको छ। पुरानो सदस्य भएकाले renewal मा ${djRenewalPercent()}% छुट पाउनुहोस्।`}</p></div><button class="btn btn-prem" id="renewFromNotice">Renew · Save ${djRenewalPercent()}% →</button></aside>`;
}
function updateRenewalNotice() {
  const existing = document.getElementById("renewalNotice");
  if (!state.user || ["exam", "practice", "loading", "admin"].includes(state.screen)) { existing?.remove(); return; }
  const html = renewalNoticeHTML();
  if (!html) { existing?.remove(); return; }
  if (!existing) document.querySelector("#app .topbar")?.insertAdjacentHTML("afterend", html);
  if ($("renewFromNotice")) $("renewFromNotice").onclick = () => navigate("premium");
  const key = `dj_expiry_notice_${state.user.uid}_${membershipUntil(state.profile.premium.expiry)}`;
  let shown = state._expiryNoticeKey === key;
  try { shown ||= djSessionStorage.getItem(key) === "1"; } catch {}
  if (!shown) {
    state._expiryNoticeKey = key;
    try { djSessionStorage.setItem(key, "1"); } catch {}
    toast(`Your premium has expired. Renew with ${djRenewalPercent()}% off on WhatsApp.`, "warn");
  }
}
async function openRenewal(planId) {
  if (!renewalEligible()) return toast("A previous premium membership is required for this offer.", "warn");
  let plan = state.plans.find(p => p.id === planId && p.active !== false);
  if (!plan || !Number.isFinite(Number(plan.price)) || Number(plan.price) < 0) return toast("This plan is unavailable.", "warn");
  const uid = state.user.uid;
  modal("Renewal offer", `<p>Preparing your WhatsApp renewal message…</p>`);
  try {
    const [fresh,profile,current]=await Promise.all([getDocFromServer(doc(db,"appConfig","main")),freshProfile(),getDocFromServer(doc(db,"plans",planId))]);if(state.user?.uid!==uid)return;if(!current.exists()||current.data().active===false)return modal("Plan unavailable","This plan is no longer available.");plan={id:planId,...current.data()};djAcceptMainConfig(fresh.data()||{});await publicCache("main",appConfig);djMainCheckedAt=Date.now();
  } catch {
    if (state.user?.uid === uid && $("modal").classList.contains("show")) modal("Please reconnect", "Could not load the admin WhatsApp number. Please reconnect and try again.");
    return;
  }
  if (state.user?.uid !== uid || !$("modal").classList.contains("show")) return;
  if(!renewalEligible())return modal("Renewal unavailable","This offer requires an eligible previous premium membership.");
  const discounted=renewalPrice(plan);
  const number = String(appConfig.whatsappNumber || "").replace(/\D/g, "");
  if (!/^\d{7,15}$/.test(number)) return modal("Contact admin", "The admin needs to configure a valid WhatsApp number in Settings.");
  const message = `नमस्ते Dream Japan! म पुरानो premium सदस्य हुँ र ${djRenewalPercent()}% discount मा renew गर्न चाहन्छु।\nName: ${state.profile.name || "Student"}\nEmail: ${state.user.email || ""}\nStudent ID: ${uid}\nPrevious plan: ${state.profile.premium.plan || "Premium"}\nPremium expiry: ${fmtDate(state.profile.premium.expiry)}\nRenewal plan: ${plan.name}\nDuration: ${Number(plan.days)} days\nRegular price: NPR ${Number(plan.price)}\nRenewal discount: ${djRenewalPercent()}%\nRenewal amount: NPR ${discounted}\nकृपया मेरो पुरानो membership verify गरेर renewal payment details पठाइदिनुहोस्।`;
  modal(`Your ${djRenewalPercent()}% renewal offer`, `<div class="renewal-offer"><span class="badge badge-prem">SAVE ${djRenewalPercent()}%</span><h2>${esc(plan.name)}</h2><p><s>NPR ${Number(plan.price).toLocaleString()}</s> <strong>NPR ${discounted.toLocaleString()}</strong></p><p>${Number(plan.days)} days access</p></div><a class="btn btn-teal btn-block mt-2" target="_blank" rel="noopener noreferrer" href="https://wa.me/${number}?text=${encodeURIComponent(message)}">Continue on WhatsApp →</a><p class="muted small mt-2">Review and send in WhatsApp. Admin approval required.</p>`, [{label:"Cancel", cls:"btn-ghost"}]);
}
function openUpcomingMock() { navigate("sets", {group:DEC}); }
function learningSummary(rows = state.results || []) {
  const latest = latestBySet(rows);
  const sections = SECTIONS.map(meta => {
    let correct = 0, total = 0, samples = 0, score = 0, max = 0;
    latest.forEach(row => {
      const section = (row.sections || []).find(s => s.key === meta.key || s.name === meta.name || s.short === meta.short);
      if (!section) return;
      const items = Array.isArray(section.items) ? section.items : [];
      if (items.length) {
        correct += items.filter(it => it.yourAns != null && it.yourAns === it.correctAns).length;
        total += items.length;
      } else if (Number.isFinite(Number(section.score)) && Number(section.max) > 0) {
        score += Number(section.score); max += Number(section.max);
      }
      if (items.length || Number(section.max) > 0) samples++;
    });
    // Score-only legacy results are converted to question-equivalent counts using section marks.
    const equivalentTotal = total + max / meta.marks;
    const equivalentCorrect = correct + score / meta.marks;
    const percent = equivalentTotal > 0 ? Math.min(100, Math.max(0, Math.round(equivalentCorrect / equivalentTotal * 100))) : null;
    return {...meta, percent, samples, total};
  });
  const scored = latest.filter(r => Number.isFinite(Number(r.score)) && Number(r.maxScore) > 0);
  const max = scored.reduce((sum, r) => sum + Number(r.maxScore), 0);
  const average = max ? Math.round(scored.reduce((sum, r) => sum + Number(r.score), 0) / max * 100) : null;
  return {latest, sections, average};
}
function renderLearningSummary() {
  const {latest, sections, average} = learningSummary();
  const tips = {
    sv: "Review scripts and everyday vocabulary. Make flashcards for missed words.",
    ce: "Practise everyday dialogues and response patterns. Read examples aloud.",
    lc: "Listen for time, place and key details. Replay audio to check missed words.",
    rc: "Read short notices and messages. Look for keywords, dates and times."
  };
  const measured = sections.filter(s => s.percent !== null).sort((a,b) => a.percent - b.percent);
  const weak = measured.filter(s => s.percent < 80);
  const priorities = weak.slice(0,2);
  return `<section class="card learning-summary mt-2" aria-labelledby="learningSummaryTitle"><div class="flex-between"><div><h3 id="learningSummaryTitle">Latest results</h3></div><span class="badge badge-info">${latest.length}/${ALL_SET_IDS.length} sets</span></div><p class="muted small mt-1">Latest attempt per set · Target: 80%.</p>${!latest.length ? `<div class="learning-empty"><b>Your progress starts here</b><p class="muted">Complete a mock test to see your results, weak areas and next steps.</p><button class="btn btn-primary btn-sm mt-2" data-go="sets">Start a mock test →</button></div>` : `<div class="learning-stats"><div><strong>${average === null ? "—" : average + "%"}</strong><span>Overall score</span></div><div><strong>${latest.filter(r=>Number(r.percentage)>=80).length}/${latest.length}</strong><span>Sets at target</span></div><div><strong>${weak.length}</strong><span>Sections to improve</span></div></div><div class="learning-section-list">${sections.map(s=>`<article class="learning-section"><div class="flex-between"><b>${esc(s.short)}</b><span class="badge ${s.percent === null ? "badge-muted" : s.percent < 60 ? "badge-danger" : s.percent < 80 ? "badge-warn" : "badge-success"}">${s.percent === null ? "No data" : s.percent + "% · " + (s.percent < 60 ? "Focus first" : s.percent < 80 ? "Improve" : "On target")}</span></div><div class="learning-track" role="meter" aria-label="${esc(s.name)}" aria-valuemin="0" aria-valuemax="100" ${s.percent === null ? 'aria-valuetext="No data"' : `aria-valuenow="${s.percent}"`}><span style="width:${s.percent ?? 0}%;background:${s.percent < 60 ? "var(--red)" : s.percent < 80 ? "var(--amber)" : "var(--green)"}"></span></div></article>`).join("")}</div><div class="learning-advice"><h4>${priorities.length ? "Focus on these next" : measured.length ? "Good progress. Keep going." : "Section details not available"}</h4>${priorities.map(s=>`<p><b>${esc(s.short)}:</b> ${tips[s.key]}</p>`).join("")}${!priorities.length ? `<p>${measured.length ? "Your measured sections are on target. Try remaining sets and review missed questions." : "Complete another mock test to unlock section tips."}</p>` : ""}<button class="btn btn-ghost btn-sm mt-1" data-go="practice">Practise a section →</button></div>`}<details class="learning-sets" ><summary>Latest results by set</summary>${ALL_SET_IDS.map(idx=>{const set=setMeta(idx);const r=latest.find(row=>Number(row.setIdx)===idx);return `<div class="learning-set-row"><span><b>${GROUPS[set.group].label} · Set ${set.number}</b> · ${esc(set.name)}</span>${r ? `<button class="btn btn-ghost btn-sm" data-summary-set="${idx}">${Number(r.percentage)||0}% · View result →</button>` : `<span class="badge badge-muted">Not attempted</span>`}</div>`;}).join("")}</details></section>`;
}
async function openLearningProgress() {
  const uid = requireSession();
  const cached=loadResultsCache(uid,true);
  const local = cached!==null ? Promise.resolve(cached) : memoRead("progress-results", () => loadResults(uid), djCacheMs("progressMinutes"));
  const rows = await local;
  if (state.user?.uid !== uid || state.screen !== "home") return;
  state.results = latestBySet([...rows,...state.results]);
  modal("Your learning progress", `<div class="progress-dialog">${renderLearningSummary()}</div>`, [{label:"Back", cls:"btn-ghost"}, {label:"Done", cls:"btn-primary"}]);
  bindAddedFeatures();
  $("modal").querySelectorAll("[data-go]").forEach(button => button.onclick = () => {closeModal();navigate(button.dataset.go);});
}
function bindAddedFeatures() {
  if ($("homeProgressButton")) $("homeProgressButton").onclick=openLearningProgress;
  document.querySelectorAll("[data-renew-plan]").forEach(b=>b.onclick=()=>openRenewal(b.dataset.renewPlan));
  if ($("upcomingMockButton")) $("upcomingMockButton").onclick=openUpcomingMock;
  document.querySelectorAll("[data-summary-set]").forEach(b=>b.onclick=()=>{
    const result=(state.results||[]).find(r=>Number(r.setIdx)===Number(b.dataset.summarySet));
    if (result) {closeModal();saveResult(result);navigate("result");}
  });
}

/* ============ CONTENT PROTECTION & SECURITY REVIEW ============ */
const SECURITY_LABELS = {
  login:"Session opened", logout:"Logout", copy:"Copy shortcut or clipboard attempt",
  paste:"Paste attempt", menu:"Right-click attempt", imageSave:"Image save signal",
  audioSave:"Audio save signal", shortcut:"Source or save shortcut",
  image:"Image viewed", audio:"Audio played", rapid:"Rapid question requests"
};
const SECURITY_SCORES = {copy:2,paste:1,menu:1,imageSave:2,audioSave:2,shortcut:2,rapid:8};
const SECURITY_INTERVAL = 2200;
const SECURITY_REPORT_DELAY = 250;
const SECURITY_HOUR_MS = 3600000;
const SECURITY_NEPAL_OFFSET_MS = 345*60000;
const securityHourKey = now => Math.floor((now+SECURITY_NEPAL_OFFSET_MS)/SECURITY_HOUR_MS);
const SECURITY_SCREENS = new Set(["exam","practice","review","bookmarks","result"]);
let securitySession, securityUnsubscribe, securityExpiry, securityAdminPanel;
const securityActivityRef = uid => doc(db,"securityActivity",uid);
const securityPolicyRef = () => doc(db,"appConfig","experience");
const securityMs = value => value?.toMillis?.() ?? membershipUntil(value);
const securityWhen = value => securityMs(value) ? new Date(securityMs(value)).toLocaleString("en-GB",{timeZone:"Asia/Kathmandu"}) : "—";
function securityEffectiveUntil(profile,activity) {
  const reset = securityMs(profile?.securityResetAt) || 0;
  const shortAt = securityMs(activity?.autoShortAt) || 0;
  const longAt = securityMs(activity?.autoLongAt) || 0;
  return Math.max(securityMs(profile?.securityBlockUntil)||0,
    shortAt > reset ? shortAt+SECURITY_HOUR_MS : 0,
    longAt > reset ? longAt+24*SECURITY_HOUR_MS : 0, sparkUntil(profile,state.isAdmin?null:securitySession?.spark));
}
const securityCurrentUntil = profile => securityEffectiveUntil(profile,state.isAdmin ? null : securitySession?.activity);
const securityIsBlocked = profile => !!profile && (profile.status === "blocked" || (!state.isAdmin && sparkPermanent(profile)) || securityCurrentUntil(profile) > Date.now());
const securityStudent = () => Boolean(securitySession && state.user?.uid === securitySession.uid && !state.isAdmin);

function securityCode(uid) {
  let hash = 0xcbf29ce484222325n;
  for (const char of uid) hash = BigInt.asUintN(64,(hash ^ BigInt(char.codePointAt(0))) * 0x100000001b3n);
  return "DJ-" + (hash % 1000000000000n).toString().padStart(12,"0");
}

function djProfileLive(uid){return !!(state.authoritativeProfile&&securitySession?.uid===uid&&securitySession.profileWatch?.active());}
function securityStart(user,bootProfile=null) {
  if (state.isAdmin) return;
  let device = "";
  try { device = deviceId(); } catch {}
  const session = securitySession = {
    uid:user.uid, device, browser:navigator.userAgent.slice(0,300),profileWatch:bootProfile,
    pending:[], lastSignal:new Map(), bankReads:[],
    until:0, nextFlush:0, blocked:securityIsBlocked(state.profile)
  };
  // A restored tab session is distinct from a new authentication.
  const loginKey = `dj_security_login_${user.uid}`;
  const authTime = user.metadata.lastSignInTime || "session";
  try {
    if (djSessionStorage.getItem(loginKey) !== authTime) securityRecord("login");
  } catch { securityRecord("login"); }
  session.loginKey = loginKey;
  session.authTime = authTime;
  const receiveProfile = snap => {
    if (securitySession !== session || !snap.exists() || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
    const profile = {uid:user.uid,...snap.data()};
    state.profile=profile;state.authoritativeProfile=true;saveProfileCache(user.uid,profile);
    securityRefreshAccess(profile);
    const warningAt = securityMs(profile.securityWarningAt);
    if (profile.securityWarning && warningAt && session.warningAt !== warningAt) {
      const key = `dj_security_warning_${user.uid}`;
      try { session.warningAt = Number(djLocalStorage.getItem(key)) || 0; } catch {}
      if (session.warningAt !== warningAt) {
        session.warningAt = warningAt;
        try { djLocalStorage.setItem(key,String(warningAt)); } catch {}
        if (!session.blocked) toast(profile.securityWarning,"warn");
      }
    }
  };
  if(bootProfile?.active()){securityUnsubscribe=bootProfile.stop;bootProfile.subscribe(receiveProfile);}
  else securityUnsubscribe=onSnapshot(doc(db,"users",user.uid),{includeMetadataChanges:true},receiveProfile,error=>console.warn("Security profile update",error.code));
  session.stopActivity = onSnapshot(securityActivityRef(user.uid),{includeMetadataChanges:true},snap=>{
    if (securitySession !== session || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
    session.activity = snap.data();
    session.spark=session.activity?.spark;sparkSyncAlerts(user,session);
    securityRefreshAccess(state.profile);
    const at = securityMs(session.activity?.autoWarningAt);
    if (!at || Date.now()-at > 120000 || session.autoWarningAt === at) return;
    const key = `dj_auto_warning_${user.uid}`;
    session.autoWarningAt = at;
    try {
      if (Number(djLocalStorage.getItem(key)) === at) return;
      djLocalStorage.setItem(key,String(at));
    } catch {}
    toast("कृपया प्रश्न वा उत्तरको स्क्रिनसट लिने, कपी गर्ने वा सेभ गर्ने प्रयास नगर्नुहोस्।","err");
    clearTimeout(_toastTimer);
    _toastTimer = setTimeout(()=>$("toast")?.classList.remove("show"),5000);
  },error=>console.warn("Hourly security update",error.code));
  sparkWatch(user,session);
  securityRefreshAccess(state.profile);
}

function securityStop() {
  securityUnsubscribe?.();
  securityUnsubscribe = null;
  clearTimeout(securityExpiry);
  clearTimeout(securitySession?.timer);
  securitySession?.stopActivity?.();
  securitySession?.stopSpark?.();
  for (const entry of securitySession?.fingerWindows?.values() || []) clearTimeout(entry.timer);
  securitySession = null;
  securityCloseAdmin();
}

function securityRefreshAccess(profile) {
  const session = securitySession;
  if (!session) return;
  clearTimeout(securityExpiry);
  const until = securityCurrentUntil(profile);
  if (profile?.status !== "blocked" && until > Date.now()) {
    securityExpiry = setTimeout(() => securityRefreshAccess(state.profile),
      Math.min(2147483647,until - Date.now() + 50));
  }
  const blocked = securityIsBlocked(profile);
  if (session.blocked === blocked) return;
  session.blocked = blocked;
  closeModal();
  document.querySelector("dialog.image-viewer[open]")?.close();
  if (blocked) {
    if (state.exam) releaseExamLock(state.exam.setIdx);
    clearInterval(state._tick);
    clearInterval(state._lockTick);
    stopAudio();
    clearExamState();
    clearResult();
    questionCache.clear();
    clearFastReads();
    loadedViews.clear();
    Object.assign(state,{exam:null,practice:null,sets:[],reviewAllowed:null});
    replaceNavigate("home");
  } else {
    startPresence();
    render();
  }
}

function djTemporaryRestrictionHTML(until,reason,rules){
 const seconds=Math.max(0,Math.ceil((until-Date.now())/1000));
 const remaining=Math.floor(seconds/3600)+"h "+Math.floor(seconds%3600/60)+"m "+seconds%60+"s";
 return `<main class="wrap dj-agreement-page"><section class="card dj-agreement dj-agreement-modern dj-restriction-card" aria-labelledby="djRestrictionTitle"><div class="dj-agreement-body"><div class="dj-agreement-logo-center"><img src="./icons/icon-192.png" width="60" height="60" alt="Dream Japan"></div><h2 id="djRestrictionTitle">Account Temporarily Restricted</h2><div class="dj-restriction-reason"><b>Reason:</b> ${esc(reason)}</div><div class="dj-restriction-timer"><span>Remaining time</span><strong id="blockRemaining" class="dj-countdown">${remaining}</strong><small>Access resumes: ${esc(securityWhen(until))} (Asia/Kathmandu)</small></div><h3 class="dj-agreement-rules-heading">Rules:</h3><div class="dj-rules dj-agreement-rules"><ul class="dj-agreement-point-list">${djAgreementRuleList(rules,true)}</ul></div></div></section></main>`;
}
function djPermanentBlockHTML(reason,rules){
 return `<main class="wrap dj-agreement-page"><section class="card dj-agreement dj-agreement-modern dj-restriction-card" aria-labelledby="djRestrictionTitle"><div class="dj-agreement-body"><div class="dj-agreement-logo-center"><img src="./icons/icon-192.png" width="60" height="60" alt="Dream Japan"></div><h2 id="djRestrictionTitle">Account Blocked</h2><div class="dj-restriction-reason"><b>Reason:</b> ${esc(reason)}</div><p class="dj-restriction-block-note">Contact the administrator to restore access.</p><h3 class="dj-agreement-rules-heading">Rules:</h3><div class="dj-rules dj-agreement-rules"><ul class="dj-agreement-point-list">${djAgreementRuleList(rules,true)}</ul></div></div></section></main>`;
}
function securityBlockedHTML(){const until=securityCurrentUntil(state.profile),permanent=state.profile?.status==='blocked'||sparkPermanent(state.profile);const reason=sparkReason(state.profile)||(permanent?experienceConfig.permanentReason:experienceConfig.temporaryReason);return permanent?djPermanentBlockHTML(reason,experienceConfig.rules):djTemporaryRestrictionHTML(until,reason,experienceConfig.rules);}


function securityRecord(kind, detail = "", capture) {
  if(deploymentReadOnly())return;
  if (!securityStudent() || !["copy","paste","menu","imageSave","audioSave","shortcut","rapid","login","logout"].includes(kind)) return;
  const session = securitySession;
  if (kind === "logout" && session.pending.some(event => event.kind === "logout")) return;
  const now = Date.now();
  const ex = state.practice || state.exam;
  const q = ex?.sections[ex.si]?.questions[ex.qi];
  const place = [state.screen, q ? `set_${q.set} / ${q.section} / Q${(q.originalIndex ?? ex.qi)+1}` : "", detail]
    .filter(Boolean).join(" · ").slice(0,180);
  const key = capture ? `${capture.method}:${capture.set}` : kind;
  const last = session.lastSignal.get(key);
  if (kind !== "logout" && last && now-last < 2000) return;
  session.lastSignal.set(key,now);
  if (session.pending.length >= 80) {
    const replace = session.pending.findIndex(event => event.kind !== "login" && event.kind !== "logout" && event.kind !== "rapid");
    if (replace === -1) return;
    session.pending.splice(replace,1);
  }
  session.pending.push(capture ? {kind,place,at:now,capture} : {kind,place,at:now});
  if (kind === "rapid") {
    clearTimeout(session.timer);
    session.timer = null;
  }
  securitySchedule(session,kind === "rapid" ? 0 : kind === "login" ? 1200 : SECURITY_REPORT_DELAY);
}

// Security log retry is independent of account authorization. A rejected write is
// never acknowledged as saved. Slow persistent failures to protect Spark quota.
function djSecurityRetryPolicy(error,previous=0){
 const code=String(error?.code||"unknown").replace(/^firestore\//,"");
 if(code==="resource-exhausted")return {code,delay:30*60000,message:"Security sync pending: database usage limit reached. Please contact admin if it persists."};
 if(["permission-denied","unauthenticated","failed-precondition","invalid-argument"].includes(code))return {code,delay:15*60000,message:"Security sync pending: database authorization or configuration error. Please contact admin."};
 const delay=Math.min(5*60000,Math.max(15000,(Number(previous)||7500)*2));
 return {code,delay,message:"Security sync pending. Check your connection; it will retry automatically."};
}
function securitySchedule(session, delay) {
  if (!session.pending.length || session.timer || session.inFlight || securitySession !== session) return;
  session.timer = setTimeout(() => {
    session.timer = null;
    void securityFlush(session);
  },Math.max(delay,session.nextFlush-Date.now()));
}



function securityFlush(session,force = false) {
  if (session.inFlight) return session.inFlight;
  if (securitySession !== session || !session.pending.length || !navigator.onLine || (!force && Date.now() < session.nextFlush)) {
    securitySchedule(session,15000);
    return Promise.resolve();
  }
  clearTimeout(session.timer);
  session.timer = null;
  const counts = Object.fromEntries(Object.keys(SECURITY_LABELS).map(key => [key,0]));
  let included = 0;
  let signals = 0;
  const retryBatch=session.pending[0]?.reportBatch;
  for (const event of session.pending) {
    if(retryBatch && event.reportBatch!==retryBatch)break;
    const count = event.threeFinger?.count || 1;
    if (signals+count > 80) break;
    counts[event.kind] += count;
    signals += count;
    included++;
  }
  const events = session.pending.splice(0,included);
  const suspicious = Object.keys(SECURITY_SCORES).reduce((n,key) => n+counts[key],0);
  const points = Object.entries(SECURITY_SCORES).reduce((n,[key,weight]) => n+counts[key]*weight,0);
  const severe = counts.copy+counts.shortcut+counts.rapid;
  const summary = securityActivityRef(session.uid);
  const report = events[0]?.reportBatch ? doc(summary,"events",events[0].reportBatch) : doc(collection(summary,"events"));
  for(const event of events)event.reportBatch=report.id;
  const updatedAt = serverTimestamp();
  const captureGroups = securityCaptureGroups(events);
  const captureSummary = {
    setSignals:captureGroups.reduce((n,group)=>n+group.signals,0),
    uniqueQuestions:captureGroups.reduce((n,group)=>n+group.questions.size,0)
  };
  const captureSignals = Math.min(counts.imageSave,events.filter(securityCaptureData).length);
  const activity = {createdAt:updatedAt,eventDetails:JSON.stringify({events,captureSummary}),counts,suspicious,severe,points,
    captureSignals,device:session.device,browser:session.browser};
  const stats = {lastEvent:report.id,updatedAt,
    totalSuspicious:increment(suspicious),copyCount:increment(counts.copy)};
  if (counts.logout) stats.logoutAt = updatedAt;
  if (suspicious) Object.assign(stats,{riskAt:updatedAt,riskId:report.id,riskPoints:points,riskSevere:severe});
  session.nextFlush = Date.now()+SECURITY_INTERVAL;
  const commit = () => runTransaction(db,async transaction=>{
    const [user,policy,old,already]=await Promise.all([transaction.get(doc(db,'users',session.uid)),transaction.get(securityPolicyRef()),transaction.get(summary),transaction.get(report)]);
    if(already.exists())return;
    const next=sparkUpdate(old.data()?.spark||{},{...activity,id:report.id},{...EXPERIENCE_DEFAULTS,...policy.data()},session.uid,Date.now(),updatedAt,securityMs(user.data()?.securityResetAt)||0);
    transaction.set(report,{...activity,autoTier:0,dailyV2:true});
    transaction.set(summary,{...stats,spark:next},{merge:true});
    if(Array.isArray(policy.data()?.customRules)&&policy.data().customRules.length>2)transaction.set(doc(summary,"policyProof","current"),{lastEvent:report.id,updatedAt,custom:{r2:next.custom.r2,r3:next.custom.r3,r4:next.custom.r4}});
  });
  session.inFlight = commit().then(() => {
    session.nextFlush = Date.now()+SECURITY_INTERVAL;
    session.retryDelay=0;session.syncError="";if (counts.login) {
      try { djSessionStorage.setItem(session.loginKey,session.authTime); } catch {}
    }
  }).catch(error => {
    if(securitySession!==session||session.closing||auth.currentUser?.uid!==session.uid)return;session.pending = [...events,...session.pending].slice(0,80);
    const retry=djSecurityRetryPolicy(error,session.retryDelay);console.warn("Security activity report",retry.code);session.retryDelay=retry.delay;const changed=session.syncError!==retry.code;session.syncError=retry.code;if(changed||!session.errorShownAt||Date.now()-session.errorShownAt>=retry.delay){session.errorShownAt=Date.now();toast(retry.message,"warn");}
    session.nextFlush = Date.now()+session.retryDelay;
  }).finally(() => {
    session.inFlight = null;
    securitySchedule(session,0);
  });
  return session.inFlight;
}

async function securityLogOut() {
  const session = securitySession;
  if (!session) return;
  session.closing=true;securityDrainFingerWindows(session);
  securityRecord("logout");
  // Preserve ordinary sign-out even when offline, or when another tab owns the write window.
  const flush = async () => {
    await session.inFlight;
    await securityFlush(session,true);
  };
  if (navigator.onLine) await Promise.race([flush(),new Promise(resolve => setTimeout(resolve,650))]);
  try { djSessionStorage.removeItem(session.loginKey); } catch {}
}

function securityBankRequest() {
  if (state.isAdmin) return;
  if (securityIsBlocked(state.profile)) throw new Error("This account is restricted.");
  if (!securityStudent()) return;
  const session = securitySession;
  const now = Date.now();
  if (session.until > now) throw new Error("Too many question requests. Retry in a minute.");
  session.bankReads = session.bankReads.filter(time => now-time < 20000);
  if (session.bankReads.length >= 16) {
    session.until = now+60000;
    securityRecord("rapid","60-second browser cooldown");
    throw new Error("Too many question requests. Retry in a minute.");
  }
  session.bankReads.push(now);
}

function securityRateLimited() {
  return securityStudent() && securitySession.until > Date.now();
}

function securityProtect(scope) {
  if (!securityStudent() || securityIsBlocked(state.profile) || !SECURITY_SCREENS.has(state.screen)) return;
  const surfaces = scope.matches?.(".image-viewer") ? [scope] : scope.querySelectorAll(".q-card,.result-card");
  for (const surface of surfaces) {
    const ex = state.screen === "exam" ? state.exam : state.screen === "practice" ? state.practice : null;
    const section = ex?.sections[ex.si];
    const current = section?.questions[ex.qi];
    if (current && !surface.dataset.djQuestion) {
      surface.dataset.djSet = current.extraBankIdx || current.set || ex.set?.idx || "";
      surface.dataset.djQuestion = `${current.section || section.key}:${(current.originalIndex ?? ex.qi)+1}`;
    }
    if (!surface.hasAttribute("data-dj-protected")) {
      surface.setAttribute("data-dj-protected","");
      const watermark = document.createElement("div");
      watermark.className = "dj-watermark";
      watermark.setAttribute("aria-hidden","true");
      const code = securityCode(state.user.uid);
      for (let i=0;i<6;i++) {
        const mark = document.createElement("span");
        mark.textContent = code;
        watermark.append(mark);
      }
      surface.append(watermark);
    }
    surface.querySelectorAll("img").forEach(image => {
      image.draggable = false;
    });
    surface.querySelectorAll("audio").forEach(audio => {
      audio.setAttribute("controlslist","nodownload");
    });
  }
}

function securityBoundary(target) {
  return target instanceof Element && target.closest("[data-dj-protected]");
}
function securityEditable(target) {
  return target instanceof Element && target.closest("input,textarea,select,[contenteditable]:not([contenteditable=false])");
}

document.addEventListener("contextmenu",event => {
  if (!securityStudent() || !securityBoundary(event.target) || securityEditable(event.target)) return;
  event.preventDefault();securityRecord("menu","Context menu on protected content");
},true);

document.addEventListener("dragstart",event => {
  if (!securityStudent() || !securityBoundary(event.target) || !event.target.closest("img")) return;
  event.preventDefault();
},true);

document.addEventListener("click",event => {
  if (!securityStudent() || !securityBoundary(event.target)) return;
  const link = event.target.closest("a[download]");
  if (!link) return;
  event.preventDefault();
  const media = link.querySelector("img,audio");
  const kind = media?.matches("img") || /\.(?:avif|gif|jpe?g|png|webp)(?:[?#]|$)/i.test(link.href)
    ? "imageSave" : media?.matches("audio") || /\.(?:aac|m4a|mp3|ogg|wav)(?:[?#]|$)/i.test(link.href)
      ? "audioSave" : "shortcut";
  securityRecord(kind,"Download link");
},true);

for (const kind of ["copy","cut","paste","selectstart"]) {
  document.addEventListener(kind,event => {
    if (!securityStudent() || securityEditable(event.target)) return;
    const anchor = window.getSelection()?.anchorNode;
    const boundary = securityBoundary(event.target) || securityBoundary(anchor?.parentElement);
    if (!boundary) return;
    event.preventDefault();
    if (kind === "copy" || kind === "cut") securityRecord("copy");else if(kind==="paste")securityRecord("paste");
  },true);
}

window.addEventListener("keydown",event => {
  if (!securityStudent() || !SECURITY_SCREENS.has(state.screen) || securityEditable(event.target)) return;
  const protectedSurface = document.querySelector("[data-dj-protected]");
  if (!protectedSurface || (!event.ctrlKey && !event.metaKey) || event.altKey) return;
  const key = event.key.toLowerCase();
  if (!["c","x","v","u","s"].includes(key)) return;
  if (document.querySelector("#modal.show") && !securityBoundary(event.target)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (event.repeat) return;
  if (key === "s" && event.target instanceof Element && event.target.closest("img,.image-viewer")) {
    securityRecord("imageSave","Save shortcut");
  } else if(key==="v"){securityRecord("paste","Paste shortcut on protected content");} else if (key !== "v") {
    securityRecord(key === "c" || key === "x" ? "copy" : "shortcut",
      key === "s" ? "Save shortcut" : key === "u" ? "View source shortcut" : "");
  }
},true);

window.addEventListener("online",() => { if (securitySession) securitySchedule(securitySession,0);
 djResumeRankSync();void djResumePendingResults();

});
window.addEventListener("pagehide",() => {
  const session = securitySession;
  if (!session) return;
  securityDrainFingerWindows(session);
  void securityFlush(session);
});

/* Browser-observed capture signals. The browser does not confirm an OS screenshot. */
const SECURITY_CAPTURE_METHODS = {
  "print-screen":"Print Screen key received",
  "three-finger":"Three-finger downward swipe"
};
let securityTouchGesture;

function securityCaptureData(event) {
  const capture = event?.capture;
  if (event?.kind !== "imageSave" || typeof capture?.method !== "string" ||
    !Object.hasOwn(SECURITY_CAPTURE_METHODS,capture.method) || !SECURITY_SCREENS.has(capture.screen)) return null;
  return capture;
}

function securityReportEvents(details) {
  try {
    const decoded = JSON.parse(details);
    const events = Array.isArray(decoded) ? decoded : decoded?.events;
    return Array.isArray(events) ? events.slice(0,80) : [];
  } catch { return []; }
}

function securityCaptureGroups(events) {
  const groups = new Map();
  for (const event of events) {
    const capture = securityCaptureData(event);
    if (!capture) continue;
    const set = Number.isInteger(capture.set) && capture.set>0 && capture.set<=999999 ? capture.set : 0;
    let group = groups.get(set);
    if (!group) {
      group = {set,signals:0,total:null,questions:new Map(),methods:new Map(),screens:new Map()};
      groups.set(set,group);
    }
    group.signals++;
    if (Number.isInteger(capture.total) && capture.total > 0 && capture.total <= 300) {
      group.total = Math.max(group.total || 0,capture.total);
    }
    group.methods.set(capture.method,(group.methods.get(capture.method) || 0)+1);
    group.screens.set(capture.screen,(group.screens.get(capture.screen) || 0)+1);
    if (!Array.isArray(capture.questions)) continue;
    const refs = new Set(capture.questions.slice(0,8));
    for (const ref of refs) {
      if (typeof ref === "string" && /^[a-z]{2}:\d{1,3}$/.test(ref)) {
        group.questions.set(ref,(group.questions.get(ref) || 0)+1);
      }
    }
  }
  return [...groups.values()].sort((a,b)=>a.set-b.set);
}

function securityCaptureInView(element) {
  const box = element.getBoundingClientRect();
  const viewport = window.visualViewport;
  const top = viewport?.offsetTop || 0;
  const left = viewport?.offsetLeft || 0;
  const bottom = top+(viewport?.height || window.innerHeight);
  const right = left+(viewport?.width || window.innerWidth);
  return Math.min(bottom,box.bottom)-Math.max(top,box.top) >= 24 &&
    Math.min(right,box.right)-Math.max(left,box.left) >= 24 &&
    getComputedStyle(element).visibility === "visible";
}

function securityCaptureContext(method) {
  const screen = state.screen;
  if (!securityStudent() || !SECURITY_SCREENS.has(screen) || securityIsBlocked(state.profile) ||
    document.visibilityState !== "visible" || document.querySelector("#modal.show")) return null;
  const zoom = document.querySelector("dialog.image-viewer[open][data-dj-protected]");
  const cards = zoom ? [zoom] : [...document.querySelectorAll("#app [data-dj-protected]")].filter(securityCaptureInView);
  const result = screen === "review" || screen === "result" ? loadResult() : null;
  const ex = screen === "exam" ? state.exam : screen === "practice" ? state.practice : null;
  const total = result ? Number(result.correct)+Number(result.wrong)+Number(result.unanswered)
    : screen === "exam" ? ex?.sections.reduce((n,section)=>n+section.questions.length,0) : null;
  const fallbackSet = result?.setIdx || ex?.set?.idx || 0;
  const groups = new Map();
  for (const card of cards) {
    const set = Number(card.dataset.djSet) || fallbackSet;
    if (!Number.isInteger(set)||set<1) continue;
    if (!groups.has(set)) groups.set(set,new Set());
    const question = card.dataset.djQuestion;
    if (question && groups.get(set).size < 8) groups.get(set).add(question);
  }
  if (!groups.size && screen === "result" && fallbackSet>0) groups.set(fallbackSet,new Set());
  if (!groups.size) return null;
  // A capture may intersect multiple sets on the bookmarks screen, and only the visible cards are counted.
  return [...groups].slice(0,3).map(([set,questions]) => {
    const knownTotal = total || Number(setMeta(set).questionCount);
    return {method,screen,set,total:Number.isInteger(knownTotal) && knownTotal > 0 ? Math.min(knownTotal,300) : null,
      questions:[...questions]};
  });
}

function securityObserveCapture(method) {
  const contexts = securityCaptureContext(method);
  if (!contexts) return;
  const capture = contexts[0];
  if(experienceConfig.captureAutoWarn!==false)toast(CAPTURE_RULES_MESSAGE,"warn");securityRecord("imageSave","Browser-observed capture signal",capture);
}

function securityPrintScreen(event) {
  if (event.isTrusted && !event.repeat && (event.key === "PrintScreen" || event.code === "PrintScreen")) {
    securityObserveCapture("print-screen");
  }
}
window.addEventListener("keydown",securityPrintScreen,true);
window.addEventListener("keyup",securityPrintScreen,true);

function securityTouchStart(event){if(!event.isTrusted||!securityStudent()||!SECURITY_SCREENS.has(state.screen)||securityEditable(event.target))return;const now=performance.now();if(event.touches.length===1||!securityTouchGesture&&event.touches.length===3)securityTouchGesture={session:securitySession,began:now,screen:state.screen};const g=securityTouchGesture;if(!g||g.session!==securitySession||g.screen!==state.screen)return;if(event.touches.length>3||now-g.began>240){securityTouchGesture=null;return;}if(event.touches.length===3){g.points=Array.from(event.touches,t=>({id:t.identifier,x:t.clientX,y:t.clientY}));g.occurredOnContent=Boolean(securityBoundary(event.target));if(g.occurredOnContent&&!g.counted&&validCaptureContact(g.points)){g.counted=true;securityObserveCapture('three-finger');}}}


function securityTouchMove(event){const g=securityTouchGesture;if(!event.isTrusted||!g?.points||!g.occurredOnContent||g.session!==securitySession||g.screen!==state.screen)return;const result=classifyCaptureSwipe(g.points,Array.from(event.touches),performance.now()-g.began);if(result==='reject')securityTouchGesture=null;else if(result==='signal'){securityTouchGesture=null;if(!g.counted)securityObserveCapture('three-finger');}}


const securityTouchOptions = {capture:true,passive:true};
document.addEventListener("touchstart",securityTouchStart,securityTouchOptions);
document.addEventListener("touchmove",securityTouchMove,securityTouchOptions);
for (const name of ["touchend","touchcancel"]) {
  document.addEventListener(name,()=>{securityTouchGesture = null;},securityTouchOptions);
}

const SECURITY_FINGER_WINDOW = 10000;

function securityQueueFingerWindow(session,key,entry) {
  clearTimeout(entry.timer);
  session.fingerWindows.delete(key);
  if (securitySession !== session || !entry.count || session.pending.length >= 80) return;
  const {screen,set,bucketAt,count,totalMs,maxMs,interrupted} = entry;
  session.pending.push({
    kind:"menu",at:bucketAt,place:screen,
    threeFinger:{screen,set,bucketAt,count,totalMs,maxMs,interrupted}
  });
  securitySchedule(session,0);
}

function securityFinishFingerTouch(session,interrupted = false) {
  const active = session?.fingerTouch;
  if (!active) return;
  session.fingerTouch = null;
  const {entry,key,started} = active;
  const duration = Math.max(0,Math.round(performance.now()-started));
  if (entry.count < 80) {
    entry.count++;
    entry.totalMs += duration;
    entry.maxMs = Math.max(entry.maxMs,duration);
    if (interrupted) entry.interrupted++;
  }
  if (!entry.timer) {
    entry.timer = setTimeout(()=>{
      entry.timer = null;
      if (session.fingerTouch?.entry !== entry) securityQueueFingerWindow(session,key,entry);
    },Math.max(0,entry.bucketAt+SECURITY_FINGER_WINDOW-Date.now()));
  }
}

function securityDrainFingerWindows(session) {
  securityFinishFingerTouch(session,true);
  for (const [key,entry] of session.fingerWindows || []) {
    securityQueueFingerWindow(session,key,entry);
  }
}

function securityObserveFingerCount(event) {
  if (!event.isTrusted || !securityStudent()) return;
  const session = securitySession;
  const count = event.touches.length;
  if (count !== 3 || event.type === "touchcancel") {
    securityFinishFingerTouch(session,event.type === "touchcancel");
    return;
  }
  if (session.fingerTouch || !securityBoundary(event.target)) return;
  const contexts = securityCaptureContext("three-finger");
  if (!contexts) return;
  const touchedSet = Number(securityBoundary(event.target).dataset?.djSet);
  const {screen,set} = contexts.find(context=>context.set === touchedSet) || contexts[0];
  const at = Date.now();
  const bucketAt = Math.floor(at/SECURITY_FINGER_WINDOW)*SECURITY_FINGER_WINDOW;
  const key = `${bucketAt}:${screen}:${set}`;
  session.fingerWindows ??= new Map();
  let entry = session.fingerWindows.get(key);
  if (!entry) {
    entry = {screen,set,bucketAt,count:0,totalMs:0,maxMs:0,interrupted:0};
    session.fingerWindows.set(key,entry);
  }
  session.fingerTouch = {entry,key,started:performance.now()};
}

// Contact signals are reported once by securityTouchStart; historical telemetry readers remain.
document.addEventListener("visibilitychange",()=>{
  if (document.visibilityState === "hidden") securityFinishFingerTouch(securitySession,true);
});

function securityFingerRiskWindows(events) {
  const windows = new Map();
  for (const event of events) {
    const touch = event?.threeFinger;
    if (event?.kind !== "menu" || !Number.isSafeInteger(touch?.bucketAt) ||
      !Number.isInteger(touch.count) || touch.count < 1 || touch.count > 80) continue;
    windows.set(touch.bucketAt,(windows.get(touch.bucketAt) || 0)+touch.count);
  }
  return windows;
}

const SECURITY_POLICY = {autoWarn:false,autoBlock:false};
const securityActions = uid => collection(db,"users",uid,"securityActions");
const securityViewButton = uid => `<button data-security-uid="${esc(uid)}">Security profile</button>`;
const securityRisk = row => Number(row.riskPoints)||0;

function securityAdminHTML() {
  return `<section class="card dj-security">
    <div class="flex-between"><h3>Content security</h3><button type="button" id="securityRefresh" class="btn btn-ghost btn-sm">Refresh</button></div>
    <div class="dj-security-stats" id="securityStats" aria-live="polite">Use Refresh to load activity totals.</div>
    <form hidden id="securityPolicyForm" class="dj-security-actions">
      <label><input type="checkbox" name="autoWarn"> Auto warning</label>
      <label><input type="checkbox" name="autoBlock"> Auto temporary block</label>
      <button type="submit" class="btn btn-primary btn-sm" disabled>Save automation</button>
    </form>
    <p class="muted small">Daily capture policy and custom automation: configure in App &amp; rewards. Three-finger contact / PrintScreen signals are browser observations, not proof of a screenshot. Publish the included Spark Firestore rules for automation.</p>
    <p id="securityStatus" class="muted small" role="status"></p>
  </section>
  <section class="card dj-security mt-2" id="automaticBlockCard"><button type="button" class="btn btn-primary" id="securityAutoBlocks">Load recent automatic blocks</button><div id="securityAutoBlockedList" aria-live="polite"></div></section><section class="card dj-security mt-2"><button type="button" class="btn btn-ghost" id="loadSecurityAlerts">Load recent security alerts</button><div id="securityAlerts"></div></section>
  <section class="card dj-security mt-2"><div class="flex-between"><h3>Recently active students</h3><button type="button" id="securityRefreshOnline" class="btn btn-ghost btn-sm">Refresh Online</button></div><p class="muted small">Saved snapshot only. <span id="securityOnlineChecked" role="status"></span></p><div id="securityLive">No saved online list. Press Refresh Online.</div></section>
  <section class="card dj-security mt-2"><h3>Blocked students</h3><div id="securityBlockedList">Loading restrictions…</div>
  <button class="btn btn-ghost btn-sm mt-1" id="securityMoreBlocked">Next restrictions</button>
</section>`;
}

function securityCloseAdmin() {
  if (!securityAdminPanel) return;
  securityAdminPanel.unsubscribe.forEach(stop => stop());
  securityAdminPanel = null;
}

function securityBindProfiles(root) {
  root?.querySelectorAll("[data-security-uid]").forEach(button => {
    button.onclick = () => void securityOpenStudent(button.dataset.securityUid);
  });
}

function securityAlertRow(row) {
  return `<div class="dj-security-row"><div><b>${securityCode(row.uid)}</b>
    <p class="small muted">${securityWhen(row.riskAt)} · Risk ${securityRisk(row)} · ${Number(row.copyCount)||0} copy attempts</p></div>
    ${securityViewButton(row.uid)}</div>`;
}

function securityBindAdmin() {
  securityCloseAdmin();
  const panel = securityAdminPanel = {unsubscribe:[],policy:null,
    alerts:[],presence:[],blockedCursors:[null,null],blockedDone:[false,false]};
  const status = $("securityStatus");
  const form = $("securityPolicyForm");
  const fail = error => { if (status.isConnected) status.textContent = "Security data unavailable: " + error.message; };
  const actor=state.user?.uid,generation=authGeneration,kind="security-online";
  const showPresence=(pending=false,error="")=>{
    const root=$("securityLive"),checked=$("securityOnlineChecked"),button=$("securityRefreshOnline");
    if(securityAdminPanel!==panel||!root||!djAdminCanDisplay(actor)||authGeneration!==generation)return;
    const saved=djReadAdminSnapshot(kind,actor);
    if(checked)checked.textContent=djOnlineListStatus(kind,actor,saved,pending,error).replace("Press Refresh Data.","Press Refresh Online.");
    if(button)button.disabled=pending;
    if(!saved){root.textContent="No saved online list. Press Refresh Online.";return;}
    const recent=saved.rows.filter(row=>saved.at-securityMs(row.lastSeen)<DJ_PRESENCE_WINDOW_MS&&row.status==="active"&&!securityIsBlocked(row)&&row.role!=="admin"&&row.email!==ADMIN_EMAIL);
    root.innerHTML=recent.length?recent.map(row=>`<div class="dj-security-row"><div><b>${esc(row.name||row.email||securityCode(row.uid))}</b><span class="small muted"> ${securityCode(row.uid)} · ${securityWhen(row.lastSeen)}</span></div>${securityViewButton(row.uid)}</div>`).join(""):"<p>No recently active students in the saved list.</p>";
    if(saved.more)root.insertAdjacentHTML("beforeend",'<button type="button" id="securityMoreOnline" class="btn btn-ghost btn-sm">Load more online (reads)</button>');
    if($("securityMoreOnline")){$("securityMoreOnline").disabled=pending;$("securityMoreOnline").onclick=()=>panel.checkPresence(saved.cursor);}
    securityBindProfiles(root);bindFastButtons(root);
  };
  const users = collection(db,"users");
  const reports = collection(db,"securityActivity");
  const loadSecurityPolicy=()=>memoRead("admin-security-policy",()=>getDocFromServer(securityPolicyRef()),5*60000).then(snap=>{
    if(securityAdminPanel!==panel||!form.isConnected)return false;
    panel.policy = {...SECURITY_POLICY,...snap.data()};
    form.elements.autoWarn.checked = panel.policy.captureAutoWarn !== false;
    form.elements.autoBlock.checked = panel.policy.captureAutoBlock !== false;
    form.querySelector("button").disabled = false;return true;
  }).catch(e=>{fail(e);return false;});
  const alertsQuery = query(reports,orderBy("riskAt","desc"),limit(25));
  function applyAlerts(snap) {
    const root = $("securityAlerts");
    if (!root || securityAdminPanel !== panel) return;
    panel.alerts = snap.docs.map(item => ({uid:item.id,...item.data()}));
    root.innerHTML = panel.alerts.length ? panel.alerts.map(securityAlertRow).join("") : "<p>No suspicious activity reported.</p>";
    securityBindProfiles(root);
  }
  panel.showCachedPresence=()=>showPresence(!!djOnlineJobs.get(djAdminStoreKey(kind,actor)));
  panel.checkPresence=async(cursor=null)=>{
    if(securityAdminPanel!==panel||!djAdminCanDisplay(actor)||authGeneration!==generation||state.screen!=="admin"||adminTab!=="security")return false;
    showPresence(true);
    try{await djRefreshOnlineSnapshot(kind,actor,cursor);showPresence();return true;}
    catch(e){showPresence(false,"Online refresh failed. Saved list retained. "+e.message);return false;}
  };
  $("securityRefreshOnline").onclick=()=>panel.checkPresence();
  panel.showCachedPresence();void djHydrateAdminSnapshot(kind,actor);
  $("loadSecurityAlerts").onclick=async()=>{const b=$("loadSecurityAlerts");b.disabled=true;try{applyAlerts(await getDocsFromServer(alertsQuery));}catch(e){fail(e);}finally{b.disabled=false;}};

  async function totals() {
    try {
      const [suspicious,copies,permanent,temporary] = await Promise.all([
        getAggregateFromServer(reports,{total:sum("totalSuspicious")}),
        getAggregateFromServer(reports,{total:sum("copyCount")}),
        getCountFromServer(query(users,where("status","==","blocked"))),
        getCountFromServer(query(users,where("securityBlockUntil",">",new Date())))
      ]);
      if (securityAdminPanel !== panel) return;
      $("securityStats").innerHTML = `<div><b>${suspicious.data().total}</b> Suspicious activities</div>
        <div><b>${copies.data().total}</b> Copy attempts</div>
        <div><b>${permanent.data().count}</b> Permanent blocks</div>
        <div><b>${temporary.data().count}</b> Manual temporary blocks</div>`;
    } catch (error) { fail(error); return false; }
    return true;
  }
  async function blocked(reset = false) {
    if (panel.blockedLoading && !reset) return;
    const request = panel.blockedRequest = Symbol();
    panel.blockedLoading = true;
    const more = $("securityMoreBlocked");
    const root = $("securityBlockedList");
    more.disabled = true;
    if (reset) {
      panel.blockedCursors = [null,null];
      panel.blockedDone = [false,false];
    }
    try {
      const searches = [
        [where("status","==","blocked")],
        [where("securityBlockUntil",">",new Date()),orderBy("securityBlockUntil")]
      ];
      const pages = await Promise.all(searches.map((constraints,i) => panel.blockedDone[i] ? null :
        getDocsFromServer(query(users,...constraints,...(panel.blockedCursors[i] ? [startAfter(panel.blockedCursors[i])] : []),limit(15)))));
      if (!root.isConnected || panel.blockedRequest !== request) return;
      const rows = new Map();
      pages.forEach((page,i) => {
        if (!page) return;
        panel.blockedDone[i] = page.size < 15;
        panel.blockedCursors[i] = page.docs.at(-1);
        page.docs.forEach(item => rows.set(item.id,item.data()));
      });
      root.innerHTML = [...rows].filter(([,row]) => securityIsBlocked(row)).map(([uid,row]) =>
        `<div class="dj-security-row"><div><b>${esc(row.name || row.email || securityCode(uid))}</b>
        <p class="small muted">${securityCode(uid)} · ${row.status === "blocked" ? "Permanent" : "Until " + securityWhen(row.securityBlockUntil)}</p></div>
        ${securityViewButton(uid)}</div>`).join("") || "<p>No blocked students on this page.</p>";
      securityBindProfiles(root);
    } catch (error) { fail(error); return false; }
    finally {
      if (panel.blockedRequest === request) {
        panel.blockedLoading = false;
        more.disabled = panel.blockedDone.every(Boolean);
      }
    }
    return true;
  }
  form.onsubmit = async event => {
    event.preventDefault();
    const save = form.querySelector("button");
    save.disabled = true;
    try {
      await setDoc(securityPolicyRef(),{captureAutoWarn:form.elements.autoWarn.checked,captureAutoBlock:form.elements.autoBlock.checked},{merge:true});clearFastReads("admin-security-policy");
      experienceConfig.captureAutoWarn=form.elements.autoWarn.checked;experienceConfig.captureAutoBlock=form.elements.autoBlock.checked;
      status.textContent = "Automation settings saved.";
    } catch (error) { fail(error); }
    finally { save.disabled = false; }
  };
  $("securityAutoBlocks").onclick = () => sparkAdminBlocks($("securityAutoBlockedList"),$("securityAutoBlocks"));
  panel.refresh = () => Promise.all([totals(),blocked(true),loadSecurityPolicy()]);
  const refreshButton = $("securityRefresh");
  refreshButton.onclick = async () => {
    refreshButton.disabled = true;
    status.textContent = "Refreshing security data…";
    try {
      const results = await Promise.allSettled([
        panel.refresh(),getDocsFromServer(alertsQuery).then(applyAlerts),
        panel.checkPresence()
      ]);
      if (securityAdminPanel !== panel) return;
      const failed = results.find(result=>result.status === "rejected");
      if (failed) fail(failed.reason);
      else if (results[0].value.every(Boolean)&&results[2].value===true) status.textContent = "Security data refreshed.";
      else if(results[2].value===false)status.textContent="Security totals refreshed, but online refresh failed; saved online list retained.";
    } finally {
      refreshButton.disabled = false;
    }
  };
  $("securityMoreBlocked").onclick = () => void blocked();
  $("securityBlockedList").textContent="Use Refresh to load restrictions.";const c=$("automaticBlockCard");if(c){c.parentElement.prepend(c);c.after($("loadSecurityAlerts").closest("section"));}
}

function securityAction(uid,action,message = "",minutes = 30) {
  if (!state.isAdmin) throw new Error("Admin access is required.");
  const actor = requireSession();
  const profile = doc(db,"users",uid);
  const history = doc(securityActions(uid));
  return runTransaction(db,async transaction => {
    const snap = await transaction.get(profile);
    if (state.user?.uid !== actor || !state.isAdmin || !snap.exists()) throw new Error("Student account unavailable.");
    const current = snap.data();
    if (current.role === "admin" || current.email === ADMIN_EMAIL) throw new Error("Choose a student account.");
    const patch = {};
    const createdAt = serverTimestamp();
    if (action === "warning") Object.assign(patch,{
      securityWarningCount:increment(1),securityWarning:message,securityWarningAt:createdAt
    });
    if (action === "temporary-block") {
      if (current.status === "blocked") throw new Error("Unblock the permanent restriction first.");
      patch.securityBlockReason = message || experienceConfig.temporaryReason;
      patch.securityBlockUntil = new Date(Date.now()+minutes*60000);
    }
    if (action === "permanent-block" || action === "unblock") {
      patch.securityBlockReason = action === "unblock" ? "" : (message || experienceConfig.permanentReason);
      patch.status = action === "unblock" ? "active" : "blocked";
      patch.securityBlockUntil = null;
      if (action === "unblock") patch.securityResetAt = createdAt;
    }
    if (action === "reset-warnings") Object.assign(patch,{securityWarningCount:0,securityWarning:"",
      securityWarningAt:null});
    transaction.update(profile,patch);
    transaction.set(history,{createdAt,actor,action,message,until:patch.securityBlockUntil || null,riskId:""});
  });
}

const SECURITY_SCREEN_LABELS = {exam:"Exam",practice:"Practice",review:"Answer review",result:"Results",bookmarks:"Bookmarks"};

function securityCaptureReportHTML(events) {
  const groups = securityCaptureGroups(events);
  if (!groups.length) return "";
  return groups.map(group => {
    const set = defaultSets[group.set]
      ? `Set ${setNumber(group.set)} · ${GROUPS[groupFor(group.set)].label}`
      : group.set ? `Additional test ${group.set}` : "Unknown set";
    const questionRefs = [...group.questions].sort(([a],[b])=>a.localeCompare(b,"en",{numeric:true}));
    const sources = [...group.screens].map(([screen,n])=>`${SECURITY_SCREEN_LABELS[screen]} ×${n}`).join(", ");
    const methods = [...group.methods].map(([method,n])=>`${SECURITY_CAPTURE_METHODS[method]} ×${n}`).join(", ");
    const coverage = questionRefs.length && group.total
      ? (questionRefs.length >= group.total ? "All question positions represented" : "Some question positions represented")
      : "";
    return `<div class="dj-security-event"><b>${esc(set)}</b>
      <p>${group.signals} capture signals · ${questionRefs.length}${group.total ? " / "+group.total : ""} distinct visible questions</p>
      <p class="small muted">${esc(sources)} · ${esc(methods)}</p>
      ${coverage ? `<p class="small">${coverage}</p>` : ""}
      ${questionRefs.length ? `<p class="small">${questionRefs.map(([ref,n])=>esc(ref.replace(":"," Q").toUpperCase())+" ×"+n).join(", ")}</p>`
        : "<p class=\"small muted\">No question was attributed to these signals.</p>"}</div>`;
  }).join("");
}

function securityTimelineHTML(row,action) {
  if (action) {
    return `<article class="dj-security-event"><b>${esc(row.action.replaceAll("-"," "))}</b>
      <span class="muted small"> · ${securityWhen(row.createdAt)}</span>
      ${row.message ? `<p>${esc(row.message)}</p>` : ""}
      ${row.until ? `<p>Until ${securityWhen(row.until)}</p>` : ""}</article>`;
  }
  const events = securityReportEvents(row.eventDetails);
  const autoAction = {1:"Automatic warning",2:"Automatic 1-hour block",3:"Automatic 24-hour block"}[row.autoTier];
  const riskWindows = securityFingerRiskWindows(events);
  const highRisk = [...riskWindows.values()].some(count=>count>=3);
  const fingers = events.filter(event=>(event?.kind === "menu" || event?.kind === "image") && event.threeFinger).map(event=>event.threeFinger)
    .filter(item=>typeof item.screen === "string" && Object.hasOwn(SECURITY_SCREEN_LABELS,item.screen) &&
      Number.isInteger(item.set) && defaultSets[item.set] &&
      [item.bucketAt,item.count,item.totalMs,item.maxMs,item.interrupted].every(n=>Number.isSafeInteger(n) && n>=0) &&
      item.count>0 && item.totalMs>=item.maxMs && item.interrupted<=item.count);
  const duration = ms => (ms/1000).toFixed(2)+" s";
  const fingersHTML = fingers.length ? `<div class="dj-security-event"><b>Three-finger touch summary</b>
    ${fingers.map(item=>`<p class="small">${securityWhen(item.bucketAt)} · 10-second window · Set ${item.set} ·
      ${SECURITY_SCREEN_LABELS[item.screen]} · ${item.count} touches · Total ${duration(item.totalMs)} ·
      Longest ${duration(item.maxMs)}${item.interrupted ? " · "+item.interrupted+" interrupted" : ""}
      ${(riskWindows.get(item.bucketAt) || 0)>=3 ? '<strong class="badge badge-danger">High risk</strong>' : ""}</p>`).join("")}</div>` : "";
  return `<details class="dj-security-event"><summary>${securityWhen(row.createdAt)} · ${row.suspicious||0} suspicious · Risk ${row.points||0}${highRisk ? " · High risk (three-finger touches)" : ""} · ${events.length} signals${autoAction ? " · "+autoAction : ""}</summary>
    <p class="small muted">Browser ${esc(row.browser || "Unavailable")} · Device ${esc(row.device || "Unavailable")}</p>
    ${securityCaptureReportHTML(events)}
    ${fingersHTML}
    <ul>${events.filter(event => event && !event.threeFinger && typeof event.kind === "string" && Object.hasOwn(SECURITY_LABELS,event.kind) &&
      typeof event.at === "number" && typeof event.place === "string").map(event =>
      `<li>${securityWhen(event.at)} · ${securityCaptureData(event) ? SECURITY_CAPTURE_METHODS[event.capture.method] : SECURITY_LABELS[event.kind]}${event.place ? " · " + esc(event.place) : ""}</li>`).join("")}</ul></details>`;
}

async function securityOpenStudent(uid) {
  const title = "Student security profile";
  modal(title,`<div id="securityStudent">Loading activity…</div>`,[{label:"Close",cls:"btn-ghost"}]);
  const root = $("securityStudent");
  try {
    const [snap,summary] = await Promise.all([getDocFromServer(doc(db,"users",uid)),getDocFromServer(securityActivityRef(uid))]);
    if (!root.isConnected) return;
    if (!snap.exists()) { root.textContent = "Student account unavailable."; return; }
    const profile = snap.data();
    const stats = summary.data() || {};
    root._djSecuritySnapshot={uid,profile,stats};
    const until = securityEffectiveUntil(profile,stats);
    const hourPoints = stats.hourKey === securityHourKey(Date.now()) ? Number(stats.hourPoints)||0 : 0;
    root.innerHTML = `<div class="dj-security">
      <h4>${esc(profile.name || profile.email || securityCode(uid))}</h4>
      <p class="muted small">${esc(profile.email || "")} · ${securityCode(uid)}</p>
      <p>${profile.status === "blocked" ? "Permanently blocked" : until > Date.now() ?
        "Restricted until " + securityWhen(until) : "Active"}</p>
      <p class="small">Warnings ${profile.securityWarningCount||0} · Copy attempts ${stats.copyCount||0} ·
        Suspicious activities ${stats.totalSuspicious||0} · Latest risk ${securityRisk(stats)}</p>
      <p class="small">This hour: ${hourPoints} risk points</p>
      ${stats.autoWarningAt ? `<p class="small">Latest automatic warning: ${securityWhen(stats.autoWarningAt)}</p>` : ""}
      <p class="muted small">Times are shown in Nepal time. Browser and device details appear in activity reports. IP unavailable.</p>
      <form id="securityStudentForm" class="dj-security">
        <label>Action<select class="input" name="action">
          <option value="warning">Send warning</option><option value="temporary-block">Temporary block</option>
          <option value="permanent-block">Permanent block</option><option value="unblock">Unblock student</option>
          <option value="reset-warnings">Reset warning count</option></select></label>
        <div id="securityDuration" hidden><label>Duration<select class="input" name="duration">
          <option value="30">30 minutes</option><option value="60">1 hour</option><option value="1440">24 hours</option>
          <option value="custom">Custom</option></select></label>
          <label id="securityCustom" hidden>Custom minutes (1–43,200)<input class="input" name="minutes" type="number" min="1" max="43200" value="30"></label></div>
        <label>Message or reason<textarea class="input" name="reason" maxlength="240" rows="2"></textarea></label>
        <button class="btn btn-primary btn-sm" type="submit">Apply action</button>
      </form>
      <p id="securityStudentStatus" class="muted small" role="status"></p>
      <h4 class="mt-2">Warnings and admin actions</h4><div id="securityActionHistory"></div>
      <button class="btn btn-ghost btn-sm" id="securityMoreActions">Load action history</button>
      <h4 class="mt-2">Capture signals in loaded history</h4>
      <p class="small muted">Question counts show the cards visible when the browser received a signal. Screenshot confirmation and detection accuracy are unavailable.</p>
      <div id="securityCaptureTotals"></div>
      <div class="flex-between mt-2"><h4>Student activity timeline</h4>
        <button type="button" id="securityRefreshStudent" class="btn btn-ghost btn-sm">Refresh activity</button></div><div id="securityTimeline"></div>
      <button class="btn btn-ghost btn-sm" id="securityMoreEvents">Load activity history</button></div>`;
    const form = $("securityStudentForm");
    const duration = $("securityDuration");
    const custom = $("securityCustom");
    const status = $("securityStudentStatus");
    $("securityRefreshStudent").onclick = () => securityOpenStudent(uid);
    form.elements.action.onchange = () => { duration.hidden = form.elements.action.value !== "temporary-block"; };
    form.elements.duration.onchange = () => { custom.hidden = form.elements.duration.value !== "custom"; };
    form.onsubmit = async event => {
      event.preventDefault();
      const action = form.elements.action.value;
      const message = form.elements.reason.value.trim();
      const minutes = Number(form.elements.duration.value === "custom" ? form.elements.minutes.value : form.elements.duration.value);
      if (action === "warning" && !message) { status.textContent = "Enter a warning message."; return; }
      if (action === "temporary-block" && (!Number.isInteger(minutes) || minutes < 1 || minutes > 43200)) {
        status.textContent = "Enter a duration between 1 and 43,200 minutes."; return;
      }
      const save = form.querySelector("button");
      save.disabled = true;
      try {
        await securityAction(uid,action,message,minutes);
        djInvalidateMembershipCounts();
        for(const key of fastReads.keys())if(key.includes(":security-history:")&&key.includes(uid))fastReads.delete(key);
        clearStudentPages();
        if (adminTab === "students") void loadStudents();
        if($("securityStats"))$("securityStats").textContent="Security action saved. Refresh for current totals.";
        if (root.isConnected) void securityOpenStudent(uid);
        toast("Security action saved","ok");
      } catch (error) { status.textContent = error.message; }
      finally { save.disabled = false; }
    };
    securityLoadHistory(securityActions(uid),$("securityActionHistory"),$("securityMoreActions"),true);
    securityLoadHistory(collection(securityActivityRef(uid),"events"),$("securityTimeline"),$("securityMoreEvents"),false,$("securityCaptureTotals"));
  } catch (error) { root.textContent = error.message; }
}

function securityLoadHistory(source,root,button,actions,captureTotals) {
  let cursor,shown=0;
  const observedCaptures = [];
  button.onclick = async () => {
    button.disabled = true;
    try {
      const n=djAuditPageSize(shown),key="security-history:"+source.path+":"+(cursor?.id||"first")+":"+n;
      const page=await memoRead(key,()=>getDocsFromServer(query(source,orderBy("createdAt","desc"),...(cursor?[startAfter(cursor)]:[]),limit(n))),120000);
      if (!root.isConnected) return;
      if (!cursor) root.textContent = page.empty ? "No history yet." : "";
      for (const item of page.docs) {
        const report = item.data();
        root.insertAdjacentHTML("beforeend",securityTimelineHTML(report,actions));
        if (captureTotals) observedCaptures.push(...securityReportEvents(report.eventDetails).filter(securityCaptureData));
      }
      if (captureTotals) captureTotals.innerHTML = securityCaptureReportHTML(observedCaptures) || "<p>No capture signals in the loaded reports.</p>";
      cursor = page.docs.at(-1) || cursor;
      shown+=page.size;button.textContent = "Load "+djAuditPageSize(shown)+" older entries";
      button.hidden = page.size < n;
      button.disabled = false;
    } catch (error) { button.textContent = "Retry history"; button.disabled = false; if (!cursor) root.textContent = error.message; }
  };
  button.textContent="Load latest 3 entries";
  // No history request until admin explicitly selects this group.
}

/* ============ INIT ============ */
clearQCache();
initHistory();
if("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(()=>{});
void djCheckInstalledApp();

// Refresh expiry notices while the app is open, and when returning to the tab.
setInterval(updateRenewalNotice, 30000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) updateRenewalNotice(); });
/* Dream Japan v5 additions. Original official-set exam/payment flows remain in place. */
const EXPERIENCE_DEFAULTS={rulesVersion:1,rules:"I will use only one linked device/browser. I will not copy, share or sell questions or mock tests. I will keep my account private and never share it. I will not screenshot, record or download test materials.",temporaryReason:"Your account is temporarily restricted because the security policy was triggered.",permanentReason:"Your account has been blocked by the administrator. Contact support for details.",captureReason:"Repeated possible screenshot signals were observed. Please follow the app rules.",warningMessage:"Please do not screenshot, copy or share test questions.",referralMessage:"Join Dream Japan using my referral code {code}. After your first verified premium purchase, we each receive NPR {amount} reward credit.",captureAutoBlock:false,captureAutoWarn:true,captureThresholds:[3,5,7],captureMinutes:[60,720,1440],customRules:[]};
let experienceConfig={...EXPERIENCE_DEFAULTS},experienceSession=null,ttsPlayback=null;
const experienceCall=(name,data={})=>sparkCall(name,data);


function resetExperienceSession(){for(const unsub of experienceSession?.stops||[])unsub();experienceSession=null;state.combinedLeaderboard=[];$("djNotifications")?.remove();$("installBanner")?.remove();}
function djAgreementRuleList(rules,direct=false){
 const raw=String(rules??"");
 const oldDefault="Respect other learners. Do not copy, record, share or sell test questions. Keep your account private. Browser capture signals may lead to a temporary restriction. Contact admin if a restriction is incorrect.";
 const displayRules=raw.trim()===oldDefault?EXPERIENCE_DEFAULTS.rules:raw;
 const points=displayRules.split(/\r?\n+/).flatMap(line=>/^\s*(?:[-•*]|\d+[.)])\s+/.test(line)?[line]:line.replace(/([.!?।])\s+(?=[A-Z\u0900-\u097F])/g,"$1\n").split("\n")).map(line=>line.trim()).filter(point=>point&&!/^(?:[-•*]|\d+[.)])?\s*(?:Respect other learners|Browser capture signals may lead to a temporary restriction|Contact admin if a restriction is incorrect)\.?$/i.test(point));
 const directives={"I will use only one linked device/browser.":"Use only one linked device/browser.","I will not copy, share or sell questions or mock tests.":"Do not copy, share or sell questions or mock tests.","I will keep my account private and never share it.":"Keep your account private. Do not share it.","I will not screenshot, record or download test materials.":"Do not screenshot, record or download test materials."};
 return points.map(point=>`<li>${esc(direct?(directives[point]||point):point)}</li>`).join("");
}
function djAgreementMarkup(rules,version,checked=false,saving=false){
 const ruleList=djAgreementRuleList(rules);
 return `<main class="wrap dj-agreement-page"><section class="card dj-agreement dj-agreement-modern" aria-labelledby="djAgreementTitle">
 <div class="dj-agreement-body"><div class="dj-agreement-logo-center"><img src="./icons/icon-192.png" width="68" height="68" alt="Dream Japan Mock Test"></div><h2 id="djAgreementTitle" class="dj-agreement-rules-heading">Rules:</h2>
 <div class="dj-rules dj-agreement-rules" tabindex="0" aria-label="Student agreement rules"><ul class="dj-agreement-point-list">${ruleList}</ul></div>
 <label class="dj-check dj-agreement-consent"><input type="checkbox" id="acceptAppRules" ${checked?'checked':''} ${saving?'disabled':''}><span><b>I understand and agree.</b></span></label>
 <p id="agreementStatus" class="dj-agreement-status" role="status" aria-live="polite">${saving?'Saving your agreement…':''}</p>
 <button class="btn btn-primary btn-block dj-agreement-continue" id="saveAppAgreement" ${!checked||saving?'disabled':''}>${saving?'Saving…':'Agree and continue →'}</button>
 </div></section></main>`;
}
function experienceGate(root){
 if(!state.user||!state.profile||state.isAdmin)return false;
 if(state.authoritativeProfile&&experienceSession?.uid!==state.user.uid)void loadExperienceSession();
 const s=experienceSession;
 if(!state.authoritativeProfile||!s?.ready){if(!s?.error){root.innerHTML=renderLoading();return true;}root.innerHTML='<main class="wrap page-space"><section class="card"><div class="spinner" role="status" aria-label="Connecting"></div><h2>Welcome to Dream Japan</h2><p>'+esc(s?.error?'We could not connect. Please retry.':'Preparing your learning space…')+'</p><button class="btn btn-primary" id="retryRules">Retry</button><button class="btn btn-ghost" id="rulesLogout">Logout</button></section></main>';$('retryRules').onclick=async()=>{try{await freshProfile();state.authoritativeProfile=true;await loadExperienceSession(true);render();}catch(e){toast(e.message,'err');}};$('rulesLogout').onclick=logout;return true;}
 if(s.agreement?.version >= (experienceConfig.requiredRulesVersion||experienceConfig.rulesVersion))return false;
 root.innerHTML=djAgreementMarkup(experienceConfig.rules,experienceConfig.rulesVersion);
 $('acceptAppRules').onchange=e=>$('saveAppAgreement').disabled=!e.target.checked;
 $('saveAppAgreement').onclick=async()=>{const version=experienceConfig.rulesVersion,b=$('saveAppAgreement');b.disabled=true;b.textContent='Saving…';try{await setDoc(doc(db,'users',s.uid,'agreements','current'),{version,acceptedAt:serverTimestamp()});if(experienceSession!==s)return;s.agreement={version};render();}catch(e){toast(e.message,'err');b.disabled=false;b.textContent='Agree and continue →';}};return true;
}
function djStopLiveNotices(s){
 for(const stop of s?.liveNoticeStops||[])stop();
 if(s){s.liveNoticeStops=[];s.liveNoticeChannels=null;}
}
function djStartLiveNotices(s){
 if(s.liveNoticeStops?.length)return;
 const channels=new Map();s.liveNoticeChannels=channels;s.liveNoticeStops=[];
 if(!s.liveNoticeCleanup){s.liveNoticeCleanup=true;s.stops.push(()=>djStopLiveNotices(s));}
 for(const target of ["all",s.uid]){
  const q=query(collection(db,"appNotifications"),where("targetUid","==",target),where("active","==",true),limit(100));
  s.liveNoticeStops.push(onSnapshot(q,snap=>{
   if(experienceSession!==s||s.liveNoticeChannels!==channels||document.hidden||state.exam||state.practice||state.screen==="admin")return;
   channels.set(target,snap.docs.map(d=>({id:d.id,...d.data()})));
   s.notifications=[...s.notifications.filter(n=>n.localSecurity),...Array.from(channels.values()).flat()];s.optionalNoticesAt=Date.now();mountNotifications();mountHomeNotices();
  },error=>{s.noticeError=error.code||error.message;console.warn("Live notifications unavailable",error.code);}));
 }
}
async function djRefreshOptionalExperience(s,entry=false){
 // Student-facing notifications and reviews are never automatically fetched by admins.
 // Admin management loaders are independent and remain usable on demand.
 if(state.isAdmin){djStopLiveNotices(s);return;}
 if(!s?.ready||experienceSession!==s||state.user?.uid!==s.uid||state.exam||state.practice||['exam','practice','loading','admin'].includes(state.screen)||document.hidden||navigator.onLine===false){djStopLiveNotices(s);return;}
 const now=Date.now();
 if((!s.versionWatch||!s.versionConnected&&now-(s.versionWatchStartedAt||0)>15000)&&!s.optionalConfigPending&&djConfigCheckDue(now)){
  s.optionalConfigPending=true;s.optionalConfigAt=now;
  try{await readAppConfig();}catch(e){console.warn('Optional settings unavailable',e.code);}finally{s.optionalConfigPending=false;}
  if(experienceSession!==s||state.exam||state.practice||['exam','practice','admin'].includes(state.screen))return;
 }
 const opts=djOptimization();
 djStopLiveNotices(s);
 const noticeVersion=djContentKey("notices","uid:"+s.uid);
 if(!s.optionalNoticesPending&&s.noticeVersion!==noticeVersion&&now>=(s.noticeRetryAt||0)){
  s.optionalNoticesPending=true;
  try{
   const noticeKey=noticeVersion, cached=await publicCache(noticeKey,undefined,Infinity);
   const record=cached&&Number.isFinite(cached.savedAt)?cached:await (async()=>{
    const summary=await djReadSmallSummary("notices","globalNotices");
    const shared=Array.isArray(summary)?{rows:summary,hasScopedNotices:false}:summary;
    const useShared=Array.isArray(shared?.rows)&&!shared.hasScopedNotices;
    const targets=useShared?[s.uid]:['all',s.uid];
    const channels=await Promise.all(targets.map(target=>getDocsFromServer(query(collection(db,'appNotifications'),where('targetUid','==',target),where('active','==',true),limit(100)))));
    const rows=[...(useShared?shared.rows:[]),...channels.flatMap(snap=>snap.docs.map(d=>djNoticeCacheRow(d)))];
    const value={savedAt:Date.now(),rows};await publicCache(noticeKey,value);return value;
   })();
   if(experienceSession!==s||state.exam||state.practice)return;
   s.notifications=[...s.notifications.filter(n=>n.localSecurity),...record.rows];s.optionalNoticesAt=record.savedAt;s.noticeVersion=noticeVersion;s.noticeRetryAt=0;s.noticeRetryDelay=0;s.noticeError='';mountNotifications();mountHomeNotices();
  }catch(e){s.noticeError=e.code||e.message;s.noticeRetryDelay=djOptionalRetryDelay(e,s.noticeRetryDelay);s.noticeRetryAt=Date.now()+s.noticeRetryDelay;console.warn('Notifications unavailable',e.code);}
  finally{s.optionalNoticesPending=false;}
 }
 const reviewVersion=djContentKey("reviews","public");
 if(state.screen==='home'&&!s.reviewsPending&&s.reviewVersion!==reviewVersion&&now>=(s.reviewRetryAt||0)){
  s.reviewsPending=true;try{const key=reviewVersion,cached=await publicCache(key,undefined,Infinity);let rows=cached?.rows, savedAt=cached?.savedAt;if(!Array.isArray(rows)){const summary=await djReadSmallSummary('reviews','publicReviews');if(Array.isArray(summary))rows=summary.map(djPublicReview).filter(Boolean);else{const snap=await getDocsFromServer(query(collection(db,'publicReviews'),orderBy('publishedAt','desc'),limit(12)));rows=snap.docs.map(d=>djPublicReview(d.data())).filter(Boolean);}savedAt=Date.now();await publicCache(key,{rows,savedAt});}if(experienceSession!==s||state.exam||state.practice)return;s.reviews=rows;s.reviewsAt=savedAt;s.reviewVersion=reviewVersion;s.reviewRetryAt=0;s.reviewRetryDelay=0;mountFeedback();}catch(e){s.reviewRetryDelay=djOptionalRetryDelay(e,s.reviewRetryDelay);s.reviewRetryAt=Date.now()+s.reviewRetryDelay;console.warn('Reviews unavailable',e.code);}finally{s.reviewsPending=false;}
 }
}
async function loadExperienceSession(retry=false){
 const uid=state.user?.uid;if(!uid||!state.profile)return;
 // Admins do not need a student agreement, live rules listener or home review timer.
 // Read the management configuration only when a relevant tab or deliberate student preview is opened.
 if(state.isAdmin){
  if(state.screen==='home'||state.screen==='admin'&&!['settings','security','experience'].includes(adminTab))return;
  if(experienceSession?.uid===uid&&!retry){return experienceSession.pending;}
  for(const stop of experienceSession?.stops||[])stop();
  const s=experienceSession={uid,ready:false,stops:[],reviews:[],notifications:[],ai:[],referral:null};
  s.pending=(async()=>{try{
   const config=await getDocFromServer(doc(db,'appConfig','experience'));
   if(experienceSession!==s||state.user?.uid!==uid)return;
   experienceConfig={...EXPERIENCE_DEFAULTS,...config.data()};applyExperienceLabels();s.ready=true;
   if(!state.exam&&!state.practice&&(state.screen!=='admin'||['settings','security','experience'].includes(adminTab)))render();
  }catch(e){if(experienceSession===s){s.error=e.message;s.ready=false;}}})();return s.pending;
 }
 if(experienceSession?.uid===uid&&!retry){const s=experienceSession,entry=s.optionalScreen!==state.screen;s.optionalScreen=state.screen;void djRefreshOptionalExperience(s,entry);return s.pending;}
 for(const stop of experienceSession?.stops||[])stop();
 const s=experienceSession={uid,ready:false,stops:[],reviews:[],notifications:[],ai:[],referral:null};
 const ruleWatch=djAuthoritativeListener(doc(db,'appConfig','experience'),e=>console.warn('Rules update unavailable',e.code));
 s.stops.push(ruleWatch.stop);
 s.pending=(async()=>{try{
  const [,agreement]=await Promise.all([ruleWatch.first,getDocFromServer(doc(db,'users',uid,'agreements','current'))]);
  if(experienceSession!==s)return;
  if(!ruleWatch.active())throw Error("Rules connection unavailable. Please retry.");
  experienceConfig={...EXPERIENCE_DEFAULTS,...ruleWatch.latest().data()};applyExperienceLabels();s.agreement=agreement.data();s.ready=true;
  ruleWatch.subscribe(snap=>{
   if(experienceSession!==s)return;
   experienceConfig={...EXPERIENCE_DEFAULTS,...snap.data()};applyExperienceLabels();
   if(s.agreement?.version<(experienceConfig.requiredRulesVersion||experienceConfig.rulesVersion)){stopAudio();if(state.exam){saveExamState(state.exam);clearInterval(state._tick);}closeModal();render();}
  });
  djWatchContentVersions(s);void applyInviteLink(s);
  // Optional content is fetched on demand; security and agreement listeners remain live.
  s.optionalScreen=state.screen;void djRefreshOptionalExperience(s,true);
  const timer=setInterval(()=>{void djRefreshOptionalExperience(s);mountNotifications();mountHomeNotices();const b=$('blockRemaining');if(b){const seconds=Math.max(0,Math.ceil((securityCurrentUntil(state.profile)-Date.now())/1000));b.textContent=Math.floor(seconds/3600)+'h '+Math.floor(seconds%3600/60)+'m '+seconds%60+'s';}},1000);s.stops.push(()=>clearInterval(timer));
  const rankingTimer=setInterval(()=>{if(document.hidden||state.exam||state.practice)return;if(state.screen==="leaderboard")loadRouteData();if(["home","profile"].includes(state.screen)&&state.user&&loadResultsCache(state.user.uid,true)===null)void djLoadSharedProgress(state.user.uid);},60000);s.stops.push(()=>clearInterval(rankingTimer));
  if(!state.exam&&!state.practice)render();
 }catch(e){ruleWatch.stop();if(experienceSession!==s)return;s.error=e.message;s.ready=false;render();}})();return s.pending;
}
function testHubCard(title,detail,action){return '<button class="home-series-button" '+action+'><span class="home-collection-icon">'+homeIcon("book")+'</span><span class="home-collection-copy"><strong>'+title+'</strong><small>'+detail+'</small></span><span class="home-collection-arrow">'+homeIcon("arrow")+'</span></button>';}
function renderTestsHub(){
 const cards=[[DEC,'December – January Mock Test','Choose a set','data-series="'+DEC+'"'],[OCT,'October – November Mock Test','Choose a set','data-series="'+OCT+'"'],['past','Past Mock Tests','Imported sets & previous Google Forms','data-go="past-sets"'],['guide','JFT-Basic Guide Book','Japanese practice · Nepali explanations','type="button" data-open-jft-guide'],['random','Random Mock Tests','50 questions · 12 vocabulary, 12 conversation, 13 listening, 13 reading','id="startRandomMock"'],['practice','Section practice','50 random questions in each section','data-go="practice"'],['ai','AI Mock Tests','Same exam format · Japanese listening','data-go="ai-tests"']].filter(([key])=>djIsTestShown(key));
 return topbarHTML()+'<main class="wrap page-space"><p class="home-kicker">YOUR PRACTICE LIBRARY</p><h2 class="mb-3">Mock tests</h2><div class="home-collections">'+(cards.map(([,title,detail,action])=>testHubCard(title,detail,action)).join("")||'<p class="muted">No tests are currently visible.</p>')+'</div></main>'+bottomNavHTML('tests');
}
function shuffleQuestions(rows){const a=structuredClone(rows);for(let i=a.length-1;i>0;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
async function assertExperienceAccess(access='free'){
 const uid=requireSession();await loadExperienceSession();if(state.isAdmin)return state.profile;
 if(!experienceSession?.ready||experienceSession.agreement?.version<(experienceConfig.requiredRulesVersion||experienceConfig.rulesVersion))throw Error('Please agree to the app rules.');
 const [p,activity]=await Promise.all([freshProfile(),getDocFromServer(securityActivityRef(uid))]);if(securitySession?.uid===uid){securitySession.activity=activity.data();securitySession.spark=activity.data()?.spark;}if(state.user?.uid!==uid||p.status!=='active'||securityIsBlocked(p))throw Error('Account unavailable.');await getDocFromServer(doc(db,'accessProbes',uid));
 if(access!=='free')await checkFreeAccess(p);return p;
}
async function mixedQuestionPool(){
 const ctx=await djOfficialAccessContext();if(!djAccessContextCurrent(ctx))throw Error("Question access changed. Try again.");catalog=ctx.original;
 const allowed=ALL_SET_IDS.filter(idx=>visibleSet(idx)&&djOriginalShown(idx)&&canUseSet(idx)),additional=canonicalExtraSets(ctx.extra).filter(m=>m.isPublished&&GROUPS[m.group]&&djIsTestShown(m.group)&&(m.access==='free'||hasPremium()||state.isAdmin));
 if(allowed.some(idx=>setMeta(idx).access!=='free'||groupFor(idx)===OCT&&!catalog.legacySplit)||additional.some(m=>m.access!=='free'))await djAuthorizeContextPremium(ctx);
 if(allowed.some(idx=>groupFor(idx)===OCT)&&!catalog.legacySplit&&!groupSetIds(OCT).every(i=>visibleSet(i)&&canUseSet(i)))throw Error('Some practice sources need an access update. Please contact support.');
 const access=allowed.some(i=>setMeta(i).access!=='free'||groupFor(i)===OCT&&!catalog.legacySplit)||additional.some(m=>m.access!=='free')?'premium':'free';
 let compact=await djReadQuestionPack('allQuestions',access);
 if(!compact){const groups=await Promise.all(GROUP_IDS.map(g=>djReadQuestionPack(g,access)));if(groups.every(Boolean))compact={original:Object.assign({},...groups.map(g=>g.original)),additional:Object.assign({},...groups.map(g=>g.additional))};}
 if(compact){const rows=allowed.flatMap(i=>compact.original?.[i]?.version===Number(setMeta(i).version||0)?compact.original[i].rows:[]);const extras=additional.map(m=>compact.additional?.[m.id]).filter((x,i)=>x&&x.version===additional[i]?.version);if(allowed.every(i=>compact.original?.[i]?.version===Number(setMeta(i).version||0))&&extras.length===additional.length){const qs=buildSets(rows).flatMap(set=>set.sections.flatMap(sec=>sec.questions));for(const entry of extras)qs.push(...entry.questions);if(!djAccessContextCurrent(ctx))throw Error("Question access changed. Try again.");return uniqueQuestions(qs);}}
 const key='section-pool:'+JSON.stringify([catalog.legacySplit,allowed.map(i=>[i,setMeta(i).version,setMeta(i).access]),additional.map(m=>[m.id,m.version,m.access])]);
 const pool=await djPersistedRead('questions',requireSession()+':'+key,async()=>{const rows=[];let legacy=null;for(const idx of allowed){if(groupFor(idx)===OCT&&!catalog.legacySplit){legacy ||=await readLegacyBank();rows.push(...legacy.filter(r=>r.set===idx));}else rows.push(...await readSetRows(idx));}const questions=buildSets(rows).flatMap(set=>set.sections.flatMap(sec=>sec.questions));for(const meta of additional){const bank=await readExtraBank('official',meta.id,ctx);questions.push(...bank.sections.flatMap(s=>s.questions));}return uniqueQuestions(questions);});
 if(!djAccessContextCurrent(ctx))throw Error('Question access changed. Try again.');return pool;
}
async function startRandomMock(){if(!djIsTestShown('random'))return toast('Random mock tests are currently hidden.','warn');return onceJob('random-mock',async()=>{const uid=requireSession(),screen=state.screen;showPreparing('Random Mock Test','Preparing questions from both official mock-test categories…');try{const pool=structuredClone(await mixedQuestionPool()),counts=[12,12,13,13],used=new Set(),selected=[];for(const q of pool){if(!q.extraBankId){q.extraBankId='original_'+q.set;q.extraBankIdx=q.set;q.extraBankName=setMeta(q.set).name;q.extraAccess=!catalog.legacySplit&&groupFor(q.set)===OCT?'premium':setMeta(q.set).access;}q.id=q.id||q.section+':'+q.originalIndex;}const sections=SECTIONS.map((s,i)=>{const all=shuffleQuestions(pool.filter(q=>q.section===s.key)).filter(q=>{const key=JSON.stringify([q.q,q.p,q.img,q.au,q.o]);if(used.has(key))return false;used.add(key);return true;});if(all.length<counts[i])throw Error(s.name+' needs '+counts[i]+' unique accessible questions; only '+all.length+' are available.');const group=q=>q.extraGroup||groupFor(q.set),dec=all.filter(q=>group(q)===DEC),oct=all.filter(q=>group(q)===OCT),nDec=i===3?Math.floor(counts[i]/2):Math.ceil(counts[i]/2),take=[...dec.slice(0,nDec),...oct.slice(0,counts[i]-nDec)];for(const q of all)if(take.length<counts[i]&&!take.includes(q))take.push(q);selected.push(...take);return {...s,count:counts[i],questions:shuffleQuestions(take)};});const sourceMap=new Map();for(const section of sections)for(const q of section.questions){if(!q.extraBankId){const idx=q.set;q.extraBankId='original_'+idx;q.extraBankIdx=idx;q.extraBankName=setMeta(idx).name;q.extraAccess=!catalog.legacySplit&&groupFor(idx)===OCT?'premium':setMeta(idx).access;}q.id=q.id||q.section+':'+q.originalIndex;const id=q.extraBankId;if(!sourceMap.has(id))sourceMap.set(id,{id,kind:id.startsWith('original_')?'original':'official',idx:q.extraBankIdx,version:id.startsWith('original_')?Number(setMeta(q.set).version)||0:q.extraVersion,questionIds:[]});sourceMap.get(id).questionIds.push(q.id);}for(const source of sourceMap.values())source.signature=await randomSourceSignature({sections:[{questions:pool.filter(q=>q.extraBankId===source.id)}]},source.questionIds);if(state.user?.uid!==uid||state.screen!==screen)return;launchExtraExam({idx:900001,name:'Random Mock Test',duration:60,totalMarks:250,passMarks:200,version:1,source:'randomOfficial',extraId:'random',isPublished:true,access:sections.some(s=>s.questions.some(q=>q.extraAccess!=='free'))?'premium':'free',sources:[...sourceMap.values()],sections});}catch(e){toast(e.message,'err');}finally{closeModal();}});}


function launchExtraExam(set){const sections=structuredClone(set.sections);state.exam={set,setIdx:set.idx-1,sections,attemptId:uuid(),si:0,qi:0,left:set.duration*60,paused:false,answeredCount:0,maxReachable:0,startedAt:Date.now()};acquireExamLock(set.idx-1);saveExamState(state.exam);startTimer();void bumpStreak();closeModal();navigate('exam');void djLogMaterial('extra-test',String(set.extraId||set.idx));}
async function resumeExtraExam(saved){try{const set=saved.snapshot;if(!set?.sections?.length||saved.uid!==state.user?.uid)throw Error('Saved test unavailable.');if(set.extraId==='random'){const ctx=set.source==='randomOfficial'?await djOfficialAccessContext():null;for(const source of set.sources||[]){const current=set.source==='randomOfficial'?await loadRandomOfficialSource(source,ctx):await readExtraBank('past',source.id);if(current.version!==source.version)throw Error('A source set changed. Start again.');if(source.signature&&await randomSourceSignature(current,source.questionIds)!==source.signature)throw Error('Source questions changed. Start again.');}}else{const latest=await readExtraBank(set.source==='past'?'past':set.source==='official'?'official':'ai',set.extraId||set.aiId);if(latest.version!==set.version)throw Error('The set changed. Please start again.');}if(state.user?.uid!==saved.uid)return;const sections=set.sections.map((s,si)=>({...s,questions:s.questions.map((q,qi)=>({...q,sel:saved.answers?.[si]?.[qi]??undefined,played:saved.played?.[si]?.[qi]||0,locked:!!saved.locked?.[si]?.[qi]}))}));state.exam={...saved,set,sections,paused:false,left:Math.max(0,set.duration*60-(Date.now()-saved.startedAt)/1000),answeredCount:sections[saved.si||0].questions.filter(q=>q.sel!==undefined).length,maxReachable:saved.maxReachable||0};acquireExamLock(saved.setIdx);startTimer();render();}catch(e){clearExamState();replaceNavigate('tests');toast(e.message,'err');}}
async function saveExtraResult(result){const uid=requireSession(),ref=doc(db,'users',uid,'extraResults',result.attemptId),old=await getDocFromServer(ref);if(!old.exists())await setDoc(ref,{...compactExtraResult(result),savedAt:serverTimestamp(),cloudSaved:true});if(state.user?.uid!==uid)return;result.cloudSaved=true;if(loadResult()?.attemptId===result.attemptId)saveResult(result);return result;}
function renderAIList(){const sets=experienceSession?.ai||[];return topbarHTML()+'<main class="wrap page-space"><button class="btn btn-ghost" data-go="tests">← Tests</button><h2 class="mt-2 mb-2">AI Mock Tests</h2>'+sets.filter(s=>s.isPublished).map(s=>'<button class="set-card" data-ai-start="'+esc(s.id)+'"><span class="set-kana">AI</span><span class="set-info"><strong>'+esc(s.name)+'</strong><em>'+s.duration+' min · '+s.totalMarks+' marks</em></span><span class="badge badge-prem">'+(s.isPublished?(s.access==='free'?'Free':'Premium'):'Draft')+'</span></button>').join('')+(sets.some(s=>s.isPublished)?'':'<div class="card">'+(experienceSession?.aiLoaded?'No AI tests available yet.':experienceSession?.aiError||'Loading…')+'</div>')+'<button class="btn btn-ghost" id="retryAIList">Refresh</button></main>'+bottomNavHTML('tests');}
async function loadAIList(force=false){const s=experienceSession;if(!s||s.aiLoading||!force&&((s.aiLoaded&&s.aiVersion===djContentKey('ai','catalog:aiTests'))||s.aiError))return;s.aiLoading=true;try{const key=djContentKey('ai','catalog:aiTests'),cached=state.isAdmin?null:await publicCache(key,undefined,Infinity);const shared=!cached&&!state.isAdmin?await djReadSmallSummary('ai','aiTests'):null;const record=cached||{data:shared||(await getDocFromServer(doc(db,'appConfig','aiTests'))).data()||{},savedAt:Date.now()};if(!cached&&!state.isAdmin)await publicCache(key,{...record,data:djPublicExtraCatalog(record.data)});const data=record.data;if(experienceSession!==s)return;s.ai=canonicalExtraSets(data);s.aiLoaded=true;s.aiVersion=key;s.aiCheckedAt=record.savedAt;s.aiError='';}catch(e){s.aiError='Unable to load tests. Tap Refresh to retry.';}finally{s.aiLoading=false;if(experienceSession===s&&state.screen==='ai-tests')render();}}
async function startAIMock(id){if(!djIsTestShown('ai'))return toast('AI mock tests are currently hidden.','warn');return onceJob('ai-start',async()=>{const uid=requireSession(),screen=state.screen;showPreparing('AI Mock Test','Preparing questions…');try{const set=await readExtraBank('ai',id);if(state.user?.uid!==uid||state.screen!==screen)return;launchExtraExam(set);}catch(e){toast(e.message,'err');}finally{closeModal();}});}
function speakJapanese(q,unlimited){
 if(ttsPlayback?.q===q){stopJapaneseSpeech();if($('playBtn'))$('playBtn').textContent='Play';return;}
 if(!('speechSynthesis' in window))return toast('Speech unavailable. Please use a device with Japanese speech support.','err');
 stopAudio();const speech=new SpeechSynthesisUtterance(q.au.slice(4));speech.lang='ja-JP';speech.rate=.85;
 const token=ttsPlayback={speech,q,counted:false};const paint=text=>{if($('playBtn')){$('playBtn').textContent=text;$('playBtn').disabled=false;}};
 const end=()=>{if(ttsPlayback!==token)return;clearTimeout(token.timer);ttsPlayback=null;paint('Play');if($('audioLeft'))$('audioLeft').textContent=unlimited?'Unlimited practice':Math.max(0,MAX_PLAYS-(q.played||0))+' plays left';};
 speech.onstart=()=>{if(ttsPlayback!==token)return;token.counted=true;clearTimeout(token.timer);q.played=(q.played||0)+1;if(state.exam)saveExamState(state.exam);paint('Stop');};speech.onend=end;speech.onerror=e=>{end();if(!['canceled','interrupted'].includes(e.error))toast('Speech failed. Check Japanese voice availability and tap Play again.','err');};
 const begin=()=>{if(ttsPlayback!==token)return;const voices=speechSynthesis.getVoices(),japanese=voices.filter(v=>/^ja(?:-|_)/i.test(v.lang));if(!japanese.length){end();toast('Japanese voice unavailable. Enable a Japanese voice in device speech settings, then retry.','warn');return;}speech.voice=japanese.find(v=>v.localService)||japanese[0];paint('Preparing…');speechSynthesis.resume();speechSynthesis.speak(speech);token.timer=setTimeout(()=>{if(ttsPlayback===token&&!token.counted){end();speechSynthesis.cancel();toast('Tap Play again to start speech.','warn');}},10000);};
 if(speechSynthesis.getVoices().length)begin();else{paint('Loading voice…');const ready=()=>{clearTimeout(token.voiceTimer);speechSynthesis.removeEventListener('voiceschanged',ready);begin();};token.voiceListener=ready;speechSynthesis.addEventListener('voiceschanged',ready);token.voiceTimer=setTimeout(ready,1800);}
}
function stopJapaneseSpeech(){const t=ttsPlayback;ttsPlayback=null;if(t){clearTimeout(t.timer);clearTimeout(t.voiceTimer);if(t.voiceListener)speechSynthesis.removeEventListener('voiceschanged',t.voiceListener);}if('speechSynthesis' in window)speechSynthesis.cancel();}
if('speechSynthesis' in window){speechSynthesis.getVoices();speechSynthesis.addEventListener('voiceschanged',()=>speechSynthesis.getVoices());}
function dreamJapanReviewCards(rows){
 return rows.map(r=>{const stars=Number(r.rating),valid=Number.isInteger(stars)&&stars>=1&&stars<=5;return '<article class="card dj-student-review"><strong class="dj-review-name">'+esc(r.name)+'</strong><p class="dj-review-text">'+esc(r.text)+'</p>'+(valid?'<p class="dj-stars" aria-label="'+stars+' out of 5 stars">'+'★'.repeat(stars)+'<span class="dj-star-empty" aria-hidden="true">'+'☆'.repeat(5-stars)+'</span></p>':'')+'</article>';}).join('')||'<p class="muted">Student experiences will appear here.</p>';
}

function djAdminReviewSummary(config=appConfig){
 const version=djContentVersion("reviews",config),entry=config.publicContent?.reviews;
 if(entry?.version===version&&typeof entry.payload==="string"&&entry.unavailable!==true)try{
  const rows=JSON.parse(entry.payload);if(Array.isArray(rows))return {rows:rows.map(djPublicReview).filter(Boolean),current:true};
 }catch{}
 const saved=config._djAdminReviewFallback;
 if(saved?.version===version&&saved.generation===(Number(config.optimization?.version)||1)&&Array.isArray(saved.rows))return {rows:saved.rows,current:false,at:saved.at||0};
 return {rows:[],current:false,at:0};
}
let djAdminReviewJob=null,djAdminReviewRetry=0;
async function djEnsureAdminReviews(){
 if(!state.isAdmin||!state.user||!state.authoritativeProfile||!djMainCheckedAt||state.screen!=="home"||document.hidden||navigator.onLine===false)return;
 const current=djAdminReviewSummary(),now=Date.now();if(current.current||current.at&&now>=current.at&&now-current.at<djContentCheckIntervalMs()||djAdminReviewJob||now<djAdminReviewRetry)return;
 const uid=state.user.uid,authAt=authGeneration,version=djContentVersion("reviews"),generation=djDataVersion();
 const work=(async()=>{try{
  let rows=await djReadSmallSummary("reviews","publicReviews");
  if(!Array.isArray(rows)){const snap=await getDocsFromServer(query(collection(db,"publicReviews"),orderBy("publishedAt","desc"),limit(12)));rows=snap.docs.map(d=>d.data());}
  if(!state.isAdmin||state.user?.uid!==uid||authGeneration!==authAt||djContentVersion("reviews")!==version||djDataVersion()!==generation||djAdminReviewSummary().current)return;
  appConfig={...appConfig,_djAdminReviewFallback:{version,generation,at:Date.now(),rows:rows.map(djPublicReview).filter(Boolean)}};
  void publicCache("main",appConfig);djAdminReviewRetry=0;mountFeedback();
 }catch(e){djAdminReviewRetry=Date.now()+djOptionalRetryDelay(e,15*60000);console.warn("Public reviews preview unavailable",e.code);}})();
 djAdminReviewJob=work;try{await work;}finally{if(djAdminReviewJob===work)djAdminReviewJob=null;}
}
function mountFeedback(){
 if(state.screen!=='home')return;const main=document.querySelector('.home-main');if(!main)return;
 if(state.isAdmin)void djEnsureAdminReviews();
 let host=$('djFeedback');if(!host){host=document.createElement('section');host.id='djFeedback';main.append(host);}
 const rows=state.isAdmin?djAdminReviewSummary().rows:experienceSession?.reviews||[];
 host.innerHTML='<div class="home-section-title"><h3>Student experiences</h3><button type="button" class="btn btn-ghost btn-sm" id="viewMoreExperience">View more</button></div><div class="dj-feedback-grid">'+dreamJapanReviewCards(rows.slice(0,3))+'</div>';
 $('viewMoreExperience').onclick=()=>modal('Student experiences','<div class="dj-feedback-grid dj-review-list">'+dreamJapanReviewCards(state.isAdmin?djAdminReviewSummary().rows:experienceSession?.reviews||[])+'</div>',[{label:'Close',cls:'btn-ghost'},{label:'Add your experience here',cls:'btn-primary',onClick:()=>{openSuccessFeedback();},keepOpen:true}]);
}
let djAdminPreviewSession=null;
let djAdminScopedMemory=null;
function djAdminScopedNoticeKey(){return "dj_admin_broadcast_preview:"+String(state.user?.uid||"");}
function djAdminScopedNoticeCache(config=appConfig){if(!state.isAdmin||!state.user)return null;let disk=null;try{disk=JSON.parse(djLocalStorage.getItem(djAdminScopedNoticeKey())||"null");}catch{}for(const saved of [djAdminScopedMemory,disk])if(saved?.uid===state.user.uid&&saved.version===djContentVersion("notices",config)&&saved.generation===(Number(config.optimization?.version)||1)&&Array.isArray(saved.rows)){djAdminScopedMemory=saved;return saved;}return null;}
function djAdminBroadcastNotice(d){const n=d.data(),audience=n.audience||"all";if(n.targetUid!=="all"||n.active!==true||!["all","free","premium","expired","new"].includes(audience))return null;const clean=djPublicNotice({id:d.id,data:()=>({...n,audience:"all"})});return clean?{...clean,audience}:null;}
function djAdminConfiguredNoticeSummary(config=appConfig){
 const entry=config.publicContent?.notices,version=djContentVersion("notices",config);
 if(entry?.version!==version||entry.unavailable===true||typeof entry.payload!=="string")return {rows:[],partial:true,valid:false};
 try{const data=JSON.parse(entry.payload),rows=Array.isArray(data)?data:data?.rows;
  return {rows:Array.isArray(rows)?rows.filter(n=>n?.targetUid==="all"&&n.active===true&&(!n.audience||n.audience==="all")):[],partial:!Array.isArray(rows)||data?.hasScopedNotices===true,valid:Array.isArray(rows)};
 }catch{return {rows:[],partial:true,valid:false};}
}
function djAdminNoticeSummary(config=appConfig){
 const shared=djAdminConfiguredNoticeSummary(config),saved=config._djAdminNoticeFallback;
 const matchingSaved=saved&&saved.version===djContentVersion("notices",config)&&saved.generation===(Number(config.optimization?.version)||1)&&Array.isArray(saved.rows);
 const publicRows=shared.valid&&!shared.partial?shared.rows:[...shared.rows,...(matchingSaved?saved.rows:[])];
 const scoped=shared.valid&&!shared.partial?null:djAdminScopedNoticeCache(config),rows=[...publicRows,...(scoped?.rows||[])].filter(n=>n?.targetUid==="all"&&n.active===true);
 return {rows:[...new Map(rows.map(n=>[n.id,n])).values()],partial:!shared.valid&&!matchingSaved||shared.partial&&!scoped,valid:shared.valid||!!matchingSaved||!!scoped};
}
let djAdminNoticeFallbackJob=null,djAdminNoticeFallbackRetry=0;
async function djEnsureAdminNoticeFallback(){
 // Admin sees broadcasts across audiences, never a notification targeted to an individual UID.
 if(!state.isAdmin||!state.user||!state.authoritativeProfile||!djMainCheckedAt||state.screen==="admin"||state.exam||state.practice||document.hidden||navigator.onLine===false)return;
 const shared=djAdminConfiguredNoticeSummary();
 if(shared.valid&&!shared.partial)return;
 const version=djContentVersion("notices"),generation=djDataVersion(),saved=appConfig._djAdminNoticeFallback,scoped=djAdminScopedNoticeCache(),now=Date.now();
 if(scoped&&now>=scoped.at&&now-scoped.at<djContentCheckIntervalMs()&&(shared.valid||saved&&saved.version===version&&saved.generation===generation&&Array.isArray(saved.rows)))return;
 if(djAdminNoticeFallbackJob||now<djAdminNoticeFallbackRetry)return;
 const uid=state.user.uid,authAt=authGeneration;
 const work=(async()=>{
  try{
   const legacy=shared.valid?null:await djReadSmallSummary("notices","globalNotices"),oldRows=Array.isArray(legacy)?legacy:legacy?.rows;
   let rows;
   if(Array.isArray(oldRows)&&!legacy?.hasScopedNotices)rows=oldRows.filter(n=>n?.targetUid==="all"&&n.active===true&&(!n.audience||n.audience==="all"));
   else{
    const snap=await getDocsFromServer(query(collection(db,"appNotifications"),where("targetUid","==","all"),where("active","==",true),limit(100)));
    rows=snap.docs.map(djAdminBroadcastNotice).filter(Boolean);
   }
   if(state.user?.uid!==uid||authGeneration!==authAt||!state.isAdmin||djContentVersion("notices")!==version||djDataVersion()!==generation)return;
   const current=djAdminConfiguredNoticeSummary();if(current.valid&&!current.partial)return;
   const at=Date.now(),publicRows=rows.filter(n=>!n.audience||n.audience==="all"),scopedRows=rows.filter(n=>n.audience&&n.audience!=="all");
   // Keep audience-specific broadcast previews out of the shared config cache.
   const scopedEntry={uid,version,generation,at,rows:scopedRows};djAdminScopedMemory=scopedEntry;try{djLocalStorage.setItem(djAdminScopedNoticeKey(),JSON.stringify(scopedEntry));}catch{}
   appConfig={...appConfig,_djAdminNoticeFallback:{version,generation,at,rows:publicRows}};
   await publicCache("main",appConfig);djAdminNoticeFallbackRetry=0;mountNotifications();mountHomeNotices();
  }catch(e){djAdminNoticeFallbackRetry=Date.now()+djOptionalRetryDelay(e,15*60000);console.warn("Admin public notice fallback unavailable",e.code);}
 })();
 djAdminNoticeFallbackJob=work;try{await work;}finally{if(djAdminNoticeFallbackJob===work)djAdminNoticeFallbackJob=null;}
}
function djAdminNoticePreviewState(){
 const scope=String(state.user?.uid||"")+":"+djContentVersion("notices");
 if(djAdminPreviewSession?.scope!==scope)djAdminPreviewSession={scope,dismissed:new Set()};
 return djAdminPreviewSession;
}
function djAdminNoticePreviewRows(placement,now=Date.now()){
 if(!state.isAdmin||!state.user||["admin","exam","practice","loading"].includes(state.screen))return [];
 const preview=djAdminNoticePreviewState(),all=djAdminNoticeSummary().rows;
 return [...new Map(all.map(n=>[n.id,n])).values()].filter(n=>n.targetUid==="all"&&n.active===true&&
  (placement==="home"?n.placement==="home":n.placement!=="home")&&(!n.screen||n.screen==="all"||n.screen===state.screen)&&
  (!n.startsAt||securityMs(n.startsAt)<=now)&&(!n.expiresAt||securityMs(n.expiresAt)>now)&&!preview.dismissed.has(n.id)).sort((a,b)=>securityMs(b.createdAt)-securityMs(a.createdAt));
}
function djAdminNoticePreviewCards(rows,home){return rows.map(n=>'<article class="'+(home?'':'card dj-notice ')+'notice-'+(n.type==='invite'?'invite':n.type==='warning'?'warning':'announcement')+'">'+noticeCardBody(n)+'</article>').join("");}
function djBindAdminNoticePreview(host){
 host.querySelectorAll("[data-dismiss-notice]").forEach(b=>b.onclick=()=>{djAdminNoticePreviewState().dismissed.add(b.dataset.dismissNotice);mountNotifications();mountHomeNotices();});
 host.querySelectorAll("[data-notice-invite]").forEach(b=>b.onclick=()=>openInvite());
}
function djMountAdminNoticePreview(placement){
 const home=placement==="home",id=home?"homeNoticeCards":"djNotifications",parent=home?document.querySelector(".home-main"):document.body;
 if(!state.isAdmin||!state.user||!parent||["admin","exam","practice","loading"].includes(state.screen)||home&&state.screen!=="home"){ $(id)?.remove();return; }
 if(home)void djEnsureAdminNoticeFallback();
 const summary=djAdminNoticeSummary(),rows=djAdminNoticePreviewRows(placement);
 const incomplete=home&&summary.partial;
 if(!rows.length&&!incomplete){$(id)?.remove();return;}
 let host=$(id);if(!host){host=document.createElement(home?"section":"aside");host.id=id;host.className=home?"dj-home-notices":"dj-notifications";host.setAttribute("aria-label","Student notification preview");if(home&&$("djFeedback"))$("djFeedback").before(host);else parent.append(host);}
 host.hidden=!home&&!!document.querySelector("#modal.show");const sig=JSON.stringify([rows,incomplete]);if(host.dataset.signature===sig)return;host.dataset.signature=sig;
 host.innerHTML=djAdminNoticePreviewCards(rows,home);
 djBindAdminNoticePreview(host);
}
function mountNotifications(){if(state.isAdmin){djMountAdminNoticePreview("center");return;}const s=experienceSession;if(!s||!state.user)return;let host=$('djNotifications');if(!host){host=document.createElement('aside');host.id='djNotifications';host.className='dj-notifications';host.setAttribute('aria-live','polite');document.body.append(host);}host.hidden=state.screen==='admin'||!!document.querySelector('#modal.show');const rows=s.notifications.filter(n=>n.placement!=='home'&&(!['exam','practice'].includes(state.screen)||n.localSecurity)&&noticeEligible(n)).sort((a,b)=>Number(!!b.localSecurity)-Number(!!a.localSecurity)||securityMs(b.createdAt)-securityMs(a.createdAt));const sig=JSON.stringify(rows);if(host.dataset.signature===sig)return;host.dataset.signature=sig;host.innerHTML=rows.map(n=>'<article class="card dj-notice notice-'+(n.type==='invite'?'invite':n.type==='warning'?'warning':'announcement')+'">'+noticeCardBody(n)+'</article>').join('');bindNoticeButtons(host,rows);}


function profileExperienceHTML(){return '<button type="button" class="btn btn-block invite-earn" id="openInvite"><span aria-hidden="true">✦</span> '+(experienceConfig.referralEnabled===false?'Invite friend · Rewards paused':'Invite friend and earn both RS.'+rewardAmount(experienceConfig))+' <span aria-hidden="true">↗</span></button>';}

async function mountProfileExperience(){if(!$('djProfileExperience')){const profile=document.querySelector('.profile-actions');if(!profile)return;const host=document.createElement('div');host.id='djProfileExperience';host.innerHTML=profileExperienceHTML();profile.before(host);}if($('openInvite'))$('openInvite').onclick=openInvite;}



function djFreeVisitCount(uid,local=djLocalStorage,session=djSessionStorage){
 const key="dj_free_visits_"+uid,marker="dj_free_visit_session_"+uid;
 try{let count=Math.max(0,Math.min(3,Number(local.getItem(key))||0));if(!session.getItem(marker)){count=Math.min(3,count+1);local.setItem(key,String(count));session.setItem(marker,"1");}return count;}catch{return 0;}
}
function mountFreeVisitChat(){
 if(state.screen!=="home"||!state.user||state.isAdmin||!state.profile||state.profile.premium||state.profile.premiumEverActivated||securityIsBlocked(state.profile))return;
 if(djFreeVisitCount(state.user.uid)<3||$("djFreeVisitChat"))return;
 const number=String(appConfig.whatsappNumber||"").replace(/\D/g,"");
 if(!/^\d{7,15}$/.test(number))return;
 const button=document.createElement("button");button.id="djFreeVisitChat";button.type="button";button.className="dj-free-whatsapp";button.setAttribute("aria-label","Chat with Dream Japan on WhatsApp");button.title="WhatsApp Chat";button.innerHTML='<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.7 11.7a8.7 8.7 0 0 1-13 7.6L3 20.5l1.2-4.6a8.7 8.7 0 1 1 16.5-4.2Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.1 7.3c.6-.2 1.1.9 1.4 1.5.2.5-.1.9-.5 1.3.8 1.8 2.1 3 3.9 3.8.5-.5.9-.8 1.4-.6l1.6.8c.5.3.5.9.1 1.5-.5.7-1.4 1-2.4.7-3.4-.8-6.5-3.8-7.2-7.1-.3-1 .7-1.7 1.7-1.9Z" fill="currentColor"/></svg>';
 button.onclick=()=>window.open("https://wa.me/"+number+"?text="+encodeURIComponent("Namaste Dream Japan! I would like to know more about Premium."),"_blank","noopener,noreferrer");
 $("app")?.append(button);
}
let djFreeVisitHiddenAt=0;
document.addEventListener("visibilitychange",()=>{
 if(document.hidden){djFreeVisitHiddenAt=Date.now();return;}
 if(djFreeVisitHiddenAt&&Date.now()-djFreeVisitHiddenAt>=30*60000&&state.user){try{djSessionStorage.removeItem("dj_free_visit_session_"+state.user.uid);}catch{}$("djFreeVisitChat")?.remove();mountFreeVisitChat();}
 djFreeVisitHiddenAt=0;
});
function experienceAfterRender(){
 mountFreeVisitChat();bindHomeStatsRefresh();bindPasswordToggles();if($('shareSuccessBtn'))$('shareSuccessBtn').onclick=openSuccessFeedback;
 document.querySelectorAll('[data-series]').forEach(b=>b.onclick=()=>navigate('sets',{group:b.dataset.series}));if($('startRandomMock'))$('startRandomMock').onclick=startRandomMock;
 if(experienceSession&&state.screen!=='past-sets'&&(experienceSession.pastLoaded||experienceSession.pastError)){experienceSession.pastLoaded=false;experienceSession.past=[];experienceSession.pastError='';}
 if(state.screen==='past-sets'){void loadPastList();if($('retryPastList'))$('retryPastList').onclick=()=>{experienceSession.pastLoaded=false;void loadPastList(true);};document.querySelectorAll('[data-past-start]').forEach(b=>b.onclick=()=>startPastMock(b.dataset.pastStart));}
 if(experienceSession&&state.screen!=='ai-tests')experienceSession.aiLoaded=false;if(state.user&&state.profile)void loadExperienceSession();if(state.screen==='ai-tests'){void loadAIList();if($('retryAIList'))$('retryAIList').onclick=()=>{experienceSession.aiLoaded=false;void loadAIList(true);};}
 document.querySelectorAll('[data-ai-start]').forEach(b=>b.onclick=()=>{const id=b.dataset.aiStart;modal('AI Mock Test','<p>The same timed exam rules apply. Japanese listening uses your device voice.</p><label><input type="checkbox" id="agreeAI"> I am ready to start.</label>',[{label:'Cancel',cls:'btn-ghost'},{label:'Start exam',keepOpen:true,onClick:()=>{if(!$('agreeAI').checked)return toast('Confirm you are ready.','warn');void startAIMock(id);}}]);});
 mountFeedback();mountNotifications();mountHomeNotices();if(state.screen==='profile')void mountProfileExperience();
 mountReviewManagement();mountAdditionalOfficialSets();if(state.isAdmin&&state.screen==='admin'&&adminTab==='reports')void mountExtraReports();if(state.isAdmin&&state.screen==='admin'&&adminTab==='experience')mountCategoryManagement();
 if(state.screen==='home'){const main=document.querySelector('.home-tools-grid');if(main&&!$('allTestsHub')){const b=document.createElement('button');b.id='allTestsHub';b.className='home-tool';b.innerHTML='<span class="home-tool-icon">'+homeIcon('layers')+'</span><span class="home-tool-copy"><strong>All test modes</strong><span>See available tests</span></span>';b.onclick=()=>navigate('tests');main.append(b);}}
 if(state.isAdmin&&state.screen==='admin'){mountReviewManagement();djMountOptimization();}
 if(state.isAdmin&&state.screen==='admin'&&adminTab==='security'){mountSecurityControls();mountSecurityHistoryManager();organizeSecurityPanels();}
}
function renderExperienceAdminContent(){return '<section class="card dj-management"><h3>Set and question management</h3><p>Official tests: use the existing question editor and settings below. AI and imported past sets share this editor.</p><div class="toolbar"><button class="btn btn-ghost" data-admin-tab="questions">Official questions</button><button class="btn btn-ghost" data-admin-tab="settings">Official sets / import / export</button></div><label>Collection<select class="input" id="extraKind"><option value="ai">AI Mock Tests</option><option value="past">Past Mock Tests</option><option value="officialDec">December – January (new sets)</option><option value="officialOct">October – November (new sets)</option></select></label><div id="aiAdminSets">Open this section to load sets.</div><div class="toolbar"><button class="btn btn-primary" id="newExtraSet">New set</button><button class="btn btn-ghost" id="downloadPrompt">AI prompt</button><button class="btn btn-ghost" id="downloadSchema">JSON schema</button><button class="btn btn-ghost" id="downloadExample">Example JSON</button></div><label>Complete set JSON<textarea id="aiBankJSON" class="input" rows="12"></textarea></label><div class="toolbar"><button class="btn btn-primary" id="saveAIBank">Validate and save set</button><button class="btn btn-ghost" id="downloadExtraSet">Download set</button><button class="btn btn-ghost" id="addExtraQuestion">Add question</button></div><div id="extraQuestions"></div><p id="extraStatus" role="status"></p></section><section class="card mt-2"><h3>Rules and security policy</h3><p>Manage account rules, warnings and restrictions in Security.</p><button type="button" class="btn btn-ghost" data-admin-tab="security">Open Security settings</button></section><section class="card mt-2"><h3>Notifications</h3><form id="notificationForm"><input type="hidden" name="noticeId"><label>Type<select class="input" name="noticeType"><option value="announcement">Announcement</option><option value="invite">Invite friends</option><option value="warning">Warning</option><option value="message">Message</option></select></label><label>Student group<select class="input" name="audience"><option value="all">All students</option><option value="free">Free students</option><option value="premium">Current premium</option><option value="expired">Expired premium</option><option value="new">Joined in last 30 days</option></select></label><label>Screen<select class="input" name="screen"><option value="all">Any screen</option><option value="home">Home</option><option value="profile">Profile</option><option value="tests">Tests</option><option value="exam">During exam</option><option value="practice">During practice</option></select></label><label>Target UID (all for everyone)<input class="input" name="targetUid" value="all" required></label><label>Placement<select class="input" name="placement"><option value="center">Center notification</option><option value="home">Home horizontal card</option></select></label><label>Delivery<select class="input" name="trigger"><option value="manual">Manual / scheduled</option><option value="login">Automatic on app login</option><option value="invite">Automatic after invite saved</option></select></label><label>Display duration (seconds, 0 = until dismissed)<input class="input" name="displaySeconds" type="number" min="0" max="86400" value="0"></label><label>Repeat after hours (0 = once)<input class="input" name="repeatHours" type="number" min="0" max="8760" value="0"></label><label>Title<input class="input" name="title" maxlength="120" required></label><label>Message<textarea class="input" name="message" maxlength="4000" required></textarea></label><label>Start (local time)<input class="input" name="startsAt" type="datetime-local"></label><label>Expiry (local time)<input class="input" name="expiresAt" type="datetime-local"></label><label><input type="checkbox" name="closeable" checked> Allow dismissal</label><button class="btn btn-primary">Save notification</button><button type="button" class="btn btn-ghost" id="newNotice">New notification</button><p id="noticeEditMode" class="muted small">Creating a new notification</p></form><div id="adminNotices">Open this section to load notifications.</div></section><section class="card mt-2"><h3>Student experiences</h3><div id="feedbackQueue">Open this section to load student experiences.</div></section><section class="card mt-2"><h3>Referral rewards</h3><p>Both students receive the configured credit on the invited student’s first verified premium payment. Default: Rs.50 each. Credit is an accounting record; it does not transfer money.</p><p>For safe rollout, only accounts created after campaign activation qualify. Existing members can share codes and earn as referrers. Use the updated payment approval screen after activation.</p><button class="btn btn-primary" id="startReferralCampaign">'+(experienceConfig.referralStartAt?'Campaign already active':'Activate campaign')+'</button><button class="btn btn-ghost" id="loadRewards">View rewards</button><div id="rewardRows"></div></section>';}
function validateImportRows(rows){if(!Array.isArray(rows)||!rows.length||rows.length>500)throw Error('Provide 1–500 question rows.');rows.forEach(validateRawQuestion);const ids=new Set();const clean=rows.map(r=>{const q=normalizeRow(r);validateRawQuestion(q);q.passage=passageHTML(q.passage);q.id ||= uuid();if(q.id.length>160)throw Error('Question ID exceeds 160 characters.');if(ids.has(q.id))throw Error('Duplicate question ID: '+q.id);ids.add(q.id);return q;});if(new TextEncoder().encode(JSON.stringify(clean)).length>700000)throw Error('Bank exceeds the safe 700 KB limit.');return clean;}
function bindExperienceAdmin(){
 const guard=fn=>async e=>{e?.preventDefault();const b=e?.submitter||e?.currentTarget;if(b?.tagName==='BUTTON')b.disabled=true;try{await fn(e);}catch(err){toast(err.message,'err');}finally{if(b?.tagName==='BUTTON')b.disabled=false;}};
 $('extraKind').onchange=()=>loadAdminAI();$('newExtraSet').onclick=()=>{$('aiBankJSON').value=JSON.stringify(extraTemplate($('extraKind').value),null,2);drawExtraQuestions();};
 $('saveAIBank').onclick=guard(()=>saveManagedExtra());$('downloadExtraSet').onclick=guard(()=>{const set=JSON.parse($('aiBankJSON').value);validateImportRows(set.rows);downloadJSON(set.id+'.json',set);});
 $('addExtraQuestion').onclick=()=>editExtraQuestion();$('downloadExample').onclick=()=>downloadJSON('dream-japan-ai-example.json',extraTemplate('ai'));
 $('downloadSchema').onclick=()=>downloadJSON('dream-japan-set.schema.json',extraSchema());$('downloadPrompt').onclick=()=>downloadTextFile('dream-japan-ai-prompt.txt','Create a Japanese JFT BASIC mock test as one JSON object matching the attached schema and example. Use 50 different questions: sv=12, ce=12, lc=13, rc=13. Use 3 or 4 nonempty choices, a correct answer A/B/C/D, no invented media links, and audio="tts:日本語の会話" for listening. Reading passages may use safe p, br, strong, ruby, rt and table markup without attributes or scripts. Set id to a unique ai_ identifier, idx to an unused integer 1001–899999, access to free or premium, isPublished to false for initial review, duration=60, totalMarks=250, passMarks=200. Do not include Markdown fences. Return only JSON. Review Japanese correctness and answer keys before publishing.');
 bindNotificationEditor();
 $('startReferralCampaign').onclick=guard(async()=>{if(experienceConfig.referralStartAt)return toast('Campaign is already active.','ok');if(!await confirmAction('Activate referrals for new accounts from now? Existing accounts will not receive retroactive buyer rewards. Use this updated admin payment approval screen after activation.'))return;await setDoc(doc(db,'appConfig','experience'),{referralStartAt:serverTimestamp()},{merge:true});const snap=await getDocFromServer(doc(db,'appConfig','experience'));experienceConfig={...EXPERIENCE_DEFAULTS,...snap.data()};applyExperienceLabels();$('startReferralCampaign').textContent='Campaign active';});
 mountRewardSettings();$('loadRewards').onclick=()=>loadRewardRows();bindExperiencePanels();
}
async function loadAdminNotices(force=true){try{if(force)djInvalidateAdminPages("admin-notices:");const snap=await memoRead("admin-notices:"+djDataVersion(),()=>getDocsFromServer(query(collection(db,'appNotifications'),orderBy('createdAt','desc'),limit(50))),5*60000);if(!$('adminNotices'))return;$('adminNotices')._noticeRows=snap.docs;$('adminNotices').innerHTML=snap.docs.map(d=>'<div class="dj-management-row"><strong>'+esc(d.data().title)+'</strong><span>'+esc(d.data().targetUid)+'</span><button class="btn btn-ghost btn-sm" data-edit-notice="'+esc(d.id)+'">Edit</button><button class="btn btn-ghost btn-sm" data-toggle-notice="'+esc(d.id)+'">'+(d.data().active?'Disable':'Enable')+'</button><button class="btn btn-ghost btn-sm" data-delete-notice="'+esc(d.id)+'">Delete</button></div>').join('');document.querySelectorAll('[data-delete-notice]').forEach(b=>b.onclick=()=>modal('Delete notification','<p>Remove this notification?</p>',[{label:'Cancel'},{label:'Delete',onClick:async()=>{try{await deleteDoc(doc(db,'appNotifications',b.dataset.deleteNotice));await loadAdminNotices();}catch(e){toast(e.message,'err');}}}]));document.querySelectorAll('[data-toggle-notice]').forEach(b=>b.onclick=async()=>{try{const row=snap.docs.find(d=>d.id===b.dataset.toggleNotice).data();await updateDoc(doc(db,'appNotifications',b.dataset.toggleNotice),{active:!row.active});await loadAdminNotices();}catch(e){toast(e.message,'err');}});document.querySelectorAll('[data-edit-notice]').forEach(b=>b.onclick=()=>{const row=snap.docs.find(d=>d.id===b.dataset.editNotice).data(),f=$('notificationForm').elements;f.noticeId.value=b.dataset.editNotice;for(const k of ['noticeType','audience','screen','placement','trigger','displaySeconds','repeatHours','targetUid','title','message'])f[k].value=row[k==='noticeType'?'type':k]??({noticeType:'announcement',audience:'all',screen:'all',placement:'center',trigger:'manual',displaySeconds:0,repeatHours:0}[k]??'');f.closeable.checked=row.closeable!==false;for(const k of ['startsAt','expiresAt']){const ms=securityMs(row[k]);f[k].value=ms?new Date(ms-new Date(ms).getTimezoneOffset()*60000).toISOString().slice(0,16):'';}$('noticeEditMode').textContent='Editing '+b.dataset.editNotice+' — use New notification to create another';$('notificationForm').dataset.createdAt=String(securityMs(row.createdAt));$('notificationForm').dataset.active=String(row.active!==false);$('notificationForm').scrollIntoView({block:'start'});});}catch(e){toast(e.message,'err');}}
async function loadAdminAI(){const spec=extraCollection($('extraKind')?.value||'ai');try{const snap=await getDocFromServer(doc(db,'appConfig',spec.catalog));if(!$('aiAdminSets'))return;const sets=(snap.data()?.sets||[]).filter(s=>!spec.group||s.group===spec.group);$('aiAdminSets').innerHTML=sets.map(s=>'<div class="dj-management-row"><strong>'+esc(s.name)+'</strong><span>'+(s.isPublished?'Published':'Draft')+' · '+esc(s.access||'premium')+'</span><button class="btn btn-ghost btn-sm" data-edit-extra="'+esc(s.id)+'">Edit / download</button><button class="btn btn-danger btn-sm" data-delete-extra="'+esc(s.id)+'">Delete</button></div>').join('')||'<p>No sets yet.</p>';document.querySelectorAll('[data-edit-extra]').forEach(b=>b.onclick=async()=>{try{const bank=await getDocFromServer(doc(db,spec.bank,b.dataset.editExtra));$('aiBankJSON').value=JSON.stringify({...sets.find(s=>s.id===b.dataset.editExtra),rows:bank.data()?.rows||[]},null,2);drawExtraQuestions();}catch(e){toast(e.message,'err');}});document.querySelectorAll('[data-delete-extra]').forEach(b=>b.onclick=async()=>{if(!await confirmAction('Delete this set and its questions? Saved private results and historical ranking remain. Export a backup first.'))return;try{await deleteManagedSet(spec,b.dataset.deleteExtra);if(experienceSession){experienceSession.aiLoaded=false;experienceSession.pastLoaded=false;experienceSession.officialLoaded=false;}await loadAdminAI();}catch(e){toast(e.message,'err');}});}catch(e){if($('aiAdminSets'))$('aiAdminSets').textContent=e.message;}}
async function loadReviewQueue(more=false,force=true){const host=$('feedbackQueue');if(!host)return;try{if(force&&!more)djInvalidateAdminPages("admin-feedback:");const cursor=more?host._cursor:null,page=await memoRead("admin-feedback:"+djDataVersion()+":"+(cursor?.id||"first"),()=>getDocsFromServer(query(collection(db,'studentFeedback'),orderBy('updatedAt','desc'),...(cursor?[startAfter(cursor)]:[]),limit(20))),5*60000),snap={docs:more?[...(host._rows||[]),...page.docs]:page.docs};host._rows=snap.docs;host._cursor=page.docs.at(-1);if(!$('feedbackQueue'))return;$('feedbackQueue').innerHTML=snap.docs.map(d=>'<article class="card mt-2"><strong>'+esc(d.data().name)+'</strong><p>'+esc(d.data().text)+'</p><p>'+Number(d.data().rating)+' stars · '+esc(d.data().status)+'</p><button class="btn btn-primary btn-sm" data-feedback-id="'+esc(d.id)+'" data-feedback-status="approved">Approve / show</button><button class="btn btn-ghost btn-sm" data-feedback-id="'+esc(d.id)+'" data-feedback-status="hidden">Hide</button><button class="btn btn-danger btn-sm" data-delete-feedback="'+esc(d.id)+'">Delete</button></article>').join('')||'<p>No reviews.</p>';if(page.size===20){host.insertAdjacentHTML('beforeend','<button type="button" class="btn btn-ghost" id="feedbackMore">Load older feedback</button>');$('feedbackMore').onclick=()=>loadReviewQueue(true,false);}document.querySelectorAll('[data-feedback-id]').forEach(b=>b.onclick=async()=>{try{const row=snap.docs.find(d=>d.id===b.dataset.feedbackId).data(),batch=writeBatch(db);batch.update(doc(db,'studentFeedback',b.dataset.feedbackId),{status:b.dataset.feedbackStatus,verifiedBy:state.user.uid,verifiedAt:serverTimestamp()});const pub=doc(db,'publicReviews',b.dataset.feedbackId);if(b.dataset.feedbackStatus==='approved')batch.set(pub,{name:row.name,text:row.text,rating:row.rating,publishedAt:serverTimestamp()});else batch.delete(pub);await batch.commit();await loadReviewQueue();}catch(e){toast(e.message,'err');}});document.querySelectorAll('[data-delete-feedback]').forEach(b=>b.onclick=async()=>{if(!await confirmAction('Delete this feedback?'))return;try{const batch=writeBatch(db);batch.delete(doc(db,'studentFeedback',b.dataset.deleteFeedback));batch.delete(doc(db,'publicReviews',b.dataset.deleteFeedback));await batch.commit();await loadReviewQueue();}catch(e){toast(e.message,'err');}});}catch(e){if($('feedbackQueue'))$('feedbackQueue').textContent=e.message;}}

/* Spark plan: no Cloud Functions, service-account key or paid backend. */
const sparkDay=now=>Math.floor((now+20700000)/86400000);
const SPARK_EVENTS=['copy','shortcut','rapid','menu','imageSave','audioSave','paste','capture','login'];
function sparkCustomRules(policy){return (Array.isArray(policy.customRules)?policy.customRules:[]).slice(0,5);}
function sparkUpdate(old,event,policy,uid,now,timestamp,reset=0){
 const dayKey=sparkDay(now),same=old.dayKey===dayKey,counts={};for(const key of SPARK_EVENTS)counts[key]=(same?Number(old.counts?.[key])||0:0)+(key==='capture'?event.captureSignals||0:event.counts[key]||0);
 const thresholds=policy.captureThresholds||[3,5,7],minutes=policy.captureMinutes||[60,720,1440],tier=counts.capture>=thresholds[2]?3:counts.capture>=thresholds[1]?2:counts.capture>=thresholds[0]?1:0,prior=same?old.captureStage||0:0;
 const block=policy.captureAutoBlock===true&&event.captureSignals>0&&tier>prior,warn=policy.captureAutoWarn!==false&&event.captureSignals>0;
 const next={dayKey,counts,captureStage:block?tier:prior,lastEvent:event.id,updatedAt:timestamp,captureReason:block?(policy.captureReason||EXPERIENCE_DEFAULTS.captureReason):old.captureReason||'',warningAt:warn?timestamp:old.warningAt||null,warningMessage:warn?(policy.warningMessage||EXPERIENCE_DEFAULTS.warningMessage):old.warningMessage||'',custom:{}};
 for(let t=1;t<=3;t++){next['cap'+t+'At']=block&&tier===t?timestamp:old['cap'+t+'At']||null;next['cap'+t+'Minutes']=block&&tier===t?minutes[t-1]:old['cap'+t+'Minutes']||[60,720,1440][t-1];}
 const rules=sparkCustomRules(policy);
 for(let i=0;i<5;i++){const r=rules[i],prev=old.custom?.['r'+i]||{};if(!r){next.custom['r'+i]=prev;continue;}const windowMinutes=r.windowMinutes||1440,bucket=Math.floor((now+20700000)/(windowMinutes*60000)),sameRule=prev.counterId===r.id&&prev.windowKey===bucket,delta=r.event==='capture'?event.captureSignals||0:event.counts[r.event]||0,count=(sameRule?prev.count||0:0)+delta,key=[r.id,bucket];
 const trigger=r.enabled!==false&&(r.targetUid==='all'||r.targetUid===uid)&&count>=r.threshold&&JSON.stringify(prev.firedKey)!==JSON.stringify(key)&&delta>0;
 let decision=prev;if(trigger){const stronger=securityMs(prev.at)>reset&&(prev.action==='permanent'||prev.action==='temporary'&&r.action!=='permanent'&&securityMs(prev.at)+prev.minutes*60000>now+(r.action==='temporary'?r.minutes*60000:0));if(!stronger)decision={id:r.id,dayKey,action:r.action,minutes:r.action==='temporary'?r.minutes:0,message:r.message,at:timestamp};}
 next.custom['r'+i]={...decision,counterId:r.id,windowKey:bucket,count,firedKey:trigger?key:prev.firedKey||[]};
 }return next;
}
function sparkDecisions(profile,activity){const reset=securityMs(profile?.securityResetAt)||0,rows=[];if(!activity)return rows;for(let tier=1;tier<=3;tier++){const at=securityMs(activity['cap'+tier+'At']);if(at>reset)rows.push({action:'temporary',until:at+(activity['cap'+tier+'Minutes']||[60,720,1440][tier-1])*60000,at,message:activity.captureReason||experienceConfig.captureReason});}for(const r of Object.values(activity.custom||{})){const at=securityMs(r.at);if(at>reset)rows.push({...r,at,until:r.action==='temporary'?at+r.minutes*60000:0});}return rows;}
function sparkUntil(profile,activity=securitySession?.spark){return Math.max(0,...sparkDecisions(profile,activity).filter(r=>r.action==='temporary').map(r=>r.until));}
function sparkPermanent(profile,activity=securitySession?.spark){return sparkDecisions(profile,activity).some(r=>r.action==='permanent');}
function sparkReason(profile){const decisions=sparkDecisions(profile,securitySession?.spark);const permanent=decisions.find(r=>r.action==='permanent');if(permanent)return permanent.message;const strongest=decisions.filter(r=>r.action==='temporary').sort((a,b)=>b.until-a.until)[0];return strongest&&strongest.until>(securityMs(profile?.securityBlockUntil)||0)?strongest.message:profile?.securityBlockReason;}
function sparkWatch(user,session){
 session.spark=session.activity?.spark;sparkSyncAlerts(user,session);
}
function sparkSyncAlerts(user,session){
  const a=session.spark;if(!a)return;const notices=[];
  if(a.warningAt)notices.push({localSecurity:true,type:'warning',id:'spark-capture-'+securityMs(a.warningAt),targetUid:user.uid,title:'Security warning',message:CAPTURE_RULES_MESSAGE,createdAt:a.warningAt,active:true,closeable:true});
  for(const [key,r]of Object.entries(a.custom||{}))if(r.action==='warning')notices.push({localSecurity:true,type:'warning',id:'spark-'+key+'-'+securityMs(r.at),targetUid:user.uid,title:'Security warning',message:r.message,createdAt:r.at,active:true,closeable:true});
  if(experienceSession?.uid===user.uid){experienceSession.notifications=experienceSession.notifications.filter(n=>!n.id.startsWith('spark-')).concat(notices);mountNotifications();}
}
async function sparkEnsureReferral(){const uid=requireSession(),ref=doc(db,'referralAccounts',uid);return runTransaction(db,async tx=>{const [user,account]=await Promise.all([tx.get(doc(db,'users',uid)),tx.get(ref)]),u=user.data(),a=account.data();if(!u||securityIsBlocked(u))throw Error('Account unavailable');let code=a?.code||securityCode(uid),registry=doc(db,'referralCodes',code),existingCode=await tx.get(registry);for(let salt=1;!a&&existingCode.exists()&&existingCode.data().uid!==uid&&salt<=5;salt++){code=securityCode(uid+':'+salt);registry=doc(db,'referralCodes',code);existingCode=await tx.get(registry);}if(existingCode.exists()&&existingCode.data().uid!==uid)throw Error('Referral code unavailable. Contact support.');const locked=!!(a?.firstPremiumAt||u.premium||u.premiumEverActivated);if(!a){tx.set(ref,{code,balance:0,appliedCode:'',referredBy:'',appliedAt:null,locked,firstPremiumAt:locked?serverTimestamp():null,createdAt:serverTimestamp()});if(!existingCode.exists())tx.set(registry,{uid,createdAt:serverTimestamp()});}return {code,balance:a?.balance||0,appliedCode:a?.appliedCode||'',locked};});}
async function sparkApplyReferral(data){
 const uid=requireSession(),code=String(data.code||'').trim().toUpperCase();if(!/^DJ-[0-9]{12}$/.test(code))throw Error('Enter a valid Dream Japan referral code.');
 return runTransaction(db,async tx=>{const ref=doc(db,'referralAccounts',uid);const [user,account,registry]=await Promise.all([tx.get(doc(db,'users',uid)),tx.get(ref),tx.get(doc(db,'referralCodes',code))]);if(!account.exists())throw Error('Open Profile to generate your referral code first.');if(user.data()?.premium||user.data()?.premiumEverActivated||account.data().firstPremiumAt)throw Error('Referral is locked after your first premium activation.');if(!registry.exists())throw Error('Code not found.');if(registry.data().uid===uid)throw Error('You cannot refer yourself.');tx.update(ref,{appliedCode:code,referredBy:registry.data().uid,appliedAt:serverTimestamp()});return {ok:true};});
}
async function sparkPrepareMembershipReferral(tx,uid,user,action,context={}){
 if(!['approve','activate','grant','migration','revoke'].includes(action))return null;
 const ref=doc(db,'referralAccounts',uid),ledger=doc(db,'referralRewards',uid),account=await tx.get(ref),a=account.data()||{};
 let code=a.code||securityCode(uid),registry=doc(db,'referralCodes',code),reg=await tx.get(registry);for(let salt=1;!account.exists()&&reg.exists()&&reg.data().uid!==uid&&salt<=5;salt++){code=securityCode(uid+':'+salt);registry=doc(db,'referralCodes',code);reg=await tx.get(registry);}
 if(reg.exists()&&reg.data().uid!==uid)throw Error('Referral code collision; contact support.');
 const possible=action==='activate'&&!!context.rid&&context.request?.status==='approved'&&context.request?.activationStatus==='pending'&&securityMs(context.request.createdAt)>=securityMs(a.appliedAt)&&!user.premium&&!user.premiumEverActivated&&!a.firstPremiumAt&&!!a.appliedAt&&!!a.appliedCode&&!!a.referredBy&&a.referredBy!==uid;
 let amount=0,reward=false,inviterRef=null;
 if(possible){
  const [receipt,policy]=await Promise.all([tx.get(ledger),tx.get(doc(db,'appConfig','experience'))]),p=policy.data()||{},campaign=securityMs(p.referralStartAt);
  amount=rewardAmount(p);
  if(p.referralEnabled!==false&&amount>0&&campaign>0&&securityMs(user.createdAt)>=campaign&&!receipt.exists()){
   inviterRef=doc(db,'referralAccounts',a.referredBy);const [inviter,inviterUser]=await Promise.all([tx.get(inviterRef),tx.get(doc(db,'users',a.referredBy))]);reward=inviter.exists()&&inviterUser.exists();
  }
 }
 return ()=>{const timestamp=serverTimestamp();if(reward||!account.exists()||!a.locked||!a.firstPremiumAt||!a.code)tx.set(ref,{...a,code:a.code||code,balance:(a.balance||0)+(reward?amount:0),appliedCode:a.appliedCode||'',referredBy:a.referredBy||'',appliedAt:a.appliedAt||null,firstPremiumAt:a.firstPremiumAt||timestamp,locked:true,createdAt:a.createdAt||timestamp});if(!reg.exists())tx.set(registry,{uid,createdAt:timestamp});if(reward){tx.update(inviterRef,{balance:increment(amount)});tx.set(ledger,{uid,referredBy:a.referredBy,code:a.appliedCode,amountEach:amount,status:'credited',requestId:context.rid,verifiedBy:state.user.uid,createdAt:timestamp});for(const target of [uid,a.referredBy])tx.set(doc(db,'appNotifications','reward_'+uid+'_'+target),{targetUid:target,title:'Referral reward received',message:'NPR '+amount+' reward credit has been added to your profile.',active:true,closeable:true,createdAt:timestamp});}};
}

async function sparkCall(name,data={}){if(name==='ensureReferral')return sparkEnsureReferral();if(name==='applyReferral')return sparkApplyReferral(data);throw Error('Unknown Spark action');}
function sparkCombineGroups(groups){const users=new Map();for(const rows of groups)for(const r of rows){const count=Number(r.setCount)||0;if(!count)continue;const current=users.get(r.uid)||{uid:r.uid,name:r.name,setCount:0,points:0,totalTimeUsed:0};current.setCount+=count;current.points+=Number.isInteger(r.totalPercentage)?r.totalPercentage:Math.round(Number(r.averagePercentage)*count);current.totalTimeUsed+=Number(r.totalTimeUsed)||0;users.set(r.uid,current);}return [...users.values()].map(r=>({...r,averagePercentage:Math.round(r.points/r.setCount*100)/100})).sort((a,b)=>b.averagePercentage-a.averagePercentage||b.setCount-a.setCount||a.totalTimeUsed-b.totalTimeUsed||(a.uid<b.uid?-1:a.uid>b.uid?1:0)).slice(0,20);}


const DJ_OPT_FIELDS={cacheMinutes:{label:"Cache time",min:360,initial:360}};
function djNormalizeOptimization(raw={}){
 // The new shared setting deliberately defaults to six hours. Older individual
 // minute fields are retained in storage for older clients but do not override it.
 const n=Number(raw.cacheMinutes),cacheMinutes=Number.isInteger(n)&&n>=360&&n<=1440?n:360;
 const opts={cacheMinutes,contentCheckMinutes:60,rankingMinutes:cacheMinutes,progressMinutes:cacheMinutes,detailMinutes:cacheMinutes,auditMinutes:cacheMinutes,materialMinutes:1440};
 return {...opts,onlineMinutes:Math.max(10,Number.isInteger(Number(raw.onlineMinutes))?Math.min(1440,Number(raw.onlineMinutes)):10),noticeMinutes:360,reviewMinutes:360,plansMinutes:360,overviewMode:"manual",requestMode:"manual",noticeMode:"cached",reviewMode:"cached",materialLogging:raw.materialLogging!==false,version:Math.max(1,Number.isSafeInteger(Number(raw.version))?Number(raw.version):1)};
}
function djOptimization(){return djNormalizeOptimization(appConfig.optimization||{});}
function djCacheMs(key){return djOptimization()[key]*60000;}
function djDataVersion(){return Math.max(1,Number(appConfig.optimization?.version)||1);}
const DJ_RANK_GROUPS=['leaderboard','leaderboardDecJan','leaderboardAdditional'];
const djRankCacheMemory=new Map(),DJ_MIN_RANK_TTL=3600000;
function djCombinedRankData(rows){
 const valid=rows.filter(x=>Number.isInteger(x?.setCount)&&x.setCount>0);
 if(!valid.length)return null;
 const setCount=valid.reduce((n,r)=>n+r.setCount,0),points=valid.reduce((n,r)=>n+(Number.isInteger(r.totalPercentage)?r.totalPercentage:Math.round(r.averagePercentage*r.setCount)),0),
 totalTimeUsed=valid.reduce((n,r)=>n+Number(r.totalTimeUsed||0),0);
 if(!Number.isFinite(points)||points<0||points>setCount*100||!Number.isFinite(totalTimeUsed)||totalTimeUsed<0)throw Error('Invalid ranking data');
 return {name:String(valid[0].name||'Student').slice(0,80),averagePercentage:Math.round(points*100/setCount)/100,setCount,totalTimeUsed};
}
async function djSyncCombinedRank(uid){
 if(!state.user||(!state.isAdmin&&state.user.uid!==uid))throw Error('Account changed');
 const actor=state.user.uid;
 return runTransaction(db,async tx=>{
  const snaps=await Promise.all(DJ_RANK_GROUPS.map(name=>tx.get(doc(db,name,uid))));
  if(state.user?.uid!==actor)throw Error('Account changed');
  const summary=djCombinedRankData(snaps.map(snap=>snap.data()));
  if(summary)tx.set(doc(db,'leaderboardCombined',uid),{...summary,updatedAt:serverTimestamp()});
  // The new public ranking counts only the original twelve official sets.
  return djCombinedRankData(snaps.slice(0,2).map(snap=>snap.data()));
 });
}
const djRankSyncPending=new Set(),djRankDirty=new Map();
function djQueueRankSync(uid,newAttempt=false){
 if(state.user?.uid!==uid)return;if(newAttempt&&!state.isAdmin)djMarkLiveRankDue(uid);
 const token=String(Date.now())+":"+Math.random().toString(36).slice(2);
 djRankDirty.set(uid,token);try{djLocalStorage.setItem("dj_rank_pending_"+uid,token);}catch{}
 if(djRankSyncPending.has(uid))return;
 djRankSyncPending.add(uid);
 void (async()=>{let synced=false;try{
  for(let i=0;i<3&&state.user?.uid===uid;i++){
   const before=djRankDirty.get(uid),summary=await djSyncCombinedRank(uid);synced=true;if(summary&&djLiveRankRequested(uid))void djQueueLiveRank(uid,summary);
   let disk=null;try{disk=djLocalStorage.getItem("dj_rank_pending_"+uid);}catch{}
   if(djRankDirty.get(uid)===before&&(!disk||disk===before)){
    djRankDirty.delete(uid);try{djLocalStorage.removeItem("dj_rank_pending_"+uid);}catch{}break;
   }
   if(disk&&disk!==before&&djRankDirty.get(uid)===before)djRankDirty.set(uid,disk);
  }
 }catch(e){synced=false;console.warn("Ranking synchronization pending",e.code||e.message);}
 finally{djRankSyncPending.delete(uid);if(synced&&djRankDirty.has(uid)&&state.user?.uid===uid&&!state.exam&&!state.practice)queueMicrotask(()=>djQueueRankSync(uid));}})();
}
function djResumeRankSync(){
 const uid=state.user?.uid;if(!uid||state.exam||state.practice||djRankSyncPending.has(uid))return;
 let sourcePending=djRankDirty.has(uid);try{sourcePending ||= !!djLocalStorage.getItem("dj_rank_pending_"+uid);}catch{}if(sourcePending)djQueueRankSync(uid);else void djResumeLiveRank(uid);
}
function djCachedRanking(uid){
 let entry=djRankCacheMemory.get(uid);
 try{const persisted=JSON.parse(djLocalStorage.getItem('dj_rank_live_v1_cache_'+uid)||'null');if(persisted&&Number.isFinite(persisted.checkedAt)&&Array.isArray(persisted.rows)&&(!entry||persisted.checkedAt>=entry.checkedAt))entry=persisted;}catch{}
 if(!entry||!Number.isFinite(entry.checkedAt)||!Array.isArray(entry.rows))return null;
 return entry;
}
function djStoreRanking(uid,entry){
 djRankCacheMemory.set(uid,entry);
 try{djLocalStorage.setItem('dj_rank_live_v1_cache_'+uid,JSON.stringify(entry));}catch{}
}
function djCanFetchRanking(entry,now,ttl=DJ_MIN_RANK_TTL){return !entry||now-entry.checkedAt>=Math.max(DJ_MIN_RANK_TTL,ttl);}

// New leaderboard: one bounded public projection document, no historical fallback.
// Alias ownership is enforced by additive Firestore rules. Public rows never include Firebase UID.
const DJ_LIVE_RANK_MAX=1000,djLiveDueMemory=new Map(),djLiveRankJobs=new Map();
function djLiveRankRef(){return doc(db,"rankingSnapshots","liveV1");}
function djLiveDueKey(uid){return "dj_live_rank_due_"+uid;}
function djLivePendingKey(uid){return "dj_live_rank_pending_"+uid;}
function djLiveRankRequested(uid){const memory=djLiveDueMemory.get(uid)||null;try{const disk=djLocalStorage.getItem(djLiveDueKey(uid));return disk&&(!memory||Number(disk.split(":")[0])>=Number(memory.split(":")[0]))?disk:memory;}catch{return memory;}}
function djMarkLiveRankDue(uid){const token=Date.now()+":"+Math.random().toString(36).slice(2);djLiveDueMemory.set(uid,token);try{djLocalStorage.setItem(djLiveDueKey(uid),token);}catch{}return token;}
function djLiveRankClearDue(uid,token){if(djLiveRankRequested(uid)!==token)return;djLiveDueMemory.delete(uid);try{djLocalStorage.removeItem(djLiveDueKey(uid));djLocalStorage.removeItem(djLivePendingKey(uid));}catch{}}
function djLiveRankEligible(uid){return !!uid&&state.user?.uid===uid&&!state.isAdmin&&state.authoritativeProfile&&state.profile?.status==="active"&&!securityIsBlocked(state.profile)&&!deploymentReadOnly()&&navigator.onLine!==false;}
function djLiveRankRow(row){
 const averagePercentage=Number(row?.averagePercentage),setCount=Number(row?.setCount),totalTimeUsed=Number(row?.totalTimeUsed);
 if(!Number.isFinite(averagePercentage)||averagePercentage<0||averagePercentage>100||!Number.isSafeInteger(setCount)||setCount<1||setCount>12||!Number.isFinite(totalTimeUsed)||totalTimeUsed<0)return null;
 const raw=String(row?.name||"Student"),name=raw.includes("@")||Array.from(raw).length>80?"Student":raw;
 return {name,averagePercentage,setCount,totalTimeUsed};
}
function djLiveRankPoints(row){return Math.round(Math.round(row.averagePercentage*row.setCount)*100/12)/100;}
function djLiveRankTop(entries){
 if(!entries||typeof entries!=="object"||Array.isArray(entries))return [];
 return Object.entries(entries).filter(([key])=>/^[a-f0-9]{32}$/.test(key)).map(([key,row])=>({key,row:djLiveRankRow(row)})).filter(x=>x.row).sort((a,b)=>djLiveRankPoints(b.row)-djLiveRankPoints(a.row)||b.row.averagePercentage-a.row.averagePercentage||a.row.totalTimeUsed-b.row.totalTimeUsed||a.key.localeCompare(b.key)).slice(0,10).map(x=>x.row);
}
async function djWriteLiveRankRow(uid,row,token){
 if(!djLiveRankEligible(uid)||djLiveRankRequested(uid)!==token)throw Error("Student account changed");
 const board=alias=>({schemaVersion:1,updatedAt:serverTimestamp(),entries:{[alias]:row}});
 let alias=state.profile?.leaderboardAlias;
 if(/^[a-f0-9]{32}$/.test(alias||"")){await setDoc(djLiveRankRef(),board(alias),{merge:true});return;}
 // First submission assigns the alias in the existing private profile and
 // merges one ranking row atomically. Rule checks prevent alias collisions.
 const bytes=crypto.getRandomValues(new Uint8Array(16));alias=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
 const b=writeBatch(db);b.update(doc(db,"users",uid),{leaderboardAlias:alias});b.set(djLiveRankRef(),board(alias),{merge:true});
 try{await b.commit();if(djLiveRankEligible(uid)&&!state.profile.leaderboardAlias)state.profile={...state.profile,leaderboardAlias:alias};}
 catch(error){
  // A concurrent login may already have initialized this student's alias.
  // Unexpected errors never trigger scans or extra writes.
  if(!["permission-denied","already-exists"].includes(error.code))throw error;
  const profile=await freshProfile();alias=profile?.leaderboardAlias;
  if(!djLiveRankEligible(uid)||djLiveRankRequested(uid)!==token||!/^[a-f0-9]{32}$/.test(alias||""))throw error;
  await setDoc(djLiveRankRef(),board(alias),{merge:true});
 }
}
const djLivePendingMemory=new Map();
function djLivePendingGet(uid){let data=djLivePendingMemory.get(uid);try{const disk=JSON.parse(djLocalStorage.getItem(djLivePendingKey(uid))||"null");if(disk&&(!data||disk.at>data.at))data=disk;}catch{}return data;}
function djLivePendingPut(uid,data){djLivePendingMemory.set(uid,data);try{djLocalStorage.setItem(djLivePendingKey(uid),JSON.stringify(data));}catch{}}
async function djQueueLiveRank(uid,summary){
 const token=djLiveRankRequested(uid),row=djLiveRankRow(summary);
 if(!token||!row||!djLiveRankEligible(uid))return;
 const pending={token,row,at:Date.now(),retryAt:0};djLivePendingPut(uid,pending);
 return djPublishLivePending(uid);
}
async function djPublishLivePending(uid){
 if(!djLiveRankEligible(uid)||djLiveRankJobs.has(uid))return;
 const job=(async()=>{
  for(let i=0;i<3&&djLiveRankEligible(uid);i++){
   const pending=djLivePendingGet(uid);if(!pending||pending.token!==djLiveRankRequested(uid)||Date.now()<pending.retryAt)return;
   try{
    if(!djLiveRankEligible(uid)||pending.token!==djLiveRankRequested(uid))continue;
    // A nested map merge writes only this student; no shared document read.
    await djWriteLiveRankRow(uid,pending.row,pending.token);
    if(djLiveRankRequested(uid)===pending.token){djLiveRankClearDue(uid,pending.token);djLivePendingMemory.delete(uid);const cached=djCachedRanking(uid);if(cached)djStoreRanking(uid,{...cached,checkedAt:0});clearFastReads("spark-combined-ranking");loadedViews.delete(uid+":combined-leaderboard");return;}
   }catch(error){if(djLiveRankRequested(uid)===pending.token)djLivePendingPut(uid,{...pending,retryAt:Date.now()+djOptionalRetryDelay(error,300000)});console.warn("Public ranking update pending",error.code||error.message);return;}
  }
 })();djLiveRankJobs.set(uid,job);try{await job;}finally{if(djLiveRankJobs.get(uid)===job)djLiveRankJobs.delete(uid);}
}
async function djResumeLiveRank(uid){
 if(!djLiveRankEligible(uid)||!djLiveRankRequested(uid)||djLiveRankJobs.has(uid))return;
 return onceJob("live-rank-resume",async()=>{
  const pending=djLivePendingGet(uid);if(pending&&Date.now()<pending.retryAt)return;
  if(pending&&!pending.retryAt){await djPublishLivePending(uid);return;}
  // Recovery reads only this student's two official rank summaries, not the leaderboard.
  try{const snaps=await Promise.all(DJ_RANK_GROUPS.slice(0,2).map(group=>getDocFromServer(doc(db,group,uid))));const summary=djCombinedRankData(snaps.map(snap=>snap.data()));if(summary&&djLiveRankEligible(uid))await djQueueLiveRank(uid,summary);}
  catch(error){if(pending)djLivePendingPut(uid,{...pending,retryAt:Date.now()+djOptionalRetryDelay(error,300000)});console.warn("Public ranking update deferred",error.code||error.message);}
 });
}
async function djReadPublicRanking(uid){
 const snap=await getDocFromServer(djLiveRankRef());if(state.user?.uid!==uid)throw Error("Account changed");
 if(!snap.exists())return {rows:[],dataAt:Date.now()};
 const data=snap.data();if(data.schemaVersion!==1||!data.entries||typeof data.entries!=="object")throw Error("Leaderboard unavailable");
 return {rows:djLiveRankTop(data.entries),dataAt:securityMs(data.updatedAt)||Date.now()};
}
async function sparkLoadLeaderboard(){
 if(!djIsTestShown("leaderboard"))return [];
 const uid=requireSession(),ttl=djOptimization().rankingMinutes*60000;
 return memoRead("spark-combined-ranking",async()=>{
  const fetchOnce=async()=>{
   if(state.user?.uid!==uid)return [];
   const cached=djCachedRanking(uid),now=Date.now();
   if(!djCanFetchRanking(cached,now,ttl)){state.rankingUpdatedAt=cached.dataAt||null;state.leaderboardError=cached.error||"";return cached.rows.slice(0,10);}
   djStoreRanking(uid,{checkedAt:now,dataAt:cached?.dataAt||null,rows:cached?.rows||[]});
   try{const {rows,dataAt}=await djReadPublicRanking(uid);if(state.user?.uid!==uid)return [];djStoreRanking(uid,{checkedAt:now,dataAt,rows});state.rankingUpdatedAt=dataAt;state.leaderboardError="";return rows;}
   catch(error){const rows=(cached?.rows||[]).slice(0,10),message="Leaderboard temporarily unavailable. Saved ranking retained.";djStoreRanking(uid,{checkedAt:now,dataAt:cached?.dataAt||null,rows,error:message});if(state.user?.uid===uid){state.rankingUpdatedAt=cached?.dataAt||null;state.leaderboardError=message;}return rows;}
  };
  return navigator.locks?.request?navigator.locks.request("dj-ranking-"+DJ_STORAGE_SCOPE+uid,fetchOnce):fetchOnce();
 },ttl);
}
async function djInitializeExistingRanks(){
 if(!state.isAdmin)throw Error('Admin only');
 const actor=state.user.uid,marker=doc(db,'appConfig','combinedRankingMigration');
 const old=await getDocFromServer(marker);if(old.data()?.completed===true){toast('Existing ranks already initialized.','ok');return;}
 // One-time migration only; each uid uses fresh transactional group data.
 const uids=new Set();
 for(const name of DJ_RANK_GROUPS){let cursor;for(;;){
  if(state.user?.uid!==actor||!state.isAdmin)throw Error('Admin session changed');
  const snap=await getDocsFromServer(query(collection(db,name),orderBy(documentId()),...(cursor?[startAfter(cursor)]:[]),limit(100)));
  snap.docs.forEach(d=>uids.add(d.id));if(snap.size<100)break;cursor=snap.docs.at(-1);
 }}
 if(!await confirmAction('Initialize '+uids.size+' existing student rankings once? This reads existing ranking records and writes derived summaries; old results are preserved.'))return;
 let done=0,failed=0;
 for(const uid of uids){if(state.user?.uid!==actor||!state.isAdmin)throw Error('Admin session changed');try{await djSyncCombinedRank(uid);done++;}catch(e){failed++;console.warn('Ranking migration row failed',e.code||e.message);}}
 if(!failed)await setDoc(marker,{completed:true,count:done,updatedAt:serverTimestamp()});
 toast('Existing ranks initialized: '+done+'; failed: '+failed+'.',failed?'warn':'ok');
}
// Local scheduling only: the remote publish/check itself has an hourly guard.
// No admin publisher or historical read fallback for the new leaderboard.
function djMountOptimization(){
 if(!state.isAdmin||state.screen!=="admin"||adminTab!=="settings"||$("djOptimization"))return;
 const host=document.createElement("details");host.id="djOptimization";host.className="admin-feature-panel mt-2 dj-optimization";
 const fields='<label>Cache time (hours)<input type="number" class="input" min="6" max="24" step="1" id="djOpt-cacheHours"></label>';
 host.innerHTML='<summary>Read, Write & Cache Control</summary><div class="card dj-optimization-content"><div class="dj-opt-version"><strong>Student cache version: <span id="djOptVersionValue"></span></strong><p class="muted small">Version Update reaches students on their next safe content check. Active exams, saved results and payment/security checks are unchanged.</p><button class="btn btn-primary" id="djOptVersion">Version Update</button></div><p class="muted small">Questions and versioned content use saved data until the version changes. App configuration is checked once on startup and then hourly when no live connection is available; live changes need no duplicate polling. Cache time controls saved results, ranking and admin detail/history. Admin Overview, Requests and Security Online: manual refresh only. Students checks five on open. New test results and required Premium/security checks are immediate.</p><h4>Cache time</h4><div class="dj-opt-grid">'+fields+'</div><button class="btn btn-primary mt-2" id="djOptSave">Save</button></div>';
 const content=$("adminContent");content?.prepend(host);
 // New ranking starts on new completed results; historical setup is not exposed.
 function paint(){const opts=djOptimization();$("djOpt-cacheHours").value=opts.cacheMinutes/60;$("djOptVersionValue").textContent=String(opts.version);}
 paint();
 $("djOptSave").onclick=async()=>{try{
  const hours=Number($("djOpt-cacheHours").value);if(!Number.isInteger(hours)||hours<6||hours>24)throw Error("Cache time: enter 6–24 whole hours.");const next={cacheMinutes:hours*60};
  if(next.cacheMinutes===djOptimization().cacheMinutes){toast("Cache time is already saved","ok");return;}
  if(!await confirmAction("Save cache time? Changes reach students at their next safe configuration check."))return;
  const saved=await runTransaction(db,async tx=>{const ref=doc(db,"appConfig","main"),snap=await tx.get(ref),old=snap.data()?.optimization||{};const merged={...old,...djNormalizeOptimization({...old,...next}),version:djNormalizeOptimization(old).version};if(Object.keys(merged).some(key=>merged[key]!==old[key]))tx.set(ref,{optimization:merged},{merge:true});return merged;});
  appConfig.optimization=saved;void publicCache("main",appConfig);clearFastReads("config");paint();toast("Cache time saved","ok");
 }catch(e){toast(e.message,"err");}};
 $("djOptVersion").onclick=async()=>{if(!await confirmAction("Publish a new student cache version? Student content refreshes at the next safe check; active exams remain uninterrupted."))return;try{
  const oldVersion=djDataVersion();const saved=await runTransaction(db,async tx=>{const ref=doc(db,"appConfig","main"),snap=await tx.get(ref),raw=snap.data()?.optimization||{},o=djNormalizeOptimization(raw),next={...raw,...o,version:o.version+1};tx.set(ref,{optimization:next},{merge:true});return next;});
  appConfig.optimization=saved;djApplyDataGeneration(oldVersion);clearFastReads("config");void publicCache("main",appConfig);paint();toast("Student cache version "+saved.version+" published","ok");
 }catch(e){toast(e.message,"err");}};
 bindFastButtons(host);
}

async function sparkAdminBlocks(root,button,refresh=false){if(!root||!button)return;button.disabled=true;let scan=root._blockScan;if(refresh||!scan||scan.done)scan=root._blockScan={cursor:null,done:false,rows:new Map(),scanned:0};try{const page=await getDocsFromServer(query(collection(db,'securityActivity'),orderBy('updatedAt','desc'),...(scan.cursor?[startAfter(scan.cursor)]:[]),limit(50)));if(!root.isConnected)return;const nextScanned=scan.scanned+page.size,nextCursor=page.docs.at(-1),nextDone=page.size<50;const now=Date.now();const candidates=page.docs.filter(d=>{const b=automaticBlockState({},d.data(),now);return b.permanent||b.until>now;});const rows=await Promise.all(candidates.map(async d=>{const user=await getDocFromServer(doc(db,'users',d.id));return {uid:d.id,profile:user.data()||{},...automaticBlockState(user.data()||{},d.data(),now)};}));if(!root.isConnected)return;scan.scanned=nextScanned;scan.cursor=nextCursor;scan.done=nextDone;for(const row of rows)if(row.permanent||row.until>Date.now())scan.rows.set(row.uid,row);root.innerHTML=[...scan.rows.values()].filter(r=>r.permanent||r.until>Date.now()).map(r=>'<div class="dj-security-row"><div><b>'+esc(r.profile.name||r.uid)+'</b><p class="small">'+esc(r.uid)+' · '+(r.permanent?'Automatic permanent restriction':'Unblocks '+securityWhen(r.until))+'</p></div>'+securityViewButton(r.uid)+'</div>').join('')+'<p class="muted small">Checked '+scan.scanned+' security records. '+(scan.done?'End of records.':'Load older records to check more accounts.')+'</p>'+(!scan.rows.size?'<p>No active automatic restrictions in the records checked.</p>':'')+'<button type="button" class="btn btn-ghost" data-refresh-auto-blocks>Refresh from start</button>';root.querySelector('[data-refresh-auto-blocks]').onclick=()=>sparkAdminBlocks(root,button,true);securityBindProfiles(root);button.textContent=scan.done?'Refresh automatic blocks':'Load older security records';}catch(e){root.textContent='Could not load restrictions: '+e.message;}finally{button.disabled=false;}}


const originalSecurityOpenStudent=securityOpenStudent;
securityOpenStudent=async function(uid){await originalSecurityOpenStudent(uid);const root=$('securityStudent');if(!root)return;try{const stored=root._djSecuritySnapshot;if(!root.isConnected||stored?.uid!==uid)return;const a={data:()=>stored.stats};const rows=sparkDecisions(stored.profile,stored.stats.spark);const div=document.createElement('div');div.className='card mt-2';div.innerHTML='<h4>Automatic restrictions</h4><p class="small">Firebase UID: '+esc(uid)+'</p><p class="small">Last report: '+esc(securityWhen(a.data()?.updatedAt))+' · Daily capture signals: '+Number(a.data()?.spark?.counts?.capture||0)+' · Tier: '+Number(a.data()?.spark?.captureStage||0)+'</p>'+rows.filter(r=>r.action==='permanent'||r.until>Date.now()).map(r=>'<p>'+esc(r.message)+' · '+(r.action==='permanent'?'Permanent':securityWhen(r.until))+'</p>').join('')+'<p class="small muted">Use Unblock student above to reset automatic restrictions.</p>';root.prepend(div);}catch(e){toast(e.message,'err');}};

function uniqueQuestions(rows){const seen=new Set();return rows.filter(q=>{const key=JSON.stringify([q.q,q.p||'',q.img||'',q.au||'',...q.o]);if(seen.has(key))return false;seen.add(key);return true;});}

async function readExtraBank(kind,id,ctx=null){
 const spec=extraCollection(kind),shared=spec.catalog==="officialExtras"&&djAccessContextCurrent(ctx);
 const dataMeta=shared?ctx.extra:(await getDocFromServer(doc(db,'appConfig',spec.catalog))).data()||{},meta=dataMeta.byId?.[id]|| (state.isAdmin?(dataMeta.sets||[]).find(x=>x.id===id):null);
 if(!meta)throw Error('Test unavailable. Ask admin to re-save this set if its access index is missing.');
 if(!state.isAdmin&&(meta.isPublished!==true||!djIsTestShown(spec.catalog==="officialExtras"?meta.group:kind)))throw Error('This set is unavailable.');
 if(shared){if((meta.access||'premium')!=='free')await djAuthorizeContextPremium(ctx);}
 else await assertExperienceAccess(meta.access||'premium');
 const data=await djPersistedRead(kind==='ai'?'ai':kind==='past'?'past':'questions',requireSession()+':extra-bank:'+spec.bank+':'+id+':'+meta.version,async()=>{const bank=await getDocFromServer(doc(db,spec.bank,id));return bank.data();});if(shared&&!djAccessContextCurrent(ctx))throw Error('Question access changed. Try again.');if(!data||data.version!==meta.version)throw Error('This test changed. Reopen the test list.');const rows=validateImportRows(data.rows).map(r=>({...r,set:1})),sections=buildSets(rows)[0].sections;if(sections.some(s=>!s.questions.length))throw Error('This set needs all four sections.');for(const s of sections)for(const q of s.questions)Object.assign(q,{extraBankId:id,extraBankIdx:meta.idx,extraBankName:meta.name,extraAccess:meta.access||'premium',extraGroup:meta.group||'',extraVersion:meta.version});return {...meta,sections,aiId:kind==='ai'?id:null,extraId:id,source:spec.group||kind==='official'?'official':kind};
}

function validateRawQuestion(raw){
 if(!raw||typeof raw!=='object')throw Error('Each question must be an object or a legacy row array.');
 const r=Array.isArray(raw)?{section:raw[1],question:raw[2],answer:raw[6],A:raw[7],B:raw[8],C:raw[9],D:raw[10]}:raw;
 if(!SECTIONS.some(s=>s.key===r.section)||typeof r.question!=='string'||!r.question.trim()||!['A','B','C','D'].includes(r.answer)||typeof r.A!=='string'||!r.A.trim()||typeof r.B!=='string'||!r.B.trim()||typeof r.C!=='string'||!r.C.trim()||typeof r[r.answer]!=='string'||!r[r.answer].trim())throw Error('Each row needs section sv/ce/lc/rc, question, answer A/B/C/D, A/B/C choices and its correct option.');
 for(const k of ['question','passage','image','audio','explanation','A','B','C','D'])if(r[k]!=null&&(typeof r[k]!=='string'||r[k].length>(k==='passage'?20000:8000)))throw Error('Invalid or oversized '+k+'.');
 if(r.marks!=null&&r.marks!==''&&(!Number.isFinite(Number(r.marks))||Number(r.marks)<=0||Number(r.marks)>250))throw Error('Marks must be between 0 and 250.');
 for(const k of ['image','audio'])if(r[k]&&/^(?:javascript|vbscript|file):/i.test(r[k].trim()))throw Error('Unsafe '+k+' URL.');
}

function policyFormHTML(){return '<form id="experienceForm"><h3>Rules and security policy</h3><p class="capture-policy-state">Saved three-finger blocking: <strong>'+(experienceConfig.captureAutoBlock?'ON':'OFF')+'</strong></p><p class="muted small" id="captureModeHelp"></p><button type="button" class="btn btn-primary" id="enableCapturePolicy">Enable three-finger threshold blocks</button>'+[['rules','App rules'],['temporaryReason','Temporary block explanation'],['permanentReason','Permanent block explanation'],['captureReason','Gesture block explanation'],['warningMessage','Gesture warning'],['referralMessage','Invite share message ({code}, {amount})']].map(([k,label])=>'<label>'+label+'<textarea class="input" name="'+k+'" rows="3" maxlength="8000">'+esc(experienceConfig[k])+'</textarea></label>').join('')+'<label>Rules version<input class="input" name="rulesVersion" type="number" min="1" value="'+experienceConfig.rulesVersion+'"></label><label class="dj-check"><input type="checkbox" name="requireAccept" checked> Require students to accept this version</label><label class="dj-check"><input type="checkbox" name="captureAutoBlock" '+(experienceConfig.captureAutoBlock?'checked':'')+'> Enable gesture-based automatic restrictions</label><label class="dj-check"><input type="checkbox" name="captureAutoWarn" '+(experienceConfig.captureAutoWarn?'checked':'')+'> Enable gesture warnings</label><label>Daily signal thresholds<input class="input" name="captureThresholds" value="'+esc(JSON.stringify(experienceConfig.captureThresholds||[3,5,7]))+'"></label><label>Restriction durations<input class="input" name="captureMinutes" value="'+esc(JSON.stringify(experienceConfig.captureMinutes||[60,720,1440]))+'"></label><label>Custom automation rules (maximum 5)<textarea class="input" rows="7" name="customRules">'+esc(JSON.stringify(experienceConfig.customRules||[],null,2))+'</textarea></label><p class="muted small">Example: [{"id":"copy-warning","event":"copy","threshold":3,"windowMinutes":60,"action":"warning","message":"Please follow the app rules.","targetUid":"all","enabled":true}]. Events: copy, shortcut, rapid, menu, imageSave, audioSave, paste, capture, login. Actions: warning, temporary, permanent. Temporary actions also need minutes. Fixed windows are anchored in Asia/Kathmandu. Automatic actions run when this app reports an event. Browser gestures do not confirm screenshots. Disabling a policy stops future actions; use Unblock to clear an existing restriction.</p><button type="submit" class="btn btn-primary">Save policy</button></form>';}

function bindPolicyForm(){const form=$('experienceForm');if(!form)return;enhancePolicyInputs(form);bindCapturePolicyShortcut(form);paintCapturePolicy(form);form.onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;try{syncPolicyEditors(form);const f=form.elements,next={...experienceConfig};for(const k of ['rules','temporaryReason','permanentReason','captureReason','warningMessage','referralMessage']){next[k]=f[k].value.trim();if(!next[k])throw Error('Fill all policy messages.');}next.rulesVersion=Number(f.rulesVersion.value);if(!Number.isSafeInteger(next.rulesVersion)||next.rulesVersion<experienceConfig.rulesVersion)throw Error('Rules version must be a whole number and cannot decrease.');next.requiredRulesVersion=f.requireAccept.checked?next.rulesVersion:(experienceConfig.requiredRulesVersion||experienceConfig.rulesVersion);next.captureAutoBlock=f.captureAutoBlock.checked;next.captureAutoWarn=f.captureAutoWarn.checked;next.captureThresholds=JSON.parse(f.captureThresholds.value);next.captureMinutes=JSON.parse(f.captureMinutes.value);for(const [k,max]of [['captureThresholds',10000],['captureMinutes',525600]])if(!Array.isArray(next[k])||next[k].length!==3||next[k].some((n,i)=>!Number.isInteger(n)||n<1||n>max||i>0&&n<=next[k][i-1]))throw Error(k==='captureThresholds'?'Use increasing whole-number signal counts from 1 to 10000.':'Use increasing durations, from 1 minute up to 365 days.');next.customRules=validateAutomationRules(JSON.parse(f.customRules.value));await setDoc(doc(db,'appConfig','experience'),Object.fromEntries(['rules','temporaryReason','permanentReason','captureReason','warningMessage','referralMessage','rulesVersion','requiredRulesVersion','captureAutoBlock','captureAutoWarn','captureThresholds','captureMinutes','customRules'].map(k=>[k,next[k]])),{merge:true});experienceConfig=next;paintCapturePolicy(form);toast('Policy saved','ok');}catch(e){toast(e.message,'err');}finally{b.disabled=false;}};}



function extraTemplate(kind){const spec=extraCollection(kind);return {id:spec.prefix+'new',idx:kind==='ai'?1001:kind==='past'?800001:500001,name:kind==='ai'?'AI Mock Set':kind==='past'?'Past Mock Set':'Official Mock Set',duration:60,totalMarks:250,passMarks:200,access:'premium',isPublished:false,rows:SECTIONS.map(s=>({id:uuid(),set:1,section:s.key,question:'正しい答えを選んでください。',passage:s.key==='rc'?'<p>今日は日曜日です。</p>':'',image:'',audio:s.key==='lc'?'tts:今日は何曜日ですか。':'',answer:'A',A:'日曜日',B:'月曜日',C:'火曜日',D:'',explanation:'今日は日曜日です。'}))};}

function extraSchema(){return {$schema:'https://json-schema.org/draft/2020-12/schema',title:'Dream Japan imported set',type:'object',required:['id','idx','name','duration','totalMarks','passMarks','access','isPublished','rows'],properties:{id:{type:'string',pattern:'^(ai|past|official)_[a-zA-Z0-9_-]{1,60}$'},idx:{type:'integer',minimum:1001,maximum:899999},name:{type:'string',minLength:1,maxLength:100},duration:{type:'integer',minimum:1,maximum:180},totalMarks:{type:'integer',minimum:1,maximum:1000},passMarks:{type:'integer',minimum:0,maximum:1000},access:{enum:['free','premium']},isPublished:{type:'boolean'},rows:{type:'array',minItems:4,maxItems:500,items:{type:'object',required:['section','question','answer','A','B','C'],properties:{id:{type:'string'},set:{type:'integer'},section:{enum:['sv','ce','lc','rc']},question:{type:'string',minLength:1,maxLength:8000},answer:{enum:['A','B','C','D']},A:{type:'string',minLength:1,maxLength:8000},B:{type:'string',minLength:1,maxLength:8000},C:{type:'string',minLength:1,maxLength:8000},D:{type:'string',maxLength:8000},passage:{type:'string',maxLength:20000},image:{type:'string',maxLength:8000},audio:{type:'string',maxLength:8000},explanation:{type:'string',maxLength:8000},marks:{type:['number','null'],exclusiveMinimum:0,maximum:250}}}}},description:'Importer additionally checks all four sections, correct option content, passMarks <= totalMarks, unique IDs, safe media URLs and bank size <=700 KB. AI/past prefix must match selected collection; idx is unique across both.'};}

function downloadTextFile(name,text){const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}

async function saveManagedExtra(){
 const kind=$('extraKind').value,spec=extraCollection(kind),data=JSON.parse($('aiBankJSON').value);
 if(typeof data.id!=='string'||!new RegExp('^'+spec.prefix+'[a-zA-Z0-9_-]{1,60}$').test(data.id)||!Number.isInteger(data.idx)||data.idx<1001||data.idx>899999||typeof data.name!=='string'||!data.name.trim()||data.name.length>100||!Number.isInteger(data.duration)||data.duration<1||data.duration>180||!Number.isInteger(data.totalMarks)||data.totalMarks<1||data.totalMarks>1000||!Number.isInteger(data.passMarks)||data.passMarks<0||data.passMarks>data.totalMarks||!['free','premium'].includes(data.access)||typeof data.isPublished!=='boolean')throw Error('Invalid set metadata. Use the downloadable example and schema.');
 const rows=validateImportRows(data.rows);if(SECTIONS.some(s=>!rows.some(r=>r.section===s.key)))throw Error('Include all four sections.');
 if(!await confirmAction('Save '+data.name+' with '+rows.length+' questions? An existing set with this ID will be replaced. Export a backup first.'))return;
 await runTransaction(db,async tx=>{const refs=['aiTests','pastTests','officialExtras'].map(id=>doc(db,'appConfig',id)),identityRef=doc(db,'setIdentities',data.id),numberRef=doc(db,'setNumbers',String(data.idx)),[identity,number,...snapshots]=await Promise.all([tx.get(identityRef),tx.get(numberRef),...refs.map(ref=>tx.get(ref))]),index=['aiTests','pastTests','officialExtras'].indexOf(spec.catalog),sets=snapshots[index].data()?.sets||[],all=snapshots.flatMap(s=>s.data()?.sets||[]),prev=sets.find(s=>s.id===data.id),prior=identity.data(),category=spec.group||kind;
  if(prior&&(prior.idx!==data.idx||prior.category!==category)||number.exists()&&number.data().id!==data.id)throw Error('This set ID or number is reserved by its earlier identity.');
  if(prev&&(prev.idx!==data.idx||spec.group&&prev.group!==spec.group)||all.some(s=>s.id!==data.id&&s.idx===data.idx))throw Error('Numeric idx and official category are permanent and must be unique.');
  const meta={id:data.id,idx:data.idx,name:data.name.trim(),duration:data.duration,totalMarks:data.totalMarks,passMarks:data.passMarks,access:data.access,isPublished:data.isPublished,version:Math.max(prev?.version||0,prior?.version||0)+1,questionCount:rows.length,...(spec.group?{group:spec.group}:{})},next=[...sets.filter(s=>s.id!==data.id),meta];
  tx.set(doc(db,spec.bank,data.id),{rows,version:meta.version,published:meta.isPublished,access:meta.access});tx.set(refs[index],{sets:next,byId:Object.fromEntries(next.map(s=>[s.id,s]))});tx.set(identityRef,{id:data.id,idx:data.idx,category,version:meta.version,deleted:false,updatedAt:serverTimestamp()});tx.set(numberRef,{id:data.id,idx:data.idx});});
 if(experienceSession){experienceSession.aiLoaded=false;experienceSession.officialLoaded=false;experienceSession.pastLoaded=false;}await loadAdminAI();toast('Set saved','ok');
}

function drawExtraQuestions(){try{const set=JSON.parse($('aiBankJSON').value);$('extraQuestions').innerHTML=(set.rows||[]).map((r,i)=>'<div class="dj-management-row"><strong>'+esc((i+1)+'. '+r.section+' · '+r.question)+'</strong><button class="btn btn-ghost btn-sm" data-extra-edit="'+i+'">Edit</button><button class="btn btn-ghost btn-sm" data-extra-download="'+i+'">Download</button><button class="btn btn-danger btn-sm" data-extra-delete="'+i+'">Remove</button></div>').join('');document.querySelectorAll('[data-extra-edit]').forEach(b=>b.onclick=()=>editExtraQuestion(Number(b.dataset.extraEdit)));document.querySelectorAll('[data-extra-download]').forEach(b=>b.onclick=()=>downloadJSON(set.id+'-question-'+(Number(b.dataset.extraDownload)+1)+'.json',set.rows[Number(b.dataset.extraDownload)]));document.querySelectorAll('[data-extra-delete]').forEach(b=>b.onclick=async()=>{if(!await confirmAction('Remove this question from the editor? Save the set to apply.'))return;set.rows.splice(Number(b.dataset.extraDelete),1);$('aiBankJSON').value=JSON.stringify(set,null,2);drawExtraQuestions();});}catch(e){toast(e.message,'err');}}

function editExtraQuestion(index){let set;try{set=JSON.parse($('aiBankJSON').value);}catch{return toast('Create or select a set first.','warn');}const row=set.rows?.[index]||extraTemplate('ai').rows[0];modal(index==null?'Add question':'Edit question','<label>Question JSON<textarea id="extraQuestionJSON" class="input" rows="12">'+esc(JSON.stringify(row,null,2))+'</textarea></label>',[{label:'Cancel',cls:'btn-ghost'},{label:'Apply to editor',keepOpen:true,onClick:()=>{try{const edited=JSON.parse($('extraQuestionJSON').value);validateRawQuestion(edited);set.rows ||= [];if(index==null)set.rows.push({...edited,id:uuid()});else set.rows[index]=edited;$('aiBankJSON').value=JSON.stringify(set,null,2);closeModal();drawExtraQuestions();}catch(e){toast(e.message,'err');}}}]);}

async function loadRewardRows(){try{const snap=await getDocs(query(collection(db,'referralRewards'),orderBy('createdAt','desc'),limit(50)));if(!$('rewardRows'))return;$('rewardRows').innerHTML=snap.docs.map(d=>'<div class="dj-management-row"><strong>'+esc(d.id)+'</strong><span>Inviter: '+esc(d.data().referredBy)+' · NPR '+Number(d.data().amountEach??50)+' each · '+esc(d.data().status)+' · Payment: '+esc(d.data().requestId||'Legacy')+' · Verified by: '+esc(d.data().verifiedBy||'')+' · '+esc(securityWhen(d.data().createdAt))+'</span><button class="btn btn-ghost btn-sm" data-reward-paid="'+esc(d.id)+'">Record payout</button></div>').join('')||'<p>No rewards.</p>';document.querySelectorAll('[data-reward-paid]').forEach(b=>b.onclick=()=>{modal('Record an external payout','<p>This records the payout you completed outside the website for both students using the amount on the reward receipt.</p><label>Receipt / audit note<input class="input" id="rewardReceipt" maxlength="200"></label>',[{label:'Cancel',cls:'btn-ghost'},{label:'Record payout',keepOpen:true,onClick:async()=>{const note=$('rewardReceipt').value.trim();if(!note)return toast('Enter a receipt reference.','warn');try{await runTransaction(db,async tx=>{const ref=doc(db,'referralRewards',b.dataset.rewardPaid),old=await tx.get(ref);if(old.data()?.status!=='credited')throw Error('This reward was already handled.');const amount=Number(old.data().amountEach??50);if(!Number.isSafeInteger(amount)||amount<1)throw Error('Invalid receipt amount.');const a=doc(db,'referralAccounts',old.data().uid),r=doc(db,'referralAccounts',old.data().referredBy),[buyer,inviter]=await Promise.all([tx.get(a),tx.get(r)]);if((buyer.data()?.balance||0)<amount||(inviter.data()?.balance||0)<amount)throw Error('Insufficient reward credit.');tx.update(a,{balance:increment(-amount)});tx.update(r,{balance:increment(-amount)});tx.update(ref,{status:'paid',payoutNote:note,paidAt:serverTimestamp(),paidBy:state.user.uid});});closeModal();await loadRewardRows();}catch(e){toast(e.message,'err');}}}]);});}catch(e){if($('rewardRows'))$('rewardRows').textContent=e.message;}}

function mountReviewManagement(){}

function mountSecurityControls(){if($('experienceForm'))return;const host=document.createElement('section');host.className='card mt-2';host.innerHTML=policyFormHTML();$('adminContent')?.append(host);bindPolicyForm();}

function openExtraQuestionReport(){const ex=state.practice||state.exam,q=ex?.sections[ex.si]?.questions[ex.qi];if(!q)return;modal('Report question','<label>Reason<textarea id="extraReportReason" class="input" maxlength="1000"></textarea></label>',[{label:'Cancel',cls:'btn-ghost'},{label:'Submit',keepOpen:true,onClick:async()=>{const reason=$('extraReportReason').value.trim();if(!reason)return toast('Enter a reason.','warn');try{await addDoc(collection(db,'extraQuestionReports'),{uid:state.user.uid,setIdx:q.extraBankIdx||ex.set.idx,setName:q.extraBankName||ex.set.name,question:String(q.q).slice(0,500),section:q.section,reason,status:'open',createdAt:serverTimestamp()});closeModal();toast('Report submitted','ok');}catch(e){toast(e.message,'err');}}}]);}

function applyExperienceLabels(){const names=['Script & Vocabulary','Conversation & Expression','Listening Comprehension','Reading Comprehension'];SECTIONS.forEach((s,i)=>{s.name=s.short=String(experienceConfig.sectionNames?.[s.key]||names[i]).replace(/[<>]/g,'').slice(0,80);});GROUPS[OCT].label=String(experienceConfig.categoryNames?.[OCT]||'October – November').replace(/[<>]/g,'').slice(0,80);GROUPS[DEC].label=String(experienceConfig.categoryNames?.[DEC]||'December – January').replace(/[<>]/g,'').slice(0,80);}

function mountCategoryEditor(){if($('categoryNameForm')||!$('extraKind'))return;const host=document.createElement('section');host.className='card mt-2';host.innerHTML='<h3>Category and section names</h3><p class="muted">Stable category IDs and section keys preserve existing questions and results. New AI / past sets are added with New set.</p><form id="categoryNameForm">'+Object.entries(GROUPS).map(([k,g])=>'<label>'+esc(k)+'<input class="input" name="'+k+'" value="'+esc(g.label)+'" maxlength="80" required></label>').join('')+SECTIONS.map(s=>'<label>'+s.key+'<input class="input" name="'+s.key+'" value="'+esc(s.name)+'" maxlength="80" required></label>').join('')+'<button class="btn btn-primary">Save names</button></form>';document.querySelector('.dj-management')?.append(host);$('categoryNameForm').onsubmit=async e=>{e.preventDefault();try{const f=e.target.elements,categoryNames={},sectionNames={};for(const k of Object.keys(GROUPS)){categoryNames[k]=f[k].value.trim();if(!categoryNames[k]||/[<>]/.test(categoryNames[k]))throw Error('Use plain text names.');}for(const s of SECTIONS){sectionNames[s.key]=f[s.key].value.trim();if(!sectionNames[s.key]||/[<>]/.test(sectionNames[s.key]))throw Error('Use plain text names.');}await setDoc(doc(db,'appConfig','experience'),{categoryNames,sectionNames},{merge:true});Object.assign(experienceConfig,{categoryNames,sectionNames});applyExperienceLabels();toast('Names saved','ok');}catch(error){toast(error.message,'err');}};}

async function mountExtraReports(){if($('extraReportList'))return;const host=document.createElement('section');host.className='card mt-2';host.innerHTML='<h3>AI / Random question reports</h3><div id="extraReportList">Loading…</div>';$('adminContent')?.append(host);try{const snap=await memoRead("admin-extra-report:"+djDataVersion(),()=>getDocsFromServer(query(collection(db,'extraQuestionReports'),where('status','==','open'),limit(30))),5*60000);if(!host.isConnected)return;$('extraReportList').innerHTML=snap.docs.map(d=>'<article class="card"><strong>'+esc(d.data().setName)+'</strong><p>'+esc(d.data().question)+'</p><p>'+esc(d.data().reason)+'</p><button class="btn btn-ghost" data-resolve-extra="'+esc(d.id)+'">Resolve</button></article>').join('')||'<p>No open reports.</p>';host.querySelectorAll('[data-resolve-extra]').forEach(b=>b.onclick=async()=>{try{await updateDoc(doc(db,'extraQuestionReports',b.dataset.resolveExtra),{status:'resolved',resolvedAt:serverTimestamp()});djInvalidateAdminPages("admin-extra-report:");b.closest('article').remove();}catch(e){toast(e.message,'err');}});}catch(e){host.textContent=e.message;}}

async function loadPastList(force=false){const s=experienceSession;if(!s||s.pastLoading||!force&&((s.pastLoaded&&s.pastVersion===djContentKey('past','catalog:pastTests'))||s.pastError))return;s.pastLoading=true;try{const key=djContentKey('past','catalog:pastTests'),cached=state.isAdmin?null:await publicCache(key,undefined,Infinity);const shared=!cached&&!state.isAdmin?await djReadSmallSummary('past','pastTests'):null;const record=cached||{data:shared||(await getDocFromServer(doc(db,'appConfig','pastTests'))).data()||{},savedAt:Date.now()};if(!cached&&!state.isAdmin)await publicCache(key,{...record,data:djPublicExtraCatalog(record.data)});const data=record.data;if(experienceSession!==s||state.screen!=='past-sets')return;s.past=canonicalExtraSets(data);s.pastLoaded=true;s.pastVersion=key;s.pastCheckedAt=record.savedAt;s.pastError='';}catch{s.pastError='Unable to load sets. Tap Refresh to retry.';}finally{s.pastLoading=false;if(experienceSession===s&&state.screen==='past-sets')render();}}

async function startPastMock(id){if(!djIsTestShown('past'))return toast('Past mock tests are currently hidden.','warn');const uid=requireSession(),screen=state.screen;showPreparing('Past Mock Test','Preparing questions…');try{const set=await readExtraBank('past',id);if(state.user?.uid!==uid||state.screen!==screen)return;launchExtraExam(set);}catch(e){toast(e.message,'err');}finally{closeModal();}}

function extraCollection(kind){return kind==='ai'?{catalog:'aiTests',bank:'aiMockTests',prefix:'ai_'}:kind==='past'?{catalog:'pastTests',bank:'pastQuestionBanks',prefix:'past_'}:{catalog:'officialExtras',bank:'officialExtraBanks',prefix:'official_',group:kind==='officialOct'?OCT:kind==='officialDec'?DEC:null};}

async function loadAdditionalOfficialSets(force=false){const s=experienceSession;if(!s||s.officialLoading||!force&&((s.officialLoaded&&s.officialVersion===djContentKey('questions','catalog:officialExtras'))||s.officialError))return;s.officialLoading=true;try{const key=djContentKey('questions','catalog:officialExtras'),cached=force?null:await publicCache(key,undefined,Infinity);const shared=!cached&&!force?await djReadSmallSummary('questions','officialExtras'):null;const record=cached||{data:shared?.officialExtras||(await getDocFromServer(doc(db,'appConfig','officialExtras'))).data()||{},savedAt:Date.now()};if(!cached)await publicCache(key,{...record,data:djPublicExtraCatalog(record.data)});const data=djPublicExtraCatalog(record.data);if(experienceSession!==s||key!==djContentKey('questions','catalog:officialExtras'))return;s.official=canonicalExtraSets(data);s.officialLoaded=true;s.officialVersion=key;s.officialCheckedAt=record.savedAt;s.officialError='';}catch{s.officialError='Additional sets could not load. Please reopen the app.';}finally{s.officialLoading=false;if(experienceSession===s&&state.screen==='sets')mountAdditionalOfficialSets();}}

function mountAdditionalOfficialSets(){if(state.screen!=='sets')return;const main=document.querySelector('#app > .wrap');if(!main)return;void loadAdditionalOfficialSets();let host=$('additionalOfficialSets');if(!host){host=document.createElement('section');host.id='additionalOfficialSets';main.append(host);}const sets=(experienceSession?.official||[]).filter(s=>s.group===studentGroup()&&s.isPublished);host.innerHTML=sets.map(s=>'<button type="button" class="set-card" data-extra-official="'+esc(s.id)+'"><span class="set-kana"><img class="app-brand-image" src="./icons/icon-512.png" alt="Dream Japan"></span><span class="set-info"><strong>'+esc(s.name)+'</strong><em>'+s.duration+' min · '+s.questionCount+' questions</em></span><span class="badge badge-info">'+(s.isPublished?(s.access==='free'?'Free':'Premium'):'Draft')+'</span></button>').join('')+(experienceSession?.officialError?'<p>'+esc(experienceSession.officialError)+'</p>':'');host.querySelectorAll('[data-extra-official]').forEach(b=>b.onclick=()=>{modal('Official Mock Test','<p>The same section, timer and scoring rules apply.</p><label><input type="checkbox" id="agreeExtraOfficial"> I am ready to start.</label>',[{label:'Cancel',cls:'btn-ghost'},{label:'Start exam',keepOpen:true,onClick:()=>{if(!$('agreeExtraOfficial').checked)return toast('Confirm you are ready.','warn');void startAdditionalOfficial(b.dataset.extraOfficial);}}]);});}

async function startAdditionalOfficial(id){if(!djIsTestShown(studentGroup()))return toast('This test is currently hidden.','warn');const uid=requireSession(),screen=state.screen;showPreparing('Official Mock Test','Preparing questions…');try{const set=await readExtraBank('official',id);if(state.user?.uid!==uid||state.screen!==screen)return;launchExtraExam(set);}catch(e){toast(e.message,'err');}finally{closeModal();}}

async function saveAdditionalOfficialResult(result){
 const uid=requireSession(),latestRef=doc(db,'users',uid,'latestExtraOfficialResults',result.sourceId),rankRef=doc(db,'leaderboardAdditional',uid),attemptRef=doc(db,'users',uid,'extraResults',result.attemptId);
 const saved=await runTransaction(db,async tx=>{const [old,ranking,attempt]=await Promise.all([tx.get(latestRef),tx.get(rankRef),tx.get(attemptRef)]),before=old.data(),rank=ranking.data()||{};if(before?.attemptId===result.attemptId)return before;if(before&&resultTime(before)>resultTime(result)){const historical={...compactExtraResult(result),cloudSaved:true,submittedAt:new Date(resultTime(result)),savedAt:serverTimestamp()};if(!attempt.exists())tx.set(attemptRef,historical);return historical;}const data={...compactExtraResult(result),attemptCount:(before?.attemptCount||0)+1,cloudSaved:true,submittedAt:new Date(resultTime(result)),savedAt:serverTimestamp()},count=(rank.setCount||0)+(before?0:1),points=(rank.totalPercentage||0)+result.percentage-(before?.percentage||0),time=(rank.totalTimeUsed||0)+result.timeUsed-(before?.timeUsed||0);tx.set(latestRef,data);if(!attempt.exists())tx.set(attemptRef,data);tx.set(rankRef,{name:String(state.profile?.name||'Student').slice(0,80),setCount:count,totalPercentage:points,totalTimeUsed:time,averagePercentage:Math.round(points*100/count)/100,lastSetId:result.sourceId,updatedAt:serverTimestamp()});return data;});
 djQueueRankSync(uid);if(state.user?.uid===uid){result.cloudSaved=true;result.attemptCount=saved.attemptCount;if(loadResult()?.attemptId===result.attemptId)saveResult(result);}return result;
}

async function deleteOriginalOfficialSet(idx){if(!state.isAdmin)return;if(!await confirmAction('Delete '+setMeta(idx).name+' and its questions? Back up the set first. Existing account/results/history and its stable ID will remain.'))return;try{await writeBanks([idx],banks=>banks.set(idx,[]));await updateSetSettings(idx,()=>({deleted:true,isPublished:false}));renderMockSettings();toast('Set deleted; history preserved.','ok');}catch(e){toast(e.message,'err');}}

function compactExtraResult(result){const {ownerUid,...clean}=JSON.parse(JSON.stringify(result));clean.sections=(result.sections||[]).map(({items,...section})=>({...section,items:(items||[]).map(it=>({idx:it.idx,sourceId:it.sourceId,questionId:it.questionId,yourAns:it.yourAns??null,correctAns:it.correctAns}))}));return JSON.parse(JSON.stringify(clean));}

async function rebuildExtraReview(result){if(!result.source||!Array.isArray(result.sourceVersions)||!result.sourceVersions.length)throw Error('Detailed answers are unavailable for this older attempt.');const ctx=result.source==='randomOfficial'?await djOfficialAccessContext():null;if(!ctx)await assertExperienceAccess();const banks=new Map();for(const source of result.sourceVersions){const bank=result.source==='randomOfficial'?await loadRandomOfficialSource(source,ctx):await readExtraBank(result.source,source.id);if(source.signature&&await randomSourceSignature(bank,source.questionIds)!==source.signature)throw Error('Source questions changed.');if(bank.version!==source.version)throw Error('This set has changed. Detailed answers for the old version are unavailable.');banks.set(source.id,bank);}if(!result.sections?.some(s=>s.items?.some(it=>typeof it.q==='string'))){result.sections=(result.sections||[]).map(s=>({...s,items:(s.items||[]).map(it=>{const q=banks.get(it.sourceId)?.sections.flatMap(sec=>sec.questions).find(q=>q.id===it.questionId);if(!q)throw Error('The original question is unavailable.');return {...it,q:q.q,p:q.p,img:q.img,au:q.au,o:q.o,explanation:q.explanation||''};})}));}return result;}

async function deleteManagedSet(spec,id){await runTransaction(db,async tx=>{const ref=doc(db,'appConfig',spec.catalog),identityRef=doc(db,'setIdentities',id),[catalogSnap,identity]=await Promise.all([tx.get(ref),tx.get(identityRef)]),sets=catalogSnap.data()?.sets||[],meta=sets.find(s=>s.id===id);if(!meta)throw Error('Set was already deleted.');const next=sets.filter(s=>s.id!==id);tx.set(ref,{sets:next,byId:Object.fromEntries(next.map(s=>[s.id,s]))});tx.delete(doc(db,spec.bank,id));tx.set(identityRef,{id,idx:meta.idx,category:meta.group||(spec.catalog==='aiTests'?'ai':'past'),version:Math.max(meta.version||0,identity.data()?.version||0),deleted:true,updatedAt:serverTimestamp()});tx.set(doc(db,'setNumbers',String(meta.idx)),{id,idx:meta.idx});});}

async function retryExtraResult(result){if(result.setIdx===900001)return navigate('tests');if(result.source==='past')return navigate('past-sets');if(result.source==='official'){try{const snap=await getDocFromServer(doc(db,'appConfig','officialExtras')),meta=(snap.data()?.sets||[]).find(s=>s.id===result.sourceId);if(!meta?.isPublished)throw Error('This test is unavailable.');return navigate('sets',{group:meta.group});}catch(e){toast(e.message,'err');return navigate('tests');}}return navigate('ai-tests');}

function deploymentReadOnly(){const mode=document.querySelector('meta[name="dream-japan-mode"]')?.content||'auto';if(mode==='preview')return true;if(mode==='live')return false;return !((location.origin==='https://deepakrajpant.github.io'&&/^\/Info(?:\/|$)/.test(location.pathname))||location.origin==='https://drpant.com.np');}
function requireWritableDeployment(){if(deploymentReadOnly())throw Error('This preview is read-only. Enable live mode in index.html only after validating the rules, using a dedicated test account.');}
function djWriteDomains(ref){
 if(!state.isAdmin||!ref?.path)return [];
 const [col,id]=ref.path.split('/');
 if(col==='appConfig')return id==='mockTests'||id==='officialExtras'?['questions']:id==='aiTests'?['ai']:id==='pastTests'?['past']:id==='main'?['config']:[];
 if(['jftoctnovset','jftdecjanset','officialExtraBanks'].includes(col))return ['questions'];
 if(col==='aiMockTests')return ['ai'];if(col==='pastQuestionBanks')return ['past'];
 if(col==='plans')return ['plans'];if(col==='appNotifications')return ['notices'];if(col==='publicReviews')return ['reviews'];
 return [];
}
function djVersionFields(domains){return {contentVersions:Object.fromEntries([...domains].map(d=>[d,increment(1)]))};}
function djSanitizeMainArgs(args){if(args[0]?.path==='appConfig/main'&&args[1]&&typeof args[1]==="object"){args=[...args];args[1]={...args[1]};delete args[1]._djAdminNoticeFallback;delete args[1]._djAdminReviewFallback;delete args[1].contentVersions;delete args[1].summaryStatus;delete args[1].packStatus;delete args[1].publicContent;}return args;}
async function djVersionedWrite(method,args){
 requireWritableDeployment();args=djSanitizeMainArgs(args);const domains=djWriteDomains(args[0]);
 if(!domains.length)return ({set:firebase_setDoc,update:firebase_updateDoc,delete:firebase_deleteDoc})[method](...args);
 const batch=firebase_writeBatch(db);batch[method](...args);batch.set(doc(db,'appConfig','main'),djVersionFields(domains),{merge:true});await batch.commit();await djRefreshSmallSummaries(domains);
}
async function setDoc(...args){return djVersionedWrite('set',args);}
async function updateDoc(...args){return djVersionedWrite('update',args);}
async function addDoc(ref,data){requireWritableDeployment();const target=doc(ref);await setDoc(target,data);return target;}
async function deleteDoc(...args){return djVersionedWrite('delete',args);}
function writeBatch(...args){
 const batch=firebase_writeBatch(...args),domains=new Set(),wrapped={};
 for(const method of ['set','update','delete'])wrapped[method]=(...a)=>{a=djSanitizeMainArgs(a);djWriteDomains(a[0]).forEach(d=>domains.add(d));batch[method](...a);return wrapped;};
 wrapped.commit=async(...options)=>{requireWritableDeployment();if(domains.size)batch.set(doc(db,'appConfig','main'),djVersionFields(domains),{merge:true});const result=await batch.commit(...options);await djRefreshSmallSummaries(domains);return result;};return wrapped;
}
async function runTransaction(database,callback,...options){let committedDomains=new Set();const value=await firebase_runTransaction(database,async tx=>{
 const domains=new Set(),wrap={get:tx.get.bind(tx)};let privateRewardOnly=true,hasNotices=false;
 for(const m of ['set','update','delete'])wrap[m]=(...a)=>{requireWritableDeployment();a=djSanitizeMainArgs(a);const changed=djWriteDomains(a[0]);changed.forEach(d=>domains.add(d));
  if(changed.includes("notices")){hasNotices=true;const knownPrivate=m==="set"&&/^appNotifications\/reward_/.test(a[0]?.path||"")&&typeof a[1]?.targetUid==="string"&&a[1].targetUid!=="all";if(!knownPrivate)privateRewardOnly=false;}
  tx[m](...a);return wrap;};
 const result=await callback(wrap);if(domains.size){const fields=djVersionFields(domains);
  // Private referral reward notices do not change the public notice payload.
  // Advance both versions atomically (a stale/missing public summary stays stale/missing).
  // Old clients still see the notices generation; no expensive public list rebuild.
  if(hasNotices&&privateRewardOnly)fields.publicContent={notices:{version:increment(1)}};
  tx.set(doc(database,'appConfig','main'),fields,{merge:true});
 }
 committedDomains=new Set(domains);if(hasNotices&&privateRewardOnly)committedDomains.delete("notices");return result;
 },...options);await djRefreshSmallSummaries(committedDomains);return value;}

function openSuccessFeedback(){
 const session=experienceSession;if(!state.isAdmin&&(!session||session.uid!==state.user?.uid))return;
 modal('Share your success','<form id="feedbackForm" class="dj-feedback-form"><label for="feedbackRating">Rating</label><select id="feedbackRating" class="input">'+[5,4,3,2,1].map(n=>'<option value="'+n+'">'+n+(n===1?' star':' stars')+'</option>').join('')+'</select><label for="feedbackText">Your experience</label><textarea id="feedbackText" class="input" maxlength="2000" rows="4" required></textarea><label class="dj-check"><input type="checkbox" id="feedbackPassed" required> <span>I passed my exam and consent to sharing my name and experience.</span></label><button type="submit" class="btn btn-primary btn-block" id="submitFeedback">Submit feedback</button></form>',[{label:'Close',cls:'btn-ghost'}]);
 if(state.isAdmin){$('submitFeedback').disabled=true;$('feedbackForm').onsubmit=event=>event.preventDefault();return;}
 $('feedbackForm').onsubmit=async event=>{event.preventDefault();if(state.user?.uid!==session.uid){closeModal();return;}const text=$('feedbackText').value.trim();if(text.length<10||!$('feedbackPassed').checked)return toast('Write at least 10 characters and confirm your consent.','warn');const button=$('submitFeedback');button.disabled=true;try{await setDoc(doc(db,'studentFeedback',session.uid),{uid:session.uid,name:String(state.profile.name||'Student').slice(0,80),text,rating:Number($('feedbackRating').value),passed:true,status:'pending',updatedAt:serverTimestamp()});if(state.user?.uid!==session.uid)return;closeModal();$('shareSuccessBtn')?.focus();toast('Thank you. Your feedback was submitted.','ok');}catch(error){toast(error.message,'err');}finally{if(button.isConnected)button.disabled=false;}};
 $('feedbackText').focus();
}

function bindPasswordToggles(){
 document.querySelectorAll('input[type="password"], input[data-password-field]').forEach(input=>{
  if(input.parentElement?.classList.contains('dj-password-field'))return;
  input.dataset.passwordField='true';input.autocomplete=input.id==='loginPass'?'current-password':'new-password';
  const label=input.closest('.field')?.querySelector('label');if(label&&!label.htmlFor)label.htmlFor=input.id;
  const wrapper=document.createElement('div');wrapper.className='dj-password-field';input.before(wrapper);wrapper.append(input);
  const button=document.createElement('button');button.type='button';button.className='dj-password-toggle';button.dataset.passwordToggle='1';button.setAttribute('aria-controls',input.id);wrapper.append(button);
  const paint=()=>{const visible=input.type==='text',name=visible?'Hide password':'Show password';button.setAttribute('aria-label',name);button.setAttribute('aria-pressed',String(visible));button.title=name;button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'+(visible?'<path d="m3 3 18 18"/>':'')+'</svg>';};
  paint();button.onclick=()=>{input.type=input.type==='password'?'text':'password';paint();};
 });
}

// Capture only syntactically valid invite codes; Auth redirect may clear the URL.
try{const code=new URL(location.href).searchParams.get('invite');if(/^DJ-[0-9]{12}$/.test(code||''))djSessionStorage.setItem('pendingInvite',code);}catch{}
async function openInvite(){if(state.isAdmin){modal('Invite a friend','<p id="referralStatus" role="status">Your code: Student referral code · Reward credit: NPR 0</p><div id="referralActions">'+djReferralActionsHTML({locked:false,appliedCode:""},true)+'</div>');return;}const s=experienceSession;if(!s)return;modal('Invite a friend','<p id="referralStatus" role="status">Loading your invite…</p><div id="referralActions"></div>');try{s.referral=await experienceCall('ensureReferral');if(experienceSession===s&&$('referralStatus'))drawReferral();}catch(e){if($('referralStatus'))$('referralStatus').textContent=e.message;}}
function djReferralActionsHTML(r,preview=false){const html='<div class="dj-invite-actions"><button type="button" class="btn btn-primary" id="shareReferral">Share invite link</button><button type="button" class="btn btn-ghost" id="copyInvite">Copy code</button></div>'+(r.locked?'<p>Your invite code is locked after premium activation.</p>':'<label>Friend’s invite code<input id="friendCode" class="input" maxlength="32" value="'+esc(r.appliedCode||'')+'"></label><div class="dj-invite-actions"><button type="button" class="btn btn-ghost" id="pasteInvite">Paste</button><button type="button" class="btn btn-primary" id="saveReferral">Save invite</button></div>');return preview?html.replace(/<button /g,"<button disabled ").replace(/<input /g,"<input disabled "):html;}
function drawReferral(){const s=experienceSession,r=s?.referral;if(!r||!$('referralStatus'))return;$('referralStatus').textContent='Your code: '+r.code+' · Reward credit: NPR '+(r.balance||0);$('referralActions').innerHTML=djReferralActionsHTML(r);$('copyInvite').onclick=()=>copyText(r.code);$('shareReferral').onclick=async()=>{const url=new URL(location.href);url.searchParams.set('invite',r.code);url.hash='';const text=experienceConfig.referralMessage.replaceAll('{code}',r.code).replaceAll('{amount}',String(rewardAmount(experienceConfig)))+'\n'+url.href;try{if(navigator.share)await navigator.share({title:'Dream Japan invitation',text});else await copyText(text);}catch(e){if(e.name!=='AbortError')await copyText(text);}};if($('pasteInvite'))$('pasteInvite').onclick=async()=>{try{const raw=await navigator.clipboard.readText();let code=raw.trim();try{code=new URL(code).searchParams.get('invite')||code;}catch{}$('friendCode').value=code.toUpperCase();}catch{toast('Touch and hold the code field, then choose Paste.','warn');$('friendCode')?.focus();}};if($('saveReferral'))$('saveReferral').onclick=async()=>{const b=$('saveReferral');b.disabled=true;try{await experienceCall('applyReferral',{code:$('friendCode').value.trim().toUpperCase()});s.referral=null;s.inviteApplied=true;await openInvite();toast('Invite saved','ok');}catch(e){toast(e.message,'err');}finally{if(b.isConnected)b.disabled=false;}};}
async function applyInviteLink(s){if(state.isAdmin||deploymentReadOnly())return;const code=djSessionStorage.getItem('pendingInvite');if(!code||s.applyingInvite)return;s.applyingInvite=true;try{const r=await experienceCall('ensureReferral');if(experienceSession!==s)return;s.referral=r;if(!r.locked&&!r.appliedCode&&r.code!==code){await experienceCall('applyReferral',{code});s.referral={...r,appliedCode:code};s.inviteApplied=true;toast('Your invitation was saved.','ok');}djSessionStorage.removeItem('pendingInvite');const url=new URL(location.href);url.searchParams.delete('invite');history.replaceState(history.state,'',url.href);}catch(e){if(!/offline|network|unavailable/i.test(e.message||''))djSessionStorage.removeItem('pendingInvite');toast(e.message,'warn');}finally{s.applyingInvite=false;}}
function noticeEligible(n){return notificationVisible(n,experienceSession,state.profile,state.screen,Date.now());}

function mountHomeNotices(){if(state.isAdmin){djMountAdminNoticePreview('home');return;}if(state.screen!=='home')return;const s=experienceSession,main=document.querySelector('.home-main');if(!s||!main)return;let host=$('homeNoticeCards');if(!host){host=document.createElement('section');host.id='homeNoticeCards';host.className='dj-home-notices';host.setAttribute('aria-label','Updates');const feedback=$('djFeedback');if(feedback)feedback.before(host);else main.append(host);}const rows=s.notifications.filter(n=>n.placement==='home'&&noticeEligible(n)).sort((a,b)=>securityMs(b.createdAt)-securityMs(a.createdAt));const sig=JSON.stringify(rows);if(host.dataset.signature===sig)return;host.dataset.signature=sig;host.hidden=!rows.length;host.innerHTML=rows.map(n=>'<article class="notice-'+(n.type==='invite'?'invite':n.type==='warning'?'warning':'announcement')+'">'+noticeCardBody(n)+'</article>').join('');bindNoticeButtons(host,rows);}



function syncStartupLoader(){let host=$('startupLoader');const waiting=!authHasResolved||Boolean(state.user&&(state.screen==='loading'||!state.profile||!state.isAdmin&&(!state.authoritativeProfile||!experienceSession?.ready))&&!state.accountLoadError&&!experienceSession?.error&&navigator.onLine!==false);if(waiting){if(!host){host=document.createElement('div');host.id='startupLoader';host.className='startup-loader';host.setAttribute('role','status');host.innerHTML='<div class="startup-emblem"><img src="./icons/icon-512.png" alt="Dream Japan" width="112" height="112"></div><p>Opening your learning space</p>';document.body.append(host);}host.hidden=false;}else if(host)host.hidden=true;}
function rewardAmount(p){const amount=Number(p.referralAmountEach??50);if(!Number.isSafeInteger(amount)||amount<0||amount>100000)throw Error('Invalid invite credit configuration.');return amount;}
function confirmAction(message){return new Promise(resolve=>{let observer;const finish=value=>{observer?.disconnect();resolve(value);};modal('Please confirm','<p>'+esc(message)+'</p>',[{label:'Cancel',onClick:()=>finish(false)},{label:'Confirm',cls:'btn-primary',onClick:()=>finish(true)}]);observer=new MutationObserver(()=>{if(!$('modal').classList.contains('show'))finish(false);});observer.observe($('modal'),{attributes:true,attributeFilter:['class']});});}
function mountRewardSettings(){if(!state.isAdmin||$('rewardSettings'))return;const host=document.createElement('section');host.className='card mt-2';host.innerHTML='<h3>Invite credit settings</h3><form id="rewardSettings"><label><input name="enabled" type="checkbox" '+(experienceConfig.referralEnabled!==false?'checked':'')+'> Enable credits for future qualifying purchases</label><label>Credit per student (Rs.)<input name="amount" class="input" type="number" min="0" max="100000" step="1" value="'+rewardAmount(experienceConfig)+'" required></label><button class="btn btn-primary">Save credit settings</button></form><h4 class="mt-2">Adjust a student’s credit</h4><form id="adjustReward"><label>Student UID<input class="input" name="uid" required></label><label>Adjustment in Rs. (positive or negative)<input class="input" name="delta" type="number" step="1" min="-100000" max="100000" required></label><label>Audit reason<input class="input" name="reason" maxlength="300" required></label><button class="btn btn-ghost">Review adjustment</button></form><button type="button" class="btn btn-ghost mt-2" id="viewCreditAudit">View credit and audit</button><div id="creditAuditDetails" aria-live="polite"></div><p class="muted small">Changes affect future approvals. Existing receipts retain their amount. Credit records do not transfer cash.</p>';const panel=document.createElement('details');panel.className='admin-feature-panel';panel.dataset.feature='credits';panel.innerHTML='<summary>Invite credit settings</summary>';panel.append(host);($('loadRewards')?.closest('details')||$('loadRewards')?.closest('section'))?.before(panel);$('rewardSettings').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;try{const p={referralEnabled:e.target.elements.enabled.checked,referralAmountEach:Number(e.target.elements.amount.value)};rewardAmount(p);await setDoc(doc(db,'appConfig','experience'),p,{merge:true});Object.assign(experienceConfig,p);toast('Invite credit settings saved','ok');}catch(e){toast(e.message,'err');}finally{b.disabled=false;}};$('viewCreditAudit').onclick=()=>viewCreditAudit($('adjustReward').elements.uid.value.trim());$('adjustReward').onsubmit=async e=>{e.preventDefault();const f=e.target.elements,uid=f.uid.value.trim(),delta=Number(f.delta.value),reason=f.reason.value.trim();if(!uid||uid.includes('/')||!Number.isSafeInteger(delta)||!delta||Math.abs(delta)>100000||!reason)return toast('Enter a UID, whole-number adjustment and reason.','warn');if(!await confirmAction('Apply Rs. '+delta+' credit adjustment to '+uid+'?'))return;const b=e.submitter;b.disabled=true;try{await adjustRewardCredit(uid,delta,reason,uuid());if(experienceSession)experienceSession.referral=null;toast('Credit adjusted and audit saved','ok');}catch(e){toast(e.message,'err');}finally{b.disabled=false;}};}
async function adjustRewardCredit(uid,delta,reason,id){if(!state.isAdmin)throw Error('Administrator required.');if(!Number.isSafeInteger(delta)||!delta||Math.abs(delta)>100000||!reason.trim()||reason.length>300)throw Error('Invalid adjustment.');const account=doc(db,'referralAccounts',uid),audit=doc(db,'adminAuditLogs','credit_'+id);await runTransaction(db,async tx=>{const [a,prior]=await Promise.all([tx.get(account),tx.get(audit)]);if(prior.exists())return;if(!a.exists())throw Error('Ask this student to open Invite first.');const before=Number(a.data().balance||0),after=before+delta;if(!Number.isSafeInteger(after)||after<0)throw Error('Credit balance cannot be negative.');tx.update(account,{balance:after});tx.set(audit,{action:'inviteCreditAdjustment',uid,delta,before,after,reason,actor:state.user.uid,createdAt:serverTimestamp()});});djInvalidateAuditPages();}

async function viewCreditAudit(uid){
 if(!state.isAdmin)return;if(!uid||uid.includes('/'))return toast('Enter a student UID first.','warn');
 const actor=requireSession(),generation=authGeneration,host=$('creditAuditDetails');
 host.innerHTML='<div id="djCreditBalance"></div><div id="djCreditLogs"></div><button class="btn btn-ghost btn-sm" id="djCreditMore">Load Latest (3)</button><button class="btn btn-ghost btn-sm" id="djCreditRefresh">Refresh Data</button><p class="muted small" id="djCreditStatus"></p>';
 const balance=$('djCreditBalance'),list=$('djCreditLogs'),more=$('djCreditMore'),refresh=$('djCreditRefresh'),status=$('djCreditStatus');
 const base="credit-audit:"+uid+":",n=3;let cursor=null,shown=0;
 const current=()=>state.isAdmin&&state.user?.uid===actor&&authGeneration===generation&&list.isConnected;
 const load=async(force=false,cacheOnly=false)=>{
  if(!current()||more.disabled)return;more.disabled=refresh.disabled=true;
  const first=force||!shown,nextCursor=force?null:cursor,key=base+(nextCursor?.id||"first"),saved=fastReads.get(readScope(key));
  try{
   if(cacheOnly&&(!saved||saved.pending)){status.textContent="No saved audit. Press Load Latest.";return;}
   const data=cacheOnly?await saved.promise:await djAdminDetailRead(key,base,async()=>{
    const [account,logs]=await Promise.all([first?getDocFromServer(doc(db,"referralAccounts",uid)):Promise.resolve(null),getDocsFromServer(query(collection(db,"adminAuditLogs"),where("uid","==",uid),orderBy("createdAt","desc"),...(nextCursor?[startAfter(nextCursor)]:[]),limit(n)))]);
    return {account:account?.data()||null,logs};
   },Infinity,force);
   if(!current())return;
   if(first){shown=0;cursor=null;list.innerHTML="";balance.innerHTML='<p><strong>Credit: Rs. '+Number(data.account?.balance||0)+'</strong></p><p>Inviter: '+esc(data.account?.referredBy||'None')+'</p>';}
   const cards=data.logs.docs.map(d=>d.data()).filter(a=>a.action==="inviteCreditAdjustment").map(a=>'<p>'+esc(a.reason)+' · Rs. '+Number(a.delta)+' · '+Number(a.before)+' → '+Number(a.after)+' · Admin: '+esc(a.actor)+' · '+esc(securityWhen(a.createdAt))+'</p>');
   if(cards.length)list.insertAdjacentHTML("beforeend",cards.join(""));
   if(data.logs.size)cursor=data.logs.docs.at(-1);shown+=data.logs.size;more.hidden=data.logs.size<n;more.textContent="Load 3 older records";
   status.textContent="Checked "+shown+" audit records. "+(cards.length?"":"No credit adjustments in this page. ")+(more.hidden?"End of history.":"Load older records if needed.")+(saved?.auditStale&&!force?" Saved data; refresh for recent changes.":"");
  }catch(e){if(current())status.textContent="Audit unavailable; saved data retained. "+e.message;}finally{more.disabled=refresh.disabled=false;}
 };
 more.onclick=()=>load();refresh.onclick=()=>{if(!more.disabled&&djConfirmDetailRefresh())return load(true);};await load(false,true);
}

function classifyCaptureSwipe(points,touches,elapsed){if(elapsed>1000||touches.length!==3||points.length!==3)return 'reject';const now=new Map(touches.map(t=>[t.identifier,t]));const moves=points.map(p=>{const t=now.get(p.id);return t?{dx:t.clientX-p.x,dy:t.clientY-p.y}:null;});if(moves.some(m=>!m||Math.abs(m.dx)>42||m.dy< -12))return 'reject';return moves.every(m=>m.dy>=60)&&Math.max(...moves.map(m=>m.dy))-Math.min(...moves.map(m=>m.dy))<=44?'signal':'pending';}
function noticeStorageKey(n,s){return 'dj_notice_'+s.uid+'_'+n.id+(n.revision?'_'+n.revision:'');}
function notificationVisible(n,s,profile,screen,now){if(!s||n.active===false||n.targetUid&&!['all',s.uid].includes(n.targetUid)||n.startsAt&&securityMs(n.startsAt)>now||n.expiresAt&&securityMs(n.expiresAt)<=now)return false;if(n.screen&&n.screen!=='all'&&n.screen!==screen)return false;if(n.placement==='home'&&screen!=='home')return false;if(!n.localSecurity&&['exam','practice'].includes(screen)&&n.screen!=='all'&&n.screen!==screen)return false;const paid=securityMs(profile?.premium?.expiry)>now,a=n.audience||'all';if(a==='premium'&&!paid||a==='free'&&paid||a==='expired'&&(!profile?.premium||paid)||a==='new'&&(!securityMs(profile?.createdAt)||now-securityMs(profile.createdAt)>30*86400000))return false;if(n.trigger==='invite'&&!s.inviteApplied&&!s.referral?.appliedCode)return false;let dismissed=0;try{dismissed=Number(djLocalStorage.getItem(noticeStorageKey(n,s)))||0;}catch{}if(dismissed&&(!(n.repeatHours>0)||now-dismissed<n.repeatHours*3600000))return false;s.noticeStarted ||=new Map();const key=noticeStorageKey(n,s);if(!s.noticeStarted.has(key)||n.repeatHours>0&&now-s.noticeStarted.get(key)>=n.repeatHours*3600000)s.noticeStarted.set(key,now);return !(n.displaySeconds>0&&now-s.noticeStarted.get(key)>=n.displaySeconds*1000);}
function bindNoticeButtons(host,rows){host.querySelectorAll('[data-dismiss-notice]').forEach(b=>b.onclick=()=>{const n=rows.find(n=>n.id===b.dataset.dismissNotice);try{djLocalStorage.setItem(noticeStorageKey(n,experienceSession),String(Date.now()));}catch{}host.dataset.signature='';mountNotifications();mountHomeNotices();});host.querySelectorAll('[data-notice-invite]').forEach(b=>b.onclick=()=>openInvite());}
function noticeCardBody(n){return '<div class="notice-heading"><img src="./icons/icon-512.png" alt="Dream Japan"><strong>'+esc(n.title)+'</strong></div>'+(n.placement==='home'?'<div>'+passageHTML(n.message)+'</div>':'<p>'+esc(n.message)+'</p>')+(n.type==='invite'?'<button type="button" class="btn notice-cta" data-notice-invite="'+esc(n.id)+'">Invite friend</button>':'')+(n.closeable!==false?'<button type="button" aria-label="Dismiss notification" data-dismiss-notice="'+esc(n.id)+'">×</button>':'');}
function resetNotificationEditor(){const f=$('notificationForm');if(!f)return;f.reset();f.elements.noticeId.value='';delete f.dataset.createdAt;delete f.dataset.active;$('noticeEditMode').textContent='Creating a new notification';}
function bindNotificationEditor(){const form=$('notificationForm');mountNotificationJSONTools();$('newNotice').onclick=resetNotificationEditor;form.onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;try{const f=form.elements,targetUid=f.targetUid.value.trim(),title=f.title.value.trim(),message=f.message.value.trim(),id=f.noticeId.value.trim(),startsAt=f.startsAt.value?new Date(f.startsAt.value):null,expiresAt=f.expiresAt.value?new Date(f.expiresAt.value):null,displaySeconds=Number(f.displaySeconds.value),repeatHours=Number(f.repeatHours.value);if(!targetUid||targetUid.includes('/')||!title||title.length>120||!message||message.length>4000)throw Error('Fill target, title and message within the limits.');if(startsAt&&!Number.isFinite(startsAt.getTime())||expiresAt&&!Number.isFinite(expiresAt.getTime())||startsAt&&expiresAt&&expiresAt<=startsAt)throw Error('Enter valid start and expiry times.');if(!Number.isFinite(displaySeconds)||displaySeconds<0||displaySeconds>86400||!Number.isFinite(repeatHours)||repeatHours<0||repeatHours>8760)throw Error('Invalid display/repeat duration.');if(targetUid!=='all'){const student=await getDocFromServer(doc(db,'users',targetUid));if(!student.exists())throw Error('Student UID not found. Copy the Firebase UID from the student security profile.');}const ref=id?doc(db,'appNotifications',id):doc(collection(db,'appNotifications'));await setDoc(ref,{targetUid,title,message,type:f.noticeType.value,audience:f.audience.value,screen:f.screen.value,placement:f.placement.value,trigger:f.trigger.value,displaySeconds,repeatHours,startsAt,expiresAt,active:form.dataset.active!=='false',closeable:f.closeable.checked,revision:String(Date.now()),updatedAt:serverTimestamp(),createdAt:id&&Number(form.dataset.createdAt)?new Date(Number(form.dataset.createdAt)):serverTimestamp()});resetNotificationEditor();await loadAdminNotices();toast(id?'Notification updated':'New notification saved','ok');}catch(err){toast(err.message,'err');}finally{b.disabled=false;}};}

function notificationJSONExample(){return {schemaVersion:1,notifications:[{title:'Invite a friend',message:'Invite your friend and earn reward credit after a verified premium purchase.',type:'invite',targetUid:'all',audience:'all',screen:'home',placement:'home',trigger:'manual',active:true,closeable:true,displaySeconds:0,repeatHours:0,startsAt:null,expiresAt:null}]};}
function notificationPrompt(){return 'Create Dream Japan notification JSON. Output JSON only, matching this exact example: '+JSON.stringify(notificationJSONExample(),null,2)+'\nUse schemaVersion=1 and notifications array (1–30 entries). Each entry requires title (1–120 characters), message (1–4000 characters), targetUid (all or an actual Firebase UID supplied by admin). Types: announcement, invite, warning, message. Audiences: all, free, premium, expired, new. Screens: all, home, profile, tests, exam, practice. Placement: center or home. Triggers: manual, login, invite. Invite type automatically adds an Invite friend action; invite trigger means after a referral code is applied, not an invitation offer. displaySeconds: integer 0–86400 (0 stays until dismissed). repeatHours: number 0–8760. active and closeable must be booleans. startsAt/expiresAt: null or ISO timestamp with timezone; expiry must follow start. Optional id uses letters, digits, underscore or hyphen, max120; include only to edit a known existing notification. Never invent user IDs. Do not include createdAt, updatedAt, revision or other fields. Home message allows safe basic HTML (p, strong, br, lists); no scripts, handlers, links or white text. Use plain text for centered messages. New entries without id create independent notices. Existing IDs require explicit overwrite confirmation in the importer. No paid AI API is needed.';}
function validateNotificationJSON(value){if(!value||typeof value!=='object'||Array.isArray(value)||value.schemaVersion!==1||Object.keys(value).some(k=>!['schemaVersion','notifications'].includes(k))||!Array.isArray(value.notifications)||!value.notifications.length||value.notifications.length>30)throw Error('Use schemaVersion 1 with 1–30 notifications.');const allowed=['id','title','message','targetUid','type','audience','screen','placement','trigger','active','closeable','displaySeconds','repeatHours','startsAt','expiresAt'],ids=new Set();return value.notifications.map((row,i)=>{const fail=m=>{throw Error('Notification '+(i+1)+': '+m);};if(!row||typeof row!=='object'||Array.isArray(row)||Object.keys(row).some(k=>!allowed.includes(k)))fail('Unknown or invalid fields.');const d={...row};for(const [key,max]of [['title',120],['message',4000],['targetUid',128]]){if(typeof d[key]!=='string'||!d[key].trim()||d[key].length>max)fail('Invalid '+key);d[key]=d[key].trim();}if(d.targetUid.includes('/'))fail('Use a Firebase UID or all.');if(d.id!==undefined){if(typeof d.id!=='string'||!/^[A-Za-z0-9_-]{1,120}$/.test(d.id)||ids.has(d.id))fail('Invalid or repeated id.');ids.add(d.id);}for(const [key,options]of Object.entries({type:['announcement','invite','warning','message'],audience:['all','free','premium','expired','new'],screen:['all','home','profile','tests','exam','practice'],placement:['center','home'],trigger:['manual','login','invite']})){d[key]??=options[0];if(!options.includes(d[key]))fail('Invalid '+key);}for(const key of ['active','closeable']){d[key]??=true;if(typeof d[key]!=='boolean')fail(key+' must be boolean.');}d.displaySeconds??=0;d.repeatHours??=0;if(!Number.isInteger(d.displaySeconds)||d.displaySeconds<0||d.displaySeconds>86400||typeof d.repeatHours!=='number'||!Number.isFinite(d.repeatHours)||d.repeatHours<0||d.repeatHours>8760)fail('Invalid timing numbers.');for(const key of ['startsAt','expiresAt']){d[key]??=null;if(d[key]!==null){if(typeof d[key]!=='string'||!/^\d{4}-\d\d-\d\dT.+(?:Z|[+-]\d\d:\d\d)$/.test(d[key])||!Number.isFinite(Date.parse(d[key])))fail('Invalid '+key+' ISO timestamp.');d[key]=new Date(d[key]);}}if(d.startsAt&&d.expiresAt&&d.expiresAt<=d.startsAt)fail('Expiry must follow start.');return d;});}
function notificationJSONRow(id,d){return {id,title:String(d.title||''),message:String(d.message||''),targetUid:d.targetUid||'all',type:d.type||'announcement',audience:d.audience||'all',screen:d.screen||'all',placement:d.placement||'center',trigger:d.trigger||'manual',active:d.active!==false,closeable:d.closeable!==false,displaySeconds:Number(d.displaySeconds)||0,repeatHours:Number(d.repeatHours)||0,startsAt:securityMs(d.startsAt)?new Date(securityMs(d.startsAt)).toISOString():null,expiresAt:securityMs(d.expiresAt)?new Date(securityMs(d.expiresAt)).toISOString():null};}
function noticeImportFingerprint(id,d){return JSON.stringify([notificationJSONRow(id,d),d.revision||'',securityMs(d.updatedAt)]);}
async function importNotificationJSON(value){if(!state.isAdmin)throw Error('Administrator required.');const rows=validateNotificationJSON(value),refs=rows.map(d=>d.id?doc(db,'appNotifications',d.id):doc(collection(db,'appNotifications'))),before=await Promise.all(refs.map(ref=>getDocFromServer(ref))),overwrite=before.filter(x=>x.exists()).length;const preview='Import '+rows.length+' notifications: '+(rows.length-overwrite)+' new, '+overwrite+' existing IDs will be overwritten. Existing items not in this import are preserved.';if(!await confirmAction(preview))return false;const targetUIDs=[...new Set(rows.map(r=>r.targetUid).filter(uid=>uid!=='all'))];await runTransaction(db,async tx=>{const snaps=await Promise.all(refs.map(ref=>tx.get(ref))),users=await Promise.all(targetUIDs.map(uid=>tx.get(doc(db,'users',uid))));if(users.some(u=>!u.exists()))throw Error('A target Firebase UID was not found. Nothing was imported.');for(let i=0;i<rows.length;i++){if(snaps[i].exists()!==before[i].exists()||snaps[i].exists()&&noticeImportFingerprint(refs[i].id,snaps[i].data())!==noticeImportFingerprint(refs[i].id,before[i].data()))throw Error('A notification changed during review. Retry the import.');}for(let i=0;i<rows.length;i++){const {id,...d}=rows[i];tx.set(refs[i],{...d,createdAt:snaps[i].data()?.createdAt||serverTimestamp(),updatedAt:serverTimestamp(),revision:uuid()},{merge:true});}});await loadAdminNotices();resetNotificationEditor();return true;}
async function exportNotificationJSON(){if(!state.isAdmin)throw Error('Administrator required.');let cursor;const rows=[];for(let i=0;i<10;i++){const page=await getDocsFromServer(query(collection(db,'appNotifications'),orderBy('createdAt','desc'),...(cursor?[startAfter(cursor)]:[]),limit(100)));rows.push(...page.docs.map(d=>notificationJSONRow(d.id,d.data())));if(page.size<100){if(!rows.length)throw Error('No notifications to export.');return {schemaVersion:1,notifications:rows};}cursor=page.docs.at(-1);}throw Error('More than 1000 notifications. Use selected exports; no partial file was downloaded.');}
function mountNotificationJSONTools(){if($('notificationJSONTools'))return;const host=document.createElement('section');host.id='notificationJSONTools';host.className='notification-json-tools';host.innerHTML='<h4>Notification JSON & AI templates</h4><button type="button" class="btn btn-ghost" id="toggleNotificationJSON" aria-expanded="false">Import / export / edit JSON</button><div id="notificationJSONPanel" hidden><div class="toolbar"><button type="button" class="btn btn-ghost" id="downloadNoticePrompt">Download AI prompt</button><button type="button" class="btn btn-ghost" id="downloadNoticeExample">Example JSON</button><button type="button" class="btn btn-ghost" id="exportNotices">Export all</button><button type="button" class="btn btn-ghost" id="editNoticeJSON">Selected notice → JSON</button></div><label>Load JSON file<input type="file" id="noticeJSONFile" accept=".json,application/json"></label><label>Notification JSON<textarea class="input" id="noticeJSONEditor" rows="12" spellcheck="false"></textarea></label><button type="button" class="btn btn-primary" id="importNotices">Validate, review and import</button><p class="muted small">Up to 30 entries per import. Existing IDs require overwrite confirmation. No other notices are deleted.</p></div>';$('notificationForm').after(host);$('noticeJSONEditor').value=JSON.stringify(notificationJSONExample(),null,2);$('toggleNotificationJSON').onclick=()=>{const p=$('notificationJSONPanel');p.hidden=!p.hidden;$('toggleNotificationJSON').setAttribute('aria-expanded',String(!p.hidden));};$('downloadNoticePrompt').onclick=()=>downloadTextFile('dream-japan-notification-prompt.txt',notificationPrompt());$('downloadNoticeExample').onclick=()=>downloadJSON('dream-japan-notification-example.json',notificationJSONExample());$('noticeJSONFile').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>262144)throw Error('Use a JSON file under 256 KB.');const text=await f.text();validateNotificationJSON(JSON.parse(text));$('noticeJSONEditor').value=text;}catch(e){toast(e.message,'err');}};$('editNoticeJSON').onclick=()=>{const id=$('notificationForm').elements.noticeId.value;if(!id)return toast('Use Edit on a saved notification first.','warn');const row=$('adminNotices')._noticeRows?.find(d=>d.id===id);if(!row)return toast('Refresh the admin list and select the notice again.','warn');$('noticeJSONEditor').value=JSON.stringify({schemaVersion:1,notifications:[notificationJSONRow(id,row.data())]},null,2);};$('exportNotices').onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{downloadJSON('dream-japan-notifications.json',await exportNotificationJSON());}catch(e){toast(e.message,'err');}finally{b.disabled=false;}};$('importNotices').onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{if(await importNotificationJSON(JSON.parse($('noticeJSONEditor').value)))toast('Notifications imported','ok');}catch(e){toast(e.message,'err');}finally{b.disabled=false;}};}

const CAPTURE_RULES_MESSAGE='DREAM JAPAN Mock Test– Rules:\n\n1. Screenshots and screen recording are not allowed.\n2. Do not share questions or study materials.\n3. Do not share your account with others.\n4. Breaking these rules may result in an account block.\n5. Serious violations may result in a permanent ban.';
function validCaptureContact(points){return points.length===3&&new Set(points.map(p=>p.id)).size===3&&points.every((a,i)=>points.every((b,j)=>i===j||(a.x-b.x)**2+(a.y-b.y)**2>=324));}
function automaticBlockState(profile,activity,now=Date.now()){const reset=securityMs(profile.securityResetAt)||0,decisions=sparkDecisions(profile,activity?.spark),short=securityMs(activity?.autoShortAt),long=securityMs(activity?.autoLongAt);return {permanent:decisions.some(r=>r.action==='permanent'),until:Math.max(0,...decisions.filter(r=>r.action==='temporary').map(r=>r.until),short>reset?short+3600000:0,long>reset?long+86400000:0)};}
function mountCategoryManagement(){if($('categoryEditorToggle')||!$('extraKind'))return;const host=document.createElement('section');host.className='card mt-2';host.innerHTML='<button type="button" class="btn btn-ghost" id="categoryEditorToggle" aria-expanded="false" aria-controls="categoryEditorPanel">Edit category and section names</button><div id="categoryEditorPanel" hidden></div>';document.querySelector('.dj-management')?.append(host);$('categoryEditorToggle').onclick=()=>{const panel=$('categoryEditorPanel');if(!$('categoryNameForm')){mountCategoryEditor();const editor=$('categoryNameForm')?.closest('section');if(editor)panel.append(editor);}panel.hidden=!panel.hidden;$('categoryEditorToggle').setAttribute('aria-expanded',String(!panel.hidden));};}

function bindCapturePolicyShortcut(form){const b=$('enableCapturePolicy');if(!b)return;b.onclick=async()=>{b.disabled=true;try{const enabled=!experienceConfig.captureAutoBlock,patch={captureAutoBlock:enabled,...(enabled?{captureAutoWarn:true}:{})};await setDoc(doc(db,'appConfig','experience'),patch,{merge:true});Object.assign(experienceConfig,patch);form.elements.captureAutoBlock.checked=enabled;form.elements.captureAutoWarn.checked=experienceConfig.captureAutoWarn;paintCapturePolicy(form);toast(enabled?'Three-finger blocks enabled':'Automatic blocks disabled; existing restrictions stay in place','ok');}catch(e){toast(e.message,'err');}finally{b.disabled=false;}};b.onclick._djFast=true;}



function paintCapturePolicy(form){const on=experienceConfig.captureAutoBlock===true,label=form.querySelector('.capture-policy-state strong'),b=$('enableCapturePolicy');if(label){label.textContent=on?'ON':'OFF';label.className=on?'is-on':'is-off';}if(b){b.textContent=on?'Disable three-finger blocks':'Enable three-finger threshold blocks';b.setAttribute('aria-pressed',String(on));}if($('captureModeHelp'))$('captureModeHelp').textContent=(on?'Threshold blocks are enabled.':'Threshold blocks are disabled.')+' Changes below need Save policy. Disabling does not clear an existing block.';}
function validateAutomationRules(rules){if(!Array.isArray(rules)||rules.length>5)throw Error('Use at most 5 custom conditions.');const ids=new Set();return rules.map(value=>{if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Each condition must be an object.');const r={...value,windowMinutes:value.windowMinutes??1440};if(typeof r.id!=='string'||!/^[a-zA-Z0-9_-]{1,40}$/.test(r.id)||ids.has(r.id)||!SPARK_EVENTS.includes(r.event)||!['warning','temporary','permanent'].includes(r.action)||!Number.isInteger(r.threshold)||r.threshold<1||r.threshold>10000||typeof r.message!=='string'||!r.message.trim()||r.message.length>4000||typeof r.targetUid!=='string'||!r.targetUid||r.targetUid.includes('/')||!Number.isInteger(r.windowMinutes)||r.windowMinutes<1||r.windowMinutes>1440||r.action==='temporary'&&(!Number.isInteger(r.minutes)||r.minutes<1||r.minutes>525600)||r.enabled!==undefined&&typeof r.enabled!=='boolean')throw Error('Invalid condition: '+(r.id||'missing ID'));ids.add(r.id);return r;});}
function friendlyDuration(minutes){return minutes%1440===0?{value:minutes/1440,unit:1440}:minutes%60===0?{value:minutes/60,unit:60}:{value:minutes,unit:1};}
function enhancePolicyInputs(form){if(form.querySelector('.policy-tiers'))return;const f=form.elements,thresholds=experienceConfig.captureThresholds||[3,5,7],minutes=experienceConfig.captureMinutes||[60,720,1440];f.captureThresholds.closest('label').hidden=true;f.captureMinutes.closest('label').hidden=true;const host=document.createElement('section');host.className='policy-tiers';host.innerHTML='<h4>Daily three-finger limits</h4><p class="muted small">Example: 3 signals → 1 hour; 5 signals → 12 hours; 7 signals → 1 day. Counts continue after a temporary block. Each day starts at Nepal midnight.</p>'+thresholds.map((count,i)=>{const d=friendlyDuration(minutes[i]);return '<div class="policy-tier" data-tier="'+i+'"><label>Signals in one day<input class="input" data-count type="number" min="1" max="10000" value="'+count+'" required></label><label>Block for<input class="input" data-duration type="number" min="1" value="'+d.value+'" required></label><label>Unit<select class="input" data-unit>'+[[1,'Minutes'],[60,'Hours'],[1440,'Days']].map(([n,t])=>'<option value="'+n+'" '+(n===d.unit?'selected':'')+'>'+t+'</option>').join('')+'</select></label><small>Level '+(i+1)+' — use higher counts and longer durations for the next level.</small></div>';}).join('');f.captureThresholds.closest('label').before(host);const raw=f.customRules,oldLabel=raw.closest('label'),oldHelp=oldLabel.nextElementSibling,section=document.createElement('section');section.className='policy-custom';section.innerHTML='<h4>Extra automatic conditions</h4><p class="muted small">Example: 5 copy attempts within a fixed 60-minute window → warning. Up to 5 conditions. A condition fires once per window; changing or disabling it does not clear old blocks.</p><div id="friendlyRuleList"></div><button type="button" class="btn btn-ghost" id="addFriendlyRule">Add condition</button><details class="mt-2"><summary>Advanced JSON (optional)</summary><div id="advancedRuleSlot"></div><button type="button" class="btn btn-ghost" id="applyRuleJSON">Apply JSON to form</button></details>';oldLabel.before(section);$('advancedRuleSlot').append(oldLabel);if(oldHelp?.tagName==='P')$('advancedRuleSlot').append(oldHelp);raw.oninput=()=>{raw.dataset.pending='true';};const discard=document.createElement('button');discard.type='button';discard.className='btn btn-ghost';discard.textContent='Use form values';discard.onclick=()=>{delete raw.dataset.pending;raw.value=JSON.stringify(readFriendlyRules(),null,2);};$('applyRuleJSON').after(discard);drawFriendlyRules(validateAutomationRules(experienceConfig.customRules||[]));$('addFriendlyRule').onclick=()=>{try{const rows=readFriendlyRules();if(rows.length>=5)throw Error('Maximum 5 conditions.');rows.push({id:'rule_'+uuid().replaceAll('-','').slice(0,25),event:'copy',threshold:5,windowMinutes:60,action:'warning',minutes:60,targetUid:'all',enabled:true,message:'Please follow the app rules.'});drawFriendlyRules(rows);}catch(e){toast(e.message,'err');}};$('applyRuleJSON').onclick=()=>{try{drawFriendlyRules(validateAutomationRules(JSON.parse(raw.value)));delete raw.dataset.pending;toast('JSON applied to form. Save policy to publish.','ok');}catch(e){toast(e.message,'err');}};}
function drawFriendlyRules(rows){const root=$('friendlyRuleList');root.innerHTML='';rows.forEach(r=>{const card=document.createElement('div');card.className='automation-rule';card._rule={...r};const select=(key,options)=>'<select class="input" data-rule-key="'+key+'">'+options.map(([v,t])=>'<option value="'+v+'" '+(r[key]===v?'selected':'')+'>'+t+'</option>').join('')+'</select>';card.innerHTML='<div class="rule-fields"><label>Watch for'+select('event',SPARK_EVENTS.map(e=>[e,{capture:'Three-finger / capture risk',copy:'Copy attempts',paste:'Paste attempts',menu:'Context menu',shortcut:'Protected shortcut',rapid:'Rapid question requests',imageSave:'Image-save signals',audioSave:'Audio-save signals',login:'Login events'}[e]||e]))+'</label><label>After this many events<input class="input" data-rule-key="threshold" type="number" min="1" max="10000" value="'+r.threshold+'"></label><label>Window (minutes)<input class="input" data-rule-key="windowMinutes" type="number" min="1" max="1440" value="'+r.windowMinutes+'"></label><label>Action'+select('action',[['warning','Show warning'],['temporary','Temporary block'],['permanent','Permanent block']])+'</label><label data-rule-minutes>Block minutes<input class="input" data-rule-key="minutes" type="number" min="1" max="525600" value="'+(r.minutes||60)+'"></label><label>Target UID or all<input class="input" data-rule-key="targetUid" value="'+esc(r.targetUid)+'"></label><label class="full-width">Message<textarea class="input" data-rule-key="message" maxlength="4000">'+esc(r.message)+'</textarea></label><label><input data-rule-key="enabled" type="checkbox" '+(r.enabled!==false?'checked':'')+'> Enabled</label><button type="button" class="btn btn-ghost" data-remove-rule>Remove condition</button></div>';const visibility=()=>card.querySelector('[data-rule-minutes]').hidden=card.querySelector('[data-rule-key=action]').value!=='temporary';card.querySelector('[data-rule-key=action]').onchange=visibility;card.querySelector('[data-remove-rule]').onclick=()=>{card.remove();$('addFriendlyRule').disabled=root.children.length>=5;};root.append(card);visibility();});$('addFriendlyRule').disabled=rows.length>=5;}
function readFriendlyRules(){return [...$('friendlyRuleList').children].map(card=>{const r={...card._rule};for(const input of card.querySelectorAll('[data-rule-key]'))r[input.dataset.ruleKey]=input.type==='checkbox'?input.checked:input.type==='number'?Number(input.value):input.value.trim();return r;});}
function syncPolicyEditors(form){if(form.elements.customRules.dataset.pending)throw Error('Click Apply JSON to form, or Use form values, before Save policy.');const rows=[...form.querySelectorAll('[data-tier]')];form.elements.captureThresholds.value=JSON.stringify(rows.map(row=>Number(row.querySelector('[data-count]').value)));form.elements.captureMinutes.value=JSON.stringify(rows.map(row=>Number(row.querySelector('[data-duration]').value)*Number(row.querySelector('[data-unit]').value)));form.elements.customRules.value=JSON.stringify(validateAutomationRules(readFriendlyRules()));}
function bindHomeStatsRefresh(){
 const b=$('refreshHomeStats');if(!b)return;
 b.disabled=false;b.title="Refresh results from the cloud (normally uses saved results).";
 b.onclick=async()=>{const uid=requireSession(),generation=authGeneration;if(loadResultsCache(uid,true)!==null&&!await confirmAction("Refresh results from the database? Use this if you attempted tests on another device."))return;if(state.user?.uid!==uid||authGeneration!==generation||state.screen!=="home")return;const inflight=fastReads.get(readScope("progress-results"));if(inflight?.pending)return;b.disabled=true;
 clearFastReads("progress-results","has-legacy");for(const key of [...fastReads.keys()])if(key.startsWith(readScope("latest:")))fastReads.delete(key);for(const key of [...loadedViews.keys()])if(key===uid+":results"||key.startsWith(uid+":start-result:"))loadedViews.delete(key);
 try{const rows=await memoRead("progress-results",()=>loadResults(uid),djCacheMs("progressMinutes"));if(state.user?.uid===uid&&authGeneration===generation){state.results=latestBySet([...rows,...state.results]);if(state.screen==="home")render();}}finally{if(b.isConnected)b.disabled=false;}
 };
}

const SECURITY_HISTORY_BATCH=10;
function historySettings(form){const f=form.elements,scope=f.scope.value,uid=f.uid.value.trim(),kind=f.kind.value,cutoff=new Date(f.cutoff.value);if(!['all','individual'].includes(scope)||!['events','actions'].includes(kind)||scope==='individual'&&(!uid||uid.includes('/')||uid.length>128)||!Number.isFinite(cutoff.getTime())||cutoff.getTime()>Date.now()+1000)throw Error('Select a valid scope, Firebase UID and a past cutoff date.');return {scope,uid,kind,cutoff};}
function newHistoryScan(settings){return {...settings,key:JSON.stringify(settings),parentCursor:null,parentDone:settings.scope==='individual',queue:settings.scope==='individual'?[{uid:settings.uid,cursor:null}]:[],done:false,pending:[]};}
async function loadSecurityHistoryBatch(scan){if(!state.isAdmin)throw Error('Administrator required.');if(scan.pending.length)return scan.pending;if(scan.done)return [];if(!scan.queue.length&&!scan.parentDone){const source=scan.kind==='events'?'securityActivity':'users',page=await getDocsFromServer(query(collection(db,source),orderBy(documentId()),...(scan.parentCursor?[startAfter(scan.parentCursor)]:[]),limit(5)));scan.parentCursor=page.docs.at(-1)||scan.parentCursor;scan.parentDone=page.size<5;scan.queue=page.docs.map(d=>({uid:d.id,cursor:null,latest:source==='securityActivity'?(d.data().lastEvent||''):undefined}));}if(!scan.queue.length){scan.done=scan.parentDone;return [];}const account=scan.queue[0];if(scan.kind==='events'&&account.latest===undefined){const summary=await getDocFromServer(securityActivityRef(account.uid));account.latest=summary.data()?.lastEvent||'';}const source=scan.kind==='events'?collection(securityActivityRef(account.uid),'events'):securityActions(account.uid),page=await getDocsFromServer(query(source,where('createdAt','<',scan.cutoff),orderBy('createdAt','desc'),...(account.cursor?[startAfter(account.cursor)]:[]),limit(SECURITY_HISTORY_BATCH)));const pending=page.docs.filter(d=>scan.kind!=='events'||d.id!==account.latest).map(d=>({uid:account.uid,id:d.id,path:d.ref?.path||(scan.kind==='events'?'securityActivity/'+account.uid+'/events/':'users/'+account.uid+'/securityActions/')+d.id,data:d.data()}));account.cursor=page.docs.at(-1)||account.cursor;if(page.size<SECURITY_HISTORY_BATCH)scan.queue.shift();scan.done=scan.parentDone&&!scan.queue.length;scan.pending=pending;return pending;}
async function deleteSecurityHistoryRows(rows,scope){if(!state.isAdmin)throw Error('Administrator required.');if(rows.length>SECURITY_HISTORY_BATCH)throw Error('History batch is too large.');if(!rows.length)return;const batch=writeBatch(db);for(const row of rows){if(!/^securityActivity\/[^/]+\/events\/[^/]+$/.test(row.path)&&!/^users\/[^/]+\/securityActions\/[^/]+$/.test(row.path))throw Error('Invalid security history path.');batch.delete(doc(db,row.path));}batch.set(doc(collection(db,'adminAuditLogs')),{action:'deleteSecurityHistory',actor:state.user.uid,createdAt:serverTimestamp(),scope:scope.scope,targetUid:scope.scope==='individual'?scope.uid:'all',kind:scope.kind,cutoff:scope.cutoff,count:rows.length,paths:rows.map(row=>row.path)});await batch.commit();}
function mountSecurityHistoryManager(){if($('securityHistoryManager'))return;const host=document.createElement('section');host.id='securityHistoryManager';host.className='card security-history-tools';const date=new Date(Date.now()-60000),local=new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16);host.innerHTML='<h3>Past security history</h3><p class="muted small">Manage event logs or admin action history. Active blocks, counters, latest event and audit trail remain protected.</p><form id="securityHistoryForm"><label>Students<select class="input" name="scope"><option value="individual">Individual student</option><option value="all">All students</option></select></label><label id="historyUIDLabel">Firebase UID<input class="input" name="uid" maxlength="128"></label><label>History type<select class="input" name="kind"><option value="events">Automatic event logs</option><option value="actions">Admin action logs</option></select></label><label>Only entries before (local time)<input class="input" name="cutoff" type="datetime-local" value="'+local+'" required></label><div class="toolbar"><button type="submit" class="btn btn-primary">Load / preview</button><button type="button" class="btn btn-ghost" id="historyNext">Next batch</button><button type="button" class="btn btn-ghost" id="historyExport">Export loaded batch</button><button type="button" class="btn btn-ghost" id="historyDeleteBatch">Delete loaded batch</button><button type="button" class="btn btn-danger" id="historyDeleteMatching">Delete matching history</button></div></form><p id="historyProgress" role="status">Nothing loads until you click. Up to 10 entries per batch; up to 100 deletions per run.</p><div id="managedHistoryRows"></div>';const auto=$('loadSecurityAlerts')?.closest('section');if(auto)auto.after(host);else $('adminContent')?.append(host);const form=$('securityHistoryForm'),progress=$('historyProgress'),root=$('managedHistoryRows');let scan=null,busy=false;const settings=()=>historySettings(form);const obtain=()=>{const value=settings(),key=JSON.stringify(value);if(!scan||scan.key!==key)scan=newHistoryScan(value);return scan;};const lock=value=>{busy=value;for(const input of [...form.querySelectorAll('input,select,button'),...root.querySelectorAll('button')])input.disabled=value;};const show=()=>{root.innerHTML=(scan?.pending||[]).map((row,i)=>'<article class="history-row"><strong>'+esc(row.uid)+'</strong><small>'+securityWhen(row.data.createdAt)+' · '+esc(row.data.action||'Security event')+' · '+Number(row.data.suspicious||0)+' signals</small><button type="button" class="btn btn-ghost btn-sm" data-history-detail="'+i+'">Details</button></article>').join('')||'<p>No removable entries in this batch.</p>';root.querySelectorAll('[data-history-detail]').forEach(b=>b.onclick=()=>modal('Security history entry','<pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(JSON.stringify(scan.pending[Number(b.dataset.historyDetail)].data,null,2))+'</pre>'));};const preview=async(reset=false)=>{if(busy)return;lock(true);try{if(reset)scan=newHistoryScan(settings());else{obtain();if(scan.pending.length)scan.skipped=true;scan.pending=[];}await loadSecurityHistoryBatch(scan);show();progress.textContent=(scan.done?'End of matching history.':'Next batch continues this scan.')+' Latest event/counters are preserved.';}catch(e){progress.textContent=e.message;toast(e.message,'err');}finally{lock(false);}};form.elements.scope.onchange=()=>{$('historyUIDLabel').hidden=form.elements.scope.value==='all';scan=null;};form.onsubmit=e=>{e.preventDefault();void preview(true);};$('historyNext').onclick=()=>preview(false);$('historyExport').onclick=()=>{if(!scan?.pending.length)return toast('Load a batch first.','warn');downloadJSON('dream-japan-security-history.json',{scope:scan.scope,uid:scan.uid,kind:scan.kind,cutoff:scan.cutoff,entries:scan.pending});};$('historyDeleteBatch').onclick=async()=>{if(busy)return;if(!scan?.pending.length)return toast('Load a batch first.','warn');if(!await confirmAction('Delete these '+scan.pending.length+' history entries? This cannot be undone. Export them first. Active blocks and counters stay unchanged.'))return;lock(true);try{await deleteSecurityHistoryRows(scan.pending,scan);scan.pending=[];show();progress.textContent='Loaded batch deleted and audit saved. Continue with Next batch.';}catch(e){toast(e.message,'err');progress.textContent=e.message;}finally{lock(false);}};$('historyDeleteMatching').onclick=async()=>{if(busy)return;try{obtain();if(scan.skipped||scan.done&&!scan.pending.length)scan=newHistoryScan(settings());}catch(e){return toast(e.message,'err');}const target=scan.scope==='all'?'all students':scan.uid;if(!await confirmAction('Delete matching '+scan.kind+' history for '+target+' before '+scan.cutoff.toLocaleString()+'? Up to 100 entries per run. This cannot be undone. Latest events, blocks, counters and deletion audit records are kept.'))return;lock(true);const actor=state.user.uid;let deleted=0,steps=0;try{while(deleted<100&&steps++<30){if(!host.isConnected||state.user?.uid!==actor)throw Error('History panel or admin session changed.');if(!state.isAdmin)throw Error('Admin session ended.');if(!scan.pending.length)await loadSecurityHistoryBatch(scan);if(scan.pending.length){const chunk=scan.pending.slice(0,100-deleted);await deleteSecurityHistoryRows(chunk,scan);deleted+=chunk.length;scan.pending=scan.pending.slice(chunk.length);progress.textContent='Deleted '+deleted+' entries; audit saved.';}if(scan.done&&!scan.pending.length)break;}show();progress.textContent='Deleted '+deleted+' entries. '+(scan.done&&!scan.pending.length?'End of this scan.':'Run Delete matching history again to continue.');}catch(e){progress.textContent='Deleted '+deleted+' entries before stopping: '+e.message;toast(e.message,'err');}finally{lock(false);}};}

// Firebase Auth already persists this browser's session through getAuth().
// Never invent an authenticated user from a profile/localStorage cache.
let accountRecovery=null;
function renderSignedInRecovery(root){const offline=navigator.onLine===false,name=state.user?.displayName||state.user?.email||'';root.innerHTML='<main class="wrap page-space" style="min-height:100dvh;display:grid;place-items:center"><section class="card" style="width:min(100%,440px);text-align:center"><img src="./icons/icon-512.png" alt="Dream Japan" width="88" height="88" style="border-radius:22px;margin-bottom:20px"><h2>'+(offline?'You’re offline':'Connection check needed')+'</h2><p class="mt-2" id="retainedSessionStatus">You’re still signed in'+(name?' as '+esc(name):'')+'.</p><p class="muted mt-2">'+(offline?'Connect to the internet to check your account and continue. Your login has been kept.':'We could not finish checking your account. Your login has been kept. Retry, or contact support if the problem continues.')+'</p><button type="button" class="btn btn-primary btn-block mt-2" id="retrySignedInAccount">Retry connection</button></section></main>';const notices=$('djNotifications');if(notices)notices.hidden=true;const b=$('retrySignedInAccount');b.onclick=async()=>{b.disabled=true;try{await recoverSignedInAccount();}finally{if(b.isConnected)b.disabled=false;}};}
function needsAccountRecovery(){return !!(state.user&&(state.accountLoadError||!state.authoritativeProfile||!state.isAdmin&&experienceSession?.error));}
async function recoverSignedInAccount(){const user=auth.currentUser;if(!user||state.user?.uid!==user.uid)return;if(navigator.onLine===false){render();return;}if(accountRecovery)return accountRecovery;accountRecovery=handleAuthSession(user).finally(()=>{accountRecovery=null;});return accountRecovery;}
let djLastRecoveryWake=0;
function djRecoverOnWake(){
 if(!auth.currentUser||state.exam||state.practice||document.hidden||navigator.onLine===false||!(state.accountLoadError||experienceSession?.error)||accountRecovery)return;
 if(Date.now()-djLastRecoveryWake<10000)return;djLastRecoveryWake=Date.now();void recoverSignedInAccount();
}
window.addEventListener('online',djRecoverOnWake);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)djRecoverOnWake();});

function examAccessAllowed(set){if(state.isAdmin)return true;if(!state.user||securityIsBlocked(state.profile))return false;if(Number(set.idx)<=12)return visibleSet(set.idx)&&canUseSet(set.idx);return set.isPublished!==false&&(set.access==='free'||hasPremium());}
function canonicalExtraSets(data){const listed=Array.isArray(data.sets)?data.sets:[],byId=data.byId||{};if(state.isAdmin)return listed;return Object.entries(byId).map(([id,m])=>({...listed.find(s=>s.id===id),...m,id})).filter(s=>s.isPublished===true);}
function clearQuestionFilterResults(){questionLoadId++;state._allQs=[];state._visibleQs=[];state._questionsFilterReady=false;if($('questionsList'))$('questionsList').innerHTML='<p class="muted center">Choose group, set and section, then Apply filters to load questions.</p>';if($('qCount'))$('qCount').textContent='Questions have not been loaded.';}
async function activateApprovedRequest(rid,uid){const actor=state.user?.uid,generation=authGeneration;if(!actor||!state.isAdmin||adminTab!=='students')return;if(!await confirmAction('Confirm that payment is verified and activate this approved request? Premium and any eligible invite credits will be applied once.')||state.user?.uid!==actor||authGeneration!==generation||!state.isAdmin)return;if(await safeAction('adminMembership',{action:'activate',rid,uid})&&state.isAdmin&&state.user?.uid===actor&&authGeneration===generation){clearFastReads('approved-payment:'+uid);toast('Premium activated','ok');await djPaintRequestDecision(rid,'approved','active');loadStudents();}}
function normalizeRandomBank(bank,id,idx){for(const s of bank.sections)for(const q of s.questions){q.id=q.id||q.section+':'+q.originalIndex;q.extraBankId=id;q.extraBankIdx=idx;}return bank;}
async function loadRandomOfficialSource(source,ctx=null){if(source.kind!=='original')return normalizeRandomBank(await readExtraBank('official',source.id,ctx),source.id,source.idx);if(!await ensureSetAccess(source.idx,null,ctx))throw Error('This source is unavailable.');const rows=await readSetRows(source.idx),bank=examSet(source.idx,rows);return normalizeRandomBank({...bank,version:Number(setMeta(source.idx).version)||0},source.id,source.idx);}
async function randomSourceSignature(bank,ids){const questions=bank.sections.flatMap(s=>s.questions),rows=ids.map(id=>{const q=questions.find(q=>q.id===id);if(!q)throw Error('A source question changed or is missing.');return [id,q.q,q.p||'',q.img||'',q.au||'',q.o,q.a];}).sort((a,b)=>String(a[0]).localeCompare(String(b[0])));const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(rows)));return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');}
function renderExperienceAdmin(){const t=document.createElement('template');t.innerHTML=renderExperienceAdminContent();const root=document.createElement('div');root.className='admin-feature-grid';for(const section of [...t.content.children]){const title=section.querySelector('h3')?.textContent||'Management',feature=section.classList.contains('dj-management')?'sets':section.querySelector('#notificationForm')?'notifications':section.querySelector('#feedbackQueue')?'reviews':section.querySelector('#loadRewards')?'rewards':'policy';const details=document.createElement('details');details.className='admin-feature-panel';details.dataset.feature=feature;const summary=document.createElement('summary');summary.textContent=title;details.append(summary,section);root.append(details);}return root.outerHTML;}
function bindExperiencePanels(){
 const loaders={sets:()=>loadAdminAI(),notifications:force=>loadAdminNotices(force),reviews:force=>loadReviewQueue(false,force)};
 for(const panel of document.querySelectorAll('details[data-feature]')){
  const feature=panel.dataset.feature,loader=loaders[feature];
  if(!loader)continue; // Policy, rewards and credit audit expose explicit buttons only.
  const load=async(force=false)=>{
   if(!state.isAdmin||state.screen!=="admin"||adminTab!=="experience"||!panel.isConnected||!panel.open||panel.dataset.loading==="true"||(!force&&panel.dataset.loaded==="true"))return;
   panel.dataset.loading="true";
   try{await loader(force);panel.dataset.loaded="true";}finally{delete panel.dataset.loading;}
  };
  // A closed panel never loads on initial render, or on closing/reopening after its first load.
  panel.ontoggle=()=>{if(panel.open)void load(false);};
  const b=document.createElement('button');b.type='button';b.className='btn btn-ghost btn-sm feature-refresh';b.textContent='Refresh this section';b.onclick=()=>load(true);panel.append(b);
 }
 const link=document.querySelector('details[data-feature=policy] [data-admin-tab=security]');
 if(link)link.onclick=()=>{adminTab='security';render();if($('securityPolicyPanel'))$('securityPolicyPanel').open=true;};
 const rewards=$('loadRewards')?.closest('section');
 if(rewards&&!$('loadInviteLinks')){const b=document.createElement('button');b.type='button';b.className='btn btn-ghost';b.id='loadInviteLinks';b.textContent='View who invited whom';const rows=document.createElement('div');rows.id='inviteLinkRows';rewards.append(b,rows);b.onclick=()=>loadInviteLinks();}
}
async function loadInviteLinks(cursor){const root=$('inviteLinkRows');if(!root)return;try{const page=await getDocs(query(collection(db,'referralAccounts'),where('referredBy','!=',''),orderBy('referredBy'),...(cursor?[startAfter(cursor)]:[]),limit(25)));if(!root.isConnected)return;if(!cursor)root.innerHTML='';for(const d of page.docs){const r=d.data(),row=document.createElement('article');row.className='invite-link-row';row.innerHTML='<strong>Inviter: '+esc(r.referredBy)+'</strong><p>Invited student: '+esc(d.id)+'</p><p class="muted small">Code: '+esc(r.appliedCode)+' · '+(r.locked?'Premium/referral locked':'Not activated')+'</p><button type="button" class="btn btn-ghost btn-sm">Names and reward details</button>';row.querySelector('button').onclick=async e=>{const button=e.currentTarget;button.disabled=true;try{const [a,b,reward]=await Promise.all([getDoc(doc(db,'users',r.referredBy)),getDoc(doc(db,'users',d.id)),getDoc(doc(db,'referralRewards',d.id))]);modal('Invite details','<p>Inviter: '+esc(a.data()?.name||r.referredBy)+'</p><p>Invited student: '+esc(b.data()?.name||d.id)+'</p><p>Applied: '+esc(securityWhen(r.appliedAt))+'</p><p>Reward: '+(reward.exists()?'Rs. '+Number(reward.data().amountEach||0)+' each · '+esc(reward.data().status):'No qualifying credit recorded')+'</p>');}catch(e){toast(e.message,'err');}finally{if(button.isConnected)button.disabled=false;}};root.append(row);}root.querySelector('[data-more-invites]')?.remove();if(page.size===25){const b=document.createElement('button');b.type='button';b.dataset.moreInvites='true';b.className='btn btn-ghost';b.textContent='Load more invites';b.onclick=()=>loadInviteLinks(page.docs.at(-1));root.append(b);}if(!root.children.length)root.innerHTML='<p>No applied invitations yet.</p>';}catch(e){root.textContent=e.message;}}

function organizeSecurityPanels(){const root=$('adminContent');if(!root)return;for(const section of [...root.children]){if(section.tagName!=='SECTION')continue;const panel=document.createElement('details');panel.className='admin-feature-panel';const summary=document.createElement('summary');summary.textContent=section.querySelector('#experienceForm')?'Rules and security policy':section.id==='automaticBlockCard'?'Automatic restrictions':section.querySelector('#loadSecurityAlerts')?'Recent security alerts':section.querySelector('h3')?.textContent||'Security controls';if(section.querySelector('#experienceForm'))panel.id='securityPolicyPanel';section.before(panel);panel.append(summary,section);}}

/* JFT-Basic Guide Book: same-tab entry from signed-in set cards. */
document.addEventListener("click", event => {
  const button = event.target?.closest?.("[data-open-jft-guide]");
  if (!button || event.defaultPrevented) return;
  event.preventDefault();
  if (!state.user) { navigate("login"); return; }
  const mode=button.getAttribute("data-open-jft-guide")==="mocks"?"sample":"guide";
  if(!djIsTestShown(mode))return;
  try { window.sessionStorage.setItem("dreamJapanGuideReturnUrl", location.href); window.sessionStorage.setItem("dreamJapanGuideIdentityOnce",JSON.stringify({at:Date.now(),name:state.profile?.name||state.user?.displayName||"",email:state.user?.email||state.profile?.email||""})); } catch {}
  stopAudio();
  void djLogMaterial("guidebook","jft-basic");
  location.assign(new URL(button.getAttribute("data-open-jft-guide")==="mocks" ? "./guidebook/#mocks" : "./guidebook/", location.href).href);
});


/* Admin additions: explicit, admin-only reads and guarded bulk changes. */
function djDateRange(){
 const a=$("djDateFrom")?.value,b=$("djDateTo")?.value;
 if(!a||!b||a>b)throw Error("Select a valid start and end date.");
 const from=new Date(a+"T00:00:00+05:45"),end=new Date(b+"T00:00:00+05:45");
 if(!Number.isFinite(+from)||!Number.isFinite(+end))throw Error("Invalid date range.");
 return [from,new Date(+end+86400000)];
}
function djSafeCSV(value){let x=String(value??"");if(/^[\s]*[=+@-]|^[\t\r\n]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"';}
// Let the admin export only chosen columns from the already-selected filter.
const DJ_CSV_FIELDS=[
 {key:"email",label:"Email",get:u=>u.email},
 {key:"name",label:"Name",get:u=>u.name},
 {key:"status",label:"Account Status",get:u=>u.status},
 {key:"membership",label:"Membership",get:u=>u.premium?(membershipUntil(u.premium.expiry)>Date.now()?"Premium":"Expired"):"Free"},
 {key:"premiumStart",label:"Premium Start",get:u=>djCSVDate(u.premium?.start)},
 {key:"premiumExpiry",label:"Premium Expiry",get:u=>djCSVDate(u.premium?.expiry)},
 {key:"joined",label:"Joined Date",get:u=>djCSVDate(u.createdAt)}
];
function djCSVDate(timestamp){const n=membershipUntil(timestamp);return Number.isFinite(n)&&n>0?new Date(n).toISOString():"";}
function djBuildStudentCSV(rows,selected){
 const cols=DJ_CSV_FIELDS.filter(f=>selected.includes(f.key));
 if(!cols.length)throw Error("Select at least one column.");
 return [cols.map(f=>djSafeCSV(f.label)).join(","),...rows.map(u=>cols.map(f=>djSafeCSV(f.get(u))).join(","))].join("\r\n");
}
function djPickCSVFields(filter,term){
 return new Promise(resolve=>{
  let observer;
  const finish=value=>{observer?.disconnect();resolve(value);};
  modal("Export filtered students",'<p class="muted small">Filter: '+esc(filter)+(term?' · Search: '+esc(term):'')+'. Choose columns. Export reads all matching pages.</p><div class="dj-csv-options">'+DJ_CSV_FIELDS.map(f=>'<label><input type="checkbox" data-csv-field="'+f.key+'" '+(f.key==="email"?"checked":"")+'> '+esc(f.label)+'</label>').join("")+'</div>',
   [{label:"Cancel",cls:"btn-ghost",onClick:()=>finish(null)},{label:"Export CSV",keepOpen:true,onClick:()=>{
    const picked=Array.from(document.querySelectorAll("[data-csv-field]:checked")).map(el=>el.dataset.csvField);
    if(!picked.length){toast("Select at least one column.","warn");return;}
    finish(picked);closeModal();
   }}]);
  observer=new MutationObserver(()=>{if(!$("modal").classList.contains("show"))finish(null);});
  observer.observe($("modal"),{attributes:true,attributeFilter:["class"]});
 });
}
async function djAdminRowsAction(action){
 if(!state.isAdmin)return;const actor=requireSession(),filter=$("studentFilter").value,term=String(state._studentSearch||"").trim().normalize("NFKC").toLowerCase();
 if(action==="revoke"&&filter!=="premium-date")return toast("Select Premium start date filter first.","warn");
 const button=$(action==="csv"?"djCsvExport":"djBulkRevoke");
 button.disabled=true;
 try{
  const {constraints,sort}=studentConstraints(filter,Date.now());
  if(term)constraints.push(where("searchGrams","array-contains",Array.from(term).slice(0,3).join("")));
  const selected=action==="csv"?await djPickCSVFields(filter,term):null;
  if(action==="csv"&&!selected)return;
  if(action!=="csv"&&!await confirmAction("Read all matching pages for the Premium removal preview? This uses Firestore quota."))return;
  const rows=[];let cursor;
  for(;;){
   if(state.user?.uid!==actor||!state.isAdmin)throw Error("Admin session changed.");
   const snap=await getDocsFromServer(query(collection(db,"users"),...constraints,orderBy(sort,"desc"),...(cursor?[startAfter(cursor)]:[]),limit(100)));
   rows.push(...snap.docs.map(d=>({uid:d.id,...d.data()})).filter(u=>!term||studentSearchText(u).includes(term)));
   if(snap.size<100)break;cursor=snap.docs.at(-1);
  }
  if(action==="csv"){
   const csv=djBuildStudentCSV(rows,selected);
   const url=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="dream-japan-students.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast(rows.length+" matching rows exported.","ok");return;
  }
  const active=rows.filter(u=>u.email!==ADMIN_EMAIL&&u.uid!==actor&&membershipUntil(u.premium?.expiry)>Date.now());
  if(!active.length)return toast("No active premium memberships match.","warn");
  const snapshot=active.map(u=>({uid:u.uid,expectedPremiumStart:membershipUntil(u.premium.start),expectedPremiumExpiry:membershipUntil(u.premium.expiry)}));
  if(!await djConfirmBulkPreview(active))return;
  let done=0,skipped=0;
  for(const row of snapshot){if(state.user?.uid!==actor||!state.isAdmin)break;try{await changeMembership({...row,action:"revoke"});done++;}catch(e){console.warn("Bulk membership row skipped",e.code||e.message);skipped++;}}
  clearStudentPages();void loadStudents();toast("Removed "+done+"; skipped "+skipped+"; not processed "+(snapshot.length-done-skipped)+".","ok");
 }catch(e){toast(e.message,"err");}finally{button.disabled=false;}
}
function djInvalidateAuditPages(){for(const [key,entry] of fastReads)if(key.includes(":audit-page:")||key.includes(":credit-audit:"))entry.auditStale=true;}
function djAuditPageSize(shown){return shown===0?3:shown<5?5-shown:5;}
function djReadableAuditAction(action){
 const titles={approve:"Premium request approved",activate:"Premium activated",grant:"Premium granted",revoke:"Premium removed",resetDevice:"Device reset","practice-granted":"Practice access granted","practice-revoked":"Practice access revoked","student-note-updated":"Student note updated","renewal-offer-updated":"Renewal offer updated","reward-adjustment":"Reward credit adjusted"};
 return titles[action]||String(action||"Admin action").replace(/[-_]/g," ").replace(/^./,c=>c.toUpperCase());
}
async function djAuditIdentity(a,known){
 if(a.studentName||a.studentEmail)return {name:a.studentName,email:a.studentEmail};
 if(!a.uid||a.uid==="settings"||a.uid==="system"||a.uid==="__settings__")return {name:"Account settings"};
 const existing=known?.uid===a.uid?known:(state._allStudents||[]).find(u=>u.uid===a.uid);
 if(existing)return {name:existing.name,email:existing.email};
 // Old audit records lacking a name must not silently query profiles.
 const cached=fastReads.get(readScope("audit-student:"+a.uid))||fastReads.get(readScope("student-detail:"+a.uid));
 if(cached&&!cached.pending)try{const u=await cached.promise;if(u)return {name:u.name,email:u.email};}catch{}
 return {name:"Student ID: "+a.uid};
}
// Explicit admin refresh: do not invalidate the previous snapshot until the new read succeeds.
async function djAdminDetailRead(key,prefix,loader,ttl,force=false){
 if(!force)return memoRead(key,loader,ttl);
 const actor=requireSession(),generation=authGeneration;
 if(!state.isAdmin)throw Error("Admin only");
 const value=await loader();
 if(!state.isAdmin||state.user?.uid!==actor||authGeneration!==generation)throw Error("Admin session changed");
 if(key===prefix)clearFastReads(key);else djInvalidateAdminPages(prefix);
 fastReads.set(readScope(key),{pending:false,time:Date.now(),promise:Promise.resolve(value)});
 return value;
}
function djConfirmDetailRefresh(){return window.confirm("Refresh this data from Firebase now? Only this view will be refreshed.");}
async function djOpenAudit(uid,known=null){
 if(!state.isAdmin)return;const actor=requireSession();
 modal("Admin Action History",(known?'<button class="btn btn-ghost btn-sm" id="djAuditBack">← View Details</button>':'')+'<p class="muted small">Saved actions only until you request new data.</p><button class="btn btn-ghost btn-sm" id="djRefreshAudit">Refresh Data</button><div id="djAuditList"></div><button class="btn btn-ghost" id="djMoreAudit">Load Latest (3)</button><p class="muted small" id="djAuditCount"></p>');
 const host=$("djAuditList"),button=$("djMoreAudit"),refresh=$("djRefreshAudit");let cursor,shown=0;
 if($("djAuditBack"))$("djAuditBack").onclick=()=>djStudentDetail(uid);
 const load=async(force=false,cacheOnly=false)=>{
  if(state.user?.uid!==actor||!state.isAdmin||button.disabled)return;button.disabled=true;refresh.disabled=true;
  try{
   const base="audit-page:"+String(uid||"all")+":",nextShown=force?0:shown,nextCursor=force?null:cursor,n=djAuditPageSize(nextShown),cacheKey=base+String(nextCursor?.id||"first")+":"+n;
   const saved=fastReads.get(readScope(cacheKey));
   if(cacheOnly&&(!saved||saved.pending)){host.textContent="No saved actions. Press Load Latest.";return;}
   const snap=cacheOnly?await saved.promise:await djAdminDetailRead(cacheKey,base,()=>getDocsFromServer(query(collection(db,"adminAuditLogs"),...(uid?[where("uid","==",uid)]:[]),orderBy("createdAt","desc"),...(nextCursor?[startAfter(nextCursor)]:[]),limit(n))),Infinity,force);
   if(!host.isConnected||state.user?.uid!==actor||!state.isAdmin)return;
   const cards=await Promise.all(snap.docs.map(async d=>{const a=d.data(),student=await djAuditIdentity(a,known?{...known,uid}:null);return '<article class="dj-audit-card"><div><strong>'+esc(a.renewal?"Premium renewed":djReadableAuditAction(a.action))+'</strong><time>'+esc(securityWhen(a.createdAt))+'</time></div><p>'+esc(student.name||student.email||"Student")+'</p>'+(student.email&&student.name?'<small>'+esc(student.email)+'</small>':'')+(a.renewal?'<small>'+esc(djRenewalNoteLine(a.renewal))+'</small>':'')+'</article>'; }));
   if(!host.isConnected||state.user?.uid!==actor||!state.isAdmin)return;
   if(force||!shown){host.innerHTML="";shown=0;cursor=null;}
   if(cards.length)host.insertAdjacentHTML("beforeend",cards.join(""));
   else if(!shown)host.textContent="No actions found.";
   shown+=snap.size;if(snap.size)cursor=snap.docs.at(-1);button.hidden=snap.size<n;
   button.textContent="Load "+djAuditPageSize(shown)+" more";$("djAuditCount").textContent="Showing "+shown+" actions"+(button.hidden?" · End of history":"")+(saved?.auditStale&&!force?" · Saved data; refresh for recent changes":"");
  }catch(e){if(host.isConnected)toast(e.message,"err");}finally{button.disabled=false;refresh.disabled=false;}
 };button.onclick=()=>load();refresh.onclick=()=>{if(!button.disabled&&djConfirmDetailRefresh())return load(true);};await load(false,true);
}
async function djStudentDetail(uid){
 if(!state.isAdmin)return;const actor=requireSession();modal("Student details",'<button class="btn btn-ghost btn-sm" id="djRefreshDetail">Refresh Data</button><div id="djStudentDetail">Loading profile…</div>');const host=$("djStudentDetail"),refresh=$("djRefreshDetail");
 const load=async(force=false)=>{
 if(refresh.disabled||!state.isAdmin||state.user?.uid!==actor)return;refresh.disabled=true;
 try{const key="student-detail:"+uid,known=(state._allStudents||[]).find(row=>row.uid===uid),cached=fastReads.get(readScope(key));const u=(!force&&(!cached||!cached.pending&&Date.now()-cached.time>=djCacheMs("detailMinutes"))&&known)||await djAdminDetailRead(key,key,async()=>{const snap=await getDocFromServer(doc(db,"users",uid));if(!snap.exists())throw Error("Student missing");return snap.data();},djCacheMs("detailMinutes"),force);if(!host.isConnected||!state.isAdmin||state.user?.uid!==actor)return;host.innerHTML='<div class="dj-detail-identity"><h3>'+esc(u.name||"Student")+'</h3><p>'+esc(u.email||"")+'</p><small>Joined '+esc(fmtDate(u.createdAt))+' · Last login '+esc(fmtDate(u.lastLogin))+'</small><p>Status: '+esc(u.status||"")+' · Premium expiry: '+esc(fmtDate(u.premium?.expiry))+'</p><small>Student ID: '+esc(uid)+'</small></div><div class="dj-detail-options"><button id="djStudentSecurity" class="btn btn-ghost">Security Profile</button><button id="djStudentAudit" class="btn btn-ghost">Profile History</button><button id="djStudentResults" class="btn btn-ghost">Result History</button><button id="djLoadMaterial" class="btn btn-ghost">Study History</button></div>'+djFullStudentNotes(u);
 $("djLoadMaterial").onclick=()=>djOpenStudentHistory(uid,"material",u);
 $("djStudentAudit").onclick=()=>djOpenAudit(uid,u);
 $("djStudentSecurity").onclick=async()=>{await securityOpenStudent(uid);const root=$("securityStudent");if(root?._djSecuritySnapshot?.uid===uid){const back=document.createElement("button");back.className="btn btn-ghost btn-sm";back.textContent="← View Details";back.onclick=()=>djStudentDetail(uid);root.prepend(back);}};
 $("djStudentResults").onclick=()=>djOpenStudentHistory(uid,"result",u);
 }catch(e){if(host.isConnected){if(force)toast(e.message,"err");else host.textContent=e.message;}}finally{refresh.disabled=false;}
 };refresh.onclick=()=>{if(!refresh.disabled&&djConfirmDetailRefresh())return load(true);};await load();
}
function djOpenStudentHistory(uid,kind,profile){
 if(!state.isAdmin)return;const actor=requireSession(),isMaterial=kind==="material";
 modal(isMaterial?"Study History":"Result History",'<p class="muted small">'+esc(profile.name||profile.email||"Student")+'</p><button class="btn btn-ghost btn-sm" id="djBackDetail">← View Details</button><button class="btn btn-ghost btn-sm" id="djRefreshHistory">Refresh Data</button><div id="djSelectedHistoryList" class="dj-selected-history"></div><button class="btn btn-primary btn-sm" id="djSelectedHistoryMore">Load latest 3</button>');
 const list=$("djSelectedHistoryList"),button=$("djSelectedHistoryMore"),refresh=$("djRefreshHistory");
 $("djBackDetail").onclick=()=>djStudentDetail(uid);
 let shown=0,cursor;
 const load=async(force=false)=>{
  if(button.disabled||!state.isAdmin||state.user?.uid!==actor)return;button.disabled=true;refresh.disabled=true;
  try{
   const nextShown=force?0:shown,nextCursor=force?null:cursor,n=djAuditPageSize(nextShown),path=isMaterial?"materialHistory":"latestResults",sort=isMaterial?"openedAt":"submittedAt",base="selected-history:"+uid+":"+path+":",key=base+(nextCursor?.id||"first")+":"+n;
   const snap=await djAdminDetailRead(key,base,()=>getDocsFromServer(query(collection(db,"users",uid,path),orderBy(sort,"desc"),...(nextCursor?[startAfter(nextCursor)]:[]),limit(n))),djCacheMs("detailMinutes"),force);
   if(!list.isConnected||!state.isAdmin||state.user?.uid!==actor)return;
   const cards=snap.docs.map(d=>{const a=d.data();return isMaterial?'<article class="dj-audit-card"><strong>'+esc(String(a.kind||"Study").replaceAll("-"," "))+'</strong><p>'+esc(a.material||"")+'</p><small>'+esc(securityWhen(a.openedAt))+'</small></article>':'<article class="dj-audit-card"><div><strong>'+esc(a.setName||d.id)+'</strong><time>'+esc(fmtDate(a.submittedAt))+'</time></div><p>'+esc(a.score)+' / '+esc(a.maxScore)+'</p></article>';});
   if(force){list.innerHTML="";shown=0;cursor=null;}
   if(cards.length)list.insertAdjacentHTML("beforeend",cards.join(""));else if(!shown)list.textContent="No history found.";
   shown+=snap.size;if(snap.size)cursor=snap.docs.at(-1);button.hidden=snap.size<n;button.textContent="Load "+djAuditPageSize(shown)+" more";
  }catch(e){if(list.isConnected)toast(e.message,"err");}finally{button.disabled=false;refresh.disabled=false;}
 };button.onclick=()=>load();refresh.onclick=()=>{if(!button.disabled&&djConfirmDetailRefresh())return load(true);};void load();
}

/* Best-effort study open analytics. No read and no blocking student flow. */
const djMaterialLogMemory=new Map();
async function djLogMaterial(kind,material){
 const uid=state.user?.uid;if(!djOptimization().materialLogging||!uid||state.isAdmin||!state.profile||!["mock-test","section-practice","guidebook","extra-test"].includes(kind))return;
 const id=String(material||"").slice(0,80);if(!id)return;
 const key="dj_material_"+uid+"_"+kind+"_"+id,now=Date.now();
 const work=async()=>{
  if(state.user?.uid!==uid||state.isAdmin)return;
  let last=djMaterialLogMemory.get(key)||0;try{last=Math.max(last,Number(djLocalStorage.getItem(key))||0);}catch{}
  const at=Date.now();if(last&&at-last<djCacheMs("materialMinutes"))return;
  djMaterialLogMemory.set(key,at);if(djMaterialLogMemory.size>500)djMaterialLogMemory.delete(djMaterialLogMemory.keys().next().value);
  try{djLocalStorage.setItem(key,String(at));}catch{}
  try{await setDoc(doc(collection(db,"users",uid,"materialHistory")),{kind,material:id,openedAt:serverTimestamp()});}
  catch{ /* Optional analytics: a failed attempt does not cause a write-retry storm. */ }
 };
 try{if(navigator.locks?.request)await navigator.locks.request(DJ_STORAGE_SCOPE+key,{ifAvailable:true},lock=>lock?work():undefined);else await work();}catch{ /* Optional study telemetry may never interrupt a test. */ }
}
async function djMaterialHistory(uid,cursor){
 if(!state.isAdmin)return;const root=$("djMaterialList"),button=$("djLoadMaterial");if(!root||!button)return;
 button.disabled=true;
 try{const snap=await getDocsFromServer(query(collection(db,"users",uid,"materialHistory"),orderBy("openedAt","desc"),...(cursor?[startAfter(cursor)]:[]),limit(20)));if(!root.isConnected)return;if(!cursor)root.textContent="";root.insertAdjacentHTML("beforeend",snap.docs.map(d=>{const a=d.data();return '<p>'+esc(a.kind)+' · '+esc(a.material)+' · '+esc(securityWhen(a.openedAt))+'</p>';}).join("")||"<p>No events on this page.</p>");button.hidden=snap.size<20;button.onclick=()=>djMaterialHistory(uid,snap.docs.at(-1));}
 catch(e){if(root.isConnected)root.textContent=e.message;}finally{button.disabled=false;}
}

function djConfirmBulkPreview(rows){
 return new Promise(resolve=>{
  let observer,done=false;
  const finish=value=>{if(done)return;done=true;observer?.disconnect();resolve(value);};
  const details=rows.slice(0,100).map(u=>'<li>'+esc(u.name||"Student")+' · '+esc(u.email||"")+' · '+esc(fmtDate(u.premium.start))+' → '+esc(fmtDate(u.premium.expiry))+'</li>').join("");
  modal("Review premium removal",'<p>Remove current Premium access for '+rows.length+' matched active students? Existing student records and payments remain. Changed memberships will be skipped.</p><ul style="max-height:45vh;overflow:auto">'+details+'</ul>'+(rows.length>100?'<p>'+ (rows.length-100)+' more matching students not shown. Export the matching list to review them before proceeding.</p>':""),[{label:"Cancel",cls:"btn-ghost",onClick:()=>finish(false)},{label:"Remove "+rows.length+" Premium memberships",cls:"btn-danger",onClick:()=>finish(true)}]);
  observer=new MutationObserver(()=>{if(!$("modal").classList.contains("show"))finish(false);});observer.observe($("modal"),{attributes:true,attributeFilter:["class"]});
 });
}

/* v6.7: versioned, bounded read-only materialized views. Source documents remain canonical. */
function djContentPackId(group,access){return group+"_"+access;}

async function djReadQuestionPack(group,access){
 if(state.isAdmin||!state.user)return null;
 if(access==="premium"&&!hasPremium())return null;
 const version=djContentVersion("questions"),packId=djContentPackId(group,access);if(!version||appConfig.packStatus?.version!==version||appConfig.packStatus?.oversized?.includes(packId))return null;
 const uid=requireSession(),key=uid+":"+group+":"+access;
 const packed=await djPersistedRead("questions",key,async()=>{
  const snap=await getDocFromServer(doc(db,"questionPacks",packId)),d=snap.data();
  // A confirmed absent pack can use the old canonical bank. Quota, permission or
  // network failures must propagate: never cascade into every legacy document.
  if(!d)return {unavailable:true};
  if(d.version!==version||d.access!==access||state.user?.uid!==uid)throw Error('Question bank changed. Reopen the tests.');
  if(d.available!==true)return {unavailable:true};
  const obj=JSON.parse(d.payload);if(!obj||typeof obj!=="object"||!obj.original||!obj.additional)throw Error('Question bank is invalid. Ask admin to Update All Sets.');
  return obj;
 });
 return packed?.unavailable?null:packed;
}

async function djReadSmallSummary(domain,id){
 const version=djContentVersion(domain),entry=appConfig.publicContent?.[domain];
 if(entry?.version===version&&entry.unavailable===true)return null;
 if(entry?.version===version&&typeof entry.payload==="string"&&entry.payload){
  try{return JSON.parse(entry.payload);}catch{ /* Canonical fallback remains available. */ }
 }
 // Older live documents from v6.7.0 remain readable until an admin builds main.publicContent.
 if(!["plans","notices","reviews"].includes(domain)||appConfig.summaryStatus?.[domain]!==version)return null;
 try{const d=(await getDocFromServer(doc(db,"contentSummaries",id))).data();return d?.version===version?JSON.parse(d.payload):null;}catch(e){
  if(["resource-exhausted","permission-denied","unavailable","deadline-exceeded"].includes(e.code))throw e;return null;
 }
}
function djPackPayload(object){
 const payload=JSON.stringify(object);
 return new TextEncoder().encode(payload).length<=700000?payload:null;
}
async function djUpdateAllSets(){
 if(!state.isAdmin)throw Error("Admin access required.");requireWritableDeployment();
 if(!await confirmAction("Build compact question banks from all published official tests? Only the question-bank and official test metadata category is updated; original sets and results stay unchanged."))return {status:"cancelled"};
 const actor=state.user?.uid;
 const [mainSnap,catSnap,extraSnap]=await Promise.all([getDocFromServer(doc(db,"appConfig","main")),getDocFromServer(catalogRef()),getDocFromServer(doc(db,"appConfig","officialExtras"))]);
 const current=mainSnap.data()||{},cat=catSnap.data()||{legacySplit:false,sets:{}},extra=extraSnap.data()||{};
 const version=djContentVersion("questions",current);
 const packs=new Map();
 for(const group of [...GROUP_IDS,"allQuestions"])for(const access of ["free","premium"])packs.set(djContentPackId(group,access),{original:{},additional:{}});
 const include=(group,access,kind,id,entry)=>{for(const g of [group,"allQuestions"]){if(!GROUPS[group])continue;packs.get(djContentPackId(g,"premium"))[kind][id]=entry;if(access==="free")packs.get(djContentPackId(g,"free"))[kind][id]=entry;}};
 let legacy=null,sourceCount=0;
 for(const idx of ALL_SET_IDS){
 const meta={...defaultSets[idx],...cat.sets?.[setKey(idx)]};if(!meta.isPublished||meta.deleted)continue;
 let rows;
 if(groupFor(idx)===OCT&&!cat.legacySplit){legacy ||=rowList((await getDocFromServer(doc(db,QUESTIONS_DOC))).data());rows=legacy.filter(r=>r.set===idx);}
 else {const data=(await getDocFromServer(bankRef(idx))).data();if(!data||data.version!==meta.version)throw Error("Set "+idx+" changed or has no matching bank; retry.");rows=rowList(data);}
 include(groupFor(idx),groupFor(idx)===OCT&&!cat.legacySplit?"premium":meta.access,"original",idx,{version:Number(meta.version)||0,rows});sourceCount++;
 }
 for(const m of Object.values(extra.byId||{})){
 if(!m.isPublished||!GROUPS[m.group]||!m.id)continue;
 const data=(await getDocFromServer(doc(db,"officialExtraBanks",m.id))).data();
 if(!data||data.version!==m.version)throw Error("Additional set changed: "+m.id);
 const rows=validateImportRows(data.rows).map(r=>({...r,set:1})),sections=buildSets(rows)[0].sections;
 for(const sec of sections)for(const q of sec.questions)Object.assign(q,{extraBankId:m.id,extraBankIdx:m.idx,extraBankName:m.name,extraAccess:m.access||"premium",extraGroup:m.group,extraVersion:m.version});
 include(m.group,m.access,"additional",m.id,{version:m.version,questions:sections.flatMap(sec=>sec.questions)});sourceCount++;
 }
 const oversized=[];
 const sourceCatalog=cat.sets||{},sourceExtras=extra.byId||{};
 const metadataSize=new TextEncoder().encode(JSON.stringify({sourceCatalog,sourceExtras})).length;
 const prepared=[...packs].map(([id,obj])=>{const candidate=djPackPayload(obj),payload=candidate&&new TextEncoder().encode(candidate).length+metadataSize*2<850000?candidate:null;if(!payload)oversized.push(id);return {id,payload};});
 // An explicit rebuild detects even source changes made outside the normal editor.
 // Equal source content plus a current signature needs no pack/version write.
 const signature=await djPackFingerprint({sourceCatalog,sourceExtras,legacySplit:Boolean(cat.legacySplit),packs:[...packs]});
 const metadataPayload=JSON.stringify({catalog:djPublicOriginalCatalog(cat),officialExtras:djPublicExtraCatalog(extra)});
 requireWritableDeployment();
 const result=await firebase_runTransaction(db,async tx=>{
  if(!state.isAdmin||state.user?.uid!==actor||deploymentReadOnly())throw Error("Admin access required.");
  const ref=doc(db,"appConfig","main"),[mainNow,catalogNow,extrasNow]=await Promise.all([tx.get(ref),tx.get(catalogRef()),tx.get(doc(db,"appConfig","officialExtras"))]),live=mainNow.data()||{};
  if(JSON.stringify(catalogNow.data()?.sets||{})!==JSON.stringify(sourceCatalog)||Boolean(catalogNow.data()?.legacySplit)!==Boolean(cat.legacySplit)||JSON.stringify(extrasNow.data()?.byId||{})!==JSON.stringify(sourceExtras))throw Error("Set metadata changed during generation. Retry.");
  if(djContentVersion("questions",live)!==version)throw Error("Questions changed during generation. Run Update All Sets again.");
  const rebuild=live.packStatus?.version!==version||live.packStatus?.signature!==signature;
  const next=rebuild?version+1:version,patch={};
  if(rebuild){
   for(const {id,payload} of prepared)tx.set(doc(db,"questionPacks",id),{version:next,access:id.endsWith("_premium")?"premium":"free",available:payload!==null,payload:payload??"",sourceCatalog:payload?sourceCatalog:{},sourceExtras:payload?sourceExtras:{},legacySplit:Boolean(cat.legacySplit),updatedAt:serverTimestamp()});
   patch.contentVersions={questions:next};patch.packStatus={version:next,signature,updatedAt:serverTimestamp(),oversized,sourceCount};
  }
  // Reuse the catalog snapshots already fetched for authorization/packing. Do
  // not run a second metadata query, or read notifications/feedback/plans here.
  let entry={version:next,payload:metadataPayload},metadata="updated";
  if(new TextEncoder().encode(metadataPayload).length>250000||!djFitsMainPublicContent(live,{questions:entry},patch)){
   entry={version:next,payload:"",unavailable:true};metadata="oversized";
  }
  const old=live.publicContent?.questions;
  if(JSON.stringify(old)===JSON.stringify(entry)){if(metadata!=="oversized")metadata="unchanged";}
  else if(djFitsMainPublicContent(live,{questions:entry},patch))patch.publicContent={questions:entry};
  else metadata="oversized";
  if(Object.keys(patch).length)tx.set(ref,patch,{merge:true});
  const latest={...live,...patch,contentVersions:{...live.contentVersions,...patch.contentVersions},publicContent:{...live.publicContent,...patch.publicContent}};
  if(patch.packStatus)latest.packStatus={...patch.packStatus,updatedAt:Date.now()};
  return {status:Object.keys(patch).length?"updated":"unchanged",sourceCount,oversized,metadata,latest};
 });
 const {latest,...out}=result;if(state.isAdmin&&state.user?.uid===actor){const accepted=djAcceptMainConfig(latest)||latest;void publicCache("main",accepted);}
 return out;
}
async function djPackFingerprint(value){
 const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(value)));
 return [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,"0")).join("");
}
function djFitsMainPublicContent(current,entries,extra={}){
 return new TextEncoder().encode(JSON.stringify({...current,...extra,publicContent:{...(current.publicContent||{}),...entries}})).length<=650000;
}
function djPublicMergeActions(){
 return [
  ["packs","Update All Sets · Question Banks","Only official question banks and their matching official set metadata."],
  ["reviews","Update Public Feedback","Only moderator-approved public experiences."],
  ["notices","Update Notifications","Only active, all-audience public notifications."],
  ["plans","Update Premium Plans","Only active public plans."],
  ["questions","Update Official Test Metadata","Published official set details; no question bodies."],
  ["ai","Update AI Test Metadata","Published AI set details; no question bodies."],
  ["past","Update Past Test Metadata","Published imported past set details; no question bodies."]
 ];
}
function djPublicMergePanelHTML(){
 return '<details id="djPublicMergePanel" class="admin-feature-panel mb-2"><summary>Merge / Update Public Data</summary><div class="card"><p class="muted small">Update only the category you choose. Original data stays unchanged. Free and Premium question banks remain separate.</p>'+djPublicMergeActions().map(([domain,label,help])=>'<div class="plan-row"><div><b>'+esc(label)+'</b><p class="muted small">'+esc(help)+'</p></div><button type="button" class="btn btn-primary btn-sm" '+(domain==="packs"?'id="djUpdateAllSets" ':'')+'data-dj-merge="'+domain+'">Update</button></div>').join("")+'<p id="djPublicMergeStatus" class="muted small" role="status" aria-live="polite"></p></div></details>';
}
function djPublicMergeMessage(domain,result){
 if(domain==="packs"){
  if(result.status==="cancelled")return "Update cancelled.";
  return (result.status==="unchanged"?"Question banks already current; no write.":"Checked "+result.sourceCount+" official sets; compact banks updated.")+(result.oversized?.length?" "+result.oversized.length+" oversized banks use original documents.":"")+(result.metadata==="oversized"?" Official metadata exceeds the shared cache budget; original catalogue remains available.":"");
 }
 if(result.status==="updated")return "Updated selected public data."+(result.packNeedsUpdate?" Official metadata changed; Update All Sets rebuilds the affected compact banks.":"");
 if(result.status==="unchanged")return "Selected data already current; no write.";
 if(result.status==="oversized")return "Too large for the shared cache. Original documents remain available.";
 if(result.status==="conflict")return "Data changed during update. Try again.";
 return "Update failed: "+(result.message||"Unknown error");
}
async function djManualPublicMerge(domain){
 if(!state.isAdmin||deploymentReadOnly())throw Error("Admin access required.");
 if(domain==="packs")return djUpdateAllSets();
 if(!djPublicMergeActions().some(([key])=>key===domain))throw Error("Invalid merge category.");
 const result=(await djRefreshSmallSummaries(new Set([domain]),{manual:true}))[domain];
 return result||{status:"failed",message:"No result returned"};
}
function djMountPackUpdate(){
 const panel=document.getElementById("djPublicMergePanel");if(!panel||panel.dataset.bound)return;
 panel.dataset.bound="true";
 const buttons=[...panel.querySelectorAll("[data-dj-merge]")],status=document.getElementById("djPublicMergeStatus"),open=document.getElementById("djOpenMergePanel");let busy=false;
 if(open)open.onclick=()=>{panel.open=true;panel.scrollIntoView({block:"start"});};
 for(const button of buttons)button.onclick=async()=>{
  if(busy)return;busy=true;buttons.forEach(b=>b.disabled=true);if(status)status.textContent="Updating selected category…";
  try{const domain=button.dataset.djMerge,result=await djManualPublicMerge(domain),message=djPublicMergeMessage(domain,result);if(status)status.textContent=message;toast(message,["failed","conflict"].includes(result.status)?"err":result.status==="oversized"||result.oversized?.length||result.metadata==="oversized"?"warn":"ok");}
  catch(e){if(status)status.textContent="Update failed: "+e.message;toast(e.message,"err");}
  finally{busy=false;buttons.forEach(b=>b.disabled=false);}
 };
 bindFastButtons(panel);
}

function djNoticeCacheRow(d){const n=d.data();return {...n,id:d.id,startsAt:securityMs(n.startsAt)||null,expiresAt:securityMs(n.expiresAt)||null,createdAt:securityMs(n.createdAt)||null,updatedAt:securityMs(n.updatedAt)||null};}

// Only public presentation fields are copied. Private identities, drafts, user notes,
// targeted notices, admin audit data and question/answer bodies remain canonical.
function djPublicText(value,max){
 return typeof value==="string"?value.slice(0,max):"";
}
function djPublicReview(row){
 const name=djPublicText(row.name,80).replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi,"[email hidden]");
 const text=djPublicText(row.text,2000).replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi,"[email hidden]");
 const rating=Number(row.rating);
 return name&&text&&Number.isInteger(rating)&&rating>=1&&rating<=5?{name,text,rating}:null;
}
function djPublicPlan(id,row){
 if(row.active===false||typeof row.name!=="string"||!Number.isFinite(Number(row.price))||Number(row.price)<0||!Number.isInteger(Number(row.days))||Number(row.days)<1)return null;
 return {id:String(id),name:djPublicText(row.name,200),price:Number(row.price),days:Number(row.days),active:true,benefits:Array.isArray(row.benefits)?row.benefits.filter(v=>typeof v==="string").map(v=>v.slice(0,4000)):[]};
}
function djPublicNotice(d){
 const n=djNoticeCacheRow(d);
 if(n.targetUid!=="all"||n.active!==true||(n.audience&&n.audience!=="all"))return null;
 return {id:String(n.id),targetUid:"all",active:true,audience:"all",title:djPublicText(n.title,120),message:djPublicText(n.message,4000),
  type:djPublicText(n.type,32)||"announcement",screen:djPublicText(n.screen,32)||"all",placement:djPublicText(n.placement,32)||"center",trigger:djPublicText(n.trigger,32)||"manual",
  displaySeconds:Number(n.displaySeconds)||0,repeatHours:Number(n.repeatHours)||0,startsAt:n.startsAt,expiresAt:n.expiresAt,createdAt:n.createdAt,updatedAt:n.updatedAt,revision:djPublicText(n.revision,128),closeable:n.closeable!==false};
}
function djPublicSetMeta(id,m){
 if(!m||m.isPublished!==true||m.deleted===true||typeof m.name!=="string"||!Number.isSafeInteger(Number(m.idx))||m.access!=null&&!["free","premium"].includes(m.access))return null;
 const out={id:String(id),idx:Number(m.idx),name:djPublicText(m.name,100),isPublished:true,access:m.access||"premium",version:Number(m.version)||0,duration:Number(m.duration)||60,
  totalMarks:Number(m.totalMarks)||250,passMarks:Number(m.passMarks)||0,questionCount:m.questionCount!=null&&Number.isFinite(Number(m.questionCount))?Number(m.questionCount):null};
 if(GROUPS[m.group])out.group=m.group;
 return out;
}
function djPublicExtraCatalog(data){
 const byId={};
 for(const [id,m] of Object.entries(data?.byId||{})){const row=djPublicSetMeta(id,m);if(row)byId[id]=row;}
 return {sets:Object.values(byId),byId};
}
function djPublicOriginalCatalog(data){
 const sets={};
 for(const idx of ALL_SET_IDS){
  const m={...defaultSets[idx],...data?.sets?.[setKey(idx)]};
  if(idx===7&&String(m.name||"").trim().toUpperCase()==="SIFU")m.name="SAIFU";
  const row=djPublicSetMeta(setKey(idx),m);
  sets[setKey(idx)]=row?{...row,group:groupFor(idx),number:Number(m.number)||setNumber(idx),order:Number(m.order)||setNumber(idx),kana:djPublicText(m.kana,30),deleted:false}:
   {idx,group:groupFor(idx),isPublished:false,access:"premium",version:Number(m.version)||0,deleted:!!m.deleted};
 }
 return {legacySplit:!!data?.legacySplit,sets};
}
async function djBuildMainPublicContent(domain){
 if(domain==="plans"){
  const snap=await getDocsFromServer(collection(db,"plans"));
  return snap.docs.map(d=>djPublicPlan(d.id,d.data())).filter(Boolean).sort((a,b)=>a.price-b.price);
 }
 if(domain==="notices"){
  const snap=await getDocsFromServer(query(collection(db,"appNotifications"),where("targetUid","==","all"),where("active","==",true),limit(100)));
  const rows=snap.docs.map(djPublicNotice).filter(Boolean);
  return {rows,hasScopedNotices:rows.length!==snap.docs.length};
 }
 if(domain==="reviews"){
  const snap=await getDocsFromServer(query(collection(db,"publicReviews"),orderBy("publishedAt","desc"),limit(12)));
  return snap.docs.map(d=>djPublicReview(d.data())).filter(Boolean);
 }
 if(domain==="ai"||domain==="past")return djPublicExtraCatalog((await getDocFromServer(doc(db,"appConfig",domain==="ai"?"aiTests":"pastTests"))).data()||{});
 if(domain==="questions"){
  const [c,e]=await Promise.all([getDocFromServer(catalogRef()),getDocFromServer(doc(db,"appConfig","officialExtras"))]);
  return {catalog:djPublicOriginalCatalog(c.data()||{}),officialExtras:djPublicExtraCatalog(e.data()||{})};
 }
 return null;
}
async function djRefreshSmallSummaries(domains,{manual=false}={}){
 const requested=["plans","notices","reviews","questions","ai","past"].filter(d=>domains.has?.(d)||domains.includes?.(d)),results={};
 if(!requested.length)return results;
 if(!state.isAdmin||deploymentReadOnly()){if(manual)throw Error("Admin access required.");return results;}
 const actor=state.user?.uid,ref=doc(db,"appConfig","main");
 try{
  const main=(await getDocFromServer(ref)).data()||{},prepared={};
  // Only selected categories are queried. Automatic updates retain their
  // already-co-committed versions; manual changed content gets a new version.
  await Promise.all(requested.map(async domain=>{
   try{
    const value=await djBuildMainPublicContent(domain),payload=JSON.stringify(value);
    if(typeof payload!=="string")throw Error("No public summary generated");
    prepared[domain]={version:djContentVersion(domain,main),payload,oversized:new TextEncoder().encode(payload).length>250000};
   }catch(e){results[domain]={status:"failed",message:e.code||e.message};if(!manual)console.warn("Public summary refresh deferred",domain,e.code||e.message);}
  }));
  if(!Object.keys(prepared).length)return results;
  const committed=await firebase_runTransaction(db,async tx=>{
   if(!state.isAdmin||state.user?.uid!==actor||deploymentReadOnly())throw Error("Admin access required.");
   const current=(await tx.get(ref)).data()||{},entries={},versions={},out={};
   for(const [domain,row] of Object.entries(prepared)){
    if(djContentVersion(domain,current)!==row.version){out[domain]={status:"conflict"};continue;}
    const old=current.publicContent?.[domain];
    if(!row.oversized&&old?.payload===row.payload&&old.version===row.version&&old.unavailable!==true){out[domain]={status:"unchanged"};continue;}
    // The initial official catalogue materialization shares the existing
    // questions version; do not invalidate valid compact banks simply by
    // adding this read model. A change to current metadata must invalidate it.
    let next=manual&&(!old&&domain!=="questions"||old?.version===row.version)?row.version+1:row.version;
    let entry={version:next,payload:row.payload},tooLarge=row.oversized||!djFitsMainPublicContent(current,{...entries,[domain]:entry},{contentVersions:{...(current.contentVersions||{}),...versions,...(next!==row.version?{[domain]:next}:{})}});
    if(tooLarge){
     out[domain]={status:"oversized"};
     if(!manual)continue;
     // The explicit fallback marker stops a stale legacy public summary from
     // being reused at the same version. Repeating the same fallback is a no-op.
     if(old?.version===row.version&&old.unavailable===true)continue;
     entry={version:next,payload:"",unavailable:true};
     if(!djFitsMainPublicContent(current,{...entries,[domain]:entry})){
      if(old?.version===row.version&&old.unavailable!==true||current.summaryStatus?.[domain]===row.version)versions[domain]=row.version+1;
      continue;
     }
    }else out[domain]={status:"updated",...(domain==="questions"&&next!==row.version?{packNeedsUpdate:true}:{})};
    entries[domain]=entry;if(next!==row.version)versions[domain]=next;
   }
   const patch={};if(Object.keys(entries).length)patch.publicContent=entries;if(Object.keys(versions).length)patch.contentVersions=versions;
   if(Object.keys(patch).length)tx.set(ref,patch,{merge:true});
   return {out,latest:{...current,contentVersions:{...current.contentVersions,...versions},publicContent:{...current.publicContent,...entries}}};
  });
  Object.assign(results,committed.out);
  if(manual&&state.isAdmin&&state.user?.uid===actor){const accepted=djAcceptMainConfig(committed.latest)||committed.latest;void publicCache("main",accepted);}
 }catch(e){for(const domain of requested)if(!results[domain])results[domain]={status:"failed",message:e.code||e.message};if(!manual)console.warn("Public summary refresh deferred; original data remains usable",e.code||e.message);}
 return results;
}
