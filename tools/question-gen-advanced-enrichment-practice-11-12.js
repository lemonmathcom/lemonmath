'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function parallelCuts(r, hard = false) {
    const a=int(r,3,8),b=a+int(r,2,7),c=int(r,2,9);
    if (hard) {
      const d=int(r,2,7), k=int(r,2,5);
      return numeric('Tìm hiệu độ dày giữa ba mặt phẳng song song từ một cát tuyến xiên',
        `Ba mặt phẳng song song cắt một cát tuyến tại $A,B,C$ theo thứ tự. Có $AB=${a*k}$, $BC=${b*k}$. Một đường vuông góc với ba mặt phẳng cắt chúng tại $P,Q,R$. Biết $PR=${(a+b)*c}$ cm. Tính $QR-PQ$ theo cm.`,
        (b-a)*c,
        `Ba mặt phẳng song song chắn các đoạn tương ứng tỉ lệ, nên $PQ/QR=AB/BC=${f(a,b)}$. Từ $PQ+QR=${(a+b)*c}$ suy ra $PQ=${a*c}$ cm và $QR=${b*c}$ cm. Hiệu là $${(b-a)*c}$ cm.`,
        [b-a,b*c,(a+b)*d]);
    }
    return numeric('Tính độ dài một đoạn bị chắn khi biết hai cặp mặt phẳng song song',
      `Ba mặt phẳng song song cắt đường thẳng $d$ tại $A,B,C$ và cắt đường thẳng $d'$ tại $A',B',C'$ theo thứ tự. Biết $AB=${a}$ cm, $BC=${b}$ cm, $A'B'=${a*c}$ cm. Tính $B'C'$ theo cm.`,
      b*c,
      `Các đoạn tương ứng có cùng tỉ số. Vì $A'B'/AB=${c}$ nên $B'C'=${c}\\cdot ${b}=${b*c}$ cm.`,
      [a*c,(a+b)*c,b+c]);
  }

  function planeDistance(r) {
    const h=2*int(r,3,15),k=int(r,2,6);
    return numeric('Dùng đường trung bình để đo khoảng cách của một trung điểm tới đáy',
      `Cho hình chóp $S.ABC$ có $SA$ vuông góc với mặt đáy, $SA=${h}$ cm và $AB=${k}$ cm. Gọi $M$ là trung điểm $SB$. Tính khoảng cách từ $M$ tới mặt phẳng $(ABC)$ theo cm.`,
      h/2,
      `Gọi $N$ là trung điểm $AB$. Đường trung bình $MN$ của tam giác $SAB$ song song với $SA$, nên vuông góc mặt đáy. Vì $N$ thuộc đáy, khoảng cách cần tìm là $MN=SA/2=${h/2}$ cm.`,
      [h,h/2+k,k]);
  }

  function logPower(r) {
    const a=int(r,2,7), h=int(r,1,9), k=int(r,3,11);
    return numeric('Đổi cơ số để đưa phương trình lôgarit về bậc hai rồi lọc nghiệm',
      `Giải phương trình $\\log_{${a}}(x-${h})=\\log_{${a*a}}(${h+k*k+k}-x)$. Tìm nghiệm.`,
      h+k,
      `Điều kiện là $${h}\\lt x\\lt ${h+k*k+k}$. Đổi cơ số ở vế phải, rồi nhân hai vế với $2$ thu được $(x-${h})^2=${h+k*k+k}-x$. Đặt $t=x-${h}>0$, được $(t-${k})(t+${k+1})=0$. Chỉ $t=${k}$ thỏa, cho $x=${h+k}$.`,
      [h-k-1,k,h+k+1]);
  }

  function boxOptimum(r) {
    const k=int(r,3,15), p=int(r,2,6), n=k*p;
    return numeric('Tối đa hóa thể tích của hộp đáy vuông khi đường chéo không gian bị cố định',
      `Một hộp chữ nhật đáy vuông có bình phương độ dài đường chéo không gian bằng $${3*n*n}$ cm². Trong các hộp như vậy, thể tích lớn nhất là bao nhiêu cm³?`,
      n**3,
      `Gọi chiều cao là $h$, cạnh đáy $x$. Ta có $2x^2+h^2=${3*n*n}$, nên $V(h)=x^2h=(${3*n*n}h-h^3)/2$ cho $0\\lt h\\lt \\sqrt{${3*n*n}}$. Đạo hàm bằng $(${3*n*n}-3h^2)/2$, dương trước $h=${n}$ và âm sau đó. Khi ấy $x=${n}$, thể tích lớn nhất bằng $${n**3}$ cm³.`,
      [n*n,2*n**3,3*n**3]);
  }

  function examSet(r, hard = false) {
    const a=int(r,3,8),b=int(r,2,7),c=int(r,2,6);
    if (hard) {
      const total = a+b+c;
      const chooseThree = n => n*(n-1)*(n-2)/6;
      const possible = chooseThree(total)-chooseThree(a+b);
      const valid = a*b*c;
      const { n, d } = Q(valid,possible);
      return numeric('Tính xác suất có điều kiện khi chọn ba người từ ba nhóm',
        `Một lớp có $${a}$ em học tiếng Anh, $${b}$ em học tiếng Pháp và $${c}$ em học tiếng Nhật. Mỗi em chỉ học một trong ba ngoại ngữ. Chọn ngẫu nhiên đồng thời ba em. Biết trong ba em có ít nhất một em học tiếng Nhật. Xác suất có đủ ba ngoại ngữ là phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Số nhóm ba em có ít nhất một em học tiếng Nhật là $\\binom{${total}}{3}-\\binom{${a+b}}{3}=${possible}$. Để có đủ ba ngoại ngữ, chọn đúng một em từ mỗi nhóm, có $${a}\\cdot ${b}\\cdot ${c}=${valid}$ nhóm. Xác suất có điều kiện là $${f(valid,possible)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
        [n,d,valid+possible+1]);
    }
    return numeric('Tìm số thẻ ở một nhóm từ xác suất của một màu',
      `Hộp có $${a}$ thẻ đỏ, $${b}$ thẻ vàng và một số thẻ xanh. Xác suất rút được thẻ đỏ là $${f(a,a+b+c)}$. Hỏi có bao nhiêu thẻ xanh?`,
      c,
      `Mỗi thẻ có cùng cơ hội được chọn. Có $${a}$ thẻ đỏ, nên từ xác suất tìm được tổng số thẻ bằng $${a+b+c}$. Trừ $${a}$ thẻ đỏ và $${b}$ thẻ vàng, còn $${c}$ thẻ xanh.`,
      [a+b,b,a+b+c]);
  }

  function primitivePair(r, hard = false) {
    const a=int(r,2,8),b=int(r,2,7),c=int(r,1,8);
    if (hard) {
      const p=int(r,2,5), odd=a*p**3, even=b*p*p;
      return numeric('Tách phần lẻ và phần chẵn của nguyên hàm để phục hồi hai hệ số',
        `Hàm số $F$ thỏa $F'(x)=ux^2+vx$, $F(0)=${c}$, $F(${p})=${c+odd+even}$ và $F(-${p})=${c-odd+even}$. Tính $u+v$.`,
        3*a+2*b,
        `Lấy nguyên hàm được $F(x)=ux^3/3+vx^2/2+${c}$. Lấy hiệu hai giá trị tại $\\pm ${p}$, tìm được $u${p**3}/3=${odd}$, suy ra $u=${3*a}$. Lấy trung bình hai giá trị rồi trừ $F(0)$, được $v${p*p}/2=${even}$, nên $v=${2*b}$. Tổng bằng $${3*a+2*b}$.`,
        [a+b,3*a+b,a+2*b]);
    }
    return numeric('Tìm nguyên hàm xác định bởi điều kiện ở một điểm rồi tính tại số đối',
      `Hàm số $F$ có đạo hàm $F'(x)=${2*a}x+${b}$. Biết $F(${c})=0$. Tính $F(-${c})$.`,
      -2*b*c,
      `Nguyên hàm có dạng $F(x)=${a}x^2+${b}x+C$. Hai giá trị tại $\\pm${c}$ có cùng phần bậc hai và hằng số, nên hiệu $F(-${c})-F(${c})=-2\\cdot ${b}\\cdot ${c}=-${2*b*c}$. Vì $F(${c})=0$, kết quả bằng hiệu này.`,
      [2*b*c,-b*c,a*c*c]);
  }

  function solidHeight(r) {
    const a=int(r,3,9), b=int(r,2,7), c=int(r,2,8), k=int(r,2,5);
    return numeric('Dùng hiệu thể tích hai hình chóp có chung đáy để tìm chiều cao hình hộp',
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${a}$ cm và $AD=${b}$ cm. Điểm $M$ thuộc $AA'$ với $AM/AA'=${f(1,k)}$. Thể tích khối chóp $A'.ABCD$ trừ thể tích khối chóp $M.ABCD$ bằng $${a*b*c*(k-1)}$ cm³. Tính độ dài $AA'$ theo cm.`,
      3*c*k,
      `Hai khối chóp có cùng đáy diện tích $${a*b}$ cm². Gọi $h=AA'$. Hiệu hai chiều cao là $h-h/${k}=${f(k-1,k)}h$. Vậy hiệu thể tích bằng $${f(a*b,3)}\\cdot ${f(k-1,k)}h$. Cho bằng $${a*b*c*(k-1)}$ rồi giải được $h=${3*c*k}$ cm.`,
      [3*c,c*k,3*c*(k-1)]);
  }

  function sectionVolume(r) {
    const a=int(r,2,8), b=int(r,2,7), c=int(r,1,6);
    return numeric('Tính thể tích bằng tích phân khi cả hai cạnh của thiết diện đều thay đổi',
      `Một khối nằm giữa hai mặt phẳng $x=${c}$ và $x=${c+b}$. Trong khoảng đó, thiết diện vuông góc với $Ox$ là hình chữ nhật có hai cạnh lần lượt dài $x-${c}$ và $x-${c}+${a}$. Gọi thể tích khối là $V$. Tính $6V$.`,
      2*b**3+3*a*b*b,
      `Diện tích thiết diện là $(x-${c})(x-${c}+${a})$. Đặt $t=x-${c}$ để tính $V=\\displaystyle\\int_0^{${b}}(t^2+${a}t)\\,dt=${f(b**3,3)}+${f(a*b*b,2)}$. Nhân cả hai vế với $6$ được $6V=${2*b**3+3*a*b*b}$.`,
      [b**3+a*b*b,2*b**3+6*a*b*b,3*a*b*b]);
  }

  return {
    'g11/parallel-planes': { VD: parallelCuts, VDC: r=>parallelCuts(r,true) },
    'g11/distances-space': { VD: planeDistance },
    'g11/exp-log-equations': { VDC: logPower },
    'g12/review-optimisation-real-life': { VDC: boxOptimum },
    'g12/practice-paper-thpt-4': { VD: examSet, VDC: r=>examSet(r,true) },
    'g12/antiderivatives': { VD: primitivePair, VDC: r=>primitivePair(r,true) },
    'g12/review-space-geometry': { VDC: solidHeight },
    'g12/integral-applications': { VDC: sectionVolume }
  };
};
