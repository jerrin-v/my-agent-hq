# Jerrin Varghese — My Agent HQ (password-protected)

Website: **https://jerrin-v.github.io/my-agent-hq/** — a password-protected copy of My Agent HQ, an Oblivion-style token board of my Claude workspace: every block is a project, every row in it is a chat. The live version is a private claude.ai artifact.

## Latest publishes

The last 3 releases that went live, newest first. Updated by the **Publish site** workflow after each successful release. Data updates come from the Agent HQ Sync extension through Firestore and make no commits.

<!-- latest-publishes:start -->
| Pushed | Change | Version | Commit |
| --- | --- | --- | --- |
| Sat 19 Dec 2026, 9:52:08 AM UAE<br><sub>Sat 19 Dec 2026, 5:52:08 AM UTC</sub> | Chats Used and System Monitor always pinned to the bottom line in the column layout | v1.3.83 | [`504ad0b`](https://github.com/jerrin-v/my-agent-hq/commit/504ad0b36623c99a39e252b3817247af86706855) |
| Sat 19 Dec 2026, 9:44:32 AM UAE<br><sub>Sat 19 Dec 2026, 5:44:32 AM UTC</sub> | Chats Used and System Monitor pinned to the bottom in the column layout | v1.3.82 | [`091a6bb`](https://github.com/jerrin-v/my-agent-hq/commit/091a6bb9087fa97987817182f58ec53d110df385) |
| Fri 18 Dec 2026, 10:54:04 AM UAE<br><sub>Fri 18 Dec 2026, 6:54:04 AM UTC</sub> | Hide blocks/chats for presenting (HUD + Block & Node), Block & Node scaling and small-window fixes | v1.3.81 | [`c981aff`](https://github.com/jerrin-v/my-agent-hq/commit/c981affe14a8b9e894bd36ad19e047f7b58d6472) |
<!-- latest-publishes:end -->

## Live data (since 17 Dec 2026)

- The **Agent HQ Sync** browser extension on my Mac reads my Claude projects, chats and usage every minute and saves an encrypted snapshot to Firebase Firestore (project `agent-hq-f0082`, doc `snapshots/roster`). The site reads it from there, so data updates make **no git commits**.
- The extension can only lock the snapshot (public key, published as `snapshot-key.json`). The key that unlocks it is built into the site from the `SITE_BACKUP_KEY` secret and only opens after sign-in.
- If Firestore can't be reached, the site shows the snapshot published with it (`backup/roster.json.age`).
- Settings: `tools/live.json`. Code: `tools/encrypt-site.mjs` and `tools/gate.html`.

## Stable restore point

The last stable version before live data is kept, untouched, in git:

- Branch **[`stable/before-live-data`](https://github.com/jerrin-v/my-agent-hq/tree/stable/before-live-data)** → commit [`0966a6d`](https://github.com/jerrin-v/my-agent-hq/commit/0966a6d) (My Agent HQ v1.3.77, snapshot of 16 Dec 2026 12:24 UTC, data from the hourly sync, before Firestore).
- To go back: revert the live-data commits on `main`, or reset `main` to that branch's commit and push. The **Publish site** workflow then republishes it. (Or ask Claude in the My Agent HQ project to restore it.)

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
