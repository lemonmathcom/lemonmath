'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function spreadChange(r, reverse = false) {
    const a = int(r, 6, 19), b = int(r, 2, 4), d = int(r, 2, 7), k = int(r, 2, 5);
    if (reverse) {
      return numeric('Khôi phục độ phân tán của mẫu sau khi thêm hai giá trị đối xứng',
        `Một mẫu có $${2 * b}$ số liệu, số trung bình bằng $${a}$ và phương sai bằng $${d*d}$. Thêm hai số $${a - k*d}$ và $${a + k*d}$ vào mẫu. Gọi phương sai của mẫu mới là $s^2$. Tính $${b + 1}s^2$.`,
        (b + k * k) * d * d,
        `Hai số thêm vào có trung bình $${a}$ nên trung bình mẫu giữ nguyên. Tổng bình phương độ lệch của mẫu cũ là $${2 * b}\\cdot${d*d}$, và hai số mới đóng góp thêm $2\\cdot(${k*d})^2$. Chia tổng cho $${2 * (b + 1)}$ để lấy phương sai mới, rồi nhân với $${b + 1}$, được $${(b + k*k) * d*d}$.`,
        [(b+k)*d*d, b*d*d, (b+1)*d*d + (k*d)**2]);
    }
    return numeric('Tính phương sai khi mọi giá trị được đổi cùng một tỉ lệ',
      `Một mẫu có phương sai bằng $${d*d}$. Nhân mọi số liệu với $${k}$ rồi cộng cùng $${a}$ vào mỗi số. Tính phương sai của mẫu mới.`,
      k*k*d*d,
      `Số trung bình cũng được nhân với $${k}$ rồi cộng $${a}$. Vì vậy mỗi độ lệch so với trung bình chỉ được nhân với $${k}$. Bình phương độ lệch tăng theo hệ số $${k*k}$, nên phương sai mới bằng $${k*k}\\cdot${d*d}=${k*k*d*d}$.`,
      [k*d*d, k*k*d*d+a, (d+a)**2]);
  }

  function vectorScale(r) {
    const p = int(r, 2, 8), q = int(r, 2, 7), k = int(r, 3, 9);
    return numeric('So sánh độ dài sau khi co giãn hai vectơ ngược hướng',
      `Hai vectơ $\\vec u,\\vec v$ thỏa $\\vec u=-${p}\\vec v$ và $|\\vec v|=${k}$. Độ dài của $${q}\\vec u$ lớn hơn độ dài của $-${q}\\vec v$ bao nhiêu?`,
      q*k*(p-1),
      `Từ $\\vec u=-${p}\\vec v$, độ dài của $\\vec u$ là $${p*k}$. Nhân vectơ với $${q}$ hay $-${q}$ đều nhân độ dài với $${q}$. Hai độ dài lần lượt là $${q*p*k}$ và $${q*k}$, nên chênh lệch là $${q*k*(p-1)}$.`,
      [q*p*k, q*k*(p+1), k*(p-1)]);
  }

  function graphIntersections(r) {
    const h = int(r, 4, 14), k = int(r, 2, 9), m = int(r, 1, 7), n = int(r, 2, 8);
    return numeric('Xác định hai giao điểm của đồ thị trị tuyệt đối với một đường ngang',
      `Đồ thị $y=${k}|x-${h}|+${m}$ cắt đường thẳng $y=${k*n+m}$ tại hai điểm có hoành độ $x_1,x_2$. Tính $x_1^2+x_2^2$.`,
      2*(h*h+n*n),
      `Cho hai biểu thức tung độ bằng nhau, ta được $|x-${h}|=${n}$. Hai hoành độ là $${h}-${n}=${h-n}$ và $${h}+${n}=${h+n}$. Cộng bình phương, được $2(${h}^2+${n}^2)=${2*(h*h+n*n)}$.`,
      [2*(h*h-n*n), (h+n)**2, 4*h*h]);
  }

  function parallelMedian(r) {
    const a = int(r, 4, 12), b = int(r, 3, 11), k = int(r, 2, 6);
    return numeric('Dùng giao tuyến để tìm đoạn song song với mặt phẳng đáy',
      `Cho hình chóp $S.ABC$. Trên cạnh $SA$ lấy $M$ với $SM=${a}$ cm, $SA=${a*k}$ cm. Đường thẳng qua $M$ nằm trong $(SAB)$ và song song với mặt phẳng $(ABC)$ cắt $SB$ tại $N$. Biết $AB=${b*k}$ cm. Tính $MN$ theo xentimét.`,
      b,
      `Hai mặt phẳng $(SAB)$ và $(ABC)$ cắt theo $AB$. Đường $MN$ nằm trong $(SAB)$ và không cắt $(ABC)$, nên $MN\\parallel AB$. Hai tam giác $SMN$ và $SAB$ đồng dạng, cho $MN/AB=SM/SA=1/${k}$. Vậy $MN=${b*k}:${k}=${b}$ cm.`,
      [b*k, b+k, a]);
  }

  function logarithmProducts(r) {
    const base = int(r, 2, 5), a = int(r, 2, 6), b = int(r, 2, 7), c = int(r, 2, 5);
    return numeric('Tính một lôgarit bằng quy tắc tích, thương và lũy thừa',
      `Hai số dương $u,v$ thỏa $\\log_{${base}}u=${a}$ và $\\log_{${base}}v=${b}$. Tính $\\log_{${base}}\\left(\\dfrac{u^{${c}}}{v}\\right)$.`,
      c*a-b,
      `Lôgarit của thương bằng hiệu hai lôgarit, còn $\\log_{${base}}(u^{${c}})=${c}\\log_{${base}}u$. Kết quả là $${c}\\cdot${a}-${b}=${c*a-b}$.`,
      [c*(a-b), c*a+b, a-c*b]);
  }

  function exponentialGraph(r) {
    const base = int(r, 2, 5), h = int(r, 2, 9), d = int(r, 2, 6), distance = int(r, 2, 4);
    return numeric('Xác định tham số từ tiệm cận ngang và một điểm trên đồ thị mũ',
      `Đồ thị hàm số $y=${base}^{x-m}+n$ có tiệm cận ngang $y=${d}$. Đồ thị đi qua điểm $(${h};${base**distance+d})$. Tính $m+n$.`,
      h-distance+d,
      `Khi $x\\to-\\infty$, phần lũy thừa tiến tới $0$, nên $n=${d}$. Thay tọa độ điểm vào, được $${base}^{${h}-m}=${base**distance}=${base}^{${distance}}$. Vậy $m=${h-distance}$ và $m+n=${h-distance+d}$.`,
      [h+distance+d, h-distance, h+d]);
  }

  function quadrantSine(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const m = int(r, 2, 7), quadrant = int(r, 1, 4);
    const sin = quadrant <= 2 ? a : -a, cos = quadrant === 1 || quadrant === 4 ? b : -b;
    return numeric('Chọn đúng dấu côsin từ góc phần tư rồi kết hợp hai giá trị lượng giác',
      `Điểm biểu diễn góc $\\alpha$ nằm ở góc phần tư thứ $${quadrant}$ và $\\sin\\alpha=${f(sin,c)}$. Tính $${c}(\\cos\\alpha+${m}\\sin\\alpha)$.`,
      cos + m*sin,
      `Hệ thức $\\sin^2\\alpha+\\cos^2\\alpha=1$ cho $|\\cos\\alpha|=${f(b,c)}$. Chọn dấu theo góc phần tư, được $\\cos\\alpha=${f(cos,c)}$. Thay vào biểu thức rồi khử mẫu $${c}$, được $${cos}+${m}\\cdot(${sin})=${cos+m*sin}$.`,
      [-cos+m*sin, cos-m*sin, cos+sin]);
  }

  function frequencyFromTotals(r) {
    const start = int(r, 5, 14), step = int(r, 2, 5), total = 10 * int(r, 4, 9);
    const rate = 10 * int(r, 2, 3), first = total * rate / 100;
    const second = total * int(r, 4, 5) / 10;
    const n = total - first - second;
    return numeric('Khôi phục tần số của nhóm từ hai số liệu tích lũy',
      `Thời gian đọc sách của $${total}$ bạn được chia thành ba nhóm $[${start};${start+step})$, $[${start+step};${start+2*step})$, $[${start+2*step};${start+3*step})$. Có $${first+second}$ bạn đọc ít hơn $${start+2*step}$ phút. Tần số tương đối của nhóm đầu là $${rate}\\%$. Lấy tần số nhóm thứ hai trừ tần số nhóm thứ ba thì được bao nhiêu?`,
      second - n,
      `Nhóm đầu có $${rate}\\%\\cdot${total}=${first}$ bạn. Nhóm thứ hai có $${first+second}-${first}=${second}$ bạn. Nhóm thứ ba có $${total}-${first+second}=${n}$ bạn. Hiệu cần tìm là $${second}-${n}=${second-n}$.`,
      [second, n, first+second-n]);
  }

  function groupedVariance(r) {
    const a = int(r, 8, 19), h = int(r, 2, 6), k = int(r, 2, 7), q = int(r, 2, 5);
    const width = 2*h, start = a-h;
    return numeric('Tính phương sai của một bảng ghép nhóm đối xứng',
      `Ba nhóm $[${start};${start+width})$, $[${start+width};${start+2*width})$, $[${start+2*width};${start+3*width})$ có tần số lần lượt là $${k}$, $${q*k}$, $${k}$. Dùng giá trị đại diện để tính $(${q+2})s^2$, với $s^2$ là phương sai của mẫu ghép nhóm.`,
      2*width*width,
      `Ba giá trị đại diện cách đều nhau, là $${a}$, $${a+width}$ và $${a+2*width}$. Vì hai tần số ngoài bằng nhau, trung bình là $${a+width}$. Tổng bình phương độ lệch có trọng số là $2\\cdot${k}\\cdot${width}^2$, còn cỡ mẫu là $${q+2}\\cdot${k}$. Vậy $${q+2}s^2=${2*width*width}$.`,
      [width*width, 2*k*width*width, (q+2)*width*width]);
  }

  function groupedQuartiles(r) {
    const a = int(r, 2, 17), h = 2 * int(r, 2, 6), k = int(r, 2, 9);
    const s = [0,1,2,3,4].map((i) => a+i*h);
    return numeric('Tính khoảng tứ phân vị từ các lớp có cùng tần số',
      `Một mẫu ghép thành bốn nhóm $[${s[0]};${s[1]})$, $[${s[1]};${s[2]})$, $[${s[2]};${s[3]})$, $[${s[3]};${s[4]})$. Mỗi nhóm có $${k}$ số liệu. Tính khoảng tứ phân vị của mẫu ghép nhóm.`,
      2*h,
      `Cỡ mẫu bằng $${4*k}$. Vị trí nội suy $n/4=${k}$ nằm ngay tại ranh giới của hai nhóm đầu, cho $Q_1=${s[1]}$. Tương tự $3n/4=${3*k}$ cho $Q_3=${s[3]}$. Vậy khoảng tứ phân vị là $${s[3]}-${s[1]}=${2*h}$.`,
      [h,3*h,4*h]);
  }

  function vectorCenter(r) {
    const [a,b,c] = pick(r, [[3,4,5], [5,12,13], [8,15,17], [7,24,25]]);
    const k = int(r, 2, 7), h = int(r, 2, 8), p = int(r, 2, 6);
    return numeric('Dùng tổng vectơ và trực giao để tính bình phương độ dài',
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ với $AB=${a*k}$, $AD=${b*k}$, $AA'=${h}$. Điểm $I$ là tâm của đáy $ABCD$. Tính bình phương độ dài của vectơ $2\\overrightarrow{AI}+${p}\\overrightarrow{AA'}$.`,
      (c*k)**2 + (p*h)**2,
      `Vì $I$ là trung điểm $AC$, ta có $2\\overrightarrow{AI}=\\overrightarrow{AC}$. Vectơ này nằm trong đáy, vuông góc với $\\overrightarrow{AA'}$. Bình phương độ dài tổng bằng tổng hai bình phương, tức $${(c*k)**2}+${(p*h)**2}=${(c*k)**2+(p*h)**2}$.`,
      [(a*k+b*k+p*h)**2,(c*k+p*h)**2,(c*k)**2+h*h]);
  }

  return {
    'g10/dispersion': { VD: spreadChange, VDC: (r) => spreadChange(r, true) },
    'g10/scalar-multiplication': { VD: vectorScale },
    'g10/functions': { VDC: graphIntersections },
    'g11/line-plane-parallel': { VD: parallelMedian },
    'g11/logarithms': { VD: logarithmProducts },
    'g11/exp-log-functions': { VD: exponentialGraph },
    'g11/angle-trig-values': { VD: quadrantSine },
    'g11/grouped-data': { VDC: frequencyFromTotals },
    'g12/grouped-variance-sd': { VD: groupedVariance },
    'g12/grouped-range-iqr': { VD: groupedQuartiles },
    'g12/vectors-in-space': { VDC: vectorCenter }
  };
};
