'use strict';
// Each line describes one source paper. The two columns are choice and written tasks.
const plans = [
  'digit add sub ratio percent tri|calc interest find quick',
  'write mixed gap area|calc quick stock rect compare',
  'frac max div area|sort find reverse cut compare',
  'length write frac price|calc sort cut reverse',
  'digit shift ratio max|mental calc tile cut',
  'digit frac write area|units sumPct stock cut fish',
  'frac write ratio area|calc check percentW rect',
  'frac write ratio tri|compare sort units reverse cut',
  'write digit mixed percent|compare find cut harvest',
  'digit max bound gap|convert compare wage height',
  'expand close ha mixed|buy find travel triW quick',
  'write square percent equation|find convert height class quick',
  'length shift ratio|calc expr rect pair',
  'digit write gap ratio fuel equation|calc units find harvest pair',
  'digit max area add|sort rect calc interest quick',
  'mixed ratio bound div|units check workers harvest salt',
  'digit max gap mixed|calc find stock height',
  'mixed|units calc class cut quick',
  'write add|percentW expr cut trees',
  'digit mixed ratio area|calc harvest equal tank'
];
const documents = {}, questions = [], seen = new Set();
const fmt = n => String(+n.toFixed(6)).replace('.', ',');
const pad = n => String(n).padStart(2,'0');
const digits = 'abcdefghijklmnopqrstuvwxyz';
function make(key, seed) {
  function pick(lo,hi) {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    return lo + Math.floor(seed / 4294967296 * (hi-lo+1));
  }
  const a=pick(12,89), b=pick(2,9), c=pick(11,49), d=pick(1,9), p=pick(2,17)*5;
  const x=a+b/10+d/100, y=c/10+b/100, z=a*d/10;
  const [X,Y,Z]=[x,y,z].map(fmt);
  const dec='introducing-decimals', geo='review-geometry-measures', pct='percentage-of-an-amount';
  const tri='area-of-a-triangle', ops='g5-review-decimals-percent';
  const task=(lesson,skill,prompt,answer,solution,level='VD') =>
    ({lesson:'g5/'+lesson,skill,prompt,answer:String(answer),solution,levels:[level]});
  function choice(lesson,skill,prompt,n,solution,unit='',values=[n,n*10,n/10,n*100],level='TH') {
    const opts=values.map(v=>fmt(v)+unit);
    const right=opts[0];
    if(new Set(opts).size!==4) return null;
    for(let i=3;i>0;i--) {
      const j=pick(0,i);
      [opts[i],opts[j]]=[opts[j],opts[i]];
    }
    return {...task(lesson,skill,prompt,'ABCD'[opts.indexOf(right)],solution,level),options:opts};
  }
  const m=20*c, r=m*p/100, base=2*b+10, h=c/2, S=base*h/2;
  const w=pick(4,15), l=w+d, A=w*l, price=500*pick(5,25);
  switch(key) {
    case 'digit': {
      const i=pick(1,3), t=fmt(a+b/10+d/100+pick(1,9)/1000);
      const k=+t.split(',')[1][i-1];
      if(t.split(k).length!==2) return null;
      const pos=['','phần mười','phần trăm','phần nghìn'][i];
      return choice(dec,'Giá trị theo hàng',`Trong số ${t}, chữ số ${k} có giá trị bao nhiêu?`,k/10**i,`Chữ số ${k} ở hàng ${pos} nên có giá trị ${fmt(k/10**i)}.`,'',[k/10**i,...[k,k/10,k/100,k/1000].filter(v=>v!==k/10**i)],'NB');
    }
    case 'write': return choice(dec,'Viết số thập phân',`Số gồm ${a} đơn vị và ${b} phần nghìn được viết thế nào?`,a+b/1000,`Đặt hai chữ số 0 ở hàng phần mười và phần trăm, rồi viết ${b} ở hàng phần nghìn.`,'',[a+b/1000,a+b/100,a+b/10,a*10+b/1000],'NB');
    case 'mixed': return choice('mixed-numbers','Đổi hỗn số',`Tổng của ${a} và phân số ${c}/100 bằng bao nhiêu?`,a+c/100,`Ta có ${c}/100 = ${fmt(c/100)}. Cộng với ${a} được ${fmt(a+c/100)}.`,'',[a+c/100,a+c/10,a+c/1000,(a+c)/100]);
    case 'frac': return choice('decimal-fractions','Phân số thập phân',`Viết phân số ${10*a+b}/1000 dưới dạng số thập phân.`,(10*a+b)/1000,`Mẫu số là 1000 nên viết ba chữ số sau dấu phẩy. Kết quả là ${fmt((10*a+b)/1000)}.`);
    case 'expand': return choice(dec,'Cấu tạo số',`Tính tổng ${a} + ${b}/10 + ${d}/100.`,x,`Phần thập phân là ${fmt(b/10)} + ${fmt(d/100)} = ${fmt(x-a)}.`,'',[x,a+b/100+d/1000,a+b+d/10,a+d/10+b/100]);
    case 'gap': return choice(dec,'So sánh số',`Điền chữ số nào vào ô vuông để ${a},${b-1}9 < ${a},□4 < ${a},${b}5?`,b,`Hàng phần mười phải lớn hơn ${b-1} và không vượt quá ${b}. Thử ${b} được ${a},${b}4, thỏa mãn cả hai điều kiện.`,'',[b,b-1,b-2,(b+1)%10]);
    case 'max': return choice(dec,'Số lớn nhất',`Trong bốn số có phần nguyên là ${a} dưới đây, số nào lớn nhất?`,x,`Các số có cùng phần nguyên. So sánh lần lượt hàng phần mười rồi hàng phần trăm, ta được số lớn nhất là ${X}.`,'',[x,x-.01,a+b/100,a+(b-1)/10+d/100]);
    case 'bound': return choice(dec,'Phần nguyên',`Số tự nhiên lớn nhất bé hơn ${X} là số nào?`,a,`Vì ${a} < ${X} < ${a+1} nên chọn ${a}.`,'',[a,a-1,a+1,a+2]);
    case 'shift': return choice('decimals-by-powers-of-ten','Dịch dấu phẩy',`Dịch dấu phẩy của ${X} sang trái một hàng được số nào?`,x/10,`Chia số ban đầu cho 10 được ${fmt(x/10)}.`);
    case 'add': case 'sub': {
      const plus=key==='add', n=plus?x+y:x-y, op=plus?'+':'−';
      return choice(plus?'adding-decimals':'subtracting-decimals','Tính với số thập phân',`Tính ${X} ${op} ${Y}.`,n,`Đặt thẳng cột các chữ số cùng hàng. Tính ${Math.round(x*100)} ${op} ${Math.round(y*100)} = ${Math.round(n*100)} rồi chia cho 100 được ${fmt(n)}.`,'',[n,n+.1,n-.01,n*10]);
    }
    case 'div': return choice('dividing-decimals','Chia số thập phân',`Tính ${fmt(x*b/10)} : ${fmt(b/10)}.`,x,`Nhân cả số bị chia và số chia với 10, ta có ${fmt(x*b)} : ${b} = ${X}.`);
    case 'ratio': return choice('one-number-as-percentage','Tỉ số phần trăm',`Tỉ số phần trăm của ${r} và ${m} bằng bao nhiêu?`,p,`Lấy ${r} : ${m} = ${fmt(p/100)} = ${p}%.`,'%');
    case 'percent': return choice(pct,'Tính phần trăm',`Kho có ${m} kg gạo. Đã bán ${p}% số gạo. Đã bán bao nhiêu ki-lô-gam?`,r,`Số gạo đã bán là ${m} × ${p} : 100 = ${r} (kg).`,' kg',[r,m-r,m+r,r/10]);
    case 'tri': return choice(tri,'Diện tích tam giác',`Tam giác có đáy ${base} cm và chiều cao tương ứng ${fmt(h)} cm. Diện tích bằng bao nhiêu?`,S,`Lấy tích đáy và chiều cao chia cho 2, được ${base} × ${fmt(h)} : 2 = ${fmt(S)} (cm²).`,' cm²',[S,S*2,S/2,base+h]);
    case 'area': return choice('measures-as-decimals','Đổi đơn vị diện tích',`${a} m² ${c} dm² bằng bao nhiêu mét vuông?`,a+c/100,`Mỗi mét vuông có 100 dm² nên ${c} dm² = ${fmt(c/100)} m². Cộng thêm ${a} m².`,' m²',[a+c/100,a+c/10,a+c/1000,a*100+c]);
    case 'length': return choice('measures-as-decimals','Đổi độ dài',`${a} km ${c} m bằng bao nhiêu ki-lô-mét?`,a+c/1000,`Vì 1 km = 1000 m nên ${c} m = ${fmt(c/1000)} km. Cộng thêm ${a} km.`,' km',[a+c/1000,a+c/100,a+c/10,a*1000+c]);
    case 'ha': return choice('square-kilometres-hectares','Héc-ta',`${Y} km² bằng bao nhiêu héc-ta?`,y*100,`Mỗi ki-lô-mét vuông bằng 100 ha nên lấy ${Y} × 100 = ${fmt(y*100)} (ha).`,' ha');
    case 'close': return choice('measures-as-decimals','So sánh khối lượng',`Khối lượng nào gần ${a} kg nhất?`,a*1000-b,`Đổi ${a} kg thành ${a*1000} g. Số đo gần nhất chỉ lệch ${b} g.`,' g',[a*1000-b,a*1000+c,a*1000-2*b,a*1000+3*b]);
    case 'price': return choice('dividing-decimals','Rút về đơn vị',`${b} quyển vở cùng loại giá ${b*price} đồng. Mua ${b+3} quyển cần bao nhiêu tiền?`,(b+3)*price,`Một quyển giá ${b*price} : ${b} = ${price} (đồng). Mua ${b+3} quyển hết ${price} × ${b+3} = ${price*(b+3)} (đồng).`,' đồng',[(b+3)*price,price,b*price,(b+2)*price]);
    case 'square': return choice(geo,'Chu vi hình vuông',`Sân hình vuông rộng ${a*a} m². Chu vi sân bằng bao nhiêu?`,4*a,`Vì ${a} × ${a} = ${a*a} nên cạnh sân dài ${a} m. Chu vi là ${a} × 4 = ${4*a} (m).`,' m',[4*a,2*a,a,a*a]);
    case 'equation': return choice('dividing-decimals','Tìm thừa số',`Tìm x biết x × ${b} + ${Y} = ${fmt(x*b+y)}.`,x,`Trừ ${Y} ở cả hai vế được x × ${b} = ${fmt(x*b)}. Chia cho ${b} được x = ${X}.`,'',[x,x*b,x+.1,x/10]);
    case 'fuel': return choice('multiplying-decimals','Tiêu hao nhiên liệu',`Xe dùng ${fmt(w+.5)} lít xăng cho mỗi 100 km. Đi ${b*50} km với mức tiêu hao đó cần bao nhiêu lít?`,(w+.5)*b/2,`Quãng đường gấp ${fmt(b/2)} lần 100 km. Lượng xăng là ${fmt(w+.5)} × ${fmt(b/2)} = ${fmt((w+.5)*b/2)} (lít).`,' lít');
    case 'calc': return task(ops,'Đặt tính',`Đặt tính rồi tính. a) ${X} + ${Y}    b) ${X} − ${Y}    c) ${Y} × ${fmt(b/10)}    d) ${fmt(x*d/10)} : ${fmt(d/10)}.`,`a) ${fmt(x+y)} · b) ${fmt(x-y)} · c) ${fmt(y*b/10)} · d) ${X}`,`Thẳng cột dấu phẩy khi cộng, trừ. Tính theo phần trăm đơn vị, ta có ${Math.round(x*100)} + ${Math.round(y*100)} = ${Math.round((x+y)*100)} và ${Math.round(x*100)} − ${Math.round(y*100)} = ${Math.round((x-y)*100)}. Ở c), lấy ${Math.round(y*100)} × ${b} rồi chia cho 1000. Ở d), chuyển thành ${fmt(x*d)} : ${d} = ${X}.`,'TH');
    case 'find': return task(ops,'Tìm số chưa biết',`Tìm x trong từng phép tính. a) x − ${Y} = ${X}    b) ${b} × x + ${X} = ${fmt(b*y+x)}.`,`a) ${fmt(x+y)} · b) ${Y}`,`a) Số bị trừ là ${X} + ${Y} = ${fmt(x+y)}. b) Tích bằng ${fmt(b*y+x)} − ${X} = ${fmt(b*y)} nên x = ${fmt(b*y)} : ${b} = ${Y}.`,'TH');
    case 'quick': return task('multiplying-decimals','Tính thuận tiện',`Tính bằng cách thuận tiện và giải thích cách nhóm. ${X} × ${c} + ${X} × ${100-c} − ${X} × ${b}.`,fmt(x*(100-b)),`Đặt thừa số chung ${X} ra ngoài. Ta có ${X} × (${c} + ${100-c} − ${b}) = ${X} × ${100-b} = ${fmt(x*(100-b))}.`);
    case 'compare': return task(dec,'So sánh số thập phân',`Không thực hiện phép nhân, hãy so sánh ${X} × ${fmt(c/100)} với ${X}. Giải thích.`,`${X} × ${fmt(c/100)} < ${X}`,`Thừa số ${fmt(c/100)} nhỏ hơn 1 và lớn hơn 0. Lấy ${c} phần trăm của một số dương được số nhỏ hơn số ban đầu.`);
    case 'sort': return task(dec,'Sắp xếp số',`Xếp các số sau theo thứ tự tăng dần. ${X} · ${a},0${b} · ${a},${b}0${d} · ${a},${b}.`,`${a},0${b} < ${a},${b} < ${a},${b}0${d} < ${X}`,`Viết phần thập phân với ba chữ số. Các nhóm chữ số theo thứ tự tăng dần là 0${b}0, ${b}00, ${b}0${d} và ${b}${d}0.`,'TH');
    case 'units': return task('measures-as-decimals','Đổi số đo',`Đổi ${a} kg ${c} g ra ki-lô-gam, ${w} m² ${a} dm² ra mét vuông và ${m} ha ra ki-lô-mét vuông.`,`${fmt(a+c/1000)} kg · ${fmt(w+a/100)} m² · ${fmt(m/100)} km²`,`Chia ${c} cho 1000 rồi cộng ${a}. Chia ${a} cho 100 rồi cộng ${w}. Cuối cùng, vì 1 km² = 100 ha nên chia ${m} cho 100.`,'TH');
    case 'mental': return task('decimals-by-powers-of-ten','Tính nhẩm',`Tính nhẩm ${X} × 100 và ${Y} : 0,01. Nêu cách làm.`,`${fmt(x*100)} và ${fmt(y*100)}`,`Chia cho 0,01 cũng là nhân với 100. Cả hai trường hợp đều dịch dấu phẩy sang phải hai hàng.`,'TH');
    case 'check': return task(ops,'Kiểm tra phép tính',`Bạn An viết ${X} × 0,1 = ${fmt(x*10)} và ${Y} : 0,01 = ${fmt(y*100)}. Phép tính nào sai? Hãy sửa lại.`,`Phép thứ nhất sai. ${X} × 0,1 = ${fmt(x/10)}.`,`Nhân với 0,1 là chia cho 10, phải dịch dấu phẩy sang trái một hàng. Chia cho 0,01 là nhân với 100 nên phép thứ hai đúng.`,'TH');
    case 'expr': return task(ops,'Thứ tự tính',`Tính giá trị biểu thức (${X} − ${Y}) × ${b} + ${fmt(y*d)} : ${d}.`,fmt((x-y)*b+y),`Trong ngoặc được ${fmt(x-y)}. Tính nhân và chia trước khi cộng, được ${fmt((x-y)*b)} + ${Y} = ${fmt((x-y)*b+y)}.`,'TH');
    case 'convert': return task('ratios-and-percentages','Đổi phân số',`Viết ${c}/50 và ${a}/200 dưới dạng số thập phân rồi đổi ra tỉ số phần trăm.`,`${fmt(c/50)} = ${2*c}% và ${fmt(a/200)} = ${fmt(a/2)}%`,`Nhân cả tử và mẫu của phân số đầu với 2 được ${2*c}/100. Nhân cả tử và mẫu của phân số sau với 5 được ${5*a}/1000. Nhân mỗi số thập phân với 100 và viết thêm kí hiệu %.`,'TH');
    case 'percentW': return task('one-number-as-percentage','Tỉ lệ hoàn thành',`Thư viện cần dán nhãn ${m} cuốn sách, đã dán được ${r} cuốn. Tính tỉ số phần trăm số sách đã dán và số sách chưa dán so với kế hoạch.`,`${p}% và ${100-p}%`,`Đã dán ${r} : ${m} = ${fmt(p/100)} = ${p}%. Phần còn lại là 100% − ${p}% = ${100-p}%.`,'TH');
    case 'reverse': return task(pct,'Tìm số ban đầu',`Một cửa hàng bán ${p}% số vở thì còn ${m-r} quyển. Hỏi lúc đầu có bao nhiêu quyển và đã bán bao nhiêu quyển?`,`Có ${m} quyển, bán ${r} quyển.`,`Phần còn lại chiếm ${100-p}%. Ban đầu có ${m-r} : ${100-p} × 100 = ${m} (quyển). Đã bán ${m} − ${m-r} = ${r} (quyển).`);
    case 'sumPct': return task('ratios-and-percentages','Cộng trừ phần trăm',`Một tổ đã hoàn thành ${c}% kế hoạch vào thứ Hai và ${w}% kế hoạch vào thứ Ba. Hỏi còn bao nhiêu phần trăm kế hoạch?`,(100-c-w)+'%',`Hai ngày làm được ${c}% + ${w}% = ${c+w}%. Còn 100% − ${c+w}% = ${100-c-w}%.`,'TH');
    case 'stock': return task(pct,'Khối lượng còn lại',`Kho có ${m} kg gạo. Buổi sáng xuất ${p}% số gạo, buổi chiều xuất một nửa số còn lại. Cuối ngày kho còn bao nhiêu ki-lô-gam gạo?`,fmt((m-r)/2)+' kg',`Buổi sáng xuất ${m} × ${p} : 100 = ${r} (kg). Sau buổi chiều còn (${m} − ${r}) : 2 = ${fmt((m-r)/2)} (kg).`);
    case 'interest': return task(pct,'Tiền lãi',`Cô Mai gửi ${a} triệu đồng với lãi suất 0,${b}% mỗi tháng. Sau đúng một tháng, cô nhận cả vốn và lãi là bao nhiêu đồng?`,(a*1000000+a*b*1000)+' đồng',`Tiền lãi là ${a*1000000} × 0,${b} : 100 = ${a*b*1000} (đồng). Cộng với vốn được ${a*1000000+a*b*1000} đồng.`);
    case 'fish': return task('sum-and-ratio-problems','Tổng và tỉ số',`Một con cá nặng ${fmt(4*y)} kg. Đầu và đuôi nặng bằng nhau, thân nặng gấp đôi đầu. Tính khối lượng mỗi phần.`,`Đầu và đuôi mỗi phần ${Y} kg, thân ${fmt(2*y)} kg.`,`Tổng số phần là 1 + 1 + 2 = 4. Một phần nặng ${fmt(4*y)} : 4 = ${Y} (kg). Thân nặng ${Y} × 2 = ${fmt(2*y)} (kg).`);
    case 'pair': return task('sum-and-ratio-problems','Dịch dấu phẩy',`Tổng hai số là ${fmt(11*y)}. Dịch dấu phẩy của số bé sang phải một hàng thì được số lớn. Tìm hai số.`,`${Y} và ${fmt(10*y)}`,`Số lớn gấp 10 lần số bé. Số bé bằng ${fmt(11*y)} : (10 + 1) = ${Y}. Số lớn bằng ${Y} × 10 = ${fmt(10*y)}.`);
    case 'wage': return task('sum-and-ratio-problems','Chia tiền công',`Hai ngày làm việc, chú Nam nhận ${3*a*10000} đồng. Tiền công ngày thứ hai gấp đôi ngày đầu. Tính tiền công từng ngày.`,`${a*10000} đồng và ${2*a*10000} đồng`,`Ngày đầu nhận ${3*a*10000} : (1 + 2) = ${a*10000} (đồng). Ngày sau nhận ${a*10000} × 2 = ${2*a*10000} (đồng).`);
    case 'travel': return task(pct,'Quãng đường',`Một xe đi hết ${p}% tuyến đường dài ${m} km rồi đi thêm ${b} km đến trạm nghỉ. Xe còn phải đi bao nhiêu ki-lô-mét?`,(m-r-b)+' km',`Chặng đầu dài ${m} × ${p} : 100 = ${r} (km). Còn ${m} − ${r} − ${b} = ${m-r-b} (km).`);
    case 'buy': return task('dividing-decimals','Rút về đơn vị',`Mua ${b} bộ thước cùng loại hết ${b*price} đồng. Với ${price*w+500} đồng mua được nhiều nhất mấy bộ và còn thừa bao nhiêu tiền?`,`${w} bộ, thừa 500 đồng`,`Một bộ giá ${b*price} : ${b} = ${price} (đồng). Vì ${price*w+500} = ${price} × ${w} + 500 và 500 < ${price} nên chỉ mua được ${w} bộ.`);
    case 'workers': return task('review-natural-number-operations','Năng suất',`${2*b} người hoàn thành một công việc trong ${w} ngày. Nếu tăng thêm ${2*b} người ngay từ đầu thì cần mấy ngày? Biết mỗi người có năng suất như nhau và không đổi.`,fmt(w/2)+' ngày',`Số người gấp đôi nên thời gian giảm còn một nửa, bằng ${w} : 2 = ${fmt(w/2)} (ngày).`);
    case 'salt': return task(pct,'Pha loãng',`Có ${a*2} kg nước muối chứa 6% muối theo khối lượng. Phải thêm bao nhiêu ki-lô-gam nước tinh khiết để được dung dịch chứa 4% muối?`,a+' kg',`Khối lượng muối giữ nguyên là ${a*2} × 6 : 100 = ${fmt(a*.12)} (kg). Dung dịch mới nặng ${fmt(a*.12)} : 4 × 100 = ${a*3} (kg). Cần thêm ${a*3} − ${a*2} = ${a} (kg).`);
    case 'class': return task('one-number-as-percentage','Tỉ lệ học sinh',`Lớp 5A có 40 học sinh, gồm ${w+b+6} bạn nữ và các bạn nam. Hỏi học sinh nam chiếm bao nhiêu phần trăm cả lớp?`,fmt((34-w-b)*2.5)+'%',`Số bạn nam là 40 − ${w+b+6} = ${34-w-b}. Tỉ lệ là ${34-w-b} : 40 = ${fmt((34-w-b)/40)} = ${fmt((34-w-b)*2.5)}%.`);
    case 'rect': return task(geo,'Chu vi và diện tích',`Một khu vườn hình chữ nhật có chu vi ${2*(l+w)} m. Chiều dài hơn chiều rộng ${d} m. Tính diện tích khu vườn.`,A+' m²',`Nửa chu vi là ${l+w} m. Chiều rộng bằng (${l+w} − ${d}) : 2 = ${w} (m). Chiều dài là ${w+d} m. Diện tích bằng ${l} × ${w} = ${A} (m²).`);
    case 'tile': return task(geo,'Lát nền',`Lát kín nền phòng hình chữ nhật dài ${l} m, rộng ${w} m bằng gạch vuông cạnh 50 cm. Bỏ qua mạch vữa. Cần bao nhiêu viên gạch?`,A*4+' viên',`Nền hình chữ nhật có diện tích ${l} × ${w} = ${A} (m²). Cạnh viên gạch dài 0,5 m nên mỗi viên phủ 0,25 m². Cần ${A} : 0,25 = ${4*A} (viên).`);
    case 'cut': return task(tri,'Diện tích phần còn lại',`Tấm bìa hình chữ nhật ABCD có AB = ${l} cm và BC = ${w} cm. M là trung điểm AB. Cắt bỏ tam giác AMD. Tính diện tích phần bìa còn lại.`,fmt(.75*A)+' cm²',`AM = ${l} : 2 = ${fmt(l/2)} (cm). Vì AD vuông góc với AM nên tam giác AMD có diện tích ${fmt(l/2)} × ${w} : 2 = ${fmt(A/4)} (cm²). Còn lại ${A} − ${fmt(A/4)} = ${fmt(.75*A)} (cm²).`);
    case 'height': return task(tri,'Tìm chiều cao',`Một lá cờ hình tam giác có diện tích ${fmt(S)} cm², đáy ${base} cm. Tìm chiều cao ứng với đáy đó. Nếu giữ nguyên chiều cao và tăng đáy thêm 4 cm thì diện tích tăng bao nhiêu?`,`${fmt(h)} cm và ${fmt(2*h)} cm²`,`Chiều cao bằng ${fmt(S)} × 2 : ${base} = ${fmt(h)} (cm). Diện tích tăng 4 × ${fmt(h)} : 2 = ${fmt(2*h)} (cm²).`);
    case 'triW': return task(tri,'Đổi đơn vị và tính diện tích',`Một tam giác có đáy ${base} dm và chiều cao tương ứng ${c*5} cm. Tính diện tích theo đề-xi-mét vuông.`,fmt(S)+' dm²',`Đổi ${c*5} cm = ${fmt(h)} dm. Diện tích là ${base} × ${fmt(h)} : 2 = ${fmt(S)} (dm²).`);
    case 'harvest': return task(geo,'Diện tích và sản lượng',`Ruộng hình chữ nhật dài ${l*10} m, rộng ${w*10} m. Cứ 100 m² thu được ${c+30} kg thóc. Cả ruộng thu được bao nhiêu tấn thóc?`,fmt(A*(c+30)/1000)+' tấn',`Diện tích là ${l*10} × ${w*10} = ${A*100} (m²). Thu được ${A*100} : 100 × ${c+30} = ${A*(c+30)} (kg). Chia cho 1000 được ${fmt(A*(c+30)/1000)} tấn.`);
    case 'equal': return task(tri,'Hai hình cùng diện tích',`Một mảnh đất hình vuông có chu vi ${4*a} m. Mảnh đất hình tam giác có diện tích bằng mảnh đất đó và đáy dài ${2*a} m. Tìm chiều cao tương ứng.`,a+' m',`Cạnh hình vuông là ${4*a} : 4 = ${a} (m). Diện tích mỗi mảnh là ${a*a} m². Chiều cao cần tìm là ${a*a} × 2 : ${2*a} = ${a} (m).`);
    case 'trees': return task(geo,'Trồng cây quanh vườn',`Quanh khu vườn hình chữ nhật dài ${l*3} m, rộng ${w*3} m, người ta trồng cây cách đều 3 m, mỗi góc đều có cây. Cần bao nhiêu cây?`,2*(w+l)+' cây',`Chu vi là (${l*3} + ${w*3}) × 2 = ${6*(l+w)} (m). Trên đường khép kín số cây bằng số khoảng, nên cần ${6*(l+w)} : 3 = ${2*(w+l)} (cây).`);
    case 'tank': return task('volume-of-a-cuboid','Mực nước trong bể',`Lòng bể hình hộp chữ nhật có đáy vuông cạnh ${b} dm, cao ${w} dm. Nước chiếm ${p}% dung tích bể. Tính số lít nước và chiều cao cột nước theo mét.`,`${fmt(b*b*w*p/100)} lít và ${fmt(w*p/1000)} m`,`Bể chứa tối đa ${b} × ${b} × ${w} = ${b*b*w} (dm³). Mỗi dm³ bằng 1 lít. Lấy ${p}% dung tích được ${fmt(b*b*w*p/100)} lít. Đáy không đổi nên nước cao ${w} × ${p} : 100 = ${fmt(w*p/100)} (dm), tức ${fmt(w*p/1000)} m.`);
    default: throw Error(key);
  }
}
for(let i=0;i<60;i++) {
  const code='hkft'+digits[Math.floor(i/26)]+digits[i%26];
  const [mc,tl]=plans[i%20].split('|').map(s=>s.split(' '));
  const n=pad(i+1);
  documents[code]={scoring:require('./hk5-scoring')(i,mc.length,tl),grade:5,title:'Đề luyện cuối học kì I Toán lớp 5 · Đề '+n,
    href:'/vi/on-hk1/toan-5/de-'+n+'/',added:'2026-12-28',
    info:'Đề luyện tập do LemonMath biên soạn. Thời gian gợi ý 40 phút. Hãy trình bày cách làm ở phần tự luận.',
    parts:[['Phần I. Chọn một đáp án đúng cho mỗi câu',mc.length],['Phần II. Tự luận',tl.length]]};
  for(const [type,keys] of [['mc',mc],['tl',tl]]) keys.forEach((key,j)=>{
    for(let attempt=0;attempt<500;attempt++) {
      const q=make(key,Math.imul(questions.length+1,2654435761)+attempt*74839);
      if(!q || seen.has(q.prompt)) continue;
      seen.add(q.prompt);
      questions.push({...q,code,type,anchor:type+(j+1),variant:false,title:q.skill+' · Đề '+n+' · '+(type==='mc'?'I':'II')+'.'+(j+1)});
      return;
    }
    throw Error('Không đủ câu khác nhau cho '+key);
  });
}
module.exports={documents,questions};
