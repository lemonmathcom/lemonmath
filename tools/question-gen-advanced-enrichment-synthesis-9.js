'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function orderRange(r) {
    const start = int(r, 4, 11), rate = int(r, 6, 13), fee = int(r, 9, 25);
    const lowest = int(r, 5, 12), highest = lowest+int(r, 3, 11);
    return numeric('Ghép một mức tối thiểu và một giới hạn chi phí để đếm phương án',
      `Một đơn hàng có phí giao $${fee}$ nghìn đồng và giá $${rate}$ nghìn đồng mỗi bộ. Kho đã có $${start}$ bộ, cần đạt ít nhất $${start+lowest}$ bộ. Ngân sách mua thêm là $${fee+rate*highest+1}$ nghìn đồng. Có bao nhiêu số nguyên dương biểu thị số bộ có thể mua?`,
      highest-lowest+1,
      `Nếu mua $x$ bộ thì $${start}+x\\ge ${start+lowest}$ nên $x\\ge ${lowest}$. Ngân sách cho $${fee}+${rate}x\\le ${fee+rate*highest+1}$, suy ra $x\\le ${highest}$ vì $x$ nguyên. Có $${highest-lowest+1}$ số nguyên trong đoạn.`,
      [highest-lowest,highest,highest-lowest+2]);
  }

  function circleCenters(r, hard = false) {
    const a = int(r, 2, 9), k = int(r, 2, 7);
    if (hard) {
      const [p,q,h] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41]]);
      return numeric('Dùng hai bán kính và khoảng cách hai tâm để tính dây chung',
        `Hai đường tròn có cùng bán kính $${h*k}$ cm, khoảng cách giữa hai tâm bằng $${2*p*k}$ cm. Hai đường tròn cắt nhau tại $A,B$. Tính độ dài dây chung $AB$ theo cm.`,
        2*q*k,
        `Hai điểm $A,B$ đều cách đều hai tâm, nên $AB$ là đường trung trực của đoạn nối tâm. Trung điểm đoạn nối tâm cách mỗi tâm $${p*k}$ cm, cũng là trung điểm của dây. Nửa dây dài $\\sqrt{${(h*k)**2}-${(p*k)**2}}=${q*k}$ cm. Vậy dây dài $${2*q*k}$ cm.`,
        [q*k,2*p*k,2*h*k]);
    }
    const radius = a*k;
    return numeric('Dùng định nghĩa đường tròn để tính khoảng cách giữa hai điểm đối xứng qua tâm',
      `Trên đường tròn tâm $O$, điểm $A$ cách tâm $${radius}$ cm. Trên tia đối của tia $OA$, điểm $B$ ở ngoài đường tròn, cách đường tròn một đoạn ngắn nhất bằng $${k}$ cm. Tính $AB$.`,
      2*radius+k,
      `Với mọi điểm $X$ trên đường tròn, $BX\\ge OB-OX=OB-${radius}$; dấu bằng đạt tại giao điểm của tia $OB$ với đường tròn. Vì vậy $OB=${radius+k}$ cm. Vì $O$ giữa $A,B$, ta có $AB=${2*radius+k}$ cm.`,
      [radius+k,2*radius,radius+2*k]);
  }

  function crossedChords(r) {
    const p = int(r, 2, 7), q = int(r, 2, 8), radius = p+q+int(r, 1, 4);
    return numeric('Tính tổng bình phương hai dây vuông góc qua một điểm trong đường tròn',
      `Đường tròn tâm $O$ bán kính $${radius}$ cm. Hai dây $AB$ và $CD$ vuông góc và cắt nhau tại $P$. Khoảng cách từ $O$ đến $AB$ và $CD$ lần lượt là $${p}$ và $${q}$ cm. Tính $AB^2+CD^2$ theo cm².`,
      8*radius*radius-4*(p*p+q*q),
      `Chân đường vuông góc từ tâm đến mỗi dây là trung điểm của dây đó. Theo Pythagore, bình phương hai nửa dây lần lượt là $${radius*radius-p*p}$ và $${radius*radius-q*q}$. Nhân tổng với $4$ được $${8*radius*radius-4*(p*p+q*q)}$ cm².`,
      [2*radius*radius-p*p-q*q,8*radius*radius-p*p-q*q,4*radius*radius-4*p*q]);
  }

  function quadraticRoots(r, hard = false) {
    const a = int(r, 2, 9), b = a+int(r, 2, 7), c = int(r, 2, 8);
    if (hard) {
      const d = b+c;
      return numeric('Khử số hạng bậc hai để tìm nghiệm chung rồi tìm nghiệm còn lại',
        `Hai phương trình $x^2-${a+b}x+${a*b}=0$ và $x^2-${a+d}x+${a*d}=0$ có một nghiệm chung. Nghiệm của phương trình thứ hai khác nghiệm chung là bao nhiêu?`,
        d,
        `Trừ hai vế của hai phương trình tại nghiệm chung, được $${d-b}x-${a*(d-b)}=0$, nên nghiệm chung là $${a}$. Đa thức thứ hai bằng $(x-${a})(x-${d})$. Vậy nghiệm còn lại bằng $${d}$.`,
        [b,a,a+d]);
    }
    return numeric('Dùng công thức nghiệm khi hệ số bậc nhất và hằng số đều âm',
      `Phương trình $${c}x^2-${c*(b-a)}x-${c*a*b}=0$ có một nghiệm dương. Tìm nghiệm dương.`,
      b,
      `Chia hai vế cho $${c}$. Biệt thức của phương trình mới bằng $${b-a}^2+4\\cdot ${a*b}=${(a+b)**2}$. Công thức nghiệm cho nghiệm dương là $(${b-a}+${b+a}):2=${b}$.`,
      [a,-a,a+b]);
  }

  function arrangedChairs(r) {
    const a = int(r, 7, 16), b = int(r, 3, 9), lost = int(r, 2, 5);
    return numeric('Lập phương trình bậc hai từ số ghế khi bớt hàng và đổi số ghế mỗi hàng',
      `Một phòng có các hàng ghế, mỗi hàng nhiều hơn số hàng $${b}$ ghế. Bỏ đi $${lost}$ hàng, rồi thêm $${lost}$ ghế vào mỗi hàng còn lại. Sau khi sắp xếp có đúng $${a*(a+b+2*lost)}$ ghế. Hỏi ban đầu có bao nhiêu hàng ghế?`,
      a+lost,
      `Gọi số hàng ban đầu là $x\\gt ${lost}$. Số ghế sau khi sắp xếp là $(x-${lost})(x+${b+lost})$. Đặt $u=x-${lost}\\gt0$, được $u(u+${b+2*lost})=${a*(a+b+2*lost)}$. Tách thành $(u-${a})(u+${a+b+2*lost})=0$. Do đó $u=${a}$ và $x=${a+lost}$.`,
      [a,a+b,a+2*lost]);
  }

  function parityRoll(r) {
    const d = int(r, 2, 6), n = 2*d+int(r, 4, 13);
    const matches = Array.from({length:Math.floor((n-1)/d)},(_,i)=>(i+1)*d).filter(k=>k%2===0);
    const favors = matches.reduce((sum, k)=>sum+2*(n-k),0);
    const { n:top, d:bottom } = Q(favors,n*n);
    return numeric('Đếm hiệu dương theo nhóm để tính xác suất của hai điều kiện đồng thời',
      `Chọn độc lập hai số từ $1$ đến $${n}$, mỗi lần các số đồng khả năng. Gọi thứ tự chọn là $(x;y)$. Biết biến cố cần xét gồm các cặp có tổng chẵn và $|x-y|$ là bội dương của $${d}$. Xác suất của biến cố là phân số tối giản $m/n$. Tính $m+n$.`,
      top+bottom,
      `Tổng chẵn khi hiệu chẵn. Các độ chênh dương hợp lệ là $${matches.join(',\\ ')}$. Mỗi độ chênh $k$ có $2(${n}-k)$ cặp có thứ tự. Cộng được $${favors}$ cặp thuận lợi trên $${n*n}$ cặp, nên xác suất là $${f(top,bottom)}$. Vậy $m+n=${top+bottom}$.`,
      [top,bottom,n*n+favors+1]);
  }

  function twoRadii(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]);
    const k = int(r, 2, 7);
    return numeric('Tính diện tích phần hình tròn ngoại tiếp nằm ngoài hình tròn nội tiếp',
      `Tam giác vuông có hai cạnh góc vuông dài $${a*k}$ và $${b*k}$ cm. Viết hiệu diện tích hình tròn ngoại tiếp và hình tròn nội tiếp dưới dạng $t\\pi$ cm². Tính $4t$.`,
      k*k*(c*c-(a+b-c)**2),
      `Cạnh huyền dài $${c*k}$ cm, nên bán kính ngoại tiếp $R=${f(c*k,2)}$ cm. Bán kính nội tiếp của tam giác vuông bằng nửa tổng hai cạnh góc vuông trừ nửa cạnh huyền, tức $r=${f(k*(a+b-c),2)}$ cm. Vậy $4t=4(R^2-r^2)=${k*k*(c*c-(a+b-c)**2)}$.`,
      [(c*k)**2,k*k*(a+b-c)**2,k*k*(c*c+(a+b-c)**2)]);
  }

  function cyclicDiagonal(r, hard = false) {
    const a = int(r, 19, 42), b = int(r, 24, 49), c = int(r, 2, 10);
    if (hard) {
      return numeric('Tìm góc giữa hai đường chéo qua hai góc nội tiếp chắn các cung đối diện',
        `Tứ giác lồi $ABCD$ nội tiếp. Hai đường chéo cắt nhau tại $P$. Biết $\\widehat{ABD}=${a}^\\circ$, $\\widehat{BDC}=${b}^\\circ$ và $\\widehat{DAB}=(${a}+${b}+${c})^\\circ$. Tính $\\widehat{APD}$ theo độ.`,
        a+b,
        `Góc $CAB$ và $CDB$ cùng chắn cung $CB$. Vậy $\\widehat{DAP}=\\widehat{DAB}-\\widehat{CAB}=${a+c}^\\circ$. Góc $ADP$ bằng góc $ADB$. Từ tam giác $ABD$, góc này bằng $180^\\circ-${a}^\\circ-${a+b+c}^\\circ=${180-2*a-b-c}^\\circ$. Tổng góc trong tam giác $ADP$ cho $\\widehat{APD}=${a+b}^\\circ$.`,
        [a+c,b+c,180-a-b]);
    }
    return numeric('Nhận góc vuông do đường kính rồi dùng tổng hai góc đối',
      `Tứ giác $ABCD$ nội tiếp một đường tròn có đường kính $AC$. Biết $\\widehat{BAD}=${a+b}^\\circ$. Tính tổng $\\widehat{ABC}+\\widehat{BCD}$ theo độ.`,
      270-a-b,
      `Góc $ABC$ chắn nửa đường tròn, nên bằng $90^\\circ$. Góc $BCD$ đối góc $BAD$, có số đo $180^\\circ-${a+b}^\\circ=${180-a-b}^\\circ$. Cộng hai góc được $${270-a-b}^\\circ$.`,
      [180-a-b,90+a+b,270+a+b]);
  }

  function radicalSigns(r) {
    const a = int(r, 2, 6), b = a+int(r, 2, 7), d = int(r, 2, 7);
    return numeric('Giữ dấu khi lấy căn của hai bình phương chứa cùng một căn thức',
      `Cho $S=\\sqrt{(${a}-${b}\\sqrt{${d}})^2}+\\sqrt{(${a}+${b}\\sqrt{${d}})^2}$. Tính $S^2$.`,
      4*b*b*d,
      `Vì $${b}\\sqrt{${d}}\\gt ${a}$, căn thứ nhất bằng $${b}\\sqrt{${d}}-${a}$, căn thứ hai bằng $${a}+${b}\\sqrt{${d}}$. Do đó $S=${2*b}\\sqrt{${d}}$ và $S^2=${4*b*b*d}$.`,
      [4*a*a,b*b*d,4*b*b*d+4*a*a]);
  }

  function vieteShift(r, hard = false) {
    const a = int(r, 3, 9), b = a+int(r, 3, 9), k = int(r, 1, a-1);
    if (hard) {
      const sum = a+b-2*k, product = (a-k)*(b-k);
      const { n, d } = Q(sum*sum-2*product,product);
      return numeric('Dùng tổng và tích sau khi tịnh tiến để cộng hai tỉ số đảo nhau',
        `Hai nghiệm của $x^2-${a+b}x+${a*b}=0$ là $x_1,x_2$. Viết $${f('x_1-'+k,'x_2-'+k)}+${f('x_2-'+k,'x_1-'+k)}$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Đặt $u=x_1-${k}$, $v=x_2-${k}$. Từ Viète, $u+v=${sum}$ và $uv=${product}\\ne0$. Khi đó $u/v+v/u=((u+v)^2-2uv)/(uv)=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
        [n,d,sum+product]);
    }
    return numeric('Tính tích hai biểu thức chứa nghiệm bằng hệ thức Viète',
      `Gọi $x_1,x_2$ là hai nghiệm của $x^2-${a+b}x+${a*b}=0$. Tính $(x_1+${k})(x_2+${k})$.`,
      (a+k)*(b+k),
      `Khai triển được $x_1x_2+${k}(x_1+x_2)+${k*k}$. Hệ thức Viète cho tích $${a*b}$ và tổng $${a+b}$. Thay vào được $${(a+k)*(b+k)}$.`,
      [a*b,a*b+k*k,(a-k)*(b-k)]);
  }

  function arcPath(r) {
    const R = int(r, 2, 9), p = int(r, 2, 7), q = int(r, 2, 8);
    const total = p+q;
    const { n, d } = Q(2*R*total,2*p+total);
    return numeric('So sánh hai đường đi theo hai cung có chung đầu mút',
      `Trên đường tròn bán kính $${R}$ cm, hai điểm $A,B$ chia đường tròn thành hai cung có tỉ số độ dài $${p}$ trên $${total+p}$. Hiệu độ dài hai cung bằng $t\\pi$ cm. Viết $t$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Cả đường tròn dài $${2*R}\\pi$ cm và gồm $${2*p+total}$ phần bằng nhau theo tỉ số. Hiệu hai cung bằng $${total}$ phần, nên $t=${f(2*R*total,2*p+total)}$. Sau khi rút gọn, $m+n=${n+d}$.`,
      [2*R,total,2*R+total]);
  }

  function surveyedRamp(r, hard = false) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]);
    const k = int(r, 2, 6), h = int(r, 2, 9);
    if (hard) {
      const ratio = h%3+2;
      return numeric('Suy chiều dài dốc xuống qua độ cao của dốc lên',
        `Một đường đi gồm một dốc lên có hình chiếu ngang dài $${a*k}$ m, tiếp theo là một đoạn bằng rồi một dốc xuống. Dốc lên tạo với phương ngang góc nhọn có tang $${f(b,a)}$. Dốc xuống trở về độ cao ban đầu, có hình chiếu ngang dài $${ratio}$ lần độ chênh cao. Tính bình phương chiều dài dốc xuống theo m².`,
        (1+ratio*ratio)*(b*k)**2,
        `Tang cho độ cao tăng là $${a*k}\\cdot ${f(b,a)}=${b*k}$ m. Dốc xuống giảm đúng độ cao này, còn hình chiếu ngang dài $${ratio*b*k}$ m. Bình phương chiều dài dốc xuống là $${b*k}^2+${ratio*b*k}^2=${(1+ratio*ratio)*(b*k)**2}$ m².`,
        [(b*k)**2,(ratio*b*k)**2,((ratio+1)*b*k)**2]);
    }
    return numeric('Tính độ cao quan sát qua góc nâng rồi cộng cao độ của mắt',
      `Người quan sát có mắt ở độ cao $${h/2}$ m. Hình chiếu của mắt trên đất cách chân cột $${a*k}$ m. Côsin của góc nâng tới đỉnh cột bằng $${f(a,c)}$. Mặt đất nằm ngang. Tính độ cao của đỉnh cột theo m.`,
      b*k+h/2,
      `Trong tam giác vuông theo đường ngắm, cạnh kề dài $${a*k}$ m nên cạnh huyền dài $${c*k}$ m. Cạnh đối dài $\\sqrt{${(c*k)**2}-${(a*k)**2}}=${b*k}$ m. Cộng độ cao của mắt được $${b*k+h/2}$ m.`,
      [b*k,c*k,b*k-h/2]);
  }

  function sampleCorrection(r, hard = false) {
    const a = int(r, 8, 18), b = int(r, 7, 16), c = int(r, 6, 13);
    if (hard) {
      const changed = int(r, 2, 5);
      const { n, d } = Q(a+b+changed,a+b+c);
      return numeric('Tính xác suất từ bảng tần số sau khi đổi nhãn một nhóm',
        `Một hộp có $${a}$ thẻ ghi $0$, $${b}$ thẻ ghi $1$ và $${c}$ thẻ ghi $2$. Đổi chữ trên $${changed}$ thẻ ghi $2$ thành $0$. Rút ngẫu nhiên một thẻ từ hộp. Xác suất rút được thẻ ghi $0$ hoặc $1$ là phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Có $${a+b+c}$ thẻ. Đổi nhãn không đổi tổng số thẻ và làm nhóm $0$ tăng $${changed}$. Có $${a+changed}+${b}=${a+b+changed}$ thẻ thuận lợi. Rút gọn xác suất $${f(a+b+changed,a+b+c)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
        [n,d,a+b+c+1]);
    }
    const { n, d } = Q(a+c,a+b+c);
    return numeric('Đọc biến cố đối khi lấy ngẫu nhiên một thẻ từ ba nhóm',
      `Có $${a}$ thẻ đỏ, $${b}$ thẻ xanh và $${c}$ thẻ vàng. Rút ngẫu nhiên một thẻ. Xác suất thẻ không xanh là phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Có $${a+c}$ thẻ không xanh trong $${a+b+c}$ thẻ. Xác suất bằng $${f(a+c,a+b+c)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
      [n,d,b]);
  }

  function reversedNumber(r) {
    const a = int(r, 2, 8), b = int(r, 1, a-1);
    return numeric('Lập hệ từ phép đảo chữ số rồi kiểm tra điều kiện của số có hai chữ số',
      `Một số tự nhiên có hai chữ số. Đổi chỗ hai chữ số được một số nhỏ hơn số ban đầu $${9*(a-b)}$. Tổng của hai số bằng $${11*(a+b)}$. Tìm số ban đầu.`,
      10*a+b,
      `Gọi chữ số hàng chục, hàng đơn vị là $x,y$. Theo hiệu, $9(x-y)=${9*(a-b)}$. Theo tổng, $11(x+y)=${11*(a+b)}$. Suy ra $x-y=${a-b}$, $x+y=${a+b}$. Giải được $x=${a}$, $y=${b}$, phù hợp điều kiện của chữ số. Số ban đầu là $${10*a+b}$.`,
      [10*b+a,a+b,10*a-b]);
  }

  return {
    'g9/linear-inequalities-one-unknown': { VDC: orderRange },
    'g9/intro-to-circles': { VD: circleCenters, VDC: (r) => circleCenters(r, true) },
    'g9/arcs-and-chords': { VDC: crossedChords },
    'g9/quadratic-equations': { VD: quadraticRoots, VDC: (r) => quadraticRoots(r, true) },
    'g9/g9-equation-word-problems': { VDC: arrangedChairs },
    'g9/event-probability-experiments': { VDC: parityRoll },
    'g9/circumcircle-incircle': { VDC: twoRadii },
    'g9/cyclic-quadrilaterals': { VD: cyclicDiagonal, VDC: (r) => cyclicDiagonal(r, true) },
    'g9/review-radical-expressions': { VDC: radicalSigns },
    'g9/review-quadratic-vieta': { VD: vieteShift, VDC: (r) => vieteShift(r, true) },
    'g9/review-circle-geometry': { VDC: arcPath },
    'g9/review-right-triangle-real-life': { VD: surveyedRamp, VDC: (r) => surveyedRamp(r, true) },
    'g9/review-statistics-probability-g9': { VD: sampleCorrection, VDC: (r) => sampleCorrection(r, true) },
    'g9/practice-paper-grade10-2': { VDC: reversedNumber }
  };
};
