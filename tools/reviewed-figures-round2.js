'use strict';
module.exports = ({save,text,line,poly,circle,labels,right,graph,grid,ink,blue}) => {
 graph('gl0101-tiem-can',x=>1+2/(x-1),[-3,5,-4,5],[],[],[],[],[['x',1],['y',1]]);
 graph('na0121-bac-ba',x=>-x*x*x+3*x+1,[-2.5,2.5,-3,4.5],[],[1]);
 graph('na0121-phan-thuc',x=>-1+1/(x-1),[-3,5,-4,4],[1,2],[-2,-1],[],[],[['x',1],['y',-1]]);
 graph('cb001-bac-bon-nghiem',x=>x**4-6*x*x+3,[-3.1,3.1,-7,4],[-3,-2,-1,1,2,3],[-6,-5,-4,-3,-2,-1,1,2,3]);
 graph('nt889-phan-thuc',x=>1+2/(x-1),[-3,5,-4,5],[],[]);
 graph('qb-2022-2023-11',x=>-(x-.4)*(x-1.5)*(x-3),[-.3,3.6,-2,3],[],[],[],[],[], 'f′(x)');
 graph('qb-2022-2023-32',x=>x*x*x-3*x,[-2.5,2.5,-3.5,3.5],[-2,-1,1,2],[-2,2],[],[[-2,-2],[-1,2],[1,-2],[2,2]]);
 graph('qb-2022-2023-35',x=>2*(x**4/4+x**3/3-x*x)+1/3,[-3.1,2,-6,3],[-2],[-5],[],[[-2,-5]]);
 graph('bac-giang-106-cau-17',x=>-(x**4)+5*x*x-3,[-2.6,2.6,-4,4],[-2,-1,1,2],[-3,-2,-1,1,2,3,4]);
 graph('bac-giang-106-cau-25',x=>(x+2)*(x+1)*(x-1)/2,[-2.7,2.4,-2,7],[-2,-1,1,2],[-1,6],[],[[2,6]],[], 'f′(x)');

 // Multi-curve figures share one coordinate transform, with clip and precise labels.
 function plot(name,range,draw,facts){
  const [xmin,xmax,ymin,ymax]=range,w=480,h=390;
  const X=x=>52+(x-xmin)/(xmax-xmin)*390,Y=y=>335-(y-ymin)/(ymax-ymin)*300;
  const curve=(fn,a=xmin,b=xmax,extra='')=>{let p=[];for(let i=0;i<=700;i++){const x=a+(b-a)*i/700,y=fn(x);if(Number.isFinite(y))p.push([X(x),Y(y)]);}return `<g clip-path="url(#plot2)">${poly(p,extra)}</g>`;};
  const backgrounds=[];
  const area=(upper,lower,a,b)=>{let p=[];for(let i=0;i<=300;i++){let x=a+(b-a)*i/300;p.push([X(x),Y(upper(x))]);}for(let i=300;i>=0;i--){let x=a+(b-a)*i/300;p.push([X(x),Y(lower(x))]);}p.push(p[0]);backgrounds.push(poly(p,'style="fill:#d8eef4;stroke:none"'));return '';};
  const point=(x,y,label,dx=14,dy=-12)=>circle(X(x),Y(y),3,ink)+text(X(x)+dx,Y(y)+dy,label,20);
  const guide=(x,y)=>poly([[X(x),Y(0)],[X(x),Y(y)],[X(0),Y(y)]],'stroke-dasharray="5 5" stroke-opacity=".55"');
  const xt=(n,t=n)=>text(X(n),Y(0)+24,t,18),yt=(n,t=n)=>text(X(0)-13,Y(n)+6,t,18,'end');
  let s=`<defs><clipPath id="plot2"><rect x="52" y="35" width="390" height="300"/></clipPath></defs>`;
  s+=line(X(xmin),Y(0),X(xmax),Y(0),false,'marker-end="url(#arrow)"')+line(X(0),Y(ymin),X(0),Y(ymax),false,'marker-end="url(#arrow)"');
  s+=text(X(xmax)+14,Y(0)+6,'x')+text(X(0)+15,Y(ymax)-3,'y')+text(X(0)-12,Y(0)+22,'O',18);
  const foreground=draw({X,Y,curve,area,point,guide,xt,yt});s=backgrounds.join('')+s+foreground;
  save(name,w,h,'Đồ thị và các mốc trong bài toán',s,{kind:'multi-graph',range,...facts});
 }
 plot('nam-dinh-122-2018-ham-mu',[-3,3,-.5,6],({X,Y,curve,yt})=>
  curve(x=>.5**x,-3,3,`style="stroke:${blue}"`)+curve(x=>2**x)+curve(x=>3**x,-3,3,'stroke-dasharray="7 3"')+yt(1)+text(X(-2),Y(4)-12,'y = aˣ',20)+text(X(2),Y(4)+27,'y = bˣ',20)+text(X(1.15),Y(4.2)-12,'y = cˣ',20),
  {curves:['0.5**x','2**x','3**x'],order:'0<a<1<b<c',anchors:[[0,1]]});
 plot('tn9-t2-parabol-3',[-3.8,3.8,-4.2,4.5],({X,Y,curve,point,guide,xt,yt})=>{
  let s=curve(x=>2*x*x)+curve(x=>x*x/3,-3.8,3.8,`style="stroke:${blue}"`)+curve(x=>-x*x/2)+curve(x=>-3*x*x/4,-3.8,3.8,`style="stroke:${blue}"`);
  for(const [x,y,n,dx,dy] of [[1,2,'A',15,-9],[-3,3,'B',-17,-9],[2,-2,'C',17,5],[-2,-3,'D',-17,4]])s+=guide(x,y)+point(x,y,n,dx,dy);
  for(const n of [-3,-2,1,2,3])s+=xt(n);for(const n of [-3,-2,2,3])s+=yt(n);
  return s+text(X(1.1),Y(4.1),'P₁')+text(X(-3.45),Y(4.1),'P₂')+text(X(3),Y(-4),'P₃')+text(X(-2.5),Y(-4),'P₄');
 },{curves:['2*x*x','x*x/3','-x*x/2','-3*x*x/4'],markedPoints:[[1,2],[-3,3],[2,-2],[-2,-3]]});
 // This is the incorrect line that the exercise explicitly asks pupils to correct.
 plot('tn9-oniv-parabol-3',[-3.1,2.5,-3,5.7],({X,Y,curve,point,guide,xt,yt})=>curve(x=>x*x,-3.1,2.5,`style="stroke:${blue}"`)+curve(x=>-2*x)+guide(-2,4)+guide(1,-2)+point(-2,4,'A',-17,-10)+xt(-2)+xt(-1)+xt(1)+xt(2)+yt(1)+yt(4)+yt(-2)+text(X(2),Y(4.8),'(P)')+text(X(1.5),Y(-2.5),'(D)'),
 {curves:['x*x','-2*x'],intentionalIncorrectLine:true,intersections:[[-2,4],[0,0]]});
 plot('tn9-t2-line-5',[-3,2,-1,3],({X,Y,xt})=>line(X(-1.5),Y(-.8),X(-1.5),Y(2.8))+text(X(-1.5)-20,Y(2.6),'(D)')+text(X(-1.5)-15,Y(0)-12,'−3/2')+[-2,-1,1].map(n=>xt(n)).join(''),{verticalLine:-1.5});
 plot('tn9-t1-goc-nghieng',[-2.2,3,-1.5,3],({X,Y,curve})=>{
  const cx=X(1),cy=Y(0),r=35,angle=135*Math.PI/180;
  return curve(x=>1-x)+text(X(-1.1),Y(2.2)-15,'y = ax + b')+text(X(2),Y(2),'a < 0')+`<path d="M${cx+r} ${cy}A${r} ${r} 0 0 0 ${cx+r*Math.cos(angle)} ${cy-r*Math.sin(angle)}" fill="none" stroke="${ink}" stroke-width="1.6"/>`+text(cx+15,cy-43,'α',21)+text(300,375,'90° < α < 180°',20);
 },{slopeSign:'negative',angleRange:[90,180]});
 plot('md0107-dien-tich',[-.3,2.6,-.7,10],({X,Y,curve,area,guide,xt,yt})=>area(x=>3**x,()=>3,1,2)+curve(x=>3**x,-.3,2.6,`style="stroke:${blue}"`)+line(X(-.3),Y(3),X(2.5),Y(3))+line(X(2),Y(0),X(2),Y(9))+guide(1,3)+guide(2,9)+xt(1)+xt(2)+yt(1)+yt(3)+yt(9)+text(X(1.3),Y(7.5),'y = 3ˣ'),{upper:'3**x',lower:'3',interval:[1,2]});
 plot('tan-yen-2018-cau-23',[-1.8,1.8,-1.5,2],({X,Y,curve,area,guide,xt,yt})=>area(x=>Math.sqrt(2-x*x),x=>2*x*x-1,-1,1)+curve(x=>Math.sqrt(2-x*x),-Math.SQRT2,Math.SQRT2,`style="stroke:${blue}"`)+curve(x=>2*x*x-1)+guide(-1,1)+guide(1,1)+xt(-Math.SQRT2,'−√2')+xt(Math.SQRT2,'√2')+yt(-1)+yt(Math.SQRT2,'√2'),{upper:'sqrt(2-x*x)',lower:'2*x*x-1',interval:[-1,1]});
 plot('gl-2021-de03-dien-tich',[-2.6,1.6,-3,3.2],({curve,area,guide,xt,yt})=>{
  const g=x=>-x*x+2,f=x=>2*x*x*x+3*x*x-2*x-2;
  return area(f,g,-2,-1)+area(g,f,-1,1)+curve(f,-2.6,1.6,`style="stroke:${blue}"`)+curve(g)+guide(-2,-2)+guide(-1,1)+guide(1,1)+xt(-2)+xt(-1)+xt(1)+yt(-2)+yt(2);
 },{curves:['2*x*x*x+3*x*x-2*x-2','-x*x+2'],intersections:[[-2,-2],[-1,1],[1,1]],difference:'2*(x+2)*(x+1)*(x-1)'});
 {
  const X=x=>50+x*25,Y=y=>260-y*29;const pts=[];for(let i=0;i<=300;i++){let x=9*i/300;pts.push([X(x),Y(2*Math.sqrt(x))]);}
  let s=poly([[X(0),Y(0)],...pts,[X(9),Y(0)],[X(0),Y(0)]],'style="fill:#d8eef4;stroke:none"')+poly(pts,`style="stroke:${blue};stroke-width:2.5"`)+line(30,260,300,260,false,'marker-end="url(#arrow)"')+line(50,280,50,45,false,'marker-end="url(#arrow)"')+line(X(9),Y(0),X(9),Y(6));
  s+=text(310,267,'x')+text(50,33,'y')+text(36,281,'O')+text(X(9),282,'9')+text(171,65,'y = 2√x');
  s+=`<path d="M380 65Q380 127 430 165Q480 127 480 65ZM380 265Q380 203 430 165Q480 203 480 265Z" fill="#e4f3f6" stroke="${ink}" stroke-width="2.5"/>`+line(368,60,492,60)+line(368,270,492,270)+line(430,165,430,65,true)+text(435,310,'Đồng hồ',18);
  save('md0107-dong-ho',530,335,'Miền sinh khối tròn xoay và đồng hồ',s,{kind:'solid-of-revolution',curve:'2*sqrt(x)',interval:[0,9]});
 }
 // Circle construction from mathematical points, including exact perpendicular feet.
 const vec=(a,b)=>[b[0]-a[0],b[1]-a[1]];
 const foot=(p,a,b)=>{const d=vec(a,b),v=vec(a,p),t=(d[0]*v[0]+d[1]*v[1])/(d[0]*d[0]+d[1]*d[1]);return [a[0]+t*d[0],a[1]+t*d[1]];};
 const dot=p=>circle(...p,2.6,ink);
 const tick=(a,b,count=1)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=vec(a,b),l=Math.hypot(...d);return '<g data-equality-count="'+count+'">'+Array.from({length:count},(_,i)=>{const off=(i-(count-1)/2)*6,x=m[0]+d[0]*off/l,y=m[1]+d[1]*off/l;return line(x-d[1]*5/l,y+d[0]*5/l,x+d[1]*5/l,y-d[0]*5/l);}).join('')+'</g>';};
 const labelPoints=p=>labels(Object.fromEntries(Object.entries(p).map(([n,a])=>[n,a])));
 {
  const A=[45,245],B=[45,65],C=[285,245],M=[135,245],N=[-315,245];
  // Translate/scale the exact 18-24-30 construction to fit, keeping N,A,M,C collinear.
  const T=p=>[40+(p[0]+315)*.6,55+(p[1]-65)*.6],p={A:T(A),B:T(B),C:T(C),M:T(M),N:T(N)};
  let s=poly([p.N,p.B,p.C,p.N])+line(...p.A,...p.B)+line(...p.B,...p.M)+right(p.B,p.A,p.C)+right(p.M,p.B,p.N);
  s+=labelPoints({A:[...p.A,0,26],B:[...p.B,0,-15],C:[...p.C,15,20],M:[...p.M,0,26],N:[...p.N,-15,20]})+text(p.A[0]-29,(p.A[1]+p.B[1])/2,'18 cm',18)+text((p.A[0]+p.C[0])/2,212,'24 cm',18);
  save('tn9-hg-1-q8',445,240,'Phân giác trong và ngoài tại B',s,{kind:'bisectors',AB:18,AC:24,AM:9,AN:36,points:p});
 }
 {
  const O=[205,190],r=150,A=[160,190-Math.sqrt(r*r-45*45)],B=[85,280],C=[325,280],H=foot(O,A,B),K=foot(O,B,C);
  const d=vec(H,O),l=Math.hypot(...d);const L=[H[0]-d[0]*70/l,H[1]-d[1]*70/l],R=[O[0]+d[0]*80/l,O[1]+d[1]*80/l];
  let s=circle(...O,r)+poly([A,B,C,A])+line(...L,...R)+line(K[0],125,K[0],325)+right(O,H,A)+right(O,K,C)+tick(A,H)+tick(H,B)+tick(B,K,2)+tick(K,C,2)+dot(O);
  s+=labelPoints({A:[...A,0,-16],B:[...B,-14,15],C:[...C,14,15],O:[...O,14,-10]})+text(L[0]-10,L[1]-8,'d')+text(K[0]+16,321,'d′');
  save('tn9-xddtr-9',410,365,'Hai trung trực xác định tâm đường tròn',s,{kind:'circumcenter',points:{A,B,C,O,H,K},radius:r});
 }
 {
  const O=[190,185],r=145,A=[45,185],B=[335,185],I=[262.5,185],C=[262.5,185-r*Math.sqrt(3)/2],D=[262.5,185+r*Math.sqrt(3)/2];
  const s=circle(...O,r)+line(...A,...B)+line(...C,...D)+poly([O,C,B,D,O])+right(C,I,O)+tick(O,I)+tick(I,B)+tick(C,I,2)+tick(I,D,2)+dot(O)+labelPoints({A:[...A,-14,5],B:[...B,14,5],C:[...C,8,-13],D:[...D,8,22],I:[...I,15,-9],O:[...O,-13,24]});
  save('tn9-daytam-4',390,365,'Dây vuông góc với bán kính tại trung điểm',s,{kind:'chord-midpoint',points:{O,A,B,I,C,D},radius:r});
 }
 {
  const scale=23,O=[195,180],r=6.5*scale,M=[O[0]-r,O[1]],N=[O[0]+r,O[1]],H=[M[0]+144/13*scale,O[1]],P=[H[0],H[1]-60/13*scale],Q=[H[0],H[1]+60/13*scale];
  const s=circle(...O,r)+poly([M,P,N,M])+line(...P,...Q)+right(P,H,N)+dot(O)+labelPoints({M:[...M,-14,4],N:[...N,14,4],P:[...P,8,-14],Q:[...Q,10,23],O:[...O,0,25],H:[...H,-13,24]})+text(157,106,'12 cm')+text(112,208,'6,5 cm',18);
  save('tn9-daytam-7',395,360,'Dây PQ và đường kính MN',s,{kind:'chord-length',radius:6.5,MP:12,MN:13,PQ:120/13,points:{O,M,N,H,P,Q}});
 }
 {
  const O=[190,185],r=145,A=[45,185],B=[335,185],C=[190,40],D=[190,330],I=[190-r/3,185],E=[190-.6*r,185+.8*r];
  const s=circle(...O,r)+line(...A,...B)+line(...C,...D)+line(...C,...E)+right(C,O,B)+dot(O)+dot(I)+labelPoints({A:[...A,-14,5],B:[...B,14,5],C:[...C,0,-15],D:[...D,0,25],O:[...O,15,22],I:[...I,-15,-10],E:[...E,-12,22]})+text(210,116,'R',20)+text(80,215,'2R/3',18);
  save('tn9-daytam-9',390,370,'Hai đường kính vuông góc và dây CE',s,{kind:'circle-line-intersection',radius:r,points:{O,A,B,C,D,I,E}});
 }
 {
  const O=[180,200],r=140,A=[180,60],B=[320,200],T=[320,60];
  const s=`<path d="M180 60H320V200A140 140 0 0 0 180 60Z" fill="#cce8ef" stroke="none"/>`+circle(...O,r,'none')+poly([O,A,T,B,O])+right(A,O,B)+right(O,A,T)+right(O,B,T)+labelPoints({O:[...O,-15,20],A:[...A,-12,-14],B:[...B,16,6],T:[...T,14,-10]})+text(160,133,'R')+tick(O,A)+tick(O,B);
  save('tn9-quat-7',380,370,'Miền giữa hai tiếp tuyến và cung phần tư',s,{kind:'tangent-sector',radius:r,points:{O,A,B,T},angle:90});
 }
 {
  const k=9,O=[145,180],P=[271,180],I=[190,180],A=[190,72],B=[190,288];
  let s=circle(...O,13*k,'none')+circle(...P,15*k,'none')+line(...O,...P)+line(...A,...B)+line(...O,...A)+line(...P,...A)+right(A,I,P)+[O,P].map(dot).join('');
  s+=labelPoints({O:[...O,0,27],'O′':[...P,0,27],I:[...I,-14,24],A:[...A,0,-14],B:[...B,0,23]})+text(136,117,'13 cm',18)+text(253,113,'15 cm',18)+text(217,143,'12 cm',18);
  save('tn9-haidtr-2',435,345,'Hai đường tròn với dây chung AB',s,{kind:'intersecting-circles',radii:[13,15],centerDistance:14,chord:24,points:{O,Oprime:P,A,B,I}});
 }
 {
  const r=110,O=[145,175],P=[255,175],A=[200,175-r*Math.sqrt(3)/2],B=[200,175+r*Math.sqrt(3)/2],I=[200,175];
  let s=circle(...O,r,'none')+circle(...P,r,'none')+poly([O,A,P,B,O])+line(...O,...P)+line(...A,...B)+right(A,I,P)+tick(O,I)+tick(I,P)+tick(A,I,2)+tick(I,B,2)+[O,P].map(dot).join('');
  s+=labelPoints({O:[...O,-15,20],'O′':[...P,17,20],A:[...A,0,-14],B:[...B,0,25]})+text(152,116,'R')+text(248,116,'R');
  save('tn9-haidtr-8',400,330,'Hai đường tròn có tâm nằm trên nhau',s,{kind:'equal-intersecting-circles',radius:r,centerDistance:r,points:{O,Oprime:P,A,B,I}});
 }
 // Solids use light fills, hidden edges and explicit centers rather than black scans.
 function cylinder(extra){return `<path d="M100 70V280A90 25 0 0 0 280 280V70" fill="#edf7f9" stroke="${ink}" stroke-width="2.3"/><ellipse cx="190" cy="70" rx="90" ry="25" fill="white" stroke="${ink}" stroke-width="2.3"/><path d="M100 280A90 25 0 0 1 280 280" fill="none" stroke="${ink}" stroke-width="1.8" stroke-dasharray="6 5"/>${extra}`;}
 {
  const O=[190,280],P=[190,70],A=[100,280];let s=cylinder(line(...O,...P,true)+line(...A,...P)+line(...O,...A,true)+right(P,O,A));
  s+=labelPoints({O:[...O,10,-8],'O′':[...P,12,-8],A:[...A,-14,25]})+text(129,165,'13 cm',18)+text(323,180,'12 cm',18)+line(304,70,304,280,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"');
  save('tn9-trunoncau-2',370,340,'Hình trụ và tam giác vuông AOO′',s,{kind:'cylinder-diagonal',height:12,diagonal:13,radius:5});
 }
 {
  const S=[205,35],A=[65,278],H=[205,278],B=[345,278];
  const s=`<path d="M65 278A140 30 0 0 0 345 278" fill="#edf7f9" stroke="${ink}" stroke-width="2.2"/><path d="M65 278A140 30 0 0 1 345 278" fill="none" stroke="${ink}" stroke-width="1.7" stroke-dasharray="6 5"/>`+poly([A,S,B])+line(...S,...H,true)+line(...A,...B,true)+right(S,H,B)+labelPoints({S:[...S,0,-14],A:[...A,-15,5],H:[...H,0,55]})+text(109,158,'12 cm',19)+text(110,266,'60°',20);
  save('tn9-trunoncau-8',410,360,'Hình nón có đường sinh 12 cm',s,{kind:'cone',slant:12,baseAngle:60,radius:6,height:6*Math.sqrt(3)});
 }
 {
  const s=cylinder(poly([[100,70],[190,280],[280,70]],'stroke-dasharray="6 5"')+line(190,70,190,280,true)+line(190,280,280,280,true)+dot([190,280]))+text(314,185,'6 dm')+text(230,331,'2 dm');
  save('tn9-trunoncau-9',365,345,'Hình nón khoét trong hình trụ',s,{kind:'cone-in-cylinder',radius:2,height:6});
 }
 {
  const A=[200,35],B=[55,286.147],C=[345,286.147],H=[200,286.147],O=[200,202.431];
  const s=poly([A,B,C,A])+circle(...O,83.716,'#e5f3f7')+line(...A,...H,true)+dot(O)+right(A,H,C)+labelPoints({A:[...A,0,-15],B:[...B,-15,19],C:[...C,15,19],H:[...H,0,27],O:[...O,18,2]})+text(98,159,'10 cm');
  save('tn9-trunoncau-12',400,340,'Tam giác đều với đường tròn nội tiếp',s,{kind:'equilateral-incircle',side:10,radius:5*Math.sqrt(3)/3,points:{A,B,C,H,O}});
 }
 {
  let s=cylinder(`<path d="M100 70C100 165 155 175 190 175S280 165 280 70M100 280C100 185 155 175 190 175S280 185 280 280" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="6 5"/>`+line(190,70,190,280,true)+dot([190,70])+dot([190,280])+line(100,70,190,70));
  s+=text(145,55,'4 dm',18)+labelPoints({O:[190,70,12,20],'O′':[190,280,12,25]});
  save('tn9-trunoncau-13',365,345,'Hai hốc bán cầu tiếp xúc trong khối trụ',s,{kind:'hemisphere-cavities',radius:4,height:8});
 }
 {
  let s=cylinder(circle(190,235,45,'#b9d6df')+`<path d="M145 235A45 13 0 0 0 235 235" fill="none" stroke="${ink}" stroke-width="1.4"/>`);
  s+=line(190,235,235,235)+text(211,224,'6 cm',17)+text(319,184,'18 cm',17)+line(304,70,304,280,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+line(190,70,280,70)+text(235,57,'12 cm',17);
  save('tn9-trunoncau-15',370,345,'Viên bi chìm trong bình hình trụ',s,{kind:'sphere-in-cylinder',cylinderRadius:12,height:18,sphereRadius:6});
 }
 {
  const s=`<rect x="45" y="40" width="360" height="240" fill="#d8edef" stroke="${ink}" stroke-width="2"/><rect x="65" y="60" width="320" height="200" fill="white" stroke="${ink}" stroke-width="1.5"/>`+poly([[170,260],[190,260],[280,60],[260,60],[170,260]],'style="fill:#d8edef;stroke-width:1.5"')+text(126,57,'1 m',17)+text(331,277,'1 m',17)+text(47,171,'1 m',16)+text(403,171,'1 m',16)+text(270,43,'1 m',17)+text(180,284,'1 m',17);
  save('tn9-sbtcd-datvuon',450,315,'Lối cỏ ven vườn và dải hình bình hành',s,{kind:'garden-path',border:1,stripBase:1});
 }
 {
  const s=poly([[65,65],[365,65],[365,265],[65,265],[65,65]])+line(265,65,265,265)+line(65,35,265,35,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+line(265,35,365,35,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+line(35,65,35,265,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+text(165,24,'x (m)')+text(315,24,'y (m)')+text(32,178,'x (m)',17)+text(165,155,'Mảnh đất\nthứ nhất',18)+text(315,155,'Mảnh đất\nthứ hai',17);
  save('tn9-sbtcd-haimanhdat',415,305,'Hai mảnh đất liền nhau',s,{kind:'adjacent-plots',square:true,relativeWidths:[1,.5]});
 }
 {
  let s=poly([[80,55],[276,55],[388,290],[80,290],[80,55]],'style="fill:#d9e8eb"')+`<rect x="150" y="130" width="112" height="84" fill="white" stroke="${ink}" stroke-width="2"/>`;
  s+=line(80,30,276,30,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+text(178,20,'7 m')+line(80,318,388,318,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+text(234,344,'11 m')+line(48,55,48,290,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+text(35,180,'y (m)',17)+text(206,119,'4 m')+text(207,180,'x (m)',17);
  save('tn9-sbtcd-cuasothang',435,365,'Tường hình thang và cửa sổ',s,{kind:'trapezoid-window',bases:[7,11],windowWidth:4});
 }
 {
  function shape(x,prime,b){const A=[x+30,225],B=[x+65,190],C=[x+175,190],D=[x+140,225],H=[x+102.5,207.5],S=[x+102.5,35];for(const p of [A,B,C,D])p[0]=x+102.5+(p[0]-x-102.5)*b;return poly([S,A,D,C,S])+line(...S,...D)+poly([A,B,C],'stroke-dasharray="6 5"')+line(...S,...B,true)+line(...S,...H,true)+line(...A,...C,true)+line(...B,...D,true)+labelPoints(Object.fromEntries(Object.entries({A:[...A,-12,17],B:[...B,-12,0],C:[...C,13,0],D:[...D,10,20],H:[...H,10,15],S:[...S,0,-13]}).map(([n,p])=>[n+prime,p])));}
  save('tn9-sbtcd-haichop',450,275,'Hai hình chóp tứ giác đều có đường cao',shape(5,'',.8)+shape(235,'′',1.15),{kind:'regular-pyramids',height:30});
 }
 {
  const A=[90,90],B=[180,40],C=[300,285],D=[40,285],K=[90,285],H=foot(C,A,B);
  const s=poly([A,B,C,D,A])+line(...A,...C)+line(...C,...H)+line(...A,...K)+right(C,H,B)+right(A,K,C)+labelPoints({A:[...A,-15,-4],B:[...B,8,-15],C:[...C,14,18],D:[...D,-15,18],H:[...H,-9,-14],K:[...K,0,23]});
  save('tn9-sbtcd-bdt-tugiac',390,340,'Tứ giác và hai đường cao',s,{kind:'quadrilateral-altitudes',points:{A,B,C,D,H,K}});
 }
 {
  const s=poly([[115,60],[310,60],[400,294],[75,294],[115,60]],'style="fill:#f5fafb"')+poly([[155,60],[194,60],[284,294],[245,294],[155,60]],'style="fill:#cfe3e8"')+line(115,32,310,32,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+line(75,322,400,322,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+line(45,60,45,294,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+text(212,23,'15 m')+text(237,346,'25 m')+text(30,181,'18 m',17)+text(174,51,'x (m)',17)+text(264,287,'x (m)',17)+text(220,184,'Đường đi',18);
  save('tn9-sbtcd-bpt-hinhthang',450,370,'Phần hình bình hành trong khu đất hình thang',s,{kind:'trapezoid-strip',bases:[15,25],height:18});
 }
};
