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
    const body=p.edition==='hn5-print' ? require('./grade5')(p,out,dir,rich,esc) : '<p>Sở GD&amp;ĐT Hà Nội · '+(g===5?40:90)+' phút</p><p>Lời giải tham khảo do AI soạn và kiểm tra, có thể còn sai sót. Đây không phải đáp án chính thức của Sở. · Cập nhật '+new Date(updated).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})+'</p>'+
      links.map((l,i)=>'<a href="'+esc(l)+'">Xem đề gốc tại nguồn '+(i+1)+'</a>').join(' · ')+
      '<h2>Tra nhanh đáp án</h2><nav>'+q.map((r,i)=>'<a href="#c'+i+'">'+esc(r.label)+' · '+rich(r.answer)+'</a>').join('')+'</nav>'+
      '<h2>Tóm tắt đề và lời giải</h2>'+q.map((r,i)=>'<section id="c'+i+'"><h3>'+esc(r.label)+'</h3><p>'+rich(r.question)+'</p><strong>'+rich(r.answer)+'</strong><p>'+rich(r.solution)+'</p></section>').join('')+
      '<a href="/vi/lien-he/">Báo lỗi kèm lớp, mã đề và số câu</a>';
    pages.set(dir,{title,body});
  }
  if (!pages.size) return;
  const nav='<nav>'+[...pages].map(([dir,p])=>'<a href="'+root+dir+'">'+p.title+'</a>').join('')+'</nav>';
  pages.set('',{title:hubTitle,body:'<p>Chọn đúng lớp và mã đề để đối chiếu lời giải tham khảo.</p>'+nav});
  for (const [dir,{title,body}] of pages) {
    const dest=path.join(out,root,dir);
    fs.mkdirSync(dest,{recursive:true});
    fs.writeFileSync(path.join(dest,'index.html'),'<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+' | Lemonmath</title><link rel="canonical" href="https://lemonmath.com'+root+dir+'"><style>body{max-width:46rem;margin:auto;padding:1rem;color:#18352f;font:1.1rem/1.6 system-ui;overflow-wrap:anywhere}h1{font-size:1.65rem;line-height:1.3}a,strong{color:#086353}nav{display:flex;flex-wrap:wrap;gap:.5rem}nav a{background:#eef7ed;padding:.65rem;border-radius:.5rem;max-width:100%;overflow:auto}section{border-top:1px solid #bfd8cd;margin-top:1rem}p,strong{display:block;white-space:pre-line;overflow:auto;padding:.2rem 0}math{font-size:1.15em}@media print{nav a{padding:.15rem}section{break-inside:avoid}}</style>'+analytics+'<body><a href="/vi/">Lemonmath</a> · <a href="'+(dir?root:'/vi/on-hk1/')+'">'+(dir?'Chọn lớp và mã đề':'Ôn học kì I')+'</a><main><h1>'+title+'</h1>'+body+'</main></body></html>');
  }
};

module.exports.available = files.length > 0;
module.exports.link = files.length ? '<a href="/vi/on-hk1/ha-noi-2026/">Đề và lời giải · '+hubTitle+'</a>' : '';
