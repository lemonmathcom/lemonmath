'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function translatedLine(r, hard = false) {
    const a = int(r, 2, 7), b = int(r, 2, 9), c = int(r, 3, 13);
    if (hard) {
      const p = int(r, 2, 9);
      const { n, d } = Q((a*p+p)**2,a*a+b*b);
      return numeric('Dùng khoảng cách giữa hai đường song song để tìm khoảng cách sau khi tịnh tiến',
        `Cho hai đường song song $d_1:${a}x+${b}y-${c}=0$ và $d_2:${a}x+${b}y-${c+p}=0$. Tịnh tiến $d_2$ theo vectơ $(${p};0)$ để được $d_3$. Bình phương khoảng cách từ $d_1$ đến $d_3$ là phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Thay $x$ bằng $x-${p}$ trong phương trình $d_2$, ta được $d_3:${a}x+${b}y-${c+p+a*p}=0$. Hai đường $d_1,d_3$ song song. Bình phương khoảng cách bằng $${f((a*p+p)**2,a*a+b*b)}=${f(n,d)}$.`,
        [a*p+p,a*a+b*b,(a*p)**2+a*a+b*b]);
    }
    const { n, d } = Q((a+b+c)**2,a*a+b*b);
    return numeric('Tính bình phương khoảng cách từ một điểm cho trước tới đường thẳng',
      `Cho điểm $A(1;1)$ và đường thẳng $${a}x+${b}y+${c}=0$. Bình phương khoảng cách từ $A$ đến đường thẳng là phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Theo công thức khoảng cách, bình phương cần tính là $${f((a+b+c)**2,a*a+b*b)}=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
      [n,d,a+b+c]);
  }

  function parabolaFocus(r) {
    const a = int(r, 2, 7), b = int(r, 2, 6);
    const x = a*b*b, y = 2*a*b;
    return numeric('Dùng tính chất tiêu điểm và đường chuẩn để tính tổng khoảng cách của hai điểm',
      `Parabol $y^2=${4*a}x$ có tiêu điểm $F$. Trên parabol lấy hai điểm $P,Q$ có tung độ lần lượt là $${y}$ và $${2*y}$. Tính $PF+QF$.`,
      5*x+2*a,
      `Đường chuẩn là $x=-${a}$. Thay tung độ vào phương trình, hoành độ $P$ là $${x}$ và của $Q$ là $${4*x}$. Mỗi điểm trên parabol cách tiêu điểm một khoảng bằng khoảng cách đến đường chuẩn. Vậy $PF+QF=(${x}+${a})+(${4*x}+${a})=${5*x+2*a}$.`,
      [5*x,3*x+2*a,5*x+a]);
  }

  function progressionTerms(r, hard = false) {
    const a = int(r, 2, 8), b = int(r, 2, 5), k = int(r, 2, 6);
    if (hard) {
      const n = k+3, p = a*b**(k-1), q = p*b**3;
      return numeric('Suy công bội từ hiệu có cùng thừa số rồi tìm số hạng ở giữa',
        `Một cấp số nhân có các số hạng dương và công bội lớn hơn $1$. Biết $u_{${k+2}}-u_{${k+1}}=${p*b*(b-1)}$ và $u_{${n}}-u_{${k+2}}=${q-p*b*b}$. Tính $u_{${k}}$.`,
        p,
        `Gọi công bội là $r$. Hiệu hai số hạng liên tiếp sau bằng $r$ lần hiệu trước. Vậy $r=${q-p*b*b}:${p*b*(b-1)}=${b}$. Từ $u_{${k+2}}-u_{${k+1}}=u_{${k+1}}(r-1)$ suy ra $u_{${k+1}}=${p*b}$. Chia cho $r$ được $u_{${k}}=${p}$.`,
        [p*b,p*(b-1),a*b**k+b]);
    }
    return numeric('Dùng tổng hai số hạng liên tiếp và công bội để tìm số hạng sau',
      `Một cấp số nhân có công bội $${b}$ và $u_{${k}}+u_{${k+1}}=${a*(1+b)}$. Tính $u_{${k+2}}$.`,
      a*b*b,
      `Vì $u_{${k+1}}=${b}u_{${k}}$, tổng đã cho bằng $(1+${b})u_{${k}}$. Suy ra $u_{${k}}=${a}$ rồi $u_{${k+2}}=${a}\\cdot ${b}^2=${a*b*b}$.`,
      [a*b,a*(1+b),a*b+b]);
  }

  function modalClass(r) {
    const start = int(r, 1, 8)*10, width = 10;
    const left = int(r, 3, 12), right = left + int(r, 2, 7);
    const rise = int(r, 2, 6), top = right+rise;
    const { n,d } = Q(10*(top-left)+(start+10)*(2*top-left-right),2*top-left-right);
    return numeric('Tính mốt ghép nhóm khi hai nhóm kề có tần số khác nhau',
      `Bảng ghép nhóm có ba khoảng $[${start};${start+width})$, $[${start+width};${start+2*width})$, $[${start+2*width};${start+3*width})$ với tần số lần lượt $${left}$, $${top}$, $${right}$. Viết mốt ghép nhóm dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Nhóm có tần số lớn nhất là nhóm giữa, có đầu trái $${start+width}$ và độ rộng $10$. Độ chênh tần số với nhóm trước và nhóm sau lần lượt là $${top-left}$ và $${top-right}$. Công thức mốt cho $M_o=${start+width}+10\\cdot ${f(top-left,2*top-left-right)}=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
      [n,d,start+15]);
  }

  function oppositeEdges(r) {
    const a = int(r, 3, 10), k = int(r, 2, 6), h = int(r, 2, 9);
    return numeric('Dựng đường vuông góc với hai phương qua trung điểm của một cạnh',
      `Hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${a}$ cm, $AA'=${2*h}$ cm. Biết $AB+A'B'+AD=${2*a+k*a}$ cm. Gọi $M$ là trung điểm $DD'$. Một đường qua $M$ vuông góc với cả $AB$ và $AA'$ cắt đường thẳng $AA'$ tại $N$. Tính $MN^2+NB^2$ theo cm².`,
      (k*a)**2+a*a+h*h,
      `$AD$ vuông góc với cả $AB$ và $AA'$. Trong mặt $ADD'A'$, đường qua $M$ song song $AD$ cắt $AA'$ tại trung điểm $N$. Khi đó $MN=AD$. Từ $A'B'=AB$ suy ra $AD=${2*a+k*a}-2\\cdot ${a}=${k*a}$ cm. Tam giác $NAB$ vuông tại $A$, với $NA=${h}$ cm. Do đó tổng cần tìm là $${k*a}^2+${a}^2+${h}^2=${(k*a)**2+a*a+h*h}$ cm².`,
      [(k*a)**2+h*h,(k*a)**2+a*a,(k*a)**2+a*a+4*h*h]);
  }

  function crossSectionPlanes(r) {
    const h = int(r, 4, 12), k = int(r, 2, 8), a = int(r, 3, 9);
    return numeric('Dùng giao tuyến để tìm khoảng cách giữa hai chân đường vuông góc',
      `Hai mặt phẳng $(P),(Q)$ vuông góc, giao tuyến là $d$. Hai điểm $A,B$ nằm trong $(P)$ và cùng phía đối với $d$. Hình chiếu vuông góc của $A,B$ lên $d$ là $M,N$. Biết $AM=${h}$ cm, $BN=${h+k}$ cm và $AB^2=${k*k+a*a}$ cm². Tính khoảng cách giữa hình chiếu vuông góc của $A$ và $B$ lên $(Q)$, theo cm.`,
      a,
      `Vì $(P)\\perp(Q)$, hai đường $AM,BN$ nằm trong $(P)$ và vuông góc với giao tuyến thì cũng vuông góc với $(Q)$. Vậy $M,N$ là hai hình chiếu lên $(Q)$. Trong $(P)$, hai độ lệch trên phương vuông góc với $d$ chênh $${k}$ cm. Theo Pythagore, $MN^2=AB^2-${k}^2=${a*a}$, nên $MN=${a}$ cm.`,
      [k,a+k,h]);
  }

  function graphSecant(r) {
    const a = int(r, 2, 7), cut = int(r, 2, 9), gap = int(r, 2, 8);
    return numeric('Dùng nghiệm kép tại tiếp điểm để tìm giao điểm còn lại của tiếp tuyến',
      `Đường cong $y=(x-${cut})^3-${a}(x-${cut})$ có tiếp tuyến tại hoành độ $${cut+gap}$. Tiếp tuyến này còn cắt đường cong tại một điểm khác. Tính hoành độ của điểm đó.`,
      cut-2*gap,
      `Đặt $t=x-${cut}$. Đường cong có dạng $y=t^3-${a}t$, tiếp điểm ở $t=${gap}$ với hệ số góc $3\\cdot ${gap}^2-${a}$. Trừ phương trình tiếp tuyến khỏi phương trình đường cong, ta được $(t-${gap})^2(t+${2*gap})=0$. Giao điểm khác ứng với $t=-${2*gap}$, nên $x=${cut-2*gap}$.`,
      [cut+2*gap,cut-gap,-2*gap]);
  }

  function costRate(r, hard = false) {
    const a = int(r, 2, 7), b = int(r, 3, 8), k = int(r, 5, 14);
    if (hard) {
      const ideal = k*b, fixed = a*ideal*ideal;
      return numeric('Tối ưu chi phí trung bình khi sản lượng bị ràng buộc theo lô',
        `Chi phí làm $x$ sản phẩm là $C(x)=${a}x^2+${a*b}x+${fixed}$ nghìn đồng. Số sản phẩm phải là bội dương của $${b}$. Tìm chi phí trung bình nhỏ nhất, theo nghìn đồng mỗi sản phẩm.`,
        2*a*ideal+a*b,
        `Chi phí trung bình là $${a}x+${a*b}+${f(fixed,'x')}$. Đạo hàm bằng $${a}-${f(fixed,'x^2')}$, âm trước $x=${ideal}$ và dương sau đó. Vì $${ideal}$ là bội của $${b}$, đây cũng là điểm tối ưu với ràng buộc. Chi phí trung bình nhỏ nhất bằng $${2*a*ideal+a*b}$.`,
        [2*a*ideal,fixed,2*a*ideal+a*b+b]);
    }
    return numeric('Dùng đạo hàm để tính vận tốc tức thời từ quãng đường',
      `Vị trí của một vật chuyển động thẳng tại thời điểm $t$ giây là $s(t)=${a}t^2+${b}t+${k}$ mét. Tính vận tốc tức thời tại thời điểm $t=${k}$ giây theo m/s.`,
      2*a*k+b,
      `Vận tốc tức thời là đạo hàm $s'(t)=${2*a}t+${b}$. Thay $t=${k}$ được $${2*a*k+b}$ m/s.`,
      [a*k+b,2*a*k,a*k*k+b*k+k]);
  }

  return {
    'g10/lines-angles-distances': { VD: translatedLine, VDC: (r) => translatedLine(r, true) },
    'g10/conic-sections': { VDC: parabolaFocus },
    'g11/geometric-progressions': { VD: progressionTerms, VDC: (r) => progressionTerms(r, true) },
    'g11/grouped-central-tendency': { VDC: modalClass },
    'g11/perpendicular-lines-space': { VDC: oppositeEdges },
    'g11/perpendicular-planes': { VDC: crossSectionPlanes },
    'g12/graphing-functions': { VDC: graphSecant },
    'g12/derivative-real-problems': { VD: costRate, VDC: (r) => costRate(r, true) }
  };
};
