'use strict';

module.exports = function ({ int, f, numeric }) {
  function compareByComplements(r, hard = false) {
    const a=int(r,3,10), b=a+int(r,4,10), d=int(r,2,8);
    if (hard) {
      const count=Math.floor((b-1)/2)-Math.floor(a/2);
      return numeric('Đếm các tử số chẵn bằng cách so phần còn thiếu đến một',
        `Có bao nhiêu số tự nhiên chẵn $n$ thỏa $${f(a,a+d)}\\lt ${f('n','n+'+d)}\\lt ${f(b,b+d)}$?`,
        count,
        `Các phần còn thiếu đến $1$ lần lượt là $${f(d,a+d)}$, $${f(d,'n+'+d)}$ và $${f(d,b+d)}$. Với cùng tử $${d}$, mẫu càng lớn thì phân số càng nhỏ. Vì vậy bất đẳng thức đúng khi $${a}\\lt n\\lt ${b}$. Từ đó có $${count}$ số chẵn.`,
        [b-a-1,count+1,b-a]);
    }
    const c=b+d+int(r,2,4);
    return numeric('Tìm mẫu của phân số ở giữa nhờ so ba phần còn thiếu',
      `Sắp xếp $${f(c-d,c)}$, $${f(a,a+d)}$ và $${f(b,b+d)}$ từ nhỏ đến lớn. Mẫu số của phân số đứng giữa theo cách viết đã cho bằng bao nhiêu?`,
      b+d,
      `Ba phân số đều thiếu một phần có tử số $${d}$ để được $1$. Các mẫu theo thứ tự tăng là $${a+d},${b+d},${c}$. Cùng tử số, mẫu càng lớn thì phần thiếu càng nhỏ, nên phân số ban đầu càng lớn. Mẫu số đứng giữa là $${b+d}$.`,
      [a+d,c,c+d]);
  }

  function altitudeMarks(r, hard = false) {
    const t=int(r,15,36), a=int(r,3,9), b=int(r,4,12);
    if (hard) {
      return numeric('Tìm góc giữa hai đường cao trong tam giác cân từ vị trí trực tâm',
        `Tam giác nhọn $ABC$ cân tại $A$. Trực tâm $H$ nằm bên trong tam giác và $\\widehat{HBC}=${t}^\\circ$. Tính số đo góc $BHC$.`,
        180-2*t,
        `Do $BH\\perp AC$, góc $HBC$ phụ với góc $ACB$. Do $CH\\perp AB$, góc $HCB$ phụ với góc $ABC$. Tam giác cân có hai góc đáy bằng nhau, nên $\\widehat{HCB}=${t}^\\circ$. Tổng ba góc trong tam giác $BHC$ cho $\\widehat{BHC}=180^\\circ-2\\cdot ${t}^\\circ=${180-2*t}^\\circ$.`,
        [90-t,180-t,2*t]);
    }
    return numeric('Tìm chu vi một tam giác nhờ một đỉnh thuộc đường trung trực',
      `Đường trung trực của đoạn $AB$ đi qua $P$. Biết $PA=${a+b}$ cm và $AB=${a}$ cm. Tính chu vi tam giác $PAB$.`,
      3*a+2*b,
      `Điểm trên đường trung trực của $AB$ cách đều hai đầu mút. Vì vậy $PB=PA=${a+b}$ cm. Cộng với $AB=${a}$ cm được chu vi $${3*a+2*b}$ cm.`,
      [2*a+b,2*a+2*b,3*a+b]);
  }

  function graphPointMoves(r, hard = false) {
    const h=int(r,1,9), step=int(r,1,5), x=i=>h+i*step;
    if (hard) {
      const cycle=int(r,2,4), n=cycle+3;
      const order=Array.from({length:n},(_,i)=>i<cycle?(i+1)%cycle:i===cycle?n-1:i);
      const points=order.map((to,i)=>'('+x(i)+';'+x(to)+')').join(',\\ ');
      const twice=order.map((_,i)=>order[order[i]]);
      const fixed=twice.flatMap((to,i)=>to===i?[x(i)]:[]);
      return numeric('Đọc lại tung độ thành hoành độ để kiểm tra hai lần áp dụng một hàm',
        `Đồ thị của hàm số $f$ chỉ gồm các điểm $${points}$. Ở lần đọc thứ hai, dùng tung độ vừa đọc làm hoành độ. Có bao nhiêu hoành độ mà sau hai lần đọc, kết quả trở lại bằng giá trị ban đầu?`,
        fixed.length,
        `Lấy tung độ đọc được lần đầu làm hoành độ của lần thứ hai. Theo thứ tự các hoành độ đã liệt kê, dãy kết quả lần hai là $${twice.map(to=>x(to)).join(',\\ ')}$. Các hoành độ trùng kết quả tương ứng là $${fixed.join(',\\ ')}$, nên có $${fixed.length}$ giá trị.`,
        [n,n-1,cycle]);
    }
    const a=int(r,2,9), b=a+int(r,2,7);
    return numeric('Tìm chênh lệch hai giá trị cực biên từ một đồ thị rời rạc',
      `Đồ thị hàm số $f$ chỉ gồm bốn điểm $(${x(0)};${a})$, $(${x(1)};${b})$, $(${x(2)};${b+1})$ và $(${x(3)};${a})$. Giá trị lớn nhất của hàm số lớn hơn giá trị nhỏ nhất bao nhiêu?`,
      b+1-a,
      `Đọc các tung độ để được các giá trị của hàm số. Lớn nhất là $${b+1}$, nhỏ nhất là $${a}$, nên độ chênh là $${b+1}-${a}=${b+1-a}$.`,
      [b-a,b+1,b+1+a]);
  }

  return {
    'g6/comparing-fractions-mixed-numbers': { VD: compareByComplements, VDC: r=>compareByComplements(r,true) },
    'g7/perpendicular-bisectors-altitudes': { VD: altitudeMarks, VDC: r=>altitudeMarks(r,true) },
    'g8/intro-functions-graphs': { VD: graphPointMoves, VDC: r=>graphPointMoves(r,true) }
  };
};
