'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function recoverVectorNorm(r) {
    const a = 5*int(r, 1, 3), b = int(r, 3, 10), t = pick(r, [-4,-3,-2,1,2,3,4]);
    const dot = a*b*t/5;
    const known = 4*a*a+b*b-4*dot;
    const wanted = a*a+4*b*b+4*dot;
    return numeric('Khôi phục tích vô hướng từ một độ dài rồi tính một độ dài khác',
      `Hai vectơ $\\vec u,\\vec v$ có độ dài lần lượt $${a}$ và $${b}$. Biết $|2\\vec u-\\vec v|^2=${known}$. Tính $|\\vec u+2\\vec v|^2$.`,
      wanted,
      `Khai triển độ dài bình phương theo tích vô hướng, ta có $${known}=4\\cdot${a}^2+${b}^2-4(\\vec u\\cdot\\vec v)$. Vậy $\\vec u\\cdot\\vec v=${dot}$. Thay vào $|\\vec u+2\\vec v|^2=${a}^2+4\\cdot${b}^2+4(\\vec u\\cdot\\vec v)$, được $${wanted}$.`,
      [a*a+4*b*b, a*a+4*b*b-4*dot, known]);
  }

  function selectSameNumber(r) {
    const a = int(r, 3, 10), extra = int(r, 2, 6), b = a+extra, missing = int(r, 1, a-1);
    const total = (a-1)*b, wins = a-1;
    const { n, d } = Q(wins,total);
    return numeric('Đếm các kết quả trùng số từ hai bộ thẻ đã bỏ một thẻ',
      `Hộp thứ nhất có các thẻ đánh số từ $1$ đến $${a}$, trừ thẻ số $${missing}$. Hộp thứ hai có các thẻ từ $1$ đến $${b}$. Mỗi hộp có một thẻ cho mỗi số đã nêu. Rút ngẫu nhiên một thẻ từ mỗi hộp, độc lập. Xác suất hai thẻ mang cùng số là phân số tối giản $u/v$. Tính $u+v$.`,
      n+d,
      `Có $${a-1}\\cdot${b}=${total}$ cặp đồng khả năng. Mỗi thẻ ở hộp thứ nhất có đúng một thẻ cùng số ở hộp thứ hai, nên có $${wins}$ cặp thuận lợi. Xác suất là $${f(wins,total)}=${f(n,d)}$, nên $u+v=${n+d}$.`,
      [a+b, total+1, a+1]);
  }

  function combinedRadicalPowers(r) {
    const p = int(r, 2, 8), q = int(r, 2, 9), b = int(r, 2, 6);
    return numeric('Chuyển hai căn khác bậc về lũy thừa để tìm số mũ',
      `Biết $\\sqrt[3]{${b}^{${p}}}\\cdot\\sqrt{${b}^{${q}}}=${b}^{m/6}$. Tính $m$.`,
      2*p+3*q,
      `Căn bậc ba cho số mũ $${f(p,3)}$ và căn bậc hai cho số mũ $${f(q,2)}$. Khi nhân hai lũy thừa cùng cơ số, cộng số mũ thành $${f(p,3)}+${f(q,2)}=${f(2*p+3*q,6)}$. Do đó $m=${2*p+3*q}$.`,
      [p+q, 3*p+2*q, 6*(p+q)]);
  }

  function sineDifference(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k=int(r,2,7);
    return numeric('Dùng công thức sin hiệu cho hai góc nhọn',
      `Hai góc nhọn $u,v$ thỏa $\\sin u=${f(b,c)}$ và $\\sin v=${f(a,c)}$. Tính $${k*c*c}\\sin(u-v)$.`,
      k*(b*b-a*a),
      `Do hai góc nhọn, $\\cos u=${f(a,c)}$, $\\cos v=${f(b,c)}$. Công thức sin hiệu cho $\\sin(u-v)=\\sin u\\cos v-\\cos u\\sin v=${f(b*b-a*a,c*c)}$. Nhân với $${k*c*c}$, được $${k*(b*b-a*a)}$.`,
      [k*(a*a+b*b), k*(a*a-b*b), k*a*b]);
  }

  function dividedSequence(r) {
    const a=int(r,2,7), b=int(r,2,8), c=int(r,2,7), d=int(r,2,6);
    return numeric('Dùng giới hạn của các số hạng chứa nghịch đảo của chỉ số',
      `Cho $u_n=\\dfrac{${a}n^2+${b}n+${c}}{${d}n^2+n+${a}}$. Tính $${d}\\displaystyle\\lim_{n\\to\\infty}u_n$.`,
      a,
      `Chia cả tử và mẫu cho $n^2$. Khi $n$ tăng vô hạn, các hạng tử chứa $1/n$ và $1/n^2$ đều tiến đến $0$. Giới hạn bằng $${f(a,d)}$, nên kết quả sau khi nhân với $${d}$ là $${a}$.`,
      [b, d, a*d]);
  }

  function reciprocalAntiderivative(r) {
    const k=int(r,2,10), initial=int(r,3,16), a=int(r,2,7);
    const second=initial+7*a+2*k;
    const fourth=initial+63*a+3*k;
    return numeric('Khôi phục hệ số của nguyên hàm có hạng tử nghịch đảo từ hai giá trị',
      `Cho $F'(x)=${3*a}x^2+m/x^2$ trên khoảng $x>0$, với $F(1)=${initial}$ và $F(2)=${second}$. Tính $F(4)$.`,
      fourth,
      `Nguyên hàm có dạng $F(x)=${a}x^3-m/x+C$. Hiệu $F(2)-F(1)=7\\cdot${a}+m/2=${second-initial}$, suy ra $m=${4*k}$. Hiệu $F(4)-F(1)=63\\cdot${a}+3m/4=${63*a+3*k}$. Cộng $F(1)$ để được $F(4)=${fourth}$.`,
      [second+7*a+2*k, initial+63*a+4*k, initial+63*a-3*k]);
  }

  function rotatingTrapezoid(r) {
    const k=int(r,2,7), t=int(r,2,8), gap=int(r,2,9);
    const h=k*t+gap;
    return numeric('Tính thể tích khi quay quanh trục và phải trừ phần rỗng ở giữa',
      `Hình phẳng giới hạn bởi $y=${h}+${k}x$, $y=${h}-${k}x$, $x=0$ và $x=${t}$ quay quanh trục $Ox$. Thể tích khối tròn xoay có dạng $m\\pi$. Tìm $m$.`,
      2*h*k*t*t,
      `Trên đoạn $[0;${t}]$, cả hai đường đều nằm trên trục hoành. Mỗi thiết diện vuông góc với trục quay là một vành tròn, có hệ số diện tích sau khi chia cho $\\pi$ bằng $(${h}+${k}x)^2-(${h}-${k}x)^2=${4*h*k}x$. Lấy tích phân từ $0$ đến $${t}$, được $m=${2*h*k*t*t}$.`,
      [4*h*k*t, h*k*t*t, 2*k*k*t*t]);
  }

  function skewEdgesDistance(r) {
    const a=int(r,2,8), b=int(r,2,7), extra=int(r,1,6), d=a+b+extra;
    const answer=d*d-a*a-b*b;
    return numeric('Dùng trung điểm để xác định đoạn vuông góc chung của hai cạnh đối',
      `Cho tứ diện $ABCD$ có $AB=${2*a}$ cm, $CD=${2*b}$ cm và $AC=AD=BC=BD=${d}$ cm. Tính bình phương khoảng cách giữa hai đường thẳng $AB$ và $CD$ theo cm².`,
      answer,
      `Gọi $M,N$ lần lượt là trung điểm $AB,CD$. Các tam giác $ACD,BCD$ bằng nhau và cân, nên $AN=BN$. Hai tam giác $ABC,ABD$ cũng bằng nhau và cân, nên $CM=DM$. Do đó $MN$ vuông góc cả $AB$ lẫn $CD$, là đoạn vuông góc chung. Trong tam giác vuông $AMC$, $MC^2=${d}^2-${a}^2$. Tiếp theo $MN^2=MC^2-NC^2=${d}^2-${a}^2-${b}^2=${answer}$.`,
      [d*d-a*a, d*d+b*b-a*a, d*d-(a+b)**2]);
  }

  function intervalIntegral(r) {
    const a=int(r,1,8), b=a+int(r,2,6), c=b+int(r,2,7);
    const p=int(r,3,9), q=p+int(r,2,9);
    return numeric('Đổi cận và dùng tính cộng của tích phân để tìm phần còn thiếu',
      `Hàm $f$ liên tục trên $[${a};${c}]$. Biết $\\int_{${a}}^{${c}}f(x)\\,dx=${q}$ và $\\int_{${c}}^{${b}} f(x)\\,dx=-${p}$. Tính $\\int_{${a}}^{${b}}f(x)\\,dx$.`,
      q-p,
      `Đổi thứ tự cận được $\\int_{${b}}^{${c}}f(x)\\,dx=${p}$. Tích phân từ $${a}$ đến $${c}$ là tổng tích phân từ $${a}$ đến $${b}$ và từ $${b}$ đến $${c}$. Do đó tích phân cần tìm bằng $${q}-${p}=${q-p}$.`,
      [q+p, p-q, p]);
  }

  return {
    'g10/dot-product': { VDC: recoverVectorNorm },
    'g10/events-classical-probability': { VD: selectSameNumber },
    'g11/real-exponents': { VD: combinedRadicalPowers },
    'g11/trig-formulas': { VD: sineDifference },
    'g11/sequence-limits': { VD: dividedSequence },
    'g12/antiderivatives': { VDC: reciprocalAntiderivative },
    'g12/integral-applications': { VDC: rotatingTrapezoid },
    'g12/review-space-geometry': { VDC: skewEdgesDistance },
    'g12/definite-integrals': { VD: intervalIntegral }
  };
};

