'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function joinedRhombus(r, reverse = false) {
    const [p, q, side] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 7), a = p * k, b = q * k;
    if (reverse) {
      return numeric('Khôi phục đường chéo từ diện tích và hiệu hai nửa đường chéo',
        `Một hình thoi có diện tích $${2 * a * b}$ cm². Hai đường chéo chênh nhau $${2 * (b - a)}$ cm. Tính chu vi hình thoi theo xentimét.`,
        4 * side * k,
        `Hai nửa đường chéo có tích $${a * b}$ và hiệu $${b - a}$. Nếu nửa đường chéo nhỏ là $t$, nửa kia là $t+${b - a}$. Tích $t(t+${b - a})$ tăng theo $t>0$. Thử $t=${a}$ cho đúng tích, nên hai nửa là $${a}$ và $${b}$ cm. Hai đường chéo vuông góc nên cạnh hình thoi bằng $\\sqrt{${a}^2+${b}^2}=${side * k}$ cm. Chu vi bằng $${4 * side * k}$ cm.`,
        [2 * (a + b), 4 * (a + b), 2 * side * k]);
    }
    const d = 2 * int(r, 4, 17);
    return numeric('So sánh diện tích hình thoi với hình vuông cùng đường chéo',
      `Một hình vuông có đường chéo dài $${d}$ cm. Một hình thoi có một đường chéo bằng đường chéo hình vuông, đường chéo kia dài hơn đúng $${2 * k}$ cm. Diện tích hình thoi lớn hơn diện tích hình vuông bao nhiêu cm²?`,
      d * k,
      `Cả hai hình có diện tích bằng nửa tích hai đường chéo. Giữ một đường chéo dài $${d}$ cm và tăng đường kia thêm $${2 * k}$ cm làm diện tích tăng $${d}\\cdot${2 * k}:2=${d * k}$ cm².`,
      [2 * d * k, d * d / 2, (d + 2 * k) * k]);
  }

  function reflectedSlope(r, reverse = false) {
    const h = int(r, 1, 7), j = int(r, 2, 8), t = int(r, 2, 7), slope = int(r, 2, 9);
    const y2 = j + t * slope;
    if (reverse) {
      return numeric('Tìm hệ số góc của đường qua hai điểm đối xứng qua hai trục',
        `Trong mặt phẳng tọa độ, điểm $A(${h};${j})$ được lấy đối xứng qua trục tung thành $A'$, còn điểm $B(${h + t};${y2})$ được lấy đối xứng qua trục hoành thành $B'$. Tính tích của hệ số góc đường thẳng $A'B'$ với $${2 * h + t}$.`,
        -j - y2,
        `Ta có $A'(-${h};${j})$ và $B'(${h + t};-${y2})$. Hệ số góc là $\\dfrac{-${y2}-${j}}{${h+t}+${h}}=${f(-j-y2, 2*h+t)}$. Nhân với $${2*h+t}$ được $${-j-y2}$.`,
        [j + y2, j - y2, y2 - j]);
    }
    return numeric('Xác định tung độ ở một điểm khác của đường thẳng song song',
      `Đường thẳng $d$ đi qua $A(${h};${j})$ và $B(${h+t};${y2})$. Đường thẳng $e$ song song với $d$ và đi qua điểm $(0;${-j})$. Điểm của $e$ có hoành độ $${t}$ thì tung độ bằng bao nhiêu?`,
      slope * t - j,
      `Hệ số góc của $d$ là $(${y2}-${j}):${t}=${slope}$. Hai đường song song có cùng hệ số góc, nên $e$ có phương trình $y=${slope}x-${j}$. Thay $x=${t}$, được $y=${slope * t - j}$.`,
      [slope * t, slope * t + j, y2]);
  }

  function improvedEstimate(r) {
    const unit = int(r, 4, 10), n = 5 * unit;
    const shortfall = int(r, 2, unit - 1), added = int(r, 3, 7);
    return numeric('Đưa xác suất thực nghiệm lên sát xác suất lí thuyết',
      `Một vòng quay có năm ô bằng nhau, trong đó hai ô màu đỏ. Trong $${n}$ lần đầu, kim chỉ ô đỏ $${2 * unit - shortfall}$ lần. Quay thêm $${5 * added}$ lần. Hỏi xác suất thực nghiệm kim chỉ ô đỏ tính gộp đạt đúng xác suất lí thuyết khi có bao nhiêu lần chỉ ô đỏ trong lượt quay thêm?`,
      2 * added + shortfall,
      `Xác suất lí thuyết bằng $2/5$. Sau cả hai lượt có $${n + 5 * added}$ lần quay, nên để tỉ lệ đúng $2/5$ cần $${2 * (unit + added)}$ lần chỉ ô đỏ. Lượt đầu đã có $${2 * unit - shortfall}$ lần, nên cần thêm $${2 * added + shortfall}$ lần chỉ ô đỏ.`,
      [2 * added, 2 * added - shortfall, 2 * (unit + added)]);
  }

  function similarCut(r) {
    const outer = int(r, 4, 9), inner = int(r, 2, outer - 1), k = int(r, 2, 8);
    const strip = (outer ** 2 - inner ** 2) * k;
    return numeric('Suy diện tích cả tam giác từ dải cắt song song',
      `Trong tam giác $ABC$, đoạn $DE$ song song với $BC$, với $D$ thuộc $AB$ và $E$ thuộc $AC$. Biết $AD:AB=${inner}:${outer}$ và tứ giác $DBCE$ có diện tích $${strip}$ cm². Tính diện tích tam giác $ABC$ theo cm².`,
      outer ** 2 * k,
      `Hai tam giác $ADE$ và $ABC$ đồng dạng với tỉ số $${inner}:${outer}$. Tỉ số diện tích là $${inner ** 2}:${outer ** 2}$. Vậy dải $DBCE$ ứng với $${outer ** 2 - inner ** 2}$ phần diện tích, mỗi phần bằng $${k}$ cm². Tam giác $ABC$ ứng với $${outer ** 2}$ phần, có diện tích $${outer ** 2 * k}$ cm².`,
      [inner ** 2 * k, strip + inner * k, outer * outer * k + strip]);
  }

  function systemConsistency(r, reverse = false) {
    const a = int(r, 2, 9), b = int(r, 2, 8), multiple = int(r, 2, 7), x = int(r, 2, 7), y = int(r, 1, 6);
    const c = a * x + b * y;
    if (reverse) {
      const m = int(r, 2, 7);
      const offset = int(r, 1, 11);
      return numeric('Tìm tham số để hai phương trình biểu diễn cùng một đường thẳng',
        `Tìm $k$ để hệ $\\begin{cases}${a}x+${b}y=${c}\\\\${multiple * a}x+${multiple * b}y=${m}k+${offset}\\end{cases}$ có vô số nghiệm. Tính $${m}k$.`,
        multiple * c - offset,
        `Vế trái thứ hai bằng $${multiple}$ lần vế trái thứ nhất. Khi $${m}k+${offset}=${multiple}\\cdot${c}$, hai phương trình biểu diễn cùng một đường thẳng và mỗi điểm trên đó là một nghiệm. Nếu hai hằng số lệch tỉ lệ, hệ vô nghiệm. Vậy $${m}k=${multiple * c - offset}$.`,
        [multiple * c, multiple * c + offset, c - offset]);
    }
    const ans = multiple * c;
    const lower = (multiple - 1) * c;
    const upper = (multiple + 1) * c;
    return numeric('Nhận biết cặp phương trình trùng nhau từ tỉ lệ hệ số',
      `Cho hai phương trình $${a}x+${b}y=${c}$ và $${multiple * a}x+${multiple * b}y=t$. Giá trị nào của $t$ làm cho mọi nghiệm của phương trình đầu đều là nghiệm của phương trình thứ hai?`,
      ans,
      `Vế trái của phương trình thứ hai bằng $${multiple}$ lần vế trái thứ nhất. Với bất kì nghiệm nào của phương trình đầu, vế trái thứ hai luôn bằng $${multiple}\\cdot${c}=${ans}$. Vậy $t=${ans}$.`,
      [lower, upper, c]);
  }

  function matchedSectors(r, reverse = false) {
    const n = pick(r, [22, 24, 27, 30, 33, 36, 40, 45, 48, 54, 57, 60, 63, 66, 72, 75, 80]), k = int(r, 2, 7);
    if (reverse) {
      const radiusLarge = 4 * k, radiusSmall = 2 * k;
      return numeric('So sánh độ dài cung khi hai hình quạt có cùng diện tích',
        `Hai hình quạt tròn có cùng diện tích. Hình thứ nhất có bán kính $${radiusLarge}$ cm và góc ở tâm $${n}$ độ. Hình thứ hai có bán kính $${radiusSmall}$ cm. Độ dài cung của hình thứ hai gấp bao nhiêu lần độ dài cung của hình thứ nhất?`,
        2,
        `Diện tích hình quạt bằng nửa tích bán kính và độ dài cung, theo hai công thức $S=\\pi R^2\\alpha/360$ và $\\ell=2\\pi R\\alpha/360$. Vì diện tích bằng nhau và bán kính hình thứ hai bằng nửa hình thứ nhất, cung thứ hai dài gấp $2$ lần. Góc ở tâm của hình thứ hai là $${4*n}^\\circ$, phù hợp với một hình quạt.`,
        [4, 1, 0.5]);
    }
    const right = n + 45;
    return numeric('Lấy hiệu hai độ dài cung cùng bán kính',
      `Hai cung của một đường tròn bán kính $${4*k}$ cm lần lượt có góc ở tâm $${n}$ và $${right}$ độ. Cung dài hơn chênh cung ngắn một đoạn $m\\pi$ cm. Tính $m$.`,
      k,
      `Góc ở tâm chênh $45^\\circ$, bằng $1/8$ vòng tròn. Vì cùng bán kính, hiệu độ dài hai cung bằng $1/8$ chu vi, tức $${2*4*k}\\pi:8=${k}\\pi$ cm.`,
      [2*k, k/2, k+1]);
  }

  function pairSamples(r, reverse = false) {
    const a = int(r, 2, 9), b = int(r, 2, 7), n = a + b;
    if (reverse) {
      const mismatched = 2 * a * b;
      return numeric('Đếm cặp có thứ tự cùng màu bằng cách loại cặp khác màu',
        `Hộp có $${a}$ thẻ đỏ và $${b}$ thẻ xanh, các thẻ đều đánh số khác nhau. Rút lần lượt hai thẻ phân biệt, có ghi thứ tự. Có bao nhiêu kết quả trong không gian mẫu mà hai thẻ cùng màu?`,
        n * (n - 1) - mismatched,
        `Có $${n}\\cdot${n - 1}$ cặp có thứ tự. Hai thẻ khác màu có $2\\cdot${a}\\cdot${b}=${mismatched}$ cặp, vì mỗi cặp một đỏ một xanh được xếp theo hai thứ tự. Trừ đi được $${n * (n - 1) - mismatched}$ cặp cùng màu.`,
        [mismatched, (n * (n - 1) - mismatched) / 2, n * n - mismatched]);
    }
    return numeric('Đếm không gian mẫu của hai lượt chọn từ hai nhóm',
      `Một túi A có $${a}$ thẻ phân biệt và túi B có $${b}$ thẻ phân biệt. Lấy một thẻ từ túi A và một thẻ từ túi B, ghi kết quả theo thứ tự túi A rồi túi B. Có bao nhiêu phần tử trong không gian mẫu?`,
      a * b,
      `Mỗi lựa chọn của túi A ghép được với mọi lựa chọn của túi B. Có $${a}\\cdot${b}=${a * b}$ kết quả.`,
      [a + b, 2 * a * b, (a - 1) * b]);
  }

  function shiftedRoots(r) {
    const a = int(r, 2, 9), b = a + int(r, 1, 7), shift = int(r, 1, 7);
    const sum = a + b, product = a * b;
    const shiftedProduct = product + shift * sum + shift ** 2;
    return numeric('Tìm tích hai nghiệm sau khi tịnh tiến bằng hệ thức Viète',
      `Gọi $x_1,x_2$ là hai nghiệm của $x^2-${sum}x+${product}=0$. Đặt $u=x_1+${shift}$ và $v=x_2+${shift}$. Tính $uv$ mà không cần giải phương trình.`,
      shiftedProduct,
      `Theo Viète, $x_1+x_2=${sum}$ và $x_1x_2=${product}$. Khai triển được $uv=x_1x_2+${shift}(x_1+x_2)+${shift ** 2}=${product}+${shift}\\cdot${sum}+${shift ** 2}=${shiftedProduct}$.`,
      [shiftedProduct - shift ** 2, product - shift * sum + shift ** 2, product + shift ** 2]);
  }

  return {
    'g8/rhombuses-and-squares': { VD: joinedRhombus, VDC: (r) => joinedRhombus(r, true) },
    'g8/gradient-of-a-line': { VD: reflectedSlope, VDC: (r) => reflectedSlope(r, true) },
    'g8/experimental-theoretical-probability': { VDC: improvedEstimate },
    'g8/similar-triangles': { VDC: similarCut },
    'g9/simultaneous-equations-intro': { VD: systemConsistency, VDC: (r) => systemConsistency(r, true) },
    'g9/arc-length-sector-area': { VD: matchedSectors, VDC: (r) => matchedSectors(r, true) },
    'g9/random-experiments-sample-space': { VD: pairSamples, VDC: (r) => pairSamples(r, true) },
    'g9/vietes-theorem': { VDC: shiftedRoots }
  };
};

