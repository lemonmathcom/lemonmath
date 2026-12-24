"""Toán 9 Hải Phòng: 12 câu nhiều lựa chọn (3đ) + 4 câu đúng sai (4đ) + 6 câu trả lời ngắn (3đ), 90 phút.

Thứ tự chủ đề từng câu theo các bộ đề ôn "chuẩn ma trận Sở GD&ĐT Hải Phòng" (xem README.md). Câu, số liệu, tình huống đều soạn mới.
"""
from fractions import Fraction as F
import math
import random
from uniq import draw
from common import MINUS as M, vn, num, pt, lin, signed, SUP, shuffle_options, short_ok

TRIPLES = [(3, 4, 5), (6, 8, 10), (5, 12, 13), (9, 12, 15), (8, 15, 17), (12, 16, 20), (7, 24, 25), (15, 20, 25), (10, 24, 26)]


def mc(rng, ctr, text, correct, wrong, sol, check, fig=None):
    opts, ans = shuffle_options(rng, correct, wrong, ctr)
    return dict(kind='mc', text=text, options=opts, answer=ans, solution=sol, check=check, fig=fig)


def tf(text, items, check, fig=None):
    """items = [(statement, truth, explanation)] for a) … d)."""
    st = [f'{l}) {s}' for l, (s, _, _) in zip('abcd', items)]
    truths = [bool(t) for _, t, _ in items]
    sol = ' '.join(f'{l}) {e}' for l, (_, _, e) in zip('abcd', items))
    return dict(kind='tf', text=text, statements=st, truths=truths, answer=''.join('Đ' if t else 'S' for t in truths), solution=sol, check=check, fig=fig)


def sa(text, ans, sol, check, fig=None):
    assert short_ok(ans), ans
    return dict(kind='sa', text=text, answer=ans, solution=sol, check=check, fig=fig)


def flags(rng):
    """Four truth values, never all the same."""
    while True:
        t = [rng.random() < .55 for _ in range(4)]
        if 1 <= sum(t) <= 3:
            return t


def r1(x, dp=1):
    return vn(round(x + 1e-9, dp), dp)


def deg(a):
    return math.radians(a)


def far(x, dp=1, tol=.08):
    """The rounded value is not close to a tie, so nobody loses the point to a different calculator."""
    y = abs(x) * 10 ** dp
    return abs(y - math.floor(y) - .5) > tol and (dp == 0 or round(y) % 10 != 0)      # nor does it end in 0 (16,0)


def money(n):
    s = str(int(n))
    out = ''
    while len(s) > 3:
        out = '\u00a0' + s[-3:] + out
        s = s[:-3]
    return s + out


def sq(c, m):
    """c√m"""
    return (M if c < 0 else '') + ('' if abs(c) == 1 else str(abs(c))) + f'√{m}'


def system(a, b):
    return f'<sys>{a}|{b}</sys>'


def two(a, b, x='x', y='y'):
    """ax + by"""
    s = lin(a, 0, x) if a else ''
    if b:
        t = ('' if abs(b) == 1 else num(abs(b))) + y
        s = (s + (' − ' if b < 0 else ' + ') + t) if s else (M if b < 0 else '') + t
    return s


# ---------------------------------------------------------------- phần I
def p1(rng, c, v):
    if v == 0:
        n = rng.choice([5, 6, 7, 8, 9, 11, 12])
        return mc(rng, c, f'Căn bậc hai số học của {n*n} là', str(n), [f'{M}{n}', f'{n} và {M}{n}', num(F(n * n, 2)), str(n * n * n * n)],
                  f'Căn bậc hai số học của số dương a là số dương √a. Vì {n} > 0 và {n}² = {n*n} nên √{n*n} = {n}.', dict(t='root2', n=n * n))
    if v == 1:
        n = rng.choice([2, 3, 4, 5, 6, 10])
        return mc(rng, c, f'Căn bậc ba của {M}{n**3} là', f'{M}{n}', [str(n), f'{n} và {M}{n}', num(F(-n ** 3, 3)), 'không tồn tại'],
                  f'Vì ({M}{n})³ = {M}{n**3} nên ∛({M}{n**3}) = {M}{n}. Mỗi số thực đều có đúng một căn bậc ba.', dict(t='root3', n=-n ** 3))
    if v == 2:
        a, b, k = rng.choice([4, 5, 6, 7]), rng.choice([8, 9, 10]), rng.choice([2, 3, 4])
        good = f'Căn bậc ba của {M}{k**3} là {M}{k}.'
        return mc(rng, c, 'Khẳng định nào sau đây đúng?', good,
                  [f'Căn bậc hai số học của {a*a} là {M}{a}.', f'Số {M}{b*b} có hai căn bậc hai là {b} và {M}{b}.', 'Số 0 không có căn bậc hai.'],
                  f'({M}{k})³ = {M}{k**3} nên căn bậc ba của {M}{k**3} là {M}{k}. Căn bậc hai số học không âm; số âm không có căn bậc hai; số 0 có một căn bậc hai là 0.',
                  dict(t='claim', good=good))
    if v == 3:
        n = rng.choice([4, 5, 7, 8, 9, 12, 15])
        return mc(rng, c, f'Các căn bậc hai của {n*n} là', f'{n} và {M}{n}', [str(n), f'{M}{n}', f'{n*n} và {M}{n*n}', num(F(n * n, 2))],
                  f'Vì {n}² = ({M}{n})² = {n*n} nên {n*n} có đúng hai căn bậc hai là {n} và {M}{n}.', dict(t='roots2', n=n * n))
    n = rng.choice([3, 4, 6, 7, 9, 12])
    s, q = F(n, 10), F(n * n, 100)
    return mc(rng, c, f'Căn bậc hai số học của {num(q)} là', num(s), [num(s / 10), M + num(s), num(q / 2), num(s * 10)],
              f'Vì {num(s)} > 0 và {num(s)}² = {num(q)} nên √{num(q)} = {num(s)}.', dict(t='root2', n=q))


def p2(rng, c, v):
    if v == 0:
        a, b = rng.choice([4, 5, 6, 7, 8, 9]), rng.choice([2, 3, 4, 5])
        val = a + b
        return mc(rng, c, f'Giá trị của biểu thức √{a*a} − ∛({M}{b**3}) bằng', num(val), [num(a - b), num(b - a), num(-a - b), num(a * a + b)],
                  f'√{a*a} = {a} và ∛({M}{b**3}) = {M}{b}. Do đó √{a*a} − ∛({M}{b**3}) = {a} − ({M}{b}) = {val}.', dict(t='value', val=val))
    if v == 1:
        m, k = rng.choice([(5, 3), (3, 2), (7, 3), (10, 4), (6, 3), (2, 2)])
        return mc(rng, c, f'Giá trị của biểu thức √((√{m} − {k})²) bằng', f'{k} − √{m}', [f'√{m} − {k}', f'√{m} + {k}', f'{M}{k} − √{m}', num(abs(m - k * k))],
                  f'Ta có √((√{m} − {k})²) = |√{m} − {k}|. Vì √{m} < √{k*k} = {k} nên √{m} − {k} < 0, do đó giá trị bằng {k} − √{m}.', dict(t='value', val=k - math.sqrt(m)))
    if v == 2:
        m, p, q = rng.choice([(3, 2, 1), (2, 5, 1), (3, 4, 1), (5, 3, 1), (2, 3, 2), (3, 2, 3)])
        A, B, val = p * p * m, q * q * m, p * q * m
        return mc(rng, c, f'Giá trị của biểu thức √{A} · √{B} bằng', num(val), [num(A * B), num(A + B), sq(p * q, m), num(2 * val)],
                  f'√{A} · √{B} = √({A} · {B}) = √{A*B} = {val}.', dict(t='value', val=val))
    if v == 3:
        a, b = rng.choice([4, 5, 6, 7, 9]), rng.choice([2, 3, 4])
        val = a + b
        return mc(rng, c, f'Giá trị của biểu thức √(({M}{a})²) + ∛{b**3} bằng', num(val), [num(b - a), num(a - b), num(-a - b), num(a * a + b)],
                  f'√(({M}{a})²) = |{M}{a}| = {a} và ∛{b**3} = {b}. Tổng bằng {a} + {b} = {val}.', dict(t='value', val=val))
    m, k = rng.choice([(2, 5), (3, 4), (2, 7), (5, 3), (3, 5), (6, 2)])
    A = m * k * k
    return mc(rng, c, f'Giá trị của biểu thức √{A} : √{m} bằng', num(k), [num(k * k), num(A - m), sq(k, m), num(F(k, m)) if m in (2, 5) else num(m * k)],
              f'√{A} : √{m} = √({A} : {m}) = √{k*k} = {k}.', dict(t='value', val=k))


def p3(rng, c, v):
    if v == 0:
        m = rng.choice([2, 3, 5]); a, b, d = rng.choice([(5, 2, 1), (4, 3, 2), (5, 3, 1), (3, 5, 4), (6, 2, 3)])
        k = a - b + d
        dd = f'√{m}' if d == 1 else f'{d}√{m}'
        return mc(rng, c, f'Rút gọn biểu thức √{a*a*m} − √{b*b*m} + {dd} được kết quả là', sq(k, m), [sq(a + b + d, m), sq(a - b - d, m) if a - b - d else '0', sq(k + 1, m), f'√{a*a*m - b*b*m + d*d*m}'],
                  f'√{a*a*m} = {a}√{m}, √{b*b*m} = {b}√{m}. Biểu thức bằng ({a} − {b} + {d})√{m} = {sq(k, m)}.', dict(t='value', val=k * math.sqrt(m)))
    if v == 1:
        a = rng.choice([2, 3, 4, 5, 6])
        return mc(rng, c, f'Với x < {a}, rút gọn biểu thức √((x − {a})²) được kết quả là', f'{a} − x', [f'x − {a}', f'x + {a}', f'{M}x − {a}', f'(x − {a})²'],
                  f'√((x − {a})²) = |x − {a}|. Vì x < {a} nên x − {a} < 0, do đó |x − {a}| = {a} − x.', dict(t='abs', a=a))
    if v == 2:
        m, n = rng.choice([(5, 1), (3, 1), (7, 2), (6, 2), (5, 2), (7, 1)])
        k = rng.choice([1, 2]); N = k * (m - n * n)
        good = f'√{m} + {n}' if k == 1 else f'2√{m} + {2*n}'
        return mc(rng, c, f'Trục căn thức ở mẫu của biểu thức {N}/(√{m} − {n}) ta được', good,
                  [f'√{m} − {n}' if k == 1 else f'2√{m} − {2*n}', f'{N}(√{m} + {n})', f'{N}√{m} − {n}', f'{n} − √{m}'],
                  f'Nhân cả tử và mẫu với √{m} + {n}: {N}(√{m} + {n})/((√{m})² − {n}²) = {N}(√{m} + {n})/{m - n*n} = {good}.', dict(t='value', val=N / (math.sqrt(m) - n)))
    if v == 3:
        a, b, x0 = rng.choice([(2, 1, 12), (3, 4, 7), (2, 5, 10), (5, 1, 7), (4, 1, 6), (3, 1, 16)])
        val = math.isqrt(a * x0 + b)
        return mc(rng, c, f'Giá trị của biểu thức √({a}x + {b}) tại x = {x0} bằng', num(val), [num(val * val), num(val + 1), num(a + b), num(val - 2)],
                  f'Thay x = {x0} được √({a} · {x0} + {b}) = √{val*val} = {val}.', dict(t='value', val=val))
    k = rng.choice([3, 4, 5, 6, 7])
    return mc(rng, c, f'Với a < 0, rút gọn biểu thức √({k*k}a²) được kết quả là', f'{M}{k}a', [f'{k}a', f'{k*k}a', f'{k}a²', f'{M}{k*k}a'],
              f'√({k*k}a²) = |{k}a| = {k}|a|. Vì a < 0 nên |a| = {M}a, kết quả là {M}{k}a.', dict(t='abs2', k=k))


def p4(rng, c, v):
    if v in (0, 1, 2):
        a = rng.choice([1, 2, 3, 4, 5]) * (1 if v != 1 else -1)
        k = rng.choice([1, 2, 3, 4, 5, 6]) * (1 if v != 2 else -1)
        b = -a * k
        e = lin(a, b) if a > 0 else f'{num(b)} − {"" if a == -1 else -a}x'
        rel, bad = ('≥', '≤') if a > 0 else ('≤', '≥')
        strict = '>' if a > 0 else '<'
        return mc(rng, c, f'Điều kiện xác định của căn thức √({e}) là', f'x {rel} {num(k)}', [f'x {bad} {num(k)}', f'x {strict} {num(k)}', f'x {rel} {num(-k)}'],
                  f'√({e}) xác định khi {e} ≥ 0, tức là x {rel} {num(k)}.', dict(t='dom', a=a, b=b))
    if v == 3:
        k = rng.choice([4, 5, 6, 7, 8])
        good = num(k); wrong = [num(k + 1), num(k + 2), num(k + 5)]
        return mc(rng, c, f'Căn thức √({k} − x) xác định tại giá trị nào của x trong các giá trị sau?', good, wrong,
                  f'√({k} − x) xác định khi {k} − x ≥ 0, tức là x ≤ {k}. Trong bốn giá trị chỉ có x = {k} thỏa mãn.', dict(t='domval', k=k))
    a, k = rng.choice([2, 3, 4]), rng.choice([1, 2, 3, 5])
    e = lin(a, -a * k)
    return mc(rng, c, f'Biểu thức 1/√({e}) xác định khi và chỉ khi', f'x > {k}', [f'x ≥ {k}', f'x < {k}', f'x ≠ {k}', f'x > {M}{k}'],
              f'Căn nằm ở mẫu nên cần {e} > 0, tức là x > {k}.', dict(t='domden', a=a, b=-a * k))


def p5(rng, c, v):
    a, b, d = rng.choice([2, 3, 4, 5]), rng.choice([2, 3, 4, 5]), rng.choice([1, 4, 6, 7, 9])
    if v in (0, 3):
        good = f'{two(a, -b)} = {d}' if v == 0 else f'{two(0, b)} + 0x = {d}'.replace(f'{two(0, b)} + 0x', f'0x + {b}y')
        return mc(rng, c, 'Phương trình nào sau đây là phương trình bậc nhất hai ẩn x, y?', good, [f'x² + {b}y = {d}', f'xy − {a} = 0', f'0x + 0y = {d}', f'√x + y = {d}'],
                  f'Phương trình bậc nhất hai ẩn có dạng ax + by = c với a, b không đồng thời bằng 0. Chỉ có phương trình {good} đúng dạng này.', dict(t='claim', good=good))
    if v in (1, 4):
        g = system(f'{two(a, b)} = {d}', f'x − {b}y = {M}{a}' if v == 1 else f'2x + y = {b}')
        w = [system(f'x² + y = {d}', f'x − y = {a}'), system(f'xy = {d}', f'{two(a, 1)} = {b}'), system(f'{two(a, b)} = {d}', f'√x − y = {b}'), system(f'x + y² = {d}', f'x + y = {b}')]
        return mc(rng, c, 'Hệ nào sau đây là hệ hai phương trình bậc nhất hai ẩn?', g, w,
                  'Mỗi phương trình của hệ phải có dạng ax + by = c. Các hệ còn lại có số hạng chứa x², y², xy hoặc √x nên không phải.', dict(t='claim', good=g))
    good = f'{a}; {M}{b}; {d}'
    return mc(rng, c, f'Phương trình {two(a, -b)} = {d} là phương trình bậc nhất hai ẩn dạng ax + by = c. Các hệ số a, b, c lần lượt là', good,
              [f'{a}; {b}; {d}', f'{a}; {M}{b}; {M}{d}', f'{M}{b}; {a}; {d}'], f'{two(a, -b)} = {a}x + ({M}{b})y nên a = {a}, b = {M}{b}, c = {d}.', dict(t='coef', a=a, b=-b, c=d))


def rand_system(rng, lo=-4, hi=5):
    while True:
        x0, y0 = rng.randint(lo, hi), rng.randint(lo, hi)
        a, b, a2, b2 = [rng.choice([-3, -2, -1, 1, 2, 3, 4]) for _ in range(4)]
        if a < 0:
            a, b = -a, -b
        if a2 < 0:
            a2, b2 = -a2, -b2
        if a * b2 - a2 * b and x0 and y0 and abs(x0) != abs(y0) and (a, b) != (a2, b2):
            return x0, y0, a, b, a * x0 + b * y0, a2, b2, a2 * x0 + b2 * y0


def solve_text(s):
    """Substitution or elimination, one step per sentence."""
    x0, y0, a, b, c1, a2, b2, c2 = s
    k = a2 * b - a * b2
    if abs(b) == abs(b2):
        sg = -1 if b == b2 else 1
        w = 'Trừ' if sg < 0 else 'Cộng'
        return f'{w} từng vế hai phương trình: {lin(a + sg * a2, 0)} = {num(c1 + sg * c2)}, suy ra x = {num(x0)}. Thay vào phương trình đầu được y = {num(y0)}.'
    if abs(a) == abs(a2):
        w = 'Trừ'
        return f'{w} từng vế hai phương trình: {two(0, b - b2)} = {num(c1 - c2)}, suy ra y = {num(y0)}. Thay vào phương trình đầu được x = {num(x0)}.'
    m1, m2 = a2, a
    g = math.gcd(m1, m2); m1 //= g; m2 //= g
    return (f'Nhân hai vế phương trình thứ nhất với {m1} và phương trình thứ hai với {m2} rồi trừ từng vế: {two(0, m1 * b - m2 * b2)} = {num(m1 * c1 - m2 * c2)}, suy ra y = {num(y0)}. '
            f'Thay vào phương trình đầu được x = {num(x0)}.').replace('Nhân hai vế phương trình thứ nhất với 1 và phương trình', 'Nhân hai vế phương trình').replace(' và phương trình thứ hai với 1 rồi', ' rồi')


def p6(rng, c, v):
    s = rand_system(rng)
    x0, y0, a, b, c1, a2, b2, c2 = s
    if v % 2 == 0:
        return mc(rng, c, f'Cặp số nào sau đây là nghiệm của hệ phương trình {system(f"{two(a, b)} = {num(c1)}", f"{two(a2, b2)} = {num(c2)}")}?', pt(x0, y0),
                  [pt(y0, x0), pt(-x0, y0), pt(x0, -y0), pt(-x0, -y0)],
                  f'Thay x = {num(x0)}, y = {num(y0)} vào hai phương trình đều được đẳng thức đúng, nên {pt(x0, y0)} là nghiệm của hệ.', dict(t='syspair', s=s))
    good = system(f'{two(a, b)} = {num(c1)}', f'{two(a2, b2)} = {num(c2)}')
    w = [system(f'{two(a, b)} = {num(c1 + 1)}', f'{two(a2, b2)} = {num(c2)}'), system(f'{two(a, b)} = {num(c1)}', f'{two(a2, b2)} = {num(c2 - 2)}'),
         system(f'{two(a, -b)} = {num(c1)}', f'{two(a2, b2)} = {num(c2 + 3)}')]
    return mc(rng, c, f'Cặp số {pt(x0, y0)} là nghiệm của hệ phương trình nào sau đây?', good, w,
              f'Thay x = {num(x0)}, y = {num(y0)} vào từng hệ; chỉ có một hệ mà cả hai phương trình cùng trở thành đẳng thức đúng.', dict(t='pairsys', p=(x0, y0)))


def p7(rng, c, v):
    s = rand_system(rng, -3, 5)
    x0, y0, a, b, c1, a2, b2, c2 = s
    name, val = [('x₀ + y₀', x0 + y0), ('2x₀ − y₀', 2 * x0 - y0), ('x₀² + y₀²', x0 * x0 + y0 * y0), ('x₀ · y₀', x0 * y0), ('x₀ − 2y₀', x0 - 2 * y0)][v]
    wrong = [w for w in [num(-val), num(x0 - y0), num(val + 1), num(y0 - x0), num(val - 2), num(val + 3)] if w != num(val)]
    return mc(rng, c, f'Biết (x₀; y₀) là nghiệm của hệ phương trình {system(f"{two(a, b)} = {num(c1)}", f"{two(a2, b2)} = {num(c2)}")}. Giá trị của biểu thức {name} bằng',
              num(val), wrong, solve_text(s) + f' Vậy {name} = {num(val)}.', dict(t='sysval', s=s, name=name, val=val))


def p8(rng, c, v):
    k, d = rng.choice([2, 3, 4, 5]), rng.choice([1, 2, 3, 4, 7])
    if v == 0:
        return mc(rng, c, 'Cho hai số a, b thỏa mãn a > b. Khẳng định nào sau đây đúng?', f'{M}{k}a < {M}{k}b', [f'a − {d} < b − {d}', f'{k}a < {k}b', f'{M}a > {M}b', f'a + {d} < b + {d}'],
                  f'Nhân hai vế của a > b với số âm {M}{k} thì bất đẳng thức đổi chiều: {M}{k}a < {M}{k}b.', dict(t='ineq', up=True))
    if v == 1:
        a, x0 = rng.choice([2, 3, 4]), rng.choice([2, 3, 4, 5])
        return mc(rng, c, f'Nghiệm của bất phương trình {M}{a}x + {a*x0} < 0 là', f'x > {x0}', [f'x < {x0}', f'x > {M}{x0}', f'x < {M}{x0}', f'x ≥ {x0}'],
                  f'{M}{a}x + {a*x0} < 0 ⇔ {M}{a}x < {M}{a*x0} ⇔ x > {x0} (chia hai vế cho {M}{a} < 0 nên đổi chiều).', dict(t='ineqsol', a=-a, b=a * x0, rel='<'))
    if v == 2:
        n, what, var = rng.choice([(25, 'Một chiếc xuồng du lịch chở không quá 25 khách. Gọi n là số khách trên xuồng', 'n'), (12, 'Một thang máy chở không quá 12 người. Gọi n là số người trong thang máy', 'n'),
                                   (45, 'Một chuyến xe đưa đón học sinh chở không quá 45 em. Gọi n là số học sinh trên xe', 'n')])
        return mc(rng, c, f'{what}. Bất đẳng thức nào diễn tả đúng quy định này?', f'{var} ≤ {n}', [f'{var} < {n}', f'{var} ≥ {n}', f'{var} > {n}'],
                  f'"Không quá {n}" nghĩa là nhỏ hơn hoặc bằng {n}, viết là {var} ≤ {n}.', dict(t='claim', good=f'{var} ≤ {n}'))
    if v == 3:
        return mc(rng, c, 'Cho hai số a, b thỏa mãn a < b. Khẳng định nào sau đây sai?', f'{d} − a < {d} − b', [f'a + {d} < b + {d}', f'{k}a < {k}b', f'{M}{k}a > {M}{k}b'],
                  f'Từ a < b suy ra {M}a > {M}b, cộng {d} vào hai vế được {d} − a > {d} − b. Khẳng định {d} − a < {d} − b là sai.', dict(t='ineq', up=False, wrongone=True))
    a, x0 = rng.choice([2, 3, 5]), rng.choice([2, 3, 4])
    good = num(x0 + 1)
    return mc(rng, c, f'Giá trị nào sau đây của x là nghiệm của bất phương trình {a}x − {a*x0} > 0?', good, [num(x0), num(x0 - 1), num(-x0)],
              f'{a}x − {a*x0} > 0 ⇔ x > {x0}. Trong các giá trị đã cho chỉ có x = {good} thỏa mãn.', dict(t='ineqval', a=a, b=-a * x0))


def p9(rng, c, v):
    if v == 0:
        p, q, r = rng.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15)])
        f, val = rng.choice([('sin B', F(q, r)), ('cos B', F(p, r)), ('tan B', F(q, p)), ('cot B', F(p, q))])
        allv = [F(q, r), F(p, r), F(q, p), F(p, q)]
        fr = lambda z: f'{z.numerator}/{z.denominator}' if z.denominator > 1 else str(z.numerator)
        rat = {'sin B': f'AC/BC = {q}/{r}', 'cos B': f'AB/BC = {p}/{r}', 'tan B': f'AC/AB = {q}/{p}', 'cot B': f'AB/AC = {p}/{q}'}[f]
        same = math.gcd(p, q) == 1
        return mc(rng, c, f'Cho tam giác ABC vuông tại A có AB = {p} cm, AC = {q} cm, BC = {r} cm. Giá trị của {f} bằng', fr(val), [fr(z) for z in allv if z != val],
                  f'{f} = {rat}' + ('.' if same else f' = {fr(val)}.'), dict(t='trig', p=p, q=q, r=r, f=f, val=val))
    if v == 1:
        a = rng.choice([25, 28, 32, 35, 37, 40])
        return mc(rng, c, 'Khẳng định nào sau đây đúng?', f'sin {a}° = cos {90-a}°', [f'sin {a}° = cos {a}°', f'tan {a}° = tan {90-a}°', f'cos {a}° = cos {90-a}°', f'cot {a}° = cot {90-a}°'],
                  f'Hai góc {a}° và {90-a}° phụ nhau nên sin góc này bằng côsin góc kia: sin {a}° = cos {90-a}°.', dict(t='trigeq'))
    if v == 2:
        good, wrong, why = rng.choice([
            ('AB = BC · sin C', ['AB = BC · sin B', 'AB = BC · cos C', 'AB = AC · tan B', 'AB = AC · cot C'], 'Cạnh góc vuông bằng cạnh huyền nhân với sin góc đối. AB đối diện góc C nên AB = BC · sin C.'),
            ('AC = BC · cos C', ['AC = BC · cos B', 'AC = BC · sin C', 'AC = AB · tan C', 'AC = AB · cot B'], 'Cạnh góc vuông bằng cạnh huyền nhân với côsin góc kề. AC kề góc C nên AC = BC · cos C.'),
            ('AC = AB · tan B', ['AC = AB · cot B', 'AC = AB · tan C', 'AC = BC · sin C', 'AC = BC · cos B'], 'Cạnh góc vuông bằng cạnh góc vuông kia nhân với tang góc đối. AC đối diện góc B nên AC = AB · tan B.')])
        return mc(rng, c, 'Cho tam giác ABC vuông tại A. Hệ thức nào sau đây đúng?', good, wrong, why, dict(t='rel'))
    if v == 3:
        e, val, s = rng.choice([('sin 30° + cos 60°', F(1), 'sin 30° = cos 60° = 1/2'), ('2 sin 30° + tan 45°', F(2), 'sin 30° = 1/2, tan 45° = 1'),
                                ('4 cos 60° − cot 45°', F(1), 'cos 60° = 1/2, cot 45° = 1'), ('tan 60° · cot 30°', F(3), 'tan 60° = cot 30° = √3')])
        return mc(rng, c, f'Giá trị của biểu thức {e} bằng', num(val), [w for w in ['0', '1', '2', '3', '1,5', '√3'] if w != num(val)],
                  f'Ta có {s}, nên biểu thức bằng {num(val)}.', dict(t='trigval', e=e, val=val))
    b, L = rng.choice([30, 60]), rng.choice([8, 10, 12, 16, 20])
    val = F(L, 2)
    f = 'sin 30°' if b == 30 else 'cos 60°'
    side = 'AC' if b == 30 else 'AB'
    return mc(rng, c, f'Cho tam giác ABC vuông tại A có BC = {L} cm và ∠ABC = {b}°. Độ dài cạnh {side} bằng', f'{num(val)} cm', [f'{sq(L // 2, 3)} cm', f'{L*2} cm', f'{num(val + 1)} cm', f'{L} cm'],
              f'{side} = BC · {f} = {L} · 1/2 = {num(val)} (cm).', dict(t='trigside', L=L, b=b, side=side, val=val))


def p10(rng, c, v):
    if v == 0:
        what, good, wrong, s = rng.choice([('trục đối xứng', 'Vô số', ['1', '2', '4'], 'Mỗi đường thẳng đi qua tâm đều là một trục đối xứng của đường tròn, nên đường tròn có vô số trục đối xứng.'),
                                           ('tâm đối xứng', '1', ['0', '2', 'Vô số'], 'Đường tròn có đúng một tâm đối xứng, đó là tâm của đường tròn.')])
        return mc(rng, c, f'Đường tròn có bao nhiêu {what}?', good, wrong, s, dict(t='claim', good=good))
    if v in (1, 2):
        R = rng.choice([4, 5, 6, 7, 8]); where = rng.choice(['ngoài', 'trong'])
        d = R + rng.choice([1, 2, 3]) if where == 'ngoài' else R - rng.choice([1, 2, 3])
        given = f'đường tròn (O; {R} cm)' if v == 1 else f'đường tròn (O) có đường kính {2*R} cm'
        good = f'Điểm M nằm {where} đường tròn (O).'
        return mc(rng, c, f'Cho {given} và điểm M sao cho OM = {d} cm. Khẳng định nào sau đây đúng?', good,
                  [x for x in ['Điểm M nằm ngoài đường tròn (O).', 'Điểm M nằm trong đường tròn (O).', 'Điểm M nằm trên đường tròn (O).', 'Điểm M trùng với tâm O.'] if x != good],
                  f'Bán kính R = {R} cm. Vì OM = {d} cm {">" if where == "ngoài" else "<"} R nên M nằm {where} đường tròn.', dict(t='pos', R=R, d=d))
    if v == 3:
        a, b, d = rng.choice([(6, 8, 10), (5, 12, 13), (9, 12, 15), (8, 15, 17), (12, 16, 20)])
        return mc(rng, c, f'Cho hình chữ nhật ABCD có AB = {b} cm, BC = {a} cm. Bán kính của đường tròn đi qua bốn điểm A, B, C, D bằng', f'{num(F(d, 2))} cm',
                  [f'{d} cm', f'{num(F(a + b, 2))} cm', f'{a} cm', f'{num(F(b, 2))} cm'],
                  f'Tâm đường tròn là giao điểm hai đường chéo, bán kính bằng nửa đường chéo. AC = √({b}² + {a}²) = {d} (cm) nên R = {num(F(d, 2))} cm.', dict(t='rect', a=a, b=b, val=F(d, 2)))
    R = rng.choice([3, 4, 5, 6, 7])
    return mc(rng, c, f'Dây lớn nhất của đường tròn (O; {R} cm) có độ dài bằng', f'{2*R} cm', [f'{R} cm', f'{R*R} cm', f'{num(F(R, 2))} cm', f'{3*R} cm'],
              f'Trong một đường tròn, đường kính là dây lớn nhất, dài 2 · {R} = {2*R} (cm).', dict(t='value', val=2 * R, unit=' cm'))


POS = {'cat': ('cắt nhau', 2), 'ngoai': ('tiếp xúc ngoài', 1), 'trong': ('tiếp xúc trong', 1), 'roi': ('ở ngoài nhau', 0), 'dung': ('đường tròn (O) đựng đường tròn (O′)', 0)}


def circles(rng, kind):
    while True:
        R, r = rng.randint(4, 10), rng.randint(2, 7)
        if R <= r + 1:
            continue
        d = {'cat': rng.randint(R - r + 1, R + r - 1), 'ngoai': R + r, 'trong': R - r, 'roi': R + r + rng.randint(1, 4), 'dung': rng.randint(1, R - r - 1) if R - r > 1 else 0}[kind]
        if d:
            return R, r, d


def p11(rng, c, v):
    kind = ['cat', 'ngoai', 'trong', 'roi', 'cat'][v]
    R, r, d = circles(rng, kind)
    why = {'cat': f'{R} − {r} < {d} < {R} + {r}', 'ngoai': f'OO′ = {d} = {R} + {r}', 'trong': f'OO′ = {d} = {R} − {r}', 'roi': f'OO′ = {d} > {R} + {r}'}[kind]
    if v == 4:
        return mc(rng, c, f'Cho hai đường tròn (O; {R} cm) và (O′; {r} cm) có OO′ = {d} cm. Số điểm chung của hai đường tròn là', '2', ['0', '1', '3'],
                  f'Vì {why} nên hai đường tròn cắt nhau, có 2 điểm chung.', dict(t='cnt', R=R, r=r, d=d))
    good = 'Hai đường tròn ' + POS[kind][0]
    wrong = ['Hai đường tròn ' + POS[k][0] for k in ('cat', 'ngoai', 'trong', 'roi') if k != kind]
    return mc(rng, c, f'Cho hai đường tròn (O; {R} cm) và (O′; {r} cm) có OO′ = {d} cm. Vị trí tương đối của hai đường tròn đó là', good, wrong,
              f'Vì {why} nên hai đường tròn {POS[kind][0]}.', dict(t='two', R=R, r=r, d=d))


def p12(rng, c, v):
    if v == 0:
        R, t, om = rng.choice(TRIPLES)
        return mc(rng, c, f'Từ điểm M nằm ngoài đường tròn (O; {R} cm), kẻ tiếp tuyến MA với đường tròn (A là tiếp điểm). Biết OM = {om} cm, độ dài MA bằng', f'{t} cm',
                  [f'{om - R} cm', f'{om + R} cm', f'{t + 1} cm', f'{t * 2} cm'],
                  f'MA là tiếp tuyến nên OA ⊥ MA. Tam giác OAM vuông tại A: MA = √({om}² − {R}²) = √{t*t} = {t} (cm).', dict(t='tan', R=R, om=om, val=t))
    if v == 1:
        a = rng.choice([40, 50, 56, 64, 70, 76, 80])
        return mc(rng, c, f'Hai tiếp tuyến tại A và B của đường tròn (O) cắt nhau tại M. Biết ∠AMB = {a}°. Số đo góc AOB bằng', f'{180-a}°', [f'{a}°', f'{90 - a // 2}°', f'{a // 2}°', f'{90 + a // 2}°'],
                  f'Tứ giác OAMB có ∠OAM = ∠OBM = 90° nên ∠AOB = 360° − 90° − 90° − {a}° = {180-a}°.', dict(t='aob', a=a))
    if v == 2:
        R = rng.choice([3, 4, 5, 6, 8])
        return mc(rng, c, f'Đường thẳng a là tiếp tuyến của đường tròn (O; {R} cm) khi khoảng cách từ tâm O đến đường thẳng a bằng', f'{R} cm', [f'{2*R} cm', f'{num(F(R, 2))} cm', f'{R+1} cm'],
                  f'Đường thẳng tiếp xúc với đường tròn khi khoảng cách từ tâm đến đường thẳng bằng bán kính, tức là {R} cm.', dict(t='value', val=R, unit=' cm'))
    if v == 3:
        good = rng.choice(['MO là tia phân giác của góc AMB', 'OM là tia phân giác của góc AOB', 'MA = MB'])
        return mc(rng, c, 'Hai tiếp tuyến tại A và B của đường tròn (O) cắt nhau tại M. Khẳng định nào sau đây luôn đúng?', good, ['MO vuông góc với OA', 'Tam giác OAB là tam giác đều', 'MA = OA', 'MA = MO'],
                  'Theo tính chất hai tiếp tuyến cắt nhau: MA = MB, MO là tia phân giác của góc AMB, OM là tia phân giác của góc AOB.', dict(t='claim', good=good))
    R, d = rng.choice([(5, 5), (6, 6), (4, 4)])[0], 0
    d = rng.choice([R - 1, R, R + 2])
    n = 2 if d < R else 1 if d == R else 0
    return mc(rng, c, f'Cho đường tròn (O; {R} cm) và đường thẳng a. Khoảng cách từ O đến a bằng {d} cm. Số điểm chung của đường thẳng a và đường tròn (O) là', str(n), [str(k) for k in (0, 1, 2, 3) if k != n],
              f'So sánh khoảng cách {d} cm với bán kính {R} cm: {"nhỏ hơn nên đường thẳng cắt đường tròn tại 2 điểm" if n == 2 else "bằng nhau nên đường thẳng tiếp xúc với đường tròn, có 1 điểm chung" if n == 1 else "lớn hơn nên không có điểm chung"}.', dict(t='linecnt', R=R, d=d, val=n))


# ---------------------------------------------------------------- phần II
def t1(rng, v):
    """Biểu thức chứa căn."""
    t = flags(rng)
    N = rng.choice(['P', 'A', 'Q'])
    if v in (0, 1):
        while True:
            a, k = rng.choice([1, 2, 3]), rng.choice([3, 4, 5, 6, 7, 8])
            if k > a and k != 2 * a:
                break
        # P = √x/(√x + a) + k/(√x − a) − 2ak/(x − a²) = (√x + k)/(√x + a)
        expr = f'√x/(√x + {a}) + {k}/(√x − {a}) − {2*a*k}/(x − {a*a})'
        x0 = rng.choice([n * n for n in (1, 2, 3, 4, 5, 6) if n != a and ((n + k) / (n + a) * 100) % 1 < 1e-9] or [0])
        n0 = math.isqrt(x0); val = F(n0 + k, n0 + a)
        simp, wrong = f'(√x + {k})/(√x + {a})', f'(√x + {k})/(√x − {a})'
        D = k - a
        good_n = [m for m in range(0, 60) if m != a and D % (m + a) == 0]
        cnt = len(good_n)
        items = [(f'Điều kiện xác định của {N} là x ≥ 0{f" và x ≠ {a*a}" if t[0] else ""}.', t[0], f'Cần x ≥ 0, √x − {a} ≠ 0, tức là x ≥ 0 và x ≠ {a*a}.'),
                 (f'Rút gọn được {N} = {simp if t[1] else wrong}.', t[1],
                  f'Quy đồng mẫu x − {a*a} = (√x − {a})(√x + {a}): tử bằng √x(√x − {a}) + {k}(√x + {a}) − {2*a*k} = x + {k-a if k-a != 1 else ""}√x − {a*k} = (√x − {a})(√x + {k}). Vậy {N} = {simp}.'),
                 (f'Khi x = {x0} thì {N} = {num(val if t[2] else val + 1)}.', t[2], f'√{x0} = {n0} nên {N} = {n0 + k}/{n0 + a}' + (f' = {num(val)}.' if term(val) or val.denominator != n0 + a else '.'))]
        if v == 0:
            items.append((f'Giá trị lớn nhất của {N} bằng {num(F(k, a)) if t[3] else num(F(k, a) + 1)}.' if F(k, a).denominator in (1, 2) else f'{N} > 1 với mọi x thỏa mãn điều kiện xác định.' if t[3] else f'{N} < 1 với mọi x thỏa mãn điều kiện xác định.', t[3],
                          f'{N} = 1 + {D}/(√x + {a}). Vì √x ≥ 0 nên √x + {a} ≥ {a}, do đó 1 < {N} ≤ {f"{num(F(k, a))}" if F(k, a).denominator in (1, 2) else f"{k}/{a}"}; dấu bằng xảy ra khi x = 0.'))
        else:
            shown = cnt if t[3] else cnt + 1
            items.append((f'Có đúng {shown} số nguyên x để {N} nhận giá trị nguyên.', t[3],
                          f'{N} = 1 + {D}/(√x + {a}). Với x nguyên, {N} nguyên khi √x là số tự nhiên và √x + {a} là ước của {D}. Kết hợp điều kiện được ' + (f'x ∈ {{{"; ".join(str(m*m) for m in good_n)}}}, có {cnt} số.' if cnt else 'không có số nào.')))
        return tf(f'Cho biểu thức {N} = {expr}.', items, dict(t='rad1', a=a, k=k, x0=x0))
    a = rng.choice([1, 2, 3]); b = rng.choice([1, 2])
    # P = (1/(√x − a) − 1/(√x + a)) · (√x + a)/b = 2a/(b(√x − a))
    top = F(2 * a, b)
    if top.denominator != 1:
        b = 1; top = F(2 * a)
    K = int(top)
    mul = f'(√x + {a})' if b == 1 else f'(√x + {a})/{b}'
    simp, wrong = f'{K}/(√x − {a})', f'{K}/(√x + {a})'
    n0 = rng.choice([n for n in range(0, 9) if n != a and (F(K, n - a)).denominator in (1, 2, 5)])
    x0, val = n0 * n0, F(K, n0 - a)
    ks = sorted({a + s * dv for dv in range(1, K + 1) if K % dv == 0 for s in (1, -1) if a + s * dv >= 0})
    cnt = len(ks)
    if v == 2:
        last = (f'Có đúng {cnt if t[3] else cnt - 1} số nguyên x để {N} nhận giá trị nguyên.', t[3], f'Với x nguyên, {N} nguyên khi √x là số tự nhiên và √x − {a} là ước của {K}. Được x ∈ {{{"; ".join(str(m*m) for m in ks)}}}, có {cnt} số.')
    else:
        last = (f'{N} < 0 khi và chỉ khi 0 ≤ x < {a*a}.' if t[3] else f'{N} < 0 khi và chỉ khi x < {a*a}.', t[3], f'Vì {K} > 0 nên {N} < 0 ⇔ √x − {a} < 0 ⇔ √x < {a}. Kết hợp điều kiện x ≥ 0 được 0 ≤ x < {a*a}.')
    items = [(f'Điều kiện xác định của {N} là {"x ≥ 0 và" if t[0] else ""} x ≠ {a*a}.'.replace('là  x', 'là x'), t[0], f'Cần x ≥ 0 để có √x và √x − {a} ≠ 0, tức là x ≥ 0 và x ≠ {a*a}.'),
             (f'Rút gọn được {N} = {simp if t[1] else wrong}.', t[1], f'Hiệu trong ngoặc bằng (√x + {a} − √x + {a})/((√x − {a})(√x + {a})) = {2*a}/((√x − {a})(√x + {a})). Nhân với {mul} được {N} = {simp}.'),
             (f'Khi x = {x0} thì {N} = {num(val if t[2] else -val)}.', t[2], f'√{x0} = {n0} nên {N} = {K}/({n0} − {a}) = {num(val)}.'), last]
    return tf(f'Cho biểu thức {N} = (1/(√x − {a}) − 1/(√x + {a})) · {mul}.', items, dict(t='rad2', a=a, b=b, x0=x0))


def t2(rng, v):
    """Lập hệ phương trình."""
    t = flags(rng)
    if v == 0:
        pa, pb = rng.choice([(120, 80), (150, 90), (100, 60), (140, 70)]); x, y = rng.randint(12, 28), rng.randint(6, 18)
        while x == y: y += 1
        n, T = x + y, pa * x + pb * y
        text = (f'Một đoàn khách gồm {n} người mua vé đi cáp treo ra đảo. Giá vé người lớn là {pa} nghìn đồng, giá vé trẻ em là {pb} nghìn đồng. Cả đoàn trả hết {money(T)} nghìn đồng. '
                'Gọi x, y lần lượt là số người lớn và số trẻ em trong đoàn (x, y ∈ ℕ*).')
        items = [(f'Phương trình biểu thị tổng số người của đoàn là x + y = {n if t[0] else n + 2}.', t[0], f'Đoàn có {n} người nên x + y = {n}.'),
                 (f'Phương trình biểu thị số tiền mua vé là {pa if t[1] else pb}x + {pb if t[1] else pa}y = {money(T)}.', t[1], f'Vé người lớn {pa} nghìn đồng, vé trẻ em {pb} nghìn đồng nên {pa}x + {pb}y = {money(T)}.'),
                 (f'Đoàn khách có {x if t[2] else y} người lớn.', t[2], f'Từ y = {n} − x thay vào: {pa}x + {pb}({n} − x) = {money(T)} ⇔ {pa - pb}x = {money(T - pb*n)} ⇔ x = {x}, suy ra y = {y}.'),
                 (f'Tiền vé của người lớn nhiều hơn tiền vé của trẻ em {money(pa*x - pb*y if t[3] else pa*x - pb*y + pb)} nghìn đồng.' , t[3], f'Tiền vé người lớn là {pa} · {x} = {money(pa*x)}, tiền vé trẻ em là {pb} · {y} = {money(pb*y)} (nghìn đồng), chênh nhau {money(pa*x - pb*y)} nghìn đồng.')]
        return tf(text, items, dict(t='ticket', x=x, y=y))
    if v == 1:
        y, x, t1_, t2_ = rng.choice([(3, 15, 2, 3), (4, 20, 2, 3), (5, 25, 2, 3), (2, 14, 3, 4), (3, 21, 3, 4), (4, 28, F(3, 2), 2), (3, 21, F(3, 2), 2), (2, 18, 2, F(5, 2)), (3, 27, 2, F(5, 2))])
        S = (x + y) * t1_
        assert S == (x - y) * t2_
        text = (f'Một ca nô chạy trên khúc sông dài {num(S)} km. Khi xuôi dòng, ca nô đi hết khúc sông trong {num(t1_)} giờ; khi ngược dòng thì hết {num(t2_)} giờ. '
                'Gọi x (km/h) là tốc độ của ca nô khi nước lặng, y (km/h) là tốc độ của dòng nước (x > y > 0).')
        items = [(f'Tốc độ của ca nô khi xuôi dòng là {"x + y" if t[0] else "x − y"} (km/h).', t[0], 'Xuôi dòng, tốc độ ca nô được cộng thêm tốc độ dòng nước: x + y (km/h).'),
                 (f'Tốc độ của ca nô khi ngược dòng là {num((x - y) if t[1] else (x + y))} km/h.', t[1], f'Ngược dòng: x − y = {num(S)} : {num(t2_)} = {x - y} (km/h).'),
                 (f'Tốc độ của ca nô khi nước lặng là {x if t[2] else x + y} km/h.', t[2], f'Ta có hệ x + y = {x+y} và x − y = {x-y}. Cộng từng vế: 2x = {2*x}, suy ra x = {x}.'),
                 (f'Một khúc gỗ trôi tự do theo dòng nước sẽ đi hết khúc sông đó trong {num(F(S, y) if t[3] else F(S, y) / 2)} giờ.', t[3], f'Từ hệ được y = {y}. Khúc gỗ trôi với tốc độ dòng nước nên cần {num(S)} : {y} = {num(F(S, y))} (giờ).')]
        return tf(text, items, dict(t='boat', S=S, t1=t1_, t2=t2_))
    if v == 2:
        a, b = rng.choice([(10, 20), (20, 10), (15, 20), (10, 15), (20, 15)])
        x, y = rng.choice([300, 400, 500, 600]), rng.choice([200, 360, 440, 480, 700, 800])
        n, m = x + y, x * (100 + a) // 100 + y * (100 + b) // 100
        text = (f'Tháng thứ nhất, hai tổ công nhân của một xưởng đóng gói được {money(n)} thùng hàng. Sang tháng thứ hai, tổ Một vượt mức {a}%, tổ Hai vượt mức {b}% so với tháng thứ nhất, nên cả hai tổ đóng gói được {money(m)} thùng. '
                'Gọi x, y lần lượt là số thùng hàng tổ Một và tổ Hai đóng gói được trong tháng thứ nhất (x, y ∈ ℕ*).')
        ka, kb = num(F(100 + a, 100)), num(F(100 + b, 100)); da, db = num(F(a, 100)), num(F(b, 100))
        items = [(f'Phương trình biểu thị số thùng hàng của hai tổ trong tháng thứ nhất là x + y = {money(n if t[0] else m)}.', t[0], f'Tháng thứ nhất cả hai tổ được {money(n)} thùng nên x + y = {money(n)}.'),
                 (f'Phương trình biểu thị số thùng hàng của hai tổ trong tháng thứ hai là {ka if t[1] else da}x + {kb if t[1] else db}y = {money(m)}.', t[1], f'Vượt mức {a}% nghĩa là đạt {100+a}% của x, tức {ka}x; tương tự tổ Hai là {kb}y. Vậy {ka}x + {kb}y = {money(m)}.'),
                 (f'Trong tháng thứ nhất, tổ Một đóng gói được {x if t[2] else y} thùng hàng.', t[2], f'Lấy phương trình thứ hai trừ phương trình thứ nhất: {da}x + {db}y = {m - n}. Kết hợp x + y = {money(n)} được x = {x}, y = {y}.'),
                 (f'Trong tháng thứ hai, tổ Hai đóng gói được {money(y*(100+b)//100 if t[3] else y)} thùng hàng.', t[3], f'Tháng thứ hai tổ Hai được {kb} · {y} = {money(y*(100+b)//100)} (thùng).')]
        return tf(text, items, dict(t='team', a=a, b=b, x=x, y=y))
    if v == 3:
        p, q = rng.choice([(10, 30), (5, 20), (10, 25), (20, 50)]); x, y = rng.choice([(200, 300), (300, 100), (400, 200), (150, 250), (300, 200)])
        if (p * x + q * y) * 1.0 / (x + y) % .5: x, y = 200, 200 if (p + q) % 2 == 0 else 300
        s = x + y; r = F(p * x + q * y, s); salt = F(p * x + q * y, 100)
        if r.denominator not in (1, 2, 5): return t2(rng, v)
        text = (f'Trong giờ thực hành, nhóm của Mai trộn dung dịch muối nồng độ {p}% với dung dịch muối nồng độ {q}% để được {s} g dung dịch muối nồng độ {num(r)}%. '
                'Gọi x (g), y (g) lần lượt là khối lượng dung dịch loại ' + f'{p}% và loại {q}% đã dùng (x > 0, y > 0).')
        items = [(f'Phương trình biểu thị khối lượng dung dịch thu được là x + y = {s}.' if t[0] else f'Phương trình biểu thị khối lượng dung dịch thu được là x + y = {num(salt)}.', t[0], f'Tổng khối lượng dung dịch là {s} g nên x + y = {s}.'),
                 (f'Phương trình biểu thị khối lượng muối trong dung dịch thu được là {num(F(p, 100))}x + {num(F(q, 100))}y = {num(salt if t[1] else salt + 10)}.', t[1], f'Khối lượng muối trong {s} g dung dịch {num(r)}% là {s} · {num(r/100)} = {num(salt)} (g), nên {num(F(p, 100))}x + {num(F(q, 100))}y = {num(salt)}.'),
                 (f'Nhóm của Mai đã dùng {x if t[2] else y} g dung dịch loại {p}%.', t[2], f'Thay y = {s} − x vào phương trình thứ hai rồi giải được x = {x}, suy ra y = {y}.'),
                 (f'Khối lượng muối có trong phần dung dịch loại {q}% đã dùng là {num(F(q*y, 100) if t[3] else F(p*x, 100) if p*x != q*y else F(q*y, 100) + 5)} g.', t[3], f'{num(F(q, 100))} · {y} = {num(F(q*y, 100))} (g).')]
        if x == y:
            return t2(rng, v)
        return tf(text, items, dict(t='mix', p=p, q=q, s=s, r=r, x=x, y=y))
    a, b = rng.choice([(10, 20), (20, 10), (20, 30), (10, 30)]); x, y = rng.choice([(600, 400), (500, 800), (700, 300), (800, 600), (900, 500)])
    n = x + y; m = F(x * (100 - a) + y * (100 - b), 100)
    text = (f'Một chiếc nồi cơm điện và một chiếc quạt cây có tổng giá niêm yết là {money(n)} nghìn đồng. Dịp cuối năm, cửa hàng giảm giá {a}% cho nồi cơm điện và {b}% cho quạt cây, nên cô Hoa mua cả hai chỉ hết {money(m)} nghìn đồng. '
            'Gọi x, y (nghìn đồng) lần lượt là giá niêm yết của nồi cơm điện và quạt cây (x > 0, y > 0).')
    ka, kb = num(F(100 - a, 100)), num(F(100 - b, 100))
    items = [(f'Phương trình biểu thị tổng giá niêm yết là x + y = {money(n if t[0] else m)}.', t[0], f'Tổng giá niêm yết là {money(n)} nghìn đồng nên x + y = {money(n)}.'),
             (f'Sau khi giảm giá, chiếc nồi cơm điện có giá {ka if t[1] else num(F(a, 100))}x (nghìn đồng).', t[1], f'Giảm {a}% thì còn {100-a}% giá niêm yết, tức {ka}x (nghìn đồng).'),
             (f'Giá niêm yết của chiếc quạt cây là {money(y if t[2] else x)} nghìn đồng.', t[2], f'Giải hệ x + y = {money(n)} và {ka}x + {kb}y = {money(m)} được x = {x}, y = {y}.'),
             (f'Nhờ giảm giá, cô Hoa tiết kiệm được {money(n - m if t[3] else F(x * a, 100))} nghìn đồng.', t[3], f'Số tiền tiết kiệm là {money(n)} − {money(m)} = {money(n - m)} (nghìn đồng).')]
    return tf(text, items, dict(t='sale', a=a, b=b, x=x, y=y))


def t3(rng, v):
    """Tỉ số lượng giác, hệ thức trong tam giác vuông."""
    t = flags(rng)
    if v == 0:
        while True:
            h = rng.choice([45, 50, 55, 60, 65, 70]); a = rng.choice([10, 12, 14, 15]); b = a + rng.choice([5, 6, 8, 10])
            d1, d2 = h / math.tan(deg(a)), h / math.tan(deg(b))
            if all(far(z, 0) for z in (d1, d2, d1 - d2)): break
        text = (f'Đèn của một ngọn hải đăng đặt tại điểm A ở độ cao AH = {h} m so với mặt biển (H là hình chiếu của A trên mặt biển). Từ một con tàu tại điểm B trên mặt biển, người ta nhìn thấy ngọn đèn với góc nâng ∠ABH = {a}°. '
                f'Tàu chạy thẳng về phía chân hải đăng đến điểm C thì góc nâng là ∠ACH = {b}°.')
        items = [(f'BH = AH · {"cot" if t[0] else "tan"} {a}°.', t[0], f'Tam giác ABH vuông tại H nên cot B = BH/AH, suy ra BH = AH · cot {a}°.'),
                 (f'Khi ở B, tàu cách chân hải đăng khoảng {round(d1) if t[1] else round(h / math.sin(deg(a)))} m (làm tròn đến hàng đơn vị).', t[1], f'BH = {h} · cot {a}° ≈ {round(d1)} (m).'),
                 (f'Khi ở C, tàu cách chân hải đăng khoảng {round(d2) if t[2] else round(h * math.tan(deg(b)))} m (làm tròn đến hàng đơn vị).', t[2], f'CH = {h} · cot {b}° ≈ {round(d2)} (m).'),
                 (f'Quãng đường tàu đi từ B đến C dài khoảng {round(d1 - d2) if t[3] else round(d1 - d2) + 25} m (làm tròn đến hàng đơn vị).', t[3], f'BC = BH − CH = {h}(cot {a}° − cot {b}°) ≈ {round(d1 - d2)} (m).')]
        return tf(text, items, dict(t='light', h=h, a=a, b=b), fig=('light', a, b))
    if v == 1:
        a, b, c = rng.choice([(3, 4, 5), (6, 8, 10), (9, 12, 15), (12, 16, 20), (15, 20, 25)])
        if rng.random() < .5: a, b = b, a
        B = math.degrees(math.atan2(b, a)); h = F(a * b, c); hb = F(a * a, c)
        text = f'Cho tam giác ABC vuông tại A, đường cao AH (H thuộc BC). Biết AB = {a} cm, AC = {b} cm.'
        items = [(f'BC = {c if t[0] else a + b} cm.', t[0], f'Theo định lí Pythagore, BC = √({a}² + {b}²) = √{c*c} = {c} (cm).'),
                 (f'{"tan" if t[1] else "cot"} B = {F(b, a).numerator}/{F(b, a).denominator}.' if F(b, a).denominator > 1 else f'{"tan" if t[1] else "cot"} B = {F(b, a)}.', t[1], f'tan B = AC/AB = {b}/{a}' + ('.' if math.gcd(a, b) == 1 else f' = {F(b, a).numerator}/{F(b, a).denominator}.')),
                 (f'Số đo góc B (làm tròn đến độ) là {round(B) if t[2] else 90 - round(B)}°.', t[2], f'Từ tan B = {F(b, a).numerator}/{F(b, a).denominator}, dùng máy tính cầm tay được ∠B ≈ {round(B)}°.'),
                 (f'AH = {num(h if t[3] else h + F(6, 5))} cm.', t[3], f'AH = AB · sin B = {a} · {F(b, c).numerator}/{F(b, c).denominator} = {num(h)} (cm).')]
        return tf(text, items, dict(t='alt', a=a, b=b, c=c), fig=('alt', a, b))
    if v == 2:
        while True:
            L = rng.choice([4, 5, 6, 7]); a = rng.choice([62, 65, 68, 70, 72]); e = rng.choice([F(1, 2), F(3, 10), F(2, 5)])
            h, d = L * math.sin(deg(a)), L * math.cos(deg(a)); d2 = d + float(e); a2 = math.degrees(math.acos(d2 / L))
            if far(h, 2) and far(d, 2) and far(a2, 0, .12): break
        text = (f'Một chiếc thang dài {L} m dựa vào bức tường thẳng đứng, chân thang đặt trên mặt đất nằm ngang. Lúc đầu thang tạo với mặt đất một góc {a}°.')
        items = [(f'Đầu trên của thang chạm tường ở độ cao {L} · {"sin" if t[0] else "cos"} {a}° (m).', t[0], f'Trong tam giác vuông có cạnh huyền là thang, độ cao là cạnh đối diện góc {a}° nên bằng {L} · sin {a}°.'),
                 (f'Độ cao đó khoảng {r1(h if t[1] else L * math.tan(deg(a)) / 2, 2)} m (làm tròn đến hàng phần trăm).', t[1], f'{L} · sin {a}° ≈ {r1(h, 2)} (m).'),
                 (f'Chân thang cách chân tường khoảng {r1(d if t[2] else d + .5, 2)} m (làm tròn đến hàng phần trăm).', t[2], f'{L} · cos {a}° ≈ {r1(d, 2)} (m).'),
                 (f'Nếu kéo chân thang ra xa tường thêm {num(e)} m thì góc giữa thang và mặt đất còn khoảng {round(a2) if t[3] else round(a2) - 5}° (làm tròn đến độ).', t[3], f'Chân thang cách tường khoảng {r1(d2, 2)} m, côsin của góc mới xấp xỉ {r1(d2, 2)}/{L} ≈ {r1(d2 / L, 3)}, nên góc mới khoảng {round(a2)}°.')]
        return tf(text, items, dict(t='ladder', L=L, a=a, e=e), fig=('ladder', a))
    while True:
        s = rng.choice([240, 252, 270, 288, 300]); a = rng.choice([18, 20, 22, 24, 25]); m = rng.choice([1, 2])
        sm = s * 1000 // 60; L = F(s * m, 60); h = float(L) * math.sin(deg(a)); g = float(L) * math.cos(deg(a))
        if far(h, 1) and far(g, 1): break
    text = (f'Một máy bay cất cánh từ đường băng với tốc độ trung bình {s} km/h, đường bay lên là đường thẳng tạo với mặt đất một góc {a}°. Sau {m} phút, máy bay ở vị trí B; gọi A là điểm cất cánh, H là hình chiếu vuông góc của B trên mặt đất.')
    items = [(f'Quãng đường AB dài {num(L if t[0] else L * 2 if m == 1 else L / 2)} km.', t[0], f'{m} phút = {m}/60 giờ nên AB = {s} · {m}/60 = {num(L)} (km).'),
             (f'BH = AB · {"sin" if t[1] else "cos"} {a}°.', t[1], f'Tam giác ABH vuông tại H, BH đối diện góc A nên BH = AB · sin {a}°.'),
             (f'Sau {m} phút, máy bay ở độ cao khoảng {r1(h if t[2] else g)} km (làm tròn đến hàng phần mười).', t[2], f'BH = {num(L)} · sin {a}° ≈ {r1(h)} (km).'),
             (f'Khi đó điểm H cách điểm cất cánh A khoảng {r1(g if t[3] else g + 1)} km (làm tròn đến hàng phần mười).', t[3], f'AH = {num(L)} · cos {a}° ≈ {r1(g)} (km).')]
    return tf(text, items, dict(t='plane', s=s, a=a, m=m), fig=('plane', a))


def term(f):
    d = F(f).denominator
    while d % 2 == 0: d //= 2
    while d % 5 == 0: d //= 5
    return d == 1


def t4(rng, v):
    """Đường tròn."""
    t = flags(rng)
    if v == 0:
        R, s, om = rng.choice([z for z in TRIPLES if term(F(2 * z[0] * z[1], z[2]))])
        ab = F(2 * R * s, om)
        text = f'Từ điểm M nằm ngoài đường tròn (O; {R} cm) kẻ hai tiếp tuyến MA, MB với đường tròn (A, B là các tiếp điểm). Biết OM = {om} cm. Gọi H là giao điểm của OM và AB.'
        items = [(f'Tam giác OAM vuông tại {"A" if t[0] else "M"}.', t[0], 'MA là tiếp tuyến tại A nên OA ⊥ MA, tam giác OAM vuông tại A.'),
                 (f'MB = {s if t[1] else om - R} cm.', t[1], f'MB = MA = √(OM² − OA²) = √({om}² − {R}²) = {s} (cm).'),
                 ('Đường thẳng OM là đường trung trực của đoạn thẳng AB.' if t[2] else 'Điểm H là trung điểm của đoạn thẳng OM.', t[2], 'MA = MB và OA = OB nên OM là đường trung trực của AB; H là trung điểm của AB.' + ('' if t[2] else f' Còn OH = OA²/OM = {R*R}/{om}, khác một nửa OM.')),
                 (f'AB = {num(ab if t[3] else ab / 2)} cm.', t[3], f'AH là đường cao của tam giác vuông OAM nên AH = OA · MA/OM = {R} · {s}/{om} = {num(ab/2)} (cm), suy ra AB = 2AH = {num(ab)} (cm).')]
        if not t[2] and 2 * R * R == om * om: return t4(rng, v)
        return tf(text, items, dict(t='tangents', R=R, om=om), fig=('geo', 'two_tangents', R, s, om))
    if v == 1:
        R = rng.choice([3, 4, 6, 9, 12])
        text = f'Cho đường tròn (O; {R} cm) và điểm M sao cho OM = {2*R} cm. Kẻ hai tiếp tuyến MA, MB với đường tròn (A, B là các tiếp điểm).'
        arc = F(2 * R, 3)
        items = [(f'∠AOM = {60 if t[0] else 30}°.', t[0], f'Tam giác OAM vuông tại A có cos ∠AOM = OA/OM = 1/2 nên ∠AOM = 60°.'),
                 (f'MA = {sq(R, 3) if t[1] else R} cm.', t[1], f'MA = √(OM² − OA²) = √({4*R*R} − {R*R}) = {sq(R, 3)} (cm).'),
                 ('Tam giác MAB là tam giác đều.' if t[2] else 'Tam giác MAB là tam giác vuông cân.', t[2], '∠AMO = 30° và MO là tia phân giác của góc AMB nên ∠AMB = 60°. Lại có MA = MB nên tam giác MAB đều.'),
                 (f'Độ dài cung nhỏ AB bằng {pi_(arc if t[3] else arc / 2)} cm.', t[3], f'∠AOB = 2 · 60° = 120°. Độ dài cung nhỏ AB là 120/180 · π · {R} = {pi_(arc)} (cm).')]
        return tf(text, items, dict(t='double', R=R), fig=('geo', 'two_tangents', 3, math.sqrt(27), 6))
    if v == 2:
        R, r, d = rng.choice([(3, 4, 5), (6, 8, 10), (9, 12, 15), (12, 16, 20), (15, 20, 25)])
        if rng.random() < .5: R, r = r, R
        ab = F(2 * R * r, d)
        text = f'Cho hai đường tròn (O; {R} cm) và (O′; {r} cm) có OO′ = {d} cm.'
        items = [(f'Hai đường tròn đã cho {"cắt nhau tại hai điểm" if t[0] else "tiếp xúc ngoài"}.', t[0], f'Vì |{R} − {r}| < {d} < {R} + {r} nên hai đường tròn cắt nhau tại hai điểm, gọi là A và B.'),
                 ('Đường thẳng OO′ là đường trung trực của dây chung của hai đường tròn.' if t[1] else 'Dây chung của hai đường tròn song song với đường thẳng OO′.', t[1], 'OA = OB và O′A = O′B nên OO′ là đường trung trực của dây chung AB.'),
                 (f'Gọi A là một điểm chung của hai đường tròn. Đường thẳng OA {"là tiếp tuyến của" if t[2] else "không tiếp xúc với"} đường tròn (O′).', t[2], f'OA² + O′A² = {R*R} + {r*r} = {d*d} = OO′² nên tam giác OAO′ vuông tại A. Do OA ⊥ O′A tại A thuộc (O′) nên OA là tiếp tuyến của (O′).'),
                 (f'Độ dài dây chung của hai đường tròn bằng {num(ab if t[3] else ab / 2)} cm.', t[3], f'Đường cao kẻ từ A của tam giác vuông OAO′ bằng {R} · {r}/{d} = {num(ab/2)} (cm). Dây chung dài gấp đôi, bằng {num(ab)} cm.')]
        return tf(text, items, dict(t='twoc', R=R, r=r, d=d), fig=('twoc', R, r, d))
    R, oh, half = rng.choice([(5, 3, 4), (10, 6, 8), (13, 5, 12), (15, 9, 12), (10, 8, 6), (5, 4, 3), (17, 8, 15)])
    text = f'Cho đường tròn (O) đường kính AB = {2*R} cm. Trên đoạn OB lấy điểm H sao cho OH = {oh} cm. Qua H kẻ dây CD vuông góc với AB.'
    ac2 = (R + oh) * 2 * R
    items = [(f'Dây CD {"dài hơn" if not t[0] else "ngắn hơn"} đường kính AB.', t[0], 'Đường kính là dây lớn nhất của đường tròn, mà CD không đi qua tâm nên CD < AB.'),
             ('H là trung điểm của CD.' if t[1] else 'H là trung điểm của OB.', t[1] or 2 * oh == R, 'Đường kính AB vuông góc với dây CD tại H nên đi qua trung điểm của CD, tức HC = HD.' + ('' if t[1] else f' Còn OH = {oh} cm, HB = {R-oh} cm nên H không phải trung điểm của OB.')),
             (f'CD = {2*half if t[2] else half} cm.', t[2], f'HC = √(OC² − OH²) = √({R}² − {oh}²) = {half} (cm), suy ra CD = 2 · {half} = {2*half} (cm).'),
             (f'Tam giác ABC vuông tại {"C" if t[3] else "B"}.', t[3], 'C thuộc đường tròn đường kính AB nên OA = OB = OC, trung tuyến CO bằng nửa cạnh AB. Do đó tam giác ABC vuông tại C.')]
    return tf(text, items, dict(t='chord', R=R, oh=oh), fig=('chord', R, oh))


def pi_(f):
    f = F(f)
    if term(f):
        return 'π' if f == 1 else num(f) + 'π'
    return f'{f.numerator}π/{f.denominator}'


# ---------------------------------------------------------------- phần III
def s1(rng, v):
    if v in (0, 1, 2):
        while True:
            x0, y0 = rng.randint(-4, 6), rng.randint(-4, 6)
            a, b, c_, d = rng.choice([2, 3]), rng.choice([1, 2, 3]), rng.choice([1, 2, 3]), rng.choice([1, 2])
            # a(x + p) + b(y + q) = e;  c(x − y) + d(x + y) = f
            p, q = rng.choice([1, 2, -1, -2, 3]), rng.choice([1, -1, 2, -3])
            e = a * (x0 + p) + b * (y0 + q); f = c_ * (x0 - y0) + d * (x0 + y0)
            A2, B2 = c_ + d, d - c_
            if a * B2 - b * A2 and x0 and y0 and B2: break
        name, val = [('x₀ + y₀', x0 + y0), ('x₀ · y₀', x0 * y0), ('2x₀ + y₀', 2 * x0 + y0)][v]
        co = lambda k: '' if k == 1 else str(k)
        l1 = f'{co(a)}(x {signed(p)[1:]}) + {co(b)}(y {signed(q)[1:]}) = {num(e)}'; l2 = f'{co(c_)}(x − y) + {co(d)}(x + y) = {num(f)}'
        r1_ = e - a * p - b * q
        sol = (f'Khai triển và thu gọn, hệ trở thành <sys>{two(a, b)} = {num(r1_)}|{two(A2, B2)} = {num(f)}</sys>. Giải hệ được x₀ = {num(x0)}, y₀ = {num(y0)}. Vậy {name} = {num(val)}.')
        return sa(f'Biết (x₀; y₀) là nghiệm của hệ phương trình <sys>{l1}|{l2}</sys>. Tính {name}.', num(val), sol, dict(t='sys', l1=l1, l2=l2, name=name))
    # ẩn phụ 1/x, 1/y
    while True:
        p, q = rng.choice([1, 2, 4, 5]), rng.choice([1, 2, 4, 5])      # x = 1/u …: take x = p, y = q with integer coefficients
        a, b, c_, d = rng.choice([2, 4, 5, 8, 10]), rng.choice([2, 4, 5, 8, 10]), rng.choice([2, 4, 5, 6]), rng.choice([2, 4, 5, 10])
        e, f = F(a, p) + F(b, q), F(c_, p) - F(d, q)
        if p != q and e.denominator == 1 and f.denominator == 1 and a * d + b * c_: break
    val = p + q if v == 3 else p * q
    name = 'x₀ + y₀' if v == 3 else 'x₀ · y₀'
    l1, l2 = f'{a}/x + {b}/y = {num(e)}', f'{c_}/x − {d}/y = {num(f)}'
    sol = (f'Điều kiện x ≠ 0, y ≠ 0. Đặt u = 1/x, v = 1/y, hệ trở thành <sys>{a}u + {b}v = {num(e)}|{c_}u − {d}v = {num(f)}</sys>. '
           f'Giải hệ được u = {num(F(1, p))}, v = {num(F(1, q))}, suy ra x₀ = {p}, y₀ = {q}. Vậy {name} = {val}.')
    return sa(f'Biết (x₀; y₀) là nghiệm của hệ phương trình <sys>{l1}|{l2}</sys>. Tính {name}.', num(val), sol, dict(t='sys', l1=l1, l2=l2, name=name))


def s2(rng, v):
    if v == 0:
        while True:
            a, c_ = rng.choice([3, 4, 5, 6, 7]), rng.choice([1, 2, 3]); b, d = rng.randint(1, 9), rng.randint(10, 30)
            k = a - c_
            if k > 0 and (b + d) % k: break
        top = F(b + d, k); n = math.floor(top)
        return sa(f'Bất phương trình {a}x − {b} < {lin(c_, d)} có bao nhiêu nghiệm là số nguyên dương?', str(n),
                  f'{a}x − {b} < {lin(c_, d)} ⇔ {lin(k, 0)} < {b+d} ⇔ x < {b+d}/{k}. '.replace(f'⇔ {lin(k, 0)} < {b+d} ⇔ x < {b+d}/{k}', f'⇔ x < {b+d}' if k == 1 else f'⇔ {lin(k, 0)} < {b+d} ⇔ x < {b+d}/{k}') + f'Các nghiệm nguyên dương là 1; 2; …; {n}. Có {n} nghiệm.',
                  dict(t='count', left=f'{a}x − {b}', right=lin(c_, d)))
    if v == 1:
        N, pos, neg, need = rng.choice([(25, 4, 1, 60), (20, 5, 2, 58), (30, 5, 2, 94), (25, 5, 1, 83), (20, 10, 5, 110)])
        x = math.ceil(F(need + neg * N, pos + neg))
        return sa(f'Một cuộc thi có {N} câu hỏi. Mỗi câu trả lời đúng được cộng {pos} điểm, mỗi câu trả lời sai hoặc không trả lời bị trừ {neg} điểm. Để vào vòng trong, thí sinh cần đạt ít nhất {need} điểm. Hỏi thí sinh phải trả lời đúng ít nhất bao nhiêu câu?',
                  str(x), f'Gọi x là số câu trả lời đúng (x ∈ ℕ, x ≤ {N}). Số điểm là {pos}x − {neg if neg > 1 else ""}({N} − x) ≥ {need} ⇔ {pos+neg}x ≥ {need + neg*N} ⇔ x ≥ {num(F(need + neg*N, pos + neg)) if term(F(need + neg*N, pos + neg)) else f"{need + neg*N}/{pos+neg}"}. Số nguyên nhỏ nhất thỏa mãn là {x}.',
                  dict(t='quiz', N=N, pos=pos, neg=neg, need=need))
    if v == 2:
        first, per, have = rng.choice([(14, 12, 150), (12, 11, 140), (15, 13, 200), (13, 12, 180), (12, 10, 118)])
        x = math.floor(F(have - first, per)) + 1
        return sa(f'Một hãng taxi tính giá {first} nghìn đồng cho ki-lô-mét đầu tiên và {per} nghìn đồng cho mỗi ki-lô-mét tiếp theo. Bác Nam có {have} nghìn đồng. Với số tiền đó, bác đi được quãng đường dài nhất là bao nhiêu ki-lô-mét (kết quả là số nguyên)?',
                  str(x), f'Gọi x (km) là quãng đường đi được, x nguyên, x ≥ 1. Số tiền phải trả là {first} + {per}(x − 1) ≤ {have} ⇔ {per}(x − 1) ≤ {have - first} ⇔ x − 1 ≤ {have - first}/{per}. Số nguyên lớn nhất thỏa mãn là x = {x}.',
                  dict(t='taxi', first=first, per=per, have=have))
    if v == 3:
        while True:
            p, q = rng.choice([(2, 3), (3, 4), (2, 5), (3, 5)]); a, b, c_ = rng.randint(1, 7), rng.randint(1, 7), rng.randint(1, 4)
            top = F(c_ * p * q + a * q + b * p, q - p)   # (x − a)/p − (x + b)/q ≤ c
            if top.denominator != 1 and top < 99: break
        n = math.floor(top); k = q - p; rhs = c_ * p * q + a * q + b * p
        return sa(f'Tìm số nguyên lớn nhất thỏa mãn bất phương trình (x − {a})/{p} − (x + {b})/{q} ≤ {c_}.', str(n),
                  f'Nhân hai vế với {p*q} > 0: {q}(x − {a}) − {p}(x + {b}) ≤ {c_*p*q} ⇔ {lin(k, 0)} ≤ {rhs}' + ('' if k == 1 else f' ⇔ x ≤ {rhs}/{k}') + f'. Số nguyên lớn nhất thỏa mãn là {n}.',
                  dict(t='bigint', e=f'(x − {a})/{p} − (x + {b})/{q}', c=c_))
    box, empty, cap, man = rng.choice([(18, 4, 900, 65), (25, 0, 750, 60), (30, 0, 1000, 70), (24, 0, 800, 62), (15, 0, 630, 58)])[0:4]
    x = math.floor(F(cap - man, box))
    return sa(f'Một thang máy chở hàng có tải trọng tối đa {cap} kg. Mỗi thùng hàng nặng {box} kg và người vận chuyển nặng {man} kg đi cùng thang. Mỗi chuyến, thang máy chở được nhiều nhất bao nhiêu thùng hàng?',
              str(x), f'Gọi x là số thùng hàng (x ∈ ℕ). Điều kiện {box}x + {man} ≤ {cap} ⇔ {box}x ≤ {cap - man} ⇔ x ≤ {cap - man}/{box}. Số tự nhiên lớn nhất thỏa mãn là {x}.', dict(t='lift', box=box, man=man, cap=cap))


def s3(rng, v):
    if v == 0:
        m = rng.choice([2, 3, 5]); a, b, d = rng.choice([(3, 2, 5), (4, 3, 2), (5, 2, 4), (6, 5, 3), (7, 4, 2)])
        val = a - b + d
        return sa(f'Tính giá trị của biểu thức (√{a*a*m} − √{b*b*m} + √{d*d*m}) : √{m}.', str(val), f'Biểu thức trong ngoặc bằng {a}√{m} − {b}√{m} + {d}√{m} = {val}√{m}. Chia cho √{m} được {val}.', dict(t='expr'))
    if v == 1:
        m, p, q = rng.choice([(7, 3, 2), (5, 3, 2), (3, 2, 1), (10, 5, 3), (13, 6, 3), (6, 4, 2)])
        val = p - q
        return sa(f'Tính giá trị của biểu thức √(({p} − √{m})²) + √(({q} − √{m})²).', str(val), f'√(({p} − √{m})²) = |{p} − √{m}| = {p} − √{m} vì {p} > √{m}; √(({q} − √{m})²) = |{q} − √{m}| = √{m} − {q} vì {q} < √{m}. Tổng bằng {p} − {q} = {val}.', dict(t='expr'))
    if v == 2:
        k, n = rng.choice([(4, 3), (4, 5), (4, 2), (4, 4), (4, 6)]); 
        # √(4x) + √(9x) − √x = 4√x
        rhs = 4 * n; x = n * n
        return sa(f'Tìm x, biết √(4x) + √(9x) − √x = {rhs}.', str(x), f'Điều kiện x ≥ 0. Ta có 2√x + 3√x − √x = {rhs} ⇔ 4√x = {rhs} ⇔ √x = {n} ⇔ x = {x} (thỏa mãn).', dict(t='solve'))
    if v == 3:
        k = rng.choice([F(12, 10), F(14, 10), F(15, 10), F(11, 10), F(13, 10)]); V = k ** 3
        return sa(f'Một bể nước dạng hình lập phương chứa đầy được {num(V)} m³ nước. Độ dài cạnh trong của bể bằng bao nhiêu mét?', num(k), f'Gọi cạnh của bể là a (m). Ta có a³ = {num(V)} nên a = ∛{num(V)} = {num(k)} (m).', dict(t='cube', V=V))
    while True:
        h = rng.choice([20, 30, 45, 60, 75, 90, 110])
        d = 3.57 * math.sqrt(h)
        if far(d): break
    return sa(f'Khi trời quang, người đứng ở độ cao h (m) so với mặt biển có tầm nhìn xa tính gần đúng bằng công thức d = 3,57√h (km). Trên một ngọn hải đăng, người gác đèn đứng ở độ cao {h} m. Tầm nhìn xa của người đó là bao nhiêu ki-lô-mét (làm tròn đến hàng phần mười)?',
              r1(d), f'd = 3,57 · √{h} ≈ {r1(d)} (km).', dict(t='horizon', h=h))


def s4(rng, v):
    if v in (0, 1):
        while True:
            a = rng.randint(1, 5); p, q = rng.randint(-5, 6), rng.randint(-5, 6); k = p + 2 * a - q if False else (p + a) - (q - a)
            x0 = rng.randint(-8, 12)
            N = k * x0 + a * (p + q)
            if k and x0 not in (a, -a) and N and abs(N) <= 60 and p and q and p != -a and q != a: break
        P = lambda z: '(' + lin(1, z) + ')'
        eq = f'{P(p)}/(x − {a}) − {P(q)}/(x + {a}) = {num(N)}/(x² − {a*a})'
        return sa(f'Tìm nghiệm của phương trình {eq}.', num(x0),
                  f'Điều kiện x ≠ {a}, x ≠ {M}{a}. Quy đồng và khử mẫu: {P(p)}(x + {a}) − {P(q)}(x − {a}) = {num(N)} ⇔ {lin(k, a * (p + q))} = {num(N)} ⇔ x = {num(x0)} (thỏa mãn điều kiện).', dict(t='rat', eq=eq))
    if v == 2:
        w, S1, S2, x = rng.choice([(3, 45, 36, 27), (2, 44, 36, 20), (3, 42, 28, 15), (4, 60, 40, 20), (3, 63, 45, 18), (2, 54, 42, 16)])
        assert F(S1, x + w) == F(S2, x - w)
        return sa(f'Một ca nô xuôi dòng {S1} km hết thời gian đúng bằng thời gian ngược dòng {S2} km trên cùng khúc sông. Biết tốc độ của dòng nước là {w} km/h. Tính tốc độ của ca nô khi nước lặng (đơn vị km/h).', str(x),
                  f'Gọi x (km/h) là tốc độ của ca nô khi nước lặng (x > {w}). Ta có {S1}/(x + {w}) = {S2}/(x − {w}) ⇔ {S1}(x − {w}) = {S2}(x + {w}) ⇔ {S1 - S2}x = {w*(S1 + S2)} ⇔ x = {x} (thỏa mãn).', dict(t='boat2', w=w, S1=S1, S2=S2))
    if v == 3:
        a, b, x = rng.choice([(180, 120, 20), (240, 160, 40), (300, 200, 50), (210, 150, 25), (360, 240, 60)])
        # tổ một làm a sản phẩm, tổ hai làm b sản phẩm cùng thời gian, tổ một mỗi giờ hơn e sản phẩm
        e = F(x * (a - b), b)
        if e.denominator != 1:
            return s4(rng, v)
        e = int(e)
        return sa(f'Trong cùng một khoảng thời gian, máy thứ nhất đóng được {a} hộp sữa còn máy thứ hai đóng được {b} hộp. Biết mỗi phút máy thứ nhất đóng nhiều hơn máy thứ hai {e} hộp. Hỏi mỗi phút máy thứ hai đóng được bao nhiêu hộp sữa?', str(x),
                  f'Gọi x là số hộp máy thứ hai đóng được trong một phút (x > 0). Ta có {a}/(x + {e}) = {b}/x ⇔ {a}x = {b}(x + {e}) ⇔ {a - b}x = {b*e} ⇔ x = {x} (thỏa mãn).', dict(t='rate', a=a, b=b, e=e))
    m0, s, p, x = rng.choice([(200, 10, 25, 40), (150, 20, 25, 10), (300, 10, 20, F(75, 2)), (180, 10, 20, F(45, 2)), (120, 10, 25, 24), (240, 5, 20, 45)])
    assert F(m0 * s, 100) + x == F(p, 100) * (m0 + x), (m0, s, p, x)
    return sa(f'Có {m0} g dung dịch muối nồng độ {s}%. Cần cho thêm bao nhiêu gam muối để được dung dịch có nồng độ {p}%?', num(x),
              f'Trong dung dịch ban đầu có {num(F(m0*s, 100))} g muối. Gọi x (g) là lượng muối thêm vào (x > 0). Ta có ({num(F(m0*s, 100))} + x)/({m0} + x) = {num(F(p, 100))} ⇔ {num(F(m0*s, 100))} + x = {num(F(p, 100))}({m0} + x) ⇔ {num(1 - F(p, 100))}x = {num(F(p*m0, 100) - F(m0*s, 100))} ⇔ x = {num(x)}.', dict(t='salt', m0=m0, s=s, p=p))


def s5(rng, v):
    if v == 0:
        while True:
            a = rng.choice([24, 26, 28, 30, 32]); b = a + rng.choice([10, 12, 14, 16]); d = rng.choice([20, 25, 30, 40, 50])
            h = d / (1 / math.tan(deg(a)) - 1 / math.tan(deg(b)))
            if far(h) and h < 99: break
        return sa(f'Để đo chiều cao CH của một ăng-ten thẳng đứng, bạn Hải chọn hai điểm A, B trên mặt đất sao cho A, B, H thẳng hàng theo thứ tự đó và AB = {d} m. Bạn đo được ∠CAH = {a}° và ∠CBH = {b}°. Chiều cao CH bằng bao nhiêu mét (làm tròn đến hàng phần mười)?', r1(h),
                  f'AH = CH · cot {a}°, BH = CH · cot {b}°. Do AB = AH − BH nên CH(cot {a}° − cot {b}°) = {d}, suy ra CH = {d}/(cot {a}° − cot {b}°) ≈ {r1(h)} (m).', dict(t='tower', a=a, b=b, d=d), fig=('tower', a, b))
    if v == 1:
        while True:
            L = rng.choice([60, 80, 100, 120, 150]); a = rng.choice([35, 38, 42, 48, 52]); k = rng.choice([F(12, 10), F(15, 10), F(16, 10)])
            h = L * math.sin(deg(a)) + float(k)
            if far(h) and h < 99.9: break
        return sa(f'Bạn Nam thả diều. Dây diều dài {L} m, được kéo căng và tạo với phương nằm ngang một góc {a}°. Tay bạn Nam cầm dây ở độ cao {num(k)} m so với mặt đất. Diều ở độ cao bao nhiêu mét so với mặt đất (làm tròn đến hàng phần mười)?', r1(h),
                  f'So với tay cầm dây, diều cao hơn {L} · sin {a}° ≈ {r1(L * math.sin(deg(a)), 2)} (m). Độ cao của diều so với mặt đất khoảng {r1(L * math.sin(deg(a)), 2)} + {num(k)} ≈ {r1(h)} (m).', dict(t='kite', L=L, a=a, k=k))
    if v == 2:
        while True:
            h, s = rng.choice([6, 7, 8, 9, 10, 12]), rng.choice([5, F(13, 2), F(15, 2), 9, 11, 14])
            g = math.degrees(math.atan(h / float(s)))
            if far(g, 0, .1) and h != s: break
        return sa(f'Một cột đèn thẳng đứng cao {h} m có bóng trên mặt đất nằm ngang dài {num(s)} m. Tia nắng tạo với mặt đất một góc bao nhiêu độ (làm tròn đến độ)?', str(round(g)),
                  f'Gọi α là góc giữa tia nắng và mặt đất. Ta có tan α = {h}/{num(s)}, dùng máy tính cầm tay được α ≈ {round(g)}°.', dict(t='sun', h=h, s=s))
    if v == 3:
        while True:
            h, a = rng.choice([18, 21, 24, 27, 30, 36]), rng.choice([28, 32, 35, 38, 40, 42]); 
            d = h / math.tan(deg(a))
            if far(d): break
        return sa(f'Từ đỉnh A của một tòa nhà cao {h} m, người ta nhìn thấy một chiếc xe đỗ tại điểm C trên mặt đất với góc tạo bởi tia AC và phương nằm ngang bằng {a}°. Xe cách chân tòa nhà bao nhiêu mét (làm tròn đến hàng phần mười)?', r1(d),
                  f'Gọi B là chân tòa nhà. ∠ACB bằng góc giữa AC và phương nằm ngang (hai góc so le trong) nên ∠ACB = {a}°. Khoảng cách BC = AB · cot {a}° = {h} · cot {a}° ≈ {r1(d)} (m).', dict(t='down', h=h, a=a))
    while True:
        L, a = rng.choice([5, 6, 8, 10, 12]), rng.choice([55, 58, 62, 65, 68, 72]); 
        d = L * math.sin(deg(90 - a))
        if far(d, 1): break
    return sa(f'Mái của một nhà kho có mặt cắt là tam giác ABC cân tại A với AB = AC = {L} m và ∠ABC = {90 - a}°. Độ cao AH của mái so với xà ngang BC bằng bao nhiêu mét (làm tròn đến hàng phần mười)?', r1(L * math.sin(deg(90 - a))),
              f'Tam giác ABH vuông tại H nên AH = AB · sin B = {L} · sin {90 - a}° ≈ {r1(L * math.sin(deg(90 - a)))} (m).', dict(t='roof', L=L, b=90 - a))


def s6(rng, v):
    if v == 0:
        R, d, h = rng.choice([(5, 3, 4), (10, 6, 8), (13, 5, 12), (15, 9, 12), (17, 8, 15), (25, 7, 24), (20, 12, 16)])
        return sa(f'Cho đường tròn (O) và dây AB = {2*h} cm. Khoảng cách từ tâm O đến dây AB bằng {d} cm. Tính bán kính của đường tròn (đơn vị cm).', str(R),
                  f'Gọi H là chân đường vuông góc kẻ từ O đến AB. H là trung điểm của AB nên AH = {h} cm. OA = √(AH² + OH²) = √({h}² + {d}²) = {R} (cm).', dict(t='chordR', l=2 * h, d=d), fig=('chordO', d, h))
    if v == 1:
        R, r, h, d = rng.choice([(13, 15, 12, 14), (15, 20, 12, 25), (10, 17, 8, 21), (13, 20, 12, 21), (15, 13, 12, 14), (20, 15, 12, 25)])
        return sa(f'Hai đường tròn (O; {R} cm) và (O′; {r} cm) cắt nhau tại A và B, AB = {2*h} cm. Biết O và O′ nằm khác phía đối với đường thẳng AB. Tính độ dài đoạn nối tâm OO′ (đơn vị cm).', str(d),
                  f'OO′ vuông góc với AB tại trung điểm H của AB, AH = {h} cm. OH = √({R}² − {h}²) = {math.isqrt(R*R-h*h)}, O′H = √({r}² − {h}²) = {math.isqrt(r*r-h*h)} (cm). Vậy OO′ = {math.isqrt(R*R-h*h)} + {math.isqrt(r*r-h*h)} = {d} (cm).', dict(t='two2', R=R, r=r, ab=2 * h), fig=('twoc', R, r, d))
    if v == 2:
        R, s, om = rng.choice([z for z in TRIPLES if 2 * z[1] < 100])
        return sa(f'Từ điểm M nằm ngoài đường tròn (O; {R} cm) kẻ hai tiếp tuyến MA, MB (A, B là các tiếp điểm). Một tiếp tuyến khác của đường tròn, tiếp xúc tại điểm C thuộc cung nhỏ AB, cắt MA, MB lần lượt tại D và E. Biết OM = {om} cm. Tính chu vi tam giác MDE (đơn vị cm).', str(2 * s),
                  f'Theo tính chất hai tiếp tuyến cắt nhau, DC = DA và EC = EB. Chu vi tam giác MDE bằng MD + DC + CE + EM = MD + DA + EB + EM = MA + MB = 2MA. Mà MA = √({om}² − {R}²) = {s} (cm) nên chu vi bằng {2*s} cm.', dict(t='peri', R=R, om=om))
    if v == 3:
        l, h, R = rng.choice([(16, 4, 10), (24, 8, 13), (8, 2, 5), (30, 9, 17), (40, 8, 29), (12, 2, 10), (24, 6, 15)])
        return sa(f'Một vòm cổng có dạng một cung tròn AB. Khoảng cách giữa hai chân vòm là AB = {l} m, điểm cao nhất của vòm cách AB {h} m. Tính bán kính của đường tròn chứa cung AB (đơn vị mét).', str(R),
                  f'Gọi O là tâm, R là bán kính, H là trung điểm của AB. AH = {l//2} m và OH = R − {h}. Tam giác OAH vuông tại H: R² = {l//2}² + (R − {h})² ⇔ {2*h}R = {(l//2)**2 + h*h} ⇔ R = {R}.', dict(t='arch', l=l, h=h), fig=('arch',))
    R, a, b = rng.choice([(25, 40, 48), (25, 30, 48), (13, 24, 10), (17, 30, 16), (5, 6, 8), (10, 12, 16), (15, 18, 24)])
    d1, d2 = math.isqrt(R * R - a * a // 4), math.isqrt(R * R - b * b // 4)
    return sa(f'Cho đường tròn (O; {R} cm) và hai dây song song AB = {a} cm, CD = {b} cm nằm khác phía đối với tâm O. Tính khoảng cách giữa hai dây AB và CD (đơn vị cm).', str(d1 + d2),
              f'Khoảng cách từ O đến AB là √({R}² − {a//2}²) = {d1} (cm), đến CD là √({R}² − {b//2}²) = {d2} (cm). Tâm O nằm giữa hai dây nên khoảng cách giữa hai dây là {d1} + {d2} = {d1+d2} (cm).', dict(t='par', R=R, a=a, b=b))


def paper(seed, no):
    rng = random.Random(seed)
    ctr = {k: 0 for k in 'ABCD'}
    k = no - 1
    at = lambda shift, n: (k * 1 + shift + (k // n if n in (5,) else 0)) % n      # đề 1–5 và 6–10 không lặp lại cùng một tổ hợp dạng
    part1 = [draw(lambda: f(rng, ctr, at(i * 2, 5)), ctr) for i, f in enumerate([p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12])]
    part2 = [draw(lambda: f(rng, at(sh, n))) for f, sh, n in ((t1, 0, 4), (t2, 1, 5), (t3, 2, 4), (t4, 1, 4))]
    part3 = [draw(lambda: f(rng, at(i * 3 + 1, 5))) for i, f in enumerate([s1, s2, s3, s4, s5, s6])]
    return dict(grade=9, no=no, code='', parts=[part1, part2, part3])
