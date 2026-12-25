#!/usr/bin/env python3
"""Chân trang mã QR (20/12/2026): in và tải tài liệu trên bản dựng thử, chụp chân trang, đọc mã QR.

  python3 -m http.server 8125 --directory /tmp/lm-dist &
  CHROME=$(command -v google-chrome) python3 tools/test/footer-shots.py http://localhost:8125 /tmp/anh

Kiểm: bài học, cẩm nang, phiếu Lemonmath soạn có chân trang đầy đủ ở MỌI trang (22/12/2026); phiếu có nguồn của Thư viện, bản ngoại tuyến 12 kĩ năng, trang Ý nghĩa các bước tiến in ra có chân trang QR đọc
được và không còn ô bỏ chân trang; công cụ Tạo đề của giáo viên có ô bỏ chân trang, tiêu đề tự đặt hiện trên đề, PDF tải
về có QR, bỏ ô thì đề không còn chân trang. Ảnh và ket-qua.txt ghi vào thư mục thứ hai.
Cần Playwright, Chrome, pymupdf, zxing-cpp, Pillow.
"""
import os
import sys
import glob

import pymupdf
import zxingcpp
from PIL import Image
from playwright.sync_api import sync_playwright

SITE = sys.argv[1].rstrip('/')
OUT = sys.argv[2]
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
os.makedirs(OUT, exist_ok=True)
log = open(os.path.join(OUT, 'ket-qua.txt'), 'w')
bad = 0


def check(ok, what):
    global bad
    line = ('  ok  ' if ok else '  ✗   ') + what
    print(line)
    log.write(line + '\n')
    bad += not ok


def foot(pdf_path, name, page=-1):
    """Bottom of a PDF page (the last one unless told) as a picture; the QR codes read there."""
    doc = pymupdf.open(pdf_path)
    p = doc[page if page >= 0 else doc.page_count - 1]
    # the QR footer follows the last line of a printed page, so look at the whole page; the picture keeps the part with it
    clip = p.rect
    hits = p.search_for('lemonmath.com/')
    if hits:
        y = max(r.y1 for r in hits)
        clip = pymupdf.Rect(0, max(0, y - 40), p.rect.width, min(p.rect.height, y + 40))
    pix = p.get_pixmap(dpi=150, clip=clip)
    png = os.path.join(OUT, name + '.png')
    pix.save(png)
    big = p.get_pixmap(dpi=300 if hits else 200)
    found = [r.text for r in zxingcpp.read_barcodes(Image.frombytes('RGB', (big.width, big.height), big.samples))]
    return found, doc.page_count


def clickable(pdf_path):
    """The last page has a link to lemonmath.com that can be clicked."""
    p = pymupdf.open(pdf_path)[-1]
    return any('lemonmath.com' in (l.get('uri') or '') for l in p.get_links())


def lemon(pdf_path, page):
    """Whether the yellow lemon sits at the foot of that page."""
    p = pymupdf.open(pdf_path)[page]
    pix = p.get_pixmap(dpi=100, clip=pymupdf.Rect(0, p.rect.height * 0.85, p.rect.width, p.rect.height))
    im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    return sum(1 for r, g, b in im.getdata() if r > 230 and 190 < g < 235 and b < 120) > 15


def other_pages(pdf, name, what):
    """Pages before the last: no QR code, only the lemon logo."""
    n = pymupdf.open(pdf).page_count
    if n > 1:
        qr1, _ = foot(pdf, name + '-trang-1', page=0)
        check(not qr1 and lemon(pdf, 0), f'{what}: trang 1/{n} chỉ có logo quả chanh, không có QR {qr1}')


def every_page(pdf, what):
    """A document Lemonmath wrote (22/12/2026): the whole footer on every page: the note, "2/5", a QR code and its link."""
    doc = pymupdf.open(pdf)
    lacking = []
    for i, p in enumerate(doc):
        big = p.get_pixmap(dpi=300)
        qr = [r.text for r in zxingcpp.read_barcodes(Image.frombytes('RGB', (big.width, big.height), big.samples)) if 'lemonmath.com' in r.text]
        note = p.search_for('Biên soạn bởi Lemonmath') or p.search_for('Prepared by Lemonmath')
        number = [w for w in p.get_text('words') if w[4] == f'{i + 1}/{doc.page_count}' and w[1] > p.rect.height - 40]
        seen = False
        if number:
            pix = p.get_pixmap(dpi=200, clip=pymupdf.Rect(number[-1][:4]), colorspace=pymupdf.csGRAY)
            seen = min(pix.samples) < 170          # really painted, not hidden under a background
        link = any('lemonmath.com' in (l.get('uri') or '') and l['from'].y0 > p.rect.height - 45 for l in p.get_links())
        if not (qr and note and seen and link):
            lacking.append(i + 1)
    check(not lacking, f'{what}: chân trang đầy đủ ở cả {doc.page_count} trang' + (f', thiếu ở trang {lacking}' if lacking else ''))


def printed(page, name, wait=0):
    page.evaluate('window.print = function () {}')
    if wait:
        page.wait_for_timeout(wait)
    page.evaluate('() => window.lmPrint ? new Promise(r => { window.print = r; window.lmPrint(); }) : null')
    page.emulate_media(media='print')
    path = os.path.join(OUT, name + '.pdf')
    page.pdf(path=path, prefer_css_page_size=True)
    page.emulate_media(media='screen')
    return path


with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path=CHROME)
    ctx = br.new_context(viewport={'width': 1280, 'height': 900}, accept_downloads=True)
    page = ctx.new_page()

    # 1. a lesson
    lesson = sorted(glob.glob(os.path.join(os.environ.get('DIST', '/tmp/lm-dist'), 'vi', 'lop-10', '*', 'index.html')))[0]
    url = '/' + os.path.relpath(lesson, os.environ.get('DIST', '/tmp/lm-dist')).replace('index.html', '')
    page.goto(SITE + url)
    check(page.locator('.lm-doc-footer-toggle').count() == 0, 'bài học: không còn ô bỏ chân trang')
    pdf = printed(page, '1-bai-hoc', 800)
    qr, n = foot(pdf, '1-bai-hoc-chan-trang')
    check(any(q.startswith('https://lemonmath.com/vi/lop-10/') for q in qr), f'bài học {url}: in ra, trang cuối có QR {qr}')
    every_page(pdf, 'bài học')
    for i, path in enumerate(('/vi/cam-nang/duong-tron-lop-9/', '/vi/tai-lieu/phieu-on-tong-hop-toan-lop-3/',
                              '/vi/lop-2/g2-flat-shapes/points-lines-curves/phieu-tu-hoc/')):
        page.goto(SITE + path)
        every_page(printed(page, f'1-cua-lemonmath-{i + 1}', 800), path)

    # 1b. a printable chapter pack (25/12/2026, chủ dự án: "Ở gói in theo chương chưa thấy có"): print and Word
    for lang, path in (('vi', '/vi/lop-10/combinatorics/goi-in/'), ('en', '/grade-10/combinatorics/print-pack/')):
        page.goto(SITE + path)
        page.wait_for_timeout(800)
        page.screenshot(path=os.path.join(OUT, f'1b-goi-in-{lang}-man-hinh.png'))
        pdf = printed(page, f'1b-goi-in-{lang}', 800)
        foot(pdf, f'1b-goi-in-{lang}-chan-trang')
        foot(pdf, f'1b-goi-in-{lang}-trang-1', page=0)
        every_page(pdf, f'gói in theo chương {path} (in)')
        try:
            with page.expect_download(timeout=120000) as dl:
                page.click('[data-ws-word]')
            docx_path = os.path.join(OUT, f'1b-goi-in-{lang}.docx')
            dl.value.save_as(docx_path)
            import docx
            d = docx.Document(docx_path)
            ftext = ' '.join(p.text for s in d.sections for p in s.footer.paragraphs) + ' ' + ' '.join(
                c.text for s in d.sections for t in s.footer.tables for r in t.rows for c in r.cells)
            pics = sum(len(s.footer.part.related_parts) for s in d.sections)
            check(('Lemonmath' in ftext) and pics > 0, f'gói in theo chương {path} (Word): chân trang có chữ "{ftext.strip()[:80]}" và {pics} ảnh')
        except Exception as e:
            check(False, f'gói in theo chương {path} (Word): lỗi {e}')

    # 2. a paper of the library
    page.goto(SITE + '/vi/tai-lieu/de-hsg-toan-10-trieu-son-4/')
    pdf = printed(page, '2-phieu-thu-vien', 800)
    qr, n = foot(pdf, '2-phieu-thu-vien-chan-trang')
    check(any('lemonmath.com' in q for q in qr), f'phiếu Thư viện: in ra, trang cuối có QR {qr}')
    other_pages(pdf, '2-phieu-thu-vien', 'phiếu Thư viện')
    check(clickable(pdf), 'phiếu Thư viện: link ở trang cuối bấm được')
    check('1/' in pymupdf.open(pdf)[0].get_text(clip=pymupdf.Rect(400, 800, 600, 842)), 'phiếu Thư viện: in ra có số trang')

    # 3. pages of their own
    for name, path in (('3-12-ky-nang-ngoai-tuyen', '/vi/12-ky-nang/offline/'),
                       ('4-y-nghia-cac-buoc-tien', '/vi/lich-su-toan-hoc/y-nghia-cac-buoc-tien/')):
        page.goto(SITE + path)
        pdf = printed(page, name)
        qr, n = foot(pdf, name + '-chan-trang')
        check(any('lemonmath.com' in q for q in qr), f'{path}: in ra, trang cuối có QR {qr}')
        every_page(pdf, path)

    # 4. the teachers' test builder: own title, footer on by default, can be switched off
    page.goto(SITE + '/vi/giao-vien/#tq-app')
    page.select_option('#tq-grade', 'g10')
    page.wait_for_selector('#tq-tree input[data-l]', state='attached', timeout=30000)
    page.click('#tq-all')
    page.fill('#tq-title', 'KIỂM TRA 15 PHÚT LỚP 10A1')
    page.fill('#tq-n-mc', '8'); page.fill('#tq-n-tf', '0'); page.fill('#tq-n-sa', '0')
    for attempt in range(4):   # a randomly picked question whose picture does not load keeps the buttons off: pick again
        page.click('#tq-make')
        try:
            page.wait_for_selector('#tq-out .lp-page .lm-doc-footer', timeout=60000)
            page.wait_for_function("!document.querySelector('#tq-out [data-lp]').disabled", timeout=45000)
            break
        except Exception:
            print('  (đề có hình chưa tải được, tạo lại)')
    check('KIỂM TRA 15 PHÚT LỚP 10A1' in page.locator('#tq-out .lp-page').first.inner_text(), 'tạo đề: tiêu đề tự đặt hiện trên đề')
    check(page.locator('#tq-out [data-doc-footer]').count() == 1, 'tạo đề: có ô bỏ chân trang')
    page.locator('#tq-out .lp-view').first.screenshot(path=os.path.join(OUT, '5-tao-de-co-chan-trang.png'))
    with page.expect_download(timeout=120000) as dl:
        page.click('#tq-out [data-lp="pdf"][data-w="all"]')
    pdf = os.path.join(OUT, '5-tao-de.pdf')
    dl.value.save_as(pdf)
    qr, n = foot(pdf, '5-tao-de-pdf-chan-trang')
    check(any('lemonmath.com' in q for q in qr), f'tạo đề: PDF tải về, trang cuối có QR {qr}')   # one page per test code
    check(clickable(pdf), 'tạo đề: link trong PDF tải về bấm được')
    check(page.locator('#tq-out .lp-page .lm-doc-footer-page', has_text='1/').count() >= 1, 'tạo đề: chân trang có số trang')
    page.locator('#tq-out [data-doc-footer]').uncheck()
    page.wait_for_function("!document.querySelector('#tq-out [data-lp]').disabled", timeout=90000)
    page.wait_for_timeout(500)
    check(page.locator('#tq-out .lm-doc-footer').count() == 0, 'tạo đề: bỏ ô thì đề không còn chân trang')
    page.locator('#tq-out .lp-view').first.screenshot(path=os.path.join(OUT, '6-tao-de-bo-chan-trang.png'))
    page.locator('#tq-out [data-doc-footer]').check()
    br.close()

log.write(f'\n{bad} lỗi\n')
log.close()
print(bad, 'lỗi')
sys.exit(1 if bad else 0)
