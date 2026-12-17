'use strict';
const N = v => Number(v.toFixed(8)).toLocaleString('fr-FR',{maximumFractionDigits:8}).replace(/[\u202f\u00a0]/g,' ');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const F=(a,b)=>{let g=gcd(a,b);return g===b?N(a/b):N(a/g)+'/'+N(b/g)};
const angle=x=>x===90?'vuông':x===180?'bẹt':x<90?'nhọn':'tù';
const L=(title,question,control,unit,values,build)=>({title,question,control,frames:values.map(x=>{
  const [drawing,caption,...steps]=build(x);
  const label=(typeof x==='number'?N(x):x)+(unit==='°'?unit:unit?' '+unit:'');
  return {label,drawing,caption,steps};
})});
const B=(v,...names)=>['bars',v,names];
const R=(...s)=>['flow',s.map(v=>typeof v==='number'?N(v):v)];
const P=(n,d)=>['strip',n,d];
const T=(s,e,a,b)=>['line',s,e,a,b];
const G=(w,h,n=w*h)=>['grid',w,h,n];
const D=(a,b=0,icon='dot')=>['dots',a,b,icon];
const A=x=>['angle',x];
const E=(...s)=>['segments',s];
const C=(w,d=w,h=w)=>['cube',w,d,h];
const U=(n,d)=>['pie',n,d];
const H=t=>N(Math.floor(t/60))+' giờ '+N(t%60)+' phút';
const rad = x => x*Math.PI/180, sin = x => Math.sin(rad(x)), cos = x => Math.cos(rad(x));
const fmt = (v,n=2)=>N(Number(v.toFixed(n)));
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const plot=(n,f)=>['plot',seq(n+1,i=>f(i/n))];
const svg=(...parts)=>['svg',parts.flat(Infinity).join('')];
const navy='#23446b',gold='#cf650a',aqua='#138678',pale='#d9f0ea';
function path(d,stroke=navy,fill='none',width=2,dash=''){
 return '<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+width+'" fill="'+fill+'" stroke-linejoin="round" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
}
const line=(a,b,c,d,color=navy,w=2,dash='')=>path('M'+a+' '+b+'L'+c+' '+d,color,'none',w,dash);
const dot=(x,y,r=4,fill=gold,stroke=gold)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const txt=(x,y,t,color=navy)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="13">'+t+'</text>';
const project=(x,clock)=>{
 const a=clock?90-x:x,m=160+70*cos(a),n=90-70*sin(a);
 return svg(dot(160,90,70,'none',aqua),line(160,12,160,168),line(82,90,238,90),line(160,90,m,n,navy,3),
 clock?line(160,n,m,n,gold,4):line(m,n,m,90,gold,4),dot(m,n),txt(54,67,N(x)+'°'),txt(268,120,clock?'ngang':'đứng',gold));
}
const groups=(rows,w)=>seq(6/w,i=>rows.slice(w*i,w*(i+1)).reduce((a,b)=>a+b,0));
const hist=(rows,w,lo)=>B(groups(rows,w),...seq(6/w,i=>N(lo+w*i)+'–'+N(lo+w*(i+1))));
const floorPlane=(y)=>path('M48 '+y+'l166 0 54 -30 -166 0Z',aqua,'#e9f6f2');
const arrows=(v)=>svg(floorPlane(155),floorPlane(155-v),line(75,155,75,155-v,gold,3),txt(42,159-v/2,N(v)+' cm',gold));
const extent=(base,top)=>svg(path('M65 145L237 145 272 115 100 115Z',aqua,pale),path('M65 145L160 15 237 145M160 15L272 115M160 15L100 115',navy),path('M'+(160-95*base)+' '+(15+130*base)+'l'+(172*base)+' 0 '+(35*base)+' '+(-30*base)+' '+(-172*base)+' 0Z',gold,'#ffdeb4'),txt(45,54,top,gold));
const curve=(a,f)=>path(seq(61,i=>{let t=i/60;return (i?'L':'M')+Nsvg(40+t*240)+' '+Nsvg(146-a*f(t))}).join(' '),aqua,'none',3);
const Nsvg=x=>Number(x.toFixed(2));
const axes=()=>[line(40,18,40,146),line(40,146,291,146)];
const cases = [
  // angle-trig-values
  L("Đầu cánh quạt", "Nhìn chính diện một quạt đứng, đầu cánh cách trục 40 cm. Đo góc ngược chiều kim đồng hồ từ hướng ngang sang phải. Đầu cánh cao hơn trục bao nhiêu?", "Góc quay", "°", [30,90,150], x => [project(x,false),
    `Đoạn cam là độ cao cần tìm khi cánh tạo góc ${N(x)}°. Đường tròn là quỹ đạo đầu cánh.`,
    `Đặt gốc tại tâm quạt. Tung độ điểm trên đường tròn bán kính R là R sin α.`,
    `Với α = ${N(x)}°, sin α = ${N(sin(x))}. Nhân với bán kính 40 cm được 40 × ${N(sin(x))} = ${N(40*sin(x))} cm.`,
    `Đầu cánh cao hơn trục ${N(40*sin(x))} cm. Thử đổi 30° và 150° để thấy hai vị trí đối xứng có cùng độ cao.`]),
  L("Đầu kim phút", "Kim phút dài 10 cm, quay theo chiều kim đồng hồ từ vị trí 12 giờ. Đầu kim lệch sang phải trục thẳng đứng bao nhiêu?", "Góc từ số 12", "°", [60,90,120], x => [project(x,true),
    `Đoạn cam là độ lệch ngang của đầu kim khi đã quay ${N(x)}°.`,
    `Góc đo từ đường thẳng đứng. Vì vậy hình chiếu ngang có độ dài 10 sin θ trong nửa vòng bên phải.`,
    `Thế θ = ${N(x)}°. Ta có 10 sin ${N(x)}° ${x===90?'= 10':'= 5√3 ≈ 8,66'} cm.`,
    `Đánh dấu điểm cách trục đứng ${fmt(10*sin(x))} cm về bên phải. Góc 90° cho độ lệch lớn nhất vì lúc ấy kim nằm ngang.`]),
  // trig-formulas
  L("Sút bóng mô phỏng", "Bỏ qua sức cản, điểm đi và điểm rơi cùng độ cao. Vận tốc đầu 10 m/s, gia tốc rơi lấy 10 m/s². Tầm xa R = 2v² sin α cos α/g thay đổi thế nào theo góc sút?", "Góc sút", "°", [30,45,60], x => [plot(24,t=>[10*sin(2*x)*t,20*sin(x)**2*t*(1-t)]),
    `Quỹ đạo mô phỏng ứng với góc ${N(x)}°. Tầm xa là khoảng ngang giữa hai điểm có độ cao 0.`,
    `Dùng công thức nhân đôi 2 sin α cos α = sin(2α). Khi đó R = 10 sin(2α) mét.`,
    `Nhân đôi góc ${N(x)}° được ${N(2*x)}°. Tính 10 sin ${N(2*x)}° ${x===45?'= 10':'= 5√3 ≈ 8,66'} m.`,
    `Bóng đi ngang khoảng ${fmt(10*sin(2*x))} m. So ba lần thử, góc 45° cho tầm xa lớn nhất trong mô hình.`]),
  L("Xoay ống nhòm", "Ống nhòm hướng lên một góc α với tan α = 1/2. Xoay thêm góc nhọn β có tan β = 1/n. Nếu tâm ống nhòm cách tường 14 m theo phương ngang, điểm ngắm cao hơn tâm bao nhiêu?", "Mẫu số n", "", [3,4,5], x => [E([0,0,14,0],[0,0,14,7],[0,0,14,14*(x+2)/(2*x-1)],[14,0,14,14*(x+2)/(2*x-1)]),
    `Hai tia ngắm cắt tường ở hai độ cao. Lần xoay thêm có tan β = 1/${N(x)}.`,
    `Điểm ngắm mới nằm theo góc α + β. Dùng tan(α + β) = (tan α + tan β)/(1 − tan α tan β).`,
    `Thế 1/2 và 1/${N(x)} rồi nhân tử và mẫu với ${N(2*x)}, được ${N(x+2)}/${N(2*x-1)}.`,
    `Độ cao tăng so với tâm ống là 14 × ${N(x+2)}/${N(2*x-1)} ≈ ${fmt(14*(x+2)/(2*x-1))} m. Đừng cộng thẳng hai giá trị tang.`]),
  // trig-function-graphs
  L("Quả nặng trên lò xo", "Li độ mô phỏng là y = A sin(πt) cm, t tính bằng giây. Khi đổi A, quả nặng cách xa nhất vị trí cân bằng bao nhiêu? Khi nào đạt đỉnh dương lần đầu?", "Biên độ", "cm", [2,3,4], x => [plot(32,t=>[4*t,x*Math.sin(4*Math.PI*t)]),
    `Đồ thị biểu diễn 4 giây với A = ${N(x)} cm. Đường y = 0 là vị trí cân bằng.`,
    `Vì −1 ≤ sin(πt) ≤ 1 nên −${N(x)} ≤ y ≤ ${N(x)}.`,
    `Đỉnh dương đầu tiên xuất hiện khi πt = π/2, tức t = 0,5 giây. Lúc đó y = ${N(x)} cm.`,
    `Chừa biên độ ${N(x)} cm về mỗi phía. Đổi A làm thay đổi độ vươn, còn chu kỳ vẫn là 2 giây.`]),
  L("Đèn nhấp nháy", "Độ sáng mô phỏng L = 50 + 30 sin(2πt/T), thời gian tính theo giây. Sau khi bật, đèn sáng nhất lần đầu khi nào? Hai đỉnh liên tiếp cách nhau bao lâu?", "Chu kỳ T", "giây", [2,4,6], x => [plot(48,t=>[12*t,50+30*Math.sin(24*Math.PI*t/x)]),
    `Đồ thị 12 giây của đèn có T = ${N(x)} giây. Đỉnh trên là lúc sáng nhất.`,
    `Giá trị sin lớn nhất là 1, nên mức sáng cao nhất là 50 + 30 = 80.`,
    `Lần đầu đạt đỉnh khi 2πt/T = π/2, tức t = T/4 = ${N(x/4)} giây.`,
    `Đỉnh kế tiếp cách ${N(x)} giây, ở giây ${N(x*1.25)}. Chọn T lớn hơn sẽ làm đèn nháy chậm hơn.`]),
  // basic-trig-equations
  L("Ghế xích đu", "Dây xích đu mô hình dài 3 m. Độ cao của ghế so với vị trí thấp nhất là h = 3 − 3 cos α. Đổi h, tìm góc lệch với phương thẳng đứng trong khoảng 0° đến 90°.", "Độ cao h", "m", [0,1.5,3], x => [E([0,3,0,0],[0,3,Math.sqrt(9-(3-x)**2),x],[-1,0,4,0]),
    `Dây treo nối điểm cao 3 m với ghế cao ${N(x)} m. Đường ngang là mốc 0.`,
    `Chuyển vế rồi chia cho 3 để có cos α = 1 − h/3.`,
    `Thay h = ${N(x)} được cos α = ${N(1-x/3)}. Trên đoạn 0° đến 90° chỉ có một góc thỏa mãn.`,
    `Chọn góc ${N(x===0?0:x===1.5?60:90)}°. Thay ngược, 3 − 3 × ${N(1-x/3)} = ${N(x)} m.`]),
  L("Mái che sân", "Mái thẳng tăng độ cao theo mỗi mét ngang. Đặt m là tỉ số độ tăng cao trên quãng ngang. Góc nghiêng α với phương ngang bằng bao nhiêu khi m thay đổi?", "Độ dốc m", "", ['1/√3','1','√3'], x => [['triangle',1,x==='1'?1:x==='√3'?Math.sqrt(3):1/Math.sqrt(3)],
    `Hình cắt mái có cạnh ngang 1 m, cạnh đứng ${x} m.`,
    `Độ dốc bằng cạnh đối chia cạnh kề nên tan α = ${x}.`,
    `Góc mái là góc nhọn. Trong khoảng này tan tăng nên chỉ có một nghiệm.`,
    `Lấy α = ${N(x==='1'?45:x==='√3'?60:30)}°. Đối chiếu bảng giá trị đặc biệt để thấy tan ${N(x==='1'?45:x==='√3'?60:30)}° = ${x}.`]),
  // sequences-intro
  L("Dải tam giác", "Dùng que gỗ đơn vị để ghép dải tam giác đều. Mỗi tam giác mới dùng chung đúng một cạnh với hình trước. Cần mấy que để làm dải đã chọn?", "Số tam giác", "hình", [3,5,8], x => [E(...seq(x+1,i=>[i,i%2*Math.sqrt(3),i+1,(1-i%2)*Math.sqrt(3)]),...seq(x,i=>[i,i%2*Math.sqrt(3),i+2,i%2*Math.sqrt(3)])),
    `Dải có ${N(x)} tam giác. Cạnh chung chỉ tính một lần.`,
    `Tam giác đầu dùng 3 que. Mỗi tam giác tiếp theo thêm 2 que.`,
    `Số que ở bước n là uₙ = 3 + 2(n − 1) = 2n + 1.`,
    `Lấy 2 × ${N(x)} + 1 = ${N(2*x+1)} que. Muốn kéo dài thêm một tam giác chỉ cần lấy thêm 2 que.`]),
  L("Bậc thang bằng gạch", "Xếp một mô hình thang đặc, dày đúng một viên. Cột đầu cao một viên, cột kế tiếp cao hơn một viên. Tới cột thứ n đã dùng tổng bao nhiêu viên?", "Số bậc", "", [3,4,5], x => [B(seq(x,i=>i+1),...seq(x,i=>'C'+(i+1))),
    `Mỗi cột trên hình là một bậc. Cột cuối cao ${N(x)} viên.`,
    `Tổng cần tính là 1 + 2 + … + ${N(x)}. Ghép thêm một thang giống hệt đã quay nửa vòng.`,
    `Hai thang ghép thành hình chữ nhật rộng ${N(x)} viên, cao ${N(x+1)} viên. Có ${N(x)} × ${N(x+1)} = ${N(x*(x+1))} viên.`,
    `Một thang dùng ${N(x*(x+1))} : 2 = ${N(x*(x+1)/2)} viên. Tổng quát uₙ = n(n + 1)/2.`]),
  // arithmetic-progressions
  L("Thử thách chạy ảo", "Trong trò chơi, nhân vật chạy 1 km ngày đầu. Mỗi ngày sau chạy xa hơn hôm trước một lượng cố định. Tổng quãng đường sau 7 ngày là bao nhiêu?", "Mức tăng", "km", [0.5,1,1.5], x => [['plot',seq(7,i=>[i+1,1+x*i])],
    `Mỗi điểm biểu thị số km trong một ngày. Mức tăng giữa hai ngày là ${N(x)} km.`,
    `Bảy số tạo thành cấp số cộng có số đầu 1 và công sai ${N(x)}. Từ ngày thứ nhất tới ngày thứ bảy có 6 lần tăng.`,
    `Ngày cuối chạy 1 + 6 × ${N(x)} = ${N(1+6*x)} km. Trung bình mỗi ngày bằng trung bình hai đầu, là ${N(1+3*x)} km.`,
    `Tổng quãng đường 7 × ${N(1+3*x)} = ${N(7*(1+3*x))} km. Ghép ngày đầu với ngày cuối để kiểm tra quy luật.`]),
  L("Mười thanh ngang", "Một đạo cụ hình thang có 10 thanh ngang. Thanh dưới cùng dài 60 cm. Mỗi thanh phía trên ngắn hơn thanh ngay dưới một lượng cố định. Cần bao nhiêu cm tre nếu bỏ qua hao hụt?", "Mức giảm", "cm", [2,3,4], x => [svg(seq(10,i=>line(160-(60-i*x)*2,154-14*i,160+(60-i*x)*2,154-14*i,aqua,6))),
    `Mười thanh xếp từ dưới lên, mỗi thanh giảm ${N(x)} cm.`,
    `Dãy chiều dài là cấp số cộng có công sai −${N(x)}. Tới thanh thứ mười đã giảm 9 lần.`,
    `Thanh cuối dài 60 − 9 × ${N(x)} = ${N(60-9*x)} cm. Ghép đầu với cuối được 5 cặp cùng tổng ${N(120-9*x)} cm.`,
    `Cắt tổng cộng 5 × ${N(120-9*x)} = ${N(5*(120-9*x))} cm tre. Kiểm tra thanh ngắn nhất vẫn dài dương.`]),
  // geometric-progressions
  L("Gấp giấy mô phỏng", "Tờ giấy dày 0,1 mm. Trong mô hình lý tưởng, mỗi lần gấp đôi thì bề dày tăng gấp hai và không có khe hở. Sau các lần gấp, chồng dày bao nhiêu?", "Lần gấp", "lần", [4,6,8], x => [['plot',seq(x+1,i=>[i,Number((.1*2**i).toFixed(2))])],
    `Điểm đầu tại lần 0. Điểm cuối là sau ${N(x)} lần gấp.`,
    `Mỗi bước nhân 2 nên các độ dày lập cấp số nhân, bắt đầu với 0,1 mm.`,
    `Sau ${N(x)} lần có 2^${N(x)} = ${N(2**x)} lớp. Độ dày bằng 0,1 × ${N(2**x)} mm.`,
    `Chồng dày ${N(.1*2**x)} mm theo mô hình. Thực tế các nếp gấp có thể tạo khe hở.`]),
  L("Điểm thưởng tích lũy", "Trong trò chơi, tài khoản ban đầu có 1 000 000 điểm. Cuối mỗi mùa được cộng một tỉ lệ trên số điểm hiện có. Không tiêu điểm. Hết ba mùa có bao nhiêu điểm?", "Tỉ lệ mỗi mùa", "%", [4,6,8], x => [B(seq(4,i=>Math.round(1e6*(1+x/100)**i)),'Đầu','Mùa 1','Mùa 2','Mùa 3'),
    `Mỗi mùa số điểm tăng ${N(x)}% so với đầu mùa đó.`,
    `Giữ 100% và cộng ${N(x)}%, tức nhân mỗi mùa với ${N(1+x/100)}. Đây là công bội.`,
    `Sau ba mùa, số điểm là 1 000 000 × (${N(1+x/100)})³ = ${N(1e6*(1+x/100)**3)}.`,
    `Tổng tăng ${N(1e6*(1+x/100)**3-1e6)} điểm. Mỗi mùa tính thưởng trên cả phần đã cộng mùa trước.`]),
  // grouped-data
  L("Cân cặp sách", "Dữ liệu mô phỏng 40 cặp sách. Sáu khoảng rộng 1 kg từ 1 đến dưới 7 kg có tần số 2, 6, 12, 10, 7, 3. Gộp lại theo độ rộng đã chọn, nhóm đầu chiếm bao nhiêu?", "Độ rộng nhóm", "kg", [1,2,3], x => [hist([2,6,12,10,7,3],x,1),
    `Mỗi cột ứng với một khoảng rộng ${N(x)} kg. Tính đầu trái, loại đầu phải.`,
    `Khoảng đầu là từ 1 đến dưới ${N(1+x)} kg. Gộp ${N(x)} khoảng nhỏ đầu tiên.`,
    `Tần số đầu bằng ${[2,6,12].slice(0,x).join(' + ')} = ${N([2,8,20][x-1])}. Chia cho 40 để tìm tỉ lệ.`,
    `Nhóm đầu chiếm ${N([2,8,20][x-1]/40*100)}%. Tổng tần số các cột vẫn là 40 dù đổi độ rộng.`]),
  L("Thời gian chạy 50 m", "Trong mô phỏng 50 lượt chạy, sáu khoảng rộng một giây từ 7 đến dưới 13 giây có tần số 4, 9, 15, 12, 7, 3. Khi ghép nhóm, cột cuối có bao nhiêu lượt?", "Độ rộng nhóm", "giây", [1,2,3], x => [hist([4,9,15,12,7,3],x,7),
    `Khoảng cuối rộng ${N(x)} giây và dừng trước 13 giây.`,
    `Cột cuối gồm thời gian từ ${N(13-x)} giây đến dưới 13 giây. Lấy ${N(x)} tần số cuối.`,
    `Cộng các số tương ứng được ${[12,7,3].slice(-x).join(' + ')} = ${N([3,10,22][x-1])} lượt.`,
    `Ghi ${N([3,10,22][x-1])} lượt, chiếm ${N([3,10,22][x-1]*2)}% số lần chạy. Chú thích rõ đầu mút để tránh đếm trùng.`]),
  // grouped-central-tendency
  L("Cây con trong vườn", "Có 20 cây cao từ 10 đến dưới 40 cm, chia ba khoảng rộng 10 cm. Nhóm thấp có 4 cây. Khi thay số cây nhóm cao, nhóm giữa nhận số còn lại. Ước lượng chiều cao trung bình.", "Nhóm cao", "cây", [2,6,10], x => [B([4,16-x,x],'10–20','20–30','30–40'),
    `Từ thấp đến cao, số cây là 4, ${N(16-x)} và ${N(x)}. Mỗi khoảng tính đầu trái, bỏ đầu phải.`,
    `Dùng trung điểm 15, 25, 35 cm đại diện cho cây trong mỗi nhóm.`,
    `Tổng chiều cao ước lượng là 15 × 4 + 25 × ${N(16-x)} + 35 × ${N(x)} = ${N(460+10*x)} cm.`,
    `Chia cho 20, trung bình khoảng ${N(23+.5*x)} cm. Có thêm cây ở nhóm cao thì con số này tăng.`]),
  L("Số trang sách mỗi tuần", "Trong 20 bạn, có 6 bạn đọc dưới 20 trang. Các bạn còn lại thuộc nhóm từ 20 đến dưới 40 hoặc từ 40 đến dưới 60 trang. Đổi số bạn nhóm cuối, ước lượng trung bình thế nào?", "Nhóm cuối", "bạn", [2,6,10], x => [B([6,14-x,x],'0–20','20–40','40–60'),
    `Ba nhóm có 6, ${N(14-x)}, ${N(x)} bạn. Mỗi nhãn tính đầu trái, bỏ đầu phải.`,
    `Lấy trung điểm 10, 30, 50 trang. Không thể cộng ba trung điểm rồi chia 3 vì số bạn khác nhau.`,
    `Tính tổng có trọng số 6 × 10 + ${N(14-x)} × 30 + ${N(x)} × 50 = ${N(480+20*x)}.`,
    `Chia cho 20 bạn được khoảng ${N(24+x)} trang mỗi tuần. Đây là ước lượng vì chưa có số trang riêng từng bạn.`]),
  // lines-planes-space
  L("Chân bàn mô hình", "Trên sàn phẳng, ba chân bàn không thẳng hàng vừa chạm sàn. Chân cuối cao hơn sàn một khoảng đã chọn. Bốn điểm cuối chân có đồng phẳng không?", "Khoảng hở", "cm", [0,1,2], x => [svg(floorPlane(152),floorPlane(68),line(48,68,48,152),line(102,38,102,122),line(268,38,268,122),line(214,68,214,152-x*10,navy,4),dot(214,152-x*10),txt(260,162,x+' cm',gold)),
    `Ba chân chạm mặt màu xanh. Khoảng hở ở chân có chấm cam là ${N(x)} cm.`,
    `Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng. Đó là mặt sàn trong mô hình này.`,
    `Điểm cuối chân thứ tư cách mặt phẳng đó ${N(x)} cm. Nó thuộc mặt phẳng khi khoảng cách bằng 0.`,
    `${x?'Bốn đầu chân chưa đồng phẳng. Cần bù khoảng hở '+x+' cm ở chân này.':'Bốn đầu chân đồng phẳng. Không cần thêm miếng kê.'}`]),
  L("Bản lề hai tấm bìa", "Hai tấm bìa hình chữ nhật cùng gắn theo một cạnh bản lề dài 20 cm. Khi mở theo các góc khác nhau, giao tuyến của hai mặt phẳng chứa chúng thay đổi thế nào?", "Góc mở", "°", [30,60,90], x => [svg(path('M150 35L190 145L75 160L35 50Z',aqua,pale),path('M150 35L190 145l'+Nsvg(115*sin(x))+' '+Nsvg(-30*cos(x))+'L'+Nsvg(150+115*sin(x))+' '+Nsvg(35-30*cos(x))+'Z',navy,'#dde8fd'),line(150,35,190,145,gold,5),txt(150,24,'A'),txt(208,164,'B')),
    `Hình chiếu minh họa hai tấm mở ${N(x)}°. Đoạn cam là cạnh bản lề AB dài 20 cm.`,
    `A và B là hai điểm phân biệt thuộc cả hai mặt phẳng.`,
    `Vì 0° < ${N(x)}° < 180° nên hai mặt phẳng khác nhau. Chúng có chung đường thẳng qua A và B.`,
    `Giao tuyến vẫn là đường thẳng AB. Chỉ phần cạnh chung của hai tấm có độ dài hữu hạn 20 cm.`]),
  // parallel-lines-space
  L("Cạnh khung đèn lăng trụ", "Trên khung đèn lăng trụ, một mặt bên có cạnh đáy 6 cm, cạnh bên 8 cm. Khi đổi góc giữa hai cạnh, cặp cạnh đáy có còn song song không và diện tích mặt bên bằng bao nhiêu?", "Góc tại đáy", "°", [60,75,90], x => [E([0,0,6,0],[0,0,8*cos(x),8*sin(x)],[6,0,6+8*cos(x),8*sin(x)],[8*cos(x),8*sin(x),6+8*cos(x),8*sin(x)],[8*cos(x),8*sin(x),8*cos(x),0]),
    `Mặt bên được vẽ riêng với góc ${N(x)}°. Hai thanh dài 6 cm là hai cạnh tương ứng của hai đáy.`,
    `Mặt bên lăng trụ là hình bình hành. Hai thanh ấy luôn song song vì là hai cạnh đối.`,
    `Khoảng cách giữa hai thanh là chiều cao 8 sin ${N(x)}° ≈ ${fmt(8*sin(x))} cm.`,
    `Diện tích cần phủ bằng 6 × 8 × sin ${N(x)}° ≈ ${fmt(48*sin(x))} cm². Chỉ ở góc vuông mới lấy 8 cm làm chiều cao.`]),
  L("Ba dây phơi", "Ba dây thẳng song song cùng nằm trong một mặt phẳng ngang. Dây giữa cách dây bên trái 30 cm và cách dây bên phải một khoảng em chọn. Hai dây ngoài cách nhau bao xa?", "Khoảng thứ hai", "cm", [30,40,50], x => [E([0,0,140,0],[0,30,140,30],[0,30+x,140,30+x],[70,0,70,30+x]),
    `Hình nhìn từ trên. Đường cắt vuông góc đo hai khoảng 30 cm và ${N(x)} cm.`,
    `Ba dây cùng phương. Một đường trong mặt phẳng vuông góc dây đầu thì cũng vuông góc hai dây kia.`,
    `Dây giữa nằm giữa hai dây ngoài nên cộng được hai khoảng cách. Ta có 30 + ${N(x)} = ${N(30+x)} cm.`,
    `Chừa bề ngang ${N(30+x)} cm từ dây ngoài này đến dây ngoài kia. Đo dọc một đường xiên sẽ cho số lớn hơn.`]),
  // line-plane-parallel
  L("Treo thanh đèn", "Trần nhà là mặt phẳng ngang. Thanh đèn thẳng treo bằng hai dây thẳng đứng bằng nhau. Khi thay độ dài cả hai dây, đường thẳng chứa đèn có song song với trần không?", "Chiều dài dây", "m", [0.5,1,1.5], x => [svg(floorPlane(50),line(92,41,92,41+65*x,navy,2,'4 4'),line(200,41,200,41+65*x,navy,2,'4 4'),line(92,41+65*x,200,41+65*x,gold,7),line(92,41,200,41,aqua,3)),
    `Thanh cam nằm dưới trần. Mỗi dây dài ${N(x)} m và vuông góc với trần.`,
    `Nối hai điểm treo trên trần. Cùng hai dây và thanh đèn, chúng tạo thành hình chữ nhật.`,
    `Thanh đèn song song với đoạn nối trên trần và nằm cách trần ${N(x)} m, lớn hơn 0.`,
    `Đường thẳng chứa thanh đèn song song với trần. Đo tại giữa thanh cũng được ${N(x)} m nếu thanh không võng.`]),
  L("Bóng thước trên bàn", "Một thước thẳng đặt song song với mặt bàn, cao hơn bàn 12 cm. Tia sáng chiếu thẳng đứng vuông góc mặt bàn. Khi đổi chiều dài thước, bóng hai đầu cách nhau bao xa?", "Thước dài", "cm", [20,30,40], x => [svg(floorPlane(152),line(160-2*x,52,160+2*x,52,gold,5),line(160-2*x,137,160+2*x,137,navy,5),[-1,1].map(i=>line(160+i*2*x,52,160+i*2*x,137,aqua,2,'4 4'))),
    `Thước cam dài ${N(x)} cm. Đường đứt nối mỗi đầu thước với bóng của nó.`,
    `Hai tia chiếu song song và vuông góc với bàn. Hai đoạn từ đầu thước đến bàn cùng dài 12 cm.`,
    `Hai đầu thước và hai đầu bóng tạo hình chữ nhật. Hai cạnh đối có cùng độ dài.`,
    `Bóng dài ${N(x)} cm. Nếu nghiêng thước khiến hai đầu cao khác nhau thì kết luận này không còn đúng.`]),
  // parallel-planes
  L("Cắt nến hình chóp", "Nến hình chóp có diện tích đáy 36 cm². Cắt song song với đáy, giữ phần trên có chiều cao bằng phần đã chọn của chiều cao ban đầu. Diện tích mặt cắt là bao nhiêu?", "Tỉ số chiều cao", "", ['1/3','1/2','2/3'], x => [extent(Number(x[0])/Number(x[2]),x),
    `Mặt cam song song với đáy. Tỉ số chiều cao của chóp nhỏ so với chóp ban đầu là ${x}.`,
    `Mặt phẳng song song với đáy cắt các cạnh bên theo cùng tỉ số. Mặt cắt đồng dạng với đáy.`,
    `Độ dài nhân với ${x}, nên diện tích nhân với (${x})².`,
    `Diện tích mặt cắt bằng 36 × (${x})² = ${N(36*(Number(x[0])/Number(x[2]))**2)} cm². Đây là diện tích cần phủ ở đầu nến sau khi cắt.`]),
  L("Thanh chống kệ", "Hai mặt kệ song song cách nhau 30 cm. Thanh chống nối chúng tạo góc đã chọn với mặt kệ dưới. Thanh phải dài bao nhiêu nếu bỏ qua mối nối?", "Góc nghiêng", "°", [30,45,60], x => [E([0,0,66,0],[0,30,66,30],[4,0,4+30*cos(x)/sin(x),30],[4,0,4,30]),
    `Mặt cắt đứng chứa thanh chống và đường vuông góc chung. Thanh nghiêng ${N(x)}° với kệ dưới.`,
    `Hai mặt song song nên đoạn vuông góc giữa chúng luôn dài 30 cm.`,
    `Trong tam giác vuông, gọi chiều dài thanh là L. Khi đó sin ${N(x)}° = 30/L.`,
    `Chọn L = 30/sin ${N(x)}° ≈ ${fmt(30/sin(x))} cm. Góc càng nhỏ thì thanh càng dài dù khoảng cách hai mặt kệ không đổi.`]),
  // parallel-projection
  L("Phác họa hộp dụng cụ", "Bản vẽ chiếu song song giữ nguyên mặt trước hộp 12 cm × 8 cm. Các cạnh đi vào sâu được vẽ nghiêng 45° với độ dài bằng nửa độ dài thật. Cần vẽ cạnh sâu dài bao nhiêu?", "Chiều sâu thật", "cm", [8,10,12], x => [svg([0,1].map(i=>path('M'+(58+i*x*3.5)+' '+(146-i*x*3.5)+'h120v-80h-120Z',navy)),[58,178].map(a=>[66,146].map(b=>line(a,b,a+x*3.5,b-x*3.5,gold,3)))),
    `Nét cam chỉ hướng chiều sâu ${N(x)} cm. Bốn nét song song và dài bằng nhau trên hình.`,
    `Quy ước của bản vẽ là rút một nửa theo hướng sâu. Đây là quy ước riêng của hình này.`,
    `Độ dài cần vẽ là ${N(x)} × 1/2 = ${N(x/2)} cm.`,
    `Kẻ bốn đoạn dài ${N(x/2)} cm nghiêng cùng hướng 45°. Ghi kích thước thật ${N(x)} cm để người đọc biết chiều sâu.`]),
  L("Bóng tấm biển", "Tấm biển phẳng diện tích 100 cm² nghiêng góc θ so với sàn ngang. Các tia sáng thẳng đứng song song. Biết diện tích bóng bằng diện tích biển nhân cos θ, bóng rộng bao nhiêu?", "Góc nghiêng", "°", [30,45,60], x => [svg(floorPlane(158),path('M75 147L'+(75+130*cos(x))+' 147l28 -14h'+(-130*cos(x))+'Z',aqua,pale),line(75,147,75+130*cos(x),147-130*sin(x),gold,5),line(75+130*cos(x),147-130*sin(x),75+130*cos(x),147,navy,2,'5 3')),
    `Hình minh họa cạnh nghiêng ${N(x)}° màu cam và bóng trên sàn. Nét đứt chỉ hướng chiếu.`,
    `Chiều dọc theo giao tuyến giữ nguyên. Chiều vuông góc với giao tuyến co theo hệ số cos ${N(x)}°.`,
    `Dùng S′ = 100 × cos ${N(x)}°. Hệ số cos xấp xỉ ${fmt(cos(x),4)}.`,
    `Bóng chiếm khoảng ${fmt(100*cos(x))} cm². Tăng góc làm hình chiếu hẹp đi.`]),
  // sequence-limits
  L("Bình đầy dần", "Sau mỗi lượt bơm, phần trống của bình 10 lít còn lại đúng tỉ lệ q của phần trống trước đó. Ban đầu bình rỗng. Sau nhiều lượt, lượng nước tiến tới đâu?", "Tỉ lệ trống q", "", ['1/2','1/3','1/4'], x => [['plot',seq(8,i=>[i,Number((10*(1-(1/Number(x[2]))**i)).toFixed(5))])],
    `Điểm ở lượt 0 là bình rỗng. Tỉ lệ phần trống giữ lại mỗi lượt là ${x}.`,
    `Sau n lượt, phần trống còn 10 × (${x})ⁿ lít. Vậy nước trong bình là 10[1 − (${x})ⁿ].`,
    `Vì 0 < ${x} < 1 nên (${x})ⁿ tiến tới 0 khi n tăng không giới hạn.`,
    `Lượng nước tiến tới 10 lít. Sau 3 lượt mới có khoảng ${fmt(10*(1-(1/Number(x[2]))**3))} lít. Mô hình luôn chừa một phần trống sau hữu hạn lượt.`]),
  L("Tốc độ tải trung bình", "Trong giây đầu, ứng dụng nhận thêm một lượng dữ liệu thưởng ngoài tốc độ đều 8 MB/s. Từ giây thứ hai chỉ còn tốc độ đều. Tốc độ trung bình qua n giây tiến tới bao nhiêu?", "Dữ liệu thêm", "MB", [4,10,20], x => [['plot',seq(10,i=>[i+1,Number((8+x/(i+1)).toFixed(3))])],
    `Biểu đồ bắt đầu ở giây 1. Khoản thêm ${N(x)} MB chỉ tính một lần.`,
    `Sau n giây đã tải 8n + ${N(x)} MB. Chia cho n để tính trung bình.`,
    `Tốc độ trung bình là 8 + ${N(x)}/n MB/s. Sau 10 giây, con số này là ${N(8+x/10)} MB/s.`,
    `Khi n tăng mãi, ${N(x)}/n tiến tới 0. Tốc độ trung bình tiến tới 8 MB/s dù ban đầu cao hơn.`]),
  // function-limits
  L("Sàn vuông nới cạnh", "Sàn hình vuông có cạnh a mét. Đổi cạnh thành x gần a. Mỗi mét tăng chiều dài cạnh làm diện tích tăng trung bình (x² − a²)/(x − a). Tỉ số này tiến tới đâu khi x tiến tới a?", "Cạnh ban đầu", "m", [2,3,4], x => [svg(path('M86 155H228V13H86Z',gold,'#ffe4bf'),path('M86 155h'+x*25+'v-'+x*25+'h-'+x*25+'Z',aqua,pale),txt(154,172,'a = '+x+' m')),
    `Ô nhỏ là sàn cũ cạnh ${N(x)} m. Dải ngoài minh họa phần thêm khi x lớn hơn ${N(x)}, hình không theo tỉ lệ.`,
    `Không thay x = ${N(x)} ngay vì mẫu sẽ bằng 0. Với x khác ${N(x)}, tách x² − ${N(x)}² thành (x − ${N(x)})(x + ${N(x)}).`,
    `Rút gọn được x + ${N(x)}. Khi x tiến tới ${N(x)}, tổng này tiến tới ${N(x)} + ${N(x)} = ${N(2*x)}.`,
    `Tỉ số giới hạn là ${N(2*x)} m² trên mỗi mét tăng cạnh. Nếu tăng 0,01 m, diện tích tăng gần ${N(.02*x)} m².`]),
  L("Cung tròn và dây", "Uốn một thanh mảnh thành cung của đường tròn bán kính 1 m. Góc ở tâm x tính bằng radian. Tỉ số chiều dài dây nối hai đầu trên chiều dài cung tiến tới đâu khi góc nhỏ dần?", "Góc x", "rad", [0.5,0.2,0.1], x => [svg(path('M80 145L260 145A180 180 0 0 0 '+Nsvg(80+180*Math.cos(x))+' '+Nsvg(145-180*Math.sin(x))+'Z',aqua),line(260,145,80+180*Math.cos(x),145-180*Math.sin(x),gold,4),txt(125,65,N(x)+' rad')),
    `Dây thẳng màu cam nối hai đầu cung ứng với ${N(x)} radian. Hình chỉ minh họa sự khác biệt.`,
    `Độ dài cung là x mét, còn dây là 2 sin(x/2) mét. Tỉ số bằng sin(x/2)/(x/2).`,
    `Với x = ${N(x)}, bấm máy ở chế độ radian được tỉ số xấp xỉ ${fmt(2*Math.sin(x/2)/x,6)}.`,
    `Khi x tiến về 0, dùng giới hạn sin u/u tiến tới 1. Vì thế với cung rất ngắn, độ dài dây gần bằng độ dài cung.`]),
  // continuity
  L("Nối đường trượt", "Mô hình mặt cắt có y = x² đến điểm nối x = a, kể cả điểm đó. Sau điểm nối, y = mx. Cần chọn m bằng bao nhiêu để đường trượt không bị đứt tại a?", "Điểm nối a", "", [1,2,3], x => [plot(36,t=>[6*t,6*t<=x?(6*t)**2:x*6*t]),
    `Hình cho thấy hai phần sau khi nối liên tục tại x = ${N(x)}.`,
    `Từ bên trái, độ cao tiến tới ${N(x)}² = ${N(x*x)}, cũng là giá trị tại điểm nối.`,
    `Từ bên phải, giới hạn là ${N(x)}m. Muốn liên tục phải có ${N(x)}m = ${N(x*x)}.`,
    `Chọn m = ${N(x*x)} : ${N(x)} = ${N(x)}. Hai phần khớp độ cao. Muốn kiểm tra có gãy góc hay không cần xét thêm độ dốc.`]),
  L("Phí gửi hàng mô phỏng", "Gói hàng nặng tới 2 kg, kể cả đúng 2 kg, chịu phí 20 nghìn đồng. Vượt 2 kg thì cộng ngay một khoản cố định. Hàm phí có liên tục tại 2 kg không?", "Khoản cộng", "nghìn", [0,5,10], x => [svg(axes(),line(40,96,160,96,aqua,4),line(160,96-5*x,280,96-5*x,gold,4),x?dot(160,96-5*x,5,'white',gold):'',dot(160,96,4,aqua,aqua),txt(160,165,'2 kg'),txt(88,82,'20'),txt(242,82-5*x,N(20+x))),
    `Điểm đặc là phí tại 2 kg. Phần cam dành cho gói trên 2 kg, cộng thêm ${N(x)} nghìn đồng.`,
    `Tại 2 kg và khi tiến tới từ trái, mức phí là 20 nghìn đồng.`,
    `Từ phải, phí tiến tới 20 + ${N(x)} = ${N(20+x)} nghìn đồng. So hai giới hạn với giá trị tại điểm.`,
    `${x===0?'Phí liên tục vì cả ba giá trị đều bằng 20.':'Phí gián đoạn. Chỉ cần vượt mốc một lượng rất nhỏ thì phí tăng ngay '+x+' nghìn đồng.'}`]),
];
module.exports = index => cases.slice(index*2,index*2+2);
