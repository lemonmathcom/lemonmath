"""Hình và bảng thay cho phần vẽ bằng kí tự trong bộ Toán tư duy tiểu học (mỗi ngôn ngữ một bản)."""
import os
INK, SUB, LINE, GREEN, YEL, BLUE = '#22313a', '#5b6b73', '#2f6f4f', '#2f8f5b', '#ffd95a', '#dcecff'
DIR = 'assets/img/toan-tu-duy'
SVG = {}

def esc(t): return str(t).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
def text(x, y, t, size=18, anchor='middle', color=INK, weight='400', style=''):
    return '<text x="%g" y="%g" font-size="%g" text-anchor="%s" fill="%s" font-weight="%s"%s>%s</text>' % (x, y, size, anchor, color, weight, ' font-style="italic"' if style else '', esc(t))
def line(a, b, c, d, w=2.5, color=INK, dash='', arrow=''):
    return '<line x1="%g" y1="%g" x2="%g" y2="%g" stroke="%s" stroke-width="%g" stroke-linecap="round"%s%s/>' % (a, b, c, d, color, w, ' stroke-dasharray="%s"' % dash if dash else '', ' marker-end="url(#a)"' if arrow else '')
def rect(x, y, w, h, fill='#fff', color=INK, sw=2, r=0): return '<rect x="%g" y="%g" width="%g" height="%g" rx="%g" fill="%s" stroke="%s" stroke-width="%g"/>' % (x, y, w, h, r, fill, color, sw)
def dot(x, y, r=5, fill=INK): return '<circle cx="%g" cy="%g" r="%g" fill="%s"/>' % (x, y, r, fill)
def brace_down(x1, x2, y, t, h=12):
    m = (x1 + x2) / 2
    return '<path d="M%g %g v%g H%g v%g M%g %g H%g v-%g" fill="none" stroke="%s" stroke-width="2"/>' % (x1, y, h, m, h * .7, m, y + h, x2, h, SUB) + text(m, y + h * 1.7 + 20, t, 17, color=INK, weight='600')
def brace_right(y1, y2, x, t, w=12):
    m = (y1 + y2) / 2
    return '<path d="M%g %g h%g V%g h%g M%g %g V%g h-%g" fill="none" stroke="%s" stroke-width="2"/>' % (x, y1, w, m, w * .7, x + w, m, y2, w, SUB) + text(x + w * 1.7 + 8, m + 6, t, 18, 'start', weight='600')

def fig(key, w, h, draw, alt):
    """draw(lang) -> svg body; alt = {vi, en}"""
    out = {}
    for g in ('vi', 'en'):
        name = '%s-%s.svg' % (key, g)
        SVG[name] = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" role="img" font-family="\'Be Vietnam Pro\', Arial, \'Helvetica Neue\', sans-serif"><title>%s</title>'
            '<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="%s"/></marker></defs>'
            '<rect width="100%%" height="100%%" rx="12" fill="#fff"/>%s</svg>\n') % (w, h, w, h, esc(alt[g]), GREEN, draw(g))
        out[g] = '![%s](/%s/%s)' % (alt[g], DIR, name)
    return out

def bars(rows, unit, x0=110, y0=26, gap=54, h=30):
    """rows: (label, [(units, text, extra?)]) -> svg, positions"""
    s, pos = '', []
    for i, (lab, parts) in enumerate(rows):
        x, y = x0, y0 + i * gap
        s += text(x0 - 14, y + h / 2 + 6, lab, 18, 'end', weight='600')
        for n, t, extra in parts:
            s += rect(x, y, n * unit, h, YEL if extra else BLUE) + (text(x + n * unit / 2, y + h / 2 + 6, t, 17) if t else ''); x += n * unit
        pos.append((x, y, y + h))
    return s, pos

def trees(g):
    s = line(26, 74, 26 + 47 * 8, 74, 3, LINE)
    for i in range(9):
        x = 26 + 47 * i
        s += line(x, 74, x, 54, 4, '#8a5a2b') + '<circle cx="%d" cy="40" r="15" fill="%s"/>' % (x, GREEN) + text(x, 98, 5 * i, 17)
        if i < 8: s += text(x + 23.5, 69, '5 m', 14, color=SUB)
    return s + text(434, 98, 'm', 17)
def strikes(g):
    s = ''
    for i in range(4):
        x = 60 + 130 * i
        s += dot(x, 44, 17, YEL) + text(x, 50, i + 1, 17, weight='600')
        if i < 3: s += line(x + 24, 44, x + 106, 44, 2.5, GREEN) + text(x + 65, 34, ('khoảng %d' if g == 'vi' else 'gap %d') % (i + 1), 15, color=SUB)
    return s + text(255, 92, '4 tiếng chuông, 3 khoảng nghỉ' if g == 'vi' else '4 strikes, 3 gaps', 16)
def sticks(g):
    s, x = '', 40
    for n, k in ((1, 4), (2, 7), (3, 10)):
        for j in range(n + 1): s += line(x + 50 * j, 28, x + 50 * j, 72, 4, '#b5651d')
        for j in range(n): s += line(x + 50 * j + 4, 25, x + 50 * j + 46, 25, 4, '#b5651d') + line(x + 50 * j + 4, 75, x + 50 * j + 46, 75, 4, '#b5651d')
        s += text(x + 25 * n, 104, ('Hình %d' if g == 'vi' else 'Figure %d') % n, 16, weight='600') + text(x + 25 * n, 126, ('%d que' if g == 'vi' else '%d sticks') % k, 16, color=SUB)
        x += 50 * n + 70
    return s
def stairs(g):
    s = ''
    for n in (1, 2, 3):
        x = 60 + 170 * (n - 1)
        for r in range(n):
            for c in range(r + 1): s += dot(x + 26 * c, 30 + 26 * r, 9, GREEN)
        s += text(x + 26, 128, ('Hình %d' if g == 'vi' else 'Figure %d') % n, 16, weight='600')
    return s
def points(names, w=560):
    def d(g):
        s = line(40, 40, w - 40, 40, 3); k = (w - 80) / (len(names) - 1)
        for i, n in enumerate(names): s += dot(40 + k * i, 40, 6, GREEN) + text(40 + k * i, 72, n, 19, weight='600')
        return s
    return d
def fan(names):
    def d(g):
        n = len(names); xs = [40 + 400 * i / (n - 1) for i in range(n)]; top = (240, 34)
        s = line(xs[0], 200, xs[-1], 200, 3) + ''.join(line(top[0], top[1], x, 200, 2.5) for x in xs)
        return s + text(240, 24, 'A', 19, weight='600') + ''.join(text(x, 224, t, 19, weight='600') for x, t in zip(xs, names))
    return d
def grid(r, c):
    def d(g): return ''.join(rect(20 + 70 * j, 16 + 70 * i, 70, 70, BLUE) for i in range(r) for j in range(c))
    return d
def cut(g):
    A, xs = (240, 34), [40, 160, 300, 440]; y = 122; t = (y - 34) / (210 - 34)
    ms = [240 + (x - 240) * t for x in xs]
    s = line(xs[0], 210, xs[-1], 210, 3) + line(ms[0], y, ms[-1], y, 3, GREEN) + ''.join(line(A[0], A[1], x, 210, 2.5) for x in xs) + text(240, 24, 'A', 19, weight='600')
    s += ''.join(text(x, 234, n, 19, weight='600') for x, n in zip(xs, 'BDEC'))
    return s + text(ms[0] - 16, y - 4, 'M', 18, weight='600') + text(ms[1] - 14, y - 8, 'P', 18, weight='600') + text(ms[2] + 15, y - 8, 'Q', 18, weight='600') + text(ms[3] + 16, y - 4, 'N', 18, weight='600')
def queue(g):
    s = ''
    for i in range(14):
        x = 24 + 31 * i; me = i == 5
        s += dot(x, 70, 13, YEL if me else BLUE) + (text(x, 76, 'L', 17, weight='700') if me else '')
        if i <= 5: s += text(x, 48, i + 1, 17, color=GREEN)
        if i >= 5: s += text(x, 106, 14 - i, 17, color='#b5531d')
    return s + text(12, 20, 'Đầu hàng' if g == 'vi' else 'Front', 17, 'start', weight='600') + text(438, 20, 'Cuối hàng' if g == 'vi' else 'Back', 17, 'end', weight='600') + text(225, 136, 'L là Lan' if g == 'vi' else 'L is Lan', 17, color=SUB)
def outfits(g):
    top = [('đỏ', 'red'), ('xanh', 'blue'), ('trắng', 'white')]; low = [('đen', 'black'), ('bò', 'jeans')]; k = 0 if g == 'vi' else 1
    s = ''
    for i, t in enumerate(top):
        y = 48 + 76 * i
        s += rect(30, y - 20, 130, 40, BLUE, r=10) + text(95, y + 6, ('áo ' + t[0]) if k == 0 else t[1] + ' shirt', 17)
        for j, b in enumerate(low):
            yy = y - 18 + 36 * j
            s += line(162, y, 246, yy, 2.5, GREEN) + rect(250, yy - 15, 150, 30, '#fff7d6', r=8) + text(325, yy + 6, ('quần ' + b[0]) if k == 0 else (b[1] if j else 'black trousers'), 16)
    return s
def model(rows_vi, rows_en, unit, tail, x0=110):
    def d(g):
        s, p = bars(rows_vi if g == 'vi' else rows_en, unit, x0); return s + tail(g, p, x0)
    return d
def cars(g):
    s = line(30, 92, 410, 92, 3) + dot(30, 92, 6, GREEN) + dot(410, 92, 6, GREEN) + text(30, 122, 'A', 19, weight='600') + text(410, 122, 'B', 19, weight='600')
    s += text(30, 34, 'ô tô 50 km/giờ' if g == 'vi' else 'car 50 km/h', 17, 'start') + line(36, 62, 176, 62, 3, GREEN, arrow=1)
    s += text(412, 34, 'xe máy 25 km/giờ' if g == 'vi' else 'motorbike 25 km/h', 17, 'end') + line(404, 62, 334, 62, 3, GREEN, arrow=1)
    return s + text(220, 122, '150 km', 18, weight='600')
def train(g):
    s = ''
    for i, (y, x) in enumerate(((50, 15), (142, 325))): # 1 m = 0.5 px
        s += text(15, y - 22, (('Lúc đầu' if i == 0 else 'Lúc cuối') if g == 'vi' else ('Start' if i == 0 else 'End')), 17, 'start', SUB, '600')
        s += rect(107, y + 16, 216, 10, '#d9d9d9') + text(215, y + 48, 'cầu 420 m' if g == 'vi' else 'bridge 420 m', 17)
        s += rect(x, y - 12, 92, 28, YEL, r=6) + text(x + 46, y + 8, 'tàu 180 m' if g == 'vi' else 'train 180 m', 16)
    return s + line(107, 216, 415, 216, 3, GREEN, arrow=1) + text(230, 244, ('Đầu tàu đi được: ' if g == 'vi' else 'The front travels: ') + '420 + 180 = 600 m', 17, weight='600')

def tbl(head, rows): return '| ' + ' | '.join(head) + ' |\n|' + '---|' * len(head) + '\n' + '\n'.join('| ' + ' | '.join(map(str, r)) + ' |' for r in rows)
def both(vi, en): return {'vi': vi, 'en': en}
T = lambda vi, en, w=0: (vi, en)

F = {}
F['tu-duy-02', 0] = fig('trong-cay', 450, 114, trees, both('Chín cây trồng cách nhau 5 m trên đoạn đường dài 40 m', 'Nine trees planted 5 m apart along a 40 m path'))
F['tu-duy-02', 1] = fig('tieng-chuong', 510, 108, strikes, both('Bốn tiếng chuông có ba khoảng nghỉ ở giữa', 'Four strikes with three gaps between them'))
a = fig('que-diem', 520, 140, sticks, both('Que diêm xếp thành 1, 2 và 3 hình vuông: 4 que, 7 que, 10 que', 'Matchsticks making 1, 2 and 3 squares: 4, 7 and 10 sticks'))
F['tu-duy-03', 0], F['tu-duy-03', 1] = {'en': a['en']}, {'vi': a['vi']}
F['tu-duy-03', 2] = fig('bac-thang', 500, 142, stairs, both('Ba hình bậc thang bằng chấm tròn: 1, 3 và 6 chấm', 'Three staircase figures made of 1, 3 and 6 dots'))
F['tu-duy-04', 0] = fig('nam-diem', 560, 88, points('ABCDE'), both('Năm điểm A, B, C, D, E trên một đường thẳng', 'Five points A, B, C, D, E on a line'))
F['tu-duy-04', 1] = fig('hinh-quat', 480, 236, fan('BDEGC'), both('Tam giác ABC, từ A kẻ đoạn thẳng tới D, E, G trên cạnh BC', 'Triangle ABC with segments from A to D, E, G on BC'))
F['tu-duy-04', 2] = fig('bang-giay', 320, 102, grid(1, 4), both('Băng giấy gồm 4 ô vuông trong một hàng', 'A strip of 4 squares in one row'))
F['tu-duy-04', 3] = fig('luoi-2x3', 250, 172, grid(2, 3), both('Hình chữ nhật chia thành 2 hàng, 3 cột ô vuông', 'A rectangle divided into 2 rows and 3 columns of squares'))
F['tu-duy-04', 4] = fig('tam-giac-mn', 480, 246, cut, both('Tam giác ABC có D, E trên BC, đoạn MN song song với BC cắt AD tại P, cắt AE tại Q', 'Triangle ABC with D, E on BC and MN parallel to BC crossing AD at P and AE at Q'))
gaps = '$$1\\ \\square\\ 2\\ \\square\\ 3\\ \\square\\ 4\\ \\square\\ 5\\ \\square\\ 6$$'
F['tu-duy-05', 0], F['tu-duy-05', 1] = {'en': gaps}, {'vi': gaps}
F['tu-duy-06', 0] = fig('xep-hang', 450, 150, queue, both('Hàng 14 bạn, Lan đứng thứ 6 từ đầu hàng và thứ 9 từ cuối hàng', 'A line of 14 people with Lan 6th from the front and 9th from the back'))
F['tu-duy-07', 0] = both(tbl(['Giai đoạn', 'An', 'Bình', 'Cường'], [['Lúc đầu', 33, 21, 18], ['Sau khi An cho', 12, 42, 18], ['Sau khi Bình cho', 12, 24, 36], ['Lúc cuối', 24, 24, 24]]),
    tbl(['Stage', 'An', 'Bình', 'Cường'], [['At first', 33, 21, 18], ['After An gives', 12, 42, 18], ['After Bình gives', 12, 24, 36], ['At the end', 24, 24, 24]]))
F['tu-duy-08', 0] = fig('so-do-cay', 430, 256, outfits, both('Sơ đồ cây: 3 cái áo, mỗi áo đi với 2 cái quần', 'Tree diagram: 3 shirts, each with 2 pairs of trousers'))
ways = [[1, 2, 0, 0, '20'], [2, 1, 2, 0, '10 + 10 = 20'], [3, 1, 0, 5, '10 + 10 = 20'], [4, 0, 4, 0, '20'], [5, 0, 2, 5, '10 + 10 = 20'], [6, 0, 0, 10, '20']]
F['tu-duy-08', 1] = both(tbl(['Cách', 'Tờ 10 nghìn', 'Tờ 5 nghìn', 'Tờ 2 nghìn', 'Thử lại'], ways), tbl(['Way', '10 nghìn', '5 nghìn', '2 nghìn', 'Check'], ways))
nums = [[3, '305, 308, 350, 358, 380, 385'], [5, '503, 508, 530, 538, 580, 583'], [8, '803, 805, 830, 835, 850, 853']]
F['tu-duy-08', 2] = both(tbl(['Chữ số hàng trăm', 'Các số'], nums), tbl(['Hundreds digit', 'Numbers'], nums))
F['tu-duy-09', 0] = fig('hon-kem', 480, 124, model([('An', [(11, '', 0), (4, '8', 1)]), ('Bình', [(11, '', 0)])], [('An', [(11, '', 0), (4, '8', 1)]), ('Bình', [(11, '', 0)])], 18, lambda g, p, x: brace_right(p[0][1], p[1][2], p[0][0] + 14, '46')),
    both('Sơ đồ đoạn thẳng: An hơn Bình 8, tổng 46', 'Bar model: An has 8 more than Bình, 46 in total'))
F['tu-duy-09', 1] = fig('gap-ba', 520, 124, model([('Đoạn ngắn', [(1, '', 0)]), ('Đoạn dài', [(1, '', 0)] * 3)], [('Short', [(1, '', 0)]), ('Long', [(1, '', 0)] * 3)], 84, lambda g, p, x: brace_right(p[0][1], p[1][2], p[1][0] + 14, '84 cm'), 130),
    both('Đoạn ngắn 1 phần, đoạn dài 3 phần, tổng 84 cm', 'Short piece 1 unit, long piece 3 units, 84 cm in total'))
F['tu-duy-09', 2] = fig('hieu-hai-phan', 440, 156, model([('Mai', [(1, '', 0)] * 3), ('Lan', [(1, '', 0)])], [('Mai', [(1, '', 0)] * 3), ('Lan', [(1, '', 0)])], 90, lambda g, p, x: brace_down(p[1][0], p[0][0], p[1][1] + 8, 'hiệu = 2 phần' if g == 'vi' else 'difference = 2 units')),
    both('Mai 3 phần, Lan 1 phần, hiệu 2 phần', 'Mai 3 units, Lan 1 unit, difference 2 units'))
F['tu-duy-10', 0] = fig('tuoi-bo-con', 520, 124, model([('Bố', [(5, '', 0), (13, '30', 1)]), ('Con', [(5, '', 0)])], [('Father', [(5, '', 0), (13, '30', 1)]), ('Son', [(5, '', 0)])], 16, lambda g, p, x: brace_right(p[0][1], p[1][2], p[0][0] + 14, '52')),
    both('Tuổi bố hơn tuổi con 30, tổng 52', 'The father is 30 years older, 52 in total'))
F['tu-duy-10', 1] = fig('tuoi-ba-chau', 500, 156, model([('Minh', [(1, '', 0)]), ('Bà', [(1, '', 0)] * 4)], [('Minh', [(1, '', 0)]), ('Grandma', [(1, '', 0)] * 4)], 80, lambda g, p, x: brace_down(p[0][0], p[1][0], p[1][2] + 6, 'hiệu 54 tuổi' if g == 'vi' else 'difference 54')),
    both('Lúc đó tuổi Minh 1 phần, tuổi bà 4 phần, hiệu 54 tuổi', 'At that time Minh is 1 unit, his grandmother 4 units, difference 54'))
legs = [[0, 20, 40], [1, 19, 42], [2, 18, 44], ['…', '…', '…'], ['**8**', '**12**', '**56**']]
F['tu-duy-11', 0] = both(tbl(['Chó', 'Gà', 'Chân'], legs), tbl(['Dogs', 'Chickens', 'Legs'], legs))
F['tu-duy-12', 0] = both('- 3 cái bút + 2 quyển sách = 35 (nghìn đồng)\n- 3 cái bút + (2 + 2) cái bút = 35\n- 7 cái bút = 35', '- 3 pens + 2 books = 35 (nghìn đồng)\n- 3 pens + (2 + 2) pens = 35\n- 7 pens = 35')
F['tu-duy-12', 1] = both('- Lan: 2 kg táo + 3 kg cam = 170 (nghìn đồng)\n- Mai: 2 kg táo + 1 kg cam = 110\n- Hiệu: 2 kg cam = 60', '- Lan: 2 kg apples + 3 kg oranges = 170 (nghìn đồng)\n- Mai: 2 kg apples + 1 kg oranges = 110\n- Difference: 2 kg oranges = 60')
F['tu-duy-12', 2] = both(tbl(['Lần mua', 'Bánh', 'Nước', 'Số tiền (nghìn đồng)'], [['Thứ nhất', 4, 3, 72], ['Thứ hai', 2, 5, 64], ['Gấp đôi lần thứ hai', 4, 10, 128], ['Hiệu', 0, 7, 56]]),
    tbl(['Purchase', 'Cakes', 'Drinks', 'Cost (nghìn đồng)'], [['First', 4, 3, 72], ['Second', 2, 5, 64], ['Second doubled', 4, 10, 128], ['Difference', 0, 7, 56]]))
F['tu-duy-13', 0] = both(tbl(['', 'Mèo', 'Chó', 'Cá vàng'], [['An', '✗', '✗', '✓'], ['Bình', '✗', '✓', '✗'], ['Mai', '✓', '✗', '✗']]), tbl(['', 'Cat', 'Dog', 'Goldfish'], [['An', '✗', '✗', '✓'], ['Bình', '✗', '✓', '✗'], ['Mai', '✓', '✗', '✗']]))
club = [['Lan', '✗', '✓', '✗', '✗'], ['Huy', '✗', '✗', '✗', '✓'], ['Minh', '✓', '✗', '✗', '✗'], ['Thảo', '✗', '✗', '✓', '✗']]
F['tu-duy-13', 1] = both(tbl(['', 'Bơi', 'Cờ vua', 'Bóng đá', 'Cầu lông'], club), tbl(['', 'Swimming', 'Chess', 'Football', 'Badminton'], club))
F['tu-duy-13', 2] = both(tbl(['Nếu người làm vỡ là', 'Câu của Mai', 'Câu của Bảo', 'Câu của Khoa', 'Số câu đúng'], [['Mai', 'sai', 'đúng', 'đúng', '2 ✗'], ['Bảo', 'đúng', 'sai', 'đúng', '2 ✗'], ['Khoa', 'sai', 'đúng', 'sai', '1 ✓']]),
    tbl(['If the culprit is', 'Mai says', 'Bảo says', 'Khoa says', 'True sentences'], [['Mai', 'false', 'true', 'true', '2 ✗'], ['Bảo', 'true', 'false', 'true', '2 ✗'], ['Khoa', 'false', 'true', 'false', '1 ✓']]))
F['tu-duy-15', 0] = fig('hai-xe', 440, 138, cars, both('Ô tô đi từ A với vận tốc 50 km/giờ, xe máy đi từ B với vận tốc 25 km/giờ, hai thị trấn cách nhau 150 km', 'A car leaves A at 50 km/h and a motorbike leaves B at 25 km/h, 150 km apart'))
F['tu-duy-15', 1] = fig('tau-qua-cau', 440, 262, train, both('Tàu dài 180 m qua cầu dài 420 m, đầu tàu đi 600 m', 'A 180 m train crossing a 420 m bridge: the front travels 600 m'))
st = [['(4, 0)', '(0, 7)'], ['(0, 4)', '(4, 7)', '(4, 3)'], ['(4, 4)', '(0, 3)'], ['(1, 7)', '(3, 0)'], ['(1, 0)', '(3, 7)'], ['(0, 1)', '**(4, 6)**']]
F['tu-duy-16', 0] = both(tbl(['Sau', '(bình 4 lít, bình 7 lít)'], [['%d bước' % (i + 1), ', '.join(x) + (', có 6 lít' if i == 5 else '')] for i, x in enumerate(st)]), tbl(['After', '(4-litre jug, 7-litre jug)'], [['%d step%s' % (i + 1, 's' if i else ''), ', '.join(x) + (', 6 litres appear' if i == 5 else '')] for i, x in enumerate(st)]))
FENCE = F

def write_svgs(root):
    d = os.path.join(root, DIR); os.makedirs(d, exist_ok=True)
    for n, s in SVG.items(): open(os.path.join(d, n), 'w', encoding='utf-8', newline='\n').write(s)
