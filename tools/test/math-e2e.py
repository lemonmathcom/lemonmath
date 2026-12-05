#!/usr/bin/env python3
"""End-to-end check of the JSXGraph and MathLive features in a real browser (not run by GitHub Actions).

  npm run build
  python3 -m http.server 8123 --directory dist &
  python3 tools/test/math-e2e.py [http://localhost:8123] [--shots <folder>]

Checks: interactive lesson graphs (open, sliders move the curve and the vertex, close), the Graphing Calculator
(sliders, roots and intersections, table, pictures), the Equation Editor (MathLive typing, LaTeX, MathJax picture),
the "Check yourself" boxes (typed and maths-keyboard answers), and that nothing is loaded from another website.
Needs Python Playwright and Chrome (CHROME=/path/to/chrome).
"""
import os, re, sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

BASE = next((a for a in sys.argv[1:] if a.startswith('http')), 'http://localhost:8123').rstrip('/')
SHOTS = sys.argv[sys.argv.index('--shots') + 1] if '--shots' in sys.argv else None
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
HOST = urlparse(BASE).netloc
bad = 0
def check(ok, what):
    global bad
    print(('  ok  ' if ok else '  ✗   ') + what)
    if not ok: bad += 1
def shot(page, name, full=True):
    if SHOTS:
        os.makedirs(SHOTS, exist_ok=True); page.screenshot(path=os.path.join(SHOTS, name + '.png'), full_page=full)

with sync_playwright() as p:
    br = p.chromium.launch(executable_path=CHROME)
    ctx = br.new_context(viewport={'width': 1280, 'height': 900}, accept_downloads=True, reduced_motion='reduce')
    page = ctx.new_page()
    errors, outside = [], set()
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
    def req(r):
        h = urlparse(r.url).netloc
        if h and h != HOST and not r.url.startswith('data:') and 'cloudflareinsights' not in h and not h.endswith('.lemonmath.com'): outside.add(h)   # pictures of bank questions are on our own tai-lieu.lemonmath.com
    page.on('request', req)

    print('Interactive lesson graphs')
    page.goto(BASE + '/vi/lop-10/functions-quadratics/quadratic-function/')
    figs = page.locator('figure[data-graph]')
    check(figs.count() >= 4, 'function graphs carry their description (%d)' % figs.count())
    check(page.locator('.lmg-btn').count() == figs.count(), 'each has an "explore" button')
    fig = page.locator('figure[data-graph*="slider"]').first
    fig.scroll_into_view_if_needed()
    fig.locator('.lmg-btn').click()
    page.wait_for_selector('.lmg-board svg', timeout=15000)
    check(fig.locator('.lmg-board svg').count() == 1 and fig.locator('.fsvg').is_hidden(), 'JSXGraph picture replaces the printed one')
    check(fig.locator('.lmg-sliders input[type=range]').count() == 3, 'three sliders a, b, c')
    path_before = page.evaluate("() => [...document.querySelectorAll('.lmg-board svg path')].map(p => p.getAttribute('d') || '').sort((a, b) => b.length - a.length)[0]")
    vertex_before = page.evaluate("() => { const t = [...document.querySelectorAll('.lmg-board .JXGtext')].find(e => e.textContent.trim() === 'I'); return t ? t.getBoundingClientRect().top : null; }")
    s = fig.locator('.lmg-sliders input[type=range]').nth(2)   # c
    s.evaluate("(el) => { el.value = 4; el.dispatchEvent(new Event('input', { bubbles: true })); }")
    page.wait_for_timeout(300)
    path_after = page.evaluate("() => [...document.querySelectorAll('.lmg-board svg path')].map(p => p.getAttribute('d') || '').sort((a, b) => b.length - a.length)[0]")
    vertex_after = page.evaluate("() => { const t = [...document.querySelectorAll('.lmg-board .JXGtext')].find(e => e.textContent.trim() === 'I'); return t ? t.getBoundingClientRect().top : null; }")
    check(path_before and path_after and path_before != path_after, 'moving slider c redraws the parabola')
    check(vertex_before is not None and vertex_after is not None and vertex_after < vertex_before - 20, 'the vertex I moves up with c (%s → %s)' % (vertex_before, vertex_after))
    check(fig.locator('output').nth(2).inner_text().replace('−', '-') in ('c = 4',), 'slider label shows c = 4: ' + fig.locator('output').nth(2).inner_text())
    shot(page, 'lesson-graph', False) if False else None
    fig.screenshot(path=os.path.join(SHOTS, 'lesson-graph.png')) if SHOTS else None
    fig.locator('[data-close]').click()
    check(fig.locator('.fsvg').is_visible() and fig.locator('.lmg-board').count() == 0, 'closing brings the printed picture back')
    page.emulate_media(media='print')
    check(page.locator('.lmg-open').first.is_hidden(), 'print: no explore button')
    page.emulate_media(media='screen')
    # 1/x-like graphs: the hyperbola in the grade 10 conics lesson has a dashed asymptote and no wrong joins; use y = ax² lesson too
    page.goto(BASE + '/vi/lop-9/g9-quadratics/function-y-equals-ax2/')
    f2 = page.locator('figure[data-graph*="slider"]').first
    f2.scroll_into_view_if_needed(); f2.locator('.lmg-btn').click(); page.wait_for_selector('.lmg-board svg', timeout=15000)
    check(f2.locator('.lmg-sliders input').count() == 1, 'grade 9: one slider a')

    print('Graphing Calculator')
    page.goto(BASE + '/vi/tien-ich/ve-do-thi-ham-so/')
    page.wait_for_selector('.lmg-board svg', timeout=15000)
    page.evaluate("localStorage.clear()")
    page.reload(); page.wait_for_selector('.lmg-board svg', timeout=15000)
    rows = page.locator('.gc-f')
    check(rows.count() == 2, 'starts with two functions')
    nums = page.evaluate("() => [...document.querySelectorAll('.lmg-board svg text')].map((t) => t.textContent.trim()).filter((t) => /^[−-]?\\d+([.,]\\d+)?$/.test(t))")
    check(len(set(nums)) >= 8 and '4' in nums and '−4' in nums, 'axis numbers are all different (' + ', '.join(sorted(set(nums))[:12]) + ')')
    page.locator('.gc-roots summary').click(); page.locator('.gc-find').click(); page.wait_for_timeout(200)
    items = page.locator('.gc-rlist li').all_inner_texts()
    txt = ' | '.join(items)
    check('x = −1' in txt and 'x = 3' in txt, 'roots of x² − 2x − 3: ' + txt[:160])
    check(any('cắt' in t and '(4; 5)' in t for t in items) and any('cắt' in t and '(−1; 0)' in t for t in items), 'x² − 2x − 3 meets x + 1 at (−1; 0) and (4; 5)')
    rows.nth(1).fill('a*x^2 + b*x + c'); page.wait_for_timeout(700)
    check(page.locator('.gc-params').is_visible() and page.locator('.gc-slider').count() == 3, 'letters a, b, c become sliders')
    rows.nth(0).fill('1/(x - 2)'); page.wait_for_timeout(700)
    check(page.locator('.gc-rerr').nth(0).is_hidden(), '1/(x - 2) is read')
    rows.nth(0).fill('x +'); page.wait_for_timeout(700)
    check(page.locator('.gc-rerr').nth(0).is_visible(), 'a broken formula shows a message')
    rows.nth(0).fill('0,5x + 1'); page.wait_for_timeout(700)
    check(page.locator('.gc-rerr').nth(0).is_hidden(), 'Vietnamese decimal comma: 0,5x + 1')
    page.locator('.gc-table summary').click(); page.locator('.gc-tform button[type=submit]').click()
    cells = page.locator('.gc-tab tbody tr').count()
    check(cells == 7 and page.locator('.gc-tab tbody tr').nth(0).inner_text().replace('\t', ' ').strip().startswith('−3'), 'table from −3 to 3: %d rows' % cells)
    with page.expect_download() as dl: page.locator('.gc-png').click()
    check(dl.value.suggested_filename == 'do-thi.png', 'PNG picture: ' + dl.value.suggested_filename)
    with page.expect_download() as dl2: page.locator('.gc-svg').click()
    svgtxt = open(dl2.value.path(), encoding='utf8').read()
    check('<svg' in svgtxt and len(svgtxt) > 2000, 'SVG picture (%d bytes)' % len(svgtxt))
    page.reload(); page.wait_for_selector('.lmg-board svg', timeout=15000)
    check(page.locator('.gc-f').nth(0).input_value() == '0,5x + 1', 'formulas kept after reload')
    shot(page, 'graphing-calculator')

    print('Graph Paper Generator')
    page.goto(BASE + '/vi/tien-ich/giay-ke-o-he-truc/'); page.wait_for_selector('#gp-out svg', timeout=15000)
    check(page.locator('#gp-out svg line').count() > 50, 'square grid preview: %d lines' % page.locator('#gp-out svg line').count())
    page.select_option('#gp-kind', 'axes'); page.select_option('#gp-per', '4'); page.fill('#gp-xmin', '-5'); page.fill('#gp-xmax', '5'); page.wait_for_timeout(300)
    check(page.locator('#gp-out svg path').count() == 8 and page.locator('#gp-out svg text', has_text='O').count() == 4, 'four Oxy grids with arrows on one page')
    check(page.locator('#gp-rings').is_hidden() and page.locator('#gp-xmin').is_visible(), 'only the settings of the chosen paper are shown')
    page.fill('#gp-title', 'Bài tập vẽ đồ thị'); page.check('#gp-header'); page.wait_for_timeout(200)
    with page.expect_download() as d5: page.locator('#gp-pdf').click()
    pdfb = open(d5.value.path(), 'rb').read()
    check(pdfb[:8] == b'%PDF-1.4' and b'/DCTDecode' in pdfb and pdfb.rstrip().endswith(b'%%EOF'), 'PDF with the Vietnamese title as a picture (%d bytes, %s)' % (len(pdfb), d5.value.suggested_filename))
    with page.expect_download() as d6: page.locator('#gp-svg').click()
    check('Bài tập vẽ đồ thị' in open(d6.value.path(), encoding='utf8').read(), 'SVG download')
    with page.expect_download() as d7: page.locator('#gp-png').click()
    pngb = open(d7.value.path(), 'rb').read()
    check(pngb[:4] == b'\x89PNG' and len(pngb) > 20000, 'PNG download (%d bytes)' % len(pngb))
    page.select_option('#gp-kind', 'unit'); page.select_option('#gp-rad', '1'); page.wait_for_timeout(200)
    labs = page.evaluate("() => [...document.querySelectorAll('#gp-out svg text')].map((t) => t.textContent)")
    check(labs.count('π/6') == labs.count('O') == 4 and '11π/6' in labs and '3π/2' in labs, 'unit circle in radians')
    page.reload(); page.wait_for_selector('#gp-out svg', timeout=15000)
    check(page.locator('#gp-kind').input_value() == 'unit' and page.locator('#gp-title').input_value() == 'Bài tập vẽ đồ thị', 'settings kept after reload')
    for kind in ['oli', 'iso', 'polar']:
        page.select_option('#gp-kind', kind); page.wait_for_timeout(200); shot(page, 'gp-' + kind, False)
    page.select_option('#gp-kind', 'axes'); page.wait_for_timeout(200); shot(page, 'graph-paper')
    page.evaluate("() => localStorage.clear()")

    print('Fraction Calculator')
    page.goto(BASE + '/vi/tien-ich/may-tinh-phan-so/'); page.wait_for_selector('#fc-ans .katex', timeout=15000)
    ann = lambda: page.evaluate("() => { const a = document.querySelector('#fc-ans annotation'); return a ? a.textContent : ''; }")
    page.fill('#fc-a', '5/6'); page.select_option('#fc-op', '+'); page.fill('#fc-b', '1/4'); page.wait_for_timeout(500)
    check(ann() == '\\dfrac{13}{12}', '5/6 + 1/4 = 13/12 (' + ann() + ')')
    steps = page.locator('#fc-steps > li').count()
    check(steps >= 4 and 'BCNN' in page.locator('#fc-steps').inner_text(), 'step-by-step solution with the common denominator (%d steps)' % steps)
    check(page.locator('#fc-pics figure').count() == 3 and page.locator('#fc-pics .fc-pie').count() == 4, 'circle pictures of 5/6, 1/4 and 13/12')
    page.locator('#fc-pk button[data-p="bar"]').click(); page.wait_for_timeout(200)
    check(page.locator('#fc-pics .fc-bar').count() == 4, 'bar pictures')
    page.fill('#fc-b', '1/0'); page.wait_for_timeout(500)
    check('khác 0' in page.locator('#fc-err').inner_text(), 'denominator 0 is refused kindly')
    page.locator('.fc-modes button[data-m="decimal"]').click(); page.fill('#fc-a', '0,8(3)'); page.wait_for_timeout(500)
    check(ann() == '\\dfrac{5}{6}', 'recurring decimal 0,8(3) = 5/6')
    page.locator('.fc-modes button[data-m="compare"]').click(); page.locator('.fc-exb').nth(1).click(); page.wait_for_timeout(300)
    check('<' in ann(), 'compare example: ' + ann())
    page.reload(); page.wait_for_selector('#fc-ans .katex', timeout=15000)
    check(page.locator('.fc-modes button[data-m="compare"]').get_attribute('aria-pressed') == 'true', 'mode kept after reload')
    shot(page, 'fraction-calculator')

    print('Probability Simulator')
    page.goto(BASE + '/vi/tien-ich/mo-phong-xac-suat/'); page.wait_for_selector('#ps-tb tr', timeout=15000)
    check(page.locator('#ps-tb tr').count() == 2 and 'Sấp' in page.locator('#ps-tb').inner_text(), 'coin: two outcomes')
    page.locator('.ps-run button[data-n="1000"]').click(); page.wait_for_timeout(200)
    check('1.000' in page.locator('#ps-count').inner_text() and page.locator('#ps-chips .ps-chip').count() == 24, '1 000 tosses, latest 24 shown')
    page.locator('.ps-kinds button[data-k="dice2"]').click(); page.locator('.ps-run button[data-n="10000"]').click(); page.wait_for_timeout(300)
    rows = page.locator('#ps-tb tr'); seven = rows.nth(5).locator('td').nth(0).inner_text()
    check(rows.count() == 11 and 1500 <= int(seven.replace('.', '')) <= 1850, 'two dice: 11 totals, total 7 about 1/6 of 10 000 (' + seven + ')')
    check(page.locator('#ps-bars rect').count() == 11 and page.locator('#ps-line polyline').count() == 1, 'bar chart and line chart')
    with page.expect_download() as d8: page.locator('#ps-csv').click()
    csvt = open(d8.value.path(), encoding='utf-8-sig').read().splitlines()
    check(csvt[0].startswith('Kết quả') and len(csvt) == 1 + 11 + 1 + 1 + 1 + 10000, 'CSV: summary and 10 000 trials (%d lines)' % len(csvt))
    page.locator('.ps-kinds button[data-k="balls"]').click(); page.fill('#ps-ed input[data-i="0"]', '0'); page.wait_for_timeout(200)
    check(page.locator('#ps-tb tr').count() == 2 and 'Đỏ' not in page.locator('#ps-tb').inner_text(), 'box without red balls: red left out')
    page.locator('.ps-kinds button[data-k="spinner"]').click(); page.locator('.ps-run button[data-n="1"]').click(); page.wait_for_timeout(200)
    check(page.locator('#ps-chips .ps-chip').count() == 1 and page.locator('#ps-rot').count() == 1, 'spinner turns once')
    page.reload(); page.wait_for_selector('#ps-tb tr', timeout=15000)
    check(page.locator('.ps-kinds button[data-k="spinner"]').get_attribute('aria-pressed') == 'true', 'experiment kept after reload')
    shot(page, 'probability-simulator')
    page.evaluate("() => localStorage.clear()")

    print('Variation Table')
    page.goto(BASE + '/vi/tien-ich/bang-bien-thien-bang-xet-dau/'); page.wait_for_selector('#vt-out svg', timeout=15000)
    page.wait_for_function("() => window.MathJax && MathJax.tex2svg && document.querySelectorAll('#vt-out svg svg').length > 5", timeout=30000)
    check(page.locator('#vt-out svg line[marker-end]').count() == 3, 'cubic template: three arrows, formulas drawn by MathJax')
    page.select_option('#vt-tpl', 'homographic'); page.wait_for_timeout(500)
    check(page.locator('#vt-out svg line[marker-end]').count() == 2 and page.locator('#vt-undo').is_visible(), 'rational template: two arrows, undo offered')
    page.locator('#vt-undo').click(); page.wait_for_timeout(300)
    check(page.locator('#vt-out svg line[marker-end]').count() == 3, 'undo brings the cubic back')
    page.locator('#vt-addc').click(); page.wait_for_timeout(300)
    check(page.locator('#vt-ed input[data-p^="xs."]').count() == 5, 'add an x mark')
    page.locator('#vt-ed [data-delc="3"]').click(); page.wait_for_timeout(300)
    page.locator('#vt-ed input[data-p="xs.1"]').fill(''); page.locator('#vt-ed input[data-p="xs.1"]').click(); page.locator('.vt-symb').nth(2).click(); page.keyboard.type('1'); page.keyboard.press('Tab'); page.wait_for_timeout(400)
    check(page.locator('#vt-ed input[data-p="xs.1"]').input_value().startswith('\\dfrac{1}'), 'symbol button inserts \\dfrac{}{} at the cursor')
    page.locator('#vt-ed input[data-u="rows.1.nodes.2"]').check(); page.wait_for_timeout(400)
    check(page.locator('#vt-ed input[data-p="rows.1.nodes.2.r.v"]').count() == 1, 'undefined point: values on both sides')
    with page.expect_download() as d9: page.locator('#vt-pdf').click()
    pdfv = open(d9.value.path(), 'rb').read()
    check(pdfv[:8] == b'%PDF-1.4' and b'/DCTDecode' in pdfv, 'PDF download (%d bytes)' % len(pdfv))
    with page.expect_download() as d10: page.locator('#vt-svg').click()
    check('<svg' in open(d10.value.path(), encoding='utf8').read()[:200], 'SVG download')
    with page.expect_download() as d11: page.locator('#vt-png').click()
    check(open(d11.value.path(), 'rb').read()[:4] == b'\x89PNG', 'PNG download')
    page.reload(); page.wait_for_selector('#vt-out svg', timeout=15000)
    check(page.locator('#vt-ed input[data-p="rows.1.nodes.2.r.v"]').count() == 1, 'table kept after reload')
    shot(page, 'variation-table')
    page.evaluate("() => localStorage.clear()")

    print('Worksheet Generator')
    page.goto(BASE + '/vi/tien-ich/tao-phieu-bai-tap/'); page.wait_for_selector('#ws-bg option[value="g10"]', state='attached', timeout=20000)
    check(page.locator('#ws-src [data-s="bank"]').get_attribute('aria-pressed') == 'true' and page.locator('.ws-empty').is_visible(), 'the question bank is the first source; an empty sheet says what to do')
    page.select_option('#ws-bg', 'g10'); page.wait_for_selector('#ws-tree input[data-ch]', timeout=20000)
    page.locator('#ws-tree input[data-ch="0"]').check(); page.wait_for_selector('.lp-pages .lp-page', timeout=20000); page.wait_for_timeout(1200)
    have = [page.locator('#ws-h-' + k).inner_text() for k in ['mc', 'tf', 'sa', 'tl']]
    check(page.locator('.lp-page .tq-q').count() == 10 and all(h.startswith('(có ') for h in have), 'grade 10, chapter 1 ticked: 10 multiple-choice questions, the counts of each kind shown (%s)' % ' '.join(have))
    page.fill('#ws-n-tf', '2'); page.fill('#ws-n-sa', '3'); page.fill('#ws-n-tl', '1'); page.check('#ws-expl'); page.select_option('#ws-versions', '2'); page.wait_for_timeout(2500)
    wt = page.locator('.lp-pages').inner_text()
    check(all(x in wt for x in ['PHẦN I.', 'PHẦN II.', 'PHẦN III.', 'PHẦN IV.', 'Mã đề 101', 'Mã đề 102', 'Đáp án mã đề 102']), 'four parts like a test, two versions, the answers of each')
    check('Câu hỏi trích từ' in wt and 'Bài học:' in wt and 'Mức độ:' in wt, 'the key names the lessons and the documents the questions come from')
    check(page.locator('.lp-page .tq-kx').count() >= 32, 'answers with explanations, question by question')
    bfirst = page.locator('.lp-page .tq-q').first.inner_text()
    page.reload(); page.wait_for_selector('.lp-pages .lp-page', timeout=20000); page.wait_for_timeout(1500)
    check(page.locator('.lp-page .tq-q').first.inner_text() == bfirst and page.locator('#ws-tree input[data-l]:checked').count() >= 1, 'after a reload: same lessons ticked, same questions')
    page.select_option('#ws-versions', '1'); page.uncheck('#ws-expl'); page.wait_for_timeout(1500)
    page.click('#ws-src [data-s="gen"]'); page.wait_for_selector('.lp-pages .lp-page .ws-q', timeout=20000); page.wait_for_timeout(800)
    check(page.locator('#ws-bg').is_hidden() and page.locator('#ws-topic').is_visible(), 'generated practice: its own settings')
    page.select_option('#ws-grade', '12'); page.wait_for_timeout(300)
    check(page.locator('#ws-topic option').evaluate_all("o => o.map(x => x.value).join()") == 'ext,integ', 'grade 12: maximum and minimum, integrals')
    page.select_option('#ws-topic', 'integ'); page.wait_for_timeout(2500)
    check(page.locator('.lp-page .ws-q').count() >= 20 and page.locator('.lp-pages .katex-error').count() == 0, 'a grade 12 sheet of integrals, every formula drawn')
    page.select_option('#ws-grade', '11'); page.wait_for_timeout(300)
    check(page.locator('#ws-topic option').evaluate_all("o => o.map(x => x.value).join()") == 'seq,log,expeq,deriv', 'grade 11: sequences, logarithms, equations, derivatives')
    page.select_option('#ws-grade', '0'); page.wait_for_timeout(200); page.select_option('#ws-topic', 'add'); page.wait_for_timeout(2500)
    check(page.locator('.lp-pages .lp-page').count() >= 2 and page.locator('.lp-page .ws-q .katex').count() >= 20, 'worksheet and answer page laid out with formulas')
    seed = page.input_value('#ws-seed'); first = page.locator('.lp-page .ws-q').first.inner_text()
    page.select_option('#ws-grade', '6'); page.wait_for_timeout(200); page.select_option('#ws-topic', 'frac'); page.select_option('#ws-versions', '2'); page.wait_for_timeout(2500)
    check('Mã đề 101' in page.locator('.lp-pages').inner_text() and 'Mã đề 102' in page.locator('.lp-pages').inner_text(), 'two versions')
    page.select_option('#ws-grade', '0'); page.wait_for_timeout(200); page.select_option('#ws-topic', 'add'); page.select_option('#ws-versions', '1'); page.fill('#ws-seed', seed); page.locator('#ws-seed').dispatch_event('change'); page.wait_for_timeout(2500)
    check(page.locator('.lp-page .ws-q').first.inner_text() == first, 'the same code makes the same worksheet again')
    with page.expect_download(timeout=60000) as d12: page.locator('.lp-bar [data-lp="pdf"]').first.click()
    check(open(d12.value.path(), 'rb').read()[:5] == b'%PDF-', 'worksheet PDF download')
    shot(page, 'worksheet-generator')
    page.goto(BASE + '/tools/worksheet-generator/'); page.wait_for_selector('#ws-src [data-s="bank"]', timeout=20000)
    page.click('#ws-src [data-s="bank"]'); page.wait_for_selector('#ws-bg option[value="g7"]', state='attached', timeout=20000); page.select_option('#ws-bg', 'g7'); page.wait_for_selector('#ws-tree input[data-ch]', timeout=20000)
    page.click('#ws-lall'); page.wait_for_selector('.lp-pages .lp-page .tq-q', timeout=20000); page.wait_for_timeout(1200)
    et = page.locator('.lp-pages').inner_text()
    check('Part I. Multiple choice' in et and page.locator('.lp-page .tq-q').count() >= 10, 'English page: questions from the English bank')
    page.evaluate("() => localStorage.clear()")

    print('Math Practice')
    phone = br.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    practice = phone.new_page()
    questions = [
        {'y': 'mc', 'q': '<p>Câu trong bài học</p>', 'o': ['1', '2', '3', '4'], 'k': 'B', 'e': '<p>Đáp số là 2.</p>'},
        {'y': 'sa', 'q': '<p>Câu bổ sung</p>', 'k': '2,5', 'e': '<p>Đáp số là 2,5.</p>'},
        {'y': 'sa', 'q': '<p>Khác mức độ</p>', 'k': '4', 'e': '<p>Đáp số là 4.</p>'},
    ]
    refs = [
        {'file': 'base', 'at': 0, 'level': 'NB', 'id': 0},
        {'file': 'base', 'at': 1, 'level': 'NB', 'id': 1, 'generated': True},
        {'file': 'base', 'at': 2, 'level': 'TH', 'id': 2, 'generated': True},
    ]
    practice.route('**/giao-vien/bank/practice/g1.json', lambda route: route.fulfill(json={
        'sources': [], 'chapters': [{'title': 'Chương 1', 'lessons': [{'title': 'Phép cộng', 'items': refs}]}]
    }))
    practice.route('**/giao-vien/bank/g1.json', lambda route: route.fulfill(json={'items': questions}))
    practice.goto(BASE + '/vi/tien-ich/luyen-toan/')
    practice.wait_for_selector('#mpb-grade option[value="g1"]', state='attached')
    practice.select_option('#mpb-grade', 'g1')
    practice.select_option('#mpb-topic', '0-0')
    practice.select_option('#mpb-level', 'NB')
    practice.fill('#mpb-count', '2')
    check(practice.get_by_role('button', name='Bài tự sinh').count() == 0, 'one practice form on mobile')
    check('2 câu phù hợp' in practice.locator('#mpb-status').inner_text(), 'only matching questions are counted')
    practice.tap('#mpb-start')
    check('Câu trong bài học' in practice.locator('#mpb-question').inner_text(), 'uses the lesson question first')
    practice.locator('input[name="mpb-pick"][value="B"]').check()
    practice.tap('#mpb-next')
    check('Câu bổ sung' in practice.locator('#mpb-question').inner_text(), 'fills the set with the matching generated question')
    practice.fill('#mpb-answer', '2.50')
    practice.tap('#mpb-submit')
    check('10 / 10' in practice.locator('#mpb-score').inner_text(), 'marks both questions and accepts a decimal point')
    for answer in practice.locator('.mpb-review').all():
        if not answer.evaluate('item => item.open'):
            answer.locator('summary').tap()
        check(answer.locator('h4 + p').is_visible(), 'worked solution is available')
    shot(practice, 'math-practice-mobile')
    phone.close()

    print('Equation Editor')
    page.goto(BASE + '/vi/tien-ich/soan-cong-thuc-toan/')
    page.wait_for_selector('math-field', timeout=20000)
    check(page.locator('math-field').count() == 1, 'MathLive field is there')
    page.wait_for_selector('.ee-prev svg', timeout=20000)
    check(page.locator('.ee-prev svg').count() == 1, 'MathJax drew the picture of the starting formula')
    page.evaluate("() => { document.querySelector('math-field').value = ''; }")
    page.locator('math-field').click(); page.wait_for_timeout(300)
    page.keyboard.type('x^2')
    page.keyboard.press('ArrowRight')
    page.keyboard.type('+1')
    page.wait_for_timeout(500)
    code = page.input_value('#ee-code')
    check(code.replace(' ', '') in ('x^2+1', 'x^{2}+1'), 'typing makes LaTeX: ' + code)
    page.locator('.ee-tpl [data-t="0"]').click(); page.wait_for_timeout(300)
    check('\\frac' in page.input_value('#ee-code'), 'fraction template inserted: ' + page.input_value('#ee-code'))
    page.fill('#ee-code', '\\int_{0}^{1} x^2\\,\\mathrm{d}x = \\dfrac{1}{3}'); page.locator('#ee-code').dispatch_event('input'); page.wait_for_timeout(900)
    check(page.locator('.ee-prev svg').count() == 1 and 'int' in page.evaluate("document.querySelector('math-field').value"), 'editing the LaTeX box updates the field and the picture')
    with page.expect_download() as d3: page.locator('.ee-svg').click()
    sv = open(d3.value.path(), encoding='utf8').read()
    check(sv.startswith('<svg') and 'path' in sv and 'currentColor' not in sv, 'SVG download is a vector picture (%d bytes)' % len(sv))
    with page.expect_download() as d4: page.locator('.ee-png').click()
    check(d4.value.suggested_filename == 'cong-thuc.png' and os.path.getsize(d4.value.path()) > 2000, 'PNG download (%d bytes)' % os.path.getsize(d4.value.path()))
    check(page.locator('.ee-hist li').count() >= 1, 'formula kept in the recent list')
    mml = page.evaluate("() => window.MathLive.convertLatexToMathMl('\\\\frac{1}{2}')")
    check('<mfrac>' in mml, 'MathML for Word: ' + mml[:60])
    shot(page, 'equation-editor')

    print('Check yourself boxes')
    page.goto(BASE + '/vi/lop-8/g8-algebraic-fractions/intro-algebraic-fractions/')
    boxes = page.locator('.box-answer')
    check(boxes.count() == 3, '3 boxes in the lesson')
    b = boxes.nth(0); b.scroll_into_view_if_needed()
    def answer(box, text):
        box.locator('.an-input').fill(text); box.locator('.an-check').click(); page.wait_for_timeout(100)
        return box.locator('.an-msg').get_attribute('class').replace('an-msg', '').strip(), box.locator('.an-msg').inner_text()
    for t, want in [('x - 3', 'no'), ('x +', 'warn'), ('', 'warn'), ('(x^2-9)/(3x+9)', 'half'), ('(x-3)/3', 'ok'), ('x/3 - 1', 'ok')]:
        cls, msg = answer(b, t)
        check(cls == want, '"%s" → %s (%s)' % (t, cls, msg[:50]))
    b3 = boxes.nth(2)
    cls, msg = answer(b3, '1/(-x-2)')
    check(cls == 'ok', 'another correct form of −1/(x + 2): ' + cls)
    b2 = boxes.nth(1)
    b2.scroll_into_view_if_needed()
    b2.locator('.an-kb').click()
    page.wait_for_selector('.box-answer >> nth=1 >> math-field', timeout=20000)
    page.evaluate("() => { const mf = document.querySelectorAll('.box-answer')[1].querySelector('math-field'); mf.value = '\\\\frac{x+1}{x}'; }")
    b2.locator('.an-check').click(); page.wait_for_timeout(150)
    check('ok' in b2.locator('.an-msg').get_attribute('class'), 'maths keyboard answer \\frac{x+1}{x} is correct: ' + b2.locator('.an-msg').inner_text())
    page.emulate_media(media='print')
    check(b2.locator('.an-form').is_hidden(), 'print: no answer form')
    page.emulate_media(media='screen')
    b.screenshot(path=os.path.join(SHOTS, 'answer-box.png')) if SHOTS else None

    print('More lessons with sliders and Check yourself')
    for path, n in [('/vi/lop-8/g8-linear-equations-functions/linear-functions-graphs/', 2), ('/vi/lop-11/trig-functions/trig-function-graphs/', 2), ('/vi/lop-11/exp-log/exp-log-functions/', 1),
                    ('/vi/lop-12/derivative-applications/monotonicity-extrema/', 1), ('/vi/lop-12/derivative-applications/asymptotes/', 2)]:
        page.goto(BASE + path)
        fig = page.locator('figure[data-graph*="slider"]').first
        fig.scroll_into_view_if_needed(); fig.locator('.lmg-btn').click()
        page.wait_for_selector('.lmg-live .lmg-board svg', timeout=15000); page.wait_for_timeout(300)
        rng = fig.locator('.lmg-sliders input[type=range]')
        before_d = fig.evaluate("(f) => [...f.querySelectorAll('.lmg-board svg path')].map((p) => p.getAttribute('d')).join('|')")
        rng.first.focus(); page.keyboard.press('ArrowRight'); page.keyboard.press('ArrowRight'); page.wait_for_timeout(300)
        after_d = fig.evaluate("(f) => [...f.querySelectorAll('.lmg-board svg path')].map((p) => p.getAttribute('d')).join('|')")
        check(rng.count() == n and before_d != after_d, path.split('/')[-2] + ': %d slider(s), the curve moves' % rng.count())
    def answer2(box, text):
        box.locator('.an-input').fill(text); box.locator('.an-check').click(); page.wait_for_timeout(120)
        return box.locator('.an-msg').get_attribute('class').replace('an-msg', '').strip()
    page.goto(BASE + '/vi/lop-11/derivatives/differentiation-rules/')
    bx = page.locator('.box-answer')
    if bx.count() == 3:
        got = [answer2(bx.nth(0), '3x^2 - 4x + 5'), answer2(bx.nth(0), '3x^2 - 4x'), answer2(bx.nth(1), '2(x^2-3)+(2x+1)*2x'), answer2(bx.nth(1), '6x^2+2x-6'), answer2(bx.nth(2), '-3/(x-1)^2')]
        check(got == ['ok', 'no', 'half', 'ok', 'ok'], 'derivatives: right, wrong, not yet simplified, right, right (' + ', '.join(got) + ')')
    else: check(False, 'derivative lesson has 3 Check yourself boxes (%d)' % bx.count())

    print('Phone')
    ph = br.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True).new_page()
    ph.on('pageerror', lambda e: errors.append(str(e)))
    for path, name in [('/vi/tien-ich/tao-phieu-bai-tap/', 'ws-phone'), ('/vi/tien-ich/luyen-toan/', 'mp-phone'), ('/vi/tien-ich/mo-phong-xac-suat/', 'ps-phone'), ('/vi/tien-ich/bang-bien-thien-bang-xet-dau/', 'vt-phone'), ('/vi/tien-ich/may-tinh-phan-so/', 'fc-phone'), ('/vi/tien-ich/giay-ke-o-he-truc/', 'gp-phone'), ('/vi/tien-ich/ve-do-thi-ham-so/', 'gc-phone'), ('/vi/tien-ich/soan-cong-thuc-toan/', 'ee-phone'), ('/vi/lop-8/g8-algebraic-fractions/intro-algebraic-fractions/', None)]:
        ph.goto(BASE + path); ph.wait_for_timeout(2500)
        w = ph.evaluate('document.documentElement.scrollWidth')
        check(w <= 392, path + ': no sideways scrolling (%d px)' % w)
        if name: shot(ph, name)
    box = ph.locator('.box-answer').first
    box.scroll_into_view_if_needed(); ph.wait_for_timeout(4000)
    check(box.locator('math-field').count() == 1, 'touch screen: the maths keyboard field comes in by itself')

    check(not outside, 'nothing loaded from other websites' + ('' if not outside else ': ' + ', '.join(sorted(outside))))
    check(not errors, 'no script errors' + ('' if not errors else ': ' + ' | '.join(errors[:6])))
    br.close()
print('\n' + ('All checks passed.' if not bad else str(bad) + ' check(s) failed.'))
sys.exit(1 if bad else 0)
