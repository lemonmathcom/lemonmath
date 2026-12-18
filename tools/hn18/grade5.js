'use strict';
const fs=require('node:fs'),path=require('node:path');
const base='Toan-5-Ha-Noi-18-12-2026';
const drawings={
  4:['Tam giác ABC, H nằm trên phần kéo dài của CB, AH vuông góc với BC và BK vuông góc với AC.',`<path d="M36 24L36 149M36 24L100 149H316ZM100 149L136 69M36 141h8v8M133 76l7 3 3-7"/><path stroke-dasharray="4 4" d="M36 149H100"/><text x="22" y="20">A</text><text x="92" y="170">B</text><text x="310" y="170">C</text><text x="24" y="170">H</text><text x="142" y="63">K</text>`],
  7:['Vườn hình nửa hình tròn với đường kính 38 m.',`<path d="M50 128a120 120 0 0 1 240 0ZM50 141H290M57 137l-7 4 7 4M283 137l7 4-7 4"/><circle cx="170" cy="128" r="2"/><text x="148" y="164">38 m</text>`],
  9:['Hình thang vuông có hai đáy 9 m, 12 m và chiều cao 14 m. Khu nhà ở là hình chữ nhật, sân vườn là tam giác bên phải.',`<path d="M109 37H208L241 191H109ZM208 37V191M200 191v-8h8M109 29H208M115 26l-6 3 6 3M202 26l6 3-6 3M109 200H241M115 197l-6 3 6 3M235 197l6 3-6 3M100 37V191M97 43l3-6 3 6M97 185l3 6 3-6"/><text x="145" y="20">9 m</text><text x="156" y="219">12 m</text><text x="56" y="119">14 m</text><text x="119" y="119" font-size="14">Khu nhà ở</text><text transform="translate(220 180) rotate(-90)" font-size="12">Khu sân vườn</text>`]
};
function figure(i){
  if(i===10)return '<table><tr><th>Tên</th><th>An</th><th>Bình</th><th>Chi</th><th>Dũng</th></tr><tr><th>Chiều cao</th><td>1,34 m</td><td>1,32 m</td><td>1,29 m</td><td>1,3 m</td></tr></table>';
  if(!drawings[i])return '';
  const [alt,content]=drawings[i];
  return `<svg role="img" aria-label="${alt}" viewBox="0 0 340 ${i===9?230:180}">${content}</svg>`;
}
const columns=`<div class="columns"><pre>   48,34
+  76,25
────────
  124,59</pre><pre>  385,4
−  68,7
───────
  316,7</pre><pre>    576
×    24
───────
   2304
  11520
───────
  13824</pre><pre>159,6 │38
  76  ├────
   0  │4,2</pre></div>`;
module.exports=function(p,out,dir,rich,esc){
  const dest=path.join(out,'vi/on-hk1/ha-noi-2026',dir);
  fs.mkdirSync(dest,{recursive:true});
  const downloads=[];
  for(const suffix of ['.pdf','-va-loi-giai.pdf']){
    fs.copyFileSync(path.join(__dirname,'papers',base+suffix),path.join(dest,base+suffix));
    const name=base+suffix, solved=suffix!=='.pdf';
    const qr=name.replace('.pdf','.png');
    fs.copyFileSync(path.join(__dirname,'papers',qr),path.join(dest,qr));
    const size=Math.round(fs.statSync(path.join(dest,name)).size/1024);
    const label=solved?'Đề và lời giải chi tiết':'Đề kiểm tra';
    downloads.push(`<li><div><b>${label} môn Toán lớp 5</b><br><small>PDF · ${solved?6:4} trang A4 · ${size} KB</small></div><div><a href="${name}" target="_blank" rel="noopener" aria-label="Xem ${label.toLowerCase()}">Xem PDF</a><a class="save" href="${name}" download aria-label="Tải ${label.toLowerCase()} môn Toán lớp 5">↓ Tải về</a></div>
    <div class="pdf-qr"><img width="128" height="128" loading="lazy" src="${name.replace('.pdf','.png')}" alt="Mã QR tải ${label}">
    <div><b>Quét mã QR hoặc tải trực tiếp</b><br><a href="${name}">https://lemonmath.com/vi/on-hk1/ha-noi-2026/${dir}${name}</a></div></div></li>`);
  }
  const q=p.questions;
  if(p.grade!==5 || q.length!==12)throw Error('Thiếu câu ở đề lớp 5');
  return `<style>
  .paper a{font-weight:600}.paper .dl a:first-child{background:#086353;color:white}
  .paper h2{font-size:1.27rem;margin-top:1.6rem}.paper h3{margin:.9rem 0 .2rem}.paper p{margin:.35rem 0 .75rem}
  .paper svg{display:block;max-width:340px;width:100%;margin:1rem auto}
  .paper path{fill:none;stroke:currentColor;stroke-width:1.6}.paper svg text{fill:currentColor}
  .paper table{border-collapse:collapse;width:100%;font-size:clamp(.75rem,3.25vw,1rem);margin:.7rem 0}
  .paper td,.paper th{border:1px solid #86a399;text-align:center;padding:.4em .15em}
  .paper details{padding:.6rem .85rem;background:#f0f7f3;border-radius:.5rem;margin:.6rem 0 1.3rem}
  .paper summary{cursor:pointer;font-weight:bold;color:#075844;min-height:1.8rem}
  .options,.columns{display:grid;grid-template-columns:1fr 1fr;gap:.4rem}.columns pre{font-size:clamp(13px,3.4vw,18px);margin:.6rem 0}
  .paper section:target{border-top:3px solid #087152}.paper section{scroll-margin-top:1rem}
  .paper footer{margin-top:2rem;border-top:2px solid #086353}
  .paper footer ul{padding:0;list-style:none}.paper footer li{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.65rem;padding:1rem 0;border-bottom:1px solid #bfd8cd}
  .paper footer small{color:#47665d}.paper footer li a{display:inline-block;padding:.6rem .8rem}
  .paper footer .save{background:#086353;color:white;text-decoration:none;border-radius:.5rem}
  @media print{.paper footer{display:none}}
  @media print{.paper details>*{display:block}.paper summary,.dl{display:none!important}}
  footer .pdf-qr{width:100%;display:flex;gap:.6rem;align-items:center;font-size:.94rem}footer .pdf-qr div{min-width:0;overflow-wrap:anywhere}footer .pdf-qr img{width:clamp(100px,27vw,128px);height:auto}body footer li .pdf-qr a{padding:.3em 0;font-weight:400;overflow-wrap:anywhere}.reason{white-space:pre-line}
  </style><div class="paper">
  <p>Sở GDĐT Hà Nội · Năm học 2026–2027 · 40 phút</p>
  <nav class="dl"><a href="${base}.pdf" download>Tải đề 4 trang (PDF)</a><a href="${base}-va-loi-giai.pdf" download>Tải đề và lời giải (PDF)</a></nav>
  <p>Đề được dàn lại từ bản chụp. <a href="${esc(p.links[0])}">Đối chiếu trên Tuyensinh247</a>.</p>
  <p>Lời giải tham khảo của Lemonmath có sử dụng AI. Đây chưa phải đáp án chính thức của Sở.</p>
  ${require('./topics')(p.grade)}
  <details><summary>Tra nhanh đáp án của cả hai phần</summary><nav>${q.map((r,i)=>`<a href="#c${i}">${r.label} · ${esc(r.answer)}</a>`).join('')}</nav></details>
  ${q.map((r,i)=>`${i===0?'<h2>I. Trắc nghiệm (4,0 điểm)</h2><p>Khoanh vào chữ cái trước đáp án đúng hoặc thực hiện theo yêu cầu.</p>':i===8?'<h2>II. Tự luận (6,0 điểm)</h2>':''}
  <section id="c${i}"><h3>${r.label}</h3><p>${rich(r.question)}</p>${figure(i)}${r.after?'<p>'+esc(r.after)+'</p>':''}
  ${r.options?'<div class="options">'+r.options.map((v,k)=>'<span>'+('ABCD'[k])+'. '+esc(v)+'</span>').join('')+'</div>':''}
  <details><summary>Xem đáp án và hướng dẫn giải</summary><strong>${esc(r.answer)}</strong>${i===8?columns:''}<p>${rich(r.solution)}</p></details></section>`).join('')}
  <footer id="tai-tai-lieu"><h2>Tải tài liệu</h2>
  <ul>${downloads.join('')}</ul>
  <p>Cập nhật ${new Date(p.updated).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})} · <a href="/vi/lien-he/">Báo lỗi theo số câu</a></p></footer></div>`;
};
