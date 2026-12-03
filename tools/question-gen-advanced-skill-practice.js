'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function counterexampleCount(r) {
    const a = int(r, 2, 6), b = int(r, 2, 5), k = int(r, 3, 9), end = a * b * k + int(r, 1, a * b - 1);
    const onLeft = Math.floor(end / a), common = Math.floor(end / (a * b));
    return numeric('Tìm số trường hợp làm mệnh đề kéo theo sai',
      `Xét mệnh đề “Với mọi số nguyên $x$ từ $1$ đến $${end}$, nếu $x$ chia hết cho $${a}$ thì $x$ chia hết cho $${a * b}$”. Có bao nhiêu giá trị của $x$ bác bỏ mệnh đề này?`,
      onLeft - common,
      `Để bác bỏ mệnh đề, cần một giá trị thỏa giả thiết và làm kết luận sai. Trong phạm vi đã cho có $${onLeft}$ bội của $${a}$. Trong đó $${common}$ số là bội của $${a*b}$ và thỏa kết luận. Còn $${onLeft}-${common}=${onLeft-common}$ phản ví dụ.`,
      [onLeft, common, onLeft + common]);
  }

  function zeroDotProduct(r) {
    const a = int(r, 2, 9), b = int(r, 2, 9), p = int(r, 3, 12);
    const c = a + b, answer = b * p;
    return numeric('Tìm hệ số của một vectơ để hai tổ hợp vectơ vuông góc',
      `Cho hai vectơ $\\vec u,\\vec v$ vuông góc và có độ dài lần lượt là $${a}$, $${c}$. Hai vectơ $\\vec u+${a*p}\\vec v$ và $m\\vec u-${a*b}\\vec v$ vuông góc. Tính $${f('m',c*c)}$.`,
      answer,
      `Do $\\vec u\\cdot\\vec v=0$, tích vô hướng của hai tổ hợp bằng $${a*a}m-${a*a*b*p}\\cdot${c*c}$. Đặt bằng $0$ rồi chia cho $${a*a}\\cdot${c*c}$, suy ra $${f('m',c*c)}=${answer}$.`,
      [b, p, a*b*p]);
  }

  function oppositeDistances(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 7), x = int(r, 1, 6), y = int(r, 1, 7);
    return numeric('Dùng hai điểm cùng phía với đường thẳng để tính hiệu khoảng cách',
      `Cho đường thẳng $d$ có phương trình $${a}(x-${x})+${b}(y-${y})=0$. Hai điểm $P,Q$ có cùng tung độ $${y}$ và hoành độ lần lượt là $${x+c}$, $${x+c*(k+1)}$. Khoảng cách từ $Q$ đến $d$ lớn hơn khoảng cách từ $P$ đến $d$ bao nhiêu?`,
      a*k,
      `Mẫu của công thức khoảng cách là $\\sqrt{${a}^2+${b}^2}=${c}$. Hai tử số là $${a*c}$ và $${a*c*(k+1)}$. Khoảng cách lần lượt là $${a}$ và $${a*(k+1)}$, nên hiệu bằng $${a*k}$.`,
      [a*(k+1), b*k, c*k]);
  }

  function sectionAngle(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 8);
    return numeric('Tìm góc giữa hai mặt phẳng từ thiết diện vuông góc giao tuyến',
      `Cho hình chóp $S.ABCD$ có đáy là hình vuông, $SA\\perp(ABCD)$, $SA=${a*k}$ cm và $AB=${b*k}$ cm. Gọi $\\alpha$ là góc giữa hai mặt phẳng $(SBC)$ và $(ABCD)$. Tính $${c}\\sin\\alpha$.`,
      a,
      `Vì $BC\\perp AB$ và $BC\\perp SA$, suy ra $BC\\perp(SAB)$ nên $BC\\perp SB$. Giao tuyến hai mặt phẳng là $BC$, vậy góc giữa hai mặt phẳng là $\\widehat{SBA}$. Tam giác $SAB$ vuông tại $A$ có $SB=${c*k}$ cm. Do đó $\\sin\\alpha=SA/SB=${f(a,c)}$, suy ra kết quả $${a}$.`,
      [b,c,a*k]);
  }

  function tangentDouble(r) {
    const p = int(r, 2, 8), q = p + int(r, 2, 7), k = int(r, 2, 6);
    return numeric('Kết hợp công thức góc gấp đôi với tỉ số tang',
      `Cho góc nhọn $x$ thỏa $\\tan x=${f(p,q)}$. Tính $${k*(p*p+q*q)}\\sin 2x$.`,
      2*k*p*q,
      `Viết $\\sin 2x=\\dfrac{2\\sin x\\cos x}{\\sin^2x+\\cos^2x}$. Chia cả tử và mẫu cho $\\cos^2x$, được $\\sin 2x=\\dfrac{2\\tan x}{1+\\tan^2x}=${f(2*p*q,p*p+q*q)}$. Nhân với $${k*(p*p+q*q)}$, được $${2*k*p*q}$.`,
      [k*p*q, k*(q*q-p*p), 2*p*q]);
  }

  function fractionalExponent(r) {
    const a = int(r, 2, 6), p = int(r, 1, 5), q = int(r, 1, 5);
    return numeric('Quy đổi các lũy thừa hữu tỉ về cùng cơ số',
      `Đặt $x=${a}^6$. Tính $x^{${f(p,3)}}\\cdot x^{-${f(q,2)}}$ viết dưới dạng $${a}^m$. Tìm $m$.`,
      2*p-3*q,
      `Dùng $(a^s)^t=a^{st}$, ta có $x^{${f(p,3)}}=${a}^{${2*p}}$ và $x^{-${f(q,2)}}=${a}^{-${3*q}}$. Cộng số mũ khi nhân, được $m=${2*p}-${3*q}=${2*p-3*q}$.`,
      [2*p+3*q,p-q,3*p-2*q]);
  }

  function limitAtInfinity(r) {
    const a = int(r, 2, 9), b = int(r, 1, 8), m = int(r, 2, 6), p = int(r, 2, 7);
    return numeric('Rút gọn hiệu hai căn thức trong giới hạn của dãy',
      `Cho dãy $u_n=\\sqrt{${a*a}n^2+${2*a*m}n+${b}}-${a}n$. Tính $${p}\\displaystyle\\lim_{n\\to\\infty}u_n$.`,
      p*m,
      `Nhân với liên hợp, ta có $u_n=\\dfrac{${2*a*m}n+${b}}{\\sqrt{${a*a}n^2+${2*a*m}n+${b}}+${a}n}$. Chia tử và mẫu cho $n>0$, giới hạn bằng $${2*a*m}:${2*a}=${m}$. Nhân với $${p}$, được $${p*m}$.`,
      [m, 2*p*m, a*p*m]);
  }

  function constrainedOptimum(r) {
    const x = int(r, 4, 11), gap = int(r, 2, 7), a = int(r, 2, 5), b = int(r, 3, 9);
    return numeric('Tìm giá trị lớn nhất trên một đoạn không chứa nghiệm đạo hàm',
      `Tìm giá trị lớn nhất của $f(x)=${b}-${a}(x-${x})^2$ trên đoạn $[${x+gap};${x+gap+3}]$.`,
      b - a*gap*gap,
      `Trên đoạn, $x-${x}$ dương và tăng, nên bình phương tăng. Do đó $f(x)$ giảm và đạt giá trị lớn nhất ở đầu trái $x=${x+gap}$. Giá trị là $${b}-${a}\\cdot${gap}^2=${b-a*gap*gap}$.`,
      [b,b-a*(gap+3)**2,b-a*gap]);
  }

  function initialCondition(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), c = int(r, 2, 13), k = int(r, 2, 6);
    return numeric('Dùng điều kiện ban đầu để tìm hằng số của nguyên hàm',
      `Cho $F'(x)=${3*a}x^2-${2*b}x$ và $F(${k})=${c}$. Tìm $F(0)$.`,
      c - a*k**3 + b*k*k,
      `Lấy nguyên hàm, $F(x)=${a}x^3-${b}x^2+C$. Điều kiện cho $${a*k**3}-${b*k*k}+C=${c}$, suy ra $C=${c-a*k**3+b*k*k}$. Vì $F(0)=C$, đó là giá trị cần tìm.`,
      [c+c-a*k**3+b*k*k,c+a*k**3-b*k*k,c-a*k**3-b*k*k]);
  }

  function positiveDifference(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), k = int(r, 2, 5);
    const left = a-k*b, right = a+b;
    const tripleArea = b**3*(1+k**3);
    return numeric('Tách miền theo giao điểm để tính diện tích hai phần',
      `Đồ thị $y=(x-${a})|x-${a}|$ và trục hoành giới hạn hai phần hình phẳng trong đoạn $[${left};${right}]$. Gọi tổng diện tích hai phần là $S$. Tính $3S$.`,
      tripleArea,
      `Đồ thị đổi dấu tại $x=${a}$ nên tính diện tích bằng cách lấy trị tuyệt đối của hàm, tức $(x-${a})^2$. Hai khoảng có bề rộng lần lượt $${k*b}$ và $${b}$. Tích phân trên hai khoảng cho $S=\\dfrac{${k*b}^3+${b}^3}{3}$. Vậy $3S=${tripleArea}$.`,
      [b**3*(k**3-1), b**3*k**3, (b+k*b)**3]);
  }

  function triangularSection(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 8), p = int(r, 2, 7), q = int(r, 3, 8);
    const h = a*k, distance = b*k, volume = p*q*distance*h;
    return numeric('Kết hợp định lí Pythagore với thể tích để tìm diện tích đáy',
      `Hình chóp $S.ABCD$ có $SA$ vuông góc với đáy. Biết $AB=${distance}$ cm, $SB=${c*k}$ cm và thể tích hình chóp là $${volume}$ cm³. Tính diện tích đáy theo cm².`,
      3*p*q*distance,
      `Tam giác $SAB$ vuông tại $A$, nên chiều cao $SA=\\sqrt{${(c*k)**2}-${distance**2}}=${h}$ cm. Dùng công thức $V=\\dfrac13 S_{\\text{đáy}}h$, ta được $S_{\\text{đáy}}=3\\cdot${volume}:${h}=${3*p*q*distance}$ cm².`,
      [p*q*distance,3*p*q*h,volume]);
  }

  return {
    'g10/statements': { VDC: counterexampleCount },
    'g10/dot-product': { VDC: zeroDotProduct },
    'g10/lines-angles-distances': { VD: oppositeDistances },
    'g11/perpendicular-planes': { VD: sectionAngle },
    'g11/trig-formulas': { VD: tangentDouble },
    'g11/real-exponents': { VD: fractionalExponent },
    'g11/sequence-limits': { VD: limitAtInfinity },
    'g12/max-min-values': { VD: constrainedOptimum },
    'g12/antiderivatives': { VD: initialCondition },
    'g12/integral-applications': { VDC: positiveDifference },
    'g12/review-space-geometry': { VDC: triangularSection }
  };
};
