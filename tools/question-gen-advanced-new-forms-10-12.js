'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function lineIntersectionGeometry(r, reverse = false) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const x = int(r, 2, 9), y = int(r, 2, 8), k = int(r, 2, 9);
    if (reverse) {
      const intercept = a*x+b*y+k*c;
      return numeric('Tính khoảng cách từ giao điểm của hai đường đến đường thứ ba',
        `Hai đường thẳng $2x+y=${2*x+y}$ và $x+2y=${x+2*y}$ cắt nhau tại $I$. Tính khoảng cách từ $I$ đến đường thẳng $${a}x+${b}y-${intercept}=0$.`,
        k,
        `Giải hệ hai phương trình, được $I(${x};${y})$. Độ dài vectơ pháp tuyến của đường thẳng thứ ba là $\\sqrt{${a}^2+${b}^2}=${c}$. Giá trị tuyệt đối của vế trái tại $I$ là $${k*c}$, nên khoảng cách là $${k*c}:${c}=${k}$.`,
        [k*c, k+1, k*c/a]);
    }
    const p = int(r, 2, 7);
    return numeric('Tính côsin góc giữa hai đường từ hai vectơ pháp tuyến',
      `Gọi $\\alpha$ là góc giữa hai đường thẳng $d_1:${a}x-${b}y+${x}=0$ và $d_2:${p}y-${y}=0$. Tính $${c}\\cos\\alpha$.`,
      b,
      `Một cặp vectơ pháp tuyến là $(${a};-${b})$ và $(0;${p})$. Lấy giá trị tuyệt đối của tích vô hướng rồi chia cho tích độ dài, được $\\cos\\alpha=${f(b*p,c*p)}=${f(b,c)}$. Vậy $${c}\\cos\\alpha=${b}$.`,
      [a, -b, c-b]);
  }

  function vectorDifferenceGeometry(r, reverse = false) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 8);
    if (reverse) {
      const twice = 2*a*k, height = 2*b*k;
      return numeric('Dựng vectơ tổng hiệu trên hình chữ nhật rồi tính độ dài',
        `Cho hình chữ nhật $ABCD$ có $AB=${a*k}$ cm và $BC=${height}$ cm. Tính độ dài của $\\vec u=\\overrightarrow{AB}+\\overrightarrow{DC}-\\overrightarrow{BC}$.`,
        2*c*k,
        `Vì $\\overrightarrow{AB}$ và $\\overrightarrow{DC}$ bằng nhau, tổng hai vectơ này được biểu diễn bởi một đoạn cùng hướng với $AB$, dài $${twice}$ cm. Vectơ đối của $\\overrightarrow{BC}$ dài $${height}$ cm và vuông góc với hướng đó. Dùng quy tắc hình bình hành rồi áp dụng Pythagore, được $|\\vec u|=\\sqrt{${twice}^2+${height}^2}=${2*c*k}$ cm.`,
        [2*(a+b)*k, c*k, height]);
    }
    return numeric('Rút gọn hiệu hai vectơ có cùng điểm đầu',
      `Tam giác $ABC$ vuông tại $A$ với $AB=${a*k}$ cm và $AC=${b*k}$ cm. Điểm $P$ nằm ngoài đường thẳng $BC$. Tính độ dài của vectơ $\\overrightarrow{PC}-\\overrightarrow{PB}$.`,
      c*k,
      `Quy tắc hiệu hai vectơ có cùng điểm đầu cho $\\overrightarrow{PC}-\\overrightarrow{PB}=\\overrightarrow{BC}$. Theo Pythagore, cạnh huyền $BC=\\sqrt{${a*k}^2+${b*k}^2}=${c*k}$ cm.`,
      [a*k+b*k, Math.abs(a-b)*k, b*k]);
  }

  function recoverQuadrant(r) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const p = int(r, 2, 7), q = int(r, 2, 7);
    return numeric('Suy góc phần tư từ dấu của một giá trị lượng giác đã đổi góc',
      `Biết $\\tan\\alpha=${f(-a,b)}$ và $\\sin(\\alpha+\\pi)>0$. Tính $${c}(${p}\\sin\\alpha+${q}\\cos\\alpha)$.`,
      q*b-p*a,
      `Vì $\\sin(\\alpha+\\pi)=-\\sin\\alpha$, ta có $\\sin\\alpha<0$. Tang âm nên $\\cos\\alpha>0$. Từ $|\\sin\\alpha|:|\\cos\\alpha|=${a}:${b}$ và $\\sin^2\\alpha+\\cos^2\\alpha=1$, suy ra $\\sin\\alpha=${f(-a,c)}$, $\\cos\\alpha=${f(b,c)}$. Biểu thức bằng $-${p}\\cdot${a}+${q}\\cdot${b}=${q*b-p*a}$.`,
      [q*b+p*a, p*a-q*b, q*a-p*b]);
  }

  function varyingRecurrence(r) {
    const a = int(r, 2, 6), b = int(r, 2, 9), start = int(r, 2, 7), terms = int(r, 3, 8), value = int(r, 4, 16);
    const end = start+terms;
    const increments = a*terms*(2*start+terms-1)/2+b*terms;
    return numeric('Cộng các số gia liên tiếp để tìm một số hạng từ truy hồi',
      `Dãy số $(u_n)$ thỏa $u_{n+1}=u_n+${a}n+${b}$ với mọi $n\\ge1$. Biết $u_{${start}}=${value}$. Tính $u_{${end}}$.`,
      value+increments,
      `Cộng $${terms}$ đẳng thức hiệu $u_{n+1}-u_n=${a}n+${b}$ từ $n=${start}$ đến $n=${end-1}$. Vế trái rút còn $u_{${end}}-u_{${start}}$. Tổng các chỉ số $n$ là $${terms}(${start}+${end-1})/2$, nên tổng các số gia bằng $${increments}$. Vậy $u_{${end}}=${value}+${increments}=${value+increments}$.`,
      [increments, value+increments+a*end+b, value+terms*(a*start+b)]);
  }

  function splitLogarithms(r) {
    const m = int(r, 2, 8), n = int(r, 2, 9), k = int(r, 2, 7);
    return numeric('Tách lôgarit của tích và thương rồi đổi cơ số',
      `Cho $a,b,c>1$ với $\\log_a(bc)=${m+n}$ và $\\log_a(b/c)=${m-n}$. Tính $\\log_b(a^{${k*m}}c^{${m}})$.`,
      k+n,
      `Gọi $u=\\log_a b$, $v=\\log_a c$. Khi đó $u+v=${m+n}$ và $u-v=${m-n}$, nên $u=${m}$, $v=${n}$. Qua cơ số $a$, lôgarit cần tìm bằng $(${k*m}+${m}v)/u=${k+n}$.`,
      [k+m, m*n+k, n]);
  }

  function projectedMidpoint(r, reverse = false) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const h = int(r, 2, 8), k = int(r, 2, 7);
    if (reverse) {
      return numeric('Tìm góc với mặt đáy qua hình chiếu của đoạn tới trung điểm',
        `Cho hình chóp $S.ABC$ với $SA\\perp(ABC)$ và tam giác $ABC$ vuông tại $A$. Các góc giữa $SB,SC$ với mặt đáy có tang lần lượt là $${f(h,a)}$ và $${f(h,b)}$. Gọi $M$ là trung điểm của $BC$ và $\\theta$ là góc giữa $SM$ và mặt đáy. Tính $${c}\\tan\\theta$.`,
        2*h,
        `Hình chiếu của $SB,SC,SM$ lên đáy lần lượt là $AB,AC,AM$. Từ hai tang đã cho, $AB=${f(a,h)}SA$ và $AC=${f(b,h)}SA$. Khi đó $BC=${f(c,h)}SA$. Trong tam giác vuông $ABC$, $AM=BC/2=${f(c,2*h)}SA$. Do đó $\\tan\\theta=SA/AM=${f(2*h,c)}$ và $${c}\\tan\\theta=${2*h}$.`,
        [h, 2*c, h+c]);
    }
    return numeric('Suy độ dài hình chiếu từ góc giữa đường thẳng và mặt phẳng',
      `Đoạn thẳng $AB$ dài $${c*k}$ cm. Côsin góc giữa $AB$ và mặt phẳng $(P)$ bằng $${f(b,c)}$. Tính độ dài hình chiếu vuông góc của đoạn $AB$ lên $(P)$.`,
      b*k,
      `Độ dài hình chiếu của đoạn thẳng bằng độ dài đoạn nhân với côsin của góc giữa đường thẳng và mặt phẳng. Kết quả là $${c*k}\\cdot${f(b,c)}=${b*k}$ cm.`,
      [a*k, c*k, b*k+k]);
  }

  function perpendicularCrossSection(r, reverse = false) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k = int(r, 1, 7);
    if (reverse) {
      const shift = int(r, 2, 10);
      const square = (c*k)**2+shift**2;
      return numeric('Tìm một độ dài từ hai mặt vuông góc và hai hình chiếu khác chân',
        `Hai mặt phẳng $(P),(Q)$ vuông góc và có giao tuyến $d$. Lấy $A,B$ trên $d$ với $AB=${shift}$ cm. Điểm $U$ thuộc $(P)$, $AU\\perp d$, còn $V$ thuộc $(Q)$, $BV\\perp d$. Biết $AU=${a*k}$ cm và $UV^2=${square}$ cm². Tính $BV$ theo xentimét.`,
        b*k,
        `Trong $(P)$, lấy $R$ sao cho $AURB$ là hình chữ nhật. Khi đó $UR=AB$ và $BR=AU$. Vì $BR\\perp d$ trong $(P)$, nên $BR\\perp(Q)$ và $BR\\perp BV$. Mặt khác, $d$ vuông góc với mặt phẳng $(RBV)$ do vuông góc với hai đường $BR,BV$ cắt nhau tại $B$. Suy ra $UR\\perp RV$. Áp dụng Pythagore hai lần, $UV^2=AB^2+AU^2+BV^2$. Vậy $BV=\\sqrt{${square}-${shift}^2-${a*k}^2}=${b*k}$ cm.`,
        [a*k, c*k, b*k+shift]);
    }
    return numeric('Dùng giao tuyến của hai mặt phẳng vuông góc để nhận ra tam giác vuông',
      `Hai mặt phẳng $(P)$ và $(Q)$ vuông góc tại giao tuyến $d$. Điểm $A$ nằm trên $d$. Hai đoạn $AB$ và $AC$ lần lượt nằm trong $(P)$ và $(Q)$, cùng vuông góc với $d$. Biết $AB=${a*k}$ cm, $AC=${b*k}$ cm. Tính $BC$ theo xentimét.`,
      c*k,
      `Vì $AB$ nằm trong $(P)$ và vuông góc giao tuyến $d$, hai mặt phẳng vuông góc cho $AB\\perp(Q)$. Do đó $AB\\perp AC$. Áp dụng Pythagore trong tam giác $ABC$ vuông tại $A$, được $BC=${c*k}$ cm.`,
      [(a+b)*k, b*k, (b-a)*k]);
  }

  function recoverExamSplit(r) {
    const points = [0,10,25,50,100];
    const known = [int(r, 0, 4), int(r, 0, 4)];
    const [first, second] = pick(r, [[0, 3], [1, 2], [0, 4], [1, 3], [2, 2], [1, 4], [2, 3], [2, 4], [3, 3]]);
    const sum = first+second, score = points[known[0]]+points[known[1]]+points[first]+points[second];
    const possibilities = [];
    for (let correct = Math.max(0,sum-4); correct <= Math.floor(sum/2); correct++) {
      possibilities.push(points[correct]+points[sum-correct]);
    }
    return numeric('Khôi phục cách phân bổ ý đúng từ điểm của phần đúng sai',
      `Một bài thi thử có bốn câu đúng/sai. Mỗi câu có bốn ý, đúng $0,1,2,3,4$ ý thì được tương ứng $0,10,25,50,100$ đơn vị điểm. Hai câu đầu đúng lần lượt $${known[0]}$ và $${known[1]}$ ý. Hai câu còn lại đúng tổng cộng $${sum}$ ý. Điểm của cả phần là $${score}$ đơn vị. Trong hai câu còn lại, câu có nhiều ý đúng hơn đúng bao nhiêu ý? Nếu chúng bằng nhau, cho biết số ý đúng của một câu.`,
      Math.max(first,second),
      `Hai câu đầu đóng góp $${points[known[0]]+points[known[1]]}$ đơn vị, nên hai câu còn lại đóng góp $${points[first]+points[second]}$. Xét các cặp số ý đúng không phân biệt thứ tự, mỗi số từ $0$ đến $4$ và có tổng $${sum}$. Khi liệt kê các cặp theo số ý đúng của câu ít ý hơn, từ thấp đến cao, các mức điểm là $${possibilities.join(', ')}$. Mức $${points[first]+points[second]}$ ứng với cặp $${Math.min(first,second)}$ và $${Math.max(first,second)}$. Số lớn hơn hoặc bằng là $${Math.max(first,second)}$.`,
      [Math.min(first,second), Math.max(first,second)-1, sum]);
  }

  function integralAudit(r, reverse = false) {
    const center = int(r, 3, 12), width = int(r, 1, 6), k = int(r, 3, 9), z = int(r, 1, 9);
    if (reverse) {
      const right = center+2*width, middle = center+width;
      return numeric('Dùng đối xứng của hai giá trị hàm để ghép các tích phân',
        `Hàm $f$ liên tục trên đoạn $[${center-2*width};${right}]$ và thỏa $f(${center}-t)+f(${center}+t)=${k}$ với $0\\le t\\le ${2*width}$. Biết $\\int_{${middle}}^{${right}} f(x)\\,dx=${z}$. Tính $\\int_{${center-2*width}}^{${middle}} f(x)\\,dx$.`,
        2*width*k-z,
        `Đổi biến ở nửa bên trái bằng $x=${center}-t$ và ở nửa bên phải bằng $x=${center}+t$, ta có $\\int_{${center-2*width}}^{${right}} f(x)\\,dx=\\int_0^{${2*width}}[f(${center}-t)+f(${center}+t)]\\,dt=${2*width*k}$. Trừ phần từ $${middle}$ đến $${right}$, kết quả là $${2*width*k}-${z}=${2*width*k-z}$.`,
        [width*k-z, 2*width*k+z, z]);
    }
    const b = center+width;
    return numeric('Khôi phục hằng số nguyên hàm rồi tính giá trị ở điểm khác',
      `Biết $F$ là một nguyên hàm của $f(x)=${2*k}x+${z}$ và $F(${center})=${z}$. Tính $F(${b})$.`,
      z+k*(b*b-center*center)+z*width,
      `Một nguyên hàm có dạng $F(x)=${k}x^2+${z}x+C$. Lấy hiệu hai giá trị để triệt tiêu $C$, được $F(${b})-F(${center})=${k}(${b}^2-${center}^2)+${z}\\cdot${width}$. Cộng $F(${center})=${z}$, kết quả là $${z+k*(b*b-center*center)+z*width}$.`,
      [k*(b*b-center*center)+z*width, k*b*b+z*b, z+k*width*width+z*width]);
  }

  function cancelledAsymptote(r) {
    const a = int(r, 2, 8), b = a+int(r, 1, 7), k = int(r, 2, 7);
    const c = k*a*b;
    return numeric('Xác định tham số để đúng một nhân tử ở mẫu bị triệt tiêu',
      `Xét hàm số $f(x)=\\dfrac{x^2-mx+${c}}{(x-${a})(x-${b})}$. Có đúng hai giá trị thực của $m$ làm đồ thị có duy nhất một tiệm cận đứng. Tính tổng hai giá trị đó.`,
      (1+k)*(a+b),
      `Mẫu có hai nghiệm đơn $${a}$ và $${b}$. Muốn còn đúng một tiệm cận đứng, tử phải triệt tiêu tại đúng một trong hai nghiệm mẫu. Tại $x=${a}$ điều này cho $m=${a}+${k*b}=${a+k*b}$. Tại $x=${b}$ được $m=${b}+${k*a}=${b+k*a}$. Hai giá trị khác nhau vì $${a}\\ne${b}$ và $${k}>1$, nên mỗi giá trị triệt tiêu đúng một nhân tử. Tổng là $${(1+k)*(a+b)}$.`,
      [k*(a+b), a+b, 2*k*(a+b)]);
  }

  return {
    'g10/lines-angles-distances': { VD: lineIntersectionGeometry, VDC: (r) => lineIntersectionGeometry(r, true) },
    'g10/vector-sum-difference': { VD: vectorDifferenceGeometry, VDC: (r) => vectorDifferenceGeometry(r, true) },
    'g11/angle-trig-values': { VDC: recoverQuadrant },
    'g11/sequences-intro': { VDC: varyingRecurrence },
    'g11/logarithms': { VDC: splitLogarithms },
    'g11/orthogonal-projection-angle': { VD: projectedMidpoint, VDC: (r) => projectedMidpoint(r, true) },
    'g11/perpendicular-planes': { VD: perpendicularCrossSection, VDC: (r) => perpendicularCrossSection(r, true) },
    'g12/exam-format-strategy': { VDC: recoverExamSplit },
    'g12/practice-paper-thpt-3': { VD: integralAudit, VDC: (r) => integralAudit(r, true) },
    'g12/asymptotes': { VDC: cancelledAsymptote }
  };
};

