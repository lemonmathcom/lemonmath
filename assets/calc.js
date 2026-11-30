/* Lemonmath · Máy tính Lemon / Lemon Calculator (assets/calc.js).
 * A scientific calculator for grade 8 up: opened from the round button (assets/calc-btn.js loads this file on the first
 * press) on lesson, chapter and grade pages from grade 8 and on exam pages, or full size at /vi/may-tinh/ and /calculator/.
 * Our own design; the keys work the way school scientific calculators do (SHIFT, ALPHA, CALC, SOLVE, S⇔D, OPTN, STO,
 * M+), and the feature set follows the fx-580VN X user's guide (owner's request, 26/11/2026):
 *   - Calculate: textbook input and output (or Line), exact fractions, (a + b√m)/d and multiples of π, recurring decimals,
 *     mixed numbers, ∫, d/dx, Σ, ∏, hyperbolic functions, Pol/Rec, degrees-minutes-seconds, ENG and engineering symbols,
 *     prime factors (FACT), division with remainder (÷R), Int, Intg, Rnd, Ran#, RanInt#, nPr, nCr, GCD, LCM, Ans, PreAns,
 *     variables A–F, x, y, z, M, multi-statements with ":", CALC, SOLVE, 40 scientific constants, 40 unit conversions, undo.
 *   - MENU: equations (simultaneous 2–4 unknowns, polynomial degree 2–4), inequalities (degree 2–4), a table of f(x) and
 *     g(x), statistics (one variable with quartiles as in the Vietnamese grade 10 textbooks, 7 regressions), distributions
 *     (normal PD/CD/inverse, binomial PD/CD, Poisson PD/CD), complex numbers, matrices (4×4), vectors, ratio, verify, base-n.
 *   - SETUP: input/output, degree/radian/gradian, Fix/Sci/Norm, engineering symbols, fraction form, complex form,
 *     frequency column, table with g(x), decimal mark, digit separator.
 * Nothing leaves the device: memory, Ans, history, data, matrices stay in localStorage ("lm-calc").
 * The maths part has no DOM code and is exported for Node tests (tools/dev/calc.test.js, 170+ checks).
 */
(function () {
  'use strict';

  /* ================================================================== exact numbers */
  // A value is { e: 1, n: BigInt, d: BigInt } (exact fraction, d > 0) or { e: 0, v: Number } (decimal).
  var LIM = 80; // digits kept exact
  function err(k) { var e = new Error(k); e.lmc = k; return e; }
  function babs(a) { return a < 0n ? -a : a; }
  function bdig(a) { return babs(a).toString().length; }
  function bgcd(a, b) { a = babs(a); b = babs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function blcm(a, b) { return a / bgcd(a, b) * b; }
  function big2f(n, d) {
    var sh = Math.max(bdig(n), bdig(d)) - 250;
    if (sh > 0) { var p = 10n ** BigInt(sh); n /= p; d /= p; if (d === 0n) return n < 0n ? -Infinity : Infinity; }
    return Number(n) / Number(d);
  }
  function F(v) { if (typeof v !== 'number' || !isFinite(v) || Math.abs(v) >= 1e100) throw err('MATH'); return { e: 0, v: v === 0 ? 0 : v }; }
  function R(n, d) {
    if (d === undefined) d = 1n;
    if (d === 0n) throw err('MATH');
    if (d < 0n) { n = -n; d = -d; }
    var g = bgcd(n, d); if (g > 1n) { n /= g; d /= g; }
    var dn = bdig(n), dd = bdig(d);
    if (n !== 0n && dn - dd >= 100 && Math.abs(big2f(n, d)) >= 1e100) throw err('MATH');
    if (dn > LIM || dd > LIM) return F(big2f(n, d));
    return { e: 1, n: n, d: d };
  }
  var ZERO = R(0n), ONE = R(1n), TWO = R(2n);
  function toF(a) { return a.e ? (a.d === 1n && bdig(a.n) < 16 ? Number(a.n) : big2f(a.n, a.d)) : a.v; }
  function isZ(a) { return a.e ? a.n === 0n : a.v === 0; }
  function sgn(a) { return a.e ? (a.n > 0n ? 1 : a.n < 0n ? -1 : 0) : (a.v > 0 ? 1 : a.v < 0 ? -1 : 0); }
  function intOf(a) { if (a.e) return a.d === 1n ? a.n : null; return Number.isInteger(a.v) && Math.abs(a.v) < 9e15 ? BigInt(a.v) : null; }
  function neg(a) { return a.e ? R(-a.n, a.d) : F(-a.v); }
  function add(a, b) {
    if (a.e && b.e) return R(a.n * b.d + b.n * a.d, a.d * b.d);
    var x = toF(a), y = toF(b), s = x + y;
    if (s !== 0 && Math.abs(s) < 1e-14 * Math.max(Math.abs(x), Math.abs(y))) return ZERO; // what is left of a cancellation
    return F(s);
  }
  function sub(a, b) { return add(a, neg(b)); }
  function mul(a, b) { if (a.e && b.e) return R(a.n * b.n, a.d * b.d); if (isZ(a) || isZ(b)) return ZERO; return F(toF(a) * toF(b)); }
  function div(a, b) { if (isZ(b)) throw err('MATH'); if (a.e && b.e) return R(a.n * b.d, a.d * b.n); if (isZ(a)) return ZERO; return F(toF(a) / toF(b)); }
  function absV(a) { return sgn(a) < 0 ? neg(a) : a; }
  function same(a, b) { return a.e && b.e ? a.n === b.n && a.d === b.d : toF(a) === toF(b); }

  function iroot(N, q) { // floor of the q-th root of N >= 0
    if (N < 2n) return N;
    var Q = BigInt(q), x = BigInt(Math.ceil(Math.pow(Number(N), 1 / q) * (1 + 1e-9))) + 2n;
    for (;;) { var y = ((Q - 1n) * x + N / x ** (Q - 1n)) / Q; if (y >= x) break; x = y; }
    while (x > 0n && x ** Q > N) x--;
    while ((x + 1n) ** Q <= N) x++;
    return x;
  }
  function exactRoot(a, q) { // q-th root of an exact value when it is exact, else null
    var s = 1n, n = a.n;
    if (n < 0n) { if (q % 2 === 0) return null; s = -1n; n = -n; }
    var Q = BigInt(q), rn = iroot(n, q); if (rn ** Q !== n) return null;
    var rd = iroot(a.d, q); if (rd ** Q !== a.d) return null;
    return R(s * rn, rd);
  }
  function pow(a, b, ctx) {
    var k = b.e && b.d === 1n ? b.n : null;
    if (k !== null) {
      if (isZ(a)) { if (k <= 0n) throw err('MATH'); return ZERO; }
      if (a.e) {
        var kk = babs(k);
        if (kk <= 4000n && (bdig(a.n) + bdig(a.d)) * Number(kk) <= 600) { var pn = a.n ** kk, pd = a.d ** kk; return k < 0n ? R(pd, pn) : R(pn, pd); }
      }
      return F(Math.pow(toF(a), Number(k)));
    }
    if (b.e && a.e && b.d <= 30n) {
      var q = Number(b.d), r = exactRoot(a, q);
      if (r) return pow(r, R(b.n), ctx);
      if (a.n < 0n && q % 2 === 0) throw err('MATH');
    }
    var x = toF(a), y = toF(b);
    if (ctx) ctx.root = true;
    if (x < 0) {
      if (b.e && b.d % 2n === 1n) { var m = Math.pow(-x, y); return F(b.n % 2n === 0n ? m : -m); }
      throw err('MATH');
    }
    if (x === 0) { if (y <= 0) throw err('MATH'); return ZERO; }
    return F(Math.pow(x, y));
  }
  function sqrtV(a, ctx) { if (sgn(a) < 0) throw err('MATH'); return pow(a, R(1n, 2n), ctx); }
  function nroot(n, a, ctx) {
    var k = intOf(n);
    if (k !== null && k !== 0n && babs(k) <= 30n) return pow(a, R(1n, k), ctx);
    if (isZ(n)) throw err('MATH');
    return pow(a, div(ONE, n), ctx);
  }
  function fact(a) { var k = intOf(a); if (k === null || k < 0n || k > 69n) throw err('MATH'); var r = 1n; for (var i = 2n; i <= k; i++) r *= i; return R(r); }
  function nPr(a, b) {
    var n = intOf(a), r = intOf(b);
    if (n === null || r === null || n < 0n || r < 0n || r > n || n >= 10000000000n || r > 5000n) throw err('MATH');
    var p = 1n; for (var i = 0n; i < r; i++) { p *= n - i; if (bdig(p) > 100) throw err('MATH'); }
    return R(p);
  }
  function nCr(a, b) {
    var n = intOf(a), r = intOf(b);
    if (n === null || r === null || n < 0n || r < 0n || r > n || n >= 10000000000n) throw err('MATH');
    if (r > n - r) r = n - r;
    if (r > 5000n) throw err('MATH');
    var p = 1n; for (var i = 1n; i <= r; i++) { p = p * (n - r + i) / i; if (bdig(p) > 100) throw err('MATH'); }
    return R(p);
  }
  function gcdV(a, b) { var x = intOf(a), y = intOf(b); if (x === null || y === null) throw err('MATH'); return R(bgcd(x, y)); }
  function lcmV(a, b) { var x = intOf(a), y = intOf(b); if (x === null || y === null) throw err('MATH'); x = babs(x); y = babs(y); if (x === 0n || y === 0n) return ZERO; return R(blcm(x, y)); }
  var ANG = { D: 1, R: 180 / Math.PI, G: 0.9 }; // one unit of each angle setting, in degrees
  function angU(ctx) { return ctx.ang || 'D'; }
  function fromDeg(dg, ctx) { var u = angU(ctx); if (u === 'R') ctx.pi = true; return u === 'D' ? dg : dg / ANG[u]; }
  function trig(kind, a, ctx) {
    var u = angU(ctx), t = toF(a), D = u === 'D' ? t : t * ANG[u];
    if (Math.abs(D) >= 9e9) throw err('MATH');
    var k = Math.round(D / 15);
    if (Math.abs(D - 15 * k) <= 1e-9 * Math.max(1, Math.abs(D))) { // a multiple of 15°: exact where it can be
      var m = ((k % 24) + 24) % 24, ang = m * Math.PI / 12, s = Math.sin(ang), c = Math.cos(ang);
      var y = kind === 'sin' ? s : kind === 'cos' ? c : (Math.abs(c) < 1e-12 ? NaN : s / c);
      if (isNaN(y)) throw err('MATH');
      if (Math.abs(y) < 1e-12) return ZERO;
      var y2 = Math.round(y * 2);
      if (Math.abs(y * 2 - y2) < 1e-9) return R(BigInt(y2), 2n);
      ctx.root = true;
      return F(y);
    }
    var r = u === 'R' ? t : D * Math.PI / 180;
    return F(kind === 'sin' ? Math.sin(r) : kind === 'cos' ? Math.cos(r) : Math.tan(r));
  }
  function atrig(kind, a, ctx) {
    var x = toF(a);
    if (kind !== 'atan') { if (Math.abs(x) > 1 + 1e-15) throw err('MATH'); x = Math.max(-1, Math.min(1, x)); }
    var r = kind === 'asin' ? Math.asin(x) : kind === 'acos' ? Math.acos(x) : Math.atan(x);
    return F(fromDeg(r * 180 / Math.PI, ctx));
  }
  function hypV(kind, a) {
    var x = toF(a), y;
    if (isZ(a)) return kind === 'cosh' ? ONE : ZERO;
    switch (kind) {
      case 'sinh': y = Math.sinh(x); break;
      case 'cosh': y = Math.cosh(x); break;
      case 'tanh': y = Math.tanh(x); break;
      case 'asinh': y = Math.asinh(x); break;
      case 'acosh': if (x < 1) throw err('MATH'); y = Math.acosh(x); break;
      default: if (Math.abs(x) >= 1) throw err('MATH'); y = Math.atanh(x);
    }
    return F(y);
  }
  function intV(a, floor) { // Int: drop the decimals; Intg: the largest integer not above
    if (a.e) { var q = a.n / a.d; if (floor && a.n < 0n && q * a.d !== a.n) q -= 1n; return R(q); }
    return F(floor ? Math.floor(a.v) : Math.trunc(a.v));
  }
  function decR(str) { // an exact value from a decimal string such as "-1.25e-3"
    var m = /^\s*([+-]?)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?\s*$/i.exec(String(str));
    if (!m || (!m[2] && !m[3])) throw err('SYNTAX');
    var fr = m[3] || '', ex = parseInt(m[4] || '0', 10), n = BigInt((m[2] || '0') + fr), dd = 10n ** BigInt(fr.length);
    if (ex > 0) n *= 10n ** BigInt(ex); else if (ex < 0) dd *= 10n ** BigInt(-ex);
    return R(m[1] === '-' ? -n : n, dd);
  }
  function rndV(a, fmt) { // Rnd: round to the digits on the screen (Fix, Sci) or to 10 significant digits (Norm)
    var v = toF(a); if (v === 0) return ZERO;
    fmt = fmt || {};
    var s = fmt.fix >= 0 ? v.toFixed(fmt.fix) : fmt.sci > 0 ? v.toExponential(fmt.sci - 1) : v.toPrecision(10);
    return decR(s);
  }
  function ranInt(a, b) { var x = intOf(a), y = intOf(b); if (x === null || y === null || x >= y) throw err('MATH'); return R(x + BigInt(Math.floor(Math.random() * Number(y - x + 1n)))); }
  function pow10Of(a) {
    if (!a.e) return null;
    var re = /^10*$/;
    if (a.d === 1n && re.test(a.n.toString())) return a.n.toString().length - 1;
    if (a.n === 1n && re.test(a.d.toString())) return 1 - a.d.toString().length;
    return null;
  }
  function log10V(a) { if (sgn(a) <= 0) throw err('MATH'); var p = pow10Of(a); if (p !== null) return R(BigInt(p)); return F(Math.log10(toF(a))); }
  function lnV(a) { if (sgn(a) <= 0) throw err('MATH'); if (a.e && a.n === 1n && a.d === 1n) return ZERO; return F(Math.log(toF(a))); }
  function logbV(b, a) {
    if (sgn(a) <= 0 || sgn(b) <= 0) throw err('MATH');
    var lb = Math.log(toF(b)); if (lb === 0) throw err('MATH');
    var la = Math.log(toF(a));
    if (a.e && b.e) { // log_2 8 = 3 exactly
      var k = Math.round(la / lb);
      if (Math.abs(k) <= 2000) { try { var p = pow(b, R(BigInt(k))); if (p.e && p.n === a.n && p.d === a.d) return R(BigInt(k)); } catch (e) { /* fall through */ } }
    }
    return F(la / lb);
  }

  /* ================================================================== complex numbers, matrices, vectors */
  // Besides plain values: {k:'c',re,im} complex, {k:'m',a:[[v]]} matrix, {k:'v',a:[v]} vector, {k:'pair'} (Pol, Rec),
  // {k:'qr'} (division with remainder). Entries of matrices and vectors are plain values.
  function isS(x) { return !!x && x.e !== undefined; }
  function isC(x) { return !!x && x.k === 'c'; }
  function isM(x) { return !!x && x.k === 'm'; }
  function isV(x) { return !!x && x.k === 'v'; }
  function Cx(re, im) { return isZ(im) ? re : { k: 'c', re: re, im: im }; }
  function reOf(x) { return isC(x) ? x.re : x; }
  function imOf(x) { return isC(x) ? x.im : ZERO; }
  function num1(x) { if (isS(x)) return x; throw err(isM(x) || isV(x) ? 'DIM' : 'MATH'); } // a plain number is needed here
  function Mt(a) { return { k: 'm', a: a }; }
  function Vc(a) { return { k: 'v', a: a }; }
  function sameDim(a, b) { return a.a.length === b.a.length && (isV(a) || a.a[0].length === b.a[0].length); }
  function mapM(x, f) { return isM(x) ? Mt(x.a.map(function (r) { return r.map(f); })) : Vc(x.a.map(f)); }
  function gneg(a) {
    if (isS(a)) return neg(a);
    if (isC(a)) return Cx(neg(a.re), neg(a.im));
    if (isM(a) || isV(a)) return mapM(a, neg);
    throw err('MATH');
  }
  function gadd(a, b) {
    if (isS(a) && isS(b)) return add(a, b);
    if ((isS(a) || isC(a)) && (isS(b) || isC(b))) return Cx(add(reOf(a), reOf(b)), add(imOf(a), imOf(b)));
    if ((isM(a) && isM(b)) || (isV(a) && isV(b))) {
      if (!sameDim(a, b)) throw err('DIM');
      return isM(a) ? Mt(a.a.map(function (r, i) { return r.map(function (x, j) { return add(x, b.a[i][j]); }); })) : Vc(a.a.map(function (x, i) { return add(x, b.a[i]); }));
    }
    throw err(isM(a) || isM(b) || isV(a) || isV(b) ? 'DIM' : 'MATH');
  }
  function gsub(a, b) { return gadd(a, gneg(b)); }
  function matMul(A, B) {
    if (A[0].length !== B.length) throw err('DIM');
    return A.map(function (r) { return B[0].map(function (x, j) { var s = ZERO; for (var k = 0; k < B.length; k++) s = add(s, mul(r[k], B[k][j])); return s; }); });
  }
  function gmul(a, b) {
    if (isS(a) && isS(b)) return mul(a, b);
    if ((isS(a) || isC(a)) && (isS(b) || isC(b))) {
      var p = reOf(a), q = imOf(a), r = reOf(b), s = imOf(b);
      return Cx(sub(mul(p, r), mul(q, s)), add(mul(p, s), mul(q, r)));
    }
    if (isS(a) && (isM(b) || isV(b))) return mapM(b, function (x) { return mul(a, x); });
    if (isS(b) && (isM(a) || isV(a))) return mapM(a, function (x) { return mul(x, b); });
    if (isM(a) && isM(b)) return Mt(matMul(a.a, b.a));
    if (isM(a) && isV(b)) return Vc(matMul(a.a, b.a.map(function (x) { return [x]; })).map(function (r) { return r[0]; }));
    if (isV(a) && isV(b)) { // cross product
      if (a.a.length !== 3 || b.a.length !== 3) throw err('DIM');
      var u = a.a, v = b.a;
      return Vc([sub(mul(u[1], v[2]), mul(u[2], v[1])), sub(mul(u[2], v[0]), mul(u[0], v[2])), sub(mul(u[0], v[1]), mul(u[1], v[0]))]);
    }
    throw err(isM(a) || isM(b) || isV(a) || isV(b) ? 'DIM' : 'MATH');
  }
  function gdot(a, b) {
    if (!isV(a) || !isV(b) || a.a.length !== b.a.length) throw err('DIM');
    var s = ZERO; a.a.forEach(function (x, i) { s = add(s, mul(x, b.a[i])); }); return s;
  }
  function gdiv(a, b) {
    if (isS(a) && isS(b)) return div(a, b);
    if ((isS(a) || isC(a)) && (isS(b) || isC(b))) {
      var r = reOf(b), s = imOf(b), d = add(mul(r, r), mul(s, s));
      if (isZ(d)) throw err('MATH');
      return gmul(a, Cx(div(r, d), div(neg(s), d)));
    }
    if ((isM(a) || isV(a)) && isS(b)) { if (isZ(b)) throw err('MATH'); return mapM(a, function (x) { return div(x, b); }); }
    throw err(isM(a) || isM(b) || isV(a) || isV(b) ? 'DIM' : 'MATH');
  }
  function cAbs(z, ctx) { return sqrtV(add(mul(reOf(z), reOf(z)), mul(imOf(z), imOf(z))), ctx); }
  function cArg(z, ctx) { // the argument in the angle unit chosen
    var x = toF(reOf(z)), y = toF(imOf(z));
    if (x === 0 && y === 0) return ZERO;
    return F(fromDeg(Math.atan2(y, x) * 180 / Math.PI, ctx));
  }
  function polar(r, th, ctx) { return Cx(mul(num1(r), trig('cos', num1(th), ctx)), mul(r, trig('sin', th, ctx))); }
  function gsqrt(a, ctx) {
    if (isS(a)) { if (sgn(a) >= 0) return sqrtV(a, ctx); if (ctx.cplx) return Cx(ZERO, sqrtV(neg(a), ctx)); throw err('MATH'); }
    if (isC(a) && ctx.cplx) { // principal root: √((|z|+x)/2) + i·sign(y)·√((|z|−x)/2)
      var m = cAbs(a, ctx), x = a.re, y = a.im;
      var re = sqrtV(div(add(m, x), TWO), ctx), im = sqrtV(div(sub(m, x), TWO), ctx);
      return Cx(re, sgn(y) < 0 ? neg(im) : im);
    }
    throw err(isM(a) || isV(a) ? 'DIM' : 'MATH');
  }
  function ident(n) { var m = []; for (var i = 0; i < n; i++) { m.push([]); for (var j = 0; j < n; j++) m[i].push(i === j ? ONE : ZERO); } return m; }
  function matDet(A) {
    var n = A.length; if (!n || A[0].length !== n) throw err('DIM');
    var M = A.map(function (r) { return r.slice(); }), det = ONE;
    for (var c = 0; c < n; c++) {
      var p = -1; for (var r = c; r < n; r++) if (!isZ(M[r][c])) { p = r; break; }
      if (p < 0) return ZERO;
      if (p !== c) { var t = M[p]; M[p] = M[c]; M[c] = t; det = neg(det); }
      det = mul(det, M[c][c]);
      for (r = c + 1; r < n; r++) {
        if (isZ(M[r][c])) continue;
        var f = div(M[r][c], M[c][c]);
        for (var j = c; j < n; j++) M[r][j] = sub(M[r][j], mul(f, M[c][j]));
      }
    }
    return det;
  }
  function matEchelon(A, reduced) { // row echelon form with leading 1s (Ref), reduced when asked (Rref)
    var M = A.map(function (r) { return r.slice(); }), rows = M.length, cols = M[0].length, row = 0;
    for (var c = 0; c < cols && row < rows; c++) {
      var p = -1; for (var r = row; r < rows; r++) if (!isZ(M[r][c])) { p = r; break; }
      if (p < 0) continue;
      var t = M[p]; M[p] = M[row]; M[row] = t;
      var pv = M[row][c]; M[row] = M[row].map(function (x) { return div(x, pv); });
      for (r = reduced ? 0 : row + 1; r < rows; r++) {
        if (r === row || isZ(M[r][c])) continue;
        var f = M[r][c]; M[r] = M[r].map(function (x, j) { return sub(x, mul(f, M[row][j])); });
      }
      row++;
    }
    return M;
  }
  function matInv(A) {
    var n = A.length; if (A[0].length !== n) throw err('DIM');
    var aug = A.map(function (r, i) { return r.concat(ident(n)[i]); });
    var E = matEchelon(aug, true);
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) if (!same(E[i][j], i === j ? ONE : ZERO)) throw err('MATH');
    return E.map(function (r) { return r.slice(n); });
  }
  function gpow(a, b, ctx) {
    if (isS(a) && isS(b)) {
      if (ctx && ctx.cplx && sgn(a) < 0 && !(b.e && b.d === 1n)) {
        if (b.e && b.n === 1n && b.d === 2n) return gsqrt(a, ctx);
        var m = Math.pow(-toF(a), toF(b)), th = Math.PI * toF(b);
        return Cx(F(m * Math.cos(th)), F(m * Math.sin(th)));
      }
      return pow(a, b, ctx);
    }
    var k = isS(b) ? intOf(b) : null;
    if (isC(a) && isS(b)) {
      if (k !== null && babs(k) <= 1024n) {
        var r = ONE, base = a, e = babs(k);
        while (e > 0n) { if (e & 1n) r = gmul(r, base); base = gmul(base, base); e >>= 1n; }
        return k < 0n ? gdiv(ONE, r) : r;
      }
      var mod = Math.pow(toF(cAbs(a, {})), toF(b)), ang = Math.atan2(toF(a.im), toF(a.re)) * toF(b);
      return Cx(F(mod * Math.cos(ang)), F(mod * Math.sin(ang)));
    }
    if (isM(a) && k !== null) {
      if (a.a.length !== a.a[0].length) throw err('DIM');
      if (babs(k) > 64n) throw err('MATH');
      var M = k < 0n ? matInv(a.a) : a.a, out = ident(M.length);
      for (var i = 0n; i < babs(k); i++) out = matMul(out, M);
      return Mt(out);
    }
    throw err(isM(a) || isV(a) ? 'DIM' : 'MATH');
  }
  function gabs(a, ctx) {
    if (isS(a)) return absV(a);
    if (isC(a)) return cAbs(a, ctx);
    if (isM(a)) return mapM(a, absV);
    if (isV(a)) return sqrtV(gdot(a, a), ctx);
    throw err('MATH');
  }

  /* ================================================================== constants, conversions, engineering symbols */
  // [symbol shown, Vietnamese name, English name, value]  (CODATA 2018)
  var CONST = [
    ['m<sub>p</sub>', 'khối lượng proton', 'proton mass', '1.67262192369e-27'], ['m<sub>n</sub>', 'khối lượng nơtron', 'neutron mass', '1.67492749804e-27'],
    ['m<sub>e</sub>', 'khối lượng electron', 'electron mass', '9.1093837015e-31'], ['m<sub>μ</sub>', 'khối lượng muon', 'muon mass', '1.883531627e-28'],
    ['a<sub>0</sub>', 'bán kính Bohr', 'Bohr radius', '5.29177210903e-11'], ['h', 'hằng số Planck', 'Planck constant', '6.62607015e-34'],
    ['μ<sub>N</sub>', 'magneton hạt nhân', 'nuclear magneton', '5.0507837461e-27'], ['μ<sub>B</sub>', 'magneton Bohr', 'Bohr magneton', '9.2740100783e-24'],
    ['ħ', 'hằng số Planck rút gọn', 'reduced Planck constant', '1.054571817e-34'], ['α', 'hằng số cấu trúc tinh tế', 'fine-structure constant', '7.2973525693e-3'],
    ['r<sub>e</sub>', 'bán kính electron cổ điển', 'classical electron radius', '2.8179403262e-15'], ['λ<sub>c</sub>', 'bước sóng Compton', 'Compton wavelength', '2.42631023867e-12'],
    ['γ<sub>p</sub>', 'tỉ số từ hồi chuyển proton', 'proton gyromagnetic ratio', '2.6752218744e8'], ['λ<sub>cp</sub>', 'bước sóng Compton proton', 'proton Compton wavelength', '1.32140985539e-15'],
    ['λ<sub>cn</sub>', 'bước sóng Compton nơtron', 'neutron Compton wavelength', '1.31959090581e-15'], ['R<sub>∞</sub>', 'hằng số Rydberg', 'Rydberg constant', '10973731.568160'],
    ['u', 'đơn vị khối lượng nguyên tử', 'atomic mass unit', '1.66053906660e-27'], ['μ<sub>p</sub>', 'mômen từ proton', 'proton magnetic moment', '1.41060679736e-26'],
    ['μ<sub>e</sub>', 'mômen từ electron', 'electron magnetic moment', '-9.2847647043e-24'], ['μ<sub>n</sub>', 'mômen từ nơtron', 'neutron magnetic moment', '-9.6623651e-27'],
    ['μ<sub>μ</sub>', 'mômen từ muon', 'muon magnetic moment', '-4.4904483e-26'], ['F', 'hằng số Faraday', 'Faraday constant', '96485.33212'],
    ['e', 'điện tích nguyên tố', 'elementary charge', '1.602176634e-19'], ['N<sub>A</sub>', 'hằng số Avogadro', 'Avogadro constant', '6.02214076e23'],
    ['k', 'hằng số Boltzmann', 'Boltzmann constant', '1.380649e-23'], ['V<sub>m</sub>', 'thể tích mol khí lí tưởng (273,15 K; 101,325 kPa)', 'molar volume of ideal gas (273.15 K, 101.325 kPa)', '22.41396954e-3'],
    ['R', 'hằng số khí', 'molar gas constant', '8.314462618'], ['c<sub>0</sub>', 'tốc độ ánh sáng trong chân không', 'speed of light in vacuum', '299792458'],
    ['c<sub>1</sub>', 'hằng số bức xạ thứ nhất', 'first radiation constant', '3.741771852e-16'], ['c<sub>2</sub>', 'hằng số bức xạ thứ hai', 'second radiation constant', '1.438776877e-2'],
    ['σ', 'hằng số Stefan–Boltzmann', 'Stefan–Boltzmann constant', '5.670374419e-8'], ['ε<sub>0</sub>', 'hằng số điện', 'electric constant', '8.8541878128e-12'],
    ['μ<sub>0</sub>', 'hằng số từ', 'magnetic constant', '1.25663706212e-6'], ['φ<sub>0</sub>', 'lượng tử từ thông', 'magnetic flux quantum', '2.067833848e-15'],
    ['g', 'gia tốc rơi tự do chuẩn', 'standard acceleration of gravity', '9.80665'], ['G<sub>0</sub>', 'lượng tử độ dẫn', 'conductance quantum', '7.748091729e-5'],
    ['Z<sub>0</sub>', 'trở kháng đặc trưng của chân không', 'characteristic impedance of vacuum', '376.730313668'], ['t', 'nhiệt độ 0 °C theo kelvin', 'Celsius temperature in kelvin', '273.15'],
    ['G', 'hằng số hấp dẫn', 'Newtonian constant of gravitation', '6.67430e-11'], ['atm', 'áp suất khí quyển chuẩn', 'standard atmosphere', '101325']
  ];
  // [from, to, factor] (value × factor); null factor: temperature
  var CONVP = [['in', 'cm', '2.54'], ['ft', 'm', '0.3048'], ['yd', 'm', '0.9144'], ['mile', 'km', '1.609344'], ['n mile', 'm', '1852'], ['acre', 'm²', '4046.8564224'],
    ['gal(US)', 'ℓ', '3.785411784'], ['gal(UK)', 'ℓ', '4.54609'], ['pc', 'km', '30856775814913.673'], ['km/h', 'm/s', null], ['oz', 'g', '28.349523125'], ['lb', 'kg', '0.45359237'],
    ['atm', 'Pa', '101325'], ['mmHg', 'Pa', '133.322387415'], ['hp', 'kW', '0.745699872'], ['kgf/cm²', 'Pa', '98066.5'], ['kgf·m', 'J', '9.80665'], ['lbf/in²', 'kPa', '6.894757293168361'],
    ['°F', '°C', null], ['J', 'cal', null]];
  var CONV = []; CONVP.forEach(function (p) { CONV.push([p[0], p[1], p[2], 1]); CONV.push([p[1], p[0], p[2], -1]); });
  function convert(v, i) {
    var c = CONV[i]; if (!c) throw err('SYNTAX');
    v = num1(v);
    if (c[0] === '°F') return mul(sub(v, R(32n)), R(5n, 9n));
    if (c[0] === '°C') return add(mul(v, R(9n, 5n)), R(32n));
    // f turns the first unit of the pair into the second (km/h → m/s is 5/18; 1 cal = 4.184 J)
    var f = c[2] ? decR(c[2]) : c[0] === 'km/h' || c[1] === 'km/h' ? R(5n, 18n) : R(1000n, 4184n);
    return c[3] > 0 ? mul(v, f) : div(v, f);
  }
  var ENGS = { f: -15, p: -12, n: -9, 'μ': -6, m: -3, k: 3, M: 6, G: 9, T: 12, P: 15 };

  /* ================================================================== calculus */
  var XGK = [0.991455371120812639206854697526329, 0.949107912342758524526189684047851, 0.864864423359769072789712788640926, 0.741531185599394439863864773280788,
    0.586087235467691130294144845693013, 0.405845151377397166906606412076961, 0.207784955007898467600689403773245, 0];
  var WGK = [0.022935322010529224963732008058970, 0.063092092629978553290700663189204, 0.104790010322250183839876322541518, 0.140653259715525918745189590510238,
    0.169004726639267902826583426598550, 0.190350578064785409913256402421014, 0.204432940075298892414161999234649, 0.209482141084727828012999174891714];
  var WG = [0.129484966168869693270611432679082, 0.279705391489276667901467771423780, 0.381830050505118944950369775488975, 0.417959183673469387755102040816327];
  function integrate(f, a, b) { // adaptive Gauss–Kronrod (7, 15)
    var calls = 0;
    function gk(lo, hi) {
      var c = (lo + hi) / 2, h = (hi - lo) / 2, fc = f(c), k = fc * WGK[7], g = fc * WG[3];
      for (var j = 0; j < 7; j++) {
        var dx = h * XGK[j], s = f(c - dx) + f(c + dx);
        k += WGK[j] * s; if (j % 2 === 1) g += WG[(j - 1) / 2] * s;
      }
      calls += 15; if (calls > 60000) throw err('TIME');
      return { v: k * h, e: Math.abs((k - g) * h) };
    }
    function step(lo, hi, whole, tol, depth) {
      var m = (lo + hi) / 2, L = gk(lo, m), Rr = gk(m, hi), sum = L.v + Rr.v, e = L.e + Rr.e;
      if (e <= tol || depth > 40 || Math.abs(hi - lo) < 1e-12 * Math.max(1, Math.abs(lo))) return sum;
      return step(lo, m, L, tol / 2, depth + 1) + step(m, hi, Rr, tol / 2, depth + 1);
    }
    if (a === b) return 0;
    var first = gk(a, b), tol = Math.max(1e-13 * Math.abs(first.v), 1e-15);
    if (first.e <= tol) return first.v;
    return step(a, b, first, tol, 0);
  }
  function derive(f, x) { // Ridders' extrapolation of central differences
    var h = 0.05 * Math.max(1, Math.abs(x)), con = 1.4, con2 = con * con, a = [], best = NaN, errt = Infinity;
    a[0] = [(f(x + h) - f(x - h)) / (2 * h)];
    for (var i = 1; i < 12; i++) {
      h /= con; a[i] = [(f(x + h) - f(x - h)) / (2 * h)];
      var fac = con2;
      for (var j = 1; j <= i; j++) {
        a[i][j] = (a[i][j - 1] * fac - a[i - 1][j - 1]) / (fac - 1); fac *= con2;
        var e = Math.max(Math.abs(a[i][j] - a[i][j - 1]), Math.abs(a[i][j] - a[i - 1][j - 1]));
        if (e <= errt) { errt = e; best = a[i][j]; }
      }
      if (Math.abs(a[i][i] - a[i - 1][i - 1]) >= 2 * errt) break;
    }
    if (!isFinite(best)) throw err('MATH');
    var fx = 1; try { fx = Math.abs(f(x)); } catch (e) { fx = 1; }
    return Math.abs(best) < 1e-11 * Math.max(1, fx) ? 0 : best; // a slope that is zero up to rounding
  }

  /* ================================================================== expressions */
  // A row is an array of tokens (strings) and templates, each slot a row:
  //   {t:'frac',a,b} {t:'mix',w,a,b} {t:'sqrt',a} {t:'root',n,a} {t:'pow',a} (power of what stands before) {t:'e10',a}
  //   {t:'logb',b,a} {t:'abs',a} {t:'rep',a} (recurring digits) {t:'int',a,b,f} {t:'der',f,a} {t:'sum',a,b,f} {t:'prod',a,b,f}
  // Tokens: digits '.', + − × ÷ · ∠ nCr nPr ÷R, ( ) ; :, A–F X Y Z M Ans PreAns π e i Ran#, '°' (degrees, minutes, seconds),
  //   functions ending in '(', and 'K:n' (constant n), 'V:n' (conversion n), 'G:k' (engineering symbol), 'U:D|R|G' (angle unit),
  //   'MatA'… 'MatAns', 'VctA'… 'VctAns', 'S:name' (statistics value), relations = ≠ < > ≤ ≥.
  var SLOTS = { frac: ['a', 'b'], mix: ['w', 'a', 'b'], sqrt: ['a'], pow: ['a'], root: ['n', 'a'], logb: ['b', 'a'], abs: ['a'], e10: ['a'], rep: ['a'],
    int: ['a', 'b', 'f'], der: ['f', 'a'], sum: ['a', 'b', 'f'], prod: ['a', 'b', 'f'] };
  var VARS = { A: 1, B: 1, C: 1, D: 1, E: 1, F: 1, X: 1, Y: 1, Z: 1, M: 1 };
  var FN = { 'sin(': 1, 'cos(': 1, 'tan(': 1, 'asin(': 1, 'acos(': 1, 'atan(': 1, 'sinh(': 1, 'cosh(': 1, 'tanh(': 1, 'asinh(': 1, 'acosh(': 1, 'atanh(': 1,
    'log(': 1, 'ln(': 1, 'GCD(': 2, 'LCM(': 2, 'Pol(': 2, 'Rec(': 2, 'Int(': 1, 'Intg(': 1, 'Rnd(': 1, 'RanInt#(': 2,
    'Arg(': 1, 'Conjg(': 1, 'ReP(': 1, 'ImP(': 1, 'det(': 1, 'Trn(': 1, 'Identity(': 1, 'Ref(': 1, 'Rref(': 1, 'Angle(': 2, 'UnitV(': 1,
    'ŷ(': 1, 'x̂(': 1, 'x̂₁(': 1, 'x̂₂(': 1 };
  var MATS = { MatA: 'A', MatB: 'B', MatC: 'C', MatD: 'D', MatAns: 'Ans' }, VCTS = { VctA: 'A', VctB: 'B', VctC: 'C', VctD: 'D', VctAns: 'Ans' };
  var RELS = { '=': 1, '≠': 1, '<': 1, '>': 1, '≤': 1, '≥': 1 };
  function isDig(t) { return typeof t === 'string' && t.length === 1 && t >= '0' && t <= '9'; }
  function isNode(t) { return t !== null && typeof t === 'object' && !!SLOTS[t.t]; }
  function isConst(t) { return typeof t === 'string' && (t.charAt(0) === 'K' || t.charAt(0) === 'S') && t.charAt(1) === ':'; }
  function starts(t) {
    if (t === undefined) return false;
    if (typeof t === 'object') return isNode(t) && t.t !== 'pow' && t.t !== 'e10' && t.t !== 'rep';
    return isDig(t) || t === '.' || t === '(' || !!FN[t] || !!VARS[t] || t === 'Ans' || t === 'PreAns' || t === 'π' || t === 'e' || t === 'i' || t === 'Ran#' ||
      !!MATS[t] || !!VCTS[t] || isConst(t);
  }
  function withX(ctx, x) { // the same context with X set, for ∫, d/dx, Σ, ∏
    if (ctx.inner) throw err('SYNTAX'); // no ∫ inside ∫
    var v = {}; Object.keys(ctx.vars || {}).forEach(function (k) { v[k] = ctx.vars[k]; }); v.X = x;
    var c = {}; Object.keys(ctx).forEach(function (k) { c[k] = ctx[k]; });
    c.vars = v; c.inner = true; c.root = false; c.pi = false;
    return c;
  }
  function Parser(t, ctx) { this.t = t; this.i = 0; this.c = ctx; }
  var pp = Parser.prototype;
  pp.peek = function () { return this.t[this.i]; };
  pp.close = function () { if (this.peek() === ')') this.i++; else if (this.i < this.t.length) throw err('SYNTAX'); };
  pp.expr = function () {
    var v = this.term();
    for (;;) {
      var t = this.peek();
      if (t === '+') { this.i++; v = gadd(v, this.term()); } else if (t === '−') { this.i++; v = gsub(v, this.term()); } else return v;
    }
  };
  pp.term = function () {
    var v = this.comb();
    for (;;) {
      var t = this.peek();
      if (t === '×') { this.i++; v = gmul(v, this.comb()); }
      else if (t === '÷') { this.i++; v = gdiv(v, this.comb()); }
      else if (t === '·') { this.i++; v = gdot(v, this.comb()); }
      else return v;
    }
  };
  pp.comb = function () {
    var v = this.imp();
    for (;;) {
      var t = this.peek();
      if (t === 'nCr') { this.i++; v = nCr(num1(v), num1(this.imp())); }
      else if (t === 'nPr') { this.i++; v = nPr(num1(v), num1(this.imp())); }
      else if (t === '∠') { this.i++; if (!this.c.cplx) throw err('SYNTAX'); v = polar(v, this.imp(), this.c); }
      else return v;
    }
  };
  pp.imp = function () { // multiplication without a sign binds tighter than × and ÷ (2÷3π = 2/(3π)), as on school calculators
    var v = this.unary();
    while (starts(this.peek())) v = gmul(v, this.unary());
    return v;
  };
  pp.unary = function () {
    var t = this.peek();
    if (t === '−') { this.i++; return gneg(this.unary()); }
    if (t === '+') { this.i++; return this.unary(); }
    return this.post();
  };
  pp.number = function () { // digits, a decimal point, recurring digits
    var s = '', dot = false;
    while (isDig(this.peek()) || this.peek() === '.') { var u = this.t[this.i++]; if (u === '.') { if (dot) throw err('SYNTAX'); dot = true; } s += u; }
    if (s === '.' || !s) throw err('SYNTAX');
    var parts = s.split('.'), fr = parts[1] || '', v = R(BigInt((parts[0] || '0') + fr), 10n ** BigInt(fr.length)), t = this.peek();
    if (t && t.t === 'rep') {
      this.i++;
      var rd = t.a.join(''); if (!/^[0-9]+$/.test(rd)) throw err('SYNTAX');
      v = add(v, R(BigInt(rd), (10n ** BigInt(rd.length) - 1n) * 10n ** BigInt(fr.length)));
    }
    return v;
  };
  pp.dms = function (deg) { // 2°30°15° = 2 + 30/60 + 15/3600
    var acc = num1(deg), k = 1;
    while (k < 3 && (isDig(this.peek()) || this.peek() === '.')) {
      var save = this.i, n = this.number();
      if (this.peek() !== '°') { this.i = save; break; }
      this.i++; acc = add(acc, div(n, R(k === 1 ? 60n : 3600n))); k++;
    }
    return acc;
  };
  pp.post = function () {
    var v = this.prim(), c = this.c;
    for (;;) {
      var t = this.peek();
      if (t && t.t === 'pow') { this.i++; v = gpow(v, slot(t.a, c), c); }
      else if (t && t.t === 'e10') { this.i++; v = gmul(v, pow(R(10n), num1(slot(t.a, c)), c)); }
      else if (t === '!') { this.i++; v = fact(num1(v)); }
      else if (t === '%') { this.i++; v = gdiv(v, R(100n)); }
      else if (t === '°') { this.i++; v = this.dms(v); }
      else if (typeof t === 'string' && t.slice(0, 2) === 'U:') { // a value in another angle unit, turned into the one chosen
        this.i++; var from = t.charAt(2), to = angU(c);
        if (from !== to) { v = num1(v); v = from === 'D' && to === 'G' ? mul(v, R(10n, 9n)) : from === 'G' && to === 'D' ? mul(v, R(9n, 10n)) : F(fromDeg(toF(v) * ANG[from], c)); }
      }
      else if (typeof t === 'string' && t.slice(0, 2) === 'G:') { this.i++; v = mul(num1(v), pow(R(10n), R(BigInt(ENGS[t.slice(2)]))) ); }
      else if (typeof t === 'string' && t.slice(0, 2) === 'V:') { this.i++; v = convert(v, Number(t.slice(2))); }
      else return v;
    }
  };
  pp.prim = function () {
    var t = this.t[this.i++], c = this.c, v;
    if (t === undefined) throw err('SYNTAX');
    if (typeof t === 'object') {
      if (!isNode(t)) throw err('SYNTAX');
      switch (t.t) {
        case 'frac': return gdiv(slot(t.a, c), slot(t.b, c));
        case 'mix': { var w = num1(slot(t.w, c)), fr = div(num1(slot(t.a, c)), num1(slot(t.b, c))); return sgn(w) < 0 ? sub(w, fr) : add(w, fr); }
        case 'sqrt': return gsqrt(slot(t.a, c), c);
        case 'root': return nroot(num1(slot(t.n, c)), num1(slot(t.a, c)), c);
        case 'logb': return logbV(num1(slot(t.b, c)), num1(slot(t.a, c)));
        case 'abs': return gabs(slot(t.a, c), c);
        case 'int': {
          var lo = toF(num1(slot(t.a, c))), hi = toF(num1(slot(t.b, c)));
          if (!t.f.length) throw err('SYNTAX');
          return F(integrate(function (x) { return toF(num1(run(t.f, withX(c, F(x))))); }, lo, hi));
        }
        case 'der': {
          var x0 = toF(num1(slot(t.a, c)));
          if (!t.f.length) throw err('SYNTAX');
          return F(derive(function (x) { return toF(num1(run(t.f, withX(c, F(x))))); }, x0));
        }
        case 'sum': case 'prod': {
          var a = intOf(num1(slot(t.a, c))), b = intOf(num1(slot(t.b, c)));
          if (a === null || b === null || a > b) throw err('MATH');
          if (b - a > 100000n) throw err('TIME');
          if (!t.f.length) throw err('SYNTAX');
          var acc = t.t === 'sum' ? ZERO : ONE;
          for (var k = a; k <= b; k++) { var y = num1(run(t.f, withX(c, R(k)))); acc = t.t === 'sum' ? add(acc, y) : mul(acc, y); }
          return acc;
        }
        default: throw err('SYNTAX'); // a power, ×10ⁿ or recurring digits with nothing before them
      }
    }
    if (isDig(t) || t === '.') { this.i--; return this.number(); }
    if (t === '(') { v = this.expr(); this.close(); return v; }
    if (FN[t]) {
      var args = [this.expr()];
      while (this.peek() === ';') { this.i++; args.push(this.expr()); }
      this.close();
      if (args.length !== FN[t]) throw err('SYNTAX');
      return callFn(t, args, c);
    }
    if (VARS[t]) return (c.vars && c.vars[t]) || ZERO;
    if (t === 'Ans') return c.ans || ZERO;
    if (t === 'PreAns') return c.preans || ZERO;
    if (t === 'π') { c.pi = true; return F(Math.PI); }
    if (t === 'e') return F(Math.E);
    if (t === 'i') { if (!c.cplx) throw err('SYNTAX'); return Cx(ZERO, ONE); }
    if (t === 'Ran#') return R(BigInt(Math.floor(Math.random() * 1000)), 1000n);
    if (MATS[t]) { var m = c.mat && c.mat[MATS[t]]; if (!m) throw err('DIM'); return Mt(m); }
    if (VCTS[t]) { var vv = c.vct && c.vct[VCTS[t]]; if (!vv) throw err('DIM'); return Vc(vv); }
    if (typeof t === 'string' && t.slice(0, 2) === 'K:') { var k2 = CONST[Number(t.slice(2))]; if (!k2) throw err('SYNTAX'); return decR(k2[3]); }
    if (typeof t === 'string' && t.slice(0, 2) === 'S:') { var sv = c.stat && c.stat[t.slice(2)]; if (!sv) throw err('MATH'); return sv; }
    throw err('SYNTAX');
  };
  function callFn(t, A, c) {
    var a = A[0];
    switch (t) {
      case 'sin(': case 'cos(': case 'tan(': return trig(t.slice(0, 3), num1(a), c);
      case 'asin(': case 'acos(': case 'atan(': return atrig(t.slice(0, 4), num1(a), c);
      case 'sinh(': case 'cosh(': case 'tanh(': case 'asinh(': case 'acosh(': case 'atanh(': return hypV(t.slice(0, -1), num1(a));
      case 'log(': return log10V(num1(a));
      case 'ln(': return lnV(num1(a));
      case 'GCD(': return gcdV(num1(a), num1(A[1]));
      case 'LCM(': return lcmV(num1(a), num1(A[1]));
      case 'Pol(': { var x = num1(a), y = num1(A[1]); return { k: 'pair', a: sqrtV(add(mul(x, x), mul(y, y)), c), b: cArg(Cx(x, y), c), la: 'r', lb: 'θ' }; }
      case 'Rec(': { var r = num1(a), th = num1(A[1]); return { k: 'pair', a: mul(r, trig('cos', th, c)), b: mul(r, trig('sin', th, c)), la: 'x', lb: 'y' }; }
      case 'Int(': return intV(num1(a), false);
      case 'Intg(': return intV(num1(a), true);
      case 'Rnd(': return rndV(num1(a), c.fmt);
      case 'RanInt#(': return ranInt(num1(a), num1(A[1]));
      case 'Arg(': return cArg(a, c);
      case 'Conjg(': return isC(a) ? Cx(a.re, neg(a.im)) : num1(a);
      case 'ReP(': return reOf(isM(a) || isV(a) ? num1(a) : a);
      case 'ImP(': return imOf(isM(a) || isV(a) ? num1(a) : a);
      case 'det(': if (!isM(a)) throw err('DIM'); return matDet(a.a);
      case 'Trn(': if (!isM(a)) throw err('DIM'); return Mt(a.a[0].map(function (x, j) { return a.a.map(function (r) { return r[j]; }); }));
      case 'Identity(': { var n = intOf(num1(a)); if (n === null || n < 1n || n > 4n) throw err('MATH'); return Mt(ident(Number(n))); }
      case 'Ref(': case 'Rref(': if (!isM(a)) throw err('DIM'); return Mt(matEchelon(a.a, t === 'Rref('));
      case 'Angle(': {
        var b = A[1], m = mul(gabs(a, c), gabs(b, c)); if (isZ(m)) throw err('MATH');
        var cs = Math.max(-1, Math.min(1, toF(gdot(a, b)) / toF(m)));
        return F(fromDeg(Math.acos(cs) * 180 / Math.PI, c));
      }
      case 'UnitV(': { if (!isV(a)) throw err('DIM'); return gdiv(a, gabs(a, c)); }
      case 'ŷ(': case 'x̂(': case 'x̂₁(': case 'x̂₂(': {
        var est = c.stat && c.stat.est; if (!est || !est[t]) throw err('MATH');
        return est[t](num1(a));
      }
    }
    throw err('SYNTAX');
  }
  function run(row, ctx) { var p = new Parser(row, ctx), v = p.expr(); if (p.i < row.length) throw err('SYNTAX'); return v; }
  function slot(row, ctx) { if (!row || !row.length) throw err('SYNTAX'); return run(row, ctx); }
  function evaluate(row, env) {
    var ctx = { vars: env.vars, ans: env.ans, preans: env.preans, ang: env.ang || (env.deg === false ? 'R' : 'D'), cplx: !!env.cplx, mat: env.mat, vct: env.vct,
      stat: env.stat, fmt: env.fmt, root: false, pi: false };
    if (!row.length) throw err('SYNTAX');
    var qr = splitTop(row, '÷R');
    if (qr.length > 2) throw err('SYNTAX');
    if (qr.length === 2) { // division with remainder: natural numbers only
      var a = intOf(num1(run(qr[0], ctx))), b = intOf(num1(run(qr[1], ctx)));
      if (a === null || b === null || a < 0n || b <= 0n) throw err('MATH');
      return { v: { k: 'qr', q: R(a / b), r: R(a % b) }, ctx: ctx };
    }
    return { v: run(row, ctx), ctx: ctx };
  }
  function splitTop(row, tok) { var out = [[]]; row.forEach(function (t) { if (t === tok) out.push([]); else out[out.length - 1].push(t); }); return out; }
  function splitRel(row) { // one relation at the top: [left, relation, right], or null
    var k = -1; row.forEach(function (t, i) { if (RELS[t]) k = k === -1 ? i : -2; });
    if (k === -2) throw err('SYNTAX');
    return k < 0 ? null : [row.slice(0, k), row[k], row.slice(k + 1)];
  }
  function varsIn(row, out) {
    out = out || [];
    row.forEach(function (t) {
      if (isNode(t)) { if (t.t === 'int' || t.t === 'der' || t.t === 'sum' || t.t === 'prod') { SLOTS[t.t].forEach(function (s) { if (s !== 'f') varsIn(t[s], out); }); varsIn(t.f, []).forEach(function (v) { if (v !== 'X' && out.indexOf(v) < 0) out.push(v); }); } else SLOTS[t.t].forEach(function (s) { varsIn(t[s], out); }); }
      else if (VARS[t] && out.indexOf(t) < 0) out.push(t);
    });
    return out;
  }

  /* ================================================================== base-n (32-bit integers) */
  var BASES = { DEC: 10, HEX: 16, BIN: 2, OCT: 8 };
  function b32(v) { if (v < -2147483648n || v > 2147483647n) throw err('MATH'); return v; }
  function baseEval(T, base, ans) {
    var i = 0, peek = function () { return T[i]; };
    function lit() {
      var b = BASES[base], t = peek();
      if (typeof t === 'string' && /^P:[dhbo]$/.test(t)) { b = { d: 10, h: 16, b: 2, o: 8 }[t.charAt(2)]; i++; }
      var s = '';
      while (i < T.length && typeof T[i] === 'string' && (isDig(T[i]) || /^H[A-F]$/.test(T[i]))) { s += T[i].length === 2 ? T[i].charAt(1) : T[i]; i++; }
      if (!s) throw err('SYNTAX');
      var v = 0n;
      for (var k = 0; k < s.length; k++) { var dg = parseInt(s.charAt(k), 16); if (dg >= b) throw err('SYNTAX'); v = v * BigInt(b) + BigInt(dg); }
      if (b === 10) return b32(v);
      if (v > 0xFFFFFFFFn) throw err('MATH');
      return BigInt.asIntN(32, v);
    }
    function closeP() { if (peek() === ')') i++; else if (i < T.length) throw err('SYNTAX'); }
    function prim() {
      var t = peek();
      if (t === '(') { i++; var v = orE(); closeP(); return v; }
      if (t === 'Not(' || t === 'Neg(') { i++; var w = orE(); closeP(); return t === 'Not(' ? BigInt.asIntN(32, ~w) : b32(-w); }
      if (t === 'Ans') { i++; return b32(ans); }
      return lit();
    }
    function una() { var t = peek(); if (t === '−') { i++; return b32(-una()); } if (t === '+') { i++; return una(); } return prim(); }
    function mulE() {
      var v = una();
      for (;;) {
        var t = peek();
        if (t === '×') { i++; v = b32(v * una()); }
        else if (t === '÷') { i++; var d = una(); if (d === 0n) throw err('MATH'); v = b32(v / d); }
        else if (t === '(' || t === 'Not(' || t === 'Neg(' || t === 'Ans') v = b32(v * una());
        else return v;
      }
    }
    function addE() { var v = mulE(); for (;;) { var t = peek(); if (t === '+') { i++; v = b32(v + mulE()); } else if (t === '−') { i++; v = b32(v - mulE()); } else return v; } }
    function andE() { var v = addE(); while (peek() === 'and') { i++; v = BigInt.asIntN(32, v & addE()); } return v; }
    function xorE() { var v = andE(); for (;;) { var t = peek(); if (t === 'xor') { i++; v = BigInt.asIntN(32, v ^ andE()); } else if (t === 'xnor') { i++; v = BigInt.asIntN(32, ~(v ^ andE())); } else return v; } }
    function orE() { var v = xorE(); while (peek() === 'or') { i++; v = BigInt.asIntN(32, v | xorE()); } return v; }
    if (!T.length) throw err('SYNTAX');
    var v = orE(); if (i < T.length) throw err('SYNTAX');
    return v;
  }
  function baseStr(v, base) {
    if (base === 'DEC') return v.toString();
    var u = BigInt.asUintN(32, v), s = u.toString(BASES[base]).toUpperCase();
    if (base === 'BIN') s = s.padStart(u > 0xFFFFn ? 32 : 16, '0').replace(/(.{4})(?=.)/g, '$1 ');
    return s;
  }

  /* ================================================================== recognising exact forms */
  // A form is {k:'q',n,d} (fraction), {k:'s',a,b,m} (a + b√m, a and b exact values), {k:'pi',n,d} ((n/d)π), {k:'f',v}.
  var SQF = [], SQR = [];
  (function () { for (var m = 2; m <= 150; m++) { var ok = true; for (var p = 2; p * p <= m; p++) if (m % (p * p) === 0) { ok = false; break; } if (ok) { SQF.push(m); SQR.push(Math.sqrt(m)); } } })();
  function cfrac(x, maxD) { // best fraction with denominator <= maxD from the continued fraction of x
    if (!isFinite(x)) return null;
    var ng = x < 0; if (ng) x = -x;
    if (x > 1e15) return null;
    var h0 = 0, h1 = 1, k0 = 1, k1 = 0, y = x;
    for (var i = 0; i < 40; i++) {
      var a = Math.floor(y), h2 = a * h1 + h0, k2 = a * k1 + k0;
      if (k2 > maxD) break;
      h0 = h1; h1 = h2; k0 = k1; k1 = k2;
      var fr = y - a; if (fr < 1e-16 || h1 / k1 === x) break;
      y = 1 / fr;
    }
    if (k1 === 0) return null;
    return { n: ng ? -h1 : h1, d: k1 };
  }
  function sqExtract(N) { var k = 1, m = N; for (var p = 2; p * p <= m; p++) { var q = p * p; while (m % q === 0) { m /= q; k *= p; } } return { k: k, m: m }; }
  function sqExtractB(N) {
    var k = 1n, m = N;
    for (var p = 2n; p <= 3000n && p * p <= m; p++) { var q = p * p; while (m % q === 0n) { m /= q; k *= p; } }
    var r = iroot(m, 2); if (r * r === m) { k *= r; m = 1n; }
    return { k: k, m: m };
  }
  function recog(v, ctx) {
    if (v === 0) return { k: 'q', n: 0n, d: 1n };
    var av = Math.abs(v), c = cfrac(v, 10000);
    if (c && c.n !== 0 && Math.abs(v - c.n / c.d) <= 1e-12 * av && Math.abs(c.n) < 1e12) return { k: 'q', n: BigInt(c.n), d: BigInt(c.d) };
    if (ctx.root) { // k√m / d
      var s = v * v; c = cfrac(s, 100000);
      if (c && c.n > 0 && Math.abs(s - c.n / c.d) <= 4e-12 * s && c.n * c.d < 1e12) {
        var x = sqExtract(c.n * c.d);
        if (x.m > 1 && x.m <= 1e6) {
          var g = Number(bgcd(BigInt(x.k), BigInt(c.d)));
          return { k: 's', a: ZERO, b: R(BigInt((v < 0 ? -1 : 1) * x.k / g), BigInt(c.d / g)), m: x.m };
        }
      }
    }
    if (ctx.pi) {
      var t = v / Math.PI; c = cfrac(t, 1000);
      if (c && c.n !== 0 && Math.abs(t - c.n / c.d) <= 1e-12 * Math.abs(t) && Math.abs(c.n) < 1e6) return { k: 'pi', n: BigInt(c.n), d: BigInt(c.d) };
    }
    if (ctx.root) { // (a + b√m) / d
      for (var d = 1; d <= 50; d++) {
        var vd = v * d; if (Math.abs(vd) > 1e5) break;
        var tol = 1e-10 * Math.max(1, Math.abs(vd));
        for (var b = 1; b <= 100; b++) for (var i = 0; i < SQF.length; i++) {
          var w = b * SQR[i], a1 = vd - w, a2 = vd + w, r1 = Math.round(a1), r2 = Math.round(a2);
          if (Math.abs(a1 - r1) < tol && r1 !== 0) return { k: 's', a: R(BigInt(r1), BigInt(d)), b: R(BigInt(b), BigInt(d)), m: SQF[i] };
          if (Math.abs(a2 - r2) < tol && r2 !== 0) return { k: 's', a: R(BigInt(r2), BigInt(d)), b: R(BigInt(-b), BigInt(d)), m: SQF[i] };
        }
      }
    }
    return { k: 'f', v: v };
  }
  function formVal(f) {
    if (f.k === 'q' || f.k === 'pi') return big2f(f.n, f.d) * (f.k === 'pi' ? Math.PI : 1);
    if (f.k === 's') return toF(f.a) + toF(f.b) * Math.sqrt(f.m);
    return f.v;
  }
  function numOf(val, ctx) { return { f: val.e ? { k: 'q', n: val.n, d: val.d } : recog(val.v, ctx || {}), v: toF(val) }; }
  function numForm(f) { return { f: f, v: formVal(f) }; }
  function negForm(f) {
    if (f.k === 'q' || f.k === 'pi') return { k: f.k, n: -f.n, d: f.d };
    if (f.k === 's') return { k: 's', a: neg(f.a), b: neg(f.b), m: f.m };
    return { k: 'f', v: -f.v };
  }
  function numNeg(x) { return { f: negForm(x.f), v: -x.v }; }

  /* ================================================================== equations, inequalities, statistics */
  function cmul(a, b) { return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re }; }
  function cdiv(a, b) { var d = b.re * b.re + b.im * b.im; return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d }; }
  function peval(cs, z) { var r = { re: cs[0], im: 0 }; for (var i = 1; i < cs.length; i++) { r = cmul(r, z); r.re += cs[i]; } return r; }
  function rootsNum(cs) { // all complex roots of a polynomial with number coefficients (highest first), Durand–Kerner
    var n = cs.length - 1, a = cs.map(function (c) { return c / cs[0]; });
    if (n === 1) return [{ re: -a[1], im: 0 }];
    var B = 1; for (var i = 1; i <= n; i++) B = Math.max(B, 1 + Math.abs(a[i]));
    var z = []; for (i = 0; i < n; i++) z.push({ re: B * Math.cos(2 * Math.PI * i / n + 0.4), im: B * Math.sin(2 * Math.PI * i / n + 0.4) });
    for (var it = 0; it < 2000; it++) {
      var mv = 0;
      for (i = 0; i < n; i++) {
        var den = { re: 1, im: 0 };
        for (var j = 0; j < n; j++) if (j !== i) den = cmul(den, { re: z[i].re - z[j].re, im: z[i].im - z[j].im });
        var dz = cdiv(peval(a, z[i]), den);
        if (!isFinite(dz.re) || !isFinite(dz.im)) dz = { re: 1e-6, im: 1e-6 };
        z[i] = { re: z[i].re - dz.re, im: z[i].im - dz.im };
        mv = Math.max(mv, Math.abs(dz.re) + Math.abs(dz.im));
      }
      if (mv < 1e-15 * B) break;
    }
    var der = a.slice(0, n).map(function (c, k) { return c * (n - k); });
    return z.map(function (r) { // polish with Newton
      for (var k = 0; k < 6; k++) { var d = peval(der, r); if (d.re === 0 && d.im === 0) break; var s = cdiv(peval(a, r), d); if (!isFinite(s.re)) break; r = { re: r.re - s.re, im: r.im - s.im }; }
      return r;
    });
  }
  function polyQ(cs, x) { var r = ZERO; for (var i = 0; i < cs.length; i++) r = add(mul(r, x), cs[i]); return r; }
  function deflate(cs, x) { var out = [cs[0]]; for (var i = 1; i < cs.length - 1; i++) out.push(add(cs[i], mul(out[i - 1], x))); return out; }
  function quadExact(a, b, c) { // roots of ax² + bx + c with exact a, b, c; the larger real root first
    var D = sub(mul(b, b), mul(R(4n), mul(a, c))), h = div(neg(b), mul(TWO, a));
    if (isZ(D)) return [numOf(h)];
    var ng = sgn(D) < 0, Da = absV(D), x = sqExtractB(Da.n * Da.d);
    var co = div(R(x.k, Da.d), mul(TWO, absV(a))); // √|D| / 2|a| = co·√m
    if (x.m === 1n) {
      if (!ng) return [numOf(add(h, co)), numOf(sub(h, co))];
      return [{ c: 1, re: numOf(h), im: numOf(co) }, { c: 1, re: numOf(h), im: numOf(neg(co)) }];
    }
    if (x.m > 1000000000000n) { // too long to be worth showing as a root
      var hv = toF(h), cv = toF(co) * Math.sqrt(Number(x.m)), mk = function (v) { return { f: { k: 'f', v: v }, v: v }; };
      return ng ? [{ c: 1, re: mk(hv), im: mk(cv) }, { c: 1, re: mk(hv), im: mk(-cv) }] : [mk(hv + cv), mk(hv - cv)];
    }
    var m = Number(x.m);
    if (!ng) return [numForm({ k: 's', a: h, b: co, m: m }), numForm({ k: 's', a: h, b: neg(co), m: m })];
    return [{ c: 1, re: numOf(h), im: numForm({ k: 's', a: ZERO, b: co, m: m }) }, { c: 1, re: numOf(h), im: numForm({ k: 's', a: ZERO, b: neg(co), m: m }) }];
  }
  function solvePoly(cs) { // cs: values, highest degree first. Returns {roots:[num | {c,re,im}]} or {all:true} / {none:true}
    cs = cs.slice();
    while (cs.length && isZ(cs[0])) cs.shift();
    if (cs.length <= 1) return cs.length ? { none: true } : { all: true };
    var exact = cs.every(function (c) { return c.e; }), roots = [], cur = cs;
    if (exact) {
      while (cur.length > 3) { // take out the rational roots one by one, checked exactly
        var found = null;
        if (isZ(cur[cur.length - 1])) found = ZERO;
        else rootsNum(cur.map(toF)).some(function (z) {
          if (Math.abs(z.im) > 1e-5 * (1 + Math.abs(z.re))) return false;
          var c = cfrac(z.re, 10000);
          if (!c || Math.abs(z.re - c.n / c.d) > 1e-6 * Math.max(1, Math.abs(z.re))) return false;
          var q = R(BigInt(c.n), BigInt(c.d));
          if (isZ(polyQ(cur, q))) { found = q; return true; }
          return false;
        });
        if (!found) break;
        roots.push(numOf(found)); cur = deflate(cur, found);
      }
      if (cur.length === 3) roots = roots.concat(quadExact(cur[0], cur[1], cur[2]));
      else if (cur.length === 2) roots.push(numOf(div(neg(cur[1]), cur[0])));
    }
    if (!exact || cur.length > 3) {
      var fc = cur.map(toF), ctx = { root: true, pi: false };
      rootsNum(fc).forEach(function (z) {
        var sc = 1 + Math.abs(z.re) + Math.abs(z.im);
        if (Math.abs(z.im) <= 1e-9 * sc) roots.push({ f: recog(z.re, ctx), v: z.re });
        else roots.push({ c: 1, re: { f: recog(z.re, ctx), v: z.re }, im: { f: recog(z.im, ctx), v: z.im } });
      });
    }
    var out = [];
    roots.forEach(function (r) { // one line per distinct root
      if (!out.some(function (o) { return !!o.c === !!r.c && (r.c ? Math.abs(o.re.v - r.re.v) + Math.abs(o.im.v - r.im.v) : Math.abs(o.v - r.v)) <= 1e-9 * (1 + Math.abs(r.c ? r.re.v : r.v)); })) out.push(r);
    });
    out.sort(function (p, q) {
      if (!p.c && !q.c) return q.v - p.v;
      if (!p.c) return -1; if (!q.c) return 1;
      return q.im.v - p.im.v;
    });
    return { roots: out };
  }
  function solveSys(M, n) { // M: n rows of n+1 values (a1 x + b1 y + … = c1). Returns {x:[values]} | {none} | {all}
    var A = M.map(function (r) { return r.slice(); }), row = 0, piv = [];
    for (var col = 0; col < n && row < n; col++) {
      var best = -1, bv = 0;
      for (var r = row; r < n; r++) if (!isZ(A[r][col]) && Math.abs(toF(A[r][col])) > bv) { bv = Math.abs(toF(A[r][col])); best = r; }
      if (best < 0) continue;
      var tmp = A[row]; A[row] = A[best]; A[best] = tmp;
      var p = A[row][col];
      for (var j = col; j <= n; j++) A[row][j] = div(A[row][j], p);
      for (r = 0; r < n; r++) if (r !== row && !isZ(A[r][col])) {
        var f = A[r][col];
        for (j = col; j <= n; j++) A[r][j] = sub(A[r][j], mul(f, A[row][j]));
      }
      piv.push(col); row++;
    }
    for (r = row; r < n; r++) if (!isZ(A[r][n]) && Math.abs(toF(A[r][n])) > 1e-12) return { none: true };
    if (row < n) return { all: true };
    var x = []; for (r = 0; r < n; r++) x[piv[r]] = A[r][n];
    return { x: x };
  }
  function solveIneq(cs, rel) { // pieces of the solution set of P(x) rel 0, rel in > < ≥ ≤
    var lead = cs.slice(); while (lead.length && isZ(lead[0])) lead.shift();
    var fc = lead.map(toF), P = function (x) { var r = 0; fc.forEach(function (c) { r = r * x + c; }); return r; };
    var ok = function (s) { return rel === '>' ? s > 0 : rel === '<' ? s < 0 : rel === '≥' ? s >= 0 : s <= 0; };
    if (lead.length <= 1) return ok(lead.length ? sgn(lead[0]) : 0) ? { all: true } : { none: true };
    var sol = solvePoly(lead), rs = (sol.roots || []).filter(function (r) { return !r.c; }).sort(function (p, q) { return p.v - q.v; });
    var tok = [], sg = function (x) { var y = P(x); return Math.abs(y) < 1e-12 * (1 + Math.abs(x)) ? 0 : (y > 0 ? 1 : -1); };
    if (!rs.length) tok.push({ ok: ok(sg(0) || (fc[0] > 0 ? 1 : -1)) });
    else {
      tok.push({ ok: ok(sg(rs[0].v - 1 - Math.abs(rs[0].v))) });
      rs.forEach(function (r, i) {
        tok.push({ pt: r, ok: ok(0) });
        var nx = i + 1 < rs.length ? (r.v + rs[i + 1].v) / 2 : r.v + 1 + Math.abs(r.v);
        tok.push({ ok: ok(sg(nx)) });
      });
    }
    var pieces = [], i = 0;
    while (i < tok.length) {
      if (!tok[i].ok) { i++; continue; }
      var j = i; while (j + 1 < tok.length && tok[j + 1].ok) j++;
      var lo = i === 0 ? null : tok[i].pt ? { r: tok[i].pt, inc: true } : { r: tok[i - 1].pt, inc: false };
      var hi = j === tok.length - 1 ? null : tok[j].pt ? { r: tok[j].pt, inc: true } : { r: tok[j + 1].pt, inc: false };
      pieces.push({ lo: lo, hi: hi, pt: i === j && !!tok[i].pt });
      i = j + 1;
    }
    if (!pieces.length) return { none: true };
    if (pieces.length === 1 && !pieces[0].lo && !pieces[0].hi) return { all: true };
    return { pieces: pieces };
  }
  function statCalc(data) { // data: [[x, freq]]; freq >= 0
    if (data.some(function (p) { return sgn(p[1]) < 0; })) throw err('MATH');
    var rows = data.filter(function (p) { return !isZ(p[1]); });
    var n = rows.reduce(function (s, p) { return add(s, p[1]); }, ZERO);
    if (isZ(n)) throw err('MATH');
    var sx = ZERO, sx2 = ZERO;
    rows.forEach(function (p) { sx = add(sx, mul(p[1], p[0])); sx2 = add(sx2, mul(p[1], mul(p[0], p[0]))); });
    var mean = div(sx, n), ss = ZERO;
    rows.forEach(function (p) { var d = sub(p[0], mean); ss = add(ss, mul(p[1], mul(d, d))); });
    var ctx = { root: true, pi: false }, v = div(ss, n), o = { n: n, mean: mean, sx: sx, sx2: sx2, v: v, sd: sqrtV(v, ctx), ctx: ctx };
    if (sgn(sub(n, ONE)) > 0) { o.s2 = div(ss, sub(n, ONE)); o.s = sqrtV(o.s2, ctx); }
    var sorted = rows.slice().sort(function (a, b) { return toF(a[0]) - toF(b[0]); });
    o.min = sorted[0][0]; o.max = sorted[sorted.length - 1][0]; o.range = sub(o.max, o.min);
    var N = intOf(n), intF = rows.every(function (p) { return intOf(p[1]) !== null; });
    if (intF && N !== null && N <= 10000000n) {
      var at = function (k) { for (var i = 0, c = 0; i < sorted.length; i++) { c += Number(intOf(sorted[i][1])); if (k < c) return sorted[i][0]; } return sorted[sorted.length - 1][0]; };
      var med = function (lo, len) { return len % 2 ? at(lo + (len - 1) / 2) : div(add(at(lo + len / 2 - 1), at(lo + len / 2)), TWO); };
      var Nn = Number(N), h = Math.floor(Nn / 2);
      o.me = med(0, Nn); o.q1 = h ? med(0, h) : o.me; o.q3 = h ? med(Nn - h, h) : o.me; o.iqr = sub(o.q3, o.q1);
    }
    var groups = [];
    sorted.forEach(function (p) { var g = groups.find(function (q) { return same(q[0], p[0]); }); if (g) g[1] = add(g[1], p[1]); else groups.push([p[0], p[1]]); });
    var top = groups.reduce(function (m, g) { return Math.max(m, toF(g[1])); }, 0);
    o.mode = groups.filter(function (g) { return toF(g[1]) === top; }).map(function (g) { return g[0]; });
    return o;
  }
  function solveNum(f, x0) { // a root of f near x0 (Newton, then a widening search for a change of sign), or null
    var g = function (x) { try { var y = f(x); return isFinite(y) ? y : NaN; } catch (e) { return NaN; } };
    var good = function (x) { var y = g(x); if (!isFinite(y)) return false; if (Math.abs(y) < 1e-10) return true; var h = 1e-9 * Math.max(1, Math.abs(x)); return g(x - h) * g(x + h) <= 0; };
    var x = x0, fx = g(x);
    for (var it = 0; it < 120 && isFinite(fx); it++) {
      if (fx === 0) return x;
      var h = 1e-6 * Math.max(1, Math.abs(x)), d = (g(x + h) - g(x - h)) / (2 * h);
      if (!isFinite(d) || d === 0) break;
      var step = fx / d, lam = 1, nx = x - step, nf = g(nx);
      while ((!isFinite(nf) || Math.abs(nf) > Math.abs(fx)) && lam > 1e-6) { lam /= 2; nx = x - lam * step; nf = g(nx); }
      if (!isFinite(nf)) break;
      var done = Math.abs(nx - x) <= 1e-15 * Math.max(1, Math.abs(x));
      x = nx; fx = nf;
      if (done) break;
    }
    if (isFinite(fx) && good(x)) return x;
    var bisect = function (a, b, fa) { for (var k = 0; k < 200; k++) { var m = (a + b) / 2, fm = g(m); if (!isFinite(fm)) return null; if (fm === 0) return m; if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; if (Math.abs(b - a) <= 1e-15 * Math.max(1, Math.abs(m))) break; } return (a + b) / 2; };
    var prevL = x0, prevR = x0, fL = g(x0), fR = fL;
    for (var k = 0; k < 160; k++) {
      var dist = 0.01 * Math.pow(1.25, k), L = x0 - dist, Rr = x0 + dist, gl = g(L), gr = g(Rr);
      if (isFinite(gr) && isFinite(fR) && gr * fR <= 0) { var r1 = bisect(prevR, Rr, fR); if (r1 !== null && good(r1)) return r1; }
      if (isFinite(gl) && isFinite(fL) && gl * fL <= 0) { var r2 = bisect(prevL, L, fL); if (r2 !== null && good(r2)) return r2; }
      if (isFinite(gr)) { prevR = Rr; fR = gr; } if (isFinite(gl)) { prevL = L; fL = gl; }
      if (dist > 1e12) break;
    }
    return null;
  }

  /* ================================================================== statistics with two variables, distributions */
  var STYPES = ['1', 'lin', 'quad', 'ln', 'exp', 'ab', 'pow', 'inv'];
  function lnF(v) { var x = toF(v); if (x <= 0) throw err('MATH'); return F(Math.log(x)); }
  function statCalc2(rows, type) { // rows: [x, y, freq]; type: one of STYPES except '1'
    if (rows.some(function (p) { return sgn(p[2]) < 0; })) throw err('MATH');
    rows = rows.filter(function (p) { return !isZ(p[2]); });
    var o = { ctx: { root: true, pi: false } }, c = o.ctx;
    var S0 = function (f) { return rows.reduce(function (s, p) { return add(s, mul(p[2], f(p[0], p[1]))); }, ZERO); };
    o.n = rows.reduce(function (s, p) { return add(s, p[2]); }, ZERO);
    if (isZ(o.n)) throw err('MATH');
    o.sx = S0(function (x) { return x; }); o.sx2 = S0(function (x) { return mul(x, x); });
    o.sy = S0(function (x, y) { return y; }); o.sy2 = S0(function (x, y) { return mul(y, y); }); o.sxy = S0(function (x, y) { return mul(x, y); });
    o.sx3 = S0(function (x) { return mul(x, mul(x, x)); }); o.sx2y = S0(function (x, y) { return mul(mul(x, x), y); }); o.sx4 = S0(function (x) { return mul(mul(x, x), mul(x, x)); });
    o.mean = div(o.sx, o.n); o.meany = div(o.sy, o.n);
    var vx = sub(div(o.sx2, o.n), mul(o.mean, o.mean)), vy = sub(div(o.sy2, o.n), mul(o.meany, o.meany));
    if (sgn(vx) < 0) vx = ZERO; if (sgn(vy) < 0) vy = ZERO;
    o.sd = sqrtV(vx, c); o.sdy = sqrtV(vy, c);
    if (sgn(sub(o.n, ONE)) > 0) { o.s = sqrtV(div(mul(vx, o.n), sub(o.n, ONE)), c); o.sy_ = sqrtV(div(mul(vy, o.n), sub(o.n, ONE)), c); }
    var xs = rows.map(function (p) { return toF(p[0]); }), ys = rows.map(function (p) { return toF(p[1]); });
    o.min = rows[xs.indexOf(Math.min.apply(null, xs))][0]; o.max = rows[xs.indexOf(Math.max.apply(null, xs))][0];
    o.miny = rows[ys.indexOf(Math.min.apply(null, ys))][1]; o.maxy = rows[ys.indexOf(Math.max.apply(null, ys))][1];
    var lin = function (X, Y) { // least squares Y = A + B·X with frequencies
      var n = o.n, sx = ZERO, sy = ZERO, sxx = ZERO, syy = ZERO, sxy = ZERO;
      rows.forEach(function (p, i) { var x = X[i], y = Y[i], f = p[2]; sx = add(sx, mul(f, x)); sy = add(sy, mul(f, y)); sxx = add(sxx, mul(f, mul(x, x))); syy = add(syy, mul(f, mul(y, y))); sxy = add(sxy, mul(f, mul(x, y))); });
      var Sxx = sub(sxx, div(mul(sx, sx), n)), Syy = sub(syy, div(mul(sy, sy), n)), Sxy = sub(sxy, div(mul(sx, sy), n));
      if (isZ(Sxx)) throw err('MATH');
      var B = div(Sxy, Sxx), A = div(sub(sy, mul(B, sx)), n), den = mul(Sxx, Syy);
      return { A: A, B: B, r: sgn(den) > 0 ? div(Sxy, sqrtV(den, c)) : null };
    };
    var X = rows.map(function (p) { return p[0]; }), Y = rows.map(function (p) { return p[1]; }), L, est = {};
    switch (type) {
      case 'lin': L = lin(X, Y); o.a = L.A; o.b = L.B; o.r = L.r;
        est['ŷ('] = function (x) { return add(o.a, mul(o.b, x)); }; est['x̂('] = function (y) { return div(sub(y, o.a), o.b); }; break;
      case 'quad': {
        var M = [[o.n, o.sx, o.sx2, o.sy], [o.sx, o.sx2, o.sx3, o.sxy], [o.sx2, o.sx3, o.sx4, o.sx2y]], q = solveSys(M, 3);
        if (!q.x) throw err('MATH');
        o.a = q.x[0]; o.b = q.x[1]; o.c = q.x[2];
        est['ŷ('] = function (x) { return add(o.a, add(mul(o.b, x), mul(o.c, mul(x, x)))); };
        var root = function (y, sg) { if (isZ(o.c)) throw err('MATH'); var D = sub(mul(o.b, o.b), mul(R(4n), mul(o.c, sub(o.a, y)))); if (sgn(D) < 0) throw err('MATH'); var sd = sqrtV(D, c); return div(add(neg(o.b), sg > 0 ? sd : neg(sd)), mul(TWO, o.c)); };
        est['x̂₁('] = function (y) { return root(y, 1); }; est['x̂₂('] = function (y) { return root(y, -1); };
        break;
      }
      case 'ln': L = lin(X.map(lnF), Y); o.a = L.A; o.b = L.B; o.r = L.r;
        est['ŷ('] = function (x) { return add(o.a, mul(o.b, lnF(x))); }; est['x̂('] = function (y) { return F(Math.exp(toF(div(sub(y, o.a), o.b)))); }; break;
      case 'exp': L = lin(X, Y.map(lnF)); o.a = F(Math.exp(toF(L.A))); o.b = L.B; o.r = L.r;
        est['ŷ('] = function (x) { return mul(o.a, F(Math.exp(toF(mul(o.b, x))))); }; est['x̂('] = function (y) { return div(sub(lnF(y), lnF(o.a)), o.b); }; break;
      case 'ab': L = lin(X, Y.map(lnF)); o.a = F(Math.exp(toF(L.A))); o.b = F(Math.exp(toF(L.B))); o.r = L.r;
        est['ŷ('] = function (x) { return mul(o.a, pow(o.b, x, c)); }; est['x̂('] = function (y) { return div(sub(lnF(y), lnF(o.a)), lnF(o.b)); }; break;
      case 'pow': L = lin(X.map(lnF), Y.map(lnF)); o.a = F(Math.exp(toF(L.A))); o.b = L.B; o.r = L.r;
        est['ŷ('] = function (x) { return mul(o.a, pow(x, o.b, c)); }; est['x̂('] = function (y) { return F(Math.exp(toF(div(sub(lnF(y), lnF(o.a)), o.b)))); }; break;
      case 'inv': L = lin(X.map(function (x) { return div(ONE, x); }), Y); o.a = L.A; o.b = L.B; o.r = L.r;
        est['ŷ('] = function (x) { return add(o.a, div(o.b, x)); }; est['x̂('] = function (y) { return div(o.b, sub(y, o.a)); }; break;
      default: throw err('MATH');
    }
    o.est = est;
    return o;
  }
  function erfc(x) { // complementary error function, about 15 digits
    var z = Math.abs(x), r;
    if (z < 2) { // the series of erf
      var sum = 0, t = z;
      for (var n = 0; n < 200; n++) { var term = t / (2 * n + 1); sum += term; t *= -z * z / (n + 1); if (Math.abs(term) < 1e-17 * Math.abs(sum)) break; }
      r = 1 - 2 / Math.sqrt(Math.PI) * sum;
    } else { // erfc z = e^(−z²)/√π · 1/(z + (1/2)/(z + 1/(z + (3/2)/(z + …)))), modified Lentz
      var tiny = 1e-300, f = z, C = f, D = 0;
      for (var k = 1; k < 2000; k++) {
        var ak = k / 2;
        D = z + ak * D; if (D === 0) D = tiny; C = z + ak / C; if (C === 0) C = tiny;
        D = 1 / D; var del = C * D; f *= del;
        if (Math.abs(del - 1) < 1e-16) break;
      }
      r = Math.exp(-z * z) / Math.sqrt(Math.PI) / f;
    }
    return x < 0 ? 2 - r : r;
  }
  function phi(z) { return 0.5 * erfc(-z / Math.SQRT2); }
  function phiInv(p) { // Acklam's start, then Newton steps
    if (!(p > 0 && p < 1)) throw err('MATH');
    var a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.383577518672690e2, -3.066479806614716e1, 2.506628277459239],
      b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1],
      c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783],
      d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416], q, r, x;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else if (p > 1 - 0.02425) { q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else { q = p - 0.5; r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
    for (var k = 0; k < 4; k++) { var e = phi(x) - p, u = e * Math.sqrt(2 * Math.PI) * Math.exp(x * x / 2); x = x - u / (1 + x * u / 2); }
    return x;
  }
  function lgam(x) { // log Γ(x), Lanczos (g = 7)
    var g = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgam(1 - x);
    x -= 1; var a = g[0], t = x + 7.5;
    for (var i = 1; i < 9; i++) a += g[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }
  var DTYPES = ['npd', 'ncd', 'inv', 'bpd', 'bcd', 'ppd', 'pcd'];
  function dist(type, P) { // P: numbers by parameter name
    var x = P.x, n, p, k;
    var intN = function (v) { if (!Number.isInteger(v) || v < 0) throw err('MATH'); return v; };
    var bin = function (k) { return k < 0 || k > n ? 0 : Math.exp(lgam(n + 1) - lgam(k + 1) - lgam(n - k + 1) + (k ? k * Math.log(p) : 0) + (n - k ? (n - k) * Math.log(1 - p) : 0)); };
    var poi = function (k) { return Math.exp(-P.lam + (k ? k * Math.log(P.lam) : 0) - lgam(k + 1)); };
    switch (type) {
      case 'npd': if (!(P.s > 0)) throw err('MATH'); return Math.exp(-Math.pow(x - P.mu, 2) / (2 * P.s * P.s)) / (P.s * Math.sqrt(2 * Math.PI));
      case 'ncd': if (!(P.s > 0) || P.lo > P.hi) throw err('MATH'); return phi((P.hi - P.mu) / P.s) - phi((P.lo - P.mu) / P.s);
      case 'inv': if (!(P.s > 0)) throw err('MATH'); return P.mu + P.s * phiInv(P.area);
      case 'bpd': case 'bcd':
        n = intN(P.n); p = P.p; if (!(p >= 0 && p <= 1)) throw err('MATH'); k = intN(x);
        if (p === 0 || p === 1) { var at = p === 0 ? 0 : n; return type === 'bpd' ? (k === at ? 1 : 0) : (k >= at ? 1 : 0); }
        if (type === 'bpd') return bin(k);
        var s = 0; for (var j = 0; j <= Math.min(k, n); j++) s += bin(j); return Math.min(1, s);
      case 'ppd': case 'pcd':
        if (!(P.lam > 0)) throw err('MATH'); k = intN(x);
        if (type === 'ppd') return poi(k);
        var t = 0; for (var i = 0; i <= k; i++) t += poi(i); return Math.min(1, t);
    }
    throw err('MATH');
  }
  function factorize(n) { // prime factors of a natural number up to 10 digits: [[p, e], …]
    var out = [], m = n;
    for (var p = 2n; p * p <= m; p += (p === 2n ? 1n : 2n)) { var e = 0; while (m % p === 0n) { m /= p; e++; } if (e) out.push([p, e]); }
    if (m > 1n) out.push([m, 1]);
    return out;
  }

  /* ================================================================== showing numbers */
  // o: { fix: −1 or 0–9, sci: 0 or 1–10, norm: 1 or 2, sep: thousands separator, eng: engineering symbols, mixed: a b/c, line: Line output }
  function fmtOf(o) { if (typeof o === 'number') return { fix: o, sci: 0, norm: 2 }; return o || { fix: -1, sci: 0, norm: 2 }; }
  function digitsOf(b) { return b.toString().split(''); }
  function formItems(f, o) { // natural-display items of an exact form, or null when too long
    o = fmtOf(o);
    if (f.k === 'q') {
      if (bdig(f.n) + bdig(f.d) > 10) return null;
      var it = f.n < 0n ? ['−'] : [], n = babs(f.n);
      if (f.d === 1n) return it.concat(digitsOf(n));
      if (o.mixed && n > f.d) return it.concat([{ t: 'mix', w: digitsOf(n / f.d), a: digitsOf(n % f.d), b: digitsOf(f.d) }]);
      return it.concat([{ t: 'frac', a: digitsOf(n), b: digitsOf(f.d) }]);
    }
    if (o.line) return null; // Line output shows fractions only
    if (f.k === 'pi') {
      var n2 = babs(f.n); if (bdig(n2) + bdig(f.d) > 10) return null;
      var top = (n2 === 1n ? [] : digitsOf(n2)).concat(['π']);
      return (f.n < 0n ? ['−'] : []).concat(f.d === 1n ? top : [{ t: 'frac', a: top, b: digitsOf(f.d) }]);
    }
    if (f.k === 's') {
      if (!f.a.e || !f.b.e) return null;
      var D = blcm(f.a.d, f.b.d), A = f.a.n * (D / f.a.d), B = f.b.n * (D / f.b.d), m = BigInt(f.m);
      if (bdig(A) + bdig(B) + bdig(D) + bdig(m) > 14) return null;
      var rad = (babs(B) === 1n ? [] : digitsOf(babs(B))).concat([{ t: 'sqrt', a: digitsOf(m) }]);
      if (A === 0n) return (B < 0n ? ['−'] : []).concat(D === 1n ? rad : [{ t: 'frac', a: rad, b: digitsOf(D) }]);
      var num = (A < 0n ? ['−'] : []).concat(digitsOf(babs(A)), [B < 0n ? '−' : '+'], rad);
      return D === 1n ? num : [{ t: 'frac', a: num, b: digitsOf(D) }];
    }
    return null;
  }
  function trimZ(s) { return s.indexOf('.') < 0 || /e/i.test(s) ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function decParts(v, o) { // Norm: 10 significant digits, ×10ⁿ outside 10⁻⁹ (Norm 2) or 0.01 (Norm 1) … 10¹⁰; Fix; Sci
    o = fmtOf(o);
    if (v === 0) return { m: o.fix >= 0 ? (0).toFixed(o.fix) : o.sci > 0 ? (0).toFixed(o.sci - 1) : '0', e: o.sci > 0 ? 0 : null };
    var av = Math.abs(v);
    if (o.sci > 0) { var p0 = v.toExponential(o.sci - 1).split('e'); return { m: p0[0], e: parseInt(p0[1], 10) }; }
    if (av >= 1e10 || (o.fix < 0 && av < (o.norm === 1 ? 0.01 : 1e-9))) {
      var p = v.toExponential(9).split('e');
      return { m: o.fix >= 0 ? Number(p[0]).toFixed(o.fix) : trimZ(p[0]), e: parseInt(p[1], 10) };
    }
    if (o.fix >= 0) return { m: v.toFixed(o.fix), e: null };
    var r = Number(v.toPrecision(10)), dec = Math.min(20, Math.max(0, 9 - Math.floor(Math.log10(Math.abs(r)))));
    return { m: trimZ(r.toFixed(dec)), e: null };
  }
  function engParts(v, shift) { // engineering notation: the exponent a multiple of 3, moved by ENG (−) and SHIFT ENG (+)
    if (v === 0) return { m: '0', e: 0 };
    var e0 = Math.floor(Math.log10(Math.abs(Number(v.toPrecision(10))))), e = 3 * Math.floor(e0 / 3) - 3 * shift, m = v / Math.pow(10, e);
    var dec = Math.min(20, Math.max(0, 9 - Math.floor(Math.log10(Math.abs(m)))));
    return { m: trimZ(Number(m.toPrecision(10)).toFixed(dec)), e: e };
  }
  function decItems(v, o, eng) {
    o = fmtOf(o);
    var useEng = eng !== undefined && eng !== null, p = useEng ? engParts(v, eng) : decParts(v, o), m = p.m;
    if (o.sep) m = m.replace(/^(-?)(\d+)/, function (all, s, dg) { return s + dg.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); });
    var it = m.replace('-', '−').split('');
    if (p.e !== null) {
      var sym = useEng && o.eng ? Object.keys(ENGS).filter(function (k) { return ENGS[k] === p.e; })[0] : null;
      it = sym ? it.concat(['G:' + sym]) : useEng && p.e === 0 && o.eng ? it : it.concat(['×', '1', '0', { t: 'pow', a: String(p.e).replace('-', '−').split('') }]);
    }
    return it;
  }
  function recurItems(n, d) { // 1/7 → 0.(142857); null if the decimal ends or the period is too long
    if (d === 1n) return null;
    var d2 = d; while (d2 % 2n === 0n) d2 /= 2n; while (d2 % 5n === 0n) d2 /= 5n;
    if (d2 === 1n) return null;
    var a = babs(n), ip = a / d, r = a % d, seen = new Map(), digs = [];
    while (!seen.has(r)) { if (digs.length > 24) return null; seen.set(r, digs.length); r *= 10n; digs.push((r / d).toString()); r %= d; }
    var at = seen.get(r), pre = digs.slice(0, at), per = digs.slice(at);
    if (ip.toString().length + pre.length + per.length > 15) return null;
    return (n < 0n ? ['−'] : []).concat(digitsOf(ip), ['.'], pre, [{ t: 'rep', a: per }]);
  }
  function dmsItems(v) { // degrees, minutes, seconds
    var ng = v < 0, a = Math.abs(v), dg = Math.floor(a + 1e-12), mr = (a - dg) * 60, m = Math.floor(mr + 1e-9), s = (mr - m) * 60;
    s = Number(s.toFixed(Math.max(0, 7 - String(dg).length)));
    if (s >= 60) { s -= 60; m++; } if (m >= 60) { m -= 60; dg++; }
    if (s < 1e-9) s = 0;
    return (ng ? ['−'] : []).concat(String(dg).split(''), ['°'], String(m).split(''), ['′'], trimZ(String(s)).split(''), ['″']);
  }
  function cnum(z, ctx, polarOut) { // display numbers of a plain or complex value
    if (isS(z)) return polarOut ? { pol: 1, r: numOf(absV(z), ctx), th: numOf(sgn(z) < 0 ? F(fromDeg(180, { ang: ctx.ang })) : ZERO, { pi: ctx.ang === 'R' }) } : numOf(z, ctx);
    if (polarOut) { var c2 = { root: true, pi: ctx.ang === 'R', ang: ctx.ang }; return { pol: 1, r: numOf(cAbs(z, c2), c2), th: numOf(cArg(z, c2), c2) }; }
    return { c: 1, re: numOf(z.re, ctx), im: numOf(z.im, ctx) };
  }
  function numItems(x, exact, o) {
    o = fmtOf(o);
    if (x.pol) return numItems(x.r, exact, o).concat(['∠'], numItems(x.th, exact, o));
    if (x.c) {
      var out = [], reZero = x.re.v === 0, ng = x.im.v < 0, ai = ng ? numNeg(x.im) : x.im;
      if (!reZero) out = numItems(x.re, exact, o);
      if (out.length) out.push(ng ? '−' : '+'); else if (ng) out.push('−');
      var one = ai.f.k === 'q' && ai.f.n === 1n && ai.f.d === 1n;
      return out.concat(one && exact ? [] : numItems(ai, exact, o), ['i']);
    }
    if (exact && x.f.k !== 'f') { var it = formItems(x.f, o); if (it) return it; }
    return decItems(x.v, o);
  }
  function hasExact(x, o) { // a form that shows differently from its decimal
    if (x.pol) return hasExact(x.r, o) || hasExact(x.th, o);
    if (x.c) return hasExact(x.re, o) || hasExact(x.im, o);
    if (x.f.k === 'f') return false;
    if (x.f.k === 'q' && x.f.d === 1n) return false;
    return !!formItems(x.f, o);
  }

  var ENGINE = {
    R: R, F: F, toF: toF, decR: decR, evaluate: evaluate, recog: recog, numOf: numOf, cnum: cnum, formItems: formItems, decItems: decItems, numItems: numItems,
    recurItems: recurItems, dmsItems: dmsItems, solvePoly: solvePoly, solveSys: solveSys, solveIneq: solveIneq, statCalc: statCalc, statCalc2: statCalc2,
    dist: dist, phi: phi, phiInv: phiInv, factorize: factorize, solveNum: solveNum, splitTop: splitTop, splitRel: splitRel, varsIn: varsIn,
    baseEval: baseEval, baseStr: baseStr, CONST: CONST, CONV: CONV
  };
  if (typeof module === 'object' && module.exports) module.exports = ENGINE;
  if (typeof document === 'undefined') return;

  /* ================================================================== the calculator on the page */
  var d = document, VI = /^vi/i.test(d.documentElement.lang || '');
  var T = VI ? {
    title: 'Máy tính Lemon', open: 'Mở máy tính', close: 'Đóng máy tính', min: 'Thu gọn', max: 'Mở rộng', page: 'Mở trang máy tính', help: 'Hướng dẫn',
    err: { SYNTAX: 'Lỗi cú pháp', MATH: 'Lỗi toán học', SOLVE: 'Không tìm được nghiệm', RANGE: 'Quá nhiều dòng (tối đa 100)', DIM: 'Lỗi kích thước', TIME: 'Quá thời gian tính', VAR: 'Lỗi biến' },
    errHint: '[AC] Huỷ   [◀][▶] Sửa lại',
    mode: 'Chọn chế độ', modes: { comp: 'Tính toán', eqn: 'Phương trình, hệ phương trình', ineq: 'Bất phương trình', table: 'Bảng giá trị', stat: 'Thống kê, hồi quy', dist: 'Phân phối xác suất', cplx: 'Số phức', mat: 'Ma trận', vct: 'Véc-tơ', ratio: 'Tỉ lệ thức', verify: 'Kiểm tra đúng sai', base: 'Cơ số n (DEC, HEX, BIN, OCT)' },
    short: { comp: 'Tính toán', eqn: 'Phương trình', ineq: 'Bất PT', table: 'Bảng', stat: 'Thống kê', dist: 'Phân phối', cplx: 'Số phức', mat: 'Ma trận', vct: 'Véc-tơ', ratio: 'Tỉ lệ', verify: 'Kiểm tra', base: 'Cơ số n' },
    sys: function (n) { return 'Hệ ' + n + ' phương trình bậc nhất ' + n + ' ẩn'; }, poly: function (n) { return 'Phương trình bậc ' + n; }, ineq: function (n) { return 'Bất phương trình bậc ' + n; },
    setup: 'Cài đặt', ioT: 'Nhập/Xuất', io: { MM: 'Sách giáo khoa / kết quả đúng', MD: 'Sách giáo khoa / số thập phân', LL: 'Dòng / kết quả đúng', LD: 'Dòng / số thập phân' },
    angT: 'Đơn vị góc', ang: { D: 'Độ (D)', R: 'Radian (R)', G: 'Grad (G)' }, fmtT: 'Định dạng số', norm1: 'Norm 1', norm2: 'Norm 2', fixT: 'Fix: số chữ số thập phân (bấm 0–9)', sciT: 'Sci: số chữ số có nghĩa (bấm 1–9, 0 là 10)',
    engT: 'Ký hiệu kỹ thuật', fracT: 'Kết quả phân số', frac: { 0: 'phân số d/c', 1: 'hỗn số a b/c' }, cplxT: 'Số phức', cplx: { 0: 'a+bi', 1: 'r∠θ' },
    freqT: 'Thống kê: cột tần số', tblT: 'Bảng', tbl: { 0: 'f(x)', 1: 'f(x), g(x)' }, dmT: 'Dấu thập phân', dm: { comma: 'dấu phẩy (1,5)', dot: 'dấu chấm (1.5)' }, sepT: 'Phân tách hàng nghìn',
    on: 'bật', off: 'tắt',
    clrT: 'Xoá', clr1: 'Xoá các biến A–F, x, y, z, M, Ans', clr2: 'Xoá lịch sử phép tính', clr3: 'Xoá dữ liệu thống kê', clr5: 'Xoá ma trận, véc-tơ', clr4: 'Đặt lại toàn bộ máy (cả cài đặt)', cleared: 'Đã xoá',
    vars: 'Các biến đã lưu (chọn để chèn)', solveFor: 'Giá trị đầu', noSol: 'Vô nghiệm', allSol: 'Vô số nghiệm', allX: 'Mọi số thực x', or: 'hoặc',
    vertex: 'Đỉnh parabol', min: 'GTNN', maxv: 'GTLN', go: 'Giải ▸', calcGo: 'Tính ▸', tblGo: 'Lập bảng ▸', done: 'Xong ▸', start: 'Bắt đầu', end: 'Kết thúc', step: 'Bước', freqH: 'Tần số',
    hintCells: 'Nhập số, bấm = để sang ô tiếp; = ở ô trống để giải', hintStat: 'Nhập số liệu, bấm =; = ở dòng trống để tính', hintTf: 'Nhập f(x) theo x, bấm =', hintTg: 'Nhập g(x) (để trống nếu không cần), bấm =',
    hintStatCalc: 'OPTN: dữ liệu, kết quả, các giá trị thống kê để tính tiếp', hintMat: 'OPTN: định nghĩa ma trận, MatA…, det, Trn…', hintVct: 'OPTN: định nghĩa véc-tơ, VctA…, tích vô hướng…', hintVerify: 'Nhập đẳng thức hay bất đẳng thức (OPTN có = ≠ < > ≤ ≥), bấm =', hintBase: 'Phím (−) x⁻¹ Abs sin cos tan là A B C D E F; OPTN đổi cơ số và phép logic',
    statT: 'Kết quả thống kê', regT: 'Hồi quy', tableT: 'Bảng giá trị', solT: 'Nghiệm', resT: 'Tập nghiệm', stypeT: 'Chọn kiểu thống kê',
    stypes: { '1': 'Một biến (x)', lin: 'y = a + bx', quad: 'y = a + bx + cx²', ln: 'y = a + b·ln x', exp: 'y = a·eᵇˣ', ab: 'y = a·bˣ', pow: 'y = a·xᵇ', inv: 'y = a + b/x' },
    st: { n: 'cỡ mẫu', mean: 'số trung bình', v: 'phương sai', sd: 'độ lệch chuẩn', s2: 'phương sai hiệu chỉnh', s: 'độ lệch chuẩn hiệu chỉnh', me: 'trung vị', q1: 'tứ phân vị thứ nhất', q3: 'tứ phân vị thứ ba', range: 'khoảng biến thiên', iqr: 'khoảng tứ phân vị', mode: 'Mốt', r: 'hệ số tương quan' },
    sData: 'Soạn thảo dữ liệu', sRes: 'Kết quả thống kê', sType: 'Kiểu thống kê', sSum: 'Tổng ▸', sVar: 'Trung bình, độ lệch ▸', sMin: 'Nhỏ nhất, lớn nhất, tứ phân vị ▸', sReg: 'Hồi quy ▸',
    dtypeT: 'Chọn phân phối', dtypes: { npd: 'Mật độ phân phối chuẩn', ncd: 'Phân phối chuẩn tích lũy P(a ≤ X ≤ b)', inv: 'Phân phối chuẩn nghịch đảo', bpd: 'Nhị thức P(X = x)', bcd: 'Nhị thức tích lũy P(X ≤ x)', ppd: 'Poisson P(X = x)', pcd: 'Poisson tích lũy P(X ≤ x)' },
    dlo: 'Dưới', dhi: 'Trên', darea: 'Diện tích', ratioT: 'Chọn tỉ lệ thức', trueT: 'ĐÚNG', falseT: 'SAI',
    matDef: 'Định nghĩa ma trận', matEdit: 'Soạn thảo ma trận', vctDef: 'Định nghĩa véc-tơ', vctEdit: 'Soạn thảo véc-tơ', rowsT: 'Số hàng', colsT: 'Số cột', dimT: 'Số chiều', rows: function (n) { return n + ' hàng'; }, cols: function (n) { return n + ' cột'; }, dims: function (n) { return n + ' chiều'; }, undef: 'chưa có',
    dot: 'Tích vô hướng ·', toPol: 'Đổi sang dạng r∠θ', toRect: 'Đổi sang dạng a+bi', optT: 'Tuỳ chọn', constT: 'Hằng số khoa học', convT: 'Chuyển đổi đơn vị', angU: 'Đơn vị góc của số vừa nhập ▸', engS: 'Ký hiệu kỹ thuật ▸', repT: 'Số thập phân tuần hoàn', mixT: 'Hỗn số', hypT: 'Hàm hyperbolic', relT: 'Quan hệ',
    stoT: 'Đã lưu vào', key: {
      shift: 'SHIFT, chức năng chữ cam', alpha: 'ALPHA, chữ tím', menu: 'Chế độ', left: 'Sang trái', right: 'Sang phải', up: 'Lên', down: 'Xuống', calc: 'CALC, tính giá trị', frac: 'Phân số', sqrt: 'Căn bậc hai', sq: 'Bình phương', powt: 'Lũy thừa', logb: 'Logarit cơ số',
      inv: 'Nghịch đảo', neg: 'Dấu âm', gcd: 'Ước chung lớn nhất', abs: 'Giá trị tuyệt đối', pi: 'Số pi', sd: 'Đổi phân số và số thập phân', sep: 'Dấu phân cách', sto: 'Lưu vào biến', mplus: 'Cộng vào nhớ M', fact: 'Giai thừa', del: 'Xoá', ac: 'Xoá hết', e10: 'Nhân 10 mũ', exe: 'Bằng',
      optn: 'Tuỳ chọn của chế độ', integ: 'Tích phân', sum: 'Tổng sigma', hyp: 'Hàm hyperbolic', dms: 'Độ phút giây', eng: 'Ký pháp kỹ thuật'
    },
    helpH: 'Bấm như máy tính cầm tay',
    helpL: [
      '<b>SHIFT</b> (cam), <b>ALPHA</b> (tím): bấm trước, rồi bấm phím để dùng chữ nhỏ in phía trên phím đó.',
      '<b>Phân số</b>: gõ tử, bấm <b>▼</b> sang mẫu, <b>▶</b> để ra ngoài; <b>SHIFT</b> phân số cho hỗn số. Căn, lũy thừa, log cơ số, ∫, Σ cũng di chuyển như vậy.',
      '<b>=</b> cho kết quả dạng đúng (phân số, căn, π). <b>S⇔D</b> đổi qua số thập phân tuần hoàn và số thập phân; <b>SHIFT S⇔D</b> đổi hỗn số; <b>SHIFT =</b> ra thẳng số thập phân. <b>°′″</b> và <b>ENG</b> đổi cách hiện kết quả; <b>SHIFT hyp</b> (FACT) phân tích thừa số nguyên tố.',
      '<b>CALC</b>: gõ biểu thức có x (hay A, B, …), bấm CALC, nhập giá trị từng biến, bấm =. Gõ nhiều câu lệnh cách nhau bằng <b>:</b> (ALPHA ;), ví dụ A=A+1:B=B×A, để lặp dãy số.',
      '<b>SOLVE</b> (SHIFT CALC): gõ phương trình (ALPHA CALC để gõ dấu =), bấm SHIFT CALC, nhập giá trị đầu cho x, bấm =.',
      '<b>MENU</b>: phương trình và hệ, bất phương trình, bảng giá trị f(x), g(x), thống kê và hồi quy, phân phối, số phức, ma trận, véc-tơ, tỉ lệ thức, kiểm tra đúng sai, cơ số n. <b>OPTN</b> mở các hàm riêng của từng chế độ; ở Tính toán có hằng số khoa học, đổi đơn vị, Pol, Rec, Int, Intg, Rnd, RanInt#.',
      '<b>SHIFT MENU</b> (SETUP): dạng nhập/xuất, độ/radian/grad, Fix/Sci/Norm, hỗn số, a+bi hay r∠θ, bảng f và g, dấu thập phân. <b>STO</b> rồi phím có chữ A, B, …, x, y, z để lưu; <b>M+</b>; <b>SHIFT DEL</b> xoá nhớ; <b>ALPHA DEL</b> hoàn tác.',
      'Gõ bằng bàn phím máy tính: số, + − * : ^ ( ), / để gõ phân số, x cho x, Enter (=), Backspace (DEL), Esc (AC), các phím mũi tên.',
      '<b>Đổi cỡ máy</b>: kéo góc trên bên trái ra ngoài để phóng to, vào trong để thu nhỏ; kéo vạch giữa mép trên lên để màn hình dài ra, xuống để ngắn lại; bấm đúp để về cỡ ban đầu. Trong SETUP cũng có Cỡ máy tính và Độ dài màn hình.'
    ],
    helpNote: 'Máy tính Lemon là máy tính riêng của Lemonmath, cách bấm giống máy tính khoa học các bạn dùng ở trường. Mọi số liệu chỉ lưu trên máy của bạn. Khi đi thi, nhớ mang máy tính cầm tay được phép mang vào phòng thi nhé.',
    helpClose: 'Quay lại bàn phím',
    rsSize: 'Kéo để phóng to, thu nhỏ máy tính (bấm đúp: cỡ ban đầu)', rsLen: 'Kéo để màn hình dài ra, ngắn lại (bấm đúp: cỡ ban đầu)',
    sizeT: 'Cỡ máy tính', lenT: 'Độ dài màn hình', lens: { '-20': 'ngắn', '0': 'vừa', '80': 'dài', '180': 'rất dài' }
  } : {
    title: 'Lemon Calculator', open: 'Open the calculator', close: 'Close the calculator', min: 'Collapse', max: 'Expand', page: 'Open the calculator page', help: 'How to use',
    err: { SYNTAX: 'Syntax ERROR', MATH: 'Math ERROR', SOLVE: "Can't Solve", RANGE: 'Too many rows (100 at most)', DIM: 'Dimension ERROR', TIME: 'Time Out', VAR: 'Variable ERROR' },
    errHint: '[AC] Cancel   [◀][▶] Go to fix',
    mode: 'Choose a mode', modes: { comp: 'Calculate', eqn: 'Equations and simultaneous equations', ineq: 'Inequalities', table: 'Table of values', stat: 'Statistics and regression', dist: 'Probability distributions', cplx: 'Complex numbers', mat: 'Matrices', vct: 'Vectors', ratio: 'Ratio', verify: 'Verify', base: 'Base-n (DEC, HEX, BIN, OCT)' },
    short: { comp: 'Calculate', eqn: 'Equation', ineq: 'Inequality', table: 'Table', stat: 'Statistics', dist: 'Distribution', cplx: 'Complex', mat: 'Matrix', vct: 'Vector', ratio: 'Ratio', verify: 'Verify', base: 'Base-n' },
    sys: function (n) { return n + ' simultaneous equations, ' + n + ' unknowns'; }, poly: function (n) { return 'Polynomial equation, degree ' + n; }, ineq: function (n) { return 'Inequality, degree ' + n; },
    setup: 'Setup', ioT: 'Input/Output', io: { MM: 'Textbook / exact', MD: 'Textbook / decimal', LL: 'Line / exact', LD: 'Line / decimal' },
    angT: 'Angle unit', ang: { D: 'Degree (D)', R: 'Radian (R)', G: 'Gradian (G)' }, fmtT: 'Number format', norm1: 'Norm 1', norm2: 'Norm 2', fixT: 'Fix: decimal places (press 0–9)', sciT: 'Sci: significant digits (press 1–9, 0 for 10)',
    engT: 'Engineering symbols', fracT: 'Fraction answers', frac: { 0: 'improper d/c', 1: 'mixed a b/c' }, cplxT: 'Complex answers', cplx: { 0: 'a+bi', 1: 'r∠θ' },
    freqT: 'Statistics: frequency column', tblT: 'Table', tbl: { 0: 'f(x)', 1: 'f(x), g(x)' }, dmT: 'Decimal mark', dm: { comma: 'comma (1,5)', dot: 'dot (1.5)' }, sepT: 'Digit separator',
    on: 'on', off: 'off',
    clrT: 'Clear', clr1: 'Clear variables A–F, x, y, z, M and Ans', clr2: 'Clear calculation history', clr3: 'Clear statistics data', clr5: 'Clear matrices and vectors', clr4: 'Reset everything (setup too)', cleared: 'Cleared',
    vars: 'Stored variables (choose one to insert)', solveFor: 'Solve for', noSol: 'No solution', allSol: 'Infinitely many solutions', allX: 'All real numbers x', or: 'or',
    vertex: 'Vertex of the parabola', min: 'min', maxv: 'max', go: 'Solve ▸', calcGo: 'Calculate ▸', tblGo: 'Make table ▸', done: 'Done ▸', start: 'Start', end: 'End', step: 'Step', freqH: 'Freq',
    hintCells: 'Type a number, press = for the next cell; = on an empty line solves', hintStat: 'Type the data, press =; = on an empty line calculates', hintTf: 'Type f(x) in x, press =', hintTg: 'Type g(x) (leave it empty if not needed), press =',
    hintStatCalc: 'OPTN: data, results, statistics values to calculate with', hintMat: 'OPTN: define a matrix, MatA…, det, Trn…', hintVct: 'OPTN: define a vector, VctA…, dot product…', hintVerify: 'Type an equality or inequality (OPTN has = ≠ < > ≤ ≥), press =', hintBase: 'Keys (−) x⁻¹ Abs sin cos tan are A B C D E F; OPTN changes base and has logic',
    statT: 'Statistics', regT: 'Regression', tableT: 'Table of values', solT: 'Solutions', resT: 'Solution set', stypeT: 'Choose a statistics type',
    stypes: { '1': 'One variable (x)', lin: 'y = a + bx', quad: 'y = a + bx + cx²', ln: 'y = a + b·ln x', exp: 'y = a·eᵇˣ', ab: 'y = a·bˣ', pow: 'y = a·xᵇ', inv: 'y = a + b/x' },
    st: { n: 'sample size', mean: 'mean', v: 'variance', sd: 'standard deviation', s2: 'sample variance', s: 'sample standard deviation', me: 'median', q1: 'lower quartile', q3: 'upper quartile', range: 'range', iqr: 'interquartile range', mode: 'Mode', r: 'correlation coefficient' },
    sData: 'Edit the data', sRes: 'Statistics results', sType: 'Statistics type', sSum: 'Sums ▸', sVar: 'Means, deviations ▸', sMin: 'Min, max, quartiles ▸', sReg: 'Regression ▸',
    dtypeT: 'Choose a distribution', dtypes: { npd: 'Normal probability density', ncd: 'Normal cumulative P(a ≤ X ≤ b)', inv: 'Inverse normal', bpd: 'Binomial P(X = x)', bcd: 'Binomial cumulative P(X ≤ x)', ppd: 'Poisson P(X = x)', pcd: 'Poisson cumulative P(X ≤ x)' },
    dlo: 'Lower', dhi: 'Upper', darea: 'Area', ratioT: 'Choose a ratio', trueT: 'TRUE', falseT: 'FALSE',
    matDef: 'Define a matrix', matEdit: 'Edit a matrix', vctDef: 'Define a vector', vctEdit: 'Edit a vector', rowsT: 'Rows', colsT: 'Columns', dimT: 'Dimension', rows: function (n) { return n + (n > 1 ? ' rows' : ' row'); }, cols: function (n) { return n + (n > 1 ? ' columns' : ' column'); }, dims: function (n) { return n + 'D'; }, undef: 'not set',
    dot: 'Dot product ·', toPol: 'Show as r∠θ', toRect: 'Show as a+bi', optT: 'Options', constT: 'Scientific constants', convT: 'Unit conversions', angU: 'Angle unit of the value typed ▸', engS: 'Engineering symbols ▸', repT: 'Recurring decimal', mixT: 'Mixed number', hypT: 'Hyperbolic functions', relT: 'Relations',
    stoT: 'Stored in', key: {
      shift: 'SHIFT, orange functions', alpha: 'ALPHA, purple letters', menu: 'Mode', left: 'Left', right: 'Right', up: 'Up', down: 'Down', calc: 'CALC, evaluate', frac: 'Fraction', sqrt: 'Square root', sq: 'Square', powt: 'Power', logb: 'Logarithm with base',
      inv: 'Reciprocal', neg: 'Negative', gcd: 'Greatest common divisor', abs: 'Absolute value', pi: 'Pi', sd: 'Switch fraction and decimal', sep: 'Separator', sto: 'Store in a variable', mplus: 'Add to memory M', fact: 'Factorial', del: 'Delete', ac: 'Clear all', e10: 'Times ten to the power', exe: 'Equals',
      optn: 'Options of the mode', integ: 'Integral', sum: 'Sum', hyp: 'Hyperbolic functions', dms: 'Degrees minutes seconds', eng: 'Engineering notation'
    },
    helpH: 'Press keys just as on a handheld calculator',
    helpL: [
      '<b>SHIFT</b> (orange) and <b>ALPHA</b> (purple): press first, then a key, to use the small label printed above that key.',
      '<b>Fractions</b>: type the top, press <b>▼</b> for the bottom and <b>▶</b> to move out; <b>SHIFT</b> fraction gives a mixed number. Roots, powers, log with a base, ∫ and Σ work the same way.',
      '<b>=</b> gives exact answers (fractions, roots, π). <b>S⇔D</b> moves on to recurring and plain decimals, <b>SHIFT S⇔D</b> switches mixed numbers, <b>SHIFT =</b> gives decimals at once. <b>°′″</b> and <b>ENG</b> change how the answer is shown; <b>SHIFT hyp</b> (FACT) gives prime factors.',
      '<b>CALC</b>: type an expression in x (or A, B, …), press CALC, type a value for each letter and press =. Separate statements with <b>:</b> (ALPHA ;), such as A=A+1:B=B×A, to run a sequence.',
      '<b>SOLVE</b> (SHIFT CALC): type an equation (ALPHA CALC types =), press SHIFT CALC, type a starting value for x and press =.',
      '<b>MENU</b>: equations, inequalities, tables of f(x) and g(x), statistics and regression, distributions, complex numbers, matrices, vectors, ratios, verify, base-n. <b>OPTN</b> opens the functions of each mode; in Calculate: scientific constants, unit conversions, Pol, Rec, Int, Intg, Rnd, RanInt#.',
      '<b>SHIFT MENU</b> (SETUP): input/output, degrees/radians/gradians, Fix/Sci/Norm, mixed numbers, a+bi or r∠θ, tables of f and g, decimal mark. <b>STO</b> then a key with A, B, …, x, y, z stores; <b>M+</b>; <b>SHIFT DEL</b> clears memory; <b>ALPHA DEL</b> undoes.',
      'From a computer keyboard: digits, + − * : ^ ( ), / for a fraction, x for x, Enter (=), Backspace (DEL), Esc (AC), arrow keys.',
      '<b>Resize</b>: drag the top-left corner out to make the calculator bigger, in to make it smaller; drag the bar in the middle of the top edge up for a longer screen, down for a shorter one; double-click to go back to the original size. SETUP also has Calculator size and Screen length.'
    ],
    helpNote: 'Lemon Calculator is Lemonmath’s own calculator; its keys work like the scientific calculator you use at school. Everything stays on your device. For exams, bring the handheld calculator your exam allows.',
    helpClose: 'Back to the keys',
    rsSize: 'Drag to make the calculator bigger or smaller (double-click: original size)', rsLen: 'Drag to make the screen longer or shorter (double-click: original size)',
    sizeT: 'Calculator size', lenT: 'Screen length', lens: { '-20': 'short', '0': 'medium', '80': 'long', '180': 'very long' }
  };

  /* ---------------------------------------------------------------- state kept on the device */
  var STORE = 'lm-calc';
  function ser(v) { return v ? (v.e ? { e: 1, n: v.n.toString(), d: v.d.toString() } : v.e === 0 ? { e: 0, v: v.v } : null) : null; }
  function des(o) { try { if (!o) return null; return o.e ? R(BigInt(o.n), BigInt(o.d)) : F(Number(o.v)); } catch (e) { return null; } }
  function serM(m) { return m ? m.map(function (r) { return Array.isArray(r) ? r.map(ser) : ser(r); }) : null; }
  function desM(m) { try { if (!Array.isArray(m) || !m.length) return null; var out = m.map(function (r) { return Array.isArray(r) ? r.map(des) : des(r); }); return out.every(function (r) { return Array.isArray(r) ? r.every(Boolean) : !!r; }) ? out : null; } catch (e) { return null; } }
  var SETUP0 = { io: 'MM', ang: 'D', fix: -1, sci: 0, norm: 2, eng: false, mixed: false, polar: false, freq: false, tg: false, dm: VI ? 'comma' : 'dot', sep: false };
  function load() {
    var o = {}; try { o = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { o = {}; }
    var s = { vars: {}, ans: des(o.ans) || ZERO, preans: des(o.preans) || ZERO, setup: {}, hist: [], stat: { type: '1', rows: [] }, tf: Array.isArray(o.tf) ? o.tf : [], tg: Array.isArray(o.tg) ? o.tg : [],
      tr: [ONE, R(5n), ONE], mat: {}, vct: {}, base: 'DEC' };
    Object.keys(SETUP0).forEach(function (k) { s.setup[k] = SETUP0[k]; });
    var u = o.setup || {};
    if (typeof u.deg === 'boolean' && !u.ang) s.setup.ang = u.deg ? 'D' : 'R'; // settings saved by the first version
    if (typeof u.dec === 'boolean' && !u.io) s.setup.io = u.dec ? 'MD' : 'MM';
    ['eng', 'mixed', 'polar', 'freq', 'tg', 'sep'].forEach(function (k) { if (typeof u[k] === 'boolean') s.setup[k] = u[k]; });
    if (/^(MM|MD|LL|LD)$/.test(u.io)) s.setup.io = u.io;
    if (/^[DRG]$/.test(u.ang)) s.setup.ang = u.ang;
    if (u.dm === 'comma' || u.dm === 'dot') s.setup.dm = u.dm;
    if (typeof u.fix === 'number' && u.fix >= -1 && u.fix <= 9) s.setup.fix = u.fix;
    if (typeof u.sci === 'number' && u.sci >= 0 && u.sci <= 10) s.setup.sci = u.sci;
    if (u.norm === 1 || u.norm === 2) s.setup.norm = u.norm;
    Object.keys(VARS).forEach(function (k) { s.vars[k] = des(o.vars && o.vars[k]) || ZERO; });
    (o.hist || []).forEach(function (h) { var v = des(h && h.v); if (v && Array.isArray(h.r)) s.hist.push({ r: h.r, v: v, rt: !!h.rt, pi: !!h.pi }); });
    if (Array.isArray(o.stat)) o.stat.forEach(function (p) { var x = des(p && p[0]), f = des(p && p[1]); if (x && f) s.stat.rows.push([x, ZERO, f]); }); // first version: [x, freq]
    else if (o.stat && Array.isArray(o.stat.rows)) {
      if (STYPES.indexOf(o.stat.type) >= 0) s.stat.type = o.stat.type;
      o.stat.rows.forEach(function (p) { var x = des(p && p[0]), y = des(p && p[1]), f = des(p && p[2]); if (x && y && f) s.stat.rows.push([x, y, f]); });
    }
    if (Array.isArray(o.tr) && o.tr.length === 3) { var tr = o.tr.map(des); if (tr.every(Boolean)) s.tr = tr; }
    ['A', 'B', 'C', 'D', 'Ans'].forEach(function (k) { var m = desM(o.mat && o.mat[k]), v = desM(o.vct && o.vct[k]); if (m && Array.isArray(m[0])) s.mat[k] = m; if (v && !Array.isArray(v[0])) s.vct[k] = v; });
    if (BASES[o.base]) s.base = o.base;
    return s;
  }
  var st = load();
  function save() {
    try {
      var vs = {}, ms = {}, vc = {};
      Object.keys(st.vars).forEach(function (k) { vs[k] = ser(st.vars[k]); });
      Object.keys(st.mat).forEach(function (k) { ms[k] = serM(st.mat[k]); });
      Object.keys(st.vct).forEach(function (k) { vc[k] = serM(st.vct[k]); });
      localStorage.setItem(STORE, JSON.stringify({ vars: vs, ans: ser(isS(st.ans) ? st.ans : ZERO), preans: ser(isS(st.preans) ? st.preans : ZERO), setup: st.setup, tf: st.tf, tg: st.tg, tr: st.tr.map(ser),
        hist: st.hist.slice(-30).map(function (h) { return { r: h.r, v: ser(h.v), rt: h.rt, pi: h.pi }; }),
        stat: { type: st.stat.type, rows: st.stat.rows.map(function (p) { return p.map(ser); }) }, mat: ms, vct: vc, base: st.base }));
    } catch (e) { /* private mode: work without saving */ }
  }
  function decm() { return st.setup.dm === 'comma' ? ',' : '.'; }
  function sepm() { return st.setup.dm === 'comma' ? ';' : ','; }
  function fmtNow() { var s = st.setup; return { fix: s.fix, sci: s.sci, norm: s.norm, sep: s.sep, eng: s.eng, mixed: s.mixed, line: s.io === 'LL' }; }
  function lineIn() { return st.setup.io.charAt(0) === 'L'; }
  var statCache = null;
  function statNow() { // values for S:… tokens in the statistics mode
    if (statCache) return statCache;
    var t = st.stat.type, o;
    try { o = t === '1' ? statCalc(st.stat.rows.map(function (p) { return [p[0], p[2]]; })) : statCalc2(st.stat.rows, t); } catch (e) { return null; }
    var m = { n: o.n, mean: o.mean, sx: o.sx, sx2: o.sx2, sd: o.sd, s: o.s, min: o.min, max: o.max, q1: o.q1, me: o.me, q3: o.q3,
      meany: o.meany, sy: o.sy, sy2: o.sy2, sxy: o.sxy, sx3: o.sx3, sx2y: o.sx2y, sx4: o.sx4, sdy: o.sdy, sy_: o.sy_, miny: o.miny, maxy: o.maxy, a: o.a, b: o.b, c: o.c, r: o.r, est: o.est || {} };
    statCache = m;
    return m;
  }
  function env() { return { vars: st.vars, ans: isS(st.ans) || isC(st.ans) ? st.ans : ZERO, preans: st.preans, ang: st.setup.ang, cplx: S.mode === 'cplx', mat: st.mat, vct: st.vct, stat: S.mode === 'stat' ? statNow() : null, fmt: fmtNow() }; }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function varName(k) { return { X: 'x', Y: 'y', Z: 'z' }[k] || k; }
  function varHtml(k) { return /^[XYZ]$/.test(k) ? '<i>' + varName(k) + '</i>' : k; }

  /* ---------------------------------------------------------------- the editor */
  function newEd(row) { var r = row || []; return { root: r, row: r, i: r.length }; }
  function findParent(row, target) {
    for (var i = 0; i < row.length; i++) {
      var it = row[i]; if (!isNode(it)) continue;
      var sl = SLOTS[it.t];
      for (var j = 0; j < sl.length; j++) { var s = it[sl[j]]; if (s === target) return { row: row, idx: i, node: it, slot: j }; var f = findParent(s, target); if (f) return f; }
    }
    return null;
  }
  function count(row) { var n = 0; row.forEach(function (t) { n++; if (isNode(t)) SLOTS[t.t].forEach(function (s) { n += count(t[s]); }); }); return n; }
  function edIns(ed, item, into) {
    if (count(ed.root) > 240) return;
    ed.row.splice(ed.i, 0, item);
    if (isNode(item) && into !== undefined) { ed.row = item[SLOTS[item.t][into]]; ed.i = ed.row.length; } else ed.i++;
  }
  function edRight(ed) {
    if (ed.i < ed.row.length) { var it = ed.row[ed.i]; if (isNode(it)) { ed.row = it[SLOTS[it.t][0]]; ed.i = 0; } else ed.i++; return; }
    var p = findParent(ed.root, ed.row);
    if (!p) { ed.i = 0; return; }
    var sl = SLOTS[p.node.t];
    if (p.slot < sl.length - 1) { ed.row = p.node[sl[p.slot + 1]]; ed.i = 0; } else { ed.row = p.row; ed.i = p.idx + 1; }
  }
  function edLeft(ed) {
    if (ed.i > 0) { var it = ed.row[ed.i - 1]; if (isNode(it)) { var sl = SLOTS[it.t]; ed.row = it[sl[sl.length - 1]]; ed.i = ed.row.length; } else ed.i--; return; }
    var p = findParent(ed.root, ed.row);
    if (!p) { ed.i = ed.root.length; return; }
    var s2 = SLOTS[p.node.t];
    if (p.slot > 0) { ed.row = p.node[s2[p.slot - 1]]; ed.i = ed.row.length; } else { ed.row = p.row; ed.i = p.idx; }
  }
  var VERT = { frac: [0, 1], mix: [1, 2], int: [1, 0], sum: [1, 0], prod: [1, 0] }; // [slot above, slot below]
  function edVert(ed, dir) { // ▼/▲ between the top and bottom of a fraction, the limits of ∫ and Σ
    var r = ed.row;
    for (;;) {
      var p = findParent(ed.root, r); if (!p) return false;
      var v = VERT[p.node.t];
      if (v) { var want = v[dir > 0 ? 1 : 0]; if (p.slot !== want && (p.slot === v[0] || p.slot === v[1])) { ed.row = p.node[SLOTS[p.node.t][want]]; ed.i = ed.row.length; return true; } }
      r = p.row;
    }
  }
  function nodeEmpty(n) { return SLOTS[n.t].every(function (s) { return !n[s].length; }); }
  function edDel(ed) {
    if (ed.i > 0) {
      var it = ed.row[ed.i - 1];
      if (isNode(it) && it.t !== 'pow' && it.t !== 'e10' && !nodeEmpty(it)) { var sl = SLOTS[it.t]; ed.row = it[sl[sl.length - 1]]; ed.i = ed.row.length; return; }
      ed.row.splice(ed.i - 1, 1); ed.i--; return;
    }
    var p = findParent(ed.root, ed.row);
    if (!p) return;
    if (p.slot > 0) { ed.row = p.node[SLOTS[p.node.t][p.slot - 1]]; ed.i = ed.row.length; return; }
    var n = p.node, keep, wrap = function (x) { return x.length > 1 ? ['('].concat(x, [')']) : x; };
    if (n.t === 'frac') keep = nodeEmpty(n) ? [] : wrap(n.a).concat(n.b.length ? ['÷'].concat(wrap(n.b)) : []);
    else if (n.t === 'mix' || n.t === 'int' || n.t === 'sum' || n.t === 'prod' || n.t === 'der') keep = nodeEmpty(n) ? [] : n.t === 'mix' ? n.w : n.f;
    else keep = n.a;
    p.row.splice.apply(p.row, [p.idx, 1].concat(keep));
    ed.row = p.row; ed.i = p.idx;
  }
  function edClear(ed) { ed.root.length = 0; ed.row = ed.root; ed.i = 0; }
  function edSet(ed, items) { ed.root.length = 0; items.forEach(function (x) { ed.root.push(x); }); ed.row = ed.root; ed.i = ed.root.length; }
  var TOK = { '+': '+', '−': '−', '×': '×', '÷': '÷', '(': '(', ')': ')', sep: ';', colon: ':', eq: '=', neg: '−', Ans: 'Ans', preans: 'PreAns', pi: 'π', e: 'e', i: 'i', fact: '!', pct: '%',
    nCr: 'nCr', nPr: 'nPr', divR: '÷R', ran: 'Ran#', '.': '.', dms: '°',
    sin: 'sin(', cos: 'cos(', tan: 'tan(', asin: 'asin(', acos: 'acos(', atan: 'atan(', log: 'log(', ln: 'ln(', gcd: 'GCD(', lcm: 'LCM(' };
  function insertKey(ed, a) {
    if (/^[0-9]$/.test(a) || VARS[a] || /^H[A-F]$/.test(a)) return edIns(ed, a);
    if (TOK[a]) return edIns(ed, TOK[a]);
    if (a.slice(0, 4) === 'tok:') return edIns(ed, a.slice(4));
    switch (a) {
      case 'sq': return edIns(ed, { t: 'pow', a: ['2'] });
      case 'cube': return edIns(ed, { t: 'pow', a: ['3'] });
      case 'inv': return edIns(ed, { t: 'pow', a: ['−', '1'] });
      case 'powt': return edIns(ed, { t: 'pow', a: [] }, 0);
      case 'exp': edIns(ed, 'e'); return edIns(ed, { t: 'pow', a: [] }, 0);
      case 'p10': edIns(ed, '1'); edIns(ed, '0'); return edIns(ed, { t: 'pow', a: [] }, 0);
      case 'e10': return edIns(ed, { t: 'e10', a: [] }, 0);
      case 'sqrt': return edIns(ed, { t: 'sqrt', a: [] }, 0);
      case 'cbrt': return edIns(ed, { t: 'root', n: ['3'], a: [] }, 1);
      case 'root': return edIns(ed, { t: 'root', n: [], a: [] }, 0);
      case 'logb': return edIns(ed, { t: 'logb', b: [], a: [] }, 0);
      case 'abs': return edIns(ed, { t: 'abs', a: [] }, 0);
      case 'rep': return edIns(ed, { t: 'rep', a: [] }, 0);
      case 'mixf': return edIns(ed, { t: 'mix', w: [], a: [], b: [] }, 0);
      case 'integ': return edIns(ed, { t: 'int', a: [], b: [], f: [] }, 0);
      case 'der': return edIns(ed, { t: 'der', f: [], a: [] }, 0);
      case 'sum': return edIns(ed, { t: 'sum', a: [], b: [], f: [] }, 0);
      case 'prod': return edIns(ed, { t: 'prod', a: [], b: [], f: [] }, 0);
      case 'frac': {
        var j = ed.i, simple = function (t) { return typeof t === 'string' && (/^[0-9.]$/.test(t) || !!VARS[t] || t === 'π' || t === 'e' || t === 'Ans'); };
        while (j > 0 && simple(ed.row[j - 1])) j--; // a number (or 2π, 3x) typed just before becomes the top
        var num = ed.row.splice(j, ed.i - j); ed.i = j;
        return edIns(ed, { t: 'frac', a: num, b: [] }, num.length ? 1 : 0);
      }
    }
  }

  /* ---------------------------------------------------------------- drawing rows */
  var OPS = { '+': 1, '−': 1, '×': 1, '÷': 1, '·': 1, '=': 1, '≠': 1, '<': 1, '>': 1, '≤': 1, '≥': 1, '∠': 1, '÷R': 1 };
  var WORD = { and: 1, or: 1, xor: 1, xnor: 1 };
  var SHOW = { 'asin(': 'sin⁻¹(', 'acos(': 'cos⁻¹(', 'atan(': 'tan⁻¹(', 'asinh(': 'sinh⁻¹(', 'acosh(': 'cosh⁻¹(', 'atanh(': 'tanh⁻¹(', nCr: 'C', nPr: 'P',
    'U:D': '°', 'U:R': 'ʳ', 'U:G': 'ᵍ', 'P:d': 'd', 'P:h': 'h', 'P:b': 'b', 'P:o': 'o' };
  var SNAME = { n: 'n', mean: 'x̄', sx: 'Σx', sx2: 'Σx²', sd: 'σ<sub>x</sub>', s: 's<sub>x</sub>', min: 'min(x)', max: 'max(x)', q1: 'Q<sub>1</sub>', me: 'Med', q3: 'Q<sub>3</sub>',
    meany: 'ȳ', sy: 'Σy', sy2: 'Σy²', sxy: 'Σxy', sx3: 'Σx³', sx2y: 'Σx²y', sx4: 'Σx⁴', sdy: 'σ<sub>y</sub>', sy_: 's<sub>y</sub>', miny: 'min(y)', maxy: 'max(y)', a: 'a', b: 'b', c: 'c', r: 'r' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var SQ = function (inner) { return '<span class="r"><svg viewBox="0 0 12 24" preserveAspectRatio="none" aria-hidden="true"><path d="M.8 14.5 3.4 13 7 23 11.3 .8H12" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg><span class="ru">' + inner + '</span></span>'; };
  function unaryAt(row, i) { var p = row[i - 1]; return i === 0 || OPS[p] || WORD[p] || p === '(' || p === ';' || p === ':' || p === 'nCr' || p === 'nPr' || (typeof p === 'string' && p.slice(-1) === '('); }
  function rr(row, cur, top) {
    var on = cur && cur.row === row, h = '';
    if (!row.length) return top ? (on ? '<i class="cu"></i>' : '') : on ? '<span class="bx on"><i class="cu"></i></span>' : '<span class="bx"></span>';
    for (var i = 0; i <= row.length; i++) {
      if (on && cur.i === i) h += '<i class="cu"></i>';
      if (i < row.length) h += ri(row, i, cur);
    }
    return h;
  }
  function T1(s, cls) { return '<span class="' + (cls || 't') + '">' + s + '</span>'; }
  function riLine(t, cur) { // Line input: templates written out on one line
    var S2 = T1(esc(sepm()));
    switch (t.t) {
      case 'frac': return rr(t.a, cur) + T1('⌟') + rr(t.b, cur);
      case 'mix': return rr(t.w, cur) + T1('⌟') + rr(t.a, cur) + T1('⌟') + rr(t.b, cur);
      case 'sqrt': return T1('√(') + rr(t.a, cur) + T1(')');
      case 'root': return rr(t.n, cur) + T1('ˣ√(') + rr(t.a, cur) + T1(')');
      case 'pow': return T1('^(') + rr(t.a, cur) + T1(')');
      case 'e10': return T1('×10^(') + rr(t.a, cur) + T1(')');
      case 'logb': return T1('log(') + rr(t.b, cur) + S2 + rr(t.a, cur) + T1(')');
      case 'abs': return T1('Abs(') + rr(t.a, cur) + T1(')');
      case 'rep': return '<span class="rp">' + rr(t.a, cur) + '</span>';
      case 'int': return T1('∫(') + rr(t.f, cur) + S2 + rr(t.a, cur) + S2 + rr(t.b, cur) + T1(')');
      case 'der': return T1('d/dx(') + rr(t.f, cur) + S2 + rr(t.a, cur) + T1(')');
      case 'sum': case 'prod': return T1((t.t === 'sum' ? 'Σ' : '∏') + '(') + rr(t.f, cur) + S2 + rr(t.a, cur) + S2 + rr(t.b, cur) + T1(')');
    }
    return '';
  }
  function ri(row, i, cur) {
    var t = row[i];
    if (t !== null && typeof t === 'object') {
      if (lineIn() && t.t !== 'rep') return riLine(t, cur);
      switch (t.t) {
        case 'frac': return '<span class="f"><span class="fn">' + rr(t.a, cur) + '</span><span class="fd">' + rr(t.b, cur) + '</span></span>';
        case 'mix': return '<span class="t">' + rr(t.w, cur) + '</span><span class="f"><span class="fn">' + rr(t.a, cur) + '</span><span class="fd">' + rr(t.b, cur) + '</span></span>';
        case 'sqrt': return SQ(rr(t.a, cur));
        case 'root': return '<span class="rt"><span class="ri">' + rr(t.n, cur) + '</span>' + SQ(rr(t.a, cur)) + '</span>';
        case 'pow': return '<span class="p">' + rr(t.a, cur) + '</span>';
        case 'e10': return '<span class="t">×10</span><span class="p">' + rr(t.a, cur) + '</span>';
        case 'logb': return '<span class="t">log</span><span class="sb">' + rr(t.b, cur) + '</span><span class="t">(</span>' + rr(t.a, cur) + '<span class="t">)</span>';
        case 'abs': return '<span class="ab">' + rr(t.a, cur) + '</span>';
        case 'rep': return '<span class="rp">' + rr(t.a, cur) + '</span>';
        case 'int': return '<span class="ig"><span class="is">∫</span><span class="il"><span class="iu">' + rr(t.b, cur) + '</span><span class="id">' + rr(t.a, cur) + '</span></span></span>' + rr(t.f, cur) + '<span class="t it"> dx</span>';
        case 'der': return '<span class="f"><span class="fn">d</span><span class="fd">d<i>x</i></span></span><span class="t">(</span>' + rr(t.f, cur) + '<span class="t">)</span><span class="ev"><span class="evb">|</span><span class="sb"><i>x</i>=' + rr(t.a, cur) + '</span></span>';
        case 'sum': case 'prod': return '<span class="sg"><span class="su">' + rr(t.b, cur) + '</span><span class="ss">' + (t.t === 'sum' ? 'Σ' : '∏') + '</span><span class="sd"><i>x</i>=' + rr(t.a, cur) + '</span></span><span class="t">(</span>' + rr(t.f, cur) + '<span class="t">)</span>';
        default: return '';
      }
    }
    t = String(t);
    if (t === '.') return T1(decm());
    if (t === ';') return T1(esc(sepm()));
    if (t === '°') { var k = 0; for (var j = i - 1; j >= 0 && (isDig(row[j]) || row[j] === '.' || row[j] === '°' || (row[j] && row[j].t === 'rep')); j--) if (row[j] === '°') k++; return T1(['°', '′', '″'][Math.min(k, 2)]); }
    if (VARS[t] && /^[XYZ]$/.test(t)) return T1(varName(t), 't it');
    if (t.slice(0, 2) === 'K:') { var kc = CONST[Number(t.slice(2))]; return T1(kc ? kc[0] : '?', 't kc'); }
    if (t.slice(0, 2) === 'V:') { var cv = CONV[Number(t.slice(2))]; return T1(cv ? esc(cv[0] + '▶' + cv[1]) : '?', 't cvt'); }
    if (t.slice(0, 2) === 'G:') return T1(esc(t.slice(2)));
    if (t.slice(0, 2) === 'S:') return T1(SNAME[t.slice(2)] || '?', 't sv');
    if (/^H[A-F]$/.test(t)) return T1(t.charAt(1));
    if (WORD[t]) return T1(' ' + t + ' ', 'o b');
    var s = SHOW[t] !== undefined ? SHOW[t] : t, cls = 't';
    if (OPS[t] && !(t === '−' && unaryAt(row, i))) cls = 'o';
    else if (t === 'nCr' || t === 'nPr') cls = 'o b';
    else if (t === 'e' || t === 'i' || t === 'x' || t === 'y') cls = 't it';
    else if (t.slice(0, 2) === 'P:') cls = 't px';
    return T1(esc(s), cls);
  }
  function tx(row) { // plain text, for screen readers
    return row.map(function (t) {
      if (t !== null && typeof t === 'object') {
        switch (t.t) {
          case 'frac': return '(' + tx(t.a) + ')/(' + tx(t.b) + ')';
          case 'mix': return tx(t.w) + ' ' + tx(t.a) + '/' + tx(t.b);
          case 'sqrt': return '√(' + tx(t.a) + ')';
          case 'root': return tx(t.n) + '√(' + tx(t.a) + ')';
          case 'pow': return '^(' + tx(t.a) + ')';
          case 'e10': return '×10^(' + tx(t.a) + ')';
          case 'logb': return 'log' + tx(t.b) + '(' + tx(t.a) + ')';
          case 'abs': return '|' + tx(t.a) + '|';
          case 'rep': return '(' + tx(t.a) + ')';
          case 'int': return '∫(' + tx(t.f) + ', ' + tx(t.a) + ', ' + tx(t.b) + ')';
          case 'der': return 'd/dx(' + tx(t.f) + ', ' + tx(t.a) + ')';
          case 'sum': case 'prod': return (t.t === 'sum' ? 'Σ(' : '∏(') + tx(t.f) + ', ' + tx(t.a) + ', ' + tx(t.b) + ')';
        }
        return '';
      }
      t = String(t);
      if (t === '.') return decm(); if (t === ';') return sepm();
      if (/^[XYZ]$/.test(t)) return varName(t);
      if (/^H[A-F]$/.test(t)) return t.charAt(1);
      if (t.slice(0, 2) === 'G:') return t.slice(2);
      return SHOW[t] !== undefined ? SHOW[t] : t.replace(/^[KVSP]:/, '');
    }).join('');
  }

  /* ---------------------------------------------------------------- what is on the screen */
  var S = { mode: 'comp', view: 'edit', shift: false, alpha: false, sto: false, eds: {}, ed: null, line: newEd(), res: null, err: null, back: null,
    menu: null, hpos: -1, pr: null, calcLoop: false, multi: null, cells: null, out: null, coef: {}, distP: {}, ratio: {}, flash: '', help: false, min: false, undo: [] };
  function edFor(name) { return S.eds[name] || (S.eds[name] = newEd()); }
  S.ed = edFor('comp');
  function setForms(r, polar, forceDec) { // the ways one answer can be shown: exact, recurring decimal, decimal
    r.polar = polar; r.dms = false; r.eng = null; r.fact = null;
    r.x = isC(r.val) || polar ? cnum(r.val, r.ctx, polar) : numOf(r.val, r.ctx);
    var o = fmtNow(); o.mixed = r.mixed;
    r.avail = [];
    if (hasExact(r.x, o)) r.avail.push('ex');
    if (!r.x.c && !r.x.pol && r.x.f.k === 'q' && !o.line && recurItems(r.x.f.n, r.x.f.d)) r.avail.push('rec');
    r.avail.push('dec');
    r.state = forceDec || st.setup.io.charAt(1) === 'D' ? 'dec' : r.avail[0];
    return r;
  }
  function mkRes(val, ctx, forceDec) {
    return setForms({ kind: 'num', val: val, ctx: ctx || {}, mixed: st.setup.mixed }, S.mode === 'cplx' && st.setup.polar, forceDec);
  }
  function resItems(r) {
    if (r.kind === 'bool') return [r.val ? T.trueT : T.falseT];
    if (r.kind === 'base') return baseStr(r.v, st.base).split('');
    var o = fmtNow(); o.mixed = r.mixed;
    if (r.fact) { var it = []; r.fact.forEach(function (p, i) { if (i) it.push('×'); it = it.concat(digitsOf(p[0])); if (p[1] > 1) it.push({ t: 'pow', a: String(p[1]).split('') }); }); return it; }
    if (!r.x.c && !r.x.pol) {
      if (r.dms) return dmsItems(r.x.v);
      if (r.eng !== null) return decItems(r.x.v, o, r.eng);
      if (r.state === 'rec') return recurItems(r.x.f.n, r.x.f.d);
    }
    return numItems(r.x, r.state === 'ex', o);
  }
  function setAns(v) { st.preans = st.ans; st.ans = v; }
  function pushHist(row, v, ctx) { if (!isS(v)) return; st.hist.push({ r: clone(row), v: v, rt: !!ctx.root, pi: !!ctx.pi }); if (st.hist.length > 30) st.hist.shift(); S.hpos = st.hist.length - 1; }

  /* ---------------------------------------------------------------- the keys */
  function K(id, l, o) { o = o || {}; o.id = id; o.l = l; return o; }
  var BX = '<b class="kb"></b>';
  var CTRL = [K('shift', 'SHIFT', { c: 'sh' }), K('alpha', 'ALPHA', { c: 'al' }), K('menu', 'MENU', { s: 'setup', sl: 'SETUP' }), K('left', '◀', { c: 'ar' }), K('up', '▲', { c: 'ar' }), K('down', '▼', { c: 'ar' }), K('right', '▶', { c: 'ar' })];
  var FUNC = [
    K('calc', 'CALC', { s: 'solve', sl: 'SOLVE', a: 'eq', al: '=' }), K('frac', '<span class="kfr">' + BX + BX + '</span>', { s: 'mixf', sl: BX + '<span class="kfr sm">' + BX + BX + '</span>' }), K('sqrt', '√' + BX, { s: 'cbrt', sl: '∛' + BX }), K('sq', 'x²', { s: 'cube', sl: 'x³' }), K('powt', 'x<sup>' + BX + '</sup>', { s: 'root', sl: '<sup>n</sup>√' + BX }), K('logb', 'log<sub>' + BX + '</sub>' + BX),
    K('inv', 'x⁻¹', { a: 'B', al: 'B' }), K('log', 'log', { s: 'p10', sl: '10<sup>' + BX + '</sup>' }), K('ln', 'ln', { s: 'exp', sl: 'e<sup>' + BX + '</sup>' }), K('neg', '(−)', { a: 'A', al: 'A' }), K('gcd', 'GCD', { s: 'lcm', sl: 'LCM' }), K('abs', 'Abs', { a: 'C', al: 'C' }),
    K('sin', 'sin', { s: 'asin', sl: 'sin⁻¹', a: 'D', al: 'D' }), K('cos', 'cos', { s: 'acos', sl: 'cos⁻¹', a: 'E', al: 'E' }), K('tan', 'tan', { s: 'atan', sl: 'tan⁻¹', a: 'F', al: 'F' }), K('pi', 'π', { s: 'e', sl: 'e' }), K('(', '(', { s: 'pct', sl: '%' }), K(')', ')'),
    K('sd', 'S⇔D', { s: 'mixc', sl: 'a<sup>b</sup>⁄<sub>c</sub>⇔<sup>d</sup>⁄<sub>c</sub>' }), K('sep', '', { a: 'colon', al: ':', sep: 1 }), K('X', '<i>x</i>', { c: 'xk', s: 'Y', sl: '<i>y</i>', a: 'Z', al: '<i>z</i>' }), K('sto', 'STO', { s: 'rcl', sl: 'RCL' }), K('mplus', 'M+', { s: 'mminus', sl: 'M−', a: 'M', al: 'M' }), K('fact', 'x!', { s: 'ran', sl: 'Ran#' }),
    K('optn', 'OPTN', { c: 'op2' }), K('integ', '∫' + BX, { s: 'der', sl: '<sup>d</sup>⁄<sub>dx</sub>' }), K('sum', 'Σ' + BX, { s: 'prod', sl: '∏' + BX }), K('hyp', 'hyp', { s: 'factor', sl: 'FACT' }), K('dms', '°′″', { s: 'dmsb', sl: '←°′″' }), K('eng', 'ENG', { s: 'engb', sl: '←ENG' })
  ];
  var NUM = [
    K('7', '7', { c: 'n' }), K('8', '8', { c: 'n' }), K('9', '9', { c: 'n' }), K('del', 'DEL', { c: 'dl', s: 'clr', sl: 'CLR', a: 'undo', al: 'UNDO' }), K('ac', 'AC', { c: 'dl' }),
    K('4', '4', { c: 'n' }), K('5', '5', { c: 'n' }), K('6', '6', { c: 'n' }), K('×', '×', { c: 'op', s: 'nPr', sl: 'nPr' }), K('÷', '÷', { c: 'op', s: 'nCr', sl: 'nCr', a: 'divR', al: '÷R' }),
    K('1', '1', { c: 'n' }), K('2', '2', { c: 'n' }), K('3', '3', { c: 'n' }), K('+', '+', { c: 'op' }), K('−', '−', { c: 'op' }),
    K('0', '0', { c: 'n' }), K('.', '', { c: 'n', s: 'rep', sl: '.<span class="kov">' + BX + '</span>', dot: 1 }), K('e10', '×10<sup>' + BX + '</sup>', { c: 'n sm', s: 'i', sl: '<i>i</i>' }), K('Ans', 'Ans', { c: 'n sm', s: 'preans', sl: 'PreAns' }), K('exe', '=', { c: 'eq', s: 'approx', sl: '≈' })
  ];
  var KEYS = {}; CTRL.concat(FUNC, NUM).forEach(function (k) { KEYS[k.id] = k; });
  var BASEKEY = { neg: 'HA', inv: 'HB', abs: 'HC', sin: 'HD', cos: 'HE', tan: 'HF' }; // hexadecimal digits in base-n
  function keyHtml(k) {
    var lab = T.key[k.id] || (k.id.length === 1 ? null : k.id), face = k.sep ? '<span class="sepf">' + esc(sepm()) + '</span>' : k.dot ? '<span class="dotf">' + esc(decm()) + '</span>' : k.l;
    // the SHIFT (orange) and ALPHA (purple) labels sit in the top corners of the key, so no row of space goes to them
    var small = (k.sl ? '<span class="ls" aria-hidden="true">' + k.sl + '</span>' : '') + (k.al ? '<span class="la" aria-hidden="true">' + k.al + '</span>' : '');
    return '<div class="lmc-k ' + (k.c || '') + '">' +
      '<button type="button" data-k="' + esc(k.id) + '"' + (lab ? ' aria-label="' + esc(lab) + '"' : '') + ' class="' + (k.s ? 'hs ' : '') + (k.a ? 'ha ' : '') + (small ? 'lb' : '') + '">' + small + '<span class="fm">' + face + '</span>' +
      (k.s ? '<span class="fs">' + k.sl + '</span>' : '') + (k.a ? '<span class="fa">' + k.al + '</span>' : '') + '</button></div>';
  }

  /* ---------------------------------------------------------------- pressing a key */
  var EDITS = { del: 1, ac: 1 };
  function snap() { var ed = S.view === 'cells' || S.view === 'prompt' ? S.line : S.ed; S.undo.push({ ed: ed, items: clone(ed.root) }); if (S.undo.length > 40) S.undo.shift(); }
  function undo() {
    for (var k = S.undo.length - 1; k >= 0; k--) {
      var u = S.undo[k], ed = S.view === 'cells' || S.view === 'prompt' ? S.line : S.ed;
      if (u.ed === ed) { S.undo.length = k; edSet(ed, u.items); if (S.view === 'result') S.view = 'edit'; return; }
    }
  }
  function press(id) {
    if (id === 'shift') { S.shift = !S.shift; S.alpha = false; return draw(); }
    if (id === 'alpha') { S.alpha = !S.alpha; S.shift = false; return draw(); }
    var k = KEYS[id], a = id;
    if (S.mode === 'base' && !S.shift && BASEKEY[id]) a = BASEKEY[id];
    else if (k && S.shift && k.s) a = k.s; else if (k && S.alpha && k.a) a = k.a;
    var sto = S.sto; S.sto = false; S.shift = false; S.alpha = false; S.flash = '';
    var before = S.view;
    try {
      var vn = sto ? (k && k.a && VARS[k.a] ? k.a : VARS[a] ? a : null) : null;
      if (vn) doSto(vn);
      else {
        if (a !== 'undo' && (EDITS[a] || !NOINS[a]) && (S.view === 'edit' || S.view === 'cells' || S.view === 'prompt')) snap();
        act(a);
      }
    } catch (e) {
      S.err = (e && e.lmc) || 'MATH'; if (!e || !e.lmc) { try { console.error(e); } catch (x) { /* */ } }
      S.back = before === 'error' ? S.back : before; S.view = 'error';
    }
    statCache = null;
    save(); draw();
  }
  var NOINS = { calc: 1, solve: 1, sd: 1, mixc: 1, sto: 1, rcl: 1, mplus: 1, mminus: 1, exe: 1, approx: 1, ac: 1, del: 1, left: 1, right: 1, up: 1, down: 1,
    optn: 1, hyp: 1, factor: 1, dmsb: 1, eng: 1, engb: 1, clr: 1, undo: 1, setup: 1, menu: 1 };
  function act(a) {
    if (a === 'menu') return openModes();
    if (a === 'setup') return openSetup();
    if (a === 'clr') return openClr();
    if (a === 'undo') return undo();
    if (a === 'hyp' && S.view !== 'menu') return openHyp();
    if (a === 'optn' && S.view !== 'menu' && S.view !== 'error') return openOptn();
    switch (S.view) {
      case 'menu': return menuKey(a);
      case 'error': return errorKey(a);
      case 'out': return outKey(a);
      case 'prompt': return promptKey(a);
      case 'cells': return cellsKey(a);
      default: return mainKey(a);
    }
  }
  var CONT = { '+': 1, '−': 1, '×': 1, '÷': 1, sq: 1, cube: 1, inv: 1, powt: 1, fact: 1, pct: 1, nCr: 1, nPr: 1, divR: 1, 'tok:·': 1, 'tok:and': 1, 'tok:or': 1, 'tok:xor': 1, 'tok:xnor': 1 };
  function toEdit(atEnd) { S.view = 'edit'; S.calcLoop = false; S.multi = null; var ed = S.ed; ed.row = ed.root; ed.i = atEnd ? ed.root.length : 0; }
  var EVALMODES = { comp: 1, cplx: 1, mat: 1, vct: 1, stat: 1 };
  function mainKey(a) {
    var ed = S.ed, m = S.mode;
    if (a === 'exe' || a === 'approx') {
      if (m === 'table') return tableNext();
      if (m === 'verify') return verifyExe();
      if (m === 'base') return baseExe();
      if (S.view === 'result' && S.multi) return multiNext(a === 'approx');
      if (S.view === 'result' && S.calcLoop) return startCalc();
      return compExe(a === 'approx');
    }
    if (a === 'calc' || a === 'solve') { if (!EVALMODES[m] || m === 'mat' || m === 'vct') return; return a === 'calc' ? startCalc() : startSolve(); }
    if (a === 'sd' || a === 'mixc' || a === 'dms' && S.view === 'result' || a === 'dmsb' || a === 'eng' || a === 'engb' || a === 'factor') {
      var r = S.res; if (S.view !== 'result' || !r || r.kind !== 'num') return;
      if (a === 'sd') { r.dms = false; r.eng = null; r.fact = null; var i = r.avail.indexOf(r.state); r.state = r.avail[(i + 1) % r.avail.length]; }
      else if (a === 'mixc') { r.mixed = !r.mixed; if (r.state !== 'ex' && r.avail.indexOf('ex') >= 0) r.state = 'ex'; }
      else if (a === 'dms') { if (!r.x.c && !r.x.pol) { r.dms = true; r.eng = null; r.fact = null; } }
      else if (a === 'dmsb') r.dms = false;
      else if (a === 'eng' || a === 'engb') { if (!r.x.c && !r.x.pol) { r.dms = false; r.fact = null; r.eng = r.eng === null ? 0 : r.eng + (a === 'eng' ? 1 : -1); } }
      else if (a === 'factor') { var n = isS(r.val) ? intOf(r.val) : null; if (n === null || n < 2n || n >= 10000000000n) throw err('MATH'); r.fact = factorize(n); r.dms = false; r.eng = null; }
      return;
    }
    if (a === 'ac') { edClear(ed); S.view = 'edit'; S.calcLoop = false; S.multi = null; S.hpos = -1; return; }
    if (a === 'up' || a === 'down') { // ▲▼ move inside fractions and limits; with nothing being typed they bring back earlier calculations
      if (S.view === 'edit' && edVert(ed, a === 'down' ? 1 : -1)) return;
      if (m === 'comp' && (S.view === 'result' || !ed.root.length)) histMove(a === 'up' ? -1 : 1);
      return;
    }
    if (a === 'left' || a === 'right') { if (S.view === 'result') return toEdit(a === 'left'); return a === 'left' ? edLeft(ed) : edRight(ed); }
    if (a === 'del') { if (S.view === 'result') return toEdit(true); return edDel(ed); }
    if (a === 'mplus' || a === 'mminus') { if (m === 'comp' || m === 'cplx') memAdd(a === 'mplus'); return; }
    if (a === 'sto') { if (m === 'comp' || m === 'cplx') S.sto = true; return; }
    if (a === 'rcl') return openVars();
    if (NOINS[a]) return;
    if (m === 'base' && !/^([0-9]|H[A-F])$/.test(a) && !{ '+': 1, '−': 1, '×': 1, '÷': 1, '(': 1, ')': 1, Ans: 1, neg: 1 }[a] && a.slice(0, 4) !== 'tok:') return;
    if (S.view === 'result') { S.view = 'edit'; S.calcLoop = false; S.multi = null; S.hpos = -1; edClear(ed); if (CONT[a]) edIns(ed, 'Ans'); }
    insertKey(ed, a);
  }
  function runStmt(row, dec) { // one statement; "A = …" stores into A
    var rel = splitRel(row);
    if (rel) {
      if (rel[1] !== '=' || rel[0].length !== 1 || !VARS[rel[0][0]]) throw err('SYNTAX');
      var r = evaluate(rel[2], env()); st.vars[rel[0][0]] = num1(r.v); return r;
    }
    return evaluate(row, env());
  }
  function compExe(dec) {
    var ed = S.ed; if (!ed.root.length) return;
    var stmts = splitTop(ed.root, ':');
    if (stmts.length > 1) { S.multi = { stmts: stmts, k: -1 }; return multiNext(dec); }
    if (splitRel(ed.root)) throw err('SYNTAX');
    var r = evaluate(ed.root, env());
    showValue(r.v, r.ctx, dec, ed.root);
  }
  function multiNext(dec) { // A=A+1:B=B×A — each = shows the next statement, then it starts again
    var m = S.multi; m.k = (m.k + 1) % m.stmts.length;
    var r = runStmt(m.stmts[m.k], dec);
    showValue(r.v, r.ctx, dec, null);
    S.multi = m; S.flash = (m.k + 1) + '/' + m.stmts.length;
  }
  function showValue(v, ctx, dec, row) {
    if (isM(v) || isV(v)) {
      var key = isM(v) ? 'mat' : 'vct'; st[key].Ans = v.a;
      outView({ title: isM(v) ? 'MatAns' : 'VctAns', grid: v, exact: true, back: function () { toEdit(true); } });
      return;
    }
    if (v.k === 'pair') {
      st.vars.X = v.a; st.vars.Y = v.b; setAns(v.a); // Pol stores r and θ, Rec stores x and y, in x and y
      S.res = { kind: 'pair', v: v, a: numOf(v.a, { root: true, pi: ctx.ang === 'R' }), b: numOf(v.b, { root: true, pi: ctx.ang === 'R' }) }; S.view = 'result'; S.calcLoop = false;
      return;
    }
    if (v.k === 'qr') { setAns(v.q); S.res = { kind: 'qr', v: v }; S.view = 'result'; S.calcLoop = false; return; }
    setAns(v); S.res = mkRes(v, ctx, dec);
    if (row && S.mode === 'comp') pushHist(row, v, ctx);
    S.view = 'result'; S.calcLoop = false;
    if (!S.multi || row) S.multi = row ? null : S.multi;
  }
  function verifyExe() {
    var rel = splitRel(S.ed.root); if (!rel || !rel[0].length || !rel[2].length) throw err('SYNTAX');
    var L = num1(evaluate(rel[0], env()).v), Rv = num1(evaluate(rel[2], env()).v), c;
    if (L.e && Rv.e) c = sgn(sub(L, Rv));
    else { var x = toF(L), y = toF(Rv); c = Math.abs(x - y) <= 1e-12 * Math.max(1, Math.abs(x), Math.abs(y)) ? 0 : x < y ? -1 : 1; }
    var ok = { '=': c === 0, '≠': c !== 0, '<': c < 0, '>': c > 0, '≤': c <= 0, '≥': c >= 0 }[rel[1]];
    S.res = { kind: 'bool', val: ok }; S.view = 'result';
  }
  function baseExe() {
    if (!S.ed.root.length) return;
    var a = intOf(isS(st.ans) ? st.ans : ZERO); if (a === null) a = isS(st.ans) ? BigInt(Math.trunc(toF(st.ans))) : 0n;
    var v = baseEval(S.ed.root, st.base, BigInt.asIntN(32, a));
    setAns(R(v)); S.res = { kind: 'base', v: v }; S.view = 'result';
  }
  function histMove(dir) {
    var h = st.hist; if (!h.length) return;
    if (S.view !== 'result' || S.hpos < 0) S.hpos = h.length - (dir < 0 ? 0 : 1);
    var p = Math.max(0, Math.min(h.length - 1, S.hpos + dir)); S.hpos = p;
    var e = h[p]; S.eds.comp = S.ed = newEd(clone(e.r));
    S.res = mkRes(e.v, { root: e.rt, pi: e.pi }); S.view = 'result'; S.calcLoop = false; S.multi = null;
  }
  function memAdd(plus) {
    var v;
    if (S.view === 'result' && S.res && S.res.kind === 'num') v = S.res.val;
    else { if (!S.ed.root.length) return; compExe(false); if (!S.res || S.res.kind !== 'num') return; v = S.res.val; }
    st.vars.M = num1(plus ? gadd(st.vars.M, v) : gsub(st.vars.M, v));
    S.flash = plus ? 'M+' : 'M−';
  }
  function doSto(name) {
    if ((S.mode !== 'comp' && S.mode !== 'cplx') || S.view === 'cells' || S.view === 'prompt' || S.view === 'menu' || S.view === 'out' || S.view === 'error') return;
    if (S.view !== 'result') { if (S.ed.root.length) compExe(false); else S.res = mkRes(st.ans, {}); S.view = 'result'; }
    if (!S.res || S.res.kind !== 'num') return;
    st.vars[name] = num1(S.res.val); S.flash = T.stoT + ' ' + varName(name);
  }
  function errorKey(a) {
    var b = S.back || 'edit';
    if (a === 'ac') {
      if (b === 'edit' || b === 'result') { edClear(S.ed); S.view = 'edit'; S.multi = null; return; }
      if (b === 'prompt' || b === 'cells') S.line = newEd();
      S.view = b === 'menu' ? 'edit' : b; return;
    }
    if (a === 'left' || a === 'right' || a === 'del') {
      if (b === 'edit' || b === 'result') return toEdit(true);
      S.view = b === 'menu' ? 'edit' : b;
    }
  }

  /* CALC and SOLVE */
  function startCalc() {
    var root = S.ed.root; if (!root.length) return;
    var stmts = splitTop(root, ':'), vs = [];
    stmts.forEach(function (sm) { var rel = splitRel(sm); varsIn(rel ? rel[2] : sm, vs); });
    S.pr = { kind: 'calc', list: vs, k: 0 };
    if (!vs.length) return calcFinish();
    S.line = newEd(); S.view = 'prompt';
  }
  function calcFinish() {
    var stmts = splitTop(S.ed.root, ':');
    if (stmts.length > 1) { S.multi = { stmts: stmts, k: -1 }; multiNext(false); S.calcLoop = false; return; }
    var r = runStmt(S.ed.root);
    showValue(r.v, r.ctx, false, null); S.calcLoop = true; S.multi = null;
  }
  function startSolve() {
    var root = S.ed.root; if (!root.length) return;
    var rel = splitRel(root); if (rel && rel[1] !== '=') throw err('SYNTAX');
    var vs = varsIn(root); if (!vs.length) throw err('VAR');
    var tg = vs.indexOf('X') >= 0 ? 'X' : vs[0];
    S.pr = { kind: 'solve', list: vs.filter(function (v) { return v !== tg; }).concat([tg]), k: 0, target: tg };
    S.line = newEd(); S.view = 'prompt';
  }
  function solveFinish() {
    var tg = S.pr.target, rel = splitRel(S.ed.root), L = rel ? rel[0] : S.ed.root, Rr = rel ? rel[2] : null;
    if (!L.length || (rel && !Rr.length)) throw err('SYNTAX');
    var vars = {}; Object.keys(st.vars).forEach(function (k) { vars[k] = st.vars[k]; });
    var flags = { pi: false }, e = env(); e.vars = vars; e.cplx = false;
    var f = function (x) { vars[tg] = F(x); var l = evaluate(L, e), r = Rr ? num1(evaluate(Rr, e).v) : ZERO; if (l.ctx.pi) flags.pi = true; return toF(sub(num1(l.v), r)); };
    var x0 = toF(st.vars[tg]);
    try { f(x0); } catch (ex) { if (ex.lmc === 'SYNTAX' || ex.lmc === 'DIM') throw ex; }
    var x = solveNum(f, x0); if (x === null) throw err('SOLVE');
    var res = 0; try { res = f(x); } catch (ex) { res = 0; }
    if (Math.abs(res) < 1e-12) res = 0;
    var xf = recog(x, { root: true, pi: flags.pi }), xn = { f: xf, v: x };
    st.vars[tg] = xf.k === 'q' ? R(xf.n, xf.d) : F(x);
    outView({ title: rr(S.ed.root, null, true), sm: true, lines: [{ lab: varHtml(tg), num: xn }, { lab: 'L−R', num: { f: { k: 'f', v: res }, v: res } }],
      on: function (k) { if (k === 'exe' || k === 'solve') { startSolve(); return true; } }, back: function () { toEdit(true); } });
  }
  function promptKey(a) {
    var L = S.line;
    if (a === 'exe') {
      var name = S.pr.list[S.pr.k];
      if (L.root.length) st.vars[name] = num1(evaluate(L.root, env()).v);
      S.line = newEd(); S.pr.k++;
      if (S.pr.k < S.pr.list.length) return;
      return S.pr.kind === 'calc' ? calcFinish() : solveFinish();
    }
    if (a === 'ac') { if (L.root.length) { S.line = newEd(); return; } return toEdit(true); }
    if (a === 'left') return edLeft(L);
    if (a === 'right') return edRight(L);
    if (a === 'del') return edDel(L);
    if (a === 'up' || a === 'down') { edVert(L, a === 'down' ? 1 : -1); return; }
    if (a === 'rcl') return openVars();
    if (NOINS[a]) return;
    insertKey(L, a);
  }

  /* menus */
  function openMenu(m, parent) {
    m.sel = 0; m.parent = parent || null;
    m.prevView = parent ? parent.prevView : (S.view === 'menu' && S.menu ? S.menu.prevView : S.view);
    S.menu = m; S.view = 'menu';
  }
  function closeMenu() { var m = S.menu; if (m && m.parent) { S.menu = m.parent; return; } S.view = (m && m.prevView) || 'edit'; S.menu = null; }
  function menuKey(a) {
    var m = S.menu, n = m.items.length;
    if (/^[0-9]$/.test(a)) { if (m.digit) return m.digit(Number(a)); var i = a === '0' ? 9 : Number(a) - 1; if (i < n) return pick(i); return; }
    if (a === 'up') { m.sel = (m.sel + n - 1) % n; return; }
    if (a === 'down') { m.sel = (m.sel + 1) % n; return; }
    if (a === 'exe') return pick(m.sel);
    if (a === 'ac' || a === 'left' || a === 'del') return closeMenu();
  }
  function pick(i) { // leave the menus first: the item opens a submenu (with this menu as parent), a mode, or inserts something
    var m = S.menu, it = m.items[i]; if (!it) return;
    S.view = m.prevView || 'edit'; S.menu = null;
    it.run(m);
  }
  function digitMenu(title, f, parent) { openMenu({ title: title, items: [], digit: function (n) { var m = S.menu; S.view = m.prevView || 'edit'; S.menu = null; f(n); } }, parent); }
  var MODES = ['comp', 'eqn', 'ineq', 'table', 'stat', 'dist', 'cplx', 'mat', 'vct', 'ratio', 'verify', 'base'];
  function openModes() {
    openMenu({ title: T.mode, items: MODES.map(function (m) {
      return { t: T.modes[m], run: function (pm) {
        if (m === 'eqn') return openEqnMenu(pm);
        if (m === 'ineq') return openIneqMenu(pm);
        if (m === 'stat') return openStatType(pm);
        if (m === 'dist') return openDistMenu(pm);
        if (m === 'ratio') return openRatioMenu(pm);
        setMode(m);
      } };
    }) });
  }
  function openEqnMenu(parent) {
    openMenu({ title: T.modes.eqn, items: [2, 3, 4].map(function (n) { return { t: T.sys(n), run: function () { eqnCells('sys', n); } }; })
      .concat([2, 3, 4].map(function (n) { return { t: T.poly(n), run: function () { eqnCells('poly', n); } }; })) }, parent);
  }
  function openIneqMenu(parent) {
    openMenu({ title: T.modes.ineq, items: [2, 3, 4].map(function (n) {
      return { t: T.ineq(n), run: function (m) {
        openMenu({ title: T.ineq(n), items: ['>', '<', '≥', '≤'].map(function (rel) { return { t: polyForm(n) + ' ' + esc(rel) + ' 0', html: true, run: function () { eqnCells('ineq', n, rel); } }; }) }, m);
      } };
    }) }, parent);
  }
  function setMode(m) {
    S.mode = m; S.calcLoop = false; S.multi = null; S.line = newEd(); S.undo = []; statCache = null;
    if (m === 'table') { S.ed = edFor('tf'); if (!S.ed.root.length && st.tf.length) edSet(S.ed, clone(st.tf)); S.view = 'edit'; return; }
    S.ed = edFor(m); S.res = null; S.view = 'edit'; toEdit(true);
  }
  function onOff(b) { return b ? T.on : T.off; }
  function openSetup() {
    var s = st.setup, fmt = s.sci > 0 ? 'Sci ' + (s.sci % 10) : s.fix >= 0 ? 'Fix ' + s.fix : s.norm === 1 ? T.norm1 : T.norm2;
    var tog = function (k) { return function () { s[k] = !s[k]; if (k === 'freq' && S.mode === 'stat' && (S.view === 'cells' || S.view === 'out')) return statCells(); openSetup(); }; };
    var choose = function (title, opts, k) { return function (m) { openMenu({ title: title, items: Object.keys(opts).map(function (v) { return { t: opts[v], run: function () { s[k] = v; if (k === 'io' && S.res && S.res.kind === 'num') S.res = mkRes(S.res.val, S.res.ctx); } }; }) }, m); }; };
    openMenu({ title: T.setup, items: [
      { t: T.ioT + ': ' + T.io[s.io], run: choose(T.ioT, T.io, 'io') },
      { t: T.angT + ': ' + T.ang[s.ang], run: choose(T.angT, T.ang, 'ang') },
      { t: T.fmtT + ': ' + fmt, run: function (m) {
        openMenu({ title: T.fmtT, items: [
          { t: 'Fix', run: function (m2) { digitMenu(T.fixT, function (n) { s.fix = n; s.sci = 0; }, m2); } },
          { t: 'Sci', run: function (m2) { digitMenu(T.sciT, function (n) { s.sci = n || 10; s.fix = -1; }, m2); } },
          { t: T.norm1, run: function () { s.norm = 1; s.fix = -1; s.sci = 0; } },
          { t: T.norm2, run: function () { s.norm = 2; s.fix = -1; s.sci = 0; } }
        ] }, m);
      } },
      { t: T.engT + ': ' + onOff(s.eng), run: tog('eng') },
      { t: T.fracT + ': ' + T.frac[s.mixed ? 1 : 0], run: tog('mixed') },
      { t: T.cplxT + ': ' + T.cplx[s.polar ? 1 : 0], run: tog('polar') },
      { t: T.freqT + ': ' + onOff(s.freq), run: tog('freq') },
      { t: T.tblT + ': ' + T.tbl[s.tg ? 1 : 0], run: tog('tg') },
      { t: T.dmT + ': ' + T.dm[s.dm], run: function () { s.dm = s.dm === 'comma' ? 'dot' : 'comma'; relabel(); openSetup(); } },
      { t: T.sepT + ': ' + onOff(s.sep), run: tog('sep') }
    ].concat(floating ? [
      { t: T.sizeT + ': ' + Math.round(SZ.z * 100) + '%', run: function (m) { openMenu({ title: T.sizeT, items: [0.8, 0.9, 1, 1.15, 1.3, 1.5].map(function (z) { return { t: Math.round(z * 100) + '%', run: function () { SZ.z = Math.min(z, zMax()); applySize(true); saveSize(); } }; }) }, m); } },
      { t: T.lenT + ': ' + (T.lens[String(SZ.lx)] || Math.round(SZ.lx) + ' px'), run: function (m) { openMenu({ title: T.lenT, items: Object.keys(T.lens).map(function (k) { return { t: T.lens[k], run: function () { SZ.lx = Number(k); applySize(true); saveSize(); } }; }) }, m); } }
    ] : []) });
  }
  function openClr() {
    openMenu({ title: T.clrT, items: [
      { t: T.clr1, run: function () { Object.keys(st.vars).forEach(function (k) { st.vars[k] = ZERO; }); st.ans = ZERO; st.preans = ZERO; S.flash = T.cleared; } },
      { t: T.clr2, run: function () { st.hist = []; S.hpos = -1; S.flash = T.cleared; } },
      { t: T.clr3, run: function () { st.stat.rows = []; if (S.mode === 'stat') statCells(); S.flash = T.cleared; } },
      { t: T.clr5, run: function () { st.mat = {}; st.vct = {}; S.flash = T.cleared; } },
      { t: T.clr4, run: function () { try { localStorage.removeItem(STORE); } catch (e) { /* */ } st = load(); S.coef = {}; S.eds = {}; S.res = null; relabel(); setMode('comp'); S.flash = T.cleared; } }
    ] });
  }
  function insFromMenu(a) { // put a token (or key action) into the line being typed
    if (S.view === 'cells' || S.view === 'prompt') return insertKey(S.line, a);
    if (S.view === 'out') toEdit(true);
    if (S.view === 'result') { S.view = 'edit'; S.calcLoop = false; S.multi = null; edClear(S.ed); if (CONT[a]) edIns(S.ed, 'Ans'); }
    if (S.view === 'edit') { snap(); insertKey(S.ed, a); }
  }
  function tokItems(list) { return list.map(function (p) { return { t: p[0], html: !!p[2], run: function () { insFromMenu(p[1]); } }; }); }
  function openVars() {
    openMenu({ title: T.vars, items: Object.keys(VARS).map(function (k) {
      return { t: '<span class="t">' + varHtml(k) + '</span> <span class="o">=</span> ' + rr(numItems(numOf(st.vars[k], { root: true }), true, fmtNow()), null, true), html: true, run: function () { insFromMenu(k); } };
    }) });
  }
  function openHyp() {
    openMenu({ title: T.hypT, items: tokItems([['sinh', 'tok:sinh('], ['cosh', 'tok:cosh('], ['tanh', 'tok:tanh('], ['sinh⁻¹', 'tok:asinh('], ['cosh⁻¹', 'tok:acosh('], ['tanh⁻¹', 'tok:atanh(']]) });
  }
  function compOptItems() {
    return [
      { t: T.constT + ' ▸', run: function (m) { openMenu({ title: T.constT, items: CONST.map(function (c, i) { return { t: '<span class="kc">' + c[0] + '</span> ' + esc(VI ? c[1] : c[2]), html: true, run: function () { insFromMenu('tok:K:' + i); } }; }) }, m); } },
      { t: T.convT + ' ▸', run: function (m) { openMenu({ title: T.convT, items: CONV.map(function (c, i) { return { t: c[0] + ' ▶ ' + c[1], run: function () { insFromMenu('tok:V:' + i); } }; }) }, m); } }
    ].concat(tokItems([['Pol(', 'tok:Pol('], ['Rec(', 'tok:Rec('], ['Int(', 'tok:Int('], ['Intg(', 'tok:Intg('], ['Rnd(', 'tok:Rnd('], ['RanInt#(', 'tok:RanInt#(']]), [
      { t: T.angU, run: function (m) { openMenu({ title: T.angU.replace(' ▸', ''), items: tokItems([['° (' + T.ang.D + ')', 'tok:U:D'], ['ʳ (' + T.ang.R + ')', 'tok:U:R'], ['ᵍ (' + T.ang.G + ')', 'tok:U:G']]) }, m); } },
      { t: T.engS, run: function (m) { openMenu({ title: T.engS.replace(' ▸', ''), items: tokItems(Object.keys(ENGS).sort(function (x, y) { return ENGS[y] - ENGS[x]; }).map(function (k) { return [k + '  (10^' + ENGS[k] + ')', 'tok:G:' + k]; })) }, m); } },
      { t: T.repT, run: function () { insFromMenu('rep'); } },
      { t: T.mixT, run: function () { insFromMenu('mixf'); } }
    ]);
  }
  function openOptn() {
    var m = S.mode, items;
    if (m === 'cplx') items = tokItems([['<i>i</i>', 'i', 1], ['∠', 'tok:∠'], ['Arg(', 'tok:Arg('], ['Conjg(', 'tok:Conjg('], ['ReP(', 'tok:ReP('], ['ImP(', 'tok:ImP(']]).concat([
      { t: T.toPol, run: function () { if (S.view === 'result' && S.res && S.res.kind === 'num') setForms(S.res, true); } },
      { t: T.toRect, run: function () { if (S.view === 'result' && S.res && S.res.kind === 'num') setForms(S.res, false); } }
    ], compOptItems());
    else if (m === 'base') items = ['DEC', 'HEX', 'BIN', 'OCT'].map(function (b) { return { t: b, run: function () { st.base = b; } }; })
      .concat(tokItems([['d (DEC)', 'tok:P:d'], ['h (HEX)', 'tok:P:h'], ['b (BIN)', 'tok:P:b'], ['o (OCT)', 'tok:P:o'], ['and', 'tok:and'], ['or', 'tok:or'], ['xor', 'tok:xor'], ['xnor', 'tok:xnor'], ['Not(', 'tok:Not('], ['Neg(', 'tok:Neg(']]));
    else if (m === 'mat') items = [{ t: T.matDef, run: function (pm) { pickMat('mat', false, pm); } }, { t: T.matEdit, run: function (pm) { pickMat('mat', true, pm); } }]
      .concat(tokItems([['MatA', 'tok:MatA'], ['MatB', 'tok:MatB'], ['MatC', 'tok:MatC'], ['MatD', 'tok:MatD'], ['MatAns', 'tok:MatAns'], ['det(', 'tok:det('], ['Trn(', 'tok:Trn('], ['Identity(', 'tok:Identity('], ['Ref(', 'tok:Ref('], ['Rref(', 'tok:Rref(']]));
    else if (m === 'vct') items = [{ t: T.vctDef, run: function (pm) { pickMat('vct', false, pm); } }, { t: T.vctEdit, run: function (pm) { pickMat('vct', true, pm); } }]
      .concat(tokItems([['VctA', 'tok:VctA'], ['VctB', 'tok:VctB'], ['VctC', 'tok:VctC'], ['VctD', 'tok:VctD'], ['VctAns', 'tok:VctAns'], [T.dot, 'tok:·'], ['Angle(', 'tok:Angle('], ['UnitV(', 'tok:UnitV(']]));
    else if (m === 'stat') items = statOptItems();
    else if (m === 'verify') items = tokItems([['=', 'eq'], ['≠', 'tok:≠'], ['>', 'tok:>'], ['<', 'tok:<'], ['≥', 'tok:≥'], ['≤', 'tok:≤']]).concat(compOptItems());
    else if (m === 'eqn') return openEqnMenu();
    else if (m === 'ineq') return openIneqMenu();
    else if (m === 'dist') return openDistMenu();
    else if (m === 'ratio') return openRatioMenu();
    else items = compOptItems();
    openMenu({ title: T.optT, items: items });
  }

  /* cells: coefficients, matrices, the range of a table, statistics data, parameters */
  var LET = ['a', 'b', 'c', 'd', 'e'], UNK = ['x', 'y', 'z', 't'];
  function sup(n) { return n > 1 ? '<sup>' + n + '</sup>' : ''; }
  function polyForm(n) { var h = ''; for (var i = 0; i <= n; i++) h += (i ? ' + ' : '') + '<i>' + LET[i] + '</i>' + (n - i > 0 ? '<i>x</i>' + sup(n - i) : ''); return h; }
  function zeros(r, c) { var m = []; for (var i = 0; i < r; i++) { m.push([]); for (var j = 0; j < c; j++) m[i].push(ZERO); } return m; }
  function eqnCells(kind, n, rel) {
    S.mode = kind === 'ineq' ? 'ineq' : 'eqn';
    var key = kind + n, rows = kind === 'sys' ? n : 1, cols = n + 1;
    var M = S.coef[key] || (S.coef[key] = zeros(rows, cols));
    var title = kind === 'sys'
      ? UNK.slice(0, n).map(function (u, i) { return '<i>' + LET[i] + '</i><i>' + u + '</i>'; }).join(' + ') + ' = <i>' + LET[n] + '</i>'
      : polyForm(n) + (kind === 'ineq' ? ' ' + esc(rel) + ' 0' : ' = 0');
    S.cells = {
      title: title, heads: LET.slice(0, cols), sel: [0, 0], next: 'right', go: T.go, hint: T.hintCells,
      rows: function () { return rows; },
      rowLab: function (r) { return rows > 1 ? String(r + 1) : ''; },
      lab: function (r, c) { return '<i>' + LET[c] + '</i>' + (rows > 1 ? '<sub>' + (r + 1) + '</sub>' : ''); },
      get: function (r, c) { return M[r][c]; },
      set: function (r, c, v) { M[r][c] = num1(v); },
      onAC: function () { S.coef[key] = M = zeros(rows, cols); },
      onExe: function () {
        if (kind === 'sys') return showSys(M, n);
        if (kind === 'poly') return showPoly(M[0], n);
        return showIneq(M[0], rel);
      }
    };
    S.line = newEd(); S.view = 'cells';
  }
  function pickMat(kind, edit, parent) {
    var store = st[kind], pre = kind === 'mat' ? 'Mat' : 'Vct';
    openMenu({ title: edit ? (kind === 'mat' ? T.matEdit : T.vctEdit) : (kind === 'mat' ? T.matDef : T.vctDef), items: ['A', 'B', 'C', 'D'].map(function (nm) {
      var m = store[nm], dim = m ? (kind === 'mat' ? m.length + '×' + m[0].length : m.length + 'D') : T.undef;
      return { t: pre + nm + '  (' + dim + ')', run: function (pm) { if (edit && m) return matCells(kind, nm); chooseDim(kind, nm, pm); } };
    }) }, parent);
  }
  function chooseDim(kind, nm, parent) {
    if (kind === 'vct') return openMenu({ title: T.dimT, items: [2, 3].map(function (n) { return { t: T.dims(n), run: function () { st.vct[nm] = zeros(1, n)[0]; matCells(kind, nm); } }; }) }, parent);
    openMenu({ title: T.rowsT, items: [1, 2, 3, 4].map(function (r) {
      return { t: T.rows(r), run: function (m2) { openMenu({ title: T.colsT, items: [1, 2, 3, 4].map(function (c) { return { t: T.cols(c), run: function () { st.mat[nm] = zeros(r, c); matCells(kind, nm); } }; }) }, m2); } };
    }) }, parent);
  }
  function matCells(kind, nm) {
    S.mode = kind;
    var isMat = kind === 'mat', get = function () { return isMat ? st.mat[nm] : [st.vct[nm]]; }, M = get();
    S.cells = {
      title: (isMat ? 'Mat' : 'Vct') + nm, heads: M[0].map(function (x, j) { return String(j + 1); }), sel: [0, 0], next: 'right', go: T.done, hint: T.hintCells, mat: true,
      rows: function () { return get().length; }, rowLab: function (r) { return isMat ? String(r + 1) : ''; },
      lab: function (r, c) { return (isMat ? 'Mat' : 'Vct') + nm + '<sub>' + (isMat ? (r + 1) + '' + (c + 1) : (c + 1)) + '</sub>'; },
      get: function (r, c) { return get()[r][c]; }, set: function (r, c, v) { get()[r][c] = num1(v); },
      onAC: function () { setMode(kind); }, onExe: function () { setMode(kind); }
    };
    S.line = newEd(); S.view = 'cells';
  }
  function openStatType(parent) {
    openMenu({ title: T.stypeT, items: STYPES.map(function (t) { return { t: T.stypes[t], run: function () { st.stat.type = t; statCache = null; statCells(); } }; }) }, parent);
  }
  function statCells() {
    S.mode = 'stat';
    var fq = st.setup.freq, two = st.stat.type !== '1', cols = ['x'].concat(two ? ['y'] : [], fq ? [T.freqH] : []);
    var colIx = function (c) { return c === 0 ? 0 : two && c === 1 ? 1 : 2; }; // shown column → [x, y, freq]
    var rows = st.stat.rows;
    S.cells = {
      title: T.stypes[st.stat.type], heads: cols, sel: [Math.min(rows.length, (S.cells && S.cells.stat && S.cells.sel[0]) || 0), 0], next: 'down', go: T.calcGo, hint: T.hintStat, stat: true, freqBtn: true,
      rows: function () { return rows.length + 1; },
      rowLab: function (r) { return String(r + 1); },
      lab: function (r, c) { var k = colIx(c); return (k === 2 ? T.freqH : '<i>' + (k ? 'y' : 'x') + '</i>') + '<sub>' + (r + 1) + '</sub>'; },
      get: function (r, c) { return r < rows.length ? rows[r][colIx(c)] : null; },
      set: function (r, c, v) {
        var k = colIx(c); v = num1(v); if (k === 2 && sgn(v) < 0) throw err('MATH');
        if (r < rows.length) rows[r][k] = v; else { var p = [ZERO, ZERO, ONE]; p[k] = v; rows.push(p); }
        statCache = null;
      },
      onDel: function (r) { if (r < rows.length) rows.splice(r, 1); statCache = null; },
      onExe: function () { showStats(); }
    };
    S.line = newEd(); S.view = 'cells';
  }
  function statOptItems() {
    var two = st.stat.type !== '1', V = function (list) { return tokItems(list.map(function (k) { return [SNAME[k], 'tok:S:' + k, 1]; })); };
    var items = [
      { t: T.sData, run: function () { statCells(); } }, { t: T.sRes, run: function () { showStats(); } }, { t: T.sType, run: function (m) { openStatType(m); } },
      { t: T.sSum, run: function (m) { openMenu({ title: T.sSum.replace(' ▸', ''), items: V(two ? ['sx', 'sx2', 'sy', 'sy2', 'sxy', 'sx3', 'sx2y', 'sx4'] : ['sx', 'sx2']) }, m); } },
      { t: T.sVar, run: function (m) { openMenu({ title: T.sVar.replace(' ▸', ''), items: V(two ? ['n', 'mean', 'sd', 's', 'meany', 'sdy', 'sy_'] : ['n', 'mean', 'sd', 's']) }, m); } },
      { t: T.sMin, run: function (m) { openMenu({ title: T.sMin.replace(' ▸', ''), items: V(two ? ['min', 'max', 'miny', 'maxy'] : ['min', 'q1', 'me', 'q3', 'max']) }, m); } }
    ];
    if (two) items.push({ t: T.sReg, run: function (m) {
      var q = st.stat.type === 'quad';
      openMenu({ title: T.sReg.replace(' ▸', ''), items: V(q ? ['a', 'b', 'c'] : ['a', 'b', 'r']).concat(tokItems(q ? [['x̂₁(', 'tok:x̂₁('], ['x̂₂(', 'tok:x̂₂('], ['ŷ(', 'tok:ŷ(']] : [['x̂(', 'tok:x̂('], ['ŷ(', 'tok:ŷ(']])) }, m);
    } });
    return items;
  }
  var DPAR = { npd: [['x', 'x', '0'], ['s', 'σ', '1'], ['mu', 'μ', '0']], ncd: [['lo', 'lo', '0'], ['hi', 'hi', '1'], ['s', 'σ', '1'], ['mu', 'μ', '0']], inv: [['area', 'area', '0.5'], ['s', 'σ', '1'], ['mu', 'μ', '0']],
    bpd: [['x', 'x', '0'], ['n', 'N', '10'], ['p', 'p', '0.5']], bcd: [['x', 'x', '0'], ['n', 'N', '10'], ['p', 'p', '0.5']], ppd: [['x', 'x', '0'], ['lam', 'λ', '1']], pcd: [['x', 'x', '0'], ['lam', 'λ', '1']] };
  function parLab(p) { return p[1] === 'lo' ? T.dlo : p[1] === 'hi' ? T.dhi : p[1] === 'area' ? T.darea : p[1] === 'x' ? '<i>x</i>' : p[1]; }
  function openDistMenu(parent) { openMenu({ title: T.dtypeT, items: DTYPES.map(function (t) { return { t: T.dtypes[t], run: function () { distCells(t); } }; }) }, parent); }
  function distCells(type) {
    S.mode = 'dist';
    var ps = DPAR[type], vals = S.distP[type] || (S.distP[type] = ps.map(function (p) { return decR(p[2]); }));
    S.cells = {
      title: T.dtypes[type], heads: [''], sel: [0, 0], next: 'down', go: T.calcGo, hint: T.hintCells, narrow: true,
      rows: function () { return ps.length; }, rowLab: function (r) { return parLab(ps[r]); }, lab: function (r) { return parLab(ps[r]); },
      get: function (r) { return vals[r]; }, set: function (r, c, v) { vals[r] = num1(v); },
      onExe: function () {
        var P = {}; ps.forEach(function (p, i) { P[p[0]] = toF(vals[i]); });
        var v = dist(type, P), x = F(v); setAns(x);
        outView({ title: T.dtypes[type], exact: false, lines: [{ lab: type === 'inv' ? '<i>x</i>' : '<i>p</i>', num: numOf(x, {}) }], back: function () { S.view = 'cells'; S.line = newEd(); } });
      }
    };
    S.line = newEd(); S.view = 'cells';
  }
  function openRatioMenu(parent) {
    openMenu({ title: T.ratioT, items: [['A : B = X : D', 'D'], ['A : B = C : X', 'C']].map(function (p) { return { t: p[0], run: function () { ratioCells(p[1]); } }; }) }, parent);
  }
  function ratioCells(kind) {
    S.mode = 'ratio';
    var labs = ['A', 'B', kind], vals = S.ratio[kind] || (S.ratio[kind] = [ONE, ONE, ONE]);
    S.cells = {
      title: kind === 'D' ? 'A : B = X : D' : 'A : B = C : X', heads: [''], sel: [0, 0], next: 'down', go: T.calcGo, hint: T.hintCells, narrow: true,
      rows: function () { return 3; }, rowLab: function (r) { return labs[r]; }, lab: function (r) { return labs[r]; },
      get: function (r) { return vals[r]; }, set: function (r, c, v) { vals[r] = num1(v); },
      onExe: function () {
        var x = kind === 'D' ? div(mul(vals[0], vals[2]), vals[1]) : div(mul(vals[1], vals[2]), vals[0]); setAns(x);
        outView({ title: S.cells.title, lines: [{ lab: 'X', num: numOf(x, {}) }], back: function () { S.view = 'cells'; S.line = newEd(); } });
      }
    };
    S.line = newEd(); S.view = 'cells';
  }
  function tableNext() {
    if (S.ed === S.eds.tf) {
      if (!S.ed.root.length) return;
      if (splitRel(S.ed.root)) throw err('SYNTAX');
      st.tf = clone(S.ed.root);
      if (st.setup.tg) { S.ed = edFor('tg'); if (!S.ed.root.length && st.tg.length) edSet(S.ed, clone(st.tg)); S.view = 'edit'; return; }
      st.tg = st.tg || [];
      return tableRange();
    }
    if (splitRel(S.ed.root)) throw err('SYNTAX');
    st.tg = clone(S.ed.root);
    tableRange();
  }
  function tableRange() {
    var labs = [T.start, T.end, T.step], two = st.setup.tg && st.tg.length;
    S.cells = {
      title: '<i>f</i>(<i>x</i>) = ' + rr(st.tf, null, true) + (two ? ' ; <i>g</i>(<i>x</i>) = ' + rr(st.tg, null, true) : ''), heads: [''], sel: [0, 0], next: 'down', go: T.tblGo, hint: '', narrow: true,
      rows: function () { return 3; }, rowLab: function (r) { return labs[r]; }, lab: function (r) { return labs[r]; },
      get: function (r) { return st.tr[r]; }, set: function (r, c, v) { st.tr[r] = num1(v); },
      onAC: function () { S.ed = edFor('tf'); S.view = 'edit'; },
      onExe: function () { showTable(); }
    };
    S.line = newEd(); S.view = 'cells';
  }
  function moveSel(C, dir) {
    var r = C.sel[0], c = C.sel[1], R0 = C.rows(), cols = C.heads.length;
    if (dir === 'next') dir = C.next;
    if (dir === 'right') { if (c < cols - 1) c++; else if (C.next === 'right') { c = 0; r = (r + 1) % R0; } }
    else if (dir === 'left') { if (c > 0) c--; }
    else if (dir === 'down') { if (r < R0 - 1) r++; }
    else if (dir === 'up') { if (r > 0) r--; }
    C.sel = [r, c];
  }
  function cellsKey(a) {
    var C = S.cells, L = S.line;
    var commit = function () { var v = evaluate(L.root, env()).v; C.set(C.sel[0], C.sel[1], v); S.line = newEd(); };
    if (a === 'exe') { if (L.root.length) { commit(); return moveSel(C, 'next'); } return C.onExe(); }
    if (a === 'ac') { if (L.root.length) { S.line = newEd(); return; } if (C.onAC) C.onAC(); return; }
    if (a === 'del') { if (L.root.length) return edDel(L); if (C.onDel) C.onDel(C.sel[0]); return; }
    if (a === 'left' || a === 'right' || a === 'up' || a === 'down') {
      if (L.root.length && (a === 'left' || a === 'right')) return a === 'left' ? edLeft(L) : edRight(L);
      if (L.root.length && edVert(L, a === 'down' ? 1 : -1)) return;
      if (L.root.length) commit();
      return moveSel(C, a);
    }
    if (a === 'rcl') return openVars();
    if (NOINS[a]) return;
    insertKey(L, a);
  }

  /* results of the other modes */
  function line(lab, num) { return { lab: lab, num: num }; }
  function outView(o) { o.exact = o.exact !== false; S.out = o; S.view = 'out'; }
  function backToCells() { S.view = 'cells'; S.line = newEd(); }
  function showSys(M, n) {
    var r = solveSys(M, n), lines = [];
    if (r.none) lines.push({ text: T.noSol }); else if (r.all) lines.push({ text: T.allSol });
    else r.x.forEach(function (v, i) { lines.push(line('<i>' + UNK[i] + '</i>', numOf(v))); });
    outView({ title: T.solT, lines: lines, back: backToCells });
  }
  function showPoly(cs, n) {
    var r = solvePoly(cs), lines = [];
    if (r.none) lines.push({ text: T.noSol }); else if (r.all) lines.push({ text: T.allSol });
    else {
      var rs = r.roots;
      rs.forEach(function (x, i) { lines.push(line('<i>x</i>' + (rs.length > 1 ? '<sub>' + (i + 1) + '</sub>' : ''), x)); });
      if (n === 2 && !isZ(cs[0])) { // vertex: grade 10 quadratic functions
        var a = cs[0], b = cs[1], c = cs[2], xv = div(neg(b), mul(TWO, a)), yv = sub(c, div(mul(b, b), mul(R(4n), a)));
        lines.push({ sub: T.vertex });
        lines.push(line('<i>x</i>', numOf(xv)));
        lines.push(line('<i>y</i> <small>(' + (sgn(a) > 0 ? T.min : T.maxv) + ')</small>', numOf(yv)));
      }
    }
    outView({ title: T.solT, lines: lines, back: backToCells });
  }
  function showIneq(cs, rel) {
    var r = solveIneq(cs, rel), lines = [];
    if (r.none) lines.push({ text: T.noSol });
    else if (r.all) lines.push({ text: T.allX });
    else {
      var lt = function (inc) { return inc ? '≤' : '<'; };
      r.pieces.forEach(function (p, i) {
        lines.push({ items: function (ex) {
          var it = i ? [' ' + T.or + ' '] : [], o = fmtNow();
          var N = function (b) { return numItems(b.r, ex, o); };
          if (p.pt) return it.concat(['x', '='], N(p.lo));
          if (!p.lo) return it.concat(['x', lt(p.hi.inc)], N(p.hi));
          if (!p.hi) return it.concat(['x', p.lo.inc ? '≥' : '>'], N(p.lo));
          return it.concat(N(p.lo), [lt(p.lo.inc), 'x', lt(p.hi.inc)], N(p.hi));
        } });
      });
    }
    outView({ title: T.resT, lines: lines, back: backToCells });
  }
  function showStats() {
    var t = st.stat.type, L = T.st, lines = [];
    var add1 = function (lab, desc, v, c) { if (v) lines.push(line(lab + (desc ? ' <small>' + desc + '</small>' : ''), numOf(v, c))); };
    if (t === '1') {
      var o = statCalc(st.stat.rows.map(function (p) { return [p[0], p[2]]; })), c = o.ctx;
      add1('n', L.n, o.n, c); add1('<i>x̄</i>', L.mean, o.mean, c); add1('Σ<i>x</i>', '', o.sx, c); add1('Σ<i>x</i>²', '', o.sx2, c);
      add1('σ²', L.v, o.v, c); add1('σ<sub>x</sub>', L.sd, o.sd, c); add1('s²', L.s2, o.s2, c); add1('s<sub>x</sub>', L.s, o.s, c);
      add1('min', '', o.min, c); add1('Q<sub>1</sub>', L.q1, o.q1, c); add1('M<sub>e</sub>', L.me, o.me, c); add1('Q<sub>3</sub>', L.q3, o.q3, c); add1('max', '', o.max, c);
      add1('R', L.range, o.range, c); add1('Δ<sub>Q</sub>', L.iqr, o.iqr, c);
      if (o.mode.length <= 6) lines.push({ lab: L.mode, items: function (ex) { var it = []; o.mode.forEach(function (m, i) { if (i) it.push(';'); it = it.concat(numItems(numOf(m, c), ex, fmtNow())); }); return it; } });
    } else {
      var q = statCalc2(st.stat.rows, t), c2 = q.ctx;
      lines.push({ sub: T.regT + ': ' + T.stypes[t] });
      add1('<i>a</i>', '', q.a, c2); add1('<i>b</i>', '', q.b, c2); add1('<i>c</i>', '', q.c, c2); add1('<i>r</i>', L.r, q.r, c2);
      lines.push({ sub: T.statT });
      add1('n', L.n, q.n, c2); add1('<i>x̄</i>', '', q.mean, c2); add1('σ<sub>x</sub>', '', q.sd, c2); add1('s<sub>x</sub>', '', q.s, c2);
      add1('<i>ȳ</i>', '', q.meany, c2); add1('σ<sub>y</sub>', '', q.sdy, c2); add1('s<sub>y</sub>', '', q.sy_, c2);
      add1('Σ<i>x</i>', '', q.sx, c2); add1('Σ<i>x</i>²', '', q.sx2, c2); add1('Σ<i>y</i>', '', q.sy, c2); add1('Σ<i>y</i>²', '', q.sy2, c2); add1('Σ<i>xy</i>', '', q.sxy, c2);
      add1('min(<i>x</i>)', '', q.min, c2); add1('max(<i>x</i>)', '', q.max, c2); add1('min(<i>y</i>)', '', q.miny, c2); add1('max(<i>y</i>)', '', q.maxy, c2);
    }
    outView({ title: T.statT, lines: lines, exact: false, back: function () { S.ed = edFor('stat'); S.view = 'edit'; toEdit(true); } });
  }
  function showTable() {
    var a = st.tr[0], b = st.tr[1], h = st.tr[2], two = st.setup.tg && st.tg.length > 0;
    if (isZ(h)) throw err('MATH');
    var cnt = toF(div(sub(b, a), h)); if (cnt < -1e-9) throw err('MATH');
    var n = Math.floor(cnt + 1e-9) + 1; if (n > 100) throw err('RANGE');
    var vars = {}; Object.keys(st.vars).forEach(function (k) { vars[k] = st.vars[k]; });
    var e = env(); e.vars = vars;
    var one = function (row, x) { try { vars.X = x; var r = evaluate(row, e); return numOf(num1(r.v), r.ctx); } catch (ex) { if (ex.lmc === 'SYNTAX') throw ex; return null; } };
    var rows = [];
    for (var i = 0; i < n; i++) { var x = add(a, mul(R(BigInt(i)), h)); rows.push([numOf(x), one(st.tf, x), two ? one(st.tg, x) : undefined]); }
    outView({ title: '<i>f</i>(<i>x</i>) = ' + rr(st.tf, null, true) + (two ? '<br><i>g</i>(<i>x</i>) = ' + rr(st.tg, null, true) : ''), table: rows, two: two, exact: false,
      back: function () { S.ed = edFor('tf'); S.view = 'edit'; }, on: function (k) { if (k === 'exe') { tableRange(); return true; } } });
  }
  function outKey(a) {
    var o = S.out;
    if (a === 'sd') { o.exact = !o.exact; return; }
    if (a === 'up' || a === 'down') { scrollBy(a === 'up' ? -1 : 1); return; }
    if (o.on && o.on(a) === true) return;
    if (a === 'ac' || a === 'exe' || a === 'left' || a === 'right' || a === 'del') return o.back();
  }

  /* ---------------------------------------------------------------- drawing */
  var root, scr, stEl, live, keysEl, helpEl, fab, floating = false, scrollReq = 0;
  function scrollBy(dir) { scrollReq += dir; }
  function relabel() { if (!root) return; root.querySelectorAll('.sepf').forEach(function (e) { e.textContent = sepm(); }); root.querySelectorAll('.dotf').forEach(function (e) { e.textContent = decm(); }); }
  function status() {
    var s = st.setup, h = '';
    if (S.shift) h += '<b class="on sh">S</b>';
    if (S.alpha) h += '<b class="on al">A</b>';
    if (S.sto) h += '<b class="on">STO</b>';
    h += '<b>' + s.ang + '</b><b>' + (s.io.charAt(0) === 'L' ? 'Line' : 'Math') + (s.io.charAt(1) === 'D' ? '▸Dec' : '') + '</b>';
    if (s.sci > 0) h += '<b>Sci' + (s.sci % 10) + '</b>'; else if (s.fix >= 0) h += '<b>Fix' + s.fix + '</b>'; else if (s.norm === 1) h += '<b>Norm1</b>';
    if (S.mode === 'cplx') h += '<b>' + (s.polar ? 'r∠θ' : 'a+bi') + '</b>';
    if (isS(st.vars.M) && !isZ(st.vars.M)) h += '<b>M</b>';
    if (S.multi && S.view === 'result') h += '<b>Disp</b>';
    return h + '<span class="md">' + esc(S.mode === 'base' ? st.base : T.short[S.mode]) + '</span>';
  }
  function lineHtml(L, placeholder) { return L.root.length ? rr(L.root, L, true) : '<i class="cu"></i>' + (placeholder || ''); }
  var HINT = { stat: 'hintStatCalc', mat: 'hintMat', vct: 'hintVct', verify: 'hintVerify', base: 'hintBase' };
  function gridHtml(v, exact) {
    var o = fmtNow(), rows = isM(v) ? v.a : [v.a];
    return '<table class="mg' + (isV(v) ? ' vg' : '') + '">' + rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + rr(numItems(numOf(x, { root: true }), exact, o), null, true) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  }
  function screen() {
    var v = S.view, h = '', say = '', o = fmtNow();
    if (v === 'edit') {
      var lab = S.mode === 'table' ? (S.ed === S.eds.tg ? '<i>g</i>(<i>x</i>) =' : '<i>f</i>(<i>x</i>) =') : '';
      var hint = S.mode === 'table' ? (S.ed === S.eds.tg ? T.hintTg : T.hintTf) : HINT[S.mode] ? T[HINT[S.mode]] : '';
      h = '<div class="xin">' + (lab ? '<span class="lb">' + lab + '</span>' : '') + rr(S.ed.root, S.ed, true) + '</div>' + (hint && !S.ed.root.length ? '<p class="hn">' + esc(hint) + '</p>' : '') + (S.flash ? '<p class="fl">' + esc(S.flash) + '</p>' : '');
    } else if (v === 'result') {
      var r = S.res, body;
      if (r.kind === 'pair') body = '<p class="ol"><span class="lb"><i>' + (r.v.la === 'r' ? 'r' : 'x') + '</i></span><span class="o">=</span><span class="ov">' + rr(numItems(r.a, true, o), null, true) + '</span></p><p class="ol"><span class="lb"><i>' + r.v.lb + '</i></span><span class="o">=</span><span class="ov">' + rr(numItems(r.b, true, o), null, true) + '</span></p>';
      else if (r.kind === 'qr') body = '<p class="ol"><span class="lb">Q</span><span class="o">=</span><span class="ov">' + rr(numItems(numOf(r.v.q), true, o), null, true) + '</span></p><p class="ol"><span class="lb">R</span><span class="o">=</span><span class="ov">' + rr(numItems(numOf(r.v.r), true, o), null, true) + '</span></p>';
      else { var it = resItems(r); body = '<div class="xout' + (r.kind === 'bool' ? ' bool' : '') + (r.kind === 'base' && st.base === 'BIN' ? ' bin' : '') + '">' + rr(it, null, true) + '</div>'; say = tx(it); }
      h = '<div class="rv"><div class="xin">' + rr(S.ed.root, null, true) + '</div>' + (S.flash ? '<p class="fl">' + esc(S.flash) + '</p>' : '') + body + '</div>';
    } else if (v === 'error') {
      h = '<div class="xerr"><b>' + esc(T.err[S.err] || T.err.MATH) + '</b><span>' + esc(T.errHint) + '</span></div>';
      say = T.err[S.err] || T.err.MATH;
    } else if (v === 'menu') {
      var m = S.menu;
      h = '<p class="mt">' + esc(m.title) + '</p>' + (m.digit ? '<p class="hn big">0 – 9</p>' : '<ol class="ml">' + m.items.map(function (x, i) {
        return '<li data-act="m:' + i + '"' + (i === m.sel ? ' class="on"' : '') + '><b>' + (i < 9 ? i + 1 : i === 9 ? 0 : '') + '</b><span>' + (x.html ? x.t : esc(x.t)) + '</span></li>';
      }).join('') + '</ol>');
      say = m.title;
    } else if (v === 'prompt') {
      var name = S.pr.list[S.pr.k], cur = numItems(numOf(st.vars[name], { root: true }), true, o);
      h = '<div class="xin sm">' + rr(S.ed.root, null, true) + '</div><div class="pl">' + (S.pr.kind === 'solve' && name === S.pr.target ? '<span class="lb2">' + esc(T.solveFor) + '</span>' : '') +
        '<span class="lb">' + varHtml(name) + ' =</span>' + lineHtml(S.line, S.line.root.length ? '' : '<span class="cv">' + rr(cur, null, true) + '</span>') + '</div>';
      say = varName(name) + ' =';
    } else if (v === 'cells') {
      var C = S.cells, R0 = C.rows(), cols = C.heads.length, g = '';
      g += '<tr><th></th>' + C.heads.map(function (x) { return '<th>' + (x.length === 1 && /[a-z]/.test(x) ? '<i>' + esc(x) + '</i>' : esc(x)) + '</th>'; }).join('') + '</tr>';
      for (var rr0 = 0; rr0 < R0; rr0++) {
        g += '<tr><th>' + C.rowLab(rr0) + '</th>';
        for (var c = 0; c < cols; c++) {
          var val = C.get(rr0, c), on = C.sel[0] === rr0 && C.sel[1] === c;
          g += '<td data-act="c:' + rr0 + ':' + c + '"' + (on ? ' class="on"' : '') + '>' + (val ? rr(numItems(numOf(val, { root: true }), true, o), null, true) : '') + '</td>';
        }
        g += '</tr>';
      }
      h = '<div class="ct"><span class="ctt">' + C.title + '</span>' + (C.freqBtn ? '<button type="button" class="chip" data-act="freq">' + esc(T.freqH) + ': ' + (st.setup.freq ? 'ON' : 'OFF') + '</button>' : '') +
        '<button type="button" class="chip go" data-act="go">' + esc(C.go) + '</button></div><table class="cg' + (C.narrow ? ' nw' : '') + '">' + g + '</table>' +
        '<div class="pl"><span class="lb">' + C.lab(C.sel[0], C.sel[1]) + ' =</span>' + lineHtml(S.line) + '</div>';
      say = C.hint;
    } else if (v === 'out') {
      var ob = S.out;
      h = '<div class="ot' + (ob.sm ? ' sm' : '') + '">' + ob.title + '</div>';
      if (ob.grid) h += gridHtml(ob.grid, ob.exact);
      else if (ob.table) {
        h += '<table class="tt"><tr><th><i>x</i></th><th><i>f</i>(<i>x</i>)</th>' + (ob.two ? '<th><i>g</i>(<i>x</i>)</th>' : '') + '</tr>' + ob.table.map(function (p) {
          var cell = function (q) { return '<td>' + (q ? rr(numItems(q, ob.exact, o), null, true) : 'ERROR') + '</td>'; };
          return '<tr><td>' + rr(numItems(p[0], ob.exact, o), null, true) + '</td>' + cell(p[1]) + (ob.two ? cell(p[2]) : '') + '</tr>';
        }).join('') + '</table>';
      } else {
        h += ob.lines.map(function (l) {
          if (l.sub) return '<p class="os">' + esc(l.sub) + '</p>';
          if (l.text) return '<p class="ol tx">' + esc(l.text) + '</p>';
          var items = l.items ? l.items(ob.exact) : numItems(l.num, ob.exact, o);
          return '<p class="ol">' + (l.lab ? '<span class="lb">' + l.lab + '</span><span class="o">=</span>' : '') + '<span class="ov">' + rr(items, null, true) + '</span></p>';
        }).join('');
        say = ob.lines.map(function (l) { return l.text || l.sub || ((l.lab || '').replace(/<[^>]+>/g, '') + ' = ' + tx(l.items ? l.items(ob.exact) : numItems(l.num, ob.exact, o))); }).join('; ');
      }
    }
    return { h: h, say: say };
  }
  function draw() {
    if (!root) return;
    root.classList.toggle('sh', S.shift);
    root.classList.toggle('al', S.alpha);
    root.classList.toggle('bm', S.mode === 'base');
    stEl.innerHTML = status();
    var keep = scr.scrollTop, same = scr.getAttribute('data-v') === S.view + S.mode, x = screen();
    scr.innerHTML = x.h; scr.setAttribute('data-v', S.view + S.mode);
    if (same && (S.view === 'out' || S.view === 'menu' || S.view === 'cells')) scr.scrollTop = keep; else scr.scrollTop = S.view === 'result' ? scr.scrollHeight : 0; // the answer stays in sight
    if (scrollReq) { scr.scrollTop += scrollReq * 34; scrollReq = 0; }
    var on = scr.querySelector('.ml .on, .cg .on');
    if (on) {
      var a = on.getBoundingClientRect(), b = scr.getBoundingClientRect(), pl = scr.querySelector('.pl'), bot = b.bottom - (pl ? pl.offsetHeight : 0);
      var zz = floating ? SZ.z : 1;
      if (a.top < b.top + 2) scr.scrollTop -= (b.top + 2 - a.top) / zz; else if (a.bottom > bot) scr.scrollTop += (a.bottom - bot + 2) / zz;
      if (a.left < b.left) scr.scrollLeft -= (b.left - a.left + 4) / zz; else if (a.right > b.right) scr.scrollLeft += (a.right - b.right + 4) / zz;
    }
    scr.querySelectorAll('.xin, .pl').forEach(function (box) { // keep the cursor in sight on long lines
      var cu = box.querySelector('.cu'); if (!cu) { box.scrollLeft = box.scrollWidth; return; }
      var c = cu.getBoundingClientRect(), r = box.getBoundingClientRect();
      var z2 = floating ? SZ.z : 1;
      if (c.right > r.right - 6) box.scrollLeft += (c.right - r.right + 16) / z2; else if (c.left < r.left + 6) box.scrollLeft -= (r.left - c.left + 16) / z2;
    });
    if (x.say && live.textContent !== x.say) live.textContent = x.say;
  }
  function onScreenTap(e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var a = el.getAttribute('data-act'), m, before = S.view;
    try {
      if ((m = /^m:(\d+)$/.exec(a)) && S.view === 'menu') pick(Number(m[1]));
      else if ((m = /^c:(\d+):(\d+)$/.exec(a)) && S.view === 'cells') {
        if (S.line.root.length) { var v = evaluate(S.line.root, env()).v; S.cells.set(S.cells.sel[0], S.cells.sel[1], v); S.line = newEd(); }
        S.cells.sel = [Number(m[1]), Math.min(Number(m[2]), S.cells.heads.length - 1)];
      } else if (a === 'freq') { st.setup.freq = !st.setup.freq; statCells(); }
      else if (a === 'go' && S.view === 'cells') { if (S.line.root.length) cellsKey('exe'); else S.cells.onExe(); }
    } catch (ex) { S.err = ex.lmc || 'MATH'; S.back = before; S.view = 'error'; }
    statCache = null;
    save(); draw();
  }

  /* ---------------------------------------------------------------- building the calculator */
  var CSS = [
    '.lmc-fab{position:fixed;right:14px;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:26;width:52px;height:52px;padding:0;border-radius:50%;border:2px solid #2B2A33;background:#FFD43B;color:#2B2A33;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 3px 0 #2B2A33,0 8px 20px rgba(0,0,0,.18)}',
    '.lmc-fab:hover{transform:translateY(-1px)}.lmc-fab:active{transform:translateY(2px);box-shadow:0 1px 0 #2B2A33}.lmc-fab svg{width:28px;height:28px}.lmc-fab[hidden]{display:none}',
    '.lmc{box-sizing:border-box;width:340px;color:#2B2A33;background:linear-gradient(165deg,#FFE58A,#FFD43B 42%,#F6C820);border:2px solid #2B2A33;border-radius:24px;box-shadow:0 4px 0 #2B2A33,0 18px 44px rgba(0,0,0,.3);--lf:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-family:var(--lf);user-select:none;-webkit-user-select:none;touch-action:manipulation;outline:none;-webkit-tap-highlight-color:transparent;text-align:left;line-height:1.2}',
    '.lmc *,.lmc *::before,.lmc *::after{box-sizing:border-box}.lmc[hidden]{display:none}',
    '.lmc-float{position:fixed;z-index:120;right:20px;bottom:20px;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}',
    '.lmc-bar{display:flex;align-items:center;gap:5px;padding:8px 10px 2px 14px}.lmc-float .lmc-bar{cursor:grab}',
    '.lmc-ttl{flex:1;font:800 15px/1.2 var(--lf);display:flex;align-items:center;gap:6px;white-space:nowrap;overflow:hidden}.lmc-ttl i{font-style:normal}',
    '.lmc-bar button,.lmc-bar a{flex:none;width:30px;height:30px;padding:0;border-radius:50%;border:1.5px solid #2B2A33;background:#FFF6CC;color:#2B2A33;font:800 14px/1 var(--lf);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}',
    '.lmc-bar button:hover,.lmc-bar a:hover{background:#fff}.lmc-bar [aria-pressed="true"]{background:#2B2A33;color:#FFD43B}',
    '.lmc-lcd{position:relative;margin:6px 12px 8px;height:150px;display:flex;flex-direction:column;background:#E7F0D5;color:#1C2416;border:2px solid #2B2A33;border-radius:12px;box-shadow:inset 0 2px 7px rgba(0,0,0,.2);overflow:hidden}',
    '.lmc-st{display:flex;gap:6px;align-items:center;min-height:17px;padding:4px 8px 1px;font:800 10px/1 var(--lf);letter-spacing:.02em}.lmc-st b{font-weight:800}.lmc-st .on{background:#1C2416;color:#E7F0D5;border-radius:3px;padding:2px 3px}.lmc-st .md{margin-left:auto;opacity:.7;font-weight:700}',
    '.lmc-scr{flex:1;overflow:auto;padding:2px 8px 4px;scrollbar-width:thin;cursor:default}',
    '.lmc-x,.lmc-scr .xin,.lmc-scr .xout,.lmc-scr .pl,.lmc-scr .ol,.lmc-scr .ot,.lmc-scr td,.lmc-scr .ctt{font-family:"KaTeX_Main","Cambria Math","Cambria","Times New Roman",serif;font-variant-numeric:lining-nums}',
    '.lmc-scr .xin{font-size:21px;white-space:nowrap;overflow-x:auto;overflow-y:hidden;min-height:44px;padding:4px 2px 2px;scrollbar-width:none}.lmc-scr .xin.sm{font-size:16px;min-height:0;opacity:.75}',
    '.lmc-scr .rv{display:flex;flex-direction:column;min-height:100%}.lmc-scr .rv .xout{margin-top:auto}.lmc-scr .xout{font-size:25px;font-weight:700;text-align:right;white-space:nowrap;overflow-x:auto;padding:4px 2px 0;scrollbar-width:none}',
    '.lmc-scr .fl{margin:0;font:800 11px/1.3 sans-serif;text-align:right;opacity:.7}.lmc-scr .hn{margin:6px 0 0;font:600 11px/1.3 sans-serif;opacity:.7}',
    '.lmc-scr .xerr{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:100%;text-align:center}.lmc-scr .xerr b{font:800 19px/1.2 sans-serif}.lmc-scr .xerr span{font:700 12px/1.2 sans-serif;white-space:pre}',
    '.lmc-scr .mt{margin:2px 0 4px;font:800 12px/1.2 sans-serif}.lmc-scr .ml{list-style:none;margin:0;padding:0}.lmc-scr .ml li{display:flex;gap:8px;align-items:baseline;padding:4px 6px;border-radius:6px;font:600 13.5px/1.3 sans-serif;cursor:pointer}.lmc-scr .ml li.on{background:#1C2416;color:#E7F0D5}.lmc-scr .ml li b{flex:none;width:14px;font-weight:800}.lmc-scr .ml span{font-size:14px}',
    '.lmc-scr .pl{position:sticky;bottom:-4px;display:flex;align-items:baseline;gap:6px;flex-wrap:nowrap;white-space:nowrap;overflow-x:auto;background:#E7F0D5;font-size:19px;padding:5px 2px 4px;border-top:1px dashed rgba(28,36,22,.35);scrollbar-width:none}.lmc-scr .lb{font-style:normal;font-weight:700}.lmc-scr .lb2{font:700 11px sans-serif;opacity:.7}.lmc-scr .cv{opacity:.55}',
    '.lmc-scr .ct{display:flex;align-items:center;gap:6px;margin:0 0 3px;font-size:14px}.lmc-scr .ctt{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.lmc-scr .chip{flex:none;border:1.5px solid #1C2416;background:transparent;color:#1C2416;border-radius:999px;font:800 10.5px/1 sans-serif;padding:4px 7px;cursor:pointer}.lmc-scr .chip.go{background:#1C2416;color:#E7F0D5}',
    '.lmc-scr .cg{border-collapse:collapse;font-size:15px;min-width:100%}.lmc-scr .cg th{font:700 11px sans-serif;opacity:.7;padding:1px 4px;text-align:center}.lmc-scr .cg th:first-child{text-align:left;width:1%;white-space:nowrap}.lmc-scr .cg td{border:1px solid rgba(28,36,22,.3);padding:3px 5px;text-align:right;white-space:nowrap;min-width:44px;cursor:pointer}.lmc-scr .cg td.on{background:#1C2416;color:#E7F0D5}.lmc-scr .cg.nw td{min-width:120px}',
    '.lmc-scr .ot{font-size:15px;margin:2px 0 4px;white-space:nowrap;overflow-x:auto;font-weight:700}.lmc-scr .ot.sm{font-weight:400;opacity:.75}.lmc-scr .ol{margin:0;padding:3px 0;font-size:19px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;overflow-x:auto;scrollbar-width:none}.lmc-scr .ol .ov{margin-left:auto}.lmc-scr .ol small{font:600 10.5px sans-serif;opacity:.7}.lmc-scr .ol.tx{font:800 16px/1.3 sans-serif;justify-content:center;padding:14px 0}.lmc-scr .os{margin:6px 0 0;font:800 11px sans-serif;opacity:.7}',
    '.lmc-scr .tt{border-collapse:collapse;width:100%;font-size:15px}.lmc-scr .tt th{font:700 12px sans-serif;opacity:.75;border-bottom:1px solid rgba(28,36,22,.4)}.lmc-scr .tt td{padding:2px 6px;text-align:right;border-bottom:1px dotted rgba(28,36,22,.25);white-space:nowrap}',
    /* natural display */
    '.lmc-scr .t,.lmc-scr .o{white-space:pre}.lmc-scr .o{margin:0 .13em}.lmc-scr .b{font-weight:700}.lmc-scr .it{font-style:italic}',
    '.lmc-scr .f{display:inline-flex;flex-direction:column;align-items:stretch;vertical-align:middle;margin:0 .1em;font-size:.9em;text-align:center}.lmc-scr .f>span{display:block;padding:0 .14em;line-height:1.15}.lmc-scr .fn{border-bottom:.07em solid currentColor;padding-bottom:.08em!important}.lmc-scr .fd{padding-top:.08em!important}',
    '.lmc-scr .p{display:inline-block;vertical-align:.72em;font-size:.66em;line-height:1;margin-left:.04em}',
    '.lmc-scr .r{display:inline-block;position:relative;padding-left:.62em;margin:0 .06em;line-height:1.15}.lmc-scr .r>svg{position:absolute;left:0;top:0;width:.62em;height:100%;overflow:visible}.lmc-scr .ru{display:inline-block;border-top:.07em solid currentColor;padding:.1em .1em 0 .04em}',
    '.lmc-scr .rt{display:inline-block}.lmc-scr .ri{display:inline-block;vertical-align:.95em;font-size:.55em;margin-right:-.5em;min-width:.6em;text-align:right}',
    '.lmc-scr .sb{display:inline-block;vertical-align:-.35em;font-size:.66em;line-height:1}.lmc-scr .ab{display:inline-block;border-left:.07em solid;border-right:.07em solid;padding:0 .15em;margin:0 .08em;line-height:1.15}',
    '.lmc-scr .rp{display:inline-block;border-top:.07em solid currentColor;padding-top:.04em;line-height:1.1}.lmc-scr .px{font-size:.7em;vertical-align:.1em}.lmc-scr .kc{font-style:italic}.lmc-scr .cvt{font-size:.72em}.lmc-scr .sv{font-style:italic}',
    '.lmc-scr .ig{display:inline-flex;align-items:center;vertical-align:middle;margin-right:.08em}.lmc-scr .is{font-size:1.5em;line-height:1;margin-right:.02em}.lmc-scr .il{display:inline-flex;flex-direction:column;justify-content:space-between;font-size:.6em;line-height:1.1;align-self:stretch}',
    '.lmc-scr .sg{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;margin:0 .06em}.lmc-scr .sg .ss{font-size:1.35em}.lmc-scr .su,.lmc-scr .sd{font-size:.6em;line-height:1.1}',
    '.lmc-scr .ev{display:inline-flex;align-items:flex-end;vertical-align:middle}.lmc-scr .evb{font-size:1.5em;line-height:1}.lmc-scr .ev .sb{vertical-align:0}',
    '.lmc-scr .mg{border-collapse:separate;border-spacing:6px 2px;margin:4px auto;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:6px;font-size:17px}.lmc-scr .mg td{text-align:right;white-space:nowrap;padding:0 2px}',
    '.lmc-scr .xout.bool{font:800 26px/1.3 sans-serif;text-align:center}.lmc-scr .xout.bin{font-size:17px;white-space:normal;word-spacing:.2em}.lmc-scr .hn.big{font:800 22px sans-serif;text-align:center;margin-top:14px}',
    '.lmc-scr .bx{display:inline-block;width:.56em;height:.82em;border:1px dashed currentColor;opacity:.55;vertical-align:-.1em;margin:0 .05em}.lmc-scr .bx.on{border-style:solid;opacity:.9}',
    '.lmc-scr .cu{display:inline-block;width:0;height:1.05em;border-left:2px solid #1D4ED8;margin:0 -1px;vertical-align:-.18em;animation:lmcb 1.06s steps(1) infinite}.lmc-scr .bx .cu{height:100%;vertical-align:top;margin:0}',
    '@keyframes lmcb{50%{opacity:0}}@media (prefers-reduced-motion:reduce){.lmc-scr .cu{animation:none}}',
    /* keys */
    '.lmc-keys{padding:0 10px 12px}.lmc-g7,.lmc-g6,.lmc-g5{display:grid;column-gap:5px;row-gap:1px}.lmc-g7{grid-template-columns:repeat(7,1fr);margin-bottom:3px}.lmc-g6{grid-template-columns:repeat(6,1fr)}.lmc-g5{grid-template-columns:repeat(5,1fr);column-gap:7px;margin-top:5px}',
    '.lmc-k{display:flex;flex-direction:column;min-width:0}.lmc-k .kl{display:flex;justify-content:space-between;gap:2px;height:12px;padding:0 1px;font:800 9.5px/12px var(--lf);white-space:nowrap}.lmc-k .kl .s{color:#9A3412}.lmc-k .kl .a{color:#3730A3;margin-left:auto}',
    '.lmc-k .kl sup,.lmc-k button sup{font-size:.7em;vertical-align:.45em;line-height:0}.lmc-k button sub{font-size:.7em;vertical-align:-.2em;line-height:0}',
    '.lmc-k button{height:31px;width:100%;padding:0;border:1.5px solid #2B2A33;border-radius:9px;background:#2F2E38;color:#fff;font:700 13px/1 var(--lf);cursor:pointer;box-shadow:0 2px 0 #111;display:flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden}',
    '.lmc-k button:active{transform:translateY(2px);box-shadow:none}.lmc-k button:focus-visible{outline:3px solid #1D4ED8;outline-offset:1px}',
    '.lmc-k.n button,.lmc-k.op button{height:40px;background:#fff;color:#2B2A33;font-size:20px;font-weight:700;box-shadow:0 2px 0 #2B2A33}.lmc-k.n.sm button{font-size:14px}.lmc-k.op button{background:#FFF6CC;font-size:22px}',
    '.lmc-k.dl button{height:40px;background:#EA580C;color:#fff;font-size:15px;font-weight:800;box-shadow:0 2px 0 #7C2D12}.lmc-k.eq button{height:40px;background:#15803D;color:#fff;font-size:24px;box-shadow:0 2px 0 #14532D}',
    '.lmc-k.op2 button{background:#FFF6CC;color:#2B2A33;box-shadow:0 2px 0 #2B2A33;font-size:11px;font-weight:800}.lmc-k .kfr.sm{transform:scale(.8);vertical-align:-.3em}.lmc-k .kov .kb{box-shadow:0 -2px 0 -1px currentColor}',
    '.lmc.bm .lmc-k:not(.n):not(.op):not(.dl):not(.eq):not(.sh):not(.al):not(.ar):not(.op2) button:not([data-k="neg"]):not([data-k="inv"]):not([data-k="abs"]):not([data-k="sin"]):not([data-k="cos"]):not([data-k="tan"]):not([data-k="("]):not([data-k=")"]){opacity:.45}',
    '.lmc-k.sh button{background:#C2410C;font-size:11px;font-weight:800}.lmc-k.al button{background:#4338CA;font-size:11px;font-weight:800}.lmc-k.ar button{background:#FFF6CC;color:#2B2A33;box-shadow:0 2px 0 #2B2A33;font-size:12px}.lmc-k.xk button{background:#FFF6CC;color:#2B2A33;font:italic 700 16px/1 "KaTeX_Main","Times New Roman",serif;box-shadow:0 2px 0 #2B2A33}',
    '.lmc.sh .lmc-k.sh button,.lmc.al .lmc-k.al button{box-shadow:0 0 0 3px #fff,0 0 0 5px #2B2A33}',
    '.lmc-k .fs,.lmc-k .fa{display:none}.lmc.sh .lmc-k button.hs .fm,.lmc.al .lmc-k button.ha .fm{display:none}.lmc.sh .lmc-k button.hs .fs,.lmc.al .lmc-k button.ha .fa{display:inline}',
    '.lmc.sh .lmc-k button.hs{color:#FDBA74}.lmc.sh .lmc-k.n button.hs,.lmc.sh .lmc-k.op button.hs{color:#C2410C;font-size:14px}.lmc.sh .lmc-g7 button.hs{font-size:9.5px}.lmc.al .lmc-k button.ha{color:#C7D2FE}',
    '.lmc-k .kb{display:inline-block;width:.62em;height:.74em;border:1.2px solid currentColor;border-radius:1px;vertical-align:-.06em;margin:0 .04em}.lmc-k sub .kb,.lmc-k sup .kb{width:.55em;height:.6em}',
    '.lmc-k .kfr{display:inline-flex;flex-direction:column;align-items:center;gap:2px}.lmc-k .kfr .kb{width:.62em;height:.5em}.lmc-k .kfr .kb:first-child{box-shadow:0 2.5px 0 -1px currentColor}',
    /* help, collapsed, page, small screens */
    '.lmc-help{padding:2px 14px 14px;font:500 13px/1.45 var(--lf);color:#2B2A33}.lmc-help h3{margin:4px 0 6px;font:800 14px/1.25 var(--lf)}.lmc-help ul{margin:0;padding-left:18px}.lmc-help li{margin:0 0 5px}.lmc-help p{margin:8px 0;font-size:12px;opacity:.85}',
    '.lmc-help button{border:1.5px solid #2B2A33;background:#2B2A33;color:#FFD43B;border-radius:999px;font:800 13px var(--lf);padding:7px 14px;cursor:pointer}.lmc-help[hidden],.lmc-keys[hidden]{display:none}',
    '.lmc.min .lmc-keys,.lmc.min .lmc-help{display:none}.lmc.min .lmc-lcd{height:92px;margin-bottom:12px}',
    '.lmc-live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '.lmc-page{width:100%;max-width:400px;margin:18px auto 26px}.lmc-page .lmc-lcd{height:170px}.lmc-page .lmc-k button{height:36px}.lmc-page .lmc-k.n button,.lmc-page .lmc-k.op button,.lmc-page .lmc-k.dl button,.lmc-page .lmc-k.eq button{height:46px}',
    '@media (max-width:560px){.lmc-float{left:0;right:0!important;bottom:0!important;top:auto!important;width:auto;border-radius:22px 22px 0 0;border-bottom:0;box-shadow:0 -6px 30px rgba(0,0,0,.3);padding-bottom:env(safe-area-inset-bottom,0px)}.lmc-float .lmc-bar{cursor:default}}',
    /* labels inside the keys */
    '.lmc-k button{position:relative}.lmc-k button .ls,.lmc-k button .la{position:absolute;top:2px;font:800 8px/1 var(--lf);white-space:nowrap;pointer-events:none}',
    '.lmc-k button .ls{left:4px;color:#FDBA74}.lmc-k button .la{right:4px;color:#A5B4FC}.lmc-k button.lb>.fm,.lmc-k button.lb>.fs,.lmc-k button.lb>.fa{margin-top:8px}',
    '.lmc-k.n button .ls,.lmc-k.op button .ls,.lmc-k.ar button .ls,.lmc-k.xk button .ls,.lmc-k.op2 button .ls{color:#C2410C}.lmc-k.n button .la,.lmc-k.op button .la,.lmc-k.xk button .la{color:#4338CA}',
    '.lmc-k.dl button .ls{color:#FFEDD5}.lmc-k.dl button .la{color:#E0E7FF}.lmc-k.eq button .ls{color:#D1FAE5}.lmc.sh .lmc-k button .ls,.lmc.al .lmc-k button .la{visibility:hidden}',
    '.lmc-k button .ls sup,.lmc-k button .la sup{vertical-align:.35em}.lmc-k button .ls .kb{width:.6em;height:.7em}',
    /* compact window on lesson pages (owner's request 01/12/2026: take less room from the page) */
    '.lmc-float{width:auto}.lmc-float .lmc-z{width:292px}.lmc-float .lmc-bar{padding:5px 7px 0 11px;gap:4px}.lmc-float .lmc-ttl{font-size:13px}.lmc-float .lmc-bar button,.lmc-float .lmc-bar a{width:25px;height:25px;font-size:12px;border-width:1px}',
    '.lmc-float .lmc-lcd{height:calc(100px + var(--lx, 0px));margin:4px 8px 2px;border-width:1.5px;border-radius:10px}.lmc-float .lmc-st{padding-top:3px;min-height:14px}',
    '.lmc-float .lmc-scr .xin{font-size:18px;min-height:30px;padding-top:2px}.lmc-float .lmc-scr .xout{font-size:21px;padding-top:2px}.lmc-float .lmc-scr .pl{font-size:17px}.lmc-float .lmc-scr .ol{font-size:17px}',
    '.lmc-float .lmc-keys{padding:0 8px 8px}.lmc-float .lmc-g7,.lmc-float .lmc-g6,.lmc-float .lmc-g5{gap:4px}.lmc-float .lmc-g7{margin-bottom:4px}.lmc-float .lmc-g5{margin-top:5px;column-gap:5px}',
    '.lmc-float .lmc-k button{height:30px;font-size:11.5px;border-radius:8px;border-width:1px}.lmc-float .lmc-k button .ls,.lmc-float .lmc-k button .la{font-size:7.5px}',
    '.lmc-float .lmc-k.n button,.lmc-float .lmc-k.op button,.lmc-float .lmc-k.dl button,.lmc-float .lmc-k.eq button{height:33px}.lmc-float .lmc-k.n button,.lmc-float .lmc-k.op button{font-size:17px}.lmc-float .lmc-k.n.sm button{font-size:12px}.lmc-float .lmc-k.eq button{font-size:20px}.lmc-float .lmc-k.dl button{font-size:13px}',
    '.lmc-float.min .lmc-lcd{height:78px;margin-bottom:8px}.lmc-float.min .lmc-grab{display:none}',
    '.lmc-rs{position:absolute;left:0;top:0;width:22px;height:22px;z-index:3;cursor:nwse-resize;touch-action:none;border-top-left-radius:22px;background:linear-gradient(135deg,transparent 5px,#2B2A33 5px 7px,transparent 7px 10px,#2B2A33 10px 12px,transparent 12px);opacity:.7}.lmc-rs:hover{opacity:1}',
    '.lmc-grab{position:absolute;left:50%;top:0;width:80px;height:16px;margin-left:-40px;z-index:3;cursor:ns-resize;touch-action:none}.lmc-grab::after{content:"";position:absolute;left:22px;right:22px;top:4px;height:4px;border-radius:2px;background:#2B2A33;opacity:.4}.lmc-grab:hover::after{opacity:.8}',
    '.lmc-float .lmc-bar{padding-top:9px}.lmc.rsz,.lmc.rsz *{user-select:none;-webkit-user-select:none}',
    '.lmc-float .lmc-scr .rv .xin{font-size:15px;min-height:0;opacity:.8}.lmc-float .lmc-scr .xout{font-size:20px}.lmc-float .lmc-g7 .lmc-k button{font-size:9.5px;letter-spacing:-.02em}.lmc-float .lmc-g7 .lmc-k.ar button{font-size:11px}',
    '@media (max-width:560px){.lmc-float{width:auto}.lmc-float .lmc-z{width:auto}.lmc-float .lmc-lcd{height:calc(100px + var(--lx, 0px))}.lmc-float .lmc-k button{height:clamp(25px,4vh,30px)}.lmc-float .lmc-k.n button,.lmc-float .lmc-k.op button,.lmc-float .lmc-k.dl button,.lmc-float .lmc-k.eq button{height:clamp(28px,4.6vh,34px)}.lmc-float .lmc-g6,.lmc-float .lmc-g5{row-gap:3px}}',
    '@media (max-height:620px){.lmc-float .lmc-lcd{height:calc(78px + var(--lx, 0px))}.lmc-float .lmc-k button{height:25px}.lmc-float .lmc-k.n button,.lmc-float .lmc-k.op button,.lmc-float .lmc-k.dl button,.lmc-float .lmc-k.eq button{height:28px}}',
    '.lmc-page .lmc-k button .ls,.lmc-page .lmc-k button .la{font-size:9px;top:3px}.lmc-page .lmc-k button.lb>.fm,.lmc-page .lmc-k button.lb>.fs,.lmc-page .lmc-k button.lb>.fa{margin-top:10px}',
    '@media print{.lmc-fab,.lmc-float{display:none!important}}'
  ].join('\n');
  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="3" fill="#fff" stroke="currentColor" stroke-width="1.8"/><rect x="7.6" y="5" width="8.8" height="3.8" rx="1" fill="currentColor"/><g fill="currentColor"><circle cx="9" cy="12.2" r="1.1"/><circle cx="12" cy="12.2" r="1.1"/><circle cx="15" cy="12.2" r="1.1"/><circle cx="9" cy="15.6" r="1.1"/><circle cx="12" cy="15.6" r="1.1"/><circle cx="15" cy="15.6" r="1.1"/><circle cx="9" cy="19" r="1.1"/><circle cx="12" cy="19" r="1.1"/><rect x="14" y="17.9" width="2.2" height="2.2" rx=".5"/></g></svg>';
  function injectCss() { if (d.getElementById('lmc-css')) return; var s = d.createElement('style'); s.id = 'lmc-css'; s.textContent = CSS; d.head.appendChild(s); }
  function pageUrl() {
    var r = d.documentElement.getAttribute('data-root');
    if (r === null) return '';
    return r.replace(/\/?$/, '/') + (VI ? 'may-tinh/' : 'calculator/');
  }
  function build(host) {
    injectCss();
    floating = !host;
    root = d.createElement('div');
    root.className = 'lmc ' + (floating ? 'lmc-float' : 'lmc-page');
    root.setAttribute('role', floating ? 'dialog' : 'region');
    root.setAttribute('aria-label', T.title);
    root.tabIndex = -1;
    var url = floating ? pageUrl() : '';
    root.innerHTML = (floating ? '<span class="lmc-rs" data-rs="size" title="' + esc(T.rsSize) + '" aria-hidden="true"></span><span class="lmc-grab" data-rs="len" title="' + esc(T.rsLen) + '" aria-hidden="true"></span>' : '') +
      '<div class="lmc-z"><div class="lmc-bar"><span class="lmc-ttl">🍋 <i>' + esc(T.title) + '</i></span>' +
      '<button type="button" data-b="help" aria-pressed="false" title="' + esc(T.help) + '" aria-label="' + esc(T.help) + '">?</button>' +
      (url ? '<a href="' + esc(url) + '" title="' + esc(T.page) + '" aria-label="' + esc(T.page) + '">⤢</a>' : '') +
      (floating ? '<button type="button" data-b="min" title="' + esc(T.min) + '" aria-label="' + esc(T.min) + '">▾</button><button type="button" data-b="close" title="' + esc(T.close) + '" aria-label="' + esc(T.close) + '">✕</button>' : '') +
      '</div><div class="lmc-lcd"><div class="lmc-st" aria-hidden="true"></div><div class="lmc-scr"></div></div><div class="lmc-live" aria-live="polite"></div>' +
      '<div class="lmc-keys"><div class="lmc-g7">' + CTRL.map(keyHtml).join('') + '</div><div class="lmc-g6">' + FUNC.map(keyHtml).join('') + '</div><div class="lmc-g5">' + NUM.map(keyHtml).join('') + '</div></div>' +
      '<div class="lmc-help" hidden><h3>' + esc(T.helpH) + '</h3><ul>' + T.helpL.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p>' + esc(T.helpNote) + '</p><button type="button" data-b="help">' + esc(T.helpClose) + '</button></div></div>';
    zEl = root.querySelector('.lmc-z');
    stEl = root.querySelector('.lmc-st'); scr = root.querySelector('.lmc-scr'); live = root.querySelector('.lmc-live');
    keysEl = root.querySelector('.lmc-keys'); helpEl = root.querySelector('.lmc-help');
    root.addEventListener('click', function (e) {
      var k = e.target.closest('button[data-k]'); if (k) { press(k.getAttribute('data-k')); return; }
      var b = e.target.closest('[data-b]'); if (!b) return;
      var w = b.getAttribute('data-b');
      if (w === 'help') toggleHelp();
      else if (w === 'min') { S.min = !S.min; root.classList.toggle('min', S.min); b.textContent = S.min ? '▴' : '▾'; b.setAttribute('aria-label', S.min ? T.max : T.min); b.title = S.min ? T.max : T.min; if (S.min && S.help) toggleHelp(); }
      else if (w === 'close') close();
    });
    scr.addEventListener('click', onScreenTap);
    root.addEventListener('keydown', onKey);
    if (floating) { drag(); resizers(); loadSize(); }
    (host || d.body).appendChild(root);
    if (floating) { applySize(); place(); }
  }
  /* size: the whole window scales (CSS zoom on .lmc-z) and the screen gets longer or shorter (--lx); kept per phone/computer */
  var SIZE = 'lm-calc-size', SZ = { z: 1, lx: 0 }, zEl = null;
  function phone() { return window.innerWidth <= 560; }
  function clampN(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function zMax() { return phone() ? 1.3 : 1.7; }
  function zMin() { return phone() ? 0.85 : 0.7; }
  function loadSize() {
    var all = {}; try { all = JSON.parse(localStorage.getItem(SIZE) || '{}') || {}; } catch (e) { all = {}; }
    var s = all[phone() ? 'm' : 'd'] || {};
    SZ = { z: clampN(Number(s.z) || 1, zMin(), zMax()), lx: clampN(Number(s.lx) || 0, -22, 320) };
  }
  function saveSize() {
    try { var all = JSON.parse(localStorage.getItem(SIZE) || '{}') || {}; all[phone() ? 'm' : 'd'] = SZ; localStorage.setItem(SIZE, JSON.stringify(all)); } catch (e) { /* */ }
  }
  function applySize(fit) {
    if (!floating || !zEl) return;
    zEl.style.zoom = SZ.z === 1 ? '' : String(SZ.z);
    zEl.style.setProperty('--lx', SZ.lx + 'px');
    zEl.style.width = phone() ? (root.clientWidth / SZ.z) + 'px' : '';
    if (fit && !phone() && root.style.top) { // a window placed by hand stays whole on the screen after a size change
      var r = root.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 4 || r.right > window.innerWidth - 4) setPos(Math.min(r.left, window.innerWidth - r.width - 4), Math.min(r.top, window.innerHeight - r.height - 4));
    }
  }
  function resizers() {
    root.querySelectorAll('[data-rs]').forEach(function (h) {
      var kind = h.getAttribute('data-rs'), on = false, sx = 0, sy = 0, r0 = null, z0 = 1, lx0 = 0;
      h.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        on = true; sx = e.clientX; sy = e.clientY; r0 = root.getBoundingClientRect(); z0 = SZ.z; lx0 = SZ.lx;
        if (!phone()) setPos(r0.left, r0.top); // from now on the window is placed by its top-left corner
        try { h.setPointerCapture(e.pointerId); } catch (x) { /* */ }
        root.classList.add('rsz'); e.preventDefault(); e.stopPropagation();
      });
      h.addEventListener('pointermove', function (e) {
        if (!on) return;
        var dx = e.clientX - sx, dy = e.clientY - sy, base = r0.height - lx0 * z0; // height without the extra screen length
        if (kind === 'len') { // the top edge: up makes the screen longer, down shorter; the bottom edge stays put
          SZ.lx = clampN(lx0 - dy / z0, -22, Math.max(0, Math.min(320, (r0.bottom - 8 - base) / z0)));
        } else { // the top-left corner: out makes everything bigger, in smaller
          var t = !phone() && Math.abs(dx) > Math.abs(dy) ? z0 * (r0.width - dx) / r0.width : z0 * (r0.height - dy) / r0.height;
          SZ.z = clampN(t, zMin(), Math.min(zMax(), z0 * (r0.bottom - 8) / r0.height));
        }
        applySize();
        if (!phone()) { var r = root.getBoundingClientRect(); setPos(kind === 'size' ? r0.right - r.width : r0.left, r0.bottom - r.height); } // the bottom (and right) edge stays put
      });
      var end = function () {
        if (!on) return; on = false; root.classList.remove('rsz'); saveSize();
        if (!phone()) { var r = root.getBoundingClientRect(); try { localStorage.setItem(POS, JSON.stringify({ x: r.left, y: r.top })); } catch (x) { /* */ } }
      };
      h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
      h.addEventListener('dblclick', function () { SZ = { z: 1, lx: 0 }; applySize(true); saveSize(); });
    });
    var wasPhone = phone();
    window.addEventListener('resize', function () { if (phone() !== wasPhone) { wasPhone = phone(); loadSize(); } applySize(true); });
  }
  function toggleHelp() {
    S.help = !S.help; helpEl.hidden = !S.help; keysEl.hidden = S.help;
    var b = root.querySelector('.lmc-bar [data-b="help"]'); if (b) b.setAttribute('aria-pressed', String(S.help));
    if (S.help) { S.min = false; root.classList.remove('min'); }
  }
  var KB = { Enter: 'exe', '=': 'exe', Backspace: 'del', Delete: 'del', Escape: 'ac', ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
    '+': '+', '-': '−', '*': '×', ':': '÷', '/': 'frac', '^': 'powt', '(': '(', ')': ')', '!': 'fact', '%': 'pct', '.': '.', x: 'X', X: 'X', y: 'Y', Y: 'Y', z: 'Z', Z: 'Z', p: 'pi' };
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target; if (t && t.tagName === 'A') return;
    var k = e.key, a = /^[0-9]$/.test(k) ? k : k === ',' ? (st.setup.dm === 'comma' ? '.' : 'sep') : k === ';' ? 'sep' : S.mode === 'base' && /^[A-Fa-f]$/.test(k) ? 'H' + k.toUpperCase() : /^[A-FM]$/.test(k) ? k : KB[k];
    if (k === 'Escape' && S.help) { toggleHelp(); e.preventDefault(); return; }
    if (!a) return;
    if ((k === 'Enter' || k === ' ') && t && t.matches && t.matches('[data-b], .lmc-scr [data-act]')) return;
    e.preventDefault(); e.stopPropagation();
    if (S.help) toggleHelp();
    press(a);
  }
  var POS = 'lm-calc-pos';
  function place() {
    if (!floating || window.innerWidth <= 560) { root.style.left = root.style.top = ''; return; }
    var p = null; try { p = JSON.parse(localStorage.getItem(POS) || 'null'); } catch (e) { p = null; }
    if (p && typeof p.x === 'number') { setPos(p.x, p.y); }
  }
  function setPos(x, y) {
    var w = root.offsetWidth, h = root.offsetHeight;
    x = Math.max(4, Math.min(window.innerWidth - w - 4, x)); y = Math.max(4, Math.min(window.innerHeight - Math.min(h, 120) - 4, y));
    root.style.left = x + 'px'; root.style.top = y + 'px'; root.style.right = 'auto'; root.style.bottom = 'auto';
  }
  function drag() {
    var bar = root.querySelector('.lmc-bar'), sx = 0, sy = 0, ox = 0, oy = 0, on = false;
    bar.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button, a') || window.innerWidth <= 560 || e.button !== 0) return;
      var r = root.getBoundingClientRect(); on = true; sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
      try { bar.setPointerCapture(e.pointerId); } catch (x) { /* */ }
      bar.style.cursor = 'grabbing'; e.preventDefault();
    });
    bar.addEventListener('pointermove', function (e) { if (on) setPos(ox + e.clientX - sx, oy + e.clientY - sy); });
    var end = function () { if (!on) return; on = false; bar.style.cursor = ''; var r = root.getBoundingClientRect(); try { localStorage.setItem(POS, JSON.stringify({ x: r.left, y: r.top })); } catch (x) { /* */ } };
    bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
    window.addEventListener('resize', function () { if (root.style.left && window.innerWidth > 560) { var r = root.getBoundingClientRect(); setPos(r.left, r.top); } else if (window.innerWidth <= 560) root.style.left = root.style.top = ''; });
  }
  function open() {
    if (!root) build(null);
    root.hidden = false; if (fab) fab.hidden = true;
    if (floating) applySize();
    draw();
    try { root.focus({ preventScroll: true }); } catch (e) { root.focus(); }
    try { sessionStorage.setItem('lm-calc-open', '1'); } catch (e) { /* */ }
  }
  function close() {
    if (!root || !floating) return;
    root.hidden = true; if (fab) { fab.hidden = false; fab.focus(); }
    try { sessionStorage.removeItem('lm-calc-open'); } catch (e) { /* */ }
  }
  function toggle() { if (root && !root.hidden && floating) close(); else open(); }
  function init() {
    var host = d.getElementById('lmc-page');
    if (host) { build(host); host.hidden = false; draw(); return; }
    injectCss();
    fab = d.querySelector('.lmc-fab'); // the small button (assets/calc-btn.js) loaded this file and opens it
    if (fab) return;
    fab = d.createElement('button');
    fab.type = 'button'; fab.className = 'lmc-fab'; fab.title = T.open; fab.setAttribute('aria-label', T.open); fab.innerHTML = ICON;
    fab.addEventListener('click', open);
    d.body.appendChild(fab);
    var again = false; try { again = sessionStorage.getItem('lm-calc-open') === '1'; } catch (e) { /* */ }
    if (again) open();
  }
  window.lmCalc = { open: open, close: close, toggle: toggle };
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
