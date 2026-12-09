// Run against the local Worker with D1 migrations applied: node test/mock-history.test.mjs
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

const api = process.argv[2] || 'http://127.0.0.1:8787';
const created = [];
async function call(path, body, status = 200) {
  const response = await fetch(api + '/v1/journey/' + path, {
    method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body)
  });
  const data = await response.json();
  assert.equal(response.status, status, JSON.stringify(data));
  return data;
}

async function newCode() {
  const { code } = await call('new', { consent: true, data: {} });
  created.push(code);
  return code;
}

function mock(code, action, body = {}, status = 200) {
  return call('mocks', { code, action, ...body }, status);
}

const paper = {
  id: 'spt:vi-VN:0123456789ab', lang: 'vi',
  specs: [{ no: 1, type: 'mc' }, { no: 2, type: 'tl' }],
  questions: '<section id="cau-1">Câu hỏi đã làm</section>',
  solutions: '<details id="loi-giai-1"><summary>Lời giải gốc</summary></details>'
};
const attempt = {
  id: randomUUID(), exam: 'spt', paper: paper.id, submittedAt: Date.now(), elapsed: 18500,
  expired: false, answers: [['C'], ['  Bài giải thử.\nDòng thứ hai.  ']],
  marks: [{ earned: 25, max: 25, blank: false }, null], score: 25, max: 25
};
try {
  const [code, other] = await Promise.all([newCode(), newCode()]);
  assert.deepEqual((await mock(code, 'list')).attempts, []);
  assert.equal((await mock(code, 'put', { attempt }, 409)).error, 'need_mock_paper');
  await mock(code, 'put', { attempt, paper });
  const cursor = await mock(code, 'list');
  assert.deepEqual(cursor.attempts, [attempt]);
  assert.deepEqual((await mock(code.toLowerCase(), 'paper', { id: paper.id })).paper, paper);
  assert.equal((await mock(other, 'paper', { id: paper.id }, 404)).error, 'no_mock_paper');
  assert.deepEqual((await mock(other, 'list')).attempts, []);

  await mock(code, 'put', { attempt: { ...attempt, answers: [['A'], ['Other']] } });
  assert.deepEqual((await mock(code, 'list')).attempts, [attempt]);
  assert.deepEqual((await mock(code, 'list', { after: cursor.after })).attempts, []);

  const retakes = Array.from({ length: 26 }, (_, n) => ({
    ...attempt, id: randomUUID(), expired: Boolean(n % 2), submittedAt: attempt.submittedAt - n
  }));
  for (const record of retakes) await mock(code, 'put', { attempt: record });
  const first = await mock(code, 'list', { after: cursor.after });
  const second = await mock(code, 'list', { after: first.after });
  assert.equal(first.more, true);
  assert.equal(second.more, false);
  assert.deepEqual(first.attempts.concat(second.attempts), retakes);
  const drillPaper = { ...paper, id: 'spt:vi-VN:123456789abc', specs: [{ no: 1, type: 'mc' }] };
  const drill = { ...attempt, id: randomUUID(), paper: drillPaper.id, topic: 'prob', level: 2, refs: ['spt/cau-hoi-moi/4'],
    answers: [['C']], marks: [{ earned: 100, max: 100, blank: false }], score: 100, max: 100 };
  const wrongRefs = await mock(code, 'put', { attempt: { ...drill, refs: [] }, paper: drillPaper }, 400);
  assert.equal(wrongRefs.error, 'bad_mock_attempt');
  assert.equal((await mock(code, 'put', { attempt: { ...drill, level: 3 }, paper: drillPaper }, 400)).error, 'bad_mock_attempt');
  await mock(code, 'put', { attempt: drill, paper: drillPaper });
  const drills = await mock(code, 'list', { after: second.after });
  assert.deepEqual(drills.attempts, [drill]);
  assert.deepEqual((await mock(code, 'paper', { id: drillPaper.id })).paper, drillPaper);
  const goal = { exam: 'spt', date: '2027-05-30', target: 600, updatedAt: Date.now() };
  const newGoal = { ...goal, target: 650, updatedAt: goal.updatedAt + 1 };
  assert.deepEqual((await mock(code, 'goals', { goals: [goal] })).goals, [goal]);
  assert.deepEqual((await mock(code, 'goals', { goals: [newGoal] })).goals, [newGoal]);
  assert.deepEqual((await mock(code, 'goals', { goals: [goal] })).goals, [newGoal]);
  assert.deepEqual((await mock(other, 'goals')).goals, []);
  assert.equal((await mock(code, 'goals', { goals: [{ ...goal, target: 900 }] }, 400)).error, 'bad_mock_goal');
  assert.equal((await mock(code, 'goals', { goals: [{ ...goal, date: '2027-02-29' }] }, 400)).error, 'bad_mock_goal');
  assert.equal((await mock(code, 'put', { attempt: { ...attempt, score: 20000 } }, 400)).error, 'bad_mock_attempt');
  assert.equal((await mock(code, 'list', { after: -1 }, 400)).error, 'bad_mock_cursor');
  assert.equal((await call('sync', { code, data: { nick: 'Kiểm thử' } })).data.nick, 'Kiểm thử');
  assert.deepEqual((await mock(code, 'list', { after: drills.after })).attempts, []);
  await call('delete', { code });
  assert.equal((await mock(code, 'list', {}, 404)).error, 'no_journey');
  assert.equal((await mock(code, 'goals', {}, 404)).error, 'no_journey');
  assert.deepEqual((await mock(other, 'list')).attempts, []);
  console.log('Mock history: exact answers, versioned solutions, immutable retries, paging, code isolation and deletion passed.');
} finally {
  await Promise.all(created.map(async (code) => {
    await fetch(api + '/v1/journey/delete', { method: 'POST', body: JSON.stringify({ code }) });
  }));
}
