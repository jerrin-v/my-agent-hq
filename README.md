# Jerrin Varghese — My Agent HQ (password-protected)

Website: **https://jerrin-v.github.io/my-agent-hq/** — a password-protected copy of My Agent HQ, an Oblivion-style token board of my Claude workspace: every block is a project, every row in it is a chat. The live version is a private claude.ai artifact.

## Latest publishes

The last 3 releases that went live, newest first. Updated by the **Publish site** workflow after each successful release; the hourly chat-sync snapshots are not listed.

<!-- latest-publishes:start -->
| Pushed | Change | Version | Commit |
| --- | --- | --- | --- |
| Mon 30 Nov 2026, 12:30:39 PM UAE<br><sub>Mon 30 Nov 2026, 8:30:39 AM UTC</sub> | Smaller 7-day token tag, tighter block cards | v1.3.23 | [`1a5ff00`](https://github.com/jerrin-v/my-agent-hq/commit/1a5ff006e51aeec29810947264f761c69de2ac4e) |
| Mon 30 Nov 2026, 9:38:26 AM UAE<br><sub>Mon 30 Nov 2026, 5:38:26 AM UTC</sub> | Smaller block names and sub-lines, 3-column tablet layout | v1.3.19 | [`a49c266`](https://github.com/jerrin-v/my-agent-hq/commit/a49c266b34c69b5dd16aa9af66f7ec8cd6a765b1) |
| Mon 30 Nov 2026, 9:21:43 AM UAE<br><sub>Mon 30 Nov 2026, 5:21:43 AM UTC</sub> | Barlow font everywhere, username + password sign-in | v1.3.13 | [`893b6a5`](https://github.com/jerrin-v/my-agent-hq/commit/893b6a59dc85823c528a95bb3ff1213cc45b351c) |
<!-- latest-publishes:end -->

## Full backup — works without claude.ai

- `backup/claude-hq.html.age` — the page, exactly as published on claude.ai, sealed.
- `backup/roster.json.age` — the snapshot (blocks, chats, activity and token estimates), sealed. The hourly chat sync replaces it after every run.
- `backup/claude-hq-v1.2.32-hud.html.age` — **safe backup of v1.2.32**, sealed: the last version with the 2D HUD (Block and Node views) next to the Grid view. Kept as a restore point; from v1.2.33 the site is the Grid view only.
- `backup/claude-hq-v1.0.2.html.age` — the older v1.0.2 (Oblivion) page, sealed, published at `/versions/v1.0.2-oblivion.html`.
- `backup/BUILD.txt` — which version and which sync each file holds, and when it was packed.
- `keys/backup-recipient.txt` — the public key the backup is sealed with. It can't open anything.
- `tools/` and `.github/workflows/publish.yml` — the sign-in page and the tools that seal, lock and publish the site.
- Design updates are packed and pushed when I approve them; the version shows at the bottom of the sign-in page.

Note: the fonts load from Google Fonts.
