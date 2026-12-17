'use strict';

const { esc } = require('../render');
const diagram = require('./diagrams.cjs');
const ids = require('./ids.json');
const primary = require('./lab-primary.cjs');
const middle = require('./lab-middle.cjs');
const secondary = require('./lab-secondary.cjs');
const early11 = require('./lab-m11.cjs');
const late11 = require('./upper11.cjs');
const final = require('./upper12.cjs');
const byLesson = new Map();
// Stable slots keep a reordered curriculum from changing the activities for a lesson.
ids.forEach((group, g) => group.forEach((id, i) => byLesson.set(id, [g+1, i])));

function cases(id) {
  const [g,i] = byLesson.get(id);
  const pair = g <= 3 || g === 10 ? primary(g,i,id) :
    g <= 6 ? middle(g,i,id) : g <= 9 ? secondary(g,i,id) :
    g === 11 ? (i < 17 ? early11(i) : late11(i)) : final(i);
  if (pair.length !== 2) throw new Error('Missing experiments for '+id);
  return pair;
}

function lab(item, k) {
  const family = item.frames.map(f=>f.drawing);
  const drawings = item.frames.map((frame,i)=>{
    const notes = frame.steps.map(s=>`<li>${esc(s)}</li>`).join('');
    return `<div class="lm-frame" data-setting="${i}">
      <figure>${diagram(frame.drawing,family)}
        <figcaption><strong>${esc(frame.label)}</strong> · ${esc(frame.caption)}</figcaption>
      </figure>
      <details class="lm-reason"><summary>Khám phá từng bước</summary>
        <ol>${notes}</ol>
      </details>
    </div>`;
  });
  const controls = item.frames.map((frame,i)=>`<label><input type="radio" name="sim-${k}" value="${i}"${i?'':' checked'}><span>${esc(frame.label)}</span></label>`);
  return `<details class="lm-demo">
    <summary><b aria-hidden="true">${k+1}</b> ${esc(item.title)}</summary>
    <div class="lm-desk">
      <p class="lm-problem">${esc(item.question)}</p>
      <noscript><p>Mỗi hình dưới đây ứng với một lựa chọn. Em mở phần dưới hình để xem cách làm.</p></noscript>
      <fieldset hidden><legend>${esc(item.control)}</legend>${controls.join('')}</fieldset>
      <div class="lm-scenes">${drawings.join('')}</div>
      <p class="lm-notice sr" role="status"></p>
    </div>
  </details>`;
}

function render(id) {
  return `<section id="mo-phong" class="lm-explore" aria-labelledby="lm-explore-title" tabindex="-1">
    <h2 id="lm-explore-title">Em thử thay đổi xem!</h2>
    <p>Chọn một câu chuyện. Đoán kết quả rồi đổi số liệu để xem hình thay đổi ra sao.</p>
    ${cases(id).map(lab).join('')}
    <small>Hình minh họa có thể được thu nhỏ hoặc phóng to. Em dùng số liệu trong bài để tính nhé.</small>
  </section>`;
}

module.exports = { cases, render };
