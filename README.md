# Jerrin Varghese — X Agents (password-protected)

Website: **https://jerrin-v.github.io/x-agents/** — a password-protected copy of X Agents, an Oblivion-style token board of my Claude workspace: every block is a project, every row in it is a chat. The live version is a private claude.ai artifact.

## Latest publishes

The last 3 releases that went live, newest first. Updated by the **Publish site** workflow after each successful release. Data updates come from the X Agents Sync extension through Firestore and make no commits.

<!-- latest-publishes:start -->
| Pushed | Change | Version | Commit |
| --- | --- | --- | --- |
| Sat 26 Dec 2026, 10:12:20 AM UAE<br><sub>Sat 26 Dec 2026, 6:12:20 AM UTC</sub> | The status dials in Block & Node sit closer together in their own cut panel; the floor frame steps round it | v1.4.10 | [`2e84ea2`](https://github.com/jerrin-v/x-agents/commit/2e84ea27eeb3c940b6e1fc99930b06879644f148) |
| Sat 26 Dec 2026, 9:47:23 AM UAE<br><sub>Sat 26 Dec 2026, 5:47:23 AM UTC</sub> | The agents box in Block & Node rotates Running, Today, 7 days, Total, with a hover card | v1.4.9 | [`264ca6b`](https://github.com/jerrin-v/x-agents/commit/264ca6be420ca62f98a5db1c442dc958a00bd946) |
| Sat 26 Dec 2026, 12:08:16 AM UAE<br><sub>Fri 25 Dec 2026, 8:08:16 PM UTC</sub> | DAILY ACTIVITY, WEEKLY PACE, chat names and 14-day charts from 2K up; denser token signal; hover and click on the new graphs | v1.4.8 | [`5d5ea9d`](https://github.com/jerrin-v/x-agents/commit/5d5ea9dbc2bf7bede73f13d20a4a2aed3eb86ce3) |
<!-- latest-publishes:end -->

## Extension: latest updates

**X Agents Sync**, the browser extension that feeds the site its live data. The last 3 versions, newest first (the top row is the current version). Updated by the **Extension log** workflow after each push of `extension/`; pushing the extension never republishes the site.

<!-- extension-updates:start -->
| Updated | Change | Version | Commit |
| --- | --- | --- | --- |
| Fri 25 Dec 2026, 10:24:38 PM UAE<br><sub>Fri 25 Dec 2026, 6:24:38 PM UTC</sub> | Counts running agents in working chats (switch), days start at local midnight | v1.0.23 | [`e2b8a12`](https://github.com/jerrin-v/x-agents/commit/e2b8a126adc6488fa397583794d4a51ba6bc5bff) |
| Fri 25 Dec 2026, 12:57:09 PM UAE<br><sub>Fri 25 Dec 2026, 8:57:09 AM UTC</sub> | Tells the site when a sync starts, and saves after every sync | v1.0.22 | [`2d5566d`](https://github.com/jerrin-v/x-agents/commit/2d5566d3c5e9eb17d21a9d548a25705903d63894) |
| Fri 25 Dec 2026, 12:30:43 PM UAE<br><sub>Fri 25 Dec 2026, 8:30:43 AM UTC</sub> | Guide updated, old folder names removed | v1.0.21 | [`a6ef9a4`](https://github.com/jerrin-v/x-agents/commit/a6ef9a46b366b7d322bb848861fc735b8f65b9fe) |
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
