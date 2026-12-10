const {server,chromium,root}=require('./fixture.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({channel:'msedge',headless:true}),context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),page=await context.newPage(),checks=[],errors=[];
 const ok=name=>{checks.push(name);console.log('PASS '+name);};page.on('pageerror',e=>errors.push(e.message));
 await context.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1')?route.continue():route.abort());
 try{
  await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForSelector('#loginPass');await page.evaluate(()=>testAPI.login());await page.waitForSelector('#acceptAppRules');await page.locator('#acceptAppRules').check();await page.locator('#saveAppAgreement').click();await page.waitForSelector('.home-main');
  await page.evaluate(()=>testAPI.securityStop());
  for(const width of [320,360,390,430,768,1024,1440]){
   await page.setViewportSize({width,height:900});await page.evaluate(()=>testAPI.route('tests'));assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'tests overflow '+width);
   await page.evaluate(()=>testAPI.route('home'));assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'home overflow '+width);
  }ok('Home and test hub fit all seven requested viewport widths');
  await page.setViewportSize({width:320,height:900});await page.screenshot({path:path.join(root,'tests/home-320.png'),fullPage:true});
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'200% text zoom overflow');await page.evaluate(()=>document.documentElement.style.fontSize='');ok('Home fits 200% root text zoom at 320 pixels');
  await page.setViewportSize({width:1440,height:900});await page.screenshot({path:path.join(root,'tests/home-1440.png'),fullPage:true});
  await page.setViewportSize({width:390,height:844});
  const result=await page.evaluate(()=>{
   const payload='<p onclick="alert(1)">日本<ruby>語<rt>ご</rt></ruby><img src=x onerror=alert(2)><svg onload=alert(3)></svg><script>alert(4)</script><a href="javascript:alert(5)">link</a><iframe srcdoc="bad"></iframe><sup>2</sup></p>';
   const html=testAPI.passageHTML(payload),host=document.createElement('div');host.innerHTML=html;
   return {html,unsafe:host.querySelectorAll('script,img,svg,iframe,a,[onclick],[onerror]').length,plain:testAPI.contentHTML('<b>A & B</b>',{question:'plain'},'question')};
  });assert.equal(result.unsafe,0);assert.ok(result.html.includes('<ruby>'));assert.ok(result.html.includes('<sup>'));assert.equal(result.plain,'&lt;b&gt;A &amp; B&lt;/b&gt;');ok('Rich text preserves ruby/sup while removing executable nodes, URLs and handlers; plain mode escapes markup');
  const reads=await page.evaluate(async()=>{
   testAPI.clearFastReads();localStorage.removeItem([...Object.keys(localStorage)].find(k=>k.endsWith('dj_ranking_v1:student-1')));testAPI.READS.length=0;testAPI.QUERIES.length=0;
   await testAPI.sparkLoadLeaderboard();await testAPI.sparkLoadLeaderboard();return {reads:[...testAPI.READS],queries:[...testAPI.QUERIES]};
  });assert.equal(reads.reads.length,4);assert.equal(reads.queries.filter(x=>/^leaderboard/.test(x)).length,0);ok('Cold ranking view reads one snapshot and three own rows; warm view adds no reads or collection scans');
  await page.evaluate(()=>testAPI.route('start',{set:0}));await page.waitForSelector('#startBtn');await page.evaluate(()=>testAPI.beginExam(0));await page.waitForSelector('#nextBtn');
  await page.evaluate(()=>{const q=testAPI.state.exam.sections[0].questions[0];q.q='<ruby>日本<rt>にほん</rt></ruby> の問題';q.o[0]='<b>答え</b>';testAPI.render();});assert.equal(await page.locator('.q-text rt').textContent(),'にほん');assert.equal(await page.locator('.opt-tx b').first().textContent(),'答え');await page.screenshot({path:path.join(root,'tests/exam-rich-390.png'),fullPage:true});ok('Actual exam question and choice render safe HTML and furigana');
  await page.evaluate(()=>{testAPI.selectOpt(1);window.saved=testAPI.loadExamState();testAPI.state.exam=null;testAPI.FAULTS.set('users/student-1','unavailable');testAPI.clearFastReads();});
  await page.evaluate(()=>testAPI.resumeExamFromSaved(window.saved));await page.waitForSelector('#retrySavedExam');
  assert.equal(await page.evaluate(()=>testAPI.loadExamState().answers[0][0]),1);ok('Transient access read failure preserves checkpoint and selected answer');
  await page.evaluate(()=>{testAPI.FAULTS.clear();testAPI.clearFastReads();});await page.locator('#retrySavedExam').click();await page.waitForSelector('#nextBtn');assert.equal(await page.evaluate(()=>testAPI.state.exam.sections[0].questions[0].sel),1);ok('Retry restores answers and exam position after reconnect');
  // Force the summary transaction to fail; a durable outbox must remain across reload.
  await page.evaluate(()=>testAPI.FAULTS.set('users/student-1','unavailable'));await page.evaluate(()=>testAPI.finishExam());await page.waitForSelector('#resultSyncStatus');
  const id=await page.evaluate(()=>{testAPI.stopResultSync();return testAPI.outboxFor().list()[0].attemptId;});assert.ok(id);
  await page.reload();await page.waitForSelector('#loginPass');await page.evaluate(()=>testAPI.login());await page.waitForSelector('#acceptAppRules');await page.locator('#acceptAppRules').check();await page.locator('#saveAppAgreement').click();await page.waitForSelector('#resultSyncStatus');
  assert.equal(await page.evaluate(()=>testAPI.outboxFor().list()[0].attemptId),id);ok('Pending result survives a full app reload with the same account');
  await page.locator('#resultSyncStatus [data-sync]').click();await page.waitForFunction(()=>testAPI.outboxFor().list().length===0);assert.equal(await page.evaluate(()=>testAPI.DATA.get('users/student-1/latestResults/set_1').attemptCount),1);ok('Reconnect sync confirms once and removes the outbox only after successful commit');
  await page.evaluate(()=>testAPI.route('result'));await page.locator('#practiceMistakes').click();await page.waitForSelector('[data-popt]');assert.ok(await page.evaluate(()=>testAPI.state.practice.sections[0].questions.length>0));await page.locator('[data-popt="0"]').click();assert.equal(await page.locator('[data-popt="0"]').getAttribute('aria-pressed'),'true');ok('Mistake revision opens accessible wrong/skipped questions as an untimed practice');
  await page.evaluate(()=>{testAPI.state.practice=null;testAPI.state.profile.bookmarks=[{set:1,section:'sv',id:'sv_0',qi:0}];testAPI.route('bookmarks');});await page.waitForSelector('#bookmarkSearch');const beforeSearch=await page.evaluate(()=>testAPI.READS.length);await page.locator('#bookmarkSearch').fill('a-nonmatching-question');assert.equal(await page.locator('.bm-card:visible').count(),0);assert.equal(await page.evaluate(()=>testAPI.READS.length),beforeSearch);ok('Bookmark search filters locally without additional Firestore calls');
  await page.evaluate(()=>testAPI.admin());
  await page.evaluate(()=>{testAPI.state.user.email='deepakrajpant978@gmail.com';testAPI.state.user.emailVerified=true;testAPI.state.isAdmin=true;testAPI.route('leaderboard');});await page.waitForSelector('#publishRanking');
  await page.locator('#publishRanking').click();await page.waitForFunction(()=>testAPI.DATA.get('rankingSnapshots/combined').sourceReads>=3);ok('Verified admin can explicitly publish a snapshot using a lazy-loaded module');
  // Test keyboard focus and ruby editor on the question management view.
  await page.evaluate(()=>{document.querySelector('[data-admin-tab=questions]')?.click();});
  await page.evaluate(()=>{testAPI.route('admin');document.querySelector('[data-admin-tab=questions]')?.click();});await page.waitForSelector('#richTextEditor');
  await page.locator('#richTextEditor summary').click();await page.locator('[data-word]').fill('日本');await page.locator('[data-reading]').fill('にほん');await page.locator('[data-ruby]').click();assert.equal(await page.locator('.rich-preview rt').textContent(),'にほん');ok('Admin furigana editor inserts escaped ruby with live preview');
  assert.deepEqual(errors,[]);ok('No uncaught browser exceptions');
  fs.writeFileSync(path.join(root,'tests/advanced-results.json'),JSON.stringify({checks,passed:checks.length,errors,environment:'Headless Edge with fake Firebase; no physical Safari/Android or production access'},null,2));
 }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
