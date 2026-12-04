'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function operations(r, hard = false) {
    const a = int(r, 3, 9), b = int(r, 2, 8), c = int(r, 2, 6), d = int(r, 2, 6);
    if (hard) {
      const answer = a*b+c-d;
      return numeric('Chọn đúng một cặp ngoặc để tạo giá trị lớn nhất',
        `Xét biểu thức $${a}\\cdot ${b}+${c}-${d}$. Được phép đặt đúng một cặp ngoặc quanh đúng hai số liền nhau và dấu phép tính ở giữa. Giá trị lớn nhất có thể nhận được là bao nhiêu?`,
        a*(b+c)-d,
        `Đặt ngoặc quanh tích đầu hoặc quanh hiệu cuối đều cho $${answer}$. Nếu đặt quanh tổng ở giữa, ta được $${a}\\cdot(${b}+${c})-${d}=${a*(b+c)-d}$. Giá trị này tăng thêm $(${a}-1)\\cdot ${c}$ so với hai cách kia, nên là lớn nhất.`,
        [answer, a*(b+c-d), a*b+c+d]);
    }
    return numeric('Thay số vào lũy thừa rồi chia trước khi cộng',
      `Tính giá trị $${a}+${c*d*d}:(${d}^2)-${b}$.`,
      a+c-b,
      `Tính lũy thừa trước, được $${d}^2=${d*d}$. Tiếp theo $${c*d*d}:${d*d}=${c}$. Cuối cùng tính $${a}+${c}-${b}=${a+c-b}$.`,
      [a+c+b, c, (a+c)*d-b]);
  }

  function fractionComparison(r, hard = false) {
    const a = int(r, 2, 9), b = int(r, 3, 8);
    if (hard) {
      const u = int(r, 4, 12), v = int(r, 3, 13);
      const x = u+v+Math.min(u,v);
      return numeric('Tìm tổng lớn nhất của hai mẫu theo số phần còn thiếu để đủ một đơn vị',
        `Cho hai phân số $${f('m-1','m')}$ và $${f('n-1','n')}$, với $m,n$ là các số nguyên dương lớn hơn $1$. Biết $${f('m-1','m')}\\le ${f(u-1,u)}$, $${f('n-1','n')}\\le ${f(v-1,v)}$ và $m+n$ phải chia hết cho $3$. Tìm giá trị lớn nhất của $m+n$.`,
        u+v-(u+v)%3,
        `Phần thiếu đến $1$ lần lượt ít nhất là $${f(1,u)}$ và $${f(1,v)}$. Do đó $m\\le ${u}$, $n\\le ${v}$. Bội của $3$ lớn nhất không vượt $${u+v}$ là $${u+v-(u+v)%3}$. Có thể đạt bằng cách lấy $n=${v}$ và $m=${u-(u+v)%3}$, vẫn lớn hơn $1$.`,
        [u+v, u+v-3, x]);
    }
    const numerator = a*b+1;
    return numeric('Đọc vị trí của phân số giữa hai hỗn số cùng mẫu phần lẻ',
      `Sắp ba số $${a}${f(2,b+2)}$, $${f(numerator,b)}$ và $${a-1}${f(b+1,b+2)}$ theo thứ tự tăng dần. Số ở giữa có phần nguyên bằng $${a}$. Khi viết số ở giữa dưới dạng phân số tối giản, tử số là bao nhiêu?`,
      numerator,
      `Hỗn số có phần nguyên $${a-1}$ đứng đầu. So sánh hai phần lẻ còn lại, $${f(1,b)}\\lt ${f(2,b+2)}$. Số ở giữa là $${f(numerator,b)}$, đã tối giản vì tử số chia cho $${b}$ dư $1$.`,
      [a*(b+2)+2, numerator+b, b]);
  }

  function integerLedger(r) {
    const morning = int(r, 5, 18), evening = int(r, 8, 15), refund = int(r, 2, 8);
    const closing = int(r, -9, 3), start = closing-morning+evening-refund;
    return numeric('Lần ngược sổ biến động có khoản hoàn trả để tìm số đầu ngày',
      `Một tài khoản theo dõi điểm có thể mang số âm. Buổi sáng cộng $${morning}$ điểm, buổi chiều trừ $${evening}$ điểm, rồi hoàn trả $${refund}$ điểm từ khoản đã trừ. Cuối ngày tài khoản có $${closing}$ điểm. Đầu ngày tài khoản có bao nhiêu điểm?`,
      start,
      `Từ số cuối ngày, lần ngược theo thứ tự: trừ điểm hoàn trả, cộng lại điểm bị trừ, rồi trừ điểm cộng buổi sáng. Ta được $(${closing})-${refund}+${evening}-${morning}=${start}$ điểm.`,
      [closing+morning-evening+refund, start+refund, closing-morning-evening-refund]);
  }

  function hexagonMosaic(r) {
    const k = int(r, 2, 10), side = int(r, 2, 9);
    return numeric('Đếm cạnh biên của dải lục giác có gắn thêm tam giác đều',
      `Xếp $${k}$ lục giác đều cạnh $${side}$ cm thành một hàng. Mỗi cặp liên tiếp chung đúng một cạnh, các cặp khác rời nhau. Gắn một tam giác đều cùng cỡ cạnh ra ngoài ở mỗi đầu hàng, mỗi tam giác chung đúng một cạnh với lục giác đầu mút và không gặp các hình khác. Chu vi đường bao là bao nhiêu cm?`,
      (4*k+4)*side,
      `Tổng số cạnh tính riêng từng hình là $6\\cdot ${k}+2\\cdot3$. Có $${k-1}$ cạnh chung giữa các lục giác và $2$ cạnh chung với hai tam giác. Mỗi cạnh chung phải bỏ hai lượt. Còn $6\\cdot ${k}+6-2\\cdot ${k+1}=${4*k+4}$ cạnh ngoài, mỗi cạnh dài $${side}$ cm.`,
      [(4*k+2)*side, (6*k+6)*side, (5*k+5)*side]);
  }

  function decimalMeter(r, hard = false) {
    const a = int(r, 11, 37), b = int(r, 12, 36), c = int(r, 3, 15);
    if (hard) {
      const base = int(r, 10, 40), difference = int(r, 1, 9);
      const liters = ((a+b)*base+b*difference)/100;
      return numeric('Tách phần tiêu thụ tăng thêm để suy ngược tốc độ thập phân',
        `Một máy bơm chạy $${a/10}$ phút ở chế độ thường, rồi chạy $${b/10}$ phút ở chế độ nhanh. Mỗi phút chế độ nhanh bơm nhiều hơn chế độ thường $${difference/10}$ lít. Tổng lượng nước bơm được là $${liters}$ lít. Chế độ thường bơm bao nhiêu lít mỗi phút?`,
        base/10,
        `Lượng bơm tăng thêm trong chặng nhanh là $${b/10}\\cdot ${difference/10}=${b*difference/100}$ lít. Bỏ phần này, lượng nước còn lại bằng mức thường nhân toàn bộ $${(a+b)/10}$ phút. Chia $${(a+b)*base/100}$ cho $${(a+b)/10}$ được $${base/10}$ lít mỗi phút.`,
        [(base+difference)/10, base/100, (base+1)/10]);
    }
    return numeric('Đọc chênh lệch giữa hai đồng hồ có cùng mức bù ban đầu',
      `Hai đồng hồ đã được đặt cùng một chỉ số ban đầu. Lần lượt chúng tăng thêm $${a/10}$ và $${b/10}$ đơn vị. Sau đó đồng hồ thứ nhất tăng thêm $${c/10}$ đơn vị. Lấy chỉ số hiện tại của đồng hồ thứ nhất trừ đồng hồ thứ hai. Kết quả là bao nhiêu?`,
      (a+c-b)/10,
      `Hai chỉ số ban đầu bằng nhau nên triệt tiêu khi trừ. Chỉ cần tính $${a/10}+${c/10}-${b/10}=${(a+c-b)/10}$.`,
      [(a-b-c)/10, (a+b-c)/10, (a+b+c)/10]);
  }

  function rationalPowers(r, hard = false) {
    const p = int(r, 2, 6), q = p+int(r, 1, 4), n = int(r, 2, 6);
    if (hard) {
      const { n: numerator, d } = Q(p*p-q*q,q*q);
      return numeric('Đặt thừa số lũy thừa chung để cộng hai số hữu tỉ',
        `Cho $a=-${f(p,q)}$. Viết $${f('a^{'+(n+2)+'}-a^{'+n+'}','a^{'+n+'}')}$ dưới dạng $-m/n$ với $m/n$ là phân số dương tối giản. Tính $m+n$.`,
        d-numerator,
        `Do $a\\ne0$, tách $a^{${n}}$ ở tử rồi giản ước. Còn $a^2-1=${f(p*p,q*q)}-1=-${f(-numerator,d)}$. Vậy $m+n=${d-numerator}$.`,
        [d, -numerator, q*q+p*p]);
    }
    const { n: numerator, d } = Q(p*p,q*q);
    return numeric('Dùng tích có hai cơ số đối nhau để rút gọn số mũ',
      `Cho $a=${f(p,q)}$. Tính $${f('(-a)^{'+(2*n+2)+'}','a^{'+2*n+'}')}$ dưới dạng phân số tối giản $m/n$. Tìm $m+n$.`,
      numerator+d,
      `Số mũ ở tử là chẵn nên $(-a)^{${2*n+2}}=a^{${2*n+2}}$. Lấy hiệu số mũ còn $a^2=${f(numerator,d)}$. Vậy $m+n=${numerator+d}$.`,
      [numerator,d,p+q]);
  }

  function transposition(r, hard = false) {
    const d = int(r, 5, 13), a = int(r, 2, d-1), b = int(r, 1, d-2), x = int(r, 2, 10);
    if (hard) {
      const value = x*d + a + 2*b;
      return numeric('Gộp hai vế có mẫu chung trước khi chuyển số hạng',
        `Biết $x-\\left(${f(a,d)}+x-${f(b,d)}\\right)=${f('x-'+value,d)}$. Tính $x$.`,
        value-a+b,
        `Bỏ ngoặc ở vế trái, hai số hạng $x$ triệt tiêu, còn $${f(b-a,d)}$. Nhân hai vế với $${d}$, suy ra $x-${value}=${b-a}$ và $x=${value-a+b}$.`,
        [value+a-b, value-a-b, value+b]);
    }
    const { n,d: denominator } = Q(a+b,d);
    return numeric('Tìm số bị trừ còn thiếu rồi rút gọn phân số',
      `Biết $${f(a,d)}-\\left(x-${f(b,d)}\\right)=0$. Viết $x$ dưới dạng phân số tối giản dương $m/n$. Tính $m+n$.`,
      n+denominator,
      `Bỏ ngoặc, ta có $${f(a,d)}-x+${f(b,d)}=0$. Chuyển $x$ sang vế phải được $x=${f(a+b,d)}=${f(n,denominator)}$. Vậy $m+n=${n+denominator}$.`,
      [a+b+d+1, n, denominator]);
  }

  function intersectingTriangles(r) {
    const a = int(r, 7, 19), b = int(r, 7, 17), c = int(r, 2, 7);
    return numeric('Dùng hai tam giác bằng nhau để tìm độ dài qua giao điểm',
      `Hai đoạn $AD$ và $BC$ cắt nhau tại $O$. Có $OA=OD$, $OB=OC$ và tam giác $AOB$ có chu vi $${2*(a+b)-c-5}$ cm. Biết $AD=${2*a}$ cm, $BC=${2*b}$ cm. Tính độ dài $CD$ theo cm.`,
      a+b-c-5,
      `Hai góc $AOB$ và $DOC$ đối đỉnh. Cùng với $OA=OD$ và $OB=OC$, hai tam giác bằng nhau theo cạnh–góc–cạnh, suy ra $CD=AB$. Có $OA=${a}$ cm và $OB=${b}$ cm. Trừ hai cạnh này khỏi chu vi cho $AB=CD=${a+b-c-5}$ cm.`,
      [c+5,a+b,a+b-c-4]);
  }

  function validSurveyRows(r) {
    const all = int(r, 22, 40), both = int(r, 2, 5), onlyA = int(r, 3, 8), onlyB = int(r, 3, 8);
    return numeric('Lọc dữ liệu thiếu qua hai trường và loại đúng số bản ghi',
      `Bảng khảo sát có $${all}$ bản ghi. Có $${onlyA+both}$ bản thiếu trường A, $${onlyB+both}$ bản thiếu trường B và $${both}$ bản thiếu cả hai trường. Mỗi bản thiếu ít nhất một trường đều không hợp lệ. Sau khi loại các bản không hợp lệ, còn bao nhiêu bản?`,
      all-onlyA-onlyB-both,
      `Có $${onlyA+both}+${onlyB+both}-${both}=${onlyA+onlyB+both}$ bản thiếu ít nhất một trường vì các bản thiếu cả hai chỉ được tính một lần. Trừ khỏi $${all}$ được $${all-onlyA-onlyB-both}$ bản hợp lệ.`,
      [all-onlyA-onlyB-2*both,all-onlyA-onlyB,all-both]);
  }

  return {
    'g6/order-of-operations': { VD: operations, VDC: (r) => operations(r, true) },
    'g6/comparing-fractions-mixed-numbers': { VD: fractionComparison, VDC: (r) => fractionComparison(r, true) },
    'g6/add-subtract-integers': { VDC: integerLedger },
    'g6/triangles-squares-hexagons': { VDC: hexagonMosaic },
    'g6/decimal-numbers': { VD: decimalMeter, VDC: (r) => decimalMeter(r, true) },
    'g7/powers-of-rational-numbers': { VD: rationalPowers, VDC: (r) => rationalPowers(r, true) },
    'g7/operations-and-transposition': { VD: transposition, VDC: (r) => transposition(r, true) },
    'g7/congruence-sas-asa': { VDC: intersectingTriangles },
    'g7/g7-collecting-classifying-data': { VDC: validSurveyRows }
  };
};
