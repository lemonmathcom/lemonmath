module.exports=i=>{
 const g='#137862',y='#ffc345',d='#14493e',b='#6375c7';
 const seq=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
 const r=(x,z,w,h,c)=>'<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'"/>';
 const dot=(x,z,a,c)=>'<circle cx="'+x+'" cy="'+z+'" r="'+a+'" fill="'+c+'"/>';
 const t=(x,z,v)=>'<text x="'+x+'" y="'+z+'" text-anchor="middle" font-size="17" font-weight="bold" fill="'+d+'">'+v+'</text>';
 let s='';
 if(i===27)s=r(84,9,70,90,'white')+r(84,27,70,72,'#69cce7')+r(169,45,70,54,'white')+r(169,63,70,36,'#69cce7')+t(119,76,'5 L')+t(204,86,'3 L');
 if(i===28)s=dot(131,54,48,'#63caa9')+dot(189,54,48,'#ffc345bc')+t(111,60,'9')+t(160,60,'5')+t(208,60,'7');
 if(i===29)s=r(40,68,240,5,d)+dot(79,54,13,g)+dot(241,54,13,b)+t(123,55,'→')+t(197,55,'←')+t(160,95,'60 m');
 if(i===30)s=seq(4,k=>r(49+55*k,25,55,6,k===3?y:g)+r(49+55*k,80,55,6,k===3?y:g)+r(49+55*k,25,6,60,g))+r(269,25,6,60,y);
 if(i===31)s=seq(12,k=>r(40+20*k,19,18,30,k<5?g:'white'))+seq(7,k=>r(40+240*k/7,61,32,30,k<4?y:'white'))+r(158,10,4,90,d);
 if(i===32)s=dot(160,55,50,d)+dot(160,55,45,'white')+seq(12,k=>dot(160+37*Math.sin(k*Math.PI/6),55-37*Math.cos(k*Math.PI/6),2,d))+'<path d="M160 55L145 29" stroke="'+g+'" stroke-width="6" stroke-linecap="round"/>'+dot(160,55,6,y);
 return '<svg viewBox="0 0 320 110" aria-hidden="true">'+s+'</svg>';
};
