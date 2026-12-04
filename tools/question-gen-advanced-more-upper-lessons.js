'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function cancelBinomialTerm(r) {
    const n = int(r, 4, 5), a = 2 * int(r, 1, 9);
    const pair = n * (n - 1) / 2, triple = n * (n - 1) * (n - 2) / 6, m = (n - 1) * a / 2;
    const answer = triple * a ** 3 - m * pair * a ** 2;
    return numeric('Dùng hệ số triệt tiêu để dự đoán hệ số bậc tiếp theo',
      `Trong khai triển $(1+${a}x)^{${n}}(1-mx)$, hệ số của $x^2$ bằng $0$. Tìm hệ số của $x^3$.`,
      answer,
      `Trong nhị thức, các hệ số của $x,x^2,x^3$ lần lượt là $${n * a}$, $${pair * a ** 2}$ và $${triple * a ** 3}$. Nhân thêm $(1-mx)$, hệ số của $x^2$ thành $${pair * a ** 2}-${n * a}m$. Đặt bằng $0$ cho $m=${m}$. Hệ số của $x^3$ là $${triple * a ** 3}-${m}\\cdot${pair * a ** 2}=${answer}$.`,
      [triple * a ** 3, -answer, -(m * pair * a ** 2)]);
  }

  function centerAfterOmission(r) {
    const center = int(r, 8, 22), a = int(r, 2, 6), b = a + int(r, 1, 5), c = int(r, 1, 8);
    const known = [center - b, center - a, center, center + a, center + b];
    return numeric('Dùng thay đổi số trung bình để tìm hai giá trị và xác định trung vị',
      `Một mẫu gồm năm giá trị $${known.join(', ')}$. Thêm hai giá trị nguyên phân biệt cách nhau $${2*c}$ đơn vị thì trung bình của cả bảy giá trị vẫn là $${center}$. Tìm trung vị của ba giá trị lớn nhất trong mẫu mới, tính cả những giá trị lặp.`,
      center + Math.min(b, Math.max(a, c)),
      `Năm giá trị cũ có tổng $${5*center}$, còn cả mẫu mới có tổng $${7*center}$. Hai giá trị thêm có tổng $${2*center}$ và hiệu $${2*c}$, nên là $${center-c}$, $${center+c}$. Ba giá trị lớn nhất là $${center+a}$, $${center+b}$, $${center+c}$ theo thứ tự nào đó. Số ở giữa là $${center + Math.min(b, Math.max(a, c))}$.`,
      [center, center+Math.max(b,c), center+Math.min(a,c)]);
  }

  function interceptFromNormal(r) {
    const p = int(r, 2, 9), q = int(r, 2, 8), a = int(r, 1, 6), b = int(r, 2, 7);
    const y = b + p * a;
    return numeric('Viết phương trình đường thẳng để tìm tung độ giao với trục',
      `Đường thẳng $d$ đi qua $A(${q*a};${y})$ và có vectơ pháp tuyến $(${p};${q})$. Giao điểm của $d$ với trục tung có tung độ bao nhiêu?`,
      y + p * a,
      `Phương trình của $d$ là $${p}(x-${q*a})+${q}(y-${y})=0$. Trên trục tung, $x=0$. Thay vào rồi chia cho $${q}$, được $y=${y}+${p*a}=${y+p*a}$.`,
      [y, y-p*a, q*y]);
  }

  function quadraticIntegerWindow(r) {
    const p = int(r, 2, 8), q = p + int(r, 3, 10), k = int(r, 1, 3);
    return numeric('Đếm số nguyên thỏa điều kiện dấu và một đầu mút cho trước',
      `Có bao nhiêu số nguyên $x$ trong đoạn $[${p-k};${q-1}]$ thỏa $(x-${p})(x-${q})\\leq 0$?`,
      q-p,
      `Tích của hai thừa số trái dấu hoặc bằng không khi $${p}\\leq x\\leq${q}$. Giao với đoạn đề cho là $[${p};${q-1}]$, chứa $${q-p}$ số nguyên.`,
      [q-p+1, q-p-1, q-p+k]);
  }

  function tangentRootSum(r) {
    const a = int(r, 2, 8), lower = int(r, 1, 4), length = int(r, 3, 7);
    const last = lower + length;
    return numeric('Tính tổng nghiệm lượng giác trong một đoạn bằng chu kỳ',
      `Gọi $S$ là tổng các nghiệm của $\\tan(${a}x)=1$ trong đoạn $\\left[${f((4*lower)+'\\pi',4*a)};${f((4*last)+'\\pi',4*a)}\\right]$. Tính $${f(4*a,'\\pi')}S$.`,
      length*(1+2*(lower+last-1)),
      `Các nghiệm có dạng $x=\\dfrac{(1+4k)\\pi}{${4*a}}$ với $k$ nguyên. Hai đầu mút tương ứng với tử số $${4*lower}$ và $${4*last}$, nên $k$ chạy từ $${lower}$ đến $${last-1}$. Sau khi nhân tổng với $${f(4*a,'\\pi')}$, ta cộng các số $1+4k$. Có $${length}$ số, từ $${1+4*lower}$ đến $${1+4*(last-1)}$, nên tổng là $${length*(1+2*(lower+last-1))}$.`,
      [length*(1+2*(lower+last)), length*(lower+last-1), (length+1)*(1+2*(lower+last))]);
  }

  function twoJoints(r) {
    const a = int(r, 2, 7), t = int(r, 2, 7), b = int(r, 1, t);
    const n = a+t-b;
    return numeric('Xác định hai tham số bằng điều kiện liên tục tại hai điểm ghép',
      `Hàm số bằng $${b}x+${a*t}$ khi $x\\lt0$, bằng $x^2+m$ khi $0\\leq x\\leq${a}$, và bằng $nx+${a*b}$ khi $x\\gt${a}$. Biết hàm liên tục trên $\\mathbb R$. Tính $m+n$.`,
      a*t+n,
      `Liên tục tại $0$ cho $m=${a*t}$. Tại $x=${a}$, giá trị ở giữa là $${a*a}+${a*t}$. Để khớp giới hạn phải, cần $${a}n+${a*b}=${a*a+a*t}$, nên $n=${n}$. Tổng là $${a*t+n}$.`,
      [a*t, n, a*t+a+t+b]);
  }

  function disjointAtLeastOne(r) {
    const a = int(r, 9, 18), b = int(r, 13, 21), both = int(r, 2, 7);
    const { n, d } = Q(a+b-2*both,40);
    return numeric('Tính xác suất xảy ra đúng một trong hai biến cố',
      `Trong $40$ phiếu khảo sát, có $${a}$ phiếu chọn A, $${b}$ phiếu chọn B và $${both}$ phiếu chọn cả A lẫn B. Lấy ngẫu nhiên một phiếu. Xác suất để phiếu chọn đúng một trong hai phương án là $m/n$ ở dạng tối giản. Tính $m+n$.`,
      n+d,
      `Chọn đúng một gồm hai trường hợp rời nhau: chỉ A có $${a-both}$ phiếu, chỉ B có $${b-both}$ phiếu. Xác suất tổng là $${f(a+b-2*both,40)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
      [a+b-2*both, (a+b-2*both)+40, a+b-both]);
  }

  function spaceLineIntersection(r) {
    const a = int(r, 4, 12), b = int(r, 3, 8), c = int(r, 2, 7);
    const side = (a+b)*c, base = (a+b)*(c+1);
    return numeric('Nhận ra giao tuyến của hai mặt phẳng từ hai điểm chung',
      `Trong tứ diện $SABC$, tam giác đáy $ABC$ cân tại $A$. Điểm $M$ thuộc cạnh $AB$, điểm $N$ thuộc cạnh $AC$ và $AM=AN=${a*c}$ cm. Biết $AB=${side}$ cm và $BC=${base}$ cm. Giao tuyến của hai mặt phẳng $(SMN)$ và $(ABC)$ cắt hai cạnh $AB,AC$ tại hai điểm. Khoảng cách giữa hai điểm đó bằng bao nhiêu xentimét?`,
      a*(c+1),
      `Hai mặt phẳng có hai điểm chung $M,N$, nên giao tuyến là $MN$. Vì $AM/AB=AN/AC=${f(a,a+b)}$, hai tam giác $AMN$ và $ABC$ đồng dạng theo trường hợp cạnh, góc xen giữa, cạnh. Do đó $MN=${f(a,a+b)}\\cdot${base}=${a*(c+1)}$ cm.`,
      [a*c, b*(c+1), base]);
  }

  function quarticExtrema(r) {
    const a = int(r, 1, 7), k = int(r, 2, 7), c = int(r, 2, 13);
    return numeric('Đọc dấu đạo hàm của hàm bậc bốn rồi so sánh hai mức cực trị',
      `Cho hàm số $y=(x-${a})^4-${2*k*k}(x-${a})^2+${c}$. Hiệu của giá trị cực đại và giá trị cực tiểu là bao nhiêu?`,
      k**4,
      `Đặt $t=x-${a}$, đạo hàm là $4t(t-${k})(t+${k})$. Dấu đạo hàm theo thứ tự là âm, dương, âm, dương trên bốn khoảng do $t=-${k},0,${k}$ chia ra. Cực đại tại $t=0$ có giá trị $${c}$. Hai cực tiểu tại $t=\\pm${k}$ cùng bằng $${c-k**4}$. Hiệu cần tìm là $${k**4}$.`,
      [2*k**4, k*k, c+k**4]);
  }

  function posteriorTwoChecks(r) {
    const a = int(r, 2, 6), p = int(r, 6, 9), q = int(r, 1, 4);
    const first = a*p*p, second = (10-a)*q*q;
    const { n, d } = Q(first,first+second);
    return numeric('Cập nhật xác suất sau hai kết quả kiểm tra độc lập có điều kiện',
      `Một sản phẩm được lấy ngẫu nhiên, có xác suất $${10*a}\\%$ đến từ máy A, còn lại từ máy B. Một thiết bị báo tín hiệu với xác suất $${10*p}\\%$ cho sản phẩm máy A và $${10*q}\\%$ cho sản phẩm máy B. Kiểm tra hai lần, các tín hiệu độc lập khi đã biết máy sản xuất. Biết cả hai lần đều báo tín hiệu. Xác suất sản phẩm đến từ A bằng phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Với máy A, xác suất hai tín hiệu là $(${f(p,10)})^2$, còn với máy B là $(${f(q,10)})^2$. Nhân với xác suất chọn từng máy cho hai phần tương ứng là $${f(first,1000)}$ và $${f(second,1000)}$. Theo Bayes, kết quả là $${f(first,first+second)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
      [first+second, first, second+first+first]);
  }

  function surveyedCondition(r) {
    const first = int(r, 3, 12), second = int(r, 2, 9), third = int(r, 4, 13);
    const { n, d } = Q(first,first+second);
    return numeric('Tính xác suất có điều kiện từ một nhóm đã được chọn trước',
      `Trong số khách đã đặt lịch, $${first}$ người đến đúng giờ và $${second}$ người đến muộn. Ngoài ra, có $${third}$ khách không đặt lịch đến đúng giờ. Lấy ngẫu nhiên một người trong các nhóm này, biết rằng người đó đã đặt lịch. Xác suất người đó đến đúng giờ là phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Theo điều kiện đã đặt lịch, chỉ xét $${first+second}$ khách, trong đó có $${first}$ người đến đúng giờ. Xác suất là $${f(first,first+second)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
      [first+second+third, 2*first+second+third, first+second]);
  }

  function scaledIntegral(r) {
    const a = int(r, 2, 6), b = int(r, 2, 9), c = int(r, 2, 8), k = int(r, 2, 5);
    const p = int(r, 2, 7);
    return numeric('Đổi cận rồi dùng hai tích phân đã cho để tính một tổ hợp',
      `Biết hàm $f$ liên tục trên đoạn $[0;${2*k}]$ và $\\int_0^{${k}}f(t)\\,dt=${a}$, $\\int_${k}^{${2*k}}f(t)\\,dt=${b}$. Tính $${c}\\int_0^{${k}}f(2x)\\,dx+${p}\\int_${k}^{${2*k}}f(t)\\,dt$.`,
      c*(a+b)/2+p*b,
      `Đặt $t=2x$, tích phân thứ nhất bằng $\\dfrac12\\int_0^{${2*k}}f(t)\\,dt=${f(a+b,2)}$. Tích phân thứ hai đã cho bằng $${b}$. Kết quả là $${c}\\cdot${f(a+b,2)}+${p}\\cdot${b}=${f(c*(a+b)+2*p*b,2)}$.`,
      [c*(a+b)+p*b, c*a/2+p*b, c*(a+b)/2+p*a]);
  }

  return {
    'g10/binomial-theorem': { VDC: cancelBinomialTerm },
    'g10/central-tendency': { VDC: centerAfterOmission },
    'g10/equation-of-a-line': { VD: interceptFromNormal },
    'g10/sign-of-quadratic': { VD: quadraticIntegerWindow },
    'g11/basic-trig-equations': { VDC: tangentRootSum },
    'g11/continuity': { VDC: twoJoints },
    'g11/addition-rule': { VD: disjointAtLeastOne },
    'g11/lines-planes-space': { VD: spaceLineIntersection },
    'g12/monotonicity-extrema': { VDC: quarticExtrema },
    'g12/total-probability-bayes': { VDC: posteriorTwoChecks },
    'g12/conditional-probability-intro': { VD: surveyedCondition },
    'g12/definite-integrals': { VDC: scaledIntegral }
  };
};
