#!/usr/bin/env python3
"""Rewrites the "Extension: latest updates" table in README.md from this repo's history.

Run by the Extension log workflow after every push that changes extension/; it can also be run by hand.
The table sits between these markers:

    <!-- extension-updates:start -->
    <!-- extension-updates:end -->

It lists the newest 3 commits on main that changed extension/: when each was made (UAE time and UTC),
what changed (the first line of the commit, without its "v1.0.12: " prefix), the extension's version at that
commit (the "Version:" line of extension/BUILD.txt, since the extension itself is sealed) and the commit.
While there are fewer than 3, the versions from before the move (kept in the private repo jerrin-v/other)
fill the table. Commits that only save README tables are left out. Running it twice changes nothing.
"""
import datetime, os, re, subprocess

KEEP = 3
START, END = '<!-- extension-updates:start -->', '<!-- extension-updates:end -->'
SKIP = ('README: latest',)
UAE = datetime.timezone(datetime.timedelta(hours=4), 'UAE')
REPO = os.environ.get('GITHUB_REPOSITORY', 'jerrin-v/x-agents')
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
readme = os.path.join(root, 'README.md')
git = lambda *a: subprocess.check_output(['git', '-C', root, *a], text=True, stderr=subprocess.DEVNULL).strip()
DAYS, MONTHS = 'Mon Tue Wed Thu Fri Sat Sun'.split(), 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()
fmt = lambda d: f'{DAYS[d.weekday()]} {d.day:02d} {MONTHS[d.month - 1]} {d.year}, {(d.hour + 11) % 12 + 1}:{d.minute:02d}:{d.second:02d} {"AM" if d.hour < 12 else "PM"}'

# Versions from before the move to this repo (their commits are in the private repo jerrin-v/other).
EARLIER = [
    ('2026-12-22T12:30:10+00:00', "SYNC NOW — watch the site's sync requests and sync at once; add meta.nextCheck", 'v1.0.12', 'b2a26ce'),
    ('2026-12-18T11:31:38+00:00', 'Chats and projects whose name ends with //hide never sync to the site', 'v1.0.11', 'b0ca6bc'),
    ('2026-12-17T12:31:04+00:00', 'Added the user guide (PDF)', 'v1.0.10', '6b6d658'),
]


def version_at(sha):
    try: m = re.search(r'^Version:\s*(\S+)', git('show', f'{sha}:extension/BUILD.txt'), re.M)
    except subprocess.CalledProcessError: m = None
    return 'v' + m[1] if m else ''


def row(when, change, version, commit):
    when = datetime.datetime.fromisoformat(when)
    return (f'| {fmt(when.astimezone(UAE))} UAE<br><sub>{fmt(when.astimezone(datetime.timezone.utc))} UTC</sub> '
            f'| {change.replace("|", chr(92) + "|")} | {version} | {commit} |')


rows = []
try: log = git('log', '--first-parent', '-n', '60', '--format=%H%x09%cI%x09%s', 'HEAD', '--', 'extension')
except subprocess.CalledProcessError: log = ''
for line in log.splitlines():
    sha, when, subject = line.split('\t', 2)
    if subject.startswith(SKIP): continue
    rows.append(row(when, re.sub(r'^v\d+(?:\.\d+)+: *', '', subject), version_at(sha), f'[`{sha[:7]}`](https://github.com/{REPO}/commit/{sha})'))
    if len(rows) == KEEP: break
for when, change, version, sha in EARLIER:
    if len(rows) == KEEP: break
    rows.append(row(when, change, version, f'`{sha}` (jerrin-v/other)'))

table = '\n'.join(['| Updated | Change | Version | Commit |', '| --- | --- | --- | --- |'] + rows)
text = open(readme, encoding='utf-8').read()
if START not in text or END not in text:
    print('README.md has no extension-updates markers; nothing to do.'); raise SystemExit(0)
a, b = text.index(START) + len(START), text.index(END)
new = text[:a] + '\n' + table + '\n' + text[b:]
cur = re.search(r'Extension: \*\*v[\d.]+\*\*', new)
if rows and cur: new = new.replace(cur[0], 'Extension: **' + rows[0].split(' | ')[2] + '**')
if new == text: print('Extension updates already up to date.'); raise SystemExit(0)
open(readme, 'w', encoding='utf-8').write(new)
print('Rebuilt the extension table.')
