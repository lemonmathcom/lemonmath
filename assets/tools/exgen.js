/* Lemonmath · LemonMath Tools · exercise generator shared by the Worksheet Generator and Math Practice.
 *
 * Eight topics (whole-number + − × ÷, decimals, fractions, integers, powers, percentages, linear equations, quadratic
 * equations), each with kinds and three levels. Every question comes with its exact answer (rational arithmetic on whole
 * numbers, never floating point), a hint, a step-by-step explanation written like a Vietnamese textbook, and a checker for
 * typed answers. A seed makes a set reproducible; questions in one set are not repeated when the range allows. No eval.
 * Questions and steps are text with $…$ formulas (KaTeX on the page). UMD: window.EXG in the browser, module.exports in Node.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api; else root.EXG = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  // ---------- seeded randomness ----------
  function rng(seed) {
    var s = (Number(seed) >>> 0) || 1;
    var next = function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    return { next: next, int: function (a, b) { return a + Math.floor(next() * (b - a + 1)); }, pick: function (arr) { return arr[Math.floor(next() * arr.length)]; } };
  }
  // ---------- exact rationals { n, d }, d > 0 ----------
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function Q(n, d) { d = d == null ? 1 : d; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; return { n: n / g, d: d / g }; }
  var add = function (a, b) { return Q(a.n * b.d + b.n * a.d, a.d * b.d); }, sub = function (a, b) { return Q(a.n * b.d - b.n * a.d, a.d * b.d); };
  var mul = function (a, b) { return Q(a.n * b.n, a.d * b.d); }, div = function (a, b) { return Q(a.n * b.d, a.d * b.n); };
  var eq = function (a, b) { return a.n === b.n && a.d === b.d; };
  /** decimal places needed to write a rational exactly, or -1 if it recurs */
  function places(q) { var d = q.d, k = 0; while (d % 10 === 0) { d /= 10; k++; } while (d % 2 === 0) { d /= 2; k++; } while (d % 5 === 0) { d /= 5; k++; } return d === 1 ? k : -1; }

  // ---------- text and TeX ----------
  function L(lang) {
    var vi = lang === 'vi';
    var t = {
      vi: vi, times: '\\times', div: vi ? '\\mathbin{:}' : '\\div', dot: '\\cdot',
      int: function (n) { var s = String(Math.abs(n)); if (s.length > 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); return (n < 0 ? '-' : '') + s; },
      p: function (n) { return n < 0 ? '(' + t.int(n) + ')' : t.int(n); },   // a negative operand in brackets
      dec: function (i, k) {   // the decimal i·10^-k
        var neg = i < 0, s = String(Math.abs(i)); while (s.length <= k) s = '0' + s;
        var w = k ? s.slice(0, s.length - k) : s, f = k ? s.slice(s.length - k) : '';
        f = f.replace(/0+$/, '');
        return (neg ? '-' : '') + t.int(Number(w)).replace('-', '') + (f ? (vi ? '{,}' : '.') + f : '');
      },
      q: function (q) {   // a rational as an integer, a terminating decimal is NOT used here: fraction form
        if (q.d === 1) return t.int(q.n);
        return (q.n < 0 ? '-' : '') + '\\dfrac{' + Math.abs(q.n) + '}{' + q.d + '}';
      },
      qd: function (q) {   // a rational as a decimal when it terminates
        var k = places(q); if (k < 0) return t.q(q);
        var i = q.n * Math.pow(10, k) / q.d; return t.dec(Math.round(i), k);
      },
      pq: function (q) { return q.n < 0 ? '\\left(' + t.q(q) + '\\right)' : t.q(q); }
    };
    return t;
  }
  function poly(c, lang) {   // c[0] x^2 + c[1] x + c[2] (any of them may be 0)
    var t = L(lang), out = '', pw = ['x^2', 'x', ''];
    c.forEach(function (k, i) {
      if (!k) return;
      var a = Math.abs(k), coef = a === 1 && pw[i] ? '' : t.int(a);
      out += (out ? (k < 0 ? ' - ' : ' + ') : (k < 0 ? '-' : '')) + coef + pw[i];
    });
    return out || '0';
  }
  function placeParts(n) { var s = String(n), out = []; for (var i = 0; i < s.length; i++) { var v = Number(s[i]) * Math.pow(10, s.length - 1 - i); if (v) out.push(v); } return out; }

  // ---------- topics ----------
  var TOPICS = [
    { id: 'add', grades: [1, 5], range: true, kinds: ['add'] },
    { id: 'sub', grades: [1, 5], range: true, kinds: ['sub'] },
    { id: 'mul', grades: [2, 5], kinds: ['table', 'big'] },
    { id: 'div', grades: [2, 5], kinds: ['table', 'big'] },
    { id: 'dec', grades: [5, 6], kinds: ['add', 'sub', 'mul', 'div'] },
    { id: 'frac', grades: [4, 6], kinds: ['add', 'sub', 'mul', 'div'] },
    { id: 'int', grades: [6, 7], range: true, kinds: ['add', 'sub', 'mul', 'div'] },
    { id: 'pow', grades: [6, 7], kinds: ['value', 'mul', 'div'] },
    { id: 'pct', grades: [5, 7], kinds: ['of', 'what', 'find'] },
    { id: 'lin', grades: [7, 8], kinds: ['basic', 'both', 'paren'] },
    { id: 'quad', grades: [9, 10], kinds: ['monic', 'general'] }
  ];
  var NAMES = {
    vi: { add: 'Phép cộng số tự nhiên', sub: 'Phép trừ số tự nhiên', mul: 'Phép nhân số tự nhiên', div: 'Phép chia số tự nhiên', dec: 'Phép tính với số thập phân', frac: 'Phép tính với phân số', int: 'Số nguyên', pow: 'Luỹ thừa', pct: 'Phần trăm', lin: 'Phương trình bậc nhất một ẩn', quad: 'Phương trình bậc hai một ẩn',
      kinds: { add: 'Phép cộng', sub: 'Phép trừ', mul: 'Phép nhân', div: 'Phép chia', table: 'Trong bảng', big: 'Số có nhiều chữ số', value: 'Tính giá trị', of: 'Tìm giá trị phần trăm của một số', what: 'Tìm tỉ số phần trăm', find: 'Tìm một số biết giá trị phần trăm', basic: 'Dạng ax + b = c', both: 'Ẩn ở hai vế', paren: 'Có dấu ngoặc', monic: 'Hệ số a = 1', general: 'Hệ số a tuỳ ý', mix: 'Trộn các dạng' },
      kindsPow: { mul: 'Nhân hai luỹ thừa cùng cơ số', div: 'Chia hai luỹ thừa cùng cơ số' } },
    en: { add: 'Adding whole numbers', sub: 'Subtracting whole numbers', mul: 'Multiplying whole numbers', div: 'Dividing whole numbers', dec: 'Decimals', frac: 'Fractions', int: 'Integers', pow: 'Powers', pct: 'Percentages', lin: 'Linear equations', quad: 'Quadratic equations',
      kinds: { add: 'Addition', sub: 'Subtraction', mul: 'Multiplication', div: 'Division', table: 'Times tables', big: 'Bigger numbers', value: 'Work out the value', of: 'Percentage of an amount', what: 'One number as a percentage of another', find: 'Find the whole from a percentage', basic: 'ax + b = c', both: 'Unknown on both sides', paren: 'With brackets', monic: 'Leading coefficient 1', general: 'Any leading coefficient', mix: 'Mixed' },
      kindsPow: { mul: 'Multiplying powers of the same base', div: 'Dividing powers of the same base' } }
  };
  function topic(id) { return TOPICS.filter(function (x) { return x.id === id; })[0]; }
  function kindName(tp, k, lang) { var N = NAMES[lang === 'vi' ? 'vi' : 'en']; return tp === 'pow' && N.kindsPow[k] ? N.kindsPow[k] : N.kinds[k]; }

  // the instruction shown above a block of questions of this topic/kind
  function instruction(tp, k, lang) {
    var vi = lang === 'vi';
    if (tp === 'lin' || tp === 'quad') return vi ? 'Giải phương trình:' : 'Solve:';
    if (tp === 'pct') return vi ? 'Trả lời:' : 'Answer:';
    if (tp === 'pow' && k !== 'value') return vi ? 'Viết kết quả dưới dạng một luỹ thừa:' : 'Write as a single power:';
    if (tp === 'frac') return vi ? 'Tính (viết kết quả dưới dạng phân số tối giản):' : 'Work out (give your answer in its simplest form):';
    return vi ? 'Tính:' : 'Work out:';
  }

  // ---------- generators: (R, o, t) -> { q, a: {t, v}, ans, steps, hint } ----------
  var G = {};
  function calcQ(t, tex) { return '$' + tex + ' = \\,?$'; }
  G.add = function (R, o, t) {
    var max = o.max || [20, 100, 1000][o.level - 1], a = R.int(1, max - 1), b = R.int(1, max - a), s = a + b;
    if (max > 20 && a < 10 && b < 10) { a += 10; }
    s = a + b;
    var parts = placeParts(b), chain = [t.int(a) + ' + ' + parts.map(t.int).join(' + ')], run = a;
    parts.forEach(function (p, i) { run += p; if (i < parts.length - 1) chain.push(t.int(run) + ' + ' + parts.slice(i + 1).map(t.int).join(' + ')); });
    return { q: calcQ(t, t.int(a) + ' + ' + t.int(b)), a: { t: 'num', v: Q(s) }, ans: t.int(s), key: 'add' + a + '+' + b,
      steps: parts.length > 1 ? [{ p: t.vi ? 'Tách số thứ hai theo hàng rồi cộng dần:' : 'Split the second number by place value and add one part at a time:', m: [t.int(a) + ' + ' + t.int(b) + ' = ' + chain.join(' = ') + ' = ' + t.int(s)] }] : [{ p: t.vi ? 'Đếm thêm ' + b + ' bắt đầu từ ' + a + ':' : 'Count on ' + b + ' from ' + a + ':', m: [t.int(a) + ' + ' + t.int(b) + ' = ' + t.int(s)] }],
      hint: t.vi ? 'Cộng hàng đơn vị trước, nhớ sang hàng chục nếu được 10 trở lên.' : 'Add the ones first, and carry to the tens if you get 10 or more.' };
  };
  G.sub = function (R, o, t) {
    var max = o.max || [20, 100, 1000][o.level - 1], a = R.int(Math.min(max, 2), max), b = R.int(1, a - 1 || 1), r = a - b;
    if (a <= b) { a = b + 1; r = 1; }
    var parts = placeParts(b), chain = [], run = a;
    parts.forEach(function (p, i) { run -= p; if (i < parts.length - 1) chain.push(t.int(run) + ' - ' + parts.slice(i + 1).map(t.int).join(' - ')); });
    return { q: calcQ(t, t.int(a) + ' - ' + t.int(b)), a: { t: 'num', v: Q(r) }, ans: t.int(r), key: 'sub' + a + '-' + b,
      steps: [{ p: t.vi ? (parts.length > 1 ? 'Tách số trừ theo hàng rồi trừ dần:' : 'Đếm lùi:') : (parts.length > 1 ? 'Split the number being taken away by place value and subtract one part at a time:' : 'Count back:'), m: [t.int(a) + ' - ' + t.int(b) + ' = ' + (parts.length > 1 ? t.int(a) + ' - ' + parts.map(t.int).join(' - ') + ' = ' + chain.concat([]).join(' = ') + (chain.length ? ' = ' : '') : '') + t.int(r)] },
        { p: t.vi ? 'Thử lại bằng phép cộng: $' + t.int(r) + ' + ' + t.int(b) + ' = ' + t.int(a) + '$.' : 'Check by adding: $' + t.int(r) + ' + ' + t.int(b) + ' = ' + t.int(a) + '$.' }],
      hint: t.vi ? 'Hàng đơn vị không đủ để trừ thì mượn 1 chục từ hàng chục.' : 'If there are not enough ones, exchange 1 ten for 10 ones.' };
  };
  G.mul = function (R, o, t, k) {
    var a, b;
    if (k === 'table') { a = R.int(2, 9); b = R.int(o.level === 1 ? 1 : 0, 10); }
    else if (o.level < 3) { a = R.int(o.level === 1 ? 11 : 101, o.level === 1 ? 99 : 999); b = R.int(2, 9); }
    else { a = R.int(12, 99); b = R.int(12, 99); }
    var p = a * b, steps;
    if (k === 'table') steps = [{ p: t.vi ? 'Theo bảng nhân ' + a + ':' : 'From the ' + a + ' times table:', m: [t.int(a) + ' \\times ' + t.int(b) + ' = ' + t.int(p)] }];
    else if (b < 10) { var pa = placeParts(a); steps = [{ p: t.vi ? 'Tách thừa số thứ nhất theo hàng, nhân từng phần rồi cộng lại:' : 'Split the first number by place value, multiply each part, then add:', m: [t.int(a) + ' \\times ' + b + ' = ' + pa.map(function (x) { return t.int(x) + ' \\times ' + b; }).join(' + ') + ' = ' + pa.map(function (x) { return t.int(x * b); }).join(' + ') + ' = ' + t.int(p)] }]; }
    else { var tb = Math.floor(b / 10) * 10, ub = b % 10; steps = [{ p: t.vi ? 'Tách thừa số thứ hai thành chục và đơn vị:' : 'Split the second number into tens and ones:', m: [t.int(a) + ' \\times ' + b + ' = ' + t.int(a) + ' \\times ' + tb + (ub ? ' + ' + t.int(a) + ' \\times ' + ub : '') + ' = ' + t.int(a * tb) + (ub ? ' + ' + t.int(a * ub) : '') + ' = ' + t.int(p)] }]; }
    return { q: calcQ(t, t.int(a) + ' \\times ' + t.int(b)), a: { t: 'num', v: Q(p) }, ans: t.int(p), key: 'mul' + a + 'x' + b, steps: steps,
      hint: t.vi ? 'Nhân lần lượt từng hàng, từ hàng đơn vị, rồi cộng các kết quả.' : 'Multiply each place value in turn, starting with the ones, then add the results.' };
  };
  G.div = function (R, o, t, k) {
    var d, q;
    if (k === 'table') { d = R.int(2, 9); q = R.int(1, 10); }
    else if (o.level < 3) { d = R.int(2, 9); q = R.int(o.level === 1 ? 11 : 101, o.level === 1 ? 99 : 999); }
    else { d = R.int(11, 49); q = R.int(12, 99); }
    var a = d * q;
    return { q: calcQ(t, t.int(a) + ' ' + t.div + ' ' + t.int(d)), a: { t: 'num', v: Q(q) }, ans: t.int(q), key: 'div' + a + ':' + d,
      steps: [{ p: t.vi ? 'Đặt tính rồi chia từ trái sang phải. Kết quả:' : 'Use short (or long) division from left to right. Result:', m: [t.int(a) + ' ' + t.div + ' ' + t.int(d) + ' = ' + t.int(q)] },
        { p: t.vi ? 'Thử lại bằng phép nhân: $' + t.int(q) + ' \\times ' + t.int(d) + ' = ' + t.int(a) + '$.' : 'Check by multiplying: $' + t.int(q) + ' \\times ' + t.int(d) + ' = ' + t.int(a) + '$.' }],
      hint: t.vi ? 'Nhẩm xem số chia nhân với bao nhiêu thì gần bằng số bị chia nhất.' : 'Think: what times the divisor gets closest to the number?' };
  };
  G.dec = function (R, o, t, k) {
    var kp = o.level === 1 ? 1 : 2, A, B, ka, kb, r, steps, sym;
    var dq = function (i, kk) { return Q(i, Math.pow(10, kk)); };
    if (k === 'add' || k === 'sub') {
      ka = R.int(1, kp); kb = R.int(1, kp); A = R.int(Math.pow(10, ka), 99 * Math.pow(10, ka)); B = R.int(Math.pow(10, kb - 1) + 1, 50 * Math.pow(10, kb));
      var a = dq(A, ka), b = dq(B, kb);
      if (k === 'sub' && div(a, b).n < div(a, b).d) { var tA = A, tk = ka; A = B; ka = kb; B = tA; kb = tk; a = dq(A, ka); b = dq(B, kb); }
      r = k === 'add' ? add(a, b) : sub(a, b); sym = k === 'add' ? ' + ' : ' - ';
      var km = Math.max(ka, kb), pad = function (i, kk) { var s = t.dec(i * Math.pow(10, km - kk), km); return s; };
      steps = [{ p: t.vi ? 'Đặt tính thẳng cột: dấu phẩy thẳng dấu phẩy, viết thêm chữ số 0 cho đủ số chữ số ở phần thập phân, rồi ' + (k === 'add' ? 'cộng' : 'trừ') + ' như số tự nhiên:' : 'Line up the decimal points, fill in zeros so both have the same number of decimal places, then ' + (k === 'add' ? 'add' : 'subtract') + ' as with whole numbers:', m: [t.dec(A, ka) + sym + t.dec(B, kb) + ' = ' + pad(A, ka) + sym + pad(B, kb) + ' = ' + t.qd(r)] }];
      return { q: calcQ(t, t.dec(A, ka) + sym + t.dec(B, kb)), a: { t: 'num', v: r }, ans: t.qd(r), key: 'dec' + k + A + '/' + ka + B + '/' + kb, steps: steps,
        hint: t.vi ? 'Viết các số thẳng cột sao cho các dấu phẩy thẳng hàng.' : 'Write the numbers in columns with the decimal points lined up.' };
    }
    if (k === 'mul') {
      ka = R.int(1, kp); kb = o.level === 1 ? 0 : R.int(0, 1);
      A = R.int(Math.pow(10, ka - 1) + 1, 12 * Math.pow(10, ka)); B = kb ? R.int(2, 99) : R.int(2, 9);
      if (A % 10 === 0) A++;
      r = mul(dq(A, ka), dq(B, kb));
      steps = [{ p: t.vi ? 'Nhân như nhân số tự nhiên: $' + t.int(A) + ' \\times ' + t.int(B) + ' = ' + t.int(A * B) + '$. Hai thừa số có tất cả ' + (ka + kb) + ' chữ số ở phần thập phân, nên ta dùng dấu phẩy tách ra ' + (ka + kb) + ' chữ số ở tận cùng bên phải:' : 'Multiply as whole numbers: $' + t.int(A) + ' \\times ' + t.int(B) + ' = ' + t.int(A * B) + '$. The two numbers have ' + (ka + kb) + ' decimal place' + (ka + kb > 1 ? 's' : '') + ' between them, so the answer has ' + (ka + kb) + ':', m: [t.dec(A, ka) + ' \\times ' + t.dec(B, kb) + ' = ' + t.qd(r)] }];
      return { q: calcQ(t, t.dec(A, ka) + ' \\times ' + t.dec(B, kb)), a: { t: 'num', v: r }, ans: t.qd(r), key: 'decmul' + A + '/' + ka + 'x' + B + '/' + kb, steps: steps,
        hint: t.vi ? 'Bỏ dấu phẩy, nhân như số tự nhiên, rồi đếm số chữ số ở phần thập phân của cả hai thừa số.' : 'Ignore the points, multiply, then count the decimal places in both numbers.' };
    }
    // division with a terminating answer: dividend = quotient × divisor
    var kq = R.int(1, kp), Qi = R.int(Math.pow(10, kq - 1) + 1, 30 * Math.pow(10, kq)), dv, kd = o.level === 3 ? 1 : 0;
    if (Qi % 10 === 0) Qi++;
    dv = kd ? R.pick([2, 4, 5, 12, 15, 25]) : R.int(2, 9);
    var qv = dq(Qi, kq), dd = dq(dv, kd), a2 = mul(qv, dd), ka2 = places(a2);
    var Ai = Math.round(a2.n * Math.pow(10, ka2) / a2.d);
    steps = kd ? [{ p: t.vi ? 'Số chia là số thập phân: chuyển dấu phẩy của số bị chia và số chia sang bên phải cùng một chữ số, rồi chia:' : 'The divisor is a decimal: move the decimal point one place right in both numbers, then divide:', m: [t.dec(Ai, ka2) + ' ' + t.div + ' ' + t.dec(dv, kd) + ' = ' + t.qd(mul(a2, Q(10))) + ' ' + t.div + ' ' + t.int(dv) + ' = ' + t.qd(qv)] }]
      : [{ p: t.vi ? 'Chia như chia số tự nhiên; khi chia xong phần nguyên, viết dấu phẩy vào thương rồi chia tiếp:' : 'Divide as with whole numbers; when you reach the decimal point, put the point in the answer and carry on:', m: [t.dec(Ai, ka2) + ' ' + t.div + ' ' + t.int(dv) + ' = ' + t.qd(qv)] }];
    steps.push({ p: t.vi ? 'Thử lại: $' + t.qd(qv) + ' \\times ' + t.dec(dv, kd) + ' = ' + t.dec(Ai, ka2) + '$.' : 'Check: $' + t.qd(qv) + ' \\times ' + t.dec(dv, kd) + ' = ' + t.dec(Ai, ka2) + '$.' });
    return { q: calcQ(t, t.dec(Ai, ka2) + ' ' + t.div + ' ' + t.dec(dv, kd)), a: { t: 'num', v: qv }, ans: t.qd(qv), key: 'decdiv' + Ai + '/' + ka2 + ':' + dv, steps: steps,
      hint: t.vi ? 'Thương nhân lại với số chia phải bằng số bị chia.' : 'The answer times the divisor must give the number you started with.' };
  };
  function fracSteps(a, b, op, r, t) {   // textbook steps for a op b, a and b already simplest
    var st = [], sym = { add: ' + ', sub: ' - ', mul: ' \\times ', div: ' ' + t.div + ' ' }[op], head = t.q(a) + sym + t.pq(b);
    if (op === 'add' || op === 'sub') {
      var M = lcm(a.d, b.d), x = a.n * (M / a.d), y = b.n * (M / b.d), raw = op === 'add' ? x + y : x - y;
      if (a.d === b.d) st.push({ p: t.vi ? 'Hai phân số cùng mẫu số: ' + (op === 'add' ? 'cộng' : 'trừ') + ' hai tử số, giữ nguyên mẫu số.' : 'Same denominator: ' + (op === 'add' ? 'add' : 'subtract') + ' the numerators and keep the denominator.', m: [head + ' = \\dfrac{' + t.p(a.n) + (op === 'add' ? ' + ' : ' - ') + t.p(b.n) + '}{' + M + '} = ' + t.q({ n: raw, d: M }).replace(/\\dfrac\{(\d+)\}\{(\d+)\}/, '\\dfrac{$1}{$2}')] });
      else {
        st.push({ p: t.vi ? 'Quy đồng mẫu số. Mẫu số chung nhỏ nhất là BCNN($' + a.d + '$, $' + b.d + '$) $= ' + M + '$:' : 'Use a common denominator: the lowest one is lcm($' + a.d + '$, $' + b.d + '$) $= ' + M + '$:', m: [t.q(a) + ' = \\dfrac{' + x + '}{' + M + '}', t.q(b) + ' = \\dfrac{' + y + '}{' + M + '}'] });
        st.push({ p: t.vi ? (op === 'add' ? 'Cộng' : 'Trừ') + ' hai tử số, giữ nguyên mẫu số chung:' : (op === 'add' ? 'Add' : 'Subtract') + ' the numerators over the common denominator:', m: [head + ' = \\dfrac{' + t.p(x) + (op === 'add' ? ' + ' : ' - ') + t.p(y) + '}{' + M + '} = ' + (raw < 0 ? '-' : '') + '\\dfrac{' + Math.abs(raw) + '}{' + M + '}'] });
      }
      if (gcd(raw, M) > 1 && raw) st.push({ p: t.vi ? 'Rút gọn: chia cả tử và mẫu cho $' + gcd(raw, M) + '$:' : 'Simplify: divide the top and bottom by $' + gcd(raw, M) + '$:', m: [(raw < 0 ? '-' : '') + '\\dfrac{' + Math.abs(raw) + '}{' + M + '} = ' + t.q(r)] });
      return st;
    }
    var bb = b;
    if (op === 'div') { bb = Q(b.d, b.n); st.push({ p: t.vi ? 'Chia cho một phân số là nhân với phân số đảo ngược của nó:' : 'Dividing by a fraction is multiplying by its reciprocal:', m: [head + ' = ' + t.q(a) + ' \\times ' + t.pq(bb)] }); }
    var N = a.n * bb.n, D = a.d * bb.d;
    st.push({ p: t.vi ? 'Nhân tử với tử, mẫu với mẫu' + (gcd(N, D) > 1 ? ', rồi rút gọn' : '') + ':' : 'Multiply the numerators and the denominators' + (gcd(N, D) > 1 ? ', then simplify' : '') + ':', m: [t.q(a) + ' \\times ' + t.pq(bb) + ' = ' + (N < 0 ? '-' : '') + '\\dfrac{' + Math.abs(a.n) + ' \\times ' + Math.abs(bb.n) + '}{' + a.d + ' \\times ' + bb.d + '} = ' + (gcd(N, D) > 1 ? (N < 0 ? '-' : '') + '\\dfrac{' + Math.abs(N) + '}{' + D + '} = ' : '') + t.q(r)] });
    return st;
  }
  G.frac = function (R, o, t, k) {
    var md = [6, 10, 12][o.level - 1], a, b;
    var f = function (neg) { var d = R.int(2, md), n = R.int(1, d - 1 + (o.level > 1 ? d : 0)); if (neg && R.next() < 0.4) n = -n; return Q(n, d); };
    for (var tries = 0; tries < 50; tries++) {
      a = f(o.level === 3); b = f(o.level === 3);
      if (o.level === 1 && (k === 'add' || k === 'sub')) { b = Q(R.int(1, a.d), a.d); if (b.d !== a.d) continue; }
      if (a.d === 1 || b.d === 1) continue;
      if (k === 'sub' && o.level < 3 && sub(a, b).n < 0) { var tmp = a; a = b; b = tmp; }
      if (k === 'div' && b.n === 0) continue;
      if (k === 'sub' && eq(a, b)) continue;
      break;
    }
    var r = k === 'add' ? add(a, b) : k === 'sub' ? sub(a, b) : k === 'mul' ? mul(a, b) : div(a, b);
    var sym = { add: ' + ', sub: ' - ', mul: ' \\times ', div: ' ' + t.div + ' ' }[k];
    return { q: calcQ(t, t.q(a) + sym + t.pq(b)), a: { t: 'num', v: r, simplest: true }, ans: t.q(r), key: 'frac' + k + a.n + '/' + a.d + ',' + b.n + '/' + b.d, steps: fracSteps(a, b, k, r, t),
      hint: t.vi ? ({ add: 'Quy đồng mẫu số trước khi cộng.', sub: 'Quy đồng mẫu số trước khi trừ.', mul: 'Tử nhân tử, mẫu nhân mẫu, rồi rút gọn.', div: 'Đổi phép chia thành phép nhân với phân số đảo ngược.' })[k]
        : ({ add: 'Find a common denominator first.', sub: 'Find a common denominator first.', mul: 'Top times top, bottom times bottom, then simplify.', div: 'Turn the division into multiplying by the reciprocal.' })[k] };
  };
  G.int = function (R, o, t, k) {
    var m = o.max || [20, 50, 100][o.level - 1], mm = Math.min(m, [10, 12, 15][o.level - 1]), a, b, r;
    var nz = function (lim) { var v = 0; while (!v) v = R.int(-lim, lim); return v; };
    if (k === 'mul') { a = nz(mm); b = nz(mm); r = a * b; }
    else if (k === 'div') { b = nz(mm); r = nz(mm); a = b * r; }
    else { a = nz(m); b = nz(m); if (a > 0 && b > 0) b = -b; r = k === 'add' ? a + b : a - b; }
    var sym = { add: ' + ', sub: ' - ', mul: ' \\cdot ', div: ' ' + t.div + ' ' }[k], steps = [];
    if (k === 'sub') steps.push({ p: t.vi ? 'Trừ một số nguyên là cộng với số đối của nó:' : 'Subtracting an integer is adding its opposite:', m: [t.int(a) + ' - ' + t.p(b) + ' = ' + t.int(a) + ' + ' + t.p(-b)] });
    if (k === 'add' || k === 'sub') {
      var x = a, y = k === 'add' ? b : -b;
      steps.push({ p: t.vi ? ((x < 0) === (y < 0) ? 'Hai số cùng dấu: cộng hai giá trị tuyệt đối rồi đặt dấu chung trước kết quả.' : 'Hai số khác dấu: lấy giá trị tuyệt đối lớn trừ giá trị tuyệt đối nhỏ, đặt dấu của số có giá trị tuyệt đối lớn hơn trước kết quả.')
        : ((x < 0) === (y < 0) ? 'Same signs: add the sizes and keep the sign.' : 'Different signs: subtract the smaller size from the larger, and use the sign of the number with the larger size.'), m: [t.int(x) + ' + ' + t.p(y) + ' = ' + t.int(r)] });
    } else steps.push({ p: t.vi ? ((a < 0) === (b < 0) ? 'Hai số cùng dấu: tích (thương) là số dương.' : 'Hai số khác dấu: tích (thương) là số âm.') + ' ' + (k === 'mul' ? 'Nhân hai giá trị tuyệt đối:' : 'Chia hai giá trị tuyệt đối:') : ((a < 0) === (b < 0) ? 'Same signs give a positive answer.' : 'Different signs give a negative answer.') + ' ' + (k === 'mul' ? 'Multiply the sizes:' : 'Divide the sizes:'), m: [t.int(a) + sym + t.p(b) + ' = ' + t.int(r)] });
    return { q: calcQ(t, t.int(a) + sym + t.p(b)), a: { t: 'num', v: Q(r) }, ans: t.int(r), key: 'int' + k + a + ',' + b, steps: steps,
      hint: t.vi ? 'Xác định dấu của kết quả trước, rồi tính phần số.' : 'Decide the sign of the answer first, then work out the number.' };
  };
  G.pow = function (R, o, t, k) {
    if (k === 'value') {
      var base, e, v;
      for (var tries = 0; tries < 50; tries++) {
        base = o.level === 1 ? R.int(2, 5) : o.level === 2 ? R.int(2, 10) : R.int(-6, 10); e = o.level === 1 ? R.int(2, 4) : o.level === 2 ? R.int(2, 5) : R.int(0, 5);
        if (base === 0 || base === 1 || base === -1) continue;
        v = Math.pow(base, e); if (Math.abs(v) <= 100000) break;
      }
      var bt = base < 0 ? '(' + base + ')' : String(base);
      var exp = e === 0 ? (t.vi ? 'Mọi số khác $0$ luỹ thừa $0$ đều bằng $1$:' : 'Any non-zero number to the power $0$ is $1$:') : e === 1 ? (t.vi ? 'Luỹ thừa bậc $1$ của một số bằng chính số đó:' : 'Any number to the power $1$ is itself:') : (t.vi ? 'Nhân ' + e + ' thừa số bằng nhau:' : 'Multiply ' + e + ' equal factors:');
      return { q: calcQ(t, bt + '^{' + e + '}'), a: { t: 'num', v: Q(v) }, ans: t.int(v), key: 'pow' + base + '^' + e,
        steps: [{ p: exp, m: [bt + '^{' + e + '} = ' + (e > 1 ? new Array(e + 1).join(bt + ' \\cdot ').slice(0, -7) + ' = ' : '') + t.int(v)] }].concat(base < 0 && e > 1 ? [{ p: t.vi ? 'Cơ số âm: số mũ ' + (e % 2 ? 'lẻ thì kết quả âm.' : 'chẵn thì kết quả dương.') : 'A negative base: an ' + (e % 2 ? 'odd power is negative.' : 'even power is positive.') }] : []),
        hint: t.vi ? '$a^n$ là tích của $n$ thừa số $a$.' : '$a^n$ means $n$ factors of $a$ multiplied together.' };
    }
    var b2 = R.int(2, o.level === 3 ? 12 : 9), m = R.int(2, 12), n = R.int(2, 9);
    if (k === 'div' && m <= n) { var tmp = m; m = n + 1; n = tmp; if (m <= n) m = n + 2; }
    var res = k === 'mul' ? m + n : m - n;
    return { q: '$' + b2 + '^{' + m + '}' + (k === 'mul' ? ' \\cdot ' : ' ' + t.div + ' ') + b2 + '^{' + n + '} = \\,?$', a: { t: 'pow', b: b2, e: res }, ans: b2 + '^{' + res + '}', key: 'pow' + k + b2 + ',' + m + ',' + n,
      steps: [{ p: t.vi ? (k === 'mul' ? 'Khi nhân hai luỹ thừa cùng cơ số, ta giữ nguyên cơ số và cộng các số mũ:' : 'Khi chia hai luỹ thừa cùng cơ số (khác 0), ta giữ nguyên cơ số và trừ các số mũ:') : (k === 'mul' ? 'To multiply powers of the same base, keep the base and add the exponents:' : 'To divide powers of the same (non-zero) base, keep the base and subtract the exponents:'), m: [b2 + '^{' + m + '}' + (k === 'mul' ? ' \\cdot ' : ' ' + t.div + ' ') + b2 + '^{' + n + '} = ' + b2 + '^{' + m + (k === 'mul' ? ' + ' : ' - ') + n + '} = ' + b2 + '^{' + res + '}'] }],
      hint: t.vi ? (k === 'mul' ? '$a^m \\cdot a^n = a^{m+n}$' : '$a^m : a^n = a^{m-n}$') : (k === 'mul' ? '$a^m \\cdot a^n = a^{m+n}$' : '$a^m \\div a^n = a^{m-n}$') };
  };
  G.pct = function (R, o, t, k) {
    var P = o.level === 1 ? [10, 20, 25, 50, 75] : o.level === 2 ? [5, 10, 15, 20, 25, 30, 40, 60, 75, 80] : [2, 4, 5, 8, 12, 15, 35, 45, 120, 150];
    var p = R.pick(P), unit = 100 / gcd(p, 100), y = unit * R.int(1, o.level === 3 ? 40 : 20), v = p * y / 100;
    if (k === 'of') return { q: t.vi ? 'Tìm $' + p + '\\%$ của $' + t.int(y) + '$.' : 'Find $' + p + '\\%$ of $' + t.int(y) + '$.', a: { t: 'num', v: Q(v) }, ans: t.int(v), key: 'pof' + p + ',' + y,
      steps: [{ p: t.vi ? 'Muốn tìm $' + p + '\\%$ của $' + t.int(y) + '$, ta nhân $' + t.int(y) + '$ với $\\dfrac{' + p + '}{100}$:' : 'To find $' + p + '\\%$ of $' + t.int(y) + '$, multiply $' + t.int(y) + '$ by $\\dfrac{' + p + '}{100}$:', m: [t.int(y) + ' \\times \\dfrac{' + p + '}{100} = ' + t.int(v)] }],
      hint: t.vi ? '$p\\%$ của một số là số đó nhân với $\\dfrac{p}{100}$.' : '$p\\%$ of an amount is the amount times $\\dfrac{p}{100}$.' };
    if (k === 'what') return { q: t.vi ? '$' + t.int(v) + '$ bằng bao nhiêu phần trăm của $' + t.int(y) + '$?' : 'What percentage of $' + t.int(y) + '$ is $' + t.int(v) + '$?', a: { t: 'num', v: Q(p), pct: true }, ans: p + '\\%', key: 'pwh' + v + ',' + y,
      steps: [{ p: t.vi ? 'Tỉ số phần trăm của $' + t.int(v) + '$ và $' + t.int(y) + '$ là:' : 'Divide and multiply by $100\\%$:', m: [(t.vi ? '\\dfrac{' + t.int(v) + '}{' + t.int(y) + '} \\cdot 100\\% = ' : '\\dfrac{' + t.int(v) + '}{' + t.int(y) + '} \\times 100\\% = ') + p + '\\%'] }],
      hint: t.vi ? 'Lấy số thứ nhất chia số thứ hai rồi nhân với $100\\%$.' : 'Divide the part by the whole, then multiply by $100\\%$.' };
    return { q: t.vi ? 'Biết $' + p + '\\%$ của một số là $' + t.int(v) + '$. Tìm số đó.' : '$' + p + '\\%$ of a number is $' + t.int(v) + '$. Find the number.', a: { t: 'num', v: Q(y) }, ans: t.int(y), key: 'pfi' + p + ',' + v,
      steps: [{ p: t.vi ? 'Muốn tìm một số biết $' + p + '\\%$ của nó là $' + t.int(v) + '$, ta lấy $' + t.int(v) + '$ chia cho $\\dfrac{' + p + '}{100}$:' : 'Divide $' + t.int(v) + '$ by $\\dfrac{' + p + '}{100}$:', m: [t.int(v) + ' ' + t.div + ' \\dfrac{' + p + '}{100} = ' + t.int(v) + ' \\times \\dfrac{100}{' + p + '} = ' + t.int(y)] }],
      hint: t.vi ? 'Số cần tìm nhân với $\\dfrac{' + p + '}{100}$ phải được $' + t.int(v) + '$.' : 'The number times $\\dfrac{' + p + '}{100}$ must give $' + t.int(v) + '$.' };
  };
  G.lin = function (R, o, t, k) {
    var nz = function (a, b) { var v = 0; while (!v) v = R.int(a, b); return v; };
    var x = o.level === 1 ? R.int(1, 10) : nz(-12, 12), a = o.level === 1 ? R.int(2, 9) : nz(-9, 9), b, c, d, eqs = [], q;
    if (a === 1) a = 2;
    var fx = o.nice === false && o.level === 3 ? Q(R.int(1, 9) * (R.next() < 0.5 ? -1 : 1), R.pick([2, 3, 4, 5])) : Q(x);
    if (fx.d === 1) x = fx.n;
    var X = fx, side = function (cf, k0) { return poly([0, cf, k0], t.vi ? 'vi' : 'en'); };
    if (k === 'basic') {
      b = nz(-20, 20); var cQ = add(mul(Q(a), X), Q(b));
      if (cQ.d !== 1) { b = b * cQ.d; } cQ = add(mul(Q(a), X), Q(b));
      q = side(a, b) + ' = ' + t.q(cQ);
      eqs = [q, side(a, 0) + ' = ' + t.q(cQ) + (b < 0 ? ' + ' + t.int(-b) : ' - ' + t.int(b)), side(a, 0) + ' = ' + t.q(sub(cQ, Q(b))), 'x = ' + t.q(sub(cQ, Q(b))) + ' ' + t.div + ' ' + t.p(a), 'x = ' + t.q(X)];
    } else if (k === 'both') {
      c = nz(-9, 9); if (c === a) c = a + 1; b = nz(-20, 20);
      var dd = sub(add(mul(Q(a - c), X), Q(b)), Q(0)); d = dd; if (d.d !== 1) { b *= d.d; d = add(mul(Q(a - c), X), Q(b)); }
      q = side(a, b) + ' = ' + side(c, d.n);
      eqs = [q, side(a, 0) + (c < 0 ? ' + ' + side(-c, 0) : ' - ' + side(c, 0)) + ' = ' + t.int(d.n) + (b < 0 ? ' + ' + t.int(-b) : ' - ' + t.int(b)), side(a - c, 0) + ' = ' + t.int(d.n - b), 'x = ' + t.q(X)];
    } else {
      b = nz(-9, 9); var cP = mul(Q(a), add(X, Q(b)));
      if (cP.d !== 1) { x = Math.round(X.n / X.d) || 1; X = Q(x); cP = mul(Q(a), add(X, Q(b))); }
      q = t.int(a) + '(' + side(1, b) + ') = ' + t.q(cP);
      eqs = [q, side(a, a * b) + ' = ' + t.q(cP), side(a, 0) + ' = ' + t.q(sub(cP, Q(a * b))), 'x = ' + t.q(X)];
    }
    var check = q.split(' = ')[0];
    return { q: '$' + q + '$', a: { t: 'num', v: X, eqn: true }, ans: 'x = ' + t.q(X), key: 'lin' + q,
      steps: [{ p: t.vi ? 'Chuyển các hạng tử chứa $x$ sang một vế, các số sang vế kia (nhớ đổi dấu), rồi chia hai vế cho hệ số của $x$:' : 'Collect the $x$ terms on one side and the numbers on the other (changing sign when a term crosses), then divide by the coefficient of $x$:', m: eqs.map(function (e, i) { return (i ? '\\Leftrightarrow\\ ' : '') + e; }) },
        { p: t.vi ? 'Vậy phương trình có nghiệm $x = ' + t.q(X) + '$.' : 'So the solution is $x = ' + t.q(X) + '$.' }],
      hint: t.vi ? 'Muốn tìm $x$ trong $ax = c$ thì lấy $c$ chia cho $a$.' : 'From $ax = c$, divide $c$ by $a$ to get $x$.', check: check };
  };
  G.quad = function (R, o, t, k) {
    var a = 1, r1, r2, cf, roots, kind = 'two';
    var nz = function (lo, hi) { var v = 0; while (!v) v = R.int(lo, hi); return v; };
    if (k === 'monic') {
      r1 = nz(-8, 8); r2 = nz(-8, 8); if (o.level === 3 && R.next() < 0.25) r2 = r1;
      cf = [1, -(r1 + r2), r1 * r2]; roots = r1 === r2 ? [Q(r1)] : [Q(Math.min(r1, r2)), Q(Math.max(r1, r2))];
    } else {
      a = R.int(2, o.level === 3 ? 4 : 3);
      if (o.level === 3 && R.next() < 0.2) { var bb = R.int(-4, 4), cc = R.int(Math.floor(bb * bb / (4 * a)) + 1, 9); cf = [a, bb, cc]; roots = []; kind = 'none'; }
      else {
        var p1 = nz(-6, 6), q1 = o.level === 3 && o.nice !== false ? R.pick([1, a]) : 1, p2 = nz(-6, 6);
        // a(x − p1/q1)(x − p2) with a divisible by q1
        var A = a, B = -(a * p1 / q1 + a * p2), C = a * p1 / q1 * p2;
        if (q1 !== 1 && gcd(p1, q1) !== 1) { q1 = 1; B = -(a * p1 + a * p2); C = a * p1 * p2; }
        cf = [A, B, C]; var x1 = Q(p1, q1), x2 = Q(p2);
        roots = eq(x1, x2) ? [x1] : (x1.n * x2.d < x2.n * x1.d ? [x1, x2] : [x2, x1]);
      }
    }
    if (kind !== 'none' && roots.length === 1) kind = 'double';
    var A2 = cf[0], B2 = cf[1], C2 = cf[2], D = B2 * B2 - 4 * A2 * C2, sq = Math.round(Math.sqrt(Math.max(D, 0)));
    var steps = [{ p: t.vi ? 'Phương trình có $a = ' + A2 + '$, $b = ' + B2 + '$, $c = ' + C2 + '$. Tính biệt thức:' : 'Here $a = ' + A2 + '$, $b = ' + B2 + '$, $c = ' + C2 + '$. Work out the discriminant:', m: ['\\Delta = b^2 - 4ac = ' + t.p(B2) + '^2 - 4 \\cdot ' + t.p(A2) + ' \\cdot ' + t.p(C2) + ' = ' + D] }];
    if (D < 0) steps.push({ p: t.vi ? 'Vì $\\Delta < 0$ nên phương trình vô nghiệm.' : 'Since $\\Delta < 0$, there are no real solutions.' });
    else if (D === 0) steps.push({ p: t.vi ? 'Vì $\\Delta = 0$ nên phương trình có nghiệm kép:' : 'Since $\\Delta = 0$, there is one repeated solution:', m: ['x_1 = x_2 = -\\dfrac{b}{2a} = ' + t.q(roots[0])] });
    else steps.push({ p: t.vi ? 'Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt, với $\\sqrt{\\Delta} = ' + sq + '$:' : 'Since $\\Delta > 0$, there are two different solutions, with $\\sqrt{\\Delta} = ' + sq + '$:', m: ['x_1 = \\dfrac{-b + \\sqrt{\\Delta}}{2a} = \\dfrac{' + (-B2) + ' + ' + sq + '}{' + (2 * A2) + '} = ' + t.q(Q(-B2 + sq, 2 * A2)), 'x_2 = \\dfrac{-b - \\sqrt{\\Delta}}{2a} = \\dfrac{' + (-B2) + ' - ' + sq + '}{' + (2 * A2) + '} = ' + t.q(Q(-B2 - sq, 2 * A2))] });
    var shown = D > 0 ? [Q(-B2 + sq, 2 * A2), Q(-B2 - sq, 2 * A2)] : roots;   // x1, x2 in the order of the formula
    var ans = kind === 'none' ? (t.vi ? '\\text{Vô nghiệm}' : '\\text{No real solutions}') : shown.map(function (r, i) { return (shown.length > 1 ? 'x_' + (i + 1) : 'x') + ' = ' + t.q(r); }).join(';\\ ');
    return { q: '$' + poly(cf, t.vi ? 'vi' : 'en') + ' = 0$', a: kind === 'none' ? { t: 'none' } : { t: 'set', v: roots }, ans: ans, key: 'quad' + cf.join(','), steps: steps,
      hint: t.vi ? 'Tính $\\Delta = b^2 - 4ac$ rồi xét dấu của $\\Delta$.' : 'Work out $\\Delta = b^2 - 4ac$ and look at its sign.' };
  };

  /** one question. o: { topic, kind ('mix' allowed), level 1–3, max, nice, lang } */
  function make(R, o) {
    var tp = topic(o.topic) || TOPICS[0], kinds = tp.kinds, k = o.kind && o.kind !== 'mix' && kinds.indexOf(o.kind) >= 0 ? o.kind : kinds[Math.floor(R.next() * kinds.length)];
    var t = L(o.lang), p = G[tp.id](R, { level: Math.max(1, Math.min(3, Number(o.level) || 1)), max: o.max ? Math.max(5, Math.min(1000000, Number(o.max))) : 0, nice: o.nice }, t, k);
    p.topic = tp.id; p.kind = k;
    return p;
  }
  /** a set of n different questions (when the range allows), reproducible from seed */
  function set(o, n, seed) {
    var R = rng(seed), out = [], seen = {};
    for (var tries = 0; out.length < n && tries < n * 60; tries++) {
      var p = make(R, o);
      if (seen[p.key] && tries < n * 50) continue;
      seen[p.key] = 1; out.push(p);
    }
    return out;
  }

  // ---------- reading and checking a typed answer ----------
  /** text -> rational, or null. Accepts 12, -3, 2,5 / 2.5, 3/4, 1 1/2, 25% (for percentages) */
  function readNum(s, lang) {
    s = String(s || '').trim().replace(/[−–]/g, '-').replace(/\s*\/\s*/g, '/').replace(/%$/, '').trim();
    if (lang !== 'vi') s = s.replace(/,(?=\d{3}(\D|$))/g, '');
    s = s.replace(/\s(?=\d{3}(\D|$))/g, '');
    var m;
    if ((m = /^(-?)(\d+) (\d+)\/(\d+)$/.exec(s))) { var d = Number(m[4]); if (!d) return null; var v = Q(Number(m[2]) * d + Number(m[3]), d); return m[1] ? Q(-v.n, v.d) : v; }
    if ((m = /^(-?\d+)\/(-?\d+)$/.exec(s))) return Number(m[2]) ? Q(Number(m[1]), Number(m[2])) : null;
    if ((m = /^(-?)(\d*)[.,](\d+)$/.exec(s))) { var q = Q(Number((m[2] || '0') + m[3]), Math.pow(10, m[3].length)); return m[1] ? Q(-q.n, q.d) : q; }
    if (/^-?\d+$/.test(s)) return Q(Number(s));
    return null;
  }
  function strip(s) { return String(s || '').replace(/^\s*x\s*(_?\s*\d)?\s*=\s*/i, '').trim(); }
  /** -> { ok: true } | { ok: false, why: 'empty' | 'read' | 'wrong' } | { ok: 'half', why: 'simplify' | 'form' } */
  function check(p, typed, lang) {
    var s = String(typed || '').trim();
    if (!s) return { ok: false, why: 'empty' };
    var a = p.a;
    if (a.t === 'none') return /vô nghiệm|vo nghiem|no (real )?solution|∅|none|kh[oô]ng c[oó] nghi[eệ]m/i.test(s) ? { ok: true } : { ok: false, why: readNum(strip(s), lang) ? 'wrong' : 'read' };
    if (a.t === 'pow') {
      var m = /^\(?\s*(-?\d+)\s*\)?\s*\^\s*\{?\s*(\d+)\s*\}?$/.exec(s.replace(/[−]/g, '-'));
      if (m) return Number(m[1]) === a.b && Number(m[2]) === a.e ? { ok: true } : { ok: false, why: 'wrong' };
      var v = readNum(s, lang);
      if (!v) return { ok: false, why: 'read' };
      return v.d === 1 && v.n === Math.pow(a.b, a.e) ? { ok: 'half', why: 'form' } : { ok: false, why: 'wrong' };
    }
    if (a.t === 'set') {
      if (/vô nghiệm|no (real )?solution/i.test(s)) return { ok: false, why: 'wrong' };
      var parts = s.split(lang === 'vi' ? /[;]|\s+(?:và|hoặc)\s+/ : /[;,]|\s+(?:and|or)\s+/).map(function (x) { return readNum(strip(x), lang); });
      if (parts.some(function (x) { return !x; })) return { ok: false, why: 'read' };
      var uniq = []; parts.forEach(function (x) { if (!uniq.some(function (y) { return eq(x, y); })) uniq.push(x); });
      return uniq.length === a.v.length && a.v.every(function (r) { return uniq.some(function (x) { return eq(x, r); }); }) ? { ok: true } : { ok: false, why: 'wrong' };
    }
    var n = readNum(strip(s), lang);
    if (!n) return { ok: false, why: 'read' };
    if (!eq(n, a.v)) return { ok: false, why: 'wrong' };
    if (a.simplest) { var mm = /^-?(\d+)\/(\d+)$/.exec(strip(s).replace(/\s/g, '')); if (mm && gcd(Number(mm[1]), Number(mm[2])) > 1) return { ok: 'half', why: 'simplify' }; }
    return { ok: true };
  }
  return { TOPICS: TOPICS, NAMES: NAMES, topic: topic, kindName: kindName, instruction: instruction, rng: rng, make: make, set: set, check: check, readNum: readNum, Q: Q, poly: poly };
});
