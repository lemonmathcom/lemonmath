'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function gardenLanes(r) {
    const a = int(r, 12, 27), b = int(r, 10, 22), w = int(r, 2, 4);
    const path = (a + b - w) * w;
    return numeric('Tính diện tích còn lại sau khi trừ hai lối đi giao nhau',
      `Một vườn hình chữ nhật dài $${a}$ m, rộng $${b}$ m. Làm hai lối đi rộng $${w}$ m cắt vuông góc nhau. Một lối chạy hết chiều dài, lối kia chạy hết chiều rộng. Hỏi diện tích còn lại để trồng cây là bao nhiêu mét vuông?`,
      a * b - path,
      `Hai lối đi có diện tích riêng là $${a * w}$ và $${b * w}$ m², nhưng phần giao nhau là một hình vuông diện tích $${w * w}$ m². Tính phần giao một lần, tổng diện tích lối đi là $${a * w}+${b * w}-${w * w}=${path}$ m². Diện tích trồng cây là $${a * b}-${path}=${a * b - path}$ m².`,
      [a * b - (a + b) * w, path, (a - 2 * w) * (b - 2 * w)]);
  }

  function exteriorAngle(r) {
    const a = int(r, 34, 60), k = int(r, 2, 4), x = int(r, 17, 22);
    const ext = a + (k + 1) * x;
    return numeric('Tìm một góc trong từ góc ngoài và quan hệ giữa hai góc',
      `Kéo dài cạnh $BC$ của tam giác $ABC$ qua $C$ đến $D$. Biết $\\widehat{ACD}=${ext}^\\circ$ và góc $A$ lớn hơn $${k}$ lần góc $B$ đúng $${a}^\\circ$. Tính góc $B$ theo độ.`,
      x,
      `Góc ngoài tại $C$ bằng tổng hai góc trong không kề, tức $\\widehat A+\\widehat B=${ext}^\\circ$. Gọi góc $B$ là $u$ độ. Ta có $(${k}+1)u+${a}=${ext}$, suy ra $u=${x}$ độ.`,
      [x + 1, ext - a, a]);
  }

  function medianLength(r) {
    const n = int(r, 4, 13), p = int(r, 2, 7), q = int(r, 2, 9);
    return numeric('Tính tổng hai đường trung tuyến từ các đoạn gần trọng tâm',
      `Gọi $G$ là trọng tâm của tam giác $ABC$, $M$ và $N$ lần lượt là trung điểm của $BC$ và $CA$. Biết $GM=${n}$ cm và $BG=${2 * (n + p)}$ cm. Tính $AM+BN$ theo xentimét.`,
      3 * (2 * n + p),
      `Trên mỗi đường trung tuyến, trọng tâm chia đoạn theo tỉ số $2:1$ tính từ đỉnh. Do đó $AM=3GM=${3*n}$ cm. Từ $BG=${2*(n+p)}$ cm, suy ra $GN=${n+p}$ cm, nên $BN=${3*(n+p)}$ cm. Tổng bằng $${3*(2*n+p)}$ cm.`,
      [3*n + 2*(n+p), 2*(2*n+p), 3*(2*n+p)+q]);
  }

  function matchingRatios(r) {
    const a = int(r, 3, 8), b = a + int(r, 2, 6), x = int(r, 3, 10);
    return numeric('Tìm số món mỗi nhóm từ tỉ lệ và phần chênh lệch',
      `Hai tổ đóng gói số quyển vở theo tỉ lệ $${a}:${b}$. Tổ thứ hai đóng nhiều hơn tổ thứ nhất $${(b-a)*x}$ quyển. Cả hai tổ đóng được bao nhiêu quyển?`,
      (a+b)*x,
      `Hiệu giữa hai số phần là $${b-a}$. Mỗi phần có $${(b-a)*x}:${b-a}=${x}$ quyển. Tổng có $${a+b}$ phần, nên cả hai tổ đóng được $${(a+b)*x}$ quyển.`,
      [a*x, b*x, (a+b)*(x+1)]);
  }

  function algebraGradient(r) {
    const n = int(r, 2, 10), x = int(r, -6, 9), y = int(r, -8, 12), run = int(r, 2, 7);
    const signed = pick(r, [-1, 1]) * n;
    return numeric('Dùng độ dốc để suy ra tung độ của điểm trên đường thẳng',
      `Đường thẳng $d$ đi qua $A(${x};${y})$ và điểm $B$ có hoành độ $${x+run}$. Hệ số góc của $d$ bằng $${signed}$. Tính tung độ của $B$.`,
      y + signed*run,
      `Hiệu hoành độ của $B$ và $A$ là $${run}$. Hệ số góc bằng hiệu tung độ chia cho hiệu hoành độ, nên hiệu tung độ là $${run}\\cdot(${signed})=${signed*run}$. Tung độ cần tìm là $${y}+(${signed*run})=${y+signed*run}$.`,
      [y + signed, y - signed*run, signed*run]);
  }

  function rightScale(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const x = int(r, 2, 7), k = int(r, 2, 5);
    return numeric('Tính cạnh tương ứng theo tỉ số của hai cạnh huyền',
      `Hai tam giác vuông có một góc nhọn bằng nhau. Tam giác nhỏ có cạnh huyền dài $${c*x}$ cm và cạnh đối diện góc nhọn đó dài $${a*x}$ cm. Cạnh huyền tam giác lớn dài $${c*x*k}$ cm. Cạnh đối diện góc nhọn đã cho của tam giác lớn dài bao nhiêu xentimét?`,
      a*x*k,
      `Hai tam giác vuông đồng dạng vì có góc nhọn tương ứng bằng nhau. Tỉ số cạnh huyền lớn với cạnh huyền nhỏ là $${c*x*k}:${c*x}=${k}$. Cạnh đối diện trong tam giác lớn dài $${a*x}\\cdot${k}=${a*x*k}$ cm.`,
      [a*x, c*x*k, b*x*k]);
  }

  function inequalityBounds(r, inverse = false) {
    const a = int(r, 2, 9), b = int(r, 3, 12), k = int(r, 2, 8);
    if (inverse) {
      const bound = (k + 1) * a * a + b;
      return numeric('Tìm hệ số để bất đẳng thức bậc hai đúng với mọi số thực',
        `Tìm số nguyên $m$ nhỏ nhất để bất đẳng thức $x^2-${2*a}x+m\\geq${k*a*a+b}$ đúng với mọi số thực $x$.`,
        bound,
        `Viết vế trái thành $(x-${a})^2+m-${a*a}$. Bình phương luôn không âm và bằng $0$ tại $x=${a}$, nên bất đẳng thức đúng với mọi $x$ khi và chỉ khi $m-${a*a}\\geq${k*a*a+b}$. Số nguyên nhỏ nhất thỏa mãn là $${bound}$.`,
        [k*a*a + b, bound - a, bound + 1]);
    }
    return numeric('Đổi chiều bất đẳng thức khi nhân với số âm',
      `Cho $x\\leq${a}$, $y\\leq${b}$. Tìm giá trị nhỏ nhất của $-${k}x-2y$.`,
      -k*a-2*b,
      `Nhân hai bất đẳng thức với các số âm, được $-${k}x\\geq-${k*a}$ và $-2y\\geq-${2*b}$. Cộng lại cho cận dưới $${-k*a-2*b}$, đạt được tại $x=${a}$ và $y=${b}$.`,
      [k*a+2*b, -k*a, 2*b-k*a]);
  }

  function crossingCircles(r, inverse = false) {
    const a = int(r, 5, 14), b = int(r, 2, a - 1), lower = a - b, upper = a + b;
    if (inverse) {
      const unit = int(r, 2, 5);
      return numeric('Đếm vị trí cắt nhau khi tâm thứ hai dịch chuyển theo các bước cố định',
        `Hai đường tròn có bán kính $${a}$ cm và $${b}$ cm. Khoảng cách hai tâm bằng $${unit}n$ cm, với $n$ là số nguyên dương. Có bao nhiêu giá trị của $n$ để hai đường tròn cắt nhau tại đúng hai điểm?`,
        Math.floor((upper - 1)/unit) - Math.floor(lower/unit),
        `Để có đúng hai giao điểm, khoảng cách hai tâm phải lớn hơn hiệu bán kính và nhỏ hơn tổng bán kính. Vậy $${lower}\\lt${unit}n\\lt${upper}$. Đếm các bội của $${unit}$ từ $${lower+1}$ đến $${upper-1}$, được $${Math.floor((upper - 1)/unit) - Math.floor(lower/unit)}$ giá trị.`,
        [Math.floor(upper/unit) - Math.floor(lower/unit), Math.floor((upper-1)/unit), upper - lower]);
    }
    return numeric('Khôi phục hai bán kính từ khoảng cách tiếp xúc trong và ngoài',
      `Hai đường tròn có bán kính khác nhau. Khoảng cách hai tâm khi tiếp xúc ngoài là $${upper}$ cm, còn khi tiếp xúc trong là $${lower}$ cm. Tính bán kính đường tròn nhỏ theo xentimét.`,
      b,
      `Khi tiếp xúc ngoài, khoảng cách bằng tổng bán kính. Khi tiếp xúc trong, khoảng cách bằng hiệu bán kính. Lấy tổng trừ hiệu, được hai lần bán kính nhỏ: $${upper}-${lower}=${2*b}$. Vậy bán kính nhỏ là $${b}$ cm.`,
      [a, 2*b, upper - b + 1]);
  }

  function inscribedArc(r) {
    const a = int(r, 28, 70), b = int(r, 10, 37);
    return numeric('Dùng góc nội tiếp để tính một cung lớn',
      `Ba điểm $A,B,M$ nằm trên cùng một đường tròn. Góc nội tiếp $AMB$ đo $${a}^\\circ$. Trên cung $AB$ không chứa $M$, chọn điểm $P$ sao cho cung $AP$ có số đo $${b}^\\circ$. Tính số đo cung lớn $PB$ theo độ.`,
      360 - 2*a + b,
      `Cung $AB$ không chứa $M$ bị chắn bởi góc nội tiếp nên đo $2\\cdot${a}=${2*a}^\\circ$. Vì $P$ nằm giữa $A$ và $B$ trên cung này, cung nhỏ $PB$ đo $${2*a}-${b}=${2*a-b}^\\circ$. Cung lớn còn lại đo $360^\\circ-${2*a-b}^\\circ=${360-2*a+b}^\\circ$.`,
      [360 - 2*a - b, 2*a - b, 360 - a - b]);
  }

  function sectorFromChord(r) {
    const radius = int(r, 5, 15), multiplier = int(r, 2, 5), angle = 30 * multiplier;
    return numeric('Tìm độ dài cung còn lại từ bán kính và góc ở tâm',
      `Đường tròn tâm $O$ bán kính $${radius}$ cm. Hai bán kính $OA$ và $OB$ tạo góc $${angle}^\\circ$. Độ dài cung lớn $AB$ có dạng $m\\pi/6$ cm. Tìm $m$.`,
      radius * (12 - multiplier),
      `Cung lớn có số đo $360^\\circ-${angle}^\\circ=${360-angle}^\\circ$. Nhân chu vi $2\\pi\\cdot${radius}$ với $${f(360-angle,360)}$ cho độ dài $${f(radius*(12-multiplier),6)}\\pi$ cm. Vậy $m=${radius*(12-multiplier)}$.`,
      [radius*multiplier, radius*12, radius*(6-multiplier)]);
  }

  return {
    'g6/quadrilateral-perimeter-area': { VD: gardenLanes },
    'g7/triangle-angle-sum': { VD: exteriorAngle },
    'g7/medians-angle-bisectors': { VD: medianLength },
    'g7/proportions': { VD: matchingRatios },
    'g8/gradient-of-a-line': { VD: algebraGradient },
    'g8/right-triangle-similarity': { VD: rightScale },
    'g9/inequalities-and-properties': { VD: inequalityBounds, VDC: (r) => inequalityBounds(r, true) },
    'g9/two-circle-positions': { VD: crossingCircles, VDC: (r) => crossingCircles(r, true) },
    'g9/inscribed-angles': { VD: inscribedArc },
    'g9/intro-to-circles': { VD: sectorFromChord }
  };
};
