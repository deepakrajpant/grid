# Dream Japan v6.6.3 — Firestore composite indexes

पुराना source मा **19** composite indexes थिए। यस release मा **24** छन्; **5 नयाँ** र पुराना कुनै हटाइएको छैन। यो ZIP को सूची हो, live Firebase Console मा बनेको/नबनेको स्थिति जाँचिएको छैन।

## नयाँ थपिएका (पहिले build / verify गर्नुहोस्)

| Collection | Fields in order | Purpose |
|---|---|---|
| `accessRequests` | uid ASC, status ASC, activationStatus ASC | Find a selected student’s approved, not-yet-activated payment request. |
| `adminAuditLogs` | uid ASC, createdAt DESC | Student-specific Admin/Profile action history ordered newest first. |
| `leaderboardCombined` | averagePercentage DESC, setCount DESC, totalTimeUsed ASC, __name__ ASC | Top 10: average percentage, completed sets, time and stable document ID. |
| `users` | directoryStudent ASC, premium ASC, createdAt DESC | Free-student directory list or search filter. |
| `users` | directoryStudent ASC, premium ASC, searchGrams CONTAINS, createdAt DESC | Free-student directory list or search filter. |

## सम्पूर्ण index सूची

सबैको query scope COLLECTION हो (collection group नाम JSON मा collectionGroup भनिन्छ)। ASC = Ascending; DESC = Descending; CONTAINS = Arrays.

| # | Collection | Fields in order | Status in source |
|---:|---|---|---|
| 1 | `accessRequests` | uid ASC, status ASC, activationStatus ASC | New |
| 2 | `adminAuditLogs` | uid ASC, createdAt DESC | New |
| 3 | `appNotifications` | targetUid ASC, active ASC, createdAt DESC | Existing |
| 4 | `leaderboardCombined` | averagePercentage DESC, setCount DESC, totalTimeUsed ASC, __name__ ASC | New |
| 5 | `questionReports` | status ASC, createdAt DESC | Existing |
| 6 | `results` | setIdx ASC, submittedAt DESC | Existing |
| 7 | `users` | directoryStudent ASC, createdAt DESC | Existing |
| 8 | `users` | directoryStudent ASC, premium ASC, createdAt DESC | New |
| 9 | `users` | directoryStudent ASC, premium ASC, searchGrams CONTAINS, createdAt DESC | New |
| 10 | `users` | directoryStudent ASC, premium.expiry ASC | Existing |
| 11 | `users` | directoryStudent ASC, premium.expiry DESC | Existing |
| 12 | `users` | directoryStudent ASC, premium.start ASC | Existing |
| 13 | `users` | directoryStudent ASC, premium.start DESC | Existing |
| 14 | `users` | directoryStudent ASC, searchGrams CONTAINS, createdAt DESC | Existing |
| 15 | `users` | directoryStudent ASC, searchGrams CONTAINS, premium.expiry DESC | Existing |
| 16 | `users` | directoryStudent ASC, searchGrams CONTAINS, premium.start DESC | Existing |
| 17 | `users` | directoryStudent ASC, status ASC, createdAt DESC | Existing |
| 18 | `users` | directoryStudent ASC, status ASC, lastSeen ASC | Existing |
| 19 | `users` | directoryStudent ASC, status ASC, lastSeen DESC | Existing |
| 20 | `users` | directoryStudent ASC, status ASC, premium.expiry ASC | Existing |
| 21 | `users` | directoryStudent ASC, status ASC, premium.expiry DESC | Existing |
| 22 | `users` | directoryStudent ASC, status ASC, searchGrams CONTAINS, createdAt DESC | Existing |
| 23 | `users` | directoryStudent ASC, status ASC, searchGrams CONTAINS, lastSeen DESC | Existing |
| 24 | `users` | directoryStudent ASC, status ASC, searchGrams CONTAINS, premium.expiry DESC | Existing |

## कसरी लागू गर्ने (पछिको काम)

1. पहिले production rules, indexes र repository को backup लिनुहोस्। अहिले यहाँबाट Firebase मा केही deploy नगर्नुहोस्।
2. छुट्टै test Firebase project मा ZIP को `firestore.indexes.json` deploy गरी सबै नयाँ indexes Ready/Enabled भएपछि test गर्नुहोस्।
3. Production मा पुराना वा अन्य Console indexes delete नगर्नुहोस्। Firebase CLI ले indexes हटाउन सोधेमा अस्वीकार गर्नुहोस्।
4. Live विद्यार्थीमा प्रयोग गर्नु अघि staging मा Google login, Free/Premium access, report, student search/filter, payment approval, exam result र Top 10 query परीक्षण गर्नुहोस्।
5. `__name__` document ID tie-break हो; Firestore ले अन्तिम direction अनुसार document name ordering स्वतः थप्छ। वास्तविक query/index compatibility cloud staging मा पुष्टि गर्नुहोस्।
6. Index build पछि सामान्य Top 10 view प्रति fresh query मा बढीमा १० ranking documents आउँछन्, तर index-entry/rule checks का reads छुट्टै पर्न सक्छन्। वास्तविक billing Console मा तुलना गर्नुहोस्।

नोट: composite indexes GitHub मा JSON upload गरेकै भरमा Firebase मा सक्रिय हुँदैनन्। Index तयार नभए Firebase ले देखाएको official create-index link परीक्षण project का लागि मात्र प्रयोग गर्नुहोस्।
