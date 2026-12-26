'use strict';
const {posts, refs, papers} = require('./world-exams.json');
const root = 'vi/news/toan-sau-nuoc';
const heading = 'Toán qua sáu hệ thống thi';
const intro = '20 bài phân tích và 18 bộ đề từ Việt Nam, Nhật Bản, Hàn Quốc, Trung Quốc, Pháp và Brazil. Chọn một nước hoặc thử đối chiếu cách giải giữa các đề.';
const date = '2026-12-26';

module.exports = function publish({shell, esc, put, abs}) {
  const url = (path, text) => '<a href="' + esc(path) + '">' + esc(text) + '</a>';
  const source = key => url(refs[key][1], refs[key][0]);
  const list = items => '<ul>' + items.map(s => '<li>' + s + '</li>').join('') + '</ul>';
  const number = i => String(i + 1).padStart(2, '0');
  function page(slug, title, description, content, story = false) {
    const dir = slug ? root + '/' + slug : root;
    const crumbs = url(slug ? '../../' : '../', 'News') + (slug ? ' › ' + url('../', heading) : '');
    const body = '<article class="lesson about bulletin" data-pagefind-body><nav class="crumbs">' +
      crumbs + '</nav><h1>' + esc(title) + '</h1><p class="lead">' + esc(description) +
      '</p><div class="prose">' + content + '</div></article>';
    const jsonld = story ? [{'@context':'https://schema.org','@type':'Article',headline:title,
      description,datePublished:date,inLanguage:'vi',url:abs(dir),author:{'@type':'Organization',name:'LemonMath'}}] : [];
    put('vi', dir, null, shell({lang:'vi', dir, altDir:'news', noHreflang:true, body, jsonld,
      title:title + ' | LemonMath', description, styles:['assets/exam-news.css'], ogType:story?'article':'website'}),date);
  }
  const groups = [...new Set(posts.map(x => x.cat))];
  const nav = '<nav class="jump">' + groups.map((c,i) => url('#nhom-'+i,c)).join('') + '</nav>';
  const sections = groups.map((c,i) => '<section id="nhom-'+i+'"><h2>'+esc(c)+'</h2><div class="stories">' +
    posts.map((x,k) => x.cat !== c ? '' : '<div><h3>' + url(x.id+'/', number(k)+' · '+x.title) +
      '</h3><p>'+esc(x.lead)+'</p></div>').join('')+'</div></section>').join('');
  page('',heading,intro,'<p><strong>'+url('kho-de/','Tra đề và đáp án theo năm →')+'</strong></p>'+nav+sections);
  page('kho-de','Kho đề Toán của sáu nước theo năm',
    'Nhật Bản dùng ba kỳ chính 2024–2026 trong kho luân phiên của DNC. Năm nước còn lại dùng 2023–2025. Các liên kết dẫn đến trang nguồn.',
    '<p>Ở Nhật, chọn 正解 để xem đáp án. Với Hàn Quốc, năm tuyển sinh sau năm thi một năm. Ở Pháp, chọn sujet 1 hoặc jour 1 của kỳ chính. Tại Brazil, chọn ngày 2, mã 7 xanh, đợt chính. Đối chiếu đúng mã trước khi chấm.</p>' +
    groups.slice(0,6).map(c => '<h2>'+esc(c)+'</h2>' + papers.filter(a => a[0]===c).map(([,y,s,keys]) =>
      '<h3>'+y+' · '+esc(s)+'</h3>'+list(keys.map(source))).join('')).join('')+
    '<h2>Phạm vi đối chiếu</h2><p>Mỗi nước có một chuỗi đề được chọn. Bài tốt nghiệp, bài chuyên sâu và bài dùng trong tuyển sinh có đối tượng khác nhau. Các ví dụ mở rộng do LemonMath biên soạn. Lời giải của các trang tham khảo, kể cả NCS có hỗ trợ AI, cần được đối chiếu với đáp án của đơn vị tổ chức.</p>'+
    '<h2>Thống kê và tài liệu bổ sung</h2>'+list(Object.keys(refs).filter(k=>!papers.some(a=>a[3].includes(k))).map(source)));
  function render(block) {
    if (typeof block==='string') return '<p>'+esc(block)+'</p>';
    if (block.heading) return '<h2>'+esc(block.heading)+'</h2>';
    const [head,...rows] = block.table;
    const tr = (row,tag) => '<tr>'+row.map(v=>'<'+tag+'>'+esc(v)+'</'+tag+'>').join('')+'</tr>';
    return '<div style="overflow-x:auto" tabindex="0"><table><thead>'+tr(head,'th')+
      '</thead><tbody>'+rows.map(row=>tr(row,'td')).join('')+'</tbody></table></div>';
  }
  posts.forEach((x,i) => {
    const next = posts[(i+1)%posts.length];
    const content = '<p class="edition">'+esc(x.cat)+' · '+number(i)+' / 20 · 26.12.2026</p>'+
      x.body.map(render).join('')+'<h2>Nguồn đối chiếu</h2>'+list(x.keys.map(source))+
      '<p>'+url('../kho-de/','Kho đề và đáp án')+'</p><h2>Đọc tiếp</h2><p>'+url('../'+next.id+'/',next.title)+'</p>';
    page(x.id,x.title,x.lead,content,true);
  });
  return '<aside><h2>'+url('toan-sau-nuoc/',heading)+'</h2><p>'+esc(intro)+'</p><p>'+
    url('toan-sau-nuoc/kho-de/','Xem đề và đáp án')+'</p></aside>';
};
