"""Screenshots for "Dẫn link và nhúng" on tool pages (21/12/2026).

    python3 tools/test/embed-shots.py <base url> <out dir>

1. The variation-table page (vi) on a computer and a phone, scrolled to the open "Dẫn link hoặc nhúng" box.
2. A test page that holds the embed code of three tools in an <iframe>, as a school site would, on a computer.
Chrome comes from $CHROME (Playwright's own otherwise).
"""
import os, sys
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
os.makedirs(out, exist_ok=True)
PC = dict(viewport={'width': 1366, 'height': 900})
PHONE = dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for name, opts in (('maytinh', PC), ('dienthoai', PHONE)):
        ctx = browser.new_context(locale='vi-VN', **opts)
        page = ctx.new_page()
        page.goto(base + '/vi/tien-ich/bang-bien-thien-bang-xet-dau/', wait_until='networkidle')
        box = page.query_selector('.tl-share')
        if box:
            page.evaluate('document.querySelector(".tl-share").open = true')
            box.scroll_into_view_if_needed()
            page.wait_for_timeout(400)
        page.screenshot(path=os.path.join(out, '1-o-dan-link-%s.png' % name))
        codes = page.evaluate('[...document.querySelectorAll(".tl-share-code")].map(t => t.value)')
        print(name, codes)
        ctx.close()
    # A pretend school page that embeds three tools with the code the box gives.
    ctx = browser.new_context(locale='vi-VN', **PC)
    page = ctx.new_page()
    frames = ''
    for slug in ('bang-bien-thien-bang-xet-dau', 'may-tinh-phan-so', 'giay-ke-o-he-truc'):
        page.goto(base + '/vi/tien-ich/' + slug + '/', wait_until='networkidle')
        code = page.evaluate('document.getElementById("tl-share-embed").value')
        frames += '<h3>Công cụ: ' + slug + '</h3>' + code.replace('https://lemonmath.com', base).replace(' loading="lazy"', '')
    test = os.path.join(out, 'trang-truong-thu.html')
    open(test, 'w', encoding='utf8').write('<!doctype html><meta charset="utf-8"><title>Trang trường (thử)</title>'
        '<body style="font-family:sans-serif;max-width:1000px;margin:20px auto"><h1>Trường THCS (trang thử)</h1>' + frames + '</body>')
    page.on('console', lambda m: print('console', m.type, m.text))
    page.on('pageerror', lambda e: print('pageerror', e))
    page.goto('file://' + test)
    page.wait_for_timeout(3000)
    page.screenshot(path=os.path.join(out, '2-nhung-tren-trang-truong.png'), full_page=True)
    for i, el in enumerate(page.query_selector_all('iframe')):
        el.scroll_into_view_if_needed()
        page.wait_for_timeout(2500)
        el.screenshot(path=os.path.join(out, '3-khung-%d.png' % (i + 1)))
    ctx.close()
    # The embed addresses opened on their own, as a phone would show them inside a narrow frame.
    ctx = browser.new_context(locale='vi-VN', viewport={'width': 600, 'height': 760})
    page = ctx.new_page()
    page.on('pageerror', lambda e: print('pageerror', e))
    for slug in ('may-tinh-phan-so', 'giay-ke-o-he-truc'):
        page.goto(base + '/vi/tien-ich/' + slug + '/?embed=1', wait_until='networkidle')
        page.wait_for_timeout(800)
        page.screenshot(path=os.path.join(out, '4-rieng-%s.png' % slug))
    ctx.close()
    browser.close()
