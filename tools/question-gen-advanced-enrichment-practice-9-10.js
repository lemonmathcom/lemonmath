'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  const chooseTwo = n => n*(n-1)/2;
  const factorial = n => {
    let result = 1;
    for (let i=2; i<=n; i++) result *= i;
    return result;
  };

  function examLines(r, hard = false) {
    const a = int(r, 3, 10), b = a+int(r, 2, 7), c = int(r, 2, 8);
    if (hard) {
      return numeric('Xác định hệ số đường thẳng từ diện tích tam giác chắn trên hai trục',
        `Đường thẳng $y=-kx+${a*b}$, với $k\\gt0$, cùng hai trục tọa độ tạo thành tam giác có diện tích $${a*b*b/2}$ đơn vị diện tích. Tìm $k$.`,
        a,
        `Cạnh trên trục tung dài $${a*b}$. Gọi cạnh trên trục hoành là $u$. Từ công thức diện tích, $u=2\\cdot ${a*b*b/2}:${a*b}=${b}$. Vì điểm $(${b};0)$ thuộc đường thẳng, ta có $k=${a*b}:${b}=${a}$.`,
        [b,a*b,a+b]);
    }
    return numeric('Tìm khoảng cách giữa hai giao điểm trên trục tọa độ bằng định lí Pythagore',
      `Đường thẳng $y=-${a}x+${a*c}$ cắt trục hoành ở $A$ và trục tung ở $B$. Tính $AB^2$.`,
      c*c+(a*c)**2,
      `Ta có $A(${c};0)$ và $B(0;${a*c})$. Áp dụng định lí Pythagore, $AB^2=${c}^2+${a*c}^2=${c*c+(a*c)**2}$.`,
      [(a*c)**2,c*c,(a*c+c)**2]);
  }

  function lineChord(r) {
    const [a,b,c]=pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41],[12,35,37]]);
    const k=int(r,2,7);
    return numeric('Tính độ dài dây cắt bằng khoảng cách từ tâm đến đường thẳng',
      `Đường thẳng $d$ cách tâm $O$ của đường tròn bán kính $${c*k}$ cm một khoảng $${a*k}$ cm. $d$ cắt đường tròn tại $A,B$. Tính $AB$ theo cm.`,
      2*b*k,
      `Hạ $OH$ vuông góc $d$. Đường vuông góc từ tâm đi qua trung điểm dây. Do đó $AH=\\sqrt{${(c*k)**2}-${(a*k)**2}}=${b*k}$ cm, nên $AB=${2*b*k}$ cm.`,
      [b*k,2*a*k,2*c*k]);
  }

  function sameClubRoles(r) {
    const a = int(r, 4, 9), b = int(r, 4, 10);
    return numeric('Dùng chỉnh hợp khi hai chức vụ phải lấy từ cùng một nhóm',
      `Một câu lạc bộ có $${a}$ học sinh lớp 10A và $${b}$ học sinh lớp 10B. Chọn một đội trưởng và một thư ký, là hai học sinh khác nhau và cùng lớp. Có bao nhiêu cách chọn?`,
      a*(a-1)+b*(b-1),
      `Chọn cả hai từ 10A có $${a}(${a}-1)$ cách vì hai vai trò khác nhau. Tương tự 10B có $${b}(${b}-1)$ cách. Cộng hai trường hợp được $${a*(a-1)+b*(b-1)}$.`,
      [2*a*b,chooseTwo(a)+chooseTwo(b),(a+b)*(a+b-1)]);
  }

  function forbiddenNeighbours(r) {
    const n=int(r,6,9), pairs=int(r,2,3);
    const both = 4*chooseTwo(pairs)*factorial(n-2), triple = pairs===3 ? 8*factorial(n-3) : 0;
    const all=factorial(n), singles=2*pairs*factorial(n-1), answer=all-singles+both-triple;
    return numeric('Dùng nguyên lý bù trừ để loại các cặp ngồi cạnh nhau',
      `Xếp $${n}$ học sinh phân biệt vào một hàng. Có $${pairs}$ cặp học sinh được chỉ định, các cặp không chung người. Hai bạn trong mỗi cặp không được ngồi cạnh nhau. Có bao nhiêu cách xếp?`,
      answer,
      `Có $${all}$ hoán vị. Với một cặp ngồi cạnh, gộp thành một khối có hai thứ tự bên trong. Tổng số lượt vi phạm từng cặp là $${pairs}\\cdot2\\cdot(${n}-1)!=${singles}$. Với hai cặp cùng ngồi cạnh, có bốn thứ tự bên trong hai khối, cho tổng theo các cặp điều kiện là $${both}$. ${pairs===3 ? 'Nếu cả ba cặp cùng ngồi cạnh thì có $2^3\\cdot('+n+'-3)!='+triple+'$ cách.' : 'Chỉ có hai điều kiện cấm nên không có giao ba điều kiện.'} Áp dụng nguyên lý bù trừ được $${all}-${singles}+${both}-${triple}=${answer}$.`,
      [all-singles,all-singles+both+1,all]);
  }

  function crossClubCommittee(r) {
    const a=int(r,4,8), b=int(r,4,9);
    const unrestricted=chooseTwo(a)*chooseTwo(b), forbidden=(a-1)*(b-1);
    return numeric('Kết hợp tổ hợp và phân vai khi hai người cụ thể không được cùng vào tổ',
      `Nhóm thiết kế có $${a}$ người, nhóm truyền thông có $${b}$ người, mỗi người chỉ thuộc một nhóm. Chọn một tổ gồm đúng hai người từ mỗi nhóm. Linh thuộc nhóm thiết kế và Nam thuộc nhóm truyền thông không được cùng vào tổ. Sau khi chọn, chỉ định một trong hai người truyền thông làm thư ký. Có bao nhiêu cách?`,
      2*(unrestricted-forbidden),
      `Nếu bỏ ràng buộc về Linh và Nam thì có $\\binom{${a}}{2}\\binom{${b}}{2}=${unrestricted}$ tổ. Nếu cả Linh và Nam có mặt thì mỗi nhóm còn chọn đúng một người, cho $${a-1}\\cdot ${b-1}=${forbidden}$ tổ cần loại. Mỗi tổ hợp lệ có $2$ cách chọn thư ký, nên tổng là $2(${unrestricted}-${forbidden})=${2*(unrestricted-forbidden)}$.`,
      [unrestricted-forbidden,2*unrestricted,2*unrestricted-forbidden]);
  }

  function schedules(r, hard = false) {
    const a=int(r,3,8),b=int(r,3,9),c=int(r,2,6);
    if (hard) {
      const d=int(r,2,6);
      return numeric('Tách trường hợp theo địa điểm có số cách chọn giờ khác nhau',
        `Một chuyến tham quan chọn một trong $${a}$ bảo tàng hoặc $${b}$ công viên. Với bảo tàng có $${c}$ giờ phù hợp, còn với công viên có $${d}$ giờ phù hợp. Mỗi phương án chọn thêm một trong hai loại vé. Có bao nhiêu phương án khác nhau?`,
        2*(a*c+b*d),
        `Nhóm bảo tàng có $${a}\\cdot ${c}\\cdot2$ phương án, nhóm công viên có $${b}\\cdot ${d}\\cdot2$. Hai nhóm rời nhau, cho tổng $${2*(a*c+b*d)}$.`,
        [a*c+b*d,2*(a+b)*(c+d),2*(a*c+b*c)]);
    }
    return numeric('Dùng quy tắc nhân sau khi một lựa chọn theo cặp bị loại',
      `Một suất ăn gồm một món chính trong $${a}$ món, một món phụ trong $${b}$ món và một đồ uống trong $${c}$ loại. Chỉ có một cặp món chính và món phụ không được đặt cùng nhau. Có bao nhiêu suất ăn hợp lệ?`,
      (a*b-1)*c,
      `Có $${a*b}$ cặp món trước khi loại. Bỏ một cặp không hợp lệ, mỗi cặp còn lại có $${c}$ cách chọn đồ uống. Tổng là $(${a*b}-1)\\cdot ${c}=${(a*b-1)*c}$.`,
      [a*b*c-1,a*b*c,(a-1)*b*c]);
  }

  function pointRegion(r) {
    const a=int(r,3,7),b=int(r,3,8),s=int(r,1,3);
    const cells=Array.from({length:a+1},(_,x)=>Math.max(0,Math.min(b,a+s-x)-Math.max(0,s-x)+1));
    const total=cells.reduce((x,y)=>x+y,0);
    return numeric('Đếm các điểm nguyên trong miền hình chữ nhật bị cắt bởi hai đường thẳng',
      `Có bao nhiêu cặp số nguyên $(x;y)$ thỏa $0\\le x\\le ${a}$, $0\\le y\\le ${b}$ và $${s}\\le x+y\\le ${a+s}$?`,
      total,
      `Với mỗi hoành độ nguyên $x$, tung độ chạy từ $\\max(0,${s}-x)$ đến $\\min(${b},${a+s}-x)$. Khi $x$ tăng từ $0$ đến $${a}$, số lựa chọn lần lượt là $${cells.join(',')}$, tổng $${total}$.`,
      [(a+1)*(b+1),total+1,total-1]);
  }

  function statementCount(r) {
    const a=int(r,2,7), b=int(r,3,8), t=int(r,2,7), n=a*b+t;
    const total=Math.floor(n/a), upper=Math.floor((n-t)/a), common=total-upper;
    return numeric('Đếm các giá trị làm mệnh đề tương đương sai bằng hai nhóm không giao nhau',
      `Với mỗi số nguyên $x$ từ $1$ đến $${n}$, xét mệnh đề “$x$ chia hết cho $${a}$ khi và chỉ khi $x\\gt ${n-t}$”. Có bao nhiêu giá trị của $x$ làm mệnh đề sai?`,
      total+t-2*common,
      `Mệnh đề tương đương sai khi đúng một vế đúng. Có $${total}$ bội của $${a}$ và $${t}$ số lớn hơn $${n-t}$. Có $${common}$ số thỏa cả hai vế, nên số chỉ thỏa một vế là $${total}+${t}-2\\cdot ${common}=${total+t-2*common}$.`,
      [total+t,total+t-common,common]);
  }

  function orthogonalProjection(r, hard = false) {
    const a=int(r,2,9),b=int(r,2,7),c=int(r,3,9);
    if (hard) {
      const p=int(r,-4,6), component=a-p;
      return numeric('Tìm tham số sao cho một đoạn thẳng vuông góc với vectơ đã cho',
        `Cho $A(${a};${b})$, $B(x;${b+c})$ và vectơ $\\vec v=(${c};${component})$. Tìm $x$ để $\\overrightarrow{AB}\\perp\\vec v$.`,
        p,
        `Ta có $\\overrightarrow{AB}=(x-${a};${c})$. Tích vô hướng với $\\vec v$ bằng $${c}(x-${a})+(${component})\\cdot ${c}=${c}(x-(${p}))$. Vì $${c}\\ne0$, điều kiện vuông góc cho $x=${p}$.`,
        [a,b,p+1]);
    }
    return numeric('Tính tích vô hướng của một vectơ tổng với một vectơ đã cho',
      `Cho $\\vec u=(${a};-${b})$, $\\vec v=(${b};${c})$. Tính $(\\vec u+\\vec v)\\cdot\\vec u$.`,
      a*(a+b)-b*(c-b),
      `Cộng tọa độ được $\\vec u+\\vec v=(${a+b};${c-b})$. Nhân từng cặp tọa độ và cộng, được $${a+b}\\cdot ${a}-${b}\\cdot (${c-b})=${a*(a+b)-b*(c-b)}$.`,
      [a*a+b*b,a*b-b*c,a*(a+b)+b*(c-b)]);
  }

  return {
    'g9/practice-paper-grade10-1': { VD: examLines, VDC: r=>examLines(r,true) },
    'g9/line-circle-positions': { VD: lineChord },
    'g10/permutations-combinations': { VD: sameClubRoles, VDC: r=>pick(r,[forbiddenNeighbours,crossClubCommittee])(r) },
    'g10/counting-rules': { VD: schedules, VDC: r=>schedules(r,true) },
    'g10/systems-linear-inequalities': { VDC: pointRegion },
    'g10/statements': { VDC: statementCount },
    'g10/dot-product': { VD: orthogonalProjection, VDC: r=>orthogonalProjection(r,true) }
  };
};
