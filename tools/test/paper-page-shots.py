"""Screenshots of an online practice paper, questions and solutions, and of its downloaded answer pages
(23/12/2026, chủ dự án: "chữ nhỏ, giữa các câu bị cách xa", "Xuất file đáp án, ưu tiên đáp án ở cùng dòng").

    python3 tools/test/paper-page-shots.py <base url> <out dir>

For each paper: lemonmath.com as it is now ("truoc") and the build at <base url> ("sau"), on a phone (390 x 844) and a
computer (1366 x 900): the first questions, the start of the solutions and Phần III of the solutions. On the build it
also opens "Tải đề về máy", takes the first answer page and downloads the PDF "Chỉ đáp án". Chrome comes from $CHROME.
"""
import os, sys
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
os.makedirs(out, exist_ok=True)
DEVICES = {'dienthoai': dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True),
           'maytinh': dict(viewport={'width': 1366, 'height': 900})}
PAPERS = [('lop6', '/vi/tai-lieu/de-on-tap-so-2-kiem-tra-hoc-ki-1-toan-6/'),
          ('lop12', '/vi/tai-lieu/thi-thu-tot-nghiep-toan-2026-can-tho-0116/'),
          ('lop6-en', '/resources/de-on-tap-so-2-kiem-tra-hoc-ki-1-toan-6/')]
SHOW = """(sel) => { const e = document.querySelector(sel); if (!e) return false;
  window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 80); return true; }"""
THIRD = """() => { const h = document.getElementById('loi-giai'); if (!h) return false;
  const parts = [...h.parentElement.querySelectorAll(':scope > .library-paper-part')].filter((x) => h.compareDocumentPosition(x) & 4);
  const e = parts[2] || parts[parts.length - 1]; if (!e) return false;
  window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 80); return true; }"""
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for dev, opts in DEVICES.items():
        for name, path in PAPERS:
            for when, root in (('truoc', 'https://lemonmath.com'), ('sau', base)):
                ctx = browser.new_context(locale='vi-VN', timezone_id='Asia/Ho_Chi_Minh', accept_downloads=True, **opts)
                page = ctx.new_page()
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.goto(root + path, wait_until='networkidle')
                page.wait_for_timeout(800)
                tag = '%s-%s-%s' % (name, dev, when)
                if page.evaluate(SHOW, '.online-worksheet h2'):
                    page.wait_for_timeout(300); page.screenshot(path=os.path.join(out, 'giay-' + tag + '-de.png'))
                if page.evaluate(SHOW, '#loi-giai'):
                    page.wait_for_timeout(300); page.screenshot(path=os.path.join(out, 'giay-' + tag + '-loi-giai.png'))
                if page.evaluate(THIRD):
                    page.wait_for_timeout(300); page.screenshot(path=os.path.join(out, 'giay-' + tag + '-loi-giai-phan-sau.png'))
                if name == 'lop12' and page.locator('#cau-14').count():
                    # a stacked fraction in the a)-d) statements: measure as is, then with two candidate fixes (23/12/2026)
                    MEASURE = """() => [...document.querySelector('#cau-14').closest('section').querySelectorAll('li')].slice(0, 3).map((li) => {
                      const k = li.querySelector('.katex'); const r = (e) => e ? Math.round(e.getBoundingClientRect().height) : null;
                      return [r(li), r(k), r(k && k.querySelector('.katex-html')), r(k && k.querySelector('.mfrac')), k && getComputedStyle(k).display]; })"""
                    for fix, css in (('0', ''), ('A', '.paper-prose [data-question-type] .katex:not(.katex-display > .katex) { display: inline-block !important; }'),
                                     ('B', '.paper-prose [data-question-type] .katex:not(.katex-display > .katex) { vertical-align: middle; padding: .25em 0; }')):
                        style = page.add_style_tag(content=css) if css else None
                        page.wait_for_timeout(200)
                        print(tag, 'cau-14', fix, page.evaluate(MEASURE))
                        page.evaluate("""() => { const e = document.querySelector('#cau-14').closest('section'); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 80); }""")
                        page.wait_for_timeout(300)
                        page.screenshot(path=os.path.join(out, 'giay-' + tag + '-cau-14-' + fix + '.png'))
                        if style: style.evaluate('(e) => e.remove()')
                if when == 'sau' and page.locator('[data-paper-open]').count():
                    page.click('[data-paper-open]')
                    page.wait_for_selector('.lp-page[data-key]', timeout=60000)
                    page.wait_for_timeout(1500)
                    print(tag, page.locator('.lp-info').inner_text())
                    page.locator('.lp-page[data-key]').first.screenshot(path=os.path.join(out, 'giay-' + tag + '-trang-dap-an.png'))
                    key = page.locator('[data-lp="pdf"][data-w="key"]')
                    if key.count():
                        page.wait_for_function('() => !document.querySelector(\'[data-lp="pdf"][data-w="key"]\').disabled', timeout=60000)
                        with page.expect_download(timeout=180000) as dl:
                            key.click()
                        f = dl.value
                        target = os.path.join(out, 'giay-' + tag + '-' + f.suggested_filename)
                        f.save_as(target)
                        print(tag, 'chi dap an:', f.suggested_filename, os.path.getsize(target), 'byte')
                    else:
                        print(tag, 'KHONG CO NUT Chi dap an')
                if errors:
                    print(tag, 'loi trang:', errors[:3])
                ctx.close()
    browser.close()
