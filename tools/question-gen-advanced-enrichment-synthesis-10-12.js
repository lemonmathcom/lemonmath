'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, f, numeric }) {
  function vectorScale(r, hard = false) {
    const a = int(r, 2, 7), b = int(r, 2, 8), h = int(r, 2, 12);
    if (hard) {
      return numeric('Tìm tham số để hai vectơ cùng phương và kiểm tra chiều',
        `Cho hai vectơ $(m-${h};${a*a})$ và $(-${b*b};${h}-m)$. Tìm $m$ để hai vectơ ngược hướng.`,
        h+a*b,
        `Hai vectơ cùng phương khi tích chéo bằng nhau, tức $(m-${h})^2=${a*a}\\cdot ${b*b}=${(a*b)**2}$. Tung độ vectơ thứ nhất dương, nên tung độ thứ hai phải âm để hai vectơ ngược hướng. Điều đó đòi hỏi $m\\gt ${h}$. Vậy $m=${h+a*b}$.`,
        [h-a*b,a*b,h+a+b]);
    }
    const k = int(r, 2, 5);
    return numeric('Tìm một tọa độ của tổ hợp vectơ từ hai điểm đầu cuối',
      `Cho $A(${a};${b})$, $B(${a+h};-${b})$ và vectơ $\\vec v=(${b};${h})$. Tính hoành độ của vectơ $${k}\\overrightarrow{AB}-\\vec v$.`,
      k*h-b,
      `Hoành độ của $\\overrightarrow{AB}$ bằng $${a+h}-${a}=${h}$. Nhân tọa độ này với $${k}$ rồi trừ hoành độ $${b}$ của $\\vec v$, ta được $${k*h-b}$.`,
      [k*h,b-k*h,k*h+b]);
  }

  function scaledCosineZeros(r) {
    const k = int(r, 2, 9), stemShift = int(r, 1, 8), periods = int(r, 2, 9);
    const start = f(stemShift+'\\pi',k);
    const end = f((stemShift+periods)+'\\pi',k);
    return numeric('Đếm nghiệm của một họ côsin sau khi đổi biến và đổi đoạn',
      `Có bao nhiêu nghiệm của $\\cos(${k}x-${stemShift}\\pi)=0$ trên đoạn $[${start};${end}]$?`,
      periods,
      `Đặt $t=${k}x-${stemShift}\\pi$. Đoạn mới là $[0;${periods}\\pi]$. Các nghiệm của $\\cos t=0$ có dạng $t=\\pi/2+j\\pi$ với $j$ nguyên. Trong đoạn mới, $j$ nhận các giá trị từ $0$ đến $${periods-1}$, nên có $${periods}$ nghiệm.`,
      [periods-1,periods+1,2*periods]);
  }

  function trigGrid(r) {
    const k = int(r, 2, 7), cycles = int(r, 1, 4), bound = int(r, 2, 11);
    const last = 12*cycles+bound;
    const residues = [1,3,5,9];
    const partial = residues.filter(t=>t<=bound).length;
    const {n,d} = Q(last,6*k);
    return numeric('Tách hai họ nghiệm có chu kỳ rồi đếm phần chu kỳ chưa trọn',
      `Phương trình $\\sin(${2*k}x)=\\cos(${k}x)$ có bao nhiêu nghiệm trên đoạn $[0;${f(n+'\\pi',d)}]$?`,
      4*cycles+partial,
      `Đặt $t=${k}x$. Phương trình thành $\\cos t(2\\sin t-1)=0$. Trong một chu kỳ $2\\pi$, bốn nghiệm nằm tại $\\pi/6,3\\pi/6,5\\pi/6,9\\pi/6$. Đoạn của $t$ dài $${cycles}$ chu kỳ và thêm $${bound}\\pi/6$, chứa thêm $${partial}$ nghiệm. Tổng cộng $${4*cycles+partial}$ nghiệm.`,
      [4*cycles,4*cycles+bound,4*cycles+partial+1]);
  }

  function increasingTail(r) {
    const a = int(r, 5, 17), b = int(r, 2, 8), h = int(r, 3, 11);
    const first = a-Math.floor(b/2);
    return numeric('Tìm số hạng bắt đầu một đoạn tăng mãi của dãy bằng hiệu liên tiếp',
      `Cho dãy $u_n=(n-${a})^2+${b}n-${h}$ với $n\\ge1$. Tìm chỉ số nguyên dương nhỏ nhất $k$ sao cho $u_{n+1}\\gt u_n$ với mọi $n\\ge k$.`,
      first,
      `Hiệu $u_{n+1}-u_n=2(n-${a})+1+${b}$. Đây là biểu thức tăng theo $n$, nên chỉ cần tìm số nguyên đầu tiên để hiệu dương. Giải được $n\\ge ${first}$, vậy $k=${first}$.`,
      [a,a+b,first-1]);
  }

  function reciprocalLogs(r) {
    const a = int(r, 2, 8), b = int(r, 2, 9);
    return numeric('Đặt một lôgarit làm ẩn rồi chọn nghiệm đúng theo thứ tự hai cơ số',
      `Cho $x\\gt ${a}$ và $\\log_{${a}}x+\\log_x${a}=${f(b*b+1,b)}$. Tính $\\log_{${a}}x$.`,
      b,
      `Đặt $t=\\log_{${a}}x$. Vì $x\\gt ${a}\\gt1$, ta có $t\\gt1$. Đổi cơ số cho $\\log_x${a}=1/t$. Phương trình $t+1/t=${f(b*b+1,b)}$ có hai nghiệm $${b}$ và $${f(1,b)}$. Chỉ $${b}$ lớn hơn $1$.`,
      [1/b,b+1,b*b]);
  }

  function sphereCenter(r, hard = false) {
    const a = int(r, 2, 8), b = int(r, 2, 9), h = int(r, 1, 8), k = int(r, 1, 7), z = int(r, 2, 8);
    if (hard) {
      return numeric('Dùng ba điểm cùng tọa độ $z$ để suy tâm mặt cầu rồi tính bình phương bán kính',
        `Một mặt cầu có tâm với tọa độ $z$ $${z}$, đi qua $A(${h-a};${k-b};0)$, $B(${h+a};${k-b};0)$ và $C(${h-a};${k+b};0)$. Tính bình phương bán kính.`,
        a*a+b*b+z*z,
        `Tâm cách đều $A,B$, nên hoành độ là trung bình hai hoành độ, bằng $${h}$. Tâm cách đều $A,C$, nên tung độ tương tự bằng $${k}$. Vậy tâm là $I(${h};${k};${z})$. Ta có $IA^2=${a}^2+${b}^2+${z}^2=${a*a+b*b+z*z}$.`,
        [a*a+b*b,a*a+z*z,b*b+z*z]);
    }
    return numeric('Tìm tọa độ giao điểm của mặt cầu với một đường thẳng đi qua tâm',
      `Cho mặt cầu $(x-${h})^2+(y-${k})^2+(z-${a})^2=${b*b}$. Đường thẳng $x=${h},y=${k}$ cắt mặt cầu ở hai điểm. Tính tọa độ $z$ lớn hơn.`,
      a+b,
      `Thay điều kiện của đường thẳng vào phương trình, được $(z-${a})^2=${b*b}$. Hai tọa độ $z$ là $${a-b}$ và $${a+b}$. Vậy tọa độ $z$ lớn hơn bằng $${a+b}$.`,
      [a-b,b,a+b*b]);
  }

  return {
    'g10/vectors-in-coordinates': { VD: vectorScale, VDC: (r) => vectorScale(r, true) },
    'g11/basic-trig-equations': { VD: scaledCosineZeros, VDC: trigGrid },
    'g11/sequences-intro': { VDC: increasingTail },
    'g11/logarithms': { VDC: reciprocalLogs },
    'g12/sphere-equation': { VD: sphereCenter, VDC: (r) => sphereCenter(r, true) }
  };
};
