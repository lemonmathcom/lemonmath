'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function samePerimeter(r) {
    const edge = int(r, 3, 20);
    return numeric('Đổi số cạnh khi uốn dây từ hình lục giác đều thành hình vuông',
      `Một sợi dây uốn vừa thành hình lục giác đều cạnh $${2*edge}$ cm. Duỗi thẳng rồi dùng hết sợi dây để uốn thành một hình vuông. Cạnh hình vuông dài hơn cạnh lục giác bao nhiêu xentimét?`,
      edge,
      `Dây dài $6\\cdot${2*edge}=${12*edge}$ cm. Uốn thành hình vuông thì mỗi cạnh dài $${12*edge}:4=${3*edge}$ cm. Chênh lệch là $${3*edge}-${2*edge}=${edge}$ cm.`,
      [3*edge, 2*edge, 4*edge]);
  }

  function raysFromPoint(r) {
    const n = int(r, 4, 19);
    return numeric('Phân biệt các đường thẳng nối một điểm ngoài đường thẳng với các điểm thẳng hàng',
      `Có $${n}$ điểm phân biệt trên đường thẳng $d$ và một điểm $P$ ngoài $d$. Xét tất cả đường thẳng đi qua ít nhất hai trong các điểm đã cho. Có bao nhiêu đường thẳng phân biệt?`,
      n+1,
      `Nối hai điểm trên $d$ chỉ thu lại chính $d$. Qua $P$ và từng điểm trên $d$ có $${n}$ đường khác nhau. Nếu hai trong các đường này trùng nhau thì chúng chứa hai điểm của $d$, phải là $d$, trái với $P$ ở ngoài $d$. Tổng cộng $${n}+1=${n+1}$ đường.`,
      [n, 2*n, n-1]);
  }

  function integerFactor(r) {
    const p = int(r, 3, 12), q = int(r, 2, 9), k = int(r, 2, 9);
    return numeric('Dùng tính chất phân phối để tính một hiệu hai tích nguyên',
      `Tính $(-${p})\\cdot${q}-(-${p})\\cdot${q+k}$.`,
      p*k,
      `Đặt thừa số chung $-${p}$, biểu thức thành $(-${p})(${q}-${q+k})=(-${p})(-${k})$. Tích hai số âm là số dương $${p*k}$.`,
      [-p*k, p*q, p*(2*q+k)]);
  }

  function fractionFees(r) {
    const a = int(r, 2, 4), d = int(r, 2*a+1, 14), b = a + int(r, 1, d-2*a), k = int(r, 3, 9);
    return numeric('Tính chênh lệch của hai khoản cùng tính theo một tổng',
      `Một nhóm dành $${f(a,d)}$ ngân sách để mua giấy và $${f(b,d)}$ ngân sách để mua bút. Ngân sách là $${d*k}$ nghìn đồng. Tiền mua bút nhiều hơn tiền mua giấy bao nhiêu nghìn đồng?`,
      (b-a)*k,
      `Hiệu hai phần ngân sách là $${f(b,d)}-${f(a,d)}=${f(b-a,d)}$. Nhân với $${d*k}$ nghìn đồng, được $${(b-a)*k}$ nghìn đồng.`,
      [a*k, b*k, (a+b)*k]);
  }

  function sharedSide(r) {
    const a = int(r, 6, 16), b = int(r, 4, 11);
    return numeric('Dùng hai cạnh và góc xen giữa để suy ra hai đoạn bằng nhau',
      `Hai tam giác $ABC$ và $ADC$ nằm ở hai phía của cạnh chung $AC$. Biết $AB=AD$, góc $BAC$ bằng góc $DAC$ và chu vi tam giác $ABC$ là $${2*a+b}$ cm. Biết $AB=${a}$ cm và $AC=${a}$ cm. Tính $CD$ theo xentimét.`,
      b,
      `Hai tam giác có $AC$ chung, $AB=AD$ và hai góc xen giữa bằng nhau, nên bằng nhau theo cạnh–góc–cạnh. Do đó $CD=BC$. Trừ $AB$ và $AC$ khỏi chu vi $ABC$, được $BC=${2*a+b}-${a}-${a}=${b}$ cm.`,
      [a, a+b, 2*a+b]);
  }

  function rightAngleCongruence(r) {
    const ab = int(r, 4, 12), ac = int(r, 5, 17);
    return numeric('Dùng cạnh góc vuông và góc nhọn để suy ra cạnh tương ứng',
      `Tam giác $ABC$ vuông tại $A$ và tam giác $DEF$ vuông tại $D$. Biết $AB=DE=${ab}$ cm, $\\widehat{ABC}=\\widehat{DEF}$ và $AC=${ac}$ cm. Tính $DE+DF$ theo xentimét.`,
      ab+ac,
      `Hai tam giác vuông có cạnh góc vuông $AB=DE$ và góc nhọn kề hai cạnh này bằng nhau, nên chúng bằng nhau. Suy ra hai cạnh tương ứng $AC=DF=${ac}$ cm. Vậy $DE+DF=${ab}+${ac}=${ab+ac}$ cm.`,
      [ac, 2*ab, 2*ac+ab]);
  }

  function exteriorQuadrilateral(r) {
    const a = int(r, 60, 84), b = int(r, 80, 104), c = int(r, 95, 116);
    const answer = a+b+c-180;
    return numeric('Tìm góc ngoài của tứ giác từ ba góc trong còn lại',
      `Tứ giác lồi $ABCD$ có ba góc tại $A,B,C$ lần lượt là $${a}^\\circ$, $${b}^\\circ$ và $${c}^\\circ$. Kéo dài $CD$ qua $D$ đến $E$. Tính $\\widehat{ADE}$ theo độ.`,
      answer,
      `Tổng bốn góc trong bằng $360^\\circ$, nên góc $ADC$ bằng $${360-a-b-c}^\\circ$. Hai tia $DE$ và $DC$ đối nhau, nên $ADE$ kề bù với $ADC$. Do đó $\\widehat{ADE}=180^\\circ-${360-a-b-c}^\\circ=${answer}^\\circ$.`,
      [360-a-b-c, a+b+c, 180-a]);
  }

  function productConstant(r) {
    const a = int(r, 2, 7), b = int(r, 2, 9), c = int(r, 2, 8), m = int(r, 2, 6);
    const answer = a*m+b*c;
    return numeric('Tìm hệ số bậc nhất trong tích sau khi đổi một hằng số',
      `Khai triển $P(x)=(${a}x+${c})(${b}x+${m})$. Hệ số của $x$ trong đa thức thu gọn là bao nhiêu?`,
      answer,
      `Hai tích cho hạng tử bậc nhất là $(${a}x)\\cdot${m}$ và $${c}\\cdot(${b}x)$. Cộng hệ số, được $${a}\\cdot${m}+${c}\\cdot${b}=${answer}$.`,
      [c*m, b*c, a*m]);
  }

  function factorAndEvaluate(r) {
    const a=int(r,3,9), b=int(r,2,7), x=int(r,1,a-1);
    return numeric('Rút gọn phân thức trước khi thay một giá trị hợp lệ',
      `Cho $P(x)=\\dfrac{${b}x-${a*b}}{(x-${a})(x+${b})}$. Tính tích $(${x+b})P(${x})$.`,
      b,
      `Tại $x=${x}$, hai nhân tử ở mẫu đều khác $0$. Tách tử thành $${b}(x-${a})$ rồi rút gọn, được $P(x)=${f(b,'x+'+b)}$ với các giá trị hợp lệ. Vậy $${x+b}P(${x})=${x+b}\\cdot${f(b,x+b)}=${b}$.`,
      [x+b, a+b, b*x]);
  }

  function vietaDifference(r) {
    const a=int(r,2,9), b=a+int(r,2,8);
    const sum = a+b, product = a*b;
    return numeric('Dùng tổng và tích hai nghiệm để tính khoảng cách giữa chúng',
      `Phương trình $x^2-${sum}x+${product}=0$ có hai nghiệm phân biệt $x_1,x_2$. Dùng hệ thức Viète để tính $|x_1-x_2|$.`,
      b-a,
      `Theo Viète, $x_1+x_2=${sum}$ và $x_1x_2=${product}$. Vì $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2$, bình phương hiệu là $${sum}^2-4\\cdot${product}=${(b-a)**2}$. Lấy căn bậc hai số học được $${b-a}$.`,
      [sum, (b-a)**2, product]);
  }

  function missingGroupShare(r) {
    const a=int(r,3,8), b=int(r,4,10), c=int(r,2,7);
    const total=(a+b)*c, { n, d } = Q(b,a+b);
    return numeric('Khôi phục tần số còn thiếu từ tần số tương đối của nhóm kia',
      `Một mẫu có $${total}$ số liệu thuộc đúng một trong hai nhóm A và B. Tần số tương đối của nhóm B là $${f(n,d)}$. Nhóm A có bao nhiêu số liệu?`,
      a*c,
      `Tần số tương đối của A bằng $1-${f(n,d)}=${f(d-n,d)}$. Nhân tỉ lệ này với cỡ mẫu $${total}$, ta được $${a*c}$ số liệu.`,
      [b*c, (a+b)*c, a+b]);
  }

  function twoRootDistances(r) {
    const a=int(r,3,10), b=a+int(r,3,8), k=int(r,1,a-1);
    const answer=(a-k)*(b+k);
    return numeric('Tìm tích hai nghiệm của phương trình chứa căn qua khoảng cách trên trục số',
      `Phương trình $\\sqrt{(x-${a})^2}+\\sqrt{(x-${b})^2}=${b-a+2*k}$ có hai nghiệm thực. Tính tích hai nghiệm.`,
      answer,
      `Vế trái là tổng khoảng cách từ $x$ đến $${a}$ và $${b}$. Khi $x$ nằm giữa hai mốc, tổng bằng $${b-a}$, nhỏ hơn yêu cầu. Nếu $x$ ở ngoài, tổng bằng $${b-a}$ cộng hai lần khoảng cách đến mốc gần nhất. Do đó hai nghiệm ở ngoài đoạn và cách mốc gần nhất đúng $${k}$ đơn vị. Hai nghiệm là $${a-k}$ và $${b+k}$, tích bằng $${answer}$.`,
      [a*b, (a+k)*(b-k), a+b]);
  }

  return {
    'g6/triangles-squares-hexagons': { VD: samePerimeter },
    'g6/points-and-lines': { VD: raysFromPoint },
    'g6/multiplying-integers': { VD: integerFactor },
    'g7/rational-number-operations': { VD: fractionFees },
    'g7/congruence-sas-asa': { VD: sharedSide },
    'g7/right-triangle-congruence': { VD: rightAngleCongruence },
    'g8/quadrilaterals': { VD: exteriorQuadrilateral },
    'g8/g8-multiplying-polynomials': { VD: productConstant },
    'g8/intro-algebraic-fractions': { VD: factorAndEvaluate },
    'g9/vietes-theorem': { VD: vietaDifference },
    'g9/relative-frequency-tables': { VD: missingGroupShare },
    'g9/practice-paper-grade10-1': { VDC: twoRootDistances }
  };
};

