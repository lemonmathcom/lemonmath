'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function planeParallel(r, hard = false) {
    const a = int(r, 3, 9), b = a+int(r, 2, 6), k = int(r, 2, 8);
    if (hard) {
      return numeric('Tính hiệu hai đoạn từ tính song song với mặt đáy',
        `Hình chóp $S.ABC$ có $AB=${b*k}$ cm. Điểm $M$ trên $SA$ thỏa $SM/SA=${f(a,b)}$. Qua $M$ kẻ đường thẳng trong mặt $(SAB)$ song song với $(ABC)$, cắt $SB$ tại $N$. Tính $AB-MN$ theo cm.`,
        (b-a)*k,
        `Vì $(SAB)$ cắt $(ABC)$ theo $AB$, đường thẳng $MN$ song song với giao tuyến $AB$. Trong tam giác $SAB$, $MN/AB=SM/SA=${f(a,b)}$, nên $MN=${a*k}$ cm. Hiệu là $${b*k}-${a*k}=${(b-a)*k}$ cm.`,
        [a*k,b-a,b*k]);
    }
    return numeric('Nhận đoạn song song với một cạnh đáy qua hai trung điểm',
      `Trong hình chóp $S.ABC$, gọi $M,N$ là trung điểm của $SB,SC$. Đoạn $MN$ song song với mặt $(ABC)$ và có độ dài $${a+k}$ cm. Tính $BC$ theo cm.`,
      2*(a+k),
      `Trong tam giác $SBC$, $MN$ là đường trung bình. Vì vậy $BC=2MN=${2*(a+k)}$ cm.`,
      [a+k,a+2*k,4*(a+k)]);
  }

  function planesSection(r, hard = false) {
    const k = int(r, 3, 9), a = int(r, 2, 5), b = int(r, 5, 10);
    if (hard) {
      const { n, d } = Q(a,a+b);
      return numeric('Dùng giao tuyến để xác định tỉ số của hai đoạn thẳng nằm trên cùng một cạnh',
        `Trong tứ diện $ABCD$, $M$ thuộc $AB$ với $AM=${a*k}$ cm và $MB=${b*k}$ cm. $N$ là trung điểm $AC$. Mặt phẳng $(DMN)$ cắt đoạn $AB$ tại $P$. Viết $AP/AB$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Hai mặt phẳng $(DMN)$ và $(ABC)$ cắt nhau theo $MN$ vì có hai điểm chung $M,N$. Đường $AB$ gặp $MN$ tại $M$, vậy $P=M$. Ta được $AP/AB=${f(a*k,(a+b)*k)}=${f(n,d)}$.`,
        [a+b,a+b+k,a*b]);
    }
    return numeric('Nhận điểm chung của hai đoạn trong giao tuyến rồi cộng độ dài',
      `Trong tứ diện $ABCD$, gọi $M$ là trung điểm $AB$ và $N$ là trung điểm $AC$. Giao tuyến của $(DMN)$ với $(ABC)$ cắt các đoạn $AB,AC$ tại $P,Q$. Biết $AB=${2*a*k}$ cm và $AC=${2*b*k}$ cm. Tính $AP+AQ$ theo cm.`,
      (a+b)*k,
      `Hai mặt phẳng có hai điểm chung $M,N$ nên giao tuyến là $MN$. Do đó $P=M$, $Q=N$. Lấy nửa $AB$ cộng nửa $AC$, được $${a*k}+${b*k}=${(a+b)*k}$ cm.`,
      [2*(a+b)*k,a*b*k,b*k]);
  }

  function progressionTotals(r, hard = false) {
    const a = int(r, 3, 12), d = int(r, 2, 8), k = int(r, 3, 9);
    if (hard) {
      const total = k*(2*a+(k-1)*d)/2;
      const shifted = total+k*k*d;
      return numeric('Khôi phục cấp số cộng từ tổng hai khối liền kề dài bằng nhau',
        `Một cấp số cộng có tổng $${k}$ số hạng đầu bằng $${total}$ và tổng $${k}$ số hạng tiếp theo bằng $${shifted}$. Tính số hạng thứ $${2*k}$.`,
        a+(2*k-1)*d,
        `Mỗi số hạng ở nhóm sau lớn hơn số hạng tương ứng ở nhóm đầu $${k}d$ với $d$ là công sai. Hiệu hai tổng bằng $${k*k}d=${shifted-total}$, nên $d=${d}$. Công thức tổng nhóm đầu cho $u_1=${a}$. Vậy số hạng thứ $${2*k}$ bằng $${a+(2*k-1)*d}$.`,
        [a+(k-1)*d,a+2*k*d,a+k*d]);
    }
    return numeric('Tìm số hạng thứ hai từ hai số hạng cách nhau một khoảng cho trước',
      `Một cấp số cộng có $u_1=${a}$ và $u_{${k+1}}=${a+k*d}$. Tính $u_2$.`,
      a+d,
      `Từ số hạng thứ nhất đến số hạng thứ $${k+1}$ có $${k}$ bước. Công sai là $(${a+k*d}-${a}):${k}=${d}$. Vậy $u_2=${a}+${d}=${a+d}$.`,
      [d,a+k,a+2*d]);
  }

  function projectionDistance(r) {
    const a = int(r, 3, 9), b = int(r, 2, 8), c = int(r, 2, 7);
    return numeric('Tách hai phương vuông góc để tính khoảng cách từ một điểm đến một cạnh đáy',
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=${a}$ cm, $AD=${b}$ cm, $AA'=${c}$ cm. Gọi $M$ là trung điểm của $DD'$. Tính bình phương khoảng cách từ $M$ đến đường thẳng $BC$, theo cm².`,
      a*a+c*c/4,
      `Vì $BC$ có phương của $AD$, hình chiếu của $M$ lên $BC$ là $C$: đoạn $MC$ có thành phần ngang $DC$ và thành phần đứng $DM$, cả hai đều vuông góc với $BC$. Tam giác $MDC$ vuông tại $D$, với $DC=${a}$ cm, $DM=${c/2}$ cm. Do đó $MC^2=${a*a+c*c/4}$ cm².`,
      [a*a+c*c,b*b+c*c/4,a*a+b*b]);
  }

  function tangentIdentity(r) {
    const a = int(r, 2, 7), b = int(r, 2, 8);
    const {n,d} = Q(a+b,a*b-1);
    return numeric('Dùng công thức tang của tổng khi tổng hai góc vượt góc vuông',
      `Hai góc nhọn $u,v$ có $\\tan u=${a}$ và $\\tan v=${b}$. Viết $-\\tan(u+v)$ dưới dạng phân số dương tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Theo công thức cộng, $\\tan(u+v)=(${a}+${b})/(1-${a}\\cdot ${b})$; mẫu khác $0$. Đổi dấu rồi rút gọn được $-\\tan(u+v)=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
      [n,d,a+b+a*b]);
  }

  function obliquePyramid(r) {
    const base = 6*int(r, 4, 12), a = int(r, 3, 9), k = int(r, 2, 6);
    return numeric('Tính độ thay đổi thể tích từ hai chiều cao trên cùng đường vuông góc',
      `Hai hình chóp có chung đáy diện tích $${base}$ cm². Hai đỉnh cùng phía đáy và nằm trên cùng một đường vuông góc với đáy. Đỉnh thứ nhất cách đáy $${a}$ cm, đỉnh thứ hai xa đáy hơn đỉnh thứ nhất $${k}$ cm. Tính thể tích hình chóp thứ hai trừ thể tích hình chóp thứ nhất theo cm³.`,
      base*k/3,
      `Thể tích hình chóp bằng một phần ba diện tích đáy nhân chiều cao. Vì hai đáy trùng nhau, hiệu thể tích bằng một phần ba của $${base}\\cdot ${k}$, tức $${base*k/3}$ cm³.`,
      [base*a/3,base*k,base*(a+k)/3]);
  }

  function limitsPair(r) {
    const a = int(r, 2, 8), b = int(r, 2, 6), c = int(r, 1, 5);
    return numeric('Tính giới hạn có hai hiệu căn thức bằng cách nhân liên hợp từng hiệu',
      `Tính $\\displaystyle\\lim_{x\\to0}${f('\\sqrt{'+(a*a)+'+'+(2*a*b)+'x}-'+a,'\\sqrt{'+(c*c)+'+'+(2*c)+'x}-'+c)}$.`,
      b,
      `Nhân liên hợp từng hiệu, phân thức bằng $${f(2*a*b,2*c)}\\cdot${f('\\sqrt{'+(c*c)+'+'+(2*c)+'x}+'+c,'\\sqrt{'+(a*a)+'+'+(2*a*b)+'x}+'+a)}$ khi $x\\ne0$ đủ gần $0$. Cho $x$ tiến đến $0$, hai căn lần lượt tiến đến $${c}$ và $${a}$, nên giới hạn bằng $${b}$.`,
      [a,b+c,a*b]);
  }

  return {
    'g11/line-plane-parallel': { VD: planeParallel, VDC: (r) => planeParallel(r, true) },
    'g11/lines-planes-space': { VD: planesSection, VDC: (r) => planesSection(r, true) },
    'g11/arithmetic-progressions': { VD: progressionTotals, VDC: (r) => progressionTotals(r, true) },
    'g11/distances-space': { VDC: projectionDistance },
    'g11/trig-formulas': { VDC: tangentIdentity },
    'g11/volumes': { VDC: obliquePyramid },
    'g11/function-limits': { VDC: limitsPair }
  };
};
