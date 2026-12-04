'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function mixConcentrations(r) {
    const a = 5*int(r, 2, 6), b = a+20, s = int(r, 2, 8), h = int(r, 2, 7);
    const x = 20*s, y = 20*h, total = x+y, solute = (a*x+b*y)/100;
    return numeric('Lập hệ từ thể tích và lượng chất tan của hai dung dịch',
      `Trộn hai dung dịch có cùng loại chất tan. Cứ $100$ mL dung dịch loại A có $${a}$ g chất tan; loại B có $${b}$ g. Sau khi trộn thu được $${total}$ mL chứa $${solute}$ g chất tan. Giả sử thể tích cộng được khi trộn. Đã dùng bao nhiêu mililít loại B?`,
      y,
      `Gọi $u,v$ là thể tích từng loại. Ta có $u+v=${total}$ và $${a}u+${b}v=${100*solute}$. Lấy phương trình sau trừ $${a}$ lần phương trình trước, được $${b-a}v=${(b-a)*y}$, nên $v=${y}$ mL.`,
      [x, total, y+20]);
  }

  function rationalLinear(r) {
    const a = int(r, 3, 9), d = int(r, 2, 7), k = int(r, 1, 7);
    const q = a+d, h = int(r, 3, 8);
    const c = d*(h+a*k);
    return numeric('Khử mẫu đưa phương trình về bậc nhất và kiểm tra điều kiện',
      `Tìm nghiệm của phương trình $\\dfrac{${a}x+${c}}{x+${h}}=${q}-\\dfrac{${a*h}}{x+${h}}$.`,
      a*k,
      `Điều kiện là $x\\ne-${h}$. Nhân với $x+${h}$, được $${a}x+${c}=${q}x+${d*h}$. Chuyển vế, ta có $${d}x=${d*a*k}$. Vậy $x=${a*k}$, thỏa điều kiện.`,
      [-a*k, d*a*k, d*h]);
  }

  function pairedRadicals(r) {
    const p = pick(r, [2, 3, 5, 6, 7, 10, 11]), b = int(r, 2, 6);
    const a = Math.floor(b * Math.sqrt(p)) + int(r, 1, 4);
    return numeric('Nhận dạng bình phương hoàn chỉnh trước khi rút căn lồng nhau',
      `Tính $\\sqrt{${a*a+b*b*p}+${2*a*b}\\sqrt{${p}}}+\\sqrt{${a*a+b*b*p}-${2*a*b}\\sqrt{${p}}}$.`,
      2*a,
      `Hai biểu thức dưới căn là $(${a}+${b}\\sqrt{${p}})^2$ và $(${a}-${b}\\sqrt{${p}})^2$. Vì $${a}^2>${b*b*p}$, cả hai biểu thức trước khi bình phương đều dương. Rút căn rồi cộng, phần chứa căn triệt tiêu và còn $${2*a}$.`,
      [a, 2*(a+b), 2*(a-b)]);
  }

  function shiftedChord(r, reverse = false) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 8);
    if (reverse) {
      return numeric('Suy bán kính từ hai dây có trung điểm trên cùng một bán kính',
        `Đường tròn tâm $O$ có hai dây $AB$ và $CD$ song song, nằm cùng một phía đối với đường thẳng qua $O$ song song với hai dây. Độ dài hai dây lần lượt là $${2*b*k}$ cm và $${2*a*k}$ cm. Khoảng cách giữa chúng bằng $${(b-a)*k}$ cm. Tính bán kính đường tròn theo xentimét.`,
        c*k,
        `Khoảng cách đến dây dài hơn gọi là $x$. Dây ngắn hơn ở xa tâm hơn, nên có khoảng cách $x+${(b-a)*k}$. Từ hai tam giác vuông, bình phương bán kính lần lượt là $x^2+${(b*k)**2}$ và $(x+${(b-a)*k})^2+${(a*k)**2}$. Cho bằng nhau và rút gọn, được $x=${a*k}$. Vậy bán kính bằng $\\sqrt{${(a*k)**2}+${(b*k)**2}}=${c*k}$ cm.`,
        [(a+b)*k, b*k, (b-a)*k]);
    }
    const arcGap = 2*(a+k);
    return numeric('Tìm phần cung lớn khi biết quan hệ số đo hai cung chắn bởi một dây',
      `Một dây chia đường tròn thành hai cung. Cung lớn hơn cung nhỏ $${arcGap}^\\circ$. Tính số đo cung lớn theo độ.`,
      180+a+k,
      `Hai cung có tổng $360^\\circ$ và hiệu $${arcGap}^\\circ$. Số đo cung lớn bằng $(360+${arcGap}):2=${180+a+k}^\\circ$.`,
      [180-a-k, arcGap, 180+(b-a)*k]);
  }

  function translatedLine(r) {
    const k = int(r, 3, 17), q = int(r, 1, k-1);
    return numeric('Phân loại các đường song song khi dịch qua hai phía của đường tròn',
      `Một đường tròn bán kính $${k}$ cm có tâm $O$ nằm trên đường thẳng $d$. Xét các đường thẳng khác $d$ song song với $d$ và cách $d$ một số nguyên xentimét từ $1$ đến $${k+q}$, kể cả hai đầu. Có bao nhiêu đường cắt đường tròn tại đúng hai điểm?`,
      2*(k-1),
      `Khoảng cách từ $O$ đến mỗi đường bằng khoảng cách giữa đường đó và $d$. Để cắt tại hai điểm, khoảng cách phải nhỏ hơn bán kính $${k}$. Các khoảng cách nguyên hợp lệ là $1$ đến $${k-1}$, mỗi khoảng cách có một đường ở mỗi phía của $d$. Tổng là $${2*(k-1)}$.`,
      [k-1, 2*k, 2*(k+q)]);
  }

  function workChange(r) {
    const x = int(r, 3, 10), slow = int(r, 3, 8), extra = int(r, 2, 5), faster = slow+extra;
    const amount = (x+2)*slow+x*faster;
    return numeric('Tìm số ngày ở hai giai đoạn có năng suất và thời lượng khác nhau',
      `Một tổ làm $${amount}$ sản phẩm trong hai giai đoạn. Giai đoạn đầu làm $${slow}$ sản phẩm mỗi ngày, giai đoạn sau làm $${faster}$ sản phẩm mỗi ngày. Giai đoạn đầu dài hơn giai đoạn sau đúng hai ngày. Hỏi cả hai giai đoạn kéo dài bao nhiêu ngày?`,
      2*x+2,
      `Nếu giai đoạn sau dài $t$ ngày, giai đoạn đầu dài $t+2$ ngày. Tổng sản phẩm cho phương trình $${slow}(t+2)+${faster}t=${amount}$. Rút gọn, được $${slow+faster}t=${(slow+faster)*x}$, nên $t=${x}$. Tổng thời gian là $2t+2=${2*x+2}$ ngày.`,
      [x, x+2, 2*x]);
  }

  function replacementDraw(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), c = int(r, 1, 5), n = a+b+c;
    const both = (a+b)*(a+b)-(a*a+b*b);
    const { n: numerator, d } = Q(both,n*n);
    return numeric('Đếm hai thứ tự khác màu khi phép thử có hoàn lại',
      `Hộp có $${a}$ bi đỏ, $${b}$ bi xanh, $${c}$ bi vàng cùng kích thước. Rút ngẫu nhiên một viên, ghi lại màu, trả viên bi vào hộp rồi rút ngẫu nhiên lần nữa. Xác suất hai lần rút được một đỏ và một xanh là phân số tối giản $m/n$. Tính $m+n$.`,
      numerator+d,
      `Hai lần rút có $${n}\\cdot${n}=${n*n}$ cặp viên bi đồng khả năng. Đỏ rồi xanh có $${a*b}$ cách, xanh rồi đỏ cũng có $${a*b}$ cách. Xác suất là $${f(2*a*b,n*n)}=${f(numerator,d)}$, nên $m+n=${numerator+d}$.`,
      [n*n, numerator+d+1, numerator]);
  }

  function equilateralCircles(r, reverse = false) {
    const k = int(r, 2, 24);
    if (reverse) {
      const side = 6*k;
      return numeric('So sánh hai bán kính theo cùng đường cao tam giác đều',
        `Một tam giác đều cạnh $${side}$ cm có đường tròn ngoại tiếp và đường tròn nội tiếp. Tổng bình phương hai bán kính bằng bao nhiêu cm²?`,
        15*k*k,
        `Trong tam giác đều, hai tâm trùng trọng tâm. Đường cao dài $${3*k}\\sqrt3$ cm. Bán kính ngoại tiếp bằng $2/3$ đường cao, tức $${2*k}\\sqrt3$ cm. Bán kính nội tiếp bằng $1/3$ đường cao, tức $${k}\\sqrt3$ cm. Tổng bình phương là $${12*k*k}+${3*k*k}=${15*k*k}$ cm².`,
        [9*k*k, 12*k*k, 27*k*k]);
    }
    return numeric('Suy bán kính ngoại tiếp tam giác đều từ khoảng cách đến một cạnh',
      `Đường tròn nội tiếp của một tam giác đều có bán kính $${k}$ cm. Đường tròn ngoại tiếp cùng tam giác có bán kính bao nhiêu xentimét?`,
      2*k,
      `Hai tâm cùng là trọng tâm. Khoảng cách từ trọng tâm đến cạnh là $1/3$ đường cao, còn đến đỉnh là $2/3$. Bán kính ngoại tiếp gấp đôi bán kính nội tiếp, nên bằng $${2*k}$ cm.`,
      [k, 3*k, 4*k]);
  }

  function planningReview(r) {
    const count = int(r, 3, 9), basic = int(r, 4, 8), add = int(r, 2, 6), hard = int(r, 1, count-1);
    const check = int(r, 2, 5), total = basic*count+add*hard+check;
    return numeric('Dùng tổng thời gian để suy số bài trong từng phần ôn thi',
      `Một học sinh làm $${count}$ bài ôn thi vào lớp 10, gồm bài ngắn và bài dài. Mỗi bài ngắn làm trong $${basic}$ phút, bài dài trong $${basic+add}$ phút. Làm xong, bạn dùng thêm $${check}$ phút để soát bài. Cả buổi kéo dài $${total}$ phút. Bạn đã làm bao nhiêu bài dài?`,
      hard,
      `Nếu tất cả là bài ngắn, thời gian làm là $${basic*count}$ phút. Bỏ thời gian soát, thực tế làm $${total-check}$ phút. Phần chênh $${add*hard}$ phút do các bài dài, mỗi bài hơn $${add}$ phút, nên có $${hard}$ bài dài.`,
      [count-hard, count, add*hard]);
  }

  function reciprocalRoots(r) {
    const a = int(r, 2, 8), b = a+int(r, 1, 7), sum = a+b, product = a*b;
    return numeric('Tính tổng bình phương nghịch đảo bằng hệ thức Viète',
      `Phương trình $x^2-${sum}x+${product}=0$ có hai nghiệm $x_1,x_2$. Tính $${product*product}\\bigl(1/x_1^2+1/x_2^2\\bigr)$.`,
      a*a+b*b,
      `Theo Viète, $x_1+x_2=${sum}$ và $x_1x_2=${product}$, nên cả hai nghiệm khác $0$. Quy đồng tổng hai nghịch đảo bình phương rồi nhân với $${product*product}$, còn $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=${sum}^2-2\\cdot${product}=${a*a+b*b}$.`,
      [sum*sum, product, a*a-b*b]);
  }

  function rectangleFromChanges(r) {
    const w = int(r, 4, 11), l = w+int(r, 4, 9), k = int(r, 1, 3);
    const change = (l-k)*(w+k)-l*w;
    return numeric('Khôi phục diện tích ban đầu từ chu vi và phần diện tích tăng',
      `Một hình chữ nhật có chu vi $${2*(l+w)}$ m. Khi tăng chiều rộng thêm $${k}$ m và giảm chiều dài đi $${k}$ m, diện tích tăng $${change}$ m². Tính diện tích ban đầu.`,
      l*w,
      `Gọi chiều dài, chiều rộng ban đầu là $L,W$. Ta có $L+W=${l+w}$. Hiệu diện tích là $(L-${k})(W+${k})-LW=${k}(L-W)-${k*k}$. Do đó $L-W=${l-w}$. Từ tổng và hiệu, suy ra $L=${l}$ và $W=${w}$, nên diện tích bằng $${l*w}$ m².`,
      [(l-k)*(w+k), (l+w)*k, l*w+change+k]);
  }

  function segmentOnParabola(r) {
    const a = int(r, 2, 6), x = int(r, 2, 8), y = x+int(r, 1, 5), b = a*(x+y);
    return numeric('Suy độ chênh tung độ của đường thẳng và parabol ở trung điểm hai giao điểm',
      `Đường thẳng $d:y=${b}x-${a*x*y}$ cắt parabol $y=${a}x^2$ tại hai điểm. Tại hoành độ nằm chính giữa hai hoành độ giao điểm, tung độ trên $d$ lớn hơn tung độ trên parabol bao nhiêu?`,
      a*(y-x)**2/4,
      `Lấy tung độ trên parabol trừ tung độ trên đường thẳng, được $${a}(x-${x})(x-${y})$. Hai giao điểm có hoành độ $${x}$ và $${y}$. Ở trung điểm, hai hiệu trong tích lần lượt là $${f(y-x,2)}$ và $${f(x-y,2)}$. Đổi dấu để lấy đường thẳng trừ parabol, được $${f(a*(y-x)**2,4)}$.`,
      [a*(y-x)**2/2, a*(y-x), (y-x)**2/4]);
  }

  function tangentQuadrilateral(r, reverse = false) {
    const p = int(r, 3, 9), q = int(r, 3, 8), k = int(r, 2, 6);
    if (reverse) {
      return numeric('Suy tổng chu vi từ các đoạn tiếp tuyến xuất phát cùng đỉnh',
        `Một đường tròn nằm trong tứ giác lồi $ABCD$ và tiếp xúc cả bốn cạnh. Biết $AB=${p*k}$ cm, $CD=${q*k}$ cm. Tính chu vi tứ giác.`,
        2*(p+q)*k,
        `Từ mỗi đỉnh, hai đoạn tiếp tuyến đến hai điểm tiếp xúc có độ dài bằng nhau. Do đó, trong hai tổng $AB+CD$ và $BC+DA$, mỗi đỉnh đóng góp một đoạn cùng độ dài. Hai tổng bằng nhau, nên chu vi bằng $2(AB+CD)=${2*(p+q)*k}$ cm.`,
        [(p+q)*k, (2*p+q)*k, 2*(p+q)]);
    }
    const angle = 7*p+q;
    return numeric('Tìm góc giữa tiếp tuyến và bán kính của tam giác chứa tâm',
      `Từ điểm $M$ ngoài đường tròn tâm $O$, kẻ tiếp tuyến $MP$ tại $P$. Biết góc $MOP$ bằng $${angle}^\\circ$. Tính số đo góc $OMP$.`,
      90-angle,
      `Bán kính $OP$ vuông góc với tiếp tuyến $MP$. Hai góc nhọn của tam giác $OMP$ có tổng $90^\\circ$, nên góc $OMP$ bằng $${90-angle}^\\circ$.`,
      [angle, 180-angle, 2*(90-angle)]);
  }

  function fencedRectangle(r) {
    const q = int(r, 3, 9), k = int(r, 2, 2*q-1), L = 4*q, gap = 2*k;
    const min = 2*q-k, max = 2*q+k;
    const maxArea = (L*L-gap*gap)/4;
    return numeric('Tìm cạnh còn thiếu từ chu vi và điều kiện diện tích',
      `Một mảnh vườn hình chữ nhật có chu vi $${2*L}$ m và diện tích $${maxArea}$ m². Chiều dài hơn chiều rộng bao nhiêu mét?`,
      gap,
      `Gọi hai cạnh là $x,y$. Ta có $x+y=${L}$ và $xy=${maxArea}$. Do $(x-y)^2=(x+y)^2-4xy$, bình phương chênh lệch bằng $${L*L}-4\\cdot${maxArea}=${gap*gap}$. Chênh lệch dương là $${gap}$ m.`,
      [min, max, L-gap]);
  }

  return {
    'g9/simultaneous-equation-problems': { VDC: mixConcentrations },
    'g9/equations-reducible-to-linear': { VDC: rationalLinear },
    'g9/simplifying-root-expressions': { VDC: pairedRadicals },
    'g9/arcs-and-chords': { VD: shiftedChord, VDC: (r) => shiftedChord(r, true) },
    'g9/line-circle-positions': { VDC: translatedLine },
    'g9/g9-equation-word-problems': { VDC: workChange },
    'g9/event-probability-experiments': { VDC: replacementDraw },
    'g9/circumcircle-incircle': { VD: equilateralCircles, VDC: (r) => equilateralCircles(r, true) },
    'g9/entrance-exam-overview': { VDC: planningReview },
    'g9/review-quadratic-vieta': { VDC: reciprocalRoots },
    'g9/review-word-problems-equations': { VDC: rectangleFromChanges },
    'g9/review-parabola-line': { VDC: segmentOnParabola },
    'g9/review-circle-geometry': { VD: tangentQuadrilateral, VDC: (r) => tangentQuadrilateral(r, true) },
    'g9/practice-paper-grade10-2': { VDC: fencedRectangle }
  };
};

