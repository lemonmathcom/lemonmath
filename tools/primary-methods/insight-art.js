module.exports=i=>{
 const g='#127865',b='#4862ab',y='#febd42',d='#18443b';
 const many=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
 const box=(x,z,w,h,c)=>'<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="2"/>';
 const dot=(x,z,r,c)=>'<circle cx="'+x+'" cy="'+z+'" r="'+r+'" fill="'+c+'"/>';
 const line=(x,z,u,v)=>'<path d="M'+x+' '+z+' L'+u+' '+v+'" stroke="'+d+'" stroke-width="2"/>';
 let t='';
 if(i===39)t=box(49,20,221,29,g)+box(49,61,140,29,b)+box(189,61,81,29,y)+many(8,k=>dot(194+10*k,75,3,d));
 if(i===40)t=box(127,15,120,80,y)+many(4,k=>line(67+k*60,15,67+k*60,95))+many(3,k=>line(67,15+k*40,247,15+k*40));
 if(i===41)t='<path d="M160 4l57 26-57 26-57-26z" fill="'+y+'"/><path d="M103 30l57 26v50l-57-26z" fill="'+g+'"/><path d="M217 30l-57 26v50l57-26z" fill="'+b+'"/>'+many(3,k=>{const f=(k+1)/4;return line(103+57*f,30+26*f,103+57*f,80+26*f)+line(217-57*f,30+26*f,217-57*f,80+26*f)+line(103,30+50*f,160,56+50*f)+line(217,30+50*f,160,56+50*f)+line(103+57*f,30+26*f,160+57*f,4+26*f)+line(217-57*f,30+26*f,160-57*f,4+26*f)});
 if(i===42)t=[8,4,2,1].map((v,j)=>many(v,k=>dot(160+(k-(v-1)/2)*29,15+j*27,9,v===1?y:k%2?g:b))).join('');
 if(i===43)for(let h=2;h>=0;h--)t+=many(2**h,k=>{const x=80+h*80,z=(k+.5)*108/2**h;return (h?line(x-80,(Math.floor(k/2)+.5)*216/2**h,x,z):'')+dot(x,z,9,h?k%2?b:g:y)});
 if(i===44)t=many(36,k=>box(106+18*(k%6),2+18*Math.floor(k/6),16,16,[7,10,25,28].includes(k)?g:'white'))+line(159,0,159,110)+line(104,55,214,55);
 if(i===45||i===46)t=many(25,k=>{
  const x=k%5,z=Math.floor(k/5),l=Math.max(x,z);
  return box(111+x*20,6+z*20,18,18,i===45?[g,b,g,b,y][l]:x*z===0||x===4||z===4?(x%4===0&&z%4===0?y:g):'white')
 });
 if(i===47||i===48)t=(i===47?['4','+','5','−','6','+','7']:['73','→','37']).map((v,k)=>{
  const w=i===47?40:82,x=160+w*(k-(i===47?3:1));
  return box(x-w/2+2,28,w-4,54,k%2?y:g)+'<text x="'+x+'" y="64" text-anchor="middle" font-size="26" font-weight="800" fill="'+(k%2?d:'white')+'">'+v+'</text>'
 }).join('');
 if(i===49)t=many(5,j=>many(j+2,k=>box(70+j*37,88-k*16,32,14,j===2?y:j%2?b:g)));
 if(i===50)t=many(49,k=>box(107+k%7*15,3+15*Math.floor(k/7),14,14,k<35?g:k%7<5?y:'#bc4536'));
 if(i===51)t=line(20,73,300,73)+many(5,j=>dot([35,60,110,235,285][j],73,10,[g,b,y,b,g][j]))+line(110,62,110,15)+box(110,15,34,21,'#bc4536');
 if(i===52)t=many(5,i=>box(12+i*60,16,54,78,i===1?b:g)+many(16>>i,j=>dot(21+i*60+j%4*12,34+14*Math.floor(j/4),4,y)));
 if(i===53)t=line(56,70,264,70)+line(160,70,160,98)+line(130,98,190,98)+many(4,i=>box([56,102,180,226][i],26,40,42,i?g:y)+'<text x="'+[76,122,200,246][i]+'" y="54" font-size="21" text-anchor="middle" fill="'+(i?'white':d)+'">'+[7,3,9,1][i]+'</text>');
 if(i===54)t=many(2,i=>box(30+i*136,15,124,80,i?b:g)+many(i?5:3,j=>dot(56+i*136+j%3*35,39+33*Math.floor(j/3),13,y)));
 return '<svg viewBox="0 0 320 110" aria-hidden="true">'+t+'</svg>'
};
