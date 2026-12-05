'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function roundedEstimates(r, hard = false) {
    const a = int(r, 5, 14), b = int(r, 3, 10), k = int(r, 2, 8);
    if (hard) {
      const tens = 10*a, hundreds = 100*b;
      const lo = tens+hundreds-55, hi = tens+hundreds+53;
      const answer = Math.floor(hi/k)-Math.floor((lo-1)/k);
      return numeric('Đếm các tổng có thể có từ hai số đã làm tròn ở hai hàng khác nhau',
        `Làm tròn một số tự nhiên đến hàng chục được $${tens}$, làm tròn một số tự nhiên khác đến hàng trăm được $${hundreds}$. Có bao nhiêu giá trị của tổng hai số ban đầu chia hết cho $${k}$?`,
        answer,
        `Số thứ nhất có thể từ $${tens-5}$ đến $${tens+4}$, số thứ hai từ $${hundreds-50}$ đến $${hundreds+49}$. Khi tăng số thứ hai từng đơn vị, các khoảng tổng ứng với số thứ nhất nối liền nhau. Vì vậy tổng nhận mọi số nguyên từ $${lo}$ đến $${hi}$. Đếm các bội của $${k}$ trong đoạn đó được $${answer}$ số.`,
        [hi-lo+1,answer+1,answer-1]);
    }
    const x = 10*a+int(r, 5, 9), y = 10*b+int(r, 1, 4);
    const estimate = 10*(a+1+b);
    return numeric('Đo độ lệch giữa tổng ước lượng và tổng thật khi hai số làm tròn ngược chiều',
      `Làm tròn riêng $${x}$ và $${y}$ đến hàng chục rồi mới cộng. Lấy kết quả ước lượng trừ tổng đúng, được bao nhiêu?`,
      estimate-x-y,
      `Hai số làm tròn lần lượt là $${10*(a+1)}$ và $${10*b}$, tổng ước lượng bằng $${estimate}$. Tổng đúng bằng $${x+y}$. Hiệu cần tính là $${estimate-x-y}$.`,
      [x+y-estimate,estimate,10]);
  }

  function paintedParallelogram(r, hard = false) {
    const a = int(r, 3, 8), b = a+int(r, 2, 5), u = int(r, 2, 6);
    if (hard) {
      return numeric('Khôi phục hai cạnh hình bình hành từ chu vi và hai đường cao',
        `Hình bình hành có chu vi $${2*(a+b)*u}$ cm. Hai đường cao ứng với hai cạnh kề lần lượt dài $${b}$ cm và $${a}$ cm. Tính diện tích hình bình hành.`,
        a*b*u,
        `Tích của mỗi cạnh với đường cao ứng với nó đều bằng diện tích. Vì hai đường cao tỉ lệ $${b}:${a}$, hai cạnh tương ứng tỉ lệ $${a}:${b}$. Tổng hai cạnh là $${(a+b)*u}$ cm, nên chúng dài $${a*u}$ cm và $${b*u}$ cm. Diện tích bằng $${a*u}\\cdot ${b}=${a*b*u}$ cm².`,
        [a*b,2*a*b*u,(a+b)*u]);
    }
    const h = int(r, 2, a);
    return numeric('Tìm cạnh đáy từ diện tích rồi tính chu vi hình bình hành',
      `Hình bình hành có diện tích $${b*u*h}$ cm² và đường cao ứng với cạnh dài hơn bằng $${h}$ cm. Cạnh ngắn hơn dài $${a*u}$ cm. Tính chu vi theo cm.`,
      2*(a+b)*u,
      `Cạnh dài hơn là $${b*u*h}:${h}=${b*u}$ cm. Chu vi bằng $2(${a*u}+${b*u})=${2*(a+b)*u}$ cm.`,
      [(a+b)*u,2*b*u,2*a*u]);
  }

  function rightCongruence(r, hard = false) {
    const [a,b,c] = pick(r,[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41]]);
    const k = int(r, 2, 8);
    if (hard) {
      const perimeter = (a+b+c)*k;
      return numeric('Nhận cạnh tương ứng khi hai tam giác vuông thỏa điều kiện cạnh huyền và cạnh góc vuông',
        `Hai tam giác $ABC,DEF$ vuông lần lượt tại $A,D$, có $BC=EF$, $AB=DF$. Biết $AB=${a*k}$ cm, chu vi tam giác $DEF$ là $${perimeter}$ cm. Cạnh góc vuông $DE$ ngắn hơn cạnh huyền $EF$ đúng $${(c-b)*k}$ cm. Tính $DE$ theo cm.`,
        b*k,
        `Hai tam giác bằng nhau theo cạnh huyền và cạnh góc vuông. Do đó $DF=AB=${a*k}$ cm, còn $EF=BC$. Tổng $EF+DE$ bằng chu vi trừ $DF$, là $${(b+c)*k}$ cm. Hiệu $EF-DE$ là $${(c-b)*k}$ cm. Lấy tổng trừ hiệu rồi chia đôi được $DE=${b*k}$ cm.`,
        [a*k,c*k,(a+b)*k]);
    }
    return numeric('Dùng hai tam giác vuông chung cạnh để khôi phục đoạn trên đường thẳng',
      `Các điểm $M,O,N$ thẳng hàng theo thứ tự đó. Tia $OP$ vuông góc $MN$ và $PM=PN$. Biết $OM=${a*k}$ cm. Tính $MN$.`,
      2*a*k,
      `Hai tam giác $POM,PON$ vuông tại $O$, có cạnh huyền bằng nhau và chung cạnh $OP$. Do đó $OM=ON=${a*k}$ cm. Vì $O$ nằm giữa $M,N$, $MN=${2*a*k}$ cm.`,
      [a*k,2*b*k,3*a*k]);
  }

  function graphRecords(r, hard = false) {
    const a = int(r, 20, 39), b = int(r, 5, 14), c = int(r, 3, 11);
    if (hard) {
      const step = int(r, 2, 5), time = int(r, 2, 7), gap = step*int(r, 1, 5);
      const top = a+2*step*time+gap, low = a+step*time+gap;
      return numeric('Đọc tốc độ tương đối từ hai đường biểu diễn rồi tìm thời điểm bằng nhau',
        `Hai xe đi cùng chiều, lấy vị trí trên đường theo km. Lúc $0$ giờ, xe A ở mốc $${a}$, xe B ở mốc $${low}$. Hai đường biểu diễn vị trí theo thời gian là đường thẳng. Sau $${time}$ giờ, A ở mốc $${top-gap}$, B ở mốc $${top}$, với số liệu tiếp tục biến đổi đều. Sau bao nhiêu giờ kể từ lúc đầu thì hai xe cùng vị trí?`,
        time+gap/step,
        `Trong $${time}$ giờ, A tăng $${2*step*time}$ km còn B tăng $${step*time}$ km. Hai tốc độ lần lượt là $${2*step}$ và $${step}$ km/giờ. Ban đầu B đi trước $${low-a}$ km nên thời gian để A bắt kịp là $${low-a}:${step}=${time+gap/step}$ giờ.`,
        [time,gap,low-a]);
    }
    return numeric('Đọc độ giảm lớn nhất giữa các mốc liên tiếp của biểu đồ đoạn thẳng',
      `Biểu đồ đoạn thẳng ghi số sách được mượn trong bốn ngày liên tiếp lần lượt là $${a+b}$, $${a}$, $${a+c}$ và $${a+c-b-1}$. Giữa hai ngày liền nhau, mức giảm lớn nhất là bao nhiêu cuốn?`,
      b+1,
      `Từ ngày 1 sang ngày 2 giảm $${b}$ cuốn, từ ngày 2 sang ngày 3 tăng $${c}$ cuốn, từ ngày 3 sang ngày 4 giảm $${b+1}$ cuốn. Mức giảm lớn nhất là $${b+1}$ cuốn.`,
      [b,c,b+c]);
  }

  function factorRoots(r, hard = false) {
    const a = int(r, 2, 8), q = a+int(r, 2, 7);
    if (hard) {
      const b = 3*q-a;
      return numeric('Dùng hiệu hai bình phương để nhận hai nhân tử có hệ số khác nhau',
        `Đa thức $P(x)=(x-${a})^2-(2x-${b})^2$ bằng $0$ tại hai giá trị thực. Tính hiệu của nghiệm lớn và nghiệm nhỏ.`,
        2*(q-a),
        `Dùng hiệu hai bình phương, $P(x)=(${b-a}-x)(3x-${a+b})$. Hai nhân tử bằng $0$ lần lượt tại $x=${b-a}$ và $x=${q}$. Hiệu hai nghiệm là $${b-a}-${q}=${2*(q-a)}$.`,
        [q,b-a,2*q]);
    }
    return numeric('Đặt nhân tử chung rồi dùng một tích đã biết để tính giá trị',
      `Cho $xy=${a*q}$ và $x+y=${a+q}$. Tính giá trị của $x^2y+xy^2$.`,
      a*q*(a+q),
      `Đặt $xy$ làm nhân tử chung, được $xy(x+y)=${a*q}\\cdot ${a+q}=${a*q*(a+q)}$.`,
      [a*q+a+q,(a+q)**2,a*q*q]);
  }

  function similarCopies(r, hard = false) {
    const a = int(r, 2, 8), b = int(r, 2, 7);
    if (hard) {
      const k = int(r, 2, 5), area = a*b;
      return numeric('Suy diện tích bản gốc khi có nhiều bản sao với cùng tỉ lệ chu vi',
        `Một tấm bìa gốc và $${k}$ bản sao đồng dạng có tổng diện tích $${area*(1+4*k)}$ cm². Chu vi mỗi bản sao gấp đôi chu vi bản gốc. Tính diện tích bản gốc.`,
        area,
        `Tỉ số chu vi bằng tỉ số độ dài cạnh tương ứng, nên tỉ số diện tích là $2^2=4$. Tổng diện tích bằng $1+4\\cdot ${k}=${1+4*k}$ lần diện tích bản gốc. Chia được $${area}$ cm².`,
        [4*area,2*area,area*(k+1)]);
    }
    const k = int(r, 2, 5), perimeter = 2*(a+b);
    return numeric('Tìm hiệu chu vi của hai hình chữ nhật đồng dạng từ một cặp cạnh',
      `Hai hình chữ nhật đồng dạng. Hình thứ nhất có cạnh $${a}$ cm và $${b}$ cm. Cạnh tương ứng với cạnh $${a}$ cm ở hình thứ hai dài $${a*k}$ cm. Hình thứ hai có chu vi lớn hơn hình thứ nhất bao nhiêu cm?`,
      perimeter*(k-1),
      `Tỉ số độ dài tương ứng là $${k}$ nên chu vi cũng tăng gấp $${k}$ lần. Chu vi thứ nhất là $${perimeter}$ cm, chênh lệch bằng $${perimeter}\\cdot(${k}-1)=${perimeter*(k-1)}$ cm.`,
      [perimeter*k,perimeter+k,a*k+b]);
  }

  return {
    'g6/rounding-and-estimating': { VD: roundedEstimates, VDC: r=>roundedEstimates(r,true) },
    'g6/quadrilateral-perimeter-area': { VD: paintedParallelogram, VDC: r=>paintedParallelogram(r,true) },
    'g7/right-triangle-congruence': { VD: rightCongruence, VDC: r=>rightCongruence(r,true) },
    'g7/line-graphs': { VD: graphRecords, VDC: r=>graphRecords(r,true) },
    'g8/factorising-polynomials': { VD: factorRoots, VDC: r=>factorRoots(r,true) },
    'g8/similar-shapes': { VD: similarCopies, VDC: r=>similarCopies(r,true) }
  };
};
