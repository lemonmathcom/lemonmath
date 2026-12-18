"""Public, fixed sources only. No credentials or repository write access."""
import concurrent.futures, datetime as dt, html, io, ipaddress, json, re, socket, sys, time
import unicodedata, urllib.parse as url, urllib.request as net
from pathlib import Path

VN = dt.timezone(dt.timedelta(hours=7))
def now():
    return dt.datetime.now(VN)

def eligible(g, t):
    return t.date()==dt.date(2026,12,18) and (t.hour,t.minute)>=((14,45) if g==5 else (15,35))

feeds = [
    'vnexpress.net/rss/giao-duc.rss','dantri.com.vn/rss/giao-duc.rss','tuoitre.vn/rss/giao-duc.rss',
    'vtv.vn/giao-duc.htm','vtcnews.vn','www.vietnamplus.vn','kinhtedothi.vn','anninhthudo.vn',
    'thi.tuyensinh247.com/de-thi-hoc-ki-lop-5-c30.html','toan.vn','hocmai.vn','vietjack.me','download.vn',
    'toanmath.com','thcs.toanmath.com','toanmath.com/de-thi-hk1-toan-12',
    'thcs.toanmath.com/de-thi-hk1-toan-9','thi.tuyensinh247.com','thi.tuyensinh247.com/de-thi-hoc-ki-c30.html',
    'thi.tuyensinh247.com/dap-an-de-thi-c16.html','thanhnien.vn/giao-duc.htm','kenh14.vn/hoc-duong.chn',
    'laodong.vn/giao-duc','giaoduc.net.vn','vndoc.com/de-thi-hoc-ki-1-lop5',
    'vndoc.com','toantieuhoc.vn','www.mathvn.com','loigiaihay.com','vietjack.com','tailieumoi.vn',
    'dantri.com.vn/giao-duc.htm','vietnamnet.vn/giao-duc','vnexpress.net/giao-duc',
    'giaoducthoidai.vn','hanoi.edu.vn','hanoimoi.vn','tienphong.vn/giao-duc.tpo','tuoitre.vn/giao-duc.htm',
    'hoatieu.vn','www.onluyen.vn','thuvienphapluat.vn/hoi-dap-phap-luat']
hosts = {f.split('/')[0] for f in feeds}
hosts.add('news.google.com')
cdn = {'images2.thanhnien.vn','kenh14cdn.com','media-cdn-v2.laodong.vn','photo-cms-giaoduc.epicdn.me','cdn.tuyensinh247.com','static.tuyensinh247.com','i-vnexpress.vnecdn.net',
       'static-images.vnncdn.net','cdnphoto.dantri.com.vn','icdn.dantri.com.vn','cdn.tuoitre.vn',
       'image.tienphong.vn','image.giaoducthoidai.vn','cdn.thuvienphapluat.vn',
       'i1-vnexpress.vnecdn.net','img.vndoc.com','img.loigiaihay.com','images.vietnamnet.vn'}
def safe(u, assets=False):
    p=url.urlsplit(u)
    return p.scheme=='https' and p.netloc in (hosts|cdn if assets else hosts)

class NoRedirect(net.HTTPRedirectHandler):
    def redirect_request(self,*args): return None

def get(u,limit=3000000):
    if not safe(u,True) and not re.fullmatch(r'https://raw\.githubusercontent\.com/lemonmathcom/lemonmath/hn18-bom-2026/tools/hn18/drafts/(5|9|12)\.json',u): raise ValueError('host')
    host=url.urlsplit(u).hostname
    if not all(ipaddress.ip_address(a[4][0]).is_global for a in socket.getaddrinfo(host,443)): raise ValueError('IP')
    with net.build_opener(NoRedirect).open(net.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; Lemonmath/1.0; +https://lemonmath.com/vi/lien-he/)'}),timeout=12) as r:
        b=r.read(limit+1)
        if len(b)>limit: raise ValueError('large')
        return b

def norm(s):
    return re.sub('[^a-z0-9]+',' ',unicodedata.normalize('NFD',html.unescape(url.unquote(s)).lower().replace('đ','d')).encode('ascii','ignore').decode()).strip()

def match(g, s):
    s=norm(s)
    return ('ha noi' in s and 'toan' in s and ('2026' in s or '18 12' in s)
        and (re.search(r'\b(?:lop |toan |khoi )'+str(g)+r'\b',s) or '5 9 12' in s)
        and re.search(r'\b(?:de|dap an|loi giai)\b',s)
        and not re.search(r'\b(?:mien thi|theo cau truc|truong|he thong|2026 11|bo de|de chung mau|minh hoa|thi thu|on tap|du doan|de cuong|2025|vao 10|thu suc|de mau|giua ki|giua hoc)\b',s))

def scan(f):
    u='https://'+f
    try:
        t=get(u).decode('utf8','replace')
        rows=[]
        for item in re.findall(r'<item\b[^>]*>(.*?)</item>',t,re.S):
            link=re.search(r'<link>(.*?)</link>',item,re.S)
            title=re.search(r'<title>(.*?)</title>',item,re.S)
            if link and title:
                addr=html.unescape(link[1].replace('<![CDATA[','').replace(']]>','').strip())
                if safe(addr): rows.append((addr,addr+' '+title[1]))
        for href,title in re.findall(r'''<a\b[^>]*?\bhref=["']([^"']+)["'][^>]*>(.*?)</a>''',t,re.S|re.I):
            link=url.urljoin(u,html.unescape(href)).split('#')[0]
            if safe(link) and len(link)<450:
                rows.append((link,link+' '+re.sub('<[^>]*>',' ',title)[:300]))
        return rows
    except Exception: return []

def news(g):
    query=f'"Toán" "Hà Nội" "lớp {g}" ("đề" OR "đáp án") after:2026-12-17'
    u='https://news.google.com/rss/search?'+url.urlencode(dict(q=query,hl='vi',gl='VN',ceid='VN:vi'))
    results=set()
    try:
        xml=get(u).decode('utf8','replace')
        for item in re.findall(r'<item>(.*?)</item>',xml,re.S):
            src=re.search(r'<source url="(.*?)"',item)
            if src and safe(src[1]) and match(g,item+' 18/12/2026'):
                results.add(url.urlsplit(src[1]).hostname)
    except Exception: pass
    return results

def bom(g):
    if not eligible(g,now()): return None
    try:
        d=json.loads(get(f'https://raw.githubusercontent.com/lemonmathcom/lemonmath/hn18-bom-2026/tools/hn18/drafts/{g}.json',90000))
        if d['grade']!=g or not isinstance(d['code'],str) or not isinstance(d['links'],list): return None
        if not 1<=len(d['links'])<=6 or not all(safe(u) for u in d['links']): return None
        if not isinstance(d['questions'],list) or len(d['questions'])!=d['count']: return None
        return d
    except Exception: return None

def discover(grades):
    with concurrent.futures.ThreadPoolExecutor(10) as pool:
        priority=set().union(*pool.map(news,grades))
        targets=list(dict.fromkeys([*feeds,*sorted(priority)]))
        lists=list(pool.map(scan,targets))
    lists.sort(key=lambda rows:not any(url.urlsplit(u).hostname in priority for u,_ in rows))
    print('Readable feeds:',sum(bool(v) for v in lists),'/',len(feeds),flush=True)
    result={}
    for g in grades:
        d=bom(g)
        found=[u for rows in lists for u,s in rows if match(g,s)]
        result[g]=list(dict.fromkeys((d['links'] if d else [])+found))[:12]
    return result

def media(u):
    t=get(u).decode('utf8','replace')
    stamp=re.search(r'(?:published_time|datePublished|class="postdate"|pubdate|article:published)[^0-9]{0,45}(\d{4}-\d\d-\d\d|\d\d/\d\d/\d{4})',t,re.I)
    if stamp and stamp[1] not in ('18/12/2026','2026-12-18'): return []
    if not stamp and not re.search(r'18/12/2026|2026-12-18|2026/1218',t): return []
    t=re.split(r'(?i)<(?:aside|footer)\b|class="(?:related-posts|mh-related|box-tin-lien-quan)',t)[0]
    items=[]
    for tag in re.findall(r'<(?:a|img|iframe)\b[^>]*>',t,re.I):
        for raw in re.findall(r'''(?:data-src|src|href)=["']([^"']+)''',tag,re.I):
            href=url.urljoin(u,html.unescape(raw))
            if not safe(href,True): continue
            p=url.urlsplit(href).path.lower()
            if p.endswith('.pdf'): return [href]
            if tag.lower().startswith('<img') and not re.search(r'content-pc|content-mobile|content-tablet|resize_|logo|avatar|thumb|banner|icon|advert|/ads/',p):
                items.append(href)
    return list(dict.fromkeys(items))[:18]

if __name__=='__main__':
    g=int(sys.argv[1])
    until=dt.datetime.fromisoformat(sys.argv[2])
    while now()<until:
        if eligible(g,now()):
            links=discover([g])[g]
            if links:
                print('Candidate pages:',len(links))
                Path('/tmp/hn-links').write_text(json.dumps(links))
                break
        t=now()
        start=t.replace(hour=14 if g==5 else 15,minute=45 if g==5 else 35,second=0)
        time.sleep(max(1,min(180,(start-t).total_seconds() if t<start else 180,(until-t).total_seconds())))
