"""Independent re-check of every paper.

Where possible the checker re-reads the PRINTED text (question and answer strings), converts it to
SymPy and solves it again, instead of trusting the generator's own numbers.
Usage: python3 verify.py [grades] [papers]
"""
import sys, re, math, importlib
from fractions import Fraction as F
from decimal import Decimal as D
import sympy as sp
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, convert_xor

x, t, m = sp.symbols('x t m', real=True)
TR = standard_transformations + (implicit_multiplication_application, convert_xor)
errors = []


def err(where, msg):
    errors.append(f'{where}: {msg}')


def norm(s):
    s = s.replace('\u2212', '-').replace('−', '-').replace('×', '*').replace('·', '*').replace(':', '/').replace('\u00a0', '')
    s = s.replace('²', '**2').replace('³', '**3').replace('⁴', '**4')
    s = re.sub(r'(\d),(\d)', r'\1.\2', s)
    s = re.sub(r'√\(', 'sqrt(', s)
    s = re.sub(r'√(\d+(?:\.\d+)?)', r'sqrt(\1)', s)
    s = s.replace('π', ' pi*').replace('* ', '*')
    return s


def ex(s, local=None):
    return parse_expr(norm(s), transformations=TR, local_dict={'x': x, 't': t, 'm': m, 'sqrt': sp.sqrt, 'pi': sp.pi, **(local or {})})


def num_of(s):
    s = s.strip().rstrip('.').replace('\u00a0', '').replace(' ', '')
    s = re.sub(r'(m²|cm²|m|cm|dm|km²|kg|đồng|lít|°|km|dm²)$', '', s)
    return ex(s)


def close(a, b, tol=1e-9):
    return abs(float(a) - float(b)) <= tol * max(1, abs(float(b)))


INF = 10 ** 6


def parse_iv(sv):
    a, b = sv.strip('()').split(';')
    def v(z):
        z = z.strip().replace('−', '-')
        if z in ('-∞',): return -INF
        if z in ('+∞', '∞'): return INF
        return float(ex(z))
    return v(a), v(b)


def sign_on(fp, a, b):
    a = max(a, -60); b = min(b, 60)
    vals = [float(fp.subs(x, a + (b - a) * (k + .5) / 400)) for k in range(400)]
    if all(v > 0 for v in vals): return 1
    if all(v < 0 for v in vals): return -1
    return 0


def cubic(co):
    return sum(c * x ** (3 - i) for i, c in enumerate(co))


def extremes(f):
    fp = sp.diff(f, x); fpp = sp.diff(fp, x)
    out = {}
    for r in sp.solve(fp, x):
        if fpp.subs(x, r) < 0: out['xmax'] = r
        elif fpp.subs(x, r) > 0: out['xmin'] = r
    return out


def opt_value(q, L):
    return q['options']['ABCD'.index(L)]


def check_mc_unique(where, q, good):
    """good: predicate on option string → True if it is a correct answer."""
    hits = [L for L, o in zip('ABCD', q['options']) if good(o)]
    if hits != [q['answer']]:
        err(where, f'đáp án đúng theo máy {hits}, đề ghi {q["answer"]}: {q["options"]}')


def eq_num(o, val):
    try:
        o2 = re.sub(r'^[xy] = ', '', o)
        return close(num_of(o2), val)
    except Exception:
        return False


def tup(o):
    return tuple(float(ex(z)) for z in o.strip('()').split(';'))


def g_stats(g):
    e, fr = g['edges'], g['freq']
    n = sum(fr)
    mids = [(a + b) / 2 for a, b in zip(e, e[1:])]
    mean = sum(mm * f for mm, f in zip(mids, fr)) / n
    var = sum(f * mm * mm for mm, f in zip(mids, fr)) / n - mean ** 2   # different formula from the generator
    def quart(k):
        pos = k * n / 4; cum = 0
        for i, f in enumerate(fr):
            if cum + f >= pos:
                return i, e[i] + (pos - cum) / f * (e[i + 1] - e[i])
            cum += f
    return dict(n=n, mean=mean, var=var, sd=math.sqrt(var), R=e[-1] - e[0], quart=quart)


def last_num(s):
    m_ = re.findall(r'[−-]?\d+(?:,\d+)?', s)
    return float(m_[-1].replace('−', '-').replace(',', '.'))


def v12_mc(w, q):
    c = q['check']; T = c['t']
    if T == 'mono':
        fp = sp.diff(cubic(c['co']), x); want = -1 if c['dec'] else 1
        check_mc_unique(w, q, lambda o: sign_on(fp, *parse_iv(o)) == want)
    elif T in ('ext',):
        f = cubic(c['co']); e = extremes(f)
        val = {'xcd': e['xmax'], 'xct': e['xmin'], 'ycd': f.subs(x, e['xmax']), 'yct': f.subs(x, e['xmin'])}[c['q']]
        check_mc_unique(w, q, lambda o: eq_num(o, val))
    elif T == 'bbt':
        s = c['s']; x1, x2, y1, y2, a = s['x1'], s['x2'], s['y1'], s['y2'], s['a']
        if c['q'] == 'ycd': val = y1 if a > 0 else y2; check_mc_unique(w, q, lambda o: eq_num(o, val))
        elif c['q'] == 'xct': val = x2 if a > 0 else x1; check_mc_unique(w, q, lambda o: eq_num(o, val))
        elif c['q'] == 'inc':
            ups = [(-INF, x1), (x2, INF)] if a > 0 else [(x1, x2)]
            check_mc_unique(w, q, lambda o: any(u[0] <= parse_iv(o)[0] and parse_iv(o)[1] <= u[1] for u in ups))
        else:
            mval = last_num(q['text'])
            # pieces of a continuous function with these extremes and ±∞ ends
            pieces = [(-math.inf if a > 0 else math.inf, y1), (y1, y2), (y2, math.inf if a > 0 else -math.inf)]
            cnt = sum(1 for lo_, hi_ in pieces if min(lo_, hi_) < mval < max(lo_, hi_)) + sum(1 for yy in (y1, y2) if yy == mval)
            check_mc_unique(w, q, lambda o: eq_num(o, cnt))
    elif T == 'graph':
        f = cubic(c['co']); fp = sp.diff(f, x); e = extremes(f)
        if c['q'] == 'dec': check_mc_unique(w, q, lambda o: sign_on(fp, *parse_iv(o)) == -1)
        elif c['q'] == 'ycd': check_mc_unique(w, q, lambda o: eq_num(o, f.subs(x, e['xmax'])))
        else: check_mc_unique(w, q, lambda o: eq_num(o, len(e)))
    elif T == 'asym':
        expr = ex(re.search(r'y = (.*) là đường', q['text']).group(1))
        if c['q'] == 'v':
            den = sp.denom(sp.together(expr)); roots = [r for r in sp.solve(den, x) if sp.limit(expr, x, r, '+').is_infinite]
            check_mc_unique(w, q, lambda o: o.startswith('x =') and any(eq_num(o, r) for r in roots))
        else:
            L = sp.limit(expr, x, sp.oo)
            check_mc_unique(w, q, lambda o: o.startswith('y =') and eq_num(o, L))
    elif T == 'obl':
        expr = ex(re.search(r'y = (.*) có phương trình', q['text']).group(1))
        n_, d_ = sp.fraction(sp.together(expr)); quo, rem = sp.div(n_, d_, x)
        assert rem != 0
        check_mc_unique(w, q, lambda o: o.startswith('y =') and sp.simplify(ex(o[4:]) - quo) == 0)
    elif T == 'seg':
        f = cubic(c['co']); mm, nn = c['m'], c['n']
        pts = [mm, nn] + [r for r in sp.solve(sp.diff(f, x), x) if mm <= r <= nn]
        vals = [f.subs(x, p_) for p_ in pts]
        dense = [float(f.subs(x, mm + (nn - mm) * k / 2000)) for k in range(2001)]
        best = max(vals) if c['big'] else min(vals)
        if not close(best, max(dense) if c['big'] else min(dense), 1e-4): err(w, 'GTLN/GTNN lệch lấy mẫu')
        if 'options' in q: check_mc_unique(w, q, lambda o: eq_num(o, best))
        elif not close(num_of(q['answer']), best): err(w, f'đáp số {q["answer"]} ≠ {best}')
    elif T == 'comb':
        u, v, k = c['u'], c['v'], c['k']
        name = re.search(r'vectơ (.*) là', q['text']).group(1)
        U, V = sp.Matrix(u), sp.Matrix(v)
        val = {'u + v': U + V, '2u + v': 2 * U + V, '3u + v': 3 * U + V, 'v − u': V - U}[name]
        check_mc_unique(w, q, lambda o: tup(o) == tuple(float(z) for z in val))
    elif T == 'dot':
        val = sp.Matrix(c['u']).dot(sp.Matrix(c['v'])); check_mc_unique(w, q, lambda o: eq_num(o, val))
    elif T == 'len':
        val = sp.sqrt(sum(z * z for z in c['u'])); check_mc_unique(w, q, lambda o: eq_num(o, val))
    elif T == 'mid':
        A, B = re.findall(r'\(([^)]*)\)', q['text'])[:2]
        A = [float(ex(z)) for z in A.split(';')]; B = [float(ex(z)) for z in B.split(';')]
        check_mc_unique(w, q, lambda o: tup(o) == tuple((a + b) / 2 for a, b in zip(A, B)))
    elif T == 'oxyz':
        expr = re.search(r'OM = (.*), với', q['text']).group(1)
        i_, j_, k_ = sp.symbols('ii jj kk')
        expr = re.sub(r'(\d+)?([ijk])', lambda mm: (mm.group(1) or '1') + '*Q' + {'i': 'ii', 'j': 'jj', 'k': 'kk'}[mm.group(2)], expr)
        e = parse_expr(norm(expr), transformations=TR, local_dict={'Qii': i_, 'Qjj': j_, 'Qkk': k_})
        val = tuple(float(e.coeff(s_)) for s_ in (i_, j_, k_))
        check_mc_unique(w, q, lambda o: tup(o) == val)
    elif T == 'para':
        A, B, C = [sp.Matrix([float(ex(z)) for z in g.split(';')]) for g in re.findall(r'[ABC]\(([^)]*)\)', q['text'])[:3]]
        D_ = A + C - B   # AD = BC
        check_mc_unique(w, q, lambda o: tup(o) == tuple(float(z) for z in D_))
    elif T == 'proj':
        Mx = [float(ex(z)) for z in re.search(r'M\(([^)]*)\)', q['text']).group(1).split(';')]
        tgt = re.search(r'lên (mặt phẳng |trục )(\S+) có', q['text']).group(2)
        keep = {'(Oxy)': 'xy', '(Oyz)': 'yz', '(Oxz)': 'xz', 'Ox': 'x', 'Oy': 'y', 'Oz': 'z'}[tgt]
        val = tuple(v if a in keep else 0.0 for v, a in zip(Mx, 'xyz'))
        check_mc_unique(w, q, lambda o: tup(o) == val)
    elif T == 'range':
        check_mc_unique(w, q, lambda o: eq_num(o, g_stats(c['g'])['R']))
    elif T == 'iqr':
        nums = [float(z.replace(',', '.')) for z in re.findall(r'Q[₁₃] = (\d+(?:,\d+)?)', q['text'])]
        check_mc_unique(w, q, lambda o: eq_num(o, nums[1] - nums[0]))
    elif T == 'sd':
        v = last_num(q['text'].split('Độ lệch')[0]); check_mc_unique(w, q, lambda o: eq_num(o, math.sqrt(v)))
    elif T == 'var':
        s_ = last_num(q['text'].split('Phương sai')[0]); check_mc_unique(w, q, lambda o: close(num_of(o), s_ * s_) if '√' not in o else False)
    elif T == 'mean':
        check_mc_unique(w, q, lambda o: eq_num(o, g_stats(c['g'])['mean']))
    elif T == 'q1g':
        i, _ = g_stats(c['g'])['quart'](1); e = c['g']['edges']
        check_mc_unique(w, q, lambda o: tuple(float(z.replace(',', '.').replace('−', '-')) for z in o.strip('[)').split(';')) == (e[i], e[i + 1]))
    else:
        err(w, 'không có bộ kiểm cho ' + T)


def tf_truth(w, q, facts):
    for i, (got, ok) in enumerate(zip(q['truths'], facts)):
        if got != ok: err(w, f'ý {"abcd"[i]}: đề ghi {"Đ" if got else "S"}, máy tính được {"Đ" if ok else "S"} · {q["statements"][i]}')


def rhs(s, sep='='):
    return s.split(sep, 1)[1].strip().rstrip('.')


def v12_tf(w, q):
    c = q['check']; T = c['t']; S = [z[3:] for z in q['statements']]
    if T == 'tfcubic':
        f = cubic(c['co']); fp = sp.diff(f, x); e = extremes(f)
        a = sp.simplify(ex(rhs(S[0])) - fp) == 0
        b = sign_on(fp, *parse_iv(re.search(r'khoảng (\(.*\))', S[1]).group(1))) == -1
        cc = close(last_num(S[2]), f.subs(x, e['xmax']))
        mm, nn = c['m'], c['n']
        dense = min(float(f.subs(x, mm + (nn - mm) * k / 1000)) for k in range(1001))
        exact = min(f.subs(x, p_) for p_ in [mm, nn] + [r for r in sp.solve(fp, x) if mm <= r <= nn])
        if abs(float(exact) - dense) > 1e-2: err(w, 'GTNN: lấy mẫu lệch giá trị chính xác')
        d = close(last_num(S[3]), exact, 1e-9)
        tf_truth(w, q, [a, b, cc, d])
    elif T == 'tfrat':
        y = ex(re.search(r'y = (.*)\.$', q['text']).group(1))
        den = sp.denom(sp.together(y)); bad = sp.solve(den, x)[0]
        a = close(last_num(S[0].replace('}', '')), bad)
        b = close(last_num(S[1]), sp.limit(y, x, sp.oo))
        der = sp.simplify(sp.diff(y, x)); sgn = sp.sign(der.subs(x, bad + 1))
        cc = ('đồng biến' in S[2]) == (sgn > 0)
        d = close(last_num(S[3]), y.subs(x, 0))
        tf_truth(w, q, [a, b, cc, d])
    elif T == 'tfbox':
        L = c['L']; V = x * (L - 2 * x) ** 2
        a = close(last_num(S[0]), L / 2)
        b = sp.simplify(ex(rhs(S[1]).replace('V(x) = ', '')) - V) == 0
        cc = sp.simplify(ex(rhs(S[2])) - sp.diff(V, x)) == 0
        best = max(float(V.subs(x, L / 2 * k / 4000)) for k in range(4001))
        d = close(last_num(S[3].replace('dm³', '')), best, 1e-6)
        tf_truth(w, q, [a, b, cc, d])
    elif T == 'tfmotion':
        s_ = ex(re.search(r's\(t\) = (.*), trong đó', q['text']).group(1))
        v = sp.diff(s_, t)
        a = sp.simplify(ex(rhs(S[0])) - v) == 0
        Tt = int(re.search(r't = (\d+) giây', S[1]).group(1))
        b = close(last_num(S[1].replace('m/s', '')), v.subs(t, Tt))
        grid = [(float(v.subs(t, 10 * k / 2000)), 10 * k / 2000) for k in range(2001)]
        vmax, targ = max(grid)
        cc = close(last_num(S[2].replace('giây', '')), targ, 1e-3)
        d = close(last_num(S[3].replace('m/s', '').replace('10 giây', '')), vmax, 1e-6)
        tf_truth(w, q, [a, b, cc, d])
    elif T == 'tfspace':
        A, B, C = [sp.Matrix([float(ex(z)) for z in g.split(';')]) for g in re.findall(r'[ABC]\(([^)]*)\)', q['text'])[:3]]
        AB = B - A
        a = tup(re.search(r'(\(.*?\))', S[0]).group(1)) == tuple(float(z) for z in AB)
        b = close(last_num(S[1]), AB.norm())
        G = (A + B + C) / 3
        cc = tup(re.search(r'G(\(.*?\))', S[2]).group(1)) == tuple(float(z) for z in G)
        d = close(last_num(S[3]), AB.dot(C - A))
        tf_truth(w, q, [a, b, cc, d])
    elif T == 'tfstats':
        st = g_stats(c['g'])
        a = close(last_num(S[0]), st['R'])
        b = close(last_num(S[1]), st['mean'])
        cc = abs(last_num(S[2]) - round(st['quart'](1)[1], 2)) < 1e-9
        d = abs(last_num(S[3]) - round(st['sd'], 2)) < 1e-9
        tf_truth(w, q, [a, b, cc, d])
    else:
        err(w, 'không có bộ kiểm cho ' + T)


def v12_sa(w, q):
    c = q['check']; T = c['t']; ans = float(num_of(q['answer']))
    if T == 'seg': return v12_mc(w, q)
    if T == 'fence':
        L = c['L']; best = max(k / 100 * (L - 2 * k / 100) for k in range(0, L * 50 + 1))
        val = best
    elif T == 'crit':
        fp = ex(re.search(r'f′\(x\) = (.*) với mọi', q['text']).group(1))
        roots = sorted(set(sp.solve(fp, x)))
        val = sum(1 for r in roots if sp.sign(fp.subs(x, r - sp.Rational(1, 100))) != sp.sign(fp.subs(x, r + sp.Rational(1, 100))))
    elif T == 'saasym':
        a_, b_ = sp.symbols('a b')
        y = parse_expr(norm(re.search(r'y = (.*) có tiệm cận', q['text']).group(1)), transformations=TR, local_dict={'x': x, 'a': a_, 'b': b_})
        x0 = float(re.search(r'đứng x = ([−\d,]+)', q['text']).group(1).replace('−', '-').replace(',', '.'))
        y0 = float(re.search(r'ngang y = ([−\d,]+)', q['text']).group(1).replace('−', '-').replace(',', '.'))
        nn, dd = sp.fraction(sp.together(y))
        sol = sp.solve([dd.subs(x, x0), sp.limit(y, x, sp.oo) - y0], [a_, b_], dict=True)
        val = sol[0][a_] + sol[0][b_]
        if sp.simplify(nn.subs({a_: sol[0][a_], b_: sol[0][b_], x: x0})) == 0: err(w, 'tử cũng bằng 0 tại tiệm cận đứng')
    elif T == 'samotion':
        s_ = ex(re.search(r's\(t\) = (.*), với', q['text']).group(1)); v = sp.diff(s_, t)
        val = min(float(v.subs(t, 20 * k / 20000)) for k in range(20001))
    elif T == 'perp':
        u = [float(ex(z)) for z in re.search(r'u = \(([^)]*)\)', q['text']).group(1).split(';')]
        vv = [ex(z) for z in re.search(r'v = \(([^)]*)\)', q['text']).group(1).split(';')]
        val = sp.solve(sum(a * b for a, b in zip(u, vv)), m)[0]
    elif T == 'drone':
        A = [float(ex(z)) for z in re.search(r'điểm A\(([^)]*)\)', q['text']).group(1).split(';')]
        dv = [float(ex(z)) for z in re.search(r'vectơ \(([^)]*)\)', q['text']).group(1).split(';')]
        tt = int(re.search(r'Sau (\d+) phút', q['text']).group(1))
        val = round(math.dist([0, 0, 0], [a + tt * b for a, b in zip(A, dv)]))
    elif T == 'angle':
        u = sp.Matrix(c['u']); v = sp.Matrix(c['v'])
        val = round(math.degrees(math.acos(float(u.dot(v) / (u.norm() * v.norm())))))
    elif T == 'sapara':
        A, B, C = [sp.Matrix([float(ex(z)) for z in g.split(';')]) for g in re.findall(r'[ABC]\(([^)]*)\)', q['text'])[:3]]
        val = sum(A + C - B)
    elif T == 'sastats':
        st = g_stats(c['g'])
        if c['kind'] == 'sd':
            dp = 2 if 'phần trăm' in q['text'] else 1; val = round(st['sd'], dp)
        else:
            dp = 1 if 'phần mười' in q['text'] else 0; val = round(st['quart'](3)[1], dp)
    else:
        return err(w, 'không có bộ kiểm cho ' + T)
    if not close(ans, val, 1e-9): err(w, f'đáp số {q["answer"]} ≠ máy tính {val}')
    if len(q['answer'].replace('−', '-')) > 4: err(w, 'đáp số quá 4 kí tự')


# ---------------- grade 9 ----------------
def solve_text_eq(s):
    l, r = s.rstrip('.').split('=')
    l, r = ex(l), ex(r)
    sols = sp.solve(sp.Eq(l, r), x)
    dens = [sp.denom(z) for z in sp.Add.make_args(sp.expand(l - r))] + [sp.denom(sp.together(l)), sp.denom(sp.together(r))]
    ok = [s_ for s_ in sols if all(sp.simplify(sp.denom(sp.together(term)).subs(x, s_)) != 0 for term in sp.Add.make_args(l - r))]
    return set(ok)


def v9(w, q):
    c = q['check']; T = c['t']
    if T == 'c1':
        for prt in q['parts']:
            expr = prt['q'].split('=', 1)[1].rstrip('.')
            if not close(ex(expr).evalf(), ex(prt['a']).evalf(), 1e-9): err(w, f'{prt["q"]} ra {ex(expr).evalf()}, đáp số {prt["a"]}')
    elif T == 'c2':
        a, b, cc = q['parts']
        for prt in (a, b):
            got = solve_text_eq(prt['q'][3:])
            want = {sp.nsimplify(ex(z.split('=')[1])) for z in prt['a'].split(';')}
            if got != want: err(w, f'{prt["q"]}: máy giải {got}, đáp số {want}')
        s = cc['q'][3:].rstrip('.')
        rel = re.search(r'(≥|>|≤|<)', s).group(1)
        l, r = [ex(z) for z in s.split(rel)]
        op = {'≥': sp.Ge, '>': sp.Gt, '≤': sp.Le, '<': sp.Lt}[rel]
        sol = sp.solve_univariate_inequality(op(l, r), x, relational=False)
        rel2 = re.search(r'(≥|>|≤|<)', cc['a']).group(1); bnd = sp.nsimplify(ex(cc['a'].split(rel2)[1]))
        want = {'≥': sp.Interval(bnd, sp.oo), '>': sp.Interval.open(bnd, sp.oo), '≤': sp.Interval(-sp.oo, bnd), '<': sp.Interval.open(-sp.oo, bnd)}[rel2]
        if sol != want: err(w, f'{s}: máy giải {sol}, đáp số {cc["a"]}')
    elif T == 'c3':
        v = c['v']
        if v == 'ladder':
            L = float(c['L']); al = math.radians(c['al'])
            h = round(L * math.sin(al), 2); dd = round(math.sqrt(L * L - (L * math.sin(al)) ** 2), 2)
            vals = [h, dd]
        elif v == 'shadow':
            hh = float(c['s']) * math.sin(math.radians(c['al'])) / math.cos(math.radians(c['al']))
            vals = [round(hh, 2), round(math.degrees(math.atan2(hh, float(c['s2']))))]
        elif v == 'tower':
            d1 = c['H'] * math.cos(math.radians(c['al'])) / math.sin(math.radians(c['al']))
            d2 = c['H'] * math.cos(math.radians(c['al2'])) / math.sin(math.radians(c['al2']))
            vals = [round(d1, 2), round(round(d1, 2) - round(d2, 2), 2)]
        else:
            vals = [round(math.degrees(math.atan2(c['h'], math.sqrt(c['Lr'] ** 2 - c['h'] ** 2)))), round(c['Lr'] * math.cos(math.asin(c['h'] / c['Lr'])), 1)]
        for prt, v_ in zip(q['parts'], vals):
            if not close(last_num(prt['a']), v_, 1e-9): err(w, f'{prt["q"][:40]}…: đáp số {prt["a"]} ≠ {v_}')
    elif T == 'c4':
        v = c['v']; pi = 3.14
        if v == 'corners':
            Sx = c['x'] ** 2 - 4 * (pi * (c['x'] / 2) ** 2 / 4); val = round(Sx * c['cost'])
        elif v == 'stadium':
            val = round(c['P'] / (2 * 2 + pi), 1)
        elif v == 'ring':
            val = round(pi * ((c['x'] + float(c['w'])) ** 2 - c['x'] ** 2), 1)
        else:
            val = round((2 * c['x'] + 2 * pi * c['x'] * c['n'] / 360) * c['price'])
        got = float(q['parts'][1]['a'].split()[-2 if 'nghìn' not in q['parts'][1]['a'] else 0].replace('\u00a0', '').replace('.', '').replace(',', '.').replace('≈', '')) if False else None
        s_ = q['parts'][1]['a'].replace('x ≈ ', '').replace('\u00a0', '')
        got = float(re.match(r'[\d,]+', s_).group(0).replace(',', '.'))
        if not close(got, val, 1e-9): err(w, f'câu 4b: đáp số {q["parts"][1]["a"]} ≠ {val}')
        # part a: symbolic expression vs geometry
        X = sp.Symbol('x', positive=True)
        exprs = {'corners': X ** 2 - sp.pi * X ** 2 / 4, 'stadium': 4 * X + sp.pi * X, 'ring': sp.pi * (X + sp.nsimplify(c.get('w', 0))) ** 2 - sp.pi * X ** 2}
        if v in exprs:
            stated = parse_expr(norm(q['parts'][0]['a'].split('=', 1)[1]), transformations=TR, local_dict={'x': X, 'pi': sp.pi})
            if sp.simplify(stated - exprs[v]) != 0: err(w, 'câu 4a biểu thức sai')
    elif T == 'c5':
        v = c['v']; X, Y = sp.symbols('X Y')
        if v in ('shop', 'ticket'):
            s = sp.solve([X + Y - c['n'], c['pa'] * X + c['pb'] * Y - c['T']], [X, Y])
        elif v == 'plan':
            s = sp.solve([X + Y - c['n'], X * (1 + sp.Rational(c['p1'], 100)) + Y * (1 + sp.Rational(c['p2'], 100)) - c['T']], [X, Y])
        else:
            s = {X: sp.solve(sp.Eq((X + c['k']) / (X + c['d']), sp.Rational(c['a'], c['b'])), X)[0], Y: 0}
            if (s[X] + c['k']) / (s[X] + c['d']) != sp.Rational(c['a'], c['b']): err(w, 'phân số sai')
            if s[X] != c['x']: err(w, f'câu 5: máy giải {s[X]}')
            return
        if (s[X], s[Y]) != (c['x'], c['y']) or s[X] <= 0 or s[Y] <= 0: err(w, f'câu 5: máy giải {s}')
        nums = [int(z) for z in re.findall(r'\d+', q['parts'][0]['a'])]
        if nums[:2] != [c['x'], c['y']] and v != 'plan': err(w, 'câu 5: đáp số in sai')
    elif T == 'c6':
        v = c['v']
        if v in ('two_tangents', 'tangent_chord'):
            R, OM = c['R'], c['OM']
            O = (0.0, 0.0); Mp = (OM, 0.0)
            ah = R * R / OM; A = (ah, math.sqrt(R * R - ah * ah)); B = (ah, -A[1])
            chord = math.dist(A, B)
            # tangency check
            if abs((A[0] - O[0]) * (A[0] - Mp[0]) + A[1] * A[1]) > 1e-9: err(w, 'không tiếp xúc')
            stated = last_num(q['parts'][1]['a'].replace('cm', ''))
            if not close(stated, chord, 1e-9): err(w, f'câu 6: dây {stated} ≠ {chord}')
        else:
            AB, AD = c['AB'], c['AD']
            A = (0.0, 0.0); B = (AB, 0.0); Dp = (0.0, AD); O = (AB / 2, 0)
            # intersect line B->D with circle centre O radius AB/2 (other than B)
            dx, dy = Dp[0] - B[0], Dp[1] - B[1]
            tt = -2 * ((B[0] - O[0]) * dx + (B[1] - O[1]) * dy) / (dx * dx + dy * dy)
            C = (B[0] + tt * dx, B[1] + tt * dy)
            dc = math.dist(Dp, C)
            stated = last_num(q['parts'][1]['a'].replace('cm', ''))
            if not close(stated, dc, 1e-9): err(w, f'câu 6: DC {stated} ≠ {dc}')
            if abs((A[0] - C[0]) * (B[0] - C[0]) + (A[1] - C[1]) * (B[1] - C[1])) > 1e-7: err(w, 'góc ACB không vuông')


# ---------------- grade 5 ----------------
def dec(s):
    return D(s.replace('\u00a0', '').replace('.', '').replace(',', '.'))


def v5(w, q):
    c = q['check']; T = c['t']
    if q['kind'] == 'mc':
        if T == 'q1':
            val = D(c['a']) + D(c['b']) / 10 + D(c['c']) / 100 + D(c['d']) / 1000
        elif T == 'q2':
            nums = [dec(z) for z in re.search(r'các số (.*), số', q['text']).group(1).split('; ')]
            val = max(nums) if 'lớn nhất' in q['text'] else min(nums)
        elif T == 'q3':
            tx = q['text']
            u = {'m²': D(1), 'dm²': D('0.01'), 'ha': D(10000), 'km²': D(1000000)}
            lhs, rhs_ = tx.split(' = ')
            toks = re.findall(r'([\d,]+) (m²|dm²|ha|km²)', lhs)
            tot = sum(dec(a) * u[b] for a, b in toks)
            unit = re.search(r'\.\.\. (m²|dm²|ha|km²)', rhs_).group(1)
            val = tot / u[unit]
        elif T == 'q4':
            if c['v'] == 'round':
                xx = dec(re.search(r'số ([\d,]+) đến', q['text']).group(1))
                place = re.search(r'hàng (.*) ta', q['text']).group(1)
                qd = {'phần mười': D('0.1'), 'phần trăm': D('0.01'), 'đơn vị': D(1)}[place]
                val = xx.quantize(qd, rounding='ROUND_HALF_UP')
                hits = [L for L, o in zip('ABCD', q['options']) if dec(o) == val and len(o.split(',')[-1] if ',' in o else '') == (0 if qd == 1 else len(str(qd).split('.')[1]))]
                if hits != [q['answer']]: err(w, f'làm tròn: {hits} vs {q["answer"]}')
                return
            n_, d_ = re.search(r'(\d+)/(\d+)', q['text']).groups(); val = D(n_) / D(d_)
        elif T == 'q5':
            if c['v'] == 'height':
                val = None
                if q['options']['ABCD'.index(q['answer'])] != c['val']: err(w, 'đường cao sai')
                return
            nums = [dec(z) for z in re.findall(r'(\d+(?:,\d+)?) cm', q['text'])]
            val = nums[0] * nums[1] / 2 if c['v'] == 'tri' else (nums[0] + nums[1]) * nums[2] / 2
        elif T == 'q6':
            r = dec(re.search(r'(bán kính|đường kính) ([\d,]+)', q['text']).group(2))
            if 'đường kính' in q['text']: val = r * D('3.14')
            elif 'Diện tích' in q['text']: val = r * r * D('3.14')
            else: val = 2 * r * D('3.14')
        hits = [L for L, o in zip('ABCD', q['options']) if (lambda z: z is not None and z == val)(_try(o)) and _unit_ok(q, o)]
        if hits != [q['answer']]: err(w, f'{q["text"][:50]}: máy {hits} ({val}), đề {q["answer"]} {q["options"]}')
        return
    if T == 'q7':
        for prt in q['parts']:
            e = prt['q'][3:]
            a_, op, b_ = re.match(r'([\d,]+) ([×:]) ([\d,]+)', e).groups()
            val = dec(a_) * dec(b_) if op == '×' else dec(a_) / dec(b_)
            if dec(prt['a']) != val: err(w, f'{e} = {val} ≠ {prt["a"]}')
    elif T == 'q8':
        a, b = q['parts']
        eq = a['q'].split('biết: ')[1]
        sol = sp.solve(sp.Eq(*[ex(z) for z in eq.split('=')]), x)[0]
        if not close(sol, float(dec(a['a']))): err(w, f'{eq}: x = {sol}')
        expr = b['q'].split(': ')[1]
        if not close(ex(expr), float(dec(b['a']))): err(w, f'{expr} = {ex(expr)}')
    elif T == 'q9':
        v = c['v']
        if v == 'shop':
            val = 500000 - D(c['m1']) * c['p1'] - D(c['m2']) * c['p2']
            if dec(q['parts'][0]['a'].split(' đồng')[0]) != val: err(w, f'tiền thừa {val}')
        elif v == 'fuel':
            lit = D(c['per']) / 100 * c['dist']
            if q['parts'][0]['a'] != f'{_d(lit)} lít; {_money(lit * c["price"])} đồng': err(w, f'xăng {lit} {lit * c["price"]}')
        else:
            n_ = int(D(c['tot']) // D(c['cap'])); rem = D(c['tot']) - n_ * D(c['cap'])
            if n_ != c['n'] or rem != D(c['extra']): err(w, 'chai sai')
    elif T == 'q10':
        S = (D(c['a']) + D(c['b'])) * D(c['h']) / 2
        if dec(q['parts'][0]['a'].replace(' m²', '')) != S: err(w, f'diện tích {S}')
        kg = S * D(c['rate']) / 100
        if dec(q['parts'][1]['a'].replace(' kg', '')) != kg: err(w, f'thóc {kg}')
    elif T == 'q11':
        v = c['v']; pi = D('3.14')
        if v == 'wheel':
            C = D(c['d']) * pi
            ok = dec(q['parts'][0]['a'][:-2]) == C and dec(q['parts'][1]['a'][:-2]) == C * c['n']
        elif v == 'bed':
            S = D(c['r']) ** 2 * pi
            ok = dec(q['parts'][0]['a'][:-3]) == S and dec(q['parts'][1]['a'].replace(' đồng', '')) == S * c['price']
        else:
            S = (D(c['d']) / 2) ** 2 * pi
            ok = dec(q['parts'][0]['a'][:-3]) == S and dec(q['parts'][1]['a'].replace(' đồng', '')) == D(c['d']) * pi * c['price']
        if not ok: err(w, 'câu 11 sai')
    elif T == 'q12':
        e = q['parts'][0]['q']
        if not close(ex(e), float(dec(q['parts'][0]['a']))): err(w, f'{e} = {ex(e)}')


def _try(o):
    try:
        return dec(re.sub(r' ?(cm²|m²|dm²|cm|dm|m)$', '', o))
    except Exception:
        return None


def _unit_ok(q, o):
    if 'Chu vi' in q['text']: return not o.endswith('²')
    if 'Diện tích' in q['text']: return o.endswith('²')
    return True


def _d(x_):
    import gen5; return gen5.d(x_)


def _money(x_):
    import gen5; return gen5.money(x_)


def structural(w, q, g):
    blob = repr(q)
    for bad in ('None', 'nan', '{', '}', 'TODO', '  '):
        txt = q.get('text', '') + ' '.join(q.get('options', []) or []) + ' '.join(q.get('statements', []) or [])
        if bad in txt and not (bad in '{}' and 'ℝ \\' in txt):
            err(w, f'chuỗi lạ {bad!r} trong: {txt[:80]}')
    if q['kind'] == 'mc':
        o = q['options']
        if len(set(o)) != 4: err(w, 'phương án trùng')


def run(grades, nos):
    import collections
    for g in grades:
        mod = importlib.import_module('gen%d' % g)
        letters = collections.Counter()
        for no in nos:
            p = mod.paper(g * 1000 + no, no)
            for pi_, part in enumerate(p['parts']):
                for i, q in enumerate(part, 1):
                    w = f'Lớp {g} đề {no:02d} phần {pi_ + 1} câu {i}'
                    structural(w, q, g)
                    try:
                        if g == 12:
                            {'mc': v12_mc, 'tf': v12_tf, 'sa': v12_sa}[q['kind']](w, q)
                        elif g == 9:
                            v9(w, q)
                        else:
                            v5(w, q)
                    except Exception as e:
                        err(w, f'lỗi khi kiểm: {type(e).__name__}: {e}')
                    if q['kind'] == 'mc': letters[q['answer']] += 1
        print(f'Lớp {g}: phân bố đáp án trắc nghiệm {dict(sorted(letters.items()))}')
    print('\n'.join(errors) if errors else 'Không phát hiện lỗi.')
    return not errors


if __name__ == '__main__':
    gs = [int(z) for z in (sys.argv[1] if len(sys.argv) > 1 else '5,9,12').split(',')]
    nos = [int(z) for z in sys.argv[2].split(',')] if len(sys.argv) > 2 else range(1, 11)
    sys.exit(0 if run(gs, nos) else 1)
