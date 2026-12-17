'use strict';
const cases = require('../data/spot-error.json');
const dir = lang => lang === 'vi' ? 'vi/tim-buoc-sai' : 'spot-the-error';
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function render(lang, lessonUrl, notebook) {
  const vi = lang === 'vi';
  const t = (v,e) => vi ? v : e;
  const title = t('Tìm bước sai', 'Spot the error');
  const description = t('Thử tìm dòng sai đầu tiên trong một lời giải, giải thích vì sao rồi tự làm bài mới. Có phiếu in cho từng lớp từ 1 đến 12.',
    'Find the first mistake in a worked example, explain why and try a different problem. Printable tasks for grades 1 to 12.');
  const label = n => t('Lớp ', 'Grade ') + n;
  const options = cases.map(({ grade, [lang]: c }) =>
    `<option value="g${grade}">${label(grade)} · ${escape(c.title)}</option>`).join('');
  const sheet = (item) => {
    const {grade, step, [lang]: c} = item;
    const e = escape;
    const choices = (values, answer) => values.map((value, i) =>
      `<button type="button"${i === answer ? ' data-key' : ''}>${e(value)}</button>`).join('');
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
    return `<section class="se-sheet" data-grade="g${grade}">
      <h2>${label(grade)} · ${e(c.title)}</h2>
      <div class="se-live">
        ${round(0, t('1. Dòng nào sai đầu tiên?', '1. Which is the first incorrect line?'), c.question, choices(c.steps, step - 1), c.check)}
        ${round(1, t('2. Vì sao?', '2. Why?'), t('Chọn lời giải thích đúng.', 'Choose the correct explanation.'), mix(c.reasons, item.reasonPos), c.fix)}
        ${round(2, t('3. Tự làm bài mới', '3. Try another problem'), c.next, mix(item.answers, item.answerPos), c.solution)}
        <div class="se-result" hidden>
          <h3 tabindex="-1">${t('Nhìn lại cách làm', 'Review your work')}</h3>
          <p data-record></p>
          <p><b>${t('Bố mẹ có thể hỏi', 'A question for home')}</b> · ${e(c.home)}</p>
          <p>${t('Sau vài ngày, nhờ người khác đổi số và thử lại trên giấy. Hãy nói vì sao em chọn cách làm đó.', 'In a few days, ask someone to change the numbers and try again on paper. Explain your reasoning.')}</p>
          <button type="button" class="btn btn-outline" data-reset>${t('Làm lại', 'Try again')}</button>
        </div>
        <p><a href="${e(lessonUrl(item))}">${t('Ôn bài', 'Review')} · ${e(c.title)} →</a></p>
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
  return {title, description, body:`<article class="spot">
    <h1>${title}</h1>
    <p class="se-intro">${t('Một lời giải nghe có lý vẫn có thể sai. Hãy kiểm tra từng dòng của ví dụ do Lemonmath soạn.', 'A convincing answer can still be wrong. Check each line of this example written by Lemonmath.')}</p>
    <div class="se-tools">
      <label>${t('Chọn lớp', 'Choose a grade')}<select>${options}</select></label>
      <button type="button" class="btn btn-outline" data-share>${t('Chép liên kết', 'Copy link')}</button>
      <button type="button" class="btn btn-outline" data-print>${t('In phiếu', 'Print worksheet')}</button>
    </div>
    <div class="se-share" role="status"></div>
    <noscript>${t('Bật JavaScript để chọn lớp và nhận phản hồi. Em cũng có thể làm các bài dưới đây trên giấy.', 'Enable JavaScript to choose a grade and get feedback, or work through the tasks below on paper.')}</noscript>
    ${cases.map(sheet).join('')}
    <aside>
      <p>${t('Thầy cô có thể gửi liên kết lớp hoặc in phiếu không kèm đáp án. Cho cả lớp tự chọn dòng sai, trao đổi theo cặp rồi làm riêng câu mới.', 'Share the grade link or print the worksheet without answers. Ask the class to find the error individually, discuss in pairs, then solve the new problem alone.')}</p>
      <p>${t('Bài này chỉ kiểm tra lựa chọn, không lưu điểm hay gửi kết quả cho ai. Để ôn các câu trắc nghiệm em đã làm sai trong bài học, mở', 'This activity checks choices only. It does not save scores or send results. For missed quiz questions from your lessons, open the')} <a href="${escape(notebook)}">${t('Sổ lỗi sai', 'mistake notebook')}</a>.</p>
    </aside>
  </article>`};
}
module.exports = {dir,render};
