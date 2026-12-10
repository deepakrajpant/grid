# Remaining work and future features

These are explicit remaining tasks, not completed claims. No placeholder product controls were added for them.

## Highest-priority release gates

| Work | Benefit | Complexity/cost | Dependency/status |
|---|---|---|---|
| Physical iPhone/Android audio, storage and PWA testing | Reliable real-device exam experience | Medium; device time, no inherent Firestore increase | Not performed in this environment |
| Production index/config/media validation | Prevents permission/query/media failures | Medium; staging accounts, reviewed data backfills | Production untouched; source audio/photos empty |
| Actual 7-day usage and web-vitals baseline | Valid capacity and speed decisions | Medium; narrow privacy-safe telemetry | Local bytes/request counts exist; real billing/LCP/INP/CLS not measured |
| Trusted competitive grading | Prevents client-forged high scores | High; private answer keys, server attempts, secure idempotent grader, monitoring, extra reads/writes | Optional Blaze/backend phase; existing client results remain practice estimates |
| Full admin module extraction | Reduces student parse/download work | Medium/high; explicit dependency boundaries and regressions | Current ranking publisher lazy-loads; broad legacy admin code remains in main bundle |

## Learning features after reliability rollout

| Feature | Student benefit | Reads/writes and privacy | Priority |
|---|---|---|---|
| Weak-topic practice | Focuses on recurring difficulty | Compute coarse sections from existing summaries; detailed topics require a new reviewed schema | High; existing section progress already available |
| Spaced repetition | Returns to forgotten material | Prefer UID-scoped local review schedule; optional one compact cloud progress document per day. Avoid writing on every card flip. Protect premium content on shared devices. | Medium |
| Daily study plan/goals | Helps consistent practice | Local preference first; optional sync on explicit save | Medium |
| Listening transcripts in review | Helps understand audio mistakes | Add admin-reviewed transcripts to versioned banks; avoid new per-play reads. Treat transcripts as answer content during exams. | High for content authors |
| Question-report status | Shows whether a reported error was addressed | Owner-readable status projection and bounded page; retain admin-only internal notes | Medium; needs Rules/schema tests |
| Question version history and restore | Prevents accidental content loss | Extra storage/admin writes for immutable revisions; explicit retention policy before storing whole large banks repeatedly | High for admin workflow |
| Full import dry-run/diff | Catches duplicates and accidental replacement | Client-side validation/preview; read old set only after explicit comparison. Current importer already validates and confirms replacement atomically. | Medium |
| Student account export/deletion | Gives privacy control | Requires explicit policy for payment/audit retention, Auth deletion and related documents. Avoid partial client-only deletion. | High; requires owner/legal retention decisions before implementation |
| Automated ranking maintenance | Fresher Top 20 without admin clicks | Trusted backend job; frequency multiplies read/write cost; do not rebuild all rankings per student | Optional paid phase |

## Current feature additions

The v6.7 implementation includes untimed mistake revision from the permission-checked result, local bookmark search, rich-text/furigana preview and export/retry controls for pending results. Existing progress, bookmarks, reports, premium, referrals, notifications, AI/past/random tests and admin features were reused.

## Anti-cheating and content limits

The browser cannot reliably prevent/detect every screenshot, recording or extraction of a downloaded question bank. A three-finger gesture, blur event, context menu or copy signal is not definitive cheating proof. Current policy defaults keep capture auto-block off unless an admin enables it; existing configured policies were preserved. Use proportionate warnings, explain the reason, provide an admin review/reset path and never erase test answers merely because a temporary restriction occurs.

Client-side access checks and SDK caching cannot revoke copies a user has already downloaded. A public CDN must not host premium banks under the assumption that an obscure URL makes them private. Firebase web configuration is public app configuration; Admin SDK credentials must never be embedded in frontend files.

AI-generated questions need human answer/explanation review, source/version labels and listening-quality checks before publication. Existing source labels should not imply an official JFT score or certification.
