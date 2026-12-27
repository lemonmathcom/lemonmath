#!/usr/bin/env python3
"""Screenshots of the live class test changes of 25/12/2026 (not run by the deploy workflow).

  node tools/dev/mock-live.js &
  LIVE_DB=http://localhost:9099 OUT_DIR=/tmp/lm-dist npm run build
  python3 -m http.server 8124 --directory /tmp/lm-dist &
  CHROME=$(command -v google-chrome) python3 tools/test/live-away-shots.py http://localhost:8124 /tmp/anh

Home page box "Có mã bài kiểm tra?", teacher lobby with the minute buttons, a phone that leaves the page three times,
the "Rời trang" column on the board while running and after the end, and the minus key under a lesson's short answer.
"""
import os, sys, time
from playwright.sync_api import sync_playwright

SITE = (sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8124').rstrip('/')
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/anh'
os.makedirs(OUT, exist_ok=True)
bad = 0

def check(ok, what):
    global bad
    print(('  ok  ' if ok else '  ✗   ') + what)
    if not ok: bad += 1

LEAVE = """() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
  document.dispatchEvent(new Event('visibilitychange'));
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
  document.dispatchEvent(new Event('visibilitychange')); }"""

with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    desk = lambda: br.new_context(viewport={'width': 1280, 'height': 860}).new_page()
    phone = lambda: br.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True).new_page()

    for make, name in ((desk, 'trang-chu-may-tinh'), (phone, 'trang-chu-dien-thoai')):
        p = make()
        p.add_init_script("localStorage.setItem('lm-last', JSON.stringify({ u: '/vi/lop-9/', t: 'Lớp 9' }))")
        p.goto(SITE + '/vi/'); p.wait_for_selector('.home-continue:not([hidden])')
        check(p.locator('form.home-code').count() == 0, name + ': no code box on the home page')
        p.screenshot(path=f'{OUT}/{name}.png'); p.context.close()
    for make, name in ((desk, 'hoc-sinh-may-tinh'), (phone, 'hoc-sinh-dien-thoai')):
        p = make(); p.goto(SITE + '/vi/insight/'); p.wait_for_selector('form.in-code')
        p.screenshot(path=f'{OUT}/{name}.png'); p.context.close()

    t = desk(); t.on('dialog', lambda d: d.accept())
    t.goto(SITE + '/vi/giao-vien/')
    t.select_option('#tq-grade', 'g9')
    t.wait_for_selector('#tq-tree input[data-ch]')
    t.evaluate("document.querySelector('#tq-tree input[data-ch=\"0\"]').click()")
    for part, n in (('mc', 6), ('tf', 2), ('sa', 2)): t.fill('#tq-n-' + part, str(n))
    t.click('#tq-live'); t.wait_for_selector('.lv-lobby')
    pin = t.locator('.lv-pin').first.text_content().replace(' ', '')
    t.click('.lv-mins button[data-min="30"]')
    check(t.input_value('#lv-min') == '30', 'lobby: 30 phút sets the box')

    kids = []
    for i, nm in enumerate(['Đức Anh', 'Khánh Chi', 'Hà Vy']):
        k = phone(); k.on('dialog', lambda d: d.accept())
        if i == 0:
            k.goto(SITE + '/vi/insight/'); k.fill('form.in-code input', pin[:3] + ' ' + pin[3:]); k.click('form.in-code button')
            k.wait_for_selector('#jn-name'); check(k.input_value('#jn-pin') == pin, 'the students page box opens the join page with the code')
            k.screenshot(path=f'{OUT}/dien-thoai-vao-bai.png')
        else:
            k.goto(SITE + '/vi/vao-lop/?m=' + pin); k.wait_for_selector('#jn-name')
        k.fill('#jn-name', nm); k.click('.jn-form button'); k.wait_for_selector('.jn-wait')
        kids.append(k)
    kids[0].screenshot(path=f'{OUT}/dien-thoai-phong-cho.png')
    time.sleep(2)
    t.screenshot(path=f'{OUT}/man-chieu-phong-cho.png')
    t.click('#lv-start'); t.wait_for_selector('#lv-board')
    for k in kids: k.wait_for_selector('#jn-away')
    for k, n in zip(kids, (3, 1, 0)):
        k.locator('.jn-opts button[data-a="B"]').first.click()
        for _ in range(n): k.evaluate(LEAVE); time.sleep(0.4)
    time.sleep(1)
    kids[0].screenshot(path=f'{OUT}/dien-thoai-sau-3-lan-roi-trang.png')
    sa = kids[0].locator('.jn-sa').first
    if sa.count():
        sa.scroll_into_view_if_needed(); kids[0].screenshot(path=f'{OUT}/dien-thoai-cau-tra-loi-ngan.png')
    time.sleep(4)
    t.screenshot(path=f'{OUT}/man-chieu-dang-lam.png')
    cells = t.eval_on_selector_all('#lv-board tbody tr', 'rs => rs.map(r => r.lastElementChild.textContent)')
    check(sorted(cells) == ['0', '1', '3'], 'board counts: ' + ', '.join(cells))
    t.click('#lv-end'); t.wait_for_selector('#lv-stats .sc-stats')
    time.sleep(1)
    t.screenshot(path=f'{OUT}/man-chieu-ket-thuc.png')
    t.click('#lv-compact'); time.sleep(1)
    head = t.eval_on_selector_all('#lv-board thead th', 'hs => hs.map(h => h.textContent)')
    check(head == ['#', 'Học sinh', 'Điểm', 'Rời trang'], 'collapsed board: ' + ' | '.join(head))
    t.screenshot(path=f'{OUT}/man-chieu-thu-gon.png')

    l = phone(); l.goto(SITE + '/vi/lop-12/derivative-applications/monotonicity-extrema/')
    l.wait_for_selector('.qz-minus')
    box = l.locator('.qz-sa').first; box.scroll_into_view_if_needed()
    l.locator('.qz-sa input').first.fill('2,5'); l.locator('.qz-minus').first.click()
    check(l.locator('.qz-sa input').first.input_value() == '-2,5', 'lesson minus key')
    l.screenshot(path=f'{OUT}/bai-hoc-phim-dau-tru.png')
    br.close()

print('all passed' if not bad else f'{bad} failed')
sys.exit(1 if bad else 0)
