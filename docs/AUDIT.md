# Audit and implementation evidence

Reviewed source: `C:\Users\ACER\Downloads\Info-main (13)\Info-main`. Review date: 2026-12-10, Asia/Kathmandu. User instructions govern the work; source comments and imported content were treated as data.

## Phase 1 — baseline

### Syntax checks

Original script.js and sw.js parsed successfully. The updated application and modules parse and the production bundle compiles with esbuild. No original Downloads files were edited.

### Existing test results

The supplied 23 tests had 12 passes and 11 failures. `tests/baseline.txt` preserves that output. All 11 failed during VM setup (`REPO_BASE is not defined`), before validating feature behavior. Its substring extraction captured unrelated audio/application code and its assertions referenced an obsolete result schema. This is an outdated/incomplete test harness, not evidence that eleven live features were broken.

The replacement `tests/firestore.test.cjs` extracts complete individual current transaction functions and verifies summary/review separation, atomic write ordering, repeated attempts, older attempts and blocked accounts. Rules authorization is validated separately in the real emulator; mocks are not considered authorization evidence. Legacy optional-function tests still pass but do not validate the active browser path.

### Console and network checks

Headless Edge tests serve the application with a local fake Firebase SDK and block non-local requests. The existing broad suite exercises login, agreement, random/AI/official tests, audio controls, membership, referrals, imports, notifications and security management. No uncaught browser exceptions were observed. This does not establish that the supplied production project has correct indexes, media URLs or settings.

### Route and listener inventory

Routes: login, signup, home, tests, sets, start, exam, result, review, profile, premium, practice, bookmarks, leaderboard, ai-tests, past-sets and admin. Admin tabs: overview, students, requests, questions, app/rewards, reports, settings and security.

Student-owned listeners: user profile, securityActivity summary, experience policy and two notification target queries (`all`, own UID). `securityStop()` and `resetExperienceSession()` remove them on auth/session replacement. The experience configuration now uses its first authoritative listener snapshot for bootstrap, rather than fetching and then listening separately. Admin policy listener is owned by the security panel; report/student lists load on explicit actions.

### Query and index inventory

`firestore.indexes.json` now describes notification target/active/date, question report status/date, legacy result set/date, payment UID/status, and admin directory/status/search/range-sort query variants. Source banks' large question arrays have indexing exemptions. Index deployment and production query validation remain separate release steps; the native emulator does not establish production composite-index availability.

### JS/CSS/media sizes

Original: index.html 2,217 bytes; script.js 405,573 bytes; style.css 96,088 bytes; sw.js 1,173 bytes. Icons were 63,453 and 362,963 bytes (PNG), plus a 484,132-byte SVG. The supplied `audio/` and `photos/` directories contained no files. Existing media URL fallback behavior is retained; external media was not fetched during fixture testing.

`tests/build-sizes.json` contains actual current bundle byte counts and local gzip estimates. These estimates are not measured HTTP transfer, LCP, INP or CLS. The old icon.svg is not part of shell precache. Broad admin code is still in the main legacy module; only ranking publication is lazy-loaded in this release.

### Cold, warm and refresh behavior

Focused browser instrumentation confirms a cold ranking load makes four SDK document requests (one shared snapshot plus three own rows), a second warm load makes no additional request, and neither issues source-collection scans. Rules/index charges are not included in SDK counters. A temporary profile-read failure during resume keeps the selected answer, shows recovery UI, and successfully resumes after retry. Pending results survive full reload and are removed only after successful cloud commit.

## Confirmed findings and dispositions

Original line references below refer to the supplied version; updated line references are recorded in `tests/source-inventory.json`.

| Finding and trigger | Original evidence | Change/status |
|---|---|---|
| Opening combined ranking scans every page of three collections | script.js:4817, sparkLoadLeaderboard | Replaced with shared publication + own rows. Full scan requires an explicit verified-admin action. |
| Saving an original result reads seven documents | script.js:2054–2060, writeLatestResults | Retained intentionally: current six-set aggregate/rules depend on these summaries. Replacing with trusted incremental aggregation requires a separate schema/security change. |
| Network failure deletes a saved exam | script.js:1793–1816 and resumeExtraExam | Checkpoint retained on failure with retry/export. Block/expiry also retains checkpoint while denying access. |
| Question/options display literal HTML | script.js:1116,1142,1246,1255 | Unified tree-rebuilding sanitizer and explicit per-field format map. HTML never enables interactive elements or URL attributes. |
| firebase.json references an absent indexes file | firebase.json:5 | Added query inventory, composites and bank indexing exemptions. Not deployed. |
| Config fetch/listener overlap | script.js:4681–4682 | Bootstrap uses first server listener result. Profile get/listener overlap is retained for predictable sign-in and live access revocation. |
| Repeated access reads/probes during preparation | assertExperienceAccess, ensureSetAccess, checkFreeAccess | In-flight deduplication and one-second preparation coalescing. Premium/access probes remain authoritative. No long-lived local authorization cache. |
| Unordered notification truncation | script.js:4685 | Newest active notifications ordered by createdAt; capped at 20 per target. Older active announcements beyond that window are not shown. Admin should retire old notices and use profile/policy channels for restrictions. |
| Security reports can be expensive under noisy activity | script.js:3929–3935 | Existing deduplication/batching, retry and rule throttles retained. No unconditional periodic reporting added. High event volume remains a quota risk. |
| Browser scoring and answer keys | buildSets, cloudResult, firestore.rules validLatestResult | Explicitly practice-only trust. Numeric/ownership rules do not prove that submitted answers were graded honestly. |
| Forced service-worker activation can interrupt releases | sw.js:4 | Waiting-worker lifecycle, all-tab idle acknowledgement, hashed build outputs. |
| Mobile text was very small | style.css mobile overrides | Readable shared styles, seven-width overflow tests, 200% root-text test and visual screenshots. Full WCAG audit remains open. |
| Monolithic source and stale functions | script.js + functions/ | Runtime utilities, enhancements and lazy ranking writer extracted; minified build added. Full admin extraction remains future work. |

## Feature inventory

| Area | Classification | Evidence/limits |
|---|---|---|
| Login/agreement, premium requests and admin activation | Implemented; fixture/emulator verified | Actual provider configuration and payment verification not exercised against production. |
| Official/AI/random/section tests and review | Implemented; fixture verified | Real bank completeness, media availability and educational quality unverified. |
| Same-tab refresh/recovery and pending submission | Improved; focused regressions pass | Closed-tab exam recovery intentionally unsupported; pending results persist until sync/sign-out. |
| File audio and Japanese TTS | Partially verified | Playback and limits use mocks; Japanese voice availability and physical iOS interruptions unverified. |
| Combined ranking | Implemented as admin publication | Scores are exact for the records scanned, but a multi-page scan is not a single point-in-time database snapshot. Publication can age until admin republishes. |
| Reports, referrals, feedback, notifications and security panels | Implemented; fixture/emulator verified | Browser gesture signals are not proof of screenshots or cheating. |
| Rich text, furigana, mistakes practice and bookmark search | Implemented; focused regressions pass | Explicit format map supported; arbitrary parentheses are unchanged. |
| Responsive layout and PWA | Partially verified | Edge viewport tests and worker unit tests; real installed iOS/Android testing remains open. |
| Trusted competitive scoring | Missing in active architecture | Optional backend phase; do not activate the stale functions folder without migration. |
| Spaced repetition, study plans and account deletion/export | Future features | Prioritized in ROADMAP.md; no placeholder product controls were added. |

## Verification limits

There was no production console access, production load test, live database migration, deployment or billing measurement. Core Web Vitals targets remain goals, not achieved claims. Test screenshots use fixture names/content. The production Firebase project identifier and existing content paths were preserved.
