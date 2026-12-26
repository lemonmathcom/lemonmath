'use strict';
const fs = require('node:fs');
const path = require('node:path');
const key = q => q.code + '#' + q.anchor;

function latest(current, previous, last) {
  const added = [...current].filter(id => !previous.has(id));
  return added.length ? added : [...new Set(last)].filter(id => current.has(id));
}

async function published(file) {
  if (!/^question-bank-data(?:-[a-f0-9]{16})?\.json$/.test(file)) throw Error('Invalid bank filename');
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch('https://lemonmath.com/assets/' + file + (file === 'question-bank-data.json' ? '?build=' + Date.now() : ''), {
        headers: { 'User-Agent': 'lemonmath-build', 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(30000)
      });
      if (!res.ok) throw Error(file + ' HTTP ' + res.status);
      return await res.json();
    } catch (e) {
      if (attempt === 2) throw e;
      await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }
}

// Compare with the last published Vietnamese bank, even when several pushes share one deployment.
// Unchanged parts have content-addressed names and are already available in the new build.
async function update(out, bank, read = published) {
  const dir = path.join(out, 'assets');
  const file = 'question-bank-data.json';
  const index = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const old = await read(file);
  const current = new Set(bank.questions.map(key));
  const previous = new Set();
  let total = 0;
  function collect(rows) {
    for (const q of rows) previous.add(key(q));
    total += rows.length;
  }
  if (old.questions) collect(old.questions);
  else for (const part of old.questionFiles) {
    collect(index.questionFiles?.includes(part)
      ? JSON.parse(fs.readFileSync(path.join(dir, part), 'utf8')) : await read(part));
  }
  if (!total || total !== old.counts.questions) throw Error('Incomplete previous bank');
  // The initial batch is the last import before the site began storing latestKeys.
  const ids = latest(current, previous, old.latestKeys ?? require('../data/question-bank-initial-batch.json'));
  fs.writeFileSync(path.join(dir, file), JSON.stringify({ ...index, latestKeys: ids }));
  console.log('Latest additions to the public bank: ' + ids.length);
  return ids.length;
}
module.exports = { latest, update };
