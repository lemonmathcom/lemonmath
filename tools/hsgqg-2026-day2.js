'use strict';
// Same article, question and rubric data used for print and the website.
const doc = require('./hsgqg-2026-day2.json');
const slug = 'toan-hsgqg-2026-2027-ngay-2';
const home = '/vi/tai-lieu/'+slug+'/';
const prev = home.replace('ngay-2','ngay-1');
const files = '/assets/de-kiem-tra/'+slug+'/';
const practice = files+'luyen-tap/';
const id = n=>String(n).padStart(2,'0');
const esc = s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const score = n=>(n/100).toFixed(2).replace('.',',')+' điểm';
const paper = {
  ma:'hsgqgb',lop:12,loai:'de-thi',ngay_dang:'2026-12-31',
  tieu_de:'Đề Toán học sinh giỏi quốc gia THPT 2026–2027 · Ngày 2',dir:home.slice(1,-1),
  tep_pdf:files+'de-va-loi-giai-'+slug+'.pdf',word:files+'de-va-loi-giai-'+slug+'.docx',
  description:'Đề Toán ngày 31/12/2026, lời giải và hướng dẫn chấm đề xuất, 5 bài bình luận và 5 đề luyện có lời giải. Đọc trực tiếp hoặc tải Word, PDF.'
};
function renderers(katex) {
  const text=s=>s.split('$').map((z,i)=>i%2?katex.renderToString(z,{strict:'error',throwOnError:true,trust:false}):esc(z)).join('');
  const line=s=>s.startsWith('>')?'<div class="hs-eq">'+katex.renderToString(s.slice(2,-1),{displayMode:true,strict:'error',throwOnError:true,trust:false})+'</div>':'<p>'+text(s)+'</p>';
  const lines=arr=>arr.map(line).join('');
  const nav=(label,items)=>'<nav class="hs-nav no-print" aria-label="'+esc(label)+'">'+items.map(([href,l])=>'<a href="'+href+'">'+esc(l)+'</a>').join('')+'</nav>';
  const link=(url,label)=>'<a download href="'+url+'" aria-label="'+esc(label)+'">'+(url.endsWith('docx')?'Word':'PDF')+'</a>';
  const row=(base,label)=>'<div class="hs-file"><strong>'+esc(label)+'</strong><span>'+link(base+'.docx',label+' dạng Word')+link(base+'.pdf',label+' dạng PDF')+'</span></div>';
  const roles=[['hoc-sinh','Đề học sinh'],['giao-vien','Lời giải và hướng dẫn chấm']];
  const pair=base=>roles.map(([role,label])=>row(practice+base+'-'+role,label)).join('');
  const src='<p>Nguồn đề thi · <a href="'+esc(doc.source.url)+'">'+esc(doc.source.label)+'</a></p>';
  const notice='<p><strong>Lời giải và hướng dẫn chấm do LemonMath đề xuất.</strong> Đây không phải đáp án chính thức của Bộ GDĐT.</p>';
  const crumb='<nav class="crumbs" aria-label="Đường dẫn"><a href="/vi/">Trang chủ</a> › <a href="/vi/tai-lieu/">Thư viện</a> › <a href="'+home+'">Toán HSG quốc gia 2026–2027, ngày 2</a></nav>';
  const anchor=q=>'cau-'+q.no;
  const header=q=>'Câu '+q.no+'. '+esc(q.title)+' <small>('+score(q.points)+')</small>';
  const query=(q,practise)=>lines(q.statement)+q.parts.map(p=>{
    const lbl=p.label?'<strong>'+esc(p.label)+')'+(practise?' ('+score(p.points)+')':'')+'</strong> ':'';
    return (lbl?'<p>'+lbl+text(p.ask[0])+'</p>'+lines(p.ask.slice(1)):lines(p.ask));
  }).join('');
  const chord='<figure style="max-width:35rem;margin:1rem auto;padding:.5rem;border:1px solid #b5ccc9;border-radius:12px;background:white;color:#153e42"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hai chân chiếu Q₁, Q₂ của P và dây H₁H₂ qua S có chung đường trung trực qua M." viewBox="0 0 540 378" style="width:100%;display:block"><circle cx="270" cy="190" r="150" fill="#f0faf7" stroke="#10736a" stroke-width="2.5"/><path d="M150 32V346M390 32V346" stroke="#395b68" stroke-width="2"/><path d="M270 12V360" stroke="#487181" stroke-width="2" stroke-dasharray="6 5"/><path d="M150 280H390" stroke="#007465" stroke-width="4"/><path d="M150 64H390" stroke="#b6571d" stroke-width="4"/><path d="M150 76H162V64M378 64V76H390M150 268H162V280M378 280V268H390M270 268H282V280M270 76H282V64" stroke="#677a7d" stroke-width="1.6" fill="none"/><g fill="#007465"><circle cx="150" cy="280" r="5"/><circle cx="390" cy="280" r="5"/><circle cx="211" cy="280" r="5"/></g><g fill="#b6571d"><circle cx="150" cy="64" r="5"/><circle cx="390" cy="64" r="5"/><circle cx="329" cy="64" r="5"/></g><g fill="#193f47"><circle cx="270" cy="190" r="5"/><circle cx="270" cy="64" r="4"/><circle cx="270" cy="280" r="4"/><g font-size="23" font-family="Cambria,Georgia,serif" font-style="italic"><text x="110" y="58">Q₁</text><text x="401" y="58">Q₂</text><text x="321" y="53" fill="#a64916">P</text><text x="251" y="90">J</text><text x="283" y="197">M</text><text x="111" y="297">H₁</text><text x="403" y="297">H₂</text><text x="204" y="306" fill="#007465">S</text><text x="251" y="306">I</text><text x="82" y="186" fill="#007465">Γ</text></g></g></svg><figcaption style="padding:.4rem .8rem;font-size:.95rem;line-height:1.5">Hai đoạn H₁H₂ và Q₁Q₂ có cùng đường trung trực IJ đi qua M. Hình minh họa một điểm P tùy ý trước khi xét điều kiện quỹ tích.</figcaption></figure>';
  function answers(q) {
    return q.parts.map(p=>(p.label?'<h4>Ý '+esc(p.label)+' ('+score(p.points)+')</h4>':'')+(q===doc.paper.questions[1]&&p.label==='b'?chord:'')+p.steps.map(([n,...v])=>'<div class="hs-step"><div>'+lines(v)+'</div><strong class="hs-mark">'+score(n)+'</strong></div>').join('')).join('')+
      (q.notes?.length?'<aside class="hs-note"><strong>Lưu ý khi chấm</strong>'+lines(q.notes)+'</aside>':'');
  }
  return {query, answers, line, chord, lines, nav, row, src, pair, notice, crumb, anchor, header, link, roles};
}
function pages(katex) {
  const {query, answers, line, chord, lines, nav, row, src, pair, notice, crumb, anchor, header, link, roles} = renderers(katex);
  const choices=(test,extras=[])=>nav('Chọn câu',[...test.questions.map(q=>['#'+anchor(q),'Câu '+q.no]),...extras]);
  const linklist=(items,path)=>'<div class="hs-index">'+items.map((a,i)=>'<a href="'+home+path+'-'+id(i+1)+'/"><small>'+(path==='de-luyen'?'Đề ':'Bài ')+id(i+1)+'</small><strong>'+esc(a.title)+'</strong></a>').join('')+'</div>';
  const original=doc.paper;
  const top='<nav class="crumbs" aria-label="Đường dẫn"><a href="/vi/tai-lieu/">Thư viện</a> › <a href="'+prev+'">Đề ngày 1</a></nav>'+
    '<header><p class="eyebrow">Ngày thi thứ hai · 31/12/2026</p><h1>'+paper.tieu_de+'</h1><p class="lead">'+doc.minutes+' phút · '+original.questions.length+' câu tự luận · '+score(original.points)+'</p></header>'+
    nav('Nội dung tài liệu',[['/vi/tai-lieu/toan-hsgqg-2026-2027/','Tổng hợp cả hai ngày thi'],['#de-thi','Đề thi'],['#loi-giai','Lời giải và hướng dẫn chấm'],['#binh-luan','5 bài bình luận'],['#de-luyen','5 đề luyện'],['#tai-pdf','Tải Word, PDF']])+
    '<section class="hs-read" aria-labelledby="de-thi"><h2 id="de-thi">Đề thi</h2>'+src+
    original.questions.map(q=>'<section class="hs-answer"><h3>Câu '+q.no+' ('+score(q.points)+')</h3>'+query(q,false)+'</section>').join('')+
    '<div class="box no-print"><h2 id="tai-pdf">Tải đề và lời giải</h2>'+row(files+'de-thi-'+slug,'Đề thi')+row(files+'loi-giai-de-xuat-'+slug,'Lời giải và hướng dẫn chấm đề xuất')+row(files+'de-va-loi-giai-'+slug,'Đề và lời giải')+
    '<p><a download href="'+files+'word-'+slug+'.zip">Tải cả 3 tệp Word (.zip)</a></p></div></section>'+
    '<section class="hs-read"><h2 id="loi-giai">Lời giải và hướng dẫn chấm</h2>'+notice+choices(original)+
    '<h3>Hướng dẫn chung</h3>'+lines(doc.rules)+original.questions.map(q=>'<article class="hs-answer"><h3 id="'+anchor(q)+'">'+header(q)+'</h3>'+answers(q)+
      '<p class="hs-total"><strong>Tổng điểm câu '+q.no+' · '+score(q.points)+'</strong><a href="#loi-giai">Về mục lục</a></p></article>').join('')+
    '<p><strong>Tổng điểm toàn bài · '+score(original.points)+'</strong></p></section>'+
    '<section class="hs-read"><h2 id="binh-luan">5 bài bình luận về đề thi</h2>'+linklist(doc.articles,'binh-luan')+'</section>'+
    '<section class="hs-read"><h2 id="de-luyen">5 đề luyện tương tự có lời giải</h2><p>Mỗi đề luyện có thang điểm 10. Mở phần hướng dẫn chấm ngay dưới từng câu để đối chiếu bài làm.</p>'+linklist(doc.tests,'de-luyen')+
    '<div class="box no-print"><h3 id="tai-bo-de">Tải bộ 5 đề luyện</h3>'+pair('bo-5-de')+'<p><a class="btn" download href="'+practice+'tron-bo-5-de.zip">Tải trọn bộ Word và PDF (.zip)</a></p>'+
    '<details><summary>Chọn gói ZIP theo loại tài liệu</summary>'+roles.map(([role,label])=>'<div class="hs-file"><strong>'+label+'</strong><span>'+['docx','pdf'].map(ext=>'<a download href="'+practice+role+'-'+ext+'.zip">'+(ext==='docx'?'Word':'PDF')+'</a>').join('')+'</span></div>').join('')+'</details></div></section>';
  const articles=doc.articles.map((a,i)=>({
    dir:paper.dir+'/binh-luan-'+id(i+1),title:a.title+' | Toán HSG quốc gia ngày 2',description:a.lead,
    body:crumb+'<article class="hs-read hs-review"><p class="eyebrow">Bình luận '+id(i+1)+' · Ngày 31/12/2026</p><h1>'+esc(a.title)+'</h1>'+
      a.content.map(s=>s.startsWith('@')?(s==='@Một lời giải không cần khai triển bình phương'&&i===3?chord:'')+'<h2>'+esc(s.slice(1))+'</h2>':line(s)).join('')+
      nav('Đọc tiếp',[[home+'#'+(a.question?'cau-'+a.question:'loi-giai'),'Xem lời giải'],[home+'#binh-luan','Các bài bình luận'],i===4?[home+'#de-luyen','Luyện đề']:[home+'binh-luan-'+id(i+2)+'/','Bài tiếp theo →']])+'</article>'
  }));
  const tests=doc.tests.map((t,i)=>({
    dir:paper.dir+'/de-luyen-'+id(i+1),title:'Đề luyện '+id(i+1)+' – '+t.title,description:'Đề luyện HSG Toán '+id(i+1)+' theo đề ngày thứ hai, có lời giải, điểm từng bước và bản Word, PDF.',
    body:crumb+'<article class="hs-read hs-practice"><p class="eyebrow">Đề luyện '+id(i+1)+' · Toán học sinh giỏi THPT</p><h1>'+esc(t.title)+'</h1>'+
      '<p class="lead">'+doc.minutes+' phút · '+t.questions.length+' câu tự luận · 10 điểm</p>'+choices(t,[['#tai-de-luyen','Tải đề']])+
      t.questions.map(q=>'<section class="hs-answer"><h2 id="'+anchor(q)+'">'+header(q)+'</h2>'+query(q,true)+
      '<details class="hs-key"><summary>Lời giải và hướng dẫn chấm câu '+q.no+'</summary>'+answers(q)+'</details></section>').join('')+
      '<div class="box no-print"><h2 id="tai-de-luyen">Tải đề '+id(i+1)+'</h2>'+pair('de-'+id(i+1))+'</div>'+
      nav('Luyện tập',[[home+'#de-luyen','Cả 5 đề'],[home+'#loi-giai','Lời giải đề gốc'],...(i===4?[]:[[home+'de-luyen-'+id(i+2)+'/','Đề tiếp theo →']])])+'</article>'
  }));
  return [{dir:paper.dir,title:paper.tieu_de,description:paper.description,body:top},...articles,...tests];
}
module.exports={paper,pages,renderers};
