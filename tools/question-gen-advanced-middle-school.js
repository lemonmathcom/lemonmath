'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function overlappingSets(r, combined = false) {
    const a = int(r, 2, 5), b = a + 1, start = int(r, 3, 13), end = start + int(r, 24, 40);
    const count = (step) => Math.floor(end / step) - Math.floor((start - 1) / step);
    const shared = count(a * b);
    const answer = combined ? count(a) + count(b) - shared : shared;
    return numeric(combined ? 'Liệt kê phần tử thoả ít nhất một trong hai điều kiện' : 'Liệt kê phần tử chung của hai tập hợp',
      `Tập hợp $A$ gồm các số tự nhiên từ $${start}$ đến $${end}$ chia hết cho $${a}$. Tập hợp $B$ gồm các số tự nhiên trong cùng khoảng chia hết cho $${b}$. Có bao nhiêu số ${combined ? 'thuộc ít nhất một trong hai tập hợp' : 'thuộc cả hai tập hợp'}?`,
      answer,
      `Trong khoảng $${start}$ đến $${end}$, tập hợp $A$ có $${count(a)}$ phần tử, còn $B$ có $${count(b)}$ phần tử. Hai số $${a}$ và $${b}$ liên tiếp nên nguyên tố cùng nhau. Các phần tử thuộc cả hai tập hợp là các bội của $${a * b}$ trong khoảng đã cho, có $${shared}$ số.` +
      (combined ? ` Cộng hai số phần tử rồi bớt $${shared}$ số đã đếm hai lần, được $${answer}$.` : ''),
      [count(a), count(b), count(a) + count(b)]);
  }

  function naturalPowers(r, reverse = false) {
    const a = int(r, 4, 9), b = int(r, 2, 6), extra = int(r, 1, 4);
    if (reverse) {
      const n = int(r, 5, 12), first = int(r, 1, 3), scale = 7 * 2 ** n;
      return numeric('Tách thừa số chung là một luỹ thừa để tìm số mũ',
        `Tìm số tự nhiên $n$ thoả mãn $2^{n+${first}}+2^{n+${first + 1}}+2^{n+${first + 2}}=${scale * 2 ** first}$.`,
        n,
        `Đặt $2^{n+${first}}$ làm thừa số chung, vế trái thành $2^{n+${first}}(1+2+4)=7\\cdot 2^{n+${first}}$. Chia hai vế cho $7$, được $2^{n+${first}}=${2 ** (n + first)}=2^{${n + first}}$. Vì các luỹ thừa của $2$ tăng theo số mũ nên $n=${n}$.`,
        [n + first, n - first, n + first + 2]);
    }
    return numeric('Đưa một luỹ thừa về cùng cơ số trước khi chia',
      `Tìm số tự nhiên $n$ sao cho $16^{${a}}:4^{${b}}=2^{n+${extra}}$.`,
      4 * a - 2 * b - extra,
      `Ta có $16=2^4$ và $4=2^2$. Do đó $16^{${a}}:4^{${b}}=2^{${4 * a}}:2^{${2 * b}}=2^{${4 * a - 2 * b}}$. Suy ra $n+${extra}=${4 * a - 2 * b}$, nên $n=${4 * a - 2 * b - extra}$.`,
      [4 * a - 2 * b, 4 * a + 2 * b - extra, a + b]);
  }

  function symmetricDots(r, double = false) {
    const inside = int(r, 3, 9), horizontal = int(r, 2, 6), vertical = int(r, 2, 7);
    return numeric(double ? 'Đếm số điểm cần thêm để hình có hai trục đối xứng' : 'Đếm số điểm cần thêm để hình có trục đối xứng',
      `Trên tờ giấy, hai đường $d$ nằm ngang và $e$ thẳng đứng cắt nhau tại $O$. Người ta đánh dấu $${inside}$ điểm phía trên $d$ và bên phải $e$, $${horizontal}$ điểm trên tia của $d$ ở bên phải $O$, $${vertical}$ điểm trên tia của $e$ ở phía trên $O$, cùng điểm $O$. Cần đánh dấu thêm ít nhất bao nhiêu điểm để hình có ${double ? 'cả hai trục đối xứng $d$ và $e$' : 'trục đối xứng $d$'}?`,
      double ? 3 * inside + horizontal + vertical : inside + vertical,
      double
        ? `Mỗi điểm nằm ngoài hai trục cần ba ảnh mới, lần lượt ở ba miền còn lại do phản chiếu qua $d$, qua $e$ và qua cả hai đường. Mỗi điểm trên một trục, khác $O$, chỉ cần một ảnh qua trục kia. Điểm $O$ nằm trên cả hai trục. Các ảnh cần thêm đều phân biệt trong từng miền hoặc trên từng tia. Có $3\\cdot${inside}+${horizontal}+${vertical}=${3 * inside + horizontal + vertical}$ điểm cần thêm.`
        : `Phép đối xứng qua $d$ giữ nguyên các điểm trên $d$, gồm $O$ và $${horizontal}$ điểm trên tia. Mỗi điểm ở phía trên $d$ cần đúng một ảnh ở phía dưới, và các ảnh phân biệt. Vì vậy thêm $${inside}+${vertical}=${inside + vertical}$ điểm.`,
      double ? [2 * inside + horizontal + vertical, 3 * (inside + horizontal + vertical), inside + horizontal + vertical] : [inside, inside + horizontal, inside + horizontal + vertical]);
  }

  function packageGcd(r, leftovers = false) {
    const size = int(r, 7, 16), k = int(r, 3, 8), p = int(r, 1, 4), q = int(r, 3, 6);
    const a = size * k, b = size * (k + 1);
    return numeric(leftovers ? 'Tìm cỡ nhóm lớn nhất khi hai loại có số dư khác nhau' : 'Dùng ước chung lớn nhất để chia đều và đếm nhóm',
      leftovers
        ? `Có $${a + p}$ chai nước và $${b + q}$ hộp sữa. Mỗi thùng chỉ chứa một loại. Sau khi đóng các thùng đầy, còn đúng $${p}$ chai nước và $${q}$ hộp sữa. Mọi thùng đầy có cùng số món. Mỗi thùng đầy có thể chứa nhiều nhất bao nhiêu món?`
        : `Có $${a}$ chai nước và $${b}$ hộp sữa. Mỗi thùng chỉ chứa một loại. Người ta dùng hết số chai và hộp, sao cho mọi thùng có cùng số món và số món mỗi thùng lớn nhất có thể. Cần dùng bao nhiêu thùng?`,
      leftovers ? size : 2 * k + 1,
      `Số món của hai loại được đóng vào thùng là $${a}$ và $${b}$. Cỡ thùng lớn nhất là ước chung lớn nhất của $${a}$ và $${b}$. Ước chung lớn nhất bằng $${size}$ vì $${a}=${size}\\cdot${k}$, $${b}=${size}\\cdot${k + 1}$ và hai số $${k},${k + 1}$ nguyên tố cùng nhau.` +
      (leftovers ? ` Cả hai số dư đã cho đều bé hơn $${size}$ nên cỡ thùng này thoả mãn.` :
        ` Số thùng hai loại lần lượt là $${k}$ và $${k + 1}$, tổng cộng $${2 * k + 1}$ thùng.`),
      leftovers ? [p + q, k, a] : [k, k + 1, size]);
  }

  function isoscelesChain(r, reverse = false) {
    const x = int(r, 62, 84), tip = 180 - 2 * x, atB = 3 * x - 180;
    if (reverse) {
      return numeric('Suy ngược góc ở đỉnh khi hai tam giác cân chung một phần cạnh',
        `Cho tam giác $ABC$ cân tại $A$. Điểm $D$ nằm giữa $A$ và $C$, thỏa $BD=BC$. Biết $\\widehat{ABD}=${atB}^\\circ$. Tính góc $BAC$ theo độ.`,
        tip,
        `Đặt $\\widehat{BCA}=t^\\circ$. Do tam giác $ABC$ cân tại $A$, $\\widehat{BAC}=(180-2t)^\\circ$. Tam giác $BCD$ cân tại $B$, nên $\\widehat{BDC}=\\widehat{BCD}=t^\\circ$. Vì $DA$ và $DC$ là hai tia đối nhau, $\\widehat{ADB}=(180-t)^\\circ$. Tổng các góc tam giác $ABD$ cho $180-2t+180-t+${atB}=180$, suy ra $t=${x}$. Vậy $\\widehat{BAC}=${tip}^\\circ$.`,
        [x, 180 - x, 2 * x]);
    }
    return numeric('Tính góc giữa hai đường phân giác ở đáy tam giác cân',
      `Tam giác $ABC$ cân tại $A$ và có góc $BAC$ bằng $${tip}^\\circ$. Hai tia phân giác trong của các góc tại $B$ và $C$ gặp nhau ở $I$. Tính $\\widehat{BIC}$ theo độ.`,
      180 - x,
      `Hai góc ở đáy đều bằng $(180^\\circ-${tip}^\\circ):2=${x}^\\circ$. Trong tam giác $BIC$, tổng hai góc tại $B$ và $C$ bằng một nửa tổng hai góc đáy, tức $${x}^\\circ$. Vì vậy $\\widehat{BIC}=180^\\circ-${x}^\\circ=${180 - x}^\\circ$.`,
      [x, tip, 2 * x]);
  }

  function eventCards(r, combined = false) {
    const a = int(r, 2, 5), b = a + 1, n = int(r, 2 * a * b + 1, 2 * a * b + 13);
    const u = Math.floor(n / a), v = Math.floor(n / b), both = Math.floor(n / (a * b));
    const answer = combined ? u + v - 2 * both : u - both;
    return numeric(combined ? 'Mô tả biến cố có đúng một trong hai tính chất' : 'Mô tả biến cố qua các kết quả làm nó xảy ra',
      `Rút một thẻ từ các thẻ đánh số từ $1$ đến $${n}$. Xét biến cố “số trên thẻ ${combined ? 'chia hết cho đúng một trong hai số $' + a + '$ và $' + b + '$' : 'chia hết cho $' + a + '$ và không chia hết cho $' + b + '$'}”. Có bao nhiêu kết quả rút thẻ làm biến cố xảy ra?`,
      answer,
      `Có $${u}$ bội của $${a}$ và $${v}$ bội của $${b}$. Vì $${a}$ và $${b}$ nguyên tố cùng nhau, chia hết cho cả hai tương đương với chia hết cho $${a * b}$, có $${both}$ trường hợp.` +
      (combined ? ` Bỏ $${both}$ trường hợp khỏi mỗi danh sách, được $${u}+${v}-2\\cdot${both}=${answer}$ kết quả.` :
        ` Từ danh sách các bội của $${a}$, bỏ $${both}$ trường hợp cũng chia hết cho $${b}$, được $${answer}$ kết quả.`),
      [u, v, u + v]);
  }

  function angleOrder(r, combined = false) {
    const a = int(r, 3, 10), b = a + int(r, 2, 7);
    if (combined) {
      return numeric('Dùng thứ tự cạnh để giới hạn các giá trị nguyên của góc',
        `Một tam giác $ABC$ có $AB\\lt AC\\lt BC$ và $\\widehat A=\\widehat B+${b}^\\circ$. Có bao nhiêu giá trị nguyên theo độ của $\\widehat B$ có thể xảy ra?`,
        Math.ceil((180 - b) / 2) - 1 - Math.floor((180 - b) / 3),
        `Từ thứ tự các cạnh đối diện, $\\widehat C<\\widehat B<\\widehat A$. Gọi số đo $\\widehat B$ là $x$ độ, thì $\\widehat C=(180-2x-${b})^\\circ$. Điều kiện $0<180-2x-${b}<x$ tương đương $${f(180 - b, 3)}<x<${f(180 - b, 2)}$. Các số nguyên từ $${Math.floor((180 - b) / 3) + 1}$ đến $${Math.ceil((180 - b) / 2) - 1}$ đều cho ba góc dương có tổng $180^\\circ$ và đúng thứ tự, nên có $${Math.ceil((180 - b) / 2) - 1 - Math.floor((180 - b) / 3)}$ giá trị.`);
    }
    const small = 60 - a - b, middle = 60 + a, large = 60 + b;
    return numeric('Ghép số đo các góc với thứ tự của các cạnh đối diện',
      `Một tam giác $ABC$ có $AB\\lt AC\\lt BC$. Ba góc của tam giác đo được $${large}^\\circ$, $${small}^\\circ$, $${middle}^\\circ$ theo thứ tự bất kỳ. Góc đối diện cạnh $BC$ hơn góc đối diện cạnh $AC$ bao nhiêu độ?`,
      b - a,
      `Cạnh $BC$ dài nhất nên góc đối diện là góc lớn nhất $${large}^\\circ$. Cạnh $AC$ dài hơn $AB$ và ngắn hơn $BC$, nên góc đối diện đo $${middle}^\\circ$. Hiệu bằng $${large}-${middle}=${b - a}$ độ.`,
      [large - small, middle - small, a]);
  }

  function monomialDegrees(r, reverse = false) {
    const m = int(r, 2, 8), n = int(r, 2, 7), a = int(r, 2, 8), b = int(r, 2, 9);
    if (reverse) {
      return numeric('Khôi phục hai số mũ từ tích của hai đơn thức',
        `Hai đơn thức $${a}x^m y^{2n}$ và $${b}x^n y^m$ có tích là $${a * b}x^{${m + n}}y^{${m + 2 * n}}$. Tính $mn$.`,
        m * n,
        `Khi nhân đơn thức, cộng số mũ của từng biến. Với $x$ có $m+n=${m + n}$, còn $y$ cho $m+2n=${m + 2 * n}$. Lấy hiệu hai đẳng thức, được $n=${n}$. Do đó $m=${m}$ và $mn=${m * n}$.`,
        [m + n, m + 2 * n, 2 * m * n]);
    }
    return numeric('Thu gọn tích rồi so sánh số mũ của hai biến',
      `Thu gọn đơn thức $M=${a}x^{${m}}y^{${2 * n}}\\cdot(${b}x^{${n}}y^{${m}})$. Số mũ của $y$ lớn hơn số mũ của $x$ bao nhiêu?`,
      n,
      `Nhân các hệ số và cộng số mũ của mỗi biến, được $M=${a * b}x^{${m + n}}y^{${m + 2 * n}}$. Hiệu số mũ là $${m + 2 * n}-${m + n}=${n}$.`,
      [m + n, m + 2 * n, m + 3 * n]);
  }

  function parallelogramPerimeters(r, inverse = false) {
    const measurements = [[4, 7, 7, 9], [5, 10, 9, 13], [6, 13, 11, 17], [7, 11, 12, 14], [8, 9, 11, 13], [9, 13, 10, 20]];
    const k = int(r, 1, 5);
    const [p, q, a, b] = pick(r, measurements).map((n) => n * k);
    const board = 'Trong hình bình hành $ABCD$, hai đường chéo cắt nhau tại $O$.';
    if (inverse) {
      return numeric('Tìm tổng độ dài hai đường chéo từ các chu vi',
        board + ` Chu vi hai tam giác $AOB$ và $BOC$ lần lượt là $${a + p + q}$ cm và $${b + p + q}$ cm. Chu vi hình bình hành là $${2 * (a + b)}$ cm. Tính $AC+BD$ theo xentimét.`,
        2 * (p + q),
        `Các đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường, nên $OA=OC$. Tổng hai chu vi tam giác là $AB+BC+2OA+2OB=AB+BC+AC+BD$. Mặt khác $AB+BC$ bằng nửa chu vi hình bình hành, tức $${a + b}$ cm. Vậy $AC+BD=${a + p + q}+${b + p + q}-${a + b}=${2 * (p + q)}$ cm.`,
        [p + q, a + b, a + b + 2 * (p + q)]);
    }
    return numeric('Tìm cạnh hình bình hành từ chu vi tam giác và hai đường chéo',
      board + ` Biết $AC=${2 * p}$ cm, $BD=${2 * q}$ cm và tam giác $AOB$ có chu vi $${a + p + q}$ cm. Tính $AB$ theo xentimét.`,
      a,
      `Vì các đường chéo cắt nhau tại trung điểm mỗi đường, $OA=${p}$ cm và $OB=${q}$ cm. Từ chu vi tam giác $AOB$, suy ra $AB=${a + p + q}-${p}-${q}=${a}$ cm.`,
      [p, q, a + p]);
  }

  function rectangleArea(r, inverse = false) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = 2 * int(r, 1, 7);
    if (inverse) {
      return numeric('Tính diện tích hình chữ nhật từ chu vi và tâm',
        `Hai đường chéo hình chữ nhật $ABCD$ cắt nhau tại $O$. Biết chu vi hình chữ nhật là $${2 * (a + b) * k}$ cm và $AO=${c * k / 2}$ cm. Tính diện tích theo cm².`,
        a * b * k * k,
        `Tính chất đường chéo cho $AC=2AO=${c * k}$ cm. Đặt $AB=x$, $BC=y$. Khi đó $x+y=${(a + b) * k}$ từ chu vi và $x^2+y^2=(AC)^2=${(c * k) ** 2}$ theo Pythagore. Vậy $2xy=(x+y)^2-(x^2+y^2)=${2 * a * b * k * k}$. Diện tích là $xy=${a * b * k * k}$ cm².`,
        [2 * a * b * k * k, (c * k) ** 2, (a * k) ** 2]);
    }
    return numeric('Tìm cạnh còn lại của hình chữ nhật từ tâm và một cạnh',
      `Hai đường chéo hình chữ nhật $ABCD$ cắt nhau tại $O$. Biết $BO=${c * k / 2}$ cm và $AB=${a * k}$ cm. Tính $BC$ theo xentimét.`,
      b * k,
      `Vì đường chéo $BD$ dài gấp đôi $BO$ và $AC=BD$, nên $AC=${c * k}$ cm. Áp dụng Pythagore trong tam giác vuông $ABC$, ta có $(BC)^2=(AC)^2-(AB)^2=${(b * k) ** 2}$, nên $BC=${b * k}$ cm.`,
      [a * k, c * k, (c - a) * k]);
  }

  function rhombusDiagonals(r, inverse = false) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 1, 7);
    if (inverse) {
      return numeric('Tìm diện tích hình thoi từ chu vi và tỉ số đường chéo',
        `Một hình thoi có chu vi $${4 * c * k}$ cm. Hai đường chéo có tỉ số $${a}:${b}$. Tính diện tích hình thoi theo cm².`,
        2 * a * b * k * k,
        `Cạnh hình thoi dài $${c * k}$ cm. Hai đường chéo vuông góc và cắt nhau ở trung điểm mỗi đường, nên nửa hai đường chéo $${a}t$ và $${b}t$ là hai cạnh góc vuông của tam giác có cạnh huyền $${c * k}$. Định lí Pythagore cho $${c * c}t^2=${(c * k) ** 2}$, suy ra $t=${k}$ vì $t>0$. Tích hai đường chéo chia $2$ cho diện tích $${2 * a * b * k * k}$ cm².`,
        [a * b * k * k, 4 * a * b * k * k, (c * k) ** 2]);
    }
    return numeric('Tìm đường chéo thứ hai của hình thoi',
      `Một hình thoi có chu vi $${4 * c * k}$ cm. Đường chéo thứ nhất dài $${2 * a * k}$ cm. Tính độ dài đường chéo thứ hai theo xentimét.`,
      2 * b * k,
      `Cạnh hình thoi dài $${c * k}$ cm. Hai nửa đường chéo và một cạnh tạo thành tam giác vuông, trong đó một cạnh góc vuông dài $${a * k}$ cm. Theo Pythagore, cạnh góc vuông kia dài $\\sqrt{${(c * k) ** 2}-${(a * k) ** 2}}=${b * k}$ cm. Đường chéo thứ hai dài $${2 * b * k}$ cm.`,
      [b * k, c * k, (a + b) * k]);
  }

  function radicalDomain(r, inverse = false) {
    const a = int(r, 2, 8), b = a + int(r, 4, 9), u = a - int(r, 1, 5), v = b + int(r, 1, 5);
    const count = a - u + v - b;
    if (inverse) {
      return numeric('Đếm giá trị nguyên khi căn và mẫu cùng hạn chế tập xác định',
        `Có bao nhiêu số nguyên $x$ thuộc đoạn $[${u};${v}]$ sao cho cả hai biểu thức $\\sqrt{(x-${a})(x-${b})}$ và $\\dfrac{1}{x-${a}}$ cùng xác định?`,
        count + 1,
        `Tích $(x-${a})(x-${b})$ không âm khi cả hai thừa số cùng không dương hoặc cùng không âm. Do đó $x\\le${a}$ hoặc $x\\ge${b}$. Mẫu số khác $0$ loại $x=${a}$. Trên đoạn đã cho, các số nguyên phù hợp nằm trong $[${u};${a})$ và $[${b};${v}]$. Có $${a - u}$ số ở khoảng đầu và $${v - b + 1}$ số ở khoảng sau, tổng cộng $${count + 1}$ số.`,
        [count, count + 2, v - u + 1]);
    }
    return numeric('Tìm khoảng các giá trị nguyên để hai căn thức cùng xác định',
      `Có bao nhiêu số nguyên $x$ để $\\sqrt{x-${a}}$ và $\\sqrt{${b}-x}$ cùng xác định, đồng thời căn thứ nhất khác $0$?`,
      b - a,
      `Căn thứ nhất xác định và khác $0$ khi $x-${a}>0$, tức $x>${a}$. Căn thứ hai xác định khi $${b}-x\\ge0$, tức $x\\le${b}$. Có $${b}-${a}=${b - a}$ số nguyên trong khoảng $(${a};${b}]$.`,
      [b - a - 1, b - a + 1, b + a]);
  }

  function cubeRootBalance(r, inverse = false) {
    const a = int(r, 3, 9), b = int(r, 2, a - 1), c = int(r, 2, 7);
    const p = pick(r, [2, 3, 5, 7]);
    if (inverse) {
      const answer = (a - b) ** 3 * p;
      return numeric('Khôi phục số dưới căn bậc ba sau khi rút gọn hiệu',
        `Tìm $x$ biết $\\sqrt[3]{x}+\\sqrt[3]{${b ** 3 * p}}=\\sqrt[3]{${a ** 3 * p}}$.`,
        answer,
        `Ta có $\\sqrt[3]{${b ** 3 * p}}=${b}\\sqrt[3]{${p}}$ và $\\sqrt[3]{${a ** 3 * p}}=${a}\\sqrt[3]{${p}}$. Chuyển vế được $\\sqrt[3]{x}=${a - b}\\sqrt[3]{${p}}$. Lập phương hai vế, thu được $x=${(a - b) ** 3}\\cdot${p}=${answer}$.`,
        [a ** 3 * p - b ** 3 * p, (a - b) ** 3, (a + b) ** 3 * p]);
    }
    return numeric('Tính tổng các căn bậc ba, trong đó có số âm',
      `Tính $\\sqrt[3]{${a ** 3}}+\\sqrt[3]{-${b ** 3}}-\\sqrt[3]{-${c ** 3}}$.`,
      a - b + c,
      `Ba căn bậc ba lần lượt bằng $${a}$, $-${b}$ và $-${c}$. Do đó tổng có dấu đã cho bằng $${a}-${b}+${c}=${a - b + c}$.`,
      [a + b + c, a - b - c, a + b - c]);
  }

  function sampleSpace(r, constrained = false) {
    const n = int(r, 8, 24), s = int(r, 5, n - 2);
    if (constrained) {
      return numeric('Đếm các cặp kết quả có tổng nhỏ bằng cách xếp theo thẻ thứ nhất',
        `Một hộp có các thẻ đánh số $1$ đến $${n}$. Rút lần lượt hai thẻ mà không trả lại. Mỗi kết quả được ghi thành cặp có thứ tự $(a;b)$. Có bao nhiêu kết quả có $a+b\\le${s}$?`,
        s * (s - 1) / 2 - Math.floor(s / 2),
        `Tạm cho phép một số được ghi hai lần. Khi $a=1,2,\\ldots,${s - 1}$, số cách chọn $b$ lần lượt là $${s - 1},${s - 2},\\ldots,1$. Có $${s * (s - 1) / 2}$ cặp trong phép đếm này. Các cặp $a=b$ có $2a\\le${s}$, gồm $${Math.floor(s / 2)}$ cặp và phải bỏ đi vì không hoàn lại thẻ. Còn $${s * (s - 1) / 2 - Math.floor(s / 2)}$ kết quả.`,
        [s * (s - 1) / 2, (s * (s - 1) / 2 - Math.floor(s / 2)) / 2, n * (n - 1)]);
    }
    return numeric('Đếm không gian mẫu của hai lần rút không hoàn lại',
      `Một hộp có $${n}$ thẻ phân biệt. Rút lần lượt hai thẻ, không trả thẻ đầu lại hộp. Thứ tự rút được ghi lại. Không gian mẫu có bao nhiêu kết quả?`,
      n * (n - 1),
      `Thẻ đầu có $${n}$ cách chọn. Với mỗi thẻ đầu, còn $${n - 1}$ cách chọn thẻ thứ hai. Mỗi cặp có thứ tự là một kết quả riêng, nên không gian mẫu có $${n}\\cdot${n - 1}=${n * (n - 1)}$ kết quả.`,
      [n * n, n * (n - 1) / 2, 2 * n]);
  }

  function comparingBars(r, inverse = false) {
    const a = int(r, 8, 19), b = a + int(r, 2, 8), c = int(r, 8, 19), d = c + int(r, 2, 8);
    const x = int(r, 3, 9), y = x + int(r, 2, 7);
    if (inverse) {
      const lead = b + d + y - a - c - x;
      return numeric('Khôi phục giá trị một cột từ tổng chênh lệch giữa hai nhóm',
        `Một biểu đồ cột kép ghi số quyển sách hai lớp 6A và 6B đọc trong ba tuần. Tuần 1 hai lớp lần lượt đọc $${a}$ và $${b}$ quyển, tuần 2 lần lượt đọc $${c}$ và $${d}$ quyển. Tuần 3 lớp 6A đọc $${x}$ quyển. Cả ba tuần lớp 6B đọc nhiều hơn lớp 6A đúng $${lead}$ quyển. Cột lớp 6B của tuần 3 biểu thị bao nhiêu quyển?`,
        y,
        `Hai tuần đầu lớp 6B đọc nhiều hơn $${b - a}$ và $${d - c}$ quyển. Phần chênh lệch ở tuần 3 là $${lead}-${b - a}-${d - c}=${y - x}$ quyển. Tuần 3 lớp 6A đọc $${x}$ quyển, nên lớp 6B đọc $${x}+${y - x}=${y}$ quyển.`,
        [y - x, lead, lead + x]);
    }
    return numeric('So sánh tổng số qua hai cặp cột',
      `Một biểu đồ cột kép ghi số quyển sách hai lớp 6A và 6B đọc trong hai tuần. Tuần 1 hai lớp lần lượt đọc $${a}$ và $${b}$ quyển, tuần 2 lần lượt đọc $${d}$ và $${c}$ quyển. Tổng số sách đã đọc của hai lớp chênh nhau bao nhiêu quyển?`,
      Math.abs(a + d - b - c),
      `Hai cột của lớp 6A cho tổng $${a}+${d}=${a + d}$ quyển. Hai cột của lớp 6B cho tổng $${b}+${c}=${b + c}$ quyển. Hiệu tuyệt đối giữa hai tổng là $${Math.abs(a + d - b - c)}$ quyển.`,
      [b - a, d - c, b - a + d - c]);
  }

  return {
    'g6/intro-to-sets': { VD: overlappingSets, VDC: (r) => overlappingSets(r, true) },
    'g6/powers-natural-exponents': { VD: naturalPowers, VDC: (r) => naturalPowers(r, true) },
    'g6/line-symmetry': { VD: symmetricDots, VDC: (r) => symmetricDots(r, true) },
    'g6/g6-bar-charts': { VD: comparingBars, VDC: (r) => comparingBars(r, true) },
    'g6/highest-common-factor': { VD: packageGcd, VDC: (r) => packageGcd(r, true) },
    'g7/isosceles-perpendicular-bisector': { VD: isoscelesChain, VDC: (r) => isoscelesChain(r, true) },
    'g7/intro-to-events': { VD: eventCards, VDC: (r) => eventCards(r, true) },
    'g7/angles-and-opposite-sides': { VD: angleOrder, VDC: (r) => angleOrder(r, true) },
    'g8/monomials': { VD: monomialDegrees, VDC: (r) => monomialDegrees(r, true) },
    'g8/parallelograms': { VD: parallelogramPerimeters, VDC: (r) => parallelogramPerimeters(r, true) },
    'g8/rectangles': { VD: rectangleArea, VDC: (r) => rectangleArea(r, true) },
    'g8/rhombuses-and-squares': { VD: rhombusDiagonals, VDC: (r) => rhombusDiagonals(r, true) },
    'g9/square-roots-radicals': { VD: radicalDomain, VDC: (r) => radicalDomain(r, true) },
    'g9/cube-roots': { VD: cubeRootBalance, VDC: (r) => cubeRootBalance(r, true) },
    'g9/random-experiments-sample-space': { VD: sampleSpace, VDC: (r) => sampleSpace(r, true) }
  };
};
