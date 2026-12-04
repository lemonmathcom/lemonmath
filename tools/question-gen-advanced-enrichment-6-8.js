'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function subsetCount(r, hard = false) {
    const cards = int(r, 4, 9), start = int(r, 2, 8), copies = int(r, 2, 6);
    if (hard) {
      const a = start*copies, z = (start+cards+2)*copies;
      const blocked = int(r, 1, 4);
      const last = z-blocked*copies;
      return numeric('Đếm phần tử chung khi hai đầu mút đều bị loại',
        `Tập $A$ gồm các bội dương của $${copies}$ không vượt quá $${z}$. Tập $B$ gồm các số tự nhiên lớn hơn $${a}$ và nhỏ hơn $${last}$. Tính số phần tử thuộc cả $A$ và $B$.`,
        cards+1-blocked,
        `Cả hai đầu $${a}$ và $${last}$ đều là bội của $${copies}$ nhưng không thuộc $B$. Các bội nằm chặt giữa hai đầu có hệ số từ $${start+1}$ đến $${start+cards+1-blocked}$, và có $${cards+1-blocked}$ bội. Do $${last}$ không vượt quá $${z}$, tất cả các bội này thuộc $A$.`,
        [cards+2-blocked, cards+3-blocked, cards+1]);
    }
    return numeric('Đếm số phần tử của một tập được cho bằng danh sách cách đều',
      `Tập hợp $A=\\{${start},${start+copies},${start+2*copies},\\ldots,${start+(cards-1)*copies}\\}$ liệt kê các số cách đều nhau $${copies}$ đơn vị. Tập hợp có bao nhiêu phần tử?`,
      cards,
      `Từ số đầu đến số cuối có $(${start+(cards-1)*copies}-${start}):${copies}=${cards-1}$ bước. Tính cả số đầu, có $${cards}$ phần tử.`,
      [cards-1, cards+1, cards*copies]);
  }

  function powerMagnitude(r, hard = false) {
    const base = int(r, 2, 5), count = int(r, 2, 6), extra = int(r, 2, 5);
    if (hard) {
      const val = base**count, other = base**(count+extra);
      return numeric('So sánh một tổng với hai lũy thừa liên tiếp',
        `Biết $${val}=${base}^{${count}}$ và $${other}=${base}^{${count+extra}}$. Tìm số tự nhiên nhỏ nhất $n$ sao cho $${base}^n\\gt${other+val}$.`,
        count+extra+1,
        `Ta có $${other}=${base}^{${count+extra}}$, còn $${val}\\lt${other}$. Vì vậy $${other+val}$ lớn hơn $${base}^{${count+extra}}$ nhưng nhỏ hơn $2\\cdot${base}^{${count+extra}}\\le${base}^{${count+extra+1}}$. Số mũ nhỏ nhất là $${count+extra+1}$.`,
        [count+extra, count+extra+2, count+1]);
    }
    return numeric('Ghép các nhóm bằng nhau để tìm số mũ của tổng',
      `Có $${base}$ hộp, mỗi hộp đựng $${base}^{${count+extra}}$ viên bi. Tổng số viên bi viết dưới dạng $${base}^m$. Tính $m$.`,
      count+extra+1,
      `Số bi là $${base}\\cdot${base}^{${count+extra}}=${base}^{1+${count+extra}}=${base}^{${count+extra+1}}$. Hai lũy thừa cơ số $${base}$ bằng nhau có cùng số mũ, nên $m=${count+extra+1}$.`,
      [count+extra, count*extra, count+extra+base]);
  }

  function pairEvent(r, hard = false) {
    const first = int(r, 4, 10), second = first+int(r, 2, 5), threshold = int(r, 2, first-1);
    if (hard) {
      const group = Math.min(first, second-threshold);
      const answer = first-threshold+group;
      return numeric('Liệt kê kết quả khi chênh lệch hai lượt đúng một mức',
        `Quay mỗi vòng một lần. Vòng thứ nhất ghi các số từ $1$ đến $${first}$, vòng thứ hai từ $1$ đến $${second}$. Kết quả là cặp $(a;b)$ theo thứ tự hai vòng. Có bao nhiêu kết quả thỏa biến cố “$b$ lớn hơn $a$ đúng $${threshold}$” hoặc “$a$ lớn hơn $b$ đúng $${threshold}$”?`,
        answer,
        `Nếu $a=b+${threshold}$, có $${first-threshold}$ cách, vì $a$ chạy từ $${threshold+1}$ đến $${first}$. Nếu $b=a+${threshold}$, số $a$ từ $1$ đến số nhỏ hơn giữa $${first}$ và $${second-threshold}$, cho $${group}$ cách. Hai nhóm rời nhau, tổng là $${answer}$.`,
        [first-threshold, 2*first, answer-1]);
    }
    const sum = first+second;
    return numeric('Nhận biết biến cố chắc chắn từ giá trị lớn nhất có thể',
      `Một vòng quay ghi các số từ $1$ đến $${first}$ và một vòng khác ghi các số từ $1$ đến $${second}$. Quay mỗi vòng một lần. Tìm số nguyên nhỏ nhất $m$ để biến cố “tổng không vượt quá $m$” chắc chắn xảy ra.`,
      sum,
      `Tổng lớn nhất đạt được khi mỗi vòng chỉ số lớn nhất, bằng $${first}+${second}=${sum}$. Mọi tổng đều không vượt quá $${sum}$ và mốc nhỏ hơn sẽ bỏ sót kết quả này.`,
      [sum-1, sum-2, first*second]);
  }

  function isoscelesAreas(r) {
    const [a,b,c]=pick(r,[[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k=int(r,1,6), height=b*k;
    return numeric('Tính hiệu diện tích hai tam giác cân có chung đáy và trục đối xứng',
      `Hai tam giác $ABC$ và $DBC$ cân lần lượt tại $A$ và $D$, có chung đáy $BC$ và nằm khác phía đối với $BC$. Biết $BC=${2*a*k}$ cm, $AB=${c*k}$ cm và $AD=${2*height+k}$ cm. Diện tích tam giác $DBC$ lớn hơn diện tích tam giác $ABC$ bao nhiêu cm²?`,
      a*k*k,
      `Gọi $M$ là trung điểm của $BC$. Hai đỉnh $A,D$ cùng nằm trên đường trung trực của $BC$. Theo Pythagore, $AM=\\sqrt{${c*k}^2-${a*k}^2}=${height}$ cm. Vì $A,D$ khác phía, $DM=AD-AM=${height+k}$ cm. Hai tam giác chung đáy nên hiệu diện tích bằng $BC\\cdot(DM-AM)/2=${a*k*k}$ cm².`,
      [a*k*(2*height+k), a*k*height, a*k*(height+k)]);
  }

  function dividePowers(r) {
    const a=int(r,2,7), b=int(r,2,8), p=int(r,1,5), q=int(r,2,8);
    return numeric('Dùng bậc của thương để tìm bậc của đa thức ban đầu',
      `Một đa thức khác $0$ chia hết cho đơn thức $${a}x^{${p}}$. Thương bằng $${b}x^{${q}}+1$. Đa thức ban đầu có bậc bao nhiêu?`,
      p+q,
      `Nhân thương với số chia để được đa thức ban đầu: $${a*b}x^{${p+q}}+${a}x^{${p}}$. Vì $${p+q}\\gt${p}$, bậc là $${p+q}$.`,
      [q, p, p+q+1]);
  }

  function compareMonomials(r, hard = false) {
    const a=int(r,2,7), b=int(r,3,8), k=int(r,2,7), c=int(r,2,5);
    if (hard) {
      return numeric('Đếm số mũ nguyên để một đơn thức chia hết cho cả hai đơn thức',
        `Xét $M=x^i y^{${a+b+k}-i}$, với $i$ là số nguyên từ $0$ đến $${a+b+k}$. Có bao nhiêu giá trị của $i$ để $M$ chia hết cho cả $x^{${a}}y$ và $xy^{${b}}$?`,
        k+1,
        `Số mũ của mỗi biến ở số bị chia phải ít nhất bằng số mũ ở số chia. Để thỏa cả hai đơn thức, cần $i\\ge${a}$ và $${a+b+k}-i\\ge${b}$, tức $i\\le${a+k}$. Có $${k+1}$ số nguyên trong đoạn này.`,
        [k, a+b+k, a+k]);
    }
    return numeric('Tìm giá trị của tích hai đơn thức bằng cách tính hệ số',
      `Cho $P=${a}x^{${k}}y$ và $Q=-${b}xy^{${c}}$. Tính giá trị của $PQ$ khi $x=y=1$.`,
      -a*b,
      `Tích có phần hệ số bằng $${a}\\cdot(-${b})=-${a*b}$. Tại $x=y=1$, phần biến bằng $1$. Do đó giá trị bằng $-${a*b}$.`,
      [a*b, -a-b, -b*c]);
  }

  function rectangleDiagonalChange(r) {
    const k=int(r,2,9), p=int(r,2,7), q=2*int(r,2,8);
    const a=p*k, b=a+q;
    const longer=a+b;
    return numeric('Tìm độ giảm bình phương đường chéo khi hai cạnh cân bằng hơn',
      `Hình chữ nhật có hai cạnh kề dài $${a}$ cm và $${b}$ cm. Thay bằng hình vuông có cùng chu vi. Bình phương đường chéo giảm bao nhiêu khi làm hai cạnh bằng nhau?`,
      q*q/2,
      `Khi hai cạnh bằng nhau, mỗi cạnh dài $${f(longer,2)}$ cm. Bình phương đường chéo ban đầu là $${a}^2+${b}^2$. Bình phương mới là $2(${f(longer,2)})^2$. Hiệu bằng $(${b}-${a})^2/2=${f(q*q,2)}$ cm².`,
      [q*q, q, (a+b)*q/2]);
  }

  return {
    'g6/intro-to-sets': { VD: subsetCount, VDC: (r) => subsetCount(r, true) },
    'g6/powers-natural-exponents': { VD: powerMagnitude, VDC: (r) => powerMagnitude(r, true) },
    'g7/intro-to-events': { VD: pairEvent, VDC: (r) => pairEvent(r, true) },
    'g7/isosceles-perpendicular-bisector': { VDC: isoscelesAreas },
    'g7/dividing-polynomials': { VD: dividePowers },
    'g8/monomials': { VD: compareMonomials, VDC: (r) => compareMonomials(r, true) },
    'g8/rectangles': { VDC: rectangleDiagonalChange }
  };
};

