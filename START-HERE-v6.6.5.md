# Dream Japan v6.6.5 — release candidate

नयाँ सुधारहरू:
- Admin Settings → Past Mock Tests: बन्द हुने panel भित्र Add, Edit, Publish/Unpublish र Delete. Add/Edit विद्यमान validated set editor मा खुल्छन्। Delete अघि confirmation चाहिन्छ; नदेखाउन Unpublish प्रयोग गर्नुहोस्। पुराना result records र set identity सुरक्षित राखिन्छन्।
- Publication: एउटै transaction मा catalogue र access map, bank को publication flag मात्र बदलिन्छ। पुरानो question version यथावत्। विद्यार्थीको नयाँ page visit मा एक catalogue read; exam सुरु गर्दा server access जाँच।
- Login: “New to Dream Japan?” हटाइयो; Forgot Password र Create Account यथावत्।
- v6.6.4 का Home, Profile, Guide Book, Settings तथा v6.6.3 का सबै सुधार समेटिएका छन्।
- नयाँ composite indexes थपिएको छैन। पहिलेको 24-index सूची र rules/config जस्ताको तस्तै छन्।

स्थानीय JavaScript र mocked tests पास। वास्तविक Firebase, physical-device र staging परीक्षण बाँकी। Live site वा data परिवर्तन गरिएको छैन।

# Dream Japan v6.6.4 — UI & Guide Book update

सुरक्षित release candidate. v6.6.3 पूर्ववत् सुरक्षित छ। Live GitHub/Firebase मा कुनै deployment गरिएको छैन। यस revision मा नयाँ Firestore indexes वा rules परिवर्तन छैनन्; v6.6.3 का 24 indexes (19 existing + 5 added) नै लागू हुन्छन्।

## नयाँ सुधार
- Home: “One Step Closer to Japan.” / “Practice today. Pass with confidence.”; deep Indigo–Teal background, readable light progress tiles. पुरानो progress गणना र cache unchanged।
- Profile: mobile horizontal compact identity + account status; logout मा Cancel/Confirm।
- Admin Settings: Read, Write & Cache Control सुरुमा बन्द रहने expandable panel।
- Guide Book: original `deepakrajpant/Info/guidebook/index.html` (blob 736d50aa661beff9d280a5e5f2eb3fc7e91e5616) बाट छुट्टै copy सुधारिएको; 16 chapter का exam focus, memory trick, Quick Check; full chapter/अभ्यास खोल्न मिल्ने। 100 पुराना mock questions, study JSON/embedded assets, मूल study logic नबदलिएको; clean premium light/dark treatment; mobile opening width, text sizing, header को responsive adjustments। Guide Book को वास्तविक mobile/browser layout परीक्षण अझै बाँकी।
- Exam structure summary Japan Foundation को official About JFT-Basic मा आधारित छ: https://www.jpf.go.jp/jft-basic/e/about/। A2-level preparation लक्ष्य हो; पास हुने guarantee होइन।

यस ZIP मा अब `guidebook/index.html` पनि छ। यो exact path मा मात्रै replace गर्नुहोस्; अरू media/photos/audio/icons वा repository सामग्री नमेट्नुहोस्। अरू v6.6.3 rollout निर्देशन तल उही छन्। **Production अघि staging मा test गर्नुहोस्।**

# Dream Japan — v6.6.3 website update
**अवस्था:** सुरक्षित परीक्षणका लागि release candidate; production verified release होइन। Live website, Firebase records, Auth accounts, rules/indexes वा GitHub मा कुनै change deploy गरिएको छैन।

## 1. कुन files प्रयोग गर्ने?
यो ZIP पहिले तपाईंले उपलब्ध गराउनुभएको source files को आधारमा तयार गरिएको छ। चार मुख्य website files: `index.html`, `script.js`, `style.css`, `sw.js`। Firebase configuration का लागि छुट्टै `firestore.rules` र `firestore.indexes.json` पनि समावेश छन्। अन्य पुराना source/config files उही नाममा राखिएका छन्। मूल `style(3).css` को वेबसाइटमा प्रयोग हुने नाम `style.css` हो।

**पूरै repository मेटेर ZIP मात्र नराख्नुहोस्।** Photo/audio, icons, Guide Book directory र अन्य सामग्री प्राप्त भएका १७ files मा थिएनन्। त्यसैले existing repository का media, assets, HTML pages, custom domain र history जोगाएर आवश्यक files मात्र merge गर्नुहोस्। `CNAME` production का लागि पुरानो हो; test repo मा copy नगर्नुहोस्। `QA/`, यो START-HERE र index सूची web hosting मा राख्न आवश्यक छैन।

## 2. विद्यार्थीका लागि सुधार
- Login/Sign Up responsive: mobile मा fit हुने, desktop मा 610px सम्म; Google login duplicate clicks रोकिन्छन्, cancel गर्दा login मै रहने, popup नभए fallback; errors स्पष्ट। Firebase Auth session आफैँ logout हुँदैन; network recovery मा session राखिन्छ। Browser storage मेटिए वा Auth revoke भए पुनः login आवश्यक हुन सक्छ। iPhone standalone र Safari का sessions अलग हुन सक्छन्।
- Home: पुराना feature names/menu/order कायम; एकीकृत JFT-BASIC Purple–Indigo motivation/progress card, English “Every Practice Counts.” र “Your journey to Japan starts here.”, Sets Completed / Total Attempts / Best Score। Profile मा एउटै progress data, lavender name/email/status card, Logout तल, Invite Friend unchanged।
- Test set विवरण click गर्दा तुरुन्त खुल्छ; वास्तविक exam सुरु गर्दा आवश्यक server-side Premium/access checks जोगिन्छन्। Exam rules सधैँ देखिन्छन्; consent अनिवार्य। Result report official JFT style को mock-only प्रस्तुति, recorded score नबदलिएको, section percentages, phone Back बाट parent screen; सकिएको exam पुनः नखुल्ने।
- Result retry: current result memory fallback, browser storage अनुमति हुँदा account-scoped compact pending attempt score/answer indexes सुरक्षित; online/login मा सुरक्षित retry; एउटै attempt दोहोरिँदा duplicate result नलेख्ने। पूरा प्रश्न सामग्री स्थायी pending local cache मा राखिएको छैन। Tab बन्द भएपछि detailed review उपलब्धता पुरानो question snapshot/Firestore resultReview मा निर्भर रहन्छ। Storage बन्द भए cloud save पुष्टि नभएसम्म page बन्द नगर्नुहोस्। Active exam लाई version refresh ले reload गर्दैन।
- Top 10 Students: प्रत्येक विद्यार्थीको `leaderboardCombined/{uid}` summary, score save पछि अलग transaction बाट स्वतः sync, concurrent submission retry। Viewer मा Top 10 मात्र, gold/silver/bronze र purple accents। 60-minute minimum cache प्रति browser/account, manual publish/refresh छैन; admin New Version ले पनि leaderboard को एक घण्टा सीमा तोड्दैन। Ranking failure ले result save rollback गर्दैन। Existing historical ranking docs बाट एकपटक summary initialization चाहिन सक्छ; Settings → Advanced historical ranking setup मात्र, नियमित click होइन। यसलाई staging मा जाँचेर मात्र एकपटक चलाउनुहोस्।
- Premium Plans: local/memory cache, default एक घण्टा। Admin नयाँ data version प्रकाशित गरेपछि त्यस version देखिएको सुरक्षित visit मा पुरानो plan cache अमान्य हुन्छ; version नबदले पनि अवधि सकिएपछि नयाँ पढ्छ। Payment क्लिक गर्दा वास्तविक plan/price/settings validate; Requests बाट automatic premium दिइँदैन। WhatsApp Chat र Get Premium, पुरानै configured contact। Renewal offer केवल योग्य previous Premium सदस्यका लागि; actual offer view/recheck, Free लाई छैन। 
- Free account को तेस्रो छुट्टै browser visit बाट Home तल दायाँ WhatsApp icon, Premium/expired-history/admin/exam मा होइन, local counter मात्र। नयाँ browser/storage हटाउँदा count reset हुन सक्छ।
- Android/iPhone install banner पुरानै शैली; Help Guide भित्र Safari, Chrome, Android र menu नदेखिए fallback। Install confirmed/standalone हुँदा hide; iPhone मा Already added; ordinary Safari tab ले अर्को sandbox मा भएको installation सधैँ थाहा पाउँदैन।

## 3. Admin सुधार
- Overview: default deliberate entry/Refresh मा fresh count queries; idle screen polling छैन। सामान्यतया नौ count query र एउटा catalogue metadata read (पूर्ण question bank होइन); billing index entries/rules अनुसार फरक। Online = पछिल्लो सात मिनेट active। Cache-first विकल्प पनि Settings मा।
- Students: first five, See All 20-per-page, search typing ले query गर्दैन, दायाँ Search/Enter पछि मात्रै। Profile card dates, latest note preview, Renewed badge documented renewals मा मात्र; View Details भित्र मात्र full notes, Security, Profile History, Result History, Study History; incremental small batches। Admin action history 3 → 5 total → थप पाँच; नाम/email snapshot, legacy identity cache।
- CSV Export field picker (Email-only सम्भव), filter अनुसार final confirmation भएपछि मात्र reads; date-wise Premium filter, bulk revoke preview/recheck/confirm; पुराना records delete गर्दैन। Plan चयनपछि days autofill/edit/confirm, renewal date/days/expiry notes append, पुरानो manual notes जोगिन्छन्।
- Requests: Approve/Reject मात्र, Premium activation Students → Grant Premium → Activate Approved Request (verified payment र eligible referral credits पुरानै transaction मार्फत)। Latest पाँच requests fresh वा cache mode, पुरानो इतिहास Load More र 60-minute default cache; no idle listener, decision पछि list पूरा reread हुँदैन। Reject ले current pending state transaction मा जाँच्छ, audit log राख्छ।
- Questions: Add मा पछिल्लो set/section चयन सम्झन्छ; edit वास्तविक row अनुसार; invalid input हुँदा form खुलै; safe HTML colors, basic tables, preview, student exam/review मा sanitizer। Random Mock official original source report ठीक collection मा जान्छ; live report flow staging मा पुष्टि आवश्यक।
- App & Rewards: Sets/Notifications/Reviews panel खुल्दा मात्र data load; credits/rewards detail click पछि मात्रै। Mock Test Settings collapsed, legacy Data Setup hidden (data/functions हटाइएका छैनन्)। Renewal View Offer button database को saved settings देखाउँछ।
- Settings → Read, Write & Cache Control: student progress/plan/leaderboard, notification/review, admin list/detail/audit/request history समय मिलाउने; overview/request entry mode, optional foreground live announcements, study activity logging/dedup, selective admin refresh। Essential exam/result/payment/security checks disable गर्न मिल्दैन; progress/plan/leaderboard मा 60-minute minimum। Refresh Student Caches / New Version ले नयाँ data generation प्रकाशित गर्छ, विद्यार्थीले अर्को normal config check मा थाहा पाउँछन् (default config cache 5 minutes; exams/practice मा optional refresh रोकिन्छ)। बारम्बार version बदल्दा reads बढ्छन्। यो नयाँ website code deployment भन्दा छुट्टै data cache version हो।

## 4. सुरक्षित testing र rollout
1. हालको `Info` repository, live Firestore rules/indexes र student data को सुरक्षित backup/restore plan तयार राख्नुहोस्। Active exam हुँदा publish नगर्नुहोस्।
2. यो package को index मा `dream-japan-mode=auto` छ। Existing canonical production domain `drpant.com.np` र original `deepakrajpant.github.io/Info` path मा normal writable mode; अन्य host/path मा default read-only preview। Read-only preview मा Google/email sign-in, signup, password reset र Firestore writes रोकिएका छन्। अलग test repo मात्र बनाएर production Firebase config चलाउनु isolated test होइन।
3. End-to-end staging का लागि अलग Firebase test project वा emulator, synthetic student accounts, sample plans/questions/results प्रयोग गर्नुहोस्। Test copy मा Firebase config बदलेर मात्र `live` mode enable गर्नुहोस्; production project config भएको test repo मा `live` नलगाउनुहोस्।
4. Test project मा नयाँ rules र composite indexes लागू गरेर indexes Ready/Enabled भएपछि smoke test: Google/email login/logout/reconnect, existing/missing cached profile, Free/Premium & expired access, set/section/audio/timer, exam submission + duplicate/connection retry, result/back/review, concurrent ranking, Search/CSV/Requests/renewal, install on actual Android/iPhone, mobile/laptop rendering। वास्तविक Firestore नियम compilation र index compatibility यस environment मा पूरा भएको छैन।
5. Live rollout सफल staging पछि मात्र छुट्टै निर्णय: original rules/indexes सुरक्षित राखेर नयाँ indexes build पूरा गर्नुहोस्; नयाँ rules थप्दा पुराना client compatibility test गर्नुहोस्। Composite index सूचीमा रहेका पुराना वा अन्य live indexes नमेट्नुहोस्। अनि active exam नभएको समयमा चार website files merge गर्नुहोस्। Existing media, domain, accounts, UID, result paths र Premium dates जस्ताको तस्तै राख्नुहोस्। New version थिच्नु अघि data change पुष्टि गर्नुहोस्।
6. Rollback: आवश्यक परे पुराना website files/rules restored backup बाट फर्काउनुहोस्; नयाँ rank/history collections delete गर्नुपर्ने छैन। Data modification वा migration अघि backup लिनुहोस्। Normal result writes ranking repair बाट अलग/संरक्षित छन्, तर staging बिना “zero regression” guarantee गर्न मिल्दैन।

## 5. Reads, writes र validation
- Top 10 query: 100 वा 500 विद्यार्थी भए पनि 10 ranking documents max प्रति fresh query, 500 fresh clients ~5,000 document reads plus applicable index/rule lookups। 60-minute cache hits ले query गर्दैनन्। Free-plan budget traffic, exam saves, index scans, rules and refresh मा भर पर्छ; 50,000/day guarantee छैन।
- Typical official result transaction client-side 3 direct document reads (user + current result + group rank); historical missing/inconsistent rank मा legacy fallback, additional combined ranking adds 3 reads + one write; Firestore security rule dependent reads अलग। Exact billing staging/Console मा हेर्नुहोस्।
- Local tests: `node --check script.js`, `node --check sw.js`, `node QA/check-local.cjs`, `node QA/check-home.cjs`, `node QA/check-resilience.cjs`। Mock result transaction, duplicate retry, missing summary fallback, pending compact queue, concurrent rank race, browser storage failure, admin/cache features जाँचिएका छन्।
- **Not verified**: वास्तविक backend rules deployment/emulator tests, indexes Ready, physical Android/iPhone visual/login/install, live full attempt/payment, actual quota usage। Browser executable उपलब्ध नभएकाले rendered visual E2E जाँच गर्न सकिएन। Live site मा परीक्षण वा परिवर्तन गरिएको छैन।

पूर्ण Firestore index सूची: `FIRESTORE-INDEXES-v6.6.3.md`। Apply गर्ने configuration: `firestore.indexes.json`।
