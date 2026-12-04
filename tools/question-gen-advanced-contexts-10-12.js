'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function compareQuadratics(r) {
    const a = int(r, 2, 6), b = a + int(r, 2, 8), c = int(r, 2, 7), offset = int(r, 2, 8);
    const start = -(b + offset), end = b + offset;
    const answer = b-a+2*offset+2;
    return numeric('So sánh hai tam thức qua dấu của hiệu rồi đếm hoành độ nguyên',
      `Cho $P(x)=${c+1}x^2+${b-a}x+${c}$ và $Q(x)=${c}x^2+${a*b+c}$. Có bao nhiêu số nguyên $x$ từ $${start}$ đến $${end}$ thỏa $P(x)\\ge Q(x)$?`,
      answer,
      `Lấy hiệu $P(x)-Q(x)=x^2+${b-a}x-${a*b}=(x-${a})(x+${b})$. Hiệu không âm khi $x\\le-${b}$ hoặc $x\\ge${a}$. Từ $${start}$ đến $-${b}$ có $${offset+1}$ số nguyên. Từ $${a}$ đến $${end}$ có $${end-a+1}$ số nguyên. Tổng là $${answer}$.`,
      [answer - 2, a + b - 1, end - start + 1]);
  }

  function implicationRectangles(r, reverse = false) {
    const side = int(r, 3, 9), lower = int(r, 1, side - 1), max = side + int(r, 2, side);
    if (reverse) {
      const count = (max-side) * (max-side+1) / 2;
      return numeric('Đếm phản ví dụ cho một mệnh đề đảo về chu vi',
        `Xét các hình chữ nhật có hai cạnh nguyên dương $a\\le b\\le ${max}$. Mệnh đề “Nếu cả hai cạnh đều lớn hơn $${side}$ thì chu vi lớn hơn $${4*side}$” đúng. Có bao nhiêu cặp $(a;b)$ bác bỏ mệnh đề đảo?`,
        count,
        `Mệnh đề đảo sai khi chu vi lớn hơn $${4*side}$ nhưng ít nhất một cạnh không vượt $${side}$. Do $a\\le b$, ta cần $a\\le${side}$ và $a+b\\gt${2*side}$. Với $a=${side}$ có $${max-side}$ cách chọn $b$, với $a$ giảm một đơn vị thì ít đi một cách, đến khi còn một cách. Số cặp là $1+\\cdots+${max-side}=${count}$.`,
        [(max-side)**2, count - 1, max-side]);
    }
    const target = 2*side - lower + 1;
    return numeric('Tìm điều kiện để một cặp kích thước bác bỏ mệnh đề',
      `Xét mệnh đề “Nếu chu vi hình chữ nhật lớn hơn $${4*side}$ thì cả hai cạnh đều lớn hơn $${side}$”. Cạnh thứ nhất dài $${lower}$ đơn vị. Cạnh thứ hai là số nguyên dương. Độ dài nhỏ nhất của cạnh thứ hai để hình này là một phản ví dụ bằng bao nhiêu?`,
      target,
      `Cạnh thứ nhất dài $${lower}$, nên kết luận cả hai cạnh lớn hơn $${side}$ sai. Để là phản ví dụ, giả thiết chu vi vẫn phải đúng. Ta cần $2(${lower}+b)\\gt${4*side}$, hay $b\\gt${target-1}$. Số nguyên nhỏ nhất là $${target}$.`,
      [target-1, target+1, side+1]);
  }

  function shiftedLogGrowth(r) {
    const a = int(r, 2, 5), k = int(r, 2, 7), h = int(r, 2, 9), x = int(r, 2, 6);
    const first = 1 + a ** k;
    return numeric('Dùng tính chất lôgarit để tìm giao điểm sau khi tách thừa số mũ',
      `Cho $f(x)=\\log_{${a}}(${a}^x+${a}^{x+${k}})$. Biết $f(${h})=t$. Tìm hoành độ điểm trên đồ thị có tung độ bằng $t+${x}$.`,
      h + x,
      `Đặt $${a}^x$ làm thừa số chung trong lôgarit, ta được $f(x)=x+\\log_{${a}}(${first})$. Do đó $f(x)-f(${h})=x-${h}$. Điều kiện đã cho tương đương $x-${h}=${x}$, suy ra $x=${h+x}$.`,
      [h - x, h + k, h + x + k]);
  }

  function exponentWithShift(r) {
    const a = int(r, 2, 5), m = int(r, 1, 4), left = int(r, 1, 4), right = left + int(r, 1, 3);
    const p = a**left, q = a**right;
    return numeric('Dùng phép đặt ẩn phụ khi số mũ có cả thuận và nghịch',
      `Phương trình $${a}^{x-${m}}+${p*q}\\cdot${a}^{${m}-x}=${p+q}$ có hai nghiệm $x_1,x_2$. Tính $|x_1-x_2|$.`,
      right - left,
      `Đặt $t=${a}^{x-${m}}>0$, khi đó $${a}^{${m}-x}=1/t$. Nhân phương trình với $t$ và phân tích, được $(t-${p})(t-${q})=0$. Vì $${p}=${a}^{${left}}$ và $${q}=${a}^{${right}}$, các nghiệm là $${m+left}$ và $${m+right}$. Hiệu tuyệt đối là $${right-left}$.`,
      [left+right, right-left+m, m+right]);
  }

  function exclusiveProbability(r) {
    const a = int(r, 2, 8), b = int(r, 2, 8), both = int(r, 1, 5), none = int(r, 2, 7);
    const n = a + b + both + none;
    const ratio = Q(a + b, n);
    return numeric('Tách phần giao từ xác suất của hợp và hai biến cố thành phần',
      `Khi chọn ngẫu nhiên một người, xác suất người đó thích A là $${f(a + both, n)}$, thích B là $${f(b + both, n)}$ và không thích loại nào trong hai loại là $${f(none, n)}$. Xác suất người đó thích đúng một loại là phân số tối giản $m/n$. Tính $m+n$.`,
      ratio.n + ratio.d,
      `Xác suất thích ít nhất một loại là $${f(n-none,n)}$. Dùng công thức cộng, xác suất thích cả hai bằng $${f(a+both,n)}+${f(b+both,n)}-${f(n-none,n)}=${f(both,n)}$. Trừ phần giao khỏi xác suất của hợp, được $${f(a+b,n)}=${f(ratio.n,ratio.d)}$. Tổng tử và mẫu là $${ratio.n+ratio.d}$.`,
      [n, n + a + b + 1, n - both]);
  }

  function parallelReliability(r) {
    const a = int(r, 2, 6), b = int(r, 2, 7), c = int(r, 2, 8);
    const denom = 1000;
    const fails = (10-a)*(10-b)*(10-c);
    return numeric('Suy xác suất của một biến cố độc lập từ xác suất phần bù của hệ',
      `Ba thiết bị A, B, C hoạt động độc lập. Xác suất A chạy được là $${10*a}\\%$, B chạy được là $${10*b}\\%$. Xác suất không thiết bị nào chạy được bằng $${f(fails, denom)}$. Hỏi xác suất C chạy được bằng bao nhiêu phần trăm?`,
      10*c,
      `A và B không chạy được với xác suất lần lượt là $${f(10-a, 10)}$ và $${f(10-b,10)}$. Gọi $q$ là xác suất C không chạy được. Theo tính độc lập, $${f(10-a,10)}\\cdot${f(10-b,10)}\\cdot q=${f(fails,denom)}$, suy ra $q=${f(10-c,10)}$. Vậy xác suất C chạy được bằng $${10*c}\\%$.`,
      [100-10*c, 10*a, 10*b]);
  }

  function arithmeticRows(r) {
    const first = int(r, 8, 23), step = int(r, 2, 9), start = int(r, 3, 7), gap = int(r, 2, 6);
    const left = first + (start - 1) * step, right = left + 2 * gap * step;
    return numeric('Tìm số hạng nằm chính giữa hai số hạng của cấp số cộng',
      `Một khán phòng có số ghế mỗi hàng tạo thành cấp số cộng. Hàng thứ $${start}$ có $${left}$ ghế, hàng thứ $${start+2*gap}$ có $${right}$ ghế. Hàng thứ $${start+gap}$ có bao nhiêu ghế?`,
      (left + right) / 2,
      `Hàng cần tìm cách hai hàng đã cho cùng $${gap}$ hàng theo chỉ số. Cấp số cộng tăng cùng một lượng qua mỗi hàng, nên số ghế ở giữa là trung bình cộng của hai số đã cho, bằng $(${left}+${right}):2=${(left+right)/2}$.`,
      [right-left, left+right, (left+right)/2+step]);
  }

  function shiftedGroupedMean(r) {
    const start = int(r, 8, 20), width = 2 * int(r, 2, 6);
    const a = int(r, 2, 9), b = int(r, 3, 8), c = a + int(r, 1, 5);
    const total = a + b + c, shift = int(r, 2, 7);
    const middle = start + 3 * width / 2;
    const answer = total * (middle + shift) + (c - a) * width;
    return numeric('Suy tổng ước lượng từ các giá trị đại diện sau khi hiệu chỉnh dữ liệu',
      `Một mẫu có ba nhóm $[${start};${start+width})$, $[${start+width};${start+2*width})$, $[${start+2*width};${start+3*width})$ với tần số lần lượt $${a},${b},${c}$. Máy đo ghi thiếu $${shift}$ đơn vị cho mọi số liệu. Sau khi cộng bù, tổng các số liệu ước lượng bằng trung điểm của nhóm tương ứng là bao nhiêu?`,
      answer,
      `Ba trung điểm ban đầu lần lượt là $${middle-width}$, $${middle}$ và $${middle+width}$. Tổng ước lượng trước khi hiệu chỉnh bằng $${a}\\cdot${middle-width}+${b}\\cdot${middle}+${c}\\cdot${middle+width}=${answer-total*shift}$. Cộng $${shift}$ cho mỗi số trong $${total}$ số liệu, tổng tăng $${total*shift}$ và bằng $${answer}$.`,
      [answer-total*shift, answer-shift, total*(middle+shift)]);
  }

  function equalDistanceOnLine(r) {
    const x = int(r, 2, 8), p = int(r, 2, 7), q = int(r, 2, 7), offset = int(r, 2, 8);
    const center = x + offset;
    return numeric('Tìm hoành độ điểm trên trục cách đều hai điểm rồi suy khoảng cách',
      `Trong $Oxyz$, điểm $M$ thuộc trục $Ox$ và cách đều $A(${x};${p};${q})$ và $B(${x+2*offset};${q};${p})$. Tính $MA^2$.`,
      offset*offset+p*p+q*q,
      `Hai điểm $A,B$ cách trục $Ox$ cùng một khoảng vì tổng bình phương hai tọa độ vuông góc với trục đều là $${p*p+q*q}$. Nếu $M=(t;0;0)$, điều kiện $MA=MB$ cho $(t-${x})^2=(t-${x+2*offset})^2$. Điểm $M$ có $t=${center}$, ở giữa hai hình chiếu trên trục. Vậy $MA^2=${offset}^2+${p}^2+${q}^2=${offset*offset+p*p+q*q}$.`,
      [offset*offset, p*p+q*q, (2*offset)**2+p*p+q*q]);
  }

  function sphereOnLine(r) {
    const a = int(r, 2, 9), b = int(r, 2, 8), c = int(r, 2, 8), r0 = int(r, 2, 8), d = int(r, 2, 7);
    const rSquared = b*b + c*c + r0*r0;
    return numeric('Suy phương trình mặt cầu từ tâm có một tọa độ chưa biết và dây trên trục',
      `Một mặt cầu có tâm $I(t;${b};${c})$ chưa biết $t$. Mặt cầu cắt trục $Ox$ tại các điểm có hoành độ $${a}$ và $${a+2*r0}$. Cho điểm $P(${a+r0+d};${b};${c})$. Tính $R^2+IP^2$, với $R$ là bán kính mặt cầu.`,
      rSquared+d*d,
      `Hình chiếu của tâm lên trục $Ox$ là trung điểm của dây cắt bởi trục đó, nên $t=${a+r0}$. Nửa dây dài $${r0}$, khoảng cách từ tâm đến trục có bình phương $${b*b+c*c}$. Vì thế $R^2=${b*b+c*c}+${r0*r0}=${rSquared}$. Hai điểm $I,P$ chỉ khác hoành độ nên $IP=${d}$. Tổng cần tìm là $${rSquared+d*d}$.`,
      [rSquared, (2*r0)**2+b*b+c*c+d*d, rSquared+d]);
  }

  return {
    'g10/sign-of-quadratic': { VDC: compareQuadratics },
    'g10/statements': { VD: implicationRectangles, VDC: (r) => implicationRectangles(r, true) },
    'g11/exp-log-functions': { VDC: shiftedLogGrowth },
    'g11/exp-log-equations': { VDC: exponentWithShift },
    'g11/addition-rule': { VDC: exclusiveProbability },
    'g11/multiplication-rule': { VDC: parallelReliability },
    'g11/arithmetic-progressions': { VD: arithmeticRows },
    'g12/practice-paper-thpt-4': { VD: shiftedGroupedMean },
    'g12/practice-paper-thpt-1': { VDC: equalDistanceOnLine },
    'g12/sphere-equation': { VDC: sphereOnLine }
  };
};

