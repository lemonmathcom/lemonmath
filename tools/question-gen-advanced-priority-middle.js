'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function commonDivisor(r) {
    const part = int(r, 2, 13), divisor = int(r, 6, 29);
    const answer = (2 * part + 1) * divisor;
    return numeric('Khôi phục hai số từ tỉ số và ước chung lớn nhất',
      `Hai số nguyên dương $A$ và $B$ có tỉ số $A:B=${part}:${part + 1}$. Ước chung lớn nhất của $A$ và $B-A$ bằng $${divisor}$. Tính $A+B$.`,
      answer,
      `Hai số $${part}$ và $${part + 1}$ nguyên tố cùng nhau, nên viết được $A=${part}k$, $B=${part + 1}k$ với $k$ nguyên dương. Khi đó $B-A=k$ và $A$ là bội của $k$. Vậy ước chung lớn nhất là $k=${divisor}$, suy ra $A+B=${answer}$.`,
      [part * divisor, (part + 1) * divisor, 2 * part * divisor]);
  }

  function fractionBook(r, reverse = false) {
    const denominator = int(r, 5, 11), first = int(r, 1, denominator - 3);
    const second = int(r, 1, denominator - first - 1);
    const scale = int(r, 3, 11), initial = scale * denominator;
    if (reverse) {
      return numeric('Tìm số trang của cuốn sách từ hai phần đã đọc',
        `Ngày thứ nhất Mai đọc $${f(first, denominator)}$ cuốn sách. Ngày thứ hai Mai đọc thêm $${f(second, denominator)}$ của cả cuốn. Sau hai ngày Mai đã đọc $${(first + second) * scale}$ trang. Cuốn sách có bao nhiêu trang?`,
        initial,
        `Hai ngày Mai đọc $${f(first, denominator)}+${f(second, denominator)}=${f(first + second, denominator)}$ cuốn. Vậy $${f(1, denominator)}$ của cuốn sách là $${(first + second) * scale}:(${first}+${second})=${scale}$ trang, và cả cuốn có $${initial}$ trang.`,
        [scale * (denominator - first - second), scale * (denominator + first + second), scale * (denominator + 1)]);
    }
    return numeric('Tìm phần chưa đọc sau hai lần đọc theo phân số',
      `Ngày thứ nhất Mai đọc $${f(first, denominator)}$ một cuốn sách. Ngày thứ hai Mai đọc thêm $${f(second, denominator)}$ của cả cuốn. Phần chưa đọc bằng bao nhiêu phần $${denominator}$ của cuốn sách?`,
      denominator - first - second,
      `Cả hai ngày Mai đọc được $${f(first + second, denominator)}$ cuốn sách. Phần chưa đọc bằng $1-${f(first + second, denominator)}=${f(denominator - first - second, denominator)}$ cuốn, tức $${denominator - first - second}$ phần $${denominator}$.`,
      [first + second, denominator - first, denominator - second]);
  }

  function twoRows(r) {
    const top = int(r, 3, 8), bottom = int(r, 3, 8);
    return numeric('Đếm các đường thẳng đi qua điểm trên hai đường song song',
      `Trên đường thẳng $d$ có $${top}$ điểm phân biệt, trên đường thẳng $e$ song song với $d$ có $${bottom}$ điểm phân biệt. Có bao nhiêu đường thẳng phân biệt đi qua ít nhất hai điểm đã cho?`,
      top * bottom + 2,
      `Hai điểm cùng hàng chỉ tạo lại đường thẳng $d$ hoặc $e$. Muốn tạo đường khác, chọn một điểm trên $d$ và một điểm trên $e$, có $${top}\\cdot${bottom}$ cặp. Mỗi đường khác chỉ cắt từng hàng tại đúng một điểm, nên các cặp này tạo các đường phân biệt. Tổng là $${top * bottom}+2=${top * bottom + 2}$.`,
      [top * bottom, top + bottom, 2 * top * bottom]);
  }

  function roundingRanges(r, reverse = false) {
    const target = 100 * int(r, 4, 30);
    if (reverse) {
      const offset = int(r, 13, 73);
      return numeric('Đếm giao của hai khoảng cùng làm tròn đến hàng trăm',
        `Số tự nhiên $n$ và số $n+${offset}$ đều cho kết quả $${target}$ khi làm tròn đến hàng trăm. Có bao nhiêu giá trị của $n$?`,
        100 - offset,
        `Các số nguyên làm tròn thành $${target}$ nằm từ $${target - 50}$ đến $${target + 49}$, kể cả hai đầu. Vì $n+${offset}>n$, hai điều kiện cùng đúng khi $${target - 50}\\le n\\le ${target + 49 - offset}$. Đếm cả hai đầu được $${100 - offset}$ số.`,
        [99 - offset, 100, offset]);
    }
    const offset = int(r, 8, 39);
    return numeric('Xác định số tự nhiên lớn nhất từ số đã làm tròn',
      `Một xưởng đã đóng $n$ hộp trong buổi sáng, sau đó đóng thêm $${offset}$ hộp. Biết làm tròn tổng số hộp đến hàng trăm được $${target}$ hộp. Hỏi $n$ lớn nhất bằng bao nhiêu?`,
      target + 49 - offset,
      `Số lớn nhất làm tròn đến hàng trăm thành $${target}$ là $${target + 49}$. Vì buổi sau đã đóng thêm $${offset}$ hộp, số hộp buổi sáng nhiều nhất là $${target + 49}-${offset}=${target + 49 - offset}$.`,
      [target - offset, target + 50 - offset, target + 49]);
  }

  function rationalGrid(r, reverse = false) {
    const d = int(r, 5, 12), n = int(r, 2, 8);
    if (reverse) {
      return numeric('Đếm phân số mẫu cố định và có cả phân số âm',
        `Có bao nhiêu số hữu tỉ viết được dưới dạng $k/${d}$ với $k$ nguyên, sao cho $-${f(n, d)}<k/${d}\\le ${f(n + 2, d)}$ và $k/${d}\\ne 0$?`,
        2 * n + 1,
        `Nhân bất đẳng thức với mẫu dương $${d}$, được $-${n}<k\\le ${n + 2}$. Có $${2 * n + 2}$ số nguyên trong khoảng, trong đó có $k=0$. Bỏ $0$ còn $${2 * n + 1}$ số hữu tỉ phân biệt.`,
        [2 * n, 2 * n + 2, 2 * n + 3]);
    }
    return numeric('Xác định phân số đứng giữa khi sắp cùng mẫu',
      `Sắp ba số $-${f(n, d)}$, $${f(n + 1, d)}$ và $-${f(n + 2, d)}$ theo thứ tự tăng dần. Viết số ở giữa với mẫu dương $${d}$, tử số bằng bao nhiêu?`,
      -n,
      `Ba phân số cùng mẫu dương $${d}$, nên chỉ cần so sánh tử số. Vì $-${n + 2}<-${n}<${n + 1}$ nên tử số ở giữa là $-${n}$.`,
      [-(n + 2), n + 1, n]);
  }

  function exponentSum(r) {
    const a = int(r, 2, 9), b = int(r, 2, 5), c = int(r, 2, 6), d = int(r, 1, b * c - 1);
    return numeric('So sánh số mũ sau lũy thừa lồng và phép chia',
      `Đặt $q=-${f(1, a)}$. Số nguyên dương $m$ thỏa mãn $q^m=(q^{${b}})^{${c}}:q^{${d}}$. Tính $m+${a}$.`,
      b * c - d + a,
      `Lũy thừa của lũy thừa cho $(q^{${b}})^{${c}}=q^{${b * c}}$. Khi chia cho $q^{${d}}$, ta được $q^{${b * c - d}}$. Vì $0<|q|<1$, các lũy thừa với số mũ khác nhau có độ lớn khác nhau. Vậy $m=${b * c - d}$ và $m+${a}=${b * c - d + a}$.`,
      [b * c + d + a, b + c - d + a, b * c - d]);
  }

  function sidesAndAngles(r, reverse = false) {
    if (reverse) {
      const a = int(r, 5, 12), b = int(r, 3, a - 1), c = a + int(r, 0, b - 2);
      return numeric('Đếm số đo cạnh nguyên bảo đảm thứ tự góc',
        `Tam giác $ABC$ có $BC=${a}$ cm, $AC=${b}$ cm. Cạnh $AB$ là số nguyên dương không vượt quá $${c}$ cm. Có bao nhiêu giá trị của $AB$ để góc $A$ lớn hơn cả hai góc còn lại?`,
        b - 1,
        `Góc $A$ lớn hơn cả hai góc kia khi cạnh đối diện $BC$ dài hơn cả $AC$ và $AB$. Ta đã có $BC>AC$, nên cần $AB<${a}$. Bất đẳng thức tam giác cho $AB>${a - b}$. Mốc trên $${c}$ lớn hơn hoặc bằng $${a}$. Các độ dài nguyên hợp lệ chạy từ $${a - b + 1}$ đến $${a - 1}$, có $${b - 1}$ giá trị.`,
        [b, c - a + b, a - 1]);
    }
    const a = int(r, 32, 54), b = int(r, a + 1, 62);
    return numeric('Tìm góc đối diện cạnh dài nhất từ hai góc đã cho',
      `Tam giác $ABC$ có $\\widehat A=${a}^\\circ$ và $\\widehat B=${b}^\\circ$. Góc đối diện cạnh dài nhất có số đo bao nhiêu độ?`,
      180 - a - b,
      `Góc $C$ bằng $180^\\circ-${a}^\\circ-${b}^\\circ=${180 - a - b}^\\circ$, lớn hơn cả góc $A$ và góc $B$. Vì cạnh dài nhất đối diện góc lớn nhất nên kết quả là $${180 - a - b}^\\circ$.`,
      [a, b, 180 - b]);
  }

  function angleBisector(r) {
    const scale = int(r, 1, 5), u = int(r, 2, 6);
    const ac = scale * (2 * u + 1), ab = scale * 2 * u * (u + 1), bc = ab + scale;
    return numeric('Dùng cạnh huyền và góc nhọn để tìm cạnh bằng nhau',
      `Tam giác $ABC$ vuông tại $A$. Tia phân giác trong góc $B$ cắt $AC$ tại $D$. Hạ $DE\\perp BC$ với $E$ thuộc $BC$. Biết $BC=${bc}$ cm, $CE=${scale}$ cm, $AC=${ac}$ cm. Tính chu vi tam giác $ABC$ theo xentimét.`,
      ab + bc + ac,
      `Hai tam giác vuông $ABD$ và $EBD$ có chung cạnh huyền $BD$ và góc nhọn tại $B$ bằng nhau, nên bằng nhau. Do đó $AB=BE=${bc}-${scale}=${ab}$ cm. Chu vi tam giác $ABC$ bằng $${ab}+${bc}+${ac}=${ab + bc + ac}$ cm.`,
      [ab + bc, bc + ac + scale, 2 * bc + ac]);
  }

  function squareSymmetry(r) {
    const a = int(r, 2, 11), b = int(r, 2, 9);
    return numeric('Rút gọn tổng hai bình phương để tìm giá trị nhỏ nhất',
      `Tìm giá trị nhỏ nhất của $(x-${a})^2+(x+${b})^2$ khi $x$ thay đổi trên tập số thực.`,
      (a + b) ** 2 / 2,
      `Khai triển hai bình phương rồi thu gọn được $2\\left(x-\\left(${f(a - b, 2)}\\right)\\right)^2+${f((a + b) ** 2, 2)}$. Số hạng chứa bình phương luôn không âm và bằng $0$ khi $x=${f(a - b, 2)}$. Giá trị nhỏ nhất là $${f((a + b) ** 2, 2)}$.`,
      [(a - b) ** 2 / 2, (a + b) ** 2, a * a + b * b]);
  }

  function trapezoidSections(r, reverse = false) {
    const small = int(r, 5, 21), ledge = int(r, 3, 12), h = int(r, 3, 15);
    const large = small + 2 * ledge;
    if (reverse) {
      const middleArea = small * h, outsideArea = ledge * h;
      const ratio = Q(large, small);
      const fewerLedges = Q(small + ledge, small);
      const differenceOnly = Q(2 * ledge, small);
      return numeric('Suy ra tỉ số hai đáy hình thang cân từ các diện tích',
        `Hạ hai đường cao từ hai đầu đáy nhỏ của một hình thang cân xuống đáy lớn. Hình chữ nhật ở giữa có diện tích $${middleArea}$ cm², hai tam giác ở hai bên có tổng diện tích $${outsideArea}$ cm². Tỉ số đáy lớn trên đáy nhỏ là phân số tối giản $m/n$. Tính $m+n$.`,
        ratio.n + ratio.d,
        `Gọi $h$ là chiều cao, $s$ là đáy nhỏ và $d$ là hiệu hai đáy. Diện tích phần giữa là $sh=${middleArea}$, tổng diện tích phần ngoài là $dh/2=${outsideArea}$. Vậy tỉ số hai đáy là $(s+d)/s=(${middleArea}+2\\cdot${outsideArea})/${middleArea}=${f(ratio.n, ratio.d)}$. Tổng tử và mẫu sau khi rút gọn bằng $${ratio.n + ratio.d}$.`,
        [large + small + 1, fewerLedges.n + fewerLedges.d, differenceOnly.n + differenceOnly.d]);
    }
    return numeric('Tính diện tích phần ngoài của hình thang cân',
      `Hai đáy của một hình thang cân dài $${small}$ cm và $${large}$ cm, chiều cao $${h}$ cm. Hạ hai đường cao từ hai đầu đáy nhỏ xuống đáy lớn. Tổng diện tích hai tam giác ngoài hình chữ nhật ở giữa là bao nhiêu cm²?`,
      ledge * h,
      `Tổng hai đoạn đáy của hai tam giác ngoài bằng hiệu hai đáy hình thang, tức $${2 * ledge}$ cm. Hai tam giác có chung chiều cao $${h}$ cm. Tổng diện tích bằng $${2 * ledge}\\cdot${h}:2=${ledge * h}$ cm².`,
      [2 * ledge * h, small * h, (small + ledge) * h]);
  }

  function thalesDifference(r) {
    const a = int(r, 2, 6), b = int(r, 2, 7), c = int(r, 2, 7), k = int(r, 1, 6);
    return numeric('Khôi phục cạnh từ hai đoạn song song theo định lí Thalès',
      `Trong tam giác $ABC$, các điểm $M,N$ nằm trên $AB$ theo thứ tự $A,M,N,B$ và $AM:MN:NB=${a}:${b}:${c}$. Qua $M,N$ kẻ các đường thẳng song song với $BC$ cắt $AC$ lần lượt ở $P,Q$. Biết $MN=${b * k}$ cm và $PQ=${b * (k + 1)}$ cm. Tính $AC$ theo xentimét.`,
      (a + b + c) * (k + 1),
      `Theo định lí Thalès, $AP/AQ=AM/AN$ và $AQ/AC=AN/AB$. Suy ra $PQ/AC=MN/AB=${f(b, a + b + c)}$. Mỗi phần trên $AC$ dài $${b * (k + 1)}:${b}=${k + 1}$ cm. Cộng $${a + b + c}$ phần được $${(a + b + c) * (k + 1)}$ cm.`,
      [(a + b + c) * k, (a + b) * (k + 1), b * (k + 1)]);
  }

  function cubesByVolume(r) {
    const a = int(r, 2, 7), b = a + int(r, 1, 5), scale = int(r, 2, 9);
    const difference = (b ** 3 - a ** 3) * scale ** 3;
    return numeric('Tìm độ chênh giữa cạnh hai hình lập phương từ hiệu thể tích',
      `Hai hình lập phương có tỉ số cạnh nhỏ trên cạnh lớn là $${a}:${b}$. Thể tích hình lớn hơn thể tích hình nhỏ $${difference}$ cm³. Độ dài hai cạnh chênh nhau bao nhiêu xentimét?`,
      (b - a) * scale,
      `Gọi hai cạnh là $${a}t$ và $${b}t$ cm. Hiệu thể tích là $(${b}^3-${a}^3)t^3$, bằng $${difference}$. Vậy $t^3=${scale ** 3}$ và $t=${scale}$. Hiệu độ dài hai cạnh là $(${b}-${a})\\cdot${scale}=${(b - a) * scale}$ cm.`,
      [scale, b * scale, (a + b) * scale]);
  }

  function coneLayers(r, reverse = false) {
    const a = int(r, 2, 6), h = int(r, 2, 8), m = int(r, 2, 5), n = m + int(r, 1, 3);
    if (reverse) {
      return numeric('Tính mực nước trong hình nón từ thể tích hình trụ',
        `Một bình hình trụ có bán kính $${a * m}$ cm và chứa nước cao $${h * m}$ cm. Rót hết nước vào bình hình nón đặt đỉnh hướng xuống, trục thẳng đứng, bán kính miệng $${a * n}$ cm và chiều cao $${3 * h * n}$ cm. Mực nước cách đỉnh nón bao nhiêu xentimét?`,
        3 * h * m,
        `Với độ sâu $t$, mặt nước có bán kính $r$ thỏa $r/t=${f(a, 3 * h)}$ do các tam giác đồng dạng trong mặt cắt qua trục. Thể tích nước bằng $\\pi\\cdot${a * a * h * m ** 3}$ cm³. Thử $t=${3 * h * m}$ cho $r=${a * m}$ và thể tích nón $\\pi\\cdot${a * m}^2\\cdot${3 * h * m}/3=\\pi\\cdot${a * a * h * m ** 3}$. Thể tích tăng theo $t$ nên đây là độ sâu duy nhất.`,
        [h * m, 3 * h * n, h * (m + n)]);
    }
    return numeric('Tính phần thể tích còn lại khi bớt hình nón khỏi hình trụ',
      `Khoét khỏi một khối trụ một phần hình nón có cùng bán kính đáy $${a * m}$ cm và cùng chiều cao $${3 * h * m}$ cm. Thể tích phần còn lại bằng $k\\pi$ cm³. Tính $k$.`,
      2 * a * a * h * m ** 3,
      `Thể tích nón bằng một phần ba thể tích trụ cùng đáy và chiều cao. Phần còn lại bằng hai phần ba thể tích trụ, tức $\\dfrac23\\cdot\\pi\\cdot${a * m}^2\\cdot${3 * h * m}=${2 * a * a * h * m ** 3}\\pi$ cm³.`,
      [a * a * h * m ** 3, 3 * a * a * h * m ** 3, 2 * a * h * m ** 2]);
  }

  function adjacentPolygons(r, reverse = false) {
    const n = pick(r, [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60]);
    const turn = 360 / n;
    if (reverse) {
      return numeric('Tìm số cạnh từ góc trống giữa hai đa giác đều',
        `Hai đa giác đều giống nhau nằm ở hai phía của một cạnh chung. Tại một đầu cạnh chung, góc trống ngoài cả hai đa giác bằng $${2 * turn}^\\circ$. Mỗi đa giác có bao nhiêu cạnh?`,
        n,
        `Tổng các góc quanh đầu cạnh chung là $360^\\circ$. Hai góc trong bằng nhau nên mỗi góc bằng $(360^\\circ-${2 * turn}^\\circ):2=${180 - turn}^\\circ$. Góc ngoài kề bù bằng $${turn}^\\circ$. Vì tổng các góc ngoài là $360^\\circ$, số cạnh bằng $360:${turn}=${n}$.`,
        [2 * n, n + 1, n - 1]);
    }
    return numeric('Tính góc ngoài của đa giác đều từ số cạnh',
      `Một người đi một vòng sát theo các cạnh của đa giác đều $${n}$ cạnh. Ở mỗi đỉnh, người đó quay một góc như nhau để đi tiếp theo cạnh kề. Góc quay ở mỗi đỉnh bằng bao nhiêu độ?`,
      turn,
      `Góc quay là góc ngoài tại mỗi đỉnh, tổng một vòng là $360^\\circ$. Có $${n}$ góc quay bằng nhau nên góc quay bằng $360^\\circ:${n}=${turn}^\\circ$.`,
      [180 - turn, turn / 2, 2 * turn]);
  }

  return {
    'g6/highest-common-factor': { VDC: commonDivisor },
    'g6/g6-add-subtract-fractions': { VD: fractionBook, VDC: (r) => fractionBook(r, true) },
    'g6/points-and-lines': { VDC: twoRows },
    'g6/rounding-and-estimating': { VD: roundingRanges, VDC: (r) => roundingRanges(r, true) },
    'g7/set-of-rational-numbers': { VD: rationalGrid, VDC: (r) => rationalGrid(r, true) },
    'g7/powers-of-rational-numbers': { VDC: exponentSum },
    'g7/angles-and-opposite-sides': { VD: sidesAndAngles, VDC: (r) => sidesAndAngles(r, true) },
    'g7/right-triangle-congruence': { VDC: angleBisector },
    'g8/squares-identities': { VDC: squareSymmetry },
    'g8/isosceles-trapeziums': { VD: trapezoidSections, VDC: (r) => trapezoidSections(r, true) },
    'g8/thales-theorem-triangle': { VDC: thalesDifference },
    'g9/cube-roots': { VDC: cubesByVolume },
    'g9/cylinders-and-cones': { VD: coneLayers, VDC: (r) => coneLayers(r, true) },
    'g9/regular-polygons': { VD: adjacentPolygons, VDC: (r) => adjacentPolygons(r, true) }
  };
};

