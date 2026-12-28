#!/usr/bin/env python3
"""19 hình cho phần bổ sung bộ ôn thi theo mốc điểm (28/12/2026), vẽ bằng bút của tools/goi-luyen/hinh_hoc.py.
Mọi điểm tính bằng toạ độ từ giả thiết, quan hệ trong đề được thử lại bằng số (ok).
  python3 tools/on-thi-2027/hinh_theo_moc.py <thư mục .md đã sửa> <hinh.json>   -> dùng với them.py --hinh"""
import json, math, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, '..', 'goi-luyen', 'hinh_hoc.py'), encoding='utf-8').read().split('# ---------------------------------------------------------------- ví dụ')[0])
S3, R5 = math.sqrt(3), 5
out, rows = {}, []
def fig(key, anchor, **k):
    f = Fig(key, '', '', **k); rows.append((key, anchor, f)); return f

# ---- v10-07 Câu 40: tam giác cân đỉnh 36°
h = .5 / math.tan(math.radians(18)); A, B, C = (.5, h), (0, 0), (1, 0); D = meet(B, pol(B, 1, 36), A, C); M, K = mid(A, B), (.5, 0)
ok('v10-07/40', (dist(B, D), 1), (dist(A, D), 1), (angle(D, M, A), 90), (dist(A, B), (1 + 5 ** .5) / 2))
fig('v10-07-he-thuc-luong-bo-sung', '*Hình:* tam giác $ABC$ cân', w=330, h=420).pts(A=A, B=B, C=C, D=D, M=M, K=K).poly('A B C').seg('A-B B-C C-A').hi('B-D')\
    .seg('D-M', BLUE, 2).aux('A-K').right('D M A', 'A K C').ang('D B A', text='36°', r=30).ang('C B D', r=30, text='36°').ang('B A C', r=40, text='36°')

# ---- v10-08
A, B, C = (0, 0), (0, 4.6), (7, 0); H = foot(A, B, C); E, F = foot(H, A, B), foot(H, A, C)
ok('v10-08/31', (angle(A, F, E), angle(A, B, C)), (dist(mid(A, H), E), dist(A, H) / 2))
fig('v10-08-duong-tron-bo-sung', '*Hình:* tam giác $ABC$ vuông tại $A$').pts(A=A, B=B, C=C, H=H, E=E, F=F).poly('A E H F').circ(mid(A, H), dist(A, H) / 2, GREEN, 1.8, True)\
    .seg('A-B B-C C-A').seg('A-H E-F', GREEN, 2).seg('H-E H-F', BLUE, 2).right('B H A', 'H E B', 'H F C')
M = (25, 0); A, B = sorted(tangents(M, O, 15), key=lambda p: -p[1]); H = foot(O, A, B)
ok('v10-08/33', (dist(A, B), 24), (H[0], 9), (dist(M, A), 20))
fig('v10-08-duong-tron-bo-sung', '*Hình:* đường tròn tâm $O$, dây $AB$').pts(O=O, M=M, A=A, B=B, H=H).circ('O', 15).seg('M-A M-B').hi('A-B').seg('O-A O-B', BLUE, 2).seg('O-M', GREY, 1.9).right('O A M', 'M B O', 'M H A').num('O-A', '15', 1)
A, B, C = pol(O, 5, 116), pol(O, 5, 212), pol(O, 5, 328); M = pol(O, 5, 270); D = meet(A, M, B, C)
ok('v10-08/35', (angle(B, A, D), angle(D, A, C)), (dist(M, B) ** 2, dist(M, D) * dist(M, A)))
fig('v10-08-duong-tron-bo-sung', '*Hình:* tam giác $ABC$ nội tiếp $(O)$; $D$').pts(A=A, B=B, C=C, O=O, M=M, D=D).poly('A B C').circ('O', 5).seg('A-B B-C C-A').hi('A-M').seg('M-B M-C', BLUE, 2).aux('O-M').ang('B A M', r=34).ang('M A C', r=34)
M = (-13, 0); P = pol(M, 1, -math.degrees(math.asin(3 / 13))); B, C = cut(M, P, O, 5); I = mid(B, C); A = max(tangents(M, O, 5), key=lambda p: p[1])
ok('v10-08/36', (dist(B, C), 8), (dist(O, I), 3), (dist(M, A) ** 2, dist(M, B) * dist(M, C)), (dist(M, B), 4 * 10 ** .5 - 4))
fig('v10-08-duong-tron-bo-sung', '*Hình:* $M$ ở ngoài đường tròn; $MA$', w=470).pts(M=M, A=A, B=B, C=C, I=I, O=O).circ('O', 5).seg('M-A M-C').seg('O-A O-I O-B', BLUE, 2).seg('O-M', GREY, 1.9).right('O A M', 'O I M')
A, B, I, K = (-40, -30), (40, -30), (0, -30), (0, -50); a = math.degrees(math.asin(.8))
ok('v10-08/37', (dist(A, O), 50), (dist(I, K), 20))
f = fig('v10-08-duong-tron-bo-sung', '*Mô hình:* mặt cắt ngang', h=390).pts(O=O, A=A, B=B, I=I, K=K)
f.items.append(('poly', [pol(O, 50, 270 - a + 2 * a * j / 60) for j in range(61)], '#cfe8f7'))
f.circ('O', 50).seg('A-B', BLUE, 2.6).seg('O-A O-B', GREEN, 2).seg('O-K', GREY, 1.9).right('O I B').num('O-B', '50', -1).num('A-I', '40', -1, .45)
A, B, C, D = (-5, 0), (5, 0), (0, 5), (0, -5); M = pol(O, 5, 36); E, F = meet(A, M, O, C), meet(D, M, O, B)
ok('v10-08/38', (dist(A, E) * dist(A, M), 50), (dist(A, F) * dist(D, E), 50), (angle(A, D, F), angle(A, E, O)))
fig('v10-08-duong-tron-bo-sung', '*Hình:* $AB$ nằm ngang ($A$ bên trái), $CD$').pts(A=A, B=B, C=C, D=D, O=O, M=M, E=E, F=F).poly('A E F D').circ('O', 5).seg('A-B C-D').hi('A-M D-M').seg('A-D E-F', BLUE, 2).aux('M-B').right('C O B', 'A M B')
H = (-2.2, 0); y = math.sqrt(25 - H[0] ** 2); C, D = (H[0], y), (H[0], -y); M = pol(O, 5, 42); E = meet(A, M, C, D)
a1, b1 = mid(C, E), mid(C, M); I = meet(a1, add(a1, (1, 0)), b1, add(b1, (-(M[1] - C[1]), M[0] - C[0])))
ok('v10-08/40', (dist(I, C), dist(I, M)), (dist(I, C), dist(I, E)), (dist(meet(C, B, I, add(I, (0, 1))), I), 0), (dist(A, E) * dist(A, M), dist(A, C) ** 2))
fig('v10-08-duong-tron-bo-sung', '*Hình:* $AB$ nằm ngang ($A$ bên trái), $H$', h=390).pts(A=A, B=B, C=C, D=D, H=H, M=M, E=E, I=I, O=O).circ('O', 5).circ(I, dist(I, C), GREEN, 1.8, True)\
    .seg('A-B C-D').hi('A-M').seg('B-C', BLUE, 2.2).seg('A-C M-B C-M', GREY, 1.8).right('C H B', 'A M B')

# ---- v10-11 Mẫu 4
A, B, C = (2.5, 6), (0, 0), (7, 0); E, F = foot(B, A, C), foot(C, A, B); H = meet(B, E, C, F)
ok('v10-11/mau4', (dist(mid(B, C), E), 3.5), (dist(mid(B, C), F), 3.5), (angle(A, E, H) + angle(A, F, H), 180))
fig('v10-11-so-tay-cong-thuc', '*Hình vẽ:* tam giác nhọn').pts(A=A, B=B, C=C, E=E, F=F, H=H).poly('A F H E').seg('A-B B-C C-A').hi('B-E C-F').right('B E C', 'C F B')

# ---- đề
A, B = (-5, 0), (5, 0); C = (-1.4, 4.8); D = meet(B, C, A, (-5, 1)); E = mid(A, D)
ok('ba-phan/21', (dot(sub(E, C), C), 0), (dist(E, A), dist(E, C)))
fig('v10-de-dang-ba-phan', '*Hình vẽ:* đường tròn tâm $O$', h=400).pts(A=A, B=B, C=C, D=D, E=E, O=O).poly('O A E C').circ('O', 5).seg('A-B A-D B-D').hi('E-C').seg('O-C O-E', BLUE, 2).seg('A-C', GREY, 1.8).right('B A D', 'O C E', 'A C B')
A, B, C, D = (-7, 24), (-20, -15), (20, -15), (7, -24); H, E = foot(A, B, C), foot(B, A, D)
ok('tn-tl/5', (E[0], 308 / 125), (E[1], -1056 / 125), (dot(sub(E, H), sub(C, A)), 0), (dist(A, B) * dist(A, C), dist(A, H) * 50))
fig('v10-de-dang-trac-nghiem-tu-luan', '*Hình vẽ:* tam giác nhọn', h=390).pts(A=A, B=B, C=C, D=D, H=H, E=E, O=O).poly('A B C').circ('O', 25).seg('A-B B-C C-A').seg('A-D', GREEN, 2.2).seg('A-H B-E', BLUE, 2).hi('H-E').seg('D-C', GREY, 1.9).right('A H C', 'B E A', 'A C D')
A, B = (-1, 0), (1, 0); C = pol(O, 1, 112); H = foot(C, A, B); K = meet(B, C, A, (-1, 1)); D = mid(A, K); I = meet(B, D, C, H)
ok('dau-vao/15', (dot(sub(D, C), C), 0), (dist(I, C), dist(I, H)), (dist(D, A), dist(D, C)))
fig('v10-de-kiem-tra-dau-vao', '*Hình vẽ:* đường tròn tâm $O$', h=390).pts(A=A, B=B, C=C, H=H, K=K, D=D, I=I, O=O).circ('O', 1).seg('A-B').seg('A-D D-C B-C').hi('B-D').seg('C-H', BLUE, 2.2).seg('O-D A-C', GREY, 1.8).aux('D-K C-K').right('B A D', 'O C D', 'C H B')
M = (2, 0); C = (.5, S3 / 2); E = meet(A, C, M, (2, 1)); I = mid(B, E)
ok('moc7-3/5', (E[1], S3), (dist(M, C), dist(M, E)), (dot(sub(M, I), sub(C, E)), 0), (dist(I, C), dist(I, E)))
fig('v10-de-moc-7-so-3', '*Hình vẽ:* đường tròn tâm $O$', w=450).pts(A=A, B=B, C=C, M=M, E=E, I=I, O=O).poly('B C E M').circ('O', 1).seg('A-M A-E M-E').hi('M-C').seg('B-C O-C', GREY, 1.9).seg('B-E M-I', BLUE, 2).right('A M E', 'A C B', 'O C M')
A, B, C = (0, 0), (0, 5), (7, 0); o = (3.5, 0); D = foot(A, B, C); M = mid(A, B); K = meet(o, M, A, D)
ok('moc8-3/5', (dist(o, D), 3.5), (dot(sub(M, D), sub(o, D)), 0), (dist(M, K) * dist(M, o), dist(M, B) ** 2), (angle(M, K, B), angle(M, B, o)))
fig('v10-de-moc-8-so-3', '*Hình vẽ:* tam giác $ABC$ vuông', w=420, h=430).pts(A=A, B=B, C=C, D=D, M=M, K=K, O=o).poly('A M D O').circ('O', 3.5).seg('A-B B-C C-A').hi('M-D').seg('A-D O-M', BLUE, 2).seg('O-D', GREY, 1.9).aux('B-K B-O').right('O D M', 'A D C', 'M K A')
A, B = (-1, 0), (1, 0); C = pol(O, 1, 62); D = meet(A, C, B, (1, 1)); M = mid(B, D); E = meet(O, M, B, C)
ok('moc8-4/5', (dist(M, C), dist(M, B)), (dist(O, E) * dist(O, M), 1), (dist(A, C) * dist(A, D), 4), (dist(E, B), dist(E, C)))
f = fig('v10-de-moc-8-so-4', '*Hình vẽ:* đường tròn tâm $O$', w=420, h=390).pts(A=A, B=B, C=C, D=D, M=M, E=E, O=O).poly('O B M C').circ('O', 1).seg('A-B A-D'); f.line('B', 'D', .55, .3)
f.hi('M-C').seg('B-C O-M', BLUE, 2).seg('O-C', GREY, 1.9).right('A B D', 'O C M', 'A C B', 'O E B').text((1, -.55), 'd', 13, -4)
B, C, o, A = (-4, 0), (4, 0), (0, 3), (-math.sqrt(25 - 20.25), 7.5); D = (A[0], 0); E = foot(B, A, C); H = meet(B, E, A, D); K = sub(mul(2, o), A); N = (A[0], -1.5); M = (0, 0)
ok('moc10-3/5', (dist(A, o), 5), (H[1], 1.5), (dist(N, o), 5), (dist(H, M) + dist(M, K), dist(H, K)), (dist(A, H), 2 * dist(o, M)))
fig('v10-de-moc-10-so-3', '*Hình vẽ:* đường tròn $(O)$, dây $BC$', w=420, h=430).pts(A=A, B=B, C=C, O=o, D=D, E=E, H=H, K=K, N=N, M=M).poly('B H C K').circ('O', 5).seg('A-B B-C C-A').hi('A-N B-E').seg('A-K', BLUE, 2).seg('B-H H-C C-K K-B', GREY, 1.8).aux('H-K O-M').right('A D C', 'B E A', 'O M C')

# ---- đồ thị và biểu đồ
def grid(x0, x1, y0, y1, curves, points, u=36, label='x'):
    n2 = lambda v: ('%.1f' % v).rstrip('0').rstrip('.'); W, Hh = (x1 - x0) * u + 60, (y1 - y0) * u + 60
    X, Y = (lambda x: 30 + (x - x0) * u), (lambda y: 30 + (y1 - y) * u); q = []
    for x in range(x0, x1 + 1): q.append('<path d="M%s %sV%s" stroke="#e3e9ec"/>' % (n2(X(x)), n2(Y(y1)), n2(Y(y0))))
    for y in range(y0, y1 + 1): q.append('<path d="M%s %sH%s" stroke="#e3e9ec"/>' % (n2(X(x0)), n2(Y(y)), n2(X(x1))))
    q.append('<g stroke="%s" stroke-width="1.7" fill="none"><path d="M%s %sH%s" marker-end="url(#mt)"/><path d="M%s %sV%s" marker-end="url(#mt)"/></g>' % (INK, n2(X(x0) - 12), n2(Y(0)), n2(X(x1) + 18), n2(X(0)), n2(Y(y0) + 12), n2(Y(y1) - 18)))
    t = lambda x, y, s, c=INK, size=16, it=False: '<text x="%s" y="%s" fill="%s" font-size="%d"%s>%s</text>' % (n2(x), n2(y), c, size, ' font-style="italic"' if it else '', s)
    words = [t(X(x1) + 20, Y(0) + 20, 'x', it=True), t(X(0) - 14, Y(y1) - 14, 'y', it=True), t(X(0) - 11, Y(0) + 18, 'O', it=True)]
    for fn, a, b, c in curves:
        pts = [(a + (b - a) * j / 80, fn(a + (b - a) * j / 80)) for j in range(81)]
        q.append('<path d="M%s" fill="none" stroke="%s" stroke-width="2.6"/>' % ('L'.join('%s %s' % (n2(X(x)), n2(Y(y))) for x, y in pts), c))
    for x in {p[0] for p in points} | set():
        if x: words.append(t(X(x), Y(0) + (18 if min(p[1] for p in points) >= 0 else -8), str(x).replace('-', '−')))
    for y in {p[1] for p in points}:
        if y: words.append(t(X(0) + (-14 if y1 > 1 else 16), Y(y) + 5, str(y).replace('-', '−')))
    for x, y in points:
        if x and y: q.append('<path d="M%s %sV%sH%s" fill="none" stroke="%s" stroke-width="1.1" stroke-dasharray="4 4"/>' % (n2(X(x)), n2(Y(0)), n2(Y(y)), n2(X(0)), GREY))
        q.append('<circle cx="%s" cy="%s" r="4" fill="%s"/>' % (n2(X(x)), n2(Y(y)), INK))
    return W, Hh, q, words, X, Y, t
def wrap(W, Hh, q, words):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %g %g" width="%g" height="%g"><defs><marker id="mt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="%s"/></marker></defs>'
            '<rect width="100%%" height="100%%" fill="#fff"/>%s<g font-family="\'Times New Roman\', \'Liberation Serif\', Georgia, serif" text-anchor="middle" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">%s</g></svg>' % (W, Hh, W, Hh, INK, ''.join(q), ''.join(words)))
raw = []
W, Hh, q, w, X, Y, t = grid(-5, 5, -1, 6, [(lambda x: x * x / 4, -4.8, 4.8, GREEN), (lambda x: x / 2 + 2, -5, 5, BLUE)], [(-4, 0), (0, 2), (-2, 1), (4, 4), (-4, 4), (2, 1), (0, 0)])
w += [t(X(-3.9), Y(5.2), '(P)', GREEN, 17, True), t(X(2.2), Y(3.65), '(d)', BLUE, 17, True)]
raw.append(('v10-03-ham-so-parabol-bo-sung', '*Hình:* parabol $(P)$', wrap(W, Hh, q, w)))
W, Hh, q, w, X, Y, t = grid(-5, 5, -9, 1, [(lambda x: -x * x / 2, -4.2, 4.2, GREEN)], [(-4, -8), (-2, -2), (0, 0), (2, -2), (4, -8)], u=30)
raw.append(('v10-de-dang-ba-phan', '*Hình:* đồ thị hàm số', wrap(W, Hh, q, w)))
q, w, base, k = [], [], 270, 10.5; names, vals = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4'], [12, 20, 16, 12]
t = lambda x, y, s, c=INK, size=16, b='': '<text x="%g" y="%g" fill="%s" font-size="%d"%s>%s</text>' % (x, y, c, size, b, s)
for v in range(0, 21, 4): q.append('<path d="M58 %gH430" stroke="%s"/>' % (base - k * v, '#dfe6ea' if v else INK)); w.append(t(42, base - k * v + 5, str(v)))
for j, (n, v) in enumerate(zip(names, vals)): x = 80 + 90 * j; q.append('<rect x="%d" y="%g" width="52" height="%g" fill="%s"/>' % (x, base - k * v, k * v, '#2a8f86')); w += [t(x + 26, base - k * v - 8, str(v), INK, 17, ' font-weight="700"'), t(x + 26, base + 24, n)]
w.append(t(122, 24, 'Số lượt khách (nghìn lượt)'))
raw.append(('v10-de-dang-ba-phan', '*Biểu đồ:* số lượt', wrap(446, 306, q, w)))

STYLE = '<svg style="display:block;max-width:100%;height:auto;margin:1em auto;border-radius:10px" '
src, dst = sys.argv[1:3]
for key, anchor, svg in [(k, a, f.svg()) for k, a, f in rows] + raw:
    s = open(os.path.join(src, key + '.md'), encoding='utf-8').read()
    line = [l for l in s.split('\n') if anchor in l]
    if len(line) != 1: raise SystemExit('%s: neo %r có %d dòng' % (key, anchor, len(line)))
    text = line[0][line[0].index(anchor):].rstrip()
    out.setdefault(key, []).append([text, svg.strip().replace('<svg ', STYLE, 1)])
json.dump(out, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(sum(map(len, out.values())), 'hình,', len(out), 'trang')
