'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function vectorWeights(r) {
    const a = int(r, 2, 8), b = a + int(r, 1, 7), k = int(r, 2, 5);
    return numeric('Tìm hệ số vectơ từ vị trí điểm chia đoạn',
      `Cho tam giác $ABC$ và điểm $M$ nằm trong đoạn $BC$, với $BM=${a}$ và $MC=${b}$. Biết $m\\overrightarrow{AB}+${a * k}\\overrightarrow{AC}=(m+${a * k})\\overrightarrow{AM}$. Tìm $m$.`,
      b * k,
      `Chuyển các số hạng chứa $\\overrightarrow{AM}$ sang trái. Vì $\\overrightarrow{AB}-\\overrightarrow{AM}=\\overrightarrow{MB}$ và $\\overrightarrow{AC}-\\overrightarrow{AM}=\\overrightarrow{MC}$, ta được $m\\overrightarrow{MB}+${a * k}\\overrightarrow{MC}=\\vec 0$. Hai vectơ $\\overrightarrow{MB}$ và $\\overrightarrow{MC}$ ngược hướng, nên $m\\cdot${a}=${a * k}\\cdot${b}$. Vậy $m=${b * k}$.`,
      [a * k, b, (a + b) * k]);
  }

  function equalVectors(r) {
    const columns = int(r, 4, 9), rows = int(r, 3, 8), right = int(r, 1, 3), up = int(r, 1, 2);
    const answer = (columns + 1 - right) * (rows + 1 - up);
    return numeric('Đếm các vectơ cùng hướng và cùng độ dài trên lưới ô vuông',
      `Một lưới hình chữ nhật gồm $${columns}$ cột và $${rows}$ hàng ô vuông. Vectơ $\\vec u$ đi từ một nút lưới sang phải $${right}$ ô và lên $${up}$ ô. Tính cả $\\vec u$, có bao nhiêu vectơ bằng $\\vec u$ mà cả điểm đầu và điểm cuối đều là nút của lưới?`,
      answer,
      `Các vectơ bằng $\\vec u$ dịch chuyển sang phải $${right}$ ô và lên $${up}$ ô, nên mỗi điểm đầu chọn được xác định đúng một điểm cuối. Lưới có $${columns + 1}$ cột nút và $${rows + 1}$ hàng nút. Điểm đầu không nằm ở $${right}$ cột nút ngoài cùng bên phải hoặc $${up}$ hàng nút trên cùng. Còn $${columns + 1 - right}$ cột và $${rows + 1 - up}$ hàng để chọn, nên có $${answer}$ vectơ.`,
      [(columns - right) * (rows - up), (columns + 1) * (rows + 1), 2 * answer]);
  }

  function recoverSin(r) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37], [9, 40, 41]]);
    const [u, v] = pick(r, [[a, b], [b, a]]);
    return numeric('Khôi phục sin từ tổng sin và côsin của góc tù',
      `Góc $\\alpha$ là góc tù và $\\sin\\alpha+\\cos\\alpha=${f(u - v, c)}$. Tính $${c}\\sin\\alpha$.`,
      u,
      `Từ $\\sin^2\\alpha+\\cos^2\\alpha=1$, ta có $(\\sin\\alpha-\\cos\\alpha)^2=2-(\\sin\\alpha+\\cos\\alpha)^2=${f((u + v) ** 2, c * c)}$. Góc tù có $\\sin\\alpha>0$ và $\\cos\\alpha<0$ nên $\\sin\\alpha-\\cos\\alpha=${f(u + v, c)}$. Cộng hai phương trình cho $2\\sin\\alpha=${f(2 * u, c)}$. Vậy $${c}\\sin\\alpha=${u}$.`,
      [v, u + v, u - v]);
  }

  function mixedOrder(r) {
    const n = int(r, 12, 24), b = int(r, 2, 5), gap = int(r, 2, 6), threshold = int(r, 5, n - 2);
    const a = b + gap, budget = b * n + gap * threshold + int(r, 1, gap - 1);
    return numeric('Đếm phương án nguyên thỏa ngân sách và số lượng cố định',
      `Một cửa hàng đặt đúng $${n}$ hộp gồm hai loại. Mỗi hộp loại A giá $${10 * a}$ nghìn đồng và mỗi hộp loại B giá $${10 * b}$ nghìn đồng. Cửa hàng mua ít nhất một hộp mỗi loại và chi không quá $${10 * budget}$ nghìn đồng. Có bao nhiêu phương án chọn số hộp hai loại?`,
      threshold,
      `Gọi $x,y$ lần lượt là số hộp loại A và B. Tính tiền theo chục nghìn đồng cho $${a}x+${b}y\\le${budget}$. Vì $y=${n}-x$, ta có $${gap}x\\le${budget - b * n}$ và $1\\le x\\le${n - 1}$. Số nguyên lớn nhất được phép là $${threshold}$, nên $x$ nhận đúng $${threshold}$ giá trị nguyên dương. Mỗi $x$ xác định duy nhất $y$.`,
      [threshold - 1, threshold + 1, n - 1]);
  }

  function missingQuartile(r) {
    const a = int(r, 8, 30), k = int(r, 2, 9), p = int(r, 1, 8);
    const mean = a + 3 * k + p, unknown = a + 7 * k + 7 * p;
    const ordered = [0, 1, 2, 3, 4, 5].map((i) => a + i * k);
    return numeric('Kết hợp số trung bình và tứ phân vị khi thiếu một số liệu',
      `Mẫu số liệu gồm bảy giá trị, trong đó sáu giá trị là $${ordered.join(', ')}$ và giá trị còn thiếu lớn hơn cả sáu giá trị này. Số trung bình của mẫu là $${mean}$. Tìm hiệu giữa số liệu lớn nhất và tứ phân vị thứ nhất $Q_1$.`,
      unknown - ordered[1],
      `Tổng của sáu giá trị đã biết là $${6 * a + 15 * k}$. Tổng cả bảy giá trị bằng $7\\cdot${mean}=${7 * mean}$, nên số liệu lớn nhất là $${unknown}$. Mẫu có bảy số liệu, nửa dưới sau khi bỏ trung vị gồm $${ordered.slice(0, 3).join(', ')}$. Trung vị của nửa dưới là $Q_1=${ordered[1]}$. Hiệu cần tìm là $${unknown}-${ordered[1]}=${unknown - ordered[1]}$.`,
      [unknown, unknown - ordered[3], unknown - ordered[0]]);
  }

  function circleTangent(r) {
    const k = int(r, 1, 6), u = int(r, 2, 6), mid = int(r, 2, 14), h = 2 * k, d = 2 * u * k;
    const radius = k * (u * u + 1);
    return numeric('Tìm bán kính đường tròn qua hai điểm và tiếp xúc trục hoành',
      `Trong $Oxy$, một đường tròn đi qua $A(${mid - d};${h})$ và $B(${mid + d};${h})$, đồng thời tiếp xúc với trục hoành. Tính bán kính đường tròn.`,
      radius,
      `Đường trung trực của $AB$ là $x=${mid}$. Vì hai điểm có tung độ dương, đường tròn tiếp xúc trục hoành phải có tâm phía trên trục hoành. Viết tâm là $(${mid};R)$ với $R>0$. Từ khoảng cách tới $A$, $${d}^2+(R-${h})^2=R^2$, suy ra $${2 * h}R=${d * d + h * h}$. Do đó bán kính là $R=${radius}$.`,
      [d, h, radius + k]);
  }

  function obliqueProjection(r, inverse = false) {
    const a = int(r, 3, 9), b = int(r, 4, 10), k = int(r, 2, 6);
    const projection = inverse ? a : a * k;
    const onLine = inverse ? a * k : a;
    const extra = inverse
      ? `Hình chiếu của cả thanh $AC$ đo được $${a + b}$ cm. Tính độ dài thanh $AC$ theo xentimét.`
      : `Biết $BC=${b}$ cm. Tính độ dài $B'C'$ theo xentimét.`;
    return numeric(inverse ? 'Khôi phục chiều dài thanh từ tỉ số hình chiếu song song' : 'Áp dụng bảo toàn tỉ số cho hai đoạn thẳng cùng phương',
      `Trên thanh thẳng $AC$, điểm $B$ nằm giữa $A$ và $C$. Hình chiếu song song của $A,B,C$ trên mặt phẳng lần lượt là $A',B',C'$. Biết $AB=${onLine}$ cm và $A'B'=${projection}$ cm. ${extra}`,
      inverse ? (a + b) * k : b * k,
      inverse
        ? `Phép chiếu song song bảo toàn tỉ số độ dài của hai đoạn cùng nằm trên thanh, nên $AC:A'C'=AB:A'B'=${k}$. Suy ra $AC=${k}\\cdot${a + b}=${(a + b) * k}$ cm.`
        : `Hai đoạn $AB$ và $BC$ cùng nằm trên thanh, nên $B'C':BC=A'B':AB=${k}$. Do đó $B'C'=${k}\\cdot${b}=${b * k}$ cm.`,
      [b, a * k, inverse ? a + b : (a + b) * k]);
  }

  function perpendicularBase(r, inverse = false) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 7);
    const layout = `Cho hình chóp $S.ABC$ với $SA\\perp(ABC)$ và $\\triangle ABC$ vuông tại $B$. Trong đáy, gọi $H$ là chân đường vuông góc từ $B$ đến $AC$.`;
    const reasoning = `Vì $SA\\perp(ABC)$ nên $BH\\perp SA$. Theo cách dựng, $BH\\perp AC$. Hai đường $SA$ và $AC$ cắt nhau trong $(SAC)$, do đó $BH\\perp(SAC)$. Điểm $H$ nằm trên mặt phẳng này, nên đoạn vuông góc cần tìm là $BH$.`;
    if (inverse) {
      return numeric('Khôi phục cạnh huyền từ đoạn vuông góc với mặt bên',
        layout + ` Đoạn vuông góc từ $B$ đến mặt phẳng $(SAC)$ dài $${a * b * k}$ cm và $AB:BC=${a}:${b}$. Tính $AC$ theo xentimét.`,
        c * c * k,
        reasoning + ` Đặt $AB=${a}t$, $BC=${b}t$ với $t>0$, ta có $AC=${c}t$ theo định lí Pythagore. Tính diện tích tam giác $ABC$ theo hai cách cho $BH\\cdot AC=AB\\cdot BC$. Thay số được $t=${c * k}$, nên $AC=${c * c * k}$ cm.`,
        [c * k, a * b * k, (a + b) * c * k]);
    }
    return numeric('Xác định và tính đoạn vuông góc đến mặt bên',
      layout + ` Biết $AB=${a * c * k}$ cm và $BC=${b * c * k}$ cm. Tính độ dài đoạn vuông góc từ $B$ đến mặt phẳng $(SAC)$ theo xentimét.`,
      a * b * k,
      reasoning + ` Theo Pythagore, $AC=${c * c * k}$ cm. Tính diện tích tam giác $ABC$ theo hai cách cho $BH=AB\\cdot BC:AC=${a * b * k}$ cm.`,
      [a * c * k, b * c * k, a * b * c * k]);
  }

  function rationalTangent(r, inverse = false) {
    const k = int(r, 2, 12), d = int(r, 2, 9), b = k + d;
    if (inverse) {
      return numeric('Tìm hai tham số để tiếp tuyến tại một hoành độ nằm ngang',
        `Cho hàm số $f(x)=${f('(x+a)^2', 'x+' + b)}$. Có hai giá trị của $a$ để tiếp tuyến tại điểm có hoành độ $x=-${k}$ nằm ngang. Tính tổng của hai giá trị đó.`,
        2 * b,
        `Tại $x=-${k}$, mẫu số của $f$ khác $0$. Quy tắc đạo hàm thương cho $f'(x)=${f('(x+a)[2(x+' + b + ')-(x+a)]', '(x+' + b + ')^2')}$. Tiếp tuyến nằm ngang khi $f'(-${k})=0$, tương đương $(a-${k})(${k + 2 * d}-a)=0$. Hai giá trị của $a$ là $${k}$ và $${k + 2 * d}$, có tổng $${2 * b}$.`,
        [k + 2 * d, 2 * d, 2 * k]);
    }
    const a = int(r, 2, 9), t = int(r, 1, 7);
    const slope = (t + a) * (t + 2 * b - a);
    return numeric('Tính hệ số góc tiếp tuyến bằng quy tắc đạo hàm thương',
      `Tiếp tuyến của đồ thị $f(x)=${f('(x+' + a + ')^2', 'x+' + b)}$ tại điểm có hoành độ $x=${t}$ có hệ số góc $m$. Tính $${(t + b) ** 2}m$.`,
      slope,
      `Đạo hàm thương là $f'(x)=${f('2(x+' + a + ')(x+' + b + ')-(x+' + a + ')^2', '(x+' + b + ')^2')}$. Thay $x=${t}$, rồi nhân với $${(t + b) ** 2}$ để khử mẫu. Kết quả là $${t + a}\\cdot[2\\cdot${t + b}-${t + a}]=${slope}$.`,
      [(t + a) ** 2, 2 * (t + a) * (t + b), (t + b) ** 2]);
  }

  function perpendicularDiagonals(r, inverse = false) {
    const a = int(r, 2, 9), d = int(r, 2, 9), b = a + d;
    const stem = `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${a}$ cm, $AD=${b}$ cm.`;
    if (inverse) {
      return numeric('Dùng thiết diện chữ nhật để nhận ra hai đường chéo vuông góc',
        stem + ` Biết hai đường thẳng $AC'$ và $B'D$ vuông góc. Tính $(AA')^2$ theo cm².`,
        b * b - a * a,
        `Tứ giác $AB'C'D$ là hình bình hành vì $AD$ và $B'C'$ song song và bằng nhau. Vì cạnh $AD$ vuông góc với cả $AB$ và $AA'$ nên $AD\\perp(ABB'A')$, suy ra $AD\\perp AB'$. Vậy $AB'C'D$ là hình chữ nhật. Hai đường chéo của nó vuông góc nên nó là hình vuông, có $AB'=AD=${b}$ cm. Trong tam giác vuông $ABB'$, $(AA')^2=(BB')^2=(AB')^2-(AB)^2=${b * b - a * a}$ cm².`,
        [d * d, b * b + a * a, b * b]);
    }
    return numeric('Dùng góc giữa hai đường chéo để xác định cạnh bên',
      stem + ` Biết $AC'\\perp A'C$. Tính $(AA')^2$ theo cm².`,
      a * a + b * b,
      `Hai đường $AC'$ và $A'C$ là hai đường chéo của hình chữ nhật $ACC'A'$. Do chúng vuông góc, hình chữ nhật đó là hình vuông, nên $AA'=AC$. Định lí Pythagore trong đáy cho $(AC)^2=(AB)^2+(AD)^2=${a * a + b * b}$ cm².`,
      [a * a, b * b, (a + b) ** 2]);
  }

  function oppositeFaces(r) {
    const a = int(r, 2, 18);
    return numeric('Tìm diện tích đáy từ điều kiện vuông góc của hai mặt bên đối diện',
      `Cho hình chóp tứ giác đều $S.ABCD$. Hai mặt phẳng $(SAB)$ và $(SCD)$ vuông góc. Gọi $M$ là trung điểm $AB$ và biết $SM=${a}\\sqrt{2}$ cm. Tính diện tích đáy theo cm².`,
      4 * a * a,
      `Gọi $N$ là trung điểm $CD$, $O$ là tâm đáy. Giao tuyến của $(SAB)$ và $(SCD)$ là đường qua $S$ song song với $AB$ và $CD$. Hai đường $SM$ và $SN$ lần lượt nằm trong hai mặt phẳng và cùng vuông góc với giao tuyến, vì các tam giác $SAB$, $SCD$ cân tại $S$. Do hai mặt phẳng vuông góc, $SM\\perp SN$. Tam giác $SMN$ vuông cân tại $S$ nên $MN=SM\\sqrt{2}=${2 * a}$ cm. Đoạn $MN$ nối trung điểm của hai cạnh đối diện hình vuông, nên bằng cạnh đáy. Diện tích đáy là $${4 * a * a}$ cm².`,
      [2 * a * a, a * a, 8 * a * a]);
  }

  function logBases(r) {
    const m = int(r, 2, 8), n = int(r, 2, 8), p = int(r, 2, 7);
    const answer = m * n + p;
    return numeric('Đổi cơ số qua nhiều quan hệ lôgarit',
      `Cho $a,b,c>1$ và $\\log_a b=${m}$, $\\log_b c=${n}$. Tính $\\log_a(a^${p}c)$.`,
      answer,
      `Theo định nghĩa, $b=a^{${m}}$ và $c=b^{${n}}=(a^{${m}})^{${n}}=a^{${m * n}}$. Vậy $a^{${p}}c=a^{${p + m * n}}$. Lấy lôgarit cơ số $a$, ta được $${answer}$.`,
      [m + n + p, m * n, m * n * p]);
  }

  function unknownExponent(r) {
    const a = int(r, 2, 5), b = int(r, 2, 9), c = int(r, 2, 5), k = int(r, 2, 7), half = 2 * k;
    const e = (a + b) * k - a;
    return numeric('Kết hợp các tính chất của luỹ thừa để khôi phục số mũ',
      `Tìm $2x$ biết $x$ là số thực thỏa $\\dfrac{(${c}^{${a}})^{x-1}}{(${c}^{-${b}})^x}=${c}^{${e}}$.`,
      half,
      `Quy về cơ số $${c}$, vế trái bằng $${c}^{${a}(x-1)+${b}x}=${c}^{${a + b}x-${a}}$. Vì cơ số $${c}>1$, hai số mũ phải bằng nhau. Do đó $${a + b}x=${e + a}$, suy ra $x=${k}$ và $2x=${half}$.`,
      [k, e, half + 2]);
  }

  function accumulatedArea(r, inverse = false) {
    const a = int(r, 2, 9), k = int(r, 2, 8);
    const end = a + 2 * k;
    const area = 4 * k * k * k;
    if (inverse) {
      return numeric('Khôi phục cận tích phân từ diện tích hàm số trên một khoảng',
        `Cho $t>${a}$. Hình phẳng giới hạn bởi đồ thị $y=\\dfrac32(x-${a})^2$, trục hoành và hai đường thẳng $x=${a}$, $x=t$ có diện tích $${area}$. Tìm $t$.`,
        end,
        `Hàm số không âm nên diện tích bằng $\\displaystyle\\int_{${a}}^t\\dfrac32(x-${a})^2\\,\\mathrm dx=\\dfrac{(t-${a})^3}{2}$. Từ diện tích đã biết, $(t-${a})^3=${2 * area}=(${2 * k})^3$. Vậy $t=${a}+${2 * k}=${end}$.`,
        [2 * k, a + k, a + 4 * k]);
    }
    return numeric('Tính tích phân bằng nguyên hàm của một luỹ thừa hàm hợp',
      `Tính $\\displaystyle\\int_{${a}}^{${end}}\\dfrac32(x-${a})^2\\,\\mathrm dx$.`,
      area,
      `Một nguyên hàm của $\\dfrac32(x-${a})^2$ là $F(x)=\\dfrac12(x-${a})^3$. Lấy $F(${end})-F(${a})=\\dfrac12\\cdot(${2 * k})^3-0=${area}$.`,
      [2 * area, k ** 3, 6 * k ** 2]);
  }

  function planeSections(r) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 2, 7), d = c * k;
    return numeric('Dùng khoảng cách từ tâm đến mặt phẳng để tìm bán kính mặt cắt',
      `Trong $Oxyz$, mặt cầu $(S)$ có bán kính $${c * k}$ và tâm $I(1;2;3)$. Mặt phẳng $${a}(x-1)+${b}(y-2)+${a * c * k}=0$ cắt mặt cầu theo một đường tròn. Tìm bán kính của đường tròn đó.`,
      b * k,
      `Khoảng cách từ $I$ đến mặt phẳng bằng $\\dfrac{${a * c * k}}{\\sqrt{${a}^2+${b}^2}}=${a * k}$. Gọi $H$ là hình chiếu vuông góc của $I$ trên mặt phẳng. Với điểm $M$ thuộc đường tròn giao tuyến, tam giác $IHM$ vuông tại $H$ và $IM=${d}$. Bán kính cần tìm là $HM=\\sqrt{${d ** 2}-${(a * k) ** 2}}=${b * k}$.`,
      [a * k, d, (c - a) * k]);
  }

  function conditionalMix(r) {
    const a = int(r, 3, 9), b = int(r, 3, 9), p = int(r, 2, 5), q = int(r, 2, 5);
    const { n, d } = Q(a, a + b);
    return numeric('Khôi phục số phần tử khi biết hai xác suất có điều kiện',
      `Một nhóm khảo sát gồm học sinh khối A và khối B. Có $${a * p}$ học sinh khối A và $${b * q}$ học sinh khối B tham gia câu lạc bộ. Trong khối A, tỷ lệ tham gia là $${f(p, p + 1)}$ và trong khối B là $${f(q, q + 1)}$. Chọn ngẫu nhiên một học sinh trong nhóm biết rằng học sinh đó không tham gia câu lạc bộ. Viết xác suất để em đó thuộc khối A dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n + d,
      `Từ tỷ lệ của từng khối, quy mô khối A là $${a * p}:${f(p, p + 1)}=${a * (p + 1)}$ và khối B là $${b * q}:${f(q, q + 1)}=${b * (q + 1)}$. Số không tham gia ở hai khối là $${a}$ và $${b}$. Khi đã biết người được chọn không tham gia, không gian xét chỉ gồm $${a + b}$ học sinh, nên xác suất bằng $${f(a, a + b)}=${f(n, d)}$. Cộng tử và mẫu, được $${n + d}$.`,
      [a + b, 2 * a + b, a * p + b * q]);
  }

  return {
    'g10/scalar-multiplication': { VDC: vectorWeights },
    'g10/vector-basics': { VDC: equalVectors },
    'g10/trig-ratios-0-180': { VDC: recoverSin },
    'g10/linear-inequality-two-variables': { VDC: mixedOrder },
    'g10/central-tendency': { VDC: missingQuartile },
    'g10/circles': { VDC: circleTangent },
    'g11/parallel-projection': { VD: obliqueProjection, VDC: (r) => obliqueProjection(r, true) },
    'g11/line-perpendicular-plane': { VD: perpendicularBase, VDC: (r) => perpendicularBase(r, true) },
    'g11/differentiation-rules': { VD: rationalTangent, VDC: (r) => rationalTangent(r, true) },
    'g11/perpendicular-lines-space': { VD: perpendicularDiagonals, VDC: (r) => perpendicularDiagonals(r, true) },
    'g11/perpendicular-planes': { VDC: oppositeFaces },
    'g11/logarithms': { VDC: logBases },
    'g11/real-exponents': { VDC: unknownExponent },
    'g12/review-integrals': { VD: accumulatedArea, VDC: (r) => accumulatedArea(r, true) },
    'g12/review-coordinates-space': { VDC: planeSections },
    'g12/conditional-probability-intro': { VDC: conditionalMix }
  };
};
