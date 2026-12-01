/* Tests for the shared exercise generator (assets/tools/exgen.js): every answer is checked independently. Run: node --test tools/test/*.test.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../../assets/tools/exgen.js');
const X = require('../../assets/tools/expr.js');
const val = (q) => q.n / q.d;
/** the TeX of a question -> an expression LMX can read */
function texToExpr(tex) {
  let s = tex.replace(/\$/g, '').replace(/= \\,\?/, '').replace(/\\,/g, '').replace(/\{,\}/g, '.');
  for (let i = 0; i < 4; i++) s = s.replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))');
  return s.replace(/\\times|\\cdot/g, '*').replace(/\\mathbin\{:\}|\\div/g, '/').replace(/\\left|\\right/g, '').replace(/\^\{([^{}]*)\}/g, '^($1)').trim();
}
const LANGS = ['vi', 'en'];

test('every topic, kind and level gives exact, correct answers', () => {
  let n = 0;
  for (const tp of E.TOPICS) for (const k of tp.kinds) for (const level of [1, 2, 3]) for (const lang of LANGS) {
    const ps = E.set({ topic: tp.id, kind: k, level, lang }, 40, 1000 + level);
    assert.ok(ps.length === 40, tp.id + k + level);
    for (const p of ps) {
      n++;
      assert.ok(p.q && p.ans && p.steps.length && p.hint, tp.id + ' ' + k);
      if (['add', 'sub', 'mul', 'div', 'dec', 'frac', 'int'].includes(tp.id) || (tp.id === 'pow' && k === 'value')) {
        const got = X.compile(texToExpr(p.q))({});
        assert.ok(Math.abs(got - val(p.a.v)) < 1e-9 * Math.max(1, Math.abs(got)), p.q + ' -> ' + got + ' vs ' + p.ans);
        if (['add', 'sub', 'mul', 'div'].includes(tp.id)) assert.ok(p.a.v.d === 1 && p.a.v.n >= 0, 'whole-number answer: ' + p.q);
        if (tp.id === 'dec') assert.ok(!/\\dfrac/.test(p.ans), 'decimal answer written as a decimal: ' + p.ans);
      } else if (tp.id === 'pow') {
        const m = /(\d+)\^\{(\d+)\} (\\cdot|\\mathbin\{:\}|\\div) \d+\^\{(\d+)\}/.exec(p.q);
        assert.equal(p.a.e, k === 'mul' ? +m[2] + +m[4] : m[2] - m[4]); assert.ok(p.a.e >= 1);
      } else if (tp.id === 'lin') {
        const [l, r] = p.q.replace(/\$/g, '').split(' = ');
        const x = val(p.a.v), f = (e) => X.compile(texToExpr(e))({ x });
        assert.ok(Math.abs(f(l) - f(r)) < 1e-9, p.q + ' at x = ' + x);
      } else if (tp.id === 'quad') {
        const lhs = p.q.replace(/\$/g, '').split(' = ')[0], f = X.compile(texToExpr(lhs));
        if (p.a.t === 'none') { const c = (p.key.match(/-?\d+/g) || []).map(Number); assert.ok(c[1] * c[1] - 4 * c[0] * c[2] < 0, p.q); }
        else p.a.v.forEach((r) => assert.ok(Math.abs(f({ x: val(r) })) < 1e-9, p.q + ' root ' + val(r)));
      } else if (tp.id === 'pct') {
        assert.ok(Number.isInteger(val(p.a.v)), 'nice percentage answer: ' + p.q);
      }
      if (tp.id === 'frac') assert.ok(p.a.v.d > 0, p.q);
    }
  }
  assert.ok(n > 2500);
});

test('a seed gives the same set again; no repeats in one set', () => {
  const o = { topic: 'frac', kind: 'mix', level: 2, lang: 'vi' };
  const a = E.set(o, 20, 42).map((p) => p.q), b = E.set(o, 20, 42).map((p) => p.q), c = E.set(o, 20, 43).map((p) => p.q);
  assert.deepEqual(a, b); assert.notDeepEqual(a, c); assert.equal(new Set(a).size, 20);
  const small = E.set({ topic: 'mul', kind: 'table', level: 1, lang: 'en' }, 30, 5);   // 8 × 10 = 80 possibilities
  assert.equal(new Set(small.map((p) => p.key)).size, 30);
});

test('the range limits whole-number sums and differences', () => {
  for (const p of E.set({ topic: 'add', level: 1, max: 10, lang: 'vi' }, 30, 9)) assert.ok(val(p.a.v) <= 10 && val(p.a.v) >= 2, p.q);
  for (const p of E.set({ topic: 'sub', level: 3, max: 100000, lang: 'vi' }, 30, 9)) assert.ok(val(p.a.v) >= 0, p.q);
});

test('reading typed answers', () => {
  const r = (s, l = 'vi') => { const q = E.readNum(s, l); return q && q.n + '/' + q.d; };
  assert.equal(r('12'), '12/1'); assert.equal(r('-3'), '-3/1'); assert.equal(r('2,5'), '5/2'); assert.equal(r('2.5', 'en'), '5/2'); assert.equal(r('−3/4'), '-3/4');
  assert.equal(r('1 1/2'), '3/2'); assert.equal(r('25%'), '25/1'); assert.equal(r('12,345', 'en'), '12345/1'); assert.equal(r('abc'), null); assert.equal(r('1/0'), null);
});

test('checking answers: right, wrong, unreadable, not simplified, not a power', () => {
  const R = E.rng(3);
  const frac = { a: { t: 'num', v: E.Q(3, 4), simplest: true } };
  assert.deepEqual(E.check(frac, '3/4', 'vi'), { ok: true }); assert.deepEqual(E.check(frac, '6/8', 'vi'), { ok: 'half', why: 'simplify' });
  assert.deepEqual(E.check(frac, '0,75', 'vi'), { ok: true }); assert.equal(E.check(frac, '2/3', 'vi').why, 'wrong'); assert.equal(E.check(frac, 'ba phần tư', 'vi').why, 'read'); assert.equal(E.check(frac, '', 'vi').why, 'empty');
  const lin = { a: { t: 'num', v: E.Q(-2) } };
  assert.equal(E.check(lin, 'x = -2', 'vi').ok, true); assert.equal(E.check(lin, 'x=−2', 'en').ok, true);
  const quad = { a: { t: 'set', v: [E.Q(-3), E.Q(2)] } };
  assert.equal(E.check(quad, '2; -3', 'vi').ok, true); assert.equal(E.check(quad, 'x1 = -3, x2 = 2', 'en').ok, true); assert.equal(E.check(quad, '2', 'vi').ok, false);
  assert.equal(E.check({ a: { t: 'none' } }, 'Vô nghiệm', 'vi').ok, true); assert.equal(E.check({ a: { t: 'none' } }, 'no real solutions', 'en').ok, true);
  const pw = { a: { t: 'pow', b: 2, e: 8 } };
  assert.equal(E.check(pw, '2^8', 'vi').ok, true); assert.equal(E.check(pw, '2^{8}', 'vi').ok, true); assert.deepEqual(E.check(pw, '256', 'vi'), { ok: 'half', why: 'form' }); assert.equal(E.check(pw, '2^7', 'vi').ok, false);
  const pct = E.make(R, { topic: 'pct', kind: 'what', level: 1, lang: 'vi' });
  assert.equal(E.check(pct, pct.a.v.n + '%', 'vi').ok, true);
});

test('generated answers always pass their own checker', () => {
  for (const tp of E.TOPICS) for (const lang of LANGS) for (const p of E.set({ topic: tp.id, kind: 'mix', level: 3, lang }, 25, 77)) {
    let typed;
    if (p.a.t === 'none') typed = lang === 'vi' ? 'vô nghiệm' : 'no solution';
    else if (p.a.t === 'pow') typed = p.a.b + '^' + p.a.e;
    else if (p.a.t === 'set') typed = p.a.v.map((q) => q.n + (q.d > 1 ? '/' + q.d : '')).join(lang === 'vi' ? '; ' : ', ');
    else typed = p.a.v.n + (p.a.v.d > 1 ? '/' + p.a.v.d : '');
    assert.equal(E.check(p, typed, lang).ok, true, p.q + ' typed ' + typed);
  }
});
