"""Gắn chân trang mã QR vào các PDF, Word có sẵn trong repo (20–22/12/2026). Chạy lại không làm gì với PDF đã gắn.

    python3 tools/footer/stamp_repo_pdfs.py          # in danh sách, không ghi
    python3 tools/footer/stamp_repo_pdfs.py --ghi    # gắn chân trang, ghi đè tệp trong repo

Kể cả PDF Lemonmath tự dựng trước đây có QR ở mọi trang (đề luyện HK1, đề ôn TP.HCM, đề Hà Nội 18/12): chân trang cũ được
thay bằng bản hiện tại. Cẩm nang cho bố mẹ dựng lại bằng tools/guide/make_guide.py. Link là trang tải tệp đó kèm đáp án.

22/12/2026: tài liệu Lemonmath biên soạn (own) có chân trang đầy đủ ở MỌI trang, thêm dòng "Biên soạn bởi Lemonmath" và số
trang. Đề chính thức của Sở (Hà Nội 18/12, Quảng Ninh) và đề có nguồn (Triệu Sơn 4) giữ bản nhẹ ở trang cuối.
Bản nhẹ có quả chanh nên không gắn chồng được: tệp đã gắn bản nhẹ thì lấy lại bản chưa gắn (git show <commit>:<tệp>) rồi gắn.
"""
import glob
import io
import json
import os
import re
import sys
import zipfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qr_footer import TEXT, pdf_has_qr, stamp  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = 'https://lemonmath.com/'


def targets():
    """(file, link, own): own = written by Lemonmath."""
    for folder, page in (('hn30', 'luyen-2026'), ('hcm22', 'tphcm-2026')):
        for g in ('5', '9', '12'):
            for f in sorted(glob.glob(os.path.join(ROOT, 'tools', folder, g, '*.pdf'))):
                yield f, SITE + 'vi/on-hk1/' + page + '/' + g + '/', True
    for f in sorted(glob.glob(os.path.join(ROOT, 'tools', 'hn18', 'papers', '*.pdf'))):
        m = re.match(r'Toan-(\d+)-Ha-Noi-18-12-2026(?:-ma-(\d+))?', os.path.basename(f))
        yield f, SITE + 'vi/on-hk1/ha-noi-2026/' + m.group(1) + '/' + (m.group(2) + '/' if m.group(2) else ''), False
    quang_ninh = os.path.join(ROOT, 'assets', 'quang-ninh-2026')
    yield os.path.join(quang_ninh, 'toan-9-hk1.pdf'), SITE + 'assets/quang-ninh-2026/toan-9-hk1.pdf', False
    for name in ('10-de-toan-9-hk1-loi-giai.pdf', 'toan-9-hk1-quang-ninh-tron-bo.pdf'):
        yield os.path.join(quang_ninh, name), SITE + 'vi/news/quang-ninh-toan-9-hk1-2026/', True
    with open(os.path.join(ROOT, 'data', 'library-print.json'), encoding='utf8') as f:
        print_only = {row['ma'] for row in json.load(f)}
    with open(os.path.join(ROOT, 'data', 'library-online.json'), encoding='utf8') as f:
        online = {row['ma']: row for row in json.load(f)}
    for f in sorted(glob.glob(os.path.join(ROOT, 'assets', 'worksheets', '*', '*.*'))):
        code = os.path.basename(os.path.dirname(f))
        if not f.endswith(('.pdf', '.docx')):
            continue
        if code in print_only:                         # no page of its own: opens the Library on its card (build.js)
            yield f, SITE + 'mo/' + code + '/', True
        elif code in online and not (online[code].get('nguon') or online[code].get('nguon_chan_trang')):
            yield f, SITE + 'vi/tai-lieu/' + online[code]['slug'] + '/', True
        else:
            yield f, SITE + os.path.relpath(f, ROOT).replace(os.sep, '/'), False
    yield os.path.join(ROOT, 'content', 'vi', 'toan-hoc-qua-cac-thoi-ky.pdf'), SITE + 'vi/lich-su-toan-hoc/y-nghia-cac-buoc-tien/', True


def docx_has_footer(data):
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        return any(TEXT['vi']['own'] in z.read(n).decode('utf8') for n in z.namelist() if re.fullmatch(r'word/footer\d*\.xml', n))


def main(write):
    done = 0
    for path, url, own in targets():
        with open(path, 'rb') as f:
            data = f.read()
        kind = path.rsplit('.', 1)[-1]
        rel = os.path.relpath(path, ROOT)
        if (docx_has_footer(data) if kind == 'docx' else pdf_has_qr(data, own=own)):
            continue
        if not write:
            print('cần gắn:', rel, '->', url, '(Lemonmath biên soạn)' if own else '')
            continue
        if own and kind == 'pdf' and pdf_has_qr(data):
            print('BỎ QUA, đã có bản nhẹ, cần bản chưa gắn (git show <commit>:<tệp>):', rel)
            continue
        out, report = stamp(data, kind, url, own=own)
        with open(path, 'wb') as f:
            f.write(out)
        done += 1
        print('đã gắn:', rel, report)
    print('xong,', done, 'tệp')


if __name__ == '__main__':
    main('--ghi' in sys.argv)
