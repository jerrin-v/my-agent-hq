# Jerrin Varghese — X Agents (password-protected)

Website: **https://jerrin-v.github.io/x-agents/** — a password-protected copy of X Agents, an Oblivion-style token board of my Claude workspace: every block is a project, every row in it is a chat. The live version is a private claude.ai artifact.

## Latest publishes

The last 3 releases that went live, newest first. Updated by the **Publish site** workflow after each successful release. Data updates come from the X Agents Sync extension through Firestore and make no commits.

<!-- latest-publishes:start -->
| Pushed | Change | Version | Commit |
| --- | --- | --- | --- |
| Fri 25 Dec 2026, 12:29:44 PM UAE<br><sub>Fri 25 Dec 2026, 8:29:44 AM UTC</sub> | Last old names removed, also on the old v1.0.2 page | v1.4.3 | [`31515fb`](https://github.com/jerrin-v/x-agents/commit/31515fb8679e2bd749784d0122945ba127c1a2cd) |
| Fri 25 Dec 2026, 11:36:19 AM UAE<br><sub>Fri 25 Dec 2026, 7:36:19 AM UTC</sub> | New name, X Agents, across the site and the sign-in page | v1.4.2 | [`298e275`](https://github.com/jerrin-v/x-agents/commit/298e275ed4011f5269342ec5ff5507ccbb8ea17c) |
| Thu 24 Dec 2026, 3:46:53 PM UAE<br><sub>Thu 24 Dec 2026, 11:46:53 AM UTC</sub> | AGENTS section pinned to the bottom line | v1.4.1 | [`f80a978`](https://github.com/jerrin-v/x-agents/commit/f80a97862bdac5db4b264267db9f83ee198fd373) |
<!-- latest-publishes:end -->

## Extension: latest updates

**X Agents Sync**, the browser extension that feeds the site its live data. The last 3 versions, newest first (the top row is the current version). Updated by the **Extension log** workflow after each push of `extension/`; pushing the extension never republishes the site.

<!-- extension-updates:start -->
| Updated | Change | Version | Commit |
| --- | --- | --- | --- |
| Fri 25 Dec 2026, 12:00:39 PM UAE<br><sub>Fri 25 Dec 2026, 8:00:39 AM UTC</sub> | Reads the site at its new address, x-agents; guide updated | v1.0.20 | [`ea37e86`](https://github.com/jerrin-v/x-agents/commit/ea37e860dde311e22194715471215c342760ba07) |
| Fri 25 Dec 2026, 11:37:11 AM UAE<br><sub>Fri 25 Dec 2026, 7:37:11 AM UTC</sub> | New name, X Agents Sync | v1.0.18 | [`92bc97a`](https://github.com/jerrin-v/x-agents/commit/92bc97ab06dea147014be05e2730076355ac8332) |
| Thu 24 Dec 2026, 1:40:48 PM UAE<br><sub>Thu 24 Dec 2026, 9:40:48 AM UTC</sub> | Sync now restarts the timer from the full interval, and always saves a fresh snapshot | v1.0.17 | [`1cc8184`](https://github.com/jerrin-v/x-agents/commit/1cc8184fba978211579b3c012b8dac802fe69e03) |
<!-- extension-updates:end -->

- `extension/x-agents-sync.zip.age`: the whole extension (code, `seed.json`, icons, user guide PDF), sealed with the same public key as the site's backup (`keys/backup-recipient.txt`). It opens only with my key.
- `extension/BUILD.txt`: its version, when it was packed, and a SHA-256 fingerprint of each file inside, so a Mac's plugin folder can be checked against it without unsealing.
- Versions up to v1.0.12 were first kept in my private repo `jerrin-v/other`; they moved here on 22 Dec 2026.

## Live data (since 17 Dec 2026)

- The **X Agents Sync** browser extension on my Macs (sealed in `extension/`) reads my Claude projects, chats and usage on a timer (every 15 minutes, or at once when SYNC NOW is pressed on the site) and saves an encrypted snapshot to Firebase Firestore (project `agent-hq-f0082`, doc `snapshots/roster`). The site reads it from there, so data updates make **no git commits**.
- The extension can only lock the snapshot (public key, published as `snapshot-key.json`). The key that unlocks it is built into the site from the `SITE_BACKUP_KEY` secret and only opens after sign-in.
- If Firestore can't be reached, the site shows the snapshot published with it (`backup/roster.json.age`).
- Settings: `tools/live.json`. Code: `tools/encrypt-site.mjs` and `tools/gate.html`.

## Stable restore point

The last stable version before live data is kept, untouched, in git:

- Branch **[`stable/before-live-data`](https://github.com/jerrin-v/x-agents/tree/stable/before-live-data)** → commit [`0966a6d`](https://github.com/jerrin-v/x-agents/commit/0966a6d) (v1.3.77, snapshot of 16 Dec 2026 12:24 UTC, data from the hourly sync, before Firestore).
- To go back: revert the live-data commits on `main`, or reset `main` to that branch's commit and push. The **Publish site** workflow then republishes it. (Or ask Claude in the X Agents project to restore it.)

## Full backup — works without claude.ai

- `backup/claude-hq.html.age` — the page, exactly as published on claude.ai, sealed.
- `backup/roster.json.age` — the snapshot (blocks, chats, activity and token estimates), sealed. Since 17 Dec 2026 the live snapshot is in Firestore (see Live data); this file is the fallback.
- `backup/claude-hq-v1.2.32-hud.html.age` — **safe backup of v1.2.32**, sealed: the last version with the 2D HUD (Block and Node views) next to the Grid view. Kept as a restore point; from v1.2.33 the site is the Grid view only.
- `backup/claude-hq-v1.0.2.html.age` — the older v1.0.2 (Oblivion) page, sealed, published at `/versions/v1.0.2-oblivion.html`.
- `backup/BUILD.txt` — which version and which sync each file holds, and when it was packed.
- `keys/backup-recipient.txt` — the public key the backup is sealed with. It can't open anything.
- `tools/` and `.github/workflows/publish.yml` — the sign-in page and the tools that seal, lock and publish the site.
- Design updates are packed and pushed when I approve them; the version shows at the bottom of the sign-in page.

Note: the fonts load from Google Fonts.
