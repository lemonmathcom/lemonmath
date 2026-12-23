#!/usr/bin/env python3
"""Lời giải năm phiếu ôn tập tổng hợp lớp 10–12 (bộ 1, bộ 2): phân số có tử trên, mẫu dưới (chủ dự án, 23/12/2026).

    python3 tools/footer/phieu-tong-hop/lap.py <thư mục có PDF CHƯA gắn chân trang mới, cùng cây thư mục với repo> <thư mục ra>

Bản gốc không còn mã nguồn. Trang đầu của lời giải là ảnh chụp nên gõ lại cả trang; các câu có phân số gạch chéo gõ lại
(noi-dung.py); câu còn lại cắt nguyên từ PDF cũ (vẫn là chữ, không phải ảnh). Các câu xếp lại lần lượt theo trang rồi gắn chân trang.
Đề của năm phiếu là ảnh: chỉ những chỗ có phân số gạch chéo được phủ trắng và đặt công thức mới lên (DE ở cuối tệp).
Cần: node_modules/katex, Google Chrome, playwright, pymupdf.
"""
import glob
import importlib.util
import json
import os
import re
import subprocess
import sys

import pymupdf
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'footer'))
from qr_footer import stamp_pdf   # noqa: E402

spec = importlib.util.spec_from_file_location('noi_dung', os.path.join(HERE, 'noi-dung.py'))
ND = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ND)

FOOT = 794
ROOM = [(a, b, top) for a, b in ((1.6, 2), (1, 1.4), (.6, 1)) for top in (42.6, 36, 30)]             # space above and below a fraction, top margin: the first that keeps the old number of pages
HEAD_UP = 16.7                                             # from the rule above a question to the baseline of its heading
KATEX = os.path.join(ROOT, 'node_modules', 'katex', 'dist')
CSS = '''
@page{size:595.28pt 841.89pt;margin:0} *{margin:0;padding:0;box-sizing:border-box}
body{font:10.69pt/16.5pt Arial,"Liberation Sans",sans-serif;color:#182832}
section{position:relative;width:499.5pt;margin-left:48pt;break-after:page;padding-top:5.9pt}
h2{font-size:10.8pt;line-height:14pt;font-weight:700;margin-bottom:1.6pt} h2 span{color:#163e52}
p{margin-top:1.5pt} hr{border:0;height:.75pt;background:#cddae0;margin-top:7.5pt}
.dau{padding-top:0} .dau h1{font-size:22pt;line-height:28pt;color:#163e52;margin-top:0} .dau div{font-size:10pt;color:#466072;margin:5pt 0 14pt}
.dau hr{height:1.5pt;background:#163e52;margin:0}
.katex{font-size:1.05em;line-height:1.1} .katex-base:has(.mfrac){margin-top:UPpt;margin-bottom:DOWNpt}
'''


def tex(texts):
    """KaTeX HTML for each text: words with $…$ and **…**."""
    js = '''const k=require(%s);const T=JSON.parse(require('fs').readFileSync(0,'utf8'));
const e=s=>/^<|<b/.test(s)?s:s.replace(/&(?!nbsp;)/g,'&amp;').replace(/</g,'&lt;');
console.log(JSON.stringify(T.map(t=>t.split(/(\\$[^$]+\\$)/).map((p,i)=>i%%2?k.renderToString(p.slice(1,-1),{throwOnError:true,strict:'ignore'}):e(p).replace(/\\*\\*(.+?)\\*\\*/g,'<b>$1</b>')).join(''))))''' % json.dumps(os.path.join(ROOT, 'node_modules', 'katex'))
    return json.loads(subprocess.run(['node', '-e', js], input=json.dumps(texts), capture_output=True, text=True, check=True).stdout)


def typed(code):
    out = {}
    for line in (ND.DAU[code][1] + ND.SAU[code]).strip().split('\n'):
        if not line.strip():
            continue
        head, *paras = [x.strip() for x in line.split(' | ')]
        number, key = head.split(' ', 1)
        assert int(number) not in out and paras, head
        out[int(number)] = (key, paras)
    return out


class Press:
    def __init__(self):
        self.pw = sync_playwright().start()
        self.browser = self.pw.chromium.launch(channel='chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        self.page = self.browser.new_page()
        with open(os.path.join(KATEX, 'katex.min.css'), encoding='utf8') as fh:
            self.css = fh.read().replace('url(fonts/', f'url(file://{KATEX}/fonts/')

    def pages(self, sections, css):
        """One PDF page per section → (document, [height in pt], [depth of the first baseline])."""
        path = os.path.join('/tmp', 'lap-phieu.html')
        with open(path, 'w', encoding='utf8') as fh:
            fh.write(f'<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><style>{self.css}{css}</style><body>{"".join(sections)}</body></html>')
        self.page.goto('file://' + path)
        self.page.evaluate('() => document.fonts.ready')
        size = self.page.evaluate('''() => [...document.querySelectorAll('section')].map(s => { const r = s.getBoundingClientRect(), z = s.querySelector('.z');
            return [r.height * .75, z ? (z.getBoundingClientRect().bottom - r.top) * .75 : 0, Math.max(...[...s.querySelectorAll('h1,h2,p,.katex-base')].map(e => e.getBoundingClientRect().right - r.left)) * .75]; })''')
        return pymupdf.open(stream=self.page.pdf(prefer_css_page_size=True, print_background=True), filetype='pdf'), size

    def close(self):
        self.browser.close()
        self.pw.stop()


def questions(src):
    """[(page, number, top, bottom)] of the pages that are still text; top/bottom are the rules around a question."""
    out = []
    for n, page in enumerate(src):
        heads = []
        for b in page.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                m = re.match(r'\s*Câu (\d+)\b', ''.join(s['text'] for s in l['spans']))
                if m and 'Bold' in l['spans'][0]['font']:
                    heads.append((l['spans'][0]['origin'][1], int(m.group(1))))
        rules = sorted(r['rect'].y1 for r in page.get_drawings() if r['rect'].width > 400 and r['rect'].height < 3)
        for base, number in sorted(heads):
            out.append((n, number, base - HEAD_UP, min(r for r in rules if r > base)))
    return out


def solutions(press, code, src):
    new = typed(code)
    old = {number: (page, top, bottom) for page, number, top, bottom in questions(src)}
    first = len(ND.DAU[code][1].strip().split('\n'))
    assert sorted(old) == list(range(first + 1, 51)), (code, sorted(old))
    numbers = sorted(new)
    html = iter(tex([t for q in numbers for t in [new[q][0]] + new[q][1]]))
    sections = [f'<section class="dau"><h1>Đáp án và lời giải</h1><div>{ND.DAU[code][0]}</div><hr></section>']
    for q in numbers:
        key = next(html)
        sections.append(f'<section><h2><i class="z" style="display:inline-block"></i><span>Câu {q} ·</span> {key}</h2>' + ''.join(f'<p>{next(html)}</p>' for _ in new[q][1]) + '<hr></section>')
    # place the questions one after another
    for up, down, high in ROOM:
        sheet, size = press.pages(sections, CSS.replace('UP', str(up)).replace('DOWN', str(down)))
        assert len(sheet) == len(sections)
        for q, (_, _, right) in zip([0] + numbers, size):
            assert right < 501, ('tràn lề phải', code, q, right)
        plan, y, page = [(0, high, 'typed', 0)], high + size[0][0] + 9, 0
        for q in range(1, 51):
            height = size[numbers.index(q) + 1][0] if q in new else old[q][2] - old[q][1]
            if y + height > FOOT:
                page, y = page + 1, high
            plan.append((page, y, 'typed', numbers.index(q) + 1) if q in new else (page, y, 'old', q))
            y += height
        if page < len(src):
            break
    out = pymupdf.open()
    for _ in range(page + 1):
        out.new_page(width=595.28, height=841.89)
    lost = 0
    k = 0
    while k < len(plan):
        page, y, kind, what = plan[k]
        k += 1
        if kind == 'typed':
            r = sheet[what].rect
            out[page].show_pdf_page(pymupdf.Rect(0, y, r.width, y + r.height), sheet, what)
            continue
        n, top, bottom = old[what]
        while k < len(plan) and plan[k][0] == page and plan[k][2] == 'old' and old[plan[k][3]][0] == n:      # neighbours stay together
            bottom = old[plan[k][3]][2]
            k += 1
        one = pymupdf.open()
        one.insert_pdf(src, from_page=n, to_page=n)
        p = one[0]
        want = sum(1 for b in p.get_text('rawdict')['blocks'] for l in b.get('lines', []) for s in l['spans'] for c in s['chars'] if top < c['origin'][1] < bottom)
        # a glyph is removed when its box touches a redaction, and formula fonts have tall boxes: take whole lines by their baseline
        for b in p.get_text('rawdict')['blocks']:
            for l in b.get('lines', []):
                for s in l['spans']:
                    for c in s['chars']:
                        if not top < c['origin'][1] < bottom:
                            box = pymupdf.Rect(c['bbox'])
                            box = pymupdf.Rect(box.x0, c['origin'][1] - .8, box.x1, c['origin'][1] - .2)
                            p.add_redact_annot(box, fill=False)
        p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_REMOVE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE, text=pymupdf.PDF_REDACT_TEXT_REMOVE)
        for r in (pymupdf.Rect(-5, -5, 9000, top), pymupdf.Rect(-5, bottom + .4, 9000, 9000)):         # lines and pictures of the other questions (a root sign is thousands of points wide)
            p.add_redact_annot(r, fill=False)
        p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_REMOVE, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED, text=pymupdf.PDF_REDACT_TEXT_NONE)
        have = sum(1 for b in p.get_text('rawdict')['blocks'] for l in b.get('lines', []) for s in l['spans'] for c in s['chars'] if top < c['origin'][1] < bottom)
        lost += want - have
        out[page].show_pdf_page(pymupdf.Rect(0, y, p.rect.x1, y + bottom + .4 - top), one, 0, clip=pymupdf.Rect(0, top, p.rect.x1, bottom + .4))
    assert not lost, (code, 'mất chữ', lost)
    out.set_metadata({**src.metadata, 'title': 'Lời giải ' + ND.DAU[code][0], 'author': 'Lemonmath'})
    return out


FONTS = os.path.join(ROOT, 'assets', 'fonts', 'tex-gyre-schola-2.005')
PAPER = ('@font-face{font-family:Schola;src:url(file://%s/texgyreschola-regular.otf)} @page{size:595.28pt 120pt;margin:0} *{margin:0;padding:0;box-sizing:border-box}'
         'body{font:12pt/20pt FACE;color:#000} section{position:relative;height:119pt;padding-top:50pt;break-after:page;white-space:nowrap}'
         '.z{display:inline-block} .katex{font-size:MATHpt;line-height:1.1}' % FONTS)
FACES = {'Schola': 'Schola,serif', 'Serif': '"Liberation Serif","Times New Roman",serif'}



def paper(press, code, src):
    return patch(press, src, 'Schola', 11.6, [j[1:] for j in ND.DE if j[0] == code])


def patch(press, src, face, math, jobs):
    """A paper whose pages are pictures: the few formulas with a slash are painted over and set again."""
    html = tex([j[4] for j in jobs])
    sheet, size = press.pages([f'<section><i class="z"></i>{h}</section>' for h in html], PAPER.replace('FACE', FACES[face]).replace('MATH', str(math)))
    px = 72 / 300
    for k, (number, box, x, base, _) in enumerate(jobs):
        page = src[number - 1]
        page.draw_rect(pymupdf.Rect(*[v * px for v in box]), color=None, fill=(1, 1, 1))
        r, depth = sheet[k].rect, size[k][1]
        page.show_pdf_page(pymupdf.Rect(x * px, base * px - depth, x * px + r.width, base * px - depth + r.height), sheet, k)
    return src


def lines(press, src, jobs):
    """Lines of real text in a PDF without its source, taken out and typed again at the same baseline."""
    html = tex([j[4] for j in jobs])
    css = PAPER.replace('FACE', FACES['Serif']).replace('font-size:MATHpt', 'font-size:1.05em')
    sheet, size = press.pages([f'<section style="font-size:{j[2]}pt;color:{j[3]}"><i class="z"></i>{h}</section>' for j, h in zip(jobs, html)], css)
    put = []
    for k, (number, base, *_) in enumerate(jobs):
        page = src[number - 1]
        row = [l['bbox'] for b in page.get_text('dict')['blocks'] for l in b.get('lines', []) if any(abs(s['origin'][1] - base) < .3 for s in l['spans'])]
        assert row, (number, base)
        box = pymupdf.Rect(row[0])
        for b in row:
            box |= pymupdf.Rect(b)
        for b in page.get_text('rawdict')['blocks']:
            for l in b.get('lines', []):
                if tuple(l['bbox']) in {tuple(x) for x in row}:
                    for s in l['spans']:
                        for c in s['chars']:
                            r = pymupdf.Rect(c['bbox'])
                            page.add_redact_annot(pymupdf.Rect(r.x0 + r.width * .3, c['origin'][1] - s['size'] * .3, r.x1 - r.width * .3, c['origin'][1] - s['size'] * .2), fill=False)
        page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE, text=pymupdf.PDF_REDACT_TEXT_REMOVE)
        page.add_redact_annot(pymupdf.Rect(box.x0 - 1, box.y0 - 1.5, box.x1 + 3, box.y1), fill=False)                    # the bar of a root
        page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED, text=pymupdf.PDF_REDACT_TEXT_NONE)
        put.append(box.x0)
    down = {}                                               # {page: [(from this height, moved down by)]}
    for number, base, em, _, _, *room in jobs:
        if room:
            down.setdefault(number, []).extend([(base - em * .95, room[0]), (base + em * .32, room[1])])
    for number, steps in down.items():
        spread(src, number - 1, sorted(steps))
    for k, (number, base, *_) in enumerate(jobs):
        r, depth = sheet[k].rect, size[k][1]
        y = base + sum(d for at, d in down.get(number, []) if at < base) - depth
        src[number - 1].show_pdf_page(pymupdf.Rect(put[k], y, put[k] + r.width, y + r.height), sheet, k)
    return src


def spread(doc, n, steps, foot=770):
    """Open gaps in a page: everything under steps[i][0] moves down by steps[i][1] more; the old footer (under foot) stays."""
    old = pymupdf.open()
    old.insert_pdf(doc, from_page=n, to_page=n)
    page = doc[n]
    page.clean_contents()
    doc.update_stream(page.get_contents()[0], b' ')
    cuts, shift = [(0, 0)], 0
    for at, d in steps:
        shift += d
        cuts.append((at, shift))
    cuts = [(a, b, s) for (a, s), b in zip(cuts, [c[0] for c in cuts[1:]] + [foot])] + [(foot, page.rect.y1, 0)]
    for a, b, s in cuts:
        one = pymupdf.open()
        one.insert_pdf(old)
        p = one[0]
        for blk in p.get_text('rawdict')['blocks']:
            for l in blk.get('lines', []):
                for sp in l['spans']:
                    for c in sp['chars']:
                        if not a <= c['origin'][1] < b:
                            r = pymupdf.Rect(c['bbox'])
                            p.add_redact_annot(pymupdf.Rect(r.x0 + r.width * .3, c['origin'][1] - .8, r.x1 - r.width * .3, c['origin'][1] - .2), fill=False)
        p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE, text=pymupdf.PDF_REDACT_TEXT_REMOVE)
        page.show_pdf_page(pymupdf.Rect(0, a + s, p.rect.x1, b + s), one, 0, clip=pymupdf.Rect(0, a, p.rect.x1, b))


def top(press, src, path):
    """The top of page 1 of a paper that is a picture: a plain revision heading, no "Lemonmath" at the left."""
    if path not in ND.DAU_TRANG:
        return src
    box, html = ND.DAU_TRANG[path]
    src[0].draw_rect(pymupdf.Rect(*[v * .24 for v in box]), color=None, fill=(1, 1, 1))
    if html:
        css = PAPER.replace('FACE', FACES['Serif']).replace('MATH', '12') + ('section{padding:36pt 31pt 0;text-align:center;white-space:normal} h1{font-size:16pt;line-height:20pt} section div{margin-top:2pt}'
              '.ten{display:flex;align-items:baseline;gap:5pt;margin-top:12pt!important;white-space:nowrap} .ten i{flex:3;border-bottom:.7pt dotted #000} .ten i.n{flex:1}')
        sheet, _ = press.pages([f'<section>{html}</section>'], css)
        src[0].show_pdf_page(sheet[0].rect, sheet, 0)
    return src


def answers(press, src, first, count, entries):
    """Pages of answers that are pictures, typed again: they take the place of pages first … first + count − 1."""
    flat = iter(tex([t.strip() for e in entries for t in e.split(' | ')]))
    body = ''
    for k, e in enumerate(entries, 1):
        head, *paras = [next(flat) for _ in e.split(' | ')]
        body += f'<p><b>Câu {k}. {head}</b> · {paras[0]}</p>' + ''.join(f'<p class="s">{x}</p>' for x in paras[1:])
    css = CSS.replace('UP', '1').replace('DOWN', '1.4') + '@page{margin:36pt 0 50pt} body{font-size:10.2pt;line-height:15pt} p{margin-top:3.6pt;break-inside:avoid} p.s{margin-top:.6pt} section{padding-top:0} h1{font-size:16.5pt;line-height:22pt;margin-bottom:4pt}'
    sheet, _ = press.pages([f'<section><h1>Đáp án và lời giải</h1>{body}</section>'], css)
    assert len(sheet) <= count, ('dài hơn bản cũ', len(sheet))
    out = pymupdf.open()
    if first > 1:
        out.insert_pdf(src, to_page=first - 2)
    out.insert_pdf(sheet)
    if first + count <= len(src):
        out.insert_pdf(src, from_page=first + count - 1)
    out.set_metadata(src.metadata)
    return out


def save(doc, src, name, code, link=''):
    data, _ = stamp_pdf(doc.tobytes(garbage=4, deflate=True, use_objstms=1), link or f'https://lemonmath.com/mo/{code}', own=True)
    os.makedirs(os.path.dirname(name), exist_ok=True)
    with open(name, 'wb') as fh:
        fh.write(data)
    print(name, src, '→', len(doc), 'trang', len(data) // 1024, 'KB', flush=True)


def main(folder, dest, only=''):
    press = Press()
    for code in ND.DAU:
        for kind, make in (('loi-giai', solutions), ('phieu', paper)):
            path = glob.glob(f'{folder}/assets/worksheets/{code}/{kind}-toan-*.pdf')[0]
            if only in path:
                src = pymupdf.open(path)
                pages = len(src)
                save(make(press, code, src), pages, os.path.join(dest, os.path.relpath(path, folder)), code)
    for path, face, math, jobs in ND.ANH:
        if only in path:
            src = pymupdf.open(f'{folder}/{path}')
            save(top(press, patch(press, src, face, math, jobs), path), len(src), f'{dest}/{path}', path.split('/')[2])
    for path, first, count, entries in ND.TRANG:
        if only in path:
            src = pymupdf.open(f'{folder}/{path}')
            save(answers(press, top(press, src, path), first, count, entries), len(src), f'{dest}/{path}', path.split('/')[2])
    path = 'assets/worksheets/my4wbt/de-on-tap-toan-10-42-cau.pdf'
    if only in path:
        src = pymupdf.open(f'{folder}/{path}')
        save(top(press, src, path), len(src), f'{dest}/{path}', 'my4wbt')
    for path, link, jobs in ND.CHU:
        if only in path:
            src = pymupdf.open(f'{folder}/{path}')
            save(lines(press, src, jobs), len(src), f'{dest}/{path}', '', link)
    press.close()


if __name__ == '__main__':
    main(*sys.argv[1:4])
