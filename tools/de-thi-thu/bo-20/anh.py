# ghép hình của một mô-đun thành một tấm để xem nhanh
import sys, importlib
from playwright.sync_api import sync_playwright
import khung
m = importlib.import_module(sys.argv[1])
for k in dir(m):
    if k[0] in 'CTS' and k[1:].isdigit():
        for f in getattr(m, k):
            for v in range(3 if k[0]=='C' else 2):
                try: f(v)
                except Exception: pass
H=''.join('<span style="display:inline-block;margin:4px;border:1px solid #f9c">'+s[s.index('<svg'):].replace('id="mt"','id="mt%d"'%i).replace('#mt)','#mt%d)'%i)+'</span>' for i,(s,_,_) in enumerate(khung.HINH.values()))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(viewport={'width':1500,'height':800}); g.set_content(H); g.screenshot(path='/tmp/anh-%s.png'%sys.argv[1],full_page=True); b.close()
print(len(khung.HINH))
