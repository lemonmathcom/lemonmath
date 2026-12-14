'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const skills = require('../../data/core-skills.json');
const { offline, link, dir } = require('../core-skills.js');

const keys = {
  S03: ['7','9','5'], S04: ['4 + 4 + 4','5 + 5 + 5','6 + 6 + 6'],
  S05: ['3','5','7'], S06: ['9','10','12'], S07: ['6','2','3'],
  S08: ['23/20','5/6','17/12'], S09: ['<','>','>'], S10: ['60 000','96 000','170 000'],
  S16: ['16','32','130'], S17: ['3','2','3'], S20: ['5','6','7'], S21: ['6','5','41']
};

test('Bilingual skills have distinct options and independently checked keys', () => {
  assert.deepEqual(skills.map(s => s.id),Object.keys(keys));
  assert.equal(new Set(skills.map(s=>s.lesson)).size,12);
  for (const skill of skills) {
    assert.deepEqual(skill.items.map(q=>q.choices[0]),keys[skill.id]);
    for (const q of skill.items) {
      assert.equal(new Set(q.choices).size,3);
      for (const pair of [skill.title,skill.teach,skill.home,skill.hint,q.q,q.why]) {
        assert.equal(pair.length,2);
        assert.ok(pair.every(t=>t.trim()));
      }
    }
  }
});

for (const lang of ['vi','en']) {
  test(lang + ' pilot has three separate tasks per lesson and no remote dependencies offline', () => {
    const html=offline(lang);
    assert.doesNotMatch(html,/\bsrc=|<link |<form |<details open|\bfetch\s*\(/);
    assert.equal(link(lang,'unrelated',dir(lang)),'');
    for(const s of skills) {
      assert.ok(link(lang,s.lesson,dir(lang)).includes('#'+s.id+'"'));
      for(const phase of 'ABC') {
        assert.ok(html.includes('id="'+s.id+'-'+phase+'"'));
      }
    }
    assert.equal((html.match(/<li><b>/g)||[]).length,36);
    assert.equal((html.match(/<button type="button" data-print/g)||[]).length,48);
  });
}
