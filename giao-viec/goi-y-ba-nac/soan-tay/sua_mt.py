from sua import *
R=lambda a:'\\left \\{ \\begin{array}{l} %s \\end{array} \\right \\}'%a
absf=lambda s:'\\left | { %s\\left ( { x } \\right ) } \\right  |'%s
sua([
('lyjo3s','cau-mc-478-9',rep('prompt','\\frac { \\sqrt[] { 5 } } { 2 } } \\right ]','\\frac { \\sqrt[] { 5 } } { 2 } } \\right )')),
('lyjo3s','cau-mc-98-5',rep('prompt','f\\left ( { x } \\right )+g\\left ( { x } \\right )=0',absf('f')+'+'+absf('g')+'=0')),
('lyjo3s','cau-mc-119-9',nhieu(ans('C'),rep('solution','Vậy X có 3 tập hợp đó là: $'+R('1;3;4')+',','Vậy X có 4 tập hợp đó là: $'+R('1;3;4')+','+R('0;1;3;4')+','))),
('lyjo3s','cau-mc-134-12',ans('B')),
('74owqg','cau-mc-361-62',nhieu(rep('solution','s\nMệnh đề D là','Mệnh đề D là'),rep('solution','"Hình bình hành$ABCD$','"Hình bình hành $ABCD$'),lambda q:q['options'].__setitem__(3,'"Tứ giác $ABCD$ là hình thoi khi và chỉ khi tứ giác $ABCD$ có hai đường chéo vuông góc với nhau".'))),
('n4fs65','cau-mc-883-9',rep('prompt','$a < -\\frac { 2 } { 3 }$','$\\forall x\\in \\mathbb{R},x ^ { 2 } +x+5>0$')),
('n4fs65','cau-mc-914-14',rep('options','','') if 0 else (lambda q:q['options'].__setitem__(2,q['options'][2].replace('\\exists n','\\exists x')))),
('74owqg','cau-mc-222-38',rep('prompt',' của $X$là\nNên ghi là tập hợp thay vì tập để đồng nhất với toàn đề',' của $X$ là')),
('74owqg','cau-mc-234-40',rep('prompt','\nNên yêu cầu rõ hơn','')),
('74owqg','cau-mc-250-43',rep('prompt','\nNên yêu cầu rõ hơn','')),
('74owqg','cau-mc-255-44',nhieu(rep('prompt','\nLoại câu gì?',''),rep('prompt','Cho$A','Cho $A'))),
('74owqg','cau-mc-262-45',nhieu(rep('prompt',' là\nBa tập hợp cơ mà…',' là'),rep('prompt','Cho hai tập hợp $U','Cho các tập hợp $U'),rep('prompt','$;$A','$; $A'))),
])
