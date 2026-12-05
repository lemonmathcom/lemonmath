'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function examAlgebra(r, hard = false) {
    const a = int(r, 2, 9), b = int(r, 3, 12), k = int(r, 2, 8);
    if (hard) {
      const w = a+k, h = b+k, gain = w*h-a*b;
      return numeric('Dùng hiệu hai diện tích để tìm mức tăng cạnh chung',
        `Một hình chữ nhật có các cạnh $${a}$ m và $${b}$ m. Cả hai cạnh cùng được kéo dài thêm $x$ mét, làm diện tích tăng $${gain}$ m². Hãy tìm $x$.`,
        k,
        `Phần tăng là $(${a}+x)(${b}+x)-${a*b}=x^2+${a+b}x$. Chuyển vế rồi phân tích, ta được $(x-${k})(x+${a+b+k})=0$. Vì $x\\gt0$, mức tăng là $${k}$ m.`,
        [a+b,a+k,b+k]);
    }
    return numeric('Khôi phục số đầu từ trung bình của ba số có khoảng cách khác nhau',
      `Ba số có dạng $x$, $x+${a}$ và $x+${b+k}$. Trung bình cộng của chúng là $${f(3*k+a+b+k,3)}$. Tính $x$.`,
      k,
      `Tổng ba số bằng $${3*k+a+b+k}$. Viết tổng theo ẩn được $3x+${a+b+k}$. Trừ $${a+b+k}$ rồi chia $3$ được $x=${k}$.`,
      [a,b,a+b+k]);
  }

  function circleDistance(r, hard = false) {
    const a = int(r, 2, 9), b = a+int(r, 2, 8);
    if (hard) {
      const x = int(r, 1, 6), y = int(r, 2, 7);
      return numeric('Tính khoảng dịch chuyển giữa hai lần tiếp xúc khi hai tâm tiến lại gần',
        `Hai đường tròn bán kính $${a}$ cm và $${b}$ cm có hai tâm cách nhau $${a+b+x}$ cm. Giữ nguyên một tâm, đưa tâm kia lại gần theo đường nối tâm, đến khi khoảng cách còn $${Math.max(1,b-a-y)}$ cm. Tâm dịch chuyển bao nhiêu cm từ lúc tiếp xúc lần đầu đến lúc tiếp xúc lần thứ hai?`,
        2*a,
        `Hai khoảng cách tiếp xúc là tổng hai bán kính $${a+b}$ cm và hiệu $${b-a}$ cm. Khoảng cách giảm liên tục từ lớn hơn tổng xuống nhỏ hơn hiệu, đi qua tổng trước rồi qua hiệu. Độ dịch chuyển giữa hai lần là $${a+b}-${b-a}=${2*a}$ cm.`,
        [a,b,a+b]);
    }
    const delta = int(r, 2, a);
    return numeric('Xác định khoảng cách và số giao điểm sau khi một đường tròn đổi bán kính',
      `Hai đường tròn bán kính $${a}$ cm và $${b}$ cm đang tiếp xúc ngoài. Giữ nguyên hai tâm và giảm bán kính của đường tròn ban đầu lớn hơn đi $${delta}$ cm. Khoảng cách nhỏ nhất giữa hai đường tròn lúc này bằng bao nhiêu cm?`,
      delta,
      `Khoảng cách hai tâm vẫn là $${a+b}$ cm. Tổng bán kính mới là $${a+b-delta}$ cm, nhỏ hơn khoảng cách hai tâm. Đoạn ngắn nhất trên đường nối hai tâm dài $${a+b}-${a+b-delta}=${delta}$ cm.`,
      [a,b,a+b-delta]);
  }

  function sharpBound(r) {
    const a = int(r, 3, 12), b = int(r, 2, 9), gap = int(r, 2, 8);
    return numeric('Tìm cận dưới sắc nhất cho tổng hai bình phương của các số có hiệu cố định',
      `Hai số thực $x,y$ thỏa $x-y=${2*gap}$. Tìm giá trị nhỏ nhất của $(x-${a})^2+(y-${a})^2+${b}$.`,
      2*gap*gap+b,
      `Đặt $t=y-${a}+${gap}$. Khi đó $y-${a}=t-${gap}$ và $x-${a}=t+${gap}$. Biểu thức bằng $2t^2+${2*gap*gap+b}$, nên ít nhất bằng $${2*gap*gap+b}$. Dấu bằng đạt được khi $t=0$.`,
      [b,gap*gap+b,4*gap*gap+b]);
  }

  function numberedCards(r, hard = false) {
    const d = int(r, 3, 8), n = int(r, 13, 30);
    if (hard) {
      const count = Array.from({ length: Math.floor((n-1)/d) }, (_, i) => n-(i+1)*d).reduce((a,b)=>a+b,0);
      const { n:top, d:bottom } = Q(2*count,n*(n-1));
      return numeric('Cộng theo khoảng cách giữa hai số trên thẻ để tìm xác suất',
        `Một hộp có thẻ ghi các số từ $1$ đến $${n}$, mỗi số một thẻ. Rút đồng thời hai thẻ. Xác suất để hiệu dương giữa số lớn và số nhỏ là bội của $${d}$ bằng phân số tối giản $m/n$. Tính $m+n$.`,
        top+bottom,
        `Nếu hiệu bằng $k$ thì số nhỏ nhận giá trị từ $1$ đến $${n}-k$, có $${n}-k$ cặp. Cộng cho các hiệu $${d},2\\cdot ${d},\\ldots$ nhỏ hơn $${n}$ được $${count}$ cặp. Tổng số cặp là $${n*(n-1)/2}$, nên xác suất rút gọn là $${f(top,bottom)}$. Vậy $m+n=${top+bottom}$.`,
        [top,bottom,count+n*(n-1)/2+1]);
    }
    const wins = Math.floor(n/d);
    const { n:top, d:bottom } = Q(n-wins,n);
    return numeric('Chọn biến cố đối để đếm thẻ không chia hết',
      `Có $${n}$ thẻ ghi các số từ $1$ đến $${n}$, mỗi số một thẻ. Rút một thẻ ngẫu nhiên. Viết xác suất số trên thẻ không chia hết cho $${d}$ dưới dạng phân số tối giản $m/n$. Tính $m+n$.`,
      top+bottom,
      `Có $${wins}$ bội của $${d}$ từ $1$ đến $${n}$. Các kết quả còn lại có $${n-wins}$ thẻ, nên xác suất là $${f(n-wins,n)}=${f(top,bottom)}$. Vậy $m+n=${top+bottom}$.`,
      [top,bottom,wins+n]);
  }

  function classicalPair(r) {
    const a = int(r, 3, 9), b = int(r, 3, 8), c = int(r, 2, 6);
    const total = a+b+c;
    const count = a*b+(a+b)*c;
    const { n, d } = Q(count,total*(total-1)/2);
    return numeric('Phân hoạch các cặp theo từng đôi nhóm để tính xác suất ba màu',
      `Hộp có $${a}$ bi đỏ, $${b}$ bi xanh, $${c}$ bi vàng. Lấy đồng thời hai bi. Xác suất lấy hai bi khác màu là phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Đỏ–xanh có $${a*b}$ cách, đỏ–vàng có $${a*c}$ cách, xanh–vàng có $${b*c}$ cách. Cộng được $${count}$ cách. Chia cho số cặp bất kỳ $\\binom{${total}}2=${total*(total-1)/2}$ rồi rút gọn, được $${f(n,d)}$. Vậy $m+n=${n+d}$.`,
      [n,d,count+1]);
  }

  function twoGroups(r) {
    const a = int(r, 5, 12), b = int(r, 4, 11);
    const choose2 = x=>x*(x-1)/2;
    const chooses = choose2(a)*b + a*choose2(b);
    return numeric('Đếm một tổ ba người có đại diện hai lớp rồi chọn người phụ trách',
      `Lớp A cử $${a}$ học sinh và lớp B cử $${b}$ học sinh. Chọn một tổ ba em có ít nhất một em từ mỗi lớp rồi chọn một người trong tổ làm tổ trưởng. Có bao nhiêu cách?`,
      3*chooses,
      `Nếu có hai em lớp A, số tổ là $\\binom{${a}}2\\cdot ${b}=${choose2(a)*b}$. Nếu có hai em lớp B, số tổ là $${a}\\cdot \\binom{${b}}2=${a*choose2(b)}$. Mỗi tổ có $3$ cách chọn tổ trưởng, nên tổng là $3\\cdot ${chooses}=${3*chooses}$.`,
      [chooses,2*chooses,3*a*b]);
  }

  function nestedSets(r) {
    const a = int(r, 4, 10), b = int(r, 6, 14), c = int(r, 3, 8), d = int(r, 2, 7);
    return numeric('Khôi phục số phần tử trong một giao bằng điều kiện tập con',
      `Cho $C\\subset A$ và $|A|=${a+b+c+d}$, $|C|=${a+b}$, $|A\\cap B|=${b+c}$, $|(A\\setminus C)\\setminus B|=${d}$. Tính $|B\\cap C|$.`,
      b,
      `Có $${c+d}$ phần tử thuộc $A$ ngoài $C$. Trong số đó $${d}$ phần tử ngoài $B$, nên còn $${c}$ phần tử thuộc $A\\cap B$ nhưng ngoài $C$. Từ $|A\\cap B|=${b+c}$ suy ra $|B\\cap C|=${b+c}-${c}=${b}$.`,
      [c,a+b,b+c]);
  }

  return {
    'g9/practice-paper-grade10-3': { VD: examAlgebra, VDC: (r) => examAlgebra(r, true) },
    'g9/two-circle-positions': { VD: circleDistance, VDC: (r) => circleDistance(r, true) },
    'g9/inequalities-and-properties': { VDC: sharpBound },
    'g10/probability-practice': { VD: numberedCards, VDC: (r) => numberedCards(r, true) },
    'g10/events-classical-probability': { VDC: classicalPair },
    'g10/permutations-combinations': { VDC: twoGroups },
    'g10/sets-and-set-operations': { VDC: nestedSets }
  };
};
