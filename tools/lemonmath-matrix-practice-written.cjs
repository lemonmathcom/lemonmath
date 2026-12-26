'use strict';

const { exercise, written, fmt } = require('./lemonmath-matrix-practice-content.cjs');

const item = (label, answer, ...criteria) => written(label, answer, criteria);
function radicals(n) {
  const a=2+n%6,b=a+1,t=(a+1)**2;
  return exercise(`Với x ≥ 0, xét A = (x − ${a*a})/(√x − ${a}).`,
    item(`Tìm điều kiện xác định và tính A khi x = ${t}.`,`Điều kiện: x ≥ 0 và x ≠ ${a*a}. Tại x = ${t}, mẫu bằng 1 và A = ${2*a+1}.`,
      'Nêu đúng điều kiện.', 'Tính đúng giá trị với điều kiện thỏa mãn.'),
    item('Rút gọn A.',`Phân tích x − ${a*a} = (√x − ${a})(√x + ${a}). Khi mẫu khác 0 ta thu được A = √x + ${a}.`,
      'Phân tích hiệu hai bình phương.', 'Khử nhân tử với điều kiện khác 0.'),
    item(`Tìm mọi x nguyên sao cho A nguyên và ${a} ≤ A ≤ ${a+3}.`,
      `A nguyên khi √x nguyên. Trong khoảng đang xét, √x ∈ {0, 1, 2, 3}. Các x ứng viên là 0, 1, 4, 9. ${a<=3 ? 'Bỏ x = '+a*a+' vì không thuộc miền xác định.' : 'Mọi ứng viên đều thuộc miền xác định.'}`,
      'Giải thích vì sao căn phải nguyên.', 'Liệt kê ứng viên và kiểm tra điểm loại.'));
}

function quadratic(n) {
  const a=n+2,b=a+2,s=a+b,p=a*b;
  return exercise(`Cho phương trình x² − ${s}x + ${p} = 0, gọi hai nghiệm là x₁ và x₂ nếu tồn tại.`,
    item('Giải thích vì sao phương trình có hai nghiệm thực phân biệt.', 'Biệt thức Δ = 4 > 0 nên phương trình có hai nghiệm thực phân biệt.',
      'Tính đúng biệt thức.', 'Kết luận từ dấu của biệt thức.'),
    item('Không giải phương trình, tính x₁² + x₂².',`Viète cho x₁ + x₂ = ${s}, x₁x₂ = ${p}. Vậy x₁² + x₂² = ${s}² − 2 × ${p} = ${a*a+b*b}.`,
      'Nêu tổng và tích đúng.', 'Tính biểu thức theo tổng và tích.'));
}

function systems(n) {
  const x=9+n,y=6+n%6,a=4+n%5,b=a+4,count=x+y,paid=a*x+b*y;
  return exercise(`Có ${count} vé tham quan, gồm vé học sinh ${a} nghìn đồng và vé người lớn ${b} nghìn đồng. Tổng thu ${paid} nghìn đồng.`,
    item('Tìm số vé mỗi loại và kiểm tra.',`Gọi x, y là số vé học sinh và người lớn, với x, y nguyên không âm. Hệ là x + y = ${count}, ${a}x + ${b}y = ${paid}. Trừ ${a} lần phương trình đầu khỏi phương trình sau được 4y = ${4*y}. Suy ra y = ${y}, x = ${x}. Các giá trị thỏa tổng vé và tổng tiền đã cho.`,
      'Nêu ẩn và điều kiện.', 'Lập đúng hệ từ số vé và tổng tiền.', 'Giải và thế lại để kiểm tra.'));
}

function circleProof(n) {
  const scale=1+n%4,u=scale*(3+n%3),v=2*u;
  return exercise(`Cho đường tròn đường kính AB, C thuộc đường tròn và khác A, B. Gọi H là chân đường vuông góc từ C xuống AB. Biết AH = ${u} cm, BH = ${v} cm.`,
    item('Chứng minh ABC vuông tại C.', 'Góc ACB chắn đường kính AB nên bằng 90°.',
      'Xác định cung chắn bởi góc nội tiếp.', 'Suy ra góc ACB bằng 90°.'),
    item('Chứng minh CH² = AH × BH.', 'Hai tam giác AHC và CHB cùng vuông tại H. Góc HAC và HCB cùng phụ với góc ACB chia bởi CH tại C, cụ thể góc HAC = 90° − góc ABC = góc HCB. Do đó ΔAHC ∼ ΔCHB, suy ra AH/CH = CH/BH.',
      'Chỉ đúng hai cặp góc tương ứng.', 'Lập tỉ số và chứng minh hệ thức.'),
    item('Tính diện tích ABC theo độ dài đã cho.',`CH = √(${u} × ${v}) = ${u}√2 cm. AB = ${u+v} cm. Diện tích bằng AB × CH / 2 = (${(u+v)*u}√2)/2 cm².`,
      'Tính CH và AB.', 'Tính diện tích đúng, ghi đơn vị.'));
}

function tank(n) {
  const r=3+n%5,h=10+n,batch=2+n%5,v=r*r*h,c=4*batch;
  return exercise(`Bể hình trụ có bán kính ${r} dm, chiều cao ${h} dm. Dùng π = 3,14 và 1 dm³ = 1 lít. Mỗi lần bơm được tối đa ${c} lít.`,
    item('Tính dung tích của bể.',`V = πr²h = 3,14 × ${v} = ${fmt(Number((3.14*v).toFixed(2)))} lít.`,
      'Dùng đúng bán kính và chiều cao.','Kết quả đúng theo lít.'),
    item('Tìm số lần bơm ít nhất để làm đầy bể.',`Chia ${fmt(Number((3.14*v).toFixed(2)))} cho ${c}, rồi làm tròn lên. Cần ${Math.ceil(3.14*v/c)} lần bơm.`,
      'Chia dung tích cho lượng bơm mỗi lượt.', 'Làm tròn lên và giải thích lượt cuối có thể ít hơn.'));
}

function grouped(n) {
  const a=n+10,f=3+n%5,g=6+n%8,h=9+n%6,N=f+g+h;
  return exercise(`Có ${N} học sinh với thời lượng đọc, tính theo phút. Bảng ghép nhóm gồm [${a}; ${a+5}) có ${f} em, [${a+5}; ${a+10}) có ${g} em và [${a+10}; ${a+15}) có ${h} em.`,
    item('Tính tần số tương đối của nhóm đầu, cho kết quả dưới dạng phân số.',`Tần số tương đối là số học sinh trong nhóm chia cho tổng, bằng ${f}/${N}.`,
      'Xác định đúng mẫu số.', 'Nêu phân số đúng hoặc phân số rút gọn tương đương.'),
    item(`Rút ngẫu nhiên một phiếu trong ${N} phiếu cùng khả năng, mỗi em có một phiếu. Tính xác suất chọn em đọc ít nhất ${a+5} phút.`,
      `Có ${g}+${h}=${g+h} phiếu thuận lợi trong ${N} phiếu. Xác suất là ${g+h}/${N}.`,
      'Chọn cả hai nhóm thỏa điều kiện.', 'Lập đúng tỉ số xác suất.'));
}

function experimental(n) {
  const a=10+n,b=2*a,s=3+n%4,t=s+2,p=4+n%5;
  return exercise(`Lan gieo xúc xắc ${a} lần, được mặt 6 đúng ${s} lần và mặt 5 đúng ${p} lần. Minh gieo ${b} lần, được mặt 6 đúng ${t} lần.`,
    item('Ghi số lượt mặt 5 hoặc 6 của Lan và số lượt còn lại.',`Hai kết quả không xảy ra cùng lượt. Có ${p+s} lượt mặt 5 hoặc 6 và còn ${a-p-s} lượt.`,
      'Cộng đúng số lượt của hai kết quả.', 'Tính đúng phần còn lại.'),
    item('Tính xác suất thực nghiệm ra mặt 6 của mỗi bạn.',`Lan có ${s}/${a}, Minh có ${t}/${b}. Dùng số lần thử của từng bạn làm mẫu số.`,
      'Lập đúng cả hai tỉ số.', 'Giải thích mẫu số theo cỡ mẫu.'),
    item('Bạn nào có tỉ lệ ra mặt 6 lớn hơn?',`Quy đồng, tỉ lệ Lan là ${2*s}/${b}, cao hơn ${t}/${b} của Minh.`,
      'So sánh hai tỉ lệ theo cùng mẫu hoặc cách tương đương.', 'Kết luận đúng về tỉ lệ dựa trên dữ liệu.'));
}

function parabola(n) {
  const a=1+n%3,k=n+2;
  return exercise(`Cho parabol (P): y = ${a}x².`,
    item('Lập bảng từ x = −2 đến x = 2 và vẽ đồ thị.',`Các tung độ là ${4*a}, ${a}, 0, ${a}, ${4*a}. Vẽ qua năm điểm, đối xứng qua Oy, đỉnh O và mở lên.`,
      'Tính đúng các giá trị trong bảng.', 'Vẽ đúng trục, đỉnh và dạng đồ thị.'),
    item(`Tìm tất cả điểm trên (P) có tung độ ${a*k*k}.`,`Giải ${a}x² = ${a*k*k}, được x = ±${k}. Hai điểm là (−${k}; ${a*k*k}) và (${k}; ${a*k*k}).`,
      'Tìm đủ hai hoành độ.', 'Ghi đúng cả hai tọa độ.'));
}

function fees(n) {
  const a=4+n,b=5+n%3,x=8+n;
  return exercise(`Một lớp thuê thiết bị với phí cố định ${a} nghìn đồng và phí theo giờ ${b} nghìn đồng. Số giờ thuê x là số nguyên không âm.`,
    item('Viết công thức chi phí theo x.',`T(x) = ${a} + ${b}x, đơn vị nghìn đồng, với x nguyên không âm.`,
      'Có đủ chi phí cố định và chi phí theo giờ.', 'Viết đúng miền và đơn vị.'),
    item(`Với ngân sách ${a+b*x+1} nghìn đồng, thuê tối đa bao nhiêu giờ?`,
      `Giải ${a} + ${b}x ≤ ${a+b*x+1} suy ra x ≤ ${x} + 1/${b}. Do x nguyên, tối đa ${x} giờ.`,
      'Lập và giải đúng bất phương trình.', 'Chọn số nguyên lớn nhất thỏa điều kiện.'));
}

function workers(n) {
  const total=11+n,period=3+n%4,target=total*period, limit=5+n%3,result=Math.ceil(target/limit);
  return exercise(`Công việc cần đúng ${target} ngày-công, mỗi người làm tối đa ${limit} ngày với năng suất như nhau.`,
    item('Tìm số người ít nhất để xong việc và giải thích khả thi.',`Với x người cần có ${limit}x ≥ ${target}, nên x ≥ ${target}/${limit}. Chọn số nguyên nhỏ nhất là ${result}. Ít hơn một người sẽ không đủ ngày-công. Với ${result} người, có thể bố trí người cuối làm phần còn lại từ 1 đến ${limit} ngày.`,
      'Thiết lập điều kiện và tìm đúng nghiệm nguyên nhỏ nhất.', 'Chứng minh cận dưới và cách đạt cận.'));
}

const combine = (title, parts) => ({
  prompt: title + '\n\n' + parts.map(({prompt}) => prompt).join('\n\n'),
  steps: parts.flatMap(({steps}) => steps)
});
function paper(id, n) {
  const hanoi = id==='ha-noi';
  const blocks = hanoi ? [
    [grouped(n),[75,75]],
    [radicals(n),[50,50,50]],
    [combine('Hai tình huống độc lập.',[systems(n),quadratic(n)]),[100,50,100]],
    [combine('Hai bài toán hình học độc lập.',[tank(n),circleProof(n)]),[75,75,75,100,75]],
    [workers(n),[50]]
  ] : [
    [parabola(n),[100,50]],
    [quadratic(n),[50,50]],
    [experimental(n),[50,50,50]],
    [fees(n),[50,50]],
    [tank(n),[50,50]],
    [systems(n),[100]],
    [circleProof(n),[75,100,125]]
  ];
  const sections = blocks.map(([block, points]) => ({
    ...block, steps: block.steps.map((step,i) => ({ ...step, score: points[i] }))
  }));
  return { title: hanoi ? 'Vào 10 Hà Nội' : 'Vào 10 TP.HCM', minutes:120, sections };
}

const skills = {
  'V10-01': radicals, 'V10-03': quadratic, 'V10-04': systems, 'V10-05': workers,
  'V10-06': circleProof, 'V10-07': tank, 'V10-09': grouped, 'V10-11': experimental,
  'V10-12': n => {
    const { prompt,steps }=radicals(n);
    return exercise(prompt, ...steps.slice(1));
  },
  'V10-13': n => {
    const { prompt,steps }=circleProof(n);
    return exercise(prompt, ...steps.slice(0,2));
  },
  'L9-05': systems
};

module.exports = { skills, paper };
