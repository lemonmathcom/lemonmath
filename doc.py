import json,re,urllib.request,zipfile,io,subprocess,html,time
urls=json.load(open('urls.json'));out={}
for p,u in urls.items():
    err=''
    try:
        b=None
        for i in range(3):
            try: b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'lemonmath-ci'}),timeout=60).read();break
            except Exception as e: err=str(e);time.sleep(2)
        if b is None: out[p]={'err':err};continue
        if u.endswith('.pdf'):
            open('t.pdf','wb').write(b); t=subprocess.run(['pdftotext','-l','2','t.pdf','-'],capture_output=True,text=True).stdout
            paras=[x.strip() for x in t.split('\n')]
        else:
            x=zipfile.ZipFile(io.BytesIO(b)).read('word/document.xml').decode('utf-8','ignore')
            paras=[html.unescape(re.sub(r'<[^>]+>','',q)).strip() for q in re.split(r'</w:p>',x)]
        out[p]={'t':[re.sub(r'\s+',' ',q)[:140] for q in paras if q.strip()][:14]}
    except Exception as e: out[p]={'err':str(e)}
json.dump(out,open('out.json','w'),ensure_ascii=False,indent=0)
print(len(out),sum('err' in v for v in out.values()))
