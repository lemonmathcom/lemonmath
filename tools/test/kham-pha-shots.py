"""Screenshots of the sample "Khám phá Toán học" pages (22/12/2026, test branch only).

    python3 tools/test/kham-pha-shots.py <base url> <out dir>

Phone (390 x 844, full page) and computer (1366 x 900, first screen) of the hub and the three samples, plus the
end-of-lesson link on the grade 8 lesson. Chrome comes from $CHROME.
"""
import os, sys
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
os.makedirs(out, exist_ok=True)
PAGES = [('vi-chuyen-muc', '/vi/kham-pha/'), ('vi-lop-2-bang-nhan-5', '/vi/kham-pha/bi-mat-bang-nhan-5/'),
         ('vi-lop-6-tong-so-le', '/vi/kham-pha/bi-mat-tong-cac-so-le/'), ('vi-lop-8-khu-vuon', '/vi/kham-pha/khu-vuon-rong-nhat/'),
         ('en-hub', '/discover/'), ('en-grade-8-garden', '/discover/the-biggest-garden/')]
DEVICES = {'dienthoai': dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True),
           'maytinh': dict(viewport={'width': 1366, 'height': 900})}
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for dev, opts in DEVICES.items():
        ctx = browser.new_context(locale='vi-VN', **opts)
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        for name, path in PAGES:
            page.goto(base + path, wait_until='networkidle')
            page.wait_for_timeout(500)
            f = os.path.join(out, '%s-%s.png' % (name, dev))
            page.screenshot(path=f, full_page=(dev == 'dienthoai'))
            print(f)
        page.goto(base + '/vi/', wait_until='networkidle')
        link = page.query_selector('a[href*="kham-pha"]')
        print('footer link on /vi/:', bool(link))
        # the grade 8 lesson that the garden discovery extends
        page.goto(base + '/vi/lop-8/g8-special-identities/squares-identities/', wait_until='networkidle')
        row = page.query_selector('a.jr-link[href*="kham-pha"]')
        if row:
            row.scroll_into_view_if_needed()
            page.wait_for_timeout(300)
            page.screenshot(path=os.path.join(out, 'vi-bai-hoc-lop-8-dong-kham-pha-%s.png' % dev))
        print('lesson link:', bool(row))
        print('page errors:', errors)
        ctx.close()
    browser.close()
