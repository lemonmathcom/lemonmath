"""Bút vẽ chung cho hình của bộ Chuyên đề hình ôn thi vào 10 (dùng lại hinh_hoc.py).
Mỗi tệp hình: `from hv10_base import *`, rồi khai báo hình bằng Fig(tên, alt) và kiểm mọi điều cần chứng minh bằng ok()."""

import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hinh_hoc as h
from hinh_hoc import add, sub, mul, dot, at, mid, dist, pol, foot, meet, angle, tangents, cut, ok, INK, GREY, GREEN, RED, BLUE, FILL
h.ALL.clear()
ALL = h.ALL
OUT = os.path.join(h.ROOT, 'assets', 'img', 'hinh-vao-10')
O = (0, 0)
class F2(h.Fig):
    def ln(s, *a, **k): s.line(*a, **k); return s
def Fig(name, alt, **k): return F2(name, alt, alt, **k)
def perp(p, a, b):
    """điểm thứ hai trên đường thẳng qua p, vuông góc với ab"""
    u = sub(b, a); return add(p, (-u[1], u[0]))
def tan_pt(c, r, t):
    """điểm t trên đường tròn và một điểm thứ hai trên tiếp tuyến tại t"""
    return perp(t, c, t)
def concyc(*p):
    a, b, c = p[:3]
    ax, ay, bx, by, cx, cy = *a, *b, *c
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax*ax+ay*ay)*(by-cy)+(bx*bx+by*by)*(cy-ay)+(cx*cx+cy*cy)*(ay-by))/d
    uy = ((ax*ax+ay*ay)*(cx-bx)+(bx*bx+by*by)*(ax-cx)+(cx*cx+cy*cy)*(bx-ax))/d
    r = dist((ux, uy), a); return [(dist((ux, uy), q), r) for q in p[3:]]
def col(a, b, c): return (((b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])) / (dist(a, b) * dist(a, c)), 0)


__all__ = [n for n in dir() if not n.startswith('__')]
