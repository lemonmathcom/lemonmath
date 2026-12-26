const $=q=>document.querySelector(q),id=+document.body.dataset.id;
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const btn=(key,t,on=false,off=false)=>'<button data-w="'+key+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+t+'</button>';
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const names=['Tròn','Vuông','Tam giác'],symbols=['●','■','▲'];
let s;
function start(n=id===21?3:2){
 s={n,rods:[Array.from({length:n},(_,k)=>n-k),[],[]],moves:[],pick:-1,msg:'',cut:false,slant:2,nums:[8,0,6,0,0,0,4,0,2],f:[],pond:'G'.repeat(n)+'_'+'Y'.repeat(n),hop:0,target:25,opened:1,guess:-1};draw()
}
function legal(k){
 const i=s.pond.indexOf('_'),d=s.pond[k]==='G'?1:-1;
 return k!==i&&(k+d===i||(k+2*d===i&&s.pond[k+d]!==s.pond[k]))
}
function draw(){
 let pic='',controls='',result='';
 const undo=btn('undo','Lùi một lượt',false,!s.moves.length);
 if(id===21){
 pic='<div class="poles">'+s.rods.map((r,k)=>btn(k,'<span>'+r.map(v=>'<i style="width:'+(22+v*19)+'%">'+v+'</i>').join('')+'</span>'+'ABC'[k],s.pick===k)).join('')+'</div>';
 controls=[2,3,4].map(n=>btn('size'+n,n+' đĩa',n===s.n)).join('')+undo;
 result=s.moves.length+' lượt · '+(s.rods[2].length===s.n?(s.moves.length===2**s.n-1?'Đã tới C với ít lượt nhất!':'Đã tới C! Thử lại với ít lượt hơn nhé.'):(s.pick<0?'Chọn cọc có đĩa để chuyển.':'Chọn cọc nhận đĩa.'));
 }else if(id===22){
 const d=s.slant*26,x=24+d,tx=s.cut?156:0;
 pic='<svg viewBox="0 0 320 182" role="img" aria-label="Đáy 6 cm, cao 4 cm"><polygon points="'+x+',26 '+(x+156)+',26 180,130 '+x+',130" fill="#65c6ad"/><polygon points="24,130 '+x+',26 '+x+',130" fill="#ffce57" transform="translate('+tx+' 0)"/><path stroke="#315d55" stroke-opacity=".38" fill="none" d="'+seq(11,j=>'M'+(24+26*j)+' 26v104')+seq(5,j=>'M24 '+(26+26*j)+'h260')+'"/><path d="M'+x+' 26v104" stroke="#174a3e" stroke-width="2" stroke-dasharray="4 3"/><g fill="#123d35" font-weight="bold"><text x="'+(78+(s.cut?d:0))+'" y="155">6 cm</text><text x="'+(x+5)+'" y="80">4 cm</text></g></svg>';
 controls=btn('less','Bớt nghiêng',false,s.slant===1)+btn('more','Nghiêng thêm',false,s.slant===4)+btn('cut',s.cut?'Trả mảnh về trái':'Ghép sang phải',s.cut);
 result=s.cut?'4 hàng × 6 ô = 24 cm². Mảnh vàng vừa khít!':'Cạnh trên lệch '+s.slant+' ô. Em đoán có bao nhiêu ô vuông tất cả?';
 }else if(id===23){
 const sums=lines.map(row=>row.reduce((a,k)=>a+s.nums[k],0));
 const value=i=>'<b class="'+(sums[i]===15?'ok':'')+'">'+sums[i]+'</b>';
 pic='<div class="magic">'+seq(9,k=>btn('p'+k,s.nums[k]||'?',s.pick===k,k%2===0&&k!==4)+(k%3===2?value((k-2)/3):''))+[3,4,5].map(value).join('')+'</div><div>Hai đường chéo ↘ '+sums[6]+' · ↙ '+sums[7]+'</div>';
 controls=seq(9,k=>btn('v'+(k+1),k+1,false,s.nums.includes(k+1)))+btn('erase','Xóa ô');
 result=sums.every(v=>v===15)?'Cả 8 tổng đều bằng 15!':s.pick<0?'Chọn một ô. Các số bên ngoài là tổng tạm tính.':'Chọn số cho ô đã đánh dấu.';
 }else if(id===24){
 const gone=n=>n===1||s.f.some(p=>p!==n&&n%p===0);
 let count=0;
 pic='<div class="primes">'+seq(30,i=>{const n=i+1;if(!gone(n))count++;return gone(n)?'<del>'+n+'</del>':'<b>'+n+'</b>'})+'</div>';
 controls=[2,3,5].map(p=>btn(p,'Sàng theo '+p,s.f.includes(p),s.f.includes(p))).join('');
 result='Còn '+count+' số. '+(s.f.length===3?'Đây là 10 số nguyên tố từ 1 đến 30.':'Mỗi lượt, giữ lại chính số dùng để sàng.');
 }else if(id===25){
 pic='<div class="pond">'+seq(s.pond.length,k=>btn(k,s.pond[k]==='_'?'○':s.pond[k]==='G'?'→':'←',false,s.pond[k]==='_'))+'</div>';
 controls=[1,2,3].map(n=>btn('size'+n,n+' mỗi bên',n===s.n)).join('')+undo;
 result=s.moves.length+' lượt · '+s.hop+' cú nhảy · '+(s.moves.length-s.hop)+' bước ngắn. '+(s.pond==='Y'.repeat(s.n)+'_'+'G'.repeat(s.n)?'Đã đổi bên!':Array.from(s.pond,(_,k)=>k).some(legal)?'':'Mắc kẹt rồi. Em thử lùi một lượt nhé.');
 }else{
 let pos=0,answer=-1;
 pic='<b>Tìm hạt thứ '+s.target+'</b>'+seq(s.opened,k=>'<div class="strand">'+seq(3*(k+1),j=>{pos++;const shape=Math.floor(j/(k+1));if(pos===s.target)answer=shape;return '<span class="shape'+shape+(pos===s.target?' found':'')+'">'+symbols[shape]+'<small>'+pos+'</small></span>'})+'</div>');
 controls=names.map((v,k)=>btn('g'+k,v,s.guess===k)).join('')+btn('open','Mở nhóm tiếp',false,s.opened===5)+btn('next','Đổi vị trí');
 result=answer<0?'Đã xâu '+pos+' hạt. Em thử đoán trước khi mở tiếp nhé.':s.guess===answer?'Đúng! Hạt '+s.target+' có hình '+names[answer].toLowerCase()+'.':s.guess<0?'Nhìn hạt được đánh dấu và chọn hình.':'Thử nhìn lại hạt số '+s.target+' nhé.';
 }
 $('#picture').innerHTML=pic;
 if(id===25)document.querySelectorAll('.pond button').forEach((b,k)=>{b.classList.toggle('gold',s.pond[k]==='Y');b.setAttribute('aria-label','Ô '+(k+1)+(s.pond[k]==='Y'?' vàng đi trái':s.pond[k]==='G'?' xanh đi phải':' trống'))});$('#controls').innerHTML=controls;$('#result').textContent=s.msg||result;
}
function act(key){
 const k=Number(key);s.msg='';
 if(key.startsWith('size')){start(+key.slice(-1));return}
 if(id===21){
 if(key==='undo'){s.rods=s.moves.pop();s.pick=-1}
 else if(s.pick===k)s.pick=-1;
 else if(s.pick<0){if(s.rods[k].length)s.pick=k;else s.msg='Cọc trống rồi. Chọn cọc có đĩa nhé.'}
 else if(s.rods[k].at(-1)<s.rods[s.pick].at(-1))s.msg='Đĩa dưới nhỏ hơn. Em hãy chọn cọc khác.';
 else{s.moves.push(s.rods.map(r=>r.slice()));s.rods[k].push(s.rods[s.pick].pop());s.pick=-1}
 }else if(id===22){
 if(key==='cut')s.cut=!s.cut;else{s.slant+=key==='more'?1:-1;s.cut=false}
 }else if(id===23){
 if(key[0]==='p')s.pick=+key[1];
 else if(s.pick<0)s.msg='Chọn một ô trong bảng trước nhé.';
 else{s.nums[s.pick]=key==='erase'?0:+key[1];s.pick=-1}
 }else if(id===24)s.f.push(k);
 else if(id===25){
 if(key==='undo'){[s.pond,s.hop]=s.moves.pop();return}
 if(!legal(k)){s.msg='Chỉ tiến một ô hoặc nhảy qua một bạn khác màu vào ô trống.';return}
 s.moves.push([s.pond,s.hop]);
 const a=s.pond.split(''),to=a.indexOf('_');if(Math.abs(to-k)===2)s.hop++;
 a[to]=a[k];a[k]='_';s.pond=a.join('');
 }else if(key==='open')s.opened++;
 else if(key==='next'){s.target=4+(s.target-4+17)%42;s.opened=1;s.guess=-1}
 else s.guess=Number(key[1]);
}
$('#lab').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='again'){start();return}
 const key=b.dataset.w;act(key);draw();
 ($('#lab [data-w="'+key+'"]:not(:disabled)')||$('#lab button:not(:disabled)'))?.focus({preventScroll:true})
};
start();
