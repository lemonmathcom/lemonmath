/* Shared by the static site generator and the twelve interactive figures. */
(function(){
  'use strict';
  const defs={
    prism:['Độ dịch ngang của đáy trên',-55,55,5,30,'Dịch đáy trên sang trái hoặc phải. Mũi tên cam ở trên và đoạn đứt ở dưới luôn có cùng hướng và độ dài.'],
    parallel:['Độ cao đường thẳng',0,2,.1,0,'Nâng đường thẳng màu cam theo phương thẳng đứng, giữ nguyên hướng. Mặt phẳng xanh ở độ cao 1.'],
    quantile:['Số cuộc chuyển từ nhóm đầu sang nhóm cuối',0,5,1,0,'Đường xanh nối hai mốc tích lũy ở giây 120 và 160. Hãy dò từ mốc 30 sang phải rồi xuống trục thời lượng.'],
    step:['Giá trị tham số t',-2,2,.25,0,'Các chấm ghi tọa độ của điểm trên đường thẳng. Trên mỗi dòng, mũi tên chỉ bước đi khi t tăng thêm 1.'],
    primitive:['Hằng số C',-3,3,.5,0,'Đồ thị x³/3 + C dịch lên xuống. Hai chấm đánh dấu hoành độ 1 và 2. So sánh độ tăng giữa chúng.'],
    progression:['Chỉ số n',1,8,1,5,'Tính từ số 4, mỗi mũi tên sang phải làm giá trị giảm 3. Thử chuyển từ ô thứ năm sang ô thứ sáu.'],
    sine:['Góc θ theo độ',0,360,5,180,'Chấm cam chuyển động trên đường tròn. Đường ngang chiếu nó sang đồ thị sin. Thử 0°, 180° và 360°.'],
    area:['Giao điểm c',1,2,.05,1.5,'Dời giao điểm của đường y = 2(x − c) với trục hoành. Phần cam ở dưới trục, phần xanh ở trên trục.'],
    normal:['Hằng số b',-16,16,1,12,'Nhìn dọc theo mặt phẳng 3x + 2y − z = b để thấy nó thành một đường. Mũi tên chỉ chiều pháp tuyến. So sánh b = 12 và b = −12.'],
    logarithm:['Giá trị x',1,8,.5,5,'Chấm cam đánh dấu log₃(2x − 1). Thay lần lượt bốn phương án rồi đối chiếu với đường ngang ở mức 2.'],
    asymptote:['Hệ số k',-3,3,.25,-1,'Khảo sát y = 2 + k/(x + 1). Nét đứt đứng đánh dấu x = −1. Đưa k về 0 để kiểm tra điểm khuyết.'],
    pyramid:['Độ cao so với đáy (%)',0,100,5,50,'Hình trái là mặt bên vuông tại A. Hình phải so sánh thiết diện song song với đáy và tam giác đáy.']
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
    const arrow=(x,y,u,v,c)=>{
      const a=Math.atan2(v-y,u-x),d=.46;
      return line(x,y,u,v,c)+line(u,v,u-8*Math.cos(a+d),v-8*Math.sin(a+d),c)+line(u,v,u-8*Math.cos(a-d),v-8*Math.sin(a-d),c);
    };
    switch(kind) {
      case 'prism':{
        height=241;
        const A=[125,157],B=[82,210],C=[267,210],lift=([x,y])=>[x+n,y-111];
        const a=lift(A),b=lift(B),c=lift(C);
        for(const p of [A,B,C])s+=line(...p,...lift(p),grid);
        s+=line(...b,...c)+line(...b,...a)+arrow(...B,...A,green)+arrow(...a,...c,orange)+
          line(...A,...C,orange,'4 4')+arrow(...B,...C,ink);
        [A,B,C,a,b,c].forEach(([x,y],i)=>{
          s+=point(x,y,ink,3)+text(x+(i===0?-17:i%3===1?-12:i%3===2?14:0),y+(i%3===0?-12:17),['A','B','C','A′','B′','C′'][i]);
        });
        desc='Dịch ngang '+f(n)+' đơn vị trên hình. Đi từ B qua A đến C vẫn cho vectơ BC.';break;
      }
      case 'parallel':{
        height=220;
        const y=112+74*(1-n);
        s='<path d="M32 133L114 91H368L286 133Z" stroke="'+green+'" stroke-width="2" fill="#b6e3d2"/>'+
          line(103,35,103,188,grid,'3 4')+line(293,35,293,188,grid,'3 4')+
          line(20,y,380,y,orange)+point(103,y)+point(293,y)+text(89,y-10,'A',orange)+text(279,y-10,'B',orange)+text(327,85,'z = 1',green);
        desc=n===1?'Đường nằm trong mặt phẳng. Mọi điểm của nó đều là điểm chung.':'Đường thẳng song song và nằm '+(n>1?'trên':'dưới')+' mặt phẳng. Khoảng cách là '+f(Math.abs(n-1))+' đơn vị.';break;
      }
      case 'quantile':{
        height=216;
        const X=x=>60+(x-120)*7.5,Y=y=>184-(y-21)*11,q=135+n*5;
        s=line(40,184,378,184)+line(40,10,40,184)+line(60,Y(27-n),360,Y(35-n),green)+
          point(60,Y(27-n),green)+point(360,Y(35-n),green)+line(40,Y(30),X(q),Y(30),orange,'4 3')+line(X(q),Y(30),X(q),184,orange,'4 3')+point(X(q),Y(30));
        for(const v of new Set([27-n,30,35-n]))s+=text(21,Y(v)+5,v,v===30?orange:green);
        for(const x of new Set([120,q,160]))s+=text(X(x),205,x,x===q?orange:ink);
        desc='Từ '+(27-n)+' đến 30 còn '+(3+n)+' bước. Q₃ = 120 + '+(3+n)+' × 5 = '+q+' giây.';break;
      }
      case 'step':{
        height=185;
        const pos=[3+4*n,-2-5*n,1+2*n],delta=[4,-5,2],X=x=>207+x*10;
        pos.forEach((v,i)=>{
          const y=29+58*i;
          s+=text(13,y+4,'xyz'[i])+line(28,y,388,y)+line(X(0),y-6,X(0),y+6)+
            arrow(X(v),y,X(v+delta[i]),y,green)+point(X(v),y)+text(X(v),y-11,f(v),orange)+text(X(v+delta[i]),y+22,f(v+delta[i]),green);
        });
        desc='Tại t = '+f(n)+', tọa độ là ('+pos.map(x=>f(x)).join(' ; ')+'). Tăng t thêm 1, độ thay đổi luôn là (4 ; −5 ; 2).';break;
      }
      case 'primitive':{
        height=218;
        const X=x=>195+76*x,Y=y=>107-y*13,F=x=>x**3/3+n;
        s=line(15,107,387,107)+line(195,12,195,205)+plot(path(-2.3,2.3,X,Y,F))+
          line(X(1),Y(F(1)),X(2),Y(F(1)),grid,'3 4')+line(X(2),Y(F(1)),X(2),Y(F(2)),orange)+
          [1,2].map(x=>point(X(x),Y(F(x)))+text(X(x),201,x)).join('')+text(206,202,'0');
        desc='F(1) ≈ '+f(F(1),3)+' và F(2) ≈ '+f(F(2),3)+'. Độ tăng luôn bằng 7/3, dù C = '+f(n)+'.';break;
      }
      case 'progression':{
        height=111;
        for(let i=0;i<8;i++){
          const x=26+i*49,c=i<n?green:grid;
          if(i) s+=arrow(x-33,60,x-15,60,c);
          s+=text(x,23,i+1,c)+point(x,60,i===n-1?orange:c,16)+text(x,65,4-3*i,'white');
        }
        desc='Từ ô 1 đến ô '+n+' có '+(n-1)+' bước. Giá trị là 4 − '+(n-1)+' × 3 = '+(4-3*(n-1))+'.';break;
      }
      case 'sine':{
        height=192;
        const t=n*Math.PI/180,X=v=>181+202*v/(2*Math.PI),Y=v=>87-67*v;
        const x=82+67*Math.cos(t),y=Y(Math.sin(t));
        s='<circle cx="82" cy="87" r="67" fill="none" stroke="'+green+'" stroke-width="2"/>'+
          line(6,87,389,87)+line(82,7,82,163)+line(181,10,181,165)+plot(path(0,2*Math.PI,X,Y,Math.sin))+
          line(82,87,x,y,ink)+line(x,y,X(t),y,orange,'4 3')+line(X(t),y,X(t),87,orange)+point(x,y)+point(X(t),y)+
          text(181,183,'0°')+text(282,183,'180°')+text(378,183,'360°');
        desc='sin '+n+(n%180===0?'° = 0. Điểm thuộc trục hoành, đây là nghiệm.':'° ≈ '+f(Math.sin(t),4)+'. Điểm nằm '+(n<180?'phía trên':'phía dưới')+' trục hoành.');break;
      }
      case 'area':{
        height=232;
        const X=x=>43+310*(x-1),Y=y=>105-y*45,g=x=>2*(x-n),N=(n-1)**2,P=(2-n)**2;
        const shade=(a,b,c)=>'<path d="'+path(a,b,X,Y,g,true)+'" fill="'+c+'"/>';
        s=shade(1,n,'#f5b780')+shade(n,2,'#86cfb4')+line(20,105,380,105)+line(43,12,43,198)+line(353,12,353,198)+
          plot(path(1,2,X,Y,g))+point(X(n),105)+text(43,219,'1')+text(353,219,'2');
        if(n>1.1&&n<1.9)s+=text(X(n),219,f(n),orange);
        desc='Phía dưới '+f(N,4)+', phía trên '+f(P,4)+'. Diện tích bằng '+f(N+P,4)+'. Độ lớn của tích phân bằng '+f(Math.abs(P-N),4)+'.';break;
      }
      case 'normal':{
        height=162;
        const X=x=>200+x*9;
        s=line(X(12),18,X(12),125,grid,'3 3')+line(X(-12),18,X(-12),125,grid,'3 3')+
          line(X(n),12,X(n),125,green)+arrow(25,80,379,80,ink)+point(X(12),80)+text(X(12)+13,70,'A',orange)+
          point(X(-12),80,ink)+text(X(-12)+14,70,'−A')+text(X(12),146,'12')+text(X(-12),146,'−12')+text(200,146,'0')+line(200,74,200,86);
        desc=n===12?'Mặt phẳng qua A. Khoảng cách từ A bằng 0.':(n===-12?'Mặt phẳng qua điểm đối của A. ':'')+'Khoảng cách từ A tới mặt phẳng xấp xỉ '+f(Math.abs(n-12)/Math.sqrt(14),4)+'.';break;
      }
      case 'logarithm':{
        height=216;
        const X=x=>23+44*x,Y=y=>173-53*y,g=x=>Math.log(2*x-1)/Math.log(3);
        s=line(27,Y(2),383,Y(2),orange,'4 4')+text(13,Y(2)+5,'2',orange)+line(23,173,388,173)+line(23,24,23,184)+
          plot(path(1,8,X,Y,g))+line(X(n),Y(g(n)),X(n),173,green,'3 4')+point(X(n),Y(g(n)))+
          Array.from({length:8},(_,i)=>text(X(i+1),197,i+1)).join('');
        desc=n===5?'Đối số là 9 = 3². Logarit bằng đúng 2.':'Đối số bằng '+f(2*n-1)+'. Logarit xấp xỉ '+f(g(n),4)+', '+(n>5?'lớn hơn 2.':'nhỏ hơn 2.');break;
      }
      case 'asymptote':{
        height=230;
        const X=x=>198+42*(x+1),Y=y=>112-22*(y-2),g=x=>2+n/(x+1),e=Math.abs(n)/4.4;
        s=line(198,10,198,203,orange,'4 4')+line(14,112,388,112,grid,'4 4')+line(15,Y(0),388,Y(0))+line(X(0),10,X(0),202)+
          text(198,221,'−1',orange)+text(240,221,'0')+text(10,107,'2');
        if(n)s+=plot(path(-5,-1-e,X,Y,g))+plot(path(-1+e,3,X,Y,g));
        else s+=line(30,112,366,112,green)+'<circle cx="198" cy="112" r="6" fill="white" stroke="'+orange+'" stroke-width="2.5"/>';
        desc=n===0?'Tại x = −1 có một điểm khuyết. Giới hạn bằng 2.':'Tiệm cận đứng x = −1. Khi tới gần từ bên phải, giá trị hàm tiến tới '+(n>0?'dương':'âm')+' vô cực.';break;
      }
      case 'pyramid':{
        height=206;
        const t=n/100,k=1-t,y=163-111*t;
        s=plot('M19 163V52L167 163Z')+line(19,y,167-148*t,y,orange)+
          point(19,y,orange,3.5)+point(167-148*t,y,orange,3.5)+text(19,39,'S')+text(11,181,'A')+text(172,181,'B')+plot('M210 163V38L366.25 163Z',grid)+
          '<path d="M210 163v'+(-125*k)+'l'+(156.25*k)+' '+(125*k)+'Z" fill="#fac477" stroke="'+orange+'" stroke-width="2"/>'+
          text(89,193,'Mặt bên SAB')+text(288,193,'Nhìn từ trên');
        if(n===100)s+=point(210,163);
        desc='Ở độ cao '+f(3*t)+', diện tích thiết diện bằng '+f(10*k*k,4)+'. Thể tích chóp phía trên bằng '+f(10*k**3,5)+'.';break;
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
