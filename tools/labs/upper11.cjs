'use strict';
const N = x => String(+x.toFixed(3)).replace('.', ',');
const L=(title,question,control,values,fn,unit='')=>({title,question,control,frames:values.map((x,i)=>{
  const [drawing,caption,...steps]=fn(x,i);
  return {label:typeof x==='string'?x:N(x)+unit,drawing,caption,steps};
})});
const B=(a,...b)=>['bars',a,b], flow=(...s)=>['flow',s], P=(n,d)=>['pie',n,d];
// Include the actual chosen abscissa even if it falls between sample points.
const plot=(f,end,x,start=0)=>{
 const xs=Array.from({length:49},(_,i)=>start+(end-start)*i/48);
 const index=Math.round((x-start)*48/(end-start));
 xs[index]=x;
 return ['plot',xs.map(t=>[t,f(t)]),index];
};
const T=(x,y)=>['triangle',x,y], V=(x,y,z)=>['cube',x,y,z], seq=[1,2,3], even=[2,4,6];
const logLab=(t,q,u,base,values,unit)=>L(t,q,u,values.map(x=>base**x),y=>{
  const x=Math.round(Math.log(y)/Math.log(base));
  return [B([1,y],'Ban đầu','Mức mới'),`Từ 1 đơn vị lên ${y} đơn vị.${unit}`,
    `Mỗi lần nhân với ${base}. Sau n lần, lượng mới bằng ${base} mũ n lần lượng đầu.`,
    `Tìm số mũ bằng cách giải ${base}ⁿ = ${y}. Thử nhân liên tiếp được ${Array.from({length:x},(_,j)=>base**(j+1)).join(', ')}.`,
    `Vậy log cơ số ${base} của ${y} bằng ${x}. Cần đúng ${x} lần thay đổi để đến mức đã chọn.`];
});
const lift=(t,q,a,b,what,unit,vals)=>L(t,q,'Thời điểm t',vals,x=>{
  const f=t=>a*t*t+b*t;
  return [plot(f,Math.max(...vals)+1,x),`Trục ngang là thời gian. Điểm cam đánh dấu (${x}; ${f(x)}) trên đồ thị ${what}.`,
    `Chọn một khoảng ngắn h sau mốc ${x}. Tốc độ trung bình bằng [f(${x} + h) − f(${x})] / h.`,
    `Khai triển rồi chia cho h khác 0, ta được ${2*a*x} + ${a}h + ${b}. Khi h tiến đến 0, số hạng ${a}h biến mất.`,
    `Tại mốc ${x}, tốc độ tức thời là ${2*a*x+b} ${unit}. Giá trị ${f(x)} trên hình là lượng tích lũy, không phải tốc độ.`];
});
const range=[2,3,4];
const later11=[
()=>[
 L('Khối xếp hình','Khối lập phương có thể tích V cm³. Cần bao nhiêu giấy để phủ kín 6 mặt nếu bỏ qua nếp gấp?','Thể tích V',[8,64,125],x=>{
   const a=Math.round(Math.cbrt(x));return [V(a,a,a),`Ba chiều đều bằng ${a} cm. Hình vẽ khối hộp theo phối cảnh.`,
   'Thể tích bằng cạnh mũ ba. Muốn tìm cạnh, lấy căn bậc ba của thể tích.',
   `Diện tích một mặt bằng V mũ 2/3. Với V = ${x}, cạnh bằng ${a} nên một mặt rộng ${a*a} cm².`,
   `Cần ít nhất 6 × ${a*a} = ${6*a*a} cm² giấy. Gấp đôi cạnh sẽ làm mỗi mặt rộng gấp 4 lần.`]},' cm³'),
 L('Phóng ảnh vuông','Ảnh gốc cạnh 10 cm. Chọn hệ số tăng diện tích. Muốn giữ hình vuông thì phải đặt cạnh mới bao nhiêu?','Diện tích gấp',[4,9,16],x=>[
   ['rect',10*Math.sqrt(x),10*Math.sqrt(x)],'Số dưới hình và bên trái là độ dài hai cạnh theo cm.',
   'Khi mỗi cạnh gấp k lần, diện tích gấp k² lần. Muốn tìm k, dùng lũy thừa có số mũ 1/2.',
   `Ta có k = ${x} mũ 1/2 = √${x} = ${Math.sqrt(x)}. Vậy cạnh mới là 10 × ${Math.sqrt(x)} = ${10*Math.sqrt(x)} cm.`,
   `Kiểm tra diện tích mới bằng ${100*x} cm², đúng gấp ${x} lần diện tích 100 cm² ban đầu.`],' lần')],
()=>[
 logLab('Tách nhóm tập múa','Từ một nhóm, mỗi lượt chia mọi nhóm làm đôi. Cần bao nhiêu lượt để đạt số nhóm trên hình nếu có đủ người?','Số nhóm muốn có',2,[2,3,4],' Mỗi đơn vị là một nhóm.'),
 L('Chọn thang đo','Máy hiển thị mức M = log₁₀ A khi tín hiệu mạnh gấp A lần mức chuẩn. Màn hình sẽ hiện số nào?','Hệ số A',[10,100,1000],x=>[
  flow('1',String(x),'M = ?'),`So tín hiệu mạnh gấp ${x} lần với mức chuẩn 1.`,'Lôgarit cơ số 10 hỏi cần nâng 10 lên số mũ nào để được A.',
  `Viết ${x} thành tích ${Array(Math.log10(x)).fill('10').join(' × ')}. Có ${Math.log10(x)} thừa số 10.`,
  `Máy hiện mức ${Math.log10(x)}. Mỗi lần tăng A lên 10 lần, mức hiển thị chỉ tăng 1 đơn vị.`])],
()=>[
 ...[['Nhân bản mẫu vẽ','Một họa tiết ban đầu có 2 chiếc lá. Mỗi lần nhân bản, số lá tăng gấp đôi. Sau n lần có bao nhiêu lá?',2,2,'lá'],['Âm vang trong trò chơi','Âm thanh bắt đầu ở 64 đơn vị. Mỗi giây chỉ còn một nửa mức trước. Sau n giây, mức âm còn bao nhiêu?',64,.5,'đơn vị']].map(([t,q,a,r,u])=>L(t,q,'Chọn n',seq,x=>[
  plot(z=>a*r**z,4,x),`Trục ngang biểu diễn n. Chấm cam ứng với n = ${x}. Đọc các mốc nguyên trên đường cong.`,
  `Sau mỗi bước, lấy mức trước nhân với ${N(r)}. Mức ban đầu là ${a} tại n = 0.`,
  `Nhân ${x} lần, ta có ${a} × (${N(r)})^${x} = ${a*r**x} ${u}.`,
  `Vì hệ số ${N(r)} ${r>1?'lớn hơn 1 nên đường đi lên':'nằm giữa 0 và 1 nên đường đi xuống'}. Bước tiếp theo sẽ có ${a*r**(x+1)} ${u}.`]))],
()=>[
 ...[['Tệp video thu nhỏ','Video nặng 128 MB. Sau mỗi lần nén thử, dung lượng bằng một nửa. Cần ít nhất bao nhiêu lần để tệp không vượt giới hạn?',[16,32,64],128,.5,'MB'],['Nhánh cây trong tranh','Thân cây có 1 ngọn. Mỗi vòng vẽ thay mỗi ngọn bằng 3 ngọn mới. Ít nhất bao nhiêu vòng thì có đủ số ngọn yêu cầu?',[5,15,30],1,3,'ngọn']].map(([t,q,vals,a,r,u])=>L(t,q,'Mức cần đạt',vals,x=>{
   const n=Math.ceil(Math.log(x/a)/Math.log(r));return [B([a*r**(n-1),x,a*r**n],'Trước','Mốc','Sau'),`Hai cột ngoài là lượng ngay trước và sau lần thay đổi quyết định, tính bằng ${u}.`,
   `Sau n lần, lượng còn có là ${a} × (${N(r)})ⁿ. Cần lượng này ${r<1?'không quá':'ít nhất'} ${x}.`,
   `Lấy lôgarit rồi chia cho ln(${N(r)}). ${r<1?'Vì số chia âm nên đảo chiều bất đẳng thức.':'Số chia dương nên giữ chiều.'} Ta được n ≥ ln(${x}/${a}) / ln(${N(r)}) ≈ ${N(Math.log(x/a)/Math.log(r))}.`,
   `Chọn ${n} lần. Sau ${n-1} lần chỉ đạt ${a*r**(n-1)} ${u}, sau ${n} lần đạt ${a*r**n} ${u}, vừa thỏa yêu cầu.`]},' '+u))],
()=>[
 lift('Tốc độ xe đồ chơi','Trên đường thẳng, xe đi được f(t) = 2t² + 3t mét sau t giây. Đồng hồ vận tốc chỉ bao nhiêu ở mốc bạn chọn?',2,3,'quãng đường','m/s',seq),
 lift('Máy cuộn chỉ','Sau t phút, máy đã cuộn f(t) = t² + 5t mét chỉ. Ngay tại mốc t, máy đang cuộn nhanh thế nào?',1,5,'chiều dài','m/phút',even)],
()=>[
 ...[['In thiệp','in thiệp',120,3],['Đóng huy hiệu','đóng huy hiệu',60,5]].map(([t,job,a,b])=>L(t,`Chi phí ${job} gồm ${a} nghìn đồng tiền chuẩn bị và ${b} nghìn đồng mỗi chiếc. Chi phí trung bình mỗi chiếc biến đổi nhanh thế nào ở quy mô x?`,'Số chiếc x',[10,20,30],x=>[
  plot(z=>a/z+b,35,x,5),`Trục ngang là số chiếc, trục đứng là chi phí trung bình tính bằng nghìn đồng. Ta dùng mô hình liên tục để ước tính.`,
  `Chia tổng chi phí cho x. Ta được C(x) = (${a} + ${b}x)/x = ${a}/x + ${b}.`,
  `Đạo hàm của 1/x là −1/x², của hằng số là 0. Vậy C′(${x}) = −${a}/${x}² ≈ −${N(a/x**2)}.`,
  `Ở quy mô này, thêm một chiếc làm giá trung bình giảm khoảng ${N(a/x**2)} nghìn đồng theo đạo hàm. Tính trực tiếp rồi làm tròn, ta được mức giảm khoảng ${N(a/x-a/(x+1))} nghìn đồng.`]))],
()=>[
 ...[['Tàu trên màn hình','tàu',2,1],['Con trượt trên ray','con trượt',1,4]].map(([t,obj,a,b])=>L(t,`Trong mô phỏng, vị trí ${obj} là s(t) = ${a===1?"":a}t³ + ${b===1?"":b}t mét, t tính bằng giây. Gia tốc ở mốc bạn chọn bằng bao nhiêu?`,'Thời điểm',seq,x=>[
  plot(z=>3*a*z*z+b,4,x),`Hình vẽ vận tốc theo thời gian. Độ dốc tại điểm cam cho biết gia tốc.`,
  `Lấy đạo hàm vị trí lần thứ nhất, ta có v(t) = ${3*a}t² + ${b} mét mỗi giây.`,
  `Đạo hàm lần nữa cho gia tốc a(t) = ${6*a}t. Thế t = ${x}, được ${6*a*x} m/s².`,
  `Tại mốc này vận tốc là ${3*a*x*x+b} m/s. Gia tốc dương nên ${obj} đang nhanh dần.`],' s'))],
()=>{
 const q=(t,body)=>L(t,body,'Độ lệch k',[-1,0,1],k=>[
  ['segments',[[0,0,3,0],[0,0,k,3]]],`Nhìn từ trên xuống, hai hướng có vectơ (3; 0; 0) và (${k}; 3; 0). Hai đoạn nằm ngang ở hai độ cao khác nhau.`,
  'Tịnh tiến hai hướng về cùng gốc mà không xoay chúng. Hai đường có góc 90° khi tích vô hướng bằng 0.',
  `Tính 3 × (${k}) + 0 × 3 + 0 × 0 = ${3*k}.`,
  `Hai hướng ${k===0?'vuông góc vì tích bằng 0':'chưa vuông góc. Đưa k về 0 để chỉnh lại góc'}. Điều này không đòi hỏi hai đường phải cắt nhau.`]);
 return [q('Ray máy quay','Ray trên trần chạy ngang từ trái sang phải. Đường kẻ dưới sàn lệch ngang k ô khi đi 3 ô về trước. Hướng về trước vuông góc với hướng ray. Hai hướng có vuông góc không?'),q('Đường bay qua sân','Máy bay đồ chơi bay ngang trên vạch sân hướng đông. Dịch điểm đến về đông k mét (k âm nghĩa là đi về tây) và về bắc 3 mét so với điểm đầu. Hướng bay có vuông góc vạch sân không?')];},
()=>[
 ...[['Cột trên mô hình','cột cờ',3],['Cọc trưng bày','trụ của giá đèn',4]].map(([t,obj,k])=>L(t,`Trong mô hình, ${obj} dài ${k} cm và vuông góc với cạnh thứ nhất qua chân O trên nền. Trên cạnh thứ hai qua O, lấy điểm M khác O, cách O một đoạn đã chọn. Đầu trên S phải cách M bao nhiêu để trụ vuông góc với nền? Hai cạnh khác hướng.`,'Khoảng cách OM',range.map(x=>x*k),x=>{
  const d=Math.hypot(k,x);return [T(x,k),`Hình cắt qua trụ và cạnh thứ hai khi đã chỉnh thẳng. Hai cạnh góc vuông là ${x} và ${k} cm.`,
  'Muốn vuông góc với nền, trụ phải vuông góc với hai đường thẳng cắt nhau trong nền. Còn phải kiểm tra góc SOM.',
  `Theo định lí Pythagore, SM² = ${k}² + ${x}² = ${k*k+x*x}. Do đó SM = √${k*k+x*x} ≈ ${N(d)} cm.`,
  'Nếu bình phương độ dài đo được đúng bằng tổng trên, định lí đảo cho góc SOM vuông. Cùng với điều kiện đã biết, trụ vuông góc với nền.']},' cm'))],
()=>[
 ...[['Tia sáng trên sân','Đèn',3],['Đường bay về bến','Khinh khí cầu trong trò chơi',6]].map(([t,obj,h])=>L(t,`${obj} ở độ cao ${h} m. Nối điểm đó tới mốc trên nền cách hình chiếu của nó d mét. Đường nối tạo với nền góc bao nhiêu?`,'Khoảng ngang d',seq.map(x=>x*h),d=>[
  T(d,h),`Cạnh đáy là hình chiếu dài ${d} m. Cạnh đứng biểu diễn độ cao ${h} m.`,
  'Góc cần tìm nằm giữa cạnh huyền và cạnh đáy, tại mốc trên nền.',
  `Tỉ số cạnh đối trên cạnh kề cho tan α = ${h}/${d}. Chọn chế độ độ, dùng arctan để được α ≈ ${N(Math.atan(h/d)*180/Math.PI)}°.`,
  'Giữ nguyên độ cao và đưa mốc ra xa, đường nối sẽ thoải hơn. Hãy so hai vị trí đầu và cuối.'],' m'))],
()=>[
 ...[['Mở nắp máy tính','màn hình',20],['Dựng thiệp nổi','trang thiệp',12]].map(([t,obj,h])=>L(t,`Một cạnh của ${obj} xoay quanh bản lề trên bàn. Cạnh bên dài ${h} cm, vuông góc với bản lề. Khi mở góc đã chọn, hai mặt có vuông góc không? Mép trên cao bao nhiêu?`,'Góc mở',[60,90,120],x=>[
  ['angle',x],`Nhìn dọc bản lề, tia ngang biểu diễn mặt bàn. Tia xoay biểu diễn ${obj}.`,
  'Cắt cả hai mặt bằng mặt phẳng vuông góc với trục bản lề. Hai mặt vuông góc khi hai vết cắt tạo góc vuông.',
  `Độ cao là ${h} × sin ${x}° ≈ ${N(h*Math.sin(x*Math.PI/180))} cm. Góc giữa hai mặt phẳng là ${Math.min(x,180-x)}°.`,
  `Ở mức này hai mặt ${x===90?'vuông góc và mép trên cao nhất':'không vuông góc. Hai góc mở bù nhau cho cùng độ cao'}.`],'°'))],
()=>[
 ...[['Hai mép hộp khác hướng','hộp bút',18,6],['Khoảng cách giữa hai thanh','khung trưng bày',30,15]].map(([t,obj,w,d])=>L(t,`Trên ${obj} hình hộp chữ nhật, xét cạnh trước phía dưới và cạnh bên phải phía trên chạy từ trước ra sau. Khoảng cách giữa hai đường thẳng chứa chúng là bao nhiêu?`,'Chiều cao',[3,6,9],h=>[
  V(w,d,h),`Hình hộp rộng ${w} cm, sâu ${d} cm và cao ${h} cm. Tìm cạnh đứng phía trước bên phải.`,
  'Đầu dưới của cạnh đứng này nằm trên đường thứ nhất. Đầu trên nằm trên đường thứ hai.',
  `Cạnh đứng vuông góc với cả hai đường nên là đoạn vuông góc chung. Độ dài của nó là ${h} cm.`,
  `Khoảng cách cần tìm là ${h} cm. Thay đổi chiều rộng hộp mà giữ nguyên chiều cao thì khoảng cách này không đổi.`],' cm'))],
()=>[
 ...[['Hộp đựng bột','hộp',8,5],['Khay ươm cây','khay',25,12]].map(([t,obj,w,d])=>L(t,`Lòng ${obj} là hình hộp chữ nhật có đáy ${w} cm × ${d} cm. Nếu đổ vật liệu đều đến mức đã chọn, cần bao nhiêu lít?`,'Chiều cao lớp vật liệu',[2,5,8],h=>[
  V(w,d,h),`Khối trong hình là phần vật liệu cao ${h} cm, chưa tính chỗ trống phía trên.`,
  `Mỗi lớp dày 1 cm nằm trên diện tích đáy ${w} × ${d} = ${w*d} cm².`,
  `Nhân với chiều cao, ta có V = ${w*d} × ${h} = ${w*d*h} cm³.`,
  `Vì 1 lít bằng 1 000 cm³, cần ${N(w*d*h/1000)} lít. Đo chiều cao bên trong để tránh tính cả đáy hộp.`],' cm'))],
()=>[
 ...[['Chọn thẻ chạy tiếp sức','thẻ số',6],['Quay số chọn quà','ô trên vòng quay',8]].map(([t,obj,n])=>L(t,`Có ${n} ${obj} từ 1 đến ${n}, mỗi số có cơ hội như nhau. Biến cố A là số chẵn, B là số không quá k. A và B có độc lập không?`,'Giới hạn k',range,k=>[
  ['strip',k,n],`Đánh số từ trái sang phải. Trong ${k} ô được tô, bạn đếm số vị trí chẵn.`,
  `Một nửa số là chẵn, nên P(A) = 1/2. Có ${k} số không quá ${k}, nên P(B) = ${k}/${n}.`,
  `Phần giao có ${Math.floor(k/2)} số chẵn. So P(A ∩ B) = ${Math.floor(k/2)}/${n} với P(A) × P(B) = ${k}/${2*n}.`,
  `Hai xác suất ${k%2?'khác nhau nên A và B không độc lập':'bằng nhau nên A và B độc lập'}. Biết số ở vùng tô ${k%2?'làm thay đổi':'không làm thay đổi'} cơ hội nhận số chẵn.`]))],
()=>[
 ...[['Gian hàng hội sách','mua truyện','mua bút',16,12],['Hẹn tập nhạc','đến thứ bảy','đến chủ nhật',20,10]].map(([t,u,v,a,b])=>L(t,`Trong 40 bạn, ${a} bạn ${u}, ${b} bạn ${v}. Chọn ngẫu nhiên một bạn. Xác suất bạn ấy ${u==="mua truyện"?"được nhận thẻ đánh dấu trang":"đến tập ít nhất một ngày"} là bao nhiêu?`,'Số bạn làm cả hai',even,x=>[
  B([a-x,x,b-x,40-a-b+x],'Chỉ A','Cả hai','Chỉ B','Không'),`A là ${u}, B là ${v}. Mỗi bạn chỉ thuộc một trong bốn cột.`,
  `Cộng ${a} và ${b} sẽ đếm ${x} bạn hai lần. Cần trừ phần giao đúng một lần.`,
  `Có ${a} + ${b} − ${x} = ${a+b-x} bạn thỏa yêu cầu. Xác suất bằng ${a+b-x}/40 = ${N((a+b-x)*2.5)}%.`,
  `Kiểm tra bằng nhóm còn lại. Có ${40-a-b+x} bạn không tham gia, cộng lại vừa đủ 40 bạn.`]))],
()=>[
 ...[['Hai lượt quay','quay trúng ô hoa',.25],['Trò ném vòng','ném trúng đích',.8]].map(([t,u,p])=>L(t,`Hai lần chơi độc lập. Cơ hội ${u} lần đầu là ${p*100}%. Thay đổi cơ hội lần thứ hai. Xác suất thành công cả hai lần là bao nhiêu?`,'Cơ hội lần hai',[20,40,80],x=>[
  ['grid',10,10,Math.round(p*x)],`100 ô biểu diễn toàn bộ khả năng theo tỉ lệ. Vùng tô biểu diễn phần thành công cả hai lần.`,
  `Trong 100 phần bằng nhau, lần đầu thành công chiếm ${p*100} phần. Hai lần độc lập nên tỉ lệ thành công ở lần hai vẫn là ${x}% trong nhóm này.`,
  `Dùng quy tắc nhân, P = ${N(p)} × ${N(x/100)} = ${N(p*x/100)}, tức ${N(p*x)}%.`,
  'Cơ hội thành công cả hai lần không thể lớn hơn cơ hội thành công từng lần. Số ô là tỉ lệ theo mô hình, không phải kết quả bắt buộc sau 100 lượt.'],'%'))]
];

module.exports=i=>later11[i-17]();
