'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function exactlyTwoSets(r) {
    const a = int(r, 2, 7), b = int(r, 3, 8), c = int(r, 2, 9), k = int(r, 2, 5);
    const single = int(r, 12, 29);
    const union = single + a + b + c + k;
    const combined = single + 2 * (a + b + c) + 3 * k;
    return numeric('Tìm phần tử thuộc đúng hai tập hợp từ số lượt đếm',
      `Ba tập hợp hữu hạn $A,B,C$ có $|A\\cup B\\cup C|=${union}$ và $|A|+|B|+|C|=${combined}$. Biết có $${k}$ phần tử thuộc đồng thời cả ba tập hợp. Có bao nhiêu phần tử thuộc đúng hai trong ba tập hợp?`,
      a + b + c,
      `Trong tổng $|A|+|B|+|C|$, mỗi phần tử ở đúng hai tập được đếm thừa một lần so với khi đếm hợp, còn mỗi phần tử ở ba tập được đếm thừa hai lần. Số lượt thừa là $${combined}-${union}=${combined - union}$. Bớt $2\\cdot${k}=${2 * k}$ lượt của phần giao cả ba, còn $${a + b + c}$ phần tử thuộc đúng hai tập.`,
      [combined - union, combined - union - k, union - k]);
  }

  function diceAbove(r) {
    const first = int(r, 3, 5), second = int(r, 4, 6);
    const threshold = int(r, 5, first + second - 1), choices = Array.from({ length: first }, (_, i) => i + 1);
    const rowCounts = choices.map((i) => Math.max(0, second - Math.max(1, threshold - i) + 1));
    const good = rowCounts.reduce((a, b) => a + b, 0), total = first * second;
    const { n, d } = Q(good, total);
    return numeric('Đếm xác suất tổng hai số bằng cách chia nhóm theo lần rút đầu',
      `Hộp A có các thẻ từ $1$ đến $${first}$, hộp B có các thẻ từ $1$ đến $${second}$. Mỗi hộp chỉ có một thẻ mang mỗi số. Rút ngẫu nhiên độc lập một thẻ từ mỗi hộp. Viết xác suất để tổng hai số ít nhất bằng $${threshold}$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n + d,
      `Có $${first}\\cdot${second}=${total}$ cặp kết quả đồng khả năng. Với số $i$ của hộp A, cần số từ hộp B ít nhất là $${threshold}-i$. Lần lượt xét $i=${choices.join(', ')}$, số thẻ B đạt yêu cầu tương ứng là $${rowCounts.join(', ')}$. Có tổng cộng $${good}$ cặp thuận lợi. Xác suất rút gọn là $${f(n, d)}$, nên $m+n=${n + d}$.`,
      [good, total, total + good]);
  }

  function integerQuadraticSign(r) {
    const length = int(r, 4, 10), right = int(r, 5, 14), lower = -int(r, 2, 7);
    const upper = right + int(r, 2, 5);
    const first = Math.max(lower - 1, right - length + 1), last = Math.min(right - 1, upper - length + 1);
    return numeric('Xác định độ dài khoảng nguyên có dấu âm từ tham số dịch chuyển',
      `Xét tam thức $P(x)=(x-m)(x-m-${length})$, với $m$ nguyên. Có bao nhiêu giá trị của $m$ sao cho toàn bộ các số nguyên $x$ thỏa $P(x)\\lt0$ đều thuộc đoạn $[${lower};${upper}]$, và trong số đó có $x=${right}$?`,
      last - first + 1,
      `Tam thức có hai nghiệm $m$ và $m+${length}$, hệ số bậc hai dương. Các nghiệm nguyên của $P(x)\\lt0$ là $m+1,\\ldots,m+${length - 1}$. Điều kiện chứa $${right}$ cho $${right - length + 1}\\le m\\le${right - 1}$. Điều kiện nằm trong đoạn cho thêm $${lower - 1}\\le m\\le${upper - length + 1}$. Lấy phần chung, $m$ chạy từ $${first}$ đến $${last}$, có $${last - first + 1}$ giá trị.`,
      [length, length - 1, upper - lower]);
  }

  function arithmeticProgression(r) {
    const u = int(r, 2, 12), d = int(r, 2, 7), k = int(r, 3, 9), n = 2 * k + 1;
    const sum = n * (u + k * d);
    return numeric('Khôi phục công sai từ số hạng giữa và hai tổng khác nhau',
      `Một cấp số cộng có tổng $${n}$ số hạng đầu là $${sum}$. Tổng số hạng thứ $2$ và số hạng cuối trong $${n}$ số hạng đó bằng $${2 * (u + k * d) + d}$. Tính tổng $${n + 2}$ số hạng đầu.`,
      (n + 2) * (u + (k + 1) * d),
      `Vì có $${n}$ số hạng, trung bình của các số hạng bằng số hạng giữa $u_{${k + 1}}=${sum}:${n}=${u + k * d}$. Tổng số hạng đầu và cuối bằng hai lần số hạng giữa, tức $${2 * (u + k * d)}$. So sánh với tổng số hạng thứ $2$ và cuối, được công sai $d=${d}$. Khi xét $${n + 2}$ số hạng đầu, số hạng giữa tăng thêm $d$, thành $${u + (k + 1) * d}$. Tổng mới là $${(n + 2) * (u + (k + 1) * d)}$.`,
      [sum + 2 * d, (n + 2) * (u + k * d), (n + 1) * (u + (k + 1) * d)]);
  }

  function nestedVolumes(r) {
    const a = int(r, 2, 6), h = int(r, 3, 9), k = int(r, 2, 4);
    const top = 9 * a * a * h, whole = top * k ** 3;
    return numeric('So sánh thể tích hai hình chóp từ tỉ số kích thước',
      `Một hình chóp đáy vuông có đáy cạnh $${3 * k * a}$ cm và chiều cao $${3 * k * h}$ cm. Cắt hình chóp bằng một mặt phẳng song song với đáy. Phần chứa đỉnh là hình chóp nhỏ có cạnh đáy $${3 * a}$ cm. Tính thể tích phần nằm giữa hai đáy theo cm³.`,
      whole - top,
      `Hình chóp nhỏ đồng dạng với hình chóp lớn theo tỉ số $1:${k}$, nên chiều cao của nó là $${3 * h}$ cm. Dùng công thức $V=Sh/3$, thể tích hình chóp lớn là $${whole}$ cm³, còn hình chóp nhỏ là $${top}$ cm³. Hiệu hai thể tích là $${whole - top}$ cm³.`,
      [whole, top, whole + top]);
  }

  function repeatedParallelPlanes(r, inverse = false) {
    const a = int(r, 2, 8), b = int(r, 3, 11), p = int(r, 1, 5), q = int(r, 2, 7);
    const length = p + q + int(r, 2, 6);
    const info = `Ba mặt phẳng phân biệt đôi một song song cắt đường thẳng $d$ tại $A,B,C$ theo thứ tự đó và cắt đường thẳng $d'$ tại $A',B',C'$ tương ứng. Biết $AB=${a * p}$ cm và $BC=${a * q}$ cm.`;
    if (inverse) {
      return numeric('Tìm đoạn trên cát tuyến thứ hai bằng tỉ số giữa hai cát tuyến',
        info + ` Biết $A'C'=${b * (p + q)}$ cm. Lấy điểm $D$ trên tia $CA$ sao cho $CD=${a * length}$ cm. Mặt phẳng qua $D$ song song với ba mặt phẳng ban đầu cắt $d'$ tại $D'$. Tính $C'D'$ theo xentimét.`,
        b * length,
        `Các mặt phẳng song song chắn những đoạn tương ứng tỉ lệ trên hai cát tuyến. Tỉ số lấy theo $d'$ so với $d$ là $A'C':AC=${b * (p + q)}:${a * (p + q)}=${f(b,a)}$. Do đó $C'D'=${a * length}\\cdot${f(b,a)}=${b * length}$ cm.`,
        [b * (p + q), b * (length - p - q), a * length]);
    }
    return numeric('Áp dụng định lí Thalès trong không gian để tìm đoạn tương ứng',
      info + ` Biết $A'B'=${b * p}$ cm. Tính $B'C'$ theo xentimét.`,
      b * q,
      `Các đoạn tương ứng trên hai cát tuyến tỉ lệ, nên $B'C':A'B'=BC:AB=${f(q,p)}$. Suy ra $B'C'=${b * p}\\cdot${f(q,p)}=${b * q}$ cm.`,
      [b * p, a * q, b * (p + q)]);
  }

  function inflectionGraph(r) {
    const a = int(r, 2, 7), k = int(r, 2, 7), b = int(r, 1, 14), t = int(r, 2, 6);
    const answer = t ** 3 - 3 * k * k * t + b;
    return numeric('Kết hợp hai cực trị của đồ thị bậc ba để xác định giá trị ở một điểm',
      `Đồ thị hàm số $f(x)=(x-${a})^3-m(x-${a})+c$ có hai điểm cực trị. Hiệu hoành độ lớn hơn và hoành độ nhỏ hơn bằng $${2 * k}$. Tổng tung độ của hai điểm cực trị bằng $${2 * b}$. Tính $f(${a + t})$.`,
      answer,
      `Đạo hàm là $f'(x)=3(x-${a})^2-m$. Hai nghiệm đạo hàm cách nhau $${2 * k}$, nên $x-${a}$ tại hai cực trị bằng $-${k}$ và $${k}$, cho $m=${3 * k * k}$. Hai số đối này cho các giá trị đối nhau của biểu thức bậc ba trừ số hạng bậc nhất, nên tổng tung độ bằng $2c$. Vậy $c=${b}$. Thay $x=${a + t}$, được $${t}^3-${3 * k * k}\\cdot${t}+${b}=${answer}$.`,
      [t ** 3 - k * k * t + b, t ** 3 + b, answer - b]);
  }

  function matchingLineCoordinates(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), c = int(r, 2, 9), p = int(r, 2, 7), t = int(r, 2, 6);
    const y = b + p * t, z = c - t, x = a + 2 * t;
    return numeric('Tìm điểm trên đường thẳng khi biết quan hệ giữa hai tọa độ',
      `Đường thẳng $d$ nhận vectơ $(2;${p};-1)$ làm vectơ chỉ phương và đi qua $A(${a};${b};${c})$. Điểm $M(x;y;z)$ thuộc $d$ và thỏa $x+2y=${x + 2 * y}$. Tính $y+z$.`,
      y + z,
      `Một điểm của $d$ có tọa độ $(${a}+2s;${b}+${p}s;${c}-s)$. Thay vào điều kiện, $${a + 2 * b}+${2 * (p + 1)}s=${x + 2 * y}$, suy ra $s=${t}$. Khi đó $y=${y}$, $z=${z}$, nên $y+z=${y + z}$.`,
      [x + y, b + c, y - z]);
  }

  function affineMidpoint(r) {
    const a = int(r, 2, 8), b = int(r, 1, 9), c = int(r, 3, 12), k = int(r, 2, 7);
    return numeric('Dùng tọa độ trung điểm để xác định điểm đối xứng trong không gian',
      `Trong hệ trục $Oxyz$, cho $A(${a};${b};${c})$. Gọi $H$ là hình chiếu vuông góc của $A$ trên mặt phẳng $(Oxy)$. Điểm $B$ nằm trên đường thẳng $AH$, ở phía đối diện với $A$ qua $H$ và cách $H$ một đoạn gấp $${k}$ lần $AH$. Tìm tổng tọa độ của trung điểm đoạn $AB$.`,
      a + b + (1 - k) * c / 2,
      `Hình chiếu là $H(${a};${b};0)$, nên đường $AH$ có hai tọa độ đầu cố định. Vì $B$ ở phía kia của mặt phẳng và $HB=${k}AH$, ta có $B(${a};${b};-${k * c})$. Trung điểm có tọa độ $(${a};${b};${f(c - k * c,2)})$, nên tổng bằng $${a}+${b}+${f(c - k * c,2)}$.`,
      [a + b, a + b + (1 + k) * c / 2, a + b - k * c]);
  }

  return {
    'g10/sets-and-set-operations': { VDC: exactlyTwoSets },
    'g10/probability-practice': { VDC: diceAbove },
    'g10/sign-of-quadratic': { VDC: integerQuadraticSign },
    'g11/arithmetic-progressions': { VDC: arithmeticProgression },
    'g11/volumes': { VDC: nestedVolumes },
    'g11/parallel-planes': { VD: repeatedParallelPlanes, VDC: (r) => repeatedParallelPlanes(r, true) },
    'g12/graphing-functions': { VDC: inflectionGraph },
    'g12/line-equation-space': { VDC: matchingLineCoordinates },
    'g12/coordinate-system-space': { VDC: affineMidpoint }
  };
};
