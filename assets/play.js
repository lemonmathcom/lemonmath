/* Lemonmath · Góc khám phá (hands-on explorations) for grades 1–9, written in a lesson as
 *   :::play <kind> [title]
 *   key: value            (settings, see each kind below)
 *   A question that guides the student.
 *   :::
 * Kinds: fractions, clock, place-value, number-line, balance, area, angle, pythagoras.
 * Plain SVG and pointer events (no library), work with a finger, a mouse and the keyboard (arrow keys on the handles),
 * read out what changes through a live region, and follow the light or dark theme.
 * Ideas learned from Math is Fun's interactives (17/12/2026); Lemonmath's own designs, words and code.
 */
(function () {
  'use strict';
  var d = document, vi = /^vi/i.test(d.documentElement.lang || ''), NS = 'http://www.w3.org/2000/svg';
  var T = vi ? {
    less: 'bé hơn', more: 'lớn hơn', equal: 'bằng', num: 'Tử số', den: 'Mẫu số', minus: 'Bớt', plus: 'Thêm',
    hour: 'giờ', minute: 'phút', clockLabel: 'Kim phút, kéo hoặc dùng phím mũi tên', back: 'Lùi 5 phút', fwd: 'Tiến 5 phút',
    target: function (t) { return 'Quay kim để đồng hồ chỉ ' + t + '.'; }, right: 'Đúng rồi!',
    hundreds: 'Trăm', tens: 'Chục', ones: 'Đơn vị', group: 'Gộp 10 thành 1', split: 'Tách 1 thành 10',
    pointLabel: 'Điểm trên trục số, kéo hoặc dùng phím mũi tên', zoomIn: 'Phóng to', zoomOut: 'Thu nhỏ', step: 'Mỗi vạch',
    takeOne: 'Bớt 1 ở cả hai đĩa', share: function (n) { return 'Chia cả hai đĩa thành ' + n + ' phần bằng nhau'; }, reset: 'Làm lại',
    solved: function (v) { return 'Cân vẫn thăng bằng: x = ' + v + '.'; }, balanced: 'Cân thăng bằng.',
    width: 'Chiều dài', height: 'Chiều rộng', area: 'Diện tích', perimeter: 'Chu vi', cornerLabel: 'Góc hình chữ nhật, kéo hoặc dùng phím mũi tên', unit: 'ô vuông', unitLen: 'cạnh ô',
    angleLabel: 'Tia quay, kéo hoặc dùng phím mũi tên', acute: 'góc nhọn', rightA: 'góc vuông', obtuse: 'góc tù', straight: 'góc bẹt', zero: 'chưa mở góc', reflex: 'lớn hơn góc bẹt',
    legLabel: function (n) { return 'Cạnh góc vuông ' + n + ', kéo hoặc dùng phím mũi tên'; }, hyp: 'cạnh huyền'
  } : {
    less: 'is less than', more: 'is greater than', equal: 'is equal to', num: 'Numerator', den: 'Denominator', minus: 'Less', plus: 'More',
    hour: 'h', minute: 'min', clockLabel: 'Minute hand, drag or use the arrow keys', back: 'Back 5 minutes', fwd: 'Forward 5 minutes',
    target: function (t) { return 'Turn the hands so the clock shows ' + t + '.'; }, right: 'That’s it!',
    hundreds: 'Hundreds', tens: 'Tens', ones: 'Ones', group: 'Group 10 into 1', split: 'Split 1 into 10',
    pointLabel: 'Point on the number line, drag or use the arrow keys', zoomIn: 'Zoom in', zoomOut: 'Zoom out', step: 'Each mark',
    takeOne: 'Take 1 off both pans', share: function (n) { return 'Share both pans into ' + n + ' equal parts'; }, reset: 'Start again',
    solved: function (v) { return 'Still balanced: x = ' + v + '.'; }, balanced: 'The scale is balanced.',
    width: 'Length', height: 'Width', area: 'Area', perimeter: 'Perimeter', cornerLabel: 'Corner of the rectangle, drag or use the arrow keys', unit: 'squares', unitLen: 'units',
    angleLabel: 'Turning arm, drag or use the arrow keys', acute: 'an acute angle', rightA: 'a right angle', obtuse: 'an obtuse angle', straight: 'a straight angle', zero: 'no turn yet', reflex: 'more than a straight angle',
    legLabel: function (n) { return 'Leg ' + n + ', drag or use the arrow keys'; }, hyp: 'hypotenuse'
  };
  var fmt = function (x, dp) { var s = (Math.round(x * Math.pow(10, dp || 0)) / Math.pow(10, dp || 0)).toString(); return vi ? s.replace('.', ',') : s; };

  function S(tag, at, parent) {
    var e = d.createElementNS(NS, tag);
    Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }
  function H(tag, cls, text, parent) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function btn(text, fn, parent, label) {
    var b = H('button', 'btn btn-outline pl-btn', text, parent); b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    b.addEventListener('click', fn);
    return b;
  }
  function svgBox(app, w, h, label) {
    var s = S('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'pl-svg', role: 'img', 'aria-label': label || '' });
    app.appendChild(s);
    return s;
  }
  /* turn a pointer position into SVG units */
  function pt(svg, ev) {
    var r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
    return { x: (ev.clientX - r.left) / r.width * vb.width + vb.x, y: (ev.clientY - r.top) / r.height * vb.height + vb.y };
  }
  /* a draggable, focusable handle: onMove gets the SVG point, onKey gets -1/+1 (left/down, right/up) */
  function handle(svg, node, label, onMove, onKey) {
    node.setAttribute('tabindex', '0');
    node.setAttribute('role', 'slider');
    node.setAttribute('aria-label', label);
    node.classList.add('pl-handle');
    var down = false;
    node.addEventListener('pointerdown', function (ev) { down = true; node.setPointerCapture(ev.pointerId); ev.preventDefault(); });
    node.addEventListener('pointermove', function (ev) { if (down) { ev.preventDefault(); onMove(pt(svg, ev)); } });
    var up = function () { down = false; };
    node.addEventListener('pointerup', up); node.addEventListener('pointercancel', up);
    node.addEventListener('keydown', function (ev) {
      var k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[ev.key];
      if (k) { ev.preventDefault(); onKey(k, ev.key); }
    });
  }
  function live(app) { var p = H('p', 'pl-out', '', app); p.setAttribute('aria-live', 'polite'); return p; }
  function frac(s, a, b) { var m = /^(\d+)\s*\/\s*(\d+)$/.exec(s || ''); return m ? [Math.max(0, +m[1]), Math.max(1, +m[2])] : [a, b]; }
  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }

  var kinds = {};

  /* fractions — two fraction bars to compare.  a: 1/2   b: 2/3 */
  kinds.fractions = function (app, o) {
    var F = [frac(o.a, 1, 2), frac(o.b, 2, 3)], W = 480, svg = svgBox(app, W, 150), out = live(app), ctl = H('div', 'pl-row', null, app);
    function draw() {
      svg.textContent = '';
      F.forEach(function (f, k) {
        var y = 14 + k * 70, part = (W - 100) / f[1];
        for (var i = 0; i < f[1]; i++) S('rect', { x: 90 + i * part, y: y, width: part, height: 44, class: i < f[0] ? 'pl-fill' + (k ? '2' : '') : 'pl-empty' }, svg);
        if (f[0] > f[1]) S('text', { x: W - 6, y: y + 28, 'text-anchor': 'end', class: 'pl-small' }, svg).textContent = '> 1';
        var t = S('text', { x: 40, y: y + 20, 'text-anchor': 'middle', class: 'pl-big' }, svg); t.textContent = f[0];
        S('line', { x1: 24, x2: 56, y1: y + 27, y2: y + 27, class: 'pl-stroke' }, svg);
        var b = S('text', { x: 40, y: y + 46, 'text-anchor': 'middle', class: 'pl-big' }, svg); b.textContent = f[1];
      });
      var a = F[0][0] * F[1][1], b = F[1][0] * F[0][1];
      out.textContent = F[0][0] + '/' + F[0][1] + ' ' + (a < b ? T.less : a > b ? T.more : T.equal) + ' ' + F[1][0] + '/' + F[1][1] + '.';
      svg.setAttribute('aria-label', out.textContent);
    }
    F.forEach(function (f, k) {
      var g = H('div', 'pl-group', null, ctl);
      H('span', 'pl-tag pl-tag' + (k + 1), String.fromCharCode(65 + k), g);
      [[0, T.num], [1, T.den]].forEach(function (x) {
        btn('−', function () { f[x[0]] = Math.max(x[0] ? 1 : 0, f[x[0]] - 1); draw(); }, g, T.minus + ' · ' + x[1] + ' ' + String.fromCharCode(65 + k));
        H('span', 'pl-small', x[1], g);
        btn('+', function () { f[x[0]] = Math.min(x[0] ? 12 : 24, f[x[0]] + 1); draw(); }, g, T.plus + ' · ' + x[1] + ' ' + String.fromCharCode(65 + k));
      });
    });
    draw();
  };

  /* clock — drag the minute hand, the hour hand follows.  time: 3:00   ask: 7:30 (optional target) */
  kinds.clock = function (app, o) {
    var tm = /^(\d{1,2}):(\d{2})$/.exec(o.time || '3:00') || [0, 3, 0], m = (+tm[1] % 12) * 60 + +tm[2];
    var ask = /^(\d{1,2}):(\d{2})$/.exec(o.ask || ''), goal = ask ? (+ask[1] % 12) * 60 + +ask[2] : -1;
    var svg = svgBox(app, 260, 260), out = live(app), C = 130;
    S('circle', { cx: C, cy: C, r: 118, class: 'pl-face' }, svg);
    for (var i = 0; i < 60; i++) {
      var a = i * Math.PI / 30, r1 = i % 5 ? 108 : 100;
      S('line', { x1: C + Math.sin(a) * r1, y1: C - Math.cos(a) * r1, x2: C + Math.sin(a) * 114, y2: C - Math.cos(a) * 114, class: i % 5 ? 'pl-thin' : 'pl-stroke' }, svg);
      if (!(i % 5)) { var n = S('text', { x: C + Math.sin(a) * 84, y: C - Math.cos(a) * 84 + 7, 'text-anchor': 'middle', class: 'pl-big' }, svg); n.textContent = i / 5 || 12; }
    }
    var hh = S('line', { x1: C, y1: C, class: 'pl-hour' }, svg), mh = S('line', { x1: C, y1: C, class: 'pl-minute' }, svg);
    var knob = S('circle', { r: 14, class: 'pl-knob' }, svg);
    S('circle', { cx: C, cy: C, r: 6, class: 'pl-dot' }, svg);
    if (ask) H('p', 'pl-goal', T.target(vi ? +ask[1] + ' giờ' + (+ask[2] ? ' ' + +ask[2] + ' phút' : '') : +ask[1] + ':' + ask[2]), app);
    function say(v) { var h = Math.floor(v / 60) || 12, mm = v % 60; return h + ' ' + T.hour + (mm ? ' ' + mm + ' ' + T.minute : ''); }
    function draw() {
      m = ((m % 720) + 720) % 720;
      var am = (m % 60) * Math.PI / 30, ah = m * Math.PI / 360;
      mh.setAttribute('x2', C + Math.sin(am) * 96); mh.setAttribute('y2', C - Math.cos(am) * 96);
      hh.setAttribute('x2', C + Math.sin(ah) * 58); hh.setAttribute('y2', C - Math.cos(ah) * 58);
      knob.setAttribute('cx', C + Math.sin(am) * 96); knob.setAttribute('cy', C - Math.cos(am) * 96);
      var txt = say(m), hm = (Math.floor(m / 60) || 12) + ':' + ('0' + m % 60).slice(-2);
      knob.setAttribute('aria-valuetext', vi ? txt : hm);
      out.textContent = (vi ? hm + ' · ' + txt : hm) + (goal >= 0 && m === goal ? ' · ' + T.right : '');
      out.classList.toggle('pl-ok', goal >= 0 && m === goal);
    }
    handle(svg, knob, T.clockLabel, function (p) {
      var a = Math.atan2(p.x - C, C - p.y), mins = Math.round(((a / (2 * Math.PI) * 60) + 60) % 60), old = m % 60;
      var diff = mins - old; if (diff > 30) diff -= 60; if (diff < -30) diff += 60;   // crossing 12 moves the hour on or back
      m += diff; draw();
    }, function (k, key) { m += (key === 'ArrowUp' || key === 'ArrowDown' ? 5 : 1) * k; draw(); });
    var row = H('div', 'pl-row', null, app);
    btn('−5', function () { m -= 5; draw(); }, row, T.back);
    btn('+5', function () { m += 5; draw(); }, row, T.fwd);
    draw();
  };

  /* place value — hundreds, tens and ones blocks.  number: 47 */
  kinds['place-value'] = function (app, o) {
    var n = Math.max(0, Math.min(999, parseInt(o.number, 10) || 0)), c = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
    var names = [T.hundreds, T.tens, T.ones], svg = svgBox(app, 480, 230), out = live(app), ctl = H('div', 'pl-row', null, app);
    function draw() {
      svg.textContent = '';
      [0, 1, 2].forEach(function (k) {
        var x0 = 8 + k * 160;
        S('rect', { x: x0, y: 4, width: 152, height: 222, rx: 10, class: 'pl-col' }, svg);
        S('text', { x: x0 + 76, y: 24, 'text-anchor': 'middle', class: 'pl-small' }, svg).textContent = names[k] + ': ' + c[k];
        for (var i = 0; i < Math.min(c[k], 18); i++) {
          if (k === 0) S('rect', { x: x0 + 10 + (i % 3) * 46, y: 34 + Math.floor(i / 3) * 46, width: 40, height: 40, class: 'pl-fill' }, svg);
          else if (k === 1) S('rect', { x: x0 + 10 + (i % 9) * 15, y: 34 + Math.floor(i / 9) * 96, width: 10, height: 88, class: 'pl-fill2' }, svg);
          else S('rect', { x: x0 + 12 + (i % 6) * 22, y: 34 + Math.floor(i / 6) * 22, width: 16, height: 16, class: 'pl-fill3' }, svg);
        }
        if (c[k] > 18) S('text', { x: x0 + 76, y: 216, 'text-anchor': 'middle', class: 'pl-small' }, svg).textContent = '+' + (c[k] - 18);
      });
      var v = c[0] * 100 + c[1] * 10 + c[2];
      out.textContent = c[0] + ' ' + T.hundreds.toLowerCase() + ', ' + c[1] + ' ' + T.tens.toLowerCase() + ', ' + c[2] + ' ' + T.ones.toLowerCase() + ' = ' + v;
      svg.setAttribute('aria-label', out.textContent);
    }
    [0, 1, 2].forEach(function (k) {
      var g = H('div', 'pl-group', null, ctl);
      btn('−', function () { if (c[k]) c[k]--; draw(); }, g, T.minus + ' · ' + names[k]);
      H('span', 'pl-small', names[k], g);
      btn('+', function () { if (c[k] < 30) c[k]++; draw(); }, g, T.plus + ' · ' + names[k]);
    });
    var g2 = H('div', 'pl-row', null, app);
    btn(T.group, function () { for (var k = 2; k > 0; k--) if (c[k] >= 10) { c[k] -= 10; c[k - 1]++; draw(); return; } }, g2);
    btn(T.split, function () { for (var k = 0; k < 2; k++) if (c[k] > 0 && c[k + 1] <= 20) { c[k]--; c[k + 1] += 10; draw(); return; } }, g2);
    draw();
  };

  /* number line — drag a point; zoom in to see tenths and hundredths.  from: -5   to: 5   at: 1.5 */
  kinds['number-line'] = function (app, o) {
    var lo = isNaN(+o.from) ? -5 : +o.from, hi = isNaN(+o.to) ? 5 : +o.to, v = isNaN(+o.at) ? Math.round((lo + hi) / 2) : +o.at, tick = 1, W = 520;
    if (hi <= lo) hi = lo + 10;
    var span = hi - lo, svg = svgBox(app, W, 110), out = live(app), ctl = H('div', 'pl-row', null, app), a0 = lo, width = span;
    var marks = S('g', {}, svg), dot = S('circle', { cy: 56, r: 12, class: 'pl-knob' }, svg);
    var dp = function () { return tick === 1 ? 0 : tick === 0.1 ? 1 : 2; }, X = function (t) { return 30 + (t - a0) / width * (W - 60); };
    var snap = function (t) { return Math.max(lo, Math.min(hi, Math.round(t / tick) * tick)); };
    function frame() { width = tick === 1 ? span : tick * 10; a0 = Math.max(lo, Math.min(hi - width, v - width / 2)); }
    function draw() {
      if (v < a0 || v > a0 + width) frame();
      marks.textContent = '';
      S('line', { x1: 14, x2: W - 14, y1: 56, y2: 56, class: 'pl-stroke' }, marks);
      var n = Math.round(width / tick), every = n <= 12 ? 1 : n <= 30 ? 5 : 10;
      for (var i = 0; i <= n; i++) {
        var t = Math.round((a0 + i * tick) / tick) * tick, k = Math.round(t / tick), big = k % every === 0;
        S('line', { x1: X(t), x2: X(t), y1: big ? 44 : 50, y2: big ? 68 : 62, class: 'pl-stroke' }, marks);
        if (big) S('text', { x: X(t), y: 90, 'text-anchor': 'middle', class: 'pl-small' }, marks).textContent = fmt(t, dp());
      }
      dot.setAttribute('cx', X(v));
      dot.setAttribute('aria-valuenow', v); dot.setAttribute('aria-valuetext', fmt(v, dp()));
      out.textContent = fmt(v, dp()) + ' · ' + T.step + ': ' + fmt(tick, dp());
    }
    handle(svg, dot, T.pointLabel, function (p) { v = Math.max(a0, Math.min(a0 + width, snap(a0 + (p.x - 30) / (W - 60) * width))); draw(); },
      function (k) { v = snap(v + k * tick); draw(); });
    btn('🔍+ ' + T.zoomIn, function () { if (tick > 0.01) { tick = tick === 1 ? 0.1 : 0.01; frame(); draw(); } }, ctl);
    btn('🔍− ' + T.zoomOut, function () { if (tick < 1) { tick = tick === 0.01 ? 0.1 : 1; v = snap(v); frame(); draw(); } }, ctl);
    frame(); draw();
  };

  /* balance — solve a x + b = c by doing the same to both pans.  equation: 3x + 2 = 11  (whole numbers, a ≥ 1) */
  kinds.balance = function (app, o) {
    var m = /^\s*(\d*)\s*x\s*(?:\+\s*(\d+))?\s*=\s*(\d+)\s*$/.exec(o.equation || '3x + 2 = 11') || [0, '3', '2', '11'];
    var start = [+(m[1] || 1), +(m[2] || 0), +m[3]], s, svg = svgBox(app, 480, 210), out = live(app), ctl = H('div', 'pl-row', null, app), b1, b2;
    function eq() { return (s[0] === 1 ? '' : s[0]) + 'x' + (s[1] ? ' + ' + s[1] : '') + ' = ' + s[2]; }
    function pan(cx, xs, ones) {
      S('line', { x1: cx, x2: cx, y1: 70, y2: 150, class: 'pl-thin' }, svg);
      S('path', { d: 'M' + (cx - 90) + ' 150 h180 l-16 14 h-148 z', class: 'pl-pan' }, svg);
      var items = [];
      for (var i = 0; i < xs; i++) items.push('x');
      for (var j = 0; j < Math.min(ones, 24); j++) items.push('1');
      items.forEach(function (it, i) {
        var x = cx - 84 + (i % 8) * 21, y = 128 - Math.floor(i / 8) * 22;
        S('rect', { x: x, y: y, width: 19, height: 20, rx: it === 'x' ? 4 : 10, class: it === 'x' ? 'pl-fill' : 'pl-fill3' }, svg);
        if (it === 'x') S('text', { x: x + 9.5, y: y + 15, 'text-anchor': 'middle', class: 'pl-tiny' }, svg).textContent = 'x';
      });
      if (ones > 24) S('text', { x: cx, y: 46, 'text-anchor': 'middle', class: 'pl-small' }, svg).textContent = '+' + (ones - 24);
    }
    function draw() {
      svg.textContent = '';
      S('path', { d: 'M240 70 L226 200 h28 z', class: 'pl-pan' }, svg);
      S('line', { x1: 120, x2: 360, y1: 70, y2: 70, class: 'pl-beam' }, svg);
      pan(120, s[0], s[1]); pan(360, 0, s[2]);
      var done = s[0] === 1 && !s[1];
      out.textContent = eq() + ' · ' + (done ? T.solved(s[2]) : T.balanced);
      out.classList.toggle('pl-ok', done);
      svg.setAttribute('aria-label', out.textContent);
      b1.disabled = !(s[1] > 0 && s[2] > 0);
      b2.textContent = T.share(s[0]);
      b2.disabled = !(s[0] > 1 && !s[1] && s[2] % s[0] === 0);
    }
    b1 = btn(T.takeOne, function () { s[1]--; s[2]--; draw(); }, ctl);
    b2 = btn('', function () { s[2] /= s[0]; s[0] = 1; draw(); }, ctl);
    btn(T.reset, function () { s = start.slice(); draw(); }, ctl);
    s = start.slice(); draw();
  };

  /* area — drag the corner of a rectangle on squared paper.  width: 4   height: 3   max: 10 */
  kinds.area = function (app, o) {
    var M = Math.max(4, Math.min(12, parseInt(o.max, 10) || 10)), w = Math.max(1, Math.min(M, parseInt(o.width, 10) || 4)), h = Math.max(1, Math.min(M, parseInt(o.height, 10) || 3));
    var U = 300 / M, svg = svgBox(app, 340, 340), out = live(app), rect, knob;
    for (var i = 0; i <= M; i++) {
      S('line', { x1: 20 + i * U, x2: 20 + i * U, y1: 20, y2: 20 + M * U, class: 'pl-grid' }, svg);
      S('line', { y1: 20 + i * U, y2: 20 + i * U, x1: 20, x2: 20 + M * U, class: 'pl-grid' }, svg);
    }
    rect = S('rect', { x: 20, y: 20, class: 'pl-area' }, svg);
    knob = S('circle', { r: 12, class: 'pl-knob' }, svg);
    function draw() {
      rect.setAttribute('width', w * U); rect.setAttribute('height', h * U);
      knob.setAttribute('cx', 20 + w * U); knob.setAttribute('cy', 20 + h * U);
      knob.setAttribute('aria-valuetext', w + ' × ' + h);
      out.textContent = T.width + ' ' + w + ', ' + T.height + ' ' + h + ' · ' + T.area + ' = ' + w + ' × ' + h + ' = ' + (w * h) + ' ' + T.unit + ' · ' + T.perimeter + ' = (' + w + ' + ' + h + ') × 2 = ' + (2 * (w + h)) + ' ' + T.unitLen;
      svg.setAttribute('aria-label', out.textContent);
    }
    handle(svg, knob, T.cornerLabel, function (p) {
      w = Math.max(1, Math.min(M, Math.round((p.x - 20) / U))); h = Math.max(1, Math.min(M, Math.round((p.y - 20) / U))); draw();
    }, function (k, key) {
      if (key === 'ArrowLeft' || key === 'ArrowRight') w = Math.max(1, Math.min(M, w + k)); else h = Math.max(1, Math.min(M, h - k));
      draw();
    });
    draw();
  };

  /* angle — turn an arm and read the angle.  at: 40 */
  kinds.angle = function (app, o) {
    var MAX = +o.max === 360 ? 360 : 180, deg = Math.max(0, Math.min(MAX, parseInt(o.at, 10) || 40)), C = { x: 200, y: 200 }, R = 150, svg = svgBox(app, 400, 240), out = live(app);
    var arc = S('path', { class: 'pl-arcfill' }, svg);
    S('line', { x1: C.x, y1: C.y, x2: C.x + R, y2: C.y, class: 'pl-ray' }, svg);
    var ray = S('line', { x1: C.x, y1: C.y, class: 'pl-ray' }, svg), sq = S('path', { class: 'pl-stroke pl-none' }, svg);
    var lab = S('text', { class: 'pl-big', 'text-anchor': 'middle' }, svg), knob = S('circle', { r: 13, class: 'pl-knob' }, svg);
    S('circle', { cx: C.x, cy: C.y, r: 5, class: 'pl-dot' }, svg);
    function name(a) { return a === 0 ? T.zero : a < 90 ? T.acute : a === 90 ? T.rightA : a < 180 ? T.obtuse : a === 180 ? T.straight : T.reflex; }
    function draw() {
      var a = deg * Math.PI / 180, ex = C.x + Math.cos(a) * R, ey = C.y - Math.sin(a) * R, r = 46;
      svg.setAttribute('viewBox', deg > 180 ? '0 0 400 400' : '0 0 400 240');
      ray.setAttribute('x2', ex); ray.setAttribute('y2', ey);
      knob.setAttribute('cx', ex); knob.setAttribute('cy', ey);
      arc.setAttribute('d', deg === 90 ? '' : 'M' + C.x + ' ' + C.y + ' L' + (C.x + r) + ' ' + C.y + ' A' + r + ' ' + r + ' 0 ' + (deg > 180 ? 1 : 0) + ' 0 ' + (C.x + Math.cos(a) * r) + ' ' + (C.y - Math.sin(a) * r) + ' Z');
      sq.setAttribute('d', deg === 90 ? 'M' + (C.x + 22) + ' ' + C.y + ' v-22 h-22' : '');
      var mid = a / 2; lab.setAttribute('x', C.x + Math.cos(mid) * 78); lab.setAttribute('y', C.y - Math.sin(mid) * 78 + 6); lab.textContent = deg + '°';
      knob.setAttribute('aria-valuenow', deg); knob.setAttribute('aria-valuetext', deg + '°');
      out.textContent = deg + '° · ' + name(deg);
    }
    handle(svg, knob, T.angleLabel, function (p) {
      var a = Math.atan2(C.y - p.y, p.x - C.x) * 180 / Math.PI; if (a < 0) a += 360;
      var g = Math.round(a); if (Math.abs(g - 90) <= 2) g = 90; if (Math.abs(g - 180) <= 2) g = 180;
      if (g > MAX) g = MAX === 180 ? (g > 270 ? 0 : 180) : 360;    // below the line: stop at 0° or 180° (max: 360 lets it go round)
      deg = g; draw();
    }, function (k) { deg = Math.max(0, Math.min(MAX, deg + k)); draw(); });
    draw();
  };

  /* pythagoras — squares on the three sides of a right triangle.  a: 3   b: 4 */
  kinds.pythagoras = function (app, o) {
    var a = Math.max(1, Math.min(8, parseInt(o.a, 10) || 3)), b = Math.max(1, Math.min(8, parseInt(o.b, 10) || 4)), svg = svgBox(app, 420, 420), out = live(app), U = 20;
    var g = S('g', {}, svg), ka = S('circle', { r: 12, class: 'pl-knob' }, svg), kb = S('circle', { r: 12, class: 'pl-knob' }, svg);
    var O = { x: 200, y: 220 };
    function sqr(p, q, cls) {   // square on segment p→q, built on the side away from the triangle (to the right of p→q)
      var dx = q.x - p.x, dy = q.y - p.y;
      S('polygon', { points: [p, q, { x: q.x - dy, y: q.y + dx }, { x: p.x - dy, y: p.y + dx }].map(function (v) { return v.x + ',' + v.y; }).join(' '), class: cls }, g);
    }
    function draw() {
      g.textContent = '';
      var A = { x: O.x, y: O.y - b * U }, B = { x: O.x + a * U, y: O.y }, c2 = a * a + b * b, c = Math.sqrt(c2);
      var vbMinX = Math.min(O.x - b * U, O.x) - 20, vbMinY = O.y - b * U - (a + b) * U - 10, vbMaxX = O.x + a * U + b * U + 20, vbMaxY = O.y + a * U + 20;
      svg.setAttribute('viewBox', vbMinX + ' ' + vbMinY + ' ' + (vbMaxX - vbMinX) + ' ' + (vbMaxY - vbMinY));
      sqr(O, B, 'pl-fill pl-sq');      // under leg a
      sqr(A, O, 'pl-fill2 pl-sq');     // left of leg b
      sqr(B, A, 'pl-fill3 pl-sq');     // on the hypotenuse
      S('polygon', { points: O.x + ',' + O.y + ' ' + B.x + ',' + B.y + ' ' + A.x + ',' + A.y, class: 'pl-tri' }, g);
      S('path', { d: 'M' + (O.x + 12) + ' ' + O.y + ' v-12 h-12', class: 'pl-stroke pl-none' }, g);
      S('text', { x: O.x + a * U / 2, y: O.y + a * U / 2 + 6, 'text-anchor': 'middle', class: 'pl-big' }, g).textContent = a * a;
      S('text', { x: O.x - b * U / 2, y: O.y - b * U / 2 + 6, 'text-anchor': 'middle', class: 'pl-big' }, g).textContent = b * b;
      S('text', { x: (A.x + B.x) / 2 + b * U / 2, y: (A.y + B.y) / 2 - a * U / 2 + 6, 'text-anchor': 'middle', class: 'pl-big' }, g).textContent = c2;
      ka.setAttribute('cx', B.x); ka.setAttribute('cy', B.y); kb.setAttribute('cx', A.x); kb.setAttribute('cy', A.y);
      ka.setAttribute('aria-valuenow', a); kb.setAttribute('aria-valuenow', b);
      out.textContent = a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + c2 + ' · ' + T.hyp + ' = √' + c2 + (Number.isInteger(c) ? ' = ' + c : ' ≈ ' + fmt(c, 2));
      svg.setAttribute('aria-label', out.textContent);
    }
    handle(svg, ka, T.legLabel('a'), function (p) { a = Math.max(1, Math.min(8, Math.round((p.x - O.x) / U))); draw(); }, function (k) { a = Math.max(1, Math.min(8, a + k)); draw(); });
    handle(svg, kb, T.legLabel('b'), function (p) { b = Math.max(1, Math.min(8, Math.round((O.y - p.y) / U))); draw(); }, function (k) { b = Math.max(1, Math.min(8, b + k)); draw(); });
    draw();
  };

  function start() {
    d.querySelectorAll('[data-play]').forEach(function (box) {
      var kind = box.getAttribute('data-play'), app = box.querySelector('.pl-app');
      if (!kinds[kind] || !app || app.childNodes.length) return;
      var o = {};
      try { o = JSON.parse(box.getAttribute('data-opts') || '{}'); } catch (e) { o = {}; }
      kinds[kind](app, o);
      app.hidden = false;
    });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
