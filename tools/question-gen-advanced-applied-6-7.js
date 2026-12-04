'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function equalShelves(r) {
    const each = int(r, 23, 64), first = int(r, 3, 14), second = int(r, 2, 12);
    return numeric('Tính ngược số ban đầu sau hai lần chuyển sách',
      `Ba kệ A, B, C có tổng cộng $${3 * each}$ quyển sách. Chuyển $${first}$ quyển từ A sang B, sau đó chuyển $${second}$ quyển từ C sang A. Cuối cùng ba kệ có số sách bằng nhau. Ban đầu kệ A và C có tổng cộng bao nhiêu quyển?`,
      2 * each + first,
      `Cuối cùng mỗi kệ có $${3 * each}:3=${each}$ quyển. Kệ B chỉ nhận thêm $${first}$ quyển, nên ban đầu có $${each-first}$ quyển. Do đó ban đầu hai kệ A và C có tổng cộng $${3*each}-${each-first}=${2*each+first}$ quyển.`,
      [2 * each, 2 * each - first, 2 * each + second]);
  }

  function recordSteps(r) {
    const peak = int(r, 9, 31), valley = -int(r, 6, 23), start = -int(r, 1, 5), finish = int(r, 2, peak - 2);
    return numeric('Cộng độ dài các chặng qua cả độ cao dương và âm',
      `Độ cao tính từ mốc $0$ m. Một thiết bị đi thẳng đứng từ $${start}$ m lên $${peak}$ m, rồi hạ xuống $${valley}$ m, sau đó đi lên và dừng ở $${finish}$ m. Tổng quãng đường thiết bị đã đi theo phương thẳng đứng là bao nhiêu mét?`,
      (peak-start)+(peak-valley)+(finish-valley),
      `Ba chặng có độ dài lần lượt $${peak}- (${start})=${peak-start}$, $${peak}-(${valley})=${peak-valley}$ và $${finish}-(${valley})=${finish-valley}$ mét. Cộng ba độ dài được $${(peak-start)+(peak-valley)+(finish-valley)}$ m.`,
      [finish-start, peak-valley, (peak-start)+(finish-valley)]);
  }

  function reshapeWire(r) {
    const side = int(r, 3, 11), squares = int(r, 2, 6), triangles = squares + int(r, 1, 4);
    const units = 4*squares + 3*triangles;
    return numeric('Khôi phục số hình vuông từ tổng độ dài dây và số hình',
      `Có một sợi dây dài $${side * units}$ cm. Cắt và dùng hết dây để uốn thành các hình vuông và tam giác đều rời nhau. Mọi cạnh đều dài $${side}$ cm. Biết uốn được tất cả $${squares + triangles}$ hình. Có bao nhiêu hình vuông?`,
      squares,
      `Sợi dây làm được $${units}$ cạnh. Nếu $${squares + triangles}$ hình đều là tam giác thì dùng $${3*(squares+triangles)}$ cạnh. Mỗi lần thay một tam giác bằng một hình vuông cần thêm đúng một cạnh. Số cạnh thừa là $${units}-${3*(squares+triangles)}=${squares}$, cũng là số hình vuông.`,
      [triangles, squares+triangles, units-4*(squares+triangles)]);
  }

  function donatedParts(r, reverse = false) {
    const a = int(r, 3, 9), b = int(r, 2, a - 1), unit = int(r, 3, 12);
    const first = a * unit, second = b * unit;
    if (reverse) {
      return numeric('Tìm tổng lượng ban đầu khi hai phần trích ra bằng nhau',
        `Kho A tặng $${f(1, a)}$ số sách của mình, kho B tặng $${f(1, b)}$ số sách của mình. Hai kho tặng cùng số sách. Sau khi tặng, cả hai kho còn tổng cộng $${first + second - 2*unit}$ quyển. Trước khi tặng, hai kho có tổng cộng bao nhiêu quyển?`,
        first + second,
        `Gọi lượng mỗi kho tặng là một phần. Ban đầu kho A có $${a}$ phần và kho B có $${b}$ phần. Hai kho tặng đi tổng cộng hai phần, còn $${a+b-2}$ phần. Mỗi phần có $${first+second-2*unit}:${a+b-2}=${unit}$ quyển. Ban đầu có $${a+b}$ phần, tức $${first + second}$ quyển.`,
        [first+second-unit, first+second-2*unit, first+second+unit]);
    }
    return numeric('Tìm phần còn lại khi hai nhóm trích theo hai phân số khác nhau',
      `Kho A có $${first}$ quyển sách và tặng $${f(1, a)}$ số sách. Kho B có $${second}$ quyển và tặng $${f(1, b)}$ số sách. Hai kho còn tổng cộng bao nhiêu quyển?`,
      first + second - 2*unit,
      `Kho A tặng $${first}:${a}=${unit}$ quyển. Kho B tặng $${second}:${b}=${unit}$ quyển. Hai kho còn $${first}+${second}-${2*unit}=${first+second-2*unit}$ quyển.`,
      [first+second-unit, first+second, first+second-3*unit]);
  }

  function packCapacity(r) {
    const count = int(r, 3, 9), item = int(r, 15, 45), spare = int(r, 3, 9);
    const tenths = (n) => String(n / 10).replace('.', '{,}');
    return numeric('Tính lượng nước đã dùng sau khi rót đầy các chai',
      `Có $${count}$ chai cùng dung tích. Ban đầu mỗi chai chứa $${tenths(item)}$ lít nước. Muốn rót đầy tất cả, cần thêm tổng cộng $${tenths(spare * count)}$ lít. Sau khi rót đầy, dùng một chai đầy và $${tenths(spare)}$ lít từ chai khác. Hỏi lượng nước đã dùng là bao nhiêu đề-xi-lít?`,
      item + 2*spare,
      `Lượng thêm vào mỗi chai là $${tenths(spare*count)}:${count}=${tenths(spare)}$ lít. Một chai đầy chứa $${tenths(item)}+${tenths(spare)}=${tenths(item+spare)}$ lít. Cộng lượng dùng từ chai khác, có $${tenths(item+2*spare)}$ lít, bằng $${item+2*spare}$ đề-xi-lít.`,
      [item+spare, 2*item+spare, item+spare*count]);
  }

  function countMultiples(r) {
    const n = 5 * int(r, 3, 19), step = int(r, 2, 9);
    const start = n - int(r, 1, 4), end = n + 5 * step + int(r, 1, 4);
    return numeric('Đếm số chia hết cho 5 trong một đoạn chứa hai đầu không tròn',
      `Có bao nhiêu số tự nhiên chia hết cho $5$ từ $${start}$ đến $${end}$, kể cả hai đầu mút?`,
      step + 1,
      `Số đầu tiên chia hết cho $5$ trong đoạn là $${n}$, số cuối là $${n+5*step}$. Hai bội liên tiếp cách nhau $5$. Có $${step}$ khoảng cách nên có $${step+1}$ số.`,
      [step, step+2, end-start+1]);
  }

  function ratioOfChanges(r) {
    const k = int(r, 2, 8), part = int(r, 3, 9), a = int(r, 2, part - 1);
    const b = int(r, 1, a - 1), total = k*part;
    return numeric('Tìm lượng ban đầu khi hai phần thay đổi bù nhau',
      `Một quỹ có một số tiền. Buổi sáng, quỹ chi $${f(a, part)}$ số tiền ban đầu. Buổi chiều, quỹ thu lại $${f(b, a)}$ số đã chi. Sau hai lần, quỹ giảm đúng $${k*(a-b)}$ nghìn đồng. Ban đầu quỹ có bao nhiêu nghìn đồng?`,
      total,
      `Khoản thu lại chiếm $${f(a,part)}\\cdot${f(b,a)}=${f(b,part)}$ số tiền ban đầu. Vậy khoản giảm chiếm $${f(a-b,part)}$ số tiền ban đầu, tương ứng $${k*(a-b)}$ nghìn đồng. Chia khoản giảm cho phân số này được $${total}$ nghìn đồng.`,
      [k*a, k*b, k*(part-a+b)]);
  }

  function closestIntegers(r, reverse = false) {
    const n = int(r, 3, 15), k = int(r, 2, 7), p = n*n + int(r, 1, 2*n);
    if (reverse) {
      return numeric('Đếm các số nguyên làm tổng hai khoảng cách nhỏ nhất',
        `Có bao nhiêu số nguyên $x$ làm cho $|x-\\sqrt{${p}}|+|x+${k}-\\sqrt{${p}}|$ nhỏ nhất?`,
        k,
        `Tổng đã cho là tổng khoảng cách từ $x$ đến $\\sqrt{${p}}$ và đến $\\sqrt{${p}}-${k}$. Nếu $x$ ở giữa hai đầu mút, tổng đúng bằng khoảng cách hai đầu là $${k}$. Nếu ở ngoài, tổng lớn hơn. Vì $${n}\\lt\\sqrt{${p}}\\lt${n+1}$, các số nguyên trong đoạn chạy từ $${n-k+1}$ đến $${n}$, có $${k}$ số.`,
        [k+1, k-1, 2*k]);
    }
    return numeric('So sánh một căn bậc hai với số nguyên qua phép bình phương',
      `Trong hai số thực $-\\sqrt{${p}}$ và $-${n+1}$, giá trị tuyệt đối của số nhỏ hơn bằng bao nhiêu?`,
      n+1,
      `Vì $${p}\\lt${(n+1)**2}$, ta có $\\sqrt{${p}}\\lt${n+1}$. Đổi sang hai số đối thì thứ tự đảo, nên số nhỏ hơn là $-${n+1}$, có giá trị tuyệt đối $${n+1}$.`,
      [n, -n-1, n+2]);
  }

  function logicalConverse(r, reverse = false) {
    const pos = int(r, 4, 28);
    if (reverse) {
      const neg = int(r, 3, 12);
      return numeric('Đếm phản ví dụ của mệnh đề đảo về dấu tích',
        `Mệnh đề “Nếu hai số đều âm thì tích của chúng dương” đúng. Xét mệnh đề đảo “Nếu tích của hai số dương thì hai số đều âm”. Có bao nhiêu cặp số nguyên $a\\lt b$ trong đoạn $[-${neg};${pos}]$ bác bỏ mệnh đề đảo?`,
        pos*(pos-1)/2,
        `Tích dương khi hai số cùng dấu và khác $0$. Hai số cùng âm thỏa kết luận, còn hai số cùng dương bác bỏ kết luận. Chọn hai số trong $${pos}$ số dương rồi đặt số nhỏ hơn trước. Có $${pos}(${pos}-1):2=${pos*(pos-1)/2}$ cặp.`,
        [pos*(pos-1), neg*(neg-1)/2, pos*(pos+1)/2]);
    }
    return numeric('Tìm phản ví dụ cho mệnh đề đảo từ dấu của hai số',
      `Mệnh đề “Nếu $x$ âm và $y$ âm thì $x+y$ âm” đúng. Xét mệnh đề đảo “Nếu $x+y$ âm thì $x$ và $y$ đều âm”. Giữ $x=${pos}$. Tìm số nguyên lớn nhất $y$ sao cho cặp này là một phản ví dụ.`,
      -pos-1,
      `Vì $x=${pos}\gt 0$, cặp $(x;y)$ bác bỏ mệnh đề đảo khi thỏa giả thiết $x+y\\lt 0$. Ta cần $y\\lt-${pos}$. Số nguyên lớn nhất thỏa điều kiện là $-${pos+1}$.`,
      [-pos, pos-1, -pos+1]);
  }

  function sharedSide(r) {
    const base = int(r, 6, 12), first = int(r, 7, 12), second = int(r, 7, 12);
    const total = first + second + base;
    return numeric('Dùng góc–cạnh–góc để tính chu vi biên của hai tam giác ghép',
      `Hai tam giác $ABC$ và $BAD$ ở hai phía của cạnh chung $AB$. Biết $\\widehat{CAB}=\\widehat{DBA}$ và $\\widehat{CBA}=\\widehat{DAB}$. Tam giác $ABC$ có chu vi $${total}$ cm và $AB=${base}$ cm. Tính chu vi hình ghép theo xentimét.`,
      2*(total-base),
      `Hai góc kề cạnh $AB$ tương ứng bằng nhau và $AB=BA$. Theo trường hợp góc–cạnh–góc, hai tam giác bằng nhau, cùng chu vi $${total}$ cm. Khi cộng chu vi, cạnh chung bị tính hai lần, trong khi nằm bên trong hình ghép. Chu vi biên là $2\\cdot${total}-2\\cdot${base}=${2*(total-base)}$ cm.`,
      [2*total, 2*total-base, total-base]);
  }

  function adjustedRatio(r) {
    const a = int(r, 2, 6), b = a + int(r, 1, 6), u = int(r, 3, 9);
    const moved = int(r, 1, 5), A = a*u + moved, B = b*u - moved;
    return numeric('Khôi phục số ban đầu bằng tỉ lệ sau khi chuyển nhóm',
      `Hai tổ A và B có tổng cộng $${A+B}$ cây giống. Sau khi chuyển $${moved}$ cây từ A sang B, số cây của hai tổ theo tỉ lệ $${a}:${b}$. Trước khi chuyển, tổ A có bao nhiêu cây?`,
      A,
      `Tổng số cây giữ nguyên. Sau khi chuyển, hai tổ có $${a+b}$ phần bằng nhau nên mỗi phần có $${(A+B)/(a+b)}$ cây. Tổ A còn $${a*u}$ cây. Tính ngược lại, ban đầu tổ A có $${a*u}+${moved}=${A}$ cây.`,
      [a*u, a*u-moved, B]);
  }

  return {
    'g6/add-subtract-natural-numbers': { VDC: equalShelves },
    'g6/add-subtract-integers': { VDC: recordSteps },
    'g6/triangles-squares-hexagons': { VDC: reshapeWire },
    'g6/two-fraction-problems': { VD: donatedParts, VDC: (r) => donatedParts(r, true) },
    'g6/decimal-numbers': { VDC: packCapacity },
    'g6/divisibility-and-properties': { VD: countMultiples },
    'g7/rational-number-operations': { VDC: ratioOfChanges },
    'g7/set-of-real-numbers': { VD: closestIntegers, VDC: (r) => closestIntegers(r, true) },
    'g7/theorems-and-proofs': { VD: logicalConverse, VDC: (r) => logicalConverse(r, true) },
    'g7/congruence-sas-asa': { VDC: sharedSide },
    'g7/proportions': { VDC: adjustedRatio }
  };
};

