# -*- coding: utf-8 -*-
"""Dựng data/hints/en/g10-triangle-relations.json từ bản tiếng Việt đã kiểm và lời tiếng Anh trong g10_he_thuc_luong_en.py.
node giao-viec/goi-y-ba-nac/ghep-anh.js g10 triangle-relations /tmp/ghep.json      (sau khi build)
python3 giao-viec/goi-y-ba-nac/dung_en.py /tmp/ghep.json data/hints/en/g10-triangle-relations.json
Kiểm: hai bản cùng câu, cùng đáp án, cùng thứ tự phương án; công thức trong lời giải thích giống bản Việt; độ dài câu."""
import json, os, re, sys
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import g10_he_thuc_luong as V, g10_he_thuc_luong_en as N
from dung import tex, lint
FX = re.compile(r'\$[^$]*\$')
norm = lambda f: re.sub(r'\s', '', f).replace('{,}', '.').replace(r'\;', '')
def same(a, b): return Counter(map(norm, FX.findall(a))) == Counter(map(norm, FX.findall(b)))
def opt(h): return re.sub(r'[\s$.]|\\,|\\left|\\right|\{\}|~', '', tex(h)).replace(',', '.')

def main(pairs, out):
    """pairs: danh sách {key, en, it} ghép câu Việt với câu Anh (ghep-anh.js)."""
    vi = json.load(open(HERE + '/../../data/hints/vi/g10-triangle-relations.json', encoding='utf8'))
    order = json.load(open(HERE + '/thu-tu-triangle-relations.json')); bank = {x['key']: x for x in pairs}; res, errs, diff = {}, [], []
    for n, key in enumerate(order, 1):
        if key not in bank: print(f'#{n} {key}: không có câu tiếng Anh'); continue
        row, x = vi[key], bank[key]
        if x['it']['k'] != row['k']: errs.append(f'#{n}: đáp án bản Anh {x["it"]["k"]}, bản Việt {row["k"]}'); continue
        if n in V.H:
            if n not in N.E: errs.append(f'#{n}: chưa có lời tiếng Anh'); continue
            h, w = N.E[n]
        else:
            def tr(t):
                f = FX.findall(t); i = iter(range(99)); k = FX.sub(lambda m: '{%d}' % next(i), t)
                if k not in N.FAM: errs.append(f'#{n}: chưa có lời tiếng Anh: {k}'); return t
                return re.sub(r'\{(\d+)\}', lambda m: f[int(m[1])], N.FAM[k]) if f else N.FAM[k]
            h, w = [tr(t) for t in row['h']], {L: tr(t) for L, t in row['w'].items()}
        if set(w) != set(row['w']) or len(h) != 3: errs.append(f'#{n}: thiếu lời giải thích hoặc gợi ý')
        for where, a, b in [(f'gợi ý {i + 1}', row['h'][i], h[i]) for i in range(3)] + [(L, row['w'][L], w[L]) for L in w if L in row['w']]:
            lint(b, f'#{n} {where}', errs)
            if re.search('[À-ỹđĐ]', b): errs.append(f'#{n} {where}: còn chữ Việt: {b}')
            if not same(a, b): diff.append(f'#{n} {where}\n     VI {a}\n     EN {b}')
        res[x['en']] = dict(k=row['k'], h=h, w={L: w[L] for L in 'ABCD' if L in w})
    print(len(res), 'câu; LỖI:', len(errs), *errs[:60], sep='\n  '); print('KHÁC CÔNG THỨC (xem bằng mắt):', len(diff), *diff, sep='\n  ')
    if not errs:
        os.makedirs(os.path.dirname(out), exist_ok=True)
        with open(out, 'w', encoding='utf8') as f: f.write('{\n' + ',\n'.join('  ' + json.dumps(k) + ': ' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in res.items()) + '\n}\n')
if __name__ == '__main__': main(json.load(open(sys.argv[1], encoding='utf8')), sys.argv[2])
