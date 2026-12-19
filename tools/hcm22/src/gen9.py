"""Grade 9: 6 essay questions following the TP.HCM matrix (Phụ lục 5), 90 minutes.

Câu 1 căn thức (1đ) · Câu 2 PT tích, PT chứa ẩn ở mẫu, BPT (3đ) · Câu 3 tỉ số lượng giác (1đ)
Câu 4 hình phẳng có hình tròn/quạt/vành khuyên (2đ) · Câu 5 lập PT/hệ PT (1đ) · Câu 6 đường tròn, tiếp tuyến (2đ)
"""
from fractions import Fraction as F
import math, random
from common import *

M = MINUS


def essay(label, pts, intro, parts, fig=None, solfig=None, check=None):
    return dict(kind='essay', label=label, points=pts, text=intro, parts=parts, fig=fig, solfig=solfig, check=check or {})


def part(q, a, sol, pts):
    return dict(q=q, a=a, sol=sol, points=pts)


def rt(m):
    return '√' + str(m)


def coef_root(c, m):
    """c√m formatted."""
    if c == 0: return '0'
    s = (M if c < 0 else '') + ('' if abs(c) == 1 else str(abs(c))) + rt(m)
    return s


# ---------- Câu 1 ----------
def cau1(rng, vb=None):
    m = rng.choice([2, 3, 5, 6, 7])
    p, q = rng.sample(range(2, 7), 2)
    r = rng.randint(1, 5)
    s1 = rng.choice([1, -1])
    c = p + s1 * q - r
    while c == 0:
        r += 1; c = p + s1 * q - r
    sign = '+' if s1 > 0 else M
    qa = f'A = √{p*p*m} {sign} √{q*q*m} − {"" if r == 1 else r}√{m}'
    sa_ = (f'Ta có √{p*p*m} = √({p*p}·{m}) = {p}√{m} và √{q*q*m} = √({q*q}·{m}) = {q}√{m}. '
           f'Do đó A = {p}√{m} {sign} {q}√{m} − {"" if r == 1 else r}√{m} = ({p} {sign} {q} − {r})√{m} = {coef_root(c, m)}.')
    a_ans = coef_root(c, m)
    # part b
    variant = vb or rng.choice(['abs', 'conj'])
    m2 = rng.choice([v for v in [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17] if v != m])
    if variant == 'abs':
        s = rng.choice([1, 2, 3, 4])
        while s * s == m2: s += 1
        big = s * s > m2
        qb = f'B = √(({rt(m2)} − {s})²) + {rt(m2)}'
        if big:
            ans = str(s)
            sb = (f'Vì {s} = √{s*s} > √{m2} nên {rt(m2)} − {s} < 0, do đó √(({rt(m2)} − {s})²) = |{rt(m2)} − {s}| = {s} − {rt(m2)}. '
                  f'Vậy B = {s} − {rt(m2)} + {rt(m2)} = {s}.')
        else:
            ans = f'2√{m2} − {s}'
            sb = (f'Vì {s} = √{s*s} < √{m2} nên {rt(m2)} − {s} > 0, do đó √(({rt(m2)} − {s})²) = |{rt(m2)} − {s}| = {rt(m2)} − {s}. '
                  f'Vậy B = {rt(m2)} − {s} + {rt(m2)} = 2√{m2} − {s}.')
        chk_b = dict(v='abs', m=m2, s=s)
    else:
        n = rng.choice([1, 2, 3])
        while n * n == m2: n += 1
        d = m2 - n * n
        qb = f'B = {num(d) if d > 0 else "(" + num(d) + ")"}/({rt(m2)} + {n}) + {n}'
        ans = rt(m2)
        sb = (f'Ta có {num(d)} = {m2} − {n*n} = ({rt(m2)})² − {n}² = ({rt(m2)} − {n})({rt(m2)} + {n}). '
              f'Nên {num(d) if d > 0 else "(" + num(d) + ")"}/({rt(m2)} + {n}) = {rt(m2)} − {n}. Vậy B = {rt(m2)} − {n} + {n} = {rt(m2)}.')
        if d < 0:
            sb = (f'Ta có {num(d)} = {m2} − {n*n} = ({rt(m2)})² − {n}² = ({rt(m2)} − {n})({rt(m2)} + {n}). '
                  f'Nên {num(d) if d > 0 else "(" + num(d) + ")"}/({rt(m2)} + {n}) = {rt(m2)} − {n}. Vậy B = {rt(m2)} − {n} + {n} = {rt(m2)}.')
        chk_b = dict(v='conj', m=m2, n=n)
    return essay('Câu 1', F(1), 'Rút gọn các biểu thức sau:',
                 [part(qa + '.', a_ans, sa_, F(1, 2)), part(qb + '.', ans, sb, F(1, 2))],
                 check=dict(t='c1', a=dict(m=m, p=p, q=q, r=r, s1=s1, ans=c), b=chk_b))


# ---------- Câu 2 ----------
def roots_fmt(rs):
    rs = sorted(set(rs))
    return '; '.join('x = ' + num(r) for r in rs)


def lin_eq(a, b):
    """a x + b written."""
    return lin(a, b)


def cau2(rng, v=None):
    # a) product equation
    v = v or rng.choice(['prod', 'group', 'square'])
    if v == 'prod':
        while True:
            a, b, c, d = rng.choice([1, 2, 3, 4]), rng.randint(-9, 9), rng.choice([1, 2, 3, 5]), rng.randint(-9, 9)
            if b and d and F(-b, a) != F(-d, c): break
        qa = f'({lin(a, b)})({lin(c, d)}) = 0'
        r1, r2 = F(-b, a), F(-d, c)
        sa_ = (f'({lin(a, b)})({lin(c, d)}) = 0 ⇔ {lin(a, b)} = 0 hoặc {lin(c, d)} = 0 ⇔ x = {num(r1)} hoặc x = {num(r2)}. '
               f'Vậy phương trình có hai nghiệm x = {num(r1)} và x = {num(r2)}.')
        chk = dict(v='prod', a=a, b=b, c=c, d=d, roots=[r1, r2])
    elif v == 'group':
        while True:
            p, q, k = rng.randint(-6, 6), rng.randint(-6, 6), rng.choice([1, 2, 3])
            if p != F(q, k) and p and q: break
        # x(x − p) − ... : k x (x − p) − q (x − p) = 0 ⇒ (x − p)(k x − q) = 0
        qa = f'{"" if k == 1 else k}x(x {signed(-p)[1:]}) {"−" if q > 0 else "+"} {abs(q)}(x {signed(-p)[1:]}) = 0'
        r1, r2 = F(p), F(q, k)
        sa_ = (f'Đặt nhân tử chung: (x {signed(-p)[1:]})({lin(k, -q)}) = 0 ⇔ x {signed(-p)[1:]} = 0 hoặc {lin(k, -q)} = 0 '
               f'⇔ x = {num(r1)} hoặc x = {num(r2)}. Vậy phương trình có hai nghiệm x = {num(r1)} và x = {num(r2)}.')
        chk = dict(v='group', p=p, q=q, k=k, roots=[r1, r2])
    else:
        while True:
            p, r = rng.randint(-5, 5), rng.randint(1, 7)
            if p: break
        qa = f'(x {signed(p)[1:]})² − {r*r} = 0'
        r1, r2 = F(-p - r), F(-p + r)
        sa_ = (f'Ta có (x {signed(p)[1:]})² − {r}² = 0 ⇔ (x {signed(p)[1:]} − {r})(x {signed(p)[1:]} + {r}) = 0 '
               f'⇔ ({lin(1, p - r)})({lin(1, p + r)}) = 0 ⇔ x = {num(r2)} hoặc x = {num(r1)}. '
               f'Vậy phương trình có hai nghiệm x = {num(r2)} và x = {num(r1)}.')
        chk = dict(v='square', p=p, r=r, roots=[r1, r2])
    ans_a = roots_fmt([r1, r2])
    # b) rational: (x + p)/(x − a) − (x + q)/(x + a) = N/(x² − a²)
    while True:
        a = rng.randint(1, 5); p, q = rng.randint(-6, 6), rng.randint(-6, 6)
        k = p + 2 * a - q
        x0 = rng.randint(-7, 9)
        if k == 0 or x0 in (a, -a): continue
        N = k * x0 + a * (p + q)
        if N == 0 or abs(N) > 60: continue
        break
    P_ = lambda v: lin(1, v) if v == 0 else '(' + lin(1, v) + ')'
    qb = f'{P_(p)}/(x − {a}) − {P_(q)}/(x + {a}) = {num(N)}/(x² − {a*a})'
    c0 = a * (p + q)
    lhs_lin = lin(k, c0)
    steps = f'⇔ {lhs_lin} = {num(N)}'
    if c0 != 0:
        steps += f' ⇔ {lin(k, 0)} = {num(N - c0)}'
    if k != 1:
        steps += f' ⇔ x = {num(x0)}'
    sb = (f'Điều kiện xác định: x ≠ {a} và x ≠ {M}{a}. Mẫu thức chung là x² − {a*a} = (x − {a})(x + {a}). '
          f'Quy đồng và khử mẫu: {P_(p)}(x + {a}) − {P_(q)}(x − {a}) = {num(N)} '
          f'⇔ {poly([1, p + a, p * a])} − ({poly([1, q - a, -q * a])}) = {num(N)} '
          f'{steps}. Giá trị x = {num(x0)} thỏa mãn điều kiện xác định. Vậy phương trình có nghiệm x = {num(x0)}.')
    # c) inequality: (x − b1)/p1 − (x + b2)/p2 ≥ c
    while True:
        p1, p2 = rng.sample([2, 3, 4, 5, 6], 2)
        b1, b2, c = rng.randint(-5, 6), rng.randint(-5, 6), rng.randint(-3, 3)
        L = p1 * p2 // math.gcd(p1, p2)
        k = F(L, p1) - F(L, p2)
        if k != 0 and b1 and b2: break
    rel = rng.choice(['≥', '>', '≤', '<'])
    rhs = L * c + F(L, p1) * b1 + F(L, p2) * b2
    bound = rhs / k
    flip = {'≥': '≤', '>': '<', '≤': '≥', '<': '>'}
    rel2 = rel if k > 0 else flip[rel]
    qc = f'({lin(1, -b1)})/{p1} − ({lin(1, b2)})/{p2} {rel} {num(c)}'
    cf = lambda v: '' if v == 1 else num(v)
    cst = -(F(L, p1) * b1 + F(L, p2) * b2)
    sc = (f'Nhân hai vế với {L} (số dương, chiều bất phương trình giữ nguyên): '
          f'{cf(F(L,p1))}({lin(1, -b1)}) − {cf(F(L,p2))}({lin(1, b2)}) {rel} {num(L*c)} '
          f'⇔ {lin(k, cst)} {rel} {num(L*c)} ⇔ {lin(k, 0)} {rel} {num(rhs)} ')
    if k == 1:
        sc = sc.rstrip() + '. '
        sc = sc.replace(f'⇔ {lin(k, 0)} {rel} {num(rhs)}', f'⇔ x {rel2} {num(bound)}')
    elif k > 0:
        sc += f'⇔ x {rel2} {num(bound)}.'
    else:
        sc += f'⇔ x {rel2} {num(bound)} (chia hai vế cho {num(k)} < 0 nên đổi chiều).'
    sc = ' '.join((sc.rstrip() + f' Vậy nghiệm của bất phương trình là x {rel2} {num(bound)}.').split())
    return essay('Câu 2', F(3), 'Giải các phương trình và bất phương trình sau:',
                 [part('a) ' + qa + '.', ans_a, sa_, F(1)), part('b) ' + qb + '.', 'x = ' + num(x0), sb, F(1)),
                  part('c) ' + qc + '.', 'x ' + rel2 + ' ' + num(bound), sc, F(1))],
                 check=dict(t='c2', a=chk, b=dict(a=a, p=p, q=q, N=N, x0=x0), c=dict(p1=p1, p2=p2, b1=b1, b2=b2, c=c, rel=rel, rel2=rel2, bound=bound)))


# ---------- Câu 3 ----------
def r2(x, dp=2):
    return vn(round(x + 1e-12, dp), dp)


def cau3(rng, v=None):
    v = v or rng.choice(['ladder', 'shadow', 'tower', 'slope'])
    if v == 'ladder':
        L = rng.choice([3, F(7, 2), 4, F(9, 2), 5, 6]); al = rng.choice([60, 62, 65, 68, 70, 72, 75])
        h = float(L) * math.sin(math.radians(al)); d = float(L) * math.cos(math.radians(al))
        intro = (f'Một chiếc thang dài {num(L)} m được đặt dựa vào bức tường thẳng đứng. Để an toàn, thang tạo với mặt đất một góc {al}°.')
        parts = [part(f'a) Đầu trên của thang chạm tường ở độ cao bao nhiêu mét so với mặt đất (làm tròn đến hàng phần trăm)?', r2(h) + ' m',
                      f'Gọi AB là thang, B là chân thang, A là đầu thang trên tường, C là chân tường; tam giác ABC vuông tại C. '
                      f'AC = AB · sin B = {num(L)} · sin {al}° ≈ {r2(h)} (m).', F(1, 2)),
                 part('b) Chân thang cách chân tường bao nhiêu mét (làm tròn đến hàng phần trăm)?', r2(d) + ' m',
                      f'BC = AB · cos B = {num(L)} · cos {al}° ≈ {r2(d)} (m).', F(1, 2))]
        chk = dict(v=v, L=L, al=al, h=round(h, 2), d=round(d, 2))
    elif v == 'shadow':
        s = rng.choice([4, 5, 6, F(15, 2), 8, 9]); al = rng.choice([35, 38, 40, 42, 45, 48, 50, 52])
        h = float(s) * math.tan(math.radians(al))
        s2 = rng.choice([v for v in [3, 4, 5, 6, 10, 12] if v != s])
        b2 = math.degrees(math.atan(h / s2))
        intro = f'Vào một buổi chiều, bóng của một cây cột cờ trên mặt đất dài {num(s)} m, tia nắng tạo với mặt đất một góc {al}°.'
        parts = [part('a) Tính chiều cao của cột cờ (làm tròn đến hàng phần trăm).', r2(h) + ' m',
                      f'Cột cờ AB vuông góc với mặt đất, bóng BC; tam giác ABC vuông tại B. AB = BC · tan C = {num(s)} · tan {al}° ≈ {r2(h)} (m).', F(1, 2)),
                 part(f'b) Lúc khác, bóng của cột cờ dài {num(s2)} m. Khi đó tia nắng tạo với mặt đất góc bao nhiêu độ (làm tròn đến độ)?', f'{round(b2)}°',
                      f'tan α = AB/BC′ ≈ {r2(h)}/{num(s2)} ≈ {r2(h / s2, 4)}, suy ra α ≈ {round(b2)}°.', F(1, 2))]
        chk = dict(v=v, s=s, al=al, s2=s2, h=round(h, 2), b2=round(b2))
    elif v == 'tower':
        H = rng.choice([20, 24, 25, 30, 36, 40]); al = rng.choice([25, 28, 30, 32, 35, 38])
        d = H / math.tan(math.radians(al))
        al2 = al + rng.choice([5, 7, 10])
        d2 = H / math.tan(math.radians(al2))
        intro = (f'Từ đỉnh một tòa nhà cao {H} m, bạn Lan nhìn thấy một chiếc ô tô đang đỗ dưới đường với góc hạ (góc giữa tia nhìn và phương nằm ngang) bằng {al}°.')
        parts = [part('a) Tính khoảng cách từ chân tòa nhà đến ô tô (làm tròn đến hàng phần trăm).', r2(d) + ' m',
                      f'Gọi A là đỉnh tòa nhà, B là chân tòa nhà, C là ô tô. Góc hạ bằng góc ACB (so le trong) nên ∠ACB = {al}°. '
                      f'Tam giác ABC vuông tại B có BC = AB : tan C = {H} : tan {al}° ≈ {r2(d)} (m).', F(1, 2)),
                 part(f'b) Ô tô tiến lại gần tòa nhà và dừng ở vị trí mới, góc hạ lúc này là {al2}°. Ô tô đã đi thêm bao nhiêu mét (làm tròn đến hàng phần trăm)?',
                      r2(d - d2) + ' m',
                      f'Khoảng cách mới BD = {H} : tan {al2}° ≈ {r2(d2)} (m). Quãng đường ô tô đi thêm ≈ {r2(d)} − {r2(d2)} ≈ {r2(d - d2)} (m).', F(1, 2))]
        # use rounded values consistently
        chk = dict(v=v, H=H, al=al, al2=al2, d=round(d, 2), dd=round(round(d, 2) - round(d2, 2), 2))
        parts[1]['a'] = r2(round(d, 2) - round(d2, 2)) + ' m'
        parts[1]['sol'] = f'Khoảng cách mới BD = {H} : tan {al2}° ≈ {r2(d2)} (m). Quãng đường ô tô đi thêm ≈ {r2(d)} − {r2(d2)} = {r2(round(d, 2) - round(d2, 2))} (m).'
    else:
        Lr = rng.choice([40, 50, 60, 80]); h = rng.choice([5, 6, 8, 10])
        ang = math.degrees(math.asin(h / Lr))
        hor = math.sqrt(Lr * Lr - h * h)
        intro = f'Một con dốc thẳng dài {Lr} m, đỉnh dốc cao {h} m so với chân dốc.'
        parts = [part('a) Tính góc tạo bởi mặt dốc và phương nằm ngang (làm tròn đến độ).', f'{round(ang)}°',
                      f'Gọi AB là mặt dốc (A ở chân dốc), BH là độ cao; tam giác ABH vuông tại H. sin A = BH/AB = {h}/{Lr} = {num(F(h, Lr))}, suy ra ∠A ≈ {round(ang)}°.', F(1, 2)),
                 part('b) Tính độ dài hình chiếu của mặt dốc trên phương nằm ngang (làm tròn đến hàng phần mười).', vn(round(hor, 1), 1) + ' m',
                      f'AH = √(AB² − BH²) = √({Lr*Lr} − {h*h}) = √{Lr*Lr - h*h} ≈ {vn(round(hor, 1), 1)} (m).', F(1, 2))]
        chk = dict(v=v, Lr=Lr, h=h, ang=round(ang), hor=round(hor, 1))
    return essay('Câu 3', F(1), intro, parts, check=dict(t='c3', **chk))


# ---------- Câu 4 ----------
def cau4(rng, v=None):
    v = v or rng.choice(['corners', 'stadium', 'ring', 'sector'])
    if v == 'corners':
        x = rng.choice([8, 10, 12, 16, 20])
        S = x * x * (1 - 3.14 / 4)
        cost = rng.choice([150, 180, 200, 250])
        intro = ('Một sân chơi hình vuông cạnh x (m). Ở bốn góc sân, người ta trồng cỏ trên bốn phần hình quạt tâm là bốn đỉnh của hình vuông, '
                 'bán kính bằng x/2, góc ở tâm 90° (như hình vẽ). Phần còn lại của sân được lát gạch.')
        parts = [part('a) Viết biểu thức tính diện tích S phần lát gạch theo x (giữ nguyên π).', 'S = x² − πx²/4',
                      'Bốn hình quạt có bán kính x/2, góc ở tâm 90°, ghép lại vừa đúng một hình tròn bán kính x/2. Tổng diện tích trồng cỏ là '
                      'π(x/2)² = πx²/4. Diện tích sân là x². Vậy S = x² − πx²/4 = x²(4 − π)/4 (m²).', F(1)),
                 part(f'b) Với x = {x} m, chi phí lát gạch là {cost} nghìn đồng mỗi mét vuông. Tính số tiền lát gạch (lấy π ≈ 3,14, làm tròn đến nghìn đồng).',
                      f'{fmt_money(round(S * cost))} nghìn đồng',
                      f'S = {x}² − 3,14·{x}²/4 = {x*x} − {vn(3.14 * x * x / 4)} = {vn(round(S, 4))} (m²). Số tiền ≈ {vn(round(S, 4))} · {cost} ≈ {fmt_money(round(S * cost))} nghìn đồng.', F(1))]
        chk = dict(v=v, x=x, cost=cost, money=round(S * cost))
        fig = ('corners',)
    elif v == 'stadium':
        P = rng.choice([71, 85.6, 107, 128.4, 142])
        x = P / (4 + 3.14)
        intro = ('Một sân tập có dạng gồm một hình chữ nhật chiều rộng x (m), chiều dài 2x (m) và hai nửa hình tròn có đường kính là hai cạnh chiều rộng, '
                 'nằm ở phía ngoài hình chữ nhật (như hình vẽ).')
        parts = [part('a) Viết biểu thức tính chu vi P của sân tập theo x (giữ nguyên π).', 'P = 4x + πx',
                      'Đường bao của sân gồm hai cạnh chiều dài (mỗi cạnh 2x) và hai nửa đường tròn đường kính x, ghép lại thành một đường tròn đường kính x. '
                      'Vậy P = 2·2x + πx = 4x + πx = (4 + π)x (m).', F(1)),
                 part(f'b) Biết chu vi sân tập là {vn(P)} m. Tính chiều rộng x của sân (lấy π ≈ 3,14, làm tròn đến hàng phần mười).',
                      f'x ≈ {vn(round(x, 1), 1)} m',
                      f'(4 + 3,14)x = {vn(P)} ⇔ 7,14x = {vn(P)} ⇔ x = {vn(P)} : 7,14 ≈ {vn(round(x, 1), 1)} (m).', F(1))]
        chk = dict(v=v, P=P, x=round(x, 1))
        fig = ('stadium',)
    elif v == 'ring':
        w = rng.choice([1, F(3, 2), 2]); x = rng.choice([4, 5, 6, 8, 10])
        S = 3.14 * (2 * float(w) * x + float(w) ** 2)
        intro = (f'Một hồ nước hình tròn bán kính x (m). Xung quanh hồ, người ta làm một lối đi rộng {num(w)} m có dạng hình vành khuyên (như hình vẽ).')
        parts = [part('a) Viết biểu thức tính diện tích S của lối đi theo x (giữ nguyên π).', f'S = π(x + {num(w)})² − πx²',
                      f'Lối đi nằm giữa đường tròn lớn bán kính x + {num(w)} và đường tròn nhỏ bán kính x. '
                      f'S = π(x + {num(w)})² − πx² = π({num(2*w)}x + {num(w*w)}) (m²).'.replace('(1x', '(x').replace('π(2x', 'π(2x'), F(1)),
                 part(f'b) Tính diện tích lối đi khi x = {x} m (lấy π ≈ 3,14, làm tròn đến hàng phần mười).', f'{vn(round(S, 1), 1)} m²',
                      f'S = 3,14·({num(2*w)}·{x} + {num(w*w)}) = 3,14·{num(2*w*x + w*w)} ≈ {vn(round(S, 1), 1)} (m²).', F(1))]
        chk = dict(v=v, w=w, x=x, S=round(S, 1))
        fig = ('ring', float(w))
    else:
        n = rng.choice([60, 72, 90, 120, 135, 150]); x = rng.choice([3, 4, 5, 6])
        l = 3.14 * x * n / 180
        Pp = 2 * x + l
        price = rng.choice([40, 50, 60])
        intro = (f'Một bồn hoa có dạng hình quạt tròn bán kính x (m), góc ở tâm {n}° (như hình vẽ).')
        parts = [part('a) Viết biểu thức tính diện tích S và độ dài cung ℓ của bồn hoa theo x (giữ nguyên π).',
                      f'S = πx²·{n}/360, ℓ = πx·{n}/180',
                      f'Diện tích hình quạt bán kính R, góc ở tâm n° là πR²n/360, độ dài cung là πRn/180. '
                      f'Vậy S = πx²·{n}/360 = ({frac_pi(F(n, 360))})x² (m²) và ℓ = πx·{n}/180 = ({frac_pi(F(n, 180))})x (m).', F(1)),
                 part(f'b) Với x = {x} m, người ta rào xung quanh bồn hoa (gồm hai bán kính và cung tròn) bằng hàng rào giá {price} nghìn đồng mỗi mét. '
                      'Tính tiền làm hàng rào (lấy π ≈ 3,14, làm tròn đến nghìn đồng).',
                      f'{fmt_money(round(Pp * price))} nghìn đồng',
                      f'ℓ = 3,14·{x}·{n}/180 ≈ {vn(round(l, 4))} (m). Chu vi bồn hoa = 2·{x} + ℓ ≈ {vn(round(Pp, 4))} (m). '
                      f'Tiền làm hàng rào ≈ {vn(round(Pp, 4))} · {price} ≈ {fmt_money(round(Pp * price))} nghìn đồng.', F(1))]
        chk = dict(v=v, n=n, x=x, price=price, money=round(Pp * price))
        fig = ('sector', n)
    return essay('Câu 4', F(2), intro, parts, fig=fig, check=dict(t='c4', **chk))


def frac_pi(f):
    f = F(f)
    if f.numerator == 1:
        return f'π/{f.denominator}' if f.denominator != 1 else 'π'
    return f'{f.numerator}π/{f.denominator}' if f.denominator != 1 else f'{f.numerator}π'


def fmt_money(n):
    s = str(int(n))
    out = ''
    while len(s) > 3:
        out = '\u00a0' + s[-3:] + out; s = s[:-3]
    return s + out


# ---------- Câu 5 ----------
def cau5(rng, v=None):
    v = v or rng.choice(['shop', 'plan', 'fraction', 'ticket'])
    if v == 'shop':
        while True:
            pa, pb = rng.choice([6, 8, 10, 12, 15]), rng.choice([3, 4, 5, 7, 9])
            x, y = rng.randint(5, 25), rng.randint(5, 25)
            if pa != pb: break
        n, T = x + y, pa * x + pb * y
        intro = (f'Cô Hạnh mua tổng cộng {n} quyển sách và vở để làm phần thưởng cho học sinh, hết tất cả {fmt_money(T)} nghìn đồng. '
                 f'Mỗi quyển sách giá {pa} nghìn đồng, mỗi quyển vở giá {pb} nghìn đồng. Hỏi cô Hạnh đã mua bao nhiêu quyển sách, bao nhiêu quyển vở?')
        sol = (f'Gọi x, y lần lượt là số quyển sách và số quyển vở (x, y nguyên dương). Ta có hệ x + y = {n} và {pa}x + {pb}y = {T}. '
               f'Từ phương trình đầu, y = {n} − x. Thay vào phương trình sau: {pa}x + {pb}({n} − x) = {T} ⇔ {pa - pb}x = {T - pb * n} ⇔ x = {x}. '
               f'Suy ra y = {y}. Vậy cô Hạnh mua {x} quyển sách và {y} quyển vở.')
        ans = f'{x} quyển sách, {y} quyển vở'
        chk = dict(v=v, pa=pa, pb=pb, n=n, T=T, x=x, y=y)
    elif v == 'plan':
        while True:
            p1, p2 = rng.choice([10, 12, 15, 20]), rng.choice([5, 8, 10, 25])
            x, y = rng.randrange(100, 400, 10), rng.randrange(100, 400, 10)
            if p1 != p2 and x != y and (x * p1) % 100 == 0 and (y * p2) % 100 == 0: break
        n = x + y; T = x + y + x * p1 // 100 + y * p2 // 100
        intro = (f'Theo kế hoạch, hai tổ sản xuất phải làm tổng cộng {n} sản phẩm. Thực tế, tổ thứ nhất làm vượt mức {p1}%, tổ thứ hai làm vượt mức {p2}% '
                 f'so với kế hoạch của mỗi tổ, nên cả hai tổ làm được {T} sản phẩm. Tính số sản phẩm mỗi tổ phải làm theo kế hoạch.')
        sol = (f'Gọi x, y lần lượt là số sản phẩm tổ thứ nhất, tổ thứ hai phải làm theo kế hoạch (x, y nguyên dương). Ta có x + y = {n}. '
               f'Thực tế tổ một làm {vn(1 + p1 / 100)}x, tổ hai làm {vn(1 + p2 / 100)}y sản phẩm, nên {vn(1 + p1 / 100)}x + {vn(1 + p2 / 100)}y = {T}. '
               f'Trừ hai phương trình được {vn(p1 / 100)}x + {vn(p2 / 100)}y = {T - n}. Thay y = {n} − x: {vn((p1 - p2) / 100)}x = {vn(T - n - p2 * n / 100)} ⇔ x = {x}, y = {y}. '
               f'Vậy theo kế hoạch tổ thứ nhất làm {x} sản phẩm, tổ thứ hai làm {y} sản phẩm.')
        ans = f'Tổ 1: {x}, tổ 2: {y} sản phẩm'
        chk = dict(v=v, p1=p1, p2=p2, n=n, T=T, x=x, y=y)
    elif v == 'fraction':
        while True:
            d = rng.randint(2, 9); k = rng.randint(1, 6)
            a, b = rng.randint(1, 4), rng.randint(a_ := 2, 7) if False else rng.randint(2, 7)
            if a >= b or math.gcd(a, b) != 1: continue
            # numerator x, denominator x + d; (x + k)/(x + d + k) ... use (x + k)/(x + d) = a/b ⇒ b(x + k) = a(x + d) ⇒ x = (a d − b k)/(b − a)
            xn = F(a * d - b * k, b - a)
            if xn.denominator == 1 and xn > 0 and math.gcd(int(xn), int(xn) + d) == 1: break
        x = int(xn)
        intro = (f'Mẫu số của một phân số lớn hơn tử số {d} đơn vị. Nếu cộng thêm {k} vào tử số và giữ nguyên mẫu số thì được một phân số bằng {a}/{b}. '
                 'Tìm phân số ban đầu.')
        sol = (f'Gọi tử số là x (x nguyên, x ≠ {M}{d}), mẫu số là x + {d}. Theo đề bài ta có phương trình (x + {k})/(x + {d}) = {a}/{b}. '
               f'Điều kiện x ≠ {M}{d}. Khử mẫu: {b}(x + {k}) = {a}(x + {d}) ⇔ {b}x + {b*k} = {a}x + {a*d} ⇔ {b - a}x = {a*d - b*k} ⇔ x = {x} (thỏa mãn). '
               f'Vậy phân số ban đầu là {x}/{x + d}.').replace('⇔ 1x', '⇔ x')
        ans = f'{x}/{x + d}'
        chk = dict(v=v, d=d, k=k, a=a, b=b, x=x)
    else:
        while True:
            pa, pb = rng.choice([60, 70, 80, 90, 100]), rng.choice([30, 40, 45, 50])
            x, y = rng.randint(10, 60), rng.randint(10, 80)
            if pa > pb: break
        n, T = x + y, pa * x + pb * y
        intro = (f'Một rạp chiếu phim bán được {n} vé trong một suất chiếu, thu về {fmt_money(T)} nghìn đồng. Giá vé người lớn là {pa} nghìn đồng, '
                 f'giá vé trẻ em là {pb} nghìn đồng. Hỏi rạp đã bán được bao nhiêu vé mỗi loại?')
        sol = (f'Gọi x, y lần lượt là số vé người lớn và vé trẻ em (x, y nguyên dương). Ta có hệ x + y = {n} và {pa}x + {pb}y = {T}. '
               f'Nhân phương trình đầu với {pb} rồi trừ vế theo vế: {pa - pb}x = {T - pb * n} ⇔ x = {x}, suy ra y = {y}. '
               f'Vậy rạp bán được {x} vé người lớn và {y} vé trẻ em.')
        ans = f'{x} vé người lớn, {y} vé trẻ em'
        chk = dict(v=v, pa=pa, pb=pb, n=n, T=T, x=x, y=y)
    return essay('Câu 5', F(1), intro, [part('', ans, sol, F(1))], check=dict(t='c5', **chk))


# ---------- Câu 6 ----------
TRIPLES = [(3, 4, 5), (6, 8, 10), (9, 12, 15), (12, 16, 20), (7, 24, 25), (15, 20, 25), (5, 12, 13), (8, 15, 17)]

def term(f):
    d = F(f).denominator
    while d % 2 == 0: d //= 2
    while d % 5 == 0: d //= 5
    return d == 1


def cau6(rng, v=None):
    v = v or rng.choice(['two_tangents', 'diameter', 'tangent_chord'])
    R, t, OM = rng.choice([tr for tr in TRIPLES if term(F(2 * tr[0] * tr[1], tr[2]))])
    if v == 'two_tangents':
        AB = F(2 * R * t, OM)
        intro = (f'Từ điểm M nằm ngoài đường tròn (O; {R} cm), kẻ hai tiếp tuyến MA, MB với đường tròn (A, B là các tiếp điểm). Biết OM = {OM} cm.')
        parts = [part('a) Chứng minh bốn điểm M, A, O, B cùng thuộc một đường tròn.', 'M, A, O, B cùng thuộc đường tròn đường kính OM',
                      'Vì MA, MB là tiếp tuyến của (O) nên OA ⊥ MA và OB ⊥ MB, tức ∠OAM = ∠OBM = 90°. '
                      'Tam giác OAM vuông tại A nên A thuộc đường tròn đường kính OM; tương tự tam giác OBM vuông tại B nên B thuộc đường tròn đường kính OM. '
                      'Vậy bốn điểm M, A, O, B cùng thuộc đường tròn đường kính OM.', F(1)),
                 part('b) Gọi H là giao điểm của OM và AB. Chứng minh OM ⊥ AB tại H và tính độ dài đoạn thẳng AB.', f'AB = {num(AB)} cm',
                      f'Theo tính chất hai tiếp tuyến cắt nhau, MA = MB; lại có OA = OB = R. Do đó OM là đường trung trực của AB, suy ra OM ⊥ AB tại H và H là trung điểm của AB. '
                      f'Tam giác OAM vuông tại A: MA = √(OM² − OA²) = √({OM*OM} − {R*R}) = {t} (cm). '
                      f'AH là đường cao nên AH · OM = OA · MA, suy ra AH = {R}·{t}/{OM} = {num(F(R*t, OM))} (cm). Vậy AB = 2AH = {num(AB)} cm.', F(1))]
        chk = dict(v=v, R=R, OM=OM, AB=AB)
    elif v == 'diameter':
        # AB = 2R diameter, AD tangent at A with AD = t', BD hypotenuse. Use triple (AB, AD, BD) = scaled
        a, b, c = rng.choice([tr for tr in TRIPLES if term(F(tr[1] ** 2, tr[2])) and term(F(4 * tr[1] ** 2, 2 * tr[2]))])
        if rng.random() < .5: a, b = b, a
        AB, AD, BD = a, b, c
        if not term(F(AD * AD, BD)): AB, AD = AD, AB
        if AB % 2: AB, AD, BD = 2 * a, 2 * b, 2 * c
        DC = F(AD * AD, BD)
        intro = (f'Cho đường tròn (O) đường kính AB = {AB} cm. Kẻ tiếp tuyến Ax của (O) tại A. Trên tia Ax lấy điểm D sao cho AD = {AD} cm; '
                 f'đoạn thẳng BD cắt đường tròn (O) tại điểm thứ hai là C.')
        parts = [part('a) Chứng minh tam giác ABC vuông tại C và AC ⊥ BD.', 'Tam giác ABC vuông tại C',
                      'Tam giác ABC nội tiếp đường tròn (O) có cạnh AB là đường kính nên tam giác ABC vuông tại C, tức ∠ACB = 90°. '
                      'Do C nằm trên đoạn BD nên AC ⊥ BD tại C.', F(1)),
                 part('b) Chứng minh AD² = DC · DB và tính độ dài đoạn thẳng DC.', f'DC = {num(DC)} cm',
                      f'Vì Ax là tiếp tuyến tại A nên AB ⊥ AD, tam giác ABD vuông tại A, AC là đường cao (câu a). '
                      f'Hệ thức lượng trong tam giác vuông cho AD² = DC · DB. '
                      f'Ta có BD = √(AB² + AD²) = √({AB*AB} + {AD*AD}) = {BD} (cm). Suy ra DC = AD²/DB = {AD*AD}/{BD} = {num(DC)} (cm).', F(1))]
        chk = dict(v=v, AB=AB, AD=AD, BD=BD, DC=DC)
        R, t, OM = AB // 2, AD, BD
    else:
        AC = F(2 * R * t, OM)
        intro = (f'Cho đường tròn (O; {R} cm) và điểm M nằm ngoài đường tròn sao cho OM = {OM} cm. Kẻ tiếp tuyến MA với đường tròn (A là tiếp điểm). '
                 'Kẻ dây AC vuông góc với OM tại H.')
        parts = [part('a) Tính độ dài MA và chứng minh H là trung điểm của AC.', f'MA = {t} cm',
                      f'Vì MA là tiếp tuyến tại A nên OA ⊥ MA. Tam giác OAM vuông tại A: MA = √(OM² − OA²) = √({OM*OM} − {R*R}) = {t} (cm). '
                      'Tam giác OAC cân tại O (OA = OC) có OH là đường cao nên OH cũng là đường trung tuyến, suy ra H là trung điểm của AC.', F(1)),
                 part('b) Chứng minh MC là tiếp tuyến của đường tròn (O) và tính độ dài dây AC.', f'AC = {num(AC)} cm',
                      f'Vì OM vuông góc với AC tại trung điểm H nên OM là đường trung trực của AC, suy ra MA = MC. '
                      f'Xét tam giác OAM và tam giác OCM có OA = OC, MA = MC, OM chung nên hai tam giác bằng nhau (c.c.c), suy ra ∠OCM = ∠OAM = 90°. '
                      f'Vậy MC ⊥ OC tại C, nên MC là tiếp tuyến của (O). '
                      f'Trong tam giác OAM vuông tại A, đường cao AH thỏa AH · OM = OA · MA nên AH = {R}·{t}/{OM} = {num(F(R*t, OM))} (cm), AC = 2AH = {num(AC)} cm.', F(1))]
        chk = dict(v=v, R=R, OM=OM, AC=AC)
    return essay('Câu 6', F(2), intro, parts, solfig=('geo', v, R, t, OM), check=dict(t='c6', **chk))


def paper(seed, no):
    rng = random.Random(seed)
    k = no - 1
    pick = lambda lst, off: lst[(k + off) % len(lst)]
    qs = [cau1(rng, pick(['abs', 'conj'], 0)), cau2(rng, pick(['prod', 'group', 'square'], 1)),
          cau3(rng, pick(['ladder', 'shadow', 'tower', 'slope'], 2)), cau4(rng, pick(['corners', 'stadium', 'ring', 'sector'], 0)),
          cau5(rng, pick(['shop', 'plan', 'fraction', 'ticket'], 3)), cau6(rng, pick(['two_tangents', 'diameter', 'tangent_chord'], 0))]
    return dict(grade=9, no=no, code='', parts=[qs])
