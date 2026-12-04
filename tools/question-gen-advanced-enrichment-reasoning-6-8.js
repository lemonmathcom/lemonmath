'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function integerPositions(r, hard = false) {
    const depth = int(r, 5, 11), rise = int(r, 2, 9), end = int(r, 1, 6);
    if (hard) {
      const target = int(r, 1, 4), extra = int(r, 1, 6);
      const first = target - extra - end, last = Math.min(rise, target + depth);
      return numeric('Đếm cặp vị trí trên hai trục số khi biết tổng tọa độ',
        `Chọn hai số nguyên $x,y$ có thứ tự, trong đó $-${depth}\\le x\\le ${rise}$, $-${depth}\\le y\\le ${end+extra}$ và $x+y=${target}$. Có bao nhiêu cặp $(x;y)$ thỏa mãn?`,
        last - Math.max(-depth, first) + 1,
        `Từ $y=${target}-x$, hai đầu mút của đoạn chứa $y$ cho $${first}\\le x\\le ${target+depth}$. Lấy phần chung với đoạn của $x$, ta có $${Math.max(-depth,first)}\\le x\\le ${last}$. Mỗi số nguyên $x$ trong đoạn cho đúng một số $y$, nên có $${last-Math.max(-depth,first)+1}$ cặp.`,
        [last-first, last+depth+1, end+extra+depth+1]);
    }
    return numeric('Tìm độ thay đổi độ cao qua hai chặng đi ngược hướng',
      `Trên bản đồ độ cao, mực nước biển ứng với $0$ m. Một thang vận chuyển xuất phát ở cao độ $-${depth}$ m, đi lên đến cao độ $${rise}$ m rồi đi xuống đúng $${end}$ m. Cao độ cuối cùng lớn hơn cao độ ban đầu bao nhiêu mét?`,
      rise - end + depth,
      `Cao độ cuối cùng là $${rise}-${end}=${rise-end}$ m. Lấy cao độ cuối trừ cao độ đầu được $${rise-end}-(-${depth})=${rise-end+depth}$ m.`,
      [rise + depth, rise - end, depth + rise + end]);
  }

  function isPrime(n) {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) return false;
    }
    return true;
  }

  function primeStructure(r, hard = false) {
    if (hard) {
      const lo = int(r, 14, 34), hi = int(r, 55, 105);
      const hits = [];
      for (let n = lo; n <= hi; n++) {
        for (let p = 2; p * p * 2 <= n; p++) {
          if (n % (p*p) !== 0) continue;
          const q = n / (p*p);
          if (p !== q && isPrime(p) && isPrime(q)) hits.push(n);
        }
      }
      return numeric('Đếm các số có sáu ước và đúng hai thừa số nguyên tố phân biệt',
        `Có bao nhiêu số nguyên từ $${lo}$ đến $${hi}$, kể cả hai đầu mút, có đúng hai thừa số nguyên tố phân biệt và đúng sáu ước dương?`,
        hits.length,
        `Gọi hai thừa số nguyên tố là $p,q$. Phải có một thừa số mang số mũ $2$ và thừa số kia mang số mũ $1$, vì khi đó có $3\\cdot2=6$ ước. Nếu cả hai số mũ bằng $1$ thì có $4$ ước; nếu ít nhất một số mũ là $3$ hoặc cả hai số mũ từ $2$ trở lên thì có ít nhất $8$ ước. Liệt kê các số dạng $p^2q$ với $p\\ne q$ trong đoạn đã cho được $${hits.join(',\\ ')}$, tổng cộng $${hits.length}$ số.`,
        [hits.length + 1, hits.length - 1, Math.floor((hi-lo)/2)]);
    }
    const start = int(r, 21, 67), width = int(r, 6, 10);
    const values = Array.from({length:width}, (_, i) => start+i).filter(isPrime);
    const answer = values.reduce((total, value) => total+value, 0);
    return numeric('Sàng các bội nhỏ để tính tổng số nguyên tố trên một dãy ngắn',
      `Tính tổng các số nguyên tố từ $${start}$ đến $${start+width-1}$, kể cả hai đầu mút.`,
      answer,
      `Các số trong dãy nhỏ hơn $81$ nên nếu một số là hợp số thì có một ước nguyên tố không quá $7$. Loại các bội của $2,3,5,7$, còn ${values.length ? 'các số nguyên tố $' + values.join(',\\ ') + '$' : 'không còn số nào'}. Tổng cần tìm là $${answer}$.`,
      [answer + start, answer + width, answer - 1]);
  }

  function panels(r) {
    const u = int(r, 3, 13), x = int(r, 2, 7), y = x + 1, z = int(r, 2, 9);
    const total = x*y + y*z + z*x;
    return numeric('Tìm cỡ viên lớn nhất rồi đếm số viên để lát ba tấm',
      `Ba tấm hình chữ nhật có kích thước lần lượt là $${x*u}\\times ${y*u}$, $${y*u}\\times ${z*u}$ và $${z*u}\\times ${x*u}$ cm. Lát kín từng tấm bằng gạch vuông giống nhau, cạnh là số nguyên cm, không cắt gạch. Nếu chọn cạnh viên gạch lớn nhất, cần tổng cộng bao nhiêu viên?`,
      total,
      `Cạnh viên gạch phải là ước chung của $${x*u}, ${y*u}, ${z*u}$. Vì hai số đầu chênh nhau $${u}$ và cả ba đều chia hết cho $${u}$, ước chung lớn nhất bằng $${u}$. Các tấm cần lần lượt $${x}\\cdot ${y}$, $${y}\\cdot ${z}$, $${z}\\cdot ${x}$ viên. Cộng lại được $${total}$ viên.`,
      [total * 2, x*y, x+y+z]);
  }

  function sparePackets(r) {
    const scale = int(r, 1, 5), a = pick(r, [2,4,8]), b = pick(r, [3,9]), c = pick(r, [5,7,11]);
    const remainder = int(r, 1, Math.min(a,b,c)*scale-1), lcm = a*b*c*scale;
    const cycle = int(r, 2, 5), lo = cycle*lcm-lcm/2, hi = cycle*lcm+lcm/2;
    return numeric('Khôi phục số đồ vật từ cùng số dư ở ba cách đóng gói',
      `Một kho có số huy hiệu nằm trong khoảng từ $${lo}$ đến $${hi}$. Đóng theo gói $${a*scale}$, $${b*scale}$ hay $${c*scale}$ chiếc thì luôn dư $${remainder}$ chiếc. Kho có bao nhiêu huy hiệu?`,
      cycle*lcm+remainder,
      `Bớt $${remainder}$ chiếc thì số còn lại là bội chung của $${a*scale},${b*scale},${c*scale}$. Sau khi tách thừa số chung $${scale}$, ba số $${a},${b},${c}$ đôi một nguyên tố cùng nhau, nên bội chung nhỏ nhất là $${lcm}$. Bội duy nhất trong đoạn từ $${lo-remainder}$ đến $${hi-remainder}$ là $${cycle*lcm}$. Thêm lại $${remainder}$ chiếc được $${cycle*lcm+remainder}$.`,
      [cycle*lcm, cycle*lcm-remainder, (cycle-1)*lcm+remainder]);
  }

  function transversal(r, hard = false) {
    const angle = int(r, 25, 68), d = int(r, 2, 15);
    if (hard) {
      return numeric('Truyền số đo góc qua hai đường song song rồi áp dụng dấu hiệu đảo',
        `Ba đường thẳng $a,b,c$ phân biệt cắt cùng một đường thẳng $t$, trong đó $a\\parallel b$. Một góc tại giao điểm của $a$ và $t$ bằng $${angle}^\\circ$. Góc đối đỉnh với nó tại giao điểm ấy đồng vị với góc $(2x+${d})^\\circ$ tại giao điểm của $c$ và $t$. Tính $x$ để $b\\parallel c$.`,
        (angle-d)/2,
        `Do $a\\parallel b$, điều kiện $b\\parallel c$ tương đương với $a\\parallel c$. Góc đối đỉnh đã nêu bằng $${angle}^\\circ$. Dùng dấu hiệu hai góc đồng vị bằng nhau, cần $2x+${d}=${angle}$, suy ra $x=${(angle-d)/2}$.`,
        [(180-angle-d)/2, angle-d, (angle+d)/2]);
    }
    return numeric('Dùng góc đồng vị để lập điều kiện song song khi một góc là góc kề bù',
      `Đường thẳng $t$ cắt các đường thẳng $a,b$. Một góc tại giao điểm của $a$ và $t$ bằng $${angle}^\\circ$. Góc kề bù với nó đồng vị với góc $(x+${d})^\\circ$ tại giao điểm của $b$ và $t$. Tính $x$ để $a\\parallel b$.`,
      180-angle-d,
      `Góc kề bù với góc $${angle}^\\circ$ bằng $${180-angle}^\\circ$. Hai đường thẳng song song đúng khi hai góc đồng vị đã nêu bằng nhau, tức $x+${d}=${180-angle}$. Vậy $x=${180-angle-d}$.`,
      [angle-d, 180-angle, 180-angle+d]);
  }

  function decimalCycle(r, hard = false) {
    if (hard) {
      const a = int(r, 1, 7), b = int(r, a+1, 9), block = 10*a+b;
      const numerator = b-a, denominator = 990;
      const { n, d } = Q(numerator,denominator);
      return numeric('Tính hiệu của hai số có phần đầu giống nhau nhưng chu kỳ khác nhau',
        `Cho $u=0{,}${a}\\overline{${b}}$ và $v=0{,}\\overline{${block}}$, trong đó gạch ngang chỉ phần lặp lại. Viết $u-v$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Với $u$, lấy $100u-10u$ để khử đuôi lặp, được $90u=${block}-${a}$. Tương tự, $100v-v=${block}$ nên $v=${f(block,99)}$. Quy đồng $u-v=${f(block-a,90)}-${f(block,99)}=${f(numerator,denominator)}=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
        [n, d, denominator+numerator+1]);
    }
    const whole = int(r, 1, 16), n = int(r, 1, 10), block = 9*n;
    return numeric('Tìm chu kỳ hai chữ số bằng phép chia theo số dư',
      `Viết $${f(11*whole+n,11)}$ ở dạng thập phân. Hai chữ số trong chu kỳ theo thứ tự tạo thành số nào? Nếu chu kỳ bắt đầu bằng $0$, hãy bỏ chữ số $0$ khi nhập đáp án.`,
      block,
      `Phép chia phần nguyên để lại số dư $${n}$. Nhân số dư với $100$, ta có $100\\cdot ${n}=11\\cdot ${block}+${n}$. Sau hai chữ số, số dư lặp lại. Vì $${n}/11=${block}/99$, khối lặp gồm hai chữ số là $${String(block).padStart(2,'0')}$.`,
      [n, 99-block, block+1]);
  }

  function splitTriangle(r) {
    const c = int(r, 27, 43), b = int(r, 20, 48), gap = 180 - b - 3*c;
    return numeric('Dùng góc ngoài và tổng góc để giải quan hệ giữa hai phần của một góc',
      `Trong tam giác $ABC$, lấy $D$ trên cạnh $BC$. Biết $\\widehat{ABC}=${b}^\\circ$, $\\widehat{ADB}=2\\widehat{ACB}$ và $\\widehat{BAD}$ lớn hơn $\\widehat{DAC}$ đúng $${gap}^\\circ$. Tính số đo góc $ACB$ theo độ.`,
      c,
      `Vì $\\widehat{ADB}$ là góc ngoài của tam giác $ADC$, $\\widehat{ADB}=\\widehat{DAC}+\\widehat{ACB}$. Theo giả thiết, $\\widehat{DAC}=\\widehat{ACB}$. Gọi số đo góc $ACB$ là $x$, góc $BAC$ bằng $(2x+${gap})^\\circ$. Do đó $${b}+3x+${gap}=180$, suy ra $x=${c}$.`,
      [2*c, c+gap, 180-b-c]);
  }

  function medianAreas(r) {
    const unit = int(r, 3, 39);
    return numeric('Chuyển tỉ số trên đường trung tuyến thành tỉ số diện tích',
      `Trong tam giác $ABC$, $M$ là trung điểm của $BC$ và $G$ là trọng tâm. Tứ giác $ABGC$ có diện tích $${4*unit}$ cm². Tính diện tích tam giác $BGC$ theo cm².`,
      2*unit,
      `Hai tam giác $ABG$ và $BGM$ có chung chiều cao từ $B$ tới đường thẳng $AM$. Vì $AG:GM=2:1$, diện tích $ABG$ gấp đôi diện tích $BGM$. Tương tự, diện tích $ACG$ gấp đôi diện tích $CGM$. Cộng hai đẳng thức, diện tích tứ giác $ABGC$ bằng hai lần diện tích $BGC$, nên $BGC$ có diện tích $${2*unit}$ cm².`,
      [unit, 3*unit, 6*unit]);
  }

  function surveyQuota(r, hard = false) {
    const u = int(r, 12, 22), k = int(r, 5, 9), gap = int(r, 1, 4);
    const first = k-gap, third = 3*k-int(r, 1, 6);
    if (hard) {
      return numeric('Bổ sung phản hồi ít nhất để ba nhóm có cùng tỉ lệ tham gia',
        `Ba tổ có lần lượt $${u}$, $${2*u}$ và $${3*u}$ học sinh. Mỗi em nộp tối đa một phiếu. Ba tổ đã nộp lần lượt $${first}$, $${2*k}$ và $${third}$ phiếu. Giữ toàn bộ phiếu đã nộp, cần thêm ít nhất bao nhiêu phiếu để tỉ lệ nộp phiếu ở ba tổ bằng nhau?`,
        k-first + 3*k-third,
        `Tổ thứ hai đã có tỉ lệ $${f(2*k,2*u)}=${f(k,u)}$, cao nhất trong ba tổ. Có thể đạt chính tỉ lệ này bằng cách nâng tổ thứ nhất lên $${k}$ phiếu và tổ thứ ba lên $${3*k}$ phiếu, đều là số nguyên. Tổng cần thêm là $${k-first}+${3*k-third}=${k-first+3*k-third}$ phiếu.`,
        [k-first, 3*k-third, k+3*k]);
    }
    const sample = 2*k+first;
    return numeric('Kiểm tra một mẫu có lấy đúng tỉ lệ ở nhóm nhỏ hơn',
      `Hai lớp có $${u}$ và $${2*u}$ học sinh. Một mẫu đang có $${sample}$ người, trong đó $${2*k}$ người thuộc lớp thứ hai. Giữ nguyên số người đã chọn ở lớp thứ hai. Cần thêm bao nhiêu người từ lớp thứ nhất để hai lớp có cùng tỉ lệ lấy mẫu?`,
      gap,
      `Lớp thứ nhất có $${sample}-${2*k}=${first}$ người trong mẫu. Lớp này có sĩ số bằng một nửa lớp thứ hai nên mẫu cần $${2*k}:2=${k}$ người. Phải thêm $${k}-${first}=${gap}$ người.`,
      [first,k,2*k-first]);
  }

  function expandSquares(r, hard = false) {
    const a = int(r, 2, 9), b = int(r, 2, 14), x = int(r, 11, 24);
    if (hard) {
      const sum = 2*(a*a+b*b);
      return numeric('Khử biến bằng hằng đẳng thức rồi tìm tham số nguyên dương',
        `Biết $b$ là số nguyên dương và $(x+${a})^2+(x-${a})^2-2(x-b)(x+b)=${sum}$ đúng với mọi $x$. Tìm $b$.`,
        b,
        `Khai triển hai bình phương được $2x^2+${2*a*a}$. Theo hiệu hai bình phương, $(x-b)(x+b)=x^2-b^2$. Cả vế trái thu gọn thành $${2*a*a}+2b^2$. Do đó $b^2=${b*b}$ và $b=${b}$ vì $b\\gt0$.`,
        [b*b, a, a+b]);
    }
    return numeric('Dùng hai bình phương để tính phần diện tích thay đổi',
      `Hai mảnh bìa vuông cùng có cạnh $${x}$ cm. Thay bằng hai mảnh vuông có cạnh lần lượt dài hơn và ngắn hơn cạnh cũ $${a}$ cm. Tổng diện tích tăng bao nhiêu cm²?`,
      2*a*a,
      `Hiệu diện tích bằng $(${x}+${a})^2+(${x}-${a})^2-2\\cdot ${x}^2$. Hai hạng tử chéo triệt tiêu, còn $2\\cdot ${a}^2=${2*a*a}$ cm².`,
      [a*a, 2*x*a, 4*a*a]);
  }

  function rectangleDistances(r) {
    const x = int(r, 2, 9), y = int(r, 2, 8), u = int(r, 3, 12), v = int(r, 4, 11);
    const ab = x*x+y*y, bb = u*u+y*y, cb = u*u+v*v, db = x*x+v*v;
    return numeric('Dùng định lí Pythagore để nối bốn khoảng cách tới các đỉnh hình chữ nhật',
      `Điểm $P$ nằm trong hình chữ nhật $ABCD$. Biết $PA^2=${ab}$, $PB^2=${bb}$ và $PC^2=${cb}$. Tính $PD^2$.`,
      db,
      `Kẻ qua $P$ hai đường thẳng song song với hai cạnh của hình chữ nhật. Gọi các khoảng cách từ $P$ đến $AD,AB,BC,CD$ là $x,y,u,v$. Theo Pythagore, $PA^2=x^2+y^2$, $PB^2=u^2+y^2$, $PC^2=u^2+v^2$ và $PD^2=x^2+v^2$. Vậy $PD^2=PA^2+PC^2-PB^2=${ab}+${cb}-${bb}=${db}$.`,
      [ab+bb-cb, cb+bb-ab, db+1]);
  }

  function fairPair(r) {
    const neither = int(r, 11, 24), onlyCoin = int(r, 10, 23), onlyDie = int(r, 10, 23), both = int(r, 6, 10);
    const total = neither+onlyCoin+onlyDie+both;
    const reduced = Q(total-4*both,4*total);
    return numeric('Suy tần suất đồng thời từ ba số đếm rồi so với xác suất lí thuyết',
      `Mỗi lượt gieo độc lập một đồng xu cân đối và một xúc xắc cân đối. Trong $${total}$ lượt có $${onlyCoin+both}$ lượt xu ngửa, $${onlyDie+both}$ lượt xúc xắc ra số chẵn và $${neither}$ lượt không có điều nào trong hai điều trên. Lấy xác suất lí thuyết của kết quả “xu ngửa và xúc xắc ra số chẵn” trừ xác suất thực nghiệm tương ứng, được phân số tối giản dương $m/n$. Tính $m+n$.`,
      reduced.n+reduced.d,
      `Có $${total}-${neither}=${total-neither}$ lượt có ít nhất một điều. Số lượt có cả hai điều là $${onlyCoin+both}+${onlyDie+both}-${total-neither}=${both}$. Xác suất thực nghiệm là $${f(both,total)}$. Xác suất lí thuyết là $${f(1,2)}\\cdot ${f(3,6)}=${f(1,4)}$. Trừ hai kết quả được $${f(reduced.n,reduced.d)}$, nên $m+n=${reduced.n+reduced.d}$.`,
      [reduced.d, total, reduced.n+reduced.d+both]);
  }

  return {
    'g6/set-of-integers': { VD: integerPositions, VDC: (r) => integerPositions(r, true) },
    'g6/prime-numbers': { VD: primeStructure, VDC: (r) => primeStructure(r, true) },
    'g6/highest-common-factor': { VDC: panels },
    'g6/lowest-common-multiple': { VDC: sparePackets },
    'g7/identifying-parallel-lines': { VD: transversal, VDC: (r) => transversal(r, true) },
    'g7/recurring-decimals': { VD: decimalCycle, VDC: (r) => decimalCycle(r, true) },
    'g7/triangle-angle-sum': { VDC: splitTriangle },
    'g7/medians-angle-bisectors': { VDC: medianAreas },
    'g8/g8-collecting-classifying-data': { VD: surveyQuota, VDC: (r) => surveyQuota(r, true) },
    'g8/squares-identities': { VD: expandSquares, VDC: (r) => expandSquares(r, true) },
    'g8/pythagoras-theorem': { VDC: rectangleDistances },
    'g8/experimental-theoretical-probability': { VDC: fairPair }
  };
};
