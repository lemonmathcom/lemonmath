'use strict';

module.exports = function ({ int, pick, f, numeric }) {
  function extraPrime(r) {
    const p = pick(r, [2, 3, 5]), q = pick(r, [7, 11, 13, 17]), n = int(r, 2, 6);
    const value = p ** n * q;
    return numeric('Tìm thừa số cần nhân để số mũ của mọi thừa số nguyên tố đều chẵn',
      `Số $N=${value}$ có phân tích ra thừa số nguyên tố là $${p}^{${n}}\\cdot${q}$. Tìm số tự nhiên dương nhỏ nhất có thể nhân với $N$ để được một số chính phương.`,
      q * (n % 2 ? p : 1),
      `Trong một số chính phương, mọi số mũ trong phân tích nguyên tố đều chẵn. Ta phải nhân thêm $${q}$ để số mũ của $${q}$ từ $1$ thành $2$. Số mũ $${n}$ của $${p}$ ${n % 2 ? 'lẻ nên cần nhân thêm một thừa số $' + p + '$' : 'đã chẵn'}. Vậy thừa số cần nhân nhỏ nhất là $${q * (n % 2 ? p : 1)}$.`,
      [p, q*q, value]);
  }

  function largestSquareTile(r) {
    const a = int(r, 3, 11), k = int(r, 2, 12);
    const w = a*k, h = (a+1)*k;
    return numeric('Dùng ước chung lớn nhất để chọn kích thước viên gạch',
      `Một tấm bảng chữ nhật dài $${h}$ cm, rộng $${w}$ cm. Phủ kín bảng bằng các miếng hình vuông bằng nhau, cạnh song song với mép bảng, không cắt miếng nào. Cạnh dài nhất có thể của mỗi miếng vuông bằng bao nhiêu xentimét?`,
      k,
      `Vì phải phủ kín theo hàng và cột, cạnh mỗi miếng phải là ước chung của $${w}$ và $${h}$. Hai số $${a},${a+1}$ nguyên tố cùng nhau, nên ước chung lớn nhất của $${w},${h}$ là $${k}$. Với cạnh $${k}$ cm, xếp được $${a}$ miếng theo chiều rộng và $${a+1}$ theo chiều dài.`,
      [a, 2*k, w]);
  }

  function equivalentPortions(r) {
    const a=int(r,2,8), b=a+1, k=int(r,2,8), m=int(r,2,6);
    const portion= f(a*k,b*k);
    return numeric('Tìm tử số của phân số bằng nhau khi mẫu thay đổi',
      `Một sơ đồ tô màu $${portion}$ diện tích. Vẽ sơ đồ khác chia thành $${b*m}$ phần bằng nhau nhưng giữ nguyên tỉ lệ tô màu. Cần tô bao nhiêu phần?`,
      a*m,
      `Rút gọn $${portion}$ được $${f(a,b)}$. Muốn có mẫu $${b*m}$, nhân cả tử và mẫu với $${m}$. Vậy tô $${a*m}$ phần.`,
      [a*k, b*m, a*(k+m)]);
  }

  function compareDecimalPrices(r) {
    const length=int(r,2,7), delta=int(r,3,14), rate=int(r,5,17), extra=int(r,1,3);
    const bigger=rate*10+delta, small=rate*10;
    const dec=(n)=>String(n/10).replace('.', '{,}');
    return numeric('Đổi đơn vị rồi tính tiền chênh lệch bằng phép nhân số thập phân',
      `Hai cửa hàng bán cùng loại dây. Cửa hàng A bán $${dec(small)}$ nghìn đồng mỗi mét, cửa hàng B bán $${dec(bigger)}$ nghìn đồng mỗi mét. Mua $${(length+extra)*100}$ cm dây, tiền ở B nhiều hơn ở A bao nhiêu đồng?`,
      (length+extra)*delta*100,
      `Lượng dây là $${length+extra}$ m. Mỗi mét ở B đắt hơn $${dec(bigger)}-${dec(small)}=${dec(delta)}$ nghìn đồng, tức $${delta*100}$ đồng. Nhân số mét được $${(length+extra)*delta*100}$ đồng.`,
      [(length+extra)*delta, (length+extra)*delta*10, length*delta*100]);
  }

  function powersWithSign(r) {
    const a=int(r,2,6), b=a+int(r,1,3), p=int(r,3,9), q=int(r,1,p-1);
    const sign=(p+q)%2 ? -1 : 1;
    return numeric('Xác định dấu của thương hai lũy thừa trước khi rút gọn',
      `Rút gọn $P=\\left(-${f(a,b)}\\right)^{${p}}:\\left(-${f(a,b)}\\right)^{${q}}$. Nếu $P=\\varepsilon\\left(${f(a,b)}\\right)^m$ với $\\varepsilon$ bằng $1$ hoặc $-1$, tính $m+\\varepsilon$.`,
      p-q+sign,
      `Chia hai lũy thừa cùng cơ số, số mũ còn $m=${p}-${q}=${p-q}$. Lũy thừa của cơ số âm với số mũ $${p-q}$ có dấu ${sign===1?'dương':'âm'}, nên $\\varepsilon=${sign}$. Kết quả là $${p-q+sign}$.`,
      [p+q+sign, p-q, p-q-sign]);
  }

  function balancedAngles(r) {
    const d=int(r, 6,18), e=int(r,3,12);
    return numeric('Tìm một góc từ hai hiệu trong cùng một tam giác',
      `Trong tam giác $ABC$, góc $B$ lớn hơn góc $A$ đúng $${d}^\\circ$ và góc $C$ lớn hơn góc $A$ đúng $${e}^\\circ$. Tính $3\\widehat A$.`,
      180-d-e,
      `Tổng ba góc là $180^\\circ$. Hai góc $B,C$ lần lượt bằng $\\widehat A+${d}^\\circ$ và $\\widehat A+${e}^\\circ$. Vậy $3\\widehat A=180^\\circ-${d}^\\circ-${e}^\\circ=${180-d-e}^\\circ$.`,
      [(180-d-e)/3, 180+d-e, 180-d+e]);
  }

  function recoverLineGraph(r) {
    const p=int(r,18,34), fall=int(r,4,8), rise=int(r,7,14), final=int(r,3,9);
    return numeric('Khôi phục một giá trị trên biểu đồ đoạn thẳng từ tổng các mốc',
      `Biểu đồ đoạn thẳng ghi lượng nước dùng trong bốn ngày. Ngày đầu dùng $${p}$ lít, ngày thứ hai giảm $${fall}$ lít so với ngày đầu. Ngày thứ ba tăng $${rise}$ lít so với ngày thứ hai. Tổng lượng nước cả bốn ngày là $${4*p-3*fall+2*rise+final}$ lít. Tính lượng nước dùng ngày thứ tư.`,
      p-fall+rise+final,
      `Ba ngày đầu dùng lần lượt $${p}$, $${p-fall}$ và $${p-fall+rise}$ lít. Trừ tổng ba giá trị khỏi tổng bốn ngày, ta được lượng nước ngày thứ tư là $${p-fall+rise+final}$ lít.`,
      [p-fall+rise, p+final, 3*p-2*fall+rise]);
  }

  function squaredSum(r) {
    const s=int(r,8,17), a=int(r,2,s-1), b=s-a;
    return numeric('Tính tổng bình phương từ bình phương của tổng và tích',
      `Biết $x+y=${s}$ và $xy=${a*b}$. Tính $x^2+y^2$.`,
      a*a+b*b,
      `Từ $(x+y)^2=x^2+2xy+y^2$, suy ra $x^2+y^2=${s}^2-2\\cdot${a*b}=${a*a+b*b}$.`,
      [s*s, s*s-a*b, s*s+2*a*b]);
  }

  function factoredLinearParts(r) {
    const a=int(r,2,8), b=a+int(r,1,6), k=int(r,2,7);
    return numeric('Đặt hai nhóm hạng tử cùng nhân tử rồi nhận ra nghiệm nhỏ hơn',
      `Phương trình $${k}x(x+${a})+${k*b}(x+${a})=0$ có hai nghiệm phân biệt. Tìm nghiệm nhỏ hơn.`,
      -b,
      `Đặt $${k}(x+${a})$ làm nhân tử chung, thu được $${k}(x+${a})(x+${b})=0$. Hai nghiệm là $-${a}$ và $-${b}$. Vì $${b}>${a}$, nghiệm nhỏ hơn là $-${b}$.`,
      [-a, a, b]);
  }

  function absoluteFrequencyGap(r) {
    const p=int(r,2,5), sample=10*int(r,4,10), delta=int(r,2,9);
    const trueCount=p*sample/10, result=trueCount+delta;
    return numeric('Tính độ lệch giữa số lần quan sát được và số lần theo tỉ lệ lí thuyết',
      `Một vòng quay có $10$ ô bằng nhau, trong đó $${p}$ ô đỏ. Quay $${sample}$ lần, kim chỉ ô đỏ $${result}$ lần. Số lần chỉ ô đỏ nhiều hơn số lần tính theo xác suất lí thuyết bao nhiêu?`,
      delta,
      `Xác suất lí thuyết là $${f(p,10)}$. Theo tỉ lệ này, số lần chỉ ô đỏ ứng với $${sample}$ lượt là $${p}\\cdot${sample}:10=${trueCount}$. Thực tế nhiều hơn $${result}-${trueCount}=${delta}$ lần.`,
      [result, trueCount, delta+1]);
  }

  function entranceDiscount(r) {
    const a=int(r,2,7), b=int(r,2,9), c=int(r,3,12);
    const priceA=10*c, priceB=10*(c+a);
    return numeric('Lập hệ giá gốc từ một hóa đơn và một hóa đơn giảm theo từng món',
      `Một khách mua một món A và một món B hết $${priceA+priceB}$ nghìn đồng. Khách khác mua $2$ món A và $${b+2}$ món B. Khách thứ hai được giảm đúng $${a}$ nghìn đồng trên mỗi món B, nên trả $${2*priceA+(b+2)*(priceB-a)}$ nghìn đồng. Tìm giá gốc của một món B.`,
      priceB,
      `Cộng lại phần tiền đã giảm, đơn thứ hai theo giá gốc hết $${2*priceA+(b+2)*priceB}$ nghìn đồng. Trừ hai lần hóa đơn thứ nhất thì còn tiền của $${b}$ món B, bằng $${b*priceB}$ nghìn đồng. Do đó giá gốc một món B bằng $${priceB}$ nghìn đồng.`,
      [priceA, priceB-a, priceB+a]);
  }

  function radicalDifference(r) {
    const a=int(r,2,8), b=a+int(r,2,7), k=int(r,1,5);
    return numeric('Tìm số dưới căn còn thiếu từ hiệu hai căn bậc hai',
      `Tìm số không âm $x$ sao cho $\\sqrt{${(b*k)**2}}-\\sqrt{x}=${(b-a)*k}$.`,
      (a*k)**2,
      `Căn bậc hai số học của $${(b*k)**2}$ là $${b*k}$. Suy ra $\\sqrt{x}=${b*k}-${(b-a)*k}=${a*k}$. Bình phương hai vế được $x=${(a*k)**2}$.`,
      [a*k, ((b-a)*k)**2, (b*k)**2]);
  }

  function entranceFromIntersection(r) {
    const a=int(r,2,7), x=int(r,2,8), y=x+int(r,2,6);
    return numeric('Tìm khoảng cách hai hoành độ giao điểm của parabol và đường ngang',
      `Parabol $y=${a}x^2$ cắt đường thẳng ngang $y=${a*y*y}$ ở hai điểm. Hai hoành độ giao điểm cách nhau bao nhiêu đơn vị?`,
      2*y,
      `Hoành độ giao điểm thỏa $${a}x^2=${a*y*y}$, suy ra $x^2=${y*y}$. Hai nghiệm là $${y}$ và $-${y}$. Khoảng cách hai hoành độ là $${2*y}$.`,
      [y, 0, 2*a*y]);
  }

  return {
    'g6/prime-numbers': { VD: extraPrime },
    'g6/highest-common-factor': { VD: largestSquareTile },
    'g6/g6-equivalent-fractions': { VD: equivalentPortions },
    'g6/decimal-numbers': { VD: compareDecimalPrices },
    'g7/powers-of-rational-numbers': { VD: powersWithSign },
    'g7/triangle-angle-sum': { VD: balancedAngles },
    'g7/line-graphs': { VD: recoverLineGraph },
    'g8/squares-identities': { VD: squaredSum },
    'g8/factorising-polynomials': { VD: factoredLinearParts },
    'g8/experimental-theoretical-probability': { VD: absoluteFrequencyGap },
    'g9/practice-paper-grade10-3': { VDC: entranceDiscount },
    'g9/square-roots-radicals': { VD: radicalDifference },
    'g9/practice-paper-grade10-1': { VD: entranceFromIntersection }
  };
};

