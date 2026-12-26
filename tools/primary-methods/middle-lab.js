const $=q=>document.querySelector(q),id=+document.body.dataset.id;
const many=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
const green='#147962',blue='#455bab',gold='#ffcb56',ink='#113d39',red='#b04731';
const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'"/>';
const label=(x,y,t,n=16,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+n+'" font-weight="700" fill="'+c+'">'+t+'</text>';
const btn=(k,t,on=false,off=false)=>'<button data-m="'+k+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+t+'</button>';
let outer,inner,reveal,d,phase,pos,five;
function reset(){
 outer=inner=reveal=false;d=2;phase=0;pos=6;five=true;draw()
}
function draw(){
 let pic='',info='',controls='';
 if(id===49){
  const heights=[outer?16:14,inner?16:15,16,inner?16:17,outer?16:18];
  pic=many(5,i=>{
   const x=24+61*i,h=heights[i];
   return label(x+20,183-h*9,reveal?h:'?')+many(h,j=>box(x,188-9*(j+1),40,8,j>=14+i?gold:i===2?blue:green))
  })+label(166,212,'Tổng vẫn là 80 viên');
  controls=btn('out','Cặp ngoài',outer)+btn('in','Cặp trong',inner)+btn('show',reveal?'Che số':'Mở các số',reveal);
  info=outer&&inner?'Cả 5 tháp bằng nhau. Mỗi tháp có 80 : 5 = 16 viên.':outer?'Đã chuyển 2 viên từ tháp cuối về tháp đầu.':inner?'Đã chuyển 1 viên từ tháp thứ tư sang tháp thứ hai.':'Hai tháp ngoài cùng chênh nhau 4 viên. Em chuyển mấy viên để chúng bằng nhau?';
 }else if(id===50){
  const a=10-d,b=10+d,x=170-8*(phase===2?b:10);
  pic=many(100,k=>{
   let r=Math.floor(k/10),c=k%10,color=green;
   if(r>=a){
    if(c>=a){if(phase===2)return '';color=phase===1?'#e0e6e4':red}
    else {color=gold;if(phase===2)[r,c]=[c,10+9-r]}
   }
   return box(x+16*c,16+16*r,15,15,color)
  })+label(170,205,phase===2?a+' × '+b+' = '+(a*b):phase===1?'100 − '+d+' × '+d:'10 × 10 = 100',19);
  controls=[1,2,3,4].map(k=>btn(k,(10-k)+' × '+(10+k),d===k)).join('')+'<br>'+btn('back','Lùi',false,!phase)+btn('go',phase?'Ghép sang phải':'Bỏ góc',false,phase===2);
  info=['Góc đỏ có cạnh dài '+d+' ô.','Dải vàng có '+d+' hàng, mỗi hàng '+a+' ô.',a+' hàng, mỗi hàng '+b+' ô. Chỉ mất '+d*d+' ô ở góc.'][phase];
 }else{
  const houses=five?[1,11,2,9,4]:[1,11,2,9],at=v=>16+25*v;
  const dist=houses.map(v=>Math.abs(v-pos)),total=dist.reduce((a,b)=>a+b);
  pic=box(at(pos)-1,5,3,173,ink)+box(at(pos),5,23,13,red)+many(12,i=>label(at(i+1),39,i+1,14))
    +houses.map((v,i)=>{
     const y=54+i*26,c=[green,green,blue,blue,red][i];
     return box(at(Math.min(v,pos)),y,25*dist[i],6,c)+box(at(v)-9,y-7,18,18,c)+label(at(v),y+7,v,12,'white')
    }).join('')+label(170,202,dist.join(' + ')+' = '+total+' khoảng');
  controls=btn('five','5 bạn',five)+btn('four','4 bạn',!five)+'<br>'+btn('left','← Sang trái',false,pos===1)+btn('right','Sang phải →',false,pos===12);
  info='Mốc '+pos+' · Cả nhóm đi '+total*100+' m. '+(total===17?'Ngắn nhất! '+(five?'Bạn ở mốc 4 đứng yên.':'Thử tìm thêm một điểm hẹn tốt như thế nhé.'):'Em có thể rút ngắn đường đi nữa đấy.');
 }
 $('#picture').innerHTML='<svg viewBox="0 0 340 224" role="img" aria-label="'+info+'">'+pic+'</svg>';
 $('#controls').innerHTML=controls;$('#result').textContent=info;
}
$('#controls').onclick=e=>{
 const k=e.target.dataset.m;if(!k)return;
 if(+k){d=+k;phase=0}
 else if(k==='out')outer=!outer;
 else if(k==='in')inner=!inner;
 else if(k==='show')reveal=!reveal;
 else if(k==='go')phase++;
 else if(k==='back')phase--;
 else if(k==='left')pos--;
 else if(k==='right')pos++;
 else five=k==='five';
 draw();
 ($('#controls [data-m="'+k+'"]:not(:disabled)')||$('#controls button:not(:disabled)')).focus({preventScroll:true});
};
$('#again').onclick=reset;reset();
