'use strict';
/* node --test tools/test/short-answers.test.js
 * 24/12/2026, chủ dự án: every short answer of grades 6–12 fits the 4 cells of the graduation exam's answer sheet,
 * and a question whose result is not exact says to which place it is rounded (tools/short-answer.js). */
const test = require('node:test');
const assert = require('node:assert/strict');
const { CELLS, sheetNumber, shortAnswerProblem } = require('../short-answer.js');
const { buildQuestionBank, translationSource } = require('../question-bank.js');

test('an answer is read the way it is filled into the cells', () => {
  for (const [typed, filled] of [['$-2{,}5$', '-2,5'], ['6.', '6'], ['2,25.', '2,25'], ['0.89', '0,89'], ['−3', '-3'], ['$2026$', '2026'],
    ['1/2', ''], ['5 cm', ''], ['$\\sqrt2$', ''], ['1,2,3', ''], ['', '']]) assert.equal(sheetNumber(typed), filled, typed);
  assert.equal(CELLS, 4);
});

test('an answer that is too long, or rounded without a stated place, is refused', () => {
  const problem = (answer, prompt = '', explanation = '') => shortAnswerProblem({ answer, prompt, explanation });
  assert.equal(problem('-2,5'), '');
  assert.match(problem('-0,25'), /dài hơn 4 ô/);
  assert.match(problem('12345'), /dài hơn 4 ô/);
  assert.match(problem('\\dfrac{1}{3}'), /không phải một số/);
  assert.match(problem('0,33', 'Tính xác suất.', '$P=\\dfrac13\\approx0{,}33$'), /không nói làm tròn/);
  assert.equal(problem('0,33', 'Tính xác suất (làm tròn kết quả đến hàng phần trăm).', '$P=\\dfrac13\\approx0{,}33$'), '');
  assert.match(problem('0,33', 'Tính xác suất, làm tròn kết quả đến hàng phần mười.', '$P\\approx0{,}33$'), /nhiều chữ số thập phân hơn/);
  assert.equal(problem('8', 'Cần ít nhất bao nhiêu xe?', '$320:45\\approx7{,}1$'), '');
  assert.equal(problem('5,75', 'Một số làm tròn đến một chữ số thập phân là $5{,}8$. Tìm cận dưới.', 'Cận dưới là $5{,}75$.'), '');
});

test('every short answer of grades 6–12 on the site can be filled in', () => {
  const bank = translationSource(buildQuestionBank(require('../../data/curriculum.json').grades));
  assert.deepEqual(bank.selfChecked, []);
  const short = bank.questions.filter((q) => q.type === 'sa' && q.grade >= 6);
  assert.ok(short.length > 10000, 'only ' + short.length);
  for (const q of short) {
    const ref = q.code + '#' + q.anchor;
    assert.equal(sheetNumber(q.answers[0]), q.answers[0], ref);
    assert.ok(q.answers[0].length <= CELLS, ref);
  }
});
