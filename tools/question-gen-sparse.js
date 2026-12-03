'use strict';

const EXG = require('../assets/tools/exgen.js');
const int = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
const math = (s) => '$' + s + '$';
const paren = (x) => x < 0 ? '(' + x + ')' : String(x);
const fraction = (n, d) => '\\dfrac{' + n + '}{' + d + '}';
const percent = (n) => n + '\\%';
const integerPolynomial = (coefficients) => EXG.polyT(coefficients, { q: ({ n }) => String(n) });

function number(dang, q, ans, expl, ds = [ans - 1, ans + 1, ans - 2, ans + 2]) {
  return { dang, q, ans, expl, ds, signed: true };
}

function exact(dang, q, n, d, expl) {
  const show = (a, b) => {
    const reduced = EXG.Q(a, b);
    if (reduced.d === 1) return String(reduced.n);
    return (reduced.n < 0 ? '-' : '') + fraction(Math.abs(reduced.n), reduced.d);
  };
  return { dang, q, ans: show(n, d), ds: [-2, -1, 1, 2].map((v) => show(n + v, d)), expl: expl + ' Vậy kết quả là ' + math(show(n, d)) + '.' };
}

function naturalOrder(r) {
  const a = int(r, 3, 25), b = int(r, 2, 12), c = int(r, 2, 12);
  return number('Thứ tự thực hiện phép tính', `Tính $${a}+${b}\\cdot${c}$.`, a + b * c,
    `Thực hiện phép nhân trước: $${b}\\cdot${c}=${b * c}$. Sau đó cộng $${a}$, được $${a + b * c}$.`,
    [(a + b) * c, a + b + c, b * c - a]);
}

function equivalentFractions(r) {
  const a = int(r, 2, 13), b = a + int(r, 2, 9), k = int(r, 2, 8);
  return number('Điền tử số của phân số bằng nhau', `Tìm $x$ để $${fraction(a, b)}=${fraction('x', b * k)}$.`, a * k,
    `Mẫu số $${b}$ được nhân với $${k}$ để thành $${b * k}$. Nhân tử số với cùng số đó, ta được $x=${a}\\cdot${k}=${a * k}$.`,
    [a + k, b + k, b * k]);
}

function fractionWhole(r) {
  const denominator = int(r, 5, 12), numerator = int(r, 2, denominator - 2), unit = int(r, 3, 16);
  const part = numerator * unit, whole = denominator * unit;
  return number('Tìm một số khi biết giá trị một phân số của nó', `An đã đọc $${part}$ trang, bằng $${fraction(numerator, denominator)}$ số trang của một quyển sách. Quyển sách có bao nhiêu trang?`, whole,
    `Chia số trang đã đọc thành $${numerator}$ phần bằng nhau. Mỗi phần có $${part}:${numerator}=${unit}$ trang. Cả quyển có $${denominator}$ phần, tức $${denominator}\\cdot${unit}=${whole}$ trang.`,
    [part + denominator, part + unit, part * denominator]);
}

function roundNumber(r) {
  const n = int(r, 103, 989), x = 10 * Math.round(n / 10);
  return number('Làm tròn đến hàng chục', `Làm tròn $${n}$ đến hàng chục.`, x,
    `Chữ số hàng đơn vị là $${n % 10}$. ${n % 10 < 5 ? 'Giữ nguyên' : 'Tăng thêm một đơn vị ở'} hàng chục và thay chữ số hàng đơn vị bằng $0$. Kết quả là $${x}$.`,
    [x - 10, x + 10, 100 * Math.round(n / 100)]);
}

function midpoint(r) {
  const a = int(r, 3, 19), b = int(r, 2, 16), c = int(r, 2, 8);
  return number('Kết hợp độ dài đoạn thẳng và trung điểm', `Trên một đường thẳng, các điểm $A,B,C$ theo thứ tự đó, với $AB=${a}$ cm và $BC=${2 * b}$ cm. Gọi $M$ là trung điểm của $BC$ và lấy $N$ trên tia $AM$ sao cho $M$ nằm giữa $A$ và $N$, $MN=${c}$ cm. Tính $AN$ theo xăng-ti-mét.`,
    a + b + c, `Vì $M$ là trung điểm, $BM=BC:2=${b}$ cm. Theo thứ tự $A,B,M,N$, ta có $AN=AB+BM+MN=${a}+${b}+${c}=${a + b + c}$ cm.`,
    [a + b, a + 2 * b + c, b + c]);
}

function angleBisector(r) {
  const half = int(r, 18, 75);
  return number('Tia phân giác của một góc', `Tia $Ot$ là tia phân giác của góc $xOy$ có số đo $${2 * half}^\\circ$. Tính số đo góc $xOt$ theo độ.`, half,
    `Tia phân giác chia góc $xOy$ thành hai góc bằng nhau, nên $\\widehat{xOt}=${2 * half}^\\circ:2=${half}^\\circ$.`,
    [2 * half, 90 - half, 180 - half]);
}

function polynomial(r, operation) {
  const a = int(r, 2, 10), b = int(r, 2, 12), c = int(r, 2, 9), d = int(r, 2, 11);
  const first = `${a}x^2+${b}x+${c}`;
  const second = `${d}x^2+x`;
  if (operation === 'add') {
    return number('Cộng đa thức một biến', `Hệ số của $x^2$ trong tổng $(${first})+(${second})$ bằng bao nhiêu?`, a + d,
      `Cộng các hệ số của hai hạng tử chứa $x^2$: $${a}+${d}=${a + d}$. Các hạng tử bậc thấp hơn không ảnh hưởng đến hệ số đang tìm.`,
      [a * d, a - d, b + c]);
  }
  if (operation === 'divide') {
    return number('Chia đa thức một biến cho đa thức', `Hệ số của $x$ trong thương của $${c}x^2+${a * c + b}x+${a * b}$ khi chia cho $x+${a}$ bằng bao nhiêu?`, c,
      `Ta có $(x+${a})(${c}x+${b})=${c}x^2+${a * c + b}x+${a * b}$. Vậy thương là $${c}x+${b}$, có hệ số của $x$ bằng $${c}$.`, [a, b, a + b]);
  }
  return number('Nhân hai đa thức', `Hệ số của $x$ trong tích $(${a}x+${b})(${c}x+${d})$ bằng bao nhiêu?`, a * d + b * c,
    `Hai tích tạo hạng tử bậc nhất là $(${a}x)\\cdot${d}$ và $${b}\\cdot(${c}x)$. Cộng hệ số được $${a}\\cdot${d}+${b}\\cdot${c}=${a * d + b * c}$.`,
    [a * c, b * d, a * d - b * c]);
}

function recurring(r) {
  const digit = int(r, 1, 8), integer = int(r, 0, 6);
  const numerator = integer * 9 + digit;
  return exact('Đổi số thập phân tuần hoàn ra phân số', `Viết $${integer}{,}\\overline{${digit}}$ dưới dạng phân số.`, numerator, 9,
    `Đặt $x=${integer}{,}\\overline{${digit}}$. Khi đó $10x=${integer * 10 + digit}{,}\\overline{${digit}}$. Trừ hai đẳng thức, phần thập phân triệt tiêu và $9x=${numerator}$.`);
}

function triangleInequality(r) {
  const a = int(r, 3, 18), b = a + int(r, 2, 12);
  return number('Đếm độ dài nguyên thỏa mãn bất đẳng thức tam giác', `Một tam giác có hai cạnh dài $${a}$ cm và $${b}$ cm. Có bao nhiêu giá trị nguyên dương có thể là độ dài cạnh còn lại, tính theo xăng-ti-mét?`, 2 * a - 1,
    `Gọi $x$ là độ dài cạnh còn lại. Bất đẳng thức tam giác cho $${b - a}<x<${a + b}$. Các số nguyên từ $${b - a + 1}$ đến $${a + b - 1}$ có $${2 * a - 1}$ giá trị.`,
    [a + b - 1, 2 * a, 2 * a + 1]);
}

function identity(r, power) {
  const a = int(r, 2, 13), b = int(r, 2, 15), degree = power - 1;
  const ans = power * a ** degree * b;
  return number('Tìm hệ số bằng hằng đẳng thức', `Tìm hệ số của $x^${degree}$ khi khai triển $(${a}x+${b})^${power}$.`.replace('x^1', 'x'), ans,
    `Hạng tử bậc $${degree}$ trong khai triển $(u+v)^${power}$ là $${power}u^${degree}v$. Thay $u=${a}x$ và $v=${b}$, được hệ số $${power}\\cdot${a}^${degree}\\cdot${b}=${ans}$.`,
    [a ** degree * b, power * a * b ** degree, ans + b]);
}

function triangleScale(r, useMidline = false) {
  const k = int(r, 2, 6), x = int(r, 2, 12), side = int(r, 3, 15);
  if (useMidline) {
    return number('Độ dài đường trung bình của tam giác', `Trong tam giác $ABC$, $M,N$ lần lượt là trung điểm của $AB,AC$. Biết $BC=${2 * side}$ cm và $AB=${2 * x}$ cm. Tính $MN$ theo xăng-ti-mét.`,
      side, `Đoạn $MN$ nối hai trung điểm nên là đường trung bình. Vì vậy $MN=BC:2=${side}$ cm.`, [2 * side, x, x + side]);
  }
  return number('Dùng định lí Thalès để tính độ dài', `Trong tam giác $ABC$, điểm $M$ thuộc cạnh $AB$ và điểm $N$ thuộc cạnh $AC$. Biết $MN\\parallel BC$, $AM=${x}$ cm, $AB=${k * x}$ cm và $AN=${side}$ cm. Tính $AC$ theo xăng-ti-mét.`,
    k * side, `Định lí Thalès cho $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}=\\dfrac1{${k}}$. Suy ra $AC=${k}\\cdot${side}=${k * side}$ cm.`, [k * x, side + k, (k - 1) * side]);
}

function bisectorLength(r) {
  const a = int(r, 2, 6), b = a + int(r, 1, 5), unit = int(r, 3, 6), scale = unit + 1;
  const total = (a + b) * unit, segment = a * unit;
  return number('Tính độ dài từ tỉ lệ đường phân giác', `Trong tam giác $ABC$ có $AB=${a * scale}$ cm, $AC=${b * scale}$ cm và $BC=${total}$ cm. Đường phân giác trong của góc $A$ cắt $BC$ tại $D$. Tính $BD$ theo xăng-ti-mét.`, segment,
    `Theo tính chất đường phân giác, $\\dfrac{BD}{DC}=\\dfrac{AB}{AC}=${fraction(a, b)}$. Chia $BC$ thành $${a + b}$ phần bằng nhau, mỗi phần dài $${total}:${a + b}=${unit}$ cm. Đoạn $BD$ gồm $${a}$ phần, dài $${segment}$ cm.`,
    [b * unit, total, total - a]);
}

function experiment(r, frequency = false) {
  const total = int(r, 4, 21) * 10, p = int(r, 2, 8), count = total * p / 10;
  if (frequency) {
    return number('Tần số tương đối', `Một khảo sát có $${total}$ câu trả lời, trong đó $${count}$ người chọn phương án A. Tần số tương đối của phương án A bằng bao nhiêu phần trăm?`, 10 * p,
      `Lấy tần số chia cho cỡ mẫu: $${fraction(count, total)}=${percent(10 * p)}$. Vậy tần số tương đối là $${percent(10 * p)}$.`, [count, 100 - 10 * p, p]);
  }
  return exact('Xác suất thực nghiệm từ số lần xảy ra biến cố', `Gieo một con xúc xắc $${total}$ lần, có $${count}$ lần xuất hiện mặt sáu chấm. Tính xác suất thực nghiệm xuất hiện mặt sáu chấm.`, p, 10,
    `Xác suất thực nghiệm bằng số lần biến cố xảy ra chia cho số lần gieo, tức $${fraction(count, total)}$.`);
}

function radical(r, degree) {
  const x = int(r, 2, 20), sign = degree === 3 && r() < 0.5 ? -1 : 1, a = sign * x, k = int(r, 2, 8);
  if (degree === 3) {
    const b = k ** 3, c = a ** 3;
    return number('Căn bậc ba của một thương', `Tính $\\sqrt[3]{${fraction(c * b, b)}}$.`, a,
      `Rút gọn biểu thức dưới căn thành $${c}$. Vì $${paren(a)}^3=${c}$ nên căn bậc ba cần tìm là $${a}$.`, [-a, a * k, c]);
  }
  const squareFree = [2, 3, 5, 6, 7, 10, 11];
  const z = squareFree[int(r, 0, squareFree.length - 1)], value = a * k;
  return number('Rút gọn tổng hai căn thức đồng dạng', `Viết $\\sqrt{${a * a * z}}+\\sqrt{${k * k * z}}$ dưới dạng $m\\sqrt{${z}}$. Tìm $m$.`, a + k,
    `Tách bình phương ra khỏi dấu căn: $\\sqrt{${a * a * z}}=${a}\\sqrt{${z}}$ và $\\sqrt{${k * k * z}}=${k}\\sqrt{${z}}$. Vậy $m=${a}+${k}=${a + k}$.`, [value, a * a + k * k, a - k]);
}

function circleAngle(r, cyclic = false) {
  const a = int(r, 20, 80);
  if (cyclic) {
    return number('Góc đối trong tứ giác nội tiếp', `Tứ giác $ABCD$ nội tiếp một đường tròn và $\\widehat{A}=${a}^\\circ$. Số đo góc $C$ bằng bao nhiêu độ?`, 180 - a,
      `Tổng hai góc đối của tứ giác nội tiếp bằng $180^\\circ$, nên $\\widehat C=180^\\circ-${a}^\\circ=${180 - a}^\\circ$.`, [a, 90 - a, 2 * a]);
  }
  return number('Góc nội tiếp chắn cung đã biết', `Góc nội tiếp $\\widehat{BAC}$ chắn cung nhỏ $BC$ có số đo $${2 * a}^\\circ$. Tính số đo góc $BAC$ theo độ.`, a,
    `Số đo góc nội tiếp bằng nửa số đo cung bị chắn, nên $\\widehat{BAC}=${2 * a}^\\circ:2=${a}^\\circ$.`, [2 * a, 180 - a, 90 - a]);
}

function cylinder(r) {
  const radius = int(r, 2, 10), height = int(r, 4, 18), ans = radius ** 2 * height;
  return number('Thể tích hình trụ từ đường kính', `Một hình trụ có đường kính đáy $${2 * radius}$ cm và chiều cao $${height}$ cm. Thể tích bằng $k\\pi$ cm³. Tìm $k$.`, ans,
    `Bán kính đáy là $${2 * radius}:2=${radius}$ cm. Dùng $V=\\pi r^2h$, được $V=\\pi\\cdot${radius}^2\\cdot${height}=${ans}\\pi$ cm³.`, [4 * ans, radius * height, radius ** 2 + height]);
}

function rectangleEquation(r) {
  const width = int(r, 3, 14), gap = int(r, 2, 11), length = width + gap, area = width * length;
  return number('Lập phương trình bậc hai từ diện tích hình chữ nhật', `Một hình chữ nhật có diện tích $${area}$ m², chiều dài hơn chiều rộng $${gap}$ m. Tính chiều rộng theo mét.`, width,
    `Gọi $x>0$ là chiều rộng. Diện tích cho $x(x+${gap})=${area}$, tương đương $(x-${width})(x+${length})=0$. Chọn nghiệm dương $x=${width}$, nên chiều rộng bằng $${width}$ m.`,
    [length, width + length, -length]);
}

function trigAngle(r) {
  const k = int(r, 2, 20);
  const obtuse = r() < 0.5;
  const angle = obtuse ? 120 : 60, ans = obtuse ? -k : k;
  return number('Dùng giá trị cosin của góc đặc biệt', `Tính $${2 * k}\\cos ${angle}^\\circ$.`, ans,
    `Ta có $\\cos60^\\circ=\\dfrac12$. ${obtuse ? 'Vì hai góc $60^\\circ$ và $120^\\circ$ bù nhau nên $\\cos120^\\circ=-\\dfrac12$. ' : ''}Nhân với $${2 * k}$, được $${ans}$.`,
    [-ans, 2 * ans, 0]);
}

function vectorScale(r) {
  const x = int(r, -8, 8), y = int(r, -8, 8), k = -int(r, 2, 8);
  if (x === 0 || y === 0 || x === y) return null;
  return number('Tọa độ của tích một vectơ với một số', `Cho $\\vec u=(${x};${y})$ và $\\vec v=${k}\\vec u$. Tìm hoành độ của $\\vec v$.`, k * x,
    `Nhân từng tọa độ của $\\vec u$ với $${k}$. Hoành độ của $\\vec v$ là $${paren(k)}\\cdot${paren(x)}=${k * x}$.`,
    [k * y, k + x, -k * x]);
}

function lineDistance(r) {
  const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
  const [a, b, norm] = triples[int(r, 0, triples.length - 1)];
  const m = int(r, -6, 6), n = int(r, -6, 6), d = int(r, 2, 15), c = d * norm - a * m - b * n;
  if (!c) return null;
  const equation = EXG.poly([0, a, 0], 'vi') + '+' + b + 'y' + (c < 0 ? c : '+' + c);
  return number('Khoảng cách từ một điểm đến đường thẳng', `Tính khoảng cách từ $M(${m};${n})$ đến đường thẳng $${equation}=0$.`, d,
    `Tử số của công thức khoảng cách là $|${a}\\cdot${paren(m)}+${b}\\cdot${paren(n)}+${paren(c)}|=${d * norm}$. Mẫu số là $\\sqrt{${a}^2+${b}^2}=${norm}$. Khoảng cách bằng $${fraction(d * norm, norm)}=${d}$.`,
    [d * norm, Math.abs(c), d * d]);
}

function biquadratic(r) {
  const a = int(r, 2, 10), b = a + int(r, 1, 7);
  const sum = a * a + b * b, product = (a * b) ** 2;
  return number('Phương trình trùng phương', `Tìm nghiệm dương lớn nhất của phương trình $x^4-${sum}x^2+${product}=0$.`, b,
    `Đặt $t=x^2\\ge0$. Ta được $t^2-${sum}t+${product}=0$, hay $(t-${a * a})(t-${b * b})=0$. Vậy các nghiệm là $- ${b},- ${a},${a},${b}$. Nghiệm dương lớn nhất là $${b}$.`,
    [a, b * b, -b]);
}

function unknownMean(r) {
  const mean = int(r, 25, 80), a = int(r, 2, 9), b = int(r, 2, 10), c = int(r, 3, 12);
  const total = 5 * mean, scores = [mean - a, mean + b, mean - c, mean + c];
  const sum = scores.reduce((s, v) => s + v, 0), ans = total - sum;
  return number('Tìm số liệu còn thiếu từ số trung bình', `Một vận động viên thực hiện năm lượt thử. Bốn kết quả đã ghi là $${scores.join(',\\ ')}$, còn một kết quả chưa ghi. Biết số trung bình của cả năm lượt là $${mean}$, tìm kết quả chưa ghi.`, ans,
    `Tổng của năm kết quả bằng $5\\cdot${mean}=${total}$. Bốn kết quả đã ghi có tổng $${sum}$. Vậy kết quả còn thiếu bằng $${total}-${sum}=${ans}$.`, [mean, total - (sum - scores[0]), total - (sum + scores[1])]);
}

function groupedData(r, range = false) {
  const lo = int(r, 2, 20), width = int(r, 2, 12), hi = lo + 3 * width;
  const groups = Array.from({ length: 3 }, (_, i) => '[' + (lo + width * i) + ';' + (lo + width * (i + 1)) + ')');
  if (range) {
    return number('Khoảng biến thiên của mẫu số liệu ghép nhóm', `Một mẫu ghép nhóm có ba nhóm $${groups.join(',\\ ')}$, mỗi nhóm đều có tần số dương. Tính khoảng biến thiên của mẫu số liệu ghép nhóm.`,
      hi - lo, `Lấy đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: $${hi}-${lo}=${hi - lo}$.`,
      [width, 2 * width, hi]);
  }
  const counts = Array.from({ length: 3 }, () => int(r, 3, 20));
  const size = counts.reduce((a, b) => a + b, 0);
  return number('Cỡ mẫu của số liệu ghép nhóm', `Ba nhóm $${groups.join(',\\ ')}$ có tần số lần lượt là $${counts.join(',\\ ')}$. Tính cỡ mẫu.`, size,
    `Mỗi dữ liệu được tính vào đúng một nhóm. Cộng ba tần số, được $${counts.join('+')}=${size}$.`, [counts[0] + counts[1], counts[1] + counts[2], hi - lo]);
}

function secondDerivative(r, motion = false) {
  const a = int(r, 2, 7), b = int(r, -10, 10), c = int(r, 2, 13), t = int(r, 2, 9), value = 6 * a * t + 2 * b;
  const f = integerPolynomial([a, b, c, 0]);
  const D = integerPolynomial([6 * a, 2 * b]);
  if (motion) {
    const v = 3 * a * t * t + 2 * b * t + c;
    const vFormula = integerPolynomial([3 * a, 2 * b, c]).replace(/x/g, 't');
    return number('Tính vận tốc từ phương trình chuyển động', `Một vật chuyển động thẳng có tọa độ $s(t)=${f.replace(/x/g, 't')}$ mét sau $t$ giây. Tính vận tốc tại $t=${t}$ giây theo mét trên giây.`, v,
      `Vận tốc là đạo hàm của tọa độ theo thời gian: $v(t)=s'(t)=${vFormula}$. Thay $t=${t}$, được $v(${t})=${v}$ m/s.`, [value, v + c, v - c]);
  }
  return number('Tính giá trị đạo hàm cấp hai', `Cho $f(x)=${f}$. Tính $f''(${t})$.`, value,
    `Lấy đạo hàm hai lần, được $f''(x)=${D}$. Thay $x=${t}$, được $f''(${t})=${value}$.`, [value - 2 * b, value / 2, value + a]);
}

function matchingTangent(r) {
  const a = int(r, 2, 8), p = int(r, -5, 5), q = p + int(r, 2, 10), m = int(r, -9, 9);
  const x = p + q, ans = a * x + m;
  if (a * x === 0) return null;
  const f = EXG.poly([a, m, int(r, -9, 9)], 'vi'), mid = EXG.Q(x, 2);
  const answer = mid.d === 1 ? String(mid.n) : fraction(mid.n, mid.d);
  return number('Hệ số góc tiếp tuyến song song với một cát tuyến', `Cho đồ thị $y=f(x)=${f}$. Đường thẳng đi qua hai điểm trên đồ thị có hoành độ $${p}$ và $${q}$ song song với một tiếp tuyến của đồ thị. Tính hệ số góc của tiếp tuyến đó.`,
    ans,
    `Hệ số góc của cát tuyến là $\\dfrac{f(${q})-f(${p})}{${q}-${paren(p)}}=${a}(${q}+${paren(p)})+${paren(m)}=${ans}$. Tiếp tuyến tại hoành độ $${answer}$ có đạo hàm $f'(${answer})=${ans}$, nên có đúng hệ số góc này.`,
    [a * (q - p) + m, 2 * a * q + m, ans - m]);
}

function projection(r) {
  const [x, z, length] = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13]][int(r, 0, 3)];
  const k = int(r, 2, 12);
  return number('Độ dài hình chiếu vuông góc', `Điểm $A$ nằm ngoài mặt phẳng $(P)$, có hình chiếu vuông góc $H$. Điểm $B$ thuộc $(P)$ và $AB=${length * k}$ cm, $AH=${z * k}$ cm. Tính độ dài hình chiếu của đoạn $AB$ trên $(P)$ theo xăng-ti-mét.`,
    x * k, `Vì $B$ thuộc $(P)$, hình chiếu của $AB$ là $HB$. Tam giác $AHB$ vuông tại $H$ nên $HB=\\sqrt{AB^2-AH^2}=\\sqrt{${length * k}^2-${z * k}^2}=${x * k}$ cm.`,
    [z * k, (length - z) * k, length * k]);
}

function independentEvents(r) {
  const a = int(r, 3, 8), b = int(r, 3, 8);
  return exact('Xác suất hai biến cố độc lập cùng xảy ra', `Hai biến cố $A$ và $B$ độc lập, với $P(A)=${fraction(a, 10)}$ và $P(B)=${fraction(b, 10)}$. Tính $P(A\\cap B)$.`,
    a * b, 100, `Vì hai biến cố độc lập nên $P(A\\cap B)=P(A)P(B)=${fraction(a, 10)}\\cdot${fraction(b, 10)}$.`);
}

function variance(r) {
  const mean = int(r, 8, 25), d = int(r, 2, 6), frequency = int(r, 2, 12);
  const low = mean - 1.5 * d;
  if (d % 2 || low < 1) return null;
  const groups = Array.from({ length: 3 }, (_, i) => '[' + (low + d * i) + ';' + (low + d * (i + 1)) + ')');
  return exact('Tính phương sai mẫu ghép nhóm', `Một mẫu số liệu có ba nhóm $${groups.join(',\\ ')}$, mỗi nhóm có tần số $${frequency}$. Tính phương sai của mẫu số liệu ghép nhóm.`,
    2 * d * d, 3, `Giá trị đại diện của ba nhóm lần lượt là $${mean - d},${mean},${mean + d}$ và có cùng tần số. Số trung bình là $${mean}$. Phương sai là trung bình cộng các bình phương độ lệch của ba giá trị đại diện, bằng $\\dfrac{${d}^2+0^2+${d}^2}{3}=${fraction(2 * d * d, 3)}$.`);
}

function cubicIntersections(r) {
  const a = int(r, 2, 9), shift = int(r, -15, 15), mode = int(r, 1, 3);
  const height = shift + (mode === 1 ? 3 * a : mode === 2 ? 2 * a : a);
  const f = integerPolynomial([a, 0, -3 * a, shift]);
  const top = shift + 2 * a, bottom = shift - 2 * a;
  const comparison = mode === 1 ? `Vì $y=${height}$ nằm trên mức cực đại $${top}$, phương trình chỉ có một nghiệm trên nhánh tăng bên phải.`
    : mode === 2 ? `Đường thẳng $y=${height}$ đi qua điểm cực đại, rồi cắt nhánh tăng bên phải thêm một lần. Vậy có hai giao điểm phân biệt.`
      : `Mức $${height}$ nằm giữa $${bottom}$ và $${top}$, nên mỗi khoảng đơn điệu có đúng một giao điểm. Vậy có ba giao điểm.`;
  return number('Đếm giao điểm từ bảng biến thiên của hàm bậc ba', `Đường thẳng $y=${height}$ và đồ thị hàm số $y=${f}$ có bao nhiêu giao điểm phân biệt?`, mode,
    `Đạo hàm là $${3 * a}(x^2-1)$. Hàm số tăng trên $(-\\infty;-1)$, giảm trên $(-1;1)$ và tăng trên $(1;+\\infty)$. Giá trị cực đại là $f(-1)=${top}$ và giá trị cực tiểu là $f(1)=${bottom}$. ${comparison}`, [0, 1, 2, 3]);
}

function spaceAngle(r) {
  const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
  const [a, b, c] = triples[int(r, 0, 3)];
  const k = int(r, 2, 7), m = int(r, 1, 12), n = int(r, 1, 12);
  return exact('Sin góc giữa đường thẳng và mặt phẳng', `Cho đường thẳng $d$ có vectơ chỉ phương $\\vec u=(${k * a};0;${k * b})$ và mặt phẳng $(P)$ có phương trình $z-${n}=0$. Gọi $\\alpha$ là góc giữa $d$ và $(P)$. Tính $${m}\\sin\\alpha$.`,
    m * b, c, `Mặt phẳng có vectơ pháp tuyến $\\vec n=(0;0;1)$. Dùng $\\sin\\alpha=\\dfrac{|\\vec u\\cdot\\vec n|}{|\\vec u|\\,|\\vec n|}$, được $\\sin\\alpha=${fraction(k * b, k * c)}$. Nhân với $${m}$ để tìm giá trị yêu cầu.`);
}

function bayes(r) {
  const a = int(r, 3, 15), b = int(r, 3, 15), c = int(r, 2, 9), d = int(r, 2, 9), n = a + c;
  return exact('Tính xác suất ngược theo công thức Bayes',
    `Một kho có $${a + b}$ sản phẩm từ xưởng A, gồm $${a}$ sản phẩm lỗi, và $${c + d}$ sản phẩm từ xưởng B, gồm $${c}$ sản phẩm lỗi. Chọn ngẫu nhiên một sản phẩm trong kho. Biết sản phẩm được chọn bị lỗi, xác suất nó đến từ xưởng A là bao nhiêu?`,
    a, n, `Gọi $D$ là biến cố sản phẩm bị lỗi. Ta có $P(A\\cap D)=${fraction(a, a + b + c + d)}$ và $P(D)=${fraction(n, a + b + c + d)}$. Theo công thức Bayes, $P(A\\mid D)=\\dfrac{P(A\\cap D)}{P(D)}=${fraction(a, n)}$.`);
}

const lessons = {
  'g6/order-of-operations': [['TH', naturalOrder]],
  'g6/g6-equivalent-fractions': [['TH', equivalentFractions]],
  'g6/two-fraction-problems': [['TH', fractionWhole]],
  'g6/rounding-and-estimating': [['TH', roundNumber]],
  'g6/line-segments': [['VD', midpoint]],
  'g6/outcomes-and-events': [['TH', experiment]],

  'g7/recurring-decimals': [['TH', recurring]],
  'g7/angle-pairs-bisectors': [['TH', angleBisector]],
  'g7/g7-add-subtract-polynomials': [['TH', (r) => polynomial(r, 'add')]],
  'g7/dividing-polynomials': [['TH', (r) => polynomial(r, 'divide')]],
  'g7/triangle-inequality': [['VD', triangleInequality]],

  'g8/g8-multiplying-polynomials': [['TH', polynomial]],
  'g8/squares-identities': [['TH', (r) => identity(r, 2)]],
  'g8/cubes-of-sums-differences': [['TH', (r) => identity(r, 3)]],
  'g8/thales-theorem-triangle': [['TH', triangleScale]],
  'g8/triangle-midline': [['TH', (r) => triangleScale(r, true)]],
  'g8/angle-bisector-theorem': [['VD', bisectorLength]],
  'g8/experimental-theoretical-probability': [['TH', experiment]],

  'g9/simplifying-root-expressions': [['TH', (r) => radical(r, 2)]],
  'g9/cube-roots': [['TH', (r) => radical(r, 3)]],
  'g9/relative-frequency-tables': [['TH', (r) => experiment(r, true)]],
  'g9/inscribed-angles': [['TH', circleAngle]],
  'g9/cyclic-quadrilaterals': [['TH', (r) => circleAngle(r, true)]],
  'g9/g9-equation-word-problems': [['VD', rectangleEquation]],
  'g9/cylinders-and-cones': [['TH', cylinder]],

  'g10/trig-ratios-0-180': [['TH', trigAngle]],
  'g10/scalar-multiplication': [['TH', vectorScale]],
  'g10/equations-reducible-quadratic': [['TH', biquadratic]],
  'g10/lines-angles-distances': [['TH', lineDistance]],
  'g10/central-tendency': [['VD', unknownMean]],

  'g11/grouped-data': [['NB', groupedData]],
  'g11/derivative-definition': [['VD', matchingTangent]],
  'g11/second-derivative': [['TH', secondDerivative]],
  'g11/orthogonal-projection-angle': [['TH', projection]],
  'g11/multiplication-rule': [['TH', independentEvents]],

  'g12/derivative-real-problems': [['TH', (r) => secondDerivative(r, true)]],
  'g12/graphing-functions': [['VD', cubicIntersections]],
  'g12/grouped-range-iqr': [['TH', (r) => groupedData(r, true)]],
  'g12/grouped-variance-sd': [['TH', variance]],
  'g12/angle-formulas-space': [['TH', spaceAngle]],
  'g12/total-probability-bayes': [['TH', bayes]]
};

module.exports = lessons;
