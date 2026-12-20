"""Gắn chân trang mã QR bản nhẹ vào các PDF có sẵn trong repo (20–21/12/2026). Chạy lại không làm gì với tệp đã gắn.

    python3 tools/footer/stamp_repo_pdfs.py          # in danh sách, không ghi
    python3 tools/footer/stamp_repo_pdfs.py --ghi    # gắn chân trang, ghi đè tệp trong repo

Kể cả PDF Lemonmath tự dựng trước đây có QR ở mọi trang (đề luyện HK1, đề ôn TP.HCM, đề Hà Nội 18/12): chân trang cũ được
thay bằng bản nhẹ (21/12/2026). Cẩm nang cho bố mẹ dựng lại bằng tools/guide/make_guide.py. Link là trang tải tệp đó.
"""
import glob
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qr_footer import pdf_has_qr, stamp_pdf  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = 'https://lemonmath.com/'


def targets():
    for g in ('5', '9', '12'):
        for f in sorted(glob.glob(os.path.join(ROOT, 'tools', 'hn30', g, '*.pdf'))):
            yield f, SITE + 'vi/on-hk1/luyen-2026/' + g + '/'
    for g in ('5', '9', '12'):
        for f in sorted(glob.glob(os.path.join(ROOT, 'tools', 'hcm22', g, '*.pdf'))):
            yield f, SITE + 'vi/on-hk1/tphcm-2026/' + g + '/'
    for f in sorted(glob.glob(os.path.join(ROOT, 'tools', 'hn18', 'papers', '*.pdf'))):
        m = re.match(r'Toan-(\d+)-Ha-Noi-18-12-2026(?:-ma-(\d+))?', os.path.basename(f))
        yield f, SITE + 'vi/on-hk1/ha-noi-2026/' + m.group(1) + '/' + (m.group(2) + '/' if m.group(2) else '')
    for name in ('toan-9-hk1.pdf', '10-de-toan-9-hk1-loi-giai.pdf', 'toan-9-hk1-quang-ninh-tron-bo.pdf'):
        yield os.path.join(ROOT, 'assets', 'quang-ninh-2026', name), SITE + 'assets/quang-ninh-2026/' + name
    for f in sorted(glob.glob(os.path.join(ROOT, 'assets', 'worksheets', '*', '*.pdf'))):
        yield f, SITE + os.path.relpath(f, ROOT).replace(os.sep, '/')
    yield os.path.join(ROOT, 'content', 'vi', 'toan-hoc-qua-cac-thoi-ky.pdf'), SITE + 'vi/lich-su-toan-hoc/y-nghia-cac-buoc-tien/'


def main(write):
    done = 0
    for path, url in targets():
        with open(path, 'rb') as f:
            data = f.read()
        if pdf_has_qr(data):
            continue
        rel = os.path.relpath(path, ROOT)
        if not write:
            print('cần gắn:', rel, '->', url)
            continue
        out, report = stamp_pdf(data, url)
        with open(path, 'wb') as f:
            f.write(out)
        done += 1
        print('đã gắn:', rel, report)
    print('xong,', done, 'tệp')


if __name__ == '__main__':
    main('--ghi' in sys.argv)
