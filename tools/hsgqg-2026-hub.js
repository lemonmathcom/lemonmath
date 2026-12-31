'use strict';

// Render all entries at build time, with native disclosure controls and shareable anchors.
const figure = `<svg class="hm-figure" aria-hidden="true" viewBox="0 0 210 170" fill="none">
 <g stroke="#2b303c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
 <path d="M26 121 130 26l55 108z" fill="#fff9e0"/>
 <circle cx="104" cy="93" r="57" fill="#ffcf3b" fill-opacity=".75"/>
 <path d="M15 130 137 20M121 12l71 136M30 121l164 14M38 78l142 24" />
 <path d="M104 93 130 26M104 93 26 121M104 93l81 41" stroke-dasharray="4 6"/>
 <path d="M19 25l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#fff"/>
 <path d="M179 19v16M171 27h16" />
 <circle cx="26" cy="121" r="6" fill="#fc857c"/><circle cx="130" cy="26" r="6" fill="#fff"/><circle cx="185" cy="134" r="6" fill="#fc857c"/><circle cx="104" cy="93" r="5" fill="#2b303c"/>
 </g>
 <g font-family="Georgia,serif" font-style="italic" font-size="19" font-weight="bold" fill="#252c36"><text x="106" y="22">A</text><text x="18" y="151">B</text><text x="163" y="156">C</text></g></svg>`;
const first = require('./hsgqg-2026-solutions.json');
const tests = require('./hsgqg-2026-tests.json');
const reviews = require('./hsgqg-2026-articles.json');
const { paragraph, mark } = require('./hsgqg-2026-solutions');
const second = require('./hsgqg-2026-day2.json');
const { renderers } = require('./hsgqg-2026-day2');
const slug = 'toan-hsgqg-2026-2027';
const path = '/assets/de-kiem-tra/' + slug;
const paper = {
  ma:'hsgqg2027', lop:12, loai:'de-thi', ngay_dang:'2026-12-31',
  dir:'vi/tai-lieu/'+slug,
  tieu_de:'Toán học sinh giỏi quốc gia THPT 2026–2027 · Cả hai ngày thi',
  tep_pdf:path+'/de-va-loi-giai.pdf', word:path+'/de-va-loi-giai.docx',
  description:'Đọc đề Toán ngày 30 và 31/12/2026, lời giải và hướng dẫn chấm từng câu, 10 bài bình luận và 10 đề luyện. Tải bản Word hoặc PDF cho học sinh và giáo viên.'
};
const pad=n=>String(n).padStart(2,'0');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const url=d=>'/'+paper.dir+'-ngay-'+d+'/';
const download=(href,label,display)=>'<a download href="'+href+'" aria-label="'+esc(label)+'">'+esc(display)+'</a>';
function pair(file,label,context='') {
  return '<div class="hs-file"><strong>'+label+'</strong><span>'+
    download(file+'.docx',label+context+' dạng Word','Word')+download(file+'.pdf',label+context+' dạng PDF','PDF')+'</span></div>';
}
const returnLink='<a class="hm-back no-print" href="#muc-luc">Về mục lục ↑</a>';
function heading(id,title) {
  return '<div class="hm-heading"><h2 id="'+id+'">'+title+'</h2>'+returnLink+'</div>';
}
function summary(no,title,meta='') {
  return '<summary><span class="hm-line"><span class="hm-no">'+no+'</span><strong>'+esc(title)+'</strong>'+
    (meta?'<small>'+esc(meta)+'</small>':'')+'</span></summary>';
}
function exercise(q,query,answer,anchor) {
  const total=q.parts.flatMap(p=>p.steps).reduce((s,r)=>s+r[0],0);
  if(total!==q.points)throw Error('Sai tổng điểm '+anchor);
  return '<div class="hm-work">'+query+
    '<details id="'+anchor+'-loi-giai" class="hs-key"><summary>Lời giải và hướng dẫn chấm câu '+q.no+'</summary>'+
    answer+'<p class="hm-total">Tổng điểm câu '+q.no+' · '+mark(total)+'</p></details></div>';
}
const day1Text=require('./hsgqg-2026-questions.json');
function body(katex) {
  const one=t=>paragraph(t,katex);
  const two=renderers(katex);
  const firstQs=first.questions.map((q,i)=>({...q,no:i+1,points:500}));
  const days=[
    {n:1, qs:firstQs, rules:first.rules, reviews, tests, line:one,
      source:'<a href="'+path+'-ngay-1/de-thi.png">Ảnh đề gốc ngày 1</a>'},
    {n:2, qs:second.paper.questions, rules:second.rules, reviews:second.articles, tests:second.tests, line:two.line,
      source:'<a href="'+esc(second.source.url)+'">Ảnh đề ngày 2 trên VnExpress</a>'}
  ];
  if(firstQs.length!==4||second.paper.questions.length!==3||days.some(d=>d.reviews.length!==5||d.tests.length!==5||d.qs.reduce((s,q)=>s+q.points,0)!==2000))throw Error('Thiếu dữ liệu hai ngày thi');
  function firstAnswer(q) {
    return q.parts.map(p=>(p.label?'<h4>Ý '+p.label+' ('+mark(p.steps.reduce((tot,r)=>tot+r[0],0))+')</h4>':'')+
      p.steps.map(([n,...ls])=>'<div class="hs-step"><div>'+ls.map(one).join('')+'</div>'+
      (n?'<strong class="hs-mark">'+mark(n)+'</strong>':'')+'</div>').join('')).join('')+
      (q.other?'<h4>Cách giải khác</h4>'+one(q.other):'')+
      (q.notes.length?'<aside class="hs-note"><strong>Lưu ý khi chấm</strong>'+q.notes.map(one).join('')+'</aside>':'');
  }
  function exam(d) {
    const day='Ngày '+d.n;
    return '<section class="hm-section hm-day'+d.n+'" aria-labelledby="ngay-'+d.n+'">'+
      heading('ngay-'+d.n,day+' · '+(29+d.n)+'/12/2026')+
      '<div class="hm-context"><span>180 phút · '+d.qs.length+' câu · 20 điểm</span><a href="'+url(d.n)+'">Trang riêng ngày '+d.n+' ↗</a></div>'+
      d.qs.map((q,i)=>{
        const qid='cau-'+q.no;
        const prompt=d.n===1?day1Text[i].map(one).join(''):two.query(q,false);
        return '<details id="'+qid+'" class="hm-entry hm-exam">'+summary('Câu '+q.no,q.title,(q.points/100)+' điểm')+
          exercise(q,prompt,d.n===1?firstAnswer(q):two.answers(q),qid)+'</details>';
      }).join('')+
      '<div class="hm-meta"><details id="huong-dan-'+d.n+'"><summary>Hướng dẫn chấm chung ngày '+d.n+'</summary>'+d.rules.map(d.line).join('')+'</details>'+d.source+'</div></section>';
  }
  function review(d,a,i) {
    const id=pad(i+1),ref=d.n===1?i:a.question;
    const content=a.content.map(s=>s.startsWith('@')?'<h4>'+esc(s.slice(1))+'</h4>':d.line(s)).join('');
    return '<details class="hm-entry hm-review" id="binh-luan-'+d.n+'-'+id+'">'+summary('Bài '+id,a.title)+
      '<article class="hm-work hs-review">'+content+
      (d.n===2&&i===3?two.chord:'')+
      '<div class="hm-links"><a href="'+url(d.n)+'binh-luan-'+id+'/">Mở bài riêng ↗</a>'+
      (ref?'<a href="#cau-'+ref+'-loi-giai">Xem lời giải câu '+ref+'</a>':'<a href="#ngay-'+d.n+'">Xem đề ngày '+d.n+'</a>')+
      '<a href="#binh-luan">Về danh sách bình luận ↑</a></div></article></details>';
  }
  function test(d,t,i) {
    const id=pad(i+1),base='de-luyen-'+d.n+'-'+id;
    const qs=d.n===2?t.questions:t.tasks.map((a,j)=>{
      const steps=a.solution.map(s=>[50,s.replace(/^\*\*[ab]\)\*\* /,'')]);
      if(steps.length!==5)throw Error('Đề ngày 1 thiếu bước');
      return { no:j+1,points:250,title:a.title,query:a.query,notes:[],
        parts:[{label:'a',steps:steps.slice(0,2)},{label:'b',steps:steps.slice(2)}] };
    });
    if(qs.length!==d.qs.length||qs.reduce((s,q)=>s+q.points,0)!==1000)throw Error('Sai điểm '+base);
    const zip=path+'-ngay-'+d.n+'/luyen-tap/de-'+id+'-';
    const context=', ngày '+d.n+', đề '+id;
    return '<details class="hm-entry hm-test" id="'+base+'">'+summary('Đề '+id,t.theme||t.title)+
      '<div class="hm-work hs-practice"><p>180 phút · '+qs.length+' câu tự luận · 10 điểm. Chấp nhận cách giải khác có lập luận đúng và đầy đủ.</p>'+
      qs.map(q=>{
        const ref=base+'-cau-'+q.no;
        return '<section class="hs-answer" id="'+ref+'"><h4>Câu '+q.no+'. '+esc(q.title)+' <small>('+mark(q.points)+')</small></h4>'+
          exercise(q,d.n===1?q.query.map(one).join(''):two.query(q,true),d.n===1?firstAnswer(q):two.answers(q),ref)+'</section>';
      }).join('')+
      '<div class="no-print">'+pair(zip+'hoc-sinh','Đề học sinh',context)+pair(zip+'giao-vien','Lời giải và hướng dẫn chấm',context)+'</div>'+
      '<div class="hm-links"><a href="'+url(d.n)+'de-luyen-'+id+'/">Mở đề riêng ↗</a><a href="#de-luyen">Về danh sách đề luyện ↑</a></div></div></details>';
  }
  const group=kind=>days.map(d=>'<section class="hm-day'+d.n+' hm-group"><h3>Ngày '+d.n+' · '+(29+d.n)+'/12/2026</h3>'+
    (kind==='review'?d.reviews.map((a,i)=>review(d,a,i)):d.tests.map((t,i)=>test(d,t,i))).join('')+'</section>').join('');
  const rows=[['de-thi','Đề thi hai ngày'],['loi-giai-de-xuat','Lời giải và hướng dẫn chấm'],['de-va-loi-giai','Đề thi kèm lời giải'],['bo-10-de-hoc-sinh','10 đề luyện · Học sinh'],['bo-10-de-giao-vien','10 đề luyện · Giáo viên']];
  return '<nav class="crumbs" aria-label="Đường dẫn"><a href="/vi/">Trang chủ</a> › <a href="/vi/tai-lieu/">Thư viện</a> › <a href="/vi/tai-lieu/?dot=hsg">Học sinh giỏi</a></nav>'+
    '<div class="hm-hub hs-read">'+
    '<header class="hm-intro"><div><p class="hm-stamp">THPT · Năm học 2026–2027</p><h1>Toán học sinh giỏi quốc gia</h1>'+
    '<p>Đề thi hai ngày 30 và 31/12/2026. Chọn một câu để đọc đề, rồi mở lời giải khi bạn muốn đối chiếu từng bước.</p></div>'+
    figure+'</header>'+
    '<nav class="hm-toc no-print" id="muc-luc" aria-label="Mục lục hai ngày thi">'+
    [['ngay-1','Ngày 1','Câu 1–4'],['ngay-2','Ngày 2','Câu 5–7'],['binh-luan','Bình luận','10 bài'],['de-luyen','Luyện tập','10 đề'],['tai-lieu','Tải bộ đề','Word, PDF, ZIP']].map(([ref,t,m])=>'<a href="#'+ref+'"><b>'+t+'</b><small>'+m+'</small></a>').join('')+'</nav>'+
    '<p class="hm-note" id="loi-giai">Lời giải và hướng dẫn chấm do <strong>LemonMath đề xuất</strong>. Đây không phải đáp án chính thức của Bộ GDĐT.</p>'+
    days.map(exam).join('')+
    '<section class="hm-section">'+heading('binh-luan','10 bài bình luận')+'<p>Chọn tiêu đề để đọc tại đây hoặc mở riêng từng bài.</p>'+group('review')+'</section>'+
    '<section class="hm-section">'+heading('de-luyen','10 đề luyện có lời giải')+'<p>Mỗi ngày có 5 đề, đánh số từ 01 đến 05 như trong bản tải. Mỗi đề có 180 phút làm bài và thang điểm 10.</p>'+group('test')+'</section>'+
    '<section class="hm-section no-print">'+heading('tai-lieu','Tải trọn bộ hai ngày')+
    '<div class="hm-packs"><p>Bản Word có công thức chỉnh sửa được. Bản PDF dùng để in khổ A4.</p>'+
    '<a class="btn" download href="'+path+'/tron-bo-hai-ngay.zip">Tải tất cả đề và lời giải (ZIP)</a>'+
    rows.map(([k,t])=>pair(path+'/'+k,t)).join('')+
    '<h3>Tải 10 đề luyện theo từng loại tệp</h3><p>Mỗi gói có bản tổng hợp và 10 tệp riêng, chia theo ngày thi.</p>'+
    [['hoc-sinh','Học sinh'],['giao-vien','Giáo viên']].map(([role,label])=>'<div class="hs-file"><strong>'+label+'</strong><span>'+
    ['docx','pdf'].map((ext,j)=>download(path+'/'+role+'-'+ext+'.zip','Gói '+label+' dạng '+ext.toUpperCase(),(j?'PDF':'Word')+' (.zip)')).join('')+'</span></div>').join('')+'</div></section></div>';
}
module.exports={paper,body};
