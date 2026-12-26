module.exports=function art(id){
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const ink='#134c43',gold='#ffcc4d',green='#178775';
 const rect=(x,y,w,h,c,r=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const txt=(x,y,t,c=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="16" font-weight="800" text-anchor="middle">'+t+'</text>';
 let a='';
 if(id===9)a=repeat(6,i=>rect(47+i*38,19,34,32,'white')+rect(47+i*38,57,34,32,gold)+txt(64+i*38,41,i+1)+txt(64+i*38,79,12-i));
 if(id===10)a=repeat(2,i=>repeat(11,k=>rect(44+17*k,26+36*i,14,24,i?gold:green,3))+txt(259,44+36*i,i?'− 8':'+ 4'));
 if(id===11)a=repeat(3,i=>rect(58+i*70,44,62,49,ink)+rect(63+i*70,44,52,44,'white',3)+dot(76+i*70,73,11,green)+dot(101+i*70,73,11,green))+dot(159,24,13,gold)+txt(159,29,'?');
 if(id===12)a=repeat(3,i=>rect(72,20+34*i,176,3,ink))+repeat(4,i=>rect(72+58*i,20,3,70,ink))+repeat(12,i=>dot(73+58*(i%4),21+34*Math.floor(i/4),11,i===5?gold:green)+txt(73+58*(i%4),26+34*Math.floor(i/4),i===5?'×':[1,1,1,1,1,0,1,2,1,1,2,4][i],i===5?ink:'white'));
 if(id===13)a=repeat(16,i=>i===0||i===15?'':rect(110+i%4*25,6+Math.floor(i/4)*25,23,23,(i+Math.floor(i/4))%2?gold:green,3))+rect(220,50,55,26,ink)+dot(234,63,4,'white')+dot(261,63,4,'white');
 if(id===14)a=repeat(15,i=>dot(86+37*(i%5),23+32*Math.floor(i/5),14,i>=12?gold:green)+dot(82+37*(i%5),19+32*Math.floor(i/5),4,'#ffffff95'));
 return '<svg viewBox="0 0 320 110" aria-hidden="true">'+a+'</svg>';
};
