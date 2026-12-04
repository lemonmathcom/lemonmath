'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function ticketExchange(r, hard = false) {
    const adults=int(r,4,21);
    if (hard) {
      const children=int(r,5,13), rate=int(r,2,8), difference=int(r,2,6);
      const other=rate+difference;
      const first=adults*rate+children*other;
      const second=(adults-2)*rate+(children+2)*other;
      return numeric('Lập hệ từ hai lượt bơm có cùng tổng thời gian chạy',
        `Hai máy bơm A và B có lưu lượng không đổi. Lần đầu, A chạy $${adults}$ phút, B chạy $${children}$ phút, tổng nước là $${first}$ lít. Lần sau, A chạy ít hơn $2$ phút còn B chạy nhiều hơn $2$ phút so với lần đầu, tổng nước là $${second}$ lít. Tính lưu lượng của A theo lít mỗi phút.`,
        rate,
        `Bớt hai phút của A và thêm hai phút của B làm lượng nước tăng $${second-first}$ lít. Vậy lưu lượng của B cao hơn A đúng $${difference}$ lít/phút. Trong lần đầu, bỏ phần chênh $${children*difference}$ lít do B bơm nhanh hơn, còn $${first-children*difference}$ lít, tương ứng với lưu lượng của A trong $${adults+children}$ phút. Suy ra A bơm $${rate}$ lít/phút.`,
        [other, difference, rate+2]);
    }
    return numeric('Lập phương trình khi hai nhóm đổi chỗ một số vé',
      `Ban đầu một lớp có cùng số vé đỏ và xanh. Chuyển $${adults}$ vé xanh sang đổi lấy cùng số vé đỏ, nên số vé đỏ lúc sau gấp $2$ lần số vé xanh lúc sau. Tính tổng số vé.`,
      6*adults,
      `Gọi số vé mỗi màu ban đầu là $x$. Sau khi đổi, có $x+${adults}$ vé đỏ và $x-${adults}$ vé xanh. Ta có $x+${adults}=2(x-${adults})$, nên $x=${3*adults}$. Tổng số vé là $2x=${6*adults}$.`,
      [3*adults, 4*adults, 8*adults]);
  }

  function pairedProductsWithRadicals(r, hard = false) {
    const a=int(r,3,10), b=int(r,2,6), p=pick(r,[2,3,5,6,7,10,11]);
    if (hard) {
      const shift=int(r,2,7);
      const x=a*a+b*b*p, y=2*a*b, mixed=Math.abs(a*a-b*b*p);
      return numeric('Rút gọn tích hai căn liên hợp rồi tính hiệu có điều kiện dấu',
        `Đặt $A=\\sqrt{${x}+${y}\\sqrt{${p}}}$ và $B=\\sqrt{${x}-${y}\\sqrt{${p}}}$. Tính $(A-B)^2+${shift}$.`,
        2*x-2*mixed+shift,
        `Hai biểu thức dưới căn là bình phương của $${a}+${b}\\sqrt{${p}}$ và $${a}-${b}\\sqrt{${p}}$, nên không âm. Vì thế $AB=\\sqrt{${x}^2-${y}^2\\cdot${p}}=${mixed}$. Do đó $(A-B)^2+${shift}=A^2+B^2-2AB+${shift}=${2*x-2*mixed+shift}$.`,
        [2*x+shift, 2*x+2*mixed+shift, 2*a*a+shift]);
    }
    return numeric('Tách thừa số chính phương rồi cộng các căn đồng dạng',
      `Biết $\\sqrt{${a*a*p}}+\\sqrt{${b*b*p}}=m\\sqrt{${p}}$. Tính $m$.`,
      a+b,
      `Hạng tử thứ nhất bằng $${a}\\sqrt{${p}}$ và hạng tử thứ hai bằng $${b}\\sqrt{${p}}$. Cộng hệ số của căn chung, được $m=${a+b}$.`,
      [a*b, a*a+b*b, a+b+p]);
  }

  function movingParallelChords(r) {
    const [a,b,c]=pick(r,[[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k=int(r,1,7), extra=int(r,1,6);
    const R=c*k, old=a*k, end=R+extra, drift=end-old;
    return numeric('Xác định lúc tiếp xúc khi đường thẳng dịch ra xa tâm đường tròn',
      `Một đường thẳng cắt đường tròn bán kính $${R}$ cm theo dây dài $${2*b*k}$ cm. Đường thẳng được dịch song song theo hướng ra xa tâm. Nếu dừng sau khi dịch $${drift}$ cm, đường thẳng ở vị trí cuối cách tiếp tuyến song song đã đi qua bao nhiêu xentimét?`,
      extra,
      `Đường vuông góc từ tâm đi qua trung điểm dây. Với nửa dây $${b*k}$ cm, khoảng cách ban đầu từ tâm đến đường là $\\sqrt{${R}^2-${b*k}^2}=${old}$ cm. Tiếp tuyến song song ở phía đang dịch cách tâm $${R}$ cm. Vị trí cuối cách tâm $${old}+${drift}=${end}$ cm, nên đã vượt tiếp tuyến $${extra}$ cm.`,
      [drift, R-old, old+extra]);
  }

  function polygonDiagonals(r) {
    const n=int(r,5,17), gap=int(r,2,6);
    const half=n*(n-3)/2, more=(n+gap)*(n+gap-3)/2;
    return numeric('Nối góc quay của đa giác đều với số đường chéo khi tăng số cạnh',
      `Một đa giác đều có góc ngoài bằng $${f(360,n)}$ độ. Một đa giác đều khác có nhiều hơn $${gap}$ cạnh. Đa giác thứ hai có nhiều hơn đa giác thứ nhất bao nhiêu đường chéo?`,
      more-half,
      `Tổng các góc ngoài bằng $360^\\circ$ nên đa giác đầu có $${n}$ cạnh. Một đa giác $m$ cạnh có $m(m-3)/2$ đường chéo, do mỗi đỉnh nối được $m-3$ đỉnh và mỗi đường được đếm hai lần. Hai số đường chéo lần lượt là $${half}$ và $${more}$. Hiệu là $${more-half}$.`,
      [more,2*(more-half),gap*(n-3)]);
  }

  function vectorScalingOnLine(r, hard = false) {
    const a=int(r,2,8), b=int(r,2,7), k=int(r,3,9);
    if (hard) {
      const ratio=int(r,2,5);
      const x=a*k,y=(ratio+1)*x;
      return numeric('Dùng vectơ ngược hướng để tìm khoảng cách giữa hai điểm chia ngoài',
        `Ba điểm $A,B,C$ thẳng hàng, $AB=${x}$ cm và $\\overrightarrow{AC}=-${ratio}\\overrightarrow{AB}$. Lấy $D$ trên tia $AB$ sao cho $\\overrightarrow{BD}=${b}\\overrightarrow{AB}$. Tính $CD$ theo xentimét.`,
        y+b*x,
        `Từ hệ số âm, $C$ ở phía đối diện với $B$ qua $A$ và $AC=${ratio*x}$ cm. Hệ số dương ở $\\overrightarrow{BD}$ cho $D$ nằm sau $B$, với $BD=${b*x}$ cm. Vậy $CD=CA+AB+BD=${y+b*x}$ cm.`,
        [y, b*x, y-b*x]);
    }
    return numeric('Suy độ dài sau hai phép nhân liên tiếp một vectơ với số',
      `Vectơ $\\vec u$ dài $${k}$ đơn vị. Đặt $\\vec v=-${a}\\vec u$ và $\\vec w=${b}\\vec v$. Tính độ dài $\\vec w$.`,
      a*b*k,
      `Nhân với một số làm độ dài nhân với trị tuyệt đối của số đó. Vậy $|\\vec v|=${a*k}$ và $|\\vec w|=${b}\\cdot${a*k}=${a*b*k}$.`,
      [a*k, b*k, (a+b)*k]);
  }

  function diagonalVectors(r) {
    const [a,b,c]=pick(r,[[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    const k=int(r,1,8);
    return numeric('Nhận ra các vectơ cùng hướng nằm trên một đường chéo qua tâm',
      `Cho hình chữ nhật $ABCD$ có $AB=${a*k}$ cm, $BC=${b*k}$ cm và hai đường chéo cắt nhau tại $O$. Xét các vectơ khác vectơ-không, có điểm đầu và điểm cuối trong năm điểm $A,B,C,D,O$, cùng hướng với $\\overrightarrow{AO}$. Tổng độ dài của các vectơ đó là bao nhiêu xentimét?`,
      2*c*k,
      `Những vectơ cùng hướng với $\\overrightarrow{AO}$ là $\\overrightarrow{AO}$, $\\overrightarrow{OC}$ và $\\overrightarrow{AC}$. Các cạnh và đường chéo $BD$ không song song với $AC$. Vì $AO+OC=AC$, tổng độ dài là $2AC$. Theo Pythagore, $AC=${c*k}$ cm, nên tổng là $${2*c*k}$ cm.`,
      [c*k, 3*c*k, 2*(a+b)*k]);
  }

  function perpendicularBisectorIntercept(r) {
    const x=int(r,2,7), y=int(r,2,7), p=int(r,2,6), q=int(r,2,6), k=int(r,2,5);
    const a=x-p*k,b=y-q*k,c=x+p*k,d=y+q*k;
    return numeric('Tìm một giao điểm của đường trung trực qua pháp tuyến',
      `Trong mặt phẳng tọa độ, đường trung trực của đoạn nối $A(${a};${b})$ và $B(${c};${d})$ cắt trục $Ox$ tại $P(t;0)$. Tính $${p}t$.`,
      p*x+q*y,
      `Trung điểm là $(${x};${y})$. Vectơ $\\overrightarrow{AB}=(${2*p*k};${2*q*k})$ vuông góc với đường trung trực, nên có thể dùng $(${p};${q})$ làm pháp tuyến. Phương trình là $${p}(x-${x})+${q}(y-${y})=0$. Thay $P(t;0)$ cho $${p}t=${p*x+q*y}$.`,
      [p*x-q*y,q*x+p*y,2*(p*x+q*y)]);
  }

  return {
    'g9/review-word-problems-equations': { VD: ticketExchange, VDC: (r) => ticketExchange(r,true) },
    'g9/simplifying-root-expressions': { VD: pairedProductsWithRadicals, VDC: (r) => pairedProductsWithRadicals(r,true) },
    'g9/line-circle-positions': { VDC: movingParallelChords },
    'g9/regular-polygons': { VDC: polygonDiagonals },
    'g10/scalar-multiplication': { VD: vectorScalingOnLine, VDC: (r) => vectorScalingOnLine(r,true) },
    'g10/vector-basics': { VDC: diagonalVectors },
    'g10/equation-of-a-line': { VDC: perpendicularBisectorIntercept }
  };
};

