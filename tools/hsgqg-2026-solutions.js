'use strict';
const {rules,questions} = require('./hsgqg-2026-solutions.json');
function rich(text, katex, display = false) {
  const escaped = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return text.split('$').map((s,i) => i%2
    ? katex.renderToString(s, {displayMode:display,strict:'error',throwOnError:true,trust:false})
    : escaped(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>')).join('');
}
function mark(n) { return (n/100).toFixed(2).replace('.',',') + ' điểm'; }
function paragraph(s,katex) {
  if (s.startsWith('>')) {
    const eq=s.slice(1).replace(/\$\.$/,'.$');
    return '<div class="hs-eq">'+rich(eq,katex,true)+'</div>';
  }
  return '<p>'+rich(s,katex)+'</p>';
}
function solutions(katex) {
  const links=questions.map((q,i)=>`<a href="#cau-${i+1}">Câu ${i+1}</a>`).join('');
  return `<section class="hs-read" aria-labelledby="loi-giai">
    <h2 id="loi-giai">Lời giải và hướng dẫn chấm</h2>
    <p>Đây là <strong>bản đề xuất</strong>, không phải đáp án chính thức của Bộ Giáo dục và Đào tạo.</p>
    <nav class="hs-nav no-print" aria-label="Chọn câu để xem lời giải">${links}</nav>
    <h3>Hướng dẫn chung</h3>
    <ol>${rules.map(t=>'<li>'+rich(t,katex)+'</li>').join('')}</ol>
    ${questions.map((q,i)=>{
      const total=q.parts.flatMap(p=>p.steps).reduce((s,r)=>s+r[0],0);
      if(total!==500) throw Error('Sai điểm câu '+(i+1));
      return `<article class="hs-answer" aria-labelledby="cau-${i+1}">
        <h3 id="cau-${i+1}">Câu ${i+1}. ${q.title}</h3>
        ${q.parts.map(p=>`${p.label?'<h4>Ý '+p.label+' ('+mark(p.steps.reduce((s,r)=>s+r[0],0))+')</h4>':''}
        ${p.steps.map(([score,...lines])=>`<div class="hs-step"><div>${lines.map(t=>paragraph(t,katex)).join('')}</div>
          ${score?'<strong class="hs-mark">'+mark(score)+'</strong>':''}</div>`).join('')}`).join('')}
        ${q.other?'<h4>Cách giải khác</h4>'+paragraph(q.other,katex):''}
        <div class="hs-note"><strong>Lưu ý khi chấm</strong>${q.notes.map(t=>paragraph(t,katex)).join('')}</div>
        <p class="hs-total"><strong>Tổng điểm câu ${i+1} · ${mark(total)}</strong> <a class="no-print" href="#loi-giai">Về mục lục</a></p>
      </article>`;
    }).join('')}
    <p><strong>Tổng điểm toàn bài · 20 điểm</strong></p>
  </section>`;
}
module.exports={solutions,rich,paragraph,mark};
