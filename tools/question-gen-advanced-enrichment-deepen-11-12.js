'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function cosineQuotient(r, hard = false) {
    const a=int(r,2,9), b=int(r,a+1,21);
    if (hard) {
      const {n,d}=Q(a+b,1+a*b);
      return numeric('Khử sin và côsin chung để tính tỉ số của hai góc tổng và hiệu',
        `Hai góc nhọn $u,v$ có $\\tan u=${a}$ và $\\tan v=${b}$. Viết $\\sin(u+v)/\\cos(u-v)$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
        n+d,
        `Theo công thức cộng, chia cả hai biểu thức sin và côsin cho $\\cos u\\cos v$ được tử $\\tan u+\\tan v$ và mẫu $1+\\tan u\\tan v$. Tỉ số bằng $${f(a+b,1+a*b)}=${f(n,d)}$, nên $m+n=${n+d}$.`,
        [n,d,a*b+a+b]);
    }
    const {n,d}=Q(b*b-1,b*b+1);
    return numeric('Biểu diễn côsin góc gấp đôi theo bình phương tang và đổi dấu',
      `Cho góc nhọn $v$ có $\\tan v=${b}$. Viết $-\\cos2v$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Từ $\\cos2v=\\cos^2v-\\sin^2v$ và $\\cos^2v+\\sin^2v=1$, chia cả tử và mẫu cho $\\cos^2v$ được $-\\cos2v=${f(b*b-1,b*b+1)}=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
      [n,d,2*b*b+1]);
  }

  function nestedVolumes(r, hard = false) {
    const a=int(r,3,9), b=int(r,3,10), k=int(r,2,7);
    if(hard){
      const t=int(r,2,5), base=a*b, total=base*k*t;
      return numeric('Tính chiều cao từ thể tích phần còn lại sau khi cắt chóp bằng mặt song song',
        `Hình chóp có đáy hình chữ nhật kích thước $${a}$ cm và $${b}$ cm. Cắt bỏ chóp nhỏ ở đỉnh bằng mặt phẳng song song với đáy, sao cho chiều cao chóp nhỏ bằng $1/${t}$ chiều cao chóp ban đầu. Phần còn lại có thể tích $${f(total*(t**3-1),t**3)}$ cm³. Tính chiều cao ban đầu theo cm.`,
        3*k*t,
        `Hai chóp đồng dạng theo tỉ số chiều cao $1:${t}$. Vì vậy thể tích chóp nhỏ bằng $${f(1,t**3)}$ thể tích ban đầu. Phần còn lại chiếm $${f(t**3-1,t**3)}$, nên thể tích ban đầu là $${total}$ cm³. Chia $3\\cdot ${total}$ cho diện tích đáy $${base}$ được chiều cao $${3*k*t}$ cm.`,
        [k*t,3*k,3*k*t+1]);
    }
    return numeric('So thể tích hình hộp và hình chóp cùng đáy, cùng chiều cao',
      `Một hình chóp và một hình hộp chữ nhật có chung đáy diện tích $${a*b}$ cm² và cùng chiều cao $${3*k}$ cm. Hình hộp có thể tích lớn hơn hình chóp bao nhiêu cm³?`,
      2*a*b*k,
      `Thể tích hình hộp là $${3*a*b*k}$ cm³. Hình chóp có thể tích bằng một phần ba, tức $${a*b*k}$ cm³. Hiệu là $${2*a*b*k}$ cm³.`,
      [a*b*k,3*a*b*k,a*b+3*k]);
  }

  function shiftedLimit(r) {
    const a=int(r,2,8), b=int(r,2,9), h=int(r,1,7);
    return numeric('Rút gọn hiệu hai lập phương để giữ đúng hệ số của phần giới hạn',
      `Tính $\\displaystyle\\lim_{x\\to${h}}\\dfrac{(${a}+${b}(x-${h}))^3-${a**3}}{x-${h}}$.`,
      3*a*a*b,
      `Đặt $t=x-${h}$. Dùng hiệu hai lập phương, tử bằng $${b}t[(${a}+${b}t)^2+${a}(${a}+${b}t)+${a*a}]$. Với $t\\ne0$ chia cho $t$, rồi cho $t$ tiến đến $0$. Ba số hạng trong ngoặc cùng tiến đến $${a*a}$, nên kết quả là $${3*a*a*b}$.`,
      [a*a*b,3*a*b,b**3]);
  }

  function orthogonalPoints(r, hard = false) {
    const a=int(r,2,8), b=int(r,2,9), c=int(r,1,7);
    if(hard){
      const d=int(r,2,6), e=int(r,2,6);
      return numeric('Tìm điểm trên một đường thẳng từ điều kiện vuông góc trong không gian',
        `Cho $A(${a};${b};${c})$, $B(${a+d};${b+d};${c})$ và $M$ nằm trên đường thẳng $y=${b+e},z=0$. Biết $\\overrightarrow{AM}\\perp\\overrightarrow{AB}$. Tính hoành độ của $M$.`,
        a-e,
        `Vectơ $\\overrightarrow{AB}=(${d};${d};0)$. Nếu $M=(x;${b+e};0)$ thì $\\overrightarrow{AM}=(x-${a};${e};-${c})$. Tích vô hướng bằng $${d}(x-${a}+${e})$. Cho bằng $0$ được $x=${a-e}$.`,
        [a+e,a,e-a]);
    }
    return numeric('Tính bình phương đoạn vuông góc từ điểm đến mặt phẳng tọa độ',
      `Cho $A(${a};${b};${c})$ và $B(${b};${c};-${a})$. Hai điểm có hình chiếu vuông góc xuống mặt phẳng tọa độ $Oxy$ lần lượt là $P,Q$. Tính $AP^2+BQ^2$.`,
      c*c+a*a,
      `Hình chiếu xuống $Oxy$ giữ nguyên hai tọa độ đầu và đặt tọa độ $z$ bằng $0$. Vì vậy $AP=${c}$, $BQ=${a}$ và tổng bình phương là $${c*c+a*a}$.`,
      [b*b+a*a,a+c,(a+c)**2]);
  }

  function lineConditional(r, hard = false) {
    const a=int(r,2,9), b=int(r,2,8), c=int(r,1,8);
    if(hard){
      const d=int(r,2,7), t=int(r,2,6);
      return numeric('Tham số hóa một đường thẳng rồi chọn điểm theo hiệu hai tọa độ',
        `Đường thẳng đi qua $A(${a};${b};${c})$ và $B(${a+d};${b+d+1};${c+2})$. Tìm tọa độ $z$ của điểm trên đường thẳng có $y-x=${b-a+t}$.`,
        c+2*t,
        `Từ vectơ chỉ phương $(${d};${d+1};2)$, với tham số $s$ ta có $y-x=${b-a}+s$ và $z=${c}+2s$. Điều kiện cho $s=${t}$, nên $z=${c+2*t}$.`,
        [c+t,c-2*t,2*t]);
    }
    const t=int(r,2,7);
    return numeric('Dùng một tọa độ làm mốc để đọc điểm từ phương trình tham số',
      `Một đường thẳng có phương trình $\\begin{cases}x=${a}+2t,\\\\ y=${b}+3t,\\\\ z=${c}-t.\\end{cases}$ Điểm trên đường thẳng có tung độ $${b+3*t}$. Tính tổng hoành độ và tọa độ $z$ của điểm này.`,
      a+c+t,
      `Từ $${b}+3t=${b+3*t}$ có $t=${t}$. Hai tọa độ cần cộng là $${a+2*t}$ và $${c-t}$, cho tổng $${a+c+t}$.`,
      [a+c,a+c+2*t,a+c-t]);
  }

  function asymptoteTriangle(r) {
    const h=int(r,2,9), k=int(r,2,7), a=int(r,2,8);
    return numeric('Tìm hệ số từ diện tích tam giác do hai tiệm cận và một trục tạo thành',
      `Đồ thị $y=-mx+${h*k}+${f(a,'x-'+h)}$, với $m\\gt0$, có hai đường tiệm cận. Hai tiệm cận và trục $Oy$ tạo thành tam giác diện tích $${f(k*h*h,2)}$. Tìm $m$.`,
      k,
      `Tiệm cận đứng là $x=${h}$; tiệm cận xiên có phương trình $y=-mx+${h*k}$. Tam giác có hai cạnh vuông dài $${h}$ và $m\\cdot ${h}$, nên diện tích bằng $m\\cdot ${h*h}/2$. Cho bằng $${f(k*h*h,2)}$ suy ra $m=${k}$.`,
      [h,k*h,k+a]);
  }

  return {
    'g11/trig-formulas': { VD: cosineQuotient, VDC: r=>cosineQuotient(r,true) },
    'g11/volumes': { VD: nestedVolumes, VDC: r=>nestedVolumes(r,true) },
    'g11/function-limits': { VDC: shiftedLimit },
    'g12/coordinate-system-space': { VD: orthogonalPoints, VDC: r=>orthogonalPoints(r,true) },
    'g12/line-equation-space': { VD: lineConditional, VDC: r=>lineConditional(r,true) },
    'g12/asymptotes': { VDC: asymptoteTriangle }
  };
};
