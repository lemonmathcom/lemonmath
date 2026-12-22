"""Lời giải ngắn của 30 đề luyện cuối học kì I (mẫu Hà Nội) → Đáp án – thang điểm theo mẫu Sở Hà Nội, vào 10 năm 2026.

    python3 dap_an.py --doc <thư mục PDF lời giải cũ>   # đọc chữ của PDF cũ, ghi dap-an.json (đã làm 23/12/2026)
    python3 dap_an.py <thư mục ra> [5,9,12] [1,2,…]     # dựng <lớp>/giai-NN.pdf từ dap-an.json

Điểm từng bài lấy từ đề (lớp 5: trắc nghiệm 4,0 và tự luận 6,0; lớp 9: 2,0 · 3,5 · 1,0 · 3,0 · 0,5; lớp 12 theo cấu trúc của Bộ).
Điểm từng ý lớp 5 (tự luận) và lớp 9 không ghi trong đề: POINTS bên dưới là cách chia của Lemonmath, sửa ở đó rồi chạy lại.
"""
import json
import math
import os
import re
import sys

import pymupdf

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..', 'hcm22', 'src'))
from render import COUNT_NOTE, Printer, body, figs, group, key_page, mark, stamp_pdf, two   # noqa: E402

DATA = os.path.join(HERE, 'dap-an.json')
SITE = 'https://lemonmath.com/vi/on-hk1/luyen-2026/'
POINTS = {
    5: {'Bài 1': [.5, .5, .5, .5], 'Bài 2': [1, 1], 'Bài 3': [1], 'Bài 4': [1]},
    9: {'Bài I': [.5, 1, .5], 'Bài II': [.75, .75, 2], 'Bài III': [.5, .5], 'Bài IV': [1, 1, 1], 'Bài V': [.5]},
}


# ---- đọc PDF cũ ----
def paragraphs(path):
    """The paragraphs of an old solution sheet (lines further apart than usual start a new one)."""
    out = []
    for page in pymupdf.open(path):
        last = None
        for b in page.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                text = re.sub(r'(?<!\w)-(?=\d)', '−', ''.join(s['text'] for s in l['spans']).strip())
                y = l['bbox'][1]
                if not text or y > 775 or 'HƯỚNG DẪN GIẢI' in text:
                    continue
                if last is None or y - last > 20:
                    out.append(text)
                else:
                    out[-1] += ' ' + text
                last = y
    return out


def read(folder):
    data = {}
    for g in (5, 9, 12):
        for n in range(1, 11):
            data[f'{g}-{n:02d}'] = {'giai': paragraphs(f'{folder}/{g}/giai-{n:02d}.pdf')}
            if g == 5:                                    # the four sums of Bài 1 stand in the paper only
                text = '\n'.join(p.get_text() for p in pymupdf.open(f'{folder}/{g}/de-{n:02d}.pdf'))
                part = text.split('Đặt tính rồi tính.')[1]
                data[f'{g}-{n:02d}']['tinh'] = [re.search(rf'{c}\) ([^\n]+)', part).group(1).strip() for c in 'abcd']
    with open(DATA, 'w', encoding='utf8') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)


# ---- hình Bài IV lớp 9: hai tiếp tuyến MA, MB, HK ⊥ OA, N là trung điểm AM ----
def tangents():
    from reportlab.graphics.shapes import Circle, Drawing, Line
    W, H, R, OM = 190, 150, 54, 108
    d = Drawing(W, H)
    ox, oy = 62, 75
    P = {'O': (ox, oy), 'M': (ox + OM, oy)}
    hx = R * R / OM
    h = math.sqrt(R * R - hx * hx)
    P['A'], P['B'], P['H'] = (ox + hx, oy + h), (ox + hx, oy - h), (ox + hx, oy)
    k = (hx * hx) / (R * R)                               # K: chân đường vuông góc từ H xuống OA
    P['K'] = (ox + hx * k, oy + h * k)
    P['N'] = ((P['A'][0] + P['M'][0]) / 2, (P['A'][1] + P['M'][1]) / 2)
    d.add(Circle(ox, oy, R, fillColor=None, strokeWidth=.9))
    for a, b in ('OM', 'MA', 'MB', 'OA', 'OB', 'AB', 'HK', 'ON', 'BK'):
        d.add(Line(*P[a], *P[b], strokeWidth=.8))
    for name, (dx, dy) in {'O': (-8, -3), 'M': (8, -3), 'A': (0, 6), 'B': (0, -13), 'H': (7, -11), 'K': (-8, 2), 'N': (6, 4)}.items():
        figs.s(d, P[name][0] + dx, P[name][1] + dy, name, 10)
    return d


# ---- dựng ----
def rest(paragraph, label):
    assert paragraph.startswith(label), (label, paragraph[:60])
    return paragraph[len(label):].strip()


def quiz(paragraph, n):
    """'2. A. 5/100 = 0,05.' → ('A', '5/100 = 0,05.')"""
    m = re.match(rf'{n}\. ((?:[A-D])|(?:[ĐS](?: – [ĐS]){{3}}))\. (.*)', paragraph)
    return m.groups() if m else ('', rest(paragraph, f'{n}.'))


def grade5(p, n):
    L, pts = p['giai'], POINTS[5]
    rows = []
    for i in range(1, 9):
        lead, sol = quiz(L[i - 1], i)
        if i == 7:
            m = re.match(r'a\) ([ĐS])\. b\) ([ĐS])\. (.*)', sol)
            lead, sol = f'a) {m.group(1)}; b) {m.group(2)}', m.group(3)
        rows.append((str(i), body(sol, lead=lead), '0,5'))
    t = [group('Trắc nghiệm', '4,0', rows)]
    res = re.match(r'Bài 1\. a\) (\S+) b\) (\S+) c\) (\S+) d\) (\S+)$', L[8]).groups()
    value = lambda x: eval(re.sub(r'(\d),(\d)', r'\1.\2', x).replace('−', '-').replace('×', '*').replace(':', '/'))   # noqa: S307
    for a, b in zip(p['tinh'], res):
        assert abs(value(a) - value(b)) < 1e-9, (n, a, b)
    t.append(group('Bài 1', '2,0', [(c + ')', body(f'{a} = {b}.'), '0,5') for c, a, b in zip('abcd', p['tinh'], res)]))
    a, b = re.match(r'Bài 2\. a\) (.*?)\. b\) (.*)', L[9]).groups()
    t.append(group('Bài 2', '2,0', [('a)', body(f'Diện tích mảnh đất là {a}.'), mark(pts['Bài 2'][0])), ('b)', body(b), mark(pts['Bài 2'][1]))]))
    for i in (3, 4):
        sol = rest(L[7 + i], f'Bài {i}.')
        t.append(group(f'Bài {i}', '1,0', [('', body(sol if sol.endswith('.') else sol + '.'), '1,0')]))
    return t


def grade9(p, n):
    L, pts = list(p['giai']), POINTS[9]
    row = lambda name, i, y, sol, drawing=None: (y, body(sol, drawing), mark(pts[name][i]))
    one = L.pop(0)
    t = [group('Bài I', '2,0', [row('Bài I', 0, '1)', 'Thay x vào biểu thức: ' + re.sub(r'\((−?\d+)\)/', r'\1/', rest(one, 'I. 1)'))),
                                row('Bài I', 1, '2)', rest(L.pop(0), '2)')), row('Bài I', 2, '3)', rest(L.pop(0), '3)'))])]
    t.append(group('Bài II', '3,5', [row('Bài II', 0, '1a)', rest(L.pop(0), 'II. 1a)')), row('Bài II', 1, '1b)', rest(L.pop(0), '1b)')),
                                     row('Bài II', 2, '2)', rest(L.pop(0), '2)'))]))
    m = re.match(r'III\. (Chu vi bằng .*? m\.) (Chi phí bằng .*)', L.pop(0))
    t.append(group('Bài III', '1,0', [row('Bài III', 0, '1)', m.group(1)), row('Bài III', 1, '2)', m.group(2))]))
    a, b = rest(L.pop(0), 'IV. 1)'), rest(L.pop(0), '2)')
    c = [rest(L.pop(0), '3)')]
    while not L[0].startswith('V.'):
        c.append(L.pop(0))
    t.append(group('Bài IV', '3,0', [row('Bài IV', 0, '1)', a, tangents()), row('Bài IV', 1, '2)', b), row('Bài IV', 2, '3)', '<br/>'.join(c))], True))
    t.append(group('Bài V', '0,5', [row('Bài V', 0, '', rest(L.pop(0), 'V.'))]))
    assert not L, L
    return t


def grade12(p, n):
    L = p['giai']
    a, b = L.index('PHẦN II'), L.index('PHẦN III')
    parts = L[1:a], L[a + 1:b], L[b + 1:]
    assert [len(x) for x in parts] == [12, 4, 6], [len(x) for x in parts]
    t = []
    for name, points, each, part, note in (('Phần I', '3,0', '0,25', parts[0], ''), ('Phần II', '4,0', '1,0', parts[1], COUNT_NOTE), ('Phần III', '3,0', '0,5', parts[2], '')):
        rows = []
        for i, q in enumerate(part, 1):
            lead, sol = quiz(q, i)
            rows.append((str(i), body(sol, lead=lead), each))
        t.append(group(name, points, rows, True, note))
    return t


def main(out, grades, numbers):
    with open(DATA, encoding='utf8') as fh:
        data = json.load(fh)
    printer = Printer()
    for g in grades:
        os.makedirs(f'{out}/{g}', exist_ok=True)
        for n in numbers:
            code = f' · MÃ ĐỀ 12{two(n)}' if g == 12 else ''
            html = key_page(f'ĐỀ LUYỆN TẬP {two(n)}{code}', f'TOÁN – LỚP {g}', 'Theo mẫu Hà Nội · 18/12/2026', {5: grade5, 9: grade9, 12: grade12}[g](data[f'{g}-{n:02d}'], n))
            pdf, _ = stamp_pdf(printer.key(f'Toán {g} · Đề luyện tập {two(n)} · Đáp án, thang điểm · Lemonmath', html), SITE + f'{g}/', own=True)
            with open(f'{out}/{g}/giai-{n:02d}.pdf', 'wb') as fh:
                fh.write(pdf)
            print(g, n, pymupdf.open(stream=pdf, filetype='pdf').page_count, flush=True)
    printer.close()


if __name__ == '__main__':
    if sys.argv[1] == '--doc':
        read(sys.argv[2])
    else:
        main(sys.argv[1], [int(x) for x in (sys.argv[2] if len(sys.argv) > 2 else '5,9,12').split(',')],
             [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else range(1, 11))
