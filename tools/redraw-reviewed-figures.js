'use strict';
// Rebuild reviewed educational diagrams from verified data, never upscale a scan.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'assets/img/dropbox');
const manifest = [];
const ink = '#172b3a', blue = '#087f9c';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const text = (x,y,s,size=19,anchor='middle') => s === '' ? '' : `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" stroke="white" stroke-width="3" paint-order="stroke">${String(s).split('\n').map((v,i)=>`<tspan x="${x}" dy="${i?size*1.25:0}">${esc(v)}</tspan>`).join('')}</text>`;
const line = (x1,y1,x2,y2,dash=false,extra='') => `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${ink}" stroke-width="2" ${dash?'stroke-dasharray="6 5"':''} ${extra}/>`;
const poly = (pts,extra='')=>`<path d="M${pts.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${ink}" stroke-width="2.4" ${extra}/>`;
const circle=(x,y,r,fill='white',extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="2" ${extra}/>`;
function save(name,w,h,title,body,facts) {
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title"><title id="title">${esc(title)}</title><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${ink}"/></marker></defs><rect width="${w}" height="${h}" fill="white"/><g font-family="Arial, sans-serif" fill="${ink}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>\n`;
 fs.writeFileSync(path.join(out,name+'.svg'),svg);
 manifest.push({source:`/assets/img/dropbox/${name}.png`,replacement:`/assets/img/dropbox/${name}.svg`,facts});
}
function table(name,rows,widths,title='Bảng số liệu'){
 const rowH=Math.max(48,...rows.flat().map(s=>String(s).split('\n').length*23+18));
 const w=widths.reduce((a,b)=>a+b,0)+4,h=rows.length*rowH+4;
 let s='';let x=2;
 for(let c=0;c<widths.length;c++){s+=line(x,2,x,h-2);for(let r=0;r<rows.length;r++)s+=text(x+widths[c]/2,2+r*rowH+(rowH-(String(rows[r][c]).split('\n').length-1)*23)/2+7,rows[r][c],18);x+=widths[c];}
 s+=line(x,2,x,h-2);for(let r=0;r<=rows.length;r++)s+=line(2,2+r*rowH,w-2,2+r*rowH);
 save(name,w,h,title,s,{kind:'table',rows});
}
table('kkx6eq-184',[['Cân nặng (kg)','[4; 6)','[6; 8)','[8; 10)','[10; 12)','[12; 14)'],['Số quả mít','6','x','19','9','4']],[170,100,100,100,110,110]);
table('ct0116-doanh-thu',[['Doanh thu (triệu đồng)','[15; 20)','[20; 25)','[25; 30)','[30; 35)'],['Số tháng năm 2024','1','5','4','2'],['Số tháng năm 2025','3','4','3','2']],[245,110,110,110,110]);
table('ag0102-cuoc-goi',[['Nhóm','[0; 40)','[40; 80)','[80; 120)','[120; 160)','[160; 200)','[200; 240)'],['Tần số','8','10','12','6','3','1']],[100,100,110,115,120,120,120]);
table('gl0101-tan-so',[['Nhóm','[40; 50)','[50; 60)','[60; 70)','[70; 80)','[80; 90)',''],['Tần số','3','6','19','23','9','n = 60'],['Tần số tích lũy','3','9','28','51','60','']],[175,105,105,105,105,105,100]);
table('hue1001-di-bo',[['Quãng đường','[2; 3)','[3; 4)','[4; 5)','[5; 6)','[6; 7)'],['Số ngày','3','6','5','4','2']],[170,100,100,100,100,100]);
table('bn0102-tan-so',[['Nhóm','[0; 4)','[4; 8)','[8; 12)','[12; 16)','[16; 20)'],['Tần số','6','12','14','8','5']],[110,100,100,110,115,115]);
table('md0107-thoi-gian',[['Thời gian (phút)','[0; 20)','[20; 40)','[40; 60)','[60; 80)','[80; 100)'],['Số học sinh','5','9','12','10','6']],[190,105,110,110,110,120]);
table('na0121-diem',[['Điểm','[0; 2)','[2; 4)','[4; 6)','[6; 8)','[8; 10]'],['Số học sinh','0','2','10','18','10']],[160,100,100,100,100,110]);
table('na0121-dien-thoai',[['Thời gian (phút)','[0; 20)','[20; 40)','[40; 60)','[60; 80)','[80; 100)'],['Số học sinh','7','a','b','6','3']],[190,105,110,110,110,120]);
table('tn9-sbtcd-bdt-aqi',[['Khoảng giá trị AQI','Chất lượng không khí','Màu sắc'],['0 – 50','Tốt','Xanh'],['51 – 100','Trung bình','Vàng'],['101 – 150','Kém','Da cam'],['151 – 200','Xấu','Đỏ'],['201 – 300','Rất xấu','Tím'],['301 – 500','Nguy hại','Nâu']],[220,260,160]);
table('tn9-sbtcd-bpt-cuoc-taxi',[['Loại xe','Giá mở cửa\n(0 km đến 1 km)','Giá cước 29 km tiếp theo\n(trên 1 km đến 30 km)','Giá cước từ kilômét thứ 31\n(trên 30 km)'],['Xe 4 chỗ','11 000 đồng','14 500 đồng/km','11 600 đồng/km'],['Xe 7 chỗ','11 000 đồng','15 500 đồng/km','13 600 đồng/km']],[115,200,270,280]);
// Variation tables use explicit left/right limits and derivative break markers.
function variation(name,xs,signs,values,markers=[],label='f(x)'){
 const step=150,start=116,w=start+(xs.length-1)*step+60,h=values?260:104;
 let s=line(70,8,70,h-8)+line(8,53,w-8,53);
 if(values && signs.length)s+=line(8,96,w-8,96);
 s+=text(38,36,'x',21); if(signs.length)s+=text(38,81,label==='y'?'y′':'f′(x)',19);
 if(values)s+=text(38,183,label,20);
 const pos=(v)=>({high:125,mid:179,low:236}[v]||v);
 xs.forEach((x,i)=>{const px=start+i*step;s+=text(px,36,x,20);if(i&&i<xs.length-1){const m=markers[i-1]??'0';if(m==='||')s+=line(px-2,55,px-2,93)+line(px+2,55,px+2,93);else s+=text(px,81,m,20);}});
 signs.forEach((v,i)=>s+=text(start+(i+.5)*step,81,v,22));
 if(values){
  const get=(i,side)=>{const v=values[i];return Array.isArray(v)?{x:start+i*step,y:pos(v[1]),t:v[0]}:{x:start+i*step+(side==='left'?-20:20),y:pos(v[side][1]),t:v[side][0]};};
  for(let i=0;i<values.length;i++){
   const v=values[i];if(Array.isArray(v)){const p=get(i,'left');s+=text(p.x,p.y,p.t,20);}else{
    const a=get(i,'left'),b=get(i,'right');s+=text(a.x-2,a.y,a.t,20)+text(b.x+2,b.y,b.t,20)+line(start+i*step-2,98,start+i*step-2,h-8)+line(start+i*step+2,98,start+i*step+2,h-8);
   }
  }
  for(let i=0;i<values.length-1;i++){
   const a=get(i,'right'),b=get(i+1,'left');const dx=b.x-a.x,dy=b.y-a.y;const d=Math.hypot(dx,dy),pad=26;
   s+=line(a.x+dx/d*pad,a.y-6+dy/d*pad,b.x-dx/d*pad,b.y-6-dy/d*pad,false,'marker-end="url(#arrow)"');
  }
 }
 save(name,w,h,values?'Bảng biến thiên':'Bảng dấu đạo hàm',s,{kind:'variation',xs,signs,values,markers,label});
}
const v=(value,level)=>[value,level], split=(left,right)=>({left,right});
variation('wgg2ty-65',['−∞','1','2','+∞'],[],[v('−∞','low'),v('3','high'),v('0','low'),v('+∞','high')],['','']);
// The source contains only x and f(x), so omit the unused derivative row below.
variation('ct0116-bang-bien-thien',['−∞','−2','2','+∞'],['−','+','−'],[v('+∞','high'),v('−3','low'),v('5','high'),v('−∞','low')]);
variation('hue1001-bien-thien',['−∞','1','3','+∞'],['+','+','−'],[v('−1','low'),split(v('+∞','high'),v('−∞','low')),v('2','high'),v('−∞','low')],['||','0'],'y');
variation('bn0102-bien-thien',['−∞','−1','1','3','+∞'],['+','−','−','+'],[v('−∞','low'),v('−4','high'),split(v('−∞','low'),v('+∞','high')),v('4','low'),v('+∞','high')],['0','||','0']);
variation('md0107-bien-thien',['−∞','−1','2','+∞'],['+','−','+'],[v('−∞','low'),v('1','high'),v('−2','low'),v('+∞','high')]);
variation('na0121-bien-thien-1',['−∞','−2','1','+∞'],['−','+','−'],[v('+∞','high'),v('−2','low'),v('3','high'),v('−∞','low')]);
variation('na0121-bien-thien-2',['−∞','−1','1','+∞'],['+','+','−'],[v('2','low'),split(v('4','high'),v('−∞','low')),v('3','high'),v('−1','low')],['||','0'],'y');
variation('na0121-bien-thien-3',['−∞','−3','−2','1','+∞'],['−','+','+','−'],[v('+∞','high'),v('5','low'),split(v('+∞','high'),v('−∞','low')),v('0','high'),v('−∞','low')],['0','||','0'],'y');
variation('na0121-bien-thien-4',['−∞','0','3','+∞'],['+','−','+'],[v('−∞','low'),v('2','high'),v('−4','low'),v('+∞','high')]);
variation('cb001-bang-dao-ham',['−∞','−3','−1','0','2','+∞'],['+','+','−','+','−'],null,['0','0','0','0']);
variation('cb001-dau-bac-ba',['−∞','x₁','x₂','0','+∞'],['+','−','+','+'],null,['0','0','']);
variation('cb001-bang-doc-cuc-tieu',['−∞','1','3','+∞'],['+','−','+'],[v('−∞','low'),v('3','high'),v('−1','low'),v('+∞','high')]);
variation('ol10tx-bien-thien',['−∞','2','+∞'],[],[v('+∞','high'),v('−1','low'),v('+∞','high')],[''],'y');
variation('nt889-bien-thien',['−∞','−1','1','+∞'],['−','+','−'],[v('+∞','high'),v('0','low'),v('4','high'),v('−∞','low')],['0','0'],'y');
variation('gl-2021-de03-cau03-bang',['−∞','0','1','+∞'],['−','+','−'],[v('+∞','high'),split(v('−1','low'),v('−∞','low')),v('2','high'),v('−∞','low')],['||','0'],'y');
variation('gl-2021-de03-cau04-bang',['−∞','0','1','+∞'],['−','+','−'],[v('+∞','high'),v('4','low'),v('5','high'),v('−∞','low')],['0','||'],'y');
variation('gl-2021-de03-cau05-bang',['−∞','−2','0','1','2','+∞'],['−','−','+','−','+'],null,['0','0','0','0']);
variation('qb-2022-2023-8',['−∞','0','1','+∞'],['−','−','+'],[v('3','high'),split(v('−5','low'),v('+∞','high')),v('0','low'),v('+∞','high')],['||','0']);
variation('qb-2022-2023-10',['−∞','−1','2','+∞'],['+','−','+'],[v('2','low'),v('5','high'),v('−6','low'),v('2','high')]);
variation('qb-2022-2023-38',['−∞','−2','0','2','+∞'],[],[v('+∞','high'),v('1','low'),v('5','high'),v('−1','low'),v('+∞','high')],['','','']);
variation('nam-dinh-132-bang-bien-thien',['−∞','−1','0','1','+∞'],['−','−','−','−'],[v('−3','mid'),split(v('−∞','low'),v('+∞','high')),v('2','mid'),split(v('−∞','low'),v('+∞','high')),v('3','mid')],['||','||','||'],'y');
variation('tan-yen-2018-ca4',['−∞','−1','0','1','+∞'],['−','+','−','+'],[v('+∞','high'),v('0','low'),v('5/2','high'),v('0','low'),v('+∞','high')],['0','0','0'],'y');
variation('tan-yen-2018-ca8',['−∞','−1','0','1','+∞'],['+','−','+','−'],[v('−∞','low'),v('4','high'),v('3','low'),v('4','high'),v('−∞','low')],['0','0','0']);
variation('tan-yen-2018-cau-15',['−∞','−1','0','1','+∞'],['+','−','+','−'],[v('−∞','low'),v('3','high'),v('1','low'),v('3','high'),v('−∞','low')],['0','0','0'],'y');
// Analytic graphs; coordinates are derived from functions, not traced by eye.
function graph(name,fn,range,xticks,yticks,points=[],guides=[],asymptotes=[],label=''){
 const [xmin,xmax,ymin,ymax]=range,w=410,h=340,box=[42,25,340,275];
 const X=x=>box[0]+(x-xmin)/(xmax-xmin)*box[2],Y=y=>box[1]+(ymax-y)/(ymax-ymin)*box[3];
 let s=`<defs><clipPath id="plot"><rect x="42" y="25" width="340" height="275"/></clipPath></defs>`;
 s+=line(X(xmin),Y(0),X(xmax),Y(0),false,'marker-end="url(#arrow)"')+line(X(0),Y(ymin),X(0),Y(ymax),false,'marker-end="url(#arrow)"');
 s+=text(X(xmax)+12,Y(0)+5,'x',18)+text(X(0)+14,Y(ymax),'y',18)+text(X(0)+(yticks.some(t=>{const n=Array.isArray(t)?t[0]:t;return n<0&&Y(n)-Y(0)<36})?12:-12),Y(0)+21,'O',17);
 xticks.forEach(t=>{let [n,l]=Array.isArray(t)?t:[t,t];s+=text(X(n),Y(0)+23,l,17)});
 yticks.forEach(t=>{let [n,l]=Array.isArray(t)?t:[t,t];s+=text(X(0)-10,Y(n)+6,l,17,'end')});
 guides.forEach(([x,y])=>s+=poly([[X(x),Y(0)],[X(x),Y(y)],[X(0),Y(y)]],'stroke-dasharray="5 5" stroke-opacity=".55"'));
 asymptotes.forEach(([axis,n])=>s+=axis==='x'?line(X(n),Y(ymin),X(n),Y(ymax),true):line(X(xmin),Y(n),X(xmax),Y(n),true));
 let parts=[],current=[];for(let k=0;k<=900;k++){let x=xmin+(xmax-xmin)*k/900,y=fn(x);if(!Number.isFinite(y)||y<ymin-2*(ymax-ymin)||y>ymax+2*(ymax-ymin)){if(current.length)parts.push(current);current=[];}else current.push([+X(x).toFixed(3),+Y(y).toFixed(3)]);}if(current.length)parts.push(current);
 s+=`<g clip-path="url(#plot)">${parts.map(p=>poly(p,`style="stroke:${blue};stroke-width:2.8"`)).join('')}</g>`;
 points.forEach(([x,y,l,dx=14,dy=-12])=>s+=circle(X(x),Y(y),3,ink)+text(X(x)+dx,Y(y)+dy,l,18));
 if(label)s+=text(342,45,label,19);
 save(name,w,h,'Đồ thị hàm số',s,{kind:'graph',range,xticks,yticks,points,guides,asymptotes,formula:fn.toString()});
}
graph('gl0101-cuc-tri',x=>x<-1?2-6*(x+1)**2:x>1?-2+6*(x-1)**2:x*x*x-3*x,[-2.5,2.7,-5,5],[-2,-1,1,2],[-4,-2,2,4],[],[[-2,-4],[-1,2],[1,-2],[2,4]]);
// The source does not require a cubic; preserve all four annotated ordinates.
graph('hue1001-tiem-can',x=>-1+2/(x+1),[-4,4,-4,4],[-3,-1,1],[-2,-1,1],[],[[-3,-2]], [['x',-1],['y',-1]]);
graph('hue1001-cuc-tri',x=>-x*x*x+3*x-2,[-2.5,2,-5,2],[-2,-1,1],[-4,-2],[],[[-1,-4]]);
graph('bn0102-do-thi',x=>x*x*x-3*x+2,[-2.5,2.4,-1,5],[-2,-1,1],[4],[],[[-1,4]]);
graph('cb001-ham-hop',x=>-(x**4)+2*x*x+1,[-2.1,2.1,-1.5,2.8],[-2,-1,1,2],[-1,1,2]);
graph('tn23-ba-giao-diem',x=>-x*x*x+3*x-1,[-2.4,2.4,-4,2],[-1,1],[-3,1],[],[[-1,-3],[1,1]]);
graph('ha-tinh-2019-2020-do-thi',x=>(x-3)**4-2*(x-3)**2-2,[-.5,5.8,-3.8,3.8],[1,2,3,4,5],[-3,-2,-1,1,2,3]);
graph('tan-yen-2018-cau-12',x=>2*x**4+3*x*x-2,[-1.5,1.5,-3,5],[],[]);
graph('tan-yen-2018-cau-31',x=>(x-1)*(x-2),[-.5,3.3,-1,3],[1,2],[2],[],[],[], 'f′(x)');
graph('phu-tho-2018-cau-15',x=>x*x*x-3*x*x+2,[-2.1,4,-3,4],[2],[-2,2],[],[[2,-2]]);
graph('ha-tinh-2018-bac-ba',x=>-((x+3)**2)*(x+.5),[-4.8,.7,-1,3.3],[-3,-1],[2],[],[[-1,2]]);
graph('tn9-t1-ham-so-7',x=>-4*x/3,[-1.5,4,-5,2],[3],[-4],[[3,-4,'M']],[[3,-4]],[],'(D)');
graph('tn9-t2-parabol-1',x=>x*x/2,[-3.2,3.2,-1,4],[-2,2],[2],[[2,2,'A']], [[-2,2],[2,2]],[],'(P)');
graph('tn9-t2-parabol-2',x=>-x*x/2,[-2.8,2.8,-3,1],[[-Math.SQRT2,'−√2'],[Math.SQRT2,'√2']],[-1],[],[[-Math.SQRT2,-1],[Math.SQRT2,-1]],[],'(P)');
graph('tn9-t1-doc-do-thi-2',x=>-1.5*x+3,[-1.2,3.6,-2,4.4],[2],[3],[[0,3,'A',-24,-12],[2,0,'B',15,-14]]);
graph('tn9-oniv-parabol-1',x=>-4*x*x/9,[-4,4,-5.5,1],[-3,3],[-4],[[3,-4,'M',16,5]],[[-3,-4],[3,-4]],[],'(P)');

// Geometry primitives. Right-angle marks are constructed from unit edge vectors.
function right(a,b,c,size=13){const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]],d=Math.hypot(...u),e=Math.hypot(...v);const p=[b[0]+u[0]/d*size,b[1]+u[1]/d*size],q=[b[0]+v[0]/e*size,b[1]+v[1]/e*size];return poly([p,[p[0]+q[0]-b[0],p[1]+q[1]-b[1]],q]);}
function labels(points){return Object.entries(points).map(([n,[x,y,dx=0,dy=-12]])=>text(x+dx,y+dy,n,21)).join('');}
function pyramid(name,diagonals=false,triangle=false){
 const P={S:[125,30,0,-10],A:[125,185,-17,-5],B:[45,275,-15,18],C:[275,275,8,20],D:[355,185,17,2]};
 let s=poly([P.S.slice(0,2),P.B.slice(0,2),P.C.slice(0,2),P.S.slice(0,2)]);
 if(triangle){P.C=[345,195,15,2];s=poly([P.S.slice(0,2),P.B.slice(0,2),P.C.slice(0,2),P.S.slice(0,2)])+line(...P.S.slice(0,2),...P.A.slice(0,2))+line(...P.A.slice(0,2),...P.B.slice(0,2))+line(...P.A.slice(0,2),...P.C.slice(0,2),true);delete P.D;}
 else {s+=poly([P.S.slice(0,2),P.D.slice(0,2),P.C.slice(0,2)])+poly([P.B.slice(0,2),P.A.slice(0,2),P.D.slice(0,2)],'stroke-dasharray="6 5"')+line(...P.S.slice(0,2),...P.A.slice(0,2),true);}
 if(diagonals){s+=line(...P.A.slice(0,2),...P.C.slice(0,2),true)+line(...P.B.slice(0,2),...P.D.slice(0,2),true);if(diagonals==='O')P.O=[200,230,0,-12];}
 save(name,400,315,'Hình chóp với tên các đỉnh',s+labels(P),{kind:'pyramid',diagonals,triangle,points:P});
}
pyramid('ct0116-hinh-chop');pyramid('ag0102-hinh-chop','O');pyramid('hue1001-hinh-chop',true);pyramid('bn0102-chop');pyramid('tn23-nhi-dien',false,true);
function box(name,front,back,diagonal=false){
 const coords=[[65,135],[255,135],[255,300],[65,300],[145,55],[335,55],[335,220],[145,220]];
 let s='';for(const [a,b,d] of [[0,1],[1,2],[2,3],[3,0],[0,4],[4,5],[5,1],[5,6],[6,2],[3,7,true],[7,6,true],[7,4,true]])s+=line(...coords[a],...coords[b],d);
 if(diagonal)s+=line(...coords[4],...coords[1])+line(...coords[7],...coords[2],true)+line(...coords[3],...coords[6],true);
 const names=[...front,...back],points={};coords.forEach((p,i)=>{points[names[i]]=[...p,i===0||i===3||i===4||i===7?-15:15,i===2||i===3?22:-10]});s+=labels(points);
 save(name,390,340,'Hình hộp và các đỉnh',s,{kind:'box',points,diagonal});
}
box('ag0102-lap-phuong',['A′','B′','B','A'],['D′','C′','C','D'],true);
box('bn0102-hop',['A′','B′','B','A'],['D′','C′','C','D']);
box('na0121-hop',['A','D','D′','A′'],['B','C','C′','B′']);
box('thai-nguyen-0121-lap-phuong',['A','B','B′','A′'],['D','C','C′','D′']);
// Scaled exact right triangles: height squared equals the product of projections.
function altitude(name,names,bh,hc,notes=[],showHeight=true){
 const unit=330/(bh+hc),height=Math.sqrt(bh*hc)*unit,H=[45+bh*unit,245],A=[H[0],245-height],B=[45,245],C=[375,245];
 const pts={[names[0]]:[...A,0,-15],[names[1]]:[...B,-15,18],[names[2]]:[...C,14,18]};
 let s=poly([A,B,C,A])+right(B,A,C);if(showHeight){pts[names[3]]=[...H,0,25];s+=line(...A,...H)+right(A,H,C);}
 for(const [kind,label] of notes){if(kind==='left')s+=text((A[0]+B[0])/2-25,(A[1]+B[1])/2,label,19);if(kind==='right')s+=text((A[0]+C[0])/2+30,(A[1]+C[1])/2,label,19);if(kind==='height')s+=text(A[0]+32,(A[1]+H[1])/2,label,18);if(kind==='bh')s+=text((B[0]+H[0])/2,280,label,19);if(kind==='hc')s+=text((H[0]+C[0])/2,280,label,19);}
 save(name,425,310,'Tam giác vuông và đường cao',s+labels(pts),{kind:'right-triangle',names,bh,hc,notes,points:pts});
}
altitude('tn9-hg-1-q1',['A','B','C','H'],9,16);
altitude('tn9-hg-1-q2',['M','N','P','H'],9,16);
altitude('tn9-hg-1-q3',['A','B','C','H'],5.4,9.6,[['left','9 cm'],['right','12 cm']]);
altitude('tn9-hg-1-q5',['A','B','C','I'],5,28.8,[['left','13 cm'],['height','12 cm']]);
altitude('tn9-hgx-1-q1',['I','E','K','H'],9,16,[],false);
altitude('tn9-onhinh-2',['O','E','F','M'],5,11,[['left','x'],['right','y'],['bh','5 cm'],['hc','11 cm']]);
function cornerTriangle(name,names,a,b,notes){
 const scale=320/b,A=[65,260],B=[65,260-a*scale],C=[385,260],t=a*a/(a*a+b*b),H=[B[0]+t*(C[0]-B[0]),B[1]+t*(C[1]-B[1])];
 let s=poly([A,B,C,A])+line(...A,...H)+right(B,A,C)+right(A,H,C);const P={[names[0]]:[...A,-18,20],[names[1]]:[...B,0,-14],[names[2]]:[...C,14,16],[names[3]]:[...H,12,-8]};
 for(const [x,y,label] of notes)s+=text(x,y,label,19);
 save(name,435,340,'Tam giác vuông với đường cao','<g transform="translate(0 22)">'+s+labels(P)+'</g>',{kind:'corner-triangle',names,a,b,notes,points:P});
}
cornerTriangle('tn9-hg-1-q4',['O','E','F','I'],1,2,[[107,100,'3 cm'],[265,175,'12 cm']]);
cornerTriangle('tn9-onhinh-1',['I','H','K','O'],3.6,4.8,[[33,155,'3,6 cm'],[225,291,'4,8 cm'],[114,193,'x'],[280,161,'y']]);
cornerTriangle('tn9-onhinh-5',['A','B','C','H'],1,Math.sqrt(3),[[35,175,'a'],[220,292,'a√3'],[260,145,'2a'],[82,216,'α'],[335,250,'30°']]);
{
 const A=[155,50],B=[45,240],C=[345,240],H=[155,240];
 save('tn9-hgx-1-q3',400,285,'Tam giác có các góc 60° và 45°',poly([A,B,C,A])+line(...A,...H)+right(A,H,C)+labels({A:[...A,0,-14],B:[...B,-15,15],C:[...C,15,15],H:[...H,0,25]})+text(78,219,'60°')+text(304,223,'45°')+text(73,133,'10 cm'),{kind:'triangle',AB:10,B:60,C:45});
}
{
 let s=poly([[50,260],[50,50],[230,50],[230,260],[50,260],[410,260],[50,50]])+line(50,260,230,50)+line(230,50,410,260)+right([50,50],[50,260],[230,260])+right([230,50],[230,260],[410,260]);
 s+=labels({A:[50,260,-14,20],B:[50,50,-12,-10],I:[230,50,5,-14],D:[230,260,0,24],C:[410,260,15,12],K:[170,120,8,-12]})+text(28,155,'a')+text(365,246,'30°');
 save('ol10tx-hinh-chu-nhat',455,305,'Hình chữ nhật ABID và tam giác ABC',s,{kind:'rectangle-triangle',D:'midpoint AC',K:'AI intersection BC'});
}
{
 const segs=[['A','B',35,180,131,52],['M','N',208,180,166,36],['G','H',260,100,410,100],['I','K',300,180,390,150],['P','Q',460,52,556,180]];
 const s=segs.map(([a,b,x1,y1,x2,y2])=>line(x1,y1,x2,y2)+circle(x1,y1,2,ink)+circle(x2,y2,2,ink)+text(x1-8,y1+21,a)+text(x2+9,y2-9,b)).join('');
 save('l6ocr-doan-thang',600,225,'Năm đoạn thẳng để so sánh độ dài',s,{kind:'segments',segments:segs});
}
{
 const A=[55,40],B=[295,40],C=[295,280],D=[55,280],M=[295,160],N=[135,280];
 save('tbhsg-hinh-vuong',350,320,'Hình vuông ABCD và các điểm M, N',poly([A,B,C,D,A])+poly([A,M,N,A])+labels({A:[...A,-15,-10],B:[...B,12,-10],C:[...C,12,20],D:[...D,-15,20],M:[...M,18,0],N:[...N,0,25]}),{kind:'square',M:'midpoint BC',CNoverND:2});
}
{
 const s=`<path d="M30 230A190 190 0 0 1 410 230" fill="none" stroke="${blue}" stroke-width="2.5"/>`+line(30,230,410,230)+poly([[85.65,230],[85.65,95.65],[354.35,95.65],[354.35,230]]);
 save('thai-nguyen-0121-nua-duong-tron',440,260,'Hình chữ nhật nội tiếp nửa đường tròn',s,{kind:'semicircle-rectangle'});
}
function grid(x,y,n,size){let s='';for(let i=0;i<=n;i++)s+=line(x+i*size,y,x+i*size,y+n*size)+line(x,y+i*size,x+n*size,y+i*size);return s;}
save('ht11-2019-luoi',390,350,'Hai lưới vuông nối tại một đỉnh',grid(45,35,3,55)+grid(210,200,2,55)+text(29,30,'A',22)+text(265,188,'C',22)+text(336,325,'B',22),{kind:'grid',sizes:[3,2],C:[1,0]});
save('phu-tho-2018-luoi-hai-kien',330,330,'Lưới 4 × 4',grid(40,35,4,62)+text(25,303,'A',22)+text(300,28,'B',22),{kind:'grid',sizes:[4]});
function circleAltitude(name,full,bh,hc,names,notes){
 const unit=320/(bh+hc),L=[45,230],R=[365,230],center=[205,230],radius=160,H=[45+bh*unit,230],T=[H[0],230-Math.sqrt(bh*hc)*unit];
 let s=full?circle(...center,radius):`<path d="M45 230A160 160 0 0 1 365 230" fill="none" stroke="${ink}" stroke-width="2"/>`;
 s+=poly([L,T,R,L])+line(...T,...H)+right(T,H,R)+circle(...center,2,ink);
 s+=labels({[names[0]]:[...L,-15,10],[names[1]]:[...R,15,10],[names[2]]:[...T,0,-15],[names[3]]:[...H,0,24],O:[...center,0,25]});
 notes.forEach(([x,y,t])=>s+=text(x,y,t,19));
 save(name,415,full?415:280,'Đường cao trong tam giác nội tiếp đường tròn',s,{kind:'circle-altitude',full,bh,hc,names});
}
circleAltitude('tn9-onhinh-3',true,1,3,['A','B','M','I'],[[82,258,'m'],[255,258,'n'],[108,164,'x']]);
circleAltitude('tn9-onhinh-4',false,4,9,['M','N','P','Q'],[[92,218,'4'],[253,218,'9']]);
{
 const O=[350,40],A=[350,280],C=[43,280],B=[126,280];
 const s=poly([C,O,A,C])+line(...B,...O)+right(O,A,B)+labels({O:[...O,0,-15],A:[...A,10,24],B:[...B,0,25],C:[...C,-10,23]})+text(83,260,'38°')+text(161,262,'47°')+text(83,304,'2 m');
 save('tn9-onhinh-13',400,340,'Hai góc nâng đến đỉnh cây',s,{kind:'elevation',BC:2,angles:[38,47]});
}
function river(name,width,angle,distance){
 const A=[95,250],B=[95,55],C=[distance?230:374,55];let s='<rect x="30" y="55" width="365" height="195" fill="#e8f6f8"/>'+line(25,55,400,55)+line(25,250,400,250)+line(...A,...B,true)+line(...A,...C,true)+right(A,B,C)+labels({A:[...A,-14,24],B:[...B,-12,-13],C:[...C,10,-13]})+text(54,165,width+' m',19);
 if(distance)s+=text(198,161,distance+' m',19);else s+=text(145,237,angle+'°',20);
 save(name,430,290,'Đường đi của thuyền qua sông',s,{kind:'river',width,angle,distance});
}
river('tn9-onhinh-14',280,null,340);river('tn9-onhinh-15',320,35,null);
{
 const s=`<path d="M100 65V255A85 25 0 0 0 270 255V65" fill="#edf8fa" stroke="${ink}" stroke-width="2.3"/><ellipse cx="185" cy="65" rx="85" ry="25" fill="white" stroke="${ink}" stroke-width="2.3"/><path d="M100 255A85 25 0 0 1 270 255" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="6 5"/>`+line(66,65,66,255,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+line(100,302,270,302,false,'marker-start="url(#arrow)" marker-end="url(#arrow)"')+text(36,166,'16 cm',18)+text(185,331,'10 cm',20);
 save('tn9-trunoncau-1',330,350,'Hình trụ đường kính 10 cm, cao 16 cm',s,{kind:'cylinder',diameter:10,height:16});
}
// Counting pictograms have one semantic group per object for exact count checks.
const icons={
 chair:`<path d="M12 38V8Q30-3 48 8V38M18 10V34M27 8V34M36 8V34M44 10V34M8 39Q30 31 52 39L48 51H12ZM14 51L10 68M46 51L50 68" fill="#e1f4f6" stroke="${ink}" stroke-width="2.5"/>`,
 pillow:`<path d="M8 8Q30 14 52 8Q46 27 52 46Q30 40 8 46Q14 27 8 8Z" fill="#d9f0f5" stroke="${ink}" stroke-width="2.5"/>`,
 marble:`<circle cx="22" cy="22" r="17" fill="#d6f1f6" stroke="${ink}" stroke-width="2"/><path d="M15 7Q31 19 15 37M26 6Q10 24 29 37" fill="none" stroke="${blue}" stroke-width="2"/>`,
 robot:`<path d="M28 9V2" stroke="${ink}" stroke-width="2"/><circle cx="28" cy="2" r="2" fill="${blue}"/><rect x="12" y="10" width="32" height="24" rx="6" fill="#d6f1f6" stroke="${ink}" stroke-width="2"/><circle cx="21" cy="22" r="3"/><circle cx="35" cy="22" r="3"/><rect x="14" y="38" width="28" height="26" rx="4" fill="#d6f1f6" stroke="${ink}" stroke-width="2"/><path d="M8 41L4 56M48 41L52 56M21 64V73H12M35 64V73H44M22 47H34M22 54H34" fill="none" stroke="${ink}" stroke-width="3"/>`,
 sandwich:`<path d="M8 8Q30 2 62 8L8 62ZM16 66L66 16V66Z" fill="#fbe69a" stroke="${ink}" stroke-width="2.5"/><path d="M16 13L55 13M22 60H59V24" fill="none" stroke="#b49136" stroke-width="2"/>`
};
function countGroup(kind,counts,x,y,dx,dy){return counts.map((n,r)=>Array.from({length:n},(_,c)=>`<g data-object="${kind}" transform="translate(${x+c*dx} ${y+r*dy})">${icons[kind]}</g>`).join('')).join('');}
save('mguide-dem-ghe',510,210,'Hai hàng ghế',countGroup('chair',[6,5],25,20,80,95),{kind:'count',object:'chair',rows:[6,5]});
save('mguide-dem-goi',440,300,'Bốn hàng gối',countGroup('pillow',[5,5,5,4],20,15,84,70),{kind:'count',object:'pillow',rows:[5,5,5,4]});
save('g1-bridge-dem-bi',720,220,'Ba ô đựng bi',line(240,15,240,205)+line(480,15,480,205)+countGroup('marble',[3,2,3],32,25,55,60)+countGroup('marble',[1,3,4],255,25,53,60)+countGroup('marble',[3,4,3],495,25,53,60),{kind:'count',object:'marble',groups:[[3,2,3],[1,3,4],[3,4,3]]});
save('g1-bridge-dem-robot',540,300,'Hai ô rô-bốt',line(270,10,270,290)+countGroup('robot',[3,3],28,65,78,95)+countGroup('robot',[3,3,3],298,15,78,95),{kind:'count',object:'robot',groups:[[3,3],[3,3,3]]});
save('book10-banh-mi',495,100,'Năm chiếc bánh được chia đôi',countGroup('sandwich',[5],15,12,95,0),{kind:'count',object:'sandwich',rows:[5],halves:10});
{
 let s='';['#e87575','#8f78c9','#8f78c9','#e87575','#8f78c9'].forEach((color,i)=>s+=`<g data-object="lollipop" transform="translate(${25+i*85} 15)">${line(25,30,35,80)}<ellipse cx="25" cy="24" rx="23" ry="18" fill="${color}" stroke="${ink}" stroke-width="2"/></g>`);
 save('book07-keo-mut',440,110,'Những chiếc kẹo còn lại',s,{kind:'count',object:'lollipop',rows:[5]});
}
{
 const p=Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?36:78;return [100+r*Math.cos(a),95+r*Math.sin(a)]});
 save('book01-bau-troi',200,190,'Ngôi sao trong bầu trời',`<g data-object="star">${poly([...p,p[0]],'style="fill:#ffe066;stroke-width:3"')}</g>`,{kind:'count',object:'star',rows:[1]});
}

// Additional heavily degraded scans with explicit mathematical data in the stem.
{
 const X=x=>50+x*55,Y=y=>300-y*29;
 const curve=[];for(let i=0;i<=500;i++){const x=i/100;curve.push([X(x),Y(Math.abs(x*x-4*x+3))]);}
 let s=poly([[X(0),Y(3)],[X(5),Y(8)],...curve.slice().reverse(),[X(0),Y(3)]],'style="fill:#d9f0f5;stroke:none"');
 s+=line(X(-.5),Y(0),X(5.6),Y(0),false,'marker-end="url(#arrow)"')+line(X(0),Y(-.3),X(0),Y(9),false,'marker-end="url(#arrow)"');
 const full=[];for(let i=-30;i<=540;i++){const x=i/100;full.push([X(x),Y(Math.abs(x*x-4*x+3))]);}
 s+=poly(full,'style="stroke:#087f9c;stroke-width:2.5"')+line(X(-.3),Y(2.7),X(5.4),Y(8.4));
 s+=text(X(5.6)+9,Y(0)+5,'x')+text(X(0)+13,Y(9),'y')+text(X(0)-12,Y(0)+20,'O');
 for(const n of [1,2,3,5])s+=text(X(n),Y(0)+22,n,17);
 for(const n of [1,3,8])s+=text(X(0)-12,Y(n)+5,n,17,'end');
 s+=poly([[X(5),Y(0)],[X(5),Y(8)],[X(0),Y(8)]],'stroke-dasharray="5 5" stroke-opacity=".5"');
 save('nt889-dien-tich',400,340,'Miền giữa đường thẳng và đồ thị trị tuyệt đối',s,{kind:'integral-area',curves:['abs(x*x-4*x+3)','x+3'],intersections:[[0,3],[5,8]],zeroes:[1,3]});
}
{
 let s=grid(55,50,4,55)+text(42,291,'A',22)+text(289,42,'B',22);
 s+=line(75,310,145,310,false,'marker-end="url(#arrow)"')+text(110,335,'Sang phải',16)+line(30,250,30,180,false,'marker-end="url(#arrow)"');
 s+=line(260,30,190,30,false,'marker-end="url(#arrow)"')+text(225,17,'Sang trái',15)+line(310,75,310,145,false,'marker-end="url(#arrow)"');
 save('thai-nguyen-0121-robot',345,355,'Lưới 4 × 4 và hướng đi từ A, B',s,{kind:'grid',sizes:[4],directionsA:['right','up'],directionsB:['left','down']});
}
{
 let s=circle(150,140,105,'#e6f2f5')+circle(150,140,15,'#f9eacb');
 for(const r of [25,35,75,85,95])s+=circle(150,140,r,'none','style="stroke-width:1.2"');
 s+=text(150,262,'100 vòng vải (sơ đồ)',17);
 s+=line(150,140,165,140)+text(190,145,'5 cm',16)+line(233,70,275,35)+text(275,25,'0,3 cm',18);
 save('vp11-2019-cuon-vai',335,270,'Mặt cắt các vòng vải đồng tâm quanh lõi',s,{kind:'concentric-roll',coreRadius:5,thickness:.3,layers:100});
}

require('./reviewed-figures-round2.js')({save,text,line,poly,circle,labels,right,graph,grid,ink,blue});

// Resolve only references to explicitly reviewed replacements, leaving source PNGs intact.
const dataFile=path.join(root,'data/library-online.json');let data=fs.readFileSync(dataFile,'utf8');
for(const {source,replacement} of manifest)data=data.replaceAll(source,replacement);
fs.writeFileSync(dataFile,data);
fs.writeFileSync(path.join(root,'tools/reviewed-figure-replacements.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(`Rebuilt ${manifest.length} verified vector figures.`);
