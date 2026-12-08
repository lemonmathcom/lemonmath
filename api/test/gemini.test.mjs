// Unit tests for the teachers' Gemini assistant (api/src/gemini.js), no network:
//   node --test api/test/gemini.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { askGemini, systemText, teacherPrompt, MAX_PROMPT } from '../src/gemini.js';

test('teacherPrompt accepts a normal request and cleans it', () => {
  const d = teacherPrompt({ task: 'solution', lang: 'vi', grade: '10', prompt: '  Giải 2x + 3 = 11\r\n' });
  assert.deepEqual(d, { task: 'solution', lang: 'vi', grade: 10, prompt: 'Giải 2x + 3 = 11' });
});

test('teacherPrompt refuses unknown tasks, languages, empty or long prompts', () => {
  assert.equal(teacherPrompt({ task: 'hack', lang: 'vi', prompt: 'x' }), null);
  assert.equal(teacherPrompt({ task: 'free', lang: 'fr', prompt: 'x' }), null);
  assert.equal(teacherPrompt({ task: 'free', lang: 'en', prompt: '   ' }), null);
  assert.equal(teacherPrompt({ task: 'free', lang: 'en', prompt: 'x'.repeat(MAX_PROMPT + 1) }), null);
  assert.equal(teacherPrompt(null), null);
});

test('a grade outside 1–12 becomes 0 (no grade)', () => {
  assert.equal(teacherPrompt({ task: 'free', lang: 'en', grade: 13, prompt: 'x' }).grade, 0);
  assert.equal(teacherPrompt({ task: 'free', lang: 'en', grade: 'abc', prompt: 'x' }).grade, 0);
});

test('system text follows the language and mentions the grade and the task', () => {
  const vi = systemText({ task: 'question', lang: 'vi', grade: 7, prompt: 'x' });
  assert.match(vi, /Lớp 7\./); assert.match(vi, /Kết nối tri thức/); assert.match(vi, /A, B, C, D/);
  const en = systemText({ task: 'lesson', lang: 'en', grade: 0, prompt: 'x' });
  assert.match(en, /warm-up/); assert.doesNotMatch(en, /Grade/);
});

const reply = (status, body) => async () => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

test('askGemini sends the key in a header, the model in the URL, and returns the text without thoughts', async () => {
  let seen;
  const fake = async (url, init) => {
    seen = { url, init };
    return reply(200, { candidates: [{ finishReason: 'STOP', content: { parts: [{ text: 'nghĩ…', thought: true }, { text: 'Vậy $x = 4$.' }] } }] })();
  };
  const r = await askGemini('KEY123', 'gemini-test', { task: 'solution', lang: 'vi', grade: 6, prompt: 'Tìm x' }, fake);
  assert.deepEqual(r, { text: 'Vậy $x = 4$.', cut: false });
  assert.match(seen.url, /\/models\/gemini-test:generateContent$/);
  assert.equal(seen.init.headers['x-goog-api-key'], 'KEY123');
  assert.doesNotMatch(seen.url, /KEY123/);
  const body = JSON.parse(seen.init.body);
  assert.equal(body.contents[0].parts[0].text, 'Tìm x');
  assert.match(body.systemInstruction.parts[0].text, /Lớp 6\./);
});

test('askGemini reports blocked, empty, cut, busy and upstream answers', async () => {
  const d = { task: 'free', lang: 'en', grade: 0, prompt: 'x' };
  assert.deepEqual(await askGemini('k', '', d, reply(200, { promptFeedback: { blockReason: 'SAFETY' } })), { error: 'blocked' });
  assert.deepEqual(await askGemini('k', '', d, reply(200, { candidates: [{ finishReason: 'SAFETY' }] })), { error: 'blocked' });
  assert.deepEqual(await askGemini('k', '', d, reply(200, { candidates: [] })), { error: 'empty' });
  assert.deepEqual(await askGemini('k', '', d, reply(200, { candidates: [{ finishReason: 'MAX_TOKENS', content: { parts: [{ text: 'abc' }] } }] })), { text: 'abc', cut: true });
  assert.deepEqual(await askGemini('k', '', d, reply(429, { error: { status: 'RESOURCE_EXHAUSTED' } })), { error: 'busy' });
  assert.deepEqual(await askGemini('k', '', d, reply(400, { error: { status: 'INVALID_ARGUMENT' } })), { error: 'upstream' });
});
