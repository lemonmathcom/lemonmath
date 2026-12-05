#!/usr/bin/env python3
"""End-to-end check of "the test as a PDF" (assets/paper.js) in a real browser (not run by GitHub Actions).

  # 1. the classroom API on this machine (skip it to check only the Teachers' corner test builder)
  cd api && npm ci && npx wrangler d1 migrations apply lemonmath --local
  npx wrangler dev --local --port 8787 --var PEPPER:any-test-value --var ALLOW_LOCALHOST:1 &
  # 2. the site, pointed at that API
  API_URL=http://127.0.0.1:8787 OUT_DIR=/tmp/lm-dist npm run build
  python3 -m http.server 8124 --directory /tmp/lm-dist &
  python3 tools/test/paper-e2e.py [http://localhost:8124] [--api http://127.0.0.1:8787] [--shots <folder>]

Checks, in Vietnamese and English: the test builder shows A4 pages (one set per version, answers on their own pages),
no page overfull, no part heading alone at the foot of a page, the PDF has as many pages as the screen (and "test only"
leaves the answers out), printing gives one sheet per page; My classes shows the test as pages straight after it is
set, keeps them when the board refreshes, hides them on a later visit until asked, and works on a phone.
The Triệu Sơn 4 paper is also printed with and without its footer and compared page by page.
Needs Python Playwright, Chrome (CHROME=/path/to/chrome), pdfinfo and pdftoppm (poppler-utils).
"""
import json, os, re, subprocess, sys, tempfile, time, urllib.request
import xml.etree.ElementTree as ET
from zipfile import ZipFile
from playwright.sync_api import sync_playwright

args = sys.argv[1:]
SITE = next((a for a in args if a.startswith('http') and args[args.index(a) - 1] != '--api'), 'http://localhost:8124').rstrip('/')
API = args[args.index('--api') + 1] if '--api' in args else 'http://127.0.0.1:8787'
SHOTS = args[args.index('--shots') + 1] if '--shots' in args else tempfile.mkdtemp(prefix='lm-paper-')
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
os.makedirs(SHOTS, exist_ok=True)
bad = 0
def check(ok, what):
    global bad
    print(('  ok  ' if ok else '  ✗   ') + what)
    if not ok: bad += 1
def npages(path): return int(subprocess.run(['pdfinfo', path], capture_output=True, text=True).stdout.split('Pages:')[1].split()[0])
def enabled(page, box): page.wait_for_function('!document.querySelector(%s).disabled' % json.dumps(box + ' [data-lp]'), timeout=90000)
def overfull(page, box): return page.evaluate('Array.from(document.querySelectorAll(%s)).filter(b => b.scrollHeight > b.clientHeight + 1).length' % json.dumps(box + ' .lp-body'))
def download(page, sel):
    with page.expect_download(timeout=90000) as dl: page.click(sel)
    d = dl.value; f = os.path.join(SHOTS, d.suggested_filename); d.save_as(f); return f
def printed(page, sel, n):
    page.evaluate('window.print = function () {}'); page.click(sel); page.wait_for_timeout(300)
    page.emulate_media(media='print'); f = os.path.join(SHOTS, 'print.pdf'); open(f, 'wb').write(page.pdf(prefer_css_page_size=True))
    page.emulate_media(media='screen'); page.evaluate('window.dispatchEvent(new Event("afterprint"))')
    check(npages(f) == n, 'printing gives %d sheets (= %d pages)' % (npages(f), n))
def api(method, path, body=None, tok=None):
    h = {'Content-Type': 'application/json'}
    if tok: h['Authorization'] = 'Bearer ' + tok
    req = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body is not None else None, headers=h)
    with urllib.request.urlopen(req, timeout=5) as r: return json.loads(r.read())

def print_footer_layout(br):
    page = br.new_page()
    page.goto(SITE + '/vi/tai-lieu/de-hsg-toan-10-trieu-son-4/')
    source_url = page.url
    check(page.locator('.lm-doc-print-footer .lm-doc-footer-main a').text_content() == 'lemonmath.com/mo/trieu-son-4',
          'source paper: the footer prints an address that can be typed')
    toggle = page.locator('.print-lesson + .lm-doc-footer-toggle input')
    check(page.locator('.lm-doc-print-footer .lm-doc-footer-note').text_content() ==
          'Nguồn: Đề HSG Toán 10, Triệu Sơn 4, Thanh Hóa, năm học 2024–2025',
          'source paper: the footer credit ends at the school year')
    page.emulate_media(media='print')
    check(page.locator('.library-source-print').is_visible() and
          not any(node.is_visible() for node in page.locator('.library-source-details').all()),
          'source paper: print uses only the short credit and excludes original file links')
    page.emulate_media(media='screen')
    checked = os.path.join(SHOTS, 'trieu-son-4-co-chan-trang.pdf')
    unchecked = os.path.join(SHOTS, 'trieu-son-4-bo-chan-trang.pdf')
    for enabled, path in ((True, checked), (False, unchecked)):
        toggle.set_checked(enabled)
        page.evaluate('() => new Promise(resolve => { window.print = resolve; window.lmPrint(); })')
        page.pdf(path=path, prefer_css_page_size=True)
    page.goto(SITE + '/mo/trieu-son-4')
    page.wait_for_url(source_url)
    page.close()

    count = npages(checked)
    if count != npages(unchecked) or count < 2:
        check(False, 'source paper: both copies use the same number of pages')
        return

    def pixels(pdf, number, top, height):
        # At 72 dpi the 21 mm footer margin begins below pixel row 782 of an A4 sheet.
        return subprocess.run(['pdftoppm', '-f', str(number), '-l', str(number), '-singlefile',
                               '-r', '72', '-y', str(top), '-H', str(height), pdf],
                              capture_output=True, check=True).stdout

    for number in range(1, count + 1):
        check(pixels(checked, number, 0, 782) == pixels(unchecked, number, 0, 782),
              f'source paper: page {number} body is identical')
        check(pixels(checked, number, 782, 60) != pixels(unchecked, number, 782, 60),
              f'source paper: page {number} footer changes')

def builder(br, lang):
    page = br.new_context(viewport={'width': 1280, 'height': 900}, accept_downloads=True).new_page(); errs = []
    page.on('pageerror', lambda e: errs.append(str(e)))
    page.goto(SITE + {'vi': '/vi/giao-vien/', 'en': '/teachers/'}[lang] + '#tq-app')
    def make(grade, mc, tf, sa, codes, expl):
        page.select_option('#tq-grade', grade)
        page.wait_for_selector('#tq-tree input[data-l]', state='attached', timeout=20000)
        page.click('#tq-all'); page.fill('#tq-n-mc', str(mc)); page.fill('#tq-n-tf', str(tf)); page.fill('#tq-n-sa', str(sa))
        page.select_option('#tq-codes', str(codes)); (page.check if expl else page.uncheck)('#tq-expl')
        page.click('#tq-make'); page.wait_for_selector('#tq-out .lp-page', timeout=30000); enabled(page, '#tq-out')
        return page.locator('#tq-out .lp-page').count(), page.locator('#tq-out .lp-page[data-key]').count()
    n, nk = make('g12', 20, 4, 6, 2, False)
    headers = page.locator('#tq-out .tq-head .tq-code').all_text_contents()
    codes = [header.rsplit(' ', 1)[-1] for header in headers]
    feet = page.locator('#tq-out .lp-page:not([data-key]) .lm-doc-footer-page > div').all_text_contents()
    v = {'vi': 'Mã đề thi', 'en': 'Test code'}[lang]
    check(len(codes) == len(set(codes)) == 2 and all(re.fullmatch(r'(?=.*[A-Z])(?=.*[0-9])[A-Z0-9]{4}', c) for c in codes), 'builder: two distinct four-character codes containing letters and digits')
    check({f.rsplit(' ', 1)[-1] for f in feet} == set(codes), 'builder: each test page footer has a generated code')
    key_label = {'vi': 'Đáp án mã đề', 'en': 'Answers, version'}[lang]
    key_headings = page.locator('#tq-out .lp-page[data-key] h3.tq-part').all_text_contents()
    check(nk >= 1 and key_headings == [f'{key_label} {c}' for c in codes], 'builder: answer key matches the generated codes')
    word = download(page, '#tq-out [data-lp="word"][data-w="all"]')
    with ZipFile(word) as docx:
        layout = ET.fromstring(docx.read('word/document.xml')).findall('.//{*}pgMar')
        footers = [
            ''.join(ET.fromstring(docx.read(name)).itertext())
            for name in docx.namelist() if re.fullmatch(r'word/footer[0-9]+\.xml', name)
        ]
    word_codes = [match.group(1) for footer in footers if (match := re.search(rf'{v} ([A-Z0-9]{{4}})', footer))]
    check(word_codes == codes, 'builder: Word footers match the preview')
    address = {'vi': 'lemonmath.com/vi/giao-vien', 'en': 'lemonmath.com/teachers'}[lang]
    check(all(address in footer for footer in footers), 'builder: Word footers print the real address')
    footer_toggle = page.locator('#tq-out [data-doc-footer]')
    footer_toggle.uncheck()
    enabled(page, '#tq-out')
    check(page.locator('#tq-out .lm-doc-footer').count() == 0, 'builder: switching off the footer updates the preview')
    check(page.locator('#tq-out .lp-page').count() == n, 'builder: switching off the footer preserves pagination')
    word = download(page, '#tq-out [data-lp="word"][data-w="all"]')
    with ZipFile(word) as docx:
        check(not any(name.startswith('word/footer') for name in docx.namelist()), 'builder: Word has no footer when switched off')
        unbranded_layout = ET.fromstring(docx.read('word/document.xml')).findall('.//{*}pgMar')
        check([node.attrib for node in layout] == [node.attrib for node in unbranded_layout],
              'builder: Word uses the same margins with and without the footer')
    footer_toggle.check()
    enabled(page, '#tq-out')
    n = page.locator('#tq-out .lp-page').count()
    nk = page.locator('#tq-out .lp-page[data-key]').count()
    check(overfull(page, '#tq-out') == 0, 'builder: no page overfull')
    orphans = page.evaluate('Array.from(document.querySelectorAll("#tq-out .lp-body")).filter(b => b.lastElementChild && b.lastElementChild.classList.contains("tq-part")).length')
    check(orphans == 0, 'builder: no part heading alone at the foot of a page')
    f = download(page, '#tq-out [data-lp="pdf"][data-w="all"]'); check(npages(f) == n, 'builder: PDF %s has %d pages, %d KB' % (os.path.basename(f), npages(f), os.path.getsize(f) // 1024))
    enabled(page, '#tq-out'); f = download(page, '#tq-out [data-lp="pdf"][data-w="test"]'); check(npages(f) == n - nk, 'builder: "test only" PDF has %d pages' % npages(f))
    enabled(page, '#tq-out')
    n, nk = make('g10', 30, 4, 6, 1, True)
    check(overfull(page, '#tq-out') == 0 and page.locator('#tq-out .lp-page[data-key] ol.tq-kx').count() == 40, 'builder with explanations: %d pages, all 40 explanations, none overfull' % n)
    printed(page, '#tq-out [data-lp="print"][data-w="test"]', n - nk)
    check(not errs, 'builder: no script errors ' + '; '.join(errs[:2]))
    page.context.close()

def classroom(br, lang):
    try: api('GET', '/v1/info')
    except Exception: print('  --  no API at %s: My classes skipped' % API); return
    r = api('POST', '/v1/auth/signup', {'email': 'gv%d@example.com' % int(time.time() * 1000), 'name': 'Cô Lan', 'pw': 'a' * 64})
    tok, me = r['token'], json.dumps(json.dumps({'token': r['token'], 'teacher': r['teacher']}))
    cid = api('POST', '/v1/classes', {'name': '10A1', 'grade': '10', 'students': ['Nguyễn Văn An', 'Trần Thị Bình']}, tok)['class']['id']
    CR = {'vi': '/vi/lop-hoc/', 'en': '/classroom/'}[lang]
    ctx = br.new_context(viewport={'width': 1280, 'height': 900}, accept_downloads=True); ctx.add_init_script('localStorage.setItem("lm-teacher", %s)' % me)
    page = ctx.new_page(); errs = []; page.on('pageerror', lambda e: errs.append(str(e)))
    page.goto(SITE + CR + '#/lop/' + cid + '/giao')
    page.wait_for_selector('#nw-tree input[data-l]', state='attached', timeout=20000)
    page.click('#nw-all'); page.check('input[name="nw-mode"][value="test"]')
    page.fill('#nw-mc', '12'); page.fill('#nw-tf', '2'); page.fill('#nw-sa', '3'); page.click('#nw-go')
    page.wait_for_url('**/gui', timeout=20000); page.wait_for_selector('#cr-paperbox .lp-page', timeout=30000); enabled(page, '#cr-paperbox')
    n, nk = page.locator('#cr-paperbox .lp-page').count(), page.locator('#cr-paperbox .lp-page[data-key]').count()
    nums = page.evaluate('Array.from(document.querySelectorAll("#cr-paperbox .lp-page:not([data-key]) .tq-stem > b")).map(b => b.textContent.replace(/\\D/g, ""))')
    check(n >= 2 and nk >= 1 and page.locator('#cr-share').count() == 1, 'classes: straight after setting it, the test shows as %d pages (%d of answers) under "send"' % (n, nk))
    check(nums == [str(i) for i in range(1, 18)], 'classes: questions numbered 1..17 as on the results board')
    check(overfull(page, '#cr-paperbox') == 0, 'classes: no page overfull')
    f = download(page, '#cr-paperbox [data-lp="pdf"][data-w="all"]'); check(npages(f) == n, 'classes: PDF %s has %d pages' % (os.path.basename(f), npages(f)))
    page.click('#cr-rf'); page.wait_for_timeout(1500); check(page.locator('#cr-paperbox .lp-page').count() == n, 'classes: pages kept when the board refreshes')
    printed(page, '#cr-paperbox [data-lp="print"][data-w="all"]', n)
    code = page.url.split('#/bai/')[1].split('/')[0]
    page.goto(SITE + CR + '#/bai/' + code); page.wait_for_selector('#cr-pp', timeout=20000)
    hidden = page.locator('#cr-paperbox .lp-page').count() == 0
    page.click('#cr-pp'); page.wait_for_selector('#cr-paperbox .lp-page', timeout=30000)
    check(hidden and page.locator('#cr-paperbox .lp-page').count() == n, 'classes: on a later visit hidden, one tap shows it')
    m = br.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True); m.add_init_script('localStorage.setItem("lm-teacher", %s)' % me)
    mp = m.new_page(); mp.goto(SITE + CR + '#/bai/' + code + '/gui'); mp.wait_for_selector('#cr-paperbox .lp-page', timeout=30000); mp.wait_for_timeout(600)
    s = float(mp.evaluate('getComputedStyle(document.querySelector("#cr-paperbox .lp-pages")).getPropertyValue("--lp-s")'))
    check(s < 0.5 and mp.evaluate('document.documentElement.scrollWidth') <= 390 and mp.locator('#cr-paperbox .lp-zoom').is_visible(), 'phone: pages fit the screen (scale %.2f), zoom hint shown' % s)
    mp.locator('#cr-paperbox').screenshot(path=os.path.join(SHOTS, 'classes-phone-%s.png' % lang))
    check(not errs, 'classes: no script errors ' + '; '.join(errs[:2]))
    ctx.close(); m.close()

with sync_playwright() as p:
    br = p.chromium.launch(executable_path=CHROME)
    print_footer_layout(br)
    for lang in ('vi', 'en'):
        print(lang); builder(br, lang); classroom(br, lang)
    br.close()
print('PDFs and screenshots in', SHOTS)
print('FAILED: %d' % bad if bad else 'all ok')
sys.exit(1 if bad else 0)
