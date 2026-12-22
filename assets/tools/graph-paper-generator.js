/* Lemonmath · LemonMath Tools · Graph Paper Generator.
 *
 * Square grid, Vietnamese "ô li" exercise-book paper, dot grid, triangle grid, Oxy coordinate grids (1, 2, 4 or 6 a page),
 * polar grids and unit circles, on A4, A5 or Letter, upright or sideways.
 * layout() turns the settings into a list of shapes measured in millimetres (unit-tested); svg() and pdf() draw that
 * same list, so the preview, the printout, the SVG, the PNG and the PDF always match.
 * The PDF is written by hand (lines stay vector and sharp): numbers use the built-in Helvetica and Symbol fonts, and any
 * text those fonts cannot spell (Vietnamese labels) is placed as a small picture. Settings are kept on this device only.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (root.LMT) paperUI(root, api);
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  var PAPER = { a4: [210, 297], a5: [148, 210], letter: [215.9, 279.4] };
  var KINDS = ['square', 'oli', 'dot', 'iso', 'axes', 'polar', 'unit'];
  var WT = [{ minor: 0.1, major: 0.3, dot: 0.22 }, { minor: 0.18, major: 0.42, dot: 0.3 }, { minor: 0.3, major: 0.6, dot: 0.42 }];
  var INK = '#111827', AXIS_W = 0.45, SQ3 = Math.sqrt(3);
  var CELL = { square: 5, oli: 8, dot: 5, iso: 8, axes: 10, polar: 10, unit: 10 };

  function num(v, lo, hi, def) { v = Number(v); return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def; }
  function int(v, lo, hi, def) { return Math.round(num(v, lo, hi, def)); }
  /** settings with every value checked and kept in range */
  function clean(o) {
    o = o || {};
    var kind = KINDS.indexOf(o.kind) >= 0 ? o.kind : 'square';
    var r = {
      kind: kind, paper: PAPER[o.paper] ? o.paper : 'a4', land: !!o.land, lang: o.lang === 'vi' ? 'vi' : 'en',
      cell: num(o.cell, kind === 'oli' ? 4 : 2, 40, CELL[kind]), major: int(o.major, 0, 20, 5), color: /^#[0-9a-f]{6}$/i.test(o.color || '') ? o.color : '#9CA3AF',
      weight: int(o.weight, 0, 2, 1), margin: num(o.margin, 0, 40, 10), title: String(o.title || '').slice(0, 80), header: !!o.header,
      per: [1, 2, 4, 6].indexOf(Number(o.per)) >= 0 ? Number(o.per) : 1,
      xmin: int(o.xmin, -50, 49, -10), xmax: int(o.xmax, -49, 50, 10), ymin: int(o.ymin, -50, 49, -10), ymax: int(o.ymax, -49, 50, 10), step: int(o.step, 1, 20, 1),
      rings: int(o.rings, 1, 20, 5), angle: [10, 15, 30, 45].indexOf(Number(o.angle)) >= 0 ? Number(o.angle) : 30, rad: !!o.rad,
      nums: o.nums !== false, labels: o.labels !== false, grid: o.grid !== false
    };
    if (r.xmax <= r.xmin) r.xmax = r.xmin + 1;
    if (r.ymax <= r.ymin) r.ymax = r.ymin + 1;
    return r;
  }
  /** Liang–Barsky: the part of a segment inside a rectangle, or null */
  function clip(x1, y1, x2, y2, R) {
    var t0 = 0, t1 = 1, dx = x2 - x1, dy = y2 - y1, p = [-dx, dx, -dy, dy], q = [x1 - R.x, R.x + R.w - x1, y1 - R.y, R.y + R.h - y1];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(p[i]) < 1e-12) { if (q[i] < -1e-9) return null; continue; }
      var t = q[i] / p[i];
      if (p[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; } else { if (t < t0) return null; if (t < t1) t1 = t; }
    }
    return t1 - t0 < 1e-9 ? null : [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
  }
  /** split a rectangle into n boxes (1, 2, 4 or 6), keeping them as square as the page allows */
  function boxes(A, n) {
    var cols = 1, rows = 1, g = 8;
    if (n === 2) { if (A.w > A.h) cols = 2; else rows = 2; }
    if (n === 4) { cols = 2; rows = 2; }
    if (n === 6) { if (A.w > A.h) { cols = 3; rows = 2; } else { cols = 2; rows = 3; } }
    var w = (A.w - g * (cols - 1)) / cols, h = (A.h - g * (rows - 1)) / rows, out = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) out.push({ x: A.x + c * (w + g), y: A.y + r * (h + g), w: w, h: h });
    return out;
  }
  var MINUS = '−';
  function sNum(v) { return (v < 0 ? MINUS : '') + Math.abs(v); }
  var RAD = { 0: '0', 30: 'π/6', 45: 'π/4', 60: 'π/3', 90: 'π/2', 120: '2π/3', 135: '3π/4', 150: '5π/6', 180: 'π', 210: '7π/6', 225: '5π/4', 240: '4π/3', 270: '3π/2', 300: '5π/3', 315: '7π/4', 330: '11π/6' };

  /** settings -> { w, h, items } in millimetres, y going down. Items: l line, c circle, d dot, p filled polygon, t text */
  function layout(input, { footer = false } = {}) {
    var o = clean(input), P = PAPER[o.paper], W = o.land ? P[1] : P[0], H = o.land ? P[0] : P[1], it = [], col = o.color, wt = WT[o.weight];
    var m = Math.min(o.margin, W / 2 - 20, H / 2 - 20), A = { x: m, y: m, w: W - 2 * m, h: H - m - (footer ? Math.max(m, 21) : m) }, vi = o.lang === 'vi';
    function L(x1, y1, x2, y2, w, c, dash) { var s = clip(x1, y1, x2, y2, { x: A.x - 0.01, y: A.y - 0.01, w: A.w + 0.02, h: A.h + 0.02 }); if (s) it.push({ t: 'l', x1: s[0], y1: s[1], x2: s[2], y2: s[3], w: w, c: c || col, dash: dash || null }); }
    function T(x, y, s, size, anchor, c, italic) { it.push({ t: 't', x: x, y: y, s: s, size: size, a: anchor || 'middle', c: c || INK, i: !!italic }); }
    function arrow(x, y, dir) {   // filled tip pointing right ('r') or up ('u') at (x, y)
      var l = 2.4, h = 0.9;
      it.push({ t: 'p', c: INK, pts: dir === 'r' ? [[x, y], [x - l, y - h], [x - l, y + h]] : [[x, y], [x - h, y + l], [x + h, y + l]] });
    }
    // the title and the name / class / date line
    if (o.title) { T(W / 2, A.y + 5, o.title, 5, 'middle', INK); A.y += 9; A.h -= 9; }
    if (o.header) {
      var y = A.y + 4.5, lab = vi ? ['Họ và tên:', 'Lớp:', 'Ngày:'] : ['Name:', 'Class:', 'Date:'], x0 = A.x, w = A.w;
      [[0, 0.56, vi ? 19 : 12], [0.6, 0.77, vi ? 9 : 11], [0.81, 1, vi ? 11 : 10]].forEach(function (s, i) {
        T(x0 + s[0] * w, y, lab[i], 3.5, 'start', INK);
        it.push({ t: 'l', x1: x0 + s[0] * w + s[2], y1: y + 0.6, x2: x0 + s[1] * w, y2: y + 0.6, w: 0.2, c: INK, dash: [0.4, 1.1] });
      });
      A.y += 10; A.h -= 10;
    }
    var k = o.kind, c = o.cell;
    if (k === 'square' || k === 'dot') {
      var nx = Math.floor(A.w / c + 1e-9), ny = Math.floor(A.h / c + 1e-9), gx = A.x + (A.w - nx * c) / 2, gy = A.y + (A.h - ny * c) / 2, i, j;
      if (k === 'dot') { for (i = 0; i <= nx; i++) for (j = 0; j <= ny; j++) it.push({ t: 'd', x: gx + i * c, y: gy + j * c, r: wt.dot * (o.major && i % o.major === 0 && j % o.major === 0 ? 1.6 : 1), c: col }); }
      else {
        var maj = function (i) { return o.major > 0 && i % o.major === 0; };
        for (var pass = 0; pass < 2; pass++) {   // thin lines first, so the bold ones sit on top
          for (i = 0; i <= nx; i++) if (maj(i) === !!pass) L(gx + i * c, gy, gx + i * c, gy + ny * c, pass ? wt.major : wt.minor);
          for (j = 0; j <= ny; j++) if (maj(j) === !!pass) L(gx, gy + j * c, gx + nx * c, gy + j * c, pass ? wt.major : wt.minor);
        }
      }
    } else if (k === 'oli') {   // Vietnamese exercise book: squares of `cell` mm, each row split into 4 "li"
      var bx = Math.floor(A.w / c + 1e-9), by = Math.floor(A.h / c + 1e-9), ox = A.x + (A.w - bx * c) / 2, oy = A.y + (A.h - by * c) / 2, li = c / 4, n;
      for (n = 0; n <= by * 4; n++) if (n % 4) L(ox, oy + n * li, ox + bx * c, oy + n * li, wt.minor);
      for (n = 0; n <= by; n++) L(ox, oy + n * c, ox + bx * c, oy + n * c, wt.major);
      for (n = 0; n <= bx; n++) L(ox + n * c, oy, ox + n * c, oy + by * c, wt.major * 0.8);
    } else if (k === 'iso') {   // equilateral triangles of side `cell`
      var hh = c * SQ3 / 2, rows = Math.floor(A.h / hh + 1e-9), ty = A.y + (A.h - rows * hh) / 2, cols = Math.floor(A.w / c + 1e-9), tx = A.x + (A.w - cols * c) / 2, bottom = ty + rows * hh;
      var R = { x: tx, y: ty, w: cols * c, h: rows * hh }, q;
      for (q = 0; q <= rows; q++) L(tx, ty + q * hh, tx + cols * c, ty + q * hh, wt.minor);
      var span = Math.ceil(rows * hh / SQ3 / c) + 1;
      for (q = -span; q <= cols + span; q++) [1, -1].forEach(function (sg) {
        var s = clip(tx + q * c, ty, tx + q * c + sg * (bottom - ty) / SQ3, bottom, R);
        if (s) L(s[0], s[1], s[2], s[3], wt.minor);
      });
    } else boxes(A, o.per).forEach(function (B) {
      if (k === 'axes') {
        var pad = 6, u = Math.min(c, (B.w - 2 * pad) / (o.xmax - o.xmin), (B.h - 2 * pad) / (o.ymax - o.ymin));
        var gw = u * (o.xmax - o.xmin), gh = u * (o.ymax - o.ymin), X0 = B.x + (B.w - gw) / 2, Y0 = B.y + (B.h - gh) / 2;
        var X = function (v) { return X0 + (v - o.xmin) * u; }, Y = function (v) { return Y0 + (o.ymax - v) * u; }, v;
        var ax = o.ymin <= 0 && o.ymax >= 0 ? Y(0) : Y(o.ymin), ay = o.xmin <= 0 && o.xmax >= 0 ? X(0) : X(o.xmin), ext = Math.min(4, pad - 1), fs = Math.max(2, Math.min(3, u * 0.55));
        if (o.grid) {
          for (v = o.xmin; v <= o.xmax; v++) L(X(v), Y0, X(v), Y0 + gh, wt.minor);
          for (v = o.ymin; v <= o.ymax; v++) L(X0, Y(v), X0 + gw, Y(v), wt.minor);
        }
        it.push({ t: 'l', x1: X0, y1: ax, x2: X0 + gw + ext, y2: ax, w: AXIS_W, c: INK }, { t: 'l', x1: ay, y1: Y0 + gh, x2: ay, y2: Y0 - ext, w: AXIS_W, c: INK });
        arrow(X0 + gw + ext, ax, 'r'); arrow(ay, Y0 - ext, 'u');
        for (v = o.xmin; v <= o.xmax; v++) {
          if (!o.grid) it.push({ t: 'l', x1: X(v), y1: ax - 0.7, x2: X(v), y2: ax + 0.7, w: 0.25, c: INK });
          if (o.nums && v && v % o.step === 0 && v !== o.xmax) T(X(v), ax + fs + 1, sNum(v), fs, 'middle');
        }
        for (v = o.ymin; v <= o.ymax; v++) {
          if (!o.grid) it.push({ t: 'l', x1: ay - 0.7, y1: Y(v), x2: ay + 0.7, y2: Y(v), w: 0.25, c: INK });
          if (o.nums && v && v % o.step === 0 && v !== o.ymax) T(ay - 1, Y(v) + fs * 0.36, sNum(v), fs, 'end');
        }
        if (o.labels) {
          T(X0 + gw + ext, ax + fs + 1.6, 'x', fs + 0.8, 'end', INK, true);
          T(ay - 1.5, Y0 - ext + fs * 0.8, 'y', fs + 0.8, 'end', INK, true);
          if (ax === Y(0) && ay === X(0)) T(ay - 1, ax + fs + 1, 'O', fs, 'end', INK, true);
        }
      } else if (k === 'polar') {
        var cx = B.x + B.w / 2, cy = B.y + B.h / 2, Rr = Math.max(5, Math.min(B.w, B.h) / 2 - (o.labels ? 7 : 2)), a, i2;
        for (i2 = 1; i2 <= o.rings; i2++) it.push({ t: 'c', x: cx, y: cy, r: Rr * i2 / o.rings, w: i2 === o.rings ? wt.major : wt.minor, c: col });
        for (a = 0; a < 360; a += o.angle) {
          var ra = a * Math.PI / 180, axis = a % 90 === 0;
          it.push({ t: 'l', x1: cx, y1: cy, x2: cx + Rr * Math.cos(ra), y2: cy - Rr * Math.sin(ra), w: axis ? wt.major : wt.minor, c: axis ? INK : col });
          if (o.labels) T(cx + (Rr + 3.6) * Math.cos(ra), cy - (Rr + 3.6) * Math.sin(ra) + 1, (o.rad && RAD[a] !== undefined ? RAD[a] : a + '°'), 2.6, 'middle');
        }
        if (o.nums) for (i2 = 1; i2 <= o.rings; i2++) T(cx + Rr * i2 / o.rings - 0.6, cy + 3, String(i2), 2.4, 'end');
      } else {   // unit circle
        var ux = B.x + B.w / 2, uy = B.y + B.h / 2, Ru = Math.max(8, Math.min(B.w, B.h) / 2 - 12), e = Math.min(9, Math.max(4, Ru * 0.18)), fz = Math.max(2.4, Math.min(3.4, Ru * 0.07));
        if (o.grid) for (var g = -Ru; g <= Ru + 1e-9; g += Ru / 2) { L(ux + g, uy - Ru, ux + g, uy + Ru, wt.minor); L(ux - Ru, uy + g, ux + Ru, uy + g, wt.minor); }
        it.push({ t: 'l', x1: ux - Ru - e, y1: uy, x2: ux + Ru + e, y2: uy, w: AXIS_W, c: INK }, { t: 'l', x1: ux, y1: uy + Ru + e, x2: ux, y2: uy - Ru - e, w: AXIS_W, c: INK });
        arrow(ux + Ru + e, uy, 'r'); arrow(ux, uy - Ru - e, 'u');
        it.push({ t: 'c', x: ux, y: uy, r: Ru, w: AXIS_W, c: INK });
        [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330].forEach(function (d) {
          var r = d * Math.PI / 180, px = ux + Ru * Math.cos(r), py = uy - Ru * Math.sin(r);
          if (d % 90) it.push({ t: 'l', x1: ux, y1: uy, x2: px, y2: py, w: wt.minor, c: col, dash: [1, 1] });
          it.push({ t: 'd', x: px, y: py, r: 0.55, c: INK });
          if (!o.labels) return;
          // points on the axes: turn the label a little off the axis (0°, 180° above it; 90°, 270° to its left), clear of ±1
          var la = d % 90 ? r : r + (d === 0 || d === 90 ? 0.2 : -0.2), lr = Ru + fz * 1.7, lx = ux + lr * Math.cos(la), ly = uy - lr * Math.sin(la) + fz * 0.36;
          T(lx, ly, o.rad ? RAD[d] : d + '°', fz, 'middle');
        });
        if (o.nums) { T(ux + Ru + 1, uy + fz + 1, '1', fz, 'start'); T(ux - Ru - 1, uy + fz + 1, MINUS + '1', fz, 'end'); T(ux + 1, uy - Ru - 1, '1', fz, 'start'); T(ux + 1, uy + Ru + fz + 1, MINUS + '1', fz, 'start'); }
        T(ux + Ru + e, uy + fz + 1.6, 'x', fz + 0.6, 'end', INK, true); T(ux - 1.5, uy - Ru - e + fz * 0.8, 'y', fz + 0.6, 'end', INK, true); T(ux - 1, uy + fz + 1, 'O', fz, 'end', INK, true);
      }
    });
    return { w: W, h: H, items: it, o: o };
  }

  // ---------- SVG ----------
  function f2(v) { return String(Math.round(v * 100) / 100); }
  function xml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function svg(doc) {
    var out = ['<svg xmlns="http://www.w3.org/2000/svg" width="' + f2(doc.w) + 'mm" height="' + f2(doc.h) + 'mm" viewBox="0 0 ' + f2(doc.w) + ' ' + f2(doc.h) + '">',
      '<rect width="100%" height="100%" fill="#fff"/>', '<g fill="none" stroke-linecap="butt">'];
    doc.items.forEach(function (i) {
      if (i.t === 'l') out.push('<line x1="' + f2(i.x1) + '" y1="' + f2(i.y1) + '" x2="' + f2(i.x2) + '" y2="' + f2(i.y2) + '" stroke="' + i.c + '" stroke-width="' + i.w + '"' + (i.dash ? ' stroke-dasharray="' + i.dash.join(' ') + '"' : '') + '/>');
      else if (i.t === 'c') out.push('<circle cx="' + f2(i.x) + '" cy="' + f2(i.y) + '" r="' + f2(i.r) + '" stroke="' + i.c + '" stroke-width="' + i.w + '"/>');
      else if (i.t === 'd') out.push('<circle cx="' + f2(i.x) + '" cy="' + f2(i.y) + '" r="' + f2(i.r) + '" fill="' + i.c + '"/>');
      else if (i.t === 'p') out.push('<path d="M' + i.pts.map(function (p) { return f2(p[0]) + ' ' + f2(p[1]); }).join('L') + 'Z" fill="' + i.c + '"/>');
      else if (i.t === 't') out.push('<text x="' + f2(i.x) + '" y="' + f2(i.y) + '" font-size="' + f2(i.size) + '" text-anchor="' + i.a + '" fill="' + i.c + '" font-family="Be Vietnam Pro, Arial, sans-serif"' + (i.i ? ' font-style="italic"' : '') + '>' + xml(i.s) + '</text>');
    });
    out.push('</g></svg>');
    return out.join('\n');
  }

  // ---------- PDF (written by hand) ----------
  var HW = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015,
    667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333,
    556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];   // Helvetica widths, ASCII 32..126
  /** one text item -> runs [{f: 'H' | 'HI' | 'S', b: byte codes}], or null when the built-in fonts cannot spell it */
  function encode(s, italic) {
    var runs = [], cur = null;
    for (var j = 0; j < s.length; j++) {
      var ch = s[j], code = ch.charCodeAt(0), f = italic ? 'HI' : 'H', b;
      if (ch === 'π') { f = 'S'; b = 0x70; } else if (ch === '√') { f = 'S'; b = 0xD6; }
      else if (ch === MINUS || ch === '–') b = 0x96;   // WinAnsi en dash: as wide as a digit
      else if (code >= 32 && code < 127) b = code;
      else if (code >= 0xA0 && code <= 0xFF) b = code;   // WinAnsi agrees with Latin-1 here (°, é, à…)
      else return null;
      if (!cur || cur.f !== f) { cur = { f: f, b: [] }; runs.push(cur); }
      cur.b.push(b);
    }
    return runs;
  }
  function width(runs, size) {   // in the same unit as size
    var w = 0;
    runs.forEach(function (r) { r.b.forEach(function (b) { w += r.f === 'S' ? 549 : (b >= 32 && b < 127 ? HW[b - 32] : (b === 0x96 ? 556 : b === 0xB0 ? 400 : 556)); }); });
    return w * size / 1000;
  }
  function pstr(b) { return '(' + b.map(function (c) { return c === 40 || c === 41 || c === 92 ? '\\' + String.fromCharCode(c) : (c < 32 || c > 126 ? '\\' + ('00' + c.toString(8)).slice(-3) : String.fromCharCode(c)); }).join('') + ')'; }
  function rgb(hex) { return [1, 3, 5].map(function (i) { return f2(parseInt(hex.substr(i, 2), 16) / 255); }).join(' '); }
  /**
   * doc -> PDF bytes. pic(item) may return { bytes: JPEG Uint8Array, px: [w, h], mm: [w, h] } for text the built-in
   * fonts cannot spell (made in the browser from a canvas); without it such text is spelt with plain letters.
   */
  function pdf(doc, pic, footer) {
    var k = 72 / 25.4, H = doc.h, c = ['1 j'], imgs = [];
    var X = function (v) { return f2(v * k); }, Y = function (v) { return f2((H - v) * k); };
    doc.items.forEach(function (i) {
      if (i.t === 'l') c.push(rgb(i.c) + ' RG ' + f2(i.w * k) + ' w ' + (i.dash ? '[' + i.dash.map(function (d) { return f2(d * k); }).join(' ') + '] 0 d ' : '') + X(i.x1) + ' ' + Y(i.y1) + ' m ' + X(i.x2) + ' ' + Y(i.y2) + ' l S' + (i.dash ? ' [] 0 d' : ''));
      else if (i.t === 'c' || i.t === 'd') {
        var r = i.r, q = 0.5523 * r, x = i.x, y = i.y, pts = [[x + r, y], [x + r, y - q, x + q, y - r, x, y - r], [x - q, y - r, x - r, y - q, x - r, y], [x - r, y + q, x - q, y + r, x, y + r], [x + q, y + r, x + r, y + q, x + r, y]];
        var path = X(pts[0][0]) + ' ' + Y(pts[0][1]) + ' m ' + pts.slice(1).map(function (p) { return X(p[0]) + ' ' + Y(p[1]) + ' ' + X(p[2]) + ' ' + Y(p[3]) + ' ' + X(p[4]) + ' ' + Y(p[5]) + ' c'; }).join(' ');
        c.push(i.t === 'c' ? rgb(i.c) + ' RG ' + f2(i.w * k) + ' w ' + path + ' S' : rgb(i.c) + ' rg ' + path + ' f');
      } else if (i.t === 'p') c.push(rgb(i.c) + ' rg ' + i.pts.map(function (p, n) { return X(p[0]) + ' ' + Y(p[1]) + (n ? ' l' : ' m'); }).join(' ') + ' h f');
      else if (i.t === 't') {
        var runs = encode(i.s, i.i), img = !runs && pic ? pic(i) : null;
        if (img) {
          imgs.push(img);
          var x0 = i.a === 'middle' ? i.x - img.mm[0] / 2 : i.a === 'end' ? i.x - img.mm[0] : i.x, top = i.y - img.base;
          c.push('q ' + f2(img.mm[0] * k) + ' 0 0 ' + f2(img.mm[1] * k) + ' ' + X(x0) + ' ' + Y(top + img.mm[1]) + ' cm /Im' + imgs.length + ' Do Q');
          return;
        }
        if (!runs) runs = encode(i.s.normalize ? i.s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, function (d) { return d === 'đ' ? 'd' : 'D'; }) : i.s, i.i) || [{ f: 'H', b: [63] }];
        var wmm = width(runs, i.size), sx = i.a === 'middle' ? i.x - wmm / 2 : i.a === 'end' ? i.x - wmm : i.x;
        c.push(rgb(i.c) + ' rg BT ' + X(sx) + ' ' + Y(i.y) + ' Td ' + runs.map(function (r) { return '/' + r.f + ' ' + f2(i.size * k) + ' Tf ' + pstr(r.b) + ' Tj'; }).join(' ') + ' ET');
      }
    });
    if (footer) {
      imgs.push(footer);
      c.push('q ' + X(doc.w - 22) + ' 0 0 ' + X(16) + ' ' + X(11) + ' ' + Y(doc.h - 5) + ' cm /Im' + imgs.length + ' Do Q');
    }
    var content = c.join('\n'), objs = [];
    objs.push('<< /Type /Catalog /Pages 2 0 R >>');
    objs.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + f2(doc.w * k) + ' ' + f2(doc.h * k) + '] /Resources << /Font << /H 4 0 R /HI 5 0 R /S 6 0 R >>' +
      (imgs.length ? ' /XObject << ' + imgs.map(function (m, n) { return '/Im' + (n + 1) + ' ' + (8 + n) + ' 0 R'; }).join(' ') + ' >>' : '') + ' >> /Contents 7 0 R >>');
    objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>');
    objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Symbol >>');
    objs.push({ dict: '<< /Length ' + content.length + ' >>', data: content });
    imgs.forEach(function (m) { objs.push({ dict: '<< /Type /XObject /Subtype /Image /Width ' + m.px[0] + ' /Height ' + m.px[1] + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + m.bytes.length + ' >>', data: m.bytes }); });
    var parts = [], len = 0, offs = [];
    function add(x) { if (typeof x === 'string') { var b = new Uint8Array(x.length); for (var n = 0; n < x.length; n++) b[n] = x.charCodeAt(n) & 255; x = b; } parts.push(x); len += x.length; }
    add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    objs.forEach(function (ob, n) {
      offs.push(len);
      if (typeof ob === 'string') add((n + 1) + ' 0 obj\n' + ob + '\nendobj\n');
      else { add((n + 1) + ' 0 obj\n' + ob.dict + '\nstream\n'); add(ob.data); add('\nendstream\nendobj\n'); }
    });
    var xref = len;
    add('xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + offs.map(function (o) { return ('000000000' + o).slice(-10) + ' 00000 n \n'; }).join('') +
      'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    var out = new Uint8Array(len), at = 0;
    parts.forEach(function (p) { out.set(p, at); at += p.length; });
    return out;
  }
  return { PAPER: PAPER, KINDS: KINDS, CELL: CELL, clean: clean, layout: layout, svg: svg, pdf: pdf, clip: clip, boxes: boxes, encode: encode };
});

function paperUI(root, GP) {
  'use strict';
  var L = root.LMT, d = root.document;
  L.tool('graph-paper-generator', function (app, ctx) {
    var vi = ctx.vi, esc = L.esc, store = ctx.store;
    var S = vi ? {
      kind: 'Loại giấy', kinds: ['Ô vuông', 'Ô li (vở 4 ô li)', 'Giấy chấm', 'Lưới tam giác', 'Hệ trục Oxy', 'Lưới toạ độ cực', 'Đường tròn lượng giác'],
      paper: 'Khổ giấy', papers: ['A4', 'A5', 'Letter'], up: 'Dọc', side: 'Ngang', cell: 'Cỡ ô (mm)', cellOli: 'Cỡ ô lớn (mm)', cellIso: 'Cạnh tam giác (mm)', unit: 'Độ dài đơn vị tối đa (mm)',
      major: 'Kẻ đậm mỗi … ô (0 = không)', per: 'Số hình trên một trang', xr: 'Trục hoành từ', yr: 'Trục tung từ', to: 'đến', step: 'Ghi số cách nhau', rings: 'Số vòng tròn', angle: 'Góc chia', unitDeg: 'Ghi góc bằng', deg: 'độ', rad: 'radian',
      nums: 'Hiện số', labels: 'Hiện tên trục, nhãn góc', grid: 'Hiện lưới', color: 'Màu nét kẻ', weight: 'Độ đậm', w: ['Mảnh', 'Vừa', 'Đậm'], margin: 'Lề (mm)',
      title: 'Tiêu đề (tuỳ chọn)', titlePh: 'ví dụ: Bài tập vẽ đồ thị', header: 'Thêm dòng Họ và tên, Lớp, Ngày', print: '🖨 In', svg: 'Tải SVG', png: 'Tải PNG', pdf: 'Tải PDF',
      settings: 'Tuỳ chỉnh', preview: 'Xem trước', made: function (n) { return 'Đã tạo ' + n + '.'; }, size: function (w, h) { return 'Trang ' + w + ' × ' + h + ' mm'; },
      fail: 'Trình duyệt này chưa tạo được ảnh. Bạn thử tải SVG hoặc PDF nhé.', presets: 'Màu gợi ý', file: 'giay-ke'
    } : {
      kind: 'Paper', kinds: ['Square grid', 'Exercise-book lines (ô li)', 'Dot grid', 'Triangle grid', 'Oxy coordinate grid', 'Polar grid', 'Unit circle'],
      paper: 'Paper size', papers: ['A4', 'A5', 'Letter'], up: 'Portrait', side: 'Landscape', cell: 'Square size (mm)', cellOli: 'Big square size (mm)', cellIso: 'Triangle side (mm)', unit: 'Largest unit length (mm)',
      major: 'Bold line every … squares (0 = none)', per: 'Pictures on a page', xr: 'x-axis from', yr: 'y-axis from', to: 'to', step: 'Number every', rings: 'Circles', angle: 'Angle step', unitDeg: 'Angles in', deg: 'degrees', rad: 'radians',
      nums: 'Show numbers', labels: 'Show axis names and angle labels', grid: 'Show grid', color: 'Line colour', weight: 'Line weight', w: ['Light', 'Medium', 'Bold'], margin: 'Margin (mm)',
      title: 'Title (optional)', titlePh: 'e.g. Graphing practice', header: 'Add a Name, Class and Date line', print: '🖨 Print', svg: 'Download SVG', png: 'Download PNG', pdf: 'Download PDF',
      settings: 'Settings', preview: 'Preview', made: function (n) { return n + ' is ready.'; }, size: function (w, h) { return 'Page ' + w + ' × ' + h + ' mm'; },
      fail: 'This browser could not make the picture. Try the SVG or PDF instead.', presets: 'Suggested colours', file: 'graph-paper'
    };
    var COLORS = [['#9CA3AF', vi ? 'Xám' : 'Grey'], ['#7FB2E5', vi ? 'Xanh dương' : 'Blue'], ['#7CC49A', vi ? 'Xanh lá' : 'Green'], ['#E8A0A0', vi ? 'Đỏ nhạt' : 'Light red'], ['#111827', vi ? 'Đen' : 'Black']];
    L.useLinked(app, store, 'opts', function (x) { return x && typeof x === 'object' && GP.KINDS.indexOf(x.kind) >= 0; });   // a "#s=…" link (22/12/2026)
    var o = GP.clean(Object.assign({ lang: vi ? 'vi' : 'en' }, store.get('opts', {}) || {}));
    var cells = Object.assign({}, GP.CELL, store.get('cells', {}) || {});
    if (o.cell > 0 && store.get('opts', {}).cell) { cells[o.kind] = o.cell; store.set('cells', cells); }   // a link carries the size of its kind
    o.cell = cells[o.kind]; o.lang = vi ? 'vi' : 'en';
    function opt(v, t, sel) { return '<option value="' + v + '"' + (sel ? ' selected' : '') + '>' + esc(t) + '</option>'; }
    function chk(id, t, on) { return '<label class="tl-check"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '> ' + esc(t) + '</label>'; }
    app.innerHTML =
      '<div class="gp-wrap">' +
      '<div class="tl-panel gp-set"><h2>' + esc(S.settings) + '</h2>' +
      '<div class="gp-grid">' +
      '<label class="gp-f gp-wide">' + esc(S.kind) + '<select id="gp-kind">' + GP.KINDS.map(function (k, i) { return opt(k, S.kinds[i], k === o.kind); }).join('') + '</select></label>' +
      '<label class="gp-f">' + esc(S.paper) + '<select id="gp-paper">' + ['a4', 'a5', 'letter'].map(function (p, i) { return opt(p, S.papers[i], p === o.paper); }).join('') + '</select></label>' +
      '<div class="gp-f"><span>&nbsp;</span><div class="tl-seg" role="group" aria-label="' + esc(S.paper) + '"><button type="button" id="gp-up" aria-pressed="' + !o.land + '">' + esc(S.up) + '</button><button type="button" id="gp-side" aria-pressed="' + o.land + '">' + esc(S.side) + '</button></div></div>' +
      '<label class="gp-f"><span id="gp-cell-l">' + esc(S.cell) + '</span><input type="number" id="gp-cell" min="2" max="40" step="0.5"></label>' +
      '<label class="gp-f" data-for="square dot">' + esc(S.major) + '<input type="number" id="gp-major" min="0" max="20" value="' + o.major + '"></label>' +
      '<label class="gp-f" data-for="axes polar unit">' + esc(S.per) + '<select id="gp-per">' + [1, 2, 4, 6].map(function (n) { return opt(n, String(n), n === o.per); }).join('') + '</select></label>' +
      '<div class="gp-f gp-wide" data-for="axes"><span>' + esc(S.xr) + '</span><span class="gp-pair"><input type="number" id="gp-xmin" value="' + o.xmin + '"> ' + esc(S.to) + ' <input type="number" id="gp-xmax" value="' + o.xmax + '"></span></div>' +
      '<div class="gp-f gp-wide" data-for="axes"><span>' + esc(S.yr) + '</span><span class="gp-pair"><input type="number" id="gp-ymin" value="' + o.ymin + '"> ' + esc(S.to) + ' <input type="number" id="gp-ymax" value="' + o.ymax + '"></span></div>' +
      '<label class="gp-f" data-for="axes">' + esc(S.step) + '<input type="number" id="gp-step" min="1" max="20" value="' + o.step + '"></label>' +
      '<label class="gp-f" data-for="polar">' + esc(S.rings) + '<input type="number" id="gp-rings" min="1" max="20" value="' + o.rings + '"></label>' +
      '<label class="gp-f" data-for="polar">' + esc(S.angle) + '<select id="gp-angle">' + [10, 15, 30, 45].map(function (a) { return opt(a, a + '°', a === o.angle); }).join('') + '</select></label>' +
      '<label class="gp-f" data-for="polar unit">' + esc(S.unitDeg) + '<select id="gp-rad">' + opt('0', S.deg, !o.rad) + opt('1', S.rad, o.rad) + '</select></label>' +
      '<label class="gp-f">' + esc(S.color) + '<span class="gp-pair"><input type="color" id="gp-color" value="' + o.color + '"><span class="gp-sw" role="group" aria-label="' + esc(S.presets) + '">' +
      COLORS.map(function (c) { return '<button type="button" data-c="' + c[0] + '" style="background:' + c[0] + '" title="' + esc(c[1]) + '" aria-label="' + esc(c[1]) + '"></button>'; }).join('') + '</span></span></label>' +
      '<div class="gp-f"><span>' + esc(S.weight) + '</span><div class="tl-seg" role="group" aria-label="' + esc(S.weight) + '" id="gp-wt">' + S.w.map(function (t, i) { return '<button type="button" data-w="' + i + '" aria-pressed="' + (i === o.weight) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>' +
      '<label class="gp-f">' + esc(S.margin) + '<input type="number" id="gp-margin" min="0" max="40" value="' + o.margin + '"></label>' +
      '<div class="gp-f gp-wide gp-checks" data-for="axes polar unit">' + chk('gp-nums', S.nums, o.nums) + chk('gp-labels', S.labels, o.labels) + '<span data-for="axes unit">' + chk('gp-grid', S.grid, o.grid) + '</span></div>' +
      '<label class="gp-f gp-wide">' + esc(S.title) + '<input type="text" id="gp-title" maxlength="80" placeholder="' + esc(S.titlePh) + '"></label>' +
      '<div class="gp-f gp-wide">' + chk('gp-header', S.header, o.header) + '</div>' +
      '</div>' +
      '<div class="gp-acts"><button type="button" class="btn btn-sm" id="gp-print">' + esc(S.print) + '</button><button type="button" class="btn btn-outline btn-sm" id="gp-pdf">' + esc(S.pdf) + '</button>' +
      '<button type="button" class="btn btn-outline btn-sm" id="gp-svg">' + esc(S.svg) + '</button><button type="button" class="btn btn-outline btn-sm" id="gp-png">' + esc(S.png) + '</button></div>' +
      '<p class="tl-msg" id="gp-msg" role="status"></p><div id="gp-saved"></div></div>' +
      '<div class="gp-view"><div class="gp-paper" id="gp-out" role="img" aria-label="' + esc(S.preview) + '"></div><p class="tl-help" id="gp-size"></p></div>' +
      '</div>';
    var $ = function (id) { return d.getElementById(id); }, doc = null;
    var documentTools = root.lmDocument;
    app.querySelector('.gp-acts').append(documentTools.footerToggle());
    $('gp-title').value = o.title;
    function read() {
      var cv = Number($('gp-cell').value); if (isFinite(cv) && cv > 0) cells[o.kind] = cv;   // the box still shows the size of the kind shown so far
      o.kind = $('gp-kind').value; o.paper = $('gp-paper').value;
      ['major', 'per', 'xmin', 'xmax', 'ymin', 'ymax', 'step', 'rings', 'angle', 'margin'].forEach(function (k) { o[k] = $('gp-' + k).value; });
      o.rad = $('gp-rad').value === '1'; o.color = $('gp-color').value; o.title = $('gp-title').value; o.header = $('gp-header').checked;
      o.nums = $('gp-nums').checked; o.labels = $('gp-labels').checked; o.grid = $('gp-grid').checked; o.cell = cells[o.kind];
    }
    function draw(fromInputs) {
      if (fromInputs) read();
      o = GP.clean(o); o.lang = vi ? 'vi' : 'en';
      $('gp-cell').value = cells[o.kind] = o.cell;
      $('gp-cell-l').textContent = o.kind === 'oli' ? S.cellOli : o.kind === 'iso' ? S.cellIso : o.kind === 'axes' ? S.unit : S.cell;
      app.querySelectorAll('[data-for]').forEach(function (el) { el.hidden = el.getAttribute('data-for').split(' ').indexOf(o.kind) < 0; });
      $('gp-cell').closest('label').hidden = o.kind === 'polar' || o.kind === 'unit';
      doc = GP.layout(o);
      $('gp-out').innerHTML = GP.svg(doc).replace(/ width="[^"]*mm" height="[^"]*mm"/, '');
      $('gp-out').style.aspectRatio = doc.w + ' / ' + doc.h; $('gp-out').style.maxWidth = 'min(100%, calc(76vh * ' + (doc.w / doc.h).toFixed(4) + '))';
      $('gp-size').textContent = S.size(Math.round(doc.w * 10) / 10, Math.round(doc.h * 10) / 10);
      var keep = {}; Object.keys(o).forEach(function (k) { if (k !== 'cell' && k !== 'lang') keep[k] = o[k]; });
      store.set('opts', keep); store.set('cells', cells);
      L.note('graph-paper-generator', label(keep));
    }
    function label(x) { return S.kinds[GP.KINDS.indexOf(x.kind)] + ' · ' + String(x.paper || '').toUpperCase() + (x.title ? ' · ' + x.title : ''); }
    function keepNow() { var keep = {}; Object.keys(o).forEach(function (k) { if (k !== 'cell' && k !== 'lang') keep[k] = o[k]; }); keep.cell = cells[o.kind]; return keep; }
    /* "My papers": the kinds of paper this teacher uses, kept with a name; and a link to the same paper (22/12/2026) */
    L.savedList($('gp-saved'), { store: store, key: 'saved', get: keepNow, name: label,
      open: function (v) { var x = Object.assign({}, v); if (x.cell) { cells[x.kind] = x.cell; store.set('cells', cells); } delete x.cell; store.set('opts', x); root.location.reload(); } });
    app.querySelector('.gp-acts').append(L.linkButton(keepNow, $('gp-msg')));
    app.addEventListener('input', function (e) { if (e.target.closest('.gp-set')) draw(true); });
    app.addEventListener('change', function (e) { if (e.target.closest('.gp-set')) draw(true); });
    $('gp-up').onclick = $('gp-side').onclick = function () { o.land = this.id === 'gp-side'; $('gp-up').setAttribute('aria-pressed', !o.land); $('gp-side').setAttribute('aria-pressed', o.land); draw(true); };
    $('gp-wt').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; o.weight = Number(b.getAttribute('data-w')); this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(true); };
    app.querySelector('.gp-sw').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; $('gp-color').value = b.getAttribute('data-c'); draw(true); };
    function name(ext) { return S.file + '-' + o.kind + '-' + o.paper + (o.land ? '-ngang' : '') + '.' + ext; }
    function say(t) { $('gp-msg').textContent = t; L.say(t); }
    function blob(b, n) { var u = URL.createObjectURL(b), a = d.createElement('a'); a.href = u; a.download = n; d.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 1500); say(S.made(n)); }
    $('gp-svg').onclick = function () { blob(new Blob([GP.svg(doc)], { type: 'image/svg+xml' }), name('svg')); };
    function jpegBytes(canvas) {
      var bin = atob(canvas.toDataURL('image/jpeg', .96).split(',')[1]);
      return Uint8Array.from(bin, function (character) { return character.charCodeAt(0); });
    }
    $('gp-pdf').onclick = async function () {
      var info = documentTools.settings().footer && documentTools.footerInfo({ teacher: true });
      var paper = GP.layout(o, { footer: true });
      var footer;
      if (info) {
        try {
          var canvas = await documentTools.footerPicture(info, paper.w - 22, 1, 1);
          footer = { bytes: jpegBytes(canvas), px: [canvas.width, canvas.height] };
        } catch (error) { console.error(error); say(documentTools.text.pdfError); return; }
      }
      var PX = 300 / 25.4;   // pictures for text the PDF fonts cannot spell, at 300 dpi
      blob(new Blob([GP.pdf(paper, function (i) {
        var cv = d.createElement('canvas'), g = cv.getContext('2d'), fz = i.size * PX, font = (i.i ? 'italic ' : '') + Math.round(fz) + 'px "Be Vietnam Pro", Arial, sans-serif';
        g.font = font;
        var w = Math.ceil(g.measureText(i.s).width + fz * 0.2), h = Math.ceil(fz * 1.4);
        cv.width = w; cv.height = h; g.font = font; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = i.c; g.textBaseline = 'alphabetic'; g.fillText(i.s, fz * 0.1, fz * 1.05);
        return { bytes: jpegBytes(cv), px: [w, h], mm: [w / PX, h / PX], base: fz * 1.05 / PX };
      }, footer)], { type: 'application/pdf' }), name('pdf'));
    };
    $('gp-png').onclick = function () {
      var PX = 200 / 25.4, img = new Image(), u = URL.createObjectURL(new Blob([GP.svg(doc)], { type: 'image/svg+xml' }));
      img.onload = function () {
        var cv = d.createElement('canvas'); cv.width = Math.round(doc.w * PX); cv.height = Math.round(doc.h * PX);
        var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u);
        cv.toBlob(function (b) { if (b) blob(b, name('png')); else say(S.fail); }, 'image/png');
      };
      img.onerror = function () { URL.revokeObjectURL(u); say(S.fail); };
      img.src = u;
    };
    $('gp-print').onclick = async function () {   // print only the paper, at its real size, from a hidden frame
      var info = documentTools.settings().footer && documentTools.footerInfo({ teacher: true });
      var paper = GP.layout(o, { footer: true });
      var f = d.createElement('iframe');
      f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
      d.body.appendChild(f);
      var w = f.contentWindow, fd = w.document;
      fd.open();
      fd.write('<!doctype html><html><head><meta charset="utf-8"><title>' + esc(o.title || S.kinds[GP.KINDS.indexOf(o.kind)]) + '</title><style>@page{size:' + paper.w + 'mm ' + paper.h + 'mm;margin:0}html,body{margin:0;padding:0}body{position:relative}svg{display:block;width:' + paper.w + 'mm;height:' + paper.h + 'mm}body>.lm-doc-frame-footer{left:11mm;right:11mm;bottom:5mm}</style></head><body>' + GP.svg(paper) + '</body></html>');
      fd.close();
      await documentTools.frameFooters(fd, [fd.body], info, paper.w - 22);
      setTimeout(function () { try { w.focus(); w.print(); } catch (e) { root.print(); } setTimeout(function () { f.remove(); }, 60000); }, 250);
    };
    draw(false);
  });
}
