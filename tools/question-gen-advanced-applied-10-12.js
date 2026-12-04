'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function feasibleLattice(r) {
    const k = int(r, 3, 10), lower = int(r, 2, 7), price = 5 * int(r, 2, 8);
    const budget = (2*k + lower) * price;
    return numeric('Đếm các cặp nguyên trong miền nghiệm có hai cận dưới',
      `Một quán có ngân sách $${budget}$ nghìn đồng để mua hai loại nguyên liệu. Loại A giá $${2*price}$ nghìn đồng mỗi gói, loại B giá $${price}$ nghìn đồng mỗi gói. Quán cần ít nhất một gói A và ít nhất $${lower}$ gói B. Có bao nhiêu cặp số lượng nguyên thỏa ngân sách?`,
      k * k,
      `Gọi $x,y$ là số gói A, B. Chia điều kiện ngân sách cho $${price}$, được $2x+y\\le ${2*k+lower}$. Với $y\\ge ${lower}$, số gói A chạy từ $1$ đến $${k}$. Ở mỗi $x$, số cách chọn $y$ bằng $${2*k+1}-2x$. Cộng các số lẻ từ $1$ đến $${2*k-1}$, được $${k}^2=${k*k}$ cặp.`,
      [k*(k-1), k*(k+1), 2*k+1]);
  }

  function twoPossibleTriangles(r) {
    const k = int(r, 2, 17), b = 4*k, a = 3*k;
    return numeric('Tính tổng diện tích khi hai cạnh và một góc cho hai tam giác',
      `Xét các tam giác $ABC$ có $\\widehat A=30^\\circ$, $AC=${b}$ cm và $BC=${a}$ cm. Tổng diện tích của hai tam giác có độ dài $AB$ khác nhau bằng $m\\sqrt3$ cm². Tính $m$.`,
      4*k*k,
      `Đặt $c=AB$. Định lí côsin cho $c^2-${b}\\sqrt3\\,c+${b*b-a*a}=0$. Biệt thức $\\Delta=${3*b*b-4*(b*b-a*a)}>0$ và tổng, tích hai nghiệm dương, nên có hai giá trị $c$ dương, với tổng $${b}\\sqrt3$. Mỗi nghiệm dựng được một tam giác từ hai cạnh kề góc $30^\\circ$. Diện tích mỗi tam giác là $\\dfrac12\\cdot${b}c\\cdot\\sin30^\\circ=${k}c$. Tổng là $${4*k*k}\\sqrt3$ cm².`,
      [2*k*k, 8*k*k, 4*k]);
  }

  function reflectedIntercepts(r) {
    const a = int(r, 2, 8), b = a + int(r, 1, 6), k = int(r, 1, 4);
    const p = a*b*k, q = a*(a+b)*k, r0 = b*(a+b)*k;
    return numeric('Tìm diện tích chắn trục sau khi lấy đối xứng đường thẳng',
      `Đường thẳng $d$ cắt tia dương $Ox$ tại $(${q};0)$ và đi qua điểm $P(${p};${p})$. Lấy ảnh $d'$ của $d$ qua phép đối xứng qua đường $y=x$. Biết $d'$ cắt hai tia dương của trục tọa độ tại $A',B'$. Tính diện tích tam giác $OA'B'$.`,
      q*r0/2,
      `Ảnh của $(${q};0)$ là $(0;${q})$, còn $P$ giữ nguyên. Đường $d'$ qua hai điểm đó nên có hệ số góc $(${p}-${q}):${p}=${f(-a,b)}$. Cho $y=0$ trong phương trình $y=${f(-a,b)}x+${q}$ được $x=${r0}$. Hai cạnh góc vuông của tam giác chắn trục có độ dài $${q}$ và $${r0}$, nên diện tích là $${q*r0/2}$.`,
      [q*r0, q*p/2, r0*p/2]);
  }

  function supplementaryTrig(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const u = int(r, 2, 9), v = int(r, 2, 9);
    return numeric('Dùng góc bù để đổi dấu côsin và giữ giá trị của sin',
      `Cho góc nhọn $\\alpha$ có $\\sin\\alpha=${f(a,c)}$, và $\\beta=180^\\circ-\\alpha$. Tính $${u*c}\\cos\\beta+${v*c}\\sin\\beta$.`,
      v*a-u*b,
      `Vì $\\alpha$ nhọn, $\\cos\\alpha=\\sqrt{1-\\sin^2\\alpha}=${f(b,c)}$. Hai góc bù nhau có sin bằng nhau và côsin đối nhau. Do đó biểu thức bằng $-${u}\\cdot${b}+${v}\\cdot${a}=${v*a-u*b}$.`,
      [v*a+u*b, u*b-v*a, v*b-u*a]);
  }

  function parallelSections(r, reverse = false) {
    const base = int(r, 3, 9), k = int(r, 2, 8), length = 2*base*k;
    if (reverse) {
      const num = int(r, 1, base - 1);
      return numeric('Kết hợp hai đoạn song song nằm trong hai mặt khác nhau',
        `Cho tứ diện $SABC$. Hai điểm $M,N$ lần lượt là trung điểm của $AB,AC$. Hai điểm $P,Q$ lần lượt nằm trên $SB,SC$ và thỏa $SP/SB=SQ/SC=${f(num,base)}$. Biết $MN+PQ=${k*(base+2*num)}$ cm. Tính $BC$ theo xentimét.`,
        length,
        `Trong tam giác $ABC$, $MN$ là đường trung bình nên $MN\\parallel BC$ và $MN=BC/2$. Trong tam giác $SBC$, hai tỉ số bằng nhau cho $PQ\\parallel BC$ và $PQ=${f(num,base)}BC$. Do đó tổng $MN+PQ=${f(base+2*num,2*base)}BC$. Chia số đo tổng cho phân số này, được $BC=${length}$ cm.`,
        [length/2, k*(base+2*num), length+k]);
    }
    return numeric('Dùng hai cạnh song song của hình lăng trụ để tính đường trung bình',
      `Trong lăng trụ tam giác $ABC.A'B'C'$, biết $B'C'=${length}$ cm. Trong tam giác $ABC$, đoạn $MN$ nối trung điểm $AB$ và $AC$. Đoạn $MN$ dài bao nhiêu xentimét?`,
      length/2,
      `Hai cạnh $BC$ và $B'C'$ của mặt bên hình bình hành bằng nhau, nên $BC=${length}$ cm. Đường trung bình $MN$ song song với $BC$ và dài $${length/2}$ cm.`,
      [length, length/4, 2*length]);
  }

  function derivativeTargets(r, reverse = false) {
    const a = int(r, 2, 9), b = int(r, 2, 7), t = int(r, 2, 7);
    if (reverse) {
      const x = int(r, 1, a - 1);
      const c = a+b, v = 3*(x-a)*(x-c);
      return numeric('Dựng đạo hàm từ hai tiếp tuyến nằm ngang rồi tính hệ số góc khác',
        `Cho hàm số $f(x)=x^3+mx^2+nx+${t}$. Tiếp tuyến của đồ thị nằm ngang tại hai điểm có hoành độ $${a}$ và $${c}$. Tính hệ số góc của tiếp tuyến tại điểm có hoành độ $${x}$.`,
        v,
        `Đạo hàm $f'(x)=3x^2+2mx+n$ có hai nghiệm $${a}$ và $${c}$ vì các tiếp tuyến nằm ngang. Với hệ số bậc hai là $3$, ta có $f'(x)=3(x-${a})(x-${c})$. Tại $x=${x}$, hệ số góc là $${v}$.`,
        [-v, 3*(x-a)*(x-a), v/3]);
    }
    return numeric('Tính hệ số góc của tiếp tuyến bằng đạo hàm hàm hợp',
      `Cho $f(x)=(${a}x+${b})^3$. Tính hệ số góc của tiếp tuyến tại điểm có hoành độ $${t}$.`,
      3*a*(a*t+b)**2,
      `Dùng quy tắc hàm hợp, $f'(x)=3(${a}x+${b})^2\\cdot${a}$. Tại $x=${t}$, hệ số góc bằng $3\\cdot${a}\\cdot${a*t+b}^2=${3*a*(a*t+b)**2}$.`,
      [3*(a*t+b)**2, (a*t+b)**3, 3*a*(a*t+b)]);
  }

  function rationalExponent(r) {
    const p = int(r, 2, 6), m = int(r, 2, 6), n = int(r, 2, 5), k = int(r, 2, 7);
    const radix = p**m, denom = p**n;
    const value = 2*m*k - n;
    return numeric('Đổi về cùng cơ số khi biểu thức có cả căn và số mũ hữu tỉ',
      `Tìm $2x$ biết $x$ là số thực và $\\dfrac{${radix}^{x}}{\\sqrt{${denom}}}=${p}^{${f(value,2)}}$.`,
      2*k,
      `Ta có $${radix}=${p}^{${m}}$ và $\\sqrt{${denom}}=${p}^{${f(n,2)}}$. Vế trái bằng $${p}^{${m}x-${f(n,2)}}$. Vì $${p}>1$, hai số mũ bằng nhau, nên $${2*m}x-${n}=${value}$, từ đó $2x=${2*k}$.`,
      [k, 2*k+n, 2*k-1]);
  }

  function perpendicularSideFaces(r) {
    const [u,v,h] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 7), edge = int(r, 3, 12);
    return numeric('Cộng độ dài các đoạn có phương vuông góc với một cạnh hộp',
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${edge}$ cm, $AD=${u*k}$ cm, $AA'=${v*k}$ cm. Xét các đoạn nối hai đỉnh phân biệt của hộp mà đường thẳng chứa đoạn đó vuông góc với $AB$. Tính tổng độ dài các đoạn ấy theo xentimét.`,
      4*(u+v+h)*k,
      `Cạnh $AB$ vuông góc với hai mặt đối diện $ADD'A'$ và $BCC'B'$. Mọi đoạn nối hai đỉnh trong cùng một mặt đó có phương vuông góc với $AB$. Một đoạn nối hai đỉnh từ hai mặt khác nhau có thành phần theo hướng $AB$, nên đường thẳng chứa nó không vuông góc với $AB$. Mỗi mặt có hai cạnh dài $${u*k}$, hai cạnh dài $${v*k}$ và hai đường chéo dài $${h*k}$ cm. Cộng cả hai mặt được $${4*(u+v+h)*k}$ cm.`,
      [2*(u+v+h)*k, 4*(u+v)*k, 4*(u+v+h)*k+edge]);
  }

  function extremaFromMinimum(r) {
    const h = int(r, 2, 8), k = int(r, 2, 7), m = 2*k + int(r, 1, 4);
    const end = k*m;
    return numeric('Khôi phục tham số từ cực tiểu rồi tìm giá trị lớn nhất trên đoạn',
      `Cho $a>0$ và hàm số $f(x)=x-${h}+\\dfrac{a}{x-${h}}$ trên khoảng $x>${h}$. Giá trị nhỏ nhất trên khoảng này là $${2*k}$. Trên đoạn $[${h+k};${h+end}]$, giá trị lớn nhất của $f$ bằng $M$. Tính $${m}M$.`,
      k*(m*m+1),
      `Đặt $t=x-${h}>0$. Đạo hàm theo $t$ là $1-a/t^2$, đổi từ âm sang dương tại $t=\\sqrt a$. Vậy giá trị nhỏ nhất bằng $2\\sqrt a=${2*k}$, nên $a=${k*k}$. Trên đoạn $${k}\\le t\\le ${end}$, hàm tăng, nên $M=${end}+${f(k,m)}$. Do đó $${m}M=${k*(m*m+1)}$.`,
      [k*m*m, k*(m*m-1), 2*k*m]);
  }

  function chordFromLine(r) {
    const x = int(r, 2, 7), y = int(r, 2, 8), z = int(r, 2, 9);
    const a = int(r, 2, 7), b = int(r, 2, 8), t = int(r, 2, 9);
    const squared = 2*a*a+b*b+t*t;
    return numeric('Suy bán kính mặt cầu từ tọa độ đường cắt và độ dài dây',
      `Trong $Oxyz$, mặt cầu tâm $I(${x+a};${y-a};${z+b})$ cắt đường thẳng $d:\\begin{cases}x=${x}+u\\\\y=${y}+u\\\\z=${z}\\end{cases}$ theo một dây dài $${2*t}$. Tính bình phương bán kính mặt cầu.`,
      squared,
      `Điểm $H(${x};${y};${z})$ thuộc $d$. Vectơ $\\overrightarrow{HI}=(${a};-${a};${b})$ có tích vô hướng bằng $0$ với vectơ chỉ phương $(1;1;0)$ của $d$. Do đó $H$ là hình chiếu của $I$ và là trung điểm dây. Bình phương bán kính bằng $IH^2+${t}^2=${2*a*a+b*b}+${t*t}=${squared}$.`,
      [t*t, squared-a*a, squared+3*t*t]);
  }

  function logarithmicWindow(r) {
    const a = int(r, 2, 5), m = int(r, 1, 3), n = m+int(r, 1, 2), left = int(r, 1, 9);
    const low = a**m, high = a**n, right = left+low+high;
    return numeric('Đếm nghiệm nguyên của bất phương trình lôgarit có hai cận',
      `Có bao nhiêu số nguyên $x$ thỏa $\\log_{${a}}(x-${left})+\\log_{${a}}(${right}-x)\\ge ${m+n}$?`,
      high-low+1,
      `Điều kiện là $${left}\\lt x\\lt ${right}$. Đặt $t=x-${left}$. Vì $${a}>1$, cộng lôgarit và bỏ lôgarit đưa đến $t(${low+high}-t)\\ge ${low*high}$. Tương đương $(t-${low})(t-${high})\\le 0$, nên $${low}\\le t\\le ${high}$. Hai đầu đều thỏa điều kiện xác định, có $${high-low+1}$ giá trị nguyên.`,
      [high-low, low+high-1, high-low-1]);
  }

  function conditionalPair(r) {
    const red = int(r, 3, 10), blue = int(r, 2, 8);
    const both = red*(red-1)/2;
    const single = red*blue;
    const { n, d } = Q(both, both+single);
    return numeric('Thu hẹp không gian mẫu khi biết có ít nhất một thẻ đỏ',
      `Một túi có $${red}$ thẻ đỏ và $${blue}$ thẻ xanh, các thẻ cùng kích thước. Rút ngẫu nhiên hai thẻ cùng một lúc. Biết trong hai thẻ đã rút có ít nhất một thẻ đỏ. Xác suất cả hai đều đỏ bằng $m/n$ ở dạng tối giản. Tính $m+n$.`,
      n+d,
      `Có $\\binom{${red}}2=${both}$ cặp hai thẻ đỏ và $${red}\\cdot${blue}=${single}$ cặp đúng một thẻ đỏ. Với điều kiện đã biết, chọn trong $${both+single}$ cặp đồng khả năng. Xác suất là $${f(both,both+single)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
      [both+single, both+both+single+1, d]);
  }

  function spatialVectorChain(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 7), h = int(r, 2, 11);
    return numeric('Ghép các vectơ liên tiếp rồi tính độ dài trong hình hộp',
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${a*k}$ cm, $AD=${b*k}$ cm, $AA'=${h}$ cm. Đặt $\\vec u=\\overrightarrow{AB}+\\overrightarrow{BC}+\\overrightarrow{CC'}$. Tính $|\\vec u|^2$ theo cm².`,
      (c*k)**2+h*h,
      `Theo quy tắc cộng hai vectơ liên tiếp, $\\vec u=\\overrightarrow{AC'}$. Đáy có $AC^2=${a*k}^2+${b*k}^2=${(c*k)**2}$. Tam giác $ACC'$ vuông tại $C$ nên $AC'^2=AC^2+CC'^2=${(c*k)**2+h*h}$.`,
      [(c*k)**2, (a*k)**2+h*h, (c*k+h)**2]);
  }

  return {
    'g10/linear-inequality-two-variables': { VDC: feasibleLattice },
    'g10/triangle-relations': { VDC: twoPossibleTriangles },
    'g10/equation-of-a-line': { VDC: reflectedIntercepts },
    'g10/trig-ratios-0-180': { VD: supplementaryTrig },
    'g11/parallel-lines-space': { VD: parallelSections, VDC: (r) => parallelSections(r, true) },
    'g11/differentiation-rules': { VD: derivativeTargets, VDC: (r) => derivativeTargets(r, true) },
    'g11/real-exponents': { VDC: rationalExponent },
    'g11/perpendicular-lines-space': { VDC: perpendicularSideFaces },
    'g12/review-functions-derivatives': { VDC: extremaFromMinimum },
    'g12/review-coordinates-space': { VDC: chordFromLine },
    'g12/review-trig-exp-log-sequences': { VDC: logarithmicWindow },
    'g12/review-statistics-probability': { VDC: conditionalPair },
    'g12/vectors-in-space': { VD: spatialVectorChain }
  };
};

