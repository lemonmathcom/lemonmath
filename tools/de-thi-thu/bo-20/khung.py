"""Khung ra đề song ngữ cho bộ 20 đề thi thử tốt nghiệp THPT (đề số 2 đến số 21).

Mỗi dạng câu là một hàm nhận v = 0, 1, 2… (lần dùng thứ mấy) và trả về mc/tf/sa. Trong lời văn, <biểu thức>
được thay bằng giá trị tính từ các biến của hàm đó, viết theo kiểu Việt Nam (dấu phẩy thập phân, phân số đứng).
Đáp án luôn do mã tính, không gõ tay.
"""
import hashlib, math, os, re, sys
from fractions import Fraction as F

HINH = {}          # tên tệp -> nội dung SVG
_TAG = re.compile(r'<([^<>$\s][^<>$\n]*?)>')


def n(x, k=6):
    """Số viết trong công thức: nguyên, phân số đứng hoặc số thập phân dấu phẩy."""
    if isinstance(x, str): return x
    if isinstance(x, bool): raise TypeError
    if isinstance(x, F):
        if x.denominator == 1: return str(x.numerator)
        return ('-' if x < 0 else '') + r'\dfrac{%d}{%d}' % (abs(x.numerator), x.denominator)
    if isinstance(x, int): return str(x)
    s = '%.*f' % (k, x)
    if '.' in s: s = s.rstrip('0').rstrip('.')              # 180 phải giữ nguyên số 0 cuối
    if s == '-0': s = '0'
    return s.replace('.', '{,}')


def lt(x, k):                                              # làm tròn nửa lên, trả về số thập phân
    q = 10 ** k; y = abs(float(x)) * q
    return math.copysign(math.floor(y + .5 + 1e-9) / q, x) if y else 0.0
def d(x, k=4): return n(lt(x, k), k)                       # thập phân, tối đa k chữ số, làm tròn nửa lên
def ng(x): return n(x) if (x if isinstance(x, (int, float, F)) else 0) >= 0 else '(' + n(x) + ')'   # số âm trong ngoặc


def P(cs, v='x'):
    """Đa thức, hệ số từ bậc cao xuống: P([1,0,-3,2]) = x^{3}-3x+2."""
    out, m = '', len(cs) - 1
    for i, c in enumerate(cs):
        if c == 0: continue
        e = m - i; mu = '' if e == 0 else v if e == 1 else '%s^{%d}' % (v, e)
        a = abs(c); t = mu if (a == 1 and mu) else n(a) + mu
        out += ('-' if c < 0 else '+' if out else '') + t
    return out or '0'


def X(a, v='x'): return P([1, -a], v)                      # x-a
def XX(a, v='x'): return v if a == 0 else '(' + X(a, v) + ')'
def hs(k): return '' if k == 1 else '-' if k == -1 else n(k)      # hệ số đứng trước chữ
def dau(c): return '+' if c >= 0 else '-'
def pt(*c):
    t = ';'.join(n(x) for x in c); return r'\left(' + t + r'\right)' if 'frac' in t else '(' + t + ')'
def mp(a, b, c, e): return tong([(a, 'x'), (b, 'y'), (c, 'z'), (e, '')]) + '=0'


def tong(ts):
    out = ''
    for c, t in ts:
        if c == 0: continue
        a = abs(c); s = t if (a == 1 and t) else n(a) + t
        out += ('-' if c < 0 else '+' if out else '') + s
    return out or '0'


def can(k):
    """Căn bậc hai của số nguyên k, đã rút gọn."""
    a, b, i = 1, k, 2
    while i * i <= b:
        while b % (i * i) == 0: b //= i * i; a *= i
        i += 1
    return str(a) if b == 1 else ('' if a == 1 else str(a)) + r'\sqrt{%d}' % b


def ts(M, u, t='t'):
    """Hệ phương trình tham số."""
    r = lambda c, m, k: c + '=' + (tong([(m, ''), (k, t)]))
    return r'\begin{cases}%s\\ %s\\ %s\end{cases}' % tuple(r(c, m, k) for c, m, k in zip('xyz', M, u))


def ct(M, u):
    """Phương trình chính tắc."""
    return '='.join(r'\dfrac{%s}{%s}' % (X(m, c), n(k)) for c, m, k in zip('xyz', M, u))


def dot(a, b): return sum(x * y for x, y in zip(a, b))
def cr(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def tru(a, b): return tuple(x - y for x, y in zip(a, b))
def nn(a): return dot(a, a)


def _fill(s, env):
    if not isinstance(s, str): return n(s)
    g = dict(globals()); g.update(env)
    def one(m):
        try: r = n(eval(m.group(1), g))
        except Exception as e: raise ValueError('%s trong <%s> của: %s' % (e, m.group(1), s[:80]))
        return ' ' + r if r[:1].isalpha() and re.search(r'\\[a-zA-Z]+$', s[:m.start()]) else r
    r = _TAG.sub(one, s); assert '<' not in r, ('còn dấu <', r[:300])
    assert not re.search(r'\\\\[a-zA-Z]', r), ('thừa dấu \\', r[:300])
    return r


def _env(k=2):
    f = sys._getframe(k); return dict(f.f_globals, **f.f_locals)


def mc(bai, skill, muc, vi, en, opts, svi, sen):
    """opts[0] là phương án đúng; vị trí A–D xếp sau. Mỗi phương án là chuỗi chung hoặc (Việt, Anh)."""
    e = _env()
    O = [tuple(_fill(x, e) for x in (o if isinstance(o, tuple) else (o, o))) for o in opts]
    assert len(O) == 4 and len({o[0] for o in O}) == 4, ('phương án trùng', O)
    return dict(type='mc', lesson='g12/' + bai, skill=skill, levels=[muc], vi=_fill(vi, e), en=_fill(en, e), opts=O, svi=_fill(svi, e), sen=_fill(sen, e))


def tf(bai, skill, mucs, vi, en, ys, pre=None):
    """ys: [(ý Việt, ý Anh, đúng?, giải Việt, giải Anh)] × 4."""
    e = _env(); mucs = mucs.split(); assert len(ys) == len(mucs) == 4
    O, key, a, b = [], '', [], []
    if pre: a.append(_fill(pre[0], e)); b.append(_fill(pre[1], e))
    for c, (v1, e1, ok, s1, t1) in zip('abcd', ys):
        ok = bool(ok); key += 'T' if ok else 'F'
        O.append((_fill(v1, e), _fill(e1, e)))
        a.append('%s) %s. %s' % (c, 'Đúng' if ok else 'Sai', _fill(s1, e)))
        b.append('%s) %s. %s' % (c, 'True' if ok else 'False', _fill(t1, e)))
    return dict(type='tf', lesson='g12/' + bai, skill=skill, levels=mucs, vi=_fill(vi, e), en=_fill(en, e), opts=O, answer=key, svi='\n\n'.join(a), sen='\n\n'.join(b))


def sa(bai, skill, muc, vi, en, ans, k, svi, sen):
    """ans: giá trị đúng; k: số chữ số thập phân cần làm tròn (0 = số nguyên). Đáp số tối đa 4 kí tự như phiếu trả lời."""
    e = _env()
    a = n(lt(ans, k), k).replace('{,}', ',')
    _v, _e = _fill(vi, dict(e, DS='')), _fill(en, dict(e, DS=''))
    assert ('tròn' in _v) == ('round to' in _e), 'lời làm tròn hai bản khác nhau'
    chua = abs(float(ans) - lt(ans, k)) > 1e-9; assert chua == ('làm tròn' in _v), ('làm tròn thừa hoặc thiếu', float(ans))
    if 'tròn' not in _v: assert abs(float(ans) - lt(ans, k)) < 1e-9, ans
    assert len(a) <= 4, ('đáp số dài quá 4 kí tự', a)
    e['DS'] = a.replace(',', '{,}')
    return dict(type='sa', lesson='g12/' + bai, skill=skill, levels=[muc], vi=_fill(vi, e), en=_fill(en, e), opts=[], answer=a, giatri=float(ans), svi=_fill(svi, e), sen=_fill(sen, e))


# ---------------------------------------------------------------- hình SVG
M_, X_, D_ = '#172b3a', '#1c6fb8', '#c2410c'


class V:
    def __init__(s, w, h, tl=1): s.w, s.h, s.tl, s.o = w, h, tl, []
    def net(s, pts, mau=M_, day=2, gach='', to='none', mo=1, kin=False, mt=False):
        p = 'M' + 'L'.join('%.1f %.1f' % tuple(q) for q in pts) + ('Z' if kin else '')
        s.o.append('<path d="%s" fill="%s"%s stroke="%s" stroke-width="%s"%s%s/>' % (p, to, ' fill-opacity="%s"' % mo if to != 'none' else '', mau, day, ' stroke-dasharray="%s"' % gach if gach else '', ' marker-end="url(#mt)"' if mt else ''))
    def cham(s, p, r=3.2, mau=M_): s.o.append('<circle cx="%.1f" cy="%.1f" r="%s" fill="%s"/>' % (*p, r, mau))
    def chu(s, p, t, co=18, neo='middle', ng=False, mau=M_):
        s.o.append('<text x="%.1f" y="%.1f" font-size="%s" text-anchor="%s" fill="%s"%s stroke="white" stroke-width="3" paint-order="stroke">%s</text>' % (*p, co, neo, mau, ' font-style="italic"' if ng else '', t))
    def ra(s, vi, en):
        body = ''.join(s.o)
        svg = '<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d" role="img" aria-labelledby="title"><title id="title">%s</title><defs><marker id="mt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="%s"/></marker></defs><rect width="%d" height="%d" fill="white"/><g font-family="Arial, sans-serif" stroke-linecap="round" stroke-linejoin="round">%s</g></svg>\n' % (round(s.w*s.tl), round(s.h*s.tl), s.w, s.h, vi, M_, s.w, s.h, body)
        ten = 'dt-' + hashlib.sha1(svg.encode()).hexdigest()[:10] + '.svg'
        HINH[ten] = (svg, vi, en)
        return '![%s](/assets/img/de-thi-thu/%s)' % (vi, ten)


def so(x):                                                 # số trong hình
    return ('%g' % round(x, 4)).replace('.', ',').replace('-', '−')


def dothi(fs, x0, x1, y0, y1, u=40, danh=(), tick_x=(), tick_y=(), vi='', en='', tl=.9, ux=None, tc=(), to=None):
    """Đồ thị trong hệ trục; fs: danh sách (hàm, a, b); danh: điểm nối nét đứt về hai trục; tc: tiệm cận ('x'|'y', giá trị)."""
    ux = ux or u; W, H = (x1-x0)*ux + 40, (y1-y0)*u + 40; T = lambda x, y: (20 + (x-x0)*ux, 20 + (y1-y)*u); g = V(W, H, tl)
    if to: a, b, f1, f2 = to; xs = [a+(b-a)*i/80 for i in range(81)]; g.net([T(x, f1(x)) for x in xs] + [T(x, f2(x)) for x in reversed(xs)], 'none', 0, to='#9cc7ea', mo=.6, kin=True)
    g.net([T(x0, 0), T(x1, 0)], day=1.7, mt=True); g.net([T(0, y0), T(0, y1)], day=1.7, mt=True)
    for k, c in tc: g.net([T(c, y0), T(c, y1)] if k == 'x' else [T(x0, c), T(x1, c)], D_, 1.4, '7 5')
    for x, y in danh:
        if x and y: g.net([T(x, 0), T(x, y), T(0, y)], day=1.3, gach='5 4')
    for f, a, b in fs:
        seg = []; a, b = max(a, x0), min(b, x1 - .12)
        for i in range(241):
            x = a + (b-a)*i/240; y = f(x)
            if y0 - .02 <= y <= y1 + .02: seg.append(T(x, y))
            elif len(seg) > 1: g.net(seg, X_, 2.7); seg = []
            else: seg = []
        if len(seg) > 1: g.net(seg, X_, 2.7)
    for p in danh: g.cham(T(*p))
    p = T(x1, 0); g.chu((p[0]-4, p[1]+19), 'x', ng=True); p = T(0, y1); g.chu((p[0]-13, p[1]+10), 'y', ng=True); p = T(0, 0); g.chu((p[0]-10, p[1]+17), 'O', 16)
    for x, *duoi in tick_x: p = T(x, 0); g.chu((p[0]+(-9 if x < 0 else 3), p[1]+(18 if not duoi else -7)), so(x), 15)
    for y, *ph in tick_y: p = T(0, y); g.chu((p[0]+(-7 if not ph else 8), p[1]+(5 if not ph else -5)), so(y), 15, 'end' if not ph else 'start')
    return g.ra(vi, en)


def bbt(xs, dau, ys, vi, en):
    """Bảng biến thiên. xs: các mốc ('-∞', …); dau: dấu y' và mốc xen kẽ ('+','0','-','||'); ys: giá trị; tại mốc không xác định là cặp (trái, phải).
    Giá trị y lớn nằm trên: truyền (chữ, cao) với cao ∈ {0 thấp, 1 cao}."""
    m = len(xs); L, step = 78, 118; W = L + step*(m-1) + 74; g = V(W, 210, .92); cx = [L + 38 + step*i for i in range(m)]
    g.net([(8, 8), (W-8, 8), (W-8, 202), (8, 202)], day=1.5, kin=True)
    for y in (48, 88): g.net([(8, y), (W-8, y)], day=1.3)
    g.net([(L, 8), (L, 202)], day=1.3)
    g.chu((43, 34), 'x', ng=True); g.chu((43, 74), 'f′(x)', 17, ng=True); g.chu((43, 150), 'f(x)', 17, ng=True)
    for x, t in zip(cx, xs): g.chu((x, 34), t, 17)
    for i, s in enumerate(dau):                             # 0: khoảng, 1: mốc, 2: khoảng…
        x = (cx[i//2] + cx[i//2+1])/2 if i % 2 == 0 else cx[(i+1)//2]
        if s == '||': g.net([(x-2, 48), (x-2, 202)], day=1.2); g.net([(x+2, 48), (x+2, 202)], day=1.2)
        else: g.chu((x, 74), s, 18)
    cao = lambda h: 112 if h else 188
    ends = []                                               # (x, y) trái và phải của mỗi mốc
    for x, y in zip(cx, ys):
        if isinstance(y[0], tuple):
            (t1, h1), (t2, h2) = y; g.chu((x-10, cao(h1)), t1, 16, 'end'); g.chu((x+10, cao(h2)), t2, 16, 'start')
            ends.append(((x-26, h1), (x+26, h2)))
        else: g.chu((x, cao(y[1])), y[0], 17); ends.append(((x, y[1]), (x, y[1])))
    for a, b in zip(ends, ends[1:]):
        (xa, ha), (xb, hb) = a[1], b[0]; g.net([(xa+22, cao(ha)-6), (xb-22, cao(hb)-6)], day=1.6, mt=True)
    return g.ra(vi, en)


def bang(dau_vi, dau_en, nhom, dong_vi, dong_en, tan):
    """Bảng tần số ghép nhóm bằng Markdown (Việt, Anh)."""
    r = lambda a, b: '| %s | %s |\n|%s\n| %s | %s |' % (a, ' | '.join('$[%s;%s)$' % (n(x), n(y)) for x, y in nhom), ':---:|'*(len(nhom)+1), b, ' | '.join('$%d$' % t for t in tan))
    return r(dau_vi, dong_vi), r(dau_en, dong_en)
