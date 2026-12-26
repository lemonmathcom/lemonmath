const $=q=>document.querySelector(q),id=+document.body.dataset.id;
const many=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
const green='#147962',blue='#455bab',gold='#ffcb56',ink='#113d39',red='#b04731';
const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'"/>';
const label=(x,y,t,n=16,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+n+'" font-weight="700" fill="'+c+'">'+t+'</text>';
const btn=(k,t,on=false,off=false)=>'<button data-m="'+k+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+t+'</button>';
let n,mode,step,mask,seen;
function reset(){n=id===45?1:id===46?7:73;mode='count';step=mask=0;seen=new Set();draw()}
function draw(){
 let pic='',controls='',info='';
 if(id<=46){
  const w=180/n,odd=id===45;
  pic=many(n*n,i=>{
   const x=i%n,y=Math.floor(i/n),a=170-90+x*w,b=5+y*w,l=Math.max(x,y);
   const count=[y===0,x===n-1,y===n-1,x===0].slice(0,step).filter(Boolean).length;
   let c='#e1eae5',num='';
   if(odd)c=l===n-1?gold:[blue,green,'#80b5ff','#54bbaa'][l%4];
   else if(mode==='count'&&count){c=count===2?gold:green;num=count}
   else if(mode==='strip')c=y===0||y===n-1?blue:x===0||x===n-1?gold:c;
   else if(mode==='hole')c=x*y===0||x===n-1||y===n-1?green:'white';
   return box(a,b,w-2,w-2,c)+(num?label(a+w/2-1,b+w/2+4,num,14,count===2?ink:'white'):'')
  });
  if(odd){
   pic+=label(170,211,Array.from({length:n},(_,i)=>2*i+1).join(' + ')+' = '+n*n);
   controls=btn('less','Bớt lớp',false,n===1)+btn('more','Thêm lớp',false,n===8);
   info='Lớp vàng có '+(2*n-1)+' ô. Cả hình có '+n+' × '+n+' = '+n*n+' ô.';
  }else{
   const mid=n-2,total=4*n-4;
   pic+=label(170,211,mode==='count'?step+' cạnh · '+step*n+' lượt đếm':mode==='strip'?n+' + '+n+' + '+mid+' + '+mid+' = '+total:n+' × '+n+' − '+mid+' × '+mid+' = '+total);
   controls=[5,7,9].map(k=>btn(k,k+' × '+k,n===k)).join('')+'<br>'+btn('count','Đếm thêm cạnh',false,step===4&&mode==='count')+btn('strip','Tách bốn dải',mode==='strip')+btn('hole','Bỏ phần giữa',mode==='hole');
   info=mode!=='count'?'Viền sân có '+total+' viên.':step===4?'Có 4 góc bị đếm hai lần. '+4*n+' − 4 = '+total+' viên.':step<2?'Đếm theo chiều kim đồng hồ, bắt đầu từ cạnh trên.':'Em thấy mấy ô mang số 2?';
  }
 }else if(id===47){
  let minus=0;
  seen.add(mask);
  pic=label(53,35,4,23)+many(3,k=>{
   const sub=mask&(1<<k);
   if(sub)minus+=5+k;
   controls+=btn('s'+k,(sub?'− ':'+ ')+(5+k),!!sub);
   return label(92+78*k,35,sub?'−':'+',24,sub?red:green)+label(131+78*k,35,5+k,23)
  });
  const plus=22-minus;
  pic+=label(170,72,'Có '+plus+' chấm')+label(170,161,'Cần bớt '+minus+' chấm');
  pic+=many(Math.max(plus,minus),k=>{
   const x=18+14*k;
   return (k<plus?box(x,87,11,11,k<minus?blue:green):'')+(k<minus?box(x,113,11,11,red):'')+(k<Math.min(plus,minus)?box(x+4,98,3,15,ink):'')
  })+label(170,202,'Đã thử '+seen.size+' / 8 cách');
  info=(plus<minus?'Thiếu '+(minus-plus)+' chấm để trừ.':plus+' − '+minus+' = '+(plus-minus)+(plus-minus===12?' · Đã tới đích 12!':' · Số chẵn.'))+(seen.size===8?' Không cách nào được 13.':'');
 }else{
  const a=Math.floor(n/10),b=n%10,t=a-step,u=b+step;
  pic=label(170,28,n+' → '+(10*b+a),22)+many(t,k=>box(15+24*k,48,21,90,green)+many(10,j=>box(18+24*k,51+8.5*j,15,6,'#e5f6df')))+many(u,k=>box(245+20*(k%4),49+30*Math.floor(k/4),15,12,gold))+label(170,167,t+' chục và '+u+' đơn vị = '+(10*t+u),19)+label(170,202,'Đã bớt '+step+' × 9 = '+step*9+' que');
  controls=[73,82,61,94].map(k=>btn(k,k,k===n)).join('')+'<br>'+btn('swap','Đổi một chục',false,t===b);
  info=t===b?'Đã đảo xong! '+n+' − '+(10*b+a)+' = '+step*9+' que.':'Bớt một bó xanh 10 que rồi thêm một que vàng.';
 }
 $('#picture').innerHTML='<svg viewBox="0 0 340 224" role="img" aria-label="'+info+'">'+pic+'</svg>';
 $('#controls').innerHTML=controls;$('#result').textContent=info;
}
$('#controls').onclick=e=>{
 const k=e.target.dataset.m;if(!k)return;
 if(+k){n=+k;step=0;mode='count'}
 else if(k==='more')n++;
 else if(k==='less')n--;
 else if(k==='swap')step++;
 else if(id===47)mask^=1<<Number(k[1]);
 else {mode=k;step=k==='count'?step+1:0}
 draw();
 ($('#controls [data-m="'+k+'"]:not(:disabled)')||$('#controls button:not(:disabled)')).focus({preventScroll:true});
};
$('#again').onclick=reset;reset();
