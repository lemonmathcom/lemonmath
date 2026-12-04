'use strict';

module.exports = function ({ int, numeric }) {
  function comparePowers(r) {
    const base = int(r, 2, 5), n = int(r, 3, 6), offset = int(r, 1, 3);
    return numeric('So sánh hai luỹ thừa cùng cơ số rồi tính hiệu',
      `Hai bạn tính được $${base}^{${n}}$ và $${base}^{${n+offset}}$. Số lớn hơn gấp bao nhiêu lần số nhỏ hơn?`,
      base**offset,
      `Hai luỹ thừa có cùng cơ số $${base}>1$, nên số mũ lớn hơn cho giá trị lớn hơn. Chia hai luỹ thừa, ta được $${base}^{${n+offset}-${n}}=${base}^{${offset}}=${base**offset}$.`,
      [offset, base*n, base**(offset+1)]);
  }

  function mirrorThenMove(r) {
    const x = int(r, 3, 18), n = int(r, 2, x-1);
    return numeric('Xác định số đối rồi đọc tọa độ sau khi dịch trên trục số',
      `Điểm $A$ có tọa độ $${x}$ trên trục số. Lấy điểm $B$ có tọa độ là số đối của tọa độ $A$, rồi từ $B$ đi sang phải $${n}$ đơn vị đến $C$. Điểm $C$ có tọa độ bao nhiêu?`,
      n-x,
      `Tọa độ $B$ là $-${x}$. Đi sang phải làm tọa độ tăng thêm $${n}$, nên tọa độ $C$ là $-${x}+${n}=${n-x}$.`,
      [x+n, x-n, -x-n]);
  }

  function synchronizeSignals(r) {
    const k = int(r, 2, 8), p = int(r, 2, 6), n = int(r, 2, 4);
    const period = p*(p+1)*k;
    return numeric('Dùng bội chung nhỏ nhất để tìm một lần trùng khác lần đầu',
      `Hai đèn bắt đầu nháy cùng lúc. Sau đó một đèn nháy mỗi $${p*k}$ giây, đèn kia mỗi $${(p+1)*k}$ giây. Sau bao nhiêu giây kể từ lúc bắt đầu thì chúng nháy cùng nhau lần thứ $${n}$ nếu tính cả lần lúc bắt đầu?`,
      period*(n-1),
      `Hai số $${p},${p+1}$ nguyên tố cùng nhau, nên bội chung nhỏ nhất của $${p*k}$ và $${(p+1)*k}$ bằng $${period}$. Sau mỗi $${period}$ giây hai đèn lại trùng một lần. Tính cả mốc $0$, lần thứ $${n}$ xảy ra sau $${n-1}$ chu kì, tức $${period*(n-1)}$ giây.`,
      [period*n, (2*p+1)*k*(n-1), period*(n+1)]);
  }

  function interiorAngles(r) {
    const d = int(r, 12, 68), excess = d*2;
    return numeric('Dùng tổng hai góc trong cùng phía để kiểm tra hai đường song song',
      `Một đường thẳng cắt hai đường thẳng khác. Trong một cặp góc trong cùng phía, góc lớn hơn góc nhỏ đúng $${excess}^\\circ$. Nếu hai đường bị cắt song song thì góc nhỏ phải bằng bao nhiêu độ?`,
      90-d,
      `Hai góc trong cùng phía của hai đường thẳng song song có tổng $180^\\circ$. Biết hiệu là $${excess}^\\circ$, góc nhỏ bằng $(180-${excess}):2=${90-d}^\\circ$.`,
      [90+d, 180-excess, d]);
  }

  function orderRepeating(r) {
    const a = int(r, 2, 6), b = a+int(r, 1, 3), c = int(r, 1, 7);
    return numeric('So sánh số thập phân tuần hoàn khi ba chữ số đầu giống nhau',
      `So sánh $A=0{,}\\overline{${a}${b}}$ và $B=0{,}${a}${b}${a}\\overline{${c}}$. Trong hai số này, chữ số thứ tư sau dấu phẩy của số lớn hơn là bao nhiêu?`,
      Math.max(b,c),
      `Ba chữ số đầu sau dấu phẩy đều là $${a},${b},${a}$. Chữ số thứ tư của $A$ là $${b}$, của $B$ là $${c}$. ${b===c ? 'Hai chữ số thứ tư bằng nhau và hai số khác nhau tại chữ số thứ năm, nhưng chữ số cần tìm vẫn là ' + b + '.' : 'Số lớn hơn có chữ số thứ tư lớn hơn, bằng ' + Math.max(b,c) + '.'}`,
      [a, Math.min(b,c), (b+c+1)%10]);
  }

  function anglesParallelogram(r) {
    const d = 2 * int(r, 6, 24);
    return numeric('Tính góc tạo bởi cạnh đối và đường phân giác trong hình bình hành',
      `Hình bình hành $ABCD$ có góc $A$ lớn hơn góc $B$ đúng $${2*d}^\\circ$. Tia phân giác của góc $DAB$ cắt đường thẳng $CD$ tại $M$. Tính góc nhọn giữa hai đường thẳng $AM$ và $CD$.`,
      (90+d)/2,
      `Hai góc kề của hình bình hành có tổng $180^\\circ$, nên $\\widehat A=(180+${2*d}):2=${90+d}^\\circ$. Vì $AM$ là tia phân giác, góc $MAB$ bằng $${(90+d)/2}^\\circ$. Vì $CD$ song song với $AB$, góc nhọn giữa $AM$ và $CD$ bằng góc $MAB$.`,
      [(90-d)/2, 90+d, 180-(90+d)/2]);
  }

  function rectangleSplit(r) {
    const a = int(r, 4, 13), b = int(r, 3, a-1), h = int(r, 3, 12);
    return numeric('Tính chu vi hình chữ nhật còn lại sau khi cắt một dải',
      `Một hình chữ nhật có chu vi $${2*(a+h)}$ cm. Cắt bỏ một dải hình chữ nhật có chiều rộng $${b}$ cm chạy dọc trọn một cạnh, bằng nhát cắt song song với cạnh ấy. Chu vi hình chữ nhật còn lại bằng bao nhiêu xentimét?`,
      2*(a-b+h),
      `Một kích thước của hình giữ nguyên, kích thước kia giảm $${b}$ cm. Do đó chu vi giảm $2\\cdot${b}=${2*b}$ cm và còn $${2*(a+h)}-${2*b}=${2*(a-b+h)}$ cm.`,
      [2*(a+h)-b, 2*(b+h), (a-b)*h]);
  }

  function crossedDistances(r) {
    const a = int(r, 2, 7), b = int(r, 2, 9), m = int(r, 2, 7), n = m+int(r, 1, 5);
    return numeric('Dùng hệ quả Thalès để chuyển tỉ số giữa hai cạnh',
      `Trong tam giác $ABC$, đường thẳng qua $M$ trên $AB$ và song song với $BC$ cắt $AC$ tại $N$. Biết $AM=${a*m}$ cm, $MB=${b*m}$ cm và $NC=${b*n}$ cm. Tính $AN$ theo xentimét.`,
      a*n,
      `Theo định lí Thalès, $AN/NC=AM/MB=${a}/${b}$. Với $NC=${b*n}$ cm, suy ra $AN=${b*n}\\cdot${a}/${b}=${a*n}$ cm.`,
      [a*m, (a+b)*n, b*m]);
  }

  function orderBounds(r, hard = false) {
    const a = int(r, 2, 8), b = int(r, 2, 7), u = int(r, 2, 8), v = int(r, 3, 9);
    const target = a*u+b*v;
    if (hard) {
      return numeric('Kết hợp hai cận liên hệ để tìm giá trị nhỏ nhất',
        `Cho các số thực $x,y$ thỏa $x\\ge ${u}$ và $y-x\\ge ${v}$. Tìm giá trị nhỏ nhất của $${a}x+${b}y$.`,
        target+b*u,
        `Viết biểu thức thành $${a+b}x+${b}(y-x)$. Cả hai hệ số dương, nên giá trị không nhỏ hơn $${a+b}\\cdot${u}+${b}\\cdot${v}=${target+b*u}$. Hai cận đạt đồng thời tại $x=${u},y=${u+v}$, nên đây là giá trị nhỏ nhất.`,
        [target, target+b*v, a*u-b*v]);
    }
    return numeric('Dùng hai cận để tìm giá trị lớn nhất của một hiệu',
      `Cho $x\\le ${u}$ và $y\\ge ${v}$. Tìm giá trị lớn nhất của $${a}x-${b}y$.`,
      a*u-b*v,
      `Nhân điều kiện thứ nhất với $${a}$ và điều kiện thứ hai với $-${b}$, ta có $${a}x\\le${a*u}$ và $-${b}y\\le-${b*v}$. Cộng lại được cận trên $${a*u-b*v}$, đạt tại $x=${u},y=${v}$.`,
      [target, b*v-a*u, a*u-v]);
  }

  function moveCircle(r, hard = false) {
    const larger = int(r, 7, 13), smaller = int(r, 2, 5), gap = larger-smaller;
    const outer = larger+smaller;
    if (hard) {
      const start = gap-1, stop = outer+int(r, 2, 8);
      return numeric('Đếm các khoảng cách nguyên để hai đường tròn không có điểm chung',
        `Hai đường tròn có bán kính $${larger}$ cm và $${smaller}$ cm. Khoảng cách giữa hai tâm là số nguyên từ $${start}$ đến $${stop}$ cm, kể cả hai đầu. Có bao nhiêu giá trị để hai đường tròn không có điểm chung?`,
        1+stop-outer,
        `Hai đường tròn không có điểm chung khi khoảng cách nhỏ hơn hiệu hai bán kính $${gap}$ hoặc lớn hơn tổng $${outer}$. Trong khoảng đã cho, trường hợp đầu có đúng $${start}$ cm. Trường hợp sau có $${stop-outer}$ số nguyên từ $${outer+1}$ đến $${stop}$. Tổng là $${1+stop-outer}$.`,
        [stop-outer, stop-outer+2, 2*smaller-1]);
    }
    const d = int(r, 1, 6);
    return numeric('Tính quãng dịch chuyển để hai đường tròn vừa tiếp xúc ngoài',
      `Hai đường tròn bán kính $${larger}$ cm và $${smaller}$ cm có hai tâm trên một đường thẳng và cách nhau $${outer+d}$ cm. Giữ tâm thứ nhất cố định, dịch tâm thứ hai về phía tâm thứ nhất theo đường đó. Phải dịch bao nhiêu xentimét để hai đường tròn vừa tiếp xúc ngoài?`,
      d,
      `Tiếp xúc ngoài xảy ra khi khoảng cách hai tâm bằng tổng hai bán kính, tức $${outer}$ cm. Vậy cần giảm khoảng cách đi $${outer+d}-${outer}=${d}$ cm.`,
      [outer, outer+d-gap, d+smaller]);
  }

  return {
    'g6/powers-natural-exponents': { VD: comparePowers },
    'g6/set-of-integers': { VD: mirrorThenMove },
    'g6/lowest-common-multiple': { VD: synchronizeSignals },
    'g7/identifying-parallel-lines': { VD: interiorAngles },
    'g7/recurring-decimals': { VD: orderRepeating },
    'g8/parallelograms': { VD: anglesParallelogram },
    'g8/rectangles': { VD: rectangleSplit },
    'g8/thales-theorem-triangle': { VD: crossedDistances },
    'g9/inequalities-and-properties': { VD: orderBounds, VDC: (r) => orderBounds(r, true) },
    'g9/two-circle-positions': { VD: moveCircle, VDC: (r) => moveCircle(r, true) }
  };
};

