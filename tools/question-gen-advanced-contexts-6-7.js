'use strict';

module.exports = function ({ int, numeric }) {
  function equalDistance(r) {
    const a = int(r, 4, 13), b = a + 2 * int(r, 2, 8), c = b + int(r, 3, 17);
    return numeric('Xác định vị trí cách đều hai điểm rồi cộng các đoạn trên cùng đường thẳng',
      `Trên một đường thẳng, các điểm $A,B,C,D$ theo thứ tự đó. Biết $AB=${a}$ cm, $AC=${b}$ cm và $AD=${c}$ cm. Điểm $M$ nằm trên đoạn $BC$ và cách đều $B,C$. Tính $MD$ theo xentimét.`,
      c - (a + b) / 2,
      `Vì $M$ nằm giữa $B,C$ và cách đều hai điểm nên $M$ là trung điểm $BC$. Do đó $AM=AB+(AC-AB)/2=${(a + b) / 2}$ cm. Điểm $M$ nằm giữa $A,D$, nên $MD=AD-AM=${c - (a + b) / 2}$ cm.`,
      [c - b, c - a, (b - a) / 2]);
  }

  function splitPlot(r) {
    const a = int(r, 4, 11), b = int(r, 3, 13), h = int(r, 4, 15);
    const first = 2 * (a + h), second = 2 * (b + h), whole = 2 * (a + b + h);
    return numeric('Suy diện tích từ ba chu vi sau khi chia một hình chữ nhật',
      `Một mảnh đất hình chữ nhật có chu vi $${whole}$ m. Một hàng rào thẳng song song với một cạnh chia mảnh đất thành hai hình chữ nhật có chu vi $${first}$ m và $${second}$ m. Tính diện tích mảnh đất theo mét vuông.`,
      (a + b) * h,
      `Cộng hai chu vi nhỏ thì hàng rào chung được tính hai lần. Vậy chiều dài hàng rào bằng $(${first}+${second}-${whole}):2=${h}$ m. Đây là một kích thước của mảnh đất, kích thước kia bằng $${whole}:2-${h}=${a + b}$ m. Diện tích là $${(a + b) * h}$ m².`,
      [a * b, (a + b) * 2 * h, whole * h]);
  }

  function missingBar(r) {
    const a = int(r, 4, 11), b = int(r, 4, 9), c = int(r, 5, 12), unit = int(r, 2, 6);
    const d = int(r, 3, 10), sum = a + b + c + d;
    return numeric('Suy chiều cao cột khi tổng được ghi theo đơn vị khác',
      `Biểu đồ cột biểu diễn số vở quyên góp của bốn tổ. Mỗi ô trên trục đứng ứng với $${unit}$ quyển. Ba cột đầu cao lần lượt $${a}$, $${b}$ và $${c}$ ô tính từ mốc $0$. Cả bốn tổ góp $${sum * unit}$ quyển. Cột tổ thứ tư cao bao nhiêu ô?`,
      d,
      `Tổng chiều cao bốn cột tính theo ô là $${sum * unit}:${unit}=${sum}$. Ba cột đầu chiếm $${a + b + c}$ ô. Số ô của cột còn lại là $${sum}-${a + b + c}=${d}$.`,
      [d * unit, sum, d + unit]);
  }

  function setMembership(r) {
    const base = int(r, 1, 12), length = int(r, 7, 15), step = int(r, 2, 5);
    const end = base + length - 1;
    const multiples = Math.floor(end / step) - Math.floor((base - 1) / step);
    return numeric('Tìm số phần tử còn lại sau khi loại nhóm chia hết',
      `Tập hợp $A$ gồm tất cả số tự nhiên từ $${base}$ đến $${end}$, tính cả hai đầu. Bỏ khỏi $A$ các số chia hết cho $${step}$. Tập còn lại có bao nhiêu phần tử?`,
      length - multiples,
      `Tập $A$ có $${end}-${base}+1=${length}$ phần tử. Các bội của $${step}$ trong đoạn có hệ số từ $${Math.floor((base - 1) / step) + 1}$ đến $${Math.floor(end / step)}$, nên có $${multiples}$ bội. Còn lại $${length - multiples}$ phần tử.`,
      [multiples, length - 1, length]);
  }

  function sameRateTwoTasks(r) {
    const k = int(r, 2, 7), w = int(r, 3, 9), t = int(r, 2, 6);
    const extra = int(r, 1, 4), secondTime = (w + extra) * t;
    return numeric('Kết hợp hai đại lượng tỉ lệ thuận qua lượng vật liệu',
      `Một máy dùng $${w * k}$ mét vải để may $${w}$ sản phẩm giống nhau trong $${w * t}$ phút. Máy hoạt động đều. Đợt sau dùng $${(w + extra) * k}$ mét vải để may cùng loại sản phẩm. Hai đợt cách nhau $${extra * t}$ phút nghỉ máy. Tính tổng số phút từ lúc bắt đầu đợt đầu đến khi xong đợt sau.`,
      (2 * w + 2 * extra) * t,
      `Mỗi sản phẩm cần $${k}$ mét vải và mất $${t}$ phút. Đợt sau may $${w + extra}$ sản phẩm nên mất $${secondTime}$ phút. Cộng $${w * t}$ phút đợt đầu, $${secondTime}$ phút đợt sau và $${extra * t}$ phút nghỉ, được $${(2 * w + 2 * extra) * t}$ phút.`,
      [(2 * w + extra) * t, secondTime, (2 * w + 3 * extra) * t]);
  }

  function polynomialDivisor(r) {
    const a = int(r, 2, 9), b = int(r, 2, 8), c = int(r, 2, 13), t = int(r, 2, 9);
    return numeric('Khôi phục số bị chia từ thương và số dư rồi tính giá trị',
      `Khi chia đa thức $P(x)$ cho $x-${a}$, ta được thương $Q(x)=x^2+${b}x+${c}$ và số dư bằng $${t}$. Tính $P(${a + 2})-P(${a})$.`,
      2 * ((a + 2) ** 2 + b * (a + 2) + c),
      `Theo phép chia có dư, $P(x)=(x-${a})Q(x)+${t}$. Tại $x=${a}$, $P(${a})=${t}$. Tại $x=${a + 2}$, $P(${a + 2})=2Q(${a + 2})+${t}$. Lấy hiệu, số dư triệt tiêu. Kết quả là $2\\bigl(${a + 2}^2+${b}\\cdot${a + 2}+${c}\\bigr)=${2 * ((a + 2) ** 2 + b * (a + 2) + c)}$.`,
      [(a + 2) ** 2 + b * (a + 2) + c, 2 * (a ** 2 + b * a + c), t]);
  }

  function pairingEvent(r) {
    const k = int(r, 3, 5), n = int(r, 7, 12);
    const answer = Math.floor(n / k) * 2 - Number(n % k === 0);
    return numeric('Đếm kết quả chung của hai điều kiện trên cặp có thứ tự',
      `Hai vòng quay giống nhau có các ô đánh số từ $1$ đến $${n}$, quay mỗi vòng một lần. Kết quả ghi theo thứ tự hai vòng. Xét biến cố “có ít nhất một số bằng $${n}$ và số còn lại chia hết cho $${k}$”. Có bao nhiêu kết quả làm biến cố xảy ra?`,
      answer,
      `Khi số thứ nhất bằng $${n}$, số thứ hai là một trong $${Math.floor(n / k)}$ bội dương của $${k}$ không vượt quá $${n}$. Đổi vai hai vòng cũng có ngần ấy cách. ${n % k === 0 ? 'Cặp có cả hai số bằng ' + n + ' được tính hai lần nên phải trừ một lần.' : 'Không có cặp chung vì ' + n + ' không chia hết cho ' + k + '.'} Tổng cộng có $${answer}$ kết quả.`,
      [2 * n, Math.floor(n / k), answer + 1]);
  }

  function reinforcedBox(r) {
    const a = int(r, 4, 9), b = int(r, 3, 8), c = int(r, 3, 7), d = int(r, 2, 5);
    const increase = a * b * d;
    return numeric('Tính phần diện tích tăng sau khi tăng thể tích theo chiều cao',
      `Một thùng hình hộp chữ nhật có đáy $${a}$ cm nhân $${b}$ cm, cao $${c}$ cm. Người ta tăng chiều cao, giữ nguyên hai kích thước đáy, nên thể tích tăng thêm $${increase}$ cm³. Diện tích toàn phần tăng thêm bao nhiêu cm²?`,
      2 * (a + b) * d,
      `Diện tích đáy là $${a * b}$ cm², nên chiều cao tăng $${increase}:${a * b}=${d}$ cm. Hai đáy có diện tích giữ nguyên. Bốn mặt bên tăng tổng cộng bằng chu vi đáy nhân chiều cao tăng thêm, tức $2(${a}+${b})\\cdot${d}=${2 * (a + b) * d}$ cm².`,
      [2 * (a + b) * (c + d), (a + b) * d, increase]);
  }

  function ticketCost(r) {
    const p = int(r, 3, 9), adult = int(r, 3, 12), child = int(r, 4, 13), difference = int(r, 2, 8);
    return numeric('Thay số vào biểu thức tiền vé khi giá hai nhóm liên hệ với nhau',
      `Một vé trẻ em giá $x$ nghìn đồng, một vé người lớn giá cao hơn $${difference}$ nghìn đồng. Tổng tiền cho $${child}$ vé trẻ em và $${adult}$ vé người lớn bằng bao nhiêu nghìn đồng khi $x=${p}$?`,
      (adult + child) * p + adult * difference,
      `Biểu thức tổng tiền là $${child}x+${adult}(x+${difference})$. Thay $x=${p}$, tổng bằng $${child * p}+${adult * (p + difference)}=${(adult + child) * p + adult * difference}$ nghìn đồng.`,
      [(adult + child) * p, (adult + child) * (p + difference), child * p + adult * difference]);
  }

  return {
    'g6/line-segments': { VDC: equalDistance },
    'g6/quadrilateral-perimeter-area': { VDC: splitPlot },
    'g6/g6-bar-charts': { VDC: missingBar },
    'g6/intro-to-sets': { VD: setMembership },
    'g7/direct-proportion': { VDC: sameRateTwoTasks },
    'g7/dividing-polynomials': { VDC: polynomialDivisor },
    'g7/intro-to-events': { VDC: pairingEvent },
    'g7/g7-cuboids-and-cubes': { VDC: reinforcedBox },
    'g7/algebraic-expressions': { VD: ticketCost }
  };
};

