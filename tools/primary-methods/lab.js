const $=s=>document.querySelector(s),id=Number(document.body.dataset.id);
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=s=>'<svg viewBox="0 0 360 156" aria-hidden="true">'+s+'</svg>';
const dot=(x,y,c,r=6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+c+'"/>';
const label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#133e38" font-size="15" font-weight="700">'+s+'</text>';
const gold='#eaa328',jade='#16836b';
let state;
function reset(){state={n:0,set:new Set(),a:true,b:true,loop:false,cut:5,msg:''};draw()}
function draw(sliding=false){
 const {n,set,a,b,loop,cut,msg}=state;
 let picture='',controls='',result='';
 const button=(t,k,on)=>'<button data-k="'+k+'" '+(on==null?'':'aria-pressed="'+on+'"')+'>'+t+'</button>';
 switch(id){
 case 0:{
 const basket=(x,m,c)=>box(x,15,155,107,'#fff')+repeat(m,i=>dot(x+14+i%8*18,32+Math.floor(i/8)*23,c,7))+label(x+77,146,m+' hạt');
 picture=svg(basket(12,28+n,jade)+basket(193,17-n,gold));
 controls=button('← Chuyển 1 hạt','plus')+button('Trả lại 1 hạt →','minus');
 result=(28+n)+' + '+(17-n)+' = 45. '+(n===2?'Đã tròn chục! Em vẫn có đủ 45 hạt.':n>2?'Em vừa đi qua 30. Thử trả lại.':'Giỏ trái cần thêm '+(2-n)+' hạt để đủ 30.');break}
 case 1:{
 const tree=(x,y)=>box(x-2,y-17,4,18,'#855432')+dot(x,y-20,jade,11)+dot(x-3,y-23,'#70bd79',6);
 const total=loop?6:5+Number(a)+Number(b);
 picture=svg(loop?'<ellipse cx="180" cy="88" rx="56" ry="56" fill="none" stroke="#ba9960" stroke-width="4"/>'+repeat(6,i=>tree(180+56*Math.cos(i*Math.PI/3),88+56*Math.sin(i*Math.PI/3)))+label(180,92,'30 m'):box(24,94,312,4,'#ba9960')+repeat(7,i=>dot(24+52*i,96,'#884b23',4)+((i===0?!a:i===6?!b:false)?'':tree(24+52*i,93)))+repeat(6,i=>label(50+52*i,122,'5 m')));
 controls=button('Đường thẳng','line',!loop)+button('Vòng kín','loop',loop)+(loop?'':button('Cây đầu','a',a)+button('Cây cuối','b',b));
 result='6 khoảng · '+total+' cây. '+(loop?'Cây cuối trùng cây đầu.':'Có '+(total-5)+' cây ở hai đầu.');break}
 case 2:{
 picture='<div class="animals">'+repeat(10,i=>button('<span aria-hidden="true">'+(set.has(i)?'🐇':'🐔')+'</span><span class="sr">Con '+(i+1)+(set.has(i)?' thỏ':' gà')+'</span>',i,set.has(i)))+'</div>';
 const d=8-set.size*2;
 result=(10-set.size)+' gà + '+set.size+' thỏ · '+(28-d)+' chân. '+(d===0?'Đủ rồi! Mỗi lần đổi gà thành thỏ, đàn có thêm 2 chân.':(d>0?'Thiếu ':'Thừa ')+Math.abs(d)+' chân.');break}
 case 3:{
 const v=[9,14,42,36],ops=['+ 5','× 3','− 6'];
 picture=svg(repeat(4,i=>dot(39+94*i,80,i<3-n?'#fff':'#ffdb71',27)+label(39+94*i,85,i<3-n?'?':v[i])+(i<3?label(86+94*i,42,ops[i])+label(86+94*i,85,'→'):'')));
 controls=n<3?['− 5','+ 6','× 3','÷ 3','− 6','+ 5'].map((x,i)=>button(x,i)).join(''):'';
 result=n===3?'Đúng! Số ban đầu là 9. Chạy xuôi để kiểm tra.':msg||'Em đang ở số '+v[3-n]+'. Phép nào hoàn tác bước '+ops[2-n]+'?';break}
 case 4:case 5:{
 const rows=id===4?8/(2**n):7,cols=id===4?5*2**n:16,w=Math.min(16,310/cols,118/rows);
 picture=svg(repeat(rows*cols,i=>{const r=Math.floor(i/cols),c=i%cols;return box(180-cols*w/2+c*w,68-rows*w/2+r*w,w-1.6,w-1.6,(id===4?(n?c<cols/2:r%2===0):c<cut)?jade:gold)})+label(180,149,rows+' hàng × '+cols+' cột'));
 controls=id===4?button('Ghép hàng','join')+button('Tách hàng','split'):'<label>Cắt sau cột '+cut+' <input aria-label="Cột chia" type="range" min="1" max="15" value="'+cut+'"></label>';
 result=id===4?rows+' × '+cols+' = 40 viên. '+(n===2?'Đã ghép hai lần. Thử tách lại nhé!':n?'Đã có 10 cột!':'Hãy ghép hai hàng thành một.'): '7 × '+cut+' + 7 × '+(16-cut)+' = '+7*cut+' + '+7*(16-cut)+' = 112 ô.'+(cut===8?' Hai mảnh bằng nhau!':cut===10?' Đã tách được một chục cột!':'');break}
 case 6:{
 const fruit=['Dâu','Xoài','Nho'],ice=['Vani','Ca cao','Bạc hà'];
 picture='<div class="pairs"><span></span>'+fruit.map(x=>'<b>'+x+'</b>').join('')+repeat(3,r=>'<b>'+ice[r]+'</b>'+repeat(3,c=>button('<span class="sr">'+ice[r]+' và '+fruit[c]+'</span>'+(set.has(r*3+c)?'✓':'＋'),r*3+c,set.has(r*3+c))))+'</div>';
 result='Đã ghép '+set.size+' cặp. '+(set.size===9?'Kín cả bảng! Mỗi ô ứng với đúng một cặp.':'Chạm lại để bỏ một cặp.');break}
 case 7:{
 const tests=[x=>x%2,x=>x>20,x=>x%3===0,x=>x<25],keep=x=>[...set].every(i=>tests[i](x));
 const left=Array.from({length:20},(_,i)=>11+i).filter(keep);
 picture='<div class="numbers">'+repeat(20,i=>keep(i+11)?'<b>'+(i+11)+'</b>':'<del>'+(i+11)+'</del>')+'</div>';
 controls=['Số lẻ','Lớn hơn 20','Chia hết cho 3','Nhỏ hơn 25'].map((x,i)=>button(x,i,set.has(i))).join('');
 result='Còn '+left.length+' số.'+(left.length===1?' Tìm thấy 21! Tắt thử một điều kiện.':'');break}
 }
 $('#picture').innerHTML=picture;
 if(!sliding)$('#controls').innerHTML=controls;
 else $('#controls label').firstChild.nodeValue='Cắt sau cột '+cut+' ';
 $('#result').textContent=result;
}
$('#lab').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='again'){reset();return}
 const k=b.dataset.k,i=Number(k),s=state;
 if([2,6,7].includes(id)){if(s.set.has(i))s.set.delete(i);else s.set.add(i)}
 if(id===0)s.n=Math.max(0,Math.min(4,s.n+(k==='plus'?1:-1)));
 if(id===1){if(k==='loop'||k==='line')s.loop=k==='loop';else s[k]=!s[k]}
 if(id===3){if(i===[1,3,0][s.n]){s.n++;s.msg=''}else s.msg='Thử lại. Em cần đảo phép '+['− 6','× 3','+ 5'][s.n]+'.'}
 if(id===4)s.n=Math.max(0,Math.min(2,s.n+(k==='join'?1:-1)));
 draw();document.querySelector('[data-k="'+k+'"]')?.focus({preventScroll:true});
};
$('#lab').oninput=e=>{state.cut=Number(e.target.value);draw(true)};
reset();
const stars=new Set();
document.querySelectorAll('form').forEach((f,i)=>{
 const out=f.querySelector('output'),a=f.dataset.answer;
 f.onsubmit=e=>{e.preventDefault();const right=f.querySelector('input').valueAsNumber===Number(a);
 if(right)stars.add(i);
 out.textContent=right?'★ Đúng rồi! '+f.dataset.solution:'Thử lại nhé. '+f.dataset.hint;
 $('#score').textContent=stars.size+' / 3 ★';
 if(stars.size===3){try{localStorage.setItem('lm.method.'+id,'done')}catch{}}
 };
 f.querySelector('input').oninput=()=>out.textContent='';
});
