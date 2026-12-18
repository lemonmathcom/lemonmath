'use strict';
const fs = require('node:fs');
const path = require('node:path');
const date = '2026-12-18';
module.exports = function publish(lang, {pressDir, other, shell, esc, put, abs}) {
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
  const issue = pick('Hà Nội · 18/12/2026 · Học kỳ I','Hanoi · 18 December 2026 · Term 1');
  const intro = pick('20 bài phân tích đề Toán chung của Sở GD&ĐT Hà Nội. Chọn lớp để xem cách giải, thử một biến thể và tự kiểm tra.', '20 articles on the maths papers set by Hanoi’s Department of Education and Training. Choose a grade, explore a solution and try a variation.');
  const note = pick('Lemonmath đánh giá độ khó qua các bước giải. Chúng tôi chưa có thống kê điểm toàn thành phố.', 'Difficulty judgements reflect the reasoning involved. We have no citywide score data.');
  const link = x => '<a href="'+x.slug+'/">'+esc(x.title)+'</a>';
  function page(slug, title, description, body) {
    const dir=root+slug, altDir=pressDir(other(lang))+slug;
    const jsonld=slug?[{'@context':'https://schema.org','@type':'Article',headline:title,description,datePublished:date,inLanguage:lang,url:abs(dir),author:{'@type':'Organization',name:'Lemonmath'}}]:[];
    put(lang,dir,altDir,shell({lang,dir,altDir,title:title+' | Lemonmath',description,styles:['assets/exam-news.css'],jsonld,body:'<article class="lesson about bulletin" data-pagefind-body>'+body+'</article>'}),date);
  }
  const papers = g => '<p class="sources">'+pick('Đề và lời giải tham khảo của Lemonmath','Papers and worked solutions in Vietnamese')+' · '+(g?[g]:groups.slice(1)).map(n=>'<a href="/vi/on-hk1/ha-noi-2026/'+n+'/'+(n===12?'1216/':'')+'">'+label(n)+(n===12?' · 1216':'')+'</a>').join(' · ')+'</p>';
  page('', 'News · '+pick('Đề Toán Hà Nội ngày 18/12','Hanoi maths papers, 18 December'),intro,
    '<p class="edition">'+issue+'</p><h1>News</h1><p class="lead">'+intro+'</p><nav class="jump">'+groups.map(g=>'<a href="#g'+g+'">'+label(g)+'</a>').join('')+'</nav>'+papers(0)+
    groups.map(g=>'<section id="g'+g+'"><h2>'+label(g)+'</h2><div class="stories">'+items.filter(x=>x.g===g).map(x=>'<div><h3>'+link(x)+'</h3><p>'+esc(x.lead)+'</p></div>').join('')+'</div></section>').join('')+'<p>'+note+'</p>');
  for (const x of items) {
    const related=items.filter(y=>y.g===x.g && y!==x);
    page('/'+x.slug,x.title,x.lead,
      '<nav class="crumbs"><a href="../">News</a> › <a href="../#g'+x.g+'">'+label(x.g)+'</a></nav><p class="edition">'+issue+(x.g===12?' · 1216':'')+'</p>'+
      '<h1>'+esc(x.title)+'</h1><p class="lead">'+esc(x.lead)+'</p><div class="prose"><h2>'+esc(x.heading)+'</h2>'+
      x.analysis.split('|').map(s=>'<p>'+esc(s)+'</p>').join('')+
      '<aside><h2>'+pick('Thử sức','Try it')+'</h2><p>'+esc(x.practice)+'</p><details><summary>'+pick('Xem cách kiểm tra','Check your reasoning')+'</summary><p>'+esc(x.answer)+'</p></details></aside></div>'+
      papers(x.g)+'<small>'+note+'</small><h2>'+pick('Đọc tiếp','Read next')+'</h2><ul>'+related.map(y=>'<li><a href="../'+y.slug+'/">'+esc(y.title)+'</a></li>').join('')+'</ul>');
  }
};
