"""Kiểm độc lập: đọc số từ ĐỀ BÀI (không dùng biến của khuôn), tính lại bằng cách khác, so với đáp án. python3 kiem.py /tmp/bo20/dich.json"""
import json, re, sys, math, itertools
from fractions import Fraction as F
import numpy as np, sympy as S
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, split_symbols
from scipy.optimize import minimize_scalar, brentq
from scipy.integrate import quad
x = S.symbols('x')


def nhom(s, i):                                             # nhóm {…} bắt đầu ở i
    k, j = 0, i
    while True:
        k += (s[j] == '{') - (s[j] == '}'); j += 1
        if k == 0: return s[i+1:j-1], j
def tex(s):
    s = s.strip().strip('$').replace('{,}', '.').replace(r'\displaystyle', '').replace(r'\left', '').replace(r'\right', '').replace(r'\cdot', '*').replace(r'\,', ' ').replace(r'^{\prime}', '')
    for f in (r'\dfrac', r'\frac'):
        while f + '{' in s: i = s.index(f + '{'); a, j = nhom(s, i+len(f)); b, k = nhom(s, j); s = s[:i] + '((' + a + ')/(' + b + '))' + s[k:]
    while r'\sqrt{' in s: i = s.index(r'\sqrt{'); a, j = nhom(s, i+5); s = s[:i] + ' sqrt(' + a + ')' + s[j:]
    s = re.sub(r'\\(sin|cos|tan|cot)\^\{2\}x', r'(\1(x))**2', s)
    while '^{' in s: i = s.index('^{'); a, j = nhom(s, i+1); s = s[:i] + '**(' + a + ')' + s[j:]
    s = re.sub(r'\\ln(\d+)', r' log(\1)', s); s = s.replace(r'\ln', ' log').replace(r'\pi', ' pi').replace('^', '**').replace('[', '(').replace(']', ')')
    s = re.sub(r'\\(sin|cos|tan|cot)', r' \1', s); s = re.sub(r'(?<![a-z])e(?![a-z])', ' E ', s)
    return s
def E_(s, **k):
    return parse_expr(tex(s), transformations=standard_transformations + (split_symbols, implicit_multiplication_application), local_dict=dict(x=x, t=x, C=S.Integer(0), E=S.E, pi=S.pi, log=S.log, **k))
def so(s): return [float(t.replace('{,}', '.')) for t in re.findall(r'-?\d+(?:\{,\}\d+)?', s)]
def ham(p, sau=r'f\(x\)='): m = re.search(r'\$' + sau + r'(.*?)\$', p); return E_(m.group(1))
def bang(p):
    r = re.findall(r'\$\[(\d+(?:\{,\}\d+)?);(\d+(?:\{,\}\d+)?)\)\$', p); L = [tuple(float(a.replace('{,}', '.')) for a in t) for t in r]; f = [int(t) for t in re.findall(r'\$(\d+)\$', p.strip().split('\n')[4 if p.split('\n')[4].startswith('| S') else 4])]
    return L, f
def tpv(L, f, p):
    n = sum(f); c = 0
    for (a, b), k in zip(L, f):
        if c + k >= p * n: return a + (p*n - c)/k*(b-a)
        c += k
def vec(s): return tuple(float(F(t)) if '/' not in t else float(F(t)) for t in re.sub(r'\\left|\\right', '', s).strip('()').split(';'))
def diem(p, A): return vec(re.search(r'(?<![A-Za-z])%s(\([^)A-Za-z]*\))' % A, p).group(1))
def vtp(p, u): return vec(re.search(r'overrightarrow\{%s\}=(\([^)]*\))' % u, p).group(1))
def mpp(s):                                                 # ax+by+cz+d từ chuỗi vế trái
    y, z = S.symbols('y z'); e = S.expand(E_(s, y=y, z=z)); return tuple(float(e.coeff(v)) for v in (x, y, z)) + (float(e.subs({x: 0, y: 0, z: 0})),)
def gan(a, b, e=1e-6): return abs(float(a) - float(b)) < e
cr = lambda a, b: tuple(np.cross(a, b)); dt = lambda a, b: float(np.dot(a, b)); nr = lambda a: math.sqrt(dt(a, a)); tr = lambda a, b: tuple(np.subtract(a, b))
def ty(a, b): return nr(cr(a, b)) < 1e-9
def lv(e, a, b): return float(S.integrate(e, (x, a, b)))
def ptd(s):                                                 # phương trình đường thẳng -> (điểm, hướng)
    t = S.symbols('t')
    if 'cases' in s:
        r = [E2(m) for m in re.findall(r'[xyz]=([^\\$]*?)(?=\\\\|\\end)', s)]; return tuple(float(e.subs(t, 0)) for e in r), tuple(float(e.subs(t, 1)-e.subs(t, 0)) for e in r)
    P, u = [], []
    for v in 'xyz': m = re.search(r'\\dfrac\{%s([+-]\d+)?\}\{(-?\d+)\}' % v, s); P.append(-float(m.group(1) or 0)); u.append(float(m.group(2)))
    return tuple(P), tuple(u)
def E2(m): t = S.symbols('t'); return parse_expr(m.replace('s', 't').replace('{,}', '.'), transformations=standard_transformations + (split_symbols, implicit_multiplication_application), local_dict=dict(t=t))


# ---- phần I: hàm trả về danh sách các phương án đúng (chỉ số)
def dsnh(p, O): f = ham(p); return [i for i, o in enumerate(O) if all(gan(S.diff(E_(o), x).subs(x, a), f.subs(x, a)) for a in (.7, 1.3))]
def socon(g): return lambda p, O: [i for i, o in enumerate(O) if gan(E_(o), g(p), 1e-3)]
def kq(p, O, v, e=1e-6): return [i for i, o in enumerate(O) if gan(E_(o), v, e)]
def nh2(p, O): f = S.diff(ham(p, r'F\(x\)='), x); return [i for i, o in enumerate(O) if S.simplify(E_(o.split('=')[1]) - f) == 0]
def nh5(p, O): f = ham(p); a = so(p.split('F(0)=')[1])[0]; return [i for i, o in enumerate(O) if S.simplify(S.diff(E_(o.split('F(x)=')[1]), x) - f) == 0 and gan(E_(o.split('F(x)=')[1]).subs(x, 0), a)]
def nh7(p, O): m = re.search(r'dx=(.*?)\+C', p).group(1); g = re.search(r'f\(x\)([+-].*?)\\right', p.replace('displaystyle', '')).group(1); T = E_(m) + S.integrate(E_(g), x); return [i for i, o in enumerate(O) if all(gan(S.diff(E_(o) - T, x).subs(x, a), 0) for a in (.4, 1.1))]
def itp(p): m = re.search(r'\\int_\{(.*?)\}\^\{(.*?)\}(.*?)dx', p.replace(r'\frac{\pi}{2}', 'PI2')); a, b = [math.pi/2 if t == 'PI2' else float(t) for t in m.group(1, 2)]; g = S.lambdify(x, E_(m.group(3)), 'math'); return quad(g, a, b)[0]
def tp1(p, O): I = [so(t)[0] for t in re.findall(r'dx=(-?\d+)', p)]; m = re.search(r'\\left\[(-?\d*)f\(x\)([+-]\d*)g\(x\)', p); h = lambda t: float(t + '1' if t in ('', '+', '-') else t); return kq(p, O, h(m.group(1))*I[0] + h(m.group(2))*I[1])
def tp4(p, O):
    m = re.findall(r'\\int_\{(-?\d+)\}\^\{(-?\d+)\}f\(x\)dx(?:=(-?\d+))?', p); V = {}
    for a, b, c in m[:2]: V[int(a), int(b)] = float(c)
    a, b = int(m[2][0]), int(m[2][1]); pr = {k: 0 for k in {t for q in V for t in q}}; (p0, q0), (p1, q1) = list(V)
    G = {p0: 0.0}; 
    for _ in range(4):
        for (s, t), v in V.items():
            if s in G: G[t] = G[s] + v
            elif t in G: G[s] = G[t] - v
    return kq(p, O, G[b] - G[a])
def tp5(p, O): m = re.search(r'\\int_\{(-?\d+)\}\^\{(-?\d+)\}f\(x\)dx=(-?\d+)', p); a, b, c = map(float, m.groups()); g = re.search(r'\\left\[(\d*)f\(x\)([+-].*?)\\right', p); return kq(p, O, float(g.group(1) or 1)*c + lv(E_(g.group(2)), a, b))
def yy(p): return E_(re.search(r'\$y=(.*?)\$', p).group(1))
def ab(p): return [float(t) for t in re.findall(r'x=(-?\d+)\$', p)][-2:]
def dt4(p, O): f = yy(p); g = E_(re.findall(r'\$y=(.*?)\$', p)[1]); r = sorted(float(t) for t in S.solve(f-g, x)); return kq(p, O, abs(lv(f-g, *r)))
def dt6(p, O): f = yy(p); r = sorted(float(t) for t in S.solve(f, x)); return kq(p, O, abs(lv(f, *r)))
def dt5(p, O): a, b = [float(t) for t in re.findall(r'x=(-?\d+)\$', p)][:2]; e = E_(re.search(r'S\(x\)=(.*?)\$', p).group(1)); return kq(p, O, lv(e, a, b))
def tcan(p, O):
    f = yy(p); out = []; num, den = S.fraction(S.together(f)); cuc = [float(t) for t in S.solve(den, x)]; q, r = S.div(num, den, x)
    for i, o in enumerate(O):
        k, v = o.strip('$').split('=', 1); e = E_(v)
        if 'đứng' in p.split('của đồ thị')[0]: ok = k == 'x' and any(gan(e, c) for c in cuc)
        elif 'ngang' in p.split('của đồ thị')[0]: ok = k == 'y' and gan(S.limit(f, x, S.oo), e)
        else: ok = k == 'y' and S.simplify(q - e) == 0
        if ok: out.append(i)
    return out
def tc5(p, O): f = yy(p); num, den = S.fraction(S.together(f)); c = float(S.solve(den, x)[0]); L = float(S.limit(f, x, S.oo)); return [i for i, o in enumerate(O) if vec(o.strip('$')) == (c, L)]
def khoang(o):
    o = o.strip('$').replace(r'\left', '').replace(r'\right', ''); a, b = o[1:-1].split(';'); g = lambda t: -math.inf if t == r'-\infty' else math.inf if t == r'+\infty' else float(E_(t)); return g(a), g(b), o[0], o[-1]
def ct6(p, O): f = S.lambdify(x, S.diff(yy(p), x)); return [i for i, o in enumerate(O) if all(f(t) < 0 for t in np.linspace(max(khoang(o)[0], -50)+1e-3, min(khoang(o)[1], 50)-1e-3, 400))]
def ct3(p, O): f = S.lambdify(x, ham(p, r'f\^\{\\prime\}\(x\)=')); c = sum(1 for a in np.arange(-20.5, 20) if f(a)*f(a+1) < 0); return kq(p, O, c)
def ct7(p, O):
    f = S.lambdify(x, S.diff(yy(p), x)); c = S.solve(S.fraction(S.together(yy(p)))[1], x)[0]; tang = f(float(c)+1) > 0; return [i for i, o in enumerate(O) if ('mỗi khoảng' in o) and (('đồng biến' in o) == tang) and r'(-\infty;%s)' % c in o]
def mxm(p, O):
    f = S.lambdify(x, yy(p)); 
    if 'infty' in p: a, b = 1e-6, 60
    else: a, b = [float(t) for t in re.search(r'\[(-?\d+);(-?\d+)\]', p).groups()]
    w = f(np.linspace(a, b, 2400001)); return kq(p, O, w.max() if 'lớn nhất' in p else w.min(), 2e-4)
def mpdi(p, O, dk): return [i for i, o in enumerate(O) if dk(mpp(o.strip('$').split('=0')[0]))]
def tm(m, A): return gan(m[0]*A[0]+m[1]*A[1]+m[2]*A[2]+m[3], 0)
def PP(p): return mpp(re.search(r'\(P\)\\colon(.*?)=0', p).group(1))
def pl4(p, O):
    P3 = [diem(p, c) for c in 'ABC']; out = []
    for i, o in enumerate(O):
        l, r = o.strip('$').rsplit('=', 1); m = mpp(l); m = m[:3] + (m[3]-float(r),)
        if all(tm(m, A) for A in P3): out.append(i)
    return out
def dcau(o):
    s = o.strip('$'); l, r = s.rsplit('=', 1); c = []
    for v in 'xyz': m = re.search(r'\(%s([+-]\d+)\)' % v, l); c.append(-float(m.group(1)) if m else 0.0)
    return tuple(c), float(r)
def dg4(p, O):
    e = mpp(re.search(r'colon ?(.*?)=0', p).group(1).replace('x^{2}+y^{2}+z^{2}', '0')); I = tuple(-t/2 for t in e[:3]); R = math.sqrt(dt(I, I)-e[3]); return [i for i, o in enumerate(O) if vec(re.search(r'I(\(.*?\))', o).group(1)) == I and gan(so(o.split('R=')[1])[0], R)]
def dg7(p, O): d = [vec(t) for t in re.findall(r'u_\{\d\}\}=(\(.*?\))', p)]; g = math.degrees(math.acos(abs(dt(*d))/nr(d[0])/nr(d[1]))); return [i for i, o in enumerate(O) if gan(so(o)[0], g, 1e-6)]
LP = dict(A=(0, 0, 0), B=(1, 0, 0), C=(1, 1, 0), D=(0, 1, 0)); LP.update({k+"'": v[:2]+(1,) for k, v in list(LP.items())})
def vv(s, T): a, b = re.findall(r"[A-Z]'?", s); return np.subtract(T[b], T[a])
HH = dict(A=(0, 0, 0), B=(2, .3, 0), D=(.5, 1.7, 0)); HH['C'] = tuple(np.add(HH['B'], HH['D'])); HH.update({k+"'": tuple(np.add(v, (.2, .4, 1.5))) for k, v in list(HH.items())})
def tov(s, T): return sum((-1 if sg == '-' else 1)*vv(w, T) for sg, w in re.findall(r"([+-]?)\\overrightarrow\{([A-Z]'?[A-Z]'?)\}", s))
def vt3(p, O): m = re.search(r"\$(\\overrightarrow.*?)\$", p).group(1); return [i for i, o in enumerate(O) if np.allclose(tov(m, HH), tov(o, HH))]
def vt5(p, O):
    T = dict(A=(0, 0, 0), B=(2, .1, .3), C=(.4, 1.9, -.2), D=(.7, .5, 1.6)); a, b = re.findall(r'của \$([A-D]{2})\$ và \$([A-D]{2})\$', p)[0]; mid = lambda s: np.add(T[s[0]], T[s[1]])/2; MN = mid(b)-mid(a); out = []
    for i, o in enumerate(O):
        r = o.split('=', 1)[1]; k = .5 if 'dfrac{1}{2}' in r else 1
        if np.allclose(k*tov(r, T), MN): out.append(i)
    return out
def vt6(p, O): a, b = [vv(s, LP) for s in re.findall(r"\\overrightarrow\{(.*?)\}", p)[:2]]; g = math.degrees(math.acos(dt(a, b)/nr(a)/nr(b))); return [i for i, o in enumerate(O) if gan(so(o)[0], g)]
def vt7(p, O): a, b = vtp(p, 'a'), vtp(p, 'b'); m = re.search(r'Vectơ \$(-?\d*)\\overrightarrow\{a\}([+-]\d*)\\overrightarrow\{b\}', p); h = lambda t: float(t + '1' if t in ('', '+', '-') else t); w = tuple(h(m.group(1))*s+h(m.group(2))*t for s, t in zip(a, b)); return [i for i, o in enumerate(O) if np.allclose(vec(o.strip('$')), w)]
def tkk(p, O):
    L, f = bang(p); n = sum(f); c = [(a+b)/2 for a, b in L]; m = sum(u*w for u, w in zip(c, f))/n; s2 = sum(w*(u-m)**2 for u, w in zip(c, f))/n; h = p.strip().split('\n')[-1]; assert ('$%d$' % n) in p, 'cỡ mẫu'
    v = {'Khoảng biến': L[-1][1]-L[0][0], 'Tứ phân vị thứ n': tpv(L, f, .25), 'Tứ phân vị thứ b': tpv(L, f, .75), 'Khoảng tứ': tpv(L, f, .75)-tpv(L, f, .25), 'Phương sai': s2, 'Độ lệch': math.sqrt(s2), 'Số trung bình': m}
    k = next(t for t in v if t in h); d = [abs(so(o)[0]-v[k]) for o in O]; j = d.index(min(d)); assert d[j] < (.051 if 'phần mười' in h else .0051 if 'phần trăm' in h else 1e-9), (h, v[k], O); return [j]
def tapml(p, O):
    m = re.search(r'\$(.*?)\$', p).group(1)
    def f(t):
        if 'log' in m and 'bất' not in p and 'y=' in m: b, a = re.search(r'\\log_\{(\d+)\}\\left\((.*?)\\right\)', m).groups(); return float(E_(a).subs(x, t)) > 0
        s = re.search(r'\\(le|ge|gt|lt)(?!f)', m); l, r = m[:s.start()], m[s.end():]
        if 'log' in l:
            b, a = re.search(r'\\log_\{(\d+)\}\((.*?)\)', l).groups(); u = float(E_(a).subs(x, t))
            if u <= 0: return False
            l = math.log(u)/math.log(float(b))
        else: l = float(E_(l).subs(x, t))
        r = float(E_(r)); return dict(le=l <= r+1e-9, ge=l >= r-1e-9, gt=l > r+1e-9, lt=l < r-1e-9)[s.group(1)]
    T = [k/4 for k in range(-120, 121)]; W = [f(t) for t in T]; out = []
    for i, o in enumerate(O):
        ok = lambda t: any((lo < t or (lo == t and k1 == '[')) and (t < hi or (hi == t and k2 == ']')) for lo, hi, k1, k2 in [khoang(z) for z in o.strip('$').split(r'\cup')])
        if [ok(t) for t in T] == W: out.append(i)
    return out
def ptml(p, O):
    m = re.search(r'\$(.*?)\$', p).group(1); l, r = m.split('='); a = [so(o)[0] if 'dfrac' not in o else float(E_(o.split('=')[1])) for o in O]
    if 'log' in l: b, u = re.search(r'\\log_\{(\d+)\}\((.*?)\)', l).groups(); return [i for i, t in enumerate(a) if float(E_(u).subs(x, t)) > 0 and gan(math.log(float(E_(u).subs(x, t)), float(b)), float(r))]
    return [i for i, t in enumerate(a) if gan(E_(l).subs(x, t), float(E_(r)))]
def ml5(p, O):
    b, u = re.search(r'\\log_\{(\d+)\}\\left\((.*?)\\right\)', p).groups(); A, B = 1.7, 2.3; g = lambda s: float(eval(tex(re.sub(r'\\log_\{\d+\}([ab])', lambda m: '*(log%s)' % m.group(1), s)).replace('**(', '**(').replace(')(', ')*(').lstrip('*').replace('+*', '+').replace('-*', '-').replace('**(log', '*(log'), dict(loga=math.log(A, float(b)), logb=math.log(B, float(b)))))
    tr_ = math.log(float(E_(re.sub(r'([ab])', r' \1', u), a=S.Symbol('a'), b=S.Symbol('b')).subs({S.Symbol('a'): A, S.Symbol('b'): B})), float(b)); return [i for i, o in enumerate(O) if gan(g(o.strip('$')), tr_)]
def kh1(p, O): u, d = [so(t)[0] for t in re.search(r'u_\{1\}=(-?\d+)\$ và công sai \$d=(-?\d+)', p).groups()]; k = int(re.findall(r'u_\{(\d+)\}\$ bằng', p)[0]); L = [u]; [L.append(L[-1]+d) for _ in range(k-1)]; return kq(p, O, L[-1])
def kh2(p, O): (i, a), (j, b) = [(int(s), float(t)) for s, t in re.findall(r'u_\{(\d+)\}=(-?\d+)', p)]; return [k for k, o in enumerate(O) if gan(a*float(E_(o))**(j-i), b)]
def kh3(p, O):
    m = re.search(r'\\(sin|cos|tan) x=(.*?)\$', p); f = getattr(math, m.group(1)); r = float(E_(m.group(2))); T = sorted({round(k*math.pi/12, 9) for k in range(-24, 25) if (m.group(1) != 'tan' or k % 12 != 6) and gan(f(k*math.pi/12), r)}); out = []
    for i, o in enumerate(O):
        W = set()
        for a, k in re.findall(r'x=(-?.*?)\+k(2?)\\pi', o): W |= {round(float(E_(a))+n*(2 if k else 1)*math.pi, 9) for n in range(-6, 7)}
        if [round(w, 6) for w in sorted(w for w in W if abs(w) <= 2*math.pi+1e-6)] == [round(w, 6) for w in T]: out.append(i)
    return out
def kh4(p, O):
    T = dict(A=(0, 0, 0), S=(0, 0, 2)); d = re.search(r'Đường thẳng \$([A-D]{2})\$', p).group(1)
    T.update(dict(B=(1, 0, 0), C=(1, 1, 0), D=(0, 1, 0)) if 'hình vuông' in p or 'chữ nhật' in p else dict(B=(1, 0, 0), C=(1, 1.5, 0)))
    if 'chữ nhật' in p: T.update(C=(1, 1.6, 0), D=(0, 1.6, 0))
    if 'đều' in p: T.update(B=(1, 0, 0), C=(.5, .75**.5, 0))
    T.update(M=tuple(np.add(T['B'], T['C'])/2)); return [i for i, o in enumerate(O) if (lambda q: ty(cr(tr(T[q[1]], T[q[0]]), tr(T[q[2]], T[q[0]])), tr(T[d[1]], T[d[0]])))(o.strip('$()'))]
def kh5(p, O): a, b = [so(t)[0] for t in re.findall(r'=([^$]*)\$', p)[:2]]; return kq(p, O, b/a)
def kh6(p, O): m = re.search(r'cạnh \$(.*?)\$', p); a = float(E_(m.group(1))); h = float(E_(re.search(r'SA=(.*?)\$', p).group(1))); return kq(p, O, (a*a if 'vuông' in p else a*a*3**.5/4)*h/3)
def kh7(p, O): a, b, c = [so(t)[0] for t in re.findall(r'=([^$]*)\$', p)[:3]]; return kq(p, O, a*b+(1-a)*c)
def dt1(p, O): a, b = re.search(r'\[(-?\d+);(-?\d+)\]', p).groups(); return [i for i, o in enumerate(O) if r'\int_{%s}^{%s}\left|f(x)-g(x)\right|dx' % (a, b) in o and 'pi' not in o]
def tc4(p, O): c = re.search(r'x\\to\(?(-?\d+)', p).group(1); L = re.search(r'infty\}f\(x\)=(-?\d+)', p).group(1); return [i for i, o in enumerate(O) if '$y=%s$ là tiệm cận ngang' % L in o and '$x=%s$ là tiệm cận đứng' % c in o]
MC = dict(nh1=dsnh, nh2=nh2, nh3=dsnh, nh4=dsnh, nh5=nh5, nh6=dsnh, nh7=nh7, tp1=tp1, tp2=lambda p, O: kq(p, O, (lambda a: a[1]-a[0])([so(t)[0] for t in re.findall(r'F\(-?\d+\)=(-?\d+)', p)])), tp3=lambda p, O: kq(p, O, itp(p)), tp4=tp4, tp5=tp5, tp6=lambda p, O: kq(p, O, itp(p)), tp7=lambda p, O: kq(p, O, itp(p)),
    dt1=dt1, dt2=lambda p, O: kq(p, O, lv(yy(p), *ab(p))), dt3=lambda p, O: kq(p, O, math.pi*lv(yy(p)**2, *ab(p))), dt4=dt4, dt5=dt5, dt6=dt6, dt7=lambda p, O: kq(p, O, math.pi*lv(yy(p)**2, *ab(p))), tc1=tcan, tc2=tcan, tc3=tcan, tc4=tc4, tc5=tc5, tc6=tcan, ct3=ct3, ct6=ct6, ct7=ct7, mx1=mxm, mx4=mxm, mx6=mxm, mx7=mxm,
    pl1=lambda p, O: mpdi(p, O, lambda m: ty(m[:3], vtp(p, 'n')) and tm(m, diem(p, 'M'))), pl2=lambda p, O: [i for i, o in enumerate(O) if ty(vec(o.strip('$').split('=')[1]), PP(p)[:3])], pl3=lambda p, O: mpdi(p, O, lambda m: ty(m[:3], PP(p)[:3]) and tm(m, diem(p, 'A'))), pl4=pl4, pl5=lambda p, O: mpdi(p, O, lambda m: ty(m[:3], tr(diem(p, 'B'), diem(p, 'A'))) and tm(m, diem(p, 'A'))),
    pl6=lambda p, O: kq(p, O, (lambda m, M: abs(dt(m[:3], M)+m[3])/nr(m[:3]))(PP(p), diem(p, 'M'))), pl7=lambda p, O: mpdi(p, O, lambda m: ty(m[:3], tr(diem(p, 'B'), diem(p, 'A'))) and tm(m, np.add(diem(p, 'A'), diem(p, 'B'))/2)),
    dg1=lambda p, O: [i for i, o in enumerate(O) if ty(vec(o.strip('$').split('=')[1]), ptd(p)[1])], dg2=lambda p, O: [i for i, o in enumerate(O) if (lambda d: ty(d[1], tr(diem(p, 'B'), diem(p, 'A'))) and ty(tr(d[0], diem(p, 'A')), d[1]))(ptd(o))], dg3=lambda p, O: [i for i, o in enumerate(O) if (lambda d: ty(d[1], PP(p)[:3]) and ty(tr(d[0], diem(p, 'M')), d[1]))(ptd(o))],
    dg4=dg4, dg5=lambda p, O: [i for i, o in enumerate(O) if dcau(o) == (diem(p, 'I'), round(dt(tr(diem(p, 'M'), diem(p, 'I')), tr(diem(p, 'M'), diem(p, 'I')))))], dg6=lambda p, O: [i for i, o in enumerate(O) if ty(tr(vec(re.search(r'\(.*\)', o).group(0)), ptd(p)[0]), ptd(p)[1])], dg7=dg7,
    vt1=lambda p, O: [i for i, o in enumerate(O) if vec(o.strip('$')) == tr(diem(p, 'B'), diem(p, 'A'))], vt2=lambda p, O: kq(p, O, dt(vtp(p, 'a'), vtp(p, 'b'))), vt3=vt3, vt4=lambda p, O: [i for i, o in enumerate(O) if 'dfrac' not in o and np.allclose(vec(o.strip('$')), np.mean([diem(p, c) for c in 'ABC'], axis=0))], vt5=vt5, vt6=vt6, vt7=vt7,
    tk1=tkk, tk2=tkk, tk3=tkk, tk4=tkk, tk5=tkk, tk6=tkk, tk7=tkk, ml1=ptml, ml2=ptml, ml3=tapml, ml4=tapml, ml5=ml5, ml6=tapml, ml7=tapml, kh1=kh1, kh2=kh2, kh3=kh3, kh4=kh4, kh5=kh5, kh6=kh6, kh7=kh7)

# ---- phần III: tính lại từ các số trong đề bài bằng toạ độ, duyệt, tích phân số
def N(p): return so(re.sub(r'!\[.*?\]\(.*?\)', '', p))
def kcm(A, P3): m = cr(tr(P3[1], P3[0]), tr(P3[2], P3[0])); return abs(dt(m, tr(A, P3[0])))/nr(m)
def kcd(A, B, C, D): m = cr(tr(B, A), tr(D, C)); return abs(dt(m, tr(C, A)))/nr(m)
def hop(a, b, h): return dict(A=(0, 0, 0), B=(a, 0, 0), C=(a, b, 0), D=(0, b, 0), S=(0, 0, h))
def gi(p, k): return float(E_(re.search(r'(?<![A-Z])%s=([^$]*)\$' % k, p).group(1)))
def hk1(p): a = so(re.search(r'cạnh \$(.*?)\$', p).group(1))[0]; T = hop(a, a, gi(p, 'SA')); return kcm(T[re.search(r'từ điểm \$([A-D])\$', p).group(1)], [T[c] for c in 'SBC'])
def hk2(p): a = so(re.search(r'cạnh \$(.*?)\$', p).group(1))[0]; h = gi(p, 'SA'); A, B, C, Q = (0, 0, 0), (a, 0, 0), (a/2, a*.75**.5, 0), (0, 0, h); u, w = cr(tr(B, Q), tr(C, Q)), (0, 0, 1); return math.degrees(math.acos(abs(dt(u, w))/nr(u)))
def hk3(p): a, b, h = gi(p, 'AB'), gi(p, 'AC'), gi(p, "AA'"); return kcd((0, 0, 0), (0, 0, h), (a, 0, 0), (0, b, h))
def hk4(p): a, b, h = N(p)[:3]; return quad(lambda z: (a+(b-a)*z/h)**2, 0, h)[0]
def hk5(p): a, h = N(p)[:2]; m = a/2; return kcd((-m, -m, 0), (m, -m, 0), (0, 0, h), (-m, m, 0))
def hk6(p): return math.degrees(math.atan2(gi(p, 'SA'), math.hypot(gi(p, 'AB'), gi(p, 'AD'))))
def hk7(p): a, b, c = gi(p, 'OA'), gi(p, 'OB'), gi(p, 'OC'); return kcm((0, 0, 0), [(a, 0, 0), (0, b, 0), (0, 0, c)])
def hk8(p):
    a, b, c = gi(p, 'AB'), gi(p, 'AD'), gi(p, "AA'"); best = 9e9
    for u, v, w in itertools.permutations((a, b, c)):       # đi qua một điểm trên cạnh dài u, qua hai mặt u×v rồi u×w
        best = min(best, min(math.hypot(s*u, v)+math.hypot((1-s)*u, w) for s in np.linspace(0, 1, 20001)))
    return best
def hk9(p): a = N(p)[0]; B = np.array([[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]])*a/8**.5; return abs(np.linalg.det(B[1:]-B[0]))/6
def hk10(p): a, b, s = gi(p, 'AB'), gi(p, 'AC'), gi(p, 'SC'); X = np.array([a/2, b/2]); h = math.sqrt(s*s-X@X); return a*b*h/6
def cuc(f, a, b, dau=1): t = np.linspace(a, b, 2000001)[1:-1]; w = dau*f(t); k = int(np.argmax(w)); r = minimize_scalar(lambda z: -dau*f(z), bounds=(t[max(0, k-2)], t[min(len(t)-1, k+2)]), method='bounded', options=dict(xatol=1e-11)); return r.x, f(r.x)
def tu1(p): v = N(p); a, b = (v[0], v[0]) if 'hình vuông cạnh' in p else v[:2]; return cuc(lambda z: (a-2*z)*(b-2*z)*z, 0, min(a, b)/2)[1]/1000
def tu2(p): V = N(p)[0]; return cuc(lambda r: 2*math.pi*r*r+2*V/r, .1, 20, -1)[0]
def tu3(p): c, g, q, i, j = N(p)[:5]; k = max(range(0, 60), key=lambda t: (g+i*t-c)*(q-j*t)); return g+i*k
def tu4(p): a, L, v1, v2 = N(p)[:4]; return cuc(lambda r: r/v1+np.sqrt(a*a+(L-r)**2)/v2, 0, L, -1)[0]
def tu5(p): L = N(p)[0]; m = 3 if 'chia khu đất' in p else 2; return cuc(lambda z: z*(L-m*z), 0, L/m)[1]
def tu6(p): c = N(p)[0]; return cuc(lambda r: 2*r*(c-2*r-math.pi*r)/2+math.pi*r*r/2, 0, c/(2+math.pi))[0]
def tu7(p): f0, v0, c = N(p)[:3]; k = c/v0**3; return cuc(lambda z: (k*z**3+f0)/z, 1, 100, -1)[0]
def tu8(p): S_, d, n_ = N(p)[:3]; return cuc(lambda z: (z+2*n_)*(S_/z+2*d), 1, 200, -1)[1]
def tu9(p): n0, g, i = N(p)[:3]; k = max(range(0, int(n0)+1), key=lambda t: (g+i*t)*(n0-t)); return g+i*k
def tu10(p): V, c1, c2 = N(p)[:3]; return cuc(lambda z: c1*z*z+c2*4*V/z, .2, 20, -1)[1]/1000
def tg1(p): h, w, a, b = N(p)[:4]; return quad(lambda t: h*(1-(2*t/w)**2), -w/2, w/2)[0]-a*b
def tg2(p): k = so(re.search(r'sqrt\{(\d+)x', p).group(1))[0]; L = so(re.search(r'x=(\d+)', p).group(1))[0]; return math.pi*quad(lambda t: k*t, 0, L)[0]
def tg3(p): a = N(p)[0]; return quad(lambda t: (a-t*t/a)**2, 0, a)[0]
def tg4(p): k = N(p)[0]/2; return 4*quad(lambda t: math.sqrt(k*t)-t*t/k, 0, k)[0]
def tg5(p): v0 = N(p)[0]; tre = so(re.search(r'\$(\d+)\$ giây sau', p).group(1))[0] if 'giây sau' in p else 0; a = so(re.search(r'v\(t\)=(\d+)t', p).group(1))[0]; t = brentq(lambda t: a*t*t/2-v0*(t+tre), .5, 100); return a*t*t/2
def tg6(p): c = so(re.search(r'r\(t\)=(\d+)', p).group(1))[0]; T = math.sqrt(c/3); return quad(lambda t: c-3*t*t, 0, T)[0]
def tg7(p): q = so(re.search(r'x\^\{3\}-(\d+)x', p).group(1))[0]; r = math.sqrt(q); return quad(lambda t: abs(t**3-q*t), -r, r, points=[0])[0]
def tg8(p): R, H = N(p)[:2]; y = N(p)[2] if 'Mực nước' in p else H; return math.pi*quad(lambda t: R*R*t/H, 0, y)[0]
def tg9(p): cao, z1 = N(p)[:2]; r2 = so(re.search(r'R\^\{2\}=(\d+)', p).group(1))[0]; q = so(re.search(r'x\^\{2\}\}\{(\d+)\}', p).group(1))[0]; return math.pi*quad(lambda t: r2*(1+t*t/q), -z1, cao-z1)[0]
def tg10(p): c = so(re.search(r'y=(\d+)-x', p).group(1))[0]; r = math.sqrt(c/2); g = so(re.search(r'là \$(\d+)\$ nghìn', p).group(1))[0]; return quad(lambda t: c-2*t*t, -r, r)[0]*g/1000
def tk1(p): R = so(re.search(r'bán kính \$(\d+)', p).group(1))[0]; A, w = diem(p, 'A'), vtp(p, 'v'); r = np.roots([dt(w, w), 2*dt(A, w), dt(A, A)-R*R]); return abs(r[0]-r[1])
def tk2(p): A, B = diem(p, 'A'), diem(p, 'B'); u1, u2 = [vec(t) for t in re.findall(r'u_\{\d\}\}=(\(.*?\))', p)]; return min(nr([B[i]-A[i]+(u2[i]-u1[i])*t for i in range(3)]) for t in np.arange(0, 40, .001))
def tk3(p):
    A, B = np.array(diem(p, 'A')), np.array(diem(p, 'B')); m = np.array(PP(p)) if '(P)' in p else np.array([0, 0, 1, 0.]); q = m[:3]; Ph = lambda X: X-(X@q+m[3])/(q@q)*q; A0, B0 = Ph(A), Ph(B); assert (A@q+m[3])*(B@q+m[3]) > 0
    return min(np.linalg.norm(A-(A0+s*(B0-A0)))+np.linalg.norm(B-(A0+s*(B0-A0))) for s in np.linspace(0, 1, 200001))
def tk4(p): A = np.array(diem(p, 'A')); M, u = map(np.array, ptd(p)); return sum(M+((A-M)@u)/(u@u)*u)
def tk5(p):
    M = diem(p, 'M'); f = lambda a, b: a*b*(M[2]/(1-M[0]/a-M[1]/b))/6; a, b = np.meshgrid(np.linspace(M[0]*1.05, M[0]*9, 1600), np.linspace(M[1]*1.05, M[1]*9, 1600)); g = 1-M[0]/a-M[1]/b; w = np.where(g > 1e-6, a*b*M[2]/np.where(g > 1e-6, g, 1)/6, 9e9); return round(float(w.min()), 3)
def tk6(p): T = {c: np.array(diem(p, c)) for c in 'ABCDEF'}; u, w = np.cross(T['B']-T['A'], T['E']-T['A']), np.cross(T['D']-T['C'], T['E']-T['C']); assert abs(np.dot(u, T['F']-T['A'])) < 1e-9 > abs(np.dot(w, T['F']-T['C'])); return math.degrees(math.acos(abs(u@w)/np.linalg.norm(u)/np.linalg.norm(w)))
def tk7(p):
    Q = [diem(p, c) for c in 'ABCD']; r = [gi(p, 'M'+c) for c in 'ABCD']; R_ = range(-12, 13); S_ = [M for M in itertools.product(R_, R_, R_) if all(gan(nr(tr(M, q)), k) for q, k in zip(Q, r))]; assert len(S_) == 1; a, b, c = S_[0]; return a+b+c if 'a+b+c' in p else a-2*b+c
def tk8(p): c, *d = N(p)[:4]; r = [z for z in range(1, 200) if sum((t-z)**2 for t in d) == z*z and ((z < c) == ('nhỏ hơn' in p))]; assert len(r) == 1; return r[0]*(2 if 'có đường kính bằng' in p else 1)
def tk9(p): A, B = diem(p, 'A'), diem(p, 'B'); u, w = [vec(t) for t in re.findall(r'u_\{\d\}\}=(\(.*?\))', p)]; return kcd(A, tuple(np.add(A, u)), B, tuple(np.add(B, w)))
def tk10(p): W, L, h = N(p)[:3]; m = 3 if 'ba sợi' in p else 4; r = math.sqrt(L*L-h*h); V = np.array([[r*math.cos(2*math.pi*k/m), r*math.sin(2*math.pi*k/m), h] for k in range(m)])/L; T = W/V[:, 2].sum(); assert np.allclose((V*T).sum(0), [0, 0, W]); return T
def ps1(p): a, b, c = [t/100 for t in N(p)[:3]]; n1, n2 = a*b, (1-a)*c; return (n1 if 'do lò A nướng là' in p.split('Xác suất')[1] else n2)/(n1+n2)
def ps2(p):
    a, b, c, d = map(int, N(p)[:4]); k = 2 if 'hai chiếc' in p else 1; t = 0
    for z in range(1, 7): h = [1]*a+[0]*b if z >= 5 else [1]*c+[0]*d; L = list(itertools.combinations(h, k)); t += F(sum(all(s) for s in L), len(L))/6
    return t
def ps3(p): a, b, k = map(int, N(p)[:3]); L = [sum(s) for s in itertools.combinations([1]*a+[0]*b, k)]; c = sum(0 < s < k for s in L); return F(c, len(L)) if 'Xác suất' in p else c
def ps4(p):
    if 'Toán' in p: return sum(1 for s in itertools.permutations(range(7)) if max(s.index(i) for i in range(3))-min(s.index(i) for i in range(3)) == 2)
    return sum(1 for s in itertools.permutations(range(7)) if all(abs(s.index(i)-s.index(j)) > 1 for i in range(4, 7) for j in range(4, i)))
def ps5(p): a, b = map(int, N(p)[:2]); L = [s for s in itertools.permutations([1]*a+[0]*b, 2)] if False else [(i < a, j < a) for i in range(a+b) for j in range(a+b) if i != j]; B = [s for s in L if s[1]]; c = 'cũng là' in p; return F(sum(s[0] == c for s in B), len(B))
def ps6(p):
    a = [F(str(t)) for t in N(p)[:3]]; T = B = 0
    for s in itertools.product((0, 1), repeat=3):
        w = 1
        for u, t in zip(s, a): w *= t if u else 1-t
        if any(s): B += w; T += w*s[0]
    return T/B if 'Biết' in p else B
def ps7(p): k, q = int(N(p)[0]), N(p)[1]; m = int(N(p)[2]); return sum((lambda c: q**c*(1-q)**(k-c))(sum(s)) for s in itertools.product((0, 1), repeat=k) if (sum(s) >= m if 'ít nhất' in p else sum(s) == m))
def ps8(p): D = [int(t) for t in re.search(r'\\\{(.*?)\\\}', p).group(1).split(';')]; return sum(1 for s in itertools.permutations(D, 3) if (100*s[0]+10*s[1]+s[2]) % 3 == 0)
def ps9(p):
    m, k, a, b = map(int, re.search(r'gồm (\d+) ô ngang và (\d+) ô dọc.*?cách A (\d+) ô ngang và (\d+) ô dọc', p).groups()); c = t = 0
    for s in itertools.combinations(range(m+k), k):
        z = [(sum(1 for i in range(n) if i not in s), sum(1 for i in range(n) if i in s)) for n in range(m+k+1)]; q = (a, b) in z; c += q; t += 1
    return c if 'ghé qua' in p else t-c
def ps10(p):
    if '8$ đội' in p: L = list(itertools.combinations(range(8), 4)); return F(sum((0 in s) == (1 in s) for s in L), len(L))
    c = t = 0
    for a in itertools.combinations(range(9), 3):
        R_ = [i for i in range(9) if i not in a]
        for b in itertools.combinations(R_, 3): d = [i for i in R_ if i not in b]; t += 1; c += all(sum(i < 3 for i in g) == 1 for g in (a, b, d))
    return F(c, t)
def th1(p):
    a, r, m = N(p)[:3]; s = 0
    for _ in range(int(m)): s = (s+a)*(1+r/100)
    return s
def th2(p): return brentq(lambda t: 160*.5**(t/5)-30, 0, 100) if 'cà phê' in p else brentq(lambda t: 500*2**(t/20)-100000, 0, 1000)
def th3(p): a, b = [so(t)[0] for t in (re.search(r'là \$(\d+)\$ dB, còn trong giờ học là \$(\d+)\$', p) or re.search(r'lần lượt là \$(.*?)\$ và \$(.*?)\$', p)).groups()]; return 10**((a-b)/(10 if 'dB' in p else 1))
def th4(p):
    v = [int(t) for t in N(p)]; best = 0
    if 'túi' in p: a1, a2, c, b1, b2, d, M1, M2 = v[:8]
    else: M1, M2, a1, a2, c, b1, b2, d = v[:8]
    return max(c*i+d*j for i in range(M1+1) for j in range(M1+1) if a1*i+b1*j <= M1 and a2*i+b2*j <= M2)
def th5(p):
    H = [r.split('|')[2:6] for r in p.split('\n') if re.match(r'\| \$[A-D]\$ \|', r)]; g = [[int(so(c)[0]) if so(c) else 0 for c in r] for r in H]; assert all(g[i][j] == g[j][i] for i in range(4) for j in range(4)); return min(g[0][a]+g[a][b]+g[b][c]+g[c][0] for a, b, c in itertools.permutations((1, 2, 3)))
def th6(p): v = N(p); return sum(v[1]+v[2]*i for i in range(int(v[0]))) if 'ghế' in p else sum(v[0]+v[1]*i for i in range(int(v[2])))/1000
def th7(p): t = np.linspace(0, 24, 2400001); h, m = (3*np.sin(np.pi*t/6)+8, 9.5) if 'cảng' in p else (2*np.cos(np.pi*t/12)+5, 4); return round(float((h >= m-1e-9).mean()*24), 3)
def th8(p):
    h = N(p)[0]; q = float(E_(re.search(r'\\dfrac\{\d+\}\{\d+\}', p).group(0))); s = h
    for _ in range(400): h *= q; s += 2*h
    return s
def th9(p):
    a = N(p)[0]; s = 0
    if 'hình vuông' in p:
        for _ in range(200): s += a*a; a = a/2**.5
    else:
        for _ in range(200): s += 3*a; a /= 2
    return s
def th10(p):
    if 'thang' in p: L, v, x0 = N(p)[:3]; f = lambda t: math.sqrt(L*L-(x0+v*t)**2); return -(f(1e-5)-f(-1e-5))/2e-5
    H, R, Q, h = N(p)[:4]; f = lambda t: ((math.pi*(R/H)**2*h**3/3+Q*t)*3/math.pi/(R/H)**2)**(1/3); return (f(1e-5)-f(-1e-5))/2e-5
SA = {k: v for k, v in globals().items() if re.fullmatch(r'(hk|tu|tg|tk|ps|th)\d+', k) and callable(v)}


if __name__ == '__main__':
    D = json.load(open(sys.argv[1], encoding='utf-8')); de = {(d['slug'].split('-so-')[1].split('-')[0], q['sourceNumber']): q for d in json.load(open(sys.argv[1].replace('dich', 'de'), encoding='utf-8')) for q in d['questions']}
    ok = ok3 = sai = 0; bo = set()
    for q in D:
        k = q['khuon'].split('.'); a = de[str(q['so']), q['cau']]['answer']
        if q['cau'].startswith('I.'):
            f = MC.get(k[1])
            if not f: bo.add(k[1]); continue
            try: r = f(q['prompt'][0], [o[0] for o in q['options']])
            except Exception as e: print('LỖI', k, type(e).__name__, str(e)[:150]); sai += 1; continue
            if r == ['ABCD'.index(a)]: ok += 1
            else: sai += 1; print('SAI?', q['so'], q['cau'], k, a, r, q['prompt'][0][:160], [o[0] for o in q['options']])
        if q['cau'].startswith('III.'):
            try: r = float(SA[k[1]](q['prompt'][0]))
            except Exception as e: print('LỖI', k, type(e).__name__, str(e)[:200]); sai += 1; continue
            v = float(a.replace(',', '.')); tp = len(a.split(',')[1]) if ',' in a else 0; P = q['prompt'][0]; m = 0 if 'hàng đơn vị' in P else 1 if 'phần mười' in P else 2 if 'phần trăm' in P else None
            dung = abs(r-v) < 1e-3*max(1, abs(v)*.01) if m is None else abs(math.floor(r*10**m+.5+1e-7)/10**m-v) < 1e-9
            if dung: ok3 += 1
            else: sai += 1; print('SAI?', q['so'], q['cau'], k, a, r, P[:200])
    print('phần III: đúng', ok3)
    print('phần I: đúng', ok, 'cần xem', sai, 'chưa kiểm bằng máy', sorted(bo))
