"""Toán 1, kiểm tra học kì 1 (KNTT, chủ đề 1–4: các số 0–10, hình phẳng, cộng trừ trong phạm vi 10, hình khối).
35 phút. I: 6 câu nhiều lựa chọn (3 điểm), II: 1 câu đúng sai (1 điểm), III: 2 câu trả lời ngắn (1 điểm),
IV: 3 bài tự luận (2 + 2 + 1 điểm). Chỉ dùng chữ (không cần hình vẽ)."""
from common import *

G = 'g1/'
TOYS = ['quả cam', 'bông hoa', 'con vịt', 'quyển vở', 'cái kẹo', 'quả bóng']
NAMES = ['Mai', 'Lan', 'Minh', 'Hùng', 'Hoa', 'An']


def pick(r, lo, hi, k):
    return r.sample(range(lo, hi + 1), k)


def q_greatest(p, k):
    r = p.rng
    xs = pick(r, 0, 10, 4)
    big = k % 2 == 0
    t = max(xs) if big else min(xs)
    p.mc(G + 'g1-comparing-numbers', 'So sánh các số trong phạm vi 10', 'NB',
         'Số %s trong các số $%s$ là' % ('lớn nhất' if big else 'bé nhất', ';\\ '.join(map(str, xs))),
         m(str(t)), [m(str(x)) for x in xs if x != t] + [m(str(t + 1)), m(str(t - 1))],
         'So sánh các số $%s$, số %s là $%d$.' % (';\\ '.join(map(str, xs)), 'lớn nhất' if big else 'bé nhất', t))


def q_bonds(p, k):
    r = p.rng
    s = r.randint(5, 10)
    a = r.randint(1, s - 1)
    b = s - a
    p.mc(G + 'number-bonds', 'Mấy và mấy', 'NB', '$%d$ gồm $%d$ và mấy?' % (s, a),
         m(str(b)), [m(str(x)) for x in (b + 1, b - 1, s, a, s + a) if 0 <= x <= 10 and x != b],
         'Vì $%d+%d=%d$ nên $%d$ gồm $%d$ và $%d$.' % (a, b, s, s, a, b))


def q_add(p, k):
    r = p.rng
    a = r.randint(2, 7)
    b = r.randint(1, 10 - a)
    s = a + b
    p.mc(G + 'addition-within-10', 'Phép cộng trong phạm vi 10', 'NB', 'Kết quả của phép tính $%d+%d$ là' % (a, b),
         m(str(s)), [m(str(x)) for x in (s + 1, s - 1, abs(a - b), s + 2) if x != s],
         'Ta có $%d+%d=%d$.' % (a, b, s))


def q_sub(p, k):
    r = p.rng
    a = r.randint(5, 10)
    b = r.randint(1, a - 1)
    c = a - b
    p.mc(G + 'subtraction-within-10', 'Phép trừ trong phạm vi 10', 'NB', 'Kết quả của phép tính $%d-%d$ là' % (a, b),
         m(str(c)), [m(str(x)) for x in (c + 1, c - 1, a + b, c + 2) if x != c and x >= 0],
         'Ta có $%d-%d=%d$.' % (a, b, c))


SHAPES = [
    ('Hình nào có $3$ cạnh?', 'Hình tam giác', ['Hình vuông', 'Hình tròn', 'Hình chữ nhật'],
     'Hình tam giác có $3$ cạnh. Hình vuông và hình chữ nhật có $4$ cạnh, hình tròn không có cạnh.', 'squares-circles-triangles-rectangles'),
    ('Hình nào không có cạnh?', 'Hình tròn', ['Hình tam giác', 'Hình vuông', 'Hình chữ nhật'],
     'Hình tròn không có cạnh. Các hình còn lại đều có cạnh thẳng.', 'squares-circles-triangles-rectangles'),
    ('Hình nào có $4$ cạnh dài bằng nhau?', 'Hình vuông', ['Hình tam giác', 'Hình tròn', 'Hình chữ nhật'],
     'Hình vuông có $4$ cạnh dài bằng nhau. Hình chữ nhật có $4$ cạnh nhưng hai cạnh dài và hai cạnh ngắn.', 'squares-circles-triangles-rectangles'),
    ('Khối nào có $6$ mặt đều là hình vuông?', 'Khối lập phương', ['Khối hộp chữ nhật', 'Hình tròn', 'Hình tam giác'],
     'Khối lập phương có $6$ mặt đều là hình vuông bằng nhau.', 'cubes-and-cuboids'),
    ('Quả bóng có dạng gần giống hình nào?', 'Hình tròn', ['Hình vuông', 'Hình tam giác', 'Hình chữ nhật'],
     'Nhìn quả bóng từ phía trước, ta thấy nó tròn, gần giống hình tròn.', 'squares-circles-triangles-rectangles'),
    ('Hộp bánh hình hộp có dạng khối nào?', 'Khối hộp chữ nhật', ['Khối lập phương', 'Hình tròn', 'Hình tam giác'],
     'Hộp bánh có các mặt là hình chữ nhật nên có dạng khối hộp chữ nhật.', 'cubes-and-cuboids'),
]


def q_shapes(p, k):
    q, right, wrong, why, lesson = SHAPES[(k - 1) % len(SHAPES)]
    p.mc(G + lesson, 'Nhận biết hình phẳng, hình khối', 'NB', q, right, wrong, why)


def q_order(p, k):
    r = p.rng
    xs = sorted(pick(r, 0, 10, 4))
    up = k % 2 == 1
    good = xs if up else xs[::-1]
    wrong = []
    while len(wrong) < 3:
        w = xs[:]
        r.shuffle(w)
        if w != good and w not in wrong:
            wrong.append(w)
    show = lambda ys: m(';\\ '.join(map(str, ys)))
    p.mc(G + 'g1-comparing-numbers', 'Sắp xếp các số theo thứ tự', 'TH',
         'Dãy số nào được xếp theo thứ tự từ %s?' % ('bé đến lớn' if up else 'lớn đến bé'),
         show(good), [show(w) for w in wrong],
         'Số bé nhất là $%d$, số lớn nhất là $%d$. Xếp theo thứ tự từ %s ta được $%s$.'
         % (xs[0], xs[-1], 'bé đến lớn' if up else 'lớn đến bé', ';\\ '.join(map(str, good))))


def q_tf(p, k):
    r = p.rng
    t = mix(r, 4)
    a = r.randint(2, 6); b = r.randint(1, 10 - a)
    c = r.randint(6, 10); e = r.randint(1, c - 1)
    x, y = r.sample(range(0, 11), 2)
    s = r.randint(6, 10); u = r.randint(1, s - 1)
    items = [
        ('$%d+%d=%d$' % (a, b, a + b if t[0] else a + b + 1), t[0], 'Ta có $%d+%d=%d$.' % (a, b, a + b), 'NB'),
        ('$%d-%d=%d$' % (c, e, c - e if t[1] else c - e - 1 if c - e > 0 else c - e + 1), t[1], 'Ta có $%d-%d=%d$.' % (c, e, c - e), 'NB'),
        ('$%d%s%d$' % (x, ('>' if x > y else '<') if t[2] else ('<' if x > y else '>'), y), t[2],
         'Số $%d$ %s số $%d$.' % (x, 'lớn hơn' if x > y else 'bé hơn', y), 'NB'),
        ('$%d$ gồm $%d$ và $%d$' % (s, u, s - u if t[3] else s - u + 1), t[3], 'Vì $%d+%d=%d$ nên $%d$ gồm $%d$ và $%d$.' % (u, s - u, s, s, u, s - u), 'TH'),
    ]
    p.tf(G + 'addition-subtraction-facts-to-10', 'Bảng cộng, bảng trừ trong phạm vi 10',
         'Mỗi khẳng định sau đúng hay sai?', items)


def q_sa_blank(p, k):
    r = p.rng
    s = r.randint(5, 10)
    a = r.randint(1, s - 1)
    if k % 2:
        p.sa(G + 'addition-within-10', 'Tìm số còn thiếu trong phép cộng', 'TH',
             'Số thích hợp điền vào chỗ chấm: $%d+\\ldots=%d$' % (a, s), str(s - a),
             'Ta tìm số cộng với $%d$ được $%d$. Vì $%d+%d=%d$ nên số cần điền là $%d$.' % (a, s, a, s - a, s, s - a))
    else:
        p.sa(G + 'subtraction-within-10', 'Tìm số còn thiếu trong phép trừ', 'TH',
             'Số thích hợp điền vào chỗ chấm: $%d-\\ldots=%d$' % (s, a), str(s - a),
             'Ta tìm số mà $%d$ trừ đi thì còn $%d$. Vì $%d-%d=%d$ nên số cần điền là $%d$.' % (s, a, s, s - a, a, s - a))


def q_sa_story(p, k):
    r = p.rng
    toy = TOYS[k % len(TOYS)]
    name = NAMES[k % len(NAMES)]
    if k % 2:
        a = r.randint(3, 6); b = r.randint(2, 10 - a)
        p.sa(G + 'addition-within-10', 'Bài toán thêm vào', 'VD',
             '%s có $%d$ %s, mẹ cho %s thêm $%d$ %s nữa. Hỏi %s có tất cả bao nhiêu %s?' % (name, a, toy, name, b, toy, name, toy),
             str(a + b), 'Thêm vào thì làm phép cộng: $%d+%d=%d$. Vậy %s có $%d$ %s.' % (a, b, a + b, name, a + b, toy))
    else:
        a = r.randint(6, 10); b = r.randint(2, a - 2)
        p.sa(G + 'subtraction-within-10', 'Bài toán bớt đi', 'VD',
             '%s có $%d$ %s, %s cho bạn $%d$ %s. Hỏi %s còn lại bao nhiêu %s?' % (name, a, toy, name, b, toy, name, toy),
             str(a - b), 'Bớt đi thì làm phép trừ: $%d-%d=%d$. Vậy %s còn lại $%d$ %s.' % (a, b, a - b, name, a - b, toy))


def q_tl_compute(p, k):
    r = p.rng
    a = r.randint(2, 6); b = r.randint(1, 10 - a)
    c = r.randint(6, 10); e = r.randint(1, c - 1)
    f = r.randint(1, 5); g = r.randint(1, 4); h = r.randint(1, f + g)
    i = r.randint(5, 9); j = r.randint(1, i - 1); l = r.randint(0, 10 - (i - j))
    lines = [('%d+%d' % (a, b), a + b), ('%d-%d' % (c, e), c - e), ('%d+%d-%d' % (f, g, h), f + g - h), ('%d-%d+%d' % (i, j, l), i - j + l)]
    p.tl(G + 'addition-subtraction-facts-to-10', 'Cộng, trừ trong phạm vi 10', ['NB', 'TH'], '2',
         'Tính:\n\na) $%s$;\n\nb) $%s$;\n\nc) $%s$;\n\nd) $%s$.' % tuple(x for x, _ in lines),
         'a) $%d$; b) $%d$; c) $%d$; d) $%d$.' % tuple(v for _, v in lines),
         'a) $%s=%d$.\n\nb) $%s=%d$.\n\nc) Tính lần lượt từ trái sang phải: $%d+%d=%d$, $%d-%d=%d$.\n\nd) Tính lần lượt từ trái sang phải: $%d-%d=%d$, $%d+%d=%d$.\n\nMỗi ý đúng được $0{,}5$ điểm.'
         % (lines[0][0], lines[0][1], lines[1][0], lines[1][1], f, g, f + g, f + g, h, f + g - h, i, j, i - j, i - j, l, i - j + l))


def q_tl_signs(p, k):
    r = p.rng
    rows, sols, ans = [], [], []
    for _ in range(4):
        while True:
            a = r.randint(1, 6); b = r.randint(1, 10 - a); c = r.randint(1, 10)
            if abs(a + b - c) <= 2:
                break
        s = a + b
        sign = '>' if s > c else '<' if s < c else '='
        rows.append('$%d+%d\\ \\ldots\\ %d$' % (a, b, c))
        sols.append('$%d+%d=%d$, mà $%d%s%d$ nên $%d+%d%s%d$.' % (a, b, s, s, sign, c, a, b, sign, c))
        ans.append(sign)
    p.tl(G + 'g1-comparing-numbers', 'So sánh kết quả phép tính với một số', ['TH', 'TH'], '2',
         'Điền dấu $>$, $<$, $=$ thích hợp vào chỗ chấm:\n\na) %s;\n\nb) %s;\n\nc) %s;\n\nd) %s.' % tuple(rows),
         'a) $%s$; b) $%s$; c) $%s$; d) $%s$.' % tuple(ans),
         'Tính kết quả phép tính trước rồi so sánh.\n\na) %s\n\nb) %s\n\nc) %s\n\nd) %s\n\nMỗi ý đúng được $0{,}5$ điểm.' % tuple(sols))


def q_tl_story(p, k):
    r = p.rng
    v = k % 3
    if v == 0:
        a = r.randint(3, 6); b = r.randint(2, 10 - a)
        q = 'Trong vườn có $%d$ cây cam và $%d$ cây bưởi. Hỏi trong vườn có tất cả bao nhiêu cây? Em hãy viết phép tính thích hợp và trả lời.' % (a, b)
        calc, res, say = '%d+%d=%d' % (a, b, a + b), a + b, 'Trong vườn có tất cả $%d$ cây.' % (a + b)
        why = 'Gộp số cây cam và số cây bưởi thì làm phép cộng.'
    elif v == 1:
        a = r.randint(6, 10); b = r.randint(2, a - 2)
        q = 'Trên cành có $%d$ con chim, sau đó $%d$ con bay đi. Hỏi trên cành còn lại bao nhiêu con chim? Em hãy viết phép tính thích hợp và trả lời.' % (a, b)
        calc, res, say = '%d-%d=%d' % (a, b, a - b), a - b, 'Trên cành còn lại $%d$ con chim.' % (a - b)
        why = 'Có một số con chim bay đi, tức là bớt đi, nên làm phép trừ.'
    else:
        a = r.randint(2, 5); b = r.randint(2, 5); c = r.randint(1, 10 - a - b) if a + b < 10 else 0
        if a + b + c > 10 or c == 0:
            a, b, c = 3, 4, 2
        q = 'Lan có $%d$ bông hoa đỏ, $%d$ bông hoa vàng và $%d$ bông hoa trắng. Hỏi Lan có tất cả bao nhiêu bông hoa? Em hãy viết phép tính thích hợp và trả lời.' % (a, b, c)
        calc, res, say = '%d+%d+%d=%d' % (a, b, c, a + b + c), a + b + c, 'Lan có tất cả $%d$ bông hoa.' % (a + b + c)
        why = 'Gộp ba nhóm bông hoa thì làm phép cộng.'
    p.tl(G + 'addition-subtraction-facts-to-10', 'Viết phép tính thích hợp', ['VD'], '1', q,
         '$%s$. %s' % (calc, say), '%s\n\nPhép tính: $%s$.\n\n%s' % (why, calc, say))


SLOTS = [q_greatest, q_bonds, q_add, q_sub, q_shapes, q_order, q_tf, q_sa_blank, q_sa_story, q_tl_compute, q_tl_signs, q_tl_story]
INFO = dict(grade=1, minutes=35, topics='các số từ 0 đến 10, hình phẳng, phép cộng và phép trừ trong phạm vi 10, hình khối',
            scale='Phần I 3 điểm (0,5 điểm/câu), Phần II 1 điểm, Phần III 1 điểm (0,5 điểm/câu), Phần IV 5 điểm (điểm ghi đầu mỗi bài).')
