#!/usr/bin/env python3
"""Lời cảm ơn (21/12/2026): chụp các chỗ có lời cảm ơn trên bản dựng thử.

  python3 -m http.server 8125 --directory /tmp/lm-dist &
  CHROME=$(command -v google-chrome) python3 tools/test/thanks-shots.py http://localhost:8125 /tmp/anh
"""
import os
import sys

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


def around(page, loc, name, pad_top=90, pad_bottom=90):
    loc.scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    vp = page.viewport_size
    b = loc.bounding_box()
    # leave the element about two thirds down the screen, below the sticky bars at the top
    page.evaluate('(y) => window.scrollTo(0, y)', max(0, page.evaluate('window.scrollY') + b['y'] - vp['height'] * 0.6))
    page.wait_for_timeout(400)
    b = loc.bounding_box()
    y0 = max(170 if b['y'] > 300 else 0, b['y'] - pad_top)
    h = min(vp['height'] - y0, b['y'] + b['height'] + pad_bottom - y0)
    page.screenshot(path=os.path.join(OUT, name + '.png'), clip={'x': 0, 'y': y0, 'width': vp['width'], 'height': h})


def text_shot(page, url, text, name, **kw):
    page.goto(SITE + url, wait_until='load')
    loc = page.locator('p', has_text=text).first
    ok = loc.count() > 0
    check(ok, f'{url}: có câu "{text}"')
    if ok:
        around(page, loc, name, **kw)


def quiz(page, url, name, text):
    page.goto(SITE + url, wait_until='load')
    qz = page.locator('.qz-submit:visible').last
    if not qz.count():
        check(False, f'{url}: không thấy nút nộp bài'); return
    box = qz.locator('xpath=ancestor::*[contains(@class,"quiz")][1]')
    # pick option A of every multiple-choice question of the last test, then hand it in
    for inp in box.locator('input[type=radio][value="A"]').all():
        try:
            inp.check(force=True)
        except Exception:
            pass
    qz.scroll_into_view_if_needed()
    try:
        qz.click(timeout=8000)
    except Exception:
        qz.evaluate('b => b.click()')
    page.wait_for_timeout(800)
    fb = page.locator('.fb').last
    ok = fb.count() > 0 and text in fb.inner_text()
    check(ok, f'{url}: nhận xét sau bài kiểm tra có câu "{text}"')
    if ok:
        t = fb.locator('.fb-thanks')
        around(page, t, name, pad_top=320, pad_bottom=160)


with sync_playwright() as p:
    br = p.chromium.launch(executable_path=CHROME)
    phone = br.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='vi-VN')
    pc = br.new_page(viewport={'width': 1280, 'height': 900}, locale='vi-VN')

    # 1. every page: a line under the slogan in the footer
    phone.goto(SITE + '/vi/', wait_until='load')
    f = phone.locator('footer .foot-thanks')
    check(f.count() == 1, 'Trang chủ: chân trang có lời cảm ơn')
    if f.count():
        around(phone, f, '1-chan-trang-dien-thoai', pad_top=140, pad_bottom=120)
    pc.goto(SITE + '/vi/', wait_until='load')
    check(pc.locator('.home-hero, main').first.inner_text().find('Cảm ơn') == -1, 'Trang chủ: phần đầu trang không thêm chữ')
    pc.goto(SITE + '/', wait_until='load')
    check('Thank you for visiting Lemonmath' in pc.locator('footer').inner_text(), 'Trang chủ tiếng Anh: chân trang có lời cảm ơn')

    # 2. after a test: lớp 10 (bạn), lớp 3 (em, with the line for parents), English
    quiz(phone, '/vi/lop-10/linear-inequalities/linear-inequality-two-variables/', '2-sau-bai-kiem-tra-lop-10', 'Cảm ơn bạn đã dành thời gian')
    quiz(phone, '/vi/lop-3/g3-clocks-calendar-money/clocks-months-years/', '3-sau-bai-kiem-tra-lop-3', 'Cảm ơn em đã dành thời gian')
    quiz(phone, '/grade-10/linear-inequalities/linear-inequality-two-variables/', '4-after-a-test-en', 'Thank you for taking the time')

    # 3. pages
    text_shot(phone, '/vi/phu-huynh/', 'Cảm ơn bố mẹ đã tin tưởng', '5-phu-huynh')
    text_shot(phone, '/vi/giao-vien/', 'Cảm ơn thầy cô đã đưa Lemonmath', '6-giao-vien')
    text_shot(phone, '/vi/lien-he/', 'Cảm ơn bạn đã dành thời gian viết', '7-lien-he')
    text_shot(phone, '/vi/gioi-thieu/', 'Cảm ơn các em học sinh', '8-gioi-thieu')
    text_shot(phone, '/parents/', 'Thank you for trusting Lemonmath', '9-parents-en')
    br.close()

log.write(f'\n{"Đạt hết" if not bad else str(bad) + " chỗ chưa đạt"}\n')
print('bad', bad)
sys.exit(1 if bad else 0)
