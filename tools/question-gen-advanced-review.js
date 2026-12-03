'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function divisibilityRule(r) {
    const a = int(r, 1, 8), b = int(r, 0, 9), c = int(r, 1, 8);
    const first = (9 - (a + b + c) % 9) % 9;
    const digits = first === 0 ? [0, 9] : [first];
    const even = digits.find((d) => d % 2 === 0);
    const leading = 1000 * a + 100 * b + 10 * c;
    const askForOdd = even === undefined;
    const answer = askForOdd ? first : leading + even;
    return numeric('Ghép dấu hiệu chia hết cho 2 và cho 9 khi tìm chữ số hàng đơn vị',
      askForOdd
        ? `Tìm chữ số hàng đơn vị của số có dạng $\\overline{${a}${b}${c}x}$ để số đó là số lẻ và chia hết cho $9$.`
        : `Tìm số chẵn có dạng $\\overline{${a}${b}${c}x}$ chia hết cho $9$.`,
      answer,
      `Tổng chữ số là $${a}+${b}+${c}+x=${a + b + c}+x$. Để tổng chia hết cho $9$, chữ số $x$ có thể là $${digits.join(', ')}$. Giữ chữ số ${askForOdd ? 'lẻ' : 'chẵn'} $${askForOdd ? first : even}$ theo yêu cầu.` +
        (askForOdd ? '' : ` Số cần tìm là $${answer}$.`));
  }

  function polynomialQuotient(r) {
    const a = int(r, 2, 8), b = int(r, 3, 9), c = int(r, 1, 8), d = int(r, 2, 7);
    const linear = a + b, constant = a * b + c;
    return numeric('Tìm phần dư và giá trị của thương bằng cách phân tích đa thức',
      `Chia đa thức $P(x)=x^2+${linear}x+${constant}$ cho $x+${a}$. Gọi thương là $Q(x)$ và số dư là $R$. Tính $Q(${d})+2R$.`,
      d + b + 2 * c,
      `Viết $P(x)=(x+${a})(x+${b})+${c}$. Phần còn lại có bậc nhỏ hơn số chia, nên $Q(x)=x+${b}$ và $R=${c}$. Vì thế $Q(${d})+2R=${d}+${b}+2\\cdot${c}=${d + b + 2 * c}$.`,
      [d + b, d + b + c, d + a + 2 * c]);
  }

  function cutPrism(r) {
    const a = int(r, 2, 8), b = int(r, 3, 9), u = int(r, 2, 6), v = u + int(r, 2, 5);
    const volume = a * b * v;
    return numeric('Suy ngược chiều dài và diện tích từ thể tích sau khi cắt',
      `Một khối gỗ hình hộp chữ nhật có hai cạnh ngang dài $${a}$ cm và $${b}$ cm. Cắt ngang một lớp dày $${u}$ cm song song với đáy thì khối lớn còn lại có thể tích $${volume}$ cm³. Tính diện tích toàn phần của khối gỗ ban đầu theo cm².`,
      2 * (a * b + (a + b) * (u + v)),
      `Tiết diện ngang là hình chữ nhật có diện tích $${a}\\cdot${b}=${a * b}$ cm². Phần còn lại cao $${volume}:${a * b}=${v}$ cm, nên lúc đầu cao $${v}+${u}=${u + v}$ cm. Diện tích toàn phần bằng hai lần tổng diện tích một đáy và hai mặt bên kề nhau, tức $2[${a * b}+(${a}+${b})\\cdot${u + v}]=${2 * (a * b + (a + b) * (u + v))}$ cm².`,
      [2 * (a * b + (a + b) * v), 2 * (a + b) * (u + v), 2 * (a * b + (a + b) * u)]);
  }

  function triangleCenter(r, reverse = false) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = 2 * int(r, 1, 10), radius = c * k / 2;
    if (reverse) {
      return numeric('Kết hợp trực tâm và tâm đường tròn ngoại tiếp của tam giác vuông',
        `Tam giác $ABC$ vuông tại $A$ có trực tâm $H$, tâm đường tròn ngoại tiếp $O$, $AB=${a * k}$ cm và $OH=${radius}$ cm. Tính diện tích tam giác theo cm².`,
        a * b * k * k / 2,
        `Hai cạnh góc vuông là hai đường cao nên $H=A$. Trung điểm cạnh huyền cách đều ba đỉnh, nên đó là $O$ và $BC=2OH=${c * k}$ cm. Theo Pythagore, $AC=${b * k}$ cm. Diện tích là $AB\\cdot AC:2=${a * b * k * k / 2}$ cm².`,
        [a * b * k * k, a * c * k * k / 2, (a + b) * k]);
    }
    return numeric('Tìm độ dài từ trực tâm tới giao điểm ba đường trung trực',
      `Tam giác $ABC$ vuông tại $A$ có cạnh huyền dài $${c * k}$ cm. Gọi $O$ là giao điểm ba đường trung trực và $H$ là trực tâm. Tính $OH$ theo xentimét.`,
      radius,
      `Hai đường cao chính là hai cạnh góc vuông nên trực tâm $H$ trùng với $A$. Trung điểm $O$ của cạnh huyền cách đều ba đỉnh của tam giác vuông. Vì thế $OH=OA=BC:2=${radius}$ cm.`,
      [c * k, a * k, radius + k]);
  }

  function compareBarData(r, reverse = false) {
    const total = 20 * int(r, 3, 9), a = int(r, 2, 6), b = int(r, 3, 7), k = total / 20;
    const count = (a + b) * k;
    if (reverse) {
      return numeric('Khôi phục tần số ở bảng này từ biểu đồ và tổng của hai bảng',
        `Hai lớp thu thập dữ liệu theo ba nhóm A, B, C. Ở lớp thứ nhất, biểu đồ tròn có góc dành cho A và B lần lượt là $${18 * a}^\\circ$ và $${18 * b}^\\circ$, lớp có $${total}$ học sinh. Bảng gộp cho biết cả hai lớp có $${2 * count + k}$ học sinh thuộc A hoặc B. Lớp thứ hai có bao nhiêu học sinh thuộc A hoặc B?`,
        count + k,
        `Phần A và B của lớp thứ nhất chiếm $(${18 * a}+${18 * b}):360=${f(a + b,20)}$ tổng số. Nhân với $${total}$ được $${count}$ học sinh. Bớt số đó khỏi tần số gộp, lớp thứ hai còn $${2 * count + k}-${count}=${count + k}$ học sinh thuộc A hoặc B.`,
        [count, total - count, 2 * count + k]);
    }
    return numeric('Đọc số liệu từ hai phần của biểu đồ tròn',
      `Một biểu đồ tròn biểu diễn lựa chọn của $${total}$ người ở ba nhóm A, B, C. Góc ở tâm tương ứng với A và B là $${18 * a}^\\circ$ và $${18 * b}^\\circ$. Tính số người thuộc nhóm C.`,
      total - count,
      `A và B chiếm $${18 * (a + b)}^\\circ$, tương ứng với $${count}$ người. Nhóm C gồm những người còn lại, tức $${total}-${count}=${total - count}$ người.`,
      [count, total - a * k, total - b * k]);
  }

  function multiplyToCancel(r, reverse = false) {
    const a = int(r, 2, 9), b = int(r, 2, 8), x = int(r, 2, 7), c = int(r, 2, 6);
    if (reverse) {
      return numeric('Tìm hệ số từ điều kiện triệt tiêu một hạng tử trong tích',
        `Cho tích $(${a}x+m)(x-${b})$. Biết khi thu gọn, tích không có hạng tử bậc nhất. Tính giá trị của tích tại $x=${x}$.`,
        a * (x * x - b * b),
        `Sau khi nhân, tích là $${a}x^2+(m-${a * b})x-${b}m$. Hệ số bậc nhất bằng $0$ cho $m=${a * b}$. Thay $x=${x}$, ta được $${a}\\cdot${x}^2-${a * b * b}=${a * (x * x - b * b)}$.`,
        [a * (x * x + b * b), a * x * x, (x - b) * a]);
    }
    return numeric('Tìm hệ số sau khi chia một đa thức cho đơn thức',
      `Cho $P(x)=(${a}x^2+${b}x)(x+${c})$. Khi chia $P(x)$ cho đơn thức $x$, hệ số của $x$ trong thương là bao nhiêu?`,
      a * c + b,
      `Tách $x$ ra khỏi nhân tử đầu. Thương là $(${a}x+${b})(x+${c})$. Hệ số của $x$ đến từ hai tích chéo, bằng $${a}\\cdot${c}+${b}=${a * c + b}$.`,
      [a * c, b * c, a + b * c]);
  }

  function changesOverTime(r, reverse = false) {
    const k = int(r, 2, 8), m = int(r, 3, 9), a = 10 * k * m;
    if (reverse) {
      const b = 5 * k * m, c = 6 * k * m;
      return numeric('Đối chiếu hai mức phần trăm lấy các mốc khác nhau',
        `Ba điểm liên tiếp trên biểu đồ ghi lượng nước bán trong ba ngày. Ngày 1 bán $${a}$ lít. Ngày 2 giảm $50\\%$ so với ngày 1. Ngày 3 tăng $20\\%$ so với ngày 2. Trung bình mỗi ngày bán bao nhiêu lít?`,
        7 * k * m,
        `Ngày 2 còn một nửa, tức $${b}$ lít. Ngày 3 tăng thêm một phần năm của ngày 2, nên bán $${c}$ lít. Lấy tổng ba ngày chia $3$ được $(${a}+${b}+${c}):3=${7 * k * m}$ lít.`,
        [b, c, (a + b + c) / 2]);
    }
    const percent = 5 * int(r, 2, 5), first = 20 * m, second = first + m * percent / 5;
    return numeric('Tính mức tăng phần trăm từ hai điểm trên biểu đồ',
      `Biểu đồ ghi lượng sách bán trong hai tuần là $${first}$ và $${second}$ quyển. Số sách tuần thứ hai tăng bao nhiêu phần trăm so với tuần thứ nhất?`,
      percent,
      `Mức tăng là $${second}-${first}=${second - first}$ quyển. So với tuần thứ nhất, tỉ lệ tăng là $${f(second - first,first)}\\cdot100\\%=${percent}\\%$.`,
      [second - first, percent + 5, 100 + percent]);
  }

  function divisionDomain(r, reverse = false) {
    const a = int(r, 2, 7), b = a + int(r, 2, 6), c = b + int(r, 2, 5), u = c + int(r, 2, 8);
    if (reverse) {
      return numeric('Kiểm tra số chia và các điều kiện trước khi rút gọn',
        `Cho $P(x)=\\dfrac{x-${b}}{x-${a}}:\\dfrac{x-${b}}{x+${c}}$. Có bao nhiêu số nguyên $x$ từ $0$ đến $${u}$, kể cả hai đầu, để $P(x)$ xác định và dương?`,
        u - a - 1,
        `Trong khoảng xét, mẫu $x+${c}$ luôn dương. Mẫu $x-${a}$ phải khác $0$. Phân thức số chia cũng phải khác $0$, nên loại thêm $x=${b}$. Sau khi rút gọn được $\\dfrac{x+${c}}{x-${a}}$, kết quả dương khi $x\\gt${a}$. Từ $${a + 1}$ tới $${u}$ có $${u - a}$ số, nhưng phải bỏ $${b}$, nên còn $${u - a - 1}$ số.`,
        [u - a, u - a - 2, u - b]);
    }
    return numeric('Nhận ra các giá trị loại bỏ trong phép chia hai phân thức',
      `Có bao nhiêu số nguyên $x$ trong đoạn $[0;${u}]$ làm biểu thức $\\dfrac{x+1}{x-${a}}:\\dfrac{x-${b}}{x-${c}}$ xác định?`,
      u - 2,
      `Hai mẫu số phải khác $0$ và số chia không được bằng $0$. Vậy loại $${a}$, $${b}$, $${c}$. Cả ba nằm trong đoạn đã cho, nên còn $${u + 1}-3=${u - 2}$ số nguyên.`,
      [u - 1, u, u + 1]);
  }

  function rightShadows(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 9), change = int(r, 2, 6);
    return numeric('Tìm cạnh huyền từ tỉ số đồng dạng và hiệu hai cạnh tương ứng',
      `Hai tam giác vuông có cùng một góc nhọn. Tam giác nhỏ có hai cạnh góc vuông dài $${a * k}$ cm và $${b * k}$ cm. Cạnh góc vuông ngắn hơn của tam giác lớn dài hơn cạnh tương ứng của tam giác nhỏ đúng $${a * change}$ cm. Tính cạnh huyền của tam giác lớn theo xentimét.`,
      c * (k + change),
      `Hai tam giác vuông đồng dạng vì có một góc nhọn bằng nhau. Cạnh ngắn của tam giác lớn dài $${a * k}+${a * change}=${a * (k + change)}$ cm, nên tỉ số đồng dạng là $${f(k + change,k)}$. Cạnh huyền tam giác nhỏ là $${c * k}$ cm theo Pythagore. Nhân với tỉ số, cạnh huyền tam giác lớn dài $${c * (k + change)}$ cm.`,
      [c * k, c * change, b * (k + change)]);
  }

  function bisectorArea(r) {
    const a = int(r, 3, 7), b = a + int(r, 2, 5), p = int(r, 3, 10);
    return numeric('Kết hợp tỉ số phân giác với tỉ số diện tích',
      `Trong tam giác $ABC$, tia phân giác của góc $A$ cắt $BC$ tại $D$. Biết $AB:AC=${a}:${b}$ và diện tích tam giác $ACD$ lớn hơn diện tích tam giác $ABD$ đúng $${(b - a) * p}$ cm². Tính diện tích tam giác $ABC$ theo cm².`,
      (a + b) * p,
      `Định lí phân giác cho $BD:DC=${a}:${b}$. Hai tam giác $ABD$ và $ACD$ có chung chiều cao hạ xuống $BC$, nên diện tích cũng theo tỉ số đó. Chênh lệch $${(b - a) * p}$ cm² ứng với $${b - a}$ phần. Mỗi phần là $${p}$ cm², nên tổng là $${(a + b) * p}$ cm².`,
      [a * p, b * p, (a + b + 1) * p]);
  }

  function partialWork(r) {
    const a = int(r, 2, 7), b = int(r, 3, 8), n = int(r, 3, 9), shift = int(r, 1, 4);
    const total = a * (n + shift) + b * n;
    return numeric('Lập phương trình thời gian khi hai máy bắt đầu lệch nhau',
      `Máy A làm được $${a}$ sản phẩm mỗi giờ. Sau khi A chạy $${shift}$ giờ, máy B bắt đầu chạy và làm được $${b}$ sản phẩm mỗi giờ. Hai máy dừng cùng lúc khi làm tổng cộng $${total}$ sản phẩm. Máy B chạy bao nhiêu giờ?`,
      n,
      `Gọi thời gian chạy của B là $t$ giờ, thời gian của A bằng $t+${shift}$ giờ. Tổng sản phẩm cho phương trình $${a}(t+${shift})+${b}t=${total}$. Rút gọn được $${a + b}t=${(a + b) * n}$, suy ra $t=${n}$.`,
      [n + shift, n + 1, n + 2 * shift]);
  }

  function groupedIntervals(r, relative = false, reverse = false) {
    const base = int(r, 0, 7), step = int(r, 2, 7), a = int(r, 2, 8), b = int(r, 3, 9), c = int(r, 3, 9);
    const total = a + b + c, boundary = base + 2 * step;
    const layout = `Một mẫu được ghép thành ba khoảng $[${base};${base + step})$, $[${base + step};${boundary})$, $[${boundary};${base + 3 * step})$.`;
    if (relative && reverse) {
      const copies = int(r, 2, 6), {n,d} = Q(a+b,total);
      return numeric('Khôi phục tần số ghép nhóm và xác suất chọn một phần tử',
        layout + ` Có $${(a + b) * copies}$ số liệu nhỏ hơn $${boundary}$. Tần số tương đối của nhóm thứ nhất và nhóm thứ hai gộp lại là $${f(n,d)}$. Lấy ngẫu nhiên một số liệu, xác suất để số đó thuộc nhóm thứ ba bằng $m/n$ ở dạng tối giản. Tính tổng $m+n$ và cỡ mẫu.`,
        (d - n) + d + total * copies,
        `Hai nhóm dưới $${boundary}$ có tần số $${(a + b) * copies}$ và chiếm $${f(n,d)}$, nên cỡ mẫu là $${(a + b) * copies}:${f(n,d)}=${total * copies}$. Nhóm còn lại có xác suất $1-${f(n,d)}=${f(d - n,d)}$, là phân số tối giản. Tổng cần tìm bằng $${(d - n) + d + total * copies}$.`,
        [total * copies, d + total * copies, (a + b) * copies + 2 * d - n]);
    }
    if (reverse) {
      const {n,d} = Q(c,total);
      return numeric('Dùng tần số tương đối để tìm tần số của một khoảng',
        layout + ` Tần số của nhóm đầu là $${a}$. Tổng tần số của hai nhóm đầu là $${a + b}$. Tần số tương đối của nhóm cuối là $${f(n,d)}$. Tính tần số của nhóm cuối.`,
        c,
        `Hai nhóm đầu chiếm $1-${f(n,d)}=${f(d - n,d)}$ cỡ mẫu. Có $${a + b}$ số liệu trong hai nhóm đầu, nên cỡ mẫu là $${a + b}:${f(d - n,d)}=${total}$. Nhóm cuối có tần số $${total}-${a + b}=${c}$.`,
        [b, total, b + c]);
    }
    if (relative) {
      const {n,d} = Q(b+c,total);
      return numeric('Đọc tần số theo đầu mút rồi rút gọn xác suất',
        layout + ` Tần số lần lượt là $${a}$, $${b}$, $${c}$. Lấy ngẫu nhiên một số liệu. Xác suất để số liệu đó ít nhất bằng $${base + step}$ là phân số tối giản $m/n$. Tính $m+n$.`,
        n + d,
        `Giá trị $${base + step}$ thuộc nhóm thứ hai do đầu phải của mỗi khoảng bị loại. Nhóm thứ hai và thứ ba có $${b + c}$ số liệu trên $${total}$ số liệu. Xác suất là $${f(b+c,total)}=${f(n,d)}$, nên $m+n=${n + d}$.`,
        [total, total + b + c, n]);
    }
    return numeric('Đọc hai khoảng liền nhau trong bảng ghép nhóm',
      layout + ` Ba nhóm có tần số lần lượt là $${a}$, $${b}$ và $${c}$. Có bao nhiêu số liệu nhỏ hơn $${boundary}$?`,
      a + b,
      `Hai nhóm đầu chứa mọi số liệu nhỏ hơn $${boundary}$. Vì đầu phải của nhóm thứ hai bị loại còn đầu trái của nhóm thứ ba được lấy, không đếm số liệu của nhóm thứ ba. Tổng tần số cần tìm là $${a}+${b}=${a + b}$.`,
      [a, b + c, total]);
  }

  function rootExpressions(r, coefficient = false) {
    const a = int(r, 1, 6), b = a + int(r, 2, 8), p = a * b, s = a + b;
    if (coefficient) {
      return numeric('Tìm hệ số từ tổng bình phương và tổng hai nghiệm',
        `Phương trình $x^2-${s}x+c=0$ có hai nghiệm thực phân biệt $x_1,x_2$ và $x_1^2+x_2^2=${a * a + b * b}$. Tìm $c$.`,
        p,
        `Theo Viète, $x_1+x_2=${s}$ và $x_1x_2=c$. Vì $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$, ta có $${a * a + b * b}=${s * s}-2c$. Suy ra $c=${p}$. Với giá trị này, phương trình có hai nghiệm phân biệt $${a}$ và $${b}$.`,
        [2 * p, p + s, a * a + b * b]);
    }
    return numeric('Dùng hệ thức Viète để tính tổng lập phương hai nghiệm',
      `Hai nghiệm của phương trình $x^2-${s}x+${p}=0$ là $x_1,x_2$. Tính $x_1^3+x_2^3$.`,
      a ** 3 + b ** 3,
      `Theo Viète, $x_1+x_2=${s}$ và $x_1x_2=${p}$. Dùng $x_1^3+x_2^3=(x_1+x_2)^3-3x_1x_2(x_1+x_2)$, được $${s}^3-3\\cdot${p}\\cdot${s}=${a ** 3 + b ** 3}$.`,
      [s ** 3, s ** 3 - 3 * p, a * a + b * b]);
  }

  function parabolaChord(r) {
    const a = int(r, 2, 6), p = int(r, 1, 8), q = p + int(r, 2, 7);
    return numeric('Dùng hai hoành độ giao điểm để xác định tung độ gốc của đường thẳng',
      `Đường thẳng $y=mx+n$ cắt parabol $y=${a}x^2$ ở hai điểm có hoành độ $${p}$ và $${q}$. Tìm $m-n$.`,
      a * (p + q + p * q),
      `Phương trình hoành độ là $${a}x^2-mx-n=0$. Hai nghiệm là $${p}$ và $${q}$, nên vế trái bằng $${a}(x-${p})(x-${q})$. So sánh hệ số cho $m=${a * (p + q)}$, $n=-${a * p * q}$. Vậy $m-n=${a * (p + q + p * q)}$.`,
      [a * (p + q - p * q), a * p * q, a * (p + q)]);
  }

  function twoAnchors(r, reverse = false) {
    const a = int(r, 3, 7), b = int(r, 2, 8), k = int(r, 2, 9);
    const drop = a * k, near = b * k, far = (a + b) * k;
    if (reverse) {
      const times = int(r, 2, 5), offset = b + times * a;
      return numeric('Dùng hai góc nâng qua tỉ số tang để tìm độ cao',
        `Trên cùng một tia từ chân tháp, hai điểm quan sát cách nhau $${times * drop}$ m. Tang góc nâng lên đỉnh tháp tại điểm gần bằng $${f(a,b)}$, còn tại điểm xa bằng $${f(a,offset)}$. Mặt đất ngang, tháp thẳng đứng và góc nâng được đo từ mặt đất. Tính chiều cao tháp theo mét.`,
        drop,
        `Gọi chiều cao là $h$. Khoảng cách từ điểm gần đến chân tháp là $${f(b,a)}h$ và từ điểm xa là $${f(offset,a)}h$. Hiệu hai khoảng cách bằng $${times}h$, vì $${f(offset,a)}-${f(b,a)}=${times}$. Do đó $${times}h=${times * drop}$ và $h=${drop}$ m.`,
        [times * drop, near, offset * k]);
    }
    return numeric('Tìm khoảng cách theo tang của góc nâng',
      `Một tháp thẳng đứng cao $${drop}$ m trên mặt đất ngang. Tại một điểm trên mặt đất, tang của góc nâng lên đỉnh tháp bằng $${f(a,b)}$. Tính khoảng cách từ điểm đó tới chân tháp theo mét.`,
      near,
      `Tang bằng chiều cao chia cho khoảng cách ngang. Vậy khoảng cách bằng $${drop}:${f(a,b)}=${near}$ m.`,
      [far, drop, near + drop]);
  }

  function changingCircle(r, reverse = false) {
    const a = int(r, 3, 11), b = int(r, 2, 8), n = int(r, 45, 79);
    if (reverse) {
      const r1 = 5 * a, r2 = 3 * a;
      return numeric('Kết hợp độ dài cung và sự thay đổi bán kính của hình quạt',
        `Một hình quạt bán kính $${r1}$ cm có góc ở tâm đo $${n}^\\circ$. Một hình quạt khác có cùng độ dài cung nhưng bán kính $${r2}$ cm. Gọi số đo góc ở tâm thứ hai là $m$ độ. Tính $3m$.`,
        5 * n,
        `Độ dài cung tỉ lệ với tích của bán kính và góc ở tâm tính theo độ. Hai cung dài bằng nhau nên $${r1}\\cdot${n}=${r2}m$. Thay $${r1}=5\\cdot${a}$ và $${r2}=3\\cdot${a}$, được $3m=${5 * n}$.`,
        [3 * n, 8 * n, (r1 - r2) * n]);
    }
    return numeric('Tính phần chu vi còn lại sau khi biết số đo một cung',
      `Đường tròn bán kính $${a * b}$ cm có một cung nhỏ với góc ở tâm $${n}^\\circ$. Cung lớn còn lại có độ dài $m\\pi/180$ cm. Tìm $m$.`,
      a * b * (360 - n),
      `Cung lớn có số đo $360^\\circ-${n}^\\circ=${360 - n}^\\circ$. Công thức độ dài cung cho $l=\\pi R\\cdot${360 - n}/180$. Với $R=${a * b}$, suy ra $m=${a * b * (360 - n)}$.`,
      [a * b * n, a * b * 360, 2 * a * b * (360 - n)]);
  }

  function pointsOnLines(r, secant = false) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 9), p = int(r, 3, 12);
    const radius = c * k, distance = a * k, half = b * k;
    if (secant) {
      return numeric('Từ độ dài dây suy ra khoảng cách để một đường thẳng khác tiếp xúc',
        `Đường thẳng $d$ cắt đường tròn tâm $O$ tại $A,B$. Biết $AB=${2 * half}$ cm và khoảng cách từ $O$ đến $d$ là $${distance}$ cm. Tính khoảng cách từ $O$ đến một tiếp tuyến bất kỳ của đường tròn theo xentimét.`,
        radius,
        `Đường vuông góc từ $O$ xuống $d$ đi qua trung điểm $H$ của dây $AB$, nên $AH=${half}$ cm. Trong tam giác vuông $OHA$, bán kính bằng $OA=\\sqrt{${half}^2+${distance}^2}=${radius}$ cm. Khoảng cách từ tâm đến tiếp tuyến bằng bán kính.`,
        [half, distance, distance + half]);
    }
    return numeric('Dùng các đoạn từ tâm để tìm khoảng cách giữa hai điểm trên đường kính',
      `Đường tròn tâm $O$ có bán kính $${radius}$ cm. Hai điểm $M,N$ nằm trên hai tia đối nhau có gốc $O$, với $M$ ở trong đường tròn và $N$ ở ngoài. Điểm $M$ cách đường tròn $${distance}$ cm và điểm $N$ cách đường tròn $${p}$ cm, tính theo khoảng cách ngắn nhất. Tính $MN$ theo xentimét.`,
      2 * radius - distance + p,
      `Với một điểm trên tia xuất phát từ $O$, điểm gần nhất trên đường tròn là giao điểm của tia đó và đường tròn, theo bất đẳng thức tam giác. Do vậy $OM=${radius}-${distance}=${radius-distance}$ cm và $ON=${radius}+${p}=${radius+p}$ cm. Hai tia đối nhau nên $MN=OM+ON=${2*radius-distance+p}$ cm.`,
      [2 * radius, distance + p, 2 * radius + distance + p]);
  }

  function reducibleProduct(r) {
    const a = int(r, 2, 6), p = int(r, 3, 10), b = int(r, 1, 7), s = int(r, 2, 6);
    return numeric('Tách nhân tử chung để đưa hai trường hợp về phương trình bậc nhất',
      `Tìm tổng các nghiệm phân biệt của phương trình $(x+${p})(${a + 1}x+${b})=(x+${p})(${a}x+${b + p + s})$.`,
      s,
      `Chuyển vế và đặt $x+${p}$ làm nhân tử chung, ta được $(x+${p})(x-${p + s})=0$. Giải hai phương trình bậc nhất cho $x=-${p}$ và $x=${p + s}$. Hai nghiệm phân biệt và tổng của chúng bằng $${s}$.`,
      [p + s, p, 2 * p + s]);
  }

  function mixtureSystem(r, payments = false) {
    const x = int(r, 4, 11), y = int(r, 4, 12), a = int(r, 2, 7), b = a + int(r, 2, 6);
    const total = x + y, cost = a*x + b*y;
    if (payments) {
      return numeric('Lập hệ từ hai lựa chọn mua có đơn giá khác nhau',
        `Một cửa hàng có $${total}$ túi, gồm túi nhỏ và túi lớn. Mỗi túi nhỏ giá $${a}$ nghìn đồng, mỗi túi lớn giá $${b}$ nghìn đồng. Mua hết tốn $${cost}$ nghìn đồng. Nếu đổi giá của hai loại cho nhau, tổng tiền khi mua hết là bao nhiêu nghìn đồng?`,
        b*x + a*y,
        `Gọi số túi nhỏ và lớn là $u,v$. Ta có $u+v=${total}$ và $${a}u+${b}v=${cost}$. Nhân phương trình đầu với $${a}$ rồi lấy phương trình sau trừ đi, được $${b-a}v=${(b-a)*y}$. Vậy $v=${y}$, $u=${x}$. Với mức giá hoán đổi, tổng là $${b}\\cdot${x}+${a}\\cdot${y}=${b*x+a*y}$ nghìn đồng.`,
        [cost, b * total, a * total]);
    }
    const c = b + int(r, 2, 5);
    return numeric('Giải hệ bằng cách triệt tiêu ẩn sau khi thay thế',
      `Hệ phương trình $\\begin{cases}x+y=${total}\\\\${a}x+${b}y=${cost}\\end{cases}$ có nghiệm $(x;y)$. Tính $${c}x-y$.`,
      c*x-y,
      `Thay $x=${total}-y$ vào phương trình thứ hai, được $${a*total}+${b-a}y=${cost}$. Từ đó $y=${y}$ và $x=${x}$. Vậy $${c}x-y=${c}\\cdot${x}-${y}=${c*x-y}$.`,
      [c*y-x, c*x+y, c*total]);
  }

  function radicalConjugate(r) {
    const k = int(r, 2, 7), s = int(r, 2, 9);
    const t = pick(r, [2, 3, 5, 7, 11]);
    return numeric('Dùng biểu thức liên hợp để tìm một hệ số còn thiếu',
      `Biết $\\dfrac{${s}}{${k}+\\sqrt{${t}}}=\\dfrac{m-${s}\\sqrt{${t}}}{${k*k-t}}$. Tìm $m$.`,
      s*k,
      `Mẫu $${k}+\\sqrt{${t}}$ dương, còn $${k}-\\sqrt{${t}}$ khác $0$ vì $${t}$ không phải số chính phương. Nhân tử và mẫu với biểu thức liên hợp $${k}-\\sqrt{${t}}$, ta được $\\dfrac{${s*k}-${s}\\sqrt{${t}}}{${k*k-t}}$. So sánh với biểu thức đã cho, suy ra $m=${s*k}$.`,
      [s, k*k-t, s*k+t]);
  }

  function altitudeRatios(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 1, 8), hyp = c*c*k;
    return numeric('Khôi phục cạnh góc vuông từ các đoạn do đường cao chia cạnh huyền',
      `Tam giác $ABC$ vuông tại $A$, đường cao $AH$ chia cạnh huyền thành hai đoạn $BH$ và $CH$. Biết $BC=${hyp}$ cm và $BH:CH=${a*a}:${b*b}$. Tính $AB$ theo xentimét.`,
      a*c*k,
      `Vì $a^2+b^2=c^2$ với $a=${a}$, $b=${b}$, $c=${c}$, tỉ số và tổng cho $BH=${a*a*k}$ cm. Hai tam giác $ABH$ và $CBA$ đồng dạng, suy ra $(AB)^2=BH\\cdot BC=${a*a*k}\\cdot${hyp}$. Lấy căn dương, được $AB=${a*c*k}$ cm.`,
      [a*a*k, b*c*k, hyp]);
  }

  return {
    'g6/divisibility-and-properties': { VD: divisibilityRule },
    'g7/dividing-polynomials': { VDC: polynomialQuotient },
    'g7/g7-cuboids-and-cubes': { VDC: cutPrism },
    'g7/perpendicular-bisectors-altitudes': { VD: triangleCenter, VDC: (r) => triangleCenter(r, true) },
    'g8/g8-collecting-classifying-data': { VD: compareBarData, VDC: (r) => compareBarData(r, true) },
    'g8/g8-multiplying-polynomials': { VD: multiplyToCancel, VDC: (r) => multiplyToCancel(r, true) },
    'g8/analysing-charts': { VD: changesOverTime, VDC: (r) => changesOverTime(r, true) },
    'g8/multiply-divide-algebraic-fractions': { VD: divisionDomain, VDC: (r) => divisionDomain(r, true) },
    'g8/right-triangle-similarity': { VDC: rightShadows },
    'g8/angle-bisector-theorem': { VDC: bisectorArea },
    'g8/g8-equation-word-problems': { VDC: partialWork },
    'g9/grouped-frequency-tables': { VD: groupedIntervals, VDC: (r) => groupedIntervals(r, false, true) },
    'g9/review-statistics-probability-g9': { VD: (r) => groupedIntervals(r, true), VDC: (r) => groupedIntervals(r, true, true) },
    'g9/vietes-theorem': { VDC: rootExpressions },
    'g9/review-quadratic-vieta': { VDC: (r) => rootExpressions(r, true) },
    'g9/review-parabola-line': { VDC: parabolaChord },
    'g9/review-right-triangle-real-life': { VD: twoAnchors, VDC: (r) => twoAnchors(r, true) },
    'g9/review-circle-geometry': { VD: changingCircle, VDC: (r) => changingCircle(r, true) },
    'g9/intro-to-circles': { VDC: pointsOnLines },
    'g9/line-circle-positions': { VDC: (r) => pointsOnLines(r, true) },
    'g9/equations-reducible-to-linear': { VDC: reducibleProduct },
    'g9/solving-simultaneous-equations': { VDC: mixtureSystem },
    'g9/review-word-problems-equations': { VDC: (r) => mixtureSystem(r, true) },
    'g9/simplifying-root-expressions': { VDC: radicalConjugate },
    'g9/right-triangle-side-angle-relations': { VDC: altitudeRatios }
  };
};
