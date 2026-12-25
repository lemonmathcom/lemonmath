// One small state machine per story. Render the first frame at build time too.
(function(){
  'use strict';
  const ink='#173b50', blue='#197bba', teal='#077662', cream='#fff5d9', red='#b24432', gold='#ffd057';
  const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const box=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
  const text=(x,y,s,size=16,c=ink)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="700" text-anchor="middle">${s}</text>`;
  const pop=(art,i=0)=>`<g class="vp-pop" style="animation-delay:${i*48}ms">${art}</g>`;
  const base=box(0,0,360,204,'#dff6fd')+path('M0 110Q55 50 120 98T250 80T360 88V204H0Z','#9cddca')+path('M0 144Q90 108 210 138T360 114V204H0Z','#6fbe99');
  const games={};
  function frame(art,note,actions,done=false){
    return {art:`<svg viewBox="0 0 360 204" aria-hidden="true">${art}</svg>`,note,actions,done};
  }

  games['vu-huu']=(n,t)=>{
    const rows=n===5?3:n;
    const wall=times(4,y=>times(7,x=>{
      if(y<2&&x>=2&&x<=4)return '';
      const brick=box(55+x*36,142-26*y,34,24,y<rows?['#a94630','#cc603e','#b65536'][(x+y)%3]:'#e8ccab')+
        box(58+x*36,145-26*y,28,3,'#f7b86e');
      return y===n-1?pop(brick,x):brick;
    }));
    const art=base+dot(36,34,20,gold)+path('M126 165L232 165L275 204H85Z',cream)+
      path('M25 61Q80 56 100 29H260Q280 56 335 61Z',ink)+box(80,23,200,7,teal)+
      box(53,58,254,6,teal)+wall+text(180,148,'3 × 2',17)+text(181,192,[0,4,8,15,22][rows]+t(' viên',' bricks'));
    const notes=[
      t('Hai hàng dưới có cửa. Mỗi hàng còn bao nhiêu ô xây được?','The two bottom rows have an opening. How many tiles fit in each?'),
      t('Hàng đầu có 2 viên bên trái và 2 viên bên phải.','Two on the left and two on the right make the first row.'),
      t('Hai hàng dưới dùng 8 viên. Hàng tiếp theo bắc qua cửa.','Eight bricks so far. The next row spans the opening.'),
      t('8 + 7 = 15. Còn một hàng 7 viên. Đoán tổng số trước nhé!','8 + 7 = 15. One more row of seven. Predict the total!'),
      t('Cả cổng có 7 × 4 = 28 ô. Trừ 3 × 2 = 6 ô cửa còn 22 viên. Hai cách đếm khớp rồi!','7 × 4 = 28 spaces. Take away 3 × 2 = 6 for the door to get 22. Both counts agree!'),
      t('28 viên sẽ bịt kín cửa. Bớt 6 ô lối đi rồi chọn lại nhé.','28 would block the entrance. Leave out six spaces and try again.')];
    return frame(art,notes[n],n<3?[[t('Xây một hàng','Build one row'),n+1]]:[['22',4],['28',5]],n===4);
  };

  games['luong-the-vinh']=(n,t)=>{
    const low=n===0, w=low?46:23;
    const art=base+'<g data-sun>'+dot(low?19:112,low?86:22,15,gold)+'</g>'+
      '<g data-shadow>'+box(55,133,4*w,9,ink)+'</g><g data-shadow>'+box(257,133,w,9,ink)+'</g>'+
      times(5,i=>box(55+i*w,132,2,12,cream))+box(49,49,12,85,'#8f5437')+
      dot(55,46,32,teal)+dot(34,66,23,'#278d65')+dot(80,67,21,'#24845a')+dot(47,48,12,'#52b77a')+
      box(255,104,5,30,red)+text(237,120,'1 m',14)+
      text(55+2*w,164,(low?8:4)+' m')+text(257+w/2,164,(low?2:1)+' m')+
      text(180,191,t('Bóng cây  ·  Bóng gậy','Tree shadow  ·  Stick shadow'),14);
    const notes=[
      t('Bóng cây 8 m, bóng gậy 2 m. Em đếm được bao nhiêu đoạn bằng bóng gậy?','The tree shadow is 8 m, the stick shadow 2 m. How many equal lengths fit?'),
      t('Nắng cao hơn! Bóng cây 4 m, bóng gậy 1 m. Cây cao bao nhiêu?','Higher sun! Shadows are now 4 m and 1 m. How tall is the tree?'),
      t('Cả 8 ÷ 2 và 4 ÷ 1 đều bằng 4. Cây cao gấp 4 lần gậy, tức 4 m.','Both 8 ÷ 2 and 4 ÷ 1 give 4. The tree is four times as tall as the stick, so it is 4 m tall.'),
      t('8 m là bóng lúc nắng thấp. Hãy so bóng cây với bóng gậy cùng lúc.','8 m was the first shadow. Compare the two shadows at the same moment.')];
    return frame(art,notes[n],low?[[t('Nâng Mặt Trời','Raise the sun'),1]]:[['4 m',2],['8 m',3],[t('Hạ nắng','Lower sun'),0]],n===2);
  };

  // Distance along the open route. No diagonal steps through rock.
  const route=[[0,1],[1,1],[1,2],[1,3],[2,3],[3,3],[3,2],[4,2],[5,2],[6,2]];
  games['le-van-thiem']=(n,t)=>{
    const step=n===11?2:n;
    const art=base+dot(315,29,17,gold)+box(0,66,60,138,blue)+box(300,167,60,37,blue)+
      times(5,y=>times(7,x=>{
        const d=route.findIndex(([a,b])=>a===x&&b===y);
        const cell=box(55+36*x,32+32*y,34,30,d<0?'#566275':d<step?'#0879b8':'#dda865',5)+
          (d<0?box(61+36*x,38+32*y,15,3,'#8694a3'):dot(72+36*x,47+32*y,4,d<step?'#bbf6ff':'#905135'));
        return d>=0&&d===step-1?pop(cell):cell;
      }))+text(26,89,'→',24,'white')+text(332,122,step===10?'→':'?',25,ink)+
      text(180,23,t('Số ô ướt','Wet squares')+'  '+step+' / 10',15);
    const note=step===10?t('Đã sang bờ phải! Nước qua 10 ô đất. Đường vòng vẫn nối được hai bên dù có đá chắn ở giữa.','Across! Water reached 10 soil squares. The bend links both sides around the rock.'):
      n===11?t('Bên phải là đá. Nhìn ngay dưới ô nước thứ hai nhé.','Rock on the right! Look just below the second wet square.'):
      n===2?t('Ô trên và ô phải đều là đá. Nước sẽ đi xuống hay đi sang phải?','Rock above and to the right. Will water go down or right?'):
      t(`Đã ướt ${step} ô. Nước từ hồ bên trái chỉ đi qua những ô đất chung cạnh.`,`${step} wet squares. From the left, water can only cross a shared edge between soil squares.`);
    return frame(art,note,n===10?[]:step===2?[[t('Xuống ↓','Down ↓'),3],[t('Sang phải →','Right →'),11]]:[[t('Cho nước đi tiếp','Advance water'),n+1]],n===10);
  };

  const stamp=(x,order,title,motion)=>{
    const cells=[path('M0 -15L5 -5L16 -4L8 4L10 15L0 9L-10 15L-8 4L-16 -4L-5 -5Z',red),
      dot(0,0,13,teal),path('M0 -14L15 12H-15Z',blue),box(-12,-12,24,24,'#bb7c00')];
    return box(x,33,132,132,'white',10)+box(x+8,41,116,116,cream,8)+
      '<g class="vp-'+motion+'">'+order.map((shape,i)=>{
        const g=`<g transform="translate(${x+38+(i%2)*56} ${71+56*Math.floor(i/2)})">${cells[shape]}</g>`;
        return g;
      }).join('')+'</g>'+text(x+66,188,title,14);
  };
  games['hoang-xuan-sinh']=(n,t)=>{
    const start=[0,1,2,3],turn=([a,b,c,d])=>[c,a,d,b],flip=([a,b,c,d])=>[b,a,d,c];
    const first=n===0?start:n===1?turn(start):flip(turn(start));
    const second=n<3?start:n===3?flip(start):turn(flip(start));
    const art=box(0,0,360,204,'#f9e7bd')+text(180,22,t('Theo dấu ngôi sao','Follow the star'))+
      stamp(28,first,t('Xoay rồi lật','Turn then flip'),n===1?'turn':n===2?'flip':'still')+stamp(200,second,t('Lật rồi xoay','Flip then turn'),n===3?'flip':n===4?'turn':'still');
    const notes=[
      t('Hai tem giống hệt nhau. Sao ở góc trên trái. Thử tem bên trái trước.','Both stars start at the top left. Try the left stamp first.'),
      t('Sao sang trên phải. Giờ lật tem trái như soi gương.','The star is at the top right. Now mirror the left stamp.'),
      t('Sao về trên trái! Tem bên phải sẽ lật trước.','Back at the top left! This time flip the right stamp first.'),
      t('Sao của tem phải đang ở trên phải. Xoay nó sang phải nhé.','The second star is at top right. Now turn the stamp clockwise.'),
      t('Sao trên tem trái ở trên trái. Sao trên tem phải ở dưới phải. Hai thứ tự có cho cùng kết quả?','The first star is top left and the second bottom right. Did the two orders agree?'),
      t('Cùng hai thao tác mà ngôi sao ở hai góc khác nhau. Thứ tự cũng là một phần của chỉ dẫn!','Same two moves, different corners. Order matters when you give instructions!'),
      t('Thử nhìn lại hai ngôi sao. Một ở trên, một ở dưới.','Look at the stars again. One is above, one below.')];
    const moves=t(['Xoay tem trái','Lật tem trái','Lật tem phải','Xoay tem phải'],['Turn left stamp','Flip left stamp','Flip right stamp','Turn right stamp']);
    return frame(art,notes[n],n<4?[[moves[n],n+1]]:[[t('Giống nhau','Same'),6],[t('Khác nhau','Different'),5]],n===5);
  };

  games['ngo-bao-chau']=(n,t)=>{
    const side=n===5?4:n+1;
    const art=box(0,0,360,204,'#e1f5ee')+times(25,i=>{
      const x=i%5,y=Math.floor(i/5),k=Math.max(x,y);
      const tile=box(14+35*x,15+35*y,32,32,k>=side?'white':[ink,red,teal,'#e7a328',blue][k],6);
      return k===side-1?pop(tile,x+y):tile;
    })+text(271,73,[1,3,5,7,9].slice(0,side).join('+'),18)+
      text(271,114,side+' × '+side,26,teal)+text(271,148,'= '+side**2,21);
    const note=n===4?t('Thêm 5 ô dưới và 4 ô bên phải. 1 + 3 + 5 + 7 + 9 = 25 = 5 × 5. Đếm theo màu hay theo hàng đều được 25!','Five at the bottom and four at the right. 1 + 3 + 5 + 7 + 9 = 25 = 5 × 5. Both counts agree!'):
      n===5?t('Nếu đếm 5 + 5, em đã đếm góc dưới phải hai lần.','Counting 5 + 5 counts the bottom right corner twice.'):
      n===3?t('Có 16 ô. Cần thêm bao nhiêu ô để có hình vuông 5 × 5?','16 tiles. How many more to make a 5 × 5 square?'):
      t(`Hình vuông có ${side*side} ô. Hãy thêm một dải màu rồi đếm theo hàng.`,`The square has ${side*side} tiles. Add a border and count by rows.`);
    return frame(art,note,n<3?[['+ '+(2*side+1)+t(' ô',' tiles'),n+1]]:[['+ 9',4],['+ 10',5]],n===4);
  };
  const line=(x,y,u,v,c,w=3)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const move=(x,y,art)=>`<g transform="translate(${x} ${y})">${art}</g>`;
  const quiz=(art,n,t,labels,options,answer,yes,no)=>{
    const step=Math.min(n,labels.length-1),end=labels.length;
    const note=n===end?yes:n===end+1?no:labels[step][0];
    return frame(art,note,step<end-1?[[labels[step][1],step+1]]:options.map((v,i)=>[v,i===answer?end:end+1]),n===end);
  };

  games['pham-huu-chung']=(n,t)=>{
    const k=Math.min(n,4);
    const art=box(0,0,360,204,'#b6ece1')+times(24,i=>{
      const j=Math.floor(i/6);
      const bloom=path('M-15 -6Q-15 11 0 10Q15 11 15 -6L7 -3Q0 -25 -7 -3Z','#f58da4')+dot(0,2,4,gold);
      return move(33+i%6*49,32+j*46,dot(0,0,19,teal)+(j<k?(j===n-1?pop(bloom,i%6):bloom):dot(0,0,5,'#77c99a')));
    })+times(4,i=>text(325,37+i*46,i<k&&(i<3||n===5)?(i+1)*6:'?',18));
    return quiz(art,n,t,Array.from({length:5},(_,i)=>[i===4?t('Bốn hàng đã nở. Sau 6, 12, 18 là số nào?','Four rows in bloom. What follows 6, 12, 18?'):t('Đã nở '+i*6+' bông. Nhịp tới thêm 6 bông.','Flowers open so far: '+i*6+'. Add six on the next beat.'),t('Gõ một nhịp','Tap a beat')]),['20','24','30'],1,t('6, 12, 18, 24! Bốn lần 6 là 24 bông.','6, 12, 18, 24! Four sixes make 24 flowers.'),t('Hàng thứ ba đã có tổng 18. Thêm 6 nữa nhé.','Three rows make 18. Add six more.'));
  };

  games['nguyen-huu-than']=(n,t)=>{
    const k=Math.min(n,3),days=k<2?29:30;
    const art=box(0,0,360,204,cream)+box(22,11,316,32,red)+t(['T2','T3','T4','T5','T6','T7','CN'],['Mo','Tu','We','Th','Fr','Sa','Su']).map((d,i)=>text(45+i*45,33,d,15,'white')).join('')+
      times(days,i=>move(45+i%7*45,61+Math.floor(i/7)*30,(i<28&&k?box(-19,-13,38,26,'#b5e7cb'):i>=28?pop(dot(0,0,14,gold)):dot(0,0,13,'white'))+text(0,5,i+1,14)))+
      (k===1||n===4?pop(text(days===29?90:135,186,'★',22,teal)):'');
    return quiz(art,n,t,[[t('Mùng 1 là thứ Hai. Hãy gom 28 ngày đầu.','Day 1 is Monday. Group the first 28 days.'),t('Gom 4 tuần','Group 4 weeks')],
      [t('Ngày 29 lại là thứ Hai. Ngôi sao đánh dấu ngày kế tiếp, thứ Ba.','Day 29 is Monday again. The star marks Tuesday, the next day.'),t('Thử tháng 30 ngày','Try 30 days')],
      [t('Bây giờ có thêm ngày 30. Hãy tìm ngày ngay sau nó.','Now there is a day 30. Find the day after it.'),t('Đếm ngày dư','Count extra days')],
      [t('30 ngày là 4 tuần và 2 ngày. Mùng 1 tiếp theo là thứ mấy?','30 days is four weeks plus two days. What day starts next month?')]],t(['Thứ Hai','Thứ Ba','Thứ Tư'],['Monday','Tuesday','Wednesday']),2,t('Thứ Tư! Từ thứ Hai đi thêm hai bước vì 30 = 4 × 7 + 2.','Wednesday! Move two steps from Monday because 30 = 4 × 7 + 2.'),t('Ngày 30 là thứ Ba. Mùng 1 ở ngay sau nó.','Day 30 is Tuesday. Go one day further.'));
  };

  games['hoang-xuan-han']=(n,t)=>{
    const r=n<2?56:84;
    const art=box(0,0,360,204,'#124f4e')+times(13,i=>line(12+28*i,0,12+28*i,204,'#33706b',1))+times(7,i=>line(0,18+i*28,360,18+i*28,'#33706b',1))+
      (n?`<circle class="vp-chalk" cx="180" cy="102" r="${r}" fill="none" stroke="white" stroke-width="3" pathLength="100"/>`:'')+
      line(180,102,180+r,102,gold,4)+dot(180,102,5,cream)+text(180,125,'O',16,cream)+text(180+r/2,93,r/28,17,gold)+
      (n>=3?line(180-r,102,180,102,'#92efcf',4)+text(180-r/2,93,'3',17,cream):dot(180+r,102,6,red));
    return quiz(art,n,t,[[t('Đầu bút cách O đúng 2 ô.','The pencil is 2 squares from O.'),t('Vẽ một vòng','Draw a circle')],[t('Nét phấn luôn cách O đúng 2 ô. Mở rộng thêm 1 ô.','Every point is 2 squares from O. Open one more square.'),t('Mở ra 3 ô','Open to 3')],[t('Bán kính là 3 ô. Kẻ thêm một bán kính đối diện.','The radius is 3 squares. Draw another on the opposite side.'),t('Kẻ qua tâm','Draw through O')],[t('Từ mép trái đến mép phải qua O dài bao nhiêu ô?','How many squares across through O?')]],['3','6','9'],1,t('3 + 3 = 6 ô. Đường kính dài gấp đôi bán kính.','3 + 3 = 6 squares. A diameter is twice a radius.'),t('Đếm cả đoạn xanh lẫn đoạn vàng nhé.','Count both the green and gold lengths.'));
  };

  games['hoang-tuy']=(n,t)=>{
    const cross=n>=2,art=box(0,0,360,204,'#ddf3de')+
      times(2,i=>times(2,j=>line(54,46+112*i,306,46+112*j,n&&(i!==j)===cross?teal:'#a1b8af',n&&(i!==j)===cross?7:3)))+
      times(2,i=>box(15,23+i*112,46,46,ink,9)+text(38,52+112*i,i?'B':'A',19,'white')+box(301,23+i*112,44,46,red,9)+text(323,52+112*i,i+1,19,'white'))+
      [[177,46,2],[118,75,4],[118,130,3],[177,158,9]].map(([x,y,k])=>box(x-25,y-12,50,24,cream)+text(x,y+5,k+' km',14)).join('')+
      (n?times(2,i=>`<g class="vp-drive" style="--dy:${cross?(i?-112:112):0}px">${move(260,46+112*(cross?1-i:i),box(-16,-13,30,19,gold)+dot(-9,8,5,ink)+dot(9,8,5,ink)+text(0,1,i?'B':'A',12))}</g>`):'');
    return quiz(art,n,t,[[t('Thử cho xe A đến trường 1 gần hơn trước.','Send A to the nearer school 1 first.'),t('A → 1, B → 2','A → 1, B → 2')],[t('Tổng là 2 + 9 = 11 km. Thử đổi trường cho hai xe.','Total distance is 2 + 9 = 11 km. Swap destinations.'),'A → 2, B → 1'],[t('Đường chéo cho tổng 4 + 3 = 7 km. Cách nào ngắn hơn?','Crossing routes total 4 + 3 = 7 km. Which plan is shorter?')]],['11 km','7 km'],1,t('Hai xe đi 7 km, bớt 4 km! Xe A đi xa thêm 2 km để xe B bớt tới 6 km.','7 km saves 4 km! A drives 2 km farther but B saves 6 km.'),t('Hãy so tổng của cả hai xe, 11 và 7.','Compare the totals for both vans, 11 and 7.'));
  };

  games['phan-dinh-dieu']=(n,t)=>{
    const pos=n===5?0:n===6?1:n===7?2:n===8?3:n;
    const x=Math.min(2,pos),y=Math.max(0,pos-2);
    const art=box(0,0,360,204,'#deeff7')+times(9,i=>box(26+i%3*59,15+Math.floor(i/3)*59,55,55,'white',8))+
      [53,112].map(a=>move(a,100,path('M-21 16L-13 -12L7 -18L22 16Z','#647689'))).join('')+
      (pos===4?text(207,37,'★',22,red):text(171,52,'★',34,red))+move(53+x*59,159-y*59,pop(box(-19,-14,38,29,teal,8)+line(0,-14,0,-21,ink)+dot(0,-21,4,red)+dot(-7,-3,4,'white')+dot(7,-3,4,'white')+line(-5,8,5,8,gold)))+
      text(272,71,t('Lệnh','Code'))+text(272,109,'→→↑↑'.slice(0,pos)||'…',21)+text(272,143,pos+' / 4');
    const bad=n>=5;
    return frame(art,bad?(pos<2?t('Có đá ở trên! Rô-bốt đứng yên. Thử sang phải.','A rock above! The robot stays put. Try right.'):t('Đã sát mép phải. Đi lên nhé.','Right edge reached. Try up.')):
      pos===4?t('Đến sao rồi! Hai bước phải, hai bước lên. Em vừa viết một thuật toán gồm bốn lệnh.','Star reached! Two right, two up. Your algorithm has four commands.'):t('Đã sang phải '+x+' ô, đi lên '+y+' ô. Chọn lệnh tiếp theo.','Moved '+x+' right and '+y+' up. Choose the next command.'),
      pos===4?[]:[[t('Phải →','Right →'),pos<2?pos+1:pos+5],[t('Lên ↑','Up ↑'),pos<2?pos+5:pos+1]],pos===4);
  };

  games['vu-ha-van']=(n,t)=>{
    const art=box(0,0,360,204,'#ddf3de')+box(48,29,146,146,'#f9edcb',0)+
      (n?times(4,i=>move(121,102,`<g transform="rotate(${90*i})">${line(-73,-73,73,-73,teal,6)}</g>`)):'')+
      (n>=2?pop(line(48,29,194,175,red,4)+line(194,29,48,175,red,4)):'')+
      [[48,29],[194,29],[194,175],[48,175]].map(([x,y],i)=>dot(x,y,21,teal)+dot(x-4,y-4,15,'#329358')+text(x,y+5,'ABCD'[i],16,'white')).join('')+
      text(278,78,t('Số dây','Strings'))+text(278,115,n===0?0:n===1?4:6,30)+text(278,147,t('Bao nhiêu cỡ?','Lengths?'));
    return quiz(art,n,t,[[t('Mỗi cây ở một góc. Nối các cây cạnh nhau.','One tree at each corner. Join neighbours.'),t('Nối bốn cạnh','Join sides')],[t('4 cạnh dài bằng nhau. Còn hai cặp đối diện.','Four equal sides. Two opposite pairs remain.'),t('Nối đường chéo','Add diagonals')],[t('4 cạnh bằng nhau. 2 đường chéo dài hơn và bằng nhau. Có bao nhiêu cỡ dây?','Four equal sides and two equal, longer diagonals. How many lengths?')]],['2','4','6'],0,t('6 sợi nhưng chỉ có 2 cỡ. Dây quanh sân ngắn, dây chéo dài.','Six strings but just two lengths. Short sides and long diagonals.'),t('Gom những sợi dài bằng nhau vào chung một nhóm.','Group strings of equal length together.'));
  };

  games['le-thi-thanh-nhan']=(n,t)=>{
    const cols=n<2?4:3,rows=12/cols;
    const art=box(0,0,360,204,cream)+move(118,102,`<g class="${n===2?'vp-turn':''}">`+box(-cols*21,-rows*21,cols*42,rows*42,ink,12)+
      times(n?12:0,i=>move((i%cols-(cols-1)/2)*42,(Math.floor(i/cols)-(rows-1)/2)*42,(n===1?pop:x=>x)(dot(0,0,16,[gold,'#94e3c4','#f5ac94'][cols===4?Math.floor(i/cols):2-i%3])+dot(-5,0,3,ink)+dot(5,0,3,ink),i)))+'</g>')+
      text(277,85,rows+' × '+cols,21)+text(277,123,n===3?'= 12':'= ?',22,teal);
    return quiz(art,n,t,[[t('Xếp ba hàng, mỗi hàng bốn cúc.','Make three rows of four buttons.'),t('Xếp lên khay','Fill tray')],[t('3 × 4 = 12. Xoay khay xem chuyện gì xảy ra.','3 × 4 = 12. Watch as the tray turns.'),t('Xoay khay','Turn tray')],[t('Đã thành 4 hàng, mỗi hàng 3 cúc. Tổng số cúc là bao nhiêu?','Now four rows of three. How many buttons?')]],['7','12','16'],1,t('3 × 4 = 4 × 3 = 12. Không thêm hay bớt cúc nào khi xoay.','3 × 4 = 4 × 3 = 12. Turning adds or removes no buttons.'),t('Đếm thêm ba mỗi hàng, bắt đầu từ 3, 6…','Count by threes, starting 3, 6…'));
  };

  function sandStep(h){
    const i=h.findIndex((x,j)=>j+1<h.length && x-h[j+1]>=2);
    if(i<0)return h;
    return h.map((x,j)=>x-(j===i?1:0)+(j===i+1?1:0));
  }
  games['phan-thi-ha-duong']=(n,t)=>{
    const k=Math.min(n,4);
    let h=[6,0,0,0],prev=h;
    for(let j=0;j<k;j++){prev=h;h=sandStep(h);}
    const art=box(0,0,360,204,'#e2f4fb')+line(18,154,342,154,ink,4)+h.map((v,i)=>move(62+i*78,0,
      times(v,j=>{const grain=box(-30,130-j*24,60,22,j%2?'#db9228':gold,10);
        return j===v-1&&prev[i]<v?pop(grain):grain;})+text(0,185,v,20))).join('');
    const note=t('Chiều cao từng cột là ','Heights are ')+h.join(', ')+'. ';
    return frame(art,note+(k<4?t('So từng cặp từ trái qua. Cột nào cho đi một hạt?','Compare from the left. Which column passes a grain?'):n===4?t('Còn cặp nào chênh từ 2 hạt trở lên không?','Does any pair still differ by 2 or more?'):n===5?t('Dừng rồi! Mỗi cặp chênh đúng 1. Tổng vẫn là 6 hạt.','Stable! Every gap is 1. There are still six grains.'):t('Hãy lấy 3 trừ 2, 2 trừ 1 rồi 1 trừ 0.','Subtract 2 from 3, 1 from 2 and 0 from 1.')),
      k<4?[[t('Chuyển một hạt','Move a grain'),n+1]]:[[t('Còn','Yes'),6],[t('Dừng lại','Stop'),5]],n===5);
  };
  function draw(id,n,lang){return games[id](n,(vi,en)=>lang==='vi'?vi:en);}
  if(typeof module!=='undefined'&&module.exports){module.exports={draw,route,sandStep};return;}
  const panel=document.querySelector('[data-portrait]');
  if(!panel)return;
  const controls=panel.querySelector('.ht-buttons'),note=panel.querySelector('.ht-note');
  const lang=document.documentElement.lang.startsWith('vi')?'vi':'en';
  function update(n,focus){
    const state=draw(panel.dataset.portrait,n,lang);
    const stage=panel.querySelector('.ht-scene');
    const oldSun=stage.querySelector('[data-sun] circle')?.getAttribute('cx');
    stage.innerHTML=state.art;
    const sun=stage.querySelector('[data-sun] circle');
    if(sun && oldSun && sun.getAttribute('cx')!==oldSun && sun.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      const rising=oldSun==='19';
      sun.animate({transform:[rising?'translate(-93px,64px)':'translate(93px,-64px)','translate(0,0)']},{duration:650,easing:'ease-in-out'});
      for(const shadow of stage.querySelectorAll('[data-shadow]')){
        shadow.animate({transform:[rising?'scaleX(2)':'scaleX(.5)','scaleX(1)']},{duration:650,easing:'ease-in-out'});
      }
    }
    note.textContent=(state.done?'★ ':'')+state.note;
    note.classList.toggle('ht-won',state.done);
    const actions=state.actions.concat([[lang==='vi'?'Làm lại':'Reset',0]]);
    controls.replaceChildren(...actions.map(([label,to],index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=label;
      button.onclick=()=>update(to,index);
      return button;
    }));
    if(focus!=null)(controls.children[focus]||controls.firstChild).focus({preventScroll:true});
  }
  update(0);
  panel.classList.add('vp-live');
})();
