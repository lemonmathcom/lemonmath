'use strict';
const fs = require('fs'), path = require('path');
const {unzipSync} = require('fflate');
function downloads(midterm) {
const second = midterm === 2;
const final2 = midterm === 'final2';
const base = final2 ? 'vi/cuoi-hk2/tai-ve' : second ? 'vi/giua-hk2/tai-ve' : midterm ? 'vi/giua-hk1/tai-ve' : 'vi/on-hk1/tai-ve';
const title = final2 ? 'Đề cuối học kì II môn Toán' : second ? 'Đề giữa học kì II môn Toán' : midterm ? 'Đề giữa học kì I môn Toán' : 'Đề cuối học kì I môn Toán';
const root = path.join(__dirname,final2 ? 'final2-files' : second ? 'midterm2-files' : midterm ? 'midterm-files' : 'hki-files');
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const packs = fs.readdirSync(root).filter(id => fs.existsSync(path.join(root,id,'info.json'))).map(id => ({id,...JSON.parse(fs.readFileSync(path.join(root,id,'info.json'),'utf8'))}));
const anchor = new Map();
for (const p of packs) p.items.forEach((it,i)=>anchor.set(it.key,p.id+'-'+(i+1)));
if(second) anchor.set('c64o2u','kn-8');
if(final2) {
  anchor.set('wijtsn','vd-10');
  anchor.set('ijxynl','vd-11');
}
const link = code => anchor.has(code) ? '<a href="/'+base+'/#'+anchor.get(code)+'">Tải đề và hướng dẫn chấm · Word, PDF</a>' : '';
const build = (out,analytics) => {
  const output = path.join(out,base);
  const pages = new Map(midterm ? [] : [['/vi/on-hk1/','']]);
  const write = (name,data) => {
    const file=path.join(output,name);
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,data);
  };
  function pack(p) {
    const files=new Set(), id=p.id;
    for(const type of ['de','giai']) for(const ext of ['docx','pdf']) {
      const name=type+'-'+ext+'.zip', data=fs.readFileSync(path.join(root,id,name));
      write(id+'/'+name,data);
      for (const [n,bytes] of Object.entries(unzipSync(data))) {
        if(!/^[a-z0-9-]+\.(docx|pdf)$/.test(n)) throw Error(n);
        write(id+'/'+n,bytes); files.add(n);
      }
    }
    const links=(kind,num)=>['docx','pdf'].map(ext=>{
      const name=num==='zip'?kind+'-'+ext+'.zip':id+'-'+kind+'-'+num+'.'+ext;
      if(num!=='zip'&&!files.has(name)) throw Error(name);
      return '<a download href="'+id+'/'+name+'">'+(ext==='pdf'?'PDF':'Word')+'</a>';
    }).join(' ');
    const row=(key,name,num)=>'<div class="row" id="'+key+'"><b>'+esc(name)+'</b><span><small>Đề </small>'+links('de',num)+'</span><span><small>Lời giải </small>'+links('giai',num)+'</span></div>';
    const rows=p.items.map((it,i)=>{
      const key=id+'-'+(i+1);
      if(it.url.startsWith('/vi/')) pages.set(it.url,pages.has(it.url)?id:key);
      return row(key,it.title,String(i+1).padStart(2,'0'));
    }).join('');
    return '<article id="'+id+'"><h3>'+esc(p.name)+' · '+p.items.length+' đề</h3><div class="row head"><b>Tài liệu</b><b>Đề học sinh</b><b>Lời giải và thang điểm</b></div>'+
      (p.items.length>1?row(id+'-all','Bản tổng hợp','tong-hop'):'')+row(id+'-zip','Gói ZIP','zip')+rows+'</article>';
  }
  const grades=midterm ? [...new Set(packs.map(p=>+p.grade))].sort((a,b)=>a-b) : Array.from({length:12},(_,i)=>i+1);
  const content=grades.map(g=>'<section id="lop-'+g+'"><h2>Toán lớp '+g+'</h2>'+
    (!midterm && g===10?'<p><a href="/vi/tai-lieu/toan-10-hk1-dong-da-2026-2027-de-1/#tai-de">5 đề Toán 10 Đống Đa kèm hướng dẫn chấm →</a></p>':'')+
    (!midterm && g===5?'<p><a href="/vi/on-hk1/toan-5/">60 đề Toán 5 kèm lời giải và hướng dẫn chấm →</a></p>':'')+
    (second && g===9?'<p><a href="/vi/giua-hk2/toan-9-ha-noi/">15 đề giữa học kì II Toán 9 của các trường ở Hà Nội, có lời giải chi tiết →</a></p>':'')+
    packs.filter(p=>+p.grade===g).map(pack).join('')+'</section>').join('');
  write('index.html',`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${final2 ? 'Tải đề cuối học kì II môn Toán và hướng dẫn chấm' : second ? 'Tải đề giữa học kì II môn Toán và hướng dẫn chấm' : midterm ? 'Tải đề giữa học kì I môn Toán và hướng dẫn chấm' : 'Tải đề cuối học kì I môn Toán lớp 1–12'} | LemonMath</title><link rel="canonical" href="https://lemonmath.com/${base}/">
<style>*{box-sizing:border-box}body{background:#f5f8f6;color:#15332e;font:16px/1.55 system-ui;margin:0}main{max-width:1060px;margin:auto;padding:24px 16px 90px}
h1{font-size:clamp(26px,4vw,40px);line-height:1.2;margin-bottom:12px}h2{margin:36px 0 10px}h3{margin:0;padding:16px;background:#154e43;color:white;font-size:18px}
a{color:#006351;font-weight:650}article{background:white;border-radius:14px;overflow:hidden;border:1px solid #cdded7;margin-bottom:20px}
nav{display:flex;gap:8px;flex-wrap:wrap}nav a,span a{display:inline-block;padding:6px 10px;background:#e3f3ed;text-decoration:none;border-radius:6px}a:hover,a:focus{color:#102520;background:#ffeb92}
.row{display:grid;grid-template-columns:1fr 190px 210px;align-items:center;padding:10px 16px;border-bottom:1px solid #e4ede9;gap:8px}.row b{font-size:15px;font-weight:550}.head{background:#e9efec}small{display:none}:target{scroll-margin-top:16px}.row:target,section:target h2{background:#fff1ac}
@media(max-width:740px){.row{grid-template-columns:1fr 1fr;padding:12px}.row b{grid-column:1/-1}.head{display:none}small{display:block}span a{padding:6px 8px;font-size:14px}}</style></head>
<body><main><a href="/vi/tai-lieu/">← Thư viện LemonMath</a><h1>${title}</h1>
<p><a href="${midterm ? '/vi/on-hk1/tai-ve/' : '/vi/giua-hk1/tai-ve/'}">${midterm ? 'Tải đề cuối học kì I' : 'Tải đề giữa học kì I'} →</a></p>
${second ? '<p><a href="/vi/giua-hk1/tai-ve/">Tải đề giữa học kì I →</a></p><p>Với các tuyển tập từ PDF, trang đầu mỗi đề ghi điểm từng câu. Một số đoạn văn, công thức và hình vẽ trong bản Word được giữ dưới dạng ảnh để bảo toàn bố cục gốc.</p>' : '<p><a href="/vi/giua-hk2/tai-ve/">Tải đề giữa học kì II →</a></p>'}
${final2 ? '<p><a href="/vi/ngan-hang-cau-hoi/cuoi-hk2/">Chọn câu hỏi từ các đề và in phiếu →</a></p><p>Trong các tuyển tập, xem trang đầu mỗi đề để biết điểm từng câu. Với tài liệu chuyển từ PDF, một số đoạn văn, biểu thức và hình vẽ trong Word được giữ ở dạng ảnh. Ưu tiên dùng thang điểm hiệu chỉnh của LemonMath khi bản gốc ghi khác.</p>' : '<p><a href="/vi/cuoi-hk2/tai-ve/">Tải đề cuối học kì II →</a></p>'}
<p>Chọn lớp để tải đề học sinh hoặc lời giải dành cho giáo viên. Mỗi đề có thang điểm 10. Bản Word có thể chỉnh sửa, bản PDF dùng để in khổ A4.</p>
<p>Hướng dẫn chấm do LemonMath biên soạn để tham khảo. Một số hình và biểu thức toán trong Word được giữ dưới dạng ảnh theo bản gốc.</p>
<nav>${grades.map(g=>'<a href="#lop-'+g+'">Lớp '+g+'</a>').join('')}</nav>${content}</main>${analytics}</body></html>`);
  for(const [url,key] of pages){
    const file=path.join(out,url.slice(1),'index.html');
    if(!fs.existsSync(file)) continue;
    const html=fs.readFileSync(file,'utf8');
    const cta='<p style="margin:1em auto;padding:12px 16px;border-radius:10px;background:#e3f3ed"><a style="color:#095849;font-weight:bold" href="/'+base+'/'+(key?'#'+key:'')+'">Tải đề và hướng dẫn chấm theo thang điểm 10 · Word, PDF và ZIP →</a></p>';
    fs.writeFileSync(file,html.replace(/<\/h1>/i,m=>m+cta));
  }
  return base;
};
return {build,link};
}
const end = downloads(false);
const mid = downloads(true);
const mid2 = downloads(2);
exports.buildSecondMidterm = mid2.build;
const final2 = downloads('final2');
exports.buildFinal2 = final2.build;
exports.link = code => end.link(code) || mid.link(code) || mid2.link(code) || final2.link(code);
exports.build = end.build;
exports.buildMidterm = mid.build;
