'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {hintSteps} = require('../../assets/tools/math-practice-bank');
const explain = require('../practice-steps');
const tips = require('../../data/practice-steps/tips.json');
test('Paired hints stay in their language and reserve the final answer for review', () => {
  for (const [lesson,a,b,c,d] of tips) {
    const item = {q:'<p>Different question</p>',y:'mc',k:'A',o:['x','y'],e:'<p>42</p>'};
    for (const [lang,first,second] of [['vi',a,b],['en',c,d]]) {
      assert.equal(explain(item,lesson,lang),item);
      const hints = hintSteps({...item,e:'<p>'+first+'</p><p>'+second+'</p>'+item.e});
      assert.ok(hints.length && hints[0].includes(first),lesson);
      assert.ok(!hints.join('').includes('42'));
    }
    assert.doesNotMatch(c+d,/[đĐăôưừ]/u);
  }
});