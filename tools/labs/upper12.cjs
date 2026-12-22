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
const levels=[2,3,4], five=[5,10,15];
const peak=(title,item,unit,goal,c,vals=levels)=>L(title,`Trong mô hình ${item}, y = ${c} + 2ax − x² trên đoạn 0 ≤ x ≤ 6. ${goal}`,'Hệ số a',vals,a=>{
 const f=x=>c+2*a*x-x*x;
 return [plot(f,6,a),`Đọc x từ trái sang phải. Độ cao đường cong biểu diễn ${unit}. Mốc cam nằm ở đỉnh.`,
 `Khi a = ${a}, lấy đạo hàm theo x được y′ = ${2*a} − 2x. Giải y′ = 0 được x = ${a}.`,
 `Khi 0 < x < ${a}, đạo hàm dương nên y tăng. Khi ${a} < x < 6, đạo hàm âm nên y giảm. Đỉnh có giá trị ${c} + ${a}² = ${f(a)}.`,
 `Hai đầu có giá trị ${f(0)} và ${f(6)}. Chọn x = ${a} để đạt mức cao nhất ${f(a)}, đúng chỗ đường cong đổi chiều.`];
});
const cost=(title,thing,unit,vals)=>L(title,`Mô hình ${thing} có chi phí C(x) = x + a/x điểm với x > 0. Nên chọn ${unit} x thế nào để chi phí nhỏ nhất?`,'Hệ số a',vals,a=>{
 const x=Math.sqrt(a);return [plot(t=>t+a/t,2*x,x,x/2),`Trục ngang là ${unit}, trục đứng là chi phí. Hình chỉ vẽ phần x dương.`,
 `Khi x tăng, phần đầu tăng còn ${a}/x giảm. Đạo hàm C′(x) = 1 − ${a}/x² giúp tìm điểm cân bằng.`,
 `C′(x) = 0 khi x² = ${a}. Chỉ nhận x = ${x}. Đạo hàm âm trước mốc đó và dương sau mốc đó.`,
 `Chọn ${unit} bằng ${x}. Chi phí thấp nhất là ${x} + ${a}/${x} = ${2*x} điểm. Tăng x lên gấp đôi sẽ tốn ${2.5*x} điểm.`];
});
const avg=(title,thing,fixed,rate,unit)=>L(title,`${thing} mất ${fixed} ${unit} ban đầu rồi thêm ${rate} ${unit} cho mỗi sản phẩm. Khi số sản phẩm x tăng mãi, mức trung bình tiến tới đâu?`,'Số sản phẩm',[5,20,50],x=>[
 B([fixed/x,rate,rate+fixed/x],'Chia đều','Mỗi món','Tổng/món'),`Các cột tính bằng ${unit} cho một sản phẩm, với x = ${x}.`,
 `Chia toàn bộ cho x, được y = (${fixed} + ${rate}x)/x = ${rate} + ${fixed}/x.`,
 `Với ${x} sản phẩm, mỗi món chịu thêm ${fixed}/${x} = ${N(fixed/x)}. Tổng trung bình là ${N(rate+fixed/x)} ${unit}.`,
 `Khi x rất lớn, phần chia đều tiến về 0. Đường y = ${rate} là tiệm cận ngang. Mức trung bình vẫn cao hơn ${rate} trong mọi đợt hữu hạn.`]);
const curve=(t,obj,unit,vals)=>L(t,`Trong mô phỏng ${obj}, độ cao so với mốc chuẩn là y = a(x³ − 3x) ${unit}, từ x = −2 tới x = 2. Đường cong đổi chiều ở đâu?`,'Chọn a',vals,a=>[
 plot(x=>a*(x**3-3*x),2,1,-2),`Đọc đường cong từ trái sang phải. Phần dưới trục ngang nằm thấp hơn mốc chuẩn. Điểm cam đánh dấu cực tiểu.`,
 `Đạo hàm là 3a(x² − 1). Vì a = ${N(a)} dương nên dấu phụ thuộc vào (x − 1)(x + 1).`,
 'Đạo hàm dương bên ngoài hai nghiệm và âm ở giữa. Đường đi lên tới −1, đi xuống tới 1 rồi lại đi lên.',
 `Tại −1, độ cao đạt cực đại ${N(2*a)} ${unit}. Tại 1, cực tiểu là −${N(2*a)} ${unit}. Chênh lệch hai mức là ${N(4*a)} ${unit}.`]);
function move(t,obj,w,d,vals,mode) {
 return L(t,`${obj} đi từ O theo ba hướng đôi một vuông góc. Chọn chiều dương của các trục Ox, Oy, Oz lần lượt là sang phải, tiến về trước và lên trên. Đi sang phải ${w} m, tiến ${d} m rồi lên cao h mét. ${mode===0?'Cách điểm đầu bao xa theo đường thẳng?':mode===1?'Tọa độ cuối và hình chiếu xuống sàn là gì?':'Cần vectơ nào để về thẳng O?'}`,'Độ cao h',vals,h=>{
 const l=w*w+d*d+h*h;return [V(w,d,h),`Chọn gốc ở góc trước bên trái phía dưới. Ba cạnh biểu diễn ba độ dịch chuyển. Điểm cuối là góc đối diện phía trên.`,
 `Lần lượt chọn Ox sang phải, Oy hướng vào trong, Oz hướng lên. Các độ dời cộng lại thành (${w}; ${d}; ${h}).`,
 mode===0?`Trên sàn, bình phương khoảng cách là ${w}² + ${d}² = ${w*w+d*d}. Cộng thêm ${h}² theo chiều đứng được ${l}.`:mode===1?`Hạ điểm cuối thẳng xuống sàn. Hoành độ và tung độ giữ nguyên, chỉ cao độ giảm từ ${h} xuống 0.`:`Đảo chiều từng thành phần. Vectơ trở về là (−${w}; −${d}; −${h}).`,
 mode===0?`Đường thẳng dài √${l} ≈ ${N(Math.sqrt(l))} m, ngắn hơn hành trình qua ba cạnh dài ${w+d+h} m.`:mode===1?`Ghi vị trí (${w}; ${d}; ${h}) và đánh dấu chân chiếu (${w}; ${d}; 0). Khoảng cách giữa chúng là ${h} m.`:`Cộng lượt đi và về được (0; 0; 0). Nếu chỉ đổi dấu chiều cao thì vẫn còn cách gốc theo cả hai hướng ngang.`];},' m');
}
const grouped=(t,obj,u,vals)=>L(t,`${obj} được chia thành 4 khoảng liên tiếp cùng độ rộng w ${u}, bắt đầu ở 0. Mỗi khoảng có 10 quan sát. Khoảng biến thiên và khoảng tứ phân vị ghép nhóm là bao nhiêu?`,'Độ rộng w',vals,w=>[
 B([10,10,10,10],...[0,1,2,3].map(i=>i*w+'–'+(i+1)*w)),`Mỗi khoảng lấy đầu trái và bỏ đầu phải. Mỗi cột cao 10. Các mốc ngang tính bằng ${u}.`,
 `Cận dưới đầu tiên là 0. Cận trên cuối cùng là 4 × ${w} = ${4*w}. Khoảng biến thiên ghép nhóm là ${4*w} ${u}.`,
 `Có 40 quan sát. Mốc 40/4 = 10 và 3 × 40/4 = 30 nằm đúng ranh giới cuối nhóm thứ nhất và thứ ba. Do đó Q₁ = ${w}, Q₃ = ${3*w}.`,
 `Khoảng tứ phân vị bằng ${3*w} − ${w} = ${2*w} ${u}. Đây là ước tính độ trải của nửa giữa theo bảng nhóm, không thể đọc riêng từng số đo.`]);
const spread=(t,obj,m,u,vals)=>L(t,`${obj} được chia thành 3 nhóm cùng độ rộng. Tâm nhóm là ${m} − d, ${m}, ${m} + d ${u}. Tần số là 5, 10, 5. Độ lệch chuẩn thay đổi thế nào?`,'Khoảng cách d',vals,d=>[
 B([5,10,5],m-d,m,m+d),`Trục ngang ghi giá trị đại diện theo ${u}. Các cột cho biết số lượng từng nhóm.`,
 `Hai nhóm ngoài cách đều ${m} và có cùng số lượng. Trung bình theo tâm nhóm là ${m} ${u}.`,
 `Bình phương độ lệch rồi nhân tần số. Phương sai là (5 × ${d}² + 10 × 0 + 5 × ${d}²)/20 = ${N(d*d/2)}.`,
 `Độ lệch chuẩn xấp xỉ ${N(d/Math.sqrt(2))} ${u}. Khi tăng d gấp đôi, mức dao động ước tính cũng tăng gấp đôi dù trung bình giữ nguyên.`]);
const primitive=(t,obj,rate,unit,vals)=>L(t,`${obj} có sẵn a ${unit}. Mỗi phút, tốc độ bổ sung tại thời điểm t là 2t + ${rate} ${unit}/phút. Sau 3 phút tổng cộng có bao nhiêu?`,'Ban đầu a',vals,a=>[
 plot(x=>x*x+rate*x+a,3,3),`Trục ngang là phút. Đường tổng lượng bắt đầu ở ${a} ${unit}, kết thúc tại điểm cam.`,
 `Tìm một hàm có đạo hàm 2t + ${rate}. Ta có F(t) = t² + ${rate}t + C.`,
 `Thế t = 0 ta được F(0) = C = ${a}. Vì thế F(3) = 9 + ${3*rate} + ${a} = ${9+3*rate+a}.`,
 `Ghi tổng ${9+3*rate+a} ${unit}. Riêng phần bổ sung là ${9+3*rate} ${unit}. Thử đổi a để kiểm tra phần bổ sung không đổi.`]);
const integral=(t,obj,unit,clock,k,base,vals)=>L(t,`${obj} thay đổi theo r(t) = ${base?base+" + ":""}${k===1?"":k}t ${unit}/${clock}. Tính tổng lượng tích lũy từ lúc bắt đầu tới thời điểm đã chọn.`,'Thời gian',vals,x=>{
 const y=base*x+k*x*x/2;
 return [plot(z=>base+k*z,Math.max(...vals),x),`Trục ngang là ${clock}. Từ 0 tới chấm cam, phần dưới đồ thị tốc độ cho biết tổng lượng.`,
 `Chia thời gian thành những khoảng rất ngắn. Cộng tốc độ nhân độ dài từng khoảng dẫn đến tích phân của r từ 0 đến ${x}.`,
 `Một nguyên hàm là F(t) = ${base?base+"t + ":""}${k===2?"":N(k/2)}t². Hiệu F(${x}) − F(0) = ${N(base*x)} + ${N(k*x*x/2)} = ${N(y)} ${unit}.`,
 `Kiểm tra bằng tốc độ trung bình vì tốc độ tăng đều. Lấy (${base} + ${N(base+k*x)})/2 nhân ${x}, bạn cũng được ${N(y)} ${unit}.`];},' '+clock);
const area=(t,obj,u,vals)=>L(t,`${obj} nằm giữa y = ax và y = x² trên đoạn từ 0 tới a. Hai trục tính bằng ${u}. Diện tích cần phủ là bao nhiêu?`,'Chọn a',vals,a=>{
 const ratio=a/Math.max(...vals), w=240*ratio, h=127*ratio**2;
 const pts=Array.from({length:25},(_,i)=>[35+w*i/24,152-h*(i/24)**2]);
 return [['svg',`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="#a7dfd2" stroke="#087e78" stroke-width="2"/><path d="M35 152L${35+w} ${152-h}" stroke="#c64a08" stroke-width="3"/><text x="28" y="170">0</text><text x="${10+w}" y="${144-h}">(${a}; ${a*a})</text>`],
 'Vùng xanh nằm dưới đoạn thẳng màu cam và trên parabol. Thử đổi a để so sánh chiều rộng và chiều cao của vùng này.',
 `Hai biên gặp nhau khi x² = ${a}x, tức x = 0 hoặc x = ${a}. Chiều cao dải dọc là x(${a} − x) ≥ 0 trên đoạn này.`,
 `Một nguyên hàm của ${a}x − x² là ${a}x²/2 − x³/3. Lấy giá trị ở ${a} trừ giá trị ở 0, ta có ${a**3}/2 − ${a**3}/3 = ${a**3}/6.`,
 `Cần phủ khoảng ${N(a**3/6)} ${u}². Khi a gấp đôi, bề ngang gấp 2 và chiều cao gấp 4 nên diện tích gấp 8.`]});
const plane=(title,obj,b,w)=>L(title,`Mặt ${obj} có độ cao b = ${b} m tại x = 0 và cao h tại x = ${w} m. Độ cao không đổi theo y. Viết phương trình mặt phẳng và tính độ cao ở giữa.`,'Độ cao h',levels,h=>[
 ['segments',[[0,0,0,b],[w,0,w,h],[0,b,w,h],[0,0,w,0]],'z'],`Hình cắt dọc hướng x, trục đứng ở đây biểu diễn z. Hai đầu cao ${b} và ${h} m.`,
 `Mỗi mét theo x làm z thay đổi (${h} − ${b})/${w} = ${N((h-b)/w)} m. Theo y thì z không đổi.`,
 `Phương trình là z = ${b} + (${N((h-b)/w)})x. Tại x = ${w/2}, ta được z = ${N((b+h)/2)} m.`,
 `Kiểm tra bằng cách lấy trung bình hai độ cao đầu mút. Mốc giữa cần cao ${N((b+h)/2)} m.`],' m');
const route=(title,obj,x,y,z)=>L(title,`${obj} đi từ A(0; 0; ${z}) tới B(${x}; ${y}; h) theo đoạn thẳng. Tìm tọa độ ở nửa chặng. Đơn vị mét.`,'Độ cao h',even,h=>[
 ['segments',[[0,z,x,h],[0,0,0,z],[x,0,x,h],[x/2,0,x/2,(z+h)/2]],'z'],`Hình chiếu nhìn dọc Oy. Trục ngang chỉ x, trục đứng chỉ độ cao. Đoạn giữa đánh dấu nửa đường.`,
 `Trừ tọa độ A khỏi B, vectơ chỉ phương là (${x}; ${y}; ${h-z}).`,
 `Tham số t chạy từ 0 tới 1. Vị trí là (${x}t; ${y}t; ${z} + (${h-z})t). Nửa chặng ứng với t = 1/2.`,
 `Đánh dấu (${x/2}; ${y/2}; ${N((z+h)/2)}). Tọa độ cuối đúng bằng trung bình độ cao hai đầu.`],' m');
const slope=(t,obj,d,vals)=>L(t,`${obj} có hình chiếu ngang dài ${d} m và độ chênh cao h mét. Góc giữa đường nối hai đầu và mặt phẳng ngang là bao nhiêu?`,'Chênh cao h',vals,h=>{
 const l=Math.hypot(d,h);return [T(d,h),`Cạnh huyền là đường nối. Chân đường vuông góc cách đầu thấp ${d} m theo phương ngang.`,
 `Chọn trục Ox dọc hình chiếu. Vectơ chỉ phương là (${d}; 0; ${h}), pháp tuyến mặt ngang là (0; 0; 1).`,
 `Gọi góc cần tìm là α. Tích vô hướng bằng ${h}. Vậy sin α = ${h}/√(${d}² + ${h}²) ≈ ${N(h/l)}.`,
 `Đặt máy tính ở chế độ đo góc theo độ. Ta có α ≈ ${N(Math.atan(h/d)*180/Math.PI)}°. Kiểm lại bằng tan α = ${h}/${d}. Độ chênh càng lớn, góc càng tăng.`];},' m');
const sphere=(t,obj,z,d,vals)=>L(t,`Trong trò chơi, ${obj} tác động trong vùng cầu tâm I(0; 0; ${z}) bán kính R mét, kể cả mặt cầu. Điểm M(${d}; 0; ${z}) có nằm trong vùng tác động không?`,'Bán kính R',vals,r=>[
 ['svg',`<circle cx="130" cy="90" r="${10*r}" fill="#bfeae3" stroke="#147c78" stroke-width="2"/><path d="M130 90h${10*d}" stroke="#203760" stroke-width="2"/><circle cx="130" cy="90" r="4" fill="#1d3053"/><circle cx="${130+10*d}" cy="90" r="5" fill="#cc5016"/><text x="123" y="78">I</text><text x="${124+10*d}" y="78">M</text>`],
 'Mặt cắt ngang qua tâm. Chấm cam là M, vùng tròn tô màu là phần được tác động trên mặt cắt này.',
 `Phương trình mặt cầu là x² + y² + (z − ${z})² = ${r*r}. Để tính cả bên trong, dùng dấu ≤.`,
 `Thay M vào vế trái. Ta có IM² = ${d}² + 0² + 0² = ${d*d}. So sánh với R² = ${r*r}.`,
 `M nằm ${d===r?'trên mặt cầu nên vẫn được tính':d<r?'bên trong, cách biên gần nhất '+(r-d)+' m':'bên ngoài. Cần tăng bán kính thêm ít nhất '+(d-r)+' m'}.`],' m');
const cond=(t,group,n,feature,vals)=>L(t,`Chọn ngẫu nhiên một bạn trong trường. Biết bạn thuộc nhóm ${group} gồm ${n} người. Xác suất bạn đó ${feature} là bao nhiêu?`,'Số bạn trong nhóm thỏa điều kiện',vals,x=>[
 ['dots',x,n-x,'dot'],`Mỗi chấm là một thành viên. ${x} chấm xanh thỏa yêu cầu, ${n-x} chấm cam còn lại không thỏa.`,
 `Vì đã biết nhóm, ta chỉ đếm trong ${n} bạn. Những bạn ngoài nhóm không còn là khả năng được chọn.`,
 `Xác suất có điều kiện bằng số bạn vừa thuộc nhóm vừa ${feature}, chia cho tổng thành viên. Ta được ${x}/${n} ${100*x%n?"≈":"="} ${N(100*x/n)}%.`,
 `Kiểm tra phần còn lại bằng ${n-x}/${n}. Hai phần cộng thành 1. Không thể dùng tỉ lệ này cho toàn trường nếu chưa có thêm dữ liệu.`]);
const bayes=(t,a,b,item,p,q)=>L(t,`Trong 100 sản phẩm, ${a} chiếm x%, còn lại do ${b}. Tỉ lệ ${item} lần lượt là ${p}% và ${q}%. Chọn ngẫu nhiên một sản phẩm đã biết ${item}. Xác suất đến từ ${a} là bao nhiêu?`,'Tỉ lệ của nguồn đầu',[20,40,60],x=>{
 const u=x*p/100,v=(100-x)*q/100;return [B([u,v],'Nguồn 1','Nguồn 2'),`Hai cột chỉ đếm sản phẩm ${item}. Nguồn 1 là ${a}, nguồn 2 là ${b}.`,
 `Trong 100 sản phẩm, ${a} có ${x} sản phẩm, ${b} có ${100-x}.`,
 `Lấy ${p}% của ${x} được ${u}, lấy ${q}% của ${100-x} được ${v}. Tổng số thỏa mãn là ${u+v}.`,
 `Trong nhóm đã biết, ${u} sản phẩm từ ${a}. Theo Bayes, xác suất cần tìm là ${u}/${u+v} ≈ ${N(100*u/(u+v))}%. Tỉ lệ nguồn đầu trước khi biết đặc điểm chỉ là ${x}%.`];},'%');
const exam=(title,minutes,task,n)=>L(title,`Đề tự luyện có ${minutes} phút. Bạn dùng ${task} phút cho phần đầu và chia đều phần còn lại cho ${n} bài dài sau khi dành thời gian soát bài. Mỗi bài dài có bao nhiêu phút?`,'Phút để kiểm tra',five,x=>{
 const r=minutes-task-x;return [B([task,r,x],'Đầu','Bài dài','Soát lại'),'Chiều cao mỗi cột cho biết số phút trong kế hoạch.',
 `Phải dừng làm bài ở phút ${minutes} − ${x} = ${minutes-x} để kịp kiểm tra.`,
 `Phần bài dài còn ${minutes-x} − ${task} = ${r} phút. Chia đều được ${r} : ${n} = ${N(r/n)} phút mỗi bài.`,
 `Đến phút ${minutes-x}, hãy kiểm tra đơn vị, dấu và câu bỏ trống. Cộng lại ${task} + ${r} + ${x} = ${minutes} phút.`]});
const twice=(t,obj,vals)=>L(t,`Hai ${obj} hoạt động độc lập. Mỗi lần có cùng cơ hội thành công p. Xác suất ít nhất một lần thành công là bao nhiêu?`,'Chọn p',vals,p=>{
 const fail=(100-p)**2/100,ok=100-fail;return [['grid',10,10,ok],`Mỗi ô ứng với 1%. Phần tô biểu diễn xác suất ít nhất một lần thành công.`,
 'Đếm trường hợp ngược lại sẽ gọn hơn. Muốn không thành công lần nào thì cả hai lần đều phải thất bại.',
 `Mỗi lần có ${100-p}% khả năng thất bại. Nhân hai xác suất độc lập, ta được ${N((100-p)/100)}² = ${fail}%.`,
 `Lấy 100% − ${fail}% = ${ok}%. Cộng thẳng hai xác suất thành công sẽ đếm hai lần trường hợp cả hai đều thành công.`];},'%');
const growth=(t,obj,a,r,unit,vals)=>L(t,`${obj} bắt đầu ở mức ${N(a)} ${unit}. Mỗi vòng, mức mới bằng ${N(r)} lần mức trước. Sau n vòng có bao nhiêu?`,'Số vòng n',vals,n=>{
 const f=x=>a*r**x;return [plot(f,Math.max(...vals),n),`Chấm cam ở vòng ${n}. Đọc giá trị tại các mốc nguyên từ trái sang phải.`,
 'Mỗi lần đều nhân cùng một hệ số. Vì vậy các mức tạo thành cấp số nhân, với mức ban đầu ứng với n = 0.',
 `Sau ${n} lần nhân, ta có ${N(a)} × (${N(r)})^${n} ≈ ${N(f(n))} ${unit}.`,
 `So với vòng trước có khoảng ${N(f(n-1))} ${unit}, mức mới ${r>1?'lớn hơn':'nhỏ hơn'}. Hãy thử đổi n để so sánh.`]});
const cases=[
 ()=>[peak('Buồng sấy','buồng sấy trong 6 phút đầu','nhiệt độ theo °C','Nhiệt độ tăng, giảm vào những khoảng phút nào?',30),peak('Chuyến đi trong trò chơi','tàu lượn qua 6 đoạn đường','độ cao tính bằng mét','Tìm vị trí lên cao nhất để đặt cờ.',40)],
 ()=>[peak('Lượng khách tại quầy','lượt ghé quầy theo giờ','lượng khách dự kiến mỗi giờ','Nên chọn mốc giờ nào để thêm người hỗ trợ?',25),peak('Điểm thu sóng','bộ thu di chuyển trên ray 6 m','điểm tín hiệu','Nên đặt máy ở mét thứ mấy để điểm tín hiệu cao nhất?',50)],
 ()=>[avg('Máy dán nhãn','Bật máy dán nhãn',60,3,'giây'),avg('Làm đồng phục','Xưởng may',300,80,'nghìn đồng')],
 ()=>[curve('Đường ray uốn lượn','đường ray đồ chơi','cm',seq),curve('Mặt cắt lòng kênh','đo cao độ dọc kênh','m',[.5,1,1.5])],
 ()=>[cost('Tốc độ tàu mô phỏng','chạy tàu','vận tốc',[100,400,900]),cost('Lịch giao hàng','phân bổ chi phí giao hàng','số chuyến',[4,9,16])],
 ()=>[move('Cần cẩu mini','Móc cẩu',3,4,[2,5,12],0),move('Điều khiển con rối','Con rối',2,3,seq,2)],
 ()=>[move('Định vị đèn','Đèn sân khấu',2,3,levels,1),move('Mốc trong nhà bóng','Quả bóng',5,1,seq,1)],
 ()=>[move('Tàu thăm dò','Tàu mô phỏng',6,8,even,2),move('Góc vườn thẳng đứng','Vòi tưới',1,2,levels,0)],
 ()=>[grouped('Đọc nhanh','Thời gian đọc một mẩu truyện','giây',five),grouped('Sạc đồng hồ','Thời gian sạc','phút',[10,15,20])],
 ()=>[spread('Phân cỡ táo','Khối lượng táo',150,'g',[10,20,30]),spread('Độ đều của thanh gỗ','Chiều dài thanh gỗ',50,'cm',seq)],
 ()=>[primitive('Bồn gom nước','Bồn',3,'lít',five),primitive('Đếm dây đã quấn','Cuộn dây',5,'m',even)],
 ()=>[integral('Đồng hồ nước','Lưu lượng vào bể','lít','phút',2,3,levels),integral('Tốc độ băng chuyền','Tốc độ đưa vải','m','giây',1,2,even)],
 ()=>[area('In họa tiết cong','Mảng màu trên túi','cm',seq),area('Lát ô sân','Ô gạch trang trí trên sân','m',levels)],
 ()=>[plane('Bảng trưng bày','bảng trưng bày',2,4),plane('Mái nhà mô hình','mái nhà',3,8)],
 ()=>[route('Điểm dừng của cabin','Cabin',10,0,5),route('Đường đi của bóng đèn','Đèn trong trò chơi',4,6,1)],
 ()=>[slope('Độ dốc đường mô hình','Đường dốc',4,seq),slope('Góc nghiêng dây treo','Dây căng thẳng',5,[3,5,8])],
 ()=>[sphere('Vùng cảm biến','cảm biến',3,4,[3,4,6]),sphere('Vùng nhận sao','tín hiệu nhận sao',2,5,[2,5,7])],
 ()=>[cond('Câu lạc bộ đàn','học nhạc',20,'chơi ghi-ta',five),cond('Đội bơi','học bơi',12,'tập buổi sáng',[3,6,9])],
 ()=>[bayes('Hộp có nơ','tổ A','tổ B','có nơ',10,25),bayes('Sổ bìa xanh','xưởng nhỏ','xưởng lớn','có bìa xanh',30,15)],
 ()=>[exam('Chia giờ thi thử',90,40,5),exam('Buổi ôn nhóm',60,20,4)],
 ()=>[curve('Nhịp sóng','mặt nước trong bể','cm',even),peak('Điểm sáng nhất','chiếu sáng trên dải 6 m','độ sáng tương đối','Đặt vật ở đâu để được chiếu sáng mạnh nhất?',35)],
 ()=>[cost('Chia lô hàng','chia hàng thành lô','số lô',[9,25,36]),cost('Tốc độ máy in','máy in thử','tốc độ in',[16,36,64])],
 ()=>[integral('Mưa trên sân','Cường độ mưa','mm','giờ',2,0,seq),integral('Đo quãng đường','Tốc độ tàu điện lúc khởi hành','m','giây',1,0,[2,5,10])],
 ()=>[slope('Canh góc máy','Đường ngắm',10,[2,4,10]),move('Dây trong khối kính','Đầu dây',3,6,even,0)],
 ()=>[route('Vị trí chụp ảnh','Máy chụp',8,2,6),sphere('Thu tín hiệu','trạm phát',1,3,[2,3,5])],
 ()=>[growth('Gấp giấy lý tưởng','Độ dày giấy',.1,2,'mm',[3,5,7]),growth('Hiệu ứng thu nhỏ','Độ dài hình',128,.5,'px',seq)],
 ()=>[twice('Hai vòng đố','lượt đoán',[50,60,80]),spread('Kiểm tra pin','Thời gian sử dụng pin',24,'giờ',even)],
 ()=>[slope('Ngắm khinh khí cầu','Tia nhìn',100,[50,100,150]),avg('Chi phí khắc chữ','Làm khuôn khắc',150,4,'nghìn đồng')],
 ()=>[twice('Hai chuông trò chơi','chuông báo điểm',[70,80,90]),growth('Phần dư nhiệt','Chênh lệch nhiệt độ của chai nước so với phòng',40,.5,'°C',levels)],
 ()=>[growth('Khu vườn số','Diện tích vườn ảo',100,1.2,'m²',seq),area('Tấm chắn sáng','Phần kính mờ cần dán','dm',even)],
 ()=>[bayes('Sản phẩm có dấu sao','nhóm A','nhóm B','in dấu sao',20,5),integral('Lượng dữ liệu truyền','Tốc độ truyền','MB','giây',3,5,levels)]
];
module.exports = i=>cases[i]();
