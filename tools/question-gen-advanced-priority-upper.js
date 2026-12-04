'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function symmetricTrig(r) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const obtuse = int(r, 0, 1) === 1;
    const scale = int(r, 1, 4), sum = obtuse ? a - b : a + b;
    const product = obtuse ? -a * b : a * b;
    const answer = scale * product * sum;
    return numeric('Tính biểu thức lượng giác đối xứng từ tổng sin và côsin',
      `Biết góc $\\alpha$ nằm giữa $0^\\circ$ và $180^\\circ$ và $\\sin\\alpha+\\cos\\alpha=${f(sum, c)}$. Tính $${scale * c ** 3}(\\sin^2\\alpha\\cos\\alpha+\\sin\\alpha\\cos^2\\alpha)$.`,
      answer,
      `Bình phương tổng đã cho rồi dùng $\\sin^2\\alpha+\\cos^2\\alpha=1$, suy ra $\\sin\\alpha\\cos\\alpha=${f(product, c * c)}$. Biểu thức trong ngoặc bằng tích $\\sin\\alpha\\cos\\alpha(\\sin\\alpha+\\cos\\alpha)$. Nhân với $${scale * c ** 3}$, kết quả bằng $${answer}$.`,
      [-answer, scale * product, scale * sum * sum]);
  }

  function combinedMeasurements(r) {
    const first = int(r, 40, 85), offset = int(r, 3, 7), precision = int(r, 5, 10);
    const overlapLoss = int(r, 1, 2);
    const second = first + offset, firstError = precision + offset - 2 * overlapLoss, secondError = precision;
    const lower = second - secondError, upper = first + firstError;
    return numeric('Tìm cận sai số tốt nhất khi kết hợp hai phép đo',
      `Hai phép đo cùng một độ dài cho kết quả $${first}$ cm với sai số tuyệt đối không quá $${firstError}$ cm và $${second}$ cm với sai số không quá $${secondError}$ cm. Chọn một số xentimét làm giá trị gần đúng mới. Cận sai số tuyệt đối nhỏ nhất có thể bảo đảm từ hai phép đo là bao nhiêu xentimét?`,
      (upper - lower) / 2,
      `Hai khoảng giá trị có thể lần lượt là $[${first - firstError};${upper}]$ và $[${lower};${second + secondError}]$. Giao là $[${lower};${upper}]$. Chọn trung điểm của giao thì cách mỗi đầu mút bằng nửa độ dài đoạn. Với mọi cách chọn, khoảng cách lớn hơn trong hai khoảng cách đến đầu mút ít nhất bằng nửa độ dài đoạn. Cận tối ưu là $(${upper}-${lower}):2=${(upper - lower) / 2}$ cm.`,
      [upper - lower, firstError, offset + firstError]);
  }

  function batchParabola(r) {
    const batch = 2 * int(r, 2, 5), k = int(r, 2, 6), a = int(r, 2, 7);
    const max = 1000 + 25 * int(r, 2, 12), doubledVertex = batch * (2 * k + 1) + 1;
    const x = batch * (k + 1), loss = a * (batch - 1) ** 2;
    return numeric('Tìm giá trị lớn nhất của hàm bậc hai khi số sản phẩm phải theo lô',
      `Lợi nhuận khi bán $x$ sản phẩm được mô hình bằng $P(x)=${max}-${a}(2x-${doubledVertex})^2$. Xưởng chỉ bán theo lô $${batch}$ sản phẩm, tức $x$ là một bội nguyên không âm của $${batch}$. Tính lợi nhuận lớn nhất theo mô hình.`,
      max - loss,
      `Đỉnh parabol có hoành độ $${f(doubledVertex, 2)}$, nằm giữa $${batch * k}$ và $${x}$. Đây là hai bội lân cận. Độ lệch của $2x$ khỏi $${doubledVertex}$ lần lượt là $${batch + 1}$ và $${batch - 1}$ tại hai bội này. Các bội xa hơn cho bình phương lớn hơn, nên chọn $x=${x}$ và được $P(x)=${max - loss}$.`,
      [max, max - a * (batch + 1) ** 2, max - loss - a]);
  }

  function shiftedRadical(r) {
    const k = int(r, 2, 9), a = int(r, 1, k - 1), b = int(r, 2, 8);
    const x = k + b;
    const c = x - a * a;
    const radicand = c === 0 ? 'x' : c < 0 ? 'x+' + (-c) : 'x-' + c;
    const answer = a === 1 ? 2 * x - 1 : x;
    const accepted = a === 1 ? "hai giá trị $x=" + (x - 1) + "$ và $x=" + x + "$" : "chỉ còn $x=" + x + "$";
    return numeric('Kiểm tra điều kiện sau khi giải phương trình có căn',
      `Giải phương trình $\\sqrt{${radicand}}=x-${x - a}$ trên tập số thực. Tính tổng các nghiệm.`,
      answer,
      `Đặt $t=x-${x - a}$, cần $t\\ge 0$. Sau khi bình phương, phương trình trở thành $t^2-t=${a * (a - 1)}$, tức $(t-${a})(t+${a - 1})=0$. Hai giá trị là $t=${a}$ và $t=${1 - a}$. Áp điều kiện $t\\ge 0$ và đổi về $x$, ta được ${accepted}. Tổng bằng $${answer}$.`,
      [x + a, x - a, 2 * x]);
  }

  function alternatingProgression(r) {
    const q = int(r, 2, 5), first = int(r, 2, 16);
    const oddSum = first * (1 + q ** 2 + q ** 4), evenSum = -q * oddSum;
    return numeric('Tách tổng các số hạng lẻ và chẵn của cấp số nhân',
      `Cho cấp số nhân $(u_n)$ có $u_1>0$ và công bội âm. Biết $u_1+u_3+u_5=${oddSum}$ và $u_2+u_4+u_6=${evenSum}$. Hỏi $u_4$ bằng bao nhiêu?`,
      -first * q ** 3,
      `Mỗi số hạng chẵn bằng số hạng lẻ liền trước nhân với công bội. Vì vậy công bội là $${evenSum}:${oddSum}=-${q}$. Mặt khác $u_1+u_3+u_5=u_1(1+${q}^2+${q}^4)$, suy ra $u_1=${first}$. Do đó $u_4=${first}(-${q})^3=${-first * q ** 3}$.`,
      [first * q ** 3, -first * q ** 2, -first * q ** 4]);
  }

  function radicandDifference(r) {
    const a = int(r, 2, 12), b = int(r, 4, 15), c = int(r, 1, b - 1);
    const answer = b - c;
    return numeric('Khử căn của hai số hạng có cùng phần tăng trưởng',
      `Đặt $L=\\lim_{n\\to+\\infty} n\\left(\\sqrt{n^2+${a}n+${b}}-\\sqrt{n^2+${a}n+${c}}\\right)$. Tính $2L$.`,
      answer,
      `Nhân với biểu thức liên hợp, biểu thức dưới dấu giới hạn thành $\\dfrac{${answer}n}{\\sqrt{n^2+${a}n+${b}}+\\sqrt{n^2+${a}n+${c}}}$. Chia tử và mẫu cho $n$, hai căn dưới mẫu sau khi chia đều tiến đến $1$. Vậy $L=${f(answer, 2)}$, nên $2L=${answer}$.`,
      [answer / 2, 2 * answer, a + answer]);
  }

  function brakingInterval(r) {
    const a = int(r, 1, 6), b = a + int(r, 2, 8), c = int(r, 2, 15);
    return numeric('Tìm độ dài khoảng thời gian gia tốc âm bằng đạo hàm cấp hai',
      `Tọa độ của một vật trên trục số là $s(t)=t^4-${2 * (a + b)}t^3+${6 * a * b}t^2+${c}t$ mét, với $t\\ge 0$ tính bằng giây. Trong bao nhiêu giây gia tốc của vật mang dấu âm?`,
      b - a,
      `Gia tốc là $s''(t)=12t^2-${12 * (a + b)}t+${12 * a * b}=12(t-${a})(t-${b})$. Tích âm khi $${a}<t<${b}$ và không âm ngoài khoảng đó. Khoảng gia tốc âm dài $${b}-${a}=${b - a}$ giây.`,
      [a + b, a, b]);
  }

  function commonClubs(r, reverse = false) {
    const both = int(r, 3, 10), musicOnly = int(r, 4, 12), sportOnly = int(r, 5, 13), neither = int(r, 4, 11);
    const union = both + musicOnly + sportOnly, n = union + neither;
    if (reverse) {
      const { n: numerator, d: denominator } = Q(neither * (neither - 1), n * (n - 1));
      return numeric('Tính xác suất phần bù sau khi hợp hai nhóm chồng lấn',
        `Lớp có $${n}$ học sinh, trong đó $${both + musicOnly}$ em tham gia câu lạc bộ nhạc, $${both + sportOnly}$ em tham gia câu lạc bộ thể thao và $${both}$ em tham gia cả hai. Chọn ngẫu nhiên hai học sinh phân biệt. Xác suất cả hai học sinh đều không tham gia câu lạc bộ nào trong hai câu lạc bộ trên bằng $m/n$ ở dạng tối giản. Tính $m+n$.`,
        numerator + denominator,
        `Có $${both + musicOnly}+${both + sportOnly}-${both}=${union}$ học sinh tham gia ít nhất một câu lạc bộ, nên có $${neither}$ em ngoài cả hai nhóm. Xác suất lần lượt rút hai em từ nhóm này mà không hoàn lại là $${f(neither, n)}\\cdot${f(neither - 1, n - 1)}=${f(numerator, denominator)}$. Vậy tổng tử và mẫu là $${numerator + denominator}$.`,
        [denominator, neither + n, numerator + denominator + 1]);
    }
    return numeric('Tìm số người tham gia đồng thời từ tổng và phần bù của hợp',
      `Lớp có $${n}$ học sinh, trong đó $${both + musicOnly}$ em tham gia câu lạc bộ nhạc, $${both + sportOnly}$ em tham gia câu lạc bộ thể thao và $${neither}$ em không tham gia câu lạc bộ nào trong hai câu lạc bộ này. Có bao nhiêu học sinh tham gia cả hai?`,
      both,
      `Số học sinh tham gia ít nhất một câu lạc bộ là $${n}-${neither}=${union}$. Khi cộng số người của mỗi câu lạc bộ, mỗi người thuộc cả hai được tính hai lần. Vậy có $${both + musicOnly}+${both + sportOnly}-${union}=${both}$ người thuộc cả hai.`,
      [union, neither, musicOnly + sportOnly]);
  }

  function rationalExtrema(r) {
    const j = int(r, 3, 7), factor = j + pick(r, [-1, 1]);
    const k = j * factor * int(r, 2, 6), right = k * factor;
    const left = k / j, highLeft = left + k * j, highRight = right + k / factor;
    const answer = Math.max(highLeft, highRight) - 2 * k;
    return numeric('So sánh hai đầu mút và điểm dừng của hàm phân thức',
      `Cho $g(x)=x+\\dfrac{${k * k}}{x}$ trên đoạn $[${left};${right}]$. Tính hiệu giá trị lớn nhất và giá trị nhỏ nhất của $g$ trên đoạn này.`,
      answer,
      `Đạo hàm $g'(x)=1-\\dfrac{${k * k}}{x^2}$ âm khi $0<x<${k}$ và dương khi $x>${k}$. Điểm $x=${k}$ nằm trong đoạn, cho giá trị nhỏ nhất $g(${k})=${2 * k}$. Hai đầu mút cho lần lượt $${highLeft}$ và $${highRight}$. Chọn giá trị lớn hơn rồi trừ $${2 * k}$, được $${answer}$.`,
      [highLeft, highRight, Math.min(highLeft, highRight) - 2 * k]);
  }

  function shiftedQuartiles(r) {
    const first = int(r, 5, 20), width = int(r, 4, 12), a = int(r, 2, 8), b = int(r, 2, 6);
    const groups = [0, 1, 2, 3, 4].map((i) => `[${first + i * width};${first + (i + 1) * width})`);
    const c = 2 * (a + b);
    return numeric('Dự đoán khoảng tứ phân vị khi nhân đôi một nhóm ở giữa',
      `Mẫu ghép nhóm gồm các lớp $${groups.join(',\\ ')}$ với tần số theo thứ tự $${a},${b},${c},${b},${a}$. Khi nhân đôi tần số của nhóm thứ ba, các nhóm còn lại giữ tần số, khoảng tứ phân vị của mẫu giảm bao nhiêu?`,
      width / 4,
      `Ban đầu cỡ mẫu là $${4 * (a + b)}$. Vị trí tứ phân vị là $${a + b}$ và $${3 * (a + b)}$, đúng hai biên của nhóm thứ ba, nên khoảng tứ phân vị bằng $${width}$. Sau khi nhân đôi tần số nhóm đó, cỡ mẫu là $${6 * (a + b)}$. Hai vị trí mới cách đầu nhóm thứ ba lần lượt $${f(a + b, 2)}$ và $${f(7 * (a + b), 2)}$, tức ở $1/8$ và $7/8$ bề rộng nhóm. Khoảng mới bằng $3/4$ bề rộng, giảm $${f(width, 4)}$.`,
      [width / 2, width * 3 / 4, width]);
  }

  function planeIntercept(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9), c = int(r, 2, 7);
    const x0 = int(r, 1, 6), y0 = int(r, 1, 6), z0 = int(r, 2, 9);
    const w = -a * x0 - b * y0 - c * z0;
    return numeric('Tìm hệ số mặt phẳng qua ba điểm nhờ các vectơ chỉ phương',
      `Trong hệ tọa độ $Oxyz$, mặt phẳng qua $A(${x0};${y0};${z0})$, $B(${x0 + b};${y0 - a};${z0})$ và $C(${x0};${y0 + c};${z0 - b})$ có phương trình $${a}x+my+nz+p=0$. Tính $m+n+p$.`,
      b + c + w,
      `Vectơ pháp tuyến $(${a};m;n)$ vuông góc với $\\overrightarrow{AB}=(${b};-${a};0)$ và $\\overrightarrow{AC}=(0;${c};-${b})$. Từ tích vô hướng với $\\overrightarrow{AB}$ suy ra $m=${b}$. Từ tích vô hướng với $\\overrightarrow{AC}$ suy ra $n=${c}$. Thế tọa độ $A$ cho $p=${w}$, vậy tổng là $${b + c + w}$.`,
      [-w, b + c - w, w]);
  }

  function cubicRegion(r) {
    const a = int(r, 1, 8), k = int(r, 2, 8), scale = int(r, 1, 5);
    const answer = scale * k ** 4;
    return numeric('Tính tổng hai miền diện tích giữa đồ thị bậc ba và đường thẳng',
      `Tính tổng diện tích các miền hữu hạn được giới hạn bởi đồ thị $y=${2 * scale}(x-${a})^3$ và đường thẳng $y=${2 * scale * k * k}(x-${a})$.`,
      answer,
      `Đặt $t=x-${a}$. Hai đồ thị cắt nhau tại $t=-${k},0,${k}$. Hiệu hai hàm là hàm lẻ theo $t$, nên hai miền ở hai phía của $t=0$ có diện tích bằng nhau. Trên $[0;${k}]$, đường thẳng ở trên đồ thị bậc ba. Vậy diện tích cần tìm là $2\\int_0^{${k}}${2 * scale}(${k * k}t-t^3)\\,dt=${answer}$.`,
      [answer / 2, answer * 2, answer / k]);
  }

  function shortAnswerScore(r) {
    const correctMulti = int(r, 3, 11);
    const trueFalse = int(r, 2, 7) * 25;
    const short = int(r, 1, 6);
    const score = 25 * correctMulti + trueFalse + 50 * short;
    return numeric('Suy số câu trả lời ngắn đúng từ tổng điểm thi thử',
      `Một bài thi thử chấm mỗi câu trắc nghiệm đúng được $25$ đơn vị điểm, mỗi câu trả lời ngắn đúng được $50$ đơn vị. Thí sinh đúng $${correctMulti}$ câu trắc nghiệm, được $${trueFalse}$ đơn vị ở phần đúng/sai và có tổng $${score}$ đơn vị. Thí sinh đúng bao nhiêu câu trả lời ngắn?`,
      short,
      `Điểm từ các câu trắc nghiệm là $25\\cdot${correctMulti}=${25 * correctMulti}$. Trừ điểm trắc nghiệm và đúng/sai khỏi tổng, phần trả lời ngắn còn $${score}-${25 * correctMulti}-${trueFalse}=${50 * short}$ đơn vị. Chia cho $50$ được $${short}$ câu đúng.`,
      [short + 1, 2 * short, score / 50]);
  }

  return {
    'g10/trig-ratios-0-180': { VDC: symmetricTrig },
    'g10/approximations-errors': { VDC: combinedMeasurements },
    'g10/quadratic-function': { VDC: batchParabola },
    'g10/equations-reducible-quadratic': { VD: shiftedRadical },
    'g11/geometric-progressions': { VDC: alternatingProgression },
    'g11/sequence-limits': { VDC: radicandDifference },
    'g11/second-derivative': { VDC: brakingInterval },
    'g11/union-intersection-events': { VD: commonClubs, VDC: (r) => commonClubs(r, true) },
    'g12/max-min-values': { VDC: rationalExtrema },
    'g12/grouped-range-iqr': { VDC: shiftedQuartiles },
    'g12/plane-equation': { VDC: planeIntercept },
    'g12/review-integrals': { VDC: cubicRegion },
    'g12/exam-format-strategy': { VD: shortAnswerScore }
  };
};

