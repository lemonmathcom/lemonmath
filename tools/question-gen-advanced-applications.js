'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function vectorDisplacements(r) {
    const p = int(r, 2, 9), q = int(r, 3, 10), cycles = int(r, 2, 7), left = int(r, 2, 6);
    return numeric('Rút gọn một tổng hiệu vectơ để nhận biết hai vị trí trùng nhau',
      `Hai người xuất phát từ cùng điểm $O$. Gọi $\\vec u,\\vec v$ là hai vectơ khác vectơ-không và không cùng phương. Người thứ nhất đi $${cycles}$ chặng có độ dời mỗi chặng $\\vec u+${p}\\vec v$, rồi $${left}$ chặng có độ dời mỗi chặng $\\vec u-${q}\\vec v$. Người thứ hai đi $m$ chặng có độ dời mỗi chặng $\\vec u$, rồi dời thêm một đoạn có vectơ độ dời $n\\vec v$. Họ đến cùng một điểm. Tính $m+n$.`,
      cycles + left + p * cycles - q * left,
      `Cộng độ dời của người thứ nhất, ta được $(${cycles}+${left})\\vec u+(${p}\\cdot${cycles}-${q}\\cdot${left})\\vec v$. Độ dời của người thứ hai là $m\\vec u+n\\vec v$. Vì hai vectơ cơ sở không cùng phương, biểu diễn này có các hệ số duy nhất. Do đó $m=${cycles + left}$, $n=${p * cycles - q * left}$ và $m+n=${cycles + left + p * cycles - q * left}$.`,
      [cycles + left, p * cycles - q * left, cycles + left + p * cycles + q * left]);
  }

  function ellipseFoci(r) {
    const a = int(r, 8, 19), c = int(r, 3, a - 2), delta = int(r, 1, c - 1);
    return numeric('Tìm tích khoảng cách đến hai tiêu điểm từ một điều kiện vị trí',
      `Elip có trục lớn dài $${2 * a}$ và hai tiêu điểm $F_1(-${c};0)$, $F_2(${c};0)$. Điểm $M$ trên elip có $MF_1-MF_2=${2 * delta}$. Tính $MF_1\\cdot MF_2$.`,
      a * a - delta * delta,
      `Theo tính chất của elip, $MF_1+MF_2=${2 * a}$. Cộng và trừ đẳng thức hiệu đã cho với đẳng thức tổng, được $MF_1=${a + delta}$ và $MF_2=${a - delta}$. Hai khoảng cách phù hợp vì hiệu $${2 * delta}$ nhỏ hơn khoảng cách giữa hai tiêu điểm $${2 * c}$. Tích là $${(a + delta) * (a - delta)}$.`,
      [a * a, a * a + delta * delta, 2 * a * delta]);
  }

  function logarithmDomain(r) {
    const peak = int(r, 3, 8), lo = int(r, 1, 5), hi = lo + int(r, 1, 6), base = int(r, 2, 4);
    const scale = base ** peak;
    return numeric('Đếm điểm nguyên thỏa điều kiện của hàm lôgarit cơ số nhỏ hơn một',
      `Cho $f(x)=\\log_{\\frac{1}{${base}}}(x-${lo})$. Có bao nhiêu số nguyên $x$ lớn hơn $${hi}$ sao cho $f(x)\\ge -${peak}$?`,
      scale + lo - hi,
      `Điều kiện xác định là $x\\gt${lo}$, đã được đảm bảo bởi $x\\gt${hi}$. Hàm lôgarit cơ số $\\frac{1}{${base}}$ nghịch biến, nên $f(x)\\ge-${peak}$ tương đương $x-${lo}\\le(\\frac{1}{${base}})^{-${peak}}=${scale}$. Vậy các số nguyên được tính chạy từ $${hi + 1}$ đến $${lo + scale}$, có $${scale + lo - hi}$ số.`,
      [scale, scale + lo - hi + 1, scale + lo - hi - 1]);
  }

  function reconstructUnion(r) {
    const a = 5 * int(r, 6, 12), b = 5 * int(r, 5, 11), shared = 5 * int(r, 3, 4);
    const union = a + b - shared, exactlyOne = a + b - 2 * shared;
    return numeric('Tìm xác suất của nhóm chỉ thuộc một biến cố từ hai số liệu tổng hợp',
      `Chọn ngẫu nhiên một học sinh trong một khối. Xác suất học sinh tham gia ít nhất một trong hai câu lạc bộ A và B là $${union}\\%$, còn xác suất tham gia đúng một trong hai câu lạc bộ là $${exactlyOne}\\%$. Xác suất học sinh đã chọn tham gia câu lạc bộ A là $${a}\\%$. Xác suất học sinh chỉ tham gia B bằng bao nhiêu phần trăm?`,
      b - shared,
      `Biến cố tham gia ít nhất một câu lạc bộ chia thành hai trường hợp tách biệt, tham gia đúng một và tham gia cả hai. Vậy xác suất phần giao là $${union}\\%-${exactlyOne}\\%=${shared}\\%$. Theo công thức cộng, xác suất tham gia B là $${union}\\%-${a}\\%+${shared}\\%=${b}\\%$. Trừ phần giao, xác suất chỉ tham gia B là $${b}\\%-${shared}\\%=${b - shared}\\%$.`,
      [b, exactlyOne, a - shared]);
  }

  function parallelSections(r) {
    const a = int(r, 5, 10), b = int(r, 2, 4), k = int(r, 2, 6), m = int(r, 2, 7);
    return numeric('Xác định hướng giao tuyến rồi tính đoạn thẳng bằng tỉ số',
      `Cho tứ diện $SABC$. Điểm $M$ thuộc cạnh $SA$ và $N$ thuộc cạnh $SB$, với $SM=${b * k}$ cm, $SA=${a * k}$ cm và $SN:SB=SM:SA$. Mặt phẳng $(CMN)$ cắt mặt phẳng $(ABC)$ theo đường thẳng $d$. Lấy điểm $P$ trên $SA$ sao cho $SP=${b}$ cm. Trong mặt phẳng $(SAB)$, đường thẳng qua $P$ song song với $d$ cắt $SB$ tại $Q$. Biết $AB=${a * k * m}$ cm. Tính $PQ$ theo xentimét.`,
      b * m,
      `Do $SN:SB=SM:SA$, định lí Thalès đảo cho $MN\\parallel AB$. Mặt phẳng $(CMN)$ chứa $MN$ và mặt phẳng $(ABC)$ chứa $AB$. Hai mặt phẳng cắt nhau qua $C$, nên giao tuyến $d$ song song với $MN$ và $AB$. Vì $PQ\\parallel d$, ta có $PQ\\parallel AB$. Trong tam giác $SAB$, $PQ:AB=SP:SA=${f(b, a * k)}$. Suy ra $PQ=${a * k * m}\\cdot${f(b, a * k)}=${b * m}$ cm.`,
      [b * k * m, a * m, b + m]);
  }

  function cosineModel(r) {
    const low = int(r, 4, 15), amplitude = int(r, 2, 8), omega = int(r, 2, 9), cycles = int(r, 2, 7);
    const high = low + 2 * amplitude;
    return numeric('Khôi phục mô hình tuần hoàn rồi đếm lần đạt cực đại',
      `Độ cao của một điểm trên vòng quay được mô hình bởi $h(t)=a+b\\cos(${omega} t)$, với $b>0$ và $t$ tính bằng giây. Độ cao nhỏ nhất và lớn nhất lần lượt là $${low}$ m và $${high}$ m. Trong khoảng thời gian gồm tất cả các thời điểm từ $t=0$ đến $t=${f((2 * cycles + 1) + '\\pi', omega)}$, kể cả hai đầu, tính tổng của $a$, $b$ và số lần độ cao đạt giá trị lớn nhất.`,
      high + cycles + 1,
      `Hai giá trị biên là $a-b=${low}$ và $a+b=${high}$. Cực đại xảy ra khi $\\cos(${omega}t)=1$, tức $t=${f('2k\\pi', omega)}$ với $k$ nguyên. Trong khoảng đã cho có $k=0,1,\\ldots,${cycles}$, tương ứng $${cycles + 1}$ lần. Tổng cần tìm là $(a+b)+${cycles + 1}=${high + cycles + 1}$.`,
      [high + cycles, low + cycles + 1, high + 2 * cycles]);
  }

  function sequenceTerms(r) {
    const shift = int(r, 2, 8), step = int(r, 2, 6), first = int(r, 5, 12);
    return numeric('Xác định các chỉ số có số hạng dương trong một dãy',
      `Dãy số $(u_n)$ có $u_n=${step}n(${first}-n)+${step * shift}n$. Có bao nhiêu chỉ số nguyên dương $n$ sao cho $u_n>0$ và $n$ chia hết cho $${shift}$?`,
      Math.floor((first + shift - 1) / shift),
      `Đặt $${step}n$ làm thừa số chung, ta có $u_n=${step}n(${first + shift}-n)$. Vì $n$ nguyên dương, $u_n>0$ khi $n\\lt${first + shift}$. Các bội dương của $${shift}$ từ $1$ đến $${first + shift - 1}$ có $${Math.floor((first + shift - 1) / shift)}$ số.`,
      [first + shift - 1, Math.floor((first + shift) / shift) + 1, first - 1]);
  }

  function stationarySymmetry(r) {
    const k = int(r, 2, 7), h = int(r, 3, 9), d = int(r, 4, 14), b = int(r, 2, 6);
    return numeric('Dùng hai hoành độ cực trị để khôi phục giá trị tham số của hàm bậc ba',
      `Đồ thị $y=(x-${h})^3-m(x-${h})+${d}$ có hai điểm cực trị có hoành độ cách nhau $${2 * k}$. Tính giá trị hàm số tại hoành độ $x=${h + b}$.`,
      b ** 3 - 3 * k * k * b + d,
      `Đạo hàm là $3(x-${h})^2-m$. Có hai hoành độ cực trị nên $m>0$ và hai nghiệm đạo hàm là $${h}\\pm\\sqrt{m/3}$. Khoảng cách đã biết bằng $2\\sqrt{m/3}=${2 * k}$, suy ra $m=${3 * k * k}$. Thay $x=${h + b}$, ta được $${b}^3-${3 * k * k}\\cdot${b}+${d}=${b ** 3 - 3 * k * k * b + d}$.`,
      [b ** 3 - k * k * b + d, b ** 3 + 3 * k * k * b + d, b ** 3 + d]);
  }

  function logsProgression(r) {
    const base = int(r, 2, 6), step = int(r, 2, 5), m = int(r, 2, 6), n = int(r, 5, 12);
    const last = m + (n - 1) * step, sum = n * (m + last) / 2;
    return numeric('Dùng cấp số cộng của các lôgarit để tính lôgarit của một tích',
      `Một cấp số nhân dương có $u_1=${base}^{${m}}$ và công bội $q=${base}^{${step}}$. Tính $\\log_{${base}}(u_1u_2\\cdots u_{${n}})$.`,
      sum,
      `Các lôgarit $\\log_{${base}}u_i$ tạo thành cấp số cộng với số hạng đầu $${m}$ và công sai $${step}$ vì $u_{i+1}=u_iq$. Số hạng thứ $${n}$ là $${m}+(${n}-1)\\cdot${step}=${last}$. Lôgarit của tích bằng tổng các lôgarit, tức $${f(n + '(' + m + '+' + last + ')', 2)}=${sum}$.`,
      [last, n * last, sum + step]);
  }

  function biasedSample(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), p = int(r, 2, 5), q = int(r, 1, 3);
    const first = a * p, second = b * q;
    const { n, d } = Q(second, first + second);
    return numeric('Kết hợp tỉ lệ trong hai nhóm rồi cập nhật xác suất khi biết kết quả',
      `Một đoàn khảo sát có $${10 * a}$ người nhóm A và $${10 * b}$ người nhóm B. Trong nhóm A có $${10 * p}\\%$ người đi xe buýt, còn trong nhóm B có $${10 * q}\\%$. Chọn ngẫu nhiên một người trong đoàn và biết rằng người đó đi xe buýt. Viết xác suất người được chọn thuộc nhóm B dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n + d,
      `Số người đi xe buýt của A là $${10 * a}\\cdot${10 * p}\\%=${first}$, của B là $${10 * b}\\cdot${10 * q}\\%=${second}$. Với điều kiện đã biết, có $${first + second}$ người có thể được chọn, trong đó $${second}$ người thuộc B. Xác suất là $${f(second, first + second)}=${f(n, d)}$. Vậy $m+n=${n + d}$.`,
      [first + second, second + first + second, a + b]);
  }

  return {
    'g10/vector-sum-difference': { VDC: vectorDisplacements },
    'g10/conic-sections': { VDC: ellipseFoci },
    'g11/exp-log-functions': { VDC: logarithmDomain },
    'g11/addition-rule': { VDC: reconstructUnion },
    'g11/parallel-lines-space': { VDC: parallelSections },
    'g11/trig-function-graphs': { VDC: cosineModel },
    'g11/sequences-intro': { VDC: sequenceTerms },
    'g12/review-functions-derivatives': { VDC: stationarySymmetry },
    'g12/review-trig-exp-log-sequences': { VDC: logsProgression },
    'g12/review-statistics-probability': { VDC: biasedSample }
  };
};
