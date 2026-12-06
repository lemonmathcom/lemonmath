'use strict';

const { Q } = require('../assets/tools/exgen.js');

const int = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
const pick = (r, values) => values[int(r, 0, values.length - 1)];
const f = (n, d) => '\\dfrac{' + n + '}{' + d + '}';
const paren = (n) => n < 0 ? '(' + n + ')' : String(n);

function numeric(dang, q, ans, expl, ds = [ans - 2, ans - 1, ans + 1, ans + 2]) {
  return { dang, q, ans, expl, ds, signed: true };
}

function probability(dang, q, n, d, expl) {
  const tex = (a) => {
    const { n: top, d: bottom } = Q(a, d);
    return bottom === 1 ? String(top) : f(top, bottom);
  };
  return {
    dang, q, ans: tex(n), expl: expl + ` Vậy xác suất là $${tex(n)}$.`,
    ds: [-2, -1, 1, 2, 3].map((delta) => n + delta).filter((value) => value >= 0 && value <= d).map(tex)
  };
}

function fractions(r, inverse = false) {
  const a = int(r, 4, 10), b = int(r, 2, a - 2), unit = int(r, 3, 12);
  const whole = a * b * unit, first = b * unit, second = (a - 1) * unit, gap = second - first;
  const situation = `Ngày đầu, Mai đọc $${f(1, a)}$ số trang của một cuốn sách. Ngày thứ hai, Mai đọc $${f(1, b)}$ số trang còn lại.`;
  if (inverse) {
    return numeric('Khôi phục tổng số trang từ chênh lệch hai ngày', situation + ` Ngày thứ hai đọc nhiều hơn ngày đầu $${gap}$ trang. Cuốn sách có bao nhiêu trang?`, whole,
      `Chia cuốn sách thành $${a * b}$ phần bằng nhau. Ngày đầu đọc $${b}$ phần, còn $${b * (a - 1)}$ phần. Ngày thứ hai đọc $${a - 1}$ phần. Hiệu $${a - 1}-${b}=${a - 1 - b}$ phần ứng với $${gap}$ trang, nên một phần có $${unit}$ trang. Số trang cả cuốn là $${a * b}\\cdot${unit}=${whole}$.`,
      [whole - second, whole - first - second, gap * a * b]);
  }
  return numeric('Tính phần còn lại sau hai lần lấy phân số', situation + ` Cuốn sách có $${whole}$ trang. Sau hai ngày còn bao nhiêu trang chưa đọc?`, whole - first - second,
    `Ngày đầu đọc $${whole}:${a}=${first}$ trang, còn $${whole - first}$ trang. Ngày thứ hai đọc $${whole - first}:${b}=${second}$ trang. Vậy còn $${whole}-${first}-${second}=${whole - first - second}$ trang.`,
    [whole - first, whole - second, first + second]);
}

function discount(r, inverse = false) {
  const base = int(r, 3, 18) * 200, p = pick(r, [10, 20, 30, 40]), q = pick(r, [5, 10, 15, 20]), ship = int(r, 12, 45);
  const afterFirst = base * (100 - p) / 100, afterSecond = afterFirst * (100 - q) / 100, total = afterSecond + ship;
  const situation = `Một cửa hàng giảm giá niêm yết của một món đồ $${p}\\%$, rồi giảm tiếp $${q}\\%$ trên giá sau lần giảm đầu. Phí giao hàng là $${ship}$ nghìn đồng.`;
  if (inverse) {
    return numeric('Tìm giá niêm yết từ tiền thực trả', situation + ` Người mua trả tất cả $${total}$ nghìn đồng. Giá niêm yết là bao nhiêu nghìn đồng?`, base,
      `Trừ phí giao hàng, hai lần giảm cho giá $${total}-${ship}=${afterSecond}$ nghìn đồng. Số này bằng $${100 - q}\\%$ của giá sau lần đầu, nên giá sau lần đầu là $${afterSecond}\\cdot100:${100 - q}=${afterFirst}$ nghìn đồng. Tương tự, giá niêm yết là $${afterFirst}\\cdot100:${100 - p}=${base}$ nghìn đồng.`,
      [afterFirst, afterSecond, base + ship]);
  }
  return numeric('Tính giá sau hai lần giảm và phí giao hàng', situation + ` Món đồ có giá niêm yết $${base}$ nghìn đồng. Tổng số tiền phải trả là bao nhiêu nghìn đồng?`, total,
    `Sau lần đầu còn $${100 - p}\\%$ giá niêm yết, tức $${afterFirst}$ nghìn đồng. Sau lần tiếp theo còn $${100 - q}\\%$ của $${afterFirst}$, tức $${afterSecond}$ nghìn đồng. Cộng phí giao hàng, được $${total}$ nghìn đồng.`,
    [afterFirst, afterSecond, afterFirst + ship]);
}

function divisibility(r) {
  const [a, b] = pick(r, [[3, 5], [4, 7], [5, 6], [5, 8], [7, 9]]);
  const start = int(r, 1, b - 1) * a, rem = start % b, cycle = a * b;
  const lower = int(r, 1, 4) * cycle + int(r, 1, cycle - 1);
  const upper = lower + int(r, 3, 7) * cycle + int(r, 1, cycle - 1);
  const first = start + cycle * Math.ceil((lower - start) / cycle), last = start + cycle * Math.floor((upper - start) / cycle);
  return numeric('Đếm bội có đồng thời hai điều kiện chia', `Có bao nhiêu số tự nhiên từ $${lower}$ đến $${upper}$ (kể cả hai đầu mút) vừa chia hết cho $${a}$, vừa chia cho $${b}$ dư $${rem}$?`,
    (last - first) / cycle + 1,
    `Số $${start}$ thỏa mãn vì là bội của $${a}$ và chia cho $${b}$ dư $${rem}$. Hiệu giữa hai số thỏa mãn chia hết cho cả $${a}$ và $${b}$, nên chia hết cho BCNN là $${cycle}$. Cộng hay trừ một bội của $${cycle}$ cũng giữ cả hai điều kiện. Trong đoạn đã cho, số đầu là $${first}$ và số cuối là $${last}$. Có $(${last}-${first}):${cycle}+1=${(last - first) / cycle + 1}$ số.`);
}

function triangleSides(r) {
  const d = int(r, 2, 8), bound = int(r, 3, 10);
  const a = d + int(r, 2, bound), perimeter = a + d + 2 * int(r, a + 1, a + bound);
  const first = a + 1, last = (perimeter - a - d) / 2;
  return numeric('Đếm cách chọn cạnh nguyên thỏa điều kiện chu vi', `Một tam giác có ba cạnh nguyên dương, cạnh ngắn nhất dài $${a}$ cm. Hai cạnh còn lại đều dài hơn cạnh ngắn nhất và chênh nhau $${d}$ cm. Có bao nhiêu bộ độ dài cạnh khác nhau có chu vi không quá $${perimeter}$ cm?`, last - first + 1,
    `Gọi hai cạnh còn lại là $x$ và $x+${d}$, nên $x\\ge${first}$. Bất đẳng thức tam giác cho $${a}+x>x+${d}$, đúng vì $${a}>${d}$. Điều kiện chu vi là $${a}+${d}+2x\\le${perimeter}$, tức $x\\le${last}$. Có $${last}-${first}+1=${last - first + 1}$ giá trị nguyên của $x$.`);
}

function marbleRatio(r, inverse = false) {
  const turn = int(r, 3, 8), rest = int(r, 4, 13), add = int(r, 2, 9);
  const red = turn * rest, blue = rest + add, total = red + blue;
  const finalBlue = blue - add;
  if (inverse) {
    return numeric('Tìm số bi ban đầu từ hai xác suất', `Một hộp chỉ có bi đỏ và bi xanh cùng kích thước. Khi rút ngẫu nhiên một viên, xác suất rút bi đỏ là $${f(red, total)}$. Nếu bỏ đi đúng $${add}$ viên xanh, xác suất rút bi đỏ trở thành $${f(turn, turn + 1)}$. Ban đầu hộp có bao nhiêu viên bi?`, total,
      `Sau khi bỏ, số bi đỏ gấp $${turn}$ lần số bi xanh. Gọi số bi xanh còn lại là $x$, số bi đỏ là $${turn}x$ và số bi ban đầu là $${turn + 1}x+${add}$. Từ tỉ số ban đầu, $\\dfrac{${turn}x}{${turn + 1}x+${add}}=${f(red, total)}$. Nhân chéo và thu gọn được $x=${rest}$. Tổng ban đầu là $${turn + 1}\\cdot${rest}+${add}=${total}$ viên.`,
      [red, total - add, total + add]);
  }
  return probability('Tính xác suất sau khi thay đổi số kết quả thuận lợi',
    `Một hộp có $${red}$ viên bi đỏ và $${blue}$ viên bi xanh cùng kích thước. Bỏ $${add}$ viên xanh rồi rút ngẫu nhiên một viên. Xác suất rút bi xanh là bao nhiêu?`,
    finalBlue, total - add, `Còn $${blue}-${add}=${finalBlue}$ viên xanh trong tổng số $${total - add}$ viên. Mỗi viên có cùng khả năng được rút.`);
}

function rationalBalance(r) {
  const n = int(r, 2, 15), d = int(r, 3, 12), x = int(r, -18, -2), k = int(r, 2, 7);
  return numeric('Dùng thứ tự phép tính và chuyển vế với số hữu tỉ', `Tìm $x$ thỏa mãn $\\left(x+${f(n, d)}\\right)\\cdot${k}=${f(k * (x * d + n), d)}$.`, x,
    `Chia hai vế cho $${k}$, ta được $x+${f(n, d)}=${f(x * d + n, d)}$. Chuyển $${f(n, d)}$ sang vế phải và đổi dấu: $x=${f(x * d + n, d)}-${f(n, d)}=${x}$.`,
    [x + n, k * x, -x]);
}

function similarAreas(r, inverse = false) {
  const a = int(r, 2, 7), b = a + int(r, 1, 5), unit = int(r, 2, 9);
  const short = a * unit, long = b * unit;
  if (inverse) {
    const gap = long ** 2 - short ** 2;
    return numeric('Tìm kích thước hai hình đồng dạng từ hiệu diện tích', `Hai tấm biển hình vuông đồng dạng có tỉ số cạnh (nhỏ so với lớn) là $${f(a, b)}$. Tấm lớn có diện tích hơn tấm nhỏ $${gap}$ dm². Cạnh của tấm lớn dài bao nhiêu đề-xi-mét?`, long,
      `Viết cạnh hai tấm là $${a}k$ và $${b}k$, với $k>0$. Hiệu diện tích là $(${b}^2-${a}^2)k^2=${gap}$. Do đó $k^2=${unit ** 2}$, suy ra $k=${unit}$ và cạnh tấm lớn là $${b}\\cdot${unit}=${long}$ dm.`,
      [short, long - short, b * unit ** 2]);
  }
  return numeric('Dùng tỉ số đồng dạng để tính phần diện tích tăng thêm', `Một hình có diện tích $${short ** 2}$ cm² được phóng to với tỉ số đồng dạng $${f(b, a)}$. Diện tích tăng thêm bao nhiêu xăng-ti-mét vuông?`, long ** 2 - short ** 2,
    `Tỉ số diện tích bằng bình phương của tỉ số đồng dạng. Diện tích mới là $${short ** 2}\\cdot\\left(${f(b, a)}\\right)^2=${long ** 2}$ cm², tăng thêm $${long ** 2}-${short ** 2}=${long ** 2 - short ** 2}$ cm².`,
    [long ** 2, short ** 2, (long - short) ** 2]);
}

function factoring(r, repeated = false) {
  const a = int(r, 2, 11), b = a + int(r, 1, 10);
  if (repeated) {
    return numeric('Tìm tham số để có bình phương của nhân tử', `Với giá trị nào của $m$ thì $P(x)=(x+${a})^2-${b ** 2}+m(x+${a}-${b})$ bằng $(x+${a}-${b})^2$ với mọi $x$?`, -2 * b,
      `Dùng hiệu hai bình phương rồi đặt nhân tử chung, được $P(x)=(x+${a}-${b})(x+${a}+${b}+m)$. Muốn tích bằng $(x+${a}-${b})^2$ với mọi $x$, nhân tử thứ hai phải là $x+${a}-${b}$. So sánh hằng số cho $${b}+m=-${b}$, vậy $m=${-2 * b}$.`,
      [2 * b, -b, -2 * a]);
  }
  const k = int(r, 2, 8);
  return numeric('Tìm nghiệm sau khi đặt nhân tử chung và dùng hằng đẳng thức', `Tìm giá trị dương của $x$ để $${k}(x+${a})^2-${k * b ** 2}=0$.`, b - a,
    `Đặt $${k}$ làm nhân tử chung, rồi dùng hiệu hai bình phương: $${k}(x+${a}-${b})(x+${a}+${b})=0$. Hai nghiệm là $${b - a}$ và $${-b - a}$. Nghiệm dương là $${b - a}$.`,
    [b, a + b, -a - b]);
}

function moreTrials(r) {
  const total = 20 * int(r, 1, 5), success = total / 5 + int(r, 1, 8), added = 10 * int(r, 1, 5);
  const all = total + added, target = total / 5 + added / 2 + 1, rate = f(target, all);
  if (target - success < 1 || target - success > added) return null;
  return numeric('Suy ra số lần xảy ra biến cố từ xác suất thực nghiệm', `Trong $${total}$ lần gieo một đồng xu, An thu được $${success}$ lần mặt ngửa. An gieo tiếp $${added}$ lần. Sau hai lượt, xác suất thực nghiệm của mặt ngửa là $${rate}$. Lượt sau có bao nhiêu lần xuất hiện mặt ngửa?`,
    target - success,
    `Tổng số lần gieo là $${total}+${added}=${all}$. Tần suất $${rate}$ tương ứng với $${target}$ lần ngửa, nên lượt sau có $${target}-${success}=${target - success}$ lần ngửa.`,
    [target, target - success + 2, target + success]);
}

function compareTrials(r) {
  const total = 20 * int(r, 1, 5), success = total / 5 + int(r, 1, 8), added = 10 * int(r, 2, 6);
  const otherTotal = int(r, 28, 65), otherSuccess = Math.floor(otherTotal / 3) + int(r, -2, 4);
  const all = total + added, target = Math.floor(otherSuccess * all / otherTotal) + 1;
  if (target - success < 1 || target - success > added) return null;
  return numeric('So sánh hai xác suất thực nghiệm khi cỡ mẫu thay đổi',
    `An gieo đồng xu $${total}$ lần, được $${success}$ lần mặt ngửa. Bình gieo $${otherTotal}$ lần, được $${otherSuccess}$ lần mặt ngửa. Bình dừng lại, còn An gieo thêm $${added}$ lần. Trong lượt gieo thêm, An cần ít nhất bao nhiêu lần ngửa để xác suất thực nghiệm mặt ngửa của An tính trên cả hai lượt lớn hơn của Bình?`,
    target - success,
    `Sau lượt thêm, An có $${all}$ lần gieo. Gọi $s$ là tổng số lần ngửa của An. Muốn vượt Bình, phải có $${f('s', all)}>${f(otherSuccess, otherTotal)}$, tức $${otherTotal}s>${otherSuccess * all}$. Số nguyên nhỏ nhất thỏa mãn là $${target}$, vì $${otherTotal}\\cdot${target - 1}\\le${otherSuccess * all}$ và $${otherTotal}\\cdot${target}>${otherSuccess * all}$. Vậy lượt thêm cần ít nhất $${target}-${success}=${target - success}$ lần ngửa.`,
    [target, target - success - 1, target - success + 1]);
}

function seatBudget(r, discount = false) {
  const fee = int(r, 5, 20), full = int(r, 6, 17), sale = int(r, 3, full - 2), limit = int(r, 4, 8), extra = int(r, 2, 10);
  const cost = discount ? fee + full * limit + sale * extra : fee + full * extra;
  const left = int(r, 1, (discount ? sale : full) - 1), budget = cost + left;
  const scenario = `Một nhóm đi xem triển lãm, trả phí đặt chỗ chung $${fee}$ nghìn đồng. ${discount ? `Trong cùng một đơn, $${limit}$ vé đầu tiên giá $${full}$ nghìn đồng mỗi vé và các vé từ sau đó giá $${sale}$ nghìn đồng mỗi vé.` : `Mỗi vé có giá $${full}$ nghìn đồng.`}`;
  if (discount) {
    return numeric('Tìm số vé tối đa với giá theo hai mức', scenario + ` Nhóm có $${budget}$ nghìn đồng. Nhóm mua được nhiều nhất bao nhiêu vé?`, limit + extra,
      `Phí đặt chỗ và $${limit}$ vé đầu hết $${fee}+${full}\\cdot${limit}=${fee + full * limit}$ nghìn đồng. Mức này nằm trong ngân sách. Với $x$ vé thêm, phải có $${sale}x\\le${budget - fee - full * limit}$. Số nguyên lớn nhất thỏa điều kiện là $${extra}$, vì $${budget - fee - full * limit}=${sale}\\cdot${extra}+${left}$ với $${left}<${sale}$. Vậy mua tối đa $${limit + extra}$ vé.`);
  }
  return numeric('Dùng bất phương trình để tính số vé tối đa', scenario + ` Nhóm có $${budget}$ nghìn đồng. Nhóm mua được nhiều nhất bao nhiêu vé?`, extra,
    `Gọi số vé là $x$. Ta cần $${fee}+${full}x\\le${budget}$, tức $${full}x\\le${budget - fee}$. Vì $${budget - fee}=${full}\\cdot${extra}+${left}$ với $${left}<${full}$, số nguyên lớn nhất phù hợp là $${extra}$.`);
}

function annularSector(r, inverse = false) {
  const k = pick(r, [2, 3, 4, 6]), theta = 360 / k;
  const inner = k * int(r, 2, 9), gap = k * int(r, 1, 6), outer = inner + gap;
  const area = (outer ** 2 - inner ** 2) / k, edge = 2 * gap / k;
  const shape = `Một mảnh vành khuyên giới hạn bởi hai cung đồng tâm cùng chắn góc ở tâm $${theta}^\\circ$.`;
  if (inverse) {
    return numeric('Tìm bán kính từ diện tích và chênh lệch độ dài cung', shape + ` Diện tích mảnh là $${area}\\pi$ cm². Cung ngoài dài hơn cung trong $${edge}\\pi$ cm. Bán kính ngoài bằng bao nhiêu xăng-ti-mét?`, outer,
      `Góc chiếm $${f(1, k)}$ vòng tròn. Hiệu độ dài cung cho $R-r=${edge}\\cdot${k}:2=${gap}$ cm. Từ diện tích, $R^2-r^2=${area}\\cdot${k}$. Chia cho $R-r$ được $R+r=${outer + inner}$ cm. Cộng hai đẳng thức rồi chia đôi, được $R=${outer}$ cm.`,
      [inner, gap, outer + inner]);
  }
  return numeric('Tính diện tích một phần của vành khuyên', shape + ` Hai bán kính là $${inner}$ cm và $${outer}$ cm. Diện tích mảnh bằng $m\\pi$ cm². Tìm $m$.`, area,
    `Góc chiếm $${f(1, k)}$ vòng tròn. Diện tích cả vành khuyên là $\\pi(${outer}^2-${inner}^2)$. Nhân với $${f(1, k)}$, được $${area}\\pi$ cm².`,
    [outer ** 2 - inner ** 2, outer ** 2 / k, gap ** 2 / k]);
}

function twoDice(r, overlap = false) {
  const target = int(r, 4, 11), value = int(r, 1, Math.min(5, target - 2));
  const largest = Math.min(6, target - value), same = Number(2 * value <= target);
  if (overlap) {
    return probability('Đếm cặp kết quả bằng cách trừ phần giao',
      `Gieo hai con xúc xắc cân đối, phân biệt được. Tính xác suất để tổng số chấm không quá $${target}$ và có ít nhất một con xuất hiện mặt $${value}$ chấm.`,
      2 * largest - same, 36, `Có $36$ cặp kết quả đồng khả năng. Khi con thứ nhất ra $${value}$, con kia có $${largest}$ giá trị phù hợp. Đổi vai hai con cũng được $${largest}$ cặp. ${same ? `Cặp $(${value};${value})$ bị đếm hai lần, nên phải trừ đi một.` : `Cặp $(${value};${value})$ có tổng vượt $${target}$ nên hai danh sách không trùng.`} Có $${2 * largest - same}$ cặp thuận lợi.`);
  }
  const faces = pick(r, [4, 6, 8, 10]), first = Math.max(1, target - faces), last = Math.min(6, target - 1);
  if (first > last) return null;
  return probability('Đếm cặp kết quả có tổng xác định',
    `Gieo hai con xúc xắc cân đối và phân biệt được. Các mặt của con thứ nhất đánh số từ $1$ đến $6$, các mặt của con thứ hai từ $1$ đến $${faces}$. Tính xác suất để tổng hai số xuất hiện bằng $${target}$.`, last - first + 1, 6 * faces,
    `Có $6\\cdot${faces}=${6 * faces}$ cặp kết quả đồng khả năng. Nếu con thứ nhất ra số $i$ thì con thứ hai phải ra $${target}-i$. Từ $1\\le i\\le6$ và $1\\le${target}-i\\le${faces}$, ta có $${first}\\le i\\le${last}$. Có $${last - first + 1}$ cặp thuận lợi.`);
}

function twoResources(r) {
  const a = int(r, 3, 12), b = int(r, 3, 12), price = int(r, 4, 13);
  const materialA = a + 2 * b + 1, materialB = 2 * a + b + 1;
  return numeric('Tối ưu số nguyên dưới hai ràng buộc tuyến tính',
    `Một xưởng làm hai loại sản phẩm A và B. Mỗi sản phẩm A dùng một đơn vị gỗ và hai đơn vị kim loại. Mỗi sản phẩm B dùng hai đơn vị gỗ và một đơn vị kim loại. Xưởng có $${materialA}$ đơn vị gỗ, $${materialB}$ đơn vị kim loại. Bán mỗi sản phẩm thu $${price}$ nghìn đồng. Doanh thu lớn nhất là bao nhiêu nghìn đồng?`, price * (a + b),
    `Gọi $x,y$ là số sản phẩm A và B. Ta có $x+2y\\le${materialA}$ và $2x+y\\le${materialB}$. Cộng hai bất phương trình, được $3(x+y)\\le${materialA + materialB}=3\\cdot${a + b}+2$. Vì $x+y$ nguyên nên nhiều nhất là $${a + b}$. Phương án $x=${a}$, $y=${b}$ dùng $${materialA - 1}$ đơn vị gỗ và $${materialB - 1}$ đơn vị kim loại, đạt cận này. Doanh thu lớn nhất là $${price}\\cdot${a + b}=${price * (a + b)}$ nghìn đồng.`,
    [price * (a + b + 1), price * Math.max(a, b), price * (a + b - 1)]);
}

function bisectorOfLines(r) {
  const [a, b, k] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
  const x1 = -2 * int(r, 1, 9), x2 = 2 * int(r, 1, 10);
  const c = (-(a + b) * x2 - (a - b) * x1) / 2, d = -(a + b) * x2 - c;
  const constant = (x) => x === 0 ? '' : x < 0 ? String(x) : '+' + x;
  return numeric('Tìm các điểm trên trục hoành cách đều hai đường thẳng',
    `Trên trục $Ox$, hai điểm phân biệt có khoảng cách đến đường thẳng $${a}x+${b}y${constant(c)}=0$ bằng khoảng cách đến đường thẳng $${b}x+${a}y${constant(d)}=0$. Tính tổng hoành độ hai điểm đó.`, x1 + x2,
    `Với điểm $(x;0)$, hai khoảng cách có cùng mẫu số $\\sqrt{${a}^2+${b}^2}=${k}$. Do đó $|${a}x${constant(c)}|=|${b}x${constant(d)}|$. Hai biểu thức trong dấu giá trị tuyệt đối bằng nhau hoặc đối nhau. Trường hợp thứ nhất cho $(${a}-${b})x=${d - c}$, tức $x=${x1}$. Trường hợp thứ hai cho $(${a}+${b})x=${-c - d}$, tức $x=${x2}$. Tổng là $${x1}+${paren(x2)}=${x1 + x2}$.`,
    [x1, x2, x2 - x1]);
}

function trigSign(r) {
  const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
  const m = int(r, 2, 10), n = int(r, 2, 9);
  return numeric('Dùng dấu của góc tù và hệ thức lượng giác cơ bản',
    `Cho góc tù $\\alpha$ với $\\cos\\alpha=-${f(a, c)}$. Tính $${m * c}\\sin\\alpha+${n * c}\\cos\\alpha$.`, m * b - n * a,
    `Vì $0^\\circ<\\alpha<180^\\circ$, ta có $\\sin\\alpha>0$. Từ $\\sin^2\\alpha+\\cos^2\\alpha=1$, được $\\sin\\alpha=${f(b, c)}$. Thay hai giá trị vào biểu thức, ta có $${m}\\cdot${b}-${n}\\cdot${a}=${m * b - n * a}$.`,
    [m * b + n * a, -m * b - n * a, m * a - n * b]);
}

function telescope(r) {
  const a = int(r, 2, 7), b = int(r, 1, 8), multiple = int(r, 2, 12);
  const coefficient = a * (a + b) * multiple;
  return numeric('Tách phân thức để tính giới hạn của tổng',
    `Cho $u_n=\\sum_{k=1}^n ${f(coefficient, `(${a}k+${b})(${a}k+${a + b})`)}$. Tính $\\lim_{n\\to\\infty}u_n$.`, multiple,
    `Viết mỗi số hạng thành $${(a + b) * multiple}\\left(${f(1, a + 'k+' + b)}-${f(1, a + 'k+' + (a + b))}\\right)$. Trong tổng, phân thức thứ hai của một số hạng triệt tiêu với phân thức thứ nhất của số hạng kế tiếp. Còn $u_n=${(a + b) * multiple}\\left(${f(1, a + b)}-${f(1, a + 'n+' + (a + b))}\\right)$. Phân thức cuối tiến về $0$, nên giới hạn bằng $${multiple}$.`,
    [multiple * a, multiple * (a + b), coefficient]);
}

function continuous(r) {
  const a = int(r, 2, 8), left = -int(r, 1, 6), right = int(r, 2, 8), step = int(r, 2, 15);
  const slope = a * (left + right) + step, intercept = -a * left * right - left * step;
  return numeric('Xác định hai hệ số qua điều kiện liên tục tại hai điểm ghép',
    `Hàm số $f(x)$ bằng $${a}x^2$ khi $x\\le${left}$, bằng $mx+n$ khi $${left}<x<${right}$ và bằng $${a}x^2+${step * (right - left)}$ khi $x\\ge${right}$. Biết $f$ liên tục trên $\\mathbb R$. Tính $m+n$.`, slope + intercept,
    `Tính liên tục tại $${left}$ cho $${left}m+n=${a * left * left}$. Tại $${right}$, $${right}m+n=${a * right * right + step * (right - left)}$. Lấy phương trình sau trừ phương trình trước, được $${right - left}m=${(right - left) * slope}$, suy ra $m=${slope}$. Thế vào phương trình đầu, được $n=${intercept}$. Vậy $m+n=${slope + intercept}$.`,
    [slope, intercept, slope - intercept]);
}

function devices(r, three = false) {
  const a = int(r, 4, 9), b = int(r, 4, 9), c = int(r, 3, 8);
  if (three) {
    const count = a * b * (10 - c) + a * (10 - b) * c + (10 - a) * b * c;
    return probability('Tính xác suất đúng hai trong ba biến cố độc lập',
      `Ba thiết bị A, B, C hoạt động độc lập với nhau. Xác suất từng thiết bị hoàn thành một nhiệm vụ lần lượt là $${f(a, 10)}$, $${f(b, 10)}$ và $${f(c, 10)}$. Tính xác suất có đúng hai thiết bị hoàn thành.`, count, 1000,
      `Chia thành ba trường hợp rời nhau: chỉ C không hoàn thành, chỉ B không hoàn thành và chỉ A không hoàn thành. Nhân xác suất của các biến cố thành phần rồi cộng ba trường hợp, được $\\dfrac{${a}\\cdot${b}\\cdot${10 - c}+${a}\\cdot${10 - b}\\cdot${c}+${10 - a}\\cdot${b}\\cdot${c}}{1000}=${f(count, 1000)}$.`);
  }
  const failed = (10 - a) * (10 - b);
  return probability('Dùng biến cố đối để tính xác suất có ít nhất một lần thành công',
    `Hai thiết bị A và B hoạt động độc lập. Xác suất hoàn thành nhiệm vụ lần lượt là $${f(a, 10)}$ và $${f(b, 10)}$. Tính xác suất có ít nhất một thiết bị hoàn thành.`, 100 - failed, 100,
    `Biến cố đối là cả hai thiết bị đều không hoàn thành. Xác suất của nó là $${f(10 - a, 10)}\\cdot${f(10 - b, 10)}=${f(failed, 100)}$. Lấy $1$ trừ xác suất này.`);
}

function varianceFrequency(r) {
  const d = 2 * int(r, 1, 4), mid = int(r, 3 * d, 30), freq = int(r, 2, 9), factor = int(r, 2, 7);
  const low = mid - 3 * d / 2, groups = Array.from({ length: 3 }, (_, i) => '[' + (low + d * i) + ';' + (low + d * (i + 1)) + ')');
  const variance = Q(2 * d * d, 2 + factor), ans = freq * factor;
  return numeric('Tìm tần số còn thiếu từ phương sai ghép nhóm',
    `Một mẫu số liệu ghép nhóm có các nhóm $${groups.join(',\\ ')}$ với tần số tương ứng $${freq},m,${freq}$. Phương sai của mẫu ghép nhóm là $${f(variance.n, variance.d)}$. Tìm $m$.`, ans,
    `Ba giá trị đại diện là $${mid - d},${mid},${mid + d}$. Hai nhóm ngoài có cùng tần số nên số trung bình bằng $${mid}$ với mọi $m$. Tổng bình phương độ lệch, tính theo tần số, là $2\\cdot${freq}\\cdot${d}^2=${2 * freq * d * d}$. Chia cho cỡ mẫu được $\\dfrac{${2 * freq * d * d}}{${2 * freq}+m}=${f(variance.n, variance.d)}$. Giải ra $m=${ans}$.`,
    [freq * (factor + 2), factor, freq * (factor - 1)]);
}

function priorProbability(r) {
  const a = int(r, 2, 6), b = a + int(r, 1, 3), share = int(r, 2, 8);
  const posterior = Q(a * share, a * share + b * (10 - share));
  const { n, d } = posterior;
  const scale = d * a - n * (a - b);
  return probability('Tìm tỉ lệ ban đầu từ xác suất có điều kiện',
    `Một kho chỉ chứa hàng từ xưởng A và B. Xác suất sản phẩm bị lỗi nếu đến từ A là $${f(a, 10)}$ và nếu đến từ B là $${f(b, 10)}$. Lấy ngẫu nhiên một sản phẩm trong kho. Biết sản phẩm được lấy bị lỗi, xác suất nó đến từ A là $${f(n, d)}$. Tính xác suất một sản phẩm lấy ngẫu nhiên đến từ A, trước khi biết tình trạng của nó.`, share, 10,
    `Đặt $p=P(A)$, $D$ là biến cố sản phẩm bị lỗi. Theo công thức xác suất toàn phần, $P(D)=${f(a, 10)}p+${f(b, 10)}(1-p)$. Theo Bayes, $P(A\\mid D)=\\dfrac{${a}p}{${a}p+${b}(1-p)}=${f(n, d)}$. Nhân chéo và gom các hạng tử chứa $p$ cho $${scale}p=${n * b}$.`);
}

function constrainedTank(r) {
  const k = int(r, 1, 7), sides = int(r, 2, 8), times = int(r, 2, 5), base = sides * times;
  const budget = 24 * base * k ** 2, minimumWidth = 3 * k, volume = 6 * times * k ** 3;
  return numeric('Tối ưu thể tích bể với chi phí và kích thước bị ràng buộc',
    `Một bể dạng hình hộp chữ nhật không nắp có chiều dài đáy gấp đôi chiều rộng. Chi phí đáy là $${base}$ nghìn đồng/dm², chi phí bốn thành là $${sides}$ nghìn đồng/dm². Ngân sách là $${budget}$ nghìn đồng. Chiều rộng đáy phải ít nhất $${minimumWidth}$ dm. Tính thể tích lớn nhất theo đề-xi-mét khối.`, volume,
    `Gọi chiều rộng là $x$ và chiều cao là $h$. Với mỗi $x$, thể tích tăng theo $h$, nên phải dùng hết ngân sách: $${2 * base}x^2+${6 * sides}xh=${budget}$. Thể tích $V=2x^2h$ trở thành $V(x)=\\dfrac{x(${budget}-${2 * base}x^2)}{${3 * sides}}$. Miền có $h>0$ là $${minimumWidth}\\le x<${2 * k}\\sqrt3$. Đạo hàm $V'(x)=\\dfrac{${budget}-${6 * base}x^2}{${3 * sides}}$ âm trên miền này vì $x\\ge${minimumWidth}>${2 * k}$. Vậy thể tích lớn nhất ở $x=${minimumWidth}$, bằng $${volume}$ dm³.`,
    [volume * 2, volume + k, 8 * times * k ** 3]);
}

function linePlaneAngle(r) {
  const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
  const k = int(r, 2, 8), m = int(r, 2, 7), d = int(r, 1, 12);
  const normal = `(${m};0;0)`;
  return numeric('Tìm góc giữa đường thẳng và mặt phẳng từ vectơ',
    `Trong không gian $Oxyz$, đường thẳng $d$ đi qua $A(1;0;0)$ và $B(${1 + k * a};${k * b};0)$. Gọi $\\alpha$ là góc giữa $d$ và mặt phẳng $${m}x-${d}=0$. Tính $${c}\\sin\\alpha$.`, a,
    `Vectơ chỉ phương là $\\overrightarrow{AB}=(${k * a};${k * b};0)$, có độ dài $${k * c}$. Vectơ pháp tuyến của mặt phẳng là $\\vec n=${normal}$, có độ dài $${m}$. Do đó $\\sin\\alpha=\\dfrac{|\\overrightarrow{AB}\\cdot\\vec n|}{|\\overrightarrow{AB}|\\,|\\vec n|}=${f(k * a * m, k * c * m)}=${f(a, c)}$. Nhân với $${c}$, được $${a}$.`,
    [b, c, k * a]);
}

const additionalTopics = require('./question-gen-advanced-topics.js')({ int, pick, f, paren, numeric });
const coverage = require('./question-gen-advanced-coverage.js')({ int, pick, f, numeric });
const priority = require('./question-gen-advanced-priority.js')({ int, pick, f, numeric });
const review = require('./question-gen-advanced-review.js')({ int, pick, f, numeric });

const advanced = {
  ...require('./question-gen-advanced-extra.js')({ int, pick, f, paren, numeric }),
  ...additionalTopics,
  ...require('./question-gen-advanced-middle-school.js')({ int, pick, f, numeric }),
  ...coverage,
  ...require('./question-gen-advanced-foundations.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-applications.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-lessons.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-upper-school.js')({ int, pick, f, numeric }),
  ...priority,
  ...require('./question-gen-advanced-sparse-levels.js')({ int, pick, f, numeric }),
  ...review,
  ...require('./question-gen-advanced-exam-practice.js')({ int, pick, f, numeric }),
  'g6/two-fraction-problems': { VD: fractions, VDC: (r) => fractions(r, true) },
  'g6/ratio-percentage-problems': { VD: discount, VDC: (r) => discount(r, true) },
  'g6/divisibility-and-properties': { VDC: divisibility, ...review['g6/divisibility-and-properties'] },

  'g7/operations-and-transposition': { VD: rationalBalance, ...priority['g7/operations-and-transposition'] },
  'g7/intro-to-probability': { VD: marbleRatio, VDC: (r) => marbleRatio(r, true) },
  'g7/triangle-inequality': { VDC: triangleSides },

  'g8/factorising-polynomials': { VD: factoring, VDC: (r) => factoring(r, true) },
  'g8/experimental-theoretical-probability': { VD: moreTrials, VDC: compareTrials },
  'g8/similar-shapes': { VD: similarAreas, VDC: (r) => similarAreas(r, true) },

  'g9/linear-inequalities-one-unknown': { VD: seatBudget, VDC: (r) => seatBudget(r, true) },
  'g9/arc-length-sector-area': { VD: annularSector, VDC: (r) => annularSector(r, true) },
  'g9/event-probability-experiments': { VD: twoDice, VDC: (r) => twoDice(r, true) },

  'g10/trig-ratios-0-180': { VD: trigSign, ...coverage['g10/trig-ratios-0-180'] },
  'g10/systems-linear-inequalities': { VDC: twoResources },
  'g10/lines-angles-distances': { VDC: bisectorOfLines },

  'g11/sequence-limits': { VDC: telescope },
  'g11/continuity': { VDC: continuous },
  'g11/multiplication-rule': { VD: devices, VDC: (r) => devices(r, true) },

  'g12/grouped-variance-sd': { VDC: varianceFrequency },
  'g12/total-probability-bayes': { VDC: priorProbability },
  'g12/derivative-real-problems': { VDC: constrainedTank },
  'g12/angle-formulas-space': { VD: linePlaneAngle, ...additionalTopics['g12/angle-formulas-space'] }
};

const extraPractice = {
  ...require('./question-gen-advanced-practice-gaps.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-mock-papers.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-skill-practice.js')({ int, pick, f, numeric })
};
for (const [lesson, levels] of Object.entries(extraPractice)) {
  advanced[lesson] = { ...advanced[lesson], ...levels };
}

const supplementalPractice = {
  ...require('./question-gen-advanced-more-middle-school.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-more-high-school.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-more-lower-lessons.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-more-upper-lessons.js')({ int, f, numeric })
};
const priorityPractice = {
  ...require('./question-gen-advanced-priority-middle.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-priority-upper.js')({ int, pick, f, numeric })
};
const sparsePractice = {
  ...require('./question-gen-advanced-sparse-practice-6-7.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-sparse-practice-8-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-sparse-practice-10-12.js')({ int, pick, f, numeric })
};
const appliedPractice = {
  ...require('./question-gen-advanced-applied-6-7.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-applied-8-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-applied-10-12.js')({ int, pick, f, numeric })
};
const additionalForms = {
  ...require('./question-gen-advanced-new-forms-6-7.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-new-forms-8-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-new-forms-10-12.js')({ int, pick, f, numeric })
};
const contextualPractice = {
  ...require('./question-gen-advanced-contexts-6-7.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-contexts-8-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-contexts-10-12.js')({ int, pick, f, numeric })
};
const consolidationPractice = {
  ...require('./question-gen-advanced-consolidation-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-consolidation-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-consolidation-10-12.js')({ int, pick, f, numeric })
};
const followupPractice = {
  ...require('./question-gen-advanced-followup-6-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-followup-10-12.js')({ int, pick, f, numeric })
};
const coveragePractice = {
  ...require('./question-gen-advanced-thirteen-6-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-thirteen-10-12.js')({ int, pick, f, numeric })
};
const reinforcementPractice = {
  ...require('./question-gen-advanced-fourteen-6-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-fourteen-10-12.js')({ int, pick, f, numeric })
};
const extensionPractice = {
  ...require('./question-gen-advanced-fifteen-6-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-fifteen-10-12.js')({ int, pick, f, numeric })
};
const enrichmentPractice = {
  ...require('./question-gen-advanced-sixteen-6-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-sixteen-10-12.js')({ int, pick, f, numeric })
};
for (const groups of [supplementalPractice, priorityPractice, sparsePractice, appliedPractice, additionalForms, contextualPractice, consolidationPractice, followupPractice, coveragePractice, reinforcementPractice, extensionPractice, enrichmentPractice]) {
  for (const [lesson, supplemental] of Object.entries(groups)) {
    advanced[lesson] = {
      ...advanced[lesson],
      supplemental: { ...advanced[lesson]?.supplemental, ...supplemental }
    };
  }
}

const additionalPractice = {
  ...require('./question-gen-advanced-enrichment-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-9-12.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-contexts-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-contexts-9-10.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-contexts-11-12.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-applications-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-applications-9-10.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-applications-11-12.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-reasoning-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-reasoning-9-10.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-reasoning-11-12.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-models-6-7.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-models-8-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-models-10-12.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-connections-6-7.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-connections-8-9.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-connections-10-12.js')({ int, pick, f, numeric })
};
const practiceGroups = [
  additionalPractice,
  require('./question-gen-advanced-enrichment-synthesis-6-7.js')({ int, pick, f, numeric }),
  require('./question-gen-advanced-enrichment-synthesis-8.js')({ int, pick, f, numeric }),
  require('./question-gen-advanced-enrichment-synthesis-9.js')({ int, pick, f, numeric }),
  require('./question-gen-advanced-enrichment-synthesis-10-12.js')({ int, pick, f, numeric }),
];
for (const group of practiceGroups) {
  for (const [lesson, additional] of Object.entries(group)) {
    advanced[lesson] = {
      ...advanced[lesson],
      additional: { ...advanced[lesson]?.additional, ...additional }
    };
  }
}

const targetedPractice = {
  ...require('./question-gen-advanced-enrichment-worked-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-worked-9-10.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-worked-11.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-worked-12.js')({ int, pick, f, numeric }),
};
for (const [lesson, targeted] of Object.entries(targetedPractice)) {
  advanced[lesson] = { ...advanced[lesson], targeted };
}

const followupPracticeByLesson = {
  ...require('./question-gen-advanced-enrichment-practice-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-practice-9-10.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-practice-11-12.js')({ int, pick, f, numeric }),
};
for (const [lesson, targetedFollowup] of Object.entries(followupPracticeByLesson)) {
  advanced[lesson] = { ...advanced[lesson], targetedFollowup };
}

const appliedReview = {
  ...require('./question-gen-advanced-enrichment-deepen-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-deepen-9-10.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-deepen-11-12.js')({ int, pick, f, numeric }),
};
for (const [lesson, review] of Object.entries(appliedReview)) {
  advanced[lesson] = { ...advanced[lesson], targetedReview: review };
}

const extensionReview = {
  ...require('./question-gen-advanced-enrichment-extension-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-extension-9-10.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-extension-11-12.js')({ int, pick, f, numeric }),
};
for (const [lesson, review] of Object.entries(extensionReview)) {
  advanced[lesson] = { ...advanced[lesson], targetedExtension: review };
}

const contextualEnrichment = {
  ...require('./question-gen-advanced-enrichment-context-6-8.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-context-9-10.js')({ int, pick, f, numeric }),
  ...require('./question-gen-advanced-enrichment-context-11-12.js')({ int, pick, f, numeric }),
};
for (const [lesson, forms] of Object.entries(contextualEnrichment)) {
  advanced[lesson] = { ...advanced[lesson], contextualEnrichment: forms };
}

module.exports = advanced;
