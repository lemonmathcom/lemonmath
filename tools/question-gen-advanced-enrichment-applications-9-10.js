'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function practiceScoring(r, hard = false) {
    const full = int(r, 4, 12), half = int(r, 2, 6), count = full + 3 * half;
    if (hard) {
      const score = 2 * full + 2 * half;
      return numeric('Suy số bài trọn điểm từ cách phân bố điểm của đề luyện',
        `Một đề luyện có $${count}$ bài ngắn. Mỗi bài được chấm $0$, $1$ hoặc $2$ điểm. Số bài được $1$ điểm gấp đôi số bài được $0$ điểm và tổng điểm là $${score}$. Có bao nhiêu bài được trọn $2$ điểm?`,
        full,
        `Gọi $x$ là số bài $0$ điểm, khi đó có $2x$ bài $1$ điểm và $${count}-3x$ bài $2$ điểm. Từ $2x+2(${count}-3x)=${score}$ suy ra $x=${half}$. Số bài trọn điểm bằng $${count}-3\\cdot ${half}=${full}$.`,
        [half, 2 * half, count - half]);
    }
    const upgrades = int(r, 2, 5), partial = upgrades + half;
    return numeric('Tính số bài cần hoàn thiện để đạt mức điểm luyện tập',
      `Trong một đề luyện, mỗi bài trọn vẹn được $2$ điểm, mỗi bài làm đúng một phần được $1$ điểm. Mai đã có $${full}$ bài trọn vẹn và $${partial}$ bài đúng một phần, các bài còn lại được $0$ điểm. Nếu chỉ hoàn thiện các bài đúng một phần, Mai cần hoàn thiện ít nhất bao nhiêu bài để đạt $${2*full+partial+upgrades}$ điểm?`,
      upgrades,
      `Điểm hiện tại là $2\\cdot ${full}+${partial}=${2*full+partial}$. Mỗi bài hoàn thiện thêm đúng $1$ điểm, do đó cần $${2*full+partial+upgrades}-${2*full+partial}=${upgrades}$ bài.`,
      [partial, upgrades + 1, full + upgrades]);
  }

  function parabolaChord(r, hard = false) {
    const a = pick(r, [-4,-3,-2,2,3,4]), u = int(r, 1, 4), v = u + int(r, 2, 6);
    if (hard) {
      const coefficient = a * (u + v), w = v + int(r, 1, 4);
      const intercept = -a * u * v;
      const line = intercept < 0 ? `${coefficient}x${intercept}` : `${coefficient}x+${intercept}`;
      return numeric('Dùng hệ số góc dây cung để khôi phục hệ số của parabol',
        `Đường thẳng $y=${line}$ cắt parabol $y=ax^2$ tại hai điểm có hoành độ $${u}$ và $${v}$. Tính tung độ của điểm trên parabol có hoành độ $${w}$.`,
        a * w * w,
        `Tính độ dốc giữa hai giao điểm trên parabol: $${f('a('+v+'^2-'+u+'^2)',v-u)}=a(${v}+${u})$. Độ dốc đó cũng bằng $${coefficient}$ theo phương trình đường thẳng. Vậy $a=${a}$ và tung độ cần tìm là $a\\cdot ${w}^2=${a*w*w}$.`,
        [a * w, coefficient * w, a * u * v]);
    }
    const scale = int(r, 2, 4);
    return numeric('Dùng hệ số tỉ lệ của hoành độ để tính mức thay đổi tung độ',
      `Parabol $y=ax^2$ đi qua điểm $P(${u};${a*u*u})$. Điểm $Q$ trên parabol có hoành độ $-${scale*u}$. Tung độ của $Q$ trừ tung độ của $P$ bằng bao nhiêu?`,
      a * u * u * (scale * scale - 1),
      `Bình phương hoành độ của $Q$ gấp $${scale*scale}$ lần bình phương hoành độ của $P$. Do đó, tung độ của $Q$ là $${scale*scale}$ lần tung độ của $P$, và hiệu cần tìm bằng $(${scale*scale}-1)\\cdot (${a*u*u})=${a*u*u*(scale*scale-1)}$.`,
      [a * u * u * scale * scale, -a * u * u * (scale * scale - 1), a * u * u * (scale - 1)]);
  }

  function annularSector(r) {
    const inner = 6 * int(r, 1, 7), gap = 6 * int(r, 1, 5), outer = inner + gap;
    const angle = pick(r, [45, 60, 90, 120]), length = angle * (inner + outer) / 180;
    const lengthRatio = Q(angle * (inner + outer), 180);
    const lengthMath = lengthRatio.d === 1 ? String(length) : f(lengthRatio.n, lengthRatio.d);
    const area = (outer * outer - inner * inner) * angle / 360;
    const {n, d} = Q((outer * outer - inner * inner) * angle,360);
    return numeric('Tính diện tích hình quạt vành khăn từ hai độ dài cung và bề rộng',
      `Một hình quạt vành khăn được tạo bằng cách bỏ hình quạt nhỏ khỏi hình quạt lớn cùng tâm, cùng góc ở tâm $${angle}^\\circ$. Hai bán kính chênh nhau $${gap}$ cm. Tổng độ dài hai cung tròn là $${lengthMath}\\pi$ cm. Diện tích bằng $k\\pi$ cm². Tính $k$.`,
      area,
      `Tổng độ dài cung là $${f(angle,180)}(R+r)\\pi$, nên $R+r=${inner+outer}$. Đã có $R-r=${gap}$. Diện tích phần vành khăn là $${f(angle,360)}(R^2-r^2)\\pi=${f(angle,360)}\\cdot ${gap}\\cdot ${inner+outer}\\pi$. Vậy $k=${d === 1 ? n : f(n,d)}$.`,
      [2 * area, (outer * outer - inner * inner), gap * length]);
  }

  function correctedFrequencies(r) {
    const removed = 10 * int(r, 2, 9), after = pick(r, [10,20,30]);
    const increase = pick(r, [5,10,15]), before = after + increase;
      const removedCount = removed * increase;
    const count = removed * (100 - after);
    const excluded = removedCount, total = count;
    const wanted = total * before / 100;
    return numeric('Dùng tần số tương đối trước và sau khi huỷ một nhóm phiếu',
      `Trong bảng khảo sát, phương án A chiếm $${before}\\%$ tổng số phiếu. Sau khi loại $${excluded}$ phiếu không hợp lệ đều chọn A, phương án A còn chiếm $${after}\\%$ số phiếu hợp lệ. Ban đầu có bao nhiêu phiếu chọn A?`,
      wanted,
      `Gọi $N$ là tổng số phiếu ban đầu. Ta có $${f(before,100)}N-${excluded}=${f(after,100)}(N-${excluded})$. Nhân với $100$ rồi chuyển vế được $${increase}N=${100-after}\\cdot ${excluded}$, suy ra $N=${total}$. Số phiếu A ban đầu là $${f(before,100)}\\cdot ${total}=${wanted}$.`,
      [total, wanted - excluded, total - excluded]);
  }

  function quadraticBand(r) {
    const center = int(r, 2, 9), width = int(r, 4, 8), offset = int(r, 1, width - 2);
    const a = int(r, 2, 6);
    return numeric('Dùng hai nghiệm và giá trị đỉnh để đếm vị trí vượt một ngưỡng',
      `Hàm số bậc hai $f$ có hai nghiệm $${center-width}$ và $${center+width}$, và có giá trị lớn nhất $${a*width*width}$. Có bao nhiêu số nguyên $x$ để $f(x)\\ge ${a*(width*width-offset*offset)}$?`,
      2 * offset + 1,
      `Trục đối xứng có hoành độ $${center}$. Vì $f(${center})=${a*width*width}$ và $f(${center+width})=0$, viết được $f(x)=${a*width*width}-${a}(x-${center})^2$. Điều kiện tương đương $(x-${center})^2\\le ${offset*offset}$, tức $${center-offset}\\le x\\le ${center+offset}$. Vậy có $2\\cdot ${offset}+1=${2*offset+1}$ số nguyên.`,
      [2 * offset, 2 * width + 1, offset + 1]);
  }

  function errorBounds(r, hard = false) {
    const k = int(r, 3, 17), p = int(r, 2, 8);
    if (hard) {
      const parcel = int(r, 20, 45), empty = int(r, 10, 32);
      const remainder = int(r, 1, parcel + p - 1);
      const cap = empty + k + k * (parcel + p) + remainder;
      return numeric('Lập số kiện tối đa trong giới hạn khối lượng dù phép cân có sai số',
        `Hộp rỗng cân được $${empty}$ g, sai số tuyệt đối không quá $${k}$ g. Mỗi kiện hàng cân được $${parcel}$ g, sai số tuyệt đối không quá $${p}$ g. Sau khi đặt các kiện vào hộp, muốn chắc chắn khối lượng cả hộp không vượt $${cap}$ g. Có thể đặt nhiều nhất bao nhiêu kiện?`,
        k,
        `Khối lượng lớn nhất có thể của hộp là $${empty+k}$ g, của mỗi kiện là $${parcel+p}$ g. Nếu có $x$ kiện, điều kiện bảo đảm là $${empty+k}+${parcel+p}x\\le ${cap}$. Phần còn lại sau khi trừ khối lượng hộp bằng $${k*(parcel+p)+remainder}=${k}\\cdot ${parcel+p}+${remainder}$ g, trong đó $${remainder}\\lt ${parcel+p}$. Vậy tối đa $${k}$ kiện.`,
        [k - 1, k + 1, Math.floor((cap - empty) / parcel)]);
    }
    const estimate = (100 + p) * k, bound = p * k;
    return numeric('Tìm cận trên của sai số tương đối từ cận dưới của giá trị đúng',
      `Một phép đo cho giá trị gần đúng $${estimate}$ m với sai số tuyệt đối không quá $${bound}$ m. Tính giá trị lớn nhất có thể của sai số tương đối theo phần trăm, dùng công thức lấy sai số tuyệt đối chia cho giá trị đúng.`,
      p,
      `Giá trị đúng nhỏ nhất là $${estimate}-${bound}=${100*k}$ m. Chia cận sai số tuyệt đối cho giá trị đúng nhỏ nhất được $${f(bound,100*k)}=${p}\\%$. Cận này đạt được khi giá trị đúng bằng $${100*k}$ m.`,
      [bound, p + 1, 100 - p]);
  }

  function sineLawSquares(r) {
    const radius = int(r, 4, 15), angle = pick(r, [60,90,120]);
    const bFactor = angle === 90 ? 4 : 3;
    const cFactor = angle === 60 ? 4 : angle === 90 ? 3 : 1;
    const gap = (bFactor - 1) * radius * radius;
    return numeric('Khôi phục tổng bình phương các cạnh bằng định lí sin',
      `Tam giác $ABC$ có $\\widehat A=30^\\circ$, $\\widehat B=${angle}^\\circ$ và $AC^2-BC^2=${gap}$ cm². Tính $AB^2+AC^2+BC^2$ theo cm².`,
      (1 + bFactor + cFactor) * radius * radius,
      `Gọi $R$ là bán kính đường tròn ngoại tiếp. Theo định lí sin, $BC^2=4R^2\\sin^2 30^\\circ=R^2$, $AC^2=${bFactor}R^2$. Hiệu đã cho bằng $${bFactor-1}R^2$, nên $R^2=${radius*radius}$. Góc $C=${150-angle}^\\circ$ cho $AB^2=${cFactor}R^2$. Tổng là $${1+bFactor+cFactor}R^2=${(1+bFactor+cFactor)*radius*radius}$ cm².`,
      [(bFactor + cFactor) * radius * radius, gap, (1 + bFactor) * radius * radius]);
  }

  function binomialCombined(r) {
    const n = int(r, 4, 8), k = int(r, 1, n - 2), a = int(r, 2, 5), b = int(r, 2, 7);
    const exp = 2 * n - 3 * k;
    let choose = 1;
    for (let j = 0; j < k; j++) choose = choose * (n - j) / (j + 1);
    const next = choose * (n - k) / (k + 1);
    const regular = choose * a ** k * b, shifted = next * a ** (k + 1);
    return numeric('Ghép hai số hạng có cùng số mũ trong tích với khai triển nhị thức',
      `Với $x\\ne0$, khai triển $(x^2+${f(a,'x')})^{${n}}(x^3+${b})$ thành tổng các lũy thừa của $x$. Hệ số của $${exp === 0 ? 'x^0' : 'x^{'+exp+'}'}$ bằng bao nhiêu?`,
      regular + shifted,
      `Chọn $j$ thừa số $${f(a,'x')}$ trong nhị thức thì số mũ của $x$ là $2\\cdot ${n}-3j$. Để được số mũ $${exp}$ sau khi nhân với $${b}$, cần $j=${k}$; sau khi nhân với $x^3$, cần $j=${k+1}$. Cộng các hệ số $${b}\\binom{${n}}{${k}}${a}^{${k}}+\\binom{${n}}{${k+1}}${a}^{${k+1}}=${regular}+${shifted}=${regular+shifted}$.`,
      [regular, shifted, (choose + next) * a ** k]);
  }

  return {
    'g9/entrance-exam-overview': { VD: practiceScoring, VDC: (r) => practiceScoring(r, true) },
    'g9/function-y-equals-ax2': { VD: parabolaChord, VDC: (r) => parabolaChord(r, true) },
    'g9/arc-length-sector-area': { VDC: annularSector },
    'g9/relative-frequency-tables': { VDC: correctedFrequencies },
    'g10/quadratic-function': { VDC: quadraticBand },
    'g10/approximations-errors': { VD: errorBounds, VDC: (r) => errorBounds(r, true) },
    'g10/triangle-relations': { VDC: sineLawSquares },
    'g10/binomial-theorem': { VDC: binomialCombined }
  };
};
