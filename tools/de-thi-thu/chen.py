# Chèn (hoặc thay) một đề thi thử vào data/library-online.json và chép hình:
#   cd <thư mục tạm> && python3 <kho>/tools/de-thi-thu/so-1/soan.py && python3 <kho>/tools/de-thi-thu/so-1/ve_hinh.py
#   python3 <kho>/tools/de-thi-thu/chen.py <thư mục tạm> de-so-1.json
import glob, json, os, shutil, sys
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
T, ten = sys.argv[1:3]
p = os.path.join(R, 'data', 'library-online.json')
de = json.load(open(os.path.join(T, ten), encoding='utf-8'))
L = [i for i in json.load(open(p, encoding='utf-8')) if i['slug'] != de['slug']]
assert de['ma'] not in {i['ma'] for i in L}, 'trùng mã ' + de['ma']
L.append(de)
open(p, 'w', encoding='utf-8', newline='\n').write(json.dumps(L, ensure_ascii=False, indent=2) + '\n')
d = os.path.join(R, 'assets', 'img', 'de-thi-thu')
os.makedirs(d, exist_ok=True)
for f in glob.glob(os.path.join(T, 'hinh', '*.svg')):
    shutil.copy(f, d)
print('Đã chèn', de['tieu_de'])
