'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { render } = require('../why-maths');

function birthdayPercent(n) {
  let distinct = 1n;
  for (let i = 0; i < n; i++) distinct *= BigInt(365 - i);
  const all = 365n ** BigInt(n);
  return Number(((all - distinct) * 10000n + all / 2n) / all) / 100;
}

for (const lang of ['vi', 'en']) {
  test(lang + ' provides hints, working, feedback and an independent check for each level', () => {
    const { body } = render(lang, '/parent/', id => '/' + id + '/');
    const cards = body.split('<section class="wm-card"').slice(1).map(c => c.split('</section>')[0]);
    assert.equal(cards.length, 3);
    for (const [index, card] of cards.entries()) {
      const hints = card.split('class="wm-hints">')[1].split('</div>')[0];
      assert.equal(hints.match(/<summary>/g).length, 3);
      assert.equal(card.match(/<li>/g).length, [3, 3, 4][index]);
      assert.equal(card.match(/data-feedback="[^"]+"/g).length, 6);
      assert.match(card, /class="wm-why"/);
      assert.match(card, /class="wm-say"/);
      assert.match(card, /<noscript><details>/);
    }
    const marked = [...cards.join('').matchAll(/data-answer="(\d+)">([\s\S]*?)<\/div>/g)].map(([, key, choices]) => {
      const label = [...choices.matchAll(/<button [^>]+>([^<]+)<\/button>/g)][Number(key)][1];
      return Number(label.replace(/\D/g, ''));
    });
    assert.deepEqual(marked, [
      Math.ceil(14 / 4), Math.ceil(17 / 5),
      500000 * 0.8 * 1.2, 500000 * 1.2 * 0.8,
      Math.round(birthdayPercent(23)), Math.round(birthdayPercent(30))
    ]);
    for (const n of [22, 23, 30]) {
      assert(cards[2].includes(birthdayPercent(n).toLocaleString(lang) + '%'));
    }
  });
}
