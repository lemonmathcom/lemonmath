"""Bộ sinh "Đề ôn tập số N – Kiểm tra học kì 1" (23/12/2026, chủ dự án: "Tạo ra các bộ đề thi đăng web và đính chân
trang kêu gọi tải về", 10 đề mỗi khối lớp).

Mỗi đề là một mục của data/library-online.json (loai "de-luyen"): trang /vi/tai-lieu/<slug>/ có đề, đáp án, lời giải
và khối "Tải đề về máy" (paperDownloadFooter + assets/paper-download.js, PDF có chân trang mã QR về trang đề).
Câu hỏi sinh từ mẫu có tham số, hạt giống cố định: chạy lại ra đúng nội dung cũ. Đáp số do mã tính, không gõ tay.
Văn bản giữ nguyên giữa các lần sinh (chỉ số và công thức đổi), nên bản tiếng Anh chỉ cần dịch mỗi mẫu một lần
(tools/question-bank-english.js che số và công thức trước khi tra từ điển).
"""
import random
from fractions import Fraction as F
from math import gcd

LEVELS = ('NB', 'TH', 'VD', 'VDC')


def lcm(a, b):
    return a * b // gcd(a, b)


def n(x):
    """Số nguyên viết TeX kiểu Việt: 6\\,400; số âm có dấu trừ."""
    x = int(x)
    s = str(abs(x))
    if len(s) >= 4:
        parts = []
        while s:
            parts.insert(0, s[-3:])
            s = s[:-3]
        s = '\\,'.join(parts)
    return ('-' if x < 0 else '') + s


def d(x, places=None):
    """Số hữu tỉ có biểu diễn thập phân hữu hạn → TeX 2{,}5 (dấu phẩy thập phân)."""
    x = F(x)
    if x.denominator == 1:
        return n(x.numerator)
    den = x.denominator
    while den % 2 == 0:
        den //= 2
    while den % 5 == 0:
        den //= 5
    if den != 1 and places is None:
        raise ValueError('không phải số thập phân hữu hạn: %s' % x)
    v = float(x)
    s = ('%.10f' % abs(v)).rstrip('0').rstrip('.') if places is None else ('%.' + str(places) + 'f') % abs(v)
    ip, _, fp = s.partition('.')
    out = n(int(ip)) + ('{,}' + fp if fp else '')
    return ('-' if v < 0 else '') + out


def plain(x):
    """Số trong dòng đáp số (không TeX): 2,5 · -7 · 3700."""
    x = F(x)
    if x.denominator == 1:
        return str(x.numerator)
    return d(x).replace('{,}', ',').replace('\\,', '')


def fr(x, display=True):
    """Phân số tử trên, mẫu dưới (không bao giờ viết a/b)."""
    x = F(x)
    if x.denominator == 1:
        return n(x.numerator)
    cmd = '\\dfrac' if display else '\\frac'
    return ('-' if x < 0 else '') + cmd + '{%d}{%d}' % (abs(x.numerator), x.denominator)


def frp(x):
    """Phân số âm trong ngoặc: \\left(-\\dfrac{1}{2}\\right)."""
    x = F(x)
    return '\\left(' + fr(x) + '\\right)' if x < 0 else fr(x)


def par(x):
    """Số nguyên âm trong ngoặc: (-5)."""
    return '(' + n(x) + ')' if x < 0 else n(x)


def m(s):
    return '$' + s + '$'


def factor(k):
    """2^3\\cdot3^2"""
    out, p = [], 2
    while p * p <= k:
        e = 0
        while k % p == 0:
            k //= p
            e += 1
        if e:
            out.append(str(p) + ('^{%d}' % e if e > 1 else ''))
        p += 1
    if k > 1:
        out.append(str(k))
    return '\\cdot'.join(out)


def divisors(k):
    return [i for i in range(1, k + 1) if k % i == 0]


def is_prime(k):
    return k > 1 and all(k % i for i in range(2, int(k ** 0.5) + 1))


def mix(r, k, fixed=()):
    """k giá trị đúng/sai ngẫu nhiên, sao cho cả câu đúng sai (kể cả các ý cố định) có cả ý đúng lẫn ý sai."""
    while True:
        out = [r.random() < .5 for _ in range(k)]
        if len(set(list(fixed) + out)) == 2:
            return out


class Paper:
    """Các câu của một đề; giữ vị trí đáp án A–D cân đối."""

    def __init__(self, seed):
        self.rng = random.Random(seed)
        self.qs = []
        self.count = {k: 0 for k in 'ABCD'}

    def add(self, q):
        self.qs.append(q)

    def mc(self, lesson, skill, level, prompt, right, wrong, solution):
        seen = {right}
        w = []
        for x in wrong:
            if x not in seen:
                seen.add(x)
                w.append(x)
        if len(w) < 3:
            raise ValueError('thiếu phương án nhiễu: %r %r' % (right, wrong))
        w = w[:3]
        least = min(self.count.values())
        key = self.rng.choice([k for k, v in self.count.items() if v == least])
        self.count[key] += 1
        i = 'ABCD'.index(key)
        self.rng.shuffle(w)
        opts = w[:i] + [right] + w[i:]
        self.add(dict(type='mc', lesson=lesson, skill=skill, levels=[level], prompt=prompt,
                      options=opts, answer=key, solution=solution.strip() + '\n\nVậy chọn %s.' % key))

    def tf(self, lesson, skill, prompt, items):
        """items: [(khẳng định, đúng?, giải thích, mức)] — 4 ý."""
        assert len(items) == 4
        sol = []
        for (s, ok, why, _), l in zip(items, 'abcd'):
            sol.append('%s) %s. %s' % (l, 'Đúng' if ok else 'Sai', why.strip()))
        verdict = ', '.join('%s) %s' % (l, 'đúng' if it[1] else 'sai') for it, l in zip(items, 'abcd'))
        sol.append('Vậy ' + verdict + '.')
        self.add(dict(type='tf', lesson=lesson, skill=skill, levels=[it[3] for it in items], prompt=prompt,
                      options=[it[0] for it in items], answer=''.join('T' if it[1] else 'F' for it in items),
                      solution='\n\n'.join(sol)))

    def sa(self, lesson, skill, level, prompt, answer, solution):
        self.add(dict(type='sa', lesson=lesson, skill=skill, levels=[level], prompt=prompt, options=[],
                      answer=answer, solution=solution.strip()))

    def tl(self, lesson, skill, levels, points, prompt, answer, solution):
        head = '(%s điểm) ' % points
        self.add(dict(type='tl', lesson=lesson, skill=skill, levels=list(levels), prompt=head + prompt, options=[],
                      answer=answer, solution=solution.strip()))

    def undo(self):
        q = self.qs.pop()
        if q['type'] == 'mc':
            self.count[q['answer']] -= 1

    def numbered(self):
        out, k = [], {'mc': 0, 'tf': 0, 'sa': 0, 'tl': 0}
        roman = {'mc': 'I', 'tf': 'II', 'sa': 'III', 'tl': 'IV'}
        for q in self.qs:
            k[q['type']] += 1
            out.append(dict(sourceNumber='%s.%d' % (roman[q['type']], k[q['type']]), **q))
        return out
