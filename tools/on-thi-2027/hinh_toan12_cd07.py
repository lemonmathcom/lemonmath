"""34 hình cho câu hỏi Toán 12, bài 07 (toán thực tế dùng đạo hàm): mỗi hình chỉ ghi dữ kiện của đề, không ghi điều phải suy ra.
python3 tools/on-thi-2027/hinh_toan12_cd07.py          -> ghi vào data/hinh-2027.json, khoá nbv:nbv12-cd07-X000 (chạy lại không chèn trùng)
python3 tools/on-thi-2027/hinh_toan12_cd07.py xem.html -> thêm một trang xem thử mọi hình"""
import json, math, os, re, sys
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'but_ve.py'), encoding='utf-8').read())
CUT, GRASS, FLOWER, WALL = '#d5dade', '#cfe7c4', '#f7cdd8', '#c9b8a8'
F = {}
def put(code, alt, f): F['nbv:nbv12-cd07-' + code] = (alt, f)
def name(f, x, y, t, size=20): return f.text(x, y, t, INK, size, True)
def poly(f, pts, fill='none', stroke=INK, w=2.2, dash=False): return f.path('M' + 'L'.join('%s %s' % (n2(a), n2(b)) for a, b in pts) + 'z', stroke, w, fill, dash)
def corner(f, x, y, sx, sy, s=11): return f.path('M%s %sv%sh%s' % (n2(x + sx * s), n2(y), n2(sy * s), n2(-sx * s)), RED, 1.6)
def hatch(f, x0, x1, y, up=True, step=13):
    for x in range(int(x0), int(x1), step): f.line(x, y, x + 9, y - 10 if up else y + 10, GREY, 1.3)
    return f
def hatchv(f, x, y0, y1, step=13):
    for y in range(int(y0), int(y1), step): f.line(x, y + 9, x + 10, y, GREY, 1.3)
    return f

# ---------------------------------------------------------------- bờ biển, bờ hồ: đảo ở trên mặt nước, bờ là đường nằm ngang
def shore(isle, foot_, mid_, end, d, total, left=True, part=None):
    f = R(460, 250); y, xf, xe = 178, 70, 400
    if not left: xf, xe = 390, 60
    xm = xf + (xe - xf) * .4; s = 1 if left else -1
    f.rect(8, 8, 444, y - 8, WATER, 'none', 0).rect(8, y, 444, 62, SAND, 'none', 0).line(8, y, 452, y, INK, 2.2)
    f.line(xf, 52, xf, y, GREY, 1.7, True).line(xf, 52, xm, y, GREEN, 2.8).line(xm, y, xe, y, GREEN, 3.2)
    corner(f, xf, y, s, -1); f.text(xf - 10 * s, 122, d, BLUE, 17, anchor='end' if left else 'start')
    for x, yy in ((xf, 52), (xf, y), (xm, y), (xe, y)): f.dot(x, yy)
    name(f, xf, 40, isle); name(f, xf, y + 22, foot_); name(f, xm, y + 22, mid_); name(f, xe, y + 22, end)
    if part: f.text((xf + xm) / 2, y - 7, part, BLUE, 17, True)
    return f.dimh(min(xf, xe), max(xf, xe), 226, total, -5)
put('C027', 'Bờ hồ là đường thẳng chứa O, M, B với OB = 8 km. Người chèo xuồng ở A trên hồ, AO vuông góc với bờ và bằng 3 km. Đường đi gồm đoạn AM trên hồ và đoạn MB trên bờ.', shore('A', 'O', 'M', 'B', '3 km', '8 km'))
put('C033', 'Bờ biển là đường thẳng chứa A, D, B với AB = 20 km. Đảo C cách bờ CB = 6 km. Cáp đi dọc bờ từ A đến D rồi dưới biển từ D đến C.', shore('C', 'B', 'D', 'A', '6 km', '20 km', False))
put('D012', 'Bờ biển là đường thẳng chứa B, M, C với BC = 10 km. Đảo A cách bờ AB = 3 km, BM = x. Đường đi gồm đoạn AM trên biển và đoạn MC trên bờ.', shore('A', 'B', 'M', 'C', '3 km', '10 km', True, 'x'))
put('E027', 'Bờ biển là đường thẳng chứa A, M, C với AC = 10 km. Trạm B trên đảo, BC vuông góc với bờ và bằng 4 km. Cáp đi dọc bờ từ A đến M rồi dưới nước từ M đến B.', shore('B', 'C', 'M', 'A', '4 km', '10 km', False))
put('E030', 'Bờ hồ là đường thẳng chứa A, D, C với AC = 8 km. Trạm B trên đảo, BC vuông góc với bờ và bằng 3 km. Cáp đi dọc bờ từ A đến D rồi dưới nước từ D đến B.', shore('B', 'C', 'D', 'A', '3 km', '8 km', False))
def river(alt_mid, total, width, foot_=None, part=None, diag=None):
    f = R(460, 250); y0, y1, xa, xb = 62, 196, 62, 408; xm = xa + (xb - xa) * .34
    f.rect(8, 8, 444, 234, SAND, 'none', 0).rect(8, y0, 444, y1 - y0, WATER, 'none', 0).line(8, y0, 452, y0, INK, 2.2).line(8, y1, 452, y1, INK, 2.2)
    f.line(xa, y0, xa, y1, GREY, 1.7, True); corner(f, xa, y0, 1, 1)
    if diag: f.line(xa, y1, xb, y0, GREY, 1.7, True).text((xa + xb) / 2 + 26, (y0 + y1) / 2 + 24, diag, BLUE, 17)
    f.line(xa, y1, xm, y0, GREEN, 2.8).line(xm, y0, xb, y0, GREEN, 3.2).text(xa - 7, 134, width, BLUE, 17, anchor='end')
    for x, yy in ((xa, y1), (xm, y0), (xb, y0)) + (((xa, y0),) if foot_ else ()): f.dot(x, yy)
    name(f, xa, y1 + 24, 'A'); name(f, xm, y0 - 12, alt_mid); name(f, xb, y0 - 12, 'B')
    if foot_: name(f, xa, y0 - 12, foot_)
    if part: f.text((xa + xm) / 2, y0 + 20, part, BLUE, 17, True)
    if total: f.dimh(xa, xb, 28, total, -6)
    return f
put('C021', 'Con kênh hai bờ song song rộng 60 m. A ở bờ dưới, M và B ở bờ trên, AB = 300 m. Người cứu hộ bơi theo đoạn AM rồi chạy theo đoạn MB.', river('M', None, '60 m', diag='300 m'))
put('D010', 'Khúc sông hai bờ song song rộng 2 km. A ở bờ dưới, C, D, B ở bờ trên, AC vuông góc với bờ, CB = 6 km, CD = x. Đường đi gồm đoạn AD trên sông và đoạn DB trên bờ.', river('D', '6 km', '2 km', 'C', 'x'))

# ---------------------------------------------------------------- cắt bốn góc rồi gập thành hộp không nắp
def box(wt, ht, w, h, x):
    f = R(470, 246); x0, y0 = 46, 118 - h / 2
    f.rect(x0, y0, w, h, FILL)
    for a, b in ((x0, y0), (x0 + w - x, y0), (x0, y0 + h - x), (x0 + w - x, y0 + h - x)): f.rect(a, b, x, x, CUT)
    f.path('M%s %sh%sv%sh%sz' % tuple(map(n2, (x0 + x, y0 + x, w - 2 * x, h - 2 * x, -(w - 2 * x)))), GREEN, 2, 'none', True)
    f.text(x0 + x / 2, y0 - 7, 'x', BLUE, 18, True).text(x0 + w + 9, y0 + x / 2 + 5, 'x', BLUE, 18, True)
    f.dimh(x0, x0 + w, y0 + h + 17, wt, 19).dimv(x0 + w + 26, y0, y0 + h, ht)
    # hộp: phối cảnh xiên, mặt trên để hở
    W, D, H = (w - 2 * x) * .86, (h - 2 * x) * .42, x * 1.05; X, Y = 452 - W - D * .9, 150
    A, B, C, E = (X, Y), (X + W, Y), (X + W + D * .9, Y - D), (X + D * .9, Y - D); up = lambda p: (p[0], p[1] - H)
    poly(f, [A, B, C, E], '#f3e2b0', GREY, 1.4); poly(f, [E, C, up(C), up(E)], '#fbeec6', INK, 1.8); poly(f, [A, E, up(E), up(A)], '#f7e6b4', INK, 1.8)
    f.path('M%s %sL%s %sL%s %sL%s %sz' % tuple(map(n2, (*B, *C, *up(C), *up(B)))), INK, 2.2, 'rgba(255,244,214,.75)'); poly(f, [A, B, up(B), up(A)], 'rgba(255,244,214,.75)')
    return f.text(X - 8, Y - H / 2 + 6, 'x', BLUE, 18, True, anchor='end')
put('C006', 'Bên trái: tấm bìa 16 dm × 10 dm bị cắt bốn hình vuông cạnh x ở bốn góc, nét đứt là đường gập. Bên phải: chiếc hộp không nắp có chiều cao x.', box('16 dm', '10 dm', 176, 110, 24))
put('E005', 'Bên trái: tấm tôn hình vuông cạnh 48 cm bị cắt bốn hình vuông bằng nhau ở bốn góc, nét đứt là đường gập. Bên phải: chiếc khay không nắp.', box('48 cm', '48 cm', 150, 150, 32))
put('E007', 'Bên trái: tấm bìa 60 cm × 40 cm bị cắt bốn hình vuông cạnh x ở bốn góc, nét đứt là đường gập. Bên phải: chiếc hộp không nắp có chiều cao x.', box('60 cm', '40 cm', 174, 116, 27))
put('E008', 'Bên trái: tấm nhôm hình vuông cạnh 9 dm bị cắt bốn hình vuông cạnh x ở bốn góc, nét đứt là đường gập. Bên phải: chiếc thùng không nắp có chiều cao x.', box('9 dm', '9 dm', 150, 150, 32))

# ---------------------------------------------------------------- gập thành lăng trụ tam giác
f = R(470, 262); x0, y0, w, h, x = 34, 46, 216, 150, 62
f.rect(x0, y0, w, h, FILL).line(x0 + x, y0, x0 + x, y0 + h, GREEN, 2, True).line(x0 + w - x, y0, x0 + w - x, y0 + h, GREEN, 2, True)
for X, t, u in ((x0, 'A', 'D'), (x0 + x, 'E', 'F'), (x0 + w - x, 'G', 'H'), (x0 + w, 'B', 'C')): name(f, X, y0 - 9, t); name(f, X, y0 + h + 21, u); f.dot(X, y0).dot(X, y0 + h)
for X in (x0 + x / 2, x0 + w - x / 2): f.text(X, y0 - 7, 'x', BLUE, 18, True).text(X, y0 + h + 17, 'x', BLUE, 18, True)
f.dimh(x0, x0 + w, 236, '36 cm', 19).dimv(x0 + w + 17, y0, y0 + h, '25 cm')
P, Q, S = (344, 66), (432, 66), (388, 34); d = lambda p: (p[0], p[1] + 148)
poly(f, [P, Q, d(Q), d(P)], 'rgba(255,244,214,.8)', 'none', 0); poly(f, [P, Q, S], '#fbeec6'); f.line(*P, *d(P)).line(*Q, *d(Q)).line(*d(P), *d(Q)).line(*S, *d(S), GREY, 1.6, True).line(*d(P), *d(S), GREY, 1.6, True).line(*d(Q), *d(S), GREY, 1.6, True)
f.text(360, 42, 'x', BLUE, 18, True).text(416, 42, 'x', BLUE, 18, True)
put('C014', 'Bên trái: tấm nhôm ABCD với AB = 36 cm, AD = 25 cm, hai đường gập EF, GH song song với AD, AE = GB = DF = HC = x. Bên phải: lăng trụ đứng tam giác tạo thành, đáy là tam giác cân có cạnh bên x.', f)
f = R(470, 262); x0, y0, w, h, x = 20, 44, 226, 124, 41
f.rect(x0, y0, w, h, FILL).line(x0, y0 + x, x0 + w, y0 + x, GREEN, 2, True).line(x0, y0 + h - x, x0 + w, y0 + h - x, GREEN, 2, True).dimh(x0, x0 + w, 188, '80 cm', 20)
f.text(x0 + 14, y0 + x / 2 + 6, 'x', BLUE, 18, True).text(x0 + 14, y0 + h - x / 2 + 6, 'x', BLUE, 18, True).dimv(x0 + w + 13, y0, y0 + h, '36 cm')
a, b, c = (322, 176), (366, 176), (344, 138); v = (84, -46); sh = lambda p: (p[0] + v[0], p[1] + v[1])
poly(f, [c, b, sh(b), sh(c)], '#f7e6b4', INK, 2); poly(f, [a, b, c], '#fbeec6'); f.line(*a, *sh(a), GREY, 1.6, True).line(*sh(a), *sh(b), GREY, 1.6, True).line(*sh(a), *sh(c), GREY, 1.6, True)
f.text(324, 156, 'x', BLUE, 18, True).text(344, 196, '36 − 2x', BLUE, 17, True).text(424, 172, '80 cm', BLUE, 17)
put('D014', 'Bên trái: tấm tôn 80 cm × 36 cm, hai đường gấp song song với cạnh dài, mỗi đường cách cạnh dài gần nó một khoảng x. Bên phải: lăng trụ tam giác dài 80 cm, mặt cắt ngang là tam giác cân có cạnh bên x, cạnh đáy 36 − 2x.', f)

# ---------------------------------------------------------------- khung cửa
def window(names_=True, areas=False):
    f = R(300, 330); f.path('M70 126V290H230V126A80 80 0 0 0 70 126z', INK, 3, WATER).line(70, 126, 230, 126, INK, 3).dot(150, 126).line(150, 126, 150 + 80 * math.cos(math.radians(42)), 126 - 80 * math.sin(math.radians(42)), BLUE, 1.8)
    f.text(171, 90, 'r', BLUE, 19, True)
    if names_:
        for x, y, t in ((56, 304, 'A'), (244, 304, 'B'), (244, 130, 'C'), (56, 130, 'D')): name(f, x, y, t)
    if areas: f.path('M0 0', 'none', 0).text(116, 108, 'S<tspan dy="5" font-size="13">1</tspan>', INK, 20, True).text(150, 214, 'S<tspan dy="5" font-size="13">2</tspan>', INK, 20, True)
    return f
put('C023', 'Ô cửa gồm hình chữ nhật ABCD ở dưới, AB là cạnh đáy, và nửa hình tròn đường kính CD, bán kính r ở trên; thanh ngang CD ngăn giữa hai phần.', window())
put('D015', 'Khung cửa sổ gồm nửa hình tròn bán kính r, diện tích S1 ở trên và hình chữ nhật diện tích S2 ở dưới, có thanh ngang ngăn giữa hai phần.', window(False, True))
f = R(300, 330); s = 150; t = s * math.sqrt(3) / 2; X, Y = 75, 26 + t
f.path('M%s %sL150 26L%s %sV290H%sz' % tuple(map(n2, (X, Y, X + s, Y, X))), INK, 3, WATER).line(X, Y, X + s, Y, GREY, 1.8, True).dimh(X, X + s, 304, 'x', 19, True)
for p, q in (((X, Y), (150, 26)), ((150, 26), (X + s, Y)), ((X, Y), (X + s, Y))):
    m = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); L = math.dist(p, q); u = ((q[1] - p[1]) / L * 7, -(q[0] - p[0]) / L * 7); f.line(m[0] - u[0], m[1] - u[1], m[0] + u[0], m[1] + u[1], RED, 1.8)
put('C039', 'Khung cửa gồm hình chữ nhật có cạnh đáy x ở dưới và tam giác đều ở trên, cạnh dưới của tam giác đều trùng với cạnh trên của hình chữ nhật.', f)
f = R(320, 292); u = 21; X, Y, H = 160 - 4 * u, 26 + 3 * u, 92
f.path('M%s %sL160 26L%s %sv%sA%s %s 0 0 1 %s %sz' % tuple(map(n2, (X, Y, X + 8 * u, Y, H, 4 * u, 4 * u, X, Y + H))), INK, 3, FILL).line(X, Y, X + 8 * u, Y, GREY, 1.8, True).line(X, Y + H, X + 8 * u, Y + H, GREY, 1.8, True)
f.text(106, 50, '5x', BLUE, 19, True).text(214, 50, '5x', BLUE, 19, True).text(160, Y + 20, '8x', BLUE, 19, True)
put('C038', 'Từ trên xuống: tam giác cân có cạnh bên 5x và cạnh đáy 8x, hình chữ nhật có cạnh ngang 8x, nửa hình tròn có đường kính là cạnh dưới của hình chữ nhật. Dây uốn theo nét liền, hai đoạn ngăn bên trong vẽ nét đứt.', f)

# ---------------------------------------------------------------- quây rào ba phía
f = R(460, 250); f.rect(40, 44, 380, 0.1, 'none', WALL, 0).line(30, 48, 430, 48, INK, 3); hatch(f, 32, 424, 47); f.path('M110 48V204H350V48', GREEN, 3.4, GRASS).line(110, 48, 350, 48, INK, 3).text(230, 134, '288 m²', INK, 19).text(230, 26, 'Bức tường', INK, 17).text(230, 228, 'Lưới rào ba phía', GREEN, 17)
put('E012', 'Mảnh vườn hình chữ nhật diện tích 288 mét vuông có một cạnh nằm dọc bức tường, ba cạnh còn lại rào bằng lưới.', f)
def pens(top, left, right_):
    f = R(460, 224); f.rect(8, 8, 444, 46, WATER, 'none', 0).line(8, 54, 452, 54, '#2b7fb8', 2.6).text(230, 38, top, '#1d5fa8', 17)
    return f.path('M80 54V206H380V54', GREEN, 3.4, GRASS if left[:3] == 'Hoa' else '#dff0f8').line(230, 54, 230, 206, GREEN, 3.4).line(80, 54, 380, 54, '#2b7fb8', 2.6).text(155, 136, left, INK, 18).text(305, 136, right_, INK, 18)
put('E014', 'Hai ao hình chữ nhật bằng nhau nằm cạnh nhau, sát bờ kênh. Đoạn rào song song với bờ kênh giá 80 000 đồng mỗi mét, ba đoạn vuông góc với bờ kênh giá 40 000 đồng mỗi mét; phía bờ kênh không rào.', pens('Con kênh', 'Ao 1', 'Ao 2'))
put('E018', 'Hai luống hoa hình chữ nhật nằm sát nhau, dọc bờ hồ: luống hoa hồng và luống hoa cúc. Lưới quây một cạnh song song với bờ hồ và ba đoạn vuông góc với bờ hồ; phía bờ hồ không quây.', pens('Hồ nước', 'Hoa hồng', 'Hoa cúc'))

# ---------------------------------------------------------------- hình phẳng
f = R(330, 330); o, a, d = 165, 130, 78
f.rect(o - a, o - a, 2 * a, 2 * a, '#fbfaf3')
for i in range(4):
    r = lambda x, y, i=i: ((x, y), (-y, x), (-x, -y), (y, -x))[i]; q = [r(-(a - d), -a), r(a - d, -a), r(0, -d)]; poly(f, [(o + x, o + y) for x, y in q], FLOWER)
poly(f, [(o, o - d), (o + d, o), (o, o + d), (o - d, o)], GRASS); f.line(o, o, o + d, o, BLUE, 2).dot(o, o).text(o + d / 2, o - 7, 'd', BLUE, 19, True); name(f, o - 11, o + 18, 'O')
for x, y, t in ((22, 32, 'A'), (308, 32, 'B'), (308, 312, 'C'), (22, 312, 'D')): name(f, x, y, t)
f.text(o, 318, '6 m', BLUE, 17).text(o, o - d - 22, 'hoa', INK, 16).text(o - 8, o + 48, 'cỏ', INK, 16)
put('C011', 'Khu vườn hình vuông ABCD cạnh 6 m tâm O. Bốn luống hoa hình tam giác vuông cân có cạnh huyền nằm giữa mỗi cạnh của vườn, bốn đỉnh góc vuông là bốn đỉnh của bãi cỏ hình vuông tâm O; d là khoảng cách từ O đến một đỉnh của bãi cỏ.', f)
f = R(440, 256); o, y, r = 220, 206, 170; c = r * math.cos(math.radians(48)); s = r * math.sin(math.radians(48))
f.path('M%s %sA%s %s 0 0 1 %s %sz' % tuple(map(n2, (o - r, y, r, r, o + r, y))), INK, 2.4, WATER); poly(f, [(o - r, y), (o + r, y), (o + c, y - s), (o - c, y - s)], FILL, GREEN, 2.6); f.dot(o, y)
for x, yy, t in ((o - r - 12, y + 6, 'A'), (o + r + 13, y + 6, 'B'), (o + c + 13, y - s - 5, 'C'), (o - c - 13, y - s - 5, 'D')): name(f, x, yy, t)
f.dimh(o - r, o + r, y + 18, '4 dm', 22)
put('C012', 'Nửa hình tròn đường kính AB = 4 dm; hình thang ABCD có đáy lớn AB, hai đỉnh C, D nằm trên nửa đường tròn.', f)
f = R(440, 250); y, t, s = 186, 132, math.radians(56); X, Y = 154, y - t * math.sin(s); k = t * math.cos(s)
f.rect(8, y, 424, 56, WATER, 'none', 0).line(8, y, 432, y, '#2b7fb8', 2.6); poly(f, [(X, Y), (X + t, Y), (X + t + k, y), (X - k, y)], GRASS, 'none', 0); f.path('M%s %sL%s %sH%sL%s %s' % tuple(map(n2, (X - k, y, X, Y, X + t, X + t + k, y))), GREEN, 3.2)
for x, yy, n in ((X - 9, Y - 8, 'A'), (X + t + 9, Y - 8, 'B'), (X + t + k + 12, y - 7, 'C'), (X - k - 12, y - 7, 'D')): name(f, x, yy, n)
f.text(X + t / 2, Y - 9, '10 m', BLUE, 17).text(X - k / 2 - 11, y - t * .42, '10 m', BLUE, 17, anchor='end').text(X + t + k / 2 + 11, y - t * .42, '10 m', BLUE, 17, anchor='start').text(220, y + 34, 'Ao', '#1d5fa8', 17)
put('C013', 'Khu đất hình thang cân ABCD ven ao, đáy lớn CD nằm trên bờ ao; ba cạnh AB, BC, AD đều dài 10 m.', f)
f = R(440, 238); o, y, r = 220, 200, 170; an = math.radians(40); c, s = r * math.cos(an), r * math.sin(an)
f.path('M%s %sA%s %s 0 0 1 %s %sz' % tuple(map(n2, (o - r, y, r, r, o + r, y))), INK, 2.4, WOOD).rect(o - c, y - s, 2 * c, s, FILL, GREEN, 2.6).line(o, y, o + c, y - s, BLUE, 1.9).dot(o, y).text(o + c / 2 - 20, y - s / 2 - 14, '9 dm', BLUE, 17); name(f, o, y + 23, 'O')
put('E034', 'Tấm gỗ hình nửa hình tròn tâm O bán kính 9 dm; hình chữ nhật có một cạnh nằm trên đường kính và hai đỉnh nằm trên cung tròn.', f)

# ---------------------------------------------------------------- khối nội tiếp
f = R(350, 384); o, y, r, h = 150, 316, 105, 280; k = .5; rr, hh = r * k, h * (1 - k)
f.line(o - r, y, o, y - h, INK, 2.3).line(o + r, y, o, y - h, INK, 2.3).rim(o, y, r, 27, INK, 2.3)
f.ell(o, y, rr, 13.5, 'none', GREEN, 1.7, True).path('M%s %sV%sA%s 13.5 0 0 1 %s %sV%s' % tuple(map(n2, (o - rr, y, y - hh, rr, o + rr, y - hh, y))), GREEN, 2, 'none', True).path('M%s %sA%s 13.5 0 0 0 %s %s' % tuple(map(n2, (o - rr, y - hh, rr, o + rr, y - hh))), GREEN, 2)
f.line(o, y - h, o, y, GREY, 1.6, True).line(o, y, o + r, y, BLUE, 1.8, True).dot(o, y).dimh(o, o + r, y + 40, '3 dm', 20).dimv(o + r + 14, y - h, y, '9 dm')
put('C017', 'Hình nón có bán kính đáy 3 dm, chiều cao 9 dm; bên trong là hình trụ cùng trục, một đáy nằm trên đáy hình nón, đường tròn đáy còn lại nằm trên mặt xung quanh của hình nón.', f)
f = R(420, 268); o, y, r = 210, 206, 170; an = math.radians(40); c, s = r * math.cos(an), r * math.sin(an)
f.path('M%s %sA%s %s 0 0 1 %s %s' % tuple(map(n2, (o - r, y, r, r, o + r, y))), INK, 2.4, '#eef7fb').rim(o, y, r, 40, INK, 2.3)
f.ell(o, y - s, c, 30, 'rgba(207,231,196,.6)', GREEN, 2.1).ell(o, y, c, 30, 'none', GREEN, 1.7, True).line(o - c, y - s, o - c, y, GREEN, 2.1).line(o + c, y - s, o + c, y, GREEN, 2.1)
f.line(o, y, o + c, y - s, BLUE, 1.9).dot(o, y).text(o + 6, y - s * .5 - 8, 'R = 6√3 m', BLUE, 17); name(f, o - 13, y + 7, 'O')
put('E020', 'Mái vòm dạng nửa mặt cầu tâm O bán kính R bằng 6 căn 3 mét úp trên mặt sàn; kho chứa hình trụ có đáy dưới nằm trên sàn, cùng tâm O, đường tròn đáy trên nằm trên mái vòm.', f)

# ---------------------------------------------------------------- hồ có đảo, gấp hình chóp, góc hành lang, góc ao
f = R(460, 372); ox, oy, k = 62, 318, 60; P = lambda x, y: (ox + k * x, oy - k * y); arc = [P(3 * j / 30, 3 - (3 * j / 30) ** 2 / 3) for j in range(31)]
f.rect(8, 8, 444, 356, SAND, 'none', 0).rect(ox, 8, 452 - ox, oy - 8, WATER, 'none', 0); f.path('M%s %sL' % (ox, oy) + 'L'.join('%s %s' % (n2(a), n2(b)) for a, b in arc) + 'z', 'none', 0, SAND)
f.path('M' + 'L'.join('%s %s' % (n2(a), n2(b)) for a, b in arc), GREEN, 3).line(ox, 8, ox, 364, INK, 2).line(8, oy, 452, oy, INK, 2)
I = P(5, 4); M = P(1.2, 3 - 1.44 / 3); L = math.dist(I, M); N = (I[0] + (M[0] - I[0]) * k / L, I[1] + (M[1] - I[1]) * k / L)
f.ell(*I, k, k, GRASS, INK, 2).line(ox, I[1], I[0], I[1], GREY, 1.6, True).line(I[0], I[1], I[0], oy, GREY, 1.6, True).line(*M, *N, RED, 3.4).line(*N, *I, GREY, 1.4, True)
for p in (P(0, 0), P(0, 3), P(3, 0), I, M, N): f.dot(*p)
name(f, ox - 14, oy + 21, 'O'); name(f, ox - 14, P(0, 3)[1] + 6, 'A'); name(f, P(3, 0)[0], oy + 23, 'B'); name(f, I[0] + 13, I[1] - 6, 'I'); name(f, M[0] - 4, M[1] + 24, 'M'); name(f, N[0] - 6, N[1] + 24, 'N')
f.text(ox - 16, 28, 'd<tspan dy="5" font-size="13">1</tspan>', INK, 19, True).text(436, oy + 22, 'd<tspan dy="5" font-size="13">2</tspan>', INK, 19, True).text(ox + 118, I[1] - 8, '50 m', BLUE, 17).text(I[0] + 7, oy - 62, '40 m', BLUE, 17, anchor='start').text(ox - 9, oy - 80, '30 m', BLUE, 16, anchor='end').text(ox + 78, oy + 22, '30 m', BLUE, 16).text(ox + 58, oy - 42, 'đất liền', INK, 16)
put('C031', 'Hai đường thẳng d1 (thẳng đứng) và d2 (nằm ngang) vuông góc tại O, OA = OB = 30 m. Phần đất liền giới hạn bởi OA, OB và cung parabol AB có đỉnh A; bên ngoài cung là hồ. Đảo hình tròn tâm I cách d1 50 m, cách d2 40 m. Cầu MN nối điểm M trên cung AB với điểm N trên bờ đảo.', f)
f = R(480, 300); o, y, a, d = 142, 150, 116, 80; O4 = [(o, y - d), (o + d, y), (o, y + d), (o - d, y)]; V = [(o - a, y - a), (o + a, y - a), (o + a, y + a), (o - a, y + a)]
f.rect(o - a, y - a, 2 * a, 2 * a, CUT)
for i in range(4): poly(f, [V[i], O4[i - 1], O4[i]], FILL)
poly(f, O4, '#fbeec6', GREEN, 2, True); f.dot(o, y).line(o, y, *O4[0], GREY, 1.3, True).line(o, y, *O4[1], GREY, 1.3, True)
for (x, yy), t, dx, dy in zip(V, 'ABCD', (-11, 11, 11, -11), (-3, -3, 16, 16)): name(f, x + dx, yy + dy, t)
for (x, yy), t, dx, dy in zip(O4, 'MNPQ', (0, 14, 0, -14), (-9, 6, 21, 6)): name(f, x + dx, yy + dy, t)
name(f, o - 12, y + 17, 'O'); f.text(o + d / 2 + 11, y - d / 2 - 7, 'x', BLUE, 18, True).text(o, y + a + 26, '40 cm', BLUE, 17)
q = [(300, 200), (420, 238), (462, 196), (342, 158)]; T = (381, 60); H = ((q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2)
poly(f, [T, q[0], q[1]], '#fbeec6', 'none', 0); poly(f, [T, q[1], q[2]], '#f3e2b0', 'none', 0)
f.line(*q[0], *q[1]).line(*q[1], *q[2]).line(*T, *q[0]).line(*T, *q[1]).line(*T, *q[2]).line(*q[0], *q[3], GREY, 1.6, True).line(*q[3], *q[2], GREY, 1.6, True).line(*T, *q[3], GREY, 1.6, True).line(*T, *H, BLUE, 1.9, True)
f.dot(*H).text(H[0] + 10, 176, 'h', BLUE, 19, True).text(350, 240, 'x', BLUE, 18, True).text(T[0], 44, 'A, B, C, D chụm lại', INK, 17)
put('D011', 'Bên trái: hình vuông ABCD cạnh 40 cm tâm O, bên trong là hình vuông MNPQ cạnh x xoay chéo, cùng tâm O; bốn tam giác AMB, BNC, CPD, DQA tô xám bị cắt bỏ, nét đứt là đường gấp. Bên phải: hình chóp tứ giác đều đáy MNPQ cạnh x, chiều cao h, bốn đỉnh A, B, C, D chụm lại thành đỉnh chóp.', f)
f = R(460, 330); ox, oy, k = 58, 274, 50; P = lambda x, y: (ox + k * x, oy - k * y)
f.rect(ox, 14, 2.7 * k, oy - 14, SAND, 'none', 0).rect(ox, oy - k, 446 - ox, k, SAND, 'none', 0).line(ox, 14, ox, oy, INK, 3.2).line(ox, oy, 446, oy, INK, 3.2).path('M%s 14V%sH446' % (n2(ox + 2.7 * k), n2(oy - k)), INK, 3.2)
hatchv(f, ox - 12, 18, 268); hatch(f, ox, 440, oy + 2, False)
f.line(*P(4.9, 0), *P(0, 1 + 2.7 / 2.2), RED, 3)
for p, t, dx, dy in ((P(4.9, 0), 'P', 0, 26), (P(0, 1 + 2.7 / 2.2), 'Q', -24, 6), (P(2.7, 1), 'I', 13, -9)): f.dot(*p); name(f, p[0] + dx, p[1] + dy, t)
f.dimh(ox + 2, ox + 2.7 * k - 2, 50, '2,7 m').dimv(414, oy - k + 2, oy - 2, '1 m', -1)
put('E039', 'Nhìn từ trên xuống: hành lang hình chữ L, một nhánh rộng 2,7 m, nhánh kia rộng 1 m. Đoạn thẳng PQ đi qua góc tường trong I, P và Q nằm trên hai bức tường ngoài.', f)
f = R(460, 300); ox, oy, k = 52, 250, 50; K = (ox + 3 * math.sqrt(3) * k, oy - k); xp = 6.9; P_, Q_ = (ox + xp * k, oy), (ox, oy - k * xp / (xp - 3 * math.sqrt(3)))
f.rect(ox, 10, 440 - ox, oy - 10, WATER, 'none', 0); poly(f, [(ox, oy), P_, Q_], GRASS, 'none', 0); f.line(ox, 10, ox, oy, INK, 2.8).line(ox, oy, 448, oy, INK, 2.8).line(*P_, *Q_, WOOD, 5).line(*P_, *Q_, INK, 1.4).line(ox, K[1], *K, GREY, 1.7, True).line(*K, K[0], oy, GREY, 1.7, True).dot(*K)
name(f, ox - 14, oy + 18, 'O'); name(f, 440, oy + 23, 'x'); name(f, ox - 15, 26, 'y'); name(f, K[0] + 10, K[1] - 11, 'K'); f.text(ox + 130, K[1] - 8, '3√3 m', BLUE, 17).text(K[0] - 8, oy - 19, '1 m', BLUE, 17, anchor='end')
put('C034', 'Góc ao vuông tại O với hai bờ Ox, Oy. Cọc K cách Ox 1 m và cách Oy 3 căn 3 mét. Cây sào đi qua K, hai đầu chạm vào hai bờ Ox và Oy.', f)

# ---------------------------------------------------------------- cáp tì đỉnh cột, thang tì bờ rào, ngã tư, vòi phun
def lean(hp, gap, left, th, tg, thing, wall, hh=330):
    f = R(380, hh); g, xw = hh - 52, 300; xh = xw - gap; xa = xh - left; top = g - hp * (left + gap) / left
    f.line(16, g, 364, g, INK, 2.6); hatch(f, 18, 356, g + 2, False); f.rect(xw, 24, 40, g - 24, WALL).line(xh, g, xh, g - hp, BLUE, 4).line(xa, g, xw, top, GREEN, 3)
    f.dot(xa, g).dot(xh, g - hp).dot(xw, top).text(xh - 9, g - hp * .4, th, BLUE, 17, anchor='end').dimh(xh, xw, g + 26, tg, 18).text(xw + 20, 16, wall, INK, 16)
    return f.text(xa + left * .34, g - hp * .56, thing, GREEN, 17, anchor='end')
put('E017', 'Nhìn ngang: cột thép cao 8 m cách tường toà nhà 1 m; sợi cáp thẳng nối một điểm trên mặt đất với tường và tì vào đỉnh cột.', lean(176, 58, 180, '8 m', '1 m', 'cáp', 'tường', 350))
put('E028', 'Nhìn ngang: bờ rào cao 3 m cách tường nhà kho 1 m; chiếc thang có chân trên mặt đất, thân tì lên mép trên bờ rào, đầu thang chạm vào tường.', lean(118, 62, 108, '3 m', '1 m', 'thang', 'tường', 310))
f = R(420, 292); ox, oy = 296, 226
f.rect(ox - 15, 10, 30, 274, '#e4e8ea', 'none', 0).rect(12, oy - 15, 396, 30, '#e4e8ea', 'none', 0).line(ox, 10, ox, 284, '#fff', 1.6, True).line(12, oy, 408, oy, '#fff', 1.6, True)
A, B = (ox, 108), (112, oy); f.line(*A, *B, GREY, 1.7, True).dot(*A).dot(*B).dot(ox, oy)
for (x, y), (u, v) in ((A, (0, -52)), (B, (62, 0))): f.path('M%s %sl%s %s' % (x, y, u, v), RED, 3); f.path('M%s %sl%s %sM%s %sl%s %s' % ((x + u, y + v, -6, 11, x + u, y + v, 6, 11) if v else (x + u, y + v, -11, -6, x + u, y + v, -11, 6)), RED, 3)
name(f, ox + 24, 116, 'A'); name(f, 104, oy + 34, 'B'); name(f, ox + 26, oy + 32, 'O'); f.text(ox + 22, 76, '40 km/h', RED, 17, anchor='start').text(178, oy + 36, '30 km/h', RED, 17)
f.path('M52 84V34M52 34l-6 11M52 34l6 11', INK, 2).text(52, 26, 'Bắc', INK, 16)
put('E023', 'Hai con đường vuông góc tại ngã tư O. Xe tải A chạy từ O về hướng Bắc với vận tốc 40 km/h; xe khách B ở phía Tây chạy về O với vận tốc 30 km/h. Nét đứt là khoảng cách giữa hai xe.', f)
f = R(440, 250); ox, oy, X, H = 62, 186, 300, 128; pts = [(ox + X * t / 40, oy - 4 * H * (t / 40) * (1 - t / 40)) for t in range(41)]
f.rect(8, oy, 424, 56, WATER, 'none', 0).line(8, oy, 420, oy, INK, 1.9).path('M426 %sl-10 -5M426 %sl-10 5' % (oy, oy), INK, 1.9).line(420, oy, 426, oy, INK, 1.9).line(ox, 242, ox, 20, INK, 1.9).path('M%s 16l-5 10M%s 16l5 10' % (ox, ox), INK, 1.9).path('M' + 'L'.join('%s %s' % (n2(a), n2(b)) for a, b in pts), '#2b7fb8', 3.2)
f.dot(ox, oy).dot(ox + X, oy).dimh(ox, ox + X, oy + 26, 'khoảng cách cần tìm', 21); name(f, ox - 14, oy + 20, 'O'); name(f, 424, oy - 11, 'x'); name(f, ox - 15, 30, 'y')
put('E038', 'Hệ trục Oxy với trục Ox nằm trên mặt nước. Tia nước phun ra từ O có dạng parabol, rơi xuống trục Ox tại một điểm có hoành độ dương.', f)

if __name__ == '__main__':
    path = os.path.join(HERE, '..', '..', 'data', 'hinh-2027.json'); data = json.load(open(path, encoding='utf-8')); new = {}
    for key, (alt, f) in F.items():
        svg = f.svg().replace('<svg ', STYLE + 'role="img" aria-label="%s" ' % alt.replace('"', '&quot;'), 1)
        uid = key.split('-')[-1].lower(); new[key] = svg.replace('id="mm"', 'id="mm-cd07-%s"' % uid).replace('url(#mm)', 'url(#mm-cd07-%s)' % uid)
    # đặt cạnh các hình nbv khác, giữa tệp: các nhánh khác thêm đề vào cuối tệp nên không xung đột
    out, last = {}, [k for k in data if k.startswith('nbv:') and k not in new][-1]
    for k, v in data.items():
        if k in new: continue
        out[k] = v
        if k == last: out.update(new)
    open(path, 'w', encoding='utf-8', newline='\n').write(json.dumps(out, ensure_ascii=False, indent=1)); print(len(new), 'hình')
    if len(sys.argv) > 1: open(sys.argv[1], 'w', encoding='utf-8').write('<meta charset="utf-8"><body style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;background:#eee;font:16px sans-serif">' + ''.join('<div><b>%s</b>%s</div>' % (k[-4:], v) for k, v in new.items()))
