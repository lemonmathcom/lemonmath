'use strict';
module.exports=function(index,{C,cmp,compare,asDigits,place,split,num,bars,calc,table}){
 const sets=[
  [3,'Túi hạt giống','hạt','túi','gieo mỗi túi vào một chậu','Xếp chuối vào đĩa','quả chuối','đĩa','đặt đủ đĩa lên bàn'],
  [4,'Cắt cánh chong chóng','cánh','chong chóng','làm quà ngày hội','Bàn cờ bốn người','bạn','bàn','kê đủ bàn chơi'],
  [6,'Gắn dây đàn','dây','đàn','lắp cho các cây đàn của lớp','Gói bánh quy','chiếc bánh','túi','chuẩn bị túi đựng bánh'],
  [7,'Dải cờ bảy màu','lá cờ','dải','trang trí cửa lớp','Xâu hạt làm hoa','hạt','bông','đếm số bông hoàn chỉnh'],
  [8,'Nhện bằng đất nặn','chân','con nhện','nặn đủ chân cho đàn nhện','Hộp pin trưng bày','viên pin','hộp','chọn số hộp trưng bày'],
  [9,'Hàng cây sân trường','cây','hàng','đặt mua cây giống','Đội thi nhảy','bạn','đội','xếp lịch thi đấu']
 ];
 function product(t,q,c,vals,k,u,group,last){
  return C(t,q,c,vals,x=>{
   const a=+String(x)[0]*10**(String(x).length-1),b=x-a;
   return [`${k} × ${num(x)}`,['flow',[`${num(x)} ${u}`,`× ${k}`,`? ${u}`]],`Có ${k} ${group}, mỗi ${group} có ${num(x)} ${u}.`,
    `Các nhóm bằng nhau nên em nhân ${num(x)} với ${k}. Tách ${num(x)} = ${num(a)} + ${num(b)} để tính nhẩm.`,
    `Tính từng phần, ${num(a)} × ${k} = ${num(a*k)} và ${num(b)} × ${k} = ${num(b*k)}.`,
    `Cộng hai phần được ${num(a*k)} + ${num(b*k)} = ${num(x*k)}. ${last(num(x*k))}`];
  });
 }
 function divide(t,q,c,vals,k,u,group,last){
  return C(t,q,c,vals,x=>{
   const r=x/k,z=10**(String(r).length-1),a=Math.floor(r/z)*z*k,b=x-a;
   return [`${num(x)} ${u}`,['flow',[`${num(x)} ${u}`,`÷ ${k}`,`? ${u}`]],`Chia đều ${num(x)} ${u} cho ${k} ${group}.`,
    `Tách thành hai phần cùng chia hết cho ${k}, ta có ${num(x)} = ${num(a)} + ${num(b)}.`,
    `Chia từng phần, ${num(a)} ÷ ${k} = ${num(a/k)} và ${num(b)} ÷ ${k} = ${num(b/k)}.`,
    `Mỗi ${group} nhận ${num(a/k)} + ${num(b/k)} = ${num(r)} ${u}. ${last(num(r))}`,
    `Thử lại ${num(r)} × ${k} = ${num(x)} ${u}, đủ cả số ban đầu.`];
  });
 }
 function round(t,q,c,vals,rank,u,note){
  const z=10**rank;
  return C(t,q,c,vals,x=>{
    const lo=Math.floor(x/z)*z,hi=lo+z,d=Math.floor((x-lo)*10/z),r=d>=5?hi:lo;
    return [`${num(x)}`,['line',lo,x,lo,hi],`Số ${num(x)} ${u} nằm giữa hai mốc ${num(lo)} và ${num(hi)}. Cần làm tròn đến hàng ${place[rank]}.`,
    `Nhìn sang hàng ${place[rank-1]} ngay bên phải. Chữ số ở đó là ${d}.`,
    `Vì ${d} ${d>=5?'≥':'<'} 5 nên ${d>=5?'tăng chữ số hàng cần làm tròn lên một':'giữ chữ số hàng cần làm tròn'}. Thay phần bên phải bằng các chữ số 0.`,
    `Báo khoảng ${num(r)} ${u}. ${note}`];
  });
 }
 function larger(t,q,c,a,vals,u,names,end){
  return C(t,q,c,vals,b=>[num(b),bars(a,b,...names),`${names[0]} có ${num(a)} ${u}. ${names[1]} có ${num(b)} ${u}.`,cmp(a,b),`${num(a)} ${compare(a,b)} ${num(b)}. ${a===b?'Hai số bằng nhau.':'Số lớn là '+num(Math.max(a,b))+'.'}`,end(b)]);
 }
 function clock(t,q,c,h,m,choices,end){
  return C(t,q,c,choices,n=>{
   const k=Math.floor((m+n)/60),minute=(m+n)%60;
   return [`${n} phút`,['clock',h+k,minute],`Bắt đầu lúc ${h} giờ ${m} phút. Đồng hồ cho biết thời điểm sau ${n} phút.`,
    `Từ ${h} giờ ${m} phút đến ${h+1} giờ đúng còn 60 − ${m} = ${60-m} phút.`,
    `Sau khi qua mốc giờ, còn ${n} − ${60-m} = ${minute} phút nữa.`,
    `${end} lúc ${h+1} giờ${minute?' '+minute+' phút':' đúng'}. Đối chiếu vị trí kim dài trên hình.`];
  });
 }
 if(index>=1&&index<=6){
  const [k,t,u,g,w,j,m,h,l]=sets[index-1];
  return [
    table(t,`Mỗi ${g} cần ${k} ${u}. Em phải có tất cả bao nhiêu ${u} để ${w}?`,`Số ${g}`,[3,5,8],k,u,g,(n,s)=>`Em chuẩn bị ${s} ${u}. Chia lại ${s} ÷ ${k} = ${n} ${g}, khớp với dự định.`),
    table(j,`Cứ đủ ${k} ${m} thì xếp thành một ${h}. Em chia hết số ${m} trong hình được mấy ${h} để ${l}?`,`Số ${m}`,[2,6,9],k,m,h,(n,s)=>`Có ${n} ${h} đầy đủ, không còn ${m} lẻ.`,true)];
 }
 switch(index){
 case 0:return [
 C('Tìm số truyện mới','Lớp đã có 28 cuốn truyện. Nhận thêm một số cuốn thì được tổng như hình. Lớp vừa nhận mấy cuốn?','Tổng mới',[35,44,57],n=>[`${n} cuốn`,['flow',['28 cuốn','+ ? ',`${n} cuốn`]],`Từ 28 cuốn tăng lên ${n} cuốn.`,`Viết 28 + □ = ${n}. Ô trống là số hạng chưa biết.`,`Muốn tìm số hạng đó, lấy tổng trừ số hạng đã biết, ${n} − 28 = ${n-28}.`,`Lớp nhận ${n-28} cuốn. Kiểm tra 28 + ${n-28} = ${n}.`]),
 C('Đã phát bao nhiêu cờ?','Cô có 64 lá cờ để phát cho các bạn. Kiểm tra số còn lại rồi tìm số đã phát.','Còn lại',[19,37,46],r=>[`${r} lá`,['flow',['64 lá','− ?',`${r} lá`]],`Có 64 lá lúc đầu, còn ${r} lá sau khi phát.`,`Trong 64 − □ = ${r}, ô trống là số trừ, tức số cờ đã phát.`,`Lấy số bị trừ trừ đi hiệu, 64 − ${r} = ${64-r}.`,`Đã phát ${64-r} lá. Gom ${r} lá còn lại với ${64-r} lá đã phát sẽ đủ 64 lá.`])];
 case 7:return [
 C('Tìm số bánh mỗi hộp','Bốn hộp bánh có số bánh bằng nhau. Biết số bánh cả bốn hộp, em tìm xem một hộp có bao nhiêu chiếc?','Số bánh',[20,28,36],s=>[`${s} cái`, ['grid',s/4,4,s],`Bốn hàng là 4 hộp. Tất cả có ${s} ô màu, mỗi ô là một chiếc bánh.`,`Số bánh mỗi hộp nhân với 4 được ${s}. Ta viết □ × 4 = ${s}.`,`Muốn tìm thừa số chưa biết, lấy tích chia cho thừa số đã biết. Ta có ${s} ÷ 4 = ${s/4}.`,`Ghi ${s/4} bánh mỗi hộp. Kiểm tra hàng đầu có đúng ${s/4} ô.`]),
 C('Bao nhiêu hạt ban đầu?','Chia hết một túi hạt đều vào 5 chậu. Mỗi chậu có số hạt như hình. Túi ban đầu có mấy hạt?','Mỗi chậu',[3,6,8],n=>[`${n} hạt`,['grid',n,5,n*5],`Có 5 hàng, mỗi hàng là ${n} hạt cho một chậu.`,`Ta có □ ÷ 5 = ${n}. Ô trống cần tìm là số bị chia.`,`Nhân thương với số chia để gộp các phần bằng nhau. Tính ${n} × 5 = ${5*n}.`,`Ban đầu có ${5*n} hạt. Chia lại ${5*n} ÷ 5 = ${n} hạt mỗi chậu.`])];
 case 8:return [
 C('Cắt giấy tròn','Em chia đĩa giấy hình tròn thành các phần bằng nhau và tô một phần để làm cánh quạt. Em đã tô một phần mấy đĩa giấy?','Số phần',[3,5,8],n=>[`${n} phần`,['pie',1,n],`Đĩa được chia thành ${n} phần bằng nhau, tô đúng 1 phần.`,'Đếm tất cả các phần bằng nhau để tìm số viết dưới gạch ngang.',`Bên dưới viết ${n}, bên trên viết 1 vì chỉ một phần được tô.`,`Cánh quạt chiếm 1/${n} đĩa. Ghép ${n} cánh như vậy thì kín đĩa.`]),
 C('Khay mạ nhỏ','Khay có 24 ô gieo hạt chia đều cho các bạn. Một bạn chăm phần màu. Phần đó là một phần mấy khay và gồm mấy ô?','Số bạn',[2,4,6],n=>[`${n} bạn`,['strip',24/n,24],`Có 24 ô được chia thành ${n} phần bằng nhau. Chỉ một phần được tô.`,`Vì mỗi bạn nhận một trong ${n} phần nên bạn đó chăm 1/${n} khay.`,`Đếm ô một phần bằng cách chia đều, 24 ÷ ${n} = ${24/n}.`,`Bạn chăm ${24/n} ô. Đủ ${n} bạn thì ${24/n} × ${n} = 24 ô đều có người chăm.`])];
 case 9:return [
 C('Gắn khóa ở giữa hộp','Mép hộp AB thẳng dài 20 cm. Khóa đặt ở M trên mép, cách đầu A như hình. M đã là trung điểm chưa?','Đoạn AM',[7,10,14],n=>[`${n} cm`,['line',0,n,0,20],`A ở vạch 0, B ở vạch 20. M ở vạch ${n} trên đoạn AB.`,'M nằm giữa A và B. Cần kiểm tra hai đoạn AM và MB có bằng nhau không.',`MB = 20 − ${n} = ${20-n} cm. So hai đoạn, ${n} ${compare(n,20-n)} ${20-n}.`,n===10?'M là trung điểm. Giữ khóa ở đây.':`M chưa là trung điểm. Dời khóa ${Math.abs(10-n)} cm về phía ${n<10?'B':'A'} để hai bên cùng dài 10 cm.`]),
 C('Chia hai đoạn đường','Hai bạn chạy tiếp sức trên quãng thẳng AB. M là trung điểm, cũng là chỗ đổi lượt. Mỗi bạn chạy mấy mét?','Đường chạy',[40,70,90],n=>[`${n} m`,['line',0,n/2,0,n],`Mũi tên đi từ A đến M. Cả đoạn AB dài ${n} m.`,'Vì M là trung điểm nên AM và MB có độ dài bằng nhau.',`Chia quãng đường thành hai phần bằng nhau, ${n} ÷ 2 = ${n/2} m.`,`Đặt mốc đổi lượt ở mét thứ ${n/2}. Bạn sau chạy ${n} − ${n/2} = ${n/2} m tới B.`])];
 case 10:return [
 C('Đặt compa vẽ huy hiệu','Huy hiệu tròn có đường kính như hình. Em phải mở compa rộng bao nhiêu xăng-ti-mét?','Đường kính',[6,10,14],n=>[`${n} cm`,['circle',n/2],`Đường kính qua tâm dài ${n} cm. Độ mở compa là khoảng từ tâm ra viền.`,'Đường kính gồm hai bán kính bằng nhau ghép thẳng hàng.',`Bán kính dài ${n} ÷ 2 = ${n/2} cm.`,`Đặt mũi nhọn ở tâm, mở ${n/2} cm và quay một vòng để vẽ viền huy hiệu.`]),
 C('Chọn hộp cho bánh pizza','Một chiếc bánh tròn có bán kính như hình. Hộp vuông cạnh 24 cm. Nếu bỏ qua độ dày thành hộp, có đặt vừa bánh không?','Bán kính',[9,12,14],r=>[`${r} cm`,['circle',r],`Từ tâm bánh đến viền dài ${r} cm. Cạnh trong của hộp là 24 cm.`,'Đo bề ngang qua tâm bánh, tức đường kính.',`Đường kính bằng ${r} × 2 = ${2*r} cm. So sánh ${2*r} ${compare(2*r,24)} 24.`,r<=12?r===12?'Hộp vừa khít khi đặt tâm bánh ở giữa.':'Hộp đủ rộng và còn khoảng trống.':'Bánh quá rộng. Em chọn hộp lớn hơn.'])];
case 11:return [
 C('Đặt thước trên góc vở','Bạn dùng ê ke để kiểm tra góc tờ giấy. Góc trong hình có vuông như góc ê ke không?','Tờ giấy',[65,90,125],(n,k)=>[`Tờ ${k+1}`,['angle',n],'Hai tia gặp nhau tại đỉnh góc tờ giấy.','Đặt đỉnh góc vuông của ê ke trùng đỉnh góc giấy, cho một cạnh trùng với cạnh dưới.',k===1?'Cạnh kia của ê ke cũng trùng cạnh còn lại của giấy.':`Góc giấy mở ${k?'rộng':'hẹp'} hơn góc vuông. Hai cạnh còn lại không trùng nhau.`,k===1?'Tờ này có góc vuông, dùng làm mẫu để kẻ khung.':'Đây là góc không vuông. Chọn lại tờ có góc khớp với ê ke.']),
 C('Kim đồng hồ tạo góc','Hai kim đồng hồ ở giờ đúng có tạo thành một góc vuông không? Xét góc nhỏ giữa hai kim.','Giờ đúng',[2,3,5],h=>[`${h} giờ`,['clock',h,0],`Kim dài chỉ 12, kim ngắn chỉ ${h}. Hai kim gặp nhau tại tâm.`,'Lấy góc từ số 12 đến số 3 làm mẫu góc vuông, bằng một phần tư vòng tròn.',`Kim ngắn ở ${h===3?'đúng':h<3?'trước':'sau'} mốc 3 khi đếm từ 12 theo chiều kim chạy.`,h===3?'Hai kim tạo góc vuông. Em áp góc ê ke vào để thử.':`Góc này ${h<3?'nhỏ':'lớn'} hơn góc vuông nên là góc không vuông.`])];
 case 12:return [
 C('Tấm lót hộp trà','Tấm lót có bốn góc vuông. Em thay đổi hai kích thước để tìm tấm vừa ô vuông cạnh 6 cm và che kín đáy.','Cạnh kia',[4,6,9],b=>[`${b} cm`,['rect',6,b],`Hai cạnh kề dài 6 cm và ${b} cm. Các cạnh đối bằng nhau.`,'Hình chữ nhật đã có bốn góc vuông. Muốn là hình vuông thì các cạnh còn phải bằng nhau.',`So ${b} ${compare(b,6)} 6. Hai cạnh kề ${b===6?'bằng nhau':'khác nhau'}.`,b===6?'Đây là hình vuông cạnh 6 cm. Tấm lót vừa kín ô.':b<6?'Tấm chữ nhật này chưa phủ kín đáy.':'Tấm chữ nhật này dài quá đáy.']),
 C('Cánh buồm ghép mảnh','Thuyền dùng một cánh buồm có đúng ba đỉnh. Em kiểm tra xem mảnh vải đã chọn có đúng hình tam giác không?','Mảnh vải',[0,1,2],i=>[`Mảnh ${i+1}`,[['triangle',6,4],['rect',8,4],['rect',5,5]][i],'Đường bao của mảnh vải cho biết số cạnh và số đỉnh.','Chạm lần lượt các góc từ một đỉnh, rồi quay về chỗ cũ.',i?'Em đếm được bốn đỉnh và bốn cạnh, nên đây là hình tứ giác.':'Em đếm được ba đỉnh và ba cạnh, nên đây là hình tam giác.',i?'Để dành mảnh này làm thân thuyền.':'Mảnh có đúng ba đỉnh, dùng làm cánh buồm.'])];
 case 13:return [
 C('Ghép các cạnh khung','Mô hình hộp chữ nhật dài 8 cm, rộng 5 cm. Chiều cao thay đổi. Em dùng thanh gỗ làm tất cả các cạnh. Tổng chiều dài gỗ là bao nhiêu?','Chiều cao',[3,4,6],h=>[`${h} cm`,['cube',8,5,h],`Ba kích thước là 8 cm, 5 cm và ${h} cm.`,'Hình hộp có 12 cạnh. Mỗi hướng có 4 cạnh bằng nhau, kể cả những cạnh khuất.',`Lấy một cạnh mỗi hướng, được 8 + 5 + ${h} = ${13+h} cm.`,`Tổng độ dài cần là ${13+h} × 4 = ${4*(13+h)} cm. Cắt đủ 4 thanh cho mỗi hướng.`]),
 C('Sơn các mặt khối gỗ','Một khối lập phương được sơn một số mặt. Cần sơn thêm mấy mặt để phủ tất cả, kể cả mặt dưới?','Đã sơn',[1,3,5],n=>[`${n} mặt`,['grid',3,2,n],`Trải sáu mặt thành sáu ô rời để đếm. Có ${n} mặt đã tô màu.`,'Hình lập phương có ba cặp mặt đối diện. Có tất cả 2 × 3 = 6 mặt.',`Chưa sơn 6 − ${n} = ${6-n} mặt.`,`Tô nốt ${6-n} ô trắng. Khi đếm lại phải có 6 ô đã tô.`])];
 case 14:return [
 product('Sữa cho các đội','Ba đội có số hộp sữa như nhau. Cô cần bao nhiêu hộp cho cả ba đội?','Mỗi đội',[14,18,27],3,'hộp','đội',s=>`Cô mang đủ ${s} hộp sữa.`),
 product('Vé một dãy ghế','Rạp có 4 dãy ghế, mỗi dãy bán hết số vé bằng nhau. Cả rạp bán mấy vé?','Mỗi dãy',[12,16,24],4,'vé','dãy',s=>`Cả rạp đã bán ${s} vé.`)];
 case 15:return [
 C('Tăng độ dài đường ray','Đường ray mô hình đang dài 9 dm. Em nối thêm để đường ray mới dài gấp số lần đã chọn. Độ dài mới là bao nhiêu?','Gấp lên',[2,3,5],n=>[`${n} lần`,['grid',9,n,9*n],`Mỗi hàng dài bằng đoạn cũ 9 dm. Có ${n} hàng như nhau.`,'Gấp lên nhiều lần nghĩa là lấy nhiều đoạn bằng đoạn cũ nối tiếp nhau.',`Ta tính 9 × ${n} = ${9*n} dm.`,`Đường ray mới dài ${9*n} dm. Đã có sẵn 9 dm nên chỉ cần nối thêm ${9*n-9} dm.`]),
 C('Thu nhỏ bức tranh','Tranh gốc rộng 36 cm. Em giảm chiều rộng đi một số lần để in lên thẻ nhỏ. Thẻ cần rộng bao nhiêu?','Giảm đi',[2,3,4],n=>[`${n} lần`,['strip',36/n,36],`Cả dải gồm 36 ô, mỗi ô 1 cm. Phần màu là một trong ${n} phần bằng nhau.`,'Giảm đi một số lần nghĩa là chia đều và chỉ giữ một phần.',`Chiều rộng sau khi thu nhỏ là 36 ÷ ${n} = ${36/n} cm.`,`Chọn thẻ rộng ${36/n} cm. Thử ghép ${n} thẻ bằng nhau sẽ được bề rộng ban đầu.`])];
 case 16:return [
 C('Chia khay bánh bao','Mỗi khay hấp được tối đa 6 chiếc bánh bao. Cần ít nhất bao nhiêu khay để hấp hết trong một lượt?','Số bánh',[24,26,29],n=>[`${n} bánh`,['grid',6,5,n],`Một hàng 6 ô là một khay. Có ${n} ô màu là bánh.`,'Xếp đầy lần lượt các khay. Nếu còn bánh lẻ thì phải dùng thêm khay.',`6 × 4 = 24, còn ${n} − 24 = ${n-24}. Số dư nhỏ hơn 6.`,n===24?'Chia hết, dùng vừa đủ 4 khay.':`Còn ${n-24} chiếc cần thêm một khay. Lấy 5 khay để hấp hết.`]),
 C('Cắt dây buộc diều','Cuộn dây có độ dài như hình. Mỗi đoạn dây cần đúng 8 dm. Cắt được bao nhiêu đoạn đủ dài và thừa mấy đề-xi-mét?','Cuộn dây',[32,35,39],n=>[`${n} dm`,['strip',32,n],`Cả dải dài ${n} dm, mỗi ô 1 dm. Các ô màu ghép được thành đoạn đủ 8 dm.`,'Tìm bội của 8 gần nhất nhưng không vượt quá độ dài đang có.',`8 × 4 = 32 còn 8 × 5 = 40 lớn hơn ${n}. Cắt đủ 4 đoạn, còn ${n} − 32 = ${n-32} dm.`,n===32?'Em vừa dùng hết dây, không có phần thừa.':`Để riêng ${n-32} dm thừa. Phần này ngắn hơn 8 dm nên chưa thành đoạn thứ năm.`])];
 case 17:return [
 C('Nước uống trong thùng','Có 6 lốc, mỗi lốc 4 chai. Cô phát đi một số chai cho các bạn. Còn mấy chai trong thùng?','Đã phát',[5,9,16],n=>[`${n} chai`,['flow',['6 lốc','4 chai/lốc',`Bớt ${n}`]],'Trước hết tìm tổng số chai, sau đó tính phần còn trong thùng.','Sáu lốc giống nhau nên ta nhân số chai trong một lốc với số lốc.',`Lúc đầu có 4 × 6 = 24 chai. Sau khi phát còn 24 − ${n} = ${24-n} chai.`,`Cất ${24-n} chai. Kiểm tra ${24-n} + ${n} = 24 chai.`]),
 C('Nhóm trực thư viện','Buổi sáng có 12 bạn trực. Buổi chiều có thêm một nhóm khác. Nếu chia đều tổng số bạn của hai buổi thành 4 tổ cho hôm sau, mỗi tổ có mấy bạn?','Nhóm chiều',[8,12,16],n=>[`${n} bạn`,bars(12,n,'Sáng','Chiều'),`Nhóm sáng có 12 bạn, nhóm chiều có ${n} bạn khác.`,'Hai nhóm không trùng người. Gộp cả hai nhóm trước rồi mới chia tổ.',`Có 12 + ${n} = ${n+12} bạn. Chia đều, ${n+12} ÷ 4 = ${(n+12)/4} bạn mỗi tổ.`,`Ghi ${(n+12)/4} tên vào từng danh sách. Bốn danh sách có đúng ${n+12} bạn.`])];
 case 18:return [
 C('Đo bề ngang khuy áo','Mép trái khuy ở vạch 2 mm trên thước. Mép phải ở vạch em chọn. Khuy rộng bao nhiêu mi-li-mét?','Mép phải',[9,12,17],n=>[`${n} mm`,['line',2,n,0,20],`Đoạn từ 2 tới ${n} là bề ngang khuy. Mỗi vạch cách nhau 1 mm.`,'Đầu khuy không ở vạch 0 nên em lấy số cuối trừ số đầu.',`${n} − 2 = ${n-2} mm.`,`Ghi ${n-2} mm để chọn kích thước khuy. Cộng lại 2 mm được đúng vạch ${n}.`]),
 C('Trừ khối lượng hộp','Hộp rỗng nặng 80 g. Cân cả hộp và kẹo được số gam như hình. Riêng kẹo nặng bao nhiêu?','Cả hộp',[250,320,450],n=>[`${n} g`,bars(80,n,'Hộp rỗng','Cả hộp'),`Hộp rỗng nặng 80 g. Cả hộp kẹo nặng ${n} g.`,'Cân đang tính cả vỏ hộp. Muốn biết khối lượng kẹo, ta bớt phần vỏ.',`${n} − 80 = ${n-80} g.`,`Khối lượng kẹo là ${n-80} g. Thử lại ${n-80} + 80 = ${n} g.`])];
 case 19:return [
 C('Đong nước làm màu','Lọ đong có 500 ml nước. Mỗi bạn dùng 100 ml để pha màu. Sau khi các bạn lấy nước, còn mấy mi-li-lít?','Số bạn',[2,3,5],n=>[`${n} bạn`,['strip',n,5],`Mỗi ô là 100 ml. Có ${n} ô màu chỉ phần đã dùng.`,'Tính lượng đã dùng rồi trừ khỏi lượng ban đầu.',`Dùng 100 × ${n} = ${n*100} ml. Còn 500 − ${n*100} = ${500-n*100} ml.`,n===5?'Lọ vừa hết nước. Cần đong thêm nếu có bạn mới.':`Ghi còn ${500-n*100} ml. Đếm ${5-n} ô chưa tô để kiểm tra.`]),
 C('Góc theo dõi thời tiết','Nhiệt kế ngoài hiên chỉ 24 °C lúc sáng. Đến trưa số đo thay đổi. Nhiệt độ tăng hay giảm bao nhiêu độ C?','Buổi trưa',[21,27,31],n=>[`${n} °C`,bars(24,n,'Sáng','Trưa'),`Buổi sáng 24 °C, buổi trưa ${n} °C.`,`So sánh ${n} ${compare(n,24)} 24 nên nhiệt độ ${n>24?'tăng':'giảm'}.`,`Độ chênh là ${Math.max(n,24)} − ${Math.min(n,24)} = ${Math.abs(24-n)} °C.`,`Ghi vào sổ thời tiết, trưa ${n>24?'ấm':'mát'} hơn sáng ${Math.abs(24-n)} °C.`])];
case 20:return [
 product('Gấp tờ hướng dẫn','Ba nhóm gấp số tờ hướng dẫn bằng nhau. Cả ba nhóm hoàn thành mấy tờ?','Mỗi nhóm',[123,215,307],3,'tờ','nhóm',r=>`Đóng gói ${r} tờ để chuyển đi.`),
 divide('Hạt cà chua','Chia đều hạt cà chua cho 4 lớp. Mỗi lớp nhận được bao nhiêu hạt?','Số hạt',[448,632,924],4,'hạt','lớp',r=>`Đong riêng từng gói ${r} hạt.`)];
 case 21:return [
 C('Bổ sung giấy vẽ','Trên bàn có 15 tờ rời. Cô mang thêm vài tập, mỗi tập 8 tờ. Viết biểu thức tìm số giấy cả bàn.','Số tập',[3,5,8],n=>[`${n} tập`,['flow',['15 tờ',`+ ${n} tập`,'8 tờ/tập']],'Phần đầu là giấy rời. Hai phần sau mô tả số giấy mới.','Trong phép cộng có phép nhân, em tính số tờ trong các tập trước.',`15 + 8 × ${n} = 15 + ${n*8} = ${15+n*8}.`,`Có ${15+n*8} tờ giấy. Chỉ ${n} tập có cùng số tờ, nên không nhân cả 15 tờ rời.`]),
 C('Chia sách sau khi gom','Kệ trên có 18 quyển, kệ dưới có thêm sách. Em gom cả hai kệ rồi chia đều vào 3 thùng. Mỗi thùng có mấy quyển?','Kệ dưới',[9,15,24],n=>[`${n} quyển`,bars(18,n,'Trên','Dưới'),`Kệ trên 18 quyển và kệ dưới ${n} quyển.`,'Đặt tổng hai kệ trong ngoặc để làm phép cộng trước phép chia.',`(18 + ${n}) ÷ 3 = ${18+n} ÷ 3 = ${(18+n)/3}.`,`Xếp ${(18+n)/3} quyển mỗi thùng. Đủ 3 thùng có ${18+n} quyển.`])];
 case 22:return [
 C('Hai chiếc thuyền giấy','Thuyền nhỏ dài 8 cm. Thuyền lớn dài gấp mấy lần thuyền nhỏ?','Thuyền lớn',[16,32,56],n=>[`${n} cm`,bars(8,n,'Nhỏ','Lớn'),`Hai thuyền dài 8 cm và ${n} cm.`,'Cùng đơn vị, em tìm số lần bằng cách chia độ dài lớn cho độ dài nhỏ.',`${n} ÷ 8 = ${n/8}.`,`Thuyền lớn dài gấp ${n/8} lần. Ghép ${n/8} đoạn 8 cm được ${n} cm.`]),
 C('Dung tích bình nước','Cốc đong chứa 100 ml. Bình lớn khi đầy chứa lượng nước đã chọn. Bình chứa được gấp mấy lần cốc?','Bình lớn',[300,500,900],n=>[`${n} ml`,['strip',1,n/100],`Một ô là 100 ml, cả dải là ${n} ml.`,'Muốn tìm số cốc đong đầy bình, chia dung tích bình cho dung tích cốc.',`${n} ÷ 100 = ${n/100}.`,`Bình chứa gấp ${n/100} lần cốc. Cần ${n/100} lượt rót đầy cốc, không làm đổ nước.`])];
 case 23:return [
 larger('Tủ tem của hai trường','Hai trường sưu tầm tem. Trường nào có nhiều tem hơn?','Trường B',4072,[3999,4027,4100],'tem',['Trường A','Trường B'],b=>`Trường ${b>4072?'B':'A'} trưng bày được nhiều tem hơn.`),
 larger('Chạm mốc đọc sách','Cả khối đặt mục tiêu đọc 10 000 trang. Báo cáo hiện tại đã đạt chưa?','Đã đọc',10000,[9800,9999,10000],'trang',['Mục tiêu','Báo cáo'],b=>b===10000?'Đã đọc đủ số trang của mục tiêu.':`Cần đọc thêm ${10000-b} trang để đạt mốc.`)];
 case 24:return [
 C('Đồng hồ tháp cổ','Mặt đồng hồ dùng số La Mã. Kim dài chỉ XII. Em đọc ký hiệu bên kim ngắn để biết mấy giờ đúng.','Ký hiệu',[[4,'IV'],[6,'VI'],[9,'IX']],([n,s])=>[s,['clock',n,0],`Trên đồng hồ cổ, kim ngắn chỉ ${s}. Hình đối chiếu dùng số thường.`,'Nhớ I là một, V là năm, X là mười. I đứng trước V hoặc X thì trừ đi một.',n===4?'IV là 5 − 1 = 4.':n===6?'VI là 5 + 1 = 6.':'IX là 10 − 1 = 9.',`Đọc ${n} giờ đúng. Kiểm tra kim ngắn trỏ tới ${n} trong hình.`]),
 C('Ghi chương truyện','Sách dùng số La Mã để đánh dấu phần. Em phải viết số nào lên tấm đánh dấu chương?','Số chương',[7,11,12],n=>[`Chương ${n}`,['flow',[`Chương ${n}`,'Số La Mã']],'Mũi tên nhắc em đổi số chương sang ký hiệu La Mã.','Tách thành một nhóm năm hoặc mười rồi thêm vài đơn vị.',`${n} = ${n===7?5:10} + ${n===7?2:n-10}. Dùng ${n===7?'V':'X'} rồi viết thêm ${n===11?'một chữ I':'hai chữ I'}.`,`Đánh dấu chương ${n===7?'VII':n===11?'XI':'XII'}. Đọc ngược lại được ${n}.`])];
 case 25:return [
 round('Khách tới phòng tranh','Cô báo nhanh lượt xem tranh đến hàng chục. Em nói khoảng bao nhiêu lượt?','Lượt thực',[243,265,378],1,'lượt','Sổ trực vẫn ghi chính xác lượt ra vào.'),
 round('Đường mòn trong vườn','Biển chỉ đường ghi chiều dài gần đúng đến hàng trăm mét. Em ghi số nào?','Chiều dài',[1224,1550,1879],2,'m','Mốc tròn trăm giúp khách ước lượng đường còn đi.')];
 case 26:return [
 C('Viền khăn vuông','Khăn tay hình vuông cần viền quanh bốn cạnh, không chồng mép. Cần bao nhiêu xăng-ti-mét viền?','Cạnh khăn',[15,18,22],n=>[`${n} cm`,['rect',n,n],`Khăn có bốn cạnh bằng nhau, mỗi cạnh ${n} cm.`,'Độ dài viền là chu vi. Em đi quanh khăn và tính mỗi cạnh một lần.',`Có bốn cạnh bằng nhau nên ${n} × 4 = ${4*n} cm.`,`Cắt ${4*n} cm viền. Thử chia làm bốn đoạn đều nhau, mỗi đoạn dài ${n} cm.`]),
 C('Đường chạy quanh vườn','Vườn rau hình chữ nhật dài 24 m. Bề rộng vườn thay đổi theo bản vẽ. Đi một vòng quanh vườn được bao nhiêu mét?','Chiều rộng',[8,12,16],n=>[`${n} m`,['rect',24,n],`Hai cạnh dài 24 m và hai cạnh rộng ${n} m.`,'Một cạnh dài và một cạnh rộng ghép thành nửa chu vi.',`Nửa chu vi bằng 24 + ${n} = ${24+n} m. Cả vòng dài ${24+n} × 2 = ${48+2*n} m.`,`Ghi quãng đường một vòng là ${48+2*n} m. Đi tiếp nửa vòng là thêm ${24+n} m.`])];
 case 27:return [
 C('Dán ô màu lên thẻ','Em phủ kín thẻ chữ nhật rộng 4 cm bằng các ô vuông cạnh 1 cm. Thẻ dài như đã chọn. Cần mấy ô?','Chiều dài',[6,9,12],n=>[`${n} cm`,['grid',n,4,n*4],`Có 4 hàng, mỗi hàng ${n} ô vuông đơn vị.`,'Một ô vuông cạnh 1 cm có diện tích 1 cm². Đếm tất cả bằng phép nhân.',`Diện tích thẻ là ${n} × 4 = ${4*n} cm².`,`Lấy ${4*n} ô màu, ghép sát nhau và không chồng lên nhau.`]),
 C('Tem vuông trên hộp','Tem nhãn hình vuông có cạnh như hình. Phần mặt hộp được tem che kín rộng bao nhiêu xăng-ti-mét vuông?','Cạnh tem',[3,5,8],n=>[`${n} cm`,['rect',n,n],`Cả chiều ngang và chiều dọc đều bằng ${n} cm.`,'Diện tích hình vuông bằng độ dài một cạnh nhân với chính nó.',`Tính ${n} × ${n} = ${n*n} cm².`,`Tem che ${n*n} cm². Nếu chia thành ${n} hàng thì mỗi hàng có ${n} ô 1 cm².`])];
 case 28:return [
 calc('Phiếu bình chọn','Buổi sáng nhận 2 436 phiếu. Buổi chiều nhận thêm phiếu. Cả ngày có bao nhiêu phiếu?','Chiều',2436,[1235,2514,3987],false,'phiếu',s=>`Cần kiểm đủ ${s} phiếu trước khi công bố.`,'Cộng theo từng cột từ đơn vị tới nghìn.',['Buổi sáng','Buổi chiều']),
 calc('Vải may cờ','Kho có 7 863 m vải. Xưởng đã nhận một phần. Kho còn bao nhiêu mét?','Đã nhận',7863,[2152,3428,4567],true,'m',s=>`Kho còn ${s} m vải cho đơn sau.`,'Lượng còn lại bằng lúc đầu trừ lượng đã chuyển đi.',['Kho cũ','Xưởng'])];
 case 29:return [
 product('Vườn ươm cây xanh','Mỗi khu ươm có số cây giống nhau. Cả ba khu có mấy cây?','Mỗi khu',[1234,2215,3048],3,'cây','khu',r=>`Cần chuẩn bị chỗ trồng cho ${r} cây.`),
 product('Phát hành báo trường','Ban biên tập in số bản bằng nhau trong 4 đợt. Tổng số báo đã in là bao nhiêu?','Mỗi đợt',[1125,1625,2316],4,'bản','đợt',r=>`Ghi sản lượng ${r} bản sau bốn đợt.`)];
 case 30:return [
 divide('Chia tờ giấy màu','Chia đều giấy màu cho 3 trường. Mỗi trường nhận bao nhiêu tờ?','Số tờ',[3690,4824,7536],3,'tờ','trường',r=>`Ghi ${r} tờ trên mỗi kiện.`),
 divide('Xếp sữa vào xe','Bốn xe nhận số hộp sữa bằng nhau. Mỗi xe chở mấy hộp?','Sữa trong kho',[4128,6264,9888],4,'hộp','xe',r=>`Xếp ${r} hộp lên từng xe.`)];
 case 31:return [
 larger('Bộ sưu tập hình ảnh','Hai thư mục lưu hình ảnh. Em chọn thư mục nhiều ảnh hơn để sao lưu trước. Chọn thư mục nào?','Thư mục B',45108,[45081,45180,50418],'ảnh',['Thư mục A','Thư mục B'],n=>`Sao lưu thư mục ${n>45108?'B':'A'} trước.`),
 larger('Mốc đi bộ của trường','Cả trường hướng tới tổng số 100 000 bước. Số đếm đang có đã đạt đích chưa?','Số đếm',100000,[90000,99999,100000],'bước',['Mục tiêu','Đã đi'],n=>n===100000?'Vừa chạm mốc một trăm nghìn bước.':`Cả trường còn thiếu ${num(100000-n)} bước.`)];
 case 32:return [
 round('Báo số lượt tham quan','Thống kê tháng cần làm tròn lượt tham quan đến hàng nghìn. Em ghi thế nào?','Lượt đếm',[23410,26500,39789],3,'lượt','Giữ riêng số gốc cho lần đối chiếu cuối tháng.'),
 round('Bản đồ cây rừng','Bản tin cần số cây gần đúng đến hàng chục nghìn. Em báo bao nhiêu cây?','Cây đã ghi',[34250,56810,95740],4,'cây','Mốc này dùng trong bản tin tóm tắt, số kiểm kê vẫn phải giữ nguyên.')];
 case 33:return [
 calc('Hạt đậu đóng túi','Đợt đầu xưởng đóng 21 574 túi. Đợt sau đóng thêm. Cả hai đợt hoàn thành mấy túi?','Đợt sau',21574,[12035,32568,43687],false,'túi',s=>`Lập phiếu nhận ${s} túi từ xưởng.`,'Đặt các chữ số cùng hàng thẳng nhau, cộng từ phải qua trái.',['Đợt đầu','Đợt sau']),
 calc('Vé hội chợ còn lại','Hội chợ có 85 673 vé. Vé đã phát được ghi riêng. Còn mấy vé chưa phát?','Đã phát',85673,[12151,23428,45796],true,'vé',s=>`Quầy giữ ${s} vé để phát tiếp.`,'Tìm phần chưa phát bằng phép trừ theo từng hàng.',['Tổng vé','Đã phát'])];
case 34:return [
 clock('Buổi tập đàn','Buổi tập bắt đầu lúc 8 giờ 45 phút. Em thay đổi thời lượng tập để biết lúc nào kết thúc.','Tập trong',8,45,[20,30,50],'Buổi tập kết thúc'),
 C('Sinh nhật cuối tháng','Em dự sinh nhật vào ngày cuối tháng. Nếu ngày mai là ngày 1 của tháng kế tiếp, hôm nay là ngày nào? Chọn một tháng trong năm 2026.','Tháng',[2,4,12],(n,i)=>[`Tháng ${n}`,['flow',[`Tháng ${n}`,'Ngày cuối',`1/${n===12?1:n+1}`]],`Hôm nay là ngày cuối tháng ${n} năm 2026.`,'Tra lịch đúng năm để biết tháng này có bao nhiêu ngày.',`Tháng ${n} năm 2026 có ${[28,30,31][i]} ngày. Vì vậy ngày cuối là ngày ${[28,30,31][i]}.`,`Ghi sinh nhật vào ${[28,30,31][i]}/${n}/2026. Ngày mai là 1/${n===12?1:n+1}/${n===12?2027:2026}.`])];
 case 35:return [
 C('Mua một quyển truyện','Em đưa tờ 50 000 đồng. Dựa vào giá bìa, em tính tiền cần nhận lại.','Giá bìa',[18000,25000,37000],n=>[`${num(n)} đ`,bars(50000,n,'Đưa','Giá bìa'),`Em đưa 50 000 đồng để mua truyện giá ${num(n)} đồng.`,'Giữ giá bán cho cửa hàng, phần còn lại trả về cho em.',`50 000 − ${num(n)} = ${num(50000-n)} đồng.`,`Nhận ${num(50000-n)} đồng. Cộng tiền thừa với giá bìa phải ra 50 000 đồng.`]),
 C('Mua vở cùng loại','Mỗi quyển vở giá 7 000 đồng. Em có 30 000 đồng. Em mua được số vở đã chọn không?','Số vở',[3,4,5],n=>[`${n} quyển`,['flow',[`${n} quyển`,'× 7 000','30 000 ?']],'Nhân giá một quyển với số quyển rồi so với tiền trong ví.',`Mua ${n} quyển cần 7 000 × ${n} = ${num(7000*n)} đồng.`,`So sánh ${num(n*7000)} ${compare(n*7000,30000)} 30 000.`,n>4?'Thiếu 5 000 đồng. Em giảm bớt một quyển.':`Em mua được và còn ${num(30000-7000*n)} đồng.`])];
 case 36:return [
 product('Gói hạt cho ba huyện','Ba huyện nhận các lô hạt giống bằng nhau. Xưởng phải gửi tất cả bao nhiêu gói?','Mỗi huyện',[12450,21346,32105],3,'gói','huyện',s=>`Chuẩn bị cả ba lô gồm ${s} gói.`),
 divide('Nhập kho giấy in','Bốn kho nhận lượng giấy bằng nhau. Mỗi kho nhận mấy tờ?','Tổng giấy',[45360,67284,96328],4,'tờ','kho',s=>`Kiểm tra kiện giấy mỗi kho đủ ${s} tờ.`)];
 case 37:return [
 C('Theo dõi đồ tái sử dụng','Mỗi nhóm thống kê số chai, lon và hộp thu được. Ghi số liệu thành một hàng trong bảng rồi tính tổng số đồ.','Nhóm',[[6,4,5],[8,7,6],[5,9,8]],(v,i)=>[`Nhóm ${i+1}`,['bars',v,['Chai','Lon','Hộp']],`Nhóm ${i+1} có ba cột theo thứ tự chai, lon, hộp.`,'Kẻ bảng với tên nhóm ở đầu hàng và ba tên đồ ở đầu cột.',`Ghi ${v[0]} chai, ${v[1]} lon và ${v[2]} hộp. Cộng ${v.join(' + ')} = ${v.reduce((s,n)=>s+n)}.`,`Ghi ${v.reduce((s,n)=>s+n)} món vào cột tổng. So từng ô với đúng nhãn cột để tránh đổi chỗ chai và lon.`]),
 C('Đội nào chạy nhiều vòng?','Ba đội ghi số vòng chạy trong từng ngày. Em đọc biểu đồ để tìm đội dẫn đầu và hơn đội cuối bao nhiêu vòng.','Ngày',[[7,10,6],[9,8,12],[11,9,7]],(v,i)=>{const names=['Mai','Lan','Đào'],a=Math.max(...v),b=Math.min(...v);return [`Ngày ${i+1}`,['bars',v,names],`Số vòng của đội Mai, Lan, Đào lần lượt là ${v.join(', ')}.`,'Tìm cột cao nhất và thấp nhất. Đọc tên đội dưới mỗi cột.',`Cao nhất là ${a} vòng, thấp nhất là ${b} vòng. Chênh lệch ${a} − ${b} = ${a-b} vòng.`,`Đội ${names[v.indexOf(a)]} dẫn đầu và hơn đội ${names[v.indexOf(b)]} đúng ${a-b} vòng.`]})];
 case 38:return [
 C('Chọn viên bi từ túi','Bi xanh và bi cam cùng kích thước được trộn đều. Em lấy ngẫu nhiên một viên. Màu nào dễ lấy được hơn?','Số bi xanh',[2,5,8],n=>[`${n} xanh`,['dots',n,10-n,'ball'],`Có ${n} viên xanh và ${10-n} viên cam trong 10 viên bi.`,'Mỗi viên đều có cơ hội được lấy như nhau. So số viên của từng màu.',`So sánh ${n} ${compare(n,10-n)} ${10-n}.`,n===5?'Số viên bằng nhau, hai màu có khả năng được lấy như nhau.':`Màu ${n>5?'xanh':'cam'} dễ gặp hơn. Em vẫn có thể lấy trúng màu còn lại.`]),
 C('Dự đoán vòng quay','Mặt quay chia thành 8 phần bằng nhau. Mỗi phần đều có cơ hội được chọn như nhau. Nếu được chọn trước màu tô hoặc phần trắng, em chọn bên nào?','Phần màu',[1,4,6],n=>[`${n} phần`,['pie',n,8],`Có ${n} phần tô màu trong 8 phần bằng nhau.`,'Tính số phần trắng để hai bên đều có số liệu so sánh.',`Còn 8 − ${n} = ${8-n} phần trắng. Ta có ${n} ${compare(n,8-n)} ${8-n}.`,n===4?'Hai bên có số phần bằng nhau, không bên nào dễ trúng hơn.':`Chọn phần ${n>4?'tô màu':'trắng'} vì có nhiều chỗ cho kim dừng hơn. Một lần quay vẫn có thể ra phần kia.`])];
 }
};
