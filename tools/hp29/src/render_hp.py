"""Dựng PDF đề và đáp án Hải Phòng: dùng khung của tools/hcm22/src/render.py, thay phần xếp đề theo cấu trúc Hải Phòng."""
import math
import re

from reportlab.graphics.shapes import Drawing, Line, PolyLine, Circle, Rect, Polygon, Wedge

import figs as FG
import render as R
from common import num
from render import H, P

R.SITE = 'https://lemonmath.com/vi/on-hk1/hai-phong-2026/'
R.INFO = {5: 40, 9: 90, 12: 90}
R.BASIS = 'Dành cho học sinh Hải Phòng'
s, arrow, FONTI, LIGHT, GREY = FG.s, FG.arrow, FG.FONTI, FG.LIGHT, FG.GREY


# ---- hình ----
def right_angle(d, x, y, dx, dy, k=7):
    d.add(PolyLine([x + dx * k, y, x + dx * k, y + dy * k, x, y + dy * k], strokeWidth=.6))


def angle(d, x, y, r, a0, a1, label, lx=None, ly=None):
    d.add(PolyLine([v for i in range(21) for v in (x + r * math.cos(math.radians(a0 + (a1 - a0) * i / 20)), y + r * math.sin(math.radians(a0 + (a1 - a0) * i / 20)))], strokeWidth=.7))
    m = math.radians((a0 + a1) / 2)
    s(d, lx if lx is not None else x + (r + 12) * math.cos(m), (ly if ly is not None else y + (r + 12) * math.sin(m) - 3), label, 9)


def light(a, b):
    d = Drawing(300, 130)
    B, C, H_, top = 20, 130, 250, 105          # not to scale: only the shape
    y = 25
    d.add(Line(8, y, 280, y, strokeWidth=1))
    d.add(Line(H_, y, H_, top, strokeWidth=1.6))
    d.add(Line(B, y, H_, top, strokeWidth=.8)); d.add(Line(C, y, H_, top, strokeWidth=.8))
    right_angle(d, H_, y, -1, 1)
    angle(d, B, y, 42, 0, math.degrees(math.atan2(top - y, H_ - B)), f'{a}°', B + 60, y + 4)
    angle(d, C, y, 24, 0, math.degrees(math.atan2(top - y, H_ - C)), f'{b}°', C + 38, y + 5)
    s(d, B, y - 13, 'B'); s(d, C, y - 13, 'C'); s(d, H_, y - 13, 'H'); s(d, H_ + 9, top - 2, 'A')
    return d


def tower(a, b):
    d = Drawing(300, 130)
    A, B, H_, top, y = 20, 120, 230, 112, 25
    d.add(Line(8, y, 265, y, strokeWidth=1)); d.add(Line(H_, y, H_, top, strokeWidth=1.6))
    d.add(Line(A, y, H_, top, strokeWidth=.8)); d.add(Line(B, y, H_, top, strokeWidth=.8))
    right_angle(d, H_, y, -1, 1)
    angle(d, A, y, 34, 0, math.degrees(math.atan2(top - y, H_ - A)), f'{a}°', A + 52, y + 5)
    angle(d, B, y, 22, 0, math.degrees(math.atan2(top - y, H_ - B)), f'{b}°', B + 36, y + 6)
    s(d, A, y - 13, 'A'); s(d, B, y - 13, 'B'); s(d, H_, y - 13, 'H'); s(d, H_ + 9, top - 2, 'C')
    return d


def alt(a, b):
    c = math.hypot(a, b)
    W = 190; k = W / c
    d = Drawing(230, 130)
    B, C = (20, 22), (20 + W, 22)
    hx = B[0] + a * a / c * k; h = a * b / c * k
    d.add(Polygon([*B, *C, hx, 22 + h], fillColor=None, strokeWidth=1))
    d.add(Line(hx, 22 + h, hx, 22, strokeWidth=.8)); right_angle(d, hx, 22, 1, 1)
    u = ((B[0] - hx) / (a * k), -h / (a * k)); v = ((C[0] - hx) / (b * k), -h / (b * k)); q = 7
    d.add(PolyLine([hx + u[0]*q, 22 + h + u[1]*q, hx + (u[0]+v[0])*q, 22 + h + (u[1]+v[1])*q, hx + v[0]*q, 22 + h + v[1]*q], strokeWidth=.6))
    s(d, hx, 26 + h, 'A'); s(d, B[0] - 7, 14, 'B'); s(d, C[0] + 7, 14, 'C'); s(d, hx, 9, 'H')
    return d


def ladder(a):
    d = Drawing(150, 140)
    y, x = 18, 100
    L = 112; dx, dy = L * math.cos(math.radians(a)), L * math.sin(math.radians(a))
    d.add(Line(20, y, 125, y, strokeWidth=1)); d.add(Rect(x, y, 8, 115, fillColor=GREY, strokeWidth=.8))
    d.add(Line(x - dx, y, x, y + dy, strokeWidth=1.8)); right_angle(d, x, y, -1, 1)
    angle(d, x - dx, y, 18, 0, a, f'{a}°', x - dx + 27, y + 14)
    return d


def plane(a):
    d = Drawing(250, 120)
    A, H_ = 20, 220; y = 25; top = y + min(80, 200 * math.tan(math.radians(a)))
    d.add(Line(A, y, H_ + 10, y, strokeWidth=1)); arrow(d, A, y, H_, top, 1)
    d.add(Line(H_, y, H_, top, strokeWidth=.7, strokeDashArray=[3, 2])); right_angle(d, H_, y, -1, 1)
    angle(d, A, y, 36, 0, math.degrees(math.atan2(top - y, H_ - A)), f'{a}°', A + 52, y + 5)
    s(d, A, y - 13, 'A'); s(d, H_, y - 13, 'H'); s(d, H_ + 10, top - 2, 'B')
    return d


def twoc(R_, r, dd):
    k = 150 / (R_ + r + dd)
    d = Drawing(190, 2 * max(R_, r) * k + 14)
    cy = max(R_, r) * k + 7; x1 = 15 + R_ * k; x2 = x1 + dd * k
    d.add(Circle(x1, cy, R_ * k, fillColor=None, strokeWidth=1)); d.add(Circle(x2, cy, r * k, fillColor=None, strokeWidth=1))
    a = (dd * dd + R_ * R_ - r * r) / (2 * dd); h = math.sqrt(R_ * R_ - a * a)
    X, Y = x1 + a * k, h * k
    d.add(Line(x1, cy, x2, cy, strokeWidth=.8)); d.add(Line(X, cy - Y, X, cy + Y, strokeWidth=.8)); d.add(Line(x1, cy, X, cy + Y, strokeWidth=.7)); d.add(Line(x2, cy, X, cy + Y, strokeWidth=.7))
    s(d, x1, cy - 12, 'O'); s(d, x2, cy - 12, 'O′'); s(d, X, cy + Y + 4, 'A'); s(d, X, cy - Y - 11, 'B')
    return d


def chord(R_, oh):
    r = 55; k = r / R_
    d = Drawing(150, 136); ox, oy = 72, 68
    hx = ox + oh * k; h = math.sqrt(R_ * R_ - oh * oh) * k
    d.add(Circle(ox, oy, r, fillColor=None, strokeWidth=1)); d.add(Line(ox - r, oy, ox + r, oy, strokeWidth=.9)); d.add(Line(hx, oy - h, hx, oy + h, strokeWidth=.9))
    d.add(Line(ox - r, oy, hx, oy + h, strokeWidth=.7)); d.add(Line(ox + r, oy, hx, oy + h, strokeWidth=.7)); right_angle(d, hx, oy, -1, -1, 6)
    d.add(Circle(ox, oy, 1.4, fillColor=FG.BLACK))
    s(d, ox - r - 7, oy - 3, 'A'); s(d, ox + r + 7, oy - 3, 'B'); s(d, ox, oy + 5, 'O'); s(d, hx - 7, oy + 5, 'H'); s(d, hx + 4, oy + h + 3, 'C'); s(d, hx + 4, oy - h - 11, 'D')
    return d


def chordO(dd, h):
    R_ = math.hypot(dd, h); r = 52; k = r / R_
    d = Drawing(130, 124); ox, oy = 65, 62
    y = oy - dd * k; w = h * k
    d.add(Circle(ox, oy, r, fillColor=None, strokeWidth=1)); d.add(Line(ox - w, y, ox + w, y, strokeWidth=.9)); d.add(Line(ox, oy, ox, y, strokeWidth=.8)); d.add(Line(ox, oy, ox - w, y, strokeWidth=.8)); right_angle(d, ox, y, 1, 1, 6)
    s(d, ox + 7, oy, 'O'); s(d, ox - w - 6, y - 8, 'A'); s(d, ox + w + 6, y - 8, 'B'); s(d, ox + 2, y - 11, 'H')
    return d


def arch():
    d = Drawing(200, 90)
    R_, half, cx = 100, 80, 100
    oh = 60; y = 18
    pts = []
    for i in range(41):
        x = -half + 2 * half * i / 40
        pts += [cx + x, y + math.sqrt(R_ * R_ - x * x) - oh]
    d.add(PolyLine(pts, strokeWidth=1.6)); d.add(Line(cx - half, y, cx + half, y, strokeWidth=.8)); d.add(Line(cx, y, cx, y + R_ - oh, strokeWidth=.7, strokeDashArray=[3, 2]))
    s(d, cx - half - 6, y - 8, 'A'); s(d, cx + half + 6, y - 8, 'B'); s(d, cx, y - 12, 'H')
    return d


def ratgraph(a, b, dd):
    """y = (ax + b)/(x + d) with its two asymptotes."""
    f = lambda x: (a * x + b) / (x + dd)
    x0, y0 = -dd, a
    X0, X1, Y0, Y1 = min(x0 - 4, -1.5), max(x0 + 4, 1.5), min(y0 - 4, f(0) - 1, -1.2), max(y0 + 4, f(0) + 1, 1.2)
    W, Hh = 210, 170
    kx, ky = W / (X1 - X0), Hh / (Y1 - Y0)
    X = lambda x: 5 + (x - X0) * kx
    Y = lambda y: 5 + (y - Y0) * ky
    d = Drawing(W + 14, Hh + 14)
    arrow(d, X(X0), Y(0), X(X1), Y(0)); arrow(d, X(0), Y(Y0), X(0), Y(Y1))
    s(d, X(X1) - 3, Y(0) - 11, 'x', font=FONTI); s(d, X(0) + 8, Y(Y1) - 7, 'y', font=FONTI); s(d, X(0) - 6, Y(0) - 10, 'O', 9)
    d.add(Line(X(x0), Y(Y0), X(x0), Y(Y1), strokeWidth=.7, strokeDashArray=[3, 2])); d.add(Line(X(X0), Y(y0), X(X1), Y(y0), strokeWidth=.7, strokeDashArray=[3, 2]))
    for lo, hi in ((X0, x0), (x0, X1)):
        pts = []
        for i in range(401):
            x = lo + (hi - lo) * i / 400
            if abs(x - x0) < 1e-9: continue
            y = f(x)
            if Y0 + .1 < y < Y1 - .1: pts += [X(x), Y(y)]
        if len(pts) > 3: d.add(PolyLine(pts, strokeWidth=1.4))
    s(d, X(x0) + (8 if x0 > 0 else -8), Y(0) - 11, num(x0), 9); s(d, X(0) + 9, Y(y0) + 4, num(y0), 9)
    d.add(Circle(X(0), Y(f(0)), 1.8, fillColor=FG.BLACK)); s(d, X(0) + (-9 if x0 > 0 else 9), Y(f(0)) - 3, num(f(0)), 9)
    return d


def box(axes=False):
    d = Drawing(220, 140)
    A, Bv, Dv, up = (58, 52), (-34, -26), (108, 0), 62
    p = lambda i, j, k: (A[0] + i * Bv[0] + j * Dv[0], A[1] + i * Bv[1] + j * Dv[1] + k * up)
    pts = {'A': p(0, 0, 0), 'B': p(1, 0, 0), 'C': p(1, 1, 0), 'D': p(0, 1, 0), 'A′': p(0, 0, 1), 'B′': p(1, 0, 1), 'C′': p(1, 1, 1), 'D′': p(0, 1, 1)}
    hid = {('A', 'B'), ('A', 'D'), ('A', 'A′')}
    for u, v in [('A', 'B'), ('B', 'C'), ('C', 'D'), ('A', 'D'), ('A′', 'B′'), ('B′', 'C′'), ('C′', 'D′'), ('A′', 'D′'), ('A', 'A′'), ('B', 'B′'), ('C', 'C′'), ('D', 'D′')]:
        d.add(Line(*pts[u], *pts[v], strokeWidth=.7 if (u, v) in hid else 1, strokeDashArray=[3, 2] if (u, v) in hid else None))
    off = {'A': (-8, 3), 'B': (-7, -10), 'C': (5, -10), 'D': (9, -4), 'A′': (-9, 3), 'B′': (-10, 0), 'C′': (10, -4), 'D′': (9, 3)}
    for n_, (x, y) in pts.items():
        ox, oy = {'B': (-9, 4), 'D': (9, 4)}.get(n_, off[n_]) if axes else off[n_]        # clear of the axes
        s(d, x + ox, y + oy, n_)
    if axes:
        for q, lab, (ox, oy) in ((p(1.45, 0, 0), 'x', (-6, 0)), (p(0, 1.35, 0), 'y', (3, -10)), (p(0, 0, 1.32), 'z', (7, -4))):
            st = pts[{'x': 'B', 'y': 'D', 'z': 'A′'}[lab]]
            arrow(d, *st, *q); s(d, q[0] + ox, q[1] + oy, lab, font=FONTI)
    return d


def half():
    d = Drawing(140, 74)
    d.add(Wedge(70, 10, 58, 0, 180, fillColor=LIGHT, strokeWidth=1.1))
    return d


def yard(L, w):
    d = Drawing(230, 92)
    x0, x1, y0, h = 45, 185, 16, 60
    d.add(Wedge(x0, y0 + h / 2, h / 2, 90, 270, fillColor=LIGHT, strokeWidth=1)); d.add(Wedge(x1, y0 + h / 2, h / 2, -90, 90, fillColor=LIGHT, strokeWidth=1))
    d.add(Rect(x0, y0, x1 - x0, h, fillColor=LIGHT, strokeColor=None))
    for a in ((x0, y0, x1, y0), (x0, y0 + h, x1, y0 + h)): d.add(Line(*a, strokeWidth=1))
    for x in (x0, x1): d.add(Line(x, y0, x, y0 + h, strokeWidth=.7, strokeDashArray=[3, 2]))
    s(d, (x0 + x1) / 2, 4, L, 9); s(d, x0 + 5, y0 + h / 2 - 3, w, 9, anchor='start')
    return d


def tri(a, b):
    d = Drawing(190, 100)
    d.add(Polygon([30, 18, 170, 18, 30, 90], fillColor=LIGHT, strokeWidth=1)); right_angle(d, 30, 18, 1, 1)
    s(d, 100, 5, a, 9); s(d, 26, 50, b, 9, anchor='end')
    return d


NEW = dict(light=light, tower=tower, alt=alt, ladder=ladder, plane=plane, twoc=twoc, chord=chord, chordO=chordO, arch=arch, rat=ratgraph, box=box, half=half, yard=yard, tri=tri)
_make = FG.make
FG.make = lambda spec: NEW[spec[0]](*spec[1:]) if spec[0] in NEW else _make(spec)
_fig = R.fig


def fig(spec):
    if spec[0] == 'table2':
        _, head, unit, na, fa, nb, fb = spec
        rows = [head, [f'{unit} ({na})'] + [str(z) for z in fa], [f'{unit} ({nb})'] + [str(z) for z in fb]]
        return '<table class="num">' + ''.join('<tr>' + ''.join(f'<td>{H(c)}</td>' for c in r) + '</tr>' for r in rows) + '</table>'
    return _fig(spec).replace('<div class="fig">', f'<div class="fig" style="zoom:{ZOOM}">', 1) if ZOOM != 1 else _fig(spec)


R.fig = fig

CUT = 0      # bớt dòng kẻ ở đề lớp 5 khi chỉ thừa vài dòng sang trang 3
ZOOM = 1     # thu hình lại một chút ở đề lớp 9, 12 khi chỉ thừa vài dòng sang trang 4

# ---- xếp đề ----
SCORE = {9: 'Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu hỏi thí sinh chỉ chọn một phương án.'}


def options(opts):
    """Like the TP.HCM layout, but systems of equations and fractions count at their drawn width."""
    show = [re.sub(r'<sys>(.*?)</sys>', lambda m: 'x' + max(m.group(1).split('|'), key=len), o) for o in opts]
    L = max(len(R.plain(o)) for o in show)
    cols = 4 if L <= 17 else 2 if L <= 40 else 1
    return f'<div class="opts" style="grid-template-columns:repeat({cols},1fr)">' + ''.join(f'<p><b>{l}.</b> {H(o)}</p>' for l, o in zip('ABCD', opts)) + '</div>'


def paper_html(p, pages, head=True):
    g = p['grade']
    out = [R.paper_head(p['no'], g, R.INFO[g], pages, R.BASIS)] if head else []
    Q = R.question
    if g != 5:
        p1, p2, p3 = p['parts']
        out.append('<p class="j part"><b>PHẦN I (3,0 điểm). Câu trắc nghiệm nhiều phương án lựa chọn.</b> Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu hỏi thí sinh chỉ chọn một phương án.</p>')
        out += [Q(q, i, options(q['options'])) for i, q in enumerate(p1, 1)]
        out.append('<p class="j part"><b>PHẦN II (4,0 điểm). Câu trắc nghiệm đúng sai.</b> Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.</p>')
        out += [Q(q, i, ''.join(P(x, 'i1') for x in q['statements'])) for i, q in enumerate(p2, 1)]
        out.append('<p class="j part"><b>PHẦN III (3,0 điểm). Câu trắc nghiệm trả lời ngắn.</b> Thí sinh trả lời từ câu 1 đến câu 6.</p>')
        out += [Q(q, i) for i, q in enumerate(p3, 1)]
    else:
        p1, p2 = p['parts']
        dots = lambda n: '<div class="dots"></div>' * max(2, n - CUT) if head else ''
        out.append('<p><b>PHẦN I. TRẮC NGHIỆM (4,0 điểm)</b></p><p class="c"><i>Từ câu 1 đến câu 6, em khoanh vào chữ cái đặt trước câu trả lời đúng (mỗi câu 0,5 điểm).</i></p>')
        out += [Q(q, i, options(q['options'])) for i, q in enumerate(p1[:6], 1)]
        seven = Q(p1[6], 7, ''.join(P(x, 'i1') for x in p1[6]['statements'])).replace('<b>Câu 7.</b>', '<b>Câu 7 (1,0 điểm).</b>')
        out.append(re.sub(r'sai ghi (?:<span[^>]*>)?<math.*?</math>(?:</span>)?', 'sai ghi S', seven, count=1))
        out.append('<p class="part"><b>PHẦN II. TỰ LUẬN (6,0 điểm)</b></p>')
        lines = {'Câu 8': 6, 'Câu 9': 4, 'Câu 10': 5, 'Câu 11': 7, 'Câu 12': 2}
        for q in p2:
            asks = [x['q'] for x in q['parts'] if x['q']]
            row = f'<div class="opts" style="grid-template-columns:repeat({len(asks)},auto)">' + ''.join(P(x) for x in asks) + '</div>' if q['label'] in ('Câu 8', 'Câu 9') else ''.join(P(x, 'i1') for x in asks)
            out.append(Q(q, extra=row + dots(lines[q['label']])))
    if head:
        out.append('<p class="end"><b>------ HẾT ------</b></p>')
    return ''.join(out)


def key_groups(p):
    g, t = p['grade'], []
    body, group, mark = R.body, R.group, R.mark
    if g != 5:
        p1, p2, p3 = p['parts']
        t.append(group('Phần I', '3,0', [(str(i), body(q['solution'], lead=q['answer']), '0,25') for i, q in enumerate(p1, 1)], True))
        t.append(group('Phần II', '4,0', [(str(i), body('<br/>'.join(re.split(r'(?<=[.;])\s+(?=[a-d]\) )', q['solution'])), lead=' – '.join(q['answer'])), '1,0') for i, q in enumerate(p2, 1)], True, R.COUNT_NOTE))
        t.append(group('Phần III', '3,0', [(str(i), body(q['solution'], lead=q['answer']), '0,5') for i, q in enumerate(p3, 1)], True))
        return t
    p1, p2 = p['parts']
    rows = [(str(i), body(q['solution'], lead=q['answer']), '0,5') for i, q in enumerate(p1[:6], 1)]
    rows.append(('7', body('<br/>'.join(re.split(r'(?<=[.;])\s+(?=[a-d]\) )', p1[6]['solution'])), lead=' – '.join(p1[6]['answer'])), '1,0'))
    t.append(group('Phần I', '4,0', rows, True))
    for q in p2:
        rs = []
        for k, prt in enumerate(q['parts']):
            y = prt['q'][:2] if re.match(r'[a-d]\)', prt['q']) else 'abcd'[k] + ')' if len(q['parts']) > 1 else ''
            more = R.missing_answer(prt)
            rs.append((y, body(prt['sol'] + (f'<br/>Đáp số: {more}.' if more else '')), mark(prt['points'])))
        t.append(group(q['label'], mark(q['points']), rs))
    return t


_steps = R.steps
R.steps = lambda text: [line for part in re.split(r'<br/>(?=[a-d]\) )', text) for line in _steps(part)]        # ý b), c), d) luôn xuống dòng
R.paper_html = paper_html
R.key_html = lambda p: R.key_page(p['no'], p['grade'], R.BASIS, key_groups(p))
Printer = R.Printer


def build(printer, p, path, kind):
    """Lớp 5 gọn trong 2 trang, lớp 9 và 12 gọn trong 3 trang."""
    global CUT, ZOOM
    small = p['grade'] == 5
    for step in range(4) if kind == 'de' else (0,):
        CUT, ZOOM = (step, 1) if small else (0, (1, .92, .84, .76)[step])
        n = R.build(printer, p, path, kind)
        if n <= (2 if small else 3):
            break
    CUT, ZOOM = 0, 1
    return n
