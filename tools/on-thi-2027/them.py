#!/usr/bin/env python3
"""Thêm chuyên đề, đề luyện vào trang Ôn thi Toán 2027 (data/on-thi-2027.json, tools/on-thi-2027.js).

  python3 tools/on-thi-2027/them.py <thư mục .md> [--sua sua.json ...] [--hinh hinh.json ...] [--thay khoa,khoa] [--ghi]

sua.json: [{"file", "old", "new", "loai", "why"}], mỗi "old" phải có đúng một lần trong tệp; loai "can-hinh" thì bỏ qua.
hinh.json: {"<khoá trang>": [["đoạn chữ được thay bằng hình", "<svg…>"]]}, chép vào data/hinh-2027.json.
Trang đã có trên web thì KHÔNG bị ghi đè, trừ khi tên nằm trong --thay. Không có --ghi thì chỉ kiểm."""
import glob, json, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
DOCS, FIGS = os.path.join(ROOT, 'data', 'on-thi-2027.json'), os.path.join(ROOT, 'data', 'hinh-2027.json')

def counts(s):
    """'10/12 câu' là số đếm: trang sẽ đổi thành phân số, nên viết 'trong'."""
    s = re.sub(r'(\d+)–(\d+)/\2(?= câu| ý)', r'\1 hoặc \2', s)
    s = re.sub(r'(?:cả )?\b(\d+)/\1(?= câu| ý)', r'cả \1', s)
    s = re.sub(r'\b(\d+)/(\d+)(?= câu| ý)', r'\1 trong \2', s)
    s = re.sub(r'Đúng (\d+)/\1(?=:)', r'Đúng cả \1 câu', s)
    s = re.sub(r'Đúng (\d+)/(\d+)(?=:)', r'Đúng \1 trong \2 câu', s)
    return re.sub(r'(Phần I+ đạt) (\d+)/(\d+)(?! *câu)', r'\1 \2 trong \3 câu', s)

PLAIN = re.compile(r'^(?!\s*$|\s*[|>#]|\s*[-*] |\s*\d+[.)] |\s*\$\$|\s*---|\s*[A-Da-d][.)] )')
def breaks(s):
    """lời giải viết mỗi bước một dòng: giữ chỗ xuống dòng (hai dấu cách cuối dòng)"""
    lines, out, disp = s.split('\n'), [], False
    for i, l in enumerate(lines):
        l = l.rstrip()
        nxt = lines[i + 1] if i + 1 < len(lines) else ''
        inside = disp
        if l.count('$$') % 2: disp = not disp
        if not inside and not disp and not l.endswith('$$') and PLAIN.match(l) and PLAIN.match(nxt): l += '  '
        if l.startswith('> ') and nxt.startswith('> **'): l += '  '
        out.append(l)
    return '\n'.join(out)

def main(a):
    if not a or a[0].startswith('--'): raise SystemExit(__doc__)
    opt = {'--sua': [], '--hinh': [], '--thay': [], '--ghi': False}; key = None
    for x in a[1:]:
        if x == '--ghi': opt[x] = True
        elif x in opt: key = x
        else: opt[key].append(x)
    data, figs = json.load(open(DOCS, encoding='utf-8')), json.load(open(FIGS, encoding='utf-8'))
    replace = {k for x in opt['--thay'] for k in x.split(',')}
    new = {os.path.basename(f)[:-3]: open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(a[0], '*.md')))}
    bad = []
    for p in opt['--sua']:
        for e in json.load(open(p, encoding='utf-8')):
            k = e['file'][:-3]
            if e.get('loai') == 'can-hinh' or not e['old'] or k not in new: continue
            n = new[k].count(e['old'])
            if n != 1: bad.append('%s: %r có %d lần' % (k, e['old'][:60], n)); continue
            new[k] = new[k].replace(e['old'], e['new'])
    pics = {}
    for p in opt['--hinh']: pics.update(json.load(open(p, encoding='utf-8')))
    for k, s in new.items():
        if k in data['docs'] and k not in replace: print('ĐÃ CÓ TRÊN WEB, giữ bản cũ: ' + k); continue
        # bản bổ sung đứng riêng một trang: mục 3, 4, 5 của chuyên đề gốc thành 1, 2, 3
        if k.endswith('-bo-sung'): s = re.sub(r'^(#{2,3} )([345])(?=\.)', lambda m: m[1] + str(int(m[2]) - 2), s, flags=re.M)
        data['docs'][k] = breaks(counts(s)).strip() + '\n'
        print('%s %s (%d chữ)' % ('THAY' if k in replace else 'THÊM', k, len(s)))
    for k, rows in pics.items():
        for src, svg in rows:
            if data['docs'].get(k, '').count(src) != 1: bad.append('hình %s: đoạn neo không có đúng một lần: %r' % (k, src[:80]))
        figs[k] = rows
    if bad: raise SystemExit('LỖI\n' + '\n'.join(bad))
    if opt['--ghi']:
        open(DOCS, 'w', encoding='utf-8', newline='\n').write(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
        open(FIGS, 'w', encoding='utf-8', newline='\n').write(json.dumps(figs, ensure_ascii=False, indent=1))
        print('Đã ghi.')
if __name__ == '__main__': main(sys.argv[1:])
