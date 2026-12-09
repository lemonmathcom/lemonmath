# -*- coding: utf-8 -*-
"""Lemonmath · làm sạch tài liệu PDF/Word để đăng thành file tải trên lemonmath.com.

  python lam_sach.py            làm sạch các tài liệu chưa làm (hoặc file gốc đã đổi)
  python lam_sach.py --lai      làm lại tất cả
  python lam_sach.py --chep     chép các tài liệu Claude đã duyệt (duyet.json) sang Dropbox\\Lemonmath.com\\tai-lieu-r2

Bỏ khỏi mỗi trang: đầu trang, chân trang (dòng lặp lại ở cùng chỗ trên nhiều trang, số trang, đường kẻ, hình trang trí,
logo nhỏ lặp lại), chữ và liên kết của các trang web chia sẻ tài liệu (toanmath, thuvienhoclieu, tailieumontoan…),
watermark (chữ chéo hoặc chữ to lặp lại giữa trang, ảnh mờ lặp lại giữa trang, watermark của Acrobat/Word).
GIỮ: toàn bộ nội dung bài, trang bìa, dòng "Họ và tên… Lớp…", dòng chấm để học sinh viết.
Tên tác giả, tên đơn vị, thông tin liên hệ có trong đầu/chân trang cũ được chép vào chân trang mới
(quy tắc dự án: luôn giữ tên tác giả, tên đơn vị): "<tác giả/đơn vị> … Tải miễn phí tại lemonmath.com · Trang i/n".
File Word cùng tên (.docx, hoặc .docx trong file .rar cùng tên khi máy có 7-Zip/WinRAR) làm sạch theo cùng quy tắc.
Máy có Microsoft Word thì bản PDF được xuất lại từ bản Word đã làm sạch (đẹp nhất); không có thì làm sạch thẳng file PDF.

Kết quả: thư mục tai-lieu-sach\\ cạnh file này, xếp sẵn theo đường dẫn trên tai-lieu.lemonmath.com:
  tai-lieu\\lop-06\\de-thi\\2026-2027\\<mã>\\lemonmath_L06_<mã>_<tên>.pdf (+ .docx)
  danh-sach.json            thông tin từng tài liệu (Claude đọc để đưa vào Thư viện)
  bao-cao-lam-sach.txt      bảng tóm tắt: đã bỏ những gì, tài liệu nào nên xem lại
"""
import collections
import hashlib
import io
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from lm_gemini import load_cfg, list_sources, doc_code, slug, read_json, write_json, log  # noqa: E402

VERSION = '2026-12-09'
LEMON = 'Tải miễn phí tại lemonmath.com'

# web sites that share documents: their marks are removed (they are not the authors)
SITE = re.compile(r'toanmath|thuvienhoclieu|tailieumontoan|tailieutoanhoc|vietjack|loigiaihay|hoc247|violet\.vn|'
                  r'tailieu\.vn|123doc|vndoc|hoc360|giaoan\.|doctailieu|tailieuhoctap|dethi\.violet|onthi\.|'
                  r'tuyensinh247|moon\.vn|vnteach|zalo\.me/g/|link\s*tải|tải\s*(thêm|miễn phí|tài liệu)', re.I)
URL = re.compile(r'https?://|www\.|\b[\w-]+\.(com|vn|net|org|edu)\b', re.I)
# marks of a person or organisation: kept and moved to the new footer
IDENTITY = re.compile(r'(thầy|\bcô\b|giáo viên|\bgv\b|tác giả|biên soạn|sưu tầm|tổng hợp|zalo|sđt|đt\s*:|điện thoại|hotline|'
                      r'\b0\d{2,3}[ .]?\d{3}[ .]?\d{3,4}\b|education|academy|trung tâm|lớp toán|nhóm|team|group|'
                      r'fanpage|facebook|youtube|trường|phòng gd|sở gd|bộ gd|thcs|thpt|tiểu học|liên trường|cụm)', re.I)
KEEP = re.compile(r'họ (và )?tên|lớp\s*:|điểm\s*:|chữ kí|chữ ký|số báo danh|mã đề', re.I)
PAGENUM = re.compile(r'^\s*(trang|page|tr\.)?\s*[-–(\[]?\s*\d{1,4}\s*(/\s*\d{1,4})?\s*[-–)\]]?\s*$', re.I)
DOTS = re.compile(r'^[\s.\-_…·]+$')
ICON_FONT = re.compile(r'awesome|wingding|webding|dingbat|zapf|marvosym|bbding|pifont|icon', re.I)
PUA = re.compile(r'[\ue000-\uf8ff]')
SKIP_NAME = re.compile(r'sách giáo khoa|sách bài tập|sách giáo viên|\bsgk\b|\bsbt\b|\bsgv\b', re.I)
BAND = 0.09          # header/footer zone: top and bottom 9% of the page
REPEAT = 0.35        # a band line on at least 35% of the pages (same text, same place) is a running header/footer
TYPE_DIR = {'de-kiem-tra': 'de-thi', 'de-thi': 'de-thi', 'chuyen-de': 'chuyen-de', 'phieu-bai-tap': 'phieu-bai-tap',
            'khac': 'tai-lieu-khac'}
FONTS = [r'C:\Windows\Fonts\arial.ttf', r'C:\Windows\Fonts\segoeui.ttf', r'C:\Windows\Fonts\tahoma.ttf',
         '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']


def norm(t):
    return re.sub(r'\d+', '#', re.sub(r'\s+', ' ', t.strip().lower()))


def key_of(t):
    """Text key for "the same line on many pages": exact text, except page numbers ("Trang 3/40" = "Trang 7/40")."""
    t = re.sub(r'\s+', ' ', t.strip().lower())
    if PAGENUM.match(t) or re.search(r'(trang|page)\s*\d|\d+\s*/\s*\d+', t):
        return re.sub(r'\d+', '#', t)
    return t


def tidy(t):
    t = PUA.sub('', t)
    return re.sub(r'\s+', ' ', t).strip(' –-|·•,;')


# ================================================================ PDF: analysis
def pdf_lines(page):
    """Text lines of a page: shown text (icon fonts left out), raw text, bbox, direction, font size."""
    out = []
    for b in page.get_text('dict')['blocks']:
        for ln in b.get('lines', []):
            spans = ln['spans']
            raw = ''.join(s['text'] for s in spans)
            text = tidy(''.join(s['text'] for s in spans if not ICON_FONT.search(s.get('font', ''))))
            if raw.strip():
                out.append({'text': text, 'raw': raw, 'bbox': tuple(ln['bbox']), 'dir': tuple(ln['dir']),
                            'size': max(s['size'] for s in spans)})
    return out


def horizontal(ln):
    return abs(ln['dir'][1]) < 0.02 and ln['dir'][0] > 0


def side_of(bb, h):
    yc = (bb[1] + bb[3]) / 2
    if yc < h * BAND:
        return 'top', yc
    if yc > h * (1 - BAND):
        return 'bot', h - yc
    return None, None


def analyse(doc):
    """Decide what to remove. Returns a per-page plan and document facts (no change to the document)."""
    import pymupdf
    n = doc.page_count
    pages = []
    band_keys = collections.Counter()
    mid_keys = collections.Counter()
    img_band = collections.Counter()
    img_mid = collections.Counter()
    draw_keys = collections.Counter()
    for p in doc:
        h, w = p.rect.height, p.rect.width
        lines = pdf_lines(p)
        bk, mk = set(), set()
        for ln in lines:
            s, dist = side_of(ln['bbox'], h)
            t = norm(ln['text'] or ln['raw'])
            if s and horizontal(ln):
                bk.add((key_of(ln['text'] or ln['raw']), s, round(dist / 6)))
            if not horizontal(ln) or not s:
                xc, yc = (ln['bbox'][0] + ln['bbox'][2]) / 2, (ln['bbox'][1] + ln['bbox'][3]) / 2
                mk.add((t, tuple(round(x, 1) for x in ln['dir']), round(xc / w * 30), round(yc / h * 30)))
        band_keys.update(bk)
        mid_keys.update(mk)
        imgs = []
        for info in p.get_image_info(xrefs=True):
            r = pymupdf.Rect(info['bbox'])
            if r.is_empty or not info.get('xref'):
                continue
            s1, _ = side_of((0, r.y0, 0, r.y0), h)
            s2, _ = side_of((0, r.y1, 0, r.y1), h)
            if s1 and s1 == s2:
                imgs.append(('band', info['xref'], r))
            elif 0.03 <= r.get_area() / (w * h) <= 0.6 and w * 0.15 < (r.x0 + r.x1) / 2 < w * 0.85 \
                    and h * 0.15 < (r.y0 + r.y1) / 2 < h * 0.85:
                imgs.append(('mid', info['xref'], r))
        img_band.update({x for k, x, r in imgs if k == 'band'})
        img_mid.update({x for k, x, r in imgs if k == 'mid'})
        draws = []
        try:
            for dr in p.get_drawings():
                r = dr['rect']
                s1, d1 = side_of((0, r.y0, 0, r.y0), h)
                s2, _ = side_of((0, r.y1, 0, r.y1), h)
                if s1 and s1 == s2 and r.width < w * 1.01:
                    key = (s1, round(d1 / 4), round(r.x0 / 4), round(r.width / 4), round(r.height / 4))
                    draws.append((key, r))
        except Exception:
            pass
        draw_keys.update({k for k, r in draws})
        pages.append({'h': h, 'w': w, 'lines': lines, 'imgs': imgs, 'draws': draws,
                      'tm': tuple(p.transformation_matrix)})

    need = max(2, math.ceil(REPEAT * n))

    def freq(t, s, b):
        return max(band_keys[(t, s, b + d)] for d in (-1, 0, 1))

    def mid_rep(ln, w, h):
        xc, yc = (ln['bbox'][0] + ln['bbox'][2]) / 2, (ln['bbox'][1] + ln['bbox'][3]) / 2
        t, dr = norm(ln['text'] or ln['raw']), tuple(round(x, 1) for x in ln['dir'])
        bx, by = round(xc / w * 30), round(yc / h * 30)
        return max(mid_keys[(t, dr, bx + a, by + b)] for a in (-1, 0, 1) for b in (-1, 0, 1))

    stats = collections.Counter()
    credit = collections.Counter()
    for i, pg in enumerate(pages):
        h = pg['h']
        pg['kill'], pg['wm'] = [], []
        outer = {}         # distance to the page edge of the outermost line that is not itself header/footer matter
        for ln in pg['lines']:
            sd, dist = side_of(ln['bbox'], h)
            if sd and horizontal(ln) and not SITE.search(ln['text']) and not (
                    n >= 3 and freq(key_of(ln['text'] or ln['raw']), sd, round(dist / 6)) >= need):
                outer[sd] = min(outer.get(sd, 1e9), dist)
        for ln in pg['lines']:
            t = ln['text']
            s, dist = side_of(ln['bbox'], h)
            if not horizontal(ln):
                dx, dy = abs(ln['dir'][0]), abs(ln['dir'][1])
                rep = mid_rep(ln, pg['w'], h) if n >= 3 else 0
                diagonal = dx > 0.2 and dy > 0.2
                if SITE.search(t) or (rep >= max(2, 0.3 * n) and (
                        diagonal or IDENTITY.search(t) or URL.search(t) or ln['size'] >= 14)):
                    pg['wm'].append(ln)
                    stats['watermark chữ'] += 1
                    if IDENTITY.search(t) and not SITE.search(t):
                        credit[t] += 1
                continue
            if not s:
                if SITE.search(t):
                    if ln['size'] >= 16:
                        pg['wm'].append(ln)
                        stats['watermark chữ'] += 1
                    elif len(t) < 160:
                        pg['kill'].append(ln)
                        stats['dòng của trang web chia sẻ'] += 1
                elif n >= 3 and ln['size'] >= 16:
                    if mid_rep(ln, pg['w'], h) >= max(2, 0.6 * n):
                        pg['wm'].append(ln)
                        stats['watermark chữ'] += 1
                        if IDENTITY.search(t):
                            credit[t] += 1
                continue
            if DOTS.match(t or 'x') and t:
                continue
            if KEEP.search(t):
                continue
            if SITE.search(t):
                pg['kill'].append(ln)
                stats['dòng của trang web chia sẻ'] += 1
            elif PAGENUM.match(ln['raw']) and dist > outer.get(s, 1e9) + 5:
                continue                     # a lone number with content between it and the edge: part of the content
            elif n >= 3 and freq(key_of(t or ln['raw']), s, round(dist / 6)) >= need:
                pg['kill'].append(ln)
                if IDENTITY.search(t):
                    credit[t] += 1
                    stats['tên tác giả/đơn vị chuyển xuống chân trang mới'] += 1
                elif PAGENUM.match(t or ln['raw']):
                    stats['số trang cũ'] += 1
                else:
                    stats['đầu/chân trang lặp lại'] += 1
            elif n < 3 and PAGENUM.match(ln['raw']):
                pg['kill'].append(ln)
                stats['số trang cũ'] += 1
            elif URL.search(t) and len(t) < 90:
                pg['kill'].append(ln)
                stats['địa chỉ web ở đầu/chân trang'] += 1
                if IDENTITY.search(t):
                    credit[t] += 1
        pg['img_band'] = {x for k, x, r in pg['imgs'] if k == 'band' and n >= 3 and img_band[x] >= need}
        pg['img_wm'] = {x for k, x, r in pg['imgs'] if k == 'mid' and n >= 3 and img_mid[x] >= max(2, 0.6 * n)}
        pg['draw_kill'] = [r for k, r in pg['draws'] if n >= 3 and max(draw_keys[(k[0], k[1] + d) + k[2:]]
                                                                    for d in (-1, 0, 1)) >= need]
        pg['zones'] = zones_of(pg)
    return pages, stats, credit


def zones_of(pg):
    """Strips at the top and bottom edge that held only the old header/footer: everything drawn wholly inside them
    (lines, coloured bars, tabs, logos) goes. A strip stops short of the first kept line of the page."""
    h = pg['h']
    killed = {id(ln) for ln in pg['kill']}
    kept = [ln for ln in pg['lines'] if id(ln) not in killed and ln not in pg['wm'] and (ln['text'] or ln['raw']).strip()]
    zones = []
    top = [ln['bbox'] for ln in pg['kill'] if side_of(ln['bbox'], h)[0] == 'top']
    if top:
        edge = max(b[3] for b in top)
        z1 = min([edge + 10] + [ln['bbox'][1] - 1 for ln in kept if ln['bbox'][1] >= edge - 1])
        if not any(ln['bbox'][1] < z1 for ln in kept):
            zones.append((-h, z1))
    bot = [ln['bbox'] for ln in pg['kill'] if side_of(ln['bbox'], h)[0] == 'bot']
    if bot:
        edge = min(b[1] for b in bot)
        z0 = max([edge - 10] + [ln['bbox'][3] + 1 for ln in kept if ln['bbox'][3] <= edge + 1])
        if not any(ln['bbox'][3] > z0 for ln in kept):
            zones.append((z0, 2 * h))
    return zones


# ================================================================ PDF: content streams (watermarks, logos)
def mul(a, b):
    return [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3],
            a[4] * b[0] + a[5] * b[2] + b[4], a[4] * b[1] + a[5] * b[3] + b[5]]


def apply(m, x, y):
    return m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]


ID = [1, 0, 0, 1, 0, 0]
PATH_OPS = {'m', 'l', 'c', 'v', 'y', 'h', 're'}
PAINT_OPS = {'S', 's', 'f', 'F', 'f*', 'B', 'B*', 'b', 'b*', 'n'}


def stream_pass(src_bytes, pages, stats):
    """Remove watermark text, watermark/logo images and Acrobat/Word watermark objects from the content streams.
    Positions come from the analysis (PyMuPDF coordinates), so content text under a watermark is not touched."""
    import pikepdf
    pdf = pikepdf.open(io.BytesIO(src_bytes))
    changed = False

    def is_wm_dict(d):
        try:
            return 'watermark' in repr(d).lower()
        except Exception:
            return False

    for i, page in enumerate(pdf.pages):
        pg = pages[i]
        rects = [(ln['bbox'], ln['size'], horizontal(ln)) for ln in pg['wm']]
        work = rects or pg['img_band'] or pg['img_wm'] or pg['zones'] or pg['draw_kill']
        try:
            page.contents_coalesce()
            work = work or b'atermark' in page.obj.Contents.read_bytes()
        except Exception:
            pass
        res0 = page.obj.get('/Resources')
        has_wm_obj = False
        try:
            xo = res0.get('/XObject') if res0 is not None else None
            if xo is not None:
                has_wm_obj = any(is_wm_dict(xo[k].get('/PieceInfo')) or is_wm_dict(xo[k].get('/OC'))
                                 for k in xo.keys())
            props = res0.get('/Properties') if res0 is not None else None
            if props is not None:
                has_wm_obj = has_wm_obj or any(is_wm_dict(props[k]) for k in props.keys())
        except Exception:
            pass
        annots = page.obj.get('/Annots')
        if annots is not None:
            keep = [a for a in annots if str(a.get('/Subtype')) != '/Watermark']
            if len(keep) != len(annots):
                stats['watermark (chú thích)'] += len(annots) - len(keep)
                page.obj.Annots = pikepdf.Array(keep)
                changed = True
        if '/AA' in page.obj:
            del page.obj['/AA']
            changed = True
        if not (work or has_wm_obj):
            continue
        tm = pg['tm']

        def to_page(x, y):
            return apply(tm, x, y)

        def hit_text(ctm_tm, size):
            m = ctm_tm
            x, y = to_page(m[4], m[5])
            eff = abs(size) * math.hypot(m[2], m[3])
            ang = abs(m[1]) > 0.05 * (abs(m[0]) + 1e-9)
            for bb, s, hor in rects:
                pad = 6 + s
                if bb[0] - pad <= x <= bb[2] + pad and bb[1] - pad <= y <= bb[3] + pad and abs(eff - s) <= 0.35 * s + 1:
                    if (ang and not hor) or (hor and not ang and eff >= 15):
                        return True
            return False

        def img_rect(ctm, box=(0, 0, 1, 1)):
            pts = [to_page(*apply(ctm, a, b)) for a, b in ((box[0], box[1]), (box[2], box[1]), (box[0], box[3]),
                                                           (box[2], box[3]))]
            xs, ys = [p[0] for p in pts], [p[1] for p in pts]
            return min(xs), min(ys), max(xs), max(ys)

        def in_zone(r):
            return any(z0 <= r[1] and r[3] <= z1 for z0, z1 in pg['zones'])

        def chrome_path(r):
            if in_zone(r):
                return True
            return any(abs(r[0] - k.x0) < 3 and abs(r[1] - k.y0) < 3 and abs(r[2] - k.x1) < 3 and abs(r[3] - k.y1) < 3
                       for k in pg['draw_kill'])

        done_forms = set()

        def run(obj, resources, ctm0, depth):
            nonlocal changed
            ops = pikepdf.parse_content_stream(obj)
            out, ctm, stack = [], list(ctm0), []
            in_bt, tm_, tlm, size, lead = False, ID, ID, 0.0, 0.0
            drop = 0
            mod = False
            path, pts, clip = [], [], False
            props = resources.get('/Properties') if resources is not None else None
            xobjs = resources.get('/XObject') if resources is not None else None
            for operands, op in ops:
                name = str(op)
                if name in PATH_OPS:
                    path.append((operands, op))
                    v = [float(x) for x in operands]
                    if name == 're':
                        v = [v[0], v[1], v[0] + v[2], v[1] + v[3]]
                    pts.extend(apply(ctm, v[k], v[k + 1]) for k in range(0, len(v) - 1, 2))
                    continue
                if name in ('W', 'W*'):
                    path.append((operands, op))
                    clip = True
                    continue
                if name in PAINT_OPS and path:
                    if not clip and pts and not drop:
                        q = [to_page(x, y) for x, y in pts]
                        r = (min(p[0] for p in q), min(p[1] for p in q), max(p[0] for p in q), max(p[1] for p in q))
                        if chrome_path(r):
                            mod = True
                            stats['đường kẻ, hình trang trí ở đầu/chân trang'] += 1
                            path, pts, clip = [], [], False
                            continue
                    if not drop:
                        out.extend(path)
                        out.append((operands, op))
                    path, pts, clip = [], [], False
                    continue
                if path:
                    if not drop:
                        out.extend(path)
                    path, pts, clip = [], [], False
                if drop:
                    if name in ('BDC', 'BMC'):
                        drop += 1
                    elif name == 'EMC':
                        drop -= 1
                    continue
                if name == 'BDC' and not in_bt:
                    tag, prop = str(operands[0]), operands[1] if len(operands) > 1 else None
                    if isinstance(prop, pikepdf.Name) and props is not None and prop in props:
                        prop = props[prop]
                    if tag in ('/Artifact', '/OC') and is_wm_dict(prop):
                        drop = 1
                        mod = True
                        stats['watermark (Acrobat/Word)'] += 1
                        continue
                if name == 'q':
                    stack.append(list(ctm))
                elif name == 'Q':
                    ctm = stack.pop() if stack else list(ctm0)
                elif name == 'cm':
                    ctm = mul([float(x) for x in operands], ctm)
                elif name == 'BT':
                    in_bt, tm_, tlm = True, ID, ID
                elif name == 'ET':
                    in_bt = False
                elif name == 'Tf':
                    size = float(operands[1])
                elif name == 'TL':
                    lead = float(operands[0])
                elif name == 'Tm':
                    tm_ = tlm = [float(x) for x in operands]
                elif name in ('Td', 'TD'):
                    tlm = mul([1, 0, 0, 1, float(operands[0]), float(operands[1])], tlm)
                    tm_ = tlm
                    if name == 'TD':
                        lead = -float(operands[1])
                elif name == 'T*':
                    tlm = mul([1, 0, 0, 1, 0, -lead], tlm)
                    tm_ = tlm
                elif name in ('Tj', 'TJ', "'", '"') and rects:
                    if name in ("'", '"'):
                        tlm = mul([1, 0, 0, 1, 0, -lead], tlm)
                        tm_ = tlm
                    if hit_text(mul(tm_, ctm), size):
                        mod = True
                        stats['_wm_text_ops'] += 1
                        if name == "'":
                            out.append(([], pikepdf.Operator('T*')))
                        elif name == '"':
                            out.append(([operands[0]], pikepdf.Operator('Tw')))
                            out.append(([operands[1]], pikepdf.Operator('Tc')))
                            out.append(([], pikepdf.Operator('T*')))
                        continue
                elif name == 'Do' and xobjs is not None and operands and operands[0] in xobjs:
                    xo = xobjs[operands[0]]
                    sub = str(xo.get('/Subtype'))
                    if sub == '/Image':
                        r = img_rect(ctm)
                        xref = xo.objgen[0]
                        h = pg['h']
                        in_band = (r[3] <= h * BAND + 2) or (r[1] >= h * (1 - BAND) - 2)
                        if in_zone(r) or (xref in pg['img_band'] and in_band):
                            mod = True
                            stats['logo, hình nhỏ ở đầu/chân trang'] += 1
                            continue
                        if xref in pg['img_wm'] and not in_band:
                            mod = True
                            stats['watermark ảnh'] += 1
                            continue
                    elif sub == '/Form':
                        if is_wm_dict(xo.get('/PieceInfo')) or is_wm_dict(xo.get('/OC')):
                            mod = True
                            stats['watermark (Acrobat/Word)'] += 1
                            continue
                        try:
                            bb = [float(x) for x in xo.get('/BBox')]
                            fm0 = [float(x) for x in xo.get('/Matrix', ID)]
                            if in_zone(img_rect(mul(fm0, ctm), bb)):
                                mod = True
                                stats['đường kẻ, hình trang trí ở đầu/chân trang'] += 1
                                continue
                        except Exception:
                            pass
                        if depth < 4 and xo.objgen not in done_forms:
                            done_forms.add(xo.objgen)
                            fm = [float(x) for x in xo.get('/Matrix', ID)]
                            res = xo.get('/Resources') or resources
                            try:
                                run(xo, res, mul(fm, ctm), depth + 1)
                            except Exception as e:
                                log(f'    bỏ qua một hình nhóm không đọc được: {e}')
                out.append((operands, op))
            if mod:
                obj.write(pikepdf.unparse_content_stream(out))
                changed = True

        try:
            run(page.obj.Contents, res0, ID, 0)
        except Exception as e:
            log(f'    trang {i + 1}: không xử lí được watermark ({e})')
    root = pdf.Root
    oa = root.get('/OpenAction')
    if isinstance(oa, pikepdf.Dictionary) and str(oa.get('/S')) in ('/URI', '/JavaScript', '/Launch'):
        del root['/OpenAction']
        changed = True
        stats['lệnh tự mở trang web khi mở file'] += 1
    names = root.get('/Names')
    if names is not None and '/JavaScript' in names:
        del names['/JavaScript']
        changed = True
    if '/AA' in root:
        del root['/AA']
        changed = True
    if not changed:
        return src_bytes
    buf = io.BytesIO()
    pdf.save(buf)
    return buf.getvalue()


# ================================================================ PDF: whole file
def footer_font():
    for f in FONTS:
        if os.path.exists(f):
            return f
    return None


AUTHOR_LINE = re.compile(r'(?:biên soạn(?: bởi)?|tác giả|sưu tầm(?: và biên soạn)?|người soạn|giáo viên soạn)\s*:\s*'
                         r'([^\n:]{4,60})', re.I)


def credit_from(title, first_text):
    """Author named in the document when the old header/footer had none: "Biên soạn: …" on the first pages,
    or "… – Tên Tác Giả" at the end of the title."""
    m = AUTHOR_LINE.search(first_text or '')
    if m:
        return 'Biên soạn: ' + tidy(m.group(1))
    m = re.search(r'\s[–-]\s+((?:[A-ZĐÀ-Ỹ][\wÀ-ỹ]*\s+){1,4}[A-ZĐÀ-Ỹ][\wÀ-ỹ]*)\s*$', title or '')
    if m and not re.search(r'\d|Toán|Lớp|Kết|Chân|Cánh|Tri|THCS|THPT', m.group(1)):
        return m.group(1)
    return ''


def clean_pdf(src, dst, title, fallback_credit):
    import pymupdf
    with open(src, 'rb') as f:
        original = f.read()
    doc = pymupdf.open(stream=original, filetype='pdf')
    if doc.needs_pass:
        raise RuntimeError('file có mật khẩu')
    first_text = '\n'.join(doc[i].get_text() for i in range(min(3, doc.page_count)))
    fallback_credit = fallback_credit or credit_from(title, first_text)
    pages, stats, credit = analyse(doc)
    before = [collections.Counter(p.get_text().split()) for p in doc]
    expected_loss = []
    for pg in pages:
        c = collections.Counter()
        for ln in pg['kill'] + pg['wm']:
            c.update(ln['raw'].split())
        expected_loss.append(c)
    doc.close()

    data = stream_pass(original, pages, stats)
    doc = pymupdf.open(stream=data, filetype='pdf')
    for i, page in enumerate(doc):
        pg = pages[i]
        if pg['kill']:
            for ln in pg['kill']:
                r = pymupdf.Rect(ln['bbox'])
                dy = min(r.height * 0.25, 2)
                page.add_redact_annot(pymupdf.Rect(r.x0, r.y0 + dy, r.x1, r.y1 - dy), fill=False)
            page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE,
                                  text=pymupdf.PDF_REDACT_TEXT_REMOVE)
        killed = [pymupdf.Rect(ln['bbox']) for ln in pg['kill']]
        for lk in page.get_links():
            uri = lk.get('uri') or ''
            if SITE.search(uri) or (uri and any(pymupdf.Rect(lk['from']).intersects(r) for r in killed)):
                page.delete_link(lk)
                stats['liên kết tới trang web'] += 1

    # check: nothing but what was meant to go has gone
    lost_pages = []
    for i, page in enumerate(doc):
        after = collections.Counter(page.get_text().split())
        missing = before[i] - expected_loss[i] - after
        if sum(missing.values()) > max(2, 0.01 * sum(before[i].values())):
            lost_pages.append(i + 1)

    # credit line: author/unit text from the old header/footer, else what Gemini read on the cover
    names = []
    for t, _ in credit.most_common():
        t = tidy(t)
        if t and not SITE.search(t) and all(t.lower() not in x.lower() for x in names) and len(names) < 2:
            names.append(t[:70])
    who = ' · '.join(names) or fallback_credit
    add_footer(doc, who, stats)
    meta = {k: v for k, v in (doc.metadata or {}).items() if v and k in ('format', 'encryption')}
    meta.update({'title': title, 'author': who, 'subject': LEMON, 'keywords': 'lemonmath.com', 'creator': 'lemonmath.com',
                 'producer': 'lemonmath.com'})
    doc.set_metadata(meta)
    try:
        doc.del_xml_metadata()
    except Exception:
        pass
    doc.save(dst, garbage=4, deflate=True, use_objstms=1)
    out_pages = doc.page_count
    if sum(len(p.get_text('words')) < 30 and bool(p.get_images()) for p in doc) > 0.5 * out_pages:
        stats['_scan'] = 1
    doc.close()
    stats.pop('_wm_text_ops', None)
    return {k: v for k, v in stats.items() if v}, who, lost_pages, out_pages, first_text


def footer_font_for(text):
    """The footer font cut down to the characters used (a few KB instead of the whole font in every file)."""
    import pymupdf
    path = footer_font()
    if not path:
        return pymupdf.Font('helv'), False
    try:
        import logging
        from fontTools import subset
        from fontTools.ttLib import TTFont
        logging.getLogger('fontTools').setLevel(logging.ERROR)
        f = TTFont(path)
        sub = subset.Subsetter(subset.Options())
        sub.populate(text=text + '0123456789/ ·')
        sub.subset(f)
        buf = io.BytesIO()
        f.save(buf)
        return pymupdf.Font(fontbuffer=buf.getvalue()), True
    except Exception:
        return pymupdf.Font(fontfile=path), True


def add_footer(doc, who, stats):
    import pymupdf
    n = doc.page_count
    font, vietnamese = footer_font_for(f'{who} {LEMON} Trang ')
    # document margins: where the text usually starts and ends
    lefts, rights = [], []
    for p in doc:
        xs = [b[:4] for b in p.get_text('blocks') if b[4].strip()]
        if xs:
            lefts.append(min(b[0] for b in xs))
            rights.append(max(b[2] for b in xs))
    lefts.sort()
    rights.sort()
    for i, page in enumerate(doc):
        w, h = page.rect.width, page.rect.height
        left = max(18, min(90, lefts[len(lefts) // 2] if lefts else 40))
        right = w - max(18, min(90, w - (rights[len(rights) // 2] if rights else w - 40)))
        low = 0
        for b in page.get_text('blocks'):
            low = max(low, b[3])
        scanned = len(page.get_text('words')) < 30
        for info in page.get_image_info():
            # a full-page background picture does not count, unless the page is a scan (the picture is the page)
            if scanned or info['bbox'][3] - info['bbox'][1] < h * 0.9:
                low = max(low, info['bbox'][3])
        if low <= h - 20:
            size, base = 7.5, h - max(9, min(16, (h - low) / 2.6))
        elif low <= h - 9:
            size, base = 6, h - 3.5
        else:
            stats['trang không đủ chỗ ghi chân trang'] += 1
            continue
        rtext = f'{LEMON if vietnamese else "lemonmath.com"} · Trang {i + 1}/{n}'
        ltext = who if vietnamese else ''
        rw = font.text_length(rtext, fontsize=size)
        lw = font.text_length(ltext, fontsize=size) if ltext else 0
        if ltext and lw > right - left - rw - 12:
            ltext = ''
            if i == 0:
                stats['tên tác giả quá dài, không ghi ở chân trang'] += 1
        # light text on a dark page (covers, coloured backgrounds)
        color = (0.42, 0.42, 0.42)
        try:
            pix = page.get_pixmap(clip=pymupdf.Rect(left, base - size, right, base + 2), dpi=36)
            if pix.samples and sum(pix.samples) / len(pix.samples) < 110:
                color = (0.92, 0.92, 0.92)
        except Exception:
            pass
        tw = pymupdf.TextWriter(page.rect, color=color)
        tw.append((right - rw, base), rtext, font=font, fontsize=size)
        if ltext:
            tw.append((left, base), ltext, font=font, fontsize=size)
        tw.write_text(page)
        stats['chân trang mới (tác giả · lemonmath.com · số trang)'] += 1


# ================================================================ Word
def footer_runs(p, text):
    """Footer text, then "PAGE/NUMPAGES" as Word fields (8 pt, grey)."""
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Pt, RGBColor

    def run(content=None):
        r = p.add_run(content or '')
        r.font.size = Pt(8)
        r.font.color.rgb = RGBColor(0x6B, 0x6B, 0x6B)
        return r

    def field(code):
        for kind in ('begin', 'instr', 'separate', 'value', 'end'):
            r = run()
            if kind == 'instr':
                el = OxmlElement('w:instrText')
                el.set(qn('xml:space'), 'preserve')
                el.text = f' {code} '
            elif kind == 'value':
                el = OxmlElement('w:t')
                el.text = '1'
            else:
                el = OxmlElement('w:fldChar')
                el.set(qn('w:fldCharType'), kind)
            r._r.append(el)

    run(text)
    field('PAGE')
    run('/')
    field('NUMPAGES')


def clean_docx(src, dst, title, fallback_credit):
    from docx import Document
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    d = Document(src)
    stats = collections.Counter()
    credit = collections.Counter()

    def all_paras(el):
        return [p for p in el.iter(qn('w:p'))]

    def para_text(p):
        return ''.join(t.text or '' for t in p.iter(qn('w:t')))

    parts, seen = [], set()
    for s in d.sections:
        for nm in ('header', 'first_page_header', 'even_page_header', 'footer', 'first_page_footer', 'even_page_footer'):
            hf = getattr(s, nm)
            if not hf.is_linked_to_previous and id(hf._element) not in seen:
                seen.add(id(hf._element))
                parts.append(hf)
    for hf in parts:
        el = hf._element
        for p in all_paras(el):
            t = tidy(para_text(p))
            if t and IDENTITY.search(t) and not SITE.search(t):
                credit[t[:70]] += 1
        for tp in el.iter():
            if tp.tag.split('}')[-1] == 'textpath':
                stats['watermark'] += 1
        stats['đầu/chân trang cũ'] += 1
        for child in list(el):
            el.remove(child)
        el.append(OxmlElement('w:p'))
    # body: promotional lines of sharing sites, links to them, watermark shapes in the body
    for p in list(d.element.body.iter(qn('w:p'))):
        t = para_text(p).strip()
        if t and SITE.search(t) and len(t) < 160 and p.getparent() is not None:
            p.getparent().remove(p)
            stats['dòng của trang web chia sẻ'] += 1
    for rel in list(d.part.rels.values()):
        if rel.reltype.endswith('/hyperlink') and SITE.search(rel.target_ref or ''):
            for hl in list(d.element.body.iter(qn('w:hyperlink'))):
                if hl.get(qn('r:id')) == rel.rId:
                    parent = hl.getparent()
                    idx = parent.index(hl)
                    for k, r in enumerate([c for c in hl if c.tag == qn('w:r')]):
                        # plain text again: drop the blue underlined "Hyperlink" character style
                        for st in r.findall(qn('w:rPr') + '/' + qn('w:rStyle')):
                            if (st.get(qn('w:val')) or '').lower().startswith('hyperlink'):
                                st.getparent().remove(st)
                        parent.insert(idx + k, r)
                    parent.remove(hl)
                    stats['liên kết tới trang web chia sẻ'] += 1
    # new footer on every section that has its own footer (the rest inherit it)
    names = [t for t, _ in credit.most_common(2)]
    who = ' · '.join(names) or fallback_credit
    sect_pr = d.settings.element.find(qn('w:evenAndOddHeaders'))
    for k, s in enumerate(d.sections):
        kinds = ['footer']
        if s.different_first_page_header_footer:
            kinds.append('first_page_footer')
        if sect_pr is not None:
            kinds.append('even_page_footer')
        for nm in kinds:
            hf = getattr(s, nm)
            if k > 0 and hf.is_linked_to_previous:
                continue
            for child in list(hf._element):
                hf._element.remove(child)
            p = hf.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            footer_runs(p, (who + ' · ' if who else '') + LEMON + ' · Trang ')
    stats['chân trang mới (tác giả · lemonmath.com · số trang)'] += 1
    cp = d.core_properties
    cp.title, cp.author, cp.comments, cp.keywords = title, who, LEMON, 'lemonmath.com'
    cp.last_modified_by, cp.subject = 'lemonmath.com', ''
    d.save(dst)
    return {k: v for k, v in stats.items() if v}, who


def docx_to_pdf(docx, pdf):
    """Needs Microsoft Word on the computer (and pywin32); otherwise returns False."""
    try:
        import win32com.client   # pywin32
    except ImportError:
        return False
    word = None
    try:
        word = win32com.client.DispatchEx('Word.Application')
        word.Visible = False
        word.DisplayAlerts = 0
        doc = word.Documents.Open(os.path.abspath(docx), ReadOnly=True)
        doc.ExportAsFixedFormat(os.path.abspath(pdf), 17)
        doc.Close(False)
        return True
    except Exception as e:
        log(f'    Word không xuất được PDF: {e}')
        return False
    finally:
        if word is not None:
            try:
                word.Quit()
            except Exception:
                pass


def unrar_tool():
    for p in (r'C:\Program Files\7-Zip\7z.exe', r'C:\Program Files (x86)\7-Zip\7z.exe',
              r'C:\Program Files\WinRAR\UnRAR.exe', r'C:\Program Files (x86)\WinRAR\UnRAR.exe'):
        if os.path.exists(p):
            return p
    return shutil.which('7z') or shutil.which('unrar')


def docx_from_rar(rar, tmp):
    tool = unrar_tool()
    if not tool:
        return None
    if os.path.basename(tool).lower().startswith('7z'):
        args = [tool, 'x', '-y', f'-o{tmp}', rar]
    else:
        args = [tool, 'x', '-y', rar, tmp + os.sep]
    try:
        subprocess.run(args, check=True, capture_output=True, timeout=300)
    except Exception as e:
        log(f'    không giải nén được {os.path.basename(rar)}: {e}')
        return None
    return sorted(os.path.join(dp, f) for dp, _, fs in os.walk(tmp) for f in fs
                  if f.lower().endswith('.docx') and not f.startswith('~$'))


# ================================================================ main
def file_hash(path):
    h = hashlib.sha1()
    with open(path, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''):
            h.update(b)
    return h.hexdigest()


def school_year(*texts):
    for t in texts:
        m = re.search(r'(20\d\d)\s*[–\-—/]\s*(20\d\d)', t or '')
        if m and int(m.group(2)) - int(m.group(1)) == 1:
            return f'{m.group(1)}-{m.group(2)}'
    return 'chung'


def guess_type(rel):
    r = rel.lower()
    if 'đề thi' in r or 'đề kiểm tra' in r or 'de thi' in r:
        return 'de-thi'
    if 'đề cương' in r:
        return 'de-cuong'
    return 'chuyen-de'


def short_slug(title, n=50):
    s = slug(title, 120)
    if len(s) > n:
        s = s[:n + 1].rsplit('-', 1)[0] if '-' in s[:n + 1] else s[:n]
    return s.strip('-') or 'tai-lieu'


def out_root(cfg):
    return cfg.get('thu_muc_tai_lieu_sach') or os.path.join(HERE, 'tai-lieu-sach')


def write_report(out_dir, manifest):
    rows = sorted(manifest.values(), key=lambda e: (e.get('lop') or 99, e.get('file_goc', '')))
    lines = [f'LÀM SẠCH TÀI LIỆU – {len(rows)} tài liệu (chương trình {VERSION})', '']
    for e in rows:
        state = 'LỖI' if e.get('loi') else 'NÊN XEM LẠI' if e.get('can_xem') else 'đạt'
        lines.append(f'[{state}] {e.get("file_goc")}')
        lines.append(f'   → {e.get("tep_pdf") or "(không có PDF)"}' + (f'  (+ {len(e.get("tep_word", []))} file Word)' if e.get('tep_word') else ''))
        lines.append(f'   tác giả/đơn vị ở chân trang: {e.get("tac_gia_don_vi") or "(không thấy)"}')
        if e.get('da_bo'):
            lines.append('   đã bỏ/thêm: ' + '; '.join(f'{k} {v}' for k, v in e['da_bo'].items()))
        for g in e.get('ghi_chu', []):
            lines.append('   ! ' + g)
        if e.get('loi'):
            lines.append('   ! ' + e['loi'])
        lines.append('')
    with open(os.path.join(out_dir, 'bao-cao-lam-sach.txt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))


def clean_all(cfg, redo):
    out_dir = out_root(cfg)
    os.makedirs(out_dir, exist_ok=True)
    man_path = os.path.join(out_dir, 'danh-sach.json')
    manifest = read_json(man_path, {})
    gem = read_json(os.path.join(HERE, 'trang-thai.json'), {}).get('tai_lieu', {})
    srcs = [p for p in list_sources(cfg) if not SKIP_NAME.search(os.path.basename(p))]
    log(f'Làm sạch tài liệu: {len(srcs)} file PDF trong {cfg["thu_muc_nguon"]}')
    done = 0
    for path in srcs:
        code = doc_code(path)
        g = gem.get(code, {})
        rel = os.path.relpath(path, cfg['thu_muc_nguon'])
        stem_name = os.path.splitext(os.path.basename(path))[0]
        source_slug = re.search(r'\s+-\s+([a-z0-9]+(?:-[a-z0-9]+)+)$', stem_name)
        file_title = (stem_name[:source_slug.start()] if source_slug else stem_name).strip()
        # the file name is usually the better library title; Gemini's reading only when the name says little
        title = file_title if len(file_title.split()) >= 4 or not g.get('tieu_de') else g['tieu_de']
        grade = g.get('lop') or next((int(x) for x in re.findall(r'(?:Toán|lớp)\s*(\d{1,2})\b', rel, re.I)), 0)
        kind = TYPE_DIR.get(g.get('loai') or '', '') or guess_type(rel)
        year = school_year(g.get('nam_hoc'), title, rel)
        gem_who = ' – '.join(x for x in (g.get('don_vi'), g.get('tac_gia')) if x)
        key = json.dumps([file_hash(path), title, gem_who, VERSION], ensure_ascii=False)
        old = manifest.get(code, {})
        if not redo and old.get('khoa') == key and os.path.exists(os.path.join(out_dir, old.get('tep_pdf') or '~')):
            continue
        for k_old in [old.get('tep_pdf')] + old.get('tep_word', []):      # files of an earlier run of this document
            if k_old:
                try:
                    os.remove(os.path.join(out_dir, *k_old.split('/')))
                except OSError:
                    pass
        folder = '/'.join(['tai-lieu', f'lop-{grade:02d}' if grade else 'dung-chung', kind, year, code])
        base = f'lemonmath_L{grade:02d}_{code}_{short_slug(title)}' if grade else f'lemonmath_{code}_{short_slug(title)}'
        os.makedirs(os.path.join(out_dir, *folder.split('/')), exist_ok=True)
        log(f'  {rel}')
        entry = {'ma': code, 'file_goc': rel, 'ten': title, 'lop': grade, 'loai': kind, 'nam_hoc': year,
                 'nguon_web': 'toanmath.com' if source_slug else '', 'khoa': key, 'ghi_chu': [], 'da_chep': False}
        pdf_key = f'{folder}/{base}.pdf'
        pdf_out = os.path.join(out_dir, *pdf_key.split('/'))
        # Word version: a .docx with the same name, or inside the .rar with the same name
        stem = os.path.splitext(path)[0]
        tmp = None
        docs = [stem + '.docx'] if os.path.exists(stem + '.docx') else []
        if not docs and os.path.exists(stem + '.rar'):
            tmp = tempfile.mkdtemp(prefix='lm-rar-')
            got = docx_from_rar(stem + '.rar', tmp)
            if got is None:
                entry['ghi_chu'].append('có file .rar nhưng máy chưa có 7-Zip/WinRAR để giải nén: chỉ làm bản PDF')
            docs = got or []
        word_who, word_pdf = '', False
        for k, dx in enumerate(docs[:30]):
            suffix = '' if len(docs) == 1 else f'_{k + 1:02d}'
            wkey = f'{folder}/{base}{suffix}.docx'
            try:
                st, word_who = clean_docx(dx, os.path.join(out_dir, *wkey.split('/')), title, gem_who)
                entry.setdefault('tep_word', []).append(wkey)
                for k2, v in st.items():
                    entry.setdefault('da_bo_word', {})[k2] = entry.get('da_bo_word', {}).get(k2, 0) + v
                if len(docs) == 1 and cfg.get('xuat_pdf_tu_word', True):
                    word_pdf = docx_to_pdf(os.path.join(out_dir, *wkey.split('/')), pdf_out)
            except Exception as e:
                log(f'    LỖI Word {os.path.basename(dx)}: {e}')
                entry['ghi_chu'].append(f'không làm sạch được file Word {os.path.basename(dx)}: {str(e)[:120]}')
        if tmp:
            shutil.rmtree(tmp, ignore_errors=True)
        try:
            if word_pdf:
                import pymupdf
                with pymupdf.open(pdf_out) as b:
                    entry['so_trang'] = b.page_count
                    b.set_metadata({'title': title, 'author': word_who, 'subject': LEMON, 'keywords': 'lemonmath.com',
                                    'creator': 'lemonmath.com', 'producer': 'lemonmath.com'})
                    b.saveIncr()
                entry['da_bo'] = entry.get('da_bo_word', {})
                entry['tac_gia_don_vi'] = word_who
                entry['ghi_chu'].append('bản PDF xuất lại từ bản Word đã làm sạch')
            else:
                stats, who, lost, pages_out, first_text = clean_pdf(path, pdf_out, title, gem_who)
                entry.update({'da_bo': stats, 'tac_gia_don_vi': who, 'so_trang': pages_out})
                if year == 'chung' and school_year(first_text) != 'chung':
                    year = school_year(first_text)
                    new_key = pdf_key.replace('/chung/', f'/{year}/', 1)
                    moved = os.path.join(out_dir, *new_key.split('/'))
                    os.makedirs(os.path.dirname(moved), exist_ok=True)
                    os.replace(pdf_out, moved)
                    for wk in entry.get('tep_word', []):
                        nk = wk.replace('/chung/', f'/{year}/', 1)
                        os.replace(os.path.join(out_dir, *wk.split('/')), os.path.join(out_dir, *nk.split('/')))
                    entry['tep_word'] = [wk.replace('/chung/', f'/{year}/', 1) for wk in entry.get('tep_word', [])]
                    shutil.rmtree(os.path.join(out_dir, *pdf_key.split('/')[:-1]), ignore_errors=True)
                    pdf_key, pdf_out = new_key, moved
                    entry['nam_hoc'] = year
                if lost:
                    entry['can_xem'] = True
                    entry['ghi_chu'].append('trang ' + ', '.join(map(str, lost[:15])) + ' mất chữ ngoài dự kiến')
                if stats.pop('_scan', None):
                    entry['can_xem'] = True
                    entry['ghi_chu'].append('bản scan (ảnh chụp trang): đầu/chân trang, watermark nằm trong ảnh chưa gỡ được')
                    entry['da_bo'] = stats
                if any(k.startswith('watermark') for k in stats):
                    entry['can_xem'] = True
                    entry['ghi_chu'].append('đã gỡ watermark: nên xem lại vài trang')
            entry['tep_pdf'] = pdf_key
            entry['kich_thuoc'] = os.path.getsize(pdf_out)
        except Exception as e:
            log(f'    LỖI PDF: {e}')
            entry['loi'] = f'không làm sạch được PDF: {str(e)[:200]}'
            entry['can_xem'] = True
        entry.setdefault('can_xem', False)
        manifest[code] = entry
        write_json(man_path, manifest)
        write_report(out_dir, manifest)
        done += 1
    write_report(out_dir, manifest)
    ok = [e for e in manifest.values() if e.get('tep_pdf')]
    log(f'Xong làm sạch: {done} tài liệu mới làm; tổng {len(ok)} tài liệu, '
        f'{sum(bool(e.get("can_xem")) for e in ok)} tài liệu nên xem lại. Thư mục: {out_dir}')
    return 0


def copy_approved(cfg):
    out_dir = out_root(cfg)
    manifest = read_json(os.path.join(out_dir, 'danh-sach.json'), {})
    ok = read_json(os.path.join(out_dir, 'duyet.json'), None)
    if ok is None:
        log('Chưa có duyet.json (danh sách Claude đã duyệt). Nhắn Claude "xem tài liệu sạch" trước.')
        return 1
    codes = set(ok.get('ma', [])) if isinstance(ok, dict) else set(ok)
    dest = cfg.get('thu_muc_dropbox_r2') or os.path.join(os.path.expanduser('~'), 'Dropbox', 'Lemonmath.com', 'tai-lieu-r2')
    ask_path = False
    if not os.path.isdir(os.path.dirname(dest)):
        # no Dropbox on this computer: a folder next to _lemonmath, to give to TAI-LEN-R2.bat when it asks
        dest = os.path.join(os.path.dirname(HERE.rstrip('\\/')), 'tai-lieu-r2')
        ask_path = True
    n = 0
    for code, e in manifest.items():
        if code not in codes or not e.get('tep_pdf'):
            continue
        for key in [e['tep_pdf']] + e.get('tep_word', []):
            src = os.path.join(out_dir, *key.split('/'))
            dst = os.path.join(dest, *key.split('/'))
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copy2(src, dst)
            n += 1
        e['da_chep'] = True
    write_json(os.path.join(out_dir, 'danh-sach.json'), manifest)
    log(f'Đã chép {n} file sang {dest}.')
    if ask_path:
        log(f'Máy này không có thư mục Dropbox\\Lemonmath.com. Khi TAI-LEN-R2.bat hỏi thư mục, dán: {dest}')
    log('Bước tiếp theo: chạy TAI-LEN-R2.bat rồi nhắn Claude "đã tải tài liệu sạch lên R2".')
    return 0


def main(argv):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
    cfg = load_cfg()
    if '--chep' in argv:
        return copy_approved(cfg)
    return clean_all(cfg, '--lai' in argv)


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
