/* Lemonmath · LemonMath Tools · Calculus Lab (23/12/2026).
 *
 * Four small moving pictures for AP Calculus and Grade 11–12 calculus, one tab each:
 *   riemann  sums with left, right, midpoint rectangles or trapezoids, equal or unequal subintervals
 *   motion   f, f′ and f″ (or position, velocity, acceleration) read at the same x
 *   slope    a slope field, the solution through a chosen point and Euler's steps beside it
 *   taylor   Taylor polynomials, the actual error and the Lagrange error bound
 * The page address remembers the tab (#riemann, #motion, #slope, #taylor), so lessons can link straight to one.
 * Drawing is plain SVG; nothing is loaded from elsewhere, stored or sent. The model below is unit-tested
 * (tools/test/calculus-lab.test.js). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (root.LMT) calculusLab(root, api);
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  var E = Math.E;
  /* ---- Riemann sums ---- */
  var SUMS = [
    { tex: 'f(x)=\\dfrac{x^2}{4}+1', f: function (x) { return x * x / 4 + 1; }, a: 0, b: 4, exact: 28 / 3, y: [0, 5.6], inc: 1, conc: 1 },
    { tex: 'f(x)=4\\sin\\dfrac{x}{2}+1', f: function (x) { return 4 * Math.sin(x / 2) + 1; }, a: 0, b: 6, exact: 8 * (1 - Math.cos(3)) + 6, y: [0, 5.6], inc: 0, conc: -1 },
    { tex: 'f(x)=\\dfrac{6}{x+1}', f: function (x) { return 6 / (x + 1); }, a: 0, b: 5, exact: 6 * Math.log(6), y: [0, 6.6], inc: -1, conc: 1 },
    { tex: 'f(x)=\\sqrt{x}+\\dfrac12', f: function (x) { return Math.sqrt(x) + .5; }, a: 0, b: 4, exact: 16 / 3 + 2, y: [0, 3.1], inc: 1, conc: -1 }
  ];
  var JIT = [.31, -.27, .22, -.33, .29, -.18, .35, -.24, .16, -.3, .26];
  /** the points a = x0 < x1 < … < xn = b, equally spaced or not */
  function nodes(a, b, n, uneven) {
    var h = (b - a) / n, out = [];
    for (var i = 0; i <= n; i++) out.push(a + h * (i + (uneven && i > 0 && i < n ? JIT[(i - 1) % JIT.length] : 0)));
    return out;
  }
  function sum(f, xs, kind) {
    var s = 0;
    for (var i = 1; i < xs.length; i++) {
      var p = xs[i - 1], q = xs[i], w = q - p;
      s += w * (kind === 'left' ? f(p) : kind === 'right' ? f(q) : kind === 'mid' ? f((p + q) / 2) : (f(p) + f(q)) / 2);
    }
    return s;
  }
  /** 1 too big, -1 too small, 0 cannot be said from monotonicity/concavity alone */
  function bias(S, kind) {
    if (kind === 'left') return -S.inc;
    if (kind === 'right') return S.inc;
    return kind === 'trap' ? S.conc : -S.conc;
  }
  /* ---- f, f′, f″ ---- */
  var CURVES = [
    { tex: 's(t)=\\dfrac{t^3}{3}-2t^2+3t+1', a: 0, b: 4, f: [function (t) { return t * t * t / 3 - 2 * t * t + 3 * t + 1; }, function (t) { return t * t - 4 * t + 3; }, function (t) { return 2 * t - 4; }], y: [[-.4, 3.2], [-1.6, 3.6], [-4.6, 4.6]] },
    { tex: 's(t)=2\\sin t+1', a: 0, b: 6.28, f: [function (t) { return 2 * Math.sin(t) + 1; }, function (t) { return 2 * Math.cos(t); }, function (t) { return -2 * Math.sin(t); }], y: [[-1.5, 3.5], [-2.5, 2.5], [-2.5, 2.5]] },
    { tex: 's(t)=3te^{-t/2}', a: 0, b: 7, f: [function (t) { return 3 * t * Math.exp(-t / 2); }, function (t) { return (3 - 1.5 * t) * Math.exp(-t / 2); }, function (t) { return (.75 * t - 3) * Math.exp(-t / 2); }], y: [[-.3, 2.7], [-.9, 3.3], [-3.3, .9]] }
  ];
  function sign(v) { return Math.abs(v) < 5e-3 ? 0 : v > 0 ? 1 : -1; }
  function state(C, t) {
    var v = sign(C.f[1](t)), a = sign(C.f[2](t));
    return { s: C.f[0](t), v: C.f[1](t), a: C.f[2](t), dir: v, conc: a, speed: v * a };
  }
  /* ---- slope fields ---- */
  var FIELDS = [
    { tex: '\\dfrac{dy}{dx}=x-y', F: function (x, y) { return x - y; }, p: [-1, 1] },
    { tex: '\\dfrac{dy}{dx}=\\dfrac{x}{2}', F: function (x) { return x / 2; }, p: [-2, 0] },
    { tex: '\\dfrac{dy}{dx}=\\dfrac{y(3-y)}{3}', F: function (x, y) { return y * (3 - y) / 3; }, p: [-2, .5] },
    { tex: '\\dfrac{dy}{dx}=-xy', F: function (x, y) { return -x * y; }, p: [-2, .5] }
  ];
  /** the solution curve through (x0, y0) by RK4, from x0 to x1 */
  function solve(F, x0, y0, x1, n) {
    var h = (x1 - x0) / n, x = x0, y = y0, out = [[x, y]];
    for (var i = 0; i < n; i++) {
      var k1 = F(x, y), k2 = F(x + h / 2, y + h * k1 / 2), k3 = F(x + h / 2, y + h * k2 / 2), k4 = F(x + h, y + h * k3);
      y += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; x = x0 + h * (i + 1);
      if (!isFinite(y) || Math.abs(y) > 1e3) break;
      out.push([x, y]);
    }
    return out;
  }
  function euler(F, x0, y0, h, n) {
    var out = [{ x: x0, y: y0, m: F(x0, y0) }];
    for (var i = 0; i < n; i++) { var p = out[i], y = p.y + h * p.m, x = x0 + h * (i + 1); out.push({ x: x, y: y, m: F(x, y) }); }
    return out;
  }
  /* ---- Taylor ---- */
  function fact(n) { for (var r = 1, i = 2; i <= n; i++) r *= i; return r; }
  var SERIES = [
    { id: 'sin', tex: '\\sin x', f: Math.sin, c: function (k) { return k % 2 ? (k % 4 === 1 ? 1 : -1) / fact(k) : 0; }, M: function () { return 1; }, x: [-7, 7], y: [-3, 3], at: 2 },
    { id: 'cos', tex: '\\cos x', f: Math.cos, c: function (k) { return k % 2 ? 0 : (k % 4 ? -1 : 1) / fact(k); }, M: function () { return 1; }, x: [-7, 7], y: [-3, 3], at: 2 },
    { id: 'exp', tex: 'e^x', f: Math.exp, c: function (k) { return 1 / fact(k); }, M: function (n, x) { return Math.max(1, Math.exp(x)); }, x: [-3, 3], y: [-2, 10], at: 1 },
    { id: 'geo', tex: '\\dfrac{1}{1-x}', f: function (x) { return 1 / (1 - x); }, c: function () { return 1; }, M: function (n, x) { return fact(n + 1) / Math.pow(1 - Math.max(0, x), n + 2); }, x: [-1.8, 1.8], y: [-3, 8], at: .5, radius: 1 }
  ];
  function poly(S, n, x) { for (var s = 0, k = n; k >= 0; k--) s = s * x + S.c(k); return s; }
  /** M |x|^(n+1) / (n+1)!  with M the largest value of |f^(n+1)| between 0 and x; null outside the interval of convergence */
  function bound(S, n, x) { return S.radius && Math.abs(x) >= S.radius ? null : S.M(n, x) * Math.pow(Math.abs(x), n + 1) / fact(n + 1); }
  return { SUMS: SUMS, CURVES: CURVES, FIELDS: FIELDS, SERIES: SERIES, nodes: nodes, sum: sum, bias: bias, state: state, solve: solve, euler: euler, poly: poly, bound: bound, fact: fact };
});

function calculusLab(root, M) {
  'use strict';
  var L = root.LMT, d = root.document;
  L.tool('calculus-lab', function (app, ctx) {
    var vi = ctx.vi, esc = L.esc;
    var T = vi ? {
      tabs: [['riemann', 'Tổng Riemann'], ['motion', 'f, f′, f″'], ['slope', 'Trường hướng'], ['taylor', 'Taylor']],
      fn: 'Hàm số', n: 'Số khoảng con', kind: 'Kiểu tổng', kinds: { left: 'Trái', right: 'Phải', mid: 'Giữa', trap: 'Hình thang' }, uneven: 'Khoảng chia không đều',
      sum: 'Tổng', exact: 'Tích phân đúng', diff: 'Chênh lệch', over: 'lớn hơn giá trị đúng', under: 'nhỏ hơn giá trị đúng',
      why: { left: ['Hàm đồng biến, nên tổng trái nhỏ hơn giá trị đúng.', 'Hàm nghịch biến, nên tổng trái lớn hơn giá trị đúng.'], right: ['Hàm đồng biến, nên tổng phải lớn hơn giá trị đúng.', 'Hàm nghịch biến, nên tổng phải nhỏ hơn giá trị đúng.'],
        mid: ['Đồ thị lõm lên, nên tổng điểm giữa nhỏ hơn giá trị đúng.', 'Đồ thị lõm xuống, nên tổng điểm giữa lớn hơn giá trị đúng.'], trap: ['Đồ thị lõm lên, nên tổng hình thang lớn hơn giá trị đúng.', 'Đồ thị lõm xuống, nên tổng hình thang nhỏ hơn giá trị đúng.'] },
      noWhy: 'Hàm vừa tăng vừa giảm trên đoạn này, nên chỉ nhìn chiều biến thiên thì chưa kết luận được.',
      t: 'Thời điểm t', rows: ['Vị trí s(t)', 'Vận tốc v(t) = s′(t)', 'Gia tốc a(t) = s″(t)'],
      dir: { '1': 'Vận tốc dương: vật đi theo chiều dương, đồ thị s đi lên.', '-1': 'Vận tốc âm: vật đi ngược chiều dương, đồ thị s đi xuống.', '0': 'Vận tốc bằng 0: vật dừng lại trong chốc lát.' },
      conc: { '1': 'Gia tốc dương: đồ thị s lõm lên.', '-1': 'Gia tốc âm: đồ thị s lõm xuống.', '0': 'Gia tốc bằng 0: đây có thể là điểm uốn của s.' },
      speed: { '1': 'Vận tốc và gia tốc cùng dấu, nên vật đang nhanh dần.', '-1': 'Vận tốc và gia tốc trái dấu, nên vật đang chậm dần.', '0': 'Lúc này chưa thể nói vật nhanh dần hay chậm dần.' },
      eq: 'Phương trình', tap: 'Chạm vào hình để chọn điểm bắt đầu.', x0: 'x bắt đầu', y0: 'y bắt đầu', h: 'Độ dài bước', steps: 'Số bước', sol: 'Nghiệm đúng', eul: 'Euler', th: ['x', 'y theo Euler', '$\\dfrac{dy}{dx}$', 'y đúng'], gap: 'Sau bước cuối, Euler lệch ',
      deg: 'Bậc n', x: 'Tại x', val: 'Giá trị đúng f(x)', pol: 'Đa thức Pₙ(x)', err: 'Sai số thật', bnd: 'Cận Lagrange', div: 'Với |x| ≥ 1, chuỗi này phân kì: tăng bậc không làm đa thức gần f hơn.', ok: 'Sai số thật luôn không vượt quá cận Lagrange.', play: 'Câu hỏi khám phá'
    } : {
      tabs: [['riemann', 'Riemann sums'], ['motion', 'f, f′, f″'], ['slope', 'Slope field'], ['taylor', 'Taylor']],
      fn: 'Function', n: 'Subintervals', kind: 'Type of sum', kinds: { left: 'Left', right: 'Right', mid: 'Midpoint', trap: 'Trapezoid' }, uneven: 'Unequal subintervals',
      sum: 'Sum', exact: 'Exact integral', diff: 'Difference', over: 'an overestimate', under: 'an underestimate',
      why: { left: ['The function is increasing, so the left sum is an underestimate.', 'The function is decreasing, so the left sum is an overestimate.'], right: ['The function is increasing, so the right sum is an overestimate.', 'The function is decreasing, so the right sum is an underestimate.'],
        mid: ['The graph is concave up, so the midpoint sum is an underestimate.', 'The graph is concave down, so the midpoint sum is an overestimate.'], trap: ['The graph is concave up, so the trapezoidal sum is an overestimate.', 'The graph is concave down, so the trapezoidal sum is an underestimate.'] },
      noWhy: 'The function both rises and falls on this interval, so monotonicity alone does not settle it.',
      t: 'Time t', rows: ['Position s(t)', 'Velocity v(t) = s′(t)', 'Acceleration a(t) = s″(t)'],
      dir: { '1': 'Velocity is positive: motion in the positive direction, and the graph of s rises.', '-1': 'Velocity is negative: motion in the negative direction, and the graph of s falls.', '0': 'Velocity is 0: the object is at rest for an instant.' },
      conc: { '1': 'Acceleration is positive: the graph of s is concave up.', '-1': 'Acceleration is negative: the graph of s is concave down.', '0': 'Acceleration is 0: this may be an inflection point of s.' },
      speed: { '1': 'Velocity and acceleration have the same sign, so the object is speeding up.', '-1': 'Velocity and acceleration have opposite signs, so the object is slowing down.', '0': 'At this instant we cannot say speeding up or slowing down.' },
      eq: 'Equation', tap: 'Tap the picture to choose a starting point.', x0: 'Starting x', y0: 'Starting y', h: 'Step size', steps: 'Steps', sol: 'True solution', eul: 'Euler', th: ['x', 'Euler y', '$\\dfrac{dy}{dx}$', 'True y'], gap: 'After the last step, Euler is off by ',
      deg: 'Degree n', x: 'At x', val: 'True value f(x)', pol: 'Polynomial Pₙ(x)', err: 'Actual error', bnd: 'Lagrange bound', div: 'For |x| ≥ 1 this series diverges: a higher degree does not bring the polynomial closer to f.', ok: 'The actual error never exceeds the Lagrange bound.', play: 'Questions to explore'
    };
    var Q = vi ? {
      riemann: ['Chọn tổng trái và tăng dần số khoảng con. Chênh lệch giảm nhanh hay chậm so với tổng hình thang?', 'Đổi sang hàm nghịch biến. Tổng trái bây giờ lớn hơn hay nhỏ hơn giá trị đúng, và vì sao?', 'Bật khoảng chia không đều. Công thức hình thang nào vẫn dùng được, công thức nào không?'],
      motion: ['Tìm một thời điểm vận tốc âm mà vật vẫn nhanh dần. Hai dấu lúc đó thế nào?', 'Khi v = 0 và đổi dấu, đồ thị vị trí có gì đặc biệt?', 'Tại chỗ gia tốc đổi dấu, đồ thị vị trí đổi bề lõm. Bạn chỉ ra được điểm ấy không?'],
      slope: ['Giảm độ dài bước đi một nửa và tăng gấp đôi số bước. Độ lệch thay đổi ra sao?', 'Nghiệm lõm lên thì đường Euler nằm phía nào của nghiệm? Hãy thử với $\\dfrac{dy}{dx}=x-y$.', 'Với phương trình thứ ba, chọn vài điểm bắt đầu khác nhau. Các nghiệm cùng tiến về đâu?'],
      taylor: ['Tăng dần bậc n. Vì sao với sin x, đồ thị chỉ thay đổi ở bậc lẻ?', 'Đặt x xa tâm 0 hơn. Cần tăng bậc bao nhiêu để sai số lại nhỏ như cũ?', 'Với $\\dfrac{1}{1-x}$, thử $x$ gần $1$. Điều gì xảy ra với cận Lagrange?']
    } : {
      riemann: ['Choose a left sum and raise the number of subintervals. Does the difference shrink faster or slower than for trapezoids?', 'Switch to a decreasing function. Is the left sum now an over- or underestimate, and why?', 'Turn on unequal subintervals. Which trapezoid formula still works, and which does not?'],
      motion: ['Find a time when velocity is negative but the object is speeding up. What are the two signs?', 'When v = 0 and changes sign, what is special about the position graph?', 'Where acceleration changes sign, the position graph changes concavity. Can you point to it?'],
      slope: ['Halve the step size and double the number of steps. What happens to the gap?', 'If the solution is concave up, on which side of it does the Euler path lie? Try $\\dfrac{dy}{dx}=x-y$.', 'For the third equation, choose several starting points. Where do the solutions all head?'],
      taylor: ['Raise the degree step by step. Why does the picture for sin x change only at odd degrees?', 'Move x farther from the center 0. How much must the degree grow to make the error as small as before?', 'For $\\dfrac{1}{1-x}$, try $x$ close to $1$. What happens to the Lagrange bound?']
    };
    function tex(s) { return root.katex ? root.katex.renderToString(s, { throwOnError: false, strict: 'ignore' }) : esc(s); }
    function para(t) { return String(t).split('$').map(function (x, i) { return i % 2 ? tex(x) : esc(x); }).join(''); }
    function num(v, k) { var s = (Math.abs(v) < 5e-13 ? 0 : v).toFixed(k == null ? 4 : k).replace(/^-(0(\.0+)?)$/, '$1').replace('-', '−'); return vi ? s.replace('.', ',') : s; }
    function small(v) { if (v === 0) return '0'; if (v >= 1e-4) return num(v, 5); var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); return num(m, 2) + ' · 10<sup>' + String(e).replace('-', '−') + '</sup>'; }

    /* ---- a small SVG graph ---- */
    function plot(o) {
      var W = 640, H = o.h || 380, l = 40, r = 14, t = 12, b = 26, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1];
      var X = function (x) { return l + (x - x0) / (x1 - x0) * (W - l - r); }, Y = function (y) { return H - b - (y - y0) / (y1 - y0) * (H - t - b); };
      var step = function (range, max) { var s = 1; [.25, .5, 1, 2, 5, 10].some(function (k) { s = k; return range / k <= max; }); return s; };
      var g = '', sx = step(x1 - x0, 12), sy = step(y1 - y0, o.h && o.h < 260 ? (o.h < 200 ? 3 : 5) : 8), k;
      for (k = Math.ceil(x0 / sx - 1e-9) * sx; k <= x1 + 1e-9; k += sx) g += '<line class="cl-grid" x1="' + X(k) + '" x2="' + X(k) + '" y1="' + t + '" y2="' + (H - b) + '"/><text class="cl-tick" x="' + X(k) + '" y="' + (H - 7) + '" text-anchor="middle">' + num(k, sx < 1 ? (sx === .25 ? 2 : 1) : 0) + '</text>';
      for (k = Math.ceil(y0 / sy - 1e-9) * sy; k <= y1 + 1e-9; k += sy) g += '<line class="cl-grid" y1="' + Y(k) + '" y2="' + Y(k) + '" x1="' + l + '" x2="' + (W - r) + '"/><text class="cl-tick" x="' + (l - 6) + '" y="' + (Y(k) + 5) + '" text-anchor="end">' + num(k, sy < 1 ? (sy === .25 ? 2 : 1) : 0) + '</text>';
      if (y0 <= 0 && y1 >= 0) g += '<line class="cl-axis" x1="' + l + '" x2="' + (W - r) + '" y1="' + Y(0) + '" y2="' + Y(0) + '"/>';
      if (x0 <= 0 && x1 >= 0) g += '<line class="cl-axis" y1="' + t + '" y2="' + (H - b) + '" x1="' + X(0) + '" x2="' + X(0) + '"/>';
      var id = 'cl-clip' + (plot.n = (plot.n || 0) + 1);
      return { X: X, Y: Y, W: W, H: H, l: l, r: r, t: t, b: b,
        curve: function (f, cls, a, c) { var p = '', on = false, n = 360; a = a == null ? x0 : a; c = c == null ? x1 : c; for (var i = 0; i <= n; i++) { var x = a + (c - a) * i / n, y = f(x); if (!isFinite(y) || y > y1 + 3 * (y1 - y0) || y < y0 - 3 * (y1 - y0)) { on = false; continue; } p += (on ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); on = true; } return '<path class="' + cls + '" d="' + p + '"/>'; },
        path: function (pts, cls) { return '<path class="' + cls + '" d="' + pts.map(function (q, i) { return (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1); }).join('') + '"/>'; },
        dot: function (x, y, cls) { return '<circle class="' + (cls || 'cl-dot') + '" r="6" cx="' + X(x).toFixed(1) + '" cy="' + Y(y).toFixed(1) + '"/>'; },
        svg: function (inner, label) { return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(label) + '"><defs><clipPath id="' + id + '"><rect x="' + l + '" y="' + t + '" width="' + (W - l - r) + '" height="' + (H - t - b) + '"/></clipPath></defs>' + g + '<g clip-path="url(#' + id + ')">' + inner + '</g></svg>'; } };
    }
    function range(id, label, min, max, st, v) { return '<label class="cl-ctl" for="cl-' + id + '"><span>' + esc(label) + ' <output id="cl-' + id + '-o"></output></span><input type="range" id="cl-' + id + '" min="' + min + '" max="' + max + '" step="' + st + '" value="' + v + '"></label>'; }
    function pick(id, label, list, on) { return '<fieldset class="cl-pick"><legend>' + esc(label) + '</legend><div class="cl-opts">' + list.map(function (x, i) { return '<label><input type="radio" name="cl-' + id + '" value="' + i + '"' + (i === on ? ' checked' : '') + '><span>' + x + '</span></label>'; }).join('') + '</div></fieldset>'; }
    function chosen(id) { var x = app.querySelector('input[name="cl-' + id + '"]:checked'); return x ? +x.value : 0; }
    function val(id) { return +app.querySelector('#cl-' + id).value; }
    function out(id, s) { app.querySelector('#cl-' + id + '-o').textContent = s; }
    function facts(list) { return '<dl class="cl-facts">' + list.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>'; }

    app.innerHTML = '<div class="tl-seg cl-tabs" role="tablist">' + T.tabs.map(function (x) { return '<button type="button" role="tab" id="cl-tab-' + x[0] + '" data-tab="' + x[0] + '" aria-controls="cl-body">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
      '<div class="cl-body" id="cl-body" role="tabpanel"><div class="tl-panel cl-pic" id="cl-pic"></div><div class="tl-panel cl-side"><div id="cl-ctl"></div><div id="cl-read" aria-live="polite"></div></div></div>' +
      '<div class="tl-panel cl-ask"><h2>' + esc(T.play) + '</h2><ul id="cl-ask"></ul></div>';
    var pic = app.querySelector('#cl-pic'), ctl = app.querySelector('#cl-ctl'), read = app.querySelector('#cl-read');
    var KINDS = ['left', 'right', 'mid', 'trap'], tab = '', start = null;

    var VIEW = {
      riemann: {
        controls: function () { return pick('fn', T.fn, M.SUMS.map(function (s) { return tex(s.tex); }), 0) + pick('kind', T.kind, KINDS.map(function (k) { return esc(T.kinds[k]); }), 0) + range('n', T.n, 1, 40, 1, 4) + '<label class="cl-check"><input type="checkbox" id="cl-un"> ' + esc(T.uneven) + '</label>'; },
        draw: function () {
          var S = M.SUMS[chosen('fn')], k = KINDS[chosen('kind')], n = val('n'), xs = M.nodes(S.a, S.b, n, app.querySelector('#cl-un').checked), g = plot({ x: [S.a - .4, S.b + .4], y: S.y }), s = '';
          out('n', n);
          for (var i = 1; i < xs.length; i++) {
            var p = xs[i - 1], q = xs[i], yl = k === 'left' ? S.f(p) : k === 'right' ? S.f(q) : k === 'mid' ? S.f((p + q) / 2) : S.f(p), yr = k === 'trap' ? S.f(q) : yl;
            s += '<path class="cl-bar" d="M' + [[p, 0], [p, yl], [q, yr], [q, 0]].map(function (z) { return g.X(z[0]).toFixed(1) + ' ' + g.Y(z[1]).toFixed(1); }).join('L') + 'Z"/>';
            if (n <= 16) s += k === 'trap' ? '' : g.dot(k === 'left' ? p : k === 'right' ? q : (p + q) / 2, yl);
          }
          var total = M.sum(S.f, xs, k), b = M.bias(S, k), gap = total - S.exact;
          pic.innerHTML = g.svg(s + g.curve(S.f, 'cl-curve', S.a, S.b), T.tabs[0][1]);
          read.innerHTML = facts([[esc(T.sum), num(total)], [esc(T.exact), num(S.exact)], [esc(T.diff), num(gap)]]) + '<p>' + esc(b ? T.why[k][(k === 'left' || k === 'right' ? S.inc : S.conc) > 0 ? 0 : 1] : T.noWhy) + '</p>';
        }
      },
      motion: {
        controls: function () { return pick('cv', T.fn, M.CURVES.map(function (c) { return tex(c.tex); }), 0) + range('t', T.t, 0, 1000, 1, 380); },
        draw: function () {
          var C = M.CURVES[chosen('cv')], t = C.a + (C.b - C.a) * val('t') / 1000, z = M.state(C, t), v = [z.s, z.v, z.a];
          out('t', num(t, 2));
          pic.innerHTML = C.f.map(function (f, i) {
            var g = plot({ x: [C.a, C.b], y: C.y[i], h: window.matchMedia('(max-width: 480px)').matches ? 150 : 210 });
            return '<div class="cl-row"><p class="cl-cap">' + esc(T.rows[i]) + ' <b>' + num(v[i], 2) + '</b></p>' + g.svg('<line class="cl-now" x1="' + g.X(t) + '" x2="' + g.X(t) + '" y1="' + g.t + '" y2="' + (g.H - g.b) + '"/>' + g.curve(f, 'cl-curve cl-c' + i) + g.dot(t, v[i]), T.rows[i]) + '</div>';
          }).join('');
          read.innerHTML = '<ul class="cl-say"><li>' + esc(T.dir[z.dir]) + '</li><li>' + esc(T.conc[z.conc]) + '</li><li><b>' + esc(T.speed[z.speed]) + '</b></li></ul>';
        }
      },
      slope: {
        controls: function () { return pick('eq', T.eq, M.FIELDS.map(function (f) { return tex(f.tex); }), 0) + '<p class="tl-help">' + esc(T.tap) + '</p>' + range('x0', T.x0, -3, 3, .25, -1) + range('y0', T.y0, -1, 4, .25, 1) + range('h', T.h, .1, 1, .1, .5) + range('st', T.steps, 1, 12, 1, 4); },
        reset: function () { var p = M.FIELDS[chosen('eq')].p; app.querySelector('#cl-x0').value = p[0]; app.querySelector('#cl-y0').value = p[1]; },
        draw: function () {
          var Fd = M.FIELDS[chosen('eq')], x0 = val('x0'), y0 = val('y0'), h = val('h'), n = val('st'), g = plot({ x: [-3.4, 4.4], y: [-1.6, 4.4], h: 480 }), s = '';
          out('x0', num(x0, 2)); out('y0', num(y0, 2)); out('h', num(h, 1)); out('st', n);
          for (var x = -3; x <= 4.01; x += .5) for (var y = -1.5; y <= 4.01; y += .5) {
            var m = Fd.F(x, y), px = g.X(1) - g.X(0), py = g.Y(0) - g.Y(1), dx = px, dy = m * py, len = Math.sqrt(dx * dx + dy * dy), a = 12 * dx / len, b = 12 * dy / len;
            s += '<line class="cl-seg" x1="' + (g.X(x) - a).toFixed(1) + '" y1="' + (g.Y(y) + b).toFixed(1) + '" x2="' + (g.X(x) + a).toFixed(1) + '" y2="' + (g.Y(y) - b).toFixed(1) + '"/>';
          }
          var P = M.euler(Fd.F, x0, y0, h, n), last = P[n], R = M.solve(Fd.F, x0, y0, last.x, 400), yT = R[R.length - 1][1];
          s += g.path(M.solve(Fd.F, x0, y0, -3.4, 300), 'cl-curve') + g.path(M.solve(Fd.F, x0, y0, 4.4, 300), 'cl-curve') + g.path(P.map(function (q) { return [q.x, q.y]; }), 'cl-euler') + P.map(function (q) { return g.dot(q.x, q.y, 'cl-edot'); }).join('') + g.dot(x0, y0);
          pic.innerHTML = '<p class="cl-key"><span class="cl-k1">' + esc(T.sol) + '</span> <span class="cl-k2">' + esc(T.eul) + '</span></p>' + g.svg(s, T.tabs[2][1]);
          pic.querySelector('svg').classList.add('cl-tap'); start = g;
          read.innerHTML = '<p>' + esc(T.gap) + '<b>' + num(Math.abs(last.y - yT), 4) + '</b>.</p><div class="cl-tw"><table class="cl-t"><thead><tr>' + T.th.map(function (z) { return '<th scope="col">' + para(z) + '</th>'; }).join('') + '</tr></thead><tbody>' + P.map(function (q) {
            var tr = M.solve(Fd.F, x0, y0, q.x, 200); return '<tr><td>' + num(q.x, 2) + '</td><td>' + num(q.y, 3) + '</td><td>' + num(q.m, 3) + '</td><td>' + num(tr[tr.length - 1][1], 3) + '</td></tr>'; }).join('') + '</tbody></table></div>';
        }
      },
      taylor: {
        controls: function () { return pick('sr', T.fn, M.SERIES.map(function (f) { return tex(f.tex); }), 0) + range('deg', T.deg, 0, 15, 1, 3) + range('x', T.x, 0, 1000, 1, 643); },
        reset: function () { var S = M.SERIES[chosen('sr')]; app.querySelector('#cl-x').value = Math.round((S.at - S.x[0]) / (S.x[1] - S.x[0]) * 1000); },
        draw: function () {
          var S = M.SERIES[chosen('sr')], n = val('deg'), x = Math.round((S.x[0] + (S.x[1] - S.x[0]) * val('x') / 1000) * 100) / 100;
          if (S.radius && x === 1) x = .99;
          var g = plot({ x: S.x, y: S.y }), f = S.f(x), p = M.poly(S, n, x), B = M.bound(S, n, x), e = Math.abs(f - p);
          out('deg', n); out('x', num(x, 2));
          var body = S.radius ? g.curve(S.f, 'cl-curve', S.x[0], .97) + g.curve(S.f, 'cl-curve', 1.03, S.x[1]) : g.curve(S.f, 'cl-curve');
          pic.innerHTML = '<p class="cl-key"><span class="cl-k1">f</span> <span class="cl-k2">P<sub>' + n + '</sub></span></p>' + g.svg((S.radius ? '<rect class="cl-zone" x="' + g.X(-1) + '" width="' + (g.X(1) - g.X(-1)) + '" y="' + g.t + '" height="' + (g.H - g.t - g.b) + '"/>' : '') + '<line class="cl-now" x1="' + g.X(x) + '" x2="' + g.X(x) + '" y1="' + g.t + '" y2="' + (g.H - g.b) + '"/>' + body + g.curve(function (z) { return M.poly(S, n, z); }, 'cl-euler') + g.dot(x, f) + g.dot(x, p, 'cl-edot'), T.tabs[3][1]);
          read.innerHTML = facts([[esc(T.val), num(f, 5)], [esc(T.pol), num(p, 5)], [esc(T.err), small(e)], [esc(T.bnd), B == null ? '—' : small(B)]]) + '<p>' + esc(B == null ? T.div : T.ok) + '</p>';
        }
      }
    };
    function show(id, push) {
      if (!VIEW[id]) id = 'riemann';
      tab = id;
      app.querySelectorAll('[data-tab]').forEach(function (b) { var on = b.dataset.tab === id; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.classList.toggle('on', on); });
      app.querySelector('#cl-body').setAttribute('aria-labelledby', 'cl-tab-' + id);
      ctl.innerHTML = VIEW[id].controls();
      if (VIEW[id].reset) VIEW[id].reset();
      app.querySelector('#cl-ask').innerHTML = Q[id].map(function (q) { return '<li>' + para(q) + '</li>'; }).join('');
      VIEW[id].draw();
      if (push && root.history.replaceState) root.history.replaceState(null, '', '#' + id);
    }
    app.querySelector('.cl-tabs').addEventListener('click', function (ev) { var b = ev.target.closest('[data-tab]'); if (b) show(b.dataset.tab, true); });
    app.querySelector('.cl-tabs').addEventListener('keydown', function (ev) {
      var k = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (!k) return;
      var i = (T.tabs.findIndex(function (x) { return x[0] === tab; }) + k + T.tabs.length) % T.tabs.length; show(T.tabs[i][0], true); app.querySelector('#cl-tab-' + tab).focus(); ev.preventDefault();
    });
    ctl.addEventListener('input', function (ev) { if (ev.target.type === 'radio' && /^cl-(eq|sr)$/.test(ev.target.name)) VIEW[tab].reset(); VIEW[tab].draw(); });
    pic.addEventListener('click', function (ev) {
      var svg = ev.target.closest('.cl-tap'); if (!svg || !start) return;
      var r = svg.getBoundingClientRect(), g = start, px = (ev.clientX - r.left) / r.width * g.W, py = (ev.clientY - r.top) / r.height * g.H;
      var q = function (v, a, b) { return Math.max(a, Math.min(b, Math.round(v * 4) / 4)); };
      app.querySelector('#cl-x0').value = q(-3.4 + (px - g.l) / (g.W - g.l - g.r) * 7.8, -3, 3); app.querySelector('#cl-y0').value = q(-1.6 + (g.H - g.b - py) / (g.H - g.t - g.b) * 6, -1, 4);
      VIEW.slope.draw();
    });
    root.addEventListener('hashchange', function () { var h = root.location.hash.slice(1); if (VIEW[h] && h !== tab) show(h); });
    show(root.location.hash.slice(1));
  });
}
