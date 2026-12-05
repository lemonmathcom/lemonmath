'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function examArea(r, hard = false) {
    const a = int(r, 2, 7), b = int(r, 2, 8), h = int(r, 1, 6);
    if (hard) {
      return numeric('Tính diện tích nằm giữa một dây cung ngang và đồ thị bậc hai',
        `Hai đồ thị $y=${a}(x-${h})^2$ và $y=${a*b*b}$ bao một hình phẳng. Gọi $S$ là diện tích của hình phẳng. Tính $3S$.`,
        4*a*b**3,
        `Giao điểm có $x=${h-b}$ hoặc $x=${h+b}$. Đặt $t=x-${h}$. Hiệu hai tung độ là $${a}(${b*b}-t^2)$, chẵn và không âm trên đoạn $[-${b};${b}]$. Tích phân bằng $2\\cdot ${a}\\displaystyle\\int_0^{${b}}(${b*b}-t^2)\\,dt=${f(4*a*b**3,3)}$. Do đó $3S=${4*a*b**3}$.`,
        [2*a*b**3/3,2*a*b**3,4*a*b*b]);
    }
    return numeric('Tính tích phân của tổng một hạng tử lẻ và một hằng số',
      `Tính $\\displaystyle\\int_{-${b}}^{${b}}(${a}x^3+${h})\\,dx$.`,
      2*b*h,
      `Hạng tử $${a}x^3$ là hàm lẻ nên tích phân trên đoạn đối xứng bằng $0$. Phần hằng số cho $${h}\\cdot 2\\cdot ${b}=${2*b*h}$.`,
      [b*h,2*b*a,2*b*(h+a)]);
  }

  function examConditional(r, hard = false) {
    const a = int(r, 3, 8), b = int(r, 2, 7), c = int(r, 3, 9);
    if (hard) {
      const total = a+b+c;
      const good = a*c, {n,d} = Q(good,c*(a+b));
      return numeric('Thu hẹp không gian mẫu theo đúng một lựa chọn từ nhóm đã biết',
        `Có $${a}$ thẻ đỏ, $${b}$ thẻ vàng và $${c}$ thẻ xanh. Rút đồng thời hai thẻ. Biết trong hai thẻ có đúng một thẻ xanh. Xác suất thẻ còn lại màu đỏ là phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Biến cố điều kiện có $${c}\\cdot(${a}+${b})=${c*(a+b)}$ cặp. Trong đó có $${c}\\cdot ${a}=${good}$ cặp đỏ–xanh. Chia hai số và rút gọn được $${f(n,d)}$, nên $m+n=${n+d}$.`,
        [n,d,total]);
    }
    const {n,d} = Q(a,a+b);
    return numeric('Tính xác suất có điều kiện bằng cách bỏ nhóm đã bị loại',
      `Hộp có $${a}$ thẻ đỏ, $${b}$ thẻ vàng và $${c}$ thẻ xanh. Rút một thẻ, biết thẻ ấy không xanh. Viết xác suất rút thẻ đỏ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Khi biết thẻ không xanh, chỉ còn $${a+b}$ khả năng đồng xác suất. Trong đó có $${a}$ thẻ đỏ, nên xác suất là $${f(a,a+b)}=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
      [a+b,a+c,d]);
  }

  function examVector(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9), c = int(r, 2, 7), t = int(r, 2, 6);
    return numeric('Dùng tích vô hướng để xác định một điểm trên trục có góc vuông',
      `Trong không gian $Oxyz$, cho $A(${a};${b};${c})$ và $B(${a+t};${b};${c})$. Lấy $M$ trên trục $Ox$ sao cho $AM\\perp AB$. Tính hoành độ của $M$ cộng với bình phương độ dài $AM$.`,
      a+b*b+c*c,
      `Vectơ $\\overrightarrow{AB}$ có tọa độ $(${t};0;0)$. Gọi $M(x;0;0)$, tích vô hướng $\\overrightarrow{AM}\\cdot\\overrightarrow{AB}=${t}(x-${a})$. Tích này bằng $0$ khi $x=${a}$. Lúc đó $AM^2=${b}^2+${c}^2=${b*b+c*c}$. Tổng cần tìm bằng $${a+b*b+c*c}$.`,
      [a,b*b+c*c,a+b+c]);
  }

  function asymptoteIntercept(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), c = int(r, 1, 7);
    const remainder = b-a*a*c;
    const numerator = a*a+'x'+(remainder<0?remainder:'+'+remainder);
    return numeric('Dùng hai tiệm cận để tìm khoảng cách từ giao điểm đến một điểm đã biết',
      `Cho đồ thị $y=${f(numerator,'x-'+c)}$. Gọi $I$ là giao điểm hai đường tiệm cận. Tính bình phương khoảng cách từ $I$ đến điểm $(0;0)$.`,
      c*c+a**4,
      `Viết hàm số thành $${a*a}+${f(b,'x-'+c)}$. Vì tử phần phân thức khác $0$, tiệm cận đứng là $x=${c}$ và tiệm cận ngang là $y=${a*a}$. Giao điểm là $(${c};${a*a})$, nên bình phương khoảng cách bằng $${c*c+a**4}$.`,
      [c*c+a*a,c+a*a,c*c+b*b]);
  }

  function spaceBox(r) {
    const a = int(r, 2, 9), b = int(r, 2, 8), c = int(r, 2, 9);
    return numeric('Dùng trung điểm đường chéo để tính khoảng cách giữa tâm và một điểm ngoài',
      `Hình hộp chữ nhật $ABCD.A'B'C'D'$ trong $Oxyz$ có $A(0;0;0)$, $B(${2*a};0;0)$, $D(0;${2*b};0)$, $A'(0;0;${2*c})$. Gọi $I$ là giao điểm các đường chéo của hình hộp. Tính $IP^2$ với $P(${2*a};0;-${c})$.`,
      a*a+b*b+4*c*c,
      `Đỉnh đối diện $A$ là $C'(${2*a};${2*b};${2*c})$. Do đó $I(${a};${b};${c})$ là trung điểm $AC'$. Vectơ $\\overrightarrow{IP}$ có tọa độ $(${a};-${b};-${2*c})$, nên $IP^2=${a}^2+${b}^2+${2*c}^2=${a*a+b*b+4*c*c}$.`,
      [a*a+b*b+c*c,4*a*a+b*b+c*c,a+b+2*c]);
  }

  function parallelLine(r) {
    const a = int(r, 2, 8), b = int(r, 2, 7), c = int(r, 3, 8);
    const p = int(r, 2, 7), k = int(r, 2, 6);
    return numeric('Lập đường thẳng song song qua một điểm rồi áp một điều kiện tọa độ',
      `Đường thẳng $d$ đi qua hai điểm $A(${a};${b};${c})$ và $B(${a+2};${b+p};${c+1})$. Đường thẳng $d'$ đi qua $P(0;${c};${a})$ và song song với $d$. Tìm tung độ điểm trên $d'$ có hoành độ $${2*k}$.`,
      c+k*p,
      `Vectơ chỉ phương của $d$ là $(2;${p};1)$, cũng là vectơ chỉ phương của $d'$. Tham số hóa từ $P$ cho $x=2t$ và $y=${c}+${p}t$. Từ $x=${2*k}$ suy ra $t=${k}$, nên tung độ là $${c+k*p}$.`,
      [b+k*p,c+k,c+2*k*p]);
  }

  return {
    'g12/practice-paper-thpt-2': { VD: examArea, VDC: (r) => examArea(r, true) },
    'g12/practice-paper-thpt-3': { VD: examConditional, VDC: (r) => examConditional(r, true) },
    'g12/practice-paper-thpt-1': { VDC: examVector },
    'g12/asymptotes': { VDC: asymptoteIntercept },
    'g12/coordinate-system-space': { VDC: spaceBox },
    'g12/line-equation-space': { VDC: parallelLine }
  };
};
