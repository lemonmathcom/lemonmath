# -*- coding: utf-8 -*-
"""Vẽ ảnh xem trước 1200 x 630 cho các trang trong tools/share/cards.js -> assets/share/<tệp>.png.
Cần Playwright và Chrome (CHROME=<đường dẫn>, mặc định /usr/bin/google-chrome), phông lấy từ node_modules (npm ci)."""
import base64, html, json, os, subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
FONTS = ROOT / 'node_modules/@fontsource/be-vietnam-pro/files'
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
face = ''.join(f"@font-face{{font-family:BVP;font-weight:{w};src:url(data:font/woff2;base64,{b64(FONTS / f'be-vietnam-pro-{s}-{w}-normal.woff2')});unicode-range:{r}}}"
               for w in (600, 800) for s, r in (('latin', 'U+0000-00FF,U+2013-2014'), ('vietnamese', 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01B0,U+0300-0309,U+0323,U+1EA0-1EF9')))
lemon = b64(ROOT / 'tools/footer/lemon.svg')
CSS = face + """*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#FFD43B;font-family:BVP;color:#2B2A33;padding:44px}
main{background:#FFFBEB;border-radius:36px;height:100%;padding:50px 58px;display:flex;flex-direction:column;position:relative}
.top{font-size:46px;font-weight:600;line-height:1.25}.big{font-size:150px;font-weight:800;line-height:1.15;color:#176B3A;letter-spacing:-3px;margin:10px 0 14px;white-space:nowrap}
.big.s{font-size:112px}.note{font-size:40px;font-weight:600}.site{margin-top:auto;font-size:38px;font-weight:800;display:flex;align-items:center;gap:16px}.site img{height:62px}"""
cards = json.loads(subprocess.check_output(['node', str(ROOT / 'tools/share/cards.js')]))
out = ROOT / 'assets/share'
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    page = b.new_page(viewport={'width': 1200, 'height': 630})
    for c in cards:
        e = {k: html.escape(v) for k, v in c.items()}
        page.set_content(f"<style>{CSS}</style><main><div class=top>{e['top']}</div><div class='big{' s' if len(c['big']) > 9 else ''}'>{e['big']}</div>"
                         f"<div class=note>{e['note']}</div><div class=site><img src='data:image/svg+xml;base64,{lemon}'>lemonmath.com</div></main>")
        page.evaluate('document.fonts.ready')
        over = page.evaluate("[...document.querySelectorAll('.top,.big,.note')].some(x => x.scrollWidth > x.clientWidth + 1) || document.querySelector('main').scrollHeight > document.querySelector('main').clientHeight + 1")
        assert not over, 'chữ tràn: ' + c['file']
        page.screenshot(path=str(out / (c['file'] + '.png')))
    b.close()
print(len(cards), 'ảnh ->', out)
