'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function ellipseIntercepts(r) {
    const a=int(r,3,12), b=int(r,2,a-1);
    return numeric('Dùng giao điểm với hai trục của elip để tính độ dài một đoạn gấp khúc',
      `Elip có phương trình chính tắc $${f('x^2',a*a)}+${f('y^2',b*b)}=1$. Gọi $A$ là giao điểm với tia dương $Ox$, $B$ là giao điểm với tia âm $Oy$ và $O$ là gốc tọa độ. Tính $AO+OB$.`,
      a+b,
      `Cho $y=0$ được $x=\\pm${a}$, nên $A=(${a};0)$. Cho $x=0$ được $y=\\pm${b}$, nên $B=(0;-${b})$. Vậy $AO+OB=${a}+${b}=${a+b}$.`,
      [2*a, 2*b, a-b]);
  }

  function piecewiseValues(r) {
    const a=int(r,2,7), b=int(r,2,9), h=int(r,2,9), gap=int(r,1,h-1), d=int(r,1,6);
    const lo=h-gap, hi=h+d, answer=a*lo+b*d;
    return numeric('Đọc hai nhánh của hàm số để tính chênh lệch',
      `Cho $f(x)=\\begin{cases}${a}x,&x\\le${h},\\\\${a*h}+${b}(x-${h}),&x\\gt${h}.\\end{cases}$ Tính $f(${hi})-f(${lo})$.`,
      a*gap+b*d,
      `Vì $${lo}\\le${h}$, dùng nhánh đầu được $f(${lo})=${a*lo}$. Vì $${hi}\\gt${h}$, dùng nhánh sau được $f(${hi})=${a*h+b*d}$. Hiệu là $${a*gap+b*d}$.`,
      [answer, a*(gap+d), b*(gap+d)]);
  }

  function minimumPurchase(r) {
    const a=int(r,3,10), b=int(r,2,9), u=int(r,2,6), v=int(r,2,6);
    const needA=a+2*b, needB=3*a+b, p=u+3*v, q=2*u+v;
    const cost=p*a+q*b;
    return numeric('Ghép hai ràng buộc để tìm cận dưới của chi phí và điểm đạt cận',
      `Một nhóm mua các gói A và B. Gói A cung cấp một đơn vị đạm và ba đơn vị chất xơ. Gói B cung cấp hai đơn vị đạm và một đơn vị chất xơ. Cần ít nhất $${needA}$ đơn vị đạm và $${needB}$ đơn vị chất xơ. Gói A giá $${p}$ nghìn đồng, gói B giá $${q}$ nghìn đồng. Chi phí ít nhất là bao nhiêu nghìn đồng?`,
      cost,
      `Gọi $x,y$ là số gói A,B. Hai ràng buộc là $x+2y\\ge${needA}$ và $3x+y\\ge${needB}$. Nhân lần lượt với $${u},${v}$ rồi cộng, ta được $${p}x+${q}y\\ge${u*needA+v*needB}=${cost}$. Chọn $x=${a},y=${b}$ thì cả hai ràng buộc đạt dấu bằng. Chi phí nhỏ nhất là $${cost}$ nghìn đồng.`,
      [cost-p, p*needA+q*needB, cost+q]);
  }

  function twoRadicalEquation(r) {
    const n=int(r,2,9), d=int(r,2,7), a=int(r,2,8);
    const left=(n+d)**2-a, b=left+n*n;
    return numeric('Giải phương trình hai căn bằng tổng và hiệu của hai giá trị không âm',
      `Giải phương trình $\\sqrt{x+${a}}-\\sqrt{${b}-x}=${d}$.`,
      left,
      `Đặt $V=\\sqrt{${b}-x}\\ge0$. Khi đó $\\sqrt{x+${a}}=V+${d}$. Cộng bình phương hai căn, được $(V+${d})^2+V^2=${a+b}$. Chuyển vế rồi chia cho $2$, phương trình thành $(V-${n})(V+${n+d})=0$. Vì $V\\ge0$, chỉ nhận $V=${n}$. Suy ra $x=${b}-${n}^2=${left}$. Thay lại, hai căn lần lượt bằng $${n+d}$ và $${n}$ nên hiệu đúng bằng $${d}$.`,
      [b, left+a, n*n-a]);
  }

  function evenDigitCodes(r) {
    const evens=int(r,2,4), odds=int(r,2,5);
    const count=evens+odds;
    const lastZero=count*(count-1)*(count-2);
    const lastEven=evens*(count-1)**2*(count-2);
    return numeric('Tách trường hợp chữ số 0 ở cuối khi đếm số chẵn không lặp chữ số',
      `Một bộ chữ số gồm chữ số $0$, $${evens}$ chữ số chẵn khác $0$ và $${odds}$ chữ số lẻ, tất cả phân biệt. Dùng các chữ số đó, lập được bao nhiêu số chẵn có bốn chữ số đôi một khác nhau?`,
      lastZero+lastEven,
      `Nếu tận cùng bằng $0$, ba vị trí đầu lần lượt có $${count},${count-1},${count-2}$ cách, tạo $${lastZero}$ số. Nếu tận cùng là chữ số chẵn khác $0$, có $${evens}$ cách chọn chữ số cuối. Chữ số đầu có $${count-1}$ cách vì khác $0$ và khác chữ số cuối. Sau đó hai vị trí giữa có lần lượt $${count-1}$ và $${count-2}$ cách. Trường hợp này có $${lastEven}$ số. Tổng là $${lastZero+lastEven}$.`,
      [lastZero, lastEven, (evens+1)*count*(count-1)*(count-2)]);
  }

  function perpendicularSegments(r) {
    const [a,b,c]=pick(r,[[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k=int(r,1,7), w=int(r,3,11);
    return numeric('Nhận ra các đường nằm trong mặt phẳng vuông góc với một cạnh hộp',
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${w}$ cm, $AD=${a*k}$ cm và $AA'=${b*k}$ cm. Trong ba đoạn $AD$, $AD'$ và $AB'$, tính tổng độ dài các đoạn có đường thẳng chứa chúng vuông góc với $AB$.`,
      (a+c)*k,
      `Cạnh $AB$ vuông góc với mặt phẳng $(ADD'A')$ vì vuông góc hai đường $AD,AA'$ cắt nhau tại $A$. Do đó $AD,AD'$ đều vuông góc với $AB$. Đoạn $AB'$ là đường chéo hình chữ nhật $ABB'A'$ nên tạo góc nhọn với $AB$. Theo Pythagore, $AD'=${c*k}$ cm. Tổng cần tìm bằng $${a*k}+${c*k}=${(a+c)*k}$ cm.`,
      [(a+b)*k, (a+b+c)*k, c*k]);
  }

  function sinRange(r) {
    const m=int(r,2,7), a=int(r,2,9), b=int(r,2,9);
    return numeric('Tìm mức dao động từ tập giá trị của hàm sin',
      `Cho hàm số $y=${b}-${a}\\sin(${m}x)$ trên $\\mathbb R$. Giá trị lớn nhất hơn giá trị nhỏ nhất bao nhiêu?`,
      2*a,
      `Hàm sin nhận mọi giá trị từ $-1$ đến $1$. Vì hệ số của sin là $-${a}$, giá trị lớn nhất của hàm là $${b+a}$ và nhỏ nhất là $${b-a}$. Hiệu bằng $${b+a}-(${b-a})=${2*a}$.`,
      [a, b+a, 2*m]);
  }

  function pyramidTwoSections(r) {
    const a=int(r,2,5), b=a+int(r,1,4), c=b+int(r,1,4), k=int(r,2,9);
    const sideArea1=a*a*k, sideArea2=b*b*k;
    return numeric('Suy diện tích đáy qua hai thiết diện song song có tổng diện tích đã biết',
      `Cho hình chóp $S.ABC$. Hai mặt phẳng song song với đáy cắt cạnh $SA$ tại $M,N$, theo thứ tự $S,M,N,A$. Biết $SM:SN:SA=${a}:${b}:${c}$. Tổng diện tích hai thiết diện qua $M,N$ là $${sideArea1+sideArea2}$ cm². Tính diện tích đáy $ABC$.`,
      c*c*k,
      `Các thiết diện song song với đáy đồng dạng với đáy. Tỉ số chiều dài ứng với các khoảng từ $S$ là $${a}:${b}:${c}$, nên tỉ số diện tích là $${a*a}:${b*b}:${c*c}$. Tổng hai thiết diện ứng với $${a*a+b*b}$ phần, mỗi phần $${k}$ cm². Đáy có diện tích $${c*c}\\cdot${k}=${c*c*k}$ cm².`,
      [(a+b)*c*k, (a+b+c)*k, sideArea2]);
  }

  function differenceOfPrimitives(r) {
    const a=int(r,2,8), b=int(r,2,7), s=int(r,2,9);
    return numeric('So sánh hai giá trị của một nguyên hàm mà không cần tìm hằng số',
      `Biết $F$ là một nguyên hàm của $f(x)=${2*a}x+${b}$ trên $\\mathbb R$. Tính $F(${s})-F(-${s})$.`,
      2*b*s,
      `Có $F(x)=${a}x^2+${b}x+C$. Hai giá trị tại $${s}$ và $-${s}$ có cùng phần bậc hai và hằng số. Lấy hiệu chỉ còn $${b}\\cdot${s}-(-${b*s})=${2*b*s}$.`,
      [b*s, 2*a*s*s, 2*(a+b)*s]);
  }

  function readHorizontalAsymptote(r) {
    const a=int(r,2,8), c=int(r,2,9), k=int(r,2,7);
    const b=a*c+int(r,1,6);
    return numeric('Đọc tiệm cận ngang rồi tìm điểm của nó trên trục tung',
      `Cho đồ thị $y=${f(k*a+'x+'+b,k+'x+'+c)}$. Tiệm cận ngang cắt trục tung tại $P$. Tính tung độ của $P$.`,
      a,
      `Chia cả tử và mẫu cho $x$. Khi $x$ tiến tới $+\\infty$ hoặc $-\\infty$, các hạng tử $${b}/x$, $${c}/x$ tiến về $0$. Giới hạn là $${f(k*a,k)}=${a}$. Tiệm cận ngang $y=${a}$ cắt trục tung tại $(0;${a})$.`,
      [k*a, b/c, -c/k]);
  }

  function cheapestCylinder(r) {
    const a=int(r,2,7), b=int(r,2,9), k=int(r,2,8);
    const volume=2*a*k**3;
    return numeric('Tối ưu chi phí làm hộp trụ kín khi vật liệu hai mặt đáy đắt hơn',
      `Một hộp kín hình trụ cần có thể tích $${volume}\\pi$ cm³. Vật liệu ở cả hai mặt đáy có đơn giá $${a*b}$ đồng/cm², còn vật liệu mặt xung quanh có đơn giá $${b}$ đồng/cm². Bỏ qua hao phí. Bán kính đáy bằng bao nhiêu xentimét để chi phí nhỏ nhất?`,
      k,
      `Gọi bán kính là $r>0$. Từ thể tích, chiều cao bằng $${volume}/r^2$. Chi phí chia cho $\\pi$ bằng $C(r)=${2*a*b}r^2+${2*b*volume}/r$. Đạo hàm bằng $${4*a*b}r-${2*b*volume}/r^2=${4*a*b}(r^3-${k**3})/r^2$. Đạo hàm âm khi $r\\lt${k}$ và dương khi $r\\gt${k}$. Chi phí nhỏ nhất tại $r=${k}$ cm.`,
      [a*k, 2*k, k**3]);
  }

  return {
    'g10/conic-sections': { VD: ellipseIntercepts },
    'g10/functions': { VD: piecewiseValues },
    'g10/systems-linear-inequalities': { VDC: minimumPurchase },
    'g10/equations-reducible-quadratic': { VDC: twoRadicalEquation },
    'g10/counting-rules': { VDC: evenDigitCodes },
    'g11/perpendicular-lines-space': { VD: perpendicularSegments },
    'g11/trig-function-graphs': { VD: sinRange },
    'g11/parallel-planes': { VDC: pyramidTwoSections },
    'g12/antiderivatives': { VD: differenceOfPrimitives },
    'g12/asymptotes': { VD: readHorizontalAsymptote },
    'g12/review-optimisation-real-life': { VDC: cheapestCylinder }
  };
};

