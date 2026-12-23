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

function englishPair(g, i, id) {
  if (g <= 3 || g === 10) return require('./en/lab-primary.cjs')(g, i, id);
  if (g <= 6) return require('./en/lab-m' + g + '.cjs')(i);
  if (g <= 9) return require('./en/lab-s' + g + '.cjs')[id]();
  if (g === 11) return i < 17 ? require('./en/lab-m11.cjs')(i) : require('./en/upper11.cjs')(i);
  return require('./en/upper12.cjs')(i);
}

// Keep the original geometry for both languages. Only three drawing formats
// include language-specific labels. Reject accidental numeric changes at build time.
function geometry(d) {
  if (d[0] === 'bars') return d.slice(0,2);
  if (d[0] === 'flow') return ['flow', d[1].length];
  if (d[0] === 'svg') return ['svg', d[1].replace(/<g class="fr-label"[\s\S]*?<\/g>/g, '').replace(/<text[\s\S]*?<\/text>/g, '')];
  return d;
}

const openings = require('./openings.json');
function withOpening(id, pair, lang) {
  if (!openings[id]) return pair;
  return pair.map((item, k) => ({
    ...item,
    question: openings[id][k][lang] + ' ' + item.question
  }));
}

function cases(id, lang = 'vi') {
  const [g,i] = byLesson.get(id);
  const pair = g <= 3 || g === 10 ? primary(g,i,id) :
    g <= 6 ? middle(g,i,id) : g <= 9 ? secondary(g,i,id) :
    g === 11 ? (i < 17 ? early11(i) : late11(i)) : final(i);
  if (pair.length !== 2) throw new Error('Missing experiments for '+id);
  if (lang === 'vi') return withOpening(id, pair, lang);
  if (lang !== 'en') throw new Error('Unsupported lesson language: ' + lang);
  const translated = englishPair(g, i, id);
  if (translated.length !== pair.length) throw new Error('Missing English simulations for ' + id);
  for (const [k, item] of translated.entries()) {
    const source = pair[k].frames;
    if (item.frames.length !== source.length) throw new Error('Missing choices for ' + id);
    for (const [j, frame] of item.frames.entries()) {
      const drawing = source[j].drawing;
      if (JSON.stringify(geometry(drawing)) !== JSON.stringify(geometry(frame.drawing))) {
        throw new Error('Different diagrams for ' + id + ', story ' + k + ', option ' + j);
      }
      if (drawing[0] === 'bars') frame.drawing[1] = drawing[1];
      else if (!['svg','flow'].includes(drawing[0])) frame.drawing = drawing;
    }
  }
  return withOpening(id, translated, lang);
}

function lab(item, k, lang) {
  const vi = lang === 'vi';
  const family = item.frames.map(f=>f.drawing);
  const drawings = item.frames.map((frame,i)=>{
    const notes = frame.steps.map(s=>`<li>${esc(s)}</li>`).join('');
    return `<div class="lm-frame" data-setting="${i}">
      <figure>${diagram(frame.drawing,family,lang)}
        <figcaption><strong>${esc(frame.label)}</strong> · ${esc(frame.caption)}</figcaption>
      </figure>
      <details class="lm-reason"><summary>${vi ? 'Khám phá từng bước' : 'Work through the steps'}</summary>
        <ol>${notes}</ol>
      </details>
    </div>`;
  });
  const controls = item.frames.map((frame,i)=>`<label><input type="radio" name="sim-${k}" value="${i}"${i?'':' checked'}><span>${esc(frame.label)}</span></label>`);
  return `<details class="lm-demo">
    <summary><b aria-hidden="true">${k+1}</b> ${esc(item.title)}</summary>
    <div class="lm-desk">
      <p class="lm-problem">${esc(item.question)}</p>
      <noscript><p>${vi ? 'Mỗi hình dưới đây ứng với một lựa chọn; mở phần dưới hình để xem cách làm.' : 'Each picture shows one choice. Open the steps below it to see how to solve the problem.'}</p></noscript>
      <fieldset hidden><legend>${esc(item.control)}</legend>${controls.join('')}</fieldset>
      <div class="lm-scenes">${drawings.join('')}</div>
      <p class="lm-notice sr" role="status"></p>
    </div>
  </details>`;
}

function render(id, lang = 'vi') {
  const vi = lang === 'vi';
  // Lớp 1–5 gọi "em", lớp 6–12 gọi "bạn" (bộ chỉ dẫn văn phong, mục 6.2).
  const young = (byLesson.get(id) || [0])[0] <= 5;
  return `<section id="${vi ? 'mo-phong' : 'simulations'}" class="lm-explore" aria-labelledby="lm-explore-title" tabindex="-1">
    <h2 id="lm-explore-title">${vi ? (young ? 'Em thử thay đổi xem!' : 'Bạn thử thay đổi xem') : 'What happens if you change it?'}</h2>
    <p>${vi ? (young ? 'Em chọn một câu chuyện, đoán thử kết quả, rồi đổi số liệu để xem hình thay đổi ra sao nhé.' : 'Bạn chọn một tình huống, đoán trước kết quả, rồi đổi số liệu để xem hình thay đổi ra sao.') : 'Pick a story and guess the answer first, then change a number and watch what happens to the picture.'}</p>
    ${cases(id, lang).map((item, k) => lab(item, k, lang)).join('')}
    <small>${vi ? (young ? 'Hình có thể to hơn hoặc nhỏ hơn thật. Em dùng số liệu trong bài để tính nhé.' : 'Hình có thể được thu nhỏ hoặc phóng to so với thật, nên bạn cứ dựa vào số liệu trong bài để tính.') : 'Pictures may be larger or smaller than real life, so work from the numbers in the story.'}</small>
  </section>`;
}

// extension lessons added for learners abroad (23/12/2026) have no simulations yet
const has = (id) => byLesson.has(id);
module.exports = { cases, render, has };
