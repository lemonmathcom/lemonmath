"""Toán 4, kiểm tra học kì 1 (KNTT tập một: số chẵn, số lẻ, biểu thức chứa chữ, góc, số có nhiều chữ số, làm tròn,
yến tạ tấn, giây, thế kỉ, đề-xi-mét vuông, mét vuông, cộng trừ số có nhiều chữ số, tính chất giao hoán và kết hợp,
tìm hai số biết tổng và hiệu, đường thẳng vuông góc, song song, hình bình hành, hình thoi). 40 phút.
I: 6 câu nhiều lựa chọn (3 điểm), II: 1 câu đúng sai (1 điểm), III: 2 câu trả lời ngắn (1 điểm),
IV: 4 bài tự luận (2 + 1 + 1,5 + 0,5 điểm)."""
from common import *

G = 'g4/'
PLACE = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu']
ROMAN = {11: 'XI', 15: 'XV', 18: 'XVIII', 19: 'XIX', 20: 'XX', 21: 'XXI', 10: 'X', 17: 'XVII'}


def col(a, op, b, c):
    return '$\\begin{array}{r}%s\\\\ %s\\,%s\\\\ \\hline %s\\end{array}$' % (n(a), op, n(b), n(c))


def q_place(p, k):
    r = p.rng
    while True:
        digits = [r.randint(1, 9)] + [r.randint(0, 9) for _ in range(6)]
        pos = r.randint(2, 5)                          # trăm … trăm nghìn
        dg = digits[6 - pos]
        if dg >= 2 and digits.count(dg) == 1:
            break
    N = int(''.join(map(str, digits)))
    val = dg * 10 ** pos
    p.mc(G + 'numbers-in-the-millions', 'Giá trị của chữ số theo hàng', 'NB',
         'Giá trị của chữ số $%d$ trong số $%s$ là' % (dg, n(N)),
         m(n(val)), [m(n(x)) for x in (val // 10, val * 10, dg, val // 100 if pos >= 3 else val * 100)],
         'Chữ số $%d$ đứng ở hàng %s, nên giá trị của nó là $%s$.' % (dg, PLACE[pos], n(val)))


def q_round(p, k):
    r = p.rng
    N = r.randint(1_100_000, 9_899_999)
    while (N // 10000) % 10 == 5:
        N = r.randint(1_100_000, 9_899_999)
    up = (N // 10000) % 10 >= 5
    res = (N // 100000 + (1 if up else 0)) * 100000
    other = (N // 100000 + (0 if up else 1)) * 100000
    p.mc(G + 'rounding-hundred-thousands', 'Làm tròn số đến hàng trăm nghìn', 'TH', 'Làm tròn số $%s$ đến hàng trăm nghìn ta được' % n(N),
         m(n(res)), [m(n(x)) for x in (other, (N // 10000) * 10000, (N // 1000000) * 1000000, res + 100000)],
         'Chữ số hàng chục nghìn của $%s$ là $%d$. Vì $%d%s5$ nên ta làm tròn %s, được $%s$.'
         % (n(N), (N // 10000) % 10, (N // 10000) % 10, '>' if up else '<', 'lên' if up else 'xuống', n(res)))


def q_units(p, k):
    r = p.rng
    v = k % 4
    if v == 0:
        a = r.randint(2, 9); b = r.randint(1, 9)
        p.mc(G + 'yen-ta-tonnes', 'Đổi đơn vị đo khối lượng', 'TH', '$%d$ tấn $%d$ tạ bằng bao nhiêu ki-lô-gam?' % (a, b),
             m(n(1000 * a + 100 * b) + '\\text{ kg}'), [m(n(x) + '\\text{ kg}') for x in (100 * a + 10 * b, 1000 * a + 10 * b, 10000 * a + 100 * b, 1000 * a + b)],
             'Ta có $1$ tấn $=1\\,000$ kg và $1$ tạ $=100$ kg, nên $%d$ tấn $%d$ tạ $=%s\\text{ kg}+%d\\text{ kg}=%s\\text{ kg}$.'
             % (a, b, n(1000 * a), 100 * b, n(1000 * a + 100 * b)))
    elif v == 1:
        a = r.randint(2, 9)
        p.mc(G + 'square-dm-m-mm', 'Đổi đơn vị đo diện tích', 'TH', '$%d\\text{ m}^2$ bằng bao nhiêu đề-xi-mét vuông?' % a,
             m('%d\\text{ dm}^2' % (100 * a)), [m(x) for x in ('%d\\text{ dm}^2' % (10 * a), n(1000 * a) + '\\text{ dm}^2', '%d\\text{ dm}^2' % a)],
             'Ta có $1\\text{ m}^2=100\\text{ dm}^2$, nên $%d\\text{ m}^2=%d\\text{ dm}^2$.' % (a, 100 * a))
    elif v == 2:
        a = r.randint(2, 5); b = r.randint(5, 55)
        p.mc(G + 'yen-ta-tonnes', 'Đổi phút ra giây', 'TH', '$%d$ phút $%d$ giây bằng bao nhiêu giây?' % (a, b),
             '$%d$ giây' % (60 * a + b), ['$%d$ giây' % x for x in (100 * a + b, 10 * a + b, 60 * a, 60 * (a + 1) + b)],
             'Ta có $1$ phút $=60$ giây, nên $%d$ phút $=%d$ giây. Vậy $%d$ phút $%d$ giây $=%d+%d=%d$ giây.'
             % (a, 60 * a, a, b, 60 * a, b, 60 * a + b))
    else:
        a = r.randint(2, 9); b = r.randint(1, 9)
        p.mc(G + 'yen-ta-tonnes', 'Đổi đơn vị đo khối lượng', 'NB', '$%d$ yến $%d$ kg bằng bao nhiêu ki-lô-gam?' % (a, b),
             m('%d\\text{ kg}' % (10 * a + b)), [m('%d\\text{ kg}' % x) for x in (100 * a + b, a + b, 10 * b + a, 10 * a)],
             'Ta có $1$ yến $=10$ kg, nên $%d$ yến $%d$ kg $=%d\\text{ kg}+%d\\text{ kg}=%d\\text{ kg}$.' % (a, b, 10 * a, b, 10 * a + b))


ANGLE = {'nhọn': 'bé hơn góc vuông ($90^\\circ$)', 'tù': 'lớn hơn góc vuông và bé hơn góc bẹt', 'vuông': 'bằng $90^\\circ$', 'bẹt': 'bằng $180^\\circ$'}


def q_angle(p, k):
    r = p.rng
    kind = ['nhọn', 'tù', 'nhọn', 'tù', 'bẹt', 'vuông'][k % 6]
    deg = {'nhọn': r.choice([35, 40, 55, 65, 75, 80]), 'tù': r.choice([100, 110, 125, 135, 150, 160]), 'bẹt': 180, 'vuông': 90}[kind]
    opts = ['Góc nhọn', 'Góc tù', 'Góc vuông', 'Góc bẹt']
    right = 'Góc ' + kind
    p.mc(G + 'measuring-angles', 'Góc nhọn, góc tù, góc bẹt', 'NB', 'Góc có số đo $%d^\\circ$ là' % deg,
         right, [o for o in opts if o != right],
         'Góc %s là góc có số đo %s. Góc $%d^\\circ$ là góc %s.' % (kind, ANGLE[kind], deg, kind))


YEARS = [(2026, 21), (1945, 20), (1010, 11), (1789, 18), (2000, 20), (1802, 19), (1428, 15), (1700, 17)]


def q_century(p, k):
    y, c = YEARS[(k - 1) % len(YEARS)]
    wrong = [ROMAN[x] for x in (c - 1, c + 1) if x in ROMAN] + [ROMAN[x] for x in ROMAN if x not in (c, c - 1, c + 1)]
    if y % 100 == 0:
        why = 'Thế kỉ %s kéo dài từ năm $%d$ đến hết năm $%d$. Năm $%d$ là năm cuối cùng của thế kỉ %s.' % (ROMAN[c], 100 * c - 99, 100 * c, y, ROMAN[c])
    else:
        why = 'Thế kỉ %s kéo dài từ năm $%d$ đến hết năm $%d$, nên năm $%d$ thuộc thế kỉ %s.' % (ROMAN[c], 100 * c - 99, 100 * c, y, ROMAN[c])
    p.mc(G + 'yen-ta-tonnes', 'Thế kỉ', 'TH', 'Năm $%d$ thuộc thế kỉ nào?' % y,
         'Thế kỉ ' + ROMAN[c], ['Thế kỉ ' + w for w in wrong], why)


def q_expr(p, k):
    r = p.rng
    a = r.randint(100, 500); b = r.randint(3, 9); mv = r.randint(12, 60)
    val = a + b * mv
    p.mc(G + 'expressions-with-letters', 'Biểu thức chứa chữ', 'TH', 'Với $m=%d$, giá trị của biểu thức $%d+%d\\times m$ là' % (mv, a, b),
         m(n(val)), [m(n(x)) for x in ((a + b) * mv, val + b, a + mv, val - 10)],
         'Thay $m=%d$ vào biểu thức: $%d+%d\\times %d=%d+%d=%s$.' % (mv, a, b, mv, a, b * mv, n(val)))


GEO = [('Hình thoi có hai cặp cạnh đối diện song song', 'Hình thoi có một cặp cạnh đối diện song song',
        'Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau.'),
       ('Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau', 'Hình bình hành có bốn cạnh bằng nhau',
        'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau, nhưng bốn cạnh không nhất thiết bằng nhau.'),
       ('Góc tù lớn hơn góc vuông', 'Góc tù bé hơn góc vuông', 'Góc tù lớn hơn góc vuông và bé hơn góc bẹt.'),
       ('Hai đường thẳng vuông góc tạo thành bốn góc vuông', 'Hai đường thẳng vuông góc tạo thành bốn góc nhọn',
        'Hai đường thẳng vuông góc với nhau tạo thành bốn góc vuông chung đỉnh.')]


def q_tf(p, k):
    r = p.rng
    t = mix(r, 4)
    N = r.randint(10000, 99999)
    even = N % 2 == 0
    geo = GEO[k % len(GEO)]
    a = r.randint(1000, 9000); b = r.randint(100, 900)
    S = r.randint(30, 90) * 2; D = r.randint(3, 20) * 2
    big = (S + D) // 2
    items = [
        ('Số $%s$ là số %s' % (n(N), ('chẵn' if even else 'lẻ') if t[0] else ('lẻ' if even else 'chẵn')), t[0],
         'Số $%s$ có chữ số hàng đơn vị là $%d$ nên là số %s.' % (n(N), N % 10, 'chẵn' if even else 'lẻ'), 'NB'),
        (geo[0] if t[1] else geo[1], t[1], geo[2], 'NB'),
        ('$%s+%d=%d+%s$' % (n(a), b, b, n(a)) if t[2] else '$%s+%d=%s+%d$' % (n(a), b, n(a + 1), b), t[2],
         'Theo tính chất giao hoán của phép cộng, đổi chỗ các số hạng thì tổng không thay đổi: $%s+%d=%d+%s=%s$.' % (n(a), b, b, n(a), n(a + b)), 'TH'),
        ('Hai số có tổng là $%d$ và hiệu là $%d$ thì số lớn là $%d$' % (S, D, big if t[3] else big - D), t[3],
         'Số lớn bằng tổng cộng hiệu rồi chia cho $2$: $(%d+%d):2=%d$.' % (S, D, big), 'VD'),
    ]
    p.tf(G + 'parallelograms-and-rhombuses', 'Số chẵn, số lẻ, tính chất phép cộng, hình học', 'Mỗi khẳng định sau đúng hay sai?', items)


def q_sa_sumdiff(p, k):
    r = p.rng
    small = r.randint(20, 80); D = r.randint(5, 30)
    S = 2 * small + D
    ask_big = k % 2 == 1
    p.sa(G + 'sum-and-difference-problems', 'Tìm hai số biết tổng và hiệu', 'TH',
         'Tổng của hai số là $%d$, hiệu của hai số là $%d$. Tìm số %s.' % (S, D, 'lớn' if ask_big else 'bé'),
         str(small + D if ask_big else small),
         ('Số lớn là: $(%d+%d):2=%d$.' % (S, D, small + D)) if ask_big else ('Số bé là: $(%d-%d):2=%d$.' % (S, D, small)))


def q_sa_smart(p, k):
    r = p.rng
    x = r.randint(110, 480); y = r.randint(110, 480)
    a, b = x, 500 - x
    c, d = y, 1000 - y if k % 2 else 500 - y
    total = a + b + c + d
    p.sa(G + 'commutative-associative-addition', 'Tính bằng cách thuận tiện', 'TH',
         'Tính bằng cách thuận tiện: $%d+%d+%d+%d$.' % (a, c, b, d), str(total),
         'Đổi chỗ và nhóm các số hạng để được số tròn trăm: $%d+%d+%d+%d=(%d+%d)+(%d+%d)=%d+%s=%s$.'
         % (a, c, b, d, a, b, c, d, a + b, n(c + d), n(total)))


def q_tl_columns(p, k):
    r = p.rng
    rows = []
    a = r.randint(120000, 680000); b = r.randint(110000, 999999 - a); rows.append((a, '+', b, a + b))
    a = r.randint(30000, 90000); b = r.randint(3000, 9000); rows.append((a, '+', b, a + b))
    a = r.randint(500000, 950000); b = r.randint(10000, 99999); rows.append((a, '-', b, a - b))
    a = r.randint(600000, 980000); b = r.randint(100000, a - 50000); rows.append((a, '-', b, a - b))
    p.tl(G + 'adding-large-numbers', 'Cộng, trừ các số có nhiều chữ số', ['NB', 'TH'], '2',
         'Đặt tính rồi tính:\n\na) $%s+%s$;\n\nb) $%s+%s$;\n\nc) $%s-%s$;\n\nd) $%s-%s$.' % tuple(n(v) for x in rows for v in (x[0], x[2])),
         'a) $%s$; b) $%s$; c) $%s$; d) $%s$.' % tuple(n(x[3]) for x in rows),
         'Viết các chữ số cùng hàng thẳng cột với nhau, tính từ phải sang trái.\n\n'
         'a) %s\n\nb) %s\n\nc) %s\n\nd) %s\n\nMỗi ý đúng được $0{,}5$ điểm.' % tuple(col(*x) for x in rows))


def q_tl_expr(p, k):
    r = p.rng
    a = r.randint(2000, 9000); b = r.randint(500, 1500); c = r.randint(100, 900)
    u = r.randint(130, 460); w = 1000 - u; v = r.randint(1200, 3800)
    p.tl(G + 'expressions-with-letters', 'Biểu thức chứa chữ, tính thuận tiện', ['TH'], '1',
         'Thực hiện các yêu cầu sau:\n\na) Tính giá trị của biểu thức $a-b+c$ với $a=%s$, $b=%s$, $c=%d$.\n\nb) Tính bằng cách thuận tiện: $%d+%s+%d$.' % (n(a), n(b), c, u, n(v), w),
         'a) $%s$; b) $%s$.' % (n(a - b + c), n(u + v + w)),
         'a) Thay $a=%s$, $b=%s$, $c=%d$ vào biểu thức: $%s-%s+%d=%s+%d=%s$.\n\n'
         'b) $%d+%s+%d=(%d+%d)+%s=%s+%s=%s$.\n\nMỗi ý đúng được $0{,}5$ điểm.'
         % (n(a), n(b), c, n(a), n(b), c, n(a - b), c, n(a - b + c), u, n(v), w, u, w, n(v), n(1000), n(v), n(u + v + w)))


SUMDIFF = [
    ('Hai thửa ruộng thu hoạch được tất cả $%s$ kg thóc. Thửa thứ nhất thu hoạch được nhiều hơn thửa thứ hai $%s$ kg thóc. Hỏi mỗi thửa ruộng thu hoạch được bao nhiêu ki-lô-gam thóc?',
     'Số thóc thửa thứ nhất thu hoạch được là:', 'Số thóc thửa thứ hai thu hoạch được là:', 'kg', 'Thửa thứ nhất: $%s$ kg thóc; thửa thứ hai: $%s$ kg thóc.', (1500, 6000, 100, 900)),
    ('Một lớp học có $%s$ học sinh. Số học sinh nữ nhiều hơn số học sinh nam $%s$ bạn. Hỏi lớp học đó có bao nhiêu học sinh nữ, bao nhiêu học sinh nam?',
     'Số học sinh nữ là:', 'Số học sinh nam là:', 'học sinh', 'Học sinh nữ: $%s$ bạn; học sinh nam: $%s$ bạn.', (30, 44, 2, 8)),
    ('Hai kho chứa tất cả $%s$ tấn gạo. Kho thứ nhất chứa nhiều hơn kho thứ hai $%s$ tấn gạo. Hỏi mỗi kho chứa bao nhiêu tấn gạo?',
     'Số gạo ở kho thứ nhất là:', 'Số gạo ở kho thứ hai là:', 'tấn', 'Kho thứ nhất: $%s$ tấn gạo; kho thứ hai: $%s$ tấn gạo.', (100, 600, 10, 90)),
    ('Tuổi bố và tuổi con cộng lại là $%s$ tuổi. Bố hơn con $%s$ tuổi. Hỏi bố bao nhiêu tuổi, con bao nhiêu tuổi?',
     'Tuổi của bố là:', 'Tuổi của con là:', 'tuổi', 'Bố: $%s$ tuổi; con: $%s$ tuổi.', (40, 70, 24, 34)),
]


def q_tl_sumdiff(p, k):
    r = p.rng
    q, l1, l2, unit, ans, (lo, hi, dlo, dhi) = SUMDIFF[(k - 1) % len(SUMDIFF)]
    while True:
        S = r.randint(lo, hi); D = r.randint(dlo, dhi)
        if (S + D) % 2 == 0 and S > D:
            break
    big, small = (S + D) // 2, (S - D) // 2
    p.tl(G + 'sum-and-difference-problems', 'Tìm hai số biết tổng và hiệu', ['TH', 'VD'], '1,5', q % (n(S), n(D)),
         ans % (n(big), n(small)),
         'Bài giải\n\n%s\n\n$(%s+%s):2=%s$ (%s)\n\n%s\n\n$%s-%s=%s$ (%s)\n\nĐáp số: %s\n\nMỗi phép tính kèm câu trả lời đúng được $0{,}75$ điểm.'
         % (l1, n(S), n(D), n(big), unit, l2, n(S), n(big), n(small), unit, ans % (n(big), n(small))))


def q_tl_apply(p, k):
    r = p.rng
    if k % 2:
        a = r.randint(120, 300); b = r.randint(15, 60); c = r.randint(10, 40)
        d2 = a + b; d3 = d2 - c
        p.tl(G + 'three-step-problems', 'Giải bài toán có ba bước tính', ['VDC'], '0,5',
             'Ngày thứ nhất cửa hàng bán được $%d$ m vải. Ngày thứ hai bán được nhiều hơn ngày thứ nhất $%d$ m. Ngày thứ ba bán được ít hơn ngày thứ hai $%d$ m. Hỏi cả ba ngày cửa hàng bán được bao nhiêu mét vải?' % (a, b, c),
             '$%d$ m vải.' % (a + d2 + d3),
             'Ngày thứ hai bán được: $%d+%d=%d$ (m).\n\nNgày thứ ba bán được: $%d-%d=%d$ (m).\n\nCả ba ngày bán được: $%d+%d+%d=%d$ (m).\n\nĐáp số: $%d$ m vải.'
             % (a, b, d2, d2, c, d3, a, d2, d3, a + d2 + d3, a + d2 + d3))
    else:
        while True:
            S = r.randint(60, 480)
            if S % 4 == 2:
                break
        big, small = (S + 2) // 2, (S - 2) // 2
        p.tl(G + 'odd-and-even-numbers', 'Số chẵn liên tiếp', ['VDC'], '0,5',
             'Tìm hai số chẵn liên tiếp có tổng bằng $%d$.' % S,
             '$%d$ và $%d$.' % (small, big),
             'Hai số chẵn liên tiếp hơn kém nhau $2$ đơn vị. Đây là bài toán tìm hai số biết tổng là $%d$ và hiệu là $2$.\n\n'
             'Số lớn là: $(%d+2):2=%d$.\n\nSố bé là: $%d-2=%d$.\n\nĐáp số: $%d$ và $%d$.'
             % (S, S, big, big, small, small, big))


SLOTS = [q_place, q_round, q_units, q_angle, q_century, q_expr, q_tf, q_sa_sumdiff, q_sa_smart,
         q_tl_columns, q_tl_expr, q_tl_sumdiff, q_tl_apply]
INFO = dict(grade=4, minutes=40, topics='số có nhiều chữ số, làm tròn số, đơn vị đo khối lượng, diện tích, thời gian, góc, biểu thức chứa chữ, cộng trừ số có nhiều chữ số, tìm hai số biết tổng và hiệu, hình bình hành, hình thoi',
            scale='Phần I 3 điểm (0,5 điểm/câu), Phần II 1 điểm, Phần III 1 điểm (0,5 điểm/câu), Phần IV 5 điểm (điểm ghi đầu mỗi bài).')
