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

function numbers(label, lang) {
  // Equal costs may be displayed as 92 nghìn and VND 92,000.
  let text = String(label);
  if (lang === 'en') text = text.replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
  else text = text.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.');
  return (text.match(/\d+(?:\.\d+)?/g) || []).map(Number);
}

test('English stories have matching settings and complete localised steps and diagrams', () => {
  const titles = new Set();
  for (const id of ids.flat()) {
    const original = labs.cases(id);
    const translated = labs.cases(id, 'en');
    const html = labs.render(id, 'en');
    assert.ok(html.includes('id="simulations"') && html.includes('Work through the steps'), id);
    assert.ok(!/[À-ÖØ-öø-ÿĐđĂăƠơƯưẠ-ỹ]|NaN|Infinity|undefined|\[object Object\]|<script|<foreignObject/.test(html), id);
    assert.equal(html.match(/class="lm-demo"/g).length, 2, id);
    assert.equal(html.match(/<svg /g).length, original.flatMap(p=>p.frames).length, id);
    for (const [k, item] of translated.entries()) {
      const key = id + ' / ' + item.title;
      assert.ok(item.title && item.question && item.control && !titles.has(item.title), key);
      titles.add(item.title);
      const drawings = item.frames.map(frame => frame.drawing);
      const figures = drawings.map(d => diagram(d, drawings, 'en'));
      assert.equal(new Set(figures).size, drawings.length, key);
      assert.equal(new Set(item.frames.map(f => String(f.label))).size, drawings.length, key);
      for (const [j, frame] of item.frames.entries()) {
        const source = original[k].frames[j];
        assert.equal(frame.steps.length, source.steps.length, key);
        assert.ok(frame.caption && String(frame.label).trim() && frame.steps.every(s => s.trim()), key);
        const vi = numbers(source.label, 'vi');
        const en = numbers(frame.label, 'en');
        if (String(source.label).includes('nghìn') && /VND/.test(frame.label) && !/thousand/i.test(frame.label)) {
          assert.deepEqual(en, vi.map(n => 1000 * n), key);
        } else {
          assert.deepEqual(en, vi, key);
        }
      }
    }
  }
});

test('English decimal points and group membership appear in the worked solutions', () => {
  const [music] = labs.cases('conditional-probability-intro', 'en');
  assert.match(music.frames[1].steps.join(' '), /10\/20 = 50%/);
  assert.match(diagram(['circle', 1.5], [['circle',1.5]], 'en'), />1\.5</);
  assert.match(diagram(['circle', 1.5], [['circle',1.5]], 'vi'), />1,5</);
});

test('bilingual openings use valid lesson slots and appear once per story', () => {
  const openings = require('../labs/openings.json');
  for (const [id, pair] of Object.entries(openings)) {
    assert.ok(ids.flat().includes(id), id);
    assert.equal(pair.length, 2);
    for (const lang of ['vi', 'en']) {
      const stories = labs.cases(id, lang);
      pair.forEach((entry, i) => {
        const intro = entry[lang];
        assert.ok(intro && stories[i].question.startsWith(intro + ' '), id);
        assert.equal(stories[i].question.split(intro).length, 2, id);
      });
    }
  }
});
