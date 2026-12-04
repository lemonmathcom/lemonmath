'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function oppositeVertexCoordinates(r) {
    const a = int(r, 2, 8), b = int(r, 3, 8), x = int(r, 2, 11), y = int(r, 2, 9);
    const k = int(r, 2, 6), t = int(r, 1, 6);
    return numeric('Khôi phục tọa độ đỉnh từ trọng tâm và một vectơ đã biết',
      `Tam giác $ABC$ có trọng tâm $G(${x};${y})$, đỉnh $A(${x+a};${y+b})$ và $\\overrightarrow{BC}=(${2*k};-${2*t})$. Tính tổng hai tọa độ của $C$.`,
      x+y-(a+b)/2+k-t,
      `Gọi $M$ là trung điểm $BC$. Vì $\\overrightarrow{GM}=-\\overrightarrow{GA}/2$, ta có $M(${f(2*x-a,2)};${f(2*y-b,2)})$. Lại có $\\overrightarrow{MC}=\\overrightarrow{BC}/2=(${k};-${t})$, nên cộng các tọa độ của $M$ và của vectơ $\\overrightarrow{MC}$ cho tổng $${f(2*x+2*y-a-b+2*k-2*t,2)}$.`,
      [x+y+k-t, x+y+(a+b)/2+k-t, x+y-(a+b)/2-k+t]);
  }

  function focusFromAsymptote(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 8);
    return numeric('Suy độ dài tiêu cự hypebol từ hai đường tiệm cận và một đỉnh',
      `Một hypebol có phương trình chính tắc $x^2/u^2-y^2/v^2=1$ với $u,v>0$. Đỉnh trên nửa trục dương $Ox$ có hoành độ $${a*k}$. Một đường tiệm cận có hệ số góc $${f(b,a)}$. Hai tiêu điểm cách nhau bao nhiêu đơn vị?`,
      2*c*k,
      `Đỉnh cho $u=${a*k}$. Tiệm cận có hệ số góc $v/u$, nên $v=${b*k}$. Khoảng cách từ tâm tới mỗi tiêu điểm là $\\sqrt{u^2+v^2}=${c*k}$. Vậy khoảng cách giữa hai tiêu điểm là $${2*c*k}$.`,
      [c*k, 2*(a+b)*k, 2*b*k]);
  }

  function distanceMeasurement(r) {
    const a = int(r, 12, 32), b = int(r, 6, 15), p = int(r, 1, 4), q = int(r, 1, 4);
    return numeric('Suy khoảng chiều dài chặng còn lại từ hai phép đo có sai số',
      `Một tuyến đường gồm hai chặng. Tổng chiều dài đo được là $${10*(a+b)}$ m với sai số tuyệt đối không quá $${p}$ m. Chiều dài chặng đầu đo được là $${10*a}$ m với sai số tuyệt đối không quá $${q}$ m. Từ hai phép đo, chiều dài thật của chặng sau có thể lớn nhất bao nhiêu mét?`,
      10*b+p+q,
      `Chiều dài thật cả tuyến không quá $${10*(a+b)+p}$ m. Chặng đầu dài ít nhất $${10*a-q}$ m. Hiệu lớn nhất của hai độ dài là $${10*(a+b)+p}-${10*a-q}=${10*b+p+q}$ m.`,
      [10*b+p-q, 10*b, 10*b-p-q]);
  }

  function derivativeAsLimit(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9), k = int(r, 2, 7);
    const c = a+int(r, 2, 7), left = -k;
    return numeric('Tính độ thay đổi qua định nghĩa đạo hàm của một hàm phân thức',
      `Cho $f(x)=\\dfrac{${b}}{x+${c+k}}$. Tính $${c*c}\\displaystyle\\lim_{h\\to0}\\dfrac{f(${left}+h)-f(${left})}{h}$.`,
      -b,
      `Tại $x=${left}$, mẫu ban đầu bằng $${c}$. Quy đồng hai phân thức trong tử, ta được $f(${left}+h)-f(${left})=\\dfrac{-${b}h}{${c}(${c}+h)}$. Chia cho $h$ rồi lấy giới hạn, được $-${f(b,c*c)}$. Nhân với $${c*c}$, kết quả là $-${b}$.`,
      [b, -b*c, -c]);
  }

  function interceptingPlanes(r) {
    const a = int(r, 2, 8), b = int(r, 3, 8), k = int(r, 2, 8);
    return numeric('Tính chiều dài thanh thứ hai bị kẹp giữa các mặt phẳng song song',
      `Ba mặt phẳng đôi một song song cắt hai thanh thẳng. Trên thanh đầu, mặt phẳng thứ hai nằm giữa hai mặt phẳng kia, chia đoạn thẳng giữa hai mặt phẳng ngoài thành hai phần dài $${a*k}$ cm và $${b*k}$ cm. Trên thanh thứ hai, phần giữa mặt phẳng thứ nhất và thứ hai dài $${a*(k+1)}$ cm. Đoạn giữa mặt phẳng thứ nhất và thứ ba trên thanh thứ hai dài bao nhiêu xentimét?`,
      (a+b)*(k+1),
      `Định lí Thalès trong không gian cho tỉ số hai đoạn trên thanh thứ hai bằng tỉ số các đoạn tương ứng trên thanh đầu, tức $${a}:${b}$. Một phần theo tỉ lệ dài $${k+1}$ cm. Đoạn cần tìm gồm $${a+b}$ phần, dài $${(a+b)*(k+1)}$ cm.`,
      [(a+b)*k, b*(k+1), a*(k+1)+b*k]);
  }

  function oneSidedRational(r) {
    const a = int(r, 2, 9), b = int(r, 2, 7), h = int(r, 2, 9), q = int(r, 2, 8);
    return numeric('Rút gọn nhân tử chung rồi tính giới hạn tại điểm khuyết',
      `Tính $\\displaystyle\\lim_{x\\to${h}^-}\\dfrac{(x-${h})(${a}x+${b})}{${q}(x-${h})}$ rồi nhân kết quả với $${q}$.`,
      a*h+b,
      `Với $x\\ne${h}$, rút gọn nhân tử $x-${h}$ ở tử và mẫu, được $(${a}x+${b})/${q}$. Khi $x$ tiến đến $${h}$ từ trái, biểu thức tiến đến $${f(a*h+b,q)}$. Nhân với $${q}$ cho kết quả $${a*h+b}$.`,
      [a*h-b, b, q*(a*h+b)]);
  }

  function graphIntersectionCount(r) {
    const a = int(r, 2, 7), x = int(r, 3, 10), c = int(r, 3, 13), k = int(r, 2, 5);
    const base = 2*a**3, low = c-base, high = c+base;
    return numeric('Đếm số mức cắt đồ thị bậc ba tại ba điểm phân biệt',
      `Xét đồ thị $y=(x-${x})^3-${3*a*a}(x-${x})+${c}$. Trong các số nguyên $m$ từ $${low-k}$ đến $${high+k}$, có bao nhiêu giá trị để đường thẳng $y=m$ cắt đồ thị tại ba điểm phân biệt?`,
      high-low-1,
      `Đặt $t=x-${x}$. Đạo hàm $3(t-${a})(t+${a})$ đổi dấu tại $t=-${a}$ và $t=${a}$. Giá trị cực đại là $${high}$, giá trị cực tiểu là $${low}$. Theo ba khoảng đơn điệu, đường ngang gặp đồ thị tại ba điểm phân biệt khi $${low}\\lt m\\lt${high}$. Có $${high-low-1}$ số nguyên như vậy.`,
      [high-low, high-low+1, high-low+2*k+1]);
  }

  function pointFromPerpendicularPlane(r) {
    const a = int(r, 2, 8), b = int(r, 2, 8), c = int(r, 2, 7), t = int(r, 2, 7);
    const x = int(r, 2, 8), y = int(r, 2, 8), z = int(r, 2, 8);
    const X = x+a*t, Y = y+b*t, Z = z+c*t;
    const constant = a*X+b*Y+c*Z;
    return numeric('Thế tham số đường thẳng vào mặt phẳng để suy tọa độ giao điểm',
      `Trong $Oxyz$, đường thẳng qua $A(${x};${y};${z})$ có vectơ chỉ phương $(${a};${b};${c})$. Đường thẳng cắt mặt phẳng $${a}x+${b}y+${c}z=${constant}$ tại $M$. Tính tổng ba tọa độ của $M$.`,
      X+Y+Z,
      `Điểm trên đường thẳng có tọa độ $(${x}+${a}u;${y}+${b}u;${z}+${c}u)$. Thế vào phương trình mặt phẳng, được $${a*x+b*y+c*z}+${a*a+b*b+c*c}u=${constant}$, suy ra $u=${t}$. Tọa độ giao điểm là $(${X};${Y};${Z})$, cho tổng bằng $${X+Y+Z}$.`,
      [x+y+z, X+Y+Z-t, constant]);
  }

  function confirmedBatch(r) {
    const first = int(r, 3, 8), p = int(r, 2, 7), q = int(r, 2, 8);
    const a = first*p, b = (10-first)*q;
    const { n, d } = Q(b, a+b);
    return numeric('Áp dụng Bayes để suy nguồn gốc khi đã biết kết quả kiểm tra',
      `Khi lấy ngẫu nhiên một sản phẩm trong kho, xác suất sản phẩm đến từ máy A là $${10*first}\\%$, còn lại từ B. Xác suất vượt kiểm tra là $${10*p}\\%$ với sản phẩm của A và $${10*q}\\%$ với sản phẩm của B. Biết sản phẩm đã chọn vượt kiểm tra, xác suất nó đến từ B là phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Theo công thức nhân, xác suất đến từ A và vượt kiểm tra là $${f(a,100)}$, còn từ B và vượt kiểm tra là $${f(b,100)}$. Tổng xác suất vượt kiểm tra là $${f(a+b,100)}$. Theo Bayes, lấy $${f(b,100)}$ chia cho tổng này, được $${f(b,a+b)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
      [a+b, a+2*b+1, b+100]);
  }

  return {
    'g10/vectors-in-coordinates': { VDC: oppositeVertexCoordinates },
    'g10/conic-sections': { VDC: focusFromAsymptote },
    'g10/approximations-errors': { VD: distanceMeasurement },
    'g11/derivative-definition': { VDC: derivativeAsLimit },
    'g11/parallel-planes': { VD: interceptingPlanes },
    'g11/function-limits': { VD: oneSidedRational },
    'g12/graphing-functions': { VDC: graphIntersectionCount },
    'g12/line-equation-space': { VDC: pointFromPerpendicularPlane },
    'g12/total-probability-bayes': { VD: confirmedBatch }
  };
};

