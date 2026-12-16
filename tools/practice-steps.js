'use strict';
// Supplement short solutions at build time. Identify a reviewed question by its
// contents in each language so reordering or reusing a source cannot affect it.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const dir = path.join(__dirname, '../data/practice-steps');
const tips = require('../data/practice-steps/tips.json');
const rows = new Map();
for (const file of fs.readdirSync(dir).filter(f => /^\d+\.json$/.test(f))) {
  for (const [i, vi, en] of JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'))) {
    if (!tips[i]) throw Error('Invalid tip in ' + file);
    rows.set('vi:' + vi, tips[i]);
    rows.set('en:' + en, tips[i]);
  }
}
module.exports = function explain(item, lesson, lang) {
  const id = crypto.createHash('sha256').update(JSON.stringify([item.q,item.o,item.k])).digest('hex').slice(0,24);
  const tip = rows.get(lang + ':' + id);
  if (!tip || tip[0] !== lesson) return item;
  const step = lang === 'vi' ? 1 : 3;
  return { ...item, e: '<p>' + tip[step] + '</p><p>' + tip[step+1] + '</p>' + item.e };
};
