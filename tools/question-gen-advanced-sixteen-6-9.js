'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function ledgerCorrection(r) {
    const before = int(r, 2, 14), err = int(r, 3, 11), use = int(r, 3, 10);
    return numeric('Sửa một thẻ ghi nhầm dấu rồi tính tổng sau khi bị trừ điểm',
      `Một trò chơi cộng điểm trên các thẻ. Sau khi tính tất cả thẻ, Lan có $${before}$ điểm. Lan phát hiện một thẻ $-${err}$ điểm đã bị nhập thành $+${err}$ điểm. Sau khi sửa, Lan bị trừ tiếp $${use}$ điểm do nộp muộn. Điểm có thể âm. Số điểm ghi trên bảng khi đó là bao nhiêu?`,
      before-2*err-use,
      `Bỏ giá trị nhập nhầm $+${err}$ rồi cộng giá trị đúng $-${err}$, tổng thay đổi $-${err}-${err}=-${2*err}$. Nộp muộn làm số điểm giảm thêm $${use}$. Kết quả là $${before}-${2*err}-${use}=${before-2*err-use}$.`,
      [before-err-use, before-2*err+use, before+2*err-use]);
  }

  function joinedPerimeter(r) {
    const a = int(r, 4, 11), d = int(r, 2, 7), h = int(r, 3, 9), leg = d+int(r, 2, 5);
    const b = a+2*d;
    return numeric('Tính chu vi hình ghép khi cạnh chung trở thành cạnh bên trong',
      `Ghép hình thang cân có hai đáy $${a}$ cm, $${b}$ cm và cạnh bên $${leg}$ cm với hình chữ nhật kích thước $${b}$ cm và $${h}$ cm. Hai hình nằm ở hai phía của cạnh chung dài $${b}$ cm. Tính chu vi hình ghép.`,
      a+b+2*leg+2*h,
      `Đường bao gồm đáy nhỏ và hai cạnh bên của hình thang, cùng ba cạnh còn lại của hình chữ nhật. Cạnh chung không nằm trên đường bao. Do đó chu vi bằng $${a}+2\\cdot${leg}+${b}+2\\cdot${h}=${a+b+2*leg+2*h}$ cm.`,
      [a+2*leg+b+2*h+b, a+2*leg+2*h, 2*(a+b+h)]);
  }

  function rayDistances(r) {
    const step = int(r, 3, 14), base = step+int(r, 2, 15);
    return numeric('So sánh độ dài trong hai trường hợp điểm nằm trên hai tia đối nhau',
      `Trên một đường thẳng, đoạn $AB$ dài $${base}$ cm. Hai điểm $M,N$ cách $A$ đúng $${step}$ cm, với $M$ nằm trên tia $AB$ và $N$ nằm trên tia đối của tia $AB$. Đoạn $BN$ dài hơn đoạn $BM$ bao nhiêu xentimét?`,
      2*step,
      `Vì $${step}\\lt${base}$, điểm $M$ nằm giữa $A$ và $B$, nên $BM=${base}-${step}=${base-step}$ cm. Điểm $A$ nằm giữa $B$ và $N$, nên $BN=${base}+${step}=${base+step}$ cm. Hiệu bằng $${base+step}-${base-step}=${2*step}$ cm.`,
      [step, base-step, base+step]);
  }

  function gearRatio(r) {
    const a = int(r, 3, 8), b = a+int(r, 1, 7), k = int(r, 4, 7), t = int(r, 2, 6);
    return numeric('Dùng tỉ lệ nghịch giữa số răng và số vòng quay của hai bánh răng',
      `Hai bánh răng ăn khớp. Bánh A có $${a*k}$ răng, bánh B có $${b*k}$ răng. Sau khi bánh A quay đúng $${b*t}$ vòng, bánh B đã quay bao nhiêu vòng?`,
      a*t,
      `Hai bánh có cùng số lượt răng đi qua vị trí ăn khớp. Gọi số vòng của B là $x$, ta có $${a*k}\\cdot${b*t}=${b*k}\\cdot x$. Suy ra $x=${a*t}$ vòng.`,
      [b*t, (a+b)*t, (b-a)*t]);
  }

  function largestTriangleSide(r) {
    const a = int(r, 3, 12), b = a+int(r, 2, 7);
    return numeric('Tìm cận nguyên lớn nhất cho cạnh còn lại',
      `Hai cạnh của một tam giác dài $${a}$ cm và $${b}$ cm. Độ dài cạnh thứ ba là một số nguyên xentimét. Chu vi lớn nhất của tam giác có thể bằng bao nhiêu xentimét?`,
      2*(a+b)-1,
      `Cạnh thứ ba phải nhỏ hơn tổng hai cạnh đã biết là $${a+b}$ cm. Số nguyên lớn nhất là $${a+b-1}$, cũng lớn hơn hiệu hai cạnh là $${b-a}$. Vậy chu vi lớn nhất là $${a}+${b}+${a+b-1}=${2*(a+b)-1}$ cm.`,
      [2*(a+b), 2*(a+b)+1, a+b-1]);
  }

  function similarPerimeter(r) {
    const edge = int(r, 3, 8), k = int(r, 2, 5), t = int(r, 2, 7);
    const perimeter = (3*edge+2)*k;
    return numeric('Tìm chu vi qua một cặp cạnh tương ứng của hai tam giác đồng dạng',
      `Hai tam giác đồng dạng. Tam giác thứ nhất có chu vi $${perimeter}$ cm và một cạnh dài $${edge*k}$ cm. Cạnh tương ứng của tam giác thứ hai dài $${edge*(k+t)}$ cm. Tính chu vi tam giác thứ hai.`,
      (3*edge+2)*(k+t),
      `Mọi cạnh tương ứng cùng được nhân với hệ số $${f(k+t,k)}$. Do chu vi là tổng các cạnh, chu vi cũng nhân với hệ số đó. Kết quả là $${perimeter}\\cdot${f(k+t,k)}=${(3*edge+2)*(k+t)}$ cm.`,
      [perimeter+edge*t, perimeter, perimeter*(k+t)]);
  }

  function angleAngleRatio(r) {
    const p = int(r, 2, 8), q = int(r, 3, 9), k = int(r, 2, 5);
    const m = k+int(r, 1, 5);
    return numeric('Ghép đúng cạnh tương ứng khi hai góc được nêu theo thứ tự khác',
      `Hai tam giác $ABC$ và $DEF$ có $\\widehat{ABC}=\\widehat{EDF}$ và $\\widehat{BCA}=\\widehat{DFE}$. Biết $AB=${p*k}$ cm, $DE=${p*m}$ cm và $BC=${q*k}$ cm. Tính $DF$ theo xentimét.`,
      q*m,
      `Theo trường hợp góc–góc, đỉnh $B$ ứng với $D$ và $C$ ứng với $F$. Đỉnh còn lại $A$ ứng với $E$. Vậy $AB$ ứng với $ED$ và $BC$ ứng với $DF$. Tỉ số từ tam giác đầu sang tam giác sau là $${f(m,k)}$, nên $DF=${q*k}\\cdot${f(m,k)}=${q*m}$ cm.`,
      [p*m, q*k, p*k+q*m]);
  }

  function equalPyramidVolumes(r) {
    const edge = int(r, 3, 9), h = 3*int(r, 2, 7), scale = int(r, 2, 5);
    const base = edge*edge;
    return numeric('So sánh thể tích hai hình chóp đều qua diện tích đáy và chiều cao',
      `Một hình chóp tứ giác đều có đáy là hình vuông cạnh $${edge}$ cm và chiều cao $${h}$ cm. Một hình chóp tam giác đều có chiều cao gấp $${scale}$ lần và cùng thể tích với hình chóp thứ nhất. Tính $${scale}$ lần diện tích đáy của hình chóp tam giác đều.`,
      base,
      `Thể tích hình chóp bằng $1/3$ tích diện tích đáy với chiều cao. Hai thể tích bằng nhau mà chiều cao của hình chóp tam giác gấp $${scale}$ lần, nên diện tích đáy của nó bằng $1/${scale}$ diện tích đáy hình chóp tứ giác. Nhân lại với $${scale}$ được diện tích hình vuông là $${base}$ cm².`,
      [base*scale, base*h/3, base+scale]);
  }

  function rightLegFromProjection(r) {
    const a = int(r, 2, 6), b = a+int(r, 1, 5), k = int(r, 2, 6);
    return numeric('Tìm cạnh góc vuông qua hình chiếu của nó trên cạnh huyền',
      `Tam giác $ABC$ vuông tại $A$, đường cao $AH$ hạ xuống $BC$. Biết $BH=${a*a*k}$ cm và $BC=${b*b*k}$ cm. Tính $AB$ theo xentimét.`,
      a*b*k,
      `Hai tam giác $ABH$ và $CBA$ đồng dạng vì đều vuông và cùng có góc tại $B$. Cạnh $BH$ ứng với $BA$, còn $AB$ ứng với $BC$. Do đó $AB^2=BH\\cdot BC=${(a*b*k)**2}$. Vậy $AB=${a*b*k}$ cm.`,
      [a*a*k, b*b*k, (b-a)*k]);
  }

  function inverseCubeRoot(r) {
    const p = int(r, 2, 6), q = int(r, 2, 8);
    return numeric('Tìm số dưới căn bậc ba bằng cách dùng thương rồi lập phương',
      `Tìm $x$ biết $\\sqrt[3]{-${p**3}}\\cdot\\sqrt[3]{x}=${p*q}$.`,
      -(q**3),
      `Căn bậc ba của $-${p**3}$ là $-${p}$. Chia hai vế cho $-${p}$, được $\\sqrt[3]{x}=-${q}$. Lập phương cho $x=-${q**3}$.`,
      [q**3, -q, -((p*q)**3)]);
  }

  function fenceLimit(r) {
    const b = int(r, 2, 9), w = int(r, 4, 14), spare = int(r, 1, 3);
    const maximum = 4*w+2*b+spare;
    return numeric('Tìm chiều rộng nguyên lớn nhất của khu đất có giới hạn chu vi',
      `Một khu đất hình chữ nhật có chiều dài hơn chiều rộng $${b}$ m. Chủ đất có tối đa $${maximum}$ m hàng rào để quây cả bốn cạnh. Nếu chiều rộng là một số nguyên mét thì lớn nhất bằng bao nhiêu?`,
      w,
      `Gọi chiều rộng là $x$ m, chiều dài là $x+${b}$ m. Điều kiện hàng rào là $2[x+(x+${b})]\\le${maximum}$, hay $4x\\le${4*w+spare}$. Vì $${spare}$ nhỏ hơn $4$, số nguyên lớn nhất thỏa mãn là $${w}$.`,
      [w-1, w+1, w+b]);
  }

  function coinAndSpinner(r) {
    const n = int(r, 6, 11), a = int(r, 2, n-2), b = int(r, 2, n-2);
    const win = n-a+1+b;
    const { n: p, d: q } = Q(win,2*n);
    return numeric('Đếm hai nhóm kết quả thuận lợi theo mặt đồng xu',
      `Gieo một đồng xu cân đối và quay độc lập một vòng quay có $${n}$ ô bằng nhau, đánh số từ $1$ đến $${n}$. Thắng nếu đồng xu ngửa và số trên vòng quay ít nhất là $${a}$, hoặc nếu đồng xu sấp và số đó không vượt quá $${b}$. Xác suất thắng là phân số tối giản $u/v$. Tính $u+v$.`,
      p+q,
      `Có $2\\cdot${n}=${2*n}$ kết quả đồng khả năng. Khi đồng xu ngửa, có $${n-a+1}$ số thắng. Khi đồng xu sấp, có $${b}$ số thắng. Hai nhóm rời nhau nên có $${win}$ kết quả thắng. Xác suất là $${f(win,2*n)}=${f(p,q)}$, cho tổng tử và mẫu $${p+q}$.`,
      [win, win+2*n+1, q]);
  }

  function entranceRationalEquation(r) {
    const a = int(r, 3, 9), k = int(r, 2, 8);
    return numeric('Rút gọn phân thức rồi kiểm tra nghiệm trước khi kết luận',
      `Giải phương trình $\\dfrac{x^2-${a*a}}{x-${a}}=${2*a+k}$.`,
      a+k,
      `Điều kiện là $x\\ne${a}$. Tách tử thành $(x-${a})(x+${a})$ rồi rút gọn, được $x+${a}=${2*a+k}$. Vậy $x=${a+k}$, thỏa điều kiện.`,
      [a, 2*a+k, k]);
  }

  return {
    'g6/add-subtract-integers': { VD: ledgerCorrection },
    'g6/quadrilateral-perimeter-area': { VD: joinedPerimeter },
    'g6/line-segments': { VD: rayDistances },
    'g7/direct-proportion': { VD: gearRatio },
    'g7/triangle-inequality': { VD: largestTriangleSide },
    'g8/similar-triangles': { VD: similarPerimeter },
    'g8/triangle-similarity-conditions': { VD: angleAngleRatio },
    'g8/regular-triangular-pyramids': { VD: equalPyramidVolumes },
    'g8/right-triangle-similarity': { VD: rightLegFromProjection },
    'g9/cube-roots': { VD: inverseCubeRoot },
    'g9/linear-inequalities-one-unknown': { VD: fenceLimit },
    'g9/event-probability-experiments': { VD: coinAndSpinner },
    'g9/practice-paper-grade10-2': { VD: entranceRationalEquation }
  };
};

