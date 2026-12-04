'use strict';

module.exports = function ({ int, f, numeric }) {
  function parenthesesDifference(r) {
    const a = int(r, 3, 18), b = int(r, 2, 9), c = int(r, 3, 8);
    return numeric('So sánh hai cách đặt dấu ngoặc mà không cần tìm giá trị của biến',
      `Cho hai biểu thức $A=a+(x-${b})\\cdot${c}$ và $B=(a+x-${b})\\cdot${c}$, với $x\\ge ${b}$. Biết $B$ lớn hơn $A$ đúng $${(c-1)*a}$. Tính $a$.`,
      a,
      `Trong $B$, cả $a$ và $x-${b}$ đều được nhân với $${c}$. Hai biểu thức có chung phần $(x-${b})\\cdot${c}$, nên $B-A=${c}a-a=${c-1}a$. Chia $${(c-1)*a}$ cho $${c-1}$ được $a=${a}$.`,
      [a*c, a*(c-1), a+b]);
  }

  function fractionOrderSwitch(r) {
    const whole = int(r, 2, 8), num = int(r, 2, 8), shift = int(r, 3, 9);
    return numeric('Tìm mẫu nhỏ nhất để một hỗn số vượt qua hỗn số kia',
      `Cho $n$ là số nguyên lớn hơn $${num+1}$. Số nhỏ nhất $n$ để hỗn số $${whole}\\dfrac{${num}}{n}$ nhỏ hơn hỗn số $${whole}\\dfrac{${num+1}}{n+${shift}}$ là bao nhiêu?`,
      num*shift+1,
      `Hai hỗn số có phần nguyên bằng nhau. Quy đồng hai phần phân số với mẫu dương $n(n+${shift})$, ta cần $${num}(n+${shift})\\lt ${num+1}n$. Vậy $${num*shift}\\lt n$. Số nguyên nhỏ nhất thỏa mãn là $${num*shift+1}$, cũng lớn hơn $${num+1}$.`,
      [num*shift, (num+1)*shift, num+shift+1]);
  }

  function bottleFractions(r, reverse = false) {
    const k = int(r, 2, 7), cups = int(r, 4, 16), p = int(r, 2, 7), q = p + int(r, 1, 4);
    if (reverse) {
      const extra = int(r, 1, 4), size = q + extra;
      const total = q*q*k, remaining = p*q*k, poured = p*p*k;
      return numeric('Nhân phần còn lại rồi chia cho một dung tích phân số khác',
        `Một bồn chứa $${total}$ lít nước. Buổi sáng dùng $${f(q-p,q)}$ lượng ban đầu. Buổi chiều lấy $${f(p,q)}$ lượng còn lại để rót vào các chai dung tích $${f(p,size)}$ lít. Rót đầy được bao nhiêu chai?`,
        p*k*size,
        `Sau buổi sáng còn $${f(p,q)}$ lượng ban đầu, tức $${remaining}$ lít. Buổi chiều lấy $${remaining}\\cdot${f(p,q)}=${poured}$ lít. Chia cho dung tích một chai, được $${poured}:${f(p,size)}=${p*k*size}$ chai.`,
        [p*k*q, poured, q*k*size]);
    }
    return numeric('Chia lượng chất lỏng theo thể tích phân số của mỗi phần',
      `Một bình có $${f(p*cups,q)}$ lít nước. Rót hết nước vào các cốc, mỗi cốc chứa đúng $${f(p,q)}$ lít. Dùng hết bao nhiêu cốc?`,
      cups,
      `Số cốc bằng tổng lượng nước chia cho dung tích một cốc, tức $${f(p*cups,q)}:${f(p,q)}=${f(p*cups,q)}\\cdot${f(q,p)}=${cups}$.`,
      [p*cups, q*cups, cups+q]);
  }

  function clockAngles(r, reverse = false) {
    const hour = int(r, 1, 11);
    if (reverse) {
      const pairMinutes = int(r, 2, 27), minutes = 2 * pairMinutes;
      const separation = Math.abs(30*hour-11*pairMinutes);
      return numeric('Tính góc nhỏ giữa hai kim sau khi cả hai cùng quay',
        `Trên đồng hồ kim, trong $60$ phút kim phút quay $360^\\circ$ còn kim giờ quay $30^\\circ$. Lúc $${hour}$ giờ $${minutes}$ phút, góc nhỏ giữa hai kim bằng bao nhiêu độ?`,
        Math.min(separation,360-separation),
        `Tính từ vạch số $12$ theo chiều kim đồng hồ, kim phút đã đến vị trí $${6*minutes}^\\circ$. Kim giờ ở vị trí $${30*hour}^\\circ$ lúc đúng giờ và quay thêm $${pairMinutes}^\\circ$, thành $${30*hour+pairMinutes}^\\circ$. Hai góc giữa hai tia có số đo $${separation}^\\circ$ và $${360-separation}^\\circ$. Lấy số nhỏ hơn, được $${Math.min(separation,360-separation)}^\\circ$.`,
        [Math.abs(30*hour-6*minutes), Math.max(separation,360-separation), separation+pairMinutes]);
    }
    const ticks = int(r, 2, 9);
    return numeric('Đổi số khoảng giữa hai vạch đồng hồ thành số đo góc',
      `Kim phút bắt đầu tại vạch số $${hour}$ và quay theo chiều kim đồng hồ qua đúng $${ticks}$ khoảng giữa hai vạch số liên tiếp. Kim phút đã quay bao nhiêu độ?`,
      30*ticks,
      `Mặt đồng hồ chia một vòng $360^\\circ$ thành $12$ khoảng bằng nhau, mỗi khoảng là $30^\\circ$. Đi qua $${ticks}$ khoảng thì góc quay là $${30*ticks}^\\circ$.`,
      [30*(12-ticks), 6*ticks, 30*(ticks-1)]);
  }

  function sssSharedBase(r) {
    const a = int(r, 35, 58), b = int(r, 58, 79), c = 180-a-b;
    return numeric('Dùng cạnh–cạnh–cạnh để cộng hai góc ở hai phía của cạnh chung',
      `Hai tam giác $ABC$ và $ADC$ nằm ở hai phía của $AC$. Biết $AB=AD$, $BC=DC$, $\\widehat{BAC}=${a}^\\circ$ và $\\widehat{ABC}=${b}^\\circ$. Tính số đo góc $BCD$.`,
      2*c,
      `Hai tam giác có cạnh $AC$ chung và hai cặp cạnh còn lại bằng nhau, nên bằng nhau theo trường hợp cạnh–cạnh–cạnh. Suy ra $\\widehat{BCA}=\\widehat{ACD}=180^\\circ-${a}^\\circ-${b}^\\circ=${c}^\\circ$. Hai góc ở hai phía của $CA$ và có tổng nhỏ hơn $180^\\circ$, nên góc $BCD$ bằng $${2*c}^\\circ$.`,
      [c, 180-2*c, a+b]);
  }

  function responseRate(r, reverse = false) {
    const a = int(r, 2, 8), b = int(r, 3, 9);
    const first = 10*a, second = 10*b;
    if (reverse) {
      const base = int(r, 7, 8);
      const firstValid = (base+1)*a, secondReturned = 9*b;
      const valid = base*(a+b), invalid = firstValid+secondReturned-valid;
      return numeric('Tính số phiếu chưa hợp lệ từ tỉ lệ phản hồi sau khi đối chiếu',
        `Một khảo sát gửi $${first}$ phiếu cho nhóm A và $${second}$ phiếu cho nhóm B, mỗi người một phiếu. Nhóm A trả lại $${firstValid}$ phiếu, đều hợp lệ. Nhóm B trả lại $${secondReturned}$ phiếu, trong đó có một số phiếu không hợp lệ. Sau khi loại các phiếu không hợp lệ, số phiếu giữ lại bằng $${10*base}\\%$ số phiếu gửi đi. Có bao nhiêu phiếu không hợp lệ ở nhóm B?`,
        invalid,
        `Số phiếu hợp lệ cần giữ theo dữ kiện là $(${first}+${second})\\cdot${10*base}\\%=${valid}$. Tổng số phiếu trả lại là $${firstValid}+${secondReturned}=${firstValid+secondReturned}$. Hiệu là số phiếu không hợp lệ, bằng $${invalid}$.`,
        [secondReturned-b*base, secondReturned, valid-firstValid]);
    }
    const limit = 2*a+b, cutoff = limit+int(r, 0, 3);
    const values = [limit+2, limit-1, limit+4, limit, limit-b, limit+1, limit-a];
    const valid = values.filter(n=>n>=cutoff);
    return numeric('Phân loại số đo theo ngưỡng có kể đầu mút',
      `Một nhóm ghi được thời gian đọc sách của bảy bạn theo phút là $${values.join(', ')}$. Nhóm “đạt” gồm những bạn đọc ít nhất $${cutoff}$ phút. Nhóm “đạt” có bao nhiêu bạn?`,
      valid.length,
      `Các số đo thỏa điều kiện là $${valid.join(', ')}$ phút. Số đo đúng bằng ngưỡng cũng được tính vì tiêu chí là “ít nhất”. Do đó có $${valid.length}$ bạn thuộc nhóm “đạt”.`,
      [valid.length-1, valid.length+1, 7-valid.length]);
  }

  function evenPartEvaluation(r) {
    const a = int(r, 2, 9), c = int(r, 2, 11), d = int(r, 2, 6);
    const value = 2*a*d*d + 2*c;
    return numeric('Cộng hai giá trị tại các số đối nhau để khử phần bậc lẻ',
      `Cho $P(x)=${d}x^3+mx^2-${a}x+${c}$. Biết $P(1)+P(-1)=${2*(a+c)}$. Tính $P(${d})+P(-${d})$.`,
      value,
      `Trong $P(x)+P(-x)$, các hạng tử bậc ba và bậc nhất triệt tiêu. Tổng còn $2mx^2+${2*c}$. Tại $x=1$, ta được $2m+${2*c}=${2*(a+c)}$, nên $m=${a}$. Tại $x=${d}$, tổng là $2\\cdot${a}\\cdot${d}^2+${2*c}=${value}$.`,
      [value-c, value-2*c, 2*a*d+2*c]);
  }

  function nestedMedian(r, reverse = false) {
    const k = int(r, 2, 23);
    if (reverse) {
      return numeric('Khôi phục đường trung tuyến từ hai trung điểm quanh trọng tâm',
        `Trong tam giác $ABC$, $AM$ là đường trung tuyến và $G$ là trọng tâm. Gọi $I,J$ lần lượt là trung điểm của $AG,GM$. Biết $IG$ dài hơn $GJ$ đúng $${k}$ cm. Tính độ dài $AI+IJ+JM$ theo xentimét.`,
        6*k,
        `Ta có $AG=2GM$. Do đó $IG=AG/2=GM$ và $GJ=GM/2$. Hiệu $IG-GJ$ bằng $GM/2=${k}$ cm, nên $GM=${2*k}$ cm và $AM=3GM=${6*k}$ cm. Trên đoạn $AM$ các điểm theo thứ tự $A,I,J,M$, vì thế tổng $AI+IJ+JM$ bằng $AM$.`,
        [3*k, 4*k, 5*k]);
    }
    return numeric('Dùng tỉ lệ ở trọng tâm để tính đoạn từ đỉnh',
      `Trong tam giác $ABC$, $AM$ là đường trung tuyến và $G$ là trọng tâm. Biết $AM+GM=${4*k}$ cm. Tính $AG$ theo xentimét.`,
      2*k,
      `Vì $AG=2GM$, nên $AM=3GM$. Từ $AM+GM=4GM=${4*k}$ cm suy ra $GM=${k}$ cm. Vậy $AG=${2*k}$ cm.`,
      [k, 3*k, 4*k]);
  }

  return {
    'g6/order-of-operations': { VDC: parenthesesDifference },
    'g6/comparing-fractions-mixed-numbers': { VDC: fractionOrderSwitch },
    'g6/g6-multiply-divide-fractions': { VD: bottleFractions, VDC: (r) => bottleFractions(r, true) },
    'g6/intro-to-angles': { VD: clockAngles, VDC: (r) => clockAngles(r, true) },
    'g7/congruent-triangles-sss': { VDC: sssSharedBase },
    'g7/g7-collecting-classifying-data': { VD: responseRate, VDC: (r) => responseRate(r, true) },
    'g7/g7-add-subtract-polynomials': { VDC: evenPartEvaluation },
    'g7/medians-angle-bisectors': { VD: nestedMedian, VDC: (r) => nestedMedian(r, true) }
  };
};

