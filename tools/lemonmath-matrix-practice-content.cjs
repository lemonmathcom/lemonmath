'use strict';

const fmt = (n) => String(n).replace('.', ',');
const number = (label, answer, reason) => ({ kind: 'number', label, answer, reason });
const choose = (label, options, answer, reason) => ({ kind: 'choice', label, options, answer, reason });
const clock = (label, answer, reason) => ({ kind: 'clock', label, answer, reason });
const ruler = (label, answer, size, reason) => ({ kind: 'ruler', label, answer, size, reason });
const angle = (label, answer, reason) => ({ kind: 'angle', label, answer, reason });
const point = (label, answer, reason, given = []) => ({ kind: 'point', label, answer, reason, given });
const bars = (label, answer, names, maximum, reason) => ({ kind: 'bars', label, answer, names, maximum, reason });
const written = (label, answer, criteria) => ({ kind: 'written', label, answer, criteria });
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const exercise = (prompt, ...steps) => ({ prompt, steps });

const skills = {
  'L1-05': n => {
    const a = 3+n%5, b = 1+n%3, add = n%2===0, end = add ? a+b : a-b, sign = add ? '+' : '−';
    return exercise(`Trong giỏ có ${a} quả. Em ${add ? 'bỏ thêm' : 'lấy ra'} ${b} quả. Tìm số quả còn trong giỏ.`,
      choose('Chọn phép tính.', [`${a} + ${b}`,`${a} − ${b}`], `${a} ${sign} ${b}`, add ? 'Thêm thì cộng.' : 'Bớt thì trừ.'),
      number('Có bao nhiêu quả sau khi thay đổi?', end, `${a} ${sign} ${b} = ${end}.`));
  },
  'L1-06': n => {
    const a = 20+n, b = 3, c = 10;
    return exercise(`Trên giá có ${a} quyển sách. Cô thêm ${b} quyển rồi chuyển ${c} quyển sang giá bên cạnh.`,
      number('Sau khi thêm có bao nhiêu quyển?', a+b, `Cộng ${b} vào ${a}.`),
      number('Sau khi chuyển còn bao nhiêu quyển?', a+b-c, `Lấy ${a+b} trừ ${c}.`));
  },
  'L1-10': n => {
    const length = 2+n%9;
    return exercise('Đo thanh màu bằng thước. Mỗi khoảng giữa hai vạch là 1 cm.',
      ruler('Đặt vạch 0 trùng đầu trái của thanh.', 1+n%4, length, 'Bắt đầu ở vạch 0, sát đầu trái.'),
      number('Thanh dài bao nhiêu xăng-ti-mét?', length, `Khi đầu trái ở vạch 0, đầu phải nằm ở vạch ${length}.`));
  },
  'L1-11': n => {
    const hour = n+1;
    return exercise(`Chỉnh đồng hồ để chỉ ${hour} giờ đúng.`,
      clock('Đặt kim giờ và kim phút.', [hour%12,0], `Kim ngắn chỉ ${hour}, kim dài chỉ 12.`));
  },
  'L1-16': n => {
    const length = 3+n%8;
    return exercise(`Thanh màu ngắn hơn thanh ${length+2} cm đúng 2 cm. Hãy dự đoán và kiểm tra bằng thước.`,
      number('Viết độ dài dự đoán (cm).', length, `${length+2} − 2 = ${length}.`),
      ruler('Đặt thước để kiểm tra.', 1+n%4, length, 'Căn vạch 0 trùng đầu trái của thanh.'),
      number('Đọc độ dài trên thước (cm).', length, `Hiệu hai số chỉ ở hai đầu là ${length}.`));
  },
  'L2-02': n => {
    const a=11+n%8, b=a-10+2+n%2;
    return exercise(`Tính ${a} − ${b} bằng cách trừ qua 10.`,
      number('Cần bớt bao nhiêu để từ số đầu về 10?',a-10,`${a} − ${a-10} = 10.`),
      number('Sau bước đó còn phải bớt bao nhiêu?',b-a+10,`Lấy ${b} trừ phần đã bớt ${a-10}.`),
      number('Hiệu bằng bao nhiêu?',a-b,`Lấy 10 trừ ${b-a+10}.`));
  },
  'L2-03': n => {
    const groups=2+n%4, each=3+n%3, total=groups*each;
    return exercise(`Có ${groups} đĩa, mỗi đĩa ${each} bánh.`,
      choose('Phép tính nào lặp số bánh trên mỗi đĩa?', [`${each} × ${groups}`,`${each} + ${groups}`,`${each} − ${groups}`], `${each} × ${groups}`,'Số bánh mỗi đĩa được lấy lại theo số đĩa.'),
      number('Có tất cả bao nhiêu bánh?',total,`${each} được lấy ${groups} lần.`),
      number('Nếu gom mỗi túi đúng số bánh của một đĩa thì cần bao nhiêu túi?',groups,`${total} : ${each} = ${groups}.`));
  },
  'L2-05': n => {
    const first=2+n%6, second=3+n%5;
    return exercise('Hai thanh màu bằng hai đoạn liên tiếp của một đường gấp khúc. Đặt thước đo từng thanh rồi tính độ dài cả đường.',
      ruler('Căn vạch 0 ở đoạn thứ nhất.',1+n%4,first,'Đặt thước sao cho số 0 ngang đầu trái.'),
      number('Đoạn thứ nhất dài bao nhiêu cm?', first,`Đầu phải của đoạn ở vạch ${first} khi đã căn vạch 0.`),
      ruler('Căn vạch 0 ở đoạn thứ hai.',2+n%4,second,'Đo riêng đoạn thứ hai bằng vạch 0.'),
      number('Cả đường gấp khúc dài bao nhiêu cm?', first+second,`${first} + ${second} = ${first+second}.`));
  },
  'L2-09': n => {
    const count=2+n%7, price=5*count+2;
    return exercise(`Món đồ giá ${price} nghìn đồng. Dùng các tờ 5 nghìn và 2 nghìn. Yêu cầu dùng đúng một tờ 2 nghìn.`,
      number('Sau khi dùng tờ 2 nghìn còn phải trả bao nhiêu nghìn?',price-2,`${price} − 2 = ${price-2}.`),
      number('Cần bao nhiêu tờ 5 nghìn?',count,`${price-2} : 5 = ${count}.`),
      number('Tổng số tờ đã dùng?',count+1,'Cộng thêm một tờ 2 nghìn.'));
  },
  'L2-12': n => {
    const u=6+n%4, v=10-u+n%4, a=30+u, b=(2+n%3)*10+v;
    return exercise(`Đặt tính rồi cộng ${a} + ${b}.`,
      number('Hai chữ số hàng đơn vị cộng lại bằng bao nhiêu?',u+v,`${u} + ${v} = ${u+v}.`),
      number('Số nhớ sang hàng chục?',1,'Tổng ở hàng đơn vị từ 10 đến 19 nên nhớ 1.'),
      number('Kết quả phép cộng?',a+b,`Cộng hai hàng chục và thêm 1 chục. Viết ${(a+b)%10} ở hàng đơn vị.`));
  },
  'L3-02': n => {
    const cap=4+n%4, q=6+n%8, r=1+n%3, total=cap*q+r, transport=n%2===0;
    return exercise(`Có ${total} chai. Mỗi thùng đựng tối đa ${cap} chai. ${transport ? 'Cần chuyển hết tất cả các chai.' : 'Chỉ giao những thùng đã đầy.'}`,
      number('Đóng được bao nhiêu thùng đầy?',q,`${total} = ${cap} × ${q} + ${r}.`),
      number('Còn dư bao nhiêu chai?',r,`Lấy ${total} trừ ${cap*q}.`),
      number('Theo yêu cầu, cần bao nhiêu thùng?',transport ? q+1 : q,transport ? 'Cần thêm một thùng cho số chai dư.' : 'Chỉ tính các thùng đầy.'));
  },
  'L3-05': n => {
    const x=n%5-2, y=2-n%4, r=1+n%3, center=[x,y];
    return exercise(`Dựng đường tròn tâm I(${x}, ${y}), bán kính ${r} đơn vị. Đánh dấu tâm rồi đặt đầu bán kính ở bên phải tâm, cùng độ cao.`,
      point('Đặt tâm I trên lưới.',center,`Gióng từ x = ${x} và y = ${y}.`),
      { ...point('Đặt đầu bán kính trên lưới.',[x+r,y],`Đi sang phải ${r} đơn vị và giữ tung độ.`,[center]), circle:true },
      number('Đường kính bằng bao nhiêu đơn vị?',2*r,'Đường kính bằng hai lần bán kính.'));
  },
  'L3-07': n => {
    const width=2+n%3, length=width+1+n%4;
    return exercise(`Một hình chữ nhật lát kín bằng ${width} hàng, mỗi hàng ${length} ô vuông cạnh 1 cm.`,
      number('Diện tích gồm bao nhiêu ô vuông?',width*length,'Nhân số hàng với số ô trong một hàng.'),
      number('Chu vi bằng bao nhiêu cm?',2*(width+length),'Cộng bốn cạnh ngoài.'),
      choose('Đơn vị nào dùng để ghi diện tích?', ['cm','cm²'], 'cm²','Mỗi ô vuông có diện tích 1 cm².'));
  },
  'L3-11': n => {
    const a=4+n, b=2+n%4, c=2+n%3;
    return exercise(`Lan tính ${a} + ${b} × ${c} bằng cách cộng trước. Hãy kiểm tra.`,
      choose('Phép tính nào phải thực hiện trước?', [`${a} + ${b}`,`${b} × ${c}`], `${b} × ${c}`,'Nhân trước cộng vì biểu thức không có dấu ngoặc.'),
      number('Kết quả đúng?',a+b*c,`Tính tích ${b*c} rồi cộng ${a}.`),
      number('Nếu thêm ngoặc quanh phép cộng, kết quả mới là gì?',(a+b)*c,'Khi có ngoặc, cộng trước rồi nhân.'));
  },
  'L4-03': n => {
    const d=3+n%5, a=1+n%(d-1), k=2+n%3;
    return exercise(`Một hình chữ nhật chia ${d} phần bằng nhau, tô ${a} phần. Mỗi phần được chia tiếp thành ${k} ô nhỏ bằng nhau.`,
      number('Có tất cả bao nhiêu ô nhỏ?',d*k,`${d} × ${k} = ${d*k}.`),
      number('Có bao nhiêu ô nhỏ được tô?',a*k,`${a} × ${k} = ${a*k}.`),
      choose('Thao tác giữ nguyên phần được tô?', ['Nhân cả tử và mẫu','Chỉ nhân tử','Chỉ nhân mẫu'], 'Nhân cả tử và mẫu','Mọi phần ban đầu đều được chia nhỏ như nhau.'));
  },
  'L4-05': n => {
    const small=6+n, delta=4+n%5, sum=2*small+delta;
    return exercise(`Hai ngăn có tất cả ${sum} quyển sách. Ngăn trên nhiều hơn ngăn dưới ${delta} quyển.`,
      number('Bớt số sách chênh lệch ở ngăn trên. Hai ngăn còn bao nhiêu quyển?',2*small,`${sum} − ${delta} = ${2*small}.`),
      number('Ngăn dưới có bao nhiêu quyển?',small,'Chia đôi tổng sau khi hai phần đã bằng nhau.'),
      number('Ngăn trên có bao nhiêu quyển?',small+delta,`Cộng phần chênh lệch ${delta} vào phần nhỏ.`));
  },
  'L4-06': n => {
    const deg=15*(n+1);
    return exercise(`Đặt tia qua vạch ${deg}° theo chiều ngược kim đồng hồ tính từ tia gốc nằm ngang bên phải.`,
      angle('Xoay tia bằng các nút điều chỉnh thước góc.',deg,`Đọc thang có vạch 0° ở bên phải, tới ${deg}°.`));
  },
  'L4-09': n => {
    const a=2+n%4, b=3+n%5, c=1+n%3;
    return exercise(`Số sách mượn theo ngày là thứ Hai ${2*a}, thứ Ba ${2*b} và thứ Tư ${2*c}. Mỗi vạch ứng với 2 quyển.`,
      bars('Dựng ba cột theo số vạch.',[a,b,c],['Hai','Ba','Tư'],8,'Chia số sách cho 2 để tính số vạch của mỗi cột.'),
      number('Tổng số sách đã mượn?',2*(a+b+c),'Cộng số sách ghi trên ba cột.'));
  },
  'L4-12': n => {
    const a=2+n%5,b=3+n;
    return exercise(`Thay a = ${a}, b = ${b} vào biểu thức 3a + 2b.`,
      number('Giá trị của 3a?',3*a,`3 × ${a} = ${3*a}.`),
      number('Giá trị của 2b?',2*b,`2 × ${b} = ${2*b}.`),
      number('Giá trị biểu thức?',3*a+2*b,'Cộng hai tích vừa tính.'));
  },
  'L4-14': n => {
    const a=1+n%4,b=10+n;
    return exercise(`Mảnh thứ nhất rộng ${a} m², mảnh thứ hai rộng ${b} dm². Tính tổng theo dm².`,
      number('Một cạnh dài 1 m chứa bao nhiêu đoạn 1 dm?',10,'1 m = 10 dm.'),
      number('Mảnh thứ nhất có bao nhiêu dm²?',100*a,'Mỗi ô 1 m² chứa 10 × 10 ô 1 dm².'),
      number('Tổng diện tích theo dm²?',100*a+b,'Cộng khi hai diện tích đã dùng chung đơn vị.'));
  },
  'L5-03': n => {
    const price=100+20*n,p=5+5*(n%5),discount=price*p/100;
    return exercise(`Áo giá ${price} nghìn đồng được giảm ${p}%.`,
      number('Giá dùng làm gốc 100%?',price,'Phần trăm giảm được tính trên giá niêm yết.'),
      number('Giảm bao nhiêu nghìn đồng?',discount,`Lấy ${price} × ${p} : 100.`),
      number('Giá phải trả (nghìn đồng)?',price-discount,'Trừ tiền giảm khỏi giá ban đầu.'));
  },
  'L5-06': n => {
    const a=5+n%5,b=3+n%3,h=4+n%4;
    return exercise(`Hộp chữ nhật dài ${a} dm, rộng ${b} dm, cao ${h} dm. Cần phủ kín mặt ngoài, hộp không có nắp.`,
      number('Diện tích bốn mặt bên?',2*(a+b)*h,'Nhân chu vi đáy với chiều cao.'),
      number('Diện tích đáy?',a*b,'Nhân chiều dài với chiều rộng.'),
      number('Diện tích cần phủ (dm²)?',2*(a+b)*h+a*b,'Cộng bốn mặt bên và một mặt đáy.'));
  },
  'L5-08': n => {
    const v=24+2*n, half=2+n%4;
    return exercise(`Xe rời bến lúc 7 giờ, đi với vận tốc ${v} km/h trong ${30*half} phút.`,
      number('Đổi thời gian sang giờ.',half/2,'Chia số phút cho 60.'),
      number('Xe đi được bao nhiêu km?',v*half/2,'Lấy vận tốc nhân thời gian tính theo giờ.'),
      number('Khi dừng, đã qua bao nhiêu phút so với 8 giờ?',30*half-60,'Từ 7 giờ đến 8 giờ là 60 phút.'));
  },
  'L5-15': n => {
    const a=100+20*n,b=a+40,p=50,q=40;
    return exercise(`Hai câu lạc bộ có tổng số thành viên lần lượt là ${a} và ${b}. Tỉ lệ tham gia bơi lần lượt là ${p}% và ${q}%.`,
      number('Có bao nhiêu bạn tham gia bơi ở câu lạc bộ thứ nhất?',a*p/100,'Nhân tổng thứ nhất với 50%.'),
      number('Có bao nhiêu bạn tham gia bơi ở câu lạc bộ thứ hai?',b*q/100,'Dùng tổng của câu lạc bộ thứ hai khi tính 40%.'),
      number('Hiệu tuyệt đối giữa hai số lượng?',Math.abs(a*p/100-b*q/100),'Lấy số lượng lớn trừ số lượng nhỏ.'));
  },
  'L6-03': n => {
    const a=4+n,b=a+2,g=gcd(a,b);
    return exercise(`Hai xe về bến sau mỗi ${a} và ${b} phút. Hai xe cùng có mặt tại bến ban đầu. Xét thêm bài chia ${a} thẻ đỏ và ${b} thẻ xanh vào số túi giống nhau nhiều nhất.`,
      choose('Để tìm lần gặp lại đầu tiên, dùng công cụ nào?', ['ƯCLN','BCNN'], 'BCNN','Thời điểm là bội của cả hai chu kỳ.'),
      number('Sau bao nhiêu phút hai xe lại cùng đến?',a*b/g,'Chia tích hai số cho ƯCLN của chúng.'),
      number('Bài chia túi có thể tạo tối đa bao nhiêu túi?',g,'Số túi phải là ước chung lớn nhất của hai số thẻ.'));
  },
  'L6-07': n => {
    const x=1+n%4,y=n%7-3;
    return exercise(`Cho điểm A(${x}, ${y}). Dùng lưới kiểm tra ảnh qua trục dọc và ảnh qua tâm O(0, 0).`,
      point('Đặt ảnh của A qua trục dọc Oy.',[-x,y],'Ảnh qua Oy đổi dấu hoành độ, giữ tung độ.',[[x,y]]),
      point('Đặt ảnh của A qua tâm O.',[-x,-y],'Quay nửa vòng quanh O đổi dấu cả hai tọa độ.',[[x,y]]));
  },
  'L6-08': n => {
    const deg=15*(n+1), name=deg<90 ? 'Nhọn' : deg===90 ? 'Vuông' : deg<180 ? 'Tù' : 'Bẹt';
    return exercise(`Tạo góc ${deg}° bằng thước ảo. Tia gốc hướng sang phải.`,
      angle('Đặt tia còn lại.',deg,`Dùng thang đo từ tia 0° ở bên phải tới ${deg}°.`),
      choose('Góc này thuộc loại nào?', ['Nhọn','Vuông','Tù','Bẹt'],name,`So sánh ${deg}° với 90° và 180°.`));
  },
  'L6-11': n => {
    const a=2+n%4, b=1+n%5,c=3+n%4,d=2+n%3;
    return exercise(`Số đồ tái chế ở tổ A và B ngày thứ Hai là ${3*a} và ${3*b}, ngày thứ Ba là ${3*c} và ${3*d}. Mỗi vạch biểu thị 3 món.`,
      bars('Dựng cột kép.',[a,b,c,d],['Hai A','Hai B','Ba A','Ba B'],8,'Chia từng số món cho 3 để được chiều cao cột theo vạch.'),
      number('Tổ A thu tổng cộng bao nhiêu món?',3*(a+c),'Cộng cột A ở hai ngày, rồi nhân 3.'));
  },
  'L6-15': n => {
    const pa=30+5*(n%6), pb=40+5*(n%5), a=100+20*n, b=200;
    return exercise(`Mẫu A có ${a} lượt và ${a*pa/100} lượt đạt. Mẫu B có ${b} lượt và tỉ lệ đạt ${pb}%.`,
      number('Tỉ lệ đạt ở mẫu A (ghi số %).',pa,'Chia lượt đạt cho tổng rồi nhân 100.'),
      number('Số lượt đạt ở mẫu B?',b*pb/100,'Nhân tổng lượt với tỉ lệ của mẫu B.'),
      choose('Mẫu nào có tỉ lệ đạt cao hơn?', ['A','B','Hai mẫu bằng nhau'],pa>pb ? 'A' : pa<pb ? 'B' : 'Hai mẫu bằng nhau',`So sánh ${pa}% và ${pb}%.`));
  }
};

module.exports = { skills, exercise, number, choose, clock, ruler, angle, point, bars, written, fmt, gcd };
