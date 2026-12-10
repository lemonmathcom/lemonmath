#!/usr/bin/env python3
"""Merge one lam-sach-kho run's results into the latest main (used by .github/workflows/lam-sach-kho.yml).

  python3 tools/kho/gop_ket_qua.py <folder with the run's clean/hold/go json> <commit the run started from>

The run reads data/library-dropbox-{clean,hold,go}.json at the commit it started from and rewrites them.
Meanwhile someone may have changed main (removed files from the library, emptied the hold list, ...), and a
plain `git pull --rebase` then stops on a conflict and the run's work is lost. Instead the workflow resets to
the latest main and this script applies only what the run itself changed, against the commit it started from:
  - clean, hold: entries the run added or changed are copied, if the file is still in the library;
    entries the run removed are removed;
  - go: rows whose content the run changed (da_xoa) are copied over the row with the same path.
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'data'
MAPS = ('library-dropbox-clean.json', 'library-dropbox-hold.json')
GO = 'library-dropbox-go.json'


def at(base, name, default):
    r = subprocess.run(['git', 'show', f'{base}:data/{name}'], cwd=ROOT, capture_output=True, text=True)
    return json.loads(r.stdout) if r.returncode == 0 else default


def save_map(name, d):
    body = ',\n'.join(json.dumps(k, ensure_ascii=False) + ': ' + json.dumps(v, ensure_ascii=False)
                      for k, v in sorted(d.items()))
    (DATA / name).write_text('{\n' + body + '\n}\n', 'utf-8')


def main(run_dir, base):
    run_dir = Path(run_dir)
    library = {p for p, _ in json.loads((DATA / 'library-dropbox.json').read_text('utf-8'))}
    for name in MAPS:
        if not (run_dir / name).exists():
            continue
        old, run = at(base, name, {}), json.loads((run_dir / name).read_text('utf-8'))
        cur = json.loads((DATA / name).read_text('utf-8')) if (DATA / name).exists() else {}
        added = removed = 0
        for k, v in run.items():
            if old.get(k) != v and k in library:
                cur[k] = v
                added += 1
        for k in old.keys() - run.keys():
            removed += cur.pop(k, None) is not None
        for k in [k for k in cur if k not in library]:   # removed from the library meanwhile
            del cur[k]
        save_map(name, cur)
        print(f'{name}: +{added} -{removed}')
    if (run_dir / GO).exists():
        old = {r['path']: r for r in at(base, GO, {'go': []})['go']}
        run = json.loads((run_dir / GO).read_text('utf-8'))
        cur = json.loads((DATA / GO).read_text('utf-8'))
        changed = {r['path']: r for r in run['go'] if old.get(r['path']) != r}
        n = 0
        for i, r in enumerate(cur['go']):
            if r['path'] in changed and changed[r['path']] != r:
                cur['go'][i] = changed[r['path']]
                n += 1
        (DATA / GO).write_text(json.dumps(cur, ensure_ascii=False, indent=1) + '\n', 'utf-8')
        print(f'{GO}: {n} dòng cập nhật')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(*sys.argv[1:])
