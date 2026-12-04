'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function truncatedAxis(r) {
    const unit = 5 * int(r, 1, 4), base = unit * int(r, 8, 21);
    const h = int(r, 2, 6), diff = int(r, 1, 3);
    const first = base + h * unit, second = first + diff * unit;
    return numeric('Đổi chiều cao cột từ trục rút gọn về trục bắt đầu từ 0',
      `Một biểu đồ cột có trục đứng bắt đầu ở $${base}$ kg. Mỗi ô dọc ứng với $${unit}$ kg. Hai cột A và B cao lần lượt $${h}$ và $${h + diff}$ ô tính từ vạch bắt đầu. Nếu vẽ lại từ mốc $0$ với cùng số kilôgam trên mỗi ô, tổng chiều cao hai cột là bao nhiêu ô?`,
      (first + second) / unit,
      `Giá trị hai cột là $${base}+${h}\\cdot${unit}=${first}$ kg và $${base}+${h + diff}\\cdot${unit}=${second}$ kg. Tổng bằng $${first + second}$ kg. Chia cho $${unit}$ kg mỗi ô, được $${f(first + second, unit)}=${(first + second) / unit}$ ô.`,
      [2 * h + diff, (first + second - base) / unit, (second - first) / unit]);
  }

  function maximumRationalValue(r) {
    const k = int(r, 3, 8), missing = int(r, 2, 8), shift = int(r, 1, 6), top = int(r, 2, 7);
    return numeric('Tìm giá trị lớn nhất khi điểm loại làm mất mẫu nhỏ nhất',
      `Xét $P(x)=\\dfrac{${k}(x-${missing})}{(x-${missing})(x+${shift})}$ với $x$ là số nguyên từ $${missing}$ đến $${missing + top}$. Tính nghịch đảo của giá trị lớn nhất của $P(x)$ rồi nhân kết quả với $${k}$.`,
      missing + shift + 1,
      `Điều kiện của phân thức ban đầu loại $x=${missing}$ và $x=-${shift}$. Với các số còn lại trong đoạn, rút gọn được $P(x)=${f(k, 'x+' + shift)}$. Mẫu dương nhỏ nhất tại $x=${missing + 1}$, cho giá trị lớn nhất $${f(k, missing + shift + 1)}$. Nghịch đảo rồi nhân với $${k}$ cho $${missing + shift + 1}$.`,
      [missing + shift, missing + shift + top, missing + 1]);
  }

  function fractionIdentityValue(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9), c = int(r, 2, 9), h = int(r, 2, 6);
    const coefficient = a + b;
    const x = c + h;
    return numeric('Cộng hai phân thức rồi chọn biến để được giá trị đã cho',
      `Cho biểu thức $P(x)=\\dfrac{${a}}{x-${c}}+\\dfrac{${b}x-${b * c}}{(x-${c})^2}$. Tìm $x$ để $P(x)=${f(coefficient, h)}$.`,
      x,
      `Điều kiện là $x\\ne${c}$. Phân tích tử của phân thức thứ hai thành $${b}(x-${c})$, rồi rút gọn. Hai phân thức cùng mẫu, nên $P(x)=${f(coefficient, 'x-' + c)}$. Vì tử khác $0$, hai phân thức bằng nhau khi hai mẫu bằng nhau. Vậy $x-${c}=${h}$, tức $x=${x}$, thỏa điều kiện.`,
      [c - h, h, c + coefficient]);
  }

  function algebraicDivisionRange(r) {
    const a = int(r, 3, 9), u = int(r, 2, 6), v = int(r, 2, 8), k = int(r, 2, 5);
    const lost = a + 1, end = a + v + 2;
    return numeric('Xác định số nguyên không hợp lệ trong chuỗi nhân và chia phân thức',
      `Xét $P(x)=\\dfrac{x-${a}}{x+${u}}\\cdot\\dfrac{x+${u}}{x-${lost}}:\\dfrac{${k}(x-${a})}{x-${end}}$. Trong các số nguyên từ $0$ đến $${end}$, có bao nhiêu số làm biểu thức xác định?`,
      end - 2,
      `Trong đoạn đã cho, $x+${u}$ luôn dương. Mẫu của phân thức thứ hai loại $x=${lost}$, mẫu của phân thức chia loại $x=${end}$, và phân thức chia bằng $0$ tại $x=${a}$ nên phải loại thêm giá trị này. Ba giá trị bị loại khác nhau. Từ $${end + 1}$ số ban đầu còn $${end - 2}$ số.`,
      [end + 1, end, end - 1]);
  }

  function proportionalDistances(r) {
    const a = int(r, 2, 7), b = int(r, 2, 7), n = int(r, 2, 9);
    return numeric('Dùng hai góc bằng nhau để suy ra tỉ số khoảng cách qua hai đường song song',
      `Hai đường thẳng song song cắt hai tia chung gốc $O$ tại $A,B$ và $C,D$, với $A,C$ cùng một tia, $B,D$ cùng tia còn lại và $A$ nằm giữa $O,C$. Biết $OA=${a * n}$ cm, $AC=${b * n}$ cm và $BD=${b * (n + 1)}$ cm. Tính $OB$ theo xentimét.`,
      a * (n + 1),
      `Vì $AB\\parallel CD$, hai tam giác $OAB$ và $OCD$ có các góc tương ứng bằng nhau nên đồng dạng. Từ $OA/OC=OB/OD$ suy ra $OA/AC=OB/BD$. Thay số, được $OB=${b * (n + 1)}\\cdot${f(a, b)}=${a * (n + 1)}$ cm.`,
      [a * n, (a + b) * (n + 1), b * n]);
  }

  function modelScale(r, reverse = false) {
    const scale = int(r, 3, 11), a = int(r, 3, 11), b = int(r, 3, 9);
    if (reverse) {
      const first = int(r, 2, 5), perimeter = 2 * (a + b);
      return numeric('Ghép hai tỉ số đồng dạng để khôi phục chu vi thật từ hai diện tích',
        `Hai bản vẽ cùng một nền sân chữ nhật có diện tích lần lượt là $${a * b}$ cm² và $${a * b * first * first}$ cm². Chu vi bản nhỏ là $${perimeter}$ cm. Mỗi cạnh thật dài gấp $${scale}$ lần cạnh tương ứng ở bản lớn. Tính chu vi nền sân theo xentimét.`,
        perimeter * first * scale,
        `Tỉ số diện tích bản lớn trên bản nhỏ là $${first * first}$ nên tỉ số chiều dài là $${first}$. Chu vi thật bằng chu vi bản nhỏ nhân với $${first}$ rồi nhân $${scale}$, tức $${perimeter * first * scale}$ cm.`,
        [perimeter * scale, perimeter * first * first * scale, perimeter * (first + scale)]);
    }
    return numeric('Từ tỉ số mô hình tìm kích thước thật của một cạnh',
      `Trong một mô hình, mọi độ dài bằng $${f(1, scale)}$ độ dài thật. Một tấm biển chữ nhật trong mô hình có chiều dài $${a + b}$ cm và chiều rộng $${b}$ cm. Chiều dài thật hơn chiều rộng thật bao nhiêu xentimét?`,
      a * scale,
      `Trên mô hình, hai kích thước chênh nhau $${a + b}-${b}=${a}$ cm. Độ dài thật gấp $${scale}$ lần, nên chênh nhau $${a * scale}$ cm.`,
      [a, (a + b) * scale, b * scale]);
  }

  function pyramidFaceComparison(r) {
    const a = int(r, 2, 8), r0 = a + int(r, 1, 5), s = r0 + int(r, 1, 5);
    const edge = 2 * a;
    const first = 3 * a * r0, second = 3 * a * s;
    return numeric('Dùng diện tích xung quanh để so sánh đường cao mặt bên của hai chóp',
      `Hai hình chóp tam giác đều có đáy là hai tam giác đều cùng cạnh $${edge}$ cm. Diện tích xung quanh lần lượt là $${first}$ cm² và $${second}$ cm². Đường cao của một mặt bên ở hình thứ hai dài hơn đường cao mặt bên ở hình thứ nhất bao nhiêu xentimét?`,
      s - r0,
      `Mỗi hình có ba mặt bên bằng nhau. Nếu đường cao của mỗi mặt bên là $h$ thì diện tích xung quanh bằng $3\\cdot${edge}\\cdot h/2=${3 * a}h$. Đường cao mặt bên hai hình lần lượt là $${first}:${3 * a}=${r0}$ cm và $${second}:${3 * a}=${s}$ cm. Hiệu bằng $${s - r0}$ cm.`,
      [s + r0, 2 * (s - r0), second - first]);
  }

  function pairedSums(r) {
    const a = int(r, 10, 23), x = int(r, 2, 9), y = int(r, 3, 10), k = int(r, 2, 7);
    return numeric('Đổi ẩn bằng các tổng để rút gọn hệ đối xứng',
      `Hệ phương trình $\\begin{cases}x+y=${x + y}\\\\${k}x-${k}y=${k * (x - y)}\\end{cases}$ có nghiệm $(x;y)$. Tính $x^2-y^2+${a}$.`,
      x * x - y * y + a,
      `Hệ cho ngay $x+y=${x + y}$ và $x-y=${x - y}$ sau khi chia phương trình dưới cho $${k}$. Vì $x^2-y^2=(x+y)(x-y)$, kết quả là $${x + y}\\cdot(${x - y})+${a}=${x * x - y * y + a}$.`,
      [x * x - y * y, (x + y) ** 2 + a, x - y + a]);
  }

  function thresholdWithCoupon(r) {
    const price = int(r, 7, 16), rebate = int(r, 2, price - 1), k = int(r, 4, 11);
    const rest = int(r, 1, price - 1);
    const target = price*k - rebate + rest;
    return numeric('Tìm ngưỡng số món để số tiền sau hoàn trả vượt mức yêu cầu',
      `Mỗi phần quà có giá $${price}$ nghìn đồng. Khi đặt ít nhất ba phần, cửa hàng hoàn lại $${rebate}$ nghìn đồng cho cả đơn. Một nhóm cần hóa đơn sau hoàn lại lớn hơn $${target}$ nghìn đồng để dùng khoản hỗ trợ. Hỏi nhóm phải đặt ít nhất bao nhiêu phần quà?`,
      k + 1,
      `Nếu đặt dưới ba phần thì tiền không quá $${2 * price}$ nghìn đồng, chưa đủ. Với $x\\ge3$, chi phí sau hoàn lại là $${price}x-${rebate}$. Điều kiện cho $${price}x\\gt${target + rebate}=${price}\\cdot${k}+${rest}$. Vì $0\\lt${rest}\\lt${price}$, số nguyên nhỏ nhất là $${k + 1}$.`,
      [k, k + 2, k - 1]);
  }

  function mergeMeasurements(r, reverse = false) {
    const h = int(r, 3, 8), start = int(r, 2, 12);
    const a = int(r, 3, 10), b = int(r, 3, 9), c = int(r, 3, 11);
    const add = int(r, 2, 8);
    const total = a + b + c;
    if (reverse) {
      const old = Q(b + c, total), updated = Q(b + c + add, total + add);
      const { n, d } = Q(updated.n * old.d - updated.d * old.n, updated.d * old.d);
      return numeric('So sánh tần số tương đối trước và sau khi thêm số liệu',
        `Ba khoảng $[${start};${start+h})$, $[${start+h};${start+2*h})$, $[${start+2*h};${start+3*h})$ có tần số $${a},${b},${c}$. Bổ sung $${add}$ số liệu vào khoảng cuối. Tần số tương đối gộp của hai khoảng cuối tăng một lượng bằng phân số tối giản $m/n$. Tính $m+n$.`,
        n + d,
        `Trước khi thêm, tần số tương đối gộp là $${f(b + c, total)}$. Sau khi thêm, tử tăng $${add}$ và cỡ mẫu cũng tăng $${add}$, nên tỉ số mới là $${f(b + c + add, total + add)}$. Lấy tỉ số mới trừ tỉ số cũ được $${f(n, d)}$, suy ra $m+n=${n + d}$.`,
        [total + add, (b + c + add) * total, n + d + 1]);
    }
    return numeric('Gộp hai nhóm rồi cập nhật tần số của nhóm mới',
      `Ba khoảng $[${start};${start+h})$, $[${start+h};${start+2*h})$, $[${start+2*h};${start+3*h})$ có tần số $${a},${b},${c}$. Bổ sung $${add}$ số liệu vào khoảng cuối. Nếu gộp hai khoảng cuối thành một nhóm, nhóm mới có tần số bao nhiêu?`,
      b + c + add,
      `Sau khi bổ sung, khoảng cuối có tần số $${c}+${add}=${c + add}$. Gộp với khoảng giữa có $${b}$ số liệu, được $${b + c + add}$.`,
      [b + c, total + add, c + add]);
  }

  function cyclicExteriorAngles(r) {
    const a = int(r, 4, 8), b = int(r, 5, 11), m = int(r, 4, 8);
    return numeric('Ghép góc ngoài với góc đối trong tứ giác nội tiếp',
      `Tứ giác lồi $ABCD$ nội tiếp. Kéo dài $AB$ qua $B$ đến $E$ và kéo dài $BC$ qua $C$ đến $F$. Biết $\\widehat{EBC}$ lớn hơn $\\widehat{FCD}$ đúng $${a * m}^\\circ$, và tổng hai góc này bằng $${(a + 2 * b) * m}^\\circ$. Tính $\\widehat D$ theo độ.`,
      (a + b) * m,
      `Góc $EBC$ kề bù với góc trong $ABC$. Trong tứ giác nội tiếp, góc trong $D$ cũng bù với $ABC$, nên $\\widehat D=\\widehat{EBC}$. Từ tổng và hiệu của hai góc ngoài, góc lớn là $(${(a + 2 * b) * m}+${a * m}):2=${(a + b) * m}^\\circ$.`,
      [b * m, 180 - (a + b) * m, a * m]);
  }

  function sphereScale(r, reverse = false) {
    const a = int(r, 2, 7), b = int(r, 2, 4), factor = b + int(r, 1, 3);
    if (reverse) {
      const sum = 4 * a * a * (b * b + factor * factor);
      return numeric('Khôi phục bán kính từ tổng diện tích rồi tính hệ số thể tích',
        `Hai quả cầu có tỉ số bán kính nhỏ trên bán kính lớn là $${b}:${factor}$. Tổng diện tích hai mặt cầu bằng $${sum}\\pi$ cm². Thể tích quả cầu lớn bằng $m\\pi$ cm³. Tính $3m$.`,
        4 * (a * factor) ** 3,
        `Viết hai bán kính là $${b}t$ và $${factor}t$. Tổng diện tích bằng $4\\pi(${b}^2+${factor}^2)t^2=${sum}\\pi$, nên $t^2=${a*a}$ và $t=${a}$. Bán kính lớn là $${a*factor}$ cm. Do $V=4\\pi R^3/3$, ta được $3m=4\\cdot${a * factor}^3=${4 * (a * factor) ** 3}$.`,
        [4 * (a * b) ** 3, sum, (a * factor) ** 3]);
    }
    return numeric('Tìm diện tích mặt cầu từ đường kính',
      `Một quả cầu có đường kính $${2 * a * factor}$ cm. Diện tích mặt cầu bằng $m\\pi$ cm². Tính $m$.`,
      4 * (a * factor) ** 2,
      `Bán kính bằng nửa đường kính, tức $${a * factor}$ cm. Thay vào công thức $S=4\\pi R^2$, suy ra $m=${4 * (a * factor) ** 2}$.`,
      [(a * factor) ** 2, 16 * (a * factor) ** 2, 2 * a * factor]);
  }

  function ladderClearance(r, reverse = false) {
    const [a, b, c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 8), delta = int(r, 1, 4);
    if (reverse) {
      const extra = int(r, 2, 5);
      return numeric('So sánh vị trí hai chân thang khi chung độ cao tiếp xúc',
        `Một chiếc thang dài $${c * k}$ dm dựa vào tường thẳng đứng, chạm tường ở độ cao $${a * k}$ dm. Một thang khác chạm cùng vị trí trên tường, đặt trên cùng mặt sân ngang ở cùng phía tường, nhưng chân thang xa tường hơn chân thang đầu đúng $${extra}$ dm. Tính bình phương chiều dài thang thứ hai theo dm².`,
        (a * k) ** 2 + (b * k + extra) ** 2,
        `Chân thang đầu cách tường $\\sqrt{${c*k}^2-${a*k}^2}=${b*k}$ dm, nên chân thang thứ hai cách tường $${b * k + extra}$ dm. Dùng Pythagore với độ cao chung, bình phương chiều dài là $${a*k}^2+${b * k + extra}^2=${(a * k) ** 2 + (b * k + extra) ** 2}$.`,
        [(c*k+extra)**2, (c*k)**2+extra**2, (b*k+extra)**2]);
    }
    return numeric('Tính độ cao còn thiếu từ chiều dài thang và chân thang',
      `Một thang dài $${c * k}$ dm có chân cách bức tường thẳng đứng $${a * k}$ dm trên mặt sân ngang. Một vạch trên tường ở độ cao $${b * k + delta}$ dm. Đầu thang còn thấp hơn vạch đó bao nhiêu đề-xi-mét?`,
      delta,
      `Độ cao đầu thang là $\\sqrt{${c*k}^2-${a*k}^2}=${b*k}$ dm. Hiệu với độ cao của vạch là $${b * k + delta}-${b*k}=${delta}$ dm.`,
      [b * k, c * k, delta + 1]);
  }

  return {
    'g8/analysing-charts': { VDC: truncatedAxis },
    'g8/intro-algebraic-fractions': { VDC: maximumRationalValue },
    'g8/add-subtract-algebraic-fractions': { VDC: fractionIdentityValue },
    'g8/multiply-divide-algebraic-fractions': { VDC: algebraicDivisionRange },
    'g8/triangle-similarity-conditions': { VDC: proportionalDistances },
    'g8/similar-shapes': { VD: modelScale, VDC: (r) => modelScale(r, true) },
    'g8/regular-triangular-pyramids': { VDC: pyramidFaceComparison },
    'g9/solving-simultaneous-equations': { VDC: pairedSums },
    'g9/linear-inequalities-one-unknown': { VDC: thresholdWithCoupon },
    'g9/grouped-frequency-tables': { VD: mergeMeasurements, VDC: (r) => mergeMeasurements(r, true) },
    'g9/cyclic-quadrilaterals': { VDC: cyclicExteriorAngles },
    'g9/spheres': { VD: sphereScale, VDC: (r) => sphereScale(r, true) },
    'g9/review-right-triangle-real-life': { VD: ladderClearance, VDC: (r) => ladderClearance(r, true) }
  };
};

