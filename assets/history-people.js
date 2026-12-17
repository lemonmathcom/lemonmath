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
      t('Bóng cây 8 m, bóng gậy 2 m. Em đếm được mấy đoạn bằng bóng gậy?','The tree shadow is 8 m, the stick shadow 2 m. How many equal lengths fit?'),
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
      n===3?t('Có 16 ô. Cần thêm mấy ô để có hình vuông 5 × 5?','16 tiles. How many more to make a 5 × 5 square?'):
      t(`Hình vuông có ${side*side} ô. Hãy thêm một dải màu rồi đếm theo hàng.`,`The square has ${side*side} tiles. Add a border and count by rows.`);
    return frame(art,note,n<3?[['+ '+(2*side+1)+t(' ô',' tiles'),n+1]]:[['+ 9',4],['+ 10',5]],n===4);
  };
  function draw(id,n,lang){return games[id](n,(vi,en)=>lang==='vi'?vi:en);}
  if(typeof module!=='undefined'&&module.exports){module.exports={draw,route};return;}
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
