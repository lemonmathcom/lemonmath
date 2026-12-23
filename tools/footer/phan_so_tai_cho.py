#!/usr/bin/env python3
"""Phân số gạch chéo trong vài dòng của một PDF không còn mã nguồn và phông chữ → tử trên, mẫu dưới (chủ dự án, 23/12/2026).

    python3 tools/footer/phan_so_tai_cho.py <PDF CHƯA gắn chân trang> <PDF ra> <link gắn mã QR>

Không cần phông: chữ số lấy ngay từ PDF, thu nhỏ rồi đặt lên trên và xuống dưới một gạch ngang; phần còn lại của dòng dịch sang trái
cho kín chỗ. Dùng cho content/vi/toan-hoc-qua-cac-thoi-ky.pdf; dòng nào có thì liệt kê ở DONG. Nhiều dòng quá thì dùng dat_lai_cong_thuc.py.
"""
import os
import re
import sys

import pymupdf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qr_footer import stamp_pdf   # noqa: E402

SMALL = .78
FRACTION = re.compile(r'\((T − 4)\)/(3)|\[(\(2 \+ h\)² − 4)\] / (h)|(?<![\d/])(\d+)/(\d+)(?![\d/])')
LEAVE = re.compile(r'/   |m/s')                              # running heads; units
HEAD = re.compile(r'← LEMONMATH\s+/\s+')                    # "bỏ chữ lemonmath ở trên đầu trang bên trái"


def alone(src, number, keep):
    """The page with nothing on it but one line: characters keep = {index in reading order}."""
    doc = pymupdf.open()
    doc.insert_pdf(src, from_page=number, to_page=number)
    page = doc[0]
    drop(page, lambda k: k not in keep)
    page.add_redact_annot(pymupdf.Rect(-50, -50, 9000, 9000), fill=False)
    page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_REMOVE, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED, text=pymupdf.PDF_REDACT_TEXT_NONE)
    return doc


def only(line_doc, a, b):
    """Characters a…b of that line."""
    doc = pymupdf.open()
    doc.insert_pdf(line_doc)
    drop(doc[0], lambda k: not a <= k < b)
    return doc


def characters(page):
    k = 0
    for b in page.get_text('rawdict')['blocks']:
        for l in b.get('lines', []):
            line = []
            for s in l['spans']:
                for c in s['chars']:
                    line.append((k, c['c'], pymupdf.Rect(c['bbox']), c['origin'], s['size'], s['color']))
                    k += 1
            yield line


def drop(page, gone):
    for line in characters(page):
        for k, _, box, (_, base), size, _ in line:
            if gone(k):
                page.add_redact_annot(pymupdf.Rect(box.x0 + box.width * .3, base - size * .3, box.x1 - box.width * .3, base - size * .25), fill=False)
    page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE, text=pymupdf.PDF_REDACT_TEXT_REMOVE)


def main(source, target, link):
    src, dst = pymupdf.open(source), pymupdf.open(source)
    count = 0
    for number, page in enumerate(src):
        jobs, gone = [], set()
        for line in characters(page):
            text = ''.join(c[1] for c in line)
            head = HEAD.match(text)
            found = [] if LEAVE.search(FRACTION.sub('', text)) and not FRACTION.search(text) else list(FRACTION.finditer(text))
            if not found and not head:
                continue
            gone |= {c[0] for c in line}
            jobs.append((line, found, head))
        if not jobs:
            continue
        new = dst[number]
        drop(new, lambda k: k in gone)
        for line, found, head in jobs:
            x = line[0][2].x0
            at = head.end() if head else 0
            one = alone(src, number, {c[0] for c in line})
            size, color, base = line[0][4], pymupdf.sRGB_to_pdf(line[0][5]), line[0][3][1]

            def put(a, b, scale=1.0, dy=0.0, left=None):
                """Characters a…b of the line, their left edge at `left` (or the running x), the baseline moved by dy."""
                nonlocal x
                part = [c for c in line[a:b]]
                if not part:
                    return 0
                x0, x1 = part[0][2].x0, part[-1][2].x1
                box = pymupdf.Rect(x0 - 1, base - size * 1.25, x1 + 1, base + size * .5)
                to = x if left is None else left
                rect = pymupdf.Rect(to - scale, base + dy - size * 1.25 * scale, to + (x1 - x0 + 1) * scale, base + dy + size * .5 * scale)
                if any(c[1].strip() for c in part):
                    new.show_pdf_page(rect, only(one, a, b), 0, clip=box)
                if left is None:
                    x += (x1 - x0) * scale
                return (x1 - x0) * scale

            for m in found:
                put(at, m.start())
                a, b = [m.span(g) for g in range(1, 7) if m.group(g) is not None]
                wide = lambda s: (line[s[1] - 1][2].x1 - line[s[0]][2].x0) * SMALL
                w = max(wide(a), wide(b)) + size * .16
                x += size * .08
                bar = base - size * .30
                put(*a, scale=SMALL, dy=-size * .49, left=x + (w - wide(a)) / 2)
                put(*b, scale=SMALL, dy=size * .385, left=x + (w - wide(b)) / 2)
                new.draw_rect(pymupdf.Rect(x, bar - size * .03, x + w, bar + size * .03), color=None, fill=color)
                x += w + size * .08
                at = m.end()
                count += 1
            put(at, len(line))
            if head:
                for lk in new.get_links():
                    if lk['from'].intersects(pymupdf.Rect(line[0][2]) | line[head.end() - 1][2]):
                        new.delete_link(lk)
    data, _ = stamp_pdf(dst.tobytes(garbage=4, deflate=True, use_objstms=1), link, own=True)
    with open(target, 'wb') as fh:
        fh.write(data)
    print(target, len(src), 'trang,', count, 'phân số,', len(data) // 1024, 'KB')


if __name__ == '__main__':
    main(*sys.argv[1:4])
