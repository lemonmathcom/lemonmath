/* Lemonmath · LemonMath Tools · Fraction Calculator.
 *
 * Six jobs, each explained step by step the way Vietnamese textbooks do it: calculate (+ − × ÷), simplify (HCF found by
 * prime factors), common denominator (LCM), compare, mixed numbers, and fractions <-> decimals (terminating or recurring).
 * All arithmetic is exact (BigInt); inputs are read by a small parser, never by eval. The model below is unit-tested and
 * returns steps as text with $…$ formulas plus display formulas, which the page draws with KaTeX, and pictures of
 * fractions as circles or bars. The last inputs are kept on this device only.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (root.LMT) fracUI(root, api);
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  var Z = BigInt(0), ONE = BigInt(1), TEN = BigInt(10);
  function abs(x) { return x < Z ? -x : x; }
  function gcd(a, b) { a = abs(a); b = abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function lcm(a, b) { return a && b ? abs(a / gcd(a, b) * b) : Z; }
  function err(code) { var e = new Error(code); e.code = code; return e; }

  /** read "3/4", "-3/4", "2 1/3", "5", "0,75", "0.8(3)" -> { n, d (d > 0), kind, w, src } */
  function parse(src) {
    var s = String(src == null ? '' : src).trim().replace(/[−–]/g, '-').replace(/\s+/g, ' ').replace(/\s*\/\s*/g, '/');
    if (!s) throw err('empty');
    if (s.length > 40) throw err('long');
    var m;
    if ((m = /^(-?)(\d{1,15}) (\d{1,15})\/(\d{1,15})$/.exec(s))) {
      var w = BigInt(m[2]), nn = BigInt(m[3]), dd = BigInt(m[4]);
      if (!dd) throw err('zero');
      var n = w * dd + nn;
      return { n: m[1] ? -n : n, d: dd, kind: 'mixed', w: m[1] ? -w : w, wn: nn, src: s };
    }
    if ((m = /^(-?\d{1,15})\/(-?\d{1,15})$/.exec(s))) {
      var a = BigInt(m[1]), b = BigInt(m[2]);
      if (!b) throw err('zero');
      return { n: b < Z ? -a : a, d: abs(b), kind: 'frac', on: a, od: b, src: s };
    }
    if ((m = /^(-?)(\d{1,15})$/.exec(s))) return { n: BigInt(m[1] + m[2]), d: ONE, kind: 'int', src: s };
    if ((m = /^(-?)(\d{1,15})[.,](\d{0,15})(?:\((\d{1,15})\))?$/.exec(s)) && (m[3] || m[4])) {
      var I = m[2], A = m[3], B = m[4] || '', neg = !!m[1], N, D;
      if (B) { N = BigInt(I + A + B) - BigInt(I + A); D = BigInt('9'.repeat(B.length) + '0'.repeat(A.length)); }
      else { N = BigInt(I + A); D = BigInt('1' + '0'.repeat(A.length)); }
      return { n: neg ? -N : N, d: D, kind: B ? 'rep' : 'dec', I: I, A: A, B: B, neg: neg, src: s };
    }
    throw err('syntax');
  }

  /** prime factors of a positive whole number (up to 10^12), as [[p, e], …] */
  function factor(x) {
    var n = Number(x), out = [], p = 2;
    if (!(n > 1) || n > 1e12) return null;
    while (p * p <= n) { var e = 0; while (n % p === 0) { n /= p; e++; } if (e) out.push([p, e]); p += p === 2 ? 1 : 2; }
    if (n > 1) out.push([n, 1]);
    return out;
  }

  // ---------- TeX ----------
  function T(lang) {
    var vi = lang === 'vi';
    var t = {
      vi: vi, times: '\\times', div: vi ? '\\mathbin{:}' : '\\div',
      p: function (x) { return x < Z ? '(' + String(x) + ')' : String(x); },   // a negative number in brackets
      f: function (n, d) {   // a fraction with the sign in front
        if (d === ONE) return String(n);
        return (n < Z ? '-' : '') + '\\dfrac{' + String(abs(n)) + '}{' + String(d) + '}';
      },
      fr: function (n, d) { return '\\dfrac{' + n + '}{' + d + '}'; },   // raw: numerator and denominator as written
      mixed: function (n, d) {
        var q = abs(n) / d, r = abs(n) % d;
        return (n < Z ? '-' : '') + String(q) + '\\dfrac{' + String(r) + '}{' + String(d) + '}';
      },
      dec: function (s) { return vi ? s.replace('.', '{,}') : s; },
      pow: function (fs) { return fs.map(function (f) { return f[1] > 1 ? f[0] + '^{' + f[1] + '}' : String(f[0]); }).join(' \\cdot '); }
    };
    t.of = function (v) { return t.f(v.n, v.d); };
    t.txt = vi ? {
      write: 'Viết các số dưới dạng phân số:', signDown: 'Mẫu số âm: đổi dấu cả tử và mẫu để mẫu số dương:',
      same: function (d, add) { return 'Hai phân số có cùng mẫu số $' + d + '$, nên ta ' + (add ? 'cộng' : 'trừ') + ' hai tử số và giữ nguyên mẫu số:'; },
      lcd: function (ds, M) { return 'Quy đồng mẫu số. Mẫu số chung nhỏ nhất là BCNN(' + ds.map(function (d) { return '$' + d + '$'; }).join(', ') + ') $= ' + M + '$.'; },
      lcdDiv: function (M) { return 'Vì $' + M + '$ chia hết cho các mẫu số còn lại nên ta lấy mẫu số chung là $' + M + '$.'; },
      lcdFac: 'Phân tích các mẫu số ra thừa số nguyên tố, rồi lấy mỗi thừa số với số mũ lớn nhất:',
      coprime: function (p) { return 'Các mẫu số đôi một nguyên tố cùng nhau (không có ước chung nào khác $1$), nên mẫu số chung là tích của chúng: $' + p + '$.'; },
      expand: 'Nhân cả tử và mẫu của mỗi phân số với thừa số phụ (mẫu số chung chia cho mẫu số của phân số đó):',
      addNum: function (add) { return (add ? 'Cộng' : 'Trừ') + ' hai tử số, giữ nguyên mẫu số chung:'; },
      mul: 'Nhân tử số với tử số, mẫu số với mẫu số:', div: 'Chia cho một phân số là nhân với phân số đảo ngược của nó:',
      zero: 'Không chia được cho $0$: phân số thứ hai bằng $0$ nên không có phân số đảo ngược.',
      hcf: function (a, b, g) { return 'Tìm ƯCLN($' + a + '$, $' + b + '$) $= ' + g + '$:'; }, hcfFac: 'Phân tích ra thừa số nguyên tố, ƯCLN là tích các thừa số chung với số mũ nhỏ nhất:',
      hcfEu: 'Dùng thuật toán Euclid (chia liên tiếp, lấy số dư):', hcfNone: 'Hai số không có thừa số nguyên tố chung.',
      simp: function (g) { return 'Rút gọn: chia cả tử và mẫu cho $' + g + '$:'; }, simplest: function (f) { return 'Phân số $' + f + '$ đã tối giản.'; },
      zeroNum: 'Tử số bằng $0$ nên phân số bằng $0$.',
      asMixed: 'Viết dưới dạng hỗn số (chia tử cho mẫu):', asDec: 'Viết dưới dạng số thập phân:',
      cmpSame: 'Hai phân số có cùng mẫu số dương: phân số nào có tử số lớn hơn thì lớn hơn.', cmpNum: function (a, s, b) { return 'So sánh hai tử số: $' + a + ' ' + s + ' ' + b + '$.'; },
      cmpEnd: 'Vậy:', divide: function (n, d, q, r) { return 'Chia $' + n + '$ cho $' + d + '$ được $' + q + '$, dư $' + r + '$:'; },
      proper: 'Phân số có tử số nhỏ hơn mẫu số (giá trị nhỏ hơn $1$) nên không viết thành hỗn số.', whole: 'Phân số này bằng một số nguyên.',
      mixToF: 'Nhân phần nguyên với mẫu số rồi cộng tử số, giữ nguyên mẫu số:',
      finite: function (d) { return 'Mẫu số $' + d + '$ chỉ có thừa số nguyên tố $2$ và $5$, nên phân số viết được dưới dạng số thập phân hữu hạn. Nhân tử và mẫu để mẫu số thành một luỹ thừa của $10$:'; },
      rep: function (d) { return 'Mẫu số $' + d + '$ có thừa số nguyên tố khác $2$ và $5$, nên phân số viết được dưới dạng số thập phân vô hạn tuần hoàn. Đặt tính chia tử cho mẫu:'; },
      period: function (p) { return 'Chu kì là $' + p + '$.'; }, cut: 'Chu kì quá dài, chỉ ghi các chữ số đầu.',
      fromDec: function (k) { return 'Số thập phân có $' + k + '$ chữ số sau dấu phẩy: viết thành phân số có mẫu số $1' + '0'.repeat(k) + '$:'; },
      fromRep: 'Số thập phân vô hạn tuần hoàn: tử số là số gồm phần nguyên, phần không tuần hoàn và một chu kì trừ đi số gồm phần nguyên và phần không tuần hoàn; mẫu số gồm mỗi chữ số của chu kì một chữ số $9$, mỗi chữ số không tuần hoàn một chữ số $0$:',
      intIs: 'Số nguyên viết thành phân số có mẫu số $1$:', already: 'Đã là phân số:'
    } : {
      write: 'Write each number as a fraction:', signDown: 'The denominator is negative: change the sign of both top and bottom:',
      same: function (d, add) { return 'Both fractions have denominator $' + d + '$, so ' + (add ? 'add' : 'subtract') + ' the numerators and keep the denominator:'; },
      lcd: function (ds, M) { return 'Find a common denominator. The lowest common denominator is lcm(' + ds.map(function (d) { return '$' + d + '$'; }).join(', ') + ') $= ' + M + '$.'; },
      lcdDiv: function (M) { return 'Since $' + M + '$ is a multiple of the other denominators, it is the common denominator.'; },
      lcdFac: 'Write each denominator as a product of primes, then take every prime with its highest power:',
      coprime: function (p) { return 'The denominators have no common factor other than $1$, so the common denominator is their product: $' + p + '$.'; },
      expand: 'Multiply the top and bottom of each fraction by the missing factor (the common denominator divided by its denominator):',
      addNum: function (add) { return (add ? 'Add' : 'Subtract') + ' the numerators and keep the common denominator:'; },
      mul: 'Multiply the numerators together and the denominators together:', div: 'Dividing by a fraction is the same as multiplying by its reciprocal:',
      zero: 'You cannot divide by $0$: the second fraction is $0$, so it has no reciprocal.',
      hcf: function (a, b, g) { return 'Find the highest common factor of $' + a + '$ and $' + b + '$, which is $' + g + '$:'; }, hcfFac: 'Write both as products of primes; the HCF takes the common primes with their lowest powers:',
      hcfEu: 'Use Euclid\'s algorithm (keep dividing and take the remainder):', hcfNone: 'The two numbers have no prime factor in common.',
      simp: function (g) { return 'Simplify: divide the top and bottom by $' + g + '$:'; }, simplest: function (f) { return '$' + f + '$ is already in its simplest form.'; },
      zeroNum: 'The numerator is $0$, so the fraction equals $0$.',
      asMixed: 'As a mixed number (divide the numerator by the denominator):', asDec: 'As a decimal:',
      cmpSame: 'Both fractions have the same positive denominator: the one with the bigger numerator is bigger.', cmpNum: function (a, s, b) { return 'Compare the numerators: $' + a + ' ' + s + ' ' + b + '$.'; },
      cmpEnd: 'So:', divide: function (n, d, q, r) { return '$' + n + '$ divided by $' + d + '$ is $' + q + '$ remainder $' + r + '$:'; },
      proper: 'The numerator is smaller than the denominator (the value is less than $1$), so there is no mixed number.', whole: 'This fraction is a whole number.',
      mixToF: 'Multiply the whole number by the denominator, add the numerator, and keep the denominator:',
      finite: function (d) { return 'The denominator $' + d + '$ has no prime factors other than $2$ and $5$, so the decimal ends. Multiply the top and bottom to make the denominator a power of $10$:'; },
      rep: function (d) { return 'The denominator $' + d + '$ has a prime factor other than $2$ and $5$, so the decimal recurs. Divide the numerator by the denominator:'; },
      period: function (p) { return 'The repeating block is $' + p + '$.'; }, cut: 'The repeating block is very long; only the first digits are shown.',
      fromDec: function (k) { return 'The decimal has $' + k + '$ digit' + (k > 1 ? 's' : '') + ' after the point: write it over $1' + '0'.repeat(k) + '$:'; },
      fromRep: 'A recurring decimal: the numerator is (the digits up to the end of one repeating block) minus (the digits before the block); the denominator has a $9$ for each repeating digit followed by a $0$ for each non-repeating decimal digit:',
      intIs: 'A whole number is a fraction with denominator $1$:', already: 'Already a fraction:'
    };
    return t;
  }

  // ---------- step builders (each returns { steps: [{ p, m: [display tex…] }], … }) ----------
  /** how the input became a fraction n/d (d > 0), or null when nothing needs saying */
  function asFrac(v, t, raw) {   // raw: stop before simplifying (the Simplify job explains that part itself)
    if (v.kind === 'frac') return v.od < Z ? t.fr(v.on, v.od) + ' = ' + t.f(v.n, v.d) : null;
    if (v.kind === 'int') return String(v.n) + ' = ' + t.fr(v.n, 1);
    if (v.kind === 'mixed') {
      var w = abs(v.w), inner = t.fr(w + ' ' + t.times + ' ' + v.d + ' + ' + v.wn, v.d);
      return (v.n < Z ? '-' : '') + String(w) + '\\dfrac{' + v.wn + '}{' + v.d + '} = ' + (v.n < Z ? '-' : '') + inner + ' = ' + t.f(v.n, v.d);
    }
    var g = gcd(v.n, v.d), sv = (v.neg ? '-' : '') + t.dec(v.I + '.' + v.A + (v.B ? '(' + v.B + ')' : ''));
    if (raw) g = ONE;
    if (v.kind === 'dec') return sv + ' = ' + t.f(v.n, v.d) + (g > ONE ? ' = ' + t.f(v.n / g, v.d / g) : '');
    return sv + ' = ' + (v.neg ? '-' : '') + t.fr(String(BigInt(v.I + v.A + v.B)) + ' - ' + String(BigInt(v.I + v.A)), '9'.repeat(v.B.length) + '0'.repeat(v.A.length)) + ' = ' + t.f(v.n, v.d) + (g > ONE ? ' = ' + t.f(v.n / g, v.d / g) : '');
  }
  function reduceDec(v) { if (v.kind === 'dec' || v.kind === 'rep') { var g = gcd(v.n, v.d); if (g > ONE) return { n: v.n / g, d: v.d / g }; } return { n: v.n, d: v.d }; }
  /** HCF of two positive numbers with its reasoning */
  function hcfSteps(a, b, t, out) {
    var g = gcd(a, b), fa = factor(a), fb = factor(b);
    if (fa && fb) {
      var common = fa.filter(function (x) { return fb.some(function (y) { return y[0] === x[0]; }); }).map(function (x) { return [x[0], Math.min(x[1], fb.filter(function (y) { return y[0] === x[0]; })[0][1])]; });
      out.push({ p: t.txt.hcf(a, b, g), m: [String(a) + ' = ' + t.pow(fa), String(b) + ' = ' + t.pow(fb)].concat(common.length ? [(t.vi ? '\\text{ƯCLN} = ' : '\\operatorname{hcf} = ') + t.pow(common) + (t.pow(common) === String(g) ? '' : ' = ' + g)] : []), note: common.length ? null : t.txt.hcfNone });
    } else {
      var lines = [], x = abs(a), y = abs(b);
      while (y) { lines.push(x + ' = ' + (x / y) + ' ' + t.times + ' ' + y + ' + ' + (x % y)); var r = x % y; x = y; y = r; }
      out.push({ p: t.txt.hcf(a, b, g) + ' ' + t.txt.hcfEu, m: lines.slice(0, 12) });
    }
    return g;
  }
  /** simplify n/d (d > 0) with steps; returns { n, d } */
  function simplifySteps(n, d, t, out, quiet) {
    if (n === Z) { out.push({ p: t.txt.zeroNum, m: [t.fr(0, d) + ' = 0'] }); return { n: Z, d: ONE }; }
    var g = gcd(n, d);
    if (g === ONE) { if (!quiet) out.push({ p: t.txt.simplest(t.f(n, d)) }); return { n: n, d: d }; }
    if (!quiet || abs(n) > 12 || d > 12) hcfSteps(abs(n), d, t, out);
    out.push({ p: t.txt.simp(g), m: [t.f(n, d) + ' = ' + (n < Z ? '-' : '') + t.fr(abs(n) + ' ' + t.div + ' ' + g, d + ' ' + t.div + ' ' + g) + ' = ' + t.f(n / g, d / g)] });
    return { n: n / g, d: d / g };
  }
  /** lowest common denominator of a list, with the reasoning */
  function lcdSteps(ds, t, out) {
    var M = ds.reduce(function (a, b) { return lcm(a, b); }), uniq = ds.filter(function (d, i) { return ds.indexOf(d) === i; });
    var step = { p: t.txt.lcd(uniq, M) };
    if (uniq.length > 1) {
      var big = uniq.reduce(function (a, b) { return a > b ? a : b; });
      if (uniq.every(function (d) { return big % d === Z; })) step.note = t.txt.lcdDiv(M);
      else if (uniq.every(function (a, i) { return uniq.every(function (b, j) { return i === j || gcd(a, b) === ONE; }); })) step.note = t.txt.coprime(uniq.join(' \\cdot ') + ' = ' + M);
      else {
        var fs = uniq.map(factor);
        if (fs.every(Boolean)) {
          var top = {};
          fs.forEach(function (f) { f.forEach(function (x) { top[x[0]] = Math.max(top[x[0]] || 0, x[1]); }); });
          var keys = Object.keys(top).map(Number).sort(function (a, b) { return a - b; });
          step.note = t.txt.lcdFac;
          step.m = uniq.map(function (d, i) { return String(d) + ' = ' + (fs[i].length ? t.pow(fs[i]) : '1'); }).concat([(t.vi ? '\\text{BCNN} = ' : '\\operatorname{lcm} = ') + t.pow(keys.map(function (p) { return [p, top[p]]; })) + ' = ' + M]);
        }
      }
    }
    out.push(step);
    return M;
  }
  function expandLine(n, d, M, t) { var k = M / d; return k === ONE ? t.f(n, d) : t.f(n, d) + ' = ' + (n < Z ? '-' : '') + t.fr(abs(n) + ' ' + t.times + ' ' + k, d + ' ' + t.times + ' ' + k) + ' = ' + t.f(n * k, M); }
  function finish(r, t, out, noDec) {   // mixed number and decimal of the answer
    if (r.d !== ONE && abs(r.n) > r.d) out.push({ p: t.txt.asMixed, m: [t.f(r.n, r.d) + ' = ' + t.mixed(r.n, r.d)] });
    if (r.d !== ONE && !noDec) { var e = expand(r.n, r.d); out.push({ p: t.txt.asDec, m: [t.f(r.n, r.d) + (e.cut ? ' \\approx ' : ' = ') + t.dec(e.text.replace('…', '\\ldots'))] }); }
  }
  function opening(vs, t, out, raw) {
    var lines = vs.map(function (v) { return asFrac(v, t, raw); }).filter(Boolean);
    if (lines.length) out.push({ p: vs.length === 1 && vs[0].kind === 'frac' ? t.txt.signDown : t.txt.write, m: lines });
    return raw ? vs.map(function (v) { return { n: v.n, d: v.d }; }) : vs.map(reduceDec);
  }

  /** a op b */
  function calc(as, op, bs, lang) {
    var t = T(lang), A = parse(as), B = parse(bs), out = [], v = opening([A, B], t, out), a = v[0], b = v[1], r, add = op === '+';
    var sym = op === '+' ? ' + ' : op === '-' ? ' - ' : op === '*' ? ' ' + t.times + ' ' : ' ' + t.div + ' ';
    var head = t.f(a.n, a.d) + sym + (b.n < Z ? '\\left(' + t.f(b.n, b.d) + '\\right)' : t.f(b.n, b.d));
    if (op === '+' || op === '-') {
      var M, x, y;
      if (a.d === b.d) { M = a.d; x = a.n; y = b.n; out.push({ p: t.txt.same(M, add), m: [head + ' = ' + t.fr(t.p(x) + (add ? ' + ' : ' - ') + t.p(y), M) + ' = ' + t.f(add ? x + y : x - y, M)] }); }
      else {
        M = lcdSteps([a.d, b.d], t, out); x = a.n * (M / a.d); y = b.n * (M / b.d);
        out.push({ p: t.txt.expand, m: [expandLine(a.n, a.d, M, t), expandLine(b.n, b.d, M, t)] });
        out.push({ p: t.txt.addNum(add), m: [head + ' = ' + t.f(x, M) + sym + (y < Z ? '\\left(' + t.f(y, M) + '\\right)' : t.f(y, M)) + ' = ' + t.fr(t.p(x) + (add ? ' + ' : ' - ') + t.p(y), M) + ' = ' + t.f(add ? x + y : x - y, M)] });
      }
      r = simplifySteps(add ? x + y : x - y, M, t, out);
    } else {
      var bn = b.n, bd = b.d;
      if (op === '/') {
        if (b.n === Z) return { error: 'divzero', steps: out.concat([{ p: t.txt.zero }]), a: a, b: b };
        bn = b.n < Z ? -b.d : b.d; bd = abs(b.n);
        out.push({ p: t.txt.div, m: [head + ' = ' + t.f(a.n, a.d) + ' ' + t.times + ' ' + (bn < Z ? '\\left(' + t.f(bn, bd) + '\\right)' : t.f(bn, bd))] });
        head = t.f(a.n, a.d) + ' ' + t.times + ' ' + (bn < Z ? '\\left(' + t.f(bn, bd) + '\\right)' : t.f(bn, bd));
      }
      var N = a.n * bn, D = a.d * bd;
      out.push({ p: t.txt.mul, m: [head + ' = ' + (N < Z ? '-' : '') + t.fr(abs(a.n) + ' ' + t.times + ' ' + abs(bn), a.d + ' ' + t.times + ' ' + bd) + ' = ' + t.f(N, D)] });
      r = simplifySteps(N, D, t, out);
    }
    finish(r, t, out);
    return { steps: out, result: r, a: a, b: b, tex: t.f(r.n, r.d) };
  }
  function simplify(s, lang) {
    var t = T(lang), v = parse(s), out = [], f = opening([v], t, out, true)[0];
    var r = simplifySteps(f.n, f.d, t, out);
    finish(r, t, out, v.kind === 'dec' || v.kind === 'rep');
    return { steps: out, result: r, a: f, tex: t.f(r.n, r.d) };
  }
  function common(list, lang) {
    var t = T(lang), vs = list.filter(function (s) { return String(s || '').trim(); }).map(parse), out = [];
    if (vs.length < 2) throw err('two');
    var fs = opening(vs, t, out), M = lcdSteps(fs.map(function (f) { return f.d; }), t, out);
    out.push({ p: t.txt.expand, m: fs.map(function (f) { return expandLine(f.n, f.d, M, t); }) });
    var res = fs.map(function (f) { return { n: f.n * (M / f.d), d: M }; });
    return { steps: out, list: res, M: M, tex: res.map(function (f) { return t.f(f.n, f.d); }).join(';\\ \\ ') };
  }
  function compare(as, bs, lang) {
    var t = T(lang), out = [], v = opening([parse(as), parse(bs)], t, out), a = v[0], b = v[1], x, y, M;
    if (a.d === b.d) { M = a.d; x = a.n; y = b.n; out.push({ p: t.txt.cmpSame }); }
    else {
      M = lcdSteps([a.d, b.d], t, out); x = a.n * (M / a.d); y = b.n * (M / b.d);
      out.push({ p: t.txt.expand, m: [expandLine(a.n, a.d, M, t), expandLine(b.n, b.d, M, t)] });
    }
    var s = x < y ? '<' : x > y ? '>' : '=';
    out.push({ p: t.txt.cmpNum(x, s, y) });
    out.push({ p: t.txt.cmpEnd, m: [t.f(a.n, a.d) + ' ' + s + ' ' + t.f(b.n, b.d)] });
    return { steps: out, sign: s, a: a, b: b, tex: t.f(a.n, a.d) + ' ' + s + ' ' + t.f(b.n, b.d) };
  }
  function mixed(s, lang) {
    var t = T(lang), v = parse(s), out = [];
    if (v.kind === 'mixed') {
      out.push({ p: t.txt.mixToF, m: [asFrac(v, t)] });
      return { steps: out, result: { n: v.n, d: v.d }, tex: t.f(v.n, v.d), toMixed: false };
    }
    var f = opening([v], t, out)[0];
    if (f.d === ONE) { out.push({ p: t.txt.whole, m: [String(f.n)] }); return { steps: out, result: f, tex: String(f.n) }; }
    if (abs(f.n) < f.d) { out.push({ p: t.txt.proper }); return { steps: out, result: f, tex: t.f(f.n, f.d), none: true }; }
    var q = abs(f.n) / f.d, r = abs(f.n) % f.d;
    if (r === Z) { out.push({ p: t.txt.divide(abs(f.n), f.d, q, r), m: [t.f(f.n, f.d) + ' = ' + (f.n < Z ? '-' : '') + q] }); return { steps: out, result: { n: f.n / f.d, d: ONE }, tex: (f.n < Z ? '-' : '') + q }; }
    out.push({ p: t.txt.divide(abs(f.n), f.d, q, r), m: [t.f(f.n, f.d) + ' = ' + t.mixed(f.n, f.d)] });
    var g = gcd(r, f.d);
    if (g > ONE) out.push({ p: t.txt.simp(g), m: [t.mixed(f.n, f.d) + ' = ' + t.mixed(f.n / g, f.d / g)] });
    return { steps: out, result: f, tex: t.mixed(f.n / g, f.d / g), toMixed: true };
  }
  /** long division: { text: '0.8(3)', int, pre, rep, cut } for n/d (d > 0) */
  function expand(n, d) {
    var neg = n < Z, a = abs(n), I = a / d, r = a % d, digits = '', seen = new Map(), rep = '', pre, cut = false;
    while (r && !seen.has(String(r))) {
      if (digits.length >= 60) { cut = true; break; }
      seen.set(String(r), digits.length); r *= TEN; digits += String(r / d); r %= d;
    }
    if (r && !cut) { var at = seen.get(String(r)); pre = digits.slice(0, at); rep = digits.slice(at); } else pre = digits;
    var text = (neg ? '-' : '') + String(I) + (digits ? '.' + pre + (rep ? '(' + rep + ')' : '') : '') + (cut ? '…' : '');
    return { text: text, int: I, pre: pre, rep: rep, cut: cut, neg: neg };
  }
  function decimal(s, lang) {
    var t = T(lang), v = parse(s), out = [];
    if (v.kind === 'dec' || v.kind === 'rep') {   // decimal -> fraction
      var sv = (v.neg ? '-' : '') + t.dec(v.I + '.' + v.A + (v.B ? '(' + v.B + ')' : ''));
      if (v.kind === 'dec') out.push({ p: t.txt.fromDec(v.A.length), m: [sv + ' = ' + (v.neg ? '-' : '') + t.fr(String(BigInt(v.I + v.A)), v.d)] });
      else out.push({ p: t.txt.fromRep, m: [sv + ' = ' + (v.neg ? '-' : '') + t.fr(String(BigInt(v.I + v.A + v.B)) + ' - ' + String(BigInt(v.I + v.A)), '9'.repeat(v.B.length) + '0'.repeat(v.A.length)) + ' = ' + t.f(v.n, v.d)] });
      var r = simplifySteps(v.n, v.d, t, out);
      return { steps: out, result: r, tex: t.f(r.n, r.d), toFrac: true };
    }
    var f = opening([v], t, out)[0], g = gcd(f.n, f.d);
    if (g > ONE) { f = simplifySteps(f.n, f.d, t, out); }
    if (f.d === ONE) return { steps: out, result: f, tex: String(f.n) };
    var fs = factor(f.d), e2 = 0, e5 = 0, other = false;
    (fs || []).forEach(function (x) { if (x[0] === 2) e2 = x[1]; else if (x[0] === 5) e5 = x[1]; else other = true; });
    if (!fs) other = true;
    var e = expand(f.n, f.d), dt = t.dec(e.text.replace('…', '\\ldots'));
    if (!other) {
      var k = Math.max(e2, e5), mult = TEN ** BigInt(k) / f.d;
      out.push({ p: t.txt.finite(fs && t.pow(fs) !== String(f.d) ? f.d + ' = ' + t.pow(fs) : f.d), m: [t.f(f.n, f.d) + ' = ' + (f.n < Z ? '-' : '') + t.fr(abs(f.n) + ' ' + t.times + ' ' + mult, f.d + ' ' + t.times + ' ' + mult) + ' = ' + t.f(f.n * mult, TEN ** BigInt(k)) + ' = ' + dt] });
    } else {
      out.push({ p: t.txt.rep(fs && t.pow(fs) !== String(f.d) ? f.d + ' = ' + t.pow(fs) : f.d), m: [t.f(f.n, f.d) + ' = ' + abs(f.n) + ' ' + t.div + ' ' + f.d + ' = ' + dt] });
      out.push({ p: e.cut ? t.txt.cut : t.txt.period(e.rep) });
    }
    return { steps: out, result: f, tex: dt, dec: e };
  }
  /** "Try it first" (22/12/2026): how a learner's typed answer compares with the result { n, d } (lowest terms).
   *  'right' = same value, written as a fraction in lowest terms, a whole number or a mixed number; 'unsimplified' =
   *  same value but the fraction can still be simplified; 'decimal' = same value written as a decimal; 'wrong'; 'bad' = could not be read. */
  function check(text, result) {
    var a;
    try { a = parse(text, 'mine'); } catch (e) { return 'bad'; }
    if (!result || a.n * result.d !== result.n * a.d) return 'wrong';
    if (a.kind !== 'frac' && a.kind !== 'int' && a.kind !== 'mixed') return 'decimal';
    if (a.kind === 'frac') { var on = a.on < 0n ? -a.on : a.on, od = a.od < 0n ? -a.od : a.od; if (gcd(on, od) !== 1n || a.od < 0n) return 'unsimplified'; }
    if (a.kind === 'mixed' && gcd(a.wn < 0n ? -a.wn : a.wn, a.d) !== 1n) return 'unsimplified';
    return 'right';
  }
  return { parse: parse, gcd: gcd, lcm: lcm, factor: factor, expand: expand, calc: calc, simplify: simplify, common: common, compare: compare, mixed: mixed, decimal: decimal, check: check };
});

function fracUI(root, F) {
  'use strict';
  var L = root.LMT, d = root.document;
  L.tool('fraction-calculator', function (app, ctx) {
    var vi = ctx.vi, esc = L.esc, store = ctx.store, lang = vi ? 'vi' : 'en';
    var S = vi ? {
      modes: ['Tính', 'Rút gọn', 'Quy đồng', 'So sánh', 'Hỗn số', 'Thập phân'],
      a: 'Phân số thứ nhất', b: 'Phân số thứ hai', c: 'Phân số thứ ba (tuỳ chọn)', one: 'Phân số', dec: 'Phân số hoặc số thập phân', op: 'Phép tính',
      ops: [['+', '+'], ['-', '−'], ['*', '×'], ['/', ':']], result: 'Kết quả', steps: 'Lời giải từng bước', pic: 'Hình minh hoạ', circle: 'Hình tròn', bar: 'Thanh',
      examples: 'Thử ví dụ:', help: 'Cách gõ: 3/4 (ba phần tư), -3/4, 2 1/3 (hỗn số: hai và một phần ba), 5, 0,75 hoặc 0,(3) (số thập phân vô hạn tuần hoàn).',
      errs: { empty: 'Hãy gõ một phân số, ví dụ 3/4.', zero: 'Mẫu số phải khác 0.', syntax: 'Chưa đọc được. Ví dụ cách gõ: 3/4, -2/5, 1 1/2, 0,75.', long: 'Số quá dài.', two: 'Cần ít nhất hai phân số.' },
      copy: '📋 Chép kết quả', copied: 'Đã chép.', picNote: 'Hình chỉ vẽ cho phân số dương không quá 5 và mẫu số không quá 60.',
      tryOn: '✍️ Tự tính trước, rồi mới xem kết quả', mine: 'Kết quả của bạn', check: 'Kiểm tra', reveal: 'Xem lời giải',
      tryHelp: 'Bạn tính ra giấy, gõ kết quả vào đây rồi bấm Kiểm tra. Sai cũng không sao, lời giải luôn chờ bạn ở dưới.',
      right: '🎉 Chính xác! Bạn xem lại lời giải để chắc từng bước nhé.', unsimp: 'Đúng giá trị rồi, nhưng kết quả còn rút gọn được. Bạn thử rút gọn thêm nhé.', decV: 'Đúng giá trị rồi. Bài này bạn thử viết kết quả dưới dạng phân số nhé.',
      wrong: 'Chưa đúng. Bạn soát lại từng bước, hoặc bấm “Xem lời giải”.', bad: 'Chưa đọc được. Bạn gõ kiểu 5/6, -2/3 hoặc 1 1/2 nhé.',
      today: function (n) { return 'Hôm nay bạn đã tự tính đúng ' + n + ' phép.'; }
    } : {
      modes: ['Calculate', 'Simplify', 'Common denominator', 'Compare', 'Mixed numbers', 'Decimals'],
      a: 'First fraction', b: 'Second fraction', c: 'Third fraction (optional)', one: 'Fraction', dec: 'Fraction or decimal', op: 'Operation',
      ops: [['+', '+'], ['-', '−'], ['*', '×'], ['/', '÷']], result: 'Answer', steps: 'Step-by-step solution', pic: 'Picture', circle: 'Circles', bar: 'Bars',
      examples: 'Try an example:', help: 'How to type: 3/4 (three quarters), -3/4, 2 1/3 (a mixed number: two and a third), 5, 0.75 or 0.(3) (a recurring decimal).',
      errs: { empty: 'Type a fraction, for example 3/4.', zero: 'The denominator cannot be 0.', syntax: 'That cannot be read yet. Examples: 3/4, -2/5, 1 1/2, 0.75.', long: 'That number is too long.', two: 'At least two fractions are needed.' },
      copy: '📋 Copy the answer', copied: 'Copied.', picNote: 'Pictures are drawn for positive fractions up to 5 with denominators up to 60.',
      tryOn: '✍️ Work it out first, then see the answer', mine: 'Your answer', check: 'Check', reveal: 'Show the solution',
      tryHelp: 'Work it out on paper, type your answer here and press Check. Getting it wrong is fine: the solution is waiting below.',
      right: '🎉 Exactly right! Read the solution to be sure of every step.', unsimp: 'Same value, but it can still be simplified. Try simplifying it further.', decV: 'Same value. For this one, try writing the answer as a fraction.',
      wrong: 'Not yet. Check each step again, or press “Show the solution”.', bad: 'That cannot be read yet. Type it like 5/6, -2/3 or 1 1/2.',
      today: function (n) { return 'Today you have worked out ' + n + (n === 1 ? ' answer' : ' answers') + ' yourself.'; }
    };
    var MODES = ['calc', 'simplify', 'common', 'compare', 'mixed', 'decimal'];
    var EX = vi ? {
      calc: [['1/2', '+', '1/3'], ['3/4', '-', '5/6'], ['2 1/3', '*', '3/7'], ['5/8', '/', '-15/16'], ['0,5', '+', '2/3']],
      simplify: [['84/60'], ['-45/75'], ['126/210'], ['0,125']], common: [['1/4', '5/6', '7/9'], ['2/3', '3/8'], ['1/2', '3/10', '7/20']],
      compare: [['3/4', '5/7'], ['-2/3', '-3/5'], ['11/12', '12/13']], mixed: [['17/5'], ['3 2/5'], ['-22/6'], ['45/9']], decimal: [['3/8'], ['5/6'], ['2/7'], ['0,375'], ['0,8(3)']]
    } : {
      calc: [['1/2', '+', '1/3'], ['3/4', '-', '5/6'], ['2 1/3', '*', '3/7'], ['5/8', '/', '-15/16'], ['0.5', '+', '2/3']],
      simplify: [['84/60'], ['-45/75'], ['126/210'], ['0.125']], common: [['1/4', '5/6', '7/9'], ['2/3', '3/8'], ['1/2', '3/10', '7/20']],
      compare: [['3/4', '5/7'], ['-2/3', '-3/5'], ['11/12', '12/13']], mixed: [['17/5'], ['3 2/5'], ['-22/6'], ['45/9']], decimal: [['3/8'], ['5/6'], ['2/7'], ['0.375'], ['0.8(3)']]
    };
    var st = Object.assign({ mode: 'calc', pic: 'circle', v: {} }, store.get('state', {}) || {});
    if (MODES.indexOf(st.mode) < 0) st.mode = 'calc';
    function field(id, label) { return '<label class="fc-f" id="fc-l-' + id + '">' + esc(label) + '<input type="text" id="fc-' + id + '" inputmode="text" autocomplete="off" spellcheck="false"></label>'; }
    app.innerHTML =
      '<div class="tl-seg fc-modes" role="tablist">' + S.modes.map(function (m, i) { return '<button type="button" role="tab" data-m="' + MODES[i] + '">' + esc(m) + '</button>'; }).join('') + '</div>' +
      '<div class="tl-panel fc-in">' +
      '<form class="fc-form" novalidate>' + field('a', S.a) +
      '<label class="fc-f fc-opf">' + esc(S.op) + '<select id="fc-op">' + S.ops.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select></label>' +
      field('b', S.b) + field('c', S.c) + '</form>' +
      '<p class="tl-help">' + esc(S.help) + '</p><p class="fc-ex"><span>' + esc(S.examples) + '</span> <span id="fc-exl"></span></p>' +
      '<p class="tl-row fc-tools"><label class="tl-check"><input type="checkbox" id="fc-try"> ' + esc(S.tryOn) + '</label><span id="fc-link"></span><span class="tl-msg" id="fc-lmsg" aria-live="polite"></span></p></div>' +
      '<form class="tl-panel fc-tryp" id="fc-tryp" novalidate hidden><h2>' + esc(S.mine) + '</h2><p class="tl-help">' + esc(S.tryHelp) + '</p>' +
      '<div class="tl-row"><label class="sr" for="fc-mine">' + esc(S.mine) + '</label><input type="text" id="fc-mine" autocomplete="off" spellcheck="false" placeholder="5/6">' +
      '<button type="submit" class="btn btn-sm">' + esc(S.check) + '</button><button type="button" class="btn btn-outline btn-sm" id="fc-reveal">' + esc(S.reveal) + '</button></div>' +
      '<p class="fc-verdict" id="fc-verdict" role="status"></p><p class="tl-help" id="fc-today"></p></form>' +
      '<div class="fc-out" aria-live="polite">' +
      '<div class="tl-panel fc-res"><h2>' + esc(S.result) + '</h2><div id="fc-ans" class="fc-ans"></div><p class="tl-err" id="fc-err" role="alert"></p><button type="button" class="btn btn-outline btn-sm" id="fc-copy" hidden>' + esc(S.copy) + '</button></div>' +
      '<div class="tl-panel" id="fc-stp"><h2>' + esc(S.steps) + '</h2><ol class="fc-steps" id="fc-steps"></ol></div>' +
      '<div class="tl-panel" id="fc-picp"><h2>' + esc(S.pic) + '</h2><div class="tl-seg" role="group" aria-label="' + esc(S.pic) + '" id="fc-pk"><button type="button" data-p="circle">' + esc(S.circle) + '</button><button type="button" data-p="bar">' + esc(S.bar) + '</button></div><div id="fc-pics" class="fc-pics"></div><p class="tl-help">' + esc(S.picNote) + '</p></div>' +
      '</div>';
    var $ = function (id) { return d.getElementById(id); }, last = null;
    function tex(s, display) {
      try { return root.katex ? root.katex.renderToString(s, { displayMode: !!display, throwOnError: false, strict: 'ignore' }) : esc(s); } catch (e) { return esc(s); }
    }
    function para(p) { return String(p).split('$').map(function (x, i) { return i % 2 ? tex(x) : esc(x); }).join(''); }
    function pics(list) {   // [[n, d, colour]]
      var html = '';
      list.forEach(function (f) {
        var n = Number(f[0]), dd = Number(f[1]);
        if (!(n > 0) || !(dd > 0) || n / dd > 5 || dd > 60) return;
        var whole = Math.ceil(n / dd), parts = [];
        for (var w = 0; w < whole; w++) {
          var k = Math.min(dd, n - w * dd), s;
          if (st.pic === 'bar') {
            s = '<svg viewBox="0 0 200 26" class="fc-bar" aria-hidden="true">';
            for (var i = 0; i < dd; i++) s += '<rect x="' + (1 + i * 198 / dd) + '" y="1" width="' + (198 / dd) + '" height="24" fill="' + (i < k ? f[2] : '#fff') + '" stroke="#334155" stroke-width="' + (dd > 30 ? 0.5 : 1) + '"/>';
            parts.push(s + '</svg>');
          } else {
            s = '<svg viewBox="-52 -52 104 104" class="fc-pie" aria-hidden="true"><circle r="50" fill="#fff" stroke="#334155" stroke-width="1.5"/>';
            if (k === dd) s += '<circle r="50" fill="' + f[2] + '"/>';
            else if (k > 0) { var a = 2 * Math.PI * k / dd; s += '<path d="M0 0 L0 -50 A50 50 0 ' + (k / dd > 0.5 ? 1 : 0) + ' 1 ' + (50 * Math.sin(a)).toFixed(2) + ' ' + (-50 * Math.cos(a)).toFixed(2) + ' Z" fill="' + f[2] + '"/>'; }
            if (dd > 1) for (var j = 0; j < dd; j++) { var b = 2 * Math.PI * j / dd; s += '<line x1="0" y1="0" x2="' + (50 * Math.sin(b)).toFixed(2) + '" y2="' + (-50 * Math.cos(b)).toFixed(2) + '" stroke="#334155" stroke-width="' + (dd > 24 ? 0.4 : 0.9) + '"/>'; }
            parts.push(s + '<circle r="50" fill="none" stroke="#334155" stroke-width="1.5"/></svg>');
          }
        }
        html += '<figure class="fc-fig"><div class="fc-figs fc-k-' + st.pic + '">' + parts.join('') + '</div><figcaption>' + tex((n < 0 ? '-' : '') + '\\dfrac{' + Math.abs(n) + '}{' + dd + '}') + '</figcaption></figure>';
      });
      return html;
    }
    function layoutFields() {
      var m = st.mode, two = m === 'calc' || m === 'compare', three = m === 'common';
      $('fc-l-b').hidden = !(two || three); $('fc-l-c').hidden = !three; app.querySelector('.fc-opf').hidden = m !== 'calc';
      $('fc-l-a').firstChild.textContent = two || three ? S.a : m === 'decimal' ? S.dec : S.one;
      app.querySelectorAll('.fc-modes button').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-m') === m); b.setAttribute('aria-pressed', b.getAttribute('data-m') === m); });
      app.querySelectorAll('#fc-pk button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-p') === st.pic); });
      var v = st.v[m] || EX[m][0];
      $('fc-a').value = v[0] || ''; $('fc-b').value = (m === 'calc' ? v[2] : v[1]) || ''; $('fc-c').value = (m === 'common' ? v[2] : '') || '';
      if (m === 'calc') $('fc-op').value = v[1] || '+';
      $('fc-exl').innerHTML = EX[m].map(function (e, i) { return '<button type="button" class="fc-exb" data-i="' + i + '">' + esc(m === 'calc' ? e[0] + ' ' + S.ops.filter(function (o) { return o[0] === e[1]; })[0][1] + ' ' + e[2] : e.join(m === 'compare' ? ' ? ' : vi ? ' ; ' : ', ')) + '</button>'; }).join(' ');
    }
    function run() {
      var m = st.mode, a = $('fc-a').value, b = $('fc-b').value, c = $('fc-c').value, r;
      st.v[m] = m === 'calc' ? [a, $('fc-op').value, b] : m === 'compare' ? [a, b] : m === 'common' ? [a, b, c] : [a];
      store.set('state', st);
      $('fc-err').textContent = ''; $('fc-copy').hidden = true;
      try {
        r = m === 'calc' ? F.calc(a, $('fc-op').value, b, lang) : m === 'simplify' ? F.simplify(a, lang) : m === 'common' ? F.common([a, b, c], lang) : m === 'compare' ? F.compare(a, b, lang) : m === 'mixed' ? F.mixed(a, lang) : F.decimal(a, lang);
      } catch (e) {
        $('fc-ans').innerHTML = ''; $('fc-steps').innerHTML = ''; $('fc-pics').innerHTML = ''; $('fc-err').textContent = S.errs[e.code] || S.errs.syntax; last = null; return;
      }
      if (r.error) { $('fc-ans').innerHTML = ''; $('fc-err').innerHTML = para(r.steps[r.steps.length - 1].p); }
      else { $('fc-ans').innerHTML = tex(r.tex, true); $('fc-copy').hidden = false; }
      last = r;
      $('fc-steps').innerHTML = r.steps.map(function (s) {
        return '<li><p>' + para(s.p) + '</p>' + (s.note ? '<p>' + para(s.note) + '</p>' : '') + (s.m || []).map(function (x) { return '<div class="fc-m">' + tex(x, true) + '</div>'; }).join('') + '</li>';
      }).join('');
      var C = ['#60A5FA', '#34D399', '#FBBF24'], list = [];
      if (m === 'calc') { list = [[r.a.n, r.a.d, C[0]], [r.b.n, r.b.d, C[1]]]; if (r.result) list.push([r.result.n, r.result.d, C[2]]); }
      else if (m === 'compare') list = [[r.a.n, r.a.d, C[0]], [r.b.n, r.b.d, C[1]]];
      else if (m === 'common') list = r.list.map(function (f, i) { return [f.n, f.d, C[i]]; });
      else if (r.result) list = [[r.result.n, r.result.d, C[2]]];
      var html = pics(list);
      $('fc-pics').innerHTML = html; $('fc-picp').hidden = !html;
      shown = false; $('fc-verdict').textContent = ''; $('fc-mine').value = '';
      hideIfTrying();
      L.note('fraction-calculator', m === 'calc' ? st.v[m][0] + ' ' + S.ops.filter(function (o) { return o[0] === st.v[m][1]; })[0][1] + ' ' + st.v[m][2] : S.modes[MODES.indexOf(m)] + ': ' + st.v[m].filter(Boolean).join(m === 'compare' ? ' ? ' : vi ? ' ; ' : ', '));
    }
    /* Try it first (22/12/2026, the "practice" idea of step-by-step solvers): with the box ticked, the answer, the steps and
       the picture wait until the learner has typed an answer and pressed Check, or asked for the solution. */
    var shown = false;
    function trying() { return !!st.try && (st.mode === 'calc' || st.mode === 'simplify') && last && !last.error && last.result; }
    function hideIfTrying() {
      var t = trying();
      $('fc-tryp').hidden = !t;
      var hide = t && !shown;
      app.querySelector('.fc-res').hidden = hide; $('fc-stp').hidden = hide; if (hide) $('fc-picp').hidden = true; else if ($('fc-pics').innerHTML) $('fc-picp').hidden = false;
      var tally = store.get('tally', {}) || {}, day = new Date().toDateString();
      $('fc-today').textContent = tally.d === day && tally.n ? S.today(tally.n) : '';
    }
    function reveal() { shown = true; hideIfTrying(); }
    var timer = 0;
    app.querySelector('.fc-form').addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 180); });
    app.querySelector('.fc-form').addEventListener('change', run);
    app.querySelector('.fc-form').addEventListener('submit', function (e) { e.preventDefault(); run(); });
    app.querySelector('.fc-modes').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; st.mode = b.getAttribute('data-m'); layoutFields(); run(); };
    $('fc-pk').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; st.pic = b.getAttribute('data-p'); layoutFields(); run(); };
    $('fc-exl').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.v[st.mode] = EX[st.mode][Number(b.getAttribute('data-i'))]; layoutFields(); run();
    };
    $('fc-copy').onclick = function () {
      if (!last) return;
      var txt = $('fc-ans').querySelector('annotation');
      L.copyText(txt ? txt.textContent : '').then(function () { L.say(S.copied); $('fc-copy').textContent = '✓ ' + S.copied; setTimeout(function () { $('fc-copy').textContent = S.copy; }, 1500); });
    };
    $('fc-try').checked = !!st.try;
    $('fc-try').onchange = function () { st.try = this.checked; store.set('state', st); shown = false; hideIfTrying(); };
    $('fc-reveal').onclick = reveal;
    $('fc-tryp').onsubmit = function (e) {
      e.preventDefault();
      if (!trying()) return;
      var v = F.check($('fc-mine').value, last.result), out = $('fc-verdict');
      out.textContent = v === 'right' ? S.right : v === 'unsimplified' ? S.unsimp : v === 'decimal' ? S.decV : v === 'bad' ? S.bad : S.wrong;
      out.className = 'fc-verdict fc-v-' + v;
      if (v === 'right') {
        var tally = store.get('tally', {}) || {}, day = new Date().toDateString();
        store.set('tally', { d: day, n: (tally.d === day ? tally.n || 0 : 0) + 1 });
        reveal();
      }
    };
    /* a link that opens exactly this calculation (22/12/2026): only the mode and the numbers typed */
    $('fc-link').appendChild(L.linkButton(function () { return { m: st.mode, v: st.v[st.mode] }; }, $('fc-lmsg')));
    var lk = L.linked();
    if (lk && MODES.indexOf(lk.m) >= 0 && Array.isArray(lk.v) && lk.v.length <= 3 && lk.v.every(function (x) { return typeof x === 'string' && x.length <= 60; })) {
      st.mode = lk.m; st.v[lk.m] = lk.v;
      try { root.history.replaceState(null, '', root.location.pathname + root.location.search); } catch (e) {}
    }
    layoutFields(); run();
  });
}
