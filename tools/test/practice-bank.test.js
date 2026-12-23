'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const practiceBank = require('../practice-bank.js');
const selectQuestions = require('../../assets/tools/math-practice-bank.js');
const { sampleIndexes } = require('../../assets/tools/core.js');

const chapters = [{ t: 'Numbers', lessons: [{ i: 0, t: 'Fractions' }] }];
const question = { y: 'mc', l: 0, q: '<p>Half</p>', o: ['0.1', '0.2', '0.5', '1'], k: 'C', e: 'Divide one by two.', v: 'TH' };

test('indexes questions with a markable key and a solution while preserving their bank positions', () => {
  const base = { chapters, items: [
    { ...question, e: ' ' },
    question,
    { ...question, y: 'sa', o: undefined, q: 'Another half', k: '0,5', v: 'NB' },
    { ...question, y: 'sa', o: undefined, q: 'Text answer', k: 'Half' },
    { ...question, y: 'tf', q: 'New statements', k: 'TFTF', v: ['NB', 'VDC', 'TH', 'VD'] },
    { ...question, y: 'tf', q: 'Incomplete key', k: 'TFT' },
    { ...question, y: 'tl', q: 'Written question' }
  ] };
  const index = practiceBank(base, null, /previous/i);
  assert.deepEqual(index.chapters[0].lessons[0].items.map(({ file, at, level }) => [file, at, level]),
    [['base', 1, 'TH'], ['base', 2, 'NB'], ['base', 4, 'VDC']]);
});

test('uses the extended topic mapping, with one identity for a duplicate across topics', () => {
  const base = { chapters, items: [question] };
  const extra = {
    idx: { chapters: [{ t: 'Numbers', lessons: [{ b: 0, i: 1, t: 'Fractions' }, { b: -1, i: 2, t: 'Decimals' }] }], src: ['Test'] },
    files: [[0, [
      { ...question, l: 1 },
      { ...question, l: 2 },
      { ...question, l: 2, q: 'Use the previous question.' },
      { ...question, l: 2, q: 'Tenths', g: 1 }
    ]]]
  };
  const index = practiceBank(base, extra, /previous/i);
  const [fractions, decimals] = index.chapters[0].lessons;
  assert.deepEqual(index.sources, ['Test']);
  assert.deepEqual(fractions.items.map(({ file, at }) => [file, at]), [['base', 0]]);
  assert.deepEqual(decimals.items.map(({ file, at }) => [file, at]), [['0', 1], ['0', 3]]);
  assert.equal(fractions.items[0].id, decimals.items[0].id);
  assert.notEqual(decimals.items[0].id, decimals.items[1].id);
  assert.equal(decimals.items[1].generated, true);
  assert.equal(fractions.items[0].generated, undefined);
});

test('uses generated questions only when the matching authored questions cannot fill the set', () => {
  const pool = [{ id: 1, generated: true }, { id: 2 }, { id: 3 }, { id: 4, generated: true }, { id: 5 }];
  const draw = (count, previous = []) => selectQuestions(pool, count, new Set(previous), sampleIndexes).map((item) => item.id);
  assert.ok(draw(3).every((id) => [2, 3, 5].includes(id)));
  assert.deepEqual(draw(3, [2, 3]).sort(), [2, 3, 5]);
  assert.deepEqual(draw(5, [3, 4]).map((id) => [2, 5].includes(id) ? 0 : id), [0, 0, 3, 1, 4]);
  assert.equal(new Set(draw(5)).size, pool.length);
});

test('cuts a worked solution into hints that stop before the answer', () => {
  const { hintSteps, solutionSteps } = selectQuestions;
  const tex = (s) => '<span class="tex">' + s + '</span>';
  assert.deepEqual(solutionSteps('<p>First ' + tex('x=1.5') + '. Then b. Last.</p>'), ['First ' + tex('x=1.5') + '.', 'Then b.', 'Last.']);
  const mc = { y: 'mc', k: 'C', o: ['1', '2', tex('16'), '4'], e: '<p>Diện tích đáy là ' + tex('4') + '. Chiều cao gấp đôi đáy. Thể tích là ' + tex('16') + '. Vậy chọn C.</p>' };
  assert.deepEqual(hintSteps(mc), ['Diện tích đáy là ' + tex('4') + '.']);
  const named = { ...mc, e: '<p>Look at the units first. Then compare both sides. Option B forgets the square.</p>' };
  assert.deepEqual(hintSteps(named), ['Look at the units first.']);
  const sa = { y: 'sa', k: '2,5', o: [], e: '<p>Set up the equation 2x = 5 carefully. Divide both sides by two. So x = 2,5.</p>' };
  assert.deepEqual(hintSteps(sa), ['Set up the equation 2x = 5 carefully.']);
  const tf = { y: 'tf', k: 'TF', o: [], e: '<p>a) Đúng: vì tổng hai góc bằng 90 độ. b) Sai vì cạnh huyền dài nhất.</p>' };
  assert.deepEqual(hintSteps(tf), ['a) tổng hai góc bằng 90 độ.', 'b) cạnh huyền dài nhất.']);
  assert.deepEqual(hintSteps({ y: 'mc', k: 'A', o: ['x'], e: '<p>Vậy chọn A.</p>' }), []);
  assert.deepEqual(hintSteps({ y: 'mc', k: 'A', o: ['x'] }), []);
});

test('hints never show the answer, a verdict or an empty heading', () => {
  const { hintSteps } = selectQuestions;
  const tex = (s) => '<span class="tex">' + s + '</span>';
  // a one-digit option counts as the answer too, also when the solution writes the unit apart
  const share = { y: 'mc', k: 'B', o: ['4', '5', '6', '24'], q: 'Có 30 cái kẹo chia đều cho 6 bạn. Mỗi bạn được bao nhiêu cái?',
    e: '<p>Bài giải</p><p>Mỗi bạn được số cái kẹo là: ' + tex('30:6=5') + ' (cái).</p><p>Đáp số: 5 cái kẹo.</p>' };
  assert.deepEqual(hintSteps(share), []);
  const least = { y: 'mc', k: 'B', o: ['3', '2', '10', '7'], q: 'Trong các số 10, 7, 3, 2, số nào bé nhất?',
    e: '<p>So sánh từng cặp số. Số bé nhất là 2.</p>' };
  assert.deepEqual(hintSteps(least), ['So sánh từng cặp số.']);
  const round = { y: 'sa', k: '88000', o: [], q: 'Làm tròn ' + tex('87\\,557') + ' đến hàng nghìn.',
    e: '<p>Chữ số hàng trăm là 5 nên làm tròn lên.</p><p>Ta được ' + tex('88\\,000') + '.</p><p>Kiểm tra lại trên tia số.</p>' };
  assert.deepEqual(hintSteps(round), ['Chữ số hàng trăm là 5 nên làm tròn lên.']);
  const worded = { y: 'mc', k: 'A', o: ['Tâm hình tròn', 'Trên đường kính', 'Trên bán kính', 'Trên cung'], q: 'Khoan lỗ ở đâu để biển báo cân đối?',
    e: '<p>Biển báo có dạng đối xứng. Hãy tìm điểm cách đều mép biển. Cần khoan tại tâm của hình tròn. Lỗ ở đó giữ biển cân.</p>' };
  assert.deepEqual(hintSteps(worded), ['Biển báo có dạng đối xứng.']);
  // the same formula answer in another spelling: brackets, \\frac or a/b, "và" for a comma
  const foci = { y: 'mc', k: 'B', o: ['x', tex('F_1\\left(-2\\sqrt6;0\\right),F_2\\left(2\\sqrt6;0\\right)'), 'y', 'z'], q: 'Elip có hai tiêu điểm là',
    e: '<p>Ta có c² = a² − b². Suy ra c² = 24. Hai tiêu điểm là ' + tex('F_1(-2\\sqrt6;0)') + ' và ' + tex('F_2(2\\sqrt6;0)') + '. Đối chiếu các phương án.</p>' };
  assert.deepEqual(hintSteps(foci), ['Ta có c² = a² − b².']);
  const part = { y: 'mc', k: 'A', o: [tex('S=\\dfrac{7}{13}'), 'x', 'y', 'z'], q: 'Tính S.', e: '<p>Quy đồng mẫu số. Cộng các tử số. Kết quả là 7/13. Rút gọn không được nữa.</p>' };
  assert.deepEqual(hintSteps(part), ['Quy đồng mẫu số.']);
  const tf = { y: 'tf', k: 'TFFT', o: [], e: '<p>a) Đúng b) Sai c) Sai d) Đúng</p><p>a) <strong>Đúng.</strong> Bán kính vuông góc với tiếp tuyến.</p>' +
    '<p>b) Tính được độ dài MA. Vậy chọn SAI.</p><p>d) Dùng định lí Pythagore.</p>' };
  const shown = hintSteps(tf).join(' ');
  assert.match(shown, /Bán kính vuông góc/);
  assert.match(shown, /định lí Pythagore/);
  assert.doesNotMatch(shown, /đúng|sai/i);
});
