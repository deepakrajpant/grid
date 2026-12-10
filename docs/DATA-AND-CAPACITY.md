# Data policy and capacity model

## Source of truth and cache policy

All protected Firestore reads/writes still go through Security Rules. Client caches improve presentation and reuse; they do not establish premium/admin eligibility. The SDK remains on its default memory cache: persistent SDK IndexedDB was not enabled blindly on shared student devices. Custom caches below have distinct purposes.

| Data | Source/cache/key | Freshness and invalidation | Offline/permission behavior | Payload and operation budget |
|---|---|---|---|---|
| Profile | users/UID; UID-scoped profile localStorage plus memory | Bootstrap server get; authoritative listener; manual preparation refresh coalesced for 1 second; display cache 24h | Cached name/progress is presentation only; protected access requires server checks. Logout clears cached profile. | One document per get/listener event; owner/admin read. |
| Access status | user + securityActivity + read-only probes + rules | Listeners for changes; server probes on preparation | No offline premium authorization. Temporary connection errors retain checkpoint rather than bypass rules. | Multiple dependent reads: budget separately; no question-navigation reads. |
| Plans | plans collection; dj_plans_v1 | 10 minutes; admin writes invalidate relevant view | Cached display allowed; request validates current plan price/days in rules | N plan documents when fetched; no fixed collection cap in legacy loader. Keep a small active catalog. |
| Catalog | appConfig/mockTests; memory + dj_public_metadata IndexedDB | 5-minute display cache; explicit server refresh before protected start; admin writes update/invalidate | Published version/access comes from server at protected entry | One document, subject to Firestore 1 MiB limit. |
| Standard question bank | per-set versioned document; UID:set:version memory map | Up to 8 banks in memory; fresh bypass; version change invalidates reuse | Only opened/access-checked banks loaded; full active-exam snapshot in sessionStorage | One bank read on a miss; 700 KB application save budget. Legacy unsplit bank still downloads all legacy rows. |
| Additional question bank | bank + authoritative byId catalog; scoped memoRead | Versioned memory key, 5 minutes; admin edit increments version | Each load checks publication and access; not stored in SW/CDN | One catalog plus one bank miss, plus access gates. Random practice can read several source banks. |
| Exam checkpoint | namespace + UID-owned sessionStorage snapshot/compact state | Updated on answer/navigation/audio/visibility; explicit new test replaces it | Same-tab refresh; no guaranteed closed-tab/browser recovery. No cloud write per answer/timer tick. | Browser quota dependent; storage failure shown. Checkpoint contains private questions/answers. |
| Latest results | users/UID/latestResults; per-UID memory/localStorage | 1-hour display cache; success invalidates dependent views | Cached display; server-confirmed state required for cloud-saved label | Up to 12 original summaries per collection fetch; original submit reads user + 6 summaries and writes summary/review/rank. |
| Review details | resultReviews/setID or reconstruction from versioned extra banks | On demand; attempt ID checked | Access gate required; changed extra-bank version can make older detailed review unavailable | One original review doc plus access checks; no result-list question payload. |
| Pending results | localStorage key namespace:UID:attempt:attemptId | Stored before clearing exam; removed after cloud success or explicit remove/sign-out | Survives reload; 5 automatic retries per run (2–32s scheduling), manual retry thereafter; terminal denial retained for support/export | Max 8 pending results and about 2.4 MB serialized budget; browser can enforce a smaller quota. One key per attempt avoids queue overwrite across tabs. |
| Ranking | rankingSnapshots/combined + own three group records; per-UID cache | 5-minute read cache; explicit refresh and own result success invalidate | No offline authorization implied. Publication timestamp displayed. No private full-ranking cache. | Cold student view: 4 document requests; warm view: 0. Admin publication scans all sources once and writes one snapshot. |
| Notifications | target=all and target=UID listeners | Newest active 20 each, ordered by createdAt; session-owned cleanup | Local dismiss state; protected messages never grant privileges | Up to 40 initial returned documents. Typical model below assumes only 2 matching active documents total. |
| Agreements | users/UID/agreements/current | Server read on session initialization; acceptance writes current rulesVersion | First rules listener must be server authoritative | One read; one write on acceptance; rules may read policy. |
| Public reviews | publicReviews; public metadata cache | Latest 6, 5 minutes, fetched without delaying account gate | Non-sensitive public display | Up to 6 document reads on cache miss. |
| Referral data | referralAccounts/rewards; opened on request | Owner/admin server operations and atomic admin activation | Not treated as offline spendable money; existing balance protections retained | On-demand account/ledger reads and transaction-dependent rule reads. |
| Security events | securityActivity + events + optional policyProof | Existing signal deduplication/batching/backoff; authoritative server validation | Signals are browser observations, not screenshot proof. Client reporting can be bypassed; never claim trusted anti-cheat. | One flush reads 4 documents, writes 2 or 3 and triggers own summary listener; Rules can add dependent reads. Not an unconditional periodic loop. |

Logout/auth change clears private result cache, active checkpoint and pending queue for the previous account. Pending results trigger an export/sync warning before normal logout. Public metadata can remain. An initial page load has no previous account in memory, so a same-account pending queue survives reload. Browser storage clearing/incognito/browser eviction can still remove local recovery data.

## Ranking choices and tradeoffs

Implemented: verified admin scans all three source collections once in pages of 100, combines complete scanned rows using the existing rounded-average convention, and publishes Top 20. Student sees average, completed sets and publication time; their own current average comes from three private direct records. Ties use average descending, completed sets descending, total time ascending, UID ascending.

This avoids the mathematically incorrect shortcut of combining each source's Top 20. It also avoids a shared document written on every student submission. A multi-page admin scan is not an atomic read timestamp across the whole database; concurrent submissions can straddle scan boundaries. Publication is correct for the records observed, and its scan-start/publish time are recorded. Outside-Top-20 exact individual rank is not computed. Score integrity remains browser/practice trust.

Alternative: a trusted backend can grade private answer keys and maintain per-user combined aggregates, with an independently published shared Top 20. It improves freshness/integrity but adds function invocations, writes, operational work and billing requirements. Firebase Functions deployment requires Blaze. Do not simply deploy the stale functions/ directory; its schema and scoring model predate this frontend.

Rules bound student source-list queries to 100 documents for compatibility. This caps an individual query, not a malicious user's total traffic or ability to repeat pages. App Check, monitored quotas and trusted rate limits are separate defenses.

## Quota model — assumptions, not a capacity guarantee

Registered users are all accounts. DAU are people active during the day. Concurrent users are simultaneously connected sessions. This model estimates daily work; it does not establish a concurrent-connection latency SLA.

Current official Standard free quota: 50,000 document reads/day, 20,000 writes/day, 20,000 deletes/day and 1 GiB stored data. Costs also depend on index-entry reads, listener behavior, rule-dependent reads and bandwidth. Sources: [quotas](https://firebase.google.com/docs/firestore/quotas), [billing](https://firebase.google.com/docs/firestore/pricing).

### Input scenarios

| Assumption per DAU/day | Light | Typical | Heavy |
|---|---:|---:|---:|
| Sessions plus cold refreshes | 1 + 0 | 1 + 0.2 | 2 + 1 |
| Average existing latest-result documents | 3 | 4 | 4 |
| Typical active notification matches (both targets total) | 2 | 2 | 2 |
| Official attempts | 0.5 | 1 | 2 |
| Cold ranking views | 0.2 | 0.2 | 1 |
| Security report flushes | 1 | 2 | 6 |
| Own profile listener updates from presence/login | 2 | 3 | 5 |
| Base daily Rules-read allowance | 8 | 8 | 12 |
| Transaction retry factor | 1.0 | 1.0 | 1.0 |

One cold bootstrap is modeled as 15 + existing-result-document-count reads: profile get/listener 2; security summary listener 1; policy listener 1; agreement 1; catalog 1; legacy-result existence probe 1; public reviews 6; notifications 2. Plans/referrals, all-history scans, extra/random bank pools and admin-only screens are not included in that student bootstrap.

One standard attempt budget is 26 reads: preparation 7; original result transaction 7; additional Rules-read allowance 12. These are explicit planning assumptions. A security flush adds 4 transaction reads + one summary-listener update = 5 before its share of Rules allowances. Cached/absent documents, query minimums and actual Rules caching can differ. Empty result/source queries incur minimum charges; the model includes a legacy probe and minimum admin source-page reads.

Daily read formula:

`DAU × [(sessions + refreshes) × (15 + resultDocs) + profileUpdates + 5 × securityReports + 26 × attempts + 4 × coldRankingViews + baseRulesAllowance] + adminReads`

Admin budget assumes one snapshot publication/day with about three source documents per active account plus modest bounded admin browsing: 2,000 reads/day for 500 DAU, 3,500 for 1,000 DAU. If all registered users, rather than only DAU, have source rankings, use their actual counts. Multiple publications multiply the scan cost.

### Estimated daily operations

| DAU | Light reads | Typical reads | Heavy reads | Typical writes* |
|---:|---:|---:|---:|---:|
| 500 | 25,400 | 37,300 | 82,000 | ~5,100 |
| 1,000 | 50,300 | 74,100 | 163,500 | ~10,100 |

*Writes assume one lastLogin update, two presence writes, two security reports × two documents, one standard attempt × three documents, plus about 100 admin writes/day. A third security proof write, agreement acceptance, bookmarks, referrals and extra attempts increase this. No deletes are scheduled automatically. Store actual review/bank payload bytes to evaluate the 1 GiB storage quota; indexes count too.

500 DAU below 30,000 reads/day is plausible under the **light** assumptions, not established for typical use. 1,000 DAU cannot be promised under the free quota with these assumptions. Heavy usage can exceed the read quota even at 500 DAU. Persistent login, bounded rankings, fewer unnecessary cold reloads and retiring old notifications help; removing legitimate access checks does not.

### Sensitivity and bandwidth

- Each additional matching notification document costs approximately one initial listener read per cold session, before updates/reconnect effects. At the maximum 40 matches, this is substantially higher than the modeled 2.
- A one-hour session with a security report every 2.2 seconds could generate roughly 1,600 reports. That scenario is outside the model and would exhaust Spark quickly. Client signal deduplication is not a hard adversarial budget control.
- A 300 KB bank × 500 users × 1 uncached attempt/day is about 150 MB/day of bank payload before protocol overhead. An 8 MB audio/image bundle per attempt adds about 4 GB/day from its media host. Media host bandwidth is separate from Firestore document-read count.
- Firebase SDK assets are remote and not bundled into the local gzip figures. Core Web Vitals must be tested with real network/CPU conditions and actual content.
- SDK counters are request diagnostics, not exact billing. Emulator coverage is authorization evidence, not a billing simulator. Verify real Usage graphs and adjust the assumptions before expanding enrollment.

## Operational rollout targets

Pilot with a small real staging cohort, then compare 7 days of Usage with the model. Record session/attempt counts without collecting question text or personal information in analytics. Investigate drift in retries, notification matches, random-pool banks and security flush counts. Keep a safety margin below quota; use an explicit plan upgrade decision instead of promising unlimited free traffic.
