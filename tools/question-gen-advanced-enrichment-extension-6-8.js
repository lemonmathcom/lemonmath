'use strict';

module.exports = function ({ int, f, numeric }) {
  function positionValue(r, hard = false) {
    const a = int(r, 2, 7), b = int(r, 1, 9), d = int(r, a+1, 9);
    if (hard) {
      const difference = 90*(d-a);
      return numeric('Tìm chữ số hàng chục bằng cách so hai vị trí chèn cùng một chữ số',
        `Một số có hai chữ số và chữ số hàng đơn vị là $${b}$. Chèn chữ số $${d}$ vào trước cả hai chữ số thì được số lớn hơn $${difference}$ so với khi chèn chữ số $${d}$ vào giữa. Tìm số ban đầu.`,
        10*a+b,
        `Gọi chữ số hàng chục ban đầu là $x$. Số chèn ở đầu bằng $${100*d}+10x+${b}$, còn số chèn ở giữa bằng $100x+${10*d+b}$. Hiệu hai số là $90(${d}-x)=${difference}$. Vậy $x=${a}$ và số ban đầu là $${10*a+b}$.`,
        [10*d+b,10*b+a,10*a+d]);
    }
    const c = int(r, 0, 9);
    return numeric('Tính tổng giá trị của hai chữ số giống nhau ở hai hàng khác nhau',
      `Trong cách viết số $${1000*a+100*c+10*a+b}$, hai chữ số $${a}$ ở hàng nghìn và hàng chục có tổng giá trị bằng bao nhiêu?`,
      1010*a,
      `Chữ số ở hàng nghìn có giá trị $${1000*a}$, chữ số ở hàng chục có giá trị $${10*a}$. Hai giá trị cộng lại được $${1010*a}$.`,
      [2*a,100*a+10*a,1000*a]);
  }

  function rankedAngles(r, hard = false) {
    const a = int(r, 24, 42), delta = int(r, 3, 9);
    if (hard) {
      const b = a + delta;
      return numeric('Dùng thứ tự cạnh để đặt hai dữ kiện góc vào đúng vị trí',
        `Tam giác $ABC$ có $AB\\gt AC\\gt BC$. Góc lớn nhất hơn góc nhỏ nhất $${180-2*a-b}^\\circ$, còn góc ở giữa hơn góc nhỏ nhất $${delta}^\\circ$. Tính số đo góc đối diện với cạnh $AB$ theo độ.`,
        180-a-b,
        `Cạnh dài hơn đối diện với góc lớn hơn, nên $\\widehat C\\gt\\widehat B\\gt\\widehat A$. Gọi góc $A$ bằng $x^\\circ$. Tổng ba góc theo dữ kiện là $3x+${delta}+${180-2*a-b}=180$. Giải ra $x=${a}$. Do đó góc $C$ bằng $${180-a-b}^\\circ$.`,
        [a,b,180-2*a-b]);
    }
    const b = int(r, 46, 62), c = 180-a-b;
    return numeric('Tính hiệu hai góc đối diện với cạnh dài và cạnh trung bình',
      `Tam giác $ABC$ có $\\widehat A=${a}^\\circ$ và $\\widehat B=${b}^\\circ$. Góc đối diện cạnh dài nhất lớn hơn góc đối diện cạnh dài thứ hai bao nhiêu độ?`,
      c-b,
      `Góc còn lại là $\\widehat C=180^\\circ-${a}^\\circ-${b}^\\circ=${c}^\\circ$. Vì $${a}\\lt ${b}\\lt ${c}$, hai cạnh dài nhất đối diện với $C$ và $B$. Hiệu góc bằng $${c-b}^\\circ$.`,
      [b-a,c-a,c]);
  }

  function correspondingAreas(r, hard = false) {
    const a = int(r, 3, 8), b = a+int(r, 2, 5), u = int(r, 1, 2);
    if (hard) {
      return numeric('Dùng cạnh–góc–cạnh để suy diện tích từ tỉ số đồng dạng rồi tìm chênh lệch',
        `Cho hai tam giác $ABC$ và $DEF$ có $\\widehat B=\\widehat E$. Các cạnh kề góc $B$ dài $${2*a}$ và $${3*a}$ cm, các cạnh kề góc $E$ dài $${2*b}$ và $${3*b}$ cm. Tổng diện tích hai tam giác bằng $${u*(a*a+b*b)}$ cm². Tính diện tích tam giác lớn trừ diện tích tam giác nhỏ theo cm².`,
        u*(b*b-a*a),
        `Hai cặp cạnh kề các góc bằng nhau có tỉ số $${f(a,b)}$, nên hai tam giác đồng dạng theo cạnh–góc–cạnh. Tỉ số diện tích là $${f(a*a,b*b)}$. Mỗi phần diện tích bằng $${u*(a*a+b*b)}:(${a*a}+${b*b})=${u}$ cm². Lấy hiệu được $${u*(b*b-a*a)}$ cm².`,
        [u*(b-a),u*a*a,u*b*b]);
    }
    const k = int(r, 2, 5);
    return numeric('Nhận ra hai tam giác đồng dạng theo ba cạnh rồi tính hệ số chu vi',
      `Một tam giác có ba cạnh dài $${a}$, $${b}$ và $${a+b-1}$ cm. Tam giác thứ hai có ba cạnh dài $${k*b}$, $${k*(a+b-1)}$ và $${k*a}$ cm. Tính hiệu chu vi tam giác thứ hai và tam giác thứ nhất, theo cm.`,
      (k-1)*(2*(a+b)-1),
      `Sắp xếp theo thứ tự độ dài, mỗi cạnh của tam giác thứ hai gấp $${k}$ lần cạnh tương ứng của tam giác thứ nhất. Theo trường hợp cạnh–cạnh–cạnh, hai tam giác đồng dạng. Chu vi thứ nhất là $${2*(a+b)-1}$ cm, nên hiệu chu vi là $${(k-1)*(2*(a+b)-1)}$ cm.`,
      [k*(2*(a+b)-1),2*(a+b)-1,(k-1)*(a+b)]);
  }

  return {
    'g6/writing-natural-numbers': { VD: positionValue, VDC: r=>positionValue(r,true) },
    'g7/angles-and-opposite-sides': { VD: rankedAngles, VDC: r=>rankedAngles(r,true) },
    'g8/triangle-similarity-conditions': { VD: correspondingAreas, VDC: r=>correspondingAreas(r,true) }
  };
};
