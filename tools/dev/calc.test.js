/* Tests for the maths of the Lemon Calculator (assets/calc.js). Run: node tools/dev/calc.test.js */
'use strict';
const E = require('../../assets/calc.js');
const R = E.R;
let pass = 0, fail = 0;
function ok(cond, name, extra) { if (cond) pass++; else { fail++; console.log('FAIL', name, extra === undefined ? '' : extra); } }
const tok = (s) => s.split('');                       // '1+2×3' -> ['1','+','2','×','3']
const frac = (a, b) => ({ t: 'frac', a, b });
const sq = (a) => ({ t: 'sqrt', a });
const pw = (a) => ({ t: 'pow', a });
const vars = () => ({ A: R(0n), B: R(0n), C: R(0n), D: R(0n), E: R(0n), F: R(0n), X: R(3n), Y: R(0n), M: R(0n) });
function ev(row, deg) { return E.evaluate(row, { vars: vars(), ans: R(0n), deg: deg !== false }); }
function txt(items) { // a readable string of display items
  return items.map((t) => typeof t === 'object' ? (t.t === 'frac' ? '(' + txt(t.a) + ')/(' + txt(t.b) + ')' : t.t === 'sqrt' ? '√' + txt(t.a) : t.t === 'pow' ? '^' + txt(t.a) : '?') : t).join('');
}
function show(row, deg) { const r = ev(row, deg); return txt(E.numItems(E.numOf(r.v, r.ctx), true, -1)); }
function dec(row, deg) { const r = ev(row, deg); return txt(E.decItems(E.toF(r.v), -1)); }
function throwsK(fn, k) { try { fn(); return false; } catch (e) { return e.lmc === k; } }
const eq = (a, b, name) => ok(a === b, name, JSON.stringify(a) + ' ≠ ' + JSON.stringify(b));

// arithmetic and order of operations
eq(show(tok('1+2×3')), '7', 'order of operations');
eq(show([frac(['1'], ['3']), '+', frac(['1'], ['6'])]), '(1)/(2)', 'fractions add exactly');
eq(show(tok('0.1+0.2')), '(3)/(10)', 'decimals stay exact');
eq(show(['−', '2', pw(['2'])]), '−4', '−2² = −4');
eq(dec(['2', '÷', '3', 'π']), '0.2122065908', '2÷3π = 2/(3π)');
eq(show(['3', '(', '2', '+', '1', ')']), '9', 'implicit multiplication with brackets');
eq(show(['2', 'X']), '6', '2X with X = 3');
eq(show(['(', '1', '+', '2']), '3', 'a missing closing bracket is fine');
eq(show(['5', '0', '%']), '(1)/(2)', 'percent');
eq(show(['2', pw(['1', '0'])]), '1024', 'power');
eq(dec([frac(['2'], ['3'])]), '0.6666666667', '10 significant digits');
eq(txt(E.decItems(1.5e12, -1)), '1.5×10^12', 'scientific notation');
eq(txt(E.decItems(2 / 3, 2)), '0.67', 'Fix 2');

// roots and exact forms
eq(show([sq(['8'])]), '(2√2)/(1)'.replace('(2√2)/(1)', '2√2'), '√8 = 2√2');
eq(show([sq(['1', '2']), '+', sq(['3'])]), '3√3', '√12 + √3 = 3√3');
eq(show([frac(['1', '+', sq(['5'])], ['2'])]), '(1+√5)/(2)', '(1+√5)/2 stays exact');
eq(show([frac(['1'], [sq(['2'])])]), '(√2)/(2)', '1/√2 = √2/2');
eq(show(['2', pw(['0', '.', '5'])]), '√2', '2^0.5 = √2');
eq(show([{ t: 'root', n: ['3'], a: ['−', '8'] }]), '−2', 'cube root of −8');
ok(throwsK(() => ev([sq(['−', '4'])]), 'MATH'), '√−4 is a maths error');

// trigonometry
eq(show(['sin(', '3', '0', ')']), '(1)/(2)', 'sin 30° = 1/2');
eq(show(['sin(', '4', '5']), '(√2)/(2)', 'sin 45° = √2/2');
eq(show(['tan(', '6', '0']), '√3', 'tan 60° = √3');
eq(show(['tan(', '3', '0']), '(√3)/(3)', 'tan 30° = √3/3');
eq(show(['cos(', '9', '0']), '0', 'cos 90° = 0');
ok(throwsK(() => ev(['tan(', '9', '0']), 'MATH'), 'tan 90° is a maths error');
eq(show(['asin(', frac(['1'], ['2'])]), '30', 'sin⁻¹(1/2) = 30°');
eq(show(['sin(', frac(['π'], ['6'])], false), '(1)/(2)', 'sin(π/6) in radians');
eq(show(['asin(', '1'], false), '(π)/(2)', 'sin⁻¹ 1 = π/2 in radians');
eq(show(['cos(', '1', '2', '0']), '−(1)/(2)', 'cos 120° = −1/2');

// logarithms, combinatorics, GCD
eq(show(['log(', '1', '0', '0', '0']), '3', 'log 1000 = 3');
eq(show(['ln(', '1']), '0', 'ln 1 = 0');
eq(show([{ t: 'logb', b: ['2'], a: ['8'] }]), '3', 'log₂ 8 = 3');
eq(show(['5', 'nCr', '2']), '10', '5C2');
eq(show(['5', 'nPr', '2']), '20', '5P2');
eq(show(['1', '0', 'nCr', '3', '+', '1']), '121', 'nCr binds tighter than +');
eq(show(['GCD(', '1', '2', ';', '1', '8', ')']), '6', 'GCD');
eq(show(['LCM(', '4', ';', '6']), '12', 'LCM');
ok(throwsK(() => ev(['7', '0', '!']), 'MATH'), '70! is too large');
eq(show(['5', '!']), '120', '5!');

// errors
ok(throwsK(() => ev(tok('1+')), 'SYNTAX'), '1+ is a syntax error');
ok(throwsK(() => ev(tok('1÷0')), 'MATH'), '1÷0 is a maths error');
ok(throwsK(() => ev(['1', ')']), 'SYNTAX'), 'an extra ) is a syntax error');
ok(throwsK(() => ev(['1', '0', pw(['1', '0', '0'])]), 'MATH'), '10^100 is out of range');

// polynomial equations
const V = (n) => R(BigInt(n));
function roots(cs) { const r = E.solvePoly(cs.map(V)); return r.roots.map((x) => x.c ? txt(E.numItems(x, true, -1)) : txt(E.numItems(x, true, -1))).join(' | '); }
eq(roots([1, -5, 6]), '3 | 2', 'x² − 5x + 6');
eq(roots([1, 1, 1]), '−(1)/(2)+(√3)/(2)i | −(1)/(2)−(√3)/(2)i', 'x² + x + 1, complex roots');
eq(roots([1, 0, -2]), '√2 | −√2', 'x² − 2');
eq(roots([1, -2, 1]), '1', 'a double root shows once');
eq(roots([2, 3, -5]), '1 | −(5)/(2)', '2x² + 3x − 5');
eq(roots([1, -2, -1]), '1+√2 | 1−√2', 'x² − 2x − 1');
eq(roots([1, -6, 11, -6]), '3 | 2 | 1', 'cubic with three rational roots');
eq(roots([1, 0, 0, -1]), '1 | −(1)/(2)+(√3)/(2)i | −(1)/(2)−(√3)/(2)i', 'x³ − 1');
eq(roots([1, 0, -5, 0, 4]), '2 | 1 | −1 | −2', 'x⁴ − 5x² + 4');
eq(roots([2, -3, -3, 2]), '2 | (1)/(2) | −1', '2x³ − 3x² − 3x + 2');
ok(/^1\.259921/.test(roots([1, 0, 0, -2]).split(' | ')[0]), 'x³ − 2 has the real root 1.259921…');
eq(roots([0, 1, -4]), '4', 'a = 0 drops to a lower degree');

// simultaneous equations
function sys(M) { const r = E.solveSys(M.map((row) => row.map(V)), M.length); return r.none ? 'none' : r.all ? 'all' : r.x.map((v) => txt(E.numItems(E.numOf(v), true, -1))).join(', '); }
eq(sys([[2, 1, 5], [1, -1, 1]]), '2, 1', '2 unknowns');
eq(sys([[1, 1, 1, 6], [0, 2, 5, -4], [2, 5, -1, 27]]), '5, 3, −2', '3 unknowns');
eq(sys([[1, 1, 2], [2, 2, 4]]), 'all', 'infinitely many solutions');
eq(sys([[1, 1, 2], [2, 2, 5]]), 'none', 'no solution');
eq(sys([[1, 2, 1], [3, 4, 2]]), '0, (1)/(2)', 'fractions in a system');

// inequalities
function ineq(cs, rel) {
  const r = E.solveIneq(cs.map(V), rel);
  if (r.all) return 'all'; if (r.none) return 'none';
  const N = (b) => txt(E.numItems(b.r, true, -1));
  return r.pieces.map((p) => p.pt ? 'x=' + N(p.lo) : !p.lo ? 'x' + (p.hi.inc ? '≤' : '<') + N(p.hi) : !p.hi ? 'x' + (p.lo.inc ? '≥' : '>') + N(p.lo) : N(p.lo) + (p.lo.inc ? '≤' : '<') + 'x' + (p.hi.inc ? '≤' : '<') + N(p.hi)).join(' or ');
}
eq(ineq([1, -3, 2], '>'), 'x<1 or x>2', 'x² − 3x + 2 > 0');
eq(ineq([1, -3, 2], '≤'), '1≤x≤2', 'x² − 3x + 2 ≤ 0');
eq(ineq([-1, 3, -2], '≥'), '1≤x≤2', '−x² + 3x − 2 ≥ 0');
eq(ineq([1, 0, 1], '>'), 'all', 'x² + 1 > 0');
eq(ineq([1, 0, 1], '<'), 'none', 'x² + 1 < 0');
eq(ineq([1, -2, 1], '≤'), 'x=1', '(x − 1)² ≤ 0');
eq(ineq([1, -2, 1], '>'), 'x<1 or x>1', '(x − 1)² > 0');
eq(ineq([1, -2, 1], '≥'), 'all', '(x − 1)² ≥ 0');
eq(ineq([1, 0, -2], '<'), '−√2<x<√2', 'x² − 2 < 0');
eq(ineq([1, -6, 11, -6], '>'), '1<x<2 or x>3', 'cubic > 0');

// statistics (Vietnamese grade 10 quartiles: halves without the median when n is odd)
function st(xs, fs) { return E.statCalc(xs.map((x, i) => [V(x), V(fs ? fs[i] : 1)])); }
let s = st([2, 4, 4, 4, 5, 5, 7, 9]);
eq(E.toF(s.mean), 5, 'mean'); eq(E.toF(s.sd), 2, 'standard deviation'); eq(E.toF(s.me), 4.5, 'median'); eq(E.toF(s.q1), 4, 'Q1'); eq(E.toF(s.q3), 6, 'Q3');
eq(s.mode.map(E.toF).join(), '4', 'mode');
s = st([1, 2, 3, 4, 5, 6, 7]);
eq([s.q1, s.me, s.q3].map(E.toF).join(), '2,4,6', 'quartiles, n odd');
s = st([6, 7, 8, 9], [2, 3, 4, 1]);
eq(E.toF(s.n), 10, 'n with frequencies'); eq(E.toF(s.mean), 7.4, 'mean with frequencies'); eq(E.toF(s.me), 7.5, 'median with frequencies');
eq(s.mode.map(E.toF).join(), '8', 'mode with frequencies');
ok(Math.abs(E.toF(s.v) - 0.84) < 1e-12, 'variance with frequencies', E.toF(s.v));

// SOLVE
const near = (a, b) => a !== null && Math.abs(a - b) < 1e-9;
ok(near(E.solveNum((x) => x * x - 2, 1), Math.SQRT2), 'x² = 2 from 1');
ok(near(E.solveNum((x) => x * x - 2, -1), -Math.SQRT2), 'x² = 2 from −1');
ok(near(E.solveNum((x) => Math.pow(2, x) - 10, 0), Math.log2(10)), '2^x = 10');
ok(near(E.solveNum((x) => Math.sin(x * Math.PI / 180) - 0.5, 20), 30), 'sin x = 1/2 near 20°');
ok(near(E.solveNum((x) => (x - 1) * (x - 1), 5), 1), 'a double root');
ok(near(E.solveNum((x) => 1 / x - 4, 1), 0.25), '1/x = 4');
ok(E.solveNum((x) => x * x + 1, 0) === null, 'x² + 1 = 0 cannot be solved');


// ---- the fx-580VN X feature set ----
const node = (t, o) => Object.assign({ t }, o);
const envX = (o) => Object.assign({ vars: vars(), ans: R(0n), preans: R(7n), ang: 'D' }, o || {});
const ev2 = (row, o) => E.evaluate(row, envX(o));
const show2 = (row, o) => { const r = ev2(row, o); return txt(E.numItems(r.v.k === 'c' ? E.cnum(r.v, r.ctx) : E.numOf(r.v, r.ctx), true, -1)); };
const val = (row, o) => E.toF(ev2(row, o).v);
const close = (a, b, n) => Math.abs(a - b) <= (n || 1e-9) * Math.max(1, Math.abs(b));
// calculus
eq(show2([node('int', { a: ['0'], b: ['1'], f: ['X', pw(['2'])] })]), '(1)/(3)', '∫₀¹ x² dx = 1/3');
ok(close(val([node('int', { a: ['0'], b: ['π'], f: ['sin(', 'X'] })], { ang: 'R' }), 2), '∫₀^π sin x dx = 2');
ok(close(val([node('int', { a: ['1'], b: ['e'], f: [frac(['1'], ['X'])] })]), 1), '∫₁^e dx/x = 1');
eq(show2([node('der', { f: ['X', pw(['3'])], a: ['2'] })]), '12', 'd/dx x³ at 2');
eq(show2([node('der', { f: ['sin(', 'X'], a: ['9', '0'] })]), '0', 'd/dx sin x at 90° is 0');
eq(show2([node('sum', { a: ['1'], b: ['1', '0', '0'], f: ['X'] })]), '5050', 'Σ x, 1…100');
eq(show2([node('prod', { a: ['1'], b: ['5'], f: ['X'] })]), '120', '∏ x, 1…5');
eq(show2([node('sum', { a: ['1'], b: ['4'], f: [frac(['1'], ['X'])] })]), '(25)/(12)', 'Σ 1/x stays exact');
// hyperbolic, Pol, Rec, DMS, Int, Intg, Rnd, ÷R
ok(close(val(['cosh(', '1']), 1.5430806348152437), 'cosh 1');
eq(show2(['sinh(', '0']), '0', 'sinh 0');
let pr = ev2(['Pol(', '1', ';', sq(['3']), ')']).v; const rc = (v) => txt(E.numItems(E.numOf(v, { root: true }), true, -1)); eq(rc(pr.a) + ',' + rc(pr.b), '2,60', 'Pol(1; √3) = (2, 60°)');
pr = ev2(['Rec(', '2', ';', '6', '0']).v; ok(close(E.toF(pr.a), 1) && close(E.toF(pr.b), Math.sqrt(3)), 'Rec(2; 60°)');
eq(show2(['2', '°', '3', '0', '°']), '(5)/(2)', '2°30′ = 5/2');
eq(show2(['1', '°', '3', '0', '°', '+', '0', '°', '4', '5', '°']), '(9)/(4)', '1°30′ + 0°45′');
eq(show2(['Int(', '−', '2', '.', '5']), '−2', 'Int(−2.5)');
eq(show2(['Intg(', '−', '2', '.', '5']), '−3', 'Intg(−2.5)');
eq(show2(['Rnd(', frac(['2'], ['3'])], { fmt: { fix: 2 } }), '(67)/(100)', 'Rnd with Fix 2');
let qr = ev2(['1', '7', '÷R', '5']).v; eq([E.toF(qr.q), E.toF(qr.r)].join(), '3,2', '17 ÷R 5');
ok(throwsK(() => ev2(['1', '.', '5', '÷R', '2']), 'MATH'), '÷R needs natural numbers');
eq(show2(['PreAns']), '7', 'PreAns');
eq(show2(['2', 'Z'], { vars: Object.assign(vars(), { Z: R(4n) }) }), '8', 'the variable z');
// recurring decimals and mixed numbers
eq(show2(['0', '.', node('rep', { a: ['3'] })]), '(1)/(3)', '0.(3) = 1/3');
eq(show2(['0', '.', '1', node('rep', { a: ['6'] })]), '(1)/(6)', '0.1(6) = 1/6');
ok(JSON.stringify(E.recurItems(1n, 7n)).includes('"rep"') && E.recurItems(1n, 7n).slice(-1)[0].a.join('') === '142857', '1/7 period 142857');
ok(E.recurItems(1n, 6n).slice(-1)[0].a.join('') === '6' && E.recurItems(1n, 6n)[2] === '1', '1/6 = 0.1(6)');
ok(E.recurItems(1n, 4n) === null, '1/4 ends');
eq(show2([node('mix', { w: ['1'], a: ['2'], b: ['3'] })]), '(5)/(3)', '1 2/3 = 5/3');
eq(show2(['−', node('mix', { w: ['1'], a: ['1'], b: ['2'] })]), '−(3)/(2)', '−1 1/2');
// constants, conversions, engineering symbols, angle units
ok(close(val(['K:23']), 6.02214076e23), 'Avogadro constant');
eq(show2(['1', 'V:0']), '(127)/(50)', '1 in → 2.54 cm');
eq(show2(['2', '1', '2', 'V:' + E.CONV.findIndex((c) => c[0] === '°F')]), '100', '212 °F → 100 °C');
eq(show2(['3', '6', 'V:' + E.CONV.findIndex((c) => c[0] === 'km/h')]), '10', '36 km/h → 10 m/s');
eq(show2(['5', 'G:k']), '5000', '5k = 5000');
eq(show2(['(', frac(['π'], ['2']), ')', 'U:R']), '90', '(π/2) radians in degrees');
eq(show2(['1', '0', '0', 'U:G']), '90', '100 grad in degrees');
eq(show2(['sin(', '5', '0'], { ang: 'G' }), '(√2)/(2)', 'sin 50 grad');
// complex numbers
const cx = { cplx: true };
eq(show2(['(', '1', '+', '2', 'i', ')', '(', '3', '−', 'i', ')'], cx), '5+5i', '(1+2i)(3−i)');
eq(show2([frac(['1'], ['1', '+', 'i'])], cx), '(1)/(2)−(1)/(2)i', '1/(1+i)');
eq(show2([sq(['−', '4'])], cx), '2i', '√−4 = 2i');
eq(show2(['2', '∠', '6', '0'], cx), '1+√3i', '2∠60° = 1 + √3 i');
eq(show2([node('abs', { a: ['3', '+', '4', 'i'] })], cx), '5', '|3 + 4i| = 5');
eq(show2(['Arg(', '1', '+', 'i'], cx), '45', 'arg(1 + i) = 45°');
eq(show2(['Conjg(', '2', '−', '3', 'i'], cx), '2+3i', 'conjugate');
eq(show2(['(', '1', '+', 'i', ')', pw(['4'])], cx), '−4', '(1 + i)⁴ = −4');
ok(throwsK(() => ev2(['i']), 'SYNTAX'), 'i only in the complex mode');
const pz = E.cnum(ev2(['1', '+', 'i'], cx).v, { ang: 'D' }, true); eq(txt(E.numItems(pz, true, -1)), '√2∠45', '1 + i = √2∠45°');
// matrices and vectors
const two = (a) => a.map((r) => r.map((x) => R(BigInt(x))));
const mats = { A: two([[1, 2], [3, 4]]), B: two([[0, 1], [1, 0]]) };
eq(show2(['det(', 'MatA'], { mat: mats }), '−2', 'det');
let m = ev2(['MatA', pw(['−', '1'])], { mat: mats }).v; eq(m.a.map((r) => r.map((x) => txt(E.numItems(E.numOf(x), true, -1))).join(' ')).join(' / '), '−2 1 / (3)/(2) −(1)/(2)', 'inverse matrix');
m = ev2(['MatA', 'MatB'], { mat: mats }).v; eq(m.a.map((r) => r.map(E.toF).join(' ')).join(' / '), '2 1 / 4 3', 'matrix product');
m = ev2(['Trn(', 'MatA'], { mat: mats }).v; eq(m.a.map((r) => r.map(E.toF).join(' ')).join(' / '), '1 3 / 2 4', 'transpose');
m = ev2(['Rref(', 'MatA'], { mat: mats }).v; eq(m.a.map((r) => r.map(E.toF).join(' ')).join(' / '), '1 0 / 0 1', 'Rref');
ok(throwsK(() => ev2(['MatA', '+', 'Identity(', '3'], { mat: mats }), 'DIM'), 'dimension error');
const vct = { A: [1, 0, 0].map((x) => R(BigInt(x))), B: [0, 1, 0].map((x) => R(BigInt(x))) };
m = ev2(['VctA', '×', 'VctB'], { vct }).v; eq(m.a.map(E.toF).join(), '0,0,1', 'cross product');
eq(show2(['VctA', '·', 'VctB'], { vct }), '0', 'dot product');
eq(show2(['Angle(', 'VctA', ';', 'VctB'], { vct }), '90', 'angle between vectors');
eq(show2([node('abs', { a: ['VctA', '+', 'VctB'] })], { vct }), '√2', 'length of a vector');
// base-n
eq(E.baseStr(E.baseEval(['HF', 'HF', '+', '1'], 'HEX', 0n), 'HEX'), '100', 'FF + 1 = 100 (hex)');
eq(E.baseStr(E.baseEval(['1', '0', '1', '1', 'and', '1', '1', '0'], 'BIN', 0n), 'BIN'), '0000 0000 0000 0010', '1011 and 110');
eq(E.baseStr(E.baseEval(['Not(', '0'], 'HEX', 0n), 'HEX'), 'FFFFFFFF', 'Not 0');
eq(E.baseStr(E.baseEval(['P:h', 'HF', '+', 'P:b', '1', '1'], 'DEC', 0n), 'DEC'), '18', 'prefixes h and b');
eq(E.baseEval(['7', '÷', '2'], 'DEC', 0n).toString(), '3', 'integer division');
ok(throwsK(() => E.baseEval(['2', '1', '4', '7', '4', '8', '3', '6', '4', '7', '+', '1'], 'DEC', 0n), 'MATH'), '32-bit overflow');
// statistics with two variables
const rows = (xs, ys) => xs.map((x, i) => [V(x), V(ys[i]), V(1)]);
let s2 = E.statCalc2(rows([1, 2, 3, 4, 5], [2, 4, 6, 8, 10]), 'lin');
eq([s2.a, s2.b, s2.r].map(E.toF).join(), '0,2,1', 'linear regression');
eq(E.toF(s2.est['ŷ('](V(6))), 12, 'ŷ(6)');
s2 = E.statCalc2(rows([1, 2, 3, 4], [1, 4, 9, 16]), 'quad');
eq([s2.a, s2.b, s2.c].map(E.toF).join(), '0,0,1', 'quadratic regression');
s2 = E.statCalc2(rows([1, 2, 3], [2, 4, 8]), 'ab');
ok(close(E.toF(s2.a), 1) && close(E.toF(s2.b), 2), 'y = a·b^x');
// distributions
ok(close(E.dist('ncd', { lo: -1, hi: 1, s: 1, mu: 0 }), 0.6826894921370859), 'normal CD');
ok(close(E.dist('inv', { area: 0.975, s: 1, mu: 0 }), 1.959963984540054), 'inverse normal');
ok(close(E.dist('npd', { x: 0, s: 1, mu: 0 }), 0.3989422804014327), 'normal PD');
ok(close(E.dist('bpd', { x: 2, n: 5, p: 0.5 }), 0.3125), 'binomial PD');
ok(close(E.dist('bcd', { x: 2, n: 5, p: 0.5 }), 0.5), 'binomial CD');
ok(close(E.dist('pcd', { x: 2, lam: 1 }), 0.9196986029286058), 'Poisson CD');
ok(close(E.phi(-3), 0.0013498980316301), 'Φ(−3)');
ok(close(E.phi(5), 0.9999997133484281, 1e-14), 'Φ(5)');
// prime factors, relations
eq(E.factorize(360n).map((p) => p[0] + '^' + p[1]).join(' '), '2^3 3^2 5^1', '360 = 2³·3²·5');
eq(E.factorize(9999999967n).length, 1, 'a 10-digit prime');
eq(E.splitRel(['1', '<', '2'])[1], '<', 'a relation');
eq(txt(E.decItems(12345, -1, 0)), '12.345×10^3', 'ENG');
eq(txt(E.decItems(1234567, { fix: -1, sep: true })), '1 234 567', 'thousands separator');
eq(txt(E.decItems(0.005, { fix: -1, norm: 1 })), '5×10^−3', 'Norm 1');
eq(txt(E.decItems(1 / 3, { fix: -1, sci: 3 })), '3.33×10^−1', 'Sci 3');
eq(txt(E.dmsItems(2.5125)), '2°30′45″', '2.5125° = 2°30′45″');

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
