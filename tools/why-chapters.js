'use strict';

const cases = require('../data/why-chapters.json');
const { esc } = require('./render.js');

function links(lang, chapters, url) {
  const count = chapters.reduce((n, ch) => n + cases[ch.id].length, 0);
  return `<details class="wg-chapters">
    <summary>${count} ${lang === 'vi' ? 'tình huống thực tế theo chương' : 'real-life problems by chapter'}</summary>
    <ol>${chapters.map(ch => `<li><a href="${esc(url(ch))}#thuc-te">${esc(ch[lang])}</a></li>`).join('')}</ol>
  </details>`;
}

function examples(lang, ch, back, lessonMenu = '') {
  const vi = lang === 'vi';
  const n = ch.grade.n;
  const items = cases[ch.id];
  if (!items || items.length !== 2) throw new Error('Missing real-life problems for ' + ch.id);
  return `<section id="thuc-te" class="wc-examples${n <= 3 ? ' wc-young' : ''}" tabindex="-1" aria-labelledby="wc-heading">
    <h2 id="wc-heading">${vi ? 'Toán này dùng ở đâu?' : 'Where can I use this maths?'}</h2>
    <p>${vi ? 'Em chọn một câu chuyện. Thử trả lời trước nhé. Nếu chưa biết bắt đầu từ đâu, em mở “Gợi ý”.' : 'Pick a story and try to answer first. Open the hint if you need help getting started.'}</p>
    ${items.map((item, i) => {
      const [title, question, hint, ...steps] = item[lang].map(esc);
      const takeaway = steps.pop();
      return `<details class="wc-story">
        <summary>${i + 1}. ${title}</summary>
        <p>${question}</p>
        <details><summary>${vi ? 'Gợi ý' : 'Hint'}</summary><p>${hint}</p></details>
        <details><summary>${vi ? 'Cùng làm từng bước' : 'Work through it step by step'}</summary>
          <ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>
          <p class="wc-result">${takeaway}</p>
        </details>
      </details>`;
    }).join('')}
    ${lessonMenu}
    <a href="${esc(back)}">${vi ? 'Xem thêm câu chuyện Toán lớp ' : 'More maths stories for grade '}${n} →</a>
  </section>`;
}

module.exports = { links, examples };
