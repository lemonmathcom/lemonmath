"""The kind of document on the page-count line and the names of the exported files (25/12/2026, chủ dự án: "Đề thi hay
Phiếu hay Tài liệu, hay chuyên đề hay Đề kiểm tra, đề ôn tập thì chỗ khoanh tròn phải thống nhất và đồng bộ với tên tài
liệu xuất ra").

    python3 tools/test/export-names-shots.py <base url> <out dir>

On the build at <base url>: two online practice papers ("Tải đề về máy") and the test builder of Góc giáo viên with three
titles. For each: a picture of the heading of the first page, the text of the "(… có NN trang)" line, and the names of the
PDF and Word files that the buttons download (the Word file is opened to read the same line). Chrome comes from $CHROME.
"""
import os, re, sys
from zipfile import ZipFile
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
os.makedirs(out, exist_ok=True)
PAPERS = [('de-thi-thu-12', '/vi/tai-lieu/thi-thu-tot-nghiep-toan-2026-can-tho-0116/'),
          ('de-on-tap-6', '/vi/tai-lieu/de-on-tap-so-2-kiem-tra-hoc-ki-1-toan-6/')]
TITLES = ['Đề kiểm tra giữa kì 1 Toán 12', 'Phiếu bài tập tuần 3', 'Chuyên đề hàm số', 'Bài kiểm tra cuối tuần']
bad = []

def get(page, sel, tag):
    page.wait_for_function('(s) => { const b = document.querySelector(s); return b && !b.disabled; }', arg=sel, timeout=120000)
    with page.expect_download(timeout=180000) as dl:
        page.click(sel)
    f = dl.value
    target = os.path.join(out, 'ten-' + tag + '-' + f.suggested_filename)
    f.save_as(target)
    line = ''
    if target.endswith('.docx'):
        with ZipFile(target) as z:
            xml = z.read('word/document.xml').decode('utf-8')
        text = ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', xml))
        m = re.search(r'\(([^()]*) có', text)
        line = m.group(1) if m else ''
    return f.suggested_filename, line

def report(page, tag, scope):
    first = page.locator(scope + ' .lp-page').first
    first.screenshot(path=os.path.join(out, 'ten-' + tag + '-dau-trang.png'))
    count = page.locator(scope + ' .lm-doc-page-count')
    line = count.first.inner_text() if count.count() else '(không có dòng số trang)'
    names = []
    for sel in ('[data-lp="pdf"][data-w="test"]', '[data-lp="pdf"][data-w="all"]', '[data-lp="word"][data-w="all"]'):
        s = scope + ' ' + sel
        if page.locator(s).count():
            try:
                names.append(get(page, s, tag))
            except Exception as e:   # a picture the build could not load keeps the buttons off: say so, keep going
                info = page.locator(scope + ' .lp-info')
                print(tag, 'chưa tải được', sel, '|', info.first.inner_text() if info.count() else '', '|', str(e).splitlines()[0])
                break
    print(tag, '| dòng:', line, '| tệp:', names)
    noun = re.match(r'\((.*) có \d+ trang\)', line)
    for name, word_line in names:
        if word_line and noun and word_line != noun.group(1):
            bad.append((tag, 'Word ghi', word_line))
    if noun and names and 'Đề thi có' in line and not names[0][0].startswith('Đề thi'):
        bad.append((tag, line, names[0][0]))

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    ctx = browser.new_context(locale='vi-VN', timezone_id='Asia/Ho_Chi_Minh', accept_downloads=True, viewport={'width': 1366, 'height': 900})
    for tag, path in PAPERS:
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(base + path, wait_until='networkidle')
        page.click('[data-paper-open]')
        page.wait_for_selector('.paper-dl-out .lp-page', timeout=60000)
        page.wait_for_timeout(1500)
        report(page, tag, '.paper-dl-out')
        if errors: print(tag, 'loi trang:', errors[:3]); bad.append((tag, 'loi trang'))
        page.close()
    for i, title in enumerate(TITLES):
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(base + '/vi/giao-vien/#tq-app', wait_until='networkidle')
        page.select_option('#tq-grade', 'g12')
        page.wait_for_selector('#tq-tree input[data-l]', state='attached', timeout=30000)
        page.click('#tq-all')
        page.fill('#tq-n-mc', '12'); page.fill('#tq-n-tf', '2'); page.fill('#tq-n-sa', '2')
        page.fill('#tq-title', title)
        page.click('#tq-make')
        page.wait_for_selector('#tq-out .lp-page', timeout=60000)
        page.wait_for_timeout(1500)
        report(page, 'tao-de-%d' % (i + 1), '#tq-out')
        if errors: print(title, 'loi trang:', errors[:3]); bad.append((title, 'loi trang'))
        page.close()
    browser.close()
print('KHONG KHOP:' if bad else 'KHOP HET', bad)
sys.exit(1 if bad else 0)
