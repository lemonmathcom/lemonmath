#!/usr/bin/env python3
"""Prints the four one-page AP Calculus summaries into assets/guides/ (needs Node, npm ci and Playwright with Chromium).
Run: python3 tools/guide/make_ap_sheets.py    Text and layout: tools/guide/ap_calculus_sheets.js"""
import pathlib, subprocess, sys, tempfile
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
    subprocess.run(['node', str(ROOT / 'tools/guide/ap_calculus_sheets.js'), tmp], check=True)
    browser = p.chromium.launch()
    bad = 0
    for f in sorted(pathlib.Path(tmp).glob('*.html')):
        page = browser.new_page()
        page.goto(f.as_uri()); page.evaluate('document.fonts.ready')
        out = ROOT / 'assets/guides' / (f.stem + '.pdf')
        page.emulate_media(media='print'); page.set_viewport_size({'width': 733, 'height': 1000})  # 194 mm of text
        for size in [x / 10 for x in range(112, 82, -1)]:  # the largest type that still fits one page, no formula wider than its column
            page.evaluate("s => document.body.style.fontSize = s + 'pt'", size)
            wide = page.evaluate("[...document.querySelectorAll('.m,.g,table')].some(e => { const r = e.getBoundingClientRect(), s = e.closest('section').getBoundingClientRect(); return r.right > s.right + 1.5 })")
            page.pdf(path=str(out), prefer_css_page_size=True, print_background=True, tagged=True)
            n = int([l for l in subprocess.run(['pdfinfo', str(out)], capture_output=True, text=True).stdout.split('\n') if l.startswith('Pages')][0].split()[1])
            if n == 1 and not wide: break
        print(out.name, n, 'page(s)', size, 'pt', out.stat().st_size // 1024, 'KB'); bad += n != 1 or wide
    browser.close()
sys.exit(1 if bad else 0)
