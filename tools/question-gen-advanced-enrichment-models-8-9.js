'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function linkedFactors(r, hard = false) {
    const a = int(r, 2, 8), b = a+int(r, 1, 6), h = int(r, 1, 9);
    if (hard) {
      const s = a*a+b*b, p = a*a*b*b;
      return numeric('Tìm toàn bộ nghiệm sau khi coi bình phương của một hiệu là nhân tử',
        `Đa thức $(x-${h})^4-${s}(x-${h})^2+${p}$ bằng $0$ tại bốn giá trị của $x$. Tính chênh lệch giữa giá trị lớn nhất và nhỏ nhất.`,
        2*b,
        `Đặt $u=(x-${h})^2$. Vì $${a*a}+${b*b}=${s}$ và $${a*a}\\cdot ${b*b}=${p}$, đa thức thành $(u-${a*a})(u-${b*b})$. Suy ra $x-${h}$ bằng $\\pm ${a}$ hoặc $\\pm ${b}$. Hai đầu mút là $${h-b}$ và $${h+b}$, chênh nhau $${2*b}$.`,
        [2*a, a+b, b-a]);
    }
    const aValue = int(r, 2, 5);
    const first = int(r, 1, 5), second = int(r, 2, 7);
    return numeric('Đặt nhân tử chung để phát hiện nghiệm thứ hai mà không cần khai triển',
      `Biết $x=${aValue}$ là một nghiệm của phương trình $(x-${aValue})(x+${first})+(x-${aValue})(x+${second})=0$. Nghiệm còn lại bằng bao nhiêu?`,
      -(first+second)/2,
      `Đặt $x-${aValue}$ làm nhân tử chung được $(x-${aValue})(2x+${first+second})=0$. Nhân tử thứ hai cho $x=-${f(first+second,2)}$.`,
      [-(first+second), (first+second)/2, -(second-first)/2]);
  }

  function unknownBalance(r, hard = false) {
    const x = int(r, 8, 18), fixed = int(r, 6, 15), a = int(r, 2, 5), b = int(r, 1, 4);
    if (hard) {
      const offset = int(r, 2, 7), total = a*x+b*(x-offset)+fixed;
      return numeric('Lập phương trình với hai khoản theo cùng một số lượng và có hàng miễn phí',
        `Một cửa hàng bán bút theo lốc. Mỗi lốc có một bút chì và một bút mực. Một lớp mua một số lốc, giá mỗi bút chì là $${a}$ nghìn đồng và mỗi bút mực là $${b}$ nghìn đồng. Có $${offset}$ chiếc bút mực trong số đó được tặng miễn phí. Tính cả $${fixed}$ nghìn đồng phí giao hàng, lớp trả $${total}$ nghìn đồng. Lớp đã mua bao nhiêu lốc?`,
        x,
        `Gọi $x$ là số lốc, khi đó lớp trả tiền cho $x$ bút chì và $x-${offset}$ bút mực. Phương trình là $${a}x+${b}(x-${offset})+${fixed}=${total}$. Rút gọn được $${a+b}x=${(a+b)*x}$, suy ra $x=${x}$ lốc.`,
        [x+offset,x-offset,a*x+b*x]);
    }
    const k = int(r, 2, 5), total = a*(x+k)+fixed;
    return numeric('Giải phương trình theo hai bước đảo ngược để tìm số ban đầu',
      `Một mã số được biến đổi bằng cách cộng $${k}$, nhân kết quả với $${a}$ rồi cộng $${fixed}$. Kết quả cuối là $${total}$. Mã số ban đầu bằng bao nhiêu?`,
      x,
      `Gọi mã ban đầu là $x$. Có $${a}(x+${k})+${fixed}=${total}$. Trừ $${fixed}$ rồi chia cho $${a}$ được $x+${k}=${x+k}$. Trừ tiếp $${k}$, suy ra $x=${x}$.`,
      [x+k,x+fixed,x-k]);
  }

  function bisectorAndMedian(r) {
    const a = int(r, 3, 8), b = a+int(r, 1, 3), k = int(r, 1, 3), unit = 2*k+int(r, 1, 3);
    const base = 2*k*(a+b), perimeter = (a+b)*unit+base;
    return numeric('So giao điểm của đường phân giác với giao điểm của đường trung tuyến',
      `Tam giác $ABC$ có $AB=${a*unit}$ cm, $AC=${b*unit}$ cm và chu vi $${perimeter}$ cm. Phân giác trong tại $A$ và trung tuyến từ $A$ lần lượt cắt $BC$ tại $D$ và $M$. Tính $DM$ theo cm.`,
      k*(b-a),
      `Từ chu vi suy ra $BC=${base}$ cm, nên $BM=${base/2}$ cm. Tính chất đường phân giác cho $BD/DC=${f(a,b)}$, do đó $BD=${base}\\cdot ${f(a,a+b)}=${2*k*a}$ cm. Vì $BD\\lt BM$, ta có $DM=${base/2}-${2*k*a}=${k*(b-a)}$ cm.`,
      [2*k*(b-a),2*k*a,(a+b)*k]);
  }

  function trapezoidDiagonals(r) {
    const short = int(r, 2, 8), slide = int(r, 2, 7), height = int(r, 3, 11);
    return numeric('Tính bình phương đường chéo từ chiều cao và trung bình hai đáy',
      `Hình thang cân $ABCD$ có hai đáy $AB=${short}$ cm, $CD=${short+2*slide}$ cm và chiều cao $${height}$ cm. Tính $AC^2$ theo cm².`,
      height*height+(short+slide)**2,
      `Hai đầu mút đáy nhỏ thụt vào so với hai đầu mút đáy lớn một đoạn bằng nhau. Mỗi đoạn dài $(${short+2*slide}-${short}):2=${slide}$ cm. Hình chiếu của $AC$ trên đáy lớn vì thế dài $${short+2*slide}-${slide}=${short+slide}$ cm. Theo định lí Pythagore, $AC^2=${height}^2+${short+slide}^2=${height*height+(short+slide)**2}$ cm².`,
      [height*height+slide*slide, height*height+short*short, (height+short+slide)**2]);
  }

  function scalesOfModel(r) {
    const u = int(r, 2, 9), v = u+int(r, 1, 4), w = int(r, 2, 7), room = int(r, 3, 10);
    const factor = u*v;
    return numeric('Suy diện tích bản gốc từ chênh lệch diện tích của hai bản sao đồng dạng',
      `Một hình chữ nhật có diện tích chưa biết. Bản sao thứ nhất có kích thước bằng $${f(1,u)}$ kích thước bản gốc. Bản sao thứ hai có kích thước bằng $${f(1,v)}$ kích thước bản gốc. Diện tích bản sao thứ nhất lớn hơn bản sao thứ hai $${room*w*(v*v-u*u)}$ cm². Tính diện tích bản gốc theo cm².`,
      room*w*factor*factor,
      `Diện tích của các bản sao bằng $${f(1,u*u)}$ và $${f(1,v*v)}$ diện tích gốc vì cả chiều dài và chiều rộng cùng đổi tỉ lệ. Hiệu hai tỉ lệ là $${f(v*v-u*u,factor*factor)}$. Chia diện tích chênh lệch cho tỉ lệ này được $${room*w*factor*factor}$ cm².`,
      [room*w*factor, room*w*(v*v-u*u), room*w*factor*factor*u]);
  }

  function ladderProjection(r, hard = false) {
    const [bottom, top, side] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]);
    const scale = int(r, 1, 5), distance = int(r, 1, Math.min(6, top*scale-1));
    if (hard) {
      return numeric('Dùng tỉ số lượng giác và chiều cao đích để khôi phục đoạn dây',
        `Mặt đất nằm ngang. Một sợi dây thẳng từ điểm neo trên đất đến đỉnh của một cột thẳng đứng tạo với mặt đất góc $\\alpha$. Biết $\\tan\\alpha=${f(top,bottom)}$ và chân cột cách điểm neo $${bottom*scale}$ m. Thay dây bằng dây khác neo cùng vị trí, móc vào vị trí trên cột thấp hơn đỉnh $${top*scale-distance}$ m. Tính bình phương chiều dài dây mới theo m².`,
        (bottom*scale)**2+distance**2,
        `Chiều cao cột bằng $${bottom*scale}\\cdot ${f(top,bottom)}=${top*scale}$ m. Điểm móc mới cao $${distance}$ m. Dùng định lí Pythagore với hai cạnh vuông $${bottom*scale}$ và $${distance}$ m được $${(bottom*scale)**2+distance**2}$ m².`,
        [(side*scale)**2, (bottom*scale+distance)**2, (top*scale)**2+distance**2]);
    }
    return numeric('Tính bóng trên mặt đất từ chiều dài dây và côsin của góc nghiêng',
      `Một dây căng dài $${side*scale}$ m nối đỉnh cột thẳng đứng với điểm neo trên mặt đất nằm ngang. Côsin của góc giữa dây và đất bằng $${f(bottom,side)}$. Tính khoảng cách chân cột đến điểm neo theo m.`,
      bottom*scale,
      `Trong tam giác vuông, khoảng cách trên mặt đất là cạnh kề và dây là cạnh huyền. Nhân chiều dài dây với côsin đã cho, được $${side*scale}\\cdot ${f(bottom,side)}=${bottom*scale}$ m.`,
      [top*scale, side*scale-bottom, bottom*scale+distance]);
  }

  function cyclicInscribed(r, hard = false) {
    const x = int(r, 22, 63), a = int(r, 3, 14), v = int(r, 2, 10);
    if (hard) {
      const y = x+a, b = 180-2*x-a;
      return numeric('Lập phương trình từ hai góc nội tiếp chắn hai cung có chung đầu mút',
        `Bốn điểm $A,B,C,D$ theo thứ tự nằm trên một đường tròn. Biết $\\widehat{ABC}=(x+${a})^\\circ$ và $\\widehat{ADC}=(x+${b})^\\circ$. Tính số đo góc $ABC$ theo độ.`,
        y,
        `Hai góc cùng có hai đầu mút chắn cung là $A,C$, nhưng $B,D$ nằm trên hai cung khác nhau. Hai cung bị chắn ghép thành $360^\\circ$, nên hai góc cộng thành $180^\\circ$. Giải $(x+${a})+(x+${b})=180$ được $x=${x}$. Do đó góc $ABC$ bằng $${y}^\\circ$.`,
        [x,b,180-y]);
    }
    const d = v+int(r, 2, 9);
    return numeric('So góc ở tâm và góc nội tiếp chắn cùng một cung nhỏ',
      `Trên đường tròn tâm $O$, điểm $C$ thuộc cung lớn $AB$. Số đo góc ở tâm $AOB$ lớn hơn số đo góc nội tiếp $ACB$ là $${x+d}^\\circ$. Tính số đo góc ở tâm $AOB$ theo độ.`,
      2*(x+d),
      `Cả hai góc chắn cung nhỏ $AB$. Góc ở tâm gấp hai lần góc nội tiếp, nên hiệu hai góc bằng chính góc nội tiếp, là $${x+d}^\\circ$. Vậy góc ở tâm bằng $${2*(x+d)}^\\circ$.`,
      [x+d, 180-x-d, 2*x+d]);
  }

  function radicalQuotient(r) {
    const a = int(r, 2, 7), b = int(r, 3, 11), u = int(r, 2, 6), v = int(r, 2, 7), d = pick(r, [2,3,5,6,7]);
    const { n, d: denom } = Q(a*b,u*v);
    return numeric('Gom tích ở tử và mẫu để triệt tiêu hai thừa số vô tỉ',
      `Rút gọn $T=${f('\\sqrt{'+(d*a*a)+'}\\,\\sqrt{'+(d*b*b)+'}','\\sqrt{'+(d*u*u)+'}\\,\\sqrt{'+(d*v*v)+'}')}$ về phân số tối giản $m/n$. Tính $m+n$.`,
      n+denom,
      `Tích hai căn ở tử là $${a}\\cdot ${b}\\cdot ${d}=${a*b*d}$ và tích hai căn ở mẫu là $${u}\\cdot ${v}\\cdot ${d}=${u*v*d}$. Giản ước $${d}$, sau đó rút gọn $${f(a*b,u*v)}=${f(n,denom)}$. Vậy $m+n=${n+denom}$.`,
      [n,denom,a*b+u*v+1]);
  }

  function changesInFrequencies(r) {
    const low = int(r, 5, 10), middle = int(r, 5, 11), high = int(r, 4, 12), moved = int(r, 2, 4);
    const original = low+middle+high;
    return numeric('Cập nhật bảng tần số khi vừa chuyển nhóm vừa thêm quan sát',
      `Bảng tần số ban đầu ghi $${low}$ ngày có $1$ sự kiện, $${middle}$ ngày có $2$ sự kiện và $${high}$ ngày có $3$ sự kiện. Sau khi rà soát, có $${moved}$ ngày phải chuyển từ hàng “$1$ sự kiện” sang hàng “$3$ sự kiện”. Bảng còn thiếu một số ngày có đúng $2$ sự kiện và tổng số ngày sau khi rà soát là $${original+moved+2}$. Hỏi tổng số sự kiện của toàn bộ các ngày sau khi rà soát là bao nhiêu?`,
      low+2*middle+3*high+4*moved+4,
      `Chuyển hàng không đổi số ngày, nên có $${original+moved+2}-${original}=${moved+2}$ ngày cần thêm vào hàng $2$. Ba tần số đúng là $${low-moved}$, $${middle+moved+2}$, $${high+moved}$. Nhân lần lượt với $1,2,3$ rồi cộng cho $${low+2*middle+3*high+4*moved+4}$ sự kiện.`,
      [original+moved+2, low+2*middle+3*high+2*moved, low+2*middle+3*high+4*moved]);
  }

  function complementaryRatios(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41],[12,35,37],[11,60,61],[28,45,53],[16,63,65]]);
    const [s,d] = pick(r, [[2,3],[3,2],[3,4],[4,3],[4,5],[5,4]]);
    const reduced = Q(s*a+d*b,c);
    return numeric('Tính tổng có trọng số của hai sin khi hai góc phụ nhau',
      `Hai góc nhọn $\\alpha,\\beta$ phụ nhau và $\\tan\\alpha=${f(a,b)}$. Viết $${s}\\sin\\alpha+${d}\\sin\\beta$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      reduced.n+reduced.d,
      `Dựng tam giác vuông có hai cạnh đối và kề với $\\alpha$ là $${a},${b}$. Cạnh huyền bằng $${c}$. Vì $\\beta$ phụ $\\alpha$, ta có $\\sin\\beta=\\cos\\alpha$. Thay vào tổng được $${f(s*a+d*b,c)}=${f(reduced.n,reduced.d)}$, cho $m+n=${reduced.n+reduced.d}$.`,
      [reduced.n,reduced.d,s*a+d*b+c+1]);
  }

  return {
    'g8/factorising-polynomials': { VD: linkedFactors, VDC: (r) => linkedFactors(r, true) },
    'g8/linear-equations-one-unknown': { VD: unknownBalance, VDC: (r) => unknownBalance(r, true) },
    'g8/angle-bisector-theorem': { VDC: bisectorAndMedian },
    'g8/isosceles-trapeziums': { VDC: trapezoidDiagonals },
    'g8/similar-shapes': { VDC: scalesOfModel },
    'g9/right-triangle-side-angle-relations': { VD: ladderProjection, VDC: (r) => ladderProjection(r, true) },
    'g9/inscribed-angles': { VD: cyclicInscribed, VDC: (r) => cyclicInscribed(r, true) },
    'g9/square-roots-multiply-divide': { VDC: radicalQuotient },
    'g9/frequency-tables-charts': { VDC: changesInFrequencies },
    'g9/acute-angle-trig-ratios': { VDC: complementaryRatios }
  };
};
