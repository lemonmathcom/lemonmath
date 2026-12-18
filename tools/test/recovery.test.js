'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const recovery = require('../recovery');

function openPage(pathname, offline, data) {
  const html = recovery('Lemonmath', offline);
  const el = () => ({
    children: [],
    append(child) { this.children.push(child); },
    prepend(child) { this.children.unshift(child); },
    after(child) { this.next = child; }
  });
  const main = el(), nav = el(), list = el(), saved = { hidden: true, querySelector: s => s === 'ul' ? list : {} };
  const document = {
    documentElement: {}, createElement: el, querySelector: () => main,
    getElementById: id => id === 'saved' ? offline && saved : { id, querySelector: () => nav }
  };
  const location = { pathname, reload() { this.retried = true; } };
  vm.runInNewContext(html.match(/<script>([^]*?)<\/script>/)[1], {
    location, document, localStorage: { getItem: () => data }
  });
  return { lang: main.children[0].id, first: nav.children[0], saved, list, location };
}

test('404 retains bilingual navigation without scripts and does not redirect', () => {
  const html = recovery('Lemonmath', false);
  assert.match(html, /content="noindex"/);
  assert.doesNotMatch(html, /http-equiv="refresh"/);
  for (const href of ['/vi/', '/', '/vi/#grades', '/#grades', '/vi/on-thi/', '/exams/']) {
    assert.ok(html.includes('href="' + href + '"'));
  }
});

test('grade shortcuts require exact route segments in the right language', () => {
  for (const [lang, prefix] of [['vi', '/vi/lop-'], ['en', '/grade-']]) {
    for (let n = 1; n <= 12; n++) {
      const path = prefix + n + '/';
      const page = openPage(path + 'missing', false);
      assert.equal(page.lang, lang);
      assert.equal(page.first.href, path);
    }
  }
  for (const path of ['/vi/lop-13/', '/grade-0/', '/grade-12x/', '/vi/grade-2/', '/grade-4/']) {
    assert.equal(openPage(path, false).first, undefined);
  }
});

test('offline shows valid unique packs and puts the current grade first', () => {
  const packs = ['/exams/sat/', '/vi/lop-5/', '/vi/lop-5/', '//example.org/', '/vi/lop-15/', '/vi/on-thi/act/'];
  const page = openPage('/vi/lop-5/x', true, JSON.stringify(packs.map(u => ({ u }))));
  assert.equal(page.saved.hidden, false);
  assert.deepEqual(page.list.children.map(li => li.children[0].href), ['/vi/lop-5/', '/exams/sat/', '/vi/on-thi/act/']);
});

test('retry works even if saved metadata cannot be read', () => {
  const page = openPage('/grade-8/x', true, '{');
  assert.equal(page.saved.hidden, true);
  assert.equal(page.first.textContent, 'Try again');
  page.first.onclick();
  assert.equal(page.location.retried, true);
});
