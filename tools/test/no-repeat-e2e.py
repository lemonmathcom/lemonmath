#!/usr/bin/env python3
"""Tests and worksheets made one after another do not repeat questions (not run by GitHub Actions; owner, 30/12/2026).

  npm run build && python3 -m http.server 8124 --directory dist &
  python3 tools/test/no-repeat-e2e.py [http://localhost:8124] [--shots <folder>]

Test builder: five tests from the chapter "Đạo hàm" of grade 11, no question twice; the memory line, the "đã dùng" mark, the
"Ẩn câu đã dùng" box and "Xoá ghi nhớ". Worksheet tool: five worksheets, no question twice; typing the first code again
gives the first worksheet; what the test builder used is avoided too. Needs Python Playwright and Chrome (CHROME=…).
"""
import os, re, sys
from playwright.sync_api import sync_playwright
args = sys.argv[1:]
SHOTS = args[args.index('--shots') + 1] if '--shots' in args else ''
SITE = next((a for a in args if a.startswith('http')), 'http://localhost:8124').rstrip('/')
bad = 0
def ck(ok, what):
    global bad
    bad += not ok
    print(('OK  ' if ok else 'LOI ') + what)
num = lambda s: int(re.sub(r'\D', '', s) or 0)
IDS = '''(sel) => [...document.querySelectorAll(sel)].map(q => q.textContent.replace(/^Câu \\d+\\./, '').replace(/\\s+/g, ' ').trim())'''
TICK = '''([box, name]) => { const d = [...document.querySelectorAll(box + ' details')].find(x => x.querySelector('b').textContent.trim() === name); d.querySelector('input[data-ch]').click(); }'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
    pg.goto(SITE + '/vi/giao-vien/#tq-app'); pg.wait_for_selector('#tq-grade option[value=g11]', state='attached')
    pg.select_option('#tq-grade', 'g11'); pg.wait_for_selector('#tq-tree input[data-l]', state='attached')
    ck(pg.locator('#tq-mem').is_hidden(), 'chưa ra đề nào: không có dòng ghi nhớ')
    pg.evaluate(TICK, ['#tq-tree', 'Đạo hàm'])
    for k, v in (('mc', 12), ('tf', 4), ('sa', 6)): pg.fill('#tq-n-' + k, str(v))
    pg.evaluate("document.querySelector('input[name=tq-way][value=auto]').click()")
    seen, rep = [], 0
    for t in range(5):
        pg.evaluate("document.querySelector('#tq-msg').textContent=''"); pg.click('#tq-make')
        pg.wait_for_function("document.querySelector('#tq-msg').textContent.length > 5 && document.querySelectorAll('.lp-page .tq-q').length >= 22", timeout=60000)
        q = pg.evaluate(IDS, '.lp-page .tq-q')
        ck(len(q) == 22, f'đề {t + 1}: {len(q)} câu. ' + pg.inner_text('#tq-msg')[:90])
        rep += sum(x in seen for x in q); seen += q
    ck(rep == 0, f'5 đề, {len(seen)} câu, lặp lại {rep}')
    ck(num(pg.inner_text('#tq-memp').split('nhớ')[-1].split('câu')[0]) == 110, pg.inner_text('#tq-mem'))
    pg.evaluate("document.querySelector('input[name=tq-way][value=hand]').click()")
    used = pg.locator('.tq-r.used').count(); ck(used > 0 and pg.locator('.tq-r.used .tq-used').first.is_visible(), f'danh sách: {used} dòng có dấu đã dùng')
    if SHOTS:
        pg.locator('#tq-mem').scroll_into_view_if_needed(); pg.screenshot(path=SHOTS + '/de-1.png')
        pg.locator('.tq-r.used').first.scroll_into_view_if_needed(); pg.screenshot(path=SHOTS + '/de-2.png')
    pg.check('#tq-hide'); ck(pg.locator('.tq-r.used').count() == 0, 'ẩn câu đã dùng: ' + pg.inner_text('#tq-pinfo')[:60]); pg.uncheck('#tq-hide')

    ws = ctx.new_page(); ws.on('pageerror', lambda e: errs.append('phiếu: ' + str(e)))
    ws.goto(SITE + '/vi/tien-ich/tao-phieu-bai-tap/'); ws.wait_for_selector('#ws-bg option[value=g11]', state='attached')
    ws.select_option('#ws-bg', 'g11'); ws.wait_for_selector('#ws-tree input[data-l]', state='attached')
    ck('110' in ws.inner_text('#ws-mem'), 'phiếu biết các câu của đề: ' + ws.inner_text('#ws-mem'))
    ws.evaluate(TICK, ['#ws-tree', 'Đạo hàm'])
    for k, v in (('mc', 10), ('tf', 2), ('sa', 2)): ws.fill('#ws-n-' + k, str(v))
    sheet = lambda: ws.evaluate(IDS, '#ws-paper .tq-q')
    ws.wait_for_timeout(900); ws.click('#ws-preview'); ws.wait_for_function("document.querySelectorAll('#ws-paper .tq-q').length >= 14", timeout=60000)
    first, code = sheet(), ws.input_value('#ws-seed'); allq = list(first); ck(len(first) == 14, f'phiếu 1: {len(first)} câu, mã {code}')
    ck(not set(first) & set(seen), 'phiếu 1 không trùng câu nào của 5 đề')
    ws.click('#ws-edit'); ws.fill('#ws-title', 'Phiếu thử'); ws.wait_for_timeout(900)
    ck(sheet() == first, 'đổi tiêu đề: vẫn đúng các câu đó')
    rep = 0
    for t in range(4):
        ws.click('#ws-again'); ws.wait_for_timeout(1200); q = sheet(); rep += sum(x in allq or x in seen for x in q); allq += q
    ck(rep == 0 and len(allq) == 70, f'5 phiếu, {len(allq)} câu, lặp lại {rep}. ' + ws.inner_text('#ws-msg'))
    ws.fill('#ws-seed', code); ws.wait_for_timeout(1200); ck(sheet() == first, 'nhập lại mã của phiếu 1: ra đúng phiếu 1')
    if SHOTS: ws.locator('#ws-mem').scroll_into_view_if_needed(); ws.screenshot(path=SHOTS + '/phieu.png')
    ws.reload(); ws.wait_for_function("document.querySelectorAll('#ws-tree input[data-l]').length"); ws.wait_for_timeout(1500); ck(sheet() == first, 'tải lại trang: vẫn đúng phiếu đó')
    ws.click('#ws-mem button'); ck(ws.locator('#ws-mem').is_hidden(), 'xoá ghi nhớ')
    cr = ctx.new_page(); cr.on('pageerror', lambda e: errs.append('lớp học: ' + str(e))); cr.goto(SITE + '/vi/lop-hoc/'); cr.wait_for_timeout(1500)
    ck(cr.evaluate("typeof window.lmPick.take") == 'function', 'trang Lớp học có bộ chọn câu')
    ck(not errs, f'không lỗi script {errs}')
    b.close()
print('SO LOI', bad)
sys.exit(1 if bad else 0)
