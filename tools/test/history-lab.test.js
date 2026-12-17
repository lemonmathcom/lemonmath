'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { tasks, render, chapters, advance } = require('../../assets/history-lab');
const { render: markdown } = require('../render');
const fs = require('node:fs');
const path = require('node:path');
const { marked } = require('marked');
const katex = require('katex');

for (const lang of ['vi', 'en']) {
  test(lang + ' has eleven short readings, the folk puzzle and a diagram for each exercise', () => {
    const read = file => fs.readFileSync(path.join(__dirname, '../../content', lang, file + '.md'), 'utf8')
      .replace(/^---[\s\S]*?\n---\s*/, '');
    const { html } = markdown(read('history-of-maths'), { lang, marked, katex, warn: assert.fail });
    const article = chapters(html, lang);
    assert.equal(article.match(/class="hl-reading"/g).length,11);
    assert.equal(article.match(/data-lab="farm"/g).length,1);
    assert.doesNotMatch(article,/\[\[history-more\]\]/);
    const ids = [...read('history-challenges').matchAll(/lesson:([a-z0-9-]+)/g)].map(m=>m[1]);
    assert.equal(ids.length,8);
    for (const id of [...ids,'farm']) {
      const content = render(id,lang);
      assert.match(content, /<svg class="hl-art"/);
      assert.match(content, /class="hl-paper"/);
      assert.match(content, /role="status"/);
      assert.doesNotMatch(content, /NaN|undefined/);
    }
  });
}

test('The same choices work in both languages at every step', () => {
  const check = (id,state) => {
    const [model] = tasks[id];
    const vi=model(true,state), en=model(false,state);
    const choices = r => r.buttons.map(([k,,off])=>[k,!!off]);
    assert.deepEqual(choices(vi),choices(en));
    assert.equal(vi.done,en.done);
    assert.doesNotMatch(vi.art+en.art+vi.note+en.note,/NaN|undefined/);
    assert.deepEqual(advance(id,state,'reset'),tasks[id][1]);
    return vi;
  };
  for (let n=0;n<=36;n++) assert.equal(check('farm',n).done,n===14);
  for (let n=1;n<=44;n++) assert.equal(check('lowest-common-multiple',n).done,n%3===2&&n%5===3&&n%7===2);
  for (let n=0;n<=3;n++) assert.ok(check('add-subtract-integers',n).art.includes('>'+(45-18*n>0?'+':'')+(45-18*n)+'</text>'));
  for (const n of [7,15,21,35,42,105]) assert.equal(check('highest-common-factor',n).done,n===21);
  const paths=new Set();
  for(let n=0;n<=15;n++){
    const t=check('binomial-theorem',n);
    if(n>5) paths.add(t.art);
  }
  assert.equal(paths.size,10);
  for(let n=0;n<=4;n++){
    assert.equal(check('prime-numbers',n).done,n===4);
    assert.equal(check('arc-length-sector-area',n).art.includes('9,9 cm'),n===4);
    assert.equal(check('events-classical-probability',[...'AAAB'].slice(0,n)).done,n===4);
  }
  for(let i=0;i<32;i++){
    const cuts=Array.from({length:5},(_,j)=>i&(1<<j)?2:3);
    const expected=cuts.filter(x=>x===2).length===3;
    assert.equal(check('g6-add-subtract-fractions',cuts).done,expected);
    assert.equal(check('g6-add-subtract-fractions',cuts.slice(0,4)).done,false);
  }
});
