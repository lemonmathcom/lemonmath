"""Screenshots of the student page /vi/insight/ on a phone: the top and the test-code row at the end (28/12/2026).

    python3 tools/test/insight-shots.py <base url> <label> <out dir>

Files: <label>-hocsinh-dau.png (first screen) and <label>-hocsinh-cuoi.png (end of the page). Chrome from $CHROME.
"""
import os, sys
from playwright.sync_api import sync_playwright

base, label, out = sys.argv[1].rstrip('/'), sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    ctx = browser.new_context(locale='vi-VN', viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    page = ctx.new_page()
    page.goto(base + '/vi/insight/', wait_until='networkidle')
    page.wait_for_timeout(800)
    page.screenshot(path=os.path.join(out, label + '-hocsinh-dau.png'))
    row = page.query_selector('.in-code-row') or page.query_selector('#insight-app')
    if row:
        row.scroll_into_view_if_needed()
        page.evaluate('window.scrollBy(0, 200)')
        page.wait_for_timeout(300)
    page.screenshot(path=os.path.join(out, label + '-hocsinh-cuoi.png'))
    browser.close()
