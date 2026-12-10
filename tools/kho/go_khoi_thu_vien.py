# -*- coding: utf-8 -*-
"""Gỡ tệp kho Dropbox khỏi Thư viện lemonmath.com (10/12/2026).

  python3 tools/kho/go_khoi_thu_vien.py <danh-sach.txt> "<lí do ghi vào library-dropbox-go.json>"
  python3 tools/kho/go_khoi_thu_vien.py --hold

--hold (chủ dự án đồng ý 10/12/2026: tệp không làm sạch được thì gỡ và xoá, không cần hỏi lại): gỡ mọi tệp đang có
trong library-dropbox-hold.json, lí do của từng tệp ghi vào trường ly_do của dòng trong library-dropbox-go.json.
Workflow lam-sach-kho.yml chạy lệnh này mỗi lượt, ngay trước khi ghi kết quả.

danh-sach.txt: mỗi dòng một đường dẫn gốc như trong data/library-dropbox.json. Bỏ tệp khỏi library-dropbox.json,
placements, classified, titles, clean, targets, hold (giữ nguyên cách trình bày từng file) và thêm vào
library-dropbox-go.json; workflow lam-sach-kho.yml (bước --xoa) xoá bản gốc và bản sạch trên R2 rồi ghi da_xoa.
"""
import json
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parents[2] / 'data'


def save_map(name, d):
    body = ',\n'.join(json.dumps(k, ensure_ascii=False) + ': ' + json.dumps(v, ensure_ascii=False)
                      for k, v in sorted(d.items()))
    (DATA / name).write_text('{\n' + body + '\n}\n', 'utf-8')


def main(rm, note=None, reasons=None):
    reasons = reasons or {}
    rms = set(rm)
    files = json.loads((DATA / 'library-dropbox.json').read_text('utf-8'))
    known = {p for p, _ in files}
    missing = [p for p in rm if p not in known]
    if missing:
        sys.exit('Không có trong library-dropbox.json:\n  ' + '\n  '.join(missing))
    if not rm:
        print('Không có tệp nào cần gỡ.')
        return
    (DATA / 'library-dropbox.json').write_text(
        json.dumps([x for x in files if x[0] not in rms], ensure_ascii=False, separators=(',', ':')) + '\n', 'utf-8')
    # placements: one entry per line, keep the layout
    lines = (DATA / 'library-dropbox-placements.json').read_text('utf-8').split('\n')
    out = [ln for ln in lines if not (ln.startswith('  "') and json.loads('{' + ln.rstrip(',') + '}').keys() & rms)]
    last = max(i for i, ln in enumerate(out) if ln.startswith('  "'))
    out[last] = out[last].rstrip(',')
    text = '\n'.join(out)
    json.loads(text)
    (DATA / 'library-dropbox-placements.json').write_text(text, 'utf-8')
    for name in ('library-dropbox-classified.json', 'library-dropbox-titles.json'):
        raw = (DATA / name).read_text('utf-8')
        d = {k: v for k, v in json.loads(raw).items() if k not in rms}
        (DATA / name).write_text(json.dumps(d, ensure_ascii=False, indent=2) + ('\n' if raw.endswith('\n') else ''), 'utf-8')
    clean = json.loads((DATA / 'library-dropbox-clean.json').read_text('utf-8'))
    gone = {k: clean.pop(k) for k in list(clean) if k in rms}
    save_map('library-dropbox-clean.json', clean)
    for name in ('library-dropbox-targets.json', 'library-dropbox-hold.json'):
        d = json.loads((DATA / name).read_text('utf-8'))
        save_map(name, {k: v for k, v in d.items() if k not in rms})
    go = json.loads((DATA / 'library-dropbox-go.json').read_text('utf-8'))
    have = {r['path'] for r in go['go']}
    if note:
        go['_ghi_chu'] += ' ' + note
    size = dict(files)
    for p in rm:
        if p in have:
            continue
        row = {'path': p, 'sach': gone[p]['path'] if p in gone else None}
        if p in reasons:
            row['ly_do'] = reasons[p]
        if p.lower().endswith(('.doc', '.docx')):   # its Word preview (kho-dropbox-xem/) is deleted too
            row['goc_bytes'] = size[p]
            if p in gone:
                row['sach_bytes'] = gone[p]['bytes']
        go['go'].append(row)
    (DATA / 'library-dropbox-go.json').write_text(json.dumps(go, ensure_ascii=False, indent=1) + '\n', 'utf-8')
    print(f'Gỡ {len(rm)} tệp ({len(gone)} tệp đã có bản sạch). Danh sách xoá trên R2: {len(go["go"])} tệp.')


if __name__ == '__main__':
    if sys.argv[1:] == ['--hold']:
        hold = json.loads((DATA / 'library-dropbox-hold.json').read_text('utf-8'))
        known = {p for p, _ in json.loads((DATA / 'library-dropbox.json').read_text('utf-8'))}
        rm = [p for p in hold if p in known]
        for p in rm:
            print(f'Gỡ (không làm sạch được): {p} | {hold[p].get("ly_do", "")}')
        main(rm, reasons={p: 'không làm sạch được: ' + hold[p].get('ly_do', '') for p in rm})
        if len(rm) < len(hold):   # entries of files no longer in the library
            from_hold = {k: v for k, v in json.loads((DATA / 'library-dropbox-hold.json').read_text('utf-8')).items()
                         if k in known}
            save_map('library-dropbox-hold.json', from_hold)
    elif len(sys.argv) == 3:
        main([ln.strip() for ln in Path(sys.argv[1]).read_text('utf-8').splitlines() if ln.strip()], sys.argv[2])
    else:
        sys.exit(__doc__)
