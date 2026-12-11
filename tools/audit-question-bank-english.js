#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const katex = require('katex');
const { buildQuestionBank, translationSource, teacherBankItems } = require('./question-bank');
const { localize, collect, FILE, normalizeFormulaProse } = require('./question-bank-english');
const snapshot = process.argv.includes('--snapshot');
const bank = snapshot ? require('../tmp/question-bank-english/source.json')
  : translationSource(buildQuestionBank(require('../data/curriculum.json').grades));
const dictionary = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const english = localize(bank, dictionary);
const sorted = (values) => [...values].sort();
const rawTex = (value) => [...String(value || '').matchAll(/<span class="tex"[^>]*>([\s\S]*?)<\/span>|\$\$([\s\S]*?)\$\$|\$((?:[^$\n]*\\begin\{cases\}[^$]*\\end\{cases\}|[^$\n]+))\$/g)].map((m) => m[1] || m[2] || m[3]);
const canonicalTex = (value) => normalizeFormulaProse(value).replace(/\\(text|mathrm|operatorname)\{[^{}]*\}/g, '\\$1{TEXT}').replace(/\s+/g, ' ').trim();
const tex = (value) => rawTex(value).map(canonicalTex);
const parsed = new Map();
function validTex(value) {
  if (!parsed.has(value)) {
    const decoded = value.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
    try { katex.renderToString(decoded, { throwOnError: true, strict: 'ignore', trust: false }); parsed.set(value, true); }
    catch { parsed.set(value, false); }
  }
  return parsed.get(value);
}
const numbers = (value) => String(value || '').replace(/<[^>]*>/g, ' ').replace(/&#\d+;/g, '').match(/\d+(?:[,.]\d+)*/g) || [];
const tfKey = (answers) => {
  const value = answers.join(' ');
  return /^[TF]{4}$/.test(value) ? value : (value.match(/Đúng|Sai|True|False/g) || []).map((v) => v === 'Đúng' || v === 'True' ? 'T' : 'F').join('');
};
const failures = [], review = [];
for (let i = 0; i < bank.questions.length; i++) {
  const vi = bank.questions[i], en = english.questions[i], id = vi.code + '#' + vi.anchor;
  try {
    for (const field of ['code', 'anchor', 'grade', 'type']) assert.equal(en[field], vi[field], field);
    assert.equal(en.options.length, vi.options.length, 'option count');
    if (vi.type === 'mc') {
      const key = (value) => /^([A-D])(?:$|\s*[—–:.)-])/.exec(value.trim())?.[1];
      assert.equal(key(en.answers[0]), key(vi.answers[0]), 'multiple-choice key');
    }
    if (vi.type === 'tf') assert.equal(tfKey(en.answers), tfKey(vi.answers), 'true/false key');
    const selected = /chọn\s*<strong>([A-D])<\/strong>/i.exec(vi.explanation || '');
    if (selected) {
      const labels = [...en.explanation.matchAll(/<strong>\s*([A-D])\s*<\/strong>/g)];
      assert.equal(labels.at(-1)?.[1], selected[1], 'answer letter in explanation');
    }
    const fields = [['prompt', vi.prompt, en.prompt], ['explanation', vi.explanation, en.explanation],
      ['answerHtml', vi.answerHtml, en.answerHtml], ...vi.options.map((v, n) => ['option ' + n, v, en.options[n]]),
      ...vi.answers.map((v, n) => ['answer ' + n, v, en.answers[n]])];
    for (const [field, before, after] of fields) {
      assert.deepEqual(sorted(tex(after)), sorted(tex(before)), field + ': formulas');
      const originalMath = rawTex(before);
      for (const formula of rawTex(after)) {
        if (!originalMath.includes(formula) && originalMath.some((original) => canonicalTex(original) === canonicalTex(formula) && validTex(original))) {
          assert.ok(validTex(formula), field + ': translated mathematical text must render');
        }
      }
      assert.deepEqual(sorted(numbers(after)), sorted(numbers(before)), field + ': numbers');
      const diagramLabels = (html) => [...String(html || '').matchAll(/<text\b[^>]*>\s*([A-Z](?:\d+)?)\s*<\/text>/g)].map((m) => m[1]);
      assert.deepEqual(sorted(diagramLabels(after)), sorted(diagramLabels(before)), field + ': diagram labels');
      assert.doesNotMatch(after || '', /\[\[LM(?:ONE)?\d+\]\]/, field + ': leaked placeholder');
      if (/(?:^|[\s>{])(?:của|với|được|và|là|tính|trong|bằng|không|một|các|hình|chứng minh|lời giải)(?=[\s}<.,:;]|$)/iu.test(after || '')) review.push({ id, field, text: after });
    }
  } catch (error) { failures.push({ id, error: error.message }); }
}
const countBy = (field) => Object.fromEntries([...new Set(bank.questions.map((q) => q[field]))].map((v) => [v, bank.questions.filter((q) => q[field] === v).length]));
try {
  const teacherKeys = (source) => {
    const result = teacherBankItems(source, /$^/);
    return { skipped: result.skipped, lessons: [...result.byLesson].map(([id, rows]) => [id, rows.map(row => [row.s, row.y, row.k, row.v])]) };
  };
  assert.deepEqual(teacherKeys(english), teacherKeys(bank), 'teacher question selection and grading keys');
} catch (error) { failures.push({ id: 'teacher-bank', error: error.message }); }
const report = { questions: bank.questions.length, englishQuestions: english.questions.length,
  publicQuestions: bank.counts.questions, worksheetOnlyQuestions: bank.questions.length - bank.counts.questions,
  templates: collect(bank).length, byGrade: countBy('grade'), byType: countBy('type'), failures, review };
const folder = path.join(__dirname, '../tmp/question-bank-english');
fs.mkdirSync(folder, { recursive: true });
fs.writeFileSync(path.join(folder, 'audit.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ ...report, failures: failures.length, review: review.length }, null, 2));
if (failures.length || review.length) process.exitCode = 1;
