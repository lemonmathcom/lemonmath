'use strict';
const cases = require('../data/spot-error.json');
const extra = require('../data/spot-topics.json');
const grades = require('../data/curriculum.json').grades;
const key = (n, id) => id.startsWith('g'+n+'-') ? id : 'g'+n+'-'+id;
function topics(g) {
  const all = [cases[g.n-1], ...extra.filter(item => item.grade === g.n)];
  if (all.length !== g.chapters.length) throw Error('Missing activities for grade ' + g.n);
  return g.chapters.map((ch,i) => {
    const matches = all.filter(item => ch.lessons.some(l => l.id === item.lesson));
    if (matches.length !== 1) throw Error('Check activity for ' + ch.id);
    const item = matches[0];
    return {...item, chapter:ch.id, name:ch, num:i+1, hash:key(g.n,ch.id), pilot:item === all[0]};
  });
}
const dir = lang => lang === 'vi' ? 'vi/tim-buoc-sai' : 'spot-the-error';
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function render(lang, lessonUrl, notebook, savePack) {
  const vi = lang === 'vi';
  const t = (v,e) => vi ? v : e;
  const title = t('Tìm bước sai', 'Spot the error');
  const description = t('Thử tìm dòng sai đầu tiên trong một lời giải, giải thích vì sao rồi tự làm bài mới. Có phiếu in cho 121 chủ đề từ lớp 1 đến lớp 12.',
    'Find the first mistake in a worked example, explain why and try a different problem. Printable tasks for 121 topics in grades 1 to 12.');
  const label = n => t('Lớp ', 'Grade ') + n;
  const catalog = grades.map(topics);
  const sheet = (item) => {
    const {grade, step, [lang]: c} = item;
    // Draw the vector arrow separately. Combining arrows can erase the letter in printed PDFs.
    const e = vi && item.lesson === 'vectors-in-coordinates'
      ? s => escape(s).replace(/(?<!\p{L})([uv])(?!\p{L})/gu, '<b class="se-vector">$1</b>') : escape;
    const choices = (values, answer) => values.map((value, i) =>
      `<button type="button"${i === answer ? ' data-key' : ''}><span>${e(value)}</span></button>`).join('');
    const mix = (values, position) => {
      const [correct, ...rest] = values;
      rest.splice(position, 0, correct);
      return choices(rest, position);
    };
    const round = (id, heading, prompt, buttons, solution) =>
      `<section class="se-round" data-round="${id}"${id ? ' hidden' : ''}>
        <h3 tabindex="-1">${heading}</h3>
        <p class="se-question">${e(prompt)}</p>
        <div class="se-options">${buttons}</div>
        <p class="se-note" role="status"></p>
        <p class="se-solution" hidden>${e(solution)}</p>
      </section>`;
    return `<section class="se-sheet" data-grade="g${grade}" data-topic="${item.hash}">
      <h2>${label(grade)} · ${e(c.title)}</h2>
      <div class="se-live">
        ${round(0, t('1. Dòng nào sai đầu tiên?', '1. Which is the first incorrect line?'), c.question, choices(c.steps, step - 1), c.check)}
        ${round(1, t('2. Vì sao?', '2. Why?'), t('Chọn lời giải thích đúng.', 'Choose the correct explanation.'), mix(c.reasons, item.reasonPos), c.fix)}
        ${round(2, t('3. Tự làm bài mới', '3. Try another problem'), c.next, mix(item.answers.map(n => vi ? n.replace('.', ',') : n), item.answerPos), c.solution)}
        <div class="se-result" hidden>
          <h3 tabindex="-1">${t('Nhìn lại cách làm', 'Review your work')}</h3>
          <p data-record></p>
          <p><b>${t('Bố mẹ có thể hỏi', 'A question for home')}</b> · ${e(c.home)}</p>
          <p>${t('Sau vài ngày, nhờ người khác đổi số và thử lại trên giấy. Hãy nói vì sao em chọn cách làm đó.', 'In a few days, ask someone to change the numbers and try again on paper. Explain your reasoning.')}</p>
          <button type="button" class="btn btn-outline" data-next>${t('Chủ đề tiếp theo', 'Next topic')} →</button>
          <button type="button" class="btn btn-outline" data-reset>${t('Làm lại', 'Try again')}</button>
        </div>
        <p><a href="${escape(lessonUrl(item))}">${t('Ôn bài', 'Review')} · ${e(item.name.lessons.find(l=>l.id===item.lesson)[lang])} →</a></p>
      </div>
      <div class="se-paper">
        <p>${e(c.question)}</p><ol>${c.steps.map(s=>'<li>'+e(s)+'</li>').join('')}</ol>
        <h3>${t('Khoanh dòng sai đầu tiên. Giải thích và sửa lại.', 'Circle the first incorrect line. Explain and correct it.')}</h3>
        <div class="se-lines"></div>
        <h3>${t('Tự làm bài mới', 'New problem')}</h3><p>${e(c.next)}</p>
        <div class="se-lines"></div>
      </div>
    </section>`;
  };
  const options = catalog.map(items => {
    const n = items[0].grade;
    const file = savePack(n, items.filter(item => !item.pilot).map(sheet).join(''));
    return `<option value="g${n}" data-pack="${escape(file)}">${label(n)} · ${items.length} ${t('chủ đề','topics')}</option>`;
  }).join('');
  const index = catalog.map(items => `<template data-index="g${items[0].grade}">` +
    items.map(x => `<option value="${x.hash}"${x.pilot?' selected':''}>${x.num}. ${escape(x.name[lang])}</option>`).join('') + '</template>').join('');
  return {title, description, body:`<article class="spot">
    <h1>${title}</h1>
    <p class="se-intro">${t('Chọn một trong 121 chủ đề. Tìm dòng sai đầu tiên, giải thích rồi thử một bài mới.', 'Choose from 121 topics. Find the first incorrect line, explain why and try another problem.')}</p>
    <div class="se-tools">
      <label>${t('Chọn lớp', 'Choose a grade')}<select>${options}</select></label>
      <label>${t('Chọn chủ đề','Choose a topic')}<select data-topics></select></label>
      ${index}
      <button type="button" class="btn btn-outline" data-share>${t('Chép liên kết', 'Copy link')}</button>
      <button type="button" class="btn btn-outline" data-print>${t('In phiếu', 'Print worksheet')}</button>
    </div>
    <div class="se-share" role="status"></div>
    <noscript>${t('Bật JavaScript để chọn lớp và nhận phản hồi. Em cũng có thể làm các bài dưới đây trên giấy.', 'Enable JavaScript to choose a grade and get feedback, or work through the tasks below on paper.')}</noscript>
    <p role="status" data-loading hidden></p><button type="button" data-reload hidden>${t("Tải lại chủ đề","Reload topic")}</button>
    ${catalog.map(items=>sheet(items.find(x=>x.pilot))).join('')}<div data-extra></div>
    <aside>
      <p>${t('Thầy cô có thể gửi liên kết chủ đề hoặc in phiếu không kèm đáp án. Cho cả lớp tự chọn dòng sai, trao đổi theo cặp rồi làm riêng câu mới.', 'Share the topic link or print the worksheet without answers. Ask the class to find the error individually, discuss in pairs, then solve the new problem alone.')}</p>
      <p>${t('Bài này chỉ kiểm tra lựa chọn, không lưu điểm hay gửi kết quả cho ai. Để ôn các câu trắc nghiệm em đã làm sai trong bài học, mở', 'This activity checks choices only. It does not save scores or send results. For missed quiz questions from your lessons, open the')} <a href="${escape(notebook)}">${t('Sổ lỗi sai', 'mistake notebook')}</a>.</p>
    </aside>
  </article>`};
}
module.exports = {dir,render,topics,key};
