'use strict';
const {docs,old}=require('../data/on-thi-2027.json');
const path=require('path');
const {render,esc}=require('./render');
const marked=require('marked').marked, katex=require('katex');
const figures=require('../data/hinh-2027.json');
const root='vi/on-thi/2027';
const keys=Object.keys(docs).sort((a,b)=>a.localeCompare(b,'vi',{numeric:true}));
const title=k=>docs[k].split('\n')[0].replace(/^#\s*/,'').trim();
const md=s=>render(s,{marked,katex,lang:'vi',warn:m=>console.warn(m)}).html;
// mỗi dòng trong các câu tương tự là một bước riêng: giữ nguyên xuống dòng
const lines=s=>render(s,{marked,katex,lang:'vi',breaks:true,warn:m=>console.warn(m)}).html;
const levels={NB:'nhận biết',TH:'thông hiểu',VD:'vận dụng',VDC:'vận dụng cao'};
const topics=[['01','tinh-don-dieu','Tính đơn điệu của hàm số'],['02','cuc-tri','Cực trị của hàm số'],
 ['03','gia-tri-lon-nhat-nho-nhat','Giá trị lớn nhất và giá trị nhỏ nhất của hàm số'],
 ['04','tiem-can','Đường tiệm cận của đồ thị hàm số'],['05','ham-bac-ba','Khảo sát và vẽ đồ thị hàm số bậc ba'],
 ['06','ham-phan-thuc','Khảo sát và vẽ đồ thị hàm số phân thức hữu tỉ'],
 ['07','toan-thuc-te-dao-ham','Ứng dụng đạo hàm để giải bài toán thực tế'],
 ['08','vecto-khong-gian','Vectơ trong không gian'],['09','toa-do-vecto','Biểu thức tọa độ của các phép toán vectơ trong không gian'],
 ['10','khoang-bien-thien-tu-phan-vi','Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm']].map(([file,key,name])=>{
 const text=require('fs').readFileSync(path.join(__dirname,'../data/nbv12-cd'+file+'.md'),'utf8');
 const parts=['C','D','E'].map(c=>text.split('(nbv12-').slice(1).filter(s=>s[5]===c).length);
 return {file,key,name,text,parts,count:parts[0]+parts[1]+parts[2]};
});
const hasAnswers=k=>topics.some(t=>t.key===k)||/^## (?:\d+\. )?(?:Đáp án|Hướng dẫn chấm|Lời giải)|^\*{1,2}(?:Lời giải|Đáp án)[.*:]/mi.test(docs[k]||'');
const link=(k,t)=>'<a href="/'+root+'/'+(k?k+'/':'')+'">'+t+(hasAnswers(k)?' + đáp án':'')+'</a>';
// Tên tệp nhắc trong bài (`v10-08-duong-tron.md`, `v10-02-...`) thành liên kết tới trang đó, chữ hiện là tên ngắn của trang.
const short=k=>{
 const t=title(k), more=k.endsWith('-bo-sung')?' (bổ sung)':'';
 const m=t.match(/^Chuyên đề \d+/)||t.match(/Mốc \d+ · Đề số \d+/);
 if(m)return m[0]+more;
 return k.includes('-ban-do-')?'Bản đồ chuyên đề':k.includes('-so-tay-')?'Sổ tay công thức':k.includes('-ky-nang-')?'Kĩ năng làm bài':
  k.endsWith('-kiem-tra-dau-vao')?'Đề kiểm tra đầu vào':k.endsWith('-dang-ba-phan')?'Đề dạng ba phần kết hợp tự luận':k.endsWith('-trac-nghiem-tu-luan')?'Đề dạng trắc nghiệm kết hợp tự luận':t;
};
const linkFiles=html=>html.replace(/<code>((?:v10|thpt)-[a-z0-9-]+)(\.md|\.\.\.|…)<\/code>/g,(m,name,end)=>{
 const k=end==='.md'?name:keys.find(x=>x.startsWith(name)&&!x.endsWith('-bo-sung'));
 return docs[k]?'<a href="/'+root+'/'+k+'/">'+short(k)+'</a>':m;
});
const list=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const fold=(t,s)=>'<details><summary><strong>'+esc(t)+'</strong></summary>'+s+'</details>';
module.exports=function({put,shell,examsDir}){
 function page(k,t,lead,body){
  const dir=root+(k?'/'+k:'');
  const crumb='<nav class="crumbs"><a href="/vi/on-thi/">Ôn thi</a>'+(k?' › '+link('','Ôn thi 2027'):'')+'</nav>';
  put('vi',dir,null,shell({lang:'vi',dir,altDir:examsDir('en'),noHreflang:true,math:true,
   title:t+' | LemonMath',description:lead,body:crumb+'<article class="prose steps-prose"><h1>'+esc(t)+'</h1><p class="lead">'+esc(lead)+'</p>'+body+'<hr>'+crumb+'</article>'}),'2026-12-26');
 }
 // Ngân hàng câu tương tự Toán 12: mỗi bài một tệp data/nbv12-cdNN.md, thêm bài mới là thêm một dòng ở `topics` đầu tệp.
 const extra='<h3>Câu hỏi Toán 12 theo bài</h3>'+list(topics.map(t=>link(t.key,'Toán 12 · '+t.name+' ('+t.count+' câu)')));
 for(const t of topics){
  const questions=t.text.split(/^(?=## PHẦN |\*\*Câu \d+\*\*)/m).slice(1).map(s=>{
   const code=(s.match(/nbv12-cd\d\d-[CDE]\d{3}/)||[''])[0];
   const picture=figures['nbv:'+(t.file==='01'?code.replace(/^nbv12-cd01-C0*/,''):code)]||'';
   s=s.replace(/^(\*\*Câu \d+\*\*) \(nbv12-cd\d\d-[CDE]\d{3}, mức độ (NB|TH|VDC|VD)\)/,(m,n,v)=>n+' ('+levels[v]+')')
    // dòng viết ngay dưới danh sách là câu kết của cả lời giải, không thuộc ý cuối
    .replace(/^([ \t]*(?:[-+]|\d+\.) .*)\n(?=[^\s\-+|])(?!\d+\. )/gm,'$1\n\n');
   const i=s.indexOf('**Đáp án'), body=i<0?md(s):lines(s.slice(0,i))+picture+fold('Đáp án và lời giải',lines(s.slice(i)));
   return code?'<div id="'+code.slice(6)+'">'+body+'</div>':body;
  });
  page(t.key,t.name+' · Toán 12',t.count+' câu tương tự do LemonMath biên soạn theo tài liệu nhóm NBV, gồm '+t.parts[0]+' câu trắc nghiệm, '+t.parts[1]+' câu đúng sai và '+t.parts[2]+' câu trả lời ngắn.',questions.join(''));
 }
 // Keep old bookmarks working without listing a second bank in navigation or the sitemap.
 function redirect(key,url){
  const dest=esc(url);
  put('vi',root+'/'+key,null,'<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url='+dest+'"><title>Ngân hàng câu hỏi</title><a href="'+dest+'">Ngân hàng câu hỏi</a></html>','',true);
 }
 redirect('theo-sach','/vi/ngan-hang-cau-hoi/?sach=all');
 for(const book of require('./book-questions').volumes) redirect(book.id,book.url);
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
  page(id,label,'Chạm vào từng trang để phóng to. Dấu khoanh hoặc ghi chú viết tay trên bản chụp không phải đáp án chính thức.',
   link('de-cu','Chọn đề khác')+(paper.note?'<p>'+esc(paper.note)+'</p>':'')+photos);
  sources.push(link(id,esc(label)));
 }
 page('de-cu','Đề Toán vào lớp 10 năm 2025 và 2026','57 đề tuyển sinh vào lớp 10, gồm 146 trang ảnh. Chọn địa phương và năm học để xem đề kèm hình.',list(sources));
 const provinces=keys.filter(k=>k.endsWith('-de-luyen-01')).map(k=>k.split('-de-luyen')[0]);
 const region=p=>title(p+'-de-luyen-01').split('GD&ĐT ')[1].split(' – ')[0];
 const table=provinces.sort((a,b)=>region(a).localeCompare(region(b),'vi')).map(p=>'<tr><th scope="row">'+esc(region(p))+(docs[p]?'<br>'+link(p,'Cấu trúc'):'')+'</th>'+[[1,4],[2,5],[3,6]].map(a=>'<td>'+a.filter(i=>docs[p+'-de-luyen-0'+i]).map(i=>link(p+'-de-luyen-0'+i,'Đề 0'+i)).join('<br>')+'</td>').join('')+'</tr>').join('');
 const note='Đề luyện do LemonMath biên soạn. Cấu trúc và điểm từng ý chỉ để tham khảo. Hình vẽ minh họa có thể không theo đúng tỉ lệ.';
 // bản đồ, đề kiểm tra đầu vào, các chuyên đề, sổ tay và kĩ năng, rồi các đề theo dạng
 const order=k=>k.includes('-00-')?0:k.endsWith('-kiem-tra-dau-vao')?1:/-\d\d-/.test(k)?2:3;
 const track=(prefix,label)=>'<h2>'+label+'</h2>'+list(keys.filter(k=>k.startsWith(prefix+'-')&&!k.includes('-de-moc')&&!k.includes('-muc-tieu-')&&!k.endsWith('-bo-sung')).sort((a,b)=>order(a)-order(b)).map(k=>link(k,md(title(k)).replace(/<\/?p>/g,''))+
  (docs[k+'-bo-sung']?' · '+link(k+'-bo-sung','Câu luyện thêm'):'')))+list([7,8,9,10].map(n=>'Mốc '+n+' điểm · '+keys.filter(k=>k.startsWith(prefix+'-de-moc-'+n+'-so-')).map(k=>link(k,'Đề '+k.split('-so-')[1])).join(' · ')));
 // đề theo mục tiêu 6, 8, 10: cùng một cấu trúc đề thật, ba mức khó
 const goals=[6,8,10], goalNote='<p>Mỗi đề giữ đúng cấu trúc đề năm 2026. Mục tiêu 6 dễ hơn đề thật một chút, mục tiêu 8 ngang đề thật, mục tiêu 10 khó hơn một chút. Đầu mỗi đề có chỉ dẫn nên làm chắc câu nào để đạt mục tiêu.</p>';
 const goalTable=(first,rows)=>'<h3>Đề theo mục tiêu 6, 8, 10 điểm</h3>'+goalNote+'<table><thead><tr><th>'+first+'</th>'+goals.map(n=>'<th>Mục tiêu '+n+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(([name,cell])=>'<tr><th scope="row">'+esc(name)+'</th>'+goals.map(n=>'<td>'+(docs[cell(n)]?link(cell(n),'Đề mục tiêu '+n):'')+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const goalForms=keys.filter(k=>/^v10-.+-muc-tieu-6$/.test(k)).map(k=>[title(k).split('GD&ĐT ')[1].split(' · ')[0],n=>k.replace(/6$/,n)]);
 const goalSets=['01','02','03'].map(i=>['Đề số '+Number(i),n=>'thpt-muc-tieu-'+n+'-de-'+i]);
 page('','Ôn thi Toán 2027','Chọn chuyên đề theo mục tiêu điểm hoặc luyện đề theo tỉnh, thành phố.',
 '<p class="hero-actions"><a class="btn" href="#vao10">Vào lớp 10</a> <a class="btn" href="#thpt">Tốt nghiệp THPT</a> <a class="btn" href="#so">34 Sở</a></p>'+
 '<section id="vao10">'+track('v10','Vào lớp 10 theo mốc điểm')+goalTable('Cấu trúc đề của',goalForms)+'</section><section id="thpt">'+track('thpt','Tốt nghiệp THPT theo mốc điểm')+extra+goalTable('Bộ đề',goalSets)+'</section><section id="so"><h2>Đề luyện vào lớp 10 theo 34 Sở</h2><p>'+note+'</p><p>'+link('lich-on','Lịch ôn')+' · '+link('de-cu','Đề 2025 và 2026')+' · '+link('de-2024-nguon','Nguồn đề 2024')+'</p><table><thead><tr><th>Địa phương</th><th>Tháng 2 và 3</th><th>Tháng 4 và đầu tháng 5</th><th>Tháng 5, sát ngày thi</th></tr></thead><tbody>'+table+'</tbody></table></section>');
 for(const k of keys){
  // bốn phương án viết chung một dòng: mỗi phương án một dòng để render.js xếp cột
  let s=docs[k].replace(/^#[^\n]*\n/,'').replace(/^A\. (.+?)\s+B\. (.+?)\s+C\. (.+?)\s+D\. (.+)$/gm,(m,...o)=>'ABCD'.split('').map((c,i)=>c+'. '+o[i].trim()).join('\n'));
  // ý a), b), c) viết thụt vào trong một câu đánh số: mỗi ý xuống một dòng
  s=s.replace(/([^\n ])\n(?=[ \t]+[a-h]\) )/g,'$1  \n');
  const diagrams=figures[k]||[];
  diagrams.forEach(([source],index)=>{
   if(!s.includes(source))throw Error(k+' hình '+index);
   s=s.replace(source,()=> 'LMFIG'+index+'END');
  });
  let lead=k.startsWith('thpt-')?'Tài liệu tham khảo theo cấu trúc đề 2025–2026.':k.includes('de-luyen')||k.startsWith('v10-')&&k.includes('-muc-tieu-')?note:k.startsWith('v10-')?'Ôn thi vào lớp 10 theo mục tiêu 7, 8, 9 hoặc 10 điểm.':'Tài liệu tham khảo cho kỳ tuyển sinh vào lớp 10.';
  const split=s.search(/^## (?:\d+\. )?(Đáp án|Hướng dẫn chấm|Lời giải)/mi);
  // đề kiểm tra đầu vào: bảng quy đổi điểm và bảng "Sai câu nào" để ngoài phần đáp án gập lại
  const guide=s.search(/^## Quy đổi điểm/m), end=guide>split?guide:s.length;
  // đề theo mục tiêu: bảng ma trận dài, gập lại để vào đề nhanh hơn
  const opening=t=>{const i=k.includes('-muc-tieu-')?t.search(/^## Ma trận đề/m):-1, j=i<0?-1:t.slice(i+3).search(/^## /m)+i+3; return i<0||j<i+3?md(t):md(t.slice(0,i))+fold('Ma trận đề',md(t.slice(i,j).replace(/^## [^\n]*\n/,'')))+md(t.slice(j));};
  let body=split<0?md(s):opening(s.slice(0,split))+fold('Xem đáp án và lời giải',md(s.slice(split,end)))+(end<s.length?md(s.slice(end)):'');
  diagrams.forEach(([source,svg],index)=>{
   const token='LMFIG'+index+'END';
   if(!body.includes(token))throw Error(k+' hình '+index);
   const alt=source.replace(/^\[|\]$/g,'').replace(/[*$]/g,'');
   body=body.replace(token,()=>'<span class="lm-diagram" role="img" aria-label="'+esc(alt)+'">'+svg+'</span>');
  });
  body=linkFiles(body);
  page(k,title(k).replace('$y=ax^2\\ (a\\neq 0)$','y = ax² (a ≠ 0)'),lead,body);
 }
};
module.exports.topics=topics;
