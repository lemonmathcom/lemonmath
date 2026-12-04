'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function signedProducts(r) {
    const low = int(r, 2, 8), high = low + int(r, 3, 10), limit = high + int(r, 2, 7);
    return numeric('Đếm tích âm theo dấu của ba thừa số',
      `Với mỗi số nguyên $n$ từ $1$ đến $${limit}$, xét tích $n(n-${low})(n-${high})$. Có bao nhiêu giá trị của $n$ cho tích âm?`,
      high - low - 1,
      `Thừa số $n$ dương. Hai thừa số còn lại trái dấu khi $${low}<n<${high}$. Tại $n=${low}$ hoặc $n=${high}$, tích bằng $0$. Các số cần đếm chạy từ $${low + 1}$ đến $${high - 1}$, có $${high - low - 1}$ số.`,
      [high - low + 1, high - low, limit - high]);
  }

  function equivalentDenominators(r) {
    const a = int(r, 2, 9), step = int(r, 2, 7);
    const from = int(r, 1, 4), gap = int(r, 3, 9);
    const b = a + 1, h = step * b, start = h * from + int(r, 1, h - 1), end = h * (from + gap);
    return numeric('Đếm phân số tương đương theo điều kiện về mẫu số',
      `Có bao nhiêu phân số bằng $${f(a, b)}$ với tử và mẫu nguyên dương, mẫu chia hết cho $${h}$ và nằm từ $${start}$ đến $${end}$, kể cả hai đầu?`,
      gap,
      `Hai số liên tiếp $${a}$ và $${b}$ nguyên tố cùng nhau. Mỗi mẫu là bội của $${h}$ cũng là bội của $${b}$, nên xác định đúng một tử để được phân số đã cho. Các bội hợp lệ của $${h}$ có hệ số từ $${from + 1}$ đến $${from + gap}$, có $${gap}$ giá trị.`,
      [gap + 1, gap - 1, from + gap]);
  }

  function groupPercent(r, reverse = false) {
    const n = int(r, 3, 9), gain = int(r, 1, 4), base = 10 * int(r, 2, 5);
    const a = 10 * n, b = a + 10 * gain;
    const low = base - 10, high = base + 10;
    if (reverse) {
        const difference = b * (high - low) / 100;
      const total = (a + b) * low / 100 + difference;
      return numeric('Suy số người của từng nhóm từ hai tỉ lệ phần trăm',
        `Hai lớp có tổng cộng $${a + b}$ học sinh. Lớp A có $${low}\\%$ học sinh đi xe buýt, lớp B có $${high}\\%$. Cả hai lớp có $${total}$ học sinh đi xe buýt. Hỏi lớp B có bao nhiêu học sinh?`,
        b,
        `Nếu cả hai lớp cùng có tỉ lệ $${low}\\%$ thì có $${(a + b) * low / 100}$ học sinh đi xe buýt. Số thực tế nhiều hơn $${difference}$ vì tỉ lệ lớp B cao hơn $${high - low}$ điểm phần trăm. Vậy $${high - low}\\%$ số học sinh lớp B là $${difference}$ em, suy ra lớp B có $${b}$ học sinh.`,
        [a, 2 * difference, (a + b) / 2]);
    }
    const count = a * low / 100 + b * high / 100;
    return numeric('Tính tổng số học sinh từ hai tỉ lệ có quy mô khác nhau',
      `Lớp A có $${a}$ học sinh, trong đó $${low}\\%$ đi xe buýt. Lớp B có $${b}$ học sinh, trong đó $${high}\\%$ đi xe buýt. Cả hai lớp có bao nhiêu học sinh đi xe buýt?`,
      count,
      `Tính riêng số học sinh đi xe buýt của từng lớp. Lớp A có $${a}\\cdot${low}\\%=${a * low / 100}$ em. Lớp B có $${b}\\cdot${high}\\%=${b * high / 100}$ em. Cộng lại được $${count}$ em.`,
      [(a + b) * base / 100, b * high / 100, a * low / 100]);
  }

  function outcomeTotals(r, reverse = false) {
    const a = int(r, 3, 9), b = int(r, 4, 10), both = int(r, 2, 6), none = int(r, 3, 13);
    const n = a + b + both + none;
    if (reverse) {
      return numeric('Đếm số lần một biến cố xảy ra đúng một trong hai lượt',
        `Trong $${n}$ ván, mỗi ván Bình tung một đồng xu hai lượt và ghi lại thứ tự. Có $${a + both}$ ván ngửa ở lượt đầu, $${b + both}$ ván ngửa ở lượt sau và $${none}$ ván cả hai lượt đều sấp. Hỏi có bao nhiêu ván đúng một lượt ngửa?`,
        a + b,
        `Có $${n - none}$ ván ít nhất một lượt ngửa. Khi cộng $${a + both}$ với $${b + both}$, các ván ngửa cả hai lượt được tính hai lần. Số ván ngửa cả hai lượt là $${a + both}+${b + both}-${n - none}=${both}$. Số ván đúng một lượt ngửa là $${n - none}-${both}=${a + b}$.`,
        [n - none, both, n - both]);
    }
    return numeric('Nhận ra hai kết quả thuộc biến cố đúng một lượt ngửa',
      `Bình tung đồng xu hai lượt trong mỗi ván. Trong $${n}$ ván có $${a}$ ván ghi ngửa rồi sấp, $${b}$ ván ghi sấp rồi ngửa, $${both}$ ván ghi cả hai ngửa và $${none}$ ván ghi cả hai sấp. Có bao nhiêu ván có đúng một lượt ngửa?`,
      a + b,
      `Đúng một lượt ngửa ứng với hai kết quả ngửa rồi sấp hoặc sấp rồi ngửa. Hai nhóm đó có $${a}$ và $${b}$ ván, nên tổng là $${a + b}$.`,
      [n - none, a + both, b + both]);
  }

  function correctedTally(r, reverse = false) {
    const moved = int(r, 2, 8), absent = int(r, 2, 9), yes = int(r, 8, 17), no = int(r, 4, 12);
    if (reverse) {
      return numeric('Dùng hai lần đối chiếu để tách bản ghi trùng và bản ghi sai nhóm',
        `Một khảo sát ghi ban đầu $${yes + no + absent}$ phiếu ở hai nhóm “có” và “không”. Sau đối chiếu còn $${yes + no}$ phiếu hợp lệ. Tất cả phiếu bị ghi trùng nằm trong nhóm “có” và được bỏ bớt. Sau đó, $${moved}$ phiếu hợp lệ bị xếp nhầm được chuyển từ nhóm “không” sang “có”. Cuối cùng nhóm “có” có $${yes}$ phiếu. Ban đầu nhóm “có” ghi bao nhiêu phiếu?`,
        yes - moved + absent,
        `Tổng giảm $${absent}$ phiếu, tất cả được bỏ ở nhóm “có”. Việc chuyển nhóm làm nhóm “có” tăng $${moved}$ phiếu. Tính ngược từ kết quả cuối, nhóm “có” ban đầu ghi $${yes}-${moved}+${absent}=${yes - moved + absent}$ phiếu.`,
        [yes - moved, yes + absent, yes + moved + absent]);
    }
    return numeric('Sửa số liệu một nhóm sau khi bỏ trùng và chuyển nhầm',
      `Phiếu tổng hợp ghi $${yes + absent}$ lượt ở nhóm A. Người kiểm tra bỏ $${absent}$ bản ghi thừa ở nhóm này rồi chuyển thêm $${moved}$ phiếu hợp lệ từ nhóm B sang A vì các phiếu đó từng bị xếp nhầm. Số lượt đúng ở nhóm A là bao nhiêu?`,
      yes + moved,
      `Sau khi bỏ bản ghi thừa, nhóm A còn $${yes + absent}-${absent}=${yes}$ lượt. Thêm $${moved}$ lượt được chuyển đúng về A, kết quả là $${yes + moved}$.`,
      [yes, yes - moved, yes + absent + moved]);
  }

  function rationalDifference(r, reverse = false) {
    const d = int(r, 3, 10), a = int(r, 2, 8), k = int(r, 3, 9);
    const b = int(r, 2, 10), left = (k - 1) * b + k * a;
    if (reverse) {
      return numeric('Khôi phục số hữu tỉ có mặt ở cả hai vế',
        `Số hữu tỉ $x$ thỏa mãn $x+${f(left, d)}=${k}\\left(x+${f(a, d)}\\right)$. Tính $${d}x$.`,
        b,
        `Nhân hai vế với $${d}$, rồi phân phối thừa số $${k}$, được $${d}x+${left}=${k * d}x+${k * a}$. Chuyển vế cho $${(k - 1) * d}x=${left - k * a}$. Chia cho $${k - 1}$, ta được $${d}x=${b}$.`,
        [b * (k - 1), b + a, -b]);
    }
    return numeric('Chuyển vế trong đẳng thức hiệu của hai số hữu tỉ',
      `Biết $${f(a, d)}-x=${f(a + b, d)}$. Tính $${d}x$.`,
      -b,
      `Chuyển vế được $x=${f(a, d)}-${f(a + b, d)}=${f(-b, d)}$. Vậy $${d}x=-${b}$.`,
      [b, a - b, -a - b]);
  }

  function angleBisectors(r, reverse = false) {
    const k = 2 * int(r, 8, reverse ? 17 : 39);
    const short = k / 2;
    if (reverse) {
      const factor = pick(r, [2, 3, 4]);
      const angle = (factor - 1) * short;
      const total = (factor + 1) * short;
      const ratio = factor;
      return numeric('Tìm góc nhỏ từ hiệu hai nửa góc kề nhau',
        `Hai góc $xOy$ và $yOz$ kề nhau và có tổng nhỏ hơn $180^\\circ$. Tia $Om$, $On$ lần lượt là các tia phân giác của hai góc đó. Biết $\\widehat{xOy}=${ratio}\\widehat{yOz}$ và $\\widehat{mOy}-\\widehat{yOn}=${angle}^\\circ$. Tính $\\widehat{mOn}$ theo độ.`,
        total,
        `Vì hai tia là phân giác, $\\widehat{mOy}=${ratio}\\widehat{yOn}$. Hiệu hai góc bằng $${angle}^\\circ$ nên $\\widehat{yOn}=${angle}^\\circ:${ratio - 1}=${short}^\\circ$. Hai tia $Om,On$ ở hai phía của $Oy$ trong góc $xOz$, do đó $\\widehat{mOn}=(${ratio}+1)\\cdot${short}^\\circ=${total}^\\circ$.`,
        [angle, short, 2 * total]);
    }
    return numeric('Dùng phân giác và góc vuông để tính một góc kề',
      `Tia $Oy$ nằm trong góc vuông $xOz$. Tia $Om$ là phân giác của $xOy$ và $\\widehat{xOy}=${k}^\\circ$. Tính góc $mOz$ theo độ.`,
      90 - short,
      `Tia $Om$ nằm trong góc vuông $xOz$ và $\\widehat{xOm}=${k}^\\circ:2=${short}^\\circ$. Do đó $\\widehat{mOz}=90^\\circ-${short}^\\circ=${90 - short}^\\circ$.`,
      [90 - k, short, k]);
  }

  function parallelCheck(r) {
    const angle = int(r, 35, 75), shift = int(r, 5, 14);
    const a = int(r, 3, 8);
    return numeric('Dùng góc đồng vị để nhận ra cặp đường thẳng song song',
      `Ba đường thẳng $d_1,d_2,d_3$ cắt cùng đường thẳng $t$ ở ba điểm phân biệt. Tại mỗi giao điểm, xét góc ở cùng vị trí đồng vị. Số đo các góc ứng với $d_1,d_2,d_3$ lần lượt là $${angle}^\\circ$, $(x+${a})^\\circ$, $(x+${a + shift})^\\circ$. Biết $d_1$ song song với đúng một trong hai đường $d_2,d_3$. Hai giá trị có thể của $x$ có tổng bao nhiêu?`,
      2 * (angle - a) - shift,
      `Hai đường thẳng cắt bởi $t$ song song khi cặp góc đồng vị bằng nhau. Nếu $d_1\\parallel d_2$ thì $x=${angle - a}$. Nếu $d_1\\parallel d_3$ thì $x=${angle - a - shift}$. Ở cả hai trường hợp, hai góc còn lại khác nhau và các số đo nằm giữa $0^\\circ$ và $180^\\circ$. Tổng hai giá trị là $${2 * (angle - a) - shift}$.`,
      [2 * (angle - a), angle - a - shift, 2 * angle - shift]);
  }

  function savingsExpression(r) {
    const p = int(r, 3, 9), k = int(r, 2, 6), a = int(r, 4, 18), b = int(r, 2, 13), n = int(r, 3, 9);
    const change = 2 * p * n;
    return numeric('Lập hai biểu thức rồi rút gọn hiệu khi số món thay đổi',
      `Hai cửa hàng bán vở theo hai gói. Gói A gồm phí giao cố định $${a}$ nghìn đồng và giá $${k + p}$ nghìn đồng mỗi quyển. Gói B gồm phí giao $${b}$ nghìn đồng và giá $${k}$ nghìn đồng mỗi quyển. Mỗi gói có cùng $x$ quyển. Hỏi chênh lệch có dấu “giá gói A trừ giá gói B” tăng bao nhiêu nghìn đồng khi số vở trong mỗi gói tăng từ $x$ lên $x+${2 * n}$?`,
      change,
      `Chênh lệch theo $x$ là $D(x)=${a}+(${k + p})x-(${b}+${k}x)=${p}x+(${a - b})$. Khi thay $x$ bằng $x+${2 * n}$, phần hằng số giữ nguyên và hiệu $D(x+${2 * n})-D(x)=${p}\\cdot${2 * n}=${change}$.`,
      [p * n, (k + p) * 2 * n, change + a - b]);
  }

  function ticketOdds(r, reverse = false) {
    const n = int(r, 8, 17), a = int(r, 2, 6), b = n - a;
    if (reverse) {
      const swap = int(r, 1, a - 1);
      return numeric('Khôi phục số phiếu khi thế phiếu nhưng giữ nguyên tổng',
        `Hộp có các phiếu đỏ và xanh đồng kích thước. Ban đầu xác suất rút phiếu đỏ là $${f(a, n)}$. Thay đúng $${swap}$ phiếu đỏ bằng cùng số phiếu xanh thì xác suất rút phiếu đỏ là $${f(a - swap, n)}$. Hỏi ban đầu có bao nhiêu phiếu xanh?`,
        b,
        `Số phiếu giữ nguyên. Xác suất rút đỏ giảm $${f(a, n)}-${f(a - swap, n)}=${f(swap, n)}$, ứng với $${swap}$ phiếu. Do đó hộp có $${n}$ phiếu. Ban đầu có $${a}$ phiếu đỏ, vậy có $${b}$ phiếu xanh.`,
        [n, b + swap, a]);
    }
    return numeric('Đếm các kết quả đồng khả năng trên vòng quay theo điều kiện',
      `Một vòng quay có $${n}$ ô bằng nhau đánh số từ $1$ đến $${n}$. Sau khi quay, kim chỉ một ô với các ô đồng khả năng. Xác suất kim chỉ số lớn hơn $${a}$ được viết dưới dạng phân số có mẫu $${n}$. Tử số bằng bao nhiêu?`,
      b,
      `Có $${n}$ kết quả đồng khả năng và $${n}-${a}=${b}$ ô có số lớn hơn $${a}$. Xác suất là $${f(b, n)}$, nên tử số với mẫu đã cho bằng $${b}$.`,
      [a, b + 1, b - 1]);
  }

  return {
    'g6/multiplying-integers': { VDC: signedProducts },
    'g6/g6-equivalent-fractions': { VDC: equivalentDenominators },
    'g6/ratio-percentage-problems': { VD: groupPercent, VDC: (r) => groupPercent(r, true) },
    'g6/outcomes-and-events': { VD: outcomeTotals, VDC: (r) => outcomeTotals(r, true) },
    'g6/data-collection': { VD: correctedTally, VDC: (r) => correctedTally(r, true) },
    'g7/operations-and-transposition': { VD: rationalDifference, VDC: (r) => rationalDifference(r, true) },
    'g7/angle-pairs-bisectors': { VD: angleBisectors, VDC: (r) => angleBisectors(r, true) },
    'g7/identifying-parallel-lines': { VDC: parallelCheck },
    'g7/algebraic-expressions': { VDC: savingsExpression },
    'g7/intro-to-probability': { VD: ticketOdds, VDC: (r) => ticketOdds(r, true) }
  };
};

