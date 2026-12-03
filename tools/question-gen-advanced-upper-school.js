'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function mixedMarbles(r) {
    const a = int(r, 2, 8), b = int(r, 3, 9), c = int(r, 2, 7), total = a + b + c;
    const pairs = (n) => n * (n - 1) / 2;
    const { n, d } = Q(pairs(a) + pairs(b), pairs(total));
    return numeric('Tính xác suất của hợp hai trường hợp chọn cùng màu',
      `Một túi có $${a}$ viên bi đỏ, $${b}$ viên bi xanh và $${c}$ viên bi vàng. Lấy ngẫu nhiên đồng thời hai viên, mọi cặp viên bi có cùng khả năng được chọn. Gọi $m/n$ là phân số tối giản biểu diễn xác suất lấy được hai viên cùng màu đỏ hoặc hai viên cùng màu xanh. Tính $m+n$.`,
      n + d,
      `Không gian mẫu có $\\binom{${total}}{2}=${pairs(total)}$ cặp viên. Có $\\binom{${a}}{2}=${pairs(a)}$ cặp đỏ cùng màu và $\\binom{${b}}{2}=${pairs(b)}$ cặp xanh cùng màu, hai nhóm loại trừ nhau. Tỉ số thuận lợi là $${f(pairs(a) + pairs(b), pairs(total))}=${f(n, d)}$. Vậy $m+n=${n + d}$.`,
      [pairs(total), pairs(a) + pairs(b), pairs(a) + pairs(b) + pairs(total)]);
  }

  function coordinateTrisection(r) {
    const x = int(r, -8, 6), y = int(r, -8, 7), p = int(r, 2, 8), q = int(r, 2, 9);
    return numeric('Khôi phục đầu mút từ hai điểm chia đoạn thành ba phần',
      `Trên đoạn thẳng $AB$, hai điểm $P(${x};${y})$ và $Q(${x + p};${y - q})$ chia đoạn thành ba phần bằng nhau theo thứ tự $A,P,Q,B$. Tìm tổng hai tọa độ của $B$.`,
      x + y + 2 * (p - q),
      `Do các đoạn cùng hướng và bằng nhau, $\\overrightarrow{AP}=\\overrightarrow{PQ}=\\overrightarrow{QB}$. Vectơ $\\overrightarrow{PQ}$ có tọa độ $(${p};-${q})$. Cộng với tọa độ $Q$, suy ra $B(${x + 2 * p};${y - 2 * q})$. Tổng hai tọa độ bằng $${x + y + 2 * (p - q)}$.`,
      [x + y + p - q, x + y - (p - q), x + y + 2 * (p + q)]);
  }

  function alternatingBooks(r) {
    const a = int(r, 3, 5), p = int(r, a, a + 3);
    const factorial = (n) => Array.from({ length: n }, (_, i) => i + 1).reduce((x, y) => x * y, 1);
    const arrangements = (n, k) => factorial(n) / factorial(n - k);
    const ways = factorial(a) * arrangements(p, a - 1);
    return numeric('Phối hợp hoán vị và chỉnh hợp khi xếp sách xen kẽ',
      `Có $${a}$ sách Toán khác nhau và $${p}$ sách Văn khác nhau. Dùng toàn bộ sách Toán và chọn $${a - 1}$ sách Văn để xếp thành một hàng xen kẽ, hai đầu hàng đều là sách Toán. Có bao nhiêu cách xếp?`,
      ways,
      `Thứ tự của $${a}$ sách Toán có $${a}!=${factorial(a)}$ cách. Giữa chúng có đúng $${a - 1}$ chỗ, mỗi chỗ nhận một quyển Văn khác nhau. Chọn và xếp các sách Văn vào chỗ có $A_{${p}}^{${a - 1}}=${arrangements(p, a - 1)}$ cách. Nhân lại, được $${ways}$ cách.`,
      [arrangements(p, a - 1), factorial(a) * p, ways * (a - 1)]);
  }

  function quadrantReconstruction(r) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37]]);
    const extra = int(r, 2, 7), quadrant = int(r, 2, 3);
    const sin = quadrant === 2 ? a : -a;
    return numeric('Dùng góc phần tư và các cung liên quan để xác định giá trị',
      `Điểm biểu diễn góc $\\alpha$ trên đường tròn lượng giác nằm ở góc phần tư thứ $${quadrant}$. Biết $\\cos\\alpha=-${f(b, c)}$. Tính $${c}\\bigl(${extra}\\sin(\\pi-\\alpha)+\\cos(-\\alpha)\\bigr)$.`,
      extra * sin - b,
      `Từ $\\sin^2\\alpha+\\cos^2\\alpha=1$, suy ra $|\\sin\\alpha|=${f(a, c)}$. Dựa vào góc phần tư đã cho, $\\sin\\alpha=${f(sin, c)}$. Hai hệ thức $\\sin(\\pi-\\alpha)=\\sin\\alpha$ và $\\cos(-\\alpha)=\\cos\\alpha$ cho kết quả $${extra}\\cdot(${sin})-${b}=${extra * sin - b}$.`,
      [extra * sin + b, extra * a + b, extra * b - a]);
  }

  function limitSlope(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), x = int(r, 2, 5);
    const slope = 3 * a * x * x + b;
    return numeric('Khôi phục hệ số qua hệ số góc được định nghĩa bằng giới hạn',
      `Cho $f(x)=mx^3+${b}x$. Tại điểm có hoành độ $${x}$, giới hạn $\\displaystyle\\lim_{h\\to0}\\dfrac{f(${x}+h)-f(${x})}{h}$ bằng $${slope}$. Tìm $m$.`,
      a,
      `Với $h\\ne0$, thương sai phân là $m(3\\cdot${x}^2+3\\cdot${x}h+h^2)+${b}$. Khi $h\\to0$, thương này tiến đến $${3 * x * x}m+${b}$. Do đó $${3 * x * x}m+${b}=${slope}$ và $m=${a}$.`,
      [a + b, 3 * a, slope - b]);
  }

  function exponentialRoots(r) {
    const base = int(r, 2, 4), p = int(r, 1, 4), gap = int(r, 1, 3), q = p + gap;
    const a = base ** p, b = base ** q;
    return numeric('Tìm tổng hai nghiệm bằng cách đưa phương trình mũ về bậc hai',
      `Phương trình $${base}^{2x}-${a + b}\\cdot${base}^x+${a * b}=0$ có hai nghiệm thực. Tính tổng của hai nghiệm.`,
      p + q,
      `Đặt $t=${base}^x>0$, phương trình trở thành $t^2-${a + b}t+${a * b}=0$, tức $(t-${a})(t-${b})=0$. Vì $${a}=${base}^{${p}}$ và $${b}=${base}^{${q}}$, hai nghiệm tương ứng là $x=${p}$ và $x=${q}$. Tổng bằng $${p + q}$.`,
      [q, gap, p * q]);
  }

  function asymptoteIntercepts(r) {
    const p = int(r, 2, 8), a = int(r, 2, 6), k = int(r, 2, 7), remainder = int(r, 1, 9);
    const b = a * k, linear = a * p + b, constant = b * p + remainder;
    return numeric('Tìm diện tích tam giác do tiệm cận xiên và hai trục tạo thành',
      `Đồ thị của $y=${f(a + 'x^2+' + linear + 'x+' + constant, 'x+' + p)}$ có tiệm cận xiên $d$. Tính diện tích tam giác giới hạn bởi $d$ và hai trục tọa độ.`,
      a * k * k / 2,
      `Chia đa thức được $y=${a}x+${b}+${f(remainder, 'x+' + p)}$. Phần phân thức tiến về $0$ khi $x\\to\\pm\\infty$, nên $d$ có phương trình $y=${a}x+${b}$. Các giao điểm với trục hoành và trục tung là $(-${k};0)$ và $(0;${b})$. Hai cạnh góc vuông có độ dài $${k}$ và $${b}$, nên diện tích là $${f(k * b, 2)}$.`,
      [a * k * k, k * k, b * b / 2]);
  }

  function sphereTangentRadius(r) {
    const a = int(r, 2, 8), b = int(r, 2, 6), c = int(r, 2, 7), h = int(r, 1, 5);
    const radius = a + b, m = a + radius;
    return numeric('Tìm điểm tiếp xúc với mặt phẳng từ phương trình mặt cầu',
      `Trong không gian $Oxyz$, mặt cầu có phương trình $x^2+y^2+z^2-${2 * a}x-${2 * c}y+${2 * h}z=${radius * radius - a * a - c * c - h * h}$. Mặt phẳng $x=m$ với $m>${a}$ tiếp xúc mặt cầu tại $T$. Tính tổng các tọa độ của $T$.`,
      m + c - h,
      `Hoàn thành bình phương cho tâm $I(${a};${c};-${h})$ và bán kính $R=${radius}$. Khoảng cách từ $I$ đến mặt phẳng $x=m$ bằng $m-${a}$ vì $m>${a}$. Tiếp xúc đòi hỏi $m-${a}=${radius}$, suy ra $m=${m}$. Tiếp điểm là hình chiếu của $I$ lên mặt phẳng, có tọa độ $(${m};${c};-${h})$. Tổng là $${m + c - h}$.`,
      [a + c - h, radius + c - h, m + c + h]);
  }

  function crossSectionOptimum(r) {
    const k = int(r, 2, 30), side = 6 * k;
    return numeric('Tối ưu thể tích hộp vuông làm từ tấm vật liệu',
      `Tấm bìa hình vuông cạnh $${side}$ cm được cắt đi bốn hình vuông bằng nhau ở các góc. Gấp phần còn lại thành hộp không nắp. Thể tích lớn nhất của hộp là bao nhiêu cm³?`,
      16 * k ** 3,
      `Gọi cạnh phần cắt là $x$, với $0\\lt x\\lt${side / 2}$. Thể tích là $V(x)=x(${side}-2x)^2$. Đạo hàm $V'(x)=(${side}-2x)(${side}-6x)$ dương khi $x\\lt${k}$ và âm khi $x\\gt${k}$ trong miền xét. Thể tích lớn nhất đạt tại $x=${k}$, bằng $${k}\\cdot${4 * k}^2=${16 * k ** 3}$ cm³.`,
      [8 * k ** 3, 18 * k ** 3, 36 * k ** 3]);
  }

  return {
    'g10/events-classical-probability': { VDC: mixedMarbles },
    'g10/vectors-in-coordinates': { VDC: coordinateTrisection },
    'g10/permutations-combinations': { VDC: alternatingBooks },
    'g11/angle-trig-values': { VDC: quadrantReconstruction },
    'g11/derivative-definition': { VDC: limitSlope },
    'g11/exp-log-equations': { VDC: exponentialRoots },
    'g12/asymptotes': { VDC: asymptoteIntercepts },
    'g12/sphere-equation': { VDC: sphereTangentRadius },
    'g12/review-optimisation-real-life': { VDC: crossSectionOptimum }
  };
};
