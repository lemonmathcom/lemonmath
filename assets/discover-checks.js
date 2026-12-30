/* The discovery page and its live controls use the same mathematical models.
 * Only author-supplied strings and numeric values are inserted in the markup. */
(function () {
  'use strict';

  const models = {
    brackets: {
      range: [0, 6, 3], answer: 1,
      name: ['Giá trị của x', 'Value of x'],
      prompt: ['Dòng nào sai đầu tiên?', 'Which line first goes wrong?'],
      choices: ['12 − (3x − 5)', '12 − 3x − 5', '7 − 3x'],
      feedback: [
        ['Dòng 1 trừ đúng số tiền phải trả. Bạn thử kiểm tra dấu của 5 khi bỏ ngoặc.', 'Line 1 subtracts the actual bill. Check what happens to the sign of 5 when the brackets go.'],
        ['Dấu trừ nhân với −5 cho +5. Dòng 2 phải là 12 − 3x + 5.', 'Multiplying −5 by −1 gives +5. Line 2 should read 12 − 3x + 5.'],
        ['Dòng 3 đã gộp đúng 12 − 5 ở dòng 2. Hãy lùi lại một bước.', 'Line 3 combines the 12 and −5 in line 2 correctly. Go back one step.']
      ],
      draw(x, vi, fmt) {
        const values = [12-(3*x-5),12-3*x-5,7-3*x];
        const row = (text, n) => `<div><span>${text}</span><b>${fmt(n)}</b></div>`;
        return '<div class="ck-bill">' + row('12 − (3x − 5)', values[0]) + row('12 − 3x − 5',values[1]) +
          row('7 − 3x',values[2]) + '</div>' +
          `<div class="ck-caption">${vi ? 'Chênh lệch giữa dòng 1 và 3' : 'Difference between lines 1 and 3'} = ${values[0]-values[2]}</div>`;
      }
    },
    square: {
      range: [0, 8, 1], answer: 0,
      name: ['Vị trí của x', 'Position of x'],
      prompt: ['Giá trị nào bác bỏ khẳng định x² > 0 với mọi x thực?', 'Which value disproves the claim that x² > 0 for every real x?'],
      choices: ['x = 0', 'x = −2', 'x = 2'],
      feedback: [
        ['0² = 0. Phải dùng dấu ≥ để tính cả trường hợp này.', '0² = 0. The sign ≥ includes this case.'],
        ['(−2)² = 4. Hai thừa số âm cho một tích dương.', '(−2)² = 4. Two negative factors give a positive product.'],
        ['2² = 4 vẫn dương. Bạn thử tìm bình phương bằng 0.', '2² = 4 is positive. Can you make the square zero?']
      ],
      draw(x, vi) {
        const d = Math.abs(x-4), p = 32+42*x;
        const distance = (vi ? 'Khoảng cách đến 4' : 'Distance to 4') + ' = ' + d;
        const ticks = Array.from({length:9},(_,j)=>line(32+42*j,69,32+42*j,81)+text(32+42*j,105,j)).join('');
        const drawing = line(20,75,380,75) + ticks + line(200,40,200,75,'#607889','4 4') +
          line(200,55,p,55,'#006c71','',5) + dot(200,75,'#006c71',7) + dot(p,75,'#b83928',5) +
          text(200,28,distance);
        return svg(125,distance,drawing) + `<div class="ck-caption">(${x} − 4)² + 7 = ${d*d} + 7 = <b>${d*d+7}</b></div>` +
          (x===4 ? '<div class="ck-target">'+(vi?'Khoảng cách bằng 0. Bạn đã tìm được giá trị nhỏ nhất.':'The distance is zero. You have reached the minimum.')+'</div>' : '');
      }
    },
    parabola: {
      range: [-4, 4, -1], answer: 2,
      name: ['Độ dịch theo phương đứng k', 'Vertical shift k'],
      prompt: ['Với y = (x − 2)² + k, khi nào phương trình y = 0 có nghiệm kép?', 'For y = (x − 2)² + k, when does y = 0 have a double root?'],
      choices: ['k = −1','k = 1','k = 0'],
      feedback: [
        ['Với k = −1, cả x = 1 và x = 3 đều cho y = 0. Hãy nâng đỉnh lên một nấc.', 'At k = −1, both x = 1 and x = 3 give y = 0. Raise the vertex one step.'],
        ['Khi k = 1, giá trị thấp nhất của y là 1. Bạn hạ đỉnh một nấc xem sao.', 'At k = 1 the lowest y is 1. Try lowering the vertex one step.'],
        ['Đỉnh (2, 0) nằm ngay trên trục hoành. Phương trình có nghiệm kép x = 2.', 'The vertex (2, 0) lies on the axis. The double root is x = 2.']
      ],
      draw(k, vi, fmt) {
        const X = x=>200+53*(x-2), Y = y=>138-21*y;
        const roots = k<0 ? [2-Math.sqrt(-k),2+Math.sqrt(-k)] : k===0 ? [2] : [];
        const value = k>0 ? (vi?'Không có nghiệm thực':'No real roots') :
          k===0 ? (vi?'Nghiệm kép x = 2':'Double root x = 2') :
          'x = '+ (Number.isInteger(Math.sqrt(-k)) ? roots.join(vi?' hoặc ':' or ') : '2 ± √'+(-k));
        const eq = 'y = (x − 2)²' + (k>0?' + '+k:k<0?' − '+(-k):'');
        let grid = '';
        for (let j=-1;j<=5;j++) {
          grid += line(X(j),14,X(j),229,'#d7e4ea') + text(X(j),244,fmt(j),14);
        }
        for (let j=-4;j<=5;j++) {
          grid += line(26,Y(j),375,Y(j),'#d7e4ea');
          if (j && j%2===0) grid += text(14,Y(j)+5,fmt(j),14);
        }
        // A quadratic Bezier with its control point reflected across the vertex height.
        const r=Math.sqrt(6-k);
        const curve=`<path d="M${X(2-r)} ${Y(6)} Q200 ${Y(2*k-6)} ${X(2+r)} ${Y(6)}" fill="none" stroke="#006c71" stroke-width="3"/>`;
        return svg(252,eq+' · '+value,grid+line(X(0),10,X(0),229)+line(19,Y(0),380,Y(0))+
          text(390,143,'x',16)+text(X(0)+15,21,'y',16)+line(X(2),15,X(2),230,'#677889','5 4')+
          curve+dot(X(2),Y(k),'#006c71',5)+roots.map(x=>dot(X(x),Y(0),'#b83928',6)).join('')) +
          `<div class="ck-caption">${eq} &nbsp; · &nbsp; Δ = ${fmt(-4*k)}<br><b>${value}</b></div>`;
      }
    },
    quartiles: {
      range: [0,2,0], answer: 1,
      name: ['Dãy thời gian chờ (phút)', 'Waiting times (minutes)'],
      options: [['Ban đầu','Original'],['8 → 80','8 → 80'],['Thêm 7 → 70','Also 7 → 70']],
      prompt: ['Khi chỉ sửa 8 thành 80, đại lượng nào tăng?', 'When only 8 changes to 80, which measure increases?'],
      choices: [['Cả hai','Both'],['Khoảng biến thiên','The range'],['Khoảng tứ phân vị','The IQR']],
      feedback: [
        ['Hãy nhìn hai số giữa của nửa trên. Cặp 6 và 7 có đổi không?', 'Look at the middle pair of the upper half. Did 6 or 7 change?'],
        ['Số lớn nhất tăng 72 phút. Hai cặp số dùng để tính tứ phân vị vẫn giữ nguyên.', 'The maximum increases by 72 minutes. The pairs used for both quartiles stay the same.'],
        ['80 đứng ở vị trí thứ tám. Bạn cần số thứ sáu và thứ bảy để tìm Q₃.', '80 occupies position eight. You need positions six and seven for Q₃.']
      ],
      draw(step,vi,fmt) {
        const a=[1,2,3,4,5,6,step===2?70:7,step?80:8];
        const q1=(a[1]+a[2])/2, q3=(a[5]+a[6])/2;
        const half=(n,q,i)=>`<div><div class="ck-data">${a.slice(n,n+4).map((x,j)=>
          `<span class="${j===1||j===2?'ck-mid':''}">${x}</span>`).join('')}</div>`+
          `<div>Q${i} = (${a[n+1]} + ${a[n+2]}) ÷ 2</div><b>Q${i} = ${fmt(q)}</b></div>`;
        return '<div class="ck-halves">'+half(0,q1,'₁')+half(4,q3,'₃')+'</div>'+
          `<div class="ck-caption">R = ${a[7]} − 1 = <b>${a[7]-1}</b><br>${vi?'Δ<sub>Q</sub>':'IQR'} = ${fmt(q3)} − ${fmt(q1)} = <b>${fmt(q3-q1)}</b></div>`;
      }
    }
  };

  const line = (x,y,u,v,c='#34485e',dash='',width=1.5) =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash || 'none'}"/>`;
  const text = (x,y,t,s=17) =>
    `<text x="${x}" y="${y}" font-size="${s}" fill="#16384e" font-weight="650" text-anchor="middle">${t}</text>`;
  const dot = (x,y,c,r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="1.5"/>`;
  const svg = (h,desc,body) =>
    `<svg viewBox="0 0 400 ${h}" role="img" aria-label="${desc}"><title>${desc}</title>${body}</svg>`;
  const fmt = (n,vi) => n===0?'0':String(n).replace('-', '−').replace('.', vi?',':'.');
  const pick = (v,vi) => typeof v==='string' ? v : v[vi?0:1];
  function picture(key,lang,v) {
    const vi=lang==='vi', m=models[key];
    if (!Number.isInteger(v) || v<m.range[0] || v>m.range[1]) throw new RangeError('Invalid discovery value');
    const title=m.options ? pick(m.options[v],vi) : (key==='parabola'?'k':'x')+' = '+fmt(v,vi);
    return '<div class="ck-value">'+title+'</div>'+m.draw(v,vi,n=>fmt(n,vi));
  }
  function response(key,lang,i) {
    const m=models[key], vi=lang==='vi';
    return (i===m.answer ? (vi?'Đúng rồi! ':'Correct! ') : (vi?'Thử lại nhé. ':'Try again. ')) + pick(m.feedback[i],vi);
  }
  function html(key,lang) {
    if (!Object.hasOwn(models,key)) throw new Error('Unknown discovery '+key);
    const m=models[key],vi=lang==='vi', [min,max,start]=m.range, name=pick(m.name,vi);
    const choices=m.choices.map((c,i)=>
      `<button type="button" data-pick="${i}" aria-pressed="false">${key==='brackets'? (i+1)+'.  ':''}${pick(c,vi)}</button>`).join('');
    const control=m.options ? m.options.map((c,i)=>
      `<button type="button" data-step="${i}" aria-pressed="${i===start}">${pick(c,vi)}</button>`).join('') :
      `<span>${fmt(min,vi)}</span><input type="range" aria-label="${name}" min="${min}" max="${max}" value="${start}" step="1"><span>${max}</span>`;
    return `<section class="ck-lab" data-check="${key}" lang="${lang}" aria-label="${vi?'Tự kiểm tra':'Check your reasoning'}">
      <div class="ck-quiz"><b>${pick(m.prompt,vi)}</b>
        <div class="ck-choices" role="group" aria-label="${pick(m.prompt,vi)}">${choices}</div>
        <div class="ck-response" role="status"></div>
      </div>
      <div class="ck-explore" hidden>
        <div class="ck-heading"><b>${name}</b><button type="button" data-reset>${vi?'Đặt lại':'Reset'}</button></div>
        <div class="ck-controls" role="group" aria-label="${name}">${control}</div>
      </div>
      <div class="ck-picture" aria-live="polite" aria-atomic="true">${picture(key,lang,start)}</div>
    </section>`;
  }

  if (typeof module==='object' && module.exports) {
    module.exports={models,picture,html,response};
    return;
  }
  document.querySelectorAll('.ck-lab[data-check]').forEach(root=>{
    const key=root.dataset.check, lang=root.lang, m=models[key];
    const choices=root.querySelectorAll('[data-pick]'), steps=root.querySelectorAll('[data-step]');
    const reply=root.querySelector('.ck-response'), slider=root.querySelector('input');
    function update(v) {
      if(slider) slider.value=v;
      steps.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.step)===v)));
      root.querySelector('.ck-picture').innerHTML=picture(key,lang,v);
    }
    function answer(i) {
      choices.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.pick)===i)));
      reply.textContent=i===null?'':response(key,lang,i);
      reply.dataset.correct=String(i===m.answer);
    }
    choices.forEach(b=>b.addEventListener('click',()=>answer(Number(b.dataset.pick))));
    steps.forEach(b=>b.addEventListener('click',()=>update(Number(b.dataset.step))));
    if(slider) slider.addEventListener('input',()=>update(Number(slider.value)));
    const reset=()=>{answer(null); update(m.range[2]);};
    root.querySelector('[data-reset]').addEventListener('click',reset);
    reset();
    root.querySelector('.ck-explore').hidden=false;
  });
})();
