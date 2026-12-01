#!/usr/bin/env python3
"""End-to-end check of the Whiteboard (Bảng viết) in a real browser (not run by GitHub Actions).

  npm run build
  python3 -m http.server 8123 --directory dist &
  python3 tools/test/whiteboard-e2e.py [http://localhost:8123] [--shots <folder>]

Checks: pen (mouse, stylus with pressure, finger), shapes, text in Vietnamese, the eraser (only what it touches),
select / recolour / delete / duplicate, undo and redo, formulas (MathJax, edit again), coordinate grid with a graph,
pictures, board colours (ink turns white), pages, zoom (wheel, buttons, pinch), the hand resting on a tablet,
saving on this device and after a reload, save / open a board file, PNG and PDF downloads, full screen, phone layout,
and that nothing is loaded from another website. Needs Python Playwright, Chrome (CHROME=/path/to/chrome), pdfinfo.
"""
import json, math, os, re, subprocess, sys, tempfile
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

BASE = next((a for a in sys.argv[1:] if a.startswith('http')), 'http://localhost:8123').rstrip('/')
SHOTS = sys.argv[sys.argv.index('--shots') + 1] if '--shots' in sys.argv else None
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
HOST = urlparse(BASE).netloc
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TMP = tempfile.mkdtemp(prefix='wb-e2e-')
bad = 0
def check(ok, what):
    global bad
    print(('  ok  ' if ok else '  ✗   ') + what)
    if not ok: bad += 1
def shot(page, name, full=False):
    if SHOTS:
        os.makedirs(SHOTS, exist_ok=True); page.screenshot(path=os.path.join(SHOTS, name + '.png'), full_page=full)

N = '__lmWB.fc.getObjects().length'
KINDS = '__lmWB.fc.getObjects().map(o => o.lmK)'

with sync_playwright() as p:
    br = p.chromium.launch(executable_path=CHROME)
    ctx = br.new_context(viewport={'width': 1280, 'height': 900}, accept_downloads=True, reduced_motion='reduce')
    page = ctx.new_page()
    errors, outside = [], set()
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
    def req(r):
        h = urlparse(r.url).netloc
        if h and h != HOST and not r.url.startswith('data:') and 'cloudflareinsights' not in h: outside.add(h)
    page.on('request', req)
    cdp = ctx.new_cdp_session(page)

    page.goto(BASE + '/vi/tien-ich/bang-viet/')
    page.wait_for_function('window.__lmWB', timeout=20000)
    st = page.locator('.wb-stage').bounding_box()
    SX, SY = st['x'], st['y']
    def at(x, y): return SX + x, SY + y
    def drag(points, steps=1):
        page.mouse.move(*at(*points[0])); page.mouse.down()
        for q in points[1:]: page.mouse.move(*at(*q), steps=steps)
        page.mouse.up()
    def screen_of(expr):   # centre of an object on screen
        x, y = page.evaluate('(() => { const o = ' + expr + ', c = o.getCenterPoint(), v = __lmWB.fc.viewportTransform; return [c.x * v[0] + v[4], c.y * v[3] + v[5]]; })()')
        return SX + x, SY + y

    print('Opening')
    check(page.locator('.wb-load').is_hidden(), 'the board loads (Fabric and perfect-freehand from this site)')
    check(page.locator('.wb-bar [data-tool]').count() == 10, 'ten tools on the toolbar')
    check(page.locator('[data-tool="pen"]').get_attribute('aria-pressed') == 'true', 'the pen is ready the first time')
    check(page.locator('.wb-empty').is_visible(), 'an empty board says how to start')
    check(page.evaluate("getComputedStyle(document.querySelector('.wb-bgc')).display") != 'none' and page.locator('.wb-grid').input_value() == 'square', 'squared board by default')

    print('Pen, shapes, text')
    drag([(100 + i * 10, 120 + 30 * math.sin(i / 3)) for i in range(30)])
    check(page.evaluate(KINDS) == ['ink'], 'a mouse stroke becomes one ink object')
    check(page.locator('.wb-empty').is_hidden(), 'the start hint goes away')
    # a stylus: pressure from 0.2 to 1 gives a thicker line where it presses harder
    x0, y0 = at(100, 220)
    cdp.send('Input.dispatchMouseEvent', {'type': 'mousePressed', 'x': x0, 'y': y0, 'button': 'left', 'buttons': 1, 'clickCount': 1, 'pointerType': 'pen', 'force': 0.2})
    for i in range(1, 40):
        cdp.send('Input.dispatchMouseEvent', {'type': 'mouseMoved', 'x': x0 + i * 8, 'y': y0, 'button': 'left', 'buttons': 1, 'pointerType': 'pen', 'force': 0.2 + 0.8 * i / 39})
    cdp.send('Input.dispatchMouseEvent', {'type': 'mouseReleased', 'x': x0 + 320, 'y': y0, 'button': 'left', 'buttons': 0, 'clickCount': 1, 'pointerType': 'pen', 'force': 0})
    widths = page.evaluate("""(() => { const o = __lmWB.fc.getObjects()[1]; if (!o) return null; const pts = o.path.flatMap(c => c.length > 2 ? [[c[c.length - 2], c[c.length - 1]]] : []);
      const band = (x0, x1) => { const ys = pts.filter(q => q[0] >= x0 && q[0] <= x1).map(q => q[1]); return ys.length ? Math.max(...ys) - Math.min(...ys) : 0; };
      const xs = pts.map(q => q[0]), a = Math.min(...xs), b = Math.max(...xs); return [band(a + 20, a + 60), band(b - 60, b - 20)]; })()""")
    check(widths and widths[1] > widths[0] * 1.4, 'stylus: the line gets thicker as the pressure grows (%s)' % widths)
    for k, box in [('rect', [(420, 80), (560, 180)]), ('ellipse', [(600, 80), (720, 180)]), ('tri', [(760, 80), (880, 180)]), ('rtri', [(420, 220), (520, 320)]), ('line', [(600, 220), (720, 300)]), ('arrow', [(760, 300), (880, 220)])]:
        page.click('.wb-caret'); page.click('[data-shape="%s"]' % k)
        drag(box, steps=5)
    check(page.evaluate(KINDS)[2:] == ['shape'] * 6, 'six shapes from the shape menu')
    check(page.locator('.wb-shape').get_attribute('title') == 'Mũi tên (A)', 'the shape button shows the last shape')
    page.click('.wb-caret'); page.click('[data-shape="rect"]')
    page.click('.wb-fill'); page.click('.wb-dash')
    page.keyboard.down('Shift'); drag([(420, 360), (500, 420)], steps=5); page.keyboard.up('Shift')
    sq = page.evaluate("(() => { const o = __lmWB.fc.getObjects().at(-1); const b = o.getBoundingRect(); return { w: b.width, h: b.height, fill: o.fill, dash: !!o.strokeDashArray, lmF: o.lmF }; })()")
    check(abs(sq['w'] - sq['h']) < 0.5 and sq['dash'] and sq['lmF'] and sq['fill'].startswith('rgba('), 'Shift gives a square; dashed and lightly filled')
    page.click('.wb-fill'); page.click('.wb-dash')
    page.click('[data-tool="text"]')
    page.mouse.click(*at(100, 420))
    page.keyboard.type('Tam giác ABC vuông tại A, đường cao AH')
    page.mouse.click(*at(950, 560))
    txt = page.evaluate("__lmWB.fc.getObjects().filter(o => o.lmK === 'text').map(o => o.text)")
    check(txt == ['Tam giác ABC vuông tại A, đường cao AH'], 'Vietnamese text typed on the board')
    check(page.locator('.wb-bar [data-tool="select"]').get_attribute('aria-pressed') == 'true', 'after the text, the Select tool is on')
    shot(page, 'wb-1-drawing')

    print('Eraser, select, undo')
    page.click('[data-tool="pen"]')
    drag([(950, 100), (1080, 300)], steps=12)   # a long diagonal stroke
    n0 = page.evaluate(N)
    page.click('[data-tool="eraser"]')
    drag([(1060, 120), (1070, 130)], steps=3)   # inside its box, far from the line
    check(page.evaluate(N) == n0, 'the eraser leaves a stroke it does not touch (even inside its box)')
    drag([(990, 200), (1050, 200)], steps=6)
    check(page.evaluate(N) == n0 - 1, 'the eraser takes away the stroke it crosses')
    page.click('.wb-undo')
    page.wait_for_function('%s === %d' % (N, n0))
    check(True, 'undo brings it back')
    page.click('.wb-redo')
    page.wait_for_function('%s === %d' % (N, n0 - 1))
    check(True, 'redo takes it away again')
    page.click('.wb-bar [data-tool="select"]')
    page.mouse.click(*at(420, 130))   # left side of the rectangle
    check(page.evaluate("(__lmWB.fc.getActiveObject() || {}).lmK") == 'shape', 'clicking the edge of a rectangle selects it')
    check(page.locator('.wb-selbar').is_visible(), 'the selection buttons appear')
    page.click('.wb-sw[data-c="1"]')
    check(page.evaluate("__lmWB.fc.getActiveObject().stroke") == '#E03131', 'a colour applies to what is selected')
    page.keyboard.press('Control+d')
    page.wait_for_function('%s === %d' % (N, n0))
    check(True, 'Ctrl+D duplicates')
    page.keyboard.press('Delete')
    check(page.evaluate(N) == n0 - 1, 'Delete removes the selection')
    page.click('.wb-sw[data-c="0"]')

    print('Formula')
    page.click('[data-tool="tex"]')
    page.wait_for_selector('.wb-dlg:not([hidden]) .wb-tex')
    page.wait_for_selector('.wb-mf math-field', timeout=20000)
    check(True, 'the formula box opens with the maths keyboard field (MathLive)')
    page.fill('.wb-tex', r'x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}')
    page.dispatch_event('.wb-tex', 'input')
    page.click('.wb-ok')
    page.wait_for_function("__lmWB.fc.getObjects().some(o => o.lmK === 'tex')", timeout=20000)
    tex = page.evaluate("(() => { const o = __lmWB.fc.getObjects().find(o => o.lmK === 'tex'); return { tex: o.lmTex, w: o.getScaledWidth(), h: o.getScaledHeight(), png: o.getSrc().startsWith('data:image/png') }; })()")
    check(tex['tex'].startswith('x_{1,2}') and 120 < tex['w'] < 600 and 30 < tex['h'] < 160, 'the formula is on the board at a readable size (%dx%d)' % (tex['w'], tex['h']))
    check(tex['png'], 'kept as a sharp PNG picture inside the board')
    page.mouse.dblclick(*screen_of("__lmWB.fc.getObjects().find(o => o.lmK === 'tex')"))
    page.wait_for_selector('.wb-dlg:not([hidden])')
    check(page.input_value('.wb-tex').startswith('x_{1,2}') and page.locator('.wb-ok').inner_text() == 'Cập nhật', 'double-click opens it again for editing')
    page.fill('.wb-tex', r'\Delta = b^2 - 4ac'); page.dispatch_event('.wb-tex', 'input')
    page.click('.wb-ok')
    page.wait_for_function("__lmWB.fc.getObjects().find(o => o.lmK === 'tex').lmTex.startsWith('\\\\Delta')")
    check(page.locator('.wb-dlg').is_hidden(), 'updated in place')
    page.click('[data-tool="tex"]'); page.wait_for_selector('.wb-dlg:not([hidden])')
    page.fill('.wb-tex', r'\frac{1}{'); page.dispatch_event('.wb-tex', 'input'); page.click('.wb-ok')
    page.wait_for_function("document.querySelector('.wb-dlg-err').textContent.length > 0", timeout=20000)
    check(True, 'a broken formula is reported, nothing is added')
    page.click('.wb-cancel')

    print('Coordinate grid')
    page.click('[data-tool="axes"]'); page.wait_for_selector('.wb-dlg:not([hidden]) .wb-fns')
    page.fill('.wb-x0', '-2'); page.fill('.wb-x1', '4'); page.fill('.wb-y0', '-4'); page.fill('.wb-y1', '3')
    page.fill('.wb-fns', 'y = x^2 - 2x - 3; 2x + 1')
    page.click('.wb-ok')
    page.wait_for_function("__lmWB.fc.getObjects().some(o => o.lmK === 'axes')")
    ax = page.evaluate("(() => { const g = __lmWB.fc.getObjects().find(o => o.lmK === 'axes'); const ks = g.getObjects(); return { n: ks.length, curves: ks.filter(k => k.lmC === 2 || k.lmC === 1).length, labels: ks.filter(k => k.text).map(k => k.text) }; })()")
    check(ax['curves'] == 2, 'two graphs drawn on the grid')
    check('O' in ax['labels'] and '−2' in ax['labels'] and '4' in ax['labels'], 'axes numbered, Vietnamese minus sign, origin O')
    page.click('[data-tool="axes"]'); page.wait_for_selector('.wb-dlg:not([hidden]) .wb-fns')
    page.fill('.wb-fns', 'x^2 + k'); page.click('.wb-ok')
    try: page.wait_for_function("document.querySelector('.wb-dlg-err').textContent.includes('biến x')", timeout=5000); refused = True
    except Exception: refused = False; print('     dialog:', page.evaluate("[document.querySelector('.wb-dlg').hidden, (document.querySelector('.wb-fns') || {}).value, document.querySelector('.wb-dlg-err').textContent, __lmWB.fc.getObjects().filter(o => o.lmK === 'axes').length]"))
    check(refused, 'a function with another letter is refused, with the reason')
    if not page.locator('.wb-dlg').is_hidden(): page.click('.wb-cancel')
    page.click('[data-tool="eraser"]')
    page.evaluate("(() => { const v = __lmWB.fc.viewportTransform, g = __lmWB.fc.getObjects().find(o => o.lmK === 'axes'); g.set({ left: (950 - v[4]) / v[0], top: (430 - v[5]) / v[0] }); g.setCoords(); __lmWB.fc.requestRenderAll(); })()")   # an empty corner of the board
    g = screen_of("__lmWB.fc.getObjects().find(o => o.lmK === 'axes')")
    nt = page.evaluate(N)
    page.mouse.move(g[0] - 60, g[1] - 20); page.mouse.down(); page.mouse.move(g[0] + 60, g[1] + 20, steps=6); page.mouse.up()
    check(page.evaluate("__lmWB.fc.getObjects().some(o => o.lmK === 'axes')") and page.evaluate(N) == nt, 'the eraser does not wipe out a coordinate grid')

    print('Pictures')
    page.set_input_files('.wb-imgf', os.path.join(ROOT, 'assets', 'icons', 'icon-512.png'))
    page.wait_for_function("__lmWB.fc.getObjects().some(o => o.lmK === 'img')")
    im = page.evaluate("(() => { const o = __lmWB.fc.getObjects().find(o => o.lmK === 'img'); return { id: o.lmImg, w: o.getScaledWidth() }; })()")
    check(im['id'] and 100 < im['w'] <= 512, 'a picture is inserted, fitted to the view')
    saved = page.evaluate("(() => { const b = __lmWB.board(); return { refs: JSON.stringify(b.pages).includes('lmimg:'), inline: Object.keys(b.imgs).length }; })()")
    check(saved['refs'] and saved['inline'] == 1, 'the picture is stored once, the page points to it')
    page.keyboard.press('Delete')
    shot(page, 'wb-2-formula-grid')

    print('Board colours and lines')
    page.select_option('.wb-theme', 'chalk')
    page.wait_for_function("__lmWB.fc.getObjects().find(o => o.lmK === 'tex').lmTh === 'D'", timeout=20000)
    col = page.evaluate("(() => { const os = __lmWB.fc.getObjects(); const ink = os.find(o => o.lmK === 'ink'); const g = os.find(o => o.lmK === 'axes'); const t = os.find(o => o.lmK === 'text'); return [ink.fill, t.fill, g.getObjects().find(k => k.text).fill]; })()")
    check(col == ['#F8F9FA'] * 3, 'black ink, text and the grid labels turn white on the green board')
    px = page.evaluate("(() => { const c = document.querySelector('.wb-bgc'), d = c.getContext('2d').getImageData(3, 3, 1, 1).data; return [d[0], d[1], d[2]]; })()")
    check(px[1] > px[0] and px[1] > px[2] and px[1] < 90, 'the board itself is green (%s)' % px)
    page.select_option('.wb-grid', 'oli')
    lines = page.evaluate("(() => { const c = document.querySelector('.wb-bgc'), x = Math.floor(c.width / 2), d = c.getContext('2d').getImageData(x, 0, 1, c.height).data; let n = 0, prev = d[1]; for (let i = 4; i < d.length; i += 4) { if (Math.abs(d[i + 1] - prev) > 6) n++; prev = d[i + 1]; } return n; })()")
    check(lines > 30, 'ô li lines are drawn under the writing')
    shot(page, 'wb-3-chalk-oli')
    page.select_option('.wb-theme', 'white'); page.select_option('.wb-grid', 'square')
    page.wait_for_function("__lmWB.fc.getObjects().find(o => o.lmK === 'ink').fill === '#1E1E24'")
    check(True, 'and back to black on the white board')

    print('Zoom, pan, pages')
    z0 = page.evaluate('__lmWB.fc.getZoom()')
    page.mouse.move(*at(500, 300)); page.keyboard.down('Control'); page.mouse.wheel(0, -300); page.keyboard.up('Control')
    z1 = page.evaluate('__lmWB.fc.getZoom()')
    check(z1 > z0 * 1.3 and page.locator('.wb-zl').inner_text() == '%d%%' % round(z1 * 100), 'Ctrl + wheel zooms in; the label follows (%s)' % page.locator('.wb-zl').inner_text())
    v0 = page.evaluate('__lmWB.fc.viewportTransform.slice()')
    page.mouse.wheel(0, 200)
    check(page.evaluate('__lmWB.fc.viewportTransform[5]') < v0[5] - 100, 'the wheel alone moves the board')
    nb = page.evaluate(N)
    page.keyboard.down(' '); drag([(300, 300), (400, 350)], steps=4); page.keyboard.up(' ')
    check(page.evaluate(N) == nb and abs(page.evaluate('__lmWB.fc.viewportTransform[4]') - v0[4] - 100) < 2, 'Space + drag moves the board, draws nothing')
    page.click('.wb-fit')
    check(page.evaluate('__lmWB.fc.getZoom()') <= 2, 'Show everything')
    n1 = page.evaluate(N)
    page.click('.wb-padd')
    page.wait_for_function("document.querySelector('.wb-pno').textContent === 'Trang 2/2'")
    check(page.evaluate(N) == 0, 'a new empty page')
    page.click('[data-tool="pen"]'); drag([(200, 200), (300, 260)], steps=4)
    page.click('.wb-pprev'); page.wait_for_function("document.querySelector('.wb-pno').textContent === 'Trang 1/2'")
    check(page.evaluate(N) == n1, 'page 1 kept everything')
    page.keyboard.press('PageDown'); page.wait_for_function("document.querySelector('.wb-pno').textContent === 'Trang 2/2'")
    check(page.evaluate(N) == 1, 'PageDown goes to page 2, with its stroke')

    print('Kept on this device')
    page.wait_for_timeout(900)
    page.reload(); page.wait_for_function('window.__lmWB')
    page.wait_for_function("document.querySelector('.wb-pno').textContent === 'Trang 2/2'")
    check(page.evaluate(N) == 1, 'after a reload: same page, same strokes')
    page.click('.wb-pprev'); page.wait_for_function("document.querySelector('.wb-pno').textContent === 'Trang 1/2'")
    kinds = page.evaluate(KINDS)
    check(kinds.count('tex') == 1 and kinds.count('axes') == 1 and kinds.count('text') == 1, 'formula, grid and text come back too')

    print('Files')
    with page.expect_download() as dl:
        page.click('.wb-file summary'); page.click('[data-act="save"]')
    fpath = os.path.join(TMP, dl.value.suggested_filename); dl.value.save_as(fpath)
    data = json.load(open(fpath, encoding='utf-8'))
    check(dl.value.suggested_filename.startswith('bang-viet-') and data['app'] == 'lemonmath-whiteboard' and len(data['pages']) == 2, 'board saved as a .json file (%s)' % dl.value.suggested_filename)
    with page.expect_download(timeout=60000) as dl:
        page.click('.wb-file summary'); page.click('[data-act="pdf"]')
    pdf = os.path.join(TMP, 'b.pdf'); dl.value.save_as(pdf)
    info = subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout
    check(bool(re.search(r'Pages:\s+2\b', info)) and bool(re.search(r'Page size:.*\(A4\)', info)), 'PDF with one A4 page per board page')
    with page.expect_download(timeout=60000) as dl:
        page.click('.wb-file summary'); page.click('[data-act="png"]')
    png = os.path.join(TMP, 'b.png'); dl.value.save_as(png)
    check(open(png, 'rb').read(8) == b'\x89PNG\r\n\x1a\n' and dl.value.suggested_filename.endswith('-trang-1.png'), 'PNG of this page')
    page.click('.wb-pdel'); page.click('.wb-pdel')   # press twice: page 1 goes
    page.wait_for_function("document.querySelector('.wb-pno').textContent === 'Trang 1/1'")
    check(page.evaluate(N) == 1, 'deleting a page needs a second press, then the other page remains')
    page.set_input_files('.wb-boardf', fpath)
    page.wait_for_function("document.querySelector('.wb-pno').textContent === 'Trang 1/2'")
    check(page.evaluate("__lmWB.fc.getObjects().some(o => o.lmK === 'tex')"), 'opening the saved file brings the whole board back')
    check(page.locator('.wb-status .wb-link').count() == 1, 'with a way back to the board that was there')
    bogus = os.path.join(TMP, 'x.json'); open(bogus, 'w').write('{"pages": [1]}')
    page.set_input_files('.wb-boardf', bogus)
    try: page.wait_for_function("document.querySelector('.wb-status').textContent.includes('không phải bảng viết')", timeout=5000); refused = True
    except Exception: refused = False
    check(refused, 'a file that is not a board is refused')

    print('Geometry')
    page.click('.wb-padd'); page.wait_for_function("document.querySelector('.wb-pno').textContent.endsWith('/3')")
    gpage = page.locator('.wb-pno').inner_text()
    page.select_option('.wb-grid', 'square')
    def gat(x, y):
        page.evaluate("document.querySelector('.wb-stage').scrollIntoView({ block: 'start', behavior: 'instant' })")
        b = page.locator('.wb-stage').bounding_box(); return b['x'] + 1 + x, b['y'] + 1 + y
    def gtool(k):
        page.click('.wb-geo [data-tool="%s"]' % k); page.wait_for_timeout(50)
    GEO = '__lmWB.geo()'
    page.click('.wb-geo-btn')
    check(page.locator('.wb-geo').is_visible() and page.locator('.wb-geo [data-tool]').count() == 26, 'the geometry toolbox opens beside the board (26 tools)')
    gtool('gpoly')
    for q in [(200, 400), (520, 400), (280, 160), (200, 400)]: page.mouse.click(*gat(*q))
    g = page.evaluate(GEO)['o']
    check([o['t'] for o in g] == ['P', 'P', 'P', 'G', 'S', 'S', 'S'] and [o.get('lb') for o in g[:3]] == ['A', 'B', 'C'], 'a triangle: three named points, its inside and three sides')
    check(all(o['x'] % 40 == 0 and o['y'] % 40 == 0 for o in g[:3]), 'points land on the corners of the squares')
    gtool('gmid'); page.mouse.click(*gat(450, 400))
    gtool('gperp'); page.mouse.click(*gat(480, 400)); page.mouse.click(*gat(280, 160))
    gtool('gpt'); page.mouse.click(*gat(280, 400))
    gtool('glen'); page.mouse.click(*gat(280, 160)); page.mouse.click(*gat(280, 400))
    gtool('gang'); page.mouse.click(*gat(520, 400)); page.mouse.click(*gat(200, 400)); page.mouse.click(*gat(280, 160))
    gtool('garea'); page.mouse.click(*gat(300, 340))
    gtool('gcirc'); page.mouse.click(*gat(200, 400)); page.mouse.click(*gat(280, 160))
    G = page.evaluate(GEO); g, V = G['o'], G['v']
    kinds = [o['t'] for o in g]
    check(kinds[7:] == ['M', 'PL', 'I', 'D', 'D', 'D', 'C'] and g[7]['lb'] == 'D' and g[9]['lb'] == 'E', 'midpoint D, perpendicular, its foot E, three measures, a circle')
    meas = {o['m']: V[o['id']]['val'] for o in g if o['t'] == 'D'}
    check(abs(meas['len'] - 6) < 1e-9 and abs(meas['area'] - 24) < 1e-9 and abs(meas['ang'] - 71.565) < 0.01, 'CE = 6, S(ABC) = 24, angle BAC = 71.6° (%s)' % meas)
    gtool('select')
    page.mouse.move(*gat(280, 160)); page.mouse.down(); page.mouse.move(*gat(440, 120), steps=8); page.mouse.up()
    G = page.evaluate(GEO); g, V = G['o'], G['v']
    A, B, C, E = (V[o['id']] for o in [g[0], g[1], g[2], g[9]])
    dot = (E['x'] - C['x']) * (B['x'] - A['x']) + (E['y'] - C['y']) * (B['y'] - A['y'])
    meas = {o['m']: V[o['id']]['val'] for o in g if o['t'] == 'D'}
    check((C['x'], C['y']) == (440, 120) and abs(dot) < 1e-6 and abs(meas['len'] - 7) < 1e-9 and abs(meas['area'] - 28) < 1e-9, 'dragging C: E stays the foot of the perpendicular, the measures follow')
    circ = [o for o in g if o['t'] == 'C'][0]
    check(abs(V[circ['id']]['r'] - math.hypot(C['x'] - A['x'], C['y'] - A['y'])) < 1e-9, 'and the circle still goes through C')
    page.click('.wb-undo'); page.wait_for_function("__lmWB.geo().o[2].x === 280")
    check(True, 'undo puts C back')
    page.mouse.click(*gat(200, 400)); page.keyboard.press('Delete')
    left = [o['t'] for o in page.evaluate(GEO)['o']]
    check(left == ['P', 'P', 'S'], 'deleting A takes away everything built on it, the perpendicular to AB included; B, C and BC stay (%s)' % left)
    st = page.locator('.wb-status').inner_text()
    check('Đã xoá 11 ' in st, 'and says how much went (%s)' % st[:40])
    page.click('.wb-undo'); page.wait_for_function("__lmWB.geo().o.length === 14")
    page.mouse.dblclick(*gat(520, 400)); page.wait_for_selector('.wb-dlg:not([hidden]) .wb-rn')
    page.fill('.wb-rn', 'K'); page.press('.wb-rn', 'Enter')
    check(page.evaluate(GEO)['o'][1]['lb'] == 'K' and page.locator('.wb-dlg').is_hidden(), 'double-click a point to rename it')
    page.select_option('.wb-theme', 'black')
    PX = "(() => { const c = __lmWB.fc.lowerCanvasEl, v = __lmWB.fc.viewportTransform, r = devicePixelRatio, d = c.getContext('2d').getImageData(Math.round((400 * v[0] + v[4]) * r), Math.round((400 * v[0] + v[5]) * r), 1, 1).data; return Math.min(d[0], d[1], d[2]); })()"
    try: page.wait_for_function(PX + " > 180", timeout=5000)
    except Exception: pass
    px = page.evaluate("(() => { const c = __lmWB.fc.lowerCanvasEl, v = __lmWB.fc.viewportTransform, r = devicePixelRatio, d = c.getContext('2d').getImageData(Math.round((400 * v[0] + v[4]) * r), Math.round((400 * v[0] + v[5]) * r), 1, 1).data; return [d[0], d[1], d[2], d[3]]; })()")
    check(px[3] > 200 and min(px[:3]) > 180, 'on the blackboard the figure is drawn in white (%s)' % px)
    page.select_option('.wb-theme', 'white')
    with page.expect_download(timeout=60000) as dl:
        page.click('.wb-file summary'); page.click('[data-act="png"]')
    gpng = os.path.join(TMP, 'g.png'); dl.value.save_as(gpng)
    check(os.path.getsize(gpng) > 5000, 'PNG of a page with only geometry on it')
    page.wait_for_timeout(900)
    page.reload(); page.wait_for_function('window.__lmWB')
    page.wait_for_function("(p) => document.querySelector('.wb-pno').textContent === p && __lmWB.geo().o.length === 14", arg=gpage)
    check(page.locator('.wb-geo').is_visible(), 'after a reload: the figure, and the toolbox still open')

    print('Geometry: transformations, vectors, axes, loci, moving points, traces, hiding')
    page.click('.wb-padd'); page.wait_for_function("__lmWB.geo().o.length === 0")
    page.select_option('.wb-grid', 'square')
    gtool('gpoly')
    for q in [(200, 400), (360, 400), (240, 280), (200, 400)]: page.mouse.click(*gat(*q))
    gtool('gline'); page.mouse.click(*gat(520, 120)); page.mouse.click(*gat(520, 480))
    gtool('gref'); page.mouse.click(*gat(250, 370)); page.mouse.click(*gat(520, 300))
    G = page.evaluate(GEO); g, V = G['o'], G['v']
    img = {o['lb']: V[o['id']] for o in g if o['t'] == 'X'}
    check(sorted(img) == ["A'", "B'", "C'"] and (img["A'"]['x'], img["A'"]['y'], img["C'"]['x']) == (840, 400, 800) and [o['t'] for o in g].count('G') == 2, "reflection in the line x = 520: triangle A'B'C', A' at (840, 400)")
    gtool('grot'); page.mouse.click(*gat(200, 400)); page.mouse.click(*gat(240, 280)); page.wait_for_selector('.wb-dlg:not([hidden]) .wb-gnum')
    page.fill('.wb-gnum', '90'); page.press('.wb-gnum', 'Enter'); page.wait_for_timeout(200)
    G = page.evaluate(GEO); a2 = [o for o in G['o'] if o.get('lb') == "A''"]
    check(len(a2) == 1 and (round(G['v'][a2[0]['id']]['x']), round(G['v'][a2[0]['id']]['y'])) == (360, 320) and a2[0]['ang'] == 90, "a quarter turn of A about C (anticlockwise): A'' at (360, 320)")
    gtool('ghom'); page.mouse.click(*gat(300, 400)); page.mouse.click(*gat(280, 480)); page.wait_for_selector('.wb-dlg:not([hidden]) .wb-gq')
    page.click('.wb-gq[data-v="1/2"]'); page.wait_for_timeout(200)
    G = page.evaluate(GEO); g, V = G['o'], G['v']; seg = g[-1]
    check(seg['t'] == 'S' and sorted([V[seg['a']]['x'], V[seg['b']]['x']]) == [240, 320] and V[seg['a']]['y'] == 440 and [o.get('k') for o in g if o['t'] == 'X'][-1] == 0.5, 'dilation of AB with centre (280, 480) and k = 1/2: from (240, 440) to (320, 440)')
    gtool('gvec'); page.mouse.click(*gat(280, 120)); page.mouse.click(*gat(360, 80))
    gtool('gtr'); page.mouse.click(*gat(240, 280)); page.mouse.click(*gat(320, 100))
    G = page.evaluate(GEO); g, V = G['o'], G['v']; c2 = g[-1]
    check(any(o['t'] == 'V' for o in g) and c2['t'] == 'X' and c2['f'] == 'tr' and (V[c2['id']]['x'], V[c2['id']]['y']) == (320, 240), 'a vector, and C moved by it to (320, 240)')
    gtool('gaxes'); page.mouse.click(*gat(240, 520))
    gtool('gxy'); page.mouse.click(*gat(360, 400))
    G = page.evaluate(GEO); xy = [o for o in G['o'] if o['t'] == 'D' and o.get('m') == 'xy']
    check(len(xy) == 1 and G['v'][xy[0]['id']]['val'] == {'x': 3, 'y': 3} and any(o['t'] == 'AX' and o.get('lb') == 'O' for o in G['o']), 'axes with origin O at (240, 520): B has coordinates (3; 3)')
    gtool('gcirc'); page.mouse.click(*gat(680, 240)); page.mouse.click(*gat(760, 240))
    gtool('gpt'); page.mouse.click(*gat(680, 161))
    gtool('gmid'); page.mouse.click(*gat(680, 160)); page.mouse.click(*gat(200, 400))
    G = page.evaluate(GEO); g = G['o']; drv, mid = g[-2], g[-1]
    check(drv['t'] == 'O' and mid['t'] == 'M', 'a point on the circle and the midpoint of it and A')
    gtool('gloc'); page.mouse.click(*gat(440, 280)); page.mouse.click(*gat(680, 160))
    G = page.evaluate(GEO); q = G['o'][-1]; qv = G['v'].get(q['id'])
    check(q['t'] == 'Q' and q['p'] == mid['id'] and q['d'] == drv['id'] and qv and qv['closed'] and len(qv['path']) > 100, 'the locus of the midpoint while the point runs round the circle: a closed curve')
    cx = sum(pt['x'] for pt in qv['path'][:-1]) / (len(qv['path']) - 1); rr = [math.hypot(pt['x'] - 440, pt['y'] - 320) for pt in qv['path']]
    check(abs(cx - 440) < 1 and max(rr) - min(rr) < 1e-6 and abs(rr[0] - 40) < 1e-6, 'it is the circle of radius 1 square about the midpoint of A and the centre')
    s0 = drv['s']
    gtool('gtrc'); page.mouse.click(*gat(440, 280))
    gtool('gani'); page.mouse.click(*gat(680, 160)); page.wait_for_timeout(900)
    G = page.evaluate(GEO); s1 = [o for o in G['o'] if o['id'] == drv['id']][0]['s']
    tr = dict(G['traces'])
    check(G['anim'] == [drv['id']] and s1 != s0 and tr.get(mid['id'], 0) > 5, 'the point runs round the circle and the midpoint leaves a trace (%s points)' % tr.get(mid['id']))
    page.keyboard.press('Escape'); page.wait_for_timeout(200)
    G = page.evaluate(GEO); s2 = [o for o in G['o'] if o['id'] == drv['id']][0]['s']; page.wait_for_timeout(300)
    check(G['anim'] == [] and [o for o in page.evaluate(GEO)['o'] if o['id'] == drv['id']][0]['s'] == s2, 'Escape stops it')
    page.click('.wb-gclr'); page.wait_for_timeout(100)
    check(dict(page.evaluate(GEO)['traces']).get(mid['id']) in (0, 1), 'the traces can be cleared')
    gtool('ghide'); page.mouse.click(*gat(520, 200))
    G = page.evaluate(GEO); line = [o for o in G['o'] if o['t'] == 'L'][0]
    check(line.get('h') == 1 and G['v'].get([o for o in G['o'] if o.get('lb') == "A'"][0]['id']), 'hide the mirror line: the reflection still follows it')
    page.click('.wb-gshow'); page.wait_for_timeout(100)
    check('h' not in [o for o in page.evaluate(GEO)['o'] if o['t'] == 'L'][0] and 'Đã hiện lại 1' in page.locator('.wb-status').inner_text(), 'the eye button shows it again')
    n2 = len(page.evaluate(GEO)['o'])
    shot(page, 'wb-7-geometry-2')
    page.wait_for_timeout(900)
    page.reload(); page.wait_for_function('window.__lmWB')
    page.wait_for_function("(n) => __lmWB.geo().o.length === n", arg=n2)
    G = page.evaluate(GEO)
    check(any(o['t'] == 'Q' for o in G['o']) and any(o.get('tr') == 1 for o in G['o']) and G['anim'] == [], 'after a reload: images, vector, axes, locus and the traced point are all back (%d objects)' % n2)
    page.click('.wb-geo-btn')
    check(page.locator('.wb-geo').is_hidden() and page.locator('[data-tool="select"].wb-b[aria-pressed="true"]').count() >= 1, 'closing the toolbox goes back to Select')
    shot(page, 'wb-6-geometry')

    print('Full screen')
    page.click('.wb-full')
    page.wait_for_function("document.fullscreenElement === document.querySelector('.wb') || document.querySelector('.wb').classList.contains('tl-max')")
    page.wait_for_timeout(300)
    hh = page.evaluate("[document.querySelector('.wb-stage').clientHeight, __lmWB.fc.height]")
    check(hh[0] > 700 and abs(hh[0] - hh[1]) <= 1, 'the board fills the screen and the drawing area follows (%s)' % hh)
    shot(page, 'wb-4-full')
    page.click('.wb-full')
    page.wait_for_function("!document.fullscreenElement && !document.querySelector('.wb').classList.contains('tl-max')")
    check(True, 'and back')

    check(not errors, 'no script errors' + ('' if not errors else ': ' + ' | '.join(errors[:3])))

    print('Tablet / phone')
    m = br.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    mp = m.new_page()
    merr = []
    mp.on('pageerror', lambda e: merr.append(str(e)))
    mp.on('request', req)
    mcdp = m.new_cdp_session(mp)
    mp.goto(BASE + '/tools/whiteboard/')
    mp.wait_for_function('window.__lmWB', timeout=20000)
    check(mp.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'no sideways scrolling on a phone')
    mp.evaluate("document.querySelector('.wb-stage').scrollIntoView({ block: 'center' })")
    mp.wait_for_timeout(200)
    b = mp.locator('.wb-stage').bounding_box()
    check(b['y'] >= 0 and b['y'] + 420 <= 844, 'the board fits on the phone screen (%d px high)' % b['height'])
    def touch(kind, pts): mcdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': b['x'] + x, 'y': b['y'] + y, 'id': i} for i, (x, y) in enumerate(pts)]})
    touch('touchStart', [(60, 120)])
    for i in range(1, 20): touch('touchMove', [(60 + i * 10, 120 + i * 4)])
    touch('touchEnd', [])
    mp.wait_for_timeout(200)
    check(mp.evaluate("__lmWB.fc.getObjects().map(o => o.lmK)") == ['ink'], 'a finger writes')
    z = mp.evaluate('__lmWB.fc.getZoom()')
    touch('touchStart', [(150, 250), (200, 250)])
    for i in range(1, 12): touch('touchMove', [(150 - i * 6, 250), (200 + i * 6, 250)])
    touch('touchEnd', [])
    mp.wait_for_timeout(200)
    check(mp.evaluate('__lmWB.fc.getZoom()') > z * 1.6 and mp.evaluate('__lmWB.fc.getObjects().length') == 1, 'two fingers zoom in and draw nothing')
    # once a stylus has been used, a resting hand moves the board instead of drawing
    x0, y0 = b['x'] + 80, b['y'] + 300
    mcdp.send('Input.dispatchMouseEvent', {'type': 'mousePressed', 'x': x0, 'y': y0, 'button': 'left', 'buttons': 1, 'clickCount': 1, 'pointerType': 'pen', 'force': 0.6})
    for i in range(1, 10): mcdp.send('Input.dispatchMouseEvent', {'type': 'mouseMoved', 'x': x0 + i * 10, 'y': y0, 'button': 'left', 'buttons': 1, 'pointerType': 'pen', 'force': 0.6})
    mcdp.send('Input.dispatchMouseEvent', {'type': 'mouseReleased', 'x': x0 + 90, 'y': y0, 'button': 'left', 'buttons': 0, 'clickCount': 1, 'pointerType': 'pen'})
    n2 = mp.evaluate('__lmWB.fc.getObjects().length')
    v = mp.evaluate('__lmWB.fc.viewportTransform[4]')
    touch('touchStart', [(200, 400)])
    for i in range(1, 10): touch('touchMove', [(200 + i * 8, 400)])
    touch('touchEnd', [])
    mp.wait_for_timeout(200)
    check(n2 == 2 and mp.evaluate('__lmWB.fc.getObjects().length') == 2 and mp.evaluate('__lmWB.fc.viewportTransform[4]') > v + 50, 'after the stylus: a finger moves the board, leaves no mark')
    shot(mp, 'wb-5-phone', True)
    check(not merr, 'no script errors on the phone')
    m.close()

    check(not outside, 'nothing loaded from another website' + ('' if not outside else ': ' + ', '.join(sorted(outside))))
    br.close()

print('\n' + ('All checks passed.' if not bad else str(bad) + ' check(s) failed.'))
sys.exit(1 if bad else 0)
