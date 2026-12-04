'use strict';

module.exports = function ({ int, f, numeric }) {
  function nestedRootGap(r) {
    const a=int(r,3,10), b=int(r,2,7), k=int(r,2,8);
    return numeric('Rút căn của bình phương để đếm vị trí nguyên theo khoảng cách',
      `Có bao nhiêu số nguyên $x$ thỏa mãn $${b}\\lt\\sqrt{(x-${a})^2}\\le${b+k}$?`,
      2*k,
      `Căn bậc hai của bình phương là $|x-${a}|$, tức khoảng cách từ $x$ tới $${a}$. Khoảng cách nguyên được phép là từ $${b+1}$ đến $${b+k}$, có $${k}$ mức. Mỗi mức dương cho một điểm về mỗi phía của $${a}$. Tổng là $${2*k}$ số.`,
      [k, 2*(k+1), b+k]);
  }

  function parabolaIntersectionSeparation(r) {
    const a=int(r,2,7), b=int(r,3,8), k=int(r,2,6);
    const slope=2*a*b, intercept=a*(k*k-b*b);
    const constant=intercept<0?' - '+(-intercept):' + '+intercept;
    return numeric('Khôi phục độ dài đoạn nối hai giao điểm từ hai tọa độ chênh lệch',
      `Đường thẳng $y=${slope}x${constant}$ cắt parabol $y=${a}x^2$ tại $A,B$. Tính $AB^2$.`,
      4*k*k*(1+slope*slope),
      `Cho hai biểu thức bằng nhau rồi chia cho $${a}$, ta được $(x-${b})^2=${k*k}$. Hai hoành độ chênh nhau $${2*k}$. Trên đường thẳng hệ số góc $${slope}$, hai tung độ chênh nhau $${2*k*slope}$. Vậy $AB^2=${2*k}^2+${2*k*slope}^2=${4*k*k*(1+slope*slope)}$.`,
      [4*k*k, (2*k*slope)**2, 4*k*k*(1+slope)]);
  }

  function brokenLinear(r, hard = false) {
    const a=int(r,2,9), b=int(r,3,8), z=int(r,2,9);
    if (hard) {
      const positive = b*(a+z);
      return numeric('Tìm nghiệm theo hai dấu của biểu thức trong giá trị tuyệt đối',
        `Phương trình $|${b}(x-${a})|+x=${(b+1)*z+a}$ có hai nghiệm thực. Tính tổng hai nghiệm rồi nhân với $${b-1}$.`,
        2*a*(b-1)-2*z,
        `Nếu $x\\ge${a}$ thì $(${b}+1)(x-${a})=${(b+1)*z}$, nên $x=${a+z}$. Nếu $x\\lt${a}$ thì $(${b}-1)(${a}-x)=${(b+1)*z}$, nên $x=${a}-${f((b+1)*z,b-1)}$. Cả hai đều đúng miền đã xét. Nhân tổng với $${b-1}$ cho $${2*a*(b-1)-2*z}$.`,
        [positive, 2*a*(b-1), 2*a*(b-1)+2*z]);
    }
    const x=a+z;
    return numeric('Quy đồng để đưa phương trình có mẫu hằng về bậc nhất',
      `Tìm $x$ thỏa $\\dfrac{x+${a}}{${b}}-\\dfrac{x-${a}}{${2*b}}=${f(x+3*a,2*b)}$.`,
      x,
      `Nhân với $${2*b}$, được $2(x+${a})-(x-${a})=${x+3*a}$. Thu gọn vế trái thành $x+${3*a}$, suy ra $x=${x}$.`,
      [z, x+2*a, x-2*a]);
  }

  function transformDistributions(r, hard = false) {
    const a=int(r,3,9), b=a+int(r,1,6), m=int(r,9,17);
    if (hard) {
      const x=int(r,2,6), y=int(r,2,7);
      const v1=x*x, v2=y*y, total=(v1+v2)/2+b*b;
      return numeric('Tính phương sai gộp khi hai nhóm có hai trung bình khác nhau',
        `Hai nhóm số liệu có cùng số phần tử. Nhóm thứ nhất có trung bình $${m}$ và phương sai $${v1}$. Nhóm thứ hai có trung bình $${m+2*b}$ và phương sai $${v2}$. Tính hai lần phương sai của mẫu gộp.`,
        2*total,
        `Trung bình của mẫu gộp là $${m+b}$. Trong mỗi nhóm, khi đổi mốc tính độ lệch từ trung bình riêng sang trung bình chung, bình phương độ lệch trung bình tăng thêm $${b}^2$. Thật vậy, khai triển bình phương độ lệch mới thì hạng tử chéo có trung bình bằng $0$. Hai nhóm cùng cỡ nên hai lần phương sai gộp là $${v1}+${v2}+2\\cdot${b*b}=${2*total}$.`,
        [v1+v2, v1+v2+b*b, v1+v2+4*b*b]);
    }
    const sample = [m-b,m-a,m,m+a,m+b];
    return numeric('Theo dõi khoảng biến thiên khi thay đúng một giá trị nhỏ nhất',
      `Mẫu đã sắp tăng dần là $${sample.join(',\\ ')}$. Thay giá trị nhỏ nhất bằng giá trị lớn nhất của mẫu, giữ các giá trị khác. Khoảng biến thiên giảm bao nhiêu?`,
      b-a,
      `Lúc đầu khoảng biến thiên bằng $${m+b}-${m-b}=${2*b}$. Sau thay, giá trị lớn nhất vẫn là $${m+b}$, nhỏ nhất mới là $${m-a}$. Khoảng biến thiên mới là $${a+b}$ nên giảm $${b-a}$.`,
      [2*b, a+b, a]);
  }

  function removeMedianPair(r) {
    const center=int(r,14,31), a=int(r,4,8), b=a+int(r,1,5), c=int(r,2,6);
    const values = [center-b-1,center-b,center-a,center,center+c,center+c+2,center+c+6];
    return numeric('So sánh trung bình và trung vị khi thay hai số mà giữ nguyên tổng',
      `Một mẫu có bảy số đã sắp tăng dần: $${values.join(',\\ ')}$. Xóa số nhỏ nhất và số lớn nhất, rồi thêm hai số cùng bằng trung bình cộng của hai số vừa xóa. Số trung bình của mẫu giữ nguyên. Nếu trung vị thay đổi, lấy trung vị mới trừ trung vị cũ. Nếu trung vị giữ nguyên, trả lời $0$.`,
      medianAfter(values)-center,
      `Hai số thêm đều bằng $${f(values[0]+values[6],2)}$. Sắp năm số giữa cùng hai số mới, giá trị ở vị trí thứ tư là $${medianAfter(values)}$. Trung vị cũ là $${center}$. Hiệu là $${medianAfter(values)-center}$.`,
      [c, -c, values[6]-values[0]]);
  }

  function medianAfter(values) {
    const replacement=(values[0]+values[6])/2;
    return [...values.slice(1,6),replacement,replacement].sort((a,b)=>a-b)[3];
  }

  function groupedSubset(r, hard = false) {
    const a=int(r,2,9), width=int(r,3,8), len=int(r,5,9), m=int(r,2,8);
    const b=a+width,c=b+width,d=c+width;
    if (hard) {
      const stale=len+m;
      const total=3*len+2*m;
      return numeric('Khôi phục tần số từ hai bản tổng hợp được gộp theo hai cách',
        `Một mẫu được ghép vào ba nhóm $[${a};${b})$, $[${b};${c})$, $[${c};${d})$. Có $${2*len+m}$ số liệu nhỏ hơn $${c}$ và $${2*len+2*m}$ số liệu từ $${b}$ trở lên. Cỡ mẫu là $${total}$. Hỏi nhóm giữa có bao nhiêu số liệu?`,
        stale,
        `Hai số đếm đều chứa nhóm giữa. Mọi số liệu thuộc ít nhất một trong hai vùng, nên khi cộng rồi trừ cỡ mẫu, phần còn lại chính là tần số nhóm giữa. Kết quả là $${2*len+m}+${2*len+2*m}-${total}=${stale}$.`,
        [len,len+2*m, total-stale]);
    }
    return numeric('Tính tần số ở hai khoảng sau khi chuyển các giá trị ghi sai nhóm',
      `Hai nhóm $[${a};${b})$ và $[${b};${c})$ có tần số $${len+m}$ và $${len+2*m}$. Kiểm tra lại thì có $${m}$ giá trị thuộc nhóm thứ hai đã bị ghi vào nhóm thứ nhất. Sau khi sửa, nhóm thứ hai nhiều hơn nhóm thứ nhất bao nhiêu số liệu?`,
      3*m,
      `Chuyển $${m}$ số liệu từ nhóm thứ nhất sang nhóm thứ hai. Hai tần số mới là $${len}$ và $${len+3*m}$. Hiệu bằng $${3*m}$.`,
      [m,2*m, len+3*m]);
  }

  function alternatingLimit(r) {
    const a=int(r,2,9), b=a+int(r,2,8), c=int(r,2,7);
    return numeric('Xác định giới hạn của tổng hai số hạng liên tiếp khi dấu luân phiên',
      `Cho $u_n=${a}+(-1)^n\\left(${b}+${f(c,'n')}\\right)$. Tính $\\displaystyle\\lim_{n\\to\\infty}(u_n+u_{n+1})$.`,
      2*a,
      `Vì $(-1)^{n+1}=-(-1)^n$, khi cộng hai số hạng, các phần $\\pm${b}$ triệt tiêu. Tổng bằng $${2*a}+(-1)^n\\left(${f(c,'n')}-${f(c,'n+1')}\\right)$. Phần sau có trị tuyệt đối tiến về $0$, nên giới hạn là $${2*a}$.`,
      [a,b+a, 2*(a+b)]);
  }

  function logDifference(r) {
    const base=int(r,2,6), a=int(r,2,7), b=int(r,2,6), c=int(r,2,7);
    return numeric('Dùng hiệu hai lôgarit cùng cơ số để tìm số mũ cần có',
      `Biết $\\log_{${base}}x=${a}$ và $\\log_{${base}}y=${b}$. Tìm $m$ để $\\log_{${base}}(x^m y)-\\log_{${base}}x=${(c-1)*a+b}$.`,
      c,
      `Theo quy tắc tích, lũy thừa và hiệu lôgarit, vế trái bằng $(m-1)\\log_{${base}}x+\\log_{${base}}y=(m-1)\\cdot${a}+${b}$. Cho bằng $${(c-1)*a+b}$, suy ra $(m-1)\\cdot${a}=${(c-1)*a}$, nên $m=${c}$.`,
      [c-1, c+1, (c-1)*a]);
  }

  function scaleDeviation(r, hard = false) {
    const a=int(r,3,11), h=int(r,2,8), k=int(r,2,7);
    const groups=[0,1,2].map(i=>`[${a+i*h};${a+(i+1)*h})`);
    if (hard) {
      const c=int(r,2,6), variance=(h*h)/2;
      return numeric('Suy biến đổi phương sai ghép nhóm từ việc đổi đơn vị và dịch mốc',
        `Mẫu ghép nhóm có ba khoảng $${groups.join(',\\ ')}$ và tần số tương ứng $${k},${2*k},${k}$. Thay mọi giá trị $x$ bằng $y=${c}x+${a}$. Sau khi đổi tương ứng các khoảng, phương sai mới lớn hơn phương sai cũ bao nhiêu?`,
        (c*c-1)*variance,
        `Ba điểm giữa cách đều $${h}$ và hai nhóm ngoài có cùng tần số, nên trung bình cũ là điểm giữa của nhóm giữa. Phương sai cũ bằng $2\\cdot${k}\\cdot${h}^2/${4*k}=${f(h*h,2)}$. Đổi sang $y$ khiến mỗi độ lệch khỏi trung bình nhân $${c}$, nên phương sai nhân $${c*c}$. Mức tăng là $${f((c*c-1)*h*h,2)}$.`,
        [c*variance, c*c*variance, (c-1)*variance]);
    }
    return numeric('So sánh hai phương sai ghép nhóm khi chỉ thay đổi gốc đo',
      `Mẫu ghép nhóm có ba khoảng $${groups.join(',\\ ')}$ với tần số $${k},${k+1},${k+3}$. Mọi giá trị và các đầu mút của các khoảng đều tăng thêm $${h+2}$ đơn vị. Phương sai mới trừ phương sai cũ bằng bao nhiêu?`,
      0,
      `Các điểm giữa tăng cùng $${h+2}$ đơn vị, nên trung bình cũng tăng $${h+2}$. Độ lệch của mỗi điểm giữa khỏi trung bình không đổi. Bình phương các độ lệch và tần số giữ nguyên, nên hiệu hai phương sai là $0$.`,
      [h+2,(h+2)**2,-h-2]);
  }

  function orthogonalCombination(r, hard = false) {
    const a=int(r,2,7), b=int(r,2,8), c=int(r,2,7);
    if (hard) {
      const d=int(r,2,7), p=a*b, q=c*d;
      return numeric('Khôi phục hệ số từ một điều kiện vuông góc rồi tìm độ dài bình phương',
        `Trong không gian, cho $\\vec u=(${a};${c};1)$ và $\\vec v=(${b};${d};m)$. Biết $\\vec u\\perp\\vec v$. Tính độ dài bình phương của $\\vec u+\\vec v$.`,
        (a+b)**2+(c+d)**2+(1-p-q)**2,
        `Từ tích vô hướng bằng $0$ suy ra $${p}+${q}+m=0$, nên $m=-${p+q}$. Vectơ tổng có tọa độ $(${a+b};${c+d};${1-p-q})$. Lấy tổng các bình phương được $${(a+b)**2+(c+d)**2+(1-p-q)**2}$.`,
        [(a+b)**2+(c+d)**2,(a+b)**2+(c+d)**2+(p+q)**2,(a+b+c+d+1-p-q)**2]);
    }
    const u=int(r,3,8), v=int(r,3,8), w=int(r,3,8);
    const x=2*u-a,y=2*v-b,z=2*w-c;
    return numeric('Khôi phục tọa độ vectơ từ trung bình của hai vectơ',
      `Cho $\\vec u=(${a};${b};${c})$ và $\\dfrac{\\vec u+\\vec v}{2}=(${u};${v};${w})$. Tính tổng các tọa độ của $\\vec v$.`,
      x+y+z,
      `Nhân đôi vectơ đã cho rồi trừ $\\vec u$. Các tọa độ của $\\vec v$ là $(${x};${y};${z})$, nên tổng bằng $${x+y+z}$.`,
      [u+v+w, x+y, x+y+z+a+b+c]);
  }

  function intervalIntegralRepeat(r) {
    const a=int(r,2,7), h=int(r,2,6), n=int(r,2,5), value=int(r,3,10);
    return numeric('Dùng tính tuần hoàn và đổi cận để ghép nhiều tích phân',
      `Hàm $f$ liên tục có chu kỳ $${h}$. Biết $\\int_{${a+h}}^{${a}}f(x)\\,dx=-${value}$. Tính $\\int_{${a}}^{${a+n*h}}[f(x)+2]\\,dx$.`,
      n*value+2*n*h,
      `Đổi cận được $\\int_{${a}}^{${a+h}}f(x)\\,dx=${value}$. Đoạn mới gồm $${n}$ chu kỳ, mỗi chu kỳ có tích phân $${value}$, nên phần $f$ bằng $${n*value}$. Phần hằng số bằng $2\\cdot${n*h}=${2*n*h}$. Tổng là $${n*value+2*n*h}$.`,
      [value+2*n*h,n*value, n*value+2*h]);
  }

  return {
    'g9/square-roots-radicals': { VDC: nestedRootGap },
    'g9/review-parabola-line': { VDC: parabolaIntersectionSeparation },
    'g9/equations-reducible-to-linear': { VD: brokenLinear, VDC: (r) => brokenLinear(r, true) },
    'g10/dispersion': { VD: transformDistributions, VDC: (r) => transformDistributions(r, true) },
    'g10/central-tendency': { VDC: removeMedianPair },
    'g11/grouped-data': { VD: groupedSubset, VDC: (r) => groupedSubset(r, true) },
    'g11/sequence-limits': { VDC: alternatingLimit },
    'g11/logarithms': { VD: logDifference },
    'g12/grouped-variance-sd': { VD: scaleDeviation, VDC: (r) => scaleDeviation(r, true) },
    'g12/vector-coordinate-operations': { VD: orthogonalCombination, VDC: (r) => orthogonalCombination(r, true) },
    'g12/definite-integrals': { VDC: intervalIntegralRepeat }
  };
};

