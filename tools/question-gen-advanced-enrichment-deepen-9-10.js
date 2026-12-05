'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function bounds(r, hard = false) {
    const a=int(r,3,12), b=int(r,2,9), u=int(r,1,7);
    if(hard){
      const n=a*b+u;
      return numeric('Tìm hệ số nguyên nhỏ nhất để hai cận tuyến tính đúng với cả một đoạn',
        `Tìm số nguyên $m$ nhỏ nhất sao cho $mx\\ge ${n}$ với mọi $x$ trong đoạn $[${a};${a+u}]$.`,
        Math.ceil(n/a),
        `Vì đoạn có đầu trái $${a}\\gt0$ và vế phải dương, $m$ phải dương. Khi đó $mx$ nhỏ nhất tại $x=${a}$. Điều kiện tương đương $m\\ge ${f(n,a)}$, nên số nguyên nhỏ nhất là $${Math.ceil(n/a)}$.`,
        [b, n,Math.ceil(n/a)+1]);
    }
    return numeric('Tìm cận trên đạt được sau khi đổi dấu và tịnh tiến một khoảng',
      `Cho $-${a}\\le x\\le ${b}$. Giá trị lớn nhất của $${u}-2x$ bằng bao nhiêu?`,
      u+2*a,
      `Nhân bất đẳng thức $x\\ge-${a}$ với $-2$ phải đổi chiều, được $-2x\\le ${2*a}$. Cộng $${u}$ cho cận trên $${u+2*a}$, đạt được tại $x=-${a}$.`,
      [u+2*b,u-2*b,u+a]);
  }

  function examWork(r, hard = false) {
    const a=int(r,2,9), b=int(r,3,10), k=int(r,2,7);
    if(hard){
      const hours=a+b;
      return numeric('Lập phương trình năng suất từ một ca làm chung và một ca làm riêng',
        `Máy A và B cùng làm được $${hours*k}$ sản phẩm trong một giờ. Nếu A chạy riêng $${b}$ giờ và B chạy riêng $${a+b}$ giờ thì hai máy làm được $${(a*b+b*hours)*k}$ sản phẩm. Tính số sản phẩm A làm trong một giờ.`,
        a*k,
        `Gọi năng suất mỗi giờ của A là $x$, của B là $${hours*k}-x$. Khi làm riêng theo hai thời lượng, $${b}x+${hours}(${hours*k}-x)=${(a*b+b*hours)*k}$. Rút gọn được $${a}x=${a*a*k}$, nên $x=${a*k}$.`,
        [b*k,hours*k,k]);
    }
    return numeric('Đọc hệ số góc của đường thẳng qua hai điểm rồi tính một giá trị',
      `Đường thẳng $y=mx+n$ đi qua $(0;${a})$ và $(${k};${a+b*k})$. Tính tung độ ứng với $x=${k+2}$.`,
      a+b*(k+2),
      `Khi hoành độ tăng $${k}$ thì tung độ tăng $${b*k}$, nên hệ số góc là $${b}$. Tung độ tại $0$ bằng $${a}$, do đó tại $${k+2}$ tung độ là $${a}+${b}\\cdot ${k+2}=${a+b*(k+2)}$.`,
      [b*(k+2),a+b*k,a+k+2]);
  }

  const factorial = n => {
    let result=1;
    for(let i=2;i<=n;i++) result*=i;
    return result;
  };
  const choose = (n,k) => k>n ? 0 : factorial(n)/(factorial(k)*factorial(n-k));

  function chooseAwards(r) {
    const n=int(r,6,13), k=int(r,2,4);
    return numeric('Tách bước chọn người nhận giải và bước trao một giải đặc biệt',
      `Trong $${n}$ bạn, chọn đúng $${k}$ bạn nhận giải. Một bạn trong nhóm nhận thêm danh hiệu đặc biệt. Có bao nhiêu kết quả khác nhau?`,
      k*choose(n,k),
      `Chọn nhóm không phân thứ tự có $\\binom{${n}}{${k}}=${choose(n,k)}$ cách. Mỗi nhóm có $${k}$ cách chọn bạn nhận danh hiệu đặc biệt. Nhân hai số được $${k*choose(n,k)}$.`,
      [choose(n,k),n*choose(n,k),k*n]);
  }

  function repeatedBookTypes(r) {
    const a=int(r,2,4), b=int(r,2,4), c=int(r,2,4), n=a+b+c;
    const all=factorial(n)/(factorial(a)*factorial(b)*factorial(c));
    const ends=2*factorial(n-2)/(factorial(a-1)*factorial(b-1)*factorial(c));
    return numeric('Đếm hoán vị có phần tử lặp sau khi cố định hai đầu thuộc hai loại',
      `Xếp $${a}$ cuốn sách loại A, $${b}$ cuốn loại B và $${c}$ cuốn loại C thành một hàng. Hai cuốn cùng loại giống hệt nhau. Có bao nhiêu cách xếp mà hai đầu hàng là một cuốn A và một cuốn B?`,
      ends,
      `Có $2$ cách chọn thứ tự A, B ở hai đầu. Khi đã chọn, phần giữa có $${n-2}$ vị trí, với số cuốn từng loại lần lượt là $${a-1},${b-1},${c}$. Số cách là $2\\cdot ${f('('+(n-2)+')!','('+ (a-1)+')!('+ (b-1)+')!'+c+'!')}=${ends}$.`,
      [ends/2,all,2*all]);
  }

  function digitSets(r) {
    const evens=int(r,3,5), odds=int(r,2,5), k=int(r,3,5), n=evens+odds;
    const arrangements=factorial(k-1)*((evens-1)*choose(n-1,k-1)+choose(n-1,k-1))- (evens-1)*choose(n-2,k-2)*factorial(k-2);
    return numeric('Tách trường hợp chữ số 0 đứng cuối rồi trừ các cách bắt đầu bằng 0',
      `Một tập chữ số có $${evens}$ chữ số chẵn, trong đó có $0$, và $${odds}$ chữ số lẻ. Từ tập đó lập được bao nhiêu số chẵn có đúng $${k}$ chữ số đôi một khác nhau?`,
      arrangements,
      `Nếu tận cùng là $0$, chọn và xếp $${k-1}$ chữ số còn lại từ $${n-1}$ chữ số, được $${choose(n-1,k-1)*factorial(k-1)}$ số. Nếu tận cùng là một số chẵn khác $0$, có $${evens-1}$ lựa chọn. Với mỗi lựa chọn, xếp $${k-1}$ chữ số phía trước theo $${choose(n-1,k-1)*factorial(k-1)}$ cách rồi bỏ $${choose(n-2,k-2)*factorial(k-2)}$ cách mở đầu bằng $0$. Cộng hai trường hợp được $${arrangements}$.`,
      [evens*choose(n-1,k-1)*factorial(k-1),arrangements+1,arrangements-1]);
  }

  function radicalQuadratic(r, hard = false) {
    const a=int(r,2,8), b=a+int(r,2,7), h=int(r,1,8);
    if (hard) {
      const t=a+b, u=a*b;
      return numeric('Đặt căn thức làm ẩn rồi khôi phục hai nghiệm của phương trình ban đầu',
        `Phương trình $x-${h}-${t}\\sqrt{x-${h}}+${u}=0$ có hai nghiệm thực. Tính tổng hai nghiệm.`,
        2*h+a*a+b*b,
        `Đặt $t=\\sqrt{x-${h}}\\ge0$. Phương trình mới là $(t-${a})(t-${b})=0$. Cả hai giá trị $t$ đều hợp lệ. Trả lại $x=${h}+t^2$ thu được tổng $${2*h+a*a+b*b}$.`,
        [a+b+2*h,a*a+b*b,h+a*b]);
    }
    return numeric('Tìm nghiệm dương bằng cách quy phương trình bậc bốn về bậc hai',
      `Tìm nghiệm thực dương của $x^4+${b*b-a*a}x^2-${(a*b)**2}=0$.`,
      a,
      `Đặt $t=x^2$. Ta được $(t-${a*a})(t+${b*b})=0$. Vì $t\\ge0$, chỉ còn $x^2=${a*a}$. Nghiệm dương là $${a}$.`,
      [b,a*a,b*b]);
  }

  function samplingRange(r) {
    const a=int(r,3,7),b=int(r,3,8),c=int(r,2,6), n=a+b+c;
    const fail=choose(n-a,3)+choose(n-b,3)-choose(c,3);
    const all=choose(n,3);
    const {n:top,d}=Q(all-fail,all);
    return numeric('Đếm biến cố đối để chọn được đại diện từ hai nhóm chỉ định',
      `Một hộp có $${a}$ thẻ đỏ, $${b}$ thẻ xanh và $${c}$ thẻ trắng. Rút ngẫu nhiên đồng thời ba thẻ. Xác suất có cả thẻ đỏ lẫn thẻ xanh là phân số tối giản $m/n$. Tính $m+n$.`,
      top+d,
      `Có $${all}$ bộ ba đồng khả năng. Bộ ba thiếu đỏ có $${choose(n-a,3)}$ cách, thiếu xanh có $${choose(n-b,3)}$ cách, thiếu cả hai có $${choose(c,3)}$ cách. Vì thế có $${all}-${fail}=${all-fail}$ bộ hợp lệ. Chia cho $${all}$ và rút gọn được $${f(top,d)}$, nên $m+n=${top+d}$.`,
      [top,d,all]);
  }

  return {
    'g9/inequalities-and-properties': { VD: bounds, VDC: r=>bounds(r,true) },
    'g9/practice-paper-grade10-3': { VD: examWork, VDC: r=>examWork(r,true) },
    'g10/permutations-combinations': { VD: chooseAwards, VDC: r=>pick(r,[repeatedBookTypes,digitSets])(r) },
    'g10/equations-reducible-quadratic': { VD: radicalQuadratic, VDC: r=>radicalQuadratic(r,true) },
    'g10/events-classical-probability': { VDC: samplingRange }
  };
};
