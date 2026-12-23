"""Đề ôn thi vào lớp 10 môn Toán theo cấu trúc đề tuyển sinh của Hà Nội năm 2025, 2026 (5 bài tự luận, 120 phút):
I (1,5): thống kê, xác suất · II (1,5): biểu thức chứa căn · III (2,5): lập phương trình, hệ phương trình, Viète ·
IV (4,0): hình học không gian thực tế, hình học phẳng với đường tròn · V (0,5): bài toán tối ưu thực tế.
Mỗi bài là một câu tự luận; điểm từng ý ghi trong lời giải."""
from common import *

G = 'g9/'
PI = '3{,}14'


def pt(x):
    return '$%s$ điểm' % x


# ---------- Bài I: thống kê, xác suất ----------
STAT = [
    ('Chiều cao (cm)', 'chiều cao của $%d$ học sinh lớp 9', [145, 150, 155, 160, 165, 170], 'có chiều cao từ $%d$ cm trở lên'),
    ('Thời gian (phút)', 'thời gian đi từ nhà đến trường của $%d$ học sinh', [5, 10, 15, 20, 25, 30], 'cần từ $%d$ phút trở lên'),
    ('Khối lượng (kg)', 'khối lượng của $%d$ học sinh lớp 9', [40, 45, 50, 55, 60, 65], 'nặng từ $%d$ kg trở lên'),
    ('Điểm số', 'điểm bài kiểm tra Toán (thang điểm $100$) của $%d$ học sinh', [50, 60, 70, 80, 90, 100], 'đạt từ $%d$ điểm trở lên'),
]
CARDS = [('chia hết cho $3$', lambda x: x % 3 == 0), ('là số nguyên tố', is_prime), ('là số chẵn', lambda x: x % 2 == 0),
         ('chia hết cho $4$', lambda x: x % 4 == 0), ('là số chính phương', lambda x: int(x ** .5) ** 2 == x)]


def bai1(p, k):
    r = p.rng
    head, what, cuts, more = STAT[k % len(STAT)]
    N = r.choice([40, 50])
    while True:
        f = [r.randint(3, 16) for _ in range(5)]
        if sum(f) == N and len(set(f)) >= 4:
            break
        f = [max(2, x + (N - sum(f)) // 5) for x in f]
        f[2] += N - sum(f)
        if sum(f) == N and min(f) >= 2 and len(set(f)) >= 4:
            break
    j = r.randint(2, 4)                                     # "từ cuts[j] trở lên"
    i = r.randint(0, 4)                                     # nhóm hỏi tần số tương đối
    above = sum(f[j:])
    pct = F(100 * f[i], N)
    rows = '| %s | %s |\n|:---:|%s\n| Tần số | %s |' % (
        head, ' | '.join('$[%d;%d)$' % (cuts[t], cuts[t + 1]) for t in range(5)), ':---:|' * 5, ' | '.join('$%d$' % x for x in f))
    n_card = r.choice([12, 15, 18, 20])
    label, test = CARDS[k % len(CARDS)]
    good = [x for x in range(1, n_card + 1) if test(x)]
    prob = F(len(good), n_card)
    q = ('1) Kết quả khảo sát %s được ghi trong bảng tần số ghép nhóm:\n\n%s\n\n'
         'a) Có bao nhiêu học sinh %s?\n\nb) Tìm tần số tương đối của nhóm $[%d;%d)$.\n\n'
         '2) Một hộp có $%d$ tấm thẻ cùng loại, được đánh số $1, 2, \\ldots, %d$; hai thẻ khác nhau ghi hai số khác nhau. '
         'Rút ngẫu nhiên một thẻ từ hộp. Tính xác suất của biến cố $A$: "Số ghi trên thẻ rút được %s".'
         % (what % N, rows, more % cuts[j], cuts[i], cuts[i + 1], n_card, n_card, label))
    total = ('%s=%d' % ('+'.join(map(str, f[j:])), above)) if len(f[j:]) > 1 else str(above)
    pval = ('\\dfrac{%d}{%d}' % (len(good), n_card)) + ('' if prob.denominator == n_card else '=' + fr(prob))
    sol = ('1) a) Số học sinh %s là: $%s$ (học sinh). ($0{,}5$ điểm)\n\n'
           'b) Tần số tương đối của nhóm $[%d;%d)$ là: $\\dfrac{%d}{%d}\\cdot 100\\%%=%s\\%%$. ($0{,}5$ điểm)\n\n'
           '2) Không gian mẫu gồm $%d$ kết quả có thể, các kết quả này đồng khả năng. '
           'Các kết quả thuận lợi cho biến cố $A$ là $%s$, có $%d$ kết quả.\n\n'
           'Vậy $P(A)=%s$. ($0{,}5$ điểm)'
           % (more % cuts[j], total, cuts[i], cuts[i + 1], f[i], N, d(pct),
              n_card, ';\\ '.join(map(str, good)), len(good), pval))
    p.tl(G + 'review-statistics-probability-g9', 'Thống kê và xác suất', ['NB', 'TH', 'TH'], '1,5', q,
         '1) a) $%d$ học sinh; b) $%s\\%%$. 2) $P(A)=%s$.' % (above, d(pct), fr(prob)), sol)


# ---------- Bài II: biểu thức chứa căn ----------
def rt(v, lead=False):
    """v√x với dấu: '+3\\sqrt{x}', '-\\sqrt{x}' (lead: không viết dấu + ở đầu)."""
    if v == 0:
        return ''
    body = ('' if abs(v) == 1 else str(abs(v))) + '\\sqrt{x}'
    return ('-' if v < 0 else ('' if lead else '+')) + body


def bai2(p, k):
    r = p.rng
    c = r.choice([2, 3, 4, 5])
    m = r.choice([x for x in (2, 3, 4, 6, 8, 9, 12) if x != c])
    v = m - 2 * c                                          # B = √x/(√x-c) + (v√x - mc)/(x - c²) = (√x+m)/(√x+c)
    if v > 0:
        second = '+\\dfrac{%s-%d}{x-%d}' % (rt(v, True), m * c, c * c)
    elif v < 0:
        second = '-\\dfrac{%s+%d}{x-%d}' % (rt(-v, True), m * c, c * c)
    else:
        second = '-\\dfrac{%d}{x-%d}' % (m * c, c * c)
    B = '\\dfrac{\\sqrt{x}}{\\sqrt{x}-%d}%s' % (c, second)
    s_ = r.choice([x for x in (2, 3, 4, 5, 6, 7) if x != c])
    xs = [t * t for t in range(1, m + 1) if m % t == 0 and t != c]
    note = (' Giá trị $x=%d$ bị loại vì điều kiện $x\\ne %d$.' % (c * c, c * c)) if m % c == 0 else ''
    q = ('Cho hai biểu thức $A=\\dfrac{\\sqrt{x}+%d}{\\sqrt{x}}$ và $B=%s$ với $x>0$, $x\\ne %d$.\n\n'
         '1) Tính giá trị của biểu thức $A$ khi $x=%d$.\n\n'
         '2) Chứng minh $B=\\dfrac{\\sqrt{x}+%d}{\\sqrt{x}+%d}$.\n\n'
         '3) Tìm tất cả các số nguyên $x$ để biểu thức $P=A\\cdot B$ có giá trị là số nguyên.'
         % (c, B, c * c, s_ * s_, m, c))
    inner = 'x%s-%d' % (rt(m - c), m * c)
    sol = ('1) Khi $x=%d$ (thỏa mãn điều kiện), ta có $\\sqrt{x}=%d$, nên $A=\\dfrac{%d+%d}{%d}=%s$. ($0{,}5$ điểm)\n\n'
           '2) Với $x>0$, $x\\ne %d$, ta có $x-%d=(\\sqrt{x}-%d)(\\sqrt{x}+%d)$. Quy đồng mẫu thức:\n\n'
           '$$B=\\dfrac{\\sqrt{x}(\\sqrt{x}+%d)%s}{(\\sqrt{x}-%d)(\\sqrt{x}+%d)}=\\dfrac{%s}{(\\sqrt{x}-%d)(\\sqrt{x}+%d)}'
           '=\\dfrac{(\\sqrt{x}-%d)(\\sqrt{x}+%d)}{(\\sqrt{x}-%d)(\\sqrt{x}+%d)}=\\dfrac{\\sqrt{x}+%d}{\\sqrt{x}+%d}.$$\n\n($0{,}5$ điểm)\n\n'
           '3) Ta có $P=A\\cdot B=\\dfrac{\\sqrt{x}+%d}{\\sqrt{x}}\\cdot\\dfrac{\\sqrt{x}+%d}{\\sqrt{x}+%d}=\\dfrac{\\sqrt{x}+%d}{\\sqrt{x}}=1+\\dfrac{%d}{\\sqrt{x}}$.\n\n'
           'Nếu $P$ là số nguyên thì $\\dfrac{%d}{\\sqrt{x}}=P-1$ là số nguyên dương, nên $\\sqrt{x}$ là số hữu tỉ. Vì $x$ là số nguyên nên $\\sqrt{x}$ là số tự nhiên và là ước của $%d$, '
           'tức $\\sqrt{x}\\in\\{%s\\}$.%s\n\nThử lại, các giá trị đều thỏa mãn. Vậy $x\\in\\{%s\\}$. ($0{,}5$ điểm)'
           % (s_ * s_, s_, s_, c, s_, fr(F(s_ + c, s_)), c * c, c * c, c, c,
              c, ('+' + rt(v, True) if v > 0 else rt(v)) + '-%d' % (m * c) if v else '-%d' % (m * c), c, c, inner, c, c,
              c, m, c, c, m, c, c, m, c, m, m, m, m,
              ';\\ '.join(str(t) for t in range(1, m + 1) if m % t == 0), note, ';\\ '.join(map(str, xs))))
    p.tl(G + 'review-radical-expressions', 'Biểu thức chứa căn thức bậc hai', ['NB', 'TH', 'VDC'], '1,5', q,
         '1) $A=%s$; 3) $x\\in\\{%s\\}$.' % (fr(F(s_ + c, s_)), ';\\ '.join(map(str, xs))), sol)


# ---------- Bài III: lập phương trình, hệ phương trình, Viète ----------
def bai3(p, k):
    r = p.rng
    # 1) phương trình bậc hai
    if k % 2:
        while True:
            x0 = r.randint(5, 14); kk = r.randint(1, 4); dd = r.choice([1, 2])
            if (dd * x0 * (x0 + kk)) % kk == 0:
                N = dd * x0 * (x0 + kk) // kk
                if 30 <= N <= 300:
                    break
        c0 = N * kk // dd
        q1 = ('1) Một đội xe dự định dùng một số xe cùng loại để chở hết $%d$ tấn hàng, mỗi xe chở như nhau. '
              'Khi khởi hành, đội được bổ sung thêm $%d$ xe cùng loại nên mỗi xe chở ít hơn dự định $%d$ tấn. '
              'Hỏi lúc đầu đội có bao nhiêu xe?' % (N, kk, dd))
        s1 = ('1) Gọi số xe lúc đầu của đội là $x$ (xe), $x\\in\\mathbb N^*$.\n\n'
              'Theo dự định mỗi xe chở $\\dfrac{%d}{x}$ (tấn); thực tế có $x+%d$ xe, mỗi xe chở $\\dfrac{%d}{x+%d}$ (tấn).\n\n'
              'Vì mỗi xe chở ít hơn dự định $%d$ tấn nên ta có phương trình $\\dfrac{%d}{x}-\\dfrac{%d}{x+%d}=%d$.\n\n'
              'Biến đổi được $%d(x+%d)-%dx=%sx(x+%d)$, tức là $x^2+%sx-%d=0$.\n\n'
              'Ta có $\\Delta=%d^2+4\\cdot%d=%d=%d^2$, nên phương trình có hai nghiệm $x_1=%d$ (thỏa mãn), $x_2=%d$ (loại).\n\n'
              'Vậy lúc đầu đội có $%d$ xe. ($1$ điểm)'
              % (N, kk, N, kk, dd, N, N, kk, dd, N, kk, N, '' if dd == 1 else dd, kk, '' if kk == 1 else kk, c0, kk, c0, kk * kk + 4 * c0, 2 * x0 + kk, x0, -(x0 + kk), x0))
        a1 = 'Lúc đầu đội có $%d$ xe' % x0
    else:
        while True:
            x0 = r.randint(8, 20); t = r.randint(1, 3); e = r.choice([2, 4, 5, 10])
            if x0 > t + 2 and (e * x0 * (x0 - t)) % t == 0:
                N = e * x0 * (x0 - t) // t
                if 100 <= N <= 2000:
                    break
        c0 = N * t // e
        q1 = ('1) Một tổ sản xuất dự định làm $%s$ sản phẩm trong một số ngày, mỗi ngày làm số sản phẩm như nhau. '
              'Thực tế mỗi ngày tổ làm thêm được $%d$ sản phẩm nên hoàn thành công việc sớm hơn dự định $%d$ ngày. '
              'Hỏi theo dự định, tổ làm xong công việc trong bao nhiêu ngày?' % (n(N), e, t))
        s1 = ('1) Gọi số ngày tổ dự định làm là $x$ (ngày), $x\\in\\mathbb N^*$, $x>%d$.\n\n'
              'Theo dự định mỗi ngày làm $\\dfrac{%s}{x}$ (sản phẩm); thực tế làm trong $x-%d$ ngày, mỗi ngày làm $\\dfrac{%s}{x-%d}$ (sản phẩm).\n\n'
              'Vì mỗi ngày làm thêm được $%d$ sản phẩm nên ta có phương trình $\\dfrac{%s}{x-%d}-\\dfrac{%s}{x}=%d$.\n\n'
              'Biến đổi được $%sx-%s(x-%d)=%dx(x-%d)$, tức là $x^2-%sx-%s=0$.\n\n'
              'Ta có $\\Delta=%d^2+4\\cdot%s=%s=%d^2$, nên phương trình có hai nghiệm $x_1=%d$ (thỏa mãn), $x_2=%d$ (loại).\n\n'
              'Vậy theo dự định tổ làm xong trong $%d$ ngày. ($1$ điểm)'
              % (t, n(N), t, n(N), t, e, n(N), t, n(N), e, n(N), n(N), t, e, t, '' if t == 1 else t, n(c0), t, n(c0), n(t * t + 4 * c0), 2 * x0 - t, x0, t - x0, x0))
        a1 = 'Dự định làm trong $%d$ ngày' % x0
    # 2) hệ phương trình
    if k % 2 == 0:
        while True:
            pr, qr = r.sample([5, 6, 8, 10, 12, 15], 2)
            x, y = r.randint(5, 20), r.randint(5, 20)
            if x != y:
                break
        nn, C = x + y, pr * x + qr * y
        q2 = ('2) Một người mua $%d$ bông hoa gồm hoa hồng và hoa cúc hết $%s$ nghìn đồng. Giá mỗi bông hoa hồng là $%d$ nghìn đồng, '
              'giá mỗi bông hoa cúc là $%d$ nghìn đồng. Hỏi người đó đã mua bao nhiêu bông hoa mỗi loại?' % (nn, n(C), pr, qr))
        s2 = ('2) Gọi số bông hoa hồng và hoa cúc đã mua lần lượt là $x$, $y$ (bông), $x, y\\in\\mathbb N^*$.\n\n'
              'Ta có hệ phương trình $\\begin{cases}x+y=%d\\\\ %dx+%dy=%s\\end{cases}$\n\n'
              'Từ phương trình thứ nhất, $y=%d-x$. Thay vào phương trình thứ hai: $%dx+%d(%d-x)=%s$, suy ra $%dx=%s$, nên $x=%d$, $y=%d$ (thỏa mãn).\n\n'
              'Vậy người đó mua $%d$ bông hồng và $%d$ bông cúc. ($1$ điểm)'
              % (nn, pr, qr, n(C), nn, pr, qr, nn, n(C), pr - qr, n(C - qr * nn), x, y, x, y))
        a2 = '$%d$ bông hồng, $%d$ bông cúc' % (x, y)
    else:
        a_, b_ = r.sample([10, 15, 20, 25], 2)
        x, y = 20 * r.randint(10, 30), 20 * r.randint(10, 30)
        S, T = x + y, x + y + a_ * x // 100 + b_ * y // 100
        q2 = ('2) Trong tháng thứ nhất, hai tổ sản xuất làm được $%s$ sản phẩm. Sang tháng thứ hai, tổ I làm vượt mức $%d\\%%$, '
              'tổ II làm vượt mức $%d\\%%$ so với tháng thứ nhất, nên cả hai tổ làm được $%s$ sản phẩm. Hỏi trong tháng thứ nhất mỗi tổ làm được bao nhiêu sản phẩm?'
              % (n(S), a_, b_, n(T)))
        s2 = ('2) Gọi số sản phẩm tổ I và tổ II làm được trong tháng thứ nhất lần lượt là $x$, $y$ (sản phẩm), $x, y\\in\\mathbb N^*$.\n\n'
              'Ta có hệ phương trình $\\begin{cases}x+y=%s\\\\ %s x+%s y=%s\\end{cases}$\n\n'
              'Từ phương trình thứ nhất, $y=%s-x$. Thay vào phương trình thứ hai: $%s x+%s(%s-x)=%s$, suy ra $%s x=%s$, nên $x=%d$, $y=%d$ (thỏa mãn).\n\n'
              'Vậy tháng thứ nhất tổ I làm được $%d$ sản phẩm, tổ II làm được $%d$ sản phẩm. ($1$ điểm)'
              % (n(S), d(F(100 + a_, 100)), d(F(100 + b_, 100)), n(T), n(S), d(F(100 + a_, 100)), d(F(100 + b_, 100)), n(S), n(T),
                 d(F(a_ - b_, 100)), d(T - F(100 + b_, 100) * S), x, y, x, y))
        a2 = 'Tổ I: $%d$, tổ II: $%d$ sản phẩm' % (x, y)
    # 3) Viète
    while True:
        sm, pd = r.randint(3, 8), r.choice([-6, -5, -4, -3, -2, -1, 1, 2, 3])
        D = sm * sm - 4 * pd
        if D > 0 and int(D ** .5) ** 2 != D:
            break
    v = k % 4
    if v == 0:
        Q, expr, how = sm * sm - 2 * pd, 'x_1^2+x_2^2', '(x_1+x_2)^2-2x_1x_2=%d^2-2\\cdot%s' % (sm, par(pd))
    elif v == 1:
        Q, expr, how = F(sm, pd), '\\dfrac{1}{x_1}+\\dfrac{1}{x_2}', '\\dfrac{x_1+x_2}{x_1x_2}=\\dfrac{%d}{%d}' % (sm, pd)
    elif v == 2:
        Q, expr, how = sm * pd, 'x_1^2x_2+x_1x_2^2', 'x_1x_2(x_1+x_2)=%s\\cdot%d' % (par(pd), sm)
    else:
        Q, expr, how = D, '(x_1-x_2)^2', '(x_1+x_2)^2-4x_1x_2=%d^2-4\\cdot%s' % (sm, par(pd))
    eq = 'x^2-%dx%s=0' % (sm, '+%d' % pd if pd > 0 else '-%d' % -pd)
    q3 = ('3) Biết phương trình bậc hai $%s$ có hai nghiệm phân biệt $x_1$, $x_2$. Không giải phương trình, hãy tính giá trị của biểu thức $Q=%s$.'
          % (eq, expr))
    tail = '=' + fr(Q)
    if v == 1:
        how = '\\dfrac{x_1+x_2}{x_1x_2}=%s\\dfrac{%d}{%d}' % ('-' if pd < 0 else '', sm, abs(pd))
        if abs(pd) > 1 and F(sm, abs(pd)).denominator == abs(pd):
            tail = ''
    s3 = ('3) Phương trình có $\\Delta=%d^2-4\\cdot%s=%d>0$ nên có hai nghiệm phân biệt. Theo định lí Viète: $x_1+x_2=%d$, $x_1x_2=%d$.\n\n'
          'Do đó $Q=%s%s$. ($0{,}5$ điểm)' % (sm, par(pd), D, sm, pd, how, tail))
    p.tl(G + 'review-word-problems-equations', 'Giải bài toán bằng cách lập phương trình, hệ phương trình; định lí Viète', ['VD', 'VD', 'VD'], '2,5',
         q1 + '\n\n' + q2 + '\n\n' + q3, '1) %s. 2) %s. 3) $Q=%s$.' % (a1, a2, fr(Q)), s1 + '\n\n' + s2 + '\n\n' + s3)


from v10_hinh import bai4, bai5  # noqa: E402

SLOTS = [bai1, bai2, bai3, bai4, bai5]
INFO = dict(grade=9, minutes=120, slug='de-on-thi-vao-lop-10-so-%d-toan-9', title='Đề ôn thi vào lớp 10 số %d · Toán 9', roman=True,
            topics='thống kê và xác suất, biểu thức chứa căn, giải bài toán bằng cách lập phương trình và hệ phương trình, định lí Viète, '
                   'hình học không gian, đường tròn, bài toán tối ưu',
            lead='Đề ôn thi vào lớp 10 môn Toán theo cấu trúc đề tuyển sinh của Hà Nội năm 2025 và 2026 (5 bài tự luận)',
            scale='Bài I 1,5 điểm, Bài II 1,5 điểm, Bài III 2,5 điểm, Bài IV 4 điểm, Bài V 0,5 điểm; điểm từng ý ghi trong lời giải.')
