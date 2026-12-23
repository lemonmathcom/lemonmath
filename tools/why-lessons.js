'use strict';

const { esc } = require('./render');
const stories = require('../data/why-lessons.json');

function show(lang, lesson, chapterUrl, withLabs = true) {
  const vi = lang === 'vi';
  const story = stories[lesson.id]?.[lang];
  if (!story || story.length < 6) throw new Error('Missing worked story: ' + lang + '/' + lesson.id);
  const [question, hint, ...steps] = story.map(esc);
  const result = steps.pop();
  return `<section class="wl" id="wl-thuc-te" tabindex="-1" aria-labelledby="wl-title">
    <h2 id="wl-title">${vi ? 'Học bài này để làm gì?' : 'Why learn this?'}</h2>
    <p class="wl-question">${question}</p>
    <p class="wl-note">${vi ? 'Em thử đoán nhé. Học xong, em có thể quay lại để kiểm tra.' : 'Take a guess. You can come back after the lesson to check.'}</p>
    ${withLabs ? (vi ? '<a href="#mo-phong">Thử 2 mô phỏng có hình ↓</a>' : '<a href="#simulations">Try two interactive examples ↓</a>') : ''}
    <details><summary>${vi ? 'Gợi ý' : 'Hint'}</summary><p>${hint}</p></details>
    <details class="wl-work">
      <summary>${vi ? 'Cùng làm từng bước' : 'Step-by-step solution'}</summary>
      <ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>
      <p class="wl-result">${result}</p>
      <a href="${esc(chapterUrl)}#thuc-te">${vi ? 'Khám phá thêm tình huống trong chương' : 'More real-life problems in this chapter'} →</a>
    </details>
  </section>`;
}

function menu(lang, lessons, url) {
  if (!lessons.length) return '';
  return `<details class="wc-story wc-lessons">
    <summary>${lang === 'vi' ? 'Ứng dụng của từng bài học' : 'Everyday uses of each lesson'}</summary>
    <ol>${lessons.map(ls => `<li><a href="${esc(url(ls))}#wl-thuc-te">${esc(ls[lang])}</a></li>`).join('')}</ol>
  </details>`;
}

module.exports = { show, menu };
