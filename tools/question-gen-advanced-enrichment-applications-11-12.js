'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function trigProducts(r, hard = false) {
    if (hard) {
      const [s, c, d] = pick(r, [[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17],
        [7,24,25],[24,7,25],[20,21,29],[21,20,29],[9,40,41],[40,9,41],[12,35,37],[35,12,37],
        [11,60,61],[60,11,61],[28,45,53],[45,28,53]]);
      const turn = int(r, 0, 3);
      const fraction = Q(d * d, s * c);
      return numeric('Suy tích sin côsin từ tổng để tính hai tang của góc phụ nhau',
        `Cho $${turn ? 2*turn+'\\pi+' : ''}\\dfrac{\\pi}{2}\\lt\\alpha\\lt${2*turn+1}\\pi$ và $\\sin\\alpha+\\cos\\alpha=${f(s-c,d)}$. Viết $\\tan\\alpha+\\tan(\\dfrac{\\pi}{2}-\\alpha)$ dưới dạng $-m/n$ với $m/n$ là phân số dương tối giản. Tính $m+n$.`,
        fraction.n + fraction.d,
        `Bình phương tổng đã cho, suy ra $\\sin\\alpha\\cos\\alpha=((${f(s-c,d)})^2-1)/2=${f(-s*c,d*d)}$. Vì $\\tan(\\dfrac{\\pi}{2}-\\alpha)=\\cot\\alpha$, tổng bằng $${f(1,'\\sin\\alpha\\cos\\alpha')}=-${f(fraction.n,fraction.d)}$. Vậy $m+n=${fraction.n+fraction.d}$.`,
        [fraction.n, fraction.d, d * d + 2 * s * c]);
    }
    const turn = int(r, 1, 8), extra = pick(r, [1, 3, 5, 7, 9, 11]);
    const n = 12 * turn + extra;
    const angle = extra + 2;
    const doubledSine = { 3: 2, 5: 1, 7: -1, 9: -2, 11: -1, 13: 1 }[angle];
    return numeric('Rút gọn góc qua nhiều vòng rồi dùng giá trị lượng giác của góc liên quan',
      `Tính $2\\sin(${f(n+'\\pi',6)}+\\dfrac{\\pi}{3})$.`,
      doubledSine,
      `Bỏ $${turn}$ vòng tròn, góc trong sin còn $${f(angle+'\\pi',6)}$. Dùng giá trị lượng giác tại góc này, được $2\\sin(${f(angle+'\\pi',6)})=${doubledSine}$.`,
      [0, -doubledSine, doubledSine + 1]);
  }

  function continuityAtHole(r) {
    const a = int(r, 1, 9), b = int(r, 2, 7), k = int(r, 1, 5), value = (2 * b + 1) * k;
    const m = 4 * b * k, n = (2 * b - 1) * k;
    return numeric('Ghép một giới hạn cần liên hợp với một giới hạn cần phân tích nhân tử',
      `Cho $f(x)=\\begin{cases}
      m\\dfrac{\\sqrt{${b*b}+x-${a}}-${b}}{x-${a}}+n & ${a-b*b}\\le x\\lt ${a},\\\\ ${value} & x=${a},\\\\ \\dfrac{(x-${a})^2+m(x-${a})}{x-${a}}-n & x\\gt ${a}.
      \\end{cases}$ Nếu $f$ liên tục tại $x=${a}$, tính $m+n$.`,
      m + n,
      `Nhân liên hợp ở nhánh trái cho giới hạn $m/${2*b}+n$. Rút gọn nhánh phải còn $x-${a}+m-n$, có giới hạn $m-n$. Cả hai phải bằng $${value}$. Cộng hai phương trình được $(1+1/${2*b})m=${2*value}$, suy ra $m=${m}$ và $n=${n}$. Vậy $m+n=${m+n}$.`,
      [m, n, value]);
  }

  function eventExactlyOne(r, hard = false) {
    const both = int(r, 3, 9), justA = int(r, 7, 13), difference = int(r, 2, 7);
    const justB = justA + difference, neither = int(r, 8, 17);
    const n = both + justA + justB + neither;
    if (hard) {
      const q = Q(justB, n);
      return numeric('Khôi phục xác suất chỉ thuộc một nhóm từ hai biến cố và hiệu cỡ nhóm',
        `Trong $${n}$ học sinh, có $${neither}$ em không tham gia nhóm A lẫn nhóm B. Có $${both}$ em tham gia cả hai nhóm. Nhóm B có nhiều hơn nhóm A $${difference}$ em. Chọn ngẫu nhiên một học sinh. Xác suất chọn được em chỉ tham gia nhóm B là phân số tối giản $m/n$. Tính $m+n$.`,
        q.n + q.d,
        `Số em tham gia đúng một nhóm là $${n}-${neither}-${both}=${justA+justB}$. Khi bỏ phần giao khỏi cả hai nhóm, hiệu vẫn là $${difference}$. Vậy số em chỉ tham gia B bằng $(${justA+justB}+${difference}):2=${justB}$. Xác suất bằng $${f(justB,n)}=${f(q.n,q.d)}$, nên $m+n=${q.n+q.d}$.`,
        [n, q.d, q.n + q.d + difference]);
    }
    const q = Q(justA + justB, n);
    return numeric('Tính xác suất đúng một biến cố từ số phần tử của hợp và giao',
      `Chọn ngẫu nhiên một phiếu trong $${n}$ phiếu. Có $${n-neither}$ phiếu mang ít nhất một dấu A hoặc B, trong đó $${both}$ phiếu mang cả hai dấu. Xác suất nhận đúng một dấu là phân số tối giản $m/n$. Tính $m+n$.`,
      q.n + q.d,
      `Tính tập hợp chỉ có một dấu bằng cách bỏ phần giao khỏi hợp của hai tập. Có $${n-neither}-${both}=${justA+justB}$ phiếu phù hợp. Xác suất là $${f(justA+justB,n)}=${f(q.n,q.d)}$ nên $m+n=${q.n+q.d}$.`,
      [n, q.d, q.n + q.d + both]);
  }

  function derivativeTangent(r, hard = false) {
    const a = int(r, 1, 8), m = int(r, 2, 7);
    if (hard) {
      const d = 2 * int(r, 1, 4), s = pick(r, [1,2,4]), t = int(r, -7, 7);
      const top = d * d * (2 * m * d + 1 / s);
      const line = t < 0 ? `${s}x${t}` : `${s}x+${t}`;
      return numeric('Tìm tham số để tiếp tuyến vuông góc với một đường thẳng',
        `Xét đồ thị $y=${f(top,'x-'+a)}+m(x-${a})^2$. Tiếp tuyến tại hoành độ $${a+d}$ vuông góc với đường thẳng $y=${line}$. Tìm $m$.`,
        m,
        `Đạo hàm là $y'=-${f(top,'(x-'+a+')^2')}+2m(x-${a})$. Vuông góc với đường thẳng hệ số góc $${s}$ cho $-${f(top,d*d)}+${2*d}m=-${f(1,s)}$. Giải phương trình được $m=${m}$.`,
        [m + 1, -m, m * 2]);
    }
    const x = int(r, 2, 8);
    const result = a ** 3 + 3 * x * m * a * a;
    return numeric('Kết hợp quy tắc đạo hàm tích và đạo hàm hàm hợp tại một điểm',
      `Cho $f(x)=x(${m}(x-${x})+${a})^3$. Tính hệ số góc tiếp tuyến của đồ thị tại hoành độ $${x}$.`,
      result,
      `Đặt $u=${m}(x-${x})+${a}$, có $u'=${m}$. Từ quy tắc đạo hàm tích, $f'(x)=u^3+${3*m}xu^2$. Tại $x=${x}$, $u=${a}$, nên hệ số góc bằng $${a}^3+3\\cdot ${m}\\cdot ${x}\\cdot ${a}^2=${result}$.`,
      [a ** 3, result - a ** 3, result + a]);
  }

  function sourceSampling(r, hard = false) {
    if (hard) {
      const total = int(r, 9, 17), a = int(r, 2, 5), b = int(r, 6, 8);
      const p = int(r, 1, 5), q = int(r, 2, 7);
      const goodA = a * (total - a), goodB = b * (total - b);
      const reduced = Q(p * goodA, p * goodA + q * goodB);
      return numeric('Áp dụng Bayes khi hai mẫu được rút không hoàn lại từ cùng một hộp',
        `Chọn hộp A với xác suất $${f(p,p+q)}$, nếu không thì chọn hộp B. Mỗi hộp có $${total}$ thẻ. Hộp A có $${a}$ thẻ đỏ và hộp B có $${b}$ thẻ đỏ, các thẻ còn lại đều xanh. Rút lần lượt hai thẻ từ hộp đã chọn, không hoàn lại. Biết hai thẻ khác màu. Xác suất hộp đã chọn là A bằng phân số tối giản $m/n$. Tính $m+n$.`,
        reduced.n + reduced.d,
        `Trong hộp có $t$ thẻ đỏ, có $2t(${total}-t)$ cặp có thứ tự khác màu trên tổng $${total}\\cdot ${total-1}$ cặp. Áp dụng Bayes, triệt tiêu mẫu chung và hệ số $2$ để được $${f(p*goodA,p*goodA+q*goodB)}=${f(reduced.n,reduced.d)}$. Vậy $m+n=${reduced.n+reduced.d}$.`,
        [reduced.n, reduced.d, p*goodA + q*goodB]);
    }
    const p = pick(r, [20, 30, 40, 60, 70, 80]), a = 5 * int(r, 1, 4), b = 5 * int(r, 5, 8);
    const answer = (p * a + (100 - p) * b) / 100;
    return numeric('Tìm xác suất chung của kết quả bảo hành từ hai nguồn có tỉ trọng khác nhau',
      `Kho có $${p}\\%$ sản phẩm từ xưởng A, phần còn lại từ xưởng B. Xác suất một sản phẩm cần bảo hành trong năm đầu là $${a}\\%$ nếu từ A và $${b}\\%$ nếu từ B. Chọn ngẫu nhiên một sản phẩm trong kho. Xác suất sản phẩm đó cần bảo hành trong năm đầu là bao nhiêu phần trăm?`,
      answer,
      `Cộng hai khả năng có trọng số theo công thức xác suất toàn phần. Theo đơn vị phần trăm, kết quả là $${f(p,100)}\\cdot ${a}+${f(100-p,100)}\\cdot ${b}=${answer}$.`,
      [a, b, (a + b) / 2]);
  }

  function pairedIntegral(r) {
    const center = int(r, 1, 8), radius = int(r, 2, 8), a = int(r, 1, 6), b = int(r, 1, 12);
    const answer = a * radius ** 3 + b * radius;
    return numeric('Ghép cặp qua trung điểm để tính một tích phân có hàm mũ ở mẫu',
      `Tính $I=\\displaystyle\\int_{${center-radius}}^{${center+radius}}\\dfrac{${3*a}(x-${center})^2+${b}}{1+e^{x-${center}}}\\,dx$.`,
      answer,
      `Đổi biến $t=x-${center}$. Tử số $g(t)=${3*a}t^2+${b}$ là hàm chẵn. Ghép hai giá trị tại $t$ và $-t$, dùng $1/(1+e^t)+1/(1+e^{-t})=1$. Do đó $I=\\displaystyle\\int_{0}^{${radius}}(${3*a}t^2+${b})\\,dt=${a}\\cdot ${radius}^3+${b}\\cdot ${radius}=${answer}$.`,
      [2 * answer, answer - b * radius, answer + b * radius]);
  }

  function spaceVectors(r, hard = false) {
    const a = int(r, 1, 7), b = int(r, 2, 9), c = int(r, 2, 8);
    if (hard) {
      const d = int(r, 1, 7);
      const ac = Q(b * d, (a + b) * (c + d));
      return numeric('Tách một vectơ trong tứ diện qua hai điểm chia đoạn liên tiếp',
        `Cho tứ diện $ABCD$. Điểm $M$ thuộc $BC$ với $BM:MC=${b}:${a}$. Điểm $N$ thuộc $MD$ với $MN:ND=${c}:${d}$. Viết $\\overrightarrow{AN}=x\\overrightarrow{AB}+y\\overrightarrow{AC}+z\\overrightarrow{AD}$. Nếu $y=m/n$ là phân số tối giản, tính $m+n$.`,
        ac.n + ac.d,
        `Vì $BM/BC=${f(b,a+b)}$, hệ số của $\\overrightarrow{AC}$ trong $\\overrightarrow{AM}$ là $${f(b,a+b)}$. Trong $\\overrightarrow{AN}=${f(d,c+d)}\\overrightarrow{AM}+${f(c,c+d)}\\overrightarrow{AD}$, hệ số cần tìm là $${f(d,c+d)}\\cdot ${f(b,a+b)}=${f(ac.n,ac.d)}$. Vậy $m+n=${ac.n+ac.d}$.`,
        [ac.n, ac.d, ac.n + ac.d + c]);
    }
    return numeric('Ghép vectơ theo quy tắc hình bình hành trên hai cạnh vuông góc',
      `Trong hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${a}$ cm, $AD=${b}$ cm và $AA'=${c}$ cm. Tính bình phương độ dài của vectơ $\\overrightarrow{AB}+\\overrightarrow{DC}+\\overrightarrow{AA'}$ theo cm².`,
      4 * a * a + c * c,
      `Có $\\overrightarrow{DC}=\\overrightarrow{AB}$ nên tổng bằng $2\\overrightarrow{AB}+\\overrightarrow{AA'}$. Hai vectơ này vuông góc, vì vậy bình phương độ dài là $(2\\cdot ${a})^2+${c}^2=${4*a*a+c*c}$ cm².`,
      [a * a + c * c, 4 * a * a + b * b + c * c, (2 * a + c) ** 2]);
  }

  function monotoneParameter(r) {
    const a = int(r, 3, 12), gap = int(r, 2, a), width = int(r, 3, 8);
    const lo = gap * gap - int(r, 1, 7), hi = gap * gap + int(r, 2, 7);
    return numeric('Xác định mức tham số để hàm đồng biến khi đạo hàm luôn triệt tiêu ở đầu đoạn',
      `Cho hàm số $f$ có đạo hàm $f'(x)=(x-${a})^2[(x-${a-gap})^2-m]$ trên $[${a};${a+width}]$. Có bao nhiêu số nguyên $m$ từ $${lo}$ đến $${hi}$, kể cả hai đầu mút, để $f$ đồng biến trên đoạn này?`,
      gap * gap - lo + 1,
      `Trong khoảng $${a}\\lt x\\lt ${a+width}$, $(x-${a})^2\\gt 0$ và $(x-${a-gap})^2\\gt ${gap*gap}$. Nếu $m\\le ${gap*gap}$, đạo hàm dương ở mọi điểm trong khoảng. Nếu $m\\gt ${gap*gap}$, các điểm đủ gần đầu trái ở bên trong khoảng có đạo hàm âm. Vậy chỉ các số nguyên từ $${lo}$ đến $${gap*gap}$ thỏa mãn, có $${gap*gap-lo+1}$ số.`,
      [gap * gap - lo, hi - lo + 1, hi - gap * gap + 1]);
  }

  return {
    'g11/angle-trig-values': { VD: trigProducts, VDC: (r) => trigProducts(r, true) },
    'g11/continuity': { VDC: continuityAtHole },
    'g11/union-intersection-events': { VD: eventExactlyOne, VDC: (r) => eventExactlyOne(r, true) },
    'g11/differentiation-rules': { VD: derivativeTangent, VDC: (r) => derivativeTangent(r, true) },
    'g12/total-probability-bayes': { VD: sourceSampling, VDC: (r) => sourceSampling(r, true) },
    'g12/review-integrals': { VDC: pairedIntegral },
    'g12/vectors-in-space': { VD: spaceVectors, VDC: (r) => spaceVectors(r, true) },
    'g12/monotonicity-extrema': { VDC: monotoneParameter }
  };
};
