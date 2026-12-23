#!/usr/bin/env python3
"""Browser checks for the AP Calculus free-response pages, the diagnostic and the Calculus Lab (23/12/2026).
Build, serve dist (python3 -m http.server 8123 --directory dist), then:
  python3 tools/test/ap-calculus-e2e.py http://localhost:8123 [--shots <folder>]"""
import json, pathlib, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip('/'); SHOTS = sys.argv[sys.argv.index('--shots') + 1] if '--shots' in sys.argv else None
A = {'vi': '/vi/on-thi/ap-calculus/', 'en': '/exams/ap-calculus/'}; LAB = {'vi': '/vi/tien-ich/phong-thi-nghiem-giai-tich/', 'en': '/tools/calculus-lab/'}
ok = bad = 0
def check(c, what):
    global ok, bad
    ok, bad = (ok + 1, bad) if c else (ok, bad + 1)
    if not c: print('  ✗', what)
def shot(p, n, **k):
    if SHOTS: pathlib.Path(SHOTS).mkdir(parents=True, exist_ok=True); p.screenshot(path=f'{SHOTS}/{n}.png', **k)
OVER = "Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth)"
KEYS = 'CBDACADBBCADACBDBC'
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for lang in ('vi', 'en'):
        for w, h in ((1280, 900), (390, 844), (320, 568)):
            ctx = b.new_context(viewport={'width': w, 'height': h}, has_touch=w < 700, service_workers='block'); p = ctx.new_page(); errs = []
            p.on('pageerror', lambda e: errs.append(str(e))); tag = f'{lang}-{w}'
            for ex in ('ab', 'bc'):
                p.goto(BASE + A[lang] + f'apcalc-exam/apcalc-frq-exam-{ex}/'); p.wait_for_selector('.rb-sum', state='attached')
                check(p.locator('.box-rubric').count() == 6 and p.locator('.rb-list input').count() == 54, f'{tag} {ex}: 6 rubrics, 54 points')
                check(p.locator('details.folded-hint').count() == 6, f'{tag} {ex}: hints are folded')
                check(p.evaluate(OVER) == 0, f'{tag} {ex}: no sideways scroll, over {p.evaluate(OVER)}')
                p.evaluate("document.querySelectorAll('.box-rubric,.ex-sol').forEach(d => d.open = true)"); p.wait_for_timeout(900)
                check(p.evaluate(OVER) == 0, f'{tag} {ex}: no sideways scroll with everything open, over {p.evaluate(OVER)}')
                r = p.locator('.box-rubric').first
                for i in range(4): r.locator('input').nth(i).check()
                check('4' in r.locator('.rb-sum').inner_text(), f'{tag} {ex}: question total')
                check('4' in p.locator('.frq-sum').inner_text() and '54' in p.locator('.frq-sum').inner_text(), f'{tag} {ex}: paper total')
                check(p.locator('.frq-total ul a').count() >= 1, f'{tag} {ex}: revision link for a weak question')
                box = p.locator('[data-frq-min]').first; box.locator('button').click(); p.wait_for_timeout(1300)
                check(box.locator('.frq-clock').inner_text().startswith('29:5'), f'{tag} {ex}: timer runs'); box.locator('button').click()
                if ex == 'ab': r.scroll_into_view_if_needed(); shot(p, f'{tag}-rubric')
            p.goto(BASE + A[lang] + 'apcalc-start/apcalc-diagnostic/'); q = p.locator('.qz-item'); check(q.count() == 18, f'{tag}: 18 questions')
            for i, k in enumerate(KEYS):
                if i in (12, 13, 10): continue
                q.nth(i).locator(f'input[value="{k}"]').check()
            p.locator('.qz-submit').first.click(); p.wait_for_selector('.unit-res:not([hidden])')
            t = p.locator('.unit-res').inner_text(); check('13' in t and '16' in t and 'BC' in t, f'{tag}: advice {t[:90]}')
            check(p.locator('.unit-res ol li').count() == 2, f'{tag}: two weak topics'); check('Unit 7' in p.locator('.unit-res ol li').first.inner_text(), f'{tag}: weakest first')
            check(p.evaluate(OVER) == 0, f'{tag}: diagnostic fits'); p.locator('.unit-res').scroll_into_view_if_needed(); shot(p, f'{tag}-diagnostic')
            for s in ('apcalc-exam/apcalc-justification-lab', 'apcalc-exam/apcalc-desmos-bluebook', 'apcalc-start/apcalc-gdpt-bridge', 'apcalc-exam/apcalc-final-week', 'apcalc-start/apcalc-overview'):
                p.goto(BASE + A[lang] + s + '/'); p.wait_for_timeout(500); check(p.evaluate(OVER) == 0, f'{tag} {s}: over {p.evaluate(OVER)}')
                if 'lab' in s: check(p.locator('.box-compare').count() == 8, f'{tag}: 8 comparisons'); p.locator('.box-compare').first.scroll_into_view_if_needed(); shot(p, f'{tag}-compare')
                if 'final' in s:
                    for a in p.locator('a[href$=".pdf"]').all(): check(p.request.get(p.evaluate('(a) => a.href', a.element_handle())).status == 200, f'{tag}: summary downloads')
                    check(p.locator('a[href$=".pdf"]').count() == 2, f'{tag}: two summaries')
            for t in ('riemann', 'motion', 'slope', 'taylor'):
                p.goto('about:blank'); p.goto(BASE + LAB[lang] + '#' + t); p.wait_for_selector('.cl-pic svg')
                check(p.locator(f'#cl-tab-{t}[aria-selected="true"]').count() == 1, f'{tag} lab: opens on #{t}'); check(p.evaluate(OVER) == 0, f'{tag} lab {t}: over {p.evaluate(OVER)}')
                before = p.locator('#cl-read').inner_text(); p.locator('#cl-ctl input[type="range"]').last.press('ArrowRight'); p.locator('#cl-ctl input[type="range"]').last.press('ArrowRight')
                p.locator('#cl-ctl input[type="range"]').first.press('End' if t == 'motion' else 'ArrowRight'); check(p.locator('#cl-read').inner_text() != before, f'{tag} lab {t}: reading changes')
                if t == 'slope': bx = p.locator('.cl-tap').bounding_box(); p.locator('.cl-tap').click(position={'x': bx['width'] * .5, 'y': bx['height'] * .5}); check(p.locator('#cl-x0').input_value() != '-1', f'{tag} lab: tap chooses a point')
                small = p.evaluate("[...document.querySelectorAll('.cl-tabs button,.cl-opts label')].filter(e => e.getBoundingClientRect().height < 43).length"); check(small == 0, f'{tag} lab {t}: {small} small targets')
                if h == 844: p.locator('#cl-ctl input[type="range"]').first.scroll_into_view_if_needed(); check(p.evaluate("document.querySelector('.cl-pic svg').getBoundingClientRect().bottom > 100"), f'{tag} lab {t}: picture stays in view')
                p.locator('#tl-app').scroll_into_view_if_needed(); shot(p, f'{tag}-lab-{t}')
            check(not errs, f'{tag}: page errors {errs[:3]}'); ctx.close()
    b.close()
print(ok, 'passed,', bad, 'failed'); sys.exit(1 if bad else 0)
