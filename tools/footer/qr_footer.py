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
    'vi': {'prompt': 'Lời giải và tài liệu cùng chủ đề:', 'page': 'Trang', 'source': 'Nguồn', 'own': 'Biên soạn bởi Lemonmath'},
    'en': {'prompt': 'Solutions and more on this topic:', 'page': 'Page', 'source': 'Source', 'own': 'Prepared by Lemonmath'},
}
GREEN, GREY, INK = (0.18, 0.42, 0.29), (0.33, 0.33, 0.33), (0.13, 0.13, 0.14)
BAND = 30          # room the QR footer needs at the foot of a page (≈ 10.5 mm; 21/12/2026: as compact as it reads)
BAND_MINI = 19     # room the small lemon logo needs on the other pages (≈ 6.5 mm)
LOGO = 14          # lemon logo side in points (≈ 5 mm)
QR = 25            # QR code side in points (≈ 9 mm)
LIGHT = (0.47, 0.47, 0.47)
# đề, tài liệu gốc trên kho (21/12/2026, chủ dự án: "nhẹ màu và đỡ thấy phiền nhất có thể"): paler text, link and QR code
# 22/12/2026, chủ dự án chọn "đậm thêm một chút" để in máy kém vẫn đọc được (vẫn nhạt hơn chân trang trên trang)
SOFT_TEXT, SOFT_LINK, SOFT_QR = (0.52, 0.52, 0.52), (0.31, 0.54, 0.41), '#6b6b6b'
MARK = 'lemonmath.com chan-trang-qr 9'   # PDF producer of a stamped file (keywords: its link)
# 22/12/2026, chủ dự án: "tất cả các phiếu, chuyên đề, cẩm nang… tài liệu biên soạn bởi lemonmath đều có chân trang…",
# "áp dụng tại mọi trang của tài liệu biên soạn bởi trang": own=True puts the invitation with the link, "Biên soạn bởi
# Lemonmath", the page number and the QR code on every page. Never for a school's or another author's paper.
MARK_OWN = 'lemonmath.com chan-trang-qr 7 bien soan'


def first_font(paths):
    for p in paths:
        if os.path.exists(p):
            return p
    raise SystemExit('Không tìm thấy phông chữ Unicode (cài fonts-dejavu-core).')


def qr_png(url, box=8, fill='black'):
    import qrcode
    from qrcode.constants import ERROR_CORRECT_M
    q = qrcode.QRCode(error_correction=ERROR_CORRECT_M, box_size=box, border=2)
    q.add_data(url)
    q.make(fit=True)
    buf = io.BytesIO()
    q.make_image(fill_color=fill, back_color='white').save(buf, format='PNG')
    return buf.getvalue()


def label_of(url):
    return re.sub(r'^https?://', '', url).rstrip('/')


# ================================================================ PDF
OWN_LINK = re.compile(r'https?://(?:www\.)?lemonmath\.com/d/[A-Za-z0-9]{4,12}/?')


def credit_of(text):
    """The school, author or note written before "lemonmath.com" on an older Lemonmath footer line ('' if none):
    "Nguồn: Trường THCS … · Chuẩn hoá, đáp án và lời giải: lemonmath.com" gives "Nguồn: Trường THCS …"."""
    left = re.split(r'\s*[·/|]?\s*(?:T[aả]i mi[eễ]n ph[ií] t[aạ]i\s*)?(?:https?://)?(?:www\.)?lemonmath\.com', text, flags=re.I)[0]
    left = left.strip(' ·/|')
    left = re.sub(r'\s*·[^·]*:$', '', left).strip(' ·/|')     # "… · Chuẩn hoá, đáp án và lời giải:"
    if len(left) <= 3 or left.endswith(':') or re.fullmatch(r'[\d\s/|·.-]+', left):
        return ''
    return left


def tidy_credit(text):
    """22/12/2026, chủ dự án: bỏ đoạn "không phải đề chính thức...", chỉ cần "Biên soạn bởi Lemonmath"."""
    if re.search(r'Lemonmath biên soạn|không phải đề chính thức', text or '', re.I):
        return 'Biên soạn bởi Lemonmath'
    return text


def better_credit(old, new):
    """Keep the first credit found, but a "Nguồn: …" line wins over anything else."""
    if new and (not old or (new.lower().startswith('nguồn') and not old.lower().startswith('nguồn'))):
        return new
    return old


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


OLD_NUMBER = r'[\d\s/|·.-]+|(Trang|Page)\s*\d+\s*/\s*\d+'
# lines of the footers Lemonmath printed on its own documents before 22/12/2026 (own=True only)
OLD_OWN = OLD_NUMBER + (r'|(Trang|Page)\s*\d+(\s*\|\s*\d*)?|(Trang|Page)\s*\d+\s*/\s*\d+\s*[–-]\s*(Mã đề|Test code)\s*\w+|Step by step'
                        r'|Học với lòng hăng say và niềm phấn khởi|Study with passion and excitement|ĐÁP ÁN VÀ LỜI GIẢI|\w')


def grey_rows(page, clip, zoom=2):
    """The rows of a strip of the page as grey values (one bytes object per pixel row)."""
    import pymupdf
    pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), clip=clip, colorspace=pymupdf.csGRAY)
    return [pix.samples[i * pix.stride:i * pix.stride + pix.width] for i in range(pix.height)]


def drawn_rule_above(page, top):
    """On a page that is one picture, the rule of the old footer is part of the picture: a thin line across the page with
    nothing between it and the footer text. Returns the height from which the strip can be cleared."""
    import pymupdf
    rows = grey_rows(page, pymupdf.Rect(0, top - 40, page.rect.width, top - 1))
    dark = [sum(v < 240 for v in row) / max(1, len(row)) for row in rows]
    for i in range(len(rows) - 1, -1, -1):
        if dark[i] > 0.6:
            first = i
            while first and dark[first - 1] > 0.6:
                first -= 1
            return top - 40 + first / 2 - 2 if i - first < 5 else top
        if dark[i] > 0:
            return top                                       # text or a figure first: leave everything above the footer
    return top


def drawn_bottom(page):
    """Lowest painted row of a page that is one picture."""
    rows = grey_rows(page, page.rect)
    for i in range(len(rows) - 1, -1, -1):
        if any(v < 235 for v in rows[i]):
            return (i + 1) / 2
    return 0


def remove_old_footer(page, own=False):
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
    number = OLD_OWN if own else OLD_NUMBER
    if own:                                                 # the test code printed beside the old page number stays
        code = [m.group(1) for _, t in lines for m in [re.search(r'((?:Mã đề|Test code)\s*\w+)\s*$', t)] if m]
        if code:
            page.parent._lemon_code = code[0]
    for _, t in lines:                                      # "Trường THCS … · Tải miễn phí tại lemonmath.com · Trang 1/3"
        m = re.search(r'lemonmath\.com/d/[A-Za-z0-9]{4,12}\b', t)
        if m and not getattr(page.parent, '_lemon_link', ''):
            page.parent._lemon_link = 'https://' + m.group(0)
        if 'lemonmath' in t.lower():
            page.parent._lemon_credit = better_credit(getattr(page.parent, '_lemon_credit', ''), credit_of(t))
    kill = [r for r, t in lines if any(abs(r.y0 - m.y0) < (24 if own else 9) for m in marks) and
            ('lemonmath' in t.lower() or re.fullmatch(number, t))]
    top = min(r.y0 for r in kill)
    # small pictures of the old footer (logo, an older QR code) sitting in the same strip
    for info in page.get_image_info():
        r = pymupdf.Rect(info['bbox'])
        if r.y0 > h - 70 and r.height < 60 and r.width < 80 and r.y1 > top - 4:
            top = min(top, r.y0)
        elif r.y0 > h - 80 and r.height < 50 and r.width > 0.6 * w:
            top = min(top, r.y0)                             # an older footer drawn as one picture across the page
    squares = [d['rect'] for d in page.get_drawings() if d.get('fill') is not None and d['rect'].y0 > h - 70 and
               d['rect'].height < 60 and d['rect'].width < 80]
    for r in sorted(squares, key=lambda r: -r.y0):           # an older QR code drawn as squares, from its lowest row up
        if r.y1 > top - 4:                                   # (22/12/2026: its top row used to stay on the page)
            top = min(top, r.y0)
    if own:
        top = drawn_rule_above(page, top)
    strip = pymupdf.Rect(0, top - 1, w, h)
    others = [t for r, t in lines if r.intersects(strip) and not any(r == k for k in kill)]
    if all(re.fullmatch(number, t) for t in others):   # nothing but the old footer down there: clear the strip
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


def own_note(lang, credit=''):
    """"Biên soạn bởi Lemonmath". A sheet Lemonmath put together from questions of several schools, each named beside its
    question, keeps saying so. A document of one school or author raises: it is not ours to sign."""
    note = TEXT[lang]['own']
    if re.search(r'ghi cạnh từng câu', credit):
        return note + ' · Nguồn câu hỏi ghi cạnh từng câu'
    if re.match(r'(Nguồn|Source)\s*:', credit):
        raise ValueError('chân trang cũ ghi "' + credit[:80] + '": không phải tài liệu Lemonmath biên soạn')
    return note


def draw_own_footer(page, url, png, n, total, note, lang, fonts, code=''):
    """The footer of a document Lemonmath wrote, on every page (22/12/2026, the owner's picture): a hairline; "Lời giải và
    tài liệu cùng chủ đề: <link>" over "Biên soạn bởi Lemonmath"; the page number and the QR code on the right."""
    import pymupdf
    t, font = TEXT[lang], fonts[0]
    w, h = page.rect.width, page.rect.height
    left, right = 28, w - 28
    top = h - BAND + 2
    page.draw_line((left, top), (right, top), color=(0.87, 0.87, 0.87), width=0.4)
    qr = pymupdf.Rect(right - QR, h - QR - 2, right, h - 2)
    page.insert_image(qr, stream=png)
    number = f'{n}/{total}' + (f' · {code}' if code else '')
    text_right = qr.x0 - 6 - font.text_length(number, fontsize=6.5)
    prompt = t['prompt'] + ' '
    pw = font.text_length(prompt, fontsize=6.5)
    size = min(6.5, 6.5 * (text_right - 8 - left - pw) / max(1, font.text_length(label_of(url), fontsize=6.5)))
    tw = pymupdf.TextWriter(page.rect)
    tw.append((left, top + 11.5), prompt, font=font, fontsize=6.5)
    tw.append((left, top + 20), note, font=font, fontsize=6.5)
    tw.append((text_right, top + 16), number, font=font, fontsize=6.5)
    tw.write_text(page, color=LIGHT)
    tw = pymupdf.TextWriter(page.rect)
    tw.append((left + pw, top + 11.5), label_of(url), font=font, fontsize=size)
    tw.write_text(page, color=GREEN)
    page.insert_link({'kind': pymupdf.LINK_URI, 'from': pymupdf.Rect(left, top + 2, right, h - 1), 'uri': url})


def draw_footer(page, url, png, n, total, lang, source, fonts, full, soft=False):
    """Bản nhẹ (21/12/2026). full (the last page): a hairline, small grey text, the link and a QR code about 1 cm wide;
    (one short line, 21/12/2026: "đơn giản gọn nhẹ nhất có thể"); every other page: only the small yellow lemon logo in the corner (and, beside it in small grey, the source or the note
    that stood on the old footer, such as a school's name or "Biên soạn bởi Lemonmath")."""
    import pymupdf
    t = TEXT[lang]
    regular = fonts[0]
    w, h = page.rect.width, page.rect.height
    left, right = 28, w - 28
    # 22/12/2026, chủ dự án: "cuối trang mỗi tài liệu xuất ra đều có đánh số trang cạnh mã QR, gọn nhẹ": the site's own
    # files (not soft) get a small "Trang n/N" in the bottom right corner, beside the QR code on the last page
    label = '' if soft or not total else f'{n}/{total}'   # 22/12/2026: no word "Trang" before the number
    lw = regular.text_length(label, fontsize=6.5) if label else 0
    if not full:
        if label:
            tw = pymupdf.TextWriter(page.rect)
            tw.append((right - lw, h - 4 - LOGO / 2 + 2.3), label, font=regular, fontsize=6.5)
            tw.write_text(page, color=LIGHT)
        page.show_pdf_page(pymupdf.Rect(left, h - LOGO - 4, left + LOGO, h - 4), lemon_logo(), 0)
        page.insert_link({'kind': pymupdf.LINK_URI, 'from': pymupdf.Rect(left, h - LOGO - 4, left + LOGO, h - 4), 'uri': url})
        if source:
            tw = pymupdf.TextWriter(page.rect)
            tw.append((left + LOGO + 6, h - 4 - LOGO / 2 + 2.3), fit(regular, source, 6.5, right - lw - 10 - left - LOGO - 6), font=regular, fontsize=6.5)
            tw.write_text(page, color=LIGHT)
        return
    top = h - BAND + 2
    if not soft:                                       # soft (library originals): no rule at all
        page.draw_line((left, top), (right, top), color=(0.87, 0.87, 0.87), width=0.4)
    qr = pymupdf.Rect(right - QR, h - QR - 3, right, h - 3)
    page.insert_image(qr, stream=png)
    text_right = qr.x0 - 6
    tw = pymupdf.TextWriter(page.rect)
    if label:
        tw.append((text_right - lw, h - 3 - QR / 2 + 2.3), label, font=regular, fontsize=6.5)
        text_right -= lw + 10
    prompt = t['prompt'] + ' '
    pw = regular.text_length(prompt, fontsize=6.5)
    tw.append((left, top + 11), fit(regular, prompt, 6.5, text_right - left), font=regular, fontsize=6.5)
    room = text_right - left - pw
    size = min(6.5, 6.5 * room / max(1, regular.text_length(label_of(url), fontsize=6.5)))
    if source and size >= 5:
        tw.append((left, top + 20), fit(regular, source, 6, text_right - left), font=regular, fontsize=6)
    tw.write_text(page, color=SOFT_TEXT if soft else LIGHT)
    tw = pymupdf.TextWriter(page.rect)
    if size >= 5:                                     # the link on the same line, after the invitation
        tw.append((left + pw, top + 11), label_of(url), font=regular, fontsize=size)
    else:
        tw.append((left, top + 20), fit(regular, label_of(url), 6.5, text_right - left), font=regular, fontsize=6.5)
    tw.write_text(page, color=SOFT_LINK if soft else GREEN)
    page.insert_link({'kind': pymupdf.LINK_URI, 'from': pymupdf.Rect(left, top + 2, right, h - 2), 'uri': url})


_LOGO = []


def lemon_logo():
    """The yellow lemon (tools/footer/lemon.svg) as a one-page PDF, made once."""
    import pymupdf
    if not _LOGO:
        svg = pymupdf.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lemon.svg'))
        _LOGO.append(pymupdf.open('pdf', svg.convert_to_pdf()))
    return _LOGO[0]


def qr_pages(rooms):
    """The page that carries the QR code: the last page; None when it has no room (then it is made a little smaller)."""
    return {len(rooms) - 1} if rooms and rooms[-1] >= BAND + 2 else None


def stamp_pdf(data, url, lang='vi', source='', logo=True, own=False):
    """Returns (new PDF bytes, report). Nothing is shrunk unless the last page has no room for the QR code. When the old
    Lemonmath footer linked to the file itself (lemonmath.com/d/…), that link is kept for the QR code. logo=False (original
    papers on the library, 21/12/2026: "chỉ gắn chân trang nhẹ, gọn ở trang cuối"): the other pages get nothing at all.
    own=True (documents Lemonmath wrote, 22/12/2026): the whole footer on every page; a file whose old footer names a source
    ("Nguồn: Trường …") is refused, it is not ours to sign."""
    import pymupdf
    given = url
    src = pymupdf.open(stream=data, filetype='pdf')
    if src.needs_pass:
        raise ValueError('tệp có mật khẩu')
    if not src.page_count:
        raise ValueError('tệp không có trang nào')
    before = [collections.Counter(p.get_text().split()) for p in src]
    report = collections.Counter()
    removed = []
    file_link = ''
    for page in src:
        old = collections.Counter(page.get_text().split())
        report['dòng chân trang cũ thay bằng chân trang mới'] += remove_old_footer(page, own)
        removed.append(set(old - collections.Counter(page.get_text().split())))
        for lk in page.get_links():                       # an older Lemonmath link at the foot is replaced too
            if 'lemonmath.com' in (lk.get('uri') or '') and lk['from'].y0 > page.rect.height - 60:
                if not file_link and OWN_LINK.fullmatch(lk['uri']):
                    file_link = lk['uri']                       # the old footer's link to this very file (lemonmath.com/d/…)
                page.delete_link(lk)
    source = tidy_credit(source or getattr(src, '_lemon_credit', ''))   # school or author named on the old footer line
    note = own_note(lang, source) if own else ''
    url = file_link or getattr(src, '_lemon_link', '') or url                                        # a link to the file itself beats a link to its page
    work = pymupdf.open(stream=src.tobytes(), filetype='pdf')
    if any(page.first_annot or page.first_widget for page in work):
        work.bake()                                         # comments, stamps and form fields become part of the page (23/12/2026)
    for page in work:
        if page.rotation:
            page.remove_rotation()
    rooms = [page.rect.height - content_bottom(page) for page in work]
    if own:                                                 # a page that is one picture: look where the picture ends
        rooms = [room if room > 0 else page.rect.height - drawn_bottom(page) for room, page in zip(rooms, work)]
    full = qr_pages(rooms)
    shrink = None
    if full is None:
        shrink = work.page_count - 1
        full = {shrink}
    if own:
        full = set(range(work.page_count))
        shrink = {i for i in full if rooms[i] < BAND + 2}
    out = pymupdf.open()
    png = qr_png(url, fill='black' if logo or own else SOFT_QR)
    fonts = (pymupdf.Font(fontfile=first_font(FONTS)), pymupdf.Font(fontfile=first_font(FONTS_BOLD)))
    total = work.page_count
    for i, page in enumerate(work):
        w, h = page.rect.width, page.rect.height
        new = out.new_page(width=w, height=h)
        if i == shrink or own and i in shrink:
            new.show_pdf_page(pymupdf.Rect(0, 0, w, h - BAND), work, i)
            report['trang thu nhỏ một chút để có chỗ cho chân trang' if own else 'trang cuối thu nhỏ một chút để có chỗ cho mã QR'] += 1
        else:
            new.show_pdf_page(new.rect, work, i)
        if own:
            draw_own_footer(new, url, png, i + 1, total, note, lang, fonts, getattr(src, '_lemon_code', ''))
            report['trang có chân trang "Biên soạn bởi Lemonmath"'] += 1
        elif i in full:
            draw_footer(new, url, png, i + 1, total, lang, source, fonts, True, soft=not logo)
            report['trang có mã QR'] += 1
        elif not logo:
            report['trang khác để nguyên'] += 1
        elif rooms[i] >= BAND_MINI + 2:
            draw_footer(new, url, png, i + 1, total, lang, source, fonts, False)
            report['trang chỉ có logo quả chanh'] += 1
        else:
            report['trang không còn chỗ, để nguyên'] += 1
    meta = {k: v for k, v in (src.metadata or {}).items() if v and k in ('title', 'author', 'subject')}
    meta.update({'creator': 'lemonmath.com', 'producer': MARK_OWN if own else MARK, 'keywords': url})
    out.set_metadata(meta)
    kept = keep_links(work, out, {i for i in range(total) if i == shrink or own and i in shrink})
    if src.get_toc():
        copy_toc(src, out)
    out.subset_fonts()
    result = out.tobytes(garbage=4, deflate=True)
    check_pdf(result, url, before, total, removed, full)
    done = pymupdf.open(stream=result, filetype='pdf')
    assert len(done.get_toc()) == len(src.get_toc()), 'mất dấu trang (bookmark)'
    assert sum(len(p.get_links()) for p in done) >= kept, 'mất link trong tệp'
    report = {k: v for k, v in report.items() if v}
    if url != given:
        report['link của chính tệp (từ chân trang cũ)'] = url
    return result, report


def keep_links(work, out, smaller):
    """The links of the document itself (contents page, web addresses): show_pdf_page copies only what is drawn (23/12/2026)."""
    import pymupdf
    n = 0
    for i, page in enumerate(work):
        w, h = page.rect.width, page.rect.height
        scale = (h - BAND) / h if i in smaller else 1
        for lk in page.get_links():
            if lk['kind'] not in (pymupdf.LINK_GOTO, pymupdf.LINK_URI) or lk['kind'] == pymupdf.LINK_GOTO and not 0 <= lk['page'] < len(out):
                continue
            r = lk['from'] * pymupdf.Matrix(scale, 0, 0, scale, w * (1 - scale) / 2, 0)
            new = {'kind': lk['kind'], 'from': r}
            new.update({'page': lk['page'], 'to': lk.get('to') or pymupdf.Point(0, 0), 'zoom': 0} if lk['kind'] == pymupdf.LINK_GOTO else {'uri': lk['uri']})
            out[i].insert_link(new)
            n += 1
    return n


def copy_toc(src, out):
    toc, level = [], 0
    for lv, title, page in src.get_toc():
        level = min(max(lv, 1), level + 1)                  # a broken outline (a level skipped) is mended, not dropped
        toc.append([level, title, page if 1 <= page <= len(out) else -1])
    out.set_toc(toc)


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


def pdf_has_qr(data, url=None, own=False):
    """True when the file already carries this tool's current footer (for that url). Older Lemonmath footers (a QR code
    on every page, made before 21/12/2026) are not: they are taken off and the light footer is put in their place."""
    import pymupdf
    meta = pymupdf.open(stream=data, filetype='pdf').metadata or {}
    return meta.get('producer') == (MARK_OWN if own else MARK) and (url is None or meta.get('keywords') == url)


# ================================================================ Word
W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'


def stamp_docx(data, url, lang='vi', source='', end=False, own=False):
    """Returns (new .docx bytes, report). Every section gets the footer (first-page and even-page footers too).
    end=True (original papers on the library, 21/12/2026): the light footer once, after the last line of the document,
    and nothing in the page footers (an older Lemonmath footer line there is still taken off).
    own=True (documents Lemonmath wrote, 22/12/2026): "Biên soạn bởi Lemonmath" and the page number on every page."""
    import docx
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Mm, Pt, RGBColor
    t = TEXT[lang]
    d = docx.Document(io.BytesIO(data))
    words_before = collections.Counter(' '.join(p.text for p in d.paragraphs).split())
    png = qr_png(url, box=6, fill=SOFT_QR if end else 'black')
    grey = (0x85, 0x85, 0x85) if end else (0x77, 0x77, 0x77)     # soft colours for library originals (end)
    green = '4F8A68' if end else '2F6B4A'
    report = collections.Counter()
    exam_code = ''

    def run(p, text, size=8, bold=False, color=(0x55, 0x55, 0x55)):
        r = p.add_run(text)
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.name = 'Arial'
        r.font.color.rgb = RGBColor(*color)
        return r

    def hyperlink(p, part, text):
        rid = part.relate_to(url, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink',
                             is_external=True)
        h = OxmlElement('w:hyperlink')
        h.set(qn('r:id'), rid)
        r = OxmlElement('w:r')
        pr = OxmlElement('w:rPr')
        for tag, attrs in (('w:rFonts', {'w:ascii': 'Arial', 'w:hAnsi': 'Arial', 'w:cs': 'Arial'}),
                           ('w:color', {'w:val': green}), ('w:sz', {'w:val': '14'})):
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
        nonlocal exam_code
        credit = ''
        paras = list(hf._element.iter(qn('w:p')))
        texts = [''.join(x.text or '' for x in p.iter(qn('w:t'))) for p in paras]
        ours = [i for i, t in enumerate(texts) if 'lemonmath' in t.lower()]
        for i in [i for i in ours if i >= 0]:
            credit = better_credit(credit, credit_of(texts[i]))
        if own and not credit:                           # a footer of ours: replaced as a whole, its test code kept
            code = re.search(r'(?:Mã đề(?: thi)?|Test code)\s*\w+', ' '.join(texts))
            exam_code = code.group(0) if code else exam_code
            for child in list(hf._element):
                hf._element.remove(child)
            return ''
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

    def clickable(r, part):
        """A picture in run r opens the link when clicked (Word: a:hlinkClick on its docPr)."""
        rid = part.relate_to(url, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink',
                             is_external=True)
        for doc_pr in r._r.iter(qn('wp:docPr')):
            click = OxmlElement('a:hlinkClick')
            click.set(qn('r:id'), rid)
            doc_pr.append(click)

    def full(hf, width, credit, body=False):
        """Every page: the invitation, the link and a QR code about 1 cm wide (bản nhẹ, 21/12/2026). body: once, after
        the last line of the document."""
        credit = own_note(lang, source or credit) if own else tidy_credit(source or credit)
        table = d.add_table(rows=1, cols=3 if own else 2) if body else hf.add_table(rows=1, cols=3 if own else 2, width=width)
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl_pr = table._tbl.tblPr
        borders = OxmlElement('w:tblBorders')
        for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
            b = OxmlElement(f'w:{side}')
            b.set(qn('w:val'), 'single' if side == 'top' and not end else 'nil')
            if side == 'top' and not end:
                b.set(qn('w:sz'), '2')
                b.set(qn('w:color'), 'DDDDDD')
            borders.append(b)
        tbl_pr.append(borders)
        qr_w = Mm(13)
        layout = OxmlElement('w:tblLayout')
        layout.set(qn('w:type'), 'fixed')
        tbl_pr.append(layout)
        widths = [width - qr_w - Mm(24), Mm(24), qr_w] if own else [width - qr_w, qr_w]
        for column, cell, size in zip(table.columns, table.rows[0].cells, widths):
            column.width = cell.width = size
        a, b = table.rows[0].cells[0], table.rows[0].cells[-1]
        if own:                                          # "2/5" beside the QR code
            p = table.rows[0].cells[1].paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            p.paragraph_format.space_before = Pt(4 if exam_code else 8)
            p.paragraph_format.space_after = Pt(0)
            for name in ('PAGE', '/', 'NUMPAGES'):
                r = run(p, name if name == '/' else '1', 6.5, color=grey)
                if name != '/':
                    fld = OxmlElement('w:fldSimple')
                    fld.set(qn('w:instr'), name)
                    r._r.addprevious(fld)
                    fld.append(r._r)
            if exam_code:
                p = table.rows[0].cells[1].add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
                p.paragraph_format.space_after = Pt(0)
                run(p, exam_code, 6.5, color=grey)
        p = a.paragraphs[0]
        p.paragraph_format.space_before = Pt(3)
        p.paragraph_format.space_after = Pt(0)
        run(p, t['prompt'] + ' ', 6.5, color=grey)
        hyperlink(p, d.part if body else hf.part, label_of(url))
        if credit:
            p = a.add_paragraph()
            p.paragraph_format.space_after = Pt(0)
            run(p, credit, 6.5, color=grey)
        p = b.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run()
        r.add_picture(io.BytesIO(png), width=Mm(9), height=Mm(9))
        clickable(r, d.part if body else hf.part)      # the QR code opens the page too
        if body:
            row_pr = table.rows[0]._tr.get_or_add_trPr()
            row_pr.append(OxmlElement('w:cantSplit'))   # the footer block stays in one piece
        else:
            hf._element.append(OxmlElement('w:p'))     # Word wants a paragraph after a table

    def float_footer(s, credit):
        """end='float': when the block after the last line would start a page of its own, the same light footer as one
        picture (with its link) floats in the bottom margin of the last page, anchored to the last paragraph, so the text
        does not move."""
        import pymupdf
        width_pt = (s.page_width - s.left_margin - s.right_margin) / 12700
        doc = pymupdf.open()
        page = doc.new_page(width=width_pt + 56, height=BAND + 2)
        draw_footer(page, url, png, 1, 1, lang, credit, (pymupdf.Font(fontfile=first_font(FONTS)),), True, soft=True)
        pic = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=pymupdf.Rect(22, 0, width_pt + 34, BAND + 2)).tobytes('png')
        w_emu, h_emu = int((width_pt + 12) * 12700), int((BAND + 2) * 12700)
        last = d.paragraphs[-1] if d.paragraphs else d.add_paragraph()
        r = last.add_run()
        r.add_picture(io.BytesIO(pic), width=w_emu, height=h_emu)
        inline = r._r.find('.//' + qn('wp:inline'))
        rid = d.part.relate_to(url, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink',
                               is_external=True)
        doc_pr = inline.find(qn('wp:docPr'))
        doc_pr.set('descr', t['prompt'] + ' ' + label_of(url))
        click = OxmlElement('a:hlinkClick')
        click.set(qn('r:id'), rid)
        doc_pr.append(click)
        anchor = OxmlElement('wp:anchor')
        for k, v in (('distT', '0'), ('distB', '0'), ('distL', '0'), ('distR', '0'), ('simplePos', '0'),
                     ('relativeHeight', '251659264'), ('behindDoc', '0'), ('locked', '0'), ('layoutInCell', '1'),
                     ('allowOverlap', '1')):
            anchor.set(k, v)
        sp = OxmlElement('wp:simplePos')
        sp.set('x', '0')
        sp.set('y', '0')
        anchor.append(sp)
        for tag, rel, off in (('wp:positionH', 'page', int(s.left_margin) - 6 * 12700),
                              ('wp:positionV', 'page', int(s.page_height) - h_emu - int(Mm(3)))):
            el = OxmlElement(tag)
            el.set('relativeFrom', rel)
            o = OxmlElement('wp:posOffset')
            o.text = str(off)
            el.append(o)
            anchor.append(el)
        anchor.append(inline.find(qn('wp:extent')))
        eff = OxmlElement('wp:effectExtent')
        for k in ('l', 't', 'r', 'b'):
            eff.set(k, '0')
        anchor.append(eff)
        anchor.append(OxmlElement('wp:wrapNone'))
        for tag in ('wp:docPr', 'wp:cNvGraphicFramePr', 'a:graphic'):
            el = inline.find(qn(tag))
            if el is not None:
                anchor.append(el)
        inline.getparent().replace(inline, anchor)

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
    given = url
    for part in d.part.package.iter_parts():          # the old footer's link to this very file (lemonmath.com/d/…)
        if not re.fullmatch(r'/word/footer\d*\.xml', str(part.partname)):
            continue
        links = [r.target_ref for r in part.rels.values() if r.is_external and OWN_LINK.fullmatch(r.target_ref)]
        m = re.search(r'lemonmath\.com/d/[A-Za-z0-9]{4,12}\b', part.blob.decode('utf8', 'ignore'))
        if links or m:
            url = links[0] if links else 'https://' + m.group(0)
            break
    if end:
        credit = ''
        for s in d.sections:                             # older Lemonmath lines in the page footers go; nothing is added
            for hf in (s.footer, s.first_page_footer, s.even_page_footer):
                if not hf.is_linked_to_previous:
                    credit = better_credit(credit, clean(hf))
        s = d.sections[-1]
        if end == 'float':
            float_footer(s, tidy_credit(source or credit))
            report['chân trang nhẹ ở lề dưới trang cuối, các trang khác để nguyên'] += 1
        else:
            gap = d.add_paragraph()
            gap.paragraph_format.space_before = Pt(8)
            gap.paragraph_format.keep_with_next = True
            full(None, s.page_width - s.left_margin - s.right_margin, credit, body=True)
            report['chân trang nhẹ một lần sau dòng cuối, các trang khác để nguyên'] += 1
    for k, s in enumerate(d.sections if not end else []):
        width = s.page_width - s.left_margin - s.right_margin
        if s.bottom_margin < Mm(14):                     # room for the footer below the text
            s.bottom_margin = Mm(14)
        if s.footer_distance is None or s.footer_distance > Mm(6):
            s.footer_distance = Mm(4)
        if k > 0 and s.footer.is_linked_to_previous and (not s.different_first_page_header_footer or
                                                          s.first_page_footer.is_linked_to_previous):
            continue
        s.footer.is_linked_to_previous = False
        credit = clean(s.footer)
        # bản nhẹ (21/12/2026): the same light footer (invitation, link, QR code about 1 cm) on every page
        full(s.footer, width, credit)
        report['mọi trang có chân trang ' + ('"Biên soạn bởi Lemonmath"' if own else 'mã QR bản nhẹ')] += 1
        if s.different_first_page_header_footer and not s.first_page_footer.is_linked_to_previous:
            full(s.first_page_footer, width, clean(s.first_page_footer) or credit)
        if even and not s.even_page_footer.is_linked_to_previous:
            full(s.even_page_footer, width, clean(s.even_page_footer) or credit)
    buf = io.BytesIO()
    d.save(buf)
    result = buf.getvalue()
    check_docx(result, url, words_before, end)
    report = dict(report)
    if url != given:
        report['link của chính tệp (từ chân trang cũ)'] = url
    return result, report


def check_docx(data, url, words_before, end=False):
    import docx
    d = docx.Document(io.BytesIO(data))
    assert collections.Counter(' '.join(p.text for p in d.paragraphs).split()) == words_before, 'nội dung thay đổi'
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        if end:
            rels = z.read('word/_rels/document.xml.rels').decode('utf8').replace('&amp;', '&')
            assert url in rels, 'thiếu link sau dòng cuối'
            assert label_of(url) in z.read('word/document.xml').decode('utf8'), 'thiếu chân trang sau dòng cuối'
            return
        footers = [n for n in z.namelist() if re.fullmatch(r'word/footer\d*\.xml', n)]
        assert footers, 'không có chân trang'
        rels = ''.join(z.read(n).decode('utf8') for n in z.namelist() if re.fullmatch(r'word/_rels/footer\d*\.xml\.rels', n))
        assert url in rels.replace('&amp;', '&'), 'chân trang thiếu link'
        assert re.search(r'media/image\d+\.png', rels), 'chân trang thiếu mã QR'


def stamp(data, kind, url, lang='vi', source='', last_only=False, own=False):
    """last_only (original papers on the library, 21/12/2026): the light footer on the last page only, nothing elsewhere."""
    if kind == 'pdf':
        return stamp_pdf(data, url, lang, source, logo=not last_only, own=own)
    if kind == 'docx':
        return stamp_docx(data, url, lang, source, end=False if own else last_only, own=own)
    raise ValueError('chỉ làm được PDF và Word .docx')


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('src')
    ap.add_argument('dst')
    ap.add_argument('url')
    ap.add_argument('--nguon', default='')
    ap.add_argument('--lang', default='vi', choices=('vi', 'en'))
    ap.add_argument('--trang-cuoi', action='store_true', help='chỉ trang cuối (đề, tài liệu gốc trên kho)')
    ap.add_argument('--bien-soan', action='store_true', help='tài liệu Lemonmath biên soạn: chân trang đầy đủ ở mọi trang')
    a = ap.parse_args()
    kind = a.src.rsplit('.', 1)[-1].lower()
    with open(a.src, 'rb') as f:
        out, rep = stamp(f.read(), kind, a.url, a.lang, a.nguon, a.trang_cuoi, own=a.bien_soan)
    with open(a.dst, 'wb') as f:
        f.write(out)
    print(os.path.basename(a.src), '->', a.dst, rep, file=sys.stderr)
