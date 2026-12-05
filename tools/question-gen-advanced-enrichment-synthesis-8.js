'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function productCoefficients(r, hard = false) {
    const a = int(r, 2, 9), b = int(r, 2, 8), c = int(r, 2, 7);
    if (hard) {
      const t = a+b;
      return numeric('Tách các hạng tử có thể tạo cùng một đơn thức khi nhân hai đa thức',
        `Gọi $P(x,y)=(${a}x+${b}y)(x^2+${c}xy+${t}y^2)$. Lấy hệ số của $x^2y$ trừ hệ số của $xy^2$. Tính kết quả.`,
        a*c+b-a*t-b*c,
        `Đơn thức $x^2y$ nhận đóng góp từ tích $${a}x\\cdot ${c}xy$ và $${b}y\\cdot x^2$, cho hệ số $${a*c+b}$. Tương tự, hệ số của $xy^2$ là $${a*t+b*c}$. Hiệu bằng $${a*c+b-a*t-b*c}$.`,
        [a*c-b*c, a*c+b+a*t+b*c, a*t+b*c]);
    }
    return numeric('Tìm hạng tử tự do sau hai phép nhân và một phép cộng',
      `Đa thức $(x+${a})(x-${b})+${c}(x+${b})$ có hạng tử tự do bằng bao nhiêu?`,
      (c-a)*b,
      `Hạng tử tự do của tích đầu là $-${a*b}$, của tích sau là $${c*b}$. Cộng lại được $${(c-a)*b}$.`,
      [-a*b,c*b,(c+a)*b]);
  }

  function recoveredCubes(r) {
    const a = int(r, 4, 11), b = int(r, 2, a-1);
    return numeric('Tính tổng lập phương từ tổng và hiệu mà không cần tìm từng số',
      `Cho $x+y=${2*a}$ và $x-y=${2*b}$. Tính $x^3+y^3$.`,
      2*a**3+6*a*b*b,
      `Từ $(x+y)^2-(x-y)^2=4xy$, tính được $xy=${a*a-b*b}$. Theo hằng đẳng thức, $x^3+y^3=(x+y)^3-3xy(x+y)=${(2*a)**3}-3\\cdot ${a*a-b*b}\\cdot ${2*a}=${2*a**3+6*a*b*b}$.`,
      [(2*a)**3,2*a**3+2*b**3,2*a**3]);
  }

  function rationalValue(r, hard = false) {
    const a = int(r, 2, 8), b = a+int(r, 2, 7), c = b+int(r, 2, 6);
    if (hard) {
      const miss = int(r, 2, 8), extra = int(r, 2, 8);
      return numeric('Tính tổng các giá trị mà phân thức bỏ qua sau khi giản ước',
        `Xét phân thức $${f('(x-'+a+')(x-'+b+')(x+'+miss+')','(x-'+a+')(x-'+b+')')}$. Tính tổng các số nguyên từ $${a+miss-extra}$ đến $${b+miss+extra}$ không thể là giá trị của phân thức với bất kỳ $x$ thực nào?`,
        a+b+2*miss,
        `Điều kiện ban đầu là $x\\ne ${a},${b}$. Rút gọn phân thức thành $x+${miss}$. Mỗi giá trị chỉ có một $x$ tương ứng. Vì vậy chỉ thiếu hai giá trị $${a+miss}$ và $${b+miss}$ trong đoạn đã cho. Cộng lại được $${a+b+2*miss}$.`,
        [a+b,a+b+miss,a+b+2*miss+extra]);
    }
    return numeric('Tính tỉ số hai giá trị của cùng phân thức thông qua hai mẫu khác dấu',
      `Cho $P(x)=${f(a,'x-'+b)}$. Tính $P(${b+c}):P(${b-a*c})$.`,
      -a,
      `Tại hai điểm, mẫu số lần lượt bằng $${c}$ và $-${a*c}$. Hai phân thức có cùng tử, nên tỉ số bằng $(-${a*c}):${c}=-${a}$.`,
      [a,-1,1]);
  }

  function combineFractions(r, hard = false) {
    const a = int(r, 2, 8), b = int(r, 2, 9), c = int(r, 2, 7);
    if (hard) {
      const k = int(r, 3, 6);
      const { n, d } = Q(a*k,c*(c+k));
      const terms = Array.from({ length: k }, (_, i) => f(a, '(x-'+(b+i)+')(x-'+(b+i+1)+')'));
      return numeric('Tách mỗi phân thức thành một hiệu để các số hạng giữa triệt tiêu',
        `Cho $S=${terms.join('+')}$. Tại $x=${b+k+c}$, viết $S$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Mỗi số hạng có dạng $${f(a,'u(u-1)')}=${f(a,'u-1')}-${f(a,'u')}$. Các phân thức ở giữa triệt tiêu, chỉ còn $${f(a,'x-'+(b+k))}-${f(a,'x-'+b)}$. Thay $x=${b+k+c}$ được $${f(a,c)}-${f(a,c+k)}=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
        [a*k,c*(c+k),c+k]);
    }
    return numeric('Cộng cặp mẫu đối nhau để thu gọn trước khi thay số',
      `Tính $${f(a+b,'x-'+c)}+${f(a,c+'-x')}$ tại $x=${c+1}$.`,
      b,
      `Đổi dấu phân thức thứ hai để cùng mẫu $x-${c}$. Tổng còn $${f(b,'x-'+c)}$. Tại $x=${c+1}$, mẫu bằng $1$, nên giá trị bằng $${b}$.`,
      [a,b+1,2*a+b]);
  }

  function pairedPurchases(r) {
    const x = int(r, 5, 16), a = int(r, 3, 8), b = int(r, 2, 7), extra = int(r, 2, 6);
    const cost = a*x+b*(x+extra);
    return numeric('Lập phương trình khi hai loại vật dụng chênh số lượng và có phụ phí',
      `Mua hai loại dây có giá $${a}$ và $${b}$ nghìn đồng mỗi mét. Số mét loại thứ hai nhiều hơn loại thứ nhất $${extra}$ m. Cửa hàng tính thêm phí giao bằng $10\\%$ tiền dây. Tổng hóa đơn là $${11*cost/10}$ nghìn đồng. Hỏi mua bao nhiêu mét dây loại thứ nhất?`,
      x,
      `Chia tổng hóa đơn cho $1{,}1$ được tiền dây $${cost}$ nghìn đồng. Gọi số mét loại thứ nhất là $x$. Ta có $${a}x+${b}(x+${extra})=${cost}$. Gộp hạng tử rồi giải được $x=${x}$ m.`,
      [x+extra,x-extra,cost]);
  }

  function mirrorHeight(r) {
    const a = int(r, 2, 7), b = a+int(r, 3, 8), h = int(r, 2, 6);
    return numeric('Dùng hai tam giác đồng dạng qua tia phản xạ để suy chiều cao',
      `Đặt gương phẳng nhỏ nằm ngang trên mặt đất. Một người quan sát đỉnh cột thẳng đứng qua ảnh trong gương. Mắt ở độ cao $${h/2}$ m, hình chiếu của mắt trên đất cách gương $${a}$ m. Chân cột và hình chiếu của mắt nằm ở hai phía gương trên cùng đường thẳng, cách nhau $${a+2*a*b}$ m. Tính chiều cao cột. Dùng tính chất góc tia tới bằng góc tia phản xạ.`,
      b*h,
      `Khoảng cách từ gương đến chân cột là $${2*a*b}$ m. Hai tam giác vuông tạo bởi tia tới và tia phản xạ có một góc nhọn tại gương bằng nhau, nên đồng dạng. Gọi chiều cao cột là $H$. Ta có $H/${2*a*b}=${f(h,2)}/${a}$, suy ra $H=${b*h}$ m.`,
      [b*h/2,b*h+h,2*b*h]);
  }

  function similarityScale(r) {
    const a = int(r, 3, 8), b = a+int(r, 2, 5), k = int(r, 2, 6);
    return numeric('Chọn đúng cặp cạnh tương ứng theo thứ tự góc rồi so độ dài đường cao',
      `Hai tam giác $ABC$ và $DEF$ có $\\widehat A=\\widehat E$, $\\widehat B=\\widehat F$. Biết $AB=${a*k}$ cm, $EF=${b*k}$ cm. Đường cao từ $D$ đến đường thẳng $EF$ dài $${b}$ cm. Tính hiệu độ dài hai đường cao từ $D$ và từ $C$ đến hai cạnh tương ứng.`,
      b-a,
      `Từ hai cặp góc bằng nhau, $\\triangle ABC\\sim\\triangle EFD$. Hai cạnh $AB,EF$ tương ứng, nên tỉ số hai đường cao tương ứng từ $C,D$ cũng bằng $${f(a,b)}$. Đường cao từ $C$ dài $${a}$ cm, cho hiệu $${b-a}$ cm.`,
      [b,a,b+a]);
  }

  function projectionRatio(r) {
    const a = int(r, 2, 7), b = int(r, 3, 9), k = int(r, 2, 6);
    const { n, d } = Q(a,b);
    return numeric('Suy tỉ số hai cạnh góc vuông từ tỉ số độ dài hai hình chiếu',
      `Tam giác $ABC$ vuông tại $A$, đường cao $AH$ xuống $BC$. Biết $BH=${a*a*k}$ cm và $CH=${b*b*k}$ cm. Viết $AB/AC$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Hai tam giác vuông $ABH$ và $CAH$ đồng dạng, cho $BH/AH=AH/CH$. Kết hợp hệ thức từ đồng dạng với tam giác lớn, $AB^2=BH\\cdot BC$, $AC^2=CH\\cdot BC$. Do đó $AB/AC=\\sqrt{BH/CH}=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
      [a+b+1,a*a+b*b,k*(a+b)]);
  }

  return {
    'g8/g8-multiplying-polynomials': { VD: productCoefficients, VDC: (r) => productCoefficients(r, true) },
    'g8/cubes-of-sums-differences': { VDC: recoveredCubes },
    'g8/intro-algebraic-fractions': { VD: rationalValue, VDC: (r) => rationalValue(r, true) },
    'g8/add-subtract-algebraic-fractions': { VD: combineFractions, VDC: (r) => combineFractions(r, true) },
    'g8/g8-equation-word-problems': { VDC: pairedPurchases },
    'g8/similar-triangles': { VDC: mirrorHeight },
    'g8/triangle-similarity-conditions': { VDC: similarityScale },
    'g8/right-triangle-similarity': { VDC: projectionRatio }
  };
};
