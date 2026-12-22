"""Lists sitemap pages that carry a noindex robots tag (kiểm tra 22/12/2026).

    python3 tools/test/sitemap-noindex.py <built site folder> <site url>

For each <loc> and each hreflang alternate in sitemap.xml, opens the built page and reports those whose HTML has
<meta name="robots" ... noindex>, those that are missing, and a count per top folder.
"""
import os, re, sys, collections
out, site = sys.argv[1], sys.argv[2].rstrip('/')
xml = open(os.path.join(out, 'sitemap.xml'), encoding='utf8').read()
locs = re.findall(r'<loc>([^<]+)</loc>', xml)
alts = set(re.findall(r'hreflang="[^"]+" href="([^"]+)"', xml)) - set(locs)
rob = re.compile(r'<meta[^>]+name="robots"[^>]+content="[^"]*noindex', re.I)
def page(u):
    p = u[len(site):].split('#')[0].split('?')[0].lstrip('/')
    p = p.replace('&amp;', '&')
    f = os.path.join(out, p)
    if p == '' or p.endswith('/'): f = os.path.join(f, 'index.html')
    elif not os.path.splitext(p)[1]: f = os.path.join(f, 'index.html')
    return f
for label, group in (('loc', locs), ('alternate', sorted(alts))):
    bad, missing = [], []
    for u in group:
        f = page(u)
        if not os.path.exists(f): missing.append(u); continue
        if f.endswith('.html') and rob.search(open(f, encoding='utf8', errors='ignore').read(4000)): bad.append(u)
    print('== %s: %d urls, %d noindex, %d missing' % (label, len(group), len(bad), len(missing)))
    c = collections.Counter('/'.join(u[len(site):].strip('/').split('/')[:2]) for u in bad)
    for k, v in c.most_common(30): print('  noindex', v, k)
    for u in bad[:40]: print('  NOINDEX', u)
    c2 = collections.Counter('/'.join(u[len(site):].strip('/').split('/')[:2]) for u in missing)
    for k, v in c2.most_common(15): print('  missing', v, k)
