#!/usr/bin/env python3
"""Phân số gạch chéo (3/4) trong chữ của các tệp hình SVG có sẵn → tử trên, mẫu dưới (chủ dự án, 23/12/2026).

    python3 tools/qa/svg-phan-so.py                 xem những hình còn phân số gạch chéo trong assets/
    python3 tools/qa/svg-phan-so.py --sua           sửa tại chỗ, báo hình có nhãn chồng nhau hoặc tràn khung sau khi sửa
    python3 tools/qa/svg-phan-so.py --sua a.svg …   chỉ các tệp này

Nhận ra phân số: tools/plain-fractions.js (bỏ qua km/h, ngày tháng, tên riêng). Cách vẽ: tools/svg-fractions.js, bề rộng chữ đo bằng
Chrome. Nhãn có <tspan> không tự sửa được, chỉ báo tên. Cần: pip install playwright, Google Chrome.
"""
import glob, html, os, re, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SLASH = re.compile(r'[/½¼¾⅓⅔⅛⅜⅝⅞⅕⅖⅗⅘⅙⅚]')
TEXT = re.compile(r'<text\b([^>]*)>(.*?)</text>', re.S)
JS = r'''
({ index }) => {
  const el = document.querySelectorAll('svg text')[index], css = getComputedStyle(el), ns = 'http://www.w3.org/2000/svg';
  const pieces = lm.fractionPieces(el.textContent.trim().replace(/\s+/g, ' '));
  if (!pieces) return null;
  const size = parseFloat(css.fontSize), probe = el.cloneNode(false);
  ['x', 'y', 'dx', 'dy', 'transform', 'textLength'].forEach(a => probe.removeAttribute(a));
  probe.setAttribute('xml:space', 'preserve');
  el.parentNode.appendChild(probe);
  const measure = (t, s) => { probe.style.fontSize = s + 'px'; probe.textContent = t; return probe.getComputedTextLength(); };
  const attrs = [...el.attributes].filter(a => !/^(?:x|y|dx|dy|text-anchor|font-size|dominant-baseline)$/.test(a.name)).map(a => a.name + '="' + a.value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '"').join(' ');
  const y = parseFloat(el.getAttribute('y') || 0) + (/middle|central/.test(css.dominantBaseline) ? 0.35 * size : 0);
  const r = lm.drawPieces(pieces, { x: parseFloat(el.getAttribute('x') || 0), y, size, anchor: css.textAnchor, measure, attrs, fill: css.fill });
  probe.remove();
  return r.svg;
}
'''
# nhãn đè lên nhau hoặc ra ngoài khung hình
CHECK = r'''
() => {
  const svg = document.querySelector('svg'), f = svg.getBoundingClientRect(), bad = [];
  const box = e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom, e.textContent.trim().slice(0, 30)]; };
  const items = [...svg.querySelectorAll('text, g[data-ps]')].filter(e => !(e.tagName === 'text' && e.closest('g[data-ps]'))).map(box).filter(b => b[2] > b[0]);
  items.forEach((a, i) => {
    if (a[0] < f.left - 1 || a[1] < f.top - 1 || a[2] > f.right + 1 || a[3] > f.bottom + 1) bad.push('tràn: ' + a[4]);
    items.slice(i + 1).forEach(b => { const w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]); if (w > 2 && h > 5) bad.push('đè: ' + a[4] + ' × ' + b[4]); });
  });
  return bad;
}
'''

def main():
    args = [a for a in sys.argv[1:] if a != '--sua']; write = '--sua' in sys.argv
    files = args or sorted(glob.glob(os.path.join(ROOT, 'assets/**/*.svg'), recursive=True))
    lib = '(() => { const M = {}; const load = (f) => { const module = { exports: {} }; const require = (n) => ({}); const __dirname = ""; f(module, require, __dirname); Object.assign(M, module.exports); };\n'
    for name in ('plain-fractions.js', 'svg-fractions.js'):
        lib += 'load((module, require, __dirname) => {\n' + open(os.path.join(ROOT, 'tools', name), encoding='utf8').read() + '\n});\n'
    lib += 'window.lm = M; })();'
    total = 0
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', args=['--no-sandbox']); page = b.new_page(viewport={'width': 1400, 'height': 1200})
        page.goto('about:blank'); page.evaluate(lib)
        for f in files:
            s = open(f, encoding='utf8').read()
            if not any(SLASH.search(re.sub(r'<[^>]*>', '', m.group(2))) for m in TEXT.finditer(s)): continue
            body = s[s.index('<svg'):]
            show = lambda x: page.evaluate('(x) => { document.body.innerHTML = x; }', x)
            show(body); before = page.evaluate(CHECK); out = []; pos = 0; n = 0; left = []
            start = s.index('<svg')
            for i, m in enumerate(TEXT.finditer(s, start)):
                if not SLASH.search(re.sub(r'<[^>]*>', '', m.group(2))): continue
                g = page.evaluate(JS, {'index': i})
                if not g: continue
                if '<' in m.group(2): left.append(html.unescape(re.sub(r'<[^>]*>', '', m.group(2)))); continue
                out.append(s[pos:m.start()] + g); pos = m.end(); n += 1
            if left: print('CÓ TSPAN', os.path.relpath(f, ROOT), left)
            if not n: continue
            total += n; new = ''.join(out) + s[pos:]
            show(re.sub(r'<g(?=[^>]*>(?:<text[^>]*>[^<]*</text>)*<rect x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*"[^>]*/><text)', '<g data-ps="1"', new[new.index('<svg'):]))
            bad = [x for x in page.evaluate(CHECK) if x not in before]
            print(n, os.path.relpath(f, ROOT), '; '.join(bad))
            if write: open(f, 'w', encoding='utf8').write(new)
        b.close()
    print('Tổng', total, 'nhãn', 'đã sửa' if write else 'cần sửa (thêm --sua để sửa)')

main()
