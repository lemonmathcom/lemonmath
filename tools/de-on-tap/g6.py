"""Toán 6, kiểm tra học kì 1 (KNTT, chương 1–5): 8 câu nhiều lựa chọn, 2 câu đúng sai, 4 câu trả lời ngắn, 5 bài tự luận.
Thang điểm: I 2 điểm, II 2 điểm, III 2 điểm, IV 4 điểm (0,75 + 0,75 + 0,75 + 1,25 + 0,5)."""
from common import *

G = 'g6/'
PRIMES = [23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]
HIDDEN = [(51, '3\\cdot17'), (57, '3\\cdot19'), (91, '7\\cdot13'), (87, '3\\cdot29'), (39, '3\\cdot13'),
          (69, '3\\cdot23'), (77, '7\\cdot11'), (93, '3\\cdot31'), (49, '7\\cdot7'), (119, '7\\cdot17')]


def q_sets(p, k):
    r = p.rng
    if k % 2 == 0:
        a = r.randint(2, 9)
        b = a + r.randint(4, 7)
        els = ','.join(str(i) for i in range(a, b))
        p.mc(G + 'intro-to-sets', 'Tập hợp và phần tử', 'NB',
             'Cho tập hợp $A=\\{x\\in\\mathbb N\\mid %d\\le x<%d\\}$. Tập hợp $A$ có bao nhiêu phần tử?' % (a, b),
             m(n(b - a)), [m(n(b - a + 1)), m(n(b - a - 1)), m(n(b))],
             'Các số tự nhiên $x$ thỏa mãn $%d\\le x<%d$ là $%s$. Đếm được $%d$ phần tử. Chú ý số $%d$ không thuộc $A$ vì đề ghi $x<%d$.'
             % (a, b, els, b - a, b, b))
    else:
        a = r.randint(3, 12)
        b = a + r.randint(3, 5)
        els = ';'.join(str(i) for i in range(a + 1, b + 1))
        p.mc(G + 'intro-to-sets', 'Kí hiệu thuộc, không thuộc', 'NB',
             'Cho tập hợp $M=\\{x\\in\\mathbb N\\mid %d<x\\le %d\\}$. Cách viết nào sau đây đúng?' % (a, b),
             m('%d\\in M' % b), [m('%d\\in M' % a), m('%d\\in M' % (b + 1)), m('%d\\notin M' % (a + 1))],
             'Các phần tử của $M$ là các số tự nhiên lớn hơn $%d$ và không vượt quá $%d$, tức là $M=\\{%s\\}$. '
             'Do đó $%d\\in M$. Số $%d$ và số $%d$ không thuộc $M$, còn $%d\\in M$.' % (a, b, els, b, a, b + 1, a + 1))


def q_powers(p, k):
    r = p.rng
    v = k % 3
    if v == 0:
        a = r.choice([2, 3, 5, 7])
        e1, e2 = r.sample([2, 3, 4, 5, 6], 2)
        p.mc(G + 'powers-natural-exponents', 'Nhân hai lũy thừa cùng cơ số', 'NB',
             'Viết tích $%d^{%d}\\cdot %d^{%d}$ dưới dạng một lũy thừa.' % (a, e1, a, e2),
             m('%d^{%d}' % (a, e1 + e2)), [m('%d^{%d}' % (a, e1 * e2)), m('%d^{%d}' % (a * a, e1 + e2)), m('%d^{%d}' % (a * a, e1 * e2))],
             'Nhân hai lũy thừa cùng cơ số thì giữ nguyên cơ số và cộng các số mũ: $%d^{%d}\\cdot %d^{%d}=%d^{%d+%d}=%d^{%d}$.'
             % (a, e1, a, e2, a, e1, e2, a, e1 + e2))
    elif v == 1:
        a = r.choice([2, 3, 5, 6, 7])
        e2 = r.randint(2, 4)
        e1 = e2 + r.randint(3, 5)
        p.mc(G + 'powers-natural-exponents', 'Chia hai lũy thừa cùng cơ số', 'NB',
             'Kết quả của phép tính $%d^{%d}:%d^{%d}$ viết dưới dạng một lũy thừa là' % (a, e1, a, e2),
             m('%d^{%d}' % (a, e1 - e2)), [m('%d^{%d}' % (a, e1 + e2)), m('1^{%d}' % (e1 - e2)), m('%d^{%d}' % (a, e1 * e2))],
             'Chia hai lũy thừa cùng cơ số (khác $0$) thì giữ nguyên cơ số và trừ các số mũ: $%d^{%d}:%d^{%d}=%d^{%d-%d}=%d^{%d}$.'
             % (a, e1, a, e2, a, e1, e2, a, e1 - e2))
    else:
        a, e = r.choice([(2, 5), (3, 4), (5, 3), (4, 3), (2, 6), (3, 3), (10, 4)])
        val = a ** e
        p.mc(G + 'powers-natural-exponents', 'Tính giá trị lũy thừa', 'NB',
             'Giá trị của lũy thừa $%d^{%d}$ là' % (a, e),
             m(n(val)), [m(n(a * e)), m(n(e ** a)), m(n(a + e))],
             '$%d^{%d}$ là tích của $%d$ thừa số bằng $%d$: $%s=%s$. Chú ý $%d^{%d}$ không phải là $%d\\cdot %d$.'
             % (a, e, e, a, '\\cdot'.join([str(a)] * e), n(val), a, e, a, e))


def digits_sum(x):
    return sum(int(c) for c in str(x))


DIV_RULES = {
    (2, 9): ('chia hết cho cả $2$ và $9$', lambda x: x % 2 == 0 and x % 9 == 0),
    (5, 9): ('chia hết cho cả $5$ và $9$', lambda x: x % 5 == 0 and x % 9 == 0),
    (2, 3, 5): ('chia hết cho cả $2$, $3$ và $5$', lambda x: x % 30 == 0),
    (3, 5): ('chia hết cho cả $3$ và $5$', lambda x: x % 15 == 0),
}


def why_not(x, key):
    s = digits_sum(x)
    last = x % 10
    if 2 in key and x % 2:
        return 'Số $%s$ có chữ số tận cùng là $%d$ nên không chia hết cho $2$.' % (n(x), last)
    if 5 in key and x % 5:
        return 'Số $%s$ có chữ số tận cùng là $%d$ nên không chia hết cho $5$.' % (n(x), last)
    if 9 in key and x % 9:
        return 'Số $%s$ có tổng các chữ số bằng $%d$, không chia hết cho $9$.' % (n(x), s)
    return 'Số $%s$ có tổng các chữ số bằng $%d$, không chia hết cho $3$.' % (n(x), s)


def q_divisible(p, k):
    r = p.rng
    key = list(DIV_RULES)[k % 4]
    text, ok = DIV_RULES[key]
    good = r.choice([x for x in range(1000, 9999) if ok(x) and x % 10 != 0 or (ok(x) and key == (2, 3, 5))])
    bad = []
    while len(bad) < 3:
        x = r.randint(1000, 9998)
        partial = sum(1 for dv in key if x % dv == 0) >= len(key) - 1
        if not ok(x) and partial and x not in bad:
            bad.append(x)
    rule = {(2, 9): 'có chữ số tận cùng là chữ số chẵn và tổng các chữ số chia hết cho $9$',
            (5, 9): 'có chữ số tận cùng là $0$ hoặc $5$ và tổng các chữ số chia hết cho $9$',
            (2, 3, 5): 'có chữ số tận cùng là $0$ và tổng các chữ số chia hết cho $3$',
            (3, 5): 'có chữ số tận cùng là $0$ hoặc $5$ và tổng các chữ số chia hết cho $3$'}[key]
    p.mc(G + 'divisibility-and-properties', 'Dấu hiệu chia hết cho 2, 3, 5, 9', 'TH',
         'Số nào sau đây %s?' % text, m(n(good)), [m(n(x)) for x in bad],
         'Số cần tìm phải %s. Số $%s$ có chữ số tận cùng là $%d$ và tổng các chữ số bằng $%d$ nên thỏa mãn.\n\n%s'
         % (rule, n(good), good % 10, digits_sum(good), ' '.join(why_not(x, key) for x in bad)))


def q_prime(p, k):
    r = p.rng
    hid = r.sample(HIDDEN, 3)
    if k % 2 == 0:
        pr = r.choice(PRIMES)
        p.mc(G + 'prime-numbers', 'Nhận biết số nguyên tố', 'NB', 'Trong các số sau, số nào là số nguyên tố?',
             m(n(pr)), [m(n(h[0])) for h in hid],
             'Số $%d$ chỉ có hai ước là $1$ và $%d$ nên là số nguyên tố. Các số còn lại là hợp số: %s.'
             % (pr, pr, ', '.join('$%d=%s$' % h for h in hid)))
    else:
        prs = r.sample(PRIMES, 3)
        h = hid[0]
        p.mc(G + 'prime-numbers', 'Nhận biết hợp số', 'NB', 'Trong các số sau, số nào là hợp số?',
             m(n(h[0])), [m(n(x)) for x in prs],
             'Ta có $%d=%s$, nên $%d$ có ước khác $1$ và chính nó. Vậy $%d$ là hợp số. Các số $%s$ đều chỉ có hai ước là $1$ và chính nó nên là số nguyên tố.'
             % (h[0], h[1], h[0], h[0], ', '.join(map(str, prs))))


def pair_gcd(r):
    while True:
        g = r.choice([4, 6, 8, 9, 12, 14, 15, 18])
        x, y = r.sample([2, 3, 4, 5, 7], 2)
        if gcd(x, y) == 1 and g * max(x, y) <= 150:
            return g, g * x, g * y


def q_gcd_mc(p, k):
    r = p.rng
    g, a, b = pair_gcd(r)
    if k % 2 == 0:
        p.mc(G + 'highest-common-factor', 'Tìm ước chung lớn nhất', 'TH', 'Ước chung lớn nhất của $%d$ và $%d$ là' % (a, b),
             m(n(g)), [m(n(lcm(a, b))), m(n(g // 2 if g % 2 == 0 else g * 2)), m(n(g * 3 if g * 3 not in (a, b) else g + 1))],
             'Ta có $%d=%s$ và $%d=%s$. Lấy các thừa số nguyên tố chung với số mũ nhỏ nhất, ta được ƯCLN$(%d,%d)=%s=%d$.'
             % (a, factor(a), b, factor(b), a, b, factor(g), g))
    else:
        L = lcm(a, b)
        p.mc(G + 'lowest-common-multiple', 'Tìm bội chung nhỏ nhất', 'TH', 'Bội chung nhỏ nhất của $%d$ và $%d$ là' % (a, b),
             m(n(L)), [m(n(a * b)) if a * b != L else m(n(2 * L)), m(n(g)), m(n(L // 2 if L % 2 == 0 else L * 3))],
             'Ta có $%d=%s$ và $%d=%s$. Lấy các thừa số nguyên tố chung và riêng với số mũ lớn nhất, ta được BCNN$(%d,%d)=%s=%s$.'
             % (a, factor(a), b, factor(b), a, b, factor(L), n(L)))


def q_integer_mc(p, k):
    r = p.rng
    v = k % 3
    if v == 0:
        a = r.randint(15, 60)
        b = r.randint(5, a - 3)
        p.mc(G + 'add-subtract-integers', 'Cộng số nguyên trong tình huống thực tế', 'TH',
             'Một tàu ngầm đang ở độ sâu $%d$ m dưới mực nước biển, tức là ở độ cao $-%d$ m. Sau đó tàu nổi lên thêm $%d$ m. Độ cao mới của tàu là' % (a, a, b),
             m('-%d' % (a - b) + '\\text{ m}'), [m('%d' % (a - b) + '\\text{ m}'), m('-%d' % (a + b) + '\\text{ m}'), m('%d' % (a + b) + '\\text{ m}')],
             'Nổi lên thêm nghĩa là độ cao tăng thêm $%d$ m: $-%d+%d=-(%d-%d)=-%d$. Vậy tàu ở độ cao $-%d$ m, tức là vẫn còn ở dưới mực nước biển $%d$ m.'
             % (b, a, b, a, b, a - b, a - b, a - b))
    elif v == 1:
        xs = r.sample([-9, -7, -5, -4, -2], 2) + r.sample([0, 3, 6, 8], 2)
        r.shuffle(xs)
        asc = sorted(xs)
        fmt = lambda L: m('; '.join(n(x) for x in L))
        wrong = [sorted(xs, key=abs), sorted(xs, reverse=True), asc[1:2] + asc[:1] + asc[2:], asc[:2] + asc[3:] + asc[2:3]]
        p.mc(G + 'set-of-integers', 'So sánh, sắp xếp số nguyên', 'TH',
             'Dãy nào sau đây sắp xếp các số $%s$ theo thứ tự tăng dần?' % '; '.join(n(x) for x in xs),
             fmt(asc), [fmt(w) for w in wrong if w != asc],
             'Số nguyên âm nhỏ hơn $0$ và nhỏ hơn mọi số nguyên dương. Với hai số nguyên âm, số nào có số đối lớn hơn thì nhỏ hơn. Do đó thứ tự tăng dần là $%s$.'
             % '<'.join(n(x) for x in asc))
    else:
        a = r.randint(3, 7)
        b = r.randint(2, 6)
        cnt = a + b - 1
        p.mc(G + 'set-of-integers', 'Đếm số nguyên trong một khoảng', 'TH',
             'Có bao nhiêu số nguyên $x$ thỏa mãn $-%d<x<%d$?' % (a, b),
             m(n(cnt)), [m(n(cnt + 1)), m(n(cnt + 2)), m(n(a + b + 2))],
             'Các số nguyên lớn hơn $-%d$ và nhỏ hơn $%d$ là $%s$. Đếm được $%d$ số (đừng quên số $0$).'
             % (a, b, ', '.join(n(x) for x in range(-a + 1, b)), cnt))


SHAPES = [
    ('Hình lục giác đều có bao nhiêu đường chéo chính?', '$3$', ['$6$', '$2$', '$4$'],
     'Đường chéo chính nối hai đỉnh đối diện của lục giác đều. Lục giác đều có $6$ đỉnh, ghép thành $3$ cặp đỉnh đối diện, nên có $3$ đường chéo chính.', 'triangles-squares-hexagons'),
    ('Trong hình chữ nhật, hai đường chéo', 'bằng nhau', ['vuông góc với nhau', 'không cắt nhau', 'là trục đối xứng của hình'],
     'Hình chữ nhật có hai đường chéo bằng nhau. Hai đường chéo của hình chữ nhật chỉ vuông góc khi hình chữ nhật là hình vuông.', 'triangles-squares-hexagons'),
    ('Khẳng định nào sau đây đúng với mọi hình thoi?', 'Hai đường chéo vuông góc với nhau', ['Bốn góc bằng nhau', 'Hai đường chéo bằng nhau', 'Chỉ có hai cạnh bằng nhau'],
     'Hình thoi có bốn cạnh bằng nhau và hai đường chéo vuông góc với nhau. Bốn góc bằng nhau hay hai đường chéo bằng nhau chỉ đúng khi hình thoi là hình vuông.', 'triangles-squares-hexagons'),
    ('Khẳng định nào sau đây đúng với mọi hình thang cân?', 'Hai đường chéo bằng nhau', ['Hai cạnh đáy bằng nhau', 'Bốn cạnh bằng nhau', 'Hai đường chéo vuông góc với nhau'],
     'Hình thang cân có hai cạnh bên bằng nhau, hai góc kề một đáy bằng nhau và hai đường chéo bằng nhau. Hai cạnh đáy của hình thang cân song song nhưng không bằng nhau.', 'triangles-squares-hexagons'),
    ('Mỗi góc của tam giác đều bằng', '$60^\\circ$', ['$90^\\circ$', '$45^\\circ$', '$120^\\circ$'],
     'Tam giác đều có ba cạnh bằng nhau và ba góc bằng nhau, mỗi góc bằng $60^\\circ$.', 'triangles-squares-hexagons'),
    ('Mỗi góc của hình lục giác đều bằng', '$120^\\circ$', ['$60^\\circ$', '$90^\\circ$', '$108^\\circ$'],
     'Hình lục giác đều ghép được từ $6$ tam giác đều chung một đỉnh ở tâm. Mỗi góc của lục giác đều gồm hai góc của tam giác đều nên bằng $2\\cdot60^\\circ=120^\\circ$.', 'triangles-squares-hexagons'),
    ('Khẳng định nào sau đây đúng với mọi hình bình hành?', 'Các cạnh đối bằng nhau', ['Bốn góc vuông', 'Hai đường chéo bằng nhau', 'Hai đường chéo vuông góc với nhau'],
     'Hình bình hành có các cạnh đối song song và bằng nhau, các góc đối bằng nhau, hai đường chéo cắt nhau tại trung điểm của mỗi đường.', 'triangles-squares-hexagons'),
    ('Hình nào sau đây có tâm đối xứng nhưng không có trục đối xứng?', 'Hình bình hành có hai cạnh kề khác nhau và không có góc vuông', ['Hình vuông', 'Tam giác đều', 'Hình thang cân'],
     'Hình vuông có cả tâm đối xứng và trục đối xứng. Tam giác đều và hình thang cân có trục đối xứng nhưng không có tâm đối xứng. Hình bình hành có hai cạnh kề khác nhau và không có góc vuông chỉ có tâm đối xứng là giao điểm hai đường chéo.', 'line-symmetry'),
    ('Hình vuông có bao nhiêu trục đối xứng?', '$4$', ['$2$', '$1$', '$8$'],
     'Hình vuông có $4$ trục đối xứng: hai đường chéo và hai đường thẳng đi qua trung điểm hai cạnh đối.', 'line-symmetry'),
]


def q_shapes(p, k):
    q, right, wrong, why, lesson = SHAPES[k % len(SHAPES)]
    p.mc(G + lesson, 'Tính chất các hình phẳng' if lesson != 'line-symmetry' else 'Trục đối xứng, tâm đối xứng', 'NB',
         q, right, wrong, why)


def q_area_mc(p, k):
    r = p.rng
    v = k % 4
    if v == 0:
        a, b = r.randint(9, 25), r.randint(4, 8)
        p.mc(G + 'quadrilateral-perimeter-area', 'Chu vi hình chữ nhật', 'NB',
             'Một hình chữ nhật có chiều dài $%d\\text{ cm}$ và chiều rộng $%d\\text{ cm}$. Chu vi của hình chữ nhật đó là' % (a, b),
             m('%d\\text{ cm}' % (2 * (a + b))), [m('%d\\text{ cm}' % (a + b)), m('%d\\text{ cm}^2' % (a * b)), m('%d\\text{ cm}' % (a * b))],
             'Chu vi hình chữ nhật bằng hai lần tổng chiều dài và chiều rộng: $2\\cdot(%d+%d)=%d\\text{ (cm)}$.' % (a, b, 2 * (a + b)))
    elif v == 1:
        d1, d2 = r.choice([(6, 8), (10, 12), (8, 14), (12, 16), (9, 10), (14, 6)])
        p.mc(G + 'quadrilateral-perimeter-area', 'Diện tích hình thoi', 'TH',
             'Một hình thoi có độ dài hai đường chéo là $%d\\text{ cm}$ và $%d\\text{ cm}$. Diện tích hình thoi đó là' % (d1, d2),
             m('%d\\text{ cm}^2' % (d1 * d2 // 2)), [m('%d\\text{ cm}^2' % (d1 * d2)), m('%d\\text{ cm}^2' % (d1 + d2)), m('%d\\text{ cm}^2' % (2 * (d1 + d2)))],
             'Diện tích hình thoi bằng nửa tích hai đường chéo: $S=\\dfrac{%d\\cdot %d}{2}=%d\\text{ (cm}^2\\text{)}$.' % (d1, d2, d1 * d2 // 2))
    elif v == 2:
        a, h = r.randint(8, 20), r.randint(4, 9)
        p.mc(G + 'quadrilateral-perimeter-area', 'Diện tích hình bình hành', 'NB',
             'Một hình bình hành có độ dài một cạnh là $%d\\text{ cm}$ và chiều cao tương ứng với cạnh đó là $%d\\text{ cm}$. Diện tích hình bình hành là' % (a, h),
             m('%d\\text{ cm}^2' % (a * h)), [m('%d\\text{ cm}^2' % (a * h // 2) if a * h % 2 == 0 else '%d\\text{ cm}^2' % (a * h + a)), m('%d\\text{ cm}^2' % (2 * (a + h))), m('%d\\text{ cm}^2' % (a + h))],
             'Diện tích hình bình hành bằng tích độ dài một cạnh với chiều cao tương ứng: $S=%d\\cdot %d=%d\\text{ (cm}^2\\text{)}$.' % (a, h, a * h))
    else:
        a, b, h = r.randint(10, 18), r.randint(4, 9), r.choice([4, 6, 8])
        S = (a + b) * h // 2
        p.mc(G + 'quadrilateral-perimeter-area', 'Diện tích hình thang cân', 'TH',
             'Một hình thang cân có hai đáy dài $%d\\text{ cm}$ và $%d\\text{ cm}$, chiều cao $%d\\text{ cm}$. Diện tích hình thang cân đó là' % (a, b, h),
             m('%d\\text{ cm}^2' % S), [m('%d\\text{ cm}^2' % ((a + b) * h)), m('%d\\text{ cm}^2' % (a * b * h // 2 if a * b * h % 2 == 0 else a * h)), m('%d\\text{ cm}^2' % (a + b + h))],
             'Diện tích hình thang bằng nửa tích của tổng hai đáy với chiều cao: $S=\\dfrac{(%d+%d)\\cdot %d}{2}=%d\\text{ (cm}^2\\text{)}$.' % (a, b, h, S))


def q_tf_integers(p, k):
    r = p.rng
    a, b = r.sample(range(3, 15), 2)
    t1 = r.random() < .5
    s1 = '$-%d<-%d$' % (max(a, b), min(a, b)) if t1 else '$-%d<-%d$' % (min(a, b), max(a, b))
    w1 = ('Trên trục số, $-%d$ nằm bên trái $-%d$ nên $-%d<-%d$.' % (max(a, b), min(a, b), max(a, b), min(a, b)))
    c, e = r.randint(3, 9), r.randint(2, 9)
    t2 = r.random() < .5
    s2 = '$(-%d)\\cdot(-%d)=%d$' % (c, e, c * e) if t2 else '$(-%d)\\cdot(-%d)=-%d$' % (c, e, c * e)
    w2 = 'Tích của hai số nguyên âm là một số nguyên dương: $(-%d)\\cdot(-%d)=%d$.' % (c, e, c * e)
    f = r.randint(4, 30)
    t3 = r.random() < .5
    s3 = 'Số đối của $-%d$ là $%d$.' % (f, f) if t3 else 'Số đối của $%d$ là $%d$.' % (f, f)
    w3 = 'Hai số đối nhau có tổng bằng $0$. Số đối của $-%d$ là $%d$, còn số đối của $%d$ là $-%d$.' % (f, f, f, f)
    g, h = r.randint(10, 40), r.randint(3, 12)
    t4 = r.random() < .5
    s4 = '$%d-(-%d)=%d$' % (g, h, g + h) if t4 else '$%d-(-%d)=%d$' % (g, h, g - h)
    w4 = 'Trừ một số nguyên là cộng với số đối của nó: $%d-(-%d)=%d+%d=%d$.' % (g, h, g, h, g + h)
    p.tf(G + 'multiplying-integers', 'Các phép tính với số nguyên', 'Xét tính đúng, sai của các khẳng định sau về số nguyên.',
         [(s1, t1, w1, 'NB'), (s2, t2, w2, 'TH'), (s3, t3, w3, 'NB'), (s4, t4, w4, 'TH')])


def q_tf_common(p, k):
    r = p.rng
    if k % 2 == 0:
        g, a, b = pair_gcd(r)
        cnt = len(divisors(g)) - 1
        t2, t3, t4 = mix(r, 3, [True])
        most = g if t2 else g * 2
        each = a // g if t3 else b // g
        ways = cnt if t4 else cnt + 1
        p.tf(G + 'highest-common-factor', 'Bài toán thực tế về ước chung',
             'Cô giáo có $%d$ quyển vở và $%d$ chiếc bút. Cô muốn chia đều số vở và số bút vào các phần quà, sao cho các phần quà có số vở như nhau và số bút như nhau.' % (a, b),
             [('Số phần quà là một ước chung của $%d$ và $%d$.' % (a, b), True,
               'Số vở chia đều được cho số phần quà nên số phần quà là ước của $%d$. Tương tự, số phần quà là ước của $%d$.' % (a, b), 'TH'),
              ('Cô chia được nhiều nhất $%d$ phần quà.' % most, t2,
               'Số phần quà nhiều nhất là ƯCLN$(%d,%d)$. Ta có $%d=%s$, $%d=%s$ nên ƯCLN$(%d,%d)=%d$.' % (a, b, a, factor(a), b, factor(b), a, b, g), 'VD'),
              ('Khi chia được nhiều phần quà nhất, mỗi phần quà có $%d$ quyển vở.' % each, t3,
               'Khi có $%d$ phần quà, mỗi phần có $%d:%d=%d$ quyển vở và $%d:%d=%d$ chiếc bút.' % (g, a, g, a // g, b, g, b // g), 'TH'),
              ('Có tất cả $%d$ cách chia thành nhiều hơn một phần quà.' % ways, t4,
               'Số phần quà là ước chung lớn hơn $1$ của $%d$ và $%d$, tức là ước lớn hơn $1$ của $%d$: $%s$. Có $%d$ cách chia.'
               % (a, b, g, ', '.join(map(str, divisors(g)[1:])), cnt), 'VD')])
    else:
        a, b = r.choice([(10, 15), (12, 18), (15, 20), (12, 20), (18, 24), (20, 30), (15, 25), (16, 24)])
        L = lcm(a, b)
        times = 360 // L + 1
        t2, t3, t4 = mix(r, 3, [True])
        mins = L if t2 else a * b
        hh, mm = 6 + L // 60, L % 60
        clock = '%d giờ %d phút' % (hh, mm) if mm else '%d giờ' % hh
        wclock = '%d giờ %d phút' % (6 + (a * b) // 60, (a * b) % 60) if (a * b) % 60 else '%d giờ' % (6 + a * b // 60)
        if wclock == clock:
            wclock = '%d giờ %d phút' % (hh, mm + 5) if mm + 5 < 60 else '%d giờ 5 phút' % (hh + 1)
        cnt = times if t4 else times + 1
        p.tf(G + 'lowest-common-multiple', 'Bài toán thực tế về bội chung',
             'Hai xe buýt cùng rời bến lúc 6 giờ sáng. Cứ $%d$ phút lại có một chuyến xe tuyến thứ nhất rời bến, cứ $%d$ phút lại có một chuyến xe tuyến thứ hai rời bến.' % (a, b),
             [('Khoảng thời gian (tính bằng phút) từ 6 giờ đến lúc hai tuyến lại cùng rời bến là một bội chung của $%d$ và $%d$.' % (a, b), True,
               'Thời điểm tuyến thứ nhất rời bến cách 6 giờ một bội của $%d$ phút, tuyến thứ hai cách một bội của $%d$ phút. Hai tuyến cùng rời bến khi khoảng thời gian đó vừa là bội của $%d$ vừa là bội của $%d$.' % (a, b, a, b), 'TH'),
              ('Sau ít nhất $%d$ phút hai tuyến lại cùng rời bến.' % mins, t2,
               'Thời gian ít nhất là BCNN$(%d,%d)$. Ta có $%d=%s$, $%d=%s$ nên BCNN$(%d,%d)=%d$.' % (a, b, a, factor(a), b, factor(b), a, b, L), 'VD'),
              ('Lần tiếp theo hai tuyến cùng rời bến là lúc %s.' % (clock if t3 else wclock), t3,
               '$%d$ phút sau 6 giờ là %s.' % (L, clock), 'TH'),
              ('Từ 6 giờ đến 12 giờ trưa (tính cả lúc 6 giờ và 12 giờ), hai tuyến cùng rời bến $%d$ lần.' % cnt, t4,
               'Từ 6 giờ đến 12 giờ có $360$ phút. Các thời điểm cùng rời bến cách 6 giờ $0, %d, %d,\\ldots$ phút, là các bội của $%d$ không vượt quá $360$. Có $%d$ bội như vậy (kể cả $0$).' % (L, 2 * L, L, times), 'VD')])


def q_sa_quick(p, k):
    r = p.rng
    v = k % 3
    if v == 0:
        a = r.randint(13, 49)
        b = r.randint(21, 79)
        c = 100 - b
        p.sa(G + 'add-subtract-natural-numbers', 'Tính nhanh bằng tính chất phân phối', 'TH',
             'Tính nhanh $%d\\cdot%d+%d\\cdot%d$.' % (a, b, a, c), str(a * 100),
             'Dùng tính chất phân phối của phép nhân đối với phép cộng: $%d\\cdot%d+%d\\cdot%d=%d\\cdot(%d+%d)=%d\\cdot100=%s$.' % (a, b, a, c, a, b, c, a, n(a * 100)))
    elif v == 1:
        b = r.randint(13, 79)
        p.sa(G + 'add-subtract-natural-numbers', 'Tính nhanh bằng tính chất kết hợp', 'TH',
             'Tính nhanh $25\\cdot%d\\cdot4$.' % b, str(b * 100),
             'Ghép $25\\cdot4=100$ trước cho dễ tính: $25\\cdot%d\\cdot4=(25\\cdot4)\\cdot%d=100\\cdot%d=%s$.' % (b, b, b, n(b * 100)))
    else:
        a = r.randint(12, 48)
        c = r.randint(15, 60)
        b = c + 100
        p.sa(G + 'add-subtract-natural-numbers', 'Tính nhanh bằng tính chất phân phối', 'TH',
             'Tính nhanh $%d\\cdot%d-%d\\cdot%d$.' % (a, b, a, c), str(a * 100),
             'Dùng tính chất phân phối của phép nhân đối với phép trừ: $%d\\cdot%d-%d\\cdot%d=%d\\cdot(%d-%d)=%d\\cdot100=%s$.' % (a, b, a, c, a, b, c, a, n(a * 100)))


def q_sa_find(p, k):
    r = p.rng
    x = r.randint(5, 25)
    a = r.randint(3, 9)
    if k % 2 == 0:
        b = r.randint(5, 40)
        c = a * x + b
        p.sa(G + 'order-of-operations', 'Tìm số chưa biết', 'TH', 'Tìm số tự nhiên $x$, biết $%d x+%d=%d$.' % (a, b, c), str(x),
             'Ta có $%d x=%d-%d=%d$, nên $x=%d:%d=%d$. Thử lại: $%d\\cdot%d+%d=%d$.' % (a, c, b, c - b, c - b, a, x, a, x, b, c))
    else:
        b = r.randint(2, x - 1)
        c = a * (x - b)
        p.sa(G + 'order-of-operations', 'Tìm số chưa biết', 'TH', 'Tìm số tự nhiên $x$, biết $%d(x-%d)=%d$.' % (a, b, c), str(x),
             'Ta có $x-%d=%d:%d=%d$, nên $x=%d+%d=%d$. Thử lại: $%d\\cdot(%d-%d)=%d\\cdot%d=%d$.' % (b, c, a, x - b, x - b, b, x, a, x, b, a, x - b, c))


def q_sa_gcd(p, k):
    r = p.rng
    g, a, b = pair_gcd(r)
    if k % 2 == 1:
        p.sa(G + 'highest-common-factor', 'Tìm ước chung lớn nhất', 'TH', 'Tìm ƯCLN$(%d,%d)$.' % (a, b), str(g),
             'Ta có $%d=%s$ và $%d=%s$. Lấy các thừa số nguyên tố chung với số mũ nhỏ nhất: ƯCLN$(%d,%d)=%s=%d$.' % (a, factor(a), b, factor(b), a, b, factor(g), g))
    else:
        L = lcm(a, b)
        p.sa(G + 'lowest-common-multiple', 'Tìm bội chung nhỏ nhất', 'TH', 'Tìm BCNN$(%d,%d)$.' % (a, b), str(L),
             'Ta có $%d=%s$ và $%d=%s$. Lấy các thừa số nguyên tố chung và riêng với số mũ lớn nhất: BCNN$(%d,%d)=%s=%s$.' % (a, factor(a), b, factor(b), a, b, factor(L), n(L)))


def q_sa_integer(p, k):
    r = p.rng
    if k % 2 == 0:
        a, b, c = r.randint(10, 40), r.randint(15, 60), r.randint(3, 20)
        v = -a + b + c
        p.sa(G + 'add-subtract-integers', 'Cộng, trừ số nguyên', 'TH', 'Tính $(-%d)+%d-(-%d)$.' % (a, b, c), str(v).replace('-', '-'),
             'Ta có $(-%d)+%d=%s$. Trừ $-%d$ là cộng $%d$: $%s+%d=%s$.' % (a, b, n(b - a), c, c, par(b - a) if b - a < 0 else n(b - a), c, n(v)))
    else:
        a, b, c = r.randint(3, 12), r.randint(13, 39), r.randint(2, 20)
        c = 100 - b if r.random() < .6 else c
        v = -a * b - a * c
        p.sa(G + 'multiplying-integers', 'Tính hợp lí với số nguyên', 'TH', 'Tính $(-%d)\\cdot%d+(-%d)\\cdot%d$.' % (a, b, a, c), str(v),
             'Đặt $-%d$ làm thừa số chung: $(-%d)\\cdot%d+(-%d)\\cdot%d=(-%d)\\cdot(%d+%d)=(-%d)\\cdot%d=%s$.' % (a, a, b, a, c, a, b, c, a, b + c, n(v)))


def q_tl_compute(p, k):
    r = p.rng
    a = r.randint(12, 49)
    b, c = r.randint(40, 90), r.randint(30, 70)
    s = b + c - 100
    while s <= 0:
        b += 10
        s = b + c - 100
    q = r.randint(2, 4)
    e = r.choice([2, 3])
    base = r.choice([2, 3]) if e == 3 else r.choice([3, 4, 5])
    u, w = base + r.randint(1, 3), None
    w = u - base
    inner = r.choice([x for x in range(2, 10) if True]) * base ** 2
    first = q * base ** e
    val_b = first - inner // base ** 2 + 1
    while val_b <= 0:
        q += 1
        first = q * base ** e
        val_b = first - inner // base ** 2 + 1
    A = a * 100
    p.tl(G + 'order-of-operations', 'Thực hiện phép tính', ['TH'], '0,75',
         'Thực hiện phép tính (tính hợp lí nếu có thể):\n\na) $%d\\cdot%d+%d\\cdot%d-%d\\cdot%d$;\n\nb) $%d\\cdot%d^{%d}-\\left[%d:(%d-%d)^2\\right]+2026^0$.'
         % (a, b, a, c, a, s, q, base, e, inner, u, w),
         'a) $%s$; b) $%d$.' % (n(A), val_b),
         'a) Đặt $%d$ làm thừa số chung: $%d\\cdot%d+%d\\cdot%d-%d\\cdot%d=%d\\cdot(%d+%d-%d)=%d\\cdot100=%s$.\n\n'
         'b) Làm trong ngoặc tròn trước, rồi lũy thừa, rồi ngoặc vuông: $(%d-%d)^2=%d^2=%d$ và $%d:%d=%d$. Nhớ rằng $2026^0=1$ và $%d^{%d}=%d$. '
         'Do đó biểu thức bằng $%d\\cdot%d-%d+1=%d-%d+1=%d$.'
         % (a, a, b, a, c, a, s, a, b, c, s, a, n(A), u, w, base, base ** 2, inner, base ** 2, inner // base ** 2, base, e, base ** e,
            q, base ** e, inner // base ** 2, first, inner // base ** 2, val_b))


def q_tl_find(p, k):
    r = p.rng
    x1 = -r.randint(3, 20)
    a = r.randint(5, 25)
    b = x1 + a
    base = r.choice([2, 3, 5])
    x2 = r.randint(1, 4 if base == 2 else 2)
    sh = r.choice([1, 2])
    mult = r.choice([1, 2, 3]) if base == 2 else 1
    rhs = mult * base ** (x2 + sh)
    lhs = ('%d\\cdot ' % mult if mult > 1 else '') + '%d^{x+%d}' % (base, sh)
    stepb = ('Chia hai vế cho $%d$: $%d^{x+%d}=%d$. ' % (mult, base, sh, base ** (x2 + sh)) if mult > 1 else '')
    p.tl(G + 'powers-natural-exponents', 'Tìm số chưa biết', ['TH', 'VD'], '0,75',
         'Tìm $x$, biết:\n\na) $x-(-%d)=%s$ (với $x$ là số nguyên);\n\nb) $%s=%d$ (với $x$ là số tự nhiên).' % (a, n(b), lhs, rhs),
         'a) $x=%d$; b) $x=%d$.' % (x1, x2),
         'a) $x-(-%d)=x+%d=%s$, nên $x=%s-%d=%d$.\n\n'
         'b) %sViết $%d=%d^{%d}$. Hai lũy thừa cùng cơ số $%d$ bằng nhau thì số mũ bằng nhau: $x+%d=%d$, nên $x=%d$.'
         % (a, a, n(b), n(b), a, x1, stepb, base ** (x2 + sh), base, x2 + sh, base, sh, x2 + sh, x2))


def q_tl_real(p, k):
    r = p.rng
    v = k % 3
    if v == 0:
        a, b, c = r.choice([(10, 12, 15), (6, 8, 10), (8, 10, 12), (9, 12, 15), (12, 15, 18), (6, 9, 15)])
        L = lcm(lcm(a, b), c)
        lo = L * r.randint(2, 4) - r.randint(5, L - 5)
        hi = lo + L - 1
        ans = [x for x in range(lo + 1, hi) if x % L == 0][0]
        p.tl(G + 'lowest-common-multiple', 'Bài toán thực tế về bội chung', ['VD'], '0,75',
             'Một thư viện có một số cuốn sách. Nếu xếp thành từng bó $%d$ cuốn, $%d$ cuốn hay $%d$ cuốn thì đều vừa đủ, không thừa cuốn nào. Biết số sách lớn hơn $%d$ và nhỏ hơn $%d$. Hỏi thư viện có bao nhiêu cuốn sách?' % (a, b, c, lo, hi),
             '$%d$ cuốn sách.' % ans,
             'Gọi số sách là $x$ (cuốn). Vì xếp bó $%d$, $%d$ hay $%d$ cuốn đều vừa đủ nên $x$ là bội chung của $%d$, $%d$ và $%d$.\n\n'
             'Ta có $%d=%s$, $%d=%s$, $%d=%s$, nên BCNN$(%d,%d,%d)=%s=%d$. Do đó $x\\in\\{0;%d;%d;%d;\\ldots\\}$.\n\n'
             'Vì $%d<x<%d$ nên $x=%d$. Vậy thư viện có $%d$ cuốn sách.'
             % (a, b, c, a, b, c, a, factor(a), b, factor(b), c, factor(c), a, b, c, factor(L), L, L, 2 * L, 3 * L, lo, hi, ans, ans))
    elif v == 1:
        g = r.choice([6, 8, 9, 12, 15])
        x, y = r.choice([(3, 4), (4, 5), (5, 7), (3, 5), (2, 7), (5, 6)])
        a, b = g * x, g * y
        p.tl(G + 'highest-common-factor', 'Bài toán thực tế về ước chung lớn nhất', ['VD'], '0,75',
             'Một mảnh vườn hình chữ nhật có chiều dài $%d$ m, chiều rộng $%d$ m. Người ta chia mảnh vườn thành các ô vuông bằng nhau có cạnh là một số tự nhiên (mét), không thừa phần đất nào. Hỏi cạnh ô vuông lớn nhất là bao nhiêu mét? Khi đó mảnh vườn được chia thành bao nhiêu ô?' % (b, a),
             'Cạnh ô vuông lớn nhất là $%d$ m; có $%d$ ô.' % (g, x * y),
             'Gọi cạnh ô vuông là $a$ (m). Để chia vừa hết thì $%d$ và $%d$ đều chia hết cho $a$, nên $a$ là ước chung của $%d$ và $%d$. Cạnh lớn nhất là ƯCLN$(%d,%d)$.\n\n'
             'Ta có $%d=%s$, $%d=%s$, nên ƯCLN$(%d,%d)=%d$. Cạnh ô vuông lớn nhất là $%d$ m.\n\n'
             'Theo chiều dài có $%d:%d=%d$ ô, theo chiều rộng có $%d:%d=%d$ ô. Số ô là $%d\\cdot%d=%d$ ô.'
             % (b, a, b, a, b, a, b, factor(b), a, factor(a), b, a, g, g, b, g, y, a, g, x, y, x, x * y))
    else:
        a, b, c = r.choice([(3, 4, 5), (4, 5, 6), (2, 3, 7), (3, 5, 6), (4, 6, 9)])
        L = lcm(lcm(a, b), c)
        k2 = r.randint(2, 4)
        lo = L * k2 - 1 - r.randint(1, 10)
        hi = lo + L - 1
        ans = [x for x in range(lo + 1, hi) if (x + 1) % L == 0][0]
        p.tl(G + 'lowest-common-multiple', 'Bài toán thực tế về bội chung', ['VD'], '0,75',
             'Học sinh khối 6 của một trường xếp hàng. Nếu xếp hàng $%d$, hàng $%d$ hay hàng $%d$ thì đều thiếu $1$ bạn. Biết số học sinh lớn hơn $%d$ và nhỏ hơn $%d$. Tính số học sinh khối 6.' % (a, b, c, lo, hi),
             '$%d$ học sinh.' % ans,
             'Gọi số học sinh là $x$. Vì xếp hàng $%d$, $%d$ hay $%d$ đều thiếu $1$ bạn nên nếu thêm $1$ bạn thì vừa đủ, tức là $x+1$ là bội chung của $%d$, $%d$, $%d$.\n\n'
             'BCNN$(%d,%d,%d)=%d$, nên $x+1\\in\\{%d;%d;%d;\\ldots\\}$.\n\n'
             'Vì $%d<x<%d$ nên $%d<x+1<%d$, suy ra $x+1=%d$ và $x=%d$. Vậy khối 6 có $%d$ học sinh.'
             % (a, b, c, a, b, c, a, b, c, L, L, 2 * L, 3 * L, lo, hi, lo + 1, hi + 1, ans + 1, ans, ans))


def q_tl_area(p, k):
    r = p.rng
    if k % 2 == 0:
        L, W = r.choice([(20, 12), (24, 15), (18, 14), (25, 16), (30, 18)])
        s = r.choice([4, 5, 6])
        gate = r.choice([2, 3])
        price = r.choice([20000, 25000, 30000, 35000])
        area = L * W - s * s
        fence = 2 * (L + W) - gate
        p.tl(G + 'quadrilateral-perimeter-area', 'Chu vi và diện tích trong thực tế', ['TH', 'VD'], '1,25',
             'Bác An có một mảnh vườn hình chữ nhật dài $%d$ m, rộng $%d$ m. Bác dành một khoảnh hình vuông cạnh $%d$ m để trồng hoa, phần còn lại trồng rau.\n\n'
             'a) Tính diện tích phần đất trồng rau.\n\nb) Bác rào lưới quanh mảnh vườn, chừa một lối vào rộng $%d$ m không rào. Mỗi mét lưới giá $%s$ đồng. Hỏi bác cần bao nhiêu tiền để mua lưới?'
             % (L, W, s, gate, n(price)),
             'a) $%d\\text{ m}^2$; b) $%s$ đồng.' % (area, n(fence * price)),
             'a) Diện tích mảnh vườn là $%d\\cdot%d=%d\\ (\\text{m}^2)$. Diện tích khoảnh trồng hoa là $%d\\cdot%d=%d\\ (\\text{m}^2)$.\n\n'
             'Diện tích phần trồng rau là $%d-%d=%d\\ (\\text{m}^2)$.\n\n'
             'b) Chu vi mảnh vườn là $2\\cdot(%d+%d)=%d$ (m). Chiều dài lưới cần mua là $%d-%d=%d$ (m).\n\n'
             'Số tiền mua lưới là $%d\\cdot%s=%s$ (đồng).'
             % (L, W, L * W, s, s, s * s, L * W, s * s, area, L, W, 2 * (L + W), 2 * (L + W), gate, fence, fence, n(price), n(fence * price)))
    else:
        a, b, h = r.choice([(30, 20, 12), (40, 24, 15), (36, 24, 20), (50, 30, 16), (28, 22, 18)])
        yld = r.choice([F(1, 2), F(3, 5), F(3, 4), F(2, 5)])
        S = (a + b) * h // 2
        kg = S * yld
        while kg.denominator != 1:
            h += 1
            S = (a + b) * h // 2
            kg = S * yld
        p.tl(G + 'quadrilateral-perimeter-area', 'Diện tích hình thang trong thực tế', ['TH', 'VD'], '1,25',
             'Một thửa ruộng hình thang cân có hai đáy dài $%d$ m và $%d$ m, chiều cao $%d$ m.\n\n'
             'a) Tính diện tích thửa ruộng.\n\nb) Trung bình cứ $1\\text{ m}^2$ thu hoạch được $%s$ kg thóc. Hỏi thửa ruộng thu hoạch được bao nhiêu ki-lô-gam thóc?'
             % (a, b, h, d(yld)),
             'a) $%s\\text{ m}^2$; b) $%s$ kg.' % (n(S), n(kg)),
             'a) Diện tích thửa ruộng là $S=\\dfrac{(%d+%d)\\cdot%d}{2}=%s\\ (\\text{m}^2)$.\n\n'
             'b) Số thóc thu hoạch được là $%s\\cdot%s=%s$ (kg).'
             % (a, b, h, n(S), n(S), d(yld), n(kg)))


def q_tl_hard(p, k):
    r = p.rng
    if k % 2 == 0:
        base = r.choice([2, 3, 4, 5])
        grp = r.choice([2, 3])
        q = 1 + base if grp == 2 else 1 + base + base * base
        terms = grp * r.choice([3, 4])
        last = terms - 1
        groups = ['%d^{%d}' % (base, i) if i > 1 else (str(base) if i == 1 else '1') for i in range(0, terms, grp)]
        inner = '+'.join('1' if g == '1' else g for g in groups)
        unit = '1+%d' % base if grp == 2 else '1+%d+%d^2' % (base, base)
        p.tl(G + 'divisibility-and-properties', 'Chứng minh chia hết', ['VDC'], '0,5',
             'Cho $A=1+%d+%d^2+%d^3+\\dots+%d^{%d}$. Chứng minh $A$ chia hết cho $%d$.' % (base, base, base, base, last, q),
             '$A=%d\\cdot(%s)$ nên $A$ chia hết cho $%d$.' % (q, inner, q),
             'Tổng $A$ có $%d$ số hạng, số hạng cuối là $%d^{%d}$. Để ý $%s=%d$, nên ghép thành $%d$ nhóm, mỗi nhóm $%d$ số hạng liên tiếp:\n\n'
             '$A=(%s)+%d^{%d}(%s)+\\dots+%d^{%d}(%s)$\n\n$=%d\\cdot(%s)$.\n\nVì có thừa số $%d$ nên $A$ chia hết cho $%d$.'
             % (terms, base, last, unit, q, terms // grp, grp, unit, base, grp, unit, base, terms - grp, unit, q, inner, q, q))
    else:
        c = r.choice([7, 9, 11, 13, 16, 21])
        a = c + 1
        divs = divisors(c)
        ns = [dv - 1 for dv in divs if dv - 1 >= 0]
        p.tl(G + 'divisibility-and-properties', 'Tìm số tự nhiên thỏa mãn điều kiện chia hết', ['VDC'], '0,5',
             'Tìm tất cả các số tự nhiên $n$ sao cho $n+%d$ chia hết cho $n+1$.' % a,
             '$n\\in\\{%s\\}$.' % ';'.join(map(str, ns)),
             'Ta có $n+%d=(n+1)+%d$. Vì $n+1$ chia hết cho $n+1$ nên $n+%d$ chia hết cho $n+1$ khi và chỉ khi $%d$ chia hết cho $n+1$, tức là $n+1$ là ước của $%d$.\n\n'
             'Các ước của $%d$ là $%s$. Từ $n+1\\in\\{%s\\}$ suy ra $n\\in\\{%s\\}$.'
             % (a, c, a, c, c, c, ', '.join(map(str, divs)), ';'.join(map(str, divs)), ';'.join(map(str, ns))))


SLOTS = [q_sets, q_powers, q_divisible, q_prime, q_gcd_mc, q_integer_mc, q_shapes, q_area_mc,
         q_tf_integers, q_tf_common,
         q_sa_quick, q_sa_find, q_sa_gcd, q_sa_integer,
         q_tl_compute, q_tl_find, q_tl_real, q_tl_area, q_tl_hard]
INFO = dict(grade=6, minutes=90,
            topics='số tự nhiên, tính chia hết, số nguyên, một số hình phẳng trong thực tiễn và tính đối xứng',
            scale='Phần I 2 điểm (0,25 điểm/câu), Phần II 2 điểm, Phần III 2 điểm (0,5 điểm/câu), Phần IV 4 điểm (điểm ghi đầu mỗi bài).')
