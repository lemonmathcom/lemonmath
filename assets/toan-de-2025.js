/* Shared by the static site generator and the seven interactive figures. */
(function(){
  'use strict';
  const defs={
    china:['Điểm tự luận',0,77,1,2,'Giả sử đạt trọn điểm 14 câu đầu. Thử thay đổi điểm năm câu tự luận để tìm mốc nửa thang điểm.'],
    korea:['Số câu điền số 4 điểm làm đúng',0,5,1,2,'Giữ 68 điểm từ các câu chọn một. Chỉ làm thêm trong nhóm câu 20–22 và 29–30. So với một bạn làm đúng trọn phần chung.'],
    japan:['Khoảng cách giữa hai lần chăm sóc (ngày)',1,21,1,14,'Mỗi ba ngày, độ phủ tăng theo hệ số 1,32. Tìm tỉ lệ lớn nhất có thể giữ lại hôm nay nếu chỉ chọn số phần trăm nguyên.'],
    india:['Khả năng C đúng theo ước tính của bạn (%)',0,100,1,50,'Giả sử chỉ có hai bộ đáp án khả dĩ là A và AC. Đường xanh biểu diễn điểm kỳ vọng khi chỉ chọn A, đường cam khi chọn cả A và C.'],
    brazil:['Số lít cần giao',29000,31000,1,29700,'Mỗi chuyến chở tối đa 30.000 lít và mất 300 lít. Dùng phím mũi tên để tăng từ 29.700 lên 29.701 lít.'],
    portugal:['Điểm mục thứ sáu',0,14,1,12,'Giả sử năm mục đầu của nhóm được 14, 11, 8, 0 và 0 điểm. Xem tổng ba điểm cao nhất thay đổi thế nào khi làm thêm mục cuối.'],
    turkey:['Số câu sai trong 10 câu còn lại',0,10,1,8,'Cố định 30 câu đúng trong một bài Toán 40 câu. Thay đổi số câu sai, các câu còn lại bỏ trống.']
  };
  const f=(v,n=2)=>Number(v.toFixed(n)).toLocaleString('vi-VN',{maximumFractionDigits:n});
  const green='#09685d',orange='#ae4816',ink='#254747',grid='#829e98';
  const round=x=>Number(x.toFixed(2));
  const line=(x,y,u,v,c=grid,dash='')=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" fill="none" stroke="'+c+'" stroke-width="1.5" stroke-dasharray="'+dash+'"/>';
  const point=(x,y,c=orange,r=5)=>'<circle cx="'+round(x)+'" cy="'+round(y)+'" r="'+r+'" fill="'+c+'" stroke="white" stroke-width="1.5"/>';
  const text=(x,y,t,c=ink,align='middle')=>'<text text-anchor="'+align+'" x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="'+c+'">'+t+'</text>';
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
      case 'china':{
        const total=73+n;
        s=bars('Tổng điểm gốc',total,'Nửa thang điểm',75,150,' / 150');
        desc='73 + '+n+' = '+total+' điểm. '+(n===2?'Vừa đúng một nửa.':n<2?'Còn thiếu '+(2-n)+' điểm.':'Cao hơn mốc một nửa '+(n-2)+' điểm.');break;
      }
      case 'korea':{
        const total=68+4*n;
        s=bars('Chọn một và làm thêm',total,'Trọn phần chung',74,100,' / 100');
        desc='68 + 4 × '+n+' = '+total+' điểm, '+(total>74?'cao':'thấp')+' hơn mức 74 điểm của phần chung '+Math.abs(total-74)+' điểm.';break;
      }
      case 'japan':{
        const r=1.32**(n/3),limit=60/r,keep=Math.floor(limit);
        s=bars('Giữ '+keep+'% hôm nay',keep*r,'Giữ '+(keep+1)+'% hôm nay',(keep+1)*r,70,'%');
        desc='Ngưỡng ban đầu là '+f(limit,3)+'%. Sau '+n+' ngày, hai mức trên lần lượt cho độ phủ '+f(keep*r)+'% và '+f((keep+1)*r)+'%. Chỉ mức đầu giữ được giới hạn 60%.';break;
      }
      case 'india':{
        const x=t=>44+3.32*t,y=v=>118-23*v,a=4-3*n/100,b=6*n/100-2;
        height=204;
        s=[-2,0,2,4].map(k=>line(x(0),y(k),x(100),y(k),grid,k?'4 4':'')+text(23,y(k)+4,k)).join('')+
          [0,25,50,75,100].map(k=>text(x(k),191,k+'%')).join('')+
          line(x(0),y(4),x(100),y(1),green)+line(x(0),y(-2),x(100),y(4),orange)+
          line(x(n),12,x(n),170,ink,'3 4')+point(x(n),y(a),green)+point(x(n),y(b),orange);
        desc='Chỉ chọn A được kỳ vọng '+f(a)+' điểm. Chọn A và C được kỳ vọng '+f(b)+' điểm. '+(a>b?'Chỉ chọn A':'Chọn A và C')+' có kỳ vọng cao hơn '+f(Math.abs(a-b))+' điểm.';break;
      }
      case 'brazil':{
        const trips=Math.ceil(n/29700),sent=n+trips*300;
        height=168;
        const x=t=>53+(t-29000)*.157,y=v=>123-(v-29000)*.038;
        s=[29500,30000,31000].map(v=>line(53,y(v),379,y(v),grid,'3 4')+text(47,y(v)+5,f(v),ink,'end')).join('')+
          [29000,29700,31000].map(v=>text(x(v),151,f(v))).join('')+
          line(x(29000),y(29300),x(29700),y(30000),green)+line(x(29701),y(30301),x(31000),y(31600),orange)+
          line(x(n),y(sent),x(n),130,ink,'4 3')+point(x(n),y(sent),n>29700?orange:green)+
          text(52,15,'Lít gửi',green,'start')+text(380,125,'Lít giao',ink,'end');
        desc='Giao '+f(n)+' lít cần '+trips+' chuyến. Tổng hao hụt là '+trips*300+' lít, phải gửi '+f(sent)+' lít.';break;
      }
      case 'portugal':{
        const total=25+Math.max(n,8);
        s=bars('Ba mục được tính',total,'Trước khi làm thêm',33,42,' / 42');
        desc='14 + 11 + '+Math.max(n,8)+' = '+total+' điểm. '+(n<=8?'Mục mới chưa làm tăng tổng điểm.':'Thay mức 8 bằng '+n+' làm tổng tăng '+(n-8)+' điểm.');break;
      }
      case 'turkey':{
        const total=30-n/4;
        s=bars('Điểm thô',total,'Nếu bỏ trống cả 10 câu',30,40,' / 40');
        desc='30 đúng, '+n+' sai, '+(10-n)+' bỏ trống. Điểm thô bằng 30 − '+n+'/4 = '+f(total)+'.';break;
      }
      default:throw Error('Unknown article exercise');
    }
    return (s?'<svg viewBox="0 0 400 '+height+'" aria-hidden="true" focusable="false">'+s+'</svg>':'')+
      '<p class="dd-result">'+desc+'</p>';
  }
  const points=[0,10,25,50,100];
  const presets=[[2,2,2,2],[4,4,0,0],[3,3,1,1]];
  function scoreLine(ns){
    const correct=ns.reduce((a,b)=>a+b,0);
    const score=ns.reduce((a,b)=>a+points[b],0);
    return correct+' ý đúng. Theo biểu điểm năm 2025, bạn được '+f(score/100)+' trên 4 điểm. Nếu mỗi ý được 0,25 điểm, tổng sẽ là '+f(correct/4)+' điểm.';
  }
  function scoreBoard(){
    const row=(n,i)=>'<div><label for="dd-n'+i+'">Câu '+(i+1)+'</label>'+
      '<select id="dd-n'+i+'" disabled>'+points.map((v,k)=>'<option value="'+k+'"'+(n===k?' selected':'')+'>'+k+' ý đúng</option>').join('')+'</select>'+
      '<meter min="0" max="100" value="'+points[n]+'" aria-hidden="true"></meter><span>'+f(points[n]/100)+'</span></div>';
    return '<figure class="dd-lab dd-scores" data-example="diem" id="dd-control">'+
      '<figcaption>Chọn số ý đúng trong mỗi câu. Ba nút bên dưới cho ba bài làm đều đúng tám ý.</figcaption>'+
      '<div class="dd-score-rows">'+presets[0].map(row).join('')+'</div>'+
      '<div class="dd-presets">'+presets.map((ns,i)=>'<button type="button" disabled aria-pressed="'+(!i)+'">'+ns.join(' · ')+'</button>').join('')+'</div>'+
      '<p class="dd-result" aria-live="polite">'+scoreLine(presets[0])+'</p></figure>';
  }
  function figure(key){
    if(key==='diem')return scoreBoard();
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
  if(fig && fig.dataset.example==='diem'){
    const selects=Array.from(fig.querySelectorAll('select'));
    const buttons=Array.from(fig.querySelectorAll('button'));
    function update(){
      const ns=selects.map(s=>Number(s.value));
      selects.forEach((el,i)=>{
        el.parentNode.querySelector('meter').value=points[ns[i]];
        el.parentNode.querySelector('span').textContent=f(points[ns[i]]/100);
      });
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(presets[i].every((v,j)=>v===ns[j]))));
      fig.querySelector('.dd-result').textContent=scoreLine(ns);
    }
    selects.forEach(s=>{s.disabled=false;s.addEventListener('change',update);});
    buttons.forEach((b,i)=>{
      b.disabled=false;
      b.addEventListener('click',()=>{selects.forEach((s,j)=>s.value=presets[i][j]);update();});
    });
    update();
  } else if(fig){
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
