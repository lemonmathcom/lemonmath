'use strict';
const fs = require('node:fs');
const path = require('node:path');
const QR = require('qrcode');
const lessons = {
  5: ['Số thập phân', 'g5-decimal-operations/dividing-decimals', 'Chia số thập phân', [
    ['4,8 + 0,35 bằng bao nhiêu?', ['4,43','5,15','5,83'], 1, 'Viết 4,8 thành 4,80. Đặt hai dấu phẩy thẳng cột rồi cộng 4,80 + 0,35 = 5,15.'],
    ['Tính 2,4 × 0,5.', ['1,2','12','4,8'], 0, 'Nhân với 0,5 là lấy một nửa. Chia 2,4 cho 2 được 1,2.'],
    ['Có 3,8 lít nước. Mỗi chai chứa 0,6 lít. Rót đầy được nhiều nhất bao nhiêu chai?', ['5 chai','7 chai','6 chai'], 2, 'Sáu chai cần 3,6 lít. Còn 0,2 lít, chưa đủ để rót đầy chai thứ bảy.']
  ]],
  9: ['Căn bậc hai', 'g9-roots/simplifying-root-expressions', 'Rút gọn biểu thức chứa căn', [
    ['Tính √((−5)²).', ['−5','±5','5'], 2, 'Căn bậc hai số học luôn không âm. Ta có √((−5)²) = |−5| = 5.'],
    ['Với x thực, √(2x − 6) xác định khi nào?', ['x ≥ 3','x > 3','x ≤ 3'], 0, 'Cần 2x − 6 ≥ 0. Cộng 6 rồi chia cho 2 được x ≥ 3. Khi x = 3, căn bằng 0.'],
    ['Rút gọn √50 − √8.', ['√42','3√2','7√2'], 1, 'Tách 50 = 25 × 2 và 8 = 4 × 2. Khi đó √50 − √8 = 5√2 − 2√2 = 3√2.']
  ]],
  12: ['Khảo sát hàm số', 'derivative-applications/max-min-values', 'Giá trị lớn nhất và nhỏ nhất', [
    ['Tìm đạo hàm của f(x) = x³ − 3x.', ['3x² − 3','3x²','x² − 3'], 0, 'Đạo hàm của x³ là 3x², của −3x là −3. Vậy f′(x) = 3x² − 3.'],
    ['Hàm số f(x) = x³ − 3x nghịch biến trên khoảng nào?', ['(1; +∞)','(−∞; −1)','(−1; 1)'], 2, 'Ta có f′(x) = 3(x − 1)(x + 1). Hai thừa số trong ngoặc trái dấu khi −1 < x < 1 nên f′(x) < 0 trên khoảng này.'],
    ['Giá trị lớn nhất của f(x) = x³ − 3x trên [0; 2] là bao nhiêu?', ['0','2','−2'], 1, 'Trong (0; 2), chỉ x = 1 làm đạo hàm bằng 0. So sánh f(0) = 0, f(1) = −2 và f(2) = 2. Giá trị lớn nhất là 2 tại x = 2.']
  ]]
};
const style = `
*{box-sizing:border-box}body{margin:auto;max-width:660px;background:#f5f7ef;color:#173c37;padding:16px;font:17px/1.45 system-ui,sans-serif}
a{color:#00685a;text-underline-offset:3px}header,nav,.row,footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
header{justify-content:space-between;font-size:15px;font-weight:bold}h1{font-size:clamp(24px,5vw,32px);line-height:1.2;margin:18px 0 6px}
p{margin:6px 0 14px}button,nav a,label{font:inherit;cursor:pointer;border-radius:12px;border:1px solid #adc9bc;background:white;padding:10px;color:inherit;text-align:center}
nav a{flex:1;text-decoration:none}nav [aria-current],button[type=submit]{background:#005a4d;color:white;font-weight:bold}
section{background:white;margin:12px 0;border:1px solid #d8e3da;padding:14px;border-radius:16px;break-inside:avoid}
.row{margin-top:10px}label{flex:auto;min-width:68px}input{accent-color:#005a4d;margin:0 6px 0 0}label:has(:checked){background:#fff3ad;border-color:#947800}
button[type=submit]{width:100%;padding:14px}strong{color:#006457}footer{font-size:15px;margin:22px 0}img{width:98px}small{display:block}#score{font-size:22px;font-weight:bold}a:focus-visible,button:focus-visible{outline:3px solid #bc5200}
@media print{body{background:white;color:black;padding:0}nav,button,.screen,#score,section p{display:none}section{margin:22px 0;padding:15px}label:has(:checked),label{background:white;border:none}input{display:none}footer{break-inside:avoid}}
`;

const reviewDir = 'vi/on-hk1';
const examples = {
  5: {
    heading: 'Còn nước, sao không rót đầy thêm một chai?',
    question: 'Có 2,9 lít nước và nhiều chai rỗng, mỗi chai đựng được 0,5 lít. Em rót đầy được nhiều nhất bao nhiêu chai?',
    work: 'Năm chai cần 5 × 0,5 = 2,5 lít. Em còn 2,9 − 2,5 = 0,4 lít, ít hơn 0,5 lít. Vậy em chỉ rót đầy được <b>5 chai</b>. Dù 2,9 : 0,5 = 5,8, làm tròn lên sẽ tính cả một chai chưa đầy.',
    next: 'Nếu vẫn có 2,9 lít nước nhưng mỗi chai chỉ đựng 0,4 lít thì sao?',
    answer: 'Em rót đầy 7 chai vì 7 × 0,4 = 2,8 lít. Còn 0,1 lít, chưa đủ cho chai thứ tám.'
  },
  9: {
    heading: 'Lấy căn sau khi bình phương có luôn được số ban đầu?',
    question: 'Một bạn viết √((−7)²) = −7. Em có đồng ý không?',
    work: 'Ta có (−7)² = 49. Cả 7 và −7 đều là nghiệm của phương trình x² = 49, nhưng kí hiệu √49 chỉ căn bậc hai số học, luôn không âm. Do đó √((−7)²) = |−7| = <b>7</b>.',
    next: 'Tính √((3 − 8)²) + (3 − 8).',
    answer: 'Vì 3 − 8 = −5 nên biểu thức bằng |−5| + (−5) = 5 − 5 = 0.'
  },
  12: {
    heading: 'Tìm giá trị lớn nhất, em đã xét hai đầu mút chưa?',
    question: 'Cho f(x) = x² − 4x trên [0; 5]. Chỉ giải phương trình f′(x) = 0 có đủ để tìm giá trị lớn nhất không?',
    work: 'Hàm đa thức liên tục trên đoạn và có đạo hàm tại mọi điểm. Trong (0; 5), f′(x) = 2x − 4 chỉ bằng 0 tại x = 2. So sánh f(0) = 0, f(2) = −4 và f(5) = 5. Giá trị lớn nhất là <b>5 tại x = 5</b>. Nếu chỉ xét x = 2, em sẽ bỏ sót cả hai đầu mút.',
    next: 'Nếu thu hẹp đoạn thành [0; 3], giá trị lớn nhất thay đổi thế nào?',
    answer: 'So sánh f(0) = 0, f(2) = −4 và f(3) = −3. Giá trị lớn nhất bây giờ là 0 tại x = 0.'
  }
};

function reviewHome(analytics, canonical) {
  const title = 'Ôn Toán học kì I lớp 5, 9 và 12';
  const description = 'Ôn số thập phân, căn bậc hai và khảo sát hàm số qua bài mẫu có lời giải. Mỗi lớp có 3 câu tự chấm trong khoảng 5 phút và phiếu in A4.';
  const grades = Object.keys(lessons);
  const sections = grades.map(grade => {
    const [topic, lesson, name] = lessons[grade];
    const ex = examples[grade];
    return `<section id="lop-${grade}" aria-labelledby="q-${grade}">
      <strong>Lớp ${grade} · ${topic}</strong>
      <h2 id="q-${grade}">${ex.heading}</h2>
      <p>${ex.question}</p>
      <details><summary>Xem cách giải</summary>
        <p>${ex.work}</p>
        <p><b>Thử thêm.</b> ${ex.next}</p>
        <details><summary>Đối chiếu câu mới</summary><p>${ex.answer}</p></details>
      </details>
      <div class="row"><a class="start" href="/${reviewDir}/${grade}/">Làm 3 câu lớp ${grade} →</a>
      <a href="/vi/lop-${grade}/${lesson}/">Ôn lại bài · ${name}</a></div>
    </section>`;
  }).join('\n');
  return `<!doctype html><html lang="vi"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Bài tập có lời giải | Lemonmath</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:type" content="website"><meta property="og:url" content="${canonical}">
<style>${style}
body{line-height:1.55;max-width:760px}header{border-bottom:1px solid #c6d9ce;padding:6px 0 14px}
header a:first-child{font-size:19px;text-decoration:none}h2{font-size:clamp(20px,4vw,24px);line-height:1.3;margin:8px 0}
a{text-underline-offset:4px}section{padding:clamp(14px,4vw,24px);scroll-margin-top:12px;margin:18px 0}
nav a{font-weight:bold}nav a:hover,nav a:focus-visible{background:#ffed93}
details{background:#fff7d2;border-radius:10px;padding:0 14px;margin-bottom:16px}
details details{background:#fffdf4;border:1px solid #e7d78b}details[open]{padding-bottom:12px}
details p:last-child{margin-bottom:0}summary{cursor:pointer;padding:11px 0;font-weight:bold}
.start{background:#005a4d;color:white;font-weight:600;text-decoration:none;border-radius:12px;padding:11px 15px}
.row{gap:12px 20px}.row a:last-child{font-size:16px}footer{display:block}
@media print{section p{display:block}.row,footer{display:none}}
</style>${analytics}</head><body>
<header><a href="/vi/">Lemonmath</a><a href="/vi/on-thi/">Ôn thi Toán</a></header>
<main><h1>${title}</h1>
<p><strong>Mới · Hải Phòng kiểm tra chiều 29/12/2026: lịch và 10 đề ôn mỗi lớp</strong><br>
${grades.map(g=>`<a href="hai-phong-2026/${g}/">Toán ${g} · Đề và lời giải</a>`).join(' · ')}</p>
<p><strong>10 đề ôn mỗi lớp theo cấu trúc đề chung TP.HCM (kiểm tra ngày 22/12/2026)</strong><br>
${grades.map(g=>`<a href="tphcm-2026/${g}/">Toán ${g} · Đề và lời giải</a>`).join(' · ')}</p>
<p><strong>Đề chính thức ngày 22/12/2026 và lời giải tham khảo:</strong> <a href="tphcm-2026/de-that/12/">Toán 12</a> · <a href="tphcm-2026/de-that/9/">Toán 9</a></p>
<p><a href="toan-5/"><strong>60 đề luyện cuối học kì I Toán lớp 5 có lời giải</strong></a></p>
  <p><strong>10 đề luyện mỗi lớp theo mẫu Hà Nội ngày 18/12/2026</strong><br>
${grades.map(g=>`<a href="luyen-2026/${g}/">Toán ${g} · Đề và lời giải</a>`).join(' · ')}</p>
<p>Chọn lớp, thử trả lời câu hỏi rồi mở cách giải. Em có thể làm thêm 3 câu tự chấm trong khoảng 5 phút mà không cần đăng nhập.</p>
<nav aria-label="Chọn lớp">${grades.map(g=>`<a href="#lop-${g}">Lớp ${g}</a>`).join('')}</nav>
${sections}
${require('./hn18/render').available ? '<p>' + require('./hn18/render').link + '</p>' : ''}
</main><footer><b>Dành cho thầy cô và bố mẹ</b>
<p>Chọn “Làm 3 câu” ở lớp cần ôn rồi bấm “In phiếu”. Phiếu A4 có mã QR để học sinh tự kiểm tra. Điểm chỉ hiện trên máy làm bài.</p>
<p>Mỗi lớp ôn một chủ đề. Các câu tự luyện không bao quát toàn bộ chương trình học kì I.</p>
<a href="/vi/tim-buoc-sai/">Luyện tiếp · Tìm bước sai trong lời giải</a></footer></body></html>`;
}

module.exports = async function buildReview(out, analytics, siteUrl = 'https://lemonmath.com') {
  const root = reviewDir + '/';
  function write(dir, html) {
    const dest = path.join(out, root, dir);
    fs.mkdirSync(dest, {recursive:true});
    fs.writeFileSync(path.join(dest,'index.html'), html);
  }
  write('', reviewHome(analytics, siteUrl + '/' + root));
  require('./hcm22/page')(out, analytics, siteUrl);
  require('./hp29/page')(out, analytics, siteUrl);
  for (const [grade, info] of Object.entries({
    5: '40 phút · 4 trang · 8 câu trắc nghiệm và 4 bài tự luận',
    9: '90 phút · 2 trang · 5 bài tự luận',
    12: '90 phút · 4 trang · 12 câu chọn đáp án, 4 câu đúng sai và 6 câu trả lời ngắn'
  })) {
    const dir = 'luyen-2026/' + grade + '/';
    const title = '10 đề luyện học kì I môn Toán lớp ' + grade;
    const rows = Array.from({length:10}, (_, i) => {
      const id = String(i+1).padStart(2,'0');
      return `<li><a href="de-${id}.pdf">Đề ${id}</a><a href="giai-${id}.pdf" aria-label="Đáp án, thang điểm đề ${id}">Đáp án – thang điểm</a></li>`;
    }).join('');
    write(dir, `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} theo mẫu Hà Nội | Lemonmath</title>
<meta name="description" content="${title} theo mẫu đề Hà Nội 18/12/2026: ${info}. Mỗi đề có file PDF in A4 và lời giải riêng để em tự chấm."><link rel="canonical" href="${siteUrl}/${root}${dir}">
<style>body{font:17px/1.55 system-ui;color:#173832;max-width:660px;padding:20px;margin:auto}h1{font-size:clamp(26px,5vw,36px);line-height:1.2}a{color:#005a4d;font-weight:600}ul{padding:0}li,nav{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #c9ded7;padding:10px 0}li a{padding:10px}li a:first-child{background:#005a4d;color:white;border-radius:9px;padding:10px 18px;text-decoration:none}small{color:#47625b}</style>${analytics}</head>
<body><nav><a href="/vi/">Lemonmath</a><a href="../../">Ôn học kì I</a></nav><main><h1>${title}</h1><b>${info}</b>
<p>Lemonmath biên soạn theo <a href="../../ha-noi-2026/">mẫu đề Hà Nội ngày 18/12/2026</a>. Đây là các đề luyện tập cùng dạng, có thay đổi dữ kiện.</p>
<p>Chọn một đề PDF, in khổ A4 và bấm giờ. Làm xong, em mở lời giải cùng số và làm lại những câu còn vướng.</p>
<ul>${rows}</ul></main><nav aria-label="Chọn lớp"><a href="../5/">Lớp 5</a><a href="../9/">Lớp 9</a><a href="../12/">Lớp 12</a></nav></body></html>`);
    fs.cpSync(path.join(__dirname,'hn30',grade),path.join(out,root,dir),{recursive:true});
  }
  for (const [grade,[topic,lesson,title,qs]] of Object.entries(lessons)) {
    const url = 'https://lemonmath.com/' + root + 'qr/' + grade + '/';
    const qr = await QR.toDataURL(url,{margin:4,width:196});
    for (const channel of ['', 'gv/', 'qr/', ...[1,2,3,4,5].map(i=>'nhom-'+i+'/')]) {
      const dir = channel + grade + '/';
      const nav = Object.keys(lessons).map(n =>
        `<a href="/${root}${channel}${n}/" ${grade===n?'aria-current="page"':''}>Lớp ${n}</a>`).join('');
      function page(body, solution=false, hub=false) {
        const heading = hub ? "Ôn Toán học kì I" : `Toán ${grade} · ${topic}`;
        return `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${hub?'':solution?'Lời giải · ':'3 câu ôn học kì I · '}${heading} | Lemonmath</title>
<style>${style}</style>${analytics}<body><header><a href="/vi/">Lemonmath</a> ÔN HỌC KÌ I</header>
<main>${require('./hn18/render').available ? '<p class="screen">' + require('./hn18/render').link + '</p>' : ''}<h1>${heading}</h1>${body}</main>
${hub?'':`<footer><img src="${qr}" alt="Mã QR mở bài lớp ${grade}"><div>Quét để tự làm và chấm bài<small>lemonmath.com/${root}qr/${grade}/</small></div></footer>
<div class="screen"><a href="/vi/lop-${grade}/${lesson}/">Ôn thêm · ${title}</a><p><a href="/vi/tim-buoc-sai/#g${grade}">Bài tiếp theo · Tìm bước sai</a></p></div>`}</body></html>`;
      }
      write(dir,page(`<p>3 câu tự luyện · Khoảng 5 phút</p><nav>${nav}</nav>
<form id="quiz" action="giai/">
${qs.map(([q,opts],i)=>`<section role="group" aria-labelledby="q${i}"><div id="q${i}"><strong>${i+1}.</strong> ${q}</div><div class="row">${opts.map((v,j)=>`<label><input required type="radio" name="q${i}" value="${j}">${'ABC'[j]}. ${v}</label>`).join('')}</div></section>`).join('')}
<button type="submit" disabled>Chấm 3 câu</button></form>
<noscript><a href="giai/">Đối chiếu lời giải</a></noscript>
<div id="result" hidden><p id="score" tabindex="-1" role="status"></p><p><a href="giai/">Xem lời giải từng bước →</a></p><button id="retry">Làm lại</button></div>
<p class="screen">Điểm chỉ hiện trên máy của em. Không cần đăng nhập.</p>
<button onclick="window.print()">In phiếu</button>
<script>
const quiz=document.querySelector('#quiz'), result=document.querySelector('#result'), score=document.querySelector('#score');
const submit=quiz.querySelector('button');
quiz.onsubmit=e=>{
  e.preventDefault();
  const key=${JSON.stringify(qs.map(q=>q[2]))};
  const wrong=key.map((v,i)=>Number(quiz.elements['q'+i].value)===v?0:i+1).filter(Boolean);
  score.textContent=wrong.length?(3-wrong.length) + '/3 · Xem lại câu '+wrong.join(', '):'Đúng cả 3 câu!';
  result.hidden=false;
  score.focus();
};
quiz.onchange=()=>result.hidden=true;
document.querySelector('#retry').onclick=()=>{quiz.reset();result.hidden=true;quiz.elements.q0[0].focus()};
submit.disabled=false;
</script>`));
      write(dir+'giai/',page(`<h2>Lời giải</h2>${qs.map(([q,opts,k,why],i)=>`<section>${i+1}. ${q}<h3>${'ABC'[k]}. ${opts[k]}</h3>${why}</section>`).join('')}<a href="../">Làm lại 3 câu</a>`,true));
      if(channel && grade==='9') write(channel,page(`<p>Chọn lớp để làm 3 câu trong khoảng 5 phút.</p><nav>${nav.replace('aria-current="page"','')}</nav>`,false,true));
    }
  }
  return reviewDir;
};
