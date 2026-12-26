const $=q=>document.querySelector(q),id=Number(document.body.dataset.id);
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const btn=(k,t,on=false,off=false)=>'<button data-do="'+k+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+t+'</button>';
const L='ABCDEF',groups=['1 2 3','4 5 6','7 8 9'],ds=[2,3,4,6,12];
const house=['AB','BC','CD','AD','AC','BD','CE','DE'];
const xy=id===19?[[40,217],[200,217],[200,86],[40,86],[120,23]]:[[120,24],[202,72],[202,168],[120,216],[38,168],[38,72]];
const pair=(a,b)=>[a,b].sort().join('');
let s;
function reset(){
 s={pick:null,used:[],msg:'',secret:Math.floor(Math.random()*9),stage:0,options:[0,1,2],cols:[3,5,7,9],path:[],turn:0};draw();
}
function balance(){
 const [a,b]=s.used,hit=s.stage? s.secret:Math.floor(s.secret/3);
 const tilt=a==null||b==null?0:a===hit?-1:b===hit?1:0;
 const name=v=>v==null?'?':s.stage?String(v+1):groups[v];
 const pan=(x,y,k)=>'<path d="M'+x+' '+y+'l-50 62h100z" fill="none" stroke="#35675e" stroke-width="2"/><rect x="'+(x-55)+'" y="'+(y+40)+'" width="110" height="33" rx="13" fill="#ffda67"/><text x="'+x+'" y="'+(y+62)+'" text-anchor="middle" font-weight="bold">'+name(k)+'</text>';
 return '<svg viewBox="0 0 320 154" width="100%" aria-hidden="true"><path d="M160 41L124 145H196Z" fill="#257c68"/><path stroke="#153e37" stroke-width="7" d="M70 '+(41-tilt*21)+'L250 '+(41+tilt*21)+'"/>'+pan(70,41-tilt*21,a)+pan(250,41+tilt*21,b)+'<circle cx="160" cy="41" r="8" fill="#ffc944"/></svg>';
}
function graph(){
 const line=(edge,c,w)=>{const [[x,y],[u,v]]=edge.split('').map(k=>xy[L.indexOf(k)]);return '<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'"/>'};
 const current=id===19?s.path.at(-1):s.pick;
 return '<div class="net"><svg viewBox="0 0 240 240">'+(id===19?house.map(k=>line(k,'#91adab',3)).join(''):'')+s.used.map(k=>line(k,'#16715d',id===19?6:2)).join('')+'</svg>'+xy.map(([x,y],i)=>'<div style="left:'+x/2.4+'%;top:'+y/2.4+'%">'+btn(L[i],L[i],current===L[i])+'</div>').join('')+'</div>';
}
function draw(){
 let pic='',ctrl='',info='';
 if(id===15){
 const ready=s.used.length===2,choose=s.stage===1&&ready;
 pic=balance();
 ctrl=s.options.map(k=>btn(k,(ready?(choose?'Chọn bi ':'Chọn nhóm '):'')+(s.stage?k+1:L[k]+' ('+groups[k]+')'),s.used.includes(k),s.done)).join('');
 info=s.msg||(ready?'Quan sát cân rồi chọn '+(s.stage?'viên nặng.':'nhóm chứa viên nặng.'):'Lần '+(s.stage+1)+' · Chọn '+(2-s.used.length)+(s.stage?' viên':' nhóm')+' để đặt lên cân.');
 }else if(id===16){
 const cells=s.used.flatMap(k=>Array(12/k).fill(k));
 pic='<div class="strip">'+seq(12,i=>'<span class="piece p'+cells[i]+'"></span>')+'</div><b>'+(s.used.map(k=>'1/'+k).join(' + ')||'0')+' = '+cells.length+'/12</b>';
 ctrl=ds.map(k=>btn(k,'1/'+k,s.used.includes(k))).join('');
 info=s.msg||(cells.length===12?'Vừa khít! Ba mảnh ghép thành một thanh.':'Còn thiếu '+(12-cells.length)+' ô.'+(s.used.length===3?' Chạm một mảnh để đổi.':''));
 }else if(id===17){
 pic='<div class="towers">'+s.cols.map((n,k)=>btn(k,'<span>'+seq(12,j=>'<i class="'+(12-j<=n?'solid':'')+'"></i>')+'</span>'+L[k]+' · '+n,s.pick===k)).join('')+'</div>';
 info=s.msg||(s.cols.every(n=>n===6)?'Đã san đều! Mỗi tháp có 6 khối.':s.pick==null?'Vạch vàng là mốc 5. Chọn tháp cho một khối.':'Chọn tháp nhận một khối từ '+L[s.pick]+'.');
 }else if(id===18){
 pic=graph();
 ctrl=btn('all','Nối các cặp còn thiếu');
 info=(s.msg||'')+'Đã có '+s.used.length+' cái bắt tay. '+(s.used.length===15?'Mỗi bạn đã bắt tay đủ 5 bạn.':s.pick?'Chọn bạn bắt tay với '+s.pick+'.':'');
 }else if(id===19){
 pic=graph()+'<b>'+(s.path.join(' → ')||'Chọn điểm đầu')+'</b>';
 ctrl=btn('undo','Lùi một bước',false,!s.path.length);
 const last=s.path.at(-1);
 info=s.used.length===8?'Đủ 8 đoạn, không lặp nét!':s.msg||(last&&!house.some(e=>e.includes(last)&&!s.used.includes(e))?'Hết lối đi. Lùi lại thử đường khác nhé.':'Còn '+(8-s.used.length)+' đoạn.');
 }else{
 pic='<div class="flips">'+seq(6,i=>btn(i,(i+1)+'<br>'+(s.used.includes(i)?'Sấp':'Ngửa'),s.pick===i))+'</div>';
 info='Lượt '+s.turn+' · '+s.used.length+' đồng sấp. '+(s.pick===null?'Chọn một cặp để lật.':'Chọn thêm một đồng khác.');
 }
 $('#picture').innerHTML=pic;
 if(id===20)document.querySelectorAll('.flips button').forEach((b,k)=>b.classList.toggle('down',s.used.includes(k)));$('#controls').innerHTML=ctrl;$('#result').textContent=info;
}
function act(key){
 const k=Number(key);s.msg='';
 if(id===15){
 if(s.done)return;
 if(s.used.length<2){
 if(s.used.includes(k))s.used=[];else s.used.push(k);
 if(s.used.length===2){
 const h=s.stage?s.secret:Math.floor(s.secret/3);
 s.msg=(s.used.includes(h)?(s.used[0]===h?'Bên trái':'Bên phải')+' nặng hơn. ':'Cân thăng bằng. ')+'Chọn '+(s.stage?'viên nặng.':'nhóm có viên nặng.');
 }
 }else if(k!==(s.stage?s.secret:Math.floor(s.secret/3)))s.msg='Xem lại hai đĩa. Nếu cân bằng, hãy chọn bên ngoài cân. Nếu không, chọn bên thấp hơn.';
 else if(!s.stage){s.options=[3*k,3*k+1,3*k+2];s.stage=1;s.used=[]}
 else{s.done=true;s.msg='Đúng! Viên '+(k+1)+' nặng hơn. Em chỉ cần 2 lần cân.'}
 }else if(id===16){
 if(s.used.includes(k))s.used=s.used.filter(v=>v!==k);
 else if(s.used.length===3)s.msg='Đã đủ 3 mảnh. Em thử bỏ một mảnh trước nhé.';
 else if(s.used.reduce((n,v)=>n+12/v,12/k)>12)s.msg='Mảnh này dài hơn chỗ còn trống. Thử một mảnh ngắn hơn.';
 else s.used.push(k);
 }else if(id===17){
 if(s.pick===null){if(s.cols[k])s.pick=k;else s.msg='Tháp trống rồi. Hãy chọn tháp khác.'}
 else if(s.pick===k)s.pick=null;
 else if(s.cols[k]===12)s.msg='Tháp này đã đầy. Hãy chọn tháp khác.';
 else{s.cols[s.pick]--;s.cols[k]++;s.pick=null}
 }else if(id===18){
 if(key==='all'){for(let a of L)for(let b of L)if(a<b&&!s.used.includes(a+b))s.used.push(a+b);s.pick=null}
 else if(!s.pick)s.pick=key;
 else{const p=pair(s.pick,key);if(s.pick!==key){if(s.used.includes(p))s.msg='Đôi này đã bắt tay rồi. ';else s.used.push(p)}s.pick=null}
 }else if(id===19){
 if(key==='undo'){s.path.pop();s.used.pop()}
 else if(!s.path.length)s.path.push(key);
 else{let edge=pair(s.path.at(-1),key);
 if(!house.includes(edge))s.msg='Chọn một điểm có đường nối trực tiếp nhé.';
 else if(s.used.includes(edge))s.msg='Đoạn này em đã đi qua rồi.';
 else{s.used.push(edge);s.path.push(key)}}
 }else if(s.pick===null)s.pick=k;
 else if(s.pick===k)s.pick=null;
 else{for(let v of [s.pick,k]){if(s.used.includes(v))s.used=s.used.filter(j=>j!==v);else s.used.push(v)}s.pick=null;s.turn++}
}
$('#lab').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='again'){reset();return}
 const key=b.dataset.do;act(key);draw();
 ($('#lab [data-do="'+key+'"]:not(:disabled)')||$('#lab button:not(:disabled)'))?.focus({preventScroll:true});
};
reset();
