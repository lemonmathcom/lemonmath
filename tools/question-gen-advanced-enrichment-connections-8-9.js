'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function polynomialSwap(r, hard = false) {
    const a = int(r, 2, 8), b = int(r, 2, 9), u = int(r, 2, 7), v = u+int(r, 1, 5);
    if (hard) {
      return numeric('Dùng đổi chỗ hai biến để triệt tiêu hạng tử chung',
        `Cho $P(x,y)=${a}x^2y-${b}xy^2+${a+b}(x+y)$. Tính $P(${v},${u})-P(${u},${v})$.`,
        (a+b)*u*v*(v-u),
        `Hạng tử $${a+b}(x+y)$ giữ nguyên khi đổi chỗ hai biến nên bị triệt tiêu. Phần còn lại là $(${a}+${b})\\cdot ${v}\\cdot ${u}\\cdot(${v}-${u})=${(a+b)*u*v*(v-u)}$.`,
        [(a-b)*u*v*(v-u), (a+b)*u*v*(v+u), a*u*v*(v-u)]);
    }
    return numeric('Thu gọn đa thức theo các đơn thức cùng bậc trước khi thay số',
      `Cho $P(x,y)=${a}xy+${b}x^2-${a+1}yx-${b}x^2+${v}y$. Tính $P(${u},${a})$.`,
      a*(v-u),
      `Hai hạng tử chứa $x^2$ triệt tiêu. Hai hạng tử chứa $xy$ gộp thành $-xy$. Do đó $P(x,y)=-xy+${v}y$ và $P(${u},${a})=(${v}-${u})\\cdot ${a}=${a*(v-u)}$.`,
      [a*v,a*(u+v),v-u]);
  }

  function quadrilateralAngles(r, hard = false) {
    const a = int(r, 58, 84), b = int(r, 25, 50);
    if (hard) {
      const c = int(r, 27, 42), d = int(r, 36, 55);
      return numeric('Ghép tổng góc của hai tam giác để tìm góc do đường chéo chia tại đỉnh',
        `Tứ giác lồi $ABCD$ có $\\widehat{ABC}=${a}^\\circ$, $\\widehat{CDA}=${180-c-d}^\\circ$ và $\\widehat{DAB}=${b+c}^\\circ$. Đường chéo $AC$ chia góc $DAB$ thành hai phần, trong đó $\\widehat{DAC}=${c}^\\circ$. Tính $\\widehat{BCA}-\\widehat{ACD}$ theo độ.`,
        180-a-b-d,
        `Ở $A$, góc $BAC$ bằng $${b+c}-${c}=${b}^\\circ$. Trong tam giác $ABC$, góc $BCA$ bằng $180^\\circ-${a}^\\circ-${b}^\\circ=${180-a-b}^\\circ$. Trong tam giác $ACD$, góc $ACD$ bằng $180^\\circ-${180-c-d}^\\circ-${c}^\\circ=${d}^\\circ$. Hiệu là $${180-a-b-d}^\\circ$.`,
        [180-a-b+d,180-a-b,180-c-d]);
    }
    const c = int(r, 80, 114);
    return numeric('Tính tổng hai góc đối diện khi biết cặp góc còn lại',
      `Trong tứ giác $ABCD$, hai góc đối $A,C$ lần lượt bằng $${a}^\\circ$ và $${c}^\\circ$. Tính tổng hai góc $B,D$ theo độ.`,
      360-a-c,
      `Tổng bốn góc bằng $360^\\circ$. Trừ số đo hai góc $A,C$ được $360-${a}-${c}=${360-a-c}$ độ.`,
      [180-a-c,a+c,360-a+c]);
  }

  function adjustedChart(r) {
    const a = int(r, 3, 9), b = int(r, 2, a), c = int(r, 1, 4), scale = int(r, 4, 9);
    return numeric('Đối chiếu biểu đồ đoạn thẳng với đường trung bình bị dịch',
      `Biểu đồ ghi lượng nước dùng trong ba ngày. Đường ngang biểu diễn trung bình của ba ngày nằm tại $${scale*(a+b+c)}$ lít. Ngày 1 thấp hơn đường đó $${a*scale}$ lít, ngày 2 cao hơn $${b*scale}$ lít. Nếu điều chỉnh số liệu ngày 2 bớt $${3*c*scale}$ lít, trung bình thay đổi. Số liệu ngày 3 cao hơn trung bình mới bao nhiêu lít?`,
      (a+c-b)*scale,
      `Tổng ba độ lệch so với trung bình cũ bằng $0$, nên độ lệch ngày 3 là $${a*scale}-${b*scale}=${(a-b)*scale}$ lít. Trung bình mới giảm $${3*c*scale}:3=${c*scale}$ lít. Độ lệch ngày 3 so với mức mới là $${(a-b)*scale}+${c*scale}=${(a+c-b)*scale}$ lít.`,
      [(a-b)*scale,(a+3*c-b)*scale,(a+b+c)*scale]);
  }

  function rationalExpression(r) {
    const a = int(r, 2, 8), b = a+int(r, 2, 5), c = b+int(r, 2, 5), d = int(r, 2, 8);
    return numeric('Giải phương trình sau khi chia phân thức rồi loại nghiệm làm số chia bằng không',
      `Xét $T=${f('(x-'+a+')(x-'+b+')','x-'+c)}:${f('(x-'+a+')','x+'+d)}$. Tìm số thực $x$ để $T=0$.`,
      b,
      `Điều kiện là $x\\ne ${c}$, $x\\ne-${d}$ và $x\\ne ${a}$. Đổi phép chia thành phép nhân rồi giản ước, được $T=${f('(x-'+b+')(x+'+d+')','x-'+c)}$. Tử số bằng $0$ tại $x=${b}$ hoặc $x=-${d}$, nhưng giá trị thứ hai không thuộc tập xác định. Vậy chỉ có $x=${b}$.`,
      [a,-d,c]);
  }

  function pyramidCover(r) {
    const edge = 2*int(r, 3, 9), slant = int(r, 8, 18), copies = int(r, 2, 7), border = int(r, 1, 4);
    return numeric('Tính diện tích vật liệu khi thêm một phần cố định vào mỗi mặt bên',
      `Làm $${copies}$ mô hình hình chóp tam giác đều giống nhau, cạnh đáy $${edge}$ cm và đường cao của mỗi mặt bên bằng $${slant}$ cm. Chỉ phủ ba mặt bên. Mỗi mặt bên cần thêm $${border}$ cm² vật liệu để dán mép. Tổng diện tích vật liệu cần dùng là bao nhiêu cm²?`,
      3*copies*(edge*slant/2+border),
      `Diện tích một mặt bên là $${edge}\\cdot ${slant}:2=${edge*slant/2}$ cm². Tính cả mép dán, mỗi mặt dùng $${edge*slant/2+border}$ cm². Có $${3*copies}$ mặt, tổng cần $${3*copies*(edge*slant/2+border)}$ cm².`,
      [3*copies*edge*slant/2, copies*(edge*slant/2+border), 3*copies*(edge*slant+border)]);
  }

  function systemForms(r, hard = false) {
    const a = int(r, 2, 7), b = int(r, 2, 8), k = int(r, 2, 6);
    if (hard) {
      const delta = int(r, 3, 9);
      return numeric('Nhận biết hệ vô nghiệm khi hai vế trái tỉ lệ và vế phải lệch',
        `Cho hệ $\\begin{cases} ${a}x+${b}y=${delta},\\\\ m x+${k*b}y=${k*delta+1}.\\end{cases}$ Hai phương trình có đồ thị là hai đường thẳng phân biệt song song. Tìm $m$.`,
        a*k,
        `Hai hệ số của $y$ cho tỉ số $${k}$. Muốn hai đường thẳng song song thì hệ số của $x$ cũng phải có tỉ số này, nên $m=${a*k}$. Hai vế phải $${k*delta+1}$ và $${k} \\cdot ${delta}=${k*delta}$ khác nhau, vì vậy hai đường thẳng phân biệt.`,
        [a,k,k*b]);
    }
    const h = int(r, 1, 7);
    return numeric('Tìm hai vế phải theo một nghiệm chung đã biết rồi cộng',
      `Hệ $\\begin{cases} ${a}x+y=p,\\\\ x-${b}y=q\\end{cases}$ có nghiệm $(x;y)=(${k};${h})$. Tính $p+q$.`,
      a*k+h+k-b*h,
      `Thay nghiệm vào phương trình đầu thu được $p=${a*k+h}$. Phương trình thứ hai cho $q=${k-b*h}$. Vậy $p+q=${a*k+h+k-b*h}$.`,
      [a*k+h,k-b*h,a*k+h-k+b*h]);
  }

  function vieteReciprocals(r, hard = false) {
    const a = int(r, 2, 7), b = a+int(r, 2, 8), k = int(r, 2, 5);
    const sum = a+b, prod = a*b;
    if (hard) {
      const reduced = Q(sum*sum-2*prod,prod*prod);
      return numeric('Dùng tổng và tích hai nghiệm để tính tổng bình phương nghịch đảo',
        `Gọi $x_1,x_2$ là hai nghiệm của $${k}x^2-${k*sum}x+${k*prod}=0$. Viết $${f(1,'x_1^2')}+${f(1,'x_2^2')}$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
        reduced.n+reduced.d,
        `Hệ thức Viète cho $x_1+x_2=${sum}$, $x_1x_2=${prod}$. Hai nghiệm đều khác $0$. Quy đồng, biểu thức bằng $\\dfrac{(x_1+x_2)^2-2x_1x_2}{(x_1x_2)^2}=${f(sum*sum-2*prod,prod*prod)}=${f(reduced.n,reduced.d)}$. Vậy $m+n=${reduced.n+reduced.d}$.`,
        [reduced.n,reduced.d,sum*sum+prod*prod]);
    }
    const reduced = Q(sum,prod);
    return numeric('Tính tổng nghịch đảo của hai nghiệm mà không giải phương trình',
      `Hai nghiệm của $x^2-${sum}x+${prod}=0$ là $x_1,x_2$. Viết $1/x_1+1/x_2$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      reduced.n+reduced.d,
      `Do $x_1x_2=${prod}\\ne0$, tổng nghịch đảo là $(x_1+x_2)/(x_1x_2)=${f(sum,prod)}=${f(reduced.n,reduced.d)}$. Suy ra $m+n=${reduced.n+reduced.d}$.`,
      [sum,prod,sum+prod+1]);
  }

  function signedCubeRoots(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9), c = int(r, 2, 7), d = int(r, 2, 6);
    return numeric('Tách căn bậc ba của tích và của thương có số âm',
      `Giá trị của $\\sqrt[3]{-${a**3}\\cdot ${b**3}}-\\sqrt[3]{${f(-((c*d)**3),d**3)}}$ bằng bao nhiêu?`,
      c-a*b,
      `Tích dưới căn đầu bằng $(-${a*b})^3$, nên căn bậc ba bằng $-${a*b}$. Thương dưới căn thứ hai bằng $(-${c})^3$, nên căn bậc ba bằng $-${c}$. Lấy hiệu thu được $-${a*b}-(-${c})=${c-a*b}$.`,
      [a*b-c,-a*b-c,a*b+c]);
  }

  function groupedBoundary(r) {
    const a = int(r, 7, 18), b = int(r, 10, 25), c = int(r, 6, 16);
    const deducted = int(r, 2, 6), cut = 10*int(r, 2, 6);
    return numeric('Gộp các khoảng nửa kín rồi điều chỉnh tần số ở ranh giới',
      `Một bảng có ba nhóm $[${cut-10};${cut})$, $[${cut};${cut+10})$, $[${cut+10};${cut+20})$ với tần số lần lượt là $${a}$, $${b}$ và $${c}$. Sau khi kiểm tra, $${deducted}$ giá trị vốn ghi đúng bằng $${cut}$ được sửa thành $${cut-1}$. Lấy số giá trị nhỏ hơn $${cut+10}$ trừ đi gấp đôi số giá trị nhỏ hơn $${cut}$ sau khi sửa. Tính kết quả.`,
      b-a-2*deducted,
      `Khi sửa, $${deducted}$ giá trị chuyển từ nhóm thứ hai về nhóm thứ nhất. Có $${a+deducted}$ giá trị nhỏ hơn $${cut}$, còn tổng số giá trị nhỏ hơn $${cut+10}$ vẫn bằng $${a+b}$. Hiệu cần tìm là $${a+b}-2\\cdot ${a+deducted}=${b-a-2*deducted}$.`,
      [b-a,a+b,b-deducted]);
  }

  function concentricShell(r) {
    const a = int(r, 2, 8), b = a+int(r, 1, 7), copies = int(r, 2, 5);
    return numeric('Tính hệ số thể tích vật liệu của nhiều vỏ cầu đồng tâm',
      `Có $${copies}$ vỏ cầu giống nhau. Mỗi vỏ là phần giữa hai mặt cầu đồng tâm bán kính $${a}$ cm và $${b}$ cm. Viết tổng thể tích vật liệu dưới dạng $k\\cdot\\dfrac{4\\pi}{3}$ cm³. Tính $k$.`,
      copies*(b**3-a**3),
      `Mỗi vỏ có thể tích bằng hiệu thể tích hai khối cầu, tức $\\dfrac{4\\pi}{3}(${b}^3-${a}^3)$. Nhân với số vỏ, được $k=${copies}\\cdot(${b**3}-${a**3})=${copies*(b**3-a**3)}$.`,
      [b**3-a**3,copies*(b-a)**3,copies*(b*b-a*a)]);
  }

  return {
    'g8/polynomials-several-variables': { VD: polynomialSwap, VDC: (r) => polynomialSwap(r, true) },
    'g8/quadrilaterals': { VD: quadrilateralAngles, VDC: (r) => quadrilateralAngles(r, true) },
    'g8/analysing-charts': { VDC: adjustedChart },
    'g8/multiply-divide-algebraic-fractions': { VDC: rationalExpression },
    'g8/regular-triangular-pyramids': { VDC: pyramidCover },
    'g9/simultaneous-equations-intro': { VD: systemForms, VDC: (r) => systemForms(r, true) },
    'g9/vietes-theorem': { VD: vieteReciprocals, VDC: (r) => vieteReciprocals(r, true) },
    'g9/cube-roots': { VDC: signedCubeRoots },
    'g9/grouped-frequency-tables': { VDC: groupedBoundary },
    'g9/spheres': { VDC: concentricShell }
  };
};
