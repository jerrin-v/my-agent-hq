# Jerrin Varghese — My Agent HQ (password-protected)

Website: **https://jerrin-v.github.io/my-agent-hq/** — a password-protected copy of My Agent HQ, an Oblivion-style token board of my Claude workspace: every block is a project, every row in it is a chat. The live version is a private claude.ai artifact.

## Latest publishes

The last 3 releases that went live, newest first. Updated by the **Publish site** workflow after each successful release; the hourly chat-sync snapshots are not listed.

<!-- latest-publishes:start -->
| Pushed | Change | Version | Commit |
| --- | --- | --- | --- |
| Mon 14 Dec 2026, 2:28:52 PM UAE<br><sub>Mon 14 Dec 2026, 10:28:52 AM UTC</sub> | Local time tops the left column, weekday graph removed, agent counts get status tick bars; System Monitor in Top Chats style (v1.3.64) | v1.3.65 | [`83c8e8c`](https://github.com/jerrin-v/my-agent-hq/commit/83c8e8c716c4d460f7232bb5903ecf0f88f65802) |
| Sat 12 Dec 2026, 4:18:39 PM UAE<br><sub>Sat 12 Dec 2026, 12:18:39 PM UTC</sub> | Brighter block clock, AM after the time, 16 px bold date | v1.3.63 | [`6dca917`](https://github.com/jerrin-v/my-agent-hq/commit/6dca917f1fbf4d2daf710d6647a105fdb03944ce) |
| Sat 12 Dec 2026, 3:35:00 PM UAE<br><sub>Sat 12 Dec 2026, 11:35:00 AM UTC</sub> | Today marker, tick funnel with 28 px values, block clock, Medium clock digits | v1.3.59 | [`b3f7a84`](https://github.com/jerrin-v/my-agent-hq/commit/b3f7a84efb5fcf8628c170c615c7a594d13afcef) |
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
