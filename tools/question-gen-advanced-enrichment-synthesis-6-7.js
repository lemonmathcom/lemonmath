'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function crateCounts(r, hard = false) {
    const a = int(r, 12, 45), b = int(r, 10, 38), moved = int(r, 4, 9);
    if (hard) {
      const extra = int(r, 2, 7), total = 3*a+2*b+extra;
      return numeric('Phục hồi số lượng từ tổng ba kho và hai chênh lệch',
        `Ba kho A, B, C có tổng cộng $${total}$ kiện. A có $${a}$ kiện. Sau khi chuyển $${moved}$ kiện từ C sang B, B nhiều hơn C $${2*moved+extra}$ kiện. Hỏi lúc đầu B có bao nhiêu kiện?`,
        a+b+extra,
        `Việc chuyển làm hiệu B trừ C tăng $2\\cdot ${moved}=${2*moved}$. Hiệu ban đầu bằng $${extra}$. Tổng của B và C là $${total}-${a}=${total-a}$. Cộng tổng với hiệu rồi chia $2$ được $${a+b+extra}$ kiện.`,
        [a+b,a+b+moved,total-a]);
    }
    return numeric('Tìm tổng sau khi gộp hai kho có khoản đếm trùng',
      `Danh sách A ghi $${a}$ kiện, danh sách B ghi $${b}$ kiện. Có $${moved}$ kiện xuất hiện trong cả hai danh sách. Gộp hai danh sách, mỗi kiện chỉ tính một lần. Có bao nhiêu kiện?`,
      a+b-moved,
      `Cộng số kiện hai danh sách rồi trừ $${moved}$ lượt đếm lặp, được $${a}+${b}-${moved}=${a+b-moved}$ kiện.`,
      [a+b,a+b+moved,a+b-2*moved]);
  }

  function fractionalIngredients(r, hard = false) {
    const a = int(r, 3, 9), b = int(r, 4, 11), c = int(r, 2, 7);
    if (hard) {
      const k = int(r, 2, 6);
      const { n, d } = Q((2*k+1)*a*(b-c+8),2*b*c);
      return numeric('Quy đổi lượng tiêu thụ của một công thức theo hai đơn vị khác nhau',
        `Mỗi mẻ bánh cần $${f(a,b)}$ kg bột. Một túi có $${f(c,b-c+8)}$ kg bột. Cần làm $${k}$ mẻ đầy và thêm nửa mẻ. Viết lượng bột cần dùng tính theo số túi dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Lượng bột cần dùng là $(${k}+${f(1,2)})\\cdot ${f(a,b)}=${f((2*k+1)*a,2*b)}$ kg. Chia lượng này cho $${f(c,b-c+8)}$ kg mỗi túi, được $${f(n,d)}$ túi. Vậy $m+n=${n+d}$.`,
        [n,d,a+b+c]);
    }
    const { n, d } = Q(a*c,b);
    return numeric('Nhân lượng trong mỗi phần rồi rút gọn tổng lượng',
      `Có $${c}$ lọ giống nhau, mỗi lọ chứa $${f(a,b)}$ lít. Viết tổng số lít dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Tổng lượng là $${c}\\cdot ${f(a,b)}=${f(a*c,b)}=${f(n,d)}$ lít. Vì vậy $m+n=${n+d}$.`,
      [n,d,a*c+b+1]);
  }

  function missingCorner(r) {
    const w = int(r, 12, 24), h = int(r, 9, 21), a = int(r, 2, 7), b = int(r, 2, 7);
    return numeric('Khôi phục chiều dài từ chu vi của hình chữ nhật bị khoét góc',
      `Cắt ở một góc của tấm hình chữ nhật một mảnh chữ nhật $${a}$ cm nhân $${b}$ cm, với hai cạnh mảnh cắt nằm dọc theo hai cạnh tấm ban đầu. Chu vi phần còn lại là $${2*(w+h)}$ cm. Một cạnh của tấm ban đầu dài $${h}$ cm. Tính diện tích phần còn lại theo cm².`,
      w*h-a*b,
      `Hai đoạn biên bị cắt mất được thay bởi hai đoạn có cùng độ dài, nên chu vi giữ nguyên. Cạnh còn lại của tấm ban đầu là $${2*(w+h)}:2-${h}=${w}$ cm. Trừ diện tích góc bị cắt, được $${w}\\cdot ${h}-${a}\\cdot ${b}=${w*h-a*b}$ cm².`,
      [w*h, w*h+a*b, w*h-a-b]);
  }

  function overlappingSegments(r) {
    const a = int(r, 5, 16), b = int(r, 6, 20), c = int(r, 3, 15);
    return numeric('Tìm đoạn chồng lên nhau từ tổng độ dài và đoạn bao ngoài',
      `Bốn điểm $A,B,C,D$ nằm theo thứ tự trên một đường thẳng từ trái sang phải. Biết $AC=${a+b}$ cm, $BD=${b+c}$ cm và $AD=${a+b+c}$ cm. Hỏi $BC$ dài bao nhiêu cm?`,
      b,
      `Hai đoạn $AC$ và $BD$ phủ cả $AD$. Đoạn $BC$ xuất hiện trong cả hai, nên $AC+BD=AD+BC$. Do đó $BC=${a+b}+${b+c}-${a+b+c}=${b}$ cm.`,
      [a+c,a+b,b+c]);
  }

  function sharedRate(r) {
    const a = int(r, 4, 11), b = int(r, 2, 7), c = int(r, 3, 8), rate = int(r, 2, 6);
    return numeric('Đổi về một đơn vị chung khi hai cỡ gói có khối lượng khác nhau',
      `Các túi nhỏ có cùng khối lượng. Mỗi túi lớn nặng bằng $${c}$ túi nhỏ. Gộp $${a}$ túi nhỏ và $${b}$ túi lớn được $${rate*(a+b*c)}$ kg. Tính tổng khối lượng của $${a+1}$ túi lớn theo kg.`,
      (a+1)*c*rate,
      `Khối lượng mẻ đầu tương ứng $${a}+${b}\\cdot ${c}=${a+b*c}$ túi nhỏ. Mỗi túi nhỏ nặng $${rate}$ kg. Vậy $${a+1}$ túi lớn tương đương $${(a+1)*c}$ túi nhỏ, có khối lượng $${(a+1)*c*rate}$ kg.`,
      [(a+1)*rate,a*c*rate,(a+1)*c]);
  }

  function polynomialDifference(r, hard = false) {
    const a = int(r, 2, 8), b = int(r, 2, 9), c = int(r, 1, 8);
    if (hard) {
      const k = int(r, 4, 12);
      return numeric('Khôi phục hai hệ số từ điều kiện toàn bộ hiệu bằng một đa thức cho trước',
        `Cho $P(x)=ux^2+${b}x+${c}$, $Q(x)=${a}x^2+vx+${c+k}$. Biết $P(x)-Q(x)=${k}x^2-${k}$ với mọi $x$. Tính $u+v$.`,
        a+k+b,
        `So hệ số của $x^2$, ta có $u-${a}=${k}$, nên $u=${a+k}$. Hệ số của $x$ bằng $0$, nên $v=${b}$. Tổng bằng $${a+k+b}$.`,
        [a+b,a+k,b+k]);
    }
    return numeric('Tính hệ số của tổng sau khi thu gọn các đơn thức cùng bậc',
      `Cho $P(x)=${a}x^2+${b}x+${c}$ và $Q(x)=${a+b}x^2-${b}x+${c+1}$. Hệ số bậc hai của $P(x)+Q(x)$ là bao nhiêu?`,
      2*a+b,
      `Cộng riêng các hệ số của $x^2$, được $${a}+${a+b}=${2*a+b}$. Các hạng tử chứa $x$ triệt tiêu.`,
      [a+b,b,2*a]);
  }

  function polynomialRemainder(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9), c = int(r, 2, 7);
    return numeric('Dùng số dư tại hai phép chia để xác định một hệ số',
      `Đa thức $P(x)=x^2+ux+v$ khi chia cho $x$ dư $${c}$. Khi chia cho $x-${a}$ dư $${a*a+a*b+c}$. Tìm $u$.`,
      b,
      `Phần dư khi chia cho $x$ là $P(0)$, nên $v=${c}$. Phần dư khi chia cho $x-${a}$ là $P(${a})$, vì phần là bội của $x-${a}$ triệt tiêu tại đó. Do đó $${a*a} +${a}u+${c}=${a*a+a*b+c}$. Suy ra hệ số cần tìm là $${b}$.`,
      [c,a+b,a*b]);
  }

  return {
    'g6/add-subtract-natural-numbers': { VD: crateCounts, VDC: (r) => crateCounts(r, true) },
    'g6/g6-multiply-divide-fractions': { VD: fractionalIngredients, VDC: (r) => fractionalIngredients(r, true) },
    'g6/quadrilateral-perimeter-area': { VDC: missingCorner },
    'g6/line-segments': { VDC: overlappingSegments },
    'g7/direct-proportion': { VDC: sharedRate },
    'g7/g7-add-subtract-polynomials': { VD: polynomialDifference, VDC: (r) => polynomialDifference(r, true) },
    'g7/dividing-polynomials': { VDC: polynomialRemainder }
  };
};
