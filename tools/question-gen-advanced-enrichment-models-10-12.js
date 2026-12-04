'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function vectorRelations(r, hard = false) {
    const a = int(r, 2, 9), b = int(r, 3, 11), c = int(r, 2, 8);
    if (hard) {
      const p = int(r, 2, 6);
      return numeric('Dùng vectơ trung điểm để giải một tổng có ba điểm đầu',
        `Trong mặt phẳng tọa độ cho $A(0;0)$, $B(${2*a};0)$ và $C(${a+3*c};${3*b})$. Điểm $X$ thỏa $\\overrightarrow{AX}+\\overrightarrow{BX}+\\overrightarrow{CX}=\\vec 0$. Gọi $M$ là trung điểm $AB$. Nếu $P(${a-p};0)$, tính $PX^2$.`,
        (p+c)**2+b*b,
        `Dùng quy tắc ba điểm, $\\overrightarrow{AX}+\\overrightarrow{BX}=2\\overrightarrow{MX}$ vì $M$ là trung điểm $AB$. Lại có $\\overrightarrow{CX}=\\overrightarrow{CM}+\\overrightarrow{MX}$, nên $3\\overrightarrow{MX}=\\overrightarrow{MC}=(${3*c};${3*b})$. Suy ra $X(${a+c};${b})$. Chênh lệch hoành độ với $P$ là $${p+c}$, chênh lệch tung độ là $${b}$, nên $PX^2=${(p+c)**2+b*b}$.`,
        [c*c+b*b, (p+c)**2, (c-p)**2+b*b]);
    }
    return numeric('Ghép hai vectơ qua đỉnh gấp khúc rồi tính chênh lệch hoành độ',
      `Cho ba điểm $A(${a};0)$, $B(${a+b};${c})$, $C(-${a};${c+b})$. Gọi $\\vec u=\\overrightarrow{AB}+\\overrightarrow{BC}$. Tọa độ thứ nhất của $\\vec u$ bằng bao nhiêu?`,
      -2*a,
      `Hai vectơ ghép theo quy tắc ba điểm thành $\\overrightarrow{AC}$. Hoành độ của vectơ này bằng hoành độ $C$ trừ hoành độ $A$, tức $-${a}-${a}=-${2*a}$.`,
      [b,b+c,2*a]);
  }

  function quadraticSigns(r, hard = false) {
    const a = int(r, -7, 5), k = int(r, 2, 6), l = k+int(r, 2, 6);
    if (hard) {
      const h = int(r, 1, 9);
      return numeric('Tìm các tham số nguyên để tam thức có dấu trái nhau tại hai điểm',
        `Cho $f_m(x)=(x-${h})^2+m$. Có bao nhiêu số nguyên $m$ để $f_m(${h+k})\\lt0$ và $f_m(${h-l})\\gt0$?`,
        l*l-k*k-1,
        `Tại hai hoành độ đã cho, bình phương lần lượt bằng $${k*k}$ và $${l*l}$. Hai điều kiện là $m\\lt-${k*k}$ và $m\\gt-${l*l}$. Các số nguyên thỏa mãn là từ $${1-l*l}$ đến $${-k*k-1}$, nên có $${l*l-k*k-1}$ số.`,
        [l*l-k*k,l*l-k*k+1,l-k]);
    }
    const b = a+k+l, d = int(r, 2, 4);
    const answer = Math.floor((b-1)/d)-Math.floor(a/d);
    const xMinusA = a < 0 ? 'x+' + (-a) : a === 0 ? 'x' : 'x-' + a;
    const xMinusB = b < 0 ? 'x+' + (-b) : b === 0 ? 'x' : 'x-' + b;
    return numeric('Đếm bội nguyên nằm trong khoảng tam thức dương',
      `Có bao nhiêu bội nguyên của $${d}$ mà tại đó tam thức $-2(${xMinusA})(${xMinusB})$ nhận giá trị dương?`,
      answer,
      `Vì hệ số $-2$ âm, tam thức dương khi hai nhân tử trái dấu, tức $${a}\\lt x\\lt ${b}$. Đặt $x=${d}j$ với $j$ nguyên. Từ $${a}\\lt ${d}j\\le ${b-1}$, suy ra $${Math.floor(a/d)+1}\\le j\\le ${Math.floor((b-1)/d)}$. Có $${answer}$ giá trị.`,
      [answer+1,answer-1,b-a-1]);
  }

  function parallelInTetrahedron(r, hard = false) {
    const u = int(r, 2, 8), v = int(r, 2, 7);
    if (hard) {
      const k = int(r, 3, 8), p = int(r, 1, k-2), q = int(r, p+1, k-1);
      return numeric('Dò theo hai đường song song ở hai mặt của tứ diện',
        `Trong tứ diện $ABCD$, $P,Q,R,S$ lần lượt nằm trên các cạnh $AB,AC,AD,AC$, với $PQ\\parallel BC$ và $RS\\parallel DC$. Biết $AP/AB=${f(p,k)}$, $AR/AD=${f(q,k)}$ và $AC=${k*u}$ cm. Tính độ dài $QS$ theo cm.`,
        (q-p)*u,
        `Trong mặt $ABC$, $PQ\\parallel BC$ cho $AQ/AC=${f(p,k)}$, suy ra $AQ=${p*u}$ cm. Trong mặt $ADC$, $RS\\parallel DC$ cho $AS/AC=${f(q,k)}$, suy ra $AS=${q*u}$ cm. Vì $q\\gt p$, $S$ ở xa $A$ hơn $Q$. Lấy $AS-AQ$ được $${(q-p)*u}$ cm.`,
        [(p+q)*u,k*u,(k-q)*u]);
    }
    return numeric('Nhận ra các đường trung bình song song qua hai mặt chứa chung một cạnh',
      `Trong tứ diện $ABCD$, $M,N,P,Q$ lần lượt là trung điểm $AB,AC,DB,DC$. Biết $BC=${2*u*v}$ cm. Tính tổng độ dài $MN+PQ$ theo cm.`,
      2*u*v,
      `$MN$ là đường trung bình của tam giác $ABC$, còn $PQ$ là đường trung bình của tam giác $DBC$. Cả hai cùng song song với $BC$ và có độ dài $BC/2=${u*v}$ cm. Tổng bằng $${2*u*v}$ cm.`,
      [u*v,4*u*v,2*u*v+u]);
  }

  function limitsOfSlopes(r, hard = false) {
    const h = int(r, 1, 9), a = int(r, 2, 9), b = int(r, 2, 10);
    if (hard) {
      const d = int(r, 2, 7), c = int(r, 2, 8);
      return numeric('Khớp thương sai phân ở hai phía để xác định tham số',
        `Cho $f(x)=\\begin{cases} ${a}+(m-${c})(x-${h}),&x\\le ${h},\\\\ ${a}+${f((b*d)+'(x-'+h+')',d+'+x-'+h)},&x\\gt ${h}.\\end{cases}$ Tìm $m$ để $f$ có đạo hàm tại $x=${h}$.`,
        c+b,
        `Có $f(${h})=${a}$. Với $t\\lt0$, thương $[f(${h}+t)-f(${h})]/t$ bằng $m-${c}$. Với $t\\gt0$, thương bằng $${f(b*d,d+'+t')}$, có giới hạn $${b}$. Hai giới hạn phải bằng nhau, nên $m=${b+c}$.`,
        [b,c,b*d+c]);
    }
    return numeric('Tính thương sai phân bằng cách tách hiệu hai bình phương',
      `Tính $\\lim_{t\\to0}${f(a+'('+h+'+t)^2-'+(a*h*h)+'+'+b+'t','t')}$.`,
      2*a*h+b,
      `Khai triển $(${h}+t)^2$ và triệt tiêu số hạng không chứa $t$. Chia cho $t$ còn $${2*a*h}+${a}t+${b}$. Cho $t$ tiến tới $0$ được $${2*a*h+b}$.`,
      [a*h+b,2*a*h,2*h+b]);
  }

  function cosineIntersections(r) {
    const k = int(r, 2, 9), p = int(r, 1, 6), count = int(r, 2, 7);
    return numeric('Đếm giao điểm hai đồ thị côsin bằng hai họ nghiệm giao nhau',
      `Trên đoạn $[${f(p+'\\pi',k)};${f((p+count)+'\\pi',k)}]$, hai đồ thị $y=\\cos(${k}x)$ và $y=\\cos(${5*k}x)$ có bao nhiêu giao điểm? Tính cả giao điểm ở đầu mút.`,
      4*count+1,
      `Đặt $t=${k}x/\\pi$. Từ $\\cos(\\pi t)=\\cos(5\\pi t)$ suy ra $\\sin(3\\pi t)\\sin(2\\pi t)=0$. Trong đoạn $[${p};${p+count}]$, có $${3*count+1}$ bội của $1/3$ và $${2*count+1}$ bội của $1/2$. Số đếm trùng chính là $${count+1}$ số nguyên trong đoạn. Vậy có $${4*count+1}$ giao điểm.`,
      [4*count,5*count+2,3*count+1]);
  }

  function independentGroups(r) {
    const a = int(r, 2, 5), b = int(r, 2, 5), c = int(r, 2, 5), d = int(r, 2, 5);
    const p = int(r, 6, 9), q = int(r, 6, 9);
    const first = a*b, second = p*q-(p-c)*(q-d);
    const { n, d:denom } = Q(first*second,36*p*q);
    return numeric('Dùng công thức nhân cho hai biến cố ghép từ bốn lần gieo độc lập',
      `Có bốn vòng quay với lần lượt $6$, $6$, $${p}$ và $${q}$ ô đồng khả năng, mỗi vòng đánh số liên tiếp từ $1$. Quay độc lập mỗi vòng một lần. Điều kiện thứ nhất là hai vòng đầu lần lượt ra số không quá $${a}$ và $${b}$. Điều kiện thứ hai là vòng thứ ba ra số không quá $${c}$ hoặc vòng thứ tư ra số không quá $${d}$, kể cả khi cả hai đều thỏa. Xác suất thỏa đồng thời hai điều kiện là phân số tối giản $m/n$. Tính $m+n$.`,
      n+denom,
      `Điều kiện thứ nhất có xác suất $${f(first,36)}$. Điều kiện thứ hai có xác suất $1-${f(p-c,p)}\\cdot ${f(q-d,q)}=${f(second,p*q)}$. Hai điều kiện xét hai cặp vòng quay độc lập. Nhân hai xác suất rồi rút gọn được $${f(n,denom)}$, cho $m+n=${n+denom}$.`,
      [n,denom,first*second+36*p*q+1]);
  }

  function angleUsingProjections(r) {
    const a = int(r, 2, 10), b = int(r, 2, 9), h = int(r, 2, 9), extra = int(r, 2, 7);
    const reduced = Q(extra*extra,a*a+b*b);
    return numeric('Tìm độ nghiêng của đoạn thẳng có hai đầu nằm ở hai độ cao khác nhau',
      `Đáy $ABCD$ là hình chữ nhật với $AB=${a}$ cm, $AD=${b}$ cm. Dựng hai đoạn $AP$ và $CQ$ vuông góc với mặt đáy, cùng phía, có độ dài $${h}$ cm và $${h+extra}$ cm. Viết bình phương tang của góc giữa $PQ$ và mặt đáy dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      reduced.n+reduced.d,
      `Hình chiếu của $PQ$ lên mặt đáy là $AC$, dài $\\sqrt{${a}^2+${b}^2}$. Qua $P$ kẻ đường thẳng song song $AC$ cắt $CQ$ ở $H$. Tam giác vuông $PHQ$ có $HQ=${h+extra}-${h}=${extra}$ cm và $PH=AC$. Do đó bình phương tang là $${f(extra*extra,a*a+b*b)}=${f(reduced.n,reduced.d)}$. Vậy $m+n=${reduced.n+reduced.d}$.`,
      [reduced.n,reduced.d,extra*extra+a*a+b*b+1]);
  }

  function rationalFunctionReview(r) {
    const h = int(r, 2, 10), gap = int(r, 2, 9), a = int(r, 2, 8);
    return numeric('Dùng điều kiện tiếp tuyến ngang để suy hai hoành độ cực trị của hàm phân thức',
      `Đồ thị $y=${a}x+${f('m','x-'+h)}$ có tiếp tuyến nằm ngang tại $x=${h+gap}$. Tính tích hai hoành độ có tiếp tuyến nằm ngang của đồ thị.`,
      (h-gap)*(h+gap),
      `Đạo hàm là $${a}-${f('m','(x-'+h+')^2')}$. Tại $x=${h+gap}$ đạo hàm bằng $0$, suy ra $m=${a}\\cdot ${gap}^2=${a*gap*gap}$. Khi đó hai nghiệm của phương trình đạo hàm bằng $0$ là $${h-gap}$ và $${h+gap}$, đều thuộc tập xác định. Tích bằng $${h*h-gap*gap}$.`,
      [h*h+gap*gap, 2*h, (h+gap)**2]);
  }

  function equalDistanceOnLine(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8), h = int(r, 2, 8), z = int(r, 2, 7);
    const t = int(r, 2, 8), change = int(r, 2, 7), shift = h+1;
    return numeric('Giao đường thẳng với mặt phẳng của các điểm cách đều hai mốc',
      `Trong $Oxyz$, cho $A(${h-a};${shift-b};0)$, $B(${h+a};${shift+b};0)$. Điểm $M$ có tọa độ $(${h-t*a}+${a}s;${shift-t*b}+${b}s;${z}+${change}s)$. Nếu $MA=MB$, tìm tọa độ thứ ba của $M$.`,
      z+t*change,
      `Trung điểm $I$ của $AB$ là $(${h};${shift};0)$. Điều kiện cách đều tương đương $\\overrightarrow{IM}\\cdot\\overrightarrow{AB}=0$. Sau khi thay tọa độ, tích vô hướng bằng $2(${a}^2+${b}^2)(s-${t})$, nên $s=${t}$. Tọa độ thứ ba của $M$ là $${z}+${change}\\cdot ${t}=${z+t*change}$.`,
      [z+t,z+change,z-t*change]);
  }

  function conditionedCards(r, hard = false) {
    const m = int(r, 7, 13), k = int(r, 2, 5);
    if (hard) {
      const odd = int(r, 2, Math.ceil(m/2)-1);
      const e = Math.floor(m/2), o = m-e;
      const { n, d } = Q(odd*e,2*o*e);
      return numeric('Đổi không gian mẫu sang các cặp khác tính chẵn lẻ rồi áp điều kiện lên thẻ đầu',
        `Một hộp có $${m}$ thẻ đánh số từ $1$ đến $${m}$. Rút lần lượt hai thẻ không hoàn lại. Biết tổng hai số là số lẻ. Xác suất để số trên thẻ đầu là số lẻ và không vượt quá $${2*odd-1}$ bằng phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Có $${o}$ thẻ lẻ và $${e}$ thẻ chẵn. Tổng lẻ khi hai thẻ khác tính chẵn lẻ, có $2\\cdot ${o}\\cdot ${e}$ cặp có thứ tự. Trong đó có $${odd}$ cách chọn thẻ đầu lẻ không vượt $${2*odd-1}$ và $${e}$ cách chọn thẻ sau chẵn. Xác suất có điều kiện là $${f(odd*e,2*o*e)}=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
        [n,d,odd+o]);
    }
    const total = Math.floor((m*k+1)/k), hit = Math.floor(total/2);
    const { n, d } = Q(hit,total);
    return numeric('Thu hẹp không gian mẫu về các bội rồi đếm theo điều kiện thứ hai',
      `Chọn ngẫu nhiên một số nguyên từ $1$ đến $${m*k+1}$. Biết số đã chọn chia hết cho $${k}$. Xác suất số đó chia hết cho $${2*k}$ là phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Sau khi biết điều kiện, chỉ còn $${total}$ số dạng $${k}j$ với $j$ từ $1$ đến $${total}$, đồng khả năng. Số $${k}j$ chia hết cho $${2*k}$ khi $j$ chẵn, có $${hit}$ lựa chọn. Xác suất là $${f(hit,total)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
      [n,d,hit+total+1]);
  }

  return {
    'g10/vector-sum-difference': { VD: vectorRelations, VDC: (r) => vectorRelations(r, true) },
    'g10/sign-of-quadratic': { VD: quadraticSigns, VDC: (r) => quadraticSigns(r, true) },
    'g11/parallel-lines-space': { VD: parallelInTetrahedron, VDC: (r) => parallelInTetrahedron(r, true) },
    'g11/derivative-definition': { VD: limitsOfSlopes, VDC: (r) => limitsOfSlopes(r, true) },
    'g11/trig-function-graphs': { VDC: cosineIntersections },
    'g11/multiplication-rule': { VDC: independentGroups },
    'g11/orthogonal-projection-angle': { VDC: angleUsingProjections },
    'g12/review-functions-derivatives': { VDC: rationalFunctionReview },
    'g12/review-coordinates-space': { VDC: equalDistanceOnLine },
    'g12/conditional-probability-intro': { VD: conditionedCards, VDC: (r) => conditionedCards(r, true) }
  };
};
