const $=q=>document.querySelector(q),id=+document.body.dataset.id;
const seq=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
const btn=(k,t,on=false,off=false)=>'<button data-r="'+k+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+t+'</button>';
const svg=(s,a)=>'<svg viewBox="0 0 340 208" role="img" aria-label="'+a+'">'+s+'</svg>';
const dark='#124d43',gold='#ffc750',green='#16896f',blue='#485caa';
const txt=(x,y,t,size=15,c=dark)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="middle" font-weight="700">'+t+'</text>';
const rect=(x,y,w,h,c,r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
let s;
function reset(){s={picked:[],cooked:[0,0,0],log:[],w:1,seen:[1],tile:4,t:0,bags:1,weights:2,v:3,steps:[3],msg:''};draw()}
function draw(){
 let p='',c='',info='';
 if(id===33){
 const done=s.cooked.every(n=>n===2);
 p=svg(rect(4,34,332,129,dark,32)+seq(2,i=>{
 const x=96+i*148,k=s.picked[i];
 return dot(x,98,55,'#32675e')+(k===undefined?txt(x,104,'Chỗ trống',14,'white'):dot(x,98,49,gold)+txt(x,96,'ABC'[k],25)+txt(x,120,'Mặt '+(s.cooked[k]+1)))
 })+txt(170,191,'Đã nướng '+s.cooked.reduce((a,b)=>a+b,0)+' / 6 mặt'),'Chảo có hai chỗ, đã chọn '+s.picked.map(k=>'ABC'[k]).join(' '))+
 '<div class="history">'+s.log.map((a,i)=>'<b>Lượt '+(i+1)+' · '+a.map(k=>'ABC'[k]).join(' + ')+'</b>').join('')+'</div>';
 c=seq(3,k=>btn(k,'Bánh '+'ABC'[k]+' · '+s.cooked[k]+'/2',s.picked.includes(k),s.cooked[k]===2))+btn('cook','Nướng 2 phút',false,!s.picked.length)+btn('undo','Lùi một lượt',false,!s.log.length);
 info=s.log.length*2+' phút · '+(done?(s.log.length===3?'Đủ 6 mặt, nhanh nhất rồi!':'Xong rồi. Thử giữ kín cả hai chỗ trong 3 lượt nhé.'):'Chọn bánh cho lượt tiếp theo.');
 }else if(id===34){
 const h=s.w,w=12-h,z=Math.min(27,300/w,155/h);
 p=svg(seq(w*h,k=>rect(170-w*z/2+k%w*z,88-h*z/2+Math.floor(k/w)*z,z-1,z-1,green,1))+txt(170,194,w+' m × '+h+' m = '+w*h+' m²',17),'Vườn '+w+' m nhân '+h+' m')+
 '<div class="history">'+s.seen.map(v=>'<b>'+v+' × '+(12-v)+' = '+v*(12-v)+'</b>').join('')+'</div>';
 c=seq(6,i=>btn(i+1,(i+1)+' m',s.w===i+1));
 info=s.seen.length===6?'Đã thử đủ 6 cách. Lớn nhất là 36 m².':'Chu vi vẫn là 24 m. Em đã thử '+s.seen.length+' / 6 cách.';
 }else if(id===35){
 const a=s.tile,n=Math.floor(18/a),m=Math.floor(12/a),ok=18%a===0&&12%a===0;
 p=svg(txt(170,18,'18 dm')+txt(26,116,'12 dm',13)+rect(53,28,234,156,gold,0)+seq(n*m,k=>rect(53+k%n*a*13,28+Math.floor(k/n)*a*13,13*a-1,13*a-1,green,0))+txt(170,203,'Cạnh gạch '+a+' dm'),'Gạch cạnh '+a+' dm. Thừa theo hai chiều '+18%a+' và '+12%a+' dm.');
 c=seq(12,k=>btn(k+1,k+1,a===k+1));
 info=ok?'Lát kín bằng '+n*m+' viên! '+(a===6?'Đây là cỡ lớn nhất.':'Còn cỡ nào lớn hơn không?'):'Chiều dài dư '+18%a+' dm, chiều rộng dư '+12%a+' dm.';
 }else if(id===36){
 const t=s.t;
 p=svg(seq(2,i=>{
 const q=i?6:4,y=90+i*63;
 return dot(93+i*154,29,23,t%q===0?gold:'#cddad6')+txt(93+i*154,35,i?'B':'A',17)+txt(30,y+4,q+' s')+rect(57,y-1,264,2,'#99b4aa')+seq(24/q+1,k=>dot(57+11*k*q,y,7,k*q<=t?(i?blue:green):'#b2c7bf')+txt(57+11*k*q,y+25,k*q,12))
 })+'<path d="M'+(57+11*t)+' 65v122" stroke="#a44726" stroke-width="2" stroke-dasharray="4 3"/>','Giây '+t+', A '+(t%4?'tắt':'sáng')+', B '+(t%6?'tắt':'sáng'));
 c=btn('back','− 1 giây',false,t===0)+btn('tick','+ 1 giây',false,t===24)+btn('skip','Lần sáng tiếp',false,t===24);
 info='Giây '+t+' · '+(!t?'Hai đèn cùng xuất phát.':t%12===0?(t===12?'Lần đầu cùng sáng trở lại!':'Lần thứ hai cùng sáng trở lại!'):t%4===0?'Chỉ A sáng.':t%6===0?'Chỉ B sáng.':'Cả hai đều tắt.');
 }else if(id===37){
 const a=s.bags,b=s.weights;
 p=svg(rect(166,38,8,149,dark)+rect(124,181,92,9,dark)+rect(19,36,302,6,dark)+dot(170,39,9,gold)+seq(2,i=>{
 const x=i?254:86,n=i?a:a+2,m=i?b+8:b;
 return rect(x-73,143,146,7,dark)+seq(n,k=>rect(x-17+(k-(n-1)/2)*40,49,34,30,gold,9)+txt(x+(k-(n-1)/2)*40,69,'?'))+seq(m,k=>rect(x-67+k%5*27,116-Math.floor(k/5)*29,25,25,blue)+txt(x-54+k%5*27,133-Math.floor(k/5)*29,'1',13,'white'))+txt(x,169,n+' túi + '+m+' kg',14)
 })+txt(170,22,'Mỗi ô tím là 1 kg'),'Trái '+(a+2)+' túi và '+b+' kg, phải '+a+' túi và '+(b+8)+' kg');
 c=btn('bag','Bớt mỗi bên 1 túi',false,!a)+btn('kg','Bớt mỗi bên 1 kg',false,!b);
 info=a||b?'Cân vẫn thăng bằng. Hai bên còn gì giống nhau?':'2 túi nặng 8 kg. Mỗi túi nặng 8 : 2 = 4 kg.';
 }else{
 p=svg(txt(170,22,'Số quyển vở')+rect(22,62,296,3,dark)+rect(22,139,296,3,dark)+rect(19+s.v*29.6,62,6,80,gold)+seq(11,k=>{
 const x=22+k*29.6,known=k===0||s.steps.includes(k);
 return dot(x,63,k===s.v?8:4,green)+dot(x,140,k===s.v?8:4,blue)+txt(x,49,k,13)+txt(x,165,known?k*6:'?',13)
 })+txt(170,198,'Số tiền (nghìn đồng)'),'Số quyển '+s.v+' ứng với '+s.v*6+' nghìn đồng');
 c=seq(10,k=>btn(k+1,k+1,s.v===k+1));
 info=s.v+' quyển · '+s.v*6+' nghìn đồng. '+(s.v===1?'Đã tìm ra giá một quyển!':s.steps.includes(1)?'6 × '+s.v+' = '+6*s.v+'.':'Thử chạm mốc 1.');
 }
 $('#picture').innerHTML=p;$('#controls').innerHTML=c;$('#result').textContent=s.msg||info;
}
function act(k){
 s.msg='';const n=Number(k);
 if(id===33){
 if(k==='cook'){s.log.push(s.picked);s.picked.forEach(j=>s.cooked[j]++);s.picked=[]}
 else if(k==='undo'){s.log.pop().forEach(j=>s.cooked[j]--);s.picked=[]}
 else if(s.picked.includes(n))s.picked=s.picked.filter(j=>j!==n);
 else if(s.picked.length<2)s.picked.push(n);
 else s.msg='Chảo đã đủ hai bánh. Chạm lại một bánh nếu em muốn đổi.';
 }else if(id===34){s.w=n;if(!s.seen.includes(n))s.seen.push(n)}
 else if(id===35)s.tile=n;
 else if(id===36){
 if(k==='skip'){do{s.t++}while(s.t%4&&s.t%6)}
 else s.t+=k==='tick'?1:-1;
 }else if(id===37){if(k==='bag')s.bags--;else s.weights--}
 else{s.v=n;if(!s.steps.includes(n))s.steps.push(n)}
}
$('#lab').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='again'){reset();return}
 const key=b.dataset.r;act(key);draw();
 ($('#lab [data-r="'+key+'"]:not(:disabled)')||$('#lab button:not(:disabled)'))?.focus({preventScroll:true});
};
reset();
