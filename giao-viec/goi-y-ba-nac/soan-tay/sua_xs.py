from sua import *
sua([
('psuxow','cau-mc-182-13',opt(2,'$\\frac { 3 } { 28 }$.')),
('psuxow','cau-mc-202-16',nhieu(opt(0,'$\\frac { 1 } { 221 }$.'),rep('solution','\\frac { 1 } { 121 }$.','\\frac { 1 } { 221 }$.'))),
('psuxow','cau-mc-231-20',nhieu(opt(0,'$\\frac { 2 } { 3 }$.'),opt(1,'$\\frac { 7 } { 8 }$.'),opt(2,'$\\frac { 15 } { 16 }$.'),opt(3,'$\\frac { 1 } { 16 }$.'),
  lambda q:q.__setitem__('solution','Gọi $A$ là biến cố “Số lần tung không vượt quá bốn”. Biến cố đối $\\overline { A }$ xảy ra khi phải tung tới lần thứ năm, tức là cả bốn lần tung đầu đều ngửa.\nXét bốn lần tung đầu: có $2 ^ { 4 }=16$ kết quả đồng khả năng, trong đó đúng $1$ kết quả gồm toàn mặt ngửa.\nDo đó $P\\left ( { \\overline { A } } \\right )=\\frac { 1 } { 16 }$ và $P\\left ( { A } \\right )=1-\\frac { 1 } { 16 }=\\frac { 15 } { 16 }$.\nChú ý: sáu cách kết thúc trò chơi không đồng khả năng, nên không thể lấy $\\frac { 4 } { 6 }$.'))),
('psuxow','cau-mc-287-26',nhieu(opt(1,'$\\frac { 18 } { 36 }$.'),rep('solution','=\\frac { 18 } { 36 }=0.5$','=\\frac { 18 } { 36 }$.'),rep('solution','của 2 lần giao là lẻ','của 2 lần gieo là lẻ'))),
('psuxow','cau-mc-393-39',rep('solution','Tập hợp $D$ có $6$ phần tử','Tập hợp $D$ có $8$ phần tử')),
('psuxow','cau-mc-409-41',nhieu(rep('prompt','Chọn ngẫu nhiên 13 lá bài từ bộ bài tú lơ khơ gồm 52 lá. Tính xác suất để 13 lá bài được chọn có 6 lá ghép được thành “ba đôi thông”','Chọn ngẫu nhiên 6 lá bài từ bộ bài tú lơ khơ gồm 52 lá. Tính xác suất để 6 lá bài được chọn ghép được thành “ba đôi thông”'),
  opt(0,'$\\frac { 54 } { 508963 }$.'),opt(1,'$\\frac { 9 } { 508963 }$.'),opt(2,'$\\frac { 1 } { 2035852 }$.'),opt(3,'$\\frac { 297 } { 2544815 }$.'),
  lambda q:q.__setitem__('solution','Số phần tử của không gian mẫu là $C_{ 52 }  ^{ 6 }=20358520$.\nGọi $A$ là biến cố “6 lá bài ghép được thành ba đôi thông”. Không tính đôi 2 nên ba đôi liên tiếp có thể là 3-4-5, 4-5-6, …, Q-K-A, tất cả có $10$ bộ.\nVới mỗi bộ, mỗi đôi có $C_{ 4 }  ^{ 2 }=6$ cách chọn, nên số phần tử của $A$ là $10.6 ^ { 3 }=2160$.\nXác suất cần tìm là $\\frac { 2160 } { 20358520 }=\\frac { 54 } { 508963 }$.'))),
('psuxow','cau-mc-483-48',nhieu(ans('C'),rep('prompt','Có $7$chiếc','Có $7$ chiếc'),lambda q:q.__setitem__('solution',q['solution'].replace('$2.1.2.1.3!=12$','$2.2.1.1.3!=24$').replace('=48$ (cách)','=24+24+24=72$ (cách)').replace('\\frac { 48 } { 7! }=\\frac { 1 } { 105 }$','\\frac { 72 } { 7! }=\\frac { 1 } { 70 }$').replace('$2!2!3!$(cách)','$2!2!3!=24$ (cách)').replace('Xếp học $1$ sinh','Xếp $1$ học sinh').replace('học sinh lớp$C$','học sinh lớp $C$').replace('lớp $B$lần','lớp $B$ lần').replace('lớp ${ \\rm{ A } }$xếp','lớp $A$ xếp')))),
])
import json,hashlib
C=json.load(open('cau.json',encoding='utf8')); P='/home/claude/lemonmath/giao-viec/goi-y-ba-nac/gemini/du-lieu.json'; s=open(P,encoding='utf8').read(); d=json.loads(s)
for ma,k in (('XS-060','C'),):
    C[ma]['k']=k; o=d['cau'][ma]['da']; assert s.count(o)==1; s=s.replace(o,hashlib.sha256(f'lemonmath {ma} {k}'.encode()).hexdigest()[:10])
F=lambda a,b:'\\frac {%s} {%s}'%(a,b)
C['XS-031']['o'][2]=F(3,28); C['XS-034']['o'][0]=F(1,221); C['XS-038']['o']=[F(2,3),F(7,8),F(15,16),F(1,16)]; C['XS-043']['o'][1]=F(18,36); C['XS-055']['o']=[F(54,508963),F(9,508963),F(1,2035852),F(297,2544815)]
C['XS-055']['q']=C['XS-055']['q'].replace('Chọn ngẫu nhiên 13 lá','Chọn ngẫu nhiên 6 lá').replace('13 lá bài được chọn có 6 lá ghép','6 lá bài được chọn ghép')
json.dump(C,open('cau.json','w',encoding='utf8'),ensure_ascii=False); open(P,'w',encoding='utf8').write(s)
