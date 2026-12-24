"""Chèn 20 đề vào data/library-online.json, chép hình, thêm câu tiếng Anh vào tools/de-on-tap/en.json: python3 chen_bo.py /tmp/bo20"""
import json, os, re, shutil, sys, glob
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); T = sys.argv[1]
de = json.load(open(T + '/de.json', encoding='utf-8')); dich = json.load(open(T + '/dich.json', encoding='utf-8'))
p = R + '/data/library-online.json'; L = json.load(open(p, encoding='utf-8')); moi = {d['slug'] for d in de}; L = [i for i in L if i['slug'] not in moi]
assert not {d['ma'] for d in de} & {i['ma'] for i in L}
k = next(i for i, d in enumerate(L) if d['ma'] == 'rhfugs') + 1; L[k:k] = de
open(p, 'w', encoding='utf-8', newline='\n').write(json.dumps(L, ensure_ascii=False, indent=2) + '\n')
D = R + '/assets/img/de-thi-thu/'
for f in glob.glob(D + 'dt-*.svg'): os.remove(f)
for f in glob.glob(T + '/hinh/*.svg'): shutil.copy(f, D)
f = R + '/tools/de-on-tap/en.json'; goc = open(f, encoding='utf-8').read(); B = json.loads(goc); loi = them = 0
CT = re.compile(r'\$[^$]+\$')
def cau(s): return [c for doan in re.split(r'\n+', re.sub(r'!\[.*?\]\(.*?\)', '', s)) if doan.strip() and not re.match(r'\|[-: |]+\|$', doan.strip()) for o in (doan.strip().strip('|').split('|') if doan.strip().startswith('|') else [doan]) for c in re.split(r'(?<=[.!?:;])\s+', CT.sub(lambda m: '\x01%s\x02' % m.group(0).replace(' ', '\x03'), o.strip())) if c]
def khoa(c): F = [x.replace('\x03', ' ') for x in re.findall('\x01(.*?)\x02|(?=")(")', c) for x in [x[0] or x[1]]]; return re.sub('\x01.*?\x02|"', '§', c), F
def ghep(vi, en, o):
    global loi, them
    a, b = cau(vi), cau(en)
    if len(a) != len(b): loi += 1; print('LỆCH CÂU', o, len(a), len(b)); [print('   ', i, '|', khoa(x)[0][:110], '|', khoa(y)[0][:110]) for i, (x, y) in enumerate(zip(a, b)) if x[:1] or y[:1]]; return
    for x, y in zip(a, b):
        (kv, Fv), (ke, Fe) = khoa(x), khoa(y)
        if not re.search('[A-Za-zÀ-ỹ]', kv): continue
        if Fv != Fe:
            if sorted(Fv) != sorted(Fe) or len(Fv) > 9: loi += 1; print('LỆCH CÔNG THỨC', o, '\n   ', Fv, '\n   ', Fe); continue
            con = list(range(len(Fv))); it = []
            for t in Fe: j = next(j for j in con if Fv[j] == t); con.remove(j); it.append(j + 1)
            z = iter(it); ke = re.sub('§', lambda m: '§%d' % next(z), ke)
        if kv in B and B[kv] != ke and not (o[0], kv) in cu: khac.setdefault(kv, set()).add((B[kv], ke))
        if kv not in B: B[kv] = ke; them += 1
cu, khac = set(), {}
# lời mô tả hình (đọc cho máy đọc màn hình); số trong lời mô tả là §
ALT = '''Đồ thị hàm số bậc ba có hai điểm cực trị (−§;|Graph of a cubic function with two extreme points (−§;
Đồ thị hàm số bậc ba có hai điểm cực trị (§;|Graph of a cubic function with two extreme points (§;
§) và (§;|§) and (§;
−§) và (§;|−§) and (§;
Viên gạch hình vuông cạnh § dm có hoạ tiết bốn cánh hoa chung đỉnh ở tâm|Square tile of side § dm with four petals sharing a vertex at the centre
Đồ thị hàm số liên tục trên đoạn [−§;|Graph of a function continuous on the interval [−§;
§] đi qua các điểm (−§;|§] passing through the points (−§;
Bảng biến thiên của hàm số có giá trị cực đại § tại x = § và giá trị cực tiểu § tại x = §|Variation table of a function with local maximum value § at x = § and local minimum value § at x = §
Bảng biến thiên của hàm số có giá trị cực đại § tại x = −§ và giá trị cực tiểu −§ tại x = §|Variation table of a function with local maximum value § at x = −§ and local minimum value −§ at x = §
Bảng biến thiên của hàm số có điểm cực đại x = −§, giá trị cực đại §, điểm cực tiểu x = §, giá trị cực tiểu −§|Variation table of a function with a local maximum at x = −§ of value § and a local minimum at x = § of value −§
Bảng biến thiên của hàm số có điểm cực đại x = §, giá trị cực đại §, điểm cực tiểu x = §, giá trị cực tiểu §|Variation table of a function with a local maximum at x = § of value § and a local minimum at x = § of value §
Đồ thị của đạo hàm là parabol cắt trục hoành tại x = −§ và x = §|The graph of the derivative is a parabola meeting the horizontal axis at x = −§ and x = §
Đồ thị của đạo hàm là parabol cắt trục hoành tại x = § và x = §|The graph of the derivative is a parabola meeting the horizontal axis at x = § and x = §
Đồ thị của đạo hàm f′(x) là parabol cắt trục hoành tại x = −§ và x = §|The graph of the derivative f′(x) is a parabola meeting the horizontal axis at x = −§ and x = §
Đồ thị của đạo hàm f′(x) là parabol cắt trục hoành tại x = § và x = §|The graph of the derivative f′(x) is a parabola meeting the horizontal axis at x = § and x = §
Đồ thị hàm phân thức có tiệm cận đứng x = −§, tiệm cận ngang y = §|Graph of a rational function with vertical asymptote x = −§ and horizontal asymptote y = §
Đồ thị hàm phân thức có tiệm cận đứng x = §, tiệm cận ngang y = §|Graph of a rational function with vertical asymptote x = § and horizontal asymptote y = §
Đồ thị hàm phân thức có tiệm cận đứng x = §, tiệm cận ngang y = −§|Graph of a rational function with vertical asymptote x = § and horizontal asymptote y = −§
Mảnh vườn giới hạn bởi đồ thị hàm số căn bậc hai của x, trục Ox và đường thẳng x = §|Garden bounded by the graph of the square root of x, the Ox axis and the line x = §
Mặt trước dạng parabol với cửa hình chữ nhật ở giữa, chân tại x = ±§, đỉnh cao § m, cửa rộng § m, cao § m|Parabolic front with a rectangular door in the middle, feet at x = ±§, top § m high, door § m wide and § m high
Hình phẳng giới hạn bởi đồ thị hàm số bậc ba và trục Ox, gồm hai phần đối xứng qua gốc toạ độ|Region bounded by the graph of a cubic function and the Ox axis, made of two parts symmetric about the origin
Đồ thị vận tốc theo thời gian:|Graph of velocity against time:
tăng đều từ § đến § m/s trong § giây, giữ nguyên đến giây thứ § rồi giảm đều về § ở giây thứ §|it rises steadily from § to § m/s in § seconds, stays constant until second § and then falls steadily to § at second §
Cổng hình parabol trong hệ trục toạ độ, chân cổng tại x = −§ và x = §, đỉnh cao § m|Parabolic gate in a coordinate system, feet at x = −§ and x = §, top § m high
Bảng biến thiên của hàm số không xác định tại x = §, có giới hạn § khi x → −∞ và § khi x → +∞|Variation table of a function undefined at x = §, with limit § as x → −∞ and § as x → +∞
Bảng biến thiên của hàm số không xác định tại x = −§, có giới hạn § khi x → −∞ và § khi x → +∞|Variation table of a function undefined at x = −§, with limit § as x → −∞ and § as x → +∞
Bảng biến thiên của hàm số không xác định tại x = §, có giới hạn −§ khi x → −∞ và § khi x → +∞|Variation table of a function undefined at x = §, with limit −§ as x → −∞ and § as x → +∞
Lưới đường gồm § ô ngang và § ô dọc, A ở góc dưới bên trái, B ở góc trên bên phải, C cách A § ô ngang và § ô dọc|Street grid § squares wide and § squares high, A at the bottom left, B at the top right, C § squares to the right of A and § square above it
Hình phẳng giới hạn bởi hai parabol y = x² và y = § − x²|Region bounded by the two parabolas y = x² and y = § − x²
Các hình vuông lồng nhau, đỉnh của hình sau là trung điểm các cạnh của hình trước|Nested squares, each with its vertices at the midpoints of the sides of the one before
Các tam giác đều lồng nhau, đỉnh của hình sau là trung điểm các cạnh của hình trước|Nested equilateral triangles, each with its vertices at the midpoints of the sides of the one before'''
for t in ALT.split('\n'):
    a, b = t.split('|')
    if a not in B: B[a] = b; them += 1
for q in dich:
    o = '%s %s %s' % (q['so'], q['cau'], q['khuon'])
    for vi, en in [q['skill'], q['prompt'], q['solution']] + [tuple(x) for x in q['options']]: ghep(vi, en, o)
for a, s in khac.items(): print('KHÁC BẢN CŨ', repr(a)[:150], [tuple(t[:150] for t in x) for x in s])
if loi == 0:
    json_kieu = 1 if goc.startswith('{\n "') else 2
    open(f, 'w', encoding='utf-8', newline='\n').write(json.dumps(dict(sorted(B.items())) if list(json.loads(goc)) == sorted(json.loads(goc)) else B, ensure_ascii=False, indent=json_kieu) + ('\n' if goc.endswith('\n') else ''))
print('lỗi', loi, 'câu thêm', them, 'khác bản cũ', len(khac))
