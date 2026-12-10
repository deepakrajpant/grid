# Local validation, deployment and rollback

## Current state

No deployment has occurred. All modifications are in this new workspace copy. Original Downloads files and production documents were not modified. Browser fixtures block non-local requests; emulator tests use only `demo-dream-japan-rules`.

## Run locally

Use a static HTTP server with JavaScript and CSS MIME types. For example, with a standard Node/npm installation:

```powershell
npm install
npm run build
npx http-server dist -p 8080 -c-1
```

The source preserves the original Firebase project configuration and `dream-japan-mode=live`. A server started by the browser test harness injects fake Firebase and is safe for automated tests. For manual staging, change Firebase configuration to a dedicated test project, configure its auth domains/providers, and seed non-production content/accounts. Alternatively change the meta mode to `preview` to enforce the existing write guard, noting that this does not replace the Firebase config or prohibit reads. Rebuild after any source/config change. Never use a real student account for destructive staging tests.

## Validation commands

```powershell
node --test tests/*.test.mjs tests/firestore.test.cjs functions/test/*.test.js
node tests/browser-smoke.cjs
node tests/browser-advanced.cjs
node tests/build-browser.cjs
node tests/run-rules.cjs
```

Browser dependencies: Playwright plus Microsoft Edge. The test loader supports the bundled Codex runtime dependency and a normal local installation. Rules runner requires Java 21+ and the Firestore emulator JAR; set `JAVA_EXE` and `FIRESTORE_EMULATOR_JAR` if not using the existing sibling `.rules-qa` tools. It starts its own child on localhost:9191, runs the suite and stops the child. No ADC/service-account credentials are needed. Port 9191 must be unused.

The esbuild bootstrap provenance is in `tools/vendor/provenance.json`. It verifies the registry-published SHA-512 package integrity. On Windows this copy can build with the bundled native binary; on other platforms install the pinned devDependency with npm. `npm install` will create the platform-appropriate dependency lockfile; none was fabricated in this npm-less environment.

## Content/schema compatibility

- Existing users, premium expiry, published question IDs, source groups, result paths and media paths are unchanged.
- A question may now include an optional `format` map, for example `{"question":"html","A":"plain"}`. Missing fields use legacy-compatible auto mode. It remains ordinary admin-owned bank content.
- Existing checkpoints are read in the same shape; saved remaining time now caps refresh time. The active tab stores full question snapshot plus compact answer/audio/position state. Closing the tab/browser is outside the exam recovery guarantee.
- Outbox storage is new, versioned and local; it does not require a database migration. A newer already-saved attempt is not overwritten by an older pending attempt; retain/export that older attempt or remove it explicitly.
- The additive Firestore document `rankingSnapshots/combined` is admin-written. It holds at most 20 public ranking rows, scan start/publish timestamps, schema and source-read count. It is not written on student submission.
- No automatic serverAttempts/scoring migration is included. Existing optional functions are not a deployment target for this release.

## Before publishing

1. Back up the current deployed site and actual deployed rules/index configuration. The supplied rules file may differ from production; compare it before deployment.
2. Inventory existing production composite indexes. Add the supplied query indexes/exemptions without deleting unrelated production indexes. Firestore CLI may propose index deletion; inspect the plan before approving it.
3. Seed/test staging for free, paid, expired, blocked, unverified-admin and verified-admin users; verify actual audio/image URLs. The supplied audio/photos directories are empty. Do not overwrite an existing hosted media tree with these empty folders.
4. Check notification documents have `createdAt` before switching to the ordered query. Missing timestamps are excluded by orderBy. Make any required production data backfill an explicit reviewed operation. The UI shows the newest 20 active messages per target.
5. Run physical iPhone Safari/PWA and Android Chrome tests, including audio interruptions, two-play limits, background timer, storage failures, refresh and reconnect. Synthetic user-agent tests do not replace this.
6. Validate a quota pilot with actual Usage metrics. The report does not guarantee 500/1000 concurrent users or sub-30k reads for ordinary use.

## Publishing sequence — only after explicit release authorization

1. Deploy additive reviewed rules/indexes to the intended project; wait for indexes to finish building. Keep an old site copy ready.
2. Deploy the new static build to staging first. Publish an initial ranking snapshot with a verified test administrator. Confirm a student can read it and cannot publish it.
3. For production, coordinate frontend and rules rollout. The new snapshot path is denied by the old rules. If the UI arrives first, its ranking screen must be treated as temporarily unavailable; exam/result paths retain their existing schema. Announce a controlled release window or prepublish with a reviewed admin tool after rules rollout.
4. Upload **all files inside dist/** preserving directory structure. For existing GitHub/custom hosting, publish those files at the established base path. Do not upload tests, optional functions or native build tools as web content. Retain existing media and earlier hashed assets for at least the rollback window.
5. Optional Firebase Hosting configuration is separate in `firebase.hosting.json`; it sets immutable caching only for hashed assets and no-cache for HTML/sw.js. It does not enable Functions. Use the existing provider if staying on GitHub Pages.
6. Open Leaderboard as verified admin and choose **Publish current Top 20**. Repeat on an explicit cadence appropriate for quota and freshness. Students see publication time; no automatic schedule was created.
7. Verify own result saving, queued retry, permissions and actual billed usage after release.

Example deployment commands are intentionally not executed:

```powershell
firebase deploy --only firestore:rules,firestore:indexes --project YOUR_REVIEWED_PROJECT --config firebase.json
firebase deploy --only hosting --project YOUR_REVIEWED_PROJECT --config firebase.hosting.json
```

## Rollback

Restore the previous site files/HTML/service worker and retain their old hashed assets. Restore the backed-up rules only after confirming their authorization behavior; do not loosen rules to work around UI failures. Restore the actual previous index configuration if necessary, allowing rebuild time. The new snapshot document can remain unused; deleting it is unnecessary. No user/result migration has to be reversed.

Do not force-refresh active tests. The new worker waits until all tabs report idle before explicit activation. Older clients that do not implement the idle handshake defer that activation until they close. Keep pending attempts exported/synced before browser storage cleanup or logout. Rolling back cannot recover a tab checkpoint the browser has already evicted.
