'use strict';
// node --test tools/test/question-gen.test.js
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { generateLesson, generateAdvancedLesson, LESSONS } = require('../question-gen.js');
const advanced = require('../question-gen-advanced.js');
const cur = require(path.join(__dirname, '..', '..', 'data', 'curriculum.json'));

const lessonIds = new Set(cur.grades.flatMap((g) => g.chapters.flatMap((c) => c.lessons.map((l) => `g${g.n}/${l.id}`))));
const PER = 24;

test('mọi bài trong LESSONS có trong curriculum', () => {
  for (const rel of Object.keys(LESSONS)) assert.ok(lessonIds.has(rel), rel);
});

test('mỗi bài sinh đủ câu, không trùng, đúng định dạng', () => {
  const short = Object.keys(LESSONS).filter((rel) => generateLesson(rel, PER).length < PER);
  assert.deepStrictEqual(short, [], 'bài sinh thiếu câu');
  for (const rel of Object.keys(LESSONS)) {
    const qs = generateLesson(rel, PER);
    assert.strictEqual(new Set(qs.map((q) => q.q)).size, PER, `${rel}: trùng đề`);
    for (const q of qs) {
      const all = q.q + q.opts.join(' ') + q.expl;
      assert.ok(!/NaN|undefined|Infinity|null|\[object/.test(all), `${rel}: ${all.slice(0, 200)}`);
      assert.strictEqual((all.match(/\$/g) || []).length % 2, 0, `${rel}: số dấu $ lẻ: ${q.q}`);
      assert.ok(['NB', 'TH', 'VD', 'VDC'].includes(q.level), rel);
      if (q.type === 'mc') {
        assert.strictEqual(q.opts.length, 4, `${rel}: ${q.q}`);
        assert.strictEqual(new Set(q.opts).size, 4, `${rel}: phương án trùng ${q.opts}`);
        assert.match(q.key, /^[A-D]$/);
        assert.ok(q.expl.endsWith(`Vậy chọn **${q.key}**.`), rel);
      } else {
        assert.strictEqual(q.type, 'sa');
        assert.match(q.key, /^-?\d+(,\d+)?$/, `${rel}: ${q.key}`);
        assert.notStrictEqual(q.level, 'NB');
      }
    }
  }
});

test('cùng hạt giống thì cùng đề', () => {
  const a = generateLesson('g3/six-times-table', 10), b = generateLesson('g3/six-times-table', 10);
  assert.deepStrictEqual(a, b);
});

test('mỗi lớp 6–12 có câu theo bài ở mức thông hiểu và vận dụng', () => {
  for (let grade = 6; grade <= 12; grade++) {
    const ids = Object.keys(LESSONS).filter((id) => id.startsWith('g' + grade + '/'));
    const levels = new Set(ids.flatMap((id) => generateLesson(id, PER).map((q) => q.level)));
    assert.ok(levels.has('TH') && levels.has('VD'), 'Lớp ' + grade);
  }
});

test('kiểm tra lại đáp số hình học và ứng dụng tích phân từ dữ kiện đề', () => {
  const answer = (q) => q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)].replace(/\$|\\,/g, '');
  for (const q of generateLesson('g7/triangle-angle-sum', PER)) {
    const [a, b] = Array.from(q.q.matchAll(/(\d+)\^\\circ/g), (m) => Number(m[1]));
    assert.strictEqual(Number(answer(q)), 180 - a - b, q.q);
  }
  for (const q of generateLesson('g12/integral-applications', PER)) {
    const a = Number(/y=(\d*)x\^2/.exec(q.q)[1] || 1);
    const b = Number(/y=(\d+)x(?!\^)/.exec(q.q)[1]);
    const key = answer(q);
    const fraction = /^\\dfrac\{(\d+)\}\{(\d+)\}$/.exec(key);
    const [n, d] = fraction ? [Number(fraction[1]), Number(fraction[2])] : [Number(key), 1];
    assert.strictEqual(n * 6 * a * a, d * b ** 3, q.q);
    assert.ok(!q.expl.includes('${b}'), 'lời giải phải dùng hệ số trên đề');
  }
});

test('kiểm tra dữ kiện và đáp số của đường phân giác, tần số tương đối và phương sai ghép nhóm', () => {
  const answer = (q) => q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)].replace(/\$|\\,/g, '');
  for (const q of generateLesson('g8/angle-bisector-theorem', PER)) {
    const [, ab, ac, bc] = /AB=(\d+)\$.*AC=(\d+)\$.*BC=(\d+)\$/.exec(q.q).map(Number);
    assert.ok(Math.abs(ab - ac) < bc && bc < ab + ac);
    assert.strictEqual(Number(answer(q)) * (ab + ac), ab * bc);
  }
  for (const q of generateLesson('g9/relative-frequency-tables', PER)) {
    const [total, count] = Array.from(q.q.matchAll(/\$(\d+)\$/g), (m) => Number(m[1]));
    assert.strictEqual(Number(answer(q)) * total, 100 * count);
  }
  for (const q of generateLesson('g12/grouped-variance-sd', PER)) {
    const [, lo, hi] = /\[(\d+);(\d+)\)/.exec(q.q).map(Number);
    const key = answer(q);
    const fraction = /^\\dfrac\{(\d+)\}\{(\d+)\}$/.exec(key);
    const [n, d] = fraction ? [Number(fraction[1]), Number(fraction[2])] : [Number(key), 1];
    assert.strictEqual(3 * n, 2 * d * (hi - lo) ** 2);
  }
});

test('câu nâng cao đi theo đúng bài và mức, ổn định khi sinh lại', () => {
  const grades = new Set();
  for (const [id, generators] of Object.entries(advanced)) {
    assert.ok(lessonIds.has(id), id);
    grades.add(Number(id.split('/')[0].slice(1)));
    const prompts = new Set(generateLesson(id, PER).map((q) => q.q));
    for (const level of ['TH', 'VD', 'VDC']) {
      const items = generateAdvancedLesson(id, level, 12);
      assert.strictEqual(items.length, generators[level] ? 12 : 0, id + '/' + level);
      assert.deepStrictEqual(items, generateAdvancedLesson(id, level, 12));
      for (const item of items) {
        assert.strictEqual(item.level, level);
        assert.ok(!prompts.has(item.q), item.q);
        assert.ok(item.expl && item.key);
        prompts.add(item.q);
        if (item.type === 'mc') {
          assert.match(item.key, /^[A-D]$/);
          assert.strictEqual(new Set(item.opts).size, 4);
        } else {
          assert.match(item.key, /^-?\d+(,\d+)?$/);
        }
      }
    }
  }
  assert.deepStrictEqual([...grades].sort((a, b) => a - b), [6, 7, 8, 9, 10, 11, 12]);
});

test('bộ câu bổ sung tạo thêm đề khác, đúng mức và đủ đáp án', () => {
  const options = { supplemental: true };
  for (const [id, generators] of Object.entries(advanced)) {
    const seen = new Set([
      ...generateLesson(id, PER),
      ...generateAdvancedLesson(id, 'VD', 12),
      ...generateAdvancedLesson(id, 'VDC', 12)
    ].map((item) => item.q));
    for (const batch of ['supplemental', 'additional']) {
      for (const level of ['VD', 'VDC']) {
        const items = generateAdvancedLesson(id, level, 12, { batch });
        assert.strictEqual(items.length, generators[batch]?.[level] ? 12 : 0, id + '/' + level + '/' + batch);
        assert.deepStrictEqual(items, generateAdvancedLesson(id, level, 12, { batch }));
        for (const item of items) {
          assert.strictEqual(item.level, level);
          assert.ok(item.key && item.expl, item.q);
          assert.ok(!seen.has(item.q), item.q);
          seen.add(item.q);
        }
      }
    }
  }
  for (const item of generateAdvancedLesson('g10/dispersion', 'VDC', 12, options)) {
    const [, count, average, variance, a, b] = /có \$(\d+)\$ số liệu, số trung bình bằng \$(\d+)\$ và phương sai bằng \$(\d+)\$.*hai số \$(-?\d+)\$ và \$(-?\d+)\$/.exec(item.q).map(Number);
    const answer = Number((item.type === 'sa' ? item.key : item.opts['ABCD'.indexOf(item.key)]).replace(/\$|\\,/g, ''));
    assert.strictEqual(2 * answer, count * variance + (a - average) ** 2 + (b - average) ** 2, item.q);
  }
});

test('kiểm lại đáp số đếm bội, xúc xắc và Bayes bằng phép tính độc lập', () => {
  const answer = (q) => (q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, '');
  const ratio = (value) => {
    const fraction = /^\\dfrac\{(\d+)\}\{(\d+)\}$/.exec(value);
    return fraction ? [Number(fraction[1]), Number(fraction[2])] : [Number(value), 1];
  };
  for (const q of generateAdvancedLesson('g6/divisibility-and-properties', 'VDC', 12)) {
    const [lo, hi, a, b, rem] = Array.from(q.q.matchAll(/\$(\d+)\$/g), (m) => Number(m[1]));
    let count = 0;
    for (let n = lo; n <= hi; n++) if (n % a === 0 && n % b === rem) count++;
    assert.strictEqual(Number(answer(q)), count, q.q);
  }
  for (const q of generateAdvancedLesson('g9/event-probability-experiments', 'VDC', 12)) {
    const [target, value] = Array.from(q.q.matchAll(/\$(\d+)\$/g), (m) => Number(m[1]));
    let count = 0;
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) {
      if (i + j <= target && (i === value || j === value)) count++;
    }
    const [n, d] = ratio(answer(q));
    assert.strictEqual(n * 36, d * count, q.q);
  }
  for (const q of generateAdvancedLesson('g12/total-probability-bayes', 'VDC', 12)) {
    const [[a], [b], [n, d]] = Array.from(q.q.matchAll(/\$\\dfrac\{(\d+)\}\{(\d+)\}\$/g), (m) => m.slice(1).map(Number));
    const [top, bottom] = ratio(answer(q));
    assert.strictEqual(d * a * top, n * (a * top + b * (bottom - top)), q.q);
  }
});

test('kiểm lại câu vận dụng cao về lượng giác, tích phân và sai số', () => {
  const answer = (q) => Number((q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, '').replace(',', '.'));
  for (const q of generateAdvancedLesson('g11/basic-trig-equations', 'VDC', 12)) {
    const k = Number(/\\cos\((\d+)x\)/.exec(q.q)[1]);
    const [, n, s] = /\[0;\((\d+)\+\\dfrac\{(\d+)\}\{12\}/.exec(q.q).map(Number);
    let count = 0;
    for (let j = 0; j <= k * (12 * n + s); j++) {
      const angle = j * Math.PI / 12;
      if (Math.abs(Math.cos(angle) * (2 * Math.cos(angle) - 1)) < 1e-10) count++;
    }
    assert.strictEqual(answer(q), count, q.q);
  }
  for (const q of generateAdvancedLesson('g12/definite-integrals', 'VDC', 12)) {
    const [, lo, hi, multiplier, expected] = /\\int_\{(-?\d+)\}\^\{(-?\d+)\}(\d+)\|x-u\|\\,\\mathrm dx=(\d+)/.exec(q.q).map(Number);
    const solution = answer(q);
    assert.ok(lo < solution && solution < (lo + hi) / 2);
    assert.strictEqual(multiplier * ((solution - lo) ** 2 + (hi - solution) ** 2) / 2, expected, q.q);
  }
  for (const q of generateAdvancedLesson('g10/approximations-errors', 'VDC', 12)) {
    const [length, width, error, bound] = Array.from(q.q.matchAll(/\$(\d+)\$/g), (m) => Number(m[1]));
    const actual = answer(q);
    const upperError = (candidate) => (length + error) * (width + candidate) - length * width;
    assert.ok(upperError(actual) <= bound && upperError(actual + 1) > bound, q.q);
  }
});

test('kiểm lại đáp số phân số, lối đi và cực trị bằng dữ kiện trong đề', () => {
  const answer = (q) => (q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, '');
  for (const q of generateAdvancedLesson('g6/g6-add-subtract-fractions', 'VDC', 12)) {
    const denominators = Array.from(q.q.matchAll(/\\dfrac\{1\}\{(\d+)\}/g), (m) => Number(m[1]));
    assert.ok(denominators.length >= 4, q.q);
    const sum = denominators.reduce((total, d) => total + 1 / d, 0);
    const [, n, d] = /^\\dfrac\{(\d+)\}\{(\d+)\}$/.exec(answer(q)).map(Number);
    assert.ok(Math.abs(n / d - sum) < 1e-14, q.q);
  }
  for (const q of generateAdvancedLesson('g9/quadratic-equations', 'VD', 12)) {
    const [a, b, area] = Array.from(q.q.matchAll(/\$(\d+)\$/g), (m) => Number(m[1]));
    const width = Number(answer(q).replace(',', '.'));
    assert.ok(width > 0, q.q);
    assert.strictEqual((a + 2 * width) * (b + 2 * width) - a * b, area, q.q);
  }
  for (const q of generateAdvancedLesson('g12/monotonicity-extrema', 'VDC', 12)) {
    const [, a, b, s] = /\$\(-(\d+);(\d+)\)\$.*\$(\d+)\$/.exec(q.q).map(Number);
    let count = 0;
    for (let m = 1; m <= Math.max(a, b) ** 2; m++) {
      const x = Math.sqrt(m);
      if (-x > -a && x < b && x > s) count++;
    }
    assert.strictEqual(Number(answer(q)), count, q.q);
  }
});

test('kiểm lại hai lượt rút thẻ, dữ kiện hình bình hành và tiếp tuyến nằm ngang', () => {
  const answer = (q) => Number((q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, ''));
  for (const q of generateAdvancedLesson('g9/random-experiments-sample-space', 'VDC', 12)) {
    const [, n, limit] = /đến \$(\d+)\$.*\\le(\d+)\$/.exec(q.q).map(Number);
    let count = 0;
    for (let a = 1; a <= n; a++) {
      for (let b = 1; b <= n; b++) {
        if (a !== b && a + b <= limit) count++;
      }
    }
    assert.strictEqual(answer(q), count, q.q);
  }
  for (const q of generateAdvancedLesson('g8/parallelograms', 'VDC', 12)) {
    const [first, second, perimeter] = Array.from(q.q.matchAll(/\$(\d+)\$/g), (m) => Number(m[1]));
    assert.strictEqual(answer(q), first + second - perimeter / 2, q.q);
  }
  for (const q of generateAdvancedLesson('g11/differentiation-rules', 'VDC', 12)) {
    const b = Number(/\{x\+(\d+)\}/.exec(q.q)[1]);
    const k = Number(/x=-(\d+)/.exec(q.q)[1]);
    const roots = [];
    for (let a = 0; a <= 2 * b; a++) {
      const top = (a - k) ** 2, derivative = 2 * (a - k), bottom = b - k;
      if (derivative * bottom === top) roots.push(a);
    }
    assert.strictEqual(roots.length, 2, q.q);
    assert.strictEqual(answer(q), roots[0] + roots[1], q.q);
  }
});

test('kiểm lại khoảng làm tròn, số cặp thẻ và mô hình lôgarit bằng phép tính độc lập', () => {
  const answer = (q) => Number((q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, ''));
  for (const q of generateAdvancedLesson('g6/rounding-and-estimating', 'VDC', 12)) {
    const [thousands, hundreds] = Array.from(q.q.matchAll(/\$(\d+)\$/g), (m) => Number(m[1]));
    const matching = [];
    for (let x = thousands - 1000; x <= thousands + 1000; x++) {
      if (1000 * Math.round(x / 1000) === thousands && 100 * Math.round(x / 100) === hundreds) matching.push(x);
    }
    assert.ok(matching.length > 0, q.q);
    assert.strictEqual(answer(q), matching[0] + matching.at(-1), q.q);
  }
  for (const q of generateAdvancedLesson('g8/possible-favourable-outcomes', 'VDC', 12)) {
    const [, red, marked] = /và \$(\d+)\$ thẻ đỏ.*\$(\d+)\$ thẻ gắn sao/.exec(q.q).map(Number);
    let favourable = 0;
    for (let first = 0; first < red; first++) {
      for (let second = 0; second < red; second++) {
        if (first !== second && (first < marked || second < marked)) favourable++;
      }
    }
    assert.strictEqual(answer(q), favourable, q.q);
  }
  for (const q of generateAdvancedLesson('g12/review-trig-exp-log-sequences', 'VDC', 12)) {
    const [, b, m, k, step, n] = /u_1=(\d+)\^\{(\d+)\}.*q=(\d+)\^\{(\d+)\}.*u_\{(\d+)\}/.exec(q.q).map(Number);
    assert.strictEqual(k, b, q.q);
    const base = BigInt(b), ratio = base ** BigInt(step);
    let product = 1n, term = base ** BigInt(m);
    for (let i = 0; i < n; i++) {
      product *= term;
      term *= ratio;
    }
    assert.strictEqual(base ** BigInt(answer(q)), product, q.q);
  }
});

test('kiểm lại các ước tự nhiên, phân số tương đương và tiếp điểm mặt cầu', () => {
  const answer = (q) => Number((q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, ''));
  for (const q of generateAdvancedLesson('g6/prime-numbers', 'VDC', 12)) {
    const [lo, hi] = Array.from(q.q.matchAll(/\$(\d+)\$/g), (m) => Number(m[1]));
    let count = 0;
    for (let n = lo; n <= hi; n++) {
      let divisors = 0;
      for (let d = 1; d <= n; d++) if (n % d === 0) divisors++;
      if (divisors === 3) count++;
    }
    assert.strictEqual(answer(q), count, q.q);
  }
  for (const q of generateAdvancedLesson('g6/g6-equivalent-fractions', 'VDC', 12)) {
    const [a, b, shift, n, d] = Array.from(q.q.matchAll(/\$(?:\\dfrac\{(\d+)\}\{(\d+)\}|(\d+))\$/g),
      ([, top, bottom, single]) => (single ? [Number(single)] : [Number(top), Number(bottom)])).flat();
    const denominator = answer(q);
    const numerator = (a * denominator) / b;
    assert.ok(Number.isInteger(numerator) && numerator > 0, q.q);
    assert.strictEqual((numerator + shift) * d, (denominator + shift) * n, q.q);
  }
  for (const q of generateAdvancedLesson('g12/sphere-equation', 'VDC', 12)) {
    const [, ax, ay, az, constant] = /z\^2-(\d+)x-(\d+)y\+(\d+)z=(-?\d+)/.exec(q.q).map(Number);
    const [x, y, z] = [ax / 2, ay / 2, -az / 2];
    assert.strictEqual((answer(q) - y - z) ** 2 - ax * (answer(q) - y - z)
      + y ** 2 - ay * y + z ** 2 + az * z, constant, q.q);
    assert.ok(answer(q) - y - z > x, q.q);
  }
});

test('kiểm lại các chặng thập phân, điều kiện phân thức và dấu tam thức từ dữ kiện', () => {
  const answer = (q) => Number((q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, ''));
  for (const q of generateAdvancedLesson('g6/decimal-numbers', 'VDC', 12)) {
    const [, total, stages, extra] = /dài \$([\d{,}]+)\$ km có \$(\d+)\$ chặng.*chặng ngắn \$([\d{,}]+)\$ km/.exec(q.q);
    const asMetres = (km) => Math.round(Number(km.replace('{,}', '.')) * 1000);
    const short = answer(q), long = short + asMetres(extra);
    assert.strictEqual(short * ((Number(stages) + 1) / 2) + long * ((Number(stages) - 1) / 2), asMetres(total), q.q);
  }
  for (const q of generateAdvancedLesson('g8/intro-algebraic-fractions', 'VDC', 12)) {
    const [, b, c, a, limit] = /\(x-(\d+)\)\(x\+(\d+)\)\}\{\(x-(\d+)\)\(x-\d+\)\}.*\[0;(\d+)\]/.exec(q.q).map(Number);
    let count = 0;
    for (let x = 0; x <= limit; x++) {
      const divisor = (x - a) * (x - b);
      if (divisor && (x - b) * (x + c) / divisor > 0) count++;
    }
    assert.strictEqual(answer(q), count, q.q);
  }
  for (const q of generateAdvancedLesson('g10/sign-of-quadratic', 'VDC', 12)) {
    const [, gap, lower, upper, witness] = /x-m-(\d+)\).*\[(-?\d+);(\d+)\].*\$x=(\d+)\$/.exec(q.q).map(Number);
    let count = 0;
    for (let m = witness - gap; m <= witness; m++) {
      if ((witness - m) * (witness - m - gap) >= 0) continue;
      const outside = Array.from({ length: gap - 1 }, (_, i) => m + i + 1).some((x) => x < lower || x > upper);
      if (!outside) count++;
    }
    assert.strictEqual(answer(q), count, q.q);
  }
});

test('kiểm lại điều kiện phép chia phân thức và điểm thi thử bằng liệt kê', () => {
  const answer = (q) => Number((q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, ''));
  for (const q of generateAdvancedLesson('g8/multiply-divide-algebraic-fractions', 'VDC', 12)) {
    const [, b, a, c, limit] = /\{x-(\d+)\}\{x-(\d+)\}:\\dfrac\{x-\d+\}\{x\+(\d+)\}.*đến \$(\d+)\$/.exec(q.q).map(Number);
    let count = 0;
    for (let x = 0; x <= limit; x++) {
      if (x === a || x === -c || x === b) continue;
      if (((x - b) / (x - a)) / ((x - b) / (x + c)) > 0) count++;
    }
    assert.strictEqual(answer(q), count, q.q);
  }
  for (const q of generateAdvancedLesson('g12/exam-format-strategy', 'VDC', 12)) {
    const [, target, extra] = /tổng cộng \$(\d+)\$ ý đúng.*được thêm \$(\d+)\$ đơn vị/.exec(q.q).map(Number);
    const score = [0, 10, 25, 50, 100];
    let highest = 0;
    for (let a = 0; a <= 4; a++) {
      for (let b = 0; b <= 4; b++) {
        for (let c = 0; c <= 4; c++) {
          const d = target - a - b - c;
          if (d >= 0 && d <= 4) highest = Math.max(highest, score[a] + score[b] + score[c] + score[d]);
        }
      }
    }
    assert.strictEqual(answer(q), extra + highest, q.q);
  }
});

test('kiểm lại khoảng cách hai tiếp điểm và số vị trí cắt nhau từ dữ kiện đề', () => {
  const answer = (q) => Number((q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, ''));
  for (const q of generateAdvancedLesson('g9/practice-paper-grade10-2', 'VDC', 12)) {
    const [, radius, distance, multiplier] = /bán kính \$(\d+)\$.*OM=(\d+)\$.*\$(\d+)\\cdot AB/.exec(q.q).map(Number);
    // Put O at (0,0) and M at (distance,0). Both tangencies have x = radius²/distance.
    const ab = 2 * Math.sqrt(radius ** 2 - (radius ** 2 / distance) ** 2);
    assert.ok(Math.abs(answer(q) - multiplier * ab) < 1e-9, q.q);
  }
  for (const q of generateAdvancedLesson('g9/two-circle-positions', 'VDC', 12)) {
    const [, r1, r2, step] = /bán kính \$(\d+)\$ cm và \$(\d+)\$ cm.*bằng \$(\d+)n/.exec(q.q).map(Number);
    let count = 0;
    for (let n = 1; n <= r1 + r2; n++) {
      const d = step * n;
      const chordOffset = (r1 ** 2 - r2 ** 2 + d ** 2) / (2 * d);
      if (r1 ** 2 - chordOffset ** 2 > 1e-10) count++;
    }
    assert.strictEqual(answer(q), count, q.q);
  }
});

test('đáp án trắc nghiệm nằm đúng chỗ (kiểm lại bằng phép tính)', () => {
  // bảng nhân / chia: đọc hai số trong đề, tính lại
  for (const rel of ['g3/six-times-table', 'g3/nine-times-table', 'g2/two-times-table']) {
    for (const q of generateLesson(rel, PER)) {
      const m = q.q.match(/^Tính: \$(\d+)(\\times|:)(\d+)=\$ \?$/);
      if (!m) continue;
      const v = m[2] === ':' ? Number(m[1]) / Number(m[3]) : Number(m[1]) * Number(m[3]);
      const got = q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)].replace(/\$/g, '');
      assert.strictEqual(got, String(v), `${rel}: ${q.q}`);
    }
  }
  // cộng, trừ (số có thể có dấu cách nghìn \,)
  for (const rel of ['g2/regroup-add-2-digit', 'g3/addition-within-10000', 'g4/adding-large-numbers', 'g1/subtract-2-digit-numbers']) {
    for (const q of generateLesson(rel, PER)) {
      const m = q.q.replace(/\\,/g, '').match(/^Tính: \$(\d+)([+-])(\d+)=\$ \?$/);
      if (!m) continue;
      const v = m[2] === '+' ? Number(m[1]) + Number(m[3]) : Number(m[1]) - Number(m[3]);
      const got = (q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, '');
      assert.strictEqual(got, String(v), `${rel}: ${q.q}`);
    }
  }
});
