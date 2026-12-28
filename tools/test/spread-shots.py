"""Screenshots of the share row "Bạn thấy Lemonmath hữu ích?" (Gọn gàng, 27/12/2026).

    python3 tools/test/spread-shots.py <after base url> <out dir>

Takes the screen around the share row on the grade 10 page in Vietnamese and English, on a phone (390 x 844) and a
computer (1366 x 900), on lemonmath.com (truoc) and on the branch's build (sau), plus the branch's row with its small
menu open. Files: chiase-<truoc|sau>-<lang>-<device>[-mo].png. Chrome comes from $CHROME (Playwright's own otherwise).
"""
import os, sys
from playwright.sync_api import sync_playwright

after, out = sys.argv[1].rstrip('/'), sys.argv[2]
os.makedirs(out, exist_ok=True)
DEVICES = {'dienthoai': dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True),
           'maytinh': dict(viewport={'width': 1366, 'height': 900})}
CENTRE = "() => { const s = document.querySelector('.spread'); if (!s) return false; const r = s.getBoundingClientRect();" \
         " window.scrollTo(0, window.scrollY + r.top - (innerHeight - r.height) / 2); return Math.round(r.height); }"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for label, base in (('truoc', 'https://lemonmath.com'), ('sau', after)):
        for lang, path in (('vi', '/vi/lop-10/'), ('en', '/grade-10/')):
            for dev, opts in DEVICES.items():
                ctx = browser.new_context(locale='vi-VN' if lang == 'vi' else 'en-GB', **opts)
                page = ctx.new_page()
                try:
                    page.goto(base + path, wait_until='networkidle')
                except Exception as e:
                    print('skip', base + path, e); ctx.close(); continue
                page.wait_for_timeout(500)
                h = page.evaluate(CENTRE)
                page.wait_for_timeout(400)
                page.evaluate(CENTRE)
                page.wait_for_timeout(300)
                f = os.path.join(out, 'chiase-%s-%s-%s.png' % (label, lang, dev))
                page.screenshot(path=f)
                print(f, 'row height', h)
                if label == 'sau':
                    page.click('.spread-more > summary')
                    page.wait_for_timeout(300)
                    page.evaluate(CENTRE)
                    page.wait_for_timeout(300)
                    page.screenshot(path=f.replace('.png', '-mo.png'))
                ctx.close()
    browser.close()
