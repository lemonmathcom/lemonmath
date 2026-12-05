'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  const sum = (values) => values.reduce((total, value) => total + value, 0);

  function digitChoices(r, hard = false) {
    const a = int(r, 1, 9), b = int(r, 1, 8), c = int(r, 1, 8);
    if (hard) {
      const digit = int(r, 0, 9);
      const lastDigits = digit%2===0 ? [0,4,8] : [2,6];
      const last = lastDigits[int(r,0,lastDigits.length-1)];
      const leading = 9-(2*digit+last)%9;
      return numeric('Ghép dấu hiệu chia hết cho 9 và 4 khi chữ số chưa biết xuất hiện hai lần',
        `Tìm chữ số $x$ để số $\\overline{${leading}xx${last}}$ chia hết cho cả $9$ và $4$.`,
        digit,
        `Tổng chữ số là $${leading}+2x+${last}$, nên phải là bội của $9$. Hai chữ số cuối tạo thành số $10x+${last}$, phải chia hết cho $4$. Thử các chữ số từ $0$ đến $9$ thỏa điều kiện thứ nhất, chỉ còn $x=${digit}$ thỏa điều kiện thứ hai.`,
        [a,b,c]);
    }
    const digits = Array.from({ length: 10 }, (_, d) => d).filter(d => (a+b+c+d)%3===0);
    return numeric('Tìm tổng các chữ số có thể điền để một số chia hết cho 3',
      `Với số có bốn chữ số $\\overline{${a}x${b}${c}}$, hãy tính tổng các chữ số $x$ để số đó chia hết cho $3$.`,
      sum(digits),
      `Tổng chữ số bằng $${a+b+c}+x$. Các chữ số làm tổng này chia hết cho $3$ là $${digits.join(',')}$, cộng lại được $${sum(digits)}$.`,
      [digits.length, a+b+c, sum(digits)+3]);
  }

  function stockFraction(r) {
    const d = int(r, 6, 13), a = int(r, 2, d-3), b = int(r, 1, a-1), c = int(r, 1, d-a-1);
    const { n, d:den } = Q(a-b+c,d);
    return numeric('Theo dõi một phần bị lấy đi rồi được đặt lại trên cùng một mốc',
      `Một khay đang đầy $${f(a,d)}$ dung tích. Người ta lấy bớt một lượng bằng $${f(b,d)}$ dung tích của cả khay, rồi thêm một lượng bằng $${f(c,d)}$ dung tích. Viết phần khay chứa sau cùng dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n+den,
      `Cả ba lượng đều đo theo dung tích của cả khay. Lấy $${f(a,d)}-${f(b,d)}+${f(c,d)}=${f(a-b+c,d)}=${f(n,den)}$. Vậy $m+n=${n+den}$.`,
      [den, n, a+b+c+d]);
  }

  function mixtureChange(r) {
    const total = 4*int(r, 5, 14), m = 2*int(r, 2, 7);
    const a = int(r, 1, 2);
    const portion = total/4;
    const { n, d } = Q(m*(4-a),4*(total+m));
    return numeric('Tính mức tăng tỉ lệ sau khi vừa thêm lượng thuộc nhóm vừa đổi tổng',
      `Một kho có $${total}$ cuộn dây, trong đó $${portion*a}$ cuộn màu xanh. Kho nhập thêm $${m}$ cuộn xanh. Viết mức tăng của tỉ lệ dây xanh dưới dạng phân số tối giản $p/q$. Tính $p+q$.`,
      n+d,
      `Tỉ lệ cũ là $${f(portion*a,total)}$. Tỉ lệ mới là $${f(portion*a+m,total+m)}$. Lấy mới trừ cũ, rút gọn được $${f(n,d)}$. Vậy $p+q=${n+d}$.`,
      [total+m, total, total+2*m]);
  }

  function sharedBase(r, hard = false) {
    const k = int(r, 2, 8), b = int(r, 3, 9), h = int(r, 2, 7);
    if (hard) {
      return numeric('Tính diện tích thứ hai khi hai đỉnh nằm trên cùng đường trung trực',
        `Hai tam giác cân $ABC$ và $DBC$ có chung đáy $BC=${2*k}$ cm. Hai đỉnh $A,D$ cùng phía đối với $BC$. Biết diện tích tam giác $ABC$ bằng $${k*(b+h)}$ cm² và $AD=${h}$ cm. Đỉnh $D$ gần $BC$ hơn $A$. Tính diện tích tam giác $DBC$.`,
        k*b,
        `Cả $A,D$ nằm trên đường trung trực của $BC$. Chiều cao của tam giác $ABC$ bằng $${k*(b+h)}:${k}=${b+h}$ cm. Vì $D$ gần đáy hơn nên chiều cao của tam giác $DBC$ là $${b+h}-${h}=${b}$ cm. Diện tích bằng $${2*k}\\cdot ${b}:2=${k*b}$ cm².`,
        [k*h,k*(b+h),2*k*b]);
    }
    return numeric('Tính độ dài từ đỉnh đến trung điểm của đáy tam giác cân',
      `Tam giác $ABC$ cân tại $A$, có diện tích $${k*b*h}$ cm² và đáy $BC=${2*k*b}$ cm. Gọi $M$ là trung điểm $BC$. Tính $AM$ theo cm.`,
      h,
      `Vì $AB=AC$, $A$ nằm trên đường trung trực của $BC$. Do đó $AM$ vuông góc với đáy và là chiều cao. Từ công thức diện tích, $AM=2\\cdot ${k*b*h}:${2*k*b}=${h}$ cm.`,
      [2*h,k*b,b+h]);
  }

  function equivalentFees(r, hard = false) {
    const a = int(r, 3, 8), lower = int(r, 1, 5), x = int(r, 4, 15);
    if (hard) {
      const p = int(r, 2, Math.min(6,lower*x));
      return numeric('Lập phương trình cho hai chi phí trong đó chỉ một phương án được giảm giá',
        `Khi đặt $x$ sản phẩm, nhà A tính $${a}$ nghìn đồng mỗi sản phẩm và $${p}$ nghìn phí đóng kiện. Nhà B tính $${a+lower}$ nghìn đồng mỗi sản phẩm. Nhà B tặng phiếu giảm $${lower*x-(p-1)}$ nghìn đồng, còn nhà A hoàn lại $1$ nghìn đồng phí đóng kiện. Sau hai khoản giảm, khi nào giá hai nơi bằng nhau? Nhập số sản phẩm.`,
        x,
        `Chi phí A là $${a}x+${p}-1$. Chi phí B là $${a+lower}x-${lower*x-(p-1)}$. Cho hai biểu thức bằng nhau rồi chuyển vế được $${lower}x=${lower*x}$, nên $x=${x}$.`,
        [x+1,x+lower,x*p]);
    }
    const total = (a+lower)*x+2*a;
    return numeric('Tìm số chưa biết bằng cách thu gọn hai nhóm có cùng số phần',
      `Một số $x$ được lặp lại $${a}$ lần. Sau đó cộng thêm $${lower}$ lần số $x$ và số $${2*a}$. Kết quả là $${total}$. Tìm $x$.`,
      x,
      `Ta có $${a}x+${lower}x+${2*a}=${total}$. Tổng hai hệ số của $x$ là $${a+lower}$. Trừ $${2*a}$ rồi chia $${a+lower}$, được $x=${x}$.`,
      [x+lower,x+a,total-2*a]);
  }

  function rhombusScale(r, hard = false) {
    const a = int(r, 3, 9), b = int(r, 4, 12), k = int(r, 2, 6);
    if (hard) {
      return numeric('Tìm chênh lệch diện tích khi đổi từng đường chéo theo hai hệ số',
        `Một hình thoi có hai đường chéo dài $${2*a}$ cm và $${2*b}$ cm. Một hình thoi khác có đường chéo thứ nhất tăng gấp $${k}$ lần, đường chéo thứ hai giảm còn một nửa. Diện tích hình thoi thứ hai trừ diện tích hình thoi thứ nhất bằng bao nhiêu cm²?`,
        (k-2)*a*b,
        `Diện tích ban đầu là $${2*a}\\cdot ${2*b}:2=${2*a*b}$ cm². Hình thứ hai có diện tích $${2*a*k}\\cdot ${b}:2=${a*b*k}$ cm². Hiệu là $${(k-2)*a*b}$ cm².`,
        [a*b*k,2*a*b*k,2*a*b]);
    }
    return numeric('Tính diện tích hình vuông từ tính bằng nhau của hai đường chéo',
      `Một hình vuông có tổng độ dài hai đường chéo bằng $${4*a*b}$ cm. Tính diện tích hình vuông.`,
      2*(a*b)**2,
      `Hai đường chéo bằng nhau, mỗi đường dài $${2*a*b}$ cm. Chúng vuông góc, nên diện tích bằng nửa tích hai đường chéo, tức $${(2*a*b)**2}:2=${2*(a*b)**2}$ cm².`,
      [(a*b)**2,(2*a*b)**2,4*a*b]);
  }

  return {
    'g6/divisibility-and-properties': { VD: digitChoices, VDC: r=>digitChoices(r,true) },
    'g6/g6-add-subtract-fractions': { VD: stockFraction },
    'g7/rational-number-operations': { VDC: mixtureChange },
    'g7/isosceles-perpendicular-bisector': { VD: sharedBase, VDC: r=>sharedBase(r,true) },
    'g8/linear-equations-one-unknown': { VD: equivalentFees, VDC: r=>equivalentFees(r,true) },
    'g8/rhombuses-and-squares': { VD: rhombusScale, VDC: r=>rhombusScale(r,true) }
  };
};
