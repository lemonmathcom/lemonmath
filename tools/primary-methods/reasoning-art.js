module.exports=i=>{
 const a='#167866',b='#ffc34e',c='#485caa',d='#14483e';
 const each=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
 const r=(x,y,w,h,v,z=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+z+'" fill="'+v+'"/>';
 const dot=(x,y,n,v)=>'<circle cx="'+x+'" cy="'+y+'" r="'+n+'" fill="'+v+'"/>';
 const t=(x,y,v)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-weight="700" font-size="14" fill="'+d+'">'+v+'</text>';
 let s='';
 if(i===33)s=r(220,48,73,14,d,7)+r(60,10,173,90,d,38)+each(2,k=>dot(108+k*77,55,34,'#c36d35')+dot(108+k*77,55,30,b)+t(108+k*77,60,'AB'[k]));
 if(i===34)s=each(35,k=>r(35+k%7*15,18+15*Math.floor(k/7),14,14,a))+each(36,k=>r(191+k%6*15,10+15*Math.floor(k/6),14,14,c));
 if(i===35)s=each(6,k=>r(91+k%3*46,10+46*Math.floor(k/3),44,44,k%2?a:b));
 if(i===36)s=each(2,k=>r(44,33+42*k,232,3,d)+each(k?5:7,j=>dot(44+j*(k?58:232/6),34+42*k,8,k?c:a)))+r(157,13,6,85,b);
 if(i===37)s=r(156,22,8,70,d)+r(122,90,76,6,d)+r(40,78,105,6,d)+r(175,78,105,6,d)+r(68,28,49,47,b,12)+t(92,57,'?')+each(4,k=>r(179+k*25,53,23,23,c));
 if(i===38)s=each(2,k=>r(35,33+42*k,250,3,d)+each(6,j=>dot(35+j*50,34+42*k,6,k?c:a)+t(35+j*50,20+79*k,k?j*6:j)))+r(182,35,6,40,b);
 return '<svg viewBox="0 0 320 110" aria-hidden="true">'+s+'</svg>';
};
