/* Shared by the static discovery renderer and the browser. All measurements
 * come from the same model used for the drawing and the answer buttons. */
(function () {
  'use strict';
  const teal = '#08766b', blue = '#2856ae', plum = '#92376d', ink = '#1c334f', gold = '#b75513';
  const text = (x,y,s,c=ink,size=16,anchor='middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}" font-size="${size}" font-weight="650">${s}</text>`;
  const line = (x,y,X,Y,c=ink,w=2,dash='') =>
    `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  const dot = (x,y,c,r=5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="1.6"/>`;
  const poly = (points,c,fill,w=1.8) =>
    `<polygon points="${points.join(' ')}" fill="${fill}" stroke="${c}" stroke-linejoin="round" stroke-width="${w}"/>`;
  const svg = (label,h,body) =>
    `<svg viewBox="0 0 400 ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const loc = lang => (vi,en) => lang === 'vi' ? vi : en;
  const fmt = (t,x,n=2) => Number(x.toFixed(n)).toString().replace('.',t(',','.')).replace('-','−');
  const seq = n => Array.from({length:n},(_,i)=>i);
  const gcd = (a,b) => b ? gcd(b,a%b) : a;
  const fraction = (p,q) => {
    const g=gcd(p,q);
    return q===g ? String(p/g) : (p/g)+'/'+(q/g);
  };
  // Each control has an initial value and integer bounds. Rounding uses
  // hundredths to keep the midpoint exact, including on the negative axis.
  const ranges = {
    round:[[-636,-700,-600,1]],
    sale:[[20,5,45,5],[10,5,45,5]],
    bend:[[35,25,70,5],[45,25,70,5]],
    sum:[[2,1,4,1],[4,2,6,1]],
    pair:[[4,2,9,1],[2,1,n=>n,1]],
    centres:[[3,-6,6,1],[6,3,10,1]]
  };

  function round(t,[a],show) {
    const d=a+700, point=40+3.2*d, v=fmt(t,a/100), left=fmt(t,d/100), right=fmt(t,(100-d)/100);
    let body=line(21,75,379,75);
    for(let i=0;i<=10;i++) body+=line(40+32*i,68,40+32*i,82,ink,1.5);
    body+=line(200,42,200,87,plum,1.5,'4 3')+text(200,104,t('−6,5','−6.5'),plum)+text(40,104,'−7')+text(360,104,'−6');
    body+=line(point,34,point,75,teal,2)+dot(point,75,teal,7)+text(point,25,v,teal,18);
    if(show) body+=line(40,75,point,75,blue,5)+line(point,75,360,75,gold,5)+dot(point,75,teal,7)
      +text(99,137,'−7  ↔  '+v+'  ·  '+left,blue,15)+text(300,137,v+'  ↔  −6  ·  '+right,gold,15);
    return {
      labels:[t('Nhiệt độ','Temperature')], values:[v+' °C'], hint:t('Đo khoảng cách','Measure distances'),
      image:svg(t('Vị trí của ','Position of ')+v+t(' giữa −7 và −6',' between −7 and −6'),155,body),
      question:t('Làm tròn '+v+' đến hàng đơn vị được bao nhiêu?','What is '+v+' rounded to the nearest integer?'),
      options:['−7','−6','−5'], answer:d<=50?0:1,
      why:d===50?t('Hai bên đều cách 0,5. Theo quy ước của bài, chọn số xa 0 hơn là −7.','Both distances are 0.5. We break ties away from zero, so choose −7.'):
        t(`Khoảng cách đến −7 là ${left}. Đến −6 là ${right}. Chọn đầu mút gần hơn.`,
          `The distance to −7 is ${left}. The distance to −6 is ${right}. Choose the closer endpoint.`)
    };
  }

  function sale(t,[a,b],show) {
    const first=400*(100-a)/100, final=first*(100-b)/100, saved=100-final/4;
    const money=x=>t(x+' 000 đ',x+',000 ₫');
    const bar=(y,label,value,c,hidden=false)=>{
      const w=value*.9;
      return text(20,y,label,ink,16,'start')+text(380,y,hidden?'?':money(value),c,17,'end')
        +`<rect x="20" y="${y+9}" width="360" height="17" rx="5" fill="#e7edf6"/>`
        +(hidden?'':`<rect x="20" y="${y+9}" width="${w}" height="17" rx="5" fill="${c}"/>`);
    };
    const pct=n=>fmt(t,n)+'%';
    return {
      labels:[t('Lần đầu','First cut'),t('Lần sau','Second cut')],values:[pct(a),pct(b)],hint:t('Xem giá cuối','Show final price'),
      image:svg(t('Giá gốc và giá sau mỗi lần giảm','Original price and prices after discounts'),183,
        bar(24,t('Giá gốc','Original'),400,blue)+bar(84,t('Giảm ','Take off ')+pct(a),first,teal)
        +bar(144,t('Giảm thêm ','Take another ')+pct(b),final,plum,!show)),
      question:t('Bạn tiết kiệm bao nhiêu phần trăm giá gốc?','What percentage of the original price do you save?'),
      options:[pct(a+b),pct(saved),pct(Math.max(a,b))],answer:1,
      why:t(`Lần sau bớt ${pct(b)} của ${money(first)}, tức ${money(first-final)}. Bạn trả ${money(final)} và tiết kiệm ${pct(saved)} giá gốc.`,
        `The second cut saves ${pct(b)} of ${money(first)}, or ${money(first-final)}. You pay ${money(final)} and save ${pct(saved)} overall.`)
    };
  }

  function bend(t,[a,b],show) {
    const rad=Math.PI/180, x=316,y=128;
    const u=x-92/Math.tan(a*rad), v=x-92/Math.tan(b*rad);
    const arc=(X,Y,r,start,end,c)=>{
      const pt=d=>[X+r*Math.cos(d*rad),Y+r*Math.sin(d*rad)];
      return `<path d="M${pt(start)} A${r} ${r} 0 0 1 ${pt(end)}" fill="none" stroke="${c}" stroke-width="3"/>`;
    };
    let body=line(24,36,380,36)+line(24,220,380,220)
      +line(u,36,x,y,blue,3)+line(v,220,x,y,teal,3)
      +arc(u,36,32,0,a,blue)+arc(v,220,32,-b,0,teal)
      +text(u,25,'A')+text(v,244,'C')+text(336,134,'B')
      +text(u+62,55,a+'°',blue)+text(v+62,212,b+'°',teal)
      +dot(u,36,ink)+dot(v,220,ink)+dot(x,y,ink);
    if(show) body+=line(22,y,x,y,plum,2,'7 4')+text(28,117,'D',plum)
      +arc(x,y,40,180,180+a,blue)+arc(x,y,40,180-b,180,teal)
      +text(245,120,a+'°',blue)+text(245,149,b+'°',teal);
    else body+=arc(x,y,34,180-b,180+a,plum)+text(263,135,'?',plum,22);
    return {
      labels:[t('Góc tại A','Angle at A'),t('Góc tại C','Angle at C')],values:[a+'°',b+'°'],hint:t('Kẻ tia BD','Draw ray BD'),
      image:svg(t('Hai đường thẳng song song qua A và C. Góc tại A và C lần lượt là ','Parallel lines through A and C. The angles at A and C are ')+a+'°, '+b+'°.',256,body),
      question:t('Góc ABC bằng bao nhiêu?','How large is angle ABC?'),
      options:[Math.abs(a-b)+'°',(180-a-b===a+b?180:180-a-b)+'°',(a+b)+'°'],answer:2,
      why:t(`Hai cặp góc so le trong cho ta góc ABD bằng ${a}° và góc DBC bằng ${b}°. Cộng lại được ${a+b}°.`,
        `Alternate interior angles give ∠ABD = ${a}° and ∠DBC = ${b}°. Together they make ${a+b}°.`)
    };
  }

  function sum(t,[d,n],show) {
    const last=1+d*n;
    let body='';
    for(let i=0;i<n;i++) {
      const u=1+d*i, v=u+d, y=28+36*i;
      body+=text(80,y,d+' / ('+u+' × '+v+')',ink,17)+text(163,y,'=')
        +text(215,y,'1/'+u,i?blue:teal,18)+text(272,y,'−')
        +text(329,y,'1/'+v,i<n-1?blue:teal,18);
      if(show&&i<n-1) body+=line(306,y-1,352,y-13,plum)+line(192,y+35,238,y+23,plum)+line(303,y-1,240,y+21,plum,1.5,'4 3');
    }
    const answer=fraction(last-1,last);
    return {
      labels:[t('Bước nhảy','Step size'),t('Số hạng','Terms')],values:[d,n],hint:t('Ghép các cặp đối nhau','Match opposite terms'),
      image:svg(t('Mỗi hàng là hiệu hai phân số liên tiếp trong dãy có mẫu tăng thêm ','Each row is a difference of reciprocals with denominators increasing by ')+d,36*n+14,body),
      question:t(`Cộng cả ${n} dòng được bao nhiêu?`,`What is the sum of all ${n} rows?`),
      options:['1',fraction(1,last),answer],answer:2,
      why:t(`Có ${n-1} cặp triệt tiêu. Còn lại 1 − 1/${last} = ${answer}.`,
        `${n-1} ${n===2?'pair cancels':'pairs cancel'}. This leaves 1 − 1/${last} = ${answer}.`)
    };
  }

  function divisors(n) {
    return seq(n).map(i=>i+1).filter(d=>n*n%d===0);
  }
  function pair(t,[n,d],show) {
    const list=divisors(n), count=list.length, good=n*n%d===0;
    const x=n+d, y=fraction(n*(n+d),d);
    let body=text(200,31,`1/x + 1/y = 1/${n}`,ink,22)+text(200,65,`(x − ${n}) × (y − ${n}) = ${n*n}`,blue,18);
    body+=text(100,102,`x = ${n} + ${d}`)+text(296,102,`y = ${n} + ${n*n}/${d}`)
      +text(100,132,`x = ${x}`,teal,21)+text(296,132,`y = ${y}`,good?teal:plum,21)
      +text(200,163,good?t('Cả hai mẫu đều nguyên','Both denominators are integers'):t('Mẫu y không nguyên','y is not an integer'),good?teal:plum);
    if(show) body+=text(200,201,list.map(k=>'('+[n+k,n+n*n/k].join(', ')+')').join('   '),blue,15);
    return {
      labels:['n','d = x − n'],values:[n,d],hint:t('Liệt kê các cặp','List all pairs'),
      image:svg(`1/x + 1/y = 1/${n}. x = ${x}, y = ${y}`,218,body),
      question:t(`Có mấy cặp số nguyên dương (x, y) với x ≤ y cho tổng 1/${n}?`,
        `How many positive integer pairs (x, y) with x ≤ y give a sum of 1/${n}?`),
      options:[count-1,count,2*count-1].map(String),answer:1,
      why:t(`Các ước của ${n*n} từ 1 đến ${n} là ${list.join(', ')}. Mỗi ước cho một cặp. Cặp (${2*n}, ${2*n}) cũng được tính.`,
        `The divisors of ${n*n} from 1 to ${n} are ${list.join(', ')}. Each gives one pair. Include (${2*n}, ${2*n}) too.`)
    };
  }

  // In screen coordinates A, B, C, D wind anticlockwise. The outward
  // normal to each edge (dx,dy) is (-dy,dx).
  function construct(s,h) {
    const base=[[0,0],[8,0],[8+s,-h],[s,-h]];
    const centres=[];
    const squares=base.map(([x,y],i)=>{
      const [u,v]=base[(i+1)%4], dx=y-v, dy=u-x;
      centres.push([(x+u+dx)/2,(y+v+dy)/2]);
      return [[x,y],[u,v],[u+dx,v+dy],[x+dx,y+dy]];
    });
    return {base,squares,centres};
  }
  function centres(t,[s,h],show) {
    const shape=construct(s,h), points=shape.squares.flat();
    const extent=i=>Math.max(...points.map(p=>p[i]))-Math.min(...points.map(p=>p[i]));
    const scale=Math.min(364/extent(0),280/extent(1));
    const map=([x,y])=>[200+(x-4-s/2)*scale,155+(y+h/2)*scale];
    const [P,Q,R,S]=shape.centres.map(map);
    let body=shape.squares.map((sq,i)=>poly(sq.map(map),i%2?blue:teal,i%2?'#e6efff':'#d8f3e9')).join('');
    body+=poly(shape.base.map(map),ink,'#fff5d9');
    const letters='ABCD';
    shape.base.map(map).forEach(([x,y],i)=>{
      body+=text(x+(i===0||i===3?10:-10),y+(i<2?-6:15),letters[i],ink,13);
    });
    if(show) {
      body+=poly([P,Q,R,S],plum,'none',3);
      const a=[(P[0]-Q[0])*.12,(P[1]-Q[1])*.12], b=[(R[0]-Q[0])*.12,(R[1]-Q[1])*.12];
      body+=poly([Q,[Q[0]+a[0],Q[1]+a[1]],[Q[0]+a[0]+b[0],Q[1]+a[1]+b[1]],[Q[0]+b[0],Q[1]+b[1]]],plum,'none');
    }
    [P,Q,R,S].forEach(([x,y],i)=>{
      body+=dot(x,y,plum,5.5)+text(x+[0,16,0,-16][i],y+[21,5,-10,5][i],'PQRS'[i],plum,17);
    });
    const length=fmt(t,Math.hypot(8+h,s)/Math.SQRT2);
    return {
      labels:[t('Độ lệch ngang','Horizontal shift'),t('Chiều cao','Height')],values:[s,h],hint:t('Nối bốn tâm','Join the centres'),
      image:svg(t('P, Q, R, S là tâm bốn hình vuông dựng ngoài trên AB, BC, CD, DA.','P, Q, R, S are the centres of the outward squares on AB, BC, CD, DA.'),344,body+
        (show?text(200,333,`PQ = QR = RS = SP ≈ ${length}    ∠PQR = 90°`,plum,16):'')),
      question:t('Khi đổi hình bình hành, điều gì luôn đúng?','What always holds as the parallelogram changes?'),
      options:[t('PQRS là hình vuông','PQRS is a square'),t('PQ luôn bằng 8','PQ always equals 8'),t('PQ dài hơn QR','PQ is longer than QR')],answer:0,
      why:t('Quay một phần tư vòng quanh Q đưa P đến R. Vì vậy QP và QR bằng nhau và vuông góc. Ba đỉnh khác cũng vậy.',
        'A quarter turn about Q takes P to R. So QP and QR are equal and perpendicular. Repeat at the other vertices.')
    };
  }

  const models={round,sale,bend,sum,pair,centres};
  function model(key,lang,params,show) {
    return models[key](loc(lang),params,show);
  }
  const initial=key=>ranges[key].map(r=>r[0]);
  const limit=(r,p)=>typeof r[2]==='function'?r[2](...p):r[2];
  function html(key,lang) {
    if(!Object.hasOwn(models,key)) throw Error('Unknown discovery '+key);
    const t=loc(lang), p=initial(key), m=model(key,lang,p,true);
    const controls=ranges[key].map((r,i)=>`<label><span>${m.labels[i]}</span>
      <input type="range" min="${r[1]}" max="${limit(r,p)}" step="${r[3]}" value="${p[i]}">
      <b>${m.values[i]}</b></label>`).join('');
    const buttons=m.options.map(s=>`<button type="button" data-pick="">${s}</button>`).join('');
    return `<section class="trial" data-trial="${key}" lang="${lang}" aria-label="${t('Thử nghiệm','Experiment')}">
      <div class="tr-view">${m.image}</div>
      <div class="tr-tools" hidden>
        <div class="tr-ranges">${controls}</div>
        <div class="tr-row"><button type="button" data-hint aria-pressed="false">${m.hint}</button>
        <button type="button" data-reset>${t('Đặt lại','Reset')}</button></div>
        <div class="tr-question">${m.question}</div>
        <div class="tr-row">${buttons}</div>
        <div class="tr-response" role="status"></div>
      </div>
      <noscript>${m.question} ${m.why}</noscript>
    </section>`;
  }

  if(typeof module==='object' && module.exports) {
    module.exports={html,model,ranges,construct,divisors};
    return;
  }
  document.querySelectorAll('[data-trial]').forEach(root=>{
    const key=root.dataset.trial, lang=root.lang, t=loc(lang);
    const find=s=>root.querySelector(s), sliders=Array.from(root.querySelectorAll('input'));
    const buttons=Array.from(root.querySelectorAll('[data-pick]')), hint=find('[data-hint]'), reply=find('.tr-response');
    let params=initial(key), show=false, pick=null;
    function draw(){
      const m=model(key,lang,params,show);
      find('.tr-view').innerHTML=m.image;
      sliders.forEach((el,i)=>{
        el.max=limit(ranges[key][i],params);
        el.value=params[i];
        el.setAttribute('aria-valuetext',m.values[i]);
        el.nextElementSibling.textContent=m.values[i];
      });
      hint.setAttribute('aria-pressed',String(show));
      hint.textContent=show?t('Ẩn gợi ý','Hide hint'):m.hint;
      find('.tr-question').textContent=m.question;
      buttons.forEach((el,i)=>{
        el.textContent=m.options[i];
        el.setAttribute('aria-pressed',String(pick===i));
        el.dataset.mark=pick===null?'':i===m.answer?'yes':i===pick?'no':'';
      });
      reply.textContent=pick===null?'':(pick===m.answer?t('Đúng rồi! ','Correct! '):t('Thử lại nhé. ','Try again. '))+m.why;
    }
    sliders.forEach((el,i)=>el.addEventListener('input',()=>{
      params[i]=Number(el.value);
      params=params.map((v,j)=>Math.min(v,limit(ranges[key][j],params)));
      pick=null;
      draw();
    }));
    buttons.forEach((el,i)=>el.addEventListener('click',()=>{pick=i;show=true;draw();}));
    hint.addEventListener('click',()=>{show=!show;draw();});
    find('[data-reset]').addEventListener('click',()=>{params=initial(key);show=false;pick=null;draw();});
    draw();
    find('.tr-tools').hidden=false;
  });
})();
