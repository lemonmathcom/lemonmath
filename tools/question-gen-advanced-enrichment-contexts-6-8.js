'use strict';

module.exports = function ({ int, f, numeric }) {
  function placeValues(r, hard = false) {
    const a = int(r, 2, 6), b = int(r, 1, 8), c = a + int(r, 1, 3), d = int(r, 0, 9);
    if (hard) {
      return numeric('Khôi phục chữ số bị thay ở hai hàng khác nhau',
        `Một số có bốn chữ số. Hai chữ số ở hàng nghìn và hàng chục giống nhau. Hàng trăm là $${b}$, hàng đơn vị là $${d}$. Khi thay cả hai chữ số giống nhau bằng $${a}$, số giảm $${1010*(c-a)}$ đơn vị. Tìm số ban đầu.`,
        1010*c+100*b+d,
        `Nếu một chữ số giảm $1$, giá trị ở hai hàng nghìn và chục giảm $1000+10=1010$. Mức giảm $${1010*(c-a)}$ ứng với chữ số giảm $${c-a}$. Vậy chữ số cũ bằng $${a}+${c-a}=${c}$, cho số $${1010*c+100*b+d}$.`,
        [1010*a+100*b+d, 1100*c+10*b+d, 1010*c+10*b+d]);
    }
    return numeric('Tính tổng giá trị của cùng một chữ số ở hai hàng',
      `Trong số $${1000*a+101*b+10*c}$, chữ số $${b}$ xuất hiện ở hàng trăm và hàng đơn vị. Chỉ xét chữ số ở hai hàng này. Chúng đóng góp tổng cộng bao nhiêu đơn vị vào giá trị của số?`,
      101*b,
      `Chữ số hàng trăm đóng góp $${100*b}$, chữ số hàng đơn vị đóng góp $${b}$. Tổng bằng $${101*b}$.`,
      [2*b, 100*b, 110*b]);
  }

  function reflectedColumns(r, hard = false) {
    const x = int(r, 2, 8), gap = int(r, 2, 6), gap2 = int(r, 2, 6);
    const first = x + gap, second = first + gap2;
    if (hard) {
      return numeric('Theo dõi hai lần đối xứng qua hai trục song song',
        `Trên lưới ô vuông, các cột được đánh số liên tiếp từ trái sang phải. Từ tâm một ô ở cột $${x}$, lấy ảnh qua trục đứng đi qua tâm cột $${first}$, rồi lấy ảnh của điểm vừa được qua trục đứng đi qua tâm cột $${second}$. Lưới đủ rộng. Điểm cuối cùng ở cột số mấy?`,
        x+2*gap2,
        `Nếu một điểm ở cột $j$, ảnh qua trục đi qua tâm cột $t$ nằm ở cột $2t-j$ vì hai điểm cách trục bằng nhau. Lần đầu được cột $${2*first-x}$. Lần sau được cột $2\\cdot${second}-${2*first-x}=${x+2*gap2}$.`,
        [2*first-x, second, x+2*gap+2*gap2]);
    }
    const p = int(r, 2, 7);
    return numeric('Dùng trung điểm để tìm vị trí của một trục đối xứng',
      `Hai điểm ở tâm hai ô cùng hàng của lưới, lần lượt ở cột $${x}$ và cột $${x+2*p}$. Biết hai điểm đối xứng nhau qua một đường thẳng đứng. Trục đó đi qua tâm cột số mấy?`,
      x+p,
      `Trục cách hai tâm ô những khoảng bằng nhau và nằm giữa chúng. Hai cột cách nhau $${2*p}$ cột theo số thứ tự, nên trục đi qua tâm cột $${x}+${p}=${x+p}$.`,
      [p, x+2*p, 2*x+p]);
  }

  function compareChartScales(r, hard = false) {
    const a=int(r,3,9), b=int(r,4,10), unit=int(r,2,5), scale=int(r,2,4);
    if (hard) {
      return numeric('So sánh chiều cao cột khi đổi đơn vị trên một ô',
        `Biểu đồ A biểu diễn $${a*unit*scale}$ lượt với mỗi ô là $${unit}$ lượt. Biểu đồ B biểu diễn $${b*unit*scale}$ lượt với mỗi ô là $${unit*scale}$ lượt. Nếu vẽ lại A theo đơn vị của B, tổng chiều cao hai cột sẽ giảm bao nhiêu ô so với hai biểu đồ ban đầu?`,
        a*(scale-1),
        `Cột A từ $${a*scale}$ ô đổi thành $${a}$ ô. Cột B giữ nguyên $${b}$ ô. Tổng chiều cao giảm $${a*scale}-${a}=${a*(scale-1)}$ ô.`,
        [a, b*(scale-1), a*scale]);
    }
    return numeric('Đọc một cột có nửa ô rồi đổi về số lượt',
      `Một biểu đồ cột dùng $${2*unit}$ lượt cho mỗi ô dọc. Cột A cao $${a}$ ô, cột B cao $${b}$ ô rưỡi. Cả hai cột biểu diễn tổng cộng bao nhiêu lượt?`,
      (2*a+2*b+1)*unit,
      `Nửa ô ứng với $${unit}$ lượt. Hai cột có $${a+b}$ ô đầy và nửa ô, nên tổng là $${a+b}\\cdot${2*unit}+${unit}=${(2*a+2*b+1)*unit}$ lượt.`,
      [(a+b)*2*unit, (a+b+1)*2*unit, (a+b)*unit]);
  }

  function roundTwice(r) {
    const h=100*int(r,2,37);
    return numeric('Tìm khoảng bị thay đổi khi làm tròn qua một hàng trung gian',
      `Xét các số tự nhiên từ $${h}$ đến $${h+99}$. Với mỗi số, so sánh hai cách: làm tròn thẳng đến hàng trăm và làm tròn đến hàng chục trước rồi tiếp tục làm tròn đến hàng trăm. Tính tổng của số nhỏ nhất và lớn nhất mà hai cách cho kết quả khác nhau.`,
      2*h+94,
      `Làm tròn thẳng cho $${h}$ đến hết $${h+49}$, từ $${h+50}$ trở đi cho $${h+100}$. Với cách qua hàng chục, từ $${h+45}$ đã làm tròn lên ít nhất $${h+50}$, rồi lên $${h+100}$. Các số khác nhau về kết quả chạy từ $${h+45}$ đến $${h+49}$, cho tổng hai đầu là $${2*h+94}$.`,
      [2*h+95, 2*h+99, 2*h+90]);
  }

  function angleOrdering(r, hard = false) {
    const a=2*int(r,2,9), b=2*int(r,2,6), sum=72+2*b;
    if (hard) {
      const p=int(r,4,11), q=int(r,3,7);
      return numeric('Tìm chu vi nhỏ nhất khi hai góc phải theo thứ tự đã định',
        `Tam giác $ABC$ có $AB=${p}$ cm. Biết $AC$ dài hơn $AB$ đúng $${q}$ cm và góc $A$ lớn hơn góc $B$. Cạnh $BC$ là số nguyên xentimét. Tính chu vi nhỏ nhất có thể.`,
        3*p+2*q+1,
        `Góc $A$ lớn hơn góc $B$ nên $BC>AC=${p+q}$ cm. Độ dài nguyên nhỏ nhất là $${p+q+1}$ cm và nhỏ hơn tổng $AB+AC=${2*p+q}$ cm. Nó cũng lớn hơn hiệu hai cạnh, nên tạo được tam giác. Chu vi là $${3*p+2*q+1}$ cm.`,
        [3*p+2*q, 3*p+q+1, 4*p+2*q]);
    }
    return numeric('Tìm cạnh nhỏ nhất khi biết quan hệ giữa hai góc và tổng ba góc',
      `Trong tam giác $ABC$, góc $A$ bằng $${sum}^\\circ$. Góc $B$ hơn góc $C$ đúng $${a}^\\circ$. Tính số đo góc đối diện với cạnh ngắn nhất.`,
      (180-sum-a)/2,
      `Hai góc $B,C$ có tổng $${180-sum}^\\circ$ và hiệu $${a}^\\circ$, nên góc $C$ bằng $${(180-sum-a)/2}^\\circ$. Góc $C$ nhỏ hơn $B$ và $A$, nên đối diện với cạnh ngắn nhất.`,
      [sum, (180-sum+a)/2, (180-sum)/2]);
  }

  function cubePaint(r, hard = false) {
    const n=int(r,3,14), k=int(r,2,6);
    if (hard) {
      return numeric('Đếm hình lập phương nhỏ có đúng hai mặt được sơn',
        `Ghép $${n**3}$ khối lập phương đơn vị thành một khối lập phương lớn cạnh $${n}$ đơn vị. Sơn kín sáu mặt ngoài của khối lớn rồi tách ra. Có bao nhiêu khối nhỏ được sơn đúng hai mặt?`,
        12*(n-2),
        `Khối nhỏ có đúng hai mặt sơn nếu nằm trên một cạnh nhưng không ở đỉnh. Mỗi cạnh có $${n-2}$ khối như vậy. Mười hai cạnh cho $12\\cdot${n-2}=${12*(n-2)}$ khối.`,
        [12*n, 8*(n-2), n**3-(n-2)**3]);
    }
    return numeric('Tính thể tích số khối lập phương nhỏ trên một lớp đáy',
      `Một lớp đáy của hình hộp chữ nhật được lát kín bằng $${n}$ hàng, mỗi hàng $${k}$ khối lập phương cạnh $2$ cm. Lớp này có thể tích bao nhiêu cm³?`,
      8*n*k,
      `Mỗi khối có thể tích $2^3=8$ cm³. Có $${n}\\cdot${k}=${n*k}$ khối, nên thể tích bằng $${8*n*k}$ cm³.`,
      [4*n*k,n*k,8*(n+k)]);
  }

  function reflectedRational(r) {
    const d=int(r,3,11), x=int(r,2,9), y=int(r,3,9);
    return numeric('Tìm một số hữu tỉ từ điều kiện cách đều trên trục số',
      `Hai số hữu tỉ $A=-${f(x,d)}$ và $B=${f(y,d)}$ biểu diễn hai điểm trên trục số. Điểm $C$ nằm bên phải $B$ và $BC=AB$. Biết tọa độ của $C$ viết dưới dạng $m/${d}$. Tìm $m$.`,
      2*y+x,
      `Khoảng cách $AB=${f(x+y,d)}$. Cộng khoảng cách này vào tọa độ của $B$, được $${f(y,d)}+${f(x+y,d)}=${f(2*y+x,d)}$. Vậy $m=${2*y+x}$.`,
      [y-x, x+y,2*y-x]);
  }

  function couponExpression(r) {
    const fee=int(r,3,9), p=int(r,2,7), q=int(r,2,6), x=int(r,4,10);
    const discount = q*(x-2);
    return numeric('Rút gọn biểu thức chi phí có khoản hoàn lại phụ thuộc vào số món',
      `Có một phí cố định $${fee}$ nghìn đồng. Mỗi sản phẩm giá $${p+q}$ nghìn đồng. Khi mua $x$ sản phẩm, cửa hàng hoàn lại $${q}(x-2)$ nghìn đồng, với $x\\ge2$. Số tiền cuối cùng khi mua $${x}$ sản phẩm cao hơn khi mua $2$ sản phẩm bao nhiêu nghìn đồng?`,
      p*(x-2),
      `Chi phí là $${fee}+${p+q}x-${q}(x-2)=${p}x+${fee+2*q}$. Khi số sản phẩm tăng từ $2$ lên $${x}$, hạng tử không đổi triệt tiêu trong hiệu. Chi phí tăng $${p}\\cdot${x-2}=${p*(x-2)}$ nghìn đồng.`,
      [discount,(p+q)*(x-2),p*x+fee]);
  }

  function parallelogramParts(r, hard = false) {
    const l=int(r,4,11), w=int(r,3,9), d=int(r,2,7);
    if (hard) {
      const size = 8*l*d;
      return numeric('Dùng tỉ số trên một cạnh và diện tích tam giác quanh giao điểm hai đường chéo',
        `Hình bình hành $ABCD$ có hai đường chéo cắt nhau tại $O$. Điểm $M$ nằm trên $AB$ và $AM:AB=1:${d}$. Diện tích tam giác $AOM$ là $${size/(4*d)}$ cm². Tính diện tích hình bình hành theo cm².`,
        size,
        `Hai tam giác $AOM,AOB$ có chung chiều cao từ $O$ xuống $AB$, nên diện tích $AOB$ gấp $${d}$ lần diện tích $AOM$, tức $${size/4}$ cm². Giao điểm $O$ chia đôi hai đường chéo; bốn tam giác quanh $O$ có diện tích bằng nhau. Diện tích hình bình hành là $${size}$ cm².`,
        [size/2,size/4,size*d]);
    }
    return numeric('Dùng quan hệ hai cạnh kề để tính chu vi hình bình hành',
      `Hình bình hành có một cạnh dài $${l+w}$ cm. Cạnh kề với nó ngắn hơn $${w}$ cm. Tính chu vi theo xentimét.`,
      2*(2*l+w),
      `Cạnh kề dài $${l+w}-${w}=${l}$ cm. Hai cặp cạnh đối bằng nhau, nên chu vi là $2(${l}+${l+w})=${2*(2*l+w)}$ cm.`,
      [2*l+w,2*(l+w),4*(l+w)]);
  }

  function medialParallelogram(r) {
    const a=int(r,4,10), b=a+int(r,1,5), k=int(r,2,8), c=b+int(r,1,3);
    return numeric('Nhận ra hình bình hành bên trong tam giác bằng hai đường trung bình',
      `Trong tam giác $ABC$, $M,N,P$ lần lượt là trung điểm của $AB,AC,BC$. Biết chu vi tam giác $ABC$ bằng $${2*(a+b+c)*k}$ cm và $MN=${c*k}$ cm. Chu vi tứ giác $AMPN$ bằng bao nhiêu xentimét?`,
      2*(a+b)*k,
      `Đường trung bình $MP$ song song với $AC$, còn $NP$ song song với $AB$. Do đó $AMPN$ là hình bình hành. Vì $MN$ là đường trung bình, $BC=2MN=${2*c*k}$ cm. Suy ra tổng $AB+AC=${2*(a+b)*k}$ cm, cũng bằng $2(AM+AN)$. Vậy chu vi $AMPN$ là $${2*(a+b)*k}$ cm.`,
      [(a+b)*k,4*(a+b)*k,2*(b-a)*k]);
  }

  function ticketsMarked(r, hard = false) {
    const a=int(r,2,7), b=int(r,2,8), c=int(r,1,5);
    const total=a+b+c;
    if (hard) {
      const n=total*(total-1), hits=2*a*b;
      return numeric('Đếm hai thứ tự cho cùng biến cố khi rút không hoàn lại',
        `Một hộp có $${a}$ thẻ đỏ, $${b}$ thẻ xanh và $${c}$ thẻ trắng, các thẻ phân biệt. Rút liên tiếp hai thẻ, ghi thứ tự và không hoàn lại. Nếu xác suất rút đúng một đỏ và một xanh được viết với mẫu số $${n}$, tử số bằng bao nhiêu?`,
        hits,
        `Có $${total}\\cdot${total-1}=${n}$ cặp. Đỏ rồi xanh có $${a*b}$ cặp, xanh rồi đỏ cũng có $${a*b}$ cặp. Hai nhóm rời nhau, nên tử số với mẫu đã cho là $${hits}$.`,
        [a*b, n, 2*(a+b)]);
    }
    return numeric('Đếm kết quả thuận lợi từ hai điều kiện về màu thẻ',
      `Một hộp có $${a}$ thẻ đỏ, $${b}$ thẻ xanh và $${c}$ thẻ trắng phân biệt. Rút ngẫu nhiên một thẻ. Nếu xác suất rút thẻ không đỏ được viết dưới dạng phân số có mẫu số $${total}$, tử số bằng bao nhiêu?`,
      b+c,
      `Có $${total}$ kết quả đồng khả năng, trong đó $${b}$ thẻ xanh và $${c}$ thẻ trắng thỏa yêu cầu. Tử số là $${b+c}$.`,
      [b, a, a+b]);
  }

  function equalHeightSlopes(r) {
    const a=int(r,2,8), b=int(r,2,8), s=int(r,2,7), m=int(r,2,8), shift=int(r,2,8);
    return numeric('So sánh mức tăng tung độ trên hai đường thẳng từ hệ số góc',
      `Trên đường thẳng $d_1$, khi hoành độ tăng $${a}$ đơn vị thì tung độ tăng $${a*m}$ đơn vị. Trên đường thẳng $d_2$, khi hoành độ tăng $${b}$ đơn vị thì tung độ tăng $${b*(m+shift)}$ đơn vị. Cùng đi từ một điểm chung trên hai đường, sau khi hoành độ tăng $${s}$ đơn vị, tung độ trên $d_2$ lớn hơn tung độ trên $d_1$ bao nhiêu?`,
      shift*s,
      `Hệ số góc của hai đường là $${a*m}:${a}=${m}$ và $${b*(m+shift)}:${b}=${m+shift}$. Đi từ cùng một điểm, chênh lệch sau $${s}$ đơn vị theo phương ngang là $(${m+shift}-${m})\\cdot${s}=${shift*s}$.`,
      [shift, (m+shift)*s, b*(m+shift)-a*m]);
  }

  return {
    'g6/writing-natural-numbers': { VD: placeValues, VDC: (r) => placeValues(r,true) },
    'g6/line-symmetry': { VD: reflectedColumns, VDC: (r) => reflectedColumns(r,true) },
    'g6/g6-bar-charts': { VD: compareChartScales, VDC: (r) => compareChartScales(r,true) },
    'g6/rounding-and-estimating': { VDC: roundTwice },
    'g7/angles-and-opposite-sides': { VD: angleOrdering, VDC: (r) => angleOrdering(r,true) },
    'g7/g7-cuboids-and-cubes': { VD: cubePaint, VDC: (r) => cubePaint(r,true) },
    'g7/set-of-rational-numbers': { VDC: reflectedRational },
    'g7/algebraic-expressions': { VDC: couponExpression },
    'g8/parallelograms': { VD: parallelogramParts, VDC: (r) => parallelogramParts(r,true) },
    'g8/triangle-midline': { VDC: medialParallelogram },
    'g8/possible-favourable-outcomes': { VD: ticketsMarked, VDC: (r) => ticketsMarked(r,true) },
    'g8/gradient-of-a-line': { VDC: equalHeightSlopes }
  };
};

