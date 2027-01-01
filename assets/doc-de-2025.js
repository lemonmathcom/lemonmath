/* Shared by the static site generator and the ten interactive figures. */
(function(){
  'use strict';
  const defs={
    pick:['Điểm mục 14',0,14,1,7,'Ba kết quả trước đó là 14, 11 và 8. Hai mục khác được 0.'],
    bayes:['Thêm người không bệnh vào cột bất thường',0,100,1,0,'Chuyển người từ cột bình thường sang cột bất thường. Giữ nguyên số người có bệnh.'],
    width:['Số quả chanh',360,410,1,384,'So sánh độ rộng chưa làm tròn với giới hạn 4 g. Dùng phím mũi tên để đổi từng quả.'],
    peak:['Thời gian chạy (giờ)',0,10,0.1,10,'Giả sử chọn K theo số đo ở giờ thứ mười. Đường ngang nét đứt đánh dấu giới hạn 10 atm.'],
    circle:['Bán kính',0.25,4,0.25,3,'Hai đường liền cách tâm 1 và 3 đơn vị. Chấm màu cam đánh dấu các giao điểm.'],
    phase:['Góc dịch pha (độ)',0,360,5,90,'Đường đứt ở mức 3√3. Chấm cam là một điểm kiểm chứng, có thể chưa phải điểm cao nhất.'],
    series:['Số hạng cuối có chỉ số m',1,9,1,4,'Đổi m để kiểm tra công thức bằng cách cộng trực tiếp các số hạng tại x = −2.'],
    fee:['Phí một lượt (yên)',140,210,1,170,'Bình quân mỗi người chơi mua 2,5 lượt. Chi phí quà tặng kỳ vọng là 450 yên.'],
    crop:['Diện tích vụ cuối (ha)',160,260,5,200,'Giữ năng suất vụ cuối ở 50 bao/ha. Đối chiếu với 562,5 tấn của vụ trước.'],
    balance:['Cận trên a',0,11,0.1,10,'Miền dưới trục hoành đóng góp âm, miền trên đóng góp dương. Đường đứng ghi cận đang xét.']
  };
  const f=(v,n=2)=>Number(v.toFixed(n)).toLocaleString('vi-VN',{maximumFractionDigits:n});
  const pc=v=>f(v,2)+'%';
  const green='#09685d',orange='#ae4816',ink='#254747',grid='#829e98',tau=2*Math.PI;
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
      case 'pick':{
        const top=[14,11,8,n].sort((a,b)=>b-a).slice(0,3),total=top.reduce((a,b)=>a+b,0);
        desc='Giữ '+top.join(', ')+'. Được '+total+' trên 42 điểm, tăng '+(total-33)+' điểm.';
        s=bars('Trước khi làm thêm',33,'Sau khi làm thêm',total,42,' điểm');break;
      }
      case 'bayes':{
        const rate=18000/(200+n);
        desc='Trong '+(200+n)+' người có kết quả bất thường, 180 người mắc bệnh. Tỉ lệ là '+pc(rate)+'.';
        s=bars('Có bệnh khi đã biết bất thường',rate,'Bất thường khi đã biết có bệnh',90,100,'%');break;
      }
      case 'width':{
        const w=78.4/Math.sqrt(n);
        desc='Độ rộng '+f(w,5)+' g. '+(w>4?'Vượt mức cho phép ':'Đạt yêu cầu, còn dư ')+f(Math.abs(w-4),5)+' g.';
        const X=x=>196+78*x;
        height=104;
        s=line(X(-2),14,X(-2),99,orange,'4 3')+line(X(2),14,X(2),99,orange,'4 3')+
          text(X(-2)+7,16,'−2 g',orange,'start')+text(X(2)-7,16,'+2 g',orange,'end')+
          line(X(-w/2),55,X(w/2),55,green)+point(X(-w/2),55,green)+point(X(w/2),55,green)+point(X(0),55,ink)+text(X(0),86,'Trung bình mẫu');
        break;
      }
      case 'peak':{
        const X=x=>34+x*33.5,Y=y=>162-40*(y-6.8),p=x=>10+4*Math.log10((100-(x-9)**2)/99);
        desc='Áp suất '+f(p(n),5)+' atm. '+(n>8&&n<10?'Vượt giới hạn.':n===8||n===10?'Đúng giới hạn.':'Dưới giới hạn.');
        s=line(34,162,369,162)+line(34,10,34,162)+line(34,Y(10),369,Y(10),orange,'5 4')+text(13,Y(10)+5,'10',orange)+
        plot(path(0,10,X,Y,p))+line(X(n),Y(p(n)),X(n),162,green,'3 4')+point(X(n),Y(p(n)))+
        [0,2,4,6,8,9,10].map(x=>text(X(x),180,x)).join('');
        break;
      }
      case 'circle':{
        height=258;
        const R=27*n,x=163,y=130;
        s='<circle cx="163" cy="130" r="'+R+'" fill="#e6f5f1" stroke="'+green+'" stroke-width="2"/>'+
          point(x,y,ink,3.5)+text(151,135,'I')+line(x+54,22,x+54,239,grid,'5 4')+text(x+54,17,'d',grid);
        let count=0;
        for(const dist of [1,3]){
          const u=x+27*dist;
          s+=line(u,22,u,239,ink)+text(u,253,dist);
          if(n>=dist){
            const dy=27*Math.sqrt(n*n-dist*dist);
            count++; s+=point(u,y+dy);
            if(dy>0){s+=point(u,y-dy);count++;}
          }
        }
        desc='Bán kính '+f(n)+'. Có '+count+' giao điểm'+(count===2?', thỏa yêu cầu.':'.');break;
      }
      case 'phase':{
        const p=n*tau/360,x=(Math.PI-p)/6,g=t=>5*Math.cos(t)-Math.cos(5*t+p);
        const X=t=>200+54*t,Y=v=>90-12*v;
        const m=3*Math.sqrt(3);
        s=line(26,90,376,90)+line(200,9,200,168)+line(26,Y(m),376,Y(m),orange,'5 4')+
          text(35,21,'3√3',orange,'start')+text(27,109,'−π')+text(378,109,'π')+text(191,110,'0')+
          plot(path(-Math.PI,Math.PI,X,Y,g))+point(X(x),Y(g(x)));
        desc='Tại x = '+f((180-n)/6,2)+'°, giá trị là '+f(g(x),4)+(n===0||n===360?', đúng bằng 3√3.':', lớn hơn 3√3.');break;
      }
      case 'series':{
        const terms=Array.from({length:n},(_,i)=>(i+3)*(-2)**i);
        const t=terms.reduce((a,b)=>a+b,0),v=(7-(3*n+7)*(-2)**n)/9;
        desc=terms.map((a,i)=>i&&a<0?'− '+Math.abs(a):(i?'+ ':'')+a).join(' ')+' = '+t+'. Thế vào công thức cũng được '+v+'.';
        break;
      }
      case 'fee':{
        const r=2.5*n;
        s=bars('Thu kỳ vọng',r,'Chi kỳ vọng',450,525,' yên');
        desc=n===180?'Thu vừa bằng chi. Đề yêu cầu thu cao hơn chi.':(n>180?'Dư ':'Thiếu ')+f(Math.abs(450-r))+' yên mỗi người theo kỳ vọng.';break;
      }
      case 'crop':{
        const a=2.5*n,d=a-562.5;
        s=bars('Vụ 2014–15',562.5,'Vụ 2015–16',a,650,' tấn');
        desc=d===0?'Hai vụ có cùng sản lượng.':'Vụ cuối '+(d>0?'tăng ':'giảm ')+pc(Math.abs(d)*100/562.5)+' so với vụ trước.';break;
      }
      case 'balance':{
        height=224;
        const X=x=>30+31*x,Y=y=>154-y*.79,g=x=>3*x*x-16*x-20,F=x=>x*(x-10)*(x+2);
        const z=(8+2*Math.sqrt(31))/3;
        s='<path d="'+path(0,Math.min(z,n),X,Y,g,true)+'" fill="#f4c7a2"/>';
        if(n>z)s+='<path d="'+path(z,n,X,Y,g,true)+'" fill="#8dd7c3"/>';
        s+=line(30,Y(0),386,Y(0))+line(30,12,30,192)+plot(path(0,11,X,Y,g))+line(X(n),16,X(n),195,ink,'4 3')+
          point(X(n),Y(g(n)))+text(30,216,'0')+text(X(z),216,'6,38')+text(X(10),216,'10')+text(42,28,'f(x)',green,'start');
        desc='Tích phân có dấu bằng '+f(F(n))+'. Diện tích hình phẳng bằng '+f(n<=z?-F(n):F(n)-2*F(z))+'.';break;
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
