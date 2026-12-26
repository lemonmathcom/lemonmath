/* The builder draws the same diagrams as the browser, so every task also works on paper. */
(function () {
  'use strict';
  const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const ink = '#233e50', sea = '#087773', gold = '#ffbd49', rust = '#a53f24';
  const rect = (x,y,w,h,c,r=4) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
  const dot = (x,y,r,c) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const line = (x,y,a,b,c,w=2) => '<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
  const label = (x,y,t,size=13,c=ink) => '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'">'+t+'</text>';
  // fractions: numerator above denominator, in the drawings (flabel: words and [n,d] pairs) and in the notes (fr)
  const fr = (n,d) => '<lm-fr><lm-n>'+n+'</lm-n><lm-s>/</lm-s><lm-d>'+d+'</lm-d></lm-fr>';
  const flabel = (x,y,parts,size=13,c=ink) => {
    const wide = p => Array.isArray(p) ? size*.85 : String(p).length*size*.56;
    let at = x-parts.reduce((sum,p) => sum+wide(p),0)/2;
    return parts.map(p => {
      const w = wide(p), m = at+w/2;
      at += w;
      return Array.isArray(p) ? label(m,y-size*.42,p[0],size*.92,c)+rect(m-size*.34,y-size*.33,size*.68,Math.max(1,size*.09),c,0)+label(m,y+size*.52,p[1],size*.92,c)
        : label(m,y,p,size,c);
    }).join('');
  };
  const figure = (height,body) => '<svg class="hl-art" viewBox="0 0 360 '+height+'" aria-hidden="true">'+body+'</svg>';
  const ln = (v, a, b) => v ? a : b;
  function nile() {
    const palm = (x,y,k) => '<g transform="translate('+x+' '+y+') scale('+k+')"><path d="M0 0Q-10-40 3-76" fill="none" stroke="#8a492e" stroke-width="8"/>'+
      [-60,-30,0,30,61,96].map((a,i)=>'<path transform="translate(2 -73) rotate('+a+')" d="M0 0Q-26-27-56 3Q-39-4-33-2L-27-8L-28-2Q-12-5 0 0" fill="'+(i%2?'#16766a':'#145454')+'"/>').join('')+'</g>';
    const pyramid = (x,y,s) => '<g transform="translate('+x+' '+y+') scale('+s+')"><path fill="#f9c46b" d="M-86 0L0-92 96 0Z"/><path fill="#bd6740" d="M0-92L96 0H-11Z"/><path fill="#ffdf91" d="M-16-75L0-92 17-75Z"/><path d="M-31-39h12m-6 5h12m-45 16h17m6 0h6m-18 5h12" stroke="#dc9252" stroke-width="3"/></g>';
    return '<svg class="hl-nile" viewBox="0 0 640 144" aria-hidden="true">'+
      '<defs><linearGradient id="hl-dawn" x2="0" y2="1"><stop stop-color="#79d7dc"/><stop offset=".73" stop-color="#ffe8ab"/></linearGradient></defs>'+
      rect(0,0,640,144,'url(#hl-dawn)',0)+dot(413,56,37,'#fff7c9')+
      '<path d="M0 84Q82 26 175 76T339 75T502 65T640 78V110H0Z" fill="#e6ac68"/>'+
      pyramid(278,95,.65)+pyramid(124,93,.55)+pyramid(194,100,.95)+
      '<path d="M0 85Q185 116 332 88T640 88V144H0Z" fill="#ffd381"/>'+
      '<path d="M0 110Q160 95 305 104T640 95V144H0Z" fill="#389fa5"/>'+
      '<path d="M0 122Q167 111 296 123T640 109V144H0Z" fill="#21838d"/>'+
      '<path d="M391 108h52m-65 6h29m9 4h36m-48 6h26m-288-16h39m76 13h47m-68 7h26m249 3h28" stroke="#fff2bc" stroke-width="3" stroke-linecap="round"/>'+
      '<g fill="none" stroke="#285660" stroke-width="2.5" stroke-linecap="round"><path d="M303 34q8-1 12 5 4-8 13-8m-1-12q6-1 9 4 4-6 9-6m4 23q5-1 8 4 2-5 7-6"/></g>'+
      '<g transform="translate(474 116)"><path d="M-38-9Q-2 1 39-9L23 3H-23Z" fill="#703c31"/><path d="M0-7V-71" stroke="#623833" stroke-width="3"/><path d="M-3-66Q-34-35-32-14L-3-11ZM4-59L32-14 4-13Z" fill="#fff8dc"/><path d="M2-70l21 6-21 6Z" fill="#d45134"/></g>'+
      '<path d="M0 95Q40 88 143 144H0ZM640 98Q566 99 486 144H640Z" fill="#386e55"/>'+palm(42,119,1.28)+palm(82,127,.77)+palm(599,118,1.35)+palm(554,128,.72)+
      seq(18,i=>dot(i<9?i*13:640-(i-9)*13,142-(i%3)*4,10+i%5,i%2?'#155653':'#22735a'))+'</svg>';
  }

  // Two pieces and three pieces are kept in separate rows on each plate.
  function bakery(v, cuts) {
    const t=(a,b)=>ln(v,a,b);
    const halves=cuts.filter(x=>x===2).length*2, thirds=cuts.filter(x=>x===3).length*3;
    const done=halves===6 && thirds===6;
    const loaves=seq(5,i=>{
      const x=7+i*70;
      const n=cuts[i]||1;
      return '<g>'+rect(x,11,62,32,'#9c4c20',11)+rect(x,8,62,30,'#e59235',11)+rect(x+3,10,56,23,'#ffca68',10)+
        seq(3,j=>line(x+10+j*18,26,x+15+j*18,16,'#d7812b',3))+
        seq(n-1,j=>line(x+62*(j+1)/n,8,x+62*(j+1)/n,43,'#fff5dc',3))+
        (cuts[i]?flabel(x+31,60,[n+' × ',[1,n]],12,sea):i===cuts.length?label(x+31,60,'↑',17,rust):'')+'</g>';
    });
    const plates=seq(6,i=>{
      const x=8+i*58;
      return rect(x,71,54,49,'#b6d9d2',12)+rect(x+1,69,52,48,'white',11)+
        rect(x+6,78,42,22,'#edf1ef',3)+(i<halves?rect(x+6,78,21,22,'#f3a332',2):'')+
        (i<thirds?rect(x+27,78,14,22,'#e07242',2):'')+
        seq(5,j=>line(x+13+j*7,78,x+13+j*7,100,'#fff',1))+
        flabel(x+27,112,i<halves&&i<thirds?[[1,2],' + ',[1,3]]:i<halves?[[1,2]]:i<thirds?[[1,3]]:['–'],11);
    });
    let note=t('Mũi tên chỉ ổ sắp cắt. Cắt đôi một ổ, em sẽ chia được cho bao nhiêu bạn?', 'The arrow points to the next loaf. If you halve it, how many friends get a piece?');
    if (cuts.length) note=t('Em đã cắt '+cuts.length+' ổ. Có '+halves+' miếng nửa ổ và '+thirds+' miếng một phần ba. Mỗi đĩa chỉ nhận một miếng mỗi cỡ.',
      'Loaves cut: '+cuts.length+'. You have '+halves+' halves and '+thirds+' thirds. Each plate gets at most one piece of each size.');
    if (halves>6||thirds>6) note=t('Còn thừa '+(halves>6?halves-6:thirds-6)+' miếng cùng cỡ ngoài đĩa. Mỗi bạn chỉ được một miếng cỡ này. Lùi một bước và thử cách cắt khác nhé.',
      (halves>6?halves-6:thirds-6)+' pieces of one size are left off the plates. Each friend can only take one of that size. Undo a cut and try the other size.');
    else if(!done && (halves===6||thirds===6))note+=t(' Đủ 6 miếng một cỡ rồi. Giờ hãy đổi cách cắt.', ' Enough of one size! Switch cuts now.');
    if(done)note=t('Sáu đĩa giống hệt nhau! Ba ổ cắt đôi cho 6 nửa. Hai ổ chia ba cho 6 phần ba. Nhìn các ô trên một đĩa. Nửa ổ chiếm 3 ô, một phần ba chiếm 2 ô. Vậy mỗi bạn có 5 trong 6 ô, tức '+fr(5,6)+' ổ.',
      'Six matching plates! Three loaves make 6 halves. Two make 6 thirds. On each plate, a half fills 3 little spaces and a third fills 2. That makes 5 out of 6 spaces, or '+fr(5,6)+' of a loaf.');
    return {art:figure(131,loaves+plates),note,done,buttons:[[2,t('Cắt đôi','Halve'),cuts.length===5],[3,t('Chia ba','Cut in thirds'),cuts.length===5],['undo',t('Lùi','Undo'),!cuts.length]]};
  }

  function ropes(v,n) {
    const t=(a,b)=>ln(v,a,b), tails=[252%n,105%n];
    const rows=[252,105].map((len,i)=>{
      const y=32+i*63,k=Math.floor(len/n),r=tails[i];
      return label(48,y-11,len+' cm',15)+label(264,y-11,k+t(' đoạn, dư ',' pieces, ')+r+t(' cm',' cm left'),12)+
        seq(k,j=>rect(12+j*n*4/3,y,n*4/3-1,19,j%2?'#37a399':'#156662',3))+
        (r?rect(12+k*n*4/3,y,r*4/3,19,'#e67c44',3):'');
    }).join('');
    const note=tails.some(Boolean)?t('Sợi thứ nhất dư '+tails[0]+' cm. Sợi thứ hai dư '+tails[1]+' cm. Phần cam là dây thừa. Thử đổi độ dài để cả hai sợi đều hết phần cam.','The strings have '+tails[0]+' cm and '+tails[1]+' cm left over. Orange marks the extra length. Can you make the orange disappear from both strings?'):
      n===21?t('Vừa đủ 12 đoạn và 5 đoạn! Vì sao 21 cm là dài nhất? Cắt 252 cm bớt hai lần 105 cm còn 42 cm. Từ 105 cm bớt hai lần 42 cm còn 21 cm. Đoạn đo chung phải đo vừa cả phần còn lại bé xíu này.',
        'Exactly 12 and 5 pieces! Why is 21 cm the longest? Take two lots of 105 from 252 to leave 42. Take two lots of 42 from 105 to leave 21. Any shared measure must also fit that last little bit.'):
        t('Hai sợi đều vừa khít. Nhưng em có tìm được một đoạn dài hơn cũng vừa không?', 'Both fit exactly. Can you make the pieces even longer and still have no leftovers?');
    return {art:figure(137,rows),note,done:n===21,buttons:[7,15,21,35,42,105].map(x=>[x,x+' cm',false,x===n])};
  }

  function sieve(v,k) {
    const t=(a,b)=>ln(v,a,b),p=[2,3,5,7];
    const cells=seq(50,i=>{
      const n=i+1,x=6+i%10*35,y=7+Math.floor(i/10)*31;
      const j=p.findIndex(d=>n>d&&n%d===0),out=j>=0&&j<k,prime=p.slice(0,k).includes(n)||(!out&&k===4&&n!==1);
      return rect(x,y,32,28,n===1?'#efebe2':out?(j===k-1?'#f9cba7':'#e5e6e1'):prime?'#b2ebd9':'#fff',6)+
        label(x+16,y+19,n,14,n===1?'#756858':ink)+(out?line(x+6,y+24,x+26,y+4,rust):'');
    });
    return {art:figure(166,cells),done:k===4,note:[
      t('Bỏ qua 1 vì nó chỉ có một ước. Giữ 2, rồi gạch những số lớn hơn 2 đếm được khi nhảy từng 2 ô.', 'Skip 1. It has just one factor. Keep 2, then cross out the larger numbers you reach by counting in twos.'),
      t('Nhìn các cột chẵn. Chỉ 2 còn lại. Tiếp theo, 3 có bị gạch khi ta đếm 6, 9, 12… không?', 'Look at the even columns. Only 2 survives. Will 3 itself go when we cross out 6, 9, 12…?'),
      t('Ta giữ 3. Số 6 đã bị gạch khi đếm theo 2. Giờ em đoán 25 có ở lại sau lượt 5 không?', 'We keep 3. The 2s already took care of 6. Do you think 25 will survive the 5s?'),
      t('25 là 5 nhóm 5 nên bị gạch. Một số chưa bị gạch vẫn có thể là hợp số. Nhìn ô 49. Em xếp được 49 hạt thành một hình vuông bao nhiêu hàng?', '25 is five groups of five, so it goes. Look at 49. How many rows would a square of 49 beads have?'),
      t('7 hàng, mỗi hàng 7 hạt! Vì vậy 49 bị gạch. Có 15 số nguyên tố màu xanh. Chỉ cần thử tới 7 vì hai thừa số đều từ 8 trở lên đã cho ít nhất 64.', 'Seven rows of seven! So 49 goes. The 15 green numbers are prime. We can stop at 7 because two factors of 8 or more would give at least 64.')
    ][k],buttons:[[1,k===4?t('Đã sàng xong','Sieve complete'):t('Sàng theo ','Sieve by ')+p[k],k===4],[-1,t('Lùi','Back'),!k]]};
  }

  function stones(v,n) {
    const t=(a,b)=>ln(v,a,b);
    const rows=[3,5,7].map((d,i)=>{
      const y=14+i*57,q=Math.floor(n/d),r=n%d,ok=r===[2,3,2][i];
      // Keep the same number of stones in all three rows. A gap marks each full group.
      const w=Math.min(12,316/(Math.max(1,n)+.45*q));
      return label(49,y+5,t('Nhóm ','Groups of ')+d,12)+
        label(279,y+5,t('Dư ','Left: ')+r+' / '+t('cần ','want ')+[2,3,2][i]+(ok?' ✓':''),13,ok?sea:rust)+
        seq(q,j=>rect(14+j*(d+.45)*w,y+14,w*d,21,'#c6e6dd',5))+
        seq(n,j=>dot(14+(j+.5+.45*Math.floor(j/d))*w,y+24,.42*w,j<q*d?sea:rust));
    }).join('');
    let note=t('Ba hàng là ba cách xếp cùng '+n+' viên. Hạt màu nâu nằm ngoài nhóm. Nhìn xem hàng nào đã có dấu ✓.',
      'Each row shows the same '+n+' stones grouped a different way. Brown stones are left over. Which rows have a tick?');
    if(n===2)note=t('Hai hàng đã đúng, nhưng chia 5 cần dư 3. Hãy thử thêm 21 viên. Vì sao lại là 21? Nó vừa bằng 7 nhóm 3, vừa bằng 3 nhóm 7.',
      'Two rows match, but we need 3 left over in fives. Try adding 21. Why 21? It makes 7 groups of 3 and also 3 groups of 7.');
    if(n===23)note=t('Đủ cả ba dấu ✓! Bỏ riêng 2 viên, ta cần một số chia hết cho cả 3 và 7. Sau 0, số nhỏ nhất như vậy là 21. Vậy 2 và 23 là hai số đầu tiên cần thử. Chỉ 23 chia cho 5 dư 3.',
      'Three ticks! Set 2 aside. We need a multiple of both 3 and 7. The first after 0 is 21. So our first two candidates are 2 and 23. Only 23 leaves 3 when divided by 5.');
    return {art:figure(172,rows),note,done:n===23,buttons:[[-1,'−1',n<=1],[1,'+1',n>=44],[21,'+21',n>23],[-21,'−21',n<=21]]};
  }

  function coins(v,n) {
    const t=(a,b)=>ln(v,a,b), balance=45-18*n;
    const bars=seq(3,i=>rect(15+i*111,12,107,29,i<n?'#ffdac6':'#d6eee3')+
      label(68+i*111,32,i<n?t('Nợ 18','Owe 18'):t('Đã xóa','Cancelled'),13,i<n?rust:sea));
    const scale=line(25,88,335,88,ink)+seq(8,i=>line(25+i*44,84,25+i*44,94,ink)+label(25+i*44,111,9*i-18,12))+
      line(113,63,113,93,ink,2)+dot(113+balance*44/9,88,8,balance<0?rust:sea)+label(113+balance*44/9,71,(balance>0?'+':'')+balance,15);
    const amount=t('Có 45 xu, nợ '+n*18+' xu. ', 'Have 45 coins, owe '+n*18+'. ');
    return {art:figure(123,bars+scale),done:n===2,note:amount+(n===3?
      t('An thiếu 9 xu. Dấu chấm ở bên trái số 0. Nếu được xóa một món nợ, chấm sẽ chạy về bên nào?', 'An is 9 coins short. The dot is left of zero. Which way will it move if a debt is cancelled?'):
      t('An dư '+balance+' xu. Xóa một món nợ không làm túi tiền có thêm xu nào. An chỉ cần trả ít đi 18 xu, nên số dư tăng 18.', 'An has '+balance+' coins left after debts. Cancelling a debt puts no coins in the purse. An owes 18 fewer, so the balance goes up by 18.')),
      buttons:[[-1,t('Xóa một món nợ','Cancel one debt'),n===0],[1,t('Ghi nợ lại','Restore a debt'),n===3]]};
  }

  function wheel(v,k) {
    const t=(a,b)=>ln(v,a,b),r=40,rail=2*Math.PI*r,x=48+rail*k/4;
    // Distance travelled equals r times the angle in radians, with no slipping.
    const spokes=seq(8,i=>line(0,0,Math.cos(Math.PI*i/4)*35,Math.sin(Math.PI*i/4)*35,'#6aaea4',2));
    const shape='<g class="hl-roll" style="transform:translate('+x+'px,53px) rotate('+k*90+'deg)">'+dot(0,0,r,ink)+dot(0,0,35,'#fff')+spokes+dot(0,0,6,sea)+line(0,0,0,38,rust,3)+dot(0,38,5,'#e7501d')+'</g>';
    const track=line(48,95,48+rail,95,'#adaba1',3)+line(48,95,x,95,rust,4)+
      seq(3,i=>rect(48+80*i,106,79,20,i%2?'#c5e8dd':'#a5dfd0',3)+label(88+80*i,120,'70 cm',11))+
      (k===4?rect(288,106,rail-240,20,gold,2)+label(329,121,v?'≈9,9 cm':'≈9.9 cm',12):'')+flabel(178,146,[['0',[1,4],[1,2],[3,4],'1'][k],t(' vòng',' turn')],14);
    const note=[
      t('Chấm đỏ đang chạm đất. Em đoán khi nó chạm đất lần nữa, bánh xe đi được đúng 3 đoạn xanh hay xa hơn?', 'The red dot touches the ground. When it touches again, will the wheel have travelled exactly 3 green bars or farther?'),
      t('Một phần tư vòng. Bánh đã đi gần 55 cm. Chấm đỏ ở ngang tâm bánh xe. Mỗi đoạn xanh dài bằng một đường kính.', 'A quarter turn. We have rolled about 55 cm. The red dot is level with the hub. Each green bar is one diameter long.'),
      t('Nửa vòng. Chấm đỏ ở trên cùng. Quãng đường đã dài hơn một đoạn xanh rưỡi một chút.', 'Half a turn. The dot is at the top. We have travelled just over one and a half green bars.'),
      t('Bánh đã đi khoảng 164,9 cm. Còn một phần tư vòng. Để ý vệt đỏ và đầu mút của đoạn xanh thứ ba nhé.', 'About 164.9 cm so far. One quarter to go. Watch the red trail and the end of the third green bar.'),
      t('Chấm đỏ lại chạm đất! Một vòng dài hơn 3 đường kính một chút. Lấy quãng đường ấy chia cho đường kính, ta được π. Với bánh xe này, 3 đoạn là 210 cm. Phần vàng dài khoảng 9,9 cm. Cả vòng dài khoảng 219,9 cm. Còn '+fr(10,71)+' cm trong lời giải bên dưới là khoảng cách giữa hai cận ước lượng.',
        'The dot touches again! One turn covers a little more than 3 diameters. Distance divided by diameter gives π. Three bars make 210 cm. The yellow bit is about 9.9 cm, making about 219.9 cm in all. The '+fr(10,71)+' cm in the solution below is the gap between two estimates.')
    ][k];
    return {art:figure(155,'<g>'+track+'</g>'+shape),note,done:k===4,buttons:[[1,t('Lăn một phần tư vòng','Roll a quarter turn'),k===4],[-1,t('Lùi một phần tư vòng','Back a quarter turn'),k===0]]};
  }

  // A path to spot three takes exactly two right turns among five steps.
  const routes=[];
  for(let a=1;a<5;a++) for(let b=a+1;b<=5;b++) routes.push([a,b]);
  function triangle(v,k) {
    const t=(a,b)=>ln(v,a,b);
    const row=Math.min(5,k), route=routes[k-6];
    const x=(i,j)=>180+53*(j-i/2),y=i=>22+36*i;
    const values=[[1]];
    for(let i=1;i<=5;i++){
      const prev=values[i-1];
      values.push(Array.from({length:i+1},(_,j)=>(prev[j]||0)+(prev[j-1]||0)));
    }
    const nodes=seq(6,i=>seq(i+1,h=>{
      const active=route&&h===route.filter(step=>step<=i).length;
      const parents=k===5&&i===4&&(h===1||h===2);
      const selected=active||parents||(i===5&&h===2);
      return dot(x(i,h),y(i),16,selected?gold:i<=row?'#ade2d8':'#efe8d6')+label(x(i,h),y(i)+5,i<=row?values[i][h]:'?',14);
    }));
    const edges=seq(5,i=>seq(i+1,h=>seq(2,a=>line(x(i,h),y(i),x(i+1,h+a),y(i+1),'#a1c2bc'))));
    let path='',j=0;
    if(route)for(let i=1;i<=5;i++){
      const next=j+Number(route.includes(i));
      path+=line(x(i-1,j),y(i-1),x(i,next),y(i),'#af5011',5);
      j=next;
    }
    const note=k<5?t('Mỗi bước chỉ được xuống trái hoặc xuống phải. Hai ô ở mép luôn có 1 lối đến. Muốn đến một ô ở giữa, em cộng số lối từ hai ô ngay phía trên. Thử đoán hàng sau trước khi mở.',
      'Step down left or down right. Each outside spot has just one way in. To reach an inside spot, add the paths from the two spots above it. Predict the next row before you reveal it.'):
      k===5?t('Ô thứ ba nhận 4 đường từ bên trái và 6 đường từ bên phải. Tổng cộng 10 đường! Hãy lần theo từng đường từ đỉnh xuống.', 'The third spot gets 4 paths from the left and 6 from the right. That makes 10! Trace each one down from the top.'):
      t('Đường '+(k-5)+'/10. Rẽ phải ở bước '+route[0]+' và '+route[1]+', ba bước còn lại rẽ trái. Đếm xem có đường nào tới ô vàng mà chỉ rẽ phải một lần không?',
        'Path '+(k-5)+'/10. Go right at steps '+route[0]+' and '+route[1]+', left on the other three. Could you reach the same spot with just one right step?');
    return {art:figure(224,edges+path+nodes),note,done:k>=5,buttons:[[1,k<5?t('Mở hàng sau','Reveal next row'):t('Xem đường đi','Trace a path')+' '+(k===15?1:k-4),false],[-1,t('Lùi','Back'),!k]]};
  }

  function prizes(v,choices) {
    const t=(a,b)=>ln(v,a,b);
    const pairs=['AA','AB','BA','BB'],k=choices.length;
    const tiles=seq(4,i=>{
      const x=9+87*i,on=i<k;
      return rect(x,7,81,77,on?(i===3?'#ffe3b0':'#beeadc'):'#fff',10)+
        seq(2,j=>dot(x+24+33*j,30,14,pairs[i][j]==='A'?sea:'#914914')+label(x+24+33*j,35,pairs[i][j],14,'#fff'))+
        (on&&i<2?line(x+44,44,x+71,16,ink,3):'')+
        label(x+40,68,on?(i===3?'Bình':'An'):'?',14);
    });
    const gifts=seq(24,i=>{const x=15+(i%12)*28,y=98+Math.floor(i/12)*25;
      return rect(x,y,20,18,Math.floor(i/6)<k?(i<18?sea:'#ae5719'):'#d2d5cc',3)+line(x+10,y+1,x+10,y+17,'white')+line(x,y+5,x+20,y+5,'white');});
    let note=t('A là An thắng một ván, B là Bình thắng. Hai ván tưởng tượng có 4 kết quả dễ xảy ra như nhau. Chia 24 gói thành 4 nhóm bằng nhau, mỗi nhóm 6 gói. Ai thắng cả cuộc nếu ra AA?',
      'A means An wins a round, B means Bình wins one. Four equally likely pairs each stand for 6 gifts. Who wins the game for AA?');
    if(k>0)note=[null,t('An thắng ngay ván đầu. Kết quả thứ hai được gạch đi vì cuộc chơi đã kết thúc.', 'An wins in round one. We cross out the second result because the game is over.'),
      t('Dù ván sau là B, An đã thắng từ ván đầu. Ta tưởng tượng thêm ván sau để cả bốn cặp có cơ hội như nhau.', 'Even with B next, An already won in round one. Imagining the extra round makes the four pairs equally likely.'),
      t('Bình thắng ván đầu nhưng còn cần một ván nữa. An thắng ván sau nên An về đích trước.', 'Bình takes the first round but needs one more. An takes round two and wins the game.'),
      t('Chỉ BB mới giúp Bình thắng. An có 3 trong 4 cơ hội, nhận 3 nhóm 6 là 18 phần quà. Bình có 1 cơ hội, nhận 6 phần. Cộng lại đúng 24!', 'Only BB wins for Bình. An takes 3 groups of 6, or 18 gifts. Bình takes 1 group of 6. Together they make 24!')][k];
    if(k<4)note+=(k?' '+pairs[k]+t(' thì ai thắng?',': who wins?'):'');
    return {art:figure(150,tiles+gifts),note,done:k===4,buttons:[['A',t('An thắng','An wins'),k===4],['B',t('Bình thắng','Bình wins'),k===4],['undo',t('Lùi','Undo'),!k]]};
  }

  function animals(v,dogs) {
    const t=(a,b)=>ln(v,a,b), feet=72+2*dogs;
    // Each animal keeps its place in the yard when it changes from a hen to a dog.
    const yard=seq(36,i=>{
      const x=20+40*(i%9),y=18+39*Math.floor(i/9);
      const dog=i<dogs;
      const ears=dog?
        '<path d="M-12-8Q-19-6-14 5L-7-2M12-8Q19-6 14 5L7-2" fill="#874426"/>':
        dot(-4,-9,4,'#d94c36')+dot(1,-10,5,'#d94c36')+dot(6,-8,3,'#d94c36');
      const nose=dog?dot(0,4,5,'#ffe6bc')+dot(0,2,2.5,ink):
        '<path d="M-4 2H4L0 7Z" fill="#da7017"/>';
      return '<g transform="translate('+x+' '+y+')">'+ears+dot(0,0,11,dog?'#da8844':'#fff')+
        dot(-4,-1,1.6,ink)+dot(4,-1,1.6,ink)+nose+seq(dog?4:2,j=>dot(j*6-(dog?9:3),15,2.4,ink))+'</g>';
    });
    const counts=(36-dogs)+t(' gà',' hens')+' + '+dogs+t(' chó',' dogs')+' · '+feet+t(' chân',' feet');
    const note=dogs===14?t('Đủ 100 chân! Lúc đầu có 72 chân, còn thiếu 28. Mỗi lần đổi thêm 2 chân nên cần đổi 14 lần. Em đếm lại xem có đúng 22 gà và 14 chó không?', 'Exactly 100 feet! We started with 72 and needed 28 more. Each swap adds 2, so we needed 14 swaps. Can you count 22 hens and 14 dogs?'):
      t('Vẫn có 36 con. '+(feet<100?'Còn thiếu '+(100-feet):'Đã thừa '+(feet-100))+' chân. Em nên đổi con nào? Mỗi chấm dưới con vật là một chân.',
        'Still 36 animals. '+(feet<100?(100-feet)+' more feet needed.':(feet-100)+' feet too many.')+' Which animal should you swap? Each dot below a face stands for one foot.');
    return {art:figure(191,yard+label(180,181,counts,15)),done:feet===100,note:counts+'. '+note,
      buttons:[[1,t('Gà thành chó','Hen to dog'),dogs===36],[-1,t('Chó thành gà','Dog to hen'),!dogs]]};
  }

  const tasks = {
    'farm': [animals,0,
      ['Việt Nam · Câu đố dân gian', 'Vietnam · A folk puzzle'],
      ['Vừa gà vừa chó', 'Hens and dogs'],
      ['Sân nhà có 36 con gà và chó, đếm được đúng 100 chân. Nếu lúc đầu em đặt toàn gà vào sân thì có bao nhiêu chân?', 'There are 36 hens and dogs in a yard with 100 feet in all. How many feet would there be if every animal were a hen?'],
      ['Đổi từng con một. Để ý xem số chân tăng bao nhiêu khi một con chó thế chỗ một con gà.', 'Swap one animal at a time. How many feet do you gain when a dog takes a hen’s place?'],
      ['Vẫn 36 con, liệu có thể đếm được 99 chân?', 'Could the same 36 animals have 99 feet?'],
      ['Mỗi con có 2 hoặc 4 chân. Dù đổi thế nào thì tổng số chân vẫn chẵn. 99 là số lẻ nên không thể được.', 'Every animal contributes 2 or 4 feet. No matter how many swaps you make, the total stays even. 99 is odd.']],

    'g6-add-subtract-fractions': [bakery, [],
      ['Bên bờ sông Nile', 'By the Nile'],
      ['5 ổ bánh, 6 chiếc đĩa', '5 loaves, 6 plates'],
      ['Tưởng tượng em ở một lò bánh Ai Cập. Có 5 ổ bằng nhau mà 6 bạn đang đói. Em chia đều được không?',
       'Imagine visiting a bakery in Egypt. Six friends are hungry, but there are only five identical loaves. How can you share them fairly?'],
      ['Chọn cách cắt từng ổ. Mỗi bạn có thể nhận cả miếng to lẫn miếng nhỏ, mỗi cỡ một miếng.', 'Choose how to cut each loaf. A friend can have both a big piece and a small one, one of each size.'],
      ['Nếu có 3 ổ bánh và 4 bạn, em sẽ làm gì?', 'What if there were 3 loaves and 4 friends?'],
      ['Cắt đôi 2 ổ, chia ổ cuối làm 4. Mỗi bạn nhận một nửa và một phần tư ổ. Dùng giấy gấp thử nhé!',
       'Halve 2 loaves and cut the last into quarters. Each friend gets a half and a quarter. Try folding paper to check!']],
    'highest-common-factor': [ropes, 42,
      ['Hy Lạp cổ đại · Euclid', 'Ancient Greece · Euclid'],
      ['Hai sợi dây, một chiếc thước', 'Two strings, one measuring stick'],
      ['Em muốn làm những chiếc vòng tay dài bằng nhau. Một sợi dây dài 252 cm, sợi kia dài 105 cm. Chọn độ dài lớn nhất mà cả hai sợi đều vừa hết.', 'Make matching bracelets from strings of 252 cm and 105 cm. Find the longest length that uses up both strings exactly.'],
      ['Chọn độ dài một đoạn. Nhớ kiểm tra cả hai sợi. Mỗi khúc xanh là một đoạn đã cắt.', 'Pick a length. Each green block is one piece of string.'],
      ['Nếu hai sợi dài 12 cm và 18 cm thì sao?', 'What about strings of 12 cm and 18 cm?'],
      ['Phần chênh lệch là 6 cm. Đoạn 6 cm vừa cả hai sợi, cho 2 đoạn và 3 đoạn. Đoạn dài hơn không thể đo vừa phần chênh lệch.',
       'The difference is 6 cm. A 6 cm piece fits twice and three times. A longer piece could not fit exactly into the difference.']],
    'prime-numbers': [sieve,0,
      ['Hy Lạp cổ đại · Eratosthenes', 'Ancient Greece · Eratosthenes'],
      ['Những số lọt qua sàng', 'Which numbers survive the sieve?'],
      ['Số nguyên tố có đúng hai ước dương là 1 và chính nó. Em có thể tìm chúng bằng cách gạch dần những số xếp được thành nhiều hàng đều nhau, mỗi hàng ít nhất hai hạt.', 'A prime has exactly two positive factors, 1 and itself. Cross out numbers you can arrange in two or more equal rows with at least two beads per row.'],
      ['Thử đoán số nào sẽ bị gạch ở mỗi lượt.', 'Predict which numbers will go in each round.'],
      ['Sàng tới 100 có cần thêm lượt 11 không?', 'Do we need to sieve by 11 to reach 100?'],
      ['Không. Bội của 11 nhỏ hơn 121, ngoài chính 11, đều có thừa số nhỏ hơn 11 nên đã bị gạch.', 'No. Every multiple of 11 below 121 other than 11 itself has a smaller prime factor and has already gone.']],
    'lowest-common-multiple': [stones,2,
      ['Trung Hoa · Tôn Tử toán kinh', 'China · Sunzi Suanjing'],
      ['Đổi cách xếp, giữ nguyên số sỏi', 'Same stones, different groups'],
      ['Trong túi có bao nhiêu viên? Đếm theo nhóm 3, 5, 7 thì lần lượt thừa 2, 3, 2 viên. Hãy tìm số ít nhất có thể.', 'How many stones are in the bag? In groups of 3, 5 and 7, you have 2, 3 and 2 left over. Find the smallest possible number.'],
      ['Chỉ có một nắm sỏi. Ta xếp đi xếp lại ba lần. Thử thêm một viên và nhìn cả ba hàng.', 'Add or remove stones. Watch all three rows change together.'],
      ['Vì sao thêm 21 viên mà số dư ở hàng giữa lại đổi?', 'Why does adding 21 change the middle remainder?'],
      ['21 viên tạo đúng 7 nhóm 3 hoặc 3 nhóm 7. Nhưng xếp theo 5 thì được 4 nhóm và dư 1. Hàng giữa có thêm 1 viên lẻ, đủ 5 thì gộp thành một nhóm.', '21 makes seven threes or three sevens. In fives it makes four groups with one extra. That extra stone can even complete another group of five.']],
    'add-subtract-integers': [coins,3,
      ['Ấn Độ · Brahmagupta', 'India · Brahmagupta'],
      ['Chấm tròn nhảy qua số 0', 'A dot jumps across zero'],
      ['An có 45 xu nhưng nợ ba người, mỗi người 18 xu. Nếu một người bảo “Em không cần trả nữa”, An có đủ tiền trả hai người kia không?', 'An has 45 coins and owes three people 18 coins each. If one says “Keep the money”, can An pay the other two?'],
      ['Bên trái 0 là còn thiếu. Bên phải 0 là còn dư.', 'Left of zero means a shortfall. Right of zero means money left over.'],
      ['Trả nợ và được xóa nợ khác nhau ra sao?', 'What if An pays the debt instead?'],
      ['Trả 18 xu thì An còn 27 xu và vẫn nợ 36 xu. An vẫn thiếu 9 xu. Khi được xóa nợ, An giữ được cả 45 xu.', 'Paying 18 leaves 27 coins and debts of 36. An is still 9 short. With cancellation, An keeps all 45 coins.']],
    'arc-length-sector-area': [wheel,0,
      ['Hy Lạp cổ đại · Archimedes', 'Ancient Greece · Archimedes'],
      ['Vệt sơn của bánh xe', 'A wheel leaves a trail'],
      ['Chấm một giọt sơn lên vành bánh xe rộng 70 cm. Lăn bánh trên đường thẳng, không trượt. Hai vết sơn liên tiếp sẽ cách nhau bao xa?', 'Put a dab of paint on the rim of a wheel 70 cm across. Roll it straight without slipping. How far apart will the first two paint marks be?'],
      ['Mỗi lần bấm là một phần tư vòng. Đoạn xanh dài bằng đường kính.', 'Each tap rolls a quarter turn. A green bar is one diameter.'],
      ['Bánh xe nhỏ bằng một nửa thì lăn một vòng được bao xa?', 'What if the diameter is halved?'],
      ['Đường kính giảm một nửa thì chu vi cũng giảm một nửa. Một vòng đi được gần 110 cm, vẫn hơn 3 lần đường kính mới một chút.', 'Half the diameter means half the circumference. One turn covers just under 110 cm, still a little over three new diameters.']],
    'binomial-theorem': [triangle,0,
      ['Trung Hoa · Giả Hiến và Dương Huy', 'China · Jia Xian and Yang Hui'],
      ['Từ đỉnh núi đến ô vàng', 'From the summit to the golden spot'],
      ['Em đứng trên đỉnh. Mỗi ngã rẽ có hai lối xuống. Muốn biết có bao nhiêu đường tới ô vàng, em có cần đi thử hết không?', 'Stand on the summit. Each fork offers two ways down. Can you count all the paths to the golden spot without walking every one?'],
      ['Mở từng hàng rồi lần theo đường màu vàng. Nếu luôn đi về bên trái màn hình, em tới ô thứ nhất. Mỗi lần rẽ phải, đích đến dịch sang phải một ô.', 'Reveal each row and trace the paths. Going left every time leads to the first spot. Each right turn shifts your destination one spot to the right.'],
      ['Đến ô thứ tư của hàng cuối thì sao?', 'What about the fourth spot on the bottom row?'],
      ['Có 10 đường. Đổi trái thành phải và phải thành trái trên từng đường tới ô thứ ba, em có đúng một đường tới ô thứ tư.', 'There are 10. Swap left and right along each path to the third spot. You get a matching path to the fourth.']],
    'events-classical-probability': [prizes,[],
      ['Châu Âu · Pascal và Fermat', 'Europe · Pascal and Fermat'],
      ['Ai sẽ nhận quà?', 'Who gets the gifts?'],
      ['An chỉ cần thắng thêm 1 ván. Bình cần thắng thêm 2 ván. Mỗi bạn có cơ hội ngang nhau trong từng ván, ván trước không ảnh hưởng ván sau. Nếu dừng bây giờ, chia 24 món quà thế nào?', 'An needs 1 more win, Bình needs 2. Each round gives both the same chance and earlier rounds make no difference. How should they share 24 gifts if they stop now?'],
      ['Chọn người thắng cả cuộc ở từng cặp. Ta chia quà theo cơ hội thắng. Không ai nhận quà sau từng ván.', 'Pick the overall winner for each pair. Gifts represent chances of winning the game. No prizes are given for individual rounds.'],
      ['Nếu mỗi bạn đều chỉ cần thêm một ván thắng?', 'What if both need just one win?'],
      ['Hai bạn có cơ hội như nhau. Chỉ ván đầu tiên mới quyết định. Mỗi bạn nhận 12 phần.', 'Only the first round matters. Both have equal chances, so they get 12 gifts each.']]
  };

  function advance(id,state,action) {
    const [model,initial]=tasks[id];
    if(action==='reset')return initial;
    if(action==='undo')return state.slice(0,-1);
    if(model===bakery||model===prizes)return state.concat(action);
    if(model===ropes)return action;
    if(model===triangle && state===15 && action===1)return 6;
    return state+action;
  }

  function draw(id,v,state) {
    const [model]=tasks[id];
    const result=model(v,state);
    const buttons=result.buttons.map(([key,name,disabled,selected])=>
      '<button type="button" data-step="'+key+'"'+(disabled?' disabled':'')+(selected===undefined?'':' aria-pressed="'+selected+'"')+'>'+name+'</button>').join('');
    const count=model===stones?'<b>'+state+ln(v,' viên',' stones')+'</b>':'';
    return '<div class="hl-stage">'+result.art+'</div><div class="hl-controls">'+count+buttons+
      '<button type="button" data-step="reset" class="hl-reset">'+ln(v,'Làm lại','Reset')+'</button></div>'+
      '<p class="hl-note'+(result.done?' hl-done':'')+'" role="status">'+result.note+'</p>';
  }

  function render(id,lang) {
    const v=lang==='vi', t=(a,b)=>ln(v,a,b);
    const [model,initial,...words]=tasks[id];
    const [place,title,story,how,more,answer]=words.map(pair=>pair[v?0:1]);
    const intro=model===bakery;
    return '<section class="hl" data-lab="'+id+'" aria-label="'+title+'">'+
      (intro?nile():'')+'<div class="hl-inside"><p class="hl-place">'+place+'</p><h3>'+title+'</h3>'+
      '<p class="hl-story">'+story+'</p><p class="hl-how">'+how+'</p>'+
      '<div class="hl-play">'+draw(id,v,initial)+'</div>'+
      '<p class="hl-paper">'+t('Dùng giấy và bút để thử từng bước.','Try the steps with pencil and paper.')+'</p>'+
      '<details class="hl-more"><summary>'+t('Đố cả nhà','Ask your family')+' · '+more+'</summary><p>'+answer+'</p></details>'+
      '</div></section>';
  }

  function chapters(html,lang) {
    const v=lang==='vi';
    const labels=v?[
      'Mẩu xương Ishango','Dấu số trên đất sét','Phép nhân bằng cách gấp đôi',
      'Đo Trái Đất bằng bóng nắng','Bài toán gà và thỏ','Tính toán với số 0',
      'Ghép hình vuông để tìm số chưa biết','Từ dãy số đến xác suất',
      'Những câu hỏi mất hàng trăm năm','Các nhà toán học Việt Nam','Khi máy tính giải toán'
    ]:[
      'The Ishango bone','Numbers on clay','Multiplication by doubling',
      'Measuring Earth with shadows','Chickens and rabbits','Calculating with zero',
      'Completing a square','From sequences to probability','Questions that took centuries',
      'Vietnamese mathematicians','When computers do maths'
    ];
    let i=0;
    const sections=html.split(/(?=<h2 id=")/);
    const result=sections.map(part=>{
      const split=part.split('<p>[[history-more]]</p>');
      if(split.length===1)return part;
      const link=split[1].search(/<p><strong>(?:Thử sức|Try it)<\/strong>/);
      const deep=link<0?split[1]:split[1].slice(0,link);
      const activity=require('./history-tour').stage(i,lang)+
        (i===9?'<div id="sim-farm">'+render('farm',lang)+'</div>':'');
      return split[0]+activity+'<details class="hl-reading"><summary>'+ln(v,'Tìm hiểu thêm','Explore further')+' · '+labels[i++]+'</summary>'+
        '<div>'+deep+'</div></details>'+(link<0?'':split[1].slice(link));
    }).join('');
    if(i!==labels.length)throw Error('Missing history story or reading in '+lang);
    return result;
  }

  if (typeof module!=='undefined' && module.exports) {
    module.exports={render,tasks,advance,draw,chapters};
    return;
  }
  const v=document.documentElement.lang.startsWith('vi');
  function revealReading(){
    const target=document.getElementById(location.hash.slice(1));
    const reading=target?.closest('.hl-reading');
    if(reading&&!reading.open){reading.open=true;target.scrollIntoView();}
  }
  window.addEventListener('hashchange',revealReading);
  revealReading();
  for(const box of document.querySelectorAll('.hl[data-lab]')){
    const id=box.dataset.lab,play=box.querySelector('.hl-play');
    const [model,initial]=tasks[id];
    let state=initial;
    const storageKey='lm-history-v1-'+id;
    // Only a bounded state is saved in the current tab. No child data or event history.
    const allowed = new Map([[sieve,4],[stones,44],[coins,3],[wheel,4],[triangle,15],[animals,36]]);
    function update(action) {
      const options=model(v,state).buttons;
      if(action!=='reset'&&!options.some(([key,,disabled])=>key===action&&!disabled))return false;
      if(model===prizes && action!=='undo' && action!=='reset' && action!==(state.length===3?'B':'A'))return false;
      state=advance(id,state,action);
      return true;
    }
    try {
      const saved=JSON.parse(sessionStorage.getItem(storageKey)||'null');
      if(Array.isArray(saved)&&Array.isArray(initial)){
        for(const action of saved.slice(0,5))update(action);
      }else if(Number.isInteger(saved)){
        if(model===ropes)update(saved);
        else if(saved>=(model===stones?1:0)&&saved<=allowed.get(model))state=saved;
      }
    }catch{}
    if(state!==initial)play.innerHTML=draw(id,v,state);
    box.classList.add('hl-live');
    play.addEventListener('click',e=>{
      const button=e.target.closest('button[data-step]');
      if(!button||button.disabled)return;
      const action=Number(button.dataset.step)||button.dataset.step;
      if(!update(action)){
        if(model===prizes)play.querySelector('.hl-note').textContent=state.length===3?
          ln(v,'Đếm lại chữ B. Bình đã đủ hai ván thắng chưa?', 'Count the Bs. Does Bình have both wins?'):
          ln(v,'Tìm chữ A đầu tiên nhé. An chỉ cần thắng một ván là cuộc chơi dừng lại.', 'Find the first A. Just one win ends the game for An.');
        return;
      }
      try{sessionStorage.setItem(storageKey,JSON.stringify(state));}catch{}
      const fresh=document.createElement('div');
      fresh.innerHTML=draw(id,v,state);
      if(model===wheel){
        const wheel=play.querySelector('.hl-roll'),next=fresh.querySelector('.hl-roll');
        wheel.style.transform=next.style.transform;
        play.querySelector('.hl-art').firstElementChild.replaceWith(fresh.querySelector('.hl-art').firstElementChild);
      }else play.querySelector('.hl-stage').replaceWith(fresh.querySelector('.hl-stage'));
      const controls=play.querySelector('.hl-controls');
      controls.innerHTML=fresh.querySelector('.hl-controls').innerHTML;
      const note=play.querySelector('.hl-note'),nextNote=fresh.querySelector('.hl-note');
      note.className=nextNote.className;
      note.innerHTML=nextNote.innerHTML;
      const focus=Array.from(controls.querySelectorAll('button:enabled')).find(b=>b.dataset.step===button.dataset.step);
      (focus||controls.querySelector('button:enabled')).focus({preventScroll:true});
    });
  }
})();
