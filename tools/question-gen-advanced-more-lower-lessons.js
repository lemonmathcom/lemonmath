'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function alternatingDigits(r) {
    const a = int(r, 2, 4), b = int(r, 5, 7), c = int(r, 8, 9);
    const low = Math.min(a,b,c), high = Math.max(a,b,c);
    return numeric('Xác định hai đầu mút khi sắp chữ số có điều kiện',
      `Dùng mỗi chữ số $0$, $${a}$, $${b}$, $${c}$ đúng một lần để lập số tự nhiên có bốn chữ số. Chữ số $0$ chỉ được đặt ở một trong hai hàng giữa. Tính hiệu giữa số lớn nhất và số nhỏ nhất có thể lập.`,
      (1000 * high + 100 * b + low) - (1000 * low + 10 * b + high),
      `Để được số lớn nhất, lấy $${high}$ ở hàng nghìn, $${b}$ ở hàng trăm rồi phải đặt $0$ ở hàng chục. Số lớn nhất là $${1000 * high + 100 * b + low}$. Số nhỏ nhất có $${low}$ ở hàng nghìn, $0$ ở hàng trăm rồi đặt $${b}$ ở hàng chục, tức $${1000 * low + 10 * b + high}$. Hiệu là $${(1000 * high + 100 * b + low) - (1000 * low + 10 * b + high)}$.`,
      [999 * (high - low), 1000 * (high - low) + 100 * b, 999 * (high - low) + 10 * b]);
  }

  function coldAndHot(r) {
    const lo = -int(r, 3, 7), hi = int(r, 4, 8);
    const left = lo - int(r, 1, 4), right = hi + int(r, 1, 4), d = int(r, 2, 5);
    const lower = Math.max(lo, left + d), upper = Math.min(hi, right - d);
    return numeric('Đếm các số nguyên thỏa cả vị trí và điều kiện khoảng cách',
      `Trên trục số, xét các số nguyên từ $${lo}$ đến $${hi}$. Có bao nhiêu số nằm giữa $${left}$ và $${right}$, đồng thời cách mỗi đầu ít nhất $${d}$ đơn vị?`,
      upper - lower + 1,
      `Điểm đủ xa đầu $${left}$ phải ở từ $${left+d}$ trở sang phải. Điểm đủ xa đầu $${right}$ phải ở từ $${right-d}$ trở sang trái. Giao với đoạn đã xét cho các số từ $${lower}$ đến $${upper}$, kể cả hai đầu. Vậy có $${upper-lower+1}$ số.`,
      [hi-lo+1, upper-lower, right-left-2*d+1]);
  }

  function packingPrimes(r) {
    const p = pick(r, [2,3,5]), q = pick(r, [7,11,13]), a = int(r, 2, 4), b = int(r, 1, 3);
    const value = p**a*q**b;
    return numeric('Đếm ước của một số bằng các số mũ trong phân tích nguyên tố',
      `Một hộp có $${value}$ viên bi. Người ta chia đều vào các túi, mỗi túi có ít nhất hai viên, và phải dùng ít nhất hai túi. Có bao nhiêu cách chọn số viên trong mỗi túi?`,
      (a+1)*(b+1)-2,
      `Ta có $${value}=${p}^{${a}}\\cdot${q}^{${b}}$. Một ước có thể lấy số mũ của $${p}$ từ $0$ đến $${a}$ và số mũ của $${q}$ từ $0$ đến $${b}$, cho $${(a+1)*(b+1)}$ ước. Loại $1$ và $${value}$ vì phải có ít nhất hai viên mỗi túi và ít nhất hai túi. Còn $${(a+1)*(b+1)-2}$ cách.`,
      [(a+1)*(b+1), a+b, a*b]);
  }

  function reminders(r) {
    const k = int(r, 2, 5), step = int(r, 3, 6), times = int(r, 2, 5), offset = int(r, 3, 12);
    const a = step*k, b = (step+1)*k, cycle = step*(step+1)*k;
    const end = offset + times*cycle + int(r,1,cycle-1);
    return numeric('Đếm các lần trùng theo bội chung nhỏ nhất và giờ bắt đầu',
      `Hai thiết bị cùng phát tín hiệu lần đầu ở phút thứ $${offset}$. Thiết bị thứ nhất lặp lại mỗi $${a}$ phút, thiết bị thứ hai mỗi $${b}$ phút. Từ sau lần đầu cho đến phút thứ $${end}$, có bao nhiêu lần chúng lại phát tín hiệu cùng lúc?`,
      times,
      `Hai khoảng lặp có ước chung lớn nhất $${k}$ vì $${step}$ và $${step+1}$ là hai số liên tiếp. Bội chung nhỏ nhất của $${a}$ và $${b}$ là $${cycle}$. Tính từ phút $${offset}$, khoảng thời gian còn lại là $${end-offset}$ phút, chứa đúng $${times}$ bội dương của $${cycle}$.`,
      [times+1, times-1, times*k]);
  }

  function repeatingComparison(r) {
    const narrow = int(r, 3, 8), digit = int(r, 1, 8), whole = int(r, 1, 6);
    return numeric('So sánh số tuần hoàn chu kỳ một chữ số với chu kỳ hai chữ số',
      `Cho $A=${whole}{,}\\overline{${digit}}$ và $B=${whole}{,}\\overline{${digit}${narrow}}$. Tính $99(A-B)$.`,
      digit-narrow,
      `Sau khi bỏ phần nguyên chung, nhân mỗi phần thập phân với $100$ rồi trừ chính phần đó. Với $A$, hai chữ số đầu bị đẩy sang phần nguyên là $${11*digit}$, còn với $B$ là $${10*digit+narrow}$. Phần tuần hoàn triệt tiêu, nên $99(A-B)=${11*digit}-${10*digit+narrow}=${digit-narrow}$.`,
      [narrow-digit, 10*digit+narrow, 9*(digit-narrow)]);
  }

  function bisectorsMeeting(r) {
    const a = int(r, 31, 61), diff = 2*int(r, 1, 14);
    const c = 180 - a, b = (c-diff)/2;
    const interior = 90 + a/2;
    return numeric('Suy ra góc còn lại từ góc giữa hai đường phân giác',
      `Trong tam giác $ABC$, hai tia phân giác trong tại $B$ và $C$ cắt nhau ở $I$. Biết $\\widehat{BIC}=${String(interior).replace('.','{,}')}^\\circ$ và góc $C$ lớn hơn góc $B$ đúng $${diff}^\\circ$. Tính góc $B$ theo độ.`,
      b,
      `Trong tam giác $BIC$, tổng hai góc tại $B,C$ bằng $180^\\circ-\\widehat{BIC}$. Hai góc đó lần lượt bằng nửa góc $B,C$ của tam giác ban đầu. Vậy tổng góc $B,C$ là $${c}^\\circ$. Có tổng $${c}$ và hiệu $${diff}$, nên góc nhỏ bằng $(${c}-${diff}):2=${String(b).replace('.','{,}')}$ độ.`,
      [b+diff, b/2, c/2]);
  }

  function graphRecovery(r) {
    const start = int(r, 4, 9), step = int(r, 3, 7), up = int(r, 2, 6), down = int(r, 2, 6), top = int(r, 13, 20);
    const target = top - up*down;
    return numeric('Tìm hai thời điểm đọc cùng giá trị trên biểu đồ đoạn thẳng',
      `Một biểu đồ đoạn thẳng nối các điểm đo nhiệt độ. Từ giờ thứ $${start}$, nhiệt độ tăng đều $${up}$ độ mỗi giờ đến mức cao nhất $${top}^\\circ\\mathrm C$ ở giờ thứ $${start+step+down}$. Sau đó nhiệt độ giảm đều $${down}$ độ mỗi giờ trong ít nhất $${up}$ giờ. Từ lần đầu đến lần thứ hai nhiệt độ bằng $${target}^\\circ\\mathrm C$ cách nhau bao nhiêu giờ?`,
      up+down,
      `Mức cần tìm thấp hơn đỉnh $${up*down}$ độ. Trong đoạn tăng, mức đó đạt trước đỉnh $${up*down}:${up}=${down}$ giờ. Trong đoạn giảm, mức đó đạt sau đỉnh $${up*down}:${down}=${up}$ giờ. Hai thời điểm cách nhau $${up+down}$ giờ.`,
      [up, down, up*down]);
  }

  function groupingFactors(r) {
    const p = int(r,2,7), q = p+int(r,1,6), k = int(r,2,7);
    return numeric('Nhóm hạng tử để nhận ra nghiệm nguyên của đa thức bậc ba',
      `Tính tổng các số nguyên $x$ sao cho $x^3+${p}x^2-${q*q}x-${p*q*q}=0$.`,
      -p,
      `Nhóm hai hạng tử đầu và hai hạng tử sau, ta được $x^2(x+${p})-${q*q}(x+${p})=(x+${p})(x-${q})(x+${q})$. Ba nhân tử bằng $0$ lần lượt tại $-${p}$, $${q}$ và $-${q}$, phân biệt vì $${q}>${p}$. Tổng bằng $-${p}$.`,
      [p, -p-q, k*p]);
  }

  function fourAngles(r) {
    const u = int(r,3,7), v = int(r,2,5), n = int(r,3,8);
    const a=90-u*n, b=90+u*n, c=90-v*n, d=90+v*n;
    return numeric('Tìm chênh lệch hai góc khi biết hai tổng và hai hiệu',
      `Tứ giác lồi $ABCD$ có $\\widehat A+\\widehat B=180^\\circ$, $\\widehat B-\\widehat A=${b-a}^\\circ$ và $\\widehat D-\\widehat C=${d-c}^\\circ$. Hỏi góc $D$ lớn hơn góc $A$ bao nhiêu độ?`,
      d-a,
      `Tổng góc $C,D$ cũng là $180^\\circ$ vì tổng bốn góc của tứ giác là $360^\\circ$. Dùng tổng và hiệu với từng cặp được $\\widehat A=${a}^\\circ$ và $\\widehat D=${d}^\\circ$. Chênh lệch là $${d-a}^\\circ$.`,
      [u*n, v*n, (u+v)*n*2]);
  }

  function rightAltitude(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r,2,8);
    return numeric('Khôi phục đường cao góc vuông từ tỉ số lượng giác',
      `Tam giác $ABC$ vuông tại $A$, có cạnh huyền $BC=${c*c*k}$ cm và $\\tan B=${f(a,b)}$. Tính chiều cao hạ từ $A$ xuống $BC$ theo xentimét.`,
      a*b*k,
      `Hai cạnh góc vuông $AC,AB$ tỉ lệ $${a}:${b}$. Vì $${a}^2+${b}^2=${c}^2$, cạnh huyền $${c*c*k}$ cho hai cạnh góc vuông $${a*c*k}$ và $${b*c*k}$ cm. Lấy tích hai cạnh góc vuông chia cạnh huyền, được đường cao $${a*b*k}$ cm.`,
      [a*c*k,b*c*k,2*a*b*k]);
  }

  function groupedBars(r) {
    const a = int(r,15,22), b = int(r,9,17), p = int(r,2,6), q = int(r,1,5);
    return numeric('Đọc độ thay đổi qua hai cặp cột của một biểu đồ kép',
      `Biểu đồ cột kép ghi số cây trồng của hai lớp trong hai tuần. Tuần một, lớp A trồng $${a}$ cây, lớp B trồng $${b}$ cây. Tuần hai, lớp A trồng thêm $${p}$ cây và lớp B trồng ít hơn tuần một $${q}$ cây. Tổng của hai lớp ở tuần hai chênh bao nhiêu cây so với tuần một?`,
      Math.abs(p-q),
      `Tổng tuần một là $${a+b}$ cây. Tuần hai, lớp A có $${a+p}$ cây và lớp B có $${b-q}$ cây, tổng cộng $${a+b+p-q}$ cây. Hai tổng chênh $${Math.abs(p-q)}$ cây.`,
      [p+q, p, q]);
  }

  function possibleEvents(r) {
    const a = int(r,3,7), n = a * int(r,4,7) + int(r,2,a-1);
    return numeric('Đếm kết quả khiến biến cố đối xảy ra',
      `Rút một thẻ trong các thẻ được đánh số từ $1$ đến $${n}$. Biến cố $A$ xảy ra nếu số trên thẻ chia hết cho $${a}$. Có bao nhiêu kết quả rút thẻ làm $A$ không xảy ra?`,
      n-Math.floor(n/a),
      `Có $${Math.floor(n/a)}$ bội dương của $${a}$ từ $1$ đến $${n}$. Những thẻ còn lại đều làm $A$ không xảy ra. Số kết quả là $${n}-${Math.floor(n/a)}=${n-Math.floor(n/a)}$.`,
      [n, Math.floor(n/a), n-a]);
  }

  function middleParallel(r) {
    const a = int(r,4,9), b = a + int(r,1,5), c = b + int(r,1,3);
    return numeric('Dùng chu vi của tam giác trung bình để suy ra cạnh còn thiếu',
      `Trong tam giác $ABC$, gọi $M,N,P$ lần lượt là trung điểm của $AB,BC,CA$. Biết $AB=${2*a}$ cm, $BC=${2*b}$ cm và chu vi tam giác $MNP$ bằng $${a+b+c}$ cm. Tính $CA$ theo xentimét.`,
      2*c,
      `Theo tính chất đường trung bình, $NP=AB/2=${a}$ cm và $MP=BC/2=${b}$ cm. Cạnh còn lại $MN$ bằng $${a+b+c}-${a}-${b}=${c}$ cm và bằng một nửa $CA$. Vậy $CA=${2*c}$ cm.`,
      [c, a+b, 2*(a+b+c)]);
  }

  function rampLength(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r,2,8), bonus = int(r,2,4);
    return numeric('Tính tổng chiều dài đường dốc và đoạn nằm ngang',
      `Một đường dốc có độ cao $${a*k}$ m, hình chiếu nằm ngang dài $${b*k}$ m. Sau đường dốc là một đoạn nằm ngang dài $${bonus}$ m. Đi hết đường dốc và đoạn nối thì đi được bao nhiêu mét?`,
      c*k+bonus,
      `Đường dốc là cạnh huyền và dài $\\sqrt{${(a*k)**2}+${(b*k)**2}}=${c*k}$ m. Cộng đoạn nối $${bonus}$ m cho tổng quãng đường $${c*k+bonus}$ m.`,
      [c*k, b*k+bonus, (a+b)*k+bonus]);
  }

  function parabolaLevel(r) {
    const a = int(r,2,7), k = int(r,3,8), n = int(r,2,k-1);
    return numeric('Tìm các hoành độ nguyên trong dải tung độ trên một parabol',
      `Đồ thị $y=ax^2$ đi qua điểm có tọa độ $(${n};${a*n*n})$. Có bao nhiêu điểm trên đồ thị có hoành độ nguyên và tung độ nằm trong đoạn $[${a*n*n};${a*k*k}]$?`,
      2*(k-n+1),
      `Thế tọa độ điểm vào, ta được $a=${a*n*n}:${n*n}=${a}$. Điều kiện tung độ tương đương $${n*n}\\le x^2\\le${k*k}$, hay $${n}\\le |x|\\le${k}$. Có $${k-n+1}$ hoành độ nguyên dương và từng số đối của chúng cũng thỏa. Vậy có $${2*(k-n+1)}$ điểm.`,
      [k-n+1, 2*(k-n), 2*k+1]);
  }

  return {
    'g6/writing-natural-numbers': { VDC: alternatingDigits },
    'g6/set-of-integers': { VDC: coldAndHot },
    'g6/prime-numbers': { VDC: packingPrimes },
    'g6/lowest-common-multiple': { VDC: reminders },
    'g6/g6-bar-charts': { VD: groupedBars },
    'g7/recurring-decimals': { VDC: repeatingComparison },
    'g7/triangle-angle-sum': { VDC: bisectorsMeeting },
    'g7/line-graphs': { VDC: graphRecovery },
    'g7/intro-to-events': { VD: possibleEvents },
    'g8/factorising-polynomials': { VDC: groupingFactors },
    'g8/quadrilaterals': { VDC: fourAngles },
    'g8/triangle-midline': { VD: middleParallel },
    'g9/right-triangle-side-angle-relations': { VD: rampLength, VDC: rightAltitude },
    'g9/function-y-equals-ax2': { VDC: parabolaLevel }
  };
};
