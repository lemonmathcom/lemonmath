/*
 * Lemonmath: writes formulas the way Vietnamese textbooks print them (09/12/2026, chủ dự án yêu cầu).
 *
 *   1. A fraction typed with a slash, a/b, (2x-1)/(x-1), \sqrt{9-x^2}/(x^2-3x-4), becomes a stacked fraction
 *      \dfrac{a}{b} (\frac inside exponents, indices and other fractions). Brackets around an operand go,
 *      brackets that hold a new fraction grow with it (\left( … \right)).
 *   2. The range under max, min and lim goes under the word, also inside a sentence: \max\limits_{[0;3]}.
 *
 * The same function runs in the build (tools/build.js patches katex.renderToString) and in the browser
 * (appended to assets/katex/katex.min.js), so every formula of the site, drawn early or late, comes out the same.
 * Anything it is not sure about stays as written: "//" (parallel), units inside \text or \mathrm, a slash with
 * nothing on one side, unbalanced braces. lmTex(lmTex(x)) === lmTex(x).
 */
(function (root) {
  'use strict';

  var GREEK = 'alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi omicron pi varpi rho varrho sigma varsigma tau upsilon phi varphi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Upsilon Phi Psi Omega';
  var SYMBOL = {};                                   // a single symbol, like a letter
  (GREEK + ' infty ell hbar partial nabla imath jmath aleph varnothing emptyset').split(' ').forEach(function (n) { SYMBOL['\\' + n] = 1; });
  var FUNC = {};                                     // sin x: takes what follows as its argument
  'sin cos tan cot sec csc arcsin arccos arctan sinh cosh tanh coth ln log lg exp det gcd deg arg'.split(' ').forEach(function (n) { FUNC['\\' + n] = 1; });
  var ARGS = {                                       // number of required arguments
    '\\sqrt': 1, '\\overline': 1, '\\underline': 1, '\\bar': 1, '\\vec': 1, '\\overrightarrow': 1, '\\overleftarrow': 1,
    '\\overleftrightarrow': 1, '\\hat': 1, '\\widehat': 1, '\\tilde': 1, '\\widetilde': 1, '\\dot': 1, '\\ddot': 1, '\\check': 1,
    '\\breve': 1, '\\acute': 1, '\\grave': 1, '\\mathring': 1, '\\overarc': 1, '\\wideparen': 1,
    '\\mathbf': 1, '\\boldsymbol': 1, '\\bm': 1, '\\mathbb': 1, '\\mathcal': 1, '\\mathit': 1, '\\mathsf': 1, '\\mathfrak': 1,
    '\\boxed': 1, '\\cancel': 1, '\\overbrace': 1, '\\underbrace': 1, '\\mathop': 1, '\\mathord': 1, '\\pmb': 1,
    '\\frac': 2, '\\dfrac': 2, '\\tfrac': 2, '\\cfrac': 2, '\\binom': 2, '\\dbinom': 2, '\\tbinom': 2,
    '\\overset': 2, '\\underset': 2, '\\stackrel': 2
  };
  var FRAC_ARGS = { '\\frac': 1, '\\dfrac': 1, '\\tfrac': 1, '\\cfrac': 1, '\\binom': 1, '\\dbinom': 1, '\\tbinom': 1 };
  var TEXT = {};                                     // words, units, labels: never touched inside, never part of a fraction
  'text textrm textbf textit textsf texttt textnormal mbox hbox mathrm rm operatorname operatorname* href url color textcolor tag label'.split(' ').forEach(function (n) { TEXT['\\' + n] = 1; });
  var THIN = { '\\,': 1, '\\!': 1, '\\;': 1, '\\:': 1, '\\>': 1 };   // thin spaces inside a product (1\,000)
  var OPEN = { '(': ')', '[': ']', '\\{': '\\}', '\\lbrace': '\\rbrace', '\\lfloor': '\\rfloor', '\\lceil': '\\rceil', '\\langle': '\\rangle' };
  var CLOSE = { ')': 1, ']': 1, '\\}': 1, '\\rbrace': 1, '\\rfloor': 1, '\\rceil': 1, '\\rangle': 1 };

  function Bad() {}

  /* ---- reading ---- */
  function lex(s) {
    var out = [], i = 0, n = s.length, m;
    while (i < n) {
      var c = s[i];
      if (c === '\\') {
        m = /^\\[a-zA-Z]+/.exec(s.slice(i, i + 40));
        var name = m ? m[0] : s.slice(i, i + 2);
        if (name === '\\operatorname' && s[i + name.length] === '*') name += '*';
        out.push({ k: 'cmd', v: name }); i += name.length;
      } else if (/\s/.test(c)) {
        m = /^\s+/.exec(s.slice(i)); out.push({ k: 'sp', v: m[0] }); i += m[0].length;
      } else if (c === '%') { throw new Bad(); }   // a TeX comment: leave the whole formula alone
      else { out.push({ k: 'ch', v: c }); i++; }
    }
    return out;
  }
  function braces(tokens) {
    var stack = [[]];
    tokens.forEach(function (t) {
      if (t.k === 'ch' && t.v === '{') stack.push([]);
      else if (t.k === 'ch' && t.v === '}') {
        if (stack.length < 2) throw new Bad();
        var c = stack.pop(); stack[stack.length - 1].push({ k: 'g', c: c });
      } else stack[stack.length - 1].push(t);
    });
    if (stack.length !== 1) throw new Bad();
    return stack[0];
  }
  var isCh = function (x, v) { return x && x.k === 'ch' && (v == null || x.v === v); };
  var isCmd = function (x, v) { return x && x.k === 'cmd' && (v == null || x.v === v); };
  var stop = function (x) { return isCh(x, '&') || isCmd(x, '\\\\') || isCmd(x, '\\cr'); };

  /* brackets become nodes { k: 'd', pre, o, c, cpre, cl, sized, left }:
   * ( … ), [ … ), \{ … \}, \left. … \right|, \big( … \big), | … |.
   * pre/cpre: what stands before the opening/closing delimiter (\left, \bigl …), o/cl: the delimiter tokens. */
  var SIZED = {};
  'big Big bigg Bigg bigl Bigl biggl Biggl bigr Bigr biggr Biggr bigm Bigm'.split(' ').forEach(function (n) { SIZED['\\' + n] = 1; });
  function delimAfter(seq, i) {                       // \left( : the tokens up to and with the delimiter, or null
    var raw = [seq[i]], j = i + 1;
    while (seq[j] && seq[j].k === 'sp') raw.push(seq[j++]);
    if (!seq[j] || (seq[j].k !== 'ch' && seq[j].k !== 'cmd')) return null;
    return { pre: raw, tok: seq[j], end: j };
  }
  function delims(seq) {
    var frames = [{ items: [] }], sqrtIdx = 0;
    var top = function () { return frames[frames.length - 1]; };
    var flat = function (f) { var p = top(); p.items.push.apply(p.items, f.pre); p.items.push(f.o); p.items.push.apply(p.items, f.items); };
    var close = function (f, pre, tok) { top().items.push({ k: 'd', pre: f.pre, o: f.o, c: bars(f.items), cpre: pre, cl: tok, left: !!f.left, sized: !!f.sized }); };
    for (var i = 0; i < seq.length; i++) {
      var x = seq[i], key = x.k === 'ch' || x.k === 'cmd' ? x.v : null;
      if (x.k === 'g') { top().items.push({ k: 'g', c: delims(x.c) }); continue; }
      if (isCmd(x, '\\left') || isCmd(x, '\\right')) {
        var lr = delimAfter(seq, i);
        if (!lr) throw new Bad();
        i = lr.end;
        if (x.v === '\\left') { frames.push({ items: [], pre: lr.pre, o: lr.tok, left: true }); continue; }
        while (frames.length > 1 && !top().left) flat(frames.pop());
        if (frames.length < 2) throw new Bad();
        close(frames.pop(), lr.pre, lr.tok);
        continue;
      }
      if (x.k === 'cmd' && SIZED[x.v]) {               // \big( … \big)
        var sz = delimAfter(seq, i);
        if (sz && OPEN[sz.tok.v] && !/r$/.test(x.v)) { i = sz.end; frames.push({ items: [], pre: sz.pre, o: sz.tok, key: sz.tok.v, sized: true }); continue; }
        if (sz && CLOSE[sz.tok.v] && !/l$/.test(x.v) && frames.length > 1 && !top().left && fits(top().key, sz.tok.v)) {
          i = sz.end; close(frames.pop(), sz.pre, sz.tok); continue;
        }
        top().items.push(x);
        continue;
      }
      if (isCh(x, '[') && isCmd(prevSolid(seq, i), '\\sqrt')) { sqrtIdx++; top().items.push(x); continue; }   // \sqrt[3]
      if (isCh(x, ']') && sqrtIdx) { sqrtIdx--; top().items.push(x); continue; }
      if (key && OPEN[key]) { frames.push({ items: [], pre: [], o: x, key: key }); continue; }
      if (key && CLOSE[key] && frames.length > 1 && !top().left && fits(top().key, key)) { close(frames.pop(), [], x); continue; }
      top().items.push(x);
    }
    while (frames.length > 1) { if (top().left) throw new Bad(); flat(frames.pop()); }
    return bars(frames[0].items);
  }
  function fits(open, close) {                         // [0; 3) and (0; 3] are intervals
    return (close === ')' || close === ']') ? (open === '(' || open === '[') : OPEN[open] === close;
  }
  function prevSolid(seq, i) { for (var j = i - 1; j >= 0; j--) if (seq[j].k !== 'sp') return seq[j]; return null; }
  function bars(seq) {                                // |x - 1| as one bracket
    var idx = [];
    seq.forEach(function (x, i) {
      var before = prevSolid(seq, i);
      if (isCh(x, '|') && !(before && before.k === 'cmd' && (SIZED[before.v] || before.v === '\\middle'))) idx.push(i);   // not \big| or \middle|
    });
    for (var p = Math.floor(idx.length / 2) * 2 - 2; p >= 0; p -= 2) {
      var a = idx[p], b = idx[p + 1];
      var inner = seq.slice(a + 1, b);
      if (!inner.some(function (x) { return x.k !== 'sp'; })) continue;
      seq.splice(a, b - a + 1, { k: 'd', pre: [], o: seq[a], c: inner, cpre: [], cl: seq[b], left: false, sized: false });
    }
    return seq;
  }

  /* ---- writing ---- */
  function out(seq) {
    return seq.map(function (x) {
      if (x.k === 'g') return '{' + out(x.c) + '}';
      if (x.k === 'f') return x.cmd + '{' + out(x.num) + '}{' + out(x.den) + '}';
      if (x.k === 'd') {
        if (x.grow) return '\\left' + x.o.v + out(x.c) + '\\right' + x.cl.v;
        return out(x.pre) + x.o.v + out(x.c) + out(x.cpre) + x.cl.v;
      }
      return x.v;
    }).join('');
  }

  /* ---- atoms: the pieces a product is made of ---- */
  function skipSp(seq, i) { while (seq[i] && (seq[i].k === 'sp' || (seq[i].k === 'cmd' && THIN[seq[i].v]))) i++; return i; }
  function arg(seq, i) {                              // one argument: {…}, one character or one command
    i = skipSp(seq, i);
    var x = seq[i];
    if (!x || stop(x) || isCh(x, '^') || isCh(x, '_') || isCh(x, '}')) return -1;
    if (x.k === 'g' || x.k === 'ch' || x.k === 'd') return i + 1;
    if (x.k === 'cmd') return i + 1;
    return -1;
  }
  /* returns { e: end index, func: true for sin, ln … } or null when seq[i] does not start an atom */
  function atom(seq, i) {
    var x = seq[i], e, info = {};
    if (!x) return null;
    if (x.k === 'ch' && /[0-9]/.test(x.v)) {
      e = i + 1;
      for (;;) {
        if (isCh(seq[e]) && /[0-9]/.test(seq[e].v)) { e++; continue; }
        if ((isCh(seq[e], '.') || isCh(seq[e], ',')) && isCh(seq[e + 1]) && /[0-9]/.test(seq[e + 1].v)) { e += 2; continue; }
        if (seq[e] && seq[e].k === 'g' && seq[e].c.length === 1 && isCh(seq[e].c[0], ',') && isCh(seq[e + 1]) && /[0-9]/.test(seq[e + 1].v)) { e += 2; continue; }
        if (isCmd(seq[e], '\\,') && [1, 2, 3].every(function (k) { return isCh(seq[e + k]) && /[0-9]/.test(seq[e + k].v); }) && !(isCh(seq[e + 4]) && /[0-9]/.test(seq[e + 4].v))) { e += 4; continue; }   // 1\,000
        break;
      }
    } else if (x.k === 'ch' && /[A-Za-z]/.test(x.v)) e = i + 1;
    else if (x.k === 'g' && x.c.some(function (y) { return y.k === 'cmd' && TEXT[y.v]; })) return null;   // { \mathrm{ m } }
    else if (x.k === 'g' || x.k === 'f') e = i + 1;
    else if (x.k === 'd') { e = i + 1; info.d = x; }
    else if (x.k === 'cmd') {
      if (ARGS[x.v]) {
        e = i + 1;
        if (x.v === '\\sqrt' && isCh(seq[skipSp(seq, e)], '[')) {       // \sqrt[3]{…}
          var k = skipSp(seq, e) + 1, depth = 1;
          for (; k < seq.length && depth; k++) { if (isCh(seq[k], '[')) depth++; else if (isCh(seq[k], ']')) depth--; }
          if (depth) return null;
          e = k;
        }
        for (var a = 0; a < ARGS[x.v]; a++) { e = arg(seq, e); if (e < 0) return null; }
      } else if (SYMBOL[x.v]) e = i + 1;
      else if (FUNC[x.v]) { e = i + 1; info.func = true; }
      else return null;
    } else return null;
    // what hangs on the atom: x^2, a_n, f', n!, 50\%
    for (;;) {
      var j = e;
      while (seq[j] && seq[j].k === 'sp') j++;
      if (isCh(seq[j], '^') || isCh(seq[j], '_')) { var t = arg(seq, j + 1); if (t < 0) return null; e = t; continue; }
      if (isCh(seq[e], "'") || isCh(seq[e], '!') || isCmd(seq[e], '\\%') || isCmd(seq[e], '\\prime')) { e++; continue; }
      break;
    }
    info.e = e;
    return info;
  }

  /* units stay as printed: 60 km/h, 9,8 m/s^2, (kg/m^3) */
  var UNIT_TOP = { km: 1, m: 1, dm: 1, cm: 1, mm: 1, kg: 1, g: 1, mg: 1, l: 1, ml: 1, kWh: 1, W: 1, w: 1, J: 1, N: 1, mol: 1, rad: 1 };
  var UNIT_BOTTOM = { h: 1, s: 1, min: 1, ms: 1, m: 1, cm: 1, dm: 1, km: 1, kg: 1, g: 1, l: 1, ml: 1, mol: 1 };
  function letters(seq, list) {                       // "km" for the atoms k, m (no scripts), else null
    var w = '';
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (a.e - a.s !== 1 && !(a.e - a.s > 1 && i === list.length - 1)) return null;
      if (!isCh(seq[a.s]) || !/[A-Za-z]/.test(seq[a.s].v)) return null;
      w += seq[a.s].v;
    }
    return w;
  }
  function isUnit(seq, num, den) {
    var low = letters(seq, den);
    if (low && low.length > 1 && UNIT_BOTTOM[low]) return true;          // 180000/kg, 25/km
    var k = num.length;
    while (k > 0 && isCh(seq[num[k - 1].s]) && /[A-Za-z]/.test(seq[num[k - 1].s].v) && num[k - 1].e - num[k - 1].s === 1) k--;
    var top = letters(seq, num.slice(k));
    if (!top || !UNIT_TOP[top]) return false;
    if (k > 1 || (k === 1 && !/[0-9]/.test(seq[num[0].s].v))) return false;   // only a number may stand before the unit
    var j = 0, w = '';
    while (j < den.length && isCh(seq[den[j].s]) && /[A-Za-z]/.test(seq[den[j].s].v)) { w += seq[den[j].s].v; if (den[j].e - den[j].s > 1) { j++; break; } j++; }
    return !!UNIT_BOTTOM[w] && j === den.length;
  }

  /* P(A/B): the old way of writing a conditional probability, not a fraction */
  function event(seq, list) {
    if (list.length !== 1) return false;
    var x = seq[list[0].s];
    return (isCh(x) && /[A-Z]/.test(x.v)) || isCmd(x, '\\overline') || isCmd(x, '\\bar');
  }

  /* the operands of each slash at this level, left to right */
  function slashes(seq, ctx, prob) {
    var made = false;
    for (var guard = 0; guard < 400; guard++) {
      var pieces = [], i = 0;
      while (i < seq.length) {
        var x = seq[i];
        if (x.k === 'sp' || (x.k === 'cmd' && THIN[x.v])) { pieces.push({ sp: i }); i++; continue; }
        if (isCh(x, '/') && !x.keep) { pieces.push({ slash: i }); i++; continue; }
        if (isCmd(x, '\\begin') || isCmd(x, '\\end')) {           // \begin{cases}, \begin{array}{cc}
          var b = skipSp(seq, i + 1);
          if (seq[b] && seq[b].k === 'g') { b++; if (isCmd(x, '\\begin') && seq[b] && seq[b].k === 'g' && /^(?:array|tabular|subarray)$/.test(out(seq[b - 1].c))) b++; }
          pieces.push({ stop: i }); i = b; continue;
        }
        if (x.k === 'cmd' && TEXT[x.v]) {             // words and units: \text{ km/h}, \mathrm{d}
          var w = skipSp(seq, i + 1);
          if (isCh(seq[w], '[')) { while (w < seq.length && !isCh(seq[w], ']')) w++; w = skipSp(seq, w + 1); }
          pieces.push({ stop: i }); i = seq[w] && seq[w].k === 'g' ? w + 1 : i + 1; continue;
        }
        if (isCh(x, '^') || isCh(x, '_')) { var t = arg(seq, i + 1); pieces.push({ stop: i }); i = t > 0 ? t : i + 1; continue; }   // \lim_{x\to0}, \int_0^1
        var a = atom(seq, i);
        if (a) { pieces.push({ s: i, e: a.e, a: a }); i = a.e; continue; }
        pieces.push({ stop: i }); i++;
      }
      var done = true;
      for (var p = 0; p < pieces.length; p++) {
        if (pieces[p].slash == null) continue;
        var at = pieces[p].slash;
        // the whole product before the slash, spaces included: a\sqrt3/x, axy/6, \sin x/x
        var num = [], q = p - 1;
        for (; q >= 0 && !pieces[q].stop && pieces[q].slash == null; q--) if (pieces[q].a) num.unshift(pieces[q]);
        // the product after it, up to a space (a space only after sin, ln …): MN/AB, dy/dt, 1/g(t), 1/\sin x
        var den = [];
        for (var r = p + 1; r < pieces.length && !pieces[r].stop && pieces[r].slash == null; r++) {
          if (pieces[r].sp != null) { if (!den.length || den[den.length - 1].a.func) continue; break; }
          den.push(pieces[r]);
        }
        if (den.length > 1 && /[0-9]/.test(seq[den[0].s].v)) den.length = 1;   // 1/2(a+b)h is half of (a+b)h
        // "//" (parallel), nothing on one side, a unit: leave the slash
        if (isCh(seq[at - 1], '/') || isCh(seq[at + 1], '/') || !num.length || !den.length || den[den.length - 1].a.func || isUnit(seq, num, den) ||
            (prob && event(seq, num) && event(seq, den))) {
          seq[at].keep = true; done = false; break;
        }
        var n0 = num[0].s, n1 = num[num.length - 1].e, d0 = den[0].s, d1 = den[den.length - 1].e;
        var node = { k: 'f', cmd: ctx === 't' ? '\\frac' : '\\dfrac', num: bare(seq.slice(n0, n1)), den: bare(seq.slice(d0, d1)) };
        seq.splice(n0, d1 - n0, node);
        made = made || ctx !== 't';
        done = false;
        break;
      }
      if (done) break;
    }
    return made;
  }
  /* (2x-1) on its own loses its brackets; (x+1)^2 keeps them */
  function bare(nodes) {
    var solid = nodes.filter(function (x) { return x.k !== 'sp'; });
    if (solid.length === 1 && solid[0].k === 'd') {
      var o = solid[0].o.v, c = solid[0].cl.v;
      if ((o === '(' && c === ')') || (o === '[' && c === ']')) return solid[0].c;
    }
    if (solid.length === 1 && solid[0].k === 'g') return solid[0].c;
    return nodes;
  }

  /* walk the tree; ctx 'd' = a fraction here is printed full size (\dfrac), 't' = small (\frac) */
  function walk(seq, ctx, prob) {
    var tall = false;
    for (var i = 0; i < seq.length; i++) {
      var x = seq[i];
      if (x.k === 'cmd' && TEXT[x.v]) {                // skip the words inside \text{…}
        var j = skipSp(seq, i + 1);
        if (isCh(seq[j], '[')) continue;
        if (seq[j] && seq[j].k === 'g') i = j;
        continue;
      }
      if (x.k === 'cmd' && ARGS[x.v]) {
        var small = FRAC_ARGS[x.v] ? 't' : ctx, e = i + 1;
        for (var a = 0; a < ARGS[x.v]; a++) {
          var k = skipSp(seq, e);
          if (x.v === '\\sqrt' && a === 0 && isCh(seq[k], '[')) { while (k < seq.length && !isCh(seq[k], ']')) k++; k = skipSp(seq, k + 1); }
          if (seq[k] && seq[k].k === 'g') { if (walk(seq[k].c, small) && small === 'd') tall = true; }
          else if (seq[k] && seq[k].k === 'd') { if (walkD(seq[k], small) && small === 'd') tall = true; }
          e = k + 1;
        }
        i = e - 1;
        continue;
      }
      if (isCh(x, '^') || isCh(x, '_')) {
        var s = skipSp(seq, i + 1);
        if (seq[s] && seq[s].k === 'g') walk(seq[s].c, 't');
        else if (seq[s] && seq[s].k === 'd') walkD(seq[s], 't');
        i = s;
        continue;
      }
      if (x.k === 'g') { if (walk(x.c, ctx, prob)) tall = true; continue; }
      if (x.k === 'd') { if (walkD(x, ctx, isCh(prevSolid(seq, i), 'P'))) tall = true; continue; }
    }
    if (slashes(seq, ctx, prob)) tall = true;
    return tall;
  }
  function walkD(d, ctx, prob) {
    var tall = walk(d.c, ctx, prob);
    if (tall && !d.left && !d.c.some(stop) && /^(?:\(|\[|\||\\\{|\\lfloor|\\lceil|\\langle)$/.test(d.o.v) && /^(?:\)|\]|\||\\\}|\\rfloor|\\rceil|\\rangle)$/.test(d.cl.v)) d.grow = true;
    return tall || (d.left && /\\dfrac|\\cfrac/.test(out(d.c)));
  }

  function lmTex(tex) {
    if (typeof tex !== 'string' || !tex) return tex;
    var t = tex;
    if (t.indexOf('/') >= 0) {
      try {
        var tree = delims(braces(lex(t)));
        walk(tree, 'd');
        t = out(tree);
      } catch (e) { t = tex; }
    }
    // the range under max, min, lim also in running text (SGK: \mathop{\max}\limits_{[0;3]})
    return t.replace(/\\(max|min|lim)(?![a-zA-Z])(\s*)(?=_)/g, '\\$1\\limits$2');
  }

  /* Wraps katex.render / renderToString so that every formula goes through lmTex first. */
  function patch(katex) {
    if (!katex || katex.lmTex) return katex;
    var r = katex.render, s = katex.renderToString;
    var strict = function (o) { var c = {}, k; for (k in o || {}) c[k] = o[k]; c.throwOnError = true; return c; };
    // a formula the rewrite could not handle is drawn as it was written
    katex.render = function (tex, el, o) {
      var t = lmTex(tex);
      if (t !== tex) { try { return r.call(this, t, el, strict(o)); } catch (e) {} }
      return r.call(this, tex, el, o);
    };
    katex.renderToString = function (tex, o) {
      var t = lmTex(tex);
      if (t !== tex) { try { return s.call(this, t, strict(o)); } catch (e) {} }
      return s.call(this, tex, o);
    };
    katex.lmTex = lmTex;
    return katex;
  }

  var api = { lmTex: lmTex, patch: patch };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.lmTex = lmTex; if (root.katex) patch(root.katex); }
})(typeof self !== 'undefined' ? self : this);
