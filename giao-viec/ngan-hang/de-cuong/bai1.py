"""Bài 1 of each outline paper: six independent parts a)–f), each its own bank question."""
from common import add, num, setl, seq, check

# (paper, variant) -> parts; checked against the raw answers by hand in check_raw() below
B1 = {
    (1, 0): dict(a=('A', 'list', [6, 7, 8, 9, 10], [7, 11]), b=([1473, 1945, 2024], (2, 3)),
                 c=('B', 'mult', 6, 20, '<'), d=[-17, 2025], e=([7, -10, 0, -8], 'asc'), f='sum_neg'),
    (1, 1): dict(a=('A', 'list', [5, 6, 7, 8, 9], [6, 10]), b=([1236, 4515, 2030], (2, 3)),
                 c=('B', 'mult', 5, 24, '<'), d=[-23, 2026], e=([9, -12, 0, -6], 'asc'), f='sum_pos'),
    (2, 0): dict(a=('B', 'list', [3, 5, 7, 9, 11], [0, 7]), b=([328, 234, 10720], (5, 9)),
                 c=('M', 'mult', 4, 20, '<='), d=[985, -30], e=([-9, 0, -3, 7], 'desc'), f='prod_neg'),
    (2, 1): dict(a=('B', 'list', [2, 4, 6, 8, 10], [5, 6]), b=([415, 729, 1830], (5, 9)),
                 c=('M', 'mult', 3, 18, '<='), d=[764, -15], e=([-8, 0, -2, 6], 'desc'), f='prod_mix'),
    (3, 0): dict(a=('A', 'list', [-2, -1, 0, 1, 2], [-3, 1]), b=([1873, 1045, 2024], (5, 9)),
                 c=('B', 'div', 18, '>', 5), d=[-20, 202], e=([-17, 10, 0, -28], 'desc'), f='prod_same'),
    (3, 1): dict(a=('A', 'list', [-3, -2, -1, 0, 1], [2, -1]), b=([2736, 1085, 4093], (5, 9)),
                 c=('B', 'div', 20, '>', 4), d=[-35, 303], e=([-15, 8, 0, -30], 'desc'), f='prod_diff'),
    (4, 0): dict(a=('M', 'list', [2, 3, 4, 5, 6, 7, 8, 9], [4, 10]), b=([1470, 1785, 1026, 245], (2, 5)),
                 c=('A', 'div', 12, '>', 3), d=[136, -2024], e=([-3, 14, 27, -9, 5, -7, 0, -12], 'desc'), f='prod_neg'),
    (4, 1): dict(a=('M', 'list', [1, 2, 3, 4, 5, 6, 7], [7, 8]), b=([2350, 1473, 3068, 715], (2, 5)),
                 c=('A', 'div', 20, '>', 2), d=[210, -1999], e=([-5, 12, 30, -8, 0, 4, -15, 9], 'desc'), f='prod_three_neg'),
    (5, 0): dict(a=('A', 'prop', '\\{x\\in\\mathbb{N}^*\\mid x<6\\}', [1, 2, 3, 4, 5], [3, 6], 'các số tự nhiên khác $0$ và nhỏ hơn $6$'),
                 b=([2364, 340, 1028], (5, 3)), c=('B', 'mult', 7, 20, '<'), d=[23, -137], e=([3, -27, 0, -2010], 'asc'), f='prod_neg'),
    (5, 1): dict(a=('A', 'prop', '\\{x\\in\\mathbb{N}^*\\mid x<8\\}', [1, 2, 3, 4, 5, 6, 7], [5, 8], 'các số tự nhiên khác $0$ và nhỏ hơn $8$'),
                 b=([1560, 2347, 905], (5, 3)), c=('B', 'mult', 9, 40, '<'), d=[41, -250], e=([5, -30, 0, -1500], 'asc'), f='quot_neg'),
    (6, 0): dict(a=('A', 'list', [8, 9, 10, 11, 12], [7, 11]), b=([306, 145, 2094], (5, 9)),
                 c=(None, 'which', 12, [6, 13, 24, 3]), d=[34, -52], e=([-15, 14, 0, -9, 4], 'desc'), f='prod_neg'),
    (6, 1): dict(a=('A', 'list', [5, 6, 7, 8, 9], [4, 8]), b=([270, 154, 3015], (5, 9)),
                 c=(None, 'which', 18, [6, 9, 12, 4]), d=[-27, 41], e=([-20, 12, 0, -6, 3], 'desc'), f='quot_negpos'),
    (7, 0): dict(a=('A', 'list', [10, 11, 12, 13, 14], [10, 15]), b=([4827, 5470, 2007], (2, 3)),
                 c=('A', 'div', 30, '>', 8), d=[-99, 2030], e=([-1, 5, 0, -15, -10, 2, 14], 'asc'), f='prod_neg'),
    (7, 1): dict(a=('A', 'list', [20, 21, 22, 23, 24], [24, 25]), b=([3612, 4505, 2019], (2, 3)),
                 c=('A', 'div', 36, '>', 10), d=[-88, 2031], e=([-2, 6, 0, -12, -7, 3, 11], 'asc'), f='prod_mix'),
    (8, 0): dict(a=('A', 'list', [2, 4, 6, 8, 10], [7, 10]), b=([2097, 1990, 2024], (2, 9)),
                 c=('C', 'mult', 7, 50, '<'), d=[-25, 1986], e=([10, -9, 0, -10], 'asc'), f='prod_neg'),
    (8, 1): dict(a=('A', 'list', [1, 3, 5, 7, 9], [5, 6]), b=([4518, 3025, 1990], (2, 9)),
                 c=('C', 'mult', 6, 40, '<'), d=[-48, 2000], e=([12, -8, 0, -12], 'asc'), f='sum_neg'),
    (9, 0): dict(a=('A', 'prop', '\\{x\\in\\mathbb{N}\\mid 2\\le x<9\\}', [2, 3, 4, 5, 6, 7, 8], [5, 10], 'các số tự nhiên lớn hơn hoặc bằng $2$ và nhỏ hơn $9$'),
                 b=([3147, 8146, 2025, 2120], (5, 3)), c=('M', 'divall', 24), d=[-38, 156], e=([12, -9, 0, -11], 'desc'), f='prod_neg'),
    (9, 1): dict(a=('A', 'prop', '\\{x\\in\\mathbb{N}\\mid 3\\le x<10\\}', [3, 4, 5, 6, 7, 8, 9], [6, 2], 'các số tự nhiên lớn hơn hoặc bằng $3$ và nhỏ hơn $10$'),
                 b=([4125, 7312, 2430, 1999], (5, 3)), c=('M', 'divall', 30), d=[-64, 207], e=([15, -8, 0, -13], 'desc'), f='prod_mix'),
    (10, 0): dict(a=('A', 'list', [3, 4, 5, 6], [0, 5]), b=([142, 1946, 2325], (2, 3)),
                  c=('B', 'mult', 3, 20, '<'), d=[-29, 2024], e=([-12, 5, -9, 0], 'asc'), f='prod_neg'),
    (10, 1): dict(a=('A', 'list', [2, 4, 6, 8], [1, 6]), b=([252, 1735, 2108], (2, 3)),
                  c=('B', 'mult', 4, 25, '<'), d=[-45, 2027], e=([-20, 7, -5, 0], 'asc'), f='prod_pos'),
    (11, 0): dict(a=('A', 'prop', '\\{x\\in\\mathbb{N}\\mid 6<x\\le 25\\}', list(range(7, 26)), [11, 26], 'các số tự nhiên lớn hơn $6$ và nhỏ hơn hoặc bằng $25$'),
                  b=([2020, 2024, 2025], 'both'), c=('B', 'divrange', 40, 5, 10), d=[-20, 202], e=([-7, 0, -10, 2024], 'asc'), f='prod_neg'),
    (11, 1): dict(a=('A', 'prop', '\\{x\\in\\mathbb{N}\\mid 4<x\\le 20\\}', list(range(5, 21)), [9, 4], 'các số tự nhiên lớn hơn $4$ và nhỏ hơn hoặc bằng $20$'),
                  b=([3030, 3036, 3035], 'both'), c=('B', 'divrange', 36, 3, 12), d=[-30, 303], e=([-9, 0, -15, 2025], 'asc'), f='prod_pos'),
    (12, 0): dict(a=('A', 'list', [16, 17, 18, 19, 20], [17, 21]), b=([4441, 2601, 9194], (2, 3)),
                  c=('B', 'div', 12, '<', 5), d=[-71, 2026], e=([27, -102, 0, -38], 'asc'), f='sum_pos'),
    (12, 1): dict(a=('A', 'list', [30, 31, 32, 33, 34], [32, 35]), b=([5128, 3507, 7411], (2, 3)),
                  c=('B', 'div', 20, '<', 8), d=[-93, 2027], e=([35, -120, 0, -46], 'asc'), f='sum_neg'),
}

FQ = {
    'sum_neg': ('Tổng của hai số nguyên âm là số nguyên gì?', 'Số nguyên âm.', 'g6/add-subtract-integers', 'NB',
                'Muốn cộng hai số nguyên âm, ta cộng hai số đối của chúng rồi đặt dấu "$-$" trước kết quả, chẳng hạn $(-3)+(-5)=-(3+5)=-8$. '
                'Kết quả luôn mang dấu "$-$" và khác $0$.\n\nVậy tổng của hai số nguyên âm là một số nguyên âm.', 'Dấu của tổng hai số nguyên cùng dấu'),
    'sum_pos': ('Tổng của hai số nguyên dương là số nguyên gì?', 'Số nguyên dương.', 'g6/add-subtract-integers', 'NB',
                'Hai số nguyên dương là hai số tự nhiên khác $0$, nên tổng của chúng là một số tự nhiên lớn hơn mỗi số hạng, chẳng hạn $3+5=8$.\n\n'
                'Vậy tổng của hai số nguyên dương là một số nguyên dương.', 'Dấu của tổng hai số nguyên cùng dấu'),
    'prod_neg': ('Tích của hai số nguyên âm là số nguyên gì?', 'Số nguyên dương.', 'g6/multiplying-integers', 'NB',
                 'Muốn nhân hai số nguyên âm, ta nhân hai số đối của chúng, chẳng hạn $(-3)\\cdot(-5)=3\\cdot 5=15$. Kết quả mang dấu "$+$".\n\n'
                 'Vậy tích của hai số nguyên âm là một số nguyên dương.', 'Dấu của tích hai số nguyên'),
    'prod_pos': ('Tích của hai số nguyên dương là số nguyên gì?', 'Số nguyên dương.', 'g6/multiplying-integers', 'NB',
                 'Hai số nguyên dương là hai số tự nhiên khác $0$, nên tích của chúng là một số tự nhiên khác $0$, chẳng hạn $3\\cdot 5=15$.\n\n'
                 'Vậy tích của hai số nguyên dương là một số nguyên dương.', 'Dấu của tích hai số nguyên'),
    'prod_mix': ('Tích của một số nguyên âm và một số nguyên dương là số nguyên gì?', 'Số nguyên âm.', 'g6/multiplying-integers', 'NB',
                 'Muốn nhân hai số nguyên khác dấu, ta nhân số dương với số đối của số âm rồi đặt dấu "$-$" trước kết quả, chẳng hạn $(-3)\\cdot 5=-(3\\cdot 5)=-15$.\n\n'
                 'Vậy tích của một số nguyên âm và một số nguyên dương là một số nguyên âm.', 'Dấu của tích hai số nguyên'),
    'prod_same': ('Tích của hai số nguyên cùng dấu là số nguyên gì?', 'Số nguyên dương.', 'g6/multiplying-integers', 'NB',
                  'Hai số nguyên cùng dấu thì cùng dương hoặc cùng âm (nên đều khác $0$).\n\n'
                  'Tích của hai số nguyên dương là số nguyên dương, chẳng hạn $3\\cdot 5=15$; tích của hai số nguyên âm cũng là số nguyên dương, chẳng hạn $(-3)\\cdot(-5)=15$.\n\n'
                  'Vậy tích của hai số nguyên cùng dấu là một số nguyên dương.', 'Dấu của tích hai số nguyên'),
    'prod_diff': ('Tích của hai số nguyên khác dấu (cả hai số đều khác $0$) là số nguyên gì?', 'Số nguyên âm.', 'g6/multiplying-integers', 'NB',
                  'Muốn nhân hai số nguyên khác dấu, ta nhân số dương với số đối của số âm rồi đặt dấu "$-$" trước kết quả, chẳng hạn $(-4)\\cdot 6=-24$.\n\n'
                  'Vậy tích của hai số nguyên khác dấu là một số nguyên âm.', 'Dấu của tích hai số nguyên'),
    'prod_three_neg': ('Tích của ba số nguyên âm là số nguyên gì?', 'Số nguyên âm.', 'g6/multiplying-integers', 'TH',
                       'Gọi ba số nguyên âm là $a$, $b$, $c$. Tích $a\\cdot b$ của hai số nguyên âm là một số nguyên dương.\n\n'
                       'Do đó $a\\cdot b\\cdot c=(a\\cdot b)\\cdot c$ là tích của một số nguyên dương với một số nguyên âm, nên là một số nguyên âm. '
                       'Chẳng hạn $(-1)\\cdot(-2)\\cdot(-3)=2\\cdot(-3)=-6$.\n\n'
                       'Vậy tích của ba số nguyên âm là một số nguyên âm.', 'Dấu của tích nhiều số nguyên'),
    'quot_neg': ('Thương của hai số nguyên âm (trong phép chia hết) là số nguyên gì?', 'Số nguyên dương.', 'g6/multiplying-integers', 'NB',
                 'Phép chia hết hai số nguyên có quy tắc dấu giống phép nhân: thương của hai số nguyên cùng dấu mang dấu "$+$", chẳng hạn $(-12):(-3)=4$.\n\n'
                 'Vậy thương của hai số nguyên âm là một số nguyên dương.', 'Dấu của thương hai số nguyên'),
    'quot_negpos': ('Thương của một số nguyên âm cho một số nguyên dương (trong phép chia hết) là số nguyên gì?', 'Số nguyên âm.', 'g6/multiplying-integers', 'NB',
                    'Phép chia hết hai số nguyên có quy tắc dấu giống phép nhân: thương của hai số nguyên khác dấu mang dấu "$-$", chẳng hạn $(-12):3=-4$.\n\n'
                    'Vậy thương của một số nguyên âm cho một số nguyên dương là một số nguyên âm.', 'Dấu của thương hai số nguyên'),
}

seen_f = set()


def digits_sum(n):
    return ' + '.join(str(n)) + ' = ' + str(sum(map(int, str(n))))


def part_a(spec):
    name, kind, *rest = spec
    if kind == 'list':
        elems, test = rest
        settex = setl(elems)
        intro = f'Cho tập hợp ${name}={settex}$.'
        listing = f'Các phần tử của tập hợp ${name}$ là ${seq(elems)}$.'
        level = 'NB'
    else:
        tex, elems, test, desc = rest
        intro = f'Cho tập hợp ${name}={tex}$.'
        listing = f'Tập hợp ${name}$ gồm {desc}, nên ${name}={setl(elems)}$.'
        level = 'TH'
    marks = [('\\in' if t in elems else '\\notin') for t in test]
    prompt = intro + f' Điền kí hiệu $\\in$ hoặc $\\notin$ thích hợp vào ô trống:\n\n${num(test[0])}\\ \\square\\ {name}$; $\\quad {num(test[1])}\\ \\square\\ {name}$.'
    lines = [listing]
    for t, m in zip(test, marks):
        if m == '\\in':
            lines.append(f'Số ${num(t)}$ là một phần tử của ${name}$ nên ${num(t)}\\in {name}$.')
        else:
            lines.append(f'Số ${num(t)}$ không là phần tử của ${name}$ nên ${num(t)}\\notin {name}$.')
    answer = f'${num(test[0])}{marks[0]} {name}$; ${num(test[1])}{marks[1]} {name}$.'
    lines.append(f'Vậy {answer}')
    lesson = 'g6/set-of-integers' if any(e < 0 for e in elems) else 'g6/intro-to-sets'
    return prompt, answer, '\n\n'.join(lines), lesson, level, 'Điền kí hiệu thuộc, không thuộc tập hợp'


def part_b(spec):
    nums, divs = spec
    text = '; '.join(str(n) if n < 10000 else f'{n // 1000} {n % 1000:03d}' for n in nums)
    show = lambda n: f'${num(n)}$'
    if divs == 'both':
        prompt = f'Trong các số {text}, số nào chia hết cho cả $2$ và $5$?'
        ok = [n for n in nums if n % 10 == 0]
        lines = ['Số chia hết cho cả $2$ và $5$ là số có chữ số tận cùng là $0$.']
        for n in nums:
            lines.append(f'- {show(n)} có chữ số tận cùng là ${n % 10}$ nên ' + ('chia hết cho cả $2$ và $5$.' if n % 10 == 0 else 'không chia hết cho cả $2$ và $5$.'))
        answer = ', '.join(show(n) for n in ok) + '.'
        lines.append(f'Vậy số chia hết cho cả $2$ và $5$ là {answer[:-1]}.')
        return prompt, answer, '\n\n'.join([lines[0], '\n'.join(lines[1:-1]), lines[-1]]), 'Dấu hiệu chia hết cho cả 2 và 5'
    d1, d2 = divs
    prompt = f'Trong các số {text}, số nào chia hết cho ${d1}$? Số nào chia hết cho ${d2}$?'
    paras, result = [], []
    for d in (d1, d2):
        if d in (2, 5):
            rule = ('Số chia hết cho $2$ là số có chữ số tận cùng là $0$; $2$; $4$; $6$; $8$.' if d == 2
                    else 'Số chia hết cho $5$ là số có chữ số tận cùng là $0$ hoặc $5$.')
            items = [f'- {show(n)} có chữ số tận cùng là ${n % 10}$ nên ' + ('chia hết' if n % d == 0 else 'không chia hết') + f' cho ${d}$.' for n in nums]
        else:
            rule = f'Số chia hết cho ${d}$ là số có tổng các chữ số chia hết cho ${d}$.'
            items = [f'- {show(n)} có tổng các chữ số là ${digits_sum(n)}$ nên ' + ('chia hết' if n % d == 0 else 'không chia hết') + f' cho ${d}$.' for n in nums]
        paras.append(rule + '\n\n' + '\n'.join(items))
        ok = [n for n in nums if n % d == 0]
        result.append((d, ok))
    def say(d, ok):
        if not ok:
            return f'không có số nào chia hết cho ${d}$'
        return f'số chia hết cho ${d}$ là ' + ', '.join(show(n) for n in ok) if len(ok) == 1 else f'các số chia hết cho ${d}$ là ' + ', '.join(show(n) for n in ok)
    answer = '; '.join(say(d, ok) for d, ok in result)
    answer = answer[0].upper() + answer[1:] + '.'
    sol = '\n\n'.join(paras) + '\n\nVậy ' + '; '.join(say(d, ok) for d, ok in result) + '.'
    names = {2: '2', 3: '3', 5: '5', 9: '9'}
    return prompt, answer, sol, f'Dấu hiệu chia hết cho {names[d1]}, cho {names[d2]}'


def divisors(n):
    return [d for d in range(1, n + 1) if n % d == 0]


def part_c(spec):
    name, kind, *rest = spec
    if kind == 'mult':
        k, bound, cmp = rest
        ok = [m for m in range(0, bound + 1, k) if (m < bound if cmp == '<' else m <= bound)]
        phrase = f'nhỏ hơn ${bound}$' if cmp == '<' else f'không vượt quá ${bound}$'
        prompt = f'Viết tập hợp ${name}$ gồm các số tự nhiên là bội của ${k}$ {phrase}.'
        many = [k * i for i in range(0, len(ok) + 2)]
        sol = (f'Ta nhân ${k}$ lần lượt với $0$; $1$; $2$; $3$; … thì được các bội của ${k}$: ${seq(many)};\\,\\dots$\n\n'
               f'Các bội {phrase} là ${seq(ok)}$.\n\nVậy ${name}={setl(ok)}$.')
        skill = 'Viết tập hợp các bội của một số'
    elif kind in ('div', 'divall', 'divrange'):
        n = rest[0]
        ds = divisors(n)
        if kind == 'div':
            cmp, m = rest[1:]
            ok = [d for d in ds if (d > m if cmp == '>' else d < m)]
            phrase = f'lớn hơn ${m}$' if cmp == '>' else f'nhỏ hơn ${m}$'
            prompt = f'Viết tập hợp ${name}$ gồm các số tự nhiên là ước của ${n}$ {phrase}.'
            if spec in (('A', 'div', 30, '>', 8), ('A', 'div', 36, '>', 10)):   # Đề 7 words it this way
                prompt = f'Viết tập hợp ${name}$ các ước của ${n}$ {phrase}.'
            tail = f'Các ước {phrase} là ${seq(ok)}$.\n\n'
        elif kind == 'divall':
            ok = ds
            prompt = f'Viết tập hợp ${name}$ gồm các số tự nhiên là ước của ${n}$.'
            tail = ''
        else:
            lo, hi = rest[1:]
            ok = [d for d in ds if lo <= d <= hi]
            prompt = f'Viết tập hợp ${name}$ gồm các số tự nhiên $x$ thỏa mãn ${n}\\,\\vdots\\,x$ và ${lo}\\le x\\le {hi}$.'
            tail = f'Vì ${n}\\,\\vdots\\,x$ nên $x$ là ước của ${n}$. Các ước thỏa mãn ${lo}\\le x\\le {hi}$ là ${seq(ok)}$.\n\n'
        sol = (f'Ta lần lượt chia ${n}$ cho các số tự nhiên từ $1$ đến ${n}$; ${n}$ chia hết cho số nào thì số đó là ước của ${n}$.\n\n'
               f'Ư$({n})={setl(ds)}$.\n\n' + tail + f'Vậy ${name}={setl(ok)}$.')
        skill = 'Viết tập hợp các ước của một số'
    else:  # which
        n, cands = rest
        ok = [c for c in cands if n % c == 0]
        prompt = f'Trong các số {"; ".join(map(str, cands))}, số nào là ước của ${n}$?'
        lines = []
        for c in cands:
            if n % c == 0:
                lines.append(f'- ${n}:{c}={n // c}$ nên ${c}$ là ước của ${n}$.')
            elif c > n:
                lines.append(f'- ${c}>{n}$ nên ${c}$ không là ước của ${n}$.')
            else:
                lines.append(f'- ${n}$ không chia hết cho ${c}$ nên ${c}$ không là ước của ${n}$.')
        sol = '\n'.join(lines) + f'\n\nVậy các số ' + ' và '.join(f'${c}$' for c in ok) + f' là ước của ${n}$.'
        answer = ' và '.join(f'${c}$' for c in ok) + '.'
        return prompt, answer, sol, 'NB', 'Nhận biết ước của một số'
    answer = f'${name}={setl(ok)}$.'
    return prompt, answer, sol, 'TH', skill


def part_d(nums):
    prompt = 'Tìm số đối của mỗi số sau: ' + '; '.join(f'${num(n)}$' for n in nums) + '.'
    parts = [f'số đối của ${num(n)}$ là ${num(-n)}$' for n in nums]
    sol = ('Hai số nằm cách đều điểm $0$ và ở hai phía của điểm $0$ trên trục số là hai số đối nhau.\n\n'
           f'Vậy {"; ".join(parts)}.')
    answer = '; '.join(p[0].upper() + p[1:] if i == 0 else p for i, p in enumerate(parts)) + '.'
    return prompt, answer, sol


def part_e(spec):
    nums, order = spec
    asc = sorted(nums)
    neg = [n for n in asc if n < 0]
    pos = [n for n in asc if n > 0]
    word = 'tăng dần' if order == 'asc' else 'giảm dần'
    prompt = f'Sắp xếp các số nguyên sau theo thứ tự {word}: ' + '; '.join(f'${num(n)}$' for n in nums) + '.'
    lines = ['Mọi số nguyên âm đều nhỏ hơn $0$; số $0$ nhỏ hơn mọi số nguyên dương.']
    if len(neg) >= 2:
        absd = sorted((-n for n in neg), reverse=True)
        lines.append(f'Với các số nguyên âm: vì ${" > ".join(num(a) for a in absd)}$ nên ${"<".join(num(-a) for a in absd)}$.')
    if len(pos) >= 2:
        lines.append(f'Với các số nguyên dương: ${"<".join(num(p) for p in pos)}$.')
    chain = '<'.join(num(n) for n in asc) if order == 'asc' else '>'.join(num(n) for n in reversed(asc))
    ordered = asc if order == 'asc' else list(reversed(asc))
    lines.append(f'Do đó ${chain}$.')
    lines.append(f'Vậy các số theo thứ tự {word} là ${seq(ordered)}$.')
    answer = f'${seq(ordered)}$.'
    return prompt, answer, '\n\n'.join(lines)


def build(code):
    for (de, var), p in sorted(B1.items(), key=lambda kv: (kv[0][1], kv[0][0])):
        tag = lambda part: dict(code=code, de=de, variant=bool(var),
                                anchor=('bt-' if var else '') + f'de-{de:02d}-bai-1{part}',
                                title=f'Đề {de} · Bài 1{part}' + (' (biến thể)' if var else ''))
        pr, an, so, le, lv, sk = part_a(p['a'])
        add(**tag('a'), lesson=le, skill=sk, levels=[lv], prompt=pr, answer=an, solution=so)
        pr, an, so, sk = part_b(p['b'])
        add(**tag('b'), lesson='g6/divisibility-and-properties', skill=sk, levels=['NB'], prompt=pr, answer=an, solution=so)
        pr, an, so, lv, sk = part_c(p['c'])
        add(**tag('c'), lesson='g6/divisibility-and-properties', skill=sk, levels=[lv], prompt=pr, answer=an, solution=so)
        pr, an, so = part_d(p['d'])
        add(**tag('d'), lesson='g6/set-of-integers', skill='Tìm số đối của một số nguyên', levels=['NB'], prompt=pr, answer=an, solution=so)
        pr, an, so = part_e(p['e'])
        add(**tag('e'), lesson='g6/set-of-integers', skill='So sánh, sắp xếp các số nguyên', levels=['TH'], prompt=pr, answer=an, solution=so)
        if p['f'] not in seen_f:
            seen_f.add(p['f'])
            q, a, le, lv, so, sk = FQ[p['f']]
            add(**tag('f'), lesson=le, skill=sk, levels=[lv], prompt=q, answer=a, solution=so)
