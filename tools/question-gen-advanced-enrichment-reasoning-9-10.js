'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function productionRates(r, hard = false) {
    const a = int(r, 4, 12), b = int(r, 3, 9);
    if (hard) {
      const short = int(r, 1, 3), long = short + int(r, 1, 4);
      const first = long*a+short*b, second = short*a+long*b;
      return numeric('Khôi phục hai tốc độ từ hai ca làm việc đổi chéo thời lượng',
        `Hai máy A và B có năng suất không đổi. Ngày thứ nhất, máy A chạy $${long}$ giờ và máy B chạy $${short}$ giờ, làm được tổng cộng $${first}$ sản phẩm. Ngày thứ hai, hai máy đổi thời lượng cho nhau và làm được tổng cộng $${second}$ sản phẩm. Nếu chỉ dùng máy B trong $${long+1}$ giờ thì được bao nhiêu sản phẩm?`,
        b*(long+1),
        `Gọi năng suất mỗi giờ của A và B lần lượt là $x,y$. Cộng hai phương trình được $(${long}+${short})(x+y)=${first+second}$, nên $x+y=${a+b}$. Thế vào $${short}x+${long}y=${second}$ được $${long-short}y=${(long-short)*b}$, suy ra $y=${b}$. Máy B làm được $${b}\\cdot ${long+1}=${b*(long+1)}$ sản phẩm.`,
        [b*long, a*(long+1), b+long+1]);
    }
    const transferred = int(r, 1, 3), first = a + 6, second = b + first + 2*transferred;
    return numeric('Lập hệ từ tổng hai lượng và chênh lệch sau khi chuyển',
      `Hai thùng có tổng cộng $${first+second}$ lít nước. Sau khi chuyển $${transferred}$ lít từ thùng thứ hai sang thùng thứ nhất, thùng thứ hai vẫn nhiều hơn thùng thứ nhất $${b}$ lít. Ban đầu thùng thứ nhất có bao nhiêu lít?`,
      first,
      `Gọi lượng nước ban đầu là $x,y$. Ta có $x+y=${first+second}$ và $(y-${transferred})-(x+${transferred})=${b}$. Do đó $y-x=${b+2*transferred}$. Lấy tổng trừ hiệu rồi chia đôi được $x=${first}$.`,
      [first+transferred, second, first-transferred]);
  }

  function systemElimination(r, hard = false) {
    if (hard) {
      const u = int(r, 2, 8), v = u + int(r, 1, 6), k = int(r, 2, 9);
      return numeric('Phân biệt hai trường hợp định thức bằng không khi khử ẩn',
        `Cho hệ $\\begin{cases} mx+y=${k},\\\\ (${u+v}m-${u*v})x+my=${u*k}.\\end{cases}$ Tìm giá trị của $m$ để hệ vô nghiệm.`,
        v,
        `Nhân phương trình đầu với $m$ rồi trừ phương trình thứ hai, được $(m-${u})(m-${v})x=${k}(m-${u})$. Với $m=${u}$, phương trình này luôn đúng nên hệ có vô số nghiệm. Với $m=${v}$, vế trái bằng $0$ và vế phải khác $0$, nên hệ vô nghiệm. Các giá trị khác cho đúng một $x$ rồi xác định duy nhất $y$.`,
        [u, u+v, u*v]);
    }
    const a = int(r, 3, 10), b = int(r, 1, 7);
    const first = 3*a+2*b, second = 2*a-3*b;
    return numeric('Khử mẫu trước khi khử ẩn trong hệ phương trình',
      `Cho hệ $\\begin{cases} \\dfrac{x}{2}+\\dfrac{y}{3}=${first},\\\\ \\dfrac{x}{3}-\\dfrac{y}{2}=${second}.\\end{cases}$ Tính $x+y$.`,
      6*(a+b),
      `Nhân hai phương trình với $6$ được $3x+2y=${6*first}$ và $2x-3y=${6*second}$. Nhân tiếp hai vế của phương trình đầu với $3$ và hai vế của phương trình sau với $2$ rồi cộng, được $13x=${78*a}$. Suy ra $x=${6*a}$ và $y=${6*b}$, tổng bằng $${6*(a+b)}$.`,
      [a+b,6*a,6*(a-b)]);
  }

  function orderedCodes(r) {
    const a = int(r, 5, 9), b = int(r, a+1, 13), invalid = int(r, 1, 3);
    const evens = Math.floor(b/2)-Math.floor((a-1)/2);
    const active = b-a+1;
    const zeroLast = active*(active-1), zeroMiddle = evens*(active-1);
    return numeric('Chia không gian mẫu theo vị trí của thẻ số 0',
      `Một bộ thẻ có thẻ ghi $0$ và các thẻ mang nhãn từ $${a}$ đến $${b}$, mỗi nhãn có một thẻ. Rút lần lượt ba thẻ không hoàn lại để tạo một bộ ba có thứ tự. Có bao nhiêu kết quả có thẻ $0$, thẻ đầu khác $0$ và thẻ cuối mang số chẵn?`,
      zeroLast+zeroMiddle,
      `Có $${active}$ thẻ khác $0$, trong đó $${evens}$ thẻ mang số chẵn. Nếu $0$ đứng cuối, hai vị trí trước có $${active}\\cdot ${active-1}=${zeroLast}$ cách. Nếu $0$ đứng giữa, chọn thẻ chẵn cuối trước rồi chọn thẻ đầu, có $${evens}\\cdot ${active-1}=${zeroMiddle}$ cách. Tổng cộng $${zeroLast+zeroMiddle}$ kết quả.`,
      [zeroLast, zeroMiddle, zeroLast+zeroMiddle+invalid]);
  }

  function coneDisplacement(r) {
    const u = int(r, 2, 9), scale = int(r, 2, 4), rise = int(r, 1, 5);
    const height = 3*scale*scale*rise, initial = height + int(r, 2, 11);
    return numeric('Dùng lượng nước dâng trong bình trụ để tính chiều cao vật hình nón',
      `Bình trụ thẳng đứng có bán kính đáy $${u*scale}$ cm. Ban đầu mực nước cao $${initial}$ cm. Đặt chìm hoàn toàn một khối nón đặc có bán kính đáy $${u}$ cm vào bình. Nước không tràn và mực nước tăng lên $${rise}$ cm. Tính chiều cao khối nón theo cm.`,
      height,
      `Vật chìm hoàn toàn chiếm thể tích bằng phần nước dâng, tức $\\pi\\cdot ${u*scale}^2\\cdot ${rise}$ cm³. Gọi chiều cao khối nón là $h$, thể tích nón là $\\dfrac{1}{3}\\pi\\cdot ${u}^2h$. Cho hai biểu thức bằng nhau, được $h=3\\cdot (${u*scale}:${u})^2\\cdot ${rise}=${height}$ cm.`,
      [height/3, 3*scale*rise, initial+rise]);
  }

  function obtuseRatio(r, hard = false) {
    const [p,q,d] = pick(r, [[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17],
      [7,24,25],[24,7,25],[20,21,29],[21,20,29],[9,40,41],[40,9,41],[12,35,37],[35,12,37],
      [11,60,61],[60,11,61],[28,45,53],[45,28,53],[16,63,65],[63,16,65]]);
    if (hard) {
      const weight = int(r, 1, 4);
      const {n,d:denominator} = Q(q*q+weight*p*q,d*d);
      return numeric('Dùng tang của góc tù để tính biểu thức chứa góc bù',
        `Góc $\\alpha$ là góc tù và $\\tan\\alpha=-${f(p,q)}$. Đặt $\\beta=180^\\circ-\\alpha$. Viết $\\cos^2\\beta-${weight}\\sin\\beta\\cos\\alpha$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
        n+denominator,
        `Từ $\\tan\\alpha=-${f(p,q)}$ và $\\sin^2\\alpha+\\cos^2\\alpha=1$, với $\\sin\\alpha\\gt0$ và $\\cos\\alpha\\lt0$, suy ra $\\sin\\alpha=${f(p,d)}$, $\\cos\\alpha=-${f(q,d)}$. Vì $\\beta$ bù $\\alpha$, $\\sin\\beta=${f(p,d)}$ và $\\cos\\beta=${f(q,d)}$. Thế vào biểu thức được $${f(q*q+weight*p*q,d*d)}=${f(n,denominator)}$, cho $m+n=${n+denominator}$.`,
        [n, denominator, q*q+d*d]);
    }
    const {n,d:denominator} = Q(q,p);
    return numeric('Tìm độ lớn của tang từ sin của một góc tù',
      `Cho góc tù $\\alpha$ có $\\sin\\alpha=${f(p,d)}$. Viết $-1/\\tan\\alpha$ dưới dạng phân số dương tối giản $m/n$. Tính $m+n$.`,
      n+denominator,
      `Vì $\\alpha$ tù, $\\cos\\alpha=-\\sqrt{1-\\sin^2\\alpha}=-${f(q,d)}$. Do đó $-1/\\tan\\alpha=-\\cos\\alpha/\\sin\\alpha=${f(n,denominator)}$, và $m+n=${n+denominator}$.`,
      [n, denominator, d]);
  }

  function workshopLimit(r) {
    const a = int(r, 3, 12), b = int(r, 2, 11);
    const first = 2*a+b, second = a+2*b;
    return numeric('Chứng minh điểm tối đa bằng cách cộng hai bất phương trình nguồn lực',
      `Một xưởng có $${first}$ tấm bìa và $${second}$ cuộn dây. Bộ A dùng $2$ tấm bìa và $1$ cuộn dây, được $4$ điểm. Bộ B dùng $1$ tấm bìa và $2$ cuộn dây, được $5$ điểm. Có thể đạt nhiều nhất bao nhiêu điểm?`,
      4*a+5*b,
      `Với $x$ bộ A và $y$ bộ B, ta có $2x+y\\le ${first}$, $x+2y\\le ${second}$. Nhân bất phương trình thứ hai với $2$ rồi cộng với bất phương trình đầu, được $4x+5y\\le ${first+2*second}$. Chọn $x=${a}$, $y=${b}$ dùng đúng hai lượng vật liệu và đạt cận trên này.`,
      [first+second, 5*a+4*b, 4*a+5*b+1]);
  }

  function twoPreimages(r) {
    const cut = int(r, 1, 10), lower = int(r, -10, 4), gap = int(r, 3, 19);
    const upper = lower+gap, tail = lower < 0 ? String(lower) : '+' + lower;
    const head = upper < 0 ? String(upper) : '+' + upper;
    return numeric('Tìm giá trị có hai hoành độ cho cùng một giá trị từ giao hai miền giá trị',
      `Cho $f(x)=\\begin{cases} 2(x-${cut})${head}, & x\\le ${cut},\\\\ 3(x-${cut})${tail}, & x\\gt ${cut}.\\end{cases}$, với $x$ nhận giá trị thực. Có bao nhiêu số nguyên $y$ để phương trình $f(x)=y$ có đúng hai nghiệm phân biệt?`,
      gap,
      `Nhánh thứ nhất tăng từ các giá trị thấp tùy ý đến $${upper}$, lấy cả giá trị cuối. Nhánh thứ hai tăng từ cận dưới $${lower}$ mà không lấy giá trị đó. Mỗi nhánh cho nhiều nhất một nghiệm. Có đủ hai nghiệm đúng khi $${lower}\\lt y\\le ${upper}$. Khoảng này có $${gap}$ số nguyên.`,
      [gap+1, gap-1, upper-lower+2]);
  }

  function chordOfCircle(r) {
    const [p,q,R] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]);
    const k = int(r, 1, 4), cx = int(r, -7, 8), cy = int(r, -6, 7);
    return numeric('Khôi phục đường tròn từ đường kính rồi tính độ dài một dây',
      `Đường tròn có đường kính $AB$ với $A(${cx-p*k};${cy-q*k})$ và $B(${cx+p*k};${cy+q*k})$. Đường thẳng $y=${cy+p*k}$ cắt đường tròn tại hai điểm. Tính khoảng cách giữa hai điểm đó.`,
      2*q*k,
      `Tâm là trung điểm $I(${cx};${cy})$ của $AB$, bán kính $IA=\\sqrt{(${p*k})^2+(${q*k})^2}=${R*k}$. Đường thẳng đã cho cách tâm $${p*k}$. Nửa dây cung có độ dài $\\sqrt{(${R*k})^2-(${p*k})^2}=${q*k}$. Vậy dây cung dài $${2*q*k}$.`,
      [q*k, 2*p*k, 2*R*k]);
  }

  return {
    'g9/simultaneous-equation-problems': { VD: productionRates, VDC: (r) => productionRates(r, true) },
    'g9/solving-simultaneous-equations': { VD: systemElimination, VDC: (r) => systemElimination(r, true) },
    'g9/random-experiments-sample-space': { VDC: orderedCodes },
    'g9/cylinders-and-cones': { VDC: coneDisplacement },
    'g10/trig-ratios-0-180': { VD: obtuseRatio, VDC: (r) => obtuseRatio(r, true) },
    'g10/linear-inequality-two-variables': { VDC: workshopLimit },
    'g10/functions': { VDC: twoPreimages },
    'g10/circles': { VDC: chordOfCircle }
  };
};
