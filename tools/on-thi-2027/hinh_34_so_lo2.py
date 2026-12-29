#!/usr/bin/env python3
"""115 hình của 30 đề luyện 04–06: An Giang, Bắc Ninh, Cà Mau, Cần Thơ, Cao Bằng, Đắk Lắk, Điện Biên, Đồng Tháp, Hà Tĩnh, Hưng Yên (29/12/2026).
Mọi điểm tính từ giả thiết, điều phải chứng minh được thử lại bằng số (ok); hình ở đề không ghi đáp số.
  python3 tools/on-thi-2027/hinh_34_so_lo2.py <thư mục .md đã sửa> <hinh.json>   -> dùng với them.py --hinh"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from but_ve import *
A5, B5, TINT = (-5, 0), (5, 0), '#f7d9a6'
near0 = lambda p, a, b: (dist(p, foot(p, a, b)), 0)
arcpts = lambda c, r, a, b, n=48: [pol(c, r, a + (b - a) * j / n) for j in range(n + 1)]

# ------------------------------------------------------------------ các dựng hình dùng nhiều lần
def two_tangents(deg, t, p, q, rays=('x', 'y'), full=False, w=430, h=400, r=5):
    """đường tròn đường kính AB, tiếp tuyến tại t cắt tiếp tuyến tại A ở p, tiếp tuyến tại B ở q"""
    A, B = (-r, 0), (r, 0); T = pol(O, r, deg); P, Q = (-r, (r * r + r * T[0]) / T[1]), (r, (r * r - r * T[0]) / T[1])
    ok('hai tiếp tuyến', (angle(P, O, Q), 90), (P[1] * Q[1], r * r), (dist(P, T), P[1]), (dist(Q, T), Q[1]), near0(T, P, Q))
    f = G('', '', '', w=w, h=h).pts(A=A, B=B, O=O, **{t: T, p: P, q: Q}); top = max(P[1], Q[1]) + .18 * r
    f.circ('O', r) if full else f.arc('O', r, 0, 180)
    f.seg('A-B'); f.ray('A', p, top - P[1], rays[0]) if rays else f.line('A', p, .9 if full else 0, .7); f.ray('B', q, top - Q[1], rays[1]) if rays else f.line('B', q, .9 if full else 0, .7)
    return f.hi('%s-%s' % (p, q)).seg('O-%s O-%s' % (p, q), BLUE, 2).seg('O-' + t, GREY, 1.9).right('B A ' + p, 'A B ' + q, 'O %s %s' % (t, q))
def chord(hx, deg, e, m='M', half='BC', extra='', w=420, h=400):
    """đường kính AB, dây CD vuông góc AB tại H(hx;0); m trên cung nhỏ BC (nối Am) hoặc AC (nối Bm) cắt CD tại e"""
    y = math.sqrt(25 - hx * hx); C, D, H, M = (hx, y), (hx, -y), (hx, 0), pol(O, 5, deg); Fp, Fn, other = (A5, 'A', 'B') if half == 'BC' else (B5, 'B', 'A'); E = meet(Fp, M, C, D)
    ok('dây và đường kính', (dist(Fp, E) * dist(Fp, M), dist(Fp, H) * 10), (dist(Fp, E) * dist(Fp, M), dist(Fp, C) ** 2), (angle(A5, M, B5), 90))
    assert 0 < E[1] < y
    f = G('', '', '', w=w, h=h).pts(A=A5, B=B5, C=C, D=D, H=H, O=O, **{m: M, e: E}).circ('O', 5).seg('A-B C-D').hi('%s-%s' % (Fn, m)).seg('%s-%s' % (m, other), BLUE, 2)
    if extra: f.seg(extra, GREY, 1.8)
    return f.right('C H %s' % other, 'A %s B' % m)
def pair(r, half, extra='', w=470, h=340, ang='', nums=(), mm='M'):
    """hai tiếp tuyến MA, MB, góc AMB = 2·half; M ở bên phải"""
    M = (r / math.sin(math.radians(half)), 0); a, b = sorted(tangents(M, O, r), key=lambda p: -p[1]); ok('hai tiếp tuyến từ M', (angle(a, M, b), 2 * half), (dist(M, a), dist(M, b)), (angle(O, a, M), 90))
    f = G('', '', '', w=w, h=h).pts(O=O, M=M, A=a, B=b).circ('O', r).hi('M-A M-B')
    if extra: f.seg(extra, BLUE, 2)
    if ang:                                    # số đo đặt lệch khỏi đoạn OM nằm trên tia phân giác
        t, s, rr = ang; v = t.split()[1]; mid_ = {'M': -1, 'O': 1}[v]; on = 'O-M' in extra and t.split()[0] + t.split()[2] in ('AB', 'BA')
        f.ang(t, text='' if on else s, r=rr)
        if on: f.items.append(('note', f.p(v), s, mid_ * (rr + 21), -11))
    for ab, s, side in nums: f.num(ab, s, side)
    return f
def right_tri(a, b, c, legs, nums, ang=None, w=450, h=310):
    """tam giác vuông đỉnh a ở góc dưới, b nằm ngang bên phải, c thẳng đứng; nums = [(cạnh, chữ, phía)]"""
    x, y = legs; f = G('', '', '', w=w, h=h, pad=60 if nums else 34).pts(**{a: (0, 0), b: (x, 0), c: (0, y)}).poly('%s %s %s' % (a, b, c)).seg('%s-%s %s-%s %s-%s' % (a, b, b, c, c, a)).right('%s %s %s' % (b, a, c))
    for ab, s, side in nums: f.num(ab, s, side)
    if ang: f.ang(ang[0], text=ang[1], r=ang[2])
    return f
def quad(a, b, c, d, diag='', w=400, h=380, marks=(), r=5):
    """tứ giác nội tiếp, đỉnh ở các góc a, b, c, d trên đường tròn"""
    f = G('', '', '', w=w, h=h).pts(A=pol(O, r, a), B=pol(O, r, b), C=pol(O, r, c), D=pol(O, r, d)).circ(O, r).seg('A-B B-C C-D D-A')
    if diag: f.seg(diag, BLUE, 2)
    for t, s, rr in marks: f.ang(t, text=s, r=rr)
    return f
def circle_AH(b, c, m, n, w=450, h=330, flip=True, lay='flat', cen='', extra='', marks=()):
    """tam giác vuông tại A, đường cao AH, đường tròn đường kính AH cắt AB tại m, AC tại n; lay: flat (BC nằm ngang) | corner (B phải, C trên)"""
    if lay == 'flat': a = math.hypot(b, c); A, B, C = (b * b / a, b * c / a), (0, 0), (a, 0)
    else: A, B, C = (0, 0), (b, 0), (0, c)
    H = foot(A, B, C); o = mid(A, H); M, N = foot(H, A, B), foot(H, A, C)
    ok('đường tròn đường kính AH', (dist(o, M), dist(A, H) / 2), (dist(o, N), dist(A, H) / 2), (dist(M, N), dist(A, H)), (dist(A, M) * b, dist(A, N) * c), (dist(A, H) * math.hypot(b, c), b * c))
    f = G('', '', '', w=w, h=h).pts(A=A, B=B, C=C, H=H, **{m: M, n: N}, **({cen: o} if cen else {})).poly('A %s H %s' % (m, n)).circ(o, dist(A, H) / 2, GREEN, 1.9).seg('A-B B-C C-A').seg('A-H', BLUE, 2.2)
    if extra: f.seg('H-%s H-%s' % (m, n), BLUE, 1.9).hi('%s-%s' % (m, n))
    return f.right('B A C', 'A H C')
def tank(L, R_, lab_L, lab_r, dia=False, u=42):
    """bồn nằm ngang: hình trụ dài L, hai đầu là hai nửa hình cầu bán kính R_ (đơn vị vẽ)"""
    r = R_ * u; x1, x2, yc = 40 + r, 40 + r + L * u, 26 + r; f = R(x2 + r + 40, yc + r + 62)
    f.path('M%g %gH%gA%g %g 0 0 1 %g %gH%gA%g %g 0 0 1 %g %gz' % (x1, yc - r, x2, r, r, x2, yc + r, x1, r, r, x1, yc - r), INK, 2.2, WATER); e = r * .28
    for xx in (x1, x2): f.path('M%g %gA%g %g 0 0 0 %g %g' % (xx, yc - r, e, r, xx, yc + r), GREY, 1.7, 'none', xx == x2).path('M%g %gA%g %g 0 0 1 %g %g' % (xx, yc - r, e, r, xx, yc + r), GREY, 1.7, 'none', xx == x1)
    if dia: f.arrow((x1 + x2) / 2, yc - r, (x1 + x2) / 2, yc + r).text((x1 + x2) / 2 + 10, yc + 6, lab_r, BLUE, 17, anchor='start')
    else: f.dot(x1, yc).line(x1, yc, x1, yc - r, BLUE, 1.8).text(x1 + e + 8, yc - r / 2 + 6, lab_r, BLUE, 17, anchor='start')
    return f.dimh(x1, x2, yc + r + 24, lab_L, 22)
def cone_glass(r, h, wat, u=20, flat=False):
    """ly hình nón đỉnh ở dưới; flat: chỉ vẽ mặt cắt dọc"""
    x, top = 64 + r * u, 46; f = R(2 * r * u + 210, top + h * u + 26); S = (x, top + h * u); a, b = r * u, r * u * wat / h; yw = S[1] - wat * u
    if flat: f.path('M%g %gL%g %gL%g %gz' % (x - b, yw, *S, x + b, yw), 'none', 0, WATER).line(x - b, yw, x + b, yw, BLUE, 1.8).line(x - a, top, x + a, top).line(x, top, *S, GREY, 1.5, True).path('M%g %gv12h12' % (x, top), RED, 1.6)
    else: f.path('M%g %gA%g %g 0 0 0 %g %gL%g %gz' % (x - b, yw, b, b * .2, x + b, yw, *S), 'none', 0, WATER).ell(x, yw, b, b * .2, WATER2, BLUE, 1.5).ell(x, top, a, a * .2)
    f.line(x - a, top, *S).line(x + a, top, *S).line(x, top, x + a, top, BLUE, 1.8).dot(x, top).text(x + a / 2, top - 6 if flat else top - 22, '%g cm' % r, BLUE, 17)
    f.dimv(x + a + 26, top, S[1], '%g cm' % h).dimv(x - a - 4, yw, S[1], '%g cm' % wat, -1)
    return f.text(x, S[1] + 19, 'S', size=18, it=True) if flat else f
def tower(a1, a2, d, na, nb, foot_, top_, label, w=470, h=330):
    """hai điểm na, nb cùng phía chân tháp, nhìn đỉnh với góc a1 < a2, cách nhau d"""
    t1, t2 = math.tan(math.radians(a1)), math.tan(math.radians(a2)); y = d * t1 * t2 / (t2 - t1); q = {foot_: (0, 0), top_: (0, y), nb: (-y / t2, 0), na: (-y / t2 - d, 0)}
    ok('tháp', (angle(q[top_], q[na], q[foot_]), a1), (angle(q[top_], q[nb], q[foot_]), a2)); f = G('', '', '', w=w, h=h).pts(**q)
    return f.seg('%s-%s' % (na, foot_)).hi('%s-%s' % (top_, foot_)).seg('%s-%s %s-%s' % (na, top_, nb, top_), BLUE, 2).right('%s %s %s' % (na, foot_, top_)).ang('%s %s %s' % (foot_, na, top_), text='%d°' % a1, r=40).ang('%s %s %s' % (foot_, nb, top_), text='%d°' % a2, r=30).num('%s-%s' % (na, nb), label, 1)
def tangent_A(deg, w=430, h=430):
    """tiếp tuyến tại A cắt BC tại D, E trung điểm AD (EC là tiếp tuyến)"""
    C = pol(O, 5, deg); D = meet(B5, C, A5, (-5, 1)); E = mid(A5, D); ok('tiếp tuyến tại A', (angle(A5, C, B5), 90), (dist(E, C), dist(E, A5)), (angle(O, C, E), 90), (dist(B5, C) * dist(B5, D), 100))
    f = G('', '', '', w=w, h=h).pts(A=A5, B=B5, O=O, C=C, D=D, E=E).circ('O', 5).seg('A-B'); f.line('A', 'D', .9, .7)
    return f.hi('B-D').seg('A-C', BLUE, 2.1).seg('O-C E-C O-E', GREY, 1.9).right('B A D', 'A C B')
def ground(f, a, b): f.line(a, b, 0, 0, INK, 2.8); return f

F = {}
# ------------------------------------------------------------------ An Giang
f = R(330, 372); x, t, a = 128, 44, 74; f.path('M%g %gV%gL%g %gL%g %gV%gz' % (x - a, t, t + 210, x, t + 262, x + a, t + 210, t), 'none', 0, SAND)
f.ell(x, t, a, 17, '#f3e2bd').line(x - a, t, x - a, t + 210).line(x + a, t, x + a, t + 210).rim(x, t + 210, a, 17).line(x - a, t + 210, x, t + 262).line(x + a, t + 210, x, t + 262).dimv(x + a + 26, t, t + 210, '6 m').dimv(x + a + 26, t + 210, t + 262, '1,5 m').arrow(x - a, t + 292, x + a, t + 292).text(x, t + 314, '4 m', BLUE, 18)
F['an-giang-de-luyen-04'] = [chord(2.1, 33, 'F', 'E', extra='A-C'), f]
M = (10.5, 0); A = max(tangents(M, O, 5), key=lambda p: p[1]); C, D = cut(M, pol(M, 1, 191), O, 5); H = mid(C, D); ok('an-giang-05', (dist(M, A) ** 2, dist(M, C) * dist(M, D)), (angle(M, H, O), 90), (angle(O, A, M), 90)); assert dist(M, C) < dist(M, D)
F['an-giang-de-luyen-05'] = [G('', '', '', w=470, h=350).pts(M=M, A=A, C=C, D=D, H=H, O=O).circ('O', 5).seg('M-O').hi('M-A').seg('M-D', BLUE, 2.3).seg('O-A O-H O-C', GREY, 1.9).right('O A M'), tank(4, 1, '4 m', '1 m')]
f = R(430, 330); f.rect(40, 30, 350, 270, '#efe4cf').rect(72, 62, 286, 206, '#d9efdf', GREEN).text(215, 172, 'Phần trồng rau', size=18).text(215, 290, 'Lối đi', size=17)
f.arrow(40, 165, 72, 165).text(56, 158, '1 m', BLUE, 16).arrow(358, 165, 390, 165).text(374, 158, '1 m', BLUE, 16).arrow(130, 30, 130, 62).text(140, 52, '1 m', BLUE, 16, anchor='start').arrow(130, 268, 130, 300).text(140, 290, '1 m', BLUE, 16, anchor='start')
F['an-giang-de-luyen-06'] = [f, tangent_A(118), cone_glass(4, 12, 9)]
# ------------------------------------------------------------------ Bắc Ninh
g = G('', '', '', w=360, h=360).pts(O=O, A=pol(O, 5, 100), B=pol(O, 5, 235), C=pol(O, 5, 305)); ok('bac-ninh-04-1', (angle(g.P['B'], g.P['A'], g.P['C']), 35)); g.circ('O', 5).seg('A-B A-C').seg('O-B O-C', BLUE, 2).ang('B A C', text='35°', r=30)
tree = G('', '', '', w=360, h=390, pad=40).pts(A=(0, 9 * math.tan(math.radians(52))), B=(0, 0), C=(9, 0)).hi('A-B').seg('A-C', '#d99a1c', 2.2).right('A B C').ang('A C B', text='52°', r=32).num('B-C', '9 m', 1); ground(tree, (-1, 0), (10, 0))
A, B, C, D = (0, 0), (4, 0), (4, 4), (0, 4); leaf = G('', '', '', w=340, h=340).pts(A=A, B=B, C=C, D=D); leaf.area([A] + arcpts(C, 4, 270, 180), TINT).area([C] + arcpts(A, 4, 0, 90), TINT).arc(A, 4, 0, 90, GREEN, 2.4).arc(C, 4, 180, 270, GREEN, 2.4).seg('A-B B-C C-D D-A').num('A-B', '4 cm', 1)
path = R(330, 330); path.rect(30, 30, 260, 260, '#e9cf9f').rect(62, 62, 196, 196, '#d9efdf', GREEN).text(160, 166, '64 m²', size=20).text(160, 281, 'Lối đi', size=17).arrow(30, 160, 62, 160).text(46, 152, '1 m', BLUE, 16)
F['bac-ninh-de-luyen-04'] = [g, pie([('Trà sữa', 32), ('Nước cam', 28), ('Sữa chua', 18), ('Nước lọc', 22)], hide='Nước lọc'), parabola(R(400, 280), 200, 56, -1 / 4, [2, 4], 36, 36, 182, 40, 200), bars(['Khối 6', 'Khối 7', 'Khối 8', 'Khối 9'], [[120, 95, 140, 105]], 20, 'Số sách (cuốn)', 'Khối', ymax=160), tree, leaf,
    hist([0, 5, 10, 15, 20], [30, 40, 20, 10], 'Thời gian chờ (phút)'), path, two_tangents(118, 'C', 'M', 'N', None, True)]
g = G('', '', '', w=360, h=360).pts(O=O, A=pol(O, 5, 205), B=pol(O, 5, 335), C=pol(O, 5, 105)); ok('bac-ninh-05-1', (angle(O, g.P['A'], g.P['B']), 25), (angle(g.P['A'], g.P['C'], g.P['B']), 65)); g.circ('O', 5).seg('A-B').seg('C-A C-B').seg('O-A O-B', BLUE, 2).ang('O A B', text='25°', r=36)
def kite(P, Q, S, deg, label, lift, names):
    """dây diều: tay cầm P cao lift so với mặt đất"""
    f = G('', '', '', w=430, h=400).pts(**dict(zip(names, (P, Q, S)))); g0 = (S[0], 0)
    f.seg('%s-%s' % (names[0], names[1]), GREEN, 3).seg('%s-%s' % (names[1], names[2]), BLUE, 2.4).aux('%s-%s' % (names[0], names[2])).right('%s %s %s' % (names[0], names[2], names[1])).ang('%s %s %s' % (names[2], names[0], names[1]), text='%d°' % deg, r=42).num('%s-%s' % names[:2], label, -1)
    f.line((-.9, 0), (S[0] + .9, 0), 0, 0, INK, 2.8); f.st(P, (0, 0), GREY, 1.8, True).num((P, (0, 0)), lift, 1); return f.st(S, g0, GREY, 1.8, True).num((S, g0), lift, -1)
T = (0, 1.3); K = pol(T, 10, 42); I = (K[0], 1.3); ok('bac-ninh-05', (angle(K, T, I), 42))
r3 = math.sqrt(3); A, B, C = (0, 3 * r3), (-3, 0), (3, 0); I0 = (0, r3); ri = 2 * r3 - 3; ok('bac-ninh-05-27', (dist(I0, A), ri + 3), (dist(I0, B), ri + 3), (dist(I0, C), ri + 3), (9 * r3 - 4.5 * math.pi - math.pi * ri ** 2, 9 * r3 - (51 / 2 - 12 * r3) * math.pi))
fan3 = G('', '', '', w=400, h=360).pts(A=A, B=B, C=C, I=I0).poly('A B C', TINT); fan3.fill([A] + arcpts(A, 3, 240, 300)).fill([B] + arcpts(B, 3, 0, 60)).fill([C] + arcpts(C, 3, 120, 180)).fill(arcpts(I0, ri, 0, 360)).arc(A, 3, 240, 300, GREEN, 2.3).arc(B, 3, 0, 60, GREEN, 2.3).arc(C, 3, 120, 180, GREEN, 2.3).circ('I', ri, BLUE, 2.2).seg('A-B B-C C-A').num('A-B', '3 cm', -1, .75)
F['bac-ninh-de-luyen-05'] = [g, pie([('Ăn uống', 40), ('Học tập', 20), ('Điện, nước', 12), ('Khoản khác', 28)], hide='Khoản khác'), parabola(R(380, 330), 190, 290, 3, [1, 2], 62, 18, 172, 262, 34), polyline(['Tháng %d' % i for i in range(5, 10)], [180, 240, 300, 320, 210], 50, 'Lượng mưa (mm)', 'Tháng', 350),
    kite(T, K, I, 42, '80 m', '1,2 m', ('T', 'K', 'I')), fan3, hist([0, 3, 6, 9, 12], [24, 36, 28, 12], 'Quãng đường (km)'), chord(1.9, 134, 'K', 'E', 'AC', 'A-C B-C')]
g = G('', '', '', w=370, h=370).pts(O=O, A=pol(O, 5, 190), B=pol(O, 5, 350), C=pol(O, 5, 46)); ok('bac-ninh-06-1', (angle(g.P['B'], g.P['A'], g.P['C']), 28), (angle(g.P['A'], g.P['B'], g.P['C']), 72)); g.circ('O', 5).seg('A-B B-C C-A').ang('B A C', text='28°', r=40).ang('A B C', text='72°', r=28)
P, r_ = (30 / 7, 12 / 7), 6 / 7; ok('arbelos', (dist(P, (2, 0)), 2 + r_), (dist(P, (5, 0)), 1 + r_), (dist(P, (3, 0)), 3 - r_))
arb = G('', '', '', w=460, h=270).pts(A=(0, 0), B=(6, 0), C=(4, 0), I=P); arb.area(arcpts((3, 0), 3, 0, 180), TINT).fill(arcpts((2, 0), 2, 0, 180)).fill(arcpts((5, 0), 1, 0, 180)).fill(arcpts(P, r_, 0, 360)).arc((3, 0), 3, 0, 180).arc((2, 0), 2, 0, 180, GREEN, 2.3).arc((5, 0), 1, 0, 180, GREEN, 2.3).circ('I', r_, BLUE, 2.2).seg('A-B').num('A-C', '4 cm', 1).num('C-B', '2 cm', 1)
cross = R(440, 320); u, x0, y0 = 11, 78, 34; X, Y, xx = 30 * u, 20 * u, 26
cross.rect(x0, y0, X, Y, '#e9cf9f', 'none', 0)
for (a, b), (c, d) in [((0, 130), (0, 90)), ((130 + xx, X), (0, 90)), ((0, 130), (90 + xx, Y)), ((130 + xx, X), (90 + xx, Y))]: cross.rect(x0 + a, y0 + c, b - a, d - c, '#cfe6d3', GREEN, 1.6)
cross.rect(x0, y0, X, Y).dimh(x0, x0 + X, y0 + Y + 20, '30 m', 21).dimv(x0 - 18, y0, y0 + Y, '20 m', -1).text(x0 + 130 + xx / 2, y0 - 9, 'x', BLUE, 19, True).text(x0 + X + 14, y0 + 90 + xx / 2 + 6, 'x', BLUE, 19, True)
A, B, C, D, E = (0, 5), (5, 5), (5, 0), (0, 0), (5, 2.6); H = foot(B, D, E); K = meet(B, H, D, C); ok('bac-ninh-06-4', (angle(B, H, D), 90), (dist(K, C) * dist(K, D), dist(K, H) * dist(K, B)), near0(H, B, K)); assert H[0] > 5 and K[0] > 5
sq = G('', '', '', w=460, h=360).pts(A=A, B=B, C=C, D=D, E=E, H=H, K=K).poly('A B C D').seg('A-B B-C C-D D-A').hi('D-H').seg('B-K', BLUE, 2.2).seg('C-K').right('B H D', 'B C D')
F['bac-ninh-de-luyen-06'] = [g, pie([('Xe máy', 55), ('Ô tô', 25), ('Xe đạp điện', 8), ('Xe đạp', 12)], hide='Xe đạp'), parabola(R(400, 290), 200, 50, -2 / 3, [1.5, 3], 48, 32, 182, 36, 226), bars(['Quý I', 'Quý II', 'Quý III', 'Quý IV'], [[120, 150, 135, 195]], 50, 'Triệu đồng', 'Quý', ymax=250),
    tower(25, 40, 120, 'M', 'N', 'H', 'T', '120 m'), arb, cone_glass(4, 12, 9, flat=True), hist([20, 30, 40, 50, 60], [12, 28, 36, 24], 'Chiều cao (cm)'), cross, sq]
# ------------------------------------------------------------------ Cà Mau
C = pol(O, 5, 116); H = foot(C, A5, B5); E, Q = foot(H, A5, C), foot(H, B5, C); o = mid(H, B5); ok('ca-mau-04', (dist(C, E) * dist(C, A5), dist(C, Q) * dist(C, B5)), (dist(o, Q), dist(H, B5) / 2), (angle(E, Q, o), 90))
F['ca-mau-de-luyen-04'] = [G('', '', '', w=440, h=420).pts(A=A5, B=B5, C=C, H=H, E=E, F=Q, O=O).circ('O', 5).circ(o, dist(H, B5) / 2, GREY, 1.6, True).seg('A-B C-A C-B').seg('C-H', BLUE, 2.1).seg('H-E H-F', BLUE, 1.9).hi('E-F').right('C H B', 'H E A', 'H F B', 'A C B')]
F['ca-mau-de-luyen-05'] = [two_tangents(116, 'M', 'C', 'D')]
A, B, C, K = pol(O, 5, 213), pol(O, 5, 327), (0, -5), (0, 5); H = mid(A, B); M = pol(O, 5, 142); D = meet(M, C, A, B); ok('ca-mau-06', (dist(C, A) ** 2, dist(C, D) * dist(C, M)), (angle(C, M, K), 90), (dist(C, D) * dist(C, M), dist(C, H) * 10))
F['ca-mau-de-luyen-06'] = [G('', '', '', w=410, h=410).pts(A=A, B=B, C=C, K=K, H=H, M=M, D=D, O=O).circ('O', 5).seg('A-B K-C').hi('M-C').seg('M-K', BLUE, 2.1).seg('C-A C-B M-A', GREY, 1.9).right('K H B', 'K M C')]
# ------------------------------------------------------------------ Cần Thơ
q = quad(100, 205, 280, 355, marks=(('B C D', '105°', 24), ('B A D', '', 22))); ok('can-tho-04-6', (angle(q.P['B'], q.P['C'], q.P['D']), 105), (angle(q.P['B'], q.P['A'], q.P['D']), 75))
M = (10, 0); A = max(tangents(M, O, 6), key=lambda p: p[1]); ok('can-tho-04-17', (dist(M, A), 8)); t1 = G('', '', '', w=460, h=330).pts(O=O, M=M, A=A).circ('O', 6).hi('M-A').seg('O-A', BLUE, 2.2).seg('O-M').right('O A M').num('O-A', '6 cm', -1).num('O-M', '10 cm', 1, .72)
A, B, M = pol(O, 5, 200), pol(O, 5, 340), pol(O, 5, 72); ok('can-tho-04-18', (angle(A, M, B), 70)); c18 = G('', '', '', w=370, h=370).pts(O=O, A=A, B=B, M=M).circ('O', 5).arc('O', 5, 200, 340, GREEN, 3.4).seg('M-A M-B').note((0, -5), '140°', 0, 17); c18.ext.append((0, -5.7))
cyl = R(300, 330); cylinder(cyl, 118, 44, 254, 84, 20).dimv(228, 44, 254, '1,5 m').arrow(34, 292, 202, 292).text(118, 313, '1,2 m', BLUE, 17)
F['can-tho-de-luyen-04'] = [four([(2, 1, 40, 42), (-1 / 2, 2, 26, 26), (-2, 1, 40, 42), (-1, 2, 26, 20)]), q, t1, c18, bars(['Tháng %d' % i for i in range(1, 6)], [[45, 60, 75, 30, 90]], 20, 'Số lượt khách', 'Tháng', ymax=100, w=480), cyl, circle_AH(6, 8, 'E', 'F', cen='O', extra=1)]
q = quad(128, 198, 318, 62, 'A-C B-D', marks=(('A C B', '35°', 34), ('A D B', '?', 26))); ok('can-tho-05-18', (angle(q.P['A'], q.P['C'], q.P['B']), 35), (angle(q.P['A'], q.P['D'], q.P['B']), 35))
y = 50 / (1 + 1 / r3); A, B, H, C = (0, y), (-y / r3, 0), (0, 0), (y, 0); ok('can-tho-05-22', (angle(A, B, C), 60), (angle(A, C, B), 45), (dist(B, C), 50)); riv = G('', '', '', w=480, h=370, pad=56).pts(A=A, B=B, C=C, H=H)
riv.area([(B[0] - 9, 0), (C[0] + 6, 0), (C[0] + 6, y), (B[0] - 9, y)], '#e3f1fa'); riv.line((B[0] - 9, y), (C[0] + 6, y), 0, 0, INK, 2.4); riv.line((B[0] - 9, 0), (C[0] + 6, 0), 0, 0, INK, 2.4); riv.seg('A-B A-C', BLUE, 2.2).hi('A-H').right('A H C').ang('A B C', text='60°', r=28).ang('A C B', text='45°', r=30).dim('B-C', '50 m', 34)
hx = 2.5; y = 2.5 * r3; C, D, H, M = (hx, y), (hx, -y), (hx, 0), (10, 0); ok('can-tho-05-26', (angle(O, C, M), 90), (angle(O, D, M), 90), (dist(M, C), dist(C, D)))
mt = G('', '', '', w=480, h=350).pts(A=A5, B=B5, O=O, H=H, C=C, D=D, M=M).circ('O', 5).seg('A-M').seg('C-D').hi('M-C').seg('M-D', BLUE, 2.2).seg('O-C O-D', BLUE, 1.9).seg('A-C A-D', GREY, 1.8).right('C H M', 'O C M')
F['can-tho-de-luyen-05'] = [pair(4, 30, 'O-A O-B O-M', ang=('A M O', '30°', 48), nums=(('O-A', '4 cm', -1),)), q, pie([('Bánh xèo', 30), ('Lẩu mắm', 25), ('Hủ tiếu', 20), ('Bánh cống', 15), ('Món khác', 10)]), riv, mt]
gate = parabola(R(420, 290), 210, 46, -1 / 4, [], 40, 40, 192, 34, 190); gate.line(210 - 160, 206, 210 + 160, 206, INK, 2.6).dot(50, 206).dot(370, 206).dimh(50, 370, 232, '8 m', 21).arrow(230, 46, 230, 206).text(240, 132, '4 m', BLUE, 17, anchor='start')
A, B, C = pol(O, 5, 100), pol(O, 5, 222), pol(O, 5, 318); ok('can-tho-06-18', (angle(B, A, C), 48), (angle(O, B, C), 42)); c18 = G('', '', '', w=370, h=370).pts(O=O, A=A, B=B, C=C).circ('O', 5).seg('A-B B-C C-A').seg('O-B O-C', BLUE, 2).ang('B A C', text='48°', r=28)
A, B, D, E = (0, 20), (0, 0), (20, 0), (20, 20); C = (20, 20 + 20 / r3); ok('can-tho-06-22', (angle(C, A, E), 30), (angle(E, A, D), 45)); pole = G('', '', '', w=390, h=430).pts(A=A, B=B, C=C, D=D, E=E); pole.st(A, B, INK, 4).st(C, D, GREEN, 3); pole.line((-2.4, 0), (22.4, 0), 0, 0, INK, 2.6); pole.seg('A-C A-D', BLUE, 2).aux('A-E').right('A B D', 'A E D').ang('E A C', text='30°', r=42).ang('D A E', text='45°', r=30).num('A-B', '20 m', 1)
C = pol(O, 5, 62); D = meet(B5, C, A5, (-5, 1)); E = mid(A5, D); H = foot(C, A5, B5); I = meet(B5, E, C, H); ok('can-tho-06-26', (angle(O, C, E), 90), (dist(C, I), dist(I, H)), (dist(B5, C) * dist(B5, D), 100))
g = G('', '', '', w=390, h=560).pts(A=A5, B=B5, O=O, C=C, D=D, E=E, H=H, I=I).circ('O', 5).seg('A-B').seg('A-D'); g.hi('B-D').seg('B-E C-H', BLUE, 2.1).seg('A-C O-C O-E E-C', GREY, 1.9).right('B A D', 'C H A', 'A C B').tick('A-E E-D')
F['can-tho-de-luyen-06'] = [four([(3 / 4, 2, 32, 30), (-2 / 9, 3, 24, 36), (-3 / 8, 2, 32, 44), (-3 / 4, 2, 32, 26)]), gate, pair(5, 30, 'O-A O-B O-M', ang=('A M B', '60°', 40), nums=(('O-A', '5 cm', -1),)), c18, bars(['Tốt', 'Khá', 'Đạt', 'Chưa đạt'], [[12, 18, 8, 2], [9, 15, 10, 2]], 5, 'Số học sinh', 'Xếp loại học tập', legend=['Lớp 9A', 'Lớp 9B'], ymax=20), pole, g]
# ------------------------------------------------------------------ Cao Bằng
A, B, C, M = (0, 0), (0, 5), (7.6, 0), (2.4, 0); o = mid(M, C); r = dist(o, C); D, E = foot(M, B, C), foot(C, B, M); ok('cao-bang-04', (dist(o, D), r), (dist(o, E), r), (dist(C, D) * dist(C, B), dist(C, M) * dist(C, A)), (dist(mid(B, C), E), dist(B, C) / 2)); assert E[1] < 0
F['cao-bang-de-luyen-04'] = [G('', '', '', w=450, h=370).pts(A=A, B=B, C=C, M=M, D=D, E=E).circ(o, r, GREEN, 2).seg('A-B B-C A-C').hi('B-E').seg('M-D', BLUE, 2.1).seg('C-E A-E', GREY, 1.9).right('B A C', 'M D C', 'M E C')]
C = pol(O, 5, 66); D = meet(A5, C, B5, (5, 1)); M = mid(A5, C); ok('cao-bang-05', (dist(A5, C) * dist(A5, D), 100), (angle(O, M, D), 90), (angle(O, C, mid(B5, D)), 90))
g = G('', '', '', w=430, h=420).pts(A=A5, B=B5, O=O, C=C, D=D, M=M).circ('O', 5).seg('A-B'); g.line('B', 'D', 5.4, .9); g.text((5, -5.4), 'd', 12, -2); g.hi('A-D').seg('O-M', BLUE, 2.1).seg('B-C', GREY, 1.9).right('A B D', 'O M D', 'A C B').tick('A-M M-C')
F['cao-bang-de-luyen-05'] = [g]
F['cao-bang-de-luyen-06'] = [chord(1.8, 36, 'E')]
# ------------------------------------------------------------------ Đắk Lắk
g = G('', '', '', w=330, h=400, pad=40).pts(M=(0, 6), N=(0, 0), Q=(4, 0)).hi('M-N').seg('M-Q', '#d99a1c', 2.2).right('M N Q').ang('M Q N', text='α', r=28).num('M-N', '6 m', 1).num('N-Q', '4 m', 1); ground(g, (-1, 0), (5, 0))
F['dak-lak-de-luyen-04'] = [g, chord(1.8, 35, 'E')]
k = 2 / math.tan(math.radians(20)); g = G('', '', '', w=470, h=250, pad=54).pts(O=(0, 0), K=(k, 0), M=(k, 2)).poly('O K M').seg('O-K').hi('O-M').seg('M-K', BLUE, 2.3).right('O K M').num('K-M', '2 km', 1).ang('K O M', text='20°', r=54); ok('dak-lak-05', (angle(g.P['M'], O, g.P['K']), 20))
F['dak-lak-de-luyen-05'] = [pie([('Xe đạp', 40), ('Xe đạp điện', 25), ('Phụ huynh đưa đón', 25), ('Đi bộ', 10)]), g, circle_AH(6, 8.4, 'M', 'N')]
ac = 15 * math.tan(math.radians(38)); A, B, M, N, C = (0, ac + 1.6), (0, 0), (-15, 1.6), (-15, 0), (0, 1.6); ok('dak-lak-06', (angle(A, M, C), 38)); g = G('', '', '', w=460, h=400).pts(A=A, B=B, M=M, N=N, C=C).hi('A-B').seg('M-A', BLUE, 2.2).seg('M-N').aux('M-C').right('M C A', 'M N B').ang('C M A', text='38°', r=40).num('M-N', '1,6 m', 1).num('C-B', '1,6 m', -1).num('N-B', '15 m', 1); ground(g, (-16, 0), (1, 0))
A, B, C = pol(O, 5, 112), pol(O, 5, 208), pol(O, 5, 332); D = (0, -5); E = meet(A, D, B, C); K, L = foot(E, A, B), foot(E, A, C); ok('dak-lak-06-2', (angle(B, A, D), angle(D, A, C)), (dist(E, K), dist(E, L)), (dist(D, B), dist(D, C)), (dist(D, E) * dist(D, A), dist(D, B) ** 2))
F['dak-lak-de-luyen-06'] = [g, G('', '', '', w=420, h=410).pts(A=A, B=B, C=C, D=D, E=E, K=K, L=L, O=O).circ('O', 5).seg('A-B B-C C-A').hi('A-D').seg('E-K E-L', BLUE, 2.1).seg('D-B D-C', GREY, 1.9).right('A K E', 'A L E').ang('B A D', r=30).ang('D A C', r=34)]
# ------------------------------------------------------------------ Điện Biên
A, B, C = (0, 0), (6, 0), (0, 8); o, D, I = (3, 0), foot(A, B, C), (0, 4); ok('dien-bien-04', (dist(o, D), 3), (dist(B, D), 3.6), (dist(I, D), 4), (angle(o, D, I), 90))
F['dien-bien-de-luyen-04'] = [G('', '', '', w=360, h=460).pts(A=A, B=B, C=C, O=o, D=D, I=I).circ(o, 3).seg('A-B B-C C-A').hi('D-I').seg('A-D', BLUE, 2.1).seg('O-D O-I', GREY, 1.9).right('B A C', 'A D B').tick('A-I I-C')]
A, B, C, D = (0, 5), (-math.sqrt(11), 0), (math.sqrt(39), 0), (0, 0); m1, m2 = mid(A, B), mid(A, C); o = meet(m1, add(m1, (A[1] - B[1], B[0] - A[0])), m2, add(m2, (A[1] - C[1], C[0] - A[0]))); E = sub(mul(2, o), A); ok('dien-bien-05', (dist(A, B), 6), (dist(A, C), 8), (dist(o, B), 4.8), (dist(o, C), 4.8), (angle(A, C, E), 90), (angle(A, B, C), angle(A, E, C)))
F['dien-bien-de-luyen-05'] = [G('', '', '', w=420, h=420).pts(A=A, B=B, C=C, D=D, E=E, O=o).circ(o, 4.8).seg('A-B B-C C-A').seg('A-D', BLUE, 2.2).hi('A-E').seg('E-B E-C', GREY, 1.9).right('A D C', 'A C E')]
t = 180 - 2 * math.degrees(math.atan(4 / 6)); g = two_tangents(t, 'M', 'C', 'D', r=6); ok('dien-bien-06', (g.P['C'][1], 4), (g.P['D'][1], 9)); F['dien-bien-de-luyen-06'] = [g]
# ------------------------------------------------------------------ Đồng Tháp
A, B, C = pol(O, 5, 235), pol(O, 5, 305), pol(O, 5, 108); ok('dong-thap-04-19', (angle(A, C, B), 35), (angle(A, O, B), 70)); g = G('', '', '', w=360, h=360).pts(O=O, A=A, B=B, C=C).circ('O', 5).seg('C-A C-B').seg('O-A O-B', BLUE, 2).ang('A C B', text='35°', r=30)
s = 40 * math.sin(math.radians(6)); c = 40 * math.cos(math.radians(6)); ramp = G('', '', '', w=480, h=150).pts(A=(0, 0), C=(c, 0), B=(c, s)).poly('A C B').seg('A-C').hi('A-B').seg('B-C', BLUE, 2.4).right('A C B').num('A-B', '40 m', -1).ang('C A B', r=62).note('A', '6°', 78, 15)
def regular(n, start, names, w=350):
    f = G('', '', '', w=w, h=w).pts(O=O, **{c: pol(O, 5, start + 360 / n * i) for i, c in enumerate(names)}).circ('O', 5, GREY, 1.7); f.seg(' '.join('%s-%s' % (names[i], names[(i + 1) % n]) for i in range(n))); return f.seg(' '.join('O-' + c for c in names), BLUE, 1.8)
sqr = G('', '', '', w=340, h=340).pts(O=O, A=pol(O, 4, 135), B=pol(O, 4, 45), C=pol(O, 4, 315), D=pol(O, 4, 225)); sqr.area(arcpts(O, 4, 0, 360, 96), TINT).fill([sqr.P[c] for c in 'ABCD']).circ('O', 4).seg('A-B B-C C-D D-A').aux('A-C B-D').num('O-B', '4 cm', -1)
def chordH(r, oh, label='', half=''):
    """dây AB, OH vuông góc AB"""
    x = math.sqrt(r * r - oh * oh); f = G('', '', '', w=350, h=350).pts(O=O, A=(-x, -oh), B=(x, -oh), H=(0, -oh)).circ('O', r).hi('A-B').seg('O-H', BLUE, 2.2).right('O H B')
    if label: f.num('O-H', label, -1, .5)
    return f
F['dong-thap-de-luyen-04'] = [bars(['Bóng đá', 'Cờ vua', 'Vẽ', 'Âm nhạc', 'Bơi lội'], [[18, 9, 12, 15, 6]], 5, 'Số học sinh', 'Câu lạc bộ', ymax=20, w=480), right_tri('D', 'F', 'E', (15, 8), (('D-F', '15 cm', 1), ('E-D', '8 cm', 1), ('E-F', '17 cm', -1))), g, pair(5, 25, 'A-B', ang=('A M B', '50°', 48)), ramp,
    regular(5, 90, 'ABCDE'), parabola(R(400, 270), 200, 230, 1 / 4, [2], 62, 62, 182, 204, 34), sqr, chordH(10, 6, '6 cm')]
q = quad(110, 190, 260, 20, 'A-C B-D', marks=(('B A C', '35°', 32), ('A D B', '40°', 34))); ok('dong-thap-05-14', (angle(q.P['B'], q.P['A'], q.P['C']), 35), (angle(q.P['A'], q.P['D'], q.P['B']), 40), (angle(q.P['A'], q.P['B'], q.P['C']), 105))
A, B, C, D = [pol(O, 5, z) for z in (75, 150, 211, 300)]; ok('dong-thap-05-19', (angle(A, B, C), 112), (angle(A, D, C), 68)); E = add(D, mul(4.2 / dist(C, D), sub(D, C))); ok('góc ngoài', (angle(A, D, E), 112))
qe = G('', '', '', w=430, h=390).pts(A=A, B=B, C=C, D=D, E=E).circ(O, 5).seg('A-B B-C D-A').seg('C-E', BLUE, 2.3).ang('A B C', text='112°', r=22).ang('A D E', text='?', r=24)
g = G('', '', '', w=330, h=430, pad=40).pts(A=(0, 15), B=(0, 0), C=(8, 0)).hi('A-B').seg('A-C', BLUE, 2.3).right('A B C').ang('A C B', text='?', r=28).num('A-B', '15 m', 1).num('B-C', '8 m', 1); ground(g, (-1.6, 0), (9.6, 0))
ring = G('', '', '', w=330, h=330).pts(O=O); ring.area(arcpts(O, 6, 0, 360, 96), TINT).fill(arcpts(O, 2, 0, 360)).circ('O', 6).circ('O', 2); e1, e2 = pol(O, 6, 35), pol(O, 2, 200); ring.st(O, e1, BLUE, 2).num((O, e1), '6 cm', -1, .66).st(O, e2, BLUE, 2); ring.note((-2, 0), '2 cm', -26, 12)
F['dong-thap-de-luyen-05'] = [bars(['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'], [[120, 150, 135, 195]], 50, 'Số chậu', 'Tuần', ymax=250), right_tri('M', 'P', 'N', (24, 7), (('M-P', '24 cm', 1), ('N-M', '7 cm', 1), ('N-P', '25 cm', -1)), h=220), q, qe, chordH(13, 5), g, regular(6, 60, 'ABCDEF'), ring]
bon = R(310, 350); cylinder(bon, 124, 40, 276, 74, 18, 99).dimv(222, 40, 276, '1,6 m').dot(124, 276).line(124, 276, 198, 276, BLUE, 1.8).text(160, 269, '0,5 m', BLUE, 16)
# AB // CD, góc ABD = 30° (cung AD = 60°), góc ADB = 40° (cung AB = 80°): cung BC = cung AD = 60°, cung CD = 160°
a, b = 130, 50; q = quad(a, b, b - 60, a + 60, 'B-D', marks=(('A B D', '30°', 40), ('A D B', '40°', 36))); ok('dong-thap-06-15', (angle(q.P['A'], q.P['B'], q.P['D']), 30), (angle(q.P['A'], q.P['D'], q.P['B']), 40), (q.P['A'][1], q.P['B'][1]), (q.P['C'][1], q.P['D'][1]), (angle(q.P['C'], q.P['B'], q.P['D']), 80))
x = 180 / math.tan(math.radians(70)); A, B, H = (0, 0), (x, 180), (x, 0); ok('đò', (angle(B, A, H), 70)); do = G('', '', '', w=400, h=350).pts(A=A, B=B, H=H); do.area([(-90, 0), (170, 0), (170, 180), (-90, 180)], '#e3f1fa'); do.line((-90, 0), (170, 0), 0, 0, INK, 2.6); do.line((-90, 180), (170, 180), 0, 0, INK, 2.6); do.hi('A-B').seg('B-H', BLUE, 2.1).right('A H B').ang('H A B', text='70°', r=26).num('B-H', '180 m', -1)
sq2 = G('', '', '', w=320, h=320).pts(O=O, A=(-1, -1), B=(1, -1), C=(1, 1), D=(-1, 1)).seg('A-B B-C C-D D-A').seg('A-C B-D', BLUE, 1.9)
A, B, C = pol(O, 6.5, 180 - 2 * math.degrees(math.asin(5 / 13))), (-6.5, 0), (6.5, 0); ok('dong-thap-06-33', (dist(A, B), 5), (dist(A, C), 12)); tr = G('', '', '', w=370, h=370).pts(O=O, A=A, B=B, C=C).circ('O', 6.5).poly('A B C').seg('A-B B-C').hi('A-C').right('B A C').num('A-B', '5 cm', 1)
A, B, E, K = (0, 1.6 + 10 * math.tan(math.radians(35))), (0, 0), (-10, 1.6), (0, 1.6); ok('dừa', (angle(A, E, K), 35)); dua = G('', '', '', w=440, h=380).pts(A=A, B=B, E=E, K=K).hi('A-B').seg('E-A', BLUE, 2.2).aux('E-K').right('E K A').ang('K E A', text='35°', r=42).num('K-B', '1,6 m', -1).num('E-K', '10 m', 1, .6); dua.st(E, (-10, 0), INK, 2.2); ground(dua, (-11, 0), (1.2, 0))
hoc = R(300, 350); x, t, b, r = 118, 52, 276, 84; hoc.path('M%g %gA%g %g 0 0 0 %g %gz' % (x - r, t, r, r, x + r, t), GREY, 1.8, '#f0e3cb', True); hoc.ell(x, t, r, 20, SAND).line(x - r, t, x - r, b).line(x + r, t, x + r, b).rim(x, b, r, 20).dot(x, t).line(x, t, x + r, t, BLUE, 1.8).text(x + r / 2, t - 5, '3 cm', BLUE, 16).dimv(x + r + 26, t, b, '8 cm')
A, B, C = pol(O, 5, 100), pol(O, 5, 210), pol(O, 5, 330); ok('dong-thap-06-46', (angle(B, A, C), 60), (angle(A, B, C), 65)); E, Q = foot(B, A, C), foot(C, A, B); ok('AEF = B', (angle(A, E, Q), 65))
ef = G('', '', '', w=400, h=400).pts(A=A, B=B, C=C, E=E, F=Q, O=O).circ('O', 5).seg('A-B B-C C-A').seg('B-E C-F', BLUE, 2.1).hi('E-F').right('B E A', 'C F B').ang('B A C', text='60°', r=24).ang('A B C', text='65°', r=26)
eq = G('', '', '', w=340, h=340).pts(O=O, A=pol(O, 5, 90), B=pol(O, 5, 210), C=pol(O, 5, 330)); eq.area(arcpts(O, 5, 0, 360, 96), TINT).fill([eq.P[c] for c in 'ABC']).circ('O', 5).seg('A-B B-C C-A').num('A-B', '6 cm', 1)
F['dong-thap-de-luyen-06'] = [bars([str(i) for i in range(3, 11)], [[2, 3, 6, 8, 10, 9, 5, 2]], 2, 'Số học sinh', 'Điểm', ymax=12, w=480), bon, right_tri('A', 'C', 'B', (7, 4.4), (), ('A B C', 'α', 26), h=290), parabola(R(400, 270), 200, 44, -1 / 3, [3], 46, 46, 182, 34, 208), q, do, sq2, chordH(13, 12, '12 cm'), tr,
    pair(6, 30, 'O-A O-B O-M', ang=('A O B', '120°', 22), nums=(('O-A', '6 cm', -1),)), dua, hoc, ef, eq]
# ------------------------------------------------------------------ Hà Tĩnh
C = pol(O, 5, 57); M = (25 / C[0], 0); D = meet(M, C, A5, (-5, 1)); H = (C[0], 0); ok('ha-tinh-04', (angle(O, C, M), 90), (dist(D, A5), dist(D, C)), (angle(C, A5, B5), angle(C, D, O)))
g = G('', '', '', w=480, h=450).pts(A=A5, B=B5, O=O, C=C, M=M, D=D, H=H).circ('O', 5).seg('A-M'); g.line('A', 'D', .9, .8); g.hi('M-D').seg('C-H', BLUE, 2.1).seg('O-C C-A C-B', GREY, 1.9).right('M A D', 'O C M', 'C H M')
C = pol(O, 5, 116); H = (1.5, 0); E, Q = meet(B5, C, H, (1.5, 1)), meet(A5, C, H, (1.5, 1)); N = foot(A5, B5, Q); ok('ha-tinh-05', near0(N, A5, E), (dist(O, N), 5), (dist(H, E) * dist(H, Q), dist(H, A5) * dist(H, B5)))
g2 = G('', '', '', w=390, h=600).pts(A=A5, B=B5, O=O, C=C, H=H, E=E, F=Q).circ('O', 5).seg('A-B').hi('A-F').seg('H-F', BLUE, 2.2).seg('B-C B-F', INK, 2); g2.st(A5, N, GREY, 1.9); g2.right('A C B', 'F H B')
A = (10.5, 0); B = max(tangents(A, O, 5), key=lambda p: p[1]); C = (B[0], -B[1]); H, D = (B[0], 0), mul(-1, B); E = foot(B, A, D); m = mid(A, B); ok('ha-tinh-06', (dist(O, E), 5), (dist(A, E) * dist(A, D), dist(A, H) * dist(A, O)), (dist(m, E), dist(m, A)), (dist(m, H), dist(m, A)), (angle(B, E, H), angle(B, A, H)))
g3 = G('', '', '', w=480, h=400).pts(A=A, B=B, C=C, D=D, E=E, H=H, O=O).circ('O', 5).circ(m, dist(m, A), GREY, 1.6, True).seg('O-A B-C B-D').hi('A-B A-C').seg('A-D', BLUE, 2.2).seg('B-E H-E', BLUE, 1.9).right('A B O', 'B H A', 'B E A')
hh = 10.4; half = 3 * math.sqrt(hh / (hh - 6)); S, M, N, K, I = (0, hh), (-half, 0), (half, 0), (0, 0), (0, 3); T = foot(I, S, N); ok('nón ngoại tiếp cầu', (dist(I, T), 3), (angle(S, T, I), 90))
cn = G('', '', '', w=370, h=430).pts(S=S, M=M, N=N, K=K, I=I, T=T).poly('S M N').circ('I', 3, GREEN, 2.4).seg('S-M S-N M-N').seg('S-K I-T', BLUE, 2).right('S K N', 'S T I').num('I-T', '3', -1)
F['ha-tinh-de-luyen-04'], F['ha-tinh-de-luyen-05'], F['ha-tinh-de-luyen-06'] = [g], [g2], [g3, cn]
# ------------------------------------------------------------------ Hưng Yên
x = 40 / math.tan(math.radians(12)); FF, K, T = (0, 40), (0, 0), (x, 0); fx = (62, 40); ok('flycam', (angle(fx, FF, T), 12)); fly = G('', '', '', w=480, h=190).pts(F=FF, K=K, T=T).seg('F-K', BLUE, 2.3).hi('F-T').right('F K T').num('F-K', '40 m', 1); fly.st(FF, (x, 40), GREY, 1.6, True).text((x, 40), 'x', 12, 0); fly.items.append(('ang', (x, 40), FF, T, 1, '12°', RED, 78)); fly.line((-6, 0), (x + 6, 0), 0, 0, '#2b7fb8', 2.6)
F['hung-yen-de-luyen-04'] = [circle_AH(15, 20, 'M', 'N', w=370, h=440, lay='corner', extra=1), fly]
y = 2.5 * r3; C, D, H = (2.5, y), (2.5, -y), (2.5, 0); ok('hung-yen-05', (angle(C, A5, D), 60), (dist(O, C), dist(C, B5)))
vp = G('', '', '', w=420, h=400).pts(A=A5, B=B5, O=O, H=H, C=C, D=D).circ('O', 5).area(arcpts(O, 5, -60, 60), TINT).seg('A-B').hi('C-D').seg('A-C A-D', GREY, 1.9).seg('O-C O-D B-C B-D', BLUE, 2).right('C H B').tick('O-H H-B')
ab = 50 * math.tan(math.radians(62)); A, B, C = (0, 0), (0, ab), (50, 0); s = G('', '', '', w=400, h=440).pts(A=A, B=B, C=C); s.area([(-22, 0), (72, 0), (72, ab), (-22, ab)], '#e3f1fa'); s.line((-22, 0), (72, 0), 0, 0, INK, 2.6); s.line((-22, ab), (72, ab), 0, 0, INK, 2.6); s.hi('A-B').seg('B-C', BLUE, 2.2).right('B A C').ang('A C B', text='62°', r=28).num('A-C', '50 m', 1)
win = R(290, 400); win.path('M50 170V350H194V170A72 72 0 0 0 50 170z', INK, 2.6, WATER).line(50, 170, 194, 170, GREY, 1.8).dimv(218, 170, 350, '1,5 m').dimh(50, 194, 372, '1,2 m', 21)
F['hung-yen-de-luyen-05'] = [pie([('Ăn uống', 35), ('Học tập', 20), ('Tiết kiệm', 15), ('Điện, nước', 10), ('Khoản khác', 20)]), vp, s, win]
k = 4 / math.tan(math.radians(35)); A, B, D, C, H = (0, 0), (2 * k + 5, 0), (k, 4), (k + 5, 4), (k, 0); ok('đê', (angle(D, A, B), 35)); de = G('', '', '', w=480, h=220).pts(A=A, B=B, C=C, D=D, H=H).poly('A B C D', SAND).seg('A-B B-C C-D').hi('A-D').seg('D-H', BLUE, 2.1).right('A H D').ang('B A D', text='35°', r=40).num('D-H', '4 m', -1)
A, B, C = pol(O, 5, 114), pol(O, 5, 201), pol(O, 5, 339); D = foot(A, B, C); E, Q = foot(D, A, B), foot(D, A, C); ok('hung-yen-06', (dot(sub(A, O), sub(E, Q)), 0), (dist(A, E) * dist(A, B), dist(A, Q) * dist(A, C)), (dist(E, Q), dist(A, D) * math.sin(math.radians(angle(B, A, C)))))
hy = G('', '', '', w=420, h=410).pts(A=A, B=B, C=C, D=D, E=E, F=Q, O=O).circ('O', 5).seg('A-B B-C C-A').seg('A-D', BLUE, 2.2).seg('D-E D-F', BLUE, 1.9).hi('E-F').seg('A-O', GREY, 2).right('A D C', 'D E A', 'D F A')
t1, t2 = math.tan(math.radians(35)), math.tan(math.radians(50)); y = 100 / (1 / t1 + 1 / t2); A, B, T, H = (-y / t1, 0), (y / t2, 0), (0, y), (0, 0); ok('ăng-ten', (dist(A, B), 100), (angle(T, A, H), 35), (angle(T, B, H), 50)); ant = G('', '', '', w=480, h=330, pad=56).pts(A=A, B=B, T=T, H=H).seg('A-B').hi('T-H').seg('T-A T-B', BLUE, 2.1).right('A H T').ang('H A T', text='35°', r=36).ang('H B T', text='50°', r=30).dim('A-B', '100 m', 34)
pet = G('', '', '', w=350, h=350).pts(A=(-4, 4), B=(4, 4), C=(4, -4), D=(-4, -4))
for a in (0, 90, 180, 270):      # cánh hoa: phần chung của hai nửa hình tròn có đường kính là hai cạnh kề nhau
    c1, c2 = pol(O, 4, a), pol(O, 4, a + 90); v = add(c1, c2); pet.area(arcpts(c1, 4, a + 90, a + 180) + arcpts(c2, 4, a - 90, a), '#f3c5d0')
for a in (0, 90, 180, 270): pet.arc(pol(O, 4, a), 4, a + 90, a + 270, GREEN, 2.1)
pet.seg('A-B B-C C-D D-A').num('D-C', '8 cm', 1)
F['hung-yen-de-luyen-06'] = [de, hy, tank(3.6, .9, '3,6 m', '1,8 m', True, 62), ant, pet]

if __name__ == '__main__': write(F, *sys.argv[1:3])
