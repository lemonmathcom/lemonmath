'use strict';

const { createHash } = require('node:crypto');
const corrections = require('../data/lesson-mini-test-corrections.json');

const { parseQuiz, LEVELS, render } = require('./render.js');
const { generateLesson, generateAdvancedLesson, hash, rng } = require('./question-gen.js');
const { asksForParameterM } = require('./parameter-m-filter.js');

const LABELS = {
  vi: { heading: 'Mini test luyện thêm', similar: 'Đề tương tự', harder: 'Đề nâng cao' },
  en: { heading: 'Extra mini tests', similar: 'Similar test', harder: 'Harder test' }
};
const CONTEXT = /câu (hỏi )?(trên|trước|\d)|(bảng|hình|dữ liệu|đề bài) (ở )?(trên|trước)|previous (question|part)|(?:data|table|figure|graph|diagram) (?:shown )?above|question \d|same (data|table|situation)/i;
const COUNT = 3;
const MIN_FRESH = 2;
const EXTRA_EN = {
  'g12/grouped-range-iqr': [{
    type: 'sa', lv: ['VD'], opts: [], key: '20',
    q: 'A grouped data set has 20 observations. The intervals $[0,10)$, $[10,20)$, $[20,30)$, $[30,40)$ and $[40,50)$ have frequencies $2,6,4,6,2$, respectively. Estimate the interquartile range by linear interpolation.',
    expl: 'The first quartile is at position $20/4=5$, so $Q_1=10+10(5-2)/6=15$. The third quartile is at position $3\\cdot20/4=15$, so $Q_3=30+10(15-12)/6=35$. The interquartile range is $35-15=20$.'
  }, {
    type: 'mc', lv: ['NB'], key: 'C',
    q: 'The lowest and highest nonempty classes in a grouped data set are $[12,17)$ and $[37,42)$. What is the range calculated from the class boundaries?',
    opts: ['$20$', '$25$', '$30$', '$54$'],
    expl: 'Subtract the lower boundary of the lowest class from the upper boundary of the highest class. This gives $42-12=30$.'
  }]
};

function level(item) {
  // A mixed true/false question still asks the learner to solve its hardest statement.
  const rank = Math.max(0, ...item.lv.map((tag) => LEVELS.indexOf(tag)));
  return rank * 2 + (item.type === 'sa' ? 1 : 0);
}

function usable(item) {
  if (!item.q || CONTEXT.test(item.q) ||
      asksForParameterM(item.q + ' ' + (item.opts || []).join(' '))) return false;
  if (item.type === 'sa') return /^-?\d+(?:[.,]\d+)?$/.test(item.key) && item.key.length <= 8;
  return item.opts.length === 4 && (item.type === 'mc' ? /^[A-D]$/ : /^[TF]{4}$/).test(item.key);
}

function selectMiniTests(body, lessonKey, lang) {
  const quizzes = body.replace(/\r\n?/g, '\n').matchAll(/^:::quiz[ \t]*[^\n]*\n([\s\S]*?)^:::[ \t]*$/gm);
  const original = [...quizzes].flatMap((box) => parseQuiz(box[1])).filter(usable);
  if (original.length < COUNT) return null;

  // The question generators currently provide Vietnamese text. Both locales have authored questions.
  const generated = lang === 'vi' ? [
    ...generateLesson(lessonKey, 12),
    ...generateAdvancedLesson(lessonKey, 'VD', 6),
    ...generateAdvancedLesson(lessonKey, 'VDC', 6)
  ].map((item) => ({ ...item, lv: [item.level], generated: true })).filter(usable) : EXTRA_EN[lessonKey] || [];
  const next = rng(hash(lessonKey + '|' + lang));
  // The lesson's own quiz questions are already on the page, so the extra tests only use questions the learner has
  // not met yet (16/12/2026: a "similar test" that repeated the mini test word for word taught nothing new). The
  // lesson's questions still set the target levels. A test with fewer than MIN_FRESH new questions is left out.
  const seen = new Set(original.map((item) => item.q.replace(/\s+/g, ' ')));
  const pool = [...new Map(generated.map((item) => [item.q.replace(/\s+/g, ' '), item])).values()]
    .filter((item) => !seen.has(item.q.replace(/\s+/g, ' ')))
    .map((item) => ({ ...item, level: level(item), tie: next() }));

  const harder = pool.slice().sort((a, b) => b.level - a.level || a.tie - b.tie).slice(0, COUNT);
  const targets = original.map(level).sort((a, b) => a - b);
  const similar = [];
  for (let i = 0; i < COUNT; i++) {
    const target = targets[Math.floor((i + 0.5) * targets.length / COUNT)];
    const available = pool.filter((item) => !similar.includes(item) && !harder.includes(item));
    if (!available.length) break;
    const compare = (a, b) => Math.abs(a.level - target) - Math.abs(b.level - target) || a.tie - b.tie;
    similar.push(available.sort(compare)[0]);
  }
  const tests = {};
  if (similar.length >= MIN_FRESH) tests.similar = similar;
  if (harder.length >= MIN_FRESH) tests.harder = harder;
  if (!Object.keys(tests).length) return null;
  const reviewed = corrections[lang + '/' + lessonKey];
  if (!reviewed) return tests;
  // Identify the question by its original content so edits cannot move to a
  // different question when the mini tests are reordered.
  const applyCorrection = (item) => {
    const original = JSON.stringify([item.q, item.opts, item.key]);
    const fingerprint = createHash('sha256').update(original).digest('hex');
    return { ...item, ...reviewed[fingerprint] };
  };
  return Object.fromEntries(Object.entries(tests).map(([kind, items]) => [kind, items.map(applyCorrection)]));
}

function quizMarkdown(items) {
  return ':::quiz\n' + items.map((item) => {
    const letters = item.type === 'tf' ? 'abcd' : 'ABCD';
    const options = item.opts.map((opt, i) => letters[i] + (item.type === 'tf' ? ') ' : '. ') + opt);
    return ['::' + [item.type, ...item.lv].join(' '), item.q, ...options, '::key ' + item.key, item.expl].join('\n');
  }).join('\n\n') + '\n:::\n';
}

function renderMiniTests(body, lessonKey, opts) {
  const tests = selectMiniTests(body, lessonKey, opts.lang);
  if (!tests) return null;
  const label = LABELS[opts.lang];
  const parts = Object.entries(tests).map(([kind, items]) => {
    const id = 'mini-test-' + kind;
    const quiz = render(quizMarkdown(items), { ...opts, quizPrefix: id + '-', extraQuiz: true });
    return { math: quiz.math, html: '<details class="box mini-test" id="' + id + '"><summary>' + label[kind] + '</summary>' + quiz.html + '</details>' };
  });
  return {
    math: parts.reduce((sum, part) => sum + part.math, 0),
    html: '<section class="mini-tests" aria-labelledby="mini-tests-heading" data-pagefind-ignore><h2 id="mini-tests-heading">' +
      label.heading + '</h2>' + parts.map((part) => part.html).join('') + '</section>'
  };
}

module.exports = { renderMiniTests, selectMiniTests };
