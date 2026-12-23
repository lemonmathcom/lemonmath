from sua import *
sua([
('4tnzx2','cau-mc-175-1',nhieu(rep('prompt','của số $0,47$ là','của số $0,47$ không vượt quá số nào nhỏ nhất trong các số sau?'),rep('solution','0,47-4,471','0,47-0,471'))),
('4tnzx2','cau-mc-180-2',nhieu(rep('prompt','của số $0,429$ là','của số $0,429$ không vượt quá số nào nhỏ nhất trong các số sau?'),rep('solution','0,429-4,4285','0,429-0,4285'))),
('4tnzx2','cau-mc-185-3',nhieu(ans('C'),rep('solution','của chu vi là 26,7.','của chu vi là 26,8.'))),
('4tnzx2','cau-mc-362-39',rep('prompt','Độ dài tấm tôn được','Độ dài đường chéo của tấm tôn được')),
('4tnzx2','cau-mc-369-40',nhieu(lambda q:q.__setitem__('prompt','Vận tốc ánh sáng là 300 nghìn km/s. Trong một năm (giả sử một năm có 365 ngày), ánh sáng đi được bao nhiêu nghìn kilômét? Viết kết quả dưới dạng kí hiệu khoa học.'),opt(3,'$94,608.10 ^ { 9 }$.'),rep('solution','$31536000.300=9,4608.10 ^ { 9 }$ km','$31536000.300=9,4608.10 ^ { 9 }$ nghìn km'))),
('3xxdns','cau-mc-902-9',nhieu(opt(0,'$Q_{ 1 }  =5,\\,Q_{ 2 }  =9,\\,Q_{ 3 }  =12$.'),rep('solution','Vậy $Q_{ 1 }  =9,\\,Q_{ 2 }  =5','Vậy $Q_{ 1 }  =5,\\,Q_{ 2 }  =9'))),
])
P='/home/claude/lemonmath/tools/question-gen-advanced-coverage.js'; s=open(P,encoding='utf8').read(); a='unknown = a + 7 * k + 7 * p;'; assert s.count(a)==1; open(P,'w',encoding='utf8').write(s.replace(a,'unknown = a + 6 * k + 7 * p;'))
