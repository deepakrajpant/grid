# Verification performed locally

- JavaScript syntax: node --check passed.
- 48 Node regression tests passed: security thresholds, counters, policy editor/history, notification targeting/import/export, referral eligibility/credits, cache and ranking behavior.
- 42 headless Edge workflow checks passed: agreement, official/random/AI tests, resume/results, importer/editor, notification UI, feedback, audio/TTS mocks, referrals, admin cards/questions, security lists/history cleanup.
- 10 targeted headless checks passed: five-day premium AI timer, actual free AI with expired premium beyond timer ticks, hidden-panel read avoidance, one selected-bank read after Apply, Expired badge, inviter details, source-edit signature and logout security-write failure.
- 10 offline-session regression checks passed with simulated network failures and mocked Auth persistence, including retained login, reconnection and explicit logout.
- 64 official Firestore emulator checks passed, including compilation, allow/deny boundaries, legacy result/security writes, AI free/paid/draft access and pending activation owner protection. Compiler returned HTTP 200 with no issues.
- Total: 174 automated checks. No production project was touched.

## Code review

Reviewed changed selectors/IDs, event handlers, permission catalogs, payment request transitions, transaction read-before-write ordering, referral ledger idempotency, query pagination, lazy-load boundaries, preserved offline auth flow and backward-compatible random review reconstruction. New Rules change is narrowly scoped; no open staging permissions were added.

## Manual verification still required before main deployment

- Real test-account login, existing account/premium/browser binding, agreement update and actual logout on your test host.
- Actual Firebase project access/indexes, including admin horizontal cards and targeted/scheduled/disabled notifications.
- AI paid with five days remaining, free without premium and unpublished visibility; both original categories, random 50 questions, section practice and real results/review.
- Approve alone leaves premium untouched; verified activation then grants premium and only qualifying first-purchase credits once. Inspect inviter relationship and reward ledger. Existing premium/manual grants must not gain buyer rewards.
- Set/question management, Apply filters, JSON import/export and stable IDs; policy same-version save, thresholds, restriction expiry and manual unblock.
- Android/iPhone real audio files, Japanese voices/TTS, gesture false positives, standalone/install behavior and slow/offline network.
- Public review approval/hide, leaderboard and normal old-client student behavior against the shared project.

Physical-device playback, actual screenshot detection, real payment verification and production hosting are not claimed as tested. Browser tests use mocked Firebase, Audio and speech; emulator tests validate Rules independently. See tests JSON reports for exact checks.
