"""Grade 5: 6 MC ý (3đ) + 6 essay ý (7đ), 35 minutes, TP.HCM matrix.
Số và phép tính 6đ · Hình học và đo lường 4đ.
"""
from fractions import Fraction as F
from decimal import Decimal as D
import random
from common import *


def d(x):
    """Decimal → Vietnamese string."""
    x = D(str(x)).normalize()
    s = format(x, 'f')
    if '.' in s: s = s.rstrip('0').rstrip('.')
    ip, _, fp = s.partition('.')
    neg = ip.startswith('-'); ip = ip.lstrip('-')
    if len(ip) > 4 or (len(ip) == 4 and False):
        g = ''
        while len(ip) > 3:
            g = '\u00a0' + ip[-3:] + g; ip = ip[:-3]
        ip = ip + g
    return ('−' if neg else '') + ip + (',' + fp if fp else '')


def money(n):
    n = int(n); s = str(n); out = ''
    while len(s) > 3:
        out = '\u00a0' + s[-3:] + out; s = s[:-3]
    return s + out


def mc5(rng, ctr, text, correct, wrong, sol, check, fig=None):
    opts, ans = shuffle_options(rng, correct, wrong, ctr)
    return dict(kind='mc', text=text, options=opts, answer=ans, solution=sol, check=check, fig=fig, points=F(1, 2))


def q1(rng, ctr):
    a, b, c, dd = rng.randint(1, 99), rng.randint(1, 9), rng.randint(1, 9), rng.randint(1, 9)
    if b == c: c = c % 9 + 1
    v = D(a) + D(b) / 10 + D(c) / 100 + D(dd) / 1000
    text = f'Số gồm {a} đơn vị, {b} phần mười, {c} phần trăm và {dd} phần nghìn được viết là'
    correct = d(v)
    wrong = [f'{a},{c}{b}{dd}', f'{a},{b}{dd}{c}', f'{a},{dd}{c}{b}', f'{a},{b}{c}', f'{a}{b},{c}{dd}']
    sol = f'Phần nguyên là {a}; sau dấu phẩy lần lượt là chữ số hàng phần mười {b}, hàng phần trăm {c}, hàng phần nghìn {dd}: {correct}.'
    return mc5(rng, ctr, text, correct, wrong, sol, dict(t='q1', a=a, b=b, c=c, d=dd, val=correct))


def q2(rng, ctr):
    base = rng.randint(2, 40)
    digits = rng.sample(range(1, 10), 3)
    cands = [D(base) + D(digits[0]) / 10, D(base) + D(digits[0]) / 10 + D(digits[1]) / 100,
             D(base) + D(digits[1]) / 10 + D(digits[0]) / 100, D(base) + D(digits[0]) / 10 + D(digits[2]) / 1000,
             D(base) + D(digits[2]) / 100]
    cands = list(dict.fromkeys(cands))[:4]
    while len(cands) < 4:
        cands.append(cands[-1] + D('0.01'))
    big = rng.random() < .5
    best = max(cands) if big else min(cands)
    word = 'lớn nhất' if big else 'bé nhất'
    text = f'Trong các số {"; ".join(d(c) for c in cands)}, số {word} là'
    correct = d(best)
    wrong = [d(c) for c in cands if c != best]
    sol = (f'Các số có cùng phần nguyên {base}. So sánh lần lượt chữ số hàng phần mười, rồi hàng phần trăm, hàng phần nghìn: '
           + (' > '.join(d(c) for c in sorted(cands, reverse=True))) + f'. Số {word} là {correct}.')
    return mc5(rng, ctr, text, correct, wrong, sol, dict(t='q2', c=[str(c) for c in cands], big=big, val=correct))


def q3(rng, ctr, v=None):
    v = v or rng.choice(['m2dm2', 'ha', 'km2', 'dm2'])
    if v == 'm2dm2':
        a, b = rng.randint(2, 30), rng.choice([5, 8, 12, 25, 40, 75])
        val = D(a) + D(b) / 100
        text = f'{a} m² {b} dm² = ... m². Số thích hợp điền vào chỗ chấm là'
        correct = d(val); wrong = [f'{a},{b}' if b < 10 else d(D(a) + D(b) / 1000), d(D(a) + D(b) / 10), d(D(a) * 100 + b), f'{a},{b:03d}']
        sol = f'1 dm² = 0,01 m² nên {b} dm² = {d(D(b)/100)} m². Vậy {a} m² {b} dm² = {correct} m².'
    elif v == 'ha':
        a = rng.choice([2, 3, 5, 7, 12]); b = rng.choice([D('0.5'), D('1.2'), D('2.5'), D('0.75'), D(4)])
        val = b * 10000
        text = f'{d(b)} ha = ... m². Số thích hợp điền vào chỗ chấm là'
        correct = d(val); wrong = [d(b * 100), d(b * 1000), d(b * 100000), d(b * 10)]
        sol = f'1 ha = 10 000 m² nên {d(b)} ha = {d(b)} × 10 000 = {correct} m².'
    elif v == 'km2':
        a, b = rng.randint(1, 9), rng.choice([5, 25, 40, 60, 8])
        val = D(a) + D(b) / 100
        text = f'{a} km² {b} ha = ... km². Số thích hợp điền vào chỗ chấm là'
        correct = d(val); wrong = [d(D(a) + D(b) / 10), d(D(a) + D(b) / 1000), d(D(a) * 100 + b), d(D(a) + D(b) / 10000)]
        sol = f'1 km² = 100 ha nên {b} ha = {d(D(b)/100)} km². Vậy {a} km² {b} ha = {correct} km².'
    else:
        a = rng.choice([350, 1250, 75, 408, 2600])
        val = D(a) / 100
        text = f'{a} dm² = ... m². Số thích hợp điền vào chỗ chấm là'
        correct = d(val); wrong = [d(D(a) / 10), d(D(a) / 1000), d(D(a) * 100), d(D(a) / 10000)]
        sol = f'100 dm² = 1 m² nên {a} dm² = {a} : 100 = {correct} m².'
    return mc5(rng, ctr, text, correct, wrong, sol, dict(t='q3', v=v, text=text, val=correct))


def q4(rng, ctr, v=None):
    v = v or rng.choice(['round', 'fraction'])
    if v == 'round':
        x = D(rng.randint(100, 9999)) / 100 + D(rng.randint(1, 9)) / 1000
        place = rng.choice(['phần mười', 'phần trăm', 'đơn vị'])
        q = {'phần mười': D('0.1'), 'phần trăm': D('0.01'), 'đơn vị': D(1)}[place]
        r = x.quantize(q, rounding='ROUND_HALF_UP')
        text = f'Làm tròn số {d(x)} đến hàng {place} ta được số'
        correct = d(r) if place != 'phần mười' else format(r, 'f').replace('.', ',')
        if place == 'phần trăm': correct = format(r, 'f').replace('.', ',')
        other = [x.quantize(D('0.1'), rounding='ROUND_HALF_UP'), x.quantize(D('0.01'), rounding='ROUND_HALF_UP'), x.quantize(D(1), rounding='ROUND_HALF_UP'),
                 x.quantize(q, rounding='ROUND_DOWN') if x.quantize(q, rounding='ROUND_DOWN') != r else r + q, r - q]
        wrong = [format(o, 'f').replace('.', ',') for o in other]
        sol = f'Xét chữ số ngay sau hàng {place}: nếu bé hơn 5 thì giữ nguyên, từ 5 trở lên thì cộng thêm 1 vào hàng {place}. Ta được {correct}.'
        chk = dict(t='q4', v=v, x=str(x), place=place, val=correct)
    else:
        num_ = rng.choice([7, 37, 125, 309, 2046, 45]); den = rng.choice([10, 100, 1000])
        val = D(num_) / den
        text = f'Phân số thập phân {num_}/{den} viết dưới dạng số thập phân là'
        correct = d(val); wrong = [d(val * 10), d(val / 10), d(val * 100), d(val / 100)]
        sol = f'{num_}/{den} = {num_} : {den} = {correct} (dời dấu phẩy sang trái {len(str(den)) - 1} chữ số).'
        chk = dict(t='q4', v=v, n=num_, den=den, val=correct)
    return mc5(rng, ctr, text, correct, wrong, sol, chk)


def q5(rng, ctr, v=None):
    v = v or rng.choice(['tri', 'trap', 'height'])
    if v == 'tri':
        a = D(rng.randint(30, 160)) / 10; h = D(rng.randint(2, 12))
        S = a * h / 2
        text = f'Một hình tam giác có độ dài đáy {d(a)} cm và chiều cao {d(h)} cm. Diện tích hình tam giác đó là'
        correct = d(S) + ' cm²'; wrong = [d(a * h) + ' cm²', d(a + h) + ' cm²', d((a + h) * 2) + ' cm²', d(S) + ' cm']
        sol = f'S = đáy × chiều cao : 2 = {d(a)} × {d(h)} : 2 = {d(S)} (cm²).'
        chk = dict(t='q5', v=v, a=str(a), h=str(h), val=d(S)); fig = None
    elif v == 'trap':
        a = D(rng.randint(6, 20)); b = a - D(rng.randint(2, 5)); h = D(rng.randint(3, 9))
        S = (a + b) * h / 2
        text = f'Một hình thang có độ dài hai đáy lần lượt là {d(a)} cm và {d(b)} cm, chiều cao {d(h)} cm. Diện tích hình thang đó là'
        correct = d(S) + ' cm²'; wrong = [d((a + b) * h) + ' cm²', d(a * b * h / 2) + ' cm²', d((a + b) / 2 + h) + ' cm²', d(a * h) + ' cm²']
        sol = f'S = (đáy lớn + đáy bé) × chiều cao : 2 = ({d(a)} + {d(b)}) × {d(h)} : 2 = {d(S)} (cm²).'
        chk = dict(t='q5', v=v, a=str(a), b=str(b), h=str(h), val=d(S)); fig = None
    else:
        names = rng.choice([('P', 'Q', 'R', 'H'), ('A', 'B', 'C', 'K'), ('M', 'N', 'P', 'H')])
        X, Y, Z, H = names
        text = f'Trong hình tam giác {X}{Y}{Z} dưới đây, đường cao ứng với đáy {Y}{Z} là'
        correct = f'{X}{H}'
        wrong = [f'{X}{Y}', f'{X}{Z}', f'{Y}{H}', f'{H}{Z}']
        sol = f'Đường cao ứng với đáy {Y}{Z} là đoạn thẳng kẻ từ đỉnh {X} vuông góc với đáy {Y}{Z} (hoặc đường kéo dài của đáy), tức là {X}{H}.'
        chk = dict(t='q5', v=v, val=correct); fig = ('height', names, rng.choice([True, False]))
    return mc5(rng, ctr, text, correct, wrong, sol, chk, fig)


def q6(rng, ctr, v=None):
    v = v or rng.choice(['r', 'd', 'area'])
    r = D(rng.choice([2, 3, 5, 6, 10, '1.5', '2.5', '0.5']))
    pi = D('3.14')
    if v == 'r':
        C = 2 * r * pi
        text = f'Một hình tròn có bán kính {d(r)} cm. Chu vi hình tròn đó là (lấy π = 3,14)'
        correct = d(C) + ' cm'; wrong = [d(r * pi) + ' cm', d(r * r * pi) + ' cm', d(4 * r * pi) + ' cm', d(C) + ' cm²']
        sol = f'C = bán kính × 2 × 3,14 = {d(r)} × 2 × 3,14 = {correct}.'
    elif v == 'd':
        dd = 2 * r; C = dd * pi
        text = f'Một hình tròn có đường kính {d(dd)} dm. Chu vi hình tròn đó là (lấy π = 3,14)'
        correct = d(C) + ' dm'; wrong = [d(2 * C) + ' dm', d(dd * dd * pi) + ' dm', d(C / 2) + ' dm', d(C) + ' dm²']
        sol = f'C = đường kính × 3,14 = {d(dd)} × 3,14 = {correct}.'
    else:
        S = r * r * pi
        text = f'Một hình tròn có bán kính {d(r)} m. Diện tích hình tròn đó là (lấy π = 3,14)'
        correct = d(S) + ' m²'; wrong = [d(2 * r * pi) + ' m²', d(r * pi) + ' m²', d(4 * r * r * pi) + ' m²', d(S) + ' m']
        sol = f'S = bán kính × bán kính × 3,14 = {d(r)} × {d(r)} × 3,14 = {correct}.'
    return mc5(rng, ctr, text, correct, wrong, sol, dict(t='q6', v=v, r=str(r), val=correct))


def essay(label, pts, text, parts, fig=None, check=None):
    return dict(kind='essay', label=label, points=pts, text=text, parts=parts, fig=fig, check=check or {})


def part(q, a, sol, pts):
    return dict(q=q, a=a, sol=sol, points=pts)


def nice(lo, hi, dp, rng):
    while True:
        x = D(rng.randint(int(lo * 10 ** dp), int(hi * 10 ** dp))) / D(10 ** dp)
        if x != x.to_integral_value(): return x


def q7(rng):
    a = nice(10, 99, 2, rng); b = nice(1, 9, 1, rng)
    # division with exact result: c = e × f, f natural or decimal
    while True:
        f = rng.choice([D(4), D(5), D(8), D('2.5'), D('1.6'), D(12), D('3.5')])
        e = nice(1, 30, 2, rng)
        c = e * f
        if c == c.quantize(D('0.01')) and c > 10: break
    return essay('Câu 7', F(1), 'Đặt tính rồi tính:',
                 [part(f'a) {d(a)} × {d(b)}', d(a * b), f'{d(a)} × {d(b)} = {d(a * b)}. (Nhân như số tự nhiên, rồi đếm tổng số chữ số ở phần thập phân của hai thừa số để đặt dấu phẩy.)', F(1, 2)),
                  part(f'b) {d(c)} : {d(f)}', d(e), f'{d(c)} : {d(f)} = {d(e)}.' + (' (Chuyển dấu phẩy ở số bị chia và số chia sang phải cùng số chữ số để số chia là số tự nhiên rồi chia.)' if f != f.to_integral_value() else ''), F(1, 2))],
                 check=dict(t='q7', a=str(a), b=str(b), c=str(c), f=str(f), ab=d(a * b), e=d(e)))


def q8(rng, v=None):
    v = v or rng.choice(['mul', 'div', 'sub'])
    if v == 'mul':
        p = rng.choice([D('2.5'), D('1.5'), D('0.4'), D(4), D('1.2')]); x = nice(1, 20, 1, rng); q = p * x
        qa, a = f'a) Tìm x, biết: x × {d(p)} = {d(q)}', d(x)
        sa_ = f'x = {d(q)} : {d(p)} = {d(x)}. (Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số đã biết.)'
    elif v == 'div':
        p = rng.choice([D('0.5'), D('2.5'), D(4), D('0.25')]); q = nice(1, 20, 1, rng); x = q * p
        qa, a = f'a) Tìm x, biết: x : {d(p)} = {d(q)}', d(x)
        sa_ = f'x = {d(q)} × {d(p)} = {d(x)}. (Muốn tìm số bị chia, ta lấy thương nhân với số chia.)'
    else:
        p = nice(10, 60, 2, rng); q = nice(1, 9, 2, rng); x = p - q
        qa, a = f'a) Tìm x, biết: x + {d(q)} = {d(p)}', d(x)
        sa_ = f'x = {d(p)} − {d(q)} = {d(x)}. (Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết.)'
    while True:
        u = nice(20, 90, 1, rng); w = nice(1, 15, 1, rng); k = rng.choice([D(2), D('0.5'), D(4), D('1.5')])
        val = u - w * k
        if val > 0: break
    qb = f'b) Tính giá trị của biểu thức: {d(u)} − {d(w)} × {d(k)}'
    sb = f'{d(u)} − {d(w)} × {d(k)} = {d(u)} − {d(w * k)} = {d(val)}. (Thực hiện phép nhân trước, phép trừ sau.)'
    return essay('Câu 8', F(1), '', [part(qa, a, sa_, F(1, 2)), part(qb, d(val), sb, F(1, 2))],
                 check=dict(t='q8', v=v, p=str(p), q=str(q), x=str(x), u=str(u), w=str(w), k=str(k), val=d(val)))


def q9(rng, v=None):
    v = v or rng.choice(['shop', 'fuel', 'bottle'])
    if v == 'shop':
        m1, p1 = rng.choice([D('1.5'), D('2.5'), D(2), D('0.5')]), rng.choice([40000, 48000, 55000, 60000])
        m2, p2 = rng.choice([D('0.5'), D('1.5'), D('1.2'), D('0.8')]), rng.choice([90000, 120000, 150000, 80000])
        pay = 500000
        t1, t2 = m1 * p1, m2 * p2; back = pay - t1 - t2
        text = (f'Mẹ mua {d(m1)} kg cam, giá {money(p1)} đồng một ki-lô-gam và {d(m2)} kg nho, giá {money(p2)} đồng một ki-lô-gam. '
                f'Mẹ đưa cho người bán tờ {money(pay)} đồng. Hỏi người bán phải trả lại mẹ bao nhiêu tiền?')
        sol = (f'<b>Bài giải.</b><br/>Số tiền mua cam là: {money(p1)} × {d(m1)} = {money(t1)} (đồng). Số tiền mua nho là: {money(p2)} × {d(m2)} = {money(t2)} (đồng). '
               f'Số tiền người bán trả lại là: {money(pay)} − {money(t1)} − {money(t2)} = {money(back)} (đồng). <br/>Đáp số: {money(back)} đồng.')
        ans = money(back) + ' đồng'; chk = dict(v=v, m1=str(m1), p1=p1, m2=str(m2), p2=p2, val=int(back))
    elif v == 'fuel':
        per = rng.choice([D('6.5'), D('7.5'), D(8), D('5.5')]); dist = rng.choice([150, 240, 320, 180]); price = rng.choice([20000, 22000, 24000])
        lit = per * dist / 100; cost = lit * price
        text = (f'Một ô tô cứ đi 100 km thì tiêu thụ hết {d(per)} lít xăng. Hỏi ô tô đi quãng đường {dist} km thì tiêu thụ hết bao nhiêu lít xăng '
                f'và hết bao nhiêu tiền, biết giá mỗi lít xăng là {money(price)} đồng?')
        sol = (f'<b>Bài giải.</b><br/>Đi 1 km ô tô tiêu thụ hết: {d(per)} : 100 = {d(per / 100)} (lít). Đi {dist} km ô tô tiêu thụ hết: {d(per / 100)} × {dist} = {d(lit)} (lít). '
               f'Số tiền mua xăng là: {money(price)} × {d(lit)} = {money(cost)} (đồng). <br/>Đáp số: {d(lit)} lít xăng; {money(cost)} đồng.')
        ans = f'{d(lit)} lít; {money(cost)} đồng'; chk = dict(v=v, per=str(per), dist=dist, price=price, lit=d(lit), val=int(cost))
    else:
        cap = rng.choice([D('0.75'), D('1.25'), D('0.5'), D('1.5')]); n = rng.randint(12, 40); extra = rng.choice([D('0.2'), D('0.35'), D(0), D('0.4')])
        if extra >= cap: extra = D(0)
        tot = cap * n + extra
        text = f'Có {d(tot)} lít nước mắm được rót vào các chai, mỗi chai chứa {d(cap)} lít. Hỏi rót được nhiều nhất bao nhiêu chai đầy' + (' và còn thừa bao nhiêu lít?' if extra else '?')
        sol = (f'<b>Bài giải.</b><br/>Ta có {d(tot)} : {d(cap)} = {n}' + (f' (dư {d(extra)}).' if extra else '.') +
               f' Vậy rót được nhiều nhất {n} chai' + (f' và còn thừa {d(extra)} lít.' if extra else '.') +
               f' <br/>Đáp số: {n} chai' + (f'; thừa {d(extra)} lít.' if extra else '.'))
        ans = f'{n} chai' + (f', thừa {d(extra)} lít' if extra else ''); chk = dict(v=v, cap=str(cap), tot=str(tot), n=n, extra=str(extra))
    return essay('Câu 9', F(3, 2), text, [part('', ans, sol, F(3, 2))], check=dict(t='q9', **chk))


def q10(rng):
    while True:
        a = D(rng.randint(30, 90)); b = a - D(rng.randint(8, 24)); h = (a + b) / 2 if rng.random() < .5 else D(rng.randint(20, 60))
        S = (a + b) * h / 2
        if S == S.to_integral_value() and int(S) % 100 == 0: break
    rate = rng.choice([D('62.5'), D(65), D(70), D('72.5'), D(60)])
    kg = S / 100 * rate
    hdesc = 'chiều cao bằng trung bình cộng của hai đáy' if h == (a + b) / 2 else f'chiều cao {d(h)} m'
    text = (f'Một thửa ruộng hình thang có đáy lớn {d(a)} m, đáy bé {d(b)} m, {hdesc}. '
            f'Trung bình cứ 100 m² thu hoạch được {d(rate)} kg thóc.')
    sol_h = f'Chiều cao thửa ruộng là: ({d(a)} + {d(b)}) : 2 = {d(h)} (m). ' if h == (a + b) / 2 else ''
    parts = [part('a) Tính diện tích thửa ruộng.', f'{money(S)} m²', f'{sol_h}Diện tích thửa ruộng là: ({d(a)} + {d(b)}) × {d(h)} : 2 = {money(S)} (m²).', F(3, 4)),
             part('b) Hỏi trên cả thửa ruộng đó thu hoạch được bao nhiêu ki-lô-gam thóc?', f'{money(kg) if kg == kg.to_integral_value() else d(kg)} kg',
                  f'Số thóc thu hoạch được là: {d(rate)} × ({money(S)} : 100) = {money(kg) if kg == kg.to_integral_value() else d(kg)} (kg). <br/>Đáp số: a) {money(S)} m²; b) {money(kg) if kg == kg.to_integral_value() else d(kg)} kg thóc.', F(3, 4))]
    return essay('Câu 10', F(3, 2), text, parts, fig=('trap', float(a), float(b), float(h)), check=dict(t='q10', a=str(a), b=str(b), h=str(h), rate=str(rate), S=str(S), kg=str(kg)))


def q11(rng, v=None):
    v = v or rng.choice(['wheel', 'bed', 'table'])
    pi = D('3.14')
    if v == 'wheel':
        dd = rng.choice([D('0.6'), D('0.65'), D('0.7'), D('0.5'), D('0.8')]); n = rng.choice([100, 200, 250, 500, 1000])
        C = dd * pi; dist = C * n
        text = f'Bánh xe đạp của bạn An có đường kính {d(dd)} m. (Lấy π = 3,14.)'
        parts = [part('a) Tính chu vi của bánh xe.', d(C) + ' m', f'Chu vi bánh xe là: {d(dd)} × 3,14 = {d(C)} (m).', F(3, 4)),
                 part(f'b) Bạn An đi xe đạp từ nhà đến trường, bánh xe lăn trên mặt đất đúng {n} vòng. Hỏi quãng đường từ nhà An đến trường dài bao nhiêu mét?',
                      d(dist) + ' m', f'Quãng đường từ nhà An đến trường dài: {d(C)} × {n} = {d(dist)} (m). <br/>Đáp số: a) {d(C)} m; b) {d(dist)} m.', F(3, 4))]
        chk = dict(v=v, d=str(dd), n=n, C=d(C), dist=d(dist))
    elif v == 'bed':
        r = rng.choice([D(2), D('1.5'), D(3), D('2.5'), D(4)]); price = rng.choice([50000, 60000, 80000])
        S = r * r * pi; cost = S * price
        text = f'Một bồn hoa hình tròn có bán kính {d(r)} m. (Lấy π = 3,14.)'
        parts = [part('a) Tính diện tích bồn hoa.', d(S) + ' m²', f'Diện tích bồn hoa là: {d(r)} × {d(r)} × 3,14 = {d(S)} (m²).', F(3, 4)),
                 part(f'b) Tiền mua hoa và công trồng là {money(price)} đồng cho mỗi mét vuông. Hỏi trồng kín bồn hoa hết bao nhiêu tiền?', money(cost) + ' đồng',
                      f'Số tiền trồng kín bồn hoa là: {money(price)} × {d(S)} = {money(cost)} (đồng). <br/>Đáp số: a) {d(S)} m²; b) {money(cost)} đồng.', F(3, 4))]
        chk = dict(v=v, r=str(r), price=price, S=d(S), cost=int(cost))
    else:
        dd = rng.choice([D('1.2'), D('1.4'), D('1.6'), D(1), D('0.8')]); price = rng.choice([15000, 20000, 25000])
        r = dd / 2; S = r * r * pi; C = dd * pi; cost = C * price
        text = f'Một mặt bàn hình tròn có đường kính {d(dd)} m. (Lấy π = 3,14.)'
        parts = [part('a) Tính diện tích mặt bàn.', d(S) + ' m²', f'Bán kính mặt bàn là: {d(dd)} : 2 = {d(r)} (m). Diện tích mặt bàn là: {d(r)} × {d(r)} × 3,14 = {d(S)} (m²).', F(3, 4)),
                 part(f'b) Người ta viền một dải ruy băng quanh mép bàn, giá {money(price)} đồng mỗi mét. Hỏi tiền mua ruy băng vừa đủ một vòng mép bàn là bao nhiêu?', money(cost) + ' đồng',
                      f'Chu vi mặt bàn là: {d(dd)} × 3,14 = {d(C)} (m). Tiền mua ruy băng là: {money(price)} × {d(C)} = {money(cost)} (đồng). <br/>Đáp số: a) {d(S)} m²; b) {money(cost)} đồng.', F(3, 4))]
        chk = dict(v=v, d=str(dd), price=price, S=d(S), cost=int(cost))
    return essay('Câu 11', F(3, 2), text, parts, fig=('circle', v), check=dict(t='q11', **chk))


def q12(rng, v=None):
    v = v or rng.choice(['dist', 'pair', 'quarter'])
    if v == 'dist':
        a = nice(1, 20, 2, rng); b = nice(1, 9, 1, rng); c = D(10) - b if rng.random() < .5 else D(100) - b
        val = a * (b + c)
        qq = f'{d(a)} × {d(b)} + {d(a)} × {d(c)}'
        sol = f'{qq} = {d(a)} × ({d(b)} + {d(c)}) = {d(a)} × {d(b + c)} = {d(val)}.'
    elif v == 'pair':
        a = nice(1, 50, 2, rng)
        x, y = rng.choice([(D(4), D(25)), (D('0.5'), D(20)), (D('1.25'), D(8)), (D('2.5'), D(40)), (D('0.2'), D(50))])
        val = a * x * y
        qq = f'{d(x)} × {d(a)} × {d(y)}'
        sol = f'{qq} = {d(a)} × ({d(x)} × {d(y)}) = {d(a)} × {d(x * y)} = {d(val)}.'
    else:
        a = nice(1, 30, 1, rng); val = a
        qq = f'{d(a)} × 0,25 × 4'
        k = rng.choice([D('0.25'), D('0.5'), D('0.125')]); m = 1 / k
        qq = f'{d(a)} × {d(k)} × {d(m)}'
        sol = f'{qq} = {d(a)} × ({d(k)} × {d(m)}) = {d(a)} × 1 = {d(a)}.'
    return essay('Câu 12', F(1, 2), 'Tính bằng cách thuận tiện:', [part(qq, d(val), sol, F(1, 2))], check=dict(t='q12', expr=qq, val=d(val)))


def paper(seed, no):
    rng = random.Random(seed)
    ctr = {k: 0 for k in 'ABCD'}
    k = no - 1
    pk = lambda lst, off=0: lst[(k + off) % len(lst)]
    return dict(grade=5, no=no, code='', parts=[[q1(rng, ctr), q2(rng, ctr), q3(rng, ctr, pk(['m2dm2', 'ha', 'km2', 'dm2'])), q4(rng, ctr, pk(['round', 'fraction'], 1)),
                                                  q5(rng, ctr, pk(['tri', 'trap', 'height'], 2)), q6(rng, ctr, pk(['r', 'd', 'area'], 1))],
                                                 [q7(rng), q8(rng, pk(['mul', 'div', 'sub'], 2)), q9(rng, pk(['shop', 'fuel', 'bottle'])), q10(rng),
                                                  q11(rng, pk(['wheel', 'bed', 'table'], 1)), q12(rng, pk(['dist', 'pair', 'quarter'], 2))]])
