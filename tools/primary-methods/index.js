const fs=require('fs'),path=require('path'),lessons=require('./lessons');
const refs={
  "vn": "https://nse.htu.edu.vn/nghien-cuu/33-sinh-vi%C3%AAn/184-v%E1%BA%ADn-d%E1%BB%A5ng-ph%C6%B0%C6%A1ng-ph%C3%A1p-gi%E1%BA%A3-thi%E1%BA%BFt-t%E1%BA%A1m-v%C3%A0o-gi%E1%BA%A3i-c%C3%A1c-b%C3%A0i-to%C3%A1n-n%C3%A2ng-cao-cho-h%E1%BB%8Dc-sinh-ti%E1%BB%83u-h%E1%BB%8Dc",
  "cn": "https://fx.sysu.edu.cn/article/6072",
  "uk": "https://nrich.maths.org/problems/heads-and-feet",
  "rev": "https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/1/1658/UserFiles/chuyen-de-mon-toan-lop-5-chuyen-de-toan-5-70b408c6-521b-40b9-a6a7-d8b94fe793a5.pdf#page=85",
  "trick": "https://nrich.maths.org/problems/your-number",
  "tree": "https://thkiman.xathanhoai.edu.vn/giao-duc-va-dao-tao/ke-hoach-bai-day-35.html",
  "jp": "https://www.shinko-keirin.co.jp/keirinkan/sansu/WebHelp/03/page3_13.html",
  "nsw": "https://education.nsw.gov.au/content/dam/main-education/teaching-and-learning/curriculum/key-learning-areas/mathematics/media/documents/mathematics-s1-dens.pdf#page=278",
  "za": "https://www.education.gov.za/Portals/0/CD/National%20Curriculum%20Statements%20and%20Vocational/CAPS%20MATHS%20%20ENGLISH%20GR%201-3%20FS.pdf?ver=2015-01-27-160947-800#page=138",
  "nz": "https://newzealandcurriculum.tahurangi.education.govt.nz/5637199422.p",
  "us": "https://www.mathlearningcenter.org/sites/default/files/pdfs/LTM_Multiplication.pdf#page=10",
  "sys": "https://nrich.maths.org/working-systematically-primary-students",
  "logic": "https://nrich.maths.org/problems/give-me-four-clues"
};
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const root='vi/phuong-phap-tieu-hoc';
function art(i){
 const marks=['28  +  17','🌳  🌳  🌳  🌳','🐔  🐇  🐔','?   →   × 3   →   42','8 × 5   ⇄   4 × 10','70   +   42','🍓  🥭  🍇','15   21   27','▰▰   ▰▰▰'];
 const motifs=['+2     −2','5 m       5 m       5 m','2          4          2','←   ÷ 3','40','7 × 16','Vani  •  Ca cao  •  Bạc hà','?','2  :  3'];
 return '<svg viewBox="0 0 320 110" aria-hidden="true"><circle cx="18" cy="18" r="6" fill="#e9a737"/><path d="M279 85h24m-12 -12v24" stroke="#66b496" stroke-width="6" stroke-linecap="round"/><g text-anchor="middle" fill="#124f45" font-weight="800"><text x="160" y="53" font-size="28">'+marks[i]+'</text><text x="160" y="85" font-size="15">'+motifs[i]+'</text></g></svg>'
}
module.exports=(out,urls)=>{
 const css=read('style.css'),js=read('lab.js');
 function page(dir,title,desc,body,id=-1){
 const p=path.join(out,dir);
 fs.mkdirSync(p,{recursive:true});
 fs.writeFileSync(path.join(p,'index.html'),`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | LemonMath</title><meta name="description" content="${desc}"><style>${css}</style></head><body data-id="${id}"><header><a href="/vi/">🍋 LemonMath</a><a href="${id<0?'/vi/lop-5/':'../'}">${id<0?'Toán lớp 5':'Tất cả chuyên đề'}</a></header><main>${body}</main></body></html>`);
 urls.push({lang:'vi',dir,altDir:null});
 }
 const cards=lessons.map(([slug,name,grade,title,desc],i)=>`<a class="card" href="${slug}/">${art(i)}<small>0${i+1} · LỚP ${grade}</small><h2>${name}</h2><p>${desc}</p><span id="go${i}">${title} →</span></a>`).join('');
 page(root,'Phương pháp giải toán tiểu học','Khám phá 9 chuyên đề giải toán bằng sơ đồ, trò chơi và thí nghiệm tương tác.',`<div class="hero"><small>TOÁN LỚP 2–5 • 9 CHUYÊN ĐỀ</small><h1>Mỗi bài toán, một cách nhìn</h1><p>Thử biến gà thành thỏ, uốn đường thành vòng hoặc chạy ngược một cỗ máy. Sau mỗi lần thử, hãy hỏi điều gì đã thay đổi và điều gì vẫn giữ nguyên.</p></div><div class="cards">${cards}<a class="card" href="../so-phan-bang-nhau/">${art(8)}<small>09 · LỚP 4–5</small><h2>Số phần bằng nhau</h2><p>Số đã biết nằm ở cả hai hàng hay ở phần dài hơn?</p><span>Chia chanh cùng An và Bình →</span></a></div><footer>Gợi ý cho gia đình và giáo viên • Hãy để trẻ đoán trước khi chạm. Sau đó nhờ trẻ tự đổi một dữ kiện và giải thích điều gì sẽ xảy ra. Dấu hoàn thành của tám bài mới được lưu trên trình duyệt này.</footer><script>function progress(){try{for(let i=0;i<8;i++)if(localStorage.getItem('lm.method.'+i)==='done') document.getElementById('go'+i).textContent='✓ Đã hoàn thành · Thử lại'}catch{}}progress();window.onpageshow=progress</script>`);
 lessons.forEach(([slug,name,grade,title,desc,q,tip,why,more,world,links,quiz],i)=>{
 const next=lessons[i+1];
 page(root+'/'+slug,name,desc,`<div class="hero"><small>0${i+1} / 09 · LỚP ${grade}</small><h1>${name}</h1><p>${desc}</p></div>
 <section><small>01 / EM THỬ SỨC</small><h2>${title}</h2><p>${q}</p><div id="lab"><div id="picture"></div><div id="controls"></div><output id="result"></output><button id="again">Làm lại ↻</button></div></section>
 <section><small>02 / GIẢI MÃ</small><h2>${tip}</h2><p>${why}</p><p class="note">${more}</p></section>
 <section><b id="score" aria-live="polite">0 / 3 ★</b><small>03 / TỰ LUYỆN</small><h2>Ba thử thách</h2>
 ${quiz.map(([question,answer,hint,solution],j)=>`<form data-answer="${answer}" data-solution="${solution}" data-hint="${hint}"><p><b>Bài ${j+1}.</b> ${question}</p><div class="row"><input aria-label="Đáp số bài ${j+1}" type="number" min="0" required><button type="submit">Kiểm tra</button></div><output></output><details><summary>Gợi ý</summary>${hint}</details><details><summary>Xem lời giải</summary>${solution}</details></form>`).join('')}</section>
 <section class="refs"><small>04 / VÒNG QUANH THẾ GIỚI</small><h2>Cùng tìm hiểu thêm</h2><p>${world}</p><p>Ví dụ và hoạt động do LemonMath biên soạn. Tài liệu tham khảo bên dưới có thể dành cho nhiều độ tuổi.</p>${Object.entries(links).map(([key,text])=>'<a href="'+refs[key]+'">'+text+' ↗</a>').join('')}</section>
 <footer class="nav"><a href="../">← Các chuyên đề</a><a href="${next?'../'+next[0]+'/':'../../so-phan-bang-nhau/'}">${next?next[1]:'Số phần bằng nhau'} →</a></footer><script>${js}</script>`,i)
 });
};
