"""Screenshots of the Góc ôn thi pages (tools/exam-corner.js, 22/12/2026).

    python3 tools/test/exam-corner-shots.py <base url> <out dir>

Phone (390 x 844) and computer (1366 x 900), full page. A learner in Hà Nội who has ticked two lessons and has one
mistake, so the "Hôm nay" list and the province card are filled in. Chrome comes from $CHROME (Playwright's own otherwise).
"""
import json, os, sys
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
os.makedirs(out, exist_ok=True)
DEVICES = {'dienthoai': dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True),
           'maytinh': dict(viewport={'width': 1366, 'height': 900})}
STORE = {'lm-tinh': 'ha-noi',
         'lm-done': json.dumps(['entrance-exam-overview', 'review-radical-expressions']),
         'lm-5cau-g9': '__DAYS__',
         'lm-mistakes': json.dumps([{'l': 'quadratic-equations', 'q': 0, 'i': 1, 's': 'Giải phương trình', 'pick': 'A', 't': 1766300000000}])}
PAGES = [('on-thi', '/vi/on-thi/', False), ('vao-10', '/vi/on-thi/vao-10/', True), ('tot-nghiep', '/vi/on-thi/tot-nghiep-thpt/', True),
         ('len-lop-6', '/vi/on-thi/len-lop-6/', True), ('tuan-cuoi-tn', '/vi/on-thi/tot-nghiep-thpt/tuan-cuoi/', True),
         ('chuong-9', '/vi/lop-9/exam-prep-grade10/', False), ('kho-ha-noi', '/vi/on-thi/kho-de-thi/?dot=vao-10&q=H%C3%A0%20N%E1%BB%99i', False)]
import time
T = int((time.time() + 7 * 3600) // 86400)
STORE['lm-5cau-g9'] = json.dumps([T - 3, T - 2, T - 1])
PAGES += [('may-tinh-truoc', 'https://lemonmath.com/vi/on-thi/ngan-hang/tot-nghiep-thpt/de-thi-thu/', False), ('luyen-5-cau', '/vi/tien-ich/luyen-toan/?grade=g12&daily=1', False), ('may-tinh', '/vi/on-thi/ngan-hang/tot-nghiep-thpt/de-thi-thu/', False)]
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for dev, opts in DEVICES.items():
        for name, path, full in PAGES:
            ctx = browser.new_context(locale='vi-VN', timezone_id='Asia/Ho_Chi_Minh', **opts)
            ctx.add_init_script('try{' + ''.join("localStorage.setItem(%r,%r);" % kv for kv in STORE.items()) + '}catch(e){}')
            page = ctx.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(path if path.startswith('http') else base + path, wait_until='networkidle')
            if name == 'tot-nghiep':
                page.fill('[data-ec-p1]', '10')
                for i, v in enumerate(['4', '3', '2', '3']):
                    page.locator('[data-ec-p2]').nth(i).select_option(v)
                page.fill('[data-ec-p3]', '4')
                page.fill('[data-ec-goal]', '8')
            if name == 'luyen-5-cau':
                page.wait_for_timeout(4000)
            if name == 'may-tinh-truoc':  # lemonmath.com as it is now, question 14, to compare the formulas
                page.click('[data-mock-start]')
                page.wait_for_timeout(2000)
                page.locator('#cau-14').scroll_into_view_if_needed()
                page.wait_for_timeout(1500)
                print('truoc: cong thuc chua ve', page.locator('#cau-14 .lm-m').count(), 'da ve', page.locator('#cau-14 .katex').count())
            if name == 'may-tinh':
                page.check('[data-cm-toggle]')
                page.click('[data-mock-start]')
                page.wait_for_timeout(800)
                page.locator('#cau-1 input').first.check()
                page.click('[data-cm-flag]')
                page.click('[data-cm-next]')
                page.locator('#cau-2 input').first.check()
                page.click('[data-cm-go="13"]')
                page.wait_for_timeout(1500)
                print('sau: cong thuc chua ve', page.locator('#cau-14 .lm-m').count(), 'da ve', page.locator('#cau-14 .katex').count())
                print('may-tinh: so cau hien', page.locator('[data-mock-questions] [id^="cau-"]:visible').count(),
                      'nut da lam', page.locator('.cm-row .is-done').count(), 'co', page.locator('.cm-row .is-flag').count(),
                      page.locator('[data-cm-where]').inner_text())
            page.wait_for_timeout(500)
            f = os.path.join(out, 'goc-%s-%s.png' % (name, dev))
            page.screenshot(path=f, full_page=full)
            print(f, 'LỖI JS: ' + '; '.join(errors) if errors else '')
            ctx.close()
    browser.close()
