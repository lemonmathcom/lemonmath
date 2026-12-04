'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function equivalent(r, hard = false) {
    const d = int(r, 3, 12), k = int(r, 2, 7), t = int(r, 2, 8);
    if (hard) {
      const scale = int(r, 2, 5);
      const target = Q(k+t,k*d+t);
      const factor = (scale*(k*d-k))/(target.d-target.n);
      return numeric('Dùng hai cặp tử mẫu bằng nhau để tìm số được cộng vào cả hai',
        `Cho phân số $${f(scale*k,scale*k*d)}$. Cộng cùng một số nguyên dương vào tử và mẫu thì phân số mới bằng $${f(target.n,target.d)}$. Hỏi đã cộng số nào?`,
        scale*t,
        `Trước khi cộng, mẫu lớn hơn tử $${scale*(k*d-k)}$. Hiệu này không đổi khi cộng cùng một số vào tử và mẫu. Phân số đích đã tối giản và có hiệu giữa mẫu và tử là $${target.d-target.n}$. Nhân cả hai với $${factor}$ để hiệu trở lại $${scale*(k*d-k)}$, ta thu được tử số $${scale*(k+t)}$. Số đã cộng là $${scale*t}$.`,
        [target.n,k+t,k*d-k]);
    }
    return numeric('Rút gọn hai phần rồi viết lại bằng chung một mẫu',
      `Hai phân số $${f(k,k*d)}$ và $${f(t*(d-1),t*d)}$ được viết lại với mẫu số chung nhỏ nhất có thể. Tử số của phân số thứ hai trừ tử số của phân số thứ nhất bằng bao nhiêu?`,
      d-2,
      `Hai phân số tối giản lần lượt là $${f(1,d)}$ và $${f(d-1,d)}$. Mỗi mẫu tương đương phải là bội của $${d}$, nên mẫu chung nhỏ nhất là $${d}$. Hiệu hai tử số là $${d-1}-1=${d-2}$.`,
      [d-1,d+1,k+t]);
  }

  function signedFactors(r, hard = false) {
    const a = int(r, 2, 8), b = int(r, 3, 11), k = int(r, 2, 7);
    if (hard) {
      const target = -a*b;
      const divisors = Array.from({length:k}, (_,i) => i+1).filter(d => a*b%d===0);
      return numeric('Đếm cặp thừa số nguyên trái dấu khi một thừa số bị giới hạn',
        `Có bao nhiêu cặp số nguyên có thứ tự $(x;y)$ thỏa $xy=${target}$ và $-${k}\\le x\\le ${k}$?`,
        2*divisors.length,
        `Tích âm nên hai thừa số trái dấu và khác $0$. Trị tuyệt đối của $x$ phải là ước của $${a*b}$ không vượt $${k}$. Các ước đó là $${divisors.join(',\\ ')}$. Mỗi ước cho hai dấu của $x$, và $y$ được xác định duy nhất bởi $y=${target}/x$.`,
        [2*k,k,2*k+1]);
    }
    return numeric('Khử hai tích trái dấu có một thừa số chung',
      `Tính $(-${a})\\cdot ${b+k}+${a}\\cdot ${b}$.`,
      -a*k,
      `Tách thừa số chung $${a}$ được $${a}\\cdot[${b}-${b+k}]=${a}\\cdot(-${k})=-${a*k}$.`,
      [a*k,-a*b,-a*(b+k)]);
  }

  function remainingFraction(r) {
    const a = int(r, 3, 8), b = int(r, 3, 8), u = int(r, 2, 8);
    const original = a*b*u, remaining = (a-1)*(b-1)*u;
    return numeric('Tách hai lần sử dụng với hai lượng làm mốc khác nhau',
      `Một bể chứa nước. Ngày đầu dùng $${f(1,a)}$ lượng nước ban đầu. Ngày thứ hai dùng $${f(1,b)}$ lượng còn lại sau ngày đầu. Cuối ngày thứ hai còn $${remaining}$ lít. Hai ngày đã dùng tổng cộng bao nhiêu lít?`,
      original-remaining,
      `Sau ngày đầu còn $${f(a-1,a)}$ lượng ban đầu. Ngày thứ hai giữ lại $${f(b-1,b)}$ của lượng đó. Như vậy $${remaining}$ lít là $${f((a-1)*(b-1),a*b)}$ lượng ban đầu, nên ban đầu có $${original}$ lít. Đã dùng $${original}-${remaining}=${original-remaining}$ lít.`,
      [original, remaining, (a+b)*u]);
  }

  function intersectingLines(r, hard = false) {
    const a = int(r, 3, 10), b = int(r, 3, 9);
    if (hard) {
      return numeric('Đếm bộ ba không thẳng hàng trên hai đường có giao điểm được đánh dấu',
        `Hai đường thẳng $d,e$ cắt nhau tại $O$. Đánh dấu $${a}$ điểm khác $O$ trên $d$, $${b}$ điểm khác $O$ trên $e$ và đánh dấu cả $O$. Có bao nhiêu bộ ba điểm phân biệt không thẳng hàng chứa $O$ hoặc chứa đúng hai điểm khác $O$ thuộc $d$? Không phân biệt thứ tự.`,
        a*b+a*(a-1)*b/2,
        `Nếu có $O$, hai điểm còn lại phải nằm trên hai đường khác nhau, cho $${a}\\cdot ${b}=${a*b}$ bộ. Nếu không có $O$ và lấy hai điểm từ $d$, có $${a}(${a}-1):2$ cặp, mỗi cặp đi với một trong $${b}$ điểm trên $e$. Hai trường hợp rời nhau, tổng là $${a*b+a*(a-1)*b/2}$.`,
        [a*b,a*(a-1)*b,a*b+a*(a-1)/2]);
    }
    return numeric('Loại điểm giao bị đếm hai lần để tính số điểm phân biệt',
      `Hai đường thẳng $d,e$ cắt nhau tại $O$. Có $${a}$ điểm được đánh dấu trên $d$ và $${b}$ điểm được đánh dấu trên $e$, trong đó điểm $O$ được tính ở cả hai đường. Tổng cộng có bao nhiêu điểm phân biệt được đánh dấu?`,
      a+b-1,
      `Khi cộng $${a}+${b}$, điểm $O$ được tính hai lần. Trừ một lượt đếm, còn $${a+b-1}$ điểm.`,
      [a+b,a+b-2,a*b]);
  }

  function angleWind(r) {
    const a = int(r, 23, 55), b = int(r, 18, 35), c = int(r, 6, 17);
    return numeric('Theo dõi ba tia và hai lần quay ngược chiều để tìm góc nhỏ',
      `Ba tia $OA,OB,OC$ xuất phát cùng một điểm. Đi từ $OA$ theo chiều kim đồng hồ đến $OB$ quay $${a}^\\circ$, rồi quay tiếp $${b}^\\circ$ đến $OC$. Giữ nguyên $OA$, quay $OB$ thêm $${c}^\\circ$ theo chiều kim đồng hồ và quay $OC$ thêm $${a}^\\circ$ ngược chiều kim đồng hồ. Tính góc nhỏ giữa hai tia vừa quay, theo độ.`,
      Math.abs(a+c-b),
      `Lấy $OA$ làm mốc. Hai tia mới lần lượt nằm ở các vị trí $${a+c}^\\circ$ và $${b}^\\circ$ tính theo chiều kim đồng hồ. Chênh lệch nhỏ hơn $180^\\circ$, nên góc cần tìm bằng $|${a+c}-${b}|=${Math.abs(a+c-b)}^\\circ$.`,
      [a+c+b,a+b,c+b]);
  }

  function rationalRates(r, hard = false) {
    const a = int(r, 2, 8), b = int(r, 2, 8), c = int(r, 2, 6), d = int(r, 4, 9);
    if (hard) {
      const total = a*b*c*d;
      return numeric('Chia một quãng đường thành hai phần có tốc độ hữu tỉ khác nhau',
        `Một xuồng đi quãng đường $${total}$ km. Xe đi $${f(1,a)}$ quãng đường với vận tốc $${f(b,2)}$ km/giờ và đi phần còn lại với vận tốc $${f(c,3)}$ km/giờ. Tính tổng thời gian đi theo giờ.`,
        2*c*d+3*(a-1)*b*d,
        `Quãng thứ nhất dài $${b*c*d}$ km và cần $${b*c*d}:${f(b,2)}=${2*c*d}$ giờ. Quãng thứ hai dài $${(a-1)*b*c*d}$ km, cần $${(a-1)*b*c*d}:${f(c,3)}=${3*(a-1)*b*d}$ giờ. Cộng lại được $${2*c*d+3*(a-1)*b*d}$ giờ.`,
        [2*c*d+3*a*b*d,2*c*d,3*(a-1)*b*d]);
    }
    const { n, d: den } = Q(a*c-b,c*d);
    return numeric('Lấy số hữu tỉ trừ một tích rồi rút gọn kết quả',
      `Tính $${f(a,d)}-${f(b,d)}\\cdot ${f(1,c)}$. Viết kết quả dưới dạng $m/n$ tối giản với $n\\gt0$. Tính $m+n$.`,
      n+den,
      `Tính tích trước được $${f(b,c*d)}$. Quy đồng hiệu, ta có $${f(a*c-b,c*d)}=${f(n,den)}$. Vậy $m+n=${n+den}$.`,
      [n,den,a*c-b+c*d+1]);
  }

  function realOrdering(r, hard = false) {
    const a = int(r, 4, 18), k = int(r, 1, 8);
    if (hard) {
      const low = a*a-1, high = (a+k)*(a+k)+1;
      return numeric('Đếm số hữu tỉ trong danh sách căn bậc hai qua các số chính phương',
        `Xét các số $\\sqrt n$ với $n$ nguyên, $${low}\\le n\\le ${high}$. Có bao nhiêu số vô tỉ trong danh sách này?`,
        high-low-k,
        `Căn bậc hai của số nguyên không âm là hữu tỉ đúng khi số dưới căn là số chính phương. Các số chính phương trong đoạn là bình phương của $${a},${a+1},\\ldots,${a+k}$, có $${k+1}$ số. Trừ khỏi $${high-low+1}$ giá trị của $n$, còn $${high-low-k}$ số vô tỉ.`,
        [k+1,high-low,high-low-k+1]);
    }
    const b = a+k;
    return numeric('So sánh hai căn qua việc đặt mỗi căn vào một đoạn đơn vị',
      `Sắp ba số $\\sqrt{${b*b-1}}$, $${b}$ và $\\sqrt{${b*b+2}}$ theo thứ tự tăng dần. Số đứng giữa bằng bao nhiêu?`,
      b,
      `Vì $${b*b-1}\\lt ${b*b}\\lt ${b*b+2}$ và cả ba số không âm, lấy căn giữ nguyên thứ tự. Vì vậy $${b}$ là số đứng giữa.`,
      [a,b-1,b+1]);
  }

  function copiedTriangle(r) {
    const a = int(r, 5, 13), b = a+int(r, 1, 5), c = b+int(r, 1, 3);
    const k = int(r, 2, 6), perimeter = k*(a+b+c);
    return numeric('Đối chiếu thứ tự các cạnh của hai tam giác bằng nhau rồi suy ra cạnh giữa',
      `Tam giác $ABC$ có các cạnh $AB,BC,CA$ lần lượt tỉ lệ với $${a},${b},${c}$. Tam giác $DEF$ có cạnh $DE$ dài nhất, $EF$ ngắn nhất và chu vi $${perimeter}$ cm. Biết hai tam giác bằng nhau. Tính hiệu $DF-EF$ theo cm.`,
      k*(b-a),
      `Trong hai tam giác bằng nhau, ba độ dài cạnh trùng nhau theo thứ tự. Trong $DEF$, cạnh giữa $DF$ ứng với $BC$ và $EF$ ứng với $AB$. Mỗi phần tỉ lệ dài $${perimeter}:(${a}+${b}+${c})=${k}$ cm. Hiệu bằng $(${b}-${a})\\cdot ${k}=${k*(b-a)}$ cm.`,
      [k*(c-a),k*(c-b),k*b]);
  }

  function midlineRight(r) {
    const half = int(r, 6, 24), leg = int(r, 2, 5);
    return numeric('Nhận hai tam giác vuông bằng nhau để tính độ dài cả đoạn',
      `Hai điểm $A,B$ nằm ở hai phía của đường thẳng $d$. Kẻ $AH\\perp d$ và $BK\\perp d$ với $H,K$ thuộc $d$. Đoạn $AB$ cắt $d$ tại $O$ nằm giữa $H,K$. Biết $OH=OK=${leg}$ cm, $AH=BK$ và $AO=${half}$ cm. Tính $AB$ theo cm.`,
      2*half,
      `Hai tam giác $AHO$ và $BKO$ vuông tại $H,K$, có hai cặp cạnh góc vuông tương ứng bằng nhau. Do đó $BO=AO=${half}$ cm. Vì $O$ thuộc đoạn $AB$, $AB=AO+OB=${2*half}$ cm.`,
      [half+leg,half,2*half+2*leg]);
  }

  function proportionalShares(r) {
    const a = int(r, 2, 5), b = int(r, 6, 9), k = int(r, 2, 7);
    const target = b+k;
    return numeric('Suy lượng thêm để đổi từ một tỉ lệ phân phối sang tỉ lệ khác',
      `Hai tổ có số quyển vở ban đầu tỉ lệ với $${a}$ và $${b}$. Tổng số vở là $${(a+b)*k}$. Giữ nguyên số vở tổ thứ nhất và thêm vở cho tổ thứ hai để tỉ lệ mới là $${a}$ trên $${target}$. Phải thêm bao nhiêu quyển?`,
      k*k,
      `Mỗi phần ban đầu bằng $${(a+b)*k}:(${a}+${b})=${k}$ quyển. Tổ thứ nhất giữ nguyên nên đơn vị tỉ lệ vẫn là $${k}$ quyển. Tổ thứ hai tăng từ $${b}$ lên $${target}$ phần, cần thêm $(${target}-${b})\\cdot ${k}=${k*k}$ quyển.`,
      [k,target*k,(target+a)*k]);
  }

  return {
    'g6/g6-equivalent-fractions': { VD: equivalent, VDC: (r) => equivalent(r, true) },
    'g6/multiplying-integers': { VD: signedFactors, VDC: (r) => signedFactors(r, true) },
    'g6/two-fraction-problems': { VDC: remainingFraction },
    'g6/points-and-lines': { VD: intersectingLines, VDC: (r) => intersectingLines(r, true) },
    'g6/intro-to-angles': { VDC: angleWind },
    'g7/rational-number-operations': { VD: rationalRates, VDC: (r) => rationalRates(r, true) },
    'g7/set-of-real-numbers': { VD: realOrdering, VDC: (r) => realOrdering(r, true) },
    'g7/congruent-triangles-sss': { VDC: copiedTriangle },
    'g7/right-triangle-congruence': { VDC: midlineRight },
    'g7/proportions': { VDC: proportionalShares }
  };
};
