'use strict';

const fs = require('node:fs');
const path = require('node:path');
const skills = require('../data/core-skills.json');
const renderVideo = require('./skill-video.js');
const { stackWords, fractionCss } = require('./plain-fractions.js');
const dir = lang => lang === 'vi' ? 'vi/12-ky-nang' : 'core-skills';
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const range = n => Array.from({length:n}, (_, i) => i);
const link = (lang,id,url) => {
  const skill = skills.find(s => s.lesson === id);
  if (id && !skill) return '';
  const label = lang === 'vi' ? 'Thử nghiệm · ' : 'Pilot · ';
  const text = skill ? skill.title[lang === 'vi' ? 0 : 1] : (lang === 'vi' ? '12 kỹ năng Toán và phiếu in' : '12 maths skills and printable tasks');
  return '<p class="core-invite"><a href="' + url + (skill ? '#' + skill.id : '') + '">' + label + esc(text) + ' →</a></p>\n';
};

function lessonVideo(lang,id) {
  return renderVideo(lang, skills.find(s=>s.lesson===id));
}

function diagram(spec,t) {
  if (!spec) return '';
  const [kind,...parts] = spec.split(':');
  const [a,b,n,k] = parts.map(Number);
  const rect = (x,y,w,h,fill='currentColor') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="currentColor"/>`;
  const label = (x,y,v) => `<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" font-size="14">${v}</text>`;
  const svg = (h,body) => `<svg aria-hidden="true" viewBox="0 0 320 ${h}">${body}</svg>`;
  // All coordinates needed to solve the task are repeated in the prompt or table.
  if (kind === 'bars') {
    const h = v => (v-a)*88/(n-a);
    return '<div class="c-chart">' + svg(142,rect(44,14,1,99)+rect(44,113,250,1)+label(23,117,a)+
      [b,n].map((v,i)=>rect(90+110*i,113-h(v),52,h(v),'#60bdb0')+label(116+110*i,133,'AB'[i])+label(116+110*i,106-h(v),v)).join('')) +
      `<table><caption>${t('Số liệu','Values')}</caption><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><td>${b}</td><td>${n}</td></tr></tbody></table></div>`;
  }
  if (kind === 'six') return '<figure>'+svg(64,[3,2].map((v,j)=>range(6).map(i=>rect(28+i*44,5+j*30,44,22,i<v?'currentColor':'none')).join('')).join(''))+
    '<figcaption>'+t('Hai dải bằng nhau, mỗi dải chia 6 ô. Dải trên tô nửa dải, dải dưới tô một phần ba.','Equal strips of six cells. Half the top strip and a third of the bottom strip are shaded.')+'</figcaption></figure>';
  const bar = kind === 'scale', count = bar ? n : b;
  const w = 272 / count;
  return svg(84, (bar ? rect(24,13,k*w,19,'#60bdb0')+`<path fill="none" stroke="currentColor" stroke-width="2" d="M${24+k*w} 4v39m-5 -6l5 6 5 -6"/>` : '')+
    rect(24,49,272,1)+range(count+1).map(i=>rect(24+i*w,44,1,12)+
      (bar ? (i===0 || i===count ? label(24+i*w,75,i?b:a) : '') : (i*a%b===0 ? label(24+i*w,75,i*a/b) : ''))).join(''));
}

// Optional practice only. Paper prompts work without the interactive controls.
function practiceLab(skill,t) {
  const specs = {
    S03: [17,t('Số hạt trong nhóm bị che','Counters in the hidden group'),
      t('Hàng trên có 8 hạt và 5 hạt. Hàng dưới có một nhóm bị che và 4 hạt. Điều chỉnh nhóm bị che để hai hàng bằng nhau.','The top row has 8 counters and 5 more. The bottom has a hidden group and 4 counters. Adjust the hidden group to match the rows.')],
    S04: [2,t('Cách cắt dây','Cutting pattern'),
      t('Chuyển giữa ba cách cắt. So đầu mút của ba đoạn và kiểm tra tổng chiều dài.','Try the three cuts. Compare the ends of the pieces and check their total length.')],
    S05: [12,t('Số bước từ 0','Steps from zero'),
      t('Đi từng khoảng bằng nhau. Theo dõi vị trí tại bước ngay trước và ngay sau số 1.','Move one interval at a time. Compare the positions just before and just after 1.')],
    S06: [3,t('Số nhóm đã chọn','Groups chosen'),
      t('Có 15 thẻ xếp thành 3 nhóm bằng nhau. Thử lấy từng nhóm. Mỗi lần thêm bao nhiêu thẻ?','There are 15 cards in 3 equal groups. Choose one group at a time. How many cards does each group add?')],
    S07: [3,t('Số phần ba','Number of thirds'),
      t('Dải trên có 8 trong 12 ô được tô. Tô từng phần ba ở dải dưới để hai phần đã tô dài bằng nhau.','The top strip has 8 of its 12 cells shaded. Shade thirds below to match the shaded length above.')],
    S08: [3,t('Bước ghép','Joining step'),
      t('Dự đoán độ dài khi ghép hai đoạn. Chia cả hai dải thành các phần sáu, rồi ghép các đoạn đã đánh dấu.','Predict the combined length. Divide both strips into sixths, then join the marked lengths.')],
    S09: [10,t('Số ô thêm','Extra cells'),
      t('Mỗi bảng có 100 ô và đã tô 7 hàng. Thêm ô vào bảng bên trái để được 0,75. Lúc nào hai bảng có số ô đã tô bằng nhau?','Each grid has 100 cells with 7 rows shaded. Add cells on the left to reach 0.75. When do the shaded counts match?')],
    S10: [5,t('Số phần giảm','Parts off'),
      t('Cả thanh là 120 000 đồng, chia 5 phần bằng nhau. Gạch từng phần cho tới khi mức giảm là 20%. Mỗi phần ứng với bao nhiêu đồng?','The bar represents 120 000 dong in 5 equal parts. Cross out parts until the discount is 20%. How much is each part worth?')],
    S16: [5,t('Số khoảng','Intervals'),
      t('Bắt đầu ở 20. Dự đoán mỗi bước tăng bao nhiêu, rồi đưa mũi tên qua từng khoảng đến đầu thanh.','Start at 20. Predict the size of one step, then move the arrow one interval at a time to the end of the bar.')],
    S17: [3,t('Mốc đầu trục','Baseline'),
      t('Đổi mốc đầu từ 0 qua 50, 80 và 90. So chiều cao hai cột sau mỗi lần đổi. Hai giá trị trong bảng có đổi không?','Move the baseline from 0 to 50, 80 and 90. Compare the bar heights each time. Do the two values in the table change?')],
    S20: [3,t('Bước giải','Solution step'),
      t('Trước mỗi bước, dự đoán phép toán cần làm ở cả hai vế. Ở bước cuối, thay x vào phương trình ban đầu.','Before each step, predict the operation to apply to both sides. The last step checks the solution.')],
    S21: [8,t('Giá trị x','Value of x'),
      t('Tăng x từ 0. So chi phí A, B ở từng bước. Tìm lần đầu A rẻ hơn và kiểm tra lại bước trước.','Increase x from 0. Compare the two costs each time. Find the first time A is cheaper, then check the previous step.')]
  };
  const spec=specs[skill.id];
  if (!spec) return '';
  const [max,name,desc]=spec;
  const id='model-'+skill.id;
  return `<div class="c-lab" data-skill="${skill.id}" hidden>
    <button type="button" data-lab aria-controls="${id}" aria-expanded="false">${t('Thử với mô hình','Explore a model')}</button>
    <div id="${id}" class="c-sim" hidden><p>${desc}</p>
      <div class="c-view" aria-hidden="true"></div>
      <div class="c-controls">
        <button type="button" data-step="-1" aria-label="${t('Lùi một bước','Step back')}">−</button>
        <label>${name}<input type="range" value="0" min="0" max="${max}" step="1"></label>
        <button type="button" data-step="1" aria-label="${t('Tiến một bước','Step forward')}">+</button>
      </div>
      <output aria-live="polite"></output>
    </div></div>`;
}

function render(lang, lessonUrl) {
  const vi = lang === 'vi', l = vi ? 0 : 1;
  const t = (v,e)=> vi ? v : e;
  const title = t('12 kỹ năng Toán','12 maths skills');
  const intro = t('Chọn một kỹ năng. Tự làm A, luyện cùng bạn ở B, rồi thử C sau 9–11 ngày.','Pick a skill. Try A alone, practise B together, then try C after 9–11 days.');
  const names = [t('Đầu vào','First try'), t('Luyện tập','Practice'), t('Vận dụng','Apply later')];
  const print = t('In phiếu','Print task');
  const guide = t('Hướng dẫn giáo viên và đáp án','Teacher guide and answers');
  const reason = {
    S03:t('Thay số em chọn và cho biết mỗi vế bằng bao nhiêu.','Substitute your choice and give the value of each side.'),
    S04:t('Kiểm tra cả tổng và độ lớn của từng phần.','Check both the total and the size of each share.'),
    S05:t('Nêu độ dài mỗi khoảng.','State the length of one interval.'),
    S06:t('Chỉ ra toàn thể và giá trị của một phần.','Identify the whole and one share.'),
    S07:t('Chỉ ra vì sao hai phân số có cùng giá trị.','Show why the fractions have the same value.'),
    S08:t('Cho biết em đã đếm theo những phần bằng nhau nào.','Identify the equal-sized parts you counted.'),
    S09:t('Nêu giá trị từng hàng hoặc dùng cùng một đơn vị để so sánh.','Compare place values or use a common unit.'),
    S10:t('Nêu cả khoản tiết kiệm và số tiền trả.','State both the saving and the final price.'),
    S16:t('Ghi mốc đầu và giá trị mỗi khoảng.','Give the starting value and step size.'),
    S17:t('Ghi rõ đại lượng nào ở tử và ở mẫu của mỗi tỉ số.','Identify the numerator and denominator of each ratio.'),
    S20:t('Ghi phép tính ở cả hai vế.','Show the operation on both sides.'),
    S21:t('Giải bất phương trình rồi kiểm tra hai giá trị liên tiếp.','Solve the inequality and check consecutive values.')
  };
  const signName = {'<':t('bé hơn','less than'),'>':t('lớn hơn','greater than'),'=':t('bằng','equal to')};
  const list = skills.map(s=>`<a href="#${s.id}"><b>${s.id}</b> ${esc(s.title[l])}</a>`).join('');
  const sheet = (s,i) => {
    const head = s.id+' · '+esc(s.title[l]);
    const items = s.items.map((q,j)=>{
      const id = s.id+'-'+'ABC'[j], stage = 'ABC'[j]+' · '+names[j];
      const order = [[0,1,2],[1,0,2],[1,2,0]][[1,2,0,0,2,1,2,1,0,1,0,2,2,2,1,0,1,0,1,0,2,0,2,1,2,1,0,1,2,0,0,1,2,2,0,1][3*i+j]];
      const choices = order.map(m=>`<label><input type="radio" name="${id}" value="${m}"${s.id==='S09' ? ' aria-label="'+signName[q.choices[m]]+'"' : ''}${q.feedback && m ? ' data-feedback="'+esc(stackWords(esc(q.feedback[m-1][l])))+'"' : ''} required> <span>${esc(q.choices[m])}</span></label>`).join('');
      return `<details class="c-task" id="${id}"><summary>${stage}</summary>
        <div class="c-printable"><h3 class="c-paper">Lemonmath 1.3 · ${head} · ${stage}</h3>
        <fieldset><legend${q.q[l].includes('□') ? ' aria-label="'+esc(q.q[l].replace('□',t('ô trống','blank')))+'"' : ''}>${esc(q.q[l])}</legend>${diagram(q.chart,t)}
        <div class="c-options">${choices}</div></fieldset>
        <p>${t('Giải thích bằng lời, phép tính hoặc hình vẽ.','Explain with words, working or a drawing.')} ${reason[s.id]||''}</p>
        ${j===1 ? practiceLab(s,t) : ''}
        <div class="c-paper c-space"></div>
        <div class="c-actions"><button type="button" data-check>${t('Kiểm tra lựa chọn','Check choice')}</button>
        <button type="button" data-print>${print} ${'ABC'[j]}</button>
        <button type="button" data-reset>${t('Làm lại','Reset')}</button></div>
        <div role="status" aria-live="polite"></div></div>${j===1 && lessonUrl ? renderVideo(lang,s) : ''}</details>`;
    }).join('');
    const keys = s.items.map((q,j)=>`<li><b>${'ABC'[j]} · ${esc(q.choices[0])}</b> — ${esc(q.why[l])}</li>`).join('');
    return `<section id="${s.id}" tabindex="-1"><h2>${head}</h2>${items}
      <details class="c-guide"><summary>${guide}</summary><div class="c-printable">
      <h3 class="c-paper">1.3 · ${head} · ${guide}</h3>
      <p>${t('Cho làm A độc lập trong 3 phút. Dùng 7 phút cho B. Sau 9–11 ngày, cho làm C trong 3 phút, không gợi ý.','Allow 3 minutes for A alone. Spend 7 minutes on B. After 9–11 days allow 3 minutes for C without hints.')}</p>
      <p>${s.teach[l]}</p><p><b>${t('Gợi ý khi luyện','Practice hint')}</b> · ${s.hint[l]}</p>
      <ul>${keys}</ul><p>${t('Chấm riêng A và C. 0 điểm nếu sai, 1 nếu đúng nhưng chưa giải thích đủ, 2 nếu đúng và lập luận đủ như lời giải hoặc cách tương đương. Ghi riêng lượt thiếu, có trợ giúp hoặc đã thấy đáp án.','Score A and C separately. Give 0 for incorrect, 1 for correct with incomplete reasoning, 2 for correct with complete reasoning as above or an equivalent method. Flag missing, assisted or previously exposed attempts separately.')}</p>
      <p><b>${t('Hỏi ở nhà sau khi luyện','At home after practice')}</b> · ${s.home[l]}</p>
      <button type="button" data-print>${t('In hướng dẫn','Print guide')}</button></div></details>
      <div class="c-end">${lessonUrl ? '<a href="'+lessonUrl(s)+'">'+t('Xem bài học','Open lesson')+'</a>':''}<a href="#c-top">↑ ${title}</a></div></section>`;
  };
  return {title,description:intro,body:`<article class="core12" id="c-top">
    <small>LEMONMATH &nbsp; / &nbsp; ${t('THỬ NGHIỆM','PILOT')} &nbsp; 1.3</small>
    <h1>${title}</h1><p>${intro}</p>
    <nav aria-label="${title}">${list}</nav>
    <aside>${t('Máy chỉ kiểm tra lựa chọn. Hãy trình bày cách làm trước khi xem kết quả. Khi đánh giá trên lớp, giáo viên in riêng từng phiếu và giữ lại C.','Only the selected answer is checked. Explain first. For classroom assessment, print separate tasks and hold C back.')}
    ${lessonUrl ? '<p><a href="offline/" download="Lemonmath-'+lang+'.html">'+t('Tải bản ngoại tuyến','Download offline edition')+'</a></p>':''}
    <noscript>${t('Bật JavaScript để kiểm tra và in từng phiếu.','Enable JavaScript to check choices and print individual tasks.')}</noscript></aside>
    ${skills.map(sheet).join('')}</article>`};
}

function offline(lang) {
  const {title,body}=render(lang);
  const asset = ext => fs.readFileSync(path.join(__dirname,'../assets/core-skills.'+ext),'utf8');
  // printed sheets carry the QR footer of the online page (works offline: the footer is inside this file)
  const footer = require('./print-footer').printFooter('https://lemonmath.com/' + dir(lang) + '/', lang);
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} · Lemonmath</title><style>body{margin:0;padding:16px;background:#f8faf8;color:#183531;font:17px/1.55 system-ui}${asset('css')}${fractionCss()}${footer.css}</style></head><body>${body}${footer.html}<script>${asset('js')}</script></body></html>`;
}
function write({lang,lessons,lessonDir,relDir,other,put,shell}) {
  const d=dir(lang), alt=dir(other(lang));
  const page=render(lang,s=>{
    const found=lessons.filter(ls=>ls.id===s.lesson);
    if(found.length!==1) throw Error('Expected one lesson for '+s.id+' but found '+found.length);
    return relDir(d,lessonDir(lang,found[0]));
  });
  put(lang,d,alt,shell({...page,lang,dir:d,altDir:alt,noindex:true,wide:true,
    styles:['assets/core-skills.css','assets/skill-video/player.css'],scripts:['assets/core-skills.js','assets/skill-video/player.js']}),null,true);
  put(lang,d+'/offline',alt+'/offline',offline(lang),null,true);
}
module.exports={dir,link,write,offline,lessonVideo};
