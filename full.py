import json,urllib.request,subprocess,os,time,re
from concurrent.futures import ThreadPoolExecutor
U=json.load(open('few.json'))
def get(u):
    for i in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'lemonmath-ci'}),timeout=90).read()
        except Exception as e: err=e; time.sleep(2)
    raise err
def one(a):
    k,(p,u)=a; d=f'/tmp/w{k}'; os.makedirs(d,exist_ok=True)
    try:
        ext=os.path.splitext(u)[1].lower() or '.docx'; f=f'{d}/in{ext}'; open(f,'wb').write(get(u))
        if ext=='.pdf': return p,{'md':subprocess.run(['pdftotext','-layout',f,'-'],capture_output=True,text=True,timeout=120).stdout[:40000],'kind':'pdf'}
        subprocess.run(['soffice',f'-env:UserInstallation=file:///tmp/lo{k%4}','--headless','--convert-to','docx:MS Word 2007 XML','--outdir',f'{d}/o',f],capture_output=True,timeout=240)
        g=f'{d}/o/in.docx'
        if not os.path.exists(g): g=f
        md=subprocess.run(['pandoc',g,'-t','markdown-raw_html-native_divs-native_spans','--wrap=none'],capture_output=True,text=True,timeout=120).stdout
        md=re.sub(r'!\[\]\([^)]*\)(\{[^}]*\})?','[hình]',md)
        return p,{'md':md[:40000],'kind':ext}
    except Exception as e: return p,{'err':str(e)[:100]}
with ThreadPoolExecutor(4) as ex:
    for p,v in ex.map(one,enumerate(U.items())): print('@@'+json.dumps([p,v],ensure_ascii=False))
