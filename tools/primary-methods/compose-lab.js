const $=q=>document.querySelector(q),id=+document.body.dataset.id;
const many=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
const g='#147962',b='#455bab',y='#ffcb56',ink='#113d39',red='#b04731',pale='#e0ede9';
const box=(x,z,w,h,c)=>'<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+h+'" rx="4" fill="'+c+'"/>';
const txt=(x,z,t,n=15,c=ink)=>'<text x="'+x+'" y="'+z+'" text-anchor="middle" font-size="'+n+'" font-weight="700" fill="'+c+'">'+t+'</text>';
const dot=(x,z,r,c)=>'<circle cx="'+x+'" cy="'+z+'" r="'+r+'" fill="'+c+'"/>';
const btn=(k,t,on=false,off=false)=>'<button data-m="'+k+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+t+'</button>';
let goal,total,seen,side,orders;
function reset(){goal=id===52?23:7;total=0;seen=new Set([0]);side=[0,0,0];orders=[];draw()}
function draw(){
 let pic='',controls='',info='';
 if(id===52){
  seen.add(total);
  pic=txt(170,20,'Đích '+goal+' · Đang có '+total+' chấm',18)+many(5,i=>{
   const v=16>>i,x=7+66*i,on=total&v;
   controls+=btn('c'+v,v,!!on);
   return box(x,33,60,82,on?g:pale)+txt(x+30,105,v,17,on?'white':ink)+(on?many(v,k=>dot(x+12+k%4*12,44+12*Math.floor(k/4),4,y)):txt(x+30,70,'–'))
  })+many(32,i=>{
   const x=7+41*(i%8),z=122+25*Math.floor(i/8);
   return box(x,z,38,22,i===total?y:seen.has(i)?b:pale)+txt(x+19,z+16,i,13,i!==total&&seen.has(i)?'white':ink)
  });
  controls+='<br>'+btn('next','Đổi đích');
  info=(total===goal?'Vừa đủ!':total<goal?'Còn thiếu '+(goal-total)+' chấm.':'Đang thừa '+(total-goal)+' chấm.')+' Đã ghép '+seen.size+' / 32 số.';
 }else if(id===53){
  const weights=[1,3,9],left=[goal],right=[];
  weights.forEach((v,i)=>{
   if(side[i]) (side[i]===1?left:right).push(v);
   controls+='<div role="group" aria-label="Quả '+v+' gam"><b>'+v+' g </b>'+['Cất','Trái','Phải'].map((t,j)=>btn('w'+i+j,t,j===side[i])).join('')+'</div>';
  });
  const sum=a=>a.reduce((s,v)=>s+v,0),l=sum(left),r=sum(right),dip=18*Math.sign(l-r);
  const pan=(x,z,items,bag)=>box(x-70,z,140,6,ink)+items.map((v,i)=>box(x-32,z-28*(i+1),64,25,i===0&&bag?y:g)+txt(x,z-11-28*i,(i===0&&bag?'Túi ':'')+v+' g',14,i===0&&bag?ink:'white')).join('')+txt(x,z+26,sum(items)+' g',17);
  pic='<path d="M143 215L170 154L197 215Z" fill="'+b+'"/><path d="M80 '+(154+dip)+' L260 '+(154-dip)+'" stroke="'+ink+'" stroke-width="5"/>'+pan(80,154+dip,left,true)+pan(260,154-dip,right,false)+dot(170,154,5,y);
  controls+='<div>'+btn('prev','− 1 g',false,goal===1)+btn('next','+ 1 g',false,goal===13)+'</div>';
  info='Túi '+goal+' g · '+(l===r?'Cân bằng! '+left.join(' + ')+' = '+right.join(' + '):'Bên '+(l>r?'trái':'phải')+' nặng hơn '+Math.abs(l-r)+' g.');
 }else{
  seen.add(total);
  pic=txt(170,20,(orders.join(' + ')||'0')+' = '+total+' bánh',16)+orders.map((v,i)=>{
   const x=5+66*(i%5),z=30+44*Math.floor(i/5);
   return box(x,z,61,40,v===3?g:b)+many(v,j=>dot(x+13+17*(j%3),z+12+16*Math.floor(j/3),6,y))
  }).join('')+many(24,i=>{
   const v=i+8,x=7+41*Math.floor(i/3),z=124+32*(i%3);
   return box(x,z,38,28,v===total?y:seen.has(v)?g:pale)+txt(x+19,z+19,v,15,v!==total&&seen.has(v)?'white':ink)
  });
  controls=btn('a','+ 3 bánh',false,total>28)+btn('b','+ 5 bánh',false,total>26)+btn('undo','Lùi',false,!total)+btn('clear','Dọn khay');
  const hits=[8,9,10].filter(v=>seen.has(v));
  info='Khay tối đa 31 bánh. '+(hits.length===3?'Đủ 8, 9, 10! Thêm 3 để đi sang phải.':'Đã tìm '+hits.length+' / 3 số đầu hàng.');
 }
 $('#picture').innerHTML='<svg viewBox="0 0 340 226" role="img" aria-label="'+info+'">'+pic+'</svg>';
 $('#controls').innerHTML=controls;$('#result').textContent=info;
}
$('#controls').onclick=e=>{
 const k=e.target.dataset.m;if(!k)return;
 if(id===52){
  const goals=[23,14,29,17,31,6];
  if(k==='next'){goal=goals[(goals.indexOf(goal)+1)%goals.length];total=0}
  else total^=Number(k.slice(1));
 }else if(id===53){
  if(k[0]==='w')side[+k[1]]=+k[2];
  else goal+=k==='next'?1:-1;
 }else{
  if(k==='undo')orders.pop();
  else if(k==='clear')orders=[];
  else orders.push(k==='a'?3:5);
  total=orders.reduce((s,v)=>s+v,0);
 }
 draw();($('#controls [data-m="'+k+'"]:not(:disabled)')||$('#controls button:not(:disabled)')).focus({preventScroll:true})
};
$('#again').onclick=reset;reset();
