#!/usr/bin/env python3
"""Chuyển các bộ tài liệu soạn sẵn (AP, SAT, A-level, Algebra 1, HSG THCS, Toán tư duy) thành bài trong mục Ôn thi.

  python3 tools/goi-luyen/chuyen.py <thư mục nguồn>

Thư mục nguồn có các thư mục con: ap-calculus-ab-worksheets/dang-bai, outputs/ap-de-thi-thu-moi-2312,
outputs/sat-ngan-hang-moi-2312, và bốn gói đã giải nén ở goi/<tên gói>. Tên bài, lời giới thiệu, mức độ: muc_luc.py.
Hình và bảng của bộ Toán tư duy: hinh.py. Không đổi đề, đáp án, lời giải: chỉ đổi cách trình bày sang khung của trang.
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import muc_luc as M, hinh, hinh_hoc

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
SRC = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else '.'
CUR = json.load(open(os.path.join(ROOT, 'data', 'curriculum.json'), encoding='utf-8'))
TITLES = {l['id']: l for e in CUR['exams'] for c in e.get('chapters', []) for l in c['lessons']}
LEVEL = {'N': 'NB', 'T': 'TH', 'V': 'VD', 'C': 'VDC'}
LOG = []
def log(*a): LOG.append(' '.join(str(x) for x in a))
def read(*p):
    t = open(os.path.join(SRC, *p), encoding='utf-8').read().replace('\r', '').replace('LemonMath', 'Lemonmath')
    return re.sub(r'^\*\(variant of [^)]*\)\*[ \t]*\n', '', t, flags=re.M)

# ---------------------------------------------------------------- common pieces
def link(lid, lang, text=None):
    if lid not in TITLES and lid not in M.ALL: raise SystemExit('Không có bài ' + lid)
    t = text or (TITLES[lid][lang] if lid in TITLES else M.ALL[lid][lang][0])
    return '[%s](lesson:%s)' % (t, lid)

def section(s, head):
    """text under a '## head' heading (regular expression), up to the next '## '"""
    m = re.search(r'^## ' + head + r'[^\n]*\n(.*?)(?=^## |\Z)', s, re.S | re.M)
    if not m: raise SystemExit('Thiếu mục ' + head)
    return m.group(1).strip()

def squeeze(t): return re.sub(r'\n{3,}', '\n\n', t).strip()
def covers(pre):
    """'The worksheet covers …' / 'This pack covers …' in the opening of a source file -> first line of the page"""
    m = re.search(r'\b(?:This (?:pack|unit|worksheet)|The worksheet|They) covers? (.*?\.)(?=\s|$)', pre.replace('\n', ' '))
    return '**What it covers.** ' + m.group(1)[0].upper() + m.group(1)[1:] if m else ''
def no_rule(t): return re.sub(r'^---[ \t]*$', '', t, flags=re.M)

def answers(t):
    """'1. **B**: text' -> {1: ('B', text)}"""
    out = {}
    for m in re.finditer(r'^(\d+)\. \*\*(.+?)\*\*:?[ \t]*(.*?)(?=^\d+\. \*\*|\Z)', t, re.S | re.M):
        out[int(m.group(1))] = (m.group(2).strip(), m.group(3).strip())
    return out

OPT = re.compile(r'^(?:- )?([A-D])[.)][ \t]+(.*?)[ \t]*$')
def split_opts(t):
    q, o = [], []
    for l in t.strip().split('\n'):
        m = OPT.match(l)
        if m and 'ABCD'[len(o) % 4] == m.group(1) and len(o) < 4: o.append(m.group(2))
        elif o and l.strip() and l.startswith('  '): o[-1] += ' ' + l.strip()
        elif o and l.strip(): raise SystemExit('Dòng lạ sau phương án: ' + l)
        elif not o: q.append(l.rstrip())
    return squeeze('\n'.join(q)), o

NUM = re.compile(r'-?(?:\d+(?:\.\d+)?|\.\d+)(?:/\d+)?')
def sa_key(t):
    t = t.replace('−', '-').replace('{,}', '').replace('$', '')
    keys = []
    for x in NUM.findall(t):
        x = re.sub(r'^(-?)\.', r'\g<1>0.', x)
        if x not in keys: keys.append(x)
    if not keys: raise SystemExit('Không đọc được đáp số: ' + t)
    # 21.00 is 21 written twice
    val = lambda x: (float(x.split('/')[0]) / float(x.split('/')[1])) if '/' in x else float(x)
    out = [keys[0]]
    for k in keys[1:]:
        if '/' in keys[0] or '/' in k or abs(val(k) - val(keys[0])) > 1e-9: out.append(k)
    return ' | '.join(out)

def quiz(items, start=1):
    """items: (question, options or [], key, explanation, level letter)"""
    out = [':::quiz test'] + (['::from %d' % start] if start > 1 else [])
    for q, o, k, e, lv in items:
        out.append('::%s%s' % ('mc' if o else 'sa', ' ' + LEVEL[lv] if lv else ''))
        out.append(q)
        out += ['%s. %s' % ('ABCD'[i], x) for i, x in enumerate(o)]
        out += ['::key ' + k, e, '']
        if not e: raise SystemExit('Thiếu lời giải: ' + q[:80])
        if o and (len(o) != 4 or k not in 'ABCD'): raise SystemExit('Phương án hoặc đáp án sai: ' + q[:80])
    return '\n'.join(out).rstrip() + '\n:::\n'

def levels(s, n, name):
    s = s.replace(' ', '')
    if len(s) != n: raise SystemExit('%s: %d mức độ, cần %d' % (name, len(s), n))
    return s

EN_NOTE = ':::note Tài liệu bằng tiếng Anh\n%s%s\n:::'
EN_DICT = ' Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.'
written = []
INLINE = re.compile(r'\\\$|\$\$.*?\$\$|\$((?:\\.|[^$\\\n])*)\$', re.S)
def tight(t):
    """"$P(X \\le 4) = $" is left as plain text by the site: no space just inside the dollar signs"""
    t = INLINE.sub(lambda m: '$' + m.group(1).strip() + '$' if m.group(1) and m.group(1).strip() else m.group(0), t)
    # "$... =$ **0.894**": the bold result goes inside the formula, or a phone shows "=" alone at the end of a row
    def bold(m):
        r = m.group(1).replace('−', '-')
        k = re.match(r'^(-?[\d.,]+)(?: ([A-Za-z ]+))?$', r) or re.match(r'^\$([^$]+)\$(?: ([A-Za-z ]+))?$', r)
        return m.group(0) if not k else ' \\boldsymbol{%s}%s$' % (k.group(1).strip(), '\\ \\textbf{%s}' % k.group(2) if k.group(2) else '')
    return re.sub(r'(?<==)\$ \*\*([^*\n]+)\*\*(?! \*\*\[)', bold, t)

def write(track, lid, body, kind='pack', text='en', bodies=None, langs=('vi', 'en'), loose=False):
    """one page per language: front matter, a short opening in the page's language, then the body"""
    m = M.ALL[lid]
    for lang in langs:
        title, desc, intro = m[lang]
        if len(desc) > 160: raise SystemExit('%s/%s: mô tả dài %d' % (lang, lid, len(desc)))
        b = bodies[lang] if bodies else body(lang) if callable(body) else body
        foreign = text and text != lang
        fm = ['title: ' + title, 'description: "%s"' % desc, 'minutes: %d' % m['min'], 'type: ' + kind]
        if foreign: fm.append('textlang: ' + text)
        if text is None or loose: fm.append('numbers: loose')
        note = '' if not foreign else (EN_NOTE % (m.get('note', 'Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi.'), '' if lid.startswith('sat-rw') else EN_DICT))
        parts = [intro, note]
        parts.append('<div lang="%s">\n\n%s\n\n</div>' % (text, b.strip()) if foreign else b.strip())
        p = os.path.join(ROOT, 'content', lang, 'exams', track, lid + '.md')
        os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'w', encoding='utf-8', newline='\n').write('---\n' + '\n'.join(fm) + '\n---\n\n' + tight(squeeze('\n\n'.join(x for x in parts if x))) + '\n')
    written.append(lid)

# ---------------------------------------------------------------- scoring guides
def rubric(text, points):
    """'- (a) 2 points: 1 point for X; 1 point for Y.' or '(a) ...' then '- 1 point: X' -> rows, notes"""
    rows, notes, part = [], [], '-'
    for l in text.strip().split('\n'):
        l = l.strip()
        if not l: continue
        bare = re.sub(r'^- ', '', l)
        if re.match(r'^\**Scoring notes?:?\**$', bare): continue
        h = re.match(r'^\**\(([a-e])\)\**(?:\s*\**\s*(?:[\[(]\d+ points?[\])]|[2-9] points?)[.:]?\**)?[:.]?\**\s*(.*)$', bare)
        if h and not re.match(r'^In \(', bare): part, bare = h.group(1), h.group(2).strip()
        if not bare: continue
        one = re.match(r'^\**(\d) points?\**\s*(?::|for)\**\s*(.*)$', bare)
        bits = re.split(r'(?:;|\.)\s+(?:and\s+)?(?=\**1 point\b)', bare)
        if one or all(re.match(r'^\**1 point\b', b) for b in bits):
            for b in bits:
                mm = re.match(r'^\**(\d) points?\**\s*(?::|for)?\**:?\s*(.*)$', b, re.S)
                if not mm or mm.group(1) != '1': return None, None
                rows.append((part, re.sub(r'^for ', '', mm.group(2)).strip()))
        elif h and len(bits) == 1 and bare: return None, None
        else: notes.append(bare)
    return (rows, notes) if len(rows) == points else (None, None)

def rubric_box(rows):
    return ':::rubric\n' + '\n'.join('%s | %s' % (p, t[0].upper() + t[1:] if t[0].isalpha() else t) for p, t in rows) + '\n:::\n'

def frq(title, points, statement, solution, guide, hint=''):
    """one free-response question: exercise box, then a box where the learner scores the paper"""
    guide, ans = (guide.split('**Answer:**', 1) + [''])[:2]
    rows, notes = rubric(guide, points)
    sol = solution.strip()
    if ans.strip(): sol += '\n\n**Answer:** ' + ans.strip()
    if rows is None:
        log('  thang điểm để nguyên trong lời giải:', title, points, '\n' + guide.strip())
        sol += '\n\n**Scoring guide**\n\n' + guide.strip()
    elif notes: sol += '\n\n**Scoring notes**\n\n' + '\n'.join('- ' + re.sub(r'^Scoring notes?: *', '', n) for n in notes)
    out = ':::exercise %s\n%s\n' % (title, squeeze(statement)) + ('\n::hint\n' + hint.strip() + '\n' if hint else '') + '\n::solution\n' + squeeze(sol) + '\n:::\n'
    return out + ('\n' + rubric_box(rows) if rows else '')

# ---------------------------------------------------------------- AP Precalculus, AP Statistics
def ap_exam(track, src, lid, lv, lessons, parts, frq_points):
    s = no_rule(read('outputs/ap-de-thi-thu-moi-2312', src))
    sec1 = s[s.index('## Section I'):s.index('## Section I answers')]
    qs = {int(n): t for n, t in re.findall(r'^### Question (\d+)[^\n]*\n(.*?)(?=^#{2,3} |\Z)', sec1, re.S | re.M)}
    qs = shared(qs)
    key = answers(section(s, 'Section I answers'))
    lv = levels(lv, len(qs), lid)
    if sorted(qs) != list(range(1, 43)) or sorted(key) != sorted(qs): raise SystemExit(lid + ': thiếu câu')
    items = []
    for n in range(1, 43):
        q, o = split_opts(qs[n]); items.append((q, o, key[n][0], key[n][1], lv[n - 1]))
    sec2 = s[s.index('## Section II'):s.index('## Lesson map')]
    boxes = []
    for blk in re.split(r'^(?=### Exercise \d)', sec2, flags=re.M)[1:]:
        blk = re.split(r'^## ', blk, flags=re.M)[0]
        n, name = re.match(r'### Exercise (\d): (.+)', blk).groups()
        body = blk.split('\n', 1)[1]
        b = re.split(r'^#### (.+)$', body, flags=re.M)
        d = dict(zip(b[1::2], b[2::2]))
        boxes.append(frq(re.sub(r'^(.*?) \((\d+) points\)$', r'\1 (\2 points)', name), frq_points, b[0], d['Solution'], fix_guide(d['Scoring guide']), d['What you need and how to start']))
    if len(boxes) != 4: raise SystemExit(lid + ': cần 4 câu tự luận')
    table = section(s, 'Lesson map')
    def body(lang):
        def refs(cell):
            ids = [lessons[int(x) - 1] for x in re.findall(r'\bL(\d)\b', cell)]
            return ', '.join(link(i, lang) for i in ids)
        rows, rest = [], []
        for l in table.split('\n'):
            c = [x.strip() for x in l.strip().strip('|').split(' | ')] if l.startswith('|') else None
            if c and len(c) == 3 and not c[0].startswith(('---', 'Question')): rows.append('| %s | %s | %s |' % (c[0], c[1], refs(c[2])))
        out = [M.AP_HOW[track]]
        for head, a, z in parts: out += ['## ' + head, quiz(items[a - 1:z], a)]
        out += ['## Section II: free response', M.AP_FRQ[track]]
        for i, x in enumerate(boxes):
            if track == 'ap-precalculus' and i in (0, 2): out.append('### ' + ('Part A: graphing calculator (35 minutes)' if i == 0 else 'Part B: no calculator (35 minutes)'))
            out.append(x)
        out += ['## Which lesson each question comes from', '| Question | Topic | Lesson |\n|---|---|---|\n' + '\n'.join(rows)]
        return '\n\n'.join(out)
    write(track, lid, body, kind='test')

def shared(qs):
    """'**Questions 10 to 12 refer to the following information.**' + data: repeat the data in each question of the group,
    so every question can be read (and used elsewhere) on its own"""
    HEAD = re.compile(r'\*\*Questions E?(\d+)(?: to |–| and )E?(\d+) refer to the following information\.\*\*\s*')
    for n in sorted(qs):
        m = HEAD.search(qs[n])
        if not m: continue
        a, z = int(m.group(1)), int(m.group(2)); rest = qs[n][m.end():]
        if n == a:                       # data written under the heading of the first question
            head, opts = re.split(r'(?=^- A\. )', rest, maxsplit=1, flags=re.M)
            ps = head.strip().split('\n\n'); data, qs[n] = '\n\n'.join(ps[:-1]), ps[-1] + '\n' + opts
        elif n == a - 1: data = rest.strip(); qs[n] = qs[n][:m.start()]
        else: raise SystemExit('Nhóm câu lạ ở câu %d' % n)
        for i in range(a, z + 1): qs[i] = data + '\n\n' + qs[i]
    return qs

def fix_guide(g):
    """AP Precalculus '- (A)(i): text' (one point each); AP Statistics '- **(a) 2 points.** 1 point: X. 1 point: Y. note'"""
    out = []
    for l in g.strip().split('\n'):
        m = re.match(r'^- \(([ABC])\)\((i+)\): (.*)$', l)
        if m: out.append('- 1 point: **(%s)(%s)** %s' % m.groups()); continue
        if re.match(r'^1 point for each of', l): continue
        m = re.match(r'^- \*\*(?:\(([a-e])\)(\(i+\))? (\d) points?|(\w+) \((\d) points?\))[.:]*\*\*[.:]* *(.*)$', l)
        if m:
            p, sub, n, step, n2, t = m.groups(); n = int(n or n2)
            head = '(%s) ' % p if p else ''; lead = '**%s** ' % sub if sub else '**%s:** ' % step if step else ''
            if n == 1:
                first, _, rest = re.sub(r'^(?:1 point )?for ', '', t).partition('. ')
                out.append('- %s1 point: %s%s' % (head, lead, re.sub(r'\.$', '', first)))
                if rest: out.append('- In %s: %s' % (l[4:].split(' ')[0], rest))
                continue
            t = next((v for k, v in M.AP_GUIDE.items() if t.startswith(k)), t)
            bits = [b.strip() for b in re.split(r'(?=\b1 point(?:: | for ))', t) if b.strip()]
            pts = [re.sub(r'^1 point(?:: | for )', '', b) for b in bits if re.match(r'^1 point(?:: | for )', b)]
            if len(pts) == n:
                for b in pts: out.append('- %s1 point: %s%s' % (head, lead, b))
                out += ['- In %s: %s' % ('(%s)' % p if p else step, b) for b in bits if not re.match(r'^1 point(?:: | for )', b)]
                continue
        out.append(l)
    return '\n'.join(out)

# ---------------------------------------------------------------- AP Calculus AB packs
BY_TITLE = {l['en'].lower(): i for i, l in TITLES.items()}
for f in os.listdir(os.path.join(ROOT, 'content', 'en', 'exams', 'ap-calculus')):
    if f[:-3] in TITLES: BY_TITLE[re.search(r'^title: *"?(.*?)"?$', open(os.path.join(ROOT, 'content', 'en', 'exams', 'ap-calculus', f), encoding='utf-8').read(), re.M).group(1).lower()] = f[:-3]
BY_TITLE['ap calculus justification lab'] = 'apcalc-justification-lab'
def calc_link(cell, lang):
    out = []
    for t in re.split(r';\s*', cell.strip()):
        t = re.sub(r'^\d\.\d+ ', '', t.strip()); i = BY_TITLE.get(t.lower())
        if not i: raise SystemExit('Không khớp tên bài: ' + t)
        if link(i, lang) not in out: out.append(link(i, lang))
    return ', '.join(out)

def calc_map(t, lang):
    head, rows = '| Question | Skill | Lesson |\n|---|---|---|', []
    for l in t.split('\n'):
        c = [x.strip() for x in re.split(r'(?<!\\)\|', l.strip().strip('|'))]
        if not l.startswith('|') or c[0].startswith('---') or c[0] == 'Question': continue
        if len(c) != 3: raise SystemExit('Bảng bài học lạ: ' + l)
        name = re.sub(r' \(Q\d+\)', '', c[0]); name = re.sub(r'\bE(?=\d)', '', name); name = re.sub(r'^MC ', '', name)
        rows.append('| %s | %s | %s |' % (name, c[1], calc_link(c[2], lang)))
    return head + '\n' + '\n'.join(rows)

def calc_frq(t, prefix=''):
    out = []
    for blk in re.split(r'^(?=### Question E?\d+)', t, flags=re.M)[1:]:
        blk = re.split(r'^#{1,2} ', blk, flags=re.M)[0]
        m = re.match(r'### Question E?(\d+) \(([^)]+)\)(.*)\n', blk)
        b = re.split(r'^#### (.+)$', blk[m.end():], flags=re.M)
        d = dict(zip(b[1::2], b[2::2]))
        out.append((int(m.group(1)), frq('(9 points), ' + m.group(2), 9, b[0], d['Solution'], d['Scoring guide'])))
    return out

def calc_pack(u):
    s = no_rule(read('ap-calculus-ab-worksheets/dang-bai', 'ap-calc-ab-unit-%d-practice-pack.md' % u))
    cut = s.index('# AP Calculus AB Unit %d extra practice' % u)
    for part, t, n in (('worksheet', s[:cut], 20), ('extra', s[cut:], 40)):
        lid = 'apcalc-ab-unit-%d-%s' % (u, part)
        mc = t[t.index('## Multiple choice'):t.index('## Multiple-choice answers')]
        qs = {int(a): b for a, b in re.findall(r'^### Question E?(\d+)[^\n]*\n(.*?)(?=^#{2,3} |\Z)', mc, re.S | re.M)}
        qs = shared(qs)
        pre = re.search(r'^Questions (E?\d+(?:, E?\d+)*,? and E?\d+) use the table below\. (.*?)(?=^### )', mc, re.S | re.M)
        if pre:                          # one table for several questions: show it in each of them
            for i in map(int, re.findall(r'\d+', pre.group(1))): qs[i] = pre.group(2).strip() + '\n\n' + qs[i]
        key = answers(re.sub(r'^(?:- )?E?(\d+)\. (\*\*)(?:E\d+ )?', r'\1. \2', section(t, 'Multiple-choice answers'), flags=re.M))
        if sorted(qs) != list(range(1, n + 1)) or sorted(key) != sorted(qs): raise SystemExit('%s: thiếu câu %d %d' % (lid, len(qs), len(key)))
        base = levels(M.CALC_LV[u], 20, lid); lv = base if n == 20 else ''.join(c * 2 for c in base)
        items = []
        for i in range(1, n + 1):
            q, o = split_opts(qs[i]); items.append((q, o, key[i][0], key[i][1], lv[i - 1]))
        a = 14 if n == 20 else 28
        fr = calc_frq(section(t, 'Free response'))
        if len(fr) != 4: raise SystemExit(lid + ': cần 4 câu tự luận')
        lmap = section(t, 'Lesson map').split('\n# ')[0]
        scope = covers(t[:t.index('## Multiple choice')])
        def body(lang):
            return '\n\n'.join(([scope] if scope else []) + ['## Part A: no calculator', quiz(items[:a]), '## Part B: graphing calculator allowed', quiz(items[a:], a + 1),
                '## Free response', 'Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.\n\n<div class="frq-total"></div>',
                *[x for _, x in fr], '## Which lesson each question comes from', calc_map(lmap, lang)])
        write('ap-calculus', lid, body)

def calc_mixed():
    s = no_rule(read('ap-calculus-ab-worksheets/dang-bai', 'ap-calc-ab-mixed-frq-pack.md'))
    cut = s.index('# AP Calculus AB mixed free-response extra practice')
    conv = re.search(r'\*\*Conventions used in the scoring guides:\*\* (.*)', s).group(1)
    for lid, t in (('apcalc-ab-mixed-frq', s[:cut]), ('apcalc-ab-mixed-frq-extra', s[cut:])):
        a, b = calc_frq(section(t, 'Part A')), calc_frq(section(t, 'Part B'))
        if (len(a), len(b)) != (2, 4): raise SystemExit(lid + ': cần 2 + 4 câu')
        lmap = section(t, 'Lesson map').split('\n# ')[0]
        def body(lang):
            return '\n\n'.join(['**How the points work.** ' + conv[0].upper() + conv[1:], '<div class="frq-total"></div>', '## Part A: graphing calculator allowed (30 minutes)', '<div data-frq-min="30"></div>', *[x for _, x in a],
                '## Part B: no calculator (60 minutes)', '<div data-frq-min="60"></div>', *[x for _, x in b], '## Which lesson each question comes from', calc_map(lmap, lang)])
        write('ap-calculus', lid, body)
    f = read('ap-calculus-ab-worksheets/dang-bai', 'ap-calc-ab-formula-and-justification-sheet.md')
    write('ap-calculus', 'apcalc-ab-formula-sheet', squeeze(f[f.index('## Limits'):]))

# ---------------------------------------------------------------- SAT
SAT_LV = {'Easy': 'T', 'Medium': 'V', 'Hard': 'C'}
def sat_bank(src, rw):
    s = read('outputs/sat-ngan-hang-moi-2312', src); out = []
    for blk in re.split(r'^(?=### [A-Z]{3}-\d{3})', s, flags=re.M)[1:]:
        blk = re.split(r'^## ', blk, flags=re.M)[0]
        code = re.match(r'### (\S+)', blk).group(1)
        meta = dict(re.findall(r'\*\*(\w+):\*\* ([^·\n]+)', blk.split('\n')[1]))
        rest = blk.split('\n', 2)[2]
        q, ans = rest.split('**Answer:**', 1)
        k, sol = re.split(r'\*\*(?:Solution|Explanation):\*\*', ans, maxsplit=1)
        q, o = split_opts(q); k = k.strip()
        out.append(dict(code=code, skill=meta['Skill'].strip(), lesson=meta['Lesson'].strip(), item=(q, o, k if o else sa_key(k), sol.strip(), SAT_LV[meta['Difficulty'].strip()])))
    return out

def sat():
    allq = sat_bank('sat-math-question-bank.md', False) + sat_bank('sat-rw-question-bank.md', True)
    log('SAT', len(allq), 'câu')
    for lid, (pre, a, z) in M.SAT_PAGES.items():
        qs = [x for x in allq if x['code'].startswith(pre) and a <= int(x['code'][4:]) <= z]
        if len(qs) != z - a + 1: raise SystemExit(lid + ': thiếu câu')
        rw = lid.startswith('sat-rw')
        def body(lang):
            groups = {}
            for i, x in enumerate(qs, 1): groups.setdefault((x['skill'], x['lesson']), []).append(i)
            rows = ['| %s | %s | %s |' % (', '.join(map(str, v)), k[0], link(M.SAT_LESSON[k[1]], lang)) for k, v in groups.items()]
            return '\n\n'.join(['## Questions', quiz([x['item'] for x in qs]), '## Which lesson each question comes from', '| Questions | Skill | Lesson |\n|---|---|---|\n' + '\n'.join(rows)])
        write('sat', lid, body)
    s = no_rule(read('outputs/sat-ngan-hang-moi-2312', 'sat-rw-lessons.md'))
    for blk in re.split(r'^(?=## RW\d )', s, flags=re.M)[1:]:
        n = int(blk[5]); body = blk.split('\n', 1)[1]
        body = re.sub(r'^###', '##', body, flags=re.M)
        def ex(m):
            t = m.group(1).strip(); q, r = t.split('**Answer:**', 1)
            r = r.strip()
            q = re.sub(r'^- ([A-D])\. ', r'\1. ', q, flags=re.M)
            return ':::example\n%s\n\n**Answer:** %s\n:::\n\n' % (q.strip(), r)
        body = re.sub(r'^## Worked example \d+[^\n]*\n(.*?)(?=^## |\Z)', ex, body, flags=re.S | re.M)
        body = re.sub(r'(?=^:::example)', '## Worked examples\n\n', body, count=1, flags=re.M)
        body = re.sub(r'^## Common traps\n(.*?)(?=^## |\Z)', lambda m: '## Common traps\n\n:::warning\n' + m.group(1).strip() + '\n:::\n\n', body, flags=re.S | re.M)
        body = re.sub(r'\bRW(\d)\b', lambda m: 'Lesson ' + m.group(1), body)
        body = re.sub(r'^- ([A-D])\. ', r'\1. ', body, flags=re.M)
        def quick(m):   # one answer per question, closed until asked for
            items = re.findall(r'^\d+\. (.*?)\*\*Answer:\*\* *(.*?)(?=^\d+\. |\Z)', m.group(1), re.S | re.M)
            if len(items) < 2: raise SystemExit('Quick check lạ ở bài RW%d' % n)
            return '## Quick check\n\n:::warmup\n' + '\n'.join('? %s\n= %s' % (' '.join(a.split()), ' '.join(b.split())) for a, b in items) + '\n:::\n\n'
        body = re.sub(r'^## Quick check\n(.*?)(?=^## |\Z)', quick, body, flags=re.S | re.M)
        write('sat', M.SAT_LESSON['RW%d' % n], squeeze(body))

# ---------------------------------------------------------------- Algebra 1
def examples(t):
    out = []
    for x in re.split(r'^### Example \d+[^\n]*\n', t, flags=re.M)[1:]: out.append(':::example\n' + squeeze(x) + '\n:::')
    return '\n\n'.join(out)

def algebra():
    for f in sorted(os.listdir(os.path.join(SRC, 'goi', 'algebra1-kieu-my'))):
        if not f.endswith('.md') or 'tat-ca' in f: continue
        lid, s = f[:-3], no_rule(read('goi/algebra1-kieu-my', f))
        test = 'end-of-course' in f; n = 40 if test else 30; mcs = 30 if test else 20
        qs = {int(a): b for a, b in re.findall(r'^\*\*(\d+)\.\*\* (.*?)(?=^\*\*\d+\.\*\* |^#{2,3} |\Z)', s[:s.index('## Answer key')], re.S | re.M)}
        key = answers(section(s, 'Solutions'))
        table = {}
        for l in section(s, 'Answer key').split('\n'):
            c = [x.strip() for x in l.strip().strip('|').split(' | ')]
            if l.startswith('|') and c[0].isdigit(): table[int(c[0])] = (c[1], ' | '.join(c[2:]))
        if not (sorted(qs) == sorted(key) == sorted(table) == list(range(1, n + 1))): raise SystemExit('%s: thiếu câu %d %d %d' % (lid, len(qs), len(key), len(table)))
        lv = levels(M.ALG_LV[lid], n, lid); items = []
        for i in range(1, n + 1):
            q, o = split_opts(qs[i]); k, e = key[i]
            if (i <= mcs) != bool(o): raise SystemExit('%s câu %d: sai loại' % (lid, i))
            if o and k != table[i][0]: raise SystemExit('%s câu %d: bảng đáp án %s, lời giải %s' % (lid, i, table[i][0], k))
            items.append((q, o, k if o else sa_key(table[i][0]), e, lv[i - 1]))
        if test:
            unit = {int(a): b.strip() for a, b in re.findall(r'^\| (\d+) \| (.+?) \|$', section(s, 'Unit map'), re.M)}
            units = sorted(x for x in M.ALL if x.startswith('algebra1-unit-'))
            def body(lang):
                ins = section(s, 'Instructions')
                rows = ['| %d | %s | %s |' % (i, table[i][1], link(units[int(unit[i][:2]) - 1], lang)) for i in range(1, n + 1)]
                return '\n\n'.join(['## Before you start', ins, '## The test', quiz(items), '## Which unit each question tests', '| Question | Skill | Unit |\n|---|---|---|\n' + '\n'.join(rows)])
        else:
            rows = ['| %d | %s |' % (i, table[i][1]) for i in range(1, n + 1)]
            body = '\n\n'.join([covers(s[:s.index('## ')]), '## Key ideas', section(s, 'Key ideas'), '## Worked examples', examples(section(s, 'Worked examples')), '## Common mistakes', ':::warning\n' + section(s, 'Common mistakes') + '\n:::',
                '## Practice', 'Questions 1–20 are multiple choice. For questions 21–30, type a whole number, a decimal or a fraction such as 3/4.', quiz(items), '## What each question tests', '| Question | Skill |\n|---|---|\n' + '\n'.join(rows)])
        write('algebra-1', lid, body)

# ---------------------------------------------------------------- A-level
def alevel():
    for f in sorted(os.listdir(os.path.join(SRC, 'goi', 'alevel-co-hoc-thong-ke'))):
        if not f.endswith('.md') or 'tat-ca' in f: continue
        lid, s = f[:-3], read('goi/alevel-co-hoc-thong-ke', f); paper = 'practice-paper' in f
        s = re.sub(r'^\**(?:TOTAL FOR|END OF) PAPER[^\n]*\n?', '', no_rule(s), flags=re.M | re.I)
        split = lambda t: {int(a): b.strip() for a, b in re.findall(r'^### Question (\d+)[^\n]*\n(.*?)(?=^### Question |\Z)', t, re.S | re.M)}
        head = 'Questions' if paper else 'Practice questions'
        qs, sol = split(section(s, head)), split(section(s, 'Solutions and mark scheme'))
        if sorted(qs) != sorted(sol) or sorted(qs) != list(range(1, len(qs) + 1)): raise SystemExit(lid + ': câu và lời giải không khớp')
        boxes = []
        for i in sorted(qs):
            m = re.search(r'\n[*_(]*\(?Total:? ?(\d+)(?: marks)?\)?[*_)]*\s*$', '\n' + qs[i])
            if not m: raise SystemExit('%s câu %d: thiếu tổng điểm: %r' % (lid, i, qs[i][-40:]))
            q = ('\n' + qs[i])[:m.start()].strip()
            a = re.sub(r'\n[*_(]*\(?Total:? ?\d+(?: marks)?\)?[*_)]*\s*$', '', '\n' + sol[i]).strip()
            a = re.sub(r'^\**Mark scheme:?\**[ \t]*$', '**Mark scheme**\n', a, flags=re.M)
            boxes.append(':::exercise (%s marks)\n%s\n\n::solution\n%s\n:::' % (m.group(1), squeeze(q), squeeze(a)))
        lead = section(s, head).split('### Question')[0].strip()
        if paper:
            tmap = section(s, 'Topic map')
            def body(lang):
                rows = []
                for l in tmap.split('\n'):
                    c = [x.strip() for x in l.strip().strip('|').split(' | ')]
                    if l.startswith('|') and c[0].isdigit():
                        rows.append('| %s | %s | %s |' % (c[0], c[1], re.sub(r'alevel-(?:mech|stats)-[a-z0-9-]+', lambda m: link(m.group(0), lang), c[2])))
                return '\n\n'.join(['## Instructions', section(s, 'Instructions'), '## Questions', *boxes, '## Which pack each question comes from', '| Question | Topic | Pack |\n|---|---|---|\n' + '\n'.join(rows)])
        else:
            body = '\n\n'.join(x for x in ['## Key ideas', section(s, 'Key ideas'), '## Worked examples', examples(section(s, 'Worked examples')), '## Common mistakes', ':::warning\n' + section(s, 'Common mistakes') + '\n:::', '## Practice questions', lead, *boxes] if x)
        pre = s[:s.index('## ')].split('\n')[1:]
        extra = [p for p in '\n'.join(pre).split('\n\n') if p.strip().startswith('Take $g') or 'Give' in p[:5]]
        if extra and not paper: body = extra[0].strip() + '\n\n' + body
        if not paper: body = squeeze(covers('\n'.join(pre)) + '\n\n' + body)
        write('a-level', lid, body)

# ---------------------------------------------------------------- Chuyên đề học sinh giỏi THCS (tiếng Việt)
LONG_UNION = (r'$|A\cup B\cup C| = |A| + |B| + |C| - |A\cap B| - |B\cap C| - |C\cap A| + |A\cap B\cap C|$.', '\n' + r'$$\begin{aligned}|A\cup B\cup C| &= |A| + |B| + |C|\\&\quad - |A\cap B| - |B\cap C| - |C\cap A|\\&\quad + |A\cap B\cap C|.\end{aligned}$$')

def hsg():
    for f in sorted(os.listdir(os.path.join(SRC, 'goi', 'chuyen-de-hsg-thcs'))):
        if not f.endswith('.md') or 'tat-ca' in f: continue
        lid, s = M.HSG_ID[f[:6]], no_rule(read('goi/chuyen-de-hsg-thcs', f))
        self_no = int(f[4:6])
        s = re.sub(r'\bChuyên đề (\d\d), (\d\d)\b', r'Chuyên đề \1, Chuyên đề \2', s)
        s = re.sub(r'\b([Cc])huyên đề 0?(\d{1,2})\b(?!:)', lambda m: link(M.HSG_ID['hsg-%02d' % int(m.group(2))], 'vi', '%shuyên đề %d' % (m.group(1), int(m.group(2)))) if int(m.group(2)) != self_no else m.group(0), s)
        s = re.sub(r'\b([Cc])ác em\b', lambda m: 'Bạn' if m.group(1) == 'C' else 'bạn', s)      # từ lớp 6 gọi là "bạn"
        s = s.replace(' '+LONG_UNION[0], LONG_UNION[1])      # quá rộng trên điện thoại
        types = section(s, 'Các dạng toán')
        n = [0]
        def ex(m):
            n[0] += 1
            if int(m.group(1)) != n[0]: raise SystemExit('%s: ví dụ %s không đúng thứ tự' % (lid, m.group(1)))
            return ':::example\n%s\n:::\n\n' % squeeze(re.sub(r'\*\*Lời giải\.?\*\*', '**Lời giải.**', m.group(2)))
        types = re.sub(r'^\*\*Ví dụ (\d+)\.?\*\*[ \t]*(.*?)(?=^\*\*Ví dụ \d+|^### |\Z)', ex, types, flags=re.S | re.M)
        grab = lambda t: {int(a): b.strip() for a, b in re.findall(r'^\*\*Bài (\d+)\.?\*\*[ \t]*(.*?)(?=^\*\*Bài \d+|^#{2,3} |\Z)', t, re.S | re.M)}
        prac, sol = section(s, 'Bài tập tự luyện'), grab(section(s, 'Hướng dẫn giải'))
        qs = grab(prac)
        if sorted(qs) != sorted(sol) or sorted(qs) != list(range(1, len(qs) + 1)): raise SystemExit('%s: bài và lời giải không khớp %s %s' % (lid, sorted(qs), sorted(sol)))
        prac = re.sub(r'^\*\*Bài (\d+)\.?\*\*[ \t]*(.*?)(?=^\*\*Bài \d+|^### |\Z)', lambda m: ':::exercise\n%s\n\n::solution\n%s\n:::\n\n' % (squeeze(m.group(2)), squeeze(sol[int(m.group(1))])), prac, flags=re.S | re.M)
        intro = s[:s.index('## ')].strip().split('\n\n')[-1].strip()
        body = '\n\n'.join(['## Kiến thức cần nhớ', section(s, 'Kiến thức cần nhớ'), '## Các dạng toán và ví dụ', types.strip(), '## Sai lầm thường gặp', ':::warning\n' + section(s, 'Sai lầm thường gặp') + '\n:::', '## Bài tập tự luyện', prac.strip()])
        M.ALL[lid]['vi'][2] = M.ALL[lid]['vi'][2] or intro
        if lid == 'hsg-geometry': body = hinh_hoc.insert(body, 'vi')
        # the English pages are written by hand (24/12/2026): content/en/exams/hoc-sinh-gioi-thcs/, compared by so_hai_ban.py
        write('hoc-sinh-gioi-thcs', lid, body, text='vi', langs=('vi',), loose=lid == 'hsg-combinatorics')

# ---------------------------------------------------------------- Toán tư duy tiểu học (song ngữ trong một tệp)
def two(t):
    """'English / Tiếng Việt' -> both halves"""
    p = t.split(' / ')
    if len(p) == 1: return t, t
    if len(p) % 2: raise SystemExit('Không tách được hai ngôn ngữ: ' + t)
    k = len(p) // 2
    return ' / '.join(p[:k]).strip(), ' / '.join(p[k:]).strip()

def streams(t, name, fences):
    """split lines tagged EN / VI (and shared tables and pictures) into two texts"""
    out, cur, i = {'en': [], 'vi': []}, None, 0
    lines = t.split('\n')
    while i < len(lines):
        raw = lines[i]; l = raw.strip()
        if l.startswith('```'):
            j = i + 1
            while not lines[j].strip().startswith('```'): j += 1
            fig = hinh.FENCE[(name, fences[0])]; fences[0] += 1
            for g in out:
                if fig.get(g): out[g] += ['', fig[g], '']
            i = j + 1; continue
        m = re.match(r'^(?:\*\*)?(EN|VI):(?:\*\*)?[ \t]*(.*)$', l)
        if m: cur = m.group(1).lower(); out[cur] += ['', m.group(2)]; i += 1; continue
        if l.startswith('|'):
            cells = [two(c.strip()) for c in l.strip('|').split('|')]
            k = 0
            for g in ('en', 'vi'):
                if not (out[g] and out[g][-1].startswith('|')): out[g].append('')
                out[g].append('| ' + ' | '.join(c[k] for c in cells) + ' |'); k += 1
            i += 1; continue
        for g in ([cur] if cur else ['en', 'vi']): out[g].append(re.sub(r'^ {1,4}(?=\S)', '', raw) if not re.match(r'^ +- ', raw) else raw)
        i += 1
    return {g: squeeze('\n'.join(v)) for g, v in out.items()}

def kid_opts(t):
    """'A. 5   B. 10   C. 20   D. 25' on one line -> four lines, laid out by the site"""
    return re.sub(r'^A\. (.+?) {2,}B\. (.+?) {2,}C\. (.+?)(?: {2,}D\. (.+?))?[ \t]*$', lambda m: '\n'.join('%s. %s' % ('ABCD'[i], x) for i, x in enumerate(m.groups()) if x), t, flags=re.M)

SOL_W = {'en': 'Solution', 'vi': 'Lời giải'}; ANS_W = {'en': 'Answer', 'vi': 'Đáp số'}
def split_answer(a, name):
    a = a.strip()
    if ' / ' not in a: return {'en': a, 'vi': a}
    fixed = M.THINK_ANSWER.get(a)
    if fixed: return {'en': fixed[0], 'vi': fixed[1]}
    m = re.match(r'^([^()/]*)\(([^()]+) / ([^()]+)\)(.*)$', a)          # "B (April / Tháng 4)"
    if m and re.match(r'^[A-D] $', m.group(1)): return {'en': m.group(1) + '(%s)%s' % (m.group(2), m.group(4)), 'vi': m.group(1) + '(%s)%s' % (m.group(3), m.group(4))}
    for sep in ('; ', ', '):          # "(a) 61 sticks / 61 que; (b) 33 squares / 33 hình vuông"
        p = a.rstrip('.').split(sep)
        if len(p) > 1 and all(x.count(' / ') == 1 for x in p):
            q = [two(x) for x in p]
            lab = [re.match(r'^\(?[a-e]\) ', x[0]) for x in q]
            if all(lab): q = [(x[0], x[1] if x[1].startswith(l.group(0)) else l.group(0) + x[1]) for x, l in zip(q, lab)]
            e, v = sep.join(x[0] for x in q), sep.join(x[1] for x in q); break
    else:
        if a.count(' / ') != 1: log('  ĐÁP SỐ KHÔNG TÁCH ĐƯỢC', name, repr(a)); return {'en': a, 'vi': a}
        e, v = two(a.rstrip('.'))
    log('  ', name, '|', e, '|', v)
    return {'en': e.rstrip('.') + '.', 'vi': v.rstrip('.') + '.'}

def english_signs(t):
    """Vietnamese notation left in the English half of the thinking pack: "46 : 2" -> "46 ÷ 2", "2 400 m" -> "2,400 m", "5 nghìn đồng" -> "5 thousand đồng" """
    t = re.sub(r'(?<=[0-9a-z₁₂)]) : (?=[(0-9a-z])', ' ÷ ', t)
    t = re.sub(r'(?<![\d.,])(\d{1,3}) (\d{3})(?![\d])', r'\1,\2', t)
    return t.replace('nghìn', 'thousand')

def thinking():
    for f in sorted(os.listdir(os.path.join(SRC, 'goi', 'toan-tu-duy-tieu-hoc'))):
        if not f.endswith('.md') or 'tat-ca' in f: continue
        name = f[:9]; lid = M.THINK_ID[name]
        s = no_rule(read('goi/toan-tu-duy-tieu-hoc', f)); fences = [0]
        intro = streams(re.search(r'^(?:\*\*)?EN:.*', s[:s.index('## Key idea')], re.S | re.M).group(0), name, fences)
        out = {'en': [], 'vi': []}
        def add(d):
            for g in out: out[g].append(d[g] if isinstance(d, dict) else d)
        add({'en': '## Key ideas', 'vi': '## Ý chính cần nhớ'}); add(streams(section(s, 'Key idea'), name, fences))
        add({'en': '## Worked examples', 'vi': '## Ví dụ mẫu'})
        for h, b in re.findall(r'^### (Example [^\n]*)\n(.*?)(?=^### |\Z)', section(s, 'Worked examples'), re.S | re.M):
            lv = two(re.search(r'\((.+)\)', h).group(1)); lv = {'en': lv[0].capitalize(), 'vi': lv[1].capitalize()}
            q, rest = re.split(r'^\*\*Solution / Lời giải:?\*\*:?[ \t]*$', b, maxsplit=1, flags=re.M)
            sol, ans = re.split(r'^\*\*Answer / Đáp số:?\*\*:?', rest, maxsplit=1, flags=re.M)
            q, sol, ans = streams(q, name, fences), streams(sol, name, fences), split_answer(ans, name)
            add({g: ':::example %s\n%s\n\n**%s**\n\n%s\n\n**%s:** %s\n:::' % (lv[g], kid_opts(q[g]), SOL_W[g] + ('.' if g == 'vi' else '.'), sol[g], ANS_W[g], ans[g]) for g in out})
        wrong = streams(section(s, 'Common mistakes'), name, fences)
        add({'en': '## Common mistakes', 'vi': '## Lỗi em hay gặp'}); add({g: ':::warning\n%s\n:::' % wrong[g] for g in out})
        add({'en': '## Practice', 'vi': '## Em luyện tập'})
        prac, sols = section(s, 'Practice'), section(s, 'Answers and solutions')
        blocks = re.split(r'^### ([^\n]+)\n', prac, flags=re.M)
        if blocks[0].strip(): add(streams(blocks[0], name, fences))
        qs = []
        for h, b in zip(blocks[1::2], blocks[2::2]):
            if h.startswith('Level'):
                e, v = two(h); qs.append(('h', {'en': '### ' + e, 'vi': '### ' + v})); rest = streams(b, name, fences)
                if rest['en'] or rest['vi']: qs.append(('t', rest))
            else:
                k = int(re.match(r'Problem (\d+)', h).group(1)); qs.append((k, {g: kid_opts(x) for g, x in streams(b, name, fences).items()}))
        ans = {}
        for k, b in re.findall(r'^(\d+)\. (.*?)(?=^\d+\. \*\*Answer|\Z)', sols, re.S | re.M):
            m = re.match(r'\*\*Answer / Đáp số:?\*\*:?[ \t]*(.*?)\n(.*)$', b, re.S)
            if not m: raise SystemExit('%s: đáp án %s lạ: %r' % (name, k, b[:80]))
            body = re.sub(r'^ {3,4}', '', m.group(2), flags=re.M)
            ans[int(k)] = (split_answer(m.group(1), name), streams(body, name, fences))
        nums = [k for k, _ in qs if isinstance(k, int)]
        if nums != sorted(ans) or nums != list(range(1, len(nums) + 1)): raise SystemExit('%s: bài %s, đáp án %s' % (name, nums, sorted(ans)))
        for k, q in qs:
            if not isinstance(k, int): add(q); continue
            a, x = ans[k]
            add({g: ':::exercise\n%s\n\n::solution\n%s\n\n**%s:** %s\n:::' % (q[g], x[g], ANS_W[g], a[g]) for g in out})
        used = [i for n, i in hinh.FENCE if n == name]
        if fences[0] != len(used): raise SystemExit('%s: %d hình, bảng thay thế có %d' % (name, fences[0], len(used)))
        for g in out: M.ALL[lid][g][2] = M.ALL[lid][g][2] or (intro[g] + '\n\n' + M.THINK_WHO[g] % M.THINK_GRADE[name])
        write('toan-tu-duy', lid, None, text=None, bodies={'en': english_signs('\n\n'.join(out['en'])), 'vi': '\n\n'.join(out['vi'])})

if __name__ == '__main__':
    A = 'apprecalc-'; S = 'apstats-'
    pre = [A + x for x in ('overview', 'rates-polynomials', 'rational-transformations', 'sequences-exponentials', 'logarithms-semilog', 'trig-functions-modelling', 'trig-equations-polar', 'frq-strategies')]
    sta = [S + x for x in ('overview', 'one-variable-data', 'two-variable-regression', 'collecting-data', 'probability-random-variables', 'sampling-distributions', 'inference-proportions', 'inference-means', 'frq-strategies')]
    for n in (2, 3):
        ap_exam('ap-precalculus', 'apprecalc-practice-exam-%d.md' % n, 'apprecalc-practice-exam-%d' % n, M.AP_LV['apprecalc-%d' % n], pre, [('Section I, Part A: no calculator', 1, 29), ('Section I, Part B: graphing calculator', 30, 42)], 6)
        ap_exam('ap-statistics', 'apstats-practice-exam-%d.md' % n, 'apstats-practice-exam-%d' % n, M.AP_LV['apstats-%d' % n], sta, [('Section I: multiple choice', 1, 42)], 10)
    for u in range(1, 9): calc_pack(u)
    calc_mixed(); sat(); algebra(); alevel(); hsg(); thinking()
    hinh.write_svgs(ROOT)
    miss = [x for x in M.ALL if x not in written]
    print('\n'.join(LOG)); print('Đã viết', len(written), 'bài, mỗi bài hai trang.', 'THIẾU: ' + ', '.join(miss) if miss else '')
