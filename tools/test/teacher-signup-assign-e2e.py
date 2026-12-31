#!/usr/bin/env python3
"""End-to-end check of two parts of "My classes" (30/12/2026, owner) in a real browser (not run on every push):

  1. sign-up by e-mail link: a teacher types an address, opens the link mailed to it (#/dang-ki/<key>), fills the form,
     gets the recovery code; a used link no longer works;
  2. a new assignment uses the question picker of "Create a test" (assets/teacher.js): lessons, numbers of questions,
     the level matrix and picking question by question, for homework and for a test.

  # the classroom API on this machine, with e-mail "on" and MAIL_DEBUG (the API answers the link key to the page)
  cd api && npx wrangler d1 migrations apply lemonmath --local
  npx wrangler dev --local --port 8787 --var PEPPER:any-test-value-long-enough --var ALLOW_LOCALHOST:1 \
     --var RESEND_API_KEY:re_not_a_real_key --var MAIL_DEBUG:1 &
  API_URL=http://127.0.0.1:8787 OUT_DIR=/tmp/lm-dist npm run build
  python3 -m http.server 8124 --directory /tmp/lm-dist &
  python3 tools/test/teacher-signup-assign-e2e.py [http://localhost:8124] [--api http://127.0.0.1:8787] [--shots <folder>]

Screenshots on a phone (390 px) and a computer (1280 px). Needs Python Playwright and Chrome (CHROME=/path/to/chrome).
"""
import json, os, sys, tempfile, time, urllib.request
from playwright.sync_api import sync_playwright

args = sys.argv[1:]
SITE = next((a for a in args if a.startswith('http') and args[args.index(a) - 1] != '--api'), 'http://localhost:8124').rstrip('/')
API = args[args.index('--api') + 1] if '--api' in args else 'http://127.0.0.1:8787'
SHOTS = args[args.index('--shots') + 1] if '--shots' in args else tempfile.mkdtemp(prefix='lm-gv-')
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
os.makedirs(SHOTS, exist_ok=True)
bad = 0
def check(ok, what):
    global bad
    print(('  ok  ' if ok else '  ✗   ') + what)
    if not ok: bad += 1
def api(method, path, body=None, tok=None):
    h = {'Content-Type': 'application/json'}
    if tok: h['Authorization'] = 'Bearer ' + tok
    req = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body is not None else None, headers=h)
    with urllib.request.urlopen(req, timeout=10) as r: return json.loads(r.read())
def shot(page, name, full=True):
    page.wait_for_timeout(400)
    page.screenshot(path=os.path.join(SHOTS, name + '.png'), full_page=full)
def wide(page): return page.evaluate('document.documentElement.scrollWidth')

PHONE = dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
DESK = dict(viewport={'width': 1280, 'height': 900})
LV = ['NB', 'TH', 'VD', 'VDC']
def lv(it):
    v = it.get('v')
    if isinstance(v, list): return max(v, key=lambda x: LV.index(x) if x in LV else -1) if v else ''
    return v or ''

def run(br):
    CR = SITE + '/vi/lop-hoc/'
    errs = []
    def ctx(opts, me=None):
        x = br.new_context(**opts)
        if me: x.add_init_script('localStorage.setItem("lm-teacher", %s)' % json.dumps(json.dumps(me)))
        pg = x.new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
        return x, pg

    print('Đăng ký bằng link gửi qua email (điện thoại)')
    email = 'gv%d@example.com' % int(time.time() * 1000)
    px, p = ctx(PHONE)
    p.goto(CR + '#/dang-ki'); p.wait_for_selector('#cr-go', timeout=20000)
    check('Gửi link đăng ký' in p.text_content('#cr-go'), 'the sign-up tab asks only for an e-mail address')
    check(p.locator('#cr-pw').count() == 0 and p.locator('#cr-gx').is_hidden(), 'no password or name boxes before the link')
    p.fill('#cr-email', email)
    with p.expect_response(lambda r: '/v1/auth/signup-link' in r.url) as resp: p.click('#cr-go')
    key = resp.value.json().get('debug_key')
    p.wait_for_function('document.querySelector("#cr-msg").textContent.indexOf("vừa gửi thư") > -1', timeout=10000)
    check(bool(key), 'the API made a link (MAIL_DEBUG gives its key to this test)')
    check(wide(p) <= 390, 'nothing wider than the phone (%d px)' % wide(p))
    shot(p, '01-dang-ky-gui-link-dien-thoai')
    p.goto(CR + '#/dang-ki/' + key); p.wait_for_selector('#cr-name', timeout=20000)
    check(p.input_value('#cr-email') == email and p.get_attribute('#cr-email', 'readonly') is not None, 'the link opens the form for that address only')
    shot(p, '02-dang-ky-mo-link-dien-thoai')
    p.fill('#cr-name', 'Cô Nguyễn Thị Lan'); p.fill('#cr-school', 'THPT Chu Văn An')
    p.fill('#cr-pw', 'matkhau123'); p.fill('#cr-pw2', 'matkhau123'); p.check('#cr-agree')
    p.click('#cr-go'); p.wait_for_selector('.cr-rc .cr-code', timeout=20000)
    check(len(p.text_content('.cr-rc .cr-code').strip()) == 14, 'the account is made and the recovery code shows')
    check(p.url.endswith('#/'), 'the used link leaves the address bar')
    shot(p, '03-dang-ky-xong-dien-thoai')
    me = p.evaluate('JSON.parse(localStorage.getItem("lm-teacher"))')
    tok = me['token']
    px.close()
    x2, p2 = ctx(PHONE)
    p2.goto(CR + '#/dang-ki/' + key); p2.wait_for_selector('.tool-msg', timeout=20000)
    check('hết hạn hoặc đã được dùng' in p2.text_content('.tool-msg') or 'đã có tài khoản' in p2.text_content('.tool-msg'), 'the same link does not work twice')
    shot(p2, '04-link-da-dung-dien-thoai', full=False)
    x2.close()
    x3, p3 = ctx(DESK)
    p3.goto(SITE + '/classroom/#/signup'); p3.wait_for_selector('#cr-go', timeout=20000)
    check('sign-up link' in p3.text_content('#cr-go'), 'English page: "Email me a sign-up link"')
    x3.close()

    print('Giao bài: chọn câu như Tạo đề (máy tính)')
    c = api('POST', '/v1/classes', {'name': '12A1', 'grade': '12', 'students': ['Nguyễn Văn An', 'Trần Thị Bình']}, tok)
    cid = c['class']['id']
    tx, t = ctx(DESK, me)
    t.goto(CR + '#/lop/' + cid + '/giao'); t.wait_for_selector('#tq-tree input[data-ch]', timeout=60000)
    check(t.input_value('#tq-grade') == 'g12', 'the picker opens on the class grade (lớp 12)')
    check(t.locator('#tq-mx').count() == 1 and t.locator('input[name="tq-way"]').count() == 2, 'the level matrix and "pick question by question" are there')
    check(t.locator('#tq-ver').is_hidden() and t.locator('#tq-make2').is_hidden(), 'no versions or "build the test" button in an assignment')
    check(t.locator('#tq-n-tl').is_hidden(), 'no written part from the bank in an assignment')
    # a test: first chapter, the computer picks 2 NB + 2 TH multiple-choice questions from the matrix
    t.check('input[name="nw-mode"][value="test"]')
    t.locator('#tq-tree input[data-ch]').first.check()
    t.click('.tq-seg label:has(input[value="auto"])')
    t.check('#tq-mx')
    t.fill('input[data-mk="mc"][data-ml="NB"]', '2'); t.fill('input[data-mk="mc"][data-ml="TH"]', '2')
    t.fill('input[data-mk="tf"][data-ml="*"]', '0'); t.fill('input[data-mk="sa"][data-ml="*"]', '0')
    t.wait_for_timeout(300)
    check(t.input_value('#tq-n-mc') == '4', 'the matrix fills "Phần I" with 4')
    shot(t, '05-giao-kiem-tra-ma-tran-may-tinh')
    t.click('#nw-go'); t.wait_for_url('**/gui', timeout=20000)
    code = t.url.split('#/bai/')[1].split('/')[0]
    a = api('GET', '/v1/assignments/' + code, None, tok)
    levels = sorted(lv(it) for it in a['items'])
    check(a['assignment']['mode'] == 'test' and [it['y'] for it in a['items']] == ['mc'] * 4, 'a test with 4 multiple-choice questions')
    check(levels == ['NB', 'NB', 'TH', 'TH'], 'by the matrix: 2 NB and 2 TH (%s)' % levels)
    check(all(it.get('lt') for it in a['items']), 'every question keeps its lesson name')
    # homework: tick three questions by hand
    t.goto(CR + '#/lop/' + cid + '/giao'); t.wait_for_selector('#tq-tree input[data-ch]', timeout=60000)
    t.locator('#tq-tree input[data-ch]').first.check()
    t.wait_for_selector('#tq-plist .tq-r', timeout=20000)
    rows = t.locator('#tq-plist .tq-r input[type=checkbox]')
    for i in range(3): rows.nth(i).check()
    t.wait_for_timeout(300)
    check('3' in t.text_content('#tq-pc'), 'three questions ticked (%s)' % t.text_content('#tq-pc'))
    shot(t, '06-giao-bai-tap-tu-chon-may-tinh')
    t.click('#nw-go'); t.wait_for_url('**/gui', timeout=20000)
    code2 = t.url.split('#/bai/')[1].split('/')[0]
    a2 = api('GET', '/v1/assignments/' + code2, None, tok)
    check(a2['assignment']['mode'] == 'home' and len(a2['items']) == 3, 'homework with exactly the 3 ticked questions')
    tx.close()

    print('Giao bài trên điện thoại')
    mx, m = ctx(PHONE, me)
    m.goto(CR + '#/lop/' + cid + '/giao'); m.wait_for_selector('#tq-tree input[data-ch]', timeout=60000)
    m.locator('#tq-tree input[data-ch]').first.check(); m.check('#tq-mx'); m.wait_for_timeout(300)
    check(wide(m) <= 390, 'nothing wider than the phone (%d px)' % wide(m))
    shot(m, '07-giao-bai-dien-thoai')
    mx.close()
    check(not errs, 'no script errors on the pages (%s)' % '; '.join(errs[:3]))

with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None)
    try: run(br)
    finally: br.close()
print('Screenshots: ' + SHOTS)
sys.exit(1 if bad else 0)
