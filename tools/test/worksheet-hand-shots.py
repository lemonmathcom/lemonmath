"""Screenshots of Tạo phiếu bài tập with the "Chọn từng câu" option (01/01/2027), on a computer and a phone.

    python3 tools/test/worksheet-hand-shots.py <base url> <label> <out dir>

label "truoc": the top of the page as it is. Any other label: also picks a grade and a chapter in "Chọn từng câu", ticks
three questions, opens the answer of the first one, then opens the worksheet. Files: <label>-phieu-<may|dt>-*.png, and
<label>-phieu-loi.txt with the page errors (empty when there are none). Chrome from $CHROME.
"""
import os, sys
from playwright.sync_api import sync_playwright

base, label, out = sys.argv[1].rstrip('/'), sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
errors = []
SIZES = {'may': dict(viewport={'width': 1280, 'height': 900}), 'dt': dict(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)}

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for name, size in SIZES.items():
        ctx = browser.new_context(locale='vi-VN', device_scale_factor=2 if name == 'dt' else 1, **size)
        page = ctx.new_page()
        page.on('pageerror', lambda e, n=name: errors.append(n + ': ' + str(e)))
        page.goto(base + '/vi/tien-ich/tao-phieu-bai-tap/', wait_until='networkidle')
        page.wait_for_timeout(800)
        shot = lambda part: page.screenshot(path=os.path.join(out, label + '-phieu-' + name + '-' + part + '.png'))
        page.locator('.ws-set').scroll_into_view_if_needed()
        shot('1-dau')
        if label != 'truoc':
            page.click('#ws-src button[data-s="hand"]')
            page.wait_for_selector('#ws-bg option[value="g7"]', state='attached')
            page.select_option('#ws-bg', 'g7')
            page.wait_for_selector('#ws-tree input[data-ch]')
            page.locator('#ws-tree input[data-ch]').first.check()
            page.wait_for_selector('#ws-hlist .tq-r')
            rows = page.locator('#ws-hlist .tq-r .tq-rq')
            for i in (0, 2, 3):
                rows.nth(i).click()
            page.locator('#ws-hlist .tq-r .tq-rx').first.click()
            page.wait_for_timeout(600)
            page.locator('#ws-hand').scroll_into_view_if_needed()
            page.evaluate("document.getElementById('ws-hand').scrollIntoView({block: 'start'})")
            page.wait_for_timeout(300)
            shot('2-chon-cau')
            page.locator('.ws-set').scroll_into_view_if_needed()
            page.evaluate("document.querySelector('.ws-set').scrollIntoView({block: 'start'})")
            shot('3-tuy-chinh')
            page.wait_for_timeout(500)
            page.click('#ws-hsee')
            page.wait_for_selector('#ws-paper .lp-page', timeout=15000)
            page.wait_for_timeout(1200)
            page.evaluate("window.scrollTo(0, 0)")
            shot('4-phieu')
            got = page.evaluate("document.getElementById('ws-preview').textContent")
            errors.append(name + ' nút xem phiếu: ' + got) if '3' not in got else None
        # the "Chọn từng câu" link after "Ngân hàng hiện có …": the home page's "Mới bổ sung" box and the test builder's lead
        for url, sel, part in (('/vi/', '.hn-head', '5-trang-chu'), ('/vi/giao-vien/', '#tq-app', '6-tao-de')):
            try:
                page.goto(base + url, wait_until='networkidle')
                page.wait_for_timeout(800)
                el = page.locator(sel).first
                el.scroll_into_view_if_needed()
                el.screenshot(path=os.path.join(out, label + '-phieu-' + name + '-' + part + '.png'))
            except Exception as e:
                errors.append(name + ' ' + url + ': ' + str(e)[:200])
        ctx.close()
    browser.close()
with open(os.path.join(out, label + '-phieu-loi.txt'), 'w') as f:
    f.write('\n'.join(errors))
print('\n'.join(errors) or 'no page errors')
