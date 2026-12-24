"""29 hình của chuyên đề Hình học (hoc-sinh-gioi-thcs/hsg-geometry), dùng chung cho bản Việt và bản Anh.
Mọi điểm tính bằng toạ độ từ giả thiết, các quan hệ trong đề được thử lại bằng số (hàm ok) trước khi ghi hình.
Hình ở đề chỉ có dữ kiện của đề; điểm phụ của lời giải nằm ở hình thứ hai (tên có -giai).
python3 tools/goi-luyen/hinh_hoc.py   -> vẽ lại assets/img/hinh-hoc-hsg/*.svg và chèn vào hai bản (chạy lại không chèn trùng)"""
import math, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
OUT = os.path.join(ROOT, 'assets', 'img', 'hinh-hoc-hsg')
PAGE = os.path.join(ROOT, 'content', '%s', 'exams', 'hoc-sinh-gioi-thcs', 'hsg-geometry.md')
INK, GREY, GREEN, RED, BLUE, FILL = '#22313a', '#7b8790', '#23804f', '#c2410c', '#1d5fa8', '#fff4d6'

# ---------------------------------------------------------------- hình học phẳng
add = lambda p, q: (p[0] + q[0], p[1] + q[1])
sub = lambda p, q: (p[0] - q[0], p[1] - q[1])
mul = lambda k, p: (k * p[0], k * p[1])
dot = lambda p, q: p[0] * q[0] + p[1] * q[1]
at = lambda p, q, t: add(p, mul(t, sub(q, p)))
mid = lambda p, q: at(p, q, .5)
dist = math.dist
pol = lambda c, r, deg: (c[0] + r * math.cos(math.radians(deg)), c[1] + r * math.sin(math.radians(deg)))
foot = lambda p, a, b: at(a, b, dot(sub(p, a), sub(b, a)) / dot(sub(b, a), sub(b, a)))
def meet(a, b, c, d):
    u, v, w = sub(b, a), sub(d, c), sub(c, a)
    return at(a, b, (w[0] * v[1] - w[1] * v[0]) / (u[0] * v[1] - u[1] * v[0]))
def angle(a, v, b):
    return math.degrees(math.acos(max(-1, min(1, dot(sub(a, v), sub(b, v)) / dist(a, v) / dist(b, v)))))
def tangents(p, c, r):
    """hai tiếp điểm của hai tiếp tuyến kẻ từ p"""
    base, half = math.degrees(math.atan2(p[1] - c[1], p[0] - c[0])), math.degrees(math.acos(r / dist(p, c)))
    return pol(c, r, base + half), pol(c, r, base - half)
def cut(p, q, c, r):
    """giao của đường thẳng pq với đường tròn, theo thứ tự từ p tới q"""
    h, u = foot(c, p, q), sub(q, p)
    k = math.sqrt(r * r - dist(c, h) ** 2) / math.hypot(*u)
    return add(h, mul(-k, u)), add(h, mul(k, u))
def tri(c, b, a):
    """tam giác có AB = c, AC = b, BC = a: B ở gốc, C bên phải, A phía trên"""
    x = (c * c + a * a - b * b) / (2 * a)
    return (x, math.sqrt(c * c - x * x)), (0, 0), (a, 0)
def ok(what, *pairs):
    for x, y in pairs:
        if abs(x - y) > 1e-7: raise SystemExit('Hình sai: %s (%s khác %s)' % (what, x, y))

# ---------------------------------------------------------------- bút vẽ
class Fig:
    def __init__(s, name, alt_vi, alt_en, w=400, h=350, pad=34):
        s.name, s.alt, s.w, s.h, s.pad = name, {'vi': alt_vi, 'en': alt_en}, w, h, pad
        s.P, s.items, s.fix, s.ext = {}, [], {}, []
        ALL.append(s)
    def pts(s, **k): s.P.update({n.replace('_', "'"): v for n, v in k.items()}); return s
    def p(s, q): return s.P[q] if isinstance(q, str) else q
    def poly(s, names, fill=FILL): s.items.append(('poly', [s.p(n) for n in names.split()], fill)); return s
    def seg(s, pairs, color=INK, w=2.2, dash=False):
        for ab in pairs.split():
            a, b = ab.split('-'); s.items.append(('seg', s.p(a), s.p(b), color, w, dash))
        return s
    def aux(s, pairs, color=GREY): return s.seg(pairs, color, 1.6, True)
    def hi(s, pairs, color=GREEN): return s.seg(pairs, color, 3)
    def line(s, a, b, e1=.15, e2=.15, color=INK, w=2.2, dash=False):
        """đường thẳng ab, kéo dài thêm e1, e2 (đơn vị của hình) ở hai đầu"""
        a, b = s.p(a), s.p(b); u = mul(1 / dist(a, b), sub(b, a))
        a, b = sub(a, mul(e1, u)), add(b, mul(e2, u)); s.ext += [a, b]
        s.items.append(('seg', a, b, color, w, dash)); return a, b
    def circ(s, c, r, color=INK, w=2, dash=False):
        c = s.p(c); s.ext += [(c[0] - r, c[1] - r), (c[0] + r, c[1] + r)]
        s.items.append(('circ', c, r, color, w, dash)); return s
    def right(s, *triples):
        for t in triples: s.items.append(('right', *[s.p(n) for n in t.split()]))
        return s
    def ang(s, t, n=1, text='', color=RED, r=24): s.items.append(('ang', *[s.p(q) for q in t.split()], n, text, color, r)); return s
    def tick(s, pairs, n=1):
        for ab in pairs.split(): a, b = ab.split('-'); s.items.append(('tick', s.p(a), s.p(b), n))
        return s
    def num(s, ab, text, side=1, t=.5): a, b = ab.split('-'); s.items.append(('num', s.p(a), s.p(b), text, side, t)); return s
    def dim(s, ab, text, off=24): a, b = ab.split('-'); s.items.append(('dim', s.p(a), s.p(b), text, off)); return s
    def text(s, q, t, dx=0, dy=0): s.items.append(('text', s.p(q), t, dx, dy)); s.ext.append(s.p(q)); return s
    def note(s, q, t, dx, dy): s.items.append(('note', s.p(q), t, dx, dy)); return s
    def at(s, **k): s.fix.update({n.replace('_', "'"): v for n, v in k.items()}); return s

    def svg(s):
        q = list(s.P.values()) + s.ext
        x0, x1, y0, y1 = min(p[0] for p in q), max(p[0] for p in q), min(p[1] for p in q), max(p[1] for p in q)
        k = min((s.w - 2 * s.pad) / (x1 - x0), (s.h - 2 * s.pad) / (y1 - y0))
        X = lambda p: (s.pad + (p[0] - x0) * k, s.pad + (y1 - p[1]) * k)
        fills, lines, marks, words, box, solid, discs = [], [], [], [], [], [], []
        n2 = lambda v: ('%.2f' % v).rstrip('0').rstrip('.')
        def ln(a, b, c, w, d, to):
            to.append('<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>' % (n2(a[0]), n2(a[1]), n2(b[0]), n2(b[1]), c, w, ' stroke-dasharray="6 5"' if d else ''))
        def word(x, y, t, size=20, color=INK, italic=True):
            w = sum(.33 if ch in "', .°" else .58 for ch in t) * size
            box.append((x - w / 2, y - size * .42, x + w / 2, y + size * .42))
            words.append('<text x="%s" y="%s" font-size="%d" fill="%s"%s>%s</text>' % (n2(x), n2(y + size * .33), size, color, ' font-style="italic"' if italic else '', t.replace("'", '′')))
        for it in s.items:
            if it[0] == 'poly': fills.append('<polygon points="%s" fill="%s"/>' % (' '.join('%s,%s' % tuple(map(n2, X(p))) for p in it[1]), it[2]))
            elif it[0] == 'seg': a, b = X(it[1]), X(it[2]); ln(a, b, *it[3:], lines); solid.append((a, b))
            elif it[0] == 'circ':
                c = X(it[1]); discs.append((c, it[2] * k))
                lines.append('<circle cx="%s" cy="%s" r="%s" fill="none" stroke="%s" stroke-width="%s"%s/>' % (n2(c[0]), n2(c[1]), n2(it[2] * k), it[3], it[4], ' stroke-dasharray="6 5"' if it[5] else ''))
            elif it[0] == 'right':
                a, v, b = map(X, it[1:4]); u, w = [mul(11 / dist(z, v), sub(z, v)) for z in (a, b)]
                ok('góc vuông trong hình ' + s.name, (angle(*it[1:4]), 90))
                marks.append('<polyline points="%s" fill="none" stroke="%s" stroke-width="1.7"/>' % (' '.join('%s,%s' % tuple(map(n2, p)) for p in (add(v, u), add(v, add(u, w)), add(v, w))), RED))
                box.append((v[0] + min(0, u[0] + w[0]), v[1] + min(0, u[1] + w[1]), v[0] + max(0, u[0] + w[0]), v[1] + max(0, u[1] + w[1])))
            elif it[0] == 'ang':
                a, v, b = map(X, it[1:4]); n, t, col, r = it[4:]
                t1, t2 = [math.atan2(z[1] - v[1], z[0] - v[0]) for z in (a, b)]; d = (t2 - t1 + math.pi) % (2 * math.pi) - math.pi
                for j in range(n):
                    R = r + 4.5 * j; p, e = [add(v, (R * math.cos(z), R * math.sin(z))) for z in (t1, t1 + d)]
                    marks.append('<path d="M%s %s A%s %s 0 0 %d %s %s" fill="none" stroke="%s" stroke-width="1.8"/>' % (n2(p[0]), n2(p[1]), n2(R), n2(R), d > 0, n2(e[0]), n2(e[1]), col))
                m = t1 + d / 2; c = add(v, (r * .75 * math.cos(m), r * .75 * math.sin(m))); box.append((c[0] - 9, c[1] - 9, c[0] + 9, c[1] + 9))
                if t: word(v[0] + (r + 18) * math.cos(m), v[1] + (r + 15) * math.sin(m), t, 17, col, False)
            elif it[0] == 'tick':
                a, b = X(it[1]), X(it[2]); m, u = mid(a, b), mul(1 / dist(a, b), sub(b, a))
                for j in range(it[3]):
                    c = add(m, mul(5 * (j - (it[3] - 1) / 2), u)); ln(add(c, (-6 * u[1], 6 * u[0])), sub(c, (-6 * u[1], 6 * u[0])), RED, 1.8, False, marks)
            elif it[0] == 'num':
                a, b = X(it[1]), X(it[2]); u = mul(1 / dist(a, b), sub(b, a)); m = at(a, b, it[5])
                word(m[0] - 14 * it[4] * u[1], m[1] + 14 * it[4] * u[0], it[3], 18, BLUE, '√' in it[3] or it[3].isalpha())
            elif it[0] == 'dim':
                a, b = X(it[1]), X(it[2]); u = mul(1 / dist(a, b), sub(b, a)); nrm = (-u[1], u[0]); o = it[4]
                for z in (a, b): ln(add(z, mul(6 if o > 0 else -6, nrm)), add(z, mul(o + (4 if o > 0 else -4), nrm)), BLUE, 1, False, marks)
                a, b = add(a, mul(o, nrm)), add(b, mul(o, nrm)); solid.append((a, b))
                marks.append('<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="1.3" marker-start="url(#m)" marker-end="url(#m)"/>' % (*map(n2, a), *map(n2, b), BLUE))
                m = mid(a, b); marks.append('<circle cx="%s" cy="%s" r="11" fill="#fff"/>' % tuple(map(n2, m))); word(m[0], m[1], it[3], 18, BLUE, '√' in it[3])
            elif it[0] == 'note': c = X(it[1]); word(c[0] + it[3], c[1] + it[4], it[2], 18, BLUE, False)
            elif it[0] == 'text': c = X(it[1]); word(c[0] + it[3], c[1] + it[4], it[2])
        # nhãn điểm: chọn hướng ít đè lên nét vẽ nhất
        allp = {n: X(p) for n, p in s.P.items()}; cen = (sum(p[0] for p in allp.values()) / len(allp), sum(p[1] for p in allp.values()) / len(allp))
        def near(p, a, b): u = sub(b, a); t = max(0, min(1, dot(sub(p, a), u) / (dot(u, u) or 1))); return dist(p, at(a, b, t))
        def cost(n, c, R, deg):
            v = 0
            for a, b in solid: v += max(0, 12.5 - near(c, a, b)) ** 2
            for o, r in discs: v += max(0, 12.5 - abs(dist(c, o) - r)) ** 2
            for m, p in allp.items(): v += (max(0, 14 - dist(c, p)) ** 2) * 2 if m != n else 0
            for b in box:
                dx, dy = max(b[0] - c[0], 0, c[0] - b[2]) , max(b[1] - c[1], 0, c[1] - b[3]); v += max(0, 11 - math.hypot(dx, dy)) ** 2 * 4
            if not (10 < c[0] < W - 10 and 11 < c[1] < H - 11): v += 900
            out = sub(allp[n], cen); L = math.hypot(*out) or 1
            return v + (R - 15) * 2.5 - 6 * dot(out, (math.cos(deg), math.sin(deg))) / L
        W, H = (x1 - x0) * k + 2 * s.pad, (y1 - y0) * k + 2 * s.pad
        for n, p in allp.items():
            if n in s.fix: a, R = s.fix[n]; a = -math.radians(a); c = add(p, (R * math.cos(a), R * math.sin(a)))
            else: c = min((cost(n, c, R, a), c) for R in (15, 18, 21) for a in [math.radians(15 * j) for j in range(24)] for c in [add(p, (R * math.cos(a), R * math.sin(a)))])[1]
            word(c[0], c[1], n)
        dots = ['<circle cx="%s" cy="%s" r="3.4"/>' % tuple(map(n2, p)) for p in allp.values()]
        return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %s %s" width="%s" height="%s"><defs><marker id="m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M1 1.5L9 5L1 8.5" fill="none" stroke="%s" stroke-width="1.5"/></marker></defs>'
                '<rect width="100%%" height="100%%" fill="#fff"/>%s<g stroke-linecap="round" stroke-linejoin="round">%s%s</g><g fill="%s" stroke="#fff">%s</g>'
                '<g font-family="\'Times New Roman\', \'Liberation Serif\', Georgia, serif" text-anchor="middle" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">%s</g></svg>\n'
                % (n2(W), n2(H), n2(W), n2(H), BLUE, ''.join(fills), ''.join(lines), ''.join(marks), INK, ''.join(dots), ''.join(words)))
ALL = []
O = (0, 0)

# ---------------------------------------------------------------- ví dụ
A, B, C = tri(6, 9, 10); D = at(A, C, 4 / 9)
ok('VD1', (angle(A, B, D), angle(A, C, B)), (dist(B, D), 20 / 3))
Fig('vd-1', 'Tam giác ABC có AB bằng 6, AC bằng 9, BC bằng 10. Điểm D trên cạnh AC sao cho góc ABD bằng góc ACB.', 'Triangle ABC with AB equal to 6, AC equal to 9 and BC equal to 10. D is on the side AC, and angle ABD equals angle ACB.').pts(A=A, B=B, C=C, D=D)\
    .poly('A B C').seg('A-B B-C C-A').hi('B-D').ang('A B D', r=34).ang('A C B', r=34).num('A-B', '6', 1).num('B-C', '10', 1).dim('A-C', '9', -30)

def acute(c=7, b=8, a=8.6):
    A, B, C = tri(c, b, a); D, E, F = foot(A, B, C), foot(B, C, A), foot(C, A, B); return A, B, C, D, E, F, meet(A, D, B, E)
A, B, C, D, E, F, H = acute(7.4, 8.2, 9)
ok('VD2', (dist(B, H) * dist(B, E) + dist(C, H) * dist(C, F), dist(B, C) ** 2), (2 * (dist(A, H) * dist(A, D) + dist(B, H) * dist(B, E) + dist(C, H) * dist(C, F)), dist(A, B) ** 2 + dist(B, C) ** 2 + dist(C, A) ** 2))
Fig('vd-2', 'Tam giác nhọn ABC với ba đường cao AD, BE, CF cắt nhau tại H.', 'Acute triangle ABC with altitudes AD, BE and CF meeting at H.').pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H)\
    .poly('A B C').seg('A-B B-C C-A').seg('A-D B-E C-F', GREEN, 2).right('A D C', 'B E A', 'C F B')

A, B, C = pol(O, 5, 112), pol(O, 5, 206), pol(O, 5, 334); E, F = foot(B, C, A), foot(C, A, B); H = meet(B, E, C, F); u = (-A[1] / 5, A[0] / 5); x, y = add(A, mul(4.2, u)), add(A, mul(-4.6, u))
ok('VD3', (dot(sub(A, O), sub(E, F)), 0), (angle(x, A, B), angle(A, C, B)), (angle(A, F, E), angle(A, C, B))); assert dist(A, B) < dist(A, C)
for g in (0, 1):
    f = Fig('vd-3' + ('-giai' if g else ''), *(('Tiếp tuyến xy của đường tròn (O) tại A. Góc xAB, góc ACB và góc AFE được đánh dấu bằng nhau, nên xy song song với EF.', 'The tangent xy to the circle (O) at A. Angles xAB, ACB and AFE are marked equal, so xy is parallel to EF.') if g else
        ('Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE và CF cắt nhau tại H, đoạn EF và bán kính OA.', 'Acute triangle ABC inscribed in the circle (O), with altitudes BE and CF meeting at H, the segment EF and the radius OA.')), h=370)
    f.pts(A=A, B=B, C=C, O=O, E=E, F=F, H=H).poly('A B C').circ('O', 5).seg('A-B B-C C-A').seg('B-E C-F', GREY, 1.7).hi('E-F').seg('O-A', BLUE, 2.4).right('B E A', 'C F B')
    if g: f.ext += [x, y]; f.items.append(('seg', x, y, GREEN, 2.4, False)); f.items += [('ang', x, A, B, 1, '', RED, 26), ('ang', A, C, B, 1, '', RED, 30), ('ang', A, F, E, 1, '', RED, 22)]; f.text(x, 'x', -2, -14).text(y, 'y', 4, -13)

A, B, H, M = (-5, 0), (5, 0), (2, 0), pol(O, 5, 33); C, D = (2, math.sqrt(21)), (2, -math.sqrt(21)); E = meet(A, M, C, D)
ok('VD4', (dist(A, E) * dist(A, M), dist(A, H) * dist(A, B)), (dist(A, E) * dist(A, M), dist(A, C) ** 2), (angle(A, M, B), 90))
Fig('vd-4', 'Đường tròn (O) đường kính AB, dây CD vuông góc với AB tại H nằm giữa O và B. Điểm M trên cung nhỏ BC, đoạn AM cắt CD tại E.', 'Circle (O) with diameter AB and chord CD perpendicular to AB at H, between O and B. M is on the minor arc BC, and AM meets CD at E.').pts(A=A, B=B, O=O, H=H, C=C, D=D, M=M, E=E)\
    .circ('O', 5).poly('M E H B').seg('A-B C-D A-M M-B').seg('A-C', GREEN).right('C H B')

A, R = (-7, 0), 3; C, B = tangents(A, O, R); H = foot(B, A, O); D, E = cut(A, pol(A, 1, 14), O, R)
ok('VD5', (dist(A, D) * dist(A, E), dist(A, H) * dist(A, O)), (angle(D, H, O) + angle(D, E, O), 180), (angle(D, H, B), angle(B, H, E))); assert B[1] > 0 and D[1] > 0
Fig('vd-5', 'Từ A kẻ hai tiếp tuyến AB, AC và cát tuyến ADE tới đường tròn (O). AO cắt BC tại H. Tứ giác DHOE được tô màu.', 'Tangents AB and AC and the secant ADE drawn from A to the circle (O). AO meets BC at H. The quadrilateral DHOE is shaded.').pts(A=A, B=B, C=C, O=O, H=H, D=D, E=E)\
    .poly('D H O E').circ('O', R).seg('A-B A-C A-E B-C A-O').seg('O-B O-C', GREY, 1.7).seg('H-D H-E O-E', GREEN).right('O B A', 'A C O', 'B H A')

A, B, C = pol(O, 5, 108), pol(O, 5, 208), pol(O, 5, 332); A2 = mul(-1, A); E, F = foot(B, C, A), foot(C, A, B); H, M = meet(B, E, C, F), mid(B, C)
ok('VD6', (dist(H, M) + dist(M, A2), dist(H, A2)), (dist(A, H), 2 * dist(O, M)))
Fig('vd-6', "Tam giác nhọn ABC nội tiếp đường tròn (O), trực tâm H, đường kính AA'. M là trung điểm của BC.", "Acute triangle ABC inscribed in the circle (O), with orthocentre H and diameter AA'. M is the midpoint of BC.", h=380).pts(A=A, B=B, C=C, O=O, A_=A2, H=H, M=M)\
    .poly("B H C A'").circ('O', 5).seg('A-B B-C C-A').seg("A-A' B-A' C-A'", GREY, 1.8).line('B', E, 0, 0, GREY, 1.8); f = ALL[-1]
f.line('C', F, 0, 0, GREY, 1.8); f.hi("A-H O-M").seg("H-A'", GREEN, 2, True).tick('B-M M-C', 1); f.items += [('right', B, E, A), ('right', C, F, A)]

H, M, K = (0, -5), (3.9, -5), (0, -1.8); T1, T2 = tangents(M, O, 3); A, B = (T1, T2) if T1[0] > T2[0] else (T2, T1); I = foot(O, A, B)
ok('VD7', (dist(O, I) * dist(O, M), 9), (dist(O, K) * dist(O, H), 9), (dist(A, K) + dist(K, B), dist(A, B)), (angle(O, I, K), 90))
for g in (0, 1):
    f = Fig('vd-7' + ('-giai' if g else ''), *(('Điểm K trên đoạn OH và điểm I là giao điểm của OM với AB. Hai tam giác OKI và OMH có chung góc O, góc I và góc H vuông.', 'K is on the segment OH, and I is the intersection of OM and AB. Triangles OKI and OMH share the angle O and have right angles at I and H.') if g else
        ('Đường tròn (O) bán kính 3 cm, đường thẳng d cách O 5 cm, H là chân đường vuông góc từ O. Từ điểm M trên d kẻ hai tiếp tuyến MA, MB và nối AB.', 'Circle (O) with radius 3 cm and a line d at a distance of 5 cm from O, with H the foot of the perpendicular. Tangents MA and MB are drawn from M on d, and A and B are joined.')), h=380)
    f.pts(O=O, H=H, M=M, A=A, B=B)
    if g: f.pts(K=K, I=I).poly('O K I').line('O', 'M', 0, 0, GREY, 1.8)
    f.circ('O', 3).line('H', 'M', 3.6, 1.2); f.seg('M-A M-B').seg('O-H', GREY if not g else INK, 1.8).hi('A-B').right('O H M'); f.text((-3.1, -5), 'd', 0, -14)
    if g: f.right('O I A', 'O A M').seg('O-A', GREY, 1.6)
    else: f.num('O-H', '5', 1, .84).seg('O-A O-B', GREY, 1.6).num('O-B', '3', 1).right('O A M', 'M B O')

A, B, C = (0, 0), (0, 6), (8, 0); M = at(B, C, .62); P, Q = (0, M[1]), (M[0], 0)
ok('VD8', (dist(P, Q), dist(A, M)), (dist(P, M) / 8 + dist(Q, M) / 6, 1))
Fig('vd-8', 'Tam giác ABC vuông tại A, AB bằng 6, AC bằng 8. Từ điểm M trên BC kẻ MP vuông góc với AB và MQ vuông góc với AC. Tứ giác APMQ được tô màu.', 'Triangle ABC with a right angle at A, AB equal to 6 and AC equal to 8. MP is perpendicular to AB and MQ is perpendicular to AC. APMQ is shaded.', pad=46).pts(A=A, B=B, C=C, M=M, P=P, Q=Q)\
    .poly('A P M Q').seg('A-B B-C C-A M-P M-Q').hi('P-Q').aux('A-M').right('B A C', 'M P B', 'M Q C').dim('A-B', '6', -30).dim('A-C', '8', 30)

# ---------------------------------------------------------------- bài tập
A, B, C = tri(4, 6, 8); D, E = at(A, B, 3 / 4), at(A, C, 1 / 3)
ok('B1', (dist(D, E), 4), (angle(A, D, E), angle(A, C, B)))
Fig('bai-1', 'Tam giác ABC có AB bằng 4, AC bằng 6, BC bằng 8. D trên AB với AD bằng 3, E trên AC với AE bằng 2.', 'Triangle ABC with AB equal to 4, AC equal to 6 and BC equal to 8. D is on AB with AD equal to 3, and E is on AC with AE equal to 2.', pad=48).pts(A=A, B=B, C=C, D=D, E=E)\
    .poly('B D E C').seg('A-B B-C C-A').hi('D-E').num('A-D', '3', 1, .5).num('A-E', '2', -1, .55).dim('A-B', '4', 44).dim('A-C', '6', -44).num('B-C', '8', 1)

B, C, H, A = (0, 0), (13, 0), (4, 0), (4, 6); D, E = foot(H, A, B), foot(H, A, C)
ok('B2', (dist(D, E), 6), (dist(A, D) * dist(A, B), dist(A, E) * dist(A, C)), (angle(B, A, C), 90))
Fig('bai-2', 'Tam giác ABC vuông tại A, đường cao AH, BH bằng 4, CH bằng 9. D và E là hình chiếu của H trên AB và AC.', 'Triangle ABC with a right angle at A and height AH, BH equal to 4 and CH equal to 9. D and E are the feet of the perpendiculars from H to AB and AC.').pts(A=A, B=B, C=C, H=H, D=D, E=E)\
    .poly('A D H E').seg('A-B B-C C-A A-H H-D H-E').hi('D-E').right('B A C', 'A H C', 'H D B', 'H E C').num('B-H', '4', 1).num('H-C', '9', 1)

A, B, C, D, E, F, H = acute(7.6, 7.8, 8.6)
ok('B3', (angle(C, D, E), angle(C, A, B)), (dist(C, E) * dist(C, A), dist(C, D) * dist(C, B)))
Fig('bai-3', 'Tam giác nhọn ABC với hai đường cao AD, BE và đoạn DE. Tứ giác ABDE được tô màu.', 'Acute triangle ABC with altitudes AD and BE and the segment DE. The quadrilateral ABDE is shaded.').pts(A=A, B=B, C=C, D=D, E=E)\
    .poly('A B D E').seg('A-B B-C C-A').seg('A-D B-E', GREY, 1.8).hi('D-E').right('A D C', 'B E A')

A = (13, 0); B, C = tangents(A, O, 5); ok('B4', (dist(A, B), 12), (dist(B, C), 120 / 13))
Fig('bai-4', 'Đường tròn (O) bán kính 5, điểm A cách O một khoảng 13, hai tiếp tuyến AB, AC và dây BC.', 'Circle (O) with radius 5, a point A at a distance of 13 from O, the tangents AB and AC and the chord BC.', pad=30).pts(O=O, A=A, B=B, C=C)\
    .circ('O', 5).seg('A-B A-C O-A').hi('B-C').seg('O-B O-C', GREY, 1.8).num('O-B', '5', -1).num('O-A', '13', 1, .7).right('O B A', 'O C A')

A, B, D = (0, 10), (0, 0), (40 / 3, 0); Oc = (0, 5); C = foot(B, A, D)
ok('B5', (dist(A, C), 6), (dist(C, Oc), 5), (dist(A, D), 50 / 3))
Fig('bai-5', 'Đường tròn (O) đường kính AB bằng 10, điểm C trên đường tròn với AC bằng 6. Tiếp tuyến tại B cắt tia AC tại D.', 'Circle (O) with diameter AB equal to 10 and a point C on the circle with AC equal to 6. The tangent at B meets the ray AC at D.').pts(A=A, B=B, D=D, O=Oc, C=C)\
    .circ('O', 5).seg('A-B A-D').line('B', 'D', 5.2, .6, GREEN); ALL[-1].seg('B-C').num('A-C', '6', 1, .55).num('A-B', '10', 1, .3).right('A B D')

A, B, C = pol(O, 5, 105), pol(O, 5, 205), pol(O, 5, 335); D, E = foot(A, B, C), foot(B, C, A); H = meet(A, D, B, E); K = cut(A, D, O, 5)[1]
ok('B6', (dist(D, H), dist(D, K)), (angle(H, B, D), angle(K, B, D)))
Fig('bai-6', 'Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao AD, BE cắt nhau tại H. Tia AD cắt đường tròn tại K.', 'Acute triangle ABC inscribed in the circle (O), with altitudes AD and BE meeting at H. The ray AD meets the circle again at K.', h=370).pts(A=A, B=B, C=C, O=O, D=D, E=E, H=H, K=K)\
    .poly('B H K').circ('O', 5).seg('A-B B-C C-A').seg('A-K B-E', GREEN).seg('B-K', GREY, 1.8).right('A D C', 'B E A')

h = math.sqrt(16 - 6.25); O1, O2, r2 = (-2.5, 0), (2, 0), math.hypot(2, h); A, B = (0, h), (0, -h); v = (1, .1)
C = cut(sub(A, mul(9, v)), add(A, v), O1, 4)[0]; D = cut(sub(A, v), add(A, mul(9, v)), O2, r2)[1]
perp = lambda c, p: add(p, (-(p[1] - c[1]), p[0] - c[0])); M = meet(C, perp(O1, C), D, perp(O2, D))
ok('B7', (angle(C, M, D) + angle(C, B, D), 180), (angle(M, C, A), angle(C, B, A))); assert C[0] < 0 < D[0] and M[1] > A[1]
Fig('bai-7', "Hai đường tròn (O) và (O') cắt nhau tại A, B. Đường thẳng qua A cắt (O) tại C và (O') tại D. Hai tiếp tuyến tại C và D cắt nhau tại M.", "Circles (O) and (O') meet at A and B. A line through A meets (O) at C and (O') at D. The tangents at C and D meet at M.", h=390).pts(O=O1, O_=O2, A=A, B=B, C=C, D=D, M=M)\
    .poly('M C B D').circ('O', 4).circ("O'", r2).seg('C-D').seg('B-C B-D A-B', GREY, 1.8).line('M', 'C', 0, .9, GREEN); ALL[-1].line('M', 'D', 0, .9, GREEN)

c, b = 6, 8; A, B, C = tri(c, b, math.sqrt(c * c + b * b - c * b)); a = dist(B, C); D, E = at(A, C, c / (c + a)), at(A, B, b / (b + a)); I = meet(B, D, C, E)
ok('B8', (angle(B, A, C), 60), (dist(I, D), dist(I, E)), (angle(A, B, D), angle(D, B, C)), (angle(A, C, E), angle(E, C, B)))
Fig('bai-8', 'Tam giác ABC có góc A bằng 60 độ, hai tia phân giác BD và CE cắt nhau tại I.', 'Triangle ABC with angle A equal to 60 degrees. The angle bisectors BD and CE meet at I.').pts(A=A, B=B, C=C, D=D, E=E, I=I)\
    .poly('A E I D').seg('A-B B-C C-A').seg('B-D C-E', GREEN).ang('B A C', 1, '60°', BLUE, 22).ang('A B D', 1, r=30).ang('D B C', 1, r=26).ang('A C E', 2, r=30).ang('E C B', 2, r=36)

A, B = (5.7, 0), (0, 2.3); m = mid(A, B); K = (4, 4); ok('B9', (dist(K, A), dist(K, B)), (dot(sub(K, m), sub(A, B)), 0), (A[0] + B[1], 8))
for g in (0, 1):
    f = Fig('bai-9' + ('-giai' if g else ''), *(('Hình vuông OEKF cạnh 4 cm. Hai tam giác vuông KEA và KFB bằng nhau nên KA bằng KB.', 'The square OEKF with side 4 cm. The right triangles KEA and KFB are congruent, so KA equals KB.') if g else
        ('Góc vuông xOy, điểm A trên tia Ox, điểm B trên tia Oy và đường trung trực của đoạn AB.', 'Right angle xOy with A on the ray Ox, B on the ray Oy and the perpendicular bisector of AB.')), h=330)
    if g: f.pts(K=K, E=(4, 0), F=(0, 4))
    f.pts(O=O, A=A, B=B); u = mul(1 / dist(K, m), sub(K, m))
    if g: f.poly('O E K F').poly('K E A', '#dff1e6').poly('K F B', '#dff1e6').seg('E-K F-K', GREY, 1.8).seg('K-A K-B', GREEN).right('K E A', 'K F B').num('O-E', '4', 1).num('F-K', '4', -1)
    f.line('O', (7, 0), 0, 0); f.line('O', (0, 5.4), 0, 0); f.seg('A-B', INK, 2.6).tick('A-B', 1) if g else f.seg('A-B', INK, 2.6)
    e = add(m, mul(4.4, u)); f.line(m, e, 1.1, 0, RED, 2.2, True); f.right('E O F' if g else 'A O B'); f.items.append(('right', e, m, A))
    if not g: f.items += [('tick', A, m, 2), ('tick', m, B, 2)]
    else: f.items = [i for i in f.items if i[0] != 'tick']
    f.text((7, 0), 'x', 0, 16).text((0, 5.4), 'y', -14, 4)

A, B, M = pol(O, 4, 210), pol(O, 4, 330), pol(O, 4, 62); H, K = mid(A, B), foot(M, A, B)
ok('B10', (dist(A, B), 4 * math.sqrt(3)), (angle(A, M, B), 60), (dist(O, H), 2)); assert dist(M, K) < dist(M, H) < 6
for g in (0, 1):
    f = Fig('bai-10' + ('-giai' if g else ''), *(('H là trung điểm của AB, MK là đường cao của tam giác MAB. Đường gấp khúc MOH dài hơn MH, và MH dài hơn MK.', 'H is the midpoint of AB, and MK is the height of triangle MAB. The path M to O to H is longer than MH, and MH is longer than MK.') if g else
        ('Đường tròn (O) bán kính R, dây AB bằng R căn 3 và điểm M trên cung lớn AB.', 'Circle (O) with radius R, a chord AB equal to R times the square root of 3 and a point M on the major arc AB.')), h=370)
    f.pts(O=O, A=A, B=B, M=M).poly('M A B').circ('O', 4).seg('A-B M-A M-B')
    if g: f.pts(H=H, K=K).seg('M-O O-H', BLUE).seg('M-H', GREY, 1.8).hi('M-K').right('O H A', 'M K B').seg('O-A', GREY, 1.6)
    else: f.seg('O-A', GREY, 1.8).num('O-A', 'R', -1).num('A-B', 'R√3', 1)

A, B, C, D, E, F, H = acute(7.4, 8.2, 8.8); M, N = mid(B, C), mid(A, H)
ok('B11', (angle(N, E, M), 90), (angle(N, F, M), 90), (dist(N, E), dist(N, A)))
Fig('bai-11', 'Tam giác nhọn ABC với ba đường cao cắt nhau tại H, đường tròn đường kính AH có tâm N, M là trung điểm của BC và hai đoạn ME, MF.', 'Acute triangle ABC with altitudes meeting at H, the circle with diameter AH and centre N, the midpoint M of BC and the segments ME and MF.', h=380).pts(A=A, B=B, C=C, D=D, E=E, F=F, H=H, M=M, N=N)\
    .seg('A-B B-C C-A').circ('N', dist(N, A), BLUE).seg('A-D B-E C-F', GREY, 1.7).hi('M-E M-F').right('A D B', 'B E C', 'C F B').tick('B-M M-C', 1)

A = (8, 0); P = (2, 5.4); T = tangents(P, O, 4); N, M = sorted(T, key=lambda p: -dist(p, A)); I, K = meet(O, P, M, N), (2, 0)
ok('B12', (dist(A, M) + dist(M, N), dist(A, N)), (dist(O, I) * dist(O, P), 16), (angle(O, K, P), 90), (angle(O, I, A), 90))
for g in (0, 1):
    f = Fig('bai-12' + ('-giai' if g else ''), *(('Điểm I là giao điểm của OP và MN, điểm K trên đoạn OA với OK bằng 2. P nằm trên đường thẳng Δ vuông góc với OA tại K.', 'I is the intersection of OP and MN, and K is on the segment OA with OK equal to 2. P lies on the line Δ perpendicular to OA at K.') if g else
        ('Đường tròn (O) bán kính 4, điểm A với OA bằng 8. Đường thẳng qua A cắt đường tròn tại M, N. Hai tiếp tuyến tại M và N cắt nhau tại P.', 'Circle (O) with radius 4 and a point A with OA equal to 8. A line through A meets the circle at M and N. The tangents at M and N meet at P.')), h=340)
    f.pts(O=O, A=A, M=M, N=N, P=P)
    if g: f.pts(I=I, K=K).poly('O K P', '#dff1e6').poly('O I A').line((2, 5.4), (2, -4.2), .8, 0, RED, 2.2); f.text((2, -4.2), 'Δ', 13, 0)
    f.circ('O', 4).seg('A-N').seg('O-A').seg('P-M P-N', GREEN)
    if g: f.seg('O-P', BLUE).right('O I A', 'A K P').num('O-K', '2', 1)
    else: f.num('O-A', '8', 1, .74).seg('O-N', GREY, 1.7).num('O-N', '4', -1, .55).seg('O-M', GREY, 1.7).right('O M P', 'O N P')

x = 2.2; y = (36 - 6 * x) / (6 + x); A, B, C, D = (0, 6), (6, 6), (6, 0), O; M, N, N2 = (6, 6 - x), (y, 0), (6, 6 + y)
ok('B13', (angle(M, A, N), 45), (dist(M, N), x + y), (dist(M, N2), dist(M, N)), (dist(A, N2), dist(A, N)))
for g in (0, 1):
    f = Fig('bai-13' + ('-giai' if g else ''), *(("Điểm N' trên tia đối của tia BC với BN' bằng DN. Hai tam giác AMN và AMN' bằng nhau.", "N' is on the ray opposite to BC with BN' equal to DN. Triangles AMN and AMN' are congruent.") if g else
        ('Hình vuông ABCD cạnh 6, M trên BC, N trên CD và góc MAN bằng 45 độ.', 'Square ABCD with side 6, M on BC, N on CD and angle MAN equal to 45 degrees.')), h=400 if g else 340)
    f.pts(A=A, B=B, C=C, D=D, M=M, N=N)
    if g: f.pts(N_=N2).poly('A M N').poly("A M N'", '#dff1e6').seg("B-N' A-N'", GREEN).tick("D-N B-N'", 2).right("A B N'")
    else: f.poly('A M N').num('A-D', '6', 1)
    f.seg('A-B B-C C-D D-A A-M A-N').hi('M-N', RED if not g else INK).ang('N A M', 1, '45°', BLUE, 30).right('A D N')

h = 4.6; D, C, A, B = O, (10, 0), (2.6, h), (6.6, h); K, Ox, M, N = meet(D, A, C, B), meet(A, C, B, D), mid(A, B), mid(C, D)
ok('B14', (dist(Ox, M) / dist(Ox, N), .4), (dist(K, M) / dist(K, N), .4), (dist(M, Ox) + dist(Ox, N), dist(M, N)))
Fig('bai-14', 'Hình thang ABCD có đáy AB bằng 4 và CD bằng 10. Hai đường chéo cắt nhau tại O, hai cạnh bên kéo dài cắt nhau tại K. M, N là trung điểm của AB, CD.', 'Trapezium ABCD with bases AB equal to 4 and CD equal to 10. The diagonals meet at O, and the sides AD and BC extended meet at K. M and N are the midpoints of AB and CD.', h=370, pad=40).pts(A=A, B=B, C=C, D=D, K=K, O=Ox, M=M, N=N)\
    .poly('A B C D').seg('A-B B-C C-D D-A').seg('K-A K-B', GREY, 1.8).seg('A-C B-D', BLUE, 2).seg('K-N', GREEN, 2.4, True).tick('A-M M-B', 1).tick('D-N N-C', 2).dim('D-C', '10', 26).note('B', 'AB = 4', 52, 6)

A = (2, 0); C, B = tangents(A, O, 1); B, C = (B, C) if B[1] > 0 else (C, B); D, M = (1, 0), pol(O, 1, 21); t = perp(O, M); P, Q = meet(M, t, A, B), meet(M, t, A, C)
ok('B15', (dist(B, C), dist(A, B)), (dist(A, P) + dist(P, Q) + dist(Q, A), 2 * math.sqrt(3)), (angle(P, O, Q), 60)); assert 0 < P[1] < B[1] and C[1] < Q[1] < 0
Fig('bai-15', 'Đường tròn (O) bán kính R, điểm A với OA bằng 2R, hai tiếp tuyến AB, AC. OA cắt đường tròn tại D. Tiếp tuyến tại M trên cung nhỏ BC cắt AB tại P và AC tại Q.', 'Circle (O) with radius R, a point A with OA equal to 2R and the tangents AB and AC. OA meets the circle at D. The tangent at M on the minor arc BC meets AB at P and AC at Q.', h=350, pad=26).pts(O=O, A=A, B=B, C=C, D=D, M=M, P=P, Q=Q)\
    .poly('A P Q').circ('O', 1).seg('A-B A-C B-C O-A').seg('O-B O-C', GREY, 1.7).seg('O-P O-Q', BLUE, 1.9).hi('P-Q').num('O-B', 'R', -1).right('O B A', 'O C A')

# ---------------------------------------------------------------- chèn vào bài
SOL = {'vd-3': ('Kẻ tiếp tuyến', 'Draw the tangent'), 'vd-7': ('Gọi $K$ là điểm', 'Let $K$ be the point')}
def insert(text, lang):
    """text: cả trang hoặc phần thân; mỗi hình là một dòng ảnh riêng, đặt cuối đề (hoặc đầu chỗ dựng thêm điểm trong lời giải)"""
    img = {f.name: '![%s](/assets/img/hinh-hoc-hsg/%s.svg)' % (f.alt[lang], f.name) for f in ALL}
    text = re.sub(r'^!\[[^\n]*\]\(/assets/img/hinh-hoc-hsg/[^)]*\)\n\n?', '', text, flags=re.M)
    used, n = set(), {'example': 0, 'exercise': 0}
    def box(m):
        kind = m.group(1); n[kind] += 1; name = ('vd-%d' if kind == 'example' else 'bai-%d') % n[kind]; b = m.group(0)
        stop = re.search(r'^\*\*(?:Lời giải|Solution)\.', b, re.M).start() if kind == 'example' else b.index('::solution')
        head, sol = b[:stop].rstrip('\n'), b[stop:]; used.add(name)
        if name + '-giai' in img:
            pic = img[name + '-giai']; used.add(name + '-giai')
            if kind == 'exercise': sol = sol.replace('::solution\n', '::solution\n' + pic + '\n\n', 1)
            else:
                key = SOL[name][lang == 'en']; j = re.search(r'^' + re.escape(key), sol, re.M)
                if not j: raise SystemExit('%s/%s: không thấy chỗ đặt hình "%s"' % (lang, name, key))
                sol = sol[:j.start()] + pic + '\n\n' + sol[j.start():]
        return head + '\n\n' + img[name] + '\n\n' + sol
    text = re.sub(r'^:::(example|exercise)\n.*?^:::$', box, text, flags=re.S | re.M)
    if used != set(img): raise SystemExit('Hình chưa dùng: %s' % (set(img) - used))
    return text

def draw():
    os.makedirs(OUT, exist_ok=True)
    for f in ALL: open(os.path.join(OUT, f.name + '.svg'), 'w', encoding='utf-8', newline='\n').write(f.svg())

if __name__ == '__main__':
    draw()
    for lang in ('vi', 'en'):
        p = PAGE % lang; s = open(p, encoding='utf-8').read()
        open(p, 'w', encoding='utf-8', newline='\n').write(insert(s, lang))
    print('Đã vẽ %d hình.' % len(ALL))
