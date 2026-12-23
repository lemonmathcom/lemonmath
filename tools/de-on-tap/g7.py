"""Toán 7, kiểm tra học kì 1 (KNTT, chương 1–5): 8 câu nhiều lựa chọn, 2 câu đúng sai, 4 câu trả lời ngắn, 5 bài tự luận.
Thang điểm: I 2 điểm, II 2 điểm, III 2 điểm, IV 4 điểm (0,75 + 0,75 + 0,75 + 1,25 + 0,5)."""
from common import *

G = 'g7/'


def q_rational(p, k):
    r = p.rng
    if k % 2 == 0:
        a, b = r.choice([(2, 3), (3, 4), (3, 5), (5, 7), (4, 9), (7, 8), (5, 6)])
        p.mc(G + 'set-of-rational-numbers', 'Số đối của một số hữu tỉ', 'NB', 'Số đối của số hữu tỉ $-\\dfrac{%d}{%d}$ là' % (a, b),
             m(fr(F(a, b))), [m(fr(F(-b, a))), m(fr(F(b, a))), m(fr(F(-a, b)))],
             'Hai số đối nhau có tổng bằng $0$. Vì $-\\dfrac{%d}{%d}+\\dfrac{%d}{%d}=0$ nên số đối của $-\\dfrac{%d}{%d}$ là $\\dfrac{%d}{%d}$.' % (a, b, a, b, a, b, a, b))
    else:
        vals = r.sample([F(-1, 2), F(3, 10), F(-3, 4), F(2, 5), F(7, 20), F(-1, 4), F(9, 20), F(3, 5)], 4)
        big = max(vals)
        show = lambda x: d(x) if r.random() < .5 else fr(x)
        texts = {x: show(x) for x in vals}
        p.mc(G + 'set-of-rational-numbers', 'So sánh số hữu tỉ', 'TH', 'Số hữu tỉ lớn nhất trong các số $%s$ là' % '; '.join(texts[x] for x in vals),
             m(texts[big]), [m(texts[x]) for x in vals if x != big],
             'Viết các số dưới dạng số thập phân để so sánh: %s. Số lớn nhất là $%s$.'
             % ('; '.join('$%s=%s$' % (texts[x], d(x)) if texts[x] != d(x) else '$%s$' % d(x) for x in vals), texts[big]))


def q_power(p, k):
    r = p.rng
    a, b = r.choice([(1, 2), (2, 3), (1, 3), (3, 2), (2, 5)])
    sgn = r.choice([1, -1])
    e = r.choice([2, 3])
    base = F(sgn * a, b)
    val = base ** e
    bt = '\\left(%s\\right)' % fr(base)
    p.mc(G + 'powers-of-rational-numbers', 'Lũy thừa của số hữu tỉ', 'NB', 'Kết quả của $%s^{%d}$ là' % (bt, e),
         m(fr(val)), [m(fr(-val)), m(fr(base * e)), m(fr(F(sgn ** e * a ** e, b))), m(fr(F(sgn * a, b ** e))), m(fr(F(sgn * a * e, b * e + 1)))],
         '$%s^{%d}$ là tích của $%d$ thừa số bằng $%s$. Ta nâng cả tử và mẫu lên lũy thừa $%d$: $%s^{%d}=\\dfrac{%s}{%d^{%d}}=%s$.%s'
         % (bt, e, e, fr(base), e, bt, e, '(%d)^{%d}' % (sgn * a, e) if sgn < 0 else '%d^{%d}' % (a, e), b, e, fr(val),
            ' Lũy thừa bậc lẻ của số âm là số âm.' if sgn < 0 and e == 3 else (' Lũy thừa bậc chẵn của số âm là số dương.' if sgn < 0 else '')))


def q_sqrt(p, k):
    r = p.rng
    a = r.choice([9, 11, 12, 13, 14, 15, 16, 20, 25])
    p.mc(G + 'set-of-real-numbers', 'Căn bậc hai số học', 'NB', 'Giá trị của $\\sqrt{%s}$ là' % n(a * a),
         m(n(a)), [m(n(-a)), m('\\pm %d' % a), m(n(a * a // 2) if a % 2 == 0 else n(a + 1))],
         'Căn bậc hai số học của $%s$ là số không âm có bình phương bằng $%s$. Vì $%d\\ge0$ và $%d^2=%s$ nên $\\sqrt{%s}=%d$.'
         % (n(a * a), n(a * a), a, a, n(a * a), n(a * a), a))


def q_irrational(p, k):
    r = p.rng
    if k % 2 == 0:
        s = r.choice([2, 3, 5, 6, 7, 10, 11])
        sq = r.choice([16, 25, 36, 49, 64])
        a, b = r.choice([(1, 3), (2, 7), (5, 6), (4, 9)])
        p.mc(G + 'recurring-decimals', 'Nhận biết số vô tỉ', 'TH', 'Số nào sau đây là số vô tỉ?',
             m('\\sqrt{%d}' % s), [m('\\sqrt{%d}' % sq), m(fr(F(a, b))), m('0{,}(%d)' % r.randint(1, 8))],
             '$\\sqrt{%d}=%d$ là số tự nhiên; $%s$ là phân số; số thập phân vô hạn tuần hoàn cũng viết được dưới dạng phân số. Các số đó là số hữu tỉ. Còn $%d$ không phải là bình phương của một số hữu tỉ nên $\\sqrt{%d}$ là số vô tỉ.'
             % (sq, int(sq ** .5), fr(F(a, b)), s, s))
    else:
        rec = r.choice([(1, 3), (2, 3), (5, 6), (1, 6), (4, 9), (2, 7), (7, 12)])
        fin = r.sample([(3, 4), (7, 8), (3, 5), (9, 20), (11, 25), (1, 8), (13, 40)], 3)
        p.mc(G + 'recurring-decimals', 'Số thập phân vô hạn tuần hoàn', 'TH',
             'Phân số nào sau đây viết được dưới dạng số thập phân vô hạn tuần hoàn?',
             m(fr(F(*rec))), [m(fr(F(*x))) for x in fin],
             'Phân số tối giản có mẫu dương chỉ có ước nguyên tố $2$ và $5$ thì viết được dưới dạng số thập phân hữu hạn. Mẫu của $%s$ có ước nguyên tố khác $2$ và $5$ nên phân số này viết được dưới dạng số thập phân vô hạn tuần hoàn. Các mẫu còn lại $%s$ chỉ có ước nguyên tố $2$ và $5$.'
             % (fr(F(*rec)), ', '.join(str(x[1]) for x in fin)))


def q_angles(p, k):
    r = p.rng
    a = r.randint(25, 80)
    if k % 2 == 0:
        p.mc(G + 'angle-pairs-bisectors', 'Hai góc kề bù', 'NB', 'Hai góc kề bù, trong đó một góc bằng $%d^\\circ$. Góc còn lại bằng' % a,
             m('%d^\\circ' % (180 - a)), [m('%d^\\circ' % a), m('%d^\\circ' % (90 - a)), m('%d^\\circ' % (360 - a))],
             'Hai góc kề bù có tổng số đo bằng $180^\\circ$. Góc còn lại bằng $180^\\circ-%d^\\circ=%d^\\circ$.' % (a, 180 - a))
    else:
        a = 2 * r.randint(20, 70)
        p.mc(G + 'angle-pairs-bisectors', 'Tia phân giác của một góc', 'NB',
             'Cho $\\widehat{xOy}=%d^\\circ$ và $Ot$ là tia phân giác của góc $xOy$. Số đo góc $xOt$ là' % a,
             m('%d^\\circ' % (a // 2)), [m('%d^\\circ' % a), m('%d^\\circ' % (180 - a)), m('%d^\\circ' % (a // 2 + 90))],
             'Tia phân giác chia góc thành hai góc bằng nhau, nên $\\widehat{xOt}=\\dfrac{%d^\\circ}{2}=%d^\\circ$.' % (a, a // 2))


def q_parallel(p, k):
    r = p.rng
    v = 0 if k == 3 else 2 if k == 8 else 1
    if v == 0:
        p.mc(G + 'identifying-parallel-lines', 'Dấu hiệu nhận biết hai đường thẳng song song', 'NB',
             'Đường thẳng $c$ cắt hai đường thẳng phân biệt $a$ và $b$, tạo thành một cặp góc đồng vị bằng nhau. Khi đó',
             '$a\\parallel b$', ['$a\\perp b$', '$a$ cắt $b$', '$c\\parallel a$'],
             'Theo dấu hiệu nhận biết, nếu đường thẳng $c$ cắt hai đường thẳng $a$, $b$ và trong các góc tạo thành có một cặp góc đồng vị bằng nhau thì $a\\parallel b$.')
    elif v == 1:
        a = r.randint(35, 80)
        kind = r.choice(['so le trong', 'đồng vị'])
        p.mc(G + 'identifying-parallel-lines', 'Tính chất hai đường thẳng song song', 'TH',
             ('Cho $a\\parallel b$. Đường thẳng $c$ cắt $a$ và $b$. Một góc tạo bởi $c$ và $a$ bằng $%d^\\circ$. Góc ' + kind + ' với góc đó bằng') % a,
             m('%d^\\circ' % a), [m('%d^\\circ' % (180 - a)), m('%d^\\circ' % (90 - a)), m('%d^\\circ' % (2 * a))],
             ('Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc ' + kind + ' bằng nhau. Vậy góc cần tìm bằng $%d^\\circ$.') % a)
    else:
        p.mc(G + 'identifying-parallel-lines', 'Tiên đề Euclid', 'NB',
             'Qua một điểm nằm ngoài một đường thẳng, có bao nhiêu đường thẳng song song với đường thẳng đó?',
             'Chỉ có một', ['Có hai', 'Có vô số', 'Không có'],
             'Theo tiên đề Euclid, qua một điểm nằm ngoài một đường thẳng chỉ có một đường thẳng song song với đường thẳng đó.')


def q_triangle_sum(p, k):
    r = p.rng
    v = k % 3
    if v == 0:
        A, B = r.randint(40, 80), r.randint(30, 70)
        p.mc(G + 'triangle-angle-sum', 'Tổng ba góc của tam giác', 'NB',
             'Tam giác $ABC$ có $\\widehat A=%d^\\circ$ và $\\widehat B=%d^\\circ$. Số đo góc $C$ là' % (A, B),
             m('%d^\\circ' % (180 - A - B)), [m('%d^\\circ' % (A + B)), m('%d^\\circ' % (360 - A - B)), m('%d^\\circ' % abs(A - B) if abs(A - B) != 180 - A - B else '%d^\\circ' % (90 - abs(A - B) // 2))],
             'Tổng ba góc của một tam giác bằng $180^\\circ$, nên $\\widehat C=180^\\circ-%d^\\circ-%d^\\circ=%d^\\circ$.' % (A, B, 180 - A - B))
    elif v == 1:
        B = r.randint(25, 65)
        p.mc(G + 'triangle-angle-sum', 'Hai góc nhọn của tam giác vuông', 'NB',
             'Tam giác $ABC$ vuông tại $A$ có $\\widehat B=%d^\\circ$. Số đo góc $C$ là' % B,
             m('%d^\\circ' % (90 - B)), [m('%d^\\circ' % (180 - B)), m('%d^\\circ' % B), m('%d^\\circ' % (90 + B))],
             'Trong tam giác vuông, hai góc nhọn phụ nhau: $\\widehat C=90^\\circ-%d^\\circ=%d^\\circ$.' % (B, 90 - B))
    else:
        A, B = r.randint(40, 75), r.randint(35, 70)
        p.mc(G + 'triangle-angle-sum', 'Góc ngoài của tam giác', 'TH',
             'Tam giác $ABC$ có $\\widehat A=%d^\\circ$, $\\widehat B=%d^\\circ$. Góc ngoài của tam giác tại đỉnh $C$ bằng' % (A, B),
             m('%d^\\circ' % (A + B)), [m('%d^\\circ' % x) for x in (180 - A - B, 180 - A, 180 - B, 360 - A - B, A + B + 10)],
             'Góc ngoài tại đỉnh $C$ kề bù với góc $C$, nên bằng $180^\\circ-\\widehat C=\\widehat A+\\widehat B=%d^\\circ+%d^\\circ=%d^\\circ$.' % (A, B, A + B))


def q_congruent(p, k):
    r = p.rng
    v = 0 if k == 2 else 2 if k == 6 else 1
    if v == 0:
        p.mc(G + 'congruent-triangles-sss', 'Các cạnh và góc tương ứng của hai tam giác bằng nhau', 'TH',
             'Cho $\\triangle ABC=\\triangle MNP$. Khẳng định nào sau đây đúng?',
             '$BC=NP$', ['$AC=MN$', '$AB=MP$', '$\\widehat A=\\widehat N$'],
             'Hai tam giác bằng nhau viết theo thứ tự các đỉnh tương ứng: $A\\leftrightarrow M$, $B\\leftrightarrow N$, $C\\leftrightarrow P$. Do đó $AB=MN$, $BC=NP$, $AC=MP$ và $\\widehat A=\\widehat M$.')
    elif v == 1:
        x, y, z = r.sample(range(4, 13), 3)
        p.mc(G + 'congruent-triangles-sss', 'Các cạnh tương ứng của hai tam giác bằng nhau', 'TH',
             'Cho $\\triangle DEF=\\triangle HIK$, biết $DE=%d\\text{ cm}$, $EF=%d\\text{ cm}$, $DF=%d\\text{ cm}$. Độ dài cạnh $IK$ là' % (x, y, z),
             m('%d\\text{ cm}' % y), [m('%d\\text{ cm}' % x), m('%d\\text{ cm}' % z), m('%d\\text{ cm}' % (x + y + z))],
             'Từ $\\triangle DEF=\\triangle HIK$ ta có $E\\leftrightarrow I$, $F\\leftrightarrow K$, nên cạnh $IK$ tương ứng với cạnh $EF$. Vậy $IK=EF=%d\\text{ cm}$.' % y)
    else:
        p.mc(G + 'congruence-sas-asa', 'Trường hợp bằng nhau cạnh – góc – cạnh', 'TH',
             'Hai tam giác $ABC$ và $DEF$ có $AB=DE$, $\\widehat B=\\widehat E$. Cần thêm điều kiện nào để $\\triangle ABC=\\triangle DEF$ theo trường hợp cạnh – góc – cạnh?',
             '$BC=EF$', ['$AC=DF$', '$\\widehat A=\\widehat D$', '$\\widehat C=\\widehat F$'],
             'Trường hợp cạnh – góc – cạnh cần hai cạnh và góc xen giữa hai cạnh đó. Góc $B$ xen giữa hai cạnh $BA$ và $BC$, góc $E$ xen giữa $ED$ và $EF$. Vậy cần thêm $BC=EF$.')


SPORTS = [('bóng đá', 'cầu lông', 'bóng rổ', 'bơi'), ('đọc sách', 'vẽ', 'âm nhạc', 'thể thao'), ('xe đạp', 'đi bộ', 'xe buýt', 'được đưa đón')]
SURVEY = ['Lớp 7A có $40$ học sinh, mỗi bạn chọn đúng một môn thể thao yêu thích. Kết quả: %s.',
          'Lớp 7B có $40$ học sinh, mỗi bạn chọn đúng một câu lạc bộ yêu thích. Kết quả: %s.',
          'Lớp 7C có $40$ học sinh, mỗi bạn chọn đúng một cách đến trường. Kết quả: %s.']


def q_tf_data(p, k):
    r = p.rng
    j = k % 3
    names = SPORTS[j]
    while True:
        c = [2 * r.randint(3, 9) for _ in range(3)]
        last = 40 - sum(c)
        if last >= 4 and last % 2 == 0 and len(set(c + [last])) == 4:
            break
    c.append(last)
    top = names[c.index(max(c))]
    i, i2 = r.sample(range(4), 2)
    pct = c[i] * 100 // 40
    t1, t2, t3, t4 = mix(r, 4)
    wrong_top = names[[x for x in range(4) if c[x] != max(c)][0]]
    diff = abs(c[i] - c[i2])
    lst = ', '.join('%s $%d$ bạn' % (nm, x) for nm, x in zip(names, c))
    p.tf(G + 'g7-collecting-classifying-data', 'Đọc và phân tích dữ liệu', SURVEY[j] % lst,
         [('Lựa chọn được nhiều bạn chọn nhất là %s.' % (top if t1 else wrong_top), t1,
           'Số bạn lớn nhất là $%d$, ứng với %s.' % (max(c), top), 'NB'),
          ('Số bạn chọn %s chiếm $%d\\%%$ số học sinh cả lớp.' % (names[i], pct if t2 else pct + 5), t2,
           'Tỉ lệ là $\\dfrac{%d}{40}\\cdot100\\%%=%d\\%%$.' % (c[i], pct), 'TH'),
          ('Số bạn chọn %s nhiều hơn số bạn chọn %s là $%d$ bạn.' % (((names[i], names[i2]) if c[i] >= c[i2] else (names[i2], names[i])) + (diff if t3 else diff + 2,)), t3,
           'Hiệu hai số bạn là $%d-%d=%d$.' % (max(c[i], c[i2]), min(c[i], c[i2]), diff), 'NB'),
          ('Khi biểu diễn bằng biểu đồ hình quạt tròn, hình quạt ứng với %s có góc ở tâm bằng $%d^\\circ$.' % (names[i], c[i] * 9 if t4 else c[i] * 9 + 18), t4,
           'Cả hình tròn $360^\\circ$ ứng với $40$ bạn, mỗi bạn ứng với $360^\\circ:40=9^\\circ$. Góc ở tâm là $%d\\cdot9^\\circ=%d^\\circ$.' % (c[i], c[i] * 9), 'VD')])


def q_tf_equation(p, k):
    r = p.rng
    while True:
        a = F(r.choice([1, 2, 3, 3, 4, 5]), r.choice([2, 3, 4, 5]))
        b = F(r.choice([-5, -3, -2, -1, 1, 2, 3]), r.choice([2, 3, 4, 6]))
        c = F(r.choice([-7, -5, -1, 1, 5, 7]), r.choice([2, 3, 4, 6]))
        if a.denominator == 1 or b == 0:
            continue
        x = (c - b) / a
        if x != 0 and x.denominator <= 12 and abs(x.numerator) <= 30:
            break
    rhs = c - b
    t2, t3, t4 = mix(r, 3, [True])
    sign = '+' if b > 0 else '-'
    eq = '%s x%s%s=%s' % (fr(a), sign, fr(abs(b)), fr(c))
    p.tf(G + 'operations-and-transposition', 'Tìm x với số hữu tỉ', 'Cho số hữu tỉ $x$ thỏa mãn $%s$.' % eq,
         [('Chuyển vế, ta được $%s x=%s%s%s$.' % (fr(a), fr(c), '-' if b > 0 else '+', fr(abs(b))), True,
           'Khi chuyển một số hạng sang vế kia ta phải đổi dấu số hạng đó.', 'TH'),
          ('$%s x=%s$.' % (fr(a), fr(rhs) if t2 else fr(c + b)), t2,
           'Ta có $%s%s%s=%s$.' % (fr(c), '-' if b > 0 else '+', fr(abs(b)), fr(rhs)), 'TH'),
          ('$x=%s$.' % (fr(x) if t3 else fr(rhs * a)), t3,
           'Ta có $x=%s:%s=%s\\cdot%s=%s$.' % (frp(rhs), fr(a), frp(rhs), fr(1 / a), fr(x)), 'TH'),
          ('$x$ là số hữu tỉ âm.' if t4 == (x < 0) else '$x$ là số hữu tỉ dương.', t4,
           'Vì $x=%s$ nên $x$ là số hữu tỉ %s.' % (fr(x), 'âm' if x < 0 else 'dương'), 'NB')])


def q_sa_rational(p, k):
    r = p.rng
    a, b = r.choice([(1, 2), (1, 3), (2, 3), (3, 2)])
    sgn = r.choice([1, -1])
    base = F(sgn * a, b)
    mlt = b * b * r.choice([1, 2, 3])
    c, d_ = r.choice([(5, 2), (3, 4), (7, 3), (2, 5)])
    t = d_ * r.choice([1, 2, 3])
    val = base ** 2 * mlt + F(c, d_) * t
    p.sa(G + 'rational-number-operations', 'Thứ tự thực hiện phép tính với số hữu tỉ', 'TH',
         'Tính $\\left(%s\\right)^2\\cdot%d+%s\\cdot%d$.' % (fr(base), mlt, fr(F(c, d_)), t), plain(val),
         'Tính lũy thừa trước: $\\left(%s\\right)^2=%s$. Khi đó $%s\\cdot%d=%s$ và $%s\\cdot%d=%s$. Vậy kết quả là $%s+%s=%s$.'
         % (fr(base), fr(base ** 2), fr(base ** 2), mlt, d(base ** 2 * mlt), fr(F(c, d_)), t, d(F(c, d_) * t), d(base ** 2 * mlt), d(F(c, d_) * t), d(val)))


def q_sa_square(p, k):
    r = p.rng
    a = r.randint(5, 15)
    if k % 2 == 0:
        p.sa(G + 'set-of-real-numbers', 'Căn bậc hai và bình phương', 'TH', 'Tìm $x$, biết $x^2=%d$ và $x<0$.' % (a * a), str(-a),
             'Có hai số có bình phương bằng $%d$ là $%d$ và $-%d$. Vì $x<0$ nên $x=-%d$.' % (a * a, a, a, a))
    else:
        p.sa(G + 'set-of-real-numbers', 'Căn bậc hai số học', 'TH', 'Tìm $x$, biết $\\sqrt{x}=%d$.' % a, str(a * a),
             '$\\sqrt{x}=%d$ nghĩa là $x\\ge0$ và $x=%d^2=%d$.' % (a, a, a * a))


def q_sa_iso(p, k):
    r = p.rng
    if k % 2 == 0:
        A = 2 * r.randint(15, 50)
        p.sa(G + 'isosceles-perpendicular-bisector', 'Góc của tam giác cân', 'TH',
             'Tam giác $ABC$ cân tại $A$ có $\\widehat A=%d^\\circ$. Tính số đo (độ) của góc $B$.' % A, str((180 - A) // 2),
             'Tam giác cân có hai góc ở đáy bằng nhau: $\\widehat B=\\widehat C=\\dfrac{180^\\circ-%d^\\circ}{2}=%d^\\circ$.' % (A, (180 - A) // 2))
    else:
        B = r.randint(35, 75)
        p.sa(G + 'isosceles-perpendicular-bisector', 'Góc của tam giác cân', 'TH',
             'Tam giác $MNP$ cân tại $M$ có $\\widehat N=%d^\\circ$. Tính số đo (độ) của góc $M$.' % B, str(180 - 2 * B),
             'Tam giác cân tại $M$ nên $\\widehat P=\\widehat N=%d^\\circ$. Do đó $\\widehat M=180^\\circ-2\\cdot%d^\\circ=%d^\\circ$.' % (B, B, 180 - 2 * B))


def q_tl_compute(p, k):
    r = p.rng
    a, b = r.choice([(5, 7), (3, 8), (4, 9), (2, 11), (7, 12), (5, 13)])
    s = r.choice([9, 11, 13, 15])
    u = r.randint(2, s - 2)
    w = s - u
    c = F(r.choice([-3, -1, 1, 2, 5]), r.choice([2, 4]))
    A = F(a, b) + c
    p1, q1 = r.choice([(2, 3), (3, 4), (5, 6), (1, 2)])
    p2, q2 = r.choice([(1, 6), (1, 4), (1, 3), (5, 12)])
    e = F(r.choice([1, 2, 3, 5]), r.choice([2, 3, 4]))
    g = r.choice([-2, -1, 1, 3])
    diff = F(p1, q1) - F(p2, q2)
    B = diff / e + g
    sg = lambda x: ('+' + fr(x)) if x >= 0 else ('-' + fr(-x))
    p.tl(G + 'rational-number-operations', 'Tính hợp lí với số hữu tỉ', ['TH'], '0,75',
         'Tính (hợp lí nếu có thể):\n\na) $\\dfrac{%d}{%d}\\cdot\\dfrac{%d}{%d}+\\dfrac{%d}{%d}\\cdot\\dfrac{%d}{%d}%s$;\n\nb) $\\left(\\dfrac{%d}{%d}-\\dfrac{%d}{%d}\\right):%s%s$.'
         % (a, b, u, s, a, b, w, s, sg(c), p1, q1, p2, q2, fr(e), sg(F(g))),
         'a) $%s$; b) $%s$.' % (fr(A), fr(B)),
         'a) Đặt $\\dfrac{%d}{%d}$ làm thừa số chung: $\\dfrac{%d}{%d}\\cdot\\left(\\dfrac{%d}{%d}+\\dfrac{%d}{%d}\\right)%s=\\dfrac{%d}{%d}\\cdot1%s=%s$.\n\n'
         'b) Tính trong ngoặc trước: $\\dfrac{%d}{%d}-\\dfrac{%d}{%d}=%s$. Chia cho $%s$ là nhân với $%s$: $%s\\cdot%s=%s$. Vậy kết quả là $%s%s=%s$.'
         % (a, b, a, b, u, s, w, s, sg(c), a, b, sg(c), fr(A), p1, q1, p2, q2, fr(diff), fr(e), fr(1 / e), frp(diff), fr(1 / e), fr(diff / e),
            fr(diff / e), sg(F(g)), fr(B)))


def q_tl_find(p, k):
    r = p.rng
    a = F(r.choice([1, 2, 3, 4]), r.choice([3, 5, 7]))
    b = F(r.choice([1, 3, 5]), r.choice([2, 4, 6]))
    x1 = b - a
    c = r.choice([1, 2, -1, 3])
    e = F(r.choice([1, 3, 5]), 4)
    xa, xb = c + e, c - e
    p.tl(G + 'set-of-real-numbers', 'Tìm x có giá trị tuyệt đối', ['TH', 'VD'], '0,75',
         'Tìm $x$, biết:\n\na) $x+%s=%s$;\n\nb) $\\left|x%s\\right|=%s$.' % (fr(a), fr(b), ('-%d' % c) if c > 0 else ('+%d' % -c), fr(e)),
         'a) $x=%s$; b) $x=%s$ hoặc $x=%s$.' % (fr(x1), fr(xa), fr(xb)),
         'a) $x=%s-%s=%s$.\n\n'
         'b) $\\left|x%s\\right|=%s$ khi $x%s=%s$ hoặc $x%s=-%s$.\n\n'
         'Với $x%s=%s$ thì $x=%s$. Với $x%s=-%s$ thì $x=%s$. Vậy $x=%s$ hoặc $x=%s$.'
         % (fr(b), fr(a), fr(x1), ('-%d' % c) if c > 0 else ('+%d' % -c), fr(e), ('-%d' % c) if c > 0 else ('+%d' % -c), fr(e),
            ('-%d' % c) if c > 0 else ('+%d' % -c), fr(e), ('-%d' % c) if c > 0 else ('+%d' % -c), fr(e), fr(xa),
            ('-%d' % c) if c > 0 else ('+%d' % -c), fr(e), fr(xb), fr(xa), fr(xb)))


def q_tl_shop(p, k):
    r = p.rng
    n1, p1 = r.randint(3, 6), r.choice([8500, 9500, 12500, 14000])
    n2, p2 = r.randint(2, 4), r.choice([4500, 6000, 7500, 8000])
    pct = r.choice([5, 10, 20])
    total = n1 * p1 + n2 * p2
    pay = total * (100 - pct) // 100
    while total * (100 - pct) % 100:
        n1 += 1
        total = n1 * p1 + n2 * p2
        pay = total * (100 - pct) // 100
    note = 100000 if pay <= 100000 else 200000
    p.tl(G + 'rational-number-operations', 'Bài toán thực tế với số hữu tỉ', ['VD'], '0,75',
         'Bạn Mai mua $%d$ quyển vở, mỗi quyển giá $%s$ đồng, và $%d$ chiếc bút, mỗi chiếc giá $%s$ đồng. Cửa hàng giảm $%d\\%%$ trên tổng số tiền. Mai đưa người bán tờ $%s$ đồng. Hỏi Mai được trả lại bao nhiêu tiền?'
         % (n1, n(p1), n2, n(p2), pct, n(note)),
         '$%s$ đồng.' % n(note - pay),
         'Tổng số tiền trước khi giảm là $%d\\cdot%s+%d\\cdot%s=%s+%s=%s$ (đồng).\n\n'
         'Số tiền phải trả sau khi giảm $%d\\%%$ là $%s\\cdot\\dfrac{%d}{100}=%s$ (đồng).\n\n'
         'Số tiền được trả lại là $%s-%s=%s$ (đồng).'
         % (n1, n(p1), n2, n(p2), n(n1 * p1), n(n2 * p2), n(total), pct, n(total), 100 - pct, n(pay), n(note), n(pay), n(note - pay)))


PROOFS = [
    ('Cho tam giác $ABC$ cân tại $A$. Gọi $M$ là trung điểm của $BC$.\n\na) Chứng minh $\\triangle ABM=\\triangle ACM$.\n\nb) Chứng minh $AM\\perp BC$.\n\nc) Trên tia đối của tia $MA$ lấy điểm $D$ sao cho $MD=MA$. Chứng minh $AB\\parallel CD$.',
     'a), b), c): xem lời giải.',
     'a) Xét $\\triangle ABM$ và $\\triangle ACM$ có: $AB=AC$ (vì tam giác $ABC$ cân tại $A$), $BM=CM$ (vì $M$ là trung điểm của $BC$), $AM$ là cạnh chung. Do đó $\\triangle ABM=\\triangle ACM$ (c.c.c).\n\n'
     'b) Từ câu a) suy ra $\\widehat{AMB}=\\widehat{AMC}$ (hai góc tương ứng). Mà $\\widehat{AMB}+\\widehat{AMC}=180^\\circ$ (hai góc kề bù) nên $\\widehat{AMB}=90^\\circ$. Vậy $AM\\perp BC$.\n\n'
     'c) Xét $\\triangle MAB$ và $\\triangle MDC$ có: $MA=MD$ (giả thiết), $\\widehat{AMB}=\\widehat{DMC}$ (hai góc đối đỉnh), $MB=MC$. Do đó $\\triangle MAB=\\triangle MDC$ (c.g.c), suy ra $\\widehat{MAB}=\\widehat{MDC}$. Hai góc này ở vị trí so le trong nên $AB\\parallel CD$.',
     'isosceles-perpendicular-bisector'),
    ('Cho góc nhọn $xOy$ và $Ot$ là tia phân giác của góc đó. Lấy điểm $A$ trên tia $Ox$, điểm $B$ trên tia $Oy$ sao cho $OA=OB$. Lấy điểm $M$ trên tia $Ot$ ($M$ khác $O$).\n\na) Chứng minh $\\triangle OAM=\\triangle OBM$.\n\nb) Chứng minh $MA=MB$.\n\nc) Gọi $H$ là giao điểm của $AB$ và $Ot$. Chứng minh $AB\\perp Ot$.',
     'a), b), c): xem lời giải.',
     'a) Xét $\\triangle OAM$ và $\\triangle OBM$ có: $OA=OB$ (giả thiết), $\\widehat{AOM}=\\widehat{BOM}$ (vì $Ot$ là tia phân giác), $OM$ là cạnh chung. Do đó $\\triangle OAM=\\triangle OBM$ (c.g.c).\n\n'
     'b) Từ câu a) suy ra $MA=MB$ (hai cạnh tương ứng).\n\n'
     'c) Xét $\\triangle OAH$ và $\\triangle OBH$ có: $OA=OB$, $\\widehat{AOH}=\\widehat{BOH}$, $OH$ là cạnh chung. Do đó $\\triangle OAH=\\triangle OBH$ (c.g.c), suy ra $\\widehat{OHA}=\\widehat{OHB}$. Hai góc này kề bù nên mỗi góc bằng $90^\\circ$. Vậy $AB\\perp Ot$.',
     'congruence-sas-asa'),
    ('Cho tam giác $ABC$, $M$ là trung điểm của $BC$. Trên tia đối của tia $MA$ lấy điểm $D$ sao cho $MD=MA$.\n\na) Chứng minh $\\triangle MAB=\\triangle MDC$.\n\nb) Chứng minh $AB\\parallel CD$.\n\nc) Chứng minh $AC=BD$ và $AC\\parallel BD$.',
     'a), b), c): xem lời giải.',
     'a) Xét $\\triangle MAB$ và $\\triangle MDC$ có: $MA=MD$ (giả thiết), $\\widehat{AMB}=\\widehat{DMC}$ (hai góc đối đỉnh), $MB=MC$ ($M$ là trung điểm của $BC$). Do đó $\\triangle MAB=\\triangle MDC$ (c.g.c).\n\n'
     'b) Từ câu a) suy ra $\\widehat{MAB}=\\widehat{MDC}$. Hai góc này ở vị trí so le trong nên $AB\\parallel CD$.\n\n'
     'c) Xét $\\triangle MAC$ và $\\triangle MDB$ có: $MA=MD$, $\\widehat{AMC}=\\widehat{DMB}$ (hai góc đối đỉnh), $MC=MB$. Do đó $\\triangle MAC=\\triangle MDB$ (c.g.c), suy ra $AC=BD$ và $\\widehat{MAC}=\\widehat{MDB}$. Hai góc này ở vị trí so le trong nên $AC\\parallel BD$.',
     'congruence-sas-asa'),
    ('Cho tam giác $ABC$ vuông tại $A$. Tia phân giác của góc $B$ cắt $AC$ tại $D$. Kẻ $DE$ vuông góc với $BC$ ($E$ thuộc $BC$).\n\na) Chứng minh $\\triangle ABD=\\triangle EBD$.\n\nb) Chứng minh $DA=DE$ và $BA=BE$.\n\nc) Chứng minh $BD$ là đường trung trực của đoạn thẳng $AE$.',
     'a), b), c): xem lời giải.',
     'a) Xét hai tam giác vuông $ABD$ (vuông tại $A$) và $EBD$ (vuông tại $E$) có: $BD$ là cạnh huyền chung, $\\widehat{ABD}=\\widehat{EBD}$ (vì $BD$ là tia phân giác của góc $B$). Do đó $\\triangle ABD=\\triangle EBD$ (cạnh huyền – góc nhọn).\n\n'
     'b) Từ câu a) suy ra $DA=DE$ và $BA=BE$ (các cạnh tương ứng).\n\n'
     'c) Vì $BA=BE$ nên $B$ cách đều hai đầu đoạn thẳng $AE$, do đó $B$ nằm trên đường trung trực của $AE$. Vì $DA=DE$ nên $D$ cũng nằm trên đường trung trực của $AE$. Hai điểm $B$, $D$ phân biệt nên $BD$ là đường trung trực của đoạn thẳng $AE$.',
     'right-triangle-congruence'),
    ('Cho tam giác $ABC$ cân tại $A$. Kẻ $BH$ vuông góc với $AC$ ($H$ thuộc $AC$) và $CK$ vuông góc với $AB$ ($K$ thuộc $AB$).\n\na) Chứng minh $\\triangle ABH=\\triangle ACK$.\n\nb) Chứng minh $BK=CH$.\n\nc) Chứng minh $KH\\parallel BC$.',
     'a), b), c): xem lời giải.',
     'a) Xét hai tam giác vuông $ABH$ (vuông tại $H$) và $ACK$ (vuông tại $K$) có: $AB=AC$ (tam giác $ABC$ cân tại $A$), $\\widehat A$ là góc chung. Do đó $\\triangle ABH=\\triangle ACK$ (cạnh huyền – góc nhọn).\n\n'
     'b) Từ câu a) suy ra $AH=AK$. Mà $AB=AC$ nên $AB-AK=AC-AH$, tức là $BK=CH$.\n\n'
     'c) Vì $AK=AH$ nên tam giác $AKH$ cân tại $A$, do đó $\\widehat{AKH}=\\dfrac{180^\\circ-\\widehat A}{2}$. Tam giác $ABC$ cân tại $A$ nên $\\widehat{ABC}=\\dfrac{180^\\circ-\\widehat A}{2}$. Suy ra $\\widehat{AKH}=\\widehat{ABC}$. Hai góc này ở vị trí đồng vị nên $KH\\parallel BC$.',
     'isosceles-perpendicular-bisector'),
]


def q_tl_proof(p, k):
    r = p.rng
    j = k % (len(PROOFS) + 4)
    if j < len(PROOFS):
        q, a, s, lesson = PROOFS[j]
        p.tl(G + lesson, 'Chứng minh hai tam giác bằng nhau', ['TH', 'VD', 'VD'], '1,25', q, a, s)
        return
    j -= len(PROOFS)
    if j == 0:
        c = 2 * r.randint(25, 60)
        q = ('Cho đoạn thẳng $AB$ và $M$ là trung điểm của $AB$. Trên đường thẳng vuông góc với $AB$ tại $M$ lấy điểm $C$ ($C$ khác $M$).\n\n'
             'a) Chứng minh $\\triangle AMC=\\triangle BMC$.\n\nb) Chứng minh $CA=CB$ và $CM$ là tia phân giác của góc $ACB$.\n\nc) Biết $\\widehat{ACB}=%d^\\circ$. Tính số đo góc $CAB$.' % c)
        s = ('a) Xét hai tam giác vuông $AMC$ và $BMC$ (vuông tại $M$) có: $MA=MB$ ($M$ là trung điểm của $AB$), $MC$ là cạnh chung. Do đó $\\triangle AMC=\\triangle BMC$ (hai cạnh góc vuông).\n\n'
             'b) Từ câu a) suy ra $CA=CB$ (hai cạnh tương ứng) và $\\widehat{ACM}=\\widehat{BCM}$ (hai góc tương ứng). Tia $CM$ nằm giữa hai tia $CA$, $CB$ nên $CM$ là tia phân giác của góc $ACB$.\n\n'
             'c) Vì $CA=CB$ nên tam giác $CAB$ cân tại $C$, do đó $\\widehat{CAB}=\\widehat{CBA}=\\dfrac{180^\\circ-%d^\\circ}{2}=%d^\\circ$.' % (c, (180 - c) // 2))
        p.tl(G + 'isosceles-perpendicular-bisector', 'Đường trung trực và tam giác cân', ['TH', 'VD', 'VD'], '1,25', q,
             'a), b): xem lời giải; c) $\\widehat{CAB}=%d^\\circ$.' % ((180 - c) // 2), s)
    elif j == 1:
        b = r.randint(35, 65)
        q = ('Cho tam giác $ABC$ vuông tại $A$ có $\\widehat B=%d^\\circ$. Tia phân giác của góc $B$ cắt $AC$ tại $E$. Trên cạnh $BC$ lấy điểm $D$ sao cho $BD=BA$.\n\n'
             'a) Tính số đo góc $C$.\n\nb) Chứng minh $\\triangle ABE=\\triangle DBE$.\n\nc) Chứng minh $ED\\perp BC$.' % b)
        s = ('a) Trong tam giác vuông $ABC$, hai góc nhọn phụ nhau nên $\\widehat C=90^\\circ-%d^\\circ=%d^\\circ$.\n\n'
             'b) Xét $\\triangle ABE$ và $\\triangle DBE$ có: $BA=BD$ (giả thiết), $\\widehat{ABE}=\\widehat{DBE}$ (vì $BE$ là tia phân giác của góc $B$), $BE$ là cạnh chung. Do đó $\\triangle ABE=\\triangle DBE$ (c.g.c).\n\n'
             'c) Từ câu b) suy ra $\\widehat{BDE}=\\widehat{BAE}=90^\\circ$ (hai góc tương ứng). Vậy $ED\\perp BC$.' % (b, 90 - b))
        p.tl(G + 'congruence-sas-asa', 'Chứng minh hai tam giác bằng nhau', ['TH', 'VD', 'VD'], '1,25', q,
             'a) $\\widehat C=%d^\\circ$; b), c): xem lời giải.' % (90 - b), s)
    elif j == 2:
        a = 2 * r.randint(15, 45)
        q = ('Cho tam giác $ABC$ cân tại $A$ có $\\widehat A=%d^\\circ$. Trên tia đối của tia $BC$ lấy điểm $D$, trên tia đối của tia $CB$ lấy điểm $E$ sao cho $BD=CE$.\n\n'
             'a) Tính số đo góc $ABC$.\n\nb) Chứng minh $\\triangle ABD=\\triangle ACE$.\n\nc) Chứng minh tam giác $ADE$ cân.' % a)
        s = ('a) Tam giác $ABC$ cân tại $A$ nên $\\widehat{ABC}=\\widehat{ACB}=\\dfrac{180^\\circ-%d^\\circ}{2}=%d^\\circ$.\n\n'
             'b) Ta có $\\widehat{ABD}=180^\\circ-\\widehat{ABC}$ và $\\widehat{ACE}=180^\\circ-\\widehat{ACB}$ (các góc kề bù), mà $\\widehat{ABC}=\\widehat{ACB}$ nên $\\widehat{ABD}=\\widehat{ACE}$. '
             'Xét $\\triangle ABD$ và $\\triangle ACE$ có: $AB=AC$, $\\widehat{ABD}=\\widehat{ACE}$, $BD=CE$. Do đó $\\triangle ABD=\\triangle ACE$ (c.g.c).\n\n'
             'c) Từ câu b) suy ra $AD=AE$ (hai cạnh tương ứng). Vậy tam giác $ADE$ cân tại $A$.' % (a, (180 - a) // 2))
        p.tl(G + 'isosceles-perpendicular-bisector', 'Tam giác cân và tam giác bằng nhau', ['TH', 'VD', 'VD'], '1,25', q,
             'a) $\\widehat{ABC}=%d^\\circ$; b), c): xem lời giải.' % ((180 - a) // 2), s)
    else:
        q = ('Cho góc nhọn $xOy$. Trên tia $Ox$ lấy hai điểm $A$, $B$ sao cho $OA<OB$. Trên tia $Oy$ lấy hai điểm $C$, $D$ sao cho $OC=OA$, $OD=OB$.\n\n'
             'a) Chứng minh $\\triangle OAD=\\triangle OCB$.\n\nb) Chứng minh $AD=CB$.\n\nc) Gọi $I$ là giao điểm của $AD$ và $BC$. Chứng minh $\\triangle IAB=\\triangle ICD$.')
        s = ('a) Xét $\\triangle OAD$ và $\\triangle OCB$ có: $OA=OC$, $\\widehat O$ là góc chung, $OD=OB$. Do đó $\\triangle OAD=\\triangle OCB$ (c.g.c).\n\n'
             'b) Từ câu a) suy ra $AD=CB$ (hai cạnh tương ứng).\n\n'
             'c) Từ câu a) suy ra $\\widehat{OBC}=\\widehat{ODA}$ và $\\widehat{OAD}=\\widehat{OCB}$. Do đó $\\widehat{IAB}=180^\\circ-\\widehat{OAD}=180^\\circ-\\widehat{OCB}=\\widehat{ICD}$ (các góc kề bù). '
             'Lại có $AB=OB-OA=OD-OC=CD$. Xét $\\triangle IAB$ và $\\triangle ICD$ có: $\\widehat{IAB}=\\widehat{ICD}$, $AB=CD$, $\\widehat{IBA}=\\widehat{IDC}$. Do đó $\\triangle IAB=\\triangle ICD$ (g.c.g).')
        p.tl(G + 'congruence-sas-asa', 'Chứng minh hai tam giác bằng nhau', ['TH', 'VD', 'VD'], '1,25', q, 'a), b), c): xem lời giải.', s)


def q_tl_hard(p, k):
    r = p.rng
    if k % 2 == 0:
        a, b, e1, e2 = r.choice([(2, 3, 3, 2), (5, 3, 3, 5), (3, 2, 2, 3), (2, 5, 7, 3)])
        kk = r.choice([100, 150, 200])
        big1, big2 = a ** e1, b ** e2
        res = '<' if big1 < big2 else '>'
        p.tl(G + 'powers-of-rational-numbers', 'So sánh hai lũy thừa', ['VDC'], '0,5',
             'So sánh $%d^{%d}$ và $%d^{%d}$.' % (a, e1 * kk, b, e2 * kk),
             '$%d^{%d}%s%d^{%d}$.' % (a, e1 * kk, res, b, e2 * kk),
             'Đưa hai lũy thừa về cùng số mũ $%d$: $%d^{%d}=\\left(%d^{%d}\\right)^{%d}=%s^{%d}$ và $%d^{%d}=\\left(%d^{%d}\\right)^{%d}=%s^{%d}$.\n\n'
             'Vì $%s%s%s$ nên $%s^{%d}%s%s^{%d}$. Vậy $%d^{%d}%s%d^{%d}$.'
             % (kk, a, e1 * kk, a, e1, kk, n(big1), kk, b, e2 * kk, b, e2, kk, n(big2), kk, n(big1), res, n(big2), n(big1), kk, res, n(big2), kk,
                a, e1 * kk, res, b, e2 * kk))
    else:
        N = r.choice([9, 19, 49, 99, 29])
        p.tl(G + 'rational-number-operations', 'Tính tổng có quy luật', ['VDC'], '0,5',
             'Tính $S=\\dfrac{1}{1\\cdot2}+\\dfrac{1}{2\\cdot3}+\\dfrac{1}{3\\cdot4}+\\dots+\\dfrac{1}{%d\\cdot%d}$.' % (N, N + 1),
             '$S=%s$.' % fr(F(N, N + 1)),
             'Để ý $\\dfrac{1}{k(k+1)}=\\dfrac{1}{k}-\\dfrac{1}{k+1}$ với mọi số tự nhiên $k\\ge1$. Do đó\n\n'
             '$S=\\left(1-\\dfrac12\\right)+\\left(\\dfrac12-\\dfrac13\\right)+\\dots+\\left(\\dfrac{1}{%d}-\\dfrac{1}{%d}\\right)=1-\\dfrac{1}{%d}=%s$.'
             % (N, N + 1, N + 1, fr(F(N, N + 1))))


SLOTS = [q_rational, q_power, q_sqrt, q_irrational, q_angles, q_parallel, q_triangle_sum, q_congruent,
         q_tf_data, q_tf_equation,
         q_sa_rational, q_sa_square, 'q_sa_parallel', q_sa_iso,
         q_tl_compute, q_tl_find, q_tl_shop, q_tl_proof, q_tl_hard]
INFO = dict(grade=7, minutes=90,
            topics='số hữu tỉ, số thực, góc và đường thẳng song song, tam giác bằng nhau, thu thập và biểu diễn dữ liệu',
            scale='Phần I 2 điểm (0,25 điểm/câu), Phần II 2 điểm, Phần III 2 điểm (0,5 điểm/câu), Phần IV 4 điểm (điểm ghi đầu mỗi bài).')


def q_sa_parallel(p, k):
    r = p.rng
    if k % 2 == 0:
        a = r.randint(40, 80)
        p.sa(G + 'identifying-parallel-lines', 'Tính chất hai đường thẳng song song', 'VD',
             'Cho $a\\parallel b$. Đường thẳng $c$ cắt $a$ và $b$, tạo thành hai góc trong cùng phía, trong đó một góc bằng $%d^\\circ$. Tính số đo (độ) của góc còn lại.' % a,
             str(180 - a),
             'Hai góc trong cùng phía tạo bởi một đường thẳng cắt hai đường thẳng song song thì bù nhau. Góc còn lại bằng $180^\\circ-%d^\\circ=%d^\\circ$.' % (a, 180 - a))
    else:
        x = r.randint(15, 40)
        pp = r.randint(5, 20)
        q = x - pp
        p.sa(G + 'identifying-parallel-lines', 'Tính chất hai đường thẳng song song', 'VD',
             'Cho $a\\parallel b$. Đường thẳng $c$ cắt $a$ và $b$ tạo thành hai góc so le trong có số đo là $(2x+%d)^\\circ$ và $(3x-%d)^\\circ$. Tìm $x$.' % (q, pp),
             str(x),
             'Hai góc so le trong tạo bởi một đường thẳng cắt hai đường thẳng song song thì bằng nhau: $2x+%d=3x-%d$, suy ra $x=%d+%d=%d$. Khi đó mỗi góc bằng $%d^\\circ$.'
             % (q, pp, q, pp, x, 2 * x + q))


SLOTS = [globals()[f] if isinstance(f, str) else f for f in SLOTS]
