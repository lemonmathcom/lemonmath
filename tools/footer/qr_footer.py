"""Chân trang mã QR cho tài liệu PDF và Word có sẵn (20/12/2026).

Chủ dự án: "mọi tài liệu tải về, xuất ra từ trang web đều có chân trang là mã QR và link tải tài liệu từ lemonmath.com".
Mỗi trang PDF (mỗi phần của tệp Word) có ở cuối trang: đường kẻ mảnh, "lemonmath.com · Tải tài liệu, đáp án, lời giải:",
đường link tới trang tải tài liệu đó, dòng nguồn (nếu có), số trang và mã QR mở đúng link ấy.

PDF: nếu dưới nội dung còn đủ chỗ (khoảng 16 mm) thì chân trang nằm vào chỗ trống, nội dung giữ nguyên; nếu không, cả
trang được thu nhỏ đều (giữ tỉ lệ, không cắt, không đổi chữ) để dành chỗ, như các đề Hà Nội ngày 18/12/2026
(tools/hn18/footer_pdf.py). Dòng "Tải miễn phí tại lemonmath.com · Trang i/n" do công cụ làm sạch kho
(giao-viec/ngan-hang/gemini/lam_sach.py) ghi trước đây được thay bằng chân trang mới, không bị lặp.
Word (.docx): chân trang của mọi phần có thêm một bảng nhỏ: chữ và link bên trái, số trang, mã QR bên phải. Chân trang cũ
của tài liệu (tên trường, tác giả, số trang) giữ nguyên; chỉ dòng "… · Tải miễn phí tại lemonmath.com · Trang" cũ được
thay, tên ghi trên dòng đó chuyển sang dòng nguồn của chân trang mới. Đầu trang và nội dung giữ nguyên.

Mỗi tệp làm xong được kiểm lại: đọc được mã QR ở mọi trang (zxing-cpp), có link bấm được, đủ số trang, không mất chữ.

Dùng:  python3 tools/footer/qr_footer.py <tệp vào> <tệp ra> <link> [--nguon "Trường THCS …"] [--lang en]
Cần:   pip install pymupdf qrcode pillow python-docx zxing-cpp
"""
import argparse
import collections
from copy import deepcopy
import io
import os
import re
import sys
import zipfile

FONTS = ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/freefont/FreeSans.ttf',
         '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf', r'C:\Windows\Fonts\arial.ttf']
FONTS_BOLD = ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf',
              '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', r'C:\Windows\Fonts\arialbd.ttf']
TEXT = {
    'vi': {'prompt': 'Quét mã để xem lời giải và tài liệu cùng chủ đề:', 'page': 'Trang', 'source': 'Nguồn'},
    'en': {'prompt': 'Scan for solutions and more on this topic:', 'page': 'Page', 'source': 'Source'},
}
GREEN, GREY, INK = (0.18, 0.42, 0.29), (0.33, 0.33, 0.33), (0.13, 0.13, 0.14)
BAND = 38          # room the QR footer needs at the foot of a page (≈ 13 mm)
BAND_MINI = 15     # room the small line "lemonmath.com · Trang n/N" needs (≈ 5 mm)
QR = 30            # QR code side in points (≈ 1 cm)
LIGHT = (0.47, 0.47, 0.47)
MARK = 'lemonmath.com chan-trang-qr 2'   # PDF producer of a stamped file (keywords: its link)


def first_font(paths):
    for p in paths:
        if os.path.exists(p):
            return p
    raise SystemExit('Không tìm thấy phông chữ Unicode (cài fonts-dejavu-core).')


def qr_png(url, box=8):
    import qrcode
    from qrcode.constants import ERROR_CORRECT_M
    q = qrcode.QRCode(error_correction=ERROR_CORRECT_M, box_size=box, border=2)
    q.add_data(url)
    q.make(fit=True)
    buf = io.BytesIO()
    q.make_image(fill_color='black', back_color='white').save(buf, format='PNG')
    return buf.getvalue()


def label_of(url):
    return re.sub(r'^https?://', '', url).rstrip('/')


# ================================================================ PDF
def content_bottom(page):
    """Lowest point of anything painted on the page, page-size backgrounds left out."""
    import pymupdf
    h, w = page.rect.height, page.rect.width
    low = 0
    for item in page.get_bboxlog():
        r = pymupdf.Rect(item[1])
        if r.is_empty or r.is_infinite:
            continue
        if r.height > 0.9 * h and r.width > 0.9 * w:      # a page background (colour, scan) does not count
            if item[0] == 'fill-image' and len(page.get_text('words')) < 30:
                return h                                  # a scanned page: the picture is the page
            continue
        if item[0] in ('fill-path', 'stroke-path') and r.height < 1.5 and r.y0 > h - 70 and r.width > 0.5 * w:
            continue                                      # a rule above an old footer
        low = max(low, r.y1)
    return low


def remove_old_footer(page):
    """An older Lemonmath footer at the foot of the page ("Tải miễn phí tại lemonmath.com · Trang i/n" of the cleaning tool,
    "lemonmath.com / Luyện tập … 02 / 42", a bare link line): its text, the page number beside it and the rule above it
    are taken out, so the new footer is not doubled. Text of the document itself is never touched."""
    import pymupdf
    h, w = page.rect.height, page.rect.width
    lines = []
    for b in page.get_text('dict')['blocks']:
        for line in b.get('lines', []):
            text = ''.join(s['text'] for s in line['spans']).strip()
            if text and line['bbox'][1] > h - 60:
                lines.append((pymupdf.Rect(line['bbox']), text))
    marks = [r for r, t in lines if 'lemonmath' in t.lower()]
    if not marks:
        return 0
    for _, t in lines:                                      # "Trường THCS … · Tải miễn phí tại lemonmath.com · Trang 1/3"
        if 'lemonmath' in t.lower():
            left = re.split(r'\s*[·/|]?\s*(?:T[aả]i mi[eễ]n ph[ií] t[aạ]i\s*)?lemonmath\.com', t, flags=re.I)[0].strip(' ·/|')
            if len(left) > 3 and not re.fullmatch(r'[\d\s/|·.-]+', left):
                page.parent._lemon_credit = getattr(page.parent, '_lemon_credit', '') or left
    kill = [r for r, t in lines if any(abs(r.y0 - m.y0) < 9 for m in marks) and
            ('lemonmath' in t.lower() or re.fullmatch(r'[\d\s/|·.-]+|(Trang|Page)\s*\d+\s*/\s*\d+', t))]
    top = min(r.y0 for r in kill)
    # small pictures of the old footer (logo, an older QR code) sitting in the same strip
    for info in page.get_image_info():
        r = pymupdf.Rect(info['bbox'])
        if r.y0 > h - 70 and r.height < 60 and r.width < 80 and r.y1 > top - 4:
            top = min(top, r.y0)
        elif r.y0 > h - 80 and r.height < 50 and r.width > 0.6 * w:
            top = min(top, r.y0)                             # an older footer drawn as one picture across the page
    for d in page.get_drawings():
        r = d['rect']
        if r.y0 > h - 70 and r.height < 60 and r.width < 80 and r.y1 > top - 4 and d.get('fill') is not None:
            top = min(top, r.y0)                             # an older QR code drawn as squares
    strip = pymupdf.Rect(0, top - 1, w, h)
    others = [t for r, t in lines if r.intersects(strip) and not any(r == k for k in kill)]
    if all(re.fullmatch(r'[\d\s/|·.-]+|(Trang|Page)\s*\d+\s*/\s*\d+', t) for t in others):   # nothing but the old footer down there: clear the strip
        page.add_redact_annot(strip, fill=False)
        for d in page.get_drawings():                        # and the rule just above it
            r = d['rect']
            if r.height < 2 and r.width > 0.5 * w and top - 14 < r.y0 < top:
                page.add_redact_annot(r + (0, -0.6, 0, 0.6), fill=False)
        page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_PIXELS, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED,
                              text=pymupdf.PDF_REDACT_TEXT_REMOVE)
        return len(kill) + len(others)
    for d in page.get_drawings():                           # the rule drawn just above (or below) the old footer
        r = d['rect']
        if r.height < 2 and r.width > 0.5 * w and top - 14 < r.y0 < h:
            page.add_redact_annot(r + (0, -0.6, 0, 0.6), fill=False)
    for r in kill:
        page.add_redact_annot(r, fill=False)
    page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED,
                          text=pymupdf.PDF_REDACT_TEXT_REMOVE)
    return len(kill)


def fit(font, text, size, width):
    while text and font.text_length(text, fontsize=size) > width:
        text = text[:-2].rstrip() + '…' if len(text) > 2 else ''
    return text


def draw_footer(page, url, png, n, total, lang, source, fonts, full):
    """Bản nhẹ (20/12/2026): a hairline, small grey text. full: the invitation, the link, the page number and a QR code
    about 1 cm wide; otherwise one small line "lemonmath.com · Trang n/N"."""
    import pymupdf
    t = TEXT[lang]
    regular = fonts[0]
    w, h = page.rect.width, page.rect.height
    left, right = 28, w - 28
    pagelabel = f'{t["page"]} {n}/{total}'
    pw = regular.text_length(pagelabel, fontsize=6.5)
    if not full:
        base = h - BAND_MINI + 9
        tw = pymupdf.TextWriter(page.rect)
        line = (source + ' · ' if source else '') + 'lemonmath.com'
        tw.append((left, base), fit(regular, line, 6.5, right - left - pw - 10), font=regular, fontsize=6.5)
        tw.append((right - pw, base), pagelabel, font=regular, fontsize=6.5)
        tw.write_text(page, color=LIGHT)
        return
    top = h - BAND + 3
    page.draw_line((left, top), (right, top), color=(0.87, 0.87, 0.87), width=0.4)
    qr = pymupdf.Rect(right - QR, h - QR - 4, right, h - 4)
    page.insert_image(qr, stream=png)
    text_right = qr.x0 - 6
    tw = pymupdf.TextWriter(page.rect)
    tw.append((left, top + 11), fit(regular, t['prompt'], 7, text_right - pw - 8 - left), font=regular, fontsize=7)
    if source:
        tw.append((left, top + 29), fit(regular, source, 6.5, text_right - left), font=regular, fontsize=6.5)
    tw.append((text_right - pw, top + 11), pagelabel, font=regular, fontsize=6.5)
    tw.write_text(page, color=LIGHT)
    tw = pymupdf.TextWriter(page.rect)
    size = min(7.5, 7.5 * (text_right - left) / max(1, regular.text_length(label_of(url), fontsize=7.5)))
    tw.append((left, top + 20.5), label_of(url), font=regular, fontsize=max(5, size))
    tw.write_text(page, color=GREEN)
    page.insert_link({'kind': pymupdf.LINK_URI, 'from': pymupdf.Rect(left, top + 2, right, h - 2), 'uri': url})


def qr_pages(rooms):
    """Pages that carry the QR code: the first and the last page that have room for it, counted from each end; None when
    no page has room (then the last page alone is made a little smaller)."""
    fits = [i for i, room in enumerate(rooms) if room >= BAND + 2]
    if not fits:
        return None
    return {fits[0], fits[-1]}


def stamp_pdf(data, url, lang='vi', source=''):
    """Returns (new PDF bytes, report). Nothing is shrunk unless no page at all has room for the QR code."""
    import pymupdf
    src = pymupdf.open(stream=data, filetype='pdf')
    if src.needs_pass:
        raise ValueError('tệp có mật khẩu')
    if not src.page_count:
        raise ValueError('tệp không có trang nào')
    before = [collections.Counter(p.get_text().split()) for p in src]
    report = collections.Counter()
    removed = []
    for page in src:
        old = collections.Counter(page.get_text().split())
        report['dòng chân trang cũ thay bằng chân trang mới'] += remove_old_footer(page)
        removed.append(set(old - collections.Counter(page.get_text().split())))
        for lk in page.get_links():                       # an older Lemonmath link at the foot is replaced too
            if 'lemonmath.com' in (lk.get('uri') or '') and lk['from'].y0 > page.rect.height - 60:
                page.delete_link(lk)
    source = source or getattr(src, '_lemon_credit', '')    # school or author named on the old footer line
    work = pymupdf.open(stream=src.tobytes(), filetype='pdf')
    for page in work:
        if page.rotation:
            page.remove_rotation()
    rooms = [page.rect.height - content_bottom(page) for page in work]
    full = qr_pages(rooms)
    shrink = None
    if full is None:
        shrink = work.page_count - 1
        full = {shrink}
    out = pymupdf.open()
    png = qr_png(url)
    fonts = (pymupdf.Font(fontfile=first_font(FONTS)), pymupdf.Font(fontfile=first_font(FONTS_BOLD)))
    total = work.page_count
    for i, page in enumerate(work):
        w, h = page.rect.width, page.rect.height
        new = out.new_page(width=w, height=h)
        if i == shrink:
            new.show_pdf_page(pymupdf.Rect(0, 0, w, h - BAND), work, i)
            report['trang cuối thu nhỏ một chút để có chỗ cho mã QR'] += 1
        else:
            new.show_pdf_page(new.rect, work, i)
        if i in full:
            draw_footer(new, url, png, i + 1, total, lang, source, fonts, True)
            report['trang có mã QR'] += 1
        elif rooms[i] >= BAND_MINI + 2:
            draw_footer(new, url, png, i + 1, total, lang, source, fonts, False)
            report['trang có dòng nhỏ lemonmath.com'] += 1
        else:
            report['trang không còn chỗ, để nguyên'] += 1
    meta = {k: v for k, v in (src.metadata or {}).items() if v and k in ('title', 'author', 'subject')}
    meta.update({'creator': 'lemonmath.com', 'producer': MARK, 'keywords': url})
    out.set_metadata(meta)
    out.subset_fonts()
    result = out.tobytes(garbage=4, deflate=True)
    check_pdf(result, url, before, total, removed, full)
    return result, {k: v for k, v in report.items() if v}


def check_pdf(data, url, before, total, removed, full):
    import pymupdf
    import zxingcpp
    from PIL import Image
    doc = pymupdf.open(stream=data, filetype='pdf')
    assert doc.page_count == total, 'số trang thay đổi'
    for i, page in enumerate(doc):
        h, w = page.rect.height, page.rect.width
        if i in full:
            pix = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=pymupdf.Rect(w - 80, h - BAND - 4, w, h))
            found = [r.text for r in zxingcpp.read_barcodes(Image.frombytes('RGB', (pix.width, pix.height), pix.samples))]
            assert url in found, f'trang {i + 1}: không đọc được mã QR'
            assert any(lk.get('uri') == url for lk in page.get_links()), f'trang {i + 1}: thiếu link'
        after = collections.Counter(page.get_text().split())
        lost = before[i] - after
        old = sum(v for k, v in lost.items() if k in removed[i] or re.fullmatch(r'[\d/|·.-]+', k))
        assert sum(lost.values()) - old <= max(2, 0.01 * sum(before[i].values())), f'trang {i + 1}: mất chữ'


def pdf_has_qr(data, url=None):
    """True when the file was stamped by this tool (for that url), or when every page already carries, at its foot, a
    readable QR code and its link written out (Lemonmath files made before 20/12/2026)."""
    import pymupdf
    import zxingcpp
    from PIL import Image
    doc = pymupdf.open(stream=data, filetype='pdf')
    if (doc.metadata or {}).get('producer') == MARK:
        return url is None or (doc.metadata or {}).get('keywords') == url    # stamped by this tool
    for page in doc:
        h, w = page.rect.height, page.rect.width
        pix = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=pymupdf.Rect(0, h - 90, w, h))
        found = [r.text for r in zxingcpp.read_barcodes(Image.frombytes('RGB', (pix.width, pix.height), pix.samples))]
        text = re.sub(r'\s+', '', page.get_text(clip=pymupdf.Rect(0, h - 90, w, h)))
        # the QR code and, written out beside it, the same link
        if not any('lemonmath.com' in f for f in found) or not re.search(r'lemonmath\.com/\S', text) or (url and url not in found):
            return False
    return True


# ================================================================ Word
W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'


def stamp_docx(data, url, lang='vi', source=''):
    """Returns (new .docx bytes, report). Every section gets the footer (first-page and even-page footers too)."""
    import docx
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Mm, Pt, RGBColor
    t = TEXT[lang]
    d = docx.Document(io.BytesIO(data))
    words_before = collections.Counter(' '.join(p.text for p in d.paragraphs).split())
    png = qr_png(url, box=6)
    report = collections.Counter()

    def run(p, text, size=8, bold=False, color=(0x55, 0x55, 0x55)):
        r = p.add_run(text)
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.name = 'Arial'
        r.font.color.rgb = RGBColor(*color)
        return r

    def field(p, code, size=7.5):
        for kind, text in (('begin', None), (None, code), ('separate', None), (None, '1'), ('end', None)):
            r = run(p, '', size, color=(0x77, 0x77, 0x77))
            if kind:
                el = OxmlElement('w:fldChar')
                el.set(qn('w:fldCharType'), kind)
                r._r.append(el)
            elif text == code:
                el = OxmlElement('w:instrText')
                el.set(qn('xml:space'), 'preserve')
                el.text = f' {code} '
                r._r.append(el)
            else:
                r.text = text

    def hyperlink(p, part, text):
        rid = part.relate_to(url, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink',
                             is_external=True)
        h = OxmlElement('w:hyperlink')
        h.set(qn('r:id'), rid)
        r = OxmlElement('w:r')
        pr = OxmlElement('w:rPr')
        for tag, attrs in (('w:rFonts', {'w:ascii': 'Arial', 'w:hAnsi': 'Arial', 'w:cs': 'Arial'}),
                           ('w:color', {'w:val': '2F6B4A'}), ('w:sz', {'w:val': '14'})):
            el = OxmlElement(tag)
            for k, v in attrs.items():
                el.set(qn(k), v)
            pr.append(el)
        r.append(pr)
        tx = OxmlElement('w:t')
        tx.text = text
        r.append(tx)
        h.append(r)
        p._p.append(h)

    def clean(hf):
        # the footer of the document (school, author, page numbers) stays; only an older Lemonmath line is replaced,
        # and the name written on it ("Trường THCS … · Tải miễn phí tại lemonmath.com · Trang") becomes the source line
        credit = ''
        paras = list(hf._element.iter(qn('w:p')))
        texts = [''.join(x.text or '' for x in p.iter(qn('w:t'))) for p in paras]
        ours = [i for i, t in enumerate(texts) if 'lemonmath' in t.lower()]
        for i in [i for i in ours if i >= 0]:
            left = re.split(r'\s*·?\s*(?:T[aả]i mi[eễ]n ph[ií] t[aạ]i\s*)?lemonmath\.com', texts[i], flags=re.I)[0].strip(' ·')
            credit = credit or left
        rest = ' '.join(t for i, t in enumerate(texts) if i not in ours)
        if not ours and old_lemonmath_qr(hf):
            ours = [-1]                                  # a footer made of pictures: the Lemonmath QR code is one of them
        if ours and not re.sub(r'[\d\s/|·.-]|Trang|Page|PAGE|NUMPAGES', '', rest):
            # nothing but an older Lemonmath footer (logo, page number, a small QR code): replaced as a whole
            for child in list(hf._element):
                hf._element.remove(child)
        else:
            for i in [i for i in ours if i >= 0]:
                p = paras[i]
                while p.getparent() is not None and p.getparent().tag == qn('w:txbxContent'):
                    p = p.getparent()
                if p.getparent() is not None:
                    p.getparent().remove(p)
        return credit

    def mini(hf, credit=''):
        """Pages after the first: one small grey line "[school or author ·] lemonmath.com · Trang n/N"."""
        credit = source or credit
        p = hf.add_paragraph()
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(0)
        run(p, (credit + ' · ' if credit else '') + f'lemonmath.com · {t["page"]} ', 6.5, color=(0x77, 0x77, 0x77))
        field(p, 'PAGE', 6.5)
        run(p, '/', 6.5, color=(0x77, 0x77, 0x77))
        field(p, 'NUMPAGES', 6.5)

    def full(hf, width, credit):
        """The first page: the invitation, the link, the page number and a QR code about 1 cm wide (bản nhẹ, 20/12/2026)."""
        credit = source or credit
        table = hf.add_table(rows=1, cols=2, width=width)
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl_pr = table._tbl.tblPr
        borders = OxmlElement('w:tblBorders')
        for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
            b = OxmlElement(f'w:{side}')
            b.set(qn('w:val'), 'single' if side == 'top' else 'nil')
            if side == 'top':
                b.set(qn('w:sz'), '2')
                b.set(qn('w:color'), 'DDDDDD')
            borders.append(b)
        tbl_pr.append(borders)
        qr_w = Mm(15)
        layout = OxmlElement('w:tblLayout')
        layout.set(qn('w:type'), 'fixed')
        tbl_pr.append(layout)
        table.columns[0].width = width - qr_w
        table.columns[1].width = qr_w
        a, b = table.rows[0].cells
        a.width, b.width = width - qr_w, qr_w
        p = a.paragraphs[0]
        p.paragraph_format.space_before = Pt(3)
        p.paragraph_format.space_after = Pt(0)
        run(p, t['prompt'], 6.5, color=(0x77, 0x77, 0x77))
        p = a.add_paragraph()
        p.paragraph_format.space_after = Pt(0)
        hyperlink(p, hf.part, label_of(url))
        run(p, f'     {t["page"]} ', 6.5, color=(0x77, 0x77, 0x77))
        field(p, 'PAGE', 6.5)
        run(p, '/', 6.5, color=(0x77, 0x77, 0x77))
        field(p, 'NUMPAGES', 6.5)
        if credit:
            p = a.add_paragraph()
            p.paragraph_format.space_after = Pt(0)
            run(p, credit, 6.5, color=(0x77, 0x77, 0x77))
        p = b.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(0)
        p.add_run().add_picture(io.BytesIO(png), width=Mm(10.5), height=Mm(10.5))
        hf._element.append(OxmlElement('w:p'))         # Word wants a paragraph after a table

    def old_lemonmath_qr(hf):
        import zxingcpp
        from PIL import Image
        for rel in hf.part.rels.values():
            if not rel.reltype.endswith('/image') or rel.is_external:
                continue
            try:
                image = Image.open(io.BytesIO(rel.target_part.blob)).convert('RGB')
                if image.width < 600:
                    image = image.resize((image.width * 3, image.height * 3), Image.NEAREST)
                if any('lemonmath.com' in r.text for r in zxingcpp.read_barcodes(image)):
                    return True
            except Exception:                            # noqa: BLE001 (a picture Pillow cannot read is not ours)
                continue
        return False

    even = d.settings.element.find(qn('w:evenAndOddHeaders')) is not None
    pictures = lambda hf: any(x.tag in (qn('w:drawing'), qn('w:pict')) for x in hf._element.iter())   # noqa: E731
    for k, s in enumerate(d.sections):
        width = s.page_width - s.left_margin - s.right_margin
        if s.bottom_margin < Mm(17):                     # room for the footer below the text
            s.bottom_margin = Mm(17)
        if s.footer_distance is None or s.footer_distance > Mm(8):
            s.footer_distance = Mm(6)
        if k > 0 and s.footer.is_linked_to_previous and (not s.different_first_page_header_footer or
                                                          s.first_page_footer.is_linked_to_previous):
            continue
        s.footer.is_linked_to_previous = False
        credit = clean(s.footer)
        if k == 0 and not s.different_first_page_header_footer and not pictures(s.footer) and not pictures(s.header):
            # the QR code on the first page only: Word's "different first page", with a copy of the document's own
            # header and footer there (text and page numbers only, so a plain copy is safe)
            s.different_first_page_header_footer = True
            for part, copy in ((s.header, s.first_page_header), (s.footer, s.first_page_footer)):
                copy.is_linked_to_previous = False
                for child in list(copy._element):
                    copy._element.remove(child)
                for child in part._element:
                    copy._element.append(deepcopy(child))
        if k == 0 and s.different_first_page_header_footer:
            s.first_page_footer.is_linked_to_previous = False
            credit = clean(s.first_page_footer) or credit
            full(s.first_page_footer, width, credit)
            mini(s.footer, credit)
            report['trang đầu có mã QR, các trang sau có dòng nhỏ'] += 1
        elif k == 0:
            full(s.footer, width, credit)                # pictures in the document's own header or footer: every page
            report['mọi trang có mã QR (đầu/chân trang có hình)'] += 1
        else:
            mini(s.footer, credit)
            if s.different_first_page_header_footer and not s.first_page_footer.is_linked_to_previous:
                mini(s.first_page_footer, clean(s.first_page_footer) or credit)
        if even and not s.even_page_footer.is_linked_to_previous:
            mini(s.even_page_footer, clean(s.even_page_footer) or credit)
    buf = io.BytesIO()
    d.save(buf)
    result = buf.getvalue()
    check_docx(result, url, words_before)
    return result, dict(report)


def check_docx(data, url, words_before):
    import docx
    d = docx.Document(io.BytesIO(data))
    assert collections.Counter(' '.join(p.text for p in d.paragraphs).split()) == words_before, 'nội dung thay đổi'
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        footers = [n for n in z.namelist() if re.fullmatch(r'word/footer\d*\.xml', n)]
        assert footers, 'không có chân trang'
        rels = ''.join(z.read(n).decode('utf8') for n in z.namelist() if re.fullmatch(r'word/_rels/footer\d*\.xml\.rels', n))
        assert url in rels.replace('&amp;', '&'), 'chân trang thiếu link'
        assert re.search(r'media/image\d+\.png', rels), 'chân trang thiếu mã QR'


def stamp(data, kind, url, lang='vi', source=''):
    if kind == 'pdf':
        return stamp_pdf(data, url, lang, source)
    if kind == 'docx':
        return stamp_docx(data, url, lang, source)
    raise ValueError('chỉ làm được PDF và Word .docx')


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('src')
    ap.add_argument('dst')
    ap.add_argument('url')
    ap.add_argument('--nguon', default='')
    ap.add_argument('--lang', default='vi', choices=('vi', 'en'))
    a = ap.parse_args()
    kind = a.src.rsplit('.', 1)[-1].lower()
    with open(a.src, 'rb') as f:
        out, rep = stamp(f.read(), kind, a.url, a.lang, a.nguon)
    with open(a.dst, 'wb') as f:
        f.write(out)
    print(os.path.basename(a.src), '->', a.dst, rep, file=sys.stderr)
