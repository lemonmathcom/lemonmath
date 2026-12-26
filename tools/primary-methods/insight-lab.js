const $=q=>document.querySelector(q),id=+document.body.dataset.id;
const many=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
const btn=(k,t,on=false,off=false)=>'<button data-m="'+k+'" aria-pressed="'+on+'" '+(off?'disabled':'')+'>'+t+'</button>';
const g='#147962',b='#465eaa',y='#ffcd61',d='#153f38',pale='#dce9e3',red='#ad452d';
const svg=(s,alt,h=196)=>'<svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+alt+'">'+s+'</svg>';
const textAt=(x,z,t,size=15,c=d)=>'<text x="'+x+'" y="'+z+'" fill="'+c+'" font-size="'+size+'" font-weight="700" text-anchor="middle">'+t+'</text>';
const rect=(x,z,w,h,c,r=4)=>'<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const dot=(x,z,r,c)=>'<circle cx="'+x+'" cy="'+z+'" r="'+r+'" fill="'+c+'"/>';
const line=(x,z,u,v,c,w=2)=>'<line x1="'+x+'" y1="'+z+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const polygon=(points,c)=>'<polygon points="'+points+'" fill="'+c+'" stroke="white" stroke-width="0.7"/>';
let s;
function reset(){
 s={move:false,n:0,x:[],y:[],found:[],note:'',size:4,layer:0,filter:2,players:13,rounds:[],path:'',seen:[],width:6,cell:7,v:false,h:false};
 draw()
}
function cube(n,level){
 const w=68/n,h=32/n,u=72/n;
 let out='';
 for(let k=n-1;k>=level;k--)for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 const x=85+(i-j)*w,z=28+(i+j)*h+k*u,t=k===level;
 const xy=(a,l)=>[x+a,z+l].join(',');
 out+=polygon([xy(0,0),xy(w,h),xy(0,2*h),xy(-w,h)].join(' '),t?y:'#badfce');
 if(j===n-1)out+=polygon([xy(-w,h),xy(0,2*h),xy(0,2*h+u),xy(-w,h+u)].join(' '),t?'#db9531':g);
 if(i===n-1)out+=polygon([xy(w,h),xy(0,2*h),xy(0,2*h+u),xy(w,h+u)].join(' '),t?'#bd7422':b);
 }
 return out;
}
function draw(){
 let pic='',controls='',info='';
 if(id===39){
 const a=21-s.n,f=13+(s.move?s.n:0);
 pic=svg([a,f].map((v,i)=>textAt(20,57+66*i,i?'B':'A',18)+rect(40,29+66*i,v*13,40,i?b:g)+many(v,k=>dot(47+k*13,49+66*i,5,y))).join('')+textAt(170,174,'Hai giỏ còn '+(a+f)+' quả · Chênh '+(a-f)+' quả'),'A hơn B '+(a-f)+' quả');
 controls=btn('remove','Cất riêng',!s.move)+btn('transfer','Chuyển sang B',s.move)+btn('step',s.move?'Chuyển 1 quả':'Cất 1 quả',false,a===f)+btn('undo','Lùi một bước',false,!s.n);
 info=a===f?'Đã bằng nhau! Mỗi giỏ có '+a+' quả. Ban đầu A có '+(a+s.n)+', B có '+(f-(s.move?s.n:0))+'.':'Đã '+(s.move?'chuyển ':'cất ')+s.n+' quả. Hãy làm hai thanh dài bằng nhau.';
 }else if(id===40){
 const ready=s.x.length===2&&s.y.length===2;
 pic=svg((ready?rect(66+s.x[0]*66,34+s.y[0]*66,66*(s.x[1]-s.x[0]),66*(s.y[1]-s.y[0]),y,0):'')+
 many(4,k=>textAt(66+66*k,24,'ABCD'[k])+line(66+66*k,34,66+66*k,166,s.x.includes(k)?g:'#a7bdb7',s.x.includes(k)?5:2))+
 many(3,k=>textAt(42,39+66*k,k+1)+line(66,34+66*k,264,34+66*k,s.y.includes(k)?b:'#a7bdb7',s.y.includes(k)?5:2)),'Đường dọc '+s.x.map(k=>'ABCD'[k])+' và ngang '+s.y.map(k=>k+1))+
 '<div class="history">'+s.found.map(t=>'<b>'+t+'</b>').join('')+'</div>';
 controls=many(4,k=>btn('x'+k,'ABCD'[k],s.x.includes(k)))+'<span class="split"></span>'+many(3,k=>btn('y'+k,k+1,s.y.includes(k)))+btn('save','Ghi hình',false,!ready);
 info=s.note+' Đã ghi '+s.found.length+' hình. '+(s.found.length===18?'Em đã tìm đủ!':'Chạm lại để bỏ chọn một đường.');
 }else if(id===41){
 const n=s.size,w=144/n,edge=i=>Number(i===0||i===n-1);
 let count=0;
 const cells=many(n*n,k=>{
 const i=k%n,j=Math.floor(k/n),v=edge(i)+edge(j)+edge(s.layer),on=v===s.filter;
 if(on)count++;
 return rect(184+w*i,25+w*j,w-2,w-2,on?g:'white')+textAt(183+w*(i+.5),30+w*(j+.5),v,16,on?'white':d)
 });
 pic=svg(cube(n,s.layer)+cells+textAt(85,188,'Lớp '+(s.layer+1)+' từ trên',13)+textAt(255,188,'Nhìn từ trên',13),'Lớp '+(s.layer+1)+', số mặt sơn từng ô '+Array.from({length:n*n},(_,k)=>edge(k%n)+edge(Math.floor(k/n))+edge(s.layer)).join(', '));
 controls=[3,4,5].map(v=>btn('n'+v,v+' × '+v+' × '+v,n===v)).join('')+'<span class="split"></span>'+many(n,k=>btn('l'+k,'Lớp '+(k+1),k===s.layer))+'<span class="split"></span>'+many(4,k=>btn('f'+k,k+' mặt',s.filter===k));
 info='Riêng lớp này có '+count+' khối nhỏ được sơn đúng '+s.filter+' mặt. Thử cộng các lớp lại nhé.';
 }else if(id===42){
 const left=s.rounds.at(-1)||s.players,played=s.players-left;
 const rows=[s.players,...s.rounds];
 pic=svg(rows.map((num,k)=>textAt(43,26+36*k,k?'Vòng '+k:'Đầu',13)+many(num,j=>dot(85+j*15,21+36*k,6,j===num-1&&num%2===1&&num>1?y:j%2?b:g))+textAt(318,26+36*k,num)).join(''),'Số bạn còn lại '+rows.join(', '))+
 '<div class="history">'+s.rounds.map((v,i)=>'<b>'+Math.floor(rows[i]/2)+' trận · '+(rows[i]%2)+' nghỉ</b>').join('')+'</div>';
 controls=[7,8,13,15].map(v=>btn('n'+v,v+' bạn',s.players===v)).join('')+btn('play','Đấu một vòng',false,left===1);
 info=played+' trận · '+left+' bạn còn lại. '+(left===1?'Đã có nhà vô địch!':'Chấm vàng là bạn nghỉ vòng tới. Hai chấm xanh lá và xanh tím liền cặp là một trận.');
 }else if(id===43){
 let branches='',nodes='';
 for(let h=0;h<=3;h++)for(let j=0;j<2**h;j++){
 const v=h?j.toString(2).padStart(h,'0').replaceAll('0','N').replaceAll('1','S'):'';
 const x=24+92*h,z=(j+.5)*224/2**h;
 const active=s.path.startsWith(v),visited=s.seen.some(t=>t.startsWith(v));
 if(h)branches+=line(x-92,(Math.floor(j/2)+.5)*224/2**(h-1),x,z,active?g:visited?b:'#b4c6bf',active?4:2);
 nodes+=rect(x-21,z-11,42,22,active?y:visited?b:'white')+textAt(x,z+5,v||'Gốc',13,!active&&visited?'white':d)
 }
 pic=svg(branches+nodes,'Nhánh hiện tại '+s.path+'. Đã tìm '+s.seen.join(', '),224);
 controls=btn('N','Ngửa',false,s.path.length===3)+btn('S','Sấp',false,s.path.length===3)+btn('back','Lùi',false,!s.path)+btn('new','Về gốc');
 info=s.note+' Đã tìm '+s.seen.length+' / 8 dãy. Đúng hai lần ngửa có '+s.seen.filter(v=>v.split('N').length===3).length+' dãy.';
 }else{
 const n=s.width,r=Math.floor(s.cell/n),c=s.cell%n;
 const cells=new Set([s.cell]);
 if(s.v)cells.add(r*n+n-1-c);
 if(s.h)for(const k of [...cells])cells.add((n-1-r)*n+k%n);
 pic='<div class="reflect" style="--n:'+n+'">'+many(n*n,k=>'<button data-m="p'+k+'" aria-label="Hàng '+(1+Math.floor(k/n))+' cột '+(1+k%n)+(cells.has(k)?' có màu':'')+'" class="'+(k===s.cell?'origin':cells.has(k)?'image':'')+'">'+(k===s.cell?'●':cells.has(k)?'◆':'')+'</button>')+'</div>';
 controls=btn('n6','6 × 6',n===6)+btn('n5','5 × 5',n===5)+btn('v','Gương dọc',s.v)+btn('h','Gương ngang',s.h);
 info='Ô gốc ở hàng '+(r+1)+', cột '+(c+1)+'. Có '+cells.size+' ô màu, tính cả ô gốc.';
 }
 $('#picture').innerHTML=pic;$('#controls').innerHTML=controls;$('#result').textContent=info;
}
function act(k){
 s.note='';
 const j=+k.slice(1);
 if(id===39){
 if(k==='step')s.n++;
 else if(k==='undo')s.n--;
 else{s.n=0;s.move=k==='transfer'}
 }else if(id===40){
 if(k==='save'){
 const name=s.x.map(v=>'ABCD'[v]).join('')+' · '+s.y.map(v=>v+1).join('');
 if(s.found.includes(name))s.note='Đã có hình này.';
 else{s.found.push(name);s.note='Đã thêm '+name+'.'}
 }else{
 const list=s[k[0]];
 if(list.includes(j))list.splice(list.indexOf(j),1);
 else if(list.length<2){list.push(j);list.sort()}
 else s.note='Bỏ chọn một đường trước nhé.';
 }
 }else if(id===41){
 if(k[0]==='n'){s.size=j;s.layer=0}
 if(k[0]==='l')s.layer=j;
 if(k[0]==='f')s.filter=j;
 }else if(id===42){
 if(k==='play')s.rounds.push(Math.ceil((s.rounds.at(-1)||s.players)/2));
 else{s.players=j;s.rounds=[]}
 }else if(id===43){
 if(k==='new')s.path='';
 else if(k==='back')s.path=s.path.slice(0,-1);
 else{s.path+=k;if(s.path.length===3){
 if(s.seen.includes(s.path))s.note='Dãy này đã có.';
 else{s.seen.push(s.path);s.note=s.path+' có '+(s.path.split('N').length-1)+' lần ngửa.'}
 }}
 }else if(k[0]==='n'){s.width=j;s.cell=1+j}
 else if(k[0]==='p')s.cell=j;
 else s[k]=!s[k];
}
$('#lab').onclick=e=>{
 const el=e.target.closest('button');if(!el)return;
 if(el.id==='again'){reset();return}
 const key=el.dataset.m;
 act(key);draw();
 ($('#lab [data-m="'+key+'"]:not(:disabled)')||$('#lab button:not(:disabled)'))?.focus({preventScroll:true});
};
reset();
