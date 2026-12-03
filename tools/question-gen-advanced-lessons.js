'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function primeFactors(r, squares = false) {
    if (squares) {
      const low = int(r, 8, 43), high = int(r, 130, 245);
      const primes = [2, 3, 5, 7, 11, 13];
      const selected = primes.filter((p) => p * p >= low && p * p <= high);
      const listed = selected.map((p) => p * p).join(', ');
      return numeric('Đếm số có đúng ba ước dương bằng bình phương của số nguyên tố',
        `Có bao nhiêu số tự nhiên từ $${low}$ đến $${high}$, kể cả hai đầu mút, có đúng ba ước dương?`,
        selected.length,
        `Mỗi số $n$ có đúng ba ước dương phải có dạng $p^2$ với $p$ nguyên tố. Thật vậy, ngoài $1$ và $n$, nếu có ước $d$ thì $n:d$ cũng là ước; để chỉ có một ước ở giữa phải có $d=n:d$, và $d$ phải nguyên tố để không có ước nhỏ hơn $d$ khác $1$. Sàng các số nguyên tố có bình phương nằm trong khoảng đã cho, được $${listed}$, tổng cộng $${selected.length}$ số.`);
    }
    const p = pick(r, [2, 3, 5, 7]), q = pick(r, [11, 13, 17, 19]), power = int(r, 2, 4);
    const product = p ** power * q;
    return numeric('Tách thừa số nguyên tố để nhận biết tổng các thừa số phân biệt',
      `Phân tích $${product}$ ra thừa số nguyên tố. Tổng các thừa số nguyên tố phân biệt thu được bằng bao nhiêu?`,
      p + q,
      `Chia lần lượt cho $${p}$, được $${product}=${p}^{${power}}\\cdot${q}$. Cả $${p}$ và $${q}$ đều nguyên tố. Mỗi số nguyên tố phân biệt được tính một lần, cho tổng $${p}+${q}=${p + q}$.`,
      [p * power + q, p * q, product]);
  }

  function equivalentParts(r, reverse = false) {
    const a = int(r, 2, 8), b = a + 1, k = int(r, 3, 9), t = int(r, 2, 6);
    if (reverse) {
      const { n, d } = Q(a * k + t, b * k + t);
      return numeric('Khôi phục một phân số từ hai dạng rút gọn trước và sau khi cộng',
        `Một phân số có tử và mẫu là các số nguyên dương. Rút gọn phân số ban đầu được $${f(a, b)}$. Cộng cùng $${t}$ vào tử và mẫu của phân số ban đầu rồi rút gọn thì được $${f(n, d)}$. Tính mẫu số của phân số ban đầu.`,
        b * k,
        `Viết tử và mẫu ban đầu là $${a}u$ và $${b}u$, với $u$ nguyên dương. Phân số sau khi cộng có hiệu giữa mẫu và tử bằng $u$. Vì phân số mới rút gọn thành $${f(n, d)}$, viết tử và mẫu mới là $${n}v$ và $${d}v$. Khi đó $u=${d - n}v$ và $${a}(${d - n}v)+${t}=${n}v$, suy ra $${n - a * (d - n)}v=${t}$. Vậy $u=${k}$ và mẫu ban đầu là $${b}\\cdot${k}=${b * k}$.`,
        [a * k, b * k + t, b * (k + t)]);
    }
    return numeric('Tìm tử của phân số bằng tổng tử và mẫu cùng phân số đã rút gọn',
      `Một phân số có tử và mẫu nguyên dương, tổng bằng $${(a + b) * k}$. Rút gọn được $${f(a, b)}$. Tử số ban đầu là bao nhiêu?`,
      a * k,
      `Hai số $${a}$ và $${b}$ liên tiếp nên nguyên tố cùng nhau. Tử và mẫu ban đầu bằng $${a}u$ và $${b}u$ với cùng một số nguyên dương $u$. Tổng cho $${a + b}u=${(a + b) * k}$, suy ra $u=${k}$. Vậy tử ban đầu là $${a * k}$.`,
      [b * k, a, a + k]);
  }

  function linkedMidpoints(r) {
    const x = int(r, 3, 12), y = int(r, 4, 14), w = int(r, 1, 3);
    return numeric('Suy ra độ dài một đoạn từ các trung điểm trên cùng một đường thẳng',
      `Các điểm $A,B,C,D$ nằm trên một đường thẳng theo thứ tự đó. Điểm $M$ là trung điểm $AB$, $N$ là trung điểm $CD$. Biết $MN=${x + y + w}$ cm, $BC=${w}$ cm, đoạn $AB=${2 * x}$ cm. Tính $CD$ theo xentimét.`,
      2 * y,
      `Theo thứ tự các điểm, $MN=MB+BC+CN$. Vì $M$ là trung điểm $AB$, $MB=${x}$ cm. Do đó $CN=${x + y + w}-${x}-${w}=${y}$ cm. Vì $N$ là trung điểm $CD$, $CD=2CN=${2 * y}$ cm.`,
      [y, x + y, 2 * (y + w)]);
  }

  function pictogramKey(r, reverse = false) {
    const a = int(r, 3, 11), b = int(r, 2, 8), c = int(r, 4, 10), k = int(r, 2, 7);
    const total = (2 * (a + b + c) + 1) * k;
    const short = b * 2 * k;
    if (reverse) {
      return numeric('Khôi phục chú giải biểu đồ tranh rồi tìm số liệu một nhóm',
        `Biểu đồ tranh thống kê số chậu cây của ba tổ. Tổ 1 có $${a}$ hình trọn, tổ 2 có $${b}$ hình trọn, tổ 3 có $${c}$ hình trọn và nửa hình. Mỗi hình trọn biểu thị cùng một số chậu cây. Tổng cộng cả ba tổ có $${total}$ chậu. Tổ 2 có bao nhiêu chậu cây?`,
        short,
        `Đổi tất cả về nửa hình, ba tổ có $${2 * a}$, $${2 * b}$ và $${2 * c + 1}$ nửa hình. Tổng là $${2 * (a + b + c) + 1}$ nửa hình, nên nửa hình biểu thị $${k}$ chậu. Tổ 2 có $${2 * b}$ nửa hình, tương ứng $${short}$ chậu.`,
        [b * k, (b + c) * 2 * k, total - short]);
    }
    return numeric('Đổi nửa hình và hình trọn thành số liệu cụ thể',
      `Một biểu đồ tranh có chú giải mỗi hình trọn biểu thị $${2 * k}$ chiếc bút. Hai nhóm có lần lượt $${a}$ hình trọn và $${b}$ hình trọn kèm nửa hình. Tính tổng số bút của hai nhóm.`,
      (2 * (a + b) + 1) * k,
      `Có $${a + b}$ hình trọn và một nửa hình. Các hình trọn biểu thị $${(a + b) * 2 * k}$ chiếc bút, còn nửa hình biểu thị $${k}$ chiếc. Tổng là $${(2 * (a + b) + 1) * k}$ chiếc.`,
      [(a + b) * 2 * k, (a + b + 1) * 2 * k, (a + b) * k]);
  }

  function congruentBySides(r, inverse = false) {
    const a = int(r, 6, 14), b = int(r, 5, 11), c = int(r, Math.max(a - b, b - a) + 1, a + b - 1);
    const u = int(r, 35, 59), v = int(r, 25, 44);
    const desc = 'Hai tam giác $ABC$ và $DEF$ có $AB=DE$, $BC=EF$ và $AC=DF$.';
    if (inverse) {
      return numeric('Xác định đỉnh tương ứng rồi tính hiệu hai góc',
        desc + ` Biết $\\widehat{BAC}=${u}^\\circ$, $\\widehat{EDF}+\\widehat{DEF}=${u + v}^\\circ$. Góc $DFE$ lớn hơn góc $DEF$ bao nhiêu độ?`,
        180 - u - 2 * v,
        `Ba cặp cạnh tương ứng bằng nhau, nên $\\triangle ABC=\\triangle DEF$, với $A$ tương ứng $D$. Do đó $\\widehat{EDF}=${u}^\\circ$, suy ra $\\widehat{DEF}=${v}^\\circ$. Góc thứ ba bằng $180^\\circ-${u}^\\circ-${v}^\\circ=${180 - u - v}^\\circ$. Lấy góc thứ ba trừ góc $DEF$, được $${180 - u - 2 * v}^\\circ$.`,
        [180 - u - v, u - v, 180 - 2 * u - v]);
    }
    return numeric('Ghép đúng các cạnh tương ứng để tính chu vi của hai tam giác',
      desc + ` Biết $AB=${a}$ cm, $EF=${b}$ cm và $DF=${c}$ cm. Tổng chu vi của hai tam giác bằng bao nhiêu xentimét?`,
      2 * (a + b + c),
      `Đây là hai tam giác bằng nhau theo trường hợp cạnh–cạnh–cạnh. Mỗi tam giác có ba cạnh dài $${a}$, $${b}$, $${c}$ cm, nên tổng hai chu vi bằng $2(${a}+${b}+${c})=${2 * (a + b + c)}$ cm.`,
      [a + b + c, 2 * (a + b) + c, a + 2 * (b + c)]);
  }

  function verticalAngleTriangles(r, inverse = false) {
    const x = int(r, 3, 11), y = int(r, 4, 13), angle = int(r, 38, 72);
    const setup = 'Hai đoạn thẳng $AC$ và $BD$ cắt nhau tại $O$, là trung điểm của mỗi đoạn.';
    if (inverse) {
      const a = int(r, 2, 8), b = int(r, 2, 9), c = int(r, 2, Math.min(7, 2 * Math.min(a, b) - 1));
      return numeric('Chứng minh hai tam giác bằng nhau rồi suy ra độ dài từ một tổng có điều kiện',
        setup + ` Biết $AO=${a}$ cm, $BO=${b}$ cm và chu vi tam giác $COD$ là $${a + b + Math.abs(a - b) + c}$ cm. Độ dài $AB$ bằng bao nhiêu xentimét?`,
        Math.abs(a - b) + c,
        `Ta có $AO=CO$, $BO=DO$ và $\\widehat{AOB}=\\widehat{COD}$ vì là hai góc đối đỉnh. Hai tam giác $AOB$ và $COD$ bằng nhau theo cạnh–góc–cạnh. Chu vi tam giác $AOB$ bằng $${a + b + Math.abs(a - b) + c}$ cm, nên $AB=${a + b + Math.abs(a - b) + c}-${a}-${b}=${Math.abs(a - b) + c}$ cm.`,
        [a + b, Math.abs(a - b), a + Math.abs(a - b) + c]);
    }
    return numeric('Dùng góc đối đỉnh để nhận ra hai góc tương ứng',
      setup + ` Biết $\\widehat{AOB}=${angle}^\\circ$ và $\\widehat{OAB}=${x + 3 * y}^\\circ$. Tính $\\widehat{CDO}$ theo độ.`,
      180 - angle - x - 3 * y,
      `Hai tam giác $AOB$ và $COD$ có hai cặp cạnh tương ứng bằng nhau và hai góc xen giữa đối đỉnh, nên bằng nhau theo cạnh–góc–cạnh. Góc $CDO$ tương ứng với góc tại $B$ trong tam giác $AOB$, bằng $180^\\circ-${angle}^\\circ-${x + 3 * y}^\\circ=${180 - angle - x - 3 * y}^\\circ$.`,
      [angle, x + 3 * y, 180 - angle + x]);
  }

  function proportionChain(r) {
    const a = int(r, 2, 6), b = a + int(r, 1, 4), c = b + int(r, 2, 5), k = int(r, 2, 8);
    const total = (a + b + c) * k;
    return numeric('Nối hai tỉ số để tìm tổng khi biết chênh lệch',
      `Ba tổ lần lượt trồng $x,y,z$ cây. Biết $x:y=${a}:${b}$, $y:z=${2 * b}:${2 * c}$ và tổ thứ ba trồng nhiều hơn tổ thứ nhất $${(c - a) * k}$ cây. Cả ba tổ trồng bao nhiêu cây?`,
      total,
      `Rút gọn tỉ số thứ hai thành $y:z=${b}:${c}$. Hai tỉ số có cùng số phần ứng với $y$, nên $x:y:z=${a}:${b}:${c}$. Chênh lệch giữa tổ ba và tổ một ứng với $${c - a}$ phần, mỗi phần có $${k}$ cây. Tổng ba tổ bằng $(${a}+${b}+${c})\\cdot${k}=${total}$ cây.`,
      [(a + c) * k, (b + c) * k, (a + b + 2 * c) * k]);
  }

  function changesOnLineGraph(r, inverse = false) {
    const start = int(r, 12, 27), rise = int(r, 4, 10), fall = int(r, 2, 8), finishRise = int(r, 2, 9);
    const high = start + rise, low = high - fall, finish = low + finishRise;
    const w = '\\text{nghìn đồng}';
    if (inverse) {
      return numeric('Khôi phục giá trị trên biểu đồ đoạn thẳng từ tổng mức biến động',
        `Biểu đồ đoạn thẳng ghi số tiền tiết kiệm của An vào cuối tháng 1, 2, 3 và 4. Các giá trị cuối tháng 1, 2 và 4 là $${start}$, $${high}$ và $${finish}$ nghìn đồng. Từ tháng 2 sang tháng 3 tiền giảm, rồi từ tháng 3 sang tháng 4 tiền tăng. Tổng của ba độ chênh lệch tuyệt đối giữa các tháng liền nhau bằng $${rise + fall + finishRise}$ nghìn đồng. Cuối tháng 3, An có bao nhiêu nghìn đồng?`,
        low,
        `Độ chênh từ tháng 1 sang tháng 2 là $${rise}$. Gọi giá trị cuối tháng 3 là $x$ (nghìn đồng). Do giá trị tháng 3 thấp hơn cả tháng 2 và tháng 4, hai độ chênh còn lại là $${high}-x$ và $${finish}-x$. Vậy $${rise}+${high}-x+${finish}-x=${rise + fall + finishRise}$, suy ra $x=${low}$ nghìn đồng.`,
        [high, finish, low + fall + finishRise]);
    }
    return numeric('Phân biệt mức biến động từng tháng với chênh lệch hai đầu',
      `Bốn điểm trên biểu đồ đoạn thẳng biểu diễn số tiền tiết kiệm vào cuối bốn tháng liên tiếp, lần lượt là $${start}$, $${high}$, $${low}$ và $${finish}$ nghìn đồng. Tính tổng độ chênh lệch tuyệt đối của ba cặp tháng liền nhau.`,
      rise + fall + finishRise,
      `Chênh lệch tuyệt đối của từng cặp tháng lần lượt bằng $${rise}$, $${fall}$ và $${finishRise}$ nghìn đồng. Cộng lại được $${rise + fall + finishRise}\\,${w}$.`,
      [Math.abs(finish - start), rise + finishRise, fall + finishRise]);
  }

  function polynomialDifference(r, inverse = false) {
    const a = int(r, 3, 11), b = int(r, 2, 7), c = int(r, 3, 9), d = int(r, 2, 8);
    if (inverse) {
      return numeric('Khôi phục hai hệ số để hiệu đa thức có giá trị cố định',
        `Cho $P(x,y)=${a}x^2y+mx-${c}y+${d}$ và $Q(x,y)=nx^2y-${b}x-${c}y+${d + 1}$. Biết hiệu $P-Q$ luôn có cùng một giá trị khi thay $x,y$ bằng các số thực bất kì. Tính $2m+n$.`,
        a - 2 * b,
        `Gộp các hạng tử đồng dạng, $P-Q=(${a}-n)x^2y+(m+${b})x-1$. Để đa thức nhận cùng một giá trị với mọi $x,y$, hệ số của mỗi hạng tử chứa biến phải bằng $0$. Vậy $n=${a}$, $m=-${b}$ và $2m+n=${a - 2 * b}$.`,
        [a + 2 * b, 2 * a - b, a - b]);
    }
    return numeric('Thu gọn hiệu hai đa thức trước khi thay giá trị của biến',
      `Cho $P(x,y)=${a}x^2y+${b}x-${c}y+${d}$ và $Q(x,y)=${a}x^2y-${b}x+${c}y$. Tính $P-Q$ tại $x=2,y=-1$.`,
      4 * b + 2 * c + d,
      `Đổi dấu các hạng tử của $Q$ rồi gộp hạng tử đồng dạng, ta được $P-Q=${2 * b}x-${2 * c}y+${d}$. Thay $x=2,y=-1$, giá trị cần tìm là $${4 * b}+${2 * c}+${d}=${4 * b + 2 * c + d}$.`,
      [4 * b - 2 * c + d, 2 * b + c + d, 4 * b + 2 * c]);
  }

  function chordLengths(r, inverse = false) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 8);
    if (inverse) {
      return numeric('Tìm khoảng cách giữa hai dây song song bằng hai tam giác vuông',
        `Đường tròn tâm $O$ bán kính $${c * k}$ cm có hai dây song song $AB=${2 * a * k}$ cm và $CD=${2 * b * k}$ cm nằm về hai phía của $O$. Tính khoảng cách giữa hai dây theo xentimét.`,
        (a + b) * k,
        `Các đường vuông góc từ tâm đến hai dây đi qua trung điểm từng dây. Mỗi đoạn nối tâm với đầu dây là bán kính. Áp dụng Pythagore, khoảng cách từ tâm tới $AB$ là $\\sqrt{${(c * k) ** 2}-${(a * k) ** 2}}=${b * k}$ cm, còn tới $CD$ là $${a * k}$ cm. Hai dây ở hai phía của tâm nên khoảng cách bằng tổng, tức $${(a + b) * k}$ cm.`,
        [(b - a) * k, c * k, 2 * (a + b) * k]);
    }
    return numeric('Tính độ dài dây qua bán kính và khoảng cách đến tâm',
      `Đường tròn tâm $O$ có bán kính $${c * k}$ cm. Khoảng cách từ $O$ đến dây $AB$ là $${a * k}$ cm. Tính độ dài dây $AB$ theo xentimét.`,
      2 * b * k,
      `Đường vuông góc từ $O$ xuống dây cắt dây tại trung điểm $H$. Trong tam giác vuông $OHA$, $AH=\\sqrt{${(c * k) ** 2}-${(a * k) ** 2}}=${b * k}$ cm, nên $AB=2AH=${2 * b * k}$ cm.`,
      [a * k, b * k, c * k]);
  }

  function similarSideRatios(r, inverse = false) {
    const a = int(r, 4, 9), b = a + int(r, 1, 3), c = b + int(r, 1, a - 1);
    const p = int(r, 2, 4), q = p + int(r, 2, 6);
    if (inverse) {
      const difference = (q - p) * (a + b + c);
      return numeric('Dùng cạnh–góc–cạnh để tìm cạnh cuối từ hiệu hai chu vi',
        `Hai tam giác $ABC$ và $DEF$ có $\\widehat{BAC}=\\widehat{EDF}$. Biết $AB=${a * p}$ cm, $AC=${b * p}$ cm, $DE=${a * q}$ cm và $DF=${b * q}$ cm. Chu vi tam giác $DEF$ lớn hơn chu vi tam giác $ABC$ đúng $${difference}$ cm. Tính $EF$ theo xentimét.`,
        c * q,
        `Ta có $DE:AB=DF:AC=${q}:${p}$ và hai góc xen giữa bằng nhau. Hai tam giác đồng dạng theo cạnh–góc–cạnh. Hiệu độ dài của hai cặp cạnh đã biết là $${a * (q - p)}$ và $${b * (q - p)}$ cm, nên $EF-BC=${c * (q - p)}$ cm. Mặt khác $EF:BC=${q}:${p}$. Hiệu ứng với $${q - p}$ phần, mỗi phần $${c}$ cm, suy ra $EF=${c * q}$ cm.`,
        [c * p, c * (q - p), (a + b) * q]);
    }
    return numeric('Nhận ra tỉ số đồng dạng từ hai cạnh và góc xen giữa',
      `Hai tam giác $ABC$ và $DEF$ có $\\widehat{BAC}=\\widehat{EDF}$. Biết $AB=${a * p}$ cm, $AC=${b * p}$ cm, $DE=${a * q}$ cm, $DF=${b * q}$ cm và $BC=${c * p}$ cm. Tính $EF$ theo xentimét.`,
      c * q,
      `Hai cặp cạnh có $DE:AB=DF:AC=${q}:${p}$ và góc xen giữa bằng nhau, nên hai tam giác đồng dạng theo cạnh–góc–cạnh. Vậy $EF:BC=${q}:${p}$ và $EF=${c * p}\\cdot${f(q, p)}=${c * q}$ cm.`,
      [c * p, c * (q - p), c * (q + p)]);
  }

  function squarePyramid(r, inverse = false) {
    const [halfSide, height, slant] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 7), side = 2 * halfSide * k, l = slant * k, h = height * k;
    if (inverse) {
      const area = 2 * side * l;
      return numeric('Suy chiều cao từ diện tích xung quanh và cạnh đáy',
        `Một hình chóp tứ giác đều có cạnh đáy $${side}$ cm và diện tích xung quanh $${area}$ cm². Tính chiều cao hình chóp theo xentimét.`,
        h,
        `Bốn mặt bên là bốn tam giác có cùng đáy $${side}$ cm và đường cao mặt bên $l$. Diện tích xung quanh bằng $${2 * side}l$, nên $l=${l}$ cm. Gọi $O$ là tâm đáy và $M$ là trung điểm cạnh đáy. Khi đó $OM=${side / 2}$ cm. Trong tam giác vuông tạo bởi đỉnh chóp, $O$ và $M$, chiều cao chóp là $\\sqrt{${l * l}-${(side / 2) ** 2}}=${h}$ cm.`,
        [l, side, side / 2]);
    }
    return numeric('Tính toàn bộ diện tích các mặt của hình chóp đều',
      `Một hình chóp tứ giác đều có cạnh đáy $${side}$ cm và đường cao của mỗi mặt bên bằng $${l}$ cm. Tính tổng diện tích của đáy và bốn mặt bên theo cm².`,
      side * side + 2 * side * l,
      `Diện tích đáy là $${side}^2=${side * side}$ cm². Mỗi mặt bên có diện tích $\\dfrac12\\cdot${side}\\cdot${l}$ cm². Cộng bốn mặt bên với đáy, được $${side * side}+${2 * side * l}=${side * side + 2 * side * l}$ cm².`,
      [2 * side * l, side * side, side * side + side * l]);
  }

  function cubeIdentities(r, inverse = false) {
    const k = int(r, 2, 7), x = int(r, 3, 15);
    if (inverse) {
      const target = 6 * k * x * x + 2 * k ** 3;
      return numeric('Tìm ẩn từ hiệu hai lập phương có đối xứng',
        `Tìm số dương $x$ sao cho $(x+${k})^3-(x-${k})^3=${target}$.`,
        x,
        `Khai triển hai lập phương, các hạng tử $x^3$ và hạng tử bậc nhất triệt tiêu. Hiệu còn lại là $${6 * k}x^2+${2 * k ** 3}$. Vì thế $x^2=${x * x}$. Lấy nghiệm dương, được $x=${x}$.`,
        [x * x, x + k, x + 2 * k]);
    }
    const base = 10 * int(r, 2, 11), diff = 6 * base * k * k;
    return numeric('Dùng tổng của hai lập phương đối xứng để tính nhanh',
      `Tính $${base + k}^3+${base - k}^3-2\\cdot${base}^3$.`,
      diff,
      `Đặt $a=${base}$, $b=${k}$. Khai triển $(a+b)^3+(a-b)^3=2a^3+6ab^2$. Sau khi trừ $2a^3$, kết quả là $6\\cdot${base}\\cdot${k}^2=${diff}$.`,
      [6 * base * k, 6 * base * base * k, 2 * base * k * k]);
  }

  function frequencyData(r, relative = false, inverse = false) {
    const a = int(r, 3, 8), b = int(r, 2, 7), c = b + int(r, 1, 4), k = int(r, 2, 8);
    const total = (a + b + c) * k;
    if (relative) {
      const observed = (b + c) * k;
      const { n, d } = Q(b + c, a + b + c);
      if (inverse) {
        return numeric('Khôi phục cỡ mẫu và tần số từ hai tần số tương đối',
          `Một lớp thống kê thời gian đọc sách của học sinh theo ba nhóm A, B, C. Tần số tương đối của nhóm A bằng $${f(a, a + b + c)}$ và của nhóm B bằng $${f(b, a + b + c)}$. Biết nhóm C có $${c * k}$ học sinh. Tìm tổng số học sinh của lớp.`,
          total,
          `Tần số tương đối nhóm C là $1-${f(a, a + b + c)}-${f(b, a + b + c)}=${f(c, a + b + c)}$. Gọi cỡ mẫu là $N$, ta có $${f(c, a + b + c)}N=${c * k}$, suy ra $N=${total}$.`,
          [observed, a * k, (a + b + c) * (k + 1)]);
      }
      return numeric('Gộp hai nhóm khi tính tần số tương đối',
        `Một mẫu có ba nhóm A, B, C, với tần số tương ứng $${a * k}$, $${b * k}$, $${c * k}$. Tần số tương đối của dữ liệu thuộc nhóm B hoặc C viết dưới dạng phân số tối giản $m/n$. Tìm $m+n$.`,
        n + d,
        `Cỡ mẫu là $${total}$. Hai nhóm B và C gồm $${observed}$ dữ liệu, nên tần số tương đối là $${f(observed, total)}=${f(n, d)}$. Vậy $m+n=${n + d}$.`,
        [observed + total, observed, total]);
    }
    const x = int(r, 2, 10), gap = int(r, 2, 5);
    if (inverse) {
      return numeric('Tìm hai tần số còn thiếu từ số liệu toàn bộ và chênh lệch',
        `Bảng tần số ghi ba giá trị $${x}$, $${x + gap}$, $${x + 2 * gap}$. Toàn bộ mẫu có $${total}$ số liệu. Giá trị $${x}$ xuất hiện $${a * k}$ lần. Giá trị lớn nhất xuất hiện nhiều hơn giá trị ở giữa đúng $${(c - b) * k}$ lần. Giá trị ở giữa xuất hiện bao nhiêu lần?`,
        b * k,
        `Hai tần số chưa biết có tổng $${total}-${a * k}=${(b + c) * k}$. Nếu bỏ phần chênh lệch $${(c - b) * k}$ khỏi tần số lớn hơn, hai tần số bằng nhau và có tổng $${2 * b * k}$. Vậy giá trị ở giữa xuất hiện $${2 * b * k}:2=${b * k}$ lần.`,
        [c * k, (b + c) * k, total]);
    }
    return numeric('Cộng các tần số tại hai cột để đếm số liệu đạt yêu cầu',
      `Bảng tần số có ba giá trị $${x}$, $${x + gap}$, $${x + 2 * gap}$ với tần số lần lượt là $${a * k}$, $${b * k}$, $${c * k}$. Có bao nhiêu số liệu lớn hơn $${x}$?`,
      (b + c) * k,
      `Hai giá trị lớn hơn $${x}$ là $${x + gap}$ và $${x + 2 * gap}$. Cộng tần số của hai giá trị này, ta được $${b * k}+${c * k}=${(b + c) * k}$ số liệu.`,
      [total, (a + b) * k, b * k]);
  }

  function discountedWordProblem(r) {
    const first = int(r, 12, 25), second = int(r, 18, 35), discount = pick(r, [10, 20, 25, 30]);
    const a = 4 * first, b = 4 * second, price = 100;
    const discounted = price * (1 - discount / 100);
    const paid = discounted * a + price * b;
    return numeric('Xác định số vé giảm giá khi biết số vé và tổng tiền',
      `Một đoàn mua $${a + b}$ vé, gồm vé thường giá $${price}$ nghìn đồng và vé ưu đãi giảm $${discount}\\%$ so với vé thường. Tổng tiền là $${paid}$ nghìn đồng. Hỏi đoàn mua bao nhiêu vé ưu đãi?`,
      a,
      `Nếu toàn bộ là vé thường thì cần $${price}\\cdot${a + b}=${price * (a + b)}$ nghìn đồng. Mỗi vé ưu đãi giảm $${discount}$ nghìn đồng. Khoản chênh lệch $${price * (a + b)}-${paid}=${a * discount}$ nghìn đồng tương ứng với $${a * discount}:${discount}=${a}$ vé ưu đãi.`,
      [b, a + b / 2, a + discount]);
  }

  return {
    'g6/prime-numbers': { VD: primeFactors, VDC: (r) => primeFactors(r, true) },
    'g6/g6-equivalent-fractions': { VD: equivalentParts, VDC: (r) => equivalentParts(r, true) },
    'g6/line-segments': { VDC: linkedMidpoints },
    'g6/data-collection': { VD: pictogramKey, VDC: (r) => pictogramKey(r, true) },
    'g7/congruent-triangles-sss': { VD: congruentBySides, VDC: (r) => congruentBySides(r, true) },
    'g7/congruence-sas-asa': { VD: verticalAngleTriangles, VDC: (r) => verticalAngleTriangles(r, true) },
    'g7/proportions': { VDC: proportionChain },
    'g7/line-graphs': { VD: changesOnLineGraph, VDC: (r) => changesOnLineGraph(r, true) },
    'g8/polynomials-several-variables': { VD: polynomialDifference, VDC: (r) => polynomialDifference(r, true) },
    'g8/triangle-similarity-conditions': { VD: similarSideRatios, VDC: (r) => similarSideRatios(r, true) },
    'g8/regular-triangular-pyramids': { VD: squarePyramid, VDC: (r) => squarePyramid(r, true) },
    'g8/cubes-of-sums-differences': { VD: cubeIdentities, VDC: (r) => cubeIdentities(r, true) },
    'g9/arcs-and-chords': { VD: chordLengths, VDC: (r) => chordLengths(r, true) },
    'g9/frequency-tables-charts': { VD: frequencyData, VDC: (r) => frequencyData(r, false, true) },
    'g9/relative-frequency-tables': { VD: (r) => frequencyData(r, true), VDC: (r) => frequencyData(r, true, true) },
    'g9/g9-equation-word-problems': { VDC: discountedWordProblem }
  };
};
