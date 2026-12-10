"""Document viewer of the library pages (10/12/2026): hover = scrollable quick preview, click = whole document with
the download button inside; Word and PDF; desktop and phone.

    npm run build && python3 tools/test/viewer-e2e.py [--word-pdf <any PDF>] [--shots <folder>]

Starts tools/serve.js (PDFs come through site/dropbox-preview.mjs from the public R2 addresses). Until
.github/workflows/xem-truoc-word.yml has made the Word previews, pass --word-pdf so /api/dropbox-preview/word/…
answers with that PDF.
"""
import argparse
import os
import re
import subprocess
import sys
import time
from pathlib import Path
from urllib.request import urlopen

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
CHROME = '/usr/bin/google-chrome'
PORT = 8123
BASE = f'http://localhost:{PORT}'
FOLDER = '/vi/on-thi/kho-de-thi/tuyen-sinh-10/'
LIBRARY = '/vi/tai-lieu/'
failures = []


def check(ok, what):
    print(('ok   ' if ok else 'FAIL ') + what, flush=True)
    if not ok:
        failures.append(what)


def wait_pages(page, timeout=30000):
    page.wait_for_function("""() => {
      const p = document.getElementById('dropbox-preview');
      return p && !p.hidden && /\\d+ \\/ \\d+/.test(p.querySelector('.dropbox-preview-count').textContent)
        && p.querySelector('.pdfViewer canvas');
    }""", timeout=timeout)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--word-pdf')
    ap.add_argument('--shots', default='/tmp/viewer-shots')
    args = ap.parse_args()
    shots = Path(args.shots)
    shots.mkdir(parents=True, exist_ok=True)
    # the local server reads the PDFs from the public R2 addresses; NODE_USE_ENV_PROXY lets Node's fetch use a proxy
    env = {**os.environ, 'PORT': str(PORT), 'NODE_USE_ENV_PROXY': '1'}
    server = subprocess.Popen(['node', 'tools/serve.js'], cwd=ROOT, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(50):
        try:
            urlopen(BASE + FOLDER, timeout=2)
            break
        except Exception:
            time.sleep(0.2)
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=CHROME)
            word_pdf = Path(args.word_pdf).read_bytes() if args.word_pdf else None

            def fake_word(route):
                route.fulfill(status=200, body=word_pdf, headers={'Content-Type': 'application/pdf'})

            # ---------------------------------------------------------------- desktop
            ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
            if word_pdf:     # context-wide, so the request pdf.js makes from its worker is caught too
                ctx.route(re.compile(r'.*/api/dropbox-preview/word/.*'), fake_word)
            page = ctx.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(BASE + FOLDER)
            check(page.locator('.dropbox-preview-trigger').count() == 0, 'no "Xem nhanh" button left')
            check('Xem nhanh' not in page.locator('main').inner_text(), 'no "Xem nhanh" text in the list')

            word = page.locator('li[data-preview-kind="Word"] a[data-preview-open]').first
            word.hover()
            wait_pages(page)
            panel = page.locator('#dropbox-preview')
            check(panel.get_attribute('data-mode') == 'hover', 'hovering a Word link opens the quick preview')
            box, link = panel.bounding_box(), word.bounding_box()
            check(box['x'] >= link['x'] + link['width'] - 2 or box['y'] >= link['y'] + link['height'] - 2,
                  'the quick preview sits beside the link, not over it')
            page.screenshot(path=str(shots / 'desktop-hover-word.png'))
            page.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
            page.mouse.wheel(0, 900)
            page.wait_for_timeout(600)
            scrolled = page.evaluate("document.querySelector('.dropbox-pdf-scroll').scrollTop")
            check(scrolled > 300, f'the wheel scrolls inside the quick preview ({scrolled}px)')
            check(not panel.is_hidden(), 'the quick preview stays open while the mouse is on it')
            page.mouse.move(5, 790)
            page.wait_for_timeout(800)
            check(panel.is_hidden(), 'moving the mouse away closes the quick preview')

            url_before = page.url
            word.click()
            wait_pages(page)
            check(panel.get_attribute('data-mode') == 'full', 'clicking a Word link opens the whole document')
            check(page.url.split('#')[0] == url_before.split('#')[0], 'the click did not download or leave the page')
            check(page.locator('.dropbox-preview-backdrop').is_visible(), 'the page behind is dimmed')
            dl = page.locator('.dropbox-preview-download')
            label, href = dl.inner_text(), dl.get_attribute('href')
            check(dl.is_visible() and 'Tải về' in label and 'Word' in label and 'KB' in label, f'download button: "{label}"')
            check(bool(re.search(r'\.docx?$', href)), f'the Word download is the Word file ({href[-40:]})')
            count = page.locator('.dropbox-preview-count').inner_text()
            check(count.startswith('Trang 1 /'), f'page counter: {count}')
            total = int(count.split('/')[1])
            if total > 1:
                page.locator('[data-step="1"]').click()
                page.wait_for_timeout(500)
                check(page.locator('.dropbox-preview-count').inner_text().startswith('Trang 2 /'), 'next page button')
            width_before = page.evaluate("document.querySelector('.pdfViewer .page').getBoundingClientRect().width")
            page.locator('[data-zoom="1"]').click()
            page.wait_for_timeout(500)
            width_after = page.evaluate("document.querySelector('.pdfViewer .page').getBoundingClientRect().width")
            check(width_after > width_before * 1.15, f'zoom in ({width_before:.0f} -> {width_after:.0f}px)')
            page.screenshot(path=str(shots / 'desktop-full-word.png'))
            page.keyboard.press('Escape')
            page.wait_for_timeout(300)
            check(panel.is_hidden() and page.locator('.dropbox-preview-backdrop').is_hidden(), 'Escape closes the window')
            check(page.url == url_before, 'closing leaves the address unchanged')

            word.click()
            wait_pages(page)
            page.go_back()
            page.wait_for_timeout(500)
            check(panel.is_hidden() and page.url == url_before, 'the Back button closes the window and stays on the page')
            page.wait_for_timeout(600)
            check(panel.is_hidden(), 'after closing, the link under the cursor does not pop up again by itself')

            pdf = page.locator('li[data-preview-kind="PDF"] a[data-preview-open]').first
            pdf.hover()
            wait_pages(page)
            check(panel.get_attribute('data-mode') == 'hover', 'hovering a PDF link opens the quick preview')
            page.mouse.move(panel.bounding_box()['x'] + 100, panel.bounding_box()['y'] + 200)
            page.mouse.click(panel.bounding_box()['x'] + 100, panel.bounding_box()['y'] + 200)
            page.wait_for_timeout(400)
            check(panel.get_attribute('data-mode') == 'full', 'clicking the quick preview opens the whole document')
            href = page.locator('.dropbox-preview-download').get_attribute('href')
            check('/api/dropbox-preview/' in href and href.endswith('download=1'), f'PDF download goes through the endpoint ({href[-50:]})')
            head = urlopen(BASE + href[href.index('/api/'):], timeout=60)
            check('attachment' in (head.headers.get('Content-Disposition') or ''), 'the PDF download is sent as a file')
            page.screenshot(path=str(shots / 'desktop-full-pdf.png'))
            page.locator('.dropbox-preview-close').click()
            check(not errors, 'no script errors: ' + '; '.join(errors[:3]))

            # library cards: hover the title, click the PDF button
            page.goto(BASE + LIBRARY)
            card = page.locator('article.library-card[data-dropbox-preview]').first
            if card.count():
                card.locator('[data-preview-hover]').hover()
                wait_pages(page)
                check(panel.get_attribute('data-mode') == 'hover', 'library card: hovering the title shows the quick preview')
                page.mouse.move(5, 790)
                page.wait_for_timeout(700)
                card.locator('[data-preview-open]').first.click()
                wait_pages(page)
                check(panel.get_attribute('data-mode') == 'full', 'library card: the PDF button opens the whole document')
                href = page.locator('.dropbox-preview-download').get_attribute('href')
                check('download=1' in href, 'library card: the download keeps ?download=1')
                page.keyboard.press('Escape')
            ctx.close()

            # ---------------------------------------------------------------- phone
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True,
                                      device_scale_factor=2)
            if word_pdf:
                ctx.route(re.compile(r'.*/api/dropbox-preview/word/.*'), fake_word)
            page = ctx.new_page()
            page.goto(BASE + FOLDER)
            page.locator('li[data-preview-kind="Word"] a[data-preview-open]').first.tap()
            wait_pages(page)
            panel = page.locator('#dropbox-preview')
            box = panel.bounding_box()
            check(panel.get_attribute('data-mode') == 'full', 'phone: tapping a Word link opens the whole document')
            check(box['width'] >= 389 and box['height'] >= 800, f'phone: the window fills the screen ({box["width"]:.0f}x{box["height"]:.0f})')
            dl = page.locator('.dropbox-preview-download')
            dbox = dl.bounding_box()
            check(dl.is_visible() and dbox['y'] + dbox['height'] <= 844, 'phone: the download button is on screen')
            page.screenshot(path=str(shots / 'phone-full-word.png'))
            page.locator('.dropbox-preview-close').tap()
            page.wait_for_timeout(300)
            check(panel.is_hidden(), 'phone: × closes the window')
            ctx.close()
            browser.close()
    finally:
        server.terminate()
    print(f'\n{len(failures)} failed' if failures else '\nall passed')
    sys.exit(1 if failures else 0)


if __name__ == '__main__':
    main()
