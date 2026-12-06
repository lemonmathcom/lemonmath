'use strict';

const { Q } = require('../assets/tools/exgen.js');

module.exports = function ({ int, pick, f, numeric }) {
  function circleContact(r, hard = false) {
    const small = int(r, 3, 10);
    const large = small + int(r, 3, 9);
    if (hard) {
      const area = 4 * large * small;
      return numeric('Tìm diện tích miền vị trí tâm để hai đường tròn cắt nhau',
        `Cho đường tròn cố định tâm $O$ có bán kính $${large}$ cm. Tâm $M$ của đường tròn bán kính $${small}$ cm được di chuyển trên mặt phẳng. Diện tích tập hợp các vị trí $M$ sao cho hai đường tròn có đúng hai giao điểm bằng bao nhiêu lần $\\pi$ cm$^2$?`,
        area,
        `Hai đường tròn có đúng hai giao điểm khi $${large-small}\\lt OM\\lt ${large+small}$. Các vị trí $M$ tạo thành hình vành khăn. Hệ số của $\\pi$ trong diện tích là $${large+small}^2-${large-small}^2=${area}$. Hai đường biên có diện tích bằng $0$.`,
        [2*large*small, (large+small)**2, large**2-small**2]);
    }
    const distance = int(r, 1, large-small-1);
    const increase = large-small-distance;
    return numeric('Tính độ tăng chu vi cần thiết để hai đường tròn tiếp xúc trong',
      `Một đường tròn bán kính $${small}$ cm nằm bên trong một đường tròn bán kính $${large}$ cm. Hai tâm cách nhau $${distance}$ cm. Giữ nguyên hai tâm và tăng bán kính đường tròn nhỏ đến khi tiếp xúc trong. Chu vi của nó phải tăng thêm bao nhiêu lần $\\pi$ cm?`,
      2*increase,
      `Khi tiếp xúc trong, hiệu hai bán kính bằng khoảng cách hai tâm. Bán kính mới là $${large}-${distance}=${large-distance}$ cm, tăng $${increase}$ cm. Chu vi tăng $2\\pi\\cdot ${increase}=${2*increase}\\pi$ cm.`,
      [increase, 2*(large-small), 2*(large-distance)]);
  }

  function factorial(n) {
    let result = 1;
    for (let k = 2; k <= n; k++) result *= k;
    return result;
  }

  function choose(n, k) {
    let result = 1;
    for (let i = 1; i <= k; i++) result = result * (n-k+i) / i;
    return result;
  }

  function trianglesBetweenLines(r) {
    const a = int(r, 4, 12), b = int(r, 3, 9);
    const count = choose(a, 2)*b;
    return numeric('Đếm tam giác có hai đỉnh thuộc một đường thẳng đã chỉ định',
      `Hai đường thẳng phân biệt $d$ và $d'$ song song. Đánh dấu $${a}$ điểm phân biệt trên $d$ và $${b}$ điểm phân biệt trên $d'$. Lập được bao nhiêu tam giác có đúng hai đỉnh trên $d$ và đỉnh còn lại trên $d'$?`,
      count,
      `Chọn hai điểm trên $d$ theo $\\binom{${a}}{2}=${choose(a,2)}$ cách và một điểm trên $d'$ theo $${b}$ cách. Do hai đường thẳng song song và phân biệt, ba điểm không thẳng hàng. Có $${choose(a,2)}\\cdot ${b}=${count}$ tam giác.`,
      [a*b, 2*count, count+choose(b,2)*a]);
  }

  function splitTeams(r) {
    const n = int(r, 4, 8), m = int(r, 4, 8);
    const others = n+m-4, withAn = choose(others,n-3), withBinh = choose(others,n-1);
    const count = withAn+withBinh;
    return numeric('Chia hai đội có một cặp tách nhau và một cặp cùng đội',
      `Chia $${n+m}$ học sinh thành hai đội. Đội của An có $${n}$ người, đội của Bình có $${m}$ người. An và Bình phải khác đội, còn Chi và Dũng phải cùng đội. Có bao nhiêu cách chia?`,
      count,
      `Chọn người cho đội An, đội Bình nhận mọi người còn lại. Còn $${others}$ học sinh ngoài An, Bình, Chi và Dũng. Nếu Chi và Dũng cùng đội An, chọn thêm $${n-3}$ trong số này, được $\\binom{${others}}{${n-3}}=${withAn}$ cách. Nếu Chi và Dũng cùng đội Bình, chọn $${n-1}$ người cho đội An, được $\\binom{${others}}{${n-1}}=${withBinh}$ cách. Cộng hai trường hợp được $${count}$ cách.`,
      [withAn, withBinh, choose(n+m-2,n-1)]);
  }

  function mixedPairing(r) {
    const girls = int(r, 2, 6), malePairs = int(r, 2, 3);
    const surplus = 2*malePairs, boys = girls+surplus;
    const mixed = factorial(boys)/factorial(surplus);
    const grouped = factorial(surplus)/(2**malePairs*factorial(malePairs));
    return numeric('Ghép đôi cả nhóm khi mỗi học sinh nữ phải ghép với một học sinh nam',
      `Một nhóm có $${girls}$ học sinh nữ và $${boys}$ học sinh nam. Chia tất cả thành các cặp sao cho mỗi học sinh nữ được ghép với một học sinh nam. Hai người trong mỗi cặp và các cặp trong nhóm đều không phân thứ tự. Có bao nhiêu cách chia?`,
      mixed*grouped,
      `Xét lần lượt $${girls}$ bạn nữ theo một thứ tự cố định. Chọn các bạn nam khác nhau để ghép với họ, có $\\dfrac{${boys}!}{${surplus}!}=${mixed}$ cách. Còn $${surplus}$ bạn nam, chia thành $${malePairs}$ cặp có $\\dfrac{${surplus}!}{2^{${malePairs}}\\cdot ${malePairs}!}=${grouped}$ cách. Mẫu số loại thứ tự trong từng cặp và thứ tự giữa các cặp. Tổng số cách là $${mixed}\\cdot ${grouped}=${mixed*grouped}$.`,
      [mixed, mixed*grouped*2, choose(boys,girls)*grouped]);
  }

  function multipleAndParity(r) {
    const divisor = pick(r, [3,5,7]);
    const n = 2*divisor+int(r, 5, 17);
    const even = Math.floor(n/2), odd = n-even;
    const evenMultiples = Math.floor(n/(2*divisor));
    const oddMultiples = Math.floor(n/divisor)-evenMultiples;
    const evenPairs = evenMultiples*(even-evenMultiples);
    const oddPairs = oddMultiples*(odd-oddMultiples);
    const favorable = evenPairs+oddPairs, total = choose(n,2);
    const answer = Q(favorable,total);
    return numeric('Tính xác suất kết hợp tính chẵn lẻ và đúng một bội số',
      `Rút đồng thời hai thẻ khác nhau từ các thẻ đánh số $1$ đến $${n}$. Xác suất để tổng hai số chẵn và đúng một trong hai số chia hết cho $${divisor}$ là $\\dfrac{a}{b}$ ở dạng tối giản. Tính $a+b$.`,
      answer.n+answer.d,
      `Hai số phải cùng tính chẵn lẻ. Trong $${even}$ số chẵn có $${evenMultiples}$ bội của $${divisor}$, nên có $${evenMultiples}\\cdot ${even-evenMultiples}=${evenPairs}$ cặp chẵn thỏa. Trong $${odd}$ số lẻ có $${oddMultiples}$ bội, nên có $${oddMultiples}\\cdot ${odd-oddMultiples}=${oddPairs}$ cặp lẻ thỏa. Số cặp khi rút đồng thời là $\\binom{${n}}{2}=${total}$. Xác suất là $${f(favorable,total)}=${f(answer.n,answer.d)}$, suy ra $a+b=${answer.n+answer.d}$.`,
      [favorable+total, answer.d, evenPairs+odd]);
  }

  return {
    'g9/two-circle-positions': { VD: circleContact, VDC: r => circleContact(r, true) },
    'g10/permutations-combinations': { VD: trianglesBetweenLines, VDC: r => pick(r, [splitTeams,mixedPairing])(r) },
    'g10/probability-practice': { VDC: multipleAndParity }
  };
};

