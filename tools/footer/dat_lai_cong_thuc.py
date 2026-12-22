"""Đặt lại những dòng có công thức trong một PDF không còn mã nguồn: phân số có tử trên, mẫu dưới (chủ dự án, 23/12/2026).

Mỗi trang được chép thành từng dải ngang; dòng có công thức thay bằng dòng in từ Chrome (toan_mathml.py) đặt đúng chân chữ cũ.
Phân số cao hơn dòng cũ thì phần dưới dời xuống vài điểm, chỗ trống lớn gần nhất bên dưới bù lại. Hình, bảng, màu giữ nguyên.

    style = Style(fonts=..., foot=775)
    moi, dem = remake(printer, src, [0, 1, 2], style)      # tệp mới gồm các trang đó

Dùng ở tools/hn30/src/de.py và tools/footer/phan_so_pdf_cu.py. Làm trên PDF CHƯA gắn chân trang, xong mới gắn (stamp_pdf).
"""
import os
import re
import sys
from dataclasses import dataclass

import pymupdf

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'hcm22', 'src'))
from render import H, SCRIPT, Printer, stamp_pdf   # noqa: E402,F401

GAP = 3.5


@dataclass
class Style:
    foot: float = 775                                 # nothing below is copied: the old footer
    right: float = 531                                # right edge of the text
    pitch: float = 24                                 # lines of one paragraph are closer than this
    size: float = 11.5                                # smaller text (figures, tables) stays
    font: str = ''                                    # only lines with this font; '' = every line that is not bold
    every: bool = False                               # set every such line again, not only those with formulas (when the font differs)
    css: str = ''
    display: bool = True
    drop: str = ''                                    # lines to leave out (regular expression)
    head: str = ''                                    # HTML that takes the place of the first page's top …
    head_end: float = 0                               # … down to here


def lines(page, st):
    out = []
    for b in page.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            spans = l['spans']
            old = ''.join(s['text'] for s in spans)
            text = re.sub(r'(?<!\w)-(?=\d)', '−', old)
            if not text.strip() or l['bbox'][1] >= st.foot:
                continue
            main = max(spans, key=lambda s: len(s['text']))
            label = ''
            if st.font and st.font not in main['font'] and any(st.font in s['font'] for s in spans[1:]):
                main = next(s for s in spans if st.font in s['font'])
            if st.font and st.font not in spans[0]['font'] and st.font in main['font']:
                label = spans[0]['text'].strip()
                text = re.sub(r'(?<!\w)-(?=\d)', '−', ''.join(s['text'] for s in spans[1:]))
            out.append({'box': pymupdf.Rect(l['bbox']), 'text': re.sub(r'(?<=[\w)\]]) / (?=[\w(√])', '/', text), 'label': label, 'minus': text != old and not label,
                        'size': main['size'], 'base': main['origin'][1], 'color': '#%06x' % main['color'], 'label_color': '#%06x' % spans[0]['color'],
                        'set': main['size'] >= st.size and (st.font in main['font'] if st.font else 'Bold' not in main['font'])})
    return sorted(out, key=lambda l: (round(l['base']), l['box'].x0))


LABEL = re.compile(r'(Câu|Bài) [\dIVX]+|[a-d]\)|[A-D]\.|\d\)|PHẦN|I+\.|——|Trang|– ')


def full(line, following, L, ink, st):
    """Does the text run on: no full stop at the end, or no room left for the next word?"""
    if not re.search(r'[.;:]$', line['text'].strip()):
        return True
    word = line['size'] * .5 * len(following['text'].split()[0])
    limit = min([st.right] + [r.x0 - 30 for r in ink if r.y0 < line['box'].y1 and r.y1 > line['box'].y0 and r.x0 > line['box'].x1 and r.height > 30])
    return line['box'].x1 + word > limit - 6


def wanted(L, st, ink):
    """The lines to set again, every one that holds a formula, so that a page has one style: [(lines of a paragraph or a row, is a paragraph?)]."""
    out, used = [], set()
    good = [i for i, l in enumerate(L) if l['set'] and not l['text'].startswith('Trang') and '{' not in l['text']]
    for i in good:
        if i in used:
            continue
        row = [j for j in good if abs(L[j]['base'] - L[i]['base']) < 1]
        single = len(row) == 1
        if single:
            end = i
            for k in range(i + 1, len(L)):            # the next lines of the paragraph; a figure's labels may lie between them
                if k not in good or k in used:
                    continue
                stop = re.search(r'[.;:?!)…]$', L[end]['text'].strip())                                       # "… tại | A. Vậy", "(√x − | 4)(√x" run on
                new = (m := LABEL.match(L[k]['text'])) and (stop or not re.match(r'[A-D]\.|\d\)|[a-d]\)|– ', m.group(0)))
                same = abs(L[k]['box'].x0 - L[i]['box'].x0) < 1
                if L[k]['base'] - L[end]['base'] >= st.pitch or new or L[k]['label'] or same and not full(L[end], L[k], L, ink, st):
                    break
                if same and L[k]['base'] - L[end]['base'] > 3:
                    row.append(k)
                    end = k
        used |= set(row)
        if st.every or any('<math' in text_html(L[j]['text']) or L[j]['minus'] for j in row):
            out.append(([L[j] for j in row], single))
    return out


def text_html(t):
    """A label ("A.", "Câu 3.") stays plain; the rest goes through the formula setter."""
    m = re.match(r'((?:Câu|Bài) [\dIVX]+\.|[A-D]\.|[a-d1-9]\))(.*)', t, re.S)
    return m.group(1) + (' &nbsp;' if m.group(2).startswith('  ') else '') + H(m.group(2)) if m else H(t)


def set_lines(printer, jobs, st):
    """One PDF page per job, and per job: baseline, ink top and ink bottom (pt from the top of its page)."""
    page = printer.page
    html = ''
    lead = lambda i: f'<b style="color:{i["label_color"]}">{i["label"]}</b> ' if i['label'] else ''
    for items, is_paragraph in jobs:
        x0, size = items[0]['box'].x0, items[0]['size']
        if is_paragraph:
            inner = lead(items[0]) + text_html(' '.join(i['text'].strip() for i in items).strip())
            pitch = f'line-height:{(items[-1]["base"] - items[0]["base"]) / (len(items) - 1):.2f}pt' if len(items) > 1 else ''
            right = max(i['box'].x1 for i in items) + 8 if len(items) > 1 else st.right
            inner = f'<div style="position:absolute;left:{x0}pt;top:40pt;width:{right - x0}pt;{pitch}"><i class="z"></i>{inner}</div>'
        else:
            inner = ''.join(f'<div style="position:absolute;left:{i["box"].x0}pt;top:40pt;white-space:nowrap"><i class="z"></i>{lead(i)}{text_html(i["text"].strip())}</div>' for i in items)
        html += f'<section style="font-size:{size}pt;color:{items[0]["color"]}">{inner}</section>'
    if not st.display:
        html = html.replace('<math displaystyle="true">', '<math displaystyle="false">')
    css = printer.css + ('@page{size:596pt 200pt;margin:0} section{position:relative;height:199pt;break-after:page;overflow:hidden;line-height:1.45}'
                         '.z{display:inline-block;width:0;height:0}') + st.css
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


def arrange(jobs, size, keep, st, squeeze):
    """Where every strip and every new line goes; None when the page runs over."""
    strips, put, shift, top, placed, spots = [], [], 0.0, 0.0, [], []
    for k, ((items, _), (b, t, u)) in enumerate(zip(jobs, size)):
        box = pymupdf.Rect(items[0]['box'])
        for i in items:
            box |= i['box']
        base = items[0]['base']
        first = items[0]['box']
        label = lambda r: r.y0 > first.y0 - 3 and r.y1 < first.y1 + 3                                 # on the same line: moves with it
        near = [r for r in keep if not label(r)]
        wide = lambda r: r.x0 < box.x1 + 4 and r.x1 > box.x0 - 4 and (r.width < 500 or r.height < 60)
        above = max([r.y1 for r in near if r.y1 <= box.y0 + 3 and wide(r)], default=0)
        below = min([r.y0 for r in near if r.y0 >= box.y1 - 4 and wide(r)], default=st.foot)
        beside = [r for r in near if r.y0 < box.y1 and r.y1 > box.y0]                                  # a figure next to the line: leave it be
        up, down = b - t, u - b
        last = max([y for x0, x1, y in placed if x0 < box.x1 + 4 and x1 > box.x0 - 4], default=0)       # the new line above, if any
        need = max(0.0, max(above + shift, last) + GAP - (base + shift - up))
        if beside:
            put.append((k, base + shift + need, b))
            placed.append((box.x0, box.x1, base + shift + need + down))
            spots.append(box.y1)
            continue
        done = [r.y1 for r in near if r.y1 <= box.y0 + 3] + [y for y in spots if y <= box.y0 + 3]
        prev = max(done, default=0)
        cut = (prev + box.y0) / 2 if prev <= box.y0 else prev + .3
        cut = max(cut, top)
        strips.append((top, cut, shift))
        if squeeze and need == 0 and shift > 0:                                                        # give back what the gap above can spare
            floor = max(max([r.y1 for r in near if r.y1 <= box.y0 + 3], default=0) + shift, last)
            spare = min(base + shift - up - floor - squeeze, shift)
            shift -= max(0.0, min(spare, shift))
        shift += need
        put.append((k, base + shift, b))
        placed.append((box.x0, box.x1, base + shift + down))
        spots.append(box.y1)
        after = min([r.y0 for r in near if r.y0 >= box.y1 - 4], default=st.foot)
        after = max(cut, min(box.y1 + 1, after - .2))
        strips.append((cut, after, shift))
        shift += max(0.0, base + down + GAP - below)
        top = after
    rest = sorted((r.y0, r.y1) for r in keep if r.y0 >= top)                                          # the first wide gap takes the shift back
    end = top
    for y0, y1 in rest:
        if y0 - end > shift + 14:
            strips += [(top, (y0 + end) / 2, shift), ((y0 + end) / 2, st.foot, 0)]
            break
        end = max(end, y1)
    else:
        if max([end + shift] + [y for _, _, y in placed]) > st.foot - 6:
            return None
        strips.append((top, st.foot, shift))
    return strips, put


def new_head(printer, st, width):
    """The new top of the first page, as one PDF page, and where its ink ends."""
    page = printer.page
    page.set_content(f'<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><style>{printer.css}{st.css}@page{{size:{width}pt 300pt;margin:28pt {width - st.right - 4}pt 0 64pt}}</style></head><body>{st.head}</body></html>')
    page.evaluate('() => document.fonts.ready')
    doc = pymupdf.open(stream=page.pdf(prefer_css_page_size=True, print_background=True), filetype='pdf')
    return doc, max([b[3] for b in doc[0].get_text('blocks')] + [d['rect'].y1 for d in doc[0].get_drawings()])


def remake(printer, src, numbers, st):
    """A new document: the pages `numbers` of `src`, with their formula lines set again. Returns it and the count per page."""
    out, plans = pymupdf.open(), []
    for number in numbers:
        page = src[number]
        L = lines(page, st)
        shapes = [d['rect'] for d in page.get_drawings() if d['rect'].y0 < st.foot and d['rect'].height < 700]
        out_of = [l['box'] for l in L if st.drop and re.match(st.drop, l['text'].strip())]
        top = st.head_end if st.head and number == 0 else 0
        L = [l for l in L if l['box'] not in out_of and l['box'].y0 >= top]
        shapes = [r for r in shapes if r.y0 >= top]
        jobs = wanted(L, st, shapes)
        gone = [pymupdf.Rect(x['box']) for items, _ in jobs for x in items] + out_of
        ink = [l['box'] for l in L] + shapes
        plans.append((number, jobs, gone, [r for r in ink if not any(abs(r.y0 - g.y0) < .01 and abs(r.x0 - g.x0) < .01 for g in gone)]))
    every = [j for _, jobs, _, _ in plans for j in jobs]
    st.display = True
    sheet, sizes = set_lines(printer, every, st) if every else (None, [])          # one print, so the fonts are stored once
    at = 0
    for number, jobs, gone, keep in plans:
        rect = src[number].rect
        new = out.new_page(width=rect.width, height=rect.height)
        doc, first, size = sheet, at, sizes[at:at + len(jobs)]
        at += len(jobs)
        strips, put = [(0, st.foot, 0)], []
        if jobs:
            plan = arrange(jobs, size, keep, st, 0) or arrange(jobs, size, keep, st, 9)
            if not plan:                                                             # smaller fractions, as a last resort
                st.display, first = False, 0
                doc, size = set_lines(printer, jobs, st)
                st.display = True
                plan = arrange(jobs, size, keep, st, 0) or arrange(jobs, size, keep, st, 9)
                print('   trang', number + 1, 'phân số nhỏ')
            assert plan, ('tràn trang', number + 1)
            strips, put = plan
        if st.head and number == 0:                                                  # everything under the old top moves up (or down) with it
            head, end = new_head(printer, st, rect.width)
            first_ink = min(r.y0 for r in keep + gone if r.y0 >= st.head_end)
            move = end + 12 - first_ink
            assert max(r.y1 for r in keep) + move < st.foot, 'đầu trang mới quá cao'
            strips = [(max(a, st.head_end), b, s + move) for a, b, s in strips if b > st.head_end]
            put = [(k, base + move, b) for k, base, b in put]
            new.show_pdf_page(pymupdf.Rect(0, 0, rect.width, 300), head, 0)
        joined = []                                                                  # neighbours that move alike are one strip
        for a, b, s in strips:
            if joined and abs(joined[-1][2] - s) < .01:
                joined[-1] = (joined[-1][0], b, joined[-1][2])
            elif b - a >= .5:
                joined.append((a, b, s))
        for a, b, s in joined:
            one = pymupdf.open()
            one.insert_pdf(src, from_page=number, to_page=number)
            p = one[0]
            for r in [pymupdf.Rect(-5, -5, p.rect.x1 + 5, a), pymupdf.Rect(-5, b, p.rect.x1 + 5, p.rect.y1 + 5)] + [pymupdf.Rect(g.x0 - .5, g.y0 + g.height * .45, g.x1 + .5, g.y0 + g.height * .6) for g in gone]:
                if not r.is_empty:
                    p.add_redact_annot(r, fill=False)
            p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED, text=pymupdf.PDF_REDACT_TEXT_REMOVE)
            new.show_pdf_page(pymupdf.Rect(0, a + s, rect.x1, b + s), one, 0, clip=pymupdf.Rect(0, a, rect.x1, b))
        for k, base, b in put:
            r = doc[first + k].rect
            new.show_pdf_page(pymupdf.Rect(0, base - b, r.width, base - b + r.height), doc, first + k)
    return out, [len(jobs) for _, jobs, _, _ in plans]
