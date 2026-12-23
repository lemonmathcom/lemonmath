#!/usr/bin/env node
'use strict';
/* English templates for new :::quiz questions of the lessons, taken from the English lesson itself (23/12/2026).
 *
 * The English question bank is built from the Vietnamese one, so every new question text needs a template in
 * data/question-bank-english.json (tools/question-bank-english.js). Lessons already exist in both languages: this
 * command pairs question N of the Vietnamese lesson with question N of the English one and writes the template.
 * No network, no API key.
 *
 *   node tools/lesson-templates-en.js            list what is missing and what could not be paired
 *   node tools/lesson-templates-en.js --ghi      write the templates
 *
 * A text whose formulas differ between the languages is listed; add "id": "English with [[LMn]]" to
 * giao-viec/thuc-tien/mau-anh.json and run again. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const { lessonQuestions } = require('./question-bank');
const { FILE, mask, validate, needsTranslation, collect } = require('./question-bank-english');
const TOKEN = /\[\[LM(?:ONE)?\d+\]\]/g;
const { grades } = require('../data/curriculum.json');
const extraFile = path.join(root, 'giao-viec', 'thuc-tien', 'mau-anh.json');
const extra = fs.existsSync(extraFile) ? JSON.parse(fs.readFileSync(extraFile, 'utf8')) : {};
const at = (token) => Number(token.match(/\d+/)[0]);
const isTag = (v) => /^<(?!span class="tex")/.test(v);
// the same formula in either notation
const same = (v) => v.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/^\$|\$$/g, '')
  .replace(/\{,\}/g, '.').replace(/\\widehat\{?(\w+)\}?/g, '\\angle $1').replace(/\\div/g, ':').replace(/;/g, ',')
  .replace(/C_(\w+)\^(\w+)/g, '\\binom{$1}{$2}').replace(/\\text\{[^{}]*\}/g, '').replace(/[\s{}]/g, '');

function pair(vi, en) {
  const a = mask(vi), b = mask(en.replace(/&#39;/g, '’').replace(/to 1 decimal place/g, 'to the nearest tenth').replace(/to 2 decimal places/g, 'to the nearest hundredth'));
  const left = (a.source.match(TOKEN) || []).map((t) => ({ t, v: a.values[at(t)] }));
  const right = (b.source.match(TOKEN) || []).map((t) => ({ t, v: b.values[at(t)] }));
  if (left.length !== right.length) return null;
  const map = new Map(), free = [...left];
  const take = (r, test) => { const i = free.findIndex(test); if (i < 0) return false; map.set(r.t, free.splice(i, 1)[0].t); return true; };
  const rest = right.filter((r) => !take(r, (l) => isTag(l.v) === isTag(r.v) && (isTag(r.v) ? l.v === r.v : same(l.v) === same(r.v))));
  if (rest.length > 1 || (rest.length === 1 && isTag(rest[0].v) !== isTag(free[0].v))) return null; // one formula written differently is still certain
  rest.forEach((r) => map.set(r.t, free.shift().t));
  return b.source.replace(TOKEN, (t) => map.get(t));
}

function main() {
  const vi = lessonQuestions(grades).questions, english = new Map(lessonQuestions(grades, path.join(root, 'content', 'en')).questions.map((q) => [q.code + '#' + q.anchor, q]));
  const dictionary = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let added = 0; const failed = [];
  const done = new Set();
  for (const q of vi) {
    const e = english.get(q.code + '#' + q.anchor);
    const fields = [['prompt', q.prompt, e?.prompt], ['explanation', q.explanation, e?.explanation], ...q.options.map((o, i) => ['option', o, e?.options[i]])];
    for (const [name, v, w] of fields) {
      // the bank normalises formulas before masking: ask it for the exact source it will look up
      const [item] = collect({ papers: {}, questions: [{ ...q, title: '', prompt: v, options: [], answers: [], answerHtml: '', explanation: '', originalSource: '', tags: [] }] }, true);
      if (!item || !needsTranslation(item.source) || dictionary.entries[item.id]?.source === item.source || done.has(item.id)) continue;
      done.add(item.id);
      const target = extra[item.id] || (w && pair(v, w));
      try {
        if (!target) throw new Error('không ghép được');
        validate(item.source, target);
        dictionary.entries[item.id] = { source: item.source, en: target }; added++;
      } catch (error) { failed.push({ id: item.id, where: q.code + '#' + q.anchor + ' ' + name, why: error.message, vi: item.source, en: w && mask(w).source, values: item.values.map((x, i) => i + '=' + x).filter((x) => !/=<\/?p>/.test(x)) }); }
    }
  }
  console.log(`Ghép được ${added} mẫu câu, chưa ghép ${failed.length}.`);
  failed.forEach((f) => console.log(JSON.stringify(f, null, 1)));
  if (process.argv.includes('--ghi') && added) {
    const { entries, ...metadata } = dictionary;
    const lines = Object.entries(entries).map(([id, entry]) => `    ${JSON.stringify(id)}: ${JSON.stringify(entry)}`);
    fs.writeFileSync(FILE, `${JSON.stringify(metadata, null, 2).slice(0, -2)},\n  "entries": {\n${lines.join(',\n')}\n  }\n}\n`);
  }
  if (failed.length) process.exitCode = 1;
}
if (require.main === module) main();
module.exports = { pair };
