# Dream Japan update — supplied script (19), style (23), index (23)

## Changes and compatibility

- Fixed AI/random/additional-set timer: virtual set IDs were incorrectly checked as original official set IDs and redirected to Plans after 500ms. AI free/premium/publication checks now match the bank catalog and Firestore enforcement. Existing device-binding checks remain.
- Published free AI sets work for signed-in active students, including expired members. Premium AI requires active premium; unpublished banks stay inaccessible to students. An inconsistent/missing catalog is not bypassed: admin should open Set and question management, edit and re-save the affected set under its existing ID and number. Save updates both permission catalog and bank atomically; do not recreate or renumber existing sets.
- Admin home shows eligible horizontal announcements. Center notifications remain hidden while editing the Admin panel.
- Expired premium is labeled Expired in Students.
- Expected logout security-write cancellation no longer produces a false Security sync failed message. Active-session security errors are still reported. Logout remains best effort for telemetry when offline; successful sign-out does not imply the final audit was uploaded.
- Random Mock Test now draws from accessible published December–January and October–November official banks, including additional official sets. Sections: 12 / 12 / 13 / 13; categories: 25 / 25 when available, otherwise available eligible questions fill the shortage. Insufficient unique questions produce an explicit message. Old Past-based random result/history formats remain supported. Source versions and selected-question hashes protect resume/review reconstruction against edits.
- Request approval records review only. Confirm payment & activate premium is a separate trusted admin action. That transaction activates premium, binds the requesting browser and issues qualifying referral credits once. No automatic cash transfer is performed.
- App & rewards uses collapsed cards. Set lists, notification management and feedback queues load on first open with a section Refresh button. Security owns the sole editable policy form; App & rewards links to it. Security history and recent block/alert lists remain click-to-load.
- Referral rewards includes View who invited whom, paginated 25 at a time; names and credit details read only when requested. Credit amount, disable and audited manual adjustment controls are preserved.
- Questions remain empty until Apply filters. Group/set changes clear results and require Apply again.
- Existing branding, configuration, accounts, premium expiry, saved results, agreement, audio/TTS, feedback, notification import/export, security policies and offline sign-in recovery are retained. No framework or paid backend was added.

## Files

Replace index.html, script.js and style.css together; publish the included complete firestore.rules. Keep manifest.webmanifest, sw.js, icons, firebase.json and firestore.indexes.json alongside them. The package includes known unchanged PWA/config assets for a complete upload. Keep any other existing production media, image/audio folders, CNAME and GitHub Pages workflow files from your repository; this update does not replace your media library or deployment workflow.

index.html retains your supplied dream-japan-mode=live setting and uses new script/style query versions to avoid stale online assets. Firebase project configuration is unchanged. No data migration, deletion or bulk update runs at startup.

## Safe testing and deployment

1. Back up the currently deployed website and Rules. Test this package in your separate GitHub repository. In that repository use <meta name="dream-japan-mode" content="read-only"> until reviewing the UI; switch only the test copy to live for a dedicated test account. Read-only preview intentionally blocks writes. Hosting in a different repository does not isolate the shared Firebase database.
2. Validate/publish the included Rules first. Their only change from the previously verified v6.5.1 Rules is preventing a student from replacing an approved request while its activationStatus is pending. Existing legitimate legacy approved/rejected resubmissions remain allowed; other Rules protections remain unchanged. New Rules also retain existing legacy client security/result paths.
3. Deploy the HTML, JS and CSS as one release with existing assets. Reload all admin tabs before processing payments. An OLD admin client still has its original instant-premium approval behavior because verified admin writes are trusted; do not mix old and new admin payment screens. Ordinary existing premium users need no migration.
4. In a dedicated test account check AI/free/paid/unpublished access, original tests, new random tests, question filters, notifications, requests and reward eligibility. All writes go to the shared project if you enable live mode. Never approve a real payment merely to test the new flow.
5. For a real verified payment: Approve request first, then Confirm payment & activate premium. Double activation is rejected by transaction state. Manual Grant Premium remains an explicit independent admin action and does not trigger referral purchase rewards. Existing/previous premium students do not receive retroactive buyer credits.
6. No NEW composite index is required by this release. Existing configured indexes must remain deployed. Invite relationships use a single-field inequality and matching order on referredBy, relying on normal automatic single-field indexes. If you previously exempted that field, re-enable its single-field index. Do not delete existing indexes.

## Rollback

Restore previous HTML/JS/CSS together and reload admin tabs. Do not delete users, banks, referral accounts, credit ledgers or request records. Restoring an old admin client restores that client's instant-approval behavior. The new additive pending activation fields can remain; finish any already-approved pending activation through the new admin version before rolling back. Prefer keeping these Rules because they protect approved pending requests and support older legitimate user operations. Rolling back the Rules removes that additional protection. Cache uses network-first shell requests; an offline installation can keep its previous shell until reconnecting.

## Remaining limits

Real Firebase accounts/data, GitHub hosting and physical Android/iPhone devices were not accessed or changed. Headless tests use fake Firebase; separate Rules tests use the official local Firestore emulator on a demo project. Browser gestures indicate risk and cannot reliably confirm every screenshot/screen recording. Static client automation runs while the app is active and connected; it cannot create trusted scheduled jobs while every client is closed. Scoring remains browser-based as in the existing architecture; Rules protect derived writes but cannot prove honest exam answers. Cached account identity preserves sign-in offline; cached premium/block state does not grant protected offline access. Full offline cold start is not guaranteed, including uncached Firebase CDN modules/media.
