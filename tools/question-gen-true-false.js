'use strict';

const { N, hash, rng } = require('./question-gen.js');

const BATCH = 'tu-sinh-dung-sai';
const PER_FAMILY = 24;
const math = (x) => '$' + x + '$';
const number = (x) => math(N(x));
const claim = (label, correct, wrong, reason) => [
  label + ' bằng ' + number(correct) + '.', label + ' bằng ' + number(wrong) + '.', reason
];
const expression = (label, correct, wrong, reason) => [
  label + ' là ' + math(correct) + '.', label + ' là ' + math(wrong) + '.', reason
];
const sentence = (yes, no, reason) => [yes, no, reason];
const pickInt = (r, a, b) => a + Math.floor(r() * (b - a + 1));

const families = [
  ['g9/review-radical-expressions', 'căn thức', 'Điều kiện, rút gọn và nghiệm của căn thức', (i) => {
    const a = 2 + i % 8, y = 2 + Math.floor(i / 8), p = (2 + a%4) * y, x = (a + y)**2;
    const q = `Cho biểu thức ${math(String.raw`A=\dfrac{p}{\sqrt{x}-a}`)} với ${math('a='+a+',\\ p='+p)}.`;
    return [q, [
      expression('Điều kiện xác định', String.raw`x\ge 0,\ x\ne ${a*a}`, String.raw`x>0,\ x\ne ${a*a}`, 'Căn bậc hai nhận cả x = 0, còn mẫu chỉ cấm x = ' + a*a + '.'),
      expression('Giá trị của A tại x = 0', String.raw`-\dfrac{${p}}{${a}}`, String.raw`\dfrac{${p}}{${a}}`, 'Thế x = 0 thì mẫu bằng ' + number(-a) + '.'),
      expression('Biểu thức sau khi nhân liên hợp', String.raw`\dfrac{${p}(\sqrt{x}+${a})}{x-${a*a}}`, String.raw`\dfrac{${p}(\sqrt{x}-${a})}{x-${a*a}}`, 'Nhân cả tử và mẫu với ' + math(String.raw`\sqrt{x}+${a}`) + '.'),
      claim('Nghiệm x của phương trình ' + math('A='+p/y), x, y*y, 'Mẫu phải bằng ' + number(y) + ', nên căn bậc hai của x bằng ' + number(a+y) + '.')
    ]];
  }],
  ['g9/review-circle-geometry', 'hình học', 'Tiếp tuyến, dây cung và hình chiếu', (i) => {
    const k = i+1, [r,d,s] = [[3,4,5],[5,12,13],[8,15,17]][i%3].map(x=>x*k);
    return [`Cho đường tròn tâm O bán kính ${number(r)} cm. Từ điểm M có ${math('OM='+s)} cm kẻ hai tiếp tuyến MA và MB. Gọi H là giao điểm của OM và AB.`, [
      sentence('OA vuông góc với MA.', 'OA song song với MA.', 'Bán kính đi qua tiếp điểm vuông góc với tiếp tuyến.'),
      claim('Độ dài MA (cm)',d,s-r,`Tam giác OAM vuông tại A và ${math(String.raw`MA^2=${s}^2-${r}^2=${d*d}`)}.`),
      sentence('H là trung điểm của AB.', 'H là trung điểm của OM.', 'O và M đều cách đều A, B nên OM là đường trung trực của AB.'),
      claim('Tích ' + math(String.raw`OH\cdot OM`) + ' (cm²)',r*r,d*d,'Định lí hình chiếu của cạnh góc vuông OA trên cạnh huyền OM cho tích bằng ' + math('OA^2') + '.')
    ]];
  }],
  ['g9/review-statistics-probability-g9', 'dữ liệu', 'Tần số, tần số tương đối và xác suất từ bảng', (i) => {
    const n = 16+i, f = n+4, g = n+10, h = n+18, total = n+f+g+h;
    const q = `Một khảo sát về số buổi đọc sách trong tuần có bảng dưới đây. Chọn ngẫu nhiên một học sinh trong khảo sát.

| Số buổi | 0 | 1 | 2 | 3 |
| :--- | ---: | ---: | ---: | ---: |
| Số học sinh | ${n} | ${f} | ${g} | ${h} |`;
    return [q, [
      claim('Số học sinh tham gia', total, total-1, 'Cộng số học sinh của cả bốn nhóm.'),
      claim('Tần số của nhóm đọc đúng 2 buổi', g, f, 'Cột 2 buổi cho tần số ' + number(g) + '.'),
      expression('Tần số tương đối của nhóm đọc đúng 3 buổi', String.raw`\dfrac{${h}}{${total}}`, String.raw`\dfrac{${n}}{${total}}`, 'Chia tần số của nhóm 3 buổi cho tổng số học sinh.'),
      expression('Xác suất chọn được học sinh đọc ít nhất 2 buổi', String.raw`\dfrac{${g+h}}{${total}}`, String.raw`\dfrac{${g}}{${total}}`, 'Biến cố gồm cả hai nhóm đọc 2 và 3 buổi.')
    ]];
  }],
  ['g9/review-word-problems-equations', 'mô hình', 'So sánh gói cước có ngưỡng và tổng chi phí', (i, r) => {
    const n=4+i, a=pickInt(r,2,5), b=a+2, c=10+pickInt(r,1,8), fee=c+2*n;
    const q = `Hai gói thuê xe tính phí theo công thức ${math(`A(x)=${fee}+${a}x`)} và ${math(`B(x)=${c}+${b}x`)}, đơn vị nghìn đồng, với ${math(String.raw`x\ge 0`)} là số kilômét đã đi.`;
    return [q, [
      claim('Phí cố định của gói A (nghìn đồng)',fee,c,'Thế x = 0 vào A.'),
      claim('Quãng đường mà hai gói có cùng giá (km)',n,2*n,`Giải ${math(`A(x)-B(x)=${2*n}-2x=0`)}.`),
      sentence(`Với ${math('x>'+n)}, gói A rẻ hơn.`, `Với ${math('x>'+n)}, gói B rẻ hơn.`, 'Khi x vượt ngưỡng, hiệu A(x) − B(x) âm.'),
      claim('Số tiền tiết kiệm nếu chọn gói rẻ hơn tại x = ' + (n+3) + ' km (nghìn đồng)',6,3,`Hiệu giữa hai gói là ${math(String.raw`B(${n+3})-A(${n+3})=2\cdot3`)}.`)
    ]];
  }],
  ['g12/review-optimisation-real-life', 'tối ưu', 'Miền khả thi và cực đại lợi nhuận', (i, r) => {
    const h = i+8, m = 2*h, c=pickInt(r,5,12), p=m+c, fixed=h+3;
    return [`Một cửa hàng bán x sản phẩm với giá mỗi sản phẩm là ${math(p+'-x')} nghìn đồng. Chi phí gồm ${number(fixed)} nghìn đồng cố định và ${number(c)} nghìn đồng cho mỗi sản phẩm. Cửa hàng có thể bán từ 0 đến ${number(m)} sản phẩm.`, [
      expression('Miền xét của số sản phẩm nguyên x', String.raw`0\le x\le ${m}`, `0<x<${m}`, 'Hai đầu mút của khoảng đều được phép.'),
      expression('Lợi nhuận P(x) (nghìn đồng)', `-x^2+${m}x-${fixed}`, `-x^2+${p}x-${fixed}`, `Lấy ${math(`x(${p}-x)`)} trừ ${math(`${fixed}+${c}x`)}.`),
      claim('Số sản phẩm cho lợi nhuận lớn nhất',h,h+1,`Đỉnh của parabol nằm tại ${math('x='+h)} trong miền nguyên đã cho.`),
      claim('Lợi nhuận lớn nhất (nghìn đồng)',h*h-fixed,h*h,`Viết ${math(`P(x)=${h*h-fixed}-(x-${h})^2`)} rồi dùng tính không âm của bình phương.`)
    ]];
  }],
  ['g12/review-functions-derivatives', 'đạo hàm', 'Dấu đạo hàm và bảng biến thiên', (i, r) => {
    const a = i%12-6, b = a+2+Math.floor(i/12)+pickInt(r,0,1), c = i+5;
    const af = a < 0 ? 'x+' + -a : 'x-'+a, bf = b < 0 ? 'x+' + -b : 'x-'+b;
    const open = String.raw`(${a},${b})`, left=String.raw`(-\infty,${a})`, right=String.raw`(${b},+\infty)`;
    const assumption = `Hàm số f khả vi trên ${math(String.raw`\mathbb R`)} và ${math(`f(${a})=${c}`)}.`;
    const q = i%2 === 0 ? assumption + ` Biết ${math(`f'(x)=(${af})(${bf})`)}.` : assumption + ` Dấu của đạo hàm được cho trong bảng.

| x | ${math(left)} | ${a} | ${math(open)} | ${b} | ${math(right)} |
| :--- | :---: | :---: | :---: | :---: | :---: |
| ${math("f'(x)")} | + | 0 | − | 0 | + |`;
    return [q, [
      sentence(`${math("f'(x)<0")} với mọi x thuộc ${math(open)}.`, `${math("f'(x)>0")} với mọi x thuộc ${math(open)}.`, 'Đạo hàm âm giữa hai nghiệm.'),
      sentence(`Hàm số đồng biến trên ${math(right)}.`, `Hàm số nghịch biến trên ${math(right)}.`, 'Đạo hàm dương ở bên phải nghiệm lớn.'),
      claim('Hoành độ điểm cực đại',a,b,`Đạo hàm dương trên ${math(left)}, âm trên ${math(open)} nên đổi dấu từ dương sang âm tại ${number(a)}.`),
      sentence(`${math(`f(${b})<${c}`)}.`, `${math(`f(${b})>${c}`)}.`, 'Hàm giảm nghiêm ngặt giữa hai nghiệm và liên tục tại hai đầu mút.')
    ]];
  }],
  ['g12/review-space-geometry', 'hình học', 'Hình chiếu, khoảng cách và thể tích hình chóp', (i, r) => {
    const a=i+3, b=pickInt(r,3,9), h=pickInt(r,4,12);
    return [`Cho hình chóp S.ABC có đáy ABC là tam giác vuông tại A. Biết SA vuông góc với mặt phẳng (ABC), ${math(String.raw`AB=${a},\ AC=${b},\ SA=${h}`)}.`, [
      sentence('Hình chiếu vuông góc của S xuống mặt đáy là A.', 'Hình chiếu vuông góc của S xuống mặt đáy là B.', 'SA vuông góc với mặt đáy.'),
      sentence('Góc giữa SB và mặt đáy là góc SBA.', 'Góc giữa SB và mặt đáy là góc BSA.', 'Hình chiếu của SB xuống đáy là AB.'),
      claim('Khoảng cách từ S đến đường thẳng AB',h,h+1,'Đoạn vuông góc từ S đến AB là SA.'),
      expression('Thể tích hình chóp', String.raw`\dfrac{${a*b*h}}{6}`, String.raw`\dfrac{${a*b*h}}{3}`, 'Lấy một phần ba của tích diện tích tam giác đáy với chiều cao.')
    ]];
  }],
  ['g12/total-probability-bayes', 'xác suất', 'Xác suất toàn phần và đảo điều kiện Bayes', (i, r) => {
    const a=30+i, p=4+pickInt(r,1,4), q=p+4+pickInt(r,1,4), total=a*p+(100-a)*q;
    const context=`Trong một lô hàng, ${number(a)}% sản phẩm do máy A sản xuất, phần còn lại do máy B. Tỉ lệ lỗi của A và B lần lượt là ${number(p)}% và ${number(q)}%. Chọn ngẫu nhiên một sản phẩm. Gọi E là biến cố sản phẩm lỗi.`;
    return [context, [
      claim('Xác suất sản phẩm do B làm (tính theo %)',100-a,99-a,'Hai máy bao phủ toàn bộ lô hàng.'),
      claim('Xác suất lỗi nếu biết sản phẩm do A làm (tính theo %)',p,q,`Đây là xác suất có điều kiện ${math('P(E\\mid A)')} được cho trực tiếp.`),
      expression('Xác suất E',String.raw`\dfrac{${total}}{10000}`,String.raw`\dfrac{${p+q}}{100}`,'Cộng hai xác suất đồng thời của lỗi và nguồn máy tương ứng.'),
      expression('Xác suất do A làm khi đã biết sản phẩm lỗi',String.raw`\dfrac{${a*p}}{${total}}`,String.raw`\dfrac{${total-a*p}}{${total}}`,'Dùng Bayes, lấy xác suất đồng thời của A và E chia cho xác suất E.')
    ]];
  }],
  ['g12/review-statistics-probability', 'dữ liệu', 'Mẫu ghép nhóm, trung bình và độ phân tán', (i, r) => {
    const a=i+10,w=4,t=pickInt(r,3,12);
    const q=`Bảng sau cho thời gian hoàn thành một nhiệm vụ (phút) của ${number(4*t)} học sinh.

| Khoảng thời gian | [${a}; ${a+w}) | [${a+w}; ${a+2*w}) | [${a+2*w}; ${a+3*w}) |
| :--- | ---: | ---: | ---: |
| Tần số | ${t} | ${2*t} | ${t} |`;
    return [q, [
      claim('Tần số của nhóm giữa',2*t,t,'Quan sát cột giữa của bảng tần số.'),
      claim('Giá trị đại diện của nhóm đầu',a+w/2,a+w,'Giá trị đại diện của một nhóm là trung điểm hai đầu mút.'),
      claim('Trung bình của mẫu ghép nhóm (phút)',a+1.5*w,a+2*w,'Hai nhóm ngoài có cùng tần số và giá trị đại diện đối xứng qua giá trị đại diện nhóm giữa.'),
      claim('Phương sai của mẫu ghép nhóm',w*w/2,w*w,'Hai nhóm ngoài lệch trung bình 4 phút, mỗi nhóm chiếm 1/4 mẫu. Nhóm giữa không lệch.')
    ]];
  }],
  ['g12/review-integrals', 'tích phân', 'Độ dời có dấu và quãng đường', (i, r) => {
    const z=i+2, k=2*pickInt(r,1,5), s=k*z*z/2;
    return [`Một vật chuyển động trên trục thẳng. Vận tốc (m/s) là ${math(`v(t)=${k}(t-${z})`)} trong khoảng thời gian từ 0 đến ${number(2*z)} giây.`, [
      claim('Thời điểm vận tốc đổi dấu (giây)',z,2*z,'Giải phương trình v(t) = 0.'),
      claim('Độ dời của vật từ 0 đến ' + z + ' giây (m)',-s,s,'Tích phân vận tốc ở nửa đầu âm, có trị tuyệt đối bằng diện tích tam giác có đáy z và chiều cao kz.'),
      claim('Độ dời của vật trong toàn bộ khoảng thời gian (m)',0,2*s,'Hai tam giác có cùng diện tích và nằm ở hai phía của trục thời gian.'),
      claim('Quãng đường đi được trong toàn bộ khoảng thời gian (m)',2*s,s,'Tích phân trị tuyệt đối của vận tốc bằng tổng diện tích của hai tam giác.')
    ]];
  }]
];

function trueFalseBatches() {
  return new Map(families.map(([lesson, topic, dang, build]) => {
    const items = Array.from({ length: PER_FAMILY }, (_, i) => {
      const [q, facts] = build(i, rng(hash(lesson + '/' + i)));
      const mask = (i + hash(lesson)) % 16;
      const truth = facts.map((_, j) => Boolean(mask & (1 << j)));
      return {
        type: 'tf', level: 'VD', topic, dang, q,
        opts: facts.map(([yes, no], j) => truth[j] ? yes : no),
        key: truth.map((correct) => correct ? 'T' : 'F').join(''),
        expl: facts.map(([, , reason], j) => '**' + 'abcd'[j] + ') ' + (truth[j] ? 'Đúng.' : 'Sai.') + '** ' + reason).join('\n\n')
      };
    });
    return [lesson, items];
  }));
}

module.exports = { trueFalseBatches, BATCH, PER_FAMILY };
