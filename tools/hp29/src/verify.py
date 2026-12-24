"""Kiểm đáp số độc lập: đọc lại chính chữ in trong đề, tính lại bằng SymPy hoặc tính số, so với đáp án in ra.

    python3 verify.py            → phải in "Không phát hiện lỗi."
    python3 verify.py --claims   → in thêm các câu lí thuyết (đọc soát bằng mắt)
"""
import copy
import itertools
import math
import os
import re
import sys
from decimal import Decimal as D

import sympy as sp

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.join(HERE, '..', '..', 'hcm22', 'src')]
import importlib.util                                  # noqa: E402
_s = importlib.util.spec_from_file_location('hcm_verify', os.path.join(HERE, '..', '..', 'hcm22', 'src', 'verify.py'))
V = importlib.util.module_from_spec(_s)
_s.loader.exec_module(V)
from build import paper                                # noqa: E402

x, y = V.x, sp.Symbol('y', real=True)
errors, claims = [], set()


def err(w, m):
    errors.append(f'{w}: {m}')


def ex(s, **loc):
    s = s.strip().rstrip('.').replace('\u20d7', '').replace('°', '*deg')
    s = re.sub(r'∛\(', 'cbrt(', s)
    s = re.sub(r'∛(\d+(?:,\d+)?)', r'cbrt(\1)', s)
    s = re.sub(r'√([a-z])', r'√(\1)', s)
    s = re.sub(r'(\d)π', r'\1*Pi_', s).replace('π', 'Pi_')
    s = re.sub(r'\|([^|]+)\|', r'Abs(\1)', s)
    s = re.sub(r'(sin|cos|tan|cot) (\d+\*deg)', r'\1(\2)', s)
    return V.ex(s, {'y': y, 'cbrt': lambda z: sp.real_root(z, 3), 'deg': sp.pi / 180, 'Pi_': sp.pi, 'Abs': sp.Abs, **loc})


def val(s, **loc):
    return float(sp.N(ex(re.sub(r' ?(km/h|cm|km|m³|m|g|°)$', '', s.strip().rstrip('.')), **loc)))


def near(a, b, tol=1e-9):
    return abs(float(a) - float(b)) <= tol * max(1, abs(float(b)))


def unique(w, q, good):
    hits = []
    for l, o in zip('ABCD', q['options']):
        try:
            if good(o):
                hits.append(l)
        except Exception:
            pass
    if hits != [q['answer']]:
        err(w, f'máy {hits}, đề ghi {q["answer"]} · {q["text"][:70]} · {q["options"]}')
    if len(set(q['options'])) != 4:
        err(w, 'trùng phương án')


def nums(s):
    return [float(z.replace('\u00a0', '').replace('−', '-').replace(',', '.')) for z in re.findall(r'(?<![\w₀-₉])−?\d+(?:\u00a0\d{3})*(?:,\d+)?', s)]


def truths(w, q, facts):
    for i, (a, b) in enumerate(zip(q['truths'], facts)):
        if a != bool(b):
            err(w, f'ý {"abcd"[i]}: đề ghi {"Đ" if a else "S"}, máy {"Đ" if b else "S"} · {q["text"][:60]} · {q["statements"][i]}')


def systems(s):
    out = []
    for g in re.findall(r'<sys>(.*?)</sys>', s):
        out.append([sp.Eq(*[ex(z) for z in e.split('=')]) for e in g.split('|')])
    return out


def pair(o):
    a, b = o.strip('()').split(';')
    return val(a), val(b)


rad = math.radians


def rnd(v, dp=0):
    return round(v + 1e-9, dp)


def stated(s, dp=None):
    """The number a statement claims: the last one before its unit or the rounding note."""
    s = re.sub(r'\(làm tròn.*?\)', '', s)
    return nums(s)[-1]


# ------------------------------------------------------------------ lớp 9
def nine_mc(w, q):
    c, T, t = q['check'], q['check']['t'], q['text']
    O = lambda f: unique(w, q, f)
    if T == 'root2':
        n = nums(t)[-1]; O(lambda o: 'và' not in o and near(val(o), math.sqrt(n)))
    elif T == 'root3':
        n = nums(t)[-1]; O(lambda o: 'và' not in o and near(val(o) ** 3, n))
    elif T == 'roots2':
        n = nums(t)[-1]; O(lambda o: ' và ' in o and sorted(near(val(z) ** 2, n) for z in o.split(' và ')) == [True, True] and val(o.split(' và ')[0]) == -val(o.split(' và ')[1]))
    elif T == 'value':
        if 'unit' in c:
            v = c['val']; r = nums(t)[-1]; O(lambda o: near(val(o), 2 * r if 'Dây lớn nhất' in t else r)); return
        m = re.search(r'biểu thức (.*?)(?: tại x = (\S+))? (?:bằng|được kết quả là|ta được)$', t)
        e = ex(m.group(1))
        if m.group(2):
            e = e.subs(x, sp.nsimplify(val(m.group(2))))
        v = float(sp.N(e)); O(lambda o: near(val(o), v, 1e-9))
    elif T in ('abs', 'abs2'):
        a = sp.Symbol('a', real=True)
        if T == 'abs':
            k = nums(t)[0]; f = ex(re.search(r'biểu thức (.*) được', t).group(1)); pts = [k - .7, k - 3.1, k - 11]
            O(lambda o: all(near(sp.N(ex(o).subs(x, p)), sp.N(f.subs(x, p))) for p in pts))
        else:
            f = ex(re.search(r'biểu thức (.*) được', t).group(1), a=a)
            O(lambda o: all(near(sp.N(ex(o, a=a).subs(a, p)), sp.N(f.subs(a, p))) for p in (-.7, -3.1, -11)))
    elif T in ('dom', 'domden'):
        e = re.search(r'(?:căn thức|Biểu thức) (.*?) (?:là|xác)', t).group(1)
        inner = ex(re.search(r'√\((.*)\)', e).group(1))
        ok = lambda p: float(inner.subs(x, p)) > 0 or (T == 'dom' and float(inner.subs(x, p)) == 0)
        grid = [sp.Rational(k, 2) for k in range(-60, 61)]
        rel = {'≥': lambda a, b: a >= b, '≤': lambda a, b: a <= b, '>': lambda a, b: a > b, '<': lambda a, b: a < b, '≠': lambda a, b: a != b}
        def good(o):
            r, k = re.match(r'x (.) (.*)', o).groups()
            return all(rel[r](p, sp.nsimplify(val(k))) == ok(p) for p in grid)
        O(good)
    elif T == 'domval':
        k = nums(t)[0]; O(lambda o: k - val(o) >= 0)
    elif T == 'coef':
        l, r = re.search(r'Phương trình (.*) = (\S+) là', t).groups(); e = sp.Poly(ex(l), x, y)
        O(lambda o: [val(z) for z in o.split(';')] == [float(e.coeff_monomial(x)), float(e.coeff_monomial(y)), val(r)])
    elif T == 'syspair':
        S = systems(t)[0]; O(lambda o: all(bool(sp.simplify(e.lhs.subs({x: sp.nsimplify(pair(o)[0]), y: sp.nsimplify(pair(o)[1])}) - e.rhs) == 0) for e in S))
        if sp.det(sp.Matrix([[sp.diff(e.lhs, x), sp.diff(e.lhs, y)] for e in S])) == 0: err(w, 'hệ suy biến')
    elif T == 'pairsys':
        p = pair(re.search(r'\(.*?\)', t).group(0)); O(lambda o: all(near(sp.N(e.lhs.subs({x: p[0], y: p[1]})), sp.N(e.rhs)) for e in systems(o)[0]))
    elif T == 'sysval':
        s = sp.solve(systems(t)[0], [x, y], dict=True)[0]
        name = re.search(r'biểu thức (.*) bằng', t).group(1).replace('x₀', 'x').replace('y₀', 'y')
        v = ex(name).subs(s); O(lambda o: near(val(o), v))
    elif T == 'ineq':
        up = 'a > b' in t.split('.')[0]
        import random
        rg = random.Random(5); pts = [(rg.uniform(-9, 9), rg.uniform(-9, 9)) for _ in range(300)]
        pts = [(max(p), min(p)) if up else (min(p), max(p)) for p in pts]
        a, b = sp.symbols('a b')
        def holds(o):
            r = '<' if '<' in o else '>'
            l, rr = [sp.lambdify((a, b), ex(z, a=a, b=b)) for z in o.split(r)]
            return all((l(*p) < rr(*p)) == (r == '<') for p in pts)
        O(lambda o: holds(o) != bool(c.get('wrongone')))
    elif T == 'ineqsol':
        l = ex(re.search(r'bất phương trình (.*) < 0', t).group(1)); grid = [sp.Rational(k, 2) for k in range(-40, 41)]
        rel = {'≥': lambda a, b: a >= b, '≤': lambda a, b: a <= b, '>': lambda a, b: a > b, '<': lambda a, b: a < b}
        O(lambda o: all(rel[o[2]](p, sp.nsimplify(val(o[4:]))) == (l.subs(x, p) < 0) for p in grid))
    elif T == 'ineqval':
        l = ex(re.search(r'bất phương trình (.*) > 0', t).group(1)); O(lambda o: l.subs(x, sp.nsimplify(val(o))) > 0)
    elif T == 'trig':
        p, qq, r = nums(t)[:3]; f = re.search(r'Giá trị của (\S+) B', t).group(1)
        if abs(p * p + qq * qq - r * r) > 1e-9: err(w, 'không vuông')
        B = math.atan2(qq, p); v = {'sin': math.sin(B), 'cos': math.cos(B), 'tan': math.tan(B), 'cot': 1 / math.tan(B)}[f]
        O(lambda o: near(val(o), v))
    elif T == 'trigeq':
        O(lambda o: near(sp.N(ex(o.split('=')[0])), sp.N(ex(o.split('=')[1]))))
    elif T == 'rel':
        B = 0.61; BC = 7.0; L = dict(AB=BC * math.cos(B), AC=BC * math.sin(B), BC=BC); C = math.pi / 2 - B
        def g(o):
            l, r = o.split(' = '); side, tr = r.split(' · '); f, a = tr.split()
            z = {'B': B, 'C': C}[a]; return near(L[l], L[side] * {'sin': math.sin(z), 'cos': math.cos(z), 'tan': math.tan(z), 'cot': 1 / math.tan(z)}[f])
        O(g)
    elif T == 'trigval':
        v = sp.N(ex(re.search(r'biểu thức (.*) bằng', t).group(1))); O(lambda o: near(val(o), v))
    elif T == 'trigside':
        L, b = nums(t)[:2]; v = L * (math.sin(rad(b)) if 'cạnh AC' in t else math.cos(rad(b))); O(lambda o: near(val(o), v))
    elif T == 'pos':
        n = nums(t); R = n[0] / (2 if 'đường kính' in t else 1); d = n[1]
        O(lambda o: ('ngoài' in o and d > R) or ('nằm trong' in o and d < R) or ('nằm trên' in o and d == R) or ('trùng' in o and d == 0))
    elif T == 'rect':
        a, b = nums(t)[:2]; O(lambda o: near(val(o), math.hypot(a, b) / 2))
    elif T in ('two', 'cnt'):
        R, r, d = nums(t)[:3]; k = 'cắt nhau' if abs(R - r) < d < R + r else 'tiếp xúc ngoài' if d == R + r else 'tiếp xúc trong' if d == abs(R - r) else 'ở ngoài nhau' if d > R + r else 'đựng'
        O((lambda o: k in o) if T == 'two' else (lambda o: int(o) == {'cắt nhau': 2, 'tiếp xúc ngoài': 1, 'tiếp xúc trong': 1}.get(k, 0)))
    elif T == 'tan':
        R, om = nums(t)[:2]; O(lambda o: near(val(o), math.sqrt(om * om - R * R)))
    elif T == 'aob':
        O(lambda o: near(val(o), 180 - nums(t)[0]))
    elif T == 'linecnt':
        R, d = nums(t)[:2]; O(lambda o: int(o) == (2 if d < R else 1 if d == R else 0))
    elif T == 'claim':
        claims.add((q['text'], q['options']['ABCD'.index(q['answer'])], tuple(sorted(q['options']))))
    else:
        err(w, 'chưa có bộ kiểm ' + T)


def nine_tf(w, q):
    T, t, S = q['check']['t'], q['text'], [z[3:] for z in q['statements']]
    n = nums(t)
    X, Y = sp.symbols('X Y')
    if T in ('rad1', 'rad2'):
        e = ex(t.split(' = ', 1)[1]); f = sp.lambdify(x, e, 'math')
        def F_(z):
            try: return f(z)
            except (ZeroDivisionError, ValueError): return None
        a2 = [k for k in range(0, 40) if F_(k) is None]
        if len(a2) != 1: err(w, f'điểm loại trừ {a2}')
        a2 = a2[0]
        A = 'x ≥ 0' in S[0] and f'x ≠ {a2}' in S[0]
        g = sp.lambdify(x, ex(S[1].split(' = ', 1)[1]), 'math')
        B = all(near(g(z), f(z), 1e-7) for z in (2.3, 5.7, 13.1, 30.9))
        x0 = nums(S[2])[0]; C = near(F_(x0), nums(S[2])[-1], 1e-7)
        s = S[3]
        grid = [k / 50 for k in range(0, 40000) if abs(k / 50 - a2) > 1e-9]
        vals = [f(z) for z in grid]
        if 'lớn nhất' in s:
            D_ = near(max(vals), nums(s)[-1], 1e-9)
        elif 'với mọi' in s:
            k = nums(s)[0]; D_ = all((v > k) if '>' in s else (v < k) for v in vals)
        elif 'Có đúng' in s:
            cnt = sum(1 for k in range(0, 5000) if k != a2 and abs(f(k) - round(f(k))) < 1e-9)
            D_ = cnt == nums(s)[0]
        else:
            b = nums(s)[-1]; same = all((v < 0) == (z < b) for z, v in zip(grid, vals)); D_ = same and '0 ≤ x' in s
        return truths(w, q, [A, B, C, D_])
    if T == 'ticket':
        N, pa, pb, tot = n[:4]; s = sp.solve([X + Y - N, pa * X + pb * Y - tot], [X, Y]); a, b = float(s[X]), float(s[Y])
        c1, c2, r2 = nums(S[1])
        return truths(w, q, [nums(S[0])[-1] == N, near(c1, pa) and near(c2, pb) and near(r2, tot), nums(S[2])[0] == a, near(nums(S[3])[-1], pa * a - pb * b)])
    if T == 'boat':
        L, t1, t2 = n[:3]; s = sp.solve([(X + Y) * t1 - L, (X - Y) * t2 - L], [X, Y]); a, b = float(s[X]), float(s[Y])
        return truths(w, q, ['x + y' in S[0], near(nums(S[1])[0], a - b), near(nums(S[2])[0], a), near(nums(S[3])[-1], L / b)])
    if T == 'team':
        N, a, b, M_ = n[0], n[1], n[2], n[3]; s = sp.solve([X + Y - N, X * (1 + a / 100) + Y * (1 + b / 100) - M_], [X, Y]); u, v = float(s[X]), float(s[Y])
        c1, c2, r2 = nums(S[1])
        return truths(w, q, [nums(S[0])[-1] == N, near(c1, 1 + a / 100) and near(c2, 1 + b / 100) and near(r2, M_), near(nums(S[2])[-1], u, 1e-6), near(nums(S[3])[-1], v * (1 + b / 100), 1e-6)])
    if T == 'mix':
        p, r, tot, cc = n[:4]; s = sp.solve([X + Y - tot, X * p + Y * r - tot * cc], [X, Y]); u, v = float(s[X]), float(s[Y])
        c1, c2, r2 = nums(S[1])
        return truths(w, q, [nums(S[0])[-1] == tot, near(c1, p / 100) and near(c2, r / 100) and near(r2, tot * cc / 100), near(nums(S[2])[0], u, 1e-6), near(nums(S[3])[-1], v * r / 100, 1e-6)])
    if T == 'sale':
        N, a, b, M_ = n[:4]; s = sp.solve([X + Y - N, X * (1 - a / 100) + Y * (1 - b / 100) - M_], [X, Y]); u, v = float(s[X]), float(s[Y])
        return truths(w, q, [nums(S[0])[-1] == N, near(nums(S[1])[0], 1 - a / 100), near(nums(S[2])[-1], v, 1e-6), near(nums(S[3])[-1], N - M_)])
    if T == 'light':
        h, a, b = n[:3]; d1, d2 = h * math.cos(rad(a)) / math.sin(rad(a)), h * math.cos(rad(b)) / math.sin(rad(b))
        return truths(w, q, ['cot' in S[0], stated(S[1]) == rnd(d1), stated(S[2]) == rnd(d2), stated(S[3]) == rnd(d1 - d2)])
    if T == 'alt':
        a, b = n[:2]; c = math.hypot(a, b); B = math.degrees(math.asin(b / c))
        f, v = re.match(r'(tan|cot) B = (.*)\.', S[1]).groups()
        return truths(w, q, [near(nums(S[0])[-1], c), near(val(v), b / a if f == 'tan' else a / b), nums(S[2])[-1] == rnd(B), near(nums(S[3])[-1], a * b / c)])
    if T == 'ladder':
        L, a = n[:2]; h, d = L * math.sin(rad(a)), L * math.cos(rad(a)); e = nums(S[3])[0]
        a2 = math.degrees(math.acos((d + e) / L))
        return truths(w, q, ['sin' in S[0], stated(S[1]) == rnd(h, 2), stated(S[2]) == rnd(d, 2), stated(S[3]) == rnd(a2)])
    if T == 'plane':
        s, a, m = n[:3]; L = s * m / 60
        return truths(w, q, [near(nums(S[0])[-1], L), 'sin' in S[1], stated(S[2]) == rnd(L * math.sin(rad(a)), 1), stated(S[3]) == rnd(L * math.cos(rad(a)), 1)])
    if T == 'tangents':
        R, om = n[:2]; ma = math.sqrt(om * om - R * R); hx = R * R / om; ab = 2 * math.sqrt(R * R - hx * hx)
        return truths(w, q, ['tại A' in S[0], near(nums(S[1])[-1], ma), 'trung trực' in S[2] or near(hx, om / 2), near(nums(S[3])[-1], ab)])
    if T == 'double':
        R, om = n[:2]; aom = math.degrees(math.acos(R / om)); ma = math.sqrt(om * om - R * R); amb = 2 * math.degrees(math.asin(R / om))
        return truths(w, q, [near(nums(S[0])[-1], aom), near(val(re.search(r'= (.*) cm', S[1]).group(1)), ma), near(amb, 60) if 'đều' in S[2] else near(amb, 90), near(val(re.search(r'bằng (.*) cm', S[3]).group(1)), 2 * aom / 180 * math.pi * R)])
    if T == 'twoc':
        R, r, d = n[:3]; cut = abs(R - r) < d < R + r; u = (d * d + R * R - r * r) / (2 * d); h = math.sqrt(R * R - u * u); A = (u, h)
        perp = abs(A[0] * (A[0] - d) + A[1] * A[1]) < 1e-9
        return truths(w, q, [cut if 'cắt nhau' in S[0] else near(d, R + r), 'trung trực' in S[1], perp == ('là tiếp tuyến' in S[2]), near(nums(S[3])[-1], 2 * h)])
    if T == 'chord':
        R, oh = n[0] / 2, n[1]; h = math.sqrt(R * R - oh * oh)
        return truths(w, q, [(2 * h < 2 * R) == ('ngắn hơn' in S[0]), 'của CD' in S[1] or near(oh, R / 2), near(nums(S[2])[-1], 2 * h), 'tại C' in S[3]])
    err(w, 'chưa có bộ kiểm ' + T)


def nine_sa(w, q):
    T, t = q['check']['t'], q['text']; a = float(V.num_of(q['answer'])); n = nums(re.sub(r'<sys>.*?</sys>', '', t))
    if T == 'sys':
        s = [z for z in sp.solve(systems(t)[0], [x, y], dict=True)]
        name = re.search(r'Tính (.*)\.$', t).group(1).replace('x₀', 'x').replace('y₀', 'y'); v = ex(name).subs(s[0])
        if len(s) != 1: err(w, 'nhiều nghiệm')
    elif T == 'count':
        l, r = re.search(r'phương trình (.*) có bao', t).group(1).split('<'); l, r = ex(l), ex(r); v = sum(1 for k in range(1, 400) if l.subs(x, k) < r.subs(x, k))
    elif T == 'quiz':
        N, pos, neg, need = int(n[0]), n[1], n[2], n[3]; v = min(k for k in range(N + 1) if pos * k - neg * (N - k) >= need)
    elif T == 'taxi':
        f, p, have = n[:3]; v = max(k for k in range(1, 200) if f + p * (k - 1) <= have)
    elif T == 'bigint':
        l, r = re.search(r'phương trình (.*)\.$', t).group(1).split('≤'); l, r = ex(l), ex(r); v = max(k for k in range(-200, 400) if l.subs(x, k) <= r)
        if not (l.subs(x, v + 1) > r): err(w, 'chiều bất phương trình')
    elif T == 'lift':
        cap, b, m = n[:3]; v = max(k for k in range(500) if b * k + m <= cap)
    elif T == 'expr':
        v = sp.N(ex(re.search(r'biểu thức (.*)\.$', t).group(1)))
    elif T == 'solve':
        l, r = re.search(r'biết (.*)\.$', t).group(1).split('='); f = sp.lambdify(x, ex(l) - ex(r), 'math'); v = next(k / 4 for k in range(1, 4000) if abs(f(k / 4)) < 1e-9)
    elif T == 'cube':
        v = n[0] ** (1 / 3)
    elif T == 'horizon':
        v = rnd(3.57 * math.sqrt(n[-1]), 1)
    elif T == 'rat':
        l, r = re.search(r'phương trình (.*)\.$', t).group(1).split(' = '); s = V.solve_text_eq(f'{l}={r}'); v = list(s)[0]
        if len(s) != 1: err(w, f'nghiệm {s}')
    elif T == 'boat2':
        s1_, s2_, z = n[:3]; v = sp.solve(s1_ / (X_ + z) - s2_ / (X_ - z), X_)[0]
    elif T == 'rate':
        p, r, e = n[:3]; v = sp.solve(p / (X_ + e) - r / X_, X_)[0]
    elif T == 'salt':
        m, s0, p = n[:3]; v = sp.solve((m * s0 / 100 + X_) / (m + X_) - p / 100, X_)[0]
    elif T == 'tower':
        d, g1, g2 = n[:3]
        lo, hi = 0.0, 1e4                                   # bisection on the height, not the closed form
        for _ in range(80):
            h = (lo + hi) / 2
            if h / math.tan(rad(g1)) - h / math.tan(rad(g2)) < d: lo = h
            else: hi = h
        v = rnd(h, 1)
    elif T == 'kite':
        v = rnd(n[0] * math.cos(rad(90 - n[1])) + n[2], 1)
    elif T == 'sun':
        v = rnd(math.degrees(math.atan2(n[0], n[1])))
    elif T == 'down':
        v = rnd(n[0] * math.tan(rad(90 - n[1])), 1)
    elif T == 'roof':
        v = rnd(n[0] * math.cos(rad(90 - n[1])), 1)
    elif T == 'chordR':
        v = math.hypot(n[0] / 2, n[1])
    elif T == 'two2':
        R, r, l = n[:3]; v = math.sqrt(R * R - l * l / 4) + math.sqrt(r * r - l * l / 4)
    elif T == 'peri':
        R, om = n[:2]; O = (0, 0); M_ = (om, 0); th = math.acos(R / om) * .37      # an arbitrary C on the small arc
        A = (R * math.cos(math.acos(R / om)), R * math.sin(math.acos(R / om))); B = (A[0], -A[1]); C = (R * math.cos(th), R * math.sin(th))
        def meet(P, Q):                                        # the tangents at P and Q meet here
            s = sp.Matrix([[P[0], P[1]], [Q[0], Q[1]]]).inv() * sp.Matrix([R * R, R * R]); return float(s[0]), float(s[1])
        d_, e_ = meet(A, C), meet(B, C); v = round(math.dist(M_, d_) + math.dist(d_, e_) + math.dist(e_, M_), 6)
    elif T == 'arch':
        l, h = n[:2]; P = sp.Symbol('P'); v = sp.solve(P ** 2 - (l / 2) ** 2 - (P - h) ** 2, P)[0]
    elif T == 'par':
        R, p, r = n[:3]; v = math.sqrt(R * R - p * p / 4) + math.sqrt(R * R - r * r / 4)
    else:
        return err(w, 'chưa có bộ kiểm ' + T)
    if not near(a, v, 1e-9 if T not in ('cube', 'peri') else 1e-6): err(w, f'đáp số {q["answer"]} ≠ {v} · {t[:80]}')


X_ = sp.Symbol('X_', positive=True)


# ------------------------------------------------------------------ lớp 12, dạng mới
def twelve_mc(w, q):
    T, t = q['check']['t'], q['text']
    if T == 'curve':
        _, a, b, d = q['fig']; pts = [-7.3, -.4, 1.7, 9.1]
        unique(w, q, lambda o: all(near(sp.N(ex(o[4:]).subs(x, p)), (a * p + b) / (p + d), 1e-9) for p in pts))
    elif T == 'box':
        P = dict(A=(0, 0, 0), B=(1.3, .2, .1), D=(.4, 2.1, .3)); up = (.5, .7, 3.3)
        P['C'] = tuple(a + b for a, b in zip(P['B'], P['D']))
        for k in 'ABCD': P[k + '′'] = tuple(a + b for a, b in zip(P[k], up))
        def vec(o):
            tot = [0, 0, 0]
            for sg, u, v in re.findall(r'([+−]?) ?([A-D]′?)([A-D]′?)\u20d7', o):
                for i in range(3): tot[i] += (-1 if sg == '−' else 1) * (P[v][i] - P[u][i])
            return tot
        goal = vec(re.search(r'Vectơ (.*) bằng', t).group(1)); unique(w, q, lambda o: all(near(a, b, 1e-9) for a, b in zip(vec(o), goal)))
    elif T == 'claim':
        claims.add((t, q['options']['ABCD'.index(q['answer'])], tuple(sorted(q['options']))))
    else:
        p = copy.deepcopy(q)
        for k in ('text', 'solution'): p[k] = p[k].replace('\u20d7', '')
        V.v12_mc(w, p)


def twelve_tf(w, q):
    T, t, S = q['check']['t'], q['text'], [z[3:] for z in q['statements']]
    if T == 'tfobl':
        e = ex(t.split('y = ')[1]); bad = sp.solve(sp.denom(sp.together(e)), x)[0]; fp = sp.simplify(sp.diff(e, x)); cr = sorted(sp.solve(sp.numer(sp.together(fp)), x))
        quo = sp.div(*sp.fraction(sp.together(e)), x)[0]
        lo, hi = V.parse_iv(re.search(r'khoảng (\(.*\))', S[2]).group(1))
        inside = [max(lo, -50) + (min(hi, 50) - max(lo, -50)) * (k + .5) / 500 for k in range(500)]
        mono = not (lo < float(bad) < hi) and all((float(fp.subs(x, p)) > 0) == ('đồng biến' in S[2]) for p in inside)
        ys = [float(e.subs(x, z)) for z in cr]             # cực đại bên trái, cực tiểu bên phải
        if not (float(sp.diff(fp, x).subs(x, cr[0])) < 0 < float(sp.diff(fp, x).subs(x, cr[1]))): err(w, 'thứ tự cực trị')
        return truths(w, q, [near(nums(S[0].replace('{', ' ').replace('}', ' '))[-1], bad), sp.simplify(ex(S[1].split('y = ')[1]) - quo) == 0, mono, (ys[1] > ys[0]) == ('lớn hơn' in S[3])])
    if T == 'tfprofit':
        C = ex(re.search(r'C\(x\) = (.*?) \(triệu', t).group(1)); k = float(re.search(r'giá (\d+) triệu', t).group(1)); P = k * x - C
        g = [z / 10 for z in range(1, 601)]; Pf, Af = sp.lambdify(x, P), sp.lambdify(x, C / x)
        return truths(w, q, [sp.simplify(ex(re.search(r'R\(x\) = (.*?) \(', S[0]).group(1)) - k * x) == 0, sp.simplify(ex(re.search(r'P\(x\) = (.*?) \(', S[1]).group(1)) - P) == 0,
                             near(nums(S[2])[-1], max(Pf(z) for z in g), 1e-9), near(nums(S[3])[-1], min(g, key=Af), 1e-9)])
    if T == 'tfprism':
        a, b, c = [float(z) for z in re.search(r'AB = (\d+), AD = (\d+), AA′ = (\d+)', t).groups()]
        tup = lambda s: tuple(float(z.replace('−', '-').replace(',', '.')) for z in re.search(r'\(([^()]*;[^()]*;[^()]*)\)', s).group(1).split(';'))
        return truths(w, q, [tup(S[0]) == (a, b, c), near(nums(S[1])[-1], math.sqrt(a * a + b * b + c * c)), tup(S[2]) == (-a, b, 0), near(nums(S[3])[-1], -a * a + b * b)])
    if T == 'tftwo':
        _, head, _, _, fa, _, fb = q['fig']; ed = [nums(h)[0] for h in head[1:]] + [nums(head[-1])[-1]]
        ga, gb = V.g_stats(dict(edges=ed, freq=fa)), V.g_stats(dict(edges=ed, freq=fb))
        if sum(fa) != 40 or sum(fb) != 40: err(w, 'cỡ mẫu khác 40')
        return truths(w, q, ['bằng nhau' in S[0], near(nums(S[1])[-1], ga['mean']), stated(S[2]) == rnd(gb['sd'], 2), (ga['sd'] < gb['sd']) == ('ít phân tán' in S[3])])
    p = copy.deepcopy(q)
    for k in ('text', 'solution'): p[k] = p[k].replace('\u20d7', '')
    p['statements'] = [z.replace('\u20d7', '') for z in p['statements']]
    V.v12_tf(w, p)


def twelve_sa(w, q):
    T, t = q['check']['t'], q['text']; n = nums(t)
    if T in ('sabox', 'saspread', 'saforce', 'saship', 'saroom', 'saobl'):
        a = float(V.num_of(q['answer']))
        if T == 'sabox':
            L = n[0]; v = max((k / 100 for k in range(1, int(L * 50))), key=lambda z: z * (L - 2 * z) ** 2)
        elif T == 'saspread':
            f = V.ex(re.search(r'f\(t\) = (.*?) với', t).group(1)); g = sp.lambdify(V.t, sp.diff(f, V.t)); v = max((k / 100 for k in range(0, 6001)), key=g)
        elif T == 'saforce':
            v = math.sqrt(sum(float(z) ** 2 for z in re.findall(r'(\d+) N', t)))
        elif T == 'saship':
            d, va, vb = float(re.search(r'tàu B (\S+) hải lí về', t).group(1)), float(re.search(r'phía đông với tốc độ (\d+)', t).group(1)), float(re.search(r'phía bắc với tốc độ (\d+)', t).group(1))
            v = min(math.hypot(d - va * k / 20000, vb * k / 20000) for k in range(0, 60001))
        elif T == 'saroom':
            N, p, s, u = [float(re.search(r_, t).group(1)) for r_ in (r'có (\d+) phòng\.', r'giá thuê là (\d+)', r'tăng giá thêm (\d+)', r'có thêm (\d+) phòng')]
            v = max((p + k / 10 for k in range(0, 20000)), key=lambda z: z * (N - u * (z - p) / s) if N - u * (z - p) / s >= 0 else -1)
        else:
            e = ex(re.search(r'hàm số y = (.*?)\. Tính', t).group(1)); qu = sp.div(*sp.fraction(sp.together(e)), x)[0]; v = qu.coeff(x, 1) + qu.coeff(x, 0)
        if not near(a, v, 1e-6): err(w, f'đáp số {q["answer"]} ≠ {v} · {t[:80]}')
        if len(q['answer'].replace('−', '-')) > 4: err(w, 'đáp số quá 4 kí tự')
        return
    p = copy.deepcopy(q)
    for k in ('text', 'solution'): p[k] = p[k].replace('\u20d7', '')
    V.v12_sa(w, p)


# ------------------------------------------------------------------ lớp 5
dec = V.dec


def five(w, q):
    T, t = q['check']['t'], q['text']
    if T == 'mixed':
        a, n_, d_ = re.search(r'Hỗn số (\d+) (\d+)/([\d\u00a0]+) viết', t).groups(); v = D(a) + D(n_) / dec(d_); unique(w, q, lambda o: dec(o) == v)
    elif T == 'place':
        g, s = re.search(r'chữ số (\d) trong số ([\d,]+)', t).groups(); i = s.split(',')[1].index(g) + 1
        unique(w, q, lambda o: o.split('/')[0] == g and dec(o.split('/')[1]) == 10 ** i)
    elif T == 'half':
        dd = dec(re.search(r'đường kính ([\d,]+) cm', t).group(1)); unique(w, q, lambda o: dec(o.replace(' cm', '')) == dd * D('3.14') / 2 + dd)
    elif T == 'tf5':
        facts = []
        for s in (z[3:].replace('. ……', '').replace('\u00a0', '') for z in q['statements']):
            if re.search(r'm²|ha|tấn', s) and '=' in s:
                u = {'m²': D(1), 'dm²': D('0.01'), 'ha': D(10000), 'km²': D(1000000), 'kg': D(1), 'tấn': D(1000)}
                l, r = [sum(dec(a) * u[b] for a, b in re.findall(r'([\d,\u00a0]+) (km²|dm²|m²|ha|kg|tấn)', side)) for side in s.split('=')]; facts.append(l == r)
            elif '×' in s:
                a, b, c = re.match(r'(\S+) × (\S+) = (\S+)', s).groups(); facts.append(dec(a) * dec(b) == dec(c))
            elif re.search('[<>]', s):
                a, o, b = s.split(); facts.append((dec(a) < dec(b)) == (o == '<'))
            else:
                claims.add((s, 'Đ' if q['truths'][len(facts)] else 'S', ())); facts.append(q['truths'][len(facts)])
        truths(w, q, facts)
    elif T == 'calc4':
        for p in q['parts']:
            a, o, b = re.match(r'[a-d]\) (\S+) (\S) (\S+)', p['q']).groups(); a, b = dec(a), dec(b)
            if {'+': a + b, '−': a - b, '×': a * b, ':': a / b}[o] != dec(p['a']): err(w, p['q'] + ' ra ' + p['a'])
    elif T == 'bag':
        tot, bag, price = [dec(z) for z in re.search(r'có ([\d,]+) kg.*mỗi túi ([\d,]+) kg.*giá ([\d\u00a0]+) đồng', t).groups()]
        if tot / bag * price != dec(q['parts'][0]['a'].replace(' đồng', '')) or (tot / bag) % 1: err(w, 'tiền bánh đa')
    elif T == 'mean3':
        zs = [dec(z) for z in re.findall(r'([\d,]+) kg', t)]
        if sum(zs) != 3 * dec(q['parts'][0]['a'].replace(' kg', '')) or len(zs) != 3: err(w, 'trung bình')
    elif T == 'yard':
        L, dd = [dec(z) for z in re.search(r'chiều dài ([\d,]+) m, chiều rộng ([\d,]+) m', t).groups()]; pi = D('3.14')
        if dec(q['parts'][0]['a'][:-2]) != 2 * L + dd * pi or dec(q['parts'][1]['a'].replace(' m²', '')) != L * dd + dd * dd / 4 * pi: err(w, 'sân chơi')
    elif T == 'tri':
        a, b, r = [dec(z) for z in re.search(r'dài (\d+) m và (\d+) m.*thu được (\d+) kg', t).groups()]
        if dec(q['parts'][0]['a'].replace(' m²', '')) != a * b / 2 or dec(q['parts'][1]['a'].replace(' tạ', '')) != a * b / 2 * r / 100: err(w, 'mảnh vườn')
    else:
        V.v5(w, q)
    if q['kind'] == 'essay' and sum(p['points'] for p in q['parts']) != q['points']: err(w, 'cộng điểm lệch')


def main():
    n = 0
    for g in (5, 9, 12):
        letters = []
        seen = {}
        for no in range(1, 11):
            p = paper(g, no)
            pts = 0
            for pi, part in enumerate(p['parts']):
                for i, q in enumerate(part):
                    w = f'Lớp {g}, đề {no}, phần {pi+1}, câu {i+1} [{q["check"]["t"]}]'
                    n += 1
                    try:
                        if g == 5: five(w, q)
                        else: {('mc', 9): nine_mc, ('tf', 9): nine_tf, ('sa', 9): nine_sa, ('mc', 12): twelve_mc, ('tf', 12): twelve_tf, ('sa', 12): twelve_sa}[(q['kind'], g)](w, q)
                    except Exception as e:
                        err(w, f'bộ kiểm hỏng: {type(e).__name__} {e} · {q["text"][:90]}')
                    if q['kind'] == 'mc': letters.append(q['answer'])
                    key = q['text'] + str(q.get('options') and sorted(q['options'])) + str(q.get('statements')) + str([z['q'] for z in q.get('parts', [])]) + str(q.get('fig'))
                    if key in seen: err(w, f'trùng với {seen[key]}: {q["text"][:60]}')
                    seen[key] = w
                    pts += float(q['points']) if g == 5 else {'mc': .25, 'tf': 1, 'sa': .5}[q['kind']]
            if abs(pts - 10) > 1e-9: err(f'Lớp {g}, đề {no}', f'tổng điểm {pts}')
        print(f'Lớp {g}: đáp án', {l: letters.count(l) for l in 'ABCD'})
    if '--claims' in sys.argv:
        for c in sorted(claims): print('·', c[0], '→', c[1], '|', ' / '.join(c[2]))
    allerr = errors + V.errors
    print(f'{n} câu.', 'Không phát hiện lỗi.' if not allerr else f'{len(allerr)} lỗi:')
    for e in allerr: print(' -', e)
    return len(allerr)


if __name__ == '__main__':
    sys.exit(1 if main() else 0)
