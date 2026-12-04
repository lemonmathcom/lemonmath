'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function planeDistance(r, hard = false) {
    const a = int(r, 3, 12), c = int(r, 4, 13), d = int(r, 3, 12);
    if (hard) {
      return numeric('Nhận ra mặt phẳng trung trực rồi kết hợp ba tam giác vuông',
        `Cho đoạn thẳng $AB$ dài $${2*a}$, trung điểm $M$. Hai điểm $C,D$ thỏa $CA=CB$, $DA=DB$ và $MC\\perp MD$. Biết $AC^2=${a*a+c*c}$, $BD^2=${a*a+d*d}$. Tính $CD^2$.`,
        c*c+d*d,
        `Hai tam giác cân $CAB$ và $DAB$ cho $MC\\perp AB$ và $MD\\perp AB$. Do $AB$ vuông góc hai đường cắt nhau trong mặt phẳng $(MCD)$, hai đoạn $MC,MD$ nằm trong mặt phẳng trung trực của $AB$. Theo Pythagore, $MC^2=AC^2-AM^2=${c*c}$ và $MD^2=BD^2-BM^2=${d*d}$. Dùng tiếp $MC\\perp MD$, ta có $CD^2=${c*c+d*d}$.`,
        [a*a+c*c+d*d, c*c+d*d+2*a*a, c*c+d*d+1]);
    }
    const height = 2*(a+c);
    return numeric('Dùng đường trung bình để dựng đoạn vuông góc với mặt phẳng',
      `Cho hình chóp $S.ABC$ có $SA\\perp(ABC)$ và $SA=${height}$ cm. Gọi $M$ là trung điểm $SB$. Tính khoảng cách từ $M$ đến mặt phẳng $(ABC)$ theo cm.`,
      height/2,
      `Gọi $N$ là trung điểm $AB$. Đường trung bình $MN$ của tam giác $SAB$ song song với $SA$, nên vuông góc với $(ABC)$. Vì $N$ thuộc $(ABC)$, khoảng cách cần tìm là $MN=SA/2=${height/2}$ cm.`,
      [height, height-2, height+1]);
  }

  function slopeChange(r, hard = false) {
    const a = int(r, 2, 7), b = int(r, 1, 9), k = int(r, 2, 6);
    if (hard) {
      const h = int(r, 1, 11), u = int(r, 2, 8), slope = 2*b+12*a*u*u;
      return numeric('Dùng đạo hàm cấp hai để nối hai tiếp tuyến của đồ thị đạo hàm',
        `Cho $f(x)=${a}(x-${h})^4+${b}(x-${h})^2+${k}x$. Đồ thị $y=f'(x)$ có hai tiếp tuyến cùng hệ số góc $${slope}$. Tính khoảng cách giữa hai hoành độ tiếp điểm.`,
        2*u,
        `Hệ số góc của tiếp tuyến với đồ thị $f'$ bằng $f''(x)=${12*a}(x-${h})^2+${2*b}$. Đặt bằng $${slope}$ cho $(x-${h})^2=${u*u}$. Hai hoành độ là $${h-u}$ và $${h+u}$, chênh nhau $${2*u}$.`,
        [u, u*u, 2*u+1]);
    }
    return numeric('Tính đạo hàm cấp hai của tổng một hàm lượng giác và một đa thức',
      `Cho $f(x)=${a}\\cos(${k}x)+${b}x^2$. Tính $f''(${f('\\pi',k)})$.`,
      a*k*k+2*b,
      `Lấy đạo hàm hai lần được $f''(x)=-${a*k*k}\\cos(${k}x)+${2*b}$. Tại $x=${f('\\pi',k)}$, côsin bằng $\\cos\\pi=-1$. Kết quả là $${a*k*k}+${2*b}=${a*k*k+2*b}$.`,
      [2*b-a*k*k, a*k+2*b, a*k*k+b]);
  }

  function reciprocalBases(r) {
    const a = int(r, 2, 11), b = a + 1, scale = int(r, 2, 7);
    const p = (b*b-a*a)*scale, q = 2*a*b*scale, hyp = (a*a+b*b)*scale;
    return numeric('Quy hai cơ số nghịch đảo về chung một cơ số rồi lọc nghiệm theo điều kiện',
      `Giải phương trình $\\log_{${q}}(x-${p})-\\log_{${f(1,q)}}(x+${p})=2$. Tìm nghiệm thực $x$.`,
      hyp,
      `Điều kiện xác định là $x\\gt${p}$. Đổi cơ số, $\\log_{${f(1,q)}}(x+${p})=-\\log_{${q}}(x+${p})$. Tổng hai lôgarit cùng cơ số cho $(x-${p})(x+${p})=${q}^2$, nên $x^2=${p}^2+${q}^2=${hyp*hyp}$. Chỉ $x=${hyp}$ thỏa điều kiện.`,
      [-hyp, p+q, q-p]);
  }

  function fractionalPowers(r) {
    const s = int(r, 2, 5), t = s+int(r, 1, 3), p = int(r, 1, 4), q = int(r, 1, t-1);
    const cut = Math.ceil(s*(p*t+q)/t), lo = cut-int(r, 2, 5), hi = cut+int(r, 2, 7);
    return numeric('Đếm số mũ nguyên bằng tính đơn điệu khi cơ số nằm giữa 0 và 1',
      `Cho $0\\lt a\\lt1$. Có bao nhiêu số nguyên $m$ từ $${lo}$ đến $${hi}$, kể cả hai đầu mút, để $\\sqrt[${s}]{a^m}\\,a^{-${p}}\\le \\sqrt[${t}]{a^{${q}}}$?`,
      hi-cut+1,
      `Viết hai vế thành $a^{m/${s}-${p}}$ và $a^{${f(q,t)}}$. Cơ số nằm giữa $0$ và $1$ nên phải có $m/${s}-${p}\\ge ${f(q,t)}$, tức $m\\ge ${s}(${p}+${f(q,t)})$. Số nguyên nhỏ nhất thỏa mãn là $${cut}$. Từ $${cut}$ đến $${hi}$ có $${hi-cut+1}$ số nguyên.`,
      [hi-cut, cut-lo, hi-lo+1]);
  }

  function intervalOptimum(r, hard = false) {
    const a = int(r, 5, 15), c = int(r, 3, 9);
    if (hard) {
      const side = 2*a, volume = side**3/2, copies = int(r, 2, 6);
      return numeric('Lập hàm diện tích từ thể tích cố định để thiết kế hộp ít vật liệu nhất',
        `Cần làm $${copies}$ hộp chữ nhật giống hệt nhau, không nắp, đáy vuông và thể tích mỗi hộp bằng $${volume}$ cm³. Bỏ qua mép dán. Tổng diện tích vật liệu nhỏ nhất để làm cả lô hộp là bao nhiêu cm²?`,
        copies*3*side*side,
        `Gọi cạnh đáy là $x\\gt0$. Chiều cao là $${f(volume,'x^2')}$, diện tích là $S(x)=x^2+${f(4*volume,'x')}$. Vì $S'(x)=2(x^3-${side**3})/x^2$, hàm giảm trước $x=${side}$ và tăng sau đó. Tại $x=${side}$, chiều cao bằng $${a}$ cm và diện tích là $${side}^2+4\\cdot ${a}\\cdot ${side}=${3*side*side}$ cm² cho mỗi hộp. Tổng cả lô là $${copies}\\cdot ${3*side*side}=${copies*3*side*side}$ cm².`,
        [3*side*side, copies*2*side*side, copies*4*side*side]);
    }
    const left = int(r, 1, 4), right = int(r, 5, 9);
    const maximum = c+right*right;
    return numeric('So sánh hai đầu mút với điểm dừng để tìm giá trị lớn nhất',
      `Tìm giá trị lớn nhất của $f(x)=x^2-${2*a}x+${a*a+c}$ trên đoạn $[${a-left};${a+right}]$.`,
      maximum,
      `Có $f'(x)=2(x-${a})$, suy ra điểm dừng là $x=${a}$ với $f(${a})=${c}$. Tại hai đầu mút, giá trị lần lượt là $${c}+${left}^2=${c+left*left}$ và $${c}+${right}^2=${maximum}$. Lớn nhất là $${maximum}$.`,
      [c,c+left*left,maximum+1]);
  }

  function spaceAngles(r, hard = false) {
    const p = int(r, 2, 9), q = int(r, 2, 9), h = int(r, 2, 8), t = int(r, 1, 7);
    if (hard) {
      const ratio = Q(t*t,t*t+p*p+q*q);
      return numeric('Tìm hai tham số khi biết sin bình phương của góc giữa đường thẳng và mặt phẳng',
        `Đường thẳng $d$ có vectơ chỉ phương $(m-${h};${p};${q})$. Gọi $\\varphi$ là góc giữa $d$ và mặt phẳng $x=0$. Có hai giá trị thực của $m$ thỏa $\\sin^2\\varphi=${f(ratio.n,ratio.d)}$. Tính tích của hai giá trị đó.`,
        h*h-t*t,
        `Mặt phẳng có vectơ pháp tuyến $(1;0;0)$. Theo công thức góc giữa đường thẳng và mặt phẳng, $\\sin^2\\varphi=${f('(m-'+h+')^2','(m-'+h+')^2+'+(p*p+q*q))}$. Viết phân số đã cho là $${f(t*t,t*t+p*p+q*q)}$. Nhân chéo và rút gọn, được $(m-${h})^2=${t*t}$. Tích hai nghiệm là $(${h}-${t})(${h}+${t})=${h*h-t*t}$.`,
        [h*h+t*t, 2*h, t*t]);
    }
    const dot = p*p+q*q, ratio = Q(dot,dot+t*t);
    return numeric('Tính bình phương côsin của góc giữa hai đường thẳng từ hai vectơ chỉ phương',
      `Hai đường thẳng có vectơ chỉ phương $(${p};${t};${q})$ và $(${p};0;${q})$. Gọi $\\varphi$ là góc giữa chúng. Viết $\\cos^2\\varphi$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      ratio.n+ratio.d,
      `Tích vô hướng bằng $${dot}$. Hai bình phương độ dài lần lượt là $${dot+t*t}$ và $${dot}$. Bình phương công thức côsin cho $\\cos^2\\varphi=${f(dot*dot,(dot+t*t)*dot)}=${f(ratio.n,ratio.d)}$. Vậy $m+n=${ratio.n+ratio.d}$.`,
      [ratio.n, ratio.d, dot+t*t]);
  }

  function pooledVariance(r) {
    const n = int(r, 7, 22), mean = int(r, 14, 28), delta = int(r, 1, 5);
    const va = 3*int(r, 1, 6), vb = 3*int(r, 3, 9), all = (va+2*vb)/3+2*delta*delta;
    return numeric('Khôi phục phương sai của một nhóm từ phương sai sau khi gộp',
      `Nhóm A có $${n}$ giá trị, trung bình $${mean}$ và phương sai $${va}$. Nhóm B có $${2*n}$ giá trị và trung bình $${mean+3*delta}$. Khi gộp hai nhóm, phương sai bằng $${all}$. Dùng phương sai với mẫu số bằng số giá trị trong nhóm. Tính phương sai của nhóm B.`,
      vb,
      `Trung bình chung là $${mean+2*delta}$. Khi đổi mốc từ trung bình riêng sang trung bình chung, bình phương độ lệch trung bình ở mỗi nhóm tăng thêm bình phương khoảng cách giữa hai mốc, vì tổng độ lệch quanh trung bình riêng bằng $0$. Vậy $${all}=\\dfrac{${va}+${4*delta*delta}+2(v+${delta*delta})}{3}$ với $v$ là phương sai nhóm B. Giải được $v=${vb}$.`,
      [all, va, vb+2*delta*delta]);
  }

  function geometricPartialSum(r) {
    const b = int(r, 2, 5), a = int(r, 2, 11), k = int(r, 4, 8);
    const goal = Q(a*(b**k-1),(b-1)*b**(k-1));
    return numeric('Suy công bội từ hai số hạng rồi tìm số số hạng tối thiểu để tổng đạt ngưỡng',
      `Một cấp số nhân gồm các số hạng dương, với $u_2=${f(a,b)}$ và $u_4=${f(a,b**3)}$. Tìm số nguyên dương nhỏ nhất $n$ sao cho $u_1+u_2+\\cdots+u_n\\ge ${f(goal.n,goal.d)}$.`,
      k,
      `Ta có $q^2=u_4/u_2=${f(1,b*b)}$, nên $q=${f(1,b)}$ và $u_1=${a}$. Tổng $n$ số hạng là $${a}(1-(${f(1,b)})^n)/(1-${f(1,b)})$. Với $n=${k}$, tổng bằng đúng $${f(goal.n,goal.d)}$. Vì mỗi số hạng dương, tổng trước đó nhỏ hơn ngưỡng. Vậy $n$ nhỏ nhất là $${k}$.`,
      [k-1,k+1,2*k]);
  }

  return {
    'g11/line-perpendicular-plane': { VD: planeDistance, VDC: (r) => planeDistance(r, true) },
    'g11/second-derivative': { VD: slopeChange, VDC: (r) => slopeChange(r, true) },
    'g11/exp-log-equations': { VDC: reciprocalBases },
    'g11/real-exponents': { VDC: fractionalPowers },
    'g12/max-min-values': { VD: intervalOptimum, VDC: (r) => intervalOptimum(r, true) },
    'g12/angle-formulas-space': { VD: spaceAngles, VDC: (r) => spaceAngles(r, true) },
    'g12/review-statistics-probability': { VDC: pooledVariance },
    'g12/review-trig-exp-log-sequences': { VDC: geometricPartialSum }
  };
};
