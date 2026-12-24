#!/usr/bin/env python3
"""The live class test gives every student their own order of questions and options (not run by GitHub Actions).

  node tools/dev/mock-live.js &
  LIVE_DB=http://localhost:9099 OUT_DIR=/tmp/lm-dist npm run build
  python3 -m http.server 8124 --directory /tmp/lm-dist &
  python3 tools/test/live-order-e2e.py [http://localhost:8124] [--shots <folder>]

One teacher and four phones, "Versions" left at 1: the two shuffle boxes each do what they say, a phone keeps its order
after a reload, and answering every question correctly gives 10 on the phone and on the teacher's board.
Also a room in the shape used before 24/12/2026 (versions + assignments). Needs Python Playwright and Chrome.
"""
import json, os, sys, time, urllib.request
from playwright.sync_api import sync_playwright

args = sys.argv[1:]
SITE = next((a for a in args if a.startswith('http')), 'http://localhost:8124').rstrip('/')
SHOTS = args[args.index('--shots') + 1] if '--shots' in args else ''
DB = os.environ.get('LIVE_DB', 'http://localhost:9099')
bad = 0

def check(ok, what):
    global bad
    print(('  ok  ' if ok else '  ✗   ') + what)
    if not ok: bad += 1

def db(method, path, body=None):
    req = urllib.request.Request(DB + '/live/' + path + '.json', method=method, data=json.dumps(body).encode() if body is not None else None)
    with urllib.request.urlopen(req, timeout=10) as r: return json.loads(r.read())

READ = """() => [...document.querySelectorAll('.jn-q')].map(q => ({
  q: q.querySelector('.jn-stem').textContent.replace(/^\\S+ \\d+\\.\\s*/, '') + [...q.querySelectorAll('.jn-stem img')].map(i => i.src).join(),
  o: [...q.querySelectorAll('.jn-opts button > span')].map(s => s.textContent + [...s.querySelectorAll('img')].map(i => i.src).join()),
  s: [...q.querySelectorAll('.jn-stx')].map(s => s.textContent) }))"""

def teacher(browser, lang, shuffle_q, shuffle_o):
    page = browser.new_context(viewport={'width': 1280, 'height': 900}).new_page()
    page.on('dialog', lambda d: d.accept())
    page.goto(SITE + ('/vi/giao-vien/' if lang == 'vi' else '/teachers/'))
    page.select_option('#tq-grade', 'g12')
    page.wait_for_selector('#tq-tree input[data-ch]')
    page.evaluate("document.querySelector('#tq-tree input[data-ch=\"0\"]').click()")
    for part, n in (('mc', 8), ('tf', 3), ('sa', 3)): page.fill('#tq-n-' + part, str(n))
    page.set_checked('#tq-shuf-q', shuffle_q); page.set_checked('#tq-shuf', shuffle_o)
    check(page.input_value('#tq-codes') == '1', 'number of printed versions is left at 1')
    page.click('#tq-live'); page.wait_for_selector('.lv-lobby')
    return page, page.locator('.lv-pin').first.text_content().replace(' ', '')

def phones(browser, lang, pin, n):
    out = []
    for i in range(n):
        page = browser.new_context(viewport={'width': 390, 'height': 800}).new_page()
        page.on('dialog', lambda d: d.accept())
        page.goto(SITE + ('/vi/vao-lop/' if lang == 'vi' else '/join/') + '?m=' + pin)
        page.fill('#jn-name', 'HS %d' % (i + 1)); page.click('.jn-form button'); page.wait_for_selector('.jn-wait')
        out.append(page)
    return out

def run(browser, lang, shuffle_q, shuffle_o):
    print('%s · questions %s · options %s' % (lang, shuffle_q, shuffle_o))
    host, pin = teacher(browser, lang, shuffle_q, shuffle_o)
    meta = db('GET', pin + '/meta')
    print('  room: %d bytes · %s' % (len(json.dumps(meta)), host.locator('#lv-mix').text_content() if host.locator('#lv-mix').count() else '(no line about the order)'))
    base = SITE + ('/vi/giao-vien/bank/' if lang == 'vi' else '/teachers/bank/')
    items = host.evaluate("""async ([base, ids]) => { const files = {}, out = [];
      for (const r of ids) { const s = typeof r === 'string', f = s ? 'nh/g12-' + r.split('.')[0].slice(1) : 'g12';
        files[f] = files[f] || (await (await fetch(base + f + '.json')).json()).items; out.push(files[f][s ? +r.split('.')[1] : r]); }
      return out; }""", [base, meta['ids']])
    print('  options that must keep their order: %d of %d' % (sum(1 for it in items if it['y'] == 'mc' and it.get('x')), sum(1 for it in items if it['y'] == 'mc')))
    kids = phones(browser, lang, pin, 4)
    if SHOTS: host.wait_for_timeout(500); host.screenshot(path='%s/%s-lobby.png' % (SHOTS, lang))
    host.click('#lv-start')
    for k in kids: k.wait_for_selector('.jn-q')
    seen = [k.evaluate(READ) for k in kids]
    orders = {json.dumps([x['q'] for x in s]) for s in seen}
    check((len(orders) == 4) if shuffle_q else (len(orders) == 1), 'question orders on 4 phones: %d different' % len(orders))
    kinds = ['mc' if x['o'] else 'tf' if x['s'] else 'sa' for x in seen[0]]
    check(kinds == sorted(kinds, key=['mc', 'tf', 'sa'].index), 'the three parts stay in their places')
    by = [{x['q']: x['o'] for x in s if x['o']} for s in seen]
    differ = sum(1 for q in by[0] if len({json.dumps(b.get(q)) for b in by}) > 1)
    check(all(sorted(b.get(q) or []) == sorted(by[0][q]) for b in by for q in by[0]), 'every phone has the same questions with the same options')
    check((differ >= 6) if shuffle_o else (differ == 0), 'questions whose options differ between phones: %d of %d' % (differ, len(by[0])))
    if SHOTS:
        for i in (0, 1): kids[i].screenshot(path='%s/%s-phone-%d.png' % (SHOTS, lang, i + 1))
    kids[0].reload(); kids[0].wait_for_selector('.jn-q')
    check(kids[0].evaluate(READ) == seen[0], 'the same order after a reload')
    # phone 1 answers everything correctly by the text of the right option, phone 2 always taps A
    drawn = host.evaluate("""items => items.map(it => { const el = document.createElement('div'); const put = h => { el.innerHTML = h;
      el.querySelectorAll('.tex').forEach(s => { katex.render(s.textContent, s, { displayMode: s.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' }); });
      return el.textContent + [...el.querySelectorAll('img')].map(i => i.src).join(); };
      return { y: it.y, k: it.k, q: put(it.q), o: (it.o || []).map(put) }; })""", items)
    find = {d['q'].strip(): d for d in drawn}
    for i, x in enumerate(seen[0]):
        d, box = find[x['q'].strip()], kids[0].locator('.jn-q').nth(i)
        if d['y'] == 'mc': box.locator('.jn-opts button').nth(x['o'].index(d['o']['ABCD'.index(d['k'])])).click()
        elif d['y'] == 'tf':
            for j, c in enumerate(d['k']): box.locator('.jn-st').nth(j).locator('[data-t="%s"]' % c).click()
        else: box.locator('input').first.fill(d['k'])
    for b in kids[1].locator('.jn-opts button[data-a="A"]').all(): b.click()
    kids[0].click('#jn-submit'); kids[1].wait_for_timeout(1500)
    host.click('#lv-end'); host.wait_for_selector('#lv-copy')
    for k in kids[:2]: k.wait_for_selector('#jn-res', timeout=15000)
    host.wait_for_timeout(1000)
    rows = host.evaluate("[...document.querySelectorAll('#lv-board tbody tr')].map(r => [r.querySelector('.l').textContent, r.querySelector('.s').textContent])")
    score = {r[0].replace('✓', '').strip(): r[1] for r in rows}
    check(score.get('HS 1') == '10', "all right: the teacher's board shows %s" % score.get('HS 1'))
    wrong = kids[0].locator('.jn-o.no').count()
    check(wrong == 0, 'all right: nothing marked wrong on the phone (%d)' % wrong)
    got = sum(1 for i, x in enumerate(seen[1]) if x['o'] and x['o'][0] == find[x['q'].strip()]['o']['ABCD'.index(find[x['q'].strip()]['k'])])
    cells = host.evaluate("[...document.querySelectorAll('#lv-board tbody tr')].find(r => /HS 2/.test(r.textContent)).querySelectorAll('td.ok').length")
    check(got == cells, 'always A: %d right on the phone, %d on the board' % (got, cells))
    if SHOTS: host.screenshot(path='%s/%s-board.png' % (SHOTS, lang))
    host.click('#lv-close'); host.wait_for_timeout(500)
    check(db('GET', pin) is None, 'closing the class deletes the room')

def old_room(browser):
    print('a room opened before 24/12/2026')
    ids = [0, 1, 2]
    db('PUT', '123456/meta', {'state': 'lobby', 'bank': 'g12', 'lang': 'vi', 'ids': ids, 'assigned': True, 'min': 15, 'left': 0, 't': 1,
                              'versions': [{'ord': [2, 0, 1]}, {'ord': [1, 2, 0]}]})
    a, b = phones(browser, 'vi', '123456', 2)
    p = db('GET', '123456/p')
    db('PATCH', '123456/meta', {'state': 'run', 'left': 900, 'assignments': {k: i for i, k in enumerate(sorted(p, key=lambda k: p[k]['n']))}})
    for k in (a, b): k.wait_for_selector('.jn-q')
    x, y = [[q['q'] for q in k.evaluate(READ)] for k in (a, b)]
    check(x != y and [x[1], x[2], x[0]] == [y[2], y[0], y[1]], 'each phone keeps the version it was given')
    db('DELETE', '123456')

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    run(browser, 'vi', True, True)
    run(browser, 'vi', True, False)
    run(browser, 'vi', False, True)
    run(browser, 'vi', False, False)
    run(browser, 'en', True, True)
    old_room(browser)
    browser.close()
print('✗ %d failed' % bad if bad else 'All passed.')
sys.exit(1 if bad else 0)
