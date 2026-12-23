from sua import *
v=lambda s:'\\overrightarrow{%s}'%s
sua([
('pdp2p2','cau-mc-107-11',nhieu(opt(1,f'${v("AH")}={v("OM")}$.'),rep('prompt','và $M$là trung điểm của $BC.$Mệnh','và $M$ là trung điểm của $BC$. Mệnh'))),
('pdp2p2','cau-mc-157-19',nhieu(rep('prompt','Khẳng định','Gọi $M$ là trung điểm của $AD$. Khẳng định'),rep('solution','và $AM$ nên là','và $AM\\parallel BC$ nên là'),rep('solution','và $MD$ nên là hình bình hành$\\Rightarrow BM$\nVậy','và $MD\\parallel BC$ nên là hình bình hành.\nVậy'),rep('solution','Tam giác $ACB$ có','Tam giác $ACD$ có'),rep('solution','AC=CM \\Rightarrow$','AC=CD \\Rightarrow$'))),
('xh2mpi','cau-mc-502-26',ans('A')),
('xh2mpi','cau-mc-75-5',opt(0,f'${v("AB")}+{v("CB")}={v("BD")}$.')),
('zhfe66','cau-mc-550-19',rep('prompt','trên tia $Oy$ sao cho tam giác $MBC$ vuông tại','trên trục $Oy$ sao cho tam giác $MBC$ vuông cân tại')),
('zhfe66','cau-mc-524-15',rep('prompt','Diện tích $DABC$ là','Diện tích tam giác $ABC$ là')),
])
R='/home/claude/lemonmath/tools/question-bank-review.json'; s=open(R,encoding='utf8').read()
for a in ('Bản luyện bổ sung các phương án bị thiếu trong bản in. ',' Ký hiệu độ dài thứ ba được sửa thành $z=\\\\lVert\\\\vec c\\\\rVert$.'):
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,'')
open(R,'w',encoding='utf8').write(s)
