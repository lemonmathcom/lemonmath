// Small, independent scenes. The same pure functions draw paper and interactive versions.
(function () {
  'use strict';
  const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
  const ink='#143c47', teal='#08796d', gold='#ffbc44', coral='#c14434', sky='#def5fc', mint='#b0ebce';
  const rect=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c,s='none',w=2)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line=(x,y,a,b,c=ink,w=2)=>path(`M${x} ${y}L${a} ${b}`,'none',c,w);
  const label=(x,y,s,size=16,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="700" text-anchor="middle">${s}</text>`;
  const group=(x,y,art,id='',angle=0)=>`<g ${id?'data-move="'+id+'"':''} transform="translate(${x} ${y}) rotate(${angle})">${art}</g>`;
  const hills=dot(310,32,19,gold)+path('M0 90 Q60 15 153 87 T360 47 V196 H0Z','#8fdac1')+
    path('M0 85 Q85 150 204 88 T360 112 V196 H0Z','#57b59e');
  const scenes={};
  function scene(key, vi, en, draw){scenes[key]={vi,en,draw};}
  // Each action is [caption, next state, disabled, selected].
  function frame(art, note, actions, done=false){return {art,note,actions,done};}

  scene('voi',
    ['Một con voi lên thuyền','Theo giai thoại về Lương Thế Vinh, ta có thể cân voi bằng thuyền. Hãy đánh dấu chỗ nước chạm mạn, đưa voi lên bờ rồi xếp đá cho nước chạm lại vạch đỏ. Các khối lượng đều do ta đặt ra.',
     'Vẽ một vạch trên thuyền. Thay voi bằng những khối đá 100 kg và 250 kg. Có bao nhiêu cách ghép đủ 1 200 kg?'],
    ['An elephant steps aboard','A tale about Lương Thế Vinh describes weighing an elephant with a boat. Mark where the water touches the hull, take the elephant ashore, then add stones to reach the red mark. The weights are made up.',
     'Sketch a boat and its waterline. How many ways can you make 1,200 kg with 100 kg and 250 kg stones?'],
    (n,t)=>{
      // Hundreds and two-hundred-fifties are encoded separately so either can be removed.
      const elephant=n===0, a=elephant?0:(n-1)%20, b=elephant?0:Math.floor((n-1)/20);
      const mass=elephant?1200:100*a+250*b, y=84+mass/30;
      const jumbo=path('M-57 -15q-18 2 -23 19','none',ink,3)+rect(-61,-48,95,53,'#6b84aa',25)+
        rect(-50,-19,18,31,'#536d95')+rect(2,-16,18,28,'#536d95')+dot(34,-32,30,'#7c94b8')+
        dot(13,-35,20,'#485f8a')+dot(13,-35,14,'#ebac9b')+dot(48,-39,3,ink)+
        path('M56 -27 Q56 13 78 -2','none','#7c94b8',12)+path('M44 -21 Q47 -7 60 -12 Q50 -14 50 -24Z','white');
      const cargo=repeat(a+b,i=>group((i%6-2.5)*33, -Math.floor(i/6)*21,
        rect(-15,-10,30,20,i<a?'#fee08e':'#415976',6)+label(0,4,i<a?100:250,12,i<a?ink:'white')));
      const boat=group(180,y,(elephant?jumbo:cargo)+path('M-138 10 H138 L107 60 H-107Z','#925337',ink)+
        rect(-143,7,286,8,'#ffd084')+line(65,26,127,26,'white',8)+line(65,26,127,26,'#e0262d',4),'boat');
      const art=hills+rect(0,150,360,46,'#42b2d9',0)+boat+`<g opacity=".58">${rect(0,150,360,46,'#2d99cc',0)}</g>`+
        line(0,150,360,150,'#f7ffff',2)+group(180,y,line(65,26,127,26,'#d7271a',5),'mark')+repeat(5,i=>path(`M${i*79} 173q10 -6 20 0t20 0`,'none','#d3f6fc'))+
        rect(8,7,138,29,'white',14)+label(77,27,elephant?t('Vạch của voi','Elephant mark'):mass+' kg');
      if(elephant)return frame(art,t('Nước vừa chạm vạch đỏ. Khi voi rời thuyền, vạch sẽ đi lên hay đi xuống?', 'Water touches the red mark. Will the mark rise or fall when the elephant steps off?'),[[t('Đưa voi lên bờ','Take elephant ashore'),1]]);
      const count=a+b;
      const load=t(a+' khối 100 kg và '+b+' khối 250 kg, tổng '+mass+' kg. ',a+' × 100 kg and '+b+' × 250 kg, total '+mass+' kg. ');
      const note=mass===1200?t(`Khớp rồi! ${a} × 100 + ${b} × 250 = 1 200 kg. Cùng thuyền, cùng nước, các thứ khác giữ nguyên, chìm sâu như nhau nghĩa là chở nặng như nhau. `,`A match! ${a} × 100 + ${b} × 250 = 1,200 kg. With the same boat and water, and everything else unchanged, the same depth means the same load. `)+
        (count===6?t('Sáu khối là ít nhất. Năm khối 250 kg thì thừa, thay một khối bằng 100 kg lại thiếu.','Six is the minimum. Five large stones overshoot, but swapping one for a small one falls short.'):t('Em có thể dùng ít đá hơn không?','Can you use fewer stones?')):
        mass<1200?t('Vạch đỏ còn ở trên mặt nước. Thêm đá nhé.','The mark is above water. Add weight to lower the boat.'):t('Vạch ngập rồi! Hãy bớt đá.','The mark is underwater! Remove some stones.');
      return frame(art,mass===1200?note:load+note,[['+100 kg',n+1,mass+100>1500],['+250 kg',n+20,mass+250>1500],['−100 kg',n-1,!a],['−250 kg',n-20,!b]],mass===1200);
    });

  scene('ruong',
    ['Ghép đôi thửa ruộng','Sách toán cổ Việt Nam có những bài đo ruộng. Thử một đề mới với thửa ruộng hình thang vuông. Hai bờ song song dài 4 m và 8 m, cách nhau 3 m.','Cắt hai hình thang giống hình vẽ. Xoay một hình nửa vòng rồi ghép cạnh xiên. Một thửa rộng bao nhiêu?'],
    ['Double the rice field','Old Vietnamese maths books include land problems. Here is a new one. The parallel edges of this field measure 4 m and 8 m and are 3 m apart.','Cut two copies of this shape. Turn one halfway round and match the sloping sides. What is the area of one field?'],
    (n,t)=>{
      const tile=path('M0 0H88L176 66H0Z',teal,'white')+repeat(3,j=>repeat(4+j,i=>path(`M${12+i*22} ${12+j*22}l5 6 5 -9`,'none',mint,3)));
      const top=n===1?26:63;
      const art=dot(318,27,16,gold)+group(48,top,tile,'field')+label(92,top-9,'4 m')+label(136,top+86,'8 m')+label(24,top+39,'3 m')+
        (n?
        group(n>=2?312:162,n>=2?129:121,path('M0 0H88L176 66H0Z','#e3a237','white')+
          repeat(3,j=>repeat(4+j,i=>dot(13+i*22,12+j*22,3,'#fff0ac'))),'copy',n>=2?180:0):'')+
        (n>=2?label(225,54,'8 m')+label(268,151,'4 m')+label(180,180,'4 + 8 = 12 m'):'')+
        (n>=3?repeat(13,i=>line(48+i*22,63,48+i*22,129,'white',1))+repeat(4,i=>line(48,63+i*22,312,63+i*22,'white',1)):'');
      const note=[t('Hãy lấy thêm một thửa giống hệt.','Make a second field just like the first.'),t('Cạnh xiên còn lệch. Hãy xoay thửa vàng nửa vòng.','The slopes need to meet. Turn the gold field half a turn.'),t('Ghép được hình chữ nhật! Cạnh dài bằng tổng hai bờ. Mỗi ô sắp hiện ra rộng 1 m².','A rectangle! Its long side is the two edges together. Each grid square will cover 1 m².'),t('Có 12 × 3 = 36 ô cho hai thửa. Một thửa rộng bao nhiêu?','12 × 3 = 36 squares for two fields. How much for one?'),t('36 m² là cả hai thửa. Chia đều cho hai thửa giống nhau nhé.','36 m² covers both fields. Split it equally between them.'),t('Mỗi thửa rộng 36 ÷ 2 = 18 m². Nếu hai bờ đều dài 6 m thì diện tích có đổi không?','Each covers 36 ÷ 2 = 18 m². Would two 6 m edges change the area?')][n];
      return frame(art,note,n<3?[[[t('Sao thêm một thửa','Make a copy'),t('Xoay và ghép','Turn and join'),t('Kẻ ô','Draw grid')][n],n+1]]:[['18 m²',5],['36 m²',4]],n===5);
    });

  scene('tuy',
    ['Theo chân GS. Hoàng Tụy','Hoàng Tụy nghiên cứu cách tìm phương án tốt nhất trong tất cả các lựa chọn. Hãy lăn bóng xuống cả hai thung lũng rồi chọn đáy thấp nhất. Đây là trò chơi về ý tưởng tối ưu toàn cục. Phương pháp “lát cắt Tụy” phức tạp hơn nhiều.','Ghi độ cao 8, 4, 6, 9, 5, 2, 7. Khoanh những điểm thấp hơn cả hai bên. Điểm nào thấp nhất trong cả dãy?'],
    ['In Hoàng Tụy’s footsteps','Hoàng Tụy studied finding the best of all possible choices. Roll a ball into both valleys, then pick the lowest spot. This game illustrates global optimisation. His cutting plane method is much more advanced.','Write 8, 4, 6, 9, 5, 2, 7. Circle points lower than both neighbours. Which is lowest overall?'],
    (n,t)=>{
      const h=[8,4,6,9,5,2,7], x=i=>27+i*51, y=i=>174-h[i]*14;
      const pos=[0,1,6,5,1,1,5][n];
      const art=dot(285,31,19,gold)+path('M0 105 Q61 8 130 88 T360 94 V196H0Z','#a0e4d5')+
        path('M0 196V62L'+h.map((_,i)=>x(i)+' '+y(i)).join('L')+'H360V196Z',teal,ink,3)+
        repeat(7,i=>dot(x(i),y(i),4,'white')+label(x(i),y(i)+23,h[i],16,'white'))+
        group(x(pos),y(pos)-14,dot(0,0,11,coral)+dot(-3,-4,3,'#ffeab7'),'ball')+
        (n>=4?line(78,y(1),282,y(1),'#eda63e',2):'');
      const notes=[t('Thả từ bên trái. Bóng sẽ dừng ở đâu?','Release on the left. Where will it stop?'),t('Bóng kẹt ở 4 vì hai bên là 8 và 6. Thử bên kia đỉnh 9 nhé!','Stuck at 4 between 8 and 6. Try across peak 9!'),t('Từ độ cao 7, bóng sẽ lăn về đâu?','From height 7, where will it roll?'),t('Bóng dừng ở 2. Cùng so sánh hai đáy.','The ball stops at 2. Compare both valleys.'),t('Đường vàng ngang đáy 4. Chọn điểm thấp nhất trong cả 7 điểm.','The gold line marks height 4. Pick the lowest of all seven points.'),t('4 chỉ thấp nhất trong vùng lân cận. Nhìn xuống dưới đường vàng nhé.','4 is only a local minimum. Look below the gold line.'),t('2 thấp hơn cả sáu điểm khác! Đó là giá trị nhỏ nhất toàn cục. Nếu chỉ lăn từ bên trái, ta sẽ bỏ lỡ nó.','2 beats all six other heights! That is the global minimum. Starting only on the left would miss it.')];
      return frame(art,(n===4?t('Các độ cao lần lượt là 8, 4, 6, 9, 5, 2, 7. ','Heights are 8, 4, 6, 9, 5, 2, 7. '):'')+notes[n],n<4?[[[t('Lăn bên trái','Roll on left'),t('Qua đỉnh núi','Cross the peak'),t('Lăn bên phải','Roll on right'),t('So hai đáy','Compare')][n],n+1]]:[[t('Đáy 4','Height 4'),5],[t('Đáy 2','Height 2'),6]],n===6);
    });

  scene('imo',
    ['Việt Nam tại IMO 1974','Năm đầu dự Olympic Toán quốc tế, đội Việt Nam có 5 bạn. Hãy dựng từng cột điểm từ bảng kết quả thật rồi đếm số huy chương.','Vẽ năm cột cao 38, 31, 28, 27, 22. Ghi dưới mỗi cột lần lượt vàng, bạc, đồng, đồng, không huy chương. Đếm số huy chương.'],
    ['Vietnam at the 1974 IMO','Five students represented Vietnam on its first trip to the International Mathematical Olympiad. Build a chart from their actual results and count the medals.','Draw bars for 38, 31, 28, 27 and 22 points. Label them gold, silver, bronze, bronze and no medal. Count the medals.'],
    (n,t)=>{
      const scores=[38,31,28,27,22], names=t(['Vàng','Bạc','Đồng','Đồng','—'],['Gold','Silver','Bronze','Bronze','—']);
      const art=repeat(5,i=>line(30,158-i*32,350,158-i*32,'#adcdd2',1)+label(15,163-i*32,i*10,13))+
        repeat(5,i=>{
          const x=65+i*62, val=i<n?scores[i]:0;
          return rect(x-20,30,40,128,'#f8feff')+group(x,158-val*3.2,rect(-20,0,40,129,[gold,'#acbac9','#cf855c','#cf855c','#6bbaa9'][i],4),'bar'+i);
        })+rect(29,158,325,38,sky,0)+line(30,158,350,158)+repeat(5,i=>label(65+i*62,182,i<n?names[i]:'?',14)+
          (i<n?label(65+i*62,151-scores[i]*3.2,scores[i]):''));
      const note=n<5?t(`Bạn thứ ${n+1} đạt ${scores[n]} điểm. Cột này sẽ cao đến đâu?`,`Student ${n+1} scored ${scores[n]}. How high will the bar go?`):
        n===5?t('Vàng, bạc, đồng, đồng và một dấu gạch ngang (không có huy chương). Cả đội giành bao nhiêu huy chương?','Gold, silver, bronze, bronze and a dash for no medal. How many medals did the team win?'):
        n===6?t('5 là số người dự thi. Cột 22 điểm có dấu gạch ngang.','Five students took part. Look for the dash below 22 points.'):
        t('1 vàng + 1 bạc + 2 đồng = 4 huy chương! Cả 5 bạn cùng góp vào tổng 146 điểm. Em thử cộng xem.','1 gold + 1 silver + 2 bronze = 4 medals! All five contributed to 146 points. Try adding them.');
      return frame(art,note,n<5?[[t('Dựng cột ','Add bar ')+(n+1),n+1]]:[['4',7],['5',6]],n===7);
    });

  scene('dem',
    ['Đưa đàn dê về chuồng','Sáng có 13 con dê. Mỗi con về, em xóa một vạch. Hãy dừng khi còn hai vạch.','Vẽ 13 vạch, mỗi nhóm 5 vạch có một nét chéo. Xóa 11 vạch. Còn bao nhiêu con chưa về?'],
    ['Bring the goats home','There were 13 goats this morning. Erase a mark for each returning goat. Stop when two marks remain.','Draw 13 tallies in groups of five, counting each diagonal as one. Cross off 11. How many goats are still out?'],
    (n,t)=>{
      const goat=rect(-12,-6,22,12,'#fff5dc',6)+rect(5,-14,10,12,'#ffe5ac')+dot(12,-10,1.6,ink)+
        path('M-8 4v7 M5 4v7 M7 -13l-3 -6 M12 -13v-5 M-11 -4l-5 -4','none',ink);
      const art=hills+rect(200,59,151,125,'#b75b3d')+path('M187 63L272 15L359 63Z','#7b3a35')+rect(209,75,133,109,'#563b3a')+
        rect(5,9,187,40,'#fff3cf')+repeat(13-n,i=>{
          const x=16+Math.floor(i/5)*62;
          return i%5===4?line(x-4,40,x+40,17,coral,3):line(x+i%5*12,17,x+i%5*12,40,ink,3);
        })+repeat(13,i=>group(i<n?228+i%4*31:25+i%5*36,i<n?96+Math.floor(i/4)*25:80+Math.floor(i/5)*35,goat,'goat'+i));
      return frame(art,t(`Đã về ${n} con. `,`${n} home. `)+(n===11?t('13 − 11 = 2. Hai vạch nhắc ta đi tìm hai con còn ở ngoài.','13 − 11 = 2. The two marks remind us to look for two more goats.'):n>11?t('Còn ít hơn hai vạch. Thử lùi lại.','Fewer than two marks. Take a step back.'):t('Mỗi nét chéo cũng tính là một con.','Each diagonal counts as a goat too.')),
        [[t('Về 1 con','Bring 1 in'),n+1,n===13],[t('Về 5 con','Bring 5 in'),n+5,n>8],[t('Lùi 1 bước','Undo 1'),n-1,!n]],n===11);
    });

  const rad=i=>i*Math.PI/180;
  scene('gio',
    ['Chia vòng đồng hồ','Một giờ chơi chung có 60 phút. Chia đều cho các bạn. Thử tìm cách để mỗi bạn có đúng 12 phút.','Vẽ một vòng tròn. Chia lần lượt cho 3, 4, 5 và 12 bạn. Mỗi bạn được bao nhiêu phút?'],
    ['Share the clock','You have 60 minutes to play. Give everyone the same time. Can each player get exactly 12 minutes?','Draw a circle. Share the hour among 3, 4, 5 and 12 players in turn. How many minutes does each get?'],
    (n,t)=>{
      const players=[3,4,5,12], k=players[n], step=360/k;
      const art=dot(98,98,88,ink)+repeat(k,i=>group(98,98,path(`M0 0V-80 A80 80 0 0 1 ${80*Math.sin(rad(step))} ${-80*Math.cos(rad(step))}Z`,i===0?gold:mint,ink),null,i*step))+
        repeat(60,i=>group(98,98,line(0,-77,0,i%5?-74:-68,ink,1.5),null,i*6))+
        group(98,98,line(0,0,0,-65,coral,5),'hand',step)+dot(98,98,7,ink)+
        label(270,76,'60 ÷ '+k,24)+label(270,115,60/k+t(' phút',' min'),26,teal)+rect(223,132,94,5,gold);
      return frame(art,t(`Chọn số bạn. Miếng vàng là lượt của một bạn. ${k} lượt × ${60/k} phút = 60 phút.`,`Choose the number of players. Gold is one turn. ${k} turns × ${60/k} minutes = 60 minutes.`),
        players.map((p,i)=>[p+t(' bạn',' players'),i,false,n===i]),k===5);
    });

  scene('gap',
    ['Nhân như người Ai Cập','Có 13 giỏ, mỗi giỏ 24 quả. Mỗi hàng gấp đôi hàng trước. Chạm các nút để chọn vừa đủ 13 giỏ.','Viết số quả trong 1, 2, 4 và 8 giỏ. Khoanh các hàng cho đúng 13 giỏ rồi cộng số quả.'],
    ['Multiply like an Egyptian','There are 13 baskets with 24 fruits each. Every row doubles the previous one. Select rows for exactly 13 baskets.','List the fruit in 1, 2, 4 and 8 baskets. Circle rows making 13 baskets and add the fruit.'],
    (n,t)=>{
      const rows=[1,2,4,8];
      const art=rect(0,0,360,196,'#fff0ce')+rows.map((k,i)=>group(9,9+45*i,rect(0,0,342,41,n&k?mint:'#fffbec',8)+label(21,27,k)+
        repeat(k,j=>group(53+j*26,22,dot(-5,-5,5,coral)+dot(4,-6,6,gold)+path('M-11 -2H11L7 10H-7Z','#a56c32')))+label(305,27,24*k))).join('');
      return frame(art,n===13?t('1 + 4 + 8 = 13 giỏ. Vậy 24 + 96 + 192 = 312 quả. Ta chỉ cần gấp đôi và cộng!','1 + 4 + 8 = 13 baskets. So 24 + 96 + 192 = 312 fruits. Just double and add!'):
        t(`Đã chọn ${n} giỏ, có ${24*n} quả. Chạm lại để bỏ một hàng.`,`${n} baskets selected, holding ${24*n} fruits. Tap again to remove a row.`),
        rows.map(k=>[k+t(' giỏ',k===1?' basket':' baskets'),n^k,false,!!(n&k)]),n===13);
    });

  scene('dat',
    ['Đi một vòng Trái Đất','Theo cách ước lượng của Eratosthenes, một cung dài khoảng 5 000 stadion ứng với góc 7,2°. Stadion là đơn vị đo dài thời cổ. Xếp các cung bằng nhau cho đủ 360°.','Chia 360° cho 7,2°. Nhân số cung với độ dài mỗi cung.'],
    ['Around the Earth','In this reconstruction of Eratosthenes’ estimate, an arc of about 5,000 stadia spans 7.2°. A stadion was an ancient unit of length. Collect enough arcs to make 360°.','Divide 360° by 7.2°. Multiply the number of arcs by the length of one arc.'],
    (n,t)=>{
      const k=n+1;
      const art=dot(99,98,76,'#59b6de')+path('M38 64L63 41L94 46L88 63L73 74L92 93L55 87Z M88 98L132 115L114 148L91 157L96 132L77 113Z M145 55L163 76L155 93L128 84Z',mint)+
        repeat(50,i=>group(99,98,line(0,-87,0,-78,i<k?coral:'#96b9c3',5),null,i*7.2))+
        group(99,98,line(0,0,0,-77,ink,2)+dot(0,-77,5,gold),'ray',k*7.2)+dot(99,98,5,ink)+
        label(270,76,k+t(' cung',' arc'+(k===1?'':'s')),21)+label(270,115,String(k*72/10).replace('.',t(',','.'))+'°',26,teal);
      return frame(art,k===50?t('50 cung vừa kín vòng! Chu vi ước tính là 50 × 5 000 = 250 000 stadion.','50 arcs complete the circle! The estimated circumference is 50 × 5,000 = 250,000 stadia.'):
        t(`Đã đi khoảng ${k*5000} stadion. Còn thiếu bao nhiêu cung?`,`About ${k*5000} stadia covered. How many arcs are missing?`),
        [['+1',n+1,k===50],['+10',n+10,k>40],['−1',n-1,n===0]],k===50);
    });

  scene('tho',
    ['Sau hàng rào có gì?','35 cái đầu, 94 cái chân. Bắt đầu với toàn gà rồi đổi dần thành thỏ. Mỗi lần đổi, số chân tăng bao nhiêu chiếc?','Vẽ 35 chấm. Cho mỗi chấm hai chân. Thêm từng đôi chân cho tới 94. Đếm xem bao nhiêu con có bốn chân.'],
    ['Behind the fence','35 heads and 94 legs. Start with chickens and trade some for rabbits. How many legs does each swap add?','Draw 35 dots with two legs each. Add pairs of legs until there are 94. Count the animals with four legs.'],
    (n,t)=>{
      const art=hills+repeat(35,i=>{
        const bunny=i<n;
        return group(22+i%7*39,25+Math.floor(i/7)*36,(bunny?rect(-8,-18,6,16,'white')+rect(2,-18,6,16,'white'):
          dot(0,-10,5,coral)+path('M8 -3L17 0L8 5Z','#bd5a10'))+dot(0,0,11,bunny?'white':gold)+dot(5,-3,2,ink)+
          repeat(bunny?4:2,j=>line((j-(bunny?1.5:.5))*5,9,(j-(bunny?1.5:.5))*5,13,ink,2.5)));
      })+rect(282,10,72,176,'#fff8df',12)+label(318,62,35-n+t(' gà',' C'))+label(318,96,n+t(' thỏ',' R'))+label(318,130,70+2*n,24,coral);
      return frame(art,n===12?t('Đúng 94 chân! 35 gà có 70 chân. Còn thiếu 24 chân, mỗi lần đổi thêm 2. Vậy cần 12 thỏ và còn 23 gà.','94 legs! 35 chickens have 70 legs. The missing 24 come in pairs. That gives 12 rabbits and 23 chickens.'):
        t(`${35-n} gà và ${n} thỏ có ${70+2*n} chân. ${n>12?'Thừa rồi, đổi bớt thỏ nhé!':'Thử đổi thêm gà thành thỏ.'}`,`${35-n} chickens and ${n} rabbits have ${70+2*n} legs. ${n>12?'Too many! Swap back.':'Try more rabbits.'}`),
        [['+1 '+t('thỏ','rabbit'),n+1,n===35],['+5 '+t('thỏ','rabbits'),n+5,n>30],['−1 '+t('thỏ','rabbit'),n-1,!n]],n===12);
    });

  scene('khong',
    ['Số 0 giữ chỗ cho ai?','Em có 2 trăm, 0 chục và 5 đơn vị. Hãy đặt thêm chữ số 0 vào 25 để viết đúng số đó.','Viết 025, 205, 250. Gạch dưới chữ số hàng chục trong từng số.'],
    ['Where does zero go?','You have 2 hundreds, 0 tens and 5 ones. Insert a zero in 25 to show that number.','Write 025, 205 and 250. Underline the tens digit in each.'],
    (n,t)=>{
      const digits=[' 25','025','205','250'][n];
      const art=t(['Trăm','Chục','Đơn vị'],['Hundreds','Tens','Ones']).map((s,i)=>rect(12+115*i,13,106,168,'white',12)+label(65+i*115,40,s)+
        repeat(+digits[i],j=>rect(33+i*115,164-j*13,64,10,[teal,'#e49921','#a44938'][i]))).join('')+
        [...digits].map((d,i)=>d===' '?'':group(65+i*115,95,label(0,0,d,42,d==='0'?coral:ink),'digit'+d)).join('');
      return frame(art,[t('2 đang ở hàng chục. Làm sao để 2 chuyển sang hàng trăm?','2 is in the tens column. How can it move to hundreds?'),t('025 vẫn là 25. Thêm 0 ở đầu không làm 2 đổi hàng.','025 is still 25. A leading zero leaves 2 in the same place.'),t('Đúng! 205 = 200 + 0 + 5. Số 0 giữ hàng chục, để 2 đứng ở hàng trăm.','Yes! 205 = 200 + 0 + 5. Zero holds the tens place so 2 stands for hundreds.'),t('250 có 5 chục. Ta cần 5 đơn vị cơ.','250 has 5 tens. We need 5 ones.')][n],
        [t('Ở đầu','Start'),t('Ở giữa','Middle'),t('Ở cuối','End')].map((s,i)=>[s,i+1,false,n===i+1]),n===2);
    });

  scene('vuong',
    ['Mảnh ghép còn thiếu ở Baghdad','Gọi cạnh miếng vuông xanh là x. Hai dải vàng cùng dài x, rộng 5. Ba mảnh có tổng diện tích 39. Hãy ghép thành hình vuông lớn để tìm x.','Vẽ hình vuông và hai dải dọc theo hai cạnh kề nhau. Bù góc 5 × 5 vào diện tích 39. Tìm cạnh hình lớn rồi trừ đi 5.'],
    ['The missing piece in Baghdad','Call the green square’s side x. Each gold strip is x by 5. The three pieces cover 39 square units. Build a larger square to find x.','Draw the square and strips along adjacent edges. Add a 5 by 5 corner to 39. Find the big side, then subtract 5.'],
    (n,t)=>{
      const art=rect(30,32,54,54,teal,0)+label(57,64,'x²',17,'white')+label(57,25,'x')+label(16,65,'x')+
        group(n?84:115,32,rect(0,0,90,54,gold,0)+label(45,32,'5 × x')+label(45,-7,'5'),'row')+
        group(30,n?86:101,rect(0,0,54,90,gold,0)+label(27,51,'5 × x')+label(-14,51,'5'),'col')+
        (n?rect(84,86,90,90,n>1?mint:'white',0)+label(129,136,n>1?'5 × 5':'?',20)+line(84,86,84,176,'white'):'')+
        label(269,82,n<2?'x² + 10x':'39 + 25',20)+label(269,116,n<2?'= 39':'= 64',22,teal);
      return frame(art,[t('Hai dải vàng có tổng diện tích 10 × x. Đưa chúng sát hình xanh nhé.','Together the strips cover 10 × x. Slide them against the green square.'),t('Góc trắng có cạnh 5. Cần thêm bao nhiêu ô?','The gap has side 5. How many squares will fill it?'),t('Thêm 25 ô được 64 ô. Vì 8 × 8 = 64, cạnh lớn dài 8. Vậy x + 5 = 8.','Add 25 squares to get 64. Since 8 × 8 = 64, the big side is 8. So x + 5 = 8.'),t('8 là cạnh lớn. Bớt bề rộng dải vàng để tìm x.','8 is the big side. Subtract the width of the gold strip.'),t('x = 8 − 5 = 3. Thử lại nhé! 3 × 3 + 10 × 3 = 39.','x = 8 − 5 = 3. Check it! 3 × 3 + 10 × 3 = 39.')][n],
        n<2?[[n?t('Bù góc','Fill corner'):t('Ghép hai dải','Join strips'),n+1]]:[['x = 3',4],['x = 8',3]],n===4);
    });

  scene('ban-do',
    ['Săn kho báu bằng tọa độ','Thuyền xuất phát ở (0, 0). Hãy đưa thuyền đến ngôi sao (3, 2). Số đầu chỉ đường ngang, số sau chỉ đường dọc.','Vẽ ô vuông. Đánh dấu (3, 2) và (2, 3). Hai điểm có trùng nhau không?'],
    ['A treasure map','Sail from (0, 0) to the star at (3, 2). Read across first, then up.','Draw a grid. Mark (3, 2) and (2, 3). Are they the same point?'],
    (n,t)=>{
      const x=n%6, y=Math.floor(n/6);
      const art=repeat(6,i=>line(32,164-i*28,172,164-i*28,'#73afbd')+line(32+i*28,24,32+i*28,164,'#73afbd')+
        label(32+i*28,186,i,14)+label(12,169-i*28,i,14))+
        group(116,108,path('M0 -14 L4 -5L14 -4L7 3L9 13L0 7L-9 13L-7 3L-14 -4L-4 -5Z',gold,'#985412'))+
        path(`M32 164h${x*28}v${-y*28}`,'none',teal,4)+group(32+x*28,164-y*28,path('M-13 0H13L7 7H-7Z',coral)+path('M-2 -16V-2H10Z','white',ink),'ship')+
        label(267,87,`(${x}, ${y})`,27)+label(267,125,'★ (3, 2)',19,teal);
      return frame(art,n===15?t('Đến rồi! Đi 3 ô sang phải và 2 ô lên trên. Thử đổi vị trí hai số xem.','Found it! Three right and two up. Try swapping the numbers.'):
        n===20?t('Em đã đến (2, 3). Hãy đi sang phải một ô và xuống một ô.','You reached (2, 3). Go one right and one down.'):t(`Đang ở (${x}, ${y}). Mỗi lần bấm đi một ô.`,`At (${x}, ${y}). Move one square per tap.`),
        [[t('← Trái','← Left'),n-1,!x],[t('Phải →','Right →'),n+1,x===5],[t('↑ Lên','↑ Up'),n+6,y===5],[t('↓ Xuống','↓ Down'),n-6,!y]],n===15);
    });

  scene('cap',
    ['Hai que lẻ tìm bạn','Hãy ghép từng đôi trong hai nhóm 3 que và 5 que. Những que đứng một mình sẽ ra sao?','Ghép cặp 3 que và 5 que, rồi thử 7 que và 9 que. Vì sao hai số lẻ cộng lại luôn chẵn?'],
    ['Pair up the sticks','Make pairs in groups of 3 and 5 sticks. What happens to the ones left over?','Pair up 3 and 5 sticks, then 7 and 9. Why do two odd numbers always add up to an even number?'],
    (n,t)=>{
      const art=label(79,37,'3',24,teal)+label(268,37,'5',24,coral)+
        (n?rect(30,56,55,90,mint,16)+rect(207,56,55,90,'#ffdfbe',16)+rect(276,56,55,90,'#ffdfbe',16):'')+
        (n===2?rect(140,56,55,90,'#fff5b9',16):'')+
        repeat(8,i=>group(n?[48,67,n===2?158:110,n===2?177:185,225,244,294,313][i]:[41,79,117,195,231,267,303,339][i],101,
          rect(-5,-33,10,66,i<3?teal:coral,5),'stick'+i))+label(180,178,['3 + 5','2 + 1 + 1 + 4','2 + 2 + 2 + 2 = 8'][n],20);
      return frame(art,[t('Tìm bạn cho từng que cùng màu.','Find a partner of the same colour for each stick.'),t('Mỗi màu thừa đúng một que. Cho hai que ấy làm bạn nhé.','One of each colour is left. Can they pair up?'),t('Có 4 đôi, vừa đủ 8 que! Mỗi số lẻ luôn dư một que sau khi ghép đôi. Hai que dư tạo thành một đôi nên tổng luôn chẵn.','Four pairs make 8! Every odd group leaves one stick. The two leftovers make a pair, so the sum is always even.')][n],
        n===2?[]:[[n?t('Ghép hai que lẻ','Pair leftovers'):t('Ghép cùng màu','Pair by colour'),n+1]],n===2);
    });

  scene('ai',
    ['Bắt lỗi trợ lí AI','Giả sử AI bảo 1/2 + 1/3 = 2/5. Dùng hai dải giấy dài bằng nhau để kiểm tra. Em có tin lời giải ấy không?','Chia mỗi dải thành 6 phần bằng nhau. Tô một nửa dải đầu và một phần ba dải sau. Nếu gộp lại thì được bao nhiêu phần sáu?'],
    ['Check the AI’s answer','Imagine an AI says 1/2 + 1/3 = 2/5. Check with two equal strips. Is the answer reliable?','Split each strip into sixths. Colour half of one strip and a third of the other. How many sixths altogether?'],
    (n,t)=>{
      const art=rect(44,35,270,42,'white')+rect(44,107,270,42,'white')+rect(44,35,135,42,teal)+
        group(n>=2?179:44,n>=2?35:107,rect(0,0,90,42,gold),'piece')+
        repeat(2,j=>repeat((n?6:j+2)-1,i=>line(44+(i+1)*270/(n?6:j+2),35+72*j,44+(i+1)*270/(n?6:j+2),77+72*j,ink,1.5)))+
        label(110,62,n?'3/6':'1/2',17,'white')+label(n>=2?224:89,n>=2?62:134,n?'2/6':'1/3')+label(180,180,n>=2?'3/6 + 2/6 = ?':'1/2 + 1/3 = ?',20);
      return frame(art,[t('Một nửa lớn hơn một phần ba. Hãy chia nhỏ để có những miếng bằng nhau.','A half is larger than a third. Cut both into equal-sized pieces.'),t('Một nửa là 3 miếng. Một phần ba là 2 miếng.','A half covers 3 pieces. A third covers 2.'),t('Đếm số miếng có màu trên cùng một dải.','Count the coloured pieces on the top strip.'),t('Dải giấy chia thành 6 phần bằng nhau. Ta không cộng hai mẫu số.','The strip has 6 equal parts. We do not add denominators.'),t('Có 5 trong 6 phần. Vậy 5/6 mới đúng. Lần sau hãy nhờ AI chỉ từng bước rồi kiểm tra bằng hình vẽ nhé!','Five of six parts! The answer is 5/6. Ask AI for its steps and check them with a drawing.')][n],
        n<2?[[n?t('Gộp lại','Combine'):t('Chia thành 6','Cut into sixths'),n+1]]:[['2/5',3],['5/6',4]],n===4);
    });

  const order=['dem','gio','gap','dat','tho','khong','vuong','ban-do','cap','vn','ai'];
  const vietnam=['voi','ruong','tuy','imo'];
  const translate=lang=>(vi,en)=>lang==='vi'?vi:en;
  function card(key,lang){
    const t=translate(lang), [title,question,paper]=scenes[key][lang];
    return `<details class="ht" id="sim-${key}" data-tour="${key}"${key==='voi'?' open':''}>
      <summary><span>${title}</span><b>${t('Thử ngay','Try it')}</b></summary>
      <div class="ht-inner"><p>${question}</p>
      <div class="ht-view" hidden><div class="ht-scene"></div><div class="ht-buttons"></div>
      <div class="ht-note" role="status" aria-atomic="true"></div></div>
      <p class="ht-paper"><strong>${t('Thử trên giấy','On paper')}</strong> · ${paper}</p></div>
    </details>`;
  }
  function stage(i,lang){
    const t=translate(lang),key=order[i];
    if(key!=='vn')return card(key,lang);
    const labels=t(['Cân voi','Ghép ruộng','Hoàng Tụy','IMO 1974','Đo ruộng'],['Elephant','Join fields','Hoàng Tụy','IMO 1974','Measure land']);
    return `<nav class="ht-menu" id="vn-tour" aria-label="${t('Khám phá Toán Việt Nam','Explore Vietnamese maths')}">`+
      vietnam.concat('farm').map((k,j)=>`<a href="#sim-${k}">${labels[j]}</a>`).join('')+'</nav>'+
      vietnam.map(k=>card(k,lang)).join('');
  }
  if(typeof module!=='undefined' && module.exports){
    module.exports={stage,scenes,order,translate};
    return;
  }

  const lang=document.documentElement.lang.startsWith('vi')?'vi':'en', t=translate(lang);
  function mount(panel){
    const view=panel.querySelector('.ht-view');
    if(!panel.open||!view.hidden)return;
    const model=scenes[panel.dataset.tour], art=view.querySelector('.ht-scene');
    const controls=view.querySelector('.ht-buttons'), note=view.querySelector('.ht-note');
    let current;
    function update(n){
      const before=new Map([...art.querySelectorAll('[data-move]')].map(g=>[g.dataset.move,g.getAttribute('transform')]));
      current=model.draw(n,t);
      const {actions,done}=current;
      const caption=model[lang][0]+' · '+current.note;
      art.innerHTML=`<svg viewBox="0 0 360 196" role="img" aria-label="${caption}">${current.art}</svg>`;
      const focus=controls.contains(document.activeElement)?document.activeElement.dataset.action:null;
      controls.innerHTML=actions.concat([[t('Làm lại','Reset'),0]]).map(([s,value,off,selected],i)=>
        `<button type="button" data-action="${i}"${off?' disabled':''}${selected==null?'':' aria-pressed="'+selected+'"'}>${s}</button>`).join('');
      if(focus!=null){
        const el=controls.children[focus];
        (el&&!el.disabled?el:controls.querySelector('button:enabled')).focus({preventScroll:true});
      }
      note.textContent=(done?'★ ':'')+current.note;
      note.classList.toggle('ht-won',done);
      if(!art.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      for(const g of art.querySelectorAll('[data-move]')){
        const from=before.get(g.dataset.move),to=g.getAttribute('transform');
        if(!from||from===to)continue;
        const cssTransform=s=>s.replace(/translate\(([^ ]+) ([^)]+)\) rotate\(([^)]+)\)/,'translate($1px, $2px) rotate($3deg)');
        const frames=[cssTransform(from),cssTransform(to)];
        if(g.dataset.move==='ball'&&n===2)frames.splice(1,0,'translate(180px, 17px) rotate(0deg)');
        g.animate({transform:frames},{duration:520,easing:'ease-in-out'});
      }
      if(before.size===0 && n>0)art.animate({opacity:[.65,1]},{duration:210});
      if(done)note.animate({transform:['scale(.97)','scale(1)']},{duration:240});
    }
    controls.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if(!button||button.disabled)return;
      const action=current.actions[Number(button.dataset.action)];
      update(action?action[1]:0);
    });
    update(0);
    view.hidden=false;
  }
  document.querySelectorAll('details[data-tour]').forEach(panel=>{
    panel.addEventListener('toggle',()=>mount(panel));
    mount(panel);
  });
  function reveal(){
    const target=document.getElementById(location.hash.slice(1));
    if(target?.matches('details[data-tour]')){
      target.open=true;
      mount(target);
      target.scrollIntoView();
    }
  }
  document.querySelectorAll('#vn-tour a').forEach(link=>{
    link.addEventListener('click',()=>{if(location.hash===link.hash)reveal();});
  });
  window.addEventListener('hashchange',reveal);
  reveal();
})();
