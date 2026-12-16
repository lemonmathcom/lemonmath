'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { day, read } = require('../../assets/exam-reminder.js');
const { groups, diagnostic } = require('../exam-diagnostic.js');

test('three local calendar days include leap days and cross year boundaries', () => {
  assert.equal(day(new Date(2026, 11, 30, 23, 59), 3), '2027-01-02');
  assert.equal(day(new Date(2028, 1, 26), 3), '2028-02-29');
  assert.equal(day(new Date(2026, 1, 27), 3), '2026-03-02');
});

test('reminders accept only known IDs and dates, no scores or long-term history', () => {
  const now = new Date(2026, 2, 1);
  for (const raw of [undefined, 'bad', 'null', '{}', '[]', '42']) assert.deepEqual(read(raw, now), {});
  for (const date of [1, {}, '2026-02-29', '2026-03-05', '2026-01-29', '<img>']) {
    assert.deepEqual(read(JSON.stringify({ 'sat-overview': date }), now), {});
  }
  const dates = { 'sat-overview': '2026-03-04', 'v-act-huong-dan': '2026-02-27', 'apcalc-frq-strategies': '2026-03-01' };
  assert.deepEqual(read(JSON.stringify({ ...dates, score: 3, other: '2026-03-01' }), now), dates);
});

test('diagnostic covers each skill twice, with distinct bilingual questions, complete solutions and a common key', () => {
  const skills = {};
  assert.deepEqual(groups.map(g => g.id), ['sat','vact','calc']);
  const names = ['sat.bounds','sat.base','vact.rates','vact.evidence','calc.accumulate','calc.extrema'];
  const all = groups.flatMap(g => g.questions);
  for (const name of names) {
    assert.equal(all.filter(q => q[0] === name).length, 2);
    skills[name] = [name, 'Ôn lại', 'Review'];
  }
  for (const group of groups) assert.equal(group.questions.length, 4);
  for (const i of [1, 2]) assert.equal(new Set(all.map(q => q[i])).size, 12);
  for (const [, en, vi, options, key, vnSol, enSol] of all) {
    assert.ok(en && vi && enSol && vnSol);
    assert.deepEqual(en.match(/\d+/g), vi.match(/\d+/g));
    assert.ok(Number.isInteger(key) && key >= 0 && key <= 3);
    for (const choices of Array.isArray(options[0]) ? options : [options]) {
      assert.equal(choices.length, 4);
      assert.equal(new Set(choices).size, 4);
    }
  }
  for (const lang of ['vi', 'en']) {
    const html = diagnostic(lang, skills, id => '../' + id + '/');
    assert.equal((html.match(/type="radio"/g) || []).length, 48);
    assert.equal((html.match(/<details>/g) || []).length, 12);
    assert.equal((html.match(/#practice-ab/g) || []).length, 3);
  }
});

test('check numeric answers independently, and distinguish association from causation', () => {
  const answers = groups.flatMap(group => group.questions.map(([, , , options, key]) =>
    Array.isArray(options[0]) ? options[0][key] : options[key]));
  assert.deepEqual(answers.slice(0, 4).map(Number), [
    Math.floor((56 - 8) / 7), 450 / 1.25, Math.ceil((60 - 14) / 9), 68 / 0.85
  ]);
  assert.equal(+answers[4], Math.round(100 * (42 / 60 - 36 / 60)));
  assert.equal(answers[5], 'Members averaged one more point.');
  assert.equal(+answers[6], Math.round(100 * (45 / 50 - 72 / 90)));
  assert.equal(answers[7], 'Both increased, but causation is unproven.');
  assert.equal(+answers[8], 12 + 3 * 6 / 2);
  assert.equal(answers[9], 'x = ' + 6 / 2);
  assert.equal(+answers[10], 7 + (1 - 3) * 4 / 2);
  const derivative = x => (x - 1) * (x - 4);
  assert.ok(derivative(3) < 0 && derivative(5) > 0);
  assert.equal(answers[11], 'Local minimum at 4');
});
