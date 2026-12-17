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

module.exports = async function buildReview(out, analytics) {
  const root = 'vi/on-hk1/';
  function write(dir, html) {
    const dest = path.join(out, root, dir);
    fs.mkdirSync(dest, {recursive:true});
    fs.writeFileSync(path.join(dest,'index.html'), html);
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
<main>${require('./hn18/render').available ? '<a class="screen" href="/vi/on-hk1/ha-noi-2026/">Đề và đáp án Toán Hà Nội ngày 18/12/2026</a>' : ''}<h1>${heading}</h1>${body}</main>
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
      if(grade==='9') write(channel,page(`<p>Chọn lớp để làm 3 câu trong khoảng 5 phút.</p><nav>${nav.replace('aria-current="page"','')}</nav>`,false,true));
    }
  }
};
