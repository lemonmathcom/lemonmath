'use strict';

const { Q, polyT } = require('../assets/tools/exgen.js');
const poly = (...coefficients) => polyT(coefficients, { q: ({ n }) => String(n) });

module.exports = function ({ int, pick, f, paren, numeric }) {
  const fraction = (n, d) => {
    const reduced = Q(n, d);
    return reduced.d === 1 ? String(reduced.n) : (reduced.n < 0 ? '-' : '') + f(Math.abs(reduced.n), reduced.d);
  };
  function rational(dang, q, n, d, expl) {
    const ans = fraction(n, d);
    return { dang, q, ans, expl: expl + ` Kết quả bằng $${ans}$.`, ds: [-2, -1, 1, 2].map((step) => fraction(n + step, d)) };
  }

  function addFractions(r, telescope = false) {
    if (telescope) {
      const a = int(r, 3, 11), length = int(r, 4, 8), b = a + length;
      const terms = Array.from({ length }, (_, i) => f(1, (a + i) * (a + i + 1)));
      return rational('Tách phân số để rút gọn tổng nhiều số hạng', `Tính $S=${terms.join('+')}$.`, length, a * b,
        `Viết mỗi phân số theo mẫu $\\dfrac1{k(k+1)}=\\dfrac1k-\\dfrac1{k+1}$. Ví dụ, $${terms[0]}=${f(1, a)}-${f(1, a + 1)}$. Khi cộng các hiệu liên tiếp từ $k=${a}$ đến $k=${b - 1}$, các phân số ở giữa triệt tiêu từng cặp. Còn $S=${f(1, a)}-${f(1, b)}=${f(length, a * b)}$.`);
    }
    const d = int(r, 5, 12), a = int(r, 2, 8), b = int(r, 3, 9), c = int(r, 2, 10);
    const n = 3 * a + 2 * b - c;
    return rational('Quy đồng và tính hiệu của một tổng phân số', `Tính $\\left(${f(a, 2 * d)}+${f(b, 3 * d)}\\right)-${f(c, 6 * d)}$.`, n, 6 * d,
      `Mẫu số chung là $${6 * d}$. Nhân tử và mẫu của phân số đầu với $3$, của phân số thứ hai với $2$. Sau đó cộng, trừ các tử số, được $${f(3 * a + '+' + 2 * b + '-' + c, 6 * d)}=${f(n, 6 * d)}$.`);
  }

  function multiplyFractions(r, collapse = false) {
    if (collapse) {
      const a = int(r, 3, 11), b = a + int(r, 4, 9), d = b + int(r, 1, 7);
      const terms = Array.from({ length: b - a }, (_, i) => f(a + i, a + i + 1));
      return rational('Rút gọn tích liên tiếp trước khi chia cho một phân số',
        `Tính $\\left(${terms.join('\\cdot')}\\right):${f(a, d)}$.`, d, b,
        `Trong tích, mẫu số của mỗi phân số trùng với tử số của phân số kế tiếp. Rút gọn các thừa số chung, còn $${f(a, b)}$. Chia cho $${f(a, d)}$ là nhân với $${f(d, a)}$, được $${f(a, b)}\\cdot${f(d, a)}=${f(d, b)}$.`);
    }
    const d = int(r, 3, 12), a = int(r, 2, d - 1), b = int(r, 2, 8), c = int(r, 2, 9);
    return rational('Chia và nhân phân số theo thứ tự', `Tính $\\left(${f(a, d)}:${f(b, c * d)}\\right)\\cdot${f(1, c + 1)}$.`, a * c, b * (c + 1),
      `Đổi phép chia thành nhân với phân số nghịch đảo: $${f(a, d)}\\cdot${f(c * d, b)}=${f(a * c, b)}$. Nhân tiếp với $${f(1, c + 1)}$, thu được $${f(a * c, b * (c + 1))}$.`);
  }

  function offsetSignals(r) {
    const b = int(r, 4, 9), a = b - 1, d = int(r, 2, 8), rest = int(r, 1, b - 1), cycles = int(r, 1, 5);
    const startB = d * rest, cycle = d * a * b, first = d * a * (b - rest);
    const threshold = first + cycles * cycle + int(r, 1, cycle - 1), ans = first + (cycles + 1) * cycle;
    return numeric('Tìm lần trùng tín hiệu khi hai lịch bắt đầu lệch nhau',
      `Tín hiệu A xuất hiện ở giây $0$ rồi lặp lại mỗi $${d * a}$ giây. Tín hiệu B xuất hiện lần đầu ở giây $${startB}$ rồi lặp lại mỗi $${d * b}$ giây. Sau giây $${threshold}$, lần đầu cả hai tín hiệu xuất hiện cùng lúc là ở giây thứ mấy tính từ giây $0$?`, ans,
      `Chia các thời điểm cho $${d}$. Tín hiệu A có thời điểm $${a}n$, còn B xuất hiện ở các số chia $${b}$ dư $${rest}$. Vì $${a}n=${b}n-n$, điều kiện tương đương $n+${rest}$ chia hết cho $${b}$. Giá trị $n$ dương đầu tiên là $${b - rest}$, cho thời điểm $${first}$ giây. Các lần sau cách nhau $${cycle}$ giây. Hai lần trùng liên tiếp quanh mốc đã cho là $${ans - cycle}$ và $${ans}$ giây, nên chọn $${ans}$.`,
      [ans - cycle, ans + cycle, (cycles + 1) * cycle]);
  }

  function splitAngle(r, reverse = false) {
    const right = 6 * int(r, 11, 23), left = 180 - right, answer = left / 2 + right / 3;
    const layout = 'Hai góc $xOy$ và $yOz$ kề bù. Tia $Om$ là phân giác của góc $xOy$. Tia $On$ nằm trong góc $yOz$ và $\\widehat{yOn}=\\dfrac13\\widehat{yOz}$.';
    if (reverse) {
      return numeric('Tìm góc kề bù từ góc giữa hai tia chia',
        layout + ` Biết $\\widehat{mOn}=${answer}^\\circ$. Tính $\\widehat{yOz}$ theo độ.`, right,
        `Đặt góc $yOz$ là $u$ độ, nên góc $xOy$ bằng $(180-u)$ độ. Vì $Oy$ nằm giữa $Om$ và $On$, ta có $\\dfrac{180-u}{2}+\\dfrac u3=${answer}$. Rút gọn được $90-\\dfrac u6=${answer}$, nên $u=${right}$ độ.`,
        [left, answer, right / 2]);
    }
    return numeric('Cộng các góc trong hai góc kề bù',
      layout + ` Biết $\\widehat{xOy}=${left}^\\circ$. Tính $\\widehat{mOn}$ theo độ.`, answer,
      `Ta có $\\widehat{yOz}=180^\\circ-${left}^\\circ=${right}^\\circ$. Do đó $\\widehat{mOy}=${left / 2}^\\circ$ và $\\widehat{yOn}=${right / 3}^\\circ$. Cộng hai góc, được $${answer}^\\circ$.`,
      [left / 2, right / 3, left / 2 + right / 2]);
  }

  function polynomialCancellation(r, inverse = false) {
    const a = int(r, 2, 9), b = a + int(r, 1, 9), u = int(r, 2, 11), v = int(r, 3, 16);
    const w = u + a - b, t = v + a * u - b * w;
    if (inverse) {
      return numeric('Tìm hai hệ số để hiệu hai đa thức chỉ còn hạng tử tự do',
        `Cho $P(x)=(x+${a})(x^2+${u}x+${v})-(x+${b})(x^2+mx+n)$. Biết $P(x)$ là đa thức hằng. Tính $m+n$.`, w + t,
        `Hai hạng tử $x^3$ luôn triệt tiêu. Hệ số của $x^2$ ở hai tích lần lượt là $${u}+${a}$ và $m+${b}$, nên $m=${w}$. Hệ số của $x$ lần lượt là $${v}+${a}\\cdot${u}$ và $n+${b}m$, nên $n=${t}$. Vậy $m+n=${w + t}$.`,
        [w, t, w - t]);
    }
    const p = int(r, 2, 9), q = int(r, 2, 8), coefficient = a * u + v - b * p - q;
    return numeric('Tìm hệ số sau khi nhân và trừ hai đa thức',
      `Tìm hệ số của $x$ trong $(x+${a})(x^2+${u}x+${v})-(x+${b})(x^2+${p}x+${q})$.`, coefficient,
      `Hệ số của $x$ trong tích thứ nhất là $${a}\\cdot${u}+${v}=${a * u + v}$. Trong tích thứ hai, hệ số đó là $${b}\\cdot${p}+${q}=${b * p + q}$. Lấy hai hệ số trừ nhau, được $${coefficient}$.`,
      [a * u - b * p, v - q, -coefficient]);
  }

  function combinedWork(r) {
    const original = int(r, 3, 12), added = int(r, 2, 8), first = int(r, 2, 7), extra = int(r, 2, 9);
    const total = original * first + (original + added) * extra;
    return numeric('Khôi phục số người ban đầu khi nhóm thay đổi giữa chừng',
      `Một công việc cần $${total}$ giờ công (một người làm một giờ là một giờ công). Nhóm làm trong $${first}$ giờ đầu, rồi thêm $${added}$ người. Nhóm hoàn thành sau tổng cộng $${first + extra}$ giờ. Năng suất mỗi người như nhau và không đổi. Ban đầu nhóm có bao nhiêu người?`, original,
      `Những người đến thêm chỉ làm $${first + extra}-${first}=${extra}$ giờ, đóng góp $${added}\\cdot${extra}=${added * extra}$ giờ công. Nhóm ban đầu làm phần còn lại, là $${total}-${added * extra}=${original * (first + extra)}$ giờ công, trong suốt $${first + extra}$ giờ. Chia số giờ công cho số giờ làm, được $${original}$ người.`,
      [original + added, total / (first + extra), original + extra]);
  }

  function identities(r, reverse = false) {
    const a = int(r, 2, 9), x = int(r, 3, 16);
    if (reverse) {
      return numeric('Kết hợp hiệu và tổng của hai bình phương',
        `Cho $x$ thỏa mãn $(x+${a})^2-(x-${a})^2=${4 * a * x}$. Tính $(x+${a})^2+(x-${a})^2$.`, 2 * (x * x + a * a),
        `Dùng hiệu hai bình phương, vế trái của điều kiện bằng $(2\\cdot${a})(2x)=${4 * a}x$. Suy ra $x=${x}$. Khi cộng hai bình phương, hai hạng tử bậc nhất triệt tiêu, nên giá trị bằng $2(x^2+${a}^2)=${2 * (x * x + a * a)}$.`,
        [2 * (x + a) ** 2, 2 * x * x, 4 * a * x]);
    }
    const n = 50 * int(r, 2, 8);
    const price = int(r, 2, 9);
    return numeric('Dùng hiệu hai bình phương để tính chênh lệch chi phí phủ bề mặt',
      `Một tấm biển vuông cạnh $${n}$ cm được thay bằng tấm chữ nhật cạnh $${n - a}$ cm và $${n + a}$ cm. Cứ mỗi xăng-ti-mét vuông phủ màu tốn $${price}$ đồng. Phủ màu tấm chữ nhật tiết kiệm bao nhiêu đồng?`, price * a ** 2,
      `Diện tích tấm chữ nhật là $(${n}-${a})(${n}+${a})=${n}^2-${a}^2$. So với tấm vuông, diện tích giảm $${a}^2=${a ** 2}$ cm². Số tiền tiết kiệm là $${a ** 2}\\cdot${price}=${price * a ** 2}$ đồng.`,
      [a ** 2, 2 * a * price, (2 * a) ** 2 * price]);
  }

  function algebraicFractions(r, recover = false) {
    const a = int(r, 3, 12), b = int(r, 2, 9), c = int(r, 2, 10), d = a + b + c;
    const k = a - c, m = b + d + k;
    if (!recover) {
      const x = int(r, 2, 9), n = k * x + d;
      return rational('Quy đồng phân thức rồi thay giá trị của biến',
        `Cho $P(x)=${f(a, 'x-1')}+${f(b, 'x^2-1')}-${f(c, 'x+1')}$. Tính $P(${x})$.`, n, x * x - 1,
        `Mẫu thức chung là $(x-1)(x+1)=x^2-1$, với $x\\ne\\pm1$. Quy đồng được $P(x)=${f(poly(k, d), 'x^2-1')}$. Thay $x=${x}$, tử số bằng $${n}$ và mẫu số bằng $${x * x - 1}$.`);
    }
    return numeric('So sánh tử số khi quy đồng hai phân thức',
      `Với mọi $x\\ne\\pm1$, ta có $\\dfrac{${a}x+${b}}{x-1}-\\dfrac{${c}x+p}{x+1}=q+\\dfrac{m}{x^2-1}$. Tính $p+m$.`, d + m,
      `Quy đồng, vế trái có tử số $(${a}-${c})x^2+(${a}+${b}+${c}-p)x+${b}+p$. Vế phải có tử số $qx^2+m-q$. So sánh hệ số của $x^2$ và $x$, được $q=${k}$ và $p=${d}$. So sánh hạng tử tự do, được $m=${b}+${d}+${paren(k)}=${m}$. Tổng bằng $${d + m}$.`,
      [d, m, d + m - k]);
  }

  function shadows(r, inverse = false) {
    const h = int(r, 12, 18), scale = int(r, 3, 7), first = int(r, 4, 12), difference = int(r, 3, 9);
    if (inverse) {
      const second = first + difference, move = (scale - 1) * difference;
      return numeric('Tìm chiều cao cột đèn từ hai lần đo bóng',
        `Cột đèn thẳng đứng chiếu sáng một mặt sân ngang. Một người cao $${h}$ dm đứng thẳng trên sân, bóng dài $${first}$ dm. Người đó đi thẳng ra xa chân cột thêm $${move}$ dm, bóng dài $${second}$ dm. Tính chiều cao cột đèn theo đề-xi-mét.`, h * scale,
        `Ở mỗi vị trí, tam giác tạo bởi cột đèn và tam giác tạo bởi người có chung phương tia sáng và cùng vuông với mặt sân, nên đồng dạng. Gọi chiều cao cột là $H$, độ dài bóng là $s$ và khoảng cách đến chân cột là $d$. Ta có $H:${h}=(d+s):s$, tức $d=(H:${h}-1)s$. So sánh hai vị trí: $${move}=(H:${h}-1)(${second}-${first})$. Do đó $H:${h}-1=${scale - 1}$, suy ra $H=${h * scale}$ dm.`,
        [h * (scale - 1), h + move, h * (scale + 1)]);
    }
    return numeric('Dùng hai tam giác đồng dạng để đo chiều cao cột',
      `Một người cao $${h}$ dm đứng trên mặt sân ngang, cách chân cột đèn thẳng đứng $${first * (scale - 1)}$ dm. Cột đèn tạo ra bóng của người dài $${first}$ dm, kéo ra phía xa cột. Tính chiều cao cột đèn theo đề-xi-mét.`, h * scale,
      `Hai tam giác có cạnh đứng lần lượt là cột và người cùng góc tại đầu bóng nên đồng dạng. Cạnh nằm trên sân của tam giác lớn dài $${first * (scale - 1)}+${first}=${first * scale}$ dm, gấp $${scale}$ lần cạnh tương ứng của tam giác nhỏ. Cột cao $${scale}\\cdot${h}=${h * scale}$ dm.`,
      [h * (scale - 1), h + first * scale, h]);
  }

  function rootGap(r, recover = false) {
    const a = int(r, 2, 14), b = a + int(r, 2, 12), product = a * b, gap = b - a;
    if (!recover) {
      const width = int(r, 1, 5), area = (a + 2 * width) * (b + 2 * width) - product;
      return numeric('Lập phương trình bậc hai để tính chiều rộng lối đi',
        `Một bồn hoa hình chữ nhật có kích thước $${a}$ m và $${b}$ m. Người ta làm lối đi rộng đều bên ngoài bồn hoa, sao cho mép ngoài vẫn là hình chữ nhật. Diện tích phần lối đi là $${area}$ m². Tính chiều rộng lối đi theo mét.`, width,
        `Gọi chiều rộng lối đi là $x>0$ (m). Kích thước hình chữ nhật ngoài là $${a}+2x$ và $${b}+2x$. Lấy diện tích ngoài trừ diện tích bồn hoa, ta có $(${a}+2x)(${b}+2x)-${product}=${area}$. Rút gọn và phân tích thành $(x-${width})(4x+${2 * (a + b) + 4 * width})=0$. Vì $x>0$, chiều rộng là $${width}$ m.`,
        [width * 2, width + 1, a + width]);
    }
    return numeric('Khôi phục hệ số phương trình bậc hai từ khoảng cách giữa hai nghiệm',
      `Phương trình $x^2-mx+${product}=0$ có hai nghiệm thực phân biệt cách nhau $${gap}$ đơn vị. Biết $m>0$. Tính $m$.`, a + b,
      `Hiệu hai nghiệm về giá trị tuyệt đối bằng $\\sqrt{\\Delta}$ vì hệ số bậc hai bằng $1$. Do đó $m^2-4\\cdot${product}=${gap}^2$, hay $m^2=${(a + b) ** 2}$. Điều kiện $m>0$ cho $m=${a + b}$. Với giá trị này, $\\Delta=${gap ** 2}>0$ như yêu cầu.`,
      [gap, a * b, -(a + b)]);
  }

  function spheres(r, conserve = false) {
    const k = int(r, 1, 18);
    if (conserve) {
      return numeric('Dùng bảo toàn thể tích để so sánh diện tích mặt cầu',
        `Nấu chảy ba quả cầu kim loại có bán kính $${3 * k}$ cm, $${4 * k}$ cm và $${5 * k}$ cm rồi đúc thành một quả cầu duy nhất, không hao hụt. Tổng diện tích bề mặt giảm $m\\pi$ cm². Tìm $m$.`, 56 * k * k,
        `Bảo toàn thể tích cho $R^3=(${3 * k})^3+(${4 * k})^3+(${5 * k})^3=(${6 * k})^3$, nên bán kính mới là $${6 * k}$ cm. Chênh lệch diện tích là $4\\pi[(${3 * k})^2+(${4 * k})^2+(${5 * k})^2-(${6 * k})^2]=${56 * k * k}\\pi$ cm².`,
        [14 * k * k, 144 * k * k, 200 * k * k]);
    }
    const a = int(r, 3, 12), b = a + int(r, 2, 6), delta = 4 * (b * b - a * a);
    return numeric('So sánh diện tích mặt cầu khi biết chu vi đường tròn lớn',
      `Hai quả cầu có chu vi đường tròn lớn lần lượt là $${2 * a}\\pi$ cm và $${2 * b}\\pi$ cm. Diện tích mặt cầu lớn hơn vượt diện tích mặt cầu nhỏ hơn $m\\pi$ cm². Tìm $m$.`, delta,
      `Từ công thức chu vi $C=2\\pi r$, hai bán kính là $${a}$ cm và $${b}$ cm. Hiệu diện tích hai mặt cầu là $4\\pi(${b}^2-${a}^2)=${delta}\\pi$ cm².`,
      [delta / 4, 4 * (b - a) ** 2, 4 * b * b]);
  }

  function polygons(r, inverse = false) {
    const a = int(r, 4, 13), gap = int(r, 2, 8), b = a + gap;
    if (inverse) {
      const diff = fraction(360 * gap, a * b);
      return numeric('Suy ra số cạnh từ chênh lệch góc trong của hai đa giác đều',
        `Đa giác đều thứ hai có nhiều hơn đa giác đều thứ nhất $${gap}$ cạnh. Góc trong của đa giác thứ hai lớn hơn góc trong của đa giác thứ nhất $${diff}$ độ. Đa giác thứ nhất có bao nhiêu cạnh?`, a,
        `Gọi số cạnh ít hơn là $n$. Góc ngoài của hai đa giác đều lần lượt là $360/n$ và $360/(n+${gap})$ độ. Độ chênh của góc ngoài bằng độ chênh của góc trong theo thứ tự ngược lại. Vì vậy $\\dfrac{360\\cdot${gap}}{n(n+${gap})}=${diff}$. Suy ra $n(n+${gap})=${a * b}$, tương đương $(n-${a})(n+${b})=0$. Chỉ $n=${a}$ là số cạnh phù hợp.`,
        [b, a * b, a + b]);
    }
    const n = pick(r, [5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45]);
    const difference = 180 - 720 / n;
    return numeric('Dùng tổng các góc ngoài để so sánh góc trong và góc ngoài',
      `Ở một đa giác đều $${n}$ cạnh, góc trong lớn hơn góc ngoài kề nó bao nhiêu độ?`, difference,
      `Mỗi góc ngoài bằng $360^\\circ:${n}=${360 / n}^\\circ$. Góc trong kề bù với góc ngoài nên bằng $${180 - 360 / n}^\\circ$. Lấy hai số đo trừ nhau, được $${difference}^\\circ$.`,
      [360 / n, 180 - 360 / n, 180 - 1080 / n]);
  }

  function binomial(r) {
    const n = int(r, 4, 5), j = int(r, 1, n - 2), a = int(r, 2, 10);
    const choose = (k) => {
      let result = 1;
      for (let i = 1; i <= k; i++) result = result * (n - i + 1) / i;
      return result;
    };
    const ratio = fraction(a * (n - j), j + 1), ans = choose(j + 2) * a ** (j + 2);
    return numeric('Tìm tham số của nhị thức từ tỉ số hệ số',
      `Gọi $c_i$ là hệ số của $x^i$ trong khai triển $(1+ax)^${n}$, với $a>0$. Biết $\\dfrac{c_{${j + 1}}}{c_{${j}}}=${ratio}$. Tính $c_{${j + 2}}$.`, ans,
      `Hệ số tổng quát là $c_i=\\binom{${n}}i a^i$. Vì vậy $\\dfrac{c_{${j + 1}}}{c_{${j}}}=\\dfrac{\\binom{${n}}{${j + 1}}}{\\binom{${n}}{${j}}}a=${f(n - j, j + 1)}a$. So với tỉ số đã biết, được $a=${a}$. Hệ số cần tìm là $\\binom{${n}}{${j + 2}}\\cdot${a}^{${j + 2}}=${ans}$.`,
      [a ** (j + 2), choose(j) * a ** j, ans / a]);
  }

  function integerDomain(r) {
    const a = -int(r, 5, 16), b = int(r, 5, 18), u = int(r, a + 1, -1), v = int(r, 1, b - 1);
    const left = 'x+' + Math.abs(a);
    return numeric('Đếm số nguyên thỏa đồng thời nhiều điều kiện xác định',
      `Tập xác định của hàm số $f(x)=\\dfrac{\\sqrt{(${left})(${b}-x)}}{(x+${Math.abs(u)})(x-${v})}+\\dfrac1{\\sqrt{${left}}}$ chứa bao nhiêu số nguyên?`, b - a - 2,
      `Căn ở tử số yêu cầu $(${left})(${b}-x)\\ge0$, tức $${a}\\le x\\le${b}$. Căn ở mẫu số đòi hỏi $${left}>0$, loại đầu mút $${a}$. Mẫu thứ nhất loại hai giá trị $${u},${v}$ nằm trong khoảng còn lại. Đoạn nửa mở $(${a};${b}]$ có $${b - a}$ số nguyên, sau khi loại hai số chỉ còn $${b - a - 2}$ số.`,
      [b - a, b - a - 1, b - a - 3]);
  }

  function intercepts(r) {
    const k = int(r, 2, 7), p = int(r, 2, 8), q = int(r, 2, 9);
    const x = k * p, y = k * q, t = k * p * q * (k + 1) ** 2;
    const a1 = p * (k + 1), a2 = k * a1;
    return numeric('Tìm hai đường thẳng qua một điểm với diện tích chắn trục đã biết',
      `Một đường thẳng đi qua $P(${x};${y})$ và cắt các tia dương của hai trục tọa độ tại $A(a;0)$, $B(0;b)$. Biết tam giác $OAB$ có diện tích $${t / 2}$. Có hai giá trị có thể của $a$. Tính tổng của chúng.`, a1 + a2,
      `Ta có $ab=${t}$ và dạng đoạn chắn $x/a+y/b=1$ cho $\\dfrac{${x}}a+\\dfrac{${y}}b=1$. Thế $b=${t}/a$ rồi nhân với $${t}a$, được $${y}a^2-${t}a+${x * t}=0$. Hai nghiệm $${a1}$ và $${a2}$ đều dương và làm $b$ dương, nên đều phù hợp. Tổng hai nghiệm là $${t}:${y}=${a1 + a2}$.`,
      [a1, a2, a2 - a1]);
  }

  function orthogonalAngle(r, inverse = false) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 5), m = int(r, 2, 11), answer = m * k;
    const base = inverse ? `đáy có diện tích $${a * b * k * k}$ cm² và $AB:AD=${a}:${b}$` : `$AB=${a * k}$ cm và $AD=${b * k}$ cm`;
    const recover = inverse ? `Đặt $AB=${a}t$, $AD=${b}t$ với $t>0$. Từ diện tích đáy, $${a * b}t^2=${a * b * k * k}$ nên $t=${k}$. ` : '';
    return numeric(inverse ? 'Khôi phục kích thước hình hộp từ góc và diện tích đáy' : 'Tính chiều cao bằng góc giữa đường thẳng và mặt đáy',
      `Một hình hộp chữ nhật $ABCD.A'B'C'D'$ có ${base}. Gọi $\\alpha$ là góc giữa $A'C$ và mặt đáy $(ABCD)$. Biết $\\tan\\alpha=${fraction(m, c)}$. Tính $AA'$ theo xentimét.`, answer,
      recover + `Đường chéo đáy $AC=\\sqrt{(${a * k})^2+(${b * k})^2}=${c * k}$ cm. Hình chiếu của $A'C$ lên đáy là $AC$, nên $\\alpha=\\widehat{ACA'}$. Trong tam giác vuông $ACA'$, $AA'=AC\\tan\\alpha=${c * k}\\cdot${fraction(m, c)}=${answer}$ cm.`,
      [c * k, a * k, b * k, m]);
  }

  function eventUnion(r, reverse = false) {
    const a = int(r, 2, 5), d = int(r, 1, 8 - a), b = a + d;
    const union = 10 * (a + b) - a * b;
    if (reverse) {
      return numeric('Khôi phục xác suất của hai biến cố độc lập từ biến cố hợp',
        `Hai biến cố $A$ và $B$ độc lập. Biết $P(A\\cup B)=${union}\\%$ và $P(B)-P(A)=${10 * d}\\%$. Hỏi $P(A)$ bằng bao nhiêu phần trăm?`, 10 * a,
        `Đặt $P(A)=x/10$, khi đó $P(B)=(x+${d})/10$ và $0\\le x\\le${10 - d}$. Do độc lập, $P(A\\cap B)=x(x+${d})/100$. Công thức xác suất biến cố hợp cho $10x+10(x+${d})-x(x+${d})=${union}$, hay $x^2-${20 - d}x+${union - 10 * d}=0$. Hai nghiệm là $${a}$ và $${20 - b}$. Chỉ $x=${a}$ thuộc miền xét, do đó $P(A)=${10 * a}\\%$.`,
        [10 * b, 10 * d, union]);
    }
    return numeric('Phối hợp biến cố hợp và giao để tính xác suất đúng một biến cố',
      `Hai biến cố $A$ và $B$ độc lập với $P(A)=${10 * a}\\%$ và $P(B)=${10 * b}\\%$. Xác suất có đúng một trong hai biến cố xảy ra bằng bao nhiêu phần trăm?`, union - a * b,
      `Xác suất của biến cố giao là $${a * b}\\%$ theo tính độc lập. Xác suất của biến cố hợp là $(${10 * a}+${10 * b}-${a * b})\\%=${union}\\%$. Loại trường hợp cả hai cùng xảy ra khỏi biến cố hợp, ta được $(${union}-${a * b})\\%=${union - a * b}\\%$.`,
      [a * b, union, Math.abs(10 * a - 10 * b)]);
  }

  function groupedData(r, reverse = false) {
    const a = int(r, 5, 14), b = int(r, 6, 15), c = int(r, 5, 12), d = int(r, 2, 9);
    if (reverse) {
      const total = a + b + c + d;
      return numeric('Khôi phục cỡ mẫu từ tần số tương đối và tần số tích lũy',
        `Thời gian đi học của học sinh được xếp vào bốn nhóm $[0;10)$, $[10;20)$, $[20;30)$, $[30;40)$ phút. Có $${a + b}$ học sinh đi dưới $20$ phút, $${a + b + c}$ học sinh đi dưới $30$ phút. Tần số tương đối của nhóm $[20;30)$ là $${fraction(c, total)}$ (viết dưới dạng tỉ lệ). Có bao nhiêu học sinh trong nhóm $[30;40)$?`, d,
        `Nhóm $[20;30)$ có $${a + b + c}-${a + b}=${c}$ học sinh. Gọi cỡ mẫu là $N$, khi đó $${f(c, 'N')}=${fraction(c, total)}$, suy ra $N=${total}$. Học sinh còn lại thuộc nhóm $[30;40)$, có $${total}-${a + b + c}=${d}$ học sinh.`,
        [c, b + d, c + d]);
    }
    return numeric('Đọc các mốc thời gian từ tần số tích lũy',
      `Thời gian đi học được chia thành các nhóm liên tiếp $[0;10)$, $[10;20)$, $[20;30)$, $[30;40)$ phút. Tần số tích lũy của bốn nhóm lần lượt là $${a}$, $${a + b}$, $${a + b + c}$, $${a + b + c + d}$. Có bao nhiêu học sinh đi từ $10$ phút đến dưới $30$ phút?`, b + c,
      `Số học sinh đi dưới $30$ phút là $${a + b + c}$, trong đó có $${a}$ em đi dưới $10$ phút. Hiệu $${a + b + c}-${a}=${b + c}$ là số học sinh đáp ứng hai mốc thời gian.`,
      [a + b + c, b, c]);
  }

  function groupedMean(r) {
    const h = 2 * int(r, 2, 6), m = h * int(r, 3, 6);
    const a = int(r, 3, 12), gap = int(r, 2, 7), b = int(r, 5, 14), total = 2 * a + gap + b;
    const [lo, u, v, hi] = [m - 1.5 * h, m - h / 2, m + h / 2, m + 1.5 * h];
    const mean = fraction(m * total + h * gap, total);
    return numeric('Tìm tần số còn thiếu từ số trung bình ghép nhóm',
      `Một mẫu được ghép vào ba nhóm $[${lo};${u})$, $[${u};${v})$, $[${v};${hi})$. Nhóm giữa có $${b}$ số liệu. Nhóm cuối có nhiều hơn nhóm đầu $${gap}$ số liệu. Số trung bình tính theo giá trị đại diện bằng $${mean}$. Nhóm đầu có bao nhiêu số liệu?`, a,
      `Ba giá trị đại diện là $${m - h},${m},${m + h}$. Đặt tần số nhóm đầu là $x$ thì nhóm cuối là $x+${gap}$. Trừ $${m}$ khỏi mỗi giá trị đại diện, ta có ba giá trị $-${h},0,${h}$. Trung bình của chúng có trọng số là $\\dfrac{-${h}x+${h}(x+${gap})}{2x+${b + gap}}=\\dfrac{${h * gap}}{2x+${b + gap}}$. Mặt khác trung bình này bằng $${mean}-${m}=${fraction(h * gap, total)}$. Vì vậy $2x+${b + gap}=${total}$, nên $x=${a}$.`,
      [a + gap, total, total - a]);
  }

  function extremaParameter(r) {
    const s = int(r, 1, 5), a = s + int(r, 2, 7), b = s + int(r, 2, 8), h = Math.min(a, b);
    const k = int(r, 1, 15), answer = h * h - s * s - 1;
    return numeric('Đếm tham số để cả hai cực trị thoả điều kiện hoành độ',
      `Có bao nhiêu giá trị nguyên của $m$ để hàm số $y=x^3-3mx+${k}$ có hai điểm cực trị với hoành độ thuộc khoảng $(-${a};${b})$ và mỗi hoành độ có giá trị tuyệt đối lớn hơn $${s}$?`, answer,
      `Ta có $y'=3(x^2-m)$. Hai điểm cực trị tồn tại khi $m>0$, vì đạo hàm đổi dấu tại cả hai nghiệm $-\\sqrt m$ và $\\sqrt m$. Điều kiện đã cho dẫn tới $${s}<\\sqrt m<\\min(${a},${b})=${h}$, hay $${s * s}<m<${h * h}$. Có $${h * h}-${s * s}-1=${answer}$ số nguyên trong khoảng này.`,
      [answer + 1, answer + 2, Math.max(a, b) ** 2 - s * s]);
  }

  function planeThroughLine(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9), c = int(r, 1, 8), d = int(r, 1, 8), e = int(r, 1, 7);
    const w = b * c - a * d;
    return numeric('Xác định mặt phẳng qua giao tuyến và vuông góc với mặt phẳng cho trước',
      `Trong $Oxyz$, giao tuyến của hai mặt phẳng $x+${a}z+${c}=0$ và $y+${b}z+${d}=0$ nằm trong mặt phẳng $(R)$ có phương trình $${b}x+vy+tz+w=0$. Biết $(R)$ vuông góc với mặt phẳng $z=${e}$. Tìm $v+w$.`, w - a,
      `Mặt phẳng $z=${e}$ có pháp tuyến $(0;0;1)$, nên tính vuông góc cho $t=0$. Giao tuyến có một điểm $(-${c};-${d};0)$ và vectơ chỉ phương $(-${a};-${b};1)$ do ta chọn $z$ làm tham số. Tích vô hướng với pháp tuyến $(${b};v;0)$ cho $-${a * b}-${b}v=0$, tức $v=-${a}$. Thế điểm trên vào phương trình $(R)$, được $w=${b * c}-${a * d}=${w}$. Do đó $v+w=${w - a}$.`,
      [w, w + a, a - w]);
  }

  function minimalVector(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), k = int(r, 1, 9), s = a * a + b * b;
    const answer = (s + 1) * k * k;
    return numeric('Tìm độ dài nhỏ nhất của vectơ có tọa độ cố định và điều kiện vuông góc',
      `Trong $Oxyz$, cho $\\vec u=(x;y;${k})$ và $\\vec v=(${a};${b};${s})$. Biết $\\vec u\\perp\\vec v$. Giá trị nhỏ nhất của $|\\vec u|^2$ bằng bao nhiêu?`, answer,
      `Từ tích vô hướng bằng $0$, ta có $${a}x+${b}y=-${s * k}$. Theo bất đẳng thức Cauchy–Schwarz, $(${a}x+${b}y)^2\\le ${s}(x^2+y^2)$, nên $x^2+y^2\\ge ${s * k * k}$. Dấu bằng đạt tại $x=-${a * k},y=-${b * k}$, thỏa điều kiện vuông góc. Cộng bình phương tọa độ thứ ba, ta được giá trị nhỏ nhất $${s * k * k}+${k * k}=${answer}$.`,
      [s * k * k, s * k, answer + k * k]);
  }

  function boxVectors(r) {
    const a = int(r, 2, 9), b = int(r, 2, 8), p = int(r, 2, 5), q = int(r, 2, 6);
    const answer = p * a * a + q * b * b;
    return numeric('Dùng tích vô hướng giữa hai tổng vectơ để tìm chiều cao hình hộp',
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${a}$ cm, $AD=${b}$ cm. Hai vectơ $\\overrightarrow{AC'}$ và $${p}\\overrightarrow{AB}+${q}\\overrightarrow{AD}-\\overrightarrow{AA'}$ vuông góc. Tính $(AA')^2$ theo cm².`, answer,
      `Quy tắc hình hộp cho $\\overrightarrow{AC'}=\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}$. Ba vectơ cạnh xuất phát từ $A$ đôi một vuông góc, nên các tích vô hướng chéo bằng $0$. Tích vô hướng đã cho rút gọn thành $${p}(AB)^2+${q}(AD)^2-(AA')^2=0$. Vậy $(AA')^2=${p}\\cdot${a}^2+${q}\\cdot${b}^2=${answer}$.`,
      [a * a + b * b, (p * a) ** 2 + (q * b) ** 2, p * a + q * b]);
  }

  function planeAngleRange(r) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 6), d = int(r, 2, 9), e = int(r, 1, 15);
    return numeric('Đếm tham số từ điều kiện góc giữa hai mặt phẳng',
      `Gọi $\\varphi$ là góc giữa mặt phẳng $mx+${b * k}y+${d}z+${e}=0$ và mặt phẳng $(Oxy)$. Có bao nhiêu giá trị nguyên của $m$ sao cho $${f(b * k, d)}<\\tan\\varphi\\le${f(c * k, d)}$?`, 2 * a * k,
      `Hai pháp tuyến là $(m;${b * k};${d})$ và $(0;0;1)$. Vì vậy $\\cos\\varphi=\\dfrac{${d}}{\\sqrt{m^2+${(b * k) ** 2}+${d * d}}}$, nên $\\tan\\varphi=\\dfrac{\\sqrt{m^2+${(b * k) ** 2}}}{${d}}$. Cận dưới loại $m=0$, còn cận trên cho $m^2\\le${(c * k) ** 2}-${(b * k) ** 2}=${(a * k) ** 2}$. Có $${a * k}$ số nguyên dương và cũng có $${a * k}$ số nguyên âm thỏa mãn, tổng cộng $${2 * a * k}$ số.`,
      [a * k, 2 * a * k + 1, 2 * a * k - 2]);
  }

  return {
    'g6/g6-add-subtract-fractions': { VD: addFractions, VDC: (r) => addFractions(r, true) },
    'g6/g6-multiply-divide-fractions': { VD: multiplyFractions, VDC: (r) => multiplyFractions(r, true) },
    'g6/lowest-common-multiple': { VDC: offsetSignals },
    'g7/angle-pairs-bisectors': { VD: splitAngle, VDC: (r) => splitAngle(r, true) },
    'g7/g7-add-subtract-polynomials': { VD: polynomialCancellation, VDC: (r) => polynomialCancellation(r, true) },
    'g7/direct-proportion': { VDC: combinedWork },
    'g8/squares-identities': { VD: identities, VDC: (r) => identities(r, true) },
    'g8/add-subtract-algebraic-fractions': { VD: algebraicFractions, VDC: (r) => algebraicFractions(r, true) },
    'g8/similar-triangles': { VD: shadows, VDC: (r) => shadows(r, true) },
    'g9/quadratic-equations': { VD: rootGap, VDC: (r) => rootGap(r, true) },
    'g9/spheres': { VD: spheres, VDC: (r) => spheres(r, true) },
    'g9/regular-polygons': { VD: polygons, VDC: (r) => polygons(r, true) },
    'g10/binomial-theorem': { VDC: binomial },
    'g10/functions': { VDC: integerDomain },
    'g10/equation-of-a-line': { VDC: intercepts },
    'g11/orthogonal-projection-angle': { VD: orthogonalAngle, VDC: (r) => orthogonalAngle(r, true) },
    'g11/union-intersection-events': { VD: eventUnion, VDC: (r) => eventUnion(r, true) },
    'g11/grouped-data': { VD: groupedData, VDC: (r) => groupedData(r, true) },
    'g11/grouped-central-tendency': { VDC: groupedMean },
    'g12/monotonicity-extrema': { VDC: extremaParameter },
    'g12/plane-equation': { VDC: planeThroughLine },
    'g12/vector-coordinate-operations': { VDC: minimalVector },
    'g12/vectors-in-space': { VDC: boxVectors },
    'g12/angle-formulas-space': { VDC: planeAngleRange }
  };
};
