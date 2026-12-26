module.exports=i=>{
 const ink='#174b44',green='#1c987e',gold='#ffbd3b';
 const series=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="1.6"/>';
 const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'"/>';
 const line=(x,y,u,v,w=3)=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+ink+'" stroke-width="'+w+'"/>';
 let a='';
 if(i===15)a=line(160,20,160,94,6)+line(124,95,196,95,6)+line(88,34,232,14,5)+dot(160,24,7,gold)+[88,232].map((x,k)=>line(x,34-k*20,x-36,84-k*20)+line(x,34-k*20,x+36,84-k*20)+box(x-40,82-k*20,80,7,ink)+series(3,j=>dot(x-18+j*18,73-k*20,8,j===1?gold:green))).join('');
 if(i===16)a=series(12,k=>box(29+k*22,25,20,60,k<6?green:k<10?gold:'#8398d8'));
 if(i===17)a=[3,5,7,9].map((n,k)=>series(n,j=>box(69+k*47,90-10*j,40,9,j<5?green:gold))).join('')+line(48,50,272,50,2);
 if(i===18||i===19){
 const p=i===18?[[160,13],[225,33],[225,77],[160,97],[95,77],[95,33]]:[[117,96],[203,96],[203,42],[117,42],[160,10]];
 const edges=i===18?p.flatMap((v,k)=>p.slice(k+1).map((_,j)=>[k,k+j+1])):[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3],[2,4],[4,3]];
 a=edges.map(([x,y])=>line(...p[x],...p[y],2)).join('')+p.map(([x,y],k)=>dot(x,y,8,k<2?gold:green)).join('')
 }
 if(i===20)a=series(6,k=>dot(102+k%3*58,k<3?30:80,22,k===1||k===5?green:gold)+dot(102+k%3*58,k<3?30:80,13,'none'));
 return '<svg aria-hidden="true" viewBox="0 0 320 110">'+a+'</svg>'
};
