'use strict';
const tests = require('./hsgqg-2026-tests.json');
const articles = require('./hsgqg-2026-articles.json');
const { paragraph } = require('./hsgqg-2026-solutions.js');
const slug = 'toan-hsgqg-2026-2027-ngay-1';
const home = '/vi/tai-lieu/' + slug + '/';
const files = '/assets/de-kiem-tra/' + slug + '/luyen-tap/';
const roles = [['hoc-sinh','Đề học sinh'],['giao-vien','Lời giải và hướng dẫn chấm']];
const kinds = [['docx','Word'],['pdf','PDF']];
const num = n => String(n).padStart(2, '0');
function downloads(name) {
  return roles.map(([who, label]) => `<div class="hs-file"><strong>${label}</strong>
    <span>${kinds.map(([ext,type])=>`<a download href="${files}${name}-${who}.${ext}" aria-label="${label} dạng ${type}">${type}</a>`).join('')}</span></div>`).join('');
}
function hub() {
  return `<section class="hs-read" aria-labelledby="binh-luan">
    <h2 id="binh-luan">5 bài bình luận về đề thi</h2>
    <p>Bắt đầu bằng cách đọc toàn đề hoặc chọn một câu để tìm hiểu ý tưởng, cách giải khác và những chỗ cần chứng minh kỹ.</p>
    <div class="hs-index">${articles.map((a,i)=>`<a href="${home}binh-luan-${num(i+1)}/"><small>${i===0?'Toàn đề':'Bài '+num(i+1)}</small><strong>${a.title}</strong></a>`).join('')}</div>
    </section>
    <section class="hs-read" aria-labelledby="de-luyen">
      <h2 id="de-luyen">5 đề luyện tương tự có lời giải</h2>
      <p>LemonMath biên soạn theo bốn chủ đề của ngày thi thứ nhất. Mỗi đề có 4 câu tự luận, thời gian 180 phút, thang 10 điểm. Chọn một đề để làm bài và mở lời giải từng câu.</p>
      <div class="hs-index">${tests.map(t=>`<a href="${home}de-luyen-${t.no}/"><small>Đề ${t.no}</small><strong>${t.theme}</strong></a>`).join('')}</div>
      <div id="tai-bo-de" class="box no-print">
        <h3>Tải bộ 5 đề</h3>
        ${downloads('bo-5-de')}
        <p><a class="btn" download href="${files}tron-bo-5-de.zip">Tải trọn bộ Word và PDF (.zip)</a></p>
        <details><summary>Tải ZIP theo đối tượng và định dạng</summary>
        ${roles.map(([who,label])=>`<div class="hs-file"><strong>${label}</strong><span>${kinds.map(([ext,type])=>`<a download href="${files}${who}-${ext}.zip" aria-label="Bộ ${label} dạng ${type} nén ZIP">${type}</a>`).join('')}</span></div>`).join('')}
        </details>
      </div>
    </section>`;
}
function nav(section,label) {
  return `<nav class="crumbs" aria-label="Đường dẫn"><a href="/vi/tai-lieu/">Thư viện</a><span aria-hidden="true">›</span><a href="${home}">Toán HSG quốc gia 2026–2027</a><span aria-hidden="true">›</span><a href="${home}#${section}">${label}</a></nav>`;
}
function additional(katex) {
  const line = s=>paragraph(s,katex);
  const directory=home.slice(1);
  const reviews=articles.map((a,i)=>({
    dir:directory+'binh-luan-'+num(i+1),
    title:a.title+' | Toán HSG quốc gia 2026–2027',
    description:a.lead,
    body:`${nav('binh-luan','Bình luận')}<article class="hs-read hs-review">
      <p class="eyebrow">Bình luận ${num(i+1)} · Ngày thi 30/12/2026</p>
      <h1>${a.title}</h1>
      ${a.content.map(s=>s.startsWith('@')?'<h2>'+s.slice(1)+'</h2>':line(s)).join('')}
      <nav class="hs-nav no-print" aria-label="Đọc tiếp"><a href="${home}#${i?'cau-'+i:'loi-giai'}">${i?'Lời giải câu '+i:'Hướng dẫn chấm'}</a>
      <a href="${home}#binh-luan">Các bài bình luận</a>
      <a href="${home}${i<4?'binh-luan-'+num(i+2)+'/':'#de-luyen'}">${i<4?'Bài tiếp theo':'Luyện đề'} →</a></nav>
      </article>`
  }));
  const papers=tests.map((test,i)=>({
    dir:directory+'de-luyen-'+test.no,
    title:'Đề luyện HSG Toán '+test.no+' – '+test.theme,
    description:'Đề luyện '+test.no+' gồm 4 câu tự luận có lời giải và hướng dẫn chấm theo thang 10 điểm. Làm trong 180 phút. Tải đề học sinh và bản giáo viên dạng Word, PDF.',
    body:`${nav('de-luyen','Đề luyện')}<article class="hs-read hs-practice">
      <p class="eyebrow">Toán học sinh giỏi THPT · Đề luyện ${test.no}</p>
      <h1>${test.theme}</h1>
      <p class="lead">180 phút · 4 câu tự luận · 10 điểm</p>
      <p>Không sử dụng máy tính cầm tay. Mở lời giải dưới mỗi câu khi đã làm xong. Mỗi bước đúng được 0,50 điểm. Chấp nhận cách giải khác có lập luận đầy đủ.</p>
      <nav class="hs-nav no-print" aria-label="Chọn câu">${test.tasks.map((_,j)=>`<a href="#cau-${j+1}">Câu ${j+1}</a>`).join('')}<a href="#tai-de-luyen">Tải đề</a></nav>
      ${test.tasks.map((q,j)=>`<section class="hs-answer" aria-labelledby="cau-${j+1}">
        <h2 id="cau-${j+1}">Câu ${j+1}. ${q.title} <small>(2,50 điểm)</small></h2>
        ${q.query.map(line).join('')}
        <details class="hs-key"><summary>Lời giải và hướng dẫn chấm câu ${j+1}</summary>
        ${q.solution.map((step,k)=>`${k===0?'<h3>Ý a (1,00 điểm)</h3>':k===2?'<h3>Ý b (1,50 điểm)</h3>':''}
          <div class="hs-step"><div>${line(step.replace(/^\*\*[ab]\)\*\* /,''))}</div><strong class="hs-mark">0,50 điểm</strong></div>`).join('')}
        </details></section>`).join('')}
      <div class="box no-print"><h2 id="tai-de-luyen">Tải đề ${test.no}</h2>${downloads('de-'+test.no)}</div>
      <nav class="hs-nav no-print" aria-label="Chọn đề khác"><a href="${home}#de-luyen">Cả 5 đề</a>
      <a href="${home}#loi-giai">Lời giải đề gốc</a>
      ${i<4?`<a href="${home}de-luyen-${num(i+2)}/">Đề tiếp theo →</a>`:''}</nav>
      </article>`
  }));
  return reviews.concat(papers);
}
module.exports={hub,additional};
