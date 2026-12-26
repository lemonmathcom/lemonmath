'use strict';

const { exercise, number, choose, point, angle, written, fmt } = require('./lemonmath-matrix-practice-content.cjs');

const skills = {
  'L7-02': n => {
    const x=2+n%5,y=4+n,k=x*y;
    return exercise(`Một nhóm ${x} máy giống nhau hoàn thành việc trong ${y} giờ, năng suất mỗi máy không đổi.`,
      choose('Số máy và thời gian hoàn thành có quan hệ gì?', ['Tỉ lệ thuận','Tỉ lệ nghịch'], 'Tỉ lệ nghịch','Giữ nguyên lượng việc thì tăng số máy làm giảm thời gian theo cùng hệ số.'),
      number('Tích số máy và số giờ?',k,'Tích là lượng việc tính theo giờ-máy.'),
      number('Nếu dùng gấp đôi số máy thì làm trong bao nhiêu giờ?',y/2,'Tích không đổi nên thời gian giảm một nửa.'));
  },
  'L7-06': n => {
    const a=3+n,b=5+n, deg=30+5*n;
    return exercise(`Hai tam giác ABC và MNP có AB = MN = ${a} cm, AC = MP = ${b} cm và góc BAC bằng góc NMP bằng ${deg}°. Chứng minh hai tam giác bằng nhau.`,
      written('Viết chứng minh và ghép các đỉnh tương ứng.',
        'A tương ứng M, B tương ứng N và C tương ứng P. Góc BAC và NMP nằm xen giữa hai cặp cạnh bằng nhau. Do đó ΔABC = ΔMNP theo cạnh–góc–cạnh.',
        ['Ghép đúng thứ tự ba đỉnh.','Chỉ ra hai cạnh và góc xen giữa rồi kết luận đúng dấu hiệu.']));
  },
  'L7-13': n => {
    const a=2+n%5,b=3+n,x=a+b;
    return exercise(`Giải x − ${a} = ${b}. Một lời giải viết x = ${b} − ${a}.`,
      choose('Thêm số nào vào cả hai vế?', [`+${a}`,`−${a}`],`+${a}`,'Cộng cùng một số để triệt tiêu số bị trừ.'),
      number('Giá trị đúng của x?',x,`${b} + ${a} = ${x}.`),
      number('Thế x vừa tìm. Vế trái bằng bao nhiêu?',b,`${x} − ${a} = ${b}.`));
  },
  'L7-14': n => {
    const a=3+n,b=a+2;
    return exercise(`Hai cạnh của một tam giác dài ${a} cm và ${b} cm. Gọi cạnh còn lại là x cm.`,
      written('Tìm mọi giá trị nguyên của x và giải thích vì sao phải bỏ hai đầu mút.',
        `Bất đẳng thức tam giác cho ${b-a} < x < ${a+b}, nên x nhận các số nguyên từ ${b-a+1} đến ${a+b-1}. Khi bằng một đầu mút thì ba đỉnh thẳng hàng.`,
        ['Lập bất đẳng thức nghiêm từ hiệu và tổng hai cạnh.', 'Liệt kê đúng miền nguyên và giải thích trường hợp suy biến.']));
  },
  'L7-15': n => {
    const half=15*(1+n%6);
    return exercise(`Hai tia tạo góc ${2*half}°. Tia đầu nằm ngang và hướng sang phải. Đặt tia phân giác vào trong góc.`,
      { ...angle('Đặt tia phân giác.',half,`Chia ${2*half}° cho 2 để được ${half}°.`), outer:2*half },
      number('Số đo mỗi góc con?',half,'Hai góc con bằng nhau và tổng bằng góc ban đầu.'));
  },
  'L7-16': n => {
    const day=1+n%4,height=2+n%5;
    return exercise(`Nhật ký ghi tại mốc thời gian thứ ${day} có ${2*height} đơn vị. Trên biểu đồ mỗi vạch dọc biểu thị 2 đơn vị.`,
      number('Điểm ở cột thời gian nào?',day,'Hoành độ lấy từ mốc thời gian.'),
      point('Đặt điểm lên lưới theo số vạch dọc.',[day,height],`${2*height} đơn vị tương ứng ${height} vạch dọc.`));
  },
  'L8-02': n => {
    const a=2+n,b=1+n%4;
    return exercise(`Xét phân thức (x − ${a})(x + ${b})/(x − ${a}).`,
      number('Giá trị x bị loại khi xét mẫu ban đầu?',a,'Mẫu bằng 0 khi x bằng số bị trừ.'),
      choose('Biểu thức rút gọn kèm điều kiện?', [`x + ${b}, x ≠ ${a}`,`x + ${b}, mọi x`,`x − ${b}, x ≠ ${a}`],`x + ${b}, x ≠ ${a}`,'Chỉ khử nhân tử khác 0 và giữ điều kiện đã tìm.'));
  },
  'L8-04': n => {
    const m=n%2===0 ? 1 : -2,b=n%7-3;
    return exercise(`Dựng đường thẳng y = ${m}x ${b<0 ? '− '+(-b) : '+ '+b} qua hai điểm có hoành độ 0 và 2.`,
      point('Đặt điểm có hoành độ 0.',[0,b],`Thế x = 0 cho y = ${b}.`),
      { ...point('Đặt điểm có hoành độ 2 để vẽ đường thẳng.',[2,2*m+b],`Thế x = 2 cho y = ${2*m+b}.`,[[0,b]]), line: true },
      number('Khi x tăng một đơn vị, y thay đổi bao nhiêu?',m,'Mức thay đổi của y là hệ số góc.'));
  },
  'L8-05': n => {
    const start=10+2*n, rate=3+n%4, hours=4+n%5, total=start+rate*hours;
    return exercise(`Một chuyến thuê xe có phí mở khóa ${start} nghìn đồng và ${rate} nghìn đồng mỗi giờ. Khách trả ${total} nghìn đồng. Tìm thời gian thuê.`,
      written('Chọn ẩn, lập phương trình và kiểm nghiệm.',
        `Gọi x là số giờ thuê, x ≥ 0. Khi đó ${start} + ${rate}x = ${total}, suy ra x = ${hours}. Thế lại: ${start} + ${rate} × ${hours} = ${total}.`,
        ['Nêu ý nghĩa và điều kiện của ẩn.', 'Lập đúng phương trình chi phí.', 'Giải, kiểm tra và kết luận theo giờ.']));
  },
  'L8-06': n => {
    const a=3+n,b=5+n;
    return exercise(`Tứ giác ABCD có hai đường chéo AC và BD cắt tại O. Đo được OA = OC = ${a} cm và OB = OD = ${b} cm.`,
      written('Chứng minh ABCD là hình bình hành. Các độ dài này có tự chứng minh được đây là hình chữ nhật không?',
        'O là trung điểm của AC và BD theo các cặp độ dài bằng nhau. Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường nên là hình bình hành. Do AC và BD khác độ dài nên đây không phải hình chữ nhật.',
        ['Chỉ ra O là trung điểm của cả hai đường chéo.', 'Dùng dấu hiệu hình bình hành.', 'So sánh hai đường chéo để loại hình chữ nhật.']));
  },
  'L8-07': n => {
    const a=3+n,b=4+n,k=2+n%3;
    return exercise(`Cho AB = ${a}, AC = ${b}, AM = ${k*a}, AN = ${k*b}. Hai góc BAC và MAN bằng nhau.`,
      written('Chứng minh ΔABC đồng dạng với ΔAMN. Nếu BC = 5 thì tính MN.',
        `AB/AM = AC/AN = 1/${k}, hai góc xen giữa bằng nhau nên ΔABC ∼ ΔAMN theo cạnh–góc–cạnh. BC/MN = 1/${k} nên MN = ${5*k}.`,
        ['Ghép đúng hai cặp cạnh và lập tỉ số.', 'Xác định góc xen giữa và đúng thứ tự đồng dạng.', 'Tính MN theo cặp cạnh tương ứng.']));
  },
  'L8-12': n => {
    const k=3+n, a=3+n%4, b=a+2, base=10+k, fee=base+2*k;
    return exercise(`Gói A thu ${fee} nghìn đồng phí cố định và ${a} nghìn đồng mỗi đơn vị. Gói B thu ${base} nghìn đồng phí cố định và ${b} nghìn đồng mỗi đơn vị.`,
      number('Khi chưa dùng đơn vị nào, A hơn B bao nhiêu nghìn?',2*k,'Đó là hiệu giữa hai phí cố định.'),
      number('Dùng bao nhiêu đơn vị thì hai gói bằng giá?',k,'Mỗi đơn vị làm khoảng cách giảm 2 nghìn.'),
      choose('Nếu dùng nhiều hơn mức hòa vốn thì gói nào rẻ?', ['A','B','Hai gói vẫn bằng giá'],'A','Gói A tăng chậm hơn sau giao điểm.'));
  },
  'L9-03': n => {
    const a=[1,2,3,-1,-2,-3][n%6], k=1+n%2;
    return exercise(`Vẽ phần đồ thị y = ${a}x² bằng đỉnh và hai điểm đối xứng có hoành độ ±${k}.`,
      point('Đặt đỉnh.',[0,0],'Đồ thị y = ax² luôn đi qua gốc tọa độ.'),
      point('Đặt điểm phía bên trái.',[-k,a*k*k],`Thế x = −${k}.`,[[0,0]]),
      { ...point('Đặt điểm đối xứng phía bên phải.',[k,a*k*k],'Hai hoành độ đối nhau cho cùng giá trị y.',[[0,0],[-k,a*k*k]]), parabola: true });
  },
  'L9-04': n => {
    const a=2+n,b=a+3,s=a+b,p=a*b;
    return exercise(`Cho phương trình x² − ${s}x + ${p} = 0.`,
      number('Biệt thức Δ?',s*s-4*p,'Tính bình phương hệ số x rồi trừ bốn lần hệ số tự do.'),
      number('Tổng x₁ + x₂?',s,'Theo Viète, tổng là đối của hệ số x.'),
      number('Tính x₁² + x₂².',a*a+b*b,'Lấy bình phương tổng trừ hai lần tích hai nghiệm.'));
  },
  'L9-07': n => {
    const r=2+n;
    return exercise(`Cho đường tròn tâm O bán kính ${r} cm. Từ O hạ OH vuông góc với đường thẳng d tại H. Biết OH = ${r} cm.`,
      written('Chứng minh d là tiếp tuyến và nêu tiếp điểm.',
        'OH bằng bán kính nên H thuộc đường tròn. Đường thẳng d đi qua H và vuông góc với bán kính OH tại H. Vậy d là tiếp tuyến tại H.',
        ['Chứng minh H nằm trên đường tròn.', 'Dùng đúng dấu hiệu tiếp tuyến và nêu tiếp điểm.']));
  },
  'L9-08': n => {
    const angle=85+n;
    return exercise(`Tứ giác lồi ABCD có góc ABC bằng ${angle}° và góc ADC bằng ${180-angle}°.`,
      written('Chứng minh tứ giác ABCD nội tiếp.',
        `Hai góc đối tại B và D có tổng ${angle}° + ${180-angle}° = 180°. Vì tứ giác lồi có hai góc đối bù nhau, ABCD nội tiếp.`,
        ['Nhận ra hai góc đã cho là hai góc đối.', 'Tính tổng và áp dụng dấu hiệu nội tiếp.']));
  },
  'L9-11': n => {
    const a=8+n,b=2+n%3,raw=[a,a+2,a+4,a+5,a+7,a+8,a+10];
    return exercise(`Bảng số liệu gốc là ${raw.join(', ')}. Chia thành ba nhóm độ rộng 5 bắt đầu tại ${a}. Mỗi nhóm nhận đầu trái và loại đầu phải.`,
      number(`Tần số nhóm [${a}; ${a+5})?`,3,'Giá trị bằng đầu phải sang nhóm kế tiếp.'),
      number(`Tần số nhóm [${a+5}; ${a+10})?`,3,'Ba giá trị từ đầu trái tới trước đầu phải thuộc nhóm.'),
      number(`Nếu thêm ${b} bản ghi ở nhóm cuối, tần số của nhóm đó là bao nhiêu?`,1+b,'Giá trị lớn nhất thuộc nhóm cuối. Cộng thêm bản ghi mới.'));
  },
  'L9-13': n => {
    const k=2+n,a=2+n%5;
    return exercise(`Giải bất phương trình −${a}x ≤ −${a*k}.`,
      choose('Khi chia hai vế, dùng dấu nào?', ['≤','≥','=','<'], '≥','Chia cho số âm phải đổi chiều, giữ dấu bằng.'),
      number('Giá trị tại đầu mút của tập nghiệm?',k,'Chia hai vế cho cùng số âm.'),
      choose(`Thử x = ${k-1}. Giá trị này có là nghiệm không?`, ['Có','Không'],'Không',`${k-1} nhỏ hơn đầu mút ${k}.`));
  },
  'L10-03': n => {
    const h=3+n%5,k=1+n%2;
    return exercise(`Biểu diễn miền nghiệm x ≥ 0, y ≥ 0, x + ${k}y ≤ ${h}. Hãy thử điểm gốc và chọn các giao điểm với hai trục.`,
      choose('Điểm O(0, 0) có nằm trong miền nghiệm?', ['Có','Không'],'Có','Thay x = y = 0 thỏa cả ba điều kiện.'),
      point('Đặt giao điểm đường biên với trục Ox.',[h,0],'Cho y = 0.'),
      { ...point('Đặt giao điểm với trục Oy.',[0,h],`Gióng trên lưới có một vạch dọc ứng với 1/${k} đơn vị thực. Giá trị y thực là ${h}/${k}.`,[[0,0],[h,0]]), polygon:true, yScale:k },
      number('Tung độ thực của giao điểm trên Oy?',h/k,`Chia ${h} cho ${k}.`));
  },
  'L10-09': n => {
    const a=1+n%4,b=2+n%4,c=n%3+1,d=1+n%3;
    return exercise(`Từ O(0, 0), đi ${a} ô sang phải, ${b} ô lên trên. Sau đó đi ${c} ô sang trái và ${d} ô xuống dưới. Dựng hai vectơ nối đuôi và vectơ tổng.`,
      { ...point('Đặt đầu mũi tên thứ nhất.',[a,b],'Dịch chuyển sang phải và lên trên, cả hai thành phần dương.',[[0,0]]), arrow:true },
      { ...point('Đặt đầu mũi tên thứ hai.',[a-c,b-d],'Lấy tọa độ vừa được trừ hai độ dịch chuyển sang trái và xuống.',[[a,b]]), arrow:true },
      { ...point('Đặt đầu vectơ tổng xuất phát từ O.',[a-c,b-d],'Vectơ tổng nối điểm đầu đến điểm cuối của chuỗi.',[[0,0]]), arrow:true });
  },
  'L10-13': n => {
    const a=n%5-2,b=n%4-2,u=2+n%3,v=-1-n%2;
    return exercise(`Cho A(${a}, ${b}) và vectơ u = (${u}, ${v}). Tìm B sao cho vectơ AB bằng u.`,
      point('Đặt điểm A.',[a,b],'Lấy hoành độ trước và tung độ sau.'),
      { ...point('Đặt điểm B và kiểm tra hướng của AB.',[a+u,b+v],`Cộng (${u}, ${v}) vào tọa độ A.`,[[a,b]]), arrow:true },
      number('Nếu dời gốc sang điểm khác, hoành độ của vectơ u có giá trị nào?',u,'Dời điểm đặt không làm đổi độ dịch chuyển.'));
  },
  'L10-17': n => {
    const a=1+n,b=2+n%4;
    return exercise(`Giải √(${b*b}) = x − ${a}. Sau khi bình phương, một bạn giữ cả hai nghiệm của (x − ${a})² = ${b*b}.`,
      number('Ứng viên lớn hơn?',a+b,`x − ${a} = ${b}.`),
      number('Ứng viên nhỏ hơn?',a-b,`x − ${a} = −${b}.`),
      choose('Sau khi thế vào đề ban đầu, giữ nghiệm nào?', ['Cả hai','Chỉ nghiệm lớn','Chỉ nghiệm nhỏ'], 'Chỉ nghiệm lớn', 'Căn bậc hai có giá trị dương nên loại ứng viên có vế phải âm.'));
  },
  'L11-02': n => {
    const a=125+25*n,q=2+n%2,k=4;
    return exercise(`Ngày thứ nhất thu ${a} sản phẩm. Từ ngày thứ hai, số thu ngày sau gấp ${q} lần ngày liền trước.`,
      number('Ngày thứ hai thu bao nhiêu?',a*q,'Nhân số của ngày thứ nhất với công bội.'),
      number('Ngày thứ tư thu bao nhiêu?',a*q**(k-1),'Từ ngày 1 đến ngày 4 có ba lần nhân.'),
      number('Tổng bốn ngày?',a*(q**k-1)/(q-1),'Cộng bốn số hạng đầu của cấp số nhân.'));
  },
  'L11-03': n => {
    const a=n-5,L=n+2,R=L+(n%2);
    return exercise(`Hàm số bằng ${L} khi x < ${a}, bằng ${R} khi x > ${a} và chưa xác định tại x = ${a}.`,
      number('Giới hạn bên trái?',L,'Trên phía trái hàm bằng hằng số đã cho.'),
      number('Giới hạn bên phải?',R,'Trên phía phải hàm bằng hằng số đã cho.'),
      choose('Giới hạn hai phía có tồn tại không?', ['Có','Không'], L===R ? 'Có':'Không','Hai giới hạn một phía phải cùng tồn tại và bằng nhau.'));
  },
  'L11-05': n => {
    const a=2+n%4,b=1+n,k=a**2, base=n%2===0? String(a):`1/${a}`;
    return exercise(`Giải bất phương trình log cơ số ${base} của (x − ${b}) ≥ ${n%2===0 ? 2 : -2}.`,
      number('Mốc phải loại và chỉ xét x lớn hơn?',b,'Biểu thức trong logarit phải dương.'),
      choose('Khi bỏ logarit, dấu giữa x − b và ngưỡng lũy thừa là?', ['≥','≤'],n%2===0?'≥':'≤', 'Logarit tăng khi cơ số lớn hơn 1 và giảm khi cơ số từ 0 đến 1.'),
      number('Mốc thứ hai trong tập nghiệm?',b+k,'Giải x − b bằng lũy thừa ở vế phải.'));
  },
  'L11-15': n => {
    const a=1+n,b=2+n%5,m=2*a,y=a*a+b,c=y-m*a;
    return exercise(`Viết tiếp tuyến của y = x² + ${b} tại điểm có hoành độ ${a}.`,
      number('Tung độ tiếp điểm?',y,'Thế hoành độ vào hàm số.'),
      number('Hệ số góc tiếp tuyến?',m,'Đạo hàm là 2x.'),
      number('Tung độ gốc của tiếp tuyến?',c,`Giải ${y} = ${m} × ${a} + c.`));
  },
  'L11-16': n => {
    const a=10+n,d=2+n%4, count=6+n%3, last=a+(count-1)*d;
    return exercise(`Rạp có ${count} hàng ghế. Hàng đầu có ${a} ghế. Mỗi hàng sau thêm ${d} ghế.`,
      number('Có bao nhiêu lần tăng từ hàng đầu đến hàng cuối?',count-1,'Số lần chuyển hàng kém số hàng một đơn vị.'),
      number('Hàng cuối có bao nhiêu ghế?',last,'Cộng mức tăng sau tất cả lần chuyển.'),
      number('Tổng số ghế?',count*(a+last)/2,'Nhân số hàng với trung bình của hàng đầu và hàng cuối.'));
  },
  'L12-04': n => {
    const a=2+n,b=3+n%5,t=1+n%4;
    return exercise(`Cho v(t) = ${2*a}t. Vị trí ban đầu s(0) = ${b}. Tìm vị trí ở thời điểm ${t}.`,
      number('Hệ số của t² trong họ nguyên hàm của v?',a,'Đạo hàm của at² là 2at.'),
      number('Hằng số tích phân C?',b,'Thế t = 0 vào s(t) để tìm C.'),
      number(`Vị trí s(${t})?`,a*t*t+b,'Thay thời điểm đã cho vào nguyên hàm thỏa điều kiện.'));
  },
  'L12-09': n => {
    const x=1+n%5,y=1+n%6,z=n-7,r=3+n%4, dx=r+(n%3-1);
    const relation = dx<r?'Trong':dx===r?'Trên biên':'Ngoài';
    return exercise(`Vùng phủ có tâm I(${x}, ${y}, ${z}) và bán kính ${r}. Xét điểm P(${x+dx}, ${y}, ${z}).`,
      number('Tính bình phương khoảng cách PI.',dx*dx,'Hai tọa độ cuối bằng nhau.'),
      number('Bình phương bán kính?',r*r,'Bình phương độ dài từ tâm đến mặt cầu.'),
      choose('P nằm ở đâu?', ['Trong','Trên biên','Ngoài'],relation,'So sánh bình phương khoảng cách với bình phương bán kính.'));
  },
  'L12-12': n => {
    const a=1+n,w=2+n%3,f=2+n%4,avg=a+w;
    return exercise(`Lập bảng tính cho ba nhóm độ rộng ${w}, các giá trị đại diện là ${a}, ${a+w}, ${a+2*w}. Ba tần số lần lượt ${f}, ${2*f}, ${f}.`,
      number('Điền tổng tần số vào ô N.',4*f,'Cộng các tần số theo cột.'),
      number('Điền tổng tích giá trị đại diện với tần số.',4*f*avg,'Nhân hai giá trị trong cùng hàng rồi cộng.'),
      choose('Chọn công thức phương sai.', ['Tổng fᵢ(xᵢ − x̄)² / N','Tổng (xᵢ − x̄)² / N','Tổng fᵢ(xᵢ − x̄) / N'],
        'Tổng fᵢ(xᵢ − x̄)² / N','Cần bình phương độ lệch và nhân tần số từng hàng.'),
      number('Điền giá trị phương sai.',w*w/2,'Hai nhóm ngoài chiếm mỗi nhóm 1/4 mẫu, độ lệch có độ lớn w.'));
  },
  'L12-13': n => {
    const a=12+2*n,b=2+n%4,c=3+n%5,d=20+n;
    return exercise(`Trong một bảng khảo sát, nhóm A có ${a} người đạt và ${b} người chưa đạt. Nhóm B có ${c} người đạt và ${d} người chưa đạt.`,
      number('Mẫu số của P(đạt | thuộc nhóm A)?',a+b,'Chỉ xét người trong nhóm A.'),
      number('Mẫu số của P(thuộc nhóm A | đạt)?',a+c,'Chỉ xét những người đạt ở cả hai nhóm.'),
      number('Tử số của cả hai xác suất?',a,'Giao của đạt và nhóm A là số đạt trong nhóm A.'));
  },
  'L12-16': n => {
    const h=2+n,b=h+3,c=5+n;
    return exercise(`Trên đoạn [0; ${b}], hàm f(x) = (x − ${h})² + ${c}. So sánh giá trị tại điểm tới hạn và hai đầu mút.`,
      number('Hoành độ điểm tới hạn?',h,'Đạo hàm bằng 0 khi x bằng tâm của bình phương.'),
      number('Giá trị nhỏ nhất?',c,'Tại điểm tới hạn, số hạng bình phương bằng 0.'),
      number('Giá trị lớn nhất?',c+Math.max(h*h,9),'So sánh hai bình phương tại đầu trái và đầu phải.'));
  },
  'TN-04': n => {
    const principal=200+20*n, p=5+n%5, k=2+n%3, end=principal*(1+p/100)**k;
    return exercise(`Gửi ${principal} triệu đồng với lãi nhập gốc cuối mỗi năm, lãi suất ${p}%/năm, giữ đúng ${k} năm. Không gửi thêm hoặc rút tiền giữa kỳ.`,
      number('Hệ số tăng sau một năm?',1+p/100,'Tiền gốc được nhân với 1 cộng lãi suất dưới dạng thập phân.'),
      number('Số mũ của hệ số tăng ở cuối kỳ?',k,'Mỗi năm nhập lãi một lần.'),
      number('Số tiền cuối kỳ (triệu đồng, làm tròn 2 chữ số thập phân)?',Number(end.toFixed(2)),`Giá trị gần đúng là ${fmt(Number(end.toFixed(2)))} triệu đồng.`));
  },
  'TN-07': n => {
    const r=3+n,start=r+4+n%4,v=2,out=(start+r)/v;
    return exercise(`Một vật đi dọc trục Ox với hoành độ x = −${start} + ${v}t (t ≥ 0). Vùng phủ là khối cầu tâm O bán kính ${r}.`,
      number('Thời điểm đi vào vùng phủ?',(start-r)/v,`Đầu vào ở hoành độ −${r}.`),
      number('Thời điểm rời vùng phủ?',out,`Đầu ra ở hoành độ ${r}.`),
      number('Thời gian ở trong vùng phủ?',r,'Lấy thời điểm ra trừ thời điểm vào.'));
  },
  'TN-14': n => {
    const start=3+n,t=2+n%5,speed=2+n%4,z=start+speed*t;
    return exercise(`Trong Oxyz, vật có tọa độ (2t, 1, ${start} + ${speed}t), với 0 ≤ t ≤ ${t+2}. Vật đi qua mặt phẳng z = ${z}.`,
      number('Thời điểm cắt mặt phẳng?',t,'Cho tọa độ z bằng hằng số ở phương trình mặt phẳng.'),
      number('Hoành độ tại giao điểm?',2*t,'Nhân thời điểm vừa tìm với 2.'),
      choose('Giao điểm có thuộc chặng được mô tả?', ['Có','Không'], 'Có','Thời điểm vừa tìm nằm giữa 0 và thời điểm kết thúc.'));
  }
};

module.exports = skills;
