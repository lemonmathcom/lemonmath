const assert = require('node:assert/strict');
const test = require('node:test');
const { adapt, choose, gradeAnswer, record, reviewFocus, startingLevel } = require('../../assets/insight-core.js');

test('Insight revisits the skill after a miss and saves review dates for older profiles', () => {
  const now = 1700000000000;
  const day = 86400000;
  const missed = { id: 'missed', skill: 'fractions', difficulty: 2 };
  const followUp = { id: 'follow-up', skill: 'fractions', difficulty: 1 };
  const other = { id: 'other', skill: 'angles', difficulty: 1 };
  const skills = { fractions: { seen: 2, correct: 1, score: 0.6 } };
  record(skills, missed, false, false, now);
  assert.equal(skills.fractions.seen, 3);
  assert.equal(reviewFocus([missed, other], skills, now), missed);
  assert.equal(startingLevel('steady', [missed, other], skills), 0);
  const round = [missed, other, followUp];
  const used = new Set([missed.id]);
  assert.equal(choose(round, used, 1, skills, { retrySkill: missed.skill, now, random: () => 0 }), followUp);
  assert.equal(choose(round, used, 1, skills, { recent: [followUp.id], now, random: () => 0 }), other);
  record(skills, followUp, true, false, now);
  record(skills, followUp, true, false, now + 1);
  assert.equal(skills.fractions.dueAt, now + day);
  record(skills, followUp, true, false, now + day);
  assert.equal(skills.fractions.dueAt, now + 4 * day);
});

test('Insight advances after independent success at the target level', () => {
  assert.deepEqual(adapt(2, 1, true, false, 2), { difficulty: 3, streak: 0 });
  assert.deepEqual(adapt(2, 1, true, true, 2), { difficulty: 2, streak: 0 });
  assert.deepEqual(adapt(2, 1, true, false, 1), { difficulty: 2, streak: 0 });
  assert.deepEqual(adapt(2, 1, false, false, 1), { difficulty: 0, streak: 0 });
  assert.equal(gradeAnswer({ y: 'sa', k: '-2.5' }, '−2,5'), true);
  assert.equal(gradeAnswer({ y: 'tf', k: 'TFTF' }, 'TF--'), null);
});

test('AI tutor sends structured, bounded exercise context and handles missing output', async () => {
  const { insightPrompt, generateInsightHint } = await import('../../api/src/insight.js');
  const exercise = {
    language: 'vi', grade: 5, goal: 'review', level: 'TH', type: 'sa', topic: 'Phân số',
    question: 'Tính 1/2 + 1/4.', solution: 'Quy đồng mẫu số.', options: [], attempt: '0,5',
    phase: 'feedback', support: 'revisit', recentResults: [true, false], name: 'not sent'
  };
  assert.equal(insightPrompt(null), null);
  assert.equal(insightPrompt({ ...exercise, attempt: 'unknown' }), null);
  assert.equal(insightPrompt({ ...exercise, phase: undefined }).phase, 'hint');
  const data = insightPrompt(exercise);
  assert.equal(data.name, undefined);
  assert.equal(data.attempt, '0,5');
  assert.equal(await generateInsightHint('test-key', data, async (url, init) => {
    const request = JSON.parse(init.body);
    assert.equal(request.model, 'gpt-6.2-astra');
    assert.equal(request.store, false);
    assert.equal(request.text.format.strict, true);
    assert.equal(JSON.parse(request.input).phase, 'feedback');
    return Response.json({ status: 'completed', output: [
      { type: 'reasoning' },
      { type: 'message', content: [{ type: 'output_text', text: '{"hint":"Hãy thử viết 1/2 với mẫu số 4."}' }] }
    ] });
  }), 'Hãy thử viết 1/2 với mẫu số 4.');
  assert.equal(await generateInsightHint('test-key', data, async () => Response.json({ status: 'incomplete' })), '');
});
