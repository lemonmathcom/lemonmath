const fs=require('fs'),path=require('path'),lessons=[...require('./lessons'),null,...require('./advanced'),...require('./discovery'),...require('./workshop'),...require('./field-notes'),...require('./reasoning'),...require('./insight-lessons'),...require('./patterns'),...require('./middle'),...require('./compose')];
const selected = require('../../data/question-bank-lemonmath.json').questions;
function challenges(slug) {
 const items = selected.filter(q => q.topic === slug && /^chonloc[45]$/.test(q.pack));
 if (!items.length) return '';
 const safe = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const card = ({pack,no,vi}) => `<article id="${pack}-${no}"><p><b>Lớp ${pack.slice(-1)} · Câu ${no}.</b> ${safe(vi.q)}</p><details><summary>Gợi ý</summary><p>${safe(vi.hint)}</p></details><details><summary>Đáp án</summary><p>${safe(vi.key)}</p></details><details><summary>Xem lời giải</summary><p>${safe(vi.expl)}</p></details></article>`;
 return '<section id="chon-loc"><small>THỬ THÁCH CHỌN LỌC</small><h2>Em có đoán đúng không?</h2>' +
  items.filter(q => !q.variantOf).map(q => {
   const more = items.filter(other => other.pack === q.pack && other.variantOf === q.no);
   return card(q) + (more.length ? `<details><summary>Luyện thêm ${more.length} câu cùng dạng với câu ${q.no} lớp ${q.pack.slice(-1)}</summary>${more.map(card).join('')}</details>` : '');
  }).join('') + '</section>';
}
const refs={
 binaryCards:'https://classic.csunplugged.org/documents/activities/binary-numbers/unplugged-01-binary_numbers.pdf#page=5',
 powerPans:'https://nrich.maths.org/problems/balance-power',
 coinsThree:'https://nrich.maths.org/problems/how-much-can-we-spend',
 nineLine:'https://nrich.maths.org/problems/nine-line',
 amsiCut:'https://www.amsi.org.au/teacher_modules/pdfs/special_expansions_algbrc_fracs.pdf#page=8',
 medianUS:'https://www.cs.purdue.edu/homes/pvaliant/BWCA_chapter.pdf#page=25',
 figures:'https://mathigon.org/course/sequences/figurate',
 growth:'https://www.youcubed.org/tasks/squares-upon-squares/',
 rim:'https://nrich.maths.org/problems/great-tiling-count',
 signs:'https://nrich.maths.org/problems/consecutive-numbers',
 digitswap:'https://nrich.maths.org/problems/never-prime',
 ...{"diff":"https://shinko-keirin.co.jp/keirinkan/sansu/WebHelp/06/page6_02.html","rect":"https://cemc.uwaterloo.ca/sites/default/files/documents/2023/POTWB-23-A-G-11-S.pdf#page=1","cube":"https://nrich.maths.org/sites/default/files/thumbnails/content-id-7203-NRICH-poster_PaintedCube.pdf#page=1","cup":"https://clubes.obmep.org.br/blog/probleminha-queda-de-braco/","tree3":"https://nrich.maths.org/articles/independence-and-dependence","mirror":"https://uk.mathigon.org/course/transformations/symmetry"},
 ...{"pan":"https://szteacher.suzhou.edu.cn/News.aspx?ID=100107&amp;NTID=63","yard":"https://nrich.maths.org/problems/perimeter-possibilities","tiles":"https://www.shinko-keirin.co.jp/keirinkan/sansu/WebHelp/02/page2_21.html","factor":"https://cms-assets.illustrativemathematics.org/e3266lwfue1775q9n5a9o1xpwiha#page=1","lights":"https://nrich.maths.org/problems/flashing-lights","equal":"https://education.nsw.gov.au/teaching-and-learning/curriculum/mathematics/mathematics-curriculum-resources-k-12/thinking-mathematically-resources/mathematics-s1-creating-balance","double":"https://www.mathlearningcenter.org/sites/default/files/documents/sample_materials/br5-tg-u2-m3.pdf#page=15"},
 ...{"pour":"https://nrich.maths.org/problems/pouring-punch-drink","venn":"https://www.mathsisfun.com/sets/venn-diagrams.html","speed":"https://gk.jyc.edu.cn/__local/4/AA/E1/84C928B96C31AF7ABFAE2B3E19E_D5D82A5D_1EA044.pdf#page=101","sticks":"https://clubes.obmep.org.br/blog/tabelas-relacoes-formulas-e-funcoes/","half":"https://www.mathlearningcenter.org/sites/default/files/documents/family/PAR-BR4-U7.pdf#page=1","clock":"https://nrich.maths.org/articles/introduction-modular-arithmetic"},
 ...{"hanoi":"https://clubes.obmep.org.br/blog/a-sala-1-torre-de-hanoi/","cut":"https://www.shinko-keirin.co.jp/keirinkan/sansu/WebHelp/05/page5_17.html","magic":"https://nrich.maths.org/articles/introduction-magic-squares","sieve":"https://nrich.maths.org/problems/sieve-eratosthenes","frogs":"https://nrich.maths.org/problems/frogs","beads":"https://cemc.uwaterloo.ca/sites/default/files/documents/2026/POTWC-26-N-06-S-55629.html"},
 ...{"scale":"https://nrich.maths.org/problems/9-weights","egypt":"https://www.mathlearningcenter.org/apps/learning-activities/make-1-whole","mean":"https://www.shinko-keirin.co.jp/keirinkan/sansu/WebHelp/05/page5_18.html","hands":"https://courseware.cemc.uwaterloo.ca/43/assignments/1151/2","euler":"https://mathigon.org/course/graph-theory/bridges","coins":"https://www.obmep.org.br/docs/aritmetica.pdf#page=13"},
 ...{"gauss":"https://enrichedmaths.maths.uwa.edu.au/Euler/Chapters/arithmeticseq.pdf#page=3","china":"https://fx.sysu.edu.cn/article/5556","sweets":"https://kiomath.edu.vn/uploads/files/toan-5-arc-quyen-1-2023.pdf#page=29","boxes":"https://ufsj.edu.br/portal2-repositorio/File/profmat/TCC/2013/Vinicius.pdf","grid":"https://cemc.uwaterloo.ca/sites/default/files/documents/2024/POTWE-23-C-17-S.html","board":"https://www-formal.stanford.edu/jmc/creative/node2.html","game":"https://nrich.maths.org/problems/nim-7?tab=teacher"},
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
 if(i>=39)return require('./insight-art')(i);
 if(i>=33)return require('./reasoning-art')(i);
 if(i>=27)return require('./field-art')(i);
 if(i>=21)return require('./workshop-art')(i);
 if(i>=15)return require('./icons')(i);
 if(i>=9)return require('./art')(i);

 const marks=['28  +  17','🌳  🌳  🌳  🌳','🐔  🐇  🐔','?   →   × 3   →   42','8 × 5   ⇄   4 × 10','70   +   42','🍓  🥭  🍇','15   21   27','▰▰   ▰▰▰'];
 const motifs=['+2     −2','5 m       5 m       5 m','2          4          2','←   ÷ 3','40','7 × 16','Vani  •  Ca cao  •  Bạc hà','?','2  :  3'];
 return '<svg viewBox="0 0 320 110"  aria-hidden="true"><circle cx="18" cy="18" r="6" fill="#e9a737"/><path d="M279 85h24m-12 -12v24" stroke="#66b496" stroke-width="6" stroke-linecap="round"/><g text-anchor="middle" fill="#124f45" font-weight="800"><text x="160" y="53" font-size="28">'+marks[i]+'</text><text x="160" y="85" font-size="15">'+motifs[i]+'</text></g></svg>'
}
module.exports=(out,urls)=>{
 const css=read('style.css')+read('advanced.css')+read('discovery.css')+read('workshop.css'),quizJS=read('quiz.js');
 function page(dir,title,desc,body,id=-1){
 const p=path.join(out,dir);
 fs.mkdirSync(p,{recursive:true});
 fs.writeFileSync(path.join(p,'index.html'),`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | LemonMath</title><meta name="description" content="${desc}"><style>${css}</style></head><body data-id="${id}"><header><a href="/vi/">🍋 LemonMath</a><a href="${id<0?'/vi/lop-5/':'../'}">${id<0?'Toán lớp 5':'Tất cả chuyên đề'}</a></header><main>${body}</main></body></html>`);
 urls.push({lang:'vi',dir,altDir:null});
 }
 const cards=lessons.map((item,i)=>{
 if(!item)return '';
 const [slug,name,grade,title,desc]=item;
 return `<a class="card" href="${slug}/">${art(i)}<small>${String(i+1).padStart(2,'0')} · LỚP ${grade}</small><h2>${name}</h2><p>${desc}</p><span id="go${i}">${title} →</span></a>`;});
 page(root,'Phương pháp giải toán tiểu học','Khám phá 55 chuyên đề giải toán bằng sơ đồ, trò chơi và thí nghiệm tương tác.',`<div class="hero"><small>TOÁN LỚP 2–5 • 55 CHUYÊN ĐỀ</small><h1>Mỗi bài toán, một cách nhìn</h1><p>Tiệm chỉ bán hộp 3 bánh và hộp 5 bánh. Vì sao mua được 8, 9, 10 bánh mà không mua được đúng 7 bánh? Hãy thử, đổi cách làm rồi kể cho bạn nghe vì sao cách của em đúng.</p><div class="jump"><a href="#ghep-so">3 bài mới ↓</a><a href="#o-giua">Tìm ở giữa ↓</a><a href="#quy-luat">Khám phá quy luật ↓</a><a href="#nhin-ky">Nhìn kỹ để đếm đúng ↓</a><a href="#tim-cach">Tìm cách giải ↓</a><a href="#thuc-hanh">Toán quanh em ↓</a><a href="#thu-thach">6 thử thách ↓</a><a href="#kham-pha">6 bài khám phá ↓</a><a href="#nang-cao">6 bài nâng cao ↓</a><a href="#co-ban">9 bài nền tảng ↓</a></div></div><h2 id="ghep-so">Ghép được những số nào? · Lớp 4–5</h2><div class="cards workshop">${cards.slice(52).join('')}</div><h2 id="o-giua">Tìm ở giữa · Lớp 4–5</h2><div class="cards fresh">${cards.slice(49,52).join('')}</div><h2 id="quy-luat">Khám phá quy luật · Lớp 4–5</h2><div class="cards workshop">${cards.slice(45,49).join('')}</div><h2 id="nhin-ky">Nhìn kỹ để đếm đúng · Lớp 4–5</h2><div class="cards fresh">${cards.slice(39,45).join('')}</div><h2 id="tim-cach">Tìm cách giải · Lớp 4–5</h2><div class="cards workshop">${cards.slice(33,39).join('')}</div><h2 id="thuc-hanh">Toán quanh em · Lớp 4–5</h2><div class="cards fresh">${cards.slice(27,33).join('')}</div><h2 id="thu-thach">Thử thách · Lớp 4–5</h2><div class="cards workshop">${cards.slice(21,27).join('')}</div><h2 id="kham-pha">Khám phá nâng cao · Lớp 4–5</h2><div class="cards fresh">${cards.slice(15,21).join('')}</div><h2 id="nang-cao">Nâng cao · Lớp 4–5</h2><div class="cards advanced">${cards.slice(9,15).join('')}</div><h2 id="co-ban">Nền tảng · Lớp 2–5</h2><div class="cards">${cards.slice(0,8).join('')}<a class="card" href="../so-phan-bang-nhau/">${art(8)}<small>09 · LỚP 4–5</small><h2>Số phần bằng nhau</h2><p>Số đã biết nằm ở cả hai hàng hay ở phần dài hơn?</p><span>Chia chanh cùng An và Bình →</span></a></div><footer>Gợi ý cho gia đình và giáo viên • Hãy để trẻ đoán trước khi chạm. Sau đó nhờ trẻ tự đổi một dữ kiện và giải thích điều gì sẽ xảy ra. Dấu hoàn thành của các bài có ba thử thách được lưu trên trình duyệt này.</footer><script>function progress(){try{for(let i=0;i<55;i++)if(i!==8&&localStorage.getItem('lm.method.'+i)==='done') document.getElementById('go'+i).textContent='✓ Đã hoàn thành · Thử lại'}catch{}}progress();window.onpageshow=progress</script>`);
 lessons.forEach((item,i)=>{
 if(!item)return;
 const [slug,name,grade,title,desc,q,tip,why,more,world,links,quiz]=item;
 const js=read(i>=52?'compose-lab.js':i>=49?'middle-lab.js':i>=45?'pattern-lab.js':i>=39?'insight-lab.js':i>=33?'reasoning-lab.js':i>=27?'field-lab.js':i>=21?'workshop-lab.js':i>=15?'try.js':i>8?'explore.js':'lab.js')+'\n'+quizJS;
 const [ask,help,explain,example]=item[12]||require('./dialogue')[slug];
 const next=lessons[i+1]||(i>8?['ghep-cap','Ôn từ bài ghép cặp']:null);
 page(root+'/'+slug,name,desc,`<div class="hero"><small>${i>8?'NÂNG CAO · ':''}${String(i+1).padStart(2,'0')} / 55 · LỚP ${grade}</small><h1>${name}</h1><p>${desc}</p></div>
 <section><small>01 / EM THỬ SỨC</small><h2>${title}</h2><p>${q}</p><div class="note"><b>${ask}</b><details><summary>Cho em một gợi ý</summary>${help}</details></div><div id="lab"><div id="picture"></div><div id="controls"></div><output id="result"></output><button id="again">Làm lại ↻</button></div></section>
 <section><small>02 / VÌ SAO NHỈ?</small><h2>${tip}</h2><p>${why}</p><details><summary>Thử nghĩ thêm một chút</summary><p>${more}</p></details><div class="note"><b>Kể cho bạn nghe</b><p>${explain}</p><details><summary>Thử nghe một cách giải thích</summary>${example}</details></div></section>
 <section><b id="score" aria-live="polite">0 / 3 ★</b><small>03 / TỰ LUYỆN</small><h2>Ba thử thách</h2>
 ${quiz.map(([question,answer,hint,solution],j)=>`<form data-answer="${answer}" data-solution="${solution}" data-hint="${hint}"><p><b>Bài ${j+1}.</b> ${question}</p><div class="row"><input aria-label="Đáp số bài ${j+1}" type="number" min="0" required><button type="submit">Kiểm tra</button></div><output></output><details><summary>Gợi ý</summary>${hint}</details><details><summary>Xem lời giải</summary>${solution}</details></form>`).join('')}</section>
 ${challenges(slug)}
 <section class="refs"><small>04 / VÒNG QUANH THẾ GIỚI</small><h2>Cùng tìm hiểu thêm</h2><p>${world}</p><p>Ví dụ và hoạt động do LemonMath biên soạn. Tài liệu tham khảo bên dưới có thể dành cho nhiều độ tuổi.</p>${Object.entries(links).map(([key,text])=>'<a href="'+refs[key]+'">'+text+' ↗</a>').join('')}</section>
 <footer class="nav"><a href="../">← Các chuyên đề</a><a href="${next?'../'+next[0]+'/':'../../so-phan-bang-nhau/'}">${next?next[1]:'Số phần bằng nhau'} →</a></footer><script>${js}</script>`,i)
 });
};
