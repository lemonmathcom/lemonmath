"""Bài 5 (statistics), Bài 6 (recognising shapes, with drawn figures), Bài 7 (area and perimeter in real life)."""
from collections import Counter
from fractions import Fraction as F
import figs
from common import add, num, money, check

IMG = '/assets/img/ngan-hang/'
OUTDIR = None   # set by make.py


def img(name, width, alt):
    return f'<img src="{IMG}{name}" alt="{alt}" width="{width}">'


def put(code, de, var, n, lesson, level, skill, prompt, answer, solution):
    add(code=code, de=de, variant=bool(var), anchor=('bt-' if var else '') + f'de-{de:02d}-bai-{n}',
        title=f'Đề {de} · Bài {n}' + (' (biến thể)' if var else ''), lesson=lesson, skill=skill, levels=[level],
        prompt=prompt, answer=answer, solution=solution)


def table(head, cols, row_head, values):
    return (f'| {head} | ' + ' | '.join(cols) + ' |\n|' + '---|' * (len(cols) + 1) + '\n'
            f'| {row_head} | ' + ' | '.join(str(v) for v in values) + ' |')


# ---------------------------------------------------------------- Bài 5
STATS = [
    # (de, var, intro, legend [(code, name)], rows, column head, row head, questions, raw counts, kind)
    (1, 0, 'Điều tra về loại phim yêu thích nhất của các bạn lớp 6A, lớp trưởng thu được bảng dữ liệu ban đầu sau',
     [('H', 'Hoạt hình'), ('L', 'Lịch sử'), ('K', 'Khoa học'), ('C', 'Ca nhạc'), ('T', 'Trinh thám')],
     ['H H L L K K H T C C T H', 'H C T T K C L H H H L L', 'T C T T K H L C T H H C'],
     'Loại phim', 'Số học sinh', 'b) Lớp 6A có bao nhiêu học sinh và loại phim nào được các bạn yêu thích nhất?', [11, 6, 4, 7, 8], 'class'),
    (1, 1, 'Điều tra về đồ uống yêu thích nhất của các bạn lớp 6B, lớp trưởng thu được bảng dữ liệu ban đầu sau',
     [('S', 'Sữa'), ('T', 'Trà'), ('N', 'Nước cam')],
     ['S T N S S N T S N S', 'T S N S T T S N S S'],
     'Đồ uống', 'Số học sinh', 'b) Lớp 6B có bao nhiêu học sinh và đồ uống nào được các bạn yêu thích nhất?', [10, 5, 5], 'class'),
    (4, 0, 'Nhà trường khảo sát nhu cầu học các môn thể thao của học sinh lớp 6A và thu được bảng dữ liệu ban đầu sau',
     [('B', 'Bơi lội'), ('C', 'Cầu lông'), ('R', 'Bóng rổ'), ('Đ', 'Bóng đá')],
     ['B R Đ B C B C R Đ B', 'C B C B C Đ B B C R', 'Đ C C Đ R B C Đ R C'],
     'Môn thể thao', 'Số học sinh', 'b) Có bao nhiêu học sinh tham gia trả lời? Môn thể thao nào có nhu cầu học nhiều nhất?', [9, 10, 5, 6], 'answer'),
    (3, 1, 'Khảo sát phương tiện đến trường của học sinh lớp 6B, lớp trưởng thu được bảng dữ liệu ban đầu sau',
     [('X', 'Xe đạp'), ('B', 'Đi bộ'), ('M', 'Xe máy')],
     ['X B M X X B M X B X', 'M X X M B X M X X B'],
     'Phương tiện', 'Số học sinh', 'b) Phương tiện nào được học sinh lớp 6B sử dụng nhiều nhất?', [10, 5, 5], 'most'),
    (4, 1, 'Nhà trường khảo sát môn học yêu thích của học sinh lớp 6B và thu được bảng dữ liệu ban đầu sau',
     [('T', 'Toán'), ('V', 'Ngữ văn'), ('A', 'Tiếng Anh')],
     ['T V A T T A V T A T', 'V T A T V V T A T A'],
     'Môn học', 'Số học sinh', 'b) Có bao nhiêu học sinh tham gia trả lời? Môn học nào được yêu thích nhất?', [9, 5, 6], 'answer'),
    (7, 0, 'Một cửa hàng quần áo muốn biết cỡ áo nào bán được nhiều nhất trong các cỡ S (nhỏ), M (vừa), L (lớn), nên ghi lại cỡ của các áo bán ra trong một ngày',
     [('S', 'S'), ('M', 'M'), ('L', 'L')],
     ['M M S L M S L S M L', 'S S M L S M L M L M', 'S L M S M M S M M L'],
     'Cỡ áo', 'Số áo bán được', 'b) Trong ngày đó cửa hàng bán được bao nhiêu chiếc áo và cỡ áo nào bán được nhiều nhất?', [9, 13, 8], 'shop'),
    (7, 1, 'Một cửa hàng mũ bảo hiểm ghi lại cỡ mũ bán ra trong một ngày (S – nhỏ; M – vừa; L – lớn)',
     [('S', 'S'), ('M', 'M'), ('L', 'L')],
     ['M L M S M L M S M M', 'S M L M M S L M M L'],
     'Cỡ mũ', 'Số mũ bán được', 'b) Trong ngày đó cửa hàng bán được bao nhiêu chiếc mũ và cỡ nào bán được nhiều nhất?', [4, 11, 5], 'shop'),
    (8, 0, 'Điều tra về loài hoa yêu thích của $30$ học sinh lớp 6A1, thu được bảng dữ liệu ban đầu sau',
     [('H', 'Hoa hồng'), ('M', 'Hoa mai'), ('C', 'Hoa cúc'), ('Đ', 'Hoa đào'), ('L', 'Hoa lan')],
     ['H H M C C H L M C Đ', 'H Đ Đ C L H H C C M', 'H C C L C C L L H C'],
     'Loài hoa', 'Số học sinh', 'b) Loài hoa nào được học sinh lớp 6A1 yêu thích nhất? Có bao nhiêu bạn thích loài hoa đó?', [8, 3, 11, 3, 5], 'howmany'),
    (8, 1, 'Điều tra về con vật yêu thích của $20$ học sinh lớp 6B, thu được bảng dữ liệu ban đầu sau',
     [('C', 'Chó'), ('M', 'Mèo'), ('T', 'Thỏ')],
     ['C M C T C M C C T M', 'M C C M T C M C C T'],
     'Con vật', 'Số học sinh', 'b) Con vật nào được học sinh lớp 6B yêu thích nhất? Có bao nhiêu bạn thích con vật đó?', [10, 6, 4], 'howmany'),
    (10, 0, 'Khảo sát về môn thể thao yêu thích nhất của các bạn lớp 6C, thu được bảng dữ liệu ban đầu sau',
     [('B', 'Bóng đá'), ('C', 'Cầu lông'), ('V', 'Võ thuật')],
     ['B C B B V C B V B C', 'B V C V B B V C C B'],
     'Môn thể thao', 'Số học sinh', 'b) Lớp 6C có bao nhiêu học sinh và môn thể thao nào được yêu thích nhất?', [9, 6, 5], 'class'),
    (10, 1, 'Khảo sát về thể loại sách yêu thích nhất của các bạn lớp 6D, thu được bảng dữ liệu ban đầu sau',
     [('T', 'Truyện tranh'), ('K', 'Khoa học'), ('L', 'Lịch sử')],
     ['T K T T L K T L T K', 'T L K L K T L K K T'],
     'Thể loại', 'Số học sinh', 'b) Lớp 6D có bao nhiêu học sinh và thể loại sách nào được yêu thích nhất?', [8, 7, 5], 'class'),
    (12, 0, 'Điều tra về các loài hoa yêu thích của $30$ học sinh lớp 6A5, thu được bảng dữ liệu ban đầu sau',
     [('H', 'Hoa hồng'), ('L', 'Hoa lan'), ('Đ', 'Hoa đào'), ('C', 'Hoa cúc'), ('M', 'Hoa mai')],
     ['H H M C C H L M C Đ', 'H Đ Đ C L H H H C M', 'H C C L C H L L H H'],
     'Loài hoa', 'Số học sinh', 'b) Loài hoa nào được học sinh lớp 6A5 yêu thích nhất?', [11, 5, 3, 8, 3], 'most'),
    (12, 1, 'Điều tra về màu sắc yêu thích của $20$ học sinh lớp 6B2, thu được bảng dữ liệu ban đầu sau',
     [('X', 'Xanh'), ('Đ', 'Đỏ'), ('V', 'Vàng'), ('T', 'Tím')],
     ['X Đ X V X T Đ X V X', 'Đ X X T V X Đ X T X'],
     'Màu sắc', 'Số học sinh', 'b) Màu nào được học sinh lớp 6B2 yêu thích nhất?', [10, 4, 3, 3], 'most'),
]

NUMS = [
    (2, 0, 'Cho dãy số liệu về cân nặng (đơn vị: kg) của các học sinh lớp 6A',
     ['40 34 35 41 39 42 40 35 34 40 42 39 42 40 35 39 42', '39 42 40 45 34 40 42 45 48 35 40 34 40 42 45 34 40'],
     'Cân nặng (kg)', 'Số học sinh', 'b) Có bao nhiêu học sinh lớp 6A tham gia khảo sát? Bạn nặng nhất nặng bao nhiêu ki-lô-gam?',
     {34: 5, 35: 4, 39: 4, 40: 9, 41: 1, 42: 7, 45: 3, 48: 1}, 'heaviest'),
    (2, 1, 'Cho dãy số liệu về cân nặng (đơn vị: kg) của các học sinh lớp 6B',
     ['38 40 36 38 42 40 36 38 40 44', '40 38 36 42 40 38 44 36 40 38'],
     'Cân nặng (kg)', 'Số học sinh', 'b) Có bao nhiêu học sinh lớp 6B tham gia khảo sát? Bạn nặng nhất nặng bao nhiêu ki-lô-gam?',
     {36: 4, 38: 6, 40: 6, 42: 2, 44: 2}, 'heaviest'),
    (6, 0, 'Một giáo viên Giáo dục thể chất ghi lại thời gian chạy $100$ m (đơn vị: giây) của $10$ học sinh nam',
     ['15 14 16 14 14', '13 15 15 16 15'],
     'Thời gian (giây)', 'Số học sinh', 'b) Có bao nhiêu học sinh chạy nhanh nhất và bạn đó (các bạn đó) mất bao nhiêu giây?', {13: 1, 14: 3, 15: 4, 16: 2}, 'fastest'),
    (6, 1, 'Một giáo viên Giáo dục thể chất ghi lại thời gian chạy $100$ m (đơn vị: giây) của $12$ học sinh nam',
     ['14 15 13 15 14 13', '16 15 13 14 15 15'],
     'Thời gian (giây)', 'Số học sinh', 'b) Có bao nhiêu học sinh chạy nhanh nhất và các bạn đó mất bao nhiêu giây?', {13: 3, 14: 3, 15: 5, 16: 1}, 'fastest'),
]


def bai5(code):
    L5 = 'g6/data-collection'
    for de, var, intro, legend, rows, head, rowhead, q2, raw, kind in STATS:
        cnt = Counter(t for r in rows for t in r.split())
        codes = [c for c, _ in legend]
        assert set(cnt) == set(codes), (de, var, cnt)
        vals = [cnt[c] for c in codes]
        check(vals, raw, f'Đề {de} Bài 5')
        total = sum(vals)
        names = [n for _, n in legend]
        key = ', '.join(f'{c}: {n}' for c, n in legend) if any(c != n for c, n in legend) else ''
        data = '\n\n'.join(', '.join(r.split()) for r in rows)
        prompt = (f'{intro}' + (f' ({key})' if key else '') + ':\n\n' + data + '\n\na) Lập bảng thống kê tương ứng.\n\n' + q2)
        tbl = table(head, names, rowhead, vals)
        best = max(vals)
        tops = [n for n, v in zip(names, vals) if v == best]
        assert len(tops) == 1
        top = tops[0]
        per_row = [len(r.split()) for r in rows]
        sol = ('a) Đếm số lần xuất hiện của mỗi kí hiệu trong bảng dữ liệu (đếm xong kí hiệu nào thì gạch kí hiệu đó để không sót), ta được bảng thống kê:\n\n'
               + tbl + '\n\n'
               + f'Kiểm tra: ${" + ".join(map(str, vals))} = {total}$, đúng bằng số kí hiệu trong bảng dữ liệu (${" + ".join(map(str, per_row))} = {total}$).\n\n')
        lower = top[0].lower() + top[1:] if top not in ('S', 'M', 'L') else 'cỡ ' + top
        if kind == 'class':
            sol += f'b) Lớp có ${total}$ học sinh. {top} có số học sinh chọn nhiều nhất (${best}$ bạn) nên được yêu thích nhất.'
            ans = f'b) ${total}$ học sinh; {lower} được yêu thích nhất.'
        elif kind == 'answer':
            sol += f'b) Có ${total}$ học sinh tham gia trả lời. {top} có nhiều học sinh chọn nhất (${best}$ bạn).'
            ans = f'b) ${total}$ học sinh; {lower} ({best} bạn).'
        elif kind == 'most':
            sol += f'b) {top} có nhiều học sinh chọn nhất (${best}$ bạn).'
            ans = f'b) {top}.'
        elif kind == 'shop':
            sol += f'b) Cửa hàng bán được ${total}$ chiếc. Cỡ {top} bán được nhiều nhất (${best}$ chiếc).'
            ans = f'b) ${total}$ chiếc; cỡ {top}.'
        else:  # howmany
            sol += f'b) {top} được yêu thích nhất, có ${best}$ bạn thích.'
            ans = f'b) {top}; ${best}$ bạn.'
        sol += '\n\nVậy bảng thống kê như trên; ' + ans[3:]
        put(code, de, var, 5, L5, 'TH', 'Lập bảng thống kê từ dữ liệu ban đầu', prompt, 'a) Bảng thống kê:\n\n' + tbl + '\n\n' + ans, sol)

    for de, var, intro, rows, head, rowhead, q2, raw, kind in NUMS:
        values = [int(t) for r in rows for t in r.split()]
        cnt = Counter(values)
        check(dict(sorted(cnt.items())), raw, f'Đề {de} Bài 5')
        keys = sorted(cnt)
        vals = [cnt[k] for k in keys]
        total = len(values)
        data = '\n\n'.join('; '.join(r.split()) for r in rows)
        prompt = f'{intro}:\n\n{data}\n\na) Lập bảng thống kê tương ứng.\n\n{q2}'
        tbl = table(head, [str(k) for k in keys], rowhead, vals)
        sol = ('a) Mỗi giá trị khác nhau trong dãy số liệu là một cột của bảng; đếm số lần xuất hiện của từng giá trị, ta được bảng thống kê:\n\n'
               + tbl + '\n\n' + f'Kiểm tra: ${" + ".join(map(str, vals))} = {total}$, đúng bằng số giá trị của dãy số liệu.\n\n')
        if kind == 'heaviest':
            sol += f'b) Có ${total}$ học sinh tham gia khảo sát. Giá trị lớn nhất trong bảng là ${keys[-1]}$ nên bạn nặng nhất nặng ${keys[-1]}$ kg.'
            ans = f'b) ${total}$ học sinh; bạn nặng nhất nặng ${keys[-1]}$ kg.'
        else:
            k = keys[0]
            sol += f'b) Thời gian chạy ít nhất là ${k}$ giây và có ${cnt[k]}$ học sinh đạt thời gian này, nên có ${cnt[k]}$ học sinh chạy nhanh nhất, mất ${k}$ giây.'
            ans = f'b) ${cnt[k]}$ học sinh chạy nhanh nhất, mất ${k}$ giây.'
        sol += '\n\nVậy bảng thống kê như trên; ' + ans[3:]
        put(code, de, var, 5, 'g6/data-collection', 'TH', 'Lập bảng thống kê từ dãy số liệu', prompt, 'a) Bảng thống kê:\n\n' + tbl + '\n\n' + ans, sol)

    # pictographs
    picto = [
        (5, 0, 'Biểu đồ tranh sau biểu diễn số tiền quyên góp của các lớp khối 6 trường A để hỗ trợ quà Tết cho các em nhỏ có hoàn cảnh khó khăn.',
         [('6A', 2, 1), ('6B', 4, 0), ('6C', 5, 0), ('6D', 3, 0), ('6E', 3, 1)], 100000, '100 000 đồng', '50 000 đồng',
         'Số tiền (đồng)', 'b) Lớp nào quyên góp được nhiều tiền nhất? Đó là bao nhiêu tiền?\n\nc) Tính tổng số tiền các lớp khối 6 quyên góp được.',
         [250000, 400000, 500000, 300000, 350000], 1800000, 'money'),
        (5, 1, 'Biểu đồ tranh sau biểu diễn số quyển sách các lớp khối 6 quyên góp cho thư viện.',
         [('6A', 4, 0), ('6B', 3, 1), ('6C', 5, 0), ('6D', 2, 1)], 20, '20 quyển', '10 quyển',
         'Số sách (quyển)', 'b) Lớp nào quyên góp được nhiều sách nhất? Đó là bao nhiêu quyển?\n\nc) Tính tổng số sách các lớp quyên góp được.',
         [80, 70, 100, 50], 300, 'books'),
    ]
    for de, var, intro, rows, unit, ul, hl, rowhead, rest, raw, rawtotal, kind in picto:
        name = f'{code}-de{de:02d}{"-bt" if var else ""}-bai5.svg'
        text, w = figs.pictograph(rows, ul, hl, f'Biểu đồ tranh, Đề {de} Bài 5')
        figs.save(OUTDIR, name, text)
        vals = [f * unit + h * unit // 2 for _, f, h in rows]
        check(vals, raw, f'Đề {de} Bài 5')
        total = sum(vals)
        check(total, rawtotal, f'Đề {de} Bài 5 tổng')
        show = (lambda v: f'${num(v)}$') if kind == 'money' else (lambda v: f'${v}$')
        prompt = (intro + '\n\n' + img(name, w, 'Biểu đồ tranh của đề bài') + '\n\n' +
                  f'(Mỗi hình tròn đầy biểu thị {ul}, mỗi nửa hình tròn biểu thị {hl}.)\n\na) Lập bảng thống kê tương ứng.\n\n' + rest)
        tbl = table('Lớp', [r[0] for r in rows], rowhead, [num(v).replace('\\,', ' ') for v in vals])
        lines = [f'- Lớp {lb}: ' + (f'${f}\\cdot {num(unit)}' + (f'+{num(unit // 2)}' if h else '') + f'={num(v)}$' if (f > 1 or h) else f'${num(v)}$')
                 for (lb, f, h), v in zip(rows, vals)]
        best = max(vals)
        bl = [r[0] for r, v in zip(rows, vals) if v == best]
        assert len(bl) == 1
        word = 'đồng' if kind == 'money' else 'quyển'
        sol = ('a) Mỗi hình tròn đầy ứng với ' + ul + ', mỗi nửa hình tròn ứng với ' + hl + '. Ta có:\n\n' + '\n'.join(lines) + '\n\n'
               + 'Bảng thống kê:\n\n' + tbl + '\n\n'
               + f'b) Lớp {bl[0]} có nhiều hình nhất nên quyên góp được nhiều nhất: {show(best)} {word}.\n\n'
               + f'c) Tổng số ' + ('tiền' if kind == 'money' else 'sách') + f' là ${" + ".join(num(v) for v in vals)} = {num(total)}$ ({word}).\n\n'
               + f'Vậy lớp {bl[0]} quyên góp nhiều nhất ({show(best)} {word}); tổng cộng {show(total)} {word}.')
        ans = ('a) Bảng thống kê:\n\n' + tbl + f'\n\nb) Lớp {bl[0]}, {show(best)} {word}.\n\nc) {show(total)} {word}.')
        put(code, de, var, 5, 'g6/data-collection', 'TH', 'Đọc biểu đồ tranh, lập bảng thống kê', prompt, ans, sol)

    # double bar charts
    name = f'{code}-de09-bt-bai5.svg'
    groups = ['Bóng đá', 'Bóng bàn', 'Bóng rổ', 'Cầu lông']
    vals = [(15, 4), (6, 8), (10, 5), (3, 9)]
    text, w = figs.double_bars(groups, ['Nam', 'Nữ'], vals, 16, 2, 'Số học sinh', 'Biểu đồ cột kép, Đề 9 Bài 5')
    figs.save(OUTDIR, name, text)
    tbl = ('| Môn thể thao | ' + ' | '.join(groups) + ' |\n|---|---|---|---|---|\n'
           '| Số học sinh nam | ' + ' | '.join(str(a) for a, _ in vals) + ' |\n| Số học sinh nữ | ' + ' | '.join(str(b) for _, b in vals) + ' |')
    more = [(g, b - a) for g, (a, b) in zip(groups, vals) if b > a]
    check(more, [('Bóng bàn', 2), ('Cầu lông', 6)], 'Đề 9 Bài 5 bt')
    best_boys = max(zip(groups, vals), key=lambda gv: gv[1][0])[0]
    prompt = ('Biểu đồ cột kép dưới đây biểu diễn số học sinh nam và số học sinh nữ lớp 6B yêu thích các môn thể thao.\n\n'
              + img(name, w, 'Biểu đồ cột kép của đề bài') + '\n\n'
              'a) Lập bảng thống kê tương ứng.\n\nb) Học sinh nam thích môn thể thao nào nhất?\n\n'
              'c) Những môn thể thao nào được học sinh nữ thích nhiều hơn học sinh nam? Nhiều hơn bao nhiêu bạn?')
    sol = ('a) Đọc chiều cao của từng cột (số ghi trên đỉnh cột), ta có bảng thống kê:\n\n' + tbl + '\n\n'
           f'b) Cột nam cao nhất ứng với môn {best_boys.lower()} (${max(a for a, _ in vals)}$ bạn), nên học sinh nam thích {best_boys.lower()} nhất.\n\n'
           'c) So sánh cột nữ với cột nam ở từng môn: bóng đá $4<15$, bóng bàn $8>6$, bóng rổ $5<10$, cầu lông $9>3$.\n\n'
           'Bóng bàn: nữ nhiều hơn nam $8-6=2$ bạn; cầu lông: nữ nhiều hơn nam $9-3=6$ bạn.\n\n'
           'Vậy học sinh nam thích bóng đá nhất; học sinh nữ thích bóng bàn nhiều hơn nam $2$ bạn và thích cầu lông nhiều hơn nam $6$ bạn.')
    ans = 'a) Bảng thống kê:\n\n' + tbl + '\n\nb) Bóng đá.\n\nc) Bóng bàn (nhiều hơn $2$ bạn) và cầu lông (nhiều hơn $6$ bạn).'
    put(code, 9, 1, 5, 'g6/g6-bar-charts', 'TH', 'Đọc biểu đồ cột kép', prompt, ans, sol)

    for de, var, schools, vals, title in (
            (11, 0, ['THCS Nguyễn Đức Cảnh', 'THCS Lê Quý Đôn'], [(6, 10, 12), (5, 12, 18)], 'hai trường THCS Nguyễn Đức Cảnh và THCS Lê Quý Đôn'),
            (11, 1, ['Trường A', 'Trường B'], [(8, 9, 10), (7, 11, 15)], 'hai trường A và B')):
        name = f'{code}-de11{"-bt" if var else ""}-bai5.svg'
        medals = ['Vàng', 'Bạc', 'Đồng']
        text, w = figs.double_bars(medals, schools, [list(x) for x in zip(*vals)], 20, 2, 'Số huy chương', f'Biểu đồ cột kép, Đề 11 Bài 5')
        figs.save(OUTDIR, name, text)
        s1, s2 = schools
        t1, t2 = sum(vals[0]), sum(vals[1])
        diff = t2 - t1
        check((t1, t2), ((28, 35) if not var else (27, 33)), 'Đề 11 Bài 5')
        winner = s1 if vals[0][0] > vals[1][0] else s2
        check(winner, s1, 'Đề 11 Bài 5 xếp hạng')
        prompt = (f'Biểu đồ cột kép dưới đây biểu diễn số huy chương vàng, bạc, đồng của đoàn thể thao {title} tại hội khỏe cấp tỉnh.\n\n'
                  + img(name, w, 'Biểu đồ cột kép của đề bài') + '\n\n'
                  f'a) Lập bảng thống kê số huy chương từng loại của {s2[0].lower() + s2[1:] if s2.startswith("Trường") else "trường " + s2}.\n\n'
                  f'b) Số huy chương của {s2[0].lower() + s2[1:] if s2.startswith("Trường") else "trường " + s2} nhiều hơn số huy chương của '
                  f'{s1[0].lower() + s1[1:] if s1.startswith("Trường") else "trường " + s1} bao nhiêu chiếc? Biết bảng tổng sắp huy chương xếp hạng theo số huy chương vàng trước, '
                  'theo em trường nào có thứ hạng cao hơn?')
        tbl = table('Loại huy chương', medals, 'Số huy chương', list(vals[1]))
        sol = (f'a) Đọc các cột của {s2}, ta có bảng thống kê:\n\n' + tbl + '\n\n'
               f'b) Tổng số huy chương của {s2} là ${" + ".join(map(str, vals[1]))} = {t2}$; của {s1} là ${" + ".join(map(str, vals[0]))} = {t1}$.\n\n'
               f'{s2} nhiều hơn ${t2} - {t1} = {diff}$ chiếc huy chương.\n\n'
               f'Bảng tổng sắp so sánh số huy chương vàng trước: {s1} có ${vals[0][0]}$ huy chương vàng, {s2} có ${vals[1][0]}$ huy chương vàng. '
               f'Vì ${vals[0][0]} > {vals[1][0]}$ nên {winner} xếp hạng cao hơn, dù có ít huy chương hơn.\n\n'
               f'Vậy {s2} nhiều hơn ${diff}$ chiếc huy chương; {winner} có thứ hạng cao hơn.')
        ans = 'a) Bảng thống kê:\n\n' + tbl + f'\n\nb) Nhiều hơn ${diff}$ chiếc; {winner} có thứ hạng cao hơn (nhiều huy chương vàng hơn).'
        put(code, de, var, 5, 'g6/g6-bar-charts', 'TH', 'Đọc biểu đồ cột kép', prompt, ans, sol)


# ---------------------------------------------------------------- Bài 6
NAME = {'rect': 'hình chữ nhật', 'square': 'hình vuông', 'para': 'hình bình hành', 'diamond': 'hình thoi', 'isotrap': 'hình thang cân',
        'trap': 'hình thang', 'triangle': 'tam giác', 'equi': 'tam giác đều', 'pentagon': 'ngũ giác', 'hexagon': 'lục giác đều'}
WHY = {'rect': 'có bốn góc vuông', 'diamond': 'có bốn cạnh bằng nhau',
       'para': 'có hai cặp cạnh đối song song và bằng nhau', 'isotrap': 'có hai cạnh đáy song song và hai cạnh bên bằng nhau'}
ASK = {'thoi': 'diamond', 'chunhat': 'rect', 'binhhanh': 'para', 'thangcan': 'isotrap'}
NOTE = {
    ('binhhanh', 'square'): 'hình vuông',
    ('binhhanh', 'diamond'): 'hình thoi',
    ('binhhanh', 'rect'): 'hình chữ nhật',
    ('chunhat', 'square'): 'hình vuông',
}


def cyc(name):
    return [name[i] for i in range(len(name))]


def same_cycle(a, b):
    n = len(a)
    for s in range(n):
        if [a[(s + i) % n] for i in range(n)] in (b, list(reversed(b))):
            return True
    rb = list(reversed(b))
    return any([a[(s + i) % n] for i in range(n)] == rb for s in range(n))


SHAPES6 = [
    # de, var, ask, panels [(kind, letters at the drawn vertices, name as written in the question)], wording, captions
    (1, 0, 'thoi', [('rect', 'ABCD', 'ABCD'), ('para', 'EFGH', 'EFGH'), ('diamond', 'KMNI', 'KMNI'), ('isotrap', 'PQRS', 'PQRS')], 'sides', None),
    (1, 1, 'thoi', [('para', 'MNPQ', 'MNPQ'), ('diamond', 'ABCD', 'ABCD'), ('rect', 'EFGH', 'EFGH'), ('isotrap', 'IJKL', 'IJKL')], 'sides', None),
    (2, 0, 'chunhat', [('trap', 'ABCD', 'ABCD'), ('rect', 'EFGH', 'EFGH'), ('diamond', 'MQNP', 'MQNP'), ('square', 'IKCH', 'IKCH')], 'sides', None),
    (2, 1, 'chunhat', [('para', 'ABCD', 'ABCD'), ('rect', 'MNPQ', 'MNPQ'), ('diamond', 'EFGH', 'EFGH'), ('isotrap', 'IJKL', 'IJKL')], 'sides', None),
    (3, 0, 'binhhanh', [('square', 'ABCD', 'ABCD'), ('para', 'EFGH', 'EFGH'), ('isotrap', 'IJKL', 'IJKL'), ('diamond', 'MPON', 'MPON')], 'sides', None),
    (3, 1, 'binhhanh', [('isotrap', 'ABCD', 'ABCD'), ('para', 'MNPQ', 'MNPQ'), ('hexagon', '', ''), ('triangle', 'IJK', 'IJK')], 'sides', None),
    (4, 0, 'binhhanh', [('triangle', 'ABC', 'ABC'), ('para', 'MNPQ', 'MNPQ'), ('pentagon', 'ABCDE', 'ABCDE'), ('hexagon', 'IKLNMP', 'IKLNMP')], 'sides', None),
    (4, 1, 'binhhanh', [('triangle', '', ''), ('hexagon', '', ''), ('para', 'EFGH', 'EFGH'), ('pentagon', '', '')], 'sides', None),
    (5, 0, 'binhhanh', [('rect', 'ABCD', 'ABCD'), ('square', 'EFGH', 'EFGH'), ('para', 'MNPQ', 'MNPQ'), ('diamond', 'KLHV', 'KLHV')], 'sides', None),
    (5, 1, 'binhhanh', [('isotrap', 'IJKL', 'IJKL'), ('para', 'ABCD', 'ABCD'), ('triangle', 'MNP', 'MNP'), ('pentagon', 'EFGHK', 'EFGHK')], 'sides', None),
    (6, 0, 'binhhanh', [('rect', 'ABCD', 'ABCD'), ('square', 'EFGH', 'EFGH'), ('para', 'IJKL', 'IJKL')], 'ab', None),
    (6, 1, 'binhhanh', [('para', 'MNPQ', 'MNPQ'), ('isotrap', 'ABCD', 'ABCD'), ('triangle', 'EFG', 'EFG')], 'ab', None),
    (7, 0, 'chunhat', [('trap', 'BCDA', 'ABCD'), ('rect', 'FGHE', 'EFGH'), ('para', 'IJKL', 'IJKL'), ('diamond', 'NOPM', 'MNOP')], 'diag', ['a)', 'b)', 'c)', 'd)']),
    (7, 1, 'chunhat', [('isotrap', 'ABCD', 'ABCD'), ('rect', 'MNPQ', 'MNPQ'), ('para', 'EFGH', 'EFGH'), ('diamond', 'IJKL', 'IJKL')], 'diag', ['a)', 'b)', 'c)', 'd)']),
    (8, 1, 'thoi', [('rect', 'MNPQ', 'MNPQ'), ('para', 'ABCD', 'ABCD'), ('diamond', 'EFGH', 'EFGH'), ('isotrap', 'IJKL', 'IJKL')], 'sides', None),
    (11, 0, 'thangcan', [('rect', 'ABCD', 'ABCD'), ('para', 'EFGH', 'EFGH'), ('diamond', 'KIMN', 'KIMN'), ('isotrap', 'PQRS', 'PQRS')], 'vertices', None),
    (11, 1, 'thangcan', [('para', 'ABCD', 'ABCD'), ('isotrap', 'EFGH', 'EFGH'), ('triangle', 'MNP', 'MNP'), ('diamond', 'IJKL', 'IJKL')], 'vertices', None),
    (12, 1, 'thangcan', [('diamond', 'ABCD', 'ABCD'), ('triangle', 'EFG', 'EFG'), ('para', 'MNPQ', 'MNPQ'), ('isotrap', 'IJKL', 'IJKL')], 'sides', None),
]


def bai6(code):
    L6 = 'g6/triangles-squares-hexagons'
    for de, var, ask, panels, wording, captions in SHAPES6:
        for kind, drawn, named in panels:
            assert (not drawn and not named) or same_cycle(list(drawn), list(named)), (de, var, drawn, named)
        name = f'{code}-de{de:02d}{"-bt" if var else ""}-bai6.svg'
        text, w = figs.shapes_figure([(k, list(d)) for k, d, _ in panels], f'Các hình của Đề {de} Bài 6', captions)
        figs.save(OUTDIR, name, text)
        target = ASK[ask]
        idx = [i for i, (k, _, _) in enumerate(panels) if k == target]
        assert len(idx) == 1, (de, var)
        i = idx[0]
        label = f'Hình {captions[i]}' if captions else f'Hình {i + 1}'
        kind, _, nm = panels[i]
        shape = NAME[kind]
        sides = [nm[j] + nm[(j + 1) % 4] for j in range(4)]
        diags = [nm[0] + nm[2], nm[1] + nm[3]]
        pic = img(name, w, f'Các hình của đề bài, đánh số {"a) đến " + captions[-1] if captions else "Hình 1 đến Hình " + str(len(panels))}')
        if wording == 'sides':
            prompt = f'Trong các hình dưới đây, hình nào là {shape}? Hãy nêu tên các cạnh và các đường chéo của {shape} đó.\n\n{pic}'
            ask_text = f'Các cạnh của {shape} ${nm}$ là ' + ', '.join(f'${s}$' for s in sides) + '.'
        elif wording == 'ab':
            prompt = f'Cho các hình vẽ sau:\n\n{pic}\n\na) Hình nào là {shape}?\n\nb) Chỉ ra các cạnh, các đường chéo của {shape} đó.'
            ask_text = f'b) Các cạnh của {shape} ${nm}$ là ' + ', '.join(f'${s}$' for s in sides) + '.'
        elif wording == 'diag':
            prompt = f'Quan sát các hình sau và cho biết hình nào là {shape}. Nêu tên các đường chéo của hình đó.\n\n{pic}'
            ask_text = ''
        else:  # vertices
            prompt = f'Trong các hình dưới đây, hình nào là {shape}? Hãy nêu tên các đỉnh và các đường chéo của {shape} đó.\n\n{pic}'
            ask_text = f'Các đỉnh của {shape} ${nm}$ là ' + ', '.join(f'${c}$' for c in nm) + '.'
        others = [NAME[k] for j, (k, _, _) in enumerate(panels) if j != i]
        lines = [('a) ' if wording == 'ab' else '') + f'{label} {WHY[kind]} nên là {shape} ${nm}$. Các hình còn lại lần lượt là ' + ', '.join(others) + '.']
        if ask_text:
            lines.append(ask_text)
        lines.append(f'Đường chéo là đoạn thẳng nối hai đỉnh đối nhau, nên {shape} ${nm}$ có hai đường chéo là ${diags[0]}$ và ${diags[1]}$.')
        special = [NOTE[(ask, k)] for j, (k, _, _) in enumerate(panels) if j != i and (ask, k) in NOTE]
        if special:
            lines.append(f'*Lưu ý.* {", ".join(special).capitalize()} cũng {WHY[kind]}, nên cũng là những {shape} đặc biệt; '
                         f'trong bài này, hình chỉ là {shape} (không phải ' + ', '.join(special) + f') là {label}.')
        concl = f'{label} là {shape} ${nm}$'
        if wording in ('sides', 'ab'):
            concl += '; các cạnh ' + ', '.join(f'${s}$' for s in sides)
        if wording == 'vertices':
            concl += '; các đỉnh ' + ', '.join(f'${c}$' for c in nm)
        concl += f'; các đường chéo ${diags[0]}$, ${diags[1]}$.'
        lines.append('Vậy ' + concl)
        put(code, de, var, 6, L6, 'NB', f'Nhận biết {shape}, gọi tên cạnh, đường chéo', prompt, concl, '\n\n'.join(lines))

    # Đề 10 biến thể: parallelogram and isosceles trapezoid together
    name = f'{code}-de10-bt-bai6.svg'
    text, w = figs.shapes_figure([('para', list('ABCD')), ('isotrap', list('MNPQ')), ('triangle', list('EFG'))], 'Các hình của Đề 10 Bài 6')
    figs.save(OUTDIR, name, text)
    prompt = ('Quan sát các hình sau và cho biết hình nào là hình bình hành, hình nào là hình thang cân. '
              'Nêu tên các cạnh đáy và các đường chéo của hình thang cân.\n\n' + img(name, w, 'Các hình của đề bài, đánh số Hình 1 đến Hình 3'))
    sol = ('Hình 1 có hai cặp cạnh đối song song và bằng nhau nên là hình bình hành $ABCD$.\n\n'
           'Hình 2 có hai cạnh $MN$ và $QP$ song song, hai cạnh bên $NP$ và $MQ$ bằng nhau nên là hình thang cân $MNPQ$. Hình 3 là tam giác $EFG$.\n\n'
           'Hình thang cân $MNPQ$ có hai cạnh đáy là $MN$ và $QP$; hai đường chéo (nối hai đỉnh đối nhau) là $MP$ và $NQ$.\n\n'
           'Vậy Hình 1 là hình bình hành, Hình 2 là hình thang cân; cạnh đáy $MN$, $QP$; đường chéo $MP$, $NQ$.')
    put(code, 10, 1, 6, 'g6/triangles-squares-hexagons', 'NB', 'Nhận biết hình bình hành, hình thang cân', prompt,
        'Hình 1 là hình bình hành; Hình 2 là hình thang cân $MNPQ$; cạnh đáy $MN$, $QP$; đường chéo $MP$, $NQ$.', sol)

    # regular hexagons
    for de, var, drawn, nm, diag in ((9, 0, 'NPQKLM', 'MNPQKL', 'MQ'), (9, 1, 'ABCDEF', 'ABCDEF', 'AD')):
        name = f'{code}-de09{"-bt" if var else ""}-bai6.svg'
        text, w = figs.hexagon_figure(list(drawn), f'Lục giác đều {nm}')
        figs.save(OUTDIR, name, text)
        assert same_cycle(list(drawn), list(nm))
        sides = [nm[j] + nm[(j + 1) % 6] for j in range(6)]
        mains = [nm[j] + nm[j + 3] for j in range(3)]
        others = [m for m in mains if set(m) != set(diag)]
        prompt = (f'Cho hình lục giác đều ${nm}$ như hình dưới đây (các nét đứt là ba đường chéo chính).\n\n'
                  + img(name, w, f'Lục giác đều {nm} với ba đường chéo chính') + '\n\n'
                  f'a) Nêu tên các cạnh của lục giác đều.\n\nb) Tìm các đoạn thẳng có độ dài bằng đường chéo chính ${diag}$.')
        sol = (f'a) Cạnh của lục giác đều nối hai đỉnh liên tiếp: ' + ', '.join(f'${s}$' for s in sides) + '.\n\n'
               f'b) Lục giác đều ${nm}$ có ba đường chéo chính là ' + ', '.join(f'${m}$' for m in mains) + ', và ba đường chéo chính của lục giác đều bằng nhau.\n\n'
               f'Vậy các đoạn thẳng có độ dài bằng ${diag}$ là ${others[0]}$ và ${others[1]}$.')
        put(code, de, var, 6, 'g6/triangles-squares-hexagons', 'TH', 'Lục giác đều: cạnh, đường chéo chính', prompt,
            f'a) ' + ', '.join(f'${s}$' for s in sides) + f'.\n\nb) ${others[0]}$ và ${others[1]}$.', sol)


# ---------------------------------------------------------------- Bài 7
def bai7(code):
    L7 = 'g6/quadrilateral-perimeter-area'

    def P(de, var, skill, prompt, answer, sol, level='VD'):
        put(code, de, var, 7, L7, level, skill, prompt, answer, sol)

    # lát đá (gạch) + trồng cỏ
    for de, var, who, who2, place, Lm, Wm, n, cm, price, raw in (
            (1, 0, 'Một bác', 'Bác', 'cái sân', 30, 20, 1400, 60, 30000, (600, 2880000)),
            (1, 1, 'Một người', 'Người đó', 'cái sân', 25, 16, 1200, 50, 35000, (400, 3500000)),
            (10, 0, 'Chú', 'Chú', 'sân vườn trước nhà', 25, 15, 1000, 50, 40000, (375, 5000000)),
            (10, 1, 'Một người', 'Người đó', 'sân vườn', 30, 20, 1600, 50, 35000, (600, 7000000))):
        S = Lm * Wm
        tile = F(cm, 100) ** 2
        paved = n * tile
        grass = S - paved
        cost = grass * price
        check((S, cost), raw, f'Đề {de} Bài 7')
        stone = 'đá' if de == 1 else 'gạch'
        prompt = (f'{who} dự định lát {stone} và trồng cỏ xen kẽ cho {place} hình chữ nhật dài ${Lm}$ m, rộng ${Wm}$ m.\n\n'
                  f'a) Tính diện tích {place}.\n\n'
                  f'b) {who2} dùng ${num(n)}$ viên {stone} hình vuông cạnh ${cm}$ cm để lát, phần còn lại trồng cỏ. '
                  f'Hỏi chi phí trồng cỏ là bao nhiêu, biết giá mỗi mét vuông cỏ là {money(price)}?')
        sol = (f'a) Diện tích {place} là ${Lm}\\cdot {Wm}={S}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'b) Đổi ${cm}$ cm $={num(F(cm, 100))}$ m. Diện tích mỗi viên {stone} là ${num(F(cm, 100))}\\cdot {num(F(cm, 100))}={num(tile)}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Diện tích phần lát {stone} là ${num(n)}\\cdot {num(tile)}={num(paved)}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Diện tích phần trồng cỏ là ${S}-{num(paved)}={num(grass)}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Chi phí trồng cỏ là ${num(grass)}\\cdot {num(price)}={num(cost)}$ (đồng).\n\n'
               f'Vậy diện tích {place} là ${S}\\ \\mathrm{{m}}^2$ và chi phí trồng cỏ là {money(cost)}.')
        P(de, var, 'Diện tích hình chữ nhật, hình vuông trong thực tế', prompt, f'a) ${S}\\ \\mathrm{{m}}^2$.\n\nb) {money(cost)}.', sol)

    # flower bed in a yard, the rest tiled
    for de, var, (Lm, Wm), (a, b), cm, price, raw in ((2, 0, (10, 6), (5, 3), 50, 45000, (15, 180, 8100000)),
                                                     (2, 1, (12, 8), (6, 4), 60, 30000, (24, 200, 6000000))):
        name = f'{code}-de02{"-bt" if var else ""}-bai7.svg'
        text, w = figs.rect_inside(Lm, Wm, a, b, f'Khoảng sân {Lm} m × {Wm} m')
        figs.save(OUTDIR, name, text)
        flower = a * b
        rest = Lm * Wm - flower
        tile = F(cm, 100) ** 2
        count = rest / tile
        cost = count * price
        check((flower, count, cost), raw, f'Đề {de} Bài 7')
        prompt = (f'Một khoảng sân hình chữ nhật dài ${Lm}$ m, rộng ${Wm}$ m. Người ta để một phần sân hình chữ nhật dài ${a}$ m, rộng ${b}$ m '
                  'để trồng hoa (phần kẻ sọc), phần còn lại lát gạch.\n\n' + img(name, w, f'Khoảng sân hình chữ nhật, phần trồng hoa kẻ sọc ở giữa') + '\n\n'
                  'a) Tính diện tích phần sân trồng hoa.\n\n'
                  f'b) Nếu lát phần sân còn lại bằng những viên gạch hình vuông cạnh ${cm}$ cm thì cần bao nhiêu tiền mua gạch? '
                  f'Biết mỗi viên gạch giá {money(price)} (coi diện tích khe giữa các viên gạch không đáng kể).')
        sol = (f'a) Diện tích phần trồng hoa là ${a}\\cdot {b}={flower}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'b) Diện tích cả khoảng sân là ${Lm}\\cdot {Wm}={Lm * Wm}\\ (\\mathrm{{m}}^2)$, nên diện tích phần lát gạch là ${Lm * Wm}-{flower}={rest}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Đổi ${cm}$ cm $={num(F(cm, 100))}$ m; diện tích mỗi viên gạch là ${num(F(cm, 100))}\\cdot {num(F(cm, 100))}={num(tile)}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Số viên gạch cần dùng là ${rest}:{num(tile)}={num(count)}$ (viên).\n\n'
               f'Số tiền mua gạch là ${num(count)}\\cdot {num(price)}={num(cost)}$ (đồng).\n\n'
               f'Vậy phần trồng hoa rộng ${flower}\\ \\mathrm{{m}}^2$ và cần {money(cost)} để mua gạch.')
        P(de, var, 'Diện tích hình chữ nhật, số viên gạch lát nền', prompt, f'a) ${flower}\\ \\mathrm{{m}}^2$.\n\nb) {money(cost)}.', sol)

    # rhombus inside a rectangle
    for de, var, ab, bc, other, raw in ((3, 0, 4, 3, 'hoa mười giờ', (12, 6)), (3, 1, 6, 5, 'hoa cúc', (30, 15))):
        name = f'{code}-de03{"-bt" if var else ""}-bai7.svg'
        text, w = figs.rhombus_in_rect(ab, bc, 'Bồn hoa hình chữ nhật ABCD và hình thoi EFGH')
        figs.save(OUTDIR, name, text)
        S = ab * bc
        rh = F(ab * bc, 2)
        rest = S - rh
        check((S, rest), raw, f'Đề {de} Bài 7')
        prompt = (f'Một bồn hoa hình chữ nhật $ABCD$ có các điểm $E$, $F$, $G$, $H$ lần lượt nằm trên các cạnh $AB$, $BC$, $CD$, $DA$ sao cho $EFGH$ là hình thoi '
                  f'(như hình vẽ), biết $AB=HF={ab}$ m và $BC=EG={bc}$ m. Người ta trồng hoa hồng trên phần đất hình thoi $EFGH$, phần đất còn lại trồng {other}.\n\n'
                  + img(name, w, 'Hình chữ nhật ABCD và hình thoi EFGH bên trong') + '\n\n'
                  f'a) Tính diện tích bồn hoa hình chữ nhật $ABCD$.\n\nb) Tính diện tích phần đất trồng {other}.')
        sol = (f'a) Diện tích bồn hoa hình chữ nhật $ABCD$ là $AB\\cdot BC={ab}\\cdot {bc}={S}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'b) Hình thoi $EFGH$ có hai đường chéo $HF={ab}$ m và $EG={bc}$ m, nên diện tích hình thoi là '
               f'$\\dfrac{{1}}{{2}}\\cdot HF\\cdot EG=\\dfrac{{1}}{{2}}\\cdot {ab}\\cdot {bc}={num(rh)}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Diện tích phần trồng {other} là ${S}-{num(rh)}={num(rest)}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Vậy bồn hoa có diện tích ${S}\\ \\mathrm{{m}}^2$; phần trồng {other} có diện tích ${num(rest)}\\ \\mathrm{{m}}^2$.')
        P(de, var, 'Diện tích hình chữ nhật, hình thoi', prompt, f'a) ${S}\\ \\mathrm{{m}}^2$.\n\nb) ${num(rest)}\\ \\mathrm{{m}}^2$.', sol)

    # fence = perimeter − gate
    for de, var, Lm, Wm, gate, price, raw in ((4, 0, 90, 40, 6, 12200, (3600, 3098800)), (4, 1, 80, 50, 4, 15000, (4000, 3840000)),
                                             (6, 1, 100, 60, 4, 14000, (6000, 4424000))):
        S = Lm * Wm
        per = 2 * (Lm + Wm)
        need = per - gate
        cost = need * price
        check((S, cost), raw, f'Đề {de} Bài 7')
        prompt = (f'Một khu vườn hình chữ nhật có chiều dài ${Lm}$ m, chiều rộng ${Wm}$ m, cửa vào khu vườn rộng ${gate}$ m.\n\n'
                  f'a) Tính diện tích khu vườn.\n\n'
                  f'b) Người ta muốn làm hàng rào xung quanh khu vườn bằng dây thép gai (không làm ở phần cửa vào). Biết mỗi mét dây thép gai có giá {money(price)}. '
                  'Hỏi cần bao nhiêu tiền để mua đủ dây thép gai?')
        sol = (f'a) Diện tích khu vườn là ${Lm}\\cdot {Wm}={num(S)}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'b) Chu vi khu vườn là $2\\cdot({Lm}+{Wm})={per}$ (m).\n\n'
               f'Không làm hàng rào ở cửa vào nên độ dài dây thép gai cần dùng là ${per}-{gate}={need}$ (m).\n\n'
               f'Số tiền mua dây thép gai là ${need}\\cdot {num(price)}={num(cost)}$ (đồng).\n\n'
               f'Vậy khu vườn có diện tích ${num(S)}\\ \\mathrm{{m}}^2$ và cần {money(cost)} để mua dây thép gai.')
        P(de, var, 'Chu vi, diện tích hình chữ nhật: làm hàng rào', prompt, f'a) ${num(S)}\\ \\mathrm{{m}}^2$.\n\nb) {money(cost)}.', sol)

    # wall around a garden
    for de, var, Lm, Wm, per_m, price, raw, what in ((5, 0, 20, 15, 50, 5000, (70, 17500000), 'mảnh vườn'),
                                                     (5, 1, 24, 16, 40, 4000, (80, 12800000), 'mảnh đất')):
        per = 2 * (Lm + Wm)
        bricks = per * per_m
        cost = bricks * price
        check((per, cost), raw, f'Đề {de} Bài 7')
        prompt = (f'Một {what} hình chữ nhật có chiều dài ${Lm}$ m, chiều rộng ${Wm}$ m. Người ta muốn xây một bức tường bao quanh {what}.\n\n'
                  'a) Tính chiều dài của bức tường bao quanh (bằng chu vi ' + what + ').\n\n'
                  f'b) Biết mỗi mét chiều dài của bức tường cần ${per_m}$ viên gạch để xây, mỗi viên gạch giá {money(price)}. Tính số tiền mua gạch để xây xong bức tường.')
        sol = (f'a) Chu vi {what} là $2\\cdot({Lm}+{Wm})={per}$ (m), nên bức tường dài ${per}$ m.\n\n'
               f'b) Số viên gạch cần dùng là ${per}\\cdot {per_m}={num(bricks)}$ (viên).\n\n'
               f'Số tiền mua gạch là ${num(bricks)}\\cdot {num(price)}={num(cost)}$ (đồng).\n\n'
               f'Vậy bức tường dài ${per}$ m và cần {money(cost)} để mua gạch.')
        P(de, var, 'Chu vi hình chữ nhật trong thực tế', prompt, f'a) ${per}$ m.\n\nb) {money(cost)}.', sol)

    # boxes of tiles
    for de, var, Lm, Wm, side, per_box, raw in ((7, 0, 15, 9, F(6, 10), 5, 75), (7, 1, 12, 9, F(5, 10), 6, 72)):
        S = Lm * Wm
        tile = side * side
        n = S / tile
        boxes = n / per_box
        check(boxes, raw, f'Đề {de} Bài 7')
        assert n.denominator == 1 and boxes.denominator == 1
        prompt = (f'Sân nhà một gia đình có dạng hình chữ nhật với chiều dài ${Lm}$ m, chiều rộng ${Wm}$ m. Gia đình mua loại gạch lát nền hình vuông cạnh ${num(side)}$ m để lát sân. '
                  f'Biết mỗi thùng có ${per_box}$ viên gạch. Hỏi cần mua bao nhiêu thùng gạch để lát đủ sân (coi khe giữa các viên gạch không đáng kể)?')
        sol = (f'Diện tích sân là ${Lm}\\cdot {Wm}={S}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Diện tích mỗi viên gạch là ${num(side)}\\cdot {num(side)}={num(tile)}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Số viên gạch cần dùng là ${S}:{num(tile)}={num(n)}$ (viên).\n\n'
               f'Số thùng gạch cần mua là ${num(n)}:{per_box}={num(boxes)}$ (thùng).\n\n'
               f'Vậy cần mua ${num(boxes)}$ thùng gạch.')
        P(de, var, 'Diện tích hình chữ nhật, số viên gạch lát nền', prompt, f'${num(boxes)}$ thùng gạch.', sol)

    # tiles + labour
    for de, var, Wm, Lm, cm, tp, lp, raw, room in ((8, 0, 5, 8, 20, 12000, 50000, (1000, 14000000), 'phòng học'),
                                                   (8, 1, 6, 9, 30, 10000, 40000, (600, 8160000), 'phòng')):
        S = Wm * Lm
        tile = F(cm, 100) ** 2
        n = S / tile
        cost = n * tp + S * lp
        check((n, cost), raw, f'Đề {de} Bài 7')
        prompt = (f'Để lát nền một căn {room} hình chữ nhật, người ta dùng loại gạch men hình vuông cạnh ${cm}$ cm.\n\n'
                  f'a) Cần bao nhiêu viên gạch để lát kín nền {room}, biết nền có chiều rộng ${Wm}$ m, chiều dài ${Lm}$ m và phần vữa không đáng kể?\n\n'
                  f'b) Nếu mỗi viên gạch giá {money(tp)} và tiền công lát mỗi mét vuông là {money(lp)} thì số tiền phải trả để lát hết nền {room} là bao nhiêu?')
        sol = (f'a) Diện tích nền {room} là ${Wm}\\cdot {Lm}={S}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Đổi ${cm}$ cm $={num(F(cm, 100))}$ m; diện tích mỗi viên gạch là ${num(F(cm, 100))}\\cdot {num(F(cm, 100))}={num(tile)}\\ (\\mathrm{{m}}^2)$.\n\n'
               f'Số viên gạch cần dùng là ${S}:{num(tile)}={num(n)}$ (viên).\n\n'
               f'b) Tiền mua gạch là ${num(n)}\\cdot {num(tp)}={num(n * tp)}$ (đồng).\n\n'
               f'Tiền công lát nền là ${S}\\cdot {num(lp)}={num(S * lp)}$ (đồng).\n\n'
               f'Tổng số tiền phải trả là ${num(n * tp)}+{num(S * lp)}={num(cost)}$ (đồng).\n\n'
               f'Vậy cần ${num(n)}$ viên gạch và phải trả {money(cost)}.')
        P(de, var, 'Diện tích hình chữ nhật, chi phí lát nền', prompt, f'a) ${num(n)}$ viên.\n\nb) {money(cost)}.', sol)

    # area given directly
    for de, var, S, tile, price, raw in ((9, 0, 40, F(25, 100), 140000, (160, 5600000)), (9, 1, 36, F(36, 100), 150000, (100, 5400000))):
        n = S / tile
        cost = S * price
        check((n, cost), raw, f'Đề {de} Bài 7')
        prompt = (f'Để lát gạch nền một căn phòng có diện tích ${S}\\ \\mathrm{{m}}^2$, người ta dùng loại gạch có kích thước như nhau, diện tích mỗi viên gạch là ${num(tile)}\\ \\mathrm{{m}}^2$.\n\n'
                  'a) Tính số viên gạch vừa đủ để lát nền căn phòng.\n\n'
                  f'b) Đơn vị thi công báo giá lát nền là {money(price)} cho mỗi mét vuông. Để lát hết nền căn phòng cần bao nhiêu tiền?')
        sol = (f'a) Số viên gạch cần dùng là ${S}:{num(tile)}={num(n)}$ (viên).\n\n'
               f'b) Số tiền cần trả là ${S}\\cdot {num(price)}={num(cost)}$ (đồng).\n\n'
               f'Vậy cần ${num(n)}$ viên gạch và {money(cost)}.')
        P(de, var, 'Diện tích, số viên gạch và chi phí lát nền', prompt, f'a) ${num(n)}$ viên.\n\nb) {money(cost)}.', sol)

    # Đề 11 biến thể, rewritten so that the shape claim is not needed: 6 isosceles trapezoids of stone on a wall
    Lm, Wm, a, b, h, price = 10, 6, 2, 4, 2, 400000
    S = Lm * Wm
    one = F((a + b) * h, 2)
    stone = 6 * one
    wood = S - stone
    cost = wood * price
    check((S, cost), (60, 9600000), 'Đề 11 Bài 7 biến thể')
    prompt = (f'Một bức tường trang trí hình chữ nhật dài ${Lm}$ m, rộng ${Wm}$ m.\n\n'
              'a) Tính diện tích bức tường.\n\n'
              f'b) Người ta gắn lên tường $6$ tấm đá trang trí giống nhau, mỗi tấm có dạng hình thang cân với hai đáy dài ${a}$ m và ${b}$ m, chiều cao ${h}$ m; '
              f'phần tường còn lại được ốp gỗ. Tính số tiền mua gỗ, biết mỗi mét vuông gỗ giá {money(price)}.')
    sol = (f'a) Diện tích bức tường là ${Lm}\\cdot {Wm}={S}\\ (\\mathrm{{m}}^2)$.\n\n'
           f'b) Diện tích mỗi tấm đá hình thang cân là $\\dfrac{{({a}+{b})\\cdot {h}}}{{2}}={num(one)}\\ (\\mathrm{{m}}^2)$.\n\n'
           f'Diện tích $6$ tấm đá là $6\\cdot {num(one)}={num(stone)}\\ (\\mathrm{{m}}^2)$.\n\n'
           f'Diện tích phần ốp gỗ là ${S}-{num(stone)}={num(wood)}\\ (\\mathrm{{m}}^2)$.\n\n'
           f'Số tiền mua gỗ là ${num(wood)}\\cdot {num(price)}={num(cost)}$ (đồng).\n\n'
           f'Vậy bức tường có diện tích ${S}\\ \\mathrm{{m}}^2$ và cần {money(cost)} để mua gỗ.')
    P(11, 1, 'Diện tích hình chữ nhật, hình thang cân', prompt, f'a) ${S}\\ \\mathrm{{m}}^2$.\n\nb) {money(cost)}.', sol)

    # Đề 12 biến thể: grass strip along the fence, inside the garden
    Lm, Wm, wstrip, gate, price = 14, 10, 1, 2, 400000
    S = Lm * Wm
    inner = (Lm - 2 * wstrip) * (Wm - 2 * wstrip)
    strip = S - inner
    grass = strip - gate * wstrip
    cost = grass * price
    check((S, cost), (140, 16800000), 'Đề 12 Bài 7 biến thể')
    prompt = (f'Một khu vườn hình chữ nhật có chiều rộng ${Wm}$ m và chiều dài ${Lm}$ m.\n\n'
              'a) Tính diện tích khu vườn.\n\n'
              f'b) Người ta trồng cỏ thành một dải rộng ${wstrip}$ m chạy sát hàng rào ở phía bên trong khu vườn, trừ phần lối vào ở cổng '
              f'(phần lối vào là hình chữ nhật rộng ${gate}$ m, dài ${wstrip}$ m, không trồng cỏ). Biết mỗi mét vuông cỏ giá {money(price)}. Tính số tiền mua cỏ.')
    sol = (f'a) Diện tích khu vườn là ${Lm}\\cdot {Wm}={S}\\ (\\mathrm{{m}}^2)$.\n\n'
           f'b) Phần vườn ở giữa, phía trong dải cỏ, là hình chữ nhật có chiều dài ${Lm}-2\\cdot {wstrip}={Lm - 2}$ (m) và chiều rộng ${Wm}-2\\cdot {wstrip}={Wm - 2}$ (m), '
           f'nên có diện tích ${Lm - 2}\\cdot {Wm - 2}={inner}\\ (\\mathrm{{m}}^2)$.\n\n'
           f'Diện tích cả dải đất sát hàng rào là ${S}-{inner}={strip}\\ (\\mathrm{{m}}^2)$.\n\n'
           f'Bỏ phần lối vào ${gate}\\cdot {wstrip}={gate * wstrip}\\ (\\mathrm{{m}}^2)$, diện tích trồng cỏ là ${strip}-{gate * wstrip}={grass}\\ (\\mathrm{{m}}^2)$.\n\n'
           f'Số tiền mua cỏ là ${grass}\\cdot {num(price)}={num(cost)}$ (đồng).\n\n'
           f'Vậy khu vườn có diện tích ${S}\\ \\mathrm{{m}}^2$ và cần {money(cost)} để mua cỏ.')
    P(12, 1, 'Diện tích hình chữ nhật, dải đất quanh vườn', prompt, f'a) ${S}\\ \\mathrm{{m}}^2$.\n\nb) {money(cost)}.', sol)
