"""Grade 12: 12 MC + 4 TF + 6 SA, TP.HCM matrix (Ch I 5đ, Ch II 2,75đ, Ch III 2,25đ)."""
from fractions import Fraction as F
import math
from common import *

M = MINUS


# ---------- cubic helpers ----------
def cubic(rng, need_int_values=True):
    """f(x) = a[x³ − 3/2 s x² + 3p x] + c with f'(x) = 3a(x − r1)(x − r2)."""
    while True:
        r1 = rng.randint(-3, 2)
        r2 = r1 + rng.choice([2, 4])
        if (r1 + r2) % 2: continue
        a = rng.choice([1, 1, -1])
        c = rng.randint(-4, 5)
        co = [a, F(-3 * a * (r1 + r2), 2), 3 * a * r1 * r2, c]
        if any(F(x).denominator != 1 for x in co): continue
        co = [int(x) for x in co]
        f = lambda x, co=co: co[0] * x ** 3 + co[1] * x ** 2 + co[2] * x + co[3]
        if max(abs(f(r1)), abs(f(r2))) > 40: continue
        return dict(a=a, r1=r1, r2=r2, co=co, f=f)


def iv(a, b):
    def e(v):
        if v == '-inf': return M + '∞'
        if v == 'inf': return '+∞'
        return num(v)
    return '(' + e(a) + '; ' + e(b) + ')'



INF = 10**9
def ivt(a, b):
    return (a, b)
def ivs(t):
    a, b = t
    return iv('-inf' if a == -INF else a, 'inf' if b == INF else b)
def pick_iv(rng, ctr, truths, cands, text, sol, check, fig=None):
    """truths: list of intervals where the property holds. One correct, 3 wrong not inside any truth."""
    inside = lambda c: any(t[0] <= c[0] and c[1] <= t[1] for t in truths)
    correct = rng.choice(truths)
    wrong = []
    for c in cands:
        if c[0] < c[1] and not inside(c) and c not in wrong:
            wrong.append(c)
    item = mc(rng, ctr, text, ivs(correct), [ivs(w) for w in wrong], sol.replace('@', ivs(correct)), check, fig)
    item['check']['ivopts'] = True
    return item


def mc(rng, ctr, text, correct, wrong, sol, check, fig=None):
    opts, ans = shuffle_options(rng, correct, wrong, ctr)
    return dict(kind='mc', text=text, options=opts, answer=ans, solution=sol, check=check, fig=fig)


# ---------- Part I, chapter I ----------
def mc_monotone(rng, ctr):
    k = cubic(rng)
    a, r1, r2, co = k['a'], k['r1'], k['r2'], k['co']
    ask_dec = rng.random() < .5
    inner = [(r1, r2)]; outer = [(-INF, r1), (r2, INF)]
    truths = inner if (a > 0) == ask_dec else outer
    cands = inner + outer + [(-r2, -r1), (r1 - 1, r2 + 1), (r1, INF), (-INF, r2), (r1 - 2, r1 + 1), (r2 - 1, r2 + 2), (0, r2 + 1)]
    rng.shuffle(cands)
    word = 'nghịch biến' if ask_dec else 'đồng biến'
    sign = 'âm' if ask_dec else 'dương'
    fp = poly([3 * co[0], 2 * co[1], co[2]])
    fac = f"{num(3*a)}{xfac(r1)}{xfac(r2)}"
    where = ('trên khoảng ' + ivs(inner[0])) if truths == inner else ('trên mỗi khoảng ' + ivs(outer[0]) + ' và ' + ivs(outer[1]))
    sol = f"y′ = {fp} = {fac}. y′ {sign} {where}. Chọn @."
    return pick_iv(rng, ctr, truths, cands, f'Hàm số y = {poly(co)} {word} trên khoảng nào dưới đây?', sol,
                   dict(t='mono', co=co, dec=ask_dec))


def xfac(r):
    return 'x' if r == 0 else f'(x {signed(-r)[1:]})'


def mc_extreme_text(rng, ctr):
    k = cubic(rng)
    a, r1, r2, co, f = k['a'], k['r1'], k['r2'], k['co'], k['f']
    xmax, xmin = (r1, r2) if a > 0 else (r2, r1)
    q = rng.choice(['xcd', 'xct', 'ycd', 'yct'])
    if q == 'xcd':
        text = f'Hàm số y = {poly(co)} đạt cực đại tại điểm nào?'
        correct = 'x = ' + num(xmax)
        wrong = ['x = ' + num(xmin), 'x = ' + num(f(xmax)), 'x = ' + num(-xmax), 'x = ' + num(xmax + 1)]
        val = xmax
    elif q == 'xct':
        text = f'Hàm số y = {poly(co)} đạt cực tiểu tại điểm nào?'
        correct = 'x = ' + num(xmin)
        wrong = ['x = ' + num(xmax), 'x = ' + num(f(xmin)), 'x = ' + num(-xmin), 'x = ' + num(xmin - 1)]
        val = xmin
    elif q == 'ycd':
        text = f'Giá trị cực đại của hàm số y = {poly(co)} bằng'
        correct = num(f(xmax))
        wrong = [num(f(xmin)), num(xmax), num(f(xmax) + 2), num(-f(xmax)), num(f(xmax) - 1)]
        val = f(xmax)
    else:
        text = f'Giá trị cực tiểu của hàm số y = {poly(co)} bằng'
        correct = num(f(xmin))
        wrong = [num(f(xmax)), num(xmin), num(f(xmin) - 2), num(-f(xmin)), num(f(xmin) + 1)]
        val = f(xmin)
    fp = poly([3 * co[0], 2 * co[1], co[2]])
    sol = (f"y′ = {fp}; y′ = 0 khi x = {num(r1)} hoặc x = {num(r2)}. y′ đổi dấu từ dương sang âm tại x = {num(xmax)} "
           f"và từ âm sang dương tại x = {num(xmin)}. Ta có y({num(xmax)}) = {num(f(xmax))}, y({num(xmin)}) = {num(f(xmin))}. Chọn {correct}.")
    return mc(rng, ctr, text, correct, wrong, sol, dict(t='ext', co=co, q=q, val=val))


def bbt_spec(rng):
    """Cubic-shaped table: x1 < x2, y at x1 and x2, sign a."""
    while True:
        x1 = rng.randint(-3, 1); x2 = x1 + rng.randint(1, 4)
        y1 = rng.randint(-2, 6); y2 = y1 - rng.randint(2, 7)
        a = rng.choice([1, 1, -1])
        if a < 0: y1, y2 = y2, y1     # now y1 is min at x1, y2 max at x2
        return dict(x1=x1, x2=x2, y1=y1, y2=y2, a=a)


def mc_bbt(rng, ctr):
    s = bbt_spec(rng)
    x1, x2, y1, y2, a = s['x1'], s['x2'], s['y1'], s['y2'], s['a']
    cd = (x1, y1) if a > 0 else (x2, y2)
    ct = (x2, y2) if a > 0 else (x1, y1)
    q = rng.choice(['ycd', 'xct', 'inc', 'roots'])
    head = 'Cho hàm số y = f(x) có bảng biến thiên như sau.'
    if q == 'ycd':
        text = head + ' Giá trị cực đại của hàm số đã cho bằng'
        correct = num(cd[1]); wrong = [num(cd[0]), num(ct[1]), num(ct[0]), num(cd[1] + 1)]
        sol = f'f′(x) đổi dấu từ + sang − tại x = {num(cd[0])}, giá trị cực đại là f({num(cd[0])}) = {num(cd[1])}.'
        val = cd[1]
    elif q == 'xct':
        text = head + ' Hàm số đã cho đạt cực tiểu tại'
        correct = 'x = ' + num(ct[0]); wrong = ['x = ' + num(cd[0]), 'x = ' + num(ct[1]), 'x = ' + num(cd[1]), 'x = ' + num(ct[0] + 1)]
        sol = f'f′(x) đổi dấu từ − sang + tại x = {num(ct[0])} nên hàm số đạt cực tiểu tại x = {num(ct[0])}.'
        val = ct[0]
    elif q == 'inc':
        text = head + ' Hàm số đã cho đồng biến trên khoảng nào dưới đây?'
        truths = [(-INF, x1), (x2, INF)] if a > 0 else [(x1, x2)]
        cands = [(x1, x2), (-INF, x1), (x2, INF), (min(y1, y2), max(y1, y2)), (-INF, x2), (x1, INF), (x1 - 1, x2 + 1)]
        rng.shuffle(cands)
        sol = 'Trên khoảng @, f′(x) > 0 nên hàm số đồng biến trên khoảng đó. Lưu ý khoảng đọc ở dòng x, không đọc ở dòng f(x).'
        it_ = pick_iv(rng, ctr, truths, cands, text, sol + ' Chọn @.', dict(t='bbt', s=s, q=q), fig=('bbt', s))
        return it_
    else:
        lo, hi = min(y1, y2), max(y1, y2)
        m = rng.choice([rng.randint(lo + 1, hi - 1) if hi - lo > 1 else hi + 1, hi + rng.randint(1, 3), lo, hi])
        n = 3 if lo < m < hi else 2 if m in (lo, hi) else 1
        text = head + f' Số nghiệm thực của phương trình f(x) = {num(m)} là'
        correct = str(n); wrong = [str(v) for v in (0, 1, 2, 3, 4) if v != n]
        sol = (f'Số nghiệm bằng số giao điểm của đồ thị với đường thẳng y = {num(m)}. '
               f'Hai giá trị cực trị là {num(lo)} và {num(hi)}, nên đường thẳng cắt đồ thị tại {n} điểm.')
        val = n
    item = mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='bbt', s=s, q=q, val=val), fig=('bbt', s))
    return item


def mc_graph(rng, ctr):
    # cubic with extremes at integer points and integer values
    while True:
        k = cubic(rng)
        f = k['f']
        if k['r2'] - k['r1'] == 2 and abs(f(k['r1'])) <= 5 and abs(f(k['r2'])) <= 5 and f(k['r1']) != 0 and f(k['r2']) != 0:
            break
    a, r1, r2 = k['a'], k['r1'], k['r2']
    xmax, xmin = (r1, r2) if a > 0 else (r2, r1)
    q = rng.choice(['dec', 'ycd', 'npt'])
    if q == 'dec':
        text = 'Cho hàm số y = f(x) có đồ thị như hình dưới. Hàm số nghịch biến trên khoảng nào?'
        truths = [(r1, r2)] if a > 0 else [(-INF, r1), (r2, INF)]
        lo, hi = min(f(r1), f(r2)), max(f(r1), f(r2))
        cands = [(r1, r2), (-INF, r1), (r2, INF), (lo, hi), (r1 - 1, r2 + 1), (-INF, r2), (r1, INF)]
        rng.shuffle(cands)
        return pick_iv(rng, ctr, truths, cands, text, 'Đồ thị đi xuống (từ trái sang phải) trên khoảng @. Chọn @.',
                       dict(t='graph', co=k['co'], q=q), fig=('graph', k['co'], r1, r2))
    elif q == 'ycd':
        text = 'Cho hàm số y = f(x) có đồ thị như hình dưới. Giá trị cực đại của hàm số bằng'
        correct = num(f(xmax)); wrong = [num(xmax), num(f(xmin)), num(xmin), num(f(xmax) + 1)]
        sol = f'Điểm cực đại của đồ thị là ({num(xmax)}; {num(f(xmax))}), nên giá trị cực đại là {num(f(xmax))}.'
        val = f(xmax)
    else:
        text = 'Cho hàm số y = f(x) có đồ thị như hình dưới. Đồ thị hàm số có bao nhiêu điểm cực trị?'
        correct = '2'; wrong = ['1', '3', '0', '4']
        sol = f'Đồ thị có một điểm cực đại ({num(xmax)}; {num(f(xmax))}) và một điểm cực tiểu ({num(xmin)}; {num(f(xmin))}).'
        val = 2
    return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='graph', co=k['co'], q=q, val=val), fig=('graph', k['co'], r1, r2))


def mc_asym(rng, ctr):
    while True:
        a, b = rng.randint(-5, 5), rng.randint(-6, 6)
        c, d = rng.choice([1, 1, 2, -1]), rng.randint(-6, 6)
        if a == 0 or d == 0 or a * d - b * c == 0 or F(-d, c).denominator != 1 and c != 2: continue
        break
    q = rng.choice(['v', 'h'])
    expr = f'({lin(a, b)})/({lin(c, d)})'
    if q == 'v':
        x0 = F(-d, c)
        correct = 'x = ' + num(x0); wrong = ['x = ' + num(-x0), 'y = ' + num(F(a, c)), 'x = ' + num(F(-b, a)), 'x = ' + num(F(a, c))]
        sol = f'Mẫu bằng 0 khi x = {num(x0)} và tử khác 0 tại đó, nên tiệm cận đứng là x = {num(x0)}.'
        text = f'Tiệm cận đứng của đồ thị hàm số y = {expr} là đường thẳng'
        val = x0
    else:
        y0 = F(a, c)
        correct = 'y = ' + num(y0); wrong = ['y = ' + num(-y0), 'x = ' + num(F(-d, c)), 'y = ' + num(F(b, d)), 'y = ' + num(y0 + 1)]
        sol = f'Khi x → ±∞, y → {num(a)}/{num(c)} = {num(y0)} (tỉ số hai hệ số của x), nên tiệm cận ngang là y = {num(y0)}.'.replace(f'{num(a)}/{num(c)} = {num(y0)}', num(y0) if c == 1 else f'{num(a)}/{num(c)} = {num(y0)}')
        text = f'Tiệm cận ngang của đồ thị hàm số y = {expr} là đường thẳng'
        val = y0
    return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='asym', a=a, b=b, c=c, d=d, q=q, val=val))


def mc_oblique(rng, ctr):
    while True:
        p, q, n = rng.randint(-4, 4), rng.randint(-6, 6), rng.choice([v for v in range(-3, 4) if v])
        rem = q + p * n + n * n
        if rem != 0: break
    k = p + n
    text = f'Tiệm cận xiên của đồ thị hàm số y = ({poly([1, p, q])})/({lin(1, -n)}) có phương trình là'
    correct = 'y = ' + lin(1, k); wrong = ['y = ' + lin(1, p), 'y = ' + lin(1, -k), 'y = ' + lin(1, k + 1), 'y = ' + lin(-1, k), 'x = ' + num(n)]
    sol = (f'Chia tử cho mẫu: y = {lin(1, k)} + {num(rem)}/({lin(1, -n)}). Phần phân thức dần về 0 khi x → ±∞ nên tiệm cận xiên là {correct}.'
           .replace('+ ' + M, M + ' '))
    sol = sol.replace(' + ' + M, ' ' + M + ' ')
    return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='obl', p=p, q=q, n=n))


def seg_extreme(k, rng):
    r1, r2, f = k['r1'], k['r2'], k['f']
    while True:
        m = rng.randint(r1 - 2, r1 + 1); n = rng.randint(r2 - 1, r2 + 2)
        if n - m >= 2: break
    cand = [x for x in (m, n, r1, r2) if m <= x <= n]
    vals = {x: f(x) for x in cand}
    return m, n, vals


def mc_segment(rng, ctr):
    k = cubic(rng)
    co, f = k['co'], k['f']
    m, n, vals = seg_extreme(k, rng)
    big = rng.random() < .5
    best = (max if big else min)(vals.values())
    word = 'lớn nhất' if big else 'nhỏ nhất'
    other = (min if big else max)(vals.values())
    wrong = [num(other)] + [num(v) for v in vals.values() if v != best] + [num(best + 1), num(best - 2), num(-best)]
    correct = num(best)
    crit = [x for x in (k['r1'], k['r2']) if m < x < n]
    sol = (f"y′ = {poly([3*co[0], 2*co[1], co[2]])}, y′ = 0 khi x = {num(k['r1'])} hoặc x = {num(k['r2'])}. "
           + 'Trên đoạn ' + f'[{num(m)}; {num(n)}] so sánh ' + ', '.join(f'y({num(x)}) = {num(v)}' for x, v in sorted(vals.items()))
           + f'. Giá trị {word} là {correct}.')
    text = f'Giá trị {word} của hàm số y = {poly(co)} trên đoạn [{num(m)}; {num(n)}] bằng'
    return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='seg', co=co, m=m, n=n, big=big, val=best))


# ---------- Part I, chapter II ----------
def vec(rng, lo=-5, hi=5):
    return tuple(rng.randint(lo, hi) for _ in range(3))


QUADS = [(1, 2, 2, 3), (2, 3, 6, 7), (1, 4, 8, 9), (4, 4, 7, 9), (2, 6, 9, 11), (6, 6, 7, 11), (2, 5, 14, 15), (3, 4, 12, 13)]


def mc_vector(rng, ctr, kind):
    if kind == 'comb':
        u, v = vec(rng), vec(rng)
        k = rng.choice([1, 2, 3, -1])
        r = tuple(k * a + b for a, b in zip(u, v))
        name = 'u + v' if k == 1 else ('2u + v' if k == 2 else '3u + v' if k == 3 else 'v − u')
        text = f'Trong không gian Oxyz, cho u = {pt(*u)} và v = {pt(*v)}. Tọa độ của vectơ {name} là'
        correct = pt(*r)
        wrong = [pt(*(a - b for a, b in zip(u, v))), pt(*(k * a - b for a, b in zip(u, v))), pt(*(a + k * b for a, b in zip(u, v))), pt(*(-x for x in r))]
        sol = f'Tính theo từng tọa độ: {name} = {correct}.'
        chk = dict(t='comb', u=u, v=v, k=k, val=r)
    elif kind == 'dot':
        u, v = vec(rng, -4, 4), vec(rng, -4, 4)
        d = sum(a * b for a, b in zip(u, v))
        text = f'Trong không gian Oxyz, cho u = {pt(*u)} và v = {pt(*v)}. Tích vô hướng u · v bằng'
        correct = num(d)
        wrong = [num(-d), num(d + 2), num(sum(a + b for a, b in zip(u, v))), num(d - 3)]
        sol = f'u · v = ' + ' + '.join(f'{num(a)}·{num(b)}'.replace(M, '(' + M, 1) + (')' if b < 0 else '') if False else f'({num(a)})·({num(b)})' for a, b in zip(u, v)) + f' = {correct}.'
        chk = dict(t='dot', u=u, v=v, val=d)
    elif kind == 'len':
        a, b, c, L = rng.choice(QUADS)
        u = [a, b, c]; rng.shuffle(u); u = tuple(x * rng.choice([1, -1]) for x in u)
        text = f'Trong không gian Oxyz, cho u = {pt(*u)}. Độ dài của vectơ u bằng'
        correct = num(L)
        wrong = [num(L * L), num(abs(u[0]) + abs(u[1]) + abs(u[2])), num(L + 2), '√' + num(abs(u[0]) + abs(u[1]) + abs(u[2]))]
        sol = f'|u| = √({num(u[0])}² + {num(u[1])}² + {num(u[2])}²) = √{L*L} = {L}.'.replace('(' + M, '((' + M).replace(M + '1²', M + '1)²')
        sol = f'|u| = √({u[0]**2} + {u[1]**2} + {u[2]**2}) = √{L*L} = {L}.'
        chk = dict(t='len', u=u, val=L)
    elif kind == 'mid':
        A, B = vec(rng, -6, 6), vec(rng, -6, 6)
        while any((a + b) % 2 for a, b in zip(A, B)):
            B = vec(rng, -6, 6)
        I = tuple(F(a + b, 2) for a, b in zip(A, B))
        text = f'Trong không gian Oxyz, cho hai điểm A{pt(*A)} và B{pt(*B)}. Tọa độ trung điểm của đoạn thẳng AB là'
        correct = pt(*I)
        wrong = [pt(*(b - a for a, b in zip(A, B))), pt(*(a + b for a, b in zip(A, B))), pt(*(F(b - a, 2) for a, b in zip(A, B))), pt(*(-x for x in I))]
        sol = f'Lấy trung bình cộng từng cặp tọa độ của A và B được {correct}.'
        chk = dict(t='mid', A=A, B=B, val=I)
    elif kind == 'oxyz':
        r = vec(rng)
        while 0 in r: r = vec(rng)
        expr = poly_ijk(r)
        text = f'Trong không gian Oxyz, cho OM = {expr}, với i, j, k là các vectơ đơn vị trên ba trục. Tọa độ điểm M là'
        correct = pt(*r)
        wrong = [pt(r[0], r[1], -r[2]), pt(-r[0], r[1], r[2]), pt(r[1], r[0], r[2]), pt(*(-x for x in r))]
        sol = f'Tọa độ của M chính là các hệ số của i, j, k theo thứ tự: M{correct}.'
        chk = dict(t='oxyz', r=r, val=r)
    elif kind == 'para':
        A, B, C = vec(rng), vec(rng), vec(rng)
        D = tuple(a + c - b for a, b, c in zip(A, B, C))
        text = f'Trong không gian Oxyz, cho A{pt(*A)}, B{pt(*B)}, C{pt(*C)}. Tọa độ điểm D để ABCD là hình bình hành là'
        correct = pt(*D)
        wrong = [pt(*(a + b - c for a, b, c in zip(A, B, C))), pt(*(b + c - a for a, b, c in zip(A, B, C))), pt(*(a - c + b for a, b, c in zip(A, B, C))), pt(*(c - a - b for a, b, c in zip(A, B, C)))]
        sol = f'ABCD là hình bình hành khi AD = BC (vectơ), tức D = A + C − B = {correct}.'
        chk = dict(t='para', A=A, B=B, C=C, val=D)
    else:  # projection
        r = vec(rng)
        while 0 in r: r = vec(rng)
        plane = rng.choice(['(Oxy)', '(Oyz)', '(Oxz)', 'Ox', 'Oy', 'Oz'])
        keep = {'(Oxy)': (1, 1, 0), '(Oyz)': (0, 1, 1), '(Oxz)': (1, 0, 1), 'Ox': (1, 0, 0), 'Oy': (0, 1, 0), 'Oz': (0, 0, 1)}[plane]
        P = tuple(a * k for a, k in zip(r, keep))
        what = 'mặt phẳng ' + plane if plane.startswith('(') else 'trục ' + plane
        text = f'Trong không gian Oxyz, hình chiếu vuông góc của điểm M{pt(*r)} lên {what} có tọa độ là'
        correct = pt(*P)
        others = [(1, 1, 0), (0, 1, 1), (1, 0, 1), (1, 0, 0), (0, 1, 0), (0, 0, 1)]
        wrong = [pt(*(a * k for a, k in zip(r, kk))) for kk in others if kk != keep] + [pt(*(-a * k for a, k in zip(r, keep)))]
        rng.shuffle(wrong)
        sol = f'Chiếu lên {what} thì giữ nguyên tọa độ ứng với {"mặt phẳng" if plane.startswith("(") else "trục"} đó, các tọa độ còn lại bằng 0: {correct}.'
        chk = dict(t='proj', r=r, keep=keep, val=P)
    return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', chk)


def poly_ijk(r):
    s = ''
    for i, (c, e) in enumerate(zip(r, 'ijk')):
        a = abs(c)
        body = ('' if a == 1 else str(a)) + e
        if i == 0:
            s = (M if c < 0 else '') + body
        else:
            s += (' − ' if c < 0 else ' + ') + body
    return s


# ---------- statistics ----------
def grouped(rng, k=5):
    start = rng.choice([0, 10, 20, 30, 40, 50, 150, 160, 5, 15])
    w = rng.choice([2, 4, 5, 10])
    while True:
        freq = [rng.randint(2, 18) for _ in range(k)]
        n = sum(freq)
        if 20 <= n <= 80 and n % 4 == 0: break
    edges = [start + i * w for i in range(k + 1)]
    return dict(edges=edges, freq=freq, w=w)


def g_mean(g):
    mids = [F(a + b, 2) for a, b in zip(g['edges'], g['edges'][1:])]
    n = sum(g['freq'])
    return sum(m * f for m, f in zip(mids, g['freq'])) / n


def g_var(g):
    mids = [F(a + b, 2) for a, b in zip(g['edges'], g['edges'][1:])]
    n = sum(g['freq']); x = g_mean(g)
    return sum(f * (m - x) ** 2 for m, f in zip(mids, g['freq'])) / n


def g_quart(g, which):
    n = sum(g['freq']); pos = F(which * n, 4)
    cum = 0
    for i, f in enumerate(g['freq']):
        if cum + f >= pos:
            a = g['edges'][i]
            return i, a + (pos - cum) / f * g['w']
        cum += f


def table_text(g, label, unit):
    return dict(head=[label] + [f'[{num(a)}; {num(b)})' for a, b in zip(g['edges'], g['edges'][1:])], row=[unit] + [str(f) for f in g['freq']])


CONTEXTS = [('Thời gian (phút)', 'Số học sinh', 'Thời gian tự học mỗi ngày của một nhóm học sinh được ghi lại như sau.'),
            ('Chiều cao (cm)', 'Số cây', 'Chiều cao của một số cây giống trong vườn ươm được ghi lại như sau.'),
            ('Quãng đường (km)', 'Số ngày', 'Quãng đường chạy bộ mỗi ngày của anh Nam trong một số ngày được ghi lại như sau.'),
            ('Cân nặng (kg)', 'Số bạn', 'Cân nặng của các bạn trong một câu lạc bộ thể thao được ghi lại như sau.'),
            ('Thời gian (phút)', 'Số khách', 'Thời gian chờ thanh toán của khách tại một siêu thị được ghi lại như sau.')]


def mc_stat(rng, ctr, kind):
    if kind == 'range':
        g = grouped(rng); lab, unit, intro = rng.choice(CONTEXTS)
        R = g['edges'][-1] - g['edges'][0]
        text = intro + ' Khoảng biến thiên của mẫu số liệu ghép nhóm này bằng'
        correct = num(R); wrong = [num(g['edges'][-2] - g['edges'][1]), num(g['w']), num(max(g['freq']) - min(g['freq'])), num(g['edges'][-1]), num(R - g['w'])]
        sol = f'Khoảng biến thiên = đầu mút phải nhóm cuối − đầu mút trái nhóm đầu = {num(g["edges"][-1])} − {num(g["edges"][0])} = {correct}.'
        return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='range', g=g, val=R), fig=('table', table_text(g, lab, unit)))
    if kind == 'iqr':
        q1 = F(rng.randint(10, 60), rng.choice([1, 2])); d = F(rng.randint(4, 30), rng.choice([1, 2])); q3 = q1 + d
        q2 = q1 + F(rng.randint(1, int(d * 2) - 1), 2) if d > 1 else q1 + d / 2
        text = f'Mẫu số liệu ghép nhóm có các tứ phân vị Q₁ = {num(q1)}, Q₂ = {num(q2)}, Q₃ = {num(q3)}. Khoảng tứ phân vị của mẫu số liệu bằng'
        correct = num(d); wrong = [num(q3 - q2), num(q2 - q1), num(q3 + q1), num(F(q3 - q1, 2)), num(q3)]
        sol = f'Δ<sub>Q</sub> = Q₃ − Q₁ = {num(q3)} − {num(q1)} = {correct}.'
        return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='iqr', q1=q1, q3=q3, val=d))
    if kind == 'sd':
        s = F(rng.randint(12, 45), 10) if rng.random() < .6 else F(rng.randint(2, 30))
        v = s * s
        text = f'Một mẫu số liệu ghép nhóm có phương sai bằng {num(v)}. Độ lệch chuẩn của mẫu số liệu này bằng'
        correct = num(s); wrong = [num(v * v) if v * v < 10000 else num(v * 2), num(v / 2), num(s * 2), num(s / 10) if s / 10 != s else num(s + 1), num(s + F(1, 10))]
        sol = f'Độ lệch chuẩn là căn bậc hai số học của phương sai: s = √{num(v)} = {correct}.'
        return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='sd', v=v, val=s))
    if kind == 'var':
        s = F(rng.randint(12, 45), 10) if rng.random() < .6 else F(rng.randint(2, 25))
        text = f'Một mẫu số liệu ghép nhóm có độ lệch chuẩn bằng {num(s)}. Phương sai của mẫu số liệu này bằng'
        correct = num(s * s); wrong = [num(s * 2), num(s), num(s * s * 2), num(s * s + 1)]
        if s.denominator == 1: wrong.append('√' + num(s))
        sol = f'Phương sai bằng bình phương độ lệch chuẩn: {num(s)}² = {correct}.'
        return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='var', s=s, val=s * s))
    if kind == 'mean':
        while True:
            g = grouped(rng, 4)
            x = g_mean(g)
            if (x * 100).denominator == 1: break
        lab, unit, intro = rng.choice(CONTEXTS)
        text = intro + ' Số trung bình của mẫu số liệu ghép nhóm này bằng'
        mids = [F(a + b, 2) for a, b in zip(g['edges'], g['edges'][1:])]
        correct = num(x)
        wrong = [num(sum(mids) / len(mids)), num(x + g['w'] / 2), num(x - 1), num(F(g['edges'][0] + g['edges'][-1], 2) + 1)]
        wrong = [w for w in wrong if w != correct] + [num(x + 2)]
        sol = ('Giá trị đại diện các nhóm là ' + '; '.join(num(m) for m in mids) + f'. Số trung bình = (tổng tích giá trị đại diện với tần số) : {sum(g["freq"])} = {correct}.')
        return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='mean', g=g, val=x), fig=('table', table_text(g, lab, unit)))
    # q1 group
    g = grouped(rng); lab, unit, intro = rng.choice(CONTEXTS)
    i, _ = g_quart(g, 1)
    groups = [f'[{num(a)}; {num(b)})' for a, b in zip(g['edges'], g['edges'][1:])]
    text = intro + ' Tứ phân vị thứ nhất Q₁ của mẫu số liệu thuộc nhóm nào?'
    correct = groups[i]; wrong = [x for j, x in enumerate(groups) if j != i]
    n = sum(g['freq']); cum = sum(g['freq'][:i])
    if i == 0:
        sol = f'Cỡ mẫu n = {n}, n/4 = {num(F(n, 4))}. Ngay nhóm đầu tiên đã có tần số {g["freq"][0]} ≥ {num(F(n, 4))}, nên Q₁ thuộc nhóm {correct}.'
    else:
        sol = f'Cỡ mẫu n = {n}, n/4 = {num(F(n, 4))}. Cộng dồn tần số: hết nhóm thứ {i} được {cum} < {num(F(n, 4))}, hết nhóm {correct} được {cum + g["freq"][i]} ≥ {num(F(n, 4))}. Vậy Q₁ thuộc nhóm {correct}.'
    return mc(rng, ctr, text, correct, wrong, sol + ' Chọn ' + correct + '.', dict(t='q1g', g=g, val=i), fig=('table', table_text(g, lab, unit)))


# ---------- Part II ----------
def tf(text, stmts, truths, sol, check, fig=None):
    return dict(kind='tf', text=text, statements=stmts, truths=truths, answer=''.join('Đ' if t else 'S' for t in truths), solution=sol, check=check, fig=fig)


def tf_cubic(rng):
    k = cubic(rng)
    a, r1, r2, co, f = k['a'], k['r1'], k['r2'], k['co'], k['f']
    fp = [3 * co[0], 2 * co[1], co[2]]
    xmax, xmin = (r1, r2) if a > 0 else (r2, r1)
    t = [rng.random() < .6 for _ in range(4)]
    s1 = f"f′(x) = {poly(fp if t[0] else [3*co[0], co[1], co[2]] if co[1] != 0 else [3*co[0], 0, co[2] + 1])}"
    dec = iv(r1, r2) if a > 0 else iv(r2, 'inf')
    s2 = f'Hàm số nghịch biến trên khoảng {dec if t[1] else (iv(r2, "inf") if a > 0 else iv(r1, r2))}.'
    ycd = f(xmax)
    s3 = f'Giá trị cực đại của hàm số bằng {num(ycd if t[2] else f(xmin))}.'
    m, n, vals = seg_extreme(k, rng)
    mn = min(vals.values())
    wrongmn = sorted(set(vals.values()) - {mn}) or [mn - 1]
    s4 = f'Giá trị nhỏ nhất của hàm số trên đoạn [{num(m)}; {num(n)}] bằng {num(mn if t[3] else wrongmn[0])}.'
    sol = (f"a) f′(x) = {poly(fp)}. b) f′(x) = 0 khi x = {num(r1)} hoặc x = {num(r2)}; f′(x) < 0 trên {dec} nên hàm số nghịch biến trên khoảng này. "
           f"c) Hàm số đạt cực đại tại x = {num(xmax)}, giá trị cực đại f({num(xmax)}) = {num(ycd)}. "
           f"d) So sánh " + ', '.join(f'f({num(x)}) = {num(v)}' for x, v in sorted(vals.items())) + f'; giá trị nhỏ nhất là {num(mn)}.')
    if a < 0:
        sol = sol.replace(f'f′(x) < 0 trên {dec}', f'f′(x) < 0 trên mỗi khoảng {iv("-inf", r1)} và {dec}')
    return tf(f'Cho hàm số f(x) = {poly(co)}.', ['a) ' + s1 + '.', 'b) ' + s2, 'c) ' + s3, 'd) ' + s4], t, sol,
              dict(t='tfcubic', co=co, stm=[s1, s2, s3, s4], m=m, n=n))


def tf_rational(rng):
    while True:
        a, b, d = rng.randint(-4, 4), rng.randint(-6, 6), rng.choice([v for v in range(-4, 5) if v])
        if a and a * d - b != 0 and F(b, d).denominator in (1, 2): break
    t = [rng.random() < .6 for _ in range(4)]
    s1 = f'Tập xác định của hàm số là ℝ \\ {{{num(-d if t[0] else d)}}}.'
    s2 = f'Đồ thị hàm số có tiệm cận ngang là đường thẳng y = {num(a if t[1] else -a)}.'
    D = a * d - b
    inc = D > 0
    s3 = f'Hàm số {"đồng" if inc == t[2] else "nghịch"} biến trên từng khoảng xác định.'
    y0 = F(b, d)
    s4 = f'Đồ thị hàm số cắt trục tung tại điểm có tung độ bằng {num(y0 if t[3] else -y0 if y0 else 1)}.'
    sol = (f'a) Mẫu x {signed(d)[1:]} ≠ 0 ⇔ x ≠ {num(-d)}. b) Khi x → ±∞, y → {num(a)}. '
           f'c) y′ = {num(D)}/({lin(1, d)})² {">" if inc else "<"} 0 với mọi x ≠ {num(-d)}, nên hàm số {"đồng" if inc else "nghịch"} biến trên từng khoảng xác định. '
           f'd) Thay x = 0 được y = {num(b)}/{num(d)} = {num(y0)}.').replace('/' + M, '/(' + M)
    sol = sol.replace(f'/({M}{num(abs(d))} = ', f'/({M}{num(abs(d))}) = ')
    return tf(f'Cho hàm số y = ({lin(a, b)})/({lin(1, d)}).', ['a) ' + s1, 'b) ' + s2, 'c) ' + s3, 'd) ' + s4], t, sol,
              dict(t='tfrat', a=a, b=b, d=d, stm=[s1, s2, s3, s4]))


def tf_box(rng):
    L = rng.choice([6, 12, 18, 24, 30, 36])
    t = [rng.random() < .6 for _ in range(4)]
    s1 = f'Điều kiện của x là 0 < x < {num(F(L, 2) if t[0] else L)}.'
    s2 = f'Thể tích hộp là V(x) = x({num(L)} − 2x)²' if t[1] else f'Thể tích hộp là V(x) = x²({num(L)} − 2x)'
    s3 = f'V′(x) = ({num(L)} − 2x)({num(L)} − 6x)' if t[2] else f'V′(x) = ({num(L)} − 2x)({num(L)} − 4x)'
    Vmax = F(2 * L ** 3, 27)
    s4 = f'Thể tích lớn nhất của hộp là {num(Vmax if t[3] else F(L**3, 16))} dm³.'
    sol = (f'a) Cần x > 0 và {num(L)} − 2x > 0 nên 0 < x < {num(F(L,2))}. b) Đáy là hình vuông cạnh {num(L)} − 2x, chiều cao x, nên V(x) = x({num(L)} − 2x)². '
           f'c) V′(x) = ({num(L)} − 2x)² − 4x({num(L)} − 2x) = ({num(L)} − 2x)({num(L)} − 6x). '
           f'd) Trên (0; {num(F(L,2))}), V′(x) đổi dấu từ dương sang âm tại x = {num(F(L,6))}, nên V lớn nhất bằng V({num(F(L,6))}) = {num(F(L,6))}·{num(F(2*L,3))}² = {num(Vmax)} dm³.')
    text = (f'Từ một tấm bìa hình vuông cạnh {num(L)} dm, bạn Minh cắt bỏ ở bốn góc bốn hình vuông bằng nhau cạnh x (dm) rồi gấp lại thành '
            'một chiếc hộp không nắp có đáy là hình vuông.')
    return tf(text, ['a) ' + s1, 'b) ' + s2 + '.', 'c) ' + s3 + '.', 'd) ' + s4], t, sol, dict(t='tfbox', L=L, truths=t))


def tf_motion(rng):
    k = rng.choice([2, 3, 4, 5, 6])
    c = rng.choice([1, 2, 3])
    # s(t) = −t³/3 + k t² + c t, v = −t² + 2kt + c, a = −2t + 2k
    T = rng.randint(1, 2 * k - 1)
    vT = -T * T + 2 * k * T + c
    t = [rng.random() < .6 for _ in range(4)]
    s1 = f'v(t) = −t² + {2*k}t + {c}' if t[0] else f'v(t) = −t² + {k}t + {c}'
    s2 = f'Tại thời điểm t = {T} giây, vận tốc của vật bằng {num(vT if t[1] else vT + 2)} m/s.'
    vmax = k * k + c
    s3 = f'Vận tốc của vật lớn nhất tại thời điểm t = {num(k if t[2] else 2 * k)} giây.'
    s4 = f'Vận tốc lớn nhất của vật trong 10 giây đầu là {num(vmax if t[3] else vmax + c)} m/s.'
    sol = (f'a) v(t) = s′(t) = −t² + {2*k}t + {c}. b) v({T}) = −{T*T} + {2*k*T} + {c} = {num(vT)}. '
           f'c) v′(t) = −2t + {2*k} = 0 khi t = {k}; v′ đổi dấu từ dương sang âm nên v lớn nhất tại t = {k}. '
           f'd) Trên [0; 10] so sánh v(0) = {c}, v({k}) = {vmax}, v(10) = {num(-100 + 20*k + c)}; lớn nhất là {vmax} m/s.')
    text = (f'Một vật chuyển động theo quy luật s(t) = −(1/3)t³ + {k}t² + {c}t, trong đó t (giây) là thời gian tính từ lúc bắt đầu '
            'chuyển động (0 ≤ t ≤ 10) và s (mét) là quãng đường vật đi được. Gọi v(t) là vận tốc của vật tại thời điểm t.')
    return tf(text, ['a) ' + s1 + '.', 'b) ' + s2, 'c) ' + s3, 'd) ' + s4], t, sol, dict(t='tfmotion', k=k, c=c, T=T, truths=t))


def tf_space(rng):
    while True:
        A = vec(rng, -4, 4)
        a, b, c, L = rng.choice(QUADS)
        d = [a, b, c]; rng.shuffle(d); d = [x * rng.choice([1, -1]) for x in d]
        B = tuple(x + y for x, y in zip(A, d))
        C = vec(rng, -4, 4)
        if C != A and C != B and all((x + y + z) % 3 == 0 for x, y, z in zip(A, B, C)):
            break
    t = [rng.random() < .6 for _ in range(4)]
    AB = tuple(d)
    s1 = f'AB = {pt(*AB) if t[0] else pt(*(-x for x in AB))} (vectơ).'
    s2 = f'Độ dài đoạn thẳng AB bằng {num(L if t[1] else L * L)}.'
    G = tuple(F(x + y + z, 3) for x, y, z in zip(A, B, C))
    s3 = f'Trọng tâm tam giác ABC là G{pt(*G) if t[2] else pt(*(x + y + z for x, y, z in zip(A, B, C)))}.'
    AC = tuple(y - x for x, y in zip(A, C))
    dot = sum(x * y for x, y in zip(AB, AC))
    s4 = f'Tích vô hướng của hai vectơ AB và AC bằng {num(dot if t[3] else -dot if dot else 1)}.'
    sol = (f'a) AB = B − A = {pt(*AB)}. b) AB = √({AB[0]**2} + {AB[1]**2} + {AB[2]**2}) = {L}. '
           f'c) G = ((x<sub>A</sub> + x<sub>B</sub> + x<sub>C</sub>)/3; …) = {pt(*G)}. d) AC = {pt(*AC)}, AB · AC = {num(dot)}.')
    return tf(f'Trong không gian Oxyz, cho ba điểm A{pt(*A)}, B{pt(*B)} và C{pt(*C)}.', ['a) ' + s1, 'b) ' + s2, 'c) ' + s3, 'd) ' + s4], t, sol,
              dict(t='tfspace', A=A, B=B, C=C, truths=t, stm=[s1, s2, s3, s4]))


def tf_stats(rng):
    while True:
        g = grouped(rng)
        x = g_mean(g)
        if (x * 100).denominator == 1: break
    lab, unit, intro = rng.choice(CONTEXTS)
    t = [rng.random() < .6 for _ in range(4)]
    R = g['edges'][-1] - g['edges'][0]
    s1 = f'Khoảng biến thiên của mẫu số liệu là {num(R if t[0] else R - g["w"])}.'
    s2 = f'Số trung bình của mẫu số liệu là {num(x if t[1] else x + g["w"] / 2)}.'
    _, q1 = g_quart(g, 1)
    s3 = f'Tứ phân vị thứ nhất của mẫu số liệu (làm tròn đến hàng phần trăm) bằng {vn(float(q1 if t[2] else q1 + 1), 2)}.'
    sd = math.sqrt(g_var(g))
    s4 = f'Độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm) bằng {vn(round(sd if t[3] else sd + .5, 2), 2)}.'
    n = sum(g['freq'])
    sol = (f'a) R = {num(g["edges"][-1])} − {num(g["edges"][0])} = {num(R)}. b) Cỡ mẫu n = {n}, số trung bình x̄ = {num(x)}. '
           f'c) n/4 = {num(F(n,4))}; Q₁ ≈ {vn(float(q1), 2)}. d) Phương sai s² ≈ {vn(float(g_var(g)), 4)}, độ lệch chuẩn s ≈ {vn(round(sd, 2), 2)}.')
    return tf(intro, ['a) ' + s1, 'b) ' + s2, 'c) ' + s3, 'd) ' + s4], t, sol, dict(t='tfstats', g=g, stm=[s1, s2, s3, s4], truths=t), fig=('table', table_text(g, lab, unit)))


# ---------- Part III ----------
def sa(text, ans, sol, check, fig=None):
    assert short_ok(ans), ans
    return dict(kind='sa', text=text, answer=ans, solution=sol, check=check, fig=fig)


def sa_segment(rng):
    k = cubic(rng)
    m, n, vals = seg_extreme(k, rng)
    big = rng.random() < .5
    best = (max if big else min)(vals.values())
    word = 'lớn nhất' if big else 'nhỏ nhất'
    co = k['co']
    sol = (f"y′ = {poly([3*co[0], 2*co[1], co[2]])} = 0 khi x = {num(k['r1'])} hoặc x = {num(k['r2'])}. So sánh "
           + ', '.join(f'y({num(x)}) = {num(v)}' for x, v in sorted(vals.items())) + f'. Đáp số: {num(best)}.')
    return sa(f'Tìm giá trị {word} của hàm số y = {poly(co)} trên đoạn [{num(m)}; {num(n)}].', num(best), sol, dict(t='seg', co=co, m=m, n=n, big=big, val=best))


def sa_fence(rng):
    L = rng.choice([40, 48, 60, 80, 100, 120])
    # rectangle along river, fence 3 sides: x (perpendicular) twice, L-2x parallel. Area x(L-2x), max at x=L/4, area L²/8
    A = F(L * L, 8)
    sol = (f'Gọi x (m) là cạnh vuông góc với bờ sông (0 < x < {L//2}), cạnh còn lại là {L} − 2x. Diện tích S(x) = x({L} − 2x), '
           f'S′(x) = {L} − 4x = 0 khi x = {num(F(L,4))}, S′ đổi dấu từ dương sang âm. S lớn nhất bằng {num(F(L,4))}·{num(F(L,2))} = {num(A)} m².')
    text = (f'Bác Tư có {L} m lưới để rào một mảnh đất hình chữ nhật sát bờ sông; cạnh sát bờ sông không cần rào. '
            'Diện tích lớn nhất của mảnh đất rào được là bao nhiêu mét vuông?')
    return sa(text, num(A), sol, dict(t='fence', L=L, val=A))


def sa_crit(rng):
    pts = rng.sample(range(-4, 6), 3)
    e = rng.sample([1, 2, 3], 3)
    fac = ''.join(f'(x {signed(-p)[1:]})' + (SUP[k] if k > 1 else '') for p, k in zip(pts, e))
    fac = fac.replace('(x + 0)', 'x').replace('(x − 0)', 'x')
    cnt = sum(1 for k in e if k % 2)
    sol = (f'f′(x) chỉ đổi dấu khi đi qua nghiệm bội lẻ. Các nghiệm ' + ', '.join(f'x = {num(p)} (bội {k})' for p, k in zip(pts, e))
           + f'; có {cnt} nghiệm bội lẻ. Đáp số: {cnt}.')
    return sa(f'Cho hàm số y = f(x) có đạo hàm f′(x) = {fac} với mọi x ∈ ℝ. Hàm số đã cho có bao nhiêu điểm cực trị?', str(cnt), sol, dict(t='crit', pts=pts, e=e, val=cnt))


def sa_asym(rng):
    while True:
        b = rng.choice([1, 2, 3, 4]); x0 = rng.choice([v for v in range(-4, 5) if v]); y0 = rng.choice([v for v in range(-4, 5) if v])
        c = -b * x0
        a = y0 * b
        if abs(c) <= 12: break
    d = rng.choice([1, 2, 3, -1, -2])
    # y = (a x + d)/(b x + c): TCĐ x = −c/b = x0, TCN y = a/b = y0
    if a * c - d * b == 0: d += 1
    sol = f'Tiệm cận đứng x = {num(F(-c, b))} cho b = {num(b)} (vì −{c}/b = {x0}). Tiệm cận ngang y = a/b = {num(y0)} cho a = {num(a)}. Vậy a + b = {num(a + b)}.'
    sol = (f'Tiệm cận đứng: bx {signed(c)[1:]} = 0 ⇔ x = {num(-c)}/b, nên {num(-c)}/b = {num(x0)}, suy ra b = {num(b)}. '
           f'Tiệm cận ngang: y = a/b = {num(y0)}, suy ra a = {num(a)}. Vậy a + b = {num(a + b)}.').replace('/b = ', '/b = ')
    text = f'Biết đồ thị hàm số y = (ax {signed(d)[1:]})/(bx {signed(c)[1:]}) có tiệm cận đứng x = {num(x0)} và tiệm cận ngang y = {num(y0)}. Tính a + b.'
    return sa(text, num(a + b), sol, dict(t='saasym', a=a, b=b, c=c, d=d, x0=x0, y0=y0, val=a + b))


def sa_motion(rng):
    k = rng.choice([2, 3, 4, 5]); c = rng.randint(1, 9)
    # v(t) = t² − 2kt + c +k² ... min of v: v = 3t² ... use s(t) = t³ − 3k t² + 20 t, v = 3t² − 6kt + 20, min at t=k: 20 − 3k²
    base = 3 * k * k + rng.randint(2, 14)
    vmin = base - 3 * k * k
    sol = (f'v(t) = s′(t) = 3t² − {6*k}t + {base}; v′(t) = 6t − {6*k} = 0 khi t = {k}, v′ đổi dấu từ âm sang dương. '
           f'Vận tốc nhỏ nhất là v({k}) = {3*k*k} − {6*k*k} + {base} = {vmin} m/s.')
    text = (f'Một chất điểm chuyển động theo phương trình s(t) = t³ − {3*k}t² + {base}t, với t (giây) là thời gian và s (mét) là quãng đường. '
            'Vận tốc nhỏ nhất của chất điểm bằng bao nhiêu mét trên giây?')
    return sa(text, num(vmin), sol, dict(t='samotion', k=k, base=base, val=vmin))


def sa_perp(rng):
    while True:
        u = vec(rng, -4, 4); a, b = rng.randint(-4, 4), rng.randint(-4, 4)
        # v = (a; m; b) ; u·v = u0 a + u1 m + u2 b = 0
        if u[1] == 0: continue
        m = F(-(u[0] * a + u[2] * b), u[1])
        if (m * 10).denominator == 1 and short_ok(num(m)): break
    sol = f'u ⊥ v ⇔ u · v = 0 ⇔ {num(u[0])}·{num(a)} + {num(u[1])}·m + {num(u[2])}·{num(b)} = 0 ⇔ m = {num(m)}.'.replace('·' + M, '·(' + M)
    sol = f'u ⊥ v ⇔ u · v = 0 ⇔ ({num(u[0])})({num(a)}) + ({num(u[1])})m + ({num(u[2])})({num(b)}) = 0 ⇔ m = {num(m)}.'
    return sa(f'Trong không gian Oxyz, cho u = {pt(*u)} và v = ({num(a)}; m; {num(b)}). Tìm m để u vuông góc với v.', num(m), sol, dict(t='perp', u=u, a=a, b=b, val=m))


def sa_drone(rng):
    A = (rng.randint(50, 200), rng.randint(50, 250), F(rng.randint(30, 90), 10))
    d = (rng.choice([-12, -10, -8, 6, 8, 10]), rng.choice([-6, -5, 5, 4, 7]), 0)
    t = rng.randint(3, 9)
    D = tuple(a + t * x for a, x in zip(A, d))
    dist = math.sqrt(sum(float(x) ** 2 for x in D))
    ans = str(round(dist))
    sol = (f'Mỗi phút máy bay dịch chuyển {pt(*d)}, nên sau {t} phút nó ở điểm D{pt(*D)}. '
           f'Khoảng cách OD = √({num(D[0])}² + {num(D[1])}² + {num(D[2])}²) ≈ {vn(dist, 2)} ≈ {ans} km.').replace('(' + M, '((' + M)
    sol = (f'Mỗi phút máy bay dịch chuyển {pt(*d)}, nên sau {t} phút nó ở điểm D{pt(*D)}. '
           f'Khoảng cách OD = √({float(D[0])**2:g} + {float(D[1])**2:g} + {float(D[2])**2:g}) ≈ {vn(dist, 2)} ≈ {ans} km.'.replace('.', ',').replace('km,', 'km.').replace(', Khoảng', '. Khoảng'))
    text = (f'Trong không gian Oxyz (đơn vị trên mỗi trục là kilômét), một trạm ra đa đặt tại gốc O. Một máy bay đang ở điểm A{pt(*A)} '
            f'và bay thẳng đều, mỗi phút dịch chuyển theo vectơ {pt(*d)}. Sau {t} phút, máy bay cách trạm ra đa bao nhiêu kilômét (làm tròn đến hàng đơn vị)?')
    return sa(text, ans, sol, dict(t='drone', A=A, d=d, tt=t, val=round(dist)))


def sa_angle(rng):
    while True:
        u, v = vec(rng, -3, 3), vec(rng, -3, 3)
        nu = sum(x * x for x in u); nv = sum(x * x for x in v)
        if nu == 0 or nv == 0: continue
        dot = sum(x * y for x, y in zip(u, v))
        c = dot / math.sqrt(nu * nv)
        ang = math.degrees(math.acos(c))
        if abs(ang - round(ang)) < .45 and 0 < ang < 180 and abs(ang - round(ang)) > .02 or ang in (60, 120, 45, 135, 90):
            break
    ans = str(round(ang))
    sol = f'cos(u, v) = (u · v)/(|u|·|v|) = {num(dot)}/(√{nu}·√{nv}) ≈ {vn(c, 4)}, nên góc ≈ {vn(ang, 2)}° ≈ {ans}°.'
    return sa(f'Trong không gian Oxyz, cho u = {pt(*u)} và v = {pt(*v)}. Tính số đo góc giữa hai vectơ u và v (đơn vị độ, làm tròn đến hàng đơn vị).', ans, sol, dict(t='angle', u=u, v=v, val=round(ang)))


def sa_para(rng):
    A, B, C = vec(rng), vec(rng), vec(rng)
    D = tuple(a + c - b for a, b, c in zip(A, B, C))
    s = sum(D)
    sol = f'ABCD là hình bình hành ⇔ AD = BC (vectơ) ⇔ D = A + C − B = {pt(*D)}. Tổng a + b + c = {num(s)}.'
    return sa(f'Trong không gian Oxyz, cho A{pt(*A)}, B{pt(*B)}, C{pt(*C)}. Biết D(a; b; c) là điểm sao cho ABCD là hình bình hành. Tính a + b + c.', num(s), sol, dict(t='sapara', A=A, B=B, C=C, val=s))


def sa_stats(rng):
    g = grouped(rng)
    lab, unit, intro = rng.choice(CONTEXTS)
    kind = rng.choice(['sd', 'q3'])
    if kind == 'sd':
        sd = math.sqrt(g_var(g))
        dp = 2 if sd < 10 else 1
        ans = vn(round(sd, dp), dp)
        sol = f'Số trung bình x̄ = {vn(float(g_mean(g)), 4)}; phương sai s² ≈ {vn(float(g_var(g)), 4)}; độ lệch chuẩn s ≈ {ans}.'
        text = intro + f' Tính độ lệch chuẩn của mẫu số liệu ghép nhóm này (làm tròn đến hàng phần {"trăm" if dp == 2 else "mười"}).'
        val = round(sd, dp)
    else:
        i, q3 = g_quart(g, 3)
        dp = 1 if abs(float(q3)) < 100 else 0
        ans = vn(round(float(q3), dp), dp) if dp else str(round(float(q3)))
        n = sum(g['freq'])
        sol = (f'n = {n}, 3n/4 = {num(F(3*n,4))}. Q₃ thuộc nhóm [{num(g["edges"][i])}; {num(g["edges"][i+1])}); '
               f'Q₃ = {num(g["edges"][i])} + ({num(F(3*n,4))} − {sum(g["freq"][:i])})/{g["freq"][i]} · {g["w"]} ≈ {ans}.')
        text = intro + f' Tính tứ phân vị thứ ba Q₃ của mẫu số liệu ghép nhóm này (làm tròn đến hàng {"phần mười" if dp else "đơn vị"}).'
        val = round(float(q3), dp)
    if not short_ok(ans):
        return sa_stats(rng)
    return sa(text, ans, sol, dict(t='sastats', g=g, kind=kind, val=val), fig=('table', table_text(g, lab, unit)))


def paper(seed, no):
    import random
    rng = random.Random(seed)
    ctr = {k: 0 for k in 'ABCD'}
    p1 = [mc_monotone(rng, ctr), mc_extreme_text(rng, ctr), mc_bbt(rng, ctr), mc_graph(rng, ctr),
          rng.choice([mc_asym, mc_oblique])(rng, ctr), rng.choice([mc_segment, mc_asym if False else mc_segment])(rng, ctr)]
    if p1[4]['check']['t'] == 'obl' and rng.random() < .5:
        p1[5] = mc_asym(rng, ctr)
    for kind in rng.sample(['comb', 'dot', 'len', 'mid', 'oxyz', 'para', 'proj'], 3):
        p1.append(mc_vector(rng, ctr, kind))
    for kind in rng.sample(['range', 'iqr', 'sd', 'var', 'mean', 'q1g'], 3):
        p1.append(mc_stat(rng, ctr, kind))
    two = rng.sample([tf_cubic, tf_rational, tf_box, tf_motion], 2)
    if tf_cubic not in two and rng.random() < .6:
        two[0] = tf_cubic
    p2 = [f(rng) for f in two] + [tf_space(rng), tf_stats(rng)]
    p3 = [f(rng) for f in rng.sample([sa_segment, sa_fence, sa_crit, sa_asym, sa_motion], 3)]
    p3 += [f(rng) for f in rng.sample([sa_perp, sa_drone, sa_angle, sa_para], 2)]
    p3.append(sa_stats(rng))
    return dict(grade=12, no=no, code='12%02d' % no, parts=[p1, p2, p3])
