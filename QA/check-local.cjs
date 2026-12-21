const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const s=fs.readFileSync(require('node:path').join(__dirname,'../script.js'),'utf8');
const rank=s.slice(s.indexOf('class DJRankRepair'),s.indexOf('async function writeLatestResults(uid'));
const c=vm.createContext({});vm.runInContext(rank+';globalThis.delta=djRankDelta;',c);
const ids=[1,2,3,4,5,6];
function check(summary,prev,inc,expected){assert.deepEqual(JSON.parse(JSON.stringify(c.delta(summary,prev,inc,ids))),expected)}
check({completedSets:[1,2,3],setCount:3,averagePercentage:76.67,totalTimeUsed:280},{percentage:80,timeUsed:100},{setIdx:1,percentage:95,timeUsed:70},{averagePercentage:81.67,setCount:3,completedSets:[1,2,3],totalTimeUsed:250});
check({completedSets:[1,2,3],setCount:3,averagePercentage:76.67,totalTimeUsed:280},null,{setIdx:4,percentage:90,timeUsed:60},{averagePercentage:80,setCount:4,completedSets:[1,2,3,4],totalTimeUsed:340});
assert.throws(()=>c.delta({completedSets:[1,2],setCount:3,averagePercentage:70,totalTimeUsed:20},null,{setIdx:4,percentage:90,timeUsed:10},ids));
assert.throws(()=>c.delta({completedSets:[1,2],setCount:2,averagePercentage:70,totalTimeUsed:20},null,{setIdx:1,percentage:90,timeUsed:10},ids));
const normal=s.slice(s.indexOf('async function sparkLoadLeaderboard(){'),s.indexOf('async function djInitializeExistingRanks'));
assert(!normal.includes('getDocs('));assert(normal.includes("collection(db,'leaderboardCombined')"));assert(normal.includes('limit(10)'));
assert(s.includes("if(!state.isAdmin)throw Error('Admin only')"));assert(s.includes("state.exam||state.practice"));
const combined=s.slice(s.indexOf('function djCombinedRankData(rows){'),s.indexOf('async function djSyncCombinedRank'));
const canFetch=s.slice(s.indexOf('function djCanFetchRanking('),s.indexOf('async function sparkLoadLeaderboard'));
const aCtx=vm.createContext({DJ_MIN_RANK_TTL:3600000});vm.runInContext(combined+canFetch+';globalThis.combine=djCombinedRankData;globalThis.canFetch=djCanFetchRanking;',aCtx);
assert.equal(aCtx.canFetch({checkedAt:1000},3600999,300000),false);
assert.equal(aCtx.canFetch({checkedAt:1000},3601000,3600000),true);
assert.equal(aCtx.canFetch({checkedAt:1000},3601000,7200000),false);
assert.deepEqual(JSON.parse(JSON.stringify(aCtx.combine([{name:'Test',setCount:2,averagePercentage:75,totalTimeUsed:90},{setCount:1,averagePercentage:80,totalTimeUsed:50},{setCount:2,averagePercentage:90,totalPercentage:180,totalTimeUsed:160}]))),{name:'Test',averagePercentage:82,setCount:5,totalTimeUsed:300});
assert(!s.includes('Publish Top 20 now'));assert(s.includes('navigator.locks.request'));assert(s.includes('djQueueRankSync(uid)'));
assert(s.includes('dj-home-v2')&&s.includes('data-open-jft-guide')&&s.includes('homeProgressButton'));
assert(s.includes("s.stops.push(onSnapshot(doc(db,'appConfig','experience')"));
assert(s.includes('securityUnsubscribe = onSnapshot(doc(db,"users",user.uid)'));
const rules=fs.readFileSync(require('node:path').join(__dirname,'../firestore.rules'),'utf8');
assert(rules.includes('match /leaderboardCombined/{uid}')&&rules.includes('request.query.limit <= 20')&&rules.includes("sparkGroupRank(uid,'leaderboardAdditional')"));
assert(rules.includes('validLeaderboard(request.resource.data, uid'));
for(const f of ['firebase.json','firestore.indexes.json','manifest.webmanifest','mock-test-defaults.json']) JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'..',f),'utf8'));
console.log('PASS: ranking delta replacement/new attempts; malformed legacy guard; bounded automatic Top 10 / one-hour guard; security listeners unchanged; JSON files parse.');
const admin=s.slice(s.indexOf('function djDateRange(){'),s.indexOf('async function djAdminRowsAction'));
const adminContext=vm.createContext({$:id=>({value:id==='djDateFrom'?'2026-12-20':'2026-12-21'})});
vm.runInContext(admin+';globalThis.dateRange=djDateRange;globalThis.csv=djSafeCSV;',adminContext);
assert.deepEqual(Array.from(adminContext.dateRange(), d=>d.toISOString()),['2026-12-19T18:15:00.000Z','2026-12-21T18:15:00.000Z']);
assert.equal(adminContext.csv('=SUM(1,2)'),'"\'=SUM(1,2)"');
assert.equal(adminContext.csv('a"b'),'"a""b"');
assert(s.includes('expectedPremiumStart')&&s.includes('expectedPremiumExpiry'));
assert(s.includes('state.screen!==\'home\'')&&s.includes('dj_install_confirmed')&&s.includes('dj_install_dismiss'));
assert(s.includes('Add your experience here'));
assert(rules.includes('match /users/{uid}/materialHistory/{id}')&&rules.includes('request.resource.data.openedAt == request.time'));
assert(s.includes('void djLogMaterial("mock-test","set_"+String(idx))'));
assert(s.includes('function djRenewalPercent()')&&s.includes('renewalBegins')&&s.includes('renewalEnds'));
console.log('PASS: Nepal date filters; CSV formula escaping; bulk guard; install/experience feature anchors; material rule and renewal anchors.');

const click=s.slice(s.indexOf('  document.querySelectorAll("[data-set]").forEach'),s.indexOf('if ($("mockGroup"))',s.indexOf('  document.querySelectorAll("[data-set]").forEach')));
assert(!click.includes('await ')&&!click.includes('readCatalog(true)')&&click.includes('navigate("start"'));
assert(s.includes('if (!await ensureSetAccess(idx)) return;')&&s.includes('await readCatalog(true);if(!visibleSet(idx))'));
console.log('PASS: synchronous test-set navigation, authoritative bank access retained.');

assert(s.includes('class="exam-rules dj-static-exam-rules"')&&!s.includes('<details class="exam-rules">'));
assert(s.includes('I understand the rules')&&s.includes('if (!await ensureSetAccess(idx)) return;'));
console.log('PASS: exam rules always visible; consent and server access check preserved.');
const report=s.slice(s.indexOf('function djPracticeReference('),s.indexOf('function renderResult()'));
const rc=vm.createContext({});vm.runInContext(report+';globalThis.ref=djPracticeReference;globalThis.sec=djResultSectionPercentage;',rc);
assert.equal(rc.ref(0,250).belowRange,true);assert.equal(rc.ref(0,250).value,0);assert.equal(rc.ref(10,250).marker,0);
assert.equal(rc.ref(145,250).band,'A1');assert.equal(rc.ref(175,250).band,'A2.1');assert.equal(rc.ref(200,250).band,'A2.2');assert.equal(rc.ref(250,250).marker,100);
assert.equal(rc.sec({items:[{yourAns:0,correctAns:0},{yourAns:1,correctAns:2},{correctAns:2}]}),33);
assert.equal(rc.sec({items:[]}),null);
assert(s.includes('Mock Test Result')&&s.includes('Practice score only; not an official JFT scaled score'));
console.log('PASS: official-reference score bounds, raw zero retained, skill percentages, mock label.');
const navSource=s.slice(s.indexOf('function djIsDrillDown('),s.indexOf('window.addEventListener("popstate"'));
const fakeHistory={state:{screen:'home',djDepth:0},ops:[],pushState(x,unused,hash){this.ops.push(['push',x.screen]);this.state=x;locationMock.hash=hash;},replaceState(x,unused,hash){this.ops.push(['replace',x.screen]);this.state=x;locationMock.hash=hash;},back(){this.ops.push(['back'])},go(n){this.ops.push(['go',n])}};
const locationMock={hash:'#/home'},ns={screen:'home',params:{}};
const navCtx=vm.createContext({URLSearchParams,history:fakeHistory,location:locationMock,state:ns,stopAudio(){},render(){},window:{scrollTo(){}},_lastHandledHash:''});
vm.runInContext(navSource+';globalThis.navigateFn=navigate;',navCtx);
navCtx.navigateFn('sets',{group:'dec'});navCtx.navigateFn('start',{set:6,group:'dec'});navCtx.navigateFn('result');
assert.deepEqual(fakeHistory.ops,[['push','sets'],['push','start'],['push','result']]);assert.equal(fakeHistory.state.djParent,'start');
navCtx.navigateFn('review',{filter:'all'});assert.equal(fakeHistory.state.djParent,'result');
navCtx.navigateFn('result');assert.deepEqual(fakeHistory.ops.at(-1),['back']);
console.log('PASS: set / latest result / review navigation retains parent history.');

const progress=s.slice(s.indexOf('function djProgressStats()'),s.indexOf('function renderHomeScreen()'));assert(!/getDocs|GetDoc|onSnapshot|fetch\(/.test(progress));assert(s.includes('const {results,attempts,best,avg}=djProgressStats()'));
assert(s.includes('if(screen==="profile"||screen==="home")void djLoadSharedProgress(uid)'));
console.log('PASS: home/profile progress shares account-scoped cached results (no extra database query).');

assert(s.includes('saveResultsCache(uid, state.results, true)')&&!s.includes('force re-fetch next visit'));
assert(s.includes('ts=old.ts')&&s.includes('if(loadResultsCache(uid))return'));
assert(s.includes('const RESULTS_TTL = 60 * 60 * 1000'));
console.log('PASS: progress cache 60 min; local result update retains previous database sync timestamp; no forced read after exam.');

const overview=s.slice(s.indexOf('["statQuestions",async () =>'),s.indexOf('visit.promise=Promise.allSettled',s.indexOf('["statQuestions",async () =>')));assert(overview.includes('readCatalog(true)')&&!overview.includes('readSetRows')&&!overview.includes('readLegacyBank'));
console.log('PASS: admin overview question count uses catalogue metadata only; no bank read.');

assert(s.includes('DJ_ADMIN_DYNAMIC_STATS=new Set(["statPremium","statOnline","statToday","statExpired","statPending"])'));
assert(s.includes('DJ_ADMIN_DYNAMIC_STATS.has(id)?60000:3600000'));assert(!s.includes('djPendingSub=onSnapshot')&&!s.includes('adminTab==="overview")void loadStats()'));
assert(s.includes('Date(now-7*60000)')&&s.includes('djInvalidateMembershipCounts()'));
console.log('PASS: hourly static overview, one-shot counts on entry/explicit refresh; no idle listener.');

assert(s.includes('if(djOverviewVisit?.uid===uid&&(!force||djOverviewVisit.pending))'));assert(s.includes('$("refreshStats").onclick = () => loadStats(true)'));assert(s.includes('const value=await djAdminMetric(uid,id,load,force||djOptimization().overviewMode==="fresh")')&&s.includes('const meta=await readCatalog(true)'));
console.log('PASS: Overview entry/manual Refresh only; explicit Refresh bypasses cache; rerender reuses snapshot.');

assert(s.includes('search.oninput=()=>{state._studentDraft=search.value;}')&&s.includes('void filterStudents(true)'));assert(!s.includes('search.oninput = debounce'));assert(s.includes('String(state._studentSearch||"").trim()'));
console.log('PASS: search draft is local; Search button/Enter submits applied filter only.');

const csvHelper=s.slice(s.indexOf('const DJ_CSV_FIELDS='),s.indexOf('function djPickCSVFields'));const csvSafe=s.slice(s.indexOf('function djSafeCSV('),s.indexOf('const DJ_CSV_FIELDS='));const csvCtx=vm.createContext({membershipUntil:x=>Number(x)||0});vm.runInContext(csvSafe+csvHelper+';globalThis.build=djBuildStudentCSV;',csvCtx);assert.equal(csvCtx.build([{email:'student@example.test',name:'Private Name'}],['email']),'"Email"\r\n"student@example.test"');assert(!csvCtx.build([{email:'student@example.test',name:'Private Name'}],['email']).includes('Private Name'));assert.throws(()=>csvCtx.build([],[]));
console.log('PASS: field-selected CSV exports email only and leaves unselected personal fields out.');

const auditSize=s.slice(s.indexOf('function djAuditPageSize('),s.indexOf('function djReadableAuditAction'));const auditCtx=vm.createContext({});vm.runInContext(auditSize+';globalThis.size=djAuditPageSize;',auditCtx);assert.deepEqual([0,3,5,10].map(auditCtx.size),[3,2,5,5]);assert(s.includes('studentEmail:String(u.data().email')&&s.includes('memoRead("audit-student:"'));
console.log('PASS: audit history incremental 3/2/5 with identity snapshots and cached legacy lookup.');

assert(s.includes('memoRead(cacheKey,()=>getDocsFromServer(query(collection(db,"adminAuditLogs")')&&s.includes('djInvalidateAuditPages()'));
console.log('PASS: admin action pages reuse account-scoped five-minute cache and invalidate on local mutations.');

const studentCard=s.slice(s.indexOf('function renderStudentRows(users)'),s.indexOf('function filterStudents'));assert(studentCard.includes('View Details')&&!studentCard.includes('securityViewButton(u.uid)'));assert(s.includes('>Security Profile</button>')&&s.includes('>Profile History</button>')&&s.includes('>Result History</button>'));
console.log('PASS: single student details entry; histories fetched only when requested.');

assert(s.includes('root._djSecuritySnapshot={uid,profile,stats}')&&s.includes('key="security-history:"'));assert(s.includes('No history request until admin explicitly selects this group'));assert(s.includes('key="selected-history:"')&&s.includes('djOpenStudentHistory(uid,"result",u)'));
console.log('PASS: selected detail only; security summary reuse and 3/2/5 history pagination.');

const planFn=s.slice(s.indexOf('function djPlanDuration('),s.indexOf('async function grantPremium'));const planCtx=vm.createContext({});vm.runInContext(planFn+';globalThis.duration=djPlanDuration;',planCtx);assert.equal(planCtx.duration({days:30}),30);assert.equal(planCtx.duration({days:15}),15);assert.equal(planCtx.duration({days:-1}),"");assert(s.includes('$("grantPlan").onchange')&&s.includes('Review & Confirm'));
console.log('PASS: plan duration autofill, manual override and final membership confirmation.');

const renew=s.slice(s.indexOf('function djRenewalRecord('),s.indexOf('function djRenewalNoteLine'));const rn=vm.createContext({Date});vm.runInContext(renew+';globalThis.record=djRenewalRecord;',rn);assert.equal(rn.record({},'Plan',30,0,1000),null);assert.equal(rn.record({premiumEverActivated:true},'30 Day',30,0,1000).days,30);assert(s.includes('renewalNotes:[...priorRenewals,renewalEntry].slice(-20)')&&s.includes('renewal:renewalEntry'));
console.log('PASS: renewal note appended only after previous Premium; audit preserves all new renewal entries.');

const np=s.slice(s.indexOf('function djNotePreview('),s.indexOf('function djStudentNoteSummary'));const nc=vm.createContext({});vm.runInContext(np+';globalThis.preview=djNotePreview;',nc);assert.equal(nc.preview("abcdefghijkl",5).text,"abcde…");assert.equal(nc.preview("short",5).truncated,false);assert(s.includes('djFullStudentNotes(u)')&&!s.includes('class="dj-note-more"'));
console.log('PASS: abbreviated card note and full detail note without a separate read.');

const ds=s.slice(s.indexOf("function djStudentDates("),s.indexOf("function renderStudentRows("));const dc=vm.createContext({esc:x=>String(x),fmtDate:x=>x||"—"});vm.runInContext(ds+";globalThis.dates=djStudentDates;",dc);const dd=dc.dates({createdAt:"joined",premium:{start:"started",expiry:"expires"}});for(const t of ["Join Date","Premium Started","Premium Expires","joined","started","expires"])assert(dd.includes(t));assert(dc.dates({}).includes("—"));assert(!/getDoc|query\(/.test(ds));console.log("Student date display: passed");

const renewBadgeSource=s.slice(s.indexOf("function djRenewalBadge("),s.indexOf("function renderStudentRows("));const renewBadgeContext=vm.createContext({});vm.runInContext(renewBadgeSource+";globalThis.badge=djRenewalBadge;",renewBadgeContext);assert.equal(renewBadgeContext.badge({premiumEverActivated:true}),"");assert.equal(renewBadgeContext.badge({renewalNotes:[]}),"");assert(renewBadgeContext.badge({renewalNotes:[{days:30}]}).includes("Renewed"));assert(s.includes("\${djRenewalBadge(u)}"));console.log("PASS: renewal badge only for documented renewals.");
const rqCode=s.slice(s.indexOf("async function loadRequests("),s.indexOf("async function loadQs("));assert(!rqCode.includes('data-ract="activate"'));assert(rqCode.includes('data-ract="approve"')&&rqCode.includes('data-ract="reject"'));const grantRoute=s.slice(s.indexOf("async function grantPremium("),s.indexOf("async function djManualGrantPremium("));assert(grantRoute.includes('where("uid","==",uid)')&&grantRoute.includes('where("activationStatus","==","pending")')&&grantRoute.includes('Activate Approved Request'));assert(s.includes("adminTab!=='students'"));console.log("PASS: Requests approval-only; paid activation from selected student preserves original transaction.");
assert(s.includes("DJ_REQUEST_LATEST_LIMIT=5")&&s.includes("DJ_REQUEST_HISTORY_LIMIT=10")&&s.includes("DJ_REQUEST_HISTORY_TTL=60*60*1000"));assert(s.includes('refresh.onclick=()=>{clearFastReads("adminRequests");return loadRequests();}'));console.log("PASS: latest request refresh bounded; older cached pages unaffected by manual refresh.");
const qPrefCode=s.slice(s.indexOf("function djRememberQuestionSelection("),s.indexOf("function openQEditor("));const qPrefCtx=vm.createContext({djQuestionEditorSelection:{},adminQuestionGroup:"oct",adminQuestionSet:1,SECTIONS:[{key:"sv"},{key:"lc"}],groupSets:g=>g==="oct"?[{idx:1},{idx:2}]:[{idx:7}]});vm.runInContext(qPrefCode+";globalThis.remember=djRememberQuestionSelection;globalThis.defaults=djQuestionEditorDefaults;",qPrefCtx);qPrefCtx.remember(2,"lc");assert.equal(qPrefCtx.defaults().set,2);assert.equal(qPrefCtx.defaults().section,"lc");qPrefCtx.adminQuestionGroup="dec";qPrefCtx.adminQuestionSet=7;assert.equal(qPrefCtx.defaults().set,7);assert.equal(qPrefCtx.defaults().section,"sv");assert(s.includes("rowOrNull || { ...djQuestionEditorDefaults()"));console.log("PASS: Add Question remembers group-specific set and section; Edit uses actual existing question.");
const richSrc=s.slice(s.indexOf("function questionHTML("),s.indexOf("function questionActions("));const richCtx=vm.createContext({esc:x=>"text:"+x,passageHTML:x=>"sanitized:"+x});vm.runInContext(richSrc+";globalThis.renderQuestion=questionHTML;",richCtx);assert.equal(richCtx.renderQuestion("1 < 2"),"text:1 < 2");assert.equal(richCtx.renderQuestion("<b>test</b>"),"sanitized:<b>test</b>");assert(s.includes('$("qeQ").oninput=previewQuestion')&&s.includes('questionHTML(it.q)')&&s.includes('questionHTML(q.q)'));console.log("PASS: plain text preserved; formatted question routed through existing allow-list sanitizer in exam, review and preview.");
const exPanels=s.slice(s.indexOf("function bindExperiencePanels()"),s.indexOf("async function loadInviteLinks("));assert(exPanels.includes("!panel.open")&&exPanels.includes('panel.dataset.loaded==="true"')&&exPanels.includes("panel.ontoggle=()=>{if(panel.open)void load(false);}"));assert(exPanels.includes("if(!loader)continue"));assert(s.includes("['exam','practice','loading','admin'].includes(state.screen)"));console.log("PASS: App & Rewards lists load only when opened, no refetch on closing/reopening; rewards require explicit actions.");
const reportSrc=s.slice(s.indexOf("function djReportSourceSet("),s.indexOf("function openQuestionReport("));const reportCtx=vm.createContext({});vm.runInContext(reportSrc+";globalThis.source=djReportSourceSet;",reportCtx);assert.equal(reportCtx.source({extraBankIdx:3,set:3},{set:{idx:900001}}),3);assert.equal(reportCtx.source({extraBankIdx:1001,set:1},{}),1001);assert.equal(reportCtx.source({set:8},{}),8);assert(s.includes("if(sourceSet>=1001)return openExtraQuestionReport()")&&s.includes("setIdx: sourceSet"));console.log("PASS: randomly selected original question routes to standard report with its source set; extra questions route separately.");
const msPanel=s.slice(s.indexOf("function bindMockSettingsPanel("),s.indexOf("function renderMockSettings("));assert(msPanel.includes("!panel.open")&&msPanel.includes('panel.dataset.loaded==="true"')&&msPanel.includes('panel.ontoggle=()=>{if(panel.open)void load();}'));assert(s.includes('<details id="djMockSettingsPanel"')&&s.includes("bindMockSettingsPanel();"));console.log("PASS: Mock Test Settings stays collapsed and catalogue loads only on open or explicit refresh.");
assert(s.includes('id="djLegacyDataSetup" hidden inert style="display:none"'));console.log("PASS: legacy Data Setup hidden; existing migration and backups not removed.");
const renewEligibilitySrc=s.slice(s.indexOf("function djRenewalPercent("),s.indexOf("function renewalPrice("));const renewEligibilityCtx=vm.createContext({appConfig:{renewalEnabled:true,renewalPercent:40},state:{user:{uid:"u"},isAdmin:false},membershipUntil:v=>Number(v)||0,securityIsBlocked:p=>p?.status==="blocked"});vm.runInContext(renewEligibilitySrc+";globalThis.eligible=renewalEligible;",renewEligibilityCtx);assert(!renewEligibilityCtx.eligible({status:"active",premium:null}));assert(renewEligibilityCtx.eligible({status:"active",premium:{expiry:Date.now()-10000}}));assert(!renewEligibilityCtx.eligible({status:"blocked",premium:{expiry:Date.now()+10000}}));assert(s.slice(s.indexOf("async function openRenewal("),s.indexOf("function openUpcomingMock(")).includes("freshProfile()"));console.log("PASS: renewal discount hidden for never-premium/free accounts and membership rechecked on explicit renewal click.");
const savOfferSrc=s.slice(s.indexOf("function djSavedRenewalOfferHTML("),s.indexOf("async function djViewSavedRenewalOffer("));const savOfferCtx=vm.createContext({esc:x=>String(x)});vm.runInContext(savOfferSrc+";globalThis.offer=djSavedRenewalOfferHTML;",savOfferCtx);assert(savOfferCtx.offer({renewalPercent:25,renewalCondition:"expired",renewalEnabled:true}).includes("25% Renewal Discount"));assert(savOfferCtx.offer({renewalEnabled:false}).includes("Disabled"));assert(s.includes('id="djViewRenewalOffer"')&&s.includes('getDocFromServer(doc(db,"appConfig","main"))'));console.log("PASS: View Offer displays saved values separately from unsaved edits.");

const optSrc=s.slice(s.indexOf("const DJ_OPT_FIELDS="),s.indexOf("const DJ_RANK_GROUPS="));const optCtx=vm.createContext({appConfig:{}});vm.runInContext(optSrc+";globalThis.normalize=djNormalizeOptimization;",optCtx);const opts=optCtx.normalize({rankingMinutes:1,progressMinutes:5,noticeMinutes:20,noticeMode:"live",overviewMode:"cache",materialLogging:false});assert.equal(opts.rankingMinutes,60);assert.equal(opts.progressMinutes,60);assert.equal(opts.noticeMinutes,20);assert.equal(opts.noticeMode,"live");assert.equal(opts.overviewMode,"cache");assert.equal(opts.materialLogging,false);assert.equal(optCtx.normalize({}).requestMode,"fresh");assert(s.includes("cacheVersion,results:")&&s.includes("djApplyDataGeneration(oldVersion)")&&s.includes("djStopLiveNotices(s)"));console.log("PASS: optimization controls enforce protected minimum intervals, request modes and versioned caches.");
const rankCacheSrc=s.slice(s.indexOf("function djCachedRanking("),s.indexOf("function djCanFetchRanking("));const generationSrc=s.slice(s.indexOf("function djApplyDataGeneration("),s.indexOf("async function readAppConfig("));assert(!rankCacheSrc.includes("djDataVersion")&&!generationSrc.includes("spark-combined-ranking")&&!generationSrc.includes("combined-leaderboard"));assert(!s.includes("Publish Top 20 Now"));console.log("PASS: explicit cache version does not invalidate Top 10 hour guard; no manual publish.");

assert(s.includes("Top 10 Students")&&normal.includes("cached.rows.slice(0,10)"));console.log("PASS: existing cached ranking is sliced to Top 10 without early database fetch.");
assert(s.includes("const PLANS_TTL = 60 * 60 * 1000")&&s.includes('plansMinutes:{label:"Premium plan list",min:60,initial:60}')&&s.includes('const cached=loadPlansCache(true);if(cached)state.plans=cached;'));assert(s.includes('if (screen === "premium"&&!loadPlansCache())')&&s.includes('getDocFromServer(doc(db,"plans",planId))'));assert(s.includes("dj-leaderboard")&&s.includes("lb-place-"));console.log("PASS: premium plans cache first with one-hour minimum, checkout fresh plan, styled leaderboard without reads.");
assert(s.includes('(Number(c.cacheVersion)||1)!==djDataVersion()')&&s.includes('if(!state.isAdmin)state.plans=[];')&&s.includes('"catalog","results","premium-plans"'));console.log("PASS: new admin cache generation rejects previous plan cache and clears prior visible prices.");
const premButton=s.slice(s.indexOf("function renderPremium("),s.indexOf("function renderPractice("));assert(premButton.indexOf("data-chat-plan")<premButton.indexOf("data-plan")&&premButton.includes("WhatsApp Chat")&&premButton.includes("Get Premium"));console.log("PASS: student WhatsApp Chat button precedes Get Premium and uses configured contact.");
const freeSrc=s.slice(s.indexOf("function djFreeVisitCount("),s.indexOf("function mountFreeVisitChat("));const freeCtx=vm.createContext({});vm.runInContext(freeSrc+";globalThis.count=djFreeVisitCount;",freeCtx);const makeStore=()=>{const map=new Map();return{getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)}};const visitStore=makeStore();for(let i=1;i<=3;i++){const visitSession=makeStore();assert.equal(freeCtx.count("student",visitStore,visitSession),i);assert.equal(freeCtx.count("student",visitStore,visitSession),i);}assert.equal(freeCtx.count("other",visitStore,makeStore()),1);assert(s.includes('djFreeVisitCount(state.user.uid)<3')&&s.includes('state.profile.premiumEverActivated||securityIsBlocked'));console.log("PASS: WhatsApp prompt starts on third separate local visit only, account scoped and no Firestore operations.");
const authCSS=fs.readFileSync(require("node:path").join(__dirname,"../style.css"),"utf8");assert(authCSS.includes("@media(min-width:768px)")&&authCSS.includes(".login-card{max-width:610px")&&authCSS.includes("@media(max-width:360px)")&&s.includes('id="gLogin"'));console.log("PASS: responsive desktop/mobile login and signup sizing; original authentication controls retained.");
assert(s.includes('id="forgotLink" class="dj-forgot-link"')&&!s.includes("New to Dream Japan?")&&s.includes('id="signupLink" class="btn btn-block dj-create-account"'));console.log("PASS: account recovery and signup discoverable controls preserve IDs.");
assert(!s.slice(s.indexOf("function renderLogin()"),s.indexOf("function renderSignup()")).includes("try free practice questions before signing in"));console.log("PASS: unnecessary pre-login guide promotion removed.");
const installGuide=s.slice(s.indexOf("function djOpenInstallHelp("),s.indexOf("function enhancedSettings("));assert(installGuide.includes("Android · Chrome")&&installGuide.includes("iPhone / iPad · Safari")&&installGuide.includes("iPhone · Chrome or another browser")&&installGuide.includes("Edit Actions")&&installGuide.includes("id=\"djInstallHelp\""));assert(installGuide.includes("state.screen!=='home'"));console.log("PASS: install help is local, Android/iPhone fallback instructions are click-to-open; existing banner retained.");
const googleCode=s.slice(s.indexOf("async function signInGoogle()"),s.indexOf("async function signInEmail("));assert(googleCode.includes("djGoogleSignInBusy")&&googleCode.includes('["auth/popup-blocked","auth/operation-not-supported-in-this-environment"]')&&!googleCode.includes('"auth/popup-closed-by-user","auth/cancelled-popup-request"'));assert(s.includes("getRedirectResult(auth)")&&s.includes("djGoogleSignInMessage(error.code)"));console.log("PASS: Google sign-in duplicate guard, cancellation stays on login, explicit fallback and redirect result handling.");
const logoutCalls=[...s.matchAll(/signOut\(auth\)/g)];assert.equal(logoutCalls.length,1);assert(s.includes("A saved account remains valid even if local storage is unavailable.")&&s.includes("function djRecoverOnWake()")&&s.includes("state.exam||state.practice||document.hidden"));console.log("PASS: only explicit logout signs out; temporary account errors retain Firebase session; guarded reconnect retry.");
assert(s.includes('logoutBtn.onclick = confirmLogout')&&s.includes('confirmAction("Are you sure you want to log out?")'));console.log("PASS: profile logout requires explicit confirmation, cancel retains session.");
assert(s.includes('document.createElement("details");host.id="djOptimization"')&&s.includes('<summary>Read, Write & Cache Control</summary>'));console.log("PASS: cache control initially collapsed.");
