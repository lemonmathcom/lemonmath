#!/usr/bin/env python3
"""65 hình của 30 đề luyện 04–06: Hà Nội, TP.HCM, Hải Phòng, Đà Nẵng, Huế, Nghệ An, Thanh Hoá, Đồng Nai, Gia Lai, Khánh Hoà (29/12/2026).
Mọi điểm tính từ giả thiết, điều phải chứng minh được thử lại bằng số (ok).
  python3 tools/on-thi-2027/hinh_34_so_lo1.py <thư mục .md đã sửa> <hinh.json>   -> dùng với them.py --hinh"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from but_ve import *
A5, B5 = (-5, 0), (5, 0)
near0 = lambda p, a, b: (dist(p, foot(p, a, b)), 0)

def two_tangents(deg, t, p, q, n=None, w=430, h=400, xy=True):
    """nửa đường tròn đường kính AB, tiếp tuyến tại t cắt Ax tại p, By tại q; n = giao hai đường chéo"""
    T = pol(O, 5, deg); P, Q = (-5, (25 + 5 * T[0]) / T[1]), (5, (25 - 5 * T[0]) / T[1]); N = meet(A5, Q, B5, P)
    ok('hai tiếp tuyến', (angle(P, O, Q), 90), (P[1] * Q[1], 25), (dist(P, T), P[1]), (dist(Q, T), Q[1]), (N[0], T[0]), near0(T, P, Q))
    f = G('', '', '', w=w, h=h).pts(A=A5, B=B5, O=O, **{t: T, p: P, q: Q}); top = max(P[1], Q[1]) + .9
    f.arc('O', 5, 0, 180).seg('A-B'); f.ray('A', p, top - P[1], 'x'); f.ray('B', q, top - Q[1], 'y'); f.hi('%s-%s' % (p, q)).seg('O-%s O-%s' % (p, q), BLUE, 2).seg('O-' + t, GREY, 1.9)
    f.right('B A ' + p, 'A B ' + q, 'O %s %s' % (t, q))
    if n: f.pts(**{n: N}).seg('A-%s B-%s' % (q, p), GREY, 1.8).aux('%s-%s' % (t, n))
    return f
def chord(hx, deg, e, m='M', half='BC', extra='', w=420, h=400):
    """đường kính AB, dây CD vuông góc AB tại H(hx;0); m trên cung nhỏ BC (nối Am) hoặc AC (nối Bm) cắt CD tại e"""
    y = math.sqrt(25 - hx * hx); C, D, H, M = (hx, y), (hx, -y), (hx, 0), pol(O, 5, deg); far, close = (A5, 'A') if half == 'BC' else (B5, 'B'), None
    (Fp, Fn), other = far, ('B' if half == 'BC' else 'A'); E = meet(Fp, M, C, D); X = B5 if Fn == 'A' else A5
    ok('dây và đường kính', (dist(Fp, E) * dist(Fp, M), dist(Fp, H) * 10), (dist(Fp, E) * dist(Fp, M), dist(Fp, C) ** 2), (angle(A5, M, B5), 90))
    f = G('', '', '', w=w, h=h).pts(A=A5, B=B5, C=C, D=D, H=H, O=O, **{m: M, e: E}).circ('O', 5).seg('A-B C-D').hi('%s-%s' % (Fn, m)).seg('%s-%s' % (m, other), BLUE, 2)
    if extra: f.seg(extra, GREY, 1.8)
    return f.right('C H %s' % other, 'A %s B' % m)
def tangent_diam(M, w=420, h=430):
    """tiếp tuyến Ax, MB cắt đường tròn tại C, I trung điểm BC"""
    C = foot(A5, M, B5); I = mid(B5, C); ok('MA² = MC.MB', (dist(M, A5) ** 2, dist(M, C) * dist(M, B5)), (dist(C, O), 5), (dot(sub(I, O), sub(B5, C)), 0), (dist(B5, C) * dist(B5, M), 100))
    f = G('', '', '', w=w, h=h).pts(A=A5, B=B5, O=O, M=M, C=C, I=I).circ('O', 5).seg('A-B'); f.ray('A', 'M', 1, 'x')
    return f.hi('M-B').seg('A-C O-I', BLUE, 2).seg('O-M', GREY, 1.8).right('M A B', 'A C B', 'O I B')
def right_circle(b, c, dy, w=440, h=400):
    """tam giác vuông tại A, đường tròn đường kính AB cắt BC tại D, E trung điểm AC, DH vuông góc AB, BE cắt DH tại dy"""
    A, B, C = (0, 0), (0, b), (c, 0); o, D, E = mid(A, B), foot(A, B, C), mid(A, C); H = foot(D, A, B); K = meet(B, E, D, H)
    ok('E trung điểm, K trung điểm DH', (dist(o, D), b / 2), (dot(sub(E, D), sub(o, D)), 0), (dist(D, K), dist(K, H)), (dist(E, D), dist(E, A)))
    return G('', '', '', w=w, h=h).pts(A=A, B=B, C=C, O=o, D=D, E=E, H=H, **{dy: K}).circ(o, b / 2).seg('A-B B-C C-A').hi('D-E').seg('O-D', GREY, 1.9).seg('D-H B-E', BLUE, 2).aux('A-D').right('B A C', 'O D E', 'D H A', 'A D C')

F = {}
# ------------------------------------------------------------------ Đà Nẵng
sub_ = lambda c, n: ['%s<tspan dy="4" font-size="12">%d</tspan>' % (c, i) for i in range(1, n + 1)]
F['da-nang-de-luyen-04'] = [bars(sub_('T', 9), [[36, 52, 28, 45, 60, 33, 48, 41, 57]], 10, 'Khối lượng (kg)', 'Tổ dân phố', ymax=70), tangent_diam((-5, 7.4))]
F['da-nang-de-luyen-05'] = [bars(sub_('P', 11), [[120, 85, 150, 95, 110, 70, 135, 90, 160, 105, 80]], 20, 'Số cây', 'Phường', w=480, ymax=180), chord(2.1, 128, 'E', half='AC', extra='A-C B-C')]
A, B, C = pol(O, 5, 112), pol(O, 5, 206), pol(O, 5, 334); M = meet(B, C, A, add(A, (-A[1], A[0]))); I = mid(B, C)
ok('da-nang-06', (dist(M, A) ** 2, dist(M, B) * dist(M, C)), (dist(M, B) / dist(M, C), (dist(A, B) / dist(A, C)) ** 2), (angle(M, A, B), angle(A, C, B)), (angle(M, A, O), 90), (angle(M, I, O), 90))
F['da-nang-de-luyen-06'] = [bars(['9/%d' % i for i in range(1, 11)], [[64, 82, 57, 90, 75, 48, 96, 70, 83, 55]], 20, 'Số lượt mượn', 'Lớp', w=470, ymax=120),
    G('', '', '', w=470, h=380).pts(A=A, B=B, C=C, M=M, I=I, O=O).circ('O', 5).seg('A-B A-C M-C').hi('M-A').seg('O-A O-I', BLUE, 2).seg('O-M', GREY, 1.8).right('M A O', 'O I C').tick('B-I I-C')]
# ------------------------------------------------------------------ Đồng Nai
A, H, B = (0, 0), (10, 0), (10, 2.7)
F['dong-nai-de-luyen-04'] = [G('', '', '', w=460, h=230).pts(A=A, B=B, H=H).poly('A H B').seg('A-H').hi('A-B').seg('B-H', BLUE, 2.4).right('A H B').num('A-B', '150 m', -1).num('B-H', '12 m', 1).ang('H A B', r=62), two_tangents(118, 'M', 'C', 'D')]
f = R(440, 312); f.rect(30, 20, 340, 252, '#efe4cf').rect(85, 75, 230, 142, WATER, BLUE).text(200, 152, 'Mặt hồ', size=18)
f.dimh(85, 315, 98, '12 m', 19).dimv(104, 75, 217, '8 m').text(200, 250, 'Lối đi', size=18)
f.arrow(30, 185, 85, 185).text(57, 179, 'x', BLUE, 18, True).arrow(315, 185, 370, 185).text(342, 179, 'x', BLUE, 18, True).arrow(262, 20, 262, 75).text(273, 53, 'x', BLUE, 18, True).arrow(262, 217, 262, 272).text(273, 250, 'x', BLUE, 18, True)
A = (0, 1.5); B = pol(A, 9, 42); H = (B[0], 1.5); K = (B[0], 0); ok('thả diều', (angle(B, A, H), 42), (dist(B, K), dist(B, H) + 1.5))
g = G('', '', '', w=430, h=380).pts(A=A, B=B, H=H, K=K).seg('A-B', GREEN, 3).seg('B-H H-K', BLUE, 2.4).aux('A-H').right('A H B').ang('H A B', text='42°', r=42).num('A-B', '60 m', -1); g.line((-.9, 0), (B[0] + .9, 0), 0, 0, INK, 2.6); g.st('A', (0, 0), GREY, 1.8, True).num((A, (0, 0)), '1 m', 1)
F['dong-nai-de-luyen-05'] = [f, g, chord(2.4, 34, 'K', extra='A-C B-C')]
A, C, B = (0, 0), (10, 0), (10, 2.3)
F['dong-nai-de-luyen-06'] = [G('', '', '', w=460, h=220).pts(A=A, B=B, C=C).poly('A C B').seg('A-C').hi('A-B').seg('B-C', BLUE, 2.4).right('A C B').num('B-C', '0,6 m', 1).ang('C A B', text='α', r=66), right_circle(5, 8, 'I')]
# ------------------------------------------------------------------ Gia Lai
A, B, H, M = A5, B5, (1.7, 0), (1.7, 7.6); C = foot(B, A, M); E = meet(B, C, M, H); D = foot(A, M, B)
ok('gia-lai-05', near0(D, A, E), (dist(M, C) * dist(M, A), dist(M, E) * dist(M, H)), (dist(D, O), 5))
g = G('', '', '', w=420, h=430).pts(A=A, B=B, H=H, M=M, C=C, E=E, D=D, O=O).circ('O', 5).seg('A-B').hi('M-A').seg('B-C', BLUE, 2.2).seg('A-D M-B', GREY, 1.9).right('A H M', 'A C B', 'A D B'); g.line('M', 'H', .7, 1.1); g.text((1.7, -1.1), 'd', 12, 4)
F['gia-lai-de-luyen-04'] = [two_tangents(112, 'C', 'M', 'N')]
F['gia-lai-de-luyen-05'] = [g]
F['gia-lai-de-luyen-06'] = [chord(1.8, 38, 'E', extra='C-A C-B')]
# ------------------------------------------------------------------ Hà Nội
f = R(330, 300); sphere(f, 165, 150, 118); f.dot(165, 150).arrow(47, 150, 283, 150).text(165, 140, '30 cm', BLUE, 18)
A, B, C = (0, 6), (0, 1.6), (6.6, 6); H, I = foot(A, B, C), mid(B, C); M, N = foot(H, A, B), foot(H, A, C); K = meet(A, I, M, N)
ok('ha-noi-04', (dist(A, M) * dist(A, B), dist(A, N) * dist(A, C)), (angle(A, K, N), 90), (angle(A, M, N), angle(A, C, B)))
g = G('', '', '', w=460, h=360).pts(A=A, B=B, C=C, H=H, M=M, N=N, I=I).poly('A M H N').seg('A-B B-C C-A').seg('A-H', BLUE, 2.2).seg('H-M H-N', BLUE, 1.9).hi('M-N').seg('A-I', GREY, 2).right('B A C', 'A H C', 'H M A', 'H N A')
F['ha-noi-de-luyen-04'] = [f, g]
f = R(430, 278); f.path('M55 196L215 46L375 196A160 34 0 0 1 55 196Z', 'none', 0, SAND).line(55, 196, 215, 46).line(375, 196, 215, 46).rim(215, 196, 160, 34).line(215, 46, 215, 196, GREY, 1.8, True).path('M215 184h12v12', RED, 1.6).text(222, 128, '1,5 m', BLUE, 18, anchor='start').arrow(55, 246, 375, 246).text(215, 267, '4 m', BLUE, 18)
F['ha-noi-de-luyen-05'] = [f, two_tangents(114, 'C', 'M', 'N', 'I')]
def glass(r_text, h_text, w_text, H=15, W=10, extra=0, u=16):
    f = R(316 + extra, 62 + H * u); x, bot = 146, 34 + H * u; top, wat = 34, bot - W * u; cylinder(f, x, top, bot, 66, 17, wat)
    f.dot(x, bot).line(x, bot, x + 66, bot, BLUE, 1.8).text(x + 32, bot - 7, r_text, BLUE, 17).dimv(x + 88, top, bot, h_text).dimv(x - 84, wat, bot, w_text, -1); return f
A, B, C = pol(O, 5, 108), pol(O, 5, 207), pol(O, 5, 333); M = pol(O, 5, 270); D = meet(A, M, B, C); E, Q = foot(D, A, B), foot(D, A, C)
ok('ha-noi-06', (angle(B, A, M), angle(M, A, C)), (dot(sub(A, M), sub(E, Q)), 0), (dist(M, B) ** 2, dist(M, D) * dist(M, A)), (dist(A, B) * dist(A, C), dist(A, D) * dist(A, M)), (dist(A, D) ** 2, dist(A, B) * dist(A, C) - dist(D, B) * dist(D, C)))
F['ha-noi-de-luyen-06'] = [glass('4 cm', '15 cm', '10 cm'), G('', '', '', w=430, h=410).pts(A=A, B=B, C=C, M=M, D=D, E=E, F=Q, O=O).circ('O', 5).poly('A E D F').seg('A-B B-C C-A').hi('A-M').seg('D-E D-F E-F', BLUE, 2).seg('M-B M-C', GREY, 1.8).right('D E A', 'D F A').ang('B A M', r=30).ang('M A C', r=30)]
# ------------------------------------------------------------------ Hải Phòng
H = (2.5, 0); y = 2.5 * math.sqrt(3); C, D = (2.5, y), (2.5, -y); ok('hai-phong-04', (dist(C, B5), 5), (angle(C, O, D), 120))
g = G('', '', '', w=420, h=400).pts(A=A5, B=B5, O=O, H=H, C=C, D=D).circ('O', 5).area([pol(O, 5, -60 + 2 * j) for j in range(61)], '#f7d9a6').seg('A-B').hi('C-D').seg('O-C O-D', BLUE, 2.2).seg('B-C B-D A-C A-D', GREY, 1.9).right('C H B').tick('O-H H-B')
F['hai-phong-de-luyen-04'] = [pie([('Xe đạp', 45), ('Xe đạp điện', 25), ('Bố mẹ đưa đón', 20), ('Đi bộ', 10)]), g]
A, B, C = pol(O, 5, 110), pol(O, 5, 208), pol(O, 5, 332); K, D = mul(-1, A), foot(A, B, C); ok('hai-phong-05', (angle(A, C, K), 90), (angle(A, B, K), 90), (angle(B, A, D), angle(K, A, C)), (dist(A, B) * dist(A, C), dist(A, D) * 10))
g = G('', '', '', w=420, h=400).pts(A=A, B=B, C=C, D=D, K=K, O=O).circ('O', 5).seg('A-B B-C C-A').hi('A-K').seg('A-D', BLUE, 2.2).seg('B-K C-K', GREY, 1.9).right('A D C', 'A C K', 'A B K')
def fan(names, u=10):
    """quạt giấy bán kính 25 và 10, góc 150°"""
    a, b = 15, 165; A, B, C, D = pol(O, 25, b), pol(O, 25, a), pol(O, 10, b), pol(O, 10, a); f = G('', '', '', w=450, h=300)
    f.pts(O=O, **(dict(A=A, B=B, C=C, D=D) if names else {})); f.area([pol(O, 25, a + 2.5 * j) for j in range(61)] + [pol(O, 10, b - 2.5 * j) for j in range(61)], '#f7d9a6')
    for z in range(30, 165, 15): f.st(O, pol(O, 10, z), '#c9b48f', 1.2)
    f.arc(O, 25, a, b, INK, 2.4).arc(O, 10, a, b, INK, 2); f.st(O, A).st(O, B)
    f.num((O, A), '25 cm', -1, .62).num((O, D), '10 cm', 1, .62); f.items += [('ang', pol(O, 1, a), O, pol(O, 1, b), 1, '150°', RED, 24)]; return f
th = 20 * math.tan(math.radians(35)) * math.tan(math.radians(50)) / (math.tan(math.radians(50)) - math.tan(math.radians(35)))
H = (0, 0); C = (0, th); B = (-th / math.tan(math.radians(50)), 0); A = (B[0] - 20, 0); ok('tháp', (angle(C, A, H), 35), (angle(C, B, H), 50), (dist(A, B), 20))
t = G('', '', '', w=460, h=360).pts(A=A, B=B, H=H, C=C).seg('A-H').hi('C-H').seg('A-C B-C', BLUE, 2).right('A H C').ang('H A C', text='35°', r=34).ang('H B C', text='50°', r=30).num('A-B', '20 m', 1)
F['hai-phong-de-luyen-05'] = [g, fan(False), t]
A = (-11, 0); T = max(tangents(A, O, 5), key=lambda p: p[1]); u = pol(A, 1, -9); C, D = cut(A, u, O, 5); ok('hai-phong-06', (dist(A, T) ** 2, dist(A, C) * dist(A, D)))
g = G('', '', '', w=460, h=330).pts(A=A, B=T, C=C, D=D, O=O).area([pol(O, 5, 5 * j) for j in range(72)], WATER).circ('O', 5, BLUE).seg('A-D').hi('A-B').seg('C-D', '#8a5a22', 4).seg('O-B', GREY, 1.9).right('A B O').num('A-B', '120 m', -1).num('A-C', '80 m', 1)
f = R(430, 220); f.rect(75, 40, 260, 120, WATER, 'none', 0).path('M75 40V160H335V40', INK, 4).path('M75 146h14v14M335 146h-14v14', RED, 1.6).dimv(50, 40, 160, 'x cm', -1, True).dimv(360, 40, 160, 'x cm', 1, True).dimh(75, 335, 186, '(60 − 2x) cm', 24, True)
F['hai-phong-de-luyen-06'] = [two_tangents(122, 'M', 'C', 'D'), g, f]
# ------------------------------------------------------------------ Huế
A, B, C = (3.6, 4.8), (0, 0), (10, 0); H = foot(A, B, C); o = mid(A, H); D, E = foot(H, A, B), foot(H, A, C)
ok('hue-04', (dist(A, B), 6), (dist(A, C), 8), (dist(D, E), 4.8), (dist(o, D), 2.4), (dist(A, D) * 6, dist(A, E) * 8))
F['hue-de-luyen-04'] = [G('', '', '', w=450, h=320).pts(A=A, B=B, C=C, H=H, D=D, E=E, O=o).poly('A D H E').circ(o, 2.4, GREEN, 1.8).seg('A-B B-C C-A').seg('A-H', BLUE, 2).hi('D-E').seg('H-D H-E', BLUE, 1.9).right('B A C', 'A H C', 'H D A', 'H E A')]
C, B, A = (0, 0), (-1.5, 0), (0, math.sqrt(16 - 2.25)); g = G('', '', '', w=300, h=390, pad=40).pts(A=A, B=B, C=C).hi('A-B').right('B C A').num('A-B', '4 m', -1).num('B-C', '1,5 m', 1).ang('C B A', text='α', r=30); g.line((0, -.0), (0, 4.4), 0, 0, INK, 3); g.line((-2.2, 0), (.5, 0), 0, 0, INK, 3)
A = (11, 0); B = max(tangents(A, O, 5), key=lambda p: p[1]); C, D = cut(A, pol(A, 1, 168), O, 5); I, H = mid(C, D), foot(B, A, O); ok('hue-05', (dist(A, B) ** 2, dist(A, C) * dist(A, D)), (dist(A, H) * 11, dist(A, C) * dist(A, D)), (angle(A, I, O), 90))
t = G('', '', '', w=470, h=350).pts(A=A, B=B, O=O, C=C, D=D, I=I, H=H).circ('O', 5).seg('O-A').hi('A-B').seg('A-D', BLUE, 2.2).seg('O-B O-I B-H', GREY, 1.9).right('O B A', 'O I A', 'B H A')
F['hue-de-luyen-05'] = [pie([('Đi bộ', 15), ('Xe đạp', 40), ('Đưa đón bằng xe máy', 35), ('Xe buýt', 10)]), g, t]
F['hue-de-luyen-06'] = [chord(-1.8, 48, 'K', extra='A-C B-C')]
# ------------------------------------------------------------------ Khánh Hoà
g = G('', '', '', w=400, h=400, pad=48).pts(A=(0, 0), B=(1, 0), C=(1, 1), D=(0, 1), I=(.5, .5)); q = [pol(c, .3, a - 9 * j) for c, a in (((1, 0), 180), ((1, 1), 270), ((0, 1), 360), ((0, 0), 90)) for j in range(11)]
g.area(q, '#dfe7ec'); g.aux('A-B B-C C-D D-A')
for c, a in ((0, 0), 0), ((1, 0), 90), ((1, 1), 180), ((0, 1), 270): g.arc(c, .3, a, a + 90)
for a, b in (((.3, 0), (.7, 0)), ((1, .3), (1, .7)), ((.7, 1), (.3, 1)), ((0, .7), (0, .3))): g.st(a, b)
g.fill([pol((.5, .5), .2, 6 * j) for j in range(60)]).circ((.5, .5), .2, INK, 2.2).st((.3, .5), (.7, .5), BLUE, 1.5)
g.num(((0, 0), (.3, 0)), '0,3 m', 1).num(((.3, .5), (.7, .5)), '0,4 m', -1).num(((1, 1), (1, 0)), '1 m', -1)
F['khanh-hoa-de-luyen-04'] = [bars(['Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9'], [[120, 180, 150, 90]], 30, 'Số khách đặt tour (người)', 'Tháng', ymax=210), g]
F['khanh-hoa-de-luyen-05'] = [pie([('Xoài', 35), ('Sầu riêng', 20), ('Bơ', 25), ('Thanh long', 20)]), fan(True)]
g = G('', '', '', w=360, h=380); A, B = pol(O, .5, 240), pol(O, .5, 300); ok('mặt bàn', (dist(A, B), .5)); g.pts(O=O, A=A, B=B)
g.area([pol(O, .5, 300 + 5 * j) for j in range(61)], WOOD).arc(O, .5, -60, 240).arc(O, .5, 240, 300, GREY, 1.8, True); g.aux('O-A O-B').fill([pol(O, .05, 12 * j) for j in range(30)]).circ(O, .05, INK, 2).seg('A-B').num('A-B', '0,5 m', -1).num('O-B', '0,5 m', -1).at(O=(50, 32))
F['khanh-hoa-de-luyen-06'] = [bars(['Quý 1', 'Quý 2', 'Quý 3', 'Quý 4'], [[20, 35, 40, 25], [24, 42, 44, 30]], 10, 'Số lượt khách (nghìn lượt)', 'Quý', legend=['Năm 2025', 'Năm 2026'], ymax=50), g]
# ------------------------------------------------------------------ Nghệ An
F['nghe-an-de-luyen-04'] = [chord(2, 36, 'E', extra='A-C B-C C-M')]
x = 2.35; y = math.sqrt(9 - x * x); g = G('', '', '', w=430, h=270).pts(O=O, P=(-x, 0), Q=(x, 0), R=(x, y), S=(-x, y)).poly('P Q R S', '#f7d9a6').arc(O, 3, 0, 180).st((-3, 0), (3, 0)).hi('P-Q Q-R R-S S-P').seg('O-R', BLUE, 2).num('O-R', '3 cm', -1).right('O Q R')
A, B, C = pol(O, 5, 118), pol(O, 5, 206), pol(O, 5, 334); M = pol(O, 5, 270); D = meet(A, M, B, C); K, L = foot(M, A, B), foot(M, A, C)
ok('nghe-an-05', (dist(B, K), dist(C, L)), (dist(A, B) + dist(A, C), 2 * dist(A, K)), (dist(M, B) ** 2, dist(M, D) * dist(M, A)), (dist(A, B) + dist(B, K), dist(A, K)), (dist(A, L) + dist(L, C), dist(A, C)))
t = G('', '', '', w=430, h=420).pts(A=A, B=B, C=C, D=D, M=M, K=K, L=L, O=O).circ('O', 5).seg('A-K B-C C-A').hi('A-M').seg('M-K M-L', BLUE, 2).seg('M-B M-C O-M', GREY, 1.8).right('A K M', 'A L M').ang('K A M', r=32).ang('M A C', r=32)
F['nghe-an-de-luyen-05'] = [g, t]
g = G('', '', '', w=330, h=360).pts(O=O).area([pol(O, 3, 3 * j) for j in range(61)], '#f7d9a6').area([(-3, 0), (3, 0), (0, -4)], WOOD).arc(O, 3, 0, 180); g.st((-3, 0), (0, -4)).st((3, 0), (0, -4)).st((-3, 0), (3, 0), INK, 1.8, True).st(O, (0, -4), BLUE, 1.8, True).num((O, (3, 0)), '3 cm', -1).num((O, (0, -4)), '4 cm', -1, .45)
r, hh = 3, 10.2; half = r * math.sqrt(hh / (hh - 2 * r)); S, A, B, I, J = (0, hh), (-half, 0), (half, 0), (0, 0), (0, r); T = foot(J, S, A); ok('nón ngoại tiếp cầu', (dist(J, T), r), (angle(S, T, J), 90))
c = G('', '', '', w=380, h=430).pts(S=S, A=A, B=B, I=I, J=J, T=T).poly('S A B').circ(J, r, GREEN, 2.4).seg('S-A S-B A-B').seg('S-I', BLUE, 2).seg('J-T', BLUE, 2).right('S I B', 'S T J').num('J-T', '3 cm', 1)
A, B, C = (2.7, 7), (0, 0), (8, 0); D, E, Q = foot(A, B, C), foot(B, A, C), foot(C, A, B); H = meet(A, D, B, E); I, M = mid(A, H), mid(B, C); N = meet(I, M, E, Q)
a1, b1 = mid(A, B), mid(A, C); o = meet(a1, add(a1, (-(B[1] - A[1]), B[0] - A[0])), M, (M[0], 1)); ok('nghe-an-06', (angle(M, E, I), 90), (angle(B, D, Q), angle(B, A, C)), (2 * dist(E, Q) * dist(I, M), dist(A, H) * 8), (angle(I, N, E), 90), (dist(o, A), dist(o, B)))
t = G('', '', '', w=440, h=430).pts(A=A, B=B, C=C, D=D, E=E, F=Q, H=H, I=I, M=M, N=N, O=o).circ(o, dist(o, A)).seg('A-B B-C C-A').seg('A-D B-E C-F', BLUE, 2).hi('E-F').seg('I-M', RED, 2.2).seg('E-M I-E D-F', GREY, 1.8).right('A D C', 'B E A', 'C F B')
F['nghe-an-de-luyen-06'] = [g, c, t]
# ------------------------------------------------------------------ Thanh Hoá
f = R(290, 372); x, y0, u = 120, 116, 23; f.path('M%g %gA%g %g 0 0 1 %g %gA%g %g 0 0 1 %g %gz' % (x - 3 * u, y0, 3 * u, 3 * u, x + 3 * u, y0, 3 * u, 17, x - 3 * u, y0), INK, 2, '#fbe7ee').path('M%g %gL%g %gL%g %gA%g 17 0 0 1 %g %gz' % (x - 3 * u, y0, x, y0 + 10 * u, x + 3 * u, y0, 3 * u, x - 3 * u, y0), INK, 2, WOOD).rim(x, y0, 3 * u, 17).dot(x, y0).line(x, y0, x + 3 * u, y0, BLUE, 1.7).text(x + 34, y0 - 7, '3 cm', BLUE, 17).dimv(x + 3 * u + 24, y0, y0 + 10 * u, '10 cm')
A, B, C, M = (0, 0), (0, 5), (7.4, 0), (2.7, 0); o = mid(M, C); r = dist(o, C); D = foot(M, B, C); E = foot(C, B, M); S = meet(C, E, A, B)
ok('thanh-hoa-04', (dist(o, D), r), (dist(o, E), r), near0(M, S, D), (dist(C, M) * dist(C, A), dist(C, D) * dist(C, B)))
g = G('', '', '', w=440, h=430).pts(A=A, B=B, C=C, M=M, D=D, E=E, S=S).circ(o, r, GREEN, 2).seg('B-S B-C A-C').seg('B-E', BLUE, 2.2).seg('S-C', GREY, 2).hi('M-D').aux('S-M').right('B A C', 'M D C', 'M E C')
F['thanh-hoa-de-luyen-04'] = [f, g]
f = R(460, 200); u = 42; x1, x2, yc = 62 + u, 62 + 7 * u, 74; f.path('M%g %gH%gA%g %g 0 0 1 %g %gH%gA%g %g 0 0 1 %g %gz' % (x1, yc - u, x2, u, u, x2, yc + u, x1, u, u, x1, yc - u), INK, 2.2, WATER)
for xx in (x1, x2): f.path('M%g %gA12 %g 0 0 0 %g %g' % (xx, yc - u, u, xx, yc + u), GREY, 1.7, 'none', xx == x2).path('M%g %gA12 %g 0 0 1 %g %g' % (xx, yc - u, u, xx, yc + u), GREY, 1.7, 'none', xx == x1)
f.dot(x1, yc).line(x1, yc, x1, yc - u, BLUE, 1.8).text(x1 + 18, yc - 16, '1 m', BLUE, 17, anchor='start').dimh(x1, x2, 142, '6 m', 22)
A, B, C, M = (0, 0), (0, 30), (40, 0), (0, 16.5); N = meet(M, (1, 16.5), B, C); P = (N[0], 0); ok('vườn hoa', (N[0] * N[1], 4 / 3 * 13.5 * 16.5))
g = G('', '', '', w=460, h=380, pad=66).pts(A=A, B=B, C=C, M=M, N=N, P=P).poly('A M N P', '#d9efdf').seg('A-B B-C C-A').hi('M-N N-P').right('B A C', 'A M N', 'N P A').num('A-M', 'x', 1).dim('A-C', '40 m', 36).dim('B-A', '30 m', 40)
H = (2, 0); y = math.sqrt(21); C, D = (2, y), (2, -y); M = pol(O, 5, 124); K = meet(B5, M, C, D); N = meet(A5, M, C, D); P = foot(A5, B5, N); ok('thanh-hoa-05', near0(P, A5, K), (dist(O, P), 5), (dist(B5, K) * dist(B5, M), 70 - 40))
t = G('', '', '', w=420, h=470).pts(A=A5, B=B5, O=O, H=H, C=C, D=D, M=M, K=K, N=N, P=P).circ('O', 5).seg('A-B D-N').hi('B-M').seg('A-N B-N', GREY, 2).seg('A-P', BLUE, 2.1).right('A H C', 'A M B', 'A P B')
F['thanh-hoa-de-luyen-05'] = [f, g, t]
f = glass('6 cm', '20 cm', '10 cm', 20, 10, 100, 13); x, y0, rr = 348, 130, 40; f.path('M%g %gA%g %g 0 0 1 %g %gz' % (x - rr, y0, rr, rr, x + rr, y0), INK, 2, '#c3ccd2').path('M%g %gL%g %gL%g %gz' % (x - rr, y0, x, y0 + 2 * rr, x + rr, y0), INK, 2, '#dfe5e8').ell(x, y0, rr, 10, '#c3ccd2', 'none', 0).rim(x, y0, rr, 10).dot(x, y0).line(x, y0, x + rr, y0, BLUE, 1.8).text(x + rr + 13, y0 + 6, 'r', BLUE, 18, True)
b = R(340, 300); x, y, a, hh, dx, dy = 40, 100, 160, 150, 78, -50
b.path('M%g %gl%g %gh%gl%g %gz' % (x, y + hh, dx, dy, a, -dx, -dy), 'none', 0, WATER).path('M%g %gv%gM%g %gh%gM%g %gl%g %g' % (x + dx, y + dy, hh, x + dx, y + hh + dy, a, x + dx, y + hh + dy, -dx, -dy), GREY, 1.8, 'none', True).path('M%g %gh%gv%gh%gz' % (x, y, a, hh, -a)).path('M%g %gl%g %gh%gl%g %gM%g %gl%g %gv%g' % (x, y, dx, dy, a, -dx, -dy, x + a, y + hh, dx, dy, -hh))
b.text(x + a / 2, y + hh + 24, 'x', BLUE, 20, True).text(x + a + dx / 2 + 12, y + hh + dy / 2 + 14, 'x', BLUE, 20, True).text(x - 14, y + hh / 2 + 6, 'h', BLUE, 20, True)
F['thanh-hoa-de-luyen-06'] = [f, b, two_tangents(116, 'M', 'C', 'D', 'N')]
# ------------------------------------------------------------------ TP. Hồ Chí Minh
f = R(430, 300); f.rect(40, 24, 310, 212, WOOD).rect(72, 56, 246, 148, '#fff').text(195, 136, 'Bức tranh', size=18).dimh(72, 318, 76, '(x + 20) cm', 20, True).dimv(92, 56, 204, 'x cm', 1, True).arrow(40, 170, 72, 170).arrow(318, 170, 350, 170).text(364, 176, '5 cm', BLUE, 17, anchor='start').arrow(250, 204, 250, 236).text(250, 258, '5 cm', BLUE, 17)
c = R(430, 264); c.path('M45 176L215 44L385 176A170 36 0 0 1 45 176Z', 'none', 0, '#f3ead2').line(45, 176, 215, 44).line(385, 176, 215, 44).rim(215, 176, 170, 36).line(215, 44, 215, 176, GREY, 1.8, True).path('M215 164h12v12', RED, 1.6).text(222, 116, '15 cm', BLUE, 18, anchor='start').arrow(45, 230, 385, 230).text(215, 252, '40 cm', BLUE, 18)
F['tp-hcm-de-luyen-04'] = [bars(['2', '3', '4', '5', '6'], [[3, 12, 15, 7, 3]], 2, 'Số học sinh', 'Số người trong gia đình', ymax=16), f, c, two_tangents(119, 'M', 'C', 'D', 'N')]
f = glass('4 cm', '15 cm', '10 cm', 15, 10, 110); sphere(f, 362, 240, 32, '#d5dde2'); f.dot(362, 240).line(362, 240, 394, 240, BLUE, 1.8).text(362, 296, 'r = 2 cm', BLUE, 17)
F['tp-hcm-de-luyen-05'] = [bars(['Bóng đá', 'Cầu lông', 'Bóng rổ', 'Bơi lội'], [[12, 10, 8, 10], [10, 6, 12, 8]], 2, 'Số học sinh', 'Môn thể thao', colors=('#5b93cf', ORANGE), legend=['Lớp 9A', 'Lớp 9B'], ymax=14), f, right_circle(6, 6 * math.sqrt(3), 'K', w=470)]
f = R(430, 268); f.rect(20, 22, 390, 24, '#d9a08a')
for i in range(13): f.line(20 + 30 * i + 15, 22, 20 + 30 * i + 15, 46, '#fff', 1.5)
f.rect(20, 22, 390, 24).rect(85, 46, 260, 150, '#e9f3e4', 'none', 0).path('M85 46V196H345V46M215 46V196', GREEN, 3).text(150, 130, 'Chuồng 1', size=18).text(280, 130, 'Chuồng 2', size=18).dimv(62, 46, 196, 'x (m)', -1, True).dimv(368, 46, 196, 'x (m)', 1, True).text(215, 15, 'Bức tường', size=16, it=True)
s = R(330, 392); x, top, bot, rx = 128, 112, 332, 88; s.path('M%g %gV%gA%g 22 0 0 0 %g %gV%gz' % (x - rx, top, bot, rx, x + rx, bot, top), 'none', 0, '#e6ecef').path('M%g %gL%g %gL%g %gA%g 22 0 0 1 %g %gz' % (x - rx, top, x, 46, x + rx, top, rx, x - rx, top), INK, 2, '#c9d6dc').line(x - rx, top, x - rx, bot).line(x + rx, top, x + rx, bot).rim(x, bot, rx, 22).path('M%g %gA%g 22 0 0 1 %g %g' % (x - rx, top, rx, x + rx, top), GREY, 1.6, 'none', True).line(x, 46, x, top, GREY, 1.6, True).dot(x, bot).line(x, bot, x + rx, bot, BLUE, 1.8).text(x + 42, bot - 7, '2 m', BLUE, 17).dimv(x + rx + 24, top, bot, '5 m').dimv(x + rx + 24, 46, top, '1,5 m')
A, B, M = A5, B5, (-1.9, 0); N = (-1.9, math.sqrt(25 - 1.9 ** 2)); C = pol(O, 5, 58); E = meet(A, C, M, N); Q = meet(B, C, M, N); D = foot(B, A, Q)
ok('tp-hcm-06', near0(D, B, E), (dist(O, D), 5), (dist(A, E) * dist(A, C), dist(A, M) * 10), (dist(A, E) * dist(A, C) + dist(B, E) * dist(B, D), 100))
g = G('', '', '', w=420, h=480).pts(A=A, B=B, M=M, N=N, C=C, E=E, F=Q, D=D, O=O).circ('O', 5).seg('A-B').hi('A-C').seg('B-F A-F', GREY, 2).seg('B-D', BLUE, 2.1).right('B M N', 'A C B', 'A D B'); g.line('M', 'F', 1.2, .7); g.text((-1.9, -1.2), 'd', 12, 2)
F['tp-hcm-de-luyen-06'] = [f, s, g]

if __name__ == '__main__': write(F, *sys.argv[1:3])
