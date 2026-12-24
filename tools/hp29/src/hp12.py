"""Toán 12 Hải Phòng: 12 câu nhiều lựa chọn (3đ) + 4 câu đúng sai (4đ) + 6 câu trả lời ngắn (3đ), 90 phút.

Dùng lại các dạng cơ bản của bộ TP.HCM (tools/hcm22/src/gen12.py, số liệu mới) và thêm các dạng gần với đề khảo sát của cụm trường THPT Hải Phòng
(nhận dạng đồ thị, quy tắc hình hộp, hàm phân thức có tiệm cận xiên, bài toán lợi nhuận, lực, so sánh hai mẫu số liệu). Câu đều soạn mới.
"""
import importlib.util
import math
import os
import random
import re
from fractions import Fraction as F

from uniq import draw
from common import MINUS as M, vn, num, pt, poly, lin, signed, shuffle_options, short_ok

_spec = importlib.util.spec_from_file_location('hcm_gen12', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'hcm22', 'src', 'gen12.py'))
B = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(B)
V = '\u20d7'


def flags(rng):
    while True:
        t = [rng.random() < .55 for _ in range(4)]
        if 1 <= sum(t) <= 3:
            return t


def money(n):
    s, out = str(int(n)), ''
    while len(s) > 3:
        out = '\u00a0' + s[-3:] + out
        s = s[:-3]
    return s + out


def mc(rng, ctr, text, correct, wrong, sol, check, fig=None):
    opts, ans = shuffle_options(rng, correct, wrong, ctr)
    return dict(kind='mc', text=text, options=opts, answer=ans, solution=sol, check=check, fig=fig)


def tf(text, items, check, fig=None):
    st = [f'{l}) {s}' for l, (s, _, _) in zip('abcd', items)]
    truths = [bool(t) for _, t, _ in items]
    sol = ' '.join(f'{l}) {e}' for l, (_, _, e) in zip('abcd', items))
    return dict(kind='tf', text=text, statements=st, truths=truths, answer=''.join('Đ' if t else 'S' for t in truths), solution=sol, check=check, fig=fig)


def sa(text, ans, sol, check, fig=None):
    assert short_ok(ans), ans
    return dict(kind='sa', text=text, answer=ans, solution=sol, check=check, fig=fig)


def far(x, dp=1, tol=.08):
    y = abs(x) * 10 ** dp
    return abs(y - math.floor(y) - .5) > tol and (dp == 0 or round(y) % 10 != 0)      # nor does it end in 0 (16,0)


# ---- the older items: vectors get their arrows ----
def arrows(q):
    T = q['check']['t']

    def uv(s):
        return re.sub(r'(?<![A-Za-zÀ-ỹ₀-₉²])([uv])(?![A-Za-zÀ-ỹ\u20d7′])', r'\1' + V, s)

    def seg(s):
        s = re.sub(r'AB = (\(|B)', 'AB' + V + r' = \1', s)
        s = s.replace(' (vectơ)', '').replace('hai vectơ AB và AC', 'hai vectơ AB' + V + ' và AC' + V)
        s = re.sub(r'AC = \(', 'AC' + V + ' = (', s).replace('AB · AC', 'AB' + V + ' · AC' + V).replace('AB' + V + ' = B − A = ', 'AB' + V + ' = ')
        return s.replace('khi AD = BC', 'khi AD' + V + ' = BC' + V).replace('⇔ AD = BC', '⇔ AD' + V + ' = BC' + V)
    f = uv if T in ('comb', 'dot', 'len', 'perp', 'angle') else seg if T in ('tfspace', 'para', 'sapara') else (lambda s: re.sub(r'OM = ', 'OM' + V + ' = ', re.sub(r'(?<![A-Za-zÀ-ỹ])([ijk])(?![A-Za-zÀ-ỹ\u20d7])', r'\1' + V, s))) if T == 'oxyz' else None
    if f:
        for k in ('text', 'solution'):
            q[k] = f(q[k])
        if 'statements' in q:
            q['statements'] = [f(s) for s in q['statements']]
    return q


def sensible(q):
    """Loại câu có số liệu không hợp thực tế, tứ phân vị rơi đúng đầu mút nhóm, bốn ý cùng đúng hoặc cùng sai, vectơ không."""
    c = q['check']
    if q['kind'] == 'tf' and len(set(q['truths'])) == 1 or c['t'] == 'perp' and (c['val'] == 0 or c['a'] == c['b'] == 0):
        return False
    if any(re.search(r',00\.', z) for z in q.get('statements') or []):
        return False
    g = c.get('g')
    if g:
        lo, hi, n, cum = g['edges'][0], g['edges'][-1], sum(g['freq']), 0
        for f in g['freq']:
            cum += f
            if 4 * cum in (n, 2 * n, 3 * n):
                return False
        for word, a, b in (('Cân nặng', 30, 90), ('chạy bộ', 0, 20), ('Chiều cao', 5, 120), ('tự học', 0, 200), ('chờ thanh toán', 0, 30)):
            if word in q['text'] and not (a <= lo and hi <= b):
                return False
    return True


def old(name):
    def run(rng, *a):
        while True:
            try:                                  # a table with too few distinct numbers for four options: draw again
                q = arrows(getattr(B, name)(rng, *a))
            except ValueError:
                continue
            if sensible(q):
                break
            if q['kind'] == 'mc':
                a[0][q['answer']] -= 1
        if q['kind'] == 'mc':
            q['solution'] = re.sub(r' Chọn .*$', '', q['solution'])
        plain = lambda z: re.sub(r'(?<![\d,.])1(?=[tx](?![A-Za-zÀ-ỹ]))', '', z)          # "+ 1t" is "+ t"
        for k in ('text', 'solution'):
            q[k] = plain(q[k])
        for k in ('statements', 'options'):
            if q.get(k):
                q[k] = [plain(z) for z in q[k]]
        return q
    return run


# ---- phần I ----
def rat(a, b, d):
    return f'({lin(a, b)})/({lin(1, d)})'


def mc_curve(rng, ctr):
    """Nhận dạng đồ thị hàm phân thức."""
    while True:
        a, d = rng.choice([1, 2, -1]), rng.choice([-2, -1, 1, 2])
        b = rng.randint(-4, 4)
        if b and a * d - b and abs(a * d - b) in (2, 3, 4) and F(b, d).denominator == 1 and abs(F(b, d)) <= 4: break
    good = 'y = ' + rat(a, b, d)
    cand = [(a, -b, -d), (-a, b, d), (a, 2 * a * d - b, d), (a, b, -d), (a, -b, d), (-a, -b, -d), (a, b + 1, d)]
    wrong = ['y = ' + rat(p, q, r) for p, q, r in cand if p * r - q and (p, q, r) != (a, b, d)]
    return mc(rng, ctr, 'Đường cong trong hình dưới là đồ thị của hàm số nào sau đây?', good, wrong,
              f'Đồ thị có tiệm cận đứng x = {num(-d)}, tiệm cận ngang y = {num(a)} và cắt trục tung tại điểm có tung độ {num(F(b, d))}. Chỉ có hàm số {good} thỏa mãn cả ba điều kiện.',
              dict(t='curve', a=a, b=b, d=d), fig=('rat', a, b, d))


def mc_box(rng, ctr):
    A1, B1, C1, D1 = "A′", "B′", "C′", "D′"
    v = lambda s: s + V
    cases = [
        (f'{v("AB")} + {v("AD")} + {v("AA′")}', v('AC′'), [v('AC'), v('AB′'), v('AD′'), v('CA′')], 'Theo quy tắc hình hộp, tổng ba vectơ cùng xuất phát từ đỉnh A dọc theo ba cạnh bằng vectơ đường chéo ' + v('AC′') + '.'),
        (f'{v("BA")} + {v("BC")} + {v("BB′")}', v('BD′'), [v('BD'), v('BA′'), v('BC′'), v('DB′')], 'Theo quy tắc hình hộp với đỉnh B, tổng bằng ' + v('BD′') + '.'),
        (f'{v("AB")} + {v("CC′")}', v('AB′'), [v('AC′'), v('BA′'), v('AD′'), v('AC')], f'Vì {v("CC′")} = {v("BB′")} nên {v("AB")} + {v("CC′")} = {v("AB")} + {v("BB′")} = {v("AB′")}.'),
        (f'{v("AC′")} − {v("AA′")}', v('AC'), [v('AB'), v('AD'), v('A′C'), v('AC′')], f'{v("AC′")} − {v("AA′")} = {v("A′C′")} = {v("AC")}.'),
        (f'{v("AD")} − {v("AB")}', v('BD'), [v('DB'), v('AC'), v('B′C'), v('AD′')], f'Theo quy tắc hiệu, {v("AD")} − {v("AB")} = {v("BD")}.'),
        (f'{v("DA")} + {v("DC")} + {v("DD′")}', v('DB′'), [v('DB'), v('DA′'), v('DC′'), v('BD′')], 'Theo quy tắc hình hộp với đỉnh D, tổng bằng ' + v('DB′') + '.'),
        (f'{v("CB")} + {v("CD")} + {v("CC′")}', v('CA′'), [v('CA'), v('CB′'), v('CD′'), v('AC′')], 'Theo quy tắc hình hộp với đỉnh C, tổng bằng ' + v('CA′') + '.'),
        (f'{v("AB")} + {v("B′C′")}', v('AC'), [v('AC′'), v('AB′'), v('BD'), v('AD′')], f'Vì {v("B′C′")} = {v("BC")} nên {v("AB")} + {v("B′C′")} = {v("AB")} + {v("BC")} = {v("AC")}.'),
        (f'{v("A′B")} − {v("A′D")}', v('DB'), [v('BD'), v('AC'), v('A′C'), v('B′D')], f'Theo quy tắc hiệu, {v("A′B")} − {v("A′D")} = {v("DB")}.'),
        (f'{v("AB′")} + {v("AD")}', v('AC′'), [v('AC'), v('AD′'), v('BD′'), v('B′D')], f'{v("AB′")} + {v("AD")} = {v("AB")} + {v("AA′")} + {v("AD")} = {v("AC′")} theo quy tắc hình hộp.')]
    e, good, wrong, why = rng.choice(cases)
    return mc(rng, ctr, f'Cho hình hộp ABCD.A′B′C′D′ (hình dưới). Vectơ {e} bằng vectơ nào sau đây?', good, wrong, why, dict(t='box', e=e), fig=('box',))


def mc_sensitive(rng, ctr):
    """Phương sai không đổi khi cộng cùng một số."""
    s, k = rng.choice([4, 5, 6, 8]), rng.choice([2, 3, 4, 5])
    return mc(rng, ctr, f'Hai lớp 12A và 12B có cùng sĩ số. Mẫu số liệu ghép nhóm về thời gian tự học của lớp 12A có độ lệch chuẩn {num(s)} phút, của lớp 12B có độ lệch chuẩn {num(s + k)} phút, hai số trung bình bằng nhau. Khẳng định nào sau đây đúng?',
              'Thời gian tự học của lớp 12A đồng đều hơn.', ['Thời gian tự học của lớp 12B đồng đều hơn.', 'Thời gian tự học của hai lớp đồng đều như nhau.', 'Học sinh lớp 12B học ít hơn học sinh lớp 12A.'],
              'Hai số trung bình bằng nhau thì mẫu nào có độ lệch chuẩn nhỏ hơn sẽ ít phân tán hơn, tức là đồng đều hơn.', dict(t='claim', good='Thời gian tự học của lớp 12A đồng đều hơn.'))


# ---- phần II ----
def tf_oblique(rng):
    t = flags(rng)
    while True:
        n, h, s = rng.choice([-2, -1, 1, 2, 3]), rng.choice([1, 2, 3]), rng.randint(-3, 3)      # y = x + s + h²/(x − n)
        p, q = s - n, h * h - s * n
        if p or q: break
    y = f'({poly([1, p, q])})/({lin(1, -n)})'
    x1, x2 = n - h, n + h
    ycd, yct = x1 + s - h, x2 + s + h
    f1 = f'({poly([1, -2*n, n*n - h*h])})/({lin(1, -n)})²'
    items = [(f'Tập xác định của hàm số là ℝ \\ {{{num(n if t[0] else -n)}}}.', t[0], f'Mẫu {lin(1, -n)} ≠ 0 ⇔ x ≠ {num(n)}.'),
             (f'Đường tiệm cận xiên của đồ thị hàm số là y = {lin(1, s if t[1] else p) if s != p else lin(1, s)}.' if t[1] or s != p else f'Đường tiệm cận xiên của đồ thị hàm số là y = {lin(1, s + 1)}.', t[1],
              f'Chia tử cho mẫu được y = {lin(1, s)} + {h*h}/({lin(1, -n)}), nên tiệm cận xiên là y = {lin(1, s)}.'),
             (f'Hàm số nghịch biến trên khoảng ({num(x1)}; {num(x2)}).' if not t[2] else f'Hàm số đồng biến trên khoảng ({num(x2)}; +∞).', t[2],
              f'y′ = 1 − {h*h}/({lin(1, -n)})² = 0 khi x = {num(x1)} hoặc x = {num(x2)}. y′ > 0 trên (−∞; {num(x1)}) và ({num(x2)}; +∞); y′ < 0 trên ({num(x1)}; {num(n)}) và ({num(n)}; {num(x2)}). ' + ('' if t[2] else f'Hàm số không xác định tại x = {num(n)} nên không thể nói nghịch biến trên cả khoảng ({num(x1)}; {num(x2)}).')),
             (f'Giá trị cực tiểu của hàm số {"lớn hơn" if t[3] else "nhỏ hơn"} giá trị cực đại của hàm số.', t[3], f'Giá trị cực đại y({num(x1)}) = {num(ycd)}, giá trị cực tiểu y({num(x2)}) = {num(yct)}. Ở đây giá trị cực tiểu lớn hơn giá trị cực đại.')]
    return tf(f'Cho hàm số y = {y}.', items, dict(t='tfobl', n=n, s=s, h=h))


def tf_profit(rng):
    t = flags(rng)
    b, k, x0 = rng.choice([(20, 100, 20), (10, 80, 15), (15, 105, 30), (12, 72, 15), (30, 130, 25), (16, 96, 24), (18, 90, 18)])       # C = x² + bx + c; min of C/x at √c = x0
    c = x0 * x0
    best = F(k - b, 2); P = -best ** 2 + (k - b) * best - c
    if best.denominator != 1 or best > 60 or P <= 0:
        return tf_profit(rng)
    best, P = int(best), int(P)
    text = (f'Một xưởng chế biến thủy sản sản xuất x tấn sản phẩm mỗi tháng (0 < x ≤ 60) với tổng chi phí C(x) = {poly([1, b, c])} (triệu đồng). Toàn bộ sản phẩm được bán hết với giá {k} triệu đồng một tấn.')
    items = [(f'Doanh thu khi bán hết x tấn sản phẩm là R(x) = {k}x (triệu đồng).' if t[0] else f'Doanh thu khi bán hết x tấn sản phẩm là R(x) = {k}x − {c} (triệu đồng).', t[0], f'Mỗi tấn bán được {k} triệu đồng nên R(x) = {k}x.'),
             (f'Lợi nhuận mỗi tháng là P(x) = {poly([-1, k - b, -c]) if t[1] else poly([-1, k + b, -c])} (triệu đồng).', t[1], f'P(x) = R(x) − C(x) = {k}x − ({poly([1, b, c])}) = {poly([-1, k - b, -c])}.'),
             (f'Lợi nhuận mỗi tháng lớn nhất bằng {money(P if t[2] else P + 100)} triệu đồng.', t[2], f'P′(x) = {lin(-2, k - b)} = 0 khi x = {best}. P′ đổi dấu từ dương sang âm nên lợi nhuận lớn nhất là P({best}) = {money(P)} (triệu đồng).'),
             (f'Chi phí trung bình cho một tấn sản phẩm nhỏ nhất khi xưởng sản xuất {x0 if t[3] else best if best != x0 else best + 10} tấn mỗi tháng.', t[3], f'Chi phí trung bình là C(x)/x = x + {b} + {c}/x, có đạo hàm 1 − {c}/x² = 0 khi x = {x0}; đạo hàm đổi dấu từ âm sang dương nên chi phí trung bình nhỏ nhất khi x = {x0}.')]
    return tf(text, items, dict(t='tfprofit', b=b, c=c, k=k))


def tf_prism(rng):
    t = flags(rng)
    a, b, c, L = rng.choice([(1, 2, 2, 3), (2, 3, 6, 7), (4, 4, 7, 9), (2, 6, 9, 11), (6, 6, 7, 11), (3, 4, 12, 13), (2, 5, 14, 15), (4, 2, 4, 6)])
    a, b, c = rng.sample([a, b, c], 3)
    text = (f'Cho hình hộp chữ nhật ABCD.A′B′C′D′ có AB = {a}, AD = {b}, AA′ = {c}. Chọn hệ trục tọa độ Oxyz sao cho O trùng với A, các điểm B, D, A′ lần lượt nằm trên các tia Ox, Oy, Oz.')
    dot = -a * a + b * b      # BD · AC
    items = [(f'Tọa độ điểm C′ là {pt(a, b, c) if t[0] else pt(a, b, 0)}.', t[0], f'C′ có hình chiếu lên ba trục là B, D, A′ nên C′{pt(a, b, c)}.'),
             (f'Độ dài đường chéo AC′ bằng {L if t[1] else a + b + c}.', t[1], f'AC′ = √({a}² + {b}² + {c}²) = √{L*L} = {L}.'),
             (f'BD{V} = {pt(-a, b, 0) if t[2] else pt(a, -b, 0)}.', t[2], f'B{pt(a, 0, 0)}, D{pt(0, b, 0)} nên BD{V} = {pt(-a, b, 0)}.'),
             (f'BD{V} · AC′{V} = {num(dot if t[3] else a*a + b*b)}.', t[3], f'AC′{V} = {pt(a, b, c)} nên BD{V} · AC′{V} = ({num(-a)}) · {a} + {b} · {b} + 0 · {c} = {num(dot)}.')]
    return tf(text, items, dict(t='tfprism', a=a, b=b, c=c), fig=('box', True))


def tf_two(rng):
    """So sánh độ phân tán của hai mẫu số liệu ghép nhóm."""
    t = flags(rng)
    while True:
        e = [rng.choice([(0, 5), (10, 5), (20, 10), (40, 4), (5, 2)])]
        st, w = e[0]
        ed = [st + i * w for i in range(6)]
        fa = [rng.randint(1, 5), rng.randint(6, 10), rng.randint(10, 16), rng.randint(6, 10), rng.randint(1, 5)]
        fb = [rng.randint(6, 11), rng.randint(5, 9), rng.randint(3, 8), rng.randint(5, 9), rng.randint(6, 11)]
        if sum(fa) != 40 or sum(fb) != 40: continue
        ga, gb = dict(edges=ed, freq=fa, w=w), dict(edges=ed, freq=fb, w=w)
        ma, mb = B.g_mean(ga), B.g_mean(gb)
        sa_, sb_ = math.sqrt(B.g_var(ga)), math.sqrt(B.g_var(gb))
        if all((z * 1000).denominator == 1 for z in (ma, mb)) and ma != mb and far(sa_, 2) and far(sb_, 2): break
    name, unit, intro = rng.choice([('Thời gian (phút)', 'phút', 'Thời gian chờ phà của 40 khách ở bến A và 40 khách ở bến B được ghi lại trong bảng sau'),
                                    ('Khối lượng (kg)', 'kg', 'Khối lượng rau thu hoạch mỗi ngày trong 40 ngày của vườn A và vườn B được ghi lại trong bảng sau'),
                                    ('Quãng đường (km)', 'km', 'Quãng đường đi mỗi ngày của xe A và xe B trong 40 ngày được ghi lại trong bảng sau')])
    what = {'phút': ('bến A', 'bến B', 'thời gian chờ'), 'kg': ('vườn A', 'vườn B', 'sản lượng'), 'km': ('xe A', 'xe B', 'quãng đường đi')}[unit]
    head = [name] + [f'[{num(x)}; {num(y)})' for x, y in zip(ed, ed[1:])]
    R = ed[-1] - ed[0]
    fm = lambda z: vn(round(z + 1e-9, 2), 2)
    big, small = max(ma, mb), min(ma, mb)
    items = [(f'Khoảng biến thiên của hai mẫu số liệu {"bằng nhau" if t[0] else "khác nhau"}.', t[0], f'Cả hai mẫu có khoảng biến thiên {num(ed[-1])} − {num(ed[0])} = {num(R)} ({unit}).'),
             (f'Số trung bình của mẫu số liệu {what[0]} là {num(ma if t[1] else ma + F(w, 2))} {unit}.', t[1], f'Dùng giá trị đại diện {"; ".join(num(F(x + y, 2)) for x, y in zip(ed, ed[1:]))}, số trung bình của {what[0]} là {num(ma)} ({unit}).'),
             (f'Độ lệch chuẩn của mẫu số liệu {what[1]} (làm tròn đến hàng phần trăm) là {fm(sb_ if t[2] else sb_ + .4 * w)} {unit}.', t[2], f'Số trung bình của {what[1]} là {num(mb)}, phương sai khoảng {vn(round(float(B.g_var(gb)), 3), 3)} nên độ lệch chuẩn khoảng {fm(sb_)} ({unit}).'),
             (f'Xét theo độ lệch chuẩn, {what[2]} ở {what[0]} {"ít" if t[3] else "nhiều"} phân tán hơn ở {what[1]}.', t[3], f'Độ lệch chuẩn của {what[0]} khoảng {fm(sa_)}, nhỏ hơn {fm(sb_)} của {what[1]}, nên mẫu {what[0]} ít phân tán hơn.')]
    return tf(intro + '.', items, dict(t='tftwo', ed=ed, fa=fa, fb=fb), fig=('table2', head, ['Số ngày' if unit != 'phút' else 'Số khách'][0], what[0], fa, what[1], fb))


# ---- phần III ----
def sa_box(rng):
    L = rng.choice([12, 18, 24, 30, 36, 42, 48, 60])
    x = F(L, 6)
    V_ = x * (L - 2 * x) ** 2
    return sa(f'Từ một tấm tôn hình vuông cạnh {L} cm, người ta cắt ở bốn góc bốn hình vuông bằng nhau rồi gập lại thành một khay không nắp. Cạnh của hình vuông bị cắt bằng bao nhiêu xentimét thì thể tích của khay lớn nhất?', num(x),
              f'Gọi x (cm) là cạnh hình vuông bị cắt, 0 < x < {L//2}. Thể tích V(x) = x({L} − 2x)², V′(x) = ({L} − 2x)({L} − 6x) = 0 khi x = {num(x)} (loại x = {L//2}). V′ đổi dấu từ dương sang âm tại x = {num(x)} nên V lớn nhất khi x = {num(x)}.', dict(t='sabox', L=L))


def sa_spread(rng):
    a, m = rng.choice([(30, 0), (45, 0), (36, 0), (27, 0), (33, 0)])
    t0 = F(a, 3)
    T = rng.choice(['day', 'max'])
    ans = num(t0) if T == 'day' else None
    val = a * t0 ** 2 - t0 ** 3
    text = f'Số ca mắc một bệnh cúm mùa tính từ ngày đầu tiên đến ngày thứ t được ước tính bởi f(t) = {a}t² − t³ với 0 ≤ t ≤ {a * 2 // 3}. Nếu xem f′(t) là tốc độ lây lan (người/ngày) tại thời điểm t thì tốc độ lây lan lớn nhất vào ngày thứ bao nhiêu?'
    return sa(text, num(t0), f'f′(t) = {2*a}t − 3t², f″(t) = {2*a} − 6t = 0 khi t = {num(t0)}. f″ đổi dấu từ dương sang âm nên f′(t) lớn nhất khi t = {num(t0)}.', dict(t='saspread', a=a))


def sa_force(rng):
    a, b, c, L = rng.choice([(3, 4, 12, 13), (6, 8, 24, 26), (2, 3, 6, 7), (4, 6, 12, 14), (6, 9, 18, 21), (8, 9, 12, 17), (5, 10, 10, 15), (10, 20, 20, 30)])
    a, b, c = rng.sample([a, b, c], 3)
    return sa(f'Ba lực F₁{V}, F₂{V}, F₃{V} cùng tác động vào một vật đặt tại điểm O, có phương đôi một vuông góc với nhau và có độ lớn lần lượt là {a} N, {b} N, {c} N. Độ lớn hợp lực của ba lực đó bằng bao nhiêu niutơn?', str(L),
              f'Ba lực đôi một vuông góc nên độ lớn hợp lực là √({a}² + {b}² + {c}²) = √{L*L} = {L} (N).', dict(t='saforce', abc=(a, b, c)))


def sa_ship(rng):
    """Khoảng cách ngắn nhất giữa hai tàu."""
    d, v1, v2, k = rng.choice([(10, 6, 8, 0), (15, 9, 12, 0), (20, 12, 16, 0), (25, 15, 20, 0), (30, 18, 24, 0), (20, 9, 12, 0), (25, 12, 16, 0), (15, 12, 9, 0), (35, 15, 20, 0)])
    # tàu A cách B d km về phía tây; A chạy về phía B với v2, B chạy lên bắc với v1: min distance = d*v1/√(v1²+v2²)
    m = F(d * v1, math.isqrt(v1 * v1 + v2 * v2))
    tm = F(d * v2, v1 * v1 + v2 * v2)
    return sa(f'Lúc 8 giờ, tàu A cách tàu B {d} hải lí về phía tây. Tàu A chạy thẳng về phía đông với tốc độ {v2} hải lí/giờ, cùng lúc đó tàu B chạy thẳng về phía bắc với tốc độ {v1} hải lí/giờ. Khoảng cách ngắn nhất giữa hai tàu là bao nhiêu hải lí?', num(m),
              f'Sau t giờ, tàu A còn cách vị trí ban đầu của tàu B là {d} − {v2}t (hải lí), tàu B đã đi {v1}t (hải lí). Bình phương khoảng cách là g(t) = ({d} − {v2}t)² + ({v1}t)² = {v1*v1+v2*v2}t² − {2*d*v2}t + {d*d}. '
              f'g′(t) = 0 khi t = {num(tm)}, g đạt giá trị nhỏ nhất {num(m*m)}. Khoảng cách ngắn nhất là √{num(m*m)} = {num(m)} (hải lí).', dict(t='saship', d=d, v1=v1, v2=v2))


def sa_max_profit(rng):
    n, p, s, up = rng.choice([(40, 500, 50, 2), (50, 400, 20, 1), (60, 300, 10, 1), (80, 400, 20, 2), (40, 800, 50, 1), (36, 600, 50, 2), (48, 500, 25, 1)])
    # n phòng, giá p nghìn: kín; tăng mỗi s nghìn thì trống up phòng: (p + s x)(n − up x)
    f = lambda x: (p + s * x) * (n - up * x)
    x = F(n * s - p * up, 2 * s * up)
    if x <= 0 or x.denominator != 1:
        return sa_max_profit(random.Random(rng.random()))
    price = p + s * x
    return sa(f'Một nhà nghỉ ở khu du lịch biển có {n} phòng. Nếu giá thuê là {p} nghìn đồng một phòng một ngày thì tất cả các phòng đều có người thuê. Cứ mỗi lần tăng giá thêm {s} nghìn đồng thì có thêm {up} phòng bị bỏ trống. '
              'Để doanh thu mỗi ngày lớn nhất thì giá thuê một phòng là bao nhiêu nghìn đồng?', num(price),
              f'Gọi x là số lần tăng giá, giá mỗi phòng là {p} + {s}x và số phòng được thuê là {n} − {"" if up == 1 else up}x. Doanh thu D(x) = ({p} + {s}x)({n} − {"" if up == 1 else up}x) = −{s*up}x² + {n*s - p*up}x + {money(n*p)}. D′(x) = −{2*s*up}x + {n*s-p*up} = 0 khi x = {num(x)}, D lớn nhất tại đó. Giá thuê là {p} + {s} · {num(x)} = {num(price)} (nghìn đồng).', dict(t='saroom', n=n, p=p, s=s, up=up))


def sa_oblique(rng):
    while True:
        a, n, r = rng.choice([1, 2, 3]), rng.choice([-3, -2, -1, 1, 2, 3]), rng.choice([1, 2, 3, 4, 5]); s = rng.randint(-5, 6)
        p, q = s - a * n, r - s * n
        if s and a + s and p: break
    return sa(f'Biết đường thẳng y = ax + b là tiệm cận xiên của đồ thị hàm số y = ({poly([a, p, q])})/({lin(1, -n)}). Tính a + b.', num(a + s),
              f'Chia tử cho mẫu được y = {lin(a, s)} + {r}/({lin(1, -n)}). Khi x → ±∞ phần phân thức dần về 0 nên tiệm cận xiên là y = {lin(a, s)}. Vậy a + b = {num(a)} + {num(s) if s > 0 else "(" + num(s) + ")"} = {num(a + s)}.', dict(t='saobl'))


def paper(seed, no):
    rng = random.Random(seed)
    ctr = {k: 0 for k in 'ABCD'}
    k = no - 1
    pick = lambda lst, sh=0: lst[(k + sh) % len(lst)]
    vecs = ['comb', 'dot', 'len', 'mid', 'oxyz', 'para', 'proj']
    stats = ['range', 'iqr', 'sd', 'var', 'mean', 'q1g']
    I = [lambda: old('mc_monotone')(rng, ctr), lambda: old(pick(['mc_bbt', 'mc_extreme_text']))(rng, ctr), lambda: old('mc_graph')(rng, ctr) if k % 2 else mc_curve(rng, ctr),
         lambda: old(pick(['mc_extreme_text', 'mc_bbt']))(rng, ctr), lambda: old(pick(['mc_asym', 'mc_oblique'], k // 2))(rng, ctr), lambda: old('mc_segment')(rng, ctr),
         lambda: mc_box(rng, ctr), lambda: old('mc_vector')(rng, ctr, pick(vecs)), lambda: old('mc_vector')(rng, ctr, pick(vecs, 3)),
         lambda: old('mc_stat')(rng, ctr, pick(stats)), lambda: old('mc_stat')(rng, ctr, pick(stats, 2)), lambda: mc_sensitive(rng, ctr) if k in (3, 8) else old('mc_stat')(rng, ctr, pick(stats, 4))]
    p1 = [draw(f, ctr) for f in I]
    first = pick([old('tf_cubic'), tf_oblique, old('tf_rational'), tf_oblique, old('tf_cubic')])
    second = pick([tf_profit, old('tf_motion'), old('tf_box'), tf_profit, old('tf_motion')], k // 5)
    p2 = [draw(lambda: f(rng)) for f in (first, second, tf_prism if k % 2 else old('tf_space'), tf_two if k % 2 == 0 else old('tf_stats'))]
    a = [old('sa_segment'), sa_oblique, old('sa_asym'), old('sa_crit')]
    box, room, spread, ship, fence, motion = sa_box, sa_max_profit, sa_spread, sa_ship, old('sa_fence'), old('sa_motion')
    b, c = [(box, ship), (room, motion), (spread, fence), (ship, box), (fence, room), (box, motion), (room, ship), (spread, box), (ship, fence), (motion, room)][k]
    d = [old('sa_perp'), old('sa_para'), old('sa_angle')]
    e = [sa_force, old('sa_drone')]
    p3 = [draw(lambda: f(rng)) for f in (pick(a), b, c, pick(d), pick(e), old('sa_stats'))]
    return dict(grade=12, no=no, code='', parts=[p1, p2, p3])
