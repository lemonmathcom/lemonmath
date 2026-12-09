#!/usr/bin/env python3
"""Figures in the test PDF (assets/paper.js), in a real browser (not run by GitHub Actions).

Bug of 09/12/2026 (owner's screenshots: "Câu 6. Cho tứ diện SABC…", "Câu 4. Ở một sân bay…"): pictures of questions
taken from Word live on tai-lieu.lemonmath.com (R2, no CORS). The screen showed them, but html2canvas could not copy
them, so the PDF had a blank box where the figure should be.

  npm run build
  python3 -m http.server 8124 --directory dist &
  python3 tools/test/figure-export-e2e.py [http://localhost:8124] [--old <old paper.js>] [--shots <folder>]

Lays out those two questions with lmPaper (as the test builder and My classes do), downloads the PDF and checks that the
region of each figure on the PDF page is drawn (dark pixels), not blank; Word gets both pictures; printing waits for
them. A figure that cannot be loaded must pause PDF/Word/print with a message naming the question, and "Try again"
must recover. With --old (the paper.js before the fix) the PDF figures come out blank: the bug is reproduced.
The site's API only answers lemonmath.com, so the test passes the picture requests on as lemonmath.com.
Needs Python Playwright, Chrome (CHROME=/path/to/chrome), pdftoppm, Pillow.
"""
import json, os, subprocess, sys, tempfile
from zipfile import ZipFile
from PIL import Image
from playwright.sync_api import sync_playwright

args = sys.argv[1:]
SITE = next((a for a in args if a.startswith('http')), 'http://localhost:8124').rstrip('/')
OLD = args[args.index('--old') + 1] if '--old' in args else ''
SHOTS = args[args.index('--shots') + 1] if '--shots' in args else tempfile.mkdtemp(prefix='lm-fig-')
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
os.makedirs(SHOTS, exist_ok=True)
bad = 0
def check(ok, what):
    global bad
    print(('  ok  ' if ok else '  ✗   ') + what)
    if not ok: bad += 1

FIGURES = ['gta4ja/hinh/image769.png', 'fmxnjp/hinh/image273.png']   # "tứ diện SABC" (phần I), "sân bay" (phần II)
SETUP = """async (figures) => {
  const items = (await (await fetch('/vi/giao-vien/bank/nh/g12-1.json')).json()).items;
  const find = (name, y) => items.find((it) => it.y === y && JSON.stringify(it).includes(name));
  const mc = find(figures[0], 'mc'), tf = find(figures[1], 'tf');
  const P = window.lmDocumentParts;
  const blocks = ['<header class="tq-head"><h2>Thử hình trong đề</h2><p>Lớp 12</p></header>',
    P.heading('vi', 'mc', 1),
    '<div class="tq-q"><div class="tq-stem"><b>Câu 1.</b> ' + mc.q + '</div><div class="tq-opts c4">' +
      mc.o.map((o, n) => '<span><b>' + 'ABCD'[n] + '.</b> ' + o + '</span>').join('') + '</div></div>',
    P.heading('vi', 'tf', 1),
    '<div class="tq-q"><div class="tq-stem"><b>Câu 1.</b> ' + tf.q + '</div><div class="tq-statements">' +
      tf.o.map((o, n) => '<div><b>' + 'abcd'[n] + ')</b> ' + o + '</div>').join('') + '</div></div>'];
  const box = document.createElement('div'); box.id = 'fig-test'; document.querySelector('main').prepend(box);
  const p = window.lmPaper.make({ docs: [{ blocks }], file: 'thu-hinh', title: 'Thử hình trong đề' });
  box.appendChild(p.el);
  await p.ready;
  return true;
}"""

def picture_boxes(page):
    """each figure's box on its page, as fractions of the page (0..1), with the page number"""
    return page.evaluate("""() => Array.from(document.querySelectorAll('#fig-test .lp-page')).flatMap((pg, i) => {
      const b = pg.getBoundingClientRect();
      return Array.from(pg.querySelectorAll('.tq-stem img')).map((im) => {
        const r = im.getBoundingClientRect();
        return { page: i, x: (r.left - b.left) / b.width, y: (r.top - b.top) / b.height, w: r.width / b.width, h: r.height / b.height,
          src: im.getAttribute('data-lp-src') || im.src };
      });
    })""")

def dark_share(png, box):
    im = Image.open(png).convert('L'); W, H = im.size
    crop = im.crop((int(box['x'] * W) + 2, int(box['y'] * H) + 2, int((box['x'] + box['w']) * W) - 2, int((box['y'] + box['h']) * H) - 2))
    px = list(crop.getdata())
    return sum(1 for v in px if v < 160) / max(1, len(px))

def relay(route, fail=None):
    """the API answers lemonmath.com only: pass the request on as lemonmath.com, answer this page's origin"""
    if fail and fail in route.request.url:
        route.fulfill(status=404, body='{"error":"image_unavailable"}', headers={'access-control-allow-origin': SITE, 'content-type': 'application/json'})
        return
    headers = {**route.request.headers, 'origin': 'https://lemonmath.com'}
    response = route.fetch(headers=headers)
    route.fulfill(response=response, headers={**response.headers, 'access-control-allow-origin': SITE})

def run(pw, label, old=False, fail=None):
    br = pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
    ctx = br.new_context(accept_downloads=True, viewport={'width': 1280, 'height': 900})
    page = ctx.new_page()
    page.on('pageerror', lambda e: print('     page error:', e))
    if old: page.route('**/assets/paper.js*', lambda r: r.fulfill(path=OLD, content_type='text/javascript'))
    page.route('**/v1/worksheet-image*', lambda r: relay(r, fail))
    page.goto(SITE + '/vi/giao-vien/')
    page.wait_for_function('window.lmPaper && window.lmDocumentParts && window.lmDocument')
    page.evaluate(SETUP, FIGURES)
    return br, page

def download(page, sel):
    page.wait_for_function('!document.querySelector(%s).disabled' % json.dumps(sel), timeout=60000)
    with page.expect_download(timeout=90000) as dl: page.click(sel)
    d = dl.value; f = os.path.join(SHOTS, d.suggested_filename); d.save_as(f); return f

def pdf_figures(page, tag):
    boxes = picture_boxes(page)
    f = download(page, '#fig-test [data-lp="pdf"]')
    prefix = os.path.join(SHOTS, tag)
    subprocess.run(['pdftoppm', '-r', '110', '-png', f, prefix], check=True)
    pngs = sorted(p for p in os.listdir(SHOTS) if p.startswith(tag) and p.endswith('.png'))
    return boxes, [dark_share(os.path.join(SHOTS, pngs[b['page']]), b) for b in boxes]

with sync_playwright() as pw:
    print('Fixed paper.js:')
    br, page = run(pw, 'new')
    boxes, shares = pdf_figures(page, 'new')
    check(len(boxes) == 2, 'both figures are on the pages (%d)' % len(boxes))
    for b, s in zip(boxes, shares):
        check(s > 0.01, 'PDF draws the figure %s (dark pixels %.1f%%)' % (b['src'].split('/')[-3] + '/' + b['src'].split('/')[-1], 100 * s))
    page.screenshot(path=os.path.join(SHOTS, 'new-screen.png'), full_page=False)
    word = download(page, '#fig-test [data-lp="word"]')
    with ZipFile(word) as z:
        media = [n for n in z.namelist() if n.startswith('word/media/') and z.getinfo(n).file_size > 2000]
    check(len(media) >= 2, 'Word file has both figures (%d pictures)' % len(media))
    page.evaluate('window.print = function () { window.__printed = true; }')
    page.click('#fig-test [data-lp="print"]')
    page.wait_for_function('window.__printed === true', timeout=20000)
    loaded = page.evaluate("Array.from(document.querySelectorAll('#lp-print-area .tq-stem img')).map(i => i.complete && i.naturalWidth > 0)")
    check(len(loaded) == 2 and all(loaded), 'printing waits until both figures are drawn %s' % loaded)
    page.evaluate('window.dispatchEvent(new Event("afterprint"))')
    br.close()

    print('A figure that cannot be loaded:')
    br, page = run(pw, 'fail', fail='image769')
    page.wait_for_selector('#fig-test .lp-info.lp-warn', timeout=60000)
    msg = page.locator('#fig-test .lp-info').text_content()
    check('câu 1 (phần I)' in msg, 'the message names the question: ' + msg[:120])
    check(page.locator('#fig-test [data-lp]:not([disabled])').count() == 0, 'PDF, Word and print are paused')
    check(page.locator('#fig-test img.lp-miss').count() == 1, 'the missing figure is marked on the page')
    page.unroute('**/v1/worksheet-image*')
    page.route('**/v1/worksheet-image*', lambda r: relay(r))
    page.click('#fig-test .lp-retry')
    page.wait_for_function("document.querySelector('#fig-test [data-lp]') && !document.querySelector('#fig-test [data-lp]').disabled", timeout=60000)
    check(page.locator('#fig-test img.lp-miss').count() == 0 and page.locator('#fig-test .lp-warn').count() == 0, '"Try again" loads it and frees the buttons')
    br.close()

    if OLD:
        print('paper.js before the fix (the bug):')
        br, page = run(pw, 'old', old=True)
        boxes, shares = pdf_figures(page, 'old')
        for b, s in zip(boxes, shares):
            check(s < 0.002, 'old PDF leaves the figure %s blank (dark pixels %.2f%%)' % (b['src'].split('/')[-1], 100 * s))
        br.close()

print('Pictures and PDFs in', SHOTS)
sys.exit(1 if bad else 0)
