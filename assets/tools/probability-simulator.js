/* Lemonmath · LemonMath Tools · Probability Simulator.
 *
 * A probability lab: toss a coin, roll one or two dice, draw a ball from a box (put back each time) or spin a spinner,
 * 1 to 10 000 times at a press. Shows the latest results, a frequency table comparing relative frequency with the
 * theoretical probability, a bar chart, and a line chart of one outcome's relative frequency as the trials pile up
 * (log scale, so the early wobbles and the slow settling both show). Questions to explore help students draw their own
 * conclusions. Randomness comes from LMT.randInt (crypto, unbiased). The model below is unit-tested. The settings are
 * kept on this device; the results are not kept.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (root.LMT) probUI(root, api);
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  var KINDS = ['coin', 'die', 'dice2', 'balls', 'spinner'], MAX = 100000;
  var COLORS = ['#EF4444', '#3B82F6', '#EAB308', '#22C55E', '#A855F7', '#F97316'];
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  /** the possible results with their exact probabilities num/den */
  function outcomes(kind, items, lang) {
    var vi = lang === 'vi', i, out = [];
    if (kind === 'coin') return [{ label: vi ? 'Sấp' : 'Heads', short: vi ? 'S' : 'H', num: 1, den: 2 }, { label: vi ? 'Ngửa' : 'Tails', short: vi ? 'N' : 'T', num: 1, den: 2 }];
    if (kind === 'die') { for (i = 1; i <= 6; i++) out.push({ label: String(i), short: String(i), num: 1, den: 6 }); return out; }
    if (kind === 'dice2') { for (i = 2; i <= 12; i++) out.push({ label: String(i), short: String(i), num: 6 - Math.abs(i - 7), den: 36 }); return out; }
    var list = (items || []).filter(function (x) { return x && x.n > 0; }), total = list.reduce(function (s, x) { return s + x.n; }, 0);
    return list.map(function (x) { return { label: x.name, short: x.name, num: x.n, den: total, color: x.color }; });
  }
  /** one trial: { i: index of the result, faces: [die faces] } */
  function draw(kind, outs, rnd) {
    if (kind === 'coin') return { i: rnd(2) };
    if (kind === 'die') return { i: rnd(6) };
    if (kind === 'dice2') { var a = rnd(6), b = rnd(6); return { i: a + b, faces: [a + 1, b + 1] }; }
    var den = outs.length ? outs[0].den : 0, r = rnd(den), acc = 0;
    for (var k = 0; k < outs.length; k++) { acc += outs[k].num; if (r < acc) return { i: k, r: r }; }
    return { i: outs.length - 1, r: r };
  }
  function fresh(kind, items, lang) {
    var outs = outcomes(kind, items, lang);
    return { kind: kind, outs: outs, counts: outs.map(function () { return 0; }), n: 0, log: [], last: [] };
  }
  /** run k more trials (never past MAX in all) */
  function run(st, k, rnd) {
    k = Math.max(0, Math.min(k, MAX - st.n));
    if (!st.outs.length) return 0;
    st.last = [];
    for (var j = 0; j < k; j++) {
      var t = draw(st.kind, st.outs, rnd);
      st.counts[t.i]++; st.log.push(t.i);
      if (k - j <= 24) st.last.push(t);
    }
    st.n += k;
    return k;
  }
  /** points (n, relative frequency of outcome `o`) for a chart, at most `max` of them, spread on a log scale */
  function history(st, o, max) {
    max = max || 300;
    var pts = [], c = 0, next = 1, step = Math.pow(st.n, 1 / max);
    for (var j = 0; j < st.log.length; j++) {
      if (st.log[j] === o) c++;
      var n = j + 1;
      if (n >= next || n === st.log.length) { pts.push([n, c / n]); next = Math.max(n + 1, Math.floor(n * step)); }
    }
    return pts;
  }
  function frac(num, den) { var g = gcd(num, den) || 1; return [num / g, den / g]; }
  function table(st) {
    return st.outs.map(function (o, i) {
      var rf = st.n ? st.counts[i] / st.n : 0, p = o.num / o.den;
      return { label: o.label, count: st.counts[i], rf: rf, p: p, frac: frac(o.num, o.den), diff: st.n ? rf - p : null };
    });
  }
  function csv(st, lang) {
    var vi = lang === 'vi', f = function (x) { var s = String(Math.round(x * 1e4) / 1e4); return vi ? s.replace('.', ',') : s; };
    var rows = [[vi ? 'Kết quả' : 'Outcome', vi ? 'Tần số' : 'Frequency', vi ? 'Tần số tương đối' : 'Relative frequency', vi ? 'Xác suất lí thuyết' : 'Theoretical probability']];
    table(st).forEach(function (r) { rows.push([r.label, r.count, f(r.rf), r.frac[0] + '/' + r.frac[1]]); });
    rows.push([vi ? 'Tổng' : 'Total', st.n, st.n ? '1' : '0', '1']);
    rows.push([]); rows.push([vi ? 'Lần thử' : 'Trial', vi ? 'Kết quả' : 'Outcome']);
    st.log.forEach(function (i, j) { rows.push([j + 1, st.outs[i].label]); });
    return rows;
  }
  return { KINDS: KINDS, MAX: MAX, COLORS: COLORS, outcomes: outcomes, draw: draw, fresh: fresh, run: run, history: history, table: table, csv: csv };
});

function probUI(root, P) {
  'use strict';
  var L = root.LMT, d = root.document;
  L.tool('probability-simulator', function (app, ctx) {
    var vi = ctx.vi, esc = L.esc, store = ctx.store, lang = vi ? 'vi' : 'en';
    var S = vi ? {
      kinds: ['Tung đồng xu', 'Gieo xúc xắc', 'Gieo hai xúc xắc', 'Rút bóng từ hộp', 'Vòng quay may mắn'],
      what: ['Tung một đồng xu cân đối, xem mặt sấp (S) hay mặt ngửa (N).', 'Gieo một con xúc xắc cân đối, xem số chấm xuất hiện.', 'Gieo hai con xúc xắc cân đối, ghi tổng số chấm của hai con.', 'Lấy ngẫu nhiên một quả bóng trong hộp, ghi màu rồi bỏ lại vào hộp và trộn đều.', 'Quay kim, xem kim dừng ở ô nào. Ô càng lớn thì càng dễ dừng.'],
      run: 'Thực hiện', times: 'lần', reset: 'Làm lại', csv: 'Tải bảng CSV', n: function (n) { return 'Đã thử ' + n.toLocaleString('vi-VN') + ' lần'; },
      last: 'Kết quả mới nhất', box: 'Trong hộp có', ballsEd: 'Số bóng mỗi màu (0 = không có)', spinEd: 'Độ lớn mỗi ô (0 = bỏ ô)', name: 'Tên', count: 'Số',
      th: ['Kết quả', 'Tần số', 'Tần số tương đối', 'Xác suất lí thuyết', 'Chênh lệch'], total: 'Tổng', note: 'Tần số tương đối = tần số : số lần thử (còn gọi là xác suất thực nghiệm). Thử càng nhiều lần, tần số tương đối thường càng gần xác suất lí thuyết.',
      bars: 'Biểu đồ: tần số tương đối (cột) và xác suất lí thuyết (vạch đen)', line: 'Tần số tương đối của kết quả', lineNote: 'Trục ngang chia theo luỹ thừa của 10 để thấy cả những lần thử đầu tiên.',
      explore: 'Câu hỏi khám phá', full: 'Đã đủ 100 000 lần thử. Bấm Làm lại để bắt đầu thí nghiệm mới.', empty: 'Hãy cho ít nhất một ô có số lớn hơn 0.', reset2: 'Đã đổi hộp, thí nghiệm bắt đầu lại.',
      names: ['Đỏ', 'Xanh dương', 'Vàng', 'Xanh lá', 'Tím', 'Cam'], drew: 'Lần cuối:', sum: 'tổng',
      guess: '🤔 Đoán trước', guessQ: function (o) { return 'Thử nhiều lần, bạn đoán tần số tương đối của “' + o + '” sẽ gần bao nhiêu phần trăm?'; }, guessBtn: 'Ghi lại dự đoán',
      guessLine: 'Đường cam: dự đoán của bạn', guessBad: 'Hãy nhập một số từ 0 đến 100.',
      guessCmp: function (g, a, p) { return 'Bạn đoán ' + g + ', thực nghiệm được ' + a + ', xác suất lí thuyết là ' + p + '.'; },
      noteL: function (k, n) { return k + (n ? ' · đã thử ' + n + ' lần' : ''); }
    } : {
      kinds: ['Toss a coin', 'Roll a die', 'Roll two dice', 'Draw a ball from a box', 'Spinner'],
      what: ['Toss a fair coin: heads (H) or tails (T)?', 'Roll a fair die and read the number on top.', 'Roll two fair dice and write down the total.', 'Take a ball from the box at random, note its colour, then put it back and shake.', 'Spin the arrow and see where it stops. Bigger sections are easier to land on.'],
      run: 'Run', times: '×', reset: 'Start again', csv: 'Download CSV', n: function (n) { return n.toLocaleString('en-GB') + ' trial' + (n === 1 ? '' : 's') + ' so far'; },
      last: 'Latest results', box: 'In the box', ballsEd: 'Balls of each colour (0 = none)', spinEd: 'Size of each section (0 = leave out)', name: 'Name', count: 'Count',
      th: ['Outcome', 'Frequency', 'Relative frequency', 'Theoretical probability', 'Difference'], total: 'Total', note: 'Relative frequency = frequency ÷ number of trials (also called experimental probability). The more trials, the closer it usually gets to the theoretical probability.',
      bars: 'Chart: relative frequency (bars) and theoretical probability (black marks)', line: 'Relative frequency of', lineNote: 'The horizontal axis goes up in powers of 10, so the first few trials still show.',
      explore: 'Questions to explore', full: '100,000 trials reached. Press Start again for a new experiment.', empty: 'Give at least one section a number above 0.', reset2: 'The box changed, so the experiment starts again.',
      names: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'], drew: 'Last:', sum: 'total',
      guess: '🤔 Guess first', guessQ: function (o) { return 'After many trials, what percentage do you think the relative frequency of “' + o + '” will be close to?'; }, guessBtn: 'Keep my guess',
      guessLine: 'Orange line: your guess', guessBad: 'Enter a number from 0 to 100.',
      guessCmp: function (g, a, p) { return 'You guessed ' + g + ', the experiment gave ' + a + ', and the theoretical probability is ' + p + '.'; },
      noteL: function (k, n) { return k + (n ? ' · ' + n + ' trials' : ''); }
    };
    var Q = vi ? {
      coin: ['Tung 10 lần, có phải lúc nào cũng được đúng 5 lần ngửa không? Bấm nhiều lần "10 lần" rồi so sánh.', 'Sau 10 000 lần, tần số tương đối của mặt ngửa gần số nào? Vì sao?', 'Vừa ra 5 lần sấp liền nhau. Lần tiếp theo có dễ ra ngửa hơn không? Hãy thử và giải thích.'],
      die: ['Mỗi mặt có xác suất bao nhiêu? Sau bao nhiêu lần thử thì sáu cột trông gần bằng nhau?', 'Xác suất ra số chẵn là bao nhiêu? Cộng tần số tương đối của các mặt 2, 4, 6 để kiểm tra.', 'Hai bạn cùng gieo 60 lần, bảng tần số có giống nhau không? Điều gì giống nhau khi gieo rất nhiều lần?'],
      dice2: ['Tổng nào xuất hiện nhiều nhất? Liệt kê các cách để được tổng 7 và tổng 2.', 'Vì sao xác suất được tổng 7 là $\\dfrac{6}{36}$ còn tổng 12 chỉ là $\\dfrac{1}{36}$?', 'Biểu đồ cột có hình dạng gì khi thử 10 000 lần?'],
      balls: ['Xác suất rút được bóng đỏ là bao nhiêu? Đối chiếu với tần số tương đối sau 1 000 lần.', 'Thêm bóng đỏ vào hộp thì tần số tương đối của bóng đỏ thay đổi thế nào?', 'Muốn xác suất ra bóng vàng là $\\dfrac{1}{2}$ thì hộp phải có bao nhiêu bóng vàng?'],
      spinner: ['Ô chiếm nửa vòng tròn có xác suất bao nhiêu? Kiểm tra bằng 10 000 lần quay.', 'Đặt ba ô bằng nhau. Xác suất mỗi ô bây giờ là bao nhiêu?', 'Hãy thiết kế vòng quay sao cho kim dừng ở ô Đỏ với xác suất $\\dfrac{1}{4}$.']
    } : {
      coin: ['Toss 10 times. Do you always get exactly 5 tails? Press "10" a few times and compare.', 'After 10,000 tosses, what number is the relative frequency of tails close to? Why?', 'You just got 5 heads in a row. Is tails more likely next time? Try it and explain.'],
      die: ['What is the probability of each face? After how many rolls do the six bars look about equal?', 'What is the probability of an even number? Add the relative frequencies of 2, 4 and 6 to check.', 'Two students each roll 60 times. Are their tables the same? What becomes similar with very many rolls?'],
      dice2: ['Which total turns up most often? List the ways to get a total of 7, and of 2.', 'Why is the probability of a total of 7 equal to $\\dfrac{6}{36}$ but of 12 only $\\dfrac{1}{36}$?', 'What shape does the bar chart take after 10,000 rolls?'],
      balls: ['What is the probability of a red ball? Compare it with the relative frequency after 1,000 draws.', 'Add red balls to the box. How does the relative frequency of red change?', 'How many yellow balls would the box need for the probability of yellow to be $\\dfrac{1}{2}$?'],
      spinner: ['What is the probability of a section that fills half the circle? Check with 10,000 spins.', 'Make three equal sections. What is the probability of each one now?', 'Design a spinner that stops on Red with probability $\\dfrac{1}{4}$.']
    };
    var DEF = { balls: [5, 3, 2, 0, 0, 0], spinner: [3, 2, 1, 0, 0, 0] };
    var saved = store.get('state', {}) || {}, kind = P.KINDS.indexOf(saved.kind) >= 0 ? saved.kind : 'coin', sel = 0;
    var counts = { balls: (saved.balls || DEF.balls).slice(0, 6), spinner: (saved.spinner || DEF.spinner).slice(0, 6) };
    function items(k) { return (counts[k] || []).map(function (n, i) { return { name: S.names[i], n: Math.max(0, Math.min(50, Math.floor(Number(n) || 0))), color: P.COLORS[i] }; }); }
    var st = P.fresh(kind, items(kind), lang), spin = 0;
    function pct(x) { var s = (x * 100).toFixed(1); return (vi ? s.replace('.', ',') : s) + '%'; }
    function num(n) { return n.toLocaleString(vi ? 'vi-VN' : 'en-GB'); }
    function tex(s) { return root.katex ? root.katex.renderToString(s, { throwOnError: false, strict: 'ignore' }) : esc(s); }
    function para(p) { return String(p).split('$').map(function (x, i) { return i % 2 ? tex(x) : esc(x); }).join(''); }
    app.innerHTML =
      '<div class="tl-seg ps-kinds" role="tablist">' + P.KINDS.map(function (k, i) { return '<button type="button" role="tab" data-k="' + k + '">' + esc(S.kinds[i]) + '</button>'; }).join('') + '</div>' +
      '<div class="ps-top">' +
      '<div class="tl-panel ps-lab"><p class="ps-what" id="ps-what"></p><div class="ps-stage" id="ps-stage" aria-live="polite"></div>' +
      '<div class="ps-run" role="group" aria-label="' + esc(S.run) + '">' + [1, 10, 100, 1000, 10000].map(function (k) { return '<button type="button" class="btn btn-sm" data-n="' + k + '">' + (vi ? esc(S.run) + ' ' + num(k) + ' ' + esc(S.times) : esc(S.run) + ' ' + esc(S.times) + num(k)) + '</button>'; }).join('') + '</div>' +
      '<p class="ps-count" id="ps-count"></p><p class="ps-chips" id="ps-chips" aria-label="' + esc(S.last) + '"></p>' +
      '<div class="ps-acts"><button type="button" class="btn btn-outline btn-sm" id="ps-reset">↺ ' + esc(S.reset) + '</button><button type="button" class="btn btn-outline btn-sm" id="ps-csv">' + esc(S.csv) + '</button></div><p class="tl-msg" id="ps-msg" role="status"></p></div>' +
      '<div class="tl-panel ps-ed" id="ps-ed"></div></div>' +
      '<div class="tl-panel"><div class="ps-tw"><table class="ps-t"><thead><tr>' + S.th.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody id="ps-tb"></tbody><tfoot id="ps-tf"></tfoot></table></div><p class="tl-help">' + esc(S.note) + '</p></div>' +
      '<div class="ps-charts"><div class="tl-panel"><h2>' + esc(S.bars) + '</h2><div id="ps-bars"></div></div>' +
      '<div class="tl-panel"><h2><label for="ps-sel">' + esc(S.line) + '</label> <select id="ps-sel"></select></h2><div id="ps-line"></div><p class="tl-help">' + esc(S.lineNote) + '</p>' +
      '<form class="ps-guess" id="ps-guess" novalidate><h3>' + esc(S.guess) + '</h3><p class="tl-help" id="ps-gq"></p><div class="tl-row"><label><span class="sr">%</span><input type="number" id="ps-gv" min="0" max="100" step="0.1" inputmode="decimal"> %</label>' +
      '<button type="submit" class="btn btn-outline btn-sm">' + esc(S.guessBtn) + '</button></div><p class="ps-gcmp" id="ps-gcmp" role="status"></p></form></div></div>' +
      '<details class="tl-panel ps-q" open><summary>' + esc(S.explore) + '</summary><ol id="ps-q"></ol></details>';
    var $ = function (id) { return d.getElementById(id); };
    // ---------- pictures ----------
    function dieSvg(f, size) {
      var P2 = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] };
      return '<svg class="ps-die" viewBox="0 0 40 40" width="' + size + '" height="' + size + '" role="img" aria-label="' + f + '"><rect x="1" y="1" width="38" height="38" rx="8" fill="#fff" stroke="#334155" stroke-width="2"/>' +
        P2[f].map(function (p) { return '<circle cx="' + (p[0] * 10) + '" cy="' + (p[1] * 10) + '" r="3.6" fill="' + (f === 1 ? '#DC2626' : '#111827') + '"/>'; }).join('') + '</svg>';
    }
    function coinSvg(i, size) { var o = st.outs[i]; return '<svg class="ps-coin" viewBox="0 0 40 40" width="' + size + '" height="' + size + '" role="img" aria-label="' + esc(o.label) + '"><circle cx="20" cy="20" r="18" fill="' + (i ? '#FCD34D' : '#D1D5DB') + '" stroke="#92400E" stroke-width="2"/><circle cx="20" cy="20" r="13" fill="none" stroke="#92400E" stroke-width="1" stroke-dasharray="2 2"/><text x="20" y="25.5" text-anchor="middle" font-size="15" font-weight="800" fill="#78350F">' + esc(o.short) + '</text></svg>'; }
    function ball(c, r) { return '<svg class="ps-ball" viewBox="0 0 20 20" width="' + r + '" height="' + r + '" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="' + c + '" stroke="rgba(0,0,0,.35)"/><circle cx="7" cy="7" r="2.6" fill="rgba(255,255,255,.55)"/></svg>'; }
    function wheel() {
      var a0 = -90, out = '<svg class="ps-wheel" viewBox="-110 -118 220 228" role="img" aria-label="' + esc(S.kinds[4]) + '"><g id="ps-rot" style="transform:rotate(' + spin + 'deg)">';
      st.outs.forEach(function (o) {
        var a1 = a0 + 360 * o.num / o.den, r = 100, x0 = r * Math.cos(a0 * Math.PI / 180), y0 = r * Math.sin(a0 * Math.PI / 180), x1 = r * Math.cos(a1 * Math.PI / 180), y1 = r * Math.sin(a1 * Math.PI / 180);
        out += o.num === o.den ? '<circle r="100" fill="' + o.color + '"/>' : '<path d="M0 0 L' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A100 100 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' Z" fill="' + o.color + '" stroke="#fff" stroke-width="2"/>';
        var am = (a0 + a1) / 2 * Math.PI / 180;
        out += '<text x="' + (62 * Math.cos(am)).toFixed(1) + '" y="' + (62 * Math.sin(am) + 5).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width=".6">' + esc(o.label) + '</text>';
        a0 = a1;
      });
      return out + '</g><circle r="9" fill="#111827"/><path d="M0 -96 L-9 -116 L9 -116 Z" fill="#111827"/></svg>';
    }
    function stage(t) {
      if (kind === 'coin') return t ? coinSvg(t.i, 96) : coinSvg(0, 96);
      if (kind === 'die') return dieSvg(t ? t.i + 1 : 6, 96);
      if (kind === 'dice2') return t ? dieSvg(t.faces[0], 84) + dieSvg(t.faces[1], 84) + '<span class="ps-sum">= ' + (t.i + 2) + '</span>' : dieSvg(3, 84) + dieSvg(4, 84);
      if (kind === 'balls') {
        var all = '';
        st.outs.forEach(function (o) { for (var k = 0; k < o.num; k++) all += ball(o.color, 18); });
        return '<div class="ps-box" aria-label="' + esc(S.box) + '">' + all + '</div>' + (t ? '<div class="ps-drawn">' + esc(S.drew) + ' ' + ball(st.outs[t.i].color, 44) + ' <b>' + esc(st.outs[t.i].label) + '</b></div>' : '');
      }
      return wheel();
    }
    function chip(t) {
      var o = st.outs[t.i];
      if (kind === 'balls' || kind === 'spinner') return '<span class="ps-chip" style="background:' + o.color + '" title="' + esc(o.label) + '">' + esc(o.label.slice(0, 1)) + '</span>';
      return '<span class="ps-chip">' + esc(kind === 'dice2' ? String(t.i + 2) : o.short) + '</span>';
    }
    // ---------- charts ----------
    function bars() {
      var outs = st.outs, w = 640, h = 240, l = 46, b = 30, t = 12, top = 0;
      P.table(st).forEach(function (r) { top = Math.max(top, r.rf, r.p); });
      top = Math.min(1, Math.ceil(top * 1.15 * 20) / 20) || 0.5;
      var bw = (w - l - 8) / outs.length, s = '<svg viewBox="0 0 ' + w + ' ' + h + '" class="ps-svg" role="img" aria-label="' + esc(S.bars) + '">';
      for (var g = 0; g <= 4; g++) { var y = t + (h - t - b) * (1 - g / 4); s += '<line x1="' + l + '" x2="' + w + '" y1="' + y + '" y2="' + y + '" stroke="#E5E7EB"/><text x="' + (l - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#6B7280">' + pct(top * g / 4).replace(/[,.]0%$/, '%') + '</text>'; }
      P.table(st).forEach(function (r, i) {
        var x = l + i * bw, H = (h - t - b), bh = H * r.rf / top, py = t + H * (1 - r.p / top);
        s += '<rect x="' + (x + bw * 0.18).toFixed(1) + '" y="' + (t + H - bh).toFixed(1) + '" width="' + (bw * 0.64).toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + (outs[i].color || '#60A5FA') + '"><title>' + esc(r.label) + ': ' + pct(r.rf) + '</title></rect>';
        s += '<line x1="' + (x + bw * 0.08).toFixed(1) + '" x2="' + (x + bw * 0.92).toFixed(1) + '" y1="' + py.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#111827" stroke-width="2.5"/>';
        s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="12" fill="#374151">' + esc(outs[i].short.length > 8 ? outs[i].short.slice(0, 7) + '…' : outs[i].short) + '</text>';
      });
      return s + '<line x1="' + l + '" x2="' + w + '" y1="' + (h - b) + '" y2="' + (h - b) + '" stroke="#9CA3AF"/></svg>';
    }
    /* Guess first (22/12/2026, the "predict, then test" of PhET's probability lab): one guess per outcome, kept for this visit;
       the line chart shows it beside the real curve and the theory, and a sentence compares the three */
    var guesses = {};
    function guessOf() { var g = guesses[kind + ':' + sel]; return typeof g === 'number' ? g : null; }
    function drawGuess() {
      var o = st.outs[sel], g = guessOf();
      $('ps-guess').hidden = !o;
      if (!o) return;
      $('ps-gq').textContent = S.guessQ(o.label);
      if (document.activeElement !== $('ps-gv')) $('ps-gv').value = g == null ? '' : String(Math.round(g * 1000) / 10);
      var r = P.table(st)[sel];
      $('ps-gcmp').textContent = g != null && st.n ? S.guessCmp(pct(g), pct(r.rf), pct(r.p)) : '';
    }
    function line() {
      var w = 640, h = 230, l = 46, b = 28, t = 10, o = st.outs[sel], p = o ? o.num / o.den : 0, pts = P.history(st, sel, 320);
      var top = Math.min(1, Math.max(p * 2, 0.2)), maxN = Math.max(10, Math.pow(10, Math.ceil(Math.log10(Math.max(st.n, 10)))));
      var X = function (n) { return l + (w - l - 10) * Math.log10(n) / Math.log10(maxN); }, Y = function (v) { return t + (h - t - b) * (1 - Math.min(v, top) / top); };
      var s = '<svg viewBox="0 0 ' + w + ' ' + h + '" class="ps-svg" role="img" aria-label="' + esc(S.line + ' ' + (o ? o.label : '')) + '">';
      for (var g = 0; g <= 4; g++) s += '<line x1="' + l + '" x2="' + w + '" y1="' + Y(top * g / 4) + '" y2="' + Y(top * g / 4) + '" stroke="#E5E7EB"/><text x="' + (l - 6) + '" y="' + (Y(top * g / 4) + 4) + '" text-anchor="end" font-size="11" fill="#6B7280">' + pct(top * g / 4).replace(/[,.]0%$/, '%') + '</text>';
      for (var e = 1; e <= maxN; e *= 10) s += '<line x1="' + X(e) + '" x2="' + X(e) + '" y1="' + t + '" y2="' + (h - b) + '" stroke="#F3F4F6"/><text x="' + X(e) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="11" fill="#6B7280">' + num(e) + '</text>';
      s += '<line x1="' + l + '" x2="' + w + '" y1="' + Y(p) + '" y2="' + Y(p) + '" stroke="#111827" stroke-width="1.5" stroke-dasharray="6 4"/>';
      var gv = guessOf();
      if (gv != null) s += '<line x1="' + l + '" x2="' + w + '" y1="' + Y(gv) + '" y2="' + Y(gv) + '" stroke="#F97316" stroke-width="2" stroke-dasharray="2 4"/><text x="' + (l + 6) + '" y="' + (Y(gv) + (gv >= p ? -6 : 14)) + '" text-anchor="start" font-size="11" fill="#C2410C">' + esc(S.guessLine) + '</text>';
      if (pts.length) s += '<polyline fill="none" stroke="' + ((o && o.color) || '#2563EB') + '" stroke-width="2.2" points="' + pts.map(function (q) { return X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1); }).join(' ') + '"/>';
      return s + '</svg>';
    }
    // ---------- drawing the page ----------
    function editor() {
      var ed = $('ps-ed');
      if (kind !== 'balls' && kind !== 'spinner') { ed.hidden = true; return; }
      ed.hidden = false;
      ed.innerHTML = '<h2>' + esc(kind === 'balls' ? S.ballsEd : S.spinEd) + '</h2><div class="ps-rows">' + counts[kind].map(function (n, i) {
        return '<label class="ps-row"><span class="ps-sw" style="background:' + P.COLORS[i] + '"></span><span class="ps-nm">' + esc(S.names[i]) + '</span><input type="number" min="0" max="' + (kind === 'balls' ? 50 : 20) + '" data-i="' + i + '" value="' + n + '"></label>';
      }).join('') + '</div>';
    }
    function draw(t, animate) {
      $('ps-what').textContent = S.what[P.KINDS.indexOf(kind)];
      app.querySelectorAll('.ps-kinds button').forEach(function (b) { var on = b.getAttribute('data-k') === kind; b.setAttribute('aria-pressed', on); b.setAttribute('aria-selected', on); });
      if (!st.outs.length) { $('ps-stage').innerHTML = ''; $('ps-msg').textContent = S.empty; }
      else $('ps-stage').innerHTML = stage(t);
      if (animate && !L.reduced()) {
        var el = $('ps-stage').firstElementChild;
        if (kind === 'spinner') { var r = $('ps-rot'); if (r) { r.style.transition = 'none'; r.style.transform = 'rotate(' + (spin - 720 - 200) + 'deg)'; void r.getBoundingClientRect(); r.style.transition = ''; r.style.transform = 'rotate(' + spin + 'deg)'; } }
        else if (el) { el.classList.remove('ps-go'); void el.offsetWidth; el.classList.add('ps-go'); }
      }
      $('ps-count').textContent = S.n(st.n);
      $('ps-chips').innerHTML = st.last.slice(-24).map(chip).join('');
      app.querySelectorAll('.ps-run button').forEach(function (b) { b.disabled = !st.outs.length || st.n >= P.MAX; });
      if (st.n >= P.MAX) $('ps-msg').textContent = S.full;
      $('ps-tb').innerHTML = P.table(st).map(function (r, i) {
        return '<tr><th scope="row">' + (st.outs[i].color ? '<span class="ps-sw" style="background:' + st.outs[i].color + '"></span>' : '') + esc(r.label) + '</th><td>' + num(r.count) + '</td><td>' + (st.n ? pct(r.rf) : '–') + '</td><td>' + tex('\\frac{' + r.frac[0] + '}{' + r.frac[1] + '}') + ' ≈ ' + pct(r.p) + '</td><td>' + (r.diff == null ? '–' : Math.abs(r.diff) < 0.0005 ? pct(0) : (r.diff > 0 ? '+' : '−') + pct(Math.abs(r.diff))) + '</td></tr>';
      }).join('');
      $('ps-tf').innerHTML = '<tr><th scope="row">' + esc(S.total) + '</th><td>' + num(st.n) + '</td><td>' + (st.n ? '100%' : '–') + '</td><td>1</td><td></td></tr>';
      var opts = st.outs.map(function (o, i) { return '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>' + esc(o.label) + '</option>'; }).join('');
      if ($('ps-sel').innerHTML !== opts) $('ps-sel').innerHTML = opts;
      $('ps-bars').innerHTML = st.outs.length ? bars() : ''; $('ps-line').innerHTML = st.outs.length ? line() : '';
      $('ps-q').innerHTML = Q[kind].map(function (q) { return '<li>' + para(q) + '</li>'; }).join('');
      drawGuess();
      L.note('probability-simulator', S.noteL(S.kinds[P.KINDS.indexOf(kind)], st.n ? num(st.n) : ''));
    }
    function setKind(k) {
      kind = k; sel = k === 'coin' ? 1 : k === 'dice2' ? 5 : 0;
      st = P.fresh(kind, items(kind), lang); spin = 0; $('ps-msg').textContent = '';
      store.set('state', { kind: kind, balls: counts.balls, spinner: counts.spinner });
      editor(); draw(null, false);
    }
    app.querySelector('.ps-kinds').onclick = function (e) { var b = e.target.closest('button'); if (b) setKind(b.getAttribute('data-k')); };
    app.querySelector('.ps-run').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var k = Number(b.getAttribute('data-n')); $('ps-msg').textContent = '';
      P.run(st, k, L.randInt);
      var t = st.last[st.last.length - 1];
      if (kind === 'spinner' && t) {   // turn the wheel so the arrow (at the top) lands inside the chosen section
        var o = st.outs, a = 0; for (var i = 0; i < t.i; i++) a += 360 * o[i].num / o[i].den;
        var inside = a + 360 * (t.r - (function () { var s = 0; for (var j = 0; j < t.i; j++) s += o[j].num; return s; })() + 0.5) / o[0].den;
        spin = -inside;
      }
      draw(t, k === 1);
      L.say(S.n(st.n));
    };
    $('ps-reset').onclick = function () { st = P.fresh(kind, items(kind), lang); spin = 0; $('ps-msg').textContent = ''; draw(null, false); };
    $('ps-csv').onclick = function () { L.csvDownload((vi ? 'mo-phong-xac-suat-' : 'probability-') + kind + '.csv', P.csv(st, lang)); };
    $('ps-sel').onchange = function () { sel = Number(this.value) || 0; $('ps-line').innerHTML = line(); drawGuess(); };
    $('ps-guess').onsubmit = function (e) {
      e.preventDefault();
      var v = Number(String($('ps-gv').value).replace(',', '.'));
      if (!(v >= 0 && v <= 100)) { $('ps-gcmp').textContent = S.guessBad; return; }
      guesses[kind + ':' + sel] = v / 100; $('ps-line').innerHTML = line(); drawGuess();
    };
    /* a link that opens this experiment, with the same box or spinner (22/12/2026) */
    var lmsg = d.createElement('span'); lmsg.className = 'tl-msg'; lmsg.setAttribute('aria-live', 'polite');
    app.querySelector('.ps-acts').appendChild(L.linkButton(function () { return { k: kind, c: kind === 'balls' || kind === 'spinner' ? counts[kind] : undefined }; }, lmsg));
    app.querySelector('.ps-acts').appendChild(lmsg);
    var lk = L.linked();
    if (lk && P.KINDS.indexOf(lk.k) >= 0) {
      if (Array.isArray(lk.c) && (lk.k === 'balls' || lk.k === 'spinner')) counts[lk.k] = lk.c.slice(0, 6).map(function (n) { return Math.max(0, Math.min(50, Math.floor(Number(n) || 0))); });
      kind = lk.k;
      try { root.history.replaceState(null, '', root.location.pathname + root.location.search); } catch (e) {}
    }
    $('ps-ed').addEventListener('input', function (e) {
      var inp = e.target.closest('input[data-i]'); if (!inp) return;
      counts[kind][Number(inp.getAttribute('data-i'))] = Math.max(0, Math.min(Number(inp.max), Math.floor(Number(inp.value) || 0)));
      var had = st.n; st = P.fresh(kind, items(kind), lang); sel = 0; spin = 0;
      store.set('state', { kind: kind, balls: counts.balls, spinner: counts.spinner });
      $('ps-msg').textContent = st.outs.length ? (had ? S.reset2 : '') : S.empty;
      draw(null, false);
    });
    setKind(kind);
  });
}
