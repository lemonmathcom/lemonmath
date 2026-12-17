'use strict';
module.exports=function(index,{C,day,cmp,compare,asDigits,bars,calc}){
 function count(t,q,c,icon,vals,u,finish){
  return C(t,q,c,vals,n=>[n?`${n} hình`:'Trống',['dots',n,0,icon],n?`Mỗi hình thay cho một ${u}. Hãy đếm từ trái sang phải.`:'Khung hình trống, em nhìn xem có vật nào để đếm không.',
    n?'Chỉ lần lượt từng hình. Mỗi lần chạm một hình, em đọc một số.':'Dò từ trái sang phải xem có hình nào bị bỏ sót không.',
    n?`Em đọc ${Array.from({length:n},(_,i)=>i+1).join(', ')}. Số cuối là ${n}.`:'Không có hình nào. Em dùng số 0 để ghi lại.',
    finish(n)]);
 }
 function pair(t,q,c,a,b,vals,icon,check){
  return C(t,q,c,vals,x=>[`${x} ${b}`,['dots',a,x,icon],`Có ${a} hình xanh và ${x} hình cam. Mỗi hình ứng với một ${b}.`,
   'Ghép mỗi hình xanh với một hình cam. Không dùng lại hình đã ghép.',
   x===a?'Hình nào cũng có đôi. Hai nhóm bằng nhau.':`Còn ${Math.abs(a-x)} hình ${x>a?'cam':'xanh'} chưa có đôi. Vậy nhóm ${x>a?'cam':'xanh'} nhiều hơn.`,
   check(x)]);
 }
 function splitSet(t,q,c,total,vals,u,ending){
   return C(t,q,c,vals,n=>[`${n} ${u}`,['strip',n,total],`Có ${total} ô. Mỗi ô là một ${u}. Đã tô ${n} ô.`,
    'Dùng tay che các ô đã tô, chỉ đếm những ô còn để trắng.',
    `Em đếm được ${total-n} ô chưa tô. Vậy ${total} gồm ${n} và ${total-n}.`,ending(total-n,n)]);
 }
 function comp(t,q,c,a,vals,u,x,y,result){
  return C(t,q,c,vals,b=>[`${b} ${u}`,bars(a,b,x,y),`${x} có ${a} ${u}, ${y} có ${b} ${u}.`,
    a>=10?cmp(a,b):'Đọc dãy số từ bé đến lớn. Số đọc sau lớn hơn số đọc trước.',
    `So sánh hai số được ${a} ${compare(a,b)} ${b}. ${a===b?'Hai nhóm bằng nhau.':'Đầu nhọn của dấu so sánh hướng về số '+Math.min(a,b)+'.'}`,result(b)]);
 }
 switch(index){
 case 0:return [
 count('Cá về ao','Bé đếm cá nổi lên mặt ao. Chọn một cảnh rồi ghi số cá em nhìn thấy.','Cảnh mặt ao','fish',[0,2,5],'con cá',n=>n?`Ghi ${n} con cá vào sổ. Chỉ ghi những con em nhìn thấy trên mặt nước.`:'Ghi 0 con cá nổi lên. Cá có thể đang bơi ở dưới.'),
 count('Bày táo vào đĩa','Mỗi đĩa nhỏ đặt đúng một quả táo. Em cần lấy mấy đĩa cho số táo trong hình?','Rổ táo','apple',[1,3,4],'quả táo',n=>`Lấy ${n} đĩa. Đặt một quả vào mỗi đĩa thì vừa hết táo.`)];
 case 1:return [
 count('Sao trên rèm','Em muốn thêu một ngôi sao lên mỗi hình đã đánh dấu trên rèm. Cần thêu mấy ngôi sao?','Mẫu rèm','star',[6,8,10],'ngôi sao',n=>`Em thêu ${n} ngôi sao. Bắt đầu ở một đầu rèm để tránh thêu trùng chỗ.`),
 count('Bóng ra sân','Mỗi bạn nhận một quả bóng. Hôm nay có đủ bạn để nhận hết bóng. Mấy bạn được nhận bóng?','Giỏ bóng','ball',[7,9,10],'quả bóng',n=>`Có ${n} bạn nhận bóng. Em phát tới bạn thứ ${n} thì hết bóng.`)];
 case 2:return [
 pair('Thi xếp sách','Tổ xanh xếp 4 cuốn sách. Tổ cam đổi số sách theo từng lượt. Hai tổ xếp bằng nhau hay tổ nào xếp nhiều hơn?','Sách tổ cam',4,'cuốn',[3,4,5],'book',n=>n===4?'Mỗi tổ xếp 4 cuốn, hai tổ hòa nhau.':`Tổ ${n>4?'cam':'xanh'} xếp nhiều hơn một cuốn. Tổ kia cần thêm một cuốn để hòa.`),
 pair('Hoa hai màu','Mỗi bó cần một bông xanh và một bông cam. Có 3 bông xanh. Đổi số hoa cam, em có ghép hết cả hai màu không?','Hoa cam',3,'bông',[1,3,5],'flower',n=>n===3?'Em buộc được 3 bó, không thừa bông nào.':`Buộc được ${Math.min(n,3)} bó. Để riêng 2 bông ${n>3?'cam':'xanh'} còn lại.`)];
 case 3:return [
 comp('Chọn khay bánh','Hai khay bánh để chia cho các bạn. Em lấy khay có nhiều bánh hơn. Nếu bằng nhau, lấy khay nào cũng được. Em chọn khay nào?','Bánh khay B',6,[4,6,9],'chiếc','Khay A','Khay B',n=>n===6?'Mỗi khay có 6 chiếc, em chọn khay nào cũng được.':`Lấy khay ${n>6?'B':'A'} có ${Math.max(n,6)} chiếc bánh.`),
 comp('Điểm ném vòng','Đội Sóc có 8 điểm. Đội Thỏ được đổi số điểm theo lượt chơi. Đội Thỏ cần hơn đội Sóc mới được cầm cờ. Thỏ có được cầm cờ không?','Điểm Thỏ',8,[7,8,10],'điểm','Đội Sóc','Đội Thỏ',n=>n>8?'Thỏ nhiều điểm hơn nên được cầm cờ.':n===8?'Hai đội hòa. Thỏ cần vượt 8 điểm mới được cầm cờ.':'Thỏ ít điểm hơn nên chưa được cầm cờ.')];
 case 4:return [
 splitSet('Hai ngăn bánh','Có 7 chiếc bánh. Ô tô màu là bánh ở ngăn trên. Các bánh còn lại ở ngăn dưới. Ngăn dưới có mấy chiếc?','Ngăn trên',7,[2,3,5],'chiếc bánh',r=>`Xếp ${r} chiếc vào ngăn dưới để hai ngăn có đủ 7 chiếc.`),
 splitSet('Đèn dọc hiên','Dọc hiên có 9 bóng đèn. Ô màu là đèn đang sáng. Mấy bóng còn tắt?','Đèn sáng',9,[1,4,7],'bóng đèn',r=>`Đánh dấu ${r} bóng còn tắt. Bật nốt từng bóng đó thì cả 9 bóng cùng sáng.`)];
 case 5:return [
 C('Chọn thẻ ghép tranh','Em cần thẻ có bốn cạnh thẳng bằng nhau và bốn góc vuông như góc tờ giấy. Mẫu đang xem có dùng được không?','Mẫu thẻ',['Vuông','Dài','Tròn'],(x,k)=>[x,[['rect',3,3],['rect',5,2],['circle',2]][k],['Bốn cạnh đều dài 3 cm.','Hai cạnh dài 5 cm, hai cạnh kia dài 2 cm.','Mép thẻ uốn cong khép kín.'][k],'Em lần ngón tay theo mép thẻ, đếm số cạnh thẳng và số góc.',k===2?'Thẻ không có cạnh thẳng hay góc. Đây là hình tròn.':k===1?'Thẻ có bốn góc vuông nhưng hai cạnh kề dài khác nhau. Đây là hình chữ nhật dài.':'Thẻ có bốn cạnh thẳng bằng nhau và bốn góc vuông. Đây là hình vuông.',k?'Để thẻ này sang bên, tìm mẫu có bốn cạnh bằng nhau và bốn góc vuông.':'Chọn thẻ này để ghép vào ô vuông trên tranh.']),
 C('Miếng dưa giấy','Em muốn làm miếng dưa có đúng ba cạnh thẳng. Nhìn từng khuôn giấy, khuôn nào phù hợp?','Khuôn',['Mẫu A','Mẫu B','Mẫu C'],(v,i)=>[v,[['triangle',4,3],['rect',4,2],['circle',3]][i],'Đường bao ngoài cho biết hình của miếng giấy sau khi cắt.','Đặt tay ở một góc nếu có. Đi trọn một vòng quanh viền.', ['Đi qua 3 cạnh thẳng và trở về góc đầu. Khuôn là hình tam giác.','Có 4 cạnh thẳng, thừa một cạnh so với mẫu cần tìm.','Đường viền cong, không có cạnh thẳng.'][i],i?'Không chọn khuôn này. Thử khuôn có đúng ba góc.':'Chọn khuôn này. Dùng ba nét thẳng là vẽ được miếng dưa.'])];
 case 6:return [
 calc('Chim về tổ','Trong tổ có 3 chú chim. Vài chú nữa bay về. Hỏi trong tổ có tất cả bao nhiêu chú?','Bay về',3,[1,4,6],false,'chú',r=>`Mẹ chim cần chia thức ăn cho ${r} chú.`,'Các chú cùng ở lại tổ nên ta cộng hai nhóm.',['Nhóm ở tổ','Nhóm bay về']),
 calc('Qua cầu gỗ','Đoạn cầu đầu có 5 tấm ván. Bác thợ lắp thêm một đoạn nữa. Cả cầu có bao nhiêu tấm ván?','Đoạn mới',5,[2,3,5],false,'tấm',r=>`Cả cầu có ${r} tấm ván liền nhau.`,'Bác không tháo tấm nào. Muốn đếm cả hai đoạn, em cộng số tấm.',['Đoạn đầu','Đoạn mới'])];
 case 7:return [
 calc('Ốc sên trốn lá','Em thấy 8 con ốc sên. Một số con chui xuống lá. Còn nhìn thấy mấy con?','Ốc đã trốn',8,[2,5,8],true,'con',r=>`Em còn nhìn thấy ${r} con trên lá.`,'Những con chui xuống không còn nhìn thấy nên em bớt đi.',['Lúc đầu','Đã trốn']),
 calc('Tặng tranh nhỏ','Nam có 9 bức tranh. Nam tặng bạn một số bức. Còn mấy bức để treo ở góc học tập?','Tranh đã tặng',9,[1,3,6],true,'bức',r=>`Nam có thể treo ${r} bức còn lại.`,'Từ số tranh ban đầu, trừ đi số đã đưa cho bạn.',['Lúc đầu','Đã tặng'])];
 case 8:return [
 C('Hộp nhạc còn chỗ','Hộp có chỗ cho 10 chiếc chuông. Mỗi ô màu là một chuông đã lắp. Cần lắp thêm mấy chiếc cho đầy?','Chuông đã lắp',[2,6,9],n=>[`${n} chuông`,['strip',n,10],`Trong 10 ô có ${n} ô màu. Các ô trống còn chờ chuông.`,'Tìm phép cộng có số đầu bằng số ô màu và tổng bằng 10.',`Đếm ô trống được ${10-n}. Bảng cộng cho ${n} + ${10-n} = 10.`,`Từ đó 10 − ${n} = ${10-n}. Em lấy thêm ${10-n} chiếc chuông.`]),
 C('Hai túi hạt dẻ','Túi nhỏ có 4 hạt dẻ. Túi kia có số hạt như hình. Hai túi có tất cả mấy hạt?','Hạt túi kia',[3,5,6],n=>[`${n} hạt`,['dots',4,n,'dot'],`Nhóm xanh có 4 hạt. Nhóm cam có ${n} hạt.`,'Dùng bảng cộng để tìm tổng hai nhóm hạt.',`Ta có 4 + ${n} = ${n+4}. Đổi chỗ hai nhóm, ${n} + 4 vẫn bằng ${n+4}.`,`Cất nhóm xanh đi, ${n+4} − 4 = ${n}. Còn đúng ${n} hạt nhóm cam.`])];
case 9:return [
 C('Làm viên đá đồ chơi','Em cần khuôn đá có chiều dài, rộng và cao bằng nhau. Mỗi kích thước ghi bằng xăng-ti-mét. Mẫu nào cho viên đá hình lập phương?','Khuôn',[[3,3,3],[4,3,3],[2,2,5]],(v,i)=>['ABC'[i],['cube',...v],`Ba kích thước là ${v.join(', ')} cm.`,'So ba số chỉ độ dài ở ba hướng của khuôn.',i?`Có hai số khác nhau. Khuôn là khối hộp chữ nhật có mặt dài hơn mặt kia.`:'Cả ba kích thước bằng 3 cm, nên mọi mặt đều là hình vuông bằng nhau.',i?'Đổi sang khuôn có cả ba kích thước bằng nhau.':'Chọn mẫu A để có viên đá hình lập phương.']),
 C('Đóng gói xà phòng','Em chỉ nhận hộp có một chiều dài hơn hẳn hai chiều còn lại để đựng thanh xà phòng dài. Em nhận hộp nào?','Hộp',[[4,4,4],[8,4,3],[6,6,6]],(v,i)=>['ABC'[i],['cube',...v],`Hộp có ba kích thước ${v.join(', ')} cm.`,'Nhìn ba cạnh chung một góc. Tìm cạnh nào dài hơn cả hai cạnh kia.',i===1?'Cạnh 8 cm dài hơn cả cạnh 4 cm và cạnh 3 cm. Hộp có dạng khối hộp chữ nhật dài.':'Ba cạnh cùng độ dài. Hộp là khối lập phương, không có một chiều dài hơn.',i===1?'Nhận hộp B và đặt thanh xà phòng dọc theo cạnh dài.':'Để hộp này cho đồ hình khối vuông.'])];
 case 10:return [
 C('Quầy bên cạnh','Ba quầy ở trước mặt em theo thứ tự từ trái sang phải như hình. Đứng yên nhìn vào dãy quầy, em thấy gì ở mỗi bên quầy kem?','Dãy quầy',[['Sữa','Kem','Bánh'],['Hoa','Kem','Quả'],['Bánh','Kem','Sữa']],(v,i)=>[`Dãy ${i+1}`,['flow',v],'Mỗi ô là một quầy. Đọc tên quầy từ trái sang phải.','Tìm quầy Kem ở giữa, rồi giơ hai bàn tay.',`Bên tay trái của em là quầy ${v[0]}. Bên tay phải là quầy ${v[2]}.`,`Muốn đi từ Kem đến ${v[2]}, em đi sang phải một quầy.`]),
 C('Chim ở tầng nào?','Một nhà chim có ba tầng. Chim sẻ ở ô có màu. Em nói xem chim ở trên cùng, dưới cùng hay ở giữa?','Vị trí',[0,1,2],i=>[`Hình ${i+1}`,['svg',[0,1,2].map(k=>`<rect x="112" y="${9+k*55}" width="96" height="50" rx="5" fill="${i===k?'#f6b453':'#dbeafe'}" stroke="#325789"/>`).join('')+`<circle cx="160" cy="${34+i*55}" r="15" fill="#275478"/><circle cx="165" cy="${30+i*55}" r="3" fill="white"/><path d="M175 ${30+i*55}h11l-11 7Z" fill="#bc4916"/>`],'Chấm tròn có mắt và mỏ là chú chim sẻ. Mỗi ô là một tầng.','Đưa mắt từ tầng cao nhất xuống tầng thấp nhất.',`Trên tầng có chim có ${i} tầng khác. Bên dưới có ${2-i} tầng.`,`Chim ở ${['tầng trên cùng','tầng giữa','tầng dưới cùng'][i]}. Em đặt thức ăn vào tầng ấy.`])];
 case 11:return [
 C('Hộp kim bấm giấy','Mỗi hàng kim bấm đủ có 10 chiếc. Em đếm số hàng đủ và phần lẻ để ghi số kim còn trong hộp. Hộp có bao nhiêu chiếc?','Cách xếp',[12,24,36],n=>[`${Math.floor(n/10)} hàng đủ`,['grid',10,4,n],`Mỗi ô màu là một chiếc kim. Có ${Math.floor(n/10)} hàng đủ và ${n%10} ô màu ở hàng cuối có kim.`,'Mỗi hàng đủ là một chục. Phần lẻ là đơn vị.',`Em thấy ${asDigits(n)}. Viết chữ số chục trước rồi đến chữ số đơn vị.`,`Ghi ${n} chiếc kim. Đọc lại để kiểm tra, ${Math.floor(n/10)*10} thêm ${n%10} là ${n}.`]),
 C('Tủ chọn bài hát','Mã bài hát có hai chữ số. Ô đầu ghi số chục, ô sau ghi số đơn vị. Em bấm mã nào để nghe bài đã chọn?','Thẻ nhạc',[20,43,78],(n,k)=>[`Thẻ ${k+1}`,['flow',[`${Math.floor(n/10)} chục`,`${n%10} đơn vị`]],'Hai ô lần lượt cho biết chữ số bên trái và chữ số bên phải.','Đọc ô chục trước để tìm phím đầu tiên.',`Bấm ${Math.floor(n/10)} trước rồi bấm ${n%10}.${n%10===0?' Không có đơn vị lẻ vẫn cần bấm 0.':''}`,`Mã bài hát là ${n}. Nếu ô chục trên màn hình khác ${Math.floor(n/10)} thì em đã bấm nhầm.`])];
 case 12:return [
 comp('Chọn hộp khăn','Cô cần hộp nhiều khăn hơn để dùng trong chuyến đi. Hai hộp ngang nhau thì lấy hộp A. Em chọn hộp nào?','Hộp B',52,[49,52,58],'khăn','Hộp A','Hộp B',b=>`Chọn hộp ${b>52?'B':'A'} có ${Math.max(52,b)} khăn.`),
 comp('Đủ ghế lên xe?','Đoàn có 38 người, mỗi người cần một chỗ. So với số người, xe đang xem có đủ chỗ không?','Chỗ ngồi',38,[35,38,40],'chỗ','Đoàn cần','Xe',n=>n>=38?n===38?'Xe vừa đủ chỗ, không thừa ghế.':'Xe đủ chỗ và còn ghế trống.':'Xe thiếu chỗ, em tìm xe lớn hơn.')];
 case 13:return [
 C('Nhảy xuống một hàng','Bảng trò chơi ghi các số từ 1 đến 100, mỗi hàng 10 số từ trái sang phải. Em đứng ở ô màu cuối cùng, đi xuống đúng một hàng cùng cột. Em tới số nào?','Ô đầu',[19,41,80],n=>[`Ô ${n}`,['grid',10,10,n],`Trên bảng, ô màu cuối cùng mang số ${n}.`,'Một hàng đủ 10 ô. Đi xuống một hàng vẫn ở đúng cột cũ.',`Số mới tăng thêm 10. Tính ${n} + 10 = ${n+10}.`,`Dừng ở ô ${n+10}. Đi lên lại một hàng, em sẽ về ô ${n}.`]),
 C('Lật số trên lịch đếm','Bảng đếm 100 ngày ghi số từ 1 đến 100, mỗi hàng 10 ô. Hôm qua vừa hết một hàng. Hôm nay bắt đầu hàng mới ở số nào?','Ngày hôm qua',[20,50,90],n=>[`Ngày ${n}`,['grid',10,10,n],`Đã đánh dấu hết ${n/10} hàng, đến ngày ${n}.`,'Khi tới cuối hàng em đưa tay về ô đầu của hàng ngay dưới.',`Ngày mới liền sau ngày cũ. Ta có ${n} + 1 = ${n+1}.`,`Tô tiếp ô ${n+1}. Đó là ô đầu tiên của hàng thứ ${n/10+1}.`])];
 case 14:return [
 comp('Đường đua của ốc','Hai chú ốc đi trên hai đường riêng. Mỗi cột cho biết độ dài đã đi được. Chú nào đã đi xa hơn?','Ốc B',12,[9,12,15],'cm','Ốc A','Ốc B',n=>n===12?'Hai chú đã đi xa bằng nhau.':`Ốc ${n>12?'B':'A'} đi xa hơn, được ${Math.max(n,12)} cm.`),
 C('Đo mẩu sáp màu','Một đầu mẩu sáp đặt ở vạch 0 của thước. Em đổi vị trí đầu kia. Mẩu sáp dài bao nhiêu xăng-ti-mét?','Vạch cuối',[4,7,10],n=>[`Vạch ${n}`,['line',0,n,0,12],`Mũi tên chạy dọc mẩu sáp từ 0 tới ${n}. Mỗi khoảng là 1 cm.`,'Nhìn vạch 0, rồi đếm từng khoảng nhỏ đến đầu kia.',`Có ${n} khoảng. Mỗi khoảng dài 1 cm nên mẩu sáp dài ${n} cm.`,`Ghi ${n} cm. Em nhớ đếm khoảng giữa hai vạch, không đếm cả vạch bắt đầu.`])];
 case 15:return [
 calc('Chồi non trên cành','Cây mai có 31 chồi. Cuối tuần cây ra thêm chồi. Bây giờ có mấy chồi?','Chồi mới',31,[2,5,8],false,'chồi',r=>`Đánh dấu ${r} chồi trong nhật ký vườn.`,'Chồi cũ còn nguyên, gộp với chồi mới bằng phép cộng.',['Nhóm cũ','Nhóm mới']),
 calc('Tàu giấy về bến','Bến có 52 tàu giấy. Các bạn thả thêm một nhóm tới. Bến có tất cả bao nhiêu tàu?','Tàu tới',52,[1,4,7],false,'tàu',r=>`Chừa chỗ cho cả ${r} tàu ở bến.`,'Cộng số ở bến và số tới sau.',['Bến cũ','Nhóm tới'])];
 case 16:return [
 calc('Vườn rau hai luống','Luống đầu trồng 32 cây rau. Luống sau có số cây như hình. Cả hai luống có mấy cây?','Luống sau',32,[14,25,36],false,'cây',r=>`Em cần tưới đủ ${r} cây rau.`,'Mỗi cây chỉ ở một luống. Ta cộng hai số cây.',['Luống đầu','Luống sau']),
 calc('Thư cho hai phố','Bác đưa thư có 41 lá thư cho phố Mai và một túi thư cho phố Đào. Cả hai phố có mấy lá thư?','Phố Đào',41,[12,23,48],false,'lá thư',r=>`Bác mang theo ${r} lá thư cho hai phố.`,'Bác mang cả hai túi nên em cộng số thư.',['Phố Mai','Phố Đào'])];
 case 17:return [
 calc('Vịt rời sân','Có 29 con vịt trên sân. Một số con xuống ao. Còn bao nhiêu con trên sân?','Xuống ao',29,[3,6,9],true,'con',r=>`Đếm lại trên sân, em cần thấy ${r} con.`,'Bớt đi những con đã xuống ao.',['Ban đầu','Dưới ao']),
 calc('Bút mực đã bán','Cửa hàng có 67 bút mực. Khách mua một số bút. Trên kệ còn mấy bút?','Khách mua',67,[1,4,7],true,'bút',r=>`Ghi trên kệ còn ${r} bút mực.`,'Những bút khách đã mua không còn trên kệ. Dùng phép trừ.',['Quầy cũ','Khách mua'])];
 case 18:return [
 calc('Thóc cho đàn gà','Kho có 86 túi thóc. Bác chuyển một số túi sang chuồng gà. Trong kho còn bao nhiêu túi?','Đã chuyển',86,[12,35,46],true,'túi',r=>`Ghi nhãn kho còn ${r} túi thóc.`,'Trừ số túi đã chuyển khỏi số túi lúc đầu.',['Kho lúc đầu','Chuồng gà']),
 calc('Sân chơi sau giờ nghỉ','Sân có 78 bạn. Nghe chuông, một nhóm về lớp trước. Còn mấy bạn trên sân?','Về lớp',78,[13,26,58],true,'bạn',r=>`Nhắc ${r} bạn còn trên sân về lớp.`,'Nhóm đi trước đã rời sân. Em cần bớt số bạn ấy.',['Lúc đầu','Về lớp'])];
 case 19:return [
 C('Đúng giờ mở cửa','Phòng tranh mở cửa lúc 9 giờ sáng và mở đến trưa. Em xem đồng hồ vào buổi sáng. Phòng đã mở chưa?','Đồng hồ',[8,9,10],n=>[`Hình ${n-7}`,['clock',n,0],`Kim dài chỉ 12. Kim ngắn chỉ ${n}.`,'Kim dài chỉ 12 nên đây là giờ đúng. Đọc số ở kim ngắn.',`Bây giờ là ${n} giờ sáng. So sánh ${n} ${compare(n,9)} 9.`,n<9?'Chưa đến giờ. Em chờ thêm một giờ.':n===9?'Đúng lúc mở cửa. Em có thể vào xem tranh.':'Đã qua giờ mở cửa và chưa đến trưa, em vào xem được.']),
 C('Hôm nay và ngày mai','Em mang lại áo múa vào ngày ngay sau buổi diễn. Chọn ngày diễn để biết hôm nào trả áo.','Ngày diễn',[2,5,6],k=>[day[k],['flow',[day[k],'Hôm sau']],`Buổi diễn vào ${day[k]}. Mũi tên đi tới ngày kế tiếp.`,'Đọc các ngày trong tuần theo đúng thứ tự.',k===6?'Chủ nhật là cuối tuần. Ngày kế tiếp mở đầu tuần mới.':`Đọc liền hai ngày, ${day[k]} rồi đến ${day[k+1]}.`,`Em trả áo vào ${day[(k+1)%7]}. Ghi ngày này vào lịch để nhớ.`])];
 }
};
