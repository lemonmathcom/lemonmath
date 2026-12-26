const $=q=>document.querySelector(q),id=+document.body.dataset.id;
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const btn=(k,t,on=false,off=false)=>'<button data-f="'+k+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+t+'</button>';
const dark='#124d43',gold='#ffc750',green='#17977c',blue='#5467b8';
const svg=(s,alt)=>'<svg viewBox="0 0 340 190" role="img" aria-label="'+alt+'">'+s+'</svg>';
const txt=(x,y,t,size=16)=>'<text x="'+x+'" y="'+y+'" fill="'+dark+'" font-size="'+size+'" text-anchor="middle" font-weight="700">'+t+'</text>';
const rect=(x,y,w,h,c,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const pairs=[[5,12,4,7],[7,12,3,8],[3,4,5,8],[4,8,3,7],[2,5,5,10]];
let s;
function start(){s={a:0,b:0,log:[],time:0,chase:false,n:1,round:0,mid:false,guess:-1,h:0,msg:''};draw()}
function draw(){
 let pic='',ctl='',info='';
 if(id===27){
 const jug=(x,v,cap)=>rect(x,144-cap*25,98,cap*25,'white')+rect(x,144-v*25,98,v*25,'#89d9ee')+'<path d="M'+x+' '+(144-cap*25)+'V144h98v-'+cap*25+'" fill="none" stroke="'+dark+'" stroke-width="4"/>'+txt(x+49,130,v+' lít')+txt(x+49,175,'Bình '+cap+' lít');
 pic=svg(jug(39,s.a,5)+jug(203,s.b,3),'Bình lớn '+s.a+' lít, bình nhỏ '+s.b+' lít');
 ctl=btn('A','Lấy đầy bình lớn',false,s.a===5)+btn('B','Lấy đầy bình nhỏ',false,s.b===3)+btn('ab','Rót lớn → nhỏ',false,!s.a||s.b===3)+btn('ba','Rót nhỏ → lớn',false,!s.b||s.a===5)+btn('a','Đổ hết bình lớn',false,!s.a)+btn('b','Đổ hết bình nhỏ',false,!s.b)+btn('undo','Lùi một lượt',false,!s.log.length);
 info=s.log.length+' lượt · '+(s.a===4?'Em đã đong đúng 4 lít!':'Bình nhỏ còn chỗ cho '+(3-s.b)+' lít.');
 }else if(id===28){
 pic=svg(dot(119,92,80,'#89dcc5')+dot(221,92,80,'#ffdb82bc')+txt(88,72,'Chỉ vẽ',14)+txt(170,72,'Cả hai',12)+txt(252,72,'Chỉ hát',14)+txt(88,108,'?',23)+txt(170,108,'?',23)+txt(252,108,'?',23)+txt(170,186,'Ngoài hai vòng · ?',14),'Hai vòng Vẽ và Hát chồng lên nhau')+'<div class="zones">'+['Chỉ vẽ','Cả hai','Chỉ hát','Ngoài hai vòng'].map((t,i)=>'<label>'+t+'<input aria-label="'+t+'" type="number" min="0" max="24" inputmode="numeric"></label>').join('')+'</div>';
 ctl=btn('check','Kiểm tra sơ đồ');info='Thử điền vùng chung trước.';
 }else if(id===29){
 const dist=s.chase?12:60,x=3*s.time,y=dist+(s.chase?2:-2)*s.time;
 const a=22+x*4.9,b=22+y*4.9;
 pic=svg(rect(22,93,294,5,'#8fb1a5')+seq(7,i=>rect(20+i*49,89,3,14,dark)+txt(22+i*49,125,i*10,13))+rect(a,93,b-a,5,'#c87324')+dot(a,80,10,green)+dot(b,109,10,blue)+txt(Math.max(32,a),54,'An →',15)+txt(Math.min(306,b),153,s.chase?'Bình →':'← Bình',15)+txt(170,24,'Cách nhau '+(y-x)+' m',18)+txt(170,181,'Vị trí trên đường chạy (m)',13),'An ở mét '+x+', Bình ở mét '+y);
 ctl=btn('meet','Chạy về phía nhau',!s.chase)+btn('chase','Chạy đuổi nhau',s.chase)+btn('prev','− 1 giây',false,!s.time)+btn('next','+ 1 giây',false,s.time===12)+btn('end','Đến lúc gặp');
 info='Giây '+s.time+' · '+(x===y?'Gặp nhau tại mét '+x+'!':'Còn '+(y-x)+' m. '+(s.time?'Mỗi giây gần thêm '+(s.chase?1:5)+' m.':''));
 }else if(id===30){
 const w=Math.min(61,300/s.n),x=170-w*s.n/2,y=82-w/2;
 pic=svg(seq(s.n,i=>{const c=i===s.n-1?gold:green;return rect(x+w*i,y-3,w,6,c)+rect(x+w*i,y+w-3,w,6,c)+rect(x+w*(i+1)-3,y,6,w,c)})+rect(x-3,y,6,w,s.n===1?gold:green)+txt(170,154,s.n+' ô · '+(3*s.n+1)+' que',20),'Hàng '+s.n+' ô vuông có '+(3*s.n+1)+' que');
 ctl=btn('minus','Bớt một ô',false,s.n===1)+btn('plus','Thêm một ô',false,s.n===12)+btn('ten','Xếp 10 ô');
 info=s.n===1?'Ô đầu tiên cần 4 que.':'4 + '+(s.n-1)+' × 3 = '+(3*s.n+1)+' que. Đếm thử các que vàng nhé.';
 }else if(id===31){
 const [a,b,c,d]=pairs[s.round];
 const bar=(v,n,y,color)=>txt(32,y+26,v+'/'+n,16)+seq(n,i=>rect(62+260*i/n,y,260/n-1,42,i<v?color:'#fff',2));
 pic=svg(bar(a,b,40,green)+bar(c,d,113,gold)+(s.mid?'<path d="M192 24V170" stroke="#69214c" stroke-width="3" stroke-dasharray="5 3"/>'+txt(192,18,'1/2') : ''),'Hai thanh tô '+a+'/'+b+' và '+c+'/'+d);
 ctl=[a+'/'+b,c+'/'+d,'Mốc chưa đủ'].map((t,k)=>btn('v'+k,t,s.guess===k)).join('')+btn('mid',s.mid?'Ẩn vạch giữa':'Bật vạch giữa',s.mid)+btn('pair','Cặp tiếp theo');
 const right=Math.sign(2*a-b)===Math.sign(2*c-d)?2:a*d>c*b?0:1;
 info=s.guess<0?'Chọn phần lớn hơn nếu mốc một nửa giúp em quyết định.':s.guess===right?(right===2?'Đúng! Cả hai đều lớn hơn một nửa. Cần so sánh thêm.':'Đúng! '+(right?c+'/'+d:a+'/'+b)+' lớn hơn. Hãy so từng thanh với vạch giữa.'):'Thử lại. Có thanh nào đúng bằng một nửa không? Cả hai có cùng vượt vạch không?';
 }else{
 const point=(h,r)=>[170+r*Math.sin(h*Math.PI/6),92-r*Math.cos(h*Math.PI/6)];
 const [x,y]=point(9+s.h,49);
 pic=svg(dot(170,92,88,dark)+dot(170,92,83,'white')+seq(12,i=>txt(...point(i+1,68).map((v,j)=>v+j*5),i+1,15))+'<path d="M170 92L'+x+' '+y+'" stroke="'+green+'" stroke-linecap="round" stroke-width="8"/>'+dot(170,92,7,gold),'Kim giờ chỉ '+((8+s.h)%12+1));
 ctl=btn('back','− 1 giờ',false,!s.h)+btn('hour','+ 1 giờ',false,s.h===50)+btn('lap','+ 12 giờ',false,s.h>38);
 info=(s.h===50?'Đủ 50 giờ! ':'')+s.h+' giờ = '+Math.floor(s.h/12)+' vòng và '+s.h%12+' giờ. Kim chỉ số '+((8+s.h)%12+1)+'.';
 }
 $('#picture').innerHTML=pic;$('#controls').innerHTML=ctl;$('#result').textContent=info;
}
function bindVenn(){
 const inputs=Array.from(document.querySelectorAll('.zones input'));
 const labels=document.querySelectorAll('#picture svg text');
 $('#picture').oninput=()=>{
 inputs.forEach((v,i)=>labels[3+i].textContent=(i===3?'Ngoài hai vòng · ':'')+(v.value||'?'));
 $('#result').textContent='Điền đủ bốn vùng rồi kiểm tra nhé.';
 };
 return inputs;
}
function checkVenn(){
 const [a,b,c,d]=Array.from(document.querySelectorAll('.zones input'),v=>v.valueAsNumber);
 $('#result').textContent=![a,b,c,d].every(v=>Number.isInteger(v)&&v>=0&&v<=24)?'Điền số nguyên từ 0 đến 24 vào cả bốn vùng.':b!==5?'Có 5 bạn tham gia cả hai.':a+b!==14?'Cả vòng Vẽ phải có 14 bạn.':c+b!==12?'Cả vòng Hát phải có 12 bạn.':a+b+c+d!==24?'Cộng cả bốn vùng phải được 24.':'Đúng rồi! 9 + 5 + 7 + 3 = 24 bạn.';
}
function act(k){
 if(id===27){
 if(k==='undo'){[s.a,s.b]=s.log.pop();return}
 s.log.push([s.a,s.b]);
 if(k==='A')s.a=5;
 if(k==='B')s.b=3;
 if(k==='a')s.a=0;
 if(k==='b')s.b=0;
 if(k==='ab'){const n=Math.min(s.a,3-s.b);s.a-=n;s.b+=n}
 if(k==='ba'){const n=Math.min(s.b,5-s.a);s.b-=n;s.a+=n}
 }else if(id===29){
 if(k==='meet'||k==='chase'){s.chase=k==='chase';s.time=0}
 else s.time=k==='end'?12:s.time+(k==='next'?1:-1)
 }else if(id===30)s.n=k==='ten'?10:s.n+(k==='plus'?1:-1);
 else if(id===31){
 if(k==='pair'){s.round=(s.round+1)%pairs.length;s.mid=false;s.guess=-1}
 else if(k==='mid')s.mid=!s.mid;
 else{s.guess=+k[1];s.mid=true}
 }else s.h+=k==='hour'?1:k==='lap'?12:-1;
}
$('#lab').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='again'){start();if(id===28)bindVenn();return}
 const k=b.dataset.f;if(k==='check'){checkVenn();return}
 act(k);draw();
 ($('#lab [data-f="'+k+'"]:not(:disabled)')||$('#lab button:not(:disabled)'))?.focus({preventScroll:true});
};
start();
if(id===28)bindVenn();
