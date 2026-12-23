#!/usr/bin/env python3
"""Bài toán thực tiễn trong ví dụ và câu cuối bài kiểm tra (23/12/2026).

  python3 tools/qa/thuc_tien.py pack <tệp ra>            dựng tệp giao Gemini (chỉ dẫn + bài mẫu + dữ liệu các gói)
  python3 tools/qa/thuc_tien.py check <tệp> [tệp…]       soát kết quả, không sửa gì
  python3 tools/qa/thuc_tien.py apply <tệp> [tệp…]       chèn các mục đạt vào cả bản Việt và bản Anh
  python3 tools/qa/thuc_tien.py con-lai                  các mục trong viec.txt chưa có trong bài học

Sau apply chạy `node tools/lesson-templates-en.js --ghi` (mẫu câu tiếng Anh cho Ngân hàng câu hỏi), rồi check.js và build.
Khuôn một mục, danh sách việc và bài mẫu: giao-viec/thuc-tien/ (README.md, CHI-DAN.md, viec.txt, bai-mau.txt).
"""
import ast, math, operator, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DIR = os.path.join(ROOT, 'giao-viec', 'thuc-tien')
CONTENT = os.path.join(ROOT, 'content')
PER_PACK = 9
CAU, VIDU = ('MUC', 'DAP_SO', 'PHEP_TINH', 'DE_VI', 'GIAI_VI', 'DE_EN', 'GIAI_EN'), ('PHEP_TINH', 'TEN_VI', 'TEN_EN', 'NOI_DUNG_VI', 'NOI_DUNG_EN')
LABEL = re.compile(r'^\s*(' + '|'.join(sorted(set(CAU + VIDU), key=len, reverse=True)) + r')\s*:\s?(.*)$')

# ---------- tính PHEP_TINH mà không chạy mã lạ ----------
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv, ast.FloorDiv: operator.floordiv, ast.Mod: operator.mod}
CMP = {ast.Eq: lambda a, b: abs(a - b) < 1e-9, ast.Lt: operator.lt, ast.Gt: operator.gt, ast.LtE: operator.le, ast.GtE: operator.ge, ast.NotEq: lambda a, b: abs(a - b) >= 1e-9}
FN = {'min': min, 'max': max, 'round': round, 'abs': abs, 'sum': lambda *a: sum(a)}
def calc(text):
    def go(n):
        if isinstance(n, ast.Expression): return go(n.body)
        if isinstance(n, ast.Constant) and type(n.value) in (int, float): return n.value
        if isinstance(n, ast.BinOp) and type(n.op) in OPS: return OPS[type(n.op)](go(n.left), go(n.right))
        if isinstance(n, ast.BinOp) and isinstance(n.op, ast.Pow):
            a, b = go(n.left), go(n.right)
            if abs(a) > 1000 or abs(b) > 6: raise ValueError('luỹ thừa quá lớn')
            return a ** b
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.USub, ast.UAdd)): return -go(n.operand) if isinstance(n.op, ast.USub) else go(n.operand)
        if isinstance(n, ast.Compare):
            v = [go(n.left)] + [go(c) for c in n.comparators]
            return all(CMP[type(o)](v[i], v[i + 1]) for i, o in enumerate(n.ops))
        if isinstance(n, ast.BoolOp) and isinstance(n.op, ast.And): return all([go(v) for v in n.values])
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id in FN and not n.keywords: return FN[n.func.id](*[go(a) for a in n.args])
        raise ValueError('chỉ được dùng số và phép tính')
    return go(ast.parse(text.strip().strip('$`').replace('×', '*').replace('−', '-'), mode='eval'))

# ---------- đọc ----------
def read(path):
    with open(path, encoding='utf-8-sig') as f: return f.read()
def jobs():
    out = {}
    for l in read(os.path.join(DIR, 'viec.txt')).split('\n'):
        if l.strip() and not l.startswith('#'):
            p = [x.strip() for x in l.split('|')] + [''] * 4
            out[p[0]] = {'need': p[1], 'C': p[2], 'V': p[3], 'scope': p[4]}
    return out
def entries(text):
    out, cur, key = [], None, None
    for l in text.replace('\r', '').split('\n'):
        l = l.replace('\u00a0', ' ')
        m = re.match(r'^\s*(?:#+|\*\*)?\s*(CAU|VIDU)\s+`?(g\d+/[\w-]+)`?\s*(?:\*\*)?\s*$', l)
        if m: cur = {'kind': m[1], 'id': m[2], 'f': {}}; out.append(cur); key = None; continue
        if re.match(r'^\s*(?:#+|\*\*)?\s*HET\s*(?:\*\*)?\s*$', l): cur = key = None; continue
        if cur is None: continue
        m = LABEL.match(l)
        if m: key = m[1]; cur['f'][key] = [m[2]] if m[2].strip() else []
        elif key: cur['f'][key].append(l.rstrip())
    for e in out: e['f'] = {k: '\n'.join(v).strip() for k, v in e['f'].items()}
    return out
def lesson(lid, lang): return os.path.join(CONTENT, lang, lid + '.md')
def young(s): return bool(re.search(r'^young:\s*true', s[:600], re.M))
def box(s, head): return list(re.finditer(r'^:::' + head + r'[ \t]*\n(?:(?!^:::[ \t]*$).*\n)*?^:::[ \t]*$', s, re.M))
def main_quiz(s): m = box(s, r'quiz(?:[ \t]+kids)?'); return m[-1] if m else None

# ---------- soát ----------
SCENE = 'kẹo|bánh|mèo|chó|vịt|gà|xe|bóng|nến|hoa|sách|truyện|thuyền|kiến|ong|thỏ|chim|cá|trứng|que kem|pi-da|bể|trường'
def numbers(t, lang):
    t = re.sub(r'\\text\{[^{}]*\}', ' ', t).replace('\\,', '')
    t = t.replace('{,}', '.') if lang == 'vi' else t
    t = re.sub(r'\bg\d+/', '', t)
    m = ' '.join(re.findall(r'\$\$?(.*?)\$\$?', t, re.S))
    return sorted(float(x) for x in re.findall(r'\d+(?:\.\d+)?', m))
def review(e, need):
    err, warn, f = [], [], e['f']
    lid, kind = e['id'], e['kind']
    if lid not in need: return ['mã bài không có trong danh sách việc'], warn
    if ('C' if kind == 'CAU' else 'V') not in need[lid]['need']: err.append('bài này không cần mục ' + kind)
    miss = [k for k in (CAU if kind == 'CAU' else VIDU) if not f.get(k)]
    if miss: return err + ['thiếu ' + ', '.join(miss)], warn
    vi = read(lesson(lid, 'vi')); kid = young(vi)
    pairs = [('DE', 'GIAI')] if kind == 'CAU' else [('TEN', 'NOI_DUNG')]
    for lang in ('VI', 'EN'):
        t = '\n'.join(f[p + '_' + lang] for p in pairs[0])
        if re.search(r'^\s*:::|^::\w|<[a-z/]', t, re.M): err.append(lang + ': có thẻ ::: hoặc HTML')
        if t.count('$') % 2: err.append(lang + ': lẻ dấu $')
        if re.search(r'\bcite\b|```|\[\d+\]', t): err.append(lang + ': còn dấu trích dẫn hoặc dấu ```')
        plain = re.sub(r'\$\$?.*?\$\$?', ' ', t, flags=re.S)
        if re.search(r'\d\s*/\s*\d', t): err.append(lang + ': phân số viết bằng gạch chéo')
        if re.search(r'\d', re.sub(r'\b\d[A-Z]\d?\b|\b\d[A-Z]\b', '', plain)): warn.append(lang + ': có số nằm ngoài $...$')
        if '!' in re.sub(r'\\!', '', plain): warn.append(lang + ': có dấu chấm than')
        if lang == 'VI' and re.search(r'\d\.\d', t): err.append('VI: số thập phân phải viết 0{,}6')
        if lang == 'EN' and ('{,}' in t or re.search(r'\d,\d', t)): err.append('EN: số thập phân phải viết 0.6')
        if lang == 'VI' and '\\div' in t: err.append('VI: phép chia viết bằng dấu hai chấm')
        if lang == 'EN' and re.search(r'\d\s*:\s*\d', t): err.append('EN: phép chia viết bằng \\div')
        if '\\cdot' in t or re.search(r'\d\s*[*x]\s*\d', t): err.append(lang + ': phép nhân viết bằng \\times')
        if re.search(r'\d\{,\}\d{3}\b|\d,\d{3}\b', t): warn.append(lang + ': xem lại số có hàng nghìn, phải viết 4\\,000')
    if re.search(r'\bđồng\b', f.get('DE_EN', '') + f.get('NOI_DUNG_EN', '')): warn.append('EN: tiểu học viết "dong", không dấu')
    if re.search(r'\bbạn (?:hãy|có thể|tính|thử)\b', f.get('DE_VI', '') + f.get('GIAI_VI', '') + f.get('NOI_DUNG_VI', '')): warn.append('VI: tiểu học gọi học sinh là "em"')
    if re.search(r'tuyệt vời|siêu |bí kíp|dễ thấy|rõ ràng|hiển nhiên|giả sử', ' '.join(f.values()), re.I): warn.append('có từ nên tránh')
    a, b = ('DE_VI', 'DE_EN') if kind == 'CAU' else ('NOI_DUNG_VI', 'NOI_DUNG_EN')
    for a, b in [(a, b), ('GIAI_VI', 'GIAI_EN') if kind == 'CAU' else ('TEN_VI', 'TEN_EN')]:  # build cần hai bản khớp số (tools/lesson-templates-en.js)
        x, y = numbers(f[a], 'vi'), numbers(f[b], 'en')
        if x != y: err.append('số trong %s và %s khác nhau: %s / %s' % (a, b, x, y))
    if kind == 'CAU' and re.search(r'\b(above|earlier|previous|preceding)\b|same (data|table|situation)|question \d', f['DE_EN'], re.I): err.append('DE_EN: không dùng "above", "earlier", "previous" (máy hiểu là câu dựa vào câu khác)')
    if kind == 'CAU' and re.search(r'câu (hỏi )?(trên|trước|\d)|(ở|nói|kể|nêu) trên|(bảng|hình) (ở )?(trên|trước)', f['DE_VI']): err.append('DE_VI: không nhắc tới câu, hình hay bảng ở trên')
    try: val = calc(f['PHEP_TINH'])
    except Exception as ex: err.append('PHEP_TINH không tính được: %s' % ex); val = None
    if not re.search(r'[-+*/%(]', f['PHEP_TINH'].strip().lstrip('-')): warn.append('PHEP_TINH chỉ chép đáp số, chưa tính từ số trong đề')
    if kind == 'CAU':
        k = f['DAP_SO'].strip('$ .').replace(',', '.')
        if f['MUC'].strip() not in ('NB', 'TH', 'VD'): err.append('MUC phải là NB, TH hoặc VD')
        if not re.fullmatch(r'\d+(\.\d+)?', k): err.append('DAP_SO phải là một số')
        else:
            if len(k) > 4: err.append('DAP_SO dài hơn 4 kí tự')
            if '.' in k and k.endswith('0'): err.append('DAP_SO thừa số 0 ở cuối')
            if kid and '.' in k: err.append('bài này cần đáp số là số tự nhiên')
            if val is not None and (isinstance(val, bool) or abs(val - float(k)) > 1e-9): err.append('PHEP_TINH ra %s, khác DAP_SO %s' % (val, k))
            if float(k) not in numbers(f['GIAI_VI'], 'vi'): err.append('GIAI_VI không nêu đáp số %s' % k)
        w = len(re.sub(r'\$[^$]*\$', ' x ', f['DE_VI']).split())
        top = {'g1': 32, 'g2': 38, 'g3': 55}.get(lid.split('/')[0], 70)
        if w > top: warn.append('đề dài %d từ (nên ≤ %d)' % (w, top))
        if not f['DE_VI'].rstrip().endswith(('?', '.', ')')): warn.append('đề chưa kết thúc bằng câu hỏi')
    else:
        if val is False: err.append('PHEP_TINH sai')
        if not kid and '**Lời giải.**' not in f['NOI_DUNG_VI']: err.append('NOI_DUNG_VI thiếu "**Lời giải.**"')
        if not kid and '**Solution.**' not in f['NOI_DUNG_EN']: err.append('NOI_DUNG_EN thiếu "**Solution.**"')
        if not kid and 'Vậy' not in f['NOI_DUNG_VI']: warn.append('lời giải chưa có câu "Vậy …"')
        if f['NOI_DUNG_VI'].count('$$') % 2 or f['NOI_DUNG_EN'].count('$$') % 2: err.append('lẻ dấu $$')
    return err, warn

# ---------- chèn ----------
def add_question(s, e, lang):
    f, L = e['f'], lang.upper(); key = f['DAP_SO'].strip('$ .').replace(',', '.')
    m = main_quiz(s)
    if not m or f['DE_' + L] in s: return None
    p = m.end() - 3
    return s[:p].rstrip('\n') + '\n\n::sa %s\n%s\n::key %s\n%s\n' % (f['MUC'].strip(), f['DE_' + L], key.replace('.', ',') if lang == 'vi' else key, f['GIAI_' + L]) + s[p:]
def add_example(s, e, lang):
    f, L = e['f'], lang.upper()
    if ':::example ' + f['TEN_' + L] + '\n' in s: return None
    ms = box(s, r'example[^\n]*')
    if not ms: return None
    n = re.compile(r'^(## |:::(warning|exercise|tip|terms)\b)', re.M).search(s, ms[-1].end())
    if not n: return None
    head = ''
    step = re.findall(r'^## (Cùng làm|Try together) (\d+)$', s, re.M)
    if step: head = '## %s %d\n\n' % (step[-1][0], int(step[-1][1]) + 1)
    return s[:n.start()] + head + ':::example %s\n%s\n:::\n\n' % (f['TEN_' + L], f['NOI_DUNG_' + L]) + s[n.start():]

def run(paths, write):
    need, seen, good, bad = jobs(), set(), 0, 0
    scenes = {}
    for path in paths:
        es = entries(read(path))
        if not es: print('%s: KHÔNG ĐỌC ĐƯỢC mục nào (xem lại khuôn "### CAU <mã bài>")' % path); bad += 1
        for e in es:
            tag = '%s %s' % (e['kind'], e['id']); err, warn = review(e, need)
            if tag in seen: err.append('mục này đã có ở trên')
            seen.add(tag)
            new = {}
            if not err:
                for lang in ('vi', 'en'):
                    new[lang] = (add_question if e['kind'] == 'CAU' else add_example)(read(lesson(e['id'], lang)), e, lang)
                    if new[lang] is None: err.append(lang + ': không tìm được chỗ chèn, hoặc bài đã có mục này')
            if err: bad += 1; print('LỖI  ' + tag + '\n     - ' + '\n     - '.join(err + warn)); continue
            good += 1
            if warn: print('XEM  ' + tag + '\n     - ' + '\n     - '.join(warn))
            for w in set(re.findall(r'(?<!\w)(' + SCENE + r')(?!\w)', (e['f'].get('DE_VI') or e['f'].get('TEN_VI', '') + ' ' + e['f'].get('NOI_DUNG_VI', '')).lower())): scenes[w] = scenes.get(w, 0) + 1
            if write:
                for lang, t in new.items():
                    with open(lesson(e['id'], lang), 'w', encoding='utf-8') as h: h.write(t)
    print('\n%d mục đạt, %d mục lỗi%s.' % (good, bad, ', đã chèn các mục đạt vào bài học' if write else ''))
    top = [k for k, v in sorted(scenes.items(), key=lambda x: -x[1]) if v > max(4, good * .25)]
    if top: print('Bối cảnh lặp nhiều: ' + ', '.join(top))
    return bad

# ---------- dựng tệp giao ----------
def short(t, n): t = re.sub(r'\s+', ' ', t).strip(); return t if len(t) <= n else t[:n].rsplit(' ', 1)[0] + ' …'
def digest(lid, j):
    s, en = read(lesson(lid, 'vi')), read(lesson(lid, 'en'))
    title = lambda x: re.search(r'^title:\s*(.*)$', x, re.M)[1].strip('"')
    summ = re.search(r'^## Tóm tắt\n(.*?)^## ', s + '\n## ', re.M | re.S)
    bul = [short(l[1:], 120) for l in (summ[1].split('\n') if summ else []) if l.startswith('-')][:3]
    old = []
    for m in box(s, r'(?:example|exercise)[^\n]*'):
        t = re.split(r'\*\*(?:Lời giải|Bài giải)|^::hint', m[0], flags=re.M)[0]
        head, _, body = t.partition('\n'); body = re.sub(r'^:::\s*$', '', body, flags=re.M)
        t = re.sub(r'^:::\w+\s*', '', head) + ' ' + body
        if re.search(r'(?<!\w)(' + SCENE + r'|quả|chiếc|viên|quyển|bạn|bút|con|cây|đồng|thùng|vườn|ruộng|dây)(?!\w)', t): old.append(short(t, 80))
    m = main_quiz(s); last = re.split(r'^::key', re.split(r'^::(?:mc|tf|sa)[^\n]*\n', m[0], flags=re.M)[-1], flags=re.M)[0] if m else ''
    out = ['BÀI %s' % lid, 'Tên: %s / %s' % (title(s), title(en)), 'Kiểu bài: ' + ('NHỎ' if young(s) else 'THƯỜNG'), 'Phạm vi: ' + j['scope']]
    if bul: out.append('Em vừa học: ' + ' | '.join(bul))
    if old: out.append('Đã có, tránh trùng: ' + ' | '.join(old[:4]))
    if 'C' in j['need']:
        if last.strip(): out.append('Câu cuối hiện nay: ' + short(last, 90))
        out.append('→ CAU. Bối cảnh: ' + j['C'])
    if 'V' in j['need']: out.append('→ VIDU. Bối cảnh: ' + j['V'])
    return '\n'.join(out)
def pack(out):
    need = jobs(); ids = list(need); packs = [ids[i:i + PER_PACK] for i in range(0, len(ids), PER_PACK)]
    text = read(os.path.join(DIR, 'CHI-DAN.md')).replace('[[BAI-MAU]]', read(os.path.join(DIR, 'bai-mau.txt')).strip()).replace('[[SO-GOI]]', str(len(packs)))
    count = lambda p, c: sum(c in need[i]['need'] for i in p)
    rows, body = [], []
    for n, p in enumerate(packs, 1):
        rows.append('| %d | %s | %d | %d | %d |' % (n, 'lớp ' + ', '.join(sorted({i.split('/')[0][1:] for i in p})), count(p, 'C'), count(p, 'V'), count(p, 'C') + count(p, 'V')))
        body.append('## GÓI %d (%d CAU, %d VIDU; tệp trả về: TT-%02d.txt)\n\n%s' % (n, count(p, 'C'), count(p, 'V'), n, '\n\n'.join(digest(i, need[i]) for i in p)))
    text = text.replace('[[BANG-GOI]]', '\n'.join(rows)).replace('[[DU-LIEU]]', '\n\n'.join(body))
    with open(out, 'w', encoding='utf-8') as f: f.write(text)
    print('%s: %d gói, %d bài, %d CAU, %d VIDU, %d kB' % (out, len(packs), len(ids), count(ids, 'C'), count(ids, 'V'), len(text.encode()) // 1024))

def remaining():
    """Mục còn thiếu: so số câu và số ví dụ hiện có với lúc giao (moc.txt)."""
    base = dict(l.split(' ', 1) for l in read(os.path.join(DIR, 'moc.txt')).split('\n') if l.strip())
    n = 0
    for lid, j in jobs().items():
        s = read(lesson(lid, 'vi')); q, x = map(int, base[lid].split())
        miss = [k for k, now, was in (('CAU', count_q(s), q), ('VIDU', len(box(s, r'example[^\n]*')), x)) if k[0] in j['need'] and now <= was]
        if miss: n += len(miss); print(lid, ' '.join(miss))
    print('Còn %d mục.' % n)
def count_q(s): m = main_quiz(s); return len(re.findall(r'^::(?:mc|tf|sa)\b', m[0], re.M)) if m else 0

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['pack'] and len(a) == 2: pack(a[1])
    elif a[:1] in (['check'], ['apply']) and len(a) > 1: sys.exit(1 if run(a[1:], a[0] == 'apply') else 0)
    elif a[:1] == ['con-lai']: remaining()
    else: print(__doc__)
