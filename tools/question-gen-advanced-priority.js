'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function decimalDistances(r, inverse = false) {
    const b = int(r, 12, 35), a = b - int(r, 3, 9), n = int(r, 3, 9);
    const decimal = (tenths) => Number(tenths / 10).toFixed(1).replace('.', '{,}');
    if (inverse) {
      const m = 2 * n + 1, distance = (n + 1) * a + n * b;
      return numeric('Khôi phục độ dài các chặng xen kẽ từ tổng quãng đường',
        `Một tuyến đường dài $${decimal(distance)}$ km có $${m}$ chặng. Chặng ngắn và chặng dài xen kẽ, bắt đầu và kết thúc bằng chặng ngắn. Mọi chặng ngắn dài bằng nhau, mọi chặng dài dài bằng nhau. Chặng dài hơn chặng ngắn $${decimal(b - a)}$ km. Mỗi chặng ngắn dài bao nhiêu mét?`,
        100 * a,
        `Có $${n + 1}$ chặng ngắn và $${n}$ chặng dài. Bớt $${decimal(b - a)}$ km khỏi mỗi chặng dài thì $${m}$ chặng còn lại bằng nhau. Tổng còn $${decimal(distance)}-${n}\\cdot${decimal(b - a)}=${decimal(a * m)}$ km. Chia cho $${m}$, được $${decimal(a)}$ km, tức $${100 * a}$ m.`,
        [100 * b, 10 * a, 100 * (a + b)]);
    }
    const length = n * b, part = (n - 1) * a;
    return numeric('Tính phần còn lại sau nhiều chặng bằng nhau',
      `Một tuyến đường dài $${decimal(length)}$ km. Một người đã đi $${n - 1}$ chặng, mỗi chặng dài $${decimal(a)}$ km. Người đó còn phải đi bao nhiêu mét để hết tuyến đường?`,
      (length - part) * 100,
      `Tổng quãng đường đã đi là $${n - 1}\\cdot${decimal(a)}=${decimal(part)}$ km. Đoạn còn lại dài $${decimal(length)}-${decimal(part)}=${decimal(length - part)}$ km, tương ứng $${(length - part) * 100}$ m.`,
      [(length - part) * 10, part * 100, (length - n * a) * 100]);
  }

  function mixedFractions(r, inverse = false) {
    const whole = int(r, 2, 7), d = int(r, 4, 12), n = int(r, 2, d - 1);
    if (inverse) {
      const lower = int(r, 1, n - 1), denominator = 2 * d;
      const smallest = 2 * whole * d + 2 * lower + 1, largest = 2 * whole * d + 2 * n - 1;
      return numeric('Tìm tử số lớn nhất và nhỏ nhất của phân số nằm giữa hai hỗn số',
        `Xét các phân số có mẫu bằng $${denominator}$, lớn hơn hỗn số $${whole}\\dfrac{${lower}}{${d}}$ và nhỏ hơn hỗn số $${whole}\\dfrac{${n}}{${d}}$. Tính tổng tử số nhỏ nhất và tử số lớn nhất.`,
        smallest + largest,
        `Đổi hai hỗn số thành phân số có mẫu $${denominator}$, được $${f(smallest - 1, denominator)}$ và $${f(largest + 1, denominator)}$. Vì các bất đẳng thức là nghiêm ngặt, tử số cần xét từ $${smallest}$ đến $${largest}$. Tổng hai đầu mút là $${smallest + largest}$.`,
        [smallest + largest - 1, smallest + largest + 1, largest]);
    }
    const numerator = whole * d + n, bound = numerator + int(r, 3, 9);
    return numeric('Đếm phân số một mẫu lớn hơn hỗn số và nhỏ hơn một mốc',
      `Có bao nhiêu phân số dạng $\\dfrac{k}{${d}}$ với $k$ nguyên, lớn hơn hỗn số $${whole}\\dfrac{${n}}{${d}}$ và nhỏ hơn $${f(bound, d)}$?`,
      bound - numerator - 1,
      `Hỗn số bằng $${f(numerator, d)}$. Mẫu số dương và bằng nhau, nên chỉ xét các tử số nguyên từ $${numerator + 1}$ đến $${bound - 1}$. Có $${bound - numerator - 1}$ phân số.`,
      [bound - numerator, bound - numerator + 1, numerator]);
  }

  function steppedAngles(r, inverse = false) {
    const a = int(r, 26, 54), b = 2 * a + int(r, 6, 13);
    const sum = a + b;
    if (inverse) {
      const difference = b - 2 * a;
      return numeric('Khôi phục số đo từ ba tia nằm trong một góc',
        `Tia $Ot$ nằm trong góc $xOy$ có số đo $${sum}^\\circ$. Góc $tOy$ lớn hơn hai lần góc $xOt$ đúng $${difference}^\\circ$. Tính góc $tOy$ theo độ.`,
        b,
        `Gọi góc $xOt$ đo $u$ độ. Góc $tOy$ đo $2u+${difference}$ độ. Vì $Ot$ nằm trong góc $xOy$, tổng hai góc bằng $${sum}^\\circ$. Do đó $3u+${difference}=${sum}$, suy ra $u=${a}$. Vậy góc $tOy$ đo $${b}^\\circ$.`,
        [a, 2 * a, sum - 2 * a]);
    }
    const first = int(r, 7, 21);
    return numeric('Cộng trừ số đo khi biết thứ tự các tia',
      `Bốn tia $Ox,Ou,Ov,Oy$ xuất hiện theo thứ tự đó khi quay từ $Ox$ đến $Oy$ bên trong góc $xOy$. Biết $\\widehat{xOy}=${sum}^\\circ$, $\\widehat{xOu}=${first}^\\circ$ và $\\widehat{vOy}=${b}^\\circ$. Tính $\\widehat{uOv}$ theo độ.`,
      a - first,
      `Góc $xOy$ gồm các góc $xOu$, $uOv$ và $vOy$. Vì vậy $\\widehat{uOv}=${sum}^\\circ-${first}^\\circ-${b}^\\circ=${a - first}^\\circ$.`,
      [a, b - first, sum - first]);
  }

  function equalGroups(r, inverse = false) {
    const a = int(r, 4, 9), visits = int(r, 3, 8), total = int(r, 60, 95);
    if (inverse) {
      const gain = int(r, 2, 6), x = int(r, 2, 6), y = int(r, 2, visits);
      const end = total - a * x + gain * y;
      return numeric('Suy ra số lần giảm từ biến thiên sau hai loại giao dịch',
        `Một quỹ lớp có $${total}$ nghìn đồng. Mỗi lượt mua đồ làm quỹ giảm $${a}$ nghìn đồng, mỗi lượt bán giấy làm quỹ tăng $${gain}$ nghìn đồng. Sau $${y}$ lượt bán giấy và một số lượt mua đồ, quỹ còn $${end}$ nghìn đồng. Có bao nhiêu lượt mua đồ?`,
        x,
        `Các lượt bán giấy làm quỹ tăng $${y}\\cdot${gain}=${y * gain}$ nghìn đồng. Nếu chưa tính mua đồ, quỹ sẽ có $${total + y * gain}$ nghìn đồng. So với số tiền còn lại, phần đã chi là $${total + y * gain}-${end}=${a * x}$ nghìn đồng. Chia cho $${a}$, được $${x}$ lượt.`,
        [x + y, y, a * x]);
    }
    const value = int(r, 1, 6), change = -visits * a;
    return numeric('Tính thay đổi của một đại lượng qua các bước bằng nhau',
      `Nhiệt độ ban đầu là $${value}^\\circ\\mathrm C$. Trong mỗi giờ của $${visits}$ giờ tiếp theo, nhiệt độ giảm đúng $${a}^\\circ\\mathrm C$. Nhiệt độ cuối cùng là bao nhiêu độ C?`,
      value - visits * a,
      `Độ thay đổi trong mỗi giờ là $-${a}$ độ. Sau $${visits}$ giờ, độ thay đổi là $${visits}\\cdot(-${a})=${change}$ độ. Cộng với nhiệt độ ban đầu, ta được $${value + change}^\\circ\\mathrm C$.`,
      [visits * a - value, -visits * a, value + visits * a]);
  }

  function cuttingLengths(r, inverse = false) {
    const a = int(r, 6, 18), b = int(r, 2, 7), count = int(r, 4, 12), remainder = int(r, 1, a - 1);
    const total = a * count + remainder;
    if (inverse) {
      const short = count - 1;
      return numeric('Đếm số đoạn tối đa khi phải chừa một phần vật liệu',
        `Có một cuộn dây dài $${total + b}$ m. Người thợ giữ lại $${b}$ m ở một đầu cuộn, rồi dùng phần còn lại để cắt các đoạn dài $${a}$ m. Muốn dành lại ít nhất một đoạn nguyên nữa sau khi giao hàng, người thợ giao tối đa bao nhiêu đoạn?`,
        short,
        `Sau khi giữ riêng $${b}$ m, còn $${total}$ m. Phép chia $${total}=${a}\\cdot${count}+${remainder}$ với số dư nhỏ hơn $${a}$, nên cắt được nhiều nhất $${count}$ đoạn. Giữ lại một đoạn nguyên thì giao nhiều nhất $${short}$ đoạn.`,
        [count, count + 1, remainder]);
    }
    return numeric('Ghép số đoạn đã cắt với phần dây còn thừa để khôi phục chiều dài',
      `Một cuộn dây được dùng để cắt $${count}$ đoạn dài $${a}$ m, sau đó còn thừa $${remainder}$ m. Nối thêm một đoạn dây dài $${b}$ m vào cuộn dây trước khi cắt thì tổng chiều dài lúc đó là bao nhiêu mét?`,
      total + b,
      `Chiều dài cuộn ban đầu là $${count}\\cdot${a}+${remainder}=${total}$ m. Nối thêm $${b}$ m thì có $${total}+${b}=${total + b}$ m.`,
      [total, a * count + b, total + b + remainder]);
  }

  function cuttingRational(r, inverse = false) {
    const d = int(r, 4, 12), q = int(r, 3, 10), k = int(r, 2, 8);
    if (inverse) {
      return numeric('Khôi phục khối lượng từ hai cách chia cùng một lượng',
        `Một khối bột được chia thử theo hai cách. Chia thành $${q}$ phần bằng nhau thì hết. Chia thành $${q + 1}$ phần bằng nhau thì cũng hết, nhưng mỗi phần nhẹ hơn cách thứ nhất $${k}$ g. Khối bột nặng bao nhiêu gam?`,
        k * q * (q + 1),
        `Nếu khối bột nặng $m$ gam, hai khối lượng mỗi phần là $${f('m', q)}$ và $${f('m', q + 1)}$. Hiệu bằng $${f('m', q * (q + 1))}=${k}$. Vậy $m=${k}\\cdot${q}\\cdot${q + 1}=${k * q * (q + 1)}$ gam.`,
        [k * (q + 1) ** 2, k * (q + 1), k * q * q]);
    }
    const total = d * q * k;
    return numeric('Kết hợp cộng và nhân khi tính phần của một lượng',
      `Một kho có $${total}$ kg gạo. Buổi sáng bán $${f(1, d)}$ số gạo ban đầu, buổi chiều bán $${f(2, d)}$ số gạo ban đầu. Kho còn bao nhiêu kilôgam gạo?`,
      total - 3 * q * k,
      `Tổng phần đã bán là $${f(1, d)}+${f(2, d)}=${f(3, d)}$ số gạo ban đầu. Lượng đã bán là $${total}\\cdot${f(3, d)}=${3 * q * k}$ kg. Kho còn $${total}-${3 * q * k}=${total - 3 * q * k}$ kg.`,
      [3 * q * k, total - q * k, total - 2 * q * k]);
  }

  function realEstimates(r, inverse = false) {
    const a = int(r, 3, 14), b = a + int(r, 3, 9);
    const u = a * a + int(r, 1, a), v = b * b - int(r, 1, b - 1);
    if (inverse) {
      return numeric('Xác định số nguyên nằm giữa hai căn thức không nguyên',
        `Có bao nhiêu số nguyên $x$ thỏa mãn $\\sqrt{${u}}\\lt x\\lt\\sqrt{${v}}$?`,
        b - a - 1,
        `Ta có $${a}^2\\lt${u}\\lt${a + 1}^2$ và $${b - 1}^2\\lt${v}\\lt${b}^2$. Vậy căn thứ nhất nằm giữa $${a}$ và $${a + 1}$, căn thứ hai nằm giữa $${b - 1}$ và $${b}$. Các số nguyên phù hợp là từ $${a + 1}$ đến $${b - 1}$, có $${b - a - 1}$ số.`,
        [b - a, b - a + 1, b]);
    }
    return numeric('Dùng số đối và các bình phương liên tiếp để chặn số thực',
      `Số thực $-\\sqrt{${u}}$ nằm giữa hai số nguyên liên tiếp. Tính tổng hai số nguyên đó.`,
      -2 * a - 1,
      `Vì $${a}^2\\lt${u}\\lt${a + 1}^2$, ta có $${a}\\lt\\sqrt{${u}}\\lt${a + 1}$. Lấy số đối, đổi chiều thứ tự, được $-${a + 1}\\lt-\\sqrt{${u}}\\lt-${a}$. Tổng là $${-2 * a - 1}$.`,
      [-2 * a, 2 * a + 1, -2 * a - 2]);
  }

  function flatPerimeters(r, inverse = false) {
    const side = int(r, 4, 18), n = int(r, 3, 10);
    if (inverse) {
      return numeric('So sánh chu vi khi ghép các hình có chung cạnh',
        `Ghép một hình vuông với hai tam giác đều, mỗi tam giác dán ra ngoài trên một trong hai cạnh đối diện của hình vuông và có đúng một cạnh trùng với cạnh hình vuông. Hình ghép có chu vi $${6 * side}$ cm. Tính tổng chu vi ban đầu của một hình vuông và hai tam giác đều theo xentimét.`,
        10 * side,
        `Gọi độ dài mỗi cạnh hình vuông là $a$. Hai tam giác đều cũng có cạnh dài $a$. Đường bao hình ghép gồm hai cạnh vuông còn lộ và bốn cạnh tam giác còn lộ, nên $6a=${6 * side}$ và $a=${side}$. Tổng chu vi trước khi ghép là $(4+3+3)a=${10 * side}$ cm.`,
        [8 * side, 12 * side, 6 * side + 2]);
    }
    return numeric('Đếm cạnh ngoài khi ghép một hàng hình vuông',
      `Ghép $${n}$ hình vuông cạnh $${side}$ cm thành một hàng thẳng, các hình kề nhau có chung đúng một cạnh. Chu vi hình chữ nhật tạo thành bằng bao nhiêu xentimét?`,
      2 * (n + 1) * side,
      `Chiều dài hình chữ nhật là $${n}\\cdot${side}=${n * side}$ cm, chiều rộng là $${side}$ cm. Chu vi bằng $2(${n * side}+${side})=${2 * (n + 1) * side}$ cm.`,
      [4 * n * side, 2 * n * side, (n + 1) * side]);
  }

  function linePoints(r, inverse = false) {
    const l = int(r, 2, 8), right = int(r, 3, 9), n = l + right + 1;
    if (inverse) {
      return numeric('Đếm các cặp điểm nằm hai phía của một điểm trên đường thẳng',
        `Trên đường thẳng có $${n}$ điểm phân biệt, trong đó có điểm $O$. Có đúng $${l}$ điểm thuộc một tia gốc $O$, khác $O$. Chọn hai điểm khác $O$. Có bao nhiêu cặp điểm để $O$ nằm giữa hai điểm được chọn?`,
        l * right,
        `Tia đối của tia đã cho có $${n}-1-${l}=${right}$ điểm khác $O$. Điểm $O$ ở giữa khi chọn một điểm từ mỗi phía. Có $${l}\\cdot${right}=${l * right}$ cặp, vì mỗi cặp có đúng một điểm ở mỗi phía.`,
        [l + right, 2 * l * right, n * (n - 1) / 2]);
    }
    return numeric('Tìm số điểm trên tia đối khi biết tổng số điểm trên đường thẳng',
      `Trên đường thẳng có $${n}$ điểm phân biệt kể cả $O$. Trên một tia gốc $O$ của đường thẳng có $${l}$ điểm khác $O$. Trên tia đối có bao nhiêu điểm khác $O$?`,
      right,
      `Ngoài gốc $O$, mỗi điểm thuộc đúng một trong hai tia đối nhau. Vì thế tia còn lại có $${n}-1-${l}=${right}$ điểm.`,
      [right + 1, n - 1, n - l + 1]);
  }

  function rightCongruence(r, inverse = false) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 8), leg = a * k, hyp = c * k;
    if (inverse) {
      return numeric('Suy ra hai diện tích bằng nhau từ cạnh huyền và cạnh góc vuông',
        `Hai tam giác $ABC$ và $DEF$ vuông lần lượt tại $A$ và $D$. Biết $AB=DE=${leg}$ cm, $BC=EF$ và $AC=${b * k}$ cm. Hai tam giác được ghép dọc theo cạnh huyền chung, phần trong của chúng nằm ở hai phía khác nhau. Tính diện tích hình ghép theo cm².`,
        a * b * k * k,
        `Hai tam giác vuông có cạnh huyền và một cạnh góc vuông tương ứng bằng nhau, nên bằng nhau. Do đó diện tích hình ghép bằng hai lần diện tích $ABC$, tức $AB\\cdot AC=${leg}\\cdot${b * k}=${a * b * k * k}$ cm².`,
        [a * b * k * k / 2, 2 * a * b * k * k, leg * hyp]);
    }
    return numeric('Ghép đúng cạnh tương ứng của hai tam giác vuông bằng nhau',
      `Hai tam giác $ABC$ và $DEF$ vuông lần lượt tại $A$ và $D$. Biết $BC=EF=${hyp}$ cm, $AB=DE=${leg}$ cm và $DF=${b * k}$ cm. Chu vi tam giác $ABC$ bằng bao nhiêu xentimét?`,
      (a + b + c) * k,
      `Hai tam giác bằng nhau theo trường hợp cạnh huyền và cạnh góc vuông. Vậy $AC=DF=${b * k}$ cm. Chu vi cần tìm bằng $${leg}+${b * k}+${hyp}=${(a + b + c) * k}$ cm.`,
      [hyp + leg, (a + b + c) * k * 2, (a + 2 * b) * k]);
  }

  function signedCalculation(r) {
    const d = int(r, 3, 8), a = int(r, 2, 12), b = int(r, 2, 10), c = int(r, 3, 9);
    return numeric('Dùng dấu ngoặc và quy tắc chuyển vế để tìm số hữu tỉ',
      `Tìm $${d}x$ biết $x$ thỏa $${f(a, d)}-\\left(x-\\left(${f(b, d)}-${f(c, d)}\\right)\\right)=${f(a + c, d)}$.`,
      b - 2 * c,
      `Nhân hai vế với $${d}$ rồi bỏ ngoặc, được $${a}-${d}x+${b}-${c}=${a + c}$. Chuyển vế cho $${d}x=${a}+${b}-${c}-${a + c}=${b - 2 * c}$.`,
      [b, c - b, 2 * c - b]);
  }

  function converseCounterexample(r, inverse = false) {
    const a = int(r, 2, 5), b = int(r, 3, 7), n = a * b;
    if (inverse) {
      const start = int(r, 1, 12), end = start + n * int(r, 2, 5);
      const count = (d) => Math.floor(end / d) - Math.floor((start - 1) / d);
      return numeric('Đếm các phản ví dụ của một khẳng định về tính chia hết',
        `Một bạn khẳng định rằng nếu số tự nhiên $x$ chia hết cho $${a}$ thì $x$ chia hết cho $${n}$. Có bao nhiêu phản ví dụ trong các số từ $${start}$ đến $${end}$, kể cả hai đầu mút?`,
        count(a) - count(n),
        `Phản ví dụ phải thỏa giả thiết chia hết cho $${a}$ và vi phạm kết luận chia hết cho $${n}$. Trong khoảng đã cho có $${count(a)}$ bội của $${a}$ và $${count(n)}$ bội của $${n}$. Mỗi bội của $${n}$ cũng là bội của $${a}$, nên còn $${count(a)}-${count(n)}=${count(a) - count(n)}$ phản ví dụ.`,
        [count(a), count(n), count(a) + count(n)]);
    }
    const copies = int(r, 2, 6), start = copies * n + 1;
    return numeric('Tìm phản ví dụ đầu tiên cho mệnh đề đảo',
      `Mệnh đề “Mọi bội của $${n}$ đều là bội của $${a}$” đúng. Xét mệnh đề đảo “Mọi bội của $${a}$ đều là bội của $${n}$”. Số tự nhiên nhỏ nhất từ $${start}$ trở lên bác bỏ mệnh đề đảo là số nào?`,
      copies * n + a,
      `Bội đầu tiên của $${a}$ từ $${start}$ trở lên là $${copies * n}+${a}=${copies * n + a}$. Số này chia $${n}$ dư $${a}$, vì $${a}\\lt${n}$. Nó thỏa giả thiết mà không thỏa kết luận của mệnh đề đảo, nên là phản ví dụ nhỏ nhất trong phạm vi đã cho.`,
      [copies * n, copies * n + 2 * a, (copies + 1) * n]);
  }

  function pieSectors(r, inverse = false) {
    const a = int(r, 2, 9), b = int(r, 2, 5), c = 20 - a - b, k = int(r, 2, 8);
    if (inverse) {
      return numeric('Tìm số người từ chênh lệch góc và chênh lệch tần số',
        `Một biểu đồ hình quạt về ba lựa chọn A, B, C có góc ở tâm ứng với A và B lần lượt là $${18 * a}^\\circ$ và $${18 * b}^\\circ$. Số người chọn C nhiều hơn số người chọn B đúng $${(c - b) * k}$ người. Có bao nhiêu người tham gia khảo sát?`,
        20 * k,
        `Góc dành cho C là $360^\\circ-${18 * a}^\\circ-${18 * b}^\\circ=${18 * c}^\\circ$. Chênh lệch góc của C và B bằng $${18 * (c - b)}^\\circ$, tương ứng $${(c - b) * k}$ người. Mỗi $18^\\circ$ biểu diễn $${k}$ người. Cả hình tròn có $20$ phần như vậy, tức $${20 * k}$ người.`,
        [(a + b) * k, c * k, (20 - b) * k]);
    }
    return numeric('Tìm góc ở tâm từ số người còn lại trong khảo sát',
      `Một biểu đồ hình quạt thống kê lựa chọn của $${20 * k}$ học sinh. Có $${a * k}$ bạn chọn A và $${b * k}$ bạn chọn B, các bạn còn lại chọn C. Góc ở tâm của phần C đo bao nhiêu độ?`,
      18 * c,
      `Có $${20 * k}-${a * k}-${b * k}=${c * k}$ bạn chọn C, chiếm $${f(c,20)}$ tổng số. Góc ở tâm của phần C bằng $360^\\circ\\cdot${f(c,20)}=${18 * c}^\\circ$.`,
      [18 * a, 18 * b, 18 * (a + b)]);
  }

  function quadrilateralAngles(r, inverse = false) {
    const a = int(r, 49, 64), m = int(r, 12, 24), n = int(r, 10, 39);
    const c = a + m, d = c + n, b = 360 - a - c - d;
    if (inverse) {
      const sum = a + b;
      return numeric('Kết hợp tổng và hiệu số đo để tìm một góc của tứ giác',
        `Tứ giác lồi $ABCD$ có tổng số đo góc $A$ và $B$ bằng $${sum}^\\circ$. Góc $D$ lớn hơn góc $C$ đúng $${n}^\\circ$. Tính số đo góc $D$ theo độ.`,
        d,
        `Tổng hai góc $C$ và $D$ bằng $360^\\circ-${sum}^\\circ=${c + d}^\\circ$. Hiệu hai góc bằng $${n}^\\circ$. Cộng tổng với hiệu rồi chia cho $2$, được góc $D$ bằng $${d}^\\circ$.`,
        [c, c + d, d + n]);
    }
    return numeric('Tìm số đo góc còn lại bằng tổng bốn góc',
      `Trong tứ giác lồi $ABCD$, góc $A$ bằng $${a}^\\circ$ và góc $C$ bằng $${c}^\\circ$. Góc $D$ lớn hơn góc $C$ đúng $${n}^\\circ$. Tính số đo góc $B$ theo độ.`,
      b,
      `Góc $D$ bằng $${c}+${n}=${d}$ độ. Tổng bốn góc của tứ giác bằng $360^\\circ$. Vậy góc $B$ bằng $360^\\circ-${a}^\\circ-${c}^\\circ-${d}^\\circ=${b}^\\circ$.`,
      [b + n, 360 - a - d, 180 - a]);
  }

  function trapeziumLeg(r, inverse = false) {
    const [p, h, leg] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 7), top = int(r, 4, 17), bottom = top + 2 * p * k;
    if (inverse) {
      const perimeter = top + bottom + 2 * leg * k;
      return numeric('Khôi phục cạnh bên và chiều cao của hình thang cân',
        `Một hình thang cân có hai đáy dài $${top}$ cm và $${bottom}$ cm, chu vi bằng $${perimeter}$ cm. Tính chiều cao hình thang theo xentimét.`,
        h * k,
        `Bớt độ dài hai đáy khỏi chu vi rồi chia cho $2$, mỗi cạnh bên dài $${leg * k}$ cm. Hạ hai đường cao từ hai đầu đáy nhỏ xuống đáy lớn. Hai phần thừa ở hai đầu bằng nhau do hình thang cân, mỗi phần dài $${p * k}$ cm. Trong tam giác vuông ở một đầu, chiều cao là $\\sqrt{${(leg * k) ** 2}-${(p * k) ** 2}}=${h * k}$ cm.`,
        [p * k, leg * k, 2 * h * k]);
    }
    return numeric('Tìm cạnh bên hình thang cân từ hai đáy và chiều cao',
      `Một hình thang cân có đáy nhỏ $${top}$ cm, đáy lớn $${bottom}$ cm và chiều cao $${h * k}$ cm. Một cạnh bên dài bao nhiêu xentimét?`,
      leg * k,
      `Hạ hai đường cao từ hai đầu đáy nhỏ. Hai phần thừa ở hai đầu đáy lớn bằng nhau nhờ tính cân của hình thang, mỗi phần dài $(${bottom}-${top}):2=${p * k}$ cm. Cạnh bên là cạnh huyền của tam giác vuông có hai cạnh góc vuông dài $${p * k}$ và $${h * k}$ cm. Theo Pythagore, cạnh bên dài $${leg * k}$ cm.`,
      [(p + h) * k, 2 * p * k, h * k]);
  }

  function fractionDomain(r, inverse = false) {
    const a = int(r, 2, 8), b = a + int(r, 1, 7), c = int(r, 2, 9);
    if (inverse) {
      const u = b + int(r, 1, 6);
      return numeric('Rút gọn phân thức và giữ điều kiện ở nhân tử đã khử',
        `Cho $P(x)=\\dfrac{(x-${b})(x+${c})}{(x-${a})(x-${b})}$. Có bao nhiêu số nguyên $x$ trong đoạn $[0;${u}]$ để $P(x)$ xác định và có giá trị dương?`,
        u - a - 1,
        `Phân thức gốc xác định khi $x\\ne${a},x\\ne${b}$. Rút gọn được $P(x)=\\dfrac{x+${c}}{x-${a}}$ với điều kiện đó. Trên đoạn đã cho, tử số luôn dương, nên cần $x\\gt${a}$. Trong $${u - a}$ số nguyên từ $${a + 1}$ đến $${u}$ phải loại $${b}$, vì nó làm mẫu gốc bằng $0$. Còn $${u - a - 1}$ giá trị.`,
        [u - a, u - b, u - a - 2]);
    }
    const u = b + int(r, 2, 9);
    return numeric('Đếm các giá trị nguyên được phép trước khi rút gọn',
      `Có bao nhiêu số nguyên $x$ trong đoạn $[0;${u}]$ làm phân thức $\\dfrac{x-${a}}{(x-${a})(x-${b})}$ xác định?`,
      u - 1,
      `Mẫu số bằng $0$ tại $x=${a}$ hoặc $x=${b}$. Cả hai giá trị nằm trong đoạn. Đoạn có $${u + 1}$ số nguyên, loại hai giá trị còn $${u - 1}$ số. Giá trị $${a}$ vẫn bị loại dù tử và mẫu có thể khử chung nhân tử $x-${a}$ ở các giá trị khác.`,
      [u, u + 1, u - 2]);
  }

  function differentPackaging(r, inverse = false) {
    const x = int(r, 3, 13), a = int(r, 2, 6), b = int(r, 2, 7);
    const n = a + b + int(r, 1, 4), p = n - a - b, rhs = n * x + a - b;
    if (inverse) {
      return numeric('Dùng phân phối để xác định hệ số khi biết nghiệm của phương trình',
        `Phương trình $${n}(x-1)+m=${a}(x+1)+${b}(x-1)+${p * x}$ có nghiệm $x=${x}$. Tìm $m$.`,
        n + a - b,
        `Thay $x=${x}$. Vế trái bằng $${n * (x - 1)}+m$, còn vế phải bằng $${a * (x + 1)}+${b * (x - 1)}+${p * x}=${rhs}$. Vậy $m=${rhs}-${n * (x - 1)}=${n + a - b}$.`,
        [n + a + b, rhs, n - a + b]);
    }
    return numeric('Giải phương trình sau khi bỏ ngoặc và gộp hệ số',
      `Tìm nghiệm của phương trình $${a}(x+1)+${b}(x-1)+${p}x=${rhs}$.`,
      x,
      `Bỏ ngoặc, vế trái trở thành $${n}x+(${a}-${b})$. Suy ra $${n}x=${n * x}$ và $x=${x}$.`,
      [x + 1, rhs, n * x]);
  }

  function cyclicOpposite(r, inverse = false) {
    const a = int(r, 45, 65), d = int(r, 17, 35), b = a + d;
    if (inverse) {
      return numeric('Khôi phục hai góc kề bằng tổng góc đối và một hiệu đã biết',
        `Cho tứ giác nội tiếp $ABCD$. Tổng hai góc kề $A$ và $B$ bằng $${a + b}^\\circ$. Góc $D$ nhỏ hơn góc $C$ đúng $${d}^\\circ$. Tính số đo góc $A$ theo độ.`,
        a,
        `Góc $C$ bằng $180^\\circ-\\widehat A$ và góc $D$ bằng $180^\\circ-\\widehat B$. Vì thế $\\widehat C-\\widehat D=\\widehat B-\\widehat A=${d}^\\circ$. Lấy tổng $\\widehat A+\\widehat B=${a + b}^\\circ$ trừ hiệu, rồi chia cho $2$, được $\\widehat A=${a}^\\circ$.`,
        [b, 180 - a, a + b]);
    }
    return numeric('Tính hiệu số đo của hai góc còn lại theo tính chất nội tiếp',
      `Cho tứ giác nội tiếp $ABCD$ với $\\widehat A=${a}^\\circ$, $\\widehat B=${b}^\\circ$. Góc $C$ lớn hơn góc $D$ bao nhiêu độ?`,
      d,
      `Hai góc đối của tứ giác nội tiếp có tổng $180^\\circ$, nên góc $C$ bằng $${180 - a}^\\circ$ và góc $D$ bằng $${180 - b}^\\circ$. Hiệu hai số đo là $${d}^\\circ$.`,
      [b, a + b - 90, 180 - b]);
  }

  function triangleCircles(r, inverse = false) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = 2 * int(r, 1, 9), radius = c * k / 2, inner = (a + b - c) * k / 2;
    if (inverse) {
      return numeric('Tìm chu vi tam giác vuông khi biết cả hai bán kính',
        `Một tam giác vuông có bán kính đường tròn ngoại tiếp $${radius}$ cm và bán kính đường tròn nội tiếp $${inner}$ cm. Tính chu vi tam giác theo xentimét.`,
        4 * radius + 2 * inner,
        `Cạnh huyền là đường kính đường tròn ngoại tiếp nên dài $${2 * radius}$ cm. Trong tam giác vuông, hai tiếp điểm trên cạnh góc vuông cách đỉnh góc vuông đúng $r$ vì chúng cùng tâm nội tiếp tạo hình vuông. Dùng các đoạn tiếp tuyến bằng nhau từ hai đỉnh còn lại, tổng hai cạnh góc vuông bằng cạnh huyền cộng $2r$. Chu vi bằng $2\\cdot${2 * radius}+2\\cdot${inner}=${4 * radius + 2 * inner}$ cm.`,
        [2 * radius + 2 * inner, 4 * radius, 4 * radius + inner]);
    }
    return numeric('Tìm bán kính đường tròn ngoại tiếp từ hai cạnh góc vuông',
      `Tam giác vuông có hai cạnh góc vuông dài $${a * k}$ cm và $${b * k}$ cm. Tính bán kính đường tròn ngoại tiếp theo xentimét.`,
      radius,
      `Theo Pythagore, cạnh huyền dài $\\sqrt{${(a * k) ** 2}+${(b * k) ** 2}}=${c * k}$ cm. Đường tròn ngoại tiếp có tâm là trung điểm cạnh huyền và bán kính bằng một nửa cạnh huyền, tức $${radius}$ cm.`,
      [c * k, a * k, (a + b) * k / 2]);
  }

  function conjugateRoots(r, inverse = false) {
    const p = int(r, 2, 9), a = int(r, 2, 8), k = pick(r, [2, 3, 5, 7]);
    const x = p * p * k;
    if (inverse) {
      const denom = (p + a) ** 2 * k;
      return numeric('Đổi căn thức về cùng một căn để nhận ra số nguyên chưa biết',
        `Tìm số nguyên dương $n$ thỏa mãn $\\dfrac{\\sqrt{${x}}+n\\sqrt{${k}}}{\\sqrt{${denom}}}=1$.`,
        a,
        `Rút gọn $\\sqrt{${x}}=${p}\\sqrt{${k}}$ và $\\sqrt{${denom}}=${p + a}\\sqrt{${k}}$. Sau khi khử thừa số dương $\\sqrt{${k}}$, phương trình trở thành $(${p}+n):(${p + a})=1$, cho $n=${a}$.`,
        [a + p, k * a, a + 1]);
    }
    const b = a + p, y = b * b * k;
    return numeric('Dùng hiệu hai căn cùng nhân tử để rút gọn bình phương',
      `Tính $(\\sqrt{${y}}-\\sqrt{${x}})^2$.`,
      a * a * k,
      `Hai căn lần lượt bằng $${b}\\sqrt{${k}}$ và $${p}\\sqrt{${k}}$. Hiệu bằng $${a}\\sqrt{${k}}$, nên bình phương bằng $${a}^2\\cdot${k}=${a * a * k}$.`,
      [y - x, a * k, a * a]);
  }

  return {
    'g6/decimal-numbers': { VD: decimalDistances, VDC: (r) => decimalDistances(r, true) },
    'g6/comparing-fractions-mixed-numbers': { VD: mixedFractions, VDC: (r) => mixedFractions(r, true) },
    'g6/intro-to-angles': { VD: steppedAngles, VDC: (r) => steppedAngles(r, true) },
    'g6/multiplying-integers': { VD: equalGroups, VDC: (r) => equalGroups(r, true) },
    'g6/add-subtract-natural-numbers': { VD: cuttingLengths, VDC: (r) => cuttingLengths(r, true) },
    'g6/triangles-squares-hexagons': { VD: flatPerimeters, VDC: (r) => flatPerimeters(r, true) },
    'g6/points-and-lines': { VD: linePoints, VDC: (r) => linePoints(r, true) },
    'g7/rational-number-operations': { VD: cuttingRational, VDC: (r) => cuttingRational(r, true) },
    'g7/set-of-real-numbers': { VD: realEstimates, VDC: (r) => realEstimates(r, true) },
    'g7/right-triangle-congruence': { VD: rightCongruence, VDC: (r) => rightCongruence(r, true) },
    'g7/operations-and-transposition': { VDC: signedCalculation },
    'g7/theorems-and-proofs': { VD: converseCounterexample, VDC: (r) => converseCounterexample(r, true) },
    'g7/g7-collecting-classifying-data': { VD: pieSectors, VDC: (r) => pieSectors(r, true) },
    'g8/quadrilaterals': { VD: quadrilateralAngles, VDC: (r) => quadrilateralAngles(r, true) },
    'g8/isosceles-trapeziums': { VD: trapeziumLeg, VDC: (r) => trapeziumLeg(r, true) },
    'g8/intro-algebraic-fractions': { VD: fractionDomain, VDC: (r) => fractionDomain(r, true) },
    'g8/linear-equations-one-unknown': { VD: differentPackaging, VDC: (r) => differentPackaging(r, true) },
    'g9/cyclic-quadrilaterals': { VD: cyclicOpposite, VDC: (r) => cyclicOpposite(r, true) },
    'g9/circumcircle-incircle': { VD: triangleCircles, VDC: (r) => triangleCircles(r, true) },
    'g9/review-radical-expressions': { VD: conjugateRoots, VDC: (r) => conjugateRoots(r, true) }
  };
};
