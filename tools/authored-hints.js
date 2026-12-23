'use strict';

/*
 * Hints written by hand (23/12/2026): data/hints/<language>/g<N>-<chapter>.json
 *   { "<question key>": { "k": "C", "h": ["hint 1", "hint 2", "hint 3"], "w": { "A": "why A is wrong", ... } } }
 * The key is the content ID in bank/practice/g<N>.json (tools/practice-bank.js), so an entry follows its question when the
 * bank grows. Formulas are written $...$. The build publishes the entries of a grade in bank/practice/g<N>-hints.json and
 * leaves out any entry whose question has gone or whose answer has changed.
 */
const fs = require('node:fs');
const path = require('node:path');
const DIR = path.join(__dirname, '../data/hints');
const LETTERS = 'ABCD';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const html = (text) => text.split('$').map((part, i) => i % 2 ? '<span class="tex">' + esc(part) + '</span>' : esc(part)).join('');

function invalid(entry) {
  if (!LETTERS.includes(entry.k) || entry.k.length !== 1) return 'đáp án';
  if (!Array.isArray(entry.h) || entry.h.length !== 3 || !entry.h.every((t) => t?.trim())) return 'cần đủ 3 gợi ý';
  if (Object.keys(entry.w || {}).sort().join('') !== LETTERS.replace(entry.k, '')) return 'cần giải thích đủ 3 phương án sai';
  if ([...entry.h, ...Object.values(entry.w)].some((t) => (t.match(/\$/g) || []).length % 2)) return 'lẻ dấu $';
  return '';
}

/* answers: Map of question key -> answer letter now in the bank */
function authoredHints(lang, grade, answers, warn = () => {}, dir = DIR) {
  const folder = path.join(dir, lang), out = {};
  if (!fs.existsSync(folder)) return null;
  for (const file of fs.readdirSync(folder).filter((f) => f.startsWith(grade + '-') && f.endsWith('.json')).sort()) {
    let skipped = 0;
    for (const [key, entry] of Object.entries(JSON.parse(fs.readFileSync(path.join(folder, file), 'utf8')))) {
      const problem = invalid(entry);
      if (problem) throw new Error('data/hints/' + lang + '/' + file + ', câu ' + key + ': ' + problem);
      if (answers.get(key) !== entry.k) { skipped++; continue; }
      out[key] = { h: entry.h.map(html), w: Object.fromEntries(Object.entries(entry.w).map(([letter, text]) => [letter, html(text)])) };
    }
    if (skipped) warn('gợi ý soạn tay ' + lang + '/' + file + ': bỏ qua ' + skipped + ' câu đã đổi đề, đổi đáp án hoặc không còn trong ngân hàng.');
  }
  return Object.keys(out).length ? out : null;
}

module.exports = { authoredHints, invalid, html };
