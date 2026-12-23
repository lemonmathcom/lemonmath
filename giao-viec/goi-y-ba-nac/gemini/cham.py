# -*- coding: utf-8 -*-
"""Chấm bài gợi ý ba nấc do Gemini viết. Chỉ dùng thư viện có sẵn của Python.
  python cham.py                chấm mọi tệp trong ket-qua/, ghi bao-cao.txt và lời nhắn sửa trong sua/
Chương trình chạy tự động (chay_goi_y.py) và công cụ nhận bài trên web (tools/qa/nhan_goi_y.py) dùng chung các hàm ở đây."""
import ast, hashlib, io, json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
FX = re.compile(r'\$[^$]*\$')
LABEL = r'(?:DAPAN|G[1-3]|KIEM\s+[A-D]|[A-D]|GHICHU)'

# ---------------------------------------------------------------- đọc bài làm
def doc_bai(text):
    """Tách bài làm thành {mã câu: {nhãn: chữ}}. Nhận cả khi Gemini thêm khung ``` hoặc in đậm nhãn."""
    out, cur, lab = {}, None, None
    for line in text.replace('\r', '').replace('\ufeff', '').split('\n'):
        if line.strip().startswith('```'): lab = None
        s = line.strip().strip('`').strip()
        m = re.match(r'^[*#>\s]*={2,}\s*\**\s*([A-Z]{2,3}(?:-T)?-\d{3})\b', s)
        if m:
            cur = out[m.group(1)] = {}; lab = None; continue
        if cur is None: continue
        if re.match(r'^[*\s]*={2,}', s) or s in ('---', 'text'): lab = None; continue
        m = re.match(r'^[*\-\s]*(' + LABEL + r')\s*[*]*\s*[:：]\s*[*]*\s*(.*)$', s)
        if m: lab = re.sub(r'\s+', ' ', m.group(1)); cur[lab] = m.group(2).strip()
        elif s and lab and lab != 'GHICHU': cur[lab] = (cur[lab] + ' ' + s).strip()
    return out

def chuan(t):
    """Sửa những lỗi gõ vô hại: dấu phẩy thập phân trong công thức, \\( \\), khoảng trắng."""
    t = re.sub(r'\\\((.+?)\\\)', r'$\1$', t); t = re.sub(r'\*\*(.+?)\*\*', r'\1', t)
    t = FX.sub(lambda m: re.sub(r'(?<=\d),(?=\d)', '{,}', m.group(0).replace('$ ', '$').replace(' $', '$')), t)
    return re.sub(r'\s+', ' ', t.replace('\u00a0', ' ')).strip()

# ---------------------------------------------------------------- tính số
D = math.radians
def _tan(x):
    if abs(math.cos(D(x))) < 1e-12: raise ZeroDivisionError
    return math.tan(D(x))
def _int(x):
    if abs(x - round(x)) > 1e-9 or x < 0 or x > 400: raise ValueError('cần số tự nhiên')
    return int(round(x))
FN = {'sqrt': math.sqrt, 'abs': abs, 'sin': lambda x: math.sin(D(x)), 'cos': lambda x: math.cos(D(x)), 'tan': _tan, 'cot': lambda x: 1 / _tan(x),
      'C': lambda n, k: math.comb(_int(n), _int(k)), 'A': lambda n, k: math.perm(_int(n), _int(k)), 'P': lambda n: math.factorial(_int(n)),
      'fact': lambda n: math.factorial(_int(n)), 'round': lambda x, k=0: math.floor(x * 10 ** k + 0.5 + 1e-9) / 10 ** k, 'max': max, 'min': min, 'log': math.log10}
def tinh(expr):
    """Tính một biểu thức số viết theo kiểu máy tính; góc tính bằng độ."""
    if len(expr) > 400: raise ValueError('dài quá')
    def go(n):
        if isinstance(n, ast.Expression): return go(n.body)
        if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)) and not isinstance(n.value, bool): return n.value
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.USub, ast.UAdd)): return -go(n.operand) if isinstance(n.op, ast.USub) else go(n.operand)
        if isinstance(n, ast.BinOp):
            a, b = go(n.left), go(n.right)
            if isinstance(n.op, ast.Add): return a + b
            if isinstance(n.op, ast.Sub): return a - b
            if isinstance(n.op, ast.Mult): return a * b
            if isinstance(n.op, ast.Div): return a / b
            if isinstance(n.op, ast.Pow):
                if abs(b) > 400 or abs(a) > 1e9: raise ValueError('số quá lớn')
                r = a ** b
                if isinstance(r, complex): raise ValueError('không phải số thực')
                return r
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id in FN and not n.keywords: return FN[n.func.id](*[go(a) for a in n.args])
        if isinstance(n, ast.Name) and n.id == 'pi': return math.pi
        raise ValueError('không đọc được phép tính')
    e = expr.strip().strip('$`').replace('^', '**').replace('×', '*').replace('·', '*').replace('−', '-').replace('–', '-').replace(':', '/').replace('√', 'sqrt')
    return float(go(ast.parse(e, mode='eval')))

def _nhom(s, i):
    """Phần tử TeX bắt đầu ở i: {…} hoặc một kí tự."""
    while i < len(s) and s[i] == ' ': i += 1
    if i >= len(s): raise ValueError('thiếu')
    if s[i] != '{': return s[i], i + 1
    d, j = 0, i
    while j < len(s):
        d += (s[j] == '{') - (s[j] == '}'); j += 1
        if d == 0: return s[i + 1:j - 1], j
    raise ValueError('lệch ngoặc')
def tex_so(t):
    """Giá trị của một biểu thức TeX chỉ có số; ValueError khi có chữ hoặc kí hiệu lạ."""
    s = t.replace('{,}', '.').replace(r'\left', '').replace(r'\right', '').replace(r'\,', '').replace(r'\;', '').replace(r'\!', '').replace('~', '').replace(r'\ ', '')
    s = re.sub(r'\^\s*(?:\{\s*\\circ\s*\}|\\circ)', '', s); out, i = '', 0
    def mul(o): return o + '*' if o and (o[-1].isdigit() or o[-1] == ')') else o
    while i < len(s):
        c = s[i]
        if c == ' ': i += 1; continue
        if c in '0123456789.':
            j = i
            while j < len(s) and s[j] in '0123456789.': j += 1
            if out and out[-1] == ')': out += '*'
            elif out and out[-1].isdigit(): raise ValueError('hai số liền')
            out += s[i:j]; i = j
        elif c in '+-*/:': out += '/' if c == ':' else c; i += 1
        elif c in '([': out = mul(out) + '('; i += 1
        elif c in ')]': out += ')'; i += 1
        elif c == '!':
            m = re.search(r'(\d+|\([^()]*\))$', out)
            if not m: raise ValueError('giai thừa')
            out = out[:m.start()] + 'fact(' + m.group(1) + ')'; i += 1
        elif c == '^': g, i = _nhom(s, i + 1); out += '**(' + tex_so(g) + ')'
        elif c == '{': g, i = _nhom(s, i); out = mul(out) + '(' + tex_so(g) + ')'
        elif c in 'CA' and re.match(r'[CA]\s*[_^]', s[i:]):
            a, i2 = {}, i + 1
            for _ in range(2):
                while s[i2] == ' ': i2 += 1
                k = s[i2]; g, i2 = _nhom(s, i2 + 1); a[k] = tex_so(g)
            out = mul(out) + f'{c}({a["_"]},{a["^"]})'; i = i2
        elif c == '\\':
            m = re.match(r'\\([a-zA-Z]+)', s[i:])
            if not m: raise ValueError('lệnh')
            w = m.group(1); i += len(m.group(0))
            if w in ('dfrac', 'frac', 'tfrac'): a, i = _nhom(s, i); b, i = _nhom(s, i); out = mul(out) + f'(({tex_so(a)})/({tex_so(b)}))'
            elif w == 'sqrt':
                if s[i:i + 2] == '[]': i += 2
                elif s[i:i + 1] == '[': raise ValueError('căn bậc cao')
                a, i = _nhom(s, i); out = mul(out) + f'sqrt({tex_so(a)})'
            elif w in ('cdot', 'times'): out += '*'
            elif w == 'pi': out = mul(out) + 'pi'
            elif w in ('sin', 'cos', 'tan', 'cot'):
                p = ''
                if s[i:i + 1] == '^': p, i = _nhom(s, i + 1)
                m = re.match(r'\s*(\d+(?:\.\d+)?|\([\d\s.+\-]+\))', s[i:])
                if not m: raise ValueError('góc')
                i += len(m.group(0)); out = mul(out) + f'({w}({m.group(1)})' + (f'**({tex_so(p)})' if p else '') + ')'
            else: raise ValueError('lệnh ' + w)
        else: raise ValueError('chữ ' + c)
    if not out: raise ValueError('trống')
    return out
REL = re.compile(r'(\\leqslant|\\geqslant|\\leq|\\geq|\\le(?![a-z])|\\ge(?![a-z])|\\neq?(?![a-z])|\\approx|=|<|>)')
def so_le(t):
    m = re.search(r'\.(\d+)\D*$', t.replace('{,}', '.')); return len(m.group(1)) if m else 0
def menh_de_so(f):
    """Các mệnh đề chỉ gồm số trong một công thức: [(đoạn, đúng hay sai)]."""
    res = []
    for part in re.split(r'\\Leftrightarrow|\\Rightarrow|\\quad|;|\\text\{[^}]*\}|\\iff', f.strip('$')):
        p = REL.split(part)
        for i in range(1, len(p) - 1, 2):
            try: a, b = tinh(tex_so(p[i - 1])), tinh(tex_so(p[i + 1]))
            except (ValueError, SyntaxError, ZeroDivisionError, OverflowError, KeyError, IndexError, TypeError): continue
            r, e = p[i], 1e-7 * max(1, abs(a), abs(b))
            ok = (abs(a - b) <= e if r == '=' else abs(a - b) <= max(0.51 * 10 ** -max(so_le(p[i - 1]), so_le(p[i + 1])), 0.02 * abs(b)) if r == r'\approx'
                  else a < b - e if r == '<' else a > b + e if r == '>' else a <= b + e if r in (r'\le', r'\leq', r'\leqslant') else a >= b - e if r in (r'\ge', r'\geq', r'\geqslant') else abs(a - b) > e)
            res.append((p[i - 1].strip() + r + p[i + 1].strip(), ok))
    return res

# ---------------------------------------------------------------- soát lời văn
CMD = set('''dfrac frac tfrac sqrt sin cos tan cot log ln cdot times le ge ne neq leq geq leqslant geqslant approx pm mp infty in notin subset subseteq supset supseteq not cup cap setminus backslash
vdots varnothing emptyset forall exists Rightarrow Leftrightarrow Leftarrow rightarrow to iff mathbb mathrm text overrightarrow vec overline widehat hat bar alpha beta gamma varphi phi pi Delta Omega omega lambda
begin end left right quad qquad perp parallel angle circ ldots cdots dots sum lim limits displaystyle min max triangle mid lvert rvert lVert rVert vert Vert colon land lor equiv sim cong binom'''.split())
CAM = [(r'(?:phương án|đáp án|lựa chọn|câu|ý|chọn)\s+(?:đúng là\s+)?[A-D](?![\wÀ-ỹ])', 'nhắc chữ cái của phương án'), (r'(?<![\wÀ-ỹ])(?:em|các bạn|các em|(?<!tập )(?<!Tập )(?<!hợp )(?<!khoảng )con(?! đường| số| xúc xắc| tem))(?![\wÀ-ỹ])', 'phải xưng "bạn"'),
       (r'[Dd]ễ thấy|[Hh]iển nhiên|[Dd]ễ dàng|[Đđ]ơn giản là|cẩu thả|ngớ ngẩn|bất cẩn', 'từ chê trách hoặc "dễ thấy"'), (r'!', 'dấu chấm than'),
       (r'[\U0001F300-\U0001FAFF\u2600-\u27BF]', 'biểu tượng cảm xúc'), (r'lời giải (?:trên|mẫu)|theo đáp án', 'nhắc tới lời giải ngoài câu')]
NGUYEN_NHAN = re.compile(r'[Bb]ạn (?:đã|quên|nhầm|mới|chưa|thiếu|thừa|bỏ)|[Bb]ạn (?:tính|lấy|cộng|trừ|nhân|chia|dùng|đổi) (?!lại|thử)|[Kk]ết quả này (?:có khi|có được|là do|do)|[Cc]ó thể bạn|[Cc]ó lẽ bạn')
SAI = re.compile(r'là sai|không đúng|vô lí|sai\b|không thoả|không thỏa|không thể|mâu thuẫn|không xảy ra|chưa đúng')

def soat_loi(t, where, errs, goi_y):
    plain = FX.sub('X', t); sents = [s for s in re.split(r'(?<=[.?…])\s+', plain) if s]
    for s in sents:
        n, c = len(s.split()), s.count(',')
        if n > 26: errs.append(f'{where}: có câu dài {n} từ, tối đa 26. Tách thành hai câu')
        if c > 2: errs.append(f'{where}: có câu dùng {c} dấu phẩy, tối đa 2')
    if len(sents) > 3: errs.append(f'{where}: {len(sents)} câu, tối đa 3')
    if len(plain.split()) < 2: errs.append(f'{where}: quá ngắn, chưa thành lời')
    if t.count('$') % 2: errs.append(f'{where}: thiếu một dấu $')
    for r, why in CAM:
        m = re.search(r, plain)
        if m: errs.append(f'{where}: {why} ("{m.group(0)}")')
    if re.search(r'(?<![\wÀ-ỹ/])\d+/\d+(?![\d/])', t): errs.append(f'{where}: phân số viết gạch chéo, phải viết \\dfrac{{tử}}{{mẫu}}')
    if re.search(r'[=<>≤≥√∈⊂∪∩²³]|\\[a-z]', plain): errs.append(f'{where}: công thức nằm ngoài cặp dấu $')
    for f in FX.findall(t):
        if f.count('{') != f.count('}'): errs.append(f'{where}: lệch ngoặc nhọn trong {f}')
        for w in re.findall(r'\\([a-zA-Z]+)', f):
            if w not in CMD: errs.append(f'{where}: lệnh \\{w} không dùng trên web')
        if re.search(r'\d\.\d', f): errs.append(f'{where}: số thập phân dùng dấu phẩy, viết 3{{,}}5 trong {f}')
        if re.search('[À-ỹđĐ]', re.sub(r'\\text\{[^}]*\}', '', f)): errs.append(f'{where}: có chữ tiếng Việt trong công thức {f}')
    for m in FX.finditer(t):
        for seg, ok in menh_de_so(m.group(0)):
            truoc, sau = t[max(0, m.start() - 40):m.start()], t[m.end():m.end() + 60]
            if not ok and not SAI.search(sau) and not re.search(r'(?:lấy|coi|dùng|nhớ|viết|cho rằng|tưởng|nhầm|thành|thử|nếu|sang)[^.$]*$', truoc, re.I): errs.append(f'{where}: phép tính ${seg}$ không đúng')

def giong(a): return re.sub(r'\\left|\\right|\\[,;! ]|[\s${}.]|\\displaystyle', '', a).replace('dfrac', 'frac').replace('tfrac', 'frac')

def cham_cau(q, b):
    """q: dữ liệu câu (gt = giá trị số từng phương án, le = số chữ số thập phân, da = đáp án trên web); b: bài làm. Trả (lỗi, cảnh báo, câu đã sạch)."""
    errs, warn = [], []; b = {k: (v if k in ('DAPAN',) or k.startswith('KIEM') else chuan(v)) for k, v in b.items()}
    da = re.sub(r'[^A-D?]', '', b.get('DAPAN', '').upper())[:1]
    if da == '?':
        if len(b.get('GHICHU', '')) < 15: errs.append('DAPAN: ? thì phải có dòng GHICHU nói rõ đề sai ở đâu')
        return errs, ['đề có vấn đề: ' + b.get('GHICHU', '')], b
    if not da: return ['thiếu dòng DAPAN'], warn, b
    b['DAPAN'] = da; wrong = [L for L in 'ABCD' if L != da]
    hints = [b.get(f'G{i}', '') for i in (1, 2, 3)]
    for i, h in enumerate(hints, 1):
        if not h: errs.append(f'thiếu G{i}'); continue
        soat_loi(h, f'G{i}', errs, True)
    if len(set(hints)) < 3: errs.append('các gợi ý bị trùng nhau')
    if b.get(da): errs.append(f'dòng {da}: {da} là đáp án bạn chọn, không viết lời giải thích cho phương án này')
    dap = q['o']['ABCD'.index(da)]; key, stem = giong(dap), giong(q['q']); v = q['gt']['ABCD'.index(da)]
    khac = [giong(q['o']['ABCD'.index(L)]) for L in wrong]
    for i, h in enumerate(hints, 1):          # gợi ý không được chứa đáp số
        if sum(any(giong(f) == k for f in FX.findall(h)) for k in khac) >= 2 and v is not None: continue   # nêu cả nhóm giá trị thì không lộ
        for f in FX.findall(h):
            g = giong(f); last = giong(re.split(r'=|\\approx', f.strip('$'))[-1])
            if len(key) > 1 and (g == key or last == key or (len(key) > 6 and key in g)) and key not in stem: errs.append(f'G{i}: lộ đáp số {f}'); break
            if v is not None and re.search(r'=|\\approx', f):
                try: x = tinh(tex_so(last))
                except Exception: continue
                if abs(x - v) < 1e-9 and last not in stem and re.search(r'[a-zA-Z(\\+\-*]', re.split(r'=|\\approx', f.strip('$'))[0]): errs.append(f'G{i}: lộ đáp số {f}'); break
        if len(key) > 14 and key in giong(FX.sub(lambda m: m.group(0), h)): errs.append(f'G{i}: chép lại nguyên phương án đúng')
    for L in wrong:
        t = b.get(L, '')
        if not t: errs.append(f'thiếu lời giải thích phương án {L}'); continue
        soat_loi(t, L, errs, False); j = 'ABCD'.index(L); val, k = q['gt'][j], b.get(f'KIEM {L}', '').strip().strip('$`')
        no = k in ('', '-', '–', '—') or k.lower().startswith('không')
        if '$' not in t and not re.search(r'\d', t) and re.search(r'tính nhầm|tính sai|không đúng công thức|chưa chính xác|nhầm lẫn|không phù hợp', t): errs.append(f'{L}: lời chung chung, chưa chỉ ra chỗ sai cụ thể')
        if val is None: continue
        if no:
            if NGUYEN_NHAN.search(t): errs.append(f'{L}: nói bạn sai ở bước nào thì KIEM {L} phải ghi phép tính ra đúng {q["o"][j]}. Không tính ra được thì đổi sang cách chỉ ra phương án này không thể đúng')
            continue
        try: x = tinh(k)
        except Exception: errs.append(f'KIEM {L}: không đọc được phép tính "{k}"'); continue
        le = q.get('le', [0] * 4)[j]; tol = 0.51 * 10 ** -le if le else 1e-6 * max(1, abs(val))
        if abs(x - val) > tol: errs.append(f'KIEM {L}: phép tính ra {x:g}, không phải {q["o"][j]}. Lời giải thích phải khớp với phép tính ra đúng số này')
    ts = [b.get(L, '') for L in wrong]
    if len(set(ts)) < 3 and all(ts): warn.append('hai phương án sai dùng chung một lời giải thích')
    if b.get('GHICHU') and b['GHICHU'] not in ('-', 'không', 'Không'): warn.append('ghi chú của Gemini: ' + b['GHICHU'])
    return errs, warn, b

# ---------------------------------------------------------------- chấm cả thư mục
def doc_json(p):
    with io.open(p, encoding='utf-8') as f: return json.load(f)
def tep_ket_qua(folder):
    if not os.path.isdir(folder): return []
    def cu_moi(f):                            # X.txt trước, rồi X-2.txt, X-3.txt, X (4).txt
        m = re.match(r'(.*?)(?:[ _-]*\(?(\d+)\)?)?\.\w+$', f); return m[1], int(m[2] or 1), f
    return [os.path.join(folder, f) for f in sorted((f for f in os.listdir(folder) if f.lower().endswith(('.txt', '.md'))), key=cu_moi)]
_nho = {}
def doc_het(folder):
    """Mọi khối bài làm trong thư mục, bất kể tên tệp: [{mã câu: bài}]. Tệp đã đọc thì nhớ lại."""
    out = []
    for p in tep_ket_qua(folder):
        k = (p, os.path.getmtime(p), os.path.getsize(p))
        if k not in _nho:
            with io.open(p, encoding='utf-8-sig', errors='replace') as f: _nho[k] = doc_bai(f.read())
        out.append(_nho[k])
    return out
def cham_goi(du, goi, folder):
    """{mã câu: (lỗi, cảnh báo, bài)} của một gói; câu có nhiều bản thì lấy bản sau, trừ khi bản sau nhiều lỗi hơn."""
    got = {}
    for bai in doc_het(folder):
        for ma in du['goi'][goi]:
            if ma not in bai: continue
            r = cham_cau(du['cau'][ma], bai[ma])
            if ma not in got or len(r[0]) <= len(got[ma][0]): got[ma] = r
    return got
def bam(ma, L): return hashlib.sha256(f'lemonmath {ma} {L}'.encode()).hexdigest()[:10]
def dap_an(du, ma): return next(L for L in 'ABCD' if bam(ma, L) == du['cau'][ma]['da'])
def lech(du, ma, b): return b.get('DAPAN') not in (None, '?', dap_an(du, ma))

def loi_nhan_sua(du, ds):
    """Lời nhắn gửi lại Gemini cho các câu chưa đạt. ds: [(mã, lỗi, bài cũ hoặc None)]."""
    out = ['Các câu dưới đây chưa đạt. Hãy viết lại TRỌN khối của từng câu theo đúng khuôn, sửa hết các lỗi đã nêu.',
           'Giữ nguyên mọi tiêu chuẩn ở tin nhắn đầu. Chỉ trả về các khối trong MỘT khung mã, không viết gì thêm.', '']
    for ma, errs, b in ds:
        q = du['cau'][ma]; out += [f'##### {ma}', 'Đề: ' + q['q']] + [f'{L}. {o}' for L, o in zip('ABCD', q['o'])]
        out += ['Lỗi cần sửa:'] + ['- ' + e for e in errs]
        if b: out += ['Bài cũ:'] + [f'{k}: {b[k]}' for k in ('DAPAN', 'G1', 'G2', 'G3', 'A', 'KIEM A', 'B', 'KIEM B', 'C', 'KIEM C', 'D', 'KIEM D', 'GHICHU') if b.get(k)]
        out.append('')
    return '\n'.join(out)
GIAI_LAI = 'Hãy giải lại câu này từ đầu bằng một cách khác, thử lại đáp số vào đề. Nếu vẫn ra đáp án cũ thì giữ nguyên và ghi phép thử lại ở dòng GHICHU'

def main():
    try: sys.stdout.reconfigure(encoding='utf-8')
    except Exception: pass
    du = doc_json(os.path.join(HERE, 'du-lieu.json')); kq, sua = os.path.join(HERE, 'ket-qua'), os.path.join(HERE, 'sua'); rows, tong = [], [0, 0, 0]
    for goi, ds in du['goi'].items():
        got = cham_goi(du, goi, kq)
        if not got: continue
        bad = [(ma, ['chưa có bài làm của câu này'], None) for ma in ds if ma not in got] + [(ma, r[0], r[2]) for ma, r in got.items() if r[0]]
        lk = [ma for ma, r in got.items() if not r[0] and lech(du, ma, r[2])]
        tong[0] += len(ds); tong[1] += len(ds) - len(bad); tong[2] += len(lk)
        rows.append(f'{goi}: đạt {len(ds) - len(bad)} trong {len(ds)} câu' + (f'; cần làm lại {len(bad)} câu, gửi tệp sua/{goi}-sua.txt' if bad else '') + (f'; khác đáp án trên web {len(lk)} câu (Claude xem)' if lk else ''))
        path = os.path.join(sua, goi + '-sua.txt')
        if bad:
            os.makedirs(sua, exist_ok=True)
            with io.open(path, 'w', encoding='utf-8') as f: f.write(loi_nhan_sua(du, bad))
        elif os.path.exists(path): os.remove(path)
    text = '\n'.join([f'Đã chấm {len(rows)} gói: đạt {tong[1]} trong {tong[0]} câu.', ''] + rows) if rows else 'Chưa có tệp nào trong thư mục ket-qua.'
    with io.open(os.path.join(HERE, 'bao-cao.txt'), 'w', encoding='utf-8') as f: f.write(text + '\n')
    print(text)
    if rows:                                  # luôn có sẵn tệp mới nhất để gửi lại cho Claude
        import zipfile
        with zipfile.ZipFile(os.path.join(HERE, 'GUI-CLAUDE.zip'), 'w', zipfile.ZIP_DEFLATED) as z:
            for f in sorted(os.listdir(kq)):
                if f.lower().endswith(('.txt', '.md')): z.write(os.path.join(kq, f), 'ket-qua/' + f)
            z.write(os.path.join(HERE, 'bao-cao.txt'), 'bao-cao.txt')
        print('\nĐã gom kết quả vào GUI-CLAUDE.zip. Đính kèm tệp này vào cuộc trò chuyện với Claude, nhắn: nhận bài gợi ý')
if __name__ == '__main__': main()
