"""Chữ toán viết trên một dòng ("BH/AB = 8/40 = 0,2", "√(OM² − OA²)") → HTML có công thức MathML dàn đúng kiểu.

23/12/2026, chủ dự án: "đừng bao giờ viết kiểu phân số 16/20". Phân số luôn có tử ở trên, mẫu ở dưới; căn có dấu gạch phủ hết
biểu thức; góc có mũ như trong đáp án của Sở. Dùng cho các bộ đề dựng bằng Python (tools/hcm22, …), in bằng Chrome.

    html = to_html('Vậy S = πx²/4 (m²).')

24/12/2026: hệ phương trình viết <sys>x + y = 5|x − y = 1</sys>; vectơ viết mũi tên ghép U+20D7 ngay sau tên ("AB⃗", "u⃗"); căn bậc ba viết ∛.

Chữ tiếng Việt giữ nguyên; chỉ những đoạn là toán (có phép tính, biến, tên điểm) thành công thức. `slashes(text)` trả các dấu
gạch chéo còn sót trong phần chữ (để kiểm: chỉ được là đơn vị như m/s, ngày tháng).
"""
import html
import re

NBSP = '\u00a0'
SUPS = {'²': '2', '³': '3', '⁴': '4'}
SUBS = {'₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4'}
RELS = '=<>≥≤≈≠⇔⇒→∈'
SEPS = set(RELS) | set('+−±×:;,⊥')
OPS = set(RELS) | set('+−±×·/⊥')
FUNCS = {'sin', 'cos', 'tan', 'cot', 'lim', 'max', 'min', 'ln', 'log'}
UNITS = {'N', 'm', 'cm', 'dm', 'km', 'mm', 'kg', 'g', 'l', 's', 'h', 'ha', 'ml', 'ms'}
NOT_MATH = {'SAI', 'TP', 'HCM', 'THPT', 'THCS', 'TNR', 'VN'}
TOKEN = re.compile(
    r'(?P<cu>(?<![A-Za-zÀ-ỹ])(?:km/h|hải lí/giờ|người/ngày)(?![A-Za-zÀ-ỹ])|(?<![\w,])1[0-2][A-E](?![\w′]))|(?P<sys><sys>.*?</sys>)|(?P<chem>\ue000.*?\ue001)|(?P<sub><sub>.*?</sub>)|(?P<sup><sup>.*?</sup>)|(?P<tag></?(?:b|i)>|<br/>)'
    r'|(?P<num>\d+(?:' + NBSP + r'\d{3})*(?:,\d+)?)'
    r'|(?P<word>[πΔℓα-ω]|[^\W\d_²³⁴₀-₄πΔℓα-ω]+(?:\u0304)?)|(?P<sp>[ ' + NBSP + r']+)|(?P<ch>.)', re.S)
# chemistry in a problem about balancing an equation: "xFe + yO₂ → Fe₃O₄" keeps its symbols upright
CHEM = re.compile(r'(?<![A-Za-zÀ-ỹ])([a-z]?\d*)((?:(?:Fe|Al|Cl|Na|Ca|Mg|[HCNOPKS])[₂-₈]?){1,5})(?![A-Za-zÀ-ỹ])')
VIET = re.compile(r'[^A-Za-zα-ωΔπℓℝ\u0304]')


class Tok:
    __slots__ = ('k', 's', 'math', 'unit')

    def __init__(self, k, s):
        self.k, self.s, self.math, self.unit = k, s, False, False


def tokens(text):
    out = []
    if re.search('[HO]₂', text) and re.search('→|hóa học|nguyên tử', text):
        text = CHEM.sub('\\1\ue000\\2\ue001', text)
    for m in TOKEN.finditer(text):
        k = m.lastgroup
        s = m.group(0)
        if k == 'word' and (s in ('ax', 'bx', 'by', 'cx', 'xy', 'kx', 'mx', 'Lx') or
                            out and out[-1].s == 'π' and re.fullmatch('[A-Za-z]{2}', s)):   # ax², πRn
            out += [Tok('word', c) for c in s]
            continue
        out.append(Tok(k, s))
    return out


def is_var(t):
    s = t.s.replace('\u0304', '')
    if t.k != 'word' or VIET.search(s) or s in NOT_MATH:
        return False
    return len(s) == 1 or s in FUNCS or (s.isupper() and 2 <= len(s) <= 4) or bool(re.fullmatch('[ABCO][xyzt]|O[xyz]{2,3}', s))   # OAM, Ax, Oxy


def close_of(ts, i):
    pairs = {'(': ')', '[': ')]', '{': '}'}
    want, depth = pairs[ts[i].s], 0
    for j in range(i, len(ts)):
        if ts[j].k == 'ch' and ts[j].s in '([{':
            depth += 1
        elif ts[j].k == 'ch' and ts[j].s in ')]}':
            depth -= 1
            if not depth:
                return j
    return None


def mark(ts):
    """Decide which tokens are maths."""
    n = len(ts)
    prev = lambda i: next((ts[j] for j in range(i - 1, -1, -1) if ts[j].k != 'sp'), None)
    follow = lambda i: next((ts[j] for j in range(i + 1, n) if ts[j].k != 'sp'), None)
    for i, t in enumerate(ts):
        if t.k == 'cu':                                             # km/h, lớp 12A stay as they are written, also in "(km/h)"
            t.unit = True
            continue
        if t.k == 'word' and re.fullmatch('[a-d]', t.s):          # "a)" is a label, "câu a" too
            p, f = prev(i), follow(i)
            if f and f.s == ')' and i + 1 < n and ts[i + 1].s == ')' and (p is None or p.s != '(' and p.s not in OPS and not p.math) or p and p.s in ('câu', 'ý'):
                continue
        if t.k == 'word' and t.s in UNITS:
            p, f = prev(i), follow(i)
            if (p and p.k == 'num' and ts[i - 1].k == 'sp') or (p and f and p.s == '(' and (f.s == ')' or f.s in SUPS and (g := follow(i + 1)) and g.s == ')')
                                                               and i and ts[i - 1].s == '(' and i > 1 and ts[i - 2].k == 'sp'):
                t.unit = True
                continue
            if i + 1 < n and ts[i + 1].s in SUPS and p and p.s in '.…':      # "8 km² = ... m²"
                t.unit = True
                continue
            if p and p.s == '/' and i > 1 and ts[i - 2].s == 'đồng':              # 280 000 đồng/m
                t.unit = ts[i - 1].unit = True
                continue
            if p and p.s == '…' and ts[i - 1].k == 'sp':                       # "…………… m"
                t.unit = True
                continue
            if p and p.s == '/' and i > 1 and ts[i - 2].unit:
                t.unit = True
                ts[i - 1].unit = True
                continue
        if t.k in ('num', 'sub', 'sup', 'sys') or is_var(t):
            t.math = True
        elif t.k == 'ch' and (t.s in OPS or t.s in '√∛∠°|∞′\u20d7' or t.s in SUPS or t.s in SUBS):
            t.math = True
    for i, t in enumerate(ts):                    # m², cm³: the exponent belongs to the unit
        if t.k == 'ch' and t.s in SUPS and i and ts[i - 1].unit:
            t.math, t.unit = False, True
        if t.s == '/' and i and (ts[i - 1].unit or t.unit):
            t.math = False
    for i, t in enumerate(ts):                    # "6 cm" stays on one line
        if t.unit and i > 1 and ts[i - 1].s == ' ' and ts[i - 2].k == 'num':
            ts[i - 1].s = NBSP
    colons(ts)
    changed = True
    while changed:                                # a bracket whose whole inside is maths is maths
        changed = False
        for i, t in enumerate(ts):
            if t.k == 'ch' and t.s in '([{' and not t.math:
                j = close_of(ts, i)
                if j is None:
                    continue
                inner = [x for x in ts[i + 1:j] if x.k not in ('sp', 'cu')]
                if inner and all(x.math or x.unit or (x.k == 'ch' and x.s in ';,…') for x in inner) and any(x.math for x in inner):
                    label = len(inner) == 1 and inner[0].k == 'num' and ts[i - 1].k == 'sp' if i else False
                    if label and not (prev(i) and prev(i).math):
                        continue                  # "(1)" in a sentence
                    for x in ts[i:j + 1]:
                        x.math = True
                    changed = True
        colons(ts)


def colons(ts):
    """" : " between two maths items is a division sign."""
    for i, t in enumerate(ts):
        if t.k == 'ch' and t.s == ':' and not t.math and 1 < i < len(ts) - 2 and ts[i - 1].k == 'sp' and ts[i + 1].k == 'sp':
            if ts[i - 2].math and (ts[i + 2].math or ts[i + 2].s == '(') and ts[i - 2].s not in RELS:
                t.math = True


# ---- tree ----
def atoms(ts):
    """Token list (maths only) → list of nodes: (kind, …)."""
    out, i = [], 0
    while i < len(ts):
        t = ts[i]
        if t.k == 'sp':
            if out:
                out.append(('sp',))
            i += 1
            continue
        if t.k == 'num':
            out.append(('num', t.s))
        elif t.k == 'word':
            out.append(('unit', t.s) if t.unit else ('fn', t.s) if t.s in FUNCS else ('id', t.s))
        elif t.k in ('sub', 'sup'):
            base = out.pop() if out else ('id', '')
            out.append((t.k, base, atoms_all(re.sub(r'</?su[bp]>', '', t.s))))
        elif t.s in SUPS:
            base = out.pop()
            out.append(('sup', base, [('num', SUPS[t.s])]))
        elif t.s in SUBS:
            base = out.pop()
            out.append(('sub', base, [('num', SUBS[t.s])]))
        elif t.s == '°':
            base = out.pop()
            out.append(('sup', base, [('op', '∘')]))
        elif t.s == '′':
            base = out.pop()
            out.append(('sup', base, [('prime',)] * (not base[1].isupper() if base[0] == 'id' else 1) + [('op', '′')]) if base[0] != 'sup' else ('sup', base[1], base[2] + [('op', '′')]))
        elif t.k == 'sys':
            out.append(('sys', [atoms_all(x) for x in t.s[5:-6].split('|')]))
        elif t.s == '\u20d7':
            name = [out.pop()]                                      # "B′C′⃗", "A′C⃗": the arrow covers both points
            while out and out[-1][0] == 'sup' and out[-1][1][0] == 'id' and out[-1][1][1].isupper() and out[-1][2][-1] == ('op', '′'):
                name.insert(0, out.pop())
            out.append(('vec', name))
        elif t.s in '√∛':
            kind = 'sqrt' if t.s == '√' else 'cbrt'
            if ts[i + 1].s == '(':
                j = close_of(ts, i + 1)
                out.append((kind, fractions(atoms(ts[i + 2:j]))))
                i = j + 1
                continue
            out.append((kind, atoms([ts[i + 1]])))
            i += 2
            continue
        elif t.s == '∠':
            out.append(('angle', ts[i + 1].s))
            i += 2
            continue
        elif t.s == '|':
            j = next(k for k in range(i + 1, len(ts)) if ts[k].s == '|')
            out.append(('group', '|', fractions(atoms(ts[i + 1:j])), '|'))
            i = j + 1
            continue
        elif t.s in '([{':
            j = close_of(ts, i)
            out.append(('group', t.s, fractions(atoms(ts[i + 1:j])), ts[j].s))
            i = j + 1
            continue
        else:
            out.append(('op', t.s))
        i += 1
    return out


def atoms_all(text):
    ts = tokens(text)
    for t in ts:
        t.math = True
    return fractions(atoms(ts))


def bare(node):
    """The inside of a bracket that a fraction bar makes useless: (x + 3)/(x − 3)."""
    if len(node) == 1 and node[0][0] == 'group' and node[0][1] == '(':
        return node[0][2]
    return node


def fractions(ns):
    while ('op', '/') in ns:
        k = ns.index(('op', '/'))
        i = k
        while i > 0:
            p = ns[i - 1]
            if p == ('sp',) or p[0] == 'op' and p[1] in SEPS:
                break
            i -= 1
        j = k + 1
        if ns[j] == ('op', '−'):
            j += 1
        j += 1
        assert k - i >= 1, 'thiếu tử số'
        ns = ns[:i] + [('frac', bare(ns[i:k]), bare(ns[k + 1:j]))] + ns[j:]
    out = []
    for i, x in enumerate(ns):                   # (1/3)t³, (5π/12)x²: the bracket only held the fraction together
        applied = out and out[-1][0] in ('id', 'sup', 'sub', 'num', 'group') and out[-1] != ('sp',)
        if x[0] == 'group' and x[1] == '(' and [c[0] for c in x[2]] == ['frac'] and not applied:
            out += x[2]
        else:
            out.append(x)
    return out


# the hat over the name of an angle, as wide as the name, and the gap Chrome leaves after a small root sign (closed by script)
CSS = '''
mtd { text-align: left; padding: .08em 0; } mtable { text-align: left; }
.goc { padding-top: .3em; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 20' preserveAspectRatio='none'%3E%3Cpath d='M2 18 50 3 98 18' fill='none' stroke='black' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E") top/100% .3em no-repeat; }
'''
SCRIPT = '''() => document.querySelectorAll('msqrt, mroot').forEach((r) => {
  const inside = r.tagName === 'mroot' ? r.firstElementChild : r.lastElementChild;
  const gap = r.getBoundingClientRect().right - inside.getBoundingClientRect().right;
  if (gap > 1.5) r.style.marginRight = (1 - gap) + 'px';
})'''


def esc(s):
    return html.escape(s, quote=False)


def tall(ns):
    """Does a bracket round these need to grow?"""
    return any(n[0] in ('frac', 'sqrt', 'cbrt') or n[0] in ('sup', 'sub') and tall([n[1]]) or n[0] == 'group' and tall(n[2]) for n in ns)


def mml(ns):
    return ''.join(one(n, ns[i - 1] if i else None, ns[i + 1] if i + 1 < len(ns) else None) for i, n in enumerate(ns))


def row(ns):
    s = mml(ns)
    return s if len(ns) == 1 else f'<mrow>{s}</mrow>'


def one(n, before=None, after=None):
    k = n[0]
    if k == 'sp':
        # a blank between two items that are not operators keeps words apart ("tan 32°", "OA, OB")
        if before and after and before[0] not in ('op', 'sp') and after[0] not in ('op', 'sp'):
            if before[0] == 'num' and after[0] == 'frac':                                     # a mixed number
                return '<mspace width="0.1em"/>'
            return '<mspace width="0.18em"/>' if before[0] == 'fn' else '<mspace width="0.28em"/>'
        return ''
    if k == 'prime':
        return '<mspace width="-0.16em"/>'
    if k == 'num':
        return '<mn>' + esc(n[1]).replace(NBSP, '\u2009') + '</mn>'
    if k == 'unit':
        return f'<mi mathvariant="normal">{esc(n[1])}</mi>' if len(n[1]) == 1 else f'<mi>{esc(n[1])}</mi>'
    if k == 'fn':
        return f'<mi>{n[1]}</mi>'
    if k == 'id':
        s = n[1]
        if '\u0304' in s:
            return f'<mover accent="true">{one(("id", s.replace(chr(0x304), "")))}<mo stretchy="false">¯</mo></mover>'
        if s in 'πΔℝ∞':
            return f'<mi mathvariant="normal">{s}</mi>'
        return ''.join(f'<mi>{c}</mi>' for c in s) if len(s) == 1 else '<mrow>' + ''.join(f'<mi>{c}</mi>' for c in s) + '</mrow>'
    if k == 'op':
        s = n[1]
        if s == '∞':
            return '<mi mathvariant="normal">∞</mi>'
        if s in '+−±':
            prefix = before is None or before[0] == 'op' or before == ('sp',) and after and after != ('sp',)
            return f'<mo form="{"prefix" if prefix else "infix"}">{s}</mo>'
        if s in ',;':
            return f'<mo separator="true">{s}</mo>'
        if s in '⇔⇒→':
            return f'<mo stretchy="false" lspace="{"0.3em" if before else "0"}" rspace="0.3em">{s}</mo>'
        if s == ':':
            return '<mo lspace="0.25em" rspace="0.25em">:</mo>'
        return f'<mo>{esc(s)}</mo>'
    if k in ('sub', 'sup'):
        base = one(n[1])
        if k == 'sup' and n[1][0] == 'sub':       # x with a subscript, then squared
            return f'<msubsup>{one(n[1][1])}{row(n[1][2])}{row(n[2])}</msubsup>'
        if n[1][0] == 'group':
            return f'<m{k}>{base}{row(n[2])}</m{k}>'
        return f'<m{k}>{base}{row(n[2])}</m{k}>'
    if k == 'sqrt':
        return f'<msqrt>{mml(n[1])}</msqrt>'
    if k == 'cbrt':
        return f'<mroot>{row(n[1])}<mn>3</mn></mroot>'
    if k == 'vec':
        wide = 'true' if len(n[1]) > 1 or n[1][0][0] != 'id' or len(n[1][0][1]) > 1 else 'false'
        return f'<mover accent="true">{row(n[1])}<mo stretchy="{wide}">→</mo></mover>'
    if k == 'sys':
        rows = ''.join(f'<mtr><mtd>{row(x)}</mtd></mtr>' for x in n[1])
        return f'<mrow><mo form="prefix" stretchy="true">{{</mo><mtable displaystyle="true" columnalign="left" rowspacing="0.15em">{rows}</mtable></mrow>'
    if k == 'angle':
        return f'<mrow class="goc">{one(("id", n[1]))}</mrow>'      # the hat is drawn by the style sheet (GOC)
    if k == 'group':
        grow = 'true' if tall(n[2]) else 'false'
        return f'<mrow><mo form="prefix" stretchy="{grow}">{n[1]}</mo>{mml(n[2])}<mo form="postfix" stretchy="{grow}">{n[3]}</mo></mrow>'
    if k == 'frac':
        return f'<mfrac>{row(n[1])}{row(n[2])}</mfrac>'
    raise ValueError(k)


def runs(ts):
    """[(is_maths, tokens)] in reading order; blanks at the ends of a formula go to the text."""
    out, i = [], 0
    while i < len(ts):
        j = i
        if ts[i].math:
            last = i
            while j < len(ts) and (ts[j].math or ts[j].k == 'sp'):
                if ts[j].math:
                    last = j
                j += 1
            seg = ts[i:last + 1]
            # two items side by side with no operator are two formulas, not a product ("vuông tại A OM")
            out.append((True, seg))
            i = last + 1
        else:
            while j < len(ts) and not ts[j].math:
                j += 1
            out.append((False, ts[i:j]))
            i = j
    return out


def to_html(text):
    ts = tokens(text)
    mark(ts)
    parts = []
    for is_math, seg in runs(ts):
        src = ''.join(t.s for t in seg)
        if not is_math:
            parts.append(''.join(t.s if t.k == 'tag' else '<span class="hh">' + re.sub('([₂-₈])', lambda m: f'<sub>{ord(m.group(1)) - 0x2080}</sub>', t.s[1:-1]) + '</span>' if t.k == 'chem' else esc(t.s) for t in seg))
        elif all(t.k in ('num', 'sp') for t in seg):
            parts.append(esc(src))
        else:
            ns = fractions(atoms(seg))
            while ns and ns[-1] == ('sp',):
                ns.pop()
            # break long lines at ⇔, = and so on: one <math> per piece
            pieces, cur = [], []
            for i, x in enumerate(ns):
                long = sum(y[0] != 'sp' for y in cur) > 3 or any(y[0] in ('frac', 'sqrt', 'cbrt') for y in cur)
                if x[0] == 'op' and (x[1] in '⇔⇒' and cur or x[1] in '=≈' and long):
                    pieces.append(cur)
                    cur = []
                cur.append(x)
            pieces.append(cur)
            # an operator at the edge of a formula, next to words: the blank between the words is enough
            if len(pieces) == 1 and ns[0][0] == 'op' and ns[0][1] in OPS and ns[0][1] not in RELS and (ns[0][1] not in '+−±' or ns[1:2] == [('sp',)]) or \
                    ns[-1][0] == 'op' and ns[-1][1] in OPS:
                edge = f'<math displaystyle="true">{row(ns)}</math>'
                if ns[0][0] == 'op':
                    edge = edge.replace('<mo', '<mo lspace="0"', 1)
                if ns[-1][0] == 'op':
                    k = edge.rfind('<mo')
                    edge = edge[:k] + '<mo rspace="0"' + edge[k + 3:]
                parts.append(re.sub(r'(<mo [lr]space="0"[^>]*?) form="\w+"', r'\1 form="infix"', edge))
                continue
            # a relation that opens a piece keeps its space only when a formula stands before it on the line
            parts.append('<wbr>'.join('<math displaystyle="true">' + row(p).replace('<mo', '<mo lspace="0.28em"' if k else '<mo lspace="0"', 1)
                                      .replace('lspace="0.28em" stretchy="false" lspace="0"', 'lspace="0.3em" stretchy="false"')
                                      .replace('lspace="0" stretchy="false" lspace="0"', 'lspace="0" stretchy="false"') + '</math>'
                                      if p[0][0] == 'op' and p[0][1] in RELS else f'<math displaystyle="true">{row(p)}</math>'
                                      for k, p in enumerate(pieces)))
    out = ''.join(parts)
    out = re.sub(r'(</math>|\d) \(((?:m|cm|dm|km|kg|g|s|đồng)[²³]?)\)', '\\1\u00a0(\\2)', out)      # "= 16 (cm)" stays on one line
    # a full stop or a bracket never leaves the formula it belongs to
    return re.sub(r'(\(?)(<math(?:(?!</math>).)*</math>(?:<span class="hh">.*?</span>)?)((?:\u00a0\((?:m|cm|dm|km|kg|g|s|đồng)[²³]?\))?[.,;:!?)]*)', lambda m: f'<span style="white-space:nowrap">{m.group(0)}</span>'
                  if m.group(1) or m.group(3) or m.group(2).endswith('</span>') else m.group(0), out, flags=re.S)


def slashes(text):
    ts = tokens(text)
    mark(ts)
    return [''.join(t.s for t in seg) for is_math, seg in runs(ts) if not is_math and any(t.s == '/' for t in seg)]
