'use strict';
const fs = require('node:fs');
const path = require('node:path');
const date = '2026-12-18';
// PDF page numbers and question labels in the papers published by tools/hn18.
const topics = {
  overview: ['Ba đề có gì đáng chú ý?', 'What the three papers reveal'],
  'seven-days': ['7 ngày cùng con chữa đề', 'A week of exam review'],
  'decimal-places': ['Đọc số thập phân', 'Decimal places', 1, 'Câu 1 và 2', 'Questions 1 and 2'],
  'digit-cards': ['Xếp thẻ số', 'Arranging digit cards', 1, 'Câu 4', 'Question 4'],
  units: ['Đổi dm² sang m²', 'Converting dm² to m²', 2, 'Câu 7', 'Question 7'],
  running: ['Đường chạy quanh vườn', 'A lap of the garden', 2, 'Câu 8', 'Question 8'],
  garden: ['Tiền mua cỏ', 'Pricing the lawn', 3, 'Bài 2', 'Problem 2'],
  'mental-maths': ['Chia cho 0,1', 'Dividing by 0.1', 4, 'Bài 4', 'Problem 4'],
  'missing-root': ['Nghiệm bị mất', 'The missing root', 1, 'Bài I.3', 'Problem I.3'],
  output: ['Hai tổ sản xuất', 'Production targets', 1, 'Bài II.2', 'Problem II.2'],
  flowerbed: ['Bồn hoa hình tròn', 'The circular flowerbed', 1, 'Bài III', 'Problem III'],
  tangents: ['Chứng minh ON ⟂ BK', 'Proving ON ⟂ BK', 2, 'Bài IV', 'Problem IV'],
  rewards: ['Quà tặng của thầy Pi', 'Counting notebooks', 2, 'Bài V', 'Problem V'],
  inequality: ['Giải bất phương trình', 'Solving the inequality', 1, 'Bài II.1b', 'Problem II.1b'],
  coffee: ['Bảng khối lượng cà phê', 'Grouped coffee weights', 3, 'Câu II.1', 'Question II.1'],
  profit: ['Lợi nhuận tối đa', 'Maximum profit', 3, 'Câu II.4', 'Question II.4'],
  flight: ['Tọa độ máy bay', 'Aircraft coordinates', 4, 'Câu III.3', 'Question III.3'],
  wire: ['Khung dây 280 cm', 'The 280 cm wire frame', 4, 'Câu III.4', 'Question III.4'],
  graph: ['Tìm m + n từ đồ thị', 'Finding m + n', 4, 'Câu III.1', 'Question III.1'],
  extrema: ['Đếm điểm cực trị', 'Counting turning points', 4, 'Câu III.5', 'Question III.5']
};
const paperDir = g => '/vi/on-hk1/ha-noi-2026/'+g+'/'+(g===12?'1216/':'');
module.exports = function publish(lang, {pressDir, other, shell, esc, put, abs, worldFeature = ''}) {
  const vi = lang === 'vi';
  const pick = (a,b) => vi ? a : b;
  const root = pressDir(lang);
  const groups = [0,5,9,12];
  const label = g => g ? pick('Lớp ', 'Grade ') + g : pick('Cả ba khối','All grades');
  const items = fs.readFileSync(path.join(__dirname,'hanoi-news.txt'),'utf8').trim().split(/\r?\n\r?\n/).map(block => {
    const [meta,...lines] = block.split(/\r?\n/);
    const [grade,slug] = meta.split(' ');
    if (!groups.includes(+grade) || !/^[a-z0-9-]+$/.test(slug) || lines.length !== 12 || lines.some(s=>!s.trim())) throw Error(meta);
    const [title,lead,heading,analysis,practice,answer] = lines.slice(vi?0:6,vi?6:12);
    return {g:+grade,slug,title,lead,heading,analysis,practice,answer};
  });
  if (items.length!==20 || new Set(items.map(x=>x.slug)).size!==20) throw Error('Check Hanoi articles');
  const exam = g => pick('Đề Toán lớp '+(g||'5, 9 và 12')+' cuối học kỳ I Hà Nội', 'Hanoi Grade '+(g||'5, 9 and 12')+' Term 1 maths '+(g?'paper':'papers'));
  const issue = g => pick('Sở GD&ĐT Hà Nội · Kiểm tra định kỳ cuối học kỳ I môn Toán lớp '+(g||'5, 9 và 12')+' · Năm học 2026–2027 · 18/12/2026','Hanoi Department of Education and Training · Grade '+(g||'5, 9 and 12')+' Term 1 maths exams, 2026–27 · 18 December 2026');
  const intro = pick('Trong 20 bài viết về đề Toán lớp 5, 9 và 12 của Sở GD&ĐT Hà Nội ngày 18/12/2026, bố mẹ và các con có thể chọn đúng câu mình muốn xem lại sau kỳ kiểm tra cuối học kỳ I.', 'Choose a question from the Hanoi Grade 5, 9 and 12 maths papers of 18 December 2026. These 20 articles offer families a way to revisit the Term 1 exams together.');
  const note = pick('Lemonmath đánh giá độ khó qua các bước giải. Chúng tôi chưa có thống kê điểm toàn thành phố.', 'Difficulty judgements reflect the reasoning involved. We have no citywide score data.');
  const link = x => '<a href="'+x.slug+'/">'+esc(x.title)+'</a>';
  function page(slug, title, description, body, photos=[], published=date) {
    const dir=root+slug, altDir=pressDir(other(lang))+slug;
    const jsonld=slug?[{'@context':'https://schema.org','@type':'Article',headline:title,description,image:photos.map(p=>new URL(p.src,abs(dir)).href),datePublished:published,inLanguage:lang,url:abs(dir),author:{'@type':'Organization',name:'Lemonmath'}}]:[];
    put(lang,dir,altDir,shell({lang,dir,altDir,title:title+' | Lemonmath',description,sharePhoto:photos[0],ogType:slug?'article':'website',styles:['assets/exam-news.css'],jsonld,body:'<article class="lesson about bulletin" data-pagefind-body>'+body+'</article>'}),published);
  }
  const papers = g => '<p class="sources">'+pick('Đề và lời giải tham khảo của Lemonmath','Papers and worked solutions in Vietnamese')+' · '+(g?[g]:groups.slice(1)).map(n=>'<a href="'+paperDir(n)+'">'+label(n)+(n===12?' · 1216':'')+'</a>').join(' · ')+'</p>';
  function photo(g,slug) {
    const [vn,en,p,vq,eq]=topics[slug];
    const code=g===12?pick(' · Mã đề 1216',' · Paper 1216'):'';
    const ref=pick(vq,eq)+' · '+pick('Trang ','Page ')+p;
    const src='/assets/hanoi-2026/Lop-'+String(g).padStart(2,'0')+'-trang-'+p+'.png';
    const pdf=paperDir(g)+'Toan-'+g+'-Ha-Noi-18-12-2026'+(g===12?'-ma-1216':'')+'.pdf#page='+p;
    const width=g===5?2024:2023, height=2863;
    const alt=exam(g)+code+' · '+ref+' · '+pick(vn,en);
    const html='<figure><a href="'+paperDir(g)+'"><img src="'+src+'" width="'+width+'" height="'+height+'" loading="lazy" decoding="async" alt="'+esc(alt)+'"></a>'+
      '<figcaption><strong>'+ref+'</strong><br><a href="'+paperDir(g)+'">'+exam(g)+code+'</a><br>'+
      '<a href="'+pdf+'">'+pick('Mở trang này trong PDF','Open this page in the PDF')+'</a></figcaption></figure>';
    return {src,width,height,alt,html};
  }
  const qn = require('./quang-ninh-news')(pick);
  const latest = '2026-12-19';
  page('/'+qn.slug,qn.title,qn.lead,
    '<nav class="crumbs"><a href="../">News</a> › <a href="../#g9">'+label(9)+'</a></nav>'+
    '<p class="edition">Quảng Ninh · 19/12/2026</p><h1>'+esc(qn.title)+'</h1><p class="lead">'+esc(qn.lead)+'</p>'+qn.body,[],latest);
  const feature='<div><h3>'+link(qn)+'</h3><p>'+esc(qn.lead)+'</p></div>';
  page('', pick('News · Đề Toán cuối học kỳ I 2026–2027','News · Term 1 maths papers 2026–2027'),qn.lead+' '+intro,
    '<h1>News</h1><div class="prose">'+worldFeature+feature+'</div><nav class="jump">'+groups.map(g=>'<a href="#g'+g+'">'+label(g)+'</a>').join('')+'</nav>'+
    '<p class="edition">'+issue(0)+'</p><p class="lead">'+intro+'</p>'+papers(0)+
    groups.map(g=>'<section id="g'+g+'"><h2>'+label(g)+'</h2><div class="stories">'+(g===9?[qn,...items]:items).filter(x=>x===qn||x.g===g).map(x=>'<div><h3>'+link(x)+'</h3><p>'+esc(x.lead)+'</p></div>').join('')+'</div></section>').join('')+'<p>'+note+'</p>',[],latest);
  for (const x of items) {
    const related=items.filter(y=>y.g===x.g && y!==x);
    const [vn,en,,vq,eq]=topics[x.slug];
    const focus=(x.g?pick(vq,eq)+' · ':'')+pick(vn,en);
    const title=focus+' | '+pick('Toán '+(x.g||'5, 9, 12')+' cuối HKI Hà Nội 18/12/2026',exam(x.g)+' 2026');
    const description=exam(x.g)+pick(' ngày 18/12/2026',' · 18 December 2026')+(x.g===12?pick(' (mã 1216)',' (1216)'):'')+' · '+focus+'. '+x.title;
    const photos=x.g?[photo(x.g,x.slug)]:[photo(5,'running'),photo(9,x.slug==='overview'?'flowerbed':'missing-root'),photo(12,'wire')];
    page('/'+x.slug,title,description,
      '<nav class="crumbs"><a href="../">News</a> › <a href="../#g'+x.g+'">'+label(x.g)+'</a></nav><p class="edition">'+issue(x.g)+'</p>'+
      '<h1>'+esc(x.title)+'</h1><p class="lead">'+esc(x.lead)+'</p>'+
      '<div class="exam-shots">'+photos.map(p=>p.html).join('')+'</div><div class="prose"><h2>'+esc(x.heading)+'</h2>'+
      x.analysis.split('|').map(s=>'<p>'+esc(s)+'</p>').join('')+
      '<aside><h2>'+pick('Thử sức','Try it')+'</h2><p>'+esc(x.practice)+'</p><details><summary>'+pick('Xem cách kiểm tra','Check your reasoning')+'</summary><p>'+esc(x.answer)+'</p></details></aside></div>'+
      papers(x.g)+'<small>'+note+'</small><h2>'+pick('Đọc tiếp','Read next')+'</h2><ul>'+related.map(y=>'<li><a href="../'+y.slug+'/">'+esc(y.title)+'</a></li>').join('')+'</ul>',photos);
  }
};
