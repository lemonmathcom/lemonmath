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

/* ---------- grades 11 and 12: each answer worked out again in a different way ---------- */
const texNum = (s) => { s = s.trim(); const m = /^(-?)\\dfrac\{(\d+)\}\{(\d+)\}$/.exec(s); return m ? (m[1] ? -1 : 1) * m[2] / m[3] : Number(s.replace(/\\,/g, '')); };
const fOf = (tex) => X.compile(texToExpr(tex));
const close = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
test('grades 11 and 12: sequences, logarithms, equations, derivatives, max/min and integrals are right', () => {
  let n = 0;
  for (const tp of ['seq', 'log', 'expeq', 'deriv', 'ext', 'integ']) for (const k of E.topic(tp).kinds) for (const level of [1, 2, 3]) for (const lang of LANGS) {
    for (const p of E.set({ topic: tp, kind: k, level, lang }, 40, 300 + level)) {
      n++;
      const ans = val(p.a.v), q = p.q.replace(/\$/g, ' ');
      assert.ok(p.steps.length && p.hint && !/undefined|NaN/.test(JSON.stringify(p)), p.q);
      if (tp === 'seq') {
        const N = +[...q.matchAll(/_\{(\d+)\}/g)].pop()[1];   // the term or sum asked for is the last one named
        const u = (i) => texNum(new RegExp('u_\\{?' + i + '\\}? = (\\S+(?:\\{\\d+\\}\\{\\d+\\})?)').exec(q)[1]);
        const r = /[dq] = (-?\\dfrac\{\d+\}\{\d+\}|-?\d+)/.exec(q);
        let want;
        if (/u_1 =/.test(q)) {
          const u1 = u(1), step = texNum(r[1]);
          if (/cộng|arithmetic/.test(q)) want = /S_/.test(q) ? N * (2 * u1 + (N - 1) * step) / 2 : u1 + (N - 1) * step;
          else if (/S_/.test(q)) { let s = 0; for (let i = 0; i < N; i++) s += u1 * step ** i; want = s; }
          else want = u1 * step ** (N - 1);
        } else {
          const [i, j] = [...q.matchAll(/u_\{(\d+)\} = /g)].map((m) => +m[1]), d = (u(j) - u(i)) / (j - i);
          want = u(i) + (N - i) * d;
        }
        assert.ok(close(ans, want), p.q + ' -> ' + ans + ' vs ' + want);
      } else if (tp === 'log') {
        const terms = [...q.matchAll(/([+-]?)\s*\\log_\{(\d+)\} (\\dfrac\{\d+\}\{\d+\}|\d+(?:\\,\d{3})*)/g)];
        const want = terms.reduce((s, m) => s + (m[1] === '-' ? -1 : 1) * Math.log(texNum(m[3])) / Math.log(+m[2]), 0);
        assert.ok(close(ans, want, 1e-9), p.q + ' -> ' + ans + ' vs ' + want);
      } else if (tp === 'expeq') {
        const [l, r] = q.trim().split(' = ');
        if (k === 'exp') { const m = /^(\d+)\^\{(.+)\}$/.exec(l); assert.ok(close((+m[1]) ** fOf(m[2])({ x: ans }), texNum(r)), p.q); }
        else {
          const a = +/\\log_\{(\d+)\}/.exec(l)[1], L = fOf(l.replace(/\\log_\{\d+\}/, '').trim())({ x: ans });
          assert.ok(L > 0, 'inside the domain: ' + p.q);
          if (/\\log/.test(r)) assert.ok(close(L, fOf(r.replace(/\\log_\{\d+\}/, '').trim())({ x: ans })), p.q);
          else assert.ok(close(L, a ** Number(r)), p.q);
        }
      } else if (tp === 'deriv') {
        const f = fOf(/f\(x\) = (.+?)\s*[.,] /.exec(q)[1].trim()), x0 = +/f'\((-?\d+)\)/.exec(q)[1], h = 1e-5;
        const want = (f({ x: x0 + h }) - f({ x: x0 - h })) / (2 * h);
        assert.ok(Math.abs(ans - want) < 1e-4 * Math.max(1, Math.abs(want)), p.q + ' -> ' + ans + ' vs ' + want);
      } else if (tp === 'ext') {
        const f = fOf(/f\(x\) = (.+?) (trên|on)/.exec(q)[1].trim()), [lo, hi] = /\[(-?\d+)[;,] (-?\d+)\]/.exec(q).slice(1).map(Number);
        let best = k === 'max' ? -Infinity : Infinity;
        for (let i = 0; i <= (hi - lo) * 1000; i++) { const v = f({ x: lo + i / 1000 }); best = k === 'max' ? Math.max(best, v) : Math.min(best, v); }
        assert.ok(close(ans, best, 1e-9), p.q + ' -> ' + ans + ' vs ' + best);
        assert.ok(Number.isInteger(ans));
      } else {
        const m = /\\int_\{(-?\d+)\}\^\{(-?\d+)\} \((.+)\)\\,\\mathrm\{d\}x/.exec(q), [a, b] = [+m[1], +m[2]], f = fOf(m[3]);
        let s = 0; const N = 600, hh = (b - a) / N;
        for (let i = 0; i <= N; i++) s += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * f({ x: a + i * hh });
        assert.ok(close(ans, s * hh / 3, 1e-9), p.q + ' -> ' + ans + ' vs ' + s * hh / 3);   // Simpson's rule is exact for cubics
      }
    }
  }
  assert.ok(n > 1500);
  assert.deepEqual(E.TOPICS.filter((t) => t.grades[1] >= 11).map((t) => t.id).sort(), ['deriv', 'expeq', 'ext', 'integ', 'log', 'seq']);
});
