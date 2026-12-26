const $=s=>document.querySelector(s),id=Number(document.body.dataset.id);
const series=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function btn(k,t,on=false,extra=''){
 return '<button type="button" data-action="'+k+'" class="'+(on?'chosen':'')+'" '+extra+'>'+t+'</button>';
}
let s;
function reset(){
 s={n:12,pick:0,pairs:[],msg:'',kids:4,balls:[],rows:1,block:-1,paint:false,top:false,start:-1,tiles:[],left:15,history:[]};render();
}
function render(){
 let pic='',ctrl='',info='';
 if(id===9){
 const sum=s.n+1,mid=s.n===11?6:0;
 pic='<div class="tiles six">'+series(s.n,i=>{let v=i+1;return s.pairs.flat().includes(v)?'<span>✓</span>':btn(v,v,s.pick===v)})+'</div><div class="tags">'+s.pairs.map(p=>'<b>'+p.join(' + ')+' = '+sum+'</b>').join('')+'</div>';
 ctrl=btn('even','1 đến 12',!mid)+btn('odd','1 đến 11',!!mid);
 info=s.pairs.length===Math.floor(s.n/2)?s.pairs.length+' × '+sum+(mid?' + 6':'')+' = '+s.n*sum/2+'. '+(mid?'Số 6 đứng một mình.':'Mọi số đều đã có đôi!'):s.msg||'Tìm các cặp có tổng '+sum+'. Đã ghép '+s.pairs.length+' cặp.';

 }
 if(id===10){
 const a=s.kids*3+4,b=s.kids*5-8;
 pic=[[a,'3 × '+s.kids+' + 4'],[b,'5 × '+s.kids+' − 8']].map(([v,t])=>'<div class="barline"><b>'+t+' = '+v+' chiếc</b><div style="width:'+v/42*100+'%">'+series(v,()=>'<i></i>')+'</div></div>').join('');
 ctrl=btn('less','− 1 bạn',false,s.kids===2?'disabled':'')+'<b>'+s.kids+' bạn</b>'+btn('more','+ 1 bạn',false,s.kids===10?'disabled':'');
 info=a===b?'Hai cách chia cùng cho 22 bánh. Có 6 bạn!':'Hai dự đoán lệch '+Math.abs(a-b)+' bánh. Thử làm cho hai thanh dài bằng nhau.';
 }
 if(id===11){
 const bins=[0,1,2].map(k=>s.balls.filter(v=>v===k).length);
 pic='<div class="bins">'+bins.map((n,k)=>btn(k,'Hộp '+(k+1)+'<span>'+series(n,()=>'<i></i>')+'</span>'+n+' viên',n>=3,s.balls.length===7?'disabled':'')).join('')+'</div>';
 ctrl=btn('undo','Lùi một bước',false,!s.balls.length?'disabled':'');
 info='Đã đặt '+s.balls.length+' / 7. '+(Math.max(...bins)>=3?(s.balls.length===7?'Có hộp chứa ít nhất 3 viên. Em có tìm được cách nào tránh điều đó không?':'Đã có hộp đạt 3 viên. Thử chia đều hơn.'):'Chưa hộp nào có 3 viên.');
 }
 if(id===12){
 const ways=[];
 pic='<div class="tiles gridpath">'+series(12,k=>{
 ways[k]=k===s.block?0:k===0?1:(k%4?ways[k-1]:0)+(ways[k-4]||0);
 const shown=k<4*s.rows;
 const val=k===s.block?'×':shown?ways[k]:'?';
 return btn(k,(k===0?'A · ':k===11?'B · ':'')+val,k===s.block,(k===0||k===11?'disabled ':'')+'aria-label="Hàng '+(1+Math.floor(k/4))+' cột '+(1+k%4)+', '+val+'"')})+'</div>';
 ctrl=btn('step',s.rows===3?'Ẩn hai hàng':'Mở hàng tiếp')+btn('clear','Thông đường');
 info=s.rows===3?'Có '+ways[11]+' đường đến B. '+(s.block<0?'Chạm một điểm để chặn.':'Mất '+(10-ways[11])+' đường. Chạm lại để mở.'):'Đã mở '+s.rows+' / 3 hàng. Cộng từ trái và trên xuống.';
 }
 if(id===13){
 const hole=[0,s.top?3:15],free=[0,0];
 pic='<div class="tiles chess">'+series(16,k=>{
 if(hole.includes(k))return '<span>×</span>';
 const t=s.tiles.findIndex(p=>p.includes(k)),color=(k+Math.floor(k/4))%2;
 if(t<0)free[color]++;
 return '<div class="'+(s.paint?(color?'yellow':'green'):'')+'">'+btn(k,t>=0?'◆ '+(t+1):s.start===k?'●':'·',s.start===k,'aria-label="Ô '+(k+1)+(s.paint?(color?' vàng':' xanh'):'')+(t>=0?', quân '+(t+1):'')+'"')+'</div>'})+'</div>';
 ctrl=btn('paint',s.paint?'Ẩn màu':'Tô hai màu',s.paint)+btn('swap',s.top?'Bỏ góc đối diện':'Bỏ hai góc trên');
 info=(s.tiles.length===7?'Đã lát kín! ':s.msg||'Đã đặt '+s.tiles.length+' quân. ')+(s.paint?'Còn '+free[0]+' xanh, '+free[1]+' vàng.':'Còn '+(14-s.tiles.length*2)+' ô.');
 }
 if(id===14){
 pic='<div class="rocks">'+series(15,k=>'<i class="'+(k<s.left?'':'gone')+'"></i>')+'</div><div class="tags">'+s.history.map(t=>'<b>'+t+'</b>').join('')+'</div>';
 ctrl=series(Math.min(3,s.left),k=>btn(k+1,'Lấy '+(k+1)));
 info=s.left?'Còn '+s.left+' viên. Đến lượt em.':s.msg;
 }
 $('#picture').innerHTML=pic;$('#controls').innerHTML=ctrl;$('#result').textContent=info;
}
$('#lab').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='again'){reset();return}
 const key=b.dataset.action,k=Number(key);
 if(id===9){
 if(key==='even'||key==='odd'){s.n=key==='even'?12:11;s.pick=0;s.pairs=[];s.msg=''}
 else if(s.pairs.length===Math.floor(s.n/2))return;
 else if(!s.pick||s.pick===k){s.pick=s.pick?0:k;s.msg=''}
 else if(s.pick+k===s.n+1){s.pairs.push([s.pick,k]);s.pick=0;s.msg=''}
 else s.msg=s.pick+' + '+k+' = '+(s.pick+k)+'. Tìm bạn khác cho '+s.pick+' để được '+(s.n+1)+'.';
 }
 if(id===10)s.kids+=key==='more'?1:-1;
 if(id===11){if(key==='undo')s.balls.pop();else s.balls.push(k)}
 if(id===12){if(key==='step')s.rows=s.rows%3+1;else{s.block=key==='clear'||s.block===k?-1:k;s.rows=3}}
 if(id===13){
 s.msg='';
 if(key==='swap'){s.top=!s.top;s.tiles=[];s.start=-1}
 else if(key==='paint')s.paint=!s.paint;
 else if(s.tiles.some(p=>p.includes(k))){s.tiles=s.tiles.filter(p=>!p.includes(k));s.start=-1}
 else if(s.start===k)s.start=-1;
 else if(s.start===-1)s.start=k;
 else if(Math.abs(k%4-s.start%4)+Math.abs(Math.floor(k/4)-Math.floor(s.start/4))===1){s.tiles.push([s.start,k]);s.start=-1}
 else s.msg='Hai ô phải chung cạnh. ';
 }
 if(id===14){
 s.left-=k;s.history.push('Em −'+k+' → '+s.left);
 if(!s.left)s.msg='Em thắng! Em đã để lại cho máy những số nào? Chúng có cùng chia hết cho 4 không?';
 else{const m=s.left%4||1+Math.floor(Math.random()*3);s.left-=m;s.history.push('Máy −'+m+' → '+s.left);if(!s.left)s.msg='Máy thắng. Lần sau hãy để lại 12, 8 rồi 4 viên.'}
 }
 render();($('#lab [data-action="'+key+'"]:not(:disabled)')||$('#lab button:not(:disabled)'))?.focus({preventScroll:true});
};
reset();
