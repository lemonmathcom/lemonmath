import json,urllib.request,urllib.parse,subprocess,os,time,re,zipfile,io,html,sys
from concurrent.futures import ThreadPoolExecutor
U=json.load(open('few.json')); N=int(os.environ.get('N','0')) or len(U)
def get(u):
    err=None
    for i in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'lemonmath-ci'}),timeout=90).read()
        except Exception as e: err=e; time.sleep(2)
    raise err
def todocx(b,d):
    try: zipfile.ZipFile(io.BytesIO(b)); return b
    except zipfile.BadZipFile:
        open(f'{d}/a.doc','wb').write(b)
        subprocess.run(['soffice','-env:UserInstallation=file://'+d+'/lo','--headless','--convert-to','docx:MS Word 2007 XML','--outdir',d,f'{d}/a.doc'],capture_output=True,timeout=240)
        return open(f'{d}/a.docx','rb').read()
def one(a):
    k,(p,u)=a; d=f'/tmp/w{k}'; os.makedirs(d,exist_ok=True)
    try:
        b=get(u); z=zipfile.ZipFile(io.BytesIO(b)); src='clean'
        if not any(n.startswith('word/embeddings/') for n in z.namelist()):
            try:
                b2=todocx(get('https://kho-goc.lemonmath.com/tai-lieu/kho-dropbox/'+urllib.parse.quote(p)),d); z2=zipfile.ZipFile(io.BytesIO(b2))
                if any(n.startswith('word/embeddings/') for n in z2.namelist()): z=z2; src='goc'
            except Exception as e: src='clean ('+str(e)[:40]+')'
        doc=z.read('word/document.xml').decode('utf-8','ignore')
        rels=dict(re.findall(r'Id="(rId\d+)"[^>]*Target="([^"]+)"',z.read('word/_rels/document.xml.rels').decode()))
        rels.update({v:k for k,v in []})
        bins={}
        for rid,t in rels.items():
            if t.startswith('embeddings/') and t.endswith('.bin'):
                f=f'{d}/{rid}.bin'; open(f,'wb').write(z.read('word/'+t)); bins[rid]=f
        mm={}
        if bins:
            r=subprocess.run(['ruby','mt.rb',*bins.values()],capture_output=True,text=True,timeout=300)
            try: mm={a:re.sub(r'^<\?xml[^>]*\?>\s*','',b) for a,b in json.loads(r.stdout).items()}
            except Exception: mm={}
        else: r=None
        out=[]
        for para in re.split(r'</w:p>',doc):
            s=[]
            for m in re.finditer(r'<w:t[^>]*>([^<]*)</w:t>|<w:object.*?</w:object>|<m:oMath>.*?</m:oMath>|<w:tab/>',para,re.S):
                if m.group(1) is not None: s.append(html.escape(html.unescape(m.group(1)),False))
                elif m.group(0)=='<w:tab/>': s.append(' ')
                elif m.group(0).startswith('<w:object'):
                    rid=re.search(r'<o:OLEObject[^>]*r:id="(rId\d+)"',m.group(0))
                    x=mm.get(bins.get(rid.group(1),''),'') if rid else ''
                    s.append(x if x.startswith('<math') else '[công thức]')
                else: s.append('[omml]'+''.join(re.findall(r'<m:t[^>]*>([^<]*)</m:t>',m.group(0))))
            if s: out.append('<p>'+''.join(s)+'</p>')
        h='<html><body>'+'\n'.join(out)+'</body></html>'
        md=subprocess.run(['pandoc','-f','html','-t','markdown-raw_html-native_divs-native_spans','--wrap=none'],input=h,capture_output=True,text=True,timeout=120).stdout
        return p,{'md':md[:50000],'src':src,'ole':len(bins),'ok':sum(1 for v in mm.values() if v.startswith('<math')),'e1':(list(mm.values())[:1] or [r.stderr[-300:] if bins else ''])[0][:300]}
    except Exception as e: return p,{'err':str(e)[:150]}
with ThreadPoolExecutor(4) as ex:
    it=sorted(U.items(),key=lambda x:x[0].startswith('Lớp 10/B')) if N<len(U) else list(U.items())
    for p,v in ex.map(one,list(enumerate(it))[:N]): print('@@'+json.dumps([p,v],ensure_ascii=False))
