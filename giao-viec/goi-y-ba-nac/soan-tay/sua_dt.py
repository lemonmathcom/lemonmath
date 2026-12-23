from sua import *
def oa(a,b):
    def f(q):
        assert any(a in o for o in q['options']),a; q['options']=[o.replace(a,b) for o in q['options']]
    return f
sua([
('3yhofz','cau-mc-435-19',nhieu(opt(3,'487.500.'),rep('solution','$A_{ 4 }  ^{ 2 }.650.5 ^ { 3 } =975.000$ ( biển số xe)','$C_{ 4 }  ^{ 2 }.650.5 ^ { 3 } =487.500$ (biển số xe)'),rep('solution','Xếp 2 chữ số chẵn này vào 4 vị trí, nên có $A_{ 4 }  ^{ 2 }$ cách xếp.','Chọn 2 trong 4 vị trí cho hai chữ số chẵn này, có $C_{ 4 }  ^{ 2 }$ cách.'))),
('3yhofz','cau-mc-482-27',ans('C')),
('3yhofz','cau-mc-567-39',nhieu(rep('prompt','gấp đôi số đoạn thẳng được nối từ $3$ điểm','gấp ba số đoạn thẳng được nối từ $2$ điểm'),rep('prompt','thuộc$A$','thuộc $A$'))),
('d4rhf2','cau-mc-339-21',nhieu(opt(2,'$1-10x+40x ^ { 2 } -80x ^ { 3 } +80x ^ { 4 } -32x ^ { 5 }$.'),rep('solution','-80x ^ { 4 }','+80x ^ { 4 }'))),
('d4rhf2','cau-mc-363-25',nhieu(oa('4x ^ { 2 } y ^ { 2 }','6x ^ { 2 } y ^ { 2 }'),rep('solution','4x ^ { 2 } y ^ { 2 }','6x ^ { 2 } y ^ { 2 }'))),
('d4rhf2','cau-mc-382-29',oa('$6\\left ( { 3x }','$4\\left ( { 3x }')),
('d4rhf2','cau-mc-475-44',nhieu(rep('prompt','$S=a_{ 0 }  +a_{ 1 }  +a_{ 2 }  +...+a_{ n-1 }$','$S=a_{ 1 }  +a_{ 2 }  +...+a_{ n }$'))),
('d4rhf2','cau-mc-499-47',rep('prompt','+C_{ n }  ^{ 3 }','+C_{ n }  ^{ 2 }+C_{ n }  ^{ 3 }')),
('d4rhf2','cau-mc-535-53',rep('prompt','{ n+2 } \\right )$.','{ n+2 } \\right )$. Giá trị của $n$ bằng')),
('d4rhf2','cau-mc-609-66',nhieu(opt(0,'$34,472$.'),rep('solution','=34,473','=34,472'),rep('solution','\\approx C_{ 5 }  ^{ 0 }.2 ^ { 5 } +C_{ 5 }  ^{ 1 }.2 ^ { 4 } .0,03+C_{ 5 }  ^{ 2 }.2 ^ { 5 }','\\approx C_{ 5 }  ^{ 0 }.2 ^ { 5 } +C_{ 5 }  ^{ 1 }.2 ^ { 4 } .0,03+C_{ 5 }  ^{ 2 }.2 ^ { 3 }'))),
('d4rhf2','cau-mc-614-67',nhieu(opt(2,'$1,15927$.'),rep('solution','=1,159274','=1,15927'))),
('d4rhf2','cau-mc-619-68',nhieu(opt(0,'$256,256096016$.'),rep('solution','=256,2560963','=256,256096016'),rep('solution','C_{ 4 }  ^{ 3 }.4 ^ { 3 }','C_{ 4 }  ^{ 3 }.4'),rep('solution','C_{ 4 }  ^{ 4 }.4 ^ { 4 }','C_{ 4 }  ^{ 4 }'),rep('solution','0.001 ^ { 3 }','0,001 ^ { 3 }'))),
('d4rhf2','cau-mc-624-69',nhieu(rep('prompt','1,0002','2,0003'),rep('solution',' +C_{ 5 }  ^{ 3 }.2 ^ { 2 } .0,0003 ^ { 3 } =32',' =32'))),
('d4rhf2','cau-mc-630-70',rep('prompt','Tìm số đó?','Tìm số đó (làm tròn đến hàng phần triệu)?')),
('3yhofz','cau-mc-672-52',nhieu(opt(2,'$14400$.'),rep('solution','A_{ 5 }  ^{ 3 }','A_{ 6 }  ^{ 3 }'),rep('solution','7200','14400'))),
('d4rhf2','cau-mc-243-3',rep('prompt','\\mathbb{R}','\\mathbb{N}')),
])
