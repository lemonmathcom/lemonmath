#!/usr/bin/env python3
"""End-to-end check of a teacher's own papers, written answers handed in as photos and follow-up work for each student
(assets/classroom-own.js, assets/ink.js, assets/hw.js) in a real browser (not run on every push).

  # 1. the classroom API on this machine (with an R2 bucket for the photos, wrangler makes one locally)
  cd api && npm ci && npx wrangler d1 migrations apply lemonmath --local
  npx wrangler dev --local --port 8787 --var PEPPER:any-test-value-long-enough --var ALLOW_LOCALHOST:1 &
  # 2. the site, pointed at that API
  API_URL=http://127.0.0.1:8787 OUT_DIR=/tmp/lm-dist npm run build
  python3 -m http.server 8124 --directory /tmp/lm-dist &
  python3 tools/test/own-work-e2e.py [http://localhost:8124] [--api http://127.0.0.1:8787] [--shots <folder>]

Checks, in Vietnamese (the whole way) and English (the paper page): a teacher pastes a paper (the sample), saves it and
sets it for a class; a student on a phone hands in a photo of the written question; the teacher marks it with points,
a comment and the red pen; the student sees the points and the pen marks; the teacher makes follow-up work for each
student from the same assignment. Screenshots on a phone (390 px) and a computer (1280 px), light and dark.
Needs Python Playwright and Chrome (CHROME=/path/to/chrome).
"""
import base64, json, os, sys, tempfile, time, urllib.request
from playwright.sync_api import sync_playwright

args = sys.argv[1:]
SITE = next((a for a in args if a.startswith('http') and args[args.index(a) - 1] != '--api'), 'http://localhost:8124').rstrip('/')
API = args[args.index('--api') + 1] if '--api' in args else 'http://127.0.0.1:8787'
SHOTS = args[args.index('--shots') + 1] if '--shots' in args else tempfile.mkdtemp(prefix='lm-own-')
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

def photo_file(br):
    """a photo of handwritten working, drawn in the browser and saved as a JPEG file"""
    p = br.new_page()
    data = p.evaluate('''() => {
      const c = document.createElement('canvas'); c.width = 900; c.height = 1200; const x = c.getContext('2d');
      x.fillStyle = '#fbfaf4'; x.fillRect(0, 0, 900, 1200); x.strokeStyle = '#c9d6e8';
      for (let y = 80; y < 1200; y += 48) { x.beginPath(); x.moveTo(0, y); x.lineTo(900, y); x.stroke(); }
      x.fillStyle = '#1d3a8a'; x.font = 'italic 44px serif';
      ['Câu 4.', '2x - 6 = 0', '2x = 6', 'x = 3', 'Vậy x = 3.'].forEach((t, i) => x.fillText(t, 70, 150 + i * 96));
      return c.toDataURL('image/jpeg', 0.85).split(',')[1];
    }''')
    p.close()
    f = os.path.join(SHOTS, 'bai-lam.jpg'); open(f, 'wb').write(base64.b64decode(data)); return f

def run(br):
    r = api('POST', '/v1/auth/signup', {'email': 'own%d@example.com' % int(time.time() * 1000), 'name': 'Cô Lan', 'pw': 'a' * 64, 'agree': True})
    tok, me = r['token'], json.dumps(json.dumps({'token': r['token'], 'teacher': r['teacher']}))
    c = api('POST', '/v1/classes', {'name': '9A', 'grade': 'g9', 'students': ['Nguyễn Văn An', 'Trần Thị Bình', 'Lê Minh Châu']}, tok)
    cid, studs = c['class']['id'], c['students']
    CR, HW = SITE + '/vi/lop-hoc/', SITE + '/vi/lam-bai/'
    errs = []
    def ctx(opts, dark=False, teacher=True):
        x = br.new_context(color_scheme='dark' if dark else 'light', **opts)
        if teacher: x.add_init_script('localStorage.setItem("lm-teacher", %s)' % me)
        pg = x.new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('dialog', lambda d: d.accept())
        return x, pg

    print('Đề riêng của thầy cô')
    tx, t = ctx(DESK)
    t.goto(CR + '#/'); t.wait_for_selector('a[href="#/de-cua-toi"]', timeout=20000)
    check(True, 'the classroom home links to "my papers"')
    t.goto(CR + '#/de-cua-toi/moi'); t.wait_for_selector('#op-text')
    t.click('#op-sample'); t.wait_for_selector('#op-preview .own-part, #op-preview .jn-q, #op-preview li, #op-preview section', timeout=10000)
    n_prev = t.locator('#op-preview .own-qprev').count()
    check(t.locator('#op-problems .own-problems').count() == 0, 'the sample paper reads with nothing to fix')
    check('4' in (t.locator('#op-ph').text_content() or ''), 'the preview finds 4 questions (%s)' % t.locator('#op-ph').text_content())
    t.fill('#op-title', 'Kiểm tra 15 phút: phương trình')
    shot(t, '01-de-rieng-may-tinh')
    t.click('#op-save'); t.wait_for_selector('#op-give:not([hidden])', timeout=10000)
    papers = api('GET', '/v1/papers', None, tok)['papers']
    check(len(papers) == 1 and papers[0]['n'] == 4, 'saved: one paper with 4 questions')
    t.click('#op-give [data-class]'); t.wait_for_url('**/giao/de/**', timeout=10000)
    t.wait_for_function('document.querySelector("#nw-pinfo") && document.querySelector("#nw-pinfo").textContent.length > 3', timeout=10000)
    check(t.locator('#nw-bankbox').is_hidden() and t.input_value('#nw-title') == 'Kiểm tra 15 phút: phương trình', 'the new-assignment form takes the paper and its title')
    shot(t, '02-giao-de-rieng-may-tinh')
    t.click('#nw-go'); t.wait_for_url('**/gui', timeout=20000)
    code = t.url.split('#/bai/')[1].split('/')[0]
    a = api('GET', '/v1/assignments/' + code, None, tok)
    check([it['y'] for it in a['items']] == ['mc', 'tf', 'sa', 'es'] and a['items'][3]['p'] == 1, 'set for the class: mc, tf, sa and a written question worth 1 point')

    print('Học sinh nộp ảnh bài tự luận (điện thoại)')
    sx, s = ctx(PHONE, teacher=False)
    an = studs[0]
    s.goto(HW + '?m=' + code); s.wait_for_selector('#hw-sid', timeout=20000)
    s.select_option('#hw-sid', an['id'])
    if s.locator('#hw-pin').count(): s.fill('#hw-pin', an['pin'])
    s.click('#hw-go'); s.wait_for_selector('.hw-file', state='attached', timeout=20000)
    check('Phần IV' in s.content(), 'the written question sits under "Phần IV"')
    s.locator('.hw-file').first.set_input_files(photo_file(br))
    s.wait_for_selector('.hw-ph img', timeout=20000)
    check(s.locator('.hw-ph').count() == 1, 'the photo shows as a thumbnail')
    check(wide(s) <= 390, 'nothing wider than the phone (%d px)' % wide(s))
    s.locator('.hw-photos').first.scroll_into_view_if_needed()
    shot(s, '03-hoc-sinh-nop-anh-dien-thoai', full=False)
    s.click('#hw-submit'); s.wait_for_selector('#hw-res, .hw-esgot, .hw-written, .jn-score', timeout=20000)
    s.wait_for_timeout(800)
    shot(s, '04-hoc-sinh-cho-cham-dien-thoai')
    a = api('GET', '/v1/assignments/' + code, None, tok)
    at = next(x for x in a['attempts'] if x['student_id'] == an['id'])
    check(len(at.get('photos') or []) == 1 and at.get('wait') == 1, 'the teacher has one photo waiting to be marked')

    print('Thầy cô chấm (máy tính)')
    t.goto(CR + '#/bai/' + code); t.wait_for_selector('.own-bar', timeout=20000)
    check('1' in t.locator('.own-bar').text_content(), 'the board says one written answer is waiting')
    shot(t, '05-bang-diem-may-tinh')
    t.goto(CR + '#/bai/' + code + '/cham'); t.wait_for_selector('.ink-box img', timeout=20000)
    t.wait_for_function('document.querySelector(".ink-box img").complete && document.querySelector(".ink-box img").naturalWidth > 0', timeout=10000)
    t.click('.ink-t.ink-r')
    t.evaluate('window.scrollBy(0, document.querySelector(".ink-layer").getBoundingClientRect().top - 120)'); t.wait_for_timeout(300)
    box = t.locator('.ink-layer').first.bounding_box()
    y0 = box['y'] + min(box['height'], 900 - box['y']) * .45
    t.mouse.move(box['x'] + box['width'] * .15, y0); t.mouse.down()
    for k in range(1, 12): t.mouse.move(box['x'] + box['width'] * (.15 + k * .03), y0 + (k % 2) * 6, steps=2)
    t.mouse.up()
    check(t.locator('.ink-layer path').count() == 1, 'the red pen draws on the photo')
    t.click('.og-q[data-v="1"]'); t.fill('.og-c', 'Lời giải gọn, đúng. Nhớ ghi kết luận nhé!')
    shot(t, '06-cham-tu-luan-may-tinh')
    t.click('.og-save'); t.wait_for_function('document.querySelector(".og-msg") && /lưu/i.test(document.querySelector(".og-msg").textContent)', timeout=10000)
    a = api('GET', '/v1/assignments/' + code, None, tok)
    at = next(x for x in a['attempts'] if x['student_id'] == an['id'])
    check(at['essay']['3']['p'] == 1 and at['wait'] == 0 and len(at['photos'][0].get('ink') or []) == 1, 'saved: 1 point, the comment and the pen mark')

    dx, dk = ctx(PHONE, dark=True)
    dk.goto(CR + '#/bai/' + code + '/cham'); dk.wait_for_selector('#og-only', timeout=20000)
    dk.uncheck('#og-only'); dk.wait_for_selector('.ink-box img', timeout=20000); dk.wait_for_timeout(600)
    check(wide(dk) <= 390, 'marking fits a phone (%d px)' % wide(dk))
    shot(dk, '07-cham-dien-thoai-toi', full=False)
    dx.close()

    print('Học sinh xem điểm và lời phê')
    s.reload(); s.wait_for_selector('.hw-escom, .hw-esgot, .ink-box', timeout=20000); s.wait_for_timeout(1200)
    body = s.content()
    check('Nhớ ghi kết luận' in body, 'the student sees the comment')
    check(s.locator('.ink-box path').count() >= 1, 'the student sees the red pen mark on their photo')
    s.locator('.ink-box').first.scroll_into_view_if_needed()
    shot(s, '08-hoc-sinh-xem-loi-phe-dien-thoai', full=False)
    sx.close()

    print('Bài chữa riêng từng em')
    t.goto(CR + '#/bai/' + code + '/chua'); t.wait_for_selector('#fu-go', timeout=20000)
    t.wait_for_timeout(800)
    shot(t, '09-bai-chua-rieng-may-tinh')
    t.click('#fu-go'); t.wait_for_url('**/gui', timeout=20000)
    fu = t.url.split('#/bai/')[1].split('/')[0]
    f = api('GET', '/v1/assignments/' + fu, None, tok)
    check(fu != code and f['assignment'].get('own') and an['id'] in (f.get('per') or {}), 'follow-up work made, with a set of its own for An')
    tx.close()

    print('English')
    ex, e = ctx(PHONE)
    e.goto(SITE + '/classroom/#/de-cua-toi/moi'); e.wait_for_selector('#op-text', timeout=20000)
    e.click('#op-sample'); e.wait_for_timeout(800)
    check(e.locator('#op-problems .own-problems').count() == 0 and '4' in (e.locator('#op-ph').text_content() or ''), 'EN: the sample paper reads as 4 questions')
    check(wide(e) <= 390, 'EN: the paper page fits a phone (%d px)' % wide(e))
    shot(e, '10-paper-phone-en', full=False)
    ex.close()
    check(not errs, 'no script errors ' + '; '.join(errs[:3]))

with sync_playwright() as p:
    br = p.chromium.launch(executable_path=CHROME)
    run(br)
    br.close()
print('Screenshots in', SHOTS)
print('FAILED: %d' % bad if bad else 'all ok')
sys.exit(1 if bad else 0)
