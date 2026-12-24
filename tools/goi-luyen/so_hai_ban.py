"""Đối chiếu bản Việt và bản Anh của bộ hoc-sinh-gioi-thcs: cùng thứ tự khối, cùng công thức trong từng khối.
python3 tools/goi-luyen/so_hai_ban.py [chi-tiet]   -> in từng khối còn lệch để đọc bằng mắt"""
import collections, glob, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
D = os.path.join(ROOT, 'content', '%s', 'exams', 'hoc-sinh-gioi-thcs')
MATH = re.compile(r'\$\$(.*?)\$\$|\$((?:\\.|[^$\\])+)\$', re.S)

def norm(m):
    m = m.replace(r'\text{ƯCLN}', r'\gcd').replace(r'\text{BCNN}', r'\operatorname{lcm}').replace(r'\backsim', r'\sim')
    m = re.sub(r'\\widehat\{([^{}]+)\}', r'\\angle \1', m)
    m = re.sub(r'C_\{?([\w+]+?)\}?\^\{?(\w)\}?(?![\w}])', r'\\binom{\1}{\2}', m)
    m = re.sub(r'(\d)\{,\}(\d)', r'\1.\2', m).replace(';', ',')
    m = re.sub(r'\\text\{[^{}]*\}|\\equiv|\\(?:,|;|!|quad|qquad| )', ' ', m)
    return m

def tokens(t):
    out = collections.Counter()
    for a in MATH.finditer(t):
        out.update(re.findall(r'\\[A-Za-z]+|\d+(?:\.\d+)?|[A-Za-z]', norm(a.group(1) or a.group(2))))
    for k in ('\\vdots', '\\mid', '\\dots', '\\ldots', '\\left', '\\right', '\\dfrac', '\\frac', '\\mathbb', '\\in', '\\operatorname'): out.pop(k, None)
    return out

def blocks(t):
    t = t.split('\n---\n', 1)[1]
    return [b for b in re.split(r'\n(?=## |### |:::(?:example|exercise|warning)|::solution|\*\*(?:Lời giải|Solution)\.)', t) if b.strip()]

bad = 0
for f in sorted(glob.glob(os.path.join(D % 'vi', '*.md'))):
    v, e = (blocks(open(p, encoding='utf-8').read()) for p in (f, f.replace(os.sep + 'vi' + os.sep, os.sep + 'en' + os.sep)))
    name = os.path.basename(f)
    if len(v) != len(e): print('✗', name, 'số khối', len(v), len(e)); bad += 1; continue
    for i, (a, b) in enumerate(zip(v, e)):
        x, y = tokens(a), tokens(b)
        d = {k: (x[k], y[k]) for k in set(x) | set(y) if x[k] != y[k]}
        if d:
            bad += 1
            print('·', name, 'khối', i, repr(b.strip().split('\n')[1 if b.startswith(':::') and '\n' in b.strip() else 0][:70]), dict(sorted(d.items())))
print('Số khối lệch:', bad)
