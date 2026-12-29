import json,re,urllib.request,zipfile,io,subprocess,html,time
from concurrent.futures import ThreadPoolExecutor
urls=json.load(open('urls.json'))
NUM={}
def get(u):
    err=None
    for i in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'lemonmath-ci'}),timeout=90).read()
        except Exception as e: err=e; time.sleep(2)
    raise err
def text(u,b,k):
    if u.endswith('.pdf'):
        open(f'/tmp/{k}.pdf','wb').write(b); return subprocess.run(['pdftotext','/tmp/%s.pdf'%k,'-'],capture_output=True,text=True).stdout.split('\n')
    try:
        x=zipfile.ZipFile(io.BytesIO(b)).read('word/document.xml').decode('utf-8','ignore')
        ps=re.split(r'</w:p>',x)
        NUM[k]=sum(1 for q in ps if '<w:numPr>' in q and re.sub(r'<[^>]+>','',q).strip())
        return [html.unescape(re.sub(r'<[^>]+>','',q)) for q in ps]
    except zipfile.BadZipFile:
        open(f'/tmp/{k}.doc','wb').write(b); return subprocess.run(['catdoc','-d','utf-8','/tmp/%s.doc'%k],capture_output=True,text=True).stdout.split('\n')
def one(a):
    k,(p,u)=a
    try:
        paras=[re.sub(r'\s+',' ',q).strip() for q in text(u,get(u),k)]; paras=[q for q in paras if q]
        q=sum(1 for x in paras if re.match(r'^(Câu|CÂU|Bài|BÀI)\s*\d+\s*[.:)(\[]',x))
        A=sum(1 for x in paras if re.match(r'^A[.)]\s*\S',x)); C=sum(1 for x in paras if re.match(r'^(Chọn|Đáp án)\s*:?\s*[A-D]\b',x)); D=sum(1 for x in paras if re.match(r'^a\)',x)); T=sum(1 for x in paras if re.match(r'^(Trả lời|Đáp số)\s*:',x))
        return p,{'q':q,'A':A,'C':C,'D':D,'T':T,'num':NUM.get(k,0),'lg':sum(1 for x in paras if re.match(r'^(Lời giải|LỜI GIẢI|Hướng dẫn|Chọn [A-D])',x)),'n':len(paras)}
    except Exception as e: return p,{'err':str(e)[:80]}
with ThreadPoolExecutor(8) as ex:
    for p,v in ex.map(one,enumerate(urls.items())): print('@@'+json.dumps([p,v],ensure_ascii=False))
