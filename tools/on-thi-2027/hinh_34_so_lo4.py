#!/usr/bin/env python3
"""Hình của 21 đề luyện 04–06: Quảng Ninh, Quảng Trị, Sơn La, Tây Ninh, Thái Nguyên, Tuyên Quang, Vĩnh Long (30/12/2026).
Mọi điểm tính từ giả thiết, điều phải chứng minh được thử lại bằng số (ok); hình ở đề không ghi đáp số.
  python3 tools/on-thi-2027/hinh_34_so_lo4.py <thư mục .md đã sửa> <hinh.json>   -> dùng với them.py --hinh"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hinh_34_so_lo3 import *
F = {}

# ------------------------------------------------------------------ các dựng hình dùng nhiều lần
def no_right(f, *vs):
    """hình ở đề: bỏ dấu góc vuông tại điểm mà đề chưa cho là vuông"""
    f.items = [i for i in f.items if not (i[0] == 'right' and any(dist(i[2], f.P[v]) < 1e-9 for v in vs))]; return f
def spinner(labels, colors, w=330):
    """vòng quay chia đều, mũi tên cố định chỉ vào giữa hình quạt đầu tiên"""
    n = len(labels); f = R(w, 356); c, y, r = w / 2, 194, 140; q = lambda deg, k=1: (c + k * r * sin(deg), y - k * r * cos(deg))
    for i, t in enumerate(labels):
        a, b = 360 / n * (i - .5), 360 / n * (i + .5); p, e, m = q(a), q(b), q((a + b) / 2, .74)
        f.path('M%s %sL%s %sA%s %s 0 0 1 %s %sz' % (*map(n2, (c, y, *p)), r, r, *map(n2, e)), '#fff', 2, colors[i]).text(m[0], m[1] + 6, t, size=20 if n < 9 else 18, bold=True)
    return f.ell(c, y, r, r).ell(c, y, 9, 9, INK).path('M%g %gl-11 -24h22z' % (c, y - r + 12), '#fff', 2, RED)
def inscribed(half, top, names, mark, central=False, w=350):
    """names = (trái, phải, đỉnh trên cung lớn): dây trái–phải ở dưới, góc ở tâm bằng 2·half"""
    p, q, v = names; P, Q, V = pol(O, 5, -90 - half), pol(O, 5, -90 + half), pol(O, 5, top); ok('góc nội tiếp', (angle(P, V, Q), half), (angle(P, O, Q), 2 * half))
    f = G('', '', '', w=w, h=w).pts(O=O, **{p: P, q: Q, v: V}).circ('O', 5).hi('%s-%s %s-%s' % (v, p, v, q)).seg('O-%s O-%s' % (p, q), BLUE, 2.1)
    return f.ang('%s %s %s' % ((p, 'O', q) if central else (p, v, q)), text=mark, r=24 if central else 34)
def trapezoid(ab, ad, dc_, w=440, h=300, fill=FILL):
    """hình thang vuông tại A, D; đáy nhỏ AB ở trên"""
    return G('', '', '', w=w, h=h, pad=50).pts(A=(0, ad), B=(ab, ad), C=(dc_, 0), D=(0, 0)).poly('A B C D', fill).seg('A-B B-C C-D D-A').right('B A D', 'A D C')
def semichord(hx, deg, e, m, extra='', grey='', w=430, h=400):
    """đường kính AB, CH vuông góc AB, dây Am cắt CH tại e"""
    C, H, M = (hx, math.sqrt(25 - hx * hx)), (hx, 0), pol(O, 5, deg); E = meet(A5, M, C, H); ok('AE.AD = AC²', (dist(A5, E) * dist(A5, M), dist(A5, C) ** 2), (angle(A5, M, B5), 90)); assert 0 < E[1] < C[1]
    f = G('', '', '', w=w, h=h).pts(A=A5, B=B5, C=C, H=H, O=O, **{m: M, e: E}).circ('O', 5).seg('A-B').hi('A-' + m).seg('C-H', BLUE, 2.2)
    if extra: f.seg(extra, BLUE, 2)
    if grey: f.seg(grey, GREY, 1.9)
    return f.right('C H B', 'A %s B' % m)
def circ_MC(b, c, m, n, d, extra='', w=430, h=430):
    """tam giác vuông tại A, M trên AC, đường tròn đường kính MC cắt BC tại n, BM cắt lại đường tròn tại d"""
    A, B, C, M = (0, 0), (0, b), (c, 0), (m, 0); o, r = mid(M, C), (c - m) / 2; N, D = foot(M, B, C), foot(C, B, M)
    ok('đường tròn đường kính MC', (dist(o, N), r), (dist(o, D), r), (dist(B, N) * dist(B, C), dist(B, M) * dist(B, D)), (dist(mid(B, C), D), dist(B, C) / 2), (dist(B, M) * dist(B, D) + (c - m) * c, b * b + c * c)); assert D[1] < 0
    f = G('', '', '', w=w, h=h).pts(A=A, B=B, C=C, M=M, **{n: N, d: D}).poly('A B C').circ(o, r).seg('A-B B-C C-A').hi('B-' + d).seg('M-%s C-%s' % (n, d), BLUE, 2)
    if extra: f.seg(extra, GREY, 1.9)
    return f.right('B A C', 'M %s C' % n, 'M %s C' % d)
def cone_up(rx, h, base, lab_h, u=1, w=None, ry=None, fill='#f6e9c9', side='', letters=None, ground=False):
    """hình nón đỉnh ở trên, ghi đường kính đáy hoặc bán kính đáy và chiều cao"""
    a, x, top = rx * u, 60 + rx * u, 40; b = top + h * u; ry = ry or a * .24; f = R(w or 2 * a + 150, b + ry + 46)
    if ground: f.line(x - a - 34, b, x - a, b, INK, 2).line(x + a, b, x + a + 34, b, INK, 2)
    # hai đường sinh chạm vào đường tròn đáy (tiếp tuyến của elip kẻ từ đỉnh)
    t = ry * ry / (h * u); c = a * math.sqrt(1 - (ry / (h * u)) ** 2)
    f.path('M%s %sL%s %sA%s %s 0 1 0 %s %sz' % tuple(map(n2, (x, top, x - c, b - t, a, ry, x + c, b - t))), 'none', 0, fill).line(x, top, x - c, b - t).line(x, top, x + c, b - t).rim(x, b, a, ry)
    f.line(x, top, x, b, BLUE, 1.7, True).dot(x, top).dot(x, b).path('M%g %gv-11h-11' % (x + 11, b), RED, 1.6)
    for k in (1, -1): f.path('M%s %sA%s %s 0 0 %d %s %s' % (*map(n2, (x + k * a, b, a, ry)), k < 0, *map(n2, (x + k * c, b - t))), INK, 2)
    f.text(x + 7, top + .56 * h * u, lab_h, BLUE, 17, anchor='start')
    if letters:
        s, o, p = letters; f.text(x, top - 11, s, size=20, it=True).text(x - 13, b - 7, o, size=20, it=True)
        if p: f.text(x + a + 14, b + 6, p, size=20, it=True)
    if base[0] == 'r': f.line(x, b, x + a, b, BLUE, 1.8).text(x + a / 2 + 4, b - 6 if a > 90 else b + ry + 22, base[1], BLUE, 17)
    else: f.dimh(x - a, x + a, b + ry + 16, base[1], 21)
    if side: f.text(x + c / 2 + 14, top + (h * u) / 2 - 6, side, BLUE, 19, True, anchor='start')
    return f
def tank2(total, r, lab, lab_d, u, inner=''):
    """bồn nằm ngang ghi chiều dài toàn bộ và đường kính"""
    a = r * u; x1, x2, yc = 40 + a, 40 + (total - r) * u, 26 + a; f = R(x2 + a + 40, yc + a + (92 if inner else 62)); e = a * .28
    f.path('M%g %gH%gA%g %g 0 0 1 %g %gH%gA%g %g 0 0 1 %g %gz' % (x1, yc - a, x2, a, a, x2, yc + a, x1, a, a, x1, yc - a), INK, 2.2, WATER)
    for xx in (x1, x2): f.path('M%g %gA%g %g 0 0 0 %g %g' % (xx, yc - a, e, a, xx, yc + a), GREY, 1.7, 'none', xx == x2).path('M%g %gA%g %g 0 0 1 %g %g' % (xx, yc - a, e, a, xx, yc + a), GREY, 1.7, 'none', xx == x1)
    f.arrow((x1 + x2) / 2, yc - a, (x1 + x2) / 2, yc + a).text((x1 + x2) / 2 + 10, yc + 6, lab_d, BLUE, 17, anchor='start'); y = yc + a + 24
    if inner: f.dimh(x1, x2, y, inner, 21); y += 38
    for xx in (x1 - a, x2 + a): f.line(xx, yc, xx, y + 6, GREY, 1.2, True)
    return f.dimh(x1 - a, x2 + a, y, lab, 21)
RAU, HONG, CAM, VANG, XANH = '#cfe8d6', '#f7d4c8', '#fbdcae', '#fbf0b9', '#cfe3f5'

# ------------------------------------------------------------------ Quảng Ninh
g = right_tri('A', 'C', 'B', (12, 12 * tan(35)), (('A-C', '12 m', 1),), ('A C B', '35°', 40), h=330); g.st((0, 0), 'B', GREEN, 5)
v = R(430, 262); x0, x1, y0, y1 = 70, 360, 52, 196; v.rect(30, 22, 370, 30, '#e7b9a3', '#b9674a', 1.5)
for i in range(1, 12): v.line(30 + 31 * i, 22, 30 + 31 * i, 37, '#b9674a', 1.2)
for i in range(12): v.line(45 + 31 * i, 37, 45 + 31 * i, 52, '#b9674a', 1.2) if 45 + 31 * i < 400 else None
v.line(30, 37, 400, 37, '#b9674a', 1.2).rect(x0, y0, x1 - x0, y1 - y0, '#dff1e3', 'none', 0).path('M%g %gV%gH%gV%g' % (x0, y0, y1, x1, y0), GREEN, 3.4)
v.text(215, 14, 'Bức tường', size=16).text(215, 132, 'Vườn rau', size=18).text(x0 - 14, (y0 + y1) / 2 + 6, 'x', BLUE, 20, True).text(x1 + 14, (y0 + y1) / 2 + 6, 'x', BLUE, 20, True)
for t, a, b in (('M', x0 - 13, y0 + 19), ('N', x0 - 11, y1 + 17), ('P', x1 + 11, y1 + 17), ('Q', x1 + 13, y0 + 19)): v.text(a, b, t, size=20, it=True)
v.text(215, y1 + 24, 'Lưới rào ba cạnh', GREEN, 16)
C = pol(O, 5, 122); H = (C[0], 0); E_, F_ = foot(H, C, A5), foot(H, C, B5); ok('CE.CA = CF.CB', (dist(C, E_) * dist(C, A5), dist(C, F_) * dist(C, B5)), (dist(C, E_) * dist(C, A5), dist(C, H) ** 2))
qn4 = G('', '', '', w=430, h=400).pts(A=A5, B=B5, O=O, C=C, H=H, E=E_, F=F_).poly('C E H F').circ('O', 5).seg('A-B').hi('C-A C-B').seg('C-H H-E H-F', BLUE, 2).seg('E-F', GREY, 1.9).right('C H B', 'H E A', 'H F B', 'A C B')
F['quang-ninh-de-luyen-04'] = [g, v, qn4]

F['quang-ninh-de-luyen-05'] = [slope('A', 'B', 'C', 5 * cos(12), 5 * sin(12), '5 km', text='12°', ray='', r=80), chord2(1.6, 34, 'E', extra='B-C A-C')]

s = R(420, 330); px, py = 70, 270; s.path('M%g %gV24M%g %gl-5 10M%g %gl5 10' % (px, py, px, 24, px, 24), INK, 2).path('M%g %gH396M396 %gl-10 -5M396 %gl-10 5' % (px, py, py, py), INK, 2); Ay, Bx = 92, 262
s.line(px, Ay, Bx, py, GREEN, 2.8).path('M%g %gv-12h12' % (px, py), 'none', 0).path('M%g %gv-12h12v12' % (px, py), RED, 1.6).dot(px, py).dot(px, Ay).dot(Bx, py)
sub_ = lambda t: '%s<tspan font-size="13" dy="5">t</tspan>' % t
s.text(px - 16, py + 19, 'P', size=20, it=True).text(px - 20, Ay + 6, sub_('A'), size=20, it=True).text(Bx, py + 24, sub_('B'), size=20, it=True).text(px + 12, 34, 'Bắc', size=17, anchor='start').text(388, py - 13, 'Đông', size=17)
s.text(px + 10, 176, '10 − 6<tspan font-style="italic">t</tspan> (km)', BLUE, 17, anchor='start').text(150, py + 22, '8<tspan font-style="italic">t</tspan> (km)', BLUE, 17)
r = 5; M = (12.5, 0); A_, B_ = sorted(tangents(M, O, r), key=lambda p: -p[1]); C = cut(A_, add(A_, sub(B_, M)), O, r)[1]; D = min(cut(M, C, O, r), key=lambda p: dist(p, M)); K = mul(-1, A_); E_ = meet(A_, D, M, B_)
ok('E là trung điểm MB', (dist(E_, M), dist(E_, B_)), (dist(M, D) * dist(M, C), dist(M, A_) ** 2), (angle(A_, D, K), 90), (angle(M, A_, D), angle(A_, C, M)))
qn6 = G('', '', '', w=480, h=360).pts(O=O, M=M, A=A_, B=B_, C=C, D=D, K=K, E=E_).circ('O', r).hi('M-A M-B').seg('A-C M-C', INK, 2.2).seg('A-E', BLUE, 2.2).seg('A-K O-B M-O K-D C-D', GREY, 1.8).right('O A M', 'O B M', 'A D K')
F['quang-ninh-de-luyen-06'] = [tower(30, 45, 20, 'V', 'N', 'C', 'T', '20 m'), s, qn6]

# ------------------------------------------------------------------ Quảng Trị
A, B, C = (0, 0), (0, 3), (4, 0); H = foot(A, B, C); D, E_, M = foot(H, A, B), foot(H, A, C), mid(B, C); I = meet(A, M, D, E_); ok('AM vuông góc DE', (angle(A, I, E_), 90))
qt4 = G('', '', '', w=450, h=360).pts(A=A, B=B, C=C, H=H, D=D, E=E_, M=M, I=I).poly('A D H E').seg('A-B B-C C-A').seg('A-H H-D H-E', BLUE, 2).hi('D-E A-M').right('B A C', 'A H C', 'H D B', 'H E C', 'A I E')
F['quang-tri-de-luyen-04'] = [right_tri('M', 'P', 'N', (15, 8), (('N-M', '8 cm', 1), ('N-P', '17 cm', -1)), h=290), inscribed(42, 78, 'BCA', '42°'),
    trapezoid(8, 8, 14).num('A-B', '8 m', -1).num('D-C', '14 m', 1), spinner('123456', [RAU, XANH, VANG, HONG, CAM, '#e3dcf3']), qt4]
M = pol(O, 5, 98); N = meet(A5, M, (2, 0), (2, 1)); P = meet(B5, M, (2, 0), (2, 1)); C = (2, 0); ok('B là trực tâm ANP', (angle(add(N, sub(A5, P)), N, B5), 90), (angle(A5, M, B5), 90)); assert A5[0] < M[0] < N[0]
qt5 = G('', '', '', w=430, h=470).pts(A=A5, B=B5, O=O, C=C, M=M, N=N, P=P).circ('O', 5); qt5.line('C', 'N', 1.6, .9); qt5.seg('A-B').hi('A-N N-B').seg('B-M A-P', BLUE, 2).right('N C B', 'B M N').text((2, -1.4), 'd', 12, 6)
F['quang-tri-de-luyen-05'] = [right_tri('D', 'F', 'E', (24, 7), (('E-D', '7 cm', 1), ('E-F', '25 cm', -1)), w=470, h=230), inscribed(70, 104, 'ABM', '140°', True),
    trapezoid(3, 3, 3 + math.sqrt(3), h=330, fill='#efe0c2').num('A-B', '3 m', -1).num('A-D', '3 m', 1).ang('B C D', text='60°', r=28), spinner([str(10 * i) for i in range(1, 11)], [RAU, XANH, VANG, HONG, CAM] * 2), qt5]
B, C, A = pol(O, 5, 208), pol(O, 5, -28), pol(O, 5, 118); D, E_ = foot(A, B, C), foot(B, A, C); H = meet(A, D, B, E_); K, M = mul(-1, A), mid(B, C); Q = max(cut(K, H, O, 5), key=lambda p: dist(p, K))
ok('H, M, K thẳng hàng', near0(M, H, K), (dist(H, M), dist(M, K)), (angle(A, Q, H), 90)); assert dist(A, B) < dist(A, C)
qt6 = G('', '', '', w=430, h=430).pts(O=O, A=A, B=B, C=C, D=D, E=E_, H=H, K=K, M=M, Q=Q).circ('O', 5).hi('A-B B-C C-A').seg('A-D B-E', BLUE, 2).seg('A-K A-Q B-K C-K', GREY, 1.8).seg('Q-K', INK, 2).right('A D C', 'B E C', 'A Q K')
F['quang-tri-de-luyen-06'] = [right_tri('A', 'C', 'B', (21, 20), (('B-A', '20 cm', 1), ('A-C', '21 cm', 1)), w=390, h=380), inscribed(38, 80, 'ABC', '38°').seg('A-B', INK, 2),
    trapezoid(9, 12, 25, w=470, h=300).num('A-B', '9 m', -1).num('A-D', '12 m', 1).seg('B-D', BLUE, 2.3).right('D B C'), spinner(['10', '1', '2', '1', '5', '1', '2', '1'], [HONG, RAU, XANH, RAU, CAM, RAU, XANH, RAU]), qt6]

# ------------------------------------------------------------------ Sơn La
two = R(500, 330); u = 25; x, top, S = 124, 48, 48 + 9 * u; a = 4 * u
two.path('M%g %gA%g %g 0 0 0 %g %gL%g %gz' % (x - a, top, a, a * .2, x + a, top, x, S), 'none', 0, WATER).ell(x, top, a, a * .2, WATER2).line(x - a, top, x, S).line(x + a, top, x, S).dot(x, top).line(x, top, x + a, top, BLUE, 1.8).text(x + a / 2, top - 5, '4 cm', BLUE, 16)
two.line(x, S, x - a - 20, S, GREY, 1.2, True).line(x - a, top, x - a - 20, top, GREY, 1.2, True).dimv(x - a - 12, top, S, '9 cm', 1).text(x, S + 32, 'Ly', size=17)
x, b = 338, S; r = 3 * u; cylinder(two, x, b - 8 * u, b, r, r * .24).dot(x, b).line(x, b, x + r, b, BLUE, 1.8).text(x + r / 2, b - 6, '3 cm', BLUE, 16).dimv(x + r + 20, b - 8 * u, b, '8 cm').text(x, S + 48, 'Cốc', size=17)
F['son-la-de-luyen-04'] = [two, parabola(R(380, 300), 190, 252, 2, [1, 2], 62, 25, 172, 232, 30), chord2(-2, 42, 'F', m='E', extra='A-C B-C')]
box = R(310, 380); x, r, top = 118, 54, 28; b = top + 6 * r; cylinder(box, x, top, b, r, 13)
for i in range(3): sphere(box, x, b - r - 2 * r * i, r - 1, '#eef6c8')
box.dot(x, b - r).line(x, b - r, x + r, b - r, BLUE, 1.8).text(x + r / 2, b - r - 7, '3,3 cm', BLUE, 15)
g = two_tangents(62, 'M', 'C', 'D'); N = meet(A5, g.P['D'], B5, g.P['C']); ok('MN vuông góc AB', (N[0], g.P['M'][0])); g.pts(N=N).seg('A-D B-C', INK, 2).seg('M-N', RED, 2.4)
F['son-la-de-luyen-05'] = [pie([('Bóng đá', 35), ('Cầu lông', 25), ('Bóng chuyền', 15), ('Đá cầu', 25)]), box, parabola(R(400, 300), 200, 50, -1 / 3, [3, 6], 26, 17, 182, 38, 226), g]
bowl = R(470, 330); u = 11.6; x, y, r = 134, 60, 9 * 11.6; bowl.path('M%g %gA%g %g 0 0 0 %g %gz' % (x - r, y, r, r, x + r, y), INK, 2.4, WATER).ell(x, y, r, 20, WATER2, BLUE, 1.6).dot(x, y).line(x, y, x + r, y, BLUE, 1.8).text(x + r / 2, y - 5, '9 cm', BLUE, 16).text(x, y + r + 30, 'Tô', size=17)
x, r = 342, 4.5 * u; t, b = 50, 50 + 15 * u; cylinder(bowl, x, t, b, r, 13).dimv(x + r + 20, t, b, '15 cm').dimh(x - r, x + r, b + 30, '9 cm', 21).text(x, b + 78, 'Bình', size=17)
F['son-la-de-luyen-06'] = [bowl, parabola(R(380, 290), 190, 246, 3 / 2, [1, 2], 62, 32, 172, 226, 30), circ_MC(6, 9, 3.2, 'N', 'D', 'A-D')]

# ------------------------------------------------------------------ Tây Ninh
A, r = (10, 0), 5; B, C = sorted(tangents(A, O, r), key=lambda p: -p[1]); ok('ABC đều', (dist(B, C), dist(A, B)), (dist(B, C), r * math.sqrt(3)), (angle(B, A, C), 60))
tn4 = G('', '', '', w=460, h=340).pts(O=O, A=A, B=B, C=C).circ('O', r).hi('A-B A-C').seg('B-C', BLUE, 2.1).seg('O-A O-B O-C', GREY, 1.9).right('O B A', 'O C A')
F['tay-ninh-de-luyen-04'] = [cone_up(20, 15, ('r', '20 cm'), '15 cm', u=7.4, letters=('S', 'H', 'A'), w=420), ladder('A', 'B', 'C', 4, 1.5), parabola(R(380, 300), 190, 50, -2, [1, 2], 62, 24, 172, 38, 232), tn4]
A, B, C = (0, 0), (0, 3), (4, 0); H = foot(A, B, C); E_, Fp, I = foot(H, A, B), foot(H, A, C), mid(B, H); K = meet(A, H, E_, Fp); ok('EF là tiếp tuyến', (angle(I, E_, Fp), 90), (dist(I, E_), dist(B, H) / 2))
tn5 = G('', '', '', w=460, h=380).pts(A=A, B=B, C=C, H=H, E=E_, F=Fp, I=I, K=K).poly('A E H F').circ(I, dist(I, B), GREY, 1.7).seg('A-B B-C C-A').seg('A-H H-E H-F', BLUE, 2).hi('E-F').seg('I-E', RED, 2.2).seg('I-K', GREY, 1.8, True).right('B A C', 'A H C', 'H F C', 'I E F')
F['tay-ninh-de-luyen-05'] = [tank2(3.6, .6, '3,6 m', '1,2 m', 104, '2,4 m'), slope('M', 'P', 'N', 1000 / tan(12), 1000, '?', '', '12°', r=80).num('N-P', '1 000 m', -1, .62), parabola(R(400, 292), 200, 248, 1 / 3, [3, 6], 26, 16.5, 182, 228, 30), tn5]
vase = R(330, 380); u = 19; x, b, r = 124, 344, 4 * u; t, wt = b - 16 * u, b - 12 * u; cylinder(vase, x, t, b, r, 18, wt)
hb = 2 * u; ys = b - hb; yt = ys - math.sqrt(3) * hb
for cx, cy in ((x - hb, ys), (x + hb, ys), (x, yt)): sphere(vase, cx, cy, hb - .6, '#dfe3e8')
vase.dot(x, yt).line(x, yt, x + hb, yt, BLUE, 1.8).text(x + hb / 2 + 2, yt - 6, '2 cm', BLUE, 15).dimv(x + r + 20, wt, b, '12 cm').line(x + r, t, x + r + 80, t, GREY, 1.2, True).dimv(x + r + 72, t, b, '16 cm').line(x + r, b, x + r + 80, b, GREY, 1.2, True).line(x + r, wt, x + r + 28, wt, GREY, 1.2, True).dot(x, t).line(x, t, x + r, t, BLUE, 1.8).text(x + r / 2, t - 6, '4 cm', BLUE, 15)
B, C, A = pol(O, 5, 212), pol(O, 5, -32), pol(O, 5, 114); D, E_ = foot(B, A, C), foot(C, A, B); K = mul(-1, A); P = meet(A, K, D, E_); T = add(A, (A[1] / 5, -A[0] / 5)); ok('OA vuông góc DE, xy // DE', (angle(A, P, E_), 90), (abs(dot(sub(T, A), (E_[1] - D[1], D[0] - E_[0]))), 0)); assert dist(A, B) < dist(A, C)
tn6 = G('', '', '', w=440, h=440).pts(O=O, A=A, B=B, C=C, D=D, E=E_, K=K, P=P).circ('O', 5).hi('A-B B-C C-A').seg('B-D C-E', BLUE, 2).seg('D-E', RED, 2.4).seg('A-K B-K', GREY, 1.9); a, b = tn6.line('A', T, 4, 3.6); tn6.text(a, 'x', -2, -12).text(b, 'y', 4, -12).right('B D C', 'C E B', 'A P D')
F['tay-ninh-de-luyen-06'] = [vase, tower(35, 50, 30, 'B', 'A', 'H', 'C', '30 m'), parabola(R(380, 290), 190, 246, 3 / 2, [1, 2], 62, 32, 172, 226, 30), tn6]

# ------------------------------------------------------------------ Thái Nguyên
ball = R(270, 274); sphere(ball, 135, 124, 102, '#f8c98d').line(33, 124, 237, 124, BLUE, 2).dot(135, 124).text(135, 113, 'O', size=20, it=True).dimh(33, 237, 244, '24 cm', 21).line(33, 124, 33, 248, GREY, 1.2, True).line(237, 124, 237, 248, GREY, 1.2, True)
g = circle_AH(6, 9, 'D', 'E', w=370, h=470, lay='corner', extra=1); M = mid(g.P['B'], g.P['C']); K = meet((0, 0), M, g.P['D'], g.P['E']); ok('AM vuông góc DE', (angle((0, 0), K, g.P['E']), 90)); g.pts(M=M, K=K).seg('A-M', RED, 2).right('A K E')
F['thai-nguyen-de-luyen-04'] = [ball, g]
F['thai-nguyen-de-luyen-05'] = [ladder('A', 'B', 'C', 5, 1.5), cone_up(1.2, .9, ('d', '2,4 m'), '0,9 m', u=128, letters=('S', 'I', ''), ground=True, w=430), semichord(-1.8, 44, 'E', 'D', 'A-C B-D', 'C-B C-D')]
A, B, C = pol(O, 5, 120), pol(O, 5, 206), pol(O, 5, -26); D, E_ = foot(A, B, C), foot(B, A, C); H = meet(A, D, B, E_); oc, rr, L = O, 5, mul(-1, C); N = meet(C, O, D, E_)
ok('OC vuông góc DE', (angle(C, N, D), 90), (2 * dist(C, N) * dist(C, oc), dist(C, D) * dist(C, B)))
g = G('', '', '', w=430, h=430).pts(A=A, B=B, C=C, D=D, E=E_, H=H, O=oc, L=L, N=N).circ('O', rr).hi('A-B B-C C-A').seg('A-D B-E', BLUE, 2).seg('D-E', RED, 2.4).seg('C-L B-L', GREY, 1.9).right('A D C', 'B E C', 'C N D')
F['thai-nguyen-de-luyen-06'] = [tank2(2.4, .4, '2,4 m', '0,8 m', 156), g]

# ------------------------------------------------------------------ Tuyên Quang
def corner(a, b, c, deg, nums=(), base=9., w=400, h=0):
    """tam giác vuông tại a, góc nhọn deg tại b ghi trên hình"""
    y = base * tan(deg); return right_tri(a, b, c, (base, y), nums, ('%s %s %s' % (a, b, c), '%d°' % deg, 34), w=w, h=h or (330 if y < base else 400))
A, B, C, D = (0, 0), (10, 0), (10, 5), (0, 5); m = (5, 0); arc = arcpts(m, 5, 180, 0, 40); ok('nửa đường tròn chạm CD', (arc[20][1], 5))
rec = G('', '', '', w=450, h=290, pad=44).pts(A=A, B=B, C=C, D=D); rec.area([A, D, C, B], '#f3c98b').fill(arc, '#fff'); rec.arc(m, 5, 0, 180); rec.seg('A-B B-C C-D D-A').num('A-B', '10 cm', 1).num('B-C', '5 cm', 1)
T, H = (0, 45), (0, 0); K = (45 / tan(18), 0)
doi = G('', '', '', w=480, h=230, pad=46).pts(T=T, H=H, K=K); doi.ray('T', (88, 45), 6, 'x'); doi.seg('H-K').hi('T-H').seg('T-K', BLUE, 2.2).right('T H K').num('T-H', '45 m', 1); X_ = (60, 45)
doi.P['x_'] = X_; doi.ang("x_ T K", text='18°', r=66); del doi.P['x_']; ok('góc hạ', (angle(X_, T, K), 18))
F['tuyen-quang-de-luyen-04'] = [corner('M', 'P', 'N', 50), right_tri('A', 'B', 'C', (6 / math.sqrt(3), 6), (('C-A', '6', 1),), ('A B C', '60°', 28), w=300, h=430), cone_up(1.5, 1.2, ('d', '3 m'), '1,2 m', u=100, ground=True, w=430, fill='#f1dca8'), rec, doi]
sq5 = G('', '', '', w=370, h=370); q = [pol(O, 6, 135 - 90 * i) for i in range(4)]; sq5.pts(O=O, A=q[3], B=q[2], C=q[1], D=q[0]).circ('O', 6); sq5.area([pol(O, 6, 3 * i) for i in range(120)], '#f3c98b').fill(q, '#fff'); sq5.seg('A-B B-C C-D D-A').seg('O-C', BLUE, 2).num('O-C', '6 cm', -1, .52)
hT = 2.5 * sin(70); A, B, T, H = (0, 0), (2.5 * cos(70) + hT / tan(35), 0), (2.5 * cos(70), hT), (2.5 * cos(70), 0); ok('cầu trượt', (dist(A, T), 2.5), (angle(T, A, H), 70), (angle(T, B, H), 35))
sl = G('', '', '', w=470, h=330, pad=48).pts(A=A, B=B, T=T, H=H); sl.line('A', 'B', .25, .25, INK, 2.8); sl.hi('T-B').seg('A-T', BLUE, 3).aux('T-H').right('T H B').num('A-T', '2,5 m', -1).ang('T A H', text='70°', r=22).ang('T B H', text='35°', r=44)
F['tuyen-quang-de-luyen-05'] = [right_tri('L', 'K', 'M', (-17, 17 * tan(28)), (), ('L K M', '28°', 52), w=430, h=270), right_tri('A', 'B', 'C', (6 * math.sqrt(3), 6), (('C-B', '12', -1),), ('A B C', '30°', 46), h=300), tank(2, .5, '2 m', '0,5 m', u=120), sq5, sl]
bi = R(340, 330); u = 11.5; x, b, r = 134, 270, 10 * u; rb = 2 * u; cylinder(bi, x, 60, b, r, 26, 130)
for cx, cy in ((-68, 2), (-14, -8), (44, -4), (-40, 14), (22, 16), (78, 4)): sphere(bi, x + cx, b - rb + cy, rb, '#dfe3e8')
bi.path('M%g %gA%g 26 0 0 0 %g %g' % (x - r, b, r, x + r, b)).dot(x, 60).line(x, 60, x + r, 60, BLUE, 1.8).text(x + r / 2, 53, '10 cm', BLUE, 16).text(x, b + 50, 'Mỗi viên bi có đường kính 4 cm', size=16)
A, B, C = (3, 3 * math.sqrt(3)), (0, 0), (6, 0); M, N, P = mid(B, C), mid(C, A), mid(A, B); v3 = [*[pol(A, 3, z) for z in range(240, 301, 2)], *[pol(C, 3, z) for z in range(120, 181, 2)], *[pol(B, 3, z) for z in range(0, 61, 2)]]; ok('ba cung nối nhau', (dist(v3[0], P), 0), (dist(v3[30], N), 0), (dist(v3[61], M), 0))
tq6 = G('', '', '', w=400, h=370).pts(A=A, B=B, C=C, M=M, N=N, P=P); tq6.area(v3, '#f3c98b'); tq6.arc(A, 3, 240, 300, GREEN, 2.4).arc(C, 3, 120, 180, GREEN, 2.4).arc(B, 3, 0, 60, GREEN, 2.4); tq6.seg('A-B B-C C-A').num('M-C', '3 cm', 1).num('B-M', '3 cm', 1)
A, B = (0, 0), pol(O, 400, 12); C = add(B, pol(O, 250, 20)); dg = G('', '', '', w=480, h=240, pad=44).pts(A=A, B=B, C=C); dg.st(A, (190, 0), GREY, 1.7, True).st(B, add(B, (190, 0)), GREY, 1.7, True).hi('A-B B-C').num('A-B', '400 m', -1).num('B-C', '250 m', -1)
dg.pts(u_=(180, 0), v_=add(B, (170, 0))); dg.items += [('ang', dg.P["u'"], A, B, 1, '12°', RED, 88), ('ang', dg.P["v'"], B, C, 1, '20°', RED, 58)]; del dg.P["u'"], dg.P["v'"]
F['tuyen-quang-de-luyen-06'] = [hist([50, 55, 60, 65, 70], [15, 25, 40, 20], 'Năng suất (tạ/ha)'), corner('X', 'Y', 'Z', 62, base=6, w=330, h=440), right_tri('A', 'C', 'B', (9, 9 * math.sqrt(3)), (('A-C', '9', 1),), ('A C B', '60°', 28), w=310, h=450), bi, tq6, dg]

# ------------------------------------------------------------------ Vĩnh Long
g = two_tangents(108, 'C', 'M', 'N'); I = meet(A5, g.P['N'], B5, g.P['M']); ok('CI vuông góc AB', (I[0], g.P['C'][0]), (dist(g.P['C'], I), I[1])); g.pts(I=I).seg('A-N B-M', INK, 2).seg('C-I', RED, 2.2)
p4 = parabola(R(400, 292), 200, 50, -1 / 2, [2, 4], 38, 25, 182, 38, 232); p4.text(200 - 4 * 38 - 13, 50 + 8 * 25 + 6, 'M', size=19, it=True)
F['vinh-long-de-luyen-04'] = [cone_up(24, 18, ('d', '48 cm'), '18 cm', u=5.6, w=400, side='l'), g, p4]
p5 = parabola(R(380, 330), 190, 272, 1, [1, 2], 56, 50, 172, 252, 34); L = lambda x: (190 + 56 * x, 272 - 50 * (x + 2)); p5.line(*L(-2.55), *L(2.75), BLUE, 2.4).dot(*L(-1)).dot(*L(2)).text(*add(L(2.75), (-6, -8)), 'd', BLUE, 19, True).text(190 - 56 * 2.35, 272 - 50 * 4.75, 'P', GREEN, 19, True).dot(*L(0)).text(184, 170, '2', size=16, anchor='end')
F['vinh-long-de-luyen-05'] = [tank2(3.6, .6, '3,6 m', '1,2 m', 104, '2,4 m'), no_right(circ_MC(6, 9, 3.2, 'D', 'E', 'A-D D-E A-E'), 'D', 'E'), p5]
cg = cone_glass(4, 12, 6, flat=True); cg.text(64 + 80, 46 - 10, 'O', size=18, it=True)
p6 = parabola(R(380, 300), 190, 252, 2, [1, 2], 62, 25, 172, 232, 30)
F['vinh-long-de-luyen-06'] = [pie([('Lúa', 45), ('Cây ăn trái', 30), ('Rau màu', 15), ('Dừa', 10)]), cg, no_right(chord2(-2, 40, 'K', extra='A-C B-C C-M'), 'M'), p6]

if __name__ == '__main__': write(F, *sys.argv[1:3])
