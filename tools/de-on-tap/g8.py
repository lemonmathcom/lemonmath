"""Toán 8, kiểm tra học kì 1 (KNTT, chương 1–5): 8 câu nhiều lựa chọn, 2 câu đúng sai, 4 câu trả lời ngắn, 4 bài tự luận.
Thang điểm: I 2 điểm, II 2 điểm, III 2 điểm, IV 4 điểm (1,0 + 1,0 + 1,5 + 0,5). Không dùng định lí Pythagore (học kì 2)."""
from common import *

G = 'g8/'


def mono(c, a, b):
    """c x^a y^b"""
    s = '' if c == 1 else ('-' if c == -1 else str(c))
    s += 'x' + ('^{%d}' % a if a > 1 else '') if a else ''
    s += 'y' + ('^{%d}' % b if b > 1 else '') if b else ''
    return s


def q_monomial(p, k):
    r = p.rng
    a, b = r.sample([1, 2, 3, 4], 2)
    c = r.choice([2, 3, 5, -4, 7])
    if k % 2 == 0:
        c2 = r.choice([-1, 6, -2, 9])
        p.mc(G + 'monomials', 'Đơn thức đồng dạng', 'NB', 'Đơn thức nào sau đây đồng dạng với đơn thức $%s$?' % mono(c, a, b),
             m(mono(c2, a, b)), [m(mono(c, b, a)), m(mono(c, a, b + 1)), m(mono(c, a, 0))],
             'Hai đơn thức đồng dạng là hai đơn thức có hệ số khác $0$ và có cùng phần biến. Phần biến của $%s$ là $%s$, nên $%s$ đồng dạng với nó.'
             % (mono(c, a, b), mono(1, a, b), mono(c2, a, b)))
    else:
        z = r.randint(1, 3)
        s = mono(c, a, b) + 'z' + ('^{%d}' % z if z > 1 else '')
        p.mc(G + 'monomials', 'Bậc của đơn thức', 'NB', 'Bậc của đơn thức $%s$ là' % s,
             m(str(a + b + z)), [m(str(x)) for x in (a + b, a * b * z, abs(c), a + b + z + 1, a + b + z - 1)],
             'Bậc của đơn thức có hệ số khác $0$ là tổng số mũ của tất cả các biến: $%d+%d+%d=%d$. Hệ số $%d$ không ảnh hưởng tới bậc.' % (a, b, z, a + b + z, c))


def q_poly(p, k):
    r = p.rng
    if k % 2 == 0:
        a, b = r.randint(2, 4), r.randint(1, 3)
        c, d_ = r.randint(1, 2), r.randint(1, 2)
        cst = r.randint(2, 9)
        deg = max(a + b, c + d_)
        poly = mono(1, a, b) + '-' + mono(r.randint(2, 6), c, d_) + '+%d' % cst if c + d_ < a + b else mono(1, a, b) + '+%d' % cst
        p.mc(G + 'polynomials-several-variables', 'Bậc của đa thức', 'NB', 'Bậc của đa thức $%s$ là' % poly,
             m(str(a + b)), [m(str(a)), m(str(a * b) if a * b != a + b else str(a + b + 1)), m(str(a + b + 1) if a * b != a + b + 1 else str(a + b + 2))],
             'Bậc của đa thức là bậc của hạng tử có bậc cao nhất trong dạng thu gọn. Hạng tử $%s$ có bậc $%d+%d=%d$, cao nhất trong các hạng tử.' % (mono(1, a, b), a, b, a + b))
    else:
        a, b, c, d_ = r.randint(2, 7), r.randint(2, 7), r.randint(1, 6), r.randint(1, 6)
        while a == c:
            c += 1
        rx, ry = a - c, b + d_
        res = lambda u, v: ('%sx^2y' % ('' if u == 1 else '-' if u == -1 else u)) + ('+%dxy' % v)
        p.mc(G + 'polynomials-several-variables', 'Cộng, trừ đa thức', 'TH',
             'Thu gọn $(%dx^2y+%dxy)-(%dx^2y-%dxy)$ ta được' % (a, b, c, d_),
             m(res(rx, ry)), [m(res(rx, b - d_) if b != d_ else res(rx, ry + 1)), m(res(a + c, ry)), m(res(a + c, b - d_) if b != d_ else res(a + c, ry + 2))],
             'Bỏ dấu ngoặc có dấu trừ đằng trước thì đổi dấu các hạng tử trong ngoặc: $%dx^2y+%dxy-%dx^2y+%dxy$. Cộng các hạng tử đồng dạng: $(%d-%d)x^2y+(%d+%d)xy=%s$.'
             % (a, b, c, d_, a, c, b, d_, res(rx, ry)))


def q_square(p, k):
    r = p.rng
    a = r.randint(2, 9)
    if k % 2 == 0:
        sgn = r.choice([1, -1])
        s = '+' if sgn > 0 else '-'
        p.mc(G + 'squares-identities', 'Bình phương của một tổng, một hiệu', 'NB', 'Khai triển $(x%s%d)^2$ ta được' % (s, a),
             m('x^2%s%dx+%d' % (s, 2 * a, a * a)), [m('x^2%s%d' % (s, a * a)), m('x^2%s%dx+%d' % (s, a, a * a)), m('x^2%s%dx-%d' % (s, 2 * a, a * a))],
             'Áp dụng hằng đẳng thức $(A%sB)^2=A^2%s2AB+B^2$ với $A=x$, $B=%d$: $(x%s%d)^2=x^2%s2\\cdot x\\cdot%d+%d^2=x^2%s%dx+%d$.'
             % (s, s, a, s, a, s, a, a, s, 2 * a, a * a))
    else:
        c = r.randint(2, 4)
        p.mc(G + 'squares-identities', 'Hiệu hai bình phương', 'NB', 'Đa thức $%dx^2-%d$ viết thành tích là' % (c * c, a * a),
             m('(%dx-%d)(%dx+%d)' % (c, a, c, a)), [m('(%dx-%d)^2' % (c, a)), m('(%dx-%d)(%dx+%d)' % (c * c, a, c * c, a)), m('(%dx+%d)^2' % (c, a))],
             'Ta có $%dx^2=(%dx)^2$ và $%d=%d^2$. Áp dụng hằng đẳng thức $A^2-B^2=(A-B)(A+B)$: $%dx^2-%d=(%dx-%d)(%dx+%d)$.'
             % (c * c, c, a * a, a, c * c, a * a, c, a, c, a))


def q_cube(p, k):
    r = p.rng
    a = r.choice([2, 3, 4, 5])
    if k % 2 == 0:
        sgn = r.choice([1, -1])
        s, t = ('+', '-') if sgn > 0 else ('-', '+')
        p.mc(G + 'cubes-of-sums-differences', 'Tổng và hiệu hai lập phương', 'TH', 'Đa thức $x^3%s%d$ được viết thành tích là' % (s, a ** 3),
             m('(x%s%d)(x^2%s%dx+%d)' % (s, a, t, a, a * a)), [m('(x%s%d)(x^2%s%dx+%d)' % (s, a, s, a, a * a)), m('(x%s%d)^3' % (s, a)), m('(x%s%d)(x^2%s%dx+%d)' % (s, a, t, 2 * a, a * a))],
             'Ta có $%d=%d^3$. Áp dụng hằng đẳng thức $A^3%sB^3=(A%sB)(A^2%sAB+B^2)$: $x^3%s%d=(x%s%d)(x^2%s%dx+%d)$.'
             % (a ** 3, a, s, s, t, s, a ** 3, s, a, t, a, a * a))
    else:
        p.mc(G + 'cubes-of-sums-differences', 'Lập phương của một tổng', 'TH', 'Hệ số của $x$ trong khai triển $(x+%d)^3$ là' % a,
             m(str(3 * a * a)), [m(str(x)) for x in (3 * a, a ** 3, a * a, 2 * a * a, 6 * a, 3 * a * a + 3 * a, a ** 3 + 3 * a)],
             'Ta có $(x+%d)^3=x^3+3\\cdot x^2\\cdot%d+3\\cdot x\\cdot%d^2+%d^3=x^3+%dx^2+%dx+%d$. Hệ số của $x$ là $%d$.'
             % (a, a, a, a, 3 * a, 3 * a * a, a ** 3, 3 * a * a))


def q_quad_angles(p, k):
    r = p.rng
    if k % 2 == 0:
        A, B, C = r.randint(70, 110), r.randint(60, 100), r.randint(80, 120)
        D = 360 - A - B - C
        p.mc(G + 'quadrilaterals', 'Tổng các góc của tứ giác', 'NB',
             'Tứ giác $ABCD$ có $\\widehat A=%d^\\circ$, $\\widehat B=%d^\\circ$, $\\widehat C=%d^\\circ$. Số đo góc $D$ là' % (A, B, C),
             m('%d^\\circ' % D), [m('%d^\\circ' % (180 - (A + B + C) % 180 if (180 - (A + B + C) % 180) != D else D + 10)), m('%d^\\circ' % (D + 20)), m('%d^\\circ' % (D - 20))],
             'Tổng bốn góc của một tứ giác bằng $360^\\circ$, nên $\\widehat D=360^\\circ-%d^\\circ-%d^\\circ-%d^\\circ=%d^\\circ$.' % (A, B, C, D))
    else:
        ratio = r.choice([(1, 2, 3, 4), (2, 3, 3, 4), (1, 1, 2, 2), (3, 4, 5, 6)])
        u = 360 // sum(ratio)
        p.mc(G + 'quadrilaterals', 'Tổng các góc của tứ giác', 'TH',
             'Tứ giác $ABCD$ có $\\widehat A:\\widehat B:\\widehat C:\\widehat D=%s$. Số đo góc $D$ là' % ':'.join(map(str, ratio)),
             m('%d^\\circ' % (ratio[3] * u)), [m('%d^\\circ' % x) for x in (ratio[3] * 180 // sum(ratio), ratio[0] * u, 90, ratio[3] * u + 30, ratio[3] * u - 30)],
             'Tổng bốn góc bằng $360^\\circ$ ứng với $%s=%d$ phần, mỗi phần bằng $360^\\circ:%d=%d^\\circ$. Do đó $\\widehat D=%d\\cdot%d^\\circ=%d^\\circ$.'
             % ('+'.join(map(str, ratio)), sum(ratio), sum(ratio), u, ratio[3], u, ratio[3] * u))


SIGNS = [
    ('Hình bình hành có thêm điều kiện nào sau đây thì là hình chữ nhật?', 'Có một góc vuông',
     ['Có hai cạnh kề bằng nhau', 'Có hai đường chéo vuông góc', 'Có một đường chéo là tia phân giác của một góc'],
     'Hình bình hành có một góc vuông là hình chữ nhật. Các điều kiện còn lại cho ta hình thoi.', 'rectangles'),
    ('Hình bình hành có thêm điều kiện nào sau đây thì là hình thoi?', 'Có hai đường chéo vuông góc với nhau',
     ['Có một góc vuông', 'Có hai đường chéo bằng nhau', 'Có hai cạnh đối song song'],
     'Hình bình hành có hai đường chéo vuông góc với nhau là hình thoi. Hình bình hành có một góc vuông hoặc hai đường chéo bằng nhau là hình chữ nhật.', 'rhombuses-and-squares'),
    ('Hình chữ nhật có thêm điều kiện nào sau đây thì là hình vuông?', 'Có hai cạnh kề bằng nhau',
     ['Có hai đường chéo bằng nhau', 'Có bốn góc vuông', 'Có hai cạnh đối bằng nhau'],
     'Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông. Các tính chất còn lại hình chữ nhật nào cũng có.', 'rhombuses-and-squares'),
    ('Tứ giác nào sau đây chắc chắn là hình bình hành?', 'Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường',
     ['Tứ giác có hai đường chéo bằng nhau', 'Tứ giác có hai đường chéo vuông góc', 'Tứ giác có hai cạnh đối song song'],
     'Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường là hình bình hành. Tứ giác chỉ có hai cạnh đối song song là hình thang, chưa chắc là hình bình hành.', 'parallelograms'),
    ('Hình thang có thêm điều kiện nào sau đây thì là hình thang cân?', 'Có hai đường chéo bằng nhau',
     ['Có hai cạnh bên song song', 'Có hai đường chéo vuông góc', 'Có một góc vuông'],
     'Hình thang có hai đường chéo bằng nhau là hình thang cân. Hình thang có hai cạnh bên song song là hình bình hành, có một góc vuông là hình thang vuông.', 'isosceles-trapeziums'),
]


SIGNS += [
    ('Hình thoi có thêm điều kiện nào sau đây thì là hình vuông?', 'Có một góc vuông',
     ['Có hai cạnh kề bằng nhau', 'Có hai đường chéo vuông góc', 'Có các cạnh đối song song'],
     'Hình thoi có một góc vuông là hình vuông. Các tính chất còn lại hình thoi nào cũng có.', 'rhombuses-and-squares'),
    ('Tứ giác có các cặp cạnh đối song song chắc chắn là hình nào sau đây?', 'Hình bình hành',
     ['Hình chữ nhật', 'Hình thoi', 'Hình vuông'],
     'Tứ giác có các cặp cạnh đối song song là hình bình hành. Hình bình hành đó chưa chắc có góc vuông hay bốn cạnh bằng nhau, nên chưa chắc là hình chữ nhật, hình thoi hay hình vuông.', 'parallelograms'),
    ('Hình bình hành có hai đường chéo bằng nhau chắc chắn là hình nào sau đây?', 'Hình chữ nhật',
     ['Hình thoi', 'Hình vuông', 'Hình thang vuông'],
     'Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật. Hình chữ nhật đó chưa chắc có hai cạnh kề bằng nhau nên chưa chắc là hình vuông.', 'rectangles'),
    ('Tứ giác có hai đường chéo bằng nhau và cắt nhau tại trung điểm của mỗi đường chắc chắn là hình nào sau đây?', 'Hình chữ nhật',
     ['Hình thoi', 'Hình vuông', 'Hình thang vuông'],
     'Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường là hình bình hành. Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật.', 'rectangles'),
]


def q_signs(p, k):
    q, right, wrong, why, lesson = SIGNS[k % len(SIGNS)]
    p.mc(G + lesson, 'Dấu hiệu nhận biết các tứ giác đặc biệt', 'TH', q, right, wrong, why)


def q_midline(p, k):
    r = p.rng
    if k % 2 == 0:
        bc = r.choice([8, 10, 12, 14, 18, 22, 9, 15])
        p.mc(G + 'triangle-midline', 'Tính chất đường trung bình của tam giác', 'TH',
             'Cho tam giác $ABC$ có $M$, $N$ lần lượt là trung điểm của $AB$ và $AC$. Biết $BC=%d\\text{ cm}$. Độ dài $MN$ là' % bc,
             m(d(F(bc, 2)) + '\\text{ cm}'), [m('%d\\text{ cm}' % (2 * bc)), m('%d\\text{ cm}' % bc), m(d(F(bc, 4)) + '\\text{ cm}')],
             '$MN$ là đường trung bình của tam giác $ABC$ nên $MN\\parallel BC$ và $MN=\\dfrac{BC}{2}=\\dfrac{%d}{2}=%s\\text{ (cm)}$.' % (bc, d(F(bc, 2))))
    else:
        mn = r.choice([4, 5, 6, 7, 9, 11])
        p.mc(G + 'triangle-midline', 'Tính chất đường trung bình của tam giác', 'TH',
             'Hai bờ ao ở hai đầu $B$ và $C$. Người ta chọn điểm $A$ ở ngoài ao, lấy $M$, $N$ lần lượt là trung điểm của $AB$, $AC$ và đo được $MN=%d$ m. Khoảng cách $BC$ là' % mn,
             m('%d\\text{ m}' % (2 * mn)), [m(d(F(mn, 2)) + '\\text{ m}'), m('%d\\text{ m}' % mn), m('%d\\text{ m}' % (4 * mn))],
             '$MN$ là đường trung bình của tam giác $ABC$ nên $MN=\\dfrac{BC}{2}$, suy ra $BC=2\\cdot MN=2\\cdot%d=%d$ (m).' % (mn, 2 * mn))


def q_bisector(p, k):
    r = p.rng
    ab, ac = r.choice([(6, 9), (4, 6), (8, 12), (5, 10), (6, 10), (9, 12)])
    g = gcd(ab, ac)
    sizes = [(ab + ac) // g * u for u in (1, 2) if abs(ab - ac) < (ab + ac) // g * u < ab + ac]
    bc = r.choice(sizes)
    db = F(bc * ab, ab + ac)
    dc = bc - db
    p.mc(G + 'angle-bisector-theorem', 'Tính chất đường phân giác của tam giác', 'TH',
         'Tam giác $ABC$ có $AB=%d\\text{ cm}$, $AC=%d\\text{ cm}$, $BC=%d\\text{ cm}$ và $AD$ là đường phân giác của góc $A$ ($D$ thuộc $BC$). Độ dài $DB$ là' % (ab, ac, bc),
         m(d(db) + '\\text{ cm}'), [m(d(x) + '\\text{ cm}') for x in (dc, F(bc, 2), db * 2, db + 1, dc + 1, bc - 1)],
         'Theo tính chất đường phân giác: $\\dfrac{DB}{DC}=\\dfrac{AB}{AC}=\\dfrac{%d}{%d}$. Suy ra $\\dfrac{DB}{%d}=\\dfrac{DC}{%d}=\\dfrac{DB+DC}{%d+%d}=\\dfrac{%d}{%d}$. Do đó $DB=%d\\cdot\\dfrac{%d}{%d}=%s\\text{ (cm)}$.'
         % (ab, ac, ab, ac, ab, ac, bc, ab + ac, ab, bc, ab + ac, d(db)))


def q_tf_identity(p, k):
    r = p.rng
    a, b = r.sample(range(1, 7), 2)
    xv = r.choice([-2, -1, 2, 3])
    A_val = 2 * b * xv - a * a - b * b
    t2, t3, t4 = mix(r, 3, [True])
    p.tf(G + 'squares-identities', 'Rút gọn biểu thức bằng hằng đẳng thức', 'Cho biểu thức $A=(x+%d)(x-%d)-(x-%d)^2$.' % (a, a, b),
         [('$(x+%d)(x-%d)=x^2-%d$.' % (a, a, a * a), True, 'Áp dụng hằng đẳng thức $(A+B)(A-B)=A^2-B^2$.', 'NB'),
          ('$(x-%d)^2=x^2%s%dx+%d$.' % (b, '-' if t2 else '+', 2 * b, b * b), t2,
           'Áp dụng hằng đẳng thức $(A-B)^2=A^2-2AB+B^2$: $(x-%d)^2=x^2-%dx+%d$.' % (b, 2 * b, b * b), 'NB'),
          ('Rút gọn được $A=%dx-%d$.' % (2 * b, a * a + b * b if t3 else abs(a * a - b * b) + (0 if a * a - b * b != 0 else 1)), t3,
           '$A=x^2-%d-(x^2-%dx+%d)=x^2-%d-x^2+%dx-%d=%dx-%d$.' % (a * a, 2 * b, b * b, a * a, 2 * b, b * b, 2 * b, a * a + b * b), 'TH'),
          ('Giá trị của $A$ tại $x=%d$ là $%d$.' % (xv, A_val if t4 else A_val + 2 * b), t4,
           'Thay $x=%d$ vào $A=%dx-%d$: $A=%d\\cdot%s-%d=%d$.' % (xv, 2 * b, a * a + b * b, 2 * b, par(xv), a * a + b * b, A_val), 'TH')])


def q_tf_quad(p, k):
    r = p.rng
    if k % 2 == 0:
        ac, bd = r.choice([(8, 6), (10, 24), (12, 16), (6, 6), (14, 10), (16, 12)])
        S = ac * bd // 2
        sq = ac == bd
        t2, t3 = mix(r, 2, [True, sq])
        p.tf(G + 'rhombuses-and-squares', 'Tính chất hình thoi',
             'Cho hình thoi $ABCD$ có hai đường chéo cắt nhau tại $O$, biết $AC=%d\\text{ cm}$ và $BD=%d\\text{ cm}$.' % (ac, bd),
             [('$AC\\perp BD$.', True, 'Hai đường chéo của hình thoi vuông góc với nhau.', 'NB'),
              ('$OA=%s\\text{ cm}$.' % (n(ac // 2) if t2 else n(ac)), t2, 'Hai đường chéo của hình thoi cắt nhau tại trung điểm của mỗi đường nên $OA=\\dfrac{AC}{2}=%d\\text{ cm}$.' % (ac // 2), 'TH'),
              ('Diện tích hình thoi là $%s\\text{ cm}^2$.' % (n(S) if t3 else n(2 * S)), t3, 'Diện tích hình thoi bằng nửa tích hai đường chéo: $\\dfrac{%d\\cdot%d}{2}=%d\\ (\\text{cm}^2)$.' % (ac, bd, S), 'TH'),
              ('$ABCD$ là hình vuông.', sq if True else None,
               ('Hình thoi có hai đường chéo bằng nhau là hình vuông. Ở đây $AC=BD$ nên $ABCD$ là hình vuông.' if sq else
                'Hình thoi là hình vuông khi hai đường chéo bằng nhau. Ở đây $AC\\ne BD$ nên $ABCD$ không phải là hình vuông.'), 'VD')])
    else:
        A = r.randint(55, 80)
        ab, ad = r.randint(5, 12), r.randint(4, 9)
        t1, t2, t3 = mix(r, 3, [True])
        p.tf(G + 'parallelograms', 'Tính chất hình bình hành',
             'Cho hình bình hành $ABCD$ có $\\widehat A=%d^\\circ$, $AB=%d\\text{ cm}$, $AD=%d\\text{ cm}$. Gọi $O$ là giao điểm của hai đường chéo.' % (A, ab, ad),
             [('$\\widehat C=%d^\\circ$.' % (A if t1 else 180 - A), t1, 'Trong hình bình hành, các góc đối bằng nhau nên $\\widehat C=\\widehat A=%d^\\circ$.' % A, 'NB'),
              ('$\\widehat B=%d^\\circ$.' % (180 - A if t2 else A), t2, 'Hai góc kề một cạnh của hình bình hành bù nhau nên $\\widehat B=180^\\circ-%d^\\circ=%d^\\circ$.' % (A, 180 - A), 'TH'),
              ('Chu vi hình bình hành là $%d\\text{ cm}$.' % (2 * (ab + ad) if t3 else ab + ad), t3, 'Các cạnh đối bằng nhau nên chu vi là $2\\cdot(%d+%d)=%d\\text{ (cm)}$.' % (ab, ad, 2 * (ab + ad)), 'TH'),
              ('$O$ là trung điểm của $AC$ và của $BD$.', True, 'Hai đường chéo của hình bình hành cắt nhau tại trung điểm của mỗi đường.', 'NB')])


def q_sa_quick(p, k):
    r = p.rng
    if k % 2 == 0:
        a = r.randint(2, 9)
        x = 100 - a
        p.sa(G + 'squares-identities', 'Tính nhanh bằng hằng đẳng thức', 'TH',
             'Tính giá trị của biểu thức $x^2+%dx+%d$ tại $x=%d$.' % (2 * a, a * a, x), '10000',
             'Ta có $x^2+%dx+%d=(x+%d)^2$. Tại $x=%d$, biểu thức bằng $(%d+%d)^2=100^2=10\\,000$.' % (2 * a, a * a, a, x, x, a))
    else:
        s = r.choice([100, 100, 50])
        a = r.randint(s // 2 + 3, s - 5)
        b = s - a
        v = (a - b) * s
        p.sa(G + 'squares-identities', 'Tính nhanh bằng hằng đẳng thức', 'TH', 'Tính nhanh $%d^2-%d^2$.' % (a, b), str(v),
             'Áp dụng hằng đẳng thức $A^2-B^2=(A-B)(A+B)$: $%d^2-%d^2=(%d-%d)(%d+%d)=%d\\cdot%d=%s$.' % (a, b, a, b, a, b, a - b, s, n(v)))


def q_sa_factor(p, k):
    r = p.rng
    a = r.randint(3, 12)
    if k % 2 == 0:
        p.sa(G + 'factorising-polynomials', 'Tìm x bằng phân tích thành nhân tử', 'TH', 'Tìm $x$, biết $x^2-%dx=0$ và $x\\ne0$.' % a, str(a),
             '$x^2-%dx=x(x-%d)=0$, nên $x=0$ hoặc $x=%d$. Vì $x\\ne0$ nên $x=%d$.' % (a, a, a, a))
    else:
        a = r.randint(2, 7)
        p.sa(G + 'factorising-polynomials', 'Tìm x bằng phân tích thành nhân tử', 'VD', 'Tìm $x>0$, biết $x^3-%dx=0$.' % (a * a), str(a),
             '$x^3-%dx=x(x^2-%d)=x(x-%d)(x+%d)=0$, nên $x\\in\\{0;%d;-%d\\}$. Vì $x>0$ nên $x=%d$.' % (a * a, a * a, a, a, a, a, a))


def q_sa_thales(p, k):
    r = p.rng
    if k % 2 == 0:
        am, mb, an = r.choice([(2, 3, 4), (3, 2, 6), (4, 6, 6), (2, 5, 4), (3, 4, 9), (5, 2, 10)])
        nc = F(mb * an, am)
        p.sa(G + 'thales-theorem-triangle', 'Định lí Thalès trong tam giác', 'VD',
             'Tam giác $ABC$ có $M$ thuộc $AB$, $N$ thuộc $AC$ sao cho $MN\\parallel BC$. Biết $AM=%d\\text{ cm}$, $MB=%d\\text{ cm}$, $AN=%d\\text{ cm}$. Tính độ dài $NC$ (cm).' % (am, mb, an),
             plain(nc),
             'Vì $MN\\parallel BC$ nên theo định lí Thalès: $\\dfrac{AM}{MB}=\\dfrac{AN}{NC}$, tức là $\\dfrac{%d}{%d}=\\dfrac{%d}{NC}$. Suy ra $NC=\\dfrac{%d\\cdot%d}{%d}=%s$ (cm).' % (am, mb, an, mb, an, am, d(nc)))
    else:
        am, ab, ac = r.choice([(2, 5, 10), (3, 9, 6), (4, 10, 15), (6, 8, 12), (3, 12, 8)])
        an = F(am * ac, ab)
        p.sa(G + 'thales-theorem-triangle', 'Định lí Thalès trong tam giác', 'VD',
             'Tam giác $ABC$ có $AB=%d\\text{ cm}$, $AC=%d\\text{ cm}$. Lấy $M$ thuộc $AB$ sao cho $AM=%d\\text{ cm}$. Đường thẳng qua $M$ song song với $BC$ cắt $AC$ tại $N$. Tính độ dài $AN$ (cm).' % (ab, ac, am),
             plain(an),
             'Vì $MN\\parallel BC$ nên theo định lí Thalès: $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}$, tức là $\\dfrac{%d}{%d}=\\dfrac{AN}{%d}$. Suy ra $AN=\\dfrac{%d\\cdot%d}{%d}=%s$ (cm).' % (am, ab, ac, am, ac, ab, d(an)))


def q_sa_percent(p, k):
    r = p.rng
    tot = r.choice([40, 25, 50, 20])
    c = r.randint(3, tot - 3)
    while (c * 100) % tot:
        c += 1
    p.sa(G + 'analysing-charts', 'Tính tỉ lệ phần trăm từ dữ liệu', 'TH',
         'Lớp 8B có $%d$ học sinh, trong đó $%d$ bạn đạt điểm giỏi môn Toán ở bài kiểm tra giữa kì. Tỉ lệ học sinh đạt điểm giỏi môn Toán chiếm bao nhiêu phần trăm số học sinh cả lớp?' % (tot, c),
         str(c * 100 // tot),
         'Tỉ lệ cần tìm là $\\dfrac{%d}{%d}\\cdot100\\%%=%d\\%%$.' % (c, tot, c * 100 // tot))


def poly_str(cs, var='x'):
    """[a2, a1, a0] → TeX"""
    out = ''
    deg = len(cs) - 1
    for i, c in enumerate(cs):
        e = deg - i
        if c == 0:
            continue
        s = '-' if c < 0 else ('+' if out else '')
        a = abs(c)
        body = (('' if a == 1 and e else str(a)) + (var if e >= 1 else '') + ('^%d' % e if e > 1 else '')) if e else str(a)
        out += s + body
    return out or '0'


def q_tl_simplify(p, k):
    r = p.rng
    a, b, c, dd = r.randint(2, 4), r.randint(1, 5), r.randint(1, 5), r.randint(1, 4)
    # (a x + b)(x - c) - a x (x - dd) = (b - a c + a dd) x - b c
    co = b - a * c + a * dd
    while co == 0:
        dd += 1
        co = b - a * c + a * dd
    res = poly_str([co, -b * c])
    u = r.randint(2, 5)
    p.tl(G + 'g8-multiplying-polynomials', 'Rút gọn biểu thức', ['TH'], '1,0',
         'Rút gọn các biểu thức:\n\na) $(%dx+%d)(x-%d)-%dx(x-%d)$;\n\nb) $(x+%dy)^2-(x-%dy)^2$.' % (a, b, c, a, dd, u, u),
         'a) $%s$; b) $%dxy$.' % (res, 4 * u),
         'a) $(%dx+%d)(x-%d)=%dx^2-%dx+%dx-%d=%s$ và $%dx(x-%d)=%s$.\n\n'
         'Do đó biểu thức bằng $%s-(%s)=%s$.\n\n'
         'b) Cách 1: $(x+%dy)^2-(x-%dy)^2=(x^2+%dxy+%dy^2)-(x^2-%dxy+%dy^2)=%dxy$.\n\n'
         'Cách 2: dùng hiệu hai bình phương: $\\left[(x+%dy)-(x-%dy)\\right]\\cdot\\left[(x+%dy)+(x-%dy)\\right]=%dy\\cdot2x=%dxy$.'
         % (a, b, c, a, a * c, b, b * c, poly_str([a, b - a * c, -b * c]), a, dd, poly_str([a, -a * dd, 0]),
            poly_str([a, b - a * c, -b * c]), poly_str([a, -a * dd, 0]), res,
            u, u, 2 * u, u * u, 2 * u, u * u, 4 * u, u, u, u, u, 2 * u, 4 * u))


def q_tl_factor(p, k):
    r = p.rng
    kk = r.randint(2, 9)
    a, b = r.randint(2, 5), r.randint(1, 7)
    p.tl(G + 'factorising-polynomials', 'Phân tích đa thức thành nhân tử', ['TH', 'VD'], '1,0',
         'Phân tích các đa thức sau thành nhân tử:\n\na) $x^2-xy+%dx-%dy$;\n\nb) $%dx^2-%dx+%d-y^2$.' % (kk, kk, a * a, 2 * a * b, b * b),
         'a) $(x-y)(x+%d)$; b) $(%dx-%d-y)(%dx-%d+y)$.' % (kk, a, b, a, b),
         'a) Nhóm hạng tử: $x^2-xy+%dx-%dy=x(x-y)+%d(x-y)=(x-y)(x+%d)$.\n\n'
         'b) Ba hạng tử đầu là bình phương của một hiệu: $%dx^2-%dx+%d=(%dx-%d)^2$. Do đó\n\n'
         '$%dx^2-%dx+%d-y^2=(%dx-%d)^2-y^2=(%dx-%d-y)(%dx-%d+y)$.'
         % (kk, kk, kk, kk, a * a, 2 * a * b, b * b, a, b, a * a, 2 * a * b, b * b, a, b, a, b, a, b))


PROOFS8 = [
    ('Cho tam giác $ABC$ vuông tại $A$, $M$ là trung điểm của $BC$. Kẻ $MD$ vuông góc với $AB$ ($D$ thuộc $AB$), $ME$ vuông góc với $AC$ ($E$ thuộc $AC$).\n\na) Chứng minh tứ giác $ADME$ là hình chữ nhật.\n\nb) Chứng minh $D$ là trung điểm của $AB$.\n\nc) Gọi $F$ là điểm đối xứng với $M$ qua $D$. Chứng minh tứ giác $AMBF$ là hình thoi.',
     'rectangles',
     'a) Tứ giác $ADME$ có $\\widehat A=90^\\circ$, $\\widehat{ADM}=90^\\circ$, $\\widehat{AEM}=90^\\circ$ nên là hình chữ nhật (tứ giác có ba góc vuông).\n\n'
     'b) Ta có $MD\\perp AB$ và $AC\\perp AB$ nên $MD\\parallel AC$. Trong tam giác $ABC$, đường thẳng $MD$ đi qua trung điểm $M$ của $BC$ và song song với $AC$ nên đi qua trung điểm của $AB$. Vậy $D$ là trung điểm của $AB$.\n\n'
     'c) Tứ giác $AMBF$ có hai đường chéo $AB$ và $MF$ cắt nhau tại $D$, $D$ là trung điểm của $AB$ (câu b) và của $MF$ (vì $F$ đối xứng với $M$ qua $D$), nên $AMBF$ là hình bình hành. Lại có $MF\\perp AB$ nên hình bình hành $AMBF$ là hình thoi.'),
    ('Cho hình bình hành $ABCD$. Gọi $E$, $F$ lần lượt là trung điểm của $AB$ và $CD$, $O$ là giao điểm của $AC$ và $BD$.\n\na) Chứng minh tứ giác $BEDF$ là hình bình hành.\n\nb) Chứng minh ba điểm $E$, $O$, $F$ thẳng hàng.\n\nc) Chứng minh $AF\\parallel CE$.',
     'parallelograms',
     'a) Vì $ABCD$ là hình bình hành nên $AB\\parallel CD$ và $AB=CD$. Do đó $EB\\parallel DF$ và $EB=\\dfrac{AB}{2}=\\dfrac{CD}{2}=DF$. Tứ giác $BEDF$ có một cặp cạnh đối song song và bằng nhau nên là hình bình hành.\n\n'
     'b) Hai đường chéo $BD$ và $EF$ của hình bình hành $BEDF$ cắt nhau tại trung điểm của mỗi đường. Trung điểm của $BD$ là $O$ (vì $ABCD$ là hình bình hành) nên $EF$ đi qua $O$. Vậy $E$, $O$, $F$ thẳng hàng.\n\n'
     'c) Tương tự câu a), tứ giác $AECF$ có $AE\\parallel CF$ và $AE=CF$ nên là hình bình hành. Do đó $AF\\parallel CE$.'),
    ('Cho tam giác $ABC$ cân tại $A$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$ và $AC$.\n\na) Chứng minh tứ giác $BMNC$ là hình thang cân.\n\nb) Biết $BC=%s\\text{ cm}$. Tính độ dài $MN$.\n\nc) Gọi $D$ là điểm đối xứng với $M$ qua $N$. Chứng minh tứ giác $AMCD$ là hình bình hành.',
     'isosceles-trapeziums',
     'a) $MN$ là đường trung bình của tam giác $ABC$ nên $MN\\parallel BC$, do đó $BMNC$ là hình thang. Tam giác $ABC$ cân tại $A$ nên $\\widehat B=\\widehat C$. Hình thang $BMNC$ có hai góc kề đáy $BC$ bằng nhau nên là hình thang cân.\n\n'
     'b) $MN=\\dfrac{BC}{2}=\\dfrac{%s}{2}=%s\\text{ (cm)}$.\n\n'
     'c) Tứ giác $AMCD$ có hai đường chéo $AC$ và $MD$ cắt nhau tại $N$. $N$ là trung điểm của $AC$ (giả thiết) và của $MD$ (vì $D$ đối xứng với $M$ qua $N$). Vậy $AMCD$ là hình bình hành.'),
    ('Cho tam giác $ABC$ có $AB=%d\\text{ cm}$, $AC=%d\\text{ cm}$, $BC=%d\\text{ cm}$. Gọi $D$, $E$, $F$ lần lượt là trung điểm của $AB$, $AC$, $BC$.\n\na) Chứng minh tứ giác $BDEF$ là hình bình hành.\n\nb) Tính chu vi tam giác $DEF$.\n\nc) Chứng minh $AF$ và $DE$ cắt nhau tại trung điểm của mỗi đường.',
     'triangle-midline',
     'a) $DE$ là đường trung bình của tam giác $ABC$ nên $DE\\parallel BC$ và $DE=\\dfrac{BC}{2}=BF$. Tứ giác $BDEF$ có $DE\\parallel BF$ và $DE=BF$ nên là hình bình hành.\n\n'
     'b) Theo tính chất đường trung bình: $DE=\\dfrac{BC}{2}=%s$, $EF=\\dfrac{AB}{2}=%s$, $DF=\\dfrac{AC}{2}=%s$ (cm). Chu vi tam giác $DEF$ là $%s+%s+%s=%s$ (cm), bằng nửa chu vi tam giác $ABC$.\n\n'
     'c) $EF$ là đường trung bình của tam giác $ABC$ nên $EF\\parallel AB$ và $EF=\\dfrac{AB}{2}=AD$. Tứ giác $ADFE$ có $EF\\parallel AD$ và $EF=AD$ nên là hình bình hành. Hai đường chéo $AF$ và $DE$ của hình bình hành cắt nhau tại trung điểm của mỗi đường.'),
]


def q_tl_proof(p, k):
    r = p.rng
    j = k % (len(PROOFS8) + 2)
    if j == 4:
        ad = r.randint(3, 9)
        q = ('Cho hình bình hành $ABCD$ có $AD=%d\\text{ cm}$, $AB=%d\\text{ cm}$. Gọi $E$, $F$ lần lượt là trung điểm của $AB$ và $CD$.\n\n'
             'a) Chứng minh tứ giác $AEFD$ là hình bình hành.\n\nb) Chứng minh tứ giác $AEFD$ là hình thoi.\n\nc) Tính chu vi tứ giác $AEFD$ và chứng minh $AF\\perp DE$.' % (ad, 2 * ad))
        s = ('a) Vì $ABCD$ là hình bình hành nên $AB\\parallel CD$ và $AB=CD$. Do đó $AE\\parallel DF$ và $AE=\\dfrac{AB}{2}=\\dfrac{CD}{2}=DF$. Tứ giác $AEFD$ có một cặp cạnh đối song song và bằng nhau nên là hình bình hành.\n\n'
             'b) $AE=\\dfrac{AB}{2}=\\dfrac{%d}{2}=%d\\text{ (cm)}=AD$. Hình bình hành $AEFD$ có hai cạnh kề bằng nhau nên là hình thoi.\n\n'
             'c) Hình thoi $AEFD$ có bốn cạnh bằng nhau, mỗi cạnh $%d\\text{ cm}$, nên chu vi là $4\\cdot%d=%d\\text{ (cm)}$. Hai đường chéo $AF$ và $DE$ của hình thoi vuông góc với nhau, nên $AF\\perp DE$.' % (2 * ad, ad, ad, ad, 4 * ad))
        p.tl(G + 'rhombuses-and-squares', 'Chứng minh tứ giác đặc biệt', ['TH', 'VD', 'VD'], '1,5', q,
             'a), b): xem lời giải; c) chu vi $%d\\text{ cm}$.' % (4 * ad), s)
        return
    if j == 5:
        ad, db, ae, bc = r.choice([(2, 3, 4, 10), (3, 2, 6, 10), (4, 2, 6, 12), (2, 4, 3, 9), (3, 6, 4, 12), (4, 4, 5, 8)])
        ec = F(ae * db, ad)
        bf = F(bc * ad, ad + db)
        q = ('Cho tam giác $ABC$ có $BC=%d\\text{ cm}$. Trên cạnh $AB$ lấy điểm $D$ sao cho $AD=%d\\text{ cm}$, $DB=%d\\text{ cm}$. Qua $D$ kẻ đường thẳng song song với $BC$, cắt $AC$ tại $E$; biết $AE=%d\\text{ cm}$.\n\n'
             'a) Tính độ dài $EC$.\n\nb) Qua $E$ kẻ đường thẳng song song với $AB$, cắt $BC$ tại $F$. Chứng minh tứ giác $BDEF$ là hình bình hành.\n\nc) Tính độ dài $BF$.' % (bc, ad, db, ae))
        s = ('a) Vì $DE\\parallel BC$ nên theo định lí Thalès: $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$, tức là $\\dfrac{%d}{%d}=\\dfrac{%d}{EC}$. Suy ra $EC=\\dfrac{%d\\cdot%d}{%d}=%s\\text{ (cm)}$.\n\n'
             'b) Tứ giác $BDEF$ có $DE\\parallel BF$ (vì $DE\\parallel BC$) và $EF\\parallel BD$ (vì $EF\\parallel AB$), nên là hình bình hành.\n\n'
             'c) Vì $DE\\parallel BC$ nên theo hệ quả của định lí Thalès: $\\dfrac{DE}{BC}=\\dfrac{AD}{AB}=\\dfrac{%d}{%d}$, suy ra $DE=%d\\cdot\\dfrac{%d}{%d}=%s\\text{ (cm)}$. '
             'Vì $BDEF$ là hình bình hành nên $BF=DE=%s\\text{ cm}$.' % (ad, db, ae, ae, db, ad, d(ec), ad, ad + db, bc, ad, ad + db, d(bf), d(bf)))
        p.tl(G + 'thales-theorem-triangle', 'Định lí Thalès và hình bình hành', ['TH', 'TH', 'VD'], '1,5', q,
             'a) $EC=%s\\text{ cm}$; b) xem lời giải; c) $BF=%s\\text{ cm}$.' % (d(ec), d(bf)), s)
        return
    q, lesson, s = PROOFS8[j]
    if j == 2:
        bc = r.choice([8, 10, 12, 14, 9, 11])
        q, s = q % n(bc), s % (n(bc), d(F(bc, 2)))
        ans = 'a), c): xem lời giải; b) $MN=%s\\text{ cm}$.' % d(F(bc, 2))
    elif j == 3:
        ab, ac, bc = r.choice([(6, 8, 10), (5, 7, 9), (8, 10, 12), (7, 9, 11), (6, 9, 12)])
        q = q % (ab, ac, bc)
        h = [d(F(x, 2)) for x in (bc, ab, ac)]
        s = s % (h[0], h[1], h[2], h[0], h[1], h[2], d(F(ab + ac + bc, 2)))
        ans = 'a), c): xem lời giải; b) $%s\\text{ cm}$.' % d(F(ab + ac + bc, 2))
    else:
        ans = 'a), b), c): xem lời giải.'
    p.tl(G + lesson, 'Chứng minh tứ giác đặc biệt', ['TH', 'VD', 'VD'], '1,5', q, ans, s)


def q_tl_hard(p, k):
    r = p.rng
    a = r.randint(1, 6)
    b = a * a + r.randint(1, 9)
    v = k % 3
    if v == 0:
        p.tl(G + 'squares-identities', 'Tìm giá trị nhỏ nhất', ['VDC'], '0,5',
             'Tìm giá trị nhỏ nhất của biểu thức $P=x^2-%dx+%d$.' % (2 * a, b),
             'Giá trị nhỏ nhất của $P$ là $%d$, đạt được khi $x=%d$.' % (b - a * a, a),
             'Ta có $P=x^2-2\\cdot x\\cdot%d+%d+%d=(x-%d)^2+%d$.\n\nVì $(x-%d)^2\\ge0$ với mọi $x$ nên $P\\ge%d$. Dấu bằng xảy ra khi $x-%d=0$, tức là $x=%d$.\n\nVậy giá trị nhỏ nhất của $P$ là $%d$, đạt được khi $x=%d$.'
             % (a, a * a, b - a * a, a, b - a * a, a, b - a * a, a, a, b - a * a, a))
    elif v == 1:
        c = r.randint(1, 9)
        p.tl(G + 'squares-identities', 'Tìm giá trị lớn nhất', ['VDC'], '0,5',
             'Tìm giá trị lớn nhất của biểu thức $Q=-x^2+%dx+%d$.' % (2 * a, c),
             'Giá trị lớn nhất của $Q$ là $%d$, đạt được khi $x=%d$.' % (c + a * a, a),
             'Ta có $Q=-(x^2-%dx+%d)+%d+%d=-(x-%d)^2+%d$.\n\nVì $(x-%d)^2\\ge0$ với mọi $x$ nên $Q\\le%d$. Dấu bằng xảy ra khi $x=%d$.\n\nVậy giá trị lớn nhất của $Q$ là $%d$, đạt được khi $x=%d$.'
             % (2 * a, a * a, a * a, c, a, c + a * a, a, c + a * a, a, c + a * a, a))
    else:
        u, w = r.randint(1, 4), r.randint(1, 4)
        e = r.randint(1, 5)
        p.tl(G + 'squares-identities', 'Chứng minh biểu thức luôn dương', ['VDC'], '0,5',
             'Chứng minh rằng $x^2+y^2-%dx+%dy+%d>0$ với mọi số thực $x$, $y$.' % (2 * u, 2 * w, u * u + w * w + e),
             'Biểu thức bằng $(x-%d)^2+(y+%d)^2+%d>0$.' % (u, w, e),
             'Tách hằng số để tạo hai bình phương: $x^2+y^2-%dx+%dy+%d=(x^2-%dx+%d)+(y^2+%dy+%d)+%d=(x-%d)^2+(y+%d)^2+%d$.\n\n'
             'Vì $(x-%d)^2\\ge0$ và $(y+%d)^2\\ge0$ với mọi $x$, $y$ nên biểu thức lớn hơn hoặc bằng $%d$, do đó luôn dương.'
             % (2 * u, 2 * w, u * u + w * w + e, 2 * u, u * u, 2 * w, w * w, e, u, w, e, u, w, e))


SLOTS = [q_monomial, q_poly, q_square, q_cube, q_quad_angles, q_signs, q_midline, q_bisector,
         q_tf_identity, q_tf_quad,
         q_sa_quick, q_sa_factor, q_sa_thales, q_sa_percent,
         q_tl_simplify, q_tl_factor, q_tl_proof, q_tl_hard]
INFO = dict(grade=8, minutes=90,
            topics='đa thức, hằng đẳng thức đáng nhớ, tứ giác, định lí Thalès, dữ liệu và biểu đồ',
            scale='Phần I 2 điểm (0,25 điểm/câu), Phần II 2 điểm, Phần III 2 điểm (0,5 điểm/câu), Phần IV 4 điểm (điểm ghi đầu mỗi bài).')
