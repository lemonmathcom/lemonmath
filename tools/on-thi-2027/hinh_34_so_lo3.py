#!/usr/bin/env python3
"""Hình của 21 đề luyện 04–06: Lai Châu, Lâm Đồng, Lạng Sơn, Lào Cai, Ninh Bình, Phú Thọ, Quảng Ngãi (30/12/2026).
Mọi điểm tính từ giả thiết, điều phải chứng minh được thử lại bằng số (ok); hình ở đề không ghi đáp số.
  python3 tools/on-thi-2027/hinh_34_so_lo3.py <thư mục .md đã sửa> <hinh.json>   -> dùng với them.py --hinh"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hinh_34_so_lo2 import *
tan, cos, sin = [lambda d, g=g: g(math.radians(d)) for g in (math.tan, math.cos, math.sin)]

# ------------------------------------------------------------------ các dựng hình dùng nhiều lần
def hatch(f, poly, step, color='#b9853a', w=.02):
    """gạch chéo trong một đa giác: mỗi nét là một tứ giác rất mảnh nên nhãn điểm không né nó"""
    u = (math.sqrt(.5), math.sqrt(.5)); n = (-u[1], u[0]); t = [dot(p, n) for p in poly]; z = math.ceil(min(t) / step) * step
    f.area(poly, '#fbeed3')
    while z < max(t):
        cuts = []
        for i, a in enumerate(poly):
            b = poly[(i + 1) % len(poly)]; da, db = dot(a, n) - z, dot(b, n) - z
            if (da < 0) != (db < 0): q = at(a, b, da / (da - db)); cuts.append((dot(q, u), q))
        cuts.sort()
        for (_, a), (_, b) in zip(cuts[::2], cuts[1::2]): e = mul(w * step, n); f.items.append(('poly', [add(a, e), add(b, e), sub(b, e), sub(a, e)], color))
        z += step
    return f
def chord2(hx, deg, e, h='H', m='M', extra='', center='', w=420, h_=400, full=True):
    """đường kính AB, dây CD vuông góc AB tại h; m trên cung nhỏ BC, Am cắt CD tại e; center: tâm đường tròn qua C, e, m"""
    y = math.sqrt(25 - hx * hx); C, D, H, M = (hx, y), (hx, -y), (hx, 0), pol(O, 5, deg); E = meet(A5, M, C, D)
    ok('dây và đường kính', (dist(A5, E) * dist(A5, M), dist(A5, H) * 10), (dist(A5, C) ** 2, dist(A5, H) * 10), (angle(A5, M, B5), 90)); assert 0 < E[1] < y and M[0] > hx
    f = G('', '', '', w=w, h=h_).pts(A=A5, B=B5, C=C, D=D, O=O, **{h: H, m: M, e: E}).circ('O', 5).seg('A-B C-D')
    if center:
        a, b = mid(C, E), mid(E, M); I = meet(a, add(a, (C[1] - E[1], E[0] - C[0])), b, add(b, (E[1] - M[1], M[0] - E[0])))
        ok('tâm trên BC', near0(I, B5, C), (dist(I, C), dist(I, M)), (dist(I, C), dist(I, E))); f.pts(**{center: I}).circ(I, dist(I, C), GREY, 1.6, True)
    f.hi('A-' + m).seg('B-' + m, BLUE, 2)
    if extra: f.seg(extra, GREY, 1.8)
    return f.right('C %s B' % h, 'A %s B' % m)
def tan_A(deg, c, m, k='', i='', h='', blue='', grey='', w=400, h_=420, ray='x'):
    """đường kính AB, tiếp tuyến tại A; Bc cắt tiếp tuyến tại m; k trung điểm Am, i trung điểm Bc, h hình chiếu của c trên AB"""
    C = pol(O, 5, deg); M = meet(B5, C, A5, (-5, 1)); K, I, H = mid(A5, M), mid(B5, C), (C[0], 0)
    ok('tiếp tuyến tại A', (angle(A5, C, B5), 90), (dist(K, C), dist(K, A5)), (angle(O, C, K), 90), (dist(B5, C) * dist(B5, M), 100), (angle(O, I, M), 90))
    f = G('', '', '', w=w, h=h_).pts(A=A5, B=B5, O=O, **{c: C, m: M}, **({k: K} if k else {}), **({i: I} if i else {}), **({h: H} if h else {})).circ('O', 5).seg('A-B')
    if ray: f.ray('A', m, 1.3, ray)
    else: f.line('A', m, .9, .8)
    f.hi('B-' + m)
    if blue: f.seg(blue, BLUE, 2)
    if grey: f.seg(grey, GREY, 1.9)
    return f.right('B A ' + m, 'A %s B' % c, *(['O %s B' % i] if i else []), *(['%s %s B' % (c, h)] if h else []))
def river(width, along, lab, wide, names, ang_, lab_w='', extra=.45):
    """sông nằm ngang rộng width; names = (điểm bờ dưới, điểm bờ trên, chân vuông góc ở bờ dưới)"""
    a, c, b = names; q = {a: (0, 0), c: (along, width), b: (along, 0)}; x0, x1 = min(0, along) - extra * width, max(0, along) + extra * width
    f = G('', '', '', w=430, h=360).pts(**q); f.area([(x0, 0), (x1, 0), (x1, width), (x0, width)], '#e3f1fa'); f.line((x0, 0), (x1, 0), 0, 0, INK, 2.6); f.line((x0, width), (x1, width), 0, 0, INK, 2.6)
    ok('sông', (angle(q[c], q[a], q[b]), ang_)); return f.right('%s %s %s' % (a, b, c)).ang('%s %s %s' % (c, a, b), text='%d°' % ang_, r=28)
def two_towers(h, up, down, a, k, c, d, b='', w=460, hh=370, lab='20 m'):
    """từ a cao h nhìn đỉnh c (góc nâng up) và chân d (góc hạ down) của vật thẳng đứng đối diện; k: giao với đường nằm ngang qua a"""
    x = h / tan(down); q = {a: (0, h), k: (x, h), c: (x, h + x * tan(up)), d: (x, 0)}; ok('góc nâng, góc hạ', (angle(q[c], q[a], q[k]), up), (angle(q[k], q[a], q[d]), down))
    f = G('', '', '', w=w, h=hh).pts(**q, **({b: (0, 0)} if b else {})); f.st((0, 0), q[a], INK, 4); f.line((-.12 * x, 0), (1.12 * x, 0), 0, 0, INK, 2.6)
    f.hi('%s-%s' % (c, d)).seg('%s-%s %s-%s' % (a, c, a, d), BLUE, 2).aux('%s-%s' % (a, k)).right('%s %s %s' % (a, k, c)).ang('%s %s %s' % (k, a, c), text='%d°' % up, r=44).ang('%s %s %s' % (k, a, d), text='%d°' % down, r=58)
    return f.num(((0, 0), q[a]), lab, -1)
def slope(a, b, h, x, y, lab, side='', text='', ray='', w=470, hh=230, r=60):
    """mặt nghiêng ab trên đường nằm ngang ah, bh thẳng đứng"""
    q = {a: (0, 0), b: (x, y), h: (x, 0)} if a else {}; f = G('', '', '', w=w, h=hh, pad=60).pts(**q)
    if ray: f.ray(a, h, .1 * x, ray)
    else: f.seg('%s-%s' % (a, h))
    f.hi('%s-%s' % (a, b)).seg('%s-%s' % (h, b), BLUE, 2.3).right('%s %s %s' % (a, h, b)).num('%s-%s' % (a, b), lab, -1).ang('%s %s %s' % (h, a, b), text=text, r=r)
    if side: f.num('%s-%s' % (h, b), side, 1)
    return f
def vien(lab='1 m', w=430, h=300, inner='Phần trồng rau'):
    """mảnh vườn chữ nhật, lối đi rộng 1 m sát bốn cạnh ở phía trong"""
    f = R(w, h); a, b, c, d = 30, 24, w - 60, h - 48; t = 34; f.rect(a, b, c, d, '#efe4cf').rect(a + t, b + t, c - 2 * t, d - 2 * t, '#d9efdf', GREEN).text(w / 2, h / 2 + 6, inner, size=18).text(w / 2 + 40, b + d - 11, 'Lối đi', size=17)
    f.arrow(a, h / 2, a + t, h / 2).text(a + t / 2, h / 2 - 8, lab, BLUE, 16).arrow(a + c - t, h / 2, a + c, h / 2).text(a + c - t / 2, h / 2 - 8, lab, BLUE, 16)
    return f.arrow(w / 2 - 70, b, w / 2 - 70, b + t).text(w / 2 - 60, b + 22, lab, BLUE, 16, anchor='start').arrow(w / 2 - 70, b + d - t, w / 2 - 70, b + d).text(w / 2 - 60, b + d - 12, lab, BLUE, 16, anchor='start')

# khối: (x, top, bot) là trục và hai mức cao thấp trên màn hình
def cone(f, x, top, bot, rx, ry=None):  return f.line(x, top, x - rx, bot).line(x, top, x + rx, bot).rim(x, bot, rx, ry or rx * .27)
def base4(x, bot, w): return (x - w, bot), (x + .42 * w, bot), (x + w, bot - .46 * w), (x - .42 * w, bot - .46 * w)
def faces(f, lines, hidden):
    for a, b in hidden: f.line(*a, *b, GREY, 1.6, True)
    for a, b in lines: f.line(*a, *b)
    return f
def pyr4(f, x, top, bot, w):
    a, b, c, d = base4(x, bot, w); s = (x, top); faces(f, [(a, b), (b, c), (s, a), (s, b), (s, c)], [(a, d), (d, c), (s, d)]); return s, a, b, c, d
def prism4(f, x, top, bot, w):
    q = base4(x, bot, w); q = [q[0], q[1], (q[2][0], q[2][1]), (q[3][0] + .1 * w, q[3][1] - .06 * w)]; t = bot - top - .46 * w; u = [(p[0], p[1] - t) for p in q]; a, b, c, d = q
    return faces(f, [(a, b), (b, c), (u[0], u[1]), (u[1], u[2]), (u[2], u[3]), (u[3], u[0]), (a, u[0]), (b, u[1]), (c, u[2])], [(a, d), (d, c), (d, u[3])])
def pyr3(f, x, top, bot, w):
    a, b, c = (x - w, bot - .34 * w), (x - .12 * w, bot), (x + w, bot - .34 * w); s = ((a[0] + b[0] + c[0]) / 3, top); g = (s[0], (a[1] + b[1] + c[1]) / 3)
    faces(f, [(a, b), (b, c), (s, a), (s, b), (s, c)], [(a, c)]); return s, a, b, c, g
def solids(*kinds):
    f = R(500, 196)
    for i, k in enumerate(kinds):
        x = 64 + 124 * i
        if k == 'nón': cone(f, x, 26, 142, 44, 12)
        if k == 'trụ': cylinder(f, x, 38, 142, 40, 11)
        if k == 'cầu': sphere(f, x, 92, 52, 'none')
        if k == 'chóp4': pyr4(f, x, 22, 152, 50)
        if k == 'chóp3': pyr3(f, x, 24, 152, 50)
        if k == 'lăng4': prism4(f, x, 26, 152, 48)
        f.text(x, 184, 'Hình %d' % (i + 1), size=17)
    return f
def named(fn, names, w=300, h=300):
    f = R(w, h); q = fn(f, w / 2, 34, h - 40, 108); off = {5: [(0, -10), (-14, 14), (4, 20), (15, 4), (-13, -7)], 4: [(0, -10), (-14, 6), (0, 21), (15, 6)]}[len(names)]
    for n, p, o in zip(names, q, off): f.text(p[0] + o[0], p[1] + o[1], n, size=20, it=True)
    return f
def gate(span, height, u, w=None):
    """cổng parabol: chân A, B trên mặt đất, đỉnh O; trả về hình và hàm đổi mét -> điểm ảnh"""
    w = w or span * u + 90; ox, gr = w / 2, 40 + height * u; f = R(w, gr + 54); P = lambda x, y: (ox + x * u, gr - y * u); c = lambda x: height * (1 - (2 * x / span) ** 2)
    f.path('M' + 'L'.join('%s %s' % tuple(map(n2, P(x, c(x)))) for x in [span * (j / 60 - .5) for j in range(61)]), GREEN, 3).line(ox - span * u / 2 - 26, gr, ox + span * u / 2 + 26, gr, INK, 2.6)
    for n, q, o in (('A', P(-span / 2, 0), (-14, -8)), ('B', P(span / 2, 0), (14, -8)), ('O', P(0, height), (0, -10))): f.dot(*q).text(q[0] + o[0], q[1] + o[1], n, size=20, it=True)
    return f, P, c

F = {}
bars_vi = lambda names, vals, step, y, x, top: bars(names, [vals], step, y, x, ymax=top)
# ------------------------------------------------------------------ Lai Châu
A, B, C, D, E = (0, 5), (5, 5), (5, 0), (0, 0), (5, 2.6); H = foot(B, D, E); K = meet(B, H, D, C); ok('lai-chau-04', (angle(B, H, D), 90), (dist(K, C) * dist(K, D), dist(K, H) * dist(K, B)), (angle(D, H, C), 45), (angle(C, H, K), 45)); assert H[0] > 5 and K[0] > 5
sq = G('', '', '', w=460, h=360).pts(A=A, B=B, C=C, D=D, E=E, H=H, K=K).poly('A B C D').seg('A-B B-C C-D D-A').seg('B-D', GREY, 1.9).hi('D-H').seg('B-K H-C', BLUE, 2.1).seg('C-K').right('B H D', 'B C D')
F['lai-chau-de-luyen-04'] = [parabola(R(400, 270), 200, 230, 1 / 4, [2, 4], 38, 44, 182, 208, 30), bars_vi(['Đi bộ', 'Xe đạp', 'Xe buýt', 'Được đưa đón'], [10, 16, 6, 8], 4, 'Số học sinh', 'Cách đến trường', 20), sq]
flag = G('', '', '', w=450, h=300, pad=46).pts(P=(0, 12 * tan(30)), Q=(0, 0), R=(12, 0)).hi('P-Q').seg('P-R', '#d99a1c', 2.2).seg('Q-R').right('P Q R').ang('P R Q', text='30°', r=46).num('Q-R', '12 m', 1); ok('cột cờ', (angle(flag.P['P'], flag.P['R'], flag.P['Q']), 30))
gut = R(380, 230); gut.path('M70 60V170H310V60', INK, 4).dimv(48, 60, 170, 'x', -1, True).dimv(332, 60, 170, 'x', 1, True).dimh(70, 310, 194, '40 − 2x', 22).text(190, 122, 'Mặt cắt ngang của máng', size=17)
F['lai-chau-de-luyen-05'] = [bars_vi(['Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12', 'Tháng 1'], [120, 150, 90, 180, 210], 50, 'Số lượt mượn', 'Tháng', 250), flag, gut, parabola(R(380, 342), 190, 60, -3, [1, 2], 62, 18, 172, 48, 260), tan_A(118, 'C', 'M', 'K', 'I', blue='A-C C-K', grey='O-I O-C')]
T = (0, 1.3); K = pol(T, 10, 60); H = (K[0], 1.3); ok('lai-chau-06', (angle(K, T, H), 60)); dieu = kite(T, K, H, 60, '40 m', '1 m', ('T', 'K', 'H'))
t = .56; A, B, C, H = (0, 1.8), (-2, 0), (2, 0), (0, 0); Q, P = at(B, A, t), at(C, A, t); M, N = (Q[0], 0), (P[0], 0); ok('ô thoáng', (Q[1], P[1]), (dist(M, N), 4 * (1 - t)), (dist(M, Q), 1.8 * t))
roof = G('', '', '', w=470, h=280, pad=44).pts(A=A, B=B, C=C, H=H, M=M, N=N, P=P, Q=Q).poly('M N P Q', '#dcebf7').seg('A-B A-C B-C').hi('M-N N-P P-Q Q-M').seg('A-H', BLUE, 2).right('A H C').num('A-H', '1,8 m', 1, .68).dim('B-C', '4 m', 30)
F['lai-chau-de-luyen-06'] = [dieu, roof, parabola(R(380, 290), 190, 246, 3 / 2, [1, 2], 62, 32, 172, 226, 30), bars_vi(['6', '7', '8', '9'], [5, 12, 15, 8], 5, 'Số học sinh', 'Thời gian ngủ (giờ)', 20), chord2(1.9, 34, 'E', 'I', extra='A-C B-C')]
# ------------------------------------------------------------------ Lâm Đồng
def ladder(a, b, c, L, d, w=300, h=430):
    y = math.sqrt(L * L - d * d); f = G('', '', '', w=w, h=h, pad=44).pts(**{a: (0, y), b: (d, 0), c: (0, 0)}); f.line((0, 0), (0, y), 0, .5, INK, 4); f.line((-.7, 0), (d + .8, 0), 0, 0, INK, 2.8)
    return f.hi('%s-%s' % (a, b)).right('%s %s %s' % (a, c, b)).ang('%s %s %s' % (a, b, c), text='?', r=30).num('%s-%s' % (a, b), ('%g m' % L), -1).num('%s-%s' % (c, b), ('%g m' % d).replace('.', ','), 1)
half = G('', '', '', w=470, h=270, pad=50).pts(A=(-8, 0), B=(8, 0), C=(8, 8), D=(-8, 8)).area(arcpts(O, 8, 0, 180), TINT).arc(O, 8, 0, 180, GREEN, 2.4).seg('A-B B-C C-D D-A').num('A-B', '16 m', 1).num('B-C', '8 m', 1)
C = pol(O, 5, 120); H, M = (C[0], 0), mid(A5, C); ok('lam-dong-04', (angle(A5, B5, C), 30), (dist(A5, C), 5), (angle(O, M, C), 90)); ld4 = G('', '', '', w=430, h=300).pts(A=A5, B=B5, O=O, C=C, H=H, M=M).arc('O', 5, 0, 180).seg('A-B C-B').hi('A-C').seg('C-H', BLUE, 2.1).seg('O-M O-C', GREY, 1.9).right('A C B', 'C H B', 'O M C').ang('A B C', text='30°', r=44)
F['lam-dong-de-luyen-04'] = [ladder('A', 'B', 'C', 6, 1.8), half, ld4]
r2 = G('', '', '', w=380, h=330).pts(O=O); r2.ext.append((8.6, 0)); r2.area(arcpts(O, 6.5, 0, 360, 96), TINT).fill(arcpts(O, 5, 0, 360, 96), '#d9efdf').circ('O', 6.5).circ('O', 5, GREEN, 2.2); e = pol(O, 5, 180); r2.st(O, e, BLUE, 2).num((O, e), '5 m', 1); r2.st((5, 0), (6.5, 0), BLUE, 2.4).note((6.5, 0), '1,5 m', 30, 0).text((0, 2.6), 'Bồn hoa').text((0, -5.75), 'Lối đi')
B, C, A = pol(O, 6, 210), pol(O, 6, 330), pol(O, 6, 104); K = (0, -3); ok('lam-dong-05', (angle(B, A, C), 60), (dist(B, C), 6 * r3), (dist(O, K), 3)); ld5 = G('', '', '', w=390, h=390).pts(A=A, B=B, C=C, O=O, K=K).circ('O', 6).seg('A-B B-C C-A').seg('O-B O-C O-K', BLUE, 2).right('O K C').ang('B A C', text='60°', r=28).num('O-B', '6 cm', 1)
F['lam-dong-de-luyen-05'] = [pie([('Bóng đá', 35), ('Cầu lông', 25), ('Bơi lội', 15), ('Bóng chuyền', 25)], hide='Bóng chuyền'), slope('A', 'B', 'H', 1200 * cos(16), 1200 * sin(16), '1200 m', text='16°', ray='x', r=74), r2, ld5]
fan = G('', '', '', w=460, h=270).pts(O=O, A=pol(O, 25, 15), B=pol(O, 25, 165), M=pol(O, 10, 15), N=pol(O, 10, 165)).area(arcpts(O, 25, 15, 165) + arcpts(O, 10, 165, 15), TINT).arc(O, 25, 15, 165, GREEN, 2.4).arc(O, 10, 15, 165, GREEN, 2.4).seg('O-A O-B').ang('A O B', text='150°', r=20).num('O-M', '10 cm', 1).dim('O-B', '25 cm', -26)
y = 2.5 * r3; C, D, H = (2.5, y), (2.5, -y), (2.5, 0); ok('lam-dong-06', (dist(A5, C), 5 * r3), (dist(C, D), 5 * r3), (dist(O, C), dist(C, B5))); ld6 = G('', '', '', w=400, h=400).pts(A=A5, B=B5, O=O, C=C, D=D, H=H).circ('O', 5).seg('A-B').hi('C-D').seg('A-C A-D', GREY, 1.9).seg('O-C O-D B-C B-D', BLUE, 2).right('C H B').tick('O-H H-B')
A, C, B, H = (0, 0), (80, 0), (30, 30 * r3), (30, 0); ok('lam-dong-06-3', (dist(A, B), 60), (angle(B, A, C), 60)); tri6 = G('', '', '', w=470, h=360, pad=62).pts(A=A, B=B, C=C, H=H).poly('A B C').seg('A-B B-C A-C').seg('B-H', BLUE, 2.2).right('B H C').ang('B A C', text='60°', r=28).num('A-B', '60 m', -1).num('A-H', '30 m', 1).dim('A-C', '80 m', 44)
F['lam-dong-de-luyen-06'] = [two_towers(20, 30, 20, 'A', 'K', 'C', 'D', 'B'), fan, ld6, tri6]
# ------------------------------------------------------------------ Lạng Sơn
cable = G('', '', '', w=340, h=400, pad=44).pts(A=(0, 8), B=(0, 0), C=(8 / tan(55), 0)).hi('A-B').seg('A-C', BLUE, 2.3).right('A B C').ang('A C B', text='55°', r=30).num('A-B', '8 m', 1); ground(cable, (-1, 0), (6.8, 0)); ok('dây cáp', (angle(cable.P['A'], cable.P['C'], cable.P['B']), 55))
ab = 40 * tan(62); s4 = river(ab, -40, '', 0, ('C', 'B', 'A'), 62, extra=.3).hi('A-B').seg('B-C', BLUE, 2.2).num('A-C', '40 m', 1)
nen = R(430, 330); cylinder(nen, 82, 148, 276, 36, 10).dimv(132, 148, 276, '8 cm').dot(82, 276).line(82, 276, 118, 276, BLUE, 1.8).text(84, 312, 'r = 3 cm', BLUE, 17).text(82, 128, 'Cây nến', size=17)
cylinder(nen, 290, 52, 276, 92, 24, 116).dimv(396, 116, 276, '15 cm', -1).dot(290, 276).line(290, 276, 382, 276, BLUE, 1.8).text(292, 324, 'r = 10 cm', BLUE, 17).text(290, 22, 'Nồi sáp', size=17)
F['lang-son-de-luyen-04'] = [cable, s4, nen, circle_AH(6, 8.6, 'M', 'N', w=370, h=440, lay='corner', extra=1)]
x = 4.5; y = x * tan(28); house = G('', '', '', w=470, h=230, pad=44).pts(A=(0, y), B=(-x, 0), C=(x, 0), H=(0, 0)).poly('A B C').seg('B-C').hi('A-B A-C').seg('A-H', BLUE, 2).right('A H C').ang('A B C', text='28°', r=46).ang('A C B', text='28°', r=46).dim('B-C', '9 m', 30); ok('mái nhà', (angle(house.P['A'], house.P['B'], house.P['C']), 28))
F['lang-son-de-luyen-05'] = [slope('A', 'B', 'H', math.sqrt(800 ** 2 - 310 ** 2), 310, '800 m', '310 m', '?', hh=270), house, tank(2, .6, '2 m', '0,6 m', u=108), tan_A(118, 'C', 'M', 'N', 'E', blue='A-C C-N', grey='O-E O-C')]
s6 = river(150, 150 / tan(70), '', 0, ('A', 'C', 'B'), 70).hi('A-C').seg('C-B', BLUE, 2.1).num('C-B', '150 m', -1)
drill = R(330, 350); x, t, b, r = 128, 46, 280, 86
drill.path('M%g %gL%g %gA%g %g 0 0 0 %g %gz' % (x, t, x - r, b, r, r * .24, x + r, b), 'none', 0, '#f6e3b4'); cylinder(drill, x, t, b, r, r * .24).line(x, t, x - r, b, ORANGE, 2.2, True).line(x, t, x + r, b, ORANGE, 2.2, True).dot(x, t).dot(x, b).line(x, b, x + r, b, BLUE, 1.8).text(x + r / 2, b - 6, '5 cm', BLUE, 16).dimv(x + r + 26, t, b, '12 cm')
F['lang-son-de-luyen-06'] = [s6, two_towers(20, 30, 25, 'P', 'K', 'Q', 'S'), drill, chord2(1.5, 28, 'K', m='E', extra='A-C B-C C-E', center='I')]
# ------------------------------------------------------------------ Lào Cai
qs = R(480, 452)
def cell(cx, cy, r, q, name, edges=None, tag=True):
    qs.ell(cx, cy, r, r); ks = list(q); P = {k: (cx + r * v[0], cy - r * v[1]) for k, v in q.items()}; g = (sum(p[0] for p in P.values()) / len(P), sum(p[1] for p in P.values()) / len(P))
    for i, k in enumerate(ks): qs.line(*P[k], *P[ks[(i + 1) % len(ks)]], GREEN, 2.5)
    for k in ks: a, b = P[k]; L = math.hypot(a - g[0], b - g[1]); qs.dot(a, b).text(a + 15 * (a - g[0]) / L, b + 15 * (b - g[1]) / L + 6, k, size=18, it=True)
    if 'O' not in q: qs.dot(cx, cy).text(cx + 11, cy + 15, 'O', size=18, it=True)
    qs.text(cx, 214 if cy < 200 else 440, name, size=17)
cell(120, 104, 74, {k: pol(O, 1, z) for k, z in zip('ABCD', (118, 200, 318, 42))}, 'Hình 1')
cell(360, 104, 74, {'M': pol(O, 1, 128), 'N': pol(O, 1, 212), 'P': pol(O, 1, 330), 'Q': (.42, .46)}, 'Hình 2')
tv, dl = [], (88, 92, 84, 96); z = 52
for w_ in dl: tv.append(pol(O, 1 / cos(w_ / 2), z + w_ / 2)); z += w_
for i in range(4): ok('tiếp xúc', near0(foot(O, tv[i], tv[(i + 1) % 4]), O, pol(O, 1, 52 + sum(dl[:i + 1]))), (dist(O, foot(O, tv[i], tv[(i + 1) % 4])), 1))
cell(120, 326, 56, dict(zip('EFGH', tv)), 'Hình 3'); cell(360, 326, 74, {'O': O, 'I': pol(O, 1, 150), 'J': pol(O, 1, 262), 'K': pol(O, 1, 15)}, 'Hình 4')
A, B, M = pol(O, 6, 150), pol(O, 6, 30), (0, 12); ok('lao-cai-04-3', (angle(A, O, B), 120), (angle(O, A, M), 90), (angle(A, M, B), 60))
t3 = hatch(G('', '', '', w=390, h=470), [A, M, B] + arcpts(O, 6, 30, 150), .62).pts(O=O, A=A, B=B, M=M).circ('O', 6).hi('M-A M-B').seg('O-A O-B', BLUE, 2.1).seg('A-B').seg('O-M', GREY, 1.8).right('O A M', 'O B M').ang('A O B', text='120°', r=22)
g4, P, c = gate(12, 9, 27); ok('cổng 04', (c(-4), 5)); K, M = P(-4, 0), P(-4, 5); g4.line(*K, *M, BLUE, 2.3).dot(*K).dot(*M).text(K[0] + 13, K[1] - 9, 'K', size=20, it=True).text(M[0] - 16, M[1] - 2, 'M', size=20, it=True).text(K[0] + 9, (K[1] + M[1]) / 2 + 2, '5 m', BLUE, 17, anchor='start').dimh(P(-6, 0)[0], K[0], K[1] + 15, '2 m', 18).dimh(P(-6, 0)[0], P(6, 0)[0], K[1] + 46, '12 m', 20); g4.h += 22
F['lao-cai-de-luyen-04'] = [solids('nón', 'trụ', 'cầu', 'chóp4'), qs, parabola(R(400, 260), 200, 220, 1 / 4, [2], 60, 62, 182, 196, 30), named(pyr3, 'SABC'), right_tri('D', 'E', 'F', (5, 12), (('D-E', '5 cm', 1), ('F-E', '13 cm', -1)), w=290, h=470), t3, ladder('A', 'B', 'H', 5, 1.8), g4]
A, C, B = (0, 0), (6, 0), (0, 2 * r3); M, H = (3, 0), foot((0, 0), (0, 2 * r3), (6, 0)); ok('lao-cai-05-3', (angle(A, C, B), 30), (dist(M, H), 3), (dist(B, C), 4 * r3), (angle(A, M, H), 60)); assert dist(H, B) < dist(H, C)
seg_ = hatch(G('', '', '', w=430, h=420), arcpts(M, 3, 120, 180), .3).pts(A=A, B=B, C=C, M=M, H=H).circ('M', 3).seg('A-B B-C A-C').hi('A-H').seg('M-H', BLUE, 2.1).right('B A C', 'A H C').ang('A C B', text='30°', r=50)
g5, P, c = gate(10, 6.25, 34); ok('cổng 05', (c(3), 4)); M, N = P(-3, 4), P(3, 4); g5.line(*M, *N, BLUE, 2.3).dot(*M).dot(*N).text(M[0] - 14, M[1] - 4, 'M', size=20, it=True).text(N[0] + 14, N[1] - 4, 'N', size=20, it=True).text(P(-1.2, 0)[0], M[1] - 8, '6 m', BLUE, 17).dimv(P(0, 0)[0], P(0, 6.25)[1], P(0, 0)[1], '').text(P(0, 0)[0] + 9, P(0, 5)[1] + 6, '6,25 m', BLUE, 17, anchor='start').arrow(P(2, 4)[0], P(2, 4)[1], P(2, 0)[0], P(2, 0)[1]).text(P(2, 0)[0] + 9, P(0, 2)[1] + 6, '4 m', BLUE, 17, anchor='start')
F['lao-cai-de-luyen-05'] = [solids('nón', 'trụ', 'lăng4', 'cầu'), named(pyr4, 'SMNPQ'), seg_, two_towers(20, 32, 18, 'A', 'K', 'C', 'D'), g5]
A, B, C, M = [pol(O, 2 * r3, z) for z in (90, 210, 330, 270)]; ok('lao-cai-06-3', (dist(B, C), 6), (dist(A, B), 6), (dist(M, B), 2 * r3), (dist(M, C), 2 * r3))
dd = hatch(G('', '', '', w=390, h=390), arcpts(O, 2 * r3, 210, 330), .36).pts(A=A, B=B, C=C, M=M, O=O).circ('O', 2 * r3).seg('A-B B-C C-A').seg('O-B O-C M-B M-C', BLUE, 2)
A, B, C, H = (-80 / tan(35), 0), (80 / tan(50), 0), (0, 80), (0, 0); ok('flycam 06', (angle(C, A, H), 35), (angle(C, B, H), 50)); fl = G('', '', '', w=480, h=280, pad=40).pts(A=A, B=B, C=C, H=H).seg('A-B').seg('C-H', BLUE, 2.2).hi('C-A C-B').right('A H C').num('C-H', '80 m', -1, .62); fl.st((A[0], 80), (B[0] + 26, 80), GREY, 1.6, True)
fl.items += [('ang', (A[0], 80), C, A, 1, '35°', RED, 56), ('ang', (B[0], 80), C, B, 1, '50°', RED, 34)]
cup = R(360, 330); x, b, u = 130, 268, 24; cylinder(cup, x, 48, b, 4 * u, 23, b - 6 * u); cup.ell(x, b - 3 * u, 3 * u, 3 * u, '#dfe3e8').rim(x, b - 3 * u, 3 * u, 16, GREY, 1.6).dot(x, b - 3 * u).line(x, b - 3 * u, x + 3 * u, b - 3 * u, BLUE, 1.8).text(x + 38, b - 3 * u - 7, '3 cm', BLUE, 16).dot(x, 48).line(x, 48, x + 4 * u, 48, BLUE, 1.8).text(x + 2 * u, 42, '4 cm', BLUE, 16).dimv(x + 4 * u + 24, b - 6 * u, b, '6 cm').line(x + 4 * u, b - 6 * u, x + 4 * u + 30, b - 6 * u, GREY, 1.2, True).line(x + 4 * u, b, x + 4 * u + 30, b, GREY, 1.2, True)
g6, P, c = gate(16, 8, 25); ok('cổng 06', (c(4), 6)); A, B, M, N = P(-8, 0), P(8, 0), P(-4, 6), P(4, 6)
g6.q.insert(0, '<path d="M%g %gL%g %gL%g %gL%g %gz" fill="%s"/>' % (*A, *B, *N, *M, TINT)); g6.line(*M, *N, BLUE, 2.3).line(*A, *M, BLUE, 2.1).line(*B, *N, BLUE, 2.1).dot(*M).dot(*N).text(M[0] - 15, M[1] - 4, 'M', size=20, it=True).text(N[0] + 15, N[1] - 4, 'N', size=20, it=True).arrow(P(2, 6)[0], M[1], P(2, 0)[0], A[1]).text(P(2, 0)[0] + 9, P(0, 3)[1] + 6, '6 m', BLUE, 17, anchor='start').arrow(P(0, 8)[0], P(0, 8)[1], P(0, 0)[0], A[1]).text(P(0, 0)[0] - 9, P(0, 3)[1] + 6, '8 m', BLUE, 17, anchor='end').dimh(A[0], B[0], A[1] + 24, '16 m', 21)
F['lao-cai-de-luyen-06'] = [solids('chóp4', 'lăng4', 'chóp3', 'nón'), named(pyr3, 'SDEF'), dd, fl, cup, g6]
# ------------------------------------------------------------------ Ninh Bình
wall = R(440, 290); wall.rect(24, 24, 392, 20, '#d9a77f').text(220, 16, 'Bức tường', size=16).rect(70, 44, 150, 170, '#d9efdf', 'none', 0).rect(220, 44, 150, 170, '#efe4cf', 'none', 0)
for xx in (70, 220, 370): wall.line(xx, 44, xx, 214, GREEN, 3)
wall.line(70, 214, 370, 214, GREEN, 3).text(145, 136, 'Rau', size=17).text(295, 136, 'Gà', size=17).text(56, 134, 'x', BLUE, 19, True).text(234, 100, 'x', BLUE, 19, True).text(385, 134, 'x', BLUE, 19, True).dimh(70, 370, 236, 'y', 22, True)
A, B, C = pol(O, 5, 108), pol(O, 5, 210), pol(O, 5, 330); E, Q = foot(B, A, C), foot(C, A, B); H = meet(B, E, C, Q); ok('ninh-binh-04', (angle(B, A, C), 60), (dist(E, Q), 2.5 * r3), (angle(A, E, Q), angle(A, B, C)))
nb4 = G('', '', '', w=410, h=400).pts(A=A, B=B, C=C, E=E, F=Q, H=H, O=O).circ('O', 5).seg('A-B B-C C-A').seg('B-E C-F', BLUE, 2.1).hi('E-F').right('B E A', 'C F B')
F['ninh-binh-de-luyen-04'] = [wall, nb4]
p, q_ = 5, 7; A, B, C, D = (0, 0), (16, 0), (16, 16), (0, 16); yard = G('', '', '', w=390, h=390, pad=46).pts(A=A, B=B, C=C, D=D, M=(p, 0), N=(16 - q_, 0)); yard.area([A, B, C, D], '#e6f3dc'); yard.fill([A] + arcpts(A, p, 0, 90), WATER).fill([C] + arcpts(C, p, 180, 270), WATER).fill([B] + arcpts(B, q_, 90, 180), '#f7d3dc').fill([D] + arcpts(D, q_, 270, 360), '#f7d3dc')
yard.arc(A, p, 0, 90, BLUE, 2.2).arc(C, p, 180, 270, BLUE, 2.2).arc(B, q_, 90, 180, RED, 2.2).arc(D, q_, 270, 360, RED, 2.2).seg('A-B B-C C-D D-A').note((p / 2, 0), 'x', 0, 17).note((8, 0), '4 m', 0, 17).note((16 - q_ / 2, 0), 'y', 0, 17).text((1.7, 1.6), 'Bể cá').text((14.3, 14.4), 'Bể cá').text((13.4, 2.4), 'Hoa').text((2.6, 13.6), 'Hoa').text((8, 8), 'Cỏ')
C, D, M = (0, 5), (0, -5), pol(O, 5, -46); E = meet(A5, M, C, D); ok('ninh-binh-05', (dist(A5, E) * dist(A5, M), 50), (angle(D, O, M), 2 * angle(D, A5, M))); assert -5 < E[1] < 0
F['ninh-binh-de-luyen-05'] = [yard, G('', '', '', w=400, h=400).pts(A=A5, B=B5, C=C, D=D, M=M, E=E, O=O).circ('O', 5).seg('A-B C-D').hi('A-M').seg('M-B', BLUE, 2.1).seg('O-M', BLUE, 2.1).seg('A-D', GREY, 1.8).right('B O C', 'A M B')]
p = 4.2; q_ = 10 - p; A, B, C, D = (0, 0), (24, 0), (24, 9), (0, 9); land = G('', '', '', w=480, h=270, pad=46).pts(A=A, B=B, C=C, D=D, M=(2 * p, 0), N=(2 * p + 4, 0)); land.area([A, B, C, D], '#f3ead8'); land.fill(arcpts((p, 0), p, 0, 180), WATER).fill(arcpts((24 - q_, 0), q_, 0, 180), '#dff0d3'); land.arc((p, 0), p, 0, 180, BLUE, 2.3).arc((24 - q_, 0), q_, 0, 180, GREEN, 2.3).seg('A-B B-C C-D D-A').text((p, 1.8), 'Hồ cá').text((24 - q_, 2.4), 'Hồ sen').num('A-D', '9 m', -1).dim('D-C', '24 m', -26).note((p, 0), '2x', 0, 17).note((2 * p + 2, 0), '4 m', 0, 17).note((24 - q_, 0), '2y', 0, 17)
C = pol(O, 5, 60); M = (10, 0); D = meet(M, C, A5, (-5, 1)); ok('ninh-binh-06', (angle(O, C, M), 90), (dist(D, A5), 5 * r3), (dist(M, D), 10 * r3), (angle(A5, D, C), 2 * angle(C, A5, B5)))
nb6 = G('', '', '', w=480, h=430).pts(A=A5, B=B5, O=O, C=C, M=M, D=D).circ('O', 5).seg('A-M'); nb6.line('A', 'D', .9, .8); F['ninh-binh-de-luyen-06'] = [land, nb6.hi('M-D').seg('O-C O-D A-C', BLUE, 2).right('M A D', 'O C M')]
# ------------------------------------------------------------------ Phú Thọ
A, B, C, D = [pol(O, 5, z) for z in (228, 312, 116, 58)]; ok('phu-tho-04-10', (angle(A, C, B), 42), (angle(A, D, B), 42)); c4 = G('', '', '', w=370, h=370).pts(O=O, A=A, B=B, C=C, D=D).circ('O', 5).seg('A-B').seg('C-A C-B').seg('D-A D-B', BLUE, 2).ang('A C B', text='42°', r=34).ang('A D B', text='?', r=34)
ball = R(270, 280); sphere(ball, 135, 122, 96).dimh(39, 231, 236, '22 cm', 22).line(39, 122, 39, 240, GREY, 1.2, True).line(231, 122, 231, 240, GREY, 1.2, True)
F['phu-tho-de-luyen-04'] = [right_tri('A', 'B', 'C', (5, 12), (('A-B', '5 cm', 1), ('C-A', '12 cm', 1)), w=290, h=460), c4, ball, tan_A(114, 'D', 'C', i='H', blue='A-D', grey='O-H O-C')]
hill = R(480, 180); xx, yy = 400 * cos(15), 400 * sin(15); hill.path('M40 146H%gV%gz' % (40 + xx, 146 - yy), INK, 2, '#e6f3dc').line(40, 146, 40 + xx, 146 - yy, GREEN, 3.2).path('M%g 146v-12h12' % (40 + xx - 12), RED, 1.7).path('M112 146A72 72 0 0 0 %g %g' % (40 + 72 * cos(15), 146 - 72 * sin(15)), RED, 1.8).text(134, 140, '15°', RED, 17).text(40 + xx / 2 - 10, 146 - yy / 2 - 12, '50 m', BLUE, 18).text(40 + xx + 14, 146 - yy / 2 + 6, '?', BLUE, 19)
qd = G('', '', '', w=370, h=370).pts(O=O, M=pol(O, 5, 152), N=pol(O, 5, 98), P=pol(O, 5, 32), Q=pol(O, 5, 258)).circ('O', 5).seg('M-N N-P P-Q Q-M').ang('M N P', r=22).ang('M Q P', r=26); ok('phu-tho-05-10', (angle(qd.P['M'], qd.P['N'], qd.P['P']), 120), (angle(qd.P['M'], qd.P['Q'], qd.P['P']), 60))
silo = R(330, 380); x, t, b, r, v = 122, 40, 250, 84, 334; silo.ell(x, t, r, 21).line(x - r, t, x - r, b).line(x + r, t, x + r, b).rim(x, b, r, 21).line(x - r, b, x, v).line(x + r, b, x, v).dot(x, t).line(x, t, x + r, t, BLUE, 1.8).text(x + r / 2 - 4, t - 5, '1,5 m', BLUE, 16).dimv(x + r + 28, t, b, '3 m').dimv(x + r + 28, b, v, '1,2 m').line(x, v, x + r + 34, v, GREY, 1.2, True).line(x + r, b, x + r + 34, b, GREY, 1.2, True)
F['phu-tho-de-luyen-05'] = [hill, qd, silo, vien(), chord2(1.6, 30, 'E', extra='A-C B-C C-M', center='I')]
two = R(510, 340); x, t, r, v = 108, 48, 78, 48 + 12 * 19; two.path('M%g %gL%g %gL%g %gz' % (x - r, t, x, v, x + r, t), 'none', 0, WATER).ell(x, t, r, 22, WATER2, BLUE, 1.5).line(x - r, t, x, v).line(x + r, t, x, v).dot(x, t).line(x, t, x + r, t, BLUE, 1.8).text(x + r / 2, t - 5, '6 cm', BLUE, 16).dimv(x + r + 22, t, v, '12 cm').line(x, v, x + r + 28, v, GREY, 1.2, True).text(x, v + 26, 'Ly hình nón', size=17)
x, r, b = 330, 56, v; cylinder(two, x, b - 190, b, r, 14, b - 128).dimv(x + r + 18, b - 128, b, 'h', 1, True).dot(x, b).line(x, b, x + r, b, BLUE, 1.8).text(x + r / 2 - 6, b - 17, '4 cm', BLUE, 15).dimv(x + r + 58, b - 190, b, '10 cm').text(x, v + 38, 'Cốc hình trụ', size=17)
C, M = (-2, 0), pol(O, 5, 78); N = (-2, math.sqrt(21)); Q, E, P = meet(A5, M, C, N), meet(B5, M, C, N), (-9, 0); o = (-7, (Q[1] + E[1]) / 2); ok('phu-tho-06', (dist(C, E) * dist(C, Q), 21), (dist(o, A5), dist(o, E)), (dist(o, P), dist(o, Q)), (angle(A5, M, B5), 90), (dot(sub(B5, Q), sub(A5, E)), 0)); assert 0 < Q[1] < N[1] < E[1]
pt6 = G('', '', '', w=480, h=400).pts(A=A5, B=B5, O=O, C=C, N=N, M=M, F=Q, E=E, P=P).arc('O', 5, 0, 180).circ(o, dist(o, E), GREY, 1.6, True).seg('P-B'); pt6.line('C', 'E', .8, 1.6); pt6.text((-2, E[1] + 1.5), 'd', 12, 0).hi('B-E').seg('A-M', BLUE, 2.1).seg('A-E B-F', GREY, 1.8).right('E C B', 'A M B')
F['phu-tho-de-luyen-06'] = [chordH(5, 3), two, pt6]
# ------------------------------------------------------------------ Quảng Ngãi
pipe = R(470, 260); yc, r, x1, x2 = 110, 78, 70, 340; e = r * .34; k = .8
pipe.path('M%g %gH%gA%g %g 0 0 1 %g %gH%g' % (x1, yc - r, x2, e, r, x2, yc + r, x1), INK, 2.2, '#e8eaec').ell(x1, yc, e, r, '#cfd4d8').ell(x1, yc, e * k, r * k, '#ffffff').line(x1, yc - r * k, x2, yc - r * k, GREY, 1.4, True).line(x1, yc + r * k, x2, yc + r * k, GREY, 1.4, True)
pipe.path('M%g %gA%g %g 0 0 0 %g %g' % (x2, yc - r, e, r, x2, yc + r), GREY, 1.4, 'none', True).dimh(x1, x2, yc + r + 24, '2 m', 22).dimv(x2 + e + 26, yc - r, yc + r, '1 m').arrow(x1 + e + 16, yc - r * k, x1 + e + 16, yc + r * k).text(x1 + e + 26, yc + 6, '0,8 m', BLUE, 17, anchor='start')
def cream(rr, hh, lab_r, lab_h, u, fill='#fdf0dc', up=True, w=300):
    """hình nón đỉnh ở dưới, nửa hình cầu úp lên miệng"""
    r = rr * u; x, y = 30 + r, 26 + r; f = R(w, y + hh * u + 26); f.path('M%g %gA%g %g 0 0 1 %g %gL%g %gz' % (x - r, y, r, r, x + r, y, x, y + hh * u), INK, 2.2, fill).rim(x, y, r, r * .24).dot(x, y).line(x, y, x + r, y, BLUE, 1.8).text(x + r / 2, y - 6, lab_r, BLUE, 16)
    return f.dimv(x + r + 24, y, y + hh * u, lab_h).line(x, y + hh * u, x + r + 30, y + hh * u, GREY, 1.2, True)
F['quang-ngai-de-luyen-04'] = [pipe, cream(2.5, 10, '2,5 cm', '10 cm', 26, w=250), chord2(-1.8, 52, 'E'), parabola(R(380, 300), 190, 252, 2, [1, 2], 62, 25, 172, 232, 30)]
A, B, C, M = (0, 0), (0, 5), (7.6, 0), (2.4, 0); o = mid(M, C); r = dist(o, C); E, D = foot(M, B, C), foot(C, B, M); K = meet(A, B, C, D); ok('quang-ngai-05', (dist(o, D), r), (dist(o, E), r), (dist(B, E) * dist(B, C), dist(B, M) * dist(B, D)), near0(M, K, E)); assert D[1] < 0 and K[1] < 0
qn5 = G('', '', '', w=430, h=480).pts(A=A, B=B, C=C, M=M, D=D, E=E, K=K).circ(o, r, GREEN, 2).seg('B-K B-C A-C').hi('B-D').seg('C-K', BLUE, 2.1).aux('K-E').right('B A C', 'M E C', 'M D C')
F['quang-ngai-de-luyen-05'] = [vien(), cream(3, 4, '3 cm', '4 cm', 30, '#f0dcc0'), qn5, parabola(R(400, 292), 200, 58, -1 / 2, [2, 4], 38, 25, 182, 46, 224)]
bowl = R(480, 260); x, y, r = 130, 62, 96; bowl.path('M%g %gA%g %g 0 0 0 %g %gz' % (x - r, y, r, r, x + r, y), INK, 2.4, WATER).ell(x, y, r, 20, WATER2, BLUE, 1.6).dot(x, y).line(x, y, x + r, y, BLUE, 1.8).text(x + r / 2, y - 5, '9 cm', BLUE, 16).text(x, y + r + 28, 'Bát', size=17)
u = r / 9; x = 344; a, hh = 4.5 * u, 8 * u; bowl.path('M%g %gL%g %gL%g %gz' % (x - a, y, x, y + hh, x + a, y), 'none', 0, WATER).ell(x, y, a, 11, WATER2, BLUE, 1.6).line(x - a, y, x, y + hh).line(x + a, y, x, y + hh).dot(x, y).line(x, y, x + a, y, BLUE, 1.8).text(x + a / 2, y - 14, '4,5 cm', BLUE, 16).dimv(x + a + 22, y, y + hh, '8 cm').line(x, y + hh, x + a + 28, y + hh, GREY, 1.2, True).text(x, y + r + 28, 'Ly', size=17)
F['quang-ngai-de-luyen-06'] = [bowl, tan_A(114, 'C', 'D', 'I', h='H', blue='C-H I-C', grey='A-C O-C O-I', ray=''), parabola(R(400, 290), 200, 246, 1 / 3, [3, 6], 26, 16.5, 182, 226, 30)]

if __name__ == '__main__': write(F, *sys.argv[1:3])
