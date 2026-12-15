# Jerrin Varghese — My Agent HQ (password-protected)

Website: **https://jerrin-v.github.io/my-agent-hq/** — a password-protected copy of My Agent HQ, an Oblivion-style token board of my Claude workspace: every block is a project, every row in it is a chat. The live version is a private claude.ai artifact.

## Latest publishes

The last 3 releases that went live, newest first. Updated by the **Publish site** workflow after each successful release; the hourly chat-sync snapshots are not listed.

<!-- latest-publishes:start -->
| Pushed | Change | Version | Commit |
| --- | --- | --- | --- |
| Tue 15 Dec 2026, 1:27:31 PM UAE<br><sub>Tue 15 Dec 2026, 9:27:31 AM UTC</sub> | Scale up on 2K/4K screens, pinned stacking, centre split 40/60 | v1.3.76 | [`1014dba`](https://github.com/jerrin-v/my-agent-hq/commit/1014dba749ece58a102381ab82e03a7f38fa1c63) |
| Tue 15 Dec 2026, 12:30:40 PM UAE<br><sub>Tue 15 Dec 2026, 8:30:40 AM UTC</sub> | Tokens estimate adds 365 D row, colour per window, roomier rows | v1.3.75 | [`a36737a`](https://github.com/jerrin-v/my-agent-hq/commit/a36737a597a02af972a43aeac4acb37ae5f1a7db) |
| Tue 15 Dec 2026, 11:06:22 AM UAE<br><sub>Tue 15 Dec 2026, 7:06:22 AM UTC</sub> | Tokens estimate as this-vs-before block bars; equal left stripes on clock and usage | v1.3.74 | [`b0241b5`](https://github.com/jerrin-v/my-agent-hq/commit/b0241b571c1ffb1a83659f90852ec36983fd2b04) |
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
