'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { distinctSchoolBank, teacherBankItems } = require('../question-bank');

test('School search and test selection count one copy across papers, retaining saved drafts', () => {
  const q = { code: 'a', anchor: 'sa1', grade: 12, prompt: 'x + 2 = 5', type: 'sa',
    options: [], answers: ['3'], tags: [{ lesson: 'g10/algebra', levels: ['NB'] }] };
  const copy = { ...q, code: 'b' };
  const quiz = { ...q, code: 'bai-10-algebra', grade: 10, sourceKind: 'lesson', anchor: 'cau-1' };
  const bank = distinctSchoolBank({ questions: [q, copy, quiz], counts: { questions: 3 } });
  assert.equal(bank.counts.questions, 2);
  assert.equal(bank.questions[0].grade, 10);
  assert.equal(q.grade, 12);
  assert.deepEqual(bank.draftCopies, [copy]);
  assert.equal(bank.questions[1], quiz);
  const rows = teacherBankItems(bank, /above/).byLesson.get('g10/algebra');
  assert.equal(rows.length, 1); // The lesson quiz comes from the base file.
  assert.equal(rows[0].s, 'a');
});

test('English bank preserves quiz positions and counts repeated sources once', () => {
  const { lessonQuizIds } = require('../question-bank');
  const q = { code: 'a', anchor: 'x', grade: 4, language: 'en', teacherKey: 'shared',
    prompt: 'Dots above the line', tags: [{lesson: 'g4/plot'}] };
  const quiz = { ...q, code: 'bai-4-plot', sourceKind: 'lesson', anchor: 'cau-5' };
  const bank = distinctSchoolBank({ questions: [q, { ...q, code: 'b', prompt: 'Dots over the line' },
    quiz, { ...quiz, anchor: 'cau-7' }] });
  assert.equal(bank.counts.questions, 3);
  assert.deepEqual([...lessonQuizIds(bank)], ['g4/plot#cau-5', 'g4/plot#cau-7']);
  assert.equal(bank.draftCopies[0].code, 'b');
});
