"""Dựng đề và đáp án – thang điểm (PDF khổ A4) bằng HTML + Chrome.

23/12/2026, chủ dự án: "Đáp án hãy trình bày theo hình thức, dàn trang đúng form đáp án, thang điểm chấm thi vào 10 năm 2026
của Sở Hà Nội": đầu trang hai cột, tên "ĐÁP ÁN – THANG ĐIỂM …", một bảng bốn cột Câu (kèm điểm) · Ý · Đáp án · Điểm, kẻ liền
giữa các câu, kẻ đứt giữa các ý, hình nằm bên trái lời giải, cuối bài là HẾT. Không dùng con dấu hay tên Sở: đơn vị là Lemonmath.
Cùng ngày: "đừng bao giờ viết kiểu phân số 16/20": mọi công thức đi qua toan_mathml.to_html (phân số có tử trên, mẫu dưới).

Chân trang ("Biên soạn bởi Lemonmath", link, số trang, mã QR) do tools/footer/qr_footer.py gắn, ngay sau khi in ra PDF.
Cần: Chrome (biến CHROME), playwright, reportlab (hình), pymupdf, qrcode, zxing-cpp; phông STIX Two Math ở tools/footer/fonts.
"""
import base64
import os
import re
import sys

import pymupdf
from reportlab import rl_config
rl_config.invariant = 1
from reportlab.graphics import renderPDF
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
FOOTER = os.path.join(HERE, '..', '..', 'footer')
sys.path.insert(0, FOOTER)
from toan_mathml import CSS as TOAN_CSS, SCRIPT, slashes, to_html   # noqa: E402
from qr_footer import stamp_pdf                     # noqa: E402

LIB = '/usr/share/fonts/truetype/liberation/LiberationSerif-'
for name, face in (('TNR', 'Regular'), ('TNR-B', 'Bold'), ('TNR-I', 'Italic'), ('TNR-BI', 'BoldItalic')):
    pdfmetrics.registerFont(TTFont(name, LIB + face + '.ttf'))
pdfmetrics.registerFont(TTFont('DV', '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'))
import figs                                         # noqa: E402
from common import vn                               # noqa: E402

SITE = 'https://lemonmath.com/vi/on-hk1/tphcm-2026/'
INFO = {5: 35, 9: 90, 12: 90}


def font_url():
    with open(os.path.join(FOOTER, 'fonts', 'stix-two-math.woff2'), 'rb') as f:
        return 'data:font/woff2;base64,' + base64.b64encode(f.read()).decode()


CSS = '''
@font-face { font-family: "Toan"; src: url("%s") format("woff2"); }
@page { size: A4; margin: 11mm 15mm 13mm; }
* { box-sizing: border-box; }
html { font: 12pt/1.36 "Liberation Serif", "Times New Roman", serif; color: #000; }
body { margin: 0; }
math { font-family: "Toan", serif; font-size: 1em; }
p { margin: 0; }
p:has(mfrac) { padding-top: .9mm !important; padding-bottom: .9mm !important; }
.c { text-align: center; } .s { font-size: 10.5pt; } .j { text-align: justify; } .i1 { padding-left: 5mm; }
.head { display: grid; grid-template-columns: 5fr 7fr; text-align: center; line-height: 1.3; }
.head u, .rule::after { text-decoration: none; }
.rule::after { content: ""; display: block; width: 26mm; margin: .6mm auto 0; border-top: .7pt solid #000; }
.box { display: inline-block; border: .8pt solid #000; padding: .6mm 7mm 1mm; margin: 1.2mm 0; font-weight: bold; }
.title { text-align: center; margin: 2.5mm 0 3mm; line-height: 1.36; }
.part { break-after: avoid; }
.nb { white-space: nowrap; }
.q { break-inside: avoid; margin: 0 0 2.2mm; }
.opts { display: grid; column-gap: 4mm; padding-left: 5mm; }
.fig { text-align: center; margin: 1mm 0; } .fig svg { display: inline-block; vertical-align: top; }
.dots { color: #888; border-bottom: .8pt dotted #888; height: 7mm; }
table { border-collapse: collapse; width: 100%%; }
.num { width: auto; margin: 1mm auto; } .num td { border: .6pt solid #000; padding: .4mm 3mm; text-align: center; }
.score td { border: .7pt solid #000; text-align: center; font-size: 10.5pt; line-height: 1.2; padding: .6mm 1mm; }
/* đáp án – thang điểm */
.key { border: .8pt solid #000; }
.key th { border: .8pt solid #000; padding: .5mm 1mm; font-weight: bold; }
.key thead { display: table-header-group; }
.key tbody { break-inside: avoid; }
.key tbody.long, .key tbody.long tr { break-inside: auto; }
.key tbody.long td > div { break-inside: avoid; }
.key tbody.long td.cau { vertical-align: top; padding-top: 3mm; }
.key tr { break-inside: avoid; }
.tight { font-size: 11.5pt; line-height: 1.27; }
.tight .key td { padding-top: .6mm; padding-bottom: .6mm; } .tight .step { padding: 0; } .tight .title { margin: 1.5mm 0 2mm; }
.key td { border-left: .8pt solid #000; border-right: .8pt solid #000; border-top: .7pt dashed #000; padding: 1mm 1.6mm; vertical-align: middle; }
.key tbody > tr:first-child > td { border-top: .8pt solid #000; }
.key td.cau { width: 21mm; text-align: center; border-top: .8pt solid #000; border-bottom: .8pt solid #000; padding: 1mm .6mm; }
.key td.y { width: 10mm; text-align: center; padding: 1mm .4mm; }
.key td.d { width: 14mm; text-align: center; font-style: italic; padding: 1mm .4mm; }
.key td.cau i { display: block; }
.key .step { padding: .25mm 0; }
.key .with { display: grid; grid-template-columns: auto 1fr; column-gap: 4mm; align-items: center; }
.key .with > svg { max-width: 62mm; max-height: 46mm; }
.grid td { border: .7pt solid #000; text-align: center; padding: .4mm .5mm; }
.grid { margin: 0 0 1.5mm; }
.end { text-align: center; margin-top: 2.5mm; }
'''


def H(t):
    t = re.sub(r'(\d,\d{1,3}?)0+(?=[^\d]|$)', lambda m: m.group(1) if len(m.group(0).split(',')[1]) == 4 else m.group(0), t)   # ≈ 3,1780
    left = [x for x in slashes(t) if not re.search(r'm/s|đồng/|\d+/\d+/\d{4}', x)]
    if left:
        raise ValueError('còn phân số gạch chéo: %r trong %r' % (left, t[:120]))
    return to_html(t)


def P(t, cls=''):
    return f'<p class="{cls}">{H(t)}</p>' if cls else f'<p>{H(t)}</p>'


def svg_of(drawing):
    """A ReportLab figure as inline SVG (letters as outlines, so no font is needed)."""
    d = pymupdf.open(stream=renderPDF.drawToString(drawing), filetype='pdf')
    ink = pymupdf.Rect()                              # only the drawn part: the drawings leave wide margins
    for r in [x['rect'] for x in d[0].get_drawings()] + [pymupdf.Rect(b[:4]) for b in d[0].get_text('blocks')]:
        ink |= pymupdf.Rect(r) + (-2, -2, 2, 2)
    d[0].set_cropbox(ink & d[0].rect)
    s = d[0].get_svg_image(text_as_path=True)
    s = re.sub(r'<\?xml.*?\?>|<!DOCTYPE.*?>', '', s, flags=re.S).strip()
    svg_of.n = getattr(svg_of, 'n', 0) + 1            # ids must differ between the figures of one page
    s = re.sub(r'\b(id="|href="#|url\(#)', lambda m: m.group(1) + f'h{svg_of.n}_', s)
    r = d[0].rect
    return re.sub(r'<svg([^>]*?) width="[^"]*" height="[^"]*"', rf'<svg\1 width="{r.width:.1f}pt" height="{r.height:.1f}pt"', s, count=1)


def fig(spec):
    if spec[0] == 'table':
        rows = [spec[1]['head'], spec[1]['row']]
        return '<table class="num">' + ''.join('<tr>' + ''.join(f'<td>{H(c)}</td>' for c in r) + '</tr>' for r in rows) + '</table>'
    return f'<div class="fig">{svg_of(figs.make(spec))}</div>'


def two(n):
    return '%02d' % n


def plain(t):
    return re.sub(r'<[^>]+>', '', t)


def options(opts):
    L = max(len(plain(o)) for o in opts)
    cols = 4 if L <= 17 else 2 if L <= 40 else 1
    return f'<div class="opts" style="grid-template-columns:repeat({cols},1fr)">' + ''.join(
        f'<p><b>{l}.</b> {H(o)}</p>' for l, o in zip('ABCD', opts)) + '</div>'


# ---- đề ----
def header(p, pages):
    g = p['grade']
    left = ('<p class="rule"><b>LEMONMATH</b></p><p class="s">Theo cấu trúc đề chung TP.HCM</p>'
            f'<span class="box">ĐỀ ÔN TẬP {two(p["no"])}</span><p class="s"><i>(Đề kiểm tra có {two(pages)} trang)</i></p>')
    right = (f'<p><b>KIỂM TRA ĐỊNH KỲ CUỐI HỌC KỲ I</b></p><p><b>NĂM HỌC 2026 – 2027</b></p><p><b>Môn: TOÁN – LỚP {g}</b></p>'
             f'<p>Ngày làm bài: …… / …… / …………</p><p><b>Thời gian làm bài: {INFO[g]} phút</b></p><p class="s"><i>(Không kể thời gian phát đề)</i></p>')
    if g == 12:
        right += f'<span class="box">Mã đề: {p["code"]}</span>'
    out = f'<div class="head"><div>{left}</div><div>{right}</div></div>'
    if g == 5:
        out += ('<table class="score" style="margin:3mm 0 1.5mm"><tr><td colspan="2"><b>Điểm</b></td><td rowspan="2"><b>Chữ ký và họ tên người chấm 1</b></td>'
                '<td rowspan="2"><b>Chữ ký và họ tên người chấm 2</b></td><td rowspan="2"><b>SỐ PHÁCH</b><br><i>(Ban phách ghi)</i></td></tr>'
                '<tr><td style="width:15%"><i>Bằng số</i></td><td style="width:19%"><i>Bằng chữ</i></td></tr>'
                '<tr style="height:17mm"><td></td><td></td><td></td><td></td><td></td></tr></table>'
                f'<p class="c"><i>Bài kiểm tra gồm {pages} trang. Học sinh làm bài vào đề.</i></p>')
    return out + '<div style="height:3mm"></div>'


def question(q, i=None, extra=''):
    lab = f'<b>Câu {i}.</b> ' if i else f"<b>{q['label']} ({mark(q['points'])} điểm).</b> "
    return f'<div class="q"><p class="j">{lab}{H(q["text"])}</p>' + (fig(q['fig']) if q.get('fig') else '') + extra + '</div>'


def paper_html(p, pages):
    g, out = p['grade'], [header(p, pages)]
    if g == 12:
        p1, p2, p3 = p['parts']
        out.append('<p class="j part"><b>PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.</b> Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu hỏi thí sinh chỉ chọn một phương án.</p>')
        out += [question(q, i, options(q['options'])) for i, q in enumerate(p1, 1)]
        out.append('<p class="j part"><b>PHẦN II. Câu trắc nghiệm đúng sai.</b> Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.</p>')
        out += [question(q, i, ''.join(P(x, 'i1') for x in q['statements'])) for i, q in enumerate(p2, 1)]
        out.append('<p class="j part"><b>PHẦN III. Câu trắc nghiệm trả lời ngắn.</b> Thí sinh trả lời từ câu 1 đến câu 6.</p>')
        out += [question(q, i) for i, q in enumerate(p3, 1)]
    elif g == 9:
        out += [question(q, extra=''.join(P(x['q'], 'i1') for x in q['parts'] if x['q'])) for q in p['parts'][0]]
    else:
        mcq, ess = p['parts']
        out.append('<p><b>I. TRẮC NGHIỆM (3,0 điểm)</b></p><p class="c"><i>Khoanh vào chữ cái đặt trước câu trả lời đúng.</i></p>')
        out += [question(q, i, options(q['options'])) for i, q in enumerate(mcq, 1)]
        out.append('<p class="part"><b>II. TỰ LUẬN (7,0 điểm)</b></p>')
        lines = {'Câu 7': 5, 'Câu 8': 4, 'Câu 9': 7, 'Câu 10': 7, 'Câu 11': 7, 'Câu 12': 3}
        out += [question(q, extra=''.join(P(x['q'], 'i1') for x in q['parts'] if x['q']) + '<div class="dots"></div>' * lines[q['label']]) for q in ess]
    out.append('<p class="end"><b>------ HẾT ------</b></p>')
    return ''.join(out)


# ---- đáp án – thang điểm ----
def steps(text):
    """The solution as short lines, one step each, the way the marking guide sets them."""
    text = text.replace('<b>Bài giải.</b><br/>', '')
    lines = []
    for block in text.split('<br/>'):
        for s in re.split(r'(?<=[.;])(?<!c\.c\.c)\s+(?=[A-ZĐÂĂÊÔƠƯÁÀẢÃẠÉÍÓÚÝ(√∠]|[xyfPSVRnℓ][′₁-₃²]?\s?[=(≈′])', block.strip()):
            s = s.strip()
            if not s:
                continue
            if s.count('⇔') >= 3:                       # a chain of equivalences: one per line
                first, *rest = re.split(r'\s*(?=⇔)', s)
                cur = first
                for piece in rest:
                    if len(plain(cur)) + len(plain(piece)) > 58 or cur is not first:
                        lines.append(cur)
                        cur = piece
                    else:
                        cur += ' ' + piece
                lines.append(cur)
            elif lines and len(plain(lines[-1])) + len(plain(s)) < 52 and not s.startswith(('Vậy', 'Đáp số')):
                lines[-1] += ' ' + s
            else:
                lines.append(s)
    return lines


def mark(x):
    """0,25 · 0,5 · 1,0"""
    s = ('%.2f' % float(x)).replace('.', ',')
    return s[:-1] if s.endswith('0') else s


def body(sol, drawing=None, lead=''):
    lead = f'<b>{lead}.</b> ' if lead else ''
    text = '<div>' + ''.join(f'<p class="step">{lead if not i else ""}{H(s)}</p>' for i, s in enumerate(steps(sol))) + '</div>'
    return f'<div class="with">{svg_of(drawing)}<div>{text}</div></div>' if drawing else text


def group(name, points, rows, long=False, note=''):
    """One Câu: rows = [(ý, html, điểm)]."""
    n = len(rows)
    out = []
    for i, (y, h, d) in enumerate(rows):
        first = f'<td class="cau" rowspan="{n}"><div><b>{name}</b><i>{points} điểm</i>{note}</div></td>' if not i else ''
        tall = ' style="height:37mm"' if note and not i else ''          # the note must fit beside the first ý if the page ends there
        out.append(f'<tr{tall}>{first}<td class="y">{y}</td><td>{h}</td><td class="d">{d}</td></tr>')
    return f'<tbody{" class=long" if long else ""}>' + ''.join(out) + '</tbody>'


def missing_answer(prt):
    """The answer, when the solution text does not already end on it."""
    numbers = lambda t: re.findall(r'\d+(?:,\d+)?', plain(t).replace('\u00a0', ''))
    return '' if set(numbers(prt['a'])) <= set(numbers(prt['sol'])) else prt['a']


COUNT_NOTE = '<p class="s" style="margin-top:1.5mm;line-height:1.2">Số ý đúng<br>1 ý: 0,1<br>2 ý: 0,25<br>3 ý: 0,5<br>4 ý: 1,0</p>'     # câu đúng sai, lớp 12


def key_page(name, subject, note, groups):
    """The whole marking guide: two-column head, name, one table, HẾT."""
    return ('<div class="head"><div><p class="rule"><b>LEMONMATH</b></p></div><div><p><b>KIỂM TRA ĐỊNH KỲ CUỐI HỌC KỲ I</b></p>'
            '<p class="rule"><b>NĂM HỌC 2026 – 2027</b></p></div></div>'
            f'<div class="title"><p><b>ĐÁP ÁN – THANG ĐIỂM {name}</b></p><p>Môn: <b>{subject}</b></p><p>{note}</p></div>'
            '<table class="key"><thead><tr><th>Câu</th><th>Ý</th><th>Đáp án</th><th>Điểm</th></tr></thead>'
            + ''.join(groups) + '</table><p class="end"><b>--------- HẾT ---------</b></p>')


def key_html(p):
    g = p['grade']
    code = f' · MÃ ĐỀ {p["code"]}' if p['code'] else ''
    t = []
    if g == 12:
        p1, p2, p3 = p['parts']
        t.append(group('Phần I', '3,0', [(str(i), body(q['solution'], lead=q['answer']), '0,25') for i, q in enumerate(p1, 1)], True))
        t.append(group('Phần II', '4,0', [(str(i), body('<br/>'.join(re.split(r'(?<=[.;])\s+(?=[a-d]\) )', q['solution'])), lead=' – '.join(q['answer'])), '1,0') for i, q in enumerate(p2, 1)], True, COUNT_NOTE))
        t.append(group('Phần III', '3,0', [(str(i), body(q['solution'], lead=q['answer']), '0,5') for i, q in enumerate(p3, 1)], True))
    else:
        ess = p['parts'][-1]
        if g == 5:
            t.append(group('Trắc nghiệm', '3,0', [(str(i), body(q['solution'], lead=q['answer']), '0,5') for i, q in enumerate(p['parts'][0], 1)]))
        for q in ess:
            rows = []
            for k, prt in enumerate(q['parts']):
                y = prt['q'][:2] if re.match(r'[a-d]\)', prt['q']) else 'ab'[k] + ')' if len(q['parts']) > 1 else ''
                drawing = figs.make(q['solfig']) if q.get('solfig') and not k else None
                more = missing_answer(prt)
                rows.append((y, body(prt['sol'] + (f'<br/>Đáp số: {more}.' if more else ''), drawing), mark(prt['points'])))
            t.append(group(q['label'], mark(q['points']), rows))
    return key_page(f'ĐỀ ÔN TẬP {two(p["no"])}{code}', f'TOÁN – LỚP {g}', 'Theo cấu trúc đề chung TP.HCM', t)


# ---- in ----
class Printer:
    def __init__(self):
        from playwright.sync_api import sync_playwright
        self.pw = sync_playwright().start()
        self.browser = self.pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))
        self.page = self.browser.new_page()
        self.css = CSS % font_url() + TOAN_CSS

    def pdf(self, title, html, cls=''):
        self.page.set_content(f'<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>{title}</title><style>{self.css}</style></head><body class="{cls}">{html}</body></html>')
        self.page.evaluate('() => document.fonts.ready')
        self.page.evaluate(SCRIPT)
        return self.page.pdf(prefer_css_page_size=True, print_background=True)

    def key(self, title, html):
        """A marking guide; slightly tighter when that saves a sheet."""
        count = lambda d: pymupdf.open(stream=d, filetype='pdf').page_count
        data = self.pdf(title, html)
        if count(data) > 1:
            tight = self.pdf(title, html, 'tight')
            data = tight if count(tight) < count(data) else data
        return data

    def close(self):
        self.browser.close()
        self.pw.stop()


def build(printer, p, path, kind):
    g = p['grade']
    title = f'Toán {g} · Đề ôn tập TP.HCM {two(p["no"])}' + (' · Đáp án, thang điểm' if kind == 'giai' else '') + ' · Lemonmath'
    if kind == 'giai':
        data = printer.key(title, key_html(p))
    else:
        pages = 2
        for _ in range(4):
            data = printer.pdf(title, paper_html(p, pages))
            n = pymupdf.open(stream=data, filetype='pdf').page_count
            if n == pages:
                break
            pages = n
    out, _ = stamp_pdf(data, SITE + f'{g}/', own=True)
    with open(path, 'wb') as fh:
        fh.write(out)
    return pymupdf.open(stream=out, filetype='pdf').page_count
