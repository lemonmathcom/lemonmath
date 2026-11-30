/* Lemonmath · maths expressions, without eval.
 *
 * One reader for every place that turns typed maths into numbers:
 *   - tools/figures.js (the static :::graph pictures, at build time, in Node)
 *   - assets/graph.js (the same pictures made interactive with JSXGraph) and the Graphing Calculator
 *   - answer checking (:::answer boxes, MathLive input): is "(2x+2)/2" the same as "x + 1"? is "1/2" the same as "0,5"?
 *
 * Accepts what students and teachers type: 2x, 3(x+1), (x+1)(x-1), x^2, x², √x, √(x+1), |x|, π, sin x, sin(2x), e^x,
 * a decimal point, and a decimal comma when asked (0,5). Functions: sqrt cbrt root(n, x) abs sin cos tan cot arcsin
 * arccos arctan ln log (base 10) log(b, x) exp; two arguments may also be split by ";" (root(3; 8)), which is the only
 * safe way when decimal commas are on. Single letters are variables, except e (Euler's number).
 * The expression is turned into small JavaScript closures, never into code text: no eval, no new Function.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LMX = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var FN = {
    sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10,
    sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: function (x) { return 1 / Math.tan(x); },
    arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan   // no asin/acos/atan: "acos x" would hide "a cos x"
  };
  var FN2 = {   // two arguments, written f(a, b)
    root: function (n, x) { return x < 0 && Math.round(n) === n && n % 2 === 1 ? -Math.pow(-x, 1 / n) : Math.pow(x, 1 / n); },
    log: function (b, x) { return Math.log(x) / Math.log(b); }
  };
  var CONST = { pi: Math.PI, e: Math.E };
  var NAMES = Object.keys(FN).concat(Object.keys(FN2), Object.keys(CONST)).filter(function (v, i, a) { return a.indexOf(v) === i; })
    .sort(function (a, b) { return b.length - a.length; });   // longest first: "arcsin" before "sin"
  var MAX_LEN = 400;

  function ParseError(msg, at) { var e = new Error(msg); e.name = 'ParseError'; e.at = at; return e; }

  /* ---------- text -> tokens ---------- */
  function normalise(src) {
    return String(src)
      .replace(/[−‒–—]/g, '-').replace(/[×·⋅∙]/g, '*').replace(/÷/g, '/').replace(/[：∶]/g, '/')
      .replace(/²/g, '^2').replace(/³/g, '^3').replace(/π/g, 'pi').replace(/√/g, 'sqrt')
      .replace(/\s+/g, ' ').trim();
  }
  function tokenize(src, opt) {
    var s = normalise(src), out = [], i = 0, comma = !!(opt && opt.decimalComma);
    if (s.length > MAX_LEN) throw ParseError('too long', 0);
    while (i < s.length) {
      var c = s[i];
      if (c === ' ') { out.push({ t: 'sp', at: i }); i++; continue; }
      var m = (comma ? /^(\d+(?:[.,]\d+)?|[.,]\d+)/ : /^(\d+(?:\.\d+)?|\.\d+)/).exec(s.slice(i));
      if (m) { out.push({ t: 'num', v: parseFloat(m[1].replace(',', '.')), at: i }); i += m[1].length; continue; }
      if (/[a-zA-Z]/.test(c)) {
        var rest = s.slice(i).toLowerCase(), name = null;
        for (var k = 0; k < NAMES.length; k++) if (rest.indexOf(NAMES[k]) === 0) { name = NAMES[k]; break; }
        if (name) { out.push({ t: CONST[name] !== undefined && !FN[name] && !FN2[name] ? 'const' : 'fn', v: name, at: i }); i += name.length; continue; }
        out.push({ t: 'var', v: c, at: i }); i++; continue;   // x and X are different letters, as in maths
      }
      if ('+-*/^(),|'.indexOf(c) >= 0) { out.push({ t: c, at: i }); i++; continue; }
      if (c === ';') { out.push({ t: ',', at: i }); i++; continue; }   // root(3; 8): the Vietnamese way, where the comma is a decimal comma
      if (c === '[' || c === '{') { out.push({ t: '(', at: i }); i++; continue; }
      if (c === ']' || c === '}') { out.push({ t: ')', at: i }); i++; continue; }
      throw ParseError('unexpected "' + c + '"', i);
    }
    return out;
  }

  /* ---------- tokens -> tree ----------
     sum     = product (('+'|'-') product)*
     product = signed (('*'|'/') signed | implicit-factor)*
     signed  = ('-'|'+') signed | power
     power   = atom ('^' signed)?          (right-associative: 2^3^2 = 2^9; -x^2 = -(x^2))
     atom    = number | const | var | '(' sum ')' | '|' sum '|' | fn arguments                                */
  function parse(src, opt) {
    var toks = tokenize(src, opt).filter(function (t, i, a) { return t.t !== 'sp' || (a[i + 1] && a[i - 1]); });
    var p = 0, vars = {}, absDepth = 0;
    function peek() { while (toks[p] && toks[p].t === 'sp') p++; return toks[p]; }
    function next() { var t = peek(); p++; return t; }
    function expect(t) { var k = next(); if (!k || k.t !== t) throw ParseError('expected "' + t + '"', k ? k.at : -1); }
    function startsAtom(t) { return t && (t.t === 'num' || t.t === 'var' || t.t === 'const' || t.t === 'fn' || t.t === '(' || (t.t === '|' && absDepth === 0)); }
    function sum() {
      var l = product();
      for (;;) { var t = peek(); if (t && (t.t === '+' || t.t === '-')) { next(); l = { k: 'b', o: t.t, l: l, r: product() }; } else return l; }
    }
    function product() {
      var l = signed();
      for (;;) {
        var t = peek();
        if (t && (t.t === '*' || t.t === '/')) { next(); l = { k: 'b', o: t.t, l: l, r: signed() }; }
        else if (startsAtom(t) && !(t.t === 'num' && l.k === 'n' && !l.paren)) l = { k: 'b', o: '*', l: l, r: power() };   // 2x, 3(x+1), (x+1)(x-1), x sin x
        else return l;
      }
    }
    function signed() {
      var t = peek();
      if (t && t.t === '-') { next(); return { k: 'u', e: signed() }; }
      if (t && t.t === '+') { next(); return signed(); }
      return power();
    }
    function power() {
      var b = atom(), t = peek();
      if (t && t.t === '^') { next(); return { k: 'b', o: '^', l: b, r: signed() }; }
      return b;
    }
    function fnArg() {   // sin x, sin 2x, sin(2x), sqrt x
      var t = peek();
      if (t && t.t === '(') { next(); var e = sum(); expect(')'); return e; }
      var f = power();
      for (;;) { var u = peek(); if (u && (u.t === 'var' || u.t === 'const') ) f = { k: 'b', o: '*', l: f, r: power() }; else return f; }
    }
    function atom() {
      var t = next();
      if (!t) throw ParseError('unexpected end', -1);
      if (t.t === 'num') return { k: 'n', v: t.v };
      if (t.t === 'const') return { k: 'n', v: CONST[t.v], c: t.v };
      if (t.t === 'var') { vars[t.v] = 1; return { k: 'v', n: t.v }; }
      if (t.t === '(') { var e = sum(); expect(')'); e.paren = true; return e; }
      if (t.t === '|') { absDepth++; var a = sum(); absDepth--; expect('|'); return { k: 'f', f: 'abs', a: a }; }
      if (t.t === 'fn') {
        var u = peek();
        if (FN2[t.v] && u && u.t === '(') {   // root(3, x), log(2, x) — but log(x) is base 10
          var save = p; next(); var first = sum(), v = peek();
          if (v && v.t === ',') { next(); var second = sum(); expect(')'); return { k: 'f2', f: t.v, a: first, b: second }; }
          p = save;
        }
        if (!FN[t.v]) throw ParseError('"' + t.v + '" needs two numbers: ' + t.v + '(a, b)', t.at);
        if (u && u.t === '^') {   // sin^2 x = (sin x)^2
          next(); var ex = signed(); return { k: 'b', o: '^', l: { k: 'f', f: t.v, a: fnArg() }, r: ex };
        }
        return { k: 'f', f: t.v, a: fnArg() };
      }
      throw ParseError('unexpected "' + t.t + '"', t.at);
    }
    if (!toks.length) throw ParseError('empty', 0);
    var tree = sum();
    if (peek()) throw ParseError('unexpected "' + peek().t + '"', peek().at);
    return { tree: tree, vars: Object.keys(vars).sort() };
  }

  /* ---------- tree -> closure ---------- */
  function build(n) {
    switch (n.k) {
      case 'n': { var v = n.v; return function () { return v; }; }
      case 'v': { var name = n.n; return function (s) { var x = s[name]; return typeof x === 'number' ? x : NaN; }; }
      case 'u': { var e = build(n.e); return function (s) { return -e(s); }; }
      case 'f': { var f = FN[n.f], a = build(n.a); return function (s) { return f(a(s)); }; }
      case 'f2': { var g = FN2[n.f], a1 = build(n.a), b1 = build(n.b); return function (s) { return g(a1(s), b1(s)); }; }
      default: {
        var l = build(n.l), r = build(n.r);
        if (n.o === '+') return function (s) { return l(s) + r(s); };
        if (n.o === '-') return function (s) { return l(s) - r(s); };
        if (n.o === '*') return function (s) { return l(s) * r(s); };
        if (n.o === '/') return function (s) { return l(s) / r(s); };
        return function (s) { var b = l(s), x = r(s); return b < 0 && Math.round(1 / x) === 1 / x && Math.abs(1 / x) % 2 === 1 ? -Math.pow(-b, x) : Math.pow(b, x); };   // (-8)^(1/3) = -2
      }
    }
  }
  /** how long an expression is (number of pieces in its tree): "x+1" = 3, "(x^2-1)/(x-1)" = 9. Used to tell a fully
   *  simplified answer from a correct but unsimplified one. */
  function size(src, opt) {
    var count = function (n) { return 1 + (n.l ? count(n.l) : 0) + (n.r ? count(n.r) : 0) + (n.e ? count(n.e) : 0) + (n.a ? count(n.a) : 0) + (n.b ? count(n.b) : 0); };
    return count(parse(src, opt).tree);
  }
  /** compile("a*x^2 + b") -> f({x: 1, a: 2, b: 3}) = 5; f.vars = ['a', 'b', 'x'] */
  function compile(src, opt) {
    var p = parse(src, opt), fn = build(p.tree);
    var f = function (scope) { var y = fn(scope || {}); return typeof y === 'number' && isFinite(y) ? y : NaN; };
    f.vars = p.vars; f.src = String(src);
    return f;
  }
  function tryCompile(src, opt) { try { return compile(src, opt); } catch (e) { return null; } }

  /* ---------- drawing a function: points with gaps where it is undefined or jumps (1/x, tan x) ---------- */
  /**
   * sample(f, a, b, ylo, yhi, n) -> { xs, ys }: n + 1 points from a to b; NaN in ys = lift the pen.
   * f takes a number. The domain edges are found by halving (√x starts exactly at 0), and a jump through
   * infinity is never joined by a line.
   */
  function sample(f, a, b, ylo, yhi, n) {
    n = n || 600;
    var H = Math.max(1e-9, yhi - ylo), LO = ylo - 3 * H, HI = yhi + 3 * H, xs = [], ys = [];
    var ok = function (y) { return typeof y === 'number' && isFinite(y); };
    var clamp = function (y) { return y < LO ? LO : y > HI ? HI : y; };
    var gap = function () { if (ys.length && !isNaN(ys[ys.length - 1])) { xs.push(NaN); ys.push(NaN); } };
    var edge = function (xa, xb) {   // xa defined, xb not (or the other way): halve 30 times to find where it stops
      var fa = ok(f(xa));
      for (var k = 0; k < 30; k++) { var m = (xa + xb) / 2; if (ok(f(m)) === fa) xa = m; else xb = m; }
      return fa ? xa : xb;
    };
    var px = null, py = null;
    for (var k = 0; k <= n; k++) {
      var x = a + (b - a) * k / n, y = f(x);
      if (!ok(y)) {
        if (px !== null) { var ex = edge(px, x), ey = f(ex); if (ok(ey) && ex !== px) { xs.push(ex); ys.push(clamp(ey)); } }
        gap(); px = null; py = null; continue;
      }
      if (px === null && k > 0) { var ex2 = edge(x, a + (b - a) * (k - 1) / n), ey2 = f(ex2); if (ok(ey2) && ex2 !== x) { xs.push(ex2); ys.push(clamp(ey2)); } }
      else if (px !== null && Math.abs(y - py) > H) {
        // a big step: a steep curve, or a jump through infinity (pole)? Look at the middle.
        var mx = (px + x) / 2, my = f(mx), lo = Math.min(py, y), hi = Math.max(py, y);
        var pole = !ok(my) || my < lo - 1e-9 * H || my > hi + 1e-9 * H || ((py > HI || py < LO) && (y > HI || y < LO) && (py > 0) !== (y > 0));
        if (pole) gap();
      }
      xs.push(x); ys.push(clamp(y)); px = x; py = y;
    }
    return { xs: xs, ys: ys };
  }

  /**
   * roots(f, a, b, n) -> sorted x where f(x) = 0 on [a, b]: sign changes found by halving (60 steps), plus touching
   * zeros (x² at 0) found where |f| has a small local minimum. A sign change across a pole (1/x at 0) is not a root.
   */
  function roots(f, a, b, n) {
    n = n || 800;
    var out = [], h = (b - a) / n, ok = function (y) { return typeof y === 'number' && isFinite(y); };
    var xs = [], ys = [], scale = 0;
    for (var k = 0; k <= n; k++) { var x = a + h * k, y = f(x); xs.push(x); ys.push(y); if (ok(y)) scale = Math.max(scale, Math.abs(y)); }
    var tiny = Math.max(1e-12, scale * 1e-10);
    var add = function (x) { if (!out.some(function (r) { return Math.abs(r - x) < h * 0.51; })) out.push(Math.abs(x) < 1e-12 ? 0 : x); };
    for (var i = 0; i <= n; i++) {
      if (!ok(ys[i])) continue;
      if (Math.abs(ys[i]) <= tiny) { add(xs[i]); continue; }
      if (i < n && ok(ys[i + 1]) && ys[i] * ys[i + 1] < 0) {
        var lo = xs[i], hi = xs[i + 1], flo = ys[i];
        for (var t = 0; t < 60; t++) { var m = (lo + hi) / 2, fm = f(m); if (!ok(fm)) break; if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } }
        var r = (lo + hi) / 2, fr = f(r);
        if (ok(fr) && Math.abs(fr) < Math.max(1e-7, Math.min(Math.abs(ys[i]), Math.abs(ys[i + 1])))) add(r);   // a real zero, not a jump through a pole
      }
      if (i > 0 && i < n && ok(ys[i - 1]) && ok(ys[i + 1]) && Math.abs(ys[i]) < Math.abs(ys[i - 1]) && Math.abs(ys[i]) <= Math.abs(ys[i + 1]) && ys[i - 1] * ys[i + 1] > 0 && ys[i] * ys[i - 1] > 0) {
        // |f| dips without changing sign: golden-section search for the lowest point; a root if it reaches 0
        var g1 = xs[i - 1], g2 = xs[i + 1], R = 0.6180339887;
        for (var q = 0; q < 80; q++) { var c1 = g2 - R * (g2 - g1), c2 = g1 + R * (g2 - g1); if (Math.abs(f(c1)) < Math.abs(f(c2))) g2 = c2; else g1 = c1; }
        var gx = (g1 + g2) / 2;
        if (Math.abs(f(gx)) < Math.max(1e-9, scale * 1e-9)) add(gx);
      }
    }
    return out.sort(function (u, v) { return u - v; });
  }

  /* ---------- are two answers the same? ---------- */
  function seeded(seed) { return function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; }
  /**
   * equivalent(typed, key, { tol, decimalComma }) -> { ok, reason }
   * reason: 'syntax' (cannot read it), 'value' (a different answer), 'empty'.
   * Numbers are compared with tol (absolute, default 1e-9, relative for big numbers). Expressions with letters are
   * compared at 24 fixed pseudo-random points; points where either side is undefined are skipped, at least 8 must count.
   */
  function equivalent(typed, key, opt) {
    opt = opt || {};
    if (!String(typed || '').trim()) return { ok: false, reason: 'empty' };
    var a = tryCompile(typed, opt), b = tryCompile(key, { decimalComma: true });
    if (!b) b = tryCompile(key);
    if (!b) throw new Error('the key "' + key + '" cannot be read');
    if (!a) return { ok: false, reason: 'syntax' };
    var tol = opt.tol || 1e-9;
    var same = function (u, v) { return Math.abs(u - v) <= Math.max(tol, 1e-9 * Math.max(Math.abs(u), Math.abs(v))); };
    var vars = a.vars.concat(b.vars).filter(function (v, i, s) { return s.indexOf(v) === i; });
    if (!vars.length) { var u = a({}), v = b({}); return isFinite(u) && same(u, v) ? { ok: true } : { ok: false, reason: isFinite(u) ? 'value' : 'syntax' }; }
    var rnd = seeded(20261201), count = 0;
    for (var k = 0; k < 60 && count < 24; k++) {
      var s = {};
      vars.forEach(function (n) { s[n] = Math.round((rnd() * 7 - 3.3) * 1000) / 1000 + 0.0137; });   // never exactly an integer: avoids 1/(x-1) at x = 1
      var ua = a(s), ub = b(s);
      if (!isFinite(ua) || !isFinite(ub)) continue;
      if (!same(ua, ub)) return { ok: false, reason: 'value' };
      count++;
    }
    return count >= 8 ? { ok: true } : { ok: false, reason: 'value' };
  }

  /* ---------- LaTeX (from MathLive) -> the plain form above ---------- */
  function group(s, i) {   // s[i] === '{' -> [inside, index after '}']
    var d = 0;
    for (var k = i; k < s.length; k++) {
      if (s[k] === '{') d++;
      else if (s[k] === '}') { d--; if (!d) return [s.slice(i + 1, k), k + 1]; }
    }
    throw ParseError('missing "}"', i);
  }
  function arg(s, i) {   // a {group} or a single character / command after a command
    while (s[i] === ' ') i++;
    if (s[i] === '{') return group(s, i);
    if (s[i] === '\\') { var m = /^\\[a-zA-Z]+/.exec(s.slice(i)); if (m) return [m[0], i + m[0].length]; }
    return [s[i] || '', i + 1];
  }
  function fromLatex(tex, opt) {
    var dec = opt && opt.decimalComma ? ',' : '.';
    var s = String(tex)
      .replace(/\{,\}/g, dec).replace(/\\left|\\right|\\big|\\Big|\\bigg|\\Bigg/g, '')
      .replace(/\\[,;:! ]|\\quad|\\qquad|~/g, ' ')
      .replace(/\\(?:operatorname|mathrm|text|mathit)\{([^{}]*)\}/g, '$1')
      .replace(/\\cdot|\\times|\\ast/g, '*').replace(/\\div/g, '/')
      .replace(/\\lvert|\\rvert|\\vert|\\mid/g, '|').replace(/\\left\||\\right\|/g, '|')
      .replace(/\\pi/g, 'pi ').replace(/\\exponentialE/g, 'e').replace(/\\mathrm\{e\}/g, 'e');
    var out = '', i = 0;
    while (i < s.length) {
      var c = s[i];
      if (c === '\\') {
        var m = /^\\([a-zA-Z]+)/.exec(s.slice(i)), name = m ? m[1] : '';
        i += name.length + 1;
        if (/^[dt]?frac$/.test(name)) { var n1 = arg(s, i), d1 = arg(s, n1[1]); out += '((' + fromLatex(n1[0], opt) + ')/(' + fromLatex(d1[0], opt) + '))'; i = d1[1]; continue; }
        if (name === 'sqrt') {
          var idx = null;
          if (s[i] === '[') { var e = s.indexOf(']', i); idx = s.slice(i + 1, e); i = e + 1; }
          var r = arg(s, i); i = r[1];
          out += idx ? 'root(' + fromLatex(idx, opt) + ', ' + fromLatex(r[0], opt) + ')' : 'sqrt(' + fromLatex(r[0], opt) + ')';
          continue;
        }
        if (name === 'log' && s[i] === '_') { var b = arg(s, i + 1), x = arg(s, b[1]); out += 'log(' + fromLatex(b[0], opt) + ', ' + fromLatex(x[0], opt) + ')'; i = x[1]; continue; }
        if (FN[name] || name === 'arcsin' || name === 'arccos' || name === 'arctan') { out += ' ' + name + ' '; continue; }
        if (name === 'e') { out += 'e'; continue; }
        throw ParseError('cannot read \\' + name, i);
      }
      if (c === '^') { var p = arg(s, i + 1); out += '^(' + fromLatex(p[0], opt) + ')'; i = p[1]; continue; }
      if (c === '_') throw ParseError('cannot read a subscript', i);
      if (c === '{') { var g = group(s, i); out += '(' + fromLatex(g[0], opt) + ')'; i = g[1]; continue; }
      out += c; i++;
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  /** a number written the way the page's language writes it: 2,5 in Vietnamese, 2.5 in English; up to dp decimals, no trailing zeros */
  function fmt(v, lang, dp) {
    if (!isFinite(v)) return '—';
    var t = (Math.abs(v) < 1e-12 ? 0 : v).toFixed(dp === undefined ? 4 : dp).replace(/\.?0+$/, '');
    if (t === '-0') t = '0';
    return lang === 'vi' ? t.replace('.', ',').replace('-', '−') : t.replace('-', '−');
  }

  return { parse: parse, compile: compile, tryCompile: tryCompile, sample: sample, roots: roots, size: size, equivalent: equivalent, fromLatex: fromLatex, fmt: fmt, FUNCTIONS: Object.keys(FN).concat(Object.keys(FN2)) };
});
