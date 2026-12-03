'use strict';

const { polyT, Q } = require('../assets/tools/exgen.js');
const poly = (...coefficients) => polyT(coefficients, { q: ({ n }) => String(n) });

module.exports = function ({ int, pick, f, paren, numeric }) {
  function order(r, inverse = false) {
    const a = int(r, 5, 24), b = int(r, 4, 10), c = int(r, 2, 7), d = int(r, 2, 8), x = int(r, 2, a - 2);
    const quotient = (a - x) * c, result = (quotient + b) * d;
    if (inverse) {
      return numeric('Tìm số chưa biết bằng cách đảo ngược nhiều phép tính',
        `Điền số tự nhiên $x$ vào biểu thức $[(${a}-x)\\cdot${c * d}:${d}+${b}]\\cdot${d}=${result}$.`, x,
        `Chia $${result}$ cho $${d}$ rồi trừ $${b}$, được $(${a}-x)\\cdot${c * d}:${d}=${quotient}$. Nhân với $${d}$ rồi chia cho $${c * d}$, được $${a}-x=${a - x}$. Vậy $x=${x}$.`,
        [a - x, a + x, x + b]);
    }
    return numeric('Tính biểu thức có nhiều tầng dấu ngoặc',
      `Tính $[(${a}-${x})\\cdot${c * d}:${d}+${b}]\\cdot${d}$.`, result,
      `Tính ngoặc trong được $${a}-${x}=${a - x}$. Thực hiện nhân và chia từ trái sang phải, được $${a - x}\\cdot${c * d}:${d}=${quotient}$. Cộng $${b}$ trong ngoặc vuông, rồi nhân $${d}$, được $${result}$.`,
      [quotient + b, quotient * d + b, result - b]);
  }

  function temperatures(r, inverse = false) {
    const start = -int(r, 4, 21), rise = int(r, 2, 7), time = int(r, 2, 8), fall = rise * int(r, 2, 4);
    const high = start + (rise + fall) * time, final = start + rise * time;
    const given = `Lúc đầu, nhiệt độ của phòng A là $${start}^\\circ\\mathrm C$ và của B là $${high}^\\circ\\mathrm C$. Nhiệt độ hai phòng đổi đều theo giờ.`;
    if (inverse) {
      const multiple = fall / rise;
      return numeric('Khôi phục nhiệt độ lúc hai phòng bằng nhau từ tốc độ trái dấu',
        given + ` A ấm dần, B lạnh dần. Trong cùng một giờ, số độ B giảm gấp $${multiple}$ lần số độ A tăng. Khi nhiệt độ hai phòng vừa bằng nhau, nhiệt độ đó là bao nhiêu độ C?`, final,
        `Ban đầu B cao hơn A $${high}-${paren(start)}=${high - start}$ độ. Khi gặp nhau, độ giảm của B gấp $${multiple}$ lần độ tăng của A. Hai độ thay đổi cộng lại bằng chênh lệch ban đầu. A tăng $${high - start}:${multiple + 1}=${rise * time}$ độ, nên nhiệt độ chung là $${start}+${rise * time}=${final}$ độ C.`,
        [high - rise * time, final - rise * time, rise * time]);
    }
    return numeric('So sánh nhiệt độ sau hai thay đổi trái dấu',
      given + ` Mỗi giờ A tăng $${rise}$ độ, còn B giảm $${fall}$ độ. Sau $${time + 1}$ giờ, nhiệt độ A cao hơn B bao nhiêu độ C?`, rise + fall,
      `Sau $${time + 1}$ giờ, A có $${start}+${rise}\\cdot${time + 1}=${final + rise}$ độ C. B có $${high}-${fall}\\cdot${time + 1}=${final - fall}$ độ C. Hiệu bằng $${final + rise}-${paren(final - fall)}=${rise + fall}$ độ C.`,
      [fall - rise, high - start, rise]);
  }

  function squareFlowerbed(r) {
    const side = int(r, 6, 18), strip = int(r, 2, 7), length = side + 2 * strip;
    const area = length ** 2 - side ** 2;
    return numeric('Tìm chiều rộng viền vuông từ tổng chu vi và diện tích',
      `Một bồn hoa hình vuông có lối đi rộng đều bao quanh phía ngoài. Tổng chu vi mép trong và mép ngoài của lối đi là $${4 * (side + length)}$ m. Diện tích riêng lối đi là $${area}$ m². Lối đi rộng bao nhiêu mét?`, strip,
      `Tổng cạnh trong và cạnh ngoài là $${4 * (side + length)}:4=${side + length}$ m. Chia lối đi thành hai dải dài bằng cạnh ngoài và hai dải dài bằng cạnh trong, cả bốn dải đều rộng bằng lối đi. Tổng chiều dài bốn dải là $2\\cdot${side + length}=${2 * (side + length)}$ m. Chiều rộng là $${area}:${2 * (side + length)}=${strip}$ m.`,
      [2 * strip, side, length]);
  }

  function rationalPowers(r, inverse = false) {
    const p = int(r, 2, 9), q = p + 1, a = int(r, 2, 6), b = int(r, 2, 5), k = int(r, 2, 8);
    if (inverse) {
      const exponent = a * k + b * (k + 1);
      return numeric('Tìm số mũ chung bằng cách đưa lũy thừa nghịch đảo về cùng cơ số',
        `Tìm số tự nhiên $n$ thỏa mãn $\\dfrac{\\left[${f(p, q)}\\right]^{${a}n}}{\\left[${f(q, p)}\\right]^{${b}(n+1)}}=\\left[${f(p, q)}\\right]^{${exponent}}$.`, k,
        `Chia cho lũy thừa của phân số nghịch đảo tương đương nhân với cùng lũy thừa của $${f(p, q)}$. Vế trái có số mũ $${a}n+${b}(n+1)$. Vì cơ số dương và khác $1$, ta có $${a + b}n+${b}=${exponent}$. Suy ra $n=${k}$.`,
        [a * k, k + 1, exponent - b]);
    }
    return numeric('Rút gọn tích và thương lũy thừa của hai phân số nghịch đảo',
      `Đưa $\\dfrac{\\left[\\left(${f(p, q)}\\right)^${a}\\right]^${b}}{\\left(${f(q, p)}\\right)^${k}}$ về dạng $\\left(${f(p, q)}\\right)^m$. Tìm $m$.`, a * b + k,
      `Dùng lũy thừa của lũy thừa, tử số có số mũ $${a}\\cdot${b}=${a * b}$. Chia cho lũy thừa của cơ số nghịch đảo tương đương nhân với lũy thừa số mũ $${k}$ của cơ số ban đầu. Vậy $m=${a * b}+${k}=${a * b + k}$.`,
      [a * b - k, a + b + k, a * b * k]);
  }

  function exteriorAngle(r) {
    const b = int(r, 24, 56), gap = 2 * int(r, 2, 13), c = b + gap, e = b + c, half = (180 - e) / 2;
    return numeric('Kết hợp góc ngoài và tia phân giác trong tam giác',
      `Trong tam giác $ABC$, tia đối của tia $AB$ cùng tia $AC$ tạo thành góc ngoài tại $A$ bằng $${e}^\\circ$. Góc trong tại $C$ lớn hơn tại $B$ đúng $${gap}^\\circ$. Tia phân giác của góc trong tại $A$ cắt $BC$ ở $M$. Tính góc $AMB$ theo độ.`, 180 - b - half,
      `Góc ngoài tại $A$ bằng tổng hai góc trong không kề nó, nên góc tại $B$ là $(${e}-${gap}):2=${b}$ độ. Góc trong tại $A$ là $${180 - e}$ độ, nên góc $BAM$ là $${half}$ độ. Trong tam giác $ABM$, góc $AMB$ bằng $180^\\circ-${b}^\\circ-${half}^\\circ=${180 - b - half}^\\circ$.`,
      [180 - c - half, b + half, 180 - b]);
  }

  function medians(r) {
    const m = int(r, 4, 13), n = m + int(r, 2, 9);
    const sum = 3 * (m + n), difference = 2 * n - m;
    return numeric('Tìm độ dài hai trung tuyến từ hai quan hệ với trọng tâm',
      `Tam giác $ABC$ có hai đường trung tuyến $AM$ và $BN$ cắt nhau tại trọng tâm $G$. Biết $AM+BN=${sum}$ cm và $BG$ dài hơn $GM$ đúng $${difference}$ cm. Tính $BN$ theo xăng-ti-mét.`, 3 * n,
      `Trọng tâm chia mỗi trung tuyến theo tỉ lệ $2:1$ kể từ đỉnh. Đặt $GM=u$ và $GN=v$, khi đó $AM=3u$, $BN=3v$, $BG=2v$. Ta có $u+v=${m + n}$ và $2v-u=${difference}$. Cộng hai đẳng thức, được $3v=${3 * n}$. Đây là độ dài $BN$.`,
      [n, 2 * n, 3 * m]);
  }

  function thales(r, inverse = false) {
    const a = int(r, 2, 9), b = int(r, 2, 8), total = a + b + int(r, 2, 9), scale = int(r, 2, 6);
    const shape = `Trong tam giác $ABC$, hai điểm $M,P$ thuộc cạnh $AB$ theo thứ tự $A,M,P,B$. Hai đường thẳng qua $M$ và $P$ song song với $BC$ cắt $AC$ lần lượt tại $N$ và $Q$. Biết $AM=${a}$ cm, $MP=${b}$ cm, $AB=${total}$ cm.`;
    if (inverse) {
      return numeric('Khôi phục độ dài đáy từ hiệu hai đoạn song song',
        shape + ` Đoạn $PQ$ dài hơn $MN$ đúng $${b * scale}$ cm. Tính $BC$ theo xăng-ti-mét.`, total * scale,
        `Theo định lí Thalès, hai tam giác $AMN$ và $APQ$ có tỉ số cạnh tương ứng với $ABC$ lần lượt là $${f(a, total)}$ và $${f(a + b, total)}$. Do đó $PQ-MN=\\dfrac{${b}}{${total}}BC$. Thay hiệu đã biết, suy ra $BC=${total}\\cdot${scale}=${total * scale}$ cm.`,
        [(a + b) * scale, a * scale, (total - b) * scale]);
    }
    return numeric('Tính hiệu của hai đoạn thẳng song song trong tam giác',
      shape + ` Cạnh $BC=${total * scale}$ cm. Tính $PQ-MN$ theo xăng-ti-mét.`, b * scale,
      `Theo định lí Thalès, $MN=BC\\cdot\\dfrac{AM}{AB}=${a * scale}$ cm và $PQ=BC\\cdot\\dfrac{AP}{AB}=${(a + b) * scale}$ cm. Hiệu dài $${b * scale}$ cm.`,
      [a * scale, (a + b) * scale, (total - a) * scale]);
  }

  function pythagoras(r, inverse = false) {
    const k = int(r, 1, 4);
    const [h, a, b, ca, cb] = pick(r, [[12, 5, 9, 13, 15], [12, 5, 16, 13, 20], [12, 9, 35, 15, 37], [24, 7, 18, 25, 30], [24, 10, 32, 26, 40], [15, 8, 20, 17, 25]]);
    const result = (a + b) * k;
    const shape = `Tam giác $ABC$ có đường cao $CH$ với $H$ nằm giữa $A$ và $B$. Biết $AC=${ca * k}$ cm và $BC=${cb * k}$ cm.`;
    if (inverse) {
      return numeric('Dùng hiệu hai bình phương để khử độ dài đường cao',
        shape + ` Đoạn $BH$ dài hơn $AH$ đúng $${(b - a) * k}$ cm. Tính $AB$ theo xăng-ti-mét.`, result,
        `Áp dụng định lí Pythagore cho hai tam giác vuông tại $H$: $BC^2-AC^2=BH^2-AH^2$ vì phần $CH^2$ triệt tiêu. Do đó $(BH-AH)(BH+AH)=${(cb * cb - ca * ca) * k * k}$. Chia cho $BH-AH=${(b - a) * k}$, được $BH+AH=AB=${result}$ cm.`,
        [(b - a) * k, b * k, (ca + cb) * k]);
    }
    return numeric('Dùng định lí Pythagore trong hai tam giác chung đường cao',
      shape + ` Biết $CH=${h * k}$ cm. Tính $AB$ theo xăng-ti-mét.`, result,
      `Hai tam giác vuông tại $H$ cho $AH^2=AC^2-CH^2=(${a * k})^2$ và $BH^2=BC^2-CH^2=(${b * k})^2$. Cộng hai độ dài dương, được $AB=${a * k}+${b * k}=${result}$ cm.`,
      [a * k, b * k, (ca + cb) * k]);
  }

  function graphSlope(r) {
    const a = 2 * int(r, 2, 8), k = int(r, 2, 7), b = a * k, area = a * b / 2;
    return numeric('Tìm hệ số góc từ diện tích tam giác tạo bởi hai trục',
      `Một đường thẳng cắt hai tia dương $Ox$ và $Oy$ lần lượt tại $A$ và $B$. Biết tung độ của $B$ là $${b}$ và diện tích tam giác $OAB$ là $${area}$. Tính hệ số góc của đường thẳng.`, -k,
      `Tam giác $OAB$ vuông tại $O$. Vì $OB=${b}$ và diện tích bằng $OA\\cdot OB:2$, ta có $OA=2\\cdot${area}:${b}=${a}$. Đường thẳng đi qua $A(${a};0)$ và $B(0;${b})$. Hệ số góc là $\\dfrac{0-${b}}{${a}-0}=${-k}$.`,
      [k, -b, a - b]);
  }

  function fareSystem(r, transfer = false) {
    const adult = int(r, 4, 13), child = int(r, 4, 16), aPrice = int(r, 16, 24), cPrice = int(r, 7, 12);
    const size = adult + child, cost = aPrice * adult + cPrice * child, gap = int(r, 1, 3);
    const situation = `Một đoàn mua $${size}$ vé cho cả người lớn và trẻ em. Vé người lớn giá $${aPrice}$ nghìn đồng, vé trẻ em giá $${cPrice}$ nghìn đồng. Tổng tiền là $${cost}$ nghìn đồng.`;
    const solution = `Gọi số người lớn và trẻ em ban đầu là $x,y$. Ta có $x+y=${size}$ và $${aPrice}x+${cPrice}y=${cost}$. Lấy phương trình tiền trừ $${cPrice}$ lần phương trình số vé, được $${aPrice - cPrice}x=${adult * (aPrice - cPrice)}$, nên $x=${adult}$ và $y=${child}$.`;
    if (transfer) {
      const discount = int(r, 2, 6), sum = aPrice * (adult - gap) + (cPrice - discount) * (child + gap);
      return numeric('Lập hệ rồi tính lại chi phí sau khi đổi số người và giá vé',
        situation + ` Ngày hôm sau có $${gap}$ người lớn bận và đúng $${gap}$ trẻ em thay chỗ. Vé người lớn giữ nguyên giá, mỗi vé trẻ em giảm $${discount}$ nghìn đồng. Đoàn phải trả bao nhiêu nghìn đồng?`, sum,
        solution + ` Ngày hôm sau có $${adult - gap}$ người lớn và $${child + gap}$ trẻ em. Tính theo giá mới, số tiền là $${aPrice}\\cdot${adult - gap}+${cPrice - discount}\\cdot${child + gap}=${sum}$ nghìn đồng.`,
        [cost - discount * child, cost - gap * (aPrice - cPrice), sum + gap * discount]);
    }
    return numeric('Lập hệ từ tổng số vé và tổng tiền', situation + ' Đoàn có bao nhiêu người lớn?', adult, solution, [child, size, adult + gap]);
  }

  function raisedWater(r, inverse = false) {
    const radius = int(r, 2, 9), h = int(r, 3, 13), initial = int(r, 3, 12), outer = int(r, 1, 2);
    if (inverse) {
      const cone = 3 * outer ** 2 * h;
      return numeric('Tìm mức chất lỏng trong hình nón qua thể tích chuyển sang bình trụ',
        `Một bình hình nón có đỉnh hướng xuống, chiều cao $${2 * cone}$ cm và bán kính miệng $${2 * radius}$ cm. Rót hết nước trong bình sang bình trụ bán kính $${outer * radius}$ cm, mực nước trong bình trụ tăng đúng $${h}$ cm. Trước khi rót, nước trong bình nón cao bao nhiêu xăng-ti-mét tính từ đỉnh?`, cone,
        `Thể tích nước đã rót là $\\pi\\cdot(${outer * radius})^2\\cdot${h}$. Thể tích cả bình nón là $\\dfrac13\\pi\\cdot(${2 * radius})^2\\cdot${2 * cone}$, bằng đúng $8$ lần lượng nước. Phần chứa nước và cả bình là hai hình nón đồng dạng, nên tỉ số chiều cao bằng $1:2$ vì tỉ số thể tích bằng $1:8$. Nước trong bình nón cao $${2 * cone}:2=${cone}$ cm.`,
        [2 * cone, cone / 2, cone / 4]);
    }
    return numeric('Dùng bảo toàn thể tích để tính mực nước trong bình trụ',
      `Một phễu hình nón chứa đầy nước, có bán kính miệng $${radius}$ cm và chiều cao $${3 * h}$ cm. Rót hết nước sang một bình trụ có cùng bán kính đáy. Ban đầu nước trong bình trụ cao $${initial}$ cm. Bình đủ lớn để nước không tràn. Sau khi rót, nước cao bao nhiêu xăng-ti-mét?`, initial + h,
      `Thể tích nước trong phễu là $\\dfrac13\\pi\\cdot${radius}^2\\cdot${3 * h}=\\pi\\cdot${radius}^2\\cdot${h}$. Chia cho diện tích đáy bình trụ, nước dâng $${h}$ cm. Mực nước mới là $${initial}+${h}=${initial + h}$ cm.`,
      [h, initial + 3 * h, initial]);
  }

  function inscribedAngles(r) {
    const minor = 2 * int(r, 27, 65), first = int(r, 15, Math.min(34, minor / 2 - 1)), second = minor - first;
    const span = 360 - minor, ratio = int(r, 2, 6), gap = int(r, 1, 8);
    if (span % (ratio + 1) !== 0) return null;
    const arcCD = span / (ratio + 1), arcDA = ratio * arcCD;
    return numeric('Tìm góc nội tiếp từ các cung liên tiếp và tỉ lệ',
      `Bốn điểm $A,B,C,D$ theo thứ tự trên đường tròn. Cung $AB$ không chứa $C$ có số đo $${first}^\\circ$, cung $BC$ không chứa $D$ có số đo lớn hơn cung $AB$ đúng $${second - first}^\\circ$. Trong hai cung liên tiếp còn lại, cung $DA$ có số đo gấp $${ratio}$ lần cung $CD$. Tính số đo góc $ABD$ theo độ.`, arcDA / 2,
      `Cung $BC$ có số đo $${second}^\\circ$. Hai cung $CD$ và $DA$ có tổng $360^\\circ-${first}^\\circ-${second}^\\circ=${span}^\\circ$. Chia tổng này theo tỉ lệ $1:${ratio}$, được cung $DA$ bằng $${arcDA}^\\circ$. Góc $ABD$ chắn cung $DA$ không chứa $B$, nên bằng $${arcDA}^\\circ:2=${arcDA / 2}^\\circ$.`,
      [arcCD / 2, arcDA, (arcDA + first) / 2, arcDA / 2 + gap]);
  }

  function recoverVariance(r) {
    const mean = int(r, 18, 45), a = int(r, 2, 7), b = a + int(r, 1, 7), high = mean + b, low = mean - b;
    const variance = Q(a ** 2 + b ** 2, 2);
    const disp = variance.d === 1 ? String(variance.n) : f(variance.n, variance.d);
    return numeric('Khôi phục độ lệch của hai số liệu từ trung bình và phương sai',
      `Một mẫu số liệu có bốn giá trị, trong đó hai giá trị đã biết là $${mean - a}$ và $${mean + a}$. Biết số trung bình là $${mean}$ và phương sai là $${disp}$. Tìm giá trị lớn hơn trong hai giá trị chưa biết.`, high,
      `Hai giá trị đã biết có tổng $${2 * mean}$, nên hai giá trị còn lại cũng có tổng $${2 * mean}$. Viết chúng là $${mean}-t,\\ ${mean}+t$ với $t\\ge0$. Phương sai bằng $\\dfrac{2\\cdot${a}^2+2t^2}{4}=${disp}$. Suy ra $t^2=${b ** 2}$ và $t=${b}$. Giá trị lớn hơn là $${mean}+${b}=${high}$.`,
      [low, mean + a, mean + b ** 2]);
  }

  function measurement(r, reverse = false) {
    const length = int(r, 18, 37), width = int(r, 12, 22), lengthError = int(r, 1, 5), widthError = int(r, 1, 5);
    const estimate = length * width;
    const up = (length + lengthError) * (width + widthError) - estimate;
    const down = estimate - (length - lengthError) * (width - widthError);
    if (reverse) {
      return numeric('Tìm sai số cho phép của chiều rộng từ yêu cầu sai số diện tích',
        `Một mảnh đất hình chữ nhật được đo là dài $${length}$ m và rộng $${width}$ m. Sai số tuyệt đối của chiều dài không quá $${lengthError}$ m. Tính sai số tuyệt đối lớn nhất của chiều rộng, là một số nguyên mét, sao cho sai số tuyệt đối của diện tích tính từ hai số đo luôn không quá $${up}$ m².`, widthError,
        `Gọi cận sai số chiều rộng là $t$. Với $0\\le t<${width}$, diện tích lớn nhất có thể là $(${length}+${lengthError})(${width}+t)$ và diện tích nhỏ nhất là $(${length}-${lengthError})(${width}-t)$. Sai lệch về phía trên lớn hơn hoặc bằng sai lệch về phía dưới vì hiệu của hai sai lệch là $2\\cdot${lengthError}t$. Điều kiện là $(${length}+${lengthError})(${width}+t)-${estimate}\\le${up}$, tương đương $t\\le${widthError}$. Giá trị $t\\ge${width}$ cũng vượt cận phía trên. Vậy cận nguyên lớn nhất là $${widthError}$ m.`,
        [lengthError, widthError + 1, widthError + lengthError]);
    }
    return numeric('Tính cận sai số tuyệt đối của diện tích hình chữ nhật',
      `Một hình chữ nhật được đo là dài $${length}$ cm và rộng $${width}$ cm. Sai số tuyệt đối của hai số đo không quá $${lengthError}$ cm và $${widthError}$ cm tương ứng. Sai số tuyệt đối lớn nhất có thể của diện tích tính từ hai số đo là bao nhiêu xăng-ti-mét vuông?`, up,
      `Diện tích ước tính là $${estimate}$ cm². Vì các kích thước dương, diện tích thật nằm từ $(${length}-${lengthError})(${width}-${widthError})$ đến $(${length}+${lengthError})(${width}+${widthError})$. Hai mức chênh so với ước tính là $${down}$ cm² và $${up}$ cm². Lấy mức lớn hơn, được $${up}$ cm².`,
      [down, estimate, up - lengthError * widthError]);
  }

  function triangleAreaProduct(r) {
    const a = int(r, 3, 12), b = a + int(r, 2, 10), x = 2 * a, y = 2 * b;
    return numeric('Khôi phục cạnh từ diện tích, góc xen giữa và tổng độ dài',
      `Tam giác $ABC$ có góc $A$ bằng $30^\\circ$, $AB+AC=${x + y}$ cm và diện tích là $${a * b}$ cm². Biết $AB<AC$. Tính độ dài $AC$ theo xăng-ti-mét.`, y,
      `Từ $S=\\dfrac12 AB\\cdot AC\\cdot\\sin30^\\circ$, ta có $AB\\cdot AC=${x * y}$. Vì $AC>AB$, lấy căn dương của $(AC-AB)^2=(AC+AB)^2-4AB\\cdot AC=${(y - x) ** 2}$, được $AC-AB=${y - x}$. Cộng với $AB+AC=${x + y}$ rồi chia đôi, ra $AC=${y}$ cm.`,
      [x, x + y, y - x]);
  }

  function reconstructParabola(r) {
    const x = int(r, -8, 8), span = int(r, 2, 6), offset = span + int(r, 1, 5), y = int(r, -12, 12), a = int(r, 2, 5);
    const zl = x - span, zr = x + span, known = y + a * offset ** 2, ans = y + a * span ** 2;
    return numeric('Dùng tính đối xứng và tọa độ đỉnh để tìm tung độ trên parabol',
      `Parabol $y=ax^2+bx+c$ có cùng tung độ tại hai hoành độ $${zl}$ và $${zr}$. Tung độ đỉnh là $${y}$. Biết tung độ tại $x=${x + offset}$ là $${known}$. Tính tung độ tại $x=${zr}$.`, ans,
      `Trục đối xứng đi qua trung điểm của hai hoành độ có cùng tung độ, tức $x=(${zl}+${paren(zr)}):2=${x}$. Do đó parabol có dạng $y=a(x-${paren(x)})^2+${paren(y)}$. Tại $x=${x + offset}$, ta có $a\\cdot${offset}^2=${known - y}$, suy ra $a=${a}$. Tại $x=${zr}$, tung độ là $${a}\\cdot${span}^2+${paren(y)}=${ans}$.`,
      [known, y, ans - a]);
  }

  function geometricSums(r) {
    const first = int(r, 2, 15), ratio = int(r, 2, 5), sum = first * (1 + ratio + ratio ** 2), total = sum * (1 + ratio ** 3);
    return numeric('Tìm công bội từ tỉ số của hai tổng lũy kế',
      `Một cấp số nhân có công bội dương. Tổng ba số hạng đầu là $${sum}$ và tổng sáu số hạng đầu là $${total}$. Tính số hạng thứ tư.`, first * ratio ** 3,
      `Ba số hạng thứ tư, thứ năm, thứ sáu lần lượt bằng ba số hạng đầu nhân với $q^3$. Vì vậy $S_6=S_3(1+q^3)$, suy ra $q^3=${total}:${sum}-1=${ratio ** 3}$. Từ đó $q=${ratio}$. Số hạng đầu là $u_1=\\dfrac{${sum}}{1+${ratio}+${ratio}^2}=${first}$, nên $u_4=${first}\\cdot${ratio}^3=${first * ratio ** 3}$.`,
      [first * ratio ** 2, total - sum, first]);
  }

  function motion(r, inverse = false) {
    const t = int(r, 2, 10), k = int(r, 2, 6), c = int(r, 1, 17), offset = int(r, 2, 9);
    if (inverse) {
      const n = 3 * k * t, m = 3 * k * t ** 2 + c, j = t + offset;
      return numeric('Khôi phục hệ số tọa độ từ vận tốc và gia tốc tại một thời điểm',
        `Một vật chuyển động thẳng với tọa độ $s(t)=${k}t^3+at^2+bt$ mét sau $t$ giây. Tại $t=${t}$, gia tốc bằng $0$ và vận tốc bằng $${c}$ m/s. Vận tốc tại $t=${j}$ bằng bao nhiêu mét trên giây?`, 3 * k * offset ** 2 + c,
        `Ta có $v(t)=3\\cdot${k}t^2+2at+b$ và $v'(t)=6\\cdot${k}t+2a$. Từ gia tốc bằng $0$ tại $t=${t}$, được $a=-${n}$. Thế vào điều kiện vận tốc, được $b=${m}$. Khi đó $v(t)=${3 * k}(t-${t})^2+${c}$. Thay $t=${j}$, vận tốc là $${3 * k * offset ** 2 + c}$ m/s.`,
        [c, 3 * k * offset + c, 3 * k * j ** 2 + c]);
    }
    return numeric('Tính gia tốc từ tọa độ theo thời gian',
      `Một vật có tọa độ $s(t)=${k}t^3-${3 * k * t}t^2+${3 * k * t ** 2 + c}t$ mét. Tính gia tốc của vật ở thời điểm $t=${t + offset}$ giây.`, 6 * k * offset,
      `Lấy đạo hàm hai lần theo thời gian, được $s''(t)=${6 * k}t-${6 * k * t}$. Thay $t=${t + offset}$, gia tốc bằng $${6 * k * offset}$ m/s².`,
      [6 * k * (t + offset), 3 * k * offset ** 2 + c, -6 * k * offset]);
  }

  function trigCount(r) {
    const k = int(r, 2, 8), n = int(r, 2, 8), shift = int(r, 1, 4);
    const end = `(${n}+\\dfrac{${shift}}{12})\\pi`;
    const limit = k * (12 * n + shift);
    const count = (start) => Math.max(0, 1 + Math.floor((limit - start) / 24));
    const firstFamily = count(4) + count(20), secondFamily = count(6) + count(18);
    const ans = firstFamily + secondFamily;
    return numeric('Đếm nghiệm của hai họ lượng giác trên một khoảng hữu hạn',
      `Đếm số nghiệm trên đoạn $[0;${end}]$ của phương trình $\\cos(${k}x)(2\\cos(${k}x)-1)=0$.`, ans,
      `Đặt $u=${k}x$. Tính theo đơn vị $\\pi/12$, đoạn của $u$ là từ $0$ đến $${limit}$. Trong mỗi chu kỳ $24$ đơn vị, $\\cos u=0$ tại các vị trí $6,18$, còn $\\cos u=\\dfrac12$ tại $4,20$. Cộng lần lượt các bội không âm của $24$ vào bốn vị trí, giữ các kết quả không quá $${limit}$. Hai vị trí đầu cho $${count(6)}+${count(18)}=${secondFamily}$ nghiệm. Hai vị trí sau cho $${count(4)}+${count(20)}=${firstFamily}$ nghiệm. Tổng bằng $${ans}$.`,
      [firstFamily, secondFamily, ans + 1]);
  }

  function iqrFrequency(r) {
    const a = int(r, 7, 21), d = 2 * int(r, 2, 8), m = 2 * int(r, 3, 12);
    const bounds = Array.from({ length: 4 }, (_, i) => a + i * d);
    const groups = [0, 1, 2].map((i) => `[${bounds[i]};${bounds[i + 1]})`);
    const known = int(r, 3, 10), side = known + m;
    const n = 4 * side + 2 * m, tail = n - 2 * side;
    return numeric('Tìm tần số ghép nhóm từ điều kiện về tứ phân vị thứ nhất',
      `Ba nhóm $${groups.join(',\\ ')}$ có các tần số lần lượt là $${side}$, $m$ và $${tail - m}$, với $m$ là số nguyên dương. Tứ phân vị thứ nhất của mẫu ghép nhóm là trung điểm của nhóm thứ hai. Tìm $m$.`, m,
      `Vì $Q_1$ nằm giữa nhóm thứ hai, vị trí $N/4$ bằng tần số tích lũy trước nhóm này cộng nửa tần số của nhóm, tức $\\dfrac{N}{4}=${side}+\\dfrac m2$. Mặt khác $N=${side + tail - m}+m$. Thế vào, được $${side + tail - m}+m=${4 * side}+2m$, nên $m=${m}$. Với giá trị này, $N/4$ nằm trong nhóm thứ hai như yêu cầu.`,
      [m / 2, 2 * m, side]);
  }

  function absoluteIntegral(r, inverse = false) {
    const a = int(r, -10, 8), left = int(r, 2, 9), right = int(r, 2, 11), k = int(r, 2, 8);
    const lo = a - left, hi = a + right, area = k * (left ** 2 + right ** 2);
    if (!inverse) {
      return numeric('Tách tích phân giá trị tuyệt đối tại điểm đổi dấu',
        `Tính $\\displaystyle\\int_{${lo}}^{${hi}}${2 * k}|x-${paren(a)}|\\,\\mathrm dx$.`, area,
        `Biểu thức $x-${paren(a)}$ đổi dấu tại $x=${a}$. Phần diện tích bên trái là diện tích tam giác có đáy $${left}$ và chiều cao $${2 * k * left}$, bằng $${k * left ** 2}$. Tương tự, diện tích bên phải là $${k * right ** 2}$. Tổng bằng $${area}$.`,
        [k * Math.abs(left ** 2 - right ** 2), 2 * area, k * (left + right) ** 2]);
    }
    if (left >= right) return null;
    return numeric('Tìm điểm đổi dấu từ tổng diện tích và hai khoảng cách',
      `Biết $u$ là số thực nằm giữa $${lo}$ và $${hi}$, đồng thời gần $${lo}$ hơn $${hi}$. Biết $\\displaystyle\\int_{${lo}}^{${hi}}${2 * k}|x-u|\\,\\mathrm dx=${area}$. Tính $u$.`, a,
      `Dùng dấu của $x-u$ để tách tích phân tại $u$. Kết quả là $${k}[(u-${paren(lo)})^2+(${hi}-u)^2]$. Đặt $p=u-${paren(lo)}$ và $q=${hi}-u$, ta có $p+q=${left + right}$, $p^2+q^2=${left ** 2 + right ** 2}$, do đó $pq=${left * right}$. Hai số $p,q$ là $${left}$ và $${right}$. Vì $p<q$, suy ra $u=${lo}+${left}=${a}$.`,
      [lo + right, lo, hi]);
  }

  function endpointExtrema(r) {
    const p = int(r, 1, 8), span = int(r, 3, 10), q = p + span, y = int(r, -15, 15), k = 2 * int(r, 1, 4);
    const root = Q(3 * q - p, 2), boundary = root.d === 1 ? String(root.n) : f(root.n, root.d);
    const fText = poly(k, -(3 * k * (p + q)) / 2, 3 * k * p * q, y), ans = Math.floor(root.n / root.d) + 1;
    return numeric('Tìm đầu mút nguyên để giá trị lớn nhất vượt một ngưỡng',
      `Cho hàm $f(x)=${fText}$. Tìm số nguyên nhỏ nhất $b>${p}$ sao cho giá trị lớn nhất của $f$ trên đoạn $[${p};b]$ lớn hơn $f(${p})$.`, ans,
      `Ta có $f'(x)=${3 * k}(x-${p})(x-${q})$. Hàm giảm từ $${p}$ đến $${q}$, sau đó tăng. Muốn giá trị lớn nhất vượt $f(${p})$, cần $f(b)>f(${p})$. Phân tích hiệu, được $f(b)-f(${p})=${k}(b-${p})^2(b-${boundary})$. Vì $b>${p}$, điều kiện tương đương $b>${boundary}$. Số nguyên nhỏ nhất thỏa mãn là $${ans}$.`,
      [ans - 1, ans + 1, q]);
  }

  return {
    'g6/order-of-operations': { VD: order, VDC: (r) => order(r, true) },
    'g6/add-subtract-integers': { VD: temperatures, VDC: (r) => temperatures(r, true) },
    'g6/quadrilateral-perimeter-area': { VDC: squareFlowerbed },
    'g7/powers-of-rational-numbers': { VD: rationalPowers, VDC: (r) => rationalPowers(r, true) },
    'g7/triangle-angle-sum': { VDC: exteriorAngle },
    'g7/medians-angle-bisectors': { VDC: medians },
    'g8/thales-theorem-triangle': { VD: thales, VDC: (r) => thales(r, true) },
    'g8/pythagoras-theorem': { VD: pythagoras, VDC: (r) => pythagoras(r, true) },
    'g8/gradient-of-a-line': { VDC: graphSlope },
    'g9/simultaneous-equation-problems': { VD: fareSystem, VDC: (r) => fareSystem(r, true) },
    'g9/cylinders-and-cones': { VD: raisedWater, VDC: (r) => raisedWater(r, true) },
    'g9/inscribed-angles': { VDC: inscribedAngles },
    'g10/approximations-errors': { VD: measurement, VDC: (r) => measurement(r, true) },
    'g10/dispersion': { VDC: recoverVariance },
    'g10/triangle-relations': { VDC: triangleAreaProduct },
    'g10/quadratic-function': { VDC: reconstructParabola },
    'g11/geometric-progressions': { VDC: geometricSums },
    'g11/second-derivative': { VD: motion, VDC: (r) => motion(r, true) },
    'g11/basic-trig-equations': { VDC: trigCount },
    'g12/grouped-range-iqr': { VDC: iqrFrequency },
    'g12/definite-integrals': { VD: absoluteIntegral, VDC: (r) => absoluteIntegral(r, true) },
    'g12/max-min-values': { VDC: endpointExtrema }
  };
};
