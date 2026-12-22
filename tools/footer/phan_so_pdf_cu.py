"""Phân số có tử trên, mẫu dưới cho các PDF của Lemonmath không còn mã nguồn (chủ dự án, 23/12/2026: "đừng bao giờ viết kiểu phân số 16/20").

    python3 tools/footer/phan_so_pdf_cu.py <thư mục có PDF CHƯA gắn chân trang, cùng cây thư mục với repo> <thư mục ra>

Bộ Quảng Ninh (hai tệp) và lời giải phiếu Phân số lớp 6. Mọi dòng chữ của trang có công thức được đặt lại (dat_lai_cong_thuc.py),
hình và khung màu giữ nguyên; trang mục lục, đáp án nhanh giữ cả trang (còn link nhảy trang). Xong thì gắn chân trang.
"""
import base64
import os
import re
import sys

import pymupdf

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from dat_lai_cong_thuc import Printer, Style, remake, stamp_pdf   # noqa: E402

RANGES = {'latin': 'U+0000-00FF,U+2000-206F,U+2212', 'latin-ext': 'U+0100-0101,U+0104-0109,U+0112-0127,U+0130-0167,U+016A-019F',
          'vietnamese': 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'}


def stix():
    out = ''
    for weight in ('400', '700'):
        for part, span in RANGES.items():
            with open(os.path.join(HERE, 'fonts', f'stix-two-text-{part}-{weight}-normal.woff2'), 'rb') as fh:
                url = 'data:font/woff2;base64,' + base64.b64encode(fh.read()).decode()
            out += f'@font-face{{font-family:Chu;font-weight:{weight};src:url("{url}") format("woff2");unicode-range:{span}}}'
    return out + 'body{font-family:Chu,serif}'


QN = 'https://lemonmath.com/vi/news/quang-ninh-toan-9-hk1-2026/'
BOOK = dict(font='Cambria', size=10.5, every=True, pitch=18.6)
KEEP = re.compile(r'Mục lục|MỤC LỤC|Đáp án nhanh|Phân tích đề')
FILES = [
    ('assets/quang-ninh-2026/10-de-toan-9-hk1-loi-giai.pdf', QN, dict(BOOK, foot=792, right=553), KEEP),
    ('assets/quang-ninh-2026/toan-9-hk1-quang-ninh-tron-bo.pdf', QN, dict(BOOK, foot=773, right=553), KEEP),
    ('assets/worksheets/dpr6az/loi-giai.pdf', 'https://lemonmath.com/mo/dpr6az', dict(foot=775, right=547), None),
]


def plain_top(doc):
    """ "LEMONMATH / TOÁN 9" at the top left becomes "TOÁN 9" (chủ dự án, 23/12/2026: "bỏ chữ lemonmath ở trên đầu trang bên trái")."""
    for page in doc:
        for b in page.get_text('dict', clip=pymupdf.Rect(0, 0, page.rect.x1, 60))['blocks']:
            for l in b.get('lines', []):
                s = l['spans'][0]
                m = re.match(r'LEMONMATH\s*/\s*(.+)', s['text'])
                if not m:
                    continue
                r = pymupdf.Rect(l['bbox'])
                page.add_redact_annot(pymupdf.Rect(r.x0, r.y0 + r.height * .4, r.x1, r.y0 + r.height * .7), fill=False)
                page.apply_redactions(images=0, graphics=0, text=0)
                page.insert_text(s['origin'], m.group(1), fontsize=s['size'], fontname='carlito', fontfile='/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf',
                                 color=pymupdf.sRGB_to_pdf(s['color']))


def main(folder, out, only=''):
    printer, css = Printer(), stix()
    for name, url, style, keep in FILES:
        if only not in name:
            continue
        src = pymupdf.open(f'{folder}/{name}')
        dst = pymupdf.open(f'{folder}/{name}')            # the same file: bookmarks and the links of the contents page stay
        pages = [i for i in range(len(src)) if not (keep and keep.search(src[i].get_text()))]
        new, count = remake(printer, src, pages, Style(css=css if style.get('font') else '', **style))
        for k, i in enumerate(pages):
            page = dst[i]
            page.clean_contents()
            dst.update_stream(page.get_contents()[0], b' ')
            page.show_pdf_page(page.rect, new, k)
        plain_top(dst)
        data, _ = stamp_pdf(dst.tobytes(garbage=4, deflate=True, use_objstms=1), url, own=True)
        os.makedirs(os.path.dirname(f'{out}/{name}'), exist_ok=True)
        with open(f'{out}/{name}', 'wb') as fh:
            fh.write(data)
        print(name, len(src), 'trang, đặt lại', len(pages), 'trang,', sum(count), 'đoạn,', len(data) // 1024, 'KB', flush=True)
    printer.close()


if __name__ == '__main__':
    main(*sys.argv[1:4])
