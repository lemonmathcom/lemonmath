"""Sửa phân số gạch chéo trong 30 đề luyện (mẫu Hà Nội): chỉ dựng lại những dòng có phân số, phần còn lại của trang giữ nguyên.

    python3 de.py <thư mục đề CHƯA gắn chân trang> <thư mục ra> [5,9,12] [1,2,…]

Đề chưa gắn chân trang: bản trong git trước ngày 20/12/2026. Mỗi trang được chép thành từng dải ngang; dòng có phân số thay bằng
dòng in từ Chrome (tools/footer/toan_mathml.py) đặt đúng chân chữ cũ; phân số cao hơn dòng cũ thì phần dưới dời xuống vài điểm,
chỗ trống lớn gần nhất bên dưới bù lại. Sau đó gắn chân trang như mọi tài liệu của Lemonmath.
"""
import os
import re
import sys

import pymupdf

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..', 'hcm22', 'src'))
from render import H, SCRIPT, Printer, stamp_pdf   # noqa: E402

SITE = 'https://lemonmath.com/vi/on-hk1/luyen-2026/'
FOOT = 775                                            # the old footer starts here; the new one is stamped later
GAP = 3.5
RIGHT = 531


def lines(page):
    out = []
    for b in page.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            old = ''.join(s['text'] for s in l['spans'])
            text = re.sub(r'(?<!\w)-(?=\d)', '−', old)
            if text.strip() and l['bbox'][1] < FOOT:
                out.append({'box': pymupdf.Rect(l['bbox']), 'text': text, 'minus': text != old, 'size': l['spans'][0]['size'], 'base': l['spans'][0]['origin'][1],
                            'bold': 'Bold' in l['spans'][0]['font']})
    return sorted(out, key=lambda l: (round(l['base']), l['box'].x0))


LABEL = re.compile(r'(Câu|Bài) [\dIVX]+|[a-d]\)|[A-D]\.|\d\)|PHẦN|I+\.|——|Trang')


def wanted(L):
    """The lines to set again, every one that holds a formula, so that a page has one style: [(lines of a paragraph or a row, is a paragraph?)]."""
    out, used = [], set()
    good = [i for i, l in enumerate(L) if l['size'] >= 11.5 and not l['bold'] and not l['text'].startswith('Trang')]
    for i in good:
        if i in used:
            continue
        row = [j for j in good if abs(L[j]['base'] - L[i]['base']) < 1]
        if len(row) == 1:
            while (k := row[-1] + 1) in good and k not in used and abs(L[k]['box'].x0 - L[i]['box'].x0) < 1 and 0 < L[k]['base'] - L[row[-1]]['base'] < 24 \
                    and not LABEL.match(L[k]['text']):
                row.append(k)
            single = True
        else:
            single = False
        used |= set(row)
        if any('<math' in text_html(L[j]['text']) or L[j]['minus'] for j in row):
            out.append(([L[j] for j in row], single))
    return out


def text_html(t):
    """A label ("A.", "Câu 3.") stays plain; the rest goes through the formula setter."""
    m = re.match(r'((?:Câu|Bài) [\dIVX]+\.|[A-D]\.|[a-d1-9]\))(.*)', t, re.S)
    return m.group(1) + H(m.group(2)) if m else H(t)


def set_lines(printer, jobs):
    """One PDF page per job, and per job: baseline, ink top and ink bottom (pt from the top of its page)."""
    page = printer.page
    html = ''
    for items, is_paragraph in jobs:
        x0, size = items[0]['box'].x0, items[0]['size']
        if is_paragraph:
            text = re.sub(r'\s+', ' ', ' '.join(i['text'] for i in items)).strip()
            inner = f'<b>{text_html(text)}</b>' if items[0]['bold'] else text_html(text)
            pitch = f'line-height:{(items[-1]["base"] - items[0]["base"]) / (len(items) - 1):.2f}pt' if len(items) > 1 else ''
            right = max(i['box'].x1 for i in items) + 8 if len(items) > 1 else RIGHT
            inner = f'<div style="position:absolute;left:{x0}pt;top:40pt;width:{right - x0}pt;{pitch}"><i class="z"></i>{inner}</div>'
        else:
            inner = ''.join(f'<div style="position:absolute;left:{i["box"].x0}pt;top:40pt;white-space:nowrap"><i class="z"></i>{text_html(i["text"].strip())}</div>' for i in items)
        html += f'<section style="font-size:{size}pt">{inner}</section>'
    css = printer.css + ('@page{size:596pt 200pt;margin:0} section{position:relative;height:199pt;break-after:page;overflow:hidden;line-height:1.45}'
                         '.z{display:inline-block;width:0;height:0}')
    page.set_content(f'<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><style>{css}</style></head><body>{html}</body></html>')
    page.evaluate('() => document.fonts.ready')
    page.evaluate(SCRIPT)
    page.evaluate('''() => document.querySelectorAll('section').forEach(s => {          // the parts of one row share a baseline
        const d = [...s.children], b = d.map(x => x.querySelector('.z').getBoundingClientRect().bottom), low = Math.max(...b);
        d.forEach((x, i) => { x.style.top = `calc(40pt + ${low - b[i]}px)`; }); })''')
    data = page.pdf(prefer_css_page_size=True, print_background=True)
    base = page.evaluate('''() => [...document.querySelectorAll('section')].map(s =>
        (s.querySelector('.z').getBoundingClientRect().bottom - s.getBoundingClientRect().top) * .75)''')
    doc, out = pymupdf.open(stream=data, filetype='pdf'), []
    for i, b in enumerate(base):
        pix = doc[i].get_pixmap(dpi=144, colorspace=pymupdf.csGRAY)
        rows = [y for y in range(pix.height) if min(pix.samples[y * pix.stride:(y + 1) * pix.stride]) < 200]
        out.append((b, rows[0] / 2, rows[-1] / 2 + .5))
    return doc, out


def remake(printer, src, out, number):
    """Copy page `number` of `src` to `out`, with its fraction lines set again."""
    page = src[number]
    L = lines(page)
    jobs = wanted(L)
    new = out.new_page(width=page.rect.width, height=page.rect.height)
    ink = [l['box'] for l in L] + [d['rect'] for d in page.get_drawings() if d['rect'].y0 < FOOT and d['rect'].height < 700]
    if not jobs:
        strips, put = [(0, FOOT, 0, [])], []
    else:
        doc, size = set_lines(printer, jobs)
        gone = [pymupdf.Rect(x['box']) for items, _ in jobs for x in items]
        keep = [r for r in ink if not any(abs(r.y0 - g.y0) < .01 and abs(r.x0 - g.x0) < .01 for g in gone)]
        strips, put, shift, top, last = [], [], 0.0, 0.0, 0.0
        for (items, _), (b, t, u), k in zip(jobs, size, range(len(jobs))):
            box = pymupdf.Rect(items[0]['box'])
            for i in items:
                box |= i['box']
            base = items[0]['base']
            wide = lambda r: r.x0 < box.x1 + 4 and r.x1 > box.x0 - 4 and r.width < 500
            above = max([r.y1 for r in keep if r.y1 <= box.y0 + 3 and wide(r)], default=0)
            below = min([r.y0 for r in keep if r.y0 >= box.y1 - 4 and wide(r)], default=FOOT)
            beside = [r for r in keep if r.y0 < box.y1 and r.y1 > box.y0]                       # a figure next to the line: leave it be
            up, down = b - t, u - b
            need = max(0.0, max(above + shift, last) + GAP - (base + shift - up))
            if beside:
                put.append((k, base + shift + need, b))
                continue
            cut = max([r.y1 for r in keep if r.y1 <= box.y0 + 3], default=top)
            cut = (cut + box.y0) / 2 if cut <= box.y0 else cut + .3
            strips.append((top, cut, shift))
            shift += need
            put.append((k, base + shift, b))
            last = base + shift + down
            extra = max(0.0, base + down + GAP - below)
            shift += extra
            top = cut
        # the first wide gap under the last line takes the shift back
        rest = sorted((r.y0, r.y1) for r in keep if r.y0 >= top)
        end = top
        for y0, y1 in rest:
            if y0 - end > shift + 14 and end > top:
                strips.append((top, (y0 + end) / 2, shift))
                strips.append(((y0 + end) / 2, FOOT, 0))
                break
            end = max(end, y1)
        else:
            assert end + shift < FOOT - 6, ('tràn trang', number + 1, end, shift)
            strips.append((top, FOOT, shift))
        strips = [(a, b, s, gone) for a, b, s in strips]
    for a, b, s, gone in strips:
        if b - a < .5:
            continue
        one = pymupdf.open()
        one.insert_pdf(src, from_page=number, to_page=number)
        p = one[0]
        for r in [pymupdf.Rect(-5, -5, p.rect.x1 + 5, a), pymupdf.Rect(-5, b, p.rect.x1 + 5, p.rect.y1 + 5)] + [g + (-.5, 1.5, .5, -1.5) for g in gone]:
            if not r.is_empty:
                p.add_redact_annot(r, fill=False)
        p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED, text=pymupdf.PDF_REDACT_TEXT_REMOVE)
        new.show_pdf_page(pymupdf.Rect(0, a + s, p.rect.x1, b + s), one, 0, clip=pymupdf.Rect(0, a, p.rect.x1, b))
    for k, base, b in put:
        r = doc[k].rect
        new.show_pdf_page(pymupdf.Rect(0, base - b, r.width, base - b + r.height), doc, k)
    return len(jobs)


def main(folder, out, grades, numbers):
    printer = Printer()
    for g in grades:
        os.makedirs(f'{out}/{g}', exist_ok=True)
        for n in numbers:
            src, dst = pymupdf.open(f'{folder}/{g}/de-{n:02d}.pdf'), pymupdf.open()
            count = [remake(printer, src, dst, i) for i in range(len(src))]
            dst.set_metadata({'title': f'Toán {g} · Đề luyện tập {n:02d} · Lemonmath', 'author': 'Lemonmath'})
            data, _ = stamp_pdf(dst.tobytes(garbage=4, deflate=True, use_objstms=1), SITE + f'{g}/', own=True)
            with open(f'{out}/{g}/de-{n:02d}.pdf', 'wb') as fh:
                fh.write(data)
            print(g, n, count, len(data) // 1024, 'KB', flush=True)
    printer.close()


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], [int(x) for x in (sys.argv[3] if len(sys.argv) > 3 else '5,9,12').split(',')],
         [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else range(1, 11))
