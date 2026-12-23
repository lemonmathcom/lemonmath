# -*- coding: utf-8 -*-
"""Dựng data/hints/vi/g10-linear-inequalities.json và tự kiểm.
node giao-viec/goi-y-ba-nac/lay-cau.js g10 linear-inequalities /tmp/cau.json
python3 giao-viec/goi-y-ba-nac/dung_bpt.py /tmp/cau.json data/hints/vi/g10-linear-inequalities.json"""
import json, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction as F
from dung import tex, lint
import g10_bat_phuong_trinh as G

def point(o):
    s = tex(o); s = re.sub(r'\\left|\\right|\\,|\\rm|[{}$\s]', '', s)
    m = re.search(r'\(([-\d.]+|\\frac12);([-\d.]+)\)', s)
    return m and tuple(F(1, 2) if 'frac' in v else F(v) for v in m.groups())
def number(o): return F(re.sub(r'\\,|\\ |[{}$\s.]', '', tex(o)).replace(',', '.') or 'nan')

def main(path, out=None):
    items = json.load(open(path, encoding='utf8')); res, errs, notes, fams = {}, [], [], {}
    pts = {i: [point(o) for o in x['it']['o']] for i, x in enumerate(items, 1) if all(point(o) for o in x['it']['o'])}
    H = G.dung(pts)
    for i, x in enumerate(items, 1):
        it = x['it']; q = tex(it['q']); fam = None
        if i in H: key, hints, w = H[i]
        else:
            f = G.family(q)
            if not f: errs.append(f'#{i}: chưa soạn: {q[:90]}'); continue
            fam, hints, ans, why = f; extra = None
            if isinstance(why, tuple): why, extra = why
            vals = [number(o) for o in it['o']]; key = 'ABCD'[vals.index(ans)] if ans in vals else '?'; w = {}
            for L, v in zip('ABCD', vals):
                if L == key: continue
                t = why.get(int(v)) or (extra and extra(int(v)))
                if not t: errs.append(f'#{i}{L}: chưa giải thích được {v}; có {list(why)}'); continue
                w[L] = t
            fams[fam] = fams.get(fam, 0) + 1
        if key != it['k']: notes.append(f'#{i} {x["ref"]["key"]}: đáp án trên web {it["k"]}, tính lại là {key}')
        if set(w) != set('ABCD') - {key}: errs.append(f'#{i}: thiếu {set("ABCD") - {key} - set(w)}')
        for n, t in enumerate(hints, 1): lint(t, f'#{i} gợi ý {n}', errs)
        for L, t in w.items(): lint(t, f'#{i}{L}', errs)
        res[x['ref']['key']] = dict(k=key, h=hints, w=w)
    print(len(res), 'câu;', fams); print('GHI CHÚ:', *notes, sep='\n  '); print('LỖI:', len(errs), *errs[:70], sep='\n  ')
    if out and not errs:
        with open(out, 'w', encoding='utf8') as f: f.write('{\n' + ',\n'.join('  ' + json.dumps(k) + ': ' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in res.items()) + '\n}\n')
    return res, errs
if __name__ == '__main__': main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
