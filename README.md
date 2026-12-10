# Dream Japan v6.7.0 — local review build

यो सुधारिएको स्रोत र तयार static build हो। Production Firebase वा live hosting मा deploy गरिएको छैन।

## मुख्य परिवर्तन

- Student leaderboard ले तीन collection scan गर्दैन: published Top 20 र आफ्ना तीन records मात्र पढ्छ। Verified admin ले Leaderboard → **Publish current Top 20** बाट publication गर्छ।
- Network failure, temporary restriction वा premium expiry ले exam checkpoint मेटाउँदैन। Timer चलिरहन्छ। Same-tab refresh supported छ; tab/browser बन्द भएपछि exam recovery को ग्यारेन्टी छैन।
- Pending results account/environment अनुसार browser मा राखिन्छन्। Reload पछि retry हुन्छ; सफल server confirmation पछि मात्र हट्छन्। प्रत्येक attempt छुट्टै storage record हुँदा अर्को tab को queue overwrite हुँदैन।
- Plain text, सुरक्षित HTML र furigana question, passage, options, explanation, preview, bookmarks र review मा support हुन्छ।
- Admin rich-text/furigana editor, untimed **Practice my mistakes**, र स्थानीय bookmark search थपिएका छन्।
- Readable mobile text, keyboard focus, modal focus management, safe-area र reduced-motion styles थपिएका छन्।
- Service worker ले active test भएको tab हुँदा update activation रोक्छ। `dist/` मा minified hashed assets छन्।

## रिपोर्टहरू

- [Audit र परीक्षणको प्रमाण](docs/AUDIT.md)
- [Cache नीति र ५००/१००० DAU quota model](docs/DATA-AND-CAPACITY.md)
- [स्थानीय run, deployment र rollback](docs/DEPLOYMENT.md)
- [अझै बाँकी काम र भविष्यका सुविधा](docs/ROADMAP.md)

## प्रयोग

`dist/` लाई HTTP server बाट serve गर्नुहोस्; `file://` बाट ES modules/service workers चल्दैनन्। Source को `index.html` पनि HTTP बाट चलाउन सकिन्छ।

```powershell
node tools/build.cjs
node --test tests/*.test.mjs tests/firestore.test.cjs functions/test/*.test.js
node tests/browser-smoke.cjs
node tests/browser-advanced.cjs
node tests/build-browser.cjs
node tests/run-rules.cjs
```

Build tool यो Windows package मा `tools/vendor/` मा integrity-verified binary सहित छ। अर्को OS मा Node/npm बाट `npm install` गरी build गर्नुहोस्। Browser tests लाई Playwright र Edge चाहिन्छ। Emulator runner लाई Java 21+ र emulator JAR चाहिन्छ; paths `JAVA_EXE` र `FIRESTORE_EMULATOR_JAR` बाट दिन सकिन्छ।

**महत्वपूर्ण सीमाहरू:** `audio/` र `photos/` मूल supplied folder मै खाली छन्। Existing remote media paths जोगाइएका छन्; यी assets उपलब्ध/accessible छन् कि छैनन् production content सहित जाँच्नुपर्छ। Firebase config मूल project कै छ। वास्तविक test account/project नबदली live-mode preview मा लेख्ने action नगर्नुहोस्। `functions/` पुरानो optional backend हो; frontend त्यसमा जडित छैन र यो release ले त्यसलाई deploy गर्दैन।

Client-calculated results practice estimates हुन्। यो package ले tamper-proof scoring, physical-device verification, १००० concurrent users वा free quota भित्र सबै traffic को ग्यारेन्टी गर्दैन।
