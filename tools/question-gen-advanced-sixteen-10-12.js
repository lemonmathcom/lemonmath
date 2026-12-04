'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function correctedMedian(r) {
    const start = int(r, 4, 12), a = int(r, 2, 7), b = int(r, 2, 8), c = int(r, 2, 6);
    const gap = int(r, 2, 7), d = int(r, 1, 5);
    const values = [start,start+a,start+a+b,start+a+b+c,start+a+b+c+gap,start+a+b+c+gap+d,start+a+b+c+gap+d+5];
    const replace = start-2;
    return numeric('Theo dõi vị trí trung vị khi sửa một số liệu ở cuối dãy',
      `Mẫu gồm bảy giá trị đã sắp tăng dần $${values.join(',\\ ')}$. Sửa giá trị lớn nhất thành $${replace}$, còn sáu giá trị khác giữ nguyên. Trung vị của mẫu giảm bao nhiêu?`,
      c,
      `Trung vị của mẫu bảy giá trị là giá trị ở vị trí thứ tư. Trước khi sửa, đó là $${values[3]}$. Số thay thế $${replace}$ nhỏ hơn mọi số còn lại, nên đứng đầu dãy mới. Vị trí thứ tư mới chứa giá trị ở vị trí thứ ba cũ là $${values[2]}$. Trung vị giảm $${values[3]}-${values[2]}=${c}$.`,
      [a, b+c, c+gap]);
  }

  function missingGeometricTerm(r) {
    const a = int(r, 2, 8), q = int(r, 2, 6);
    return numeric('Dùng hai số hạng cách đều để tìm công bội dương và số hạng tiếp theo',
      `Một cấp số nhân có công bội dương, số hạng thứ hai là $${a}$ và số hạng thứ tư là $${a*q*q}$. Tính tổng số hạng thứ ba và số hạng thứ năm.`,
      a*q+a*q**3,
      `Gọi công bội là $r>0$. Từ số hạng thứ hai đến số thứ tư qua hai lần nhân $r$, nên $r^2=${a*q*q}:${a}=${q*q}$ và $r=${q}$. Số thứ ba là $${a*q}$, số thứ năm là $${a*q**3}$. Vậy tổng bằng $${a*q+a*q**3}$.`,
      [a*q*q+a*q**3, a*q+a*q*q, a*q**3]);
  }

  function meanFromShiftedGroup(r) {
    const start = int(r, 4, 19), step = 4*int(r, 1, 5), count = int(r, 3, 9);
    const middle = start+3*step/2;
    return numeric('Tính số trung bình khi nhóm cao nhất có tần số gấp đôi',
      `Một mẫu ghép thành ba khoảng $[${start};${start+step})$, $[${start+step};${start+2*step})$ và $[${start+2*step};${start+3*step})$. Tần số lần lượt là $${count},${count},${2*count}$. Số trung bình ước lượng từ các điểm giữa lớn hơn điểm giữa của nhóm thứ hai bao nhiêu?`,
      step/4,
      `Lấy mỗi điểm giữa trừ điểm giữa nhóm thứ hai là $${middle}$. Ba độ lệch lần lượt là $-${step},0,${step}$. Nhân với các tần số rồi cộng, tổng độ lệch bằng $-${count*step}+${2*count*step}=${count*step}$. Chia cho $${4*count}$ số liệu, số trung bình cao hơn $${step/4}$ đơn vị.`,
      [step/2, step, middle]);
  }

  function exactlyOneSuccess(r) {
    const a = int(r, 3, 9), b = int(r, 2, 8);
    const win = a*(10-b)+(10-a)*b;
    const { n, d } = Q(win, 100);
    return numeric('Cộng hai trường hợp loại trừ để tính xác suất đúng một thành công',
      `An và Bình thực hiện hai phép thử độc lập. Xác suất thành công lần lượt là $${f(a,10)}$ và $${f(b,10)}$. Xác suất có đúng một người thành công là phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Chỉ An thành công có xác suất $${f(a,10)}\\cdot${f(10-b,10)}=${f(a*(10-b),100)}$. Chỉ Bình thành công có xác suất $${f(10-a,10)}\\cdot${f(b,10)}=${f((10-a)*b,100)}$. Hai trường hợp rời nhau, nên kết quả là $${f(win,100)}=${f(n,d)}$. Tổng tử và mẫu bằng $${n+d}$.`,
      [win+100, d, n+d+1]);
  }

  function reverseTestBayes(r) {
    const a = int(r, 2, 8), t = int(r, 7, 9), f0 = int(r, 1, 4);
    const positives = a*t+(10-a)*f0, correct = a*t;
    const { n, d } = Q(correct,positives);
    return numeric('Khôi phục tỉ lệ ban đầu bằng xác suất toàn phần rồi dùng Bayes',
      `Một lô sản phẩm gồm hàng lỗi và hàng đạt chuẩn. Máy kiểm tra báo lỗi với xác suất $${10*t}\\%$ nếu sản phẩm thực sự lỗi, và $${10*f0}\\%$ nếu sản phẩm đạt chuẩn. Lấy ngẫu nhiên một sản phẩm, xác suất máy báo lỗi là $${positives}\\%$. Biết máy đã báo lỗi, xác suất sản phẩm thực sự lỗi là phân số tối giản $m/n$. Tính $m+n$.`,
      n+d,
      `Gọi $p$ là xác suất sản phẩm thực sự lỗi. Theo công thức xác suất toàn phần, $${f(t,10)}p+${f(f0,10)}(1-p)=${f(positives,100)}$. Giải ra $p=${f(a,10)}$. Xác suất sản phẩm vừa lỗi vừa bị báo lỗi là $${f(a,10)}\\cdot${f(t,10)}=${f(correct,100)}$. Chia cho xác suất máy báo lỗi, được $${f(correct,positives)}=${f(n,d)}$. Vậy $m+n=${n+d}$.`,
      [positives+correct, n+d+1, positives-correct]);
  }

  function quadraticMinimum(r) {
    const k = int(r, 3, 9), left = int(r, 1, k-1), right = k+int(r, 1, k-1), c = int(r, 3, 11);
    return numeric('Tìm giá trị nhỏ nhất của tổng bình phương khi hai số có tổng cố định',
      `Trên đoạn $[${left};${right}]$, tìm giá trị nhỏ nhất của $g(x)=x^2+(${2*k}-x)^2+${c}$.`,
      2*k*k+c,
      `Ta có $g(x)=2(x-${k})^2+${2*k*k+c}$. Số hạng chứa bình phương luôn không âm và bằng $0$ tại $x=${k}$, một điểm thuộc đoạn đã cho. Vậy giá trị nhỏ nhất là $${2*k*k+c}$.`,
      [2*left*left+c, (2*k)**2+c, k*k+c]);
  }

  function integralOfDerivative(r) {
    const a = int(r, 1, 6), delta = int(r, 2, 6), b = a+delta;
    const first = int(r, 2, 8), last = first+int(r, 3, 9), k = int(r, 2, 5);
    return numeric('Dùng hai giá trị đầu mút để tính tích phân của một đạo hàm',
      `Hàm $F$ có đạo hàm liên tục trên $[${a};${b}]$, với $F(${a})=${first}$ và $F(${b})=${last}$. Tính $\\int_{${a}}^{${b}}[${k}F'(x)+2]\\,dx$.`,
      k*(last-first)+2*delta,
      `Theo định lí cơ bản của giải tích, tích phân của $F'$ bằng $F(${b})-F(${a})=${last-first}$. Tích phân của hằng số $2$ bằng $2(${b}-${a})=${2*delta}$. Cộng hai phần, được $${k}\\cdot${last-first}+${2*delta}=${k*(last-first)+2*delta}$.`,
      [k*(last-first), k*(last+first)+2*delta, k*(last-first)+2]);
  }

  return {
    'g10/central-tendency': { VD: correctedMedian },
    'g11/geometric-progressions': { VD: missingGeometricTerm },
    'g11/grouped-central-tendency': { VD: meanFromShiftedGroup },
    'g11/multiplication-rule': { VD: exactlyOneSuccess },
    'g12/practice-paper-thpt-4': { VDC: reverseTestBayes },
    'g12/max-min-values': { VD: quadraticMinimum },
    'g12/practice-paper-thpt-1': { VD: integralOfDerivative }
  };
};

