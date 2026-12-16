#!/usr/bin/env node
'use strict';
// node tools/qa/hint-coverage.js [dist] [g10] [vi|en]
// First print chapter totals, then the complete queue in teaching priority order.
const fs = require('node:fs'), path = require('node:path');
const { hintSteps } = require('../../assets/tools/math-practice-bank');
function measure(dist, grade, lang) {
  const folder = path.resolve(dist, lang === 'vi' ? 'vi/giao-vien/bank' : 'teachers/bank');
  const json = file => JSON.parse(fs.readFileSync(path.join(folder, file + '.json'), 'utf8'));
  const index = json('practice/' + grade), cache = new Map(), rows = [], chapters = [];
  for (const ch of index.chapters) {
    const start = rows.length;
    for (const lesson of ch.lessons) for (const r of lesson.items) {
      const file = r.file === 'base' ? grade : 'nh/' + grade + '-' + r.file;
      if (!cache.has(file)) cache.set(file, json(file).items);
      const item = cache.get(file)[r.at];
      rows.push({ grade, chapter:ch.id, lesson:lesson.id, file, at:r.at, level:r.level, key:r.key,
        steps:hintSteps(item).length, item });
    }
    chapters.push({ id:ch.id, total:rows.length-start, hints:rows.slice(start).filter(x=>x.steps).length });
  }
  return { chapters, rows };
}
if (require.main === module) {
  const [, , dist = process.env.OUT_DIR || 'dist', only, lang = 'vi'] = process.argv;
  const missing = [];
  for (const grade of only && only !== 'all' ? [only] : [10,9,12,1,2,3,4,5,6,7,8,11].map(x=>'g'+x)) {
    const {chapters,rows} = measure(dist, grade, lang);
    for (const c of chapters) console.log(grade, c.id, c.hints+'/'+c.total);
    const n = rows.filter(x=>x.steps).length;
    console.log(lang, grade, n+'/'+rows.length, (100*n/rows.length).toFixed(2)+'%');
    const rank = x => ['NB','TH','VD','VDC',''].indexOf(x.level);
    missing.push(...rows.filter(x=>!x.steps).sort((x,y)=>rank(x)-rank(y)).map(x=>
      [grade, x.level, x.chapter, x.lesson, x.file+'#'+x.at, x.item.q.replace(/<[^>]*>/g,'').replace(/\s+/g,' ').slice(0,100)].join('\t')));
  }
  console.log(missing.join('\n'));
}
module.exports = measure;
