'use strict';

module.exports = function ({ int, pick, numeric }) {
  function divisors(r, hard = false) {
    const a = int(r, 11, 38), b = a + int(r, 21, 54);
    const count = d => Math.floor(b/d)-Math.floor((a-1)/d);
    if (hard) {
      const total = count(4)+count(6)-2*count(12);
      return numeric('Đếm số chia hết cho đúng một trong hai số bằng cách bỏ hai lượt đếm chung',
        `Có bao nhiêu số tự nhiên từ $${a}$ đến $${b}$, tính cả hai đầu, chia hết cho đúng một trong hai số $4$ và $6$?`,
        total,
        `Các bội của $4$ trong đoạn có $${count(4)}$ số, các bội của $6$ có $${count(6)}$ số. Các bội chung là bội của $12$, có $${count(12)}$ số. Chúng bị tính hai lần và cần bỏ cả hai lần, nên số cần tìm là $${count(4)}+${count(6)}-2\\cdot ${count(12)}=${total}$.`,
        [count(4)+count(6),count(4)+count(6)-count(12),count(12)]);
    }
    return numeric('Tìm số phải thêm để tổng chia hết cho một số cho trước',
      `Một nhóm có $${a}$ hộp, nhóm khác có $${b}$ hộp. Cần thêm ít nhất bao nhiêu hộp để tổng số hộp chia hết cho $9$? Cho phép thêm $0$ hộp.`,
      (9-(a+b)%9)%9,
      `Tổng hiện là $${a+b}$, chia cho $9$ dư $${(a+b)%9}$. Số phải thêm là chênh lệch từ tổng hiện tại đến bội của $9$ nhỏ nhất không thấp hơn tổng đó, bằng $${(9-(a+b)%9)%9}$.`,
      [(a+b)%9,9,a+b]);
  }

  function heights(r, hard = false) {
    const [a,b,c] = pick(r, [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41],[20,21,29]]);
    const k = int(r, 2, 8);
    if (hard) {
      return numeric('Dùng giao điểm đường trung trực để tìm tổng bình phương khoảng cách đến các đỉnh',
        `Tam giác $ABC$ vuông tại $A$, có $AB=${2*a*k}$ cm và $AC=${2*b*k}$ cm. Gọi $O$ là giao điểm ba đường trung trực và $H$ là trực tâm. Tính $OH^2+OB^2$ theo cm².`,
        2*c*c*k*k,
        `Hai cạnh góc vuông đồng thời là hai đường cao nên $H=A$. Trung điểm cạnh huyền cách đều ba đỉnh, nên chính là $O$. Theo Pythagore, $BC=${2*c*k}$ cm. Do đó $OH=OA=OB=${c*k}$ cm và tổng bình phương bằng $${2*c*c*k*k}$ cm².`,
        [c*c*k*k,4*c*c*k*k,2*(a+b)**2*k*k]);
    }
    return numeric('Dùng đường cao và đường trung trực để nhận ra hai nửa đáy bằng nhau',
      `Tam giác $ABC$ có $AB=AC=${c*k}$ cm. Đường cao từ $A$ cắt $BC$ tại $D$ và dài $${a*k}$ cm. Tìm độ dài $BC$ theo cm.`,
      2*b*k,
      `Vì $A$ cách đều $B,C$, đường cao $AD$ cũng là đường trung trực của $BC$. Theo Pythagore, $BD=\\sqrt{${(c*k)**2}-${(a*k)**2}}=${b*k}$ cm. Vậy $BC=2BD=${2*b*k}$ cm.`,
      [b*k,2*a*k,2*c*k]);
  }

  function triangleLengths(r) {
    const a = 2*int(r, 4, 9), d = int(r, 2, 7), m = int(r, 2, 5);
    const b = a+d;
    const lo = Math.max(d+1, a+b-m-2*a);
    const hi = a+b-1;
    const maxPerimeter = a+b+hi;
    return numeric('Kết hợp bất đẳng thức tam giác với yêu cầu chẵn của chu vi',
      `Hai cạnh của tam giác dài $${a}$ cm và $${b}$ cm. Cạnh thứ ba là số nguyên cm. Chu vi là số chẵn và không nhỏ hơn $${maxPerimeter-2*m}$ cm. Có bao nhiêu độ dài có thể của cạnh thứ ba?`,
      m,
      `Theo bất đẳng thức tam giác, cạnh còn lại nhỏ hơn $${a+b}$ và lớn hơn $${d}$. Do đó chu vi nguyên lớn nhất nếu bỏ điều kiện chẵn là $${maxPerimeter}$, một số lẻ. Các chu vi chẵn trong đoạn từ $${maxPerimeter-2*m}$ đến $${maxPerimeter}$ là $${maxPerimeter-2*m+1},${maxPerimeter-2*m+3},\\ldots,${maxPerimeter-1}$. Cạnh ngắn nhất tương ứng dài $${hi-2*m+1}$ cm, lớn hơn $${d}$ cm, nên cả $${m}$ khả năng đều hợp lệ.`,
      [m+1,2*m,hi-lo+1]);
  }

  function rectanglePanels(r, hard = false) {
    const a = int(r, 3, 9), b = int(r, 2, 8), p = int(r, 2, 5);
    if (hard) {
      const w = a+p, h = b+p;
      return numeric('Khôi phục chu vi của hình chữ nhật bao ngoài từ hai dải ghép',
        `Một tấm chữ nhật có một góc được đánh dấu. Dọc theo hai cạnh gặp nhau tại góc ấy, tô hai dải chữ nhật rộng $${p}$ cm, mỗi dải chạy suốt một cạnh. Hai diện tích đã tô lần lượt là $${w*p}$ cm² và $${h*p}$ cm², tính cả phần giao của hai dải trong mỗi số đo. Phần còn lại là hình chữ nhật có chu vi bao nhiêu cm?`,
        2*(a+b),
        `Chia hai diện tích cho bề rộng $${p}$ được hai cạnh tấm ban đầu là $${w}$ cm và $${h}$ cm. Phần chưa tô có hai cạnh ngắn hơn tương ứng $${p}$ cm, còn $${a}$ cm và $${b}$ cm. Chu vi bằng $2(${a}+${b})=${2*(a+b)}$ cm.`,
        [2*(w+h),a*b,a+b]);
    }
    return numeric('Tìm đường chéo còn lại của hình chữ nhật từ hệ thức tại giao điểm',
      `Trong hình chữ nhật $ABCD$, hai đường chéo cắt nhau tại $O$. Biết $OA+OC+OB=${3*a*b}$ cm. Tính $BD$ theo cm.`,
      2*a*b,
      `Hai đường chéo bằng nhau và cắt nhau tại trung điểm, nên $OA=OC=OB=OD$. Mỗi đoạn bằng $${3*a*b}:3=${a*b}$ cm. Do đó $BD=OB+OD=${2*a*b}$ cm.`,
      [a*b,3*a*b,4*a*b]);
  }

  function middleStrip(r, hard = false) {
    const a = int(r, 3, 10), b = int(r, 2, 9);
    if (hard) {
      const h = 4*b;
      return numeric('Dùng đường trung bình để tính diện tích hình thang còn lại',
        `Tam giác $ABC$ có $BC=${2*a}$ cm và đường cao từ $A$ dài $${h}$ cm. Gọi $M,N$ là trung điểm của $AB,AC$. Tính diện tích tứ giác $MNCB$ theo cm².`,
        3*a*b,
        `Đường trung bình $MN$ dài $${a}$ cm. Vì $MN$ song song $BC$ và đi qua trung điểm $AB$, đường cao từ $A$ tới $MN$ bằng nửa đường cao tới $BC$, tức $${2*b}$ cm. Do đó hình thang $MNCB$ có hai đáy $${a}$, $${2*a}$ cm và chiều cao $${2*b}$ cm. Diện tích là $(${a}+${2*a})\\cdot ${2*b}:2=${3*a*b}$ cm².`,
        [a*b,2*a*b,4*a*b]);
    }
    return numeric('Dùng hai đường trung bình để tính chênh lệch hai cạnh tam giác',
      `Trong tam giác $ABC$, $M,N,P$ lần lượt là trung điểm của $AB,AC,BC$. Biết $MN=${a+b}$ cm và $MP=${b}$ cm. Cạnh $BC$ dài hơn $AC$ bao nhiêu cm?`,
      2*a,
      `$MN$ bằng nửa $BC$, còn $MP$ bằng nửa $AC$. Hiệu hai cạnh bằng hai lần hiệu hai đường trung bình, tức $2(${a+b}-${b})=${2*a}$ cm.`,
      [a,2*b,2*(a+b)]);
  }

  return {
    'g6/divisibility-and-properties': { VD: divisors, VDC: (r) => divisors(r, true) },
    'g7/perpendicular-bisectors-altitudes': { VD: heights, VDC: (r) => heights(r, true) },
    'g7/triangle-inequality': { VDC: triangleLengths },
    'g8/rectangles': { VD: rectanglePanels, VDC: (r) => rectanglePanels(r, true) },
    'g8/triangle-midline': { VD: middleStrip, VDC: (r) => middleStrip(r, true) }
  };
};
