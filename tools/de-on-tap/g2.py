"""Toán 2, kiểm tra học kì 1 (KNTT tập một: ôn tập, cộng trừ trong phạm vi 20, ki-lô-gam và lít, cộng trừ có nhớ
trong phạm vi 100, điểm, đoạn thẳng, đường gấp khúc, ngày giờ). 35 phút. I: 6 câu nhiều lựa chọn (3 điểm),
II: 1 câu đúng sai (1 điểm), III: 2 câu trả lời ngắn (1 điểm), IV: 3 bài tự luận (2 + 2 + 1 điểm)."""
from common import *

G = 'g2/'


def col(a, op, b, c):
    """Phép tính đặt theo cột."""
    return '$\\begin{array}{r}%d\\\\ %s\\,%d\\\\ \\hline %d\\end{array}$' % (a, op, b, c)


def q_before_after(p, k):
    r = p.rng
    a = r.randint(21, 98)
    after = k % 2 == 0
    t = a + 1 if after else a - 1
    p.mc(G + 'number-line-before-after', 'Số liền trước, số liền sau', 'NB',
         'Số liền %s của $%d$ là' % ('sau' if after else 'trước', a),
         m(str(t)), [m(str(x)) for x in (a - 1 if after else a + 1, a + 10, a - 10, a)],
         'Số liền %s của một số thì %s số đó $1$ đơn vị: $%d%s1=%d$.' % ('sau' if after else 'trước', 'hơn' if after else 'kém', a, '+' if after else '-', t))


def q_cross10(p, k):
    r = p.rng
    if k % 2:
        a = r.randint(6, 9); b = r.randint(11 - a, 9)
        s = a + b
        p.mc(G + 'addition-crossing-10', 'Phép cộng qua 10 trong phạm vi 20', 'NB', 'Kết quả của phép tính $%d+%d$ là' % (a, b),
             m(str(s)), [m(str(x)) for x in (s - 1, s + 1, s - 10, s + 10)],
             'Tách $%d=%d+%d$. Ta có $%d+%d=10$, $10+%d=%d$. Vậy $%d+%d=%d$.' % (b, 10 - a, b - 10 + a, a, 10 - a, b - 10 + a, s, a, b, s))
    else:
        a = r.randint(11, 17); b = r.randint(a - 9, 9)
        b = max(b, a - 9) if a - b < 10 else b
        while a - b >= 10 or a % 10 >= b:
            a = r.randint(11, 17); b = r.randint(2, 9)
        c = a - b
        p.mc(G + 'subtraction-crossing-10', 'Phép trừ qua 10 trong phạm vi 20', 'NB', 'Kết quả của phép tính $%d-%d$ là' % (a, b),
             m(str(c)), [m(str(x)) for x in (c + 1, c - 1, c + 10, a + b)],
             'Tách $%d=%d+%d$. Ta có $%d-%d=10$, $10-%d=%d$. Vậy $%d-%d=%d$.' % (b, a - 10, b - a + 10, a, a - 10, b - a + 10, c, a, b, c))


def q_regroup(p, k):
    r = p.rng
    if k % 2:
        while True:
            a = r.randint(15, 68); b = r.randint(12, 89 - a)
            if a % 10 + b % 10 >= 10 and a + b < 100:
                break
        s = a + b
        p.mc(G + 'regroup-add-2-digit', 'Cộng có nhớ số có hai chữ số', 'TH', 'Kết quả của phép tính $%d+%d$ là' % (a, b),
             m(str(s)), [m(str(x)) for x in (s - 10, s + 10, s - 1, s + 1)],
             'Cộng hàng đơn vị: $%d+%d=%d$, viết $%d$ nhớ $1$. Cộng hàng chục: $%d+%d+1=%d$. Vậy $%d+%d=%d$.'
             % (a % 10, b % 10, a % 10 + b % 10, s % 10, a // 10, b // 10, s // 10, a, b, s))
    else:
        while True:
            a = r.randint(41, 95); b = r.randint(12, a - 10)
            if a % 10 < b % 10:
                break
        c = a - b
        p.mc(G + 'regroup-subtract-2-digit', 'Trừ có nhớ số có hai chữ số', 'TH', 'Kết quả của phép tính $%d-%d$ là' % (a, b),
             m(str(c)), [m(str(x)) for x in (c + 10, c - 10, c + 1, c + 2)],
             'Hàng đơn vị: $%d$ không trừ được $%d$, lấy $%d-%d=%d$, viết $%d$ nhớ $1$. Hàng chục: $%d+1=%d$, $%d-%d=%d$. Vậy $%d-%d=%d$.'
             % (a % 10, b % 10, a % 10 + 10, b % 10, a % 10 + 10 - b % 10, c % 10, b // 10, b // 10 + 1, a // 10, b // 10 + 1, c // 10, a, b, c))


def q_measure(p, k):
    r = p.rng
    if k % 2:
        a = r.randint(12, 45); b = r.randint(8, 30)
        p.mc(G + 'kilograms', 'Cộng, trừ với đơn vị ki-lô-gam', 'NB', '$%d\\text{ kg}+%d\\text{ kg}$ bằng' % (a, b),
             m('%d\\text{ kg}' % (a + b)), [m('%d\\text{ kg}' % x) for x in (a + b + 10, a + b - 10, a + b + 1, abs(a - b))],
             'Cộng hai số rồi viết đơn vị ki-lô-gam: $%d+%d=%d$, nên $%d\\text{ kg}+%d\\text{ kg}=%d\\text{ kg}$.' % (a, b, a + b, a, b, a + b))
    else:
        a = r.randint(10, 20); b = r.randint(3, a - 2)
        p.mc(G + 'kilograms', 'Bài toán với đơn vị lít', 'TH',
             'Can có $%d$ lít nước. Mẹ rót ra $%d$ lít để nấu ăn. Trong can còn lại bao nhiêu lít nước?' % (a, b),
             m('%d\\text{ l}' % (a - b)), [m('%d\\text{ l}' % x) for x in (a + b, a - b + 1, a - b - 1, b)],
             'Rót ra thì số nước bớt đi: $%d-%d=%d$. Trong can còn lại $%d$ lít nước.' % (a, b, a - b, a - b))


TIME = [
    ('Một ngày có bao nhiêu giờ?', '$24$ giờ', ['$12$ giờ', '$60$ giờ', '$7$ giờ'], 'Một ngày có $24$ giờ.'),
    ('Một giờ có bao nhiêu phút?', '$60$ phút', ['$24$ phút', '$100$ phút', '$30$ phút'], 'Một giờ có $60$ phút.'),
    ('Tháng $12$ có bao nhiêu ngày?', '$31$ ngày', ['$30$ ngày', '$28$ ngày', '$12$ ngày'], 'Tháng $12$ có $31$ ngày.'),
    ('$15$ giờ còn gọi là', '$3$ giờ chiều', ['$5$ giờ chiều', '$3$ giờ sáng', '$1$ giờ chiều'], 'Ta có $15-12=3$, nên $15$ giờ còn gọi là $3$ giờ chiều.'),
    ('$20$ giờ còn gọi là', '$8$ giờ tối', ['$10$ giờ tối', '$8$ giờ sáng', '$2$ giờ chiều'], 'Ta có $20-12=8$, nên $20$ giờ còn gọi là $8$ giờ tối.'),
    ('Đồng hồ có kim ngắn chỉ số $9$, kim dài chỉ số $12$. Đồng hồ chỉ', '$9$ giờ', ['$12$ giờ', '$9$ giờ $30$ phút', '$12$ giờ $9$ phút'],
     'Kim dài chỉ số $12$ thì đồng hồ chỉ giờ đúng. Kim ngắn chỉ số $9$ nên đồng hồ chỉ $9$ giờ.'),
    ('Đồng hồ có kim ngắn chỉ giữa số $4$ và số $5$, kim dài chỉ số $6$. Đồng hồ chỉ', '$4$ giờ $30$ phút', ['$5$ giờ $30$ phút', '$6$ giờ $4$ phút', '$4$ giờ $6$ phút'],
     'Kim dài chỉ số $6$ là $30$ phút. Kim ngắn đã qua số $4$ nhưng chưa tới số $5$, nên đồng hồ chỉ $4$ giờ $30$ phút.'),
    ('Tháng $11$ có bao nhiêu ngày?', '$30$ ngày', ['$31$ ngày', '$28$ ngày', '$11$ ngày'], 'Tháng $11$ có $30$ ngày.'),
]


def q_time(p, k):
    q, right, wrong, why = TIME[(k - 1) % len(TIME)]
    p.mc(G + 'days-hours-minutes', 'Ngày, giờ, phút, tháng', 'NB', q, right, wrong, why)


def q_broken_line(p, k):
    r = p.rng
    a, b, c = r.randint(3, 15), r.randint(3, 15), r.randint(3, 15)
    s = a + b + c
    p.mc(G + 'broken-lines-quadrilaterals', 'Độ dài đường gấp khúc', 'TH',
         'Đường gấp khúc $ABCD$ gồm ba đoạn thẳng $AB=%d\\text{ cm}$, $BC=%d\\text{ cm}$, $CD=%d\\text{ cm}$. Độ dài đường gấp khúc $ABCD$ là' % (a, b, c),
         m('%d\\text{ cm}' % s), [m('%d\\text{ cm}' % x) for x in (a + b, b + c, s + 1, s - 1)],
         'Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng: $%d+%d+%d=%d\\text{ (cm)}$.' % (a, b, c, s))


def q_tf(p, k):
    r = p.rng
    t = mix(r, 4)
    a = r.randint(6, 9); b = r.randint(11 - a, 9)
    x = r.randint(30, 89)
    while True:
        c = r.randint(41, 95); e = r.randint(12, c - 10)
        if c % 10 < e % 10:
            break
    facts = [('$1$ giờ $=60$ phút', '$1$ giờ $=100$ phút', 'Một giờ có $60$ phút.'),
             ('$1$ ngày có $24$ giờ', '$1$ ngày có $12$ giờ', 'Một ngày có $24$ giờ.')][k % 2]
    items = [
        ('$%d+%d=%d$' % (a, b, a + b if t[0] else a + b - 1), t[0], 'Ta có $%d+%d=%d$.' % (a, b, a + b), 'NB'),
        ('Số liền sau của $%d$ là $%d$' % (x, x + 1 if t[1] else x - 1), t[1], 'Số liền sau của $%d$ là $%d+1=%d$.' % (x, x, x + 1), 'NB'),
        (facts[0] if t[2] else facts[1], t[2], facts[2], 'NB'),
        ('$%d-%d=%d$' % (c, e, c - e if t[3] else c - e + 10), t[3], 'Đặt tính rồi tính (có nhớ): $%d-%d=%d$.' % (c, e, c - e), 'TH'),
    ]
    p.tf(G + 'regroup-subtract-2-digit', 'Cộng, trừ trong phạm vi 100 và đo thời gian', 'Mỗi khẳng định sau đúng hay sai?', items)


def q_sa_missing(p, k):
    r = p.rng
    a = r.randint(6, 9); b = r.randint(11 - a, 9)
    s = a + b
    if k % 2:
        p.sa(G + 'number-line-before-after', 'Tìm số hạng chưa biết', 'TH', 'Số thích hợp điền vào chỗ chấm: $\\ldots+%d=%d$' % (b, s), str(a),
             'Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết: $%d-%d=%d$.' % (s, b, a))
    else:
        p.sa(G + 'number-line-before-after', 'Tìm số bị trừ', 'TH', 'Số thích hợp điền vào chỗ chấm: $\\ldots-%d=%d$' % (b, a), str(s),
             'Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ: $%d+%d=%d$.' % (a, b, s))


def q_sa_story(p, k):
    r = p.rng
    a = r.randint(25, 58); b = r.randint(6, 9)
    more = k % 2 == 1
    if more:
        q = 'Thùng thứ nhất có $%d$ lít dầu. Thùng thứ hai có nhiều hơn thùng thứ nhất $%d$ lít dầu. Hỏi thùng thứ hai có bao nhiêu lít dầu?' % (a, b)
        res, why = a + b, 'Thùng thứ hai nhiều hơn nên làm phép cộng: $%d+%d=%d$ (lít).' % (a, b, a + b)
    else:
        q = 'Bao gạo thứ nhất cân nặng $%d$ kg. Bao gạo thứ hai nhẹ hơn bao thứ nhất $%d$ kg. Hỏi bao gạo thứ hai cân nặng bao nhiêu ki-lô-gam?' % (a, b)
        res, why = a - b, 'Bao thứ hai nhẹ hơn nên làm phép trừ: $%d-%d=%d$ (kg).' % (a, b, a - b)
    p.sa(G + 'adding-on-taking-away-problems', 'Bài toán về nhiều hơn, ít hơn', 'VD', q, str(res), why)


def q_tl_columns(p, k):
    r = p.rng
    rows = []
    while True:
        a = r.randint(15, 68); b = r.randint(12, 89 - a)
        if a % 10 + b % 10 >= 10:
            break
    rows.append((a, '+', b, a + b))
    while True:
        a = r.randint(31, 89); b = r.randint(3, 9)
        if a % 10 + b >= 10 and a + b < 100:
            break
    rows.append((a, '+', b, a + b))
    while True:
        a = r.randint(41, 95); b = r.randint(12, a - 10)
        if a % 10 < b % 10:
            break
    rows.append((a, '-', b, a - b))
    while True:
        a = r.randint(31, 95); b = r.randint(3, 9)
        if a % 10 < b:
            break
    rows.append((a, '-', b, a - b))
    p.tl(G + 'regroup-add-2-digit', 'Đặt tính rồi tính (có nhớ)', ['NB', 'TH'], '2',
         'Đặt tính rồi tính:\n\na) $%d+%d$;\n\nb) $%d+%d$;\n\nc) $%d-%d$;\n\nd) $%d-%d$.' % tuple(v for x in rows for v in (x[0], x[2])),
         'a) $%d$; b) $%d$; c) $%d$; d) $%d$.' % tuple(x[3] for x in rows),
         'Viết các chữ số cùng hàng thẳng cột với nhau, tính từ phải sang trái (hàng đơn vị trước, hàng chục sau).\n\n'
         'a) %s\n\nb) %s\n\nc) %s\n\nd) %s\n\nMỗi ý đúng được $0{,}5$ điểm.' % tuple(col(*x) for x in rows))


STORY = [
    ('Lớp 2A có $%d$ học sinh. Lớp 2B có ít hơn lớp 2A $%d$ học sinh. Hỏi lớp 2B có bao nhiêu học sinh?', '-',
     'Số học sinh lớp 2B là:', 'học sinh', 'học sinh'),
    ('Buổi sáng cửa hàng bán được $%d$ ki-lô-gam gạo. Buổi chiều bán được nhiều hơn buổi sáng $%d$ ki-lô-gam gạo. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?', '+',
     'Số gạo buổi chiều cửa hàng bán được là:', 'kg', 'kg gạo'),
    ('Đàn gà có $%d$ con. Đàn vịt có nhiều hơn đàn gà $%d$ con. Hỏi đàn vịt có bao nhiêu con?', '+',
     'Số con vịt là:', 'con', 'con vịt'),
    ('Thùng thứ nhất có $%d$ lít nước. Thùng thứ hai có ít hơn thùng thứ nhất $%d$ lít nước. Hỏi thùng thứ hai có bao nhiêu lít nước?', '-',
     'Số lít nước ở thùng thứ hai là:', 'lít', 'lít nước'),
    ('Mai gấp được $%d$ ngôi sao. Lan gấp được nhiều hơn Mai $%d$ ngôi sao. Hỏi Lan gấp được bao nhiêu ngôi sao?', '+',
     'Số ngôi sao Lan gấp được là:', 'ngôi sao', 'ngôi sao'),
]


def q_tl_story(p, k):
    r = p.rng
    q, op, lead, unit, ans = STORY[(k - 1) % len(STORY)]
    while True:
        a = r.randint(25, 68); b = r.randint(12, 29)
        if op == '+' and a % 10 + b % 10 >= 10 and a + b < 100:
            res = a + b; break
        if op == '-' and a % 10 < b % 10 and a - b > 10:
            res = a - b; break
    p.tl(G + 'adding-on-taking-away-problems', 'Giải bài toán có lời văn', ['TH', 'VD'], '2', q % (a, b),
         '$%d$ %s.' % (res, ans),
         'Bài giải\n\n%s\n\n$%d%s%d=%d$ (%s)\n\nĐáp số: $%d$ %s.\n\nCâu trả lời đúng được $0{,}5$ điểm, phép tính đúng được $1$ điểm, đáp số đúng được $0{,}5$ điểm.'
         % (lead, a, op, b, res, unit, res, ans))


def q_tl_apply(p, k):
    r = p.rng
    v = k % 3
    if v == 0:
        d = r.randint(3, 20)
        day = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu'][k % 5]
        p.tl(G + 'days-hours-minutes', 'Xem lịch', ['VD'], '1',
             'Hôm nay là %s, ngày $%d$ tháng $12$. Hỏi %s tuần sau là ngày bao nhiêu tháng $12$?' % (day, d, day),
             'Ngày $%d$ tháng $12$.' % (d + 7),
             'Một tuần lễ có $7$ ngày. %s tuần sau cách hôm nay $7$ ngày: $%d+7=%d$.\n\nVậy %s tuần sau là ngày $%d$ tháng $12$.'
             % (day[0].upper() + day[1:], d, d + 7, day, d + 7))
    elif v == 1:
        a = r.randint(3, 9)
        p.tl(G + 'broken-lines-quadrilaterals', 'Độ dài đường gấp khúc', ['VD'], '1',
             'Một đường gấp khúc gồm ba đoạn thẳng, mỗi đoạn dài $%d\\text{ cm}$. Tính độ dài đường gấp khúc đó.' % a,
             '$%d\\text{ cm}$.' % (3 * a),
             'Độ dài đường gấp khúc bằng tổng độ dài ba đoạn thẳng:\n\n$%d+%d+%d=%d\\text{ (cm)}$.\n\nĐáp số: $%d\\text{ cm}$.' % (a, a, a, 3 * a, 3 * a))
    else:
        s = r.randint(10, 17)
        pairs = [(x, s - x) for x in range(1, 10) if 0 <= s - x <= 9 and x != s - x]
        big = max(10 * x + y for x, y in pairs)
        p.tl(G + 'number-line-before-after', 'Số có hai chữ số', ['VDC'], '1',
             'Tìm số lớn nhất có hai chữ số khác nhau mà tổng hai chữ số của nó bằng $%d$.' % s,
             '$%d$.' % big,
             'Muốn số lớn nhất thì chữ số hàng chục phải lớn nhất có thể. Chữ số hàng chục là $%d$ thì chữ số hàng đơn vị là $%d-%d=%d$, hai chữ số khác nhau.\n\nVậy số cần tìm là $%d$.'
             % (big // 10, s, big // 10, big % 10, big))


SLOTS = [q_before_after, q_cross10, q_regroup, q_measure, q_time, q_broken_line, q_tf, q_sa_missing, q_sa_story,
         q_tl_columns, q_tl_story, q_tl_apply]
INFO = dict(grade=2, minutes=35, topics='phép cộng, phép trừ trong phạm vi 20 và có nhớ trong phạm vi 100, ki-lô-gam, lít, đường gấp khúc, ngày giờ',
            scale='Phần I 3 điểm (0,5 điểm/câu), Phần II 1 điểm, Phần III 1 điểm (0,5 điểm/câu), Phần IV 5 điểm (điểm ghi đầu mỗi bài).')
