'use strict';

module.exports = function ({ int, numeric }) {
  function parallelMidpoints(r) {
    const unit = int(r, 3, 12);
    const short = int(r, 2, unit-1);
    return numeric('Tìm cạnh của tam giác từ đường song song với mặt phẳng bên',
      `Cho tứ diện $ABCD$. Gọi $M$ là trung điểm của $AC$. Đường thẳng qua $M$ và song song với mặt phẳng $(ABD)$ cắt đoạn $BC$ tại $N$. Biết $AM=${short}$ cm và $MN=${unit}$ cm. Tính tổng $AB+AC$ theo cm.`,
      2*(unit+short),
      `Đường $MN$ nằm trong $(ABC)$ và song song với $(ABD)$. Hai mặt phẳng cắt nhau theo $AB$, suy ra $MN\\parallel AB$. Vì $M$ là trung điểm $AC$, theo định lý đường trung bình, $N$ là trung điểm $BC$ và $AB=2MN=${2*unit}$ cm. Mặt khác $AC=2AM=${2*short}$ cm. Tổng cần tính là $${2*(unit+short)}$ cm.`,
      [unit+short, 2*unit+short, unit+2*short]);
  }

  function parallelTrapezoid(r) {
    const m = int(r, 2, 6), n = m+int(r, 1, 4), k = int(r, 1, 4);
    const a = k*m*(m+n), b = k*n*(m+n);
    const length = 2*k*m*n;
    return numeric('Tìm độ dài đoạn qua giao điểm hai đường chéo hình thang theo hướng của một mặt phẳng',
      `Cho hình chóp $S.ABCD$ có đáy là hình thang $ABCD$ với hai đáy $AB=${a}$ cm và $CD=${b}$ cm. Gọi $O$ là giao điểm hai đường chéo. Đường thẳng qua $O$ song song với mặt phẳng $(SAB)$ cắt hai cạnh bên $AD$ và $BC$ lần lượt tại $L$ và $M$. Tính $LM$ theo cm.`,
      length,
      `Hai mặt phẳng $(ABCD)$ và $(SAB)$ cắt nhau theo $AB$, nên $LM\\parallel AB\\parallel CD$. Từ hai tam giác đồng dạng $AOB$ và $COD$ có $\\dfrac{AO}{OC}=\\dfrac{${a}}{${b}}$. Trong tam giác $ACD$, ta được $LO=CD\\cdot\\dfrac{AO}{AC}=${k*m*n}$ cm. Trong tam giác $CAB$, ta được $OM=AB\\cdot\\dfrac{CO}{CA}=${k*m*n}$ cm. Vậy $LM=LO+OM=${length}$ cm.`,
      [k*m*n, (a+b)/2, b-a]);
  }

  function derivativesAtOpposites(r) {
    const cubic = int(r, 2, 9), quadratic = int(r, 2, 8);
    const slope = int(r, 2, 16), shift = int(r, 1, 9), a = int(r, 2, 6);
    const count = 6*cubic*a*a+2*slope;
    return numeric('Tính tổng hệ số góc của hai tiếp tuyến tại hai hoành độ đối nhau',
      `Cho $f(x)=${cubic}x^3+${quadratic}x^2+${slope}x+${shift}$. Tính tổng hệ số góc của hai tiếp tuyến với đồ thị hàm số tại các điểm có hoành độ $${a}$ và $-${a}$.`,
      count,
      `Hệ số góc tại hoành độ $x$ bằng $f'(x)=${3*cubic}x^2+${2*quadratic}x+${slope}$. Cộng $f'(${a})$ và $f'(-${a})$, hai hạng tử bậc nhất triệt tiêu. Tổng là $2\\cdot${3*cubic}\\cdot${a}^2+2\\cdot${slope}=${count}$.`,
      [count+2*quadratic*a, count-slope, count+2*shift]);
  }

  function closedCylinder(r) {
    const a = int(r, 2, 14);
    const answer = 2*a**3;
    return numeric('Tối ưu thể tích của một hình trụ kín có diện tích toàn phần cố định',
      `Một hộp hình trụ kín có tổng diện tích hai đáy và mặt xung quanh bằng $${6*a*a}\\pi$ cm$^2$. Thể tích lớn nhất của hộp bằng bao nhiêu lần $\\pi$ cm$^3$?`,
      answer,
      `Gọi $r$ và $h$ lần lượt là bán kính đáy và chiều cao. Từ $2\\pi r^2+2\\pi rh=${6*a*a}\\pi$ suy ra $h=\\dfrac{${3*a*a}-r^2}{r}$ với $0\\lt r\\lt ${a}\\sqrt{3}$. Do đó $V/\\pi=${3*a*a}r-r^3$. Đạo hàm của biểu thức này là $${3*a*a}-3r^2$, dương trước $r=${a}$ và âm sau đó trong miền xác định. Thể tích lớn nhất đạt tại $r=${a}$, bằng $${answer}\\pi$ cm$^3$.`,
      [a**3, 3*a**3, 4*a**3]);
  }

  return {
    'g11/line-plane-parallel': { VD: parallelMidpoints, VDC: parallelTrapezoid },
    'g12/practice-paper-thpt-3': { VD: derivativesAtOpposites, VDC: closedCylinder }
  };
};

