'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function logIntersection(r, hard = false) {
    const base=int(r,2,5), k=int(r,1,4), p=int(r,2,8), gap=int(r,2,6);
    const scale=base**k;
    if (hard) {
      const a=p*(1+scale)+gap;
      return numeric('Tìm giao điểm hai đồ thị lôgarit có miền xác định giao nhau',
        `Hai đồ thị $y=\\log_{${base}}(x-${gap})+${k}$ và $y=\\log_{${base}}(${a}-x)$ cắt nhau tại $P$. Tính hoành độ của $P$.`,
        gap+p,
        `Trên miền $${gap}\\lt x\\lt${a}$, viết $${k}=\\log_{${base}}${scale}$. Hai tung độ bằng nhau khi $${scale}(x-${gap})=${a}-x$. Giải phương trình được $x=${gap+p}$, thỏa điều kiện xác định.`,
        [p,gap, a-p]);
    }
    const a=p+gap;
    return numeric('Đọc giá trị của hàm mũ sau phép tịnh tiến theo hai trục',
      `Cho $f(x)=${base}^{x-${a}}-${p}$. Tính $f(${a+k})$.`,
      scale-p,
      `Tại $x=${a+k}$, số mũ bằng $${k}$. Do đó $f(${a+k})=${base}^{${k}}-${p}=${scale-p}$.`,
      [scale+p, scale, base*a-p]);
  }

  function overlappingGroups(r, hard = false) {
    const a=int(r,3,9), b=int(r,2,8), c=int(r,2,7), outside=int(r,2,9);
    if (hard) {
      const ac=int(r,1,4), bc=int(r,1,5), ab=int(r,1,5), triple=int(r,1,4);
      const n=a+b+c+ac+bc+ab+triple+outside;
      const hits=a+b+c;
      const {n:numerator,d:denominator}=Q(hits,n);
      return numeric('Tách xác suất chỉ chọn một hoạt động từ hợp và ba giao',
        `Có $${n}$ học sinh. Gọi A, B, C là ba câu lạc bộ. Có $${n-outside}$ em tham gia ít nhất một câu lạc bộ. Số em tham gia cả A và B, cả A và C, cả B và C lần lượt là $${ab+triple}$, $${ac+triple}$ và $${bc+triple}$; trong mỗi số có tính $${triple}$ em tham gia cả ba. Chọn ngẫu nhiên một học sinh. Xác suất em đó chỉ tham gia đúng một câu lạc bộ là phân số tối giản $m/n$. Tính $m+n$.`,
        numerator+denominator,
        `Loại những em tham gia cả ba khỏi từng số đếm theo cặp, còn $${ab},${ac},${bc}$ em tham gia đúng từng cặp. Số em tham gia đúng một câu lạc bộ bằng $${n-outside}-${ab}-${ac}-${bc}-${triple}=${hits}$. Xác suất là $${f(hits,n)}=${f(numerator,denominator)}$, cho $m+n=${numerator+denominator}$.`,
        [n, n+hits+1, denominator]);
    }
    const n=a+b+c+outside, wins=a+b+c;
    const {n:numerator,d:denominator}=Q(wins,n);
    return numeric('Tính xác suất của hợp hai biến cố chồng lấn',
      `Trong một lớp $${n}$ học sinh, $${a+c}$ em thích đọc sách, $${b+c}$ em thích vẽ và $${c}$ em thích cả hai. Chọn ngẫu nhiên một học sinh. Xác suất em ấy thích ít nhất một trong hai hoạt động là phân số tối giản $m/n$. Tính $m+n$.`,
      numerator+denominator,
      `Cộng hai số đếm rồi trừ $${c}$ em đã bị tính hai lần, được $${a+c}+${b+c}-${c}=${wins}$. Xác suất là $${f(wins,n)}=${f(numerator,denominator)}$, nên $m+n=${numerator+denominator}$.`,
      [n, n+wins+1, denominator]);
  }

  function projectedSlices(r) {
    const a=int(r,2,7), b=int(r,2,6), p=int(r,2,5), q=p+int(r,1,4);
    const size=a*q*q*b;
    return numeric('Tìm diện tích phần còn lại trong ảnh chiếu nhờ tỉ số trên hai cạnh',
      `Tam giác $ABC$ được chiếu song song lên một mặt phẳng thành tam giác không suy biến $A'B'C'$ có diện tích $${size}$ cm². Điểm $M,N$ lần lượt thuộc $AB,AC$ và $AM:AB=AN:AC=${p}:${q}$. Tính diện tích hình chiếu của tứ giác $MBCN$.`,
      a*b*(q*q-p*p),
      `Phép chiếu bảo toàn tỉ số trên cùng đường thẳng, nên $A'M':A'B'=A'N':A'C'=${p}:${q}$. Hai tam giác chiếu $A'M'N'$ và $A'B'C'$ đồng dạng với tỉ số $${p}:${q}$, cho tỉ số diện tích $${p*p}:${q*q}$. Phần ảnh chiếu cần tìm có diện tích $${size}-${a*b*p*p}=${a*b*(q*q-p*p)}$ cm².`,
      [a*b*p*p,a*b*(q-p), a*b*(q*q+p*p)]);
  }

  function groupedInterquartile(r, hard = false) {
    const start=int(r,3,14), w=3*int(r,2,6), k=int(r,2,8);
    if (hard) {
      const second=start+w, third=start+3*w, fourth=start+4*w;
      return numeric('Suy bề rộng khoảng từ khoảng tứ phân vị và vị trí nội suy',
        `Một mẫu có ba nhóm liên tiếp, với đầu mút đầu tiên là $${start}$. Bề rộng ba nhóm theo thứ tự là $h,2h,h$. Tần số là $${2*k},${3*k},${3*k}$. Khoảng tứ phân vị của mẫu bằng $${7*w/3}$. Tìm đầu mút phải của nhóm cuối.`,
        fourth,
        `Cỡ mẫu là $${8*k}$. Vị trí $Q_1$ là $${2*k}$, đúng ranh giới giữa nhóm đầu và nhóm thứ hai, nên $Q_1=${start}+h$. Vị trí $Q_3$ là $${6*k}$, sau $${5*k}$ số của hai nhóm đầu, tức đi được $1/3$ chiều rộng nhóm cuối. Vậy $Q_3=${start}+3h+h/3$. Khoảng tứ phân vị bằng $7h/3=${7*w/3}$, nên $h=${w}$. Đầu mút phải là $${start}+4\\cdot${w}=${fourth}$.`,
        [third, second, fourth+w]);
    }
    return numeric('Đọc khoảng biến thiên sau khi bỏ nhóm ở một đầu mẫu',
      `Mẫu ghép nhóm có bốn khoảng liền nhau, cùng bề rộng $${w}$, bắt đầu tại $${start}$. Cả bốn nhóm đều có số liệu. Bỏ toàn bộ số liệu thuộc nhóm đầu tiên. Tính khoảng biến thiên của mẫu ghép nhóm còn lại.`,
      3*w,
      `Mẫu còn lại bắt đầu tại $${start+w}$ và có đầu mút cuối $${start+4*w}$. Khoảng biến thiên của mẫu ghép nhóm là hiệu hai đầu mút, bằng $${3*w}$.`,
      [4*w, 2*w, start+3*w]);
  }

  function scoreChange(r, hard = false) {
    const points=[0,10,25,50,100];
    const a=int(r,0,3), b=int(r,0,3), c=int(r,0,3), d=int(r,0,3);
    const initial=[a,b,c,d];
    const gains=initial.map(n=>points[n+1]-points[n]);
    const rules='Phần đúng/sai có bốn câu, mỗi câu có bốn ý. Đúng $0,1,2,3,4$ ý trong một câu thì được lần lượt $0,10,25,50,100$ đơn vị điểm.';
    if (hard) {
      const pairs=gains.flatMap((g,i)=>gains.slice(i+1).map(h=>g+h));
      const target=pairs[int(r,0,pairs.length-1)];
      const hits=pairs.filter(value=>value===target).length;
      return numeric('Đếm số cách sửa hai câu để đạt một mức tăng điểm đã cho',
        rules + ` Lúc đầu số ý đúng ở bốn câu lần lượt là $${initial.join(', ')}$. Thí sinh chọn hai câu khác nhau và sửa đúng thêm một ý ở mỗi câu đó. Có bao nhiêu cách chọn hai câu để điểm tăng đúng $${target}$ đơn vị?`,
        hits,
        `Nếu sửa thêm một ý ở từng câu, mức tăng lần lượt là $${gains.join(', ')}$. Theo thứ tự cặp câu $(1;2),(1;3),(1;4),(2;3),(2;4),(3;4)$, các mức tăng là $${pairs.join(', ')}$. Có $${hits}$ cặp cho mức $${target}$.`,
        [hits+1, 6, Math.max(0,hits-1)]);
    }
    return numeric('Tính phần điểm tăng khi sửa thêm một ý ở hai câu',
      rules + ` Số ý đúng ban đầu lần lượt là $${initial.join(', ')}$. Thí sinh sửa đúng thêm một ý ở câu thứ nhất và một ý ở câu thứ ba. Điểm tăng bao nhiêu đơn vị?`,
      gains[0]+gains[2],
      `Điểm tăng ở câu thứ nhất là $${points[a+1]}-${points[a]}=${gains[0]}$. Điểm tăng ở câu thứ ba là $${points[c+1]}-${points[c]}=${gains[2]}$. Tổng mức tăng là $${gains[0]+gains[2]}$.`,
      [gains[0],points[a+1]+points[c+1],gains[0]+gains[1]]);
  }

  function parallelMidplane(r) {
    const a=int(r,2,7), b=int(r,2,8), c=int(r,2,7), x=int(r,2,8), t=int(r,2,7);
    const mid=a*x, shift=Math.min(t,mid-1), low=mid-shift, high=mid+shift;
    return numeric('Tìm mặt phẳng cách đều hai mặt phẳng song song',
      `Trong hệ $Oxyz$, hai mặt phẳng song song có phương trình $${a}x+${b}y-${c}z=${low}$ và $${a}x+${b}y-${c}z=${high}$. Mặt phẳng song song với cả hai và cách đều chúng cắt trục $Ox$ ở $M$. Tính hoành độ của $M$.`,
      x,
      `Mặt phẳng cần tìm có cùng pháp tuyến, dạng $${a}x+${b}y-${c}z=d$. Vì mẫu số trong công thức khoảng cách chung bằng độ dài pháp tuyến, điều kiện cách đều cho $|d-${low}|=|d-${high}|$. Suy ra $d=(${low}+${high})/2=${mid}$. Trên $Ox$, ta có $y=z=0$, nên hoành độ là $${mid}:${a}=${x}$.`,
      [mid, x+t, 2*x]);
  }

  return {
    'g11/exp-log-functions': { VD: logIntersection, VDC: (r) => logIntersection(r,true) },
    'g11/addition-rule': { VD: overlappingGroups, VDC: (r) => overlappingGroups(r,true) },
    'g11/parallel-projection': { VDC: projectedSlices },
    'g12/grouped-range-iqr': { VD: groupedInterquartile, VDC: (r) => groupedInterquartile(r,true) },
    'g12/exam-format-strategy': { VD: scoreChange, VDC: (r) => scoreChange(r,true) },
    'g12/plane-equation': { VDC: parallelMidplane }
  };
};

