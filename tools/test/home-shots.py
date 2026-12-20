"""Screenshots of the top of the home page (Đầu trang chủ gọn, 20/12/2026).

    python3 tools/test/home-shots.py <base url> <label> <out dir>

Takes the first screen of /vi/ and / on a phone (390 x 844) and a computer (1366 x 900), as a new visitor and as a
returning grade 10 learner. Files: <label>-<lang>-<device>-<who>.png. Chrome comes from $CHROME (Playwright's own otherwise).
"""
import os, sys
from playwright.sync_api import sync_playwright

base, label, out = sys.argv[1].rstrip('/'), sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
DEVICES = {'dienthoai': dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True),
           'maytinh': dict(viewport={'width': 1366, 'height': 900})}
WHO = {'moi': None, 'hocsinh': {'lm-role': 'student', 'lm-grade': 'g10',
       'lm-last': '{"u": "/vi/lop-10/", "t": "Mệnh đề và tập hợp", "g": "Lớp 10", "at": 1766200000000}'}}
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for lang, path in (('vi', '/vi/'), ('en', '/')):
        for dev, opts in DEVICES.items():
            for who, store in WHO.items():
                ctx = browser.new_context(locale='vi-VN' if lang == 'vi' else 'en-GB', **opts)
                if store:
                    ctx.add_init_script('try{' + ''.join("localStorage.setItem(%r,%r);" % kv for kv in store.items()) + '}catch(e){}')
                page = ctx.new_page()
                page.goto(base + path, wait_until='networkidle')
                page.wait_for_timeout(600)
                f = os.path.join(out, '%s-%s-%s-%s.png' % (label, lang, dev, who))
                page.screenshot(path=f)
                if dev == 'dienthoai' and who == 'moi':
                    box = page.query_selector('.home-new')
                    if box:
                        box.scroll_into_view_if_needed()
                        page.screenshot(path=f.replace('.png', '-moi-bo-sung.png'))
                print(f)
                ctx.close()
    browser.close()
