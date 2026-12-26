// Builds the password-protected GitHub Pages copy of X Agents.
//
//   SITE_USERS=… node tools/encrypt-site.mjs <unlocked-backup-dir> <output-dir>
//
// <unlocked-backup-dir> holds claude-hq.html (the page), roster.json (the snapshot) and, optionally,
// claude-hq-v1.0.2.html (the old Oblivion page). Each page is wrapped into a full document and encrypted with
// AES-256-GCM; roster.json becomes roster.json.enc.
// Sign-in (since 30 Nov 2026): SITE_USERS holds one or more "username:password" pairs (one per line, or comma
// separated; usernames are not case-sensitive, passwords are; each password at least 8 characters). One content key
// encrypts everything; it is derived from all the pairs (PBKDF2-SHA256), so it stays the same between builds and
// people stay signed in. For each user that key is wrapped with a key derived from "username + password"
// (PBKDF2-SHA256, 600 000 rounds, salt fixed per pair). No usernames are stored in the page.
// Fallback: without SITE_USERS, the old single SITE_PASSWORD (6-digit code or 8+ characters) still works.
// Live data (since 17 Dec 2026): the Chrome extension writes the snapshot, encrypted, to one Firestore doc (tools/live.json),
// and the unlocked page reads it from there (falling back to roster.json.enc). The extension encrypts with a public key
// (ECDH P-256); its private key is derived from SITE_BACKUP_KEY (HKDF, so the backup key itself is never exposed), wrapped
// with the content key and put in the page, so only signed-in viewers can open the snapshot. The public key is published
// as snapshot-key.json for the extension. Without SITE_BACKUP_KEY the site is built as before, without live data.
// Secrets are read from the environment only and are never printed or written to disk.
import { createCipheriv, createECDH, createHash, hkdfSync, pbkdf2Sync, randomBytes } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const [src, out] = process.argv.slice(2);
const pw = process.env.SITE_PASSWORD || '';
if (!src || !out) { console.error('usage: node tools/encrypt-site.mjs <unlocked-backup-dir> <output-dir>'); process.exit(2); }
const users = (process.env.SITE_USERS || '').split(/[\r\n,]+/).map(s => s.trim()).filter(Boolean).map(s => {
  const i = s.indexOf(':'); return i > 0 ? [s.slice(0, i).trim().toLowerCase(), s.slice(i + 1)] : null; });
if (users.some(u => !u || !u[0] || u[1].length < 8)) { console.error('SITE_USERS: every entry must be username:password, with a password of at least 8 characters.'); process.exit(1); }
const userMode = users.length > 0;
const codeMode = !userMode && /^\d{6}$/.test(pw);
if (!userMode && !codeMode && pw.length < 8) { console.error('Set SITE_USERS (username:password), or SITE_PASSWORD (6-digit code or 8+ characters).'); process.exit(1); }
for (const f of ['claude-hq.html', 'roster.json']) if (!existsSync(join(src, f))) { console.error(`The backup has no ${f}.`); process.exit(1); }

const ITER = 600000;
const sha = s => createHash('sha256').update(s).digest();
let salt, key, slots = null;
if (userMode) {
  // content key: stable while the user list is unchanged
  const all = users.map(([u, p]) => u + '\n' + p).sort().join('\u0000');
  key = pbkdf2Sync(all, sha('claude-hq content key v1'), ITER, 32, 'sha256');
  salt = sha('claude-hq session id v1\u0000' + key.toString('base64')).subarray(0, 16);   // session id only, not secret-bearing
  slots = users.map(([u, p]) => { const c = u + '\n' + p, s = sha('claude-hq site salt v1\u0000' + c).subarray(0, 16);
    const kek = pbkdf2Sync(c, s, ITER, 32, 'sha256'), iv = randomBytes(12), ci = createCipheriv('aes-256-gcm', kek, iv);
    return Buffer.concat([iv, ci.update(key), ci.final(), ci.getAuthTag()]).toString('base64'); })
    .sort(() => Math.random() - .5);
} else {
  salt = sha('claude-hq site salt v1\u0000' + pw).subarray(0, 16);
  key = pbkdf2Sync(pw, salt, ITER, 32, 'sha256');
}
const enc = buf => { const iv = randomBytes(12); const c = createCipheriv('aes-256-gcm', key, iv); const ct = Buffer.concat([c.update(buf), c.final()]); return Buffer.concat([iv, ct, c.getAuthTag()]); };

// Snapshot key pair (stable while SITE_BACKUP_KEY is unchanged)
const N256 = BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551');
const b64u = b => Buffer.from(b).toString('base64url');
let live = null;
const liveCfgPath = new URL('./live.json', import.meta.url);
if (process.env.SITE_BACKUP_KEY && existsSync(liveCfgPath)) {
  const cfg = JSON.parse(readFileSync(liveCfgPath, 'utf8'));
  for (let i = 0; i < 32 && !live; i++) {
    const d = Buffer.from(hkdfSync('sha256', process.env.SITE_BACKUP_KEY.trim(), 'agent-hq live', 'snapshot key v1/' + i, 32));
    const n = BigInt('0x' + d.toString('hex')); if (n === 0n || n >= N256) continue;
    const ec = createECDH('prime256v1'); ec.setPrivateKey(d); const pub = ec.getPublicKey();
    live = { cfg, pub, jwk: { kty: 'EC', crv: 'P-256', x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33, 65)), d: b64u(d), ext: true } };
  }
  if (!live) { console.error('Could not derive the snapshot key.'); process.exit(1); }
}

const gate = readFileSync(new URL('./gate.html', import.meta.url), 'utf8');
if (!gate.includes('/*PAYLOAD*/')) { console.error('tools/gate.html has no /*PAYLOAD*/ slot.'); process.exit(1); }
const built = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const wrap = fragment => ['<!doctype html>', '<html lang="en">', '<head>', '<meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
  '<meta name="robots" content="noindex,nofollow">',
  '<style>html,body{margin:0;height:100%;background:#04060A}img{max-width:100%}[hidden]{display:none!important}</style>',
  '</head>', '<body>', fragment, '</body>', '</html>', ''].join('\n');

rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
const pages = [['claude-hq.html', 'index.html', null], ['claude-hq-v1.0.2.html', 'versions/v1.0.2-oblivion.html', 'v1.0.2']];
// Icons are real files (tools/icons), so browsers can keep them for bookmarks; the pages carry one inside the page for claude.ai.
const ICON = /<link rel="icon" href="data:[^"]*">/;
const icons = up => `<link rel="icon" type="image/png" sizes="32x32" href="${up}icon-32.png">\n<link rel="icon" type="image/png" sizes="192x192" href="${up}icon-192.png">\n<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">`;
if (!ICON.test(gate)) { console.error('tools/gate.html has no icon link.'); process.exit(1); }
cpSync(new URL('./icons/', import.meta.url), out, { recursive: true });
let n = 0, version = '';
for (const [from, to, fixedVer] of pages) {
  if (!existsSync(join(src, from))) continue;
  const up = '../'.repeat(to.split('/').length - 1), fragment = readFileSync(join(src, from), 'utf8').replace(ICON, icons(up));
  const ver = fixedVer || (fragment.match(/<span class="ver">(v[\d.]+)<\/span>/) || [])[1] || '';
  if (!fixedVer) version = ver;
  const payload = { s: salt.toString('base64'), i: ITER, d: enc(Buffer.from(wrap(fragment))).toString('base64'), m: userMode ? 'user' : codeMode ? 'code' : 'password', ...(slots ? { k: slots } : {}), v: ver, t: built,
    ...(live && !fixedVer ? { q: enc(Buffer.from(JSON.stringify(live.jwk))).toString('base64'),
      f: `https://firestore.googleapis.com/v1/projects/${live.cfg.projectId}/databases/(default)/documents/${live.cfg.doc}?key=${live.cfg.apiKey}` } : {}) };
  mkdirSync(dirname(join(out, to)), { recursive: true });
  writeFileSync(join(out, to), gate.replace(ICON, icons(up)).replace('/*PAYLOAD*/', () => JSON.stringify(payload).replace(/</g, '\\u003c')));
  n++;
}
writeFileSync(join(out, 'roster.json.enc'), enc(readFileSync(join(src, 'roster.json'))));

if (live) writeFileSync(join(out, 'snapshot-key.json'), JSON.stringify({ v: 1, alg: 'ECDH-P256+HKDF-SHA256+AES-256-GCM', pub: live.pub.toString('base64'),
  projectId: live.cfg.projectId, apiKey: live.cfg.apiKey, doc: live.cfg.doc }, null, 2) + '\n');

// Pages extras: no Jekyll processing, no search indexing.
writeFileSync(join(out, '.nojekyll'), '');
writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
console.log(`Encrypted ${n} page(s) (${version || 'no version'}) and the roster into ${out} · sign-in: ${userMode ? users.length + ' user(s)' : codeMode ? 'keypad' : 'password'} · live data: ${live ? 'on' : 'off'}`);
