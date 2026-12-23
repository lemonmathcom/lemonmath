"""python3 tools/de-on-tap/build.py [--ghi] [lớp,…]

Sinh "Đề ôn tập số N – Kiểm tra học kì 1 · Toán L" (N = 1…10; lớp 6–8 bắt đầu từ Đề 2 vì Đề 1 soạn tay đã có) và ghi vào
data/library-online.json (thay các đề đã sinh trước đó, giữ nguyên mọi mục khác). Không có --ghi thì chỉ in thử.
"""
import base64
import hashlib
import importlib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
from common import Paper  # noqa: E402

DAY = '2026-12-23'
SLUG = 'de-on-tap-so-%d-kiem-tra-hoc-ki-1-toan-%d'
TITLE = 'Đề ôn tập số %d – Kiểm tra học kì 1 · Toán %d'
FIRST = {6: 'lmsxck', 7: 'lmbyck', 8: 'lmtmck'}     # Đề 1 soạn tay (18/12/2026), nay đổi tên theo mẫu mới


def code(slug, taken):
    for salt in range(100):
        raw = base64.b32encode(hashlib.sha1((slug + '#' * salt).encode()).digest()).decode().lower()
        c = re.sub('[^a-z2-7]', '', raw)[:6]
        if c not in taken:
            return c
    raise RuntimeError(slug)


def taken_codes():
    out = set()
    for f in ('library.json', 'library-online.json', 'library-print.json', 'library-pdf.json', 'library-word.json'):
        p = os.path.join(ROOT, 'data', f)
        if os.path.exists(p):
            data = json.load(open(p))
            for row in data if isinstance(data, list) else data.values():
                if isinstance(row, dict) and row.get('ma'):
                    out.add(row['ma'])
    return out


def sheet(mod, no, taken, used):
    """used: các câu đã có ở đề trước của cùng lớp; câu sinh trùng thì sinh lại (tối đa 30 lần)."""
    info = mod.INFO
    g = info['grade']
    p = Paper(g * 1000 + no)
    for slot in mod.SLOTS:
        for attempt in range(30):
            slot(p, no)
            key = p.qs[-1]['prompt'] + '|'.join(sorted(p.qs[-1]['options']))
            if key not in used or attempt == 29:
                used.add(key)
                break
            p.undo()
    slug = info['slug'] % no if 'slug' in info else SLUG % (no, g)
    title = info['title'] % no if 'title' in info else TITLE % (no, g)
    lead = info.get('lead', 'Đề ôn tập kiểm tra cuối học kì I theo chương trình Toán %d Kết nối tri thức' % g)
    qs = p.numbered()
    if info.get('roman'):                       # đề chỉ có bài tự luận: Bài I, II, …
        for i, q in enumerate(qs):
            q['sourceNumber'] = ['I', 'II', 'III', 'IV', 'V', 'VI'][i]
            # "2) …" đầu dòng là danh sách Markdown (trang và bản tải về sẽ xếp lại thành a), b)…): in đậm "**2)**"
            for f in ('prompt', 'solution'):
                q[f] = re.sub(r'(^|\n|điểm\) |\. )(\d)\) ', r'\1**\2)** ', q[f])
            q['answer'] = re.sub(r'(^|\. |; )(\d)\) ', r'\1(\2) ', q['answer'])
    return dict(ma=code(slug, taken), ngay_dang=DAY, lop=g, loai='de-luyen', slug=slug, tieu_de=title,
                phut=info['minutes'],
                nguon='%s: %s. Thời gian làm bài %d phút. Thang điểm: %s' % (lead, info['topics'], info['minutes'], info['scale']),
                nguon_chan_trang='Lemonmath', questions=qs)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    names = args[0].split(',') if args else ['6', '7', '8']      # lớp (1…8) hoặc v10 (đề ôn thi vào 10)
    mods = [importlib.import_module(x if x.startswith('v') else 'g' + x) for x in names]
    path = os.path.join(ROOT, 'data', 'library-online.json')
    rows = json.load(open(path))
    pattern = lambda mod: re.escape(mod.INFO['slug']).replace('%d', r'\d+') if 'slug' in mod.INFO else SLUG.replace('%d', r'\d+', 1) % mod.INFO['grade']
    keep = [r for r in rows if not any(re.fullmatch(pattern(mod), r.get('slug', '')) for mod in mods)]
    taken = taken_codes() - {r['ma'] for r in rows if r not in keep}
    new = []
    for mod in mods:
        g = mod.INFO['grade'] if 'slug' not in mod.INFO else None
        for r in keep:
            if r['ma'] == FIRST.get(g):
                r['tieu_de'] = TITLE % (1, g)
        used = set()
        for no in range(2 if g in FIRST else 1, 11):
            s = sheet(mod, no, taken, used)
            taken.add(s['ma'])
            new.append(s)
    # a paper written again takes its old place in the file; new ones go at the end
    fresh = {r['slug']: r for r in new}
    out = [fresh.pop(r['slug'], r) if r not in keep else r for r in rows]
    out = [r for r in out if r in keep or r in new] + list(fresh.values())
    if '--ghi' in sys.argv:
        with open(path, 'w') as f:
            f.write(json.dumps(out, ensure_ascii=False, indent=2) + '\n')
        print('Đã ghi %d đề mới vào %s' % (len(new), path))
    else:
        for s in new[:1]:
            print(json.dumps(s, ensure_ascii=False, indent=1))
        print(len(new), 'đề')


if __name__ == '__main__':
    main()
