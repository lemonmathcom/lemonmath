'use strict';
const {docs,old,bank}=require('../data/on-thi-2027.json');
const {render,esc}=require('./render');
const marked=require('marked').marked, katex=require('katex');
const figures=require('../data/hinh-2027.json');
const root='vi/on-thi/2027';
const keys=Object.keys(docs).sort((a,b)=>a.localeCompare(b,'vi',{numeric:true}));
const title=k=>docs[k].split('\n')[0].replace(/^#\s*/,'').trim();
const md=s=>render(s,{marked,katex,lang:'vi',warn:m=>console.warn(m)}).html;
const link=(k,t)=>'<a href="/'+root+'/'+(k?k+'/':'')+'">'+t+'</a>';
const list=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const fold=(t,s)=>'<details><summary><strong>'+esc(t)+'</strong></summary>'+s+'</details>';
module.exports=function({put,shell,examsDir}){
 function page(k,t,lead,body){
  const dir=root+(k?'/'+k:'');
  const crumb='<nav class="crumbs"><a href="/vi/on-thi/">Ôn thi</a>'+(k?' › '+link('','Ôn thi 2027'):'')+'</nav>';
  put('vi',dir,null,shell({lang:'vi',dir,altDir:examsDir('en'),noHreflang:true,math:true,
   title:t+' | LemonMath',description:lead,body:crumb+'<article class="prose"><h1>'+esc(t)+'</h1><p class="lead">'+esc(lead)+'</p>'+body+'<hr>'+crumb+'</article>'}),'2026-12-26');
 }
 const books=Object.entries(bank).sort((a,b)=>a[1][0].lop-b[1][0].lop);
 const extra=link('tinh-don-dieu','Toán 12 · Tính đơn điệu của hàm số (147 câu)');
 const mono=require('fs').readFileSync(require.resolve('../data/nbv12-cd01.md'),'utf8');
 const parts=mono.split(/^(?=## PHẦN |\*\*Câu \d+\*\*)/m);
 const questions=parts.slice(1).map(s=>{
  const i=s.indexOf('**Đáp án');
  const code=s.match(/nbv12-cd01-C0*(\d+),/);
  const picture=code?figures['nbv:'+code[1]]||'':'';
  return i<0?md(s):md(s.slice(0,i))+picture+fold('Đáp án và lời giải',md(s.slice(i)));
 });
 page('tinh-don-dieu','Tính đơn điệu của hàm số · Toán 12','147 câu tương tự do LemonMath biên soạn theo tài liệu nhóm NBV, gồm 82 câu trắc nghiệm, 22 câu đúng sai và 43 câu trả lời ngắn.',questions.join(''));
 const bookLinks=[];
 for(const [id,qs] of books){
  const q=qs[0], name=q.sach+' Toán '+q.lop+' · '+q.bo_sach;
  const parts=[];
  for(const vol of new Set(qs.map(x=>x.tap))){
   const rows=qs.filter(x=>x.tap===vol), k=id+'-tap-'+vol, chapters=new Map();
   parts.push(link(k,'Tập '+vol+' ('+rows.length+' câu)'));
   rows.forEach((x,i)=>{
    if(!chapters.has(x.chuong)) chapters.set(x.chuong,new Map());
    const lessons=chapters.get(x.chuong);
    if(!lessons.has(x.bai_hoc)) lessons.set(x.bai_hoc,[]);
    const img=figures[id+':'+qs.indexOf(x)]||'';
    if(x.mo_ta_hinh&&!img)throw Error(id+' thiếu hình');
    const after=/(?:^|\n)(?:[a-z]\) )?Vẽ biểu đồ|Em hãy vẽ tất cả|Trước khi vẽ/i.test(x.de)||x.mo_ta_hinh?.includes('hình đáp án')||/^(Em hãy vẽ|Vẽ |Hãy vẽ)/i.test(x.de);
    const caption=x.mo_ta_hinh?fold('Đọc mô tả hình',md(x.mo_ta_hinh)):'';
    lessons.get(x.bai_hoc).push('<h4>Câu '+(i+1)+' · '+esc(x.muc_do)+'</h4>'+md([x.de,...(x.lua_chon||[])].filter(Boolean).join('\n\n'))+(after?'':img+caption)+fold('Đáp án và lời giải',(after?img+caption:'')+md('**Đáp án**\n\n'+x.dap_an+'\n\n'+x.loi_giai)));
   });
   page(k,name+' · Tập '+vol,rows.length+' câu tương tự do LemonMath biên soạn. Chọn bài học để luyện, rồi mở lời giải để kiểm tra.',link('theo-sach','Chọn sách khác')+[...chapters].map(([c,lessons])=>'<h2>'+esc(c)+'</h2>'+[...lessons].map(([l,a])=>fold(l+' ('+a.length+' câu)',a.join(''))).join('')).join(''));
  }
  bookLinks.push('<strong>'+esc(name)+'</strong><p>'+parts.join(' · ')+'</p>');
 }
 page('theo-sach','Câu hỏi theo sách','2.924 câu tương tự có lời giải, sắp theo lớp, bộ sách, tập và bài học.',list(bookLinks)+'<h2>Luyện thêm theo chuyên đề</h2>'+extra);
 const originals=require('../data/de-vao-10-2027.json');
 const sources=[];
 for(const [slug,paper] of Object.entries(originals)){
  const record=old.find(([_,u])=>u.includes(paper.urls[0])||u.includes(paper.urls[1]));
  if(!record)throw Error(slug);
  const label=record[0], id='de-cu/'+slug;
  const photos=paper.pages.map(([file,w,h],j)=>{
   const src='/assets/de-vao-10-2027/'+file;
   return '<figure style="margin:1.5em 0"><a href="'+src+'"><img loading="lazy" width="'+w+'" height="'+h+'" style="width:100%;height:auto" src="'+src+'" alt="'+esc(label)+' · Trang '+(j+1)+'"></a><figcaption>Trang '+(j+1)+' · <a href="'+src+'">Mở ảnh gốc</a></figcaption></figure>';
  }).join('');
  const refs=paper.urls.map(u=>'<a href="'+esc(u)+'">'+esc(new URL(u).hostname)+'</a>').join(' · ');
  const more=paper.tail?'<h2>Câu 35–40 · Bản dàn lại</h2>'+md(paper.tail).replace(/\[Hình: viên gạch[^\]]+\]/,'<svg viewBox="0 0 360 185" width="360" style="max-width:100%;height:auto" role="img" aria-label="Viên gạch bốn lỗ"><g stroke="#163956" stroke-width="2"><path fill="#ffe5bf" d="M35 65L195 15H310L150 65Z"/><path fill="#d99261" d="M150 65L310 15V125L150 175Z"/><path fill="#f7bd8e" d="M35 65H150V175H35Z"/><g fill="#643827"><circle cx="65" cy="94" r="16"/><circle cx="120" cy="94" r="16"/><circle cx="65" cy="146" r="16"/><circle cx="120" cy="146" r="16"/></g></g></svg>').replace(/\[Hình: tam giác[^\]]+\]/,'<svg viewBox="0 0 340 245" width="340" style="max-width:100%;height:auto" role="img" aria-label="Tam giác ABC"><path d="M35 208L192.65 13L305 208Z" fill="#d5f2ee" stroke="#183858" stroke-width="2"/><g font-size="15" fill="#183858"><text x="21" y="220">A</text><text x="307" y="220">B</text><text x="201" y="15">C</text><text x="69" y="195">51°</text><text x="252" y="195">60°</text><text x="150" y="231">130 m</text></g></svg>'):'';
  page(id,label,'Chạm vào từng trang để phóng to. Dấu khoanh hoặc ghi chú viết tay trên bản chụp không phải đáp án chính thức.',
   link('de-cu','Chọn đề khác')+'<p>Nguồn đề · '+refs+'</p>'+(paper.note?'<p>'+esc(paper.note)+'</p>':'')+photos+more);
  sources.push(link(id,esc(label)));
 }
 page('de-cu','Đề Toán vào lớp 10 năm 2025 và 2026','57 đề tuyển sinh vào lớp 10. Chọn địa phương và năm học để xem đề kèm hình.',list(sources));
 const provinces=keys.filter(k=>k.endsWith('-de-luyen-01')).map(k=>k.split('-de-luyen')[0]);
 const region=p=>title(p+'-de-luyen-01').split('GD&ĐT ')[1].split(' – ')[0];
 const table=provinces.sort((a,b)=>region(a).localeCompare(region(b),'vi')).map(p=>'<tr><th scope="row">'+esc(region(p))+(docs[p]?'<br>'+link(p,'Cấu trúc'):'')+'</th>'+[1,2,3].map(i=>'<td>'+link(p+'-de-luyen-0'+i,'Đề 0'+i)+'</td>').join('')+'</tr>').join('');
 const note='Đề luyện do LemonMath biên soạn. Cấu trúc và điểm từng ý chỉ để tham khảo. Hình vẽ minh họa có thể không theo đúng tỉ lệ.';
 const track=(prefix,label)=>'<h2>'+label+'</h2>'+list(keys.filter(k=>k.startsWith(prefix+'-')&&!k.includes('-de-moc')).map(k=>link(k,md(title(k)).replace(/<\/?p>/g,''))))+list([7,8,9,10].map(n=>'Mốc '+n+' điểm · '+[1,2].map(i=>link(prefix+'-de-moc-'+n+'-so-'+i,'Đề '+i)).join(' · ')));
 page('','Ôn thi Toán 2027','Chọn chuyên đề theo mục tiêu điểm hoặc luyện đề theo tỉnh, thành phố.',
 '<p class="hero-actions"><a class="btn" href="#vao10">Vào lớp 10</a> <a class="btn" href="#thpt">Tốt nghiệp THPT</a> <a class="btn" href="#so">34 Sở</a></p>'+link('theo-sach','2.924 câu hỏi theo sách có lời giải')+
 '<section id="vao10">'+track('v10','Vào lớp 10 theo mốc điểm')+'</section><section id="thpt">'+track('thpt','Tốt nghiệp THPT theo mốc điểm')+extra+'</section><section id="so"><h2>Đề luyện vào lớp 10 theo 34 Sở</h2><p>'+note+'</p><p>'+link('lich-on','Lịch ôn')+' · '+link('de-cu','Đề 2025 và 2026')+' · '+link('de-2024-nguon','Nguồn đề 2024')+'</p><table><thead><tr><th>Địa phương</th><th>Tháng 2</th><th>Tháng 4</th><th>Tháng 5</th></tr></thead><tbody>'+table+'</tbody></table></section>');
 for(const k of keys){
  let s=docs[k].replace(/^#[^\n]*\n/,'');
  const diagrams=figures[k]||[];
  diagrams.forEach(([source],index)=>{
   if(!s.includes(source))throw Error(k+' hình '+index);
   s=s.replace(source,()=> 'LMFIG'+index+'END');
  });
  let lead=k.startsWith('thpt-')?'Tài liệu tham khảo theo cấu trúc đề 2025–2026.':k.includes('de-luyen')?note:k.startsWith('v10-')?'Ôn thi vào lớp 10 theo mục tiêu 7, 8, 9 hoặc 10 điểm.':'Tài liệu tham khảo cho kỳ tuyển sinh vào lớp 10.';
  const split=s.search(/^## (Đáp án|Hướng dẫn chấm|Lời giải)/mi);
  let body=split<0?md(s):md(s.slice(0,split))+fold('Xem đáp án và lời giải',md(s.slice(split)));
  diagrams.forEach(([source,svg],index)=>{
   const token='LMFIG'+index+'END';
   if(!body.includes(token))throw Error(k+' hình '+index);
   const alt=source.replace(/^\[|\]$/g,'').replace(/[*$]/g,'');
   body=body.replace(token,()=>'<span class="lm-diagram" role="img" aria-label="'+esc(alt)+'">'+svg+'</span>');
  });
  page(k,title(k).replace('$y=ax^2\\ (a\\neq 0)$','y = ax² (a ≠ 0)'),lead,body);
 }
};

