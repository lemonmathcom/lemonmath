// Standalone stories use the same scene for the first printed and playable frame.
(function(){
  'use strict';
  const navy='#153951', teal='#057467', red='#af402d', sun='#ffcc56', sky='#dff4ff', mint='#ade7cf', ivory='#fff3d5';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const rect=(x,y,w,h,c,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const txt=(x,y,s,size=17,c=navy)=>`<text x="${x}" y="${y}" text-anchor="middle" font-weight="700" fill="${c}" font-size="${size}">${s}</text>`;
  const path=(d,c='none',s='none',w=3)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line=(x,y,a,b,c=navy,w=3)=>path(`M${x} ${y}L${a} ${b}`,'none',c,w);
  const at=(x,y,g,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${g}</g>`;
  const pop=(g,i=0)=>`<g class="vp-pop" style="animation-delay:${i*55}ms">${g}</g>`;
  const trace=g=>`<g class="wp-trace">${g}</g>`;
  const bg=c=>rect(0,0,360,210,c);
  const coin=(x,y)=>dot(x,y,11,'#c78818')+dot(x,y-1,9,sun)+txt(x,y+3,'1',12);
  const games={};
  function state(art,note,actions,done=false){
    return {art:`<svg viewBox="0 0 360 210" aria-hidden="true">${art}</svg>`,note,actions,done};
  }
  // The child can revisit a wrong answer. The two terminal states follow the question.
  function story(id,steps,draw){
    games[id]=(n,t)=>{
      const k=Math.min(n,steps),won=n===steps+1;
      const [art,notes,buttons,choices,correct,yes,no]=draw(k,t,won);
      const actions=k<steps?[[buttons[k],k+1]]:choices.map((s,i)=>[s,steps+(i===correct?1:2)]);
      return state(art,won?yes:n>steps?no:notes[k],actions,won);
    };
  }

  story('euclid',3,(k,t,won)=>{
    const tiles=[[0,0,18,teal],[18,0,12,red],[18,12,6,navy],[24,12,6,navy]];
    const art=bg(ivory)+txt(180,21,'30')+txt(33,106,'18')+rect(60,29,240,144,'#e2c78f')+
      (won?repeat(15,i=>pop(rect(61+i%5*48,30+Math.floor(i/5)*48,46,46,i%2?navy:teal)+txt(84+i%5*48,59+Math.floor(i/5)*48,6,16,'white'),i%5)):
      tiles.map(([x,y,d,c],i)=>i<k||k===3?pop(rect(61+x*8,30+y*8,d*8-2,d*8-2,c)+txt(60+x*8+4*d,35+y*8+4*d,d,16,'white'),i):'').join(''))+
      txt(180,197,won?'5 × 3 = 15':['30 × 18','30 − 18 = 12','18 − 12 = 6','12 = 6 + 6'][k]);
    return [art,[t('Phòng 30 × 18. Tấm lớn nhất có cạnh 18.','The biggest square fitting 30 × 18 has side 18.'),t('Còn một dải 12 × 18. Cắt tiếp cạnh 12.','A 12 × 18 strip remains. Take a square of side 12.'),t('Còn 12 × 6. Hai hình vuông nào vừa khít?','12 × 6 left. Which two squares will fit?'),t('Cạnh nào chia vừa cả 30 và 18 và lớn nhất có thể?','Which is the largest side dividing both 30 and 18?')],
      [t('Đặt tấm 18','Place 18'),t('Đặt tấm 12','Place 12'),t('Chia phần cuối','Split the rest')],['3','6','12'],1,
      t('Cạnh 6! Mọi số đo chung cũng phải đo vừa phần dư cuối là 6. Cần 15 tấm giống nhau.','Side 6! Every common measure must also divide the final remainder 6. You need 15 rugs.'),
      t('3 còn nhỏ. Cạnh 12 không chia vừa 18. Thử số đo của ô cuối.','3 is small and 12 cannot divide 18. Try the last square’s side.')];
  });

  games.archimedes=(n,t)=>{
    const d=n+1, tilt=(d-3)*4;
    const weight=(x,count)=>at(x,0,repeat(count,i=>rect(-14,-26-i*24,28,23,x<0?red:teal)+txt(0,-9-i*24,1,14,'white')));
    const art=bg(sky)+path('M146 181L180 111L214 181Z',navy)+
      '<g data-beam="'+tilt+'">'+at(180,112,rect(-165,-3,330,11,'#995121')+repeat(11,i=>dot((i-5)*30,3,2,ivory))+weight(-60,3)+'<g data-weight="'+d+'">'+weight(d*30,2)+'</g>',tilt)+'</g>'+dot(180,112,7,sun)+
      txt(77,194,'3 × 2 = 6',18,red)+txt(278,194,'2 × '+d+' = '+d*2,18,teal);
    const actions=[];
    if(d<5)actions.push([t('Xa hơn →','Farther →'),n+1]);
    if(d>1)actions.push([t('← Gần hơn','← Closer'),n-1]);
    return state(art,t('Bên phải cách tâm '+d+' vạch. ','Right side is '+d+' marks out. ')+
      (d===3?t('Cân rồi! 3 × 2 = 2 × 3. Bên nhẹ hơn ngồi xa hơn.','Balanced! 3 × 2 = 2 × 3. The lighter side sits farther out.'):
      d<3?t('Bên trái đang thấp. Thử đưa hai quả ra xa.','Left side low. Move the two weights farther out.'):t('Bên phải thấp rồi. Dịch về gần tâm.','Right side low. Move closer to the pivot.')),actions,d===3);
  };

  story('liu-hui',3,(k,t)=>{
    const n=6*(2**k),points=repeat(n,i=>(i?'L':'M')+(110+88*Math.cos(2*Math.PI*i/n))+' '+(105+88*Math.sin(2*Math.PI*i/n)));
    const art=bg(navy)+dot(110,105,88,sun)+pop(path(points+'Z',teal,'white',1.2))+dot(110,105,3,'white')+
      txt(279,91,n,37,sun)+txt(279,119,t('cạnh','sides'),17,'white')+txt(279,156,t('Khe vàng ↓','Gold gaps ↓'),14,mint);
    return [art,[6,12,24,48].map(x=>x===48?t('Khe rất nhỏ rồi. Lần gấp đôi tiếp theo được bao nhiêu cạnh?','Tiny gaps now. How many sides after one more doubling?'):t('Có '+x+' cạnh. Thử tăng gấp đôi và nhìn viền vàng.','There are '+x+' sides. Double and watch the gold rim.')),
      Array(3).fill(t('Gấp đôi','Double')),['50','72','96'],2,t('48 + 48 = 96. Khe nhỏ dần nhưng mỗi cạnh vẫn là một đoạn thẳng.','48 + 48 = 96. The gaps shrink but the sides stay straight.'),t('Gấp đôi là cộng 48 với chính nó nhé.','Add another 48 to 48.')];
  });

  story('brahmagupta',2,(k,t)=>{
    const paid=[0,5,7][k],cash=12-paid;
    const art=bg(ivory)+txt(55,46,t('Nợ','Owed'))+txt(55,127,t('Xu','Coins'))+
      repeat(7,i=>rect(100+i*33,26,28,40,i<paid?'#d9d5bd':red)+txt(114+i*33,51,i<paid?'✓':'−1',15,i<paid?teal:'white'))+
      repeat(cash,i=>pop(coin(114+i%7*33,111+Math.floor(i/7)*29),i%7))+txt(180,188,'12 − '+paid+' = '+cash,21);
    return [art,[t('Có 12 xu và 7 giấy nợ. Trả trước 5 xu.','12 coins and 7 debt slips. Pay 5 first.'),t('Còn 7 xu và nợ 2. Trả nốt nhé.','7 coins left and 2 owed. Clear the debt.'),t('Hết nợ, còn 5 xu. Mua được món giá 6 xu chưa?','Debt cleared, 5 left. Enough for a toy costing 6?')],
      [t('Trả 5 xu','Pay 5'),t('Trả 2 xu','Pay 2')],t(['Đủ rồi','Thiếu 1 xu'],['Enough','1 short']),1,t('Đúng! −7 + 12 = 5. Cần thêm 1 xu nữa mới đủ 6.','Yes! −7 + 12 = 5. One more coin makes 6.'),t('Đếm lại số xu sau khi trả nợ, rồi so với 6.','Compare the remaining coins with 6.')];
  });

  story('al-khwarizmi',2,(k,t,won)=>{
    const art=bg(sky)+path('M154 185L180 116L206 185Z',navy)+line(18,122,342,122,navy,6)+dot(180,122,7,sun)+
      repeat(3,i=>at(43+i*46,96,path('M-10 -24H10L6 -14Q32 21 0 22Q-32 21 -6 -14Z',teal)+line(-8,-14,8,-14,sun)+txt(0,10,won?'5':'?',19,'white')))+
      (k?'':repeat(4,i=>dot(55+i*22,54,8,red)))+
      repeat(k?15:19,i=>pop(dot(213+i%5*28,105-Math.floor(i/5)*25,9,k===2?[red,teal,navy][Math.floor(i/5)]:red),Math.floor(i/5)))+
      txt(87,164,won?'3 × 5':k?'3 × ?':'3 × ? + 4')+txt(267,164,k===0?'19':k===1?'15':'5 + 5 + 5');
    return [art,[t('Có 4 viên rời bên trái. Muốn bỏ chúng, bên phải cũng bỏ 4.','Four loose marbles on the left. Remove four from both sides.'),t('Còn 3 túi cân với 15 viên. Chia 15 thành ba hàng bằng nhau.','Three bags balance 15 marbles. Split 15 into three equal rows.'),t('Mỗi hàng ứng với một túi. Có bao nhiêu viên trong một túi?','One row per bag. How many in one bag?')],
      [t('Mỗi bên bớt 4','Remove 4 each'),t('Tách ba nhóm','Make 3 groups')],['4','5','15'],1,t('5 viên! Kiểm tra bằng cách đặt lại 4 viên rời. 3 × 5 + 4 = 19.','Five! Put the loose marbles back to check. 3 × 5 + 4 = 19.'),t('15 là cả ba túi. Đếm riêng một hàng.','15 fills all three bags. Count one row.')];
  });

  story('bhaskara',2,(k,t)=>{
    const a=[10,8,6][k];
    const art=bg(ivory)+repeat(91,i=>rect(31+i%13*23,27+Math.floor(i/13)*20,21,18,i%13<a?teal:red,3))+
      pop(line(30+a*23,15,30+a*23,168,navy,4))+txt(180,192,a+' × 7  +  '+(13-a)+' × 7',20);
    return [art,[t('10 cột và 3 cột. Có 70 + 21 viên.','10 and 3 columns give 70 + 21 bricks.'),t('8 cột và 5 cột. Có 56 + 35 viên.','8 and 5 columns give 56 + 35 bricks.'),t('Bây giờ là 42 + 49. Cả tường có bao nhiêu viên?','Now 42 + 49. How many bricks in all?')],
      [t('Tách 8 và 5','Split 8 and 5'),t('Tách 6 và 7','Split 6 and 7')],['81','91','98'],1,t('Cả ba cách đều cho 91. Chỉ màu thay đổi, số viên giữ nguyên.','All three give 91. Only the colours changed.'),t('Thử cách đầu. 70 cộng 21 được bao nhiêu?','Start with the first split. What is 70 plus 21?')];
  });

  story('fibonacci',4,(k,t)=>{
    const basket=path('M-32 0H32L22 32H-22Z','#a2562c')+repeat(3,i=>at(i*22-22,-11,dot(0,0,11,red)+path('M0 -8Q0 -20 10 -17L0 -8',teal)))+coin(-12,52)+coin(12,52);
    const art=bg(sky)+dot(312,28,17,sun)+rect(0,56,360,68,'#75c8de')+path('M20 46H99L83 65H32Z',navy)+path('M57 7V43H89Z','white')+
      rect(0,121,360,89,'#f4c68f')+repeat(k,i=>at(50+87*i,114,pop(basket,i)))+txt(180,198,k+' × 3 = '+3*k);
    return [art,[0,1,2,3,4].map(i=>i===4?t('Đủ 12 quả. Bốn giỏ giá 2 xu mỗi giỏ, tổng bao nhiêu?','12 apples! Four baskets at 2 coins each cost how much?'):t('Đã có '+i*3+' quả, giá '+i*2+' xu. Thêm một giỏ nhé.','So far '+i*3+' apples for '+i*2+' coins. Add a basket.')),
      Array(4).fill(t('Thêm giỏ','Add basket')),['6','8','12'],1,t('4 giỏ, 4 × 2 = 8 xu. Cứ thêm 3 quả thì trả thêm 2 xu.','4 baskets, 4 × 2 = 8 coins. Each extra 3 apples costs 2 more coins.'),t('Đếm số xu dưới từng giỏ thay vì số táo.','Count the coins below each basket.')];
  });

  story('yang-hui',2,(k,t,won)=>{
    const nums=[8,1,6,3,5,7,4,9,2];
    const art=bg(navy)+nums.map((a,i)=>at(49+i%3*62,44+Math.floor(i/3)*61,
      rect(-27,-27,54,54,won&&i%2===0?sun:Math.floor(i/3)===k-1?mint:ivory,9)+txt(0,8,i===4&&!won?'?':a,24))).join('')+
      txt(272,59,'8 + 1 + 6',18,'white')+txt(272,87,k?'= 15':'= ?',20,sun)+txt(272,136,won?'8 + 5 + 2':'3 + ? + 7',18,'white')+txt(272,165,won?'6 + 5 + 4':'= ?',18,mint);
    return [art,[t('Cộng 8, 1 và 6 ở hàng đầu.','Add 8, 1 and 6 in the top row.'),t('Tổng là 15. Hãy nhìn hàng giữa.','The total is 15. Look at the middle row.'),t('3 + ? + 7 = 15. Chọn ô ở giữa.','3 + ? + 7 = 15. Fill the centre.')],
      [t('Cộng hàng đầu','Add top row'),t('Soi hàng giữa','Check middle')],['4','5','6'],1,t('Đúng 5! Hai đường chéo đều cho 15, vì 8 + 5 + 2 = 6 + 5 + 4 = 15.','Five! Both diagonals agree. 8 + 5 + 2 = 6 + 5 + 4 = 15.'),t('3 và 7 đã là 10. Còn thiếu bao nhiêu để tới 15?','3 and 7 give 10. How much more makes 15?')];
  });

  story('pascal',5,(k,t)=>{
    const v=18+k;
    const wheel=(x,d,animate)=>at(x,92,dot(0,0,65,'#865228')+dot(0,0,59,ivory)+
      repeat(10,i=>txt(44*Math.sin(i*Math.PI/5),5-44*Math.cos(i*Math.PI/5),(i+d)%10,15,i===0?red:navy))+
      (animate?pop(txt(0,10,d,31,teal)):txt(0,10,d,31,teal))+path('M-9 -70H9L0 -55Z',sun));
    const art=bg(navy)+wheel(98,Math.floor(v/10),v===20)+wheel(262,v%10,true)+txt(98,185,t('Chục','Tens'),17,ivory)+txt(262,185,t('Đơn vị','Ones'),17,ivory);
    return [art,Array.from({length:6},(_,i)=>i===5?t('Đã tới 23. Khi nào bánh chục nhích lên?','At 23 now. When did the tens wheel move?'):i===2?t('19 sang 20! Đơn vị về 0, hàng chục nhích lên 2.','19 to 20! Ones reset to 0 and tens advance to 2.'):t('Máy chỉ '+(18+i)+'. Đã thêm '+i+' trong 5 đơn vị.','The machine shows '+(18+i)+'. Added '+i+' of 5.')),
      Array(5).fill('+ 1'),['18 → 19','19 → 20','22 → 23'],1,t('Mười đơn vị đổi lấy một chục khi 9 thêm 1. Vậy 18 + 5 = 23.','Nine plus one trades ten ones for a ten. So 18 + 5 = 23.'),t('Tìm lúc chữ số bên phải đổi từ 9 về 0.','Look for the ones digit changing from 9 to 0.')];
  });

  story('newton',3,(k,t)=>{
    const screen=123+72*Math.max(k,1);
    const art=bg(navy)+path('M30 172L100 16L176 172Z','#c3edf6','white')+path('M8 56H82L123 64','none','white',5)+
      (k?['#fa5252','#ff9e43','#ffdc54','#47dba7','#78adff','#c891fa'].map((c,i)=>line(123,64,screen,64+(6+i*4.8)*k,c,4)).join('')+rect(screen,36,6,127,'white')+
      repeat(k+1,i=>line(screen-5,64+6*k+24*i,screen+8,64+6*k+24*i,'white',2)):'')+
      repeat(3,i=>txt(195+i*72,181,(i+1)+'×',16,k===i+1?sun:'white'));
    return [art,[t('Bắt đầu với chùm sáng trắng.','Start with white light.'),t('Vạch 1, dải màu rộng 1 ô.','Marker 1, one square wide.'),t('Vạch 2, rộng 2 ô. Thử xa thêm.','Marker 2, two squares wide. Go farther.'),t('Đã tới vạch 3. Hai tia ngoài cách nhau bao nhiêu ô?','Marker 3. How many squares between the outer rays?')],
      [t('Bật tia sáng','Light on'),t('Ra xa 2×','Move to 2×'),t('Ra xa 3×','Move to 3×')],['2','3','6'],1,t('3 ô. Trong hình, khoảng cách tăng gấp ba thì bề rộng cũng tăng gấp ba.','Three squares. Triple the distance and the width triples in this diagram.'),t('Đếm khoảng trống giữa bốn vạch nhỏ trên màn.','Count the gaps between the four ticks on the screen.')];
  });

  // Each edge has a distinct number, including parallel bridges.
  const bridges=[[0,1,-24],[0,1,24],[0,2,-24],[0,2,24],[0,3,0],[1,3,0],[2,3,0]];
  const lands=[[87,105],[135,25],[135,185],[300,105]];
  const degree=i=>bridges.filter(([a,b])=>a===i||b===i).length;
  games.euler=(n,t)=>{
    const count=n>=512,mask=count?0:n>>2,where=n%4,actions=[];
    const art=bg('#b7e4f6')+bridges.map(([a,b,bend],i)=>{
      const [x,y]=lands[a],[u,v]=lands[b],mid=(x+u)/2+bend,h=(y+v)/2;
      const used=mask&(1<<i),available=!count&&!used&&(a===where||b===where);
      if(available)actions.push([(i+1)+' → '+'ABCD'[a===where?b:a],((mask|(1<<i))<<2)+(a===where?b:a)]);
      return path(`M${x} ${y}Q${mid+bend} ${h} ${u} ${v}`,'none',used?'#86adbc':available?red:navy,used?3:6)+
        dot(mid,h,12,used?'#dceaf1':ivory)+txt(mid,h+5,i+1,14);
    }).join('')+lands.map(([x,y],i)=>dot(x,y,24,!count&&where===i?sun:teal)+txt(x,y+5,'ABCD'[i]+(count?'·'+degree(i):''),16,!count&&where===i?navy:'white')).join('');
    if(!count){
      const note=t('Đang ở ','At ')+'ABCD'[where]+'. '+(actions.length?t('Chọn số cầu và nơi đến. Mỗi cầu chỉ đi một lần.','Choose a bridge and destination. Use each bridge once.'):t('Hết đường! Thử đếm số đầu cầu ở mỗi vùng.','Stuck! Count the bridge ends in each area.'));
      actions.push([t('Đếm đầu cầu','Count ends'),512]);
      return state(art,note,actions);
    }
    return state(art,n===513?t('Không thể! Cả 4 nơi đều có số đầu cầu lẻ. Một chuyến đi chỉ có thể để lẻ ở nhiều nhất 2 nơi, đầu và cuối.','Impossible! All four counts are odd. Only the start and finish can have an unmatched bridge end.'):
      n===514?t('Cả bốn vùng đều cần làm điểm đầu hoặc cuối, nhưng chỉ có hai chỗ ấy. Thử lại nhé.','All four places would need to be endpoints, but there are only two. Try again.'):
      t('A có 5 đầu cầu. B, C, D mỗi nơi có 3. Có thể đi hết mỗi cầu đúng một lần không?','A has 5 ends and B, C, D have 3 each. Can you use every bridge exactly once?'),[[t('Có','Yes'),514],[t('Không','No'),513]],n===513);
  };

  story('gauss',5,(k,t)=>{
    const art=bg(ivory)+repeat(5,i=>{
      const x=27+34*i,y=333-34*i;
      return (i<k?pop(path(`M${x} 125Q180 ${21*i-75} ${y} 125`,'none',[teal,red,navy,'#8857b0','#aa6200'][i],4),i):'')+
        [x,y].map((p,j)=>dot(p,125,15,i<k?teal:navy)+txt(p,130,j?10-i:1+i,15,'white')).join('');
    })+txt(180,181,k?k+' × 11':'1 + 2 + … + 10',22);
    return [art,Array.from({length:6},(_,i)=>i===5?t('Có 5 cặp, mỗi cặp là 11. Tổng bằng bao nhiêu?','Five pairs of 11. What is the sum?'):t('Đã ghép '+i+' đôi. Nối '+(i+1)+' với '+(10-i)+'.',i+' pairs made. Join '+(i+1)+' and '+(10-i)+'.')),
      Array(5).fill(t('Nối một đôi','Pair cards')),['50','55','110'],1,t('5 × 11 = 55. Mỗi số chỉ được dùng đúng một lần.','5 × 11 = 55. Every number is used once.'),t('Mười thẻ chỉ tạo thành 5 đôi. Mỗi đôi có tổng 11.','Ten cards make five pairs, each worth 11.')];
  });

  story('ada-lovelace',4,(k,t)=>{
    const art=bg(ivory)+rect(90,16,180,52,navy)+repeat(3,i=>rect(104+i*53,25,44,34,i===2?sun:mint)+dot(126+i*53,42,5,navy))+
      rect(16,92,328,86,'#dfa571')+repeat(12,i=>rect(25+26*i,99,24,72,ivory))+
      repeat(k*3,i=>pop(rect(25+26*i,99,24,72,i%3===2?sun:teal)+txt(37+26*i,142,i%3===2?'◆':'•',16,i%3===2?navy:'white'),i%3))+
      txt(180,199,k+' × 3 = '+3*k);
    return [art,[0,1,2,3,4].map(i=>i<4?t('Đã dệt '+i+' mẫu. Mỗi mẫu có 2 ô xanh và 1 ô vàng.','Repeats woven: '+i+'. Each has two green and one gold.'):t('Có 12 ô. Bao nhiêu ô vàng hình thoi?','12 squares. How many gold squares marked with a diamond?')),
      Array(4).fill(t('Dệt một mẫu','Weave pattern')),['3','4','8'],1,t('4 mẫu cho 4 ô vàng và 8 ô xanh. Chỉ một thẻ lệnh dùng lại bốn lần!','4 repeats make 4 gold and 8 green squares. One instruction card used four times!'),t('Mỗi lần lặp có đúng một ô vàng.','Each repeat has one gold square.')];
  });

  story('emmy-noether',3,(k,t)=>{
    const art=bg(ivory)+repeat(16,i=>i===0||i===15?'':rect(12+i%4*46,14+Math.floor(i/4)*46,44,44,(i+Math.floor(i/4))%2?mint:navy))+
      [[58,14,90,44],[12,60,44,90],[58,106,90,44]].slice(0,k).map(([x,y,w,h],i)=>pop(rect(x+3,y+3,w-6,h-6,'#c87531',10)+dot(x+22,y+22,8,navy)+dot(x+w-22,y+h-22,8,mint),i)).join('')+
      rect(225,57,32,32,navy)+txt(302,80,(6-k)+'',22)+rect(225,116,32,32,mint)+txt(302,139,(8-k)+'',22);
    return [art,[0,1,2,3].map(i=>t('Ô trống còn '+(6-i)+' đậm, '+(8-i)+' nhạt. ',(6-i)+' dark and '+(8-i)+' light squares free. ')+(i<3?t('Đặt một quân và đếm lại.','Place one and recount.'):t('Có thể lát kín không?','Can the board be covered?'))),
      Array(3).fill(t('Đặt một quân','Place domino')),t(['Có','Không'],['Yes','No']),1,t('Luôn thừa 2 ô nhạt so với ô đậm. Quân nào cũng che một ô mỗi màu, nên không cách xếp nào phủ kín.','Light squares always outnumber dark ones by two. Every domino covers one of each, so no arrangement can work.'),t('Bảy quân cần 7 ô mỗi màu. Ban đầu chỉ có 6 ô đậm.','Seven dominoes need seven of each colour. We started with just six dark squares.')];
  });

  story('katherine-johnson',4,(k,t)=>{
    const art=bg(navy)+repeat(11,i=>line(29+22*i,35,29+22*i,167,'#42647a',1)+txt(29+22*i,185,i,12,'white'))+
      repeat(7,i=>line(29,167-22*i,249,167-22*i,'#42647a',1)+txt(14,171-22*i,i,12,'white'))+
      line(29,167,29+44*k,167-22*k,mint,3)+txt(205,63,'×',23,sun)+
      '<g data-flight="'+k+'">'+at(29+44*k,167-22*k,path('M-13 -9L16 0L-13 9L-7 0Z',ivory)+dot(2,0,4,red),-26.565)+'</g>'+
      txt(302,60,t('Máy báo','Claim'),14,mint)+txt(302,81,'(8, 5)',19,sun)+txt(302,129,k+t(' phút',' min'),14,mint)+txt(302,152,'('+2*k+', '+k+')',19,'white');
    return [art,[0,1,2,3,4].map(i=>t('Phút '+i+', vị trí ','Minute '+i+', position ')+'('+2*i+', '+i+'). '+(i===4?t('Máy đã sai số nào?','Which value was wrong?'):t('Tăng ngang 2, tăng dọc 1.','Two right, one up.'))),
      Array(4).fill(t('Bay 1 phút','Fly 1 minute')),t(['Số 8','Số 5'],['The 8','The 5']),1,t('Sau 4 phút, tàu ở (8, 4). Số 5 cao hơn thực tế một ô.','After four minutes the ship is at (8, 4). The 5 is one square too high.'),t('4 × 2 = 8 nên số ngang đúng. Hãy kiểm tra độ cao.','4 × 2 = 8, so the horizontal value is correct. Check the height.')];
  });

  story('maryam-mirzakhani',3,(k,t)=>{
    const art=bg(ivory)+rect(33,103,144,96,teal,0)+(k>=2?rect(33,7,144,96,'#8dd4c6',0):'')+
      repeat(7,i=>line(33+i*24,k>=2?7:103,33+i*24,199,'#d5f4e5',1))+
      repeat(k>=2?9:5,i=>line(33,199-24*i,177,199-24*i,'#d5f4e5',1))+
      line(30,103,185,103,navy,3)+
      (k?line(33,199,129,103,sun,4):'')+(k>=2?trace(line(129,103,177,55,red,4)):'')+
      (k===3?trace(line(129,103,177,151,sun,4)):'')+
      '<g data-ball="'+k+'">'+dot([33,129,177,177][k],[199,103,55,151][k],7,k===2?red:'white')+'</g>'+
      txt(270,76,t('Bàn 6 × 4','Table 6 × 4'),18)+txt(270,117,t(['Bắt đầu','Chạm thành','Soi gương','Gập lại'],['Start','Hit rail','Mirror','Fold back'])[k],16,teal)+
      repeat(5,i=>txt(193,203-i*24,i,12));
    return [art,[t('Bắt đầu ở độ cao 0. Đi lên theo đường chéo.','Start at height zero. Move diagonally up.'),t('Bước 4, bi chạm thành trên. Thêm một bàn trong gương.','Step 4 hits the top rail. Add a mirror table.'),t('Đi thẳng thêm 2 ô trong gương rồi gập hình xuống.','Continue two squares straight in the mirror. Fold down.'),t('Từ độ cao 4, bi đi xuống 2 ô. Bi đến cạnh phải ở độ cao bao nhiêu ô?','From height 4 the ball drops 2 squares. What is its height on the right?')],
      [t('Lăn tới thành','Roll to rail'),t('Mở gương','Unfold'),t('Gập xuống','Fold down')],['2','4','6'],0,t('4 − 2 = 2. Đường thẳng trong gương đã cho ta đúng đường nảy của bi.','4 − 2 = 2. The straight line in the mirror reveals the bounce.'),t('6 là độ cao trong gương. Khi gập lại, bi ở dưới thành 2 ô.','6 is the mirror height. Fold down to land two squares below the rail.')];
  });

  function draw(id,n,lang){
    return games[id](n,(vi,en)=>lang==='vi'?vi:en);
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={draw,bridges};return;}
  const panel=document.querySelector('[data-portrait]');
  if(!panel)return;
  const controls=panel.querySelector('.ht-buttons'),note=panel.querySelector('.ht-note');
  const lang=document.documentElement.lang.startsWith('vi')?'vi':'en';
  let previous=0;
  function show(n,focus){
    const result=draw(panel.dataset.portrait,n,lang);
    panel.querySelector('.ht-scene').innerHTML=result.art;
    if(focus!=null && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      const animate=(selector,from)=>{
        const g=panel.querySelector(selector);
        if(g?.animate)g.animate({transform:[from,'none']},{duration:550,easing:'ease-in-out'});
      };
      const delta=previous-n;
      animate('[data-beam]','rotate('+delta*4+'deg)');
      animate('[data-weight]','translateX('+delta*30+'px)');
      if(n>0 && delta===-1){
        if(n<=4)animate('[data-flight="'+n+'"]','translate(-44px,22px)');
        if(n<=3)animate('[data-ball="'+n+'"]',['','translate(-96px,96px)','translate(-48px,48px)','translateY(-96px)'][n]);
      }
    }
    previous=n;
    note.textContent=(result.done?'★ ':'')+result.note;
    note.classList.toggle('ht-won',result.done);
    controls.replaceChildren(...result.actions.concat([[lang==='vi'?'Làm lại':'Reset',0]]).map(([s,to],i)=>{
      const b=document.createElement('button');
      b.type='button';
      b.textContent=s;
      b.onclick=()=>show(to,i);
      return b;
    }));
    if(focus!=null)(controls.children[focus]||controls.firstChild).focus({preventScroll:true});
  }
  show(0);
  panel.classList.add('vp-live');
})();
