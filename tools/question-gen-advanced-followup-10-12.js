'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function symmetricDifference(r) {
    const onlyA = int(r, 3, 11), onlyB = int(r, 3, 10), both = int(r, 2, 7), outside = int(r, 2, 8);
    const union = onlyA+onlyB+both;
    return numeric('Dùng hai phần bù để đếm số phần tử thuộc đúng một tập',
      `Trong tập hữu hạn $U$ có $${union+outside}$ phần tử. Hai tập con $A,B$ thỏa $|U\\setminus A|=${onlyB+outside}$, $|U\\setminus B|=${onlyA+outside}$ và $|U\\setminus(A\\cup B)|=${outside}$. Có bao nhiêu phần tử thuộc đúng một trong hai tập $A,B$?`,
      onlyA+onlyB,
      `Phần nằm ngoài cả hai tập có $${outside}$ phần tử. Bỏ phần này khỏi $U\\setminus A$ thì còn $${onlyB}$ phần tử chỉ thuộc $B$. Tương tự, có $${onlyA}$ phần tử chỉ thuộc $A$. Cộng lại được $${onlyA+onlyB}$.`,
      [union, union+outside, onlyA+onlyB+2*outside]);
  }

  function scheduledPair(r) {
    const n = int(r, 5, 8), gap = int(r, 2, n-2);
    const slots = n-gap, ways = slots*2;
    const factorial = (k) => Array.from({length:k},(_,i)=>i+1).reduce((a,b)=>a*b,1);
    return numeric('Sắp xếp với khoảng cách cố định giữa hai phần tử',
      `Có $${n}$ người phân biệt, trong đó có An và Bình, xếp thành một hàng. Có bao nhiêu cách xếp để giữa An và Bình có đúng $${gap-1}$ người?`,
      ways*factorial(n-2),
      `Vị trí của người đứng trước trong hai bạn có thể từ $1$ đến $${slots}$. Vị trí của bạn kia cách đúng $${gap}$ chỗ nên được xác định. Có $2$ cách chọn người đứng trước. Sau đó xếp $${n-2}$ người còn lại vào các chỗ trống theo $${n-2}!$ cách. Tổng là $${ways}\\cdot${n-2}!=${ways*factorial(n-2)}$.`,
      [slots*factorial(n-2), ways*factorial(n-1), 2*(slots+1)*factorial(n-2)]);
  }

  function integerTest(r) {
    const a = int(r, 2, 8), b = int(r, 3, 8), x = int(r, 2, 7), y = int(r, 2, 7);
    const slack = int(r, 1, b-1), limit = a*x+b*y+slack;
    return numeric('Đọc một lát cắt của miền nghiệm khi hoành độ được ấn định',
      `Xét bất phương trình $${a}x+${b}y\\le ${limit}$. Khi $x=${x}$, có bao nhiêu số nguyên dương $y$ thỏa bất phương trình?`,
      y,
      `Thay $x=${x}$ vào, được $${b}y\\le ${b*y+slack}=${b}\\cdot${y}+${slack}$. Vì $0\\lt${slack}\\lt${b}$, các số nguyên dương $y$ hợp lệ là từ $1$ đến $${y}$. Có $${y}$ số.`,
      [y-1, y+1, b*y+slack]);
  }

  function shiftTrig(r) {
    const [a,b,c] = pick(r,[[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const p = int(r, 2, 7);
    return numeric('Tính lượng giác của tổng và hiệu bằng cách khử hạng tử chung',
      `Hai góc $u,v$ nhọn với $\\sin u=${f(a,c)}$ và $\\cos v=${f(b,c)}$. Tính $${p*c*c}\\bigl(\\cos(u-v)-\\cos(u+v)\\bigr)$.`,
      2*p*a*a,
      `Hiệu hai công thức cộng cho $\\cos(u-v)-\\cos(u+v)=2\\sin u\\sin v$. Vì $v$ nhọn và $${a}^2+${b}^2=${c}^2$, ta có $\\sin v=${f(a,c)}$. Do đó biểu thức bằng $${p*c*c}\\cdot2\\cdot${f(a*a,c*c)}=${2*p*a*a}$.`,
      [2*p*b*b, p*a*a, 2*p*a*b]);
  }

  function piecewiseRootLimit(r) {
    const a = int(r, 2, 7), c = int(r, 3, 10), slope = int(r, 2, 9), extra = int(r, 2, 7);
    const b = slope*2*c;
    return numeric('Khớp hai giới hạn một phía của hàm cho theo từng khoảng',
      `Cho $f(x)=\\begin{cases}\\dfrac{\\sqrt{${c*c}+${b}(x-${a})}-${c}}{x-${a}},&x\\gt ${a},\\\\m(x-${a})+k,&x\\le ${a}.\\end{cases}$ Biết $m=${extra}$. Tìm $k$ để giới hạn của $f(x)$ khi $x$ tiến đến $${a}$ tồn tại.`,
      slope,
      `Với $x\\gt${a}$, nhân liên hợp và rút gọn $x-${a}$, được $${b}/(\\sqrt{${c*c}+${b}(x-${a})}+${c})$. Giới hạn bên phải là $${b}:${2*c}=${slope}$. Giới hạn bên trái là $k$ vì $x-${a}$ tiến về $0$. Hai giới hạn bằng nhau khi $k=${slope}$.`,
      [b, b/c, slope+extra]);
  }

  function expandedGroups(r) {
    const start = int(r, 3, 13), width = int(r, 2, 9), a = int(r, 2, 8), b = int(r, 3, 9);
    const c = int(r, 4, 11), d = int(r, 2, 7), size = a+b+c+d;
    return numeric('Gộp hai khoảng liền nhau và tính số liệu nằm ngoài khoảng gộp',
      `Bốn khoảng $[${start};${start+width})$, $[${start+width};${start+2*width})$, $[${start+2*width};${start+3*width})$, $[${start+3*width};${start+4*width})$ có tần số lần lượt $${a},${b},${c},${d}$. Sau khi gộp hai khoảng giữa, có bao nhiêu số liệu nằm ngoài khoảng gộp?`,
      a+d,
      `Mẫu có $${size}$ số liệu. Hai khoảng giữa được gộp có $${b+c}$ số liệu. Bên ngoài khoảng gộp còn $${size}-${b+c}=${a+d}$ số liệu.`,
      [b+c, d, a+b+d]);
  }

  function optimalPoster(r) {
    const n = int(r, 5, 12), border = int(r, 1, 3), ratio = int(r, 2, 4);
    const area = 4*ratio*n*n;
    return numeric('Tối đa hóa diện tích in khi tờ giấy có diện tích cố định và lề khác nhau',
      `Một tờ giấy hình chữ nhật có diện tích $${area}$ cm². Chừa lề trái và phải mỗi bên $${border}$ cm, lề trên và dưới mỗi bên $${ratio*border}$ cm. Chiều rộng tờ giấy phải lớn hơn $${2*border}$ cm và chiều cao lớn hơn $${2*ratio*border}$ cm. Tính diện tích in lớn nhất theo cm².`,
      4*ratio*(n-border)**2,
      `Gọi chiều rộng là $x$, chiều cao là $${area}/x$. Diện tích in bằng $(x-${2*border})(${area}/x-${2*ratio*border})$. Đạo hàm bằng $-${2*ratio*border}+${2*border*area}/x^2$, dương trước $x=${2*n}$ và âm sau đó. Kích thước này thỏa điều kiện vì $${n}>${border}$. Chiều cao tương ứng là $${2*ratio*n}$ cm. Diện tích in lớn nhất là $${2*(n-border)}\\cdot${2*ratio*(n-border)}=${4*ratio*(n-border)**2}$ cm².`,
      [area, 4*ratio*(n*n-border*border), 2*ratio*(n-border)**2]);
  }

  function mirroredPath(r) {
    const a = int(r, 2, 9), b = int(r, 2, 9), dx = int(r, 2, 8), dy = int(r, 2, 7);
    const h = int(r, 2, 8), k = int(r, 2, 7);
    return numeric('Đối xứng qua mặt phẳng tọa độ để tìm đường gấp khúc ngắn nhất',
      `Trong $Oxyz$, cho $A(${a};${b};${h})$ và $B(${a+dx};${b+dy};${k})$. Điểm $M$ nằm trong mặt phẳng $(Oxy)$. Tính giá trị nhỏ nhất của $(AM+MB)^2$.`,
      dx*dx+dy*dy+(h+k)**2,
      `Lấy $B'(${a+dx};${b+dy};-${k})$ đối xứng với $B$ qua $(Oxy)$. Với mọi $M$ trên mặt phẳng, $MB=MB'$, nên $AM+MB=AM+MB'\\ge AB'$. Dấu bằng đạt tại giao điểm của đoạn $AB'$ với mặt phẳng. Vậy bình phương nhỏ nhất bằng $AB'^2=${dx}^2+${dy}^2+${h+k}^2=${dx*dx+dy*dy+(h+k)**2}$.`,
      [dx*dx+dy*dy+(h-k)**2, (h+k)**2, (dx+dy+h+k)**2]);
  }

  function angleFromNormals(r) {
    const a = int(r, 2, 8), b = int(r, 2, 7), m = int(r, 2, 9), k = int(r, 1, 6);
    const square = a*a+b*b+m*m;
    return numeric('Dùng giá trị tuyệt đối của tích vô hướng để tính góc giữa hai mặt phẳng',
      `Trong $Oxyz$, cho hai mặt phẳng $${a}x+${b}y-${m}z=${k}$ và $-${a}x+${b}y-${m}z=${2*k}$. Gọi $\\varphi$ là góc giữa hai mặt phẳng. Tính $${square}\\cos\\varphi$.`,
      Math.abs(square-2*a*a),
      `Hai vectơ pháp tuyến là $(${a};${b};-${m})$ và $(-${a};${b};-${m})$. Tích vô hướng là $-${a*a}+${b*b}+${m*m}=${square-2*a*a}$ và tích hai độ dài là $${square}$. Lấy trị tuyệt đối trong công thức tính côsin, được $${square}\\cos\\varphi=${Math.abs(square-2*a*a)}$.`,
      [square, b*b+m*m, Math.abs(square-2*m*m)]);
  }

  return {
    'g10/sets-and-set-operations': { VDC: symmetricDifference },
    'g10/permutations-combinations': { VDC: scheduledPair },
    'g10/linear-inequality-two-variables': { VD: integerTest },
    'g11/trig-formulas': { VDC: shiftTrig },
    'g11/function-limits': { VDC: piecewiseRootLimit },
    'g11/grouped-data': { VD: expandedGroups },
    'g12/derivative-real-problems': { VDC: optimalPoster },
    'g12/coordinate-system-space': { VDC: mirroredPath },
    'g12/angle-formulas-space': { VD: angleFromNormals }
  };
};

