'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function markedSelection(r) {
    const m = int(r, 3, 8), n = int(r, 3, 9), tagged = int(r, 1, m - 1);
    const total = (m+n)*(m+n-1)/2, favorable = tagged*n;
    const { n: top, d: bottom } = Q(favorable,total);
    return numeric('Đếm cặp khác nhóm khi chỉ một phần của nhóm có đánh dấu',
      `Một hộp có $${m}$ thẻ đỏ và $${n}$ thẻ xanh, các thẻ phân biệt. Trong các thẻ đỏ có đúng $${tagged}$ thẻ được đánh dấu sao. Chọn ngẫu nhiên hai thẻ cùng lúc. Xác suất chọn được một thẻ đỏ có sao và một thẻ xanh là phân số tối giản $m/n$. Tính $m+n$.`,
      top+bottom,
      `Có $\\binom{${m+n}}2=${total}$ cặp đồng khả năng. Có $${tagged}$ cách chọn thẻ đỏ có sao và $${n}$ cách chọn thẻ xanh, tạo $${favorable}$ cặp thuận lợi. Xác suất là $${f(favorable,total)}=${f(top,bottom)}$, nên tổng tử và mẫu bằng $${top+bottom}$.`,
      [total, favorable, bottom]);
  }

  function unequalDice(r) {
    const m = int(r, 3, 7), n = m+int(r, 1, 5), p = int(r, 1, m-1);
    const total = m*n, favorable = (m-p)*(m-p+1)/2;
    const { n: top, d: bottom } = Q(favorable,total);
    return numeric('Đếm theo đường chéo của không gian mẫu khi hai miền giá trị khác nhau',
      `Hai vòng quay có các ô bằng nhau, vòng thứ nhất ghi các số từ $1$ đến $${m}$, vòng thứ hai từ $1$ đến $${n}$. Quay hai vòng độc lập, ghi được $a$ và $b$ tương ứng. Xác suất để $a-b\\ge ${p}$ bằng phân số tối giản $u/v$. Tính $u+v$.`,
      top+bottom,
      `Có $${total}$ cặp đồng khả năng. Để $a-b\\ge${p}$, với từng $a$ từ $${p+1}$ đến $${m}$, ta có $1\\le b\\le a-${p}$. Điều kiện $b\\le${n}$ luôn thỏa vì $${n}>${m}$. Có $1+\\cdots+${m-p}=${favorable}$ cặp thuận lợi. Suy ra xác suất $${f(favorable,total)}=${f(top,bottom)}$ và $u+v=${top+bottom}$.`,
      [total, favorable+total+1, top+bottom+1]);
  }

  function reflectedParabolaPoint(r) {
    const a=int(r,2,8), h=int(r,2,9), c=int(r,2,7), k=int(r,2,8);
    return numeric('Tìm hoành độ điểm thứ hai có cùng tung độ bằng trục đối xứng',
      `Trên parabol $y=${a}(x-${h})^2+${c}$, điểm $A$ có hoành độ $${h+k}$. Điểm $B$ khác $A$ nhưng có cùng tung độ. Tìm hoành độ của $B$.`,
      h-k,
      `Trục đối xứng của parabol là $x=${h}$. Hai điểm cùng tung độ và khác nhau nằm đối xứng qua trục. Hoành độ của $A$ ở bên phải trục $${k}$ đơn vị, nên hoành độ của $B$ là $${h}-${k}=${h-k}$.`,
      [h, -h-k, h+k]);
  }

  function alternatingArithmeticSum(r) {
    const n=int(r,3,11), d=int(r,2,8), a=int(r,4,13);
    const sum=n*d;
    return numeric('Dùng hiệu tổng số hạng chẵn và lẻ để suy số hạng cuối',
      `Một cấp số cộng có $2n$ số hạng, với $n=${n}$. Tổng các số hạng chỉ số chẵn lớn hơn tổng các số hạng chỉ số lẻ đúng $${sum}$. Số hạng đầu bằng $${a}$. Tính số hạng cuối.`,
      a+(2*n-1)*d,
      `Ghép từng số hạng chẵn với số hạng lẻ đứng ngay trước. Mỗi hiệu bằng công sai $d$. Có $${n}$ cặp, nên $${n}d=${sum}$ và $d=${d}$. Từ số hạng đầu đến số hạng cuối qua $${2*n-1}$ lần cộng công sai, được $${a}+${2*n-1}\\cdot${d}=${a+(2*n-1)*d}$.`,
      [a+2*n*d, a+(n-1)*d, sum+a]);
  }

  function intersectionThroughVertex(r) {
    const a=int(r,3,9), b=int(r,3,9), d=int(r,3,9), k=int(r,2,6);
    const BC=(a+b)*k, CD=(b+d)*k, BD=(a+d)*k;
    return numeric('Dùng hướng giao tuyến để dựng hình bình hành và tính chu vi',
      `Cho tứ diện $ABCD$. Hai điểm $M,N$ là trung điểm của $AB,AC$. Mặt phẳng $(DMN)$ cắt $(BCD)$ theo đường thẳng $d$. Qua $B$ kẻ đường thẳng song song với $CD$, cắt $d$ tại $E$. Biết $BC=${BC}$ cm, $CD=${CD}$ cm, $BD=${BD}$ cm. Tính chu vi tam giác $BDE$ theo xentimét.`,
      BC+CD+BD,
      `Đường trung bình $MN$ song song với $BC$. Hai mặt phẳng có điểm chung $D$ và chứa hai đường song song $MN,BC$, nên giao tuyến $d$ qua $D$ và song song với $BC$. Khi đó $BCDE$ là hình bình hành vì $DE\\parallel BC$ và $BE\\parallel CD$. Suy ra $DE=BC$, $BE=CD$. Chu vi $BDE$ bằng $${BC}+${CD}+${BD}=${BC+CD+BD}$ cm.`,
      [BC+CD, 2*(BC+CD), 2*BD]);
  }

  function prismParallelTriangle(r) {
    const a=int(r,2,5), b=a+int(r,1,5), k=int(r,2,8);
    return numeric('Suy tỉ số diện tích nhờ đoạn thẳng song song với một mặt phẳng bên',
      `Cho lăng trụ tam giác $ABC.A'B'C'$. Lấy $N$ trên cạnh $CB$ sao cho $CN:CB=${a}:${b}$. Qua $N$ kẻ đường thẳng nằm trong $(ABC)$, song song với mặt phẳng $(ABB'A')$ và cắt $CA$ tại $P$. Biết tam giác $ABC$ có diện tích $${b*b*k}$ cm². Tính diện tích tam giác $CNP$.`,
      a*a*k,
      `Mặt phẳng $(ABC)$ cắt mặt phẳng $(ABB'A')$ theo $AB$. Đường $NP$ nằm trong $(ABC)$ và song song với mặt phẳng bên nên $NP\\parallel AB$. Vậy tam giác $CNP$ đồng dạng với $CBA$ theo tỉ số $${a}:${b}$. Tỉ số diện tích bằng $${a*a}:${b*b}$. Nhân với diện tích $ABC$, được $${a*a*k}$ cm².`,
      [a*b*k, (b*b-a*a)*k, (b-a)**2*k]);
  }

  function midpointDistance(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k=int(r,1,6), z=int(r,4,12);
    const w=2*c*k, h=a*b*k;
    return numeric('Dùng đường chéo đáy và tỉ số diện tích để tính khoảng cách đến mặt phẳng',
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${a*w}$ cm, $BC=${b*w}$ cm, $AA'=${z}$ cm. Gọi $M$ là trung điểm của $BC$. Tính khoảng cách từ $M$ đến mặt phẳng $(ACC')$ theo xentimét.`,
      h,
      `Mặt phẳng $(ACC')$ vuông góc với đáy và cắt đáy theo $AC$. Do đó khoảng cách cần tìm bằng đường cao từ $M$ đến $AC$ trong đáy. Tam giác $AMC$ có diện tích bằng nửa tam giác $ABC$ vì $MC=BC/2$ và có chung chiều cao từ $A$ xuống $BC$. Với đáy chung $AC$, đường cao từ $M$ bằng nửa đường cao từ $B$. Ta có $AC=${c*w}$ cm, đường cao từ $B$ bằng $AB\\cdot BC/AC=${2*h}$ cm. Kết quả là $${h}$ cm.`,
      [2*h, c*w, h+z]);
  }

  function volumeLayer(r, hard = false) {
    const a=int(r,3,9), b=int(r,4,11), h=3*int(r,2,8);
    const base = a*b;
    if (hard) {
      const ratio = int(r,2,5), volume=base*h/3;
      return numeric('Tìm thể tích khối có hai đỉnh ở hai phía của cùng một đáy',
        `Hai hình chóp có chung đáy là hình chữ nhật kích thước $${a}$ cm và $${b}$ cm. Hai đỉnh nằm ở hai phía của mặt phẳng đáy. Tổng thể tích hai hình chóp là $${volume*(ratio+1)}$ cm³. Chiều cao hình thứ hai gấp $${ratio}$ lần chiều cao hình thứ nhất. Tính chiều cao hình thứ nhất theo xentimét.`,
        h,
        `Hai hình chóp có chung diện tích đáy, nên tỉ số thể tích bằng tỉ số chiều cao. Hình thứ nhất chiếm một trong $${ratio+1}$ phần thể tích, tức $${volume}$ cm³. Với đáy có diện tích $${base}$ cm², chiều cao bằng $3\\cdot${volume}:${base}=${h}$ cm.`,
        [h/3, h*(ratio+1), h*ratio]);
    }
    return numeric('Tính thể tích lăng trụ đứng có đáy là tam giác vuông',
      `Một lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông dài $${a}$ cm và $${b}$ cm. Chiều cao lăng trụ là $${h}$ cm. Tính thể tích theo cm³.`,
      base*h/2,
      `Diện tích đáy bằng $${a}\\cdot${b}:2=${f(base,2)}$ cm². Thể tích lăng trụ bằng diện tích đáy nhân chiều cao, tức $${f(base,2)}\\cdot${h}=${base*h/2}$ cm³.`,
      [base*h, base*h/3, (a+b)*h]);
  }

  function accelerationReversal(r) {
    const p=int(r,2,7), k=int(r,2,9), u=int(r,3,11), gap=int(r,1,k-1);
    const second=k+gap;
    return numeric('Tính độ chênh gia tốc tại hai thời điểm từ phương trình tọa độ',
      `Một vật có tọa độ $s(t)=${p}t^3-${3*p*k}t^2+${u}t$ m, với $t$ tính bằng giây. Gia tốc tại $t=${second}$ lớn hơn gia tốc tại $t=${k-gap}$ bao nhiêu mét trên giây bình phương?`,
      12*p*gap,
      `Gia tốc là $s''(t)=${6*p}t-${6*p*k}$. Lấy gia tốc ở $t=${second}$ trừ gia tốc ở $t=${k-gap}$, hạng tử không đổi triệt tiêu. Kết quả là $${6*p}\\cdot${2*gap}=${12*p*gap}$ m/s².`,
      [6*p*gap, 12*p*k, 6*p*second]);
  }

  function twoColorsAfterCondition(r) {
    const a=int(r,3,9), b=int(r,3,9), c=int(r,2,7), n=a+b+c;
    const total = n*(n-1)/2, noYellow=(a+b)*(a+b-1)/2;
    const { n: top, d: bottom } = Q(a*b,noYellow);
    return numeric('Thu hẹp không gian mẫu trước khi tính xác suất chọn hai màu khác nhau',
      `Một hộp có $${a}$ bi đỏ, $${b}$ bi xanh và $${c}$ bi vàng, tất cả cùng kích thước. Lấy ngẫu nhiên đồng thời hai viên. Biết trong hai viên lấy ra không có bi vàng. Xác suất hai viên khác màu là phân số tối giản $m/n$. Tính $m+n$.`,
      top+bottom,
      `Sau khi biết không có bi vàng, chỉ xét $\\binom{${a+b}}2=${noYellow}$ cặp bi đỏ hoặc xanh đồng khả năng. Hai viên khác màu nghĩa là một đỏ và một xanh, có $${a*b}$ cặp. Xác suất là $${f(a*b,noYellow)}=${f(top,bottom)}$, nên $m+n=${top+bottom}$.`,
      [total, a*b+noYellow+1, bottom]);
  }

  function integralRegions(r) {
    const h=int(r,2,9), k=int(r,2,7), c=int(r,2,6);
    return numeric('Tách tích phân theo điểm đổi dấu để tính diện tích giữa đường cong và trục',
      `Tính diện tích phần hình phẳng nằm giữa đồ thị $y=${3*c}(x-${h})^2-${3*c*k*k}$, trục hoành và hai đường thẳng $x=${h}$, $x=${h+2*k}$.`,
      6*c*k**3,
      `Đặt $t=x-${h}$. Hàm $${3*c}(t^2-${k*k})$ âm khi $0\\le t\\lt${k}$, dương khi $${k}\\lt t\\le${2*k}$. Nguyên hàm theo $t$ là $${c}t^3-${3*c*k*k}t$. Các giá trị nguyên hàm ở $0,${k},${2*k}$ lần lượt là $0,-${2*c*k**3},${2*c*k**3}$. Lấy trị tuyệt đối ở từng tích phân, diện tích bằng $${2*c*k**3}+${4*c*k**3}=${6*c*k**3}$.`,
      [2*c*k**3, 4*c*k**3, 8*c*k**3]);
  }

  function countIncreasing(r) {
    const a=int(r,2,9), gap=int(r,2,9), c=int(r,3,8);
    const b=a+gap;
    return numeric('Đọc khoảng đồng biến từ dấu của đạo hàm đã phân tích',
      `Hàm $f$ có đạo hàm $f'(x)=${c}(x-${a})(${b}-x)$ trên $\\mathbb R$. Có bao nhiêu số nguyên $x$ nằm trong khoảng mà $f'(x)$ dương?`,
      gap-1,
      `Hệ số $${c}$ dương. Hai thừa số $x-${a}$ và $${b}-x$ đều dương khi $${a}\\lt x\\lt${b}$. Ngoài khoảng này thì tích không dương. Các số nguyên nằm trong khoảng chạy từ $${a+1}$ đến $${b-1}$, có $${gap-1}$ số.`,
      [gap, gap+1, b-1]);
  }

  return {
    'g10/events-classical-probability': { VDC: markedSelection },
    'g10/probability-practice': { VDC: unequalDice },
    'g10/quadratic-function': { VD: reflectedParabolaPoint },
    'g11/arithmetic-progressions': { VDC: alternatingArithmeticSum },
    'g11/lines-planes-space': { VDC: intersectionThroughVertex },
    'g11/line-plane-parallel': { VDC: prismParallelTriangle },
    'g11/distances-space': { VDC: midpointDistance },
    'g11/volumes': { VD: volumeLayer, VDC: (r) => volumeLayer(r, true) },
    'g11/second-derivative': { VD: accelerationReversal },
    'g12/conditional-probability-intro': { VDC: twoColorsAfterCondition },
    'g12/practice-paper-thpt-2': { VDC: integralRegions },
    'g12/monotonicity-extrema': { VD: countIncreasing }
  };
};

