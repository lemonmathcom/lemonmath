'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function setIntersection(r) {
    const a = int(r, 4, 11), length = int(r, 4, 9), shift = int(r, 1, length - 2);
    const b = a + shift, end = a + length - 1;
    return numeric('Đếm phần tử chỉ thuộc một trong hai tập hợp',
      `Cho tập hợp $A$ gồm các số tự nhiên từ $${a}$ đến $${end}$ và tập hợp $B$ gồm các số tự nhiên từ $${b}$ đến $${b + length - 1}$. Có bao nhiêu số thuộc đúng một trong hai tập hợp?`,
      2 * shift,
      `Phần chung gồm các số từ $${b}$ đến $${end}$. Chỉ thuộc $A$ là các số từ $${a}$ đến $${b - 1}$, có $${shift}$ số. Chỉ thuộc $B$ là các số từ $${end + 1}$ đến $${b + length - 1}$, cũng có $${shift}$ số. Tổng cộng $${2 * shift}$ số.`,
      [shift, length, length + shift]);
  }

  function exponentialMean(r) {
    const base = int(r, 3, 7), a = int(r, 3, 9), shift = int(r, 2, 6);
    return numeric('Đưa hai lũy thừa về cùng cơ số rồi xác định số mũ',
      `Với $n$ là số tự nhiên, biết $${base}^{n}=(${base}^{2})^{${a}}\\cdot(${base}^{3})^{${shift}}$. Tìm số tự nhiên $k$ sao cho $${base}^{n}:${base}^{${a + shift}}=${base}^{k}$.`,
      a + 2 * shift,
      `Vế phải của đẳng thức đầu là $${base}^{${2 * a}}\\cdot${base}^{${3 * shift}}=${base}^{${2 * a + 3 * shift}}$, nên $n=${2 * a + 3 * shift}$. Khi chia hai lũy thừa cùng cơ số, lấy số mũ của số bị chia trừ số mũ của số chia, được $k=${2 * a + 3 * shift}-${a + shift}=${a + 2 * shift}$.`,
      [2 * a + 3 * shift, a + shift, 2 * a + shift]);
  }

  function reflectionBoundary(r) {
    const width = int(r, 4, 10), height = int(r, 3, 8), blank = int(r, 2, height - 1);
    const dots = width * height - blank;
    return numeric('Hoàn thiện hình đối xứng qua hai trục khi một phần có ô trống',
      `Hai đường thẳng vuông góc chia một bảng ô vuông thành bốn phần giống nhau, mỗi phần có $${width}$ cột và $${height}$ hàng. Hai trục đi theo các cạnh ô. Trong một phần đã tô $${dots}$ ô. Cần tô thêm ít nhất bao nhiêu ô ở các phần còn lại để hình tô có cả hai trục đối xứng?`,
      3 * dots,
      `Mỗi ô đã tô cần ba ảnh, mỗi ảnh nằm ở một trong ba phần kia. Những ô khác nhau cho ảnh khác nhau. Để tô ít nhất thì giữ các vị trí trống đối xứng cũng trống, nên thêm $3\\cdot${dots}=${3 * dots}$ ô.`,
      [dots, 4 * dots, 3 * width * height]);
  }

  function quotientEvaluation(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9), x = int(r, 2, 7), c = int(r, 3, 11);
    return numeric('Tìm giá trị của thương sau khi chia từng hạng tử',
      `Chia đa thức $${2 * a}x^4-${2 * b}x^3+${2 * c}x^2$ cho đơn thức $2x^2$. Tính giá trị của thương tại $x=-${x}$.`,
      a * x * x + b * x + c,
      `Chia từng hạng tử, được thương $${a}x^2-${b}x+${c}$. Thay $x=-${x}$ cho $${a}\\cdot${x}^2+${b}\\cdot${x}+${c}=${a * x * x + b * x + c}$.`,
      [a * x * x - b * x + c, a * x * x + c, 2 * (a * x * x + b * x + c)]);
  }

  function openBoxCapacity(r) {
    const p = int(r, 12, 19), q = int(r, 9, 14), k = int(r, 2, 5);
    const a = 10 * p, b = 10 * q, depth = 5 * k;
    return numeric('Tìm thể tích hữu dụng từ kích thước ngoài và độ dày đáy hộp',
      `Một hộp chữ nhật không nắp có kích thước ngoài $${a}$ cm, $${b}$ cm và chiều cao $${depth}$ cm. Bốn thành và đáy đều dày $${k}$ cm. Tính thể tích phần rỗng bên trong theo cm³.`,
      (a - 2 * k) * (b - 2 * k) * (depth - k),
      `Mỗi kích thước ngang mất hai bề dày thành, nên đáy trong có kích thước $${a - 2 * k}$ cm và $${b - 2 * k}$ cm. Chiều cao trong chỉ bớt bề dày đáy, còn $${depth - k}$ cm. Nhân ba kích thước, được $${(a - 2 * k) * (b - 2 * k) * (depth - k)}$ cm³.`,
      [a * b * depth, (a - k) * (b - k) * (depth - k), (a - 2 * k) * (b - 2 * k) * (depth - 2 * k)]);
  }

  function isoscelesSide(r) {
    const a = int(r, 2, 8), b = a + int(r, 2, a), x = int(r, 2, 7);
    return numeric('Kết hợp trục đối xứng và chu vi để tìm cạnh đáy',
      `Cho tam giác $ABC$ có $A$ nằm trên đường trung trực của $BC$. Cạnh đáy $BC$ ngắn hơn $AB$ đúng $${(b - a) * x}$ cm và chu vi tam giác bằng $${(2 * b + a) * x}$ cm. Tìm $BC$ theo xentimét.`,
      a * x,
      `Điểm $A$ nằm trên đường trung trực nên $AB=AC$. Đặt $BC=y$, hai cạnh bên đều bằng $y+${(b - a) * x}$. Từ chu vi, $3y+${2 * (b - a) * x}=${(2 * b + a) * x}$. Suy ra $3y=${3 * a * x}$ và $y=${a * x}$.`,
      [b * x, (b - a) * x, (a + b) * x]);
  }

  function monomialParameters(r) {
    const m = int(r, 2, 7), n = int(r, 2, 8), k = int(r, 2, 8);
    return numeric('Khôi phục số mũ từ hai đơn thức đồng dạng và một bậc đã biết',
      `Hai đơn thức $A=${k}x^{m+${n}}y^n$ và $B=-${k + 1}x^{${m + n}}y^{${n}}$ đồng dạng. Đơn thức $C=x^my^{m+n}$ có bậc $${2 * m + n}$. Tính $m+n$.`,
      m + n,
      `Đồng dạng nghĩa là phần biến giống nhau. So sánh số mũ của $y$ trong $A$ và $B$, được $n=${n}$. Bậc của $C$ là $2m+n$, nên $2m+${n}=${2 * m + n}$, suy ra $m=${m}$. Vậy $m+n=${m + n}$.`,
      [m, 2 * m + n, m + 2 * n]);
  }

  function parallelogramArea(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 8), extension = int(r, 2, 7), base = c*k + extension, leg = c*k;
    return numeric('Xác định chiều cao rồi tính diện tích hình bình hành từ chu vi',
      `Hình bình hành $ABCD$ có chu vi $${2*(base+leg)}$ cm và $AD=${leg}$ cm. Hạ $DH\\perp AB$ tại $H$ nằm trên cạnh $AB$. Biết $AH=${a*k}$ cm. Tính diện tích hình bình hành theo cm².`,
      base*b*k,
      `Nửa chu vi là $AB+AD=${base+leg}$, nên $AB=${base}$ cm. Trong tam giác vuông $ADH$, $DH^2=AD^2-AH^2=${(b*k)**2}$, cho $DH=${b*k}$ cm. Diện tích là $AB\\cdot DH=${base*b*k}$ cm².`,
      [base*a*k, base*leg, base*b*k/2]);
  }

  function rectanglePath(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 8), shift = int(r, 1, 7);
    return numeric('Tìm đường chéo của hình chữ nhật thứ hai từ các thay đổi cạnh',
      `Một hình chữ nhật có hai cạnh $${a*k}$ cm và $${b*k}$ cm. Hình chữ nhật thứ hai có hai cạnh lần lượt dài hơn $${a*shift}$ cm và $${b*shift}$ cm so với hai cạnh tương ứng của hình đầu. Đường chéo hình thứ hai dài hơn đường chéo hình đầu bao nhiêu xentimét?`,
      c*shift,
      `Đường chéo đầu bằng $\\sqrt{${(a*k)**2}+${(b*k)**2}}=${c*k}$ cm. Hai cạnh mới là $${a*(k+shift)}$ cm và $${b*(k+shift)}$ cm, nên đường chéo mới là $${c*(k+shift)}$ cm. Hiệu hai đường chéo bằng $${c*shift}$ cm.`,
      [a*shift, b*shift, c*(k+shift)]);
  }

  function preserveFactors(r) {
    const a = int(r, 2, 8), b = int(r, 2, 8), c = int(r, 3, 11), n = int(r, 2, 5);
    return numeric('Tìm nghiệm hợp lệ của phương trình tích có kèm điều kiện',
      `Trong các nghiệm của phương trình $(x-${a})(x+${b})=0$, chỉ lấy những số lớn hơn $-${b-1}$. Tính giá trị của $${n}x+${c}$ tại nghiệm được lấy.`,
      n*a+c,
      `Tích bằng $0$ khi $x=${a}$ hoặc $x=-${b}$. Số $-${b}$ nhỏ hơn ngưỡng $-${b-1}$, nên chỉ giữ $x=${a}$. Giá trị là $${n}\\cdot${a}+${c}=${n*a+c}$.`,
      [c-n*b, n*a-c, a]);
  }

  function eliminationTotals(r) {
    const x = int(r, 2, 8), y = int(r, 3, 9), a = int(r, 2, 6), b = int(r, 2, 7);
    const u = a*x+b*y, v = a*x+(b+2)*y;
    return numeric('Khử ẩn bằng hiệu của hai phương trình cùng hệ số',
      `Hệ $\\begin{cases}${a}x+${b}y=${u}\\\\${a}x+${b+2}y=${v}\\end{cases}$ có nghiệm $(x;y)$. Tính $x+y$.`,
      x+y,
      `Lấy phương trình thứ hai trừ phương trình thứ nhất, được $2y=${v-u}$ nên $y=${y}$. Thay vào phương trình đầu, $${a}x=${u}-${b*y}=${a*x}$, suy ra $x=${x}$. Vậy $x+y=${x+y}$.`,
      [x, y, u-v]);
  }

  function radicalRationalize(r) {
    const p = int(r, 2, 8), k = int(r, 2, 7), d = pick(r, [2,3,5,7]);
    return numeric('Kết hợp hai phân thức chứa căn theo cặp liên hợp',
      `Tính $\\dfrac{${k}}{${p}+\\sqrt{${d}}}+\\dfrac{${k}}{${p}-\\sqrt{${d}}}$ sau khi nhân kết quả với $${p*p-d}$.`,
      2*k*p,
      `Hai mẫu là hai biểu thức liên hợp, tích bằng $${p}^2-${d}=${p*p-d}$ và khác $0$. Khi quy đồng, tử chung là $${k}[(${p}-\\sqrt{${d}})+(${p}+\\sqrt{${d}})]=${2*k*p}$. Nhân tổng với mẫu chung thì còn $${2*k*p}$.`,
      [k*p,2*k,2*p]);
  }

  function circleLineGap(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 8), extra = int(r, 2, 7);
    return numeric('So sánh khoảng cách từ tâm đến hai đường song song cùng phía',
      `Hai đường thẳng song song $d$ và $d'$ nằm cùng một phía của tâm $O$. Đường $d$ tiếp xúc với đường tròn $(O)$ bán kính $${c*k}$ cm. Đường $d'$ ở xa $O$ hơn $d$ và cách $d$ đúng $${extra}$ cm. Khoảng cách từ $O$ tới $d'$ là bao nhiêu xentimét?`,
      c*k+extra,
      `Khoảng cách từ tâm đến tiếp tuyến là bán kính $${c*k}$ cm. Hai đường song song cùng phía với tâm, và $d'$ xa hơn, nên khoảng cách đến $d'$ bằng $${c*k}+${extra}=${c*k+extra}$ cm.`,
      [c*k-extra, (a+b)*k, c*k]);
  }

  function approximateSqrt(r) {
    const a = int(r, 4, 10), b = a + int(r, 2, 6), d = int(r, 1, a);
    const n = a*a+d, m = b*b-d;
    return numeric('Đếm các số tự nhiên nằm giữa hai căn bằng cách so sánh bình phương',
      `Có bao nhiêu số tự nhiên $k$ thỏa $\\sqrt{${n}}\\lt k\\leq\\sqrt{${m}}$?`,
      b-a-1,
      `Ta có $${a}^2\\lt${n}\\lt${a+1}^2$, nên $k$ phải ít nhất bằng $${a+1}$. Tương tự, $${b-1}^2\\lt${m}\\lt${b}^2$, nên $k$ nhiều nhất bằng $${b-1}$. Có $${b-a-1}$ số tự nhiên.`,
      [b-a, b-a+1, b-1]);
  }

  function rootSquares(r) {
    const a = int(r, 2, 8), b = a + int(r, 2, 9);
    return numeric('Tính bình phương hiệu hai nghiệm từ các hệ số',
      `Phương trình $x^2-${a + b}x+${a * b}=0$ có hai nghiệm $u,v$. Dùng hệ thức Viète để tính $(u-v)^2$.`,
      (b - a) ** 2,
      `Theo Viète, $u+v=${a + b}$ và $uv=${a * b}$. Vì $(u-v)^2=(u+v)^2-4uv$, thay vào được $${(a + b) ** 2}-${4 * a * b}=${(b - a) ** 2}$.`,
      [(a + b) ** 2, a * b, b - a]);
  }

  function ticketMix(r) {
    const x = int(r, 5, 14), y = int(r, 6, 15), a = 10 * int(r, 2, 4), p = 10 * int(r, 2, 5);
    const total = x + y, paid = total * a + y * p;
    return numeric('Khôi phục số vé bằng chênh lệch đơn giá và tổng tiền',
      `Một nhóm mua $${total}$ vé. Mỗi vé thường giá $${a}$ nghìn đồng và mỗi vé có hướng dẫn giá $${a + p}$ nghìn đồng. Tổng tiền là $${paid}$ nghìn đồng. Có bao nhiêu vé có hướng dẫn?`,
      y,
      `Gọi $t$ là số vé có hướng dẫn, khi đó có $${total}-t$ vé thường. Tổng tiền cho $${a}(${total}-t)+${a + p}t=${paid}$, hay $${a * total}+${p}t=${paid}$. Suy ra $t=${y}$.`,
      [x, y + 1, total]);
  }

  function parabolaIntercept(r) {
    const a = int(r, 2, 7), p = int(r, 2, 6), q = p + int(r, 1, 6);
    const intercept = -a * p * q, slope = a * (p + q);
    return numeric('Tìm tung độ gốc của đường thẳng từ hai giao điểm với parabol',
      `Đường thẳng đi qua hai điểm của parabol $y=${a}x^2$ có hoành độ lần lượt là $${p}$ và $${q}$. Tìm tung độ giao điểm của đường thẳng với trục tung.`,
      intercept,
      `Hai tung độ trên parabol là $${a * p * p}$ và $${a * q * q}$. Hệ số góc của đường thẳng là $${f(a * (q * q - p * p),q - p)}=${slope}$. Thế điểm có hoành độ $${p}$ vào $y=${slope}x+b$, suy ra $b=${intercept}$.`,
      [-intercept, slope, intercept + a]);
  }

  return {
    'g6/intro-to-sets': { VDC: setIntersection },
    'g6/powers-natural-exponents': { VDC: exponentialMean },
    'g6/line-symmetry': { VDC: reflectionBoundary },
    'g7/dividing-polynomials': { VD: quotientEvaluation },
    'g7/g7-cuboids-and-cubes': { VD: openBoxCapacity },
    'g7/isosceles-perpendicular-bisector': { VDC: isoscelesSide },
    'g8/monomials': { VDC: monomialParameters },
    'g8/parallelograms': { VDC: parallelogramArea },
    'g8/rectangles': { VDC: rectanglePath },
    'g9/equations-reducible-to-linear': { VD: preserveFactors },
    'g9/solving-simultaneous-equations': { VD: eliminationTotals },
    'g9/simplifying-root-expressions': { VD: radicalRationalize },
    'g9/line-circle-positions': { VD: circleLineGap },
    'g9/square-roots-radicals': { VDC: approximateSqrt },
    'g9/review-quadratic-vieta': { VD: rootSquares },
    'g9/review-word-problems-equations': { VD: ticketMix },
    'g9/review-parabola-line': { VD: parabolaIntercept }
  };
};
