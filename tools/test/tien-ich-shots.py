"""Screenshots of the 12 maths tools (Nâng cấp tiện ích, 22/12/2026).

    python3 tools/test/tien-ich-shots.py <base url> <out dir> [scenario file]

For every tool page (Vietnamese) it takes one picture on a computer (1366 × 900) and one on a phone (390 × 844),
scrolled to the tool itself, and prints the page errors it sees. With a scenario file (a small Python file that
defines STEPS = {tool slug: [(name, js, wait_ms), …]}), it also runs those steps on the computer and the phone and
takes a picture after each one, so a new feature can be shown in use. Chrome comes from $CHROME (Playwright's own
otherwise). Nothing is sent anywhere: the pages are served from the local build.
"""
import os, sys, runpy
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
steps = runpy.run_path(sys.argv[3]).get('STEPS', {}) if len(sys.argv) > 3 else {}
os.makedirs(out, exist_ok=True)
SLUGS = ['dong-ho-bam-gio', 'goi-ten-ngau-nhien', 'chia-nhom-ngau-nhien', 'giay-ke-o-he-truc', 've-do-thi-ham-so',
         'soan-cong-thuc-toan', 'may-tinh-phan-so', 'mo-phong-xac-suat', 'bang-bien-thien-bang-xet-dau', 'tao-phieu-bai-tap',
         'luyen-toan', 'bang-viet']
PC = dict(viewport={'width': 1366, 'height': 900})
PHONE = dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
errors = []
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for dev, opts in (('mt', PC), ('dt', PHONE)):
        ctx = browser.new_context(locale='vi-VN', **opts)
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append('%s %s %s' % (dev, page.url, e)))
        page.on('console', lambda m: errors.append('%s %s console: %s' % (dev, page.url, m.text)) if m.type == 'error' else None)
        page.goto(base + '/vi/tien-ich/', wait_until='networkidle')
        page.screenshot(path=os.path.join(out, '00-trang-tien-ich-%s.png' % dev))
        for i, slug in enumerate(SLUGS, 1):
            page.goto(base + '/vi/tien-ich/' + slug + '/', wait_until='networkidle')
            page.wait_for_timeout(1500)
            page.evaluate('(() => { const a = document.querySelector("#tl-app") || document.querySelector(".tl-head"); if (a) a.scrollIntoView({ behavior: "instant" }); window.scrollBy({ top: -70, behavior: "instant" }); })()')
            page.wait_for_timeout(300)
            if page.evaluate('!!(document.querySelector("#tl-app") && document.querySelector("#tl-app").hidden)'):
                errors.append('%s %s: tiện ích không hiện' % (dev, slug))
            page.screenshot(path=os.path.join(out, '%02d-%s-%s.png' % (i, slug, dev)))
            wide = page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
            if wide > 2:
                errors.append('%s %s tràn ngang %dpx' % (dev, slug, wide))
            for k, (name, js, wait) in enumerate(steps.get(slug, []), 1):
                try:
                    if js == 'RELOAD':
                        page.reload(wait_until='networkidle')
                    else:
                        page.evaluate(js)
                except Exception as e:
                    errors.append('%s %s bước %s: %s' % (dev, slug, name, e))
                page.wait_for_timeout(wait)
                page.screenshot(path=os.path.join(out, '%02d-%s-%d-%s-%s.png' % (i, slug, k, name, dev)))
        # the hub again, now that every tool has been opened once (recently used, notes)
        page.goto(base + '/vi/tien-ich/', wait_until='networkidle')
        page.wait_for_timeout(500)
        page.screenshot(path=os.path.join(out, '99-trang-tien-ich-sau-khi-dung-%s.png' % dev))
        ctx.close()
    browser.close()
print('\n'.join(errors) or 'Không có lỗi trang.')
open(os.path.join(out, 'loi.txt'), 'w', encoding='utf8').write('\n'.join(errors) or 'Không có lỗi trang.\n')
