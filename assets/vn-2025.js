/* Shared by the static site generator and the ten interactive figures. */
(function(){
  'use strict';
  const defs={
    cubic:['Bán kính r của đoạn [−r, r]',2,5,.1,3,'Kéo đầu mút ra xa gốc tọa độ. Các chấm cam đánh dấu mọi điểm cho giá trị lớn nhất trên đoạn đang xét.'],
    decay:['Ngày sau khi dùng thuốc',0,30,1,25,'Đường đứt ngang đánh dấu 0,25 mg/lít. Thử chuyển qua lại giữa ngày 24 và ngày 25.'],
    motion:['Thời gian (giây)',0,6,.01,5,'Đường xanh biểu diễn hoành độ theo thời gian. Dùng phím mũi tên để dịch từng phần trăm giây.'],
    inbox:['Tin thường trong 60 tin bị đánh dấu',0,60,1,6,'Giữ nguyên 323 tin thường trong số 340 tin được cho qua. Thử các giá trị 17 và 57.'],
    triangle:['Số ở đỉnh B',12,18,1,15,'Cố định A bằng 11 và C bằng 19. Ba số trên cạnh là trung bình của hai đầu mút. Những ô có vấn đề được tô cam.'],
    profit:['Số sản phẩm',1526,1545,1,1536,'Đường ngang đánh dấu mức lãi 100 triệu đồng. Mỗi chấm tương ứng với một sản lượng nguyên.'],
    menu:['Số suất loại 50 nghìn đồng',0,50,1,35,'Mỗi hàng ứng với một số suất loại hai. Chấm cam chọn điểm nguyên ngoài cùng bên phải hàng đó.'],
    slice:['Chiều cao SH theo bội của √3',.5,2,.05,1,'Lát cắt SBD, nhìn dọc theo AC. Hệ số 1 ứng với hình chóp của đề thi. Đoạn cam là đường vuông góc chung.'],
    shelf:['Cách đặt ba vạch',1,20,1,7,'Giữ nguyên thứ tự bảy cuốn A đến G. Duyệt đủ 20 cách đặt ba vạch vào sáu khe.'],
    cap:['Bán kính miệng khoét (cm)',.5,3.7,.1,3.5,'Mặt cắt dọc của phần gỗ và chỏm cầu. Bán kính cầu luôn bằng 5,8 cm. Phần cam biểu thị lượng gỗ lấy đi.']
  };
  const f=(v,n=2)=>Number(v.toFixed(n)).toLocaleString('vi-VN',{maximumFractionDigits:n});
  const pc=v=>f(v,2)+'%';
  const green='#09685d',orange='#ae4816',ink='#254747',grid='#829e98';
  const round=x=>Number(x.toFixed(2));
  const line=(x,y,u,v,c=grid,dash='')=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" fill="none" stroke="'+c+'" stroke-width="1.5" stroke-dasharray="'+dash+'"/>';
  const point=(x,y,c=orange,r=5)=>'<circle cx="'+round(x)+'" cy="'+round(y)+'" r="'+r+'" fill="'+c+'" stroke="white" stroke-width="1.5"/>';
  const text=(x,y,t,c=ink,align='middle')=>'<text text-anchor="'+align+'" x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="'+c+'">'+t+'</text>';
  function path(a,b,X,Y,fn,area=false){
    const pts=[];
    for(let i=0;i<=180;i++){
      const x=a+(b-a)*i/180;
      pts.push(round(X(x))+' '+round(Y(fn(x))));
    }
    if(area) pts.push(round(X(b))+' '+Y(0),round(X(a))+' '+Y(0));
    return 'M'+pts.join('L')+(area?'Z':'');
  }
  const plot=(p,c=green)=>'<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linejoin="round"/>';
  function view(kind,n){
    let desc='',s='',height=186;
    const bars=(name,val,other,w,m,unit)=> {
      height=112;
      return [[name,val,green],[other,w,orange]].map(([label,x,color],j)=>{
        const y=18+j*56;
        return text(12,y,label,color,'start')+text(386,y,f(x)+unit,color,'end')+
        '<rect x="12" y="'+(y+9)+'" width="374" height="12" fill="#e5efec" rx="5"/>'+
        '<rect x="12" y="'+(y+9)+'" width="'+round(374*x/m)+'" height="12" rx="5" fill="'+color+'"/>';
      }).join('');
    };
    switch(kind) {
      case 'cubic':{
        height=230;
        const X=x=>200+35*x,Y=y=>101-.99*y,F=x=>x**3-12*x-8;
        const best=Math.max(8,F(n));
        s=line(16,Y(0),386,Y(0))+line(200,14,200,201)+plot(path(-5,5,X,Y,F),grid)+plot(path(-n,n,X,Y,F))+
          line(X(-n),14,X(-n),199,green,'3 3')+line(X(n),14,X(n),199,green,'3 3')+line(20,Y(best),382,Y(best),orange,'3 4')+
          [-5,-2,0,2,4,5].map(x=>text(X(x),220,x)).join('');
        if(n<=4)s+=point(X(-2),Y(8));
        if(n>=4)s+=point(X(n),Y(best));
        desc='Giá trị lớn nhất bằng '+f(best,3)+' tại '+(n===4?'cả x = −2 và x = 4':n>4?'x = '+f(n):'x = −2')+'. Giá trị đầu phải là '+f(F(n),3)+'.';break;
      }
      case 'decay':{
        height=209;
        const X=x=>34+11.4*x,Y=y=>175-y*40,F=t=>4*2**(-t/6);
        s=line(34,8,34,175)+line(34,175,380,175)+line(34,Y(.25),380,Y(.25),orange,'5 4')+
          [1,2,3,4].map(y=>text(16,Y(y)+4,y)).join('')+
          [0,6,12,18,24,30].map(x=>text(X(x),197,x)).join('')+plot(path(0,30,X,Y,F))+
          line(X(n),Y(F(n)),X(n),175,green,'3 3')+point(X(n),Y(F(n)));
        desc='Ngày '+n+' có '+f(F(n),5)+' mg/lít, '+(n===24?'đúng bằng':n>24?'thấp hơn':'cao hơn')+' mức 0,25 mg/lít.';break;
      }
      case 'motion':{
        height=214;
        const X=x=>49+54*x,Y=y=>180-y*.17,S=t=>300*t+t*t,F=t=>5+S(t)/2;
        s=line(49,10,49,180)+line(49,180,380,180)+line(49,Y(768),380,Y(768),orange,'4 4')+
         text(42,Y(768)+4,'768',orange,'end')+text(42,Y(400)+4,'400',ink,'end')+plot(path(0,6,X,Y,F))+
         [0,1,2,3,4,5,6].map(x=>text(X(x),201,x)).join('')+line(X(n),Y(F(n)),X(n),180,grid,'3 3')+point(X(n),Y(F(n)));
        desc='Quãng đường '+f(S(n),4)+' m. Hoành độ '+f(F(n),5)+' m, '+(F(n)>768?'vượt ':'còn thiếu ')+f(Math.abs(F(n)-768),5)+' m so với mốc 768 m.';break;
      }
      case 'inbox':{
        const rate=32300/(323+n);
        s=bars('Tin thường trong nhóm qua lọc',95,'Qua lọc trong nhóm tin thường',rate,100,'%');
        desc='Có '+(323+n)+' tin thường. Tỉ lệ qua lọc trong nhóm này là 323/'+(323+n)+' ≈ '+pc(rate)+'. Tỉ lệ tin thường trên cả hộp thư là '+pc((323+n)/4)+'.';break;
      }
      case 'triangle':{
        height=250;
        s='<path d="M200 28L60 220H340Z" stroke="'+green+'" stroke-width="2.5" fill="#fff9ea"/>';
        const odd=n%2===1,collision=n===15;
        [[200,28,11,'A'],[60,220,n,'B'],[340,220,19,'C'],[130,124,(11+n)/2,'M'],[200,220,(n+19)/2,'N'],[270,124,15,'P']].forEach(([x,y,v,k],i)=>{
          const bad=(!odd&&(i===3||i===4))||(collision&&(i===1||i===5));
          s+=point(x,y,bad?orange:i<3?green:'#43635e',22)+text(x,y+5,f(v),'white')+text(x+(i===1||i===3?-33:33),i===4?y-11:y+4,k);
        });
        desc=collision?'B và P đều bằng 15. Không được dùng một số hai lần.':odd?'Hợp lệ. Sáu số nguyên khác nhau và ba cạnh đều tạo cấp số cộng.':'M và N không nguyên vì B chẵn, còn A và C lẻ.';break;
      }
      case 'profit':{
        height=218;
        const L=x=>-10*x*x+100000*x-30000000,X=x=>30+(x-1526)*18,Y=x=>99-(L(x)-1e8)/8550;
        s=line(17,99,385,99,green,'5 3')+text(23,87,'100 triệu',green,'start')+line(X(n),Y(n),X(n),184,grid,'4 3')+
          [1526,1530,1535,1540,1545].map(x=>text(X(x),207,x)).join('');
        for(let i=1526;i<=1545;i++)s+=point(X(i),Y(i),i===n?orange:green,i===n?6.5:3.5);
        desc='Lợi nhuận '+f(L(n))+' đồng. '+(L(n)>1e8?'Vượt ':'Còn thiếu ')+f(Math.abs(L(n)-1e8))+' đồng so với mục tiêu.';break;
      }
      case 'menu':{
        height=262;
        const x=Math.min(Math.floor((165-3*n)/2),100-2*n);
        const X=t=>42+4*t,Y=t=>224-4*t;
        s='<path d="M42 224L372 224L162 84L42 24Z" fill="#c0e8da" stroke="'+green+'" stroke-width="2"/>'+
          line(42,9,42,224)+line(42,224,388,224)+text(385,215,'x')+text(55,16,'y')+
          [0,30,60,82].map(i=>text(X(i),247,i)).join('')+[15,35,50].map(i=>text(23,Y(i)+5,i)).join('')+
          line(42,Y(n),X(x),Y(n),orange)+line(X(x),Y(n),X(x),224,orange,'4 4')+point(162,84,ink,4)+point(X(x),Y(n));
        desc='Bán '+x+' suất loại một và '+n+' suất loại hai, thu '+f(30*x+50*n)+' nghìn đồng. Dư '+(165-2*x-3*n)+' cốc và '+(100-x-2*n)+' túi.';break;
      }
      case 'slice':{
        height=260;
        const h=90*n,Sx=240,Sy=212-h,Dx=120,Ox=210;
        const t=(Ox-Dx)*120/(120**2+h*h),kx=Dx+120*t,ky=212-h*t;
        const ux=120/Math.hypot(120,h),uy=-h/Math.hypot(120,h),a=9;
        s=line(105,212,311,212,ink)+line(Dx,212,Sx,Sy,green)+line(Sx,Sy,300,212,green)+line(Sx,Sy,Sx,212,ink,'4 3')+
          line(Ox,212,kx,ky,orange)+plot('M'+(kx+a*ux)+' '+(ky+a*uy)+'l'+(-a*uy)+' '+(a*ux)+'l'+(-a*ux)+' '+(-a*uy),orange)+
          point(kx,ky,orange,3.7)+text(kx-10,ky-11,'K',orange)+point(Sx,Sy,green,4)+text(Sx,Sy-11,'S')+
          [[120,'D'],[210,'O'],[240,'H'],[300,'B']].map(([x,t])=>point(x,212,ink,3.5)+text(x,236,t)).join('');
        desc='SH ≈ '+f(n*Math.sqrt(3),4)+'. Khoảng cách OK ≈ '+f(3*Math.sqrt(3)*n/Math.sqrt(16+9*n*n),5)+'.';break;
      }
      case 'shelf':{
        height=99;
        const sets=[];
        for(let i=1;i<=4;i++)for(let j=i+1;j<=5;j++)for(let k=j+1;k<=6;k++)sets.push([i,j,k]);
        const chosen=sets[n-1],groups=[''];
        for(let i=0;i<7;i++){
          if(chosen.includes(i))groups.push('');
          const x=24+51*i,v='ABCDEFG'[i];groups[groups.length-1]+=v;
          s+='<rect x="'+x+'" y="12" width="42" height="69" rx="5" fill="'+[green,'#31577a',orange,'#57516c'][groups.length-1]+'"/>'+
            text(x+21,53,v,'white');
          if(chosen.includes(i))s+=line(x-4.5,3,x-4.5,93,ink);
        }
        desc=groups.join(' / ')+'. Số sách ở bốn ngăn lần lượt là '+groups.map(g=>g.length).join(', ')+'.';break;
      }
      case 'cap':{
        const R=5.8,d=Math.sqrt(R*R-n*n),h=n*n/(R+d),r=34*n,z=34*h;
        height=147;
        s='<path d="M74.2 48H325.8L376.8 99H23.2Z" fill="#f5d698" stroke="#82541a" stroke-width="1.8"/>'+
          '<path d="M'+(200-r)+' 48A197.2 197.2 0 0 0 '+(200+r)+' 48Z" stroke="'+orange+'" stroke-width="2" fill="#f5ae78"/>'+
          line(200,48,200,48+z,ink,'3 2')+line(200-r,39,200+r,39,ink)+point(200+r,39,ink,3)+point(200-r,39,ink,3)+
          text(200,25,'Miệng rộng '+f(n*2)+' cm')+text(200,127,'Đáy lớn 10,4 cm');
        desc='Chiều sâu '+f(h,5)+' cm. Lấy đi '+f(Math.PI*h*h*(R-h/3),4)+' cm³, còn '+f(119.94-Math.PI*h*h*(R-h/3),4)+' cm³.';break;
      }
      default:throw Error('Unknown article exercise');
    }
    return (s?'<svg viewBox="0 0 400 '+height+'" aria-hidden="true" focusable="false">'+s+'</svg>':'')+
      '<p class="dd-result">'+desc+'</p>';
  }
  function figure(key){
    const [name,min,max,step,v,note]=defs[key];
    return '<figure class="dd-lab" data-example="'+key+'"><figcaption>'+note+'</figcaption>'+
      '<label for="dd-control"><span>'+name+'</span><b>'+f(v)+'</b></label>'+
      '<input id="dd-control" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" disabled>'+
      '<div class="dd-view" aria-live="polite">'+view(key,v)+'</div></figure>';
  }
  if(typeof module!=='undefined' && module.exports){ module.exports=figure;return; }
  const bar=document.querySelector('.dd-filter');
  if(bar){
    const buttons=Array.from(bar.querySelectorAll('button')),list=Array.from(document.querySelectorAll('.dd-list li'));
    bar.hidden=false;
    buttons.forEach(btn=>btn.addEventListener('click',()=>{
      const country=btn.dataset.nation;
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      list.forEach(row=>{row.hidden=!!country&&!row.dataset.places.split('|').includes(country);});
      bar.querySelector('output').textContent=list.filter(row=>!row.hidden).length+' bài';
    }));
  }
  const fig=document.querySelector('.dd-lab');
  if(fig){
    const input=fig.querySelector('input');
    const change=()=>{
      const n=Number(input.value);
      fig.querySelector('b').textContent=f(n);
      fig.querySelector('.dd-view').innerHTML=view(fig.dataset.example,n);
    };
    input.disabled=false;
    input.addEventListener('input',change);
    change();
  }
})();
