'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function constrainedAssignments(r) {
    const first = int(r, 3, 9), second = int(r, 3, 8), candidates = first + second;
    const cap = int(r, 3, 6);
    return numeric('Đếm các cách phân công theo hai trường hợp loại trừ nhau',
      `Có $${first}$ học sinh lớp A và $${second}$ học sinh lớp B. Chọn một người làm trưởng nhóm, một người khác làm thư kí, sao cho hai người thuộc hai lớp khác nhau. Sau đó chọn một trong $${cap}$ phòng để họp. Có bao nhiêu cách thực hiện đủ ba lựa chọn?`,
      2 * first * second * cap,
      `Nếu trưởng nhóm ở lớp A, có $${first}$ cách chọn trưởng và $${second}$ cách chọn thư kí. Nếu trưởng nhóm ở lớp B, có $${second}$ cách chọn trưởng và $${first}$ cách chọn thư kí. Hai trường hợp tách biệt. Với mỗi cách chọn người có $${cap}$ cách chọn phòng, nên tổng là $2\\cdot${first}\\cdot${second}\\cdot${cap}=${2 * first * second * cap}$.`,
      [first * second * cap, candidates * (candidates - 1) * cap, 2 * first * second]);
  }

  function radicalEquation(r) {
    const a = int(r, 2, 8), b = int(r, 2, 8), k = int(r, 2, 9);
    const h = a + b, n = 2 * h + k, c = h * h - n * a;
    const right = 'x+' + b;
    const left = c < 0 ? n + 'x-' + Math.abs(c) : n + 'x+' + c;
    return numeric('Kiểm tra điều kiện sau khi bình phương phương trình chứa căn',
      `Tìm tổng các nghiệm thực của phương trình $\\sqrt{${left}}=${right}$.`,
      2 * a + k,
      `Vế phải phải không âm, tức $x\\ge-${b}$. Bình phương và chuyển vế cho $(x-${a})(x-${a+k})=0$. Hai nghiệm $${a}$, $${a+k}$ đều lớn hơn $-${b}$. Ở mỗi nghiệm, biểu thức dưới căn bằng bình phương vế phải nên không âm, và do vế phải dương, cả hai đều thỏa phương trình gốc. Tổng bằng $${2*a+k}$.`,
      [a + k, k, 2 * a]);
  }

  function angleFromSum(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25], [20,21,29], [12,35,37], [9,40,41]]);
    const useSum = pick(r, [true,false]), n = useSum ? a + b : b - a;
    return numeric('Tính sin của góc gấp đôi từ tổng hoặc hiệu sin và côsin',
      `Góc $x$ là góc nhọn và $${useSum ? '\\sin x+\\cos x' : '\\cos x-\\sin x'}=${f(n,c)}$. Tính $${c*c}\\sin(2x)$.`,
      2 * a * b,
      `Bình phương đẳng thức đã cho. Vì $\\sin^2x+\\cos^2x=1$ và $2\\sin x\\cos x=\\sin(2x)$, ta được $${useSum ? '1+\\sin(2x)' : '1-\\sin(2x)'}=${f(n*n,c*c)}$. Do đó $${c*c}\\sin(2x)=${useSum ? n*n-c*c : c*c-n*n}=${2*a*b}$.`,
      [a*b, n*n, c*c]);
  }

  function lineAndPlane(r, usingFaces = false) {
    const a = int(r, 2, 9), b = int(r, 2, 8), k = int(r, 2, 7), gap = int(r, 2, 6);
    const short = a * k, long = short + gap * k;
    if (usingFaces) {
      return numeric('Dùng giao tuyến của hai mặt phẳng để tìm chu vi một tam giác',
        `Cho tứ diện $SABC$. Điểm $M$ nằm giữa $S$ và $A$, điểm $N$ nằm giữa $S$ và $B$. Mặt phẳng $(CMN)$ cắt $(ABC)$ theo đường thẳng song song với $AB$. Biết $SM:SA=${a}:${a + gap}$ và chu vi tam giác $SAB$ là $${(a+gap)*(k+b+k+1)}$ cm. Tính chu vi tam giác $SMN$ theo xentimét.`,
        a * (k+b+k+1),
        `Ba mặt phẳng $(CMN)$, $(ABC)$ và $(SAB)$ cắt nhau theo ba đường. Hai giao tuyến nằm trong $(ABC)$ song song, nên giao tuyến còn lại $MN$ cũng song song với $AB$. Hai tam giác $SMN$ và $SAB$ đồng dạng theo tỉ số $${f(a,a+gap)}$. Nhân chu vi lớn với tỉ số, được $${a*(k+b+k+1)}$ cm.`,
        [short, (a+gap)*(k+b+k+1), a*(b+k+1)]);
    }
    return numeric('Tìm độ dài đoạn song song với mặt phẳng từ một thiết diện',
      `Cho tứ diện $SABC$. Trong mặt phẳng $(SAB)$, đường thẳng qua $M$ trên đoạn $SA$ song song với mặt phẳng $(ABC)$ và cắt $SB$ tại $N$. Biết $SA=${long}$ cm, $AM=${gap*k}$ cm và $AB=${(a+gap)*b}$ cm. Tính $MN$ theo xentimét.`,
      a*b,
      `Hai mặt phẳng $(SAB)$ và $(ABC)$ cắt nhau theo $AB$. Vì $MN$ nằm trong $(SAB)$ và không cắt $(ABC)$, nó không cắt $AB$ và phải song song với $AB$. Từ $SM=${long}-${gap*k}=${short}$ cm, định lí Thalès cho $MN=AB\\cdot SM/SA=${(a+gap)*b}\\cdot${f(short,long)}=${a*b}$ cm.`,
      [short, gap*b, (a+gap)*b]);
  }

  function factorLimit(r) {
    const a = int(r, 2, 9), b = a + int(r, 1, 6), p = int(r, 2, 8);
    return numeric('Khôi phục tham số để phân thức có giới hạn hữu hạn',
      `Biết $\\displaystyle\\lim_{x\\to ${a}}\\dfrac{x^2-${b}x+c}{x-${a}}$ tồn tại và hữu hạn. Gọi giới hạn đó là $L$. Tính $L+${p}c$.`,
      2*a-b+p*a*(b-a),
      `Mẫu tiến tới $0$. Để giới hạn hữu hạn, tử tại $x=${a}$ phải bằng $0$, nên $c=${a*(b-a)}$. Khi đó tử bằng $(x-${a})(x-${b-a})$. Với $x\\ne${a}$, phân thức bằng $x-${b-a}$ và có giới hạn $L=${2*a-b}$. Vậy $L+${p}c=${2*a-b+p*a*(b-a)}$.`,
      [2*a-b, p*a*(b-a), b-2*a+p*a*(b-a)]);
  }

  function distancePyramid(r) {
    const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const k = int(r, 2, 9), ad = a * k, at = b * k, td = c * k;
    const factor = int(r, 2, 4), st = td * factor;
    return numeric('Tìm khoảng cách đến mặt phẳng bằng thiết diện vuông góc',
      `Cho hình chóp $S.ABC$ có $SA\\perp(ABC)$. Gọi $D$ là chân đường vuông góc từ $A$ xuống $BC$, với $AD=${ad}$ cm. Điểm $T$ nằm giữa $S$ và $A$, có $AT=${at}$ cm, $SA=${at + st}$ cm. Tính khoảng cách từ $S$ đến mặt phẳng $(TBC)$ theo xentimét.`,
      ad * factor,
      `Vì $BC$ vuông góc với cả $AD$ và $SA$, nó vuông góc với mặt phẳng $(SAD)$. Gọi $H$ là hình chiếu của $S$ lên đường thẳng $TD$ trong mặt phẳng này. Đường $SH$ vuông góc với $TD$ và $BC$, nên vuông góc với $(TBC)$. Trong tam giác vuông $ATD$, Pythagore cho $TD=${td}$ cm. Hai góc $STH$ và $ATD$ có cùng sin vì các đường tạo góc trùng nhau. Do đó $SH:ST=AD:TD$, cho $SH=${st}\\cdot${f(ad,td)}=${ad * factor}$ cm.`,
      [ad, at, st]);
  }

  function scoreAllocation(r, reverse = false) {
    const scale = [0, 10, 25, 50, 100];
    const rules = `Trong một bài thi thử, mỗi câu đúng/sai có $4$ ý. Khi đúng $0,1,2,3,4$ ý trong một câu, số điểm tương ứng tính theo đơn vị một phần trăm điểm là $0,10,25,50,100$.`;
    if (reverse) {
      const total = int(r, 4, 15), extra = int(r, 1, 5), full = Math.floor(total / 4), rest = total % 4;
      const best = full * 100 + scale[rest];
      return numeric('Phân bổ tổng số ý đúng để đạt điểm lớn nhất',
        rules + ` Thí sinh làm $4$ câu đúng/sai và có tổng cộng $${total}$ ý đúng. Ngoài các câu này, thí sinh được thêm $${50*extra}$ đơn vị điểm. Tính tổng điểm lớn nhất, vẫn tính theo đơn vị một phần trăm điểm.`,
        best + 50*extra,
        `Khi số ý đúng trong một câu tăng lần lượt, số đơn vị cộng thêm là $10,15,25,50$, tăng dần. Nếu hai câu chưa đủ $4$ ý đúng, chuyển một ý đúng từ câu có ít ý đúng hơn sang câu có nhiều ý đúng hơn không làm giảm điểm. Tiếp tục cho đến khi có $${full}$ câu đủ $4$ ý và còn $${rest}$ ý ở câu khác. Phần đúng/sai đạt tối đa $${best}$ đơn vị. Cộng phần còn lại, được $${best+50*extra}$ đơn vị.`,
        [best, total*25+50*extra, best+25*extra]);
    }
    const counts = [int(r, 1, 4), int(r, 0, 4), int(r, 0, 4), int(r, 1, 4)];
    const parts = counts.map((n) => scale[n]), addition = 25 * int(r, 4, 10);
    const score = parts.reduce((sum,n) => sum+n, addition);
    return numeric('Tính điểm thi thử khi biết số ý đúng trong từng câu',
      rules + ` Thí sinh làm đúng lần lượt $${counts.join(', ')}$ ý ở bốn câu và được thêm $${addition}$ đơn vị từ phần khác. Tính tổng điểm theo đơn vị một phần trăm điểm.`,
      score,
      `Điểm từ bốn câu lần lượt là $${parts.join(', ')}$ đơn vị. Cộng bốn số này với $${addition}$, được $${score}$ đơn vị.`,
      [score-addition, score+25, score-10]);
  }

  function revisionTime(r, reverse = false) {
    const algebra = int(r, 5, 9), geometry = algebra + int(r, 2, 5);
    const pairs = int(r, 3, 7), checks = int(r, 4, 9);
    const reserved = algebra * (2 * pairs + 1) + geometry * (pairs + 1);
    if (reverse) {
      const extra = int(r, 0, algebra - 1);
      return numeric('Tối ưu số câu đại số khi phải cân đối cả hình học',
        `Một buổi ôn thi vào lớp 10 kéo dài $${reserved + extra + checks}$ phút. Bạn dành riêng $${checks}$ phút cuối để soát bài. Mỗi câu đại số cần $${algebra}$ phút, mỗi câu hình học cần $${geometry}$ phút. Số câu đại số được làm không vượt quá hai lần số câu hình học. Bạn làm được nhiều nhất bao nhiêu câu đại số?`,
        2 * pairs + 1,
        `Sau khi dành thời gian soát bài, còn $${reserved + extra}$ phút. Làm $${2 * pairs + 1}$ câu đại số đòi hỏi ít nhất $${pairs + 1}$ câu hình học, tổng thời gian $${reserved}$ phút, nên làm được. Thêm một câu đại số vẫn cần ít nhất $${pairs + 1}$ câu hình, nhưng tốn $${reserved + algebra}$ phút, vượt quỹ thời gian. Mọi phương án có nhiều câu đại số hơn cũng tốn ít nhất chừng đó. Vậy nhiều nhất là $${2 * pairs + 1}$ câu.`,
        [2 * pairs, 2 * pairs + 2, pairs + 1]);
    }
    const total = reserved + checks + int(r, 3, 10);
    return numeric('Chia thời gian làm bài giữa các chuyên đề và phần soát bài',
      `Một buổi ôn thi vào lớp 10 kéo dài $${total}$ phút. Bạn dự định làm $${2 * pairs + 1}$ câu đại số, mỗi câu $${algebra}$ phút, và $${pairs + 1}$ câu hình học, mỗi câu $${geometry}$ phút. Sau khi làm xong, bạn còn bao nhiêu phút để soát bài?`,
      total - reserved,
      `Thời gian cho đại số là $${(2 * pairs + 1) * algebra}$ phút, cho hình học là $${(pairs + 1) * geometry}$ phút. Tổng thời gian làm bài là $${reserved}$ phút, nên còn $${total}-${reserved}=${total - reserved}$ phút để soát.`,
      [checks, total - reserved + algebra, total - reserved + geometry]);
  }

  function reconstructAntiderivative(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9), h = int(r, 2, 6), k = int(r, 4, 11);
    const constant = 2*a*h*h*h - b*h*h + k;
    return numeric('Dùng hai giá trị đối xứng để khôi phục tham số nguyên hàm',
      `Một nguyên hàm $F(x)$ của $f(x)=6mx^2+${2*b}x$ thỏa $F(-${h})=${k}$ và $F(${h})-F(-${h})=${4*a*h*h*h}$. Tìm $F(0)$.`,
      constant,
      `Ta có $F(x)=2mx^3+${b}x^2+C$. Hiệu tại $${h}$ và $-${h}$ chỉ còn $${4*h*h*h}m$, nên $m=${a}$. Thay $x=-${h}$ vào $F(x)=${2*a}x^3+${b}x^2+C$, ta được $C=${k}+${2*a*h*h*h}-${b*h*h}=${constant}$. Vậy $F(0)=${constant}$.`,
      [k+b*h*h, k+2*a*h*h*h, k-2*a*h*h*h-b*h*h]);
  }

  return {
    'g9/entrance-exam-overview': { VD: revisionTime, VDC: (r) => revisionTime(r, true) },
    'g10/counting-rules': { VDC: constrainedAssignments },
    'g10/equations-reducible-quadratic': { VDC: radicalEquation },
    'g11/trig-formulas': { VDC: angleFromSum },
    'g11/line-plane-parallel': { VDC: lineAndPlane },
    'g11/lines-planes-space': { VDC: (r) => lineAndPlane(r, true) },
    'g11/function-limits': { VDC: factorLimit },
    'g11/distances-space': { VDC: distancePyramid },
    'g12/exam-format-strategy': { VD: scoreAllocation, VDC: (r) => scoreAllocation(r, true) },
    'g12/antiderivatives': { VDC: reconstructAntiderivative }
  };
};
