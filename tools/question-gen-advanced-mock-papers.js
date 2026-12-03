'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function parabolaArea(r, inverse = false) {
    const p = int(r, 2, 8), q = p + int(r, 1, 6);
    const scale = int(r, 1, 4), intercept = scale * p * q, slope = scale * (q - p);
    const equation = `Parabol $y=${scale}x^2$ cắt đường thẳng $y=${slope}x+${intercept}$ tại hai điểm $A,B$.`;
    if (inverse) {
      return numeric('Tính diện tích từ các giao điểm của parabol và đường thẳng',
        equation + ' Gọi $O$ là gốc tọa độ. Tính diện tích tam giác $OAB$.',
        intercept * (p + q) / 2,
        `Phương trình hoành độ giao điểm là $${scale}(x+${p})(x-${q})=0$, cho hai hoành độ $-${p}$ và $${q}$. Giao điểm của đường thẳng với trục tung là $I(0;${intercept})$ và nằm giữa $A,B$. Diện tích $OAB$ bằng tổng diện tích $OAI$ và $OIB$. Dùng đáy chung $OI=${intercept}$ và chiều cao lần lượt $${p}$, $${q}$, ta được $${f(intercept*(p+q),2)}$.`,
        [intercept * (p + q), intercept * (q - p) / 2, intercept]);
    }
    return numeric('Tính tổng hai hoành độ giao điểm bằng phương trình bậc hai',
      equation + ' Tính tổng hai hoành độ giao điểm.',
      q - p,
      `Cho hai biểu thức của $y$ bằng nhau, được $${scale}x^2-${slope}x-${intercept}=0$. Hệ thức Viète cho tổng hai nghiệm bằng $${slope}:${scale}=${q-p}$.`,
      [p + q, p*q, p-q]);
  }

  function tangentPair(r, inverse = false) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 12);
    const context = `Từ điểm $M$ ngoài đường tròn tâm $O$ bán kính $${a*k}$ cm, kẻ hai tiếp tuyến $MA,MB$ với $A,B$ là các tiếp điểm. Biết $OM=${c*k}$ cm.`;
    if (inverse) {
      return numeric('Tính khoảng cách hai tiếp điểm từ diện tích tam giác vuông',
        context + ` Nếu $AB$ tính bằng xentimét, giá trị của $${c}\\cdot AB$ bằng bao nhiêu?`,
        2*a*b*k,
        `Hai cạnh $OA$ và $MA$ vuông góc, nên $MA=\\sqrt{${(c*k)**2}-${(a*k)**2}}=${b*k}$ cm. Vì $OA=OB$ và $MA=MB$, đường $OM$ là trung trực của $AB$. Gọi $H$ là giao điểm. Tính diện tích $OAM$ theo hai cách, được $AH\\cdot OM=OA\\cdot MA$. Suy ra $AB=2AH=${f(2*a*b*k,c)}$ cm. Vậy $${c}\\cdot AB=${2*a*b*k}$.`,
        [a*b*k, 2*b*c*k, 2*a*c*k]);
    }
    return numeric('Tìm chu vi tứ giác tạo bởi hai bán kính và hai tiếp tuyến',
      context + ' Tính chu vi tứ giác $OAMB$ theo xentimét.',
      2 * (a+b) * k,
      `Vì $OA\\perp MA$, định lí Pythagore cho $MA=${b*k}$ cm. Hai tiếp tuyến từ $M$ bằng nhau, nên $MB=${b*k}$ cm. Cộng với hai bán kính cho chu vi $2(${a*k}+${b*k})=${2*(a+b)*k}$ cm.`,
      [2*b*k, (a+b)*k, 2*(a+c)*k]);
  }

  function travelTimes(r, inverse = false) {
    const p = int(r, 2, 5), q = p + int(r, 1, 3), k = int(r, 4, 10);
    const km = p * q * k, difference = (q-p)*k;
    if (inverse) {
      return numeric('Khôi phục vận tốc từ hiệu thời gian và hiệu vận tốc',
        `Hai xe đi hết cùng một quãng đường dài $${km}$ km. Xe nhanh chạy nhanh hơn xe chậm $${difference}$ km/h và đến sớm hơn $${q-p}$ giờ, vì hai xe xuất phát cùng lúc và giữ vận tốc không đổi. Tính tổng hai vận tốc theo km/h.`,
        (p + q) * k,
        `Gọi vận tốc chậm là $v>0$. Hiệu hai thời gian cho $${f(km,'v')}-${f(km,'v+'+difference)}=${q-p}$. Quy đồng, được $v(v+${difference})=${p*q*k*k}$. Phân tích thành $(v-${p*k})(v+${q*k})=0$. Lấy nghiệm dương $v=${p*k}$, suy ra vận tốc nhanh là $${q*k}$ và tổng là $${(p+q)*k}$ km/h.`,
        [p*k, q*k, (p+q)*(k+1)]);
    }
    return numeric('Tính hiệu thời gian từ quãng đường chung và hai vận tốc',
      `Hai xe đi hết cùng một quãng đường dài $${km}$ km với vận tốc lần lượt là $${p*k}$ km/h và $${q*k}$ km/h. Thời gian xe chậm đi nhiều hơn bao nhiêu phút?`,
      60 * (q-p),
      `Chia quãng đường cho vận tốc, hai thời gian lần lượt là $${q}$ và $${p}$ giờ. Hiệu bằng $${q-p}$ giờ hay $${60*(q-p)}$ phút.`,
      [q-p,60*q,60*p]);
  }

  function cubicParameter(r, reverse = false) {
    const a = int(r, 2, 8), b = int(r, 2, 8), h = int(r, 1, 7), c = 4 * b + int(r, 1, 7);
    if (reverse) {
      return numeric('Khôi phục tỉ lệ giữa hai cực trị để tìm một tham số',
        `Cho $f(x)=${a}(x-${h})^3-m(x-${h})+${c}$. Đồ thị có hai điểm cực trị với hiệu hoành độ bằng $${2*b}$. Tính độ chênh giữa hai tung độ cực trị.`,
        4*a*b**3,
        `Đạo hàm $f'(x)=${3*a}(x-${h})^2-m$. Hai hoành độ cực trị đối xứng qua $x=${h}$ nên $x-${h}$ lần lượt là $-${b}$ và $${b}$. Suy ra $m=${3*a*b*b}$. Thay vào hàm số, các tung độ bằng $${c}+${2*a*b**3}$ và $${c}-${2*a*b**3}$. Hiệu giữa chúng bằng $${4*a*b**3}$.`,
        [2*a*b**3,4*a*b*b,2*a*b**3+c]);
    }
    return numeric('Tìm hoành độ cực đại từ dấu đạo hàm',
      `Cho $f(x)=${a}(x-${h})^3-${3*a*b*b}(x-${h})+${c}$. Tìm hoành độ điểm cực đại.`,
      h-b,
      `Đạo hàm bằng $${3*a}[(x-${h})^2-${b*b}]$. Nghiệm là $${h-b}$ và $${h+b}$. Tại nghiệm nhỏ, đạo hàm đổi dấu từ dương sang âm, nên hoành độ điểm cực đại là $${h-b}$.`,
      [h+b,h,-b]);
  }

  function areaParameter(r, reverse = false) {
    const a = int(r, 2, 6), p = int(r, 2, 7), q = p + int(r, 2, 8);
    const size = (q-p);
    if (reverse) {
      return numeric('Khôi phục hệ số từ diện tích hình phẳng giới hạn bởi parabol',
        `Hình phẳng giới hạn bởi trục hoành và đồ thị $y=m(x-${p})(${q}-x)$ trên $[${p};${q}]$, với $m>0$, có diện tích $${f(a*size**3,6)}$. Tìm $m$.`,
        a,
        `Đặt $t=x-${p}$. Trên đoạn mới $[0;${size}]$, hàm dưới dấu tích phân là $m(${size}t-t^2)$, không âm. Tích phân bằng $m\\left[${f(size,'2')}t^2-\\dfrac{t^3}{3}\\right]_0^{${size}}=${f(size**3,6)}m$. So với diện tích đã cho, được $m=${a}$.`,
        [a*size,a*size**2,size]);
    }
    return numeric('Tính tích phân bằng cách đổi về khoảng bắt đầu tại không',
      `Tính $6\\displaystyle\\int_{${p}}^{${q}}${a}(x-${p})(${q}-x)\\,\\mathrm dx$.`,
      a*size**3,
      `Đặt $t=x-${p}$, tích phân trở thành $${a}\\displaystyle\\int_0^{${size}}(${size}t-t^2)\\,\\mathrm dt=${f(a*size**3,6)}$. Nhân với $6$ được $${a*size**3}$.`,
      [a*size**2, 2*a*size**3, 3*a*size**3]);
  }

  function conditionalCounts(r) {
    const a = int(r, 3, 8), b = int(r, 4, 9), p = int(r, 2, 6), q = int(r, 2, 7);
    const { n,d } = Q(a*p, a*p+b*q);
    return numeric('Gộp tỉ lệ theo cỡ nhóm rồi tính xác suất có điều kiện',
      `Nhóm A có $${10*a}$ người, trong đó $${10*p}\\%$ hoàn thành thử thách. Nhóm B có $${10*b}$ người, trong đó $${10*q}\\%$ hoàn thành. Chọn ngẫu nhiên một người từ cả hai nhóm và biết rằng người đó đã hoàn thành thử thách. Xác suất người đó thuộc nhóm A là phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Nhóm A có $${a*p}$ người hoàn thành, nhóm B có $${b*q}$ người. Khi đã biết người được chọn hoàn thành, chỉ xét $${a*p+b*q}$ người, trong đó $${a*p}$ người thuộc A. Xác suất là $${f(a*p,a*p+b*q)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
      [a*p+b*q, a*p, 2*a*p+b*q]);
  }

  function planeSlice(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 9), u = int(r, 2, 6), v = int(r, 2, 9);
    const r2 = (c*k)**2, h = a*k;
    return numeric('Tìm diện tích mặt cắt của mặt cầu qua khoảng cách đến mặt phẳng',
      `Trong hệ $Oxyz$, mặt cầu có tâm $I(${u};${v};0)$, bán kính $${c*k}$. Mặt phẳng $x=${u+h}$ cắt mặt cầu theo một đường tròn có diện tích $S=m\\pi$. Tìm $m$.`,
      (b*k)**2,
      `Khoảng cách từ tâm đến mặt phẳng là $${h}$. Tâm đường tròn cắt là hình chiếu vuông góc của $I$. Nếu bán kính đường tròn cắt là $r$, định lí Pythagore cho $r^2=${r2}-${h*h}=${(b*k)**2}$. Vì $S=\\pi r^2$, suy ra $m=${(b*k)**2}$.`,
      [r2,h*h,r2+h*h]);
  }

  return {
    'g9/practice-paper-grade10-1': { VD: parabolaArea, VDC: (r) => parabolaArea(r, true) },
    'g9/practice-paper-grade10-2': { VD: tangentPair, VDC: (r) => tangentPair(r, true) },
    'g9/practice-paper-grade10-3': { VD: travelTimes, VDC: (r) => travelTimes(r, true) },
    'g12/practice-paper-thpt-1': { VD: cubicParameter, VDC: (r) => cubicParameter(r, true) },
    'g12/practice-paper-thpt-2': { VD: areaParameter, VDC: (r) => areaParameter(r, true) },
    'g12/practice-paper-thpt-3': { VDC: conditionalCounts },
    'g12/practice-paper-thpt-4': { VDC: planeSlice }
  };
};
