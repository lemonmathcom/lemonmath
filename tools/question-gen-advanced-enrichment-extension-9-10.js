'use strict';

module.exports = function ({ int, pick, numeric }) {
  function examRoots(r, hard = false) {
    const a = int(r, 2, 8), b = a+int(r, 2, 7), step = int(r, 2, 6);
    if (hard) {
      const intercept = a*b, slope = a+b;
      return numeric('Giải bất phương trình từ vị trí tương đối của đường thẳng và parabol',
        `Cho parabol $y=x^2$ và đường thẳng $y=${slope}x-${intercept}$. Có bao nhiêu hoành độ nguyên mà điểm trên parabol nằm thấp hơn điểm cùng hoành độ trên đường thẳng?`,
        b-a-1,
        `Điểm trên parabol thấp hơn khi $x^2-${slope}x+${intercept}\\lt0$, tức $(x-${a})(x-${b})\\lt0$. Hai nhân tử trái dấu đúng khi $${a}\\lt x\\lt ${b}$. Có $${b}-${a}-1=${b-a-1}$ số nguyên.`,
        [b-a,b-a+1,a+b-1]);
    }
    const n = a*b;
    return numeric('Tìm số lớn hơn từ tích hai số dương và độ chênh đã biết',
      `Hai số nguyên dương có tích $${n}$ và số lớn hơn số nhỏ $${b-a}$ đơn vị. Tìm số lớn.`,
      b,
      `Gọi số nhỏ là $x$. Phương trình $x(x+${b-a})=${n}$ rút gọn thành $(x-${a})(x+${b})=0$. Vì $x$ dương, $x=${a}$, nên số lớn là $${b}$.`,
      [a,b+step,a+step]);
  }

  function factorial(n) {
    let value = 1;
    for (let i = 2; i <= n; i++) value *= i;
    return value;
  }

  function paths(x, y) {
    return factorial(x+y)/(factorial(x)*factorial(y));
  }

  function orderedConference(r) {
    const a = int(r, 4, 10), b = int(r, 4, 9);
    return numeric('Đếm cách lập thứ tự trình bày khi hai nhóm giữ thứ tự riêng',
      `Một nhóm có $${a}$ bài thuyết trình, nhóm kia có $${b}$ bài. Mỗi nhóm đã có thứ tự trình bày cố định. Có bao nhiêu cách trộn lịch để giữ đúng thứ tự riêng của cả hai nhóm?`,
      paths(a,b),
      `Chọn $${a}$ vị trí trong $${a+b}$ vị trí cho nhóm thứ nhất. Khi đã chọn, cả hai nhóm được điền vào vị trí của mình theo thứ tự cố định. Do đó có $\\binom{${a+b}}{${a}}=${paths(a,b)}$ lịch.`,
      [a*b,a+b,2*paths(a,b)]);
  }

  function roundTable(r) {
    const n = int(r, 7, 10), gap = int(r, 2, Math.floor((n-1)/2));
    const blocked = gap===2 ? 3 : 4, available = n-2-blocked;
    return numeric('Cố định một chỗ ngồi quanh bàn tròn rồi đếm vị trí theo hai ràng buộc',
      `Xếp $${n}$ học sinh phân biệt quanh bàn tròn. Các cách chỉ khác nhau do xoay bàn tính là một. Trên cung ngắn hơn giữa chỗ An và Bình có đúng $${gap-1}$ chỗ ngồi ở giữa. Chi không được ngồi cạnh An hoặc Bình. Có bao nhiêu cách xếp?`,
      2*available*factorial(n-3),
      `Cố định chỗ An. Bình có hai vị trí cách An $${gap}$ bước, một theo mỗi chiều. Với mỗi vị trí Bình, loại hai chỗ của An và Bình cùng các chỗ kề ít nhất một trong hai người. Có $${blocked}$ chỗ kề bị loại${gap===2 ? ' vì hai người có một chỗ kề chung' : ' vì hai người không có chỗ kề chung'}. Chi còn $${available}$ lựa chọn. Xếp $${n-3}$ bạn còn lại vào các chỗ còn trống, được $2\\cdot ${available}\\cdot (${n}-3)!=${2*available*factorial(n-3)}$.`,
      [available*factorial(n-3),2*(n-2)*factorial(n-3),2*available*factorial(n-2)]);
  }

  function exactWaypoint(r) {
    const a = int(r, 1, 4), p = int(r, 1, 3), q = int(r, 1, 4);
    const x = a+1+p, y = 2+q;
    const viaA = paths(a,1)*paths(p+1,q+1);
    const viaB = paths(a+1,2)*paths(p,q);
    const both = paths(a,1)*paths(1,1)*paths(p,q);
    return numeric('Đếm đường đi qua đúng một trong hai điểm bằng cách loại giao hai lần',
      `Trên lưới tọa độ nguyên, mỗi bước chỉ được sang phải hoặc lên trên một đơn vị. Đi từ $(0;0)$ đến $(${x};${y})$, có bao nhiêu đường đi qua đúng một trong hai điểm $A(${a};1)$ và $B(${a+1};2)$?`,
      viaA+viaB-2*both,
      `Một đoạn có $u$ bước phải và $v$ bước lên được đếm bằng $\\binom{u+v}{u}$, vì chỉ cần chọn vị trí các bước phải. Nhân số cách cho từng chặng, có $${viaA}$ đường qua $A$ và $${viaB}$ đường qua $B$. Có $${both}$ đường qua cả hai, bắt buộc qua $A$ trước $B$. Bỏ hai lượt đếm cho nhóm đó để được $${viaA}+${viaB}-2\\cdot ${both}=${viaA+viaB-2*both}$.`,
      [viaA+viaB,viaA+viaB-both,both]);
  }

  function mealBundles(r) {
    const mains = int(r, 4, 9), sides = int(r, 4, 8), drinks = int(r, 3, 7);
    const spicy = int(r, 1, mains-1), cold = int(r, 1, drinks-1);
    const shared = int(r, 1, sides-2);
    return numeric('Dùng quy tắc nhân cho ba thành phần khi hai điều kiện cấm giao nhau',
      `Chọn một món chính trong $${mains}$ món, một món phụ trong $${sides}$ món và một đồ uống trong $${drinks}$ loại. Có $${spicy}$ món chính cay, $${cold}$ đồ uống lạnh và $${shared}$ món phụ cần tránh. Không được ghép món chính cay với đồ uống lạnh, cũng không được ghép đồ uống lạnh với món phụ cần tránh. Có bao nhiêu suất hợp lệ?`,
      mains*sides*(drinks-cold)+(mains-spicy)*(sides-shared)*cold,
      `Nếu đồ uống không lạnh, hai món được chọn tùy ý, có $${mains*sides*(drinks-cold)}$ suất. Nếu đồ uống lạnh, phải chọn trong $${mains-spicy}$ món chính không cay và $${sides-shared}$ món phụ phù hợp, có $${(mains-spicy)*(sides-shared)*cold}$ suất. Cộng hai trường hợp được $${mains*sides*(drinks-cold)+(mains-spicy)*(sides-shared)*cold}$.`,
      [mains*sides*drinks,(mains-spicy)*(sides-shared)*drinks,mains*sides*(drinks-cold)]);
  }

  return {
    'g9/practice-paper-grade10-1': { VD: examRoots, VDC: r=>examRoots(r,true) },
    'g10/permutations-combinations': { VD: orderedConference, VDC: r=>pick(r,[roundTable,exactWaypoint])(r) },
    'g10/counting-rules': { VDC: mealBundles }
  };
};
