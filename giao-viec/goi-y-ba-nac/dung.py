# -*- coding: utf-8 -*-
"""Dựng data/hints/vi/g10-triangle-relations.json và tự kiểm.
node giao-viec/goi-y-ba-nac/lay-cau.js g10 triangle-relations /tmp/cau.json
python3 giao-viec/goi-y-ba-nac/dung.py /tmp/cau.json data/hints/vi/g10-triangle-relations.json
Kiểm: đáp án, giá trị từng phương án sai so với phép kiểm, độ dài câu và dấu phẩy theo chỉ dẫn văn phong."""
import json, math, re, sys, os
from fractions import Fraction as F
sys.path.insert(0, os.path.dirname(__file__))
import g10_he_thuc_luong as G

sqrt = math.sqrt
S = lambda d: math.sin(math.radians(d))
C = lambda d: math.cos(math.radians(d))
ENV = dict(S=S, C=C, sqrt=sqrt, sum=sum, range=range, round=round, abs=abs, __builtins__={})

def tex(html):
    s = re.sub(r'<span class="tex"[^>]*>([\s\S]*?)</span>', lambda m: '$' + m.group(1).strip() + '$', html)
    s = re.sub(r'<[^>]+>', ' ', s)
    for a, b in (('&lt;', '<'), ('&gt;', '>'), ('&amp;', '&')): s = s.replace(a, b)
    return re.sub(r'\s+', ' ', s).strip()

def value(o):
    """Giá trị số của một phương án, None nếu không phải số. Độ dài a coi là 1."""
    s = tex(o).replace('$', ' ')
    s = re.sub(r'\\left|\\right|\\,|~|\\ ', '', s)
    s = re.sub(r'\{\s*\\rm\s*\{([^{}]*)\}\s*\}', r'\1', s)
    s = re.sub(r'\\(?:text|mathrm)\s*\{[^}]*\}', '', s)
    s = re.sub(r'\s+', '', s)
    s = re.sub(r'\(?\{?c?m(?:\^\{?2\}?)?\}?\)?\.?$', '', s)
    s = re.sub(r'^[^=]*=', '', s)
    s = re.sub(r'\^\{?(?:\\circ|0|o)\}?|\{\}', '', s)
    s = re.sub(r'(\d),(\d)', r'\1.\2', s).strip('.')
    s = re.sub(r'(?<=\d)a(?:\^\{?2\}?)?(?![A-Za-z])', '', s)
    s = re.sub(r'(?<![A-Za-z\\])a(?:\^\{?2\}?)?(?![A-Za-z])', '1', s)
    for _ in range(6):
        s = re.sub(r'\\sqrt(?:\[\])?\{([^{}]*)\}', r'SQ(\1)', s); s = re.sub(r'\\sqrt(\d)', r'SQ(\1)', s)
        s = re.sub(r'\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', s); s = re.sub(r'\\[dt]?frac(\d)(\d)', r'(\1/\2)', s)
    s = re.sub(r'(?<=[\d)])(?=[S(])', '*', s); s = re.sub(r'(?<=\))(?=\d)', '*', s)
    if not re.fullmatch(r'[-+*/().\dSQ]+', s): return None
    try: return float(eval(s, {'SQ': sqrt, '__builtins__': {}}))
    except Exception: return None

def num(x):
    """Số nguyên kiểu Việt Nam trong công thức."""
    s = str(abs(int(x))); s = re.sub(r'(?<=\d)(?=(\d{3})+$)', r'\\,', s) if len(s) > 3 else s
    return ('-' if x < 0 else '') + s
def leg(p, r): return int(round(sqrt(r * r - p * p)))
FR = r'\\dfrac\{(-?\d+)\}\{(\d+)\}'
TUT = r'Góc tù có $\sin\alpha>0$ và $\cos\alpha<0$.'

def family(q):
    """(tên dạng, gợi ý, đáp số, {giá trị: lời giải thích}) cho câu tự sinh."""
    m = re.fullmatch(r'Tính \$(\d+)\\cos (60|120)\^\\circ\$\.', q)
    if m:
        k, d = int(m[1]), int(m[2])
        if d == 60:
            return 'k·cos 60°', [r'Đây là góc đặc biệt. Bạn nhớ lại giá trị của $\cos60^\circ$.', r'Vẽ nửa tam giác đều: cạnh kề góc $60^\circ$ bằng một nửa cạnh huyền.', rf'Nhân ${k}$ với giá trị vừa tìm được.'], k // 2, {
                -k // 2: r'Độ lớn đã đúng. Góc $60^\circ$ là góc nhọn nên côsin của nó dương.',
                0: r'Côsin bằng $0$ tại $90^\circ$. Với góc $60^\circ$, côsin bằng $\dfrac12$.',
                k: rf'Bạn chưa nhân với $\cos60^\circ$. Số ${k}$ mới là hệ số đứng trước.'}
        return 'k·cos 120°', [r'$120^\circ$ là góc tù, nên côsin của nó mang dấu gì?', r'Góc bù với $120^\circ$ là $60^\circ$. Dùng $\cos(180^\circ-x)=-\cos x$.', rf'Nhân ${k}$ với $\cos120^\circ$, nhớ giữ dấu.'], -k // 2, {
            -k: r'Bạn đã lấy $\cos120^\circ=-1$. Giá trị $-1$ là của $\cos180^\circ$.',
            0: r'Côsin bằng $0$ tại $90^\circ$. Với góc $120^\circ$, côsin bằng $-\dfrac12$.',
            k // 2: r'Độ lớn đã đúng. Bạn còn quên đổi dấu, vì côsin của góc tù luôn âm.'}
    m = re.fullmatch(r'Cho góc tù \$\\alpha\$ với \$\\cos\\alpha=-\\dfrac\{(\d+)\}\{(\d+)\}\$\. Tính \$(\d+)\\sin\\alpha\+(\d+)\\cos\\alpha\$\.', q)
    if m:
        p, r, a, b = map(int, m.groups()); t = leg(p, r); x, y = F(a * t, r), F(b * p, r)
        return 'm·sin α + n·cos α, biết cos α', [r'$\alpha$ là góc tù. Khi đó $\sin\alpha$ mang dấu gì?', r'Tìm $\sin\alpha$ từ $\sin^2\alpha+\cos^2\alpha=1$.', r'Thay $\sin\alpha$ dương và $\cos\alpha$ âm vào biểu thức, rồi tính từng tích.'], x - y, {
            x + y: r'Có thể bạn đã lấy $\cos\alpha$ dương. Đề cho $\cos\alpha$ âm, nên tích thứ hai phải mang dấu trừ.',
            -x - y: r'Có thể bạn đã lấy $\sin\alpha$ âm. Góc tù vẫn có sin dương.',
            F(a * p, r) - F(b * t, r): rf'Có thể bạn đã đổi chỗ hai giá trị. $\dfrac{{{p}}}{{{r}}}$ là độ lớn của $\cos\alpha$, còn $\sin\alpha=\dfrac{{{t}}}{{{r}}}$.'}
    m = re.fullmatch(r'Góc \$\\alpha\$ là góc tù và \$\\sin\\alpha\+\\cos\\alpha=' + FR + r'\$\. Tính \$(\d+)\\sin\\alpha\$\.', q)
    if m:
        s, r, k = map(int, m.groups()); assert k == r
        d = int(round(sqrt(2 * r * r - s * s))); hi, lo = (s + d) // 2, (d - s) // 2; assert hi * hi + lo * lo == r * r and hi - lo == s
        return 'Biết sin α + cos α, tính sin α', [TUT, r'Đặt $x=\sin\alpha$, khi đó $\cos\alpha$ bằng tổng đã cho trừ $x$. Thay vào $\sin^2\alpha+\cos^2\alpha=1$.', r'Phương trình bậc hai cho hai giá trị. Chọn giá trị làm $\sin\alpha$ dương và $\cos\alpha$ âm.'], hi, {
            s: r'Đây là tử số của tổng $\sin\alpha+\cos\alpha$. Đề chỉ hỏi phần của $\sin\alpha$.',
            lo: rf'Đây là độ lớn của phần côsin. Với góc này, $\cos\alpha=-\dfrac{{{lo}}}{{{r}}}$.',
            hi + lo: r'Đây là tổng hai độ lớn, tức $\sin\alpha-\cos\alpha$ sau khi nhân mẫu. Đề hỏi riêng $\sin\alpha$.'}
    m = re.fullmatch(r'Cho góc nhọn \$\\alpha\$ có \$\\sin\\alpha=\\dfrac\{(\d+)\}\{(\d+)\}\$, và \$\\beta=180\^\\circ-\\alpha\$\. Tính \$(\d+)\\cos\\beta\+(\d+)\\sin\\beta\$\.', q)
    if m:
        p, r, a, b = map(int, m.groups()); t = leg(p, r); x, y = F(a * t, r), F(b * p, r); w = {
            x + y: r'Bạn đã lấy $\cos\beta$ dương. $\beta$ là góc tù nên $\cos\beta=-\cos\alpha$.',
            x - y: r'Có thể bạn đã đổi dấu sin thay vì côsin. Hai góc bù nhau có sin bằng nhau, chỉ côsin đối nhau.',
            F(b * t, r) - F(a * p, r): rf'Có thể bạn đã đổi chỗ hai giá trị. Ở đây $\sin\beta=\dfrac{{{p}}}{{{r}}}$, còn $\cos\beta=-\dfrac{{{t}}}{{{r}}}$.'}
        w.setdefault(y - x + 1, rf'Kết quả lệch $1$ đơn vị. Bạn tính lại hai tích ${num(-x)}$ và ${num(y)}$ rồi cộng.')
        return 'm·cos β + n·sin β, β bù α', [r'$\alpha$ và $\beta$ bù nhau. Sin của chúng bằng nhau, còn côsin thì sao?', r'$\alpha$ nhọn nên $\cos\alpha>0$. Tính $\cos\alpha$ từ $\sin\alpha$.', r'Thay $\sin\beta=\sin\alpha$ và $\cos\beta=-\cos\alpha$ vào biểu thức.'], y - x, w
    m = re.fullmatch(r'Biết góc \$\\alpha\$ nằm giữa \$0\^\\circ\$ và \$180\^\\circ\$ và \$\\sin\\alpha\+\\cos\\alpha=' + FR + r'\$\. Tính \$(\d+)\(\\sin\^2\\alpha\\cos\\alpha\+\\sin\\alpha\\cos\^2\\alpha\)\$\.', q)
    if m:
        s, r, K = map(int, m.groups()); c = F(K, r ** 3); n = F(s * s - r * r, 2); ans = c * n * s
        w = {c * s * s: r'Bạn đã dùng bình phương của tổng. Biểu thức cần tích $\sin\alpha\cos\alpha$ nhân với tổng.'}
        if c * n != ans: w[c * n] = rf'Bạn mới dùng tích $\sin\alpha\cos\alpha$. Còn thiếu thừa số ${s}$ đến từ tổng $\sin\alpha+\cos\alpha$.' if c * n != -ans else r'Bạn xem lại dấu. Cả tích $\sin\alpha\cos\alpha$ và tổng $\sin\alpha+\cos\alpha$ ở đây đều âm.'
        if -ans not in w: w[-ans] = (r'Bạn xem lại dấu. Góc này tù nên tích $\sin\alpha\cos\alpha$ âm, và tổng đã cho cũng âm.' if s < 0 and n < 0 else r'Bạn xem lại dấu. Bình phương tổng lớn hơn $1$, nên tích $\sin\alpha\cos\alpha$ dương.' if n > 0 else r'Bạn xem lại dấu của tích $\sin\alpha\cos\alpha$.')
        w.setdefault(ans + 1, r'Kết quả lệch $1$ đơn vị. Bạn rút gọn lại phân số trước khi nhân với hệ số ngoài ngoặc.')
        return 'Biết sin α + cos α, tính biểu thức đối xứng', [r'Đặt nhân tử chung cho $\sin^2\alpha\cos\alpha+\sin\alpha\cos^2\alpha$.', r'Biểu thức trong ngoặc bằng $\sin\alpha\cos\alpha(\sin\alpha+\cos\alpha)$. Bạn chỉ còn thiếu tích $\sin\alpha\cos\alpha$.', r'Bình phương hai vế của tổng đã cho để tìm $2\sin\alpha\cos\alpha$.'], ans, w
    m = re.fullmatch(r'Cho góc tù \$\\alpha\$ có \$\\sin\\alpha=\\dfrac\{(\d+)\}\{(\d+)\}\$\. Viết \$-1/\\tan\\alpha\$ dưới dạng phân số dương tối giản \$m/n\$\. Tính \$m\+n\$\.', q)
    if m:
        p, r = map(int, m.groups()); t = leg(p, r); f = F(t, p)
        return '−1 chia tan α, biết sin α', [r'Góc tù có côsin âm. Tính $\cos\alpha$ từ $\sin\alpha$.', r'$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$, nên $-\dfrac{1}{\tan\alpha}=-\dfrac{\cos\alpha}{\sin\alpha}$.', r'Rút gọn về phân số tối giản, rồi nhớ cộng cả tử và mẫu.'], f.numerator + f.denominator, {
            t: r'Đây mới là tử số $m$. Đề hỏi tổng $m+n$.', p: r'Đây mới là mẫu số $n$. Đề hỏi tổng $m+n$.',
            r: rf'${r}$ là mẫu chung của $\sin\alpha$ và $\cos\alpha$. Khi chia hai phân số, mẫu này bị triệt tiêu.'}
    m = re.fullmatch(r'Góc \$\\alpha\$ là góc tù và \$\\tan\\alpha=-\\dfrac\{(\d+)\}\{(\d+)\}\$\. Đặt \$\\beta=180\^\\circ-\\alpha\$\. Viết \$\\cos\^2\\beta-(\d+)\\sin\\beta\\cos\\alpha\$ dưới dạng phân số tối giản \$m/n\$\. Tính \$m\+n\$\.', q)
    if m:
        p, t, k = map(int, m.groups()); r2 = p * p + t * t; f = F(t * t + k * p * t, r2); g = F(t * t, r2)
        return 'cos²β − k·sin β·cos α, biết tan α', [r'$\beta$ là góc nhọn. Hai góc bù nhau có sin bằng nhau và côsin đối nhau.', r'Viết biểu thức theo riêng $\beta$, nhờ $-\cos\alpha=\cos\beta$.', rf'Từ $\tan\beta=\dfrac{{{p}}}{{{t}}}$, tìm $\sin\beta$ và $\cos\beta$ rồi thay số. Nhớ rút gọn phân số.'], f.numerator + f.denominator, {
            f.denominator: r'Đây mới là mẫu số $n$. Đề hỏi tổng $m+n$.', f.numerator: r'Đây mới là tử số $m$. Đề hỏi tổng $m+n$.',
            g.numerator + g.denominator: r'Bạn mới tính $\cos^2\beta$. Số hạng còn lại dương vì $\cos\alpha$ âm, nên phải cộng thêm.'}
    m = re.fullmatch(r'Tam giác \$ABC\$ có góc \$A\$ bằng \$30\^\\circ\$, \$AB\+AC=(\d+)\$ cm và diện tích là \$(\d+)\$ cm²\. Biết \$AB<AC\$\. Tính độ dài \$AC\$ theo xăng-ti-mét\.', q)
    if m:
        s, T = map(int, m.groups()); P = 4 * T; d = int(round(sqrt(s * s - 4 * P))); hi, lo = (s + d) // 2, (s - d) // 2; assert hi * lo == P and hi + lo == s
        w = {lo: r'Đây là độ dài $AB$. Đề cho $AB$ ngắn hơn $AC$, nên $AC$ là nghiệm lớn.', s: r'Đây là tổng $AB+AC$. Bạn cần tách tổng này thành hai cạnh.'}
        w.setdefault(d, r'Đây là hiệu $AC-AB$. Bạn còn phải kết hợp với tổng để tìm $AC$.')
        w.setdefault(hi + 1, rf'Bạn thử lại: $AB+AC={s}$ và $AB\cdot AC={num(P)}$. Với kết quả này, tích hai cạnh chưa khớp.')
        return 'Góc 30°, tổng hai cạnh và diện tích', [r'Đặt $AB=x$ và $AC=y$. Đề đã cho $x+y$, còn diện tích cho thêm điều gì?', r'$\dfrac12xy\sin30^\circ$ bằng diện tích, nhờ đó tìm được tích $xy$.', r'Hai số có tổng và tích đã biết là nghiệm của một phương trình bậc hai. Chọn nghiệm lớn cho $AC$.'], hi, w
    m = re.fullmatch(r'Xét các tam giác \$ABC\$ có \$\\widehat A=30\^\\circ\$, \$AC=(\d+)\$ cm và \$BC=(\d+)\$ cm\. Tổng diện tích của hai tam giác có độ dài \$AB\$ khác nhau bằng \$m\\sqrt3\$ cm²\. Tính \$m\$\.', q)
    if m:
        b, a = map(int, m.groups()); assert b / 2 < a < b; ans = F(b * b, 4)
        w = {2 * ans: r'Kết quả này gấp đôi đáp số. Có thể bạn quên một hệ số $\dfrac12$: công thức diện tích và $\sin30^\circ$ đều cho $\dfrac12$.',
             ans / 2: r'Kết quả này bằng một nửa đáp số. Bạn kiểm tra xem có chia đôi thừa một lần không.'}
        w[F(b)] = r'Tổng hai độ dài $AB$ là $m\sqrt3$ với $m$ bằng số này. Bạn còn phải tính sang diện tích.'
        w.setdefault(ans + 1, r'Kết quả lệch $1$ đơn vị. Bạn tính lại $\dfrac12\cdot AC\cdot\sin30^\circ$ rồi nhân với tổng hai độ dài $AB$.')
        return 'Góc 30°, hai tam giác có thể dựng', [r'Áp dụng định lí côsin cho cạnh $BC$ để có phương trình bậc hai ẩn $AB$.', r'Phương trình có hai nghiệm dương, ứng với hai tam giác. Theo định lí Viète, tổng hai nghiệm bằng $2\cdot AC\cdot\cos30^\circ$.', r'Mỗi diện tích là $\dfrac12\cdot AB\cdot AC\cdot\sin30^\circ$. Khi cộng lại, bạn chỉ cần tổng hai độ dài $AB$.'], ans, w
    m = re.fullmatch(r'Tam giác \$ABC\$ có \$\\widehat A=30\^\\circ\$, \$\\widehat B=(\d+)\^\\circ\$ và \$AC\^2-BC\^2=(\d+)\$ cm²\. Tính \$AB\^2\+AC\^2\+BC\^2\$ theo cm²\.', q)
    if m:
        B, gap = map(int, m.groups()); sq = {30: F(1, 4), 60: F(3, 4), 90: F(1), 120: F(3, 4)}; b2, a2, c2 = sq[B], sq[30], sq[150 - B]; d2 = gap / (b2 - a2)
        ans = d2 * (a2 + b2 + c2); w = {F(gap): r'Đây là hiệu $AC^2-BC^2$ mà đề đã cho. Đề hỏi tổng ba bình phương.'}
        if b2 + a2 == b2 + c2: w[d2 * (a2 + b2)] = r'Bạn mới cộng hai bình phương. Còn thiếu bình phương của một cạnh nữa.'
        else: w[d2 * (a2 + b2)] = r'Đây là $AC^2+BC^2$. Bạn còn thiếu $AB^2$.'; w[d2 * (b2 + c2)] = r'Đây là $AB^2+AC^2$. Bạn còn thiếu $BC^2$.'
        w.setdefault(ans + 1, r'Kết quả lệch $1$ đơn vị. Bạn cộng lại ba bình phương sau khi tìm được $(2R)^2$.')
        return 'Góc 30°, hiệu hai bình phương cạnh', [r'Tính góc $C$ trước.', r'Đặt $d=2R$. Theo định lí sin, mỗi cạnh bằng $d$ nhân với sin của góc đối diện.', r'Viết $AC^2-BC^2$ theo $d^2$ để tìm $d^2$, rồi tính tổng ba bình phương.'], ans, w
    return None

def lint(t, where, errs):
    plain = re.sub(r'\$[^$]*\$', 'X', t)
    for s in re.split(r'(?<=[.?])\s+', plain):
        n, c = len(s.split()), s.count(',')
        if n > 26: errs.append(f'{where}: câu {n} từ: {t}')
        if c > 2: errs.append(f'{where}: {c} dấu phẩy: {t}')
    if '!' in plain: errs.append(f'{where}: dấu chấm than')
    if re.search(r'(?<![\w])em(?![\w])', plain): errs.append(f'{where}: xưng "em"')
    if re.search(r'\d/\d', t): errs.append(f'{where}: phân số viết gạch chéo: {t}')
    if t.count('$') % 2: errs.append(f'{where}: lẻ dấu $')
    if len(re.split(r'(?<=[.?])\s+', plain)) > 3: errs.append(f'{where}: quá 3 câu: {t}')

def main(path, out=None):
    items = json.load(open(path, encoding='utf8')); res, errs, fams, checked, notes = {}, [], {}, 0, []
    for i, x in enumerate(items, 1):
        it = x['it']; q = tex(it['q']); opts = it['o']; name = None
        if i in G.H:
            key, hints, wrong = G.H[i]
            if key != it['k']: notes.append(f'#{i} {x["ref"]["key"]}: đáp án trên web {it["k"]}, tính lại là {key}')
            w = {}
            for L, (t, chk) in wrong.items():
                w[L] = t
                if chk is not None:
                    v = value(opts['ABCD'.index(L)]); got = float(eval(chk, ENV)); checked += 1
                    if v is None: errs.append(f'#{i}{L}: không đọc được giá trị của {tex(opts["ABCD".index(L)])}')
                    elif abs(v - got) > 1e-6 * max(1, abs(v)): errs.append(f'#{i}{L}: phương án = {v}, phép kiểm = {got}')
        else:
            f = family(q)
            if not f: errs.append(f'#{i}: chưa có dạng: {q}'); continue
            name, hints, ans, why = f; key = it['k']; vals = [value(o) for o in opts]
            if abs(vals['ABCD'.index(key)] - float(ans)) > 1e-9: notes.append(f'#{i}: đáp án trên web {key} = {vals["ABCD".index(key)]}, tính lại {ans}')
            w = {}
            for j, v in enumerate(vals):
                if 'ABCD'[j] == key: continue
                hit = [t for k, t in why.items() if abs(float(k) - v) < 1e-9]
                if not hit: errs.append(f'#{i}{"ABCD"[j]}: chưa giải thích được {v} ({name}); có {[(str(k)) for k in why]}'); continue
                w['ABCD'[j]] = hit[0]; checked += 1
            fams.setdefault(name, []).append(i)
        if set(w) != set('ABCD') - {key}: errs.append(f'#{i}: thiếu lời giải thích {set("ABCD") - {key} - set(w)}')
        if len(hints) != 3: errs.append(f'#{i}: {len(hints)} gợi ý')
        for n, t in enumerate(hints, 1): lint(t, f'#{i} gợi ý {n}', errs)
        for L, t in w.items(): lint(t, f'#{i}{L}', errs)
        res[x['ref']['key']] = dict(n=i, lesson=x['li'], level=x['ref']['level'], key=key, bank=it['k'], family=name, hints=hints, wrong=w)
    print(len(res), 'câu;', checked, 'phép kiểm giá trị;', {k: len(v) for k, v in fams.items()})
    print('GHI CHÚ:', *notes, sep='\n  '); print('LỖI:', len(errs), *errs[:60], sep='\n  ')
    if out and not errs:  # tệp cho trang web: tools/authored-hints.js
        row = lambda v: json.dumps(dict(k=v['key'], h=v['hints'], w=v['wrong']), ensure_ascii=False, separators=(',', ':'))
        with open(out, 'w', encoding='utf8') as f: f.write('{\n' + ',\n'.join('  ' + json.dumps(k) + ': ' + row(v) for k, v in res.items()) + '\n}\n')
    return res, errs

if __name__ == '__main__': main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
