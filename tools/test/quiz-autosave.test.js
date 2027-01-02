'use strict';
// Answers being worked on in a quiz stay on the device until hand-in (assets/site.js, 02/01/2027).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const script = fs.readFileSync(path.join(__dirname, '../../assets/site.js'), 'utf8');
const start = script.indexOf('  /* ---------- keep the answers being worked on');
const end = script.indexOf('  /* ---------- real exam papers', start);
const block = script.slice(start, end);

const QUIZ = '<section data-quiz><div class="qz-item"><input type="radio" name="q1" value="A"><input type="radio" name="q1" value="B"></div>' +
  '<div class="qz-item"><input type="text" class="qz-in"></div><p class="qz-actions"><button class="qz-submit">Nộp bài</button>' +
  '<button class="qz-retry" hidden>Làm lại</button></p></section>';

function page(store, html, primary) {
  const dom = new JSDOM('<!doctype html><html lang="vi"><body class="' + (primary ? 'lvl-primary' : 'lvl-high') + '">' + (html || QUIZ) + '</body></html>',
    { url: 'https://lemonmath.com/vi/tai-lieu/de-mau/' });
  const d = dom.window.document;
  const ctx = {
    d, isVi: true, location: dom.window.location, Date, JSON, Array,
    $: (s, r) => (r || d).querySelector(s), $$: (s, r) => Array.prototype.slice.call((r || d).querySelectorAll(s)),
    lsGet: (k) => (k in store ? store[k] : null), lsSet: (k, v) => { store[k] = v; }
  };
  vm.runInNewContext(block, ctx);
  return { d, win: dom.window };
}
const fire = (win, el, type) => el.dispatchEvent(new win.Event(type, { bubbles: true }));

test('answers come back after a reload, with a note, and go once handed in', () => {
  const store = {};
  let { d, win } = page(store);
  const [, b] = d.querySelectorAll('input[type=radio]');
  b.checked = true; fire(win, b, 'change');
  const t = d.querySelector('.qz-in'); t.value = '2,5'; fire(win, t, 'input');
  assert.ok(store['lm-qz-ans:/vi/tai-lieu/de-mau/#0']);

  ({ d, win } = page(store));
  assert.equal(d.querySelectorAll('input[type=radio]')[1].checked, true);
  assert.equal(d.querySelector('.qz-in').value, '2,5');
  assert.match(d.querySelector('.qz-kept').textContent, /những câu làm dở/);

  d.querySelector('.qz-submit').click();
  assert.equal(store['lm-qz-ans:/vi/tai-lieu/de-mau/#0'], '');
  assert.equal(d.querySelector('.qz-kept'), null);
  ({ d } = page(store));
  assert.equal(d.querySelector('.qz-kept'), null);
  assert.equal(d.querySelector('.qz-in').value, '');
});

test('a changed quiz or an old save starts clean; primary pages say "em"', () => {
  const key = 'lm-qz-ans:/vi/tai-lieu/de-mau/#0';
  const store = { [key]: JSON.stringify({ t: Date.now(), v: [1, 0] }) };
  let { d } = page(store);
  assert.equal(d.querySelector('.qz-kept'), null);
  assert.equal(store[key], '');

  store[key] = JSON.stringify({ t: Date.now() - 4 * 864e5, v: [0, 1, 'x'] });
  ({ d } = page(store));
  assert.equal(d.querySelector('.qz-in').value, '');

  store[key] = JSON.stringify({ t: Date.now(), v: [1, 0, '3'] });
  ({ d } = page(store, null, true));
  assert.match(d.querySelector('.qz-kept').textContent, /em làm dở/);
});
