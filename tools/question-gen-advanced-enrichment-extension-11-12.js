'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function planeLengths(r, hard = false) {
    const a = int(r, 3, 8), b = int(r, 4, 10), h = int(r, 4, 14);
    if (hard) {
      const k = int(r, 2, 5);
      return numeric('Tính khoảng cách từ đỉnh đến cạnh đối bằng hai thành phần vuông góc',
        `Cho hình chóp $S.ABC$ có $SA\\perp(ABC)$ và đáy $ABC$ vuông tại $B$. Biết $AB=${a*k}$ cm, $BC=${b*k}$ cm, $SA=${h}$ cm. Tính bình phương khoảng cách từ $S$ đến đường thẳng $BC$, theo cm².`,
        (a*k)**2+h*h,
        `$BC$ vuông góc với $AB$ và vuông góc với phương $SA$, nên $BC$ vuông góc mặt phẳng $(SAB)$. Vậy $SB\\perp BC$ và $B$ là hình chiếu của $S$ trên $BC$. Trong tam giác $SAB$ vuông tại $A$, $SB^2=${a*k}^2+${h}^2=${(a*k)**2+h*h}$.`,
        [(b*k)**2+h*h,(a*k)**2+(b*k)**2,(a*k+h)**2]);
    }
    return numeric('Tìm khoảng cách giữa hai mặt đáy từ thể tích lăng trụ đứng',
      `Một lăng trụ đứng có đáy hình chữ nhật với hai cạnh $${a}$ và $${b}$ cm. Thể tích là $${a*b*h}$ cm³. Tính khoảng cách giữa hai mặt phẳng đáy, theo cm.`,
      h,
      `Vì lăng trụ đứng, khoảng cách chính là chiều cao. Diện tích đáy bằng $${a}\\cdot ${b}=${a*b}$ cm². Chia thể tích cho diện tích đáy được $${h}$ cm.`,
      [a*b,a*h,b*h]);
  }

  function slicingDistance(r) {
    const a=int(r,2,7), b=int(r,2,8), u=int(r,2,7), k=int(r,2,5);
    return numeric('Kết hợp tỉ số trên cát tuyến với chiều dài hai đoạn liên tiếp để tìm độ dày giữa các mặt phẳng',
      `Ba mặt phẳng song song lần lượt cắt đường thẳng $d$ tại $A,B,C$, và cắt đường thẳng $d'$ tại $P,Q,R$. Biết $AB=${a*u}$ cm, $AC=${(a+b)*u}$ cm. Trên $d'$, đoạn $QR$ dài $${b*k}$ cm. Tính tổng $PQ+PR$ theo cm.`,
      (2*a+b)*k,
      `Trên $d$, có $BC=${(a+b)*u}-${a*u}=${b*u}$ cm. Do ba mặt phẳng song song, $PQ/QR=AB/BC$, nên $PQ=${a*k}$ cm và $PR=${(a+b)*k}$ cm. Tổng $PQ+PR$ bằng $${(2*a+b)*k}$ cm.`,
      [(a+b)*k,2*a*k,(2*a+b)*k+1]);
  }

  function conditionalBox(r, hard = false) {
    const a = int(r,3,9), b = int(r,2,8), c = int(r,2,7);
    if (hard) {
      const { n, d } = Q(2*a*b,(a+b+c)*(a+b+c-1)-c*(c-1));
      return numeric('Tính xác suất có điều kiện khi loại trường hợp hai thẻ cùng thuộc một nhóm',
        `Hộp có $${a}$ thẻ đỏ, $${b}$ thẻ xanh và $${c}$ thẻ vàng. Rút đồng thời hai thẻ ngẫu nhiên. Biết hai thẻ không đồng thời màu vàng. Xác suất lấy một thẻ đỏ và một thẻ xanh là phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Đặt tổng số thẻ là $N=${a+b+c}$. Số cặp không đồng thời vàng là $\\binom N2-\\binom{${c}}2$. Trong số ấy, có $${a}\\cdot ${b}=${a*b}$ cặp gồm một thẻ đỏ và một thẻ xanh. Chia hai số rồi rút gọn được $${f(n,d)}$. Vậy $m+n=${n+d}$.`,
        [n,d,a+b+c]);
    }
    const { n, d } = Q(b,a+b+c);
    return numeric('Tính xác suất từ ba nhóm đồng khả năng ở cấp độ từng phần tử',
      `Hộp có $${a}$ thẻ đỏ, $${b}$ thẻ xanh và $${c}$ thẻ vàng. Rút một thẻ ngẫu nhiên. Viết xác suất rút thẻ xanh dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Có $${b}$ thẻ xanh trên tổng $${a+b+c}$ thẻ. Vì từng thẻ có cùng khả năng được rút, xác suất là $${f(b,a+b+c)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
      [n,d,b+a+b+c+1]);
  }

  function examTangent(r) {
    const a=int(r,2,8), b=int(r,2,6), k=int(r,1,7);
    return numeric('Tìm hoành độ của cả hai tiếp điểm có cùng hệ số góc rồi so tung độ',
      `Cho đồ thị $y=x^3-${3*a*a}x+${k}$. Có hai tiếp tuyến cùng hệ số góc $${3*(b*b-a*a)}$. Tính giá trị tuyệt đối của hiệu hai tung độ tiếp điểm.`,
      2*b*Math.abs(b*b-3*a*a),
      `Đạo hàm bằng $3x^2-${3*a*a}$. Đặt bằng hệ số góc đã cho, được $x^2=${b*b}$, tức $x=\\pm ${b}$. Khi trừ hai tung độ, số hạng hằng triệt tiêu và phần lẻ nhân đôi. Giá trị tuyệt đối là $2\\cdot ${b}\\cdot |${b*b}-${3*a*a}|=${2*b*Math.abs(b*b-3*a*a)}$.`,
      [2*b,2*b**3,2*b*(b*b+3*a*a)]);
  }

  return {
    'g11/distances-space': { VD: planeLengths, VDC: r=>planeLengths(r,true) },
    'g11/parallel-planes': { VDC: slicingDistance },
    'g12/practice-paper-thpt-2': { VD: conditionalBox, VDC: r=>conditionalBox(r,true) },
    'g12/practice-paper-thpt-1': { VDC: examTangent }
  };
};
