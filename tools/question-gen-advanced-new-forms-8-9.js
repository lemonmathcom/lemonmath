'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function productCoefficients(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), c = int(r, 3, 9), q = int(r, 2, 7);
    const p = int(r, 2, 8);
    const second = a*p+b*q+c;
    return numeric('Dùng một hệ số của tích để tìm hệ số khác',
      `Viết $P(x)=(${a}x^2+${b}x+${c})(x^2+${q}x+m)$ dưới dạng thu gọn. Biết hệ số của $x^2$ bằng $${second}$. Tính hệ số của $x$.`,
      b*p+c*q,
      `Các tích tạo ra $x^2$ cho hệ số $${a}m+${b*q}+${c}$. Từ $${a}m+${b*q}+${c}=${second}$ suy ra $m=${p}$. Các tích tạo ra $x$ là $${b}x\\cdot m$ và $${c}\\cdot${q}x$, nên hệ số cần tìm bằng $${b}\\cdot${p}+${c}\\cdot${q}=${b*p+c*q}$.`,
      [c*p+b*q, second, b*p]);
  }

  function symmetricCubeSum(r) {
    const a = int(r, 2, 11), x = int(r, 2, 16);
    const sum = 6*a*a*x;
    return numeric('Cộng hai khai triển lập phương để triệt tiêu phần đối xứng',
      `Biết $(x+${a})^3+(x-${a})^3=2x^3+${sum}$. Tính $x$.`,
      x,
      `Cộng hai khai triển, các hạng tử $3x^2\\cdot${a}$ và $${a}^3$ ở hai biểu thức triệt tiêu từng cặp. Kết quả là $2x^3+6\\cdot${a}^2x=2x^3+${6*a*a}x$. So sánh hai vế, được $${6*a*a}x=${sum}$, nên $x=${x}$.`,
      [2*x, a+x, a*x]);
  }

  function classifyMeterReadings(r, reverse = false) {
    const low = int(r, 8, 15), offset = int(r, 2, 6), high = low+offset;
    const readings = [
      low-1, high, high+2, low, low+1, low-2, high-1, high+1
    ];
    const centimeters = (n) => n*10;
    if (reverse) {
      const upper = int(r, low+1, high+1);
      const valid = readings.filter(n=>n>=low&&n<upper);
      return numeric('Chuẩn hóa đơn vị rồi lọc theo khoảng nửa kín',
        `Nhóm đo chiều dài tám đoạn dây. Bốn kết quả ghi theo mét là $${f(readings[0],10)}$, $${f(readings[1],10)}$, $${f(readings[2],10)}$ và $${f(readings[3],10)}$. Bốn kết quả còn lại ghi theo xentimét là $${readings.slice(4).map(centimeters).join(', ')}$. Cần giữ các kết quả từ $${centimeters(low)}$ cm trở lên và nhỏ hơn $${centimeters(upper)}$ cm. Có bao nhiêu kết quả được giữ?`,
        valid.length,
        `Đổi bốn kết quả đầu sang xentimét, được $${readings.slice(0,4).map(centimeters).join(', ')}$. Sau khi so sánh cả tám số đo với hai đầu mút, các kết quả hợp lệ theo xentimét là $${valid.map(centimeters).join(', ')}$. Vậy có $${valid.length}$ kết quả.`,
        [valid.length+1, valid.length-1, readings.length-valid.length]);
    }
    const pivot = int(r, low, high+2);
    const valid = readings.filter(n=>n>=pivot);
    const validText = valid.map(centimeters).join(', ');
    return numeric('Lọc một danh sách số liệu theo tiêu chí xác định',
      `Tám mẫu có độ dài theo xentimét lần lượt là $${readings.map(centimeters).join(', ')}$. Có bao nhiêu mẫu dài ít nhất $${centimeters(pivot)}$ cm?`,
      valid.length,
      `Mẫu đúng bằng ngưỡng cũng đạt yêu cầu. Các độ dài đạt yêu cầu theo xentimét là $${validText}$, tính cả những mẫu có số đo trùng nhau. Có $${valid.length}$ mẫu.`,
      [valid.length-1, valid.length+1, readings.length-valid.length]);
  }

  function competingPlans(r, reverse = false) {
    const a = int(r, 2, 8), less = a+int(r, 2, 6), x = int(r, 4, 14);
    const base = int(r, 5, 23), saving = int(r, 1, 8);
    if (reverse) {
      const deposit = base+(less-a)*x+saving;
      return numeric('Lập phương trình khi hai cách tính phí có khoản hoàn lại',
        `Gói A thu phí cố định $${base}$ nghìn đồng và $${less}$ nghìn đồng mỗi giờ. Gói B thu phí cố định $${deposit}$ nghìn đồng và $${a}$ nghìn đồng mỗi giờ, rồi hoàn lại $${saving}$ nghìn đồng một lần. Dùng bao nhiêu giờ thì số tiền cuối cùng của hai gói bằng nhau?`,
        x,
        `Gọi $t$ là số giờ. Chi phí hai gói lần lượt là $${base}+${less}t$ và $${deposit}+${a}t-${saving}$. Cho hai biểu thức bằng nhau rồi chuyển vế, được $${less-a}t=${(less-a)*x}$. Vậy $t=${x}$.`,
        [x+saving, x-1, (less-a)*x]);
    }
    const total = base+a*x-saving;
    return numeric('Tìm số giờ từ phí cố định và khoản giảm cuối cùng',
      `Tiền thuê gồm phí cố định $${base}$ nghìn đồng và $${a}$ nghìn đồng mỗi giờ. Khách được giảm $${saving}$ nghìn đồng trên tổng chi phí. Số tiền phải trả là $${total}$ nghìn đồng. Khách đã thuê bao nhiêu giờ?`,
      x,
      `Gọi số giờ thuê là $t$. Ta có $${base}+${a}t-${saving}=${total}$. Suy ra $${a}t=${total}-${base}+${saving}=${a*x}$ nên $t=${x}$.`,
      [x+saving, x-1, a*x]);
  }

  function rectangularDiagonal(r, reverse = false) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 8), u = a*k, v = b*k, d = c*k;
    if (reverse) {
      return numeric('Tìm diện tích từ chu vi và đường chéo mà không cần tìm từng cạnh',
        `Một hình chữ nhật có chu vi $${2*(u+v)}$ cm và đường chéo dài $${d}$ cm. Tính diện tích theo cm².`,
        u*v,
        `Gọi $x,y$ là độ dài hai cạnh kề nhau. Nửa chu vi cho $x+y=${u+v}$. Theo Pythagore, $x^2+y^2=${d*d}$. Khai triển $(x+y)^2$ rồi trừ $x^2+y^2$, ta được $2xy=${(u+v)**2}-${d*d}=${2*u*v}$. Diện tích là $xy=${u*v}$ cm².`,
        [2*u*v, (u+v)*d, d*d]);
    }
    return numeric('So sánh đường đi qua góc với đường đi chéo',
      `Một sân hình chữ nhật dài $${v}$ m và rộng $${u}$ m. Đi giữa hai góc đối diện qua đúng hai cạnh sân dài hơn đi thẳng theo đường chéo bao nhiêu mét?`,
      u+v-d,
      `Qua hai cạnh phải đi $${u+v}$ m. Hai cạnh vuông góc nên đường chéo dài $\\sqrt{${u}^2+${v}^2}=${d}$ m. Chênh lệch là $${u+v}-${d}=${u+v-d}$ m.`,
      [u+v, d, d-v]);
  }

  function farthestCircle(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 8), radius=a*k, distance=b*k;
    return numeric('Khôi phục bán kính từ hai khoảng cách cực trị tới đường tròn',
      `Điểm $P$ ở ngoài đường tròn tâm $O$. Khoảng cách ngắn nhất từ $P$ đến một điểm trên đường tròn là $${distance-radius}$ cm và khoảng cách dài nhất là $${distance+radius}$ cm. Lấy $Q$ trên đường tròn sao cho $OQ\\perp OP$. Tính $PQ$ theo xentimét.`,
      c*k,
      `Theo bất đẳng thức tam giác, khoảng cách từ $P$ đến điểm trên đường tròn nằm giữa $OP-R$ và $OP+R$, với $R$ là bán kính. Hai giá trị biên đạt được tại hai giao điểm của đường thẳng $OP$ với đường tròn. Từ tổng và hiệu hai khoảng cách biên, suy ra $OP=${distance}$ cm và $R=${radius}$ cm. Tam giác $POQ$ vuông tại $O$, nên $PQ=\\sqrt{${distance}^2+${radius}^2}=${c*k}$ cm.`,
      [distance+radius, distance-radius, 2*radius]);
  }

  function rankInFrequencyTable(r, reverse = false) {
    const a = int(r, 2, 7), h = int(r, 2, 4);
    const b = a+h, c = b+h, d = c+h;
    const first = int(r, 3, 9), second = int(r, 3, 8), third = int(r, 3, 8), last = int(r, 3, 8);
    if (reverse) {
      const start = first+int(r, 1, second), end = first+second+third+int(r, 1, last);
      return numeric('Xác định hai giá trị ở hai vị trí sau khi sắp theo bảng tần số',
        `Một bảng tần số ghi bốn giá trị $${a},${b},${c},${d}$ với các tần số tương ứng $${first},${second},${third},${last}$. Sắp toàn bộ số liệu theo thứ tự tăng dần, tính từ vị trí $1$. Giá trị ở vị trí $${end}$ lớn hơn giá trị ở vị trí $${start}$ bao nhiêu?`,
        d-b,
        `Giá trị $${b}$ chiếm các vị trí từ $${first+1}$ đến $${first+second}$ nên nằm ở vị trí $${start}$. Giá trị $${d}$ xuất hiện từ vị trí $${first+second+third+1}$ đến $${first+second+third+last}$, bao gồm vị trí $${end}$. Hiệu là $${d}-${b}=${d-b}$.`,
        [c-b, d-a, end-start]);
    }
    return numeric('Đọc giá trị tại đầu một nhóm trong dãy đã sắp',
      `Một bảng tần số có ba giá trị $${a},${b},${c}$ với tần số lần lượt $${first},${second},${third}$. Sắp các số liệu tăng dần và đánh số từ $1$. Giá trị ở vị trí $${first+1}$ là bao nhiêu?`,
      b,
      `Các vị trí từ $1$ đến $${first}$ đều mang giá trị $${a}$. Vị trí $${first+1}$ bắt đầu nhóm kế tiếp, có giá trị $${b}$.`,
      [a, c, first+second]);
  }

  function inscribedOpposite(r, reverse = false) {
    const small = int(r, 24, 78);
    if (reverse) {
      const difference = 180-2*small;
      return numeric('Dùng hai góc nội tiếp chắn hai cung bù nhau quanh đường tròn',
        `Hai điểm $M,N$ ở hai cung $AB$ khác nhau của cùng một đường tròn. Góc $AMB$ nhỏ hơn góc $ANB$ đúng $${difference}^\\circ$. Tính số đo cung nhỏ $AB$ theo độ.`,
        2*small,
        `Hai góc nội tiếp chắn hai cung $AB$ khác nhau, có tổng số đo cung bằng $360^\\circ$. Do đó hai góc có tổng $180^\\circ$. Góc nhỏ bằng $(180-${difference}):2=${small}^\\circ$, chắn cung nhỏ $AB$ có số đo $${2*small}^\\circ$.`,
        [small, difference, 360-2*small]);
    }
    return numeric('Tính góc ngoài từ hai góc nội tiếp cùng chắn một cung',
      `Trên một đường tròn, hai điểm $M,N$ khác nhau thuộc cùng một cung $AB$. Biết $\\widehat{AMB}=${small}^\\circ$. Tia $NX$ đối với tia $NA$. Tính số đo góc $XNB$.`,
      180-small,
      `Hai góc nội tiếp $AMB$ và $ANB$ chắn cùng một cung $AB$ nên $\\widehat{ANB}=${small}^\\circ$. Vì $NX$ và $NA$ là hai tia đối nhau, góc $XNB$ kề bù với góc $ANB$. Vậy $\\widehat{XNB}=180^\\circ-${small}^\\circ=${180-small}^\\circ$.`,
      [small, 2*small, 180-2*small]);
  }

  function twoSurveyChoices(r, reverse = false) {
    const a = int(r, 2, 8), b = int(r, 2, 8), c = int(r, 2, 7), d = int(r, 2, 9);
    const total = (a+b)*(c+d);
    if (reverse) {
      const favorable = a*d+b*c;
      const { n, d: denominator } = Q(favorable,total);
      return numeric('Tính xác suất đúng một người đạt từ hai nhóm độc lập',
        `Nhóm A có $${a+b}$ học sinh, $${a}$ em đạt chỉ tiêu. Nhóm B có $${c+d}$ học sinh, $${c}$ em đạt. Chọn ngẫu nhiên một người từ mỗi nhóm. Xác suất có đúng một người đạt là phân số tối giản $m/n$. Tính $m+n$.`,
        n+denominator,
        `Không gian mẫu gồm $${total}$ cặp theo thứ tự nhóm A rồi B. Trường hợp chỉ A đạt có $${a*d}$ cặp, trường hợp chỉ B đạt có $${b*c}$ cặp. Hai trường hợp không trùng nhau, nên xác suất là $${f(favorable,total)}=${f(n,denominator)}$. Tổng tử và mẫu bằng $${n+denominator}$.`,
        [total, n+denominator+1, favorable+total]);
    }
    const favorable = a*c;
    const { n, d: denominator } = Q(favorable,total);
    return numeric('Ghép số cách chọn thuận lợi từ hai nhóm',
      `Nhóm A có $${a+b}$ bạn, trong đó $${a}$ bạn chọn môn Toán. Nhóm B có $${c+d}$ bạn, trong đó $${c}$ bạn chọn môn Toán. Chọn ngẫu nhiên một bạn từ mỗi nhóm. Xác suất cả hai đều chọn môn Toán là phân số tối giản $m/n$. Tính $m+n$.`,
      n+denominator,
      `Chọn được $${total}$ cặp đồng khả năng. Trong đó có $${a}\\cdot${c}=${favorable}$ cặp mà cả hai cùng chọn Toán. Xác suất bằng $${f(favorable,total)}=${f(n,denominator)}$, nên $m+n=${n+denominator}$.`,
      [total, n+denominator+1, favorable+total]);
  }

  function completeTheSquare(r) {
    const h = int(r, 3, 15), t = int(r, 1, h-1), a = int(r, 2, 6);
    const c = a*(h*h-t*t);
    return numeric('Tìm độ tăng của hệ số tự do để hai nghiệm nhập thành nghiệm kép',
      `Cần cộng thêm bao nhiêu vào hệ số tự do của phương trình $${a}x^2-${2*a*h}x+${c}=0$ để phương trình mới có đúng một nghiệm thực?`,
      a*t*t,
      `Ba hạng tử ở vế trái bằng $${a}(x-${h})^2-${a*t*t}$. Sau khi cộng $m$, phương trình có đúng một nghiệm khi bình phương bằng $0$, tức $m=${a*t*t}$. Nếu vế phải của phương trình bình phương dương thì có hai nghiệm, còn nếu âm thì vô nghiệm.`,
      [a*t, a*h*h, c]);
  }

  return {
    'g8/g8-multiplying-polynomials': { VDC: productCoefficients },
    'g8/cubes-of-sums-differences': { VDC: symmetricCubeSum },
    'g8/g8-collecting-classifying-data': { VD: classifyMeterReadings, VDC: (r) => classifyMeterReadings(r, true) },
    'g8/linear-equations-one-unknown': { VD: competingPlans, VDC: (r) => competingPlans(r, true) },
    'g8/pythagoras-theorem': { VD: rectangularDiagonal, VDC: (r) => rectangularDiagonal(r, true) },
    'g9/intro-to-circles': { VDC: farthestCircle },
    'g9/frequency-tables-charts': { VD: rankInFrequencyTable, VDC: (r) => rankInFrequencyTable(r, true) },
    'g9/inscribed-angles': { VD: inscribedOpposite, VDC: (r) => inscribedOpposite(r, true) },
    'g9/review-statistics-probability-g9': { VD: twoSurveyChoices, VDC: (r) => twoSurveyChoices(r, true) },
    'g9/quadratic-equations': { VDC: completeTheSquare }
  };
};

