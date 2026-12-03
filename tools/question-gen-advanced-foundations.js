'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function reversedDigits(r, recover = false) {
    const units = int(r, 1, 5), difference = int(r, 2, 4), tens = int(r, 0, 9);
    const hundreds = units + difference;
    const original = 100 * hundreds + 10 * tens + units;
    const reversed = 100 * units + 10 * tens + hundreds;
    if (recover) {
      return numeric('Khôi phục số có ba chữ số từ tổng chữ số và phép đảo',
        `Một số có ba chữ số, chữ số hàng trăm là $${hundreds}$ và tổng ba chữ số là $${hundreds + tens + units}$. Đổi chỗ chữ số hàng đơn vị và hàng trăm thì số giảm đi $${original - reversed}$. Tìm số ban đầu.`,
        original,
        `Nếu chữ số hàng đơn vị là $u$, đổi chỗ hai chữ số làm số giảm $100\\cdot${hundreds}+u-(100u+${hundreds})=99(${hundreds}-u)$. Do đó $${hundreds}-u=${difference}$ và $u=${units}$. Từ tổng ba chữ số, hàng chục là $${hundreds + tens + units}-${hundreds}-${units}=${tens}$. Vậy số ban đầu là $${original}$.`,
        [reversed, original + 10, 100 * hundreds + 10 * units + tens]);
    }
    return numeric('So sánh hai số khi đổi chỗ hàng trăm và hàng đơn vị',
      `Đổi chỗ chữ số hàng trăm và hàng đơn vị của số $${original}$, giữ nguyên hàng chục. Số mới nhỏ hơn số ban đầu bao nhiêu đơn vị?`,
      original - reversed,
      `Số mới là $100\\cdot${units}+10\\cdot${tens}+${hundreds}=${reversed}$. Hiệu cần tìm là $${original}-${reversed}=${original - reversed}$.`,
      [100 * difference, 10 * difference, reversed]);
  }

  function integerPositions(r, split = false) {
    const a = int(r, 5, 17), b = int(r, 5, 16), gap = int(r, 2, 4);
    if (split) {
      return numeric('Đếm các điểm nguyên đối xứng qua gốc bị giới hạn bởi hai đầu mút',
        `Trên trục số, xét các điểm có tọa độ nguyên từ $-${a}$ đến $${b}$, kể cả hai đầu. Có bao nhiêu cặp điểm phân biệt đối xứng nhau qua $0$ mà mỗi điểm cách $0$ ít nhất $${gap}$ đơn vị?`,
        Math.min(a, b) - gap + 1,
        `Một cặp đối xứng có tọa độ $-n$ và $n$ với $n$ nguyên dương. Để cả hai điểm nằm trong đoạn, $n$ không được vượt quá cả $${a}$ lẫn $${b}$, nên $n\\le${Math.min(a, b)}$. Điều kiện khoảng cách cho $n\\ge${gap}$. Có $${Math.min(a, b)}-${gap}+1=${Math.min(a, b) - gap + 1}$ cách chọn $n$, mỗi cách cho một cặp.`,
        [Math.max(a, b) - gap + 1, 2 * (Math.min(a, b) - gap + 1), Math.min(a, b)]);
    }
    return numeric('Đếm các số nguyên nằm giữa hai điểm trên trục số',
      `Hai điểm trên trục số có tọa độ $-${a}$ và $${b}$. Có bao nhiêu điểm tọa độ nguyên nằm giữa hai điểm đó, kể cả điểm $0$?`,
      a + b - 1,
      `Các tọa độ được chọn bắt đầu từ $-${a - 1}$ và kết thúc ở $${b - 1}$. Có $${a - 1}$ số âm, $${b - 1}$ số dương và thêm số $0$, tổng cộng $${a + b - 1}$ điểm.`,
      [a + b - 2, a + b, a + b + 1]);
  }

  function roundingBounds(r, invert = false) {
    if (invert) {
      const k = int(r, 2, 29), shift = pick(r, [-500, 500]);
      const thousands = 1000 * k, hundreds = thousands + shift;
      const left = Math.max(thousands - 500, hundreds - 50);
      const right = Math.min(thousands + 499, hundreds + 49);
      return numeric('Giao hai khoảng số nguyên có cùng kết quả làm tròn',
        `Một số tự nhiên khi làm tròn đến hàng nghìn được $${thousands}$ và khi làm tròn đến hàng trăm được $${hundreds}$. Tính tổng số nhỏ nhất và số lớn nhất thỏa mãn.`,
        left + right,
        `Làm tròn đến nghìn cho các số nguyên từ $${thousands - 500}$ tới $${thousands + 499}$. Làm tròn đến trăm cho khoảng từ $${hundreds - 50}$ tới $${hundreds + 49}$. Lấy phần chung, số nhỏ nhất là $${left}$ và lớn nhất là $${right}$. Tổng là $${left + right}$.`,
        [2 * left, 2 * right, left + right + 1]);
    }
    const base1 = 100 * int(r, 3, 25), base2 = 100 * int(r, 6, 31);
    const tail1 = int(r, 26, 44), tail2 = int(r, 26, 44);
    const a = base1 + tail1, b = base2 + tail2;
    const separate = 100 * (Math.round(a / 100) + Math.round(b / 100));
    const together = 100 * Math.round((a + b) / 100);
    return numeric('So sánh ước lượng bằng hai cách làm tròn',
      `Hai trường thu gom được lần lượt $${a}$ kg và $${b}$ kg giấy. Cách 1 làm tròn từng khối lượng đến hàng trăm rồi cộng. Cách 2 cộng hai khối lượng rồi làm tròn kết quả đến hàng trăm. Cách 1 sai lệch so với tổng thật nhiều hơn cách 2 bao nhiêu kilôgam?`,
      Math.abs(separate - a - b) - Math.abs(together - a - b),
      `Cách 1 được $${base1}+${base2}=${separate}$ kg. Tổng thật là $${a + b}$ kg, làm tròn đến hàng trăm được $${together}$ kg. Sai lệch của hai cách lần lượt là $${Math.abs(separate - a - b)}$ và $${Math.abs(together - a - b)}$ kg. Lấy hai số này trừ nhau, được $${Math.abs(separate - a - b) - Math.abs(together - a - b)}$ kg.`,
      [100, a + b - separate, Math.abs(together - a - b)]);
  }

  function empiricalRate(r, inverse = false) {
    const batch = 20 * int(r, 2, 9), a = int(r, 5, 9), b = int(r, 11, 15);
    const first = batch * a / 20, second = batch * b / 20;
    const total = first + second;
    const percentage = inverse ? 5 * a : 5 * b;
    const target = 5 * (a + b) / 2;
    if (inverse) {
      const shown = Number.isInteger(target) ? String(target) : target.toFixed(1).replace('.', '{,}');
      return numeric('Khôi phục số lần xuất hiện trong lượt thử thứ hai',
        `Trong một trò chơi, mỗi đợt có $${batch}$ lượt. Xác suất thực nghiệm của biến cố thắng sau đợt đầu là $${percentage}\\%$. Sau khi tính gộp cả hai đợt, xác suất thực nghiệm của biến cố thắng là $${shown}\\%$. Đợt hai có bao nhiêu lượt thắng?`,
        second,
        `Đợt đầu có $${batch}\\cdot${percentage}\\%=${first}$ lượt thắng. Cả hai đợt có $${2 * batch}$ lượt chơi, nên có $${2 * batch}\\cdot${shown}\\%=${total}$ lượt thắng. Đợt hai có $${total}-${first}=${second}$ lượt thắng.`,
        [first, total, batch - second]);
    }
    return numeric('Tính xác suất thực nghiệm của kết quả không xuất hiện',
      `Một bạn gieo xúc xắc $${batch}$ lần, trong đó có $${second}$ lần xuất hiện mặt chẵn. Xác suất thực nghiệm của biến cố xuất hiện mặt lẻ bằng bao nhiêu phần trăm?`,
      100 - percentage,
      `Mỗi lượt cho kết quả chẵn hoặc lẻ. Vậy có $${batch}-${second}=${batch - second}$ lần xuất hiện mặt lẻ. Chia cho số lần gieo rồi đổi sang phần trăm, được $\\dfrac{${batch - second}}{${batch}}\\cdot100\\%=${100 - percentage}\\%$.`,
      [percentage, batch - second, 50]);
  }

  function indexedRationals(r, reverse = false) {
    const d = int(r, 3, 9), a = int(r, 1, 6), b = int(r, 2, 8);
    const lower = -a * d, upper = b * d;
    if (reverse) {
      return numeric('Đếm phân số có mẫu cố định sau khi loại các số nguyên',
        `Có bao nhiêu số hữu tỉ không nguyên viết được dưới dạng $\\dfrac{n}{${d}}$ với $n\\in\\mathbb Z$, nằm giữa $-${a}$ và $${b}$?`,
        (a + b) * (d - 1),
        `Trên mỗi khoảng giữa hai số nguyên liên tiếp, đúng $${d - 1}$ điểm chia trong có dạng $\\dfrac{n}{${d}}$, vì nhân hai đầu mút với $${d}$ thì chúng cách nhau $${d}$ đơn vị. Từ $-${a}$ đến $${b}$ gồm $${a + b}$ khoảng như thế. Mỗi tử số cho một số riêng biệt, nên có $${a + b}\\cdot${d - 1}=${(a + b) * (d - 1)}$ số phù hợp.`,
        [upper - lower - 1, upper - lower, (a + b - 1) * (d - 1)]);
    }
    return numeric('Liệt kê các số hữu tỉ giữa hai mốc khi đã cố định mẫu số',
      `Có bao nhiêu số hữu tỉ dạng $\\dfrac{n}{${d}}$ với $n\\in\\mathbb Z$ lớn hơn $-${a}$ và nhỏ hơn $${b}$?`,
      upper - lower - 1,
      `Viết $-${a}=${f(lower, d)}$ và $${b}=${f(upper, d)}$. Vì mẫu dương bằng nhau, tử số $n$ chạy từ $${lower + 1}$ đến $${upper - 1}$. Số giá trị là $${upper - 1}-(${lower + 1})+1=${upper - lower - 1}$.`,
      [upper - lower, upper - lower + 1, a + b - 1]);
  }

  function recurringDigits(r, sum = false) {
    const a = int(r, 2, 8), b = int(r, 1, a - 1), c = int(r, a + 1, 9), cycles = int(r, 3, 18);
    const extra = int(r, 1, 2), places = 3 * cycles + extra + 1;
    if (sum) {
      const head = int(r, 1, 9);
      const tail = extra === 1 ? a : a + b;
      return numeric('Tính tổng chữ số của phần thập phân có một chữ số đứng trước chu kỳ',
        `Viết số thập phân $0{,}${head}\\overline{${a}${b}${c}}$ theo dạng vô hạn tuần hoàn. Tính tổng của $${places}$ chữ số đầu tiên sau dấu phẩy.`,
        head + cycles * (a + b + c) + tail,
        `Bỏ riêng chữ số đầu $${head}$. Trong $${places - 1}$ chữ số kế tiếp có $${cycles}$ chu kỳ đủ ba chữ số và còn $${extra}$ chữ số bắt đầu chu kỳ mới. Tổng cần tìm là $${head}+${cycles}\\cdot(${a}+${b}+${c})+${tail}=${head + cycles * (a + b + c) + tail}$.`,
        [cycles * (a + b + c) + tail, head + cycles * (a + b + c), head + (cycles + 1) * (a + b + c)]);
    }
    const digit = [c, a, b][places % 3];
    return numeric('Tìm chữ số ở một vị trí xa trong số thập phân tuần hoàn',
      `Trong số thập phân $0{,}\\overline{${a}${b}${c}}$, chữ số ở vị trí thứ $${places}$ sau dấu phẩy là chữ số nào?`,
      digit,
      `Chu kỳ có ba chữ số. Chia $${places}$ cho $3$ được dư $${places % 3}$. Số dư $1,2$ tương ứng với vị trí thứ nhất, thứ hai của chu kỳ. Dư $0$ ứng với vị trí thứ ba. Do đó chữ số cần tìm là $${digit}$.`,
      [a, b, c, 0]);
  }

  function parallelAngles(r, sum = false) {
    const a = int(r, 1, 5), x = int(r, 15, 28), angle = 2 * x + a;
    if (sum) {
      const offset = 180 - 5 * x - a;
      return numeric('Tìm góc trong cùng phía khi cả hai số đo chưa biết',
        `Hai đường thẳng song song cắt một đường thẳng thứ ba. Hai góc trong cùng phía có số đo $(2x+${a})^\\circ$ và $(3x+${offset})^\\circ$. Tìm hiệu giữa góc lớn và góc nhỏ theo độ.`,
        180 - 2 * angle,
        `Hai góc trong cùng phía bù nhau, nên $2x+${a}+3x+${offset}=180$. Suy ra $5x=${5 * x}$ và $x=${x}$. Hai góc lần lượt đo $${angle}^\\circ$ và $${180 - angle}^\\circ$. Lấy góc lớn trừ góc nhỏ, được $${180 - 2 * angle}^\\circ$.`,
        [angle, 180 - angle, 90 - angle]);
    }
    return numeric('Dùng góc so le trong để xác định một số đo góc',
      `Hai đường thẳng song song cắt một đường thẳng thứ ba. Một cặp góc so le trong có số đo $(2x+${a})^\\circ$ và $${angle}^\\circ$. Góc kề bù với góc có số đo $(2x+${a})^\\circ$ bằng bao nhiêu độ?`,
      180 - angle,
      `Hai góc so le trong bằng nhau vì hai đường thẳng song song. Vậy góc $(2x+${a})^\\circ$ đo $${angle}^\\circ$. Góc kề bù với nó đo $180^\\circ-${angle}^\\circ=${180 - angle}^\\circ$.`,
      [angle, x, 90 - angle]);
  }

  function expressionComparisons(r, solve = false) {
    const a = int(r, 2, 9), b = int(r, 2, 9), t = int(r, 2, 7);
    const p = a - b, q = a + b;
    if (solve) {
      return numeric('Khôi phục hai hệ số từ giá trị của biểu thức ở hai số đối nhau',
        `Cho $P(x)=mx+n$. Biết $P(-${t})=${b - a * t}$ và $P(${t})=${b + a * t}$. Tính $P(${t + 1})$.`,
        b + a * (t + 1),
        `Thay $x=-${t}$ và $x=${t}$, ta có $-${t}m+n=${b - a * t}$ và $${t}m+n=${b + a * t}$. Cộng hai đẳng thức, được $2n=${2 * b}$, nên $n=${b}$. Lấy đẳng thức sau trừ đẳng thức trước, được $${2 * t}m=${2 * t * a}$, nên $m=${a}$. Do đó $P(${t + 1})=${b + a * (t + 1)}$.`,
        [b + a * t, a + b, a + b * (t + 1)]);
    }
    return numeric('So sánh giá trị của một biểu thức ở hai số đối nhau',
      `Cho $P(x)=${a}x^2-${b}x+${t}$. Tính $P(-1)-P(1)$.`,
      2 * b,
      `Thay $x=-1$, được $P(-1)=${a}+${b}+${t}=${q + t}$. Thay $x=1$, được $P(1)=${a}-${b}+${t}=${p + t}$. Lấy hai giá trị trừ nhau, được $${2 * b}$.`,
      [a + b, -2 * b, 2 * a]);
  }

  function triangleMidline(r, inverse = false) {
    const a = int(r, 3, 10), b = a + int(r, 1, 4), c = b + int(r, 1, a - 1), k = int(r, 1, 6);
    const ab = 2 * a * k, ac = 2 * b * k, bc = 2 * c * k;
    const perimeter = ab + ac + bc;
    const layout = 'Cho tam giác $ABC$, với $M$ và $N$ lần lượt là trung điểm của $AB$ và $AC$.';
    if (inverse) {
      return numeric('Tìm chu vi tam giác từ chu vi hình thang do đường trung bình tạo ra',
        layout + ` Biết chu vi hình thang $MBCN$ bằng $${(a + b + 3 * c) * k}$ cm và $MN=${c * k}$ cm. Tính chu vi tam giác $ABC$ theo xentimét.`,
        perimeter,
        `Đường trung bình $MN$ bằng nửa $BC$, nên $BC=${bc}$ cm. Từ chu vi hình thang, $MB+NC=${(a + b + 3 * c) * k}-${bc}-${c * k}=${(a + b) * k}$ cm. Vì $AB=2MB$ và $AC=2NC$, chu vi tam giác bằng $2\\cdot${(a + b) * k}+${bc}=${perimeter}$ cm.`,
        [(a + b + 3 * c) * k, 2 * (a + b + 3 * c) * k, perimeter - c * k]);
    }
    return numeric('Tìm đoạn trung bình bằng chu vi cùng độ dài hai cạnh',
      layout + ` Biết $AB=${ab}$ cm, $AC=${ac}$ cm và chu vi tam giác $ABC$ bằng $${perimeter}$ cm. Tính $MN$ theo xentimét.`,
      c * k,
      `Lấy chu vi trừ $AB$ và $AC$ được $BC=${perimeter}-${ab}-${ac}=${bc}$ cm. Vì $M$ và $N$ là trung điểm, $MN$ là đường trung bình nên $MN=BC:2=${c * k}$ cm.`,
      [bc, a * k, b * k]);
  }

  function graphValues(r, inverse = false) {
    const h = int(r, 2, 12), k = int(r, 2, 11), d = int(r, 1, 4);
    if (inverse) {
      return numeric('Dùng hai điểm có cùng tung độ để nhận ra trục đối xứng của đồ thị',
        `Đồ thị hàm số $y=|x-a|+b$ đi qua hai điểm có hoành độ lần lượt là $${h - d}$ và $${h + d}$, cùng tung độ $${k + d}$. Tính tung độ của điểm trên đồ thị có hoành độ $0$.`,
        h + k,
        `Hai hoành độ phân biệt cho cùng tung độ nên chúng cách $a$ các khoảng bằng nhau. Vì vậy $a$ là trung điểm của $${h - d}$ và $${h + d}$, tức $a=${h}$. Từ một trong hai điểm, $${d}+b=${k + d}$, nên $b=${k}$. Tại $x=0$, tung độ bằng $|0-${h}|+${k}=${h + k}$.`,
        [h, k, h + k + d]);
    }
    return numeric('So sánh hai tung độ từ hoành độ đã biết',
      `Đồ thị hàm số $y=|x-${h}|+${k}$ có hai điểm $A,B$ với hoành độ $${h - d}$ và $${h + 2 * d}$. Tung độ của $B$ hơn tung độ của $A$ bao nhiêu đơn vị?`,
      d,
      `Tung độ của $A$ bằng $|${h - d}-${h}|+${k}=${k + d}$. Tung độ của $B$ bằng $|${h + 2 * d}-${h}|+${k}=${k + 2 * d}$. Hiệu hai tung độ bằng $${d}$.`,
      [2 * d, 3 * d, k + d]);
  }

  function intersectingLines(r, inverse = false) {
    const a = int(r, 2, 8), b = int(r, 1, 9), x = int(r, 2, 10), gap = int(r, 1, inverse ? a - 1 : 6);
    if (inverse) {
      const y = a * x + b;
      return numeric('Tìm hệ số từ hai biểu thức của tung độ giao điểm',
        `Cho hai đồ thị $y=${a}x+${b}$ và $y=mx+${b + gap * x}$. Giao điểm của chúng có hoành độ $${x}$. Tính tổng hệ số $m$ và tung độ của giao điểm.`,
        a - gap + y,
        `Tại hoành độ $${x}$, đồ thị thứ nhất cho tung độ $${a}\\cdot${x}+${b}=${y}$. Giao điểm cũng thuộc đồ thị thứ hai nên $${x}m+${b + gap * x}=${y}$. Suy ra $m=${a - gap}$ và tổng là $${y}+ (${a - gap})=${a - gap + y}$.`,
        [y, a + gap + y, a - gap + x]);
    }
    return numeric('Tìm tung độ giao điểm của hai đồ thị hàm số bậc nhất',
      `Hai đồ thị $y=${a + gap}x+${b}$ và $y=${a}x+${b + gap * x}$ cắt nhau. Tung độ giao điểm là bao nhiêu?`,
      (a + gap) * x + b,
      `Tại giao điểm, $${a + gap}x+${b}=${a}x+${b + gap * x}$. Chuyển vế cho $${gap}x=${gap * x}$, nên hoành độ bằng $${x}$. Thay vào một trong hai hàm số, ta được tung độ $${(a + gap) * x + b}$.`,
      [x, a * x + b, (a + gap) * x]);
  }

  function favourableTickets(r, inverse = false) {
    const p = int(r, 2, 6), q = int(r, 3, 8), n = int(r, 7, 12);
    if (inverse) {
      const red = p + q, good = p * (red - 1) + q * p;
      return numeric('Đếm cặp kết quả thuận lợi có giao nhau để tính xác suất',
        `Một túi có $${n}$ thẻ xanh và $${red}$ thẻ đỏ phân biệt. Trong các thẻ đỏ có đúng $${p}$ thẻ gắn sao. Rút liên tiếp hai thẻ mà không trả lại. Kết quả ghi theo thứ tự rút. Có bao nhiêu kết quả thuận lợi cho biến cố “hai thẻ đều đỏ và có ít nhất một thẻ gắn sao”?`,
        good,
        `Nếu thẻ đầu có sao, có $${p}$ cách chọn thẻ đầu và $${red - 1}$ cách chọn thẻ đỏ còn lại. Nếu thẻ đầu đỏ nhưng không có sao, có $${q}$ cách chọn thẻ đầu và $${p}$ cách chọn thẻ thứ hai. Hai trường hợp tách biệt, nên có $${p}\\cdot${red - 1}+${q}\\cdot${p}=${p * (red - 1) + q * p}$ kết quả thuận lợi.`,
        [p * (red - 1), 2 * p * q, red * (red - 1)]);
    }
    const total = 10 * (p + q);
    return numeric('Tính xác suất từ số thẻ thuận lợi và tổng số thẻ',
      `Trong một hộp có $${10 * p}$ thẻ xanh, $${5 * q}$ thẻ đỏ và $${5 * q}$ thẻ vàng, tất cả cùng kích thước. Rút ngẫu nhiên một thẻ. Nếu xác suất rút thẻ xanh là $\\dfrac{${10 * p}}{n}$ thì mẫu số $n$ chưa rút gọn bằng bao nhiêu?`,
      total,
      `Mỗi thẻ cho một kết quả đồng khả năng. Có $${10 * p}$ kết quả thuận lợi. Tổng số kết quả là $${10 * p}+${5 * q}+${5 * q}=${total}$, nên mẫu số được hỏi là $${total}$.`,
      [10 * p + 5 * q, 10 * p, 10 * (p + 2 * q)]);
  }

  function systemCheck(r, inverse = false) {
    const x = int(r, 2, 8), y = int(r, 2, 9), a = int(r, 2, 7), b = int(r, 2, 8);
    if (inverse) {
      const first = a * x + b * y, second = a * x - b * y;
      return numeric('Xác định hệ số của hai phương trình từ nghiệm chung',
        `Cặp số $(${x};${y})$ là nghiệm của hệ $\\begin{cases}mx+ny=${first}\\\\mx-ny=${second}\\end{cases}$. Tính $mn$.`,
        a * b,
        `Thay cặp số vào cả hai phương trình, ta có $${x}m+${y}n=${first}$ và $${x}m-${y}n=${second}$. Cộng hai đẳng thức cho $${2 * x}m=${first + second}$, suy ra $m=${a}$. Lấy đẳng thức đầu trừ đẳng thức sau cho $${2 * y}n=${first - second}$, suy ra $n=${b}$. Vậy $mn=${a * b}$.`,
        [a + b, first, first - second]);
    }
    return numeric('Kiểm tra điều kiện cho trước để một cặp số là nghiệm của hệ',
      `Biết $(${x};${y})$ là nghiệm của hệ $\\begin{cases}${a}x+${b}y=${a * x + b * y}\\\\${a}x-y=c\\end{cases}$. Tìm $c$.`,
      a * x - y,
      `Thay vào phương trình thứ nhất, vế trái là $${a}\\cdot${x}+${b}\\cdot${y}=${a * x + b * y}$, nên phương trình này thỏa. Phương trình thứ hai cũng phải đúng, tức $c=${a}\\cdot${x}-${y}=${a * x - y}$.`,
      [a * x + y, a * y - x, a * (x - y)]);
  }

  function radicalMultiplication(r, inverse = false) {
    const a = int(r, 2, 8), b = int(r, 2, 7), d = pick(r, [2, 3, 5, 7, 11, 13]);
    if (inverse) {
      const p = int(r, 2, 5);
      return numeric('Dùng phép khai căn của tích để tìm số dưới căn',
        `Tìm số dương $x$ sao cho $\\dfrac{\\sqrt{${a * a * d}x}}{\\sqrt{${p * p * d}}}=${a * b}$.`,
        (p * b) ** 2,
        `Các số dưới dấu căn đều dương. Tách nhân tử chính phương và rút gọn $\\sqrt{${d}}$, vế trái trở thành $\\dfrac{${a}\\sqrt{x}}{${p}}$. Suy ra $\\sqrt{x}=${p * b}$ và $x=${(p * b) ** 2}$.`,
        [p * b, (a * b) ** 2, (p * b) ** 2 * d]);
    }
    return numeric('Rút gọn một tích hai căn chứa cùng một nhân tử',
      `Tính $\\sqrt{${a * a * d}}\\cdot\\sqrt{${b * b * d}}$.`,
      a * b * d,
      `Tách nhân tử chính phương, hai căn lần lượt bằng $${a}\\sqrt{${d}}$ và $${b}\\sqrt{${d}}$. Tích của chúng là $${a}\\cdot${b}\\cdot${d}=${a * b * d}$.`,
      [a * b, (a + b) * d, a * b * d * d]);
  }

  function acuteTriangle(r, inverse = false) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 2, 8);
    if (inverse) {
      return numeric('Dùng tỉ số lượng giác và hiệu hai cạnh để tìm chu vi',
        `Tam giác $ABC$ vuông tại $A$ có $\\tan B=${f(a, b)}$. Cạnh huyền dài hơn cạnh góc vuông đối diện góc $B$ đúng $${(c - a) * k}$ cm. Tính chu vi tam giác theo xentimét.`,
        (a + b + c) * k,
        `Vì $\\tan B=AC/AB=${f(a, b)}$, đặt $AC=${a}t$ và $AB=${b}t$ với $t>0$. Theo Pythagore, $BC=${c}t$. Điều kiện $BC-AC=${(c - a) * k}$ cho $t=${k}$. Chu vi là $${a * k}+${b * k}+${c * k}=${(a + b + c) * k}$ cm.`,
        [(a + b) * k, (b + c) * k, (a + b + c) * (k + 1)]);
    }
    return numeric('Tính một cạnh từ tang của góc nhọn và cạnh đã biết',
      `Tam giác $ABC$ vuông tại $A$ có $AB=${b * k}$ cm và $\\tan B=${f(a, b)}$. Tính $AC+AB$ theo xentimét.`,
      (a + b) * k,
      `Tỉ số $\\tan B$ bằng cạnh đối $AC$ chia cho cạnh kề $AB$. Vậy $AC=${b * k}\\cdot${f(a, b)}=${a * k}$ cm, nên tổng hai cạnh góc vuông bằng $${(a + b) * k}$ cm.`,
      [c * k, a * k, (a + b + c) * k]);
  }

  function evenParabola(r, inverse = false) {
    const a = int(r, 2, 8), u = int(r, 2, 7), v = int(r, 2, 9);
    const height = a * u * u;
    if (inverse) {
      const answer = Math.min(u, v) + v - 1;
      return numeric('Khôi phục hệ số rồi đếm các điểm nguyên trong một phần của parabol',
        `Đồ thị $y=ax^2$ đi qua điểm $(${u};${height})$. Có bao nhiêu điểm trên đồ thị có hoành độ nguyên lớn hơn $-${u}$ và có tung độ nhỏ hơn $${a * v * v}$?`,
        answer,
        `Thay điểm đã biết vào, được $a=${height}:${u * u}=${a}$. Điều kiện tung độ tương đương $x^2\\lt${v * v}$ hay $-${v}\\lt x\\lt${v}$. Kết hợp với $x\\gt-${u}$, các hoành độ nguyên từ $${1 - Math.min(u, v)}$ đến $${v - 1}$ đều thoả mãn. Mỗi hoành độ cho đúng một điểm, nên có $${Math.min(u, v) + v - 1}$ điểm.`,
        [answer + 1, 2 * v, v]);
    }
    return numeric('Dùng hai điểm trên đồ thị bậc hai để liên hệ các tung độ',
      `Đồ thị $y=ax^2$ đi qua điểm $A(${u};${height})$ và điểm $B$ có hoành độ $-${u + v}$. Tính tung độ của $B$.`,
      a * (u + v) ** 2,
      `Vì $A$ thuộc đồ thị, $${height}=a\\cdot${u * u}$, nên $a=${a}$. Thay hoành độ của $B$ vào, được $y=${a}\\cdot(-${u + v})^2=${a * (u + v) ** 2}$.`,
      [height, a * (u - v) ** 2, a * (u + v)]);
  }

  return {
    'g6/writing-natural-numbers': { VD: reversedDigits, VDC: (r) => reversedDigits(r, true) },
    'g6/set-of-integers': { VD: integerPositions, VDC: (r) => integerPositions(r, true) },
    'g6/rounding-and-estimating': { VD: roundingBounds, VDC: (r) => roundingBounds(r, true) },
    'g6/outcomes-and-events': { VD: empiricalRate, VDC: (r) => empiricalRate(r, true) },
    'g7/set-of-rational-numbers': { VD: indexedRationals, VDC: (r) => indexedRationals(r, true) },
    'g7/recurring-decimals': { VD: recurringDigits, VDC: (r) => recurringDigits(r, true) },
    'g7/identifying-parallel-lines': { VD: parallelAngles, VDC: (r) => parallelAngles(r, true) },
    'g7/algebraic-expressions': { VD: expressionComparisons, VDC: (r) => expressionComparisons(r, true) },
    'g8/triangle-midline': { VD: triangleMidline, VDC: (r) => triangleMidline(r, true) },
    'g8/intro-functions-graphs': { VD: graphValues, VDC: (r) => graphValues(r, true) },
    'g8/linear-functions-graphs': { VD: intersectingLines, VDC: (r) => intersectingLines(r, true) },
    'g8/possible-favourable-outcomes': { VD: favourableTickets, VDC: (r) => favourableTickets(r, true) },
    'g9/simultaneous-equations-intro': { VD: systemCheck, VDC: (r) => systemCheck(r, true) },
    'g9/square-roots-multiply-divide': { VD: radicalMultiplication, VDC: (r) => radicalMultiplication(r, true) },
    'g9/acute-angle-trig-ratios': { VD: acuteTriangle, VDC: (r) => acuteTriangle(r, true) },
    'g9/function-y-equals-ax2': { VD: evenParabola, VDC: (r) => evenParabola(r, true) }
  };
};
