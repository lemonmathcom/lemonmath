'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function symmetricPolynomial(r, reverse = false) {
    const a = int(r, 2, 8), b = int(r, 2, 9), x = int(r, 2, 7), y = int(r, 1, 6);
    const sum = x + y, prod = x * y;
    if (reverse) {
      const coefficient = 2 * a + b;
      const answer = a * sum * sum + b * prod;
      return numeric('Đổi tổng bình phương về đa thức theo tổng và tích',
        `Biết $x+y=${sum}$ và $xy=${prod}$. Tính $${a}x^2+${coefficient}xy+${a}y^2$ mà không cần tìm riêng $x$ và $y$.`,
        answer,
        `Gom $${a}x^2+${2*a}xy+${a}y^2=${a}(x+y)^2$. Đa thức còn lại bằng $${a}(x+y)^2+${b}xy$. Thay số được $${a}\\cdot${sum}^2+${b}\\cdot${prod}=${answer}$.`,
        [answer-2*a*prod, answer-b*prod, a*sum+b*prod]);
    }
    const value = a * (x-y)**2 + b*prod;
    return numeric('Tính giá trị đa thức đã viết theo hiệu và tích hai biến',
      `Cho $P(x,y)=${a}(x-y)^2+${b}xy$. Biết $x-y=${x-y}$ và $xy=${prod}$. Tính $P(x,y)$.`,
      value,
      `Đa thức được viết theo hiệu $x-y$ và tích $xy$. Thay vào được $${a}\\cdot(${x-y})^2+${b}\\cdot${prod}=${value}$.`,
      [a*(x-y)+b*prod, a*(x-y)**2-b*prod, b*prod+a*prod]);
  }

  function tariffGraph(r, reverse = false) {
    const base = int(r, 7, 18), rate = int(r, 3, 9), free = int(r, 2, 7), step = int(r, 2, 6);
    const target = base + rate*step;
    const description = `Giá thuê $T(t)$ tính theo nghìn đồng. Nếu giữ xe không quá $${free}$ giờ thì trả $${base}$ nghìn đồng. Nếu giữ lâu hơn thì mỗi giờ vượt quá $${free}$ giờ tính thêm $${rate}$ nghìn đồng. Thời gian $t$ được tính theo số giờ nguyên dương.`;
    if (reverse) {
      const extra = int(r, 1, 5);
      const low = target - rate + int(r, 1, rate-1), budget = target + rate*extra + int(r, 1, rate-1);
      return numeric('Đọc ngược quy tắc hàm số cho từng khoảng',
        description + ` Có bao nhiêu giá trị của $t$ mà giá thuê nằm trong đoạn từ $${low}$ đến $${budget}$ nghìn đồng, kể cả hai đầu?`,
        extra+1,
        `Mức thấp nhất đã lớn hơn phí cơ bản $${base}$. Viết $T(t)=${base}+${rate}(t-${free})$ khi $t\gt ${free}$. Mức đầu tiên đạt ít nhất $${low}$ là $${target}$ tại $t=${free+step}$. Mức cuối cùng còn trong giới hạn là $${target+rate*extra}$ tại $t=${free+step+extra}$. Đếm cả hai đầu được $${extra+1}$ giá trị.`,
        [extra, extra+2, free+step+extra]);
    }
    return numeric('Tìm hiệu hai giá trị của hàm số cho theo từng khoảng',
      description + ` Hỏi giá thuê $${free+step}$ giờ nhiều hơn giá thuê $${free-1}$ giờ bao nhiêu nghìn đồng?`,
      rate*step,
      `Giá ở $${free-1}$ giờ bằng phí cơ bản $${base}$. Giá ở $${free+step}$ giờ gồm phí cơ bản và $${step}$ giờ tính thêm. Phần chênh lệch bằng $${step}\\cdot${rate}=${step*rate}$ nghìn đồng.`,
      [target, target+rate, (step+1)*rate]);
  }

  function crossingWindow(r, reverse = false) {
    const a = int(r, 2, 8), diff = int(r, 2, 6), b = int(r, 3, 15), meet = int(r, 3, 9);
    const m = a + diff, c = b + diff*meet;
    if (reverse) {
      const radius = int(r, 1, meet-1);
      const tolerance = radius*diff + int(r, 1, diff-1);
      return numeric('Đếm hoành độ nguyên có hai giá trị tuyến tính đủ gần',
        `Cho hai hàm số $f(x)=${a}x+${c}$ và $g(x)=${m}x+${b}$. Có bao nhiêu số nguyên $x$ sao cho $|f(x)-g(x)|\\le ${tolerance}$?`,
        2 * radius+1,
        `Lấy hiệu được $|f(x)-g(x)|=${diff}|x-${meet}|$. Vì $${tolerance}$ nằm giữa $${radius*diff}$ và $${(radius+1)*diff}$, khoảng cách nguyên $|x-${meet}|$ tối đa là $${radius}$. Có các số nguyên từ $${meet-radius}$ đến $${meet+radius}$, tổng cộng $${2*radius+1}$.`,
        [2*radius, radius+1, 2*radius+3]);
    }
    const shift = int(r, 2, 8);
    return numeric('Dùng tính tuyến tính để chia đều hai thay đổi tung độ',
      `Đồ thị đường thẳng $y=ax+b$ đi qua $A(${meet};${b})$ và $B(${meet+2*shift};${b+2*a*shift})$. Tính tung độ của điểm trên đồ thị có hoành độ $${meet+shift}$.`,
      b+a*shift,
      `Khi hoành độ thay đổi như nhau trên đồ thị hàm số bậc nhất, tung độ cũng thay đổi như nhau. Hoành độ đã cho là trung điểm giữa hai hoành độ của $A$ và $B$, nên tung độ tương ứng bằng $(${b}+${b+2*a*shift}):2=${b+a*shift}$.`,
      [b, b+2*a*shift, a*shift]);
  }

  function spinnerThreshold(r, reverse = false) {
    const n = int(r, 5, 12), m = int(r, 5, 11), k = int(r, 3, Math.min(n, m));
    if (reverse) {
      const answer = k * (k-1) / 2;
      return numeric('Đếm kết quả thuận lợi theo từng giá trị của vòng quay thứ nhất',
        `Hai vòng quay có các ô bằng nhau, đánh số lần lượt từ $1$ đến $${n}$ và từ $1$ đến $${m}$. Quay mỗi vòng một lần, ghi cặp số theo thứ tự vòng thứ nhất rồi vòng thứ hai. Có bao nhiêu cặp có tổng không vượt quá $${k}$?`,
        answer,
        `Nếu số thứ nhất bằng $1$ thì số thứ hai có $${k-1}$ cách; nếu bằng $2$ thì có $${k-2}$ cách. Tiếp tục đến số thứ nhất bằng $${k-1}$ thì còn một cách. Các giá trị lớn hơn không cho kết quả thuận lợi. Có $1+2+\\cdots+${k-1}=${answer}$ cặp.`,
        [k*(k+1)/2, k-1, (k-1)**2]);
    }
    return numeric('Đếm phần bù trong không gian mẫu của hai vòng quay',
      `Hai vòng quay có các ô bằng nhau, đánh số từ $1$ đến $${n}$ và từ $1$ đến $${m}$. Quay mỗi vòng một lần. Có bao nhiêu cặp kết quả mà số của vòng thứ nhất khác $1$?`,
      (n-1)*m,
      `Có $${n}\\cdot${m}$ cặp theo thứ tự. Những cặp có số thứ nhất bằng $1$ có $${m}$ cách chọn số thứ hai. Số cặp thuận lợi là $${n}\\cdot${m}-${m}=${(n-1)*m}$.`,
      [n*m, (n-1)*(m-1), m]);
  }

  function squaredRootQuotient(r, reverse = false) {
    const p = int(r, 2, 10), m = int(r, 2, 7), h = int(r, 2, 10), t = int(r, 2, 9);
    if (reverse) {
      return numeric('Giữ giá trị tuyệt đối khi ghép căn của thương',
        `Phương trình $\\dfrac{\\sqrt{${p*m*m}(x-${h})^2}}{\\sqrt{${p}}}=${m*t}$ có hai nghiệm thực. Tính tích hai nghiệm.`,
        h*h-t*t,
        `Gộp hai căn thành $\\sqrt{${m*m}(x-${h})^2}=${m}|x-${h}|$. Do đó $|x-${h}|=${t}$, có hai nghiệm $${h-t}$ và $${h+t}$. Tích hai nghiệm là $${h*h-t*t}$.`,
        [h*h+t*t, 2*h, h*h]);
    }
    return numeric('Khai căn của một thương sau khi nhân hai căn ở tử',
      `Tính $\\dfrac{\\sqrt{${p*m*m}}\\cdot\\sqrt{${h*h*t}}}{\\sqrt{${p*t}}}$.`,
      m*h,
      `Gộp tích và thương dưới một căn vì các thừa số dương. Biểu thức bằng $\\sqrt{\\dfrac{${p*m*m}\\cdot${h*h*t}}{${p*t}}}=\\sqrt{${m*m*h*h}}=${m*h}$.`,
      [m*h*t, m+h, m*h*p]);
  }

  function slopeOfSight(r, reverse = false) {
    const unit = int(r, 2, 7), a = int(r, 2, 6), b = a + int(r, 1, 4), height = int(r, 4, 9);
    if (reverse) {
      const gap = (b-a)*unit;
      return numeric('Tính khoảng cách tới chân cột từ hai tang và khoảng dịch chuyển',
        `Một cột thẳng đứng trên sân ngang. Hai điểm quan sát nằm trên cùng một tia xuất phát từ chân cột. Điểm gần hơn cách điểm xa hơn $${gap}$ m. Tang của góc tạo bởi đường ngắm đến đỉnh cột với mặt sân lần lượt ở điểm gần và điểm xa là $${f(height,a)}$ và $${f(height,b)}$. Điểm xa cách chân cột bao nhiêu mét?`,
        b*unit,
        `Cùng một chiều cao, khoảng cách ngang tỉ lệ nghịch với tang. Hai khoảng cách có tỉ số $${a}:${b}$. Hiệu $${b-a}$ phần bằng $${gap}$ m nên mỗi phần dài $${unit}$ m. Khoảng cách xa là $${b}\\cdot${unit}=${b*unit}$ m.`,
        [a*unit, (a+b)*unit, height*unit]);
    }
    const [p,q,h] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    return numeric('Dùng tỉ số sin với một góc nhọn để tìm độ cao',
      `Một đoạn đường dốc thẳng dài $${h*unit}$ m. Sin của góc giữa đường dốc và phương ngang là $${f(p,h)}$. Hai đầu đoạn dốc chênh nhau bao nhiêu mét về độ cao?`,
      p*unit,
      `Độ chênh cao là cạnh góc vuông đối diện góc giữa đường dốc và phương ngang, còn độ dài dốc là cạnh huyền. Do đó độ chênh cao bằng $${f(p,h)}\\cdot${h*unit}=${p*unit}$ m.`,
      [q*unit, h*unit, (h-p)*unit]);
  }

  function conjugates(r, reverse = false) {
    const p = pick(r, [2,3,5,6,7,10,11]), a = int(r, 4, 12), k = int(r, 2, 9);
    const product = a*a-p;
    if (reverse) {
      return numeric('Cộng hai phân thức có mẫu là hai biểu thức liên hợp',
        `Tính $${k*product}\\left(\\dfrac{1}{${a}-\\sqrt{${p}}}+\\dfrac{1}{${a}+\\sqrt{${p}}}\\right)$.`,
        2*k*a,
        `Tích hai mẫu là $${a}^2-${p}=${product}$. Khi quy đồng, tổng hai tử bằng $(${a}+\\sqrt{${p}})+(${a}-\\sqrt{${p}})=${2*a}$. Nhân với $${k*product}$ cho kết quả $${2*k*a}$.`,
        [k*a, 2*k*p, 2*a+product]);
    }
    return numeric('Thu gọn tích liên hợp để khử căn',
      `Tính $(${a}-${k}\\sqrt{${p}})(${a}+${k}\\sqrt{${p}})$.`,
      a*a-k*k*p,
      `Dùng $(u-v)(u+v)=u^2-v^2$, tích bằng $${a}^2-(${k}\\sqrt{${p}})^2=${a*a}-${k*k*p}=${a*a-k*k*p}$.`,
      [a*a-k*p, a*a+k*k*p, a*a-k*k]);
  }

  function weightedBatches(r) {
    const first = int(r, 3, 9)*20, low = int(r, 2, 5)*5;
    const gap = int(r, 1, 4)*5, mid = low+gap, high = mid+gap;
    return numeric('Dùng tần số tương đối chung để so cỡ của hai đợt',
      `Đợt A kiểm tra $${first}$ sản phẩm, tần số tương đối của nhóm đạt chuẩn là $${low}\\%$. Đợt B có tần số tương đối đạt chuẩn là $${high}\\%$. Gộp hai đợt thì tần số tương đối của nhóm đạt chuẩn là $${mid}\\%$. Đợt B có bao nhiêu sản phẩm đạt chuẩn?`,
      first*high/100,
      `Nếu so với mức chung $${mid}\\%$, đợt A thiếu $${gap}$ điểm phần trăm còn đợt B thừa đúng $${gap}$ điểm phần trăm. Để lượng thiếu và thừa bù vừa đủ, hai đợt phải có cỡ mẫu bằng nhau. Vậy đợt B có $${first}$ sản phẩm và $${first}\\cdot${high}\\%=${first*high/100}$ sản phẩm đạt chuẩn.`,
      [first*mid/100, first*low/100, first]);
  }

  return {
    'g8/polynomials-several-variables': { VD: symmetricPolynomial, VDC: (r) => symmetricPolynomial(r, true) },
    'g8/intro-functions-graphs': { VD: tariffGraph, VDC: (r) => tariffGraph(r, true) },
    'g8/linear-functions-graphs': { VD: crossingWindow, VDC: (r) => crossingWindow(r, true) },
    'g8/possible-favourable-outcomes': { VD: spinnerThreshold, VDC: (r) => spinnerThreshold(r, true) },
    'g9/square-roots-multiply-divide': { VD: squaredRootQuotient, VDC: (r) => squaredRootQuotient(r, true) },
    'g9/acute-angle-trig-ratios': { VD: slopeOfSight, VDC: (r) => slopeOfSight(r, true) },
    'g9/review-radical-expressions': { VD: conjugates, VDC: (r) => conjugates(r, true) },
    'g9/relative-frequency-tables': { VDC: weightedBatches }
  };
};

