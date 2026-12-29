#!/usr/bin/env python3
"""The test builder's numbers agree with each other (not run by GitHub Actions).

  npm run build && python3 -m http.server 8124 --directory dist &
  python3 tools/test/teacher-counts-e2e.py [http://localhost:8124]

For each grade, in Vietnamese and English: lessons, levels of each chapter, parts, matrix cells, filter buttons and the list
all add up to the number beside the grade, and the twelve grades to "Ngân hàng hiện có N câu hỏi." (owner, 30/12/2026).
Then on a phone: rows + "+N câu cùng dạng" = the lesson's number, the "+N" button opens, the computer fills up as asked.
Needs Python Playwright and Chrome (CHROME=/path/to/chrome).
"""
import os, re, sys
from playwright.sync_api import sync_playwright
SITE=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8124').rstrip('/')
bad=0
def ck(c,m):
    global bad
    if not c: bad+=1
    print(('OK  ' if c else 'LOI ')+m)
num=lambda s:int(re.sub(r'\D','',s) or 0)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    for lang,url in (('vi','/vi/giao-vien/'),('en','/teachers/')):
        pg=b.new_page(viewport={'width':1280,'height':900}); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
        pg.goto(SITE+url); pg.wait_for_selector('#tq-grade option[value=g12]',state='attached')
        lead=num(pg.inner_text('#tq-intro strong')); tot=0
        for g in range(1,13):
            lab=num(re.search(r'\(([\d.,]+)\)',pg.eval_on_selector(f'#tq-grade option[value=g{g}]','e=>e.textContent')).group(1)); tot+=lab
            pg.select_option('#tq-grade',f'g{g}'); pg.wait_for_selector('#tq-tree input[data-l]',state='attached',timeout=60000)
            r=pg.evaluate('''()=>{document.querySelector('#tq-all').click();
              const n=s=>+(String(s).replace(/\\D/g,'')||0), S=a=>a.reduce((x,y)=>x+y,0), q=s=>[...document.querySelectorAll(s)];
              const per=q('#tq-tree details').map(d=>[S([...d.querySelectorAll('li small')].map(e=>n(e.textContent))), S(d.querySelector('.tq-lvc').textContent.split('·').map(n))]);
              return {less:S(per.map(x=>x[0])), ch:per.every(x=>x[0]===x[1]), lv:S(per.map(x=>x[1])),
               kinds:S(['mc','tf','sa','tl'].map(k=>n(document.querySelector('#tq-h-'+k).textContent.split('·')[0]))),
               cells:S(q('[data-mh]').filter(e=>!e.dataset.mh.endsWith('*')).map(e=>n(e.textContent))),
               any:S(q('[data-mh]').filter(e=>e.dataset.mh.endsWith('*')).map(e=>n(e.textContent))),
               fy:S(q('#tq-fy .cr-chip small').map(e=>n(e.textContent))), fv:S(q('#tq-fv .cr-chip small').map(e=>n(e.textContent))),
               info:n(document.querySelector('#tq-pinfo').textContent.split(/câu|questions/)[0])}}''')
            ck(all(r[k]==lab for k in ('less','lv','kinds','cells','any','fy','fv','info')) and r['ch'],f'{lang} lop {g}: nhan {lab} {r}')
        ck(tot==lead,f'{lang}: 12 lop cong lai {tot} = loi dan {lead}')
        ck(not errs,f'{lang} khong loi script {errs}')
        pg.close()
    # list, families, random (grade 11, one lesson with many copies)
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    pg.goto(SITE+'/vi/giao-vien/#tq-app'); pg.wait_for_selector('#tq-grade option[value=g11]',state='attached')
    pg.select_option('#tq-grade','g11'); pg.wait_for_selector('#tq-tree input[data-l]',state='attached')
    i=pg.evaluate('''()=>{const li=[...document.querySelectorAll('#tq-tree li')].find(l=>/Lu[ỹy].? ?th[ừu]a|Lũy thừa/i.test(l.textContent)); li.closest('details').open=true; const c=li.querySelector('input'); c.click(); return li.textContent.trim()}'''); print('bai:',i); n=num(re.search(r'\((\d+)\)$',i).group(1))
    f=lambda:pg.evaluate('''()=>({rows:document.querySelectorAll('.tq-r').length, plus:[...document.querySelectorAll('.tq-fam')].reduce((a,e)=>a+ +e.textContent.match(/\\d+/)[0],0), more:document.querySelector('#tq-more').hidden?0:+document.querySelector('#tq-more').textContent.match(/([\\d.]+)\\)/)[1].replace('.','')})''')
    s=f(); ck(s['rows']+s['plus']+s['more']==n,f'danh sach: {s} = {n}')
    first=pg.locator('.tq-fam').first; first.scroll_into_view_if_needed(); k=num(first.inner_text().split('câu')[0]); y0=pg.evaluate('scrollY')
    first.click(); s2=f(); ck(s2['rows']==s['rows']+k and s2['rows']+s2['plus']+s2['more']==n and abs(pg.evaluate('scrollY')-y0)<3,f'mo +{k}: {s2}')
    ck(pg.evaluate("[...document.querySelectorAll('.tq-r')].every((r,i)=>+r.dataset.i===i)"),'thu tu dong dung')
    # tick the second copy: picked = 1
    pg.evaluate("document.activeElement.click()"); ck('1' in pg.inner_text('#tq-pc'),pg.inner_text('#tq-pc')); pg.evaluate("document.activeElement.click()")
    # fill: 60 MC from this lesson
    av=num(pg.inner_text('#tq-h-mc').split('·')[0]); pg.fill('#tq-n-mc','60'); pg.fill('#tq-n-tf','0'); pg.fill('#tq-n-sa','0'); pg.click('#tq-fill')
    ck(num(pg.inner_text('#tq-pc'))==min(60,av),f'may chon du {pg.inner_text("#tq-pc")} / co {av}: {pg.inner_text("#tq-pmsg")}')
    s3=f(); ck(s3['rows']+s3['plus']+s3['more']==n and pg.locator('.tq-r.on').count()==min(60,av),f'sau khi may chon: {s3}, dong co tich {pg.locator(".tq-r.on").count()}')
    pg.fill('#tq-n-mc','10'); pg.click('#tq-unpick'); pg.click('#tq-fill'); ck('cùng dạng' not in pg.inner_text('#tq-pmsg'),'10 cau: khong lap dang: '+pg.inner_text('#tq-pmsg'))
    ck(not errs,f'khong loi script {errs}')
    b.close()
print('SO LOI',bad)
sys.exit(1 if bad else 0)
