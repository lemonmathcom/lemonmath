'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { grades } = require('../../data/curriculum.json');
const labs = require('../labs/index.cjs');
const ids = require('../labs/ids.json');
const diagram = require('../labs/diagrams.cjs');

for (const grade of grades) {
  test('Vietnamese experiments, grade ' + grade.n, () => {
    const lessons = grade.chapters.flatMap(ch => ch.lessons);
    assert.deepEqual([...ids[grade.n-1]].sort(), lessons.map(ls=>ls.id).sort());
    for (const { id } of lessons) {
      const pair = labs.cases(id);
      assert.equal(pair.length, 2, id);
      assert.notEqual(pair[0].title, pair[1].title, id);
      assert.notEqual(pair[0].question, pair[1].question, id);
      for (const { title, question, control, frames } of pair) {
        const key = id + ' / ' + title;
        assert.ok(title && question && control && frames.length >= 3, key);
        assert.equal(new Set(frames.map(f=>String(f.label))).size, frames.length, key);
        const family = frames.map(f => f.drawing);
        const figures = family.map(d => diagram(d, family));
        assert.equal(new Set(figures).size, frames.length, key);
        for (const { label, caption, steps, drawing } of frames) {
          assert.ok(String(label).trim() && caption && steps.length >= 3 && steps.every(s=>typeof s === 'string' && s.trim()), key);
          const [type,a,b,c,d] = drawing;
          if (type === 'line') assert.ok(c <= Math.min(a,b) && Math.max(a,b) <= d && c < d, key);
          if (['strip','pie'].includes(type)) assert.ok(a >= 0 && a <= b && b > 0, key);
          if (type === 'grid') assert.ok(c >= 0 && c <= a*b, key);
          if (type === 'bars') assert.ok(a.every(v=>v>=0), key);
        }
      }
      const html = labs.render(id);
      assert.doesNotMatch(html, /NaN|undefined|Infinity|<script|<foreignObject|\[object Object\]/);
      assert.equal(html.match(/class="lm-demo"/g).length, 2);
      assert.equal(html.match(/<svg /g).length, pair.flatMap(p=>p.frames).length);
    }
  });
}
