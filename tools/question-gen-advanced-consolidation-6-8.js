'use strict';

module.exports = function ({ int, f, numeric }) {
  function hiddenDigit(r) {
    const a = int(r, 2, 9), b = int(r, 1, 7), d = int(r, 2, 8);
    const prefix = 10*a+b;
    const first = 10*prefix, last = first+9;
    const remainder = (4-first%4)%4;
    const matches = Math.floor((9-remainder)/4)+1;
    const step = 4*(matches-1);
    return numeric('Dùng hai chữ số cuối để tìm tổng số nhỏ nhất và lớn nhất chia hết cho 4',
      `Thay $x$ bằng một chữ số để số $\\overline{${a}${b}x}$ chia hết cho $4$. Tính tổng số nhỏ nhất và số lớn nhất có thể thu được.`,
      2*(first+remainder)+step,
      `Các số có dạng đã cho chạy từ $${first}$ đến $${last}$. Vì $100$ chia hết cho $4$, chỉ cần xét hai chữ số cuối. Từ $${10*b}$, đi thêm $${remainder}$ đơn vị đến bội đầu tiên của $4$. Các bội liên tiếp cách nhau $4$, nên số cuối cùng là $${first+remainder+step}$. Cộng hai đầu được $${2*(first+remainder)+step}$.`,
      [first+last, 2*(first+remainder), 2*(first+remainder)+step+d]);
  }

  function naturalDigits(r) {
    const a = int(r, 1, 7), b = int(r, 2, 8), c = int(r, 1, 6);
    const old = 100 * a + 10 * b + c, fresh = 1000 * a + 100 * b + c;
    return numeric('Tính giá trị thay đổi khi chèn chữ số 0 vào một số',
      `Chèn chữ số $0$ ngay trước chữ số hàng đơn vị của số $${old}$, giữ thứ tự các chữ số ban đầu. Số mới lớn hơn số cũ bao nhiêu đơn vị?`,
      fresh - old,
      `Ba chữ số của số cũ là $${a}$, $${b}$, $${c}$. Số mới là $${fresh}$. Lấy số mới trừ số cũ, được $${fresh}-${old}=${fresh - old}$.`,
      [fresh - 10 * old, 10 * old - old, fresh - c]);
  }

  function symmetricString(r) {
    const span = int(r, 3, 11), left = int(r, 2, 8);
    const mid = left + span, right = mid + span;
    return numeric('Tìm ảnh của một điểm qua trục đối xứng trên lưới có đánh số',
      `Giấy ô vuông có các cột được đánh số liên tiếp từ trái sang phải. Trục đối xứng là đường thẳng đứng đi qua giữa cột $${mid}$. Điểm $P$ ở tâm một ô thuộc cột $${left}$. Điểm đối xứng với $P$ qua trục ấy nằm ở cột số mấy?`,
      right,
      `Hai điểm đối xứng cùng hàng, ở hai bên trục và cách trục như nhau. Điểm $P$ ở cách trục $${mid}-${left}=${span}$ cột về trái. Ảnh ở cách trục $${span}$ cột về phải, thuộc cột $${mid}+${span}=${right}$.`,
      [mid + 1, mid + left, mid - span]);
  }

  function sharedThirdSide(r) {
    const p = int(r, 3, 9), q = p + int(r, 2, 6), d = q + int(r, 1, p - 1);
    return numeric('Tìm đoạn độ dài chung để tạo được hai tam giác',
      `Hai tam giác có chung một cạnh dài $x$ cm, với $x$ là số nguyên dương. Hai cạnh còn lại của tam giác thứ nhất dài $${p}$ cm và $${q}$ cm. Hai cạnh còn lại của tam giác thứ hai dài $${p}$ cm và $${d}$ cm. Có bao nhiêu giá trị của $x$ để cả hai tam giác đều dựng được?`,
      p + q - (d - p) - 1,
      `Bất đẳng thức tam giác cho $${q-p}\\lt x\\lt${p+q}$ ở tam giác thứ nhất và $${d-p}\\lt x\\lt${p+d}$ ở tam giác thứ hai. Cận dưới chặt hơn là $${d-p}$, cận trên chặt hơn là $${p+q}$. Đếm các số nguyên nằm giữa hai cận, được $${p+q-(d-p)-1}$ số.`,
      [p+q-(d-p), 2*p-1, p+d-(q-p)-1]);
  }

  function equidistantPoints(r, reverse = false) {
    const k = int(r, 3, 12), height = int(r, 3, 14);
    if (reverse) {
      const remaining = int(r, 2, 9);
      return numeric('Dùng đường trung trực và diện tích để xác định hai đường cao',
        `Hai điểm $P,Q$ ở hai phía của đường thẳng $AB$, thỏa $PA=PB$ và $QA=QB$. Biết $AB=${2*k}$ cm, diện tích tam giác $PAB$ là $${k*height}$ cm² và $PQ=${height+remaining}$ cm. Tính diện tích tam giác $QAB$ theo cm².`,
        k*remaining,
        `Cả $P,Q$ đều thuộc đường trung trực của $AB$. Gọi $M$ là trung điểm của $AB$. Đường cao của tam giác $PAB$ là $PM=${k*height}:${k}=${height}$ cm. Vì $M$ nằm giữa $P,Q$, ta có $QM=PQ-PM=${remaining}$ cm. Diện tích tam giác $QAB$ là $${2*k}\\cdot${remaining}:2=${k*remaining}$ cm².`,
        [k*(height+remaining), 2*k*remaining, k*height]);
    }
    return numeric('Dùng tính chất đường trung trực để tìm đáy của tam giác',
      `Điểm $P$ cách đều $A$ và $B$. Chân đường vuông góc từ $P$ đến $AB$ là $M$. Biết $AM=${k}$ cm và $PM=${height}$ cm. Tính diện tích tam giác $PAB$ theo cm².`,
      k*height,
      `Vì $P$ cách đều $A,B$, đường thẳng $PM$ là đường trung trực của $AB$. Vậy $AB=2AM=${2*k}$ cm. Diện tích tam giác là $${2*k}\\cdot${height}:2=${k*height}$ cm².`,
      [2*k*height, k*height/2, k+height]);
  }

  function foldedIsosceles(r) {
    const a = int(r, 4, 16), gap = int(r, 1, 7), b = 2*a-gap;
    return numeric('Dùng trục đối xứng của tam giác cân để chia chu vi',
      `Tam giác $ABC$ cân tại $A$ có $AB=${a}$ cm và $BC=${b}$ cm. Đường trung trực của $BC$ cắt $BC$ tại $M$. Tính $AB+BM$ theo xentimét.`,
      a + b/2,
      `Đường trung trực đi qua trung điểm $M$ của $BC$, vậy $BM=BC:2=${f(b,2)}$ cm. Khi đó $AB+BM=${a}+${f(b,2)}=${f(2*a+b,2)}$ cm.`,
      [a+b, 2*a+b/2, a+b/4]);
  }

  function splitMidline(r) {
    const a = int(r, 4, 8), b = int(r, 5, 9), k = int(r, 3, 7);
    const s = 4*k*(a+b);
    return numeric('Khôi phục diện tích khi cắt liên tiếp theo hai đường trung bình',
      `Trong tam giác $ABC$, $M,N$ là trung điểm của $AB,AC$. Trong tam giác $AMN$, $P,Q$ là trung điểm của $AM,AN$. Tứ giác $PMNQ$ có diện tích $${3*s}$ cm². Tính diện tích tam giác $ABC$.`,
      16*s,
      `Tam giác $APQ$ đồng dạng với $AMN$ theo tỉ số cạnh $1/2$, nên có diện tích bằng $1/4$ diện tích $AMN$. Vậy tứ giác $PMNQ$ chiếm $3/4$ diện tích $AMN$, và $AMN$ có diện tích $${4*s}$ cm². Tương tự, $AMN$ chiếm $1/4$ diện tích $ABC$. Suy ra diện tích $ABC$ là $${16*s}$ cm².`,
      [4*s, 12*s, 8*s]);
  }

  function bothBisectors(r) {
    const a = int(r, 4, 9), b = a+int(r, 1, 5), k = int(r, 2, 8);
    const AB = a*k, AC = b*k, BC = (a+b-1)*k;
    const scale = b * (a + b);
    const answer = (a + b - 1) * (2 * a + b - 1);
    return numeric('Dùng định lí phân giác tại hai đỉnh để so độ dài hai đoạn',
      `Tam giác $ABC$ có $AB=${AB}$ cm, $AC=${AC}$ cm và $BC=${BC}$ cm. Các phân giác trong tại $A,B$ cắt cạnh đối diện lần lượt ở $D,E$. Tính tích $${scale}\\cdot\\dfrac{BD}{AE}$.`,
      answer,
      `Từ phân giác $AD$, ta có $BD=BC\\cdot AB/(AB+AC)=${f((a+b-1)*a*k,a+b)}$ cm. Từ phân giác $BE$, ta có $AE=AC\\cdot BA/(BA+BC)=${f(a*b*k,2*a+b-1)}$ cm. Thay vào, $${scale}\\cdot BD/AE=${answer}$.`,
      [answer + b, (a+b-1) * (a+b), scale]);
  }

  function splitPayment(r) {
    const a = int(r, 2, 6), b = a+int(r, 2, 6), n = int(r, 5, 14);
    const remaining = b*n - a*n;
    return numeric('Lập phương trình từ số tiền thừa và thiếu của hai cách góp',
      `Một nhóm dự định mua một món đồ dùng chung. Nếu mỗi bạn góp $${a}$ nghìn đồng thì thiếu $${remaining-1}$ nghìn đồng. Nếu mỗi bạn góp $${b}$ nghìn đồng thì thừa $1$ nghìn đồng. Nhóm có bao nhiêu bạn?`,
      n,
      `Gọi số bạn là $x$. Giá món đồ vừa bằng $${a}x+${remaining-1}$, vừa bằng $${b}x-1$. Cho hai biểu thức bằng nhau, được $${b-a}x=${remaining}$. Vậy $x=${n}$.`,
      [n-1, n+1, remaining]);
  }

  function altitudeRatio(r) {
    const a = int(r, 2, 7), b = a+int(r, 1, 4), k = int(r, 2, 7);
    return numeric('Tìm cạnh huyền từ đường cao và một đoạn trên hình chiếu',
      `Tam giác $ABC$ vuông tại $A$. Đường cao $AH$ cắt $BC$ tại $H$. Biết $AH=${a*b*k}$ cm và $BH=${a*a*k}$ cm. Tính $BC$.`,
      (a*a+b*b)*k,
      `Hai tam giác vuông $ABH$ và $CAH$ đồng dạng do góc nhọn tương ứng bằng nhau. Suy ra $BH/AH=AH/CH$, nên $CH=AH^2/BH=${b*b*k}$ cm. Cộng $BH$ và $CH$ được $BC=${(a*a+b*b)*k}$ cm.`,
      [b*b*k, (a+b)*k, (b*b-a*a)*k]);
  }

  function monomialDegree(r) {
    const x = int(r, 2, 8), y = int(r, 1, 7), z = int(r, 2, 7), k = int(r, 2, 8);
    return numeric('Tìm số mũ còn thiếu khi biết tổng bậc của tích hai đơn thức',
      `Đơn thức $M=${k}x^{${x}}y^{${y}}\\cdot x^{${z}}y^m$ có bậc $${x+y+z+k}$. Tìm $m$.`,
      k,
      `Khi nhân, các số mũ cùng biến được cộng. Đơn thức có bậc $${x+z}+${y}+m=${x+y+z}+m$. So sánh với bậc đã cho được $m=${k}$.`,
      [k+y, k+x, k+z]);
  }

  return {
    'g6/divisibility-and-properties': { VDC: hiddenDigit },
    'g6/writing-natural-numbers': { VD: naturalDigits },
    'g6/line-symmetry': { VD: symmetricString },
    'g7/triangle-inequality': { VDC: sharedThirdSide },
    'g7/perpendicular-bisectors-altitudes': { VD: equidistantPoints, VDC: (r) => equidistantPoints(r, true) },
    'g7/isosceles-perpendicular-bisector': { VD: foldedIsosceles },
    'g8/triangle-midline': { VDC: splitMidline },
    'g8/angle-bisector-theorem': { VDC: bothBisectors },
    'g8/g8-equation-word-problems': { VDC: splitPayment },
    'g8/right-triangle-similarity': { VDC: altitudeRatio },
    'g8/monomials': { VD: monomialDegree }
  };
};

