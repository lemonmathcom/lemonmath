'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function inventoryAudit(r) {
    const after = int(r, 35, 80), lent = int(r, 12, 26), donated = int(r, 6, 11);
    const repaired = int(r, 2, 5);
    return numeric('Tính ngược số lượng ban đầu sau các lần nhập và xuất',
      `Một thư viện có một số sách. Trong ngày, thư viện cho mượn $${lent}$ quyển, nhận tặng $${donated}$ quyển rồi nhận lại $${repaired}$ quyển từ nơi sửa sách. Cuối ngày còn $${after}$ quyển trong thư viện. Đầu ngày có bao nhiêu quyển?`,
      after+lent-donated-repaired,
      `Tính ngược từ cuối ngày: trừ $${repaired}$ quyển nhận từ nơi sửa, trừ $${donated}$ quyển được tặng rồi cộng lại $${lent}$ quyển đã cho mượn. Đầu ngày có $${after}-${repaired}-${donated}+${lent}=${after+lent-donated-repaired}$ quyển.`,
      [after-lent+donated+repaired, after+lent-donated, after+lent+donated-repaired]);
  }

  function multiplicationBeforeSubtraction(r) {
    const count = int(r, 3, 9), boxes = int(r, 3, 8), extra = int(r, 2, 7), change = int(r, 1, count-1);
    const first = count*(boxes+extra);
    return numeric('Phân biệt nhân trước với phép trừ cuối biểu thức',
      `Tính $${count}\\cdot(${boxes}+${extra})-${change}\\cdot${extra}$.`,
      first-change*extra,
      `Tính trong ngoặc trước, được $${boxes+extra}$. Hai phép nhân cho $${first}$ và $${change*extra}$. Cuối cùng lấy hiệu, được $${first-change*extra}$.`,
      [(first-change)*extra, count*boxes+extra-change*extra, first-change]);
  }

  function leastFraction(r) {
    const whole = int(r, 2, 7), d = int(r, 6, 13), n = int(r, 1, d-2);
    const a = whole*d+n;
    return numeric('Đổi hỗn số để tìm phân số kề bên có cùng mẫu',
      `Trong các phân số có mẫu bằng $${d}$ và tử số nguyên dương, phân số nhỏ nhất lớn hơn hỗn số $${whole}\\dfrac{${n}}{${d}}$ có tử số bằng bao nhiêu?`,
      a+1,
      `Đổi hỗn số thành $${f(a,d)}$. Vì mẫu cố định là số dương, phân số tăng khi tử số tăng. Tử số nguyên nhỏ nhất lớn hơn $${a}$ là $${a+1}$.`,
      [a, a-1, whole+n+1]);
  }

  function sssCorrespondingAngle(r) {
    const a = int(r, 38, 64), b = int(r, 42, 67);
    return numeric('Xác định đỉnh tương ứng từ ba cặp cạnh rồi tìm góc còn lại',
      `Hai tam giác $ABC$ và $DEF$ có $AB=EF$, $BC=FD$ và $CA=DE$. Biết $\\widehat{ABC}=${a}^\\circ$ và $\\widehat{BAC}=${b}^\\circ$. Tính $\\widehat{FDE}$ theo độ.`,
      180-a-b,
      `Theo trường hợp cạnh–cạnh–cạnh, hai tam giác bằng nhau. Đỉnh $B$ tương ứng với $F$ vì hai cạnh gặp ở $B$ ứng với hai cạnh gặp ở $F$. Tương tự $A$ ứng với $E$, nên $C$ ứng với $D$. Góc $D$ bằng góc $C$ là $180^\\circ-${a}^\\circ-${b}^\\circ=${180-a-b}^\\circ$.`,
      [a, b, a+b]);
  }

  function cancelPolynomialTerms(r) {
    const a = int(r, 2, 9), b = int(r, 2, 8), c = int(r, 2, 10);
    const t = int(r, 2, 8), d = int(r, 2, 7);
    return numeric('Khử các hạng tử cùng bậc rồi tính giá trị của tổng đa thức',
      `Cho $P(x)=${a}x^3-${b}x^2+${c}$ và $Q(x)=-${a}x^3+${b}x^2+${d}x$. Tính $P(${t})+Q(${t})$.`,
      d*t+c,
      `Cộng hai đa thức, các hạng tử bậc ba và bậc hai triệt tiêu. Còn $P(x)+Q(x)=${d}x+${c}$. Tại $x=${t}$, giá trị bằng $${d*t+c}$.`,
      [d*t-c, (d+c)*t, d+c]);
  }

  function mixedUnitsProportion(r) {
    const a = int(r, 2, 8), b = int(r, 3, 9), k = int(r, 3, 12);
    return numeric('Dùng tỉ lệ thức để điều chỉnh công thức cho lượng nguyên liệu mới',
      `Để pha một mẻ màu, cứ $${a}$ phần nước thì dùng $${b}$ phần dung dịch màu. Nếu dùng $${a*k}$ mL nước và giữ đúng tỉ lệ, tổng thể tích nước và dung dịch màu là bao nhiêu mililít? Giả sử thể tích cộng được khi pha.`,
      (a+b)*k,
      `Từ $${a}$ phần nước lên $${a*k}$ mL, mỗi phần ứng với $${k}$ mL. Dung dịch màu có $${b}$ phần nên cần $${b*k}$ mL. Tổng hai lượng là $${(a+b)*k}$ mL.`,
      [b*k, (a+b)+k, a*k+b]);
  }

  function cubeCoefficient(r) {
    const a = int(r, 2, 7), b = int(r, 2, 9), c = int(r, 2, 8);
    return numeric('Tìm hệ số bậc hai trong khai triển lập phương của một hiệu',
      `Cho $P(x)=(${a}x-${b})^3+${c}x^2$. Sau khi khai triển và thu gọn, hệ số của $x^2$ bằng bao nhiêu?`,
      c-3*a*a*b,
      `Trong khai triển $(u-v)^3=u^3-3u^2v+3uv^2-v^3$, hạng tử bậc hai theo $x$ là $-3(${a}x)^2\\cdot${b}=-${3*a*a*b}x^2$. Cộng $${c}x^2$, hệ số là $${c}-${3*a*a*b}=${c-3*a*a*b}$.`,
      [c+3*a*a*b, c-3*a*b*b, -3*a*a*b]);
  }

  function compareChartParts(r) {
    const k = int(r, 2, 7), a = int(r, 2, 4), b = int(r, 2, 7);
    const m = 10 + a, n = m+b, total = 10*k;
    return numeric('Đọc cùng một tỉ lệ từ biểu đồ quạt và số liệu cột',
      `Một biểu đồ quạt biểu diễn $${m*total}$ cuốn sách của trường A, trong đó sách khoa học chiếm $${10*a}\\%$. Biểu đồ cột cho biết trường B có $${n*a*k}$ cuốn sách khoa học. Trường B có nhiều hơn trường A bao nhiêu cuốn sách khoa học?`,
      b*a*k,
      `Trường A có $${m*total}\\cdot${10*a}\\%=${m*a*k}$ cuốn sách khoa học. Lấy số đọc từ biểu đồ cột trừ số đó, được $${n*a*k}-${m*a*k}=${b*a*k}$ cuốn.`,
      [b*total, n*a*k, m*a*k]);
  }

  function likeFractions(r) {
    const a = int(r, 2, 8), b = int(r, 2, 8), c = int(r, 2, 9), h = int(r, 2, 8);
    return numeric('Rút gọn hiệu hai phân thức có tử triệt tiêu đúng một nhân tử',
      `Với $x\\ne${h}$, biểu thức $\\dfrac{${a+b}x+${c}}{x-${h}}-\\dfrac{${b}x+${c+a*h}}{x-${h}}$ rút gọn thành một số không phụ thuộc vào $x$. Tìm số đó.`,
      a,
      `Cùng mẫu, lấy tử đầu trừ tử sau, được $${a}x-${a*h}=${a}(x-${h})$. Vì $x\\ne${h}$, rút gọn với mẫu $x-${h}$ và thu được $${a}$.`,
      [b, -a, a*h]);
  }

  function cancelWithReciprocal(r) {
    const a=int(r,2,8), b=int(r,2,7), c=int(r,2,9), t=int(r,2,7);
    const h = a+t;
    return numeric('Đổi phép chia thành phép nhân rồi tính tại giá trị hợp lệ',
      `Cho $P(x)=\\dfrac{(x+${b})(x-${a})}{x+${c}}:\\dfrac{x-${a}}{x+${c}}$. Tính $P(${h})$.`,
      h+b,
      `Tại $x=${h}$, ta có $x-${a}=${t}\\ne0$, $x+${c}=${h+c}\\ne0$. Phân thức chia xác định và khác $0$. Nhân phân thức đầu với phân thức nghịch đảo của số chia, các nhân tử $x-${a}$ và $x+${c}$ triệt tiêu. Còn $x+${b}$, bằng $${h+b}$ tại giá trị đã cho.`,
      [b*t, b*(h+c), h+c]);
  }

  function circleMembership(r) {
    const [a,b,c]=pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k=int(r,2,7);
    return numeric('Dùng bán kính để tìm khoảng bước nguyên lớn nhất vẫn ở trong đường tròn',
      `Đường tròn tâm $O$ có đường kính $${2*c*k}$ cm. Điểm $A$ cách $O$ đúng $${a*k}$ cm. Qua $A$ kẻ đường thẳng vuông góc với $OA$. Trên đường thẳng đó, điểm $P$ cách $A$ một số nguyên xentimét. Giá trị lớn nhất của $AP$ để $P$ nằm hẳn bên trong đường tròn là bao nhiêu?`,
      b*k-1,
      `Bán kính là $${c*k}$ cm. Theo Pythagore, $OP^2=${(a*k)**2}+AP^2$. Điểm $P$ ở hẳn bên trong khi $OP\\lt${c*k}$, hay $AP^2\\lt${(c*k)**2}-${(a*k)**2}=${(b*k)**2}$. Vì $AP$ nguyên, giá trị lớn nhất là $${b*k}-1=${b*k-1}$ cm.`,
      [b*k, a*k, c*k-1]);
  }

  function negativeQuadraticRoot(r) {
    const a = int(r, 2, 8), b = a+int(r, 2, 7), c = int(r, 2, 7);
    return numeric('Nhận ra hai nghiệm trái dấu khi phân tích tam thức thành nhân tử',
      `Phương trình $${c}x^2-${c*(b-a)}x-${a*b*c}=0$ có một nghiệm âm. Tìm nghiệm đó.`,
      -a,
      `Chia phương trình cho $${c}$, được $x^2-${b-a}x-${a*b}=0$. Phân tích thành $(x+${a})(x-${b})=0$. Hai nghiệm là $-${a}$ và $${b}$. Nghiệm âm là $-${a}$.`,
      [-b, b, -a-b]);
  }

  function pairedCyclicAngles(r) {
    const k = int(r, 2, 7), d = int(r, 2, 9);
    return numeric('Tìm góc trong tứ giác nội tiếp bằng tỉ số của hai góc đối',
      `Tứ giác $ABCD$ nội tiếp. Biết $\\widehat A:\\widehat C=${k}:${k+d}$. Tính $(${2*k+d})\\widehat A$ theo độ.`,
      180*k,
      `Hai góc đối của tứ giác nội tiếp có tổng $180^\\circ$. Tổng số phần theo tỉ lệ là $${2*k+d}$, trong đó góc $A$ có $${k}$ phần. Do đó $(${2*k+d})\\widehat A=${k}\\cdot180^\\circ=${180*k}^\\circ$.`,
      [180*(k+d), 180*d, 180*(2*k+d)]);
  }

  return {
    'g6/add-subtract-natural-numbers': { VD: inventoryAudit },
    'g6/order-of-operations': { VD: multiplicationBeforeSubtraction },
    'g6/comparing-fractions-mixed-numbers': { VD: leastFraction },
    'g7/congruent-triangles-sss': { VD: sssCorrespondingAngle },
    'g7/g7-add-subtract-polynomials': { VD: cancelPolynomialTerms },
    'g7/proportions': { VD: mixedUnitsProportion },
    'g8/cubes-of-sums-differences': { VD: cubeCoefficient },
    'g8/analysing-charts': { VD: compareChartParts },
    'g8/add-subtract-algebraic-fractions': { VD: likeFractions },
    'g8/multiply-divide-algebraic-fractions': { VD: cancelWithReciprocal },
    'g9/intro-to-circles': { VD: circleMembership },
    'g9/quadratic-equations': { VD: negativeQuadraticRoot },
    'g9/cyclic-quadrilaterals': { VD: pairedCyclicAngles }
  };
};

