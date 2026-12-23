from sua import *
sq='y ^ { 2 } '
sua([
('v7wasn','cau-mc-294-6',opt(3,'$\\begin{cases} x=-t \\\\ y=-3+t \\end{cases}$.')),
('v7wasn','cau-mc-421-31',nhieu(rep('prompt','$d_{ 1 }  :2x+y=0$','$d_{ 2 }  :2x+y=0$'),rep('solution','Đường thẳng$\\Delta$','Đường thẳng $\\Delta$'))),
('neb4fo','cau-mc-1380-16',nhieu(rep('prompt','-2x+8y-23=9','-2x+8y-23=0'),rep('solution','-2x+8y-23=9','-2x+8y-23=0'))),
('zc7sxr','cau-mc-1086-19',nhieu(opt(0,'$F_{ 1 }  \\left ( { -5;0 } \\right ),F_{ 2 }  \\left ( { 5;0 } \\right )$.'),opt(2,'$F_{ 1 }  \\left ( { -4;0 } \\right ),F_{ 2 }  \\left ( { 4;0 } \\right )$.'),rep('solution','\\left ( { 5;0 } \\right )$,','\\left ( { 5;0 } \\right )$.'))),
('zc7sxr','cau-mc-151-17',opt(0,'$A\\left ( { \\sqrt[] { 3 };0 } \\right )$.')),
('zc7sxr','cau-mc-1566-5',nhieu(opt(0,'$'+sq+'=20x$.'),opt(1,'$'+sq+'=30x$.'),opt(2,'$'+sq+'=15x$.'),opt(3,'$'+sq+'=10x$.'),rep('solution','là$y=20x$','là $'+sq+'=20x$'),rep('prompt','\\right )$là:','\\right )$ là:'))),
('zc7sxr','cau-mc-589-4',nhieu(rep('prompt','chu vi bằng $6$','chu vi bằng $12$'),rep('solution','2a+2b=6','2\\left ( { 2a+2b } \\right )=12'))),
('zc7sxr','cau-mc-662-17',nhieu(ans('B'),rep('solution','Tiêu cự là $8$ $\\Rightarrow$ $a ^ { 2 } -b ^ { 2 } =64$','Tiêu cự là $8$ $\\Rightarrow c=4\\Rightarrow$ $a ^ { 2 } -b ^ { 2 } =16$'),rep('solution','$\\frac { 2 } { 3 }a ^ { 2 } =64$ $\\Leftrightarrow$ $a ^ { 2 } =96 \\Rightarrow b ^ { 2 } =32$. Vậy $a ^ { 2 } +b ^ { 2 } =128$','$\\frac { 2 } { 3 }a ^ { 2 } =16$ $\\Leftrightarrow$ $a ^ { 2 } =24 \\Rightarrow b ^ { 2 } =8$. Vậy $a ^ { 2 } +b ^ { 2 } =32$'))),
('zc7sxr','cau-mc-1696-25',nhieu(rep('prompt','Một cái cầu có dây cáp treo hình parabol, cầu dài 120 m và được nâng đỡ bởi những thanh thẳng đứng treo từ cáp xuống, thanh dài nhất là 20 m, thanh ngắn nhất là 8 m.','Một cái cầu có dây cáp treo hình parabol. Mỗi đầu dây cáp cách trục đối xứng của parabol 60 m và cao hơn điểm thấp nhất của dây cáp 20 m.'),rep('prompt','Phương trình chính tắc của Parabol là:','Chọn gốc tọa độ tại điểm thấp nhất của dây cáp, trục $Ox$ trùng với trục đối xứng của parabol và hướng lên trên. Phương trình chính tắc của parabol là:'),
  opt(1,'$'+sq+'=180x$.'),opt(3,'$'+sq+'=\\frac { 20 } { 3 }x$.'),lambda q:q.__setitem__('solution','Trong hệ trục đã chọn, trục $Ox$ hướng lên trên nên đầu dây cáp là điểm $M\\left ( { 20;60 } \\right )$.\nPhương trình chính tắc có dạng $y ^ { 2 } =2px$ với $p > 0$. Thay tọa độ $M$ ta được $60 ^ { 2 } =2p.20\\Rightarrow 2p=180$.\nVậy phương trình chính tắc của parabol là $y ^ { 2 } =180x$.'))),
])
import json,hashlib
C=json.load(open('cau.json',encoding='utf8')); P='/home/claude/lemonmath/giao-viec/goi-y-ba-nac/gemini/du-lieu.json'; s=open(P,encoding='utf8').read(); d=json.loads(s)
o=d['cau']['TD-231']['da']; assert s.count(o)==1; s=s.replace(o,hashlib.sha256(b'lemonmath TD-231 B').hexdigest()[:10]); open(P,'w',encoding='utf8').write(s)
C['TD-231']['k']='B'; json.dump(C,open('cau.json','w',encoding='utf8'),ensure_ascii=False)
