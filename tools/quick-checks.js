'use strict';

// Both languages use the same lesson IDs. Each option explains one possible line of reasoning.
// These checks are ungraded and independent of the student's mini tests and completion history.
const { esc } = require('./render.js');
const copy = { vi: require('../data/quick-checks-vi.json'), en: require('../data/quick-checks-en.json') };
const style = 'assets/quick-checks.css';
const identities = [
  ['(a + b)²', 'a² + 2ab + b²', '(x + 3)² = x² + 6x + 9'],
  ['(a − b)²', 'a² − 2ab + b²', '(x − 3)² = x² − 6x + 9'],
  ['a² − b²', '(a − b)(a + b)', 'x² − 9 = (x − 3)(x + 3)'],
  ['(a + b)³', 'a³ + 3a²b + 3ab² + b³', '(x + 2)³ = x³ + 6x² + 12x + 8'],
  ['(a − b)³', 'a³ − 3a²b + 3ab² − b³', '(x − 2)³ = x³ − 6x² + 12x − 8'],
  ['a³ + b³', '(a + b)(a² − ab + b²)', 'x³ + 8 = (x + 2)(x² − 2x + 4)'],
  ['a³ − b³', '(a − b)(a² + ab + b²)', 'x³ − 8 = (x − 2)(x² + 2x + 4)']
];

function panel(heading, body, id = 'quick-check') {
  return `<section class="quick-check" id="${id}" aria-labelledby="${id}-title">
<h2 id="${id}-title">${esc(heading)}</h2>${body}</section>\n`;
}

function lesson(lang, id, href) {
  const t = copy[lang], q = t.checks[id];
  if (!q) return '';
  const options = q.options.map(([label, explanation], i) =>
    `<details name="quick-choice" class="qc-choice"><summary><span>${'ABC'[i]}</span>${esc(label)}</summary>
<p><strong>${esc(i === q.answer ? t.right : t.retry)}</strong> ${esc(explanation)}</p></details>`).join('');
  const follow = `<details class="qc-more"><summary>${esc(q.follow)}</summary><p>${esc(q.solution)}</p></details>`;
  return panel(q.title, `<p>${esc(q.question)}</p>
<p class="qc-instruction">${esc(t.choose)}</p>${options}${follow}
<a class="qc-link" href="${esc(href(q.to))}">${esc(q.link)} <span aria-hidden="true">→</span></a>`);
}

function chapter(lang, id, href) {
  const t = copy[lang];
  if (id !== 'g8-special-identities') return '';
  const rows = identities.map(([left, right, example], i) =>
    `<details class="qc-formula"><summary>${esc(left)} = ${esc(right)}</summary>
<p>${esc(t.names[i])}</p><p>${esc(example)}</p>
<a class="qc-link" href="${esc(href(i < 3 ? 'squares-identities' : 'cubes-of-sums-differences'))}#quick-check">${esc(t.tryIt)} <span aria-hidden="true">→</span></a></details>`).join('');
  return panel(t.tableTitle, `<p>${esc(t.compare)}</p>
<details class="qc-more"><summary>${esc(t.show)}</summary>${rows}</details>
<a class="qc-link" href="${esc(href('factorising-polynomials'))}#quick-check">${esc(t.factor)} <span aria-hidden="true">→</span></a>`, 'identities');
}

function study(lang, href) {
  const t = copy[lang];
  return panel(t.hubTitle, `<div class="qc-grid">${Object.entries(t.skills).map(([id, need]) =>
    `<a href="${esc(href(id))}#quick-check">${esc(need)} <span aria-hidden="true">→</span></a>`).join('')}</div>`, 'study-choices');
}

module.exports = { style, copy, identities, lesson, chapter, study };
