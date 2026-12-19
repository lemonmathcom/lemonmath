"""Figures as ReportLab Drawings."""
import math
from reportlab.graphics.shapes import Drawing, Line, String, PolyLine, Circle, Rect, Polygon, Wedge, Path, Group
from reportlab.lib import colors
from common import num, MINUS

FONT = 'TNR'; FONTI = 'TNR-I'
BLACK = colors.black
GREY = colors.Color(.82, .87, .84)
LIGHT = colors.Color(.93, .96, .94)


def s(d, x, y, t, size=10, anchor='middle', font=None):
    d.add(String(x, y, t, fontName=font or FONT, fontSize=size, textAnchor=anchor))


def arrow(d, x1, y1, x2, y2, w=.8):
    d.add(Line(x1, y1, x2, y2, strokeWidth=w))
    a = math.atan2(y2 - y1, x2 - x1); L = 5
    for da in (2.7, -2.7):
        d.add(Line(x2, y2, x2 + L * math.cos(a + da), y2 + L * math.sin(a + da), strokeWidth=w))


def bbt(spec):
    x1, x2, y1, y2, a = spec['x1'], spec['x2'], spec['y1'], spec['y2'], spec['a']
    W, H = 400, 96
    d = Drawing(W, H)
    c0 = 48
    d.add(Rect(0, 0, W, H, fillColor=None, strokeWidth=.8))
    d.add(Line(c0, 0, c0, H, strokeWidth=.8))
    d.add(Line(0, H - 22, W, H - 22, strokeWidth=.8))
    d.add(Line(0, H - 42, W, H - 42, strokeWidth=.8))
    s(d, c0 / 2, H - 16, 'x', 11, font=FONTI)
    s(d, c0 / 2, H - 36, 'f′(x)', 11, font=FONTI)
    s(d, c0 / 2, 20, 'f(x)', 11, font=FONTI)
    X = [c0 + 22, c0 + 125, c0 + 235, W - 22]
    for xx, lab in zip(X, [MINUS + '∞', num(x1), num(x2), '+∞']):
        s(d, xx, H - 16, lab, 11)
    sg = ['+', '−', '+'] if a > 0 else ['−', '+', '−']
    for i in range(3):
        s(d, (X[i] + X[i + 1]) / 2, H - 36, sg[i], 12)
    s(d, X[1], H - 36, '0', 11); s(d, X[2], H - 36, '0', 11)
    top, bot = H - 56, 6
    if a > 0:
        pts = [(X[0], bot, MINUS + '∞'), (X[1], top, num(y1)), (X[2], bot, num(y2)), (X[3], top, '+∞')]
    else:
        pts = [(X[0], top, '+∞'), (X[1], bot, num(y1)), (X[2], top, num(y2)), (X[3], bot, MINUS + '∞')]
    for (xa, ya, la) in pts:
        s(d, xa, ya, la, 11)
    for i in range(3):
        xa, ya, _ = pts[i]; xb, yb, _ = pts[i + 1]
        sy = 10 if ya < yb else -4
        arrow(d, xa + 12, ya + (12 if ya == bot else -4), xb - 12, yb + (-4 if yb == top else 12))
    return d


def graph(co, r1, r2):
    f = lambda x: co[0] * x ** 3 + co[1] * x ** 2 + co[2] * x + co[3]
    xs0, xs1 = r1 - 1.25, r2 + 1.25
    ys = [f(xs0 + i * (xs1 - xs0) / 200) for i in range(201)]
    ylo = min(min(ys), f(r1), f(r2), 0) ; yhi = max(max(ys), f(r1), f(r2), 0)
    lo = min(f(r1), f(r2), 0) - 1.6; hi = max(f(r1), f(r2), 0) + 1.6
    xlo, xhi = min(xs0, -0.8) - .3, max(xs1, 0.8) + .3
    W, H = 220, 160
    sx = (W - 30) / (xhi - xlo); sy = (H - 24) / (hi - lo)
    sc = min(sx, sy * 1.0)
    sx = sy = sc if abs(sx / sy - 1) < 0.6 else None or sx
    if sy is None: sy = (H - 24) / (hi - lo)
    sy = (H - 24) / (hi - lo)
    X = lambda x: 15 + (x - xlo) * sx
    Y = lambda y: 12 + (y - lo) * sy
    d = Drawing(W, H)
    arrow(d, X(xlo), Y(0), X(xhi), Y(0)); s(d, X(xhi) - 4, Y(0) - 11, 'x', 10, font=FONTI)
    arrow(d, X(0), Y(lo), X(0), Y(hi)); s(d, X(0) + 8, Y(hi) - 8, 'y', 10, font=FONTI)
    s(d, X(0) - 7, Y(0) - 11, 'O', 9)
    pts = []
    for i in range(301):
        x = xs0 + i * (xs1 - xs0) / 300
        y = f(x)
        if lo + .2 <= y <= hi - .2:
            pts.extend([X(x), Y(y)])
        elif pts:
            if len(pts) >= 4: d.add(PolyLine(pts, strokeWidth=1.3))
            pts = []
    if len(pts) >= 4: d.add(PolyLine(pts, strokeWidth=1.3))
    for r in (r1, r2):
        yv = f(r)
        d.add(Line(X(r), Y(0), X(r), Y(yv), strokeWidth=.6, strokeDashArray=[2, 2]))
        d.add(Line(X(0), Y(yv), X(r), Y(yv), strokeWidth=.6, strokeDashArray=[2, 2]))
        if r != 0:
            s(d, X(r), Y(0) + (5 if yv < 0 else -11), num(r), 9)
        s(d, X(0) + (-8 if r > 0 else 8), Y(yv) - 3, num(yv), 9)
    return d


# ---------- grade 9 ----------
def corners():
    W = 104; d = Drawing(W + 40, W + 20)
    o = 20; a = W
    d.add(Rect(o, 10, a, a, fillColor=LIGHT, strokeWidth=1))
    r = a / 2
    for cx, cy, st in [(o, 10, 0), (o + a, 10, 90), (o + a, 10 + a, 180), (o, 10 + a, 270)]:
        d.add(Wedge(cx, cy, r, st, st + 90, fillColor=GREY, strokeWidth=.8))
    s(d, o + a / 2, 0, 'x', 10, font=FONTI)
    return d


def stadium():
    w = 60; L = 120; d = Drawing(L + w + 30, w + 26)
    x0 = 15 + w / 2; y0 = 12
    d.add(Wedge(x0, y0 + w / 2, w / 2, 90, 270, fillColor=LIGHT, strokeWidth=1))
    d.add(Wedge(x0 + L, y0 + w / 2, w / 2, -90, 90, fillColor=LIGHT, strokeWidth=1))
    d.add(Rect(x0, y0, L, w, fillColor=LIGHT, strokeWidth=1))
    d.add(Line(x0, y0, x0, y0 + w, strokeWidth=.6, strokeDashArray=[3, 2]))
    d.add(Line(x0 + L, y0, x0 + L, y0 + w, strokeWidth=.6, strokeDashArray=[3, 2]))
    s(d, x0 + L / 2, y0 - 10, '2x', 10, font=FONTI)
    s(d, x0 + L + 6, y0 + w / 2 - 3, 'x', 10, anchor='start', font=FONTI)
    return d


def ring(w):
    R0 = 46; Rw = R0 + 22; d = Drawing(2 * Rw + 70, 2 * Rw + 10)
    cx, cy = Rw + 5, Rw + 5
    d.add(Circle(cx, cy, Rw, fillColor=GREY, strokeWidth=1))
    d.add(Circle(cx, cy, R0, fillColor=colors.white, strokeWidth=1))
    d.add(Circle(cx, cy, 1.5, fillColor=BLACK))
    d.add(Line(cx, cy, cx + R0, cy, strokeWidth=.8))
    s(d, cx + R0 / 2, cy + 4, 'x', 10, font=FONTI)
    d.add(Line(cx + R0, cy - 8, cx + Rw, cy - 8, strokeWidth=.6))
    s(d, cx + Rw + 4, cy - 12, num(w) + ' m', 9, anchor='start')
    s(d, cx - 6, cy + 4, 'O', 9)
    return d


def sector(n):
    R = 90; d = Drawing(2 * R + 40, R + 40 if n <= 180 else 2 * R + 20)
    cx, cy = R + 20, 15
    st = 90 - n / 2
    d.add(Wedge(cx, cy, R, st, st + n, fillColor=LIGHT, strokeWidth=1))
    d.add(Wedge(cx, cy, 16, st, st + n, fillColor=None, strokeWidth=.6))
    s(d, cx, cy + 22, f'{n}°', 9)
    a = math.radians(st)
    s(d, cx + R / 2 * math.cos(a) + 8, cy + R / 2 * math.sin(a) - 4, 'x', 10, font=FONTI)
    s(d, cx, cy - 11, 'O', 9)
    return d


def geo(v, R, t, OM):
    sc = 70 / R if v != 'diameter' else 60 / (R)
    d = Drawing(300, 200)
    if v in ('two_tangents', 'tangent_chord'):
        r = 55; om = r * OM / R
        ox, oy = 70, 90
        mx = ox + om
        ah = r * r / om
        hx = ox + ah; hy = math.sqrt(r * r - ah * ah)
        d.add(Circle(ox, oy, r, fillColor=None, strokeWidth=1))
        A = (hx, oy + hy); B = (hx, oy - hy)
        d.add(Line(ox, oy, mx, oy, strokeWidth=.9))
        d.add(Line(A[0], A[1], mx, oy, strokeWidth=.9)); d.add(Line(B[0], B[1], mx, oy, strokeWidth=.9))
        d.add(Line(A[0], A[1], B[0], B[1], strokeWidth=.9))
        d.add(Line(ox, oy, A[0], A[1], strokeWidth=.7)); d.add(Line(ox, oy, B[0], B[1], strokeWidth=.7))
        s(d, ox - 9, oy - 3, 'O', 10); s(d, mx + 8, oy - 3, 'M', 10); s(d, A[0], A[1] + 5, 'A', 10)
        s(d, B[0], B[1] - 13, 'B' if v == 'two_tangents' else 'C', 10); s(d, hx + 7, oy + 3, 'H', 10)
        if v == 'tangent_chord':
            pass
    else:
        r = 55; ox, oy = 90, 70
        Ax, Ay = ox - r, oy; Bx, By = ox + r, oy
        AD = min(2 * r * t / (2 * R), 105)
        Dx, Dy = Ax, Ay + AD
        d.add(Circle(ox, oy, r, fillColor=None, strokeWidth=1))
        d.add(Line(Ax, Ay, Bx, By, strokeWidth=.9))
        d.add(Line(Ax, oy - 62, Ax, Dy + 22, strokeWidth=.9))
        d.add(Line(Bx, By, Dx, Dy, strokeWidth=.9))
        # C: second intersection of BD with circle
        dx, dy = Dx - Bx, Dy - By
        tt = -2 * ((Bx - ox) * dx + (By - oy) * dy) / (dx * dx + dy * dy)
        Cx, Cy = Bx + tt * dx, By + tt * dy
        d.add(Line(Ax, Ay, Cx, Cy, strokeWidth=.7))
        s(d, Ax - 9, Ay - 3, 'A', 10); s(d, Bx + 8, By - 3, 'B', 10); s(d, ox, oy - 12, 'O', 10)
        s(d, Dx - 9, Dy - 3, 'D', 10); s(d, Cx + 4, Cy + 4, 'C', 10, anchor='start'); s(d, Ax + 7, Dy + 14, 'x', 10, font=FONTI)
        d.add(Circle(ox, oy, 1.4, fillColor=BLACK))
    return d


# ---------- grade 5 ----------
def height(names, obtuse):
    X, Y, Z, H = names
    d = Drawing(260, 130)
    if obtuse:
        P = (40, 110); Q = (90, 20); R = (230, 20); Hp = (40, 20)
        d.add(Line(Hp[0], Hp[1], Q[0], Q[1], strokeWidth=.7, strokeDashArray=[3, 2]))
    else:
        P = (90, 110); Q = (30, 20); R = (230, 20); Hp = (90, 20)
    d.add(Polygon([P[0], P[1], Q[0], Q[1], R[0], R[1]], fillColor=None, strokeWidth=1))
    d.add(Line(P[0], P[1], Hp[0], Hp[1], strokeWidth=.9))
    d.add(Rect(Hp[0], Hp[1], 7, 7, fillColor=None, strokeWidth=.6))
    s(d, P[0], P[1] + 5, X, 10); s(d, Q[0], Q[1] - 13, Y, 10); s(d, R[0], R[1] - 13, Z, 10); s(d, Hp[0] - 2, Hp[1] - 13, H, 10)
    return d


def trap(a, b, h):
    d = Drawing(260, 110)
    L = 220; k = L / a; bb = b * k
    x0, y0 = 20, 12; top = 90
    off = 30
    d.add(Polygon([x0, y0, x0 + L, y0, x0 + off + bb, y0 + top - 10, x0 + off, y0 + top - 10], fillColor=LIGHT, strokeWidth=1))
    d.add(Line(x0 + off, y0, x0 + off, y0 + top - 10, strokeWidth=.6, strokeDashArray=[3, 2]))
    s(d, x0 + L / 2, y0 - 11, f'{num(a) if a == int(a) else a} m'.replace('.', ','), 9)
    s(d, x0 + off + bb / 2, y0 + top - 5, f'{num(b) if b == int(b) else b} m'.replace('.', ','), 9)
    return d


def circle5(v):
    d = Drawing(150, 130)
    cx, cy, r = 75, 65, 55
    d.add(Circle(cx, cy, r, fillColor=LIGHT if v != 'wheel' else None, strokeWidth=1.2))
    d.add(Circle(cx, cy, 1.5, fillColor=BLACK))
    if v == 'bed':
        d.add(Line(cx, cy, cx + r, cy, strokeWidth=.8)); s(d, cx + r / 2, cy + 4, 'r', 10, font=FONTI)
    else:
        d.add(Line(cx - r, cy, cx + r, cy, strokeWidth=.8)); s(d, cx + r / 2, cy + 4, 'd', 10, font=FONTI)
        if v == 'wheel':
            for k in range(8):
                a = k * math.pi / 4
                d.add(Line(cx, cy, cx + (r - 3) * math.cos(a), cy + (r - 3) * math.sin(a), strokeWidth=.4))
            d.add(Circle(cx, cy, r - 3, fillColor=None, strokeWidth=.5))
    return d


def make(spec):
    k = spec[0]
    if k == 'bbt': return bbt(spec[1])
    if k == 'graph': return graph(*spec[1:])
    if k == 'corners': return corners()
    if k == 'stadium': return stadium()
    if k == 'ring': return ring(spec[1])
    if k == 'sector': return sector(spec[1])
    if k == 'geo': return geo(*spec[1:])
    if k == 'height': return height(*spec[1:])
    if k == 'trap': return trap(*spec[1:])
    if k == 'circle': return circle5(spec[1])
    raise ValueError(k)
