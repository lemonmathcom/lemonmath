'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { VI, mask, collect, localize, validate, refine, repairParagraphTokens, normalizeFormulaProse } = require('../question-bank-english');

const question = {
  code: 'bai-3-test', anchor: 'tu-sinh-01', grade: 3, type: 'mc', title: 'Câu 1',
  prompt: '<p>Tính <span class="tex">2+3</span>.</p>',
  options: ['<p>3</p>', '<p>4</p>', '<p>5</p>', '<p>6</p>'], answers: ['C'],
  explanation: '<p>Kết quả: <span class="tex">2+3=5</span>.</p>',
  sourceKind: 'generated', sourceHref: '/vi/lop-3/chapter/test/',
  tags: [{ marker: 'Tự sinh', skill: 'Cộng', lesson: 'g3/test', levels: ['NB'] }]
};
const bank = { papers: { 'bai-3-test': 'Toán 3' }, counts: { questions: 1 }, lessons: {}, questions: [question] };
test('subtraction proofreading preserves the Vietnamese operand direction', () => {
  assert.equal(refine('Lấy số năm [[LM0]] trừ số năm [[LM1]].', 'Subtracting the number in [[LM0]] from the number in [[LM1]].'),
    'Taking the number in [[LM0]] minus the number in [[LM1]].');
  assert.equal(refine('Lấy [[LM0]] trừ [[LM1]].', 'Subtract [[LM1]] from [[LM0]].'), 'Subtract [[LM1]] from [[LM0]].');
  assert.equal(refine('C lấy số bé trừ số lớn.', 'C subtracted the smaller number from the larger number.'), 'C used the smaller number minus the larger number.');
  assert.equal(refine('Có [[LMONE0]] chục.', 'There are [[LMONE0]] tens.'), 'There is [[LMONE0]] ten.');
});
test('Vietnamese prose encoded as TeX letters is exposed without changing algebra', () => {
  assert.equal(normalizeFormulaProse('134{ \\mathrm{   } }{ \\mathrm{ c } }{ \\mathrm{ \\acute{a} } }{ \\mathrm{ c } }{ \\mathrm{ h } }'), '134\\text{ cách}');
  assert.equal(normalizeFormulaProse('{ \\mathrm{ x } }{ \\mathrm{ + } }{ \\mathrm{ y } }'), '{ \\mathrm{ x } }{ \\mathrm{ + } }{ \\mathrm{ y } }');
});
test('paragraph recovery restores markup at known boundaries but never fabricates missing mathematics', () => {
  const item = mask('<p>Tính <span class="tex">2+3</span>.</p>\n<p>Đáp án.</p>');
  const fixed = repairParagraphTokens(item.source, 'Calculate [[LM1]].[[LM2]] Answer.[[LM4]]', item.values);
  validate(item.source, fixed);
  assert.equal(fixed, '[[LM0]]Calculate [[LM1]].[[LM2]][[LM3]] Answer.[[LM4]]');
  const missingMath = repairParagraphTokens(item.source, 'Calculate.[[LM2]] Answer.[[LM4]]', item.values);
  assert.throws(() => validate(item.source, missingMath), /tokens/);
});
function dictionaryFor(bank) {
  return { entries: Object.fromEntries(collect(bank).map(({ id, source }) => [id, { source, en: source
    .replaceAll('Tính', 'Calculate').replaceAll('Kết quả', 'Result').replaceAll('Câu', 'Question')
    .replaceAll('Toán', 'Math').replaceAll('Tự sinh', 'Generated').replaceAll('Cộng', 'Addition')
    .replaceAll('Đúng', 'True').replaceAll('Sai', 'False') }])) };
}
test('parameterised translations preserve every formula, number, option and identifier', () => {
  const localized = localize(bank, dictionaryFor(bank));
  const q = localized.questions[0];
  assert.equal(q.prompt, '<p>Calculate <span class="tex">2+3</span>.</p>');
  assert.deepEqual(q.options, question.options);
  assert.deepEqual(q.answers, ['C']);
  assert.equal(q.code, question.code); assert.equal(q.anchor, question.anchor);
  assert.equal(q.sourceHref, '/grade-3/chapter/test/');
  assert.equal(bank.questions[0].prompt, question.prompt);
  assert.deepEqual(mask('<p>Tính <span class="tex">7+8</span>.</p>').source, mask(question.prompt).source);
});
test('missing and stale translations cannot silently publish Vietnamese as English', () => {
  assert.throws(() => localize(bank, { entries: {} }), /incomplete/);
  const dictionary = dictionaryFor(bank);
  dictionary.entries[mask(question.prompt).id].source += 'changed';
  assert.throws(() => localize(bank, dictionary), /incomplete/);
});
test('singular quantities have their own template so English agreement is not reused from plurals', () => {
  assert.notEqual(mask('Có 1 viên bi.').id, mask('Có 2 viên bi.').id);
  assert.equal(mask('Có 2 viên bi.').id, mask('Có 3 viên bi.').id);
  assert.match(mask('Có <span class="tex">1</span> viên bi.').source, /LMONE/);
});
test('translation validation rejects damaged tokens, new numbers and HTML', () => {
  assert.throws(() => validate('Tính [[LM0]]', 'Calculate [[LM1]]'), /tokens/);
  assert.throws(() => validate('Tính [[LM0]]', 'Calculate [[LM0]] + 1'), /numbers/);
  assert.throws(() => validate('Tính [[LM0]]', '<script>[[LM0]]</script>'), /HTML/);
  const dictionary = dictionaryFor(bank), item = mask(question.prompt);
  dictionary.entries[item.id].en = '[[LM2]]Calculate [[LM1]][[LM0]]';
  assert.throws(() => localize(bank, dictionary), /HTML structure/);
});
test('unaccented Vietnamese false labels are translated and teacher grading is unchanged', () => {
  const tf = { ...question, type: 'tf', answers: ['a) Đúng · b) Sai · c) Sai · d) Đúng'] };
  const source = { ...bank, questions: [tf] };
  const translated = localize(source, dictionaryFor(source));
  assert.equal(translated.questions[0].answers[0], 'a) True · b) False · c) False · d) True');
  const { teacherBankItems } = require('../question-bank');
  const before = teacherBankItems(source, /none/).byLesson.get('g3/test')[0];
  const after = teacherBankItems(translated, /none/).byLesson.get('g3/test')[0];
  assert.equal(after.k, before.k); assert.equal(after.k, 'TFFT');
  const raw = teacherBankItems({ ...source, questions: [{ ...tf, answers: ['TFFT'] }] }, /none/).byLesson.get('g3/test')[0];
  assert.equal(raw.k, 'TFFT');
  const alternative = dictionaryFor(source), item = mask(tf.answers[0]);
  alternative.entries[item.id].en = 'a) Correct · b) Incorrect · c) Incorrect · d) Correct';
  assert.equal(localize(source, alternative).questions[0].answers[0], 'a) True · b) False · c) False · d) True');
});
test('teacher deduplication uses source identity even when English wording changes', () => {
  const { teacherBankItems } = require('../question-bank');
  const source = { ...bank, questions: [question, { ...question, anchor: 'duplicate' }] };
  const translated = localize(source, dictionaryFor(source));
  translated.questions[1].prompt = translated.questions[1].prompt.replace('Calculate', 'Evaluate');
  assert.equal(teacherBankItems(source, /none/).byLesson.get('g3/test').length, 1);
  assert.equal(teacherBankItems(translated, /none/).byLesson.get('g3/test').length, 1);
});

test('English online worksheets render translated prompts, solutions and mathematics', () => {
  const { renderOnlineWorksheet } = require('../question-bank');
  const sheet = { ma: question.code, loai: 'phieu-on-tap', questions: [{ options: ['3', '4', '5', '6'] }] };
  const html = renderOnlineWorksheet(sheet, 'en', localize(bank, dictionaryFor(bank)));
  assert.match(html, /lang="en"/);
  assert.match(html, /Question 1/);
  assert.match(html, /Answers and solutions/);
  assert.match(html, /class="katex"/);
  assert.doesNotMatch(html, /Câu|Đáp án|Lời giải|class="tex"/);
  assert.throws(() => renderOnlineWorksheet(sheet, 'en', bank), /English question bank/);
});

test('English solutions translate imported figure references and preserve adjacent formulas', () => {
  const url = 'https://tai-lieu.lemonmath.com/kho-de-thi/nguon-ngan-hang/lop-10/g47k4s/hinh/image593.png';
  const formula = '<span class="tex">A\\cap B</span>';
  const explanation = '<span class="tex">(Hinh2)</span><img src="' + url + '">' + formula;
  const source = { ...bank, questions: [{ ...question, explanation }] };
  const en = localize(source, dictionaryFor(source)).questions[0];
  assert.equal(en.explanation, '<span class="tex">(\\text{Figure 2})</span><img src="/assets/question-bank-figures/en/solution-performances.svg">' + formula);
  assert.equal(source.questions[0].explanation, explanation);
});

test('English figures translate visible SVG labels and use English image assets throughout the question', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const images = require('../../data/question-bank-english-figures.json');
  const original = '/d/assets/hinh/j4eb2m/phuong-tien.png';
  const svg = '<svg viewBox="0 0 100 40"><text x="25" y="20">viên bi</text><text x="50" y="20">Bình</text><text x="75" y="20">A</text><text x="90" y="20">5</text></svg>';
  const image = `<img src="${original}" alt="Transport chart">`;
  const sourceQuestion = { ...question, prompt: svg, options: [image], answers: [image], answerHtml: image,
    explanation: '<img src="/assets/unlabelled.png" alt=""> ' + image };
  const source = { ...bank, questions: [sourceQuestion] };
  const en = localize(source, dictionaryFor(source)).questions[0];
  assert.equal(en.prompt, svg.replace('viên bi', 'marble').replace('Bình', 'Binh'));
  assert.ok(images[original]);
  const translated = image.replace(original, images[original]);
  assert.deepEqual(en.options, [translated]);
  assert.deepEqual(en.answers, [translated]);
  assert.equal(en.answerHtml, translated);
  assert.equal(en.explanation, '<img src="/assets/unlabelled.png" alt=""> ' + translated);
  assert.equal(sourceQuestion.options[0], image);
  assert.equal(sourceQuestion.prompt, svg);
  for (const asset of Object.values(images)) {
    assert.match(asset, /^\/assets\/question-bank-figures\/en\//);
    const file = path.join(__dirname, '../..', asset.slice(1));
    assert.ok(fs.statSync(file).isFile(), asset);
    if (asset.endsWith('.svg')) {
      const svg = fs.readFileSync(file, 'utf8');
      assert.doesNotMatch(svg, VI, asset);
    }
  }
});

test('long labels fit the columns of English pictographs', () => {
  const prompt = '<svg><text x="10">que tính</text><text x="92">notebook labels</text></svg>';
  const source = { ...bank, questions: [{ ...question, prompt }] };
  const en = localize(source, dictionaryFor(source)).questions[0];
  assert.match(en.prompt, /textLength="74" lengthAdjust="spacingAndGlyphs">counting stick</);
  assert.match(en.prompt, /textLength="74" lengthAdjust="spacingAndGlyphs">notebook labels</);
});

test('small labels stay legible and use the terms from the English question', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const images = require('../../data/question-bank-english-figures.json');
  const grade11 = 'https://tai-lieu.lemonmath.com/kho-de-thi/nguon-ngan-hang/lop-11/phqpc5/hinh/';
  for (const [original, labels] of [
    ['/assets/question-bank-figures/iur6rf/tk-tl-8-loi-giai.webp', ['Time (seconds)', 'Frequency', '15 s']],
    ['/d/assets/hinh/tdfe6x/tan-so-mon-an.png', ['Kimbap', '45%']],
    [grade11 + 'image729.png', ['Diameter (cm)', 'Trees']],
    [grade11 + 'image58.png', ['Class 11A', 'Class 11B']],
    ['/d/assets/hinh/adrh34/khinh-khi-cau.png', ['East', 'West', 'North', 'South']]
  ]) {
    const content = fs.readFileSync(path.join(__dirname, '../..', images[original]), 'utf8');
    for (const label of labels) assert.ok(content.includes('>' + label + '</text>'), original + ' ' + label);
  }
});
