'use strict';

const EXG = require('../assets/tools/exgen.js');

const math = (tex) => '$' + tex + '$';
const frac = (n, d) => {
  const q = EXG.Q(n, d);
  return q.d === 1 ? String(q.n) : (q.n < 0 ? '-' : '') + '\\dfrac{' + Math.abs(q.n) + '}{' + q.d + '}';
};
const paren = (n) => n < 0 ? '(' + n + ')' : n;
const nearby = (n) => [n - 1, n + 1, n - 2, n + 2];
const int = (r, min, max) => min + Math.floor(r() * (max - min + 1));

function integer(dang, q, ans, expl, ds = nearby(ans)) {
  return { dang, q, ans, expl, ds, signed: true };
}

// The shared generator uses numeric levels to vary its template. Assign a
// curriculum level to each lesson-specific skill, independently of that knob.
function exercise(topic, kind, difficulty, dang, prefix = '') {
  return (r) => {
    const item = EXG.make(EXG.rng(Math.floor(r() * 2 ** 32)), { topic, kind, level: difficulty, nice: true, lang: 'vi' });
    const { n, d } = item.a.v;
    const q = prefix + item.q;
    const expl = item.steps.map(({ p, m }) => p + (m?.length ? '\n\n$$\\begin{aligned}\n' +
      m.join(' \\\\\n') + '\n\\end{aligned}$$' : '')).join('\n\n');
    if (d === 1) return integer(dang, q, n, expl);
    return { dang, q, ans: frac(n, d), ds: nearby(n).map((v) => frac(v, d)), expl };
  };
}

function commonMultipleOrFactor(multiple, wordProblem = false) {
  return (r) => {
    const d = int(r, 2, 15), a = int(r, 2, 12), b = a + 1, u = d * a, v = d * b;
    const name = multiple ? 'BCNN' : 'ƯCLN';
    const answer = multiple ? d * a * b : d;
    const expl = `Ta có $${u}=${d}\\cdot${a}$ và $${v}=${d}\\cdot${b}$. Hai số liên tiếp $${a}$ và $${b}$ nguyên tố cùng nhau.`;
    const q = wordProblem
      ? `Hai đèn tín hiệu vừa chớp cùng lúc. Đèn thứ nhất chớp mỗi $${u}$ giây, đèn thứ hai chớp mỗi $${v}$ giây. Sau ít nhất bao nhiêu giây thì hai đèn lại chớp cùng lúc?`
      : `Tìm ${name} của $${u}$ và $${v}$.`;
    const reasoning = wordProblem ? 'Thời gian cần tìm là bội chung dương nhỏ nhất của hai chu kỳ. ' : '';
    return integer(name, q, answer, reasoning +
      expl + (multiple ? ` Do đó $\\mathrm{BCNN}(${u},${v})=${d}\\cdot${a}\\cdot${b}=${answer}$.` :
        ` Do đó $\\text{ƯCLN}(${u},${v})=${d}$.`), [u + v, d * a, d * b, d * a * b]);
  };
}

function triangleAngle(r) {
  const a = int(r, 25, 74), b = int(r, 30, 81), c = 180 - a - b;
  return integer('Tổng ba góc trong tam giác',
    `Tam giác $ABC$ có $\\widehat A=${a}^\\circ$ và $\\widehat B=${b}^\\circ$. Số đo góc $C$ bằng bao nhiêu độ?`, c,
    `Tổng số đo ba góc trong tam giác bằng $180^\\circ$. Vậy $\\widehat C=180^\\circ-${a}^\\circ-${b}^\\circ=${c}^\\circ$.`,
    [180 - a, 180 - b, a + b]);
}

function proportion(r) {
  const a = int(r, 2, 14), b = int(r, 2, 15), k = int(r, 2, 8);
  return integer('Tìm số hạng của tỉ lệ thức', `Tìm $x$ biết $\\dfrac{${a}}{${a * k}}=\\dfrac{${b}}{x}$.`, b * k,
    `Điều kiện $x\\ne0$. Nhân chéo được $${a}x=${a * k}\\cdot${b}$, suy ra $x=${b * k}$, thỏa mãn điều kiện.`, [b + k, a * k, a * b]);
}

function directProportion(r) {
  const perPack = int(r, 3, 11), sample = int(r, 2, 8), count = sample + int(r, 2, 9), price = perPack * count;
  return integer('Tính tiền theo tỉ lệ thuận', `Mua $${sample}$ gói giấy cùng loại hết $${sample * perPack}$ nghìn đồng. Giá mỗi gói giữ nguyên. Mua $${count}$ gói và dùng phiếu giảm giá $${perPack}$ nghìn đồng cho cả đơn thì phải trả bao nhiêu nghìn đồng?`,
    price - perPack, `Giá mỗi gói là $${sample * perPack}:${sample}=${perPack}$ nghìn đồng. Giá $${count}$ gói là $${count}\\cdot${perPack}=${price}$ nghìn đồng. Trừ tiền giảm giá, còn phải trả $${price}-${perPack}=${price - perPack}$ nghìn đồng.`,
    [price, price + perPack, (count - sample) * perPack]);
}

function equalCosts(r) {
  const hours = int(r, 3, 15), a = int(r, 5, 15), diff = int(r, 2, 8), b = a + diff, fee = hours * diff;
  return integer('Lập phương trình từ hai cách tính chi phí', `Một cửa hàng cho thuê xe với hai cách tính giá. Cách A thu $${fee}$ nghìn đồng phí ban đầu và $${a}$ nghìn đồng mỗi giờ. Cách B thu $${b}$ nghìn đồng mỗi giờ. Thuê bao nhiêu giờ thì hai cách có cùng chi phí?`,
    hours, `Gọi $x$ là số giờ thuê. Hai chi phí tính theo nghìn đồng là $${fee}+${a}x$ và $${b}x$. Cho hai chi phí bằng nhau, ta được $(${b}-${a})x=${fee}$, do đó $x=${hours}$ giờ.`,
    [fee, a + b, diff]);
}

function slope(r) {
  const a = int(r, -15, 15), b = int(r, -20, 20);
  if (!a) return null;
  const f = EXG.poly([0, a, b], 'vi');
  return integer('Hệ số góc của đường thẳng', `Đường thẳng $y=${f}$ có hệ số góc bằng bao nhiêu?`, a,
    `Trong phương trình $y=mx+n$, hệ số góc là hệ số của $x$. Vì vậy hệ số góc bằng $${a}$.`, [b, -a, a + b]);
}

function pythagoras(r) {
  const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37]];
  const k = int(r, 1, 12), [a, b, c] = triples[int(r, 0, triples.length - 1)].map((v) => v * k);
  return integer('Định lý Pythagore', `Tam giác $ABC$ vuông tại $A$ có $AB=${a}$ cm và $AC=${b}$ cm. Tính $BC$ theo xăng-ti-mét.`, c,
    `Vì tam giác vuông tại $A$, ta có $BC^2=AB^2+AC^2=${a}^2+${b}^2=${c * c}$. Vậy $BC=${c}$ cm.`,
    [a + b, b - a, c - 1]);
}

function system(r) {
  const a = int(r, 2, 8), x = int(r, -12, 12), y = int(r, -12, 12);
  const p = a * x + y, q = x - y;
  return integer('Giải hệ phương trình bằng phép cộng', `Cho hệ $\\begin{cases}${a}x+y=${p}\\\\x-y=${q}\\end{cases}$. Tìm giá trị của $x$.`,
    x, `Cộng hai phương trình để khử $y$: $${a + 1}x=${p}+${paren(q)}=${p + q}$. Chia hai vế cho $${a + 1}$, được $x=${x}$.`, [y, -x, p + q]);
}

function quadratic(r, useVieta, sumSquares = false) {
  const x1 = int(r, -15, -1), x2 = int(r, 1, 15), a = int(r, 1, 4), b = -a * (x1 + x2), c = a * x1 * x2;
  const equation = math(EXG.poly([a, b, c], 'vi') + '=0');
  if (useVieta) {
    const sum = x1 + x2, product = x1 * x2;
    if (sumSquares) {
      const ans = sum * sum - 2 * product;
      return integer('Tính biểu thức đối xứng bằng định lý Viète', `Gọi $x_1,x_2$ là hai nghiệm của phương trình ${equation}. Tính $x_1^2+x_2^2$.`, ans,
        `Vì $c/a<0$, phương trình có hai nghiệm phân biệt. Theo Viète, $x_1+x_2=-b/a=${sum}$ và $x_1x_2=c/a=${product}$. Do đó $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=${paren(sum)}^2-2\\cdot${paren(product)}=${ans}$.`,
        [sum * sum, sum * sum + 2 * product, product * product]);
    }
    return integer('Tổng hai nghiệm theo định lý Viète', `Tính tổng hai nghiệm của phương trình ${equation}.`, x1 + x2,
      `Vì $c=${c}<0<a=${a}$ nên $\\Delta=b^2-4ac>0$. Theo Viète, tổng hai nghiệm là $-\\dfrac{b}{a}=-(${b})/${a}=${x1 + x2}$.`,
      [-(x1 + x2), x1 * x2, b]);
  }
  const delta = b * b - 4 * a * c;
  return integer('Tìm nghiệm dương của phương trình bậc hai', `Tìm nghiệm dương của phương trình ${equation}.`, x2,
    `Ta có $\\Delta=b^2-4ac=${delta}$. Vì $c/a<0$, hai nghiệm trái dấu. Nghiệm dương là $\\dfrac{-b+\\sqrt{\\Delta}}{2a}=\\dfrac{${-b}+${Math.sqrt(delta)}}{${2 * a}}=${x2}$.`,
    [x1, -x2, x1 + x2]);
}

function axis(r) {
  const a = int(r, 2, 9), x = int(r, -12, 12), b = -2 * a * x, c = int(r, -15, 15);
  return integer('Trục đối xứng của parabol', `Trục đối xứng của parabol $y=${EXG.poly([a, b, c], 'vi')}$ có phương trình $x=m$. Tìm $m$.`, x,
    `Trục đối xứng của parabol $y=ax^2+bx+c$ là $x=-\\dfrac b{2a}$. Thay $a=${a}, b=${b}$, được $m=\\dfrac{${-b}}{${2 * a}}=${x}$.`,
    [-x, 2 * x, c]);
}

function dot(dimension) {
  return (r) => {
    const vector = () => Array.from({ length: dimension }, () => int(r, -6, 6));
    const u = vector(), v = vector();
    const products = u.map((value, i) => value * v[i]);
    const answer = products.reduce((sum, n) => sum + n, 0);
    const working = u.map((value, i) => paren(value) + '\\cdot' + paren(v[i])).join('+');
    return integer('Tích vô hướng theo tọa độ', `Cho $\\vec u=(${u.join(';')})$ và $\\vec v=(${v.join(';')})$. Tính $\\vec u\\cdot\\vec v$.`, answer,
      `Tích vô hướng là tổng các tích của từng cặp tọa độ tương ứng: $\\vec u\\cdot\\vec v=${working}=${answer}$.`);
  };
}

function combinations(r, restricted = false) {
  const n = int(r, 6, 16), k = int(r, 2, n - 2);
  let ans = 1;
  for (let i = 1; i <= k; i++) ans = ans * (n - i + 1) / i;
  if (restricted) {
    const other = int(r, 2, 6);
    return integer('Đếm tổ hợp có ràng buộc', `Có $${n}$ bạn khối 10 và $${other}$ bạn khối 11 đăng ký tình nguyện. Có bao nhiêu cách lập nhóm $${k + 1}$ bạn có đúng một bạn khối 11?`, ans * other,
      `Chọn một bạn khối 11 có $${other}$ cách. Chọn $${k}$ bạn khối 10 có $\\binom{${n}}{${k}}=${ans}$ cách. Theo quy tắc nhân, có $${other}\\cdot${ans}=${ans * other}$ cách.`,
      [ans, ans + other, n * other]);
  }
  return integer('Đếm tổ hợp', `Một lớp có $${n}$ học sinh đăng ký tình nguyện. Có bao nhiêu cách chọn $${k}$ bạn để lập một nhóm?`, ans,
    `Đổi thứ tự học sinh trong nhóm vẫn cho cùng một nhóm. Vì vậy số cách chọn là số tổ hợp chập $${k}$ của $${n}$ phần tử, $\\binom{${n}}{${k}}=${ans}$.`,
    [ans * k, n * k, n - k]);
}

function exponentialModel(r) {
  const initial = int(r, 2, 15), period = int(r, 2, 6), periods = int(r, 3, 8), target = initial * 2 ** periods;
  return integer('Lập phương trình mũ từ mô hình tăng trưởng',
    `Một mẫu có $${initial}$ nghìn tế bào lúc đầu. Số tế bào tăng theo mô hình hàm mũ và cứ $${period}$ giờ lại tăng gấp đôi. Sau bao nhiêu giờ kể từ lúc đầu mẫu có $${target}$ nghìn tế bào?`, period * periods,
    `Sau $t$ giờ, số tế bào tính theo nghìn là $${initial}\\cdot 2^{t/${period}}$. Cho biểu thức bằng $${target}$ và chia hai vế cho $${initial}$, được $2^{t/${period}}=2^{${periods}}$. Suy ra $t=${period}\\cdot${periods}=${period * periods}$ giờ.`,
    [periods, period + periods, 2 * periods]);
}

function conditional(r) {
  const a = int(r, 3, 12), b = int(r, 3, 12), c = int(r, 2, 9), d = int(r, 2, 9);
  const ans = frac(a, a + b);
  return {
    dang: 'Xác suất có điều kiện từ bảng hai nhóm',
    q: `Trong một nhóm khảo sát, khối 11 có $${a}$ bạn đi xe buýt và $${b}$ bạn đi bằng phương tiện khác. Khối 12 có $${c}$ bạn đi xe buýt và $${d}$ bạn đi bằng phương tiện khác. Chọn ngẫu nhiên một bạn trong nhóm. Biết bạn được chọn học khối 11, xác suất bạn đó đi xe buýt bằng bao nhiêu?`,
    ans,
    ds: [frac(b, a + b), frac(a, a + b + c + d), frac(a + c, a + b + c + d), frac(a, a + c), frac(c, c + d)],
    expl: `Khi biết bạn được chọn học khối 11, chỉ xét $${a + b}$ bạn khối 11 có cơ hội được chọn như nhau. Trong đó có $${a}$ bạn đi xe buýt. Do đó xác suất có điều kiện bằng $\\dfrac{${a}}{${a + b}}=${ans}$.`
  };
}

function areaBetweenCurves(r) {
  const a = int(r, 1, 5), b = int(r, 2, 10), c = int(r, -5, 5);
  const area = EXG.Q(b ** 3, 6 * a ** 2);
  const ans = frac(area.n, area.d);
  const x = frac(b, a);
  const curve = EXG.poly([a, 0, c], 'vi'), line = EXG.poly([0, b, c], 'vi');
  return {
    dang: 'Diện tích miền giới hạn bởi hai đồ thị',
    q: `Tính diện tích hình phẳng giới hạn bởi parabol $y=${curve}$ và đường thẳng $y=${line}$.`,
    ans,
    ds: [frac(area.n, area.d * 2), frac(area.n * 2, area.d), frac(area.n * 3, area.d)],
    expl: `Phương trình giao điểm rút gọn thành $${a}x^2=${b}x$, nên $x=0$ hoặc $x=${x}$. Giữa hai giao điểm, hiệu tung độ của đường thẳng và parabol là $x(${b}-${a}x)\\ge0$. Do đó\n\n$$S=\\int_0^{${x}} (${b}x-${a}x^2)\\,\\mathrm dx=\\left[\\dfrac{${b}x^2}{2}-\\dfrac{${a}x^3}{3}\\right]_0^{${x}}=${ans}.$$`
  };
}

const ex = (level, topic, kind, difficulty, skill, prefix) => [level, exercise(topic, kind, difficulty, skill, prefix)];
const calculate = 'Tính ';
const solve = 'Tìm giá trị của $x$ thỏa mãn phương trình ';
const lessons = {
  'g6/powers-natural-exponents': [ex('NB', 'pow', 'value', 2, 'Tính lũy thừa', calculate)],
  'g6/highest-common-factor': [['TH', commonMultipleOrFactor(false)]],
  'g6/lowest-common-multiple': [['TH', commonMultipleOrFactor(true)], ['VD', commonMultipleOrFactor(true, true)]],
  'g6/add-subtract-integers': [ex('TH', 'int', 'add', 1, 'Cộng hai số nguyên', calculate), ex('TH', 'int', 'sub', 1, 'Trừ hai số nguyên', calculate)],
  'g6/multiplying-integers': [ex('TH', 'int', 'mul', 1, 'Nhân hai số nguyên', calculate)],
  'g6/g6-add-subtract-fractions': [ex('TH', 'frac', 'add', 3, 'Cộng hai phân số', calculate), ex('TH', 'frac', 'sub', 3, 'Trừ hai phân số', calculate)],
  'g6/g6-multiply-divide-fractions': [ex('TH', 'frac', 'mul', 3, 'Nhân hai phân số', calculate), ex('TH', 'frac', 'div', 3, 'Chia hai phân số', calculate)],
  'g6/ratio-percentage-problems': [ex('TH', 'pct', 'of', 1, 'Tính giá trị phần trăm'), ex('TH', 'pct', 'find', 1, 'Tìm số ban đầu')],

  'g7/rational-number-operations': ['add', 'sub', 'mul', 'div'].map((kind) => ex('TH', 'frac', kind, 3, 'Phép tính với số hữu tỉ', calculate)),
  'g7/triangle-angle-sum': [['TH', triangleAngle]],
  'g7/proportions': [['TH', proportion]],
  'g7/direct-proportion': [['VD', directProportion]],
  'g7/g7-cuboids-and-cubes': [['TH', (r) => {
    const a = int(r, 2, 18), b = int(r, 3, 12), c = int(r, 4, 10);
    return integer('Thể tích hình hộp chữ nhật', `Một hình hộp chữ nhật có ba kích thước $${a}$ cm, $${b}$ cm và $${c}$ cm. Tính thể tích theo xăng-ti-mét khối.`,
      a * b * c, `Nhân diện tích đáy với chiều cao: $V=${a}\\cdot${b}\\cdot${c}=${a * b * c}$ (cm³).`, [a * b, 2 * (a * b + b * c + c * a), a + b + c]);
  }]],

  'g8/linear-equations-one-unknown': ['basic', 'both', 'paren'].map((kind) => ex('TH', 'lin', kind, 2, 'Giải phương trình bậc nhất', solve)),
  'g8/g8-equation-word-problems': [['VD', equalCosts]],
  'g8/gradient-of-a-line': [['NB', slope]],
  'g8/pythagoras-theorem': [['TH', pythagoras]],

  'g9/solving-simultaneous-equations': [['TH', system]],
  'g9/quadratic-equations': [['TH', (r) => quadratic(r, false)]],
  'g9/vietes-theorem': [['TH', (r) => quadratic(r, true)], ['VD', (r) => quadratic(r, true, true)]],

  'g10/quadratic-function': [['TH', axis]],
  'g10/dot-product': [['TH', dot(2)]],
  'g10/permutations-combinations': [['TH', combinations], ['VD', (r) => combinations(r, true)]],

  'g11/arithmetic-progressions': [ex('TH', 'seq', 'arith', 1, 'Tìm số hạng của cấp số cộng')],
  'g11/geometric-progressions': [ex('TH', 'seq', 'geo', 2, 'Tìm số hạng của cấp số nhân')],
  'g11/logarithms': [ex('NB', 'log', 'value', 1, 'Tính logarit theo định nghĩa', calculate), ex('TH', 'log', 'rule', 2, 'Áp dụng tính chất của logarit', calculate)],
  'g11/exp-log-equations': [ex('TH', 'expeq', 'exp', 1, 'Giải phương trình mũ', solve), ex('TH', 'expeq', 'log', 1, 'Giải phương trình logarit', solve), ['VD', exponentialModel]],
  'g11/differentiation-rules': [ex('TH', 'deriv', 'poly', 2, 'Đạo hàm đa thức'), ex('TH', 'deriv', 'quot', 2, 'Đạo hàm thương')],

  'g12/max-min-values': [ex('TH', 'ext', 'max', 1, 'Giá trị lớn nhất trên đoạn'), ex('TH', 'ext', 'min', 1, 'Giá trị nhỏ nhất trên đoạn')],
  'g12/vector-coordinate-operations': [['TH', dot(3)]],
  'g12/definite-integrals': [ex('TH', 'integ', 'poly', 2, 'Tính tích phân bằng nguyên hàm', calculate)],
  'g12/integral-applications': [['VD', areaBetweenCurves]],
  'g12/conditional-probability-intro': [['TH', conditional]]
};

module.exports = lessons;
