'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function oppositeVectors(r, reverse = false) {
    const a = int(r, 4, 22);
    if (reverse) {
      return numeric('Đếm và cộng độ dài các vectơ ngược hướng trong lục giác đều',
        `Cho lục giác đều $ABCDEF$ có cạnh $${a}$ cm. Xét các vectơ khác vectơ-không có điểm đầu và điểm cuối là hai đỉnh của lục giác. Tổng độ dài của các vectơ ngược hướng với $\\overrightarrow{AB}$ là bao nhiêu xentimét?`,
        4 * a,
        `Các đoạn nối hai đỉnh song song với $AB$ là hai cạnh $AB,DE$ và đường chéo qua tâm $CF$. Trong số các hướng của ba đoạn, $\\overrightarrow{BA}$, $\\overrightarrow{DE}$ và $\\overrightarrow{CF}$ ngược hướng với $\\overrightarrow{AB}$. Hai cạnh dài $${a}$ cm mỗi cạnh, còn $CF$ dài $${2 * a}$ cm vì bán kính đường tròn ngoại tiếp lục giác đều bằng cạnh. Tổng là $${4 * a}$ cm.`,
        [3 * a, 2 * a, 6 * a]);
    }
    const b = int(r, 4, 18), c = int(r, 2, 7);
    return numeric('Tìm các vectơ đối nhau dựa trên hướng và độ dài',
      `Bốn điểm $A,B,C,D$ nằm trên một đường thẳng theo thứ tự đó. Biết $AB=${a}$ cm, $BC=${b}$ cm và $CD=${c}$ cm. Điểm $M$ trên tia $BC$ sao cho $\\overrightarrow{BM}=-\\overrightarrow{DA}$. Tính $DM$ theo xentimét.`,
      a,
      `Vectơ đối của $\\overrightarrow{DA}$ là $\\overrightarrow{AD}$, hướng từ $A$ về $D$. Vậy $M$ nằm trên tia $BD$ và $BM=AD=${a+b+c}$ cm. Vì $BD=${b+c}$ cm, điểm $M$ nằm sau $D$ và $DM=BM-BD=${a}$ cm.`,
      [b+c, a+b+c, a+c]);
  }

  function centroidWeights(r) {
    const a = int(r, 3, 14), b = int(r, 2, 9);
    return numeric('So sánh hệ số theo hai vectơ không cùng phương ở trọng tâm',
      `Cho tam giác $ABC$ có trọng tâm $G$. Biết $m\\overrightarrow{GA}+n\\overrightarrow{GB}=${a}\\overrightarrow{GA}+${b}\\overrightarrow{GC}$. Tính $m+n$.`,
      a - 2 * b,
      `Tính chất trọng tâm cho $\\overrightarrow{GC}=-\\overrightarrow{GA}-\\overrightarrow{GB}$. Thay vào vế phải, được $(${a}-${b})\\overrightarrow{GA}-${b}\\overrightarrow{GB}$. Vì $\\overrightarrow{GA}$ và $\\overrightarrow{GB}$ không cùng phương, hai hệ số được xác định duy nhất, $m=${a-b}$ và $n=-${b}$. Vậy $m+n=${a - 2 * b}$.`,
      [a, a-b, a+2*b]);
  }

  function tangentToAxes(r) {
    const a = int(r, 2, 12), b = int(r, 2, 12);
    return numeric('Dùng phương trình đường tròn tiếp xúc hai trục để tính tổng bán kính',
      `Trong mặt phẳng $Oxy$, xét các đường tròn tâm nằm trong góc phần tư thứ nhất, tiếp xúc với cả hai trục tọa độ và đi qua điểm $P(${a};${b})$. Tính tổng bán kính của các đường tròn đó.`,
      2 * (a + b),
      `Vì đường tròn tiếp xúc cả hai trục và tâm ở góc phần tư thứ nhất, tâm là $(r;r)$ với $r>0$. Điều kiện qua $P$ là $(${a}-r)^2+(${b}-r)^2=r^2$, tức $r^2-${2*(a+b)}r+${a*a+b*b}=0$. Biệt thức bằng $8\\cdot${a}\\cdot${b}>0$. Hai nghiệm cùng dương vì tích và tổng đều dương, nên tổng hai bán kính là $${2*(a+b)}$.`,
      [a + b, a*a + b*b, 2*Math.max(a,b)]);
  }

  function parallelogramShadow(r, reverse = false) {
    const p = int(r, 2, 9), q = int(r, 3, 10);
    if (reverse) {
      return numeric('Tính diện tích hình chiếu của hình bình hành từ hai đường chéo',
        `Một hình bình hành $ABCD$ có hai đường chéo cắt nhau tại $O$. Phép chiếu song song cho ảnh là hình bình hành không suy biến $A'B'C'D'$, với ảnh của $O$ là $O'$. Biết $A'O'=${p}$ cm, $B'O'=${q}$ cm và $\\widehat{A'O'B'}=30^\\circ$. Tính diện tích hình chiếu theo cm².`,
        p * q,
        `Phép chiếu song song bảo toàn trung điểm trên các đường không bị thu thành một điểm. Hai đường chéo của hình chiếu dài $${2*p}$ cm và $${2*q}$ cm. Bốn tam giác quanh $O'$ có cùng diện tích vì chúng có hai cạnh là nửa hai đường chéo và góc xen giữa đều có sin bằng $\\sin 30^\\circ=1/2$. Tổng diện tích là $4\\cdot\\dfrac12\\cdot${p}\\cdot${q}\\cdot\\dfrac12=${p*q}$ cm².`,
        [p * q / 2, 2 * p * q, 4 * p * q]);
    }
    return numeric('Tìm chiều dài đường chéo của hình chiếu từ trung điểm',
      `Hình bình hành $ABCD$ có hai đường chéo cắt nhau tại $O$. Gọi $M$ là trung điểm của $AO$. Phép chiếu song song lên mặt phẳng cho hình bình hành không suy biến $A'B'C'D'$ và biến $M$ thành $M'$. Nếu $A'M'=${p+q}$ cm thì $A'C'$ dài bao nhiêu xentimét?`,
      4 * (p + q),
      `Ảnh của $O$ là trung điểm $O'$ của $A'C'$. Vì $M$ là trung điểm $AO$, ảnh $M'$ là trung điểm $A'O'$. Vậy $A'C'=2A'O'=4A'M'=${4*(p+q)}$ cm.`,
      [2*(p+q), 3*(p+q), 8*(p+q)]);
  }

  function spatialRightAngles(r, reverse = false) {
    const [a, b, c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 7), leg = int(r, 3, 10);
    if (reverse) {
      const height = k * int(r, 2, 10);
      const value = (c*k)**2 + height**2;
      return numeric('Tính độ dài đoạn xiên bằng hai lần dùng điều kiện vuông góc',
        `Cho tam giác $ABC$ vuông tại $B$, $AB=${a*k}$ cm, $BC=${b*k}$ cm. Lấy $S$ sao cho $SA\\perp(ABC)$ và $SA=${height}$ cm. Gọi $M$ là trung điểm của $SC$. Tính $4AM^2$ theo cm².`,
        value,
        `Ta có $AC^2=AB^2+BC^2=${(c*k)**2}$. Vì $SA$ vuông góc với mặt phẳng đáy nên $SA\\perp AC$, suy ra $SC^2=SA^2+AC^2=${value}$. Tam giác $SAC$ vuông tại $A$, nên trung điểm $M$ của cạnh huyền thỏa $AM=SC/2$. Vậy $4AM^2=${value}$ cm².`,
        [height**2 + (a*k)**2, (c*k)**2, 4*value]);
    }
    return numeric('Nhận ra tam giác vuông từ đường thẳng vuông góc mặt phẳng',
      `Cho tam giác $ABC$ nằm trong mặt phẳng $(P)$. Điểm $S$ nằm ngoài $(P)$ và $SC\\perp(P)$. Biết $SC=${a*k}$ cm, $CB=${b*k}$ cm và $AB=${leg}$ cm. Tính $SB$ theo xentimét.`,
      c*k,
      `Do $CB$ nằm trong $(P)$ và đi qua $C$, ta có $SC\\perp CB$. Tam giác $SCB$ vuông tại $C$, nên $SB=\\sqrt{${a*k}^2+${b*k}^2}=${c*k}$ cm.`,
      [(a+b)*k, b*k, c*k+leg]);
  }

  function medianClass(r) {
    const x = int(r, 5, 18), d = 2 * int(r, 2, 10), a = int(r, 4, 10), b = 2 * int(r, 5, 9), c = 2 * int(r, 1, 4);
    const groups = [0, 1, 2].map((i) => `[${x+i*d};${x+(i+1)*d})`);
    const last = a + c, size = a + b + last;
    return numeric('Tìm tần số còn thiếu từ trung vị nằm lệch tâm lớp',
      `Một mẫu được ghép vào ba nhóm $${groups.join(',\\ ')}$ với các tần số $${a}$, $${b}$ và $m$. Biết trung vị của mẫu ghép nhóm là $${x+d}+${f((b+c)*d, 2*b)}$. Tính cỡ mẫu.`,
      size,
      `Trung vị nằm trong nhóm thứ hai, cách đầu nhóm $${f((b+c)*d, 2*b)}$. Theo công thức nội suy, vị trí trung vị bằng $${a}+${b}\\cdot${f(b+c,2*b)}=${a+(b+c)/2}$. Đây là nửa cỡ mẫu, nên cỡ mẫu bằng $${size}$.`,
      [a+b, last, size+c]);
  }

  function sineHalfPeriod(r) {
    const k = int(r, 2, 8), a = int(r, 15, 35), h = int(r, 2, 9);
    const b = pick(r, [-2,2]) * h;
    return numeric('Dùng hai điểm cách nửa chu kỳ để tìm giá trị nhỏ nhất',
      `Cho $y=A+B\\sin(${k}x)$. Biết đồ thị đi qua hai điểm có hoành độ $${f('\\pi',6*k)}$ và $${f('7\\pi',6*k)}$, tung độ tương ứng là $${a+b/2}$ và $${a-b/2}$. Tìm giá trị nhỏ nhất của hàm số.`,
      a - Math.abs(b),
      `Tại hai hoành độ đã cho, giá trị của sin lần lượt là $1/2$ và $-1/2$. Do đó $A+B/2=${a+b/2}$, $A-B/2=${a-b/2}$. Cộng hai đẳng thức cho $A=${a}$, lấy hiệu cho $B=${b}$. Giá trị nhỏ nhất là $A-|B|=${a-Math.abs(b)}$.`,
      [a, a-Math.abs(b)/2, a+Math.abs(b)]);
  }

  function parallelogramVectors(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 6), x = int(r, 2, 7), y = int(r, 2, 8), z = int(r, 2, 6);
    const p = a*k, q = b*k;
    const value = 4 * (c*k)**2;
    return numeric('Dùng hiệu hai vectơ tọa độ để tìm đường chéo của hình bình hành',
      `Trong $Oxyz$, hình bình hành $ABCD$ có hai đường chéo cắt nhau tại $O_1$. Biết $A(${x+p};${y};${z})$, $B(${x};${y+q};${z})$, $C(${x-p};${y};${z})$. Đặt $\\vec u=\\overrightarrow{AB}-\\overrightarrow{AD}$. Tính $|\\vec u|^2+AC^2$.`,
      value,
      `Vì $O_1$ là trung điểm $AC$ nên $O_1=(${x};${y};${z})$. Điểm $D$ đối xứng với $B$ qua $O_1$, do đó $D=(${x};${y-q};${z})$. Hiệu $\\overrightarrow{AB}-\\overrightarrow{AD}=\\overrightarrow{DB}$ có độ dài $${2*q}$. Đường chéo $AC$ dài $${2*p}$. Cộng hai bình phương, được $${value}$.`,
      [(p*p+q*q), (2*p+2*q)**2, (2*p)**2]);
  }

  function varianceAfterAverage(r) {
    const start = int(r, 5, 15), width = 2 * int(r, 2, 8), side = int(r, 3, 10);
    const center = 2 * side, added = 4 * side;
    const groups = [0, 1, 2].map((i) => `[${start+i*width};${start+(i+1)*width})`);
    return numeric('Tính độ giảm phương sai khi thêm vào nhóm ở đúng trung bình',
      `Ba nhóm $${groups.join(',\\ ')}$ có tần số lần lượt là $${side}$, $${center}$ và $${side}$. Thêm $${added}$ số liệu vào nhóm giữa, giữ nguyên hai nhóm ngoài. Khi tính theo giá trị đại diện của nhóm, phương sai giảm bao nhiêu?`,
      width**2 / 4,
      `Hai nhóm ngoài đối xứng và có cùng tần số, nên số trung bình trước và sau đều là giá trị đại diện của nhóm giữa. Nhóm giữa không đóng góp vào tổng bình phương độ lệch. Tổng bình phương độ lệch bằng $2\\cdot${side}\\cdot${width}^2$ ở cả hai mẫu. Cỡ mẫu tăng từ $${4*side}$ lên $${8*side}$, nên phương sai giảm từ $${width**2/2}$ xuống $${width**2/4}$, tức giảm $${width**2/4}$.`,
      [width**2/2, width**2, width]);
  }

  function planeSymmetryAngle(r) {
    const a = int(r, 2, 9), b = int(r, 2, 8), c = int(r, 2, 9);
    const squareNorm = a*a+b*b+c*c;
    const dot = a*a+b*b-c*c;
    return numeric('Dùng hai vectơ pháp tuyến đối xứng để tính góc giữa hai mặt phẳng',
      `Gọi $\\varphi$ là góc giữa hai mặt phẳng $${a}x+${b}y+${c}z=1$ và $${a}x+${b}y-${c}z=2$. Tính $${squareNorm}\\cos\\varphi$.`,
      Math.abs(dot),
      `Hai vectơ pháp tuyến lần lượt là $(${a};${b};${c})$ và $(${a};${b};-${c})$. Tích vô hướng bằng $${dot}$ và mỗi vectơ có độ dài $\\sqrt{${squareNorm}}$. Vì góc giữa hai mặt phẳng thuộc đoạn từ $0^\\circ$ đến $90^\\circ$, công thức dùng giá trị tuyệt đối của tích vô hướng. Vậy $${squareNorm}\\cos\\varphi=${Math.abs(dot)}$.`,
      [dot, squareNorm, a*a+b*b]);
  }

  function maximumRevenue(r) {
    const p = int(r, 3, 10), midpoint = int(r, 8, 19), unit = int(r, 2, 6);
    const linear = 2 * p * midpoint;
    return numeric('Tìm số sản phẩm cho doanh thu lớn nhất rồi đổi đơn vị',
      `Một cửa hàng dự kiến doanh thu $R(x)=${linear}x-${p}x^2$ nghìn đồng nếu bán $x$ lô hàng. Mỗi lô có $${unit}$ sản phẩm, và cửa hàng có thể bán đến $${2*midpoint}$ lô. Theo mô hình, bán bao nhiêu sản phẩm thì doanh thu lớn nhất?`,
      midpoint * unit,
      `Đạo hàm $R'(x)=${linear}-${2*p}x$, dương khi $x<${midpoint}$ và âm khi $x>${midpoint}$. Doanh thu lớn nhất tại $x=${midpoint}$, là một số lô nguyên trong giới hạn cho phép. Số sản phẩm là $${midpoint}\\cdot${unit}=${midpoint*unit}$.`,
      [midpoint, 2*midpoint*unit, linear]);
  }

  return {
    'g10/vector-basics': { VD: oppositeVectors, VDC: (r) => oppositeVectors(r, true) },
    'g10/scalar-multiplication': { VDC: centroidWeights },
    'g10/circles': { VDC: tangentToAxes },
    'g11/parallel-projection': { VD: parallelogramShadow, VDC: (r) => parallelogramShadow(r, true) },
    'g11/line-perpendicular-plane': { VD: spatialRightAngles, VDC: (r) => spatialRightAngles(r, true) },
    'g11/grouped-central-tendency': { VDC: medianClass },
    'g11/trig-function-graphs': { VDC: sineHalfPeriod },
    'g12/vector-coordinate-operations': { VDC: parallelogramVectors },
    'g12/grouped-variance-sd': { VDC: varianceAfterAverage },
    'g12/angle-formulas-space': { VDC: planeSymmetryAngle },
    'g12/derivative-real-problems': { VD: maximumRevenue }
  };
};

