"""Toán 5 Hải Phòng: 40 phút, làm bài ngay trên đề. Phần I 7 câu (4đ), Phần II 5 câu tự luận (6đ).

Sở chưa công bố số câu của đề lớp 5; tỉ lệ 4 điểm trắc nghiệm, 6 điểm tự luận theo đề cuối học kì I năm học 2025–2026 của trường Tiểu học Vĩnh Bảo,
Tiểu học Đồng Hòa (Hải Phòng) và đề chung Hà Nội ngày 18/12/2026. Câu soạn mới, có dùng lại dạng của tools/hcm22/src/gen5.py với số liệu khác.
"""
import random
import re
from decimal import Decimal as D
from fractions import Fraction as F

import gen5 as G
from uniq import draw
from gen5 import d, money, nice, part, essay
from common import shuffle_options

PI = D('3.14')


def mixed(rng, ctr):
    """Hỗn số có phần phân số thập phân → số thập phân."""
    a, den = rng.randint(2, 28), rng.choice([10, 100, 100, 1000])
    n = rng.choice([z for z in (3, 7, 9, 13, 27, 41, 59, 83, 107, 219) if z < den])
    v = D(a) + D(n) / den
    correct = d(v)
    wrong = [d(D(a) + D(n) / (den * 10)), d(D(a) + D(n) / 10) if n < 10 and den != 10 else d(D(a * 10) + D(n) / den), f'{a},{n}' if den != 10 and n < den // 10 else d(D(n) + D(a) / 100), d(D(a) / 10 + D(n) / den), d(D(a) + D(n + 1) / den)]
    return G.mc5(rng, ctr, f'Hỗn số {a} {n}/{den} viết dưới dạng số thập phân là', correct, wrong,
                 f'{n}/{den} = {d(D(n)/den)} nên {a} {n}/{den} = {correct}.', dict(t='mixed', a=a, n=n, den=den))


def place(rng, ctr):
    """Giá trị của chữ số trong số thập phân."""
    dg = rng.sample(range(1, 10), 5)
    s = f'{dg[0]}{dg[1]},{dg[2]}{dg[3]}{dg[4]}'
    i = rng.choice([2, 3, 4])
    den = 10 ** (i - 1)
    return G.mc5(rng, ctr, f'Giá trị của chữ số {dg[i]} trong số {s} là', f'{dg[i]}/{den}', [f'{dg[i]}/{z}' for z in (10, 100, 1000, 10000) if z != den],
                 f'Chữ số {dg[i]} ở hàng {["phần mười", "phần trăm", "phần nghìn"][i-2]} nên có giá trị {dg[i]}/{den}.', dict(t='place', s=s, g=dg[i]))


def half_circle(rng, ctr):
    dd = rng.choice([D(4), D(6), D(8), D(10), D(12), D(20)])
    half = dd * PI / 2
    correct = d(half + dd) + ' cm'
    return G.mc5(rng, ctr, f'Một miếng bìa hình nửa hình tròn có đường kính {d(dd)} cm. Chu vi miếng bìa đó là (lấy π = 3,14)', correct,
                 [d(half) + ' cm', d(dd * PI) + ' cm', d(dd * PI + dd) + ' cm', d(half + dd / 2) + ' cm'],
                 f'Nửa đường tròn dài {d(dd)} × 3,14 : 2 = {d(half)} (cm). Chu vi miếng bìa gồm nửa đường tròn và đường kính: {d(half)} + {d(dd)} = {correct}.', dict(t='half', d=str(dd)), fig=('half',))


# ---- câu 7: đúng ghi Đ, sai ghi S ----
def st_unit(rng, ok):
    a = rng.choice([2, 3, 4, 6, 7])
    k = rng.choice(['ha', 'km', 'm', 'tan'])
    if k == 'ha':
        return f'{a} ha = {money(a * (10000 if ok else 1000))} m²', f'1 ha = {money(10000)} m² nên {a} ha = {money(a * 10000)} m²'
    if k == 'km':
        return f'{a} km² = {a * (100 if ok else 10)} ha', f'1 km² = 100 ha nên {a} km² = {a * 100} ha'
    if k == 'm':
        b = rng.choice([5, 8, 9])
        return f'{a} m² {b} dm² = {d(D(a) + D(b) / (100 if ok else 10))} m²', f'{b} dm² = {d(D(b)/100)} m² nên {a} m² {b} dm² = {d(D(a) + D(b)/100)} m²'
    b = rng.choice([25, 40, 75, 60])
    return f'{a} tấn {b} kg = {d(D(a) + D(b) / (1000 if ok else 100))} tấn', f'{b} kg = {d(D(b)/1000)} tấn nên {a} tấn {b} kg = {d(D(a) + D(b)/1000)} tấn'


def st_cmp(rng, ok):
    a, x, y = rng.randint(3, 60), rng.randint(2, 8), rng.randint(1, 9)
    big, small = D(a) + D(x) / 10, D(a) + D(x - 1) / 10 + D(90 + y) / 1000        # 7,4 and 7,39x
    return f'{d(big)} {">" if ok else "<"} {d(small)}', f'Phần nguyên bằng nhau, hàng phần mười {x} > {x-1} nên {d(big)} > {d(small)}'


def st_mul(rng, ok):
    a = nice(2, 60, 2, rng)
    k = rng.choice([D('0.1'), D('0.01'), D(10), D(100)])
    right, wrong = a * k, a / k
    return f'{d(a)} × {d(k)} = {d(right if ok else wrong)}', f'{d(a)} × {d(k)} = {d(right)}'


def st_shape(rng, ok):
    good = [('Hình thang có một cặp cạnh đối diện song song.', 'Đó là đặc điểm của hình thang'), ('Hình tam giác có 3 đường cao.', 'Mỗi đỉnh của hình tam giác kẻ được một đường cao, nên có 3 đường cao'),
            ('Trong một hình tròn, đường kính dài gấp 2 lần bán kính.', 'Đường kính bằng 2 lần bán kính'), ('Hai hình tam giác có cùng độ dài đáy và cùng chiều cao thì có diện tích bằng nhau.', 'Diện tích hình tam giác bằng đáy nhân chiều cao rồi chia cho 2')]
    bad = [('Diện tích hình tam giác bằng độ dài đáy nhân với chiều cao (cùng một đơn vị đo).', 'Phải lấy độ dài đáy nhân với chiều cao rồi chia cho 2'), ('Chu vi hình tròn bằng bán kính nhân với số 3,14.', 'Chu vi hình tròn bằng đường kính nhân với 3,14'),
           ('Trong một hình tròn, các bán kính có độ dài khác nhau.', 'Trong một hình tròn, các bán kính đều bằng nhau'), ('Hình thang vuông có 4 góc vuông.', 'Hình thang vuông có một cạnh bên vuông góc với hai đáy, tức là có 2 góc vuông')]
    s, why = rng.choice(good if ok else bad)
    return s[:-1], why


def cau7(rng):
    while True:
        t = [rng.random() < .5 for _ in range(4)]
        if 1 <= sum(t) <= 3:
            break
    st = [f(rng, ok) for f, ok in zip((st_unit, st_cmp, st_mul, st_shape), t)]
    return dict(kind='tf', text='Đúng ghi Đ, sai ghi S vào chỗ chấm:', statements=[f'{l}) {s}. ……' for l, (s, _) in zip('abcd', st)], truths=t, answer=''.join('Đ' if z else 'S' for z in t),
                solution=' '.join(f'{l}) {w}.' for l, (_, w) in zip('abcd', st)), points=F(1), check=dict(t='tf5'), fig=None)


# ---- tự luận ----
def cau8(rng):
    a, b = nice(20, 400, 2, rng), nice(20, 90, 1, rng)
    while True:
        u, v = nice(60, 300, 1, rng), nice(10, 59, 2, rng)
        if u - v > 0: break
    m, n = nice(4, 60, 2, rng), nice(2, 9, 1, rng)
    while True:
        f = rng.choice([D(6), D(8), D('2.5'), D('1.6'), D('3.2'), D('4.5'), D(12), D(15)])
        e = nice(2, 24, 1, rng)
        c = e * f
        if c != c.to_integral_value() and c > 12: break
    P = F(1, 2)
    calc = [(a, '+', b, a + b), (u, '−', v, u - v), (m, '×', n, m * n), (c, ':', f, e)]
    parts = [part(f'{l}) {d(x)} {o} {d(y)}', d(z), f'{d(x)} {o} {d(y)} = {d(z)}.', P) for l, (x, o, y, z) in zip('abcd', calc)]
    return essay('Câu 8', F(2), 'Đặt tính rồi tính:', parts, check=dict(t='calc4'))


def cau9(rng, v):
    q = G.q8(rng, ['mul', 'div', 'sub'][v % 3])
    q['label'] = 'Câu 9'
    return q


def cau10(rng, v):
    if v < 3:
        q = G.q9(rng, ['shop', 'fuel', 'bottle'][v])
        q['label'], q['points'] = 'Câu 10', F(1)
        q['parts'][0]['points'] = F(1)
        return q
    if v == 3:
        bag, price = rng.choice([D('0.5'), D('0.4'), D('0.25')]), rng.choice([18000, 22000, 25000, 30000])
        n = rng.randint(24, 60)
        tot = bag * n
        text = f'Cô Lan có {d(tot)} kg bánh đa khô. Cô chia đều vào các túi, mỗi túi {d(bag)} kg, rồi bán với giá {money(price)} đồng một túi. Hỏi bán hết số bánh đa đó, cô Lan thu được bao nhiêu tiền?'
        sol = f'<b>Bài giải.</b><br/>Số túi bánh đa là: {d(tot)} : {d(bag)} = {n} (túi). Số tiền cô Lan thu được là: {money(price)} × {n} = {money(price * n)} (đồng). <br/>Đáp số: {money(price * n)} đồng.'
        return essay('Câu 10', F(1), text, [part('', money(price * n) + ' đồng', sol, F(1))], check=dict(t='bag', tot=str(tot), bag=str(bag), price=price))
    while True:
        x, y, z = [nice(8, 40, 1, rng) for _ in range(3)]
        m = (x + y + z) / 3
        if m * 10 == (m * 10).to_integral_value() and len({x, y, z}) == 3: break
    text = f'Trong ba ngày đi biển, thuyền của bác Hùng đánh được lần lượt {d(x)} kg, {d(y)} kg và {d(z)} kg tôm. Hỏi trung bình mỗi ngày thuyền của bác Hùng đánh được bao nhiêu ki-lô-gam tôm?'
    sol = f'<b>Bài giải.</b><br/>Ba ngày thuyền của bác Hùng đánh được: {d(x)} + {d(y)} + {d(z)} = {d(x + y + z)} (kg). Trung bình mỗi ngày đánh được: {d(x + y + z)} : 3 = {d(m)} (kg). <br/>Đáp số: {d(m)} kg tôm.'
    return essay('Câu 10', F(1), text, [part('', d(m) + ' kg', sol, F(1))], check=dict(t='mean3', xs=[str(x), str(y), str(z)]))


def cau11(rng, v):
    if v == 0:
        q = G.q10(rng)
    elif v < 4:
        q = G.q11(rng, ['wheel', 'bed', 'table'][v - 1])
    elif v == 4:
        dd, L = rng.choice([(D(20), D(35)), (D(10), D(24)), (D(20), D(42)), (D(30), D(50)), (D(40), D(65))])
        S1, S2 = L * dd, (dd / 2) ** 2 * PI
        P_ = 2 * L + dd * PI
        text = f'Một sân chơi gồm phần giữa là hình chữ nhật có chiều dài {d(L)} m, chiều rộng {d(dd)} m và hai đầu là hai nửa hình tròn có đường kính bằng chiều rộng (như hình vẽ). (Lấy π = 3,14.)'
        q = essay('Câu 11', F(3, 2), text, [part('a) Tính chu vi sân chơi.', d(P_) + ' m', f'Hai nửa hình tròn ghép lại thành một hình tròn đường kính {d(dd)} m, chu vi là: {d(dd)} × 3,14 = {d(dd*PI)} (m). Chu vi sân chơi là: {d(dd*PI)} + {d(L)} × 2 = {d(P_)} (m).', F(3, 4)),
                                            part('b) Tính diện tích sân chơi.', d(S1 + S2) + ' m²', f'Diện tích phần hình chữ nhật là: {d(L)} × {d(dd)} = {d(S1)} (m²). Diện tích hai nửa hình tròn là: {d(dd/2)} × {d(dd/2)} × 3,14 = {d(S2)} (m²). Diện tích sân chơi là: {d(S1)} + {d(S2)} = {d(S1+S2)} (m²). <br/>Đáp số: a) {d(P_)} m; b) {d(S1+S2)} m².', F(3, 4))],
                  fig=('yard', d(L) + ' m', d(dd) + ' m'), check=dict(t='yard', L=str(L), d=str(dd)))
    else:
        a, b, r = rng.choice([(36, 25, 4), (40, 30, 3), (24, 15, 5), (50, 32, 2), (45, 24, 5)])
        S = D(a * b) / 2
        text = f'Một mảnh vườn hình tam giác vuông có hai cạnh góc vuông dài {a} m và {b} m. Người ta trồng rau trên cả mảnh vườn, trung bình mỗi mét vuông thu được {r} kg rau.'
        q = essay('Câu 11', F(3, 2), text, [part('a) Tính diện tích mảnh vườn.', d(S) + ' m²', f'Diện tích mảnh vườn là: {a} × {b} : 2 = {d(S)} (m²).', F(3, 4)),
                                            part('b) Cả mảnh vườn thu được bao nhiêu tạ rau?', d(S * r / 100) + ' tạ', f'Số rau thu được là: {r} × {d(S)} = {d(S * r)} (kg). Đổi: {d(S * r)} kg = {d(S * r / 100)} tạ. <br/>Đáp số: a) {d(S)} m²; b) {d(S * r / 100)} tạ rau.', F(3, 4))],
                  fig=('tri', f'{a} m', f'{b} m'), check=dict(t='tri', a=a, b=b, r=r))
    q['label'] = 'Câu 11'
    return q


def distinct(make):
    """Draw again until the four options are four different numbers (44 and 44,0 are the same number)."""
    while True:
        q = make()
        v = [re.sub(r' ?(cm²|m²|dm²|cm|dm|m)$', '', o).replace('\u00a0', '').replace(',', '.') for o in q['options']]
        try:
            if len({D(z) for z in v}) == 4:
                return q
        except ArithmeticError:
            return q
        ctr_undo(q)


def ctr_undo(q):
    CTR[q['answer']] -= 1


def group4(z):
    """5000 → 5 000, the way the grade 5 textbook writes it."""
    if isinstance(z, str):
        return re.sub(r'(?<![\d,\u00a0])(\d{1,2})(\d{3})(?![\d\u00a0])', '\\1\u00a0\\2', z)
    if isinstance(z, list):
        return [group4(x) for x in z]
    if isinstance(z, dict):
        return {k: v if k in ('check', 'fig') else group4(v) for k, v in z.items()}
    return z


CTR = {}


def paper(seed, no):
    rng = random.Random(seed)
    CTR.clear()
    CTR.update({z: 0 for z in 'ABCD'})
    ctr = CTR
    k = no - 1
    pk = lambda lst, off=0: lst[(k + off) % len(lst)]
    I = [lambda: distinct(lambda: G.q1(rng, ctr)) if k % 2 else place(rng, ctr), lambda: distinct(lambda: G.q2(rng, ctr)),
         lambda: distinct(pk([lambda: G.q4(rng, ctr, 'round'), lambda: mixed(rng, ctr)])), lambda: distinct(lambda: G.q3(rng, ctr, pk(['m2dm2', 'ha', 'km2', 'dm2'], 1))),
         lambda: G.q5(rng, ctr, pk(['height', 'tri', 'trap'])), lambda: half_circle(rng, ctr) if k % 4 == 3 else G.q6(rng, ctr, pk(['area', 'r', 'd'])), lambda: cau7(rng)]
    p1 = [draw(f, ctr) for f in I]
    p2 = [draw(f) for f in (lambda: cau8(rng), lambda: cau9(rng, k), lambda: cau10(rng, k % 5), lambda: cau11(rng, (k * 5 + k // 6) % 6), lambda: G.q12(rng, pk(['pair', 'dist', 'quarter'])))]
    for q in p1[:6]:
        q['points'] = F(1, 2)
    return dict(grade=5, no=no, code='', parts=group4([p1, p2]))
