'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function dilution(r, hard = false) {
    const unit = int(r, 3, 14), strength = 10 * int(r, 2, 6), parts = int(r, 2, 6);
    const volume = 10 * unit, changed = parts * unit;
    if (hard) {
      const finalStrength = strength * (10 - parts) / 10;
      return numeric('Tìm lượng dung dịch đã rút trước khi châm lại bằng nước',
        `Một bình chứa $${volume}$ lít dung dịch có nồng độ $${strength}\\%$. Người ta khuấy đều, rút ra một lượng dung dịch rồi thêm đúng bấy nhiêu lít nước để bình trở lại thể tích ban đầu. Nồng độ mới là $${finalStrength}\\%$. Hỏi đã rút ra bao nhiêu lít dung dịch?`,
        changed,
        `Vì thể tích cuối cùng vẫn là $${volume}$ lít, lượng chất tan còn lại bằng $${f(finalStrength,strength)}$ lượng chất tan ban đầu. Dung dịch được khuấy đều nên phần thể tích đã rút bằng $1-${f(finalStrength,strength)}=${f(parts,10)}$ thể tích ban đầu. Vậy đã rút $${volume}\\cdot ${f(parts,10)}=${changed}$ lít.`,
        [volume - changed, volume, parts]);
    }
    return numeric('Tính nồng độ mới khi pha thêm nước',
      `Có $${volume}$ lít dung dịch nồng độ $${strength}\\%$. Thêm nước cho thể tích tăng gấp đôi. Nồng độ mới là bao nhiêu phần trăm?`,
      strength / 2,
      `Thêm nước giữ nguyên lượng chất tan. Thể tích dung dịch tăng gấp đôi nên tỉ lệ chất tan giảm một nửa, còn $${strength}:2=${strength/2}$ phần trăm.`,
      [strength, strength * 2, strength / 2 + 5]);
  }

  function surveyIntervals(r, hard = false) {
    const below = int(r, 5, 12), boundary = int(r, 2, 5), middle = int(r, 7, 15), above = int(r, 3, 9);
    const cutoff = int(r, 3, 9), top = cutoff + int(r, 2, 5);
    if (hard) {
      const total = below + boundary + middle + above;
      return numeric('Đối chiếu hai thống kê tích lũy có chung một giá trị biên',
        `Một lớp có $${total}$ học sinh, mỗi em ghi số cuốn sách đã đọc. Có $${below+boundary}$ em đọc không quá $${cutoff}$ cuốn và $${boundary+middle+above}$ em đọc ít nhất $${cutoff}$ cuốn. Biết $${above}$ em đọc ít nhất $${top}$ cuốn. Tính số em đọc đúng $${cutoff}$ cuốn trừ đi số em đọc ít nhất $${top}$ cuốn.`,
        boundary - above,
        `Hai nhóm “không quá $${cutoff}$” và “ít nhất $${cutoff}$” phủ toàn lớp. Chỉ những em đọc đúng $${cutoff}$ cuốn bị đếm hai lần. Số em này là $${below+boundary}+${boundary+middle+above}-${total}=${boundary}$. Hiệu cần tìm là $${boundary}-${above}=${boundary-above}$.`,
        [above - boundary, boundary, middle + boundary]);
    }
    const readings = [cutoff, top, cutoff - 1, top - 1, top + 2, cutoff, top, cutoff - 2];
    const selected = int(r, 1, 3);
    for (let i = 0; i < selected; i++) readings.push(cutoff + int(r, 0, top - cutoff - 1));
    return numeric('Kiểm đếm dữ liệu thô theo khoảng có một đầu mút bị loại',
      `Nhật kí đọc ghi số cuốn của từng bạn theo thứ tự sau: $${readings.join(',\\ ')}$. Có bao nhiêu bạn đọc ít nhất $${cutoff}$ cuốn và ít hơn $${top}$ cuốn?`,
      3 + selected,
      `Giữ mọi số từ $${cutoff}$ đến $${top-1}$, kể cả số lặp vì mỗi mục ghi cho một bạn. Có $${3+selected}$ mục thỏa hai điều kiện.`,
      [5 + selected, 2 + selected, readings.length]);
  }

  function trialOutcomes(r) {
    const m = int(r, 5, 11), threshold = int(r, 3, m - 1);
    const event = threshold * (threshold + 1) / 2, total = m * (m - 1);
    return numeric('Đếm kết quả của phép thử hai lượt rút dựa trên hiệu có thứ tự',
      `Một hộp có $${m}$ thẻ ghi các số từ $1$ đến $${m}$. Rút lần lượt hai thẻ không hoàn lại và ghi hai số theo thứ tự rút. Có bao nhiêu kết quả mà số thứ hai trừ số thứ nhất ít nhất bằng $${m-threshold}$?`,
      event,
      `Số đầu tiên phải thuộc các số từ $1$ đến $${threshold}$. Nếu số đầu là $1$ thì có $${threshold}$ số thứ hai phù hợp, vì từ $${1+m-threshold}$ đến $${m}$ có $${threshold}$ số. Khi tăng số đầu thêm $1$, số lựa chọn giảm $1$. Do đó có $${threshold}(${threshold}+1):2=${event}$ kết quả.`,
      [threshold, 2 * event, total]);
  }

  function fractionDifference(r) {
    const denom = int(r, 5, 10), n = int(r, 1, denom - 3);
    const scale = pick(r, [2, 3, 4, 5]), a = int(r, 1, scale - 1);
    const added = int(r, 3, 12);
    const simplified = Q(added * scale * denom - (scale - a), scale * denom);
    return numeric('Gom hai cách chia phần bằng cách quy đồng rồi bù về số nguyên',
      `Tính $S=${f(n,denom)}+${f(a,scale*denom)}+${f(denom-n-1,denom)}+${added-1}$. Viết $S$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      simplified.n + simplified.d,
      `Hai phân số mẫu $${denom}$ cộng lại bằng $${f(denom-1,denom)}=1-${f(1,denom)}$. Vậy $S=${added}-${f(1,denom)}+${f(a,scale*denom)}=${added}-${f(scale-a,scale*denom)}=${f(simplified.n,simplified.d)}$. Cộng tử số và mẫu số được $${simplified.n+simplified.d}$.`,
      [simplified.n, simplified.n + scale * denom + 1, added * scale * denom + scale - a]);
  }

  function verticalBisector(r, hard = false) {
    const half = int(r, 28, 62);
    if (hard) {
      const offset = int(r, 8, 22);
      return numeric('Kết hợp góc đối đỉnh với góc có cạnh là tia đối của phân giác',
        `Hai đường thẳng $AC$ và $BD$ cắt nhau tại $O$. Tia $OE$ nằm trong góc $AOB$ và $\\widehat{AOE}=${2*half-offset}^\\circ$. Tia $OF$ phân giác góc $COD$. Tia $OG$ đối của tia $OF$. Biết $\\widehat{EOB}=${offset}^\\circ$. Tính số đo góc nhỏ $EOG$ theo độ.`,
        half - offset,
        `Góc $AOB$ có số đo $${2*half}^\\circ$. Góc $COD$ đối đỉnh với $AOB$, nên tia đối của phân giác của nó là phân giác trong của $AOB$. Do đó $\\widehat{GOB}=${half}^\\circ$. Trừ $\\widehat{EOB}=${offset}^\\circ$ được $\\widehat{EOG}=${half-offset}^\\circ$.`,
        [half, half + offset, 180 - half + offset]);
    }
    return numeric('Tính góc khi biết tia phân giác của góc đối đỉnh',
      `Hai đường thẳng $AC,BD$ cắt nhau tại $O$. Tia $OE$ phân giác $\\widehat{AOB}$ và $\\widehat{AOE}=${half}^\\circ$. Tính số đo góc $COD$ theo độ.`,
      2 * half,
      `Góc $AOB$ bằng hai lần $\\widehat{AOE}$, tức $${2*half}^\\circ$. Góc $COD$ đối đỉnh với $AOB$ nên cũng bằng $${2*half}^\\circ$.`,
      [half, 180 - 2 * half, 180 - half]);
  }

  function oddBlockProof(r) {
    const pairs = int(r, 2, 7), middle = 2 * int(r, 12, 33) + 1, size = 2 * pairs + 1;
    return numeric('Dùng chứng minh bằng ghép cặp để tìm số đầu của dãy lẻ',
      `Lan chứng minh định lí: tổng của một số lẻ các số tự nhiên lẻ liên tiếp bằng tích của số số hạng với số hạng chính giữa. Bạn ghép hai số hạng cách đều vị trí giữa thành từng cặp. Áp dụng định lí đó cho $${size}$ số tự nhiên lẻ liên tiếp có tổng bằng $${middle*size}$. Tìm số nhỏ nhất.`,
      middle - 2 * pairs,
      `Hai số hạng cách đều vị trí giữa có dạng $u-2k$ và $u+2k$, tổng bằng $2u$. Cộng $${pairs}$ cặp với số chính giữa cho tổng $${size}u$. Suy ra $u=${middle*size}:${size}=${middle}$. Lùi $${pairs}$ vị trí, mỗi bước giảm $2$, được số đầu $${middle}-2\\cdot ${pairs}=${middle-2*pairs}$.`,
      [middle - pairs, middle, middle + 2 * pairs]);
  }

  function numberedCards(r, hard = false) {
    const a = pick(r, [2, 3]), b = pick(r, [5, 7]), limit = a * b * int(r, 1, 3) + int(r, 1, 9);
    const multiples = Math.floor(limit / a), common = Math.floor(limit / (a * b));
    const wins = hard ? multiples + Math.floor(limit / b) - 2 * common : multiples;
    const { n, d } = Q(wins, limit);
    const condition = hard ? `chia hết cho đúng một trong hai số $${a}$ và $${b}$` : `chia hết cho $${a}$`;
    const method = hard
      ? `Số bội của $${a}$ và của $${b}$ lần lượt là $${multiples}$ và $${Math.floor(limit/b)}$. Có $${common}$ bội chung, là bội của $${a*b}$. Vì mỗi bội chung đã được tính hai lần và cần loại hẳn, có $${multiples}+${Math.floor(limit/b)}-2\\cdot ${common}=${wins}$ thẻ phù hợp.`
      : `Các bội của $${a}$ là $${a},${2*a},\\ldots,${multiples*a}$ nên có $${wins}$ thẻ phù hợp.`;
    return numeric(hard ? 'Đếm thẻ thỏa đúng một trong hai điều kiện chia hết' : 'Tính xác suất theo số thẻ là bội của một số',
      `Rút ngẫu nhiên một thẻ trong các thẻ đánh số từ $1$ đến $${limit}$, mỗi số ghi trên đúng một thẻ. Xác suất để số trên thẻ ${condition} bằng phân số tối giản $m/n$. Tính $m+n$.`,
      n + d,
      `${method} Các thẻ đồng khả năng nên xác suất là $${f(wins,limit)}=${f(n,d)}$. Do đó $m+n=${n+d}$.`,
      [wins + limit, limit, d]);
  }

  function lineGraphMean(r) {
    const y = int(r, 20, 47), step = int(r, 3, 12), tail = int(r, 1, 5);
    return numeric('Khôi phục một đỉnh biểu đồ từ mức trung bình và các độ thay đổi',
      `Biểu đồ đoạn thẳng ghi số khách vào thư viện qua bốn ngày. Từ ngày 1 sang ngày 2 tăng $${step}$ khách; từ ngày 2 sang ngày 3 tăng $${tail}$ khách; từ ngày 3 sang ngày 4 giảm $${step+3*tail}$ khách. Số khách trung bình mỗi ngày là $${y+step/2-tail/4}$. Hỏi ngày 3 có bao nhiêu khách?`,
      y + step + tail,
      `Gọi số khách ngày 1 là $x$. Các ngày 2, 3, 4 lần lượt là $x+${step}$, $x+${step+tail}$ và $x-${2*tail}$. Tổng bằng $4x+${2*step}-${tail}$, cũng bằng $4\\cdot ${y+step/2-tail/4}=${4*y+2*step-tail}$. Suy ra $x=${y}$. Ngày 3 có $${y+step+tail}$ khách.`,
      [y + step, y + tail, y + step - tail]);
  }

  function thalesConverse(r, hard = false) {
    const a = int(r, 2, 7), b = a + int(r, 2, 6), side = int(r, 2, 8);
    if (hard) {
      const scale = int(r, 2, 9);
      return numeric('Dùng phần diện tích còn lại để suy tỉ số Thalès',
        `Trong tam giác $ABC$, các điểm $D,E$ lần lượt nằm trong cạnh $AB,AC$ và $DE\\parallel BC$. Diện tích tam giác $ADE$ và tứ giác $DBCE$ lần lượt là $${scale*a*a}$ và $${scale*(b*b-a*a)}$ cm². Biết $AB=${b*side}$ cm. Tính $DB$ theo cm.`,
        (b - a) * side,
        `Diện tích $ABC$ bằng $${scale*b*b}$ cm². Hai tam giác $ADE$ và $ABC$ có tỉ số cạnh tương ứng bằng $AD/AB$ theo hệ quả Thalès, đồng thời chiều cao tương ứng có cùng tỉ số đó. Do đó $(AD/AB)^2=${f(scale*a*a,scale*b*b)}=(${f(a,b)})^2$. Vậy $DB=${b*side}-${a*side}=${(b-a)*side}$ cm.`,
        [a * side, b * side, (b - a) * side + a]);
    }
    const other = int(r, 2, 6);
    return numeric('Tìm đoạn còn thiếu để hai đường thẳng song song theo Thalès đảo',
      `Trong tam giác $ABC$, lấy $D$ trên cạnh $AB$ sao cho $AD=${a*side}$ cm, $DB=${(b-a)*side}$ cm. Trên cạnh $AC$, lấy $E$ sao cho $AE=${a*other}$ cm. Cần $EC$ dài bao nhiêu cm để $DE\\parallel BC$?`,
      (b - a) * other,
      `Theo định lí Thalès và định lí đảo, điều kiện là $AD/DB=AE/EC$. Thay số, $EC=${a*other}\\cdot ${f((b-a)*side,a*side)}=${(b-a)*other}$ cm.`,
      [a * other, b * other, (b - a) * side + 1]);
  }

  function rotatedSquare(r) {
    const a = int(r, 2, 9), b = a + int(r, 1, 8), side = a + b;
    return numeric('Tính diện tích hình vuông xoay từ bốn tam giác vuông ở góc',
      `Cho hình vuông $ABCD$ cạnh $${side}$ cm. Trên các cạnh $AB,BC,CD,DA$ lần lượt lấy $M,N,P,Q$ sao cho $AM=BN=CP=DQ=${a}$ cm. Tính diện tích hình vuông $MNPQ$ theo cm².`,
      a * a + b * b,
      `Bốn phần ở góc đều là tam giác vuông có hai cạnh góc vuông bằng $${a}$ và $${b}$ cm. Chúng bằng nhau nên bốn cạnh $MNPQ$ bằng nhau; tại mỗi đỉnh của hình bên trong, hai góc nhọn kề góc trong cộng thành $90^\\circ$, nên góc trong cũng là $90^\\circ$. Diện tích cần tìm bằng $${side}^2-4\\cdot ${f(a*b,2)}=${a*a+b*b}$ cm².`,
      [side * side, a * b, a * a + b * b + a]);
  }

  function graphPoints(r, hard = false) {
    if (hard) {
      const [coefficient, divisors] = pick(r, [
        [12,[1,2,3,4,6,12]], [18,[1,2,3,6,9,18]], [20,[1,2,4,5,10,20]],
        [24,[1,2,3,4,6,8,12,24]], [28,[1,2,4,7,14,28]], [30,[1,2,3,5,6,10,15,30]]
      ]);
      const lower = int(r, 2, 5), upper = int(r, 9, 17);
      const eligible = divisors.filter(x => x >= lower && x <= upper);
      return numeric('Đếm điểm có tọa độ nguyên trên đồ thị đã chặn theo hoành độ',
        `Cho đồ thị của hàm số $y=${f(coefficient,'x')}$ trên đoạn $[${lower};${upper}]$. Có bao nhiêu điểm trên đồ thị mà cả hoành độ lẫn tung độ đều là số nguyên?`,
        eligible.length,
        `Nếu $x$ nguyên thì $y$ nguyên đúng khi $x$ là ước dương của $${coefficient}$. Các ước nằm trong khoảng đã cho là $${eligible.join(',\\ ')}$. Mỗi giá trị $x$ xác định đúng một điểm nên có $${eligible.length}$ điểm.`,
        [divisors.length, eligible.length + 1, upper - lower + 1]);
    }
    const start = int(r, -8, 3), value = int(r, 1, 6);
    const offsets = pick(r, [[0,2,4], [0,1,4], [1,2,3], [0,1,2,4], [0,3,4], [0,4]]);
    const xs = Array.from({ length: 5 }, (_, i) => start + i);
    const ys = xs.map((_, i) => offsets.includes(i) ? value : value + i + 1);
    return numeric('Tìm các hoành độ cùng tung độ trên đồ thị hữu hạn',
      `Đồ thị của hàm số chỉ gồm năm điểm $${xs.map((x,i) => '(' + x + ';' + ys[i] + ')').join(',\\ ')}$. Tính tổng hoành độ của những điểm có tung độ bằng $${value}$.`,
      offsets.reduce((sum, i) => sum + xs[i], 0),
      `Đọc từng cặp tọa độ, các điểm có tung độ $${value}$ có hoành độ lần lượt là $${offsets.map(i=>xs[i]).join(',\\ ')}$. Cộng các hoành độ này được $${offsets.reduce((sum,i)=>sum+xs[i],0)}$.`,
      [value * offsets.length, xs.reduce((sum,x)=>sum+x,0), offsets.length]);
  }

  function lineIntercepts(r, hard = false) {
    const a = int(r, 2, 7), b = int(r, 2, 8), x = int(r, 2, 8);
    if (hard) {
      const intercept = a * x;
      return numeric('Lập phương trình rồi tính diện tích tam giác chắn trên hai trục',
        `Đồ thị một hàm số bậc nhất đi qua $P(${x-1};${a})$ và $Q(${x+1};-${a})$. Đồ thị cùng với hai trục tọa độ tạo thành một tam giác. Tính diện tích tam giác đó.`,
        intercept * x / 2,
        `Hệ số góc là $(-${a}-${a}):2=-${a}$. Trung điểm $PQ$ nằm trên trục hoành ở hoành độ $${x}$, nên phương trình là $y=-${a}x+${intercept}$. Giao điểm với trục tung có tung độ $${intercept}$. Hai cạnh góc vuông dài $${x}$ và $${intercept}$, cho diện tích $${x}\\cdot ${intercept}:2=${intercept*x/2}$.`,
        [intercept * x, intercept + x, intercept]);
    }
    return numeric('Tìm nghiệm của hàm số bậc nhất từ giao điểm trục tung và một điểm',
      `Đồ thị hàm số bậc nhất đi qua $P(0;${a*b})$ và $Q(1;${a*(b-1)})$. Tìm hoành độ giao điểm của đồ thị với trục hoành.`,
      b,
      `Hệ số góc là $${a*(b-1)}-${a*b}=-${a}$. Đồ thị có phương trình $y=-${a}x+${a*b}$. Cho $y=0$ được $x=${b}$.`,
      [a, -b, a * b]);
  }

  return {
    'g6/ratio-percentage-problems': { VD: dilution, VDC: (r) => dilution(r, true) },
    'g6/data-collection': { VD: surveyIntervals, VDC: (r) => surveyIntervals(r, true) },
    'g6/outcomes-and-events': { VDC: trialOutcomes },
    'g6/g6-add-subtract-fractions': { VDC: fractionDifference },
    'g7/angle-pairs-bisectors': { VD: verticalBisector, VDC: (r) => verticalBisector(r, true) },
    'g7/theorems-and-proofs': { VDC: oddBlockProof },
    'g7/intro-to-probability': { VD: numberedCards, VDC: (r) => numberedCards(r, true) },
    'g7/line-graphs': { VDC: lineGraphMean },
    'g8/thales-theorem-triangle': { VD: thalesConverse, VDC: (r) => thalesConverse(r, true) },
    'g8/rhombuses-and-squares': { VDC: rotatedSquare },
    'g8/intro-functions-graphs': { VD: graphPoints, VDC: (r) => graphPoints(r, true) },
    'g8/linear-functions-graphs': { VD: lineIntercepts, VDC: (r) => lineIntercepts(r, true) }
  };
};
