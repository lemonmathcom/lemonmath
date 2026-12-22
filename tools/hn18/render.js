'use strict';
const fs = require('node:fs');
const path = require('node:path');
const katex = require('katex');
const root = '/vi/on-hk1/ha-noi-2026/';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function rich(s) {
  const parts = s.split('$');
  if (!(parts.length % 2)) throw Error('Thiếu dấu $');
  return parts.map((t,i)=> i%2 ? katex.renderToString(t,{output:'mathml',throwOnError:true,trust:false}) : esc(t)).join('');
}
function check(ok,msg) { if (!ok) throw Error(msg); }
const valid = s => typeof s === 'string' && s.trim() && !/TODO|TBD|\?\?\?|^\s*…\s*$/i.test(s);
const examName='Kiểm tra định kỳ cuối học kỳ I năm học 2026–2027';
const issuer='Sở Giáo dục và Đào tạo Hà Nội';
const hubTitle=examName+' – Môn Toán – '+issuer+' – 18/12/2026';
// the Vietnamese titles of the articles in tools/hanoi-news.txt (written by tools/exam-news.js to /vi/news/<slug>/)
const news=fs.existsSync(path.join(__dirname,'..','hanoi-news.txt'))?fs.readFileSync(path.join(__dirname,'..','hanoi-news.txt'),'utf8').trim().split(/\r?\n\r?\n/).map(block=>{
  const [meta,title]=block.split(/\r?\n/); const [g,slug]=meta.split(' '); return {g:+g,slug,title};
}).filter(n=>/^[a-z0-9-]+$/.test(n.slug||'')&&n.title):[];
const files=[5,9,12].map(g=>path.join(__dirname,'papers',g+'.json')).filter(f=>fs.existsSync(f));
module.exports = function publish(out,analytics='',papers=files.map(f=>JSON.parse(fs.readFileSync(f,'utf8')))) {
  const pages = new Map();
  for (const p of papers) {
    const {grade:g,code,questions:q,links,updated} = p;
    check([5,9,12].includes(g) && typeof code==='string' && (/^[a-z0-9-]+$/i.test(code) || (g!==12 && code==='')), 'Kiểm tra lớp và mã đề');
    const dir = g+'/' + (code ? code.toLowerCase()+'/' : '');
    check(!pages.has(dir),'Trùng mã');
    const end=Date.parse('2026-12-18T'+(g===5?'14:45':'15:35')+':00+07:00');
    check(Date.parse(updated)>=end && Date.parse(updated)<=Date.now() && updated.endsWith('+07:00'),'Kiểm tra giờ Việt Nam');
    check(p.sourceChecked===true && links.length && links.every(l=>new URL(l).protocol==='https:'),'Chưa xác minh nguồn');
    check(Number.isInteger(p.count) && p.count>0 && q.length===p.count && new Set(q.map(r=>r.label)).size===p.count,'Thiếu hoặc trùng câu');
    for (const r of q) check([r.label,r.question,r.answer,r.solution].every(valid) && r.checked===true && r.answer.trim()===r.recheck.trim(),'Cần đối chiếu '+r.label);
    const title=examName+' – Môn Toán lớp '+g+' – '+issuer+' – 18/12/2026'+(code?' · Mã '+code:'');
    const body=['hn9-print','hn12-print'].includes(p.edition) ? require('./paper')(p,out,dir,rich,esc) : p.edition==='hn5-print' ? require('./grade5')(p,out,dir,rich,esc) : '<p>Sở GD&amp;ĐT Hà Nội · '+(g===5?40:90)+' phút</p><p>Lời giải tham khảo do AI soạn và kiểm tra, có thể còn sai sót. Đây không phải đáp án chính thức của Sở. · Cập nhật '+new Date(updated).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})+'</p>'+
      links.map((l,i)=>'<a href="'+esc(l)+'">Xem đề gốc tại nguồn '+(i+1)+'</a>').join(' · ')+
      '<h2>Tra nhanh đáp án</h2><nav>'+q.map((r,i)=>'<a href="#c'+i+'">'+esc(r.label)+' · '+rich(r.answer)+'</a>').join('')+'</nav>'+
      '<h2>Tóm tắt đề và lời giải</h2>'+q.map((r,i)=>'<section id="c'+i+'"><h3>'+esc(r.label)+'</h3><p>'+rich(r.question)+'</p><strong>'+rich(r.answer)+'</strong><p>'+rich(r.solution)+'</p></section>').join('')+
      '<a href="/vi/lien-he/">Báo lỗi kèm lớp, mã đề và số câu</a>';
    const short='Đề kiểm tra học kì 1 Toán lớp '+g+' Hà Nội 2026'+(code?' mã '+code:'')+' có đáp án';
    const desc='Tải PDF đề Toán lớp '+g+' của Sở GDĐT Hà Nội ngày 18/12/2026'+(code?', mã đề '+code:'')+'. '+({
      5:'Tra đáp án 8 câu trắc nghiệm và lời giải 4 bài tự luận về số thập phân, hình thang và tính nhanh.',
      9:'Xem lời giải 5 bài tự luận, từ rút gọn căn thức đến chứng minh ON ⟂ BK bằng hình vẽ.',
      12:'Tra đáp án 22 câu và xem cách tính lợi nhuận, tọa độ máy bay và thể tích chóp cụt.'
    })[g];
    // Links from the paper to the question-by-question articles about it (22/12/2026: the articles linked to the paper, not back).
    const reads=news.filter(n=>n.g===g||n.g===0);
    const more=reads.length?'<h2>Bài phân tích từng câu</h2><ul>'+reads.map(n=>'<li><a href="/vi/news/'+n.slug+'/">'+esc(n.title)+'</a></li>').join('')+'</ul>':'';
    pages.set(dir,{title,body:body+more,short,desc,g,code,updated});
  }
  if (!pages.size) return;
  const nav='<nav>'+[...pages].map(([dir,p])=>'<a href="'+root+dir+'">'+p.short+'</a>').join('')+'</nav>';
  pages.set('',{title:hubTitle,short:'Đề Toán học kì 1 Hà Nội 2026 lớp 5, 9, 12 và đáp án',body:'<p>Chọn lớp để tải đề PDF, tra đáp án và xem lời giải tham khảo từng câu. Lớp 5 làm bài trong 40 phút, lớp 9 và lớp 12 trong 90 phút.</p>'+nav});
  for (const [dir,{title,body,short,desc,g,code,updated}] of pages) {
    const description=desc||'Tải đề Toán lớp 5, 9, 12 Hà Nội ngày 18/12/2026 và lời giải chi tiết từng câu. Có bản PDF để in, xem đáp án trực tiếp trên điện thoại.';
    const url='https://lemonmath.com'+root+dir;
    const data={'@context':'https://schema.org','@type':dir?'LearningResource':'CollectionPage',name:title,url,description,inLanguage:'vi-VN',...(g?{educationalLevel:'Lớp '+g,learningResourceType:'Đề kiểm tra có lời giải',about:'Toán học',datePublished:'2026-12-18',dateModified:String(updated).slice(0,10)}:{})};
    const seo='<meta name="description" content="'+esc(description)+'"><meta property="og:title" content="'+esc(short||title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+url+'"><script type="application/ld+json">'+JSON.stringify(data)+'</script>';

    const dest=path.join(out,root,dir);
    fs.mkdirSync(dest,{recursive:true});
    fs.writeFileSync(path.join(dest,'index.html'),'<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+seo+'<title>'+(short||'Đề và đáp án Toán lớp 5, 9, 12 Hà Nội 18/12/2026')+' | Lemonmath</title><link rel="canonical" href="https://lemonmath.com'+root+dir+'"><style>body{max-width:46rem;margin:auto;padding:1rem;color:#18352f;font:1.1rem/1.6 system-ui;overflow-wrap:anywhere}h1{font-size:1.65rem;line-height:1.3}a,strong{color:#086353}nav{display:flex;flex-wrap:wrap;gap:.5rem}nav a{background:#eef7ed;padding:.65rem;border-radius:.5rem;max-width:100%;overflow:auto}section{border-top:1px solid #bfd8cd;margin-top:1rem}p,strong{display:block;white-space:pre-line;overflow:auto;padding:.2rem 0}math{font-size:1.15em}.topics{font-size:.94rem;margin:1rem 0}.topics a{padding:.4rem .6rem}main [id]:target{scroll-margin-top:1rem;outline:2px solid #32836a;outline-offset:4px}@media print{.topics{display:none}}@media print{nav a{padding:.15rem}section{break-inside:avoid}}</style>'+analytics+'<body><a href="/vi/">Lemonmath</a> · <a href="'+(dir?root:'/vi/on-hk1/')+'">'+(dir?'Chọn lớp và mã đề':'Ôn học kì I')+'</a><main><h1>'+title+'</h1>'+body+'</main></body></html>');
  }
};

module.exports.available = files.length > 0;
module.exports.link = files.length ? '<a href="/vi/on-hk1/ha-noi-2026/">Đề và lời giải · '+hubTitle+'</a><br>'+files.map(f=>{
  const {grade,code}=JSON.parse(fs.readFileSync(f,'utf8'));
  return '<a href="'+root+grade+'/'+(code?code+'/':'')+'">Toán lớp '+grade+(code?' – Mã đề '+code:'')+'</a>';
}).join(' · ') : '';
// the home page's short line (20/12/2026): "Đề và lời giải Toán Hà Nội 18/12/2026: Lớp 5 · Lớp 9 · Lớp 12"
module.exports.shortLink = files.length ? '<a href="'+root+'">Đề và lời giải Toán Hà Nội 18/12/2026</a>: '+files.map(f=>{
  const {grade,code}=JSON.parse(fs.readFileSync(f,'utf8'));
  return '<a href="'+root+grade+'/'+(code?code+'/':'')+'">Lớp '+grade+'</a>';
}).join(' · ') : '';
module.exports.gradeLink = grade => files.map(f=>{
  const {grade:g,code}=JSON.parse(fs.readFileSync(f,'utf8'));
  if (grade!==g) return '';
  return '<p><a href="'+root+g+'/'+(code?code+'/':'')+'">Đề Toán lớp '+g+' cuối học kì 1 Hà Nội 18/12/2026'+(code?' · Mã đề '+code:'')+' · Đáp án và lời giải</a></p>';
}).join('');
module.exports.sitemap = out=>{
  if(!files.length)return [];
  const prefix=root.slice(1);
  const entries=[{lang:'vi',dir:prefix.slice(0,-1),altDir:null,lastmod:'2026-12-19'}];
  for(const f of files){
    const {grade,code,updated}=JSON.parse(fs.readFileSync(f,'utf8'));
    const dir=prefix+grade+(code?'/'+code:'');
    const lastmod=updated.slice(0,10);
    entries.push({lang:'vi',dir,altDir:null,lastmod:lastmod>'2026-12-19'?lastmod:'2026-12-19'});
    for(const file of fs.readdirSync(path.join(out,dir)).filter(x=>x.endsWith('.pdf'))){
      entries.push({lang:'vi',dir:dir+'/'+file,altDir:null,lastmod,isFile:true});
    }
  }
  return entries;
};
