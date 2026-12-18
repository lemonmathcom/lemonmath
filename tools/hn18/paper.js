'use strict';
const fs=require('node:fs'),path=require('node:path');
const {item,common,base}=require('./grade12'),{nine,proof}=require('./grade9');
module.exports=function(p,out,dir,rich,esc){
  const g=p.grade, is9=g===9, count=is9?5:22;
  if(p.questions.length!==count||(!is9&&(g!==12||p.code!=='1216')))throw Error('Sai đề');
  const dest=path.join(out,'vi/on-hk1/ha-noi-2026',dir);
  fs.mkdirSync(dest,{recursive:true});
  const stem=is9?'Toan-9-Ha-Noi-18-12-2026':base;
  const downloads=['.pdf','-va-loi-giai.pdf'].map((suffix,i)=>{
    const name=stem+suffix,src=path.join(__dirname,'papers',name);
    fs.copyFileSync(src,path.join(dest,name));
    const qr=name.replace('.pdf','.png');
    fs.copyFileSync(path.join(__dirname,'papers',qr),path.join(dest,qr));
    const size=Math.round(fs.statSync(src).size/1024);
    const label=(i?'Đề và lời giải chi tiết':'Đề kiểm tra')+' môn Toán lớp '+g+(is9?'':' · Mã 1216');
    return `<li><div><b>${label}</b><br><small>PDF · ${(is9?[2,4]:[4,7])[i]} trang A4 · ${size} KB</small></div><div><a href="${name}" target="_blank" rel="noopener" aria-label="Xem ${label}">Xem PDF</a><a class="save" href="${name}" download aria-label="Tải ${label}">↓ Tải về</a></div>
    <div class="pdf-qr"><img width="128" height="128" loading="lazy" src="${name.replace('.pdf','.png')}" alt="Mã QR tải ${label}">
    <div><b>Quét mã QR hoặc tải trực tiếp</b><br><a href="${name}">https://lemonmath.com/vi/on-hk1/ha-noi-2026/${dir}${name}</a></div></div></li>`;
  });
  const q=p.questions;
  return `<style>${common}
  .exam12 article{border-top:1px solid #b8cfc7;padding:1.1rem 0;scroll-margin-top:1rem}
  .exam12 h2{font-size:1.17rem;padding:.8em 0}.exam12 .work{white-space:pre-line;line-height:1.85}
  .exam12 .work svg{width:150px}.exam12 .proof{max-width:420px}
  .exam12 .reason{line-height:1.85}.exam12 math{max-width:100%;overflow-x:auto;overflow-y:hidden;vertical-align:middle;padding:.25rem 0}
  .exam12 details{background:#eef7f2;padding:.8em;border-radius:.6em;margin:1em 0 .2em}
  .exam12 summary{cursor:pointer;color:#075b4b;font-weight:650}
  .exam12 footer ul{padding:0;list-style:none}.exam12 footer li{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.6rem;padding:1rem 0;border-top:1px solid #bfd8cd}
  .exam12 footer li a{display:inline-block;padding:.65rem .8rem}.exam12 .save{background:#086353;color:white;text-decoration:none;border-radius:.5rem}
  @media(max-width:580px){.exam12 .opt{grid-template-columns:1fr 1fr}.exam12 .reason{font-size:1rem}}
  @media print{.exam12 footer,.exam12 nav{display:none}}
  footer .pdf-qr{width:100%;display:flex;gap:.6rem;align-items:center;font-size:.94rem}footer .pdf-qr div{min-width:0;overflow-wrap:anywhere}footer .pdf-qr img{width:clamp(100px,27vw,128px);height:auto}body footer li .pdf-qr a{padding:.3em 0;font-weight:400;overflow-wrap:anywhere}.reason{white-space:pre-line}
  </style><div class="exam12">
  <p>Thời gian làm bài 90 phút · ${is9?'5 bài tự luận':'22 câu · Mã đề 1216'}</p>
  <nav><a class="save" href="${stem}.pdf" download>Tải đề PDF</a><a href="${stem}-va-loi-giai.pdf" download>Tải đề và lời giải</a></nav>
  <p>Đề được dàn lại từ bản chụp. Lời giải tham khảo của Lemonmath có sử dụng AI. Đây chưa phải đáp án chính thức của Sở.</p>
  ${require('./topics')(p.grade)}
  <details><summary>Tra nhanh đáp án</summary><nav>${q.map((r,i)=>`<a href="#c${i+1}">${r.label} · ${esc(r.answer)}</a>`).join('')}</nav></details>
  ${q.map((r,i)=>(is9?nine(r,rich).replace('<article>',`<article id="c${i+1}">`):item(r,i+1,rich))+
    `<details><summary>Xem đáp án và hướng dẫn giải</summary><strong>${esc(r.answer)}</strong>${is9&&i===3?proof:''}<div class="reason">${rich(r.solution)}</div></details></article>`).join('')}
  <footer id="tai-tai-lieu"><h2>Tải tài liệu</h2><ul>${downloads.join('')}</ul>
  <p>Cập nhật ${new Date(p.updated).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})} · <a href="/vi/lien-he/">Báo lỗi theo số câu</a></p></footer></div>`;
};
