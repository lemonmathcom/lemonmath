"""Toán 3, kiểm tra học kì 1 (KNTT tập một: bảng nhân, chia 2–9, một phần mấy, hình tròn, góc vuông, nhân chia trong
phạm vi 100 và 1000, chia có dư, gấp/giảm một số lần, mi-li-mét, gam, mi-li-lít, biểu thức số). 40 phút.
I: 6 câu nhiều lựa chọn (3 điểm), II: 1 câu đúng sai (1 điểm), III: 2 câu trả lời ngắn (1 điểm),
IV: 4 bài tự luận (2 + 1 + 1,5 + 0,5 điểm)."""
from common import *

G = 'g3/'
TABLE = {6: 'six-times-table', 7: 'seven-times-table', 8: 'eight-times-table', 9: 'nine-times-table'}


def col(a, op, b, c):
    return '$\\begin{array}{r}%d\\\\ %s\\,%d\\\\ \\hline %d\\end{array}$' % (a, op, b, c)


def q_table(p, k):
    r = p.rng
    a = r.choice([6, 7, 8, 9]); b = r.randint(3, 9)
    if k % 2:
        p.mc(G + TABLE[a], 'Bảng nhân %d' % a, 'NB', 'Kết quả của phép tính $%d\\times %d$ là' % (a, b),
             m(str(a * b)), [m(str(x)) for x in (a * b + a, a * b - a, a * b + 1, a + b)],
             'Theo bảng nhân $%d$: $%d\\times %d=%d$.' % (a, a, b, a * b))
    else:
        p.mc(G + TABLE[a], 'Bảng chia %d' % a, 'NB', 'Kết quả của phép tính $%d:%d$ là' % (a * b, a),
             m(str(b)), [m(str(x)) for x in (b + 1, b - 1, a, a * b - a)],
             'Vì $%d\\times %d=%d$ nên $%d:%d=%d$.' % (a, b, a * b, a * b, a, b))


def q_fraction(p, k):
    r = p.rng
    d = r.choice([2, 3, 4, 5, 6, 7, 8, 9]); q = r.randint(3, 9)
    unit = ['kg', 'm', 'l'][k % 3]
    p.mc(G + 'unit-fractions', 'Một phần mấy của một số', 'TH',
         '$\\dfrac{1}{%d}$ của $%d\\text{ %s}$ là' % (d, d * q, unit),
         m('%d\\text{ %s}' % (q, unit)), [m('%d\\text{ %s}' % x) for x in ((d * q * d, unit), (q + d, unit), (d * q - d, unit), (q + 1, unit))],
         'Muốn tìm $\\dfrac{1}{%d}$ của một số, ta lấy số đó chia cho $%d$: $%d:%d=%d$. Vậy $\\dfrac{1}{%d}$ của $%d\\text{ %s}$ là $%d\\text{ %s}$.'
         % (d, d, d * q, d, q, d, d * q, unit, q, unit))


def q_circle(p, k):
    r = p.rng
    a = r.randint(2, 9)
    if k % 2:
        p.mc(G + 'circle-centre-radius-diameter', 'Bán kính và đường kính', 'NB',
             'Hình tròn tâm $O$ có bán kính $%d\\text{ cm}$. Đường kính của hình tròn đó là' % a,
             m('%d\\text{ cm}' % (2 * a)), [m('%d\\text{ cm}' % x) for x in (a, a + 2, 4 * a, 2 * a + 1)],
             'Đường kính dài gấp $2$ lần bán kính: $%d\\times 2=%d\\text{ (cm)}$.' % (a, 2 * a))
    else:
        p.mc(G + 'circle-centre-radius-diameter', 'Bán kính và đường kính', 'NB',
             'Hình tròn tâm $O$ có đường kính $%d\\text{ cm}$. Bán kính của hình tròn đó là' % (2 * a),
             m('%d\\text{ cm}' % a), [m('%d\\text{ cm}' % x) for x in (2 * a, 4 * a, a + 2, a + 1)],
             'Bán kính bằng một nửa đường kính: $%d:2=%d\\text{ (cm)}$.' % (2 * a, a))


def q_units(p, k):
    r = p.rng
    v = k % 3
    a = r.randint(2, 9)
    if v == 0:
        p.mc(G + 'millimetres', 'Đổi xăng-ti-mét ra mi-li-mét', 'NB', '$%d\\text{ cm}$ bằng bao nhiêu mi-li-mét?' % a,
             m('%d\\text{ mm}' % (10 * a)), [m(x) for x in ('%d\\text{ mm}' % a, '%d\\text{ mm}' % (100 * a), n(1000 * a) + '\\text{ mm}')],
             'Ta có $1\\text{ cm}=10\\text{ mm}$, nên $%d\\text{ cm}=%d\\text{ mm}$.' % (a, 10 * a))
    elif v == 1:
        p.mc(G + 'millimetres', 'Đổi ki-lô-gam ra gam', 'NB', '$%d\\text{ kg}$ bằng bao nhiêu gam?' % a,
             m(n(1000 * a) + '\\text{ g}'), [m(x) for x in ('%d\\text{ g}' % (100 * a), '%d\\text{ g}' % (10 * a), '%d\\text{ g}' % a)],
             'Ta có $1\\text{ kg}=1\\,000\\text{ g}$, nên $%d\\text{ kg}=%s\\text{ g}$.' % (a, n(1000 * a)))
    else:
        p.mc(G + 'millilitres', 'Đổi lít ra mi-li-lít', 'NB', '$%d\\text{ l}$ bằng bao nhiêu mi-li-lít?' % a,
             m(n(1000 * a) + '\\text{ ml}'), [m(x) for x in ('%d\\text{ ml}' % (100 * a), '%d\\text{ ml}' % (10 * a), '%d\\text{ ml}' % a)],
             'Ta có $1\\text{ l}=1\\,000\\text{ ml}$, nên $%d\\text{ l}=%s\\text{ ml}$.' % (a, n(1000 * a)))


def q_remainder(p, k):
    r = p.rng
    b = r.randint(3, 9); q = r.randint(4, 12); rem = r.randint(1, b - 1)
    a = b * q + rem
    p.mc(G + 'division-with-remainders', 'Phép chia có dư', 'TH', 'Số dư của phép chia $%d:%d$ là' % (a, b),
         m(str(rem)), [m(str(x)) for x in (q, rem + 1, b, (rem + 2) % b or b + 1)],
         'Ta có $%d\\times %d=%d$ và $%d-%d=%d$. Vậy $%d:%d=%d$ (dư $%d$), số dư là $%d$.' % (b, q, b * q, a, b * q, rem, a, b, q, rem, rem))


def q_times(p, k):
    r = p.rng
    small = r.randint(3, 9); t = r.randint(3, 8)
    if k % 2:
        p.mc(G + 'how-many-times-larger', 'So sánh số lớn gấp mấy lần số bé', 'TH',
             'Số lớn là $%d$, số bé là $%d$. Số lớn gấp số bé bao nhiêu lần?' % (small * t, small),
             '$%d$ lần' % t, ['$%d$ lần' % x for x in (t + 1, t - 1, small * t - small, small)],
             'Muốn biết số lớn gấp mấy lần số bé, ta lấy số lớn chia cho số bé: $%d:%d=%d$. Vậy số lớn gấp số bé $%d$ lần.' % (small * t, small, t, t))
    else:
        p.mc(G + 'scaling-up', 'Gấp một số lên một số lần', 'TH', 'Gấp $%d$ lên $%d$ lần thì được' % (small, t),
             m(str(small * t)), [m(str(x)) for x in (small + t, small * t + small, small * t - 1, small * (t + 1) + 1)],
             'Muốn gấp một số lên nhiều lần, ta lấy số đó nhân với số lần: $%d\\times %d=%d$.' % (small, t, small * t))


def q_tf(p, k):
    r = p.rng
    t = mix(r, 4)
    a = r.choice([6, 7, 8, 9]); b = r.randint(3, 9)
    x = r.randint(10, 40); y = r.randint(2, 5); z = r.randint(2, 9)
    val = x + y * z
    q = r.randint(3, 9); s = r.randint(2, 6)
    items = [
        ('$%d\\times %d=%d$' % (a, b, a * b if t[0] else a * b + a), t[0], 'Theo bảng nhân $%d$: $%d\\times %d=%d$.' % (a, a, b, a * b), 'NB'),
        ('Giá trị của biểu thức $%d+%d\\times %d$ là $%d$' % (x, y, z, val if t[1] else (x + y) * z), t[1],
         'Trong biểu thức có phép cộng và phép nhân, ta làm phép nhân trước: $%d+%d\\times %d=%d+%d=%d$.' % (x, y, z, x, y * z, val), 'TH'),
        (('$1\\text{ m}=1\\,000\\text{ mm}$' if t[2] else '$1\\text{ m}=100\\text{ mm}$'), t[2], 'Ta có $1\\text{ m}=100\\text{ cm}$ và $1\\text{ cm}=10\\text{ mm}$, nên $1\\text{ m}=1\\,000\\text{ mm}$.', 'NB'),
        ('Giảm $%d$ đi $%d$ lần được $%d$' % (q * s, s, q if t[3] else q * s - s), t[3],
         'Muốn giảm một số đi nhiều lần, ta lấy số đó chia cho số lần: $%d:%d=%d$.' % (q * s, s, q), 'TH'),
    ]
    p.tf(G + 'numerical-expressions', 'Bảng nhân, biểu thức số, đơn vị đo', 'Mỗi khẳng định sau đúng hay sai?', items)


def q_sa_find(p, k):
    r = p.rng
    a = r.randint(3, 9); x = r.randint(4, 9)
    if k % 2:
        p.sa(G + 'missing-numbers-multiply-divide', 'Tìm thừa số chưa biết', 'TH', 'Tìm số thích hợp điền vào chỗ chấm: $\\ldots\\times %d=%d$' % (a, a * x),
             str(x), 'Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số đã biết: $%d:%d=%d$.' % (a * x, a, x))
    else:
        p.sa(G + 'missing-numbers-multiply-divide', 'Tìm số bị chia', 'TH', 'Tìm số thích hợp điền vào chỗ chấm: $\\ldots:%d=%d$' % (a, x),
             str(a * x), 'Muốn tìm số bị chia, ta lấy thương nhân với số chia: $%d\\times %d=%d$.' % (x, a, a * x))


def q_sa_story(p, k):
    r = p.rng
    a = r.randint(12, 24); b = r.randint(3, 6)
    if k % 2:
        p.sa(G + 'multiply-2-digit-by-1-digit', 'Bài toán nhân', 'VD',
             'Mỗi hộp có $%d$ cái bánh. Hỏi $%d$ hộp như thế có tất cả bao nhiêu cái bánh?' % (a, b), str(a * b),
             'Số cái bánh có tất cả là: $%d\\times %d=%d$ (cái).' % (a, b, a * b))
    else:
        p.sa(G + 'division-with-remainders', 'Bài toán chia', 'VD',
             'Có $%d$ quyển vở chia đều cho $%d$ bạn. Hỏi mỗi bạn được bao nhiêu quyển vở?' % (a * b, b), str(a),
             'Số quyển vở mỗi bạn được là: $%d:%d=%d$ (quyển).' % (a * b, b, a))


def q_tl_columns(p, k):
    r = p.rng
    a = r.randint(12, 49); b = r.randint(2, 9)
    while a * b >= 100:
        a = r.randint(12, 32); b = r.randint(2, 3)
    c = r.randint(105, 320); d = r.randint(2, 3)
    q1 = r.randint(101, 245); e = r.randint(3, 4)
    q2 = r.randint(12, 24); f = r.randint(3, 4)
    p.tl(G + 'multiply-3-digit-by-1-digit', 'Đặt tính rồi tính (nhân, chia)', ['NB', 'TH'], '2',
         'Đặt tính rồi tính:\n\na) $%d\\times %d$;\n\nb) $%d\\times %d$;\n\nc) $%d:%d$;\n\nd) $%d:%d$.' % (a, b, c, d, q1 * e, e, q2 * f, f),
         'a) $%d$; b) $%d$; c) $%d$; d) $%d$.' % (a * b, c * d, q1, q2),
         'Phép nhân tính từ phải sang trái, phép chia tính từ trái sang phải.\n\n'
         'a) %s\n\nb) %s\n\nc) $%d:%d=%d$. Thử lại: $%d\\times %d=%d$.\n\nd) $%d:%d=%d$. Thử lại: $%d\\times %d=%d$.\n\nMỗi ý đúng được $0{,}5$ điểm.'
         % (col(a, '\\times', b, a * b), col(c, '\\times', d, c * d), q1 * e, e, q1, q1, e, q1 * e, q2 * f, f, q2, q2, f, q2 * f))


def q_tl_expr(p, k):
    r = p.rng
    x = r.randint(100, 300); y = r.randint(12, 30); z = r.randint(3, 6)
    u = r.randint(5, 9); v = r.randint(2, 5); w = r.randint(3, 9)
    while (u * w + v) > 90:
        w = r.randint(3, 6)
    big = u * w + v
    p.tl(G + 'numerical-expressions', 'Tính giá trị của biểu thức số', ['TH'], '1',
         'Tính giá trị của biểu thức:\n\na) $%d-%d\\times %d$;\n\nb) $(%d-%d):%d$.' % (x, y, z, big, v, u),
         'a) $%d$; b) $%d$.' % (x - y * z, w),
         'a) Làm phép nhân trước, phép trừ sau: $%d-%d\\times %d=%d-%d=%d$.\n\nb) Làm trong ngoặc trước: $(%d-%d):%d=%d:%d=%d$.\n\nMỗi ý đúng được $0{,}5$ điểm.'
         % (x, y, z, x, y * z, x - y * z, big, v, u, big - v, u, w))


def q_tl_story(p, k):
    r = p.rng
    v = k % 3
    if v == 0:
        a = r.randint(12, 30); t = r.randint(2, 4)
        q = 'Thùng thứ nhất có $%d$ lít dầu. Thùng thứ hai có số dầu gấp $%d$ lần thùng thứ nhất. Hỏi cả hai thùng có bao nhiêu lít dầu?' % (a, t)
        sol = ('Bài giải\n\nSố lít dầu ở thùng thứ hai là:\n\n$%d\\times %d=%d$ (lít)\n\nSố lít dầu ở cả hai thùng là:\n\n$%d+%d=%d$ (lít)\n\nĐáp số: $%d$ lít dầu.'
               % (a, t, a * t, a, a * t, a + a * t, a + a * t))
        ans = '$%d$ lít dầu.' % (a + a * t)
    elif v == 1:
        d = r.choice([3, 4, 5, 6]); part = r.randint(8, 20)
        tot = d * part
        q = 'Một cửa hàng có $%d$ kg gạo. Buổi sáng cửa hàng bán được $\\dfrac{1}{%d}$ số gạo đó. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?' % (tot, d)
        sol = ('Bài giải\n\nSố gạo cửa hàng đã bán là:\n\n$%d:%d=%d$ (kg)\n\nSố gạo cửa hàng còn lại là:\n\n$%d-%d=%d$ (kg)\n\nĐáp số: $%d$ kg gạo.'
               % (tot, d, part, tot, part, tot - part, tot - part))
        ans = '$%d$ kg gạo.' % (tot - part)
    else:
        a = r.randint(25, 60); b = r.randint(8, 20)
        q = 'Lớp 3A thu gom được $%d$ kg giấy vụn. Lớp 3B thu gom được ít hơn lớp 3A $%d$ kg. Hỏi cả hai lớp thu gom được bao nhiêu ki-lô-gam giấy vụn?' % (a, b)
        sol = ('Bài giải\n\nSố giấy vụn lớp 3B thu gom được là:\n\n$%d-%d=%d$ (kg)\n\nSố giấy vụn cả hai lớp thu gom được là:\n\n$%d+%d=%d$ (kg)\n\nĐáp số: $%d$ kg giấy vụn.'
               % (a, b, a - b, a, a - b, 2 * a - b, 2 * a - b))
        ans = '$%d$ kg giấy vụn.' % (2 * a - b)
    p.tl(G + 'two-step-problems', 'Bài toán giải bằng hai bước tính', ['TH', 'VD'], '1,5', q, ans,
         sol + '\n\nMỗi phép tính kèm câu trả lời đúng được $0{,}75$ điểm.')


def q_tl_apply(p, k):
    r = p.rng
    if k % 2:
        b = r.randint(5, 9); q = r.randint(11, 25)
        a = b * q + b - 1
        p.tl(G + 'division-with-remainders', 'Phép chia có dư', ['VDC'], '0,5',
             'Một phép chia có số chia là $%d$, thương là $%d$ và số dư là số dư lớn nhất có thể có. Tìm số bị chia.' % (b, q),
             '$%d$.' % a,
             'Số dư luôn bé hơn số chia, nên số dư lớn nhất là $%d-1=%d$.\n\nSố bị chia bằng thương nhân với số chia rồi cộng số dư: $%d\\times %d+%d=%d$.\n\nĐáp số: $%d$.'
             % (b, b - 1, q, b, b - 1, a, a))
    else:
        t = r.randint(3, 6); c = r.randint(5, 20); x = r.randint(8, 25)
        res = x * t + c
        p.tl(G + 'missing-numbers-multiply-divide', 'Tìm một số', ['VDC'], '0,5',
             'Tìm một số, biết rằng lấy số đó nhân với $%d$ rồi cộng thêm $%d$ thì được $%d$.' % (t, c, res),
             '$%d$.' % x,
             'Trước khi cộng thêm $%d$, kết quả là: $%d-%d=%d$.\n\nSố cần tìm là: $%d:%d=%d$.\n\nThử lại: $%d\\times %d+%d=%d$.\n\nĐáp số: $%d$.'
             % (c, res, c, res - c, res - c, t, x, x, t, c, res, x))


SLOTS = [q_table, q_fraction, q_circle, q_units, q_remainder, q_times, q_tf, q_sa_find, q_sa_story,
         q_tl_columns, q_tl_expr, q_tl_story, q_tl_apply]
INFO = dict(grade=3, minutes=40, topics='bảng nhân, bảng chia, một phần mấy, hình tròn, nhân chia trong phạm vi 1 000, chia có dư, đơn vị đo, biểu thức số',
            scale='Phần I 3 điểm (0,5 điểm/câu), Phần II 1 điểm, Phần III 1 điểm (0,5 điểm/câu), Phần IV 5 điểm (điểm ghi đầu mỗi bài).')
