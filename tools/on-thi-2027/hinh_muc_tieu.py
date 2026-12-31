#!/usr/bin/env python3
"""Hình của 21 đề theo mục tiêu 6, 8, 10: vào 10 (Hà Nội, TP.HCM, Thanh Hoá, Khánh Hoà) và tốt nghiệp THPT (30/12/2026).
Mọi điểm tính từ giả thiết, điều phải chứng minh được thử lại bằng số (ok); hình ở đề không ghi đáp số.
  python3 tools/on-thi-2027/hinh_muc_tieu.py <thư mục .md đã sửa> <hinh.json>   -> dùng với them.py --hinh"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from but_ve import *
A5, B5 = (-5, 0), (5, 0)
near0 = lambda p, a, b: (dist(p, foot(p, a, b)), 0)
F = {}
one = lambda names, vals, step, y, x, top, w=460: bars(names, [vals], step, y, x, w=w, ymax=top)

# ------------------------------------------------------------------ vào 10, form Hà Nội
ball = sphere(R(300, 272), 150, 116, 96); ball.line(54, 116, 54, 246, BLUE, 1).line(246, 116, 246, 246, BLUE, 1).dimh(54, 246, 240, '24 cm', -8)
A, B, C, D = A5, B5, pol(O, 5, 108), pol(O, 5, 57); E, H = meet(A, C, B, D), meet(A, D, B, C); K = foot(E, A, B)
ok('ha-noi-6', near0(H, E, K), (dist(E, C) * dist(E, A), dist(E, D) * dist(E, B)), (dist(K, A) * dist(K, B), dist(K, H) * dist(K, E)), (angle(E, C, H), 90), (angle(E, D, H), 90))
F['v10-ha-noi-muc-tieu-6'] = [ball, G('', '', '', w=420, h=400).pts(A=A, B=B, C=C, D=D, E=E, H=H, K=K, O=O).arc('O', 5, 0, 180).seg('A-B').hi('A-E B-E').seg('A-D B-C', BLUE, 2).aux('E-K').right('A C B', 'A D B', 'E K B')]

pot = R(330, 352); cylinder(pot, 140, 52, 272, 94, 24); pot.dimh(46, 234, 330, '30 cm', -8).line(46, 272, 46, 336, BLUE, 1).line(234, 272, 234, 336, BLUE, 1).dimv(258, 52, 272, '35 cm')
A, B, C, M = (0, 5), pol(O, 5, 205), pol(O, 5, 335), pol(O, 5, 243); E, D, H = mid(B, C), meet(A, M, B, C), foot(B, A, M)
ok('ha-noi-8', (angle(A, M, B), angle(A, M, C)), (dist(A, B) ** 2, dist(A, D) * dist(A, M)), (dist(A, M) * dist(B, C), dist(A, B) * (dist(M, B) + dist(M, C))), (angle(A, E, B), 90)); assert dist(M, B) < dist(M, C) and dist(A, D) < dist(A, H) < dist(A, M)
F['v10-ha-noi-muc-tieu-8'] = [pot, G('', '', '', w=420, h=430).pts(A=A, B=B, C=C, M=M, D=D, E=E, H=H, O=O).circ('O', 5).seg('A-B A-C B-C').hi('A-M').seg('M-B M-C', BLUE, 2).seg('B-H', RED, 2).aux('A-E').right('B H A', 'A E C')]

roll = R(330, 300); cylinder(roll, 140, 70, 226, 96, 27); roll.ell(140, 70, 32, 9, '#fff').path('M108 70V226A32 9 0 0 0 172 226V70', GREY, 1.6, 'none', True).path('M108 226A32 9 0 0 1 172 226', GREY, 1.6, 'none', True)
roll.dimh(108, 172, 34, '4 cm').line(108, 34, 108, 70, BLUE, 1).line(172, 34, 172, 70, BLUE, 1).dimh(44, 236, 280, '12 cm', -8).line(44, 226, 44, 286, BLUE, 1).line(236, 226, 236, 286, BLUE, 1).dimv(258, 70, 226, '10 cm')
A, B, C = pol(O, 5, 110), pol(O, 5, 205), pol(O, 5, 335); K = mul(-1, A); D, E, Fp, M = foot(A, B, C), foot(B, A, K), foot(C, A, K), mid(B, C)
ok('ha-noi-10', (dist(A, B) * dist(A, C), 10 * dist(A, D)), (dot(sub(D, E), sub(A, C)), 0), (dist(M, D), dist(M, E)), (dist(M, E), dist(M, Fp)))
X = meet(A, K, B, C); assert dist(A, B) < dist(A, C) and D[0] < X[0] < C[0] and max(angle(B, A, C), angle(A, B, C), angle(A, C, B)) < 90
F['v10-ha-noi-muc-tieu-10'] = [roll, G('', '', '', w=430, h=440).pts(A=A, B=B, C=C, D=D, E=E, F=Fp, K=K, M=M, O=O).circ('O', 5).seg('A-B A-C B-C').hi('A-K').seg('A-D B-E C-F', BLUE, 2).seg('D-E', RED, 2).seg('B-K C-K', GREY, 1.7).right('A D C', 'B E A', 'C F A')]

# ------------------------------------------------------------------ vào 10, form TP.HCM
fruit = one(['Xoài', 'Cam', 'Dưa hấu', 'Chuối', 'Sầu riêng'], [12, 6, 9, 5, 8], 2, 'Số học sinh', 'Loại trái cây', 14)
yard = R(400, 330); yard.rect(70, 30, 260, 232, '#efe4cf').rect(70, 92, 170, 170, '#d9efdf', GREEN).text(155, 184, 'Sân cũ', size=19)
yard.dimh(70, 240, 290, 'x (m)', 22, True).dimh(240, 330, 290, '5 m', 22).dimv(48, 92, 262, 'x (m)', -1, True).dimv(48, 30, 92, '3 m', -1); yard.w = 372
globe = R(470, 262); sphere(globe, 118, 112, 84).line(34, 112, 34, 232, BLUE, 1).line(202, 112, 202, 232, BLUE, 1).dimh(34, 202, 226, '30 cm', -8)
a, d = 150, 46; x, y = 262, 212; globe.path('M%d %dh%dv-%dh-%dz' % (x, y, a, a, a), INK, 2.2).path('M%d %dl%d -%dh%dl-%d %d' % (x, y - a, d, d * .7, a, d, d * .7), INK, 2.2).path('M%d %dl%d -%dv-%d' % (x + a, y, d, d * .7, a), INK, 2.2)
globe.path('M%d %dl%d -%dh%dM%d %dv-%d' % (x, y, d, d * .7, a, x + d, y - int(d * .7), a), GREY, 1.6, 'none', True).dimh(x, x + a, 238, '30 cm', 22); globe.h = 274
A, B, C = (0, 0), (4, 0), (0, 4 * math.sqrt(3)); o = (2, 0); D = foot(A, B, C); E = mid(A, C)
ok('hcm-6', (dist(o, D), 2), (dot(sub(D, o), sub(D, E)), 0), (dist(E, A), dist(E, D)), (dist(B, D) * dist(B, C), 16))
F['v10-tp-hcm-muc-tieu-6'] = [fruit, yard, globe, parabola(R(360, 306), 180, 266, 1, [1, 2], 52, 52, 160, 236, 30), G('', '', '', w=380, h=430).pts(A=A, B=B, C=C, O=o, D=D, E=E).circ('O', 2).seg('A-B B-C C-A').hi('D-E').seg('O-D O-E', BLUE, 2).aux('A-D').right('B A C', 'O D E')]

club = bars(['Bóng rổ', 'Âm nhạc', 'Robot', 'Vẽ'], [[14, 5, 9, 4], [6, 11, 7, 8]], 2, 'Số học sinh', 'Câu lạc bộ', legend=('Nam', 'Nữ'), ymax=16)
frame = R(420, 316); t = 34; frame.rect(60, 24, 300, 220, WOOD).rect(60 + t, 24 + t, 300 - 2 * t, 220 - 2 * t, '#eef5fb').text(210, 140, 'Bức ảnh', size=19)
frame.dimh(94, 326, 194, '30 cm', -8).dimv(112, 58, 210, '').text(120, 118, '20 cm', BLUE, 17, anchor='start')
for q in ((60, 180, 94, 180, 77, 172), (326, 180, 360, 180, 343, 172)): frame.arrow(*q[:4]).text(q[4], q[5], 'x', BLUE, 18, True)
for q in ((270, 24, 270, 58, 281, 46), (270, 210, 270, 244, 281, 232)): frame.arrow(*q[:4]).text(q[4], q[5], 'x', BLUE, 18, True)
frame.h = 268
tub = R(400, 356); r = 110; cylinder(tub, 170, 74, 298, r, 28); r2 = r * 25 / 30; deep = 74 + 224 * 35 / 40
tub.ell(170, 74, r2, 28 * r2 / r, '#fff').line(170 - r2, 74, 170 - r2, deep, GREY, 1.6, True).line(170 + r2, 74, 170 + r2, deep, GREY, 1.6, True).ell(170, deep, r2, 28 * r2 / r, 'none', GREY, 1.6, True)
tub.line(170, 74, 170 + r2, 74, BLUE, 1.8).dot(170, 74).text(170 + r2 / 2, 67, '25 cm', BLUE, 16).line(170, 298, 170 - r, 298, BLUE, 1.8).dot(170, 298).text(170 - r / 2 + 4, 291, '30 cm', BLUE, 16)
tub.dimv(170 + r + 24, 74, 298, '40 cm').arrow(170 - 28, 82, 170 - 28, deep).text(170 - 20, 190, '35 cm', BLUE, 17, anchor='start'); tub.h = 340
A, B = (-math.sqrt(21), -2), (math.sqrt(21), -2); C, D = (-1.5, math.sqrt(22.75)), (-1.5, -math.sqrt(22.75)); I = (-1.5, -2); E, Fp, M, K = mid(A, B), mid(C, D), mid(B, C), mul(-1, A); N = meet(M, I, A, D)
ok('hcm-8', (dist(I, A) * dist(I, B), dist(I, C) * dist(I, D)), (dist(M, I), dist(M, B)), (dot(sub(N, I), sub(A, D)), 0), (sum(dist(I, q) ** 2 for q in (A, B, C, D)), 100), (dist(K, B) ** 2 + dist(A, B) ** 2, 100))
F['v10-tp-hcm-muc-tieu-8'] = [club, frame, tub, parabola(R(360, 290), 180, 250, 1 / 2, [2, 4], 34, 27, 162, 236, 28), G('', '', '', w=430, h=440).pts(A=A, B=B, C=C, D=D, I=I, E=E, F=Fp, M=M, K=K, N=N, O=O).circ('O', 5).hi('A-B C-D').seg('B-C A-D', INK, 2).seg('O-E O-F', BLUE, 2).seg('M-N', RED, 2).seg('A-K', GREY, 1.8).right('A I C', 'O E B', 'O F C', 'M N D')]

def hist_n(bounds, vals, xtitle, ytitle, step, top, w=460, color=TEAL):
    """biểu đồ cột của mẫu số liệu ghép nhóm: các cột liền nhau, ghi số trên đầu cột"""
    left, base = 58, 270; k = 208 / top; f = R(w, 326); bw = (w - left - 60) / len(vals)
    for v in range(0, top + 1, step): f.line(left, base - k * v, w - 22, base - k * v, '#dfe6ea' if v else INK, 1 if v else 1.8).text(left - 9, base - k * v + 5, str(v), size=15, anchor='end')
    f.line(left, base, left, base - k * top - 12, INK, 1.8)
    for i, v in enumerate(vals): x = left + 14 + bw * i; f.rect(x, base - k * v, bw, k * v, color, '#fff', 1.2).text(x + bw / 2, base - k * v - 6, str(v), size=16, bold=True)
    for i, b in enumerate(bounds): f.text(left + 14 + bw * i, base + 20, str(b), size=16)
    return f.text(left - 44, 26, ytitle, size=16, it=True, anchor='start').text((left + w - 22) / 2, base + 45, xtitle, size=16, it=True)
sport = hist_n([0, 15, 30, 45, 60], [8, 20, 16, 6], 'Thời gian (phút)', 'Số học sinh', 2, 22)
park = R(440, 300); park.rect(30, 24, 350, 210, '#d9efdf', GREEN); px, py, t = 236, 122, 34; park.rect(30, py, 350, t, '#efe4cf', 'none', 0).rect(px, 24, t, 210, '#efe4cf', 'none', 0)
for y1 in (py, py + t): park.line(30, y1, px, y1, GREEN, 1.6).line(px + t, y1, 380, y1, GREEN, 1.6)
for x1 in (px, px + t): park.line(x1, 24, x1, py, GREEN, 1.6).line(x1, py + t, x1, 234, GREEN, 1.6)
for x1, y1 in ((133, 78), (325, 78), (133, 200), (325, 200)): park.text(x1, y1, 'Cỏ', size=18)
park.text(130, py + 23, 'Lối đi', size=17).arrow(60, py, 60, py + t).text(71, py + 22, 'x', BLUE, 18, True).arrow(px, 46, px + t, 46).text(px + t / 2, 40, 'x', BLUE, 18, True).dimh(30, 380, 256, '50 m', 23).dimv(396, 24, 234, '30 m'); park.h = 292
bon = R(560, 244); r = 72; x1, x2, yc = 44, 228, 112; e = 20; lv = yc + r / 2; dy = e * math.sqrt(1 - .25)
bon.path('M%d %dH%dA%d %d 0 0 1 %d %dH%dA%d %d 0 0 1 %d %dz' % (x1, yc - r, x2, e, r, x2, yc + r, x1, e, r, x1, yc - r), INK, 2.2, '#f4f7f9').ell(x2, yc, e, r)
bon.line(x1 - dy, lv, x2 - dy, lv, BLUE, 1.5, True).path('M%s %sA%s %s 0 0 0 %s %s' % (n2(x2 - dy), n2(lv), e, r, n2(x2 + dy), n2(lv)), BLUE, 1.5, WATER).line(x2 - dy, lv, x2 + dy, lv, BLUE, 1.5).dimh(x1, x2, 212, '6 m', 23)
cx, cy, q = 420, 116, 92; h = q / 2; p = q * math.sqrt(3) / 2; ok('mực xăng', (math.hypot(h, p), q))
bon.path('M%s %sA%s %s 0 0 0 %s %sz' % tuple(map(n2, (cx - p, cy + h, q, q, cx + p, cy + h))), 'none', 0, WATER).ell(cx, cy, q, q).line(cx - p, cy + h, cx + p, cy + h, BLUE, 2).line(cx, cy, cx - p, cy + h, INK, 1.8).line(cx, cy, cx + p, cy + h, INK, 1.8).line(cx, cy, cx, cy + q, GREY, 1.6, True).path('M%s %sv-11h11v11' % (cx, n2(cy + h)), RED, 1.6)
for x, y in ((cx, cy), (cx - p, cy + h), (cx + p, cy + h), (cx, cy + h), (cx, cy + q)): bon.dot(x, y)
for n, x, y in (('I', cx, cy - 10), ('P', cx - p - 14, cy + h + 8), ('Q', cx + p + 15, cy + h + 8), ('H', cx + 14, cy + h + 19), ('K', cx, cy + q + 22)): bon.text(x, y, n, size=20, it=True)
bon.text(cx + p / 2 + 20, cy + 14, '1,2 m', BLUE, 16).text(cx - 7, cy + h + 27, '0,6 m', BLUE, 16, anchor='end')
R1, r1 = 3, 1.4; o2 = (R1 + r1, 0); s = (R1 - r1) / (R1 + r1); u = (s, -math.sqrt(1 - s * s)); A, B, C = (R1, 0), mul(R1, u), add(o2, mul(r1, u)); M = meet(B, C, A, (R1, 1)); N = mid(O, o2)
ok('hcm-10', (angle(O, B, C), 90), (angle(o2, C, B), 90), (dist(M, A), dist(M, B)), (dist(M, A), dist(M, C)), (angle(O, M, o2), 90), (dist(N, M), (R1 + r1) / 2), (dot(sub(M, N), sub(B, C)), 0), (dist(B, C), 2 * math.sqrt(R1 * r1)))
two = G('', '', '', w=490, h=390).pts(O=O, O_=o2, A=A, B=B, C=C, M=M, N=N).circ('O', R1).circ(o2, r1).seg("O-O'").hi('B-C').seg("O-B O'-C", GREY, 1.9).seg("M-O M-O'", BLUE, 2).seg('A-M', RED, 2).aux('M-N').right('O B C', "O' C B", "O A M")
F['v10-tp-hcm-muc-tieu-10'] = [sport, park, bon, parabola(R(400, 330), 200, 58, -1 / 3, [3, 6], 27, 20, 184, 46, 262), two]

# ------------------------------------------------------------------ vào 10, form Thanh Hoá
stone = R(330, 270); stone.rect(12, 218, 306, 14, '#e4ddcf', 'none', 0).line(12, 218, 318, 218, INK, 2.6); sphere(stone, 145, 126, 92, '#e9edf0').dimv(262, 34, 218, '60 cm').line(145, 34, 268, 34, BLUE, 1); stone.h = 246
A, B, C, H = A5, B5, pol(O, 5, 72), (-2, 0); E = meet(A, C, H, (-2, 1)); Fp = meet(B, C, H, (-2, 1)); K = meet(B, E, A, Fp)
ok('thanh-hoa-6', (dist(O, K), 5), (angle(A, K, B), 90), (dist(H, E) * dist(H, Fp), dist(H, A) * dist(H, B))); assert 0 < E[1] < math.sqrt(21) < Fp[1] and C[0] > 0
F['v10-thanh-hoa-muc-tieu-6'] = [stone, G('', '', '', w=430, h=470).pts(A=A, B=B, C=C, H=H, E=E, F=Fp, K=K, O=O).circ('O', 5).seg('A-B A-F').seg('B-F').hi('H-F').seg('A-C B-K', BLUE, 2).right('A C B', 'A K B', 'F H B')]

home = R(470, 290); home.rect(12, 252, 446, 14, '#e4ddcf', 'none', 0).line(12, 252, 458, 252, INK, 2.6).rect(70, 132, 190, 120, '#fbf6ea').path('M46 132L165 48L284 132z', INK, 2.2, '#e8a88c').rect(140, 182, 48, 70, WOOD).rect(88, 158, 36, 34, '#cfe8f7').rect(206, 158, 36, 34, '#cfe8f7')
home.path('M276 134h16v12h26v24', BLUE, 5); cylinder(home, 360, 176, 246, 62, 13, water=212); home.text(360, 150, 'Bể nước', size=17, anchor='start').text(300, 124, 'Máng nước', size=17, anchor='start')
for x, y in ((92, 30), (140, 18), (196, 24), (246, 34), (118, 50), (224, 58)): home.line(x, y, x - 5, y + 15, '#6fa8d6', 1.8)
home.h = 272
field = R(450, 320); field.rect(40, 24, 340, 232, '#efe4cf').rect(120, 64, 180, 152, '#d9efdf', GREEN).text(210, 146, 'Vườn', size=19)
for n, x, y in (('A', 111, 230), ('B', 311, 230), ('C', 311, 60), ('D', 109, 60)): field.text(x, y, n, size=19, it=True)
field.arrow(40, 140, 120, 140).text(80, 132, '2 m', BLUE, 17).arrow(300, 140, 380, 140).text(340, 132, '2 m', BLUE, 17).arrow(250, 24, 250, 64).text(258, 50, '1 m', BLUE, 17, anchor='start').arrow(250, 216, 250, 256).text(258, 242, '1 m', BLUE, 17, anchor='start').text(160, 242, 'Lối đi', size=17)
field.text(200, 208, 'x', BLUE, 19, True).text(134, 146, 'y', BLUE, 19, True); field.h, field.w = 280, 420
A, B, o1, o2 = (0, 2.4), (0, -2.4), (-2.6, 0), (1.7, 0); C, D = sub(mul(2, o1), A), sub(mul(2, o2), A); r1, r2 = dist(o1, A), dist(o2, A); E = foot(D, A, C); Fp = foot(C, A, D); K = meet(C, Fp, D, E)
ok('thanh-hoa-8', near0(B, C, D), (dist(o2, E), r2), (dist(o1, Fp), r1), (K[0], 0), (dist(A, E) * dist(A, C), dist(A, Fp) * dist(A, D))); assert dist(A, E) < dist(A, C) and dist(A, Fp) < dist(A, D)
F['v10-thanh-hoa-muc-tieu-8'] = [home, field, G('', '', '', w=500, h=380).pts(A=A, B=B, O=o1, O_=o2, C=C, D=D, E=E, F=Fp, K=K).circ(o1, r1).circ(o2, r2).seg('A-C A-D C-D').hi('A-B').seg('C-F D-E', BLUE, 2).right('A B D', 'D E A', 'C F A')]

glass = R(360, 300); u = 23; x, top = 170, 62; a = 6 * u; S = (x, top + 8 * u); c = top + 3 * u; ok('viên bi', (3, (8 - 3) * 6 / 10))
glass.path('M%d %dL%d %dL%d %d' % (x - a, top, *S, x + a, top), INK, 2.4).ell(x, c, 3 * u, 3 * u, '#eaf6f3', GREEN, 2.2).rim(x, c, 3 * u, 3 * u * .24, GREY, 1.4).ell(x, top, a, a * .17).dimh(x - a, x + a, 24, '12 cm').line(x - a, 24, x - a, top, BLUE, 1).line(x + a, 24, x + a, top, BLUE, 1)
glass.text(x + a / 2 + 38, top + 4 * u + 14, '10 cm', BLUE, 17).dot(x, top).dot(*S).text(x, S[1] + 22, 'S', size=20, it=True).text(x - a - 13, top + 6, 'A', size=20, it=True).text(x + a + 13, top + 6, 'B', size=20, it=True); glass.h = S[1] + 34
sea = R(440, 330); ox, oy = 90, 262
sea.rect(0, 0, 440, 330, '#f3f9fd', 'none', 0).line(ox, oy, 412, oy, INK, 1.7).path('M412 %dl-10 -5M412 %dl-10 5' % (oy, oy), INK, 1.7).line(ox, oy, ox, 26, INK, 1.7).path('M%d 26l-5 10M%d 26l5 10' % (ox, ox), INK, 1.7).text(410, oy + 23, 'Đông', size=17, it=True, anchor='end').text(ox - 12, 36, 'Bắc', size=17, it=True, anchor='end')
sea.line(ox, 142, 318, oy, BLUE, 2, True).path('M%d %dv-11h11v11' % (ox, oy), RED, 1.6).dot(ox, oy).dot(318, oy).dot(ox, 142).text(ox - 14, oy + 20, 'O', size=20, it=True).text(ox - 8, oy + 44, 'Cảng', size=16).text(326, oy - 34, 'Tàu cá', size=17).text(ox + 16, 128, 'Tàu tuần tra', size=17, anchor='start')
sea.path('M306 %dh-52m10 -6l-10 6l10 6' % (oy - 13), RED, 2.4).path('M%d 130v-52m-6 10l6 -10l6 10' % (ox - 14), RED, 2.4)
A, B, C, D = (0, 0), (5, 0), (5, 5), (0, 5); th = 19; M, N = (5, 5 * math.tan(math.radians(th))), (5 * math.tan(math.radians(45 - th)), 5); H = foot(A, M, N); E = (5, -N[0])
ok('thanh-hoa-10', (angle(M, A, N), 45), (dist(A, H), 5), (dist(E, M), dist(M, N)), (angle(E, A, N), 90), (dist(C, M) + dist(C, N) + dist(M, N), 10)); assert dist(M, H) < dist(M, N)
F['v10-thanh-hoa-muc-tieu-10'] = [glass, sea, G('', '', '', w=410, h=500).pts(A=A, B=B, C=C, D=D, M=M, N=N, H=H, E=E).poly('A M N').seg('A-B B-C C-D D-A').seg('B-E').hi('M-N').seg('A-M A-N', BLUE, 2.2).seg('A-H', RED, 2).aux('A-E').right('A H N', 'A B C').ang('M A N', text='45°', r=40)]

# ------------------------------------------------------------------ vào 10, form Khánh Hoà
tree = one(['Khối 6', 'Khối 7', 'Khối 8', 'Khối 9'], [45, 60, 55, 80], 10, 'Số cây', 'Khối lớp', 90)
sign = R(430, 288); u = 330; x, y0, y1 = 44, 30, 30 + .6 * u; r = .2 * u
sign.path('M%s %sH%sV%sA%s %s 0 0 1 %s %sH%sA%s %s 0 0 1 %s %sz' % tuple(map(n2, (x, y0, x + u, y1 - r, r, r, x + u - r, y1, x + r, r, r, x, y1 - r))), INK, 2.3, WOOD).ell(x + u / 2, (y0 + y1) / 2, .1 * u, .1 * u, '#fff')
for s in (0, 1):
    q = x + s * u; i = q + (r if not s else -r); sign.path('M%s %sV%sH%s' % tuple(map(n2, (q, y1 - r, y1, i))), GREY, 1.6, 'none', True).path('M%s %sH%sV%s' % tuple(map(n2, (q, y1 - r, i, y1))), GREY, 1.6, 'none', True).dot(i, y1 - r)
sign.text(x + r / 2, y1 - r - 7, '0,2 m', BLUE, 16).text(x + u - r / 2, y1 - r - 7, '0,2 m', BLUE, 16).arrow(x + .4 * u, (y0 + y1) / 2, x + .6 * u, (y0 + y1) / 2).text(x + u / 2, (y0 + y1) / 2 - 7, '0,2 m', BLUE, 16)
sign.dimh(x, x + u, y1 + 34, '1 m', 22).dimv(x + u + 32, y0, y1, '0,6 m')
for n, p, q in (('A', x - 12, y1 + 14), ('B', x + u + 13, y1 + 16), ('C', x + u + 13, y0 + 2), ('D', x - 13, y0 + 4)): sign.text(p, q, n, size=20, it=True)
sign.w, sign.h = 470, 294
A, B, M = (-3, 0), (3, 0), (-3, 6.4); C = foot(A, M, B); I = mid(B, C)
ok('khanh-hoa-6', (dist(O, C), 3), (dist(M, A) ** 2, dist(M, C) * dist(M, B)), (angle(M, I, O), 90), (angle(M, C, A), 90))
tg = G('', '', '', w=390, h=440).pts(A=A, B=B, M=M, C=C, I=I, O=O).circ('O', 3).seg('A-B'); tg.line('A', 'M', .9, .6)
F['v10-khanh-hoa-muc-tieu-6'] = [tree, sign, parabola(R(360, 306), 180, 56, -1, [1, 2], 52, 52, 160, 45, 236), tg.hi('M-B').seg('A-C O-I', BLUE, 2).seg('O-M', GREY, 1.8).right('M A B', 'A C B', 'O I B')]

power = one(['Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7'], [160, 200, 260, 230], 50, 'Lượng điện (kWh)', 'Tháng', 300)
tower = R(520, 290); u = 270; x, y0 = 40, 36; W, Hh = 1.4 * u, .7 * u; y1 = y0 + Hh; r = .2 * u; mx = x + W / 2
tower.path('M%s %sH%sA%s %s 0 0 0 %s %sA%s %s 0 0 0 %s %sz' % tuple(map(n2, (mx - r, y1, x, Hh, Hh, mx, y0, Hh, Hh, x + W, y1))), 'none', 0, WOOD)
tower.ell(mx, y1, r, r, '#fff', INK, 2.2).rect(x - 4, y1 + 1.2, W + 8, r + 4, '#fff', 'none', 0)
tower.path('M%s %sV%sH%sV%s' % tuple(map(n2, (x, y1, y0, x + W, y1))), GREY, 1.6, 'none', True).path('M%s %sA%s %s 0 0 0 %s %sA%s %s 0 0 0 %s %s' % tuple(map(n2, (x, y1, Hh, Hh, mx, y0, Hh, Hh, x + W, y1))), INK, 2.3).line(x, y1, mx - r, y1, INK, 2.3).line(mx + r, y1, x + W, y1, INK, 2.3).line(mx - r, y1, mx + r, y1, GREY, 1.6, True)
tower.dot(mx, y0).arrow(mx - r, y1 + 16, mx + r, y1 + 16).text(mx, y1 + 35, '0,4 m', BLUE, 16).dimh(x, x + W, y1 + 48, '1,4 m', 21).dimv(x + W + 32, y0, y1, '0,7 m')
for n, p, q in (('A', x - 12, y1 + 14), ('B', x + W + 12, y1 + 16), ('C', x + W + 12, y0 - 2), ('D', x - 13, y0 - 2), ('P', mx, y0 - 10)): tower.text(p, q, n, size=20, it=True)
tower.w, tower.h = x + W + 92, y1 + 80
r = 3; M = (6, 0); A, B = sorted(tangents(M, O, r), key=lambda p: -p[1]); C = pol(O, r, 17); tg = add(C, (-C[1], C[0])); E, Fp = meet(C, tg, M, A), meet(C, tg, M, B)
ok('khanh-hoa-8', (angle(A, M, B), 60), (dist(E, A), dist(E, C)), (dist(Fp, B), dist(Fp, C)), (dist(M, E) + dist(M, Fp) + dist(E, Fp), 2 * dist(M, A)), (angle(E, O, Fp), 60))
F['v10-khanh-hoa-muc-tieu-8'] = [power, tower, parabola(R(360, 306), 180, 56, -2, [1, 2], 56, 26, 160, 45, 236), G('', '', '', w=470, h=340).pts(O=O, M=M, A=A, B=B, C=C, E=E, F=Fp).circ('O', r).hi('M-A M-B').seg('E-F', RED, 2.3).seg('O-A O-B O-C', GREY, 1.9).seg('O-E O-F', BLUE, 2).aux('O-M').right('O A M', 'O B M', 'O C E')]

shop = bars(['Quý 1', 'Quý 2', 'Quý 3', 'Quý 4'], [[120, 150, 135, 180], [138, 165, 162, 195]], 50, 'Doanh thu (triệu đồng)', 'Quý', legend=('Năm 2025', 'Năm 2026'), ymax=200)
tin = R(360, 330); u = 250; x, y0 = 50, 26; y1 = y0 + u; ex, ey = x + u / 2, y1 - u * math.sqrt(3) / 2; ok('E', (dist((ex, ey), (x, y1)), u), (dist((ex, ey), (x + u, y1)), u))
tin.rect(x, y0, u, u, '#dfe9ef').path('M%s %sA%s %s 0 0 1 %s %sA%s %s 0 0 1 %s %sz' % tuple(map(n2, (x, y1, u, u, ex, ey, u, u, x + u, y1))), 'none', 0, '#fff')
tin.path('M%s %sA%s %s 0 0 0 %s %s' % tuple(map(n2, (x + u, y1, u, u, x, y0))), BLUE, 2).path('M%s %sA%s %s 0 0 1 %s %s' % tuple(map(n2, (x, y1, u, u, x + u, y0))), GREEN, 2).line(x, y1, x + u, y1, INK, 1.6, True).dot(ex, ey)
for n, p, q in (('A', x - 13, y1 + 14), ('B', x + u + 13, y1 + 14), ('C', x + u + 13, y0 + 4), ('D', x - 13, y0 + 4), ('E', ex, ey - 12)): tin.text(p, q, n, size=20, it=True)
tin.text(ex, y1 - 70, 'Phần cắt bỏ', size=17)
B, C, A = (0, 0), (6, 0), (2.05, 4.9); E, Fp = foot(B, A, C), foot(C, A, B); H = meet(B, E, C, Fp); M = mid(B, C); D = sub(mul(2, M), H); a, b = mid(A, B), mid(B, C); o = meet(a, add(a, (A[1], -A[0])), b, add(b, (0, 1))); r = dist(o, A); K = cut(M, H, o, r)[1]; j = mid(A, H)
ok('khanh-hoa-10', (dist(o, D), r), (dist(A, D), 2 * r), (dist(j, K), dist(j, H)), (dist(j, E), dist(j, H)), (dist(j, Fp), dist(j, H)), (dist(A, E) * dist(A, C), dist(A, Fp) * dist(A, B))); assert dist(A, B) < dist(A, C) and max(angle(A, B, C), angle(B, A, C)) < 90
F['v10-khanh-hoa-muc-tieu-10'] = [shop, tin, parabola(R(380, 300), 190, 262, 3 / 4, [2, 4], 38, 18, 172, 244, 26), G('', '', '', w=440, h=450).pts(A=A, B=B, C=C, E=E, F=Fp, H=H, M=M, D=D, K=K, O=o).circ('O', r).seg('A-B B-C C-A').seg('B-E C-F', BLUE, 2).hi('K-D').seg('A-K', RED, 2).seg('B-D C-D', GREY, 1.8).circ(j, dist(j, H), GREY, 1.6, True).right('B E C', 'C F B', 'A K H')]

# ------------------------------------------------------------------ tốt nghiệp THPT: hình không gian chiếu vuông góc
class V(R):
    """chiếu vuông góc: az là hướng nhìn, el là độ cao mắt nhìn; đơn vị u điểm ảnh, gốc toạ độ ở (ox; oy)"""
    def cam(s, az, el, u, ox, oy): s.c = (math.radians(az), math.radians(el), u, ox, oy); return s
    def P(s, x, y, z=0): a, e, u, ox, oy = s.c; return ox + u * (-x * math.sin(a) + y * math.cos(a)), oy - u * (z * math.cos(e) - (x * math.cos(a) + y * math.sin(a)) * math.sin(e))
    def curve(s, pts, stroke=INK, w=2, fill='none', dash=False, close=False): return s.path('M' + 'L'.join('%s %s' % tuple(map(n2, s.P(*p))) for p in pts) + ('z' if close else ''), stroke, w, fill, dash)
    def ax(s, p, q, name, dx, dy):
        a, b = s.P(*p), s.P(*q); L = dist(a, b); ux, uy = (b[0] - a[0]) / L, (b[1] - a[1]) / L; s.line(*a, *b, INK, 1.5)
        for k in (1, -1): s.line(*b, b[0] - 9 * ux + 4.5 * k * uy, b[1] - 9 * uy - 4.5 * k * ux, INK, 1.5)
        return s.text(b[0] + dx, b[1] + dy, name, size=19, it=True)
rng = lambda a, b, n=60: [math.radians(a + (b - a) * j / n) for j in range(n + 1)]
cup = V(410, 420).cam(38, 20, 21, 204, 336); base = [(4 * math.cos(t), 4 * math.sin(t), 0) for t in rng(-90, 90)]; surf = [(4 * math.cos(t), 4 * math.sin(t), 12 * math.cos(t)) for t in rng(-90, 90)]
for p, q in zip(surf, base): ok('mặt nước z = 3x', (p[2], 3 * p[0]))
for i in range(60): cup.curve([base[i], base[i + 1], surf[i + 1], surf[i]], WATER, 1, WATER, close=True)
cup.curve(base, 'none', 0, WATER, close=True).curve(surf, BLUE, 2, WATER2, close=True)
az = 38; sil = [math.radians(az + 90), math.radians(az - 90)]
for t in sil: cup.curve([(4 * math.cos(t), 4 * math.sin(t), 0), (4 * math.cos(t), 4 * math.sin(t), 12)])
cup.curve([(4 * math.cos(t), 4 * math.sin(t), 12) for t in rng(0, 360)]).curve([(4 * math.cos(t), 4 * math.sin(t), 0) for t in rng(az - 90, az + 90)]).curve([(4 * math.cos(t), 4 * math.sin(t), 0) for t in rng(az + 90, az + 270)], GREY, 1.6, dash=True)
cup.curve([(0, -4, 0), (0, 4, 0)], GREEN, 2.6).curve([(0, 0, 0), (4, 0, 0), (4, 0, 12)], GREY, 1.6, dash=True).curve([(0, 0, 0), (4, 0, 12)], BLUE, 1.6, dash=True).curve([(0, 0, 0), (0, 0, 12)], GREY, 1.5, dash=True)
cup.ax((0, 0, 12), (0, 0, 15.4), 'z', 13, 8).ax((4, 0, 0), (7, 0, 0), 'x', -4, 20).ax((0, 4, 0), (0, 6.6, 0), 'y', 12, 6)
for p in ((0, 0, 0), (4, 0, 12)): cup.dot(*cup.P(*p))
q = cup.P(0, 0, 0); cup.text(q[0] + 4, q[1] + 21, 'O', size=19, it=True); q = cup.P(4, 0, 12); cup.line(q[0] - 4, q[1] - 2, 104, q[1] - 26, GREY, 1.3).text(100, q[1] - 26, '(4; 0; 12)', size=17, anchor='end')
F['thpt-muc-tieu-10-de-02'] = [cup]

rock = V(430, 340).cam(-64, 24, 72, 196, 266); hgt = lambda x: math.sqrt(3) * math.sqrt(max(0, 4 - x * x)); tri3 = lambda x: [(x, -math.sqrt(max(0, 4 - x * x)), 0), (x, math.sqrt(max(0, 4 - x * x)), 0), (x, 0, hgt(x))]
for x in (-1.75, -1.3, -.8, -.2, 1.5): a, b, c = tri3(x); rock.curve([a, c, b], '#b9c4ca', 1.3)
rock.curve([(2 * math.cos(t), 2 * math.sin(t), 0) for t in rng(0, -180)], INK, 2.2).curve([(2 * math.cos(t), 2 * math.sin(t), 0) for t in rng(0, 180)], GREY, 1.6, dash=True).curve([(x, 0, hgt(x)) for x in [2 * math.cos(t) for t in rng(0, 180)]], INK, 2.2)
a, b, c = tri3(.75); ok('tam giác đều', (math.dist(a, b), math.dist(a, c)), (math.dist(a, b), math.dist(b, c))); rock.curve([a, b, c], GREEN, 2.6, '#d5ecdd', close=True).curve([(.75, 0, 0), c], GREY, 1.5, dash=True).curve([(-2, 0, 0), (2, 0, 0)], BLUE, 1.8, dash=True).ax((2, 0, 0), (2.75, 0, 0), 'x', 4, 21)
for n, p, dx, dy in (('A', (-2, 0, 0), -13, 2), ('B', (2, 0, 0), 9, 20), ('O', (0, 0, 0), -3, 20), ('x', (.75, 0, 0), 6, 19)): q = rock.P(*p); rock.dot(*q).text(q[0] + dx, q[1] + dy, n, size=19, it=True)
F['thpt-muc-tieu-10-de-03'] = [rock]

if __name__ == '__main__': write(F, *sys.argv[1:3])
