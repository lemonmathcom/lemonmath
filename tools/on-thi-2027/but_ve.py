"""Bút vẽ chung cho hình của các đề luyện 34 Sở (đề 04–06): hình phẳng lấy từ tools/goi-luyen/hinh_hoc.py, thêm cung tròn;
lớp R vẽ khối tròn xoay, biểu đồ, hình chữ nhật có ghi kích thước."""
import json, math, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, '..', 'goi-luyen', 'hinh_hoc.py'), encoding='utf-8').read().split('# ---------------------------------------------------------------- ví dụ')[0])
WATER, WATER2, SAND, WOOD, TEAL, ORANGE = '#cfe8f7', '#a9d5ee', '#f6e3b4', '#e9c98f', '#2a8f86', '#f0a23a'
n2 = lambda v: ('%.2f' % v).rstrip('0').rstrip('.')

class G(Fig):
    """Fig có thêm cung tròn (nửa đường tròn, hình quạt)"""
    def arc(s, c, r, a0, a1, color=INK, w=2.2, dash=False):
        c = s.p(c); s.arcs = getattr(s, 'arcs', []) + [(c, r, a0, a1, color, w, dash)]
        s.ext += [pol(c, r, a0 + (a1 - a0) * j / 36) for j in range(37)]
        s.items.append(('circ', c, r, 'none', 0, False)); return s
    def area(s, pts, fill=FILL): s.items.insert(0, ('poly', pts, fill)); s.ext += pts; return s
    def fill(s, pts, fill='#fff'): s.items.append(('poly', pts, fill)); return s
    def st(s, a, b, color=INK, w=2.2, dash=False): s.items.append(('seg', s.p(a), s.p(b), color, w, dash)); return s
    def num(s, ab, text, side=1, t=.5):
        """số đo cạnh ab, đặt hẳn ra ngoài nét vẽ: càng dốc càng xa; ab là 'A-B' hoặc cặp điểm"""
        a, b = [s.p(q) for q in (ab.split('-') if isinstance(ab, str) else ab)]; L = dist(a, b); ux, uy = (b[0] - a[0]) / L, -(b[1] - a[1]) / L
        d = 4 + 9 * abs(ux) + 4.6 * len(text) * abs(uy); s.items.append(('note', at(a, b, t), text, -d * side * uy, d * side * ux)); return s
    def ray(s, a, b, over, name):
        """tia ab kéo quá b một đoạn over, ghi chữ name ở ngọn"""
        a, b = s.p(a), s.p(b); u = mul(1 / dist(a, b), sub(b, a)); e = add(b, mul(over, u))
        s.items.append(('seg', a, e, INK, 2, False)); return s.text(e, name, 13, 5)
    def svg(s):
        out = super().svg(); q = list(s.P.values()) + s.ext
        x0, x1, y0, y1 = min(p[0] for p in q), max(p[0] for p in q), min(p[1] for p in q), max(p[1] for p in q)
        k = min((s.w - 2 * s.pad) / (x1 - x0), (s.h - 2 * s.pad) / (y1 - y0)); X = lambda p: (s.pad + (p[0] - x0) * k, s.pad + (y1 - p[1]) * k)
        d = ''
        for c, r, a0, a1, col, w, dash in getattr(s, 'arcs', []):
            p, e = X(pol(c, r, a0)), X(pol(c, r, a1))
            d += '<path d="M%s %sA%s %s 0 %d %d %s %s" fill="none" stroke="%s" stroke-width="%s"%s/>' % (n2(p[0]), n2(p[1]), n2(r * k), n2(r * k), abs(a1 - a0) > 180, a1 < a0, n2(e[0]), n2(e[1]), col, w, ' stroke-dasharray="6 5"' if dash else '')
        out = re.sub(r'<circle [^>]*stroke="none"[^>]*/>', '', out)
        g = '<g stroke-linecap="round" stroke-linejoin="round">'
        return out.replace(g, g + d, 1)

class R:
    def __init__(s, w, h): s.w, s.h, s.q, s.t = w, h, [], []
    def path(s, d, stroke=INK, w=2, fill='none', dash=False):
        s.q.append('<path d="%s" fill="%s" stroke="%s" stroke-width="%s"%s/>' % (d, fill, stroke, w, ' stroke-dasharray="6 5"' if dash else '')); return s
    def line(s, x1, y1, x2, y2, stroke=INK, w=2, dash=False): return s.path('M%s %sL%s %s' % tuple(map(n2, (x1, y1, x2, y2))), stroke, w, 'none', dash)
    def rect(s, x, y, w, h, fill='none', stroke=INK, sw=2): return s.path('M%s %sh%sv%sh%sz' % tuple(map(n2, (x, y, w, h, -w))), stroke, sw, fill)
    def ell(s, x, y, rx, ry, fill='none', stroke=INK, w=2, dash=False):
        s.q.append('<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="%s" stroke="%s" stroke-width="%s"%s/>' % (*map(n2, (x, y, rx, ry)), fill, stroke, w, ' stroke-dasharray="6 5"' if dash else '')); return s
    def rim(s, x, y, rx, ry, stroke=INK, w=2):
        """đáy khối tròn xoay: nửa sau nét đứt, nửa trước nét liền"""
        a = tuple(map(n2, (x - rx, y, rx, ry, x + rx, y)))
        s.path('M%s %sA%s %s 0 0 1 %s %s' % a, stroke, w * .8, 'none', True); return s.path('M%s %sA%s %s 0 0 0 %s %s' % a, stroke, w)
    def text(s, x, y, t, c=INK, size=17, it=False, bold=False, anchor='middle'):
        s.t.append('<text x="%s" y="%s" fill="%s" font-size="%s"%s%s%s>%s</text>' % (n2(x), n2(y), c, size, ' font-style="italic"' if it else '', ' font-weight="700"' if bold else '', '' if anchor == 'middle' else ' text-anchor="%s"' % anchor, t)); return s
    def arrow(s, x1, y1, x2, y2): s.q.append('<path d="M%s %sL%s %s" stroke="%s" stroke-width="1.4" marker-start="url(#mm)" marker-end="url(#mm)"/>' % (*map(n2, (x1, y1, x2, y2)), BLUE)); return s
    def dimh(s, x1, x2, y, t, dy=-7, it=False): return s.arrow(x1, y, x2, y).text((x1 + x2) / 2, y + dy, t, BLUE, 17, it)
    def dimv(s, x, y1, y2, t, side=1, it=False): return s.arrow(x, y1, x, y2).text(x + 8 * side, (y1 + y2) / 2 + 6, t, BLUE, 17, it, False, 'start' if side > 0 else 'end')
    def dot(s, x, y): s.q.append('<circle cx="%s" cy="%s" r="3.2" fill="%s"/>' % (n2(x), n2(y), INK)); return s
    def svg(s):
        return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %g %g" width="%g" height="%g"><defs><marker id="mm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M1 1.5L9 5L1 8.5" fill="none" stroke="%s" stroke-width="1.5"/></marker></defs>'
                '<rect width="100%%" height="100%%" fill="#fff"/><g stroke-linecap="round" stroke-linejoin="round">%s</g><g font-family="\'Times New Roman\', \'Liberation Serif\', Georgia, serif" text-anchor="middle" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">%s</g></svg>'
                % (s.w, s.h, s.w, s.h, BLUE, ''.join(s.q), ''.join(s.t)))

def cylinder(f, x, top, bot, rx, ry=None, water=None, open_=False):
    ry = ry or rx * .27
    if water is not None:
        f.path('M%s %sV%sA%s %s 0 0 0 %s %sV%sz' % tuple(map(n2, (x - rx, water, bot, rx, ry, x + rx, bot, water))), 'none', 0, WATER).ell(x, water, rx, ry, WATER2, BLUE, 1.5)
    f.line(x - rx, top, x - rx, bot).line(x + rx, top, x + rx, bot).rim(x, bot, rx, ry).ell(x, top, rx, ry); return f
def sphere(f, x, y, r, fill='#eaf6f3'): return f.ell(x, y, r, r, fill).rim(x, y, r, r * .27, GREY, 1.7)

def bars(names, series, step, ytitle, xtitle, w=460, colors=(TEAL, ORANGE), legend=None, size=16, ymax=None):
    """biểu đồ cột, cột kép; giá trị ghi trên đầu cột"""
    top = ymax or math.ceil(max(max(v) for v in series) / step) * step; left, right, base = 52, 16, 286; k = 210 / top
    f = R(w, 376 if legend else 342); gap = (w - left - right) / len(names); bw = min(46, gap * .62 / len(series) if len(series) == 1 else gap * .36)
    for v in range(0, top + 1, step): f.line(left, base - k * v, w - right, base - k * v, '#dfe6ea' if v else INK, 1 if v else 1.8).text(left - 9, base - k * v + 5, str(v), size=15, anchor='end')
    f.line(left, base, left, base - k * top - 12, INK, 1.8)
    for i, n in enumerate(names):
        cx = left + gap * (i + .5)
        for j, vs in enumerate(series):
            x = cx - bw * len(series) / 2 + bw * j; f.rect(x, base - k * vs[i], bw, k * vs[i], colors[j], '#fff', 1); f.text(x + bw / 2, base - k * vs[i] - 6, str(vs[i]), size=16, bold=True)
        f.text(cx, base + 21, n, size=size)
    f.text(left - 40, 26, ytitle, size=16, it=True, anchor='start').text((left + w - right) / 2, base + 45, xtitle, size=16, it=True)
    if legend:
        x = left + 40
        for c, t in zip(colors, legend): f.rect(x, 346, 14, 14, c, '#fff', 1).text(x + 21, 359, t, size=16, anchor='start'); x += 60 + 9 * len(t)
    return f
def pie(parts, w=460, colors=(TEAL, ORANGE, '#7aa6d8', '#e6c84f', '#c78fb6'), hide=''):
    """biểu đồ hình quạt tròn, bắt đầu từ hướng 12 giờ, theo chiều kim đồng hồ; phần trăm ghi trong quạt, tên ở chú thích;
    hide: tên phần mà đề không cho số phần trăm (ghi dấu ?)"""
    ok('tổng phần trăm', (sum(p for _, p in parts), 100)); f = R(w, 262); cx, cy, r, a = 128, 131, 108, 0
    for (name, p), c in zip(parts, colors):
        b = a + p * 3.6; q = [(cx + r * math.sin(math.radians(z)), cy - r * math.cos(math.radians(z))) for z in (a, b)]; m = math.radians((a + b) / 2)
        f.path('M%s %sL%s %sA%s %s 0 %d 1 %s %sz' % (cx, cy, n2(q[0][0]), n2(q[0][1]), r, r, p > 50, n2(q[1][0]), n2(q[1][1])), '#fff', 2.5, c)
        f.text(cx + r * .64 * math.sin(m), cy - r * .64 * math.cos(m) + 6, '?' if name == hide else '%d%%' % p, size=18, bold=True); a = b
    y = cy - 17 * (len(parts) - 1)
    for (name, p), c in zip(parts, colors): f.rect(262, y - 12, 16, 16, c, '#fff', 1).text(288, y + 2, name, size=17, anchor='start'); y += 34
    return f

def hist(bounds, vals, xtitle, w=460, ytitle='Tần số tương đối (%)', step=10, color=TEAL):
    """biểu đồ tần số tương đối ghép nhóm dạng cột: các cột liền nhau, trục ngang ghi đầu mút các nhóm"""
    ok('tổng tần số tương đối', (sum(vals), 100)); top = (max(vals) // step + 1) * step; left, base = 58, 262; k = 196 / top
    f = R(w, 318); bw = (w - left - 60) / len(vals)
    for v in range(0, top + 1, step): f.line(left, base - k * v, w - 22, base - k * v, '#dfe6ea' if v else INK, 1 if v else 1.8).text(left - 9, base - k * v + 5, str(v), size=15, anchor='end')
    f.line(left, base, left, base - k * top - 12, INK, 1.8)
    for i, v in enumerate(vals): x = left + 14 + bw * i; f.rect(x, base - k * v, bw, k * v, color, '#fff', 1.2).text(x + bw / 2, base - k * v - 6, '%d%%' % v, size=16, bold=True)
    for i, b in enumerate(bounds): f.text(left + 14 + bw * i, base + 20, str(b), size=16)
    return f.text(left - 44, 24, ytitle, size=16, it=True, anchor='start').text((left + w - 22) / 2, base + 45, xtitle, size=16, it=True)
def polyline(names, vals, step, ytitle, xtitle, ymax, w=470):
    """biểu đồ đoạn thẳng"""
    left, base, k = 58, 280, 210 / ymax; f = R(w, 338); gap = (w - left - 16) / len(names); X = lambda i: left + gap * (i + .5)
    for v in range(0, ymax + 1, step): f.line(left, base - k * v, w - 16, base - k * v, '#dfe6ea' if v else INK, 1 if v else 1.8).text(left - 9, base - k * v + 5, str(v), size=15, anchor='end')
    f.line(left, base, left, base - k * ymax - 12, INK, 1.8)
    f.path('M' + 'L'.join('%s %s' % (n2(X(i)), n2(base - k * v)) for i, v in enumerate(vals)), TEAL, 2.8)
    for i, v in enumerate(vals): f.dot(X(i), base - k * v).text(X(i), base - k * v - 11, str(v), size=16, bold=True).text(X(i), base + 21, names[i], size=16)
    return f.text(left - 44, 26, ytitle, size=16, it=True, anchor='start').text((left + w - 16) / 2, base + 46, xtitle, size=16, it=True)
num_vi = lambda v: ('%g' % v).replace('.', ',').replace('-', '−')
def parabola(f, ox, oy, a, xs, kx, ky, x1, up, down, size=16, name=True):
    """đồ thị y = ax² trên hệ trục có gốc (ox; oy); xs: hoành độ dương của các cặp điểm được dóng nét đứt xuống hai trục"""
    P = lambda x: (ox + kx * x, oy - ky * a * x * x); s = 1 if a > 0 else -1
    f.line(ox - x1, oy, ox + x1, oy, INK, 1.6).path('M%s %sl-9 -4.5M%s %sl-9 4.5' % ((n2(ox + x1), n2(oy)) * 2), INK, 1.6)
    f.line(ox, oy + down, ox, oy - up, INK, 1.6).path('M%s %sl-4.5 9M%s %sl4.5 9' % ((n2(ox), n2(oy - up)) * 2), INK, 1.6)
    if name: f.text(ox + x1 - 4, oy + (19 if s > 0 else -9), 'x', size=size + 1, it=True).text(ox - 12, oy - up + 12, 'y', size=size + 1, it=True)
    f.text(ox - 11, oy + (17 if s > 0 else -7), 'O', size=size, it=True)
    m = min((x1 - 12) / kx, math.sqrt(((up if s > 0 else down) - 12) / ky / abs(a)))
    f.path('M' + 'L'.join('%s %s' % tuple(map(n2, P(-m + m * j / 30))) for j in range(61)), GREEN, 2.8)
    for x in xs:
        for z in (x, -x):
            q = P(z); f.line(q[0], oy, *q, GREY, 1.4, True).line(ox, q[1], *q, GREY, 1.4, True).dot(*q).text(q[0], oy + (18 if s > 0 else -8), num_vi(z), size=size)
        f.text(ox + 6, P(x)[1] - 5, num_vi(a * x * x), size=size, anchor='start')
    return f
def four(items, w=470, h=430):
    """bốn đồ thị A, B, C, D của câu chọn hình: items = [(a, x, kx, ky)]"""
    f = R(w, h)
    for i, (a, x, kx, ky) in enumerate(items):
        ox, top = w * (.27 + .5 * (i % 2)), (h / 2) * (i // 2); up, down = (128, 28) if a > 0 else (34, 122)
        parabola(f, ox, top + 22 + up, a, [x], kx, ky, 92, up, down, 15); f.text(ox - 100, top + 26, 'ABCD'[i] + '.', size=19, bold=True)
    return f

STYLE = '<svg style="display:block;max-width:100%;height:auto;margin:1em auto;border-radius:10px" '
def notes(text):
    """mọi dòng [Hình …] của một đề, tính cả ngoặc vuông lồng nhau"""
    out, i = [], 0
    while True:
        i = text.find('[Hình', i)
        if i < 0: return out
        j, d = i, 0
        while True:
            if text[j] == '$': j = text.index('$', j + 1) + 1; continue      # nửa khoảng [0; 5) trong công thức
            d += {'[': 1, ']': -1}.get(text[j], 0); j += 1
            if d == 0: break
        out.append(text[i:j]); i = j
def write(figs, src, dst):
    """figs: {khoá: [hình theo đúng thứ tự [Hình …] trong tệp]} -> hinh.json cho them.py"""
    out, uid = {}, 0
    for key, fs in figs.items():
        found = notes(open(os.path.join(src, key + '.md'), encoding='utf-8').read())
        if len(found) != len(fs): raise SystemExit('%s: đề có %d chỗ hình, đã vẽ %d' % (key, len(found), len(fs)))
        out[key] = []
        for note, f in zip(found, fs):
            uid += 1; svg = f.svg().strip().replace('<svg ', STYLE, 1)
            # mỗi hình một mã mũi tên riêng: nhiều hình cùng trang không dùng chung id
            svg = re.sub(r'id="(m+)"', lambda m: 'id="%s-%s-%d"' % (m[1], key, uid), svg); svg = re.sub(r'url\(#(m+)\)', lambda m: 'url(#%s-%s-%d)' % (m[1], key, uid), svg)
            out[key].append([note, svg])
    json.dump(out, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(sum(map(len, out.values())), 'hình,', len(out), 'đề')
