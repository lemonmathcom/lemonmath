/* Lemonmath · LemonMath Tools · Whiteboard (Bảng viết).
 *
 * A board for the lesson: pen with pressure (perfect-freehand), highlighter, an eraser that removes whole strokes,
 * lines, arrows, rectangles, circles, triangles (solid or dashed, empty or filled), text, formulas (MathJax), a
 * coordinate grid with graphs of functions (assets/tools/expr.js, no eval), pictures, several pages, white / green /
 * black board with squares, dots, Vietnamese "ô li" or ruled lines, zoom and pan (wheel, two fingers, space + drag),
 * undo and redo, full screen. Objects, selection and the file format come from Fabric.js 7 (MIT); both libraries are
 * served from this site (assets/vendor), never from a CDN. The board is kept on this device only (localStorage) and can
 * be saved to / opened from a .json file, or exported as PNG, PDF or printed. Nothing is sent anywhere.
 *
 * The maths of the board (shapes, eraser hit test, grids, the coordinate grid, file checks) is the plain part below,
 * unit-tested in tools/test/whiteboard.test.js.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (root.LMT) wbUI(root, api);
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  var THEMES = {
    white: { bg: '#FFFFFF', dark: false, minor: 'rgba(30,40,60,.10)', major: 'rgba(30,40,60,.20)', dot: 'rgba(30,40,60,.32)' },
    chalk: { bg: '#1F3A2E', dark: true, minor: 'rgba(255,255,255,.10)', major: 'rgba(255,255,255,.20)', dot: 'rgba(255,255,255,.30)' },
    black: { bg: '#202227', dark: true, minor: 'rgba(255,255,255,.09)', major: 'rgba(255,255,255,.18)', dot: 'rgba(255,255,255,.28)' }
  };
  var GRIDS = ['none', 'square', 'dots', 'oli', 'lines'];
  // ink, red, blue, green, orange, purple, yellow: a light-board and a dark-board version of each, so a change of
  // board keeps every colour readable (black ink turns white on the green board)
  var PAL = {
    L: ['#1E1E24', '#E03131', '#1971C2', '#2F9E44', '#E8590C', '#9C36B5', '#F59F00'],
    D: ['#F8F9FA', '#FF8787', '#74C0FC', '#8CE99A', '#FFA94D', '#E599F7', '#FFE066']
  };
  var GRID_COL = { L: 'rgba(30,40,60,.16)', D: 'rgba(255,255,255,.22)' };
  var CELL = 40;   // one square of the board, in board units (= screen px at 100 %)
  var SHAPES = ['line', 'arrow', 'rect', 'ellipse', 'tri', 'rtri'];

  var r2 = function (v) { return Math.round(v * 100) / 100; };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  function hexRgba(hex, a) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) return hex;
    var n = parseInt(m[1], 16);
    return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  /* ---------- shapes: path data in board units from the two corners of a drag ---------- */
  function snap45(a, b) {
    var dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy), ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
    return { x: a.x + len * Math.cos(ang), y: a.y + len * Math.sin(ang) };
  }
  /** the box of a drag: shift = same width and height, center = drag out from the first point */
  function dragBox(a, b, o, ratio) {
    var dx = b.x - a.x, dy = b.y - a.y, sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
    if (o.shift) {
      if (ratio) { var w0 = Math.max(Math.abs(dx), Math.abs(dy) / ratio); dx = sx * w0; dy = sy * w0 * ratio; }
      else { var s = Math.max(Math.abs(dx), Math.abs(dy)); dx = sx * s; dy = sy * s; }
    }
    if (o.center) return { x: a.x - Math.abs(dx), y: a.y - Math.abs(dy), w: 2 * Math.abs(dx), h: 2 * Math.abs(dy), up: dy < 0 };
    return { x: Math.min(a.x, a.x + dx), y: Math.min(a.y, a.y + dy), w: Math.abs(dx), h: Math.abs(dy), up: dy < 0 };
  }
  /**
   * shapePath(kind, a, b, o) -> { d, closed, size }: kind line | arrow | rect | ellipse | tri (isosceles, apex
   * towards where the drag started) | rtri (right angle at the bottom left); o.shift: 45° lines, squares, circles,
   * equilateral triangles; o.center: from the centre; o.head: arrow head length.
   */
  function shapePath(kind, a, b, o) {
    o = o || {};
    var P = function (x, y) { return r2(x) + ' ' + r2(y); };
    if (kind === 'line' || kind === 'arrow') {
      var e = o.shift ? snap45(a, b) : b, len = Math.sqrt((e.x - a.x) * (e.x - a.x) + (e.y - a.y) * (e.y - a.y));
      var d = 'M ' + P(a.x, a.y) + ' L ' + P(e.x, e.y);
      if (kind === 'arrow' && len > 0) {
        var t = Math.atan2(e.y - a.y, e.x - a.x), h = Math.min(o.head || 16, len * 0.6), f = Math.PI / 7.5;
        d += ' M ' + P(e.x - h * Math.cos(t - f), e.y - h * Math.sin(t - f)) + ' L ' + P(e.x, e.y) + ' L ' + P(e.x - h * Math.cos(t + f), e.y - h * Math.sin(t + f));
      }
      return { d: d, closed: false, size: len };
    }
    var q = dragBox(a, b, o, kind === 'tri' ? Math.sqrt(3) / 2 : 0), x = q.x, y = q.y, w = q.w, hh = q.h, size = Math.max(w, hh);
    if (kind === 'rect') return { d: 'M ' + P(x, y) + ' L ' + P(x + w, y) + ' L ' + P(x + w, y + hh) + ' L ' + P(x, y + hh) + ' Z', closed: true, size: size };
    if (kind === 'ellipse') {
      var k = 0.5522847498, cx = x + w / 2, cy = y + hh / 2, rx = w / 2, ry = hh / 2;
      return {
        d: 'M ' + P(cx + rx, cy) +
          ' C ' + P(cx + rx, cy + k * ry) + ' ' + P(cx + k * rx, cy + ry) + ' ' + P(cx, cy + ry) +
          ' C ' + P(cx - k * rx, cy + ry) + ' ' + P(cx - rx, cy + k * ry) + ' ' + P(cx - rx, cy) +
          ' C ' + P(cx - rx, cy - k * ry) + ' ' + P(cx - k * rx, cy - ry) + ' ' + P(cx, cy - ry) +
          ' C ' + P(cx + k * rx, cy - ry) + ' ' + P(cx + rx, cy - k * ry) + ' ' + P(cx + rx, cy) + ' Z',
        closed: true, size: size
      };
    }
    if (kind === 'tri') {   // the apex on the side where the drag started: drag downwards = apex at the top
      var apexTop = !q.up || o.center;
      return { d: apexTop ? 'M ' + P(x + w / 2, y) + ' L ' + P(x + w, y + hh) + ' L ' + P(x, y + hh) + ' Z' : 'M ' + P(x + w / 2, y + hh) + ' L ' + P(x + w, y) + ' L ' + P(x, y) + ' Z', closed: true, size: size };
    }
    if (kind === 'rtri') return { d: 'M ' + P(x, y) + ' L ' + P(x, y + hh) + ' L ' + P(x + w, y + hh) + ' Z', closed: true, size: size };
    return { d: '', closed: false, size: 0 };
  }

  /** the outline from perfect-freehand ([[x, y], …], a closed ring) as smooth SVG path data (quadratic curves) */
  function strokeD(pts) {
    var n = pts ? pts.length : 0;
    if (n < 2) return '';
    var f = function (v) { return String(r2(v)); }, mid = function (i, j) { return [(pts[i][0] + pts[j][0]) / 2, (pts[i][1] + pts[j][1]) / 2]; };
    if (n < 4) return 'M ' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L ') + ' Z';
    var m0 = mid(0, 1), s = 'M ' + f(m0[0]) + ' ' + f(m0[1]);
    for (var i = 1; i < n; i++) {
      var m = mid(i, (i + 1) % n);
      s += ' Q ' + f(pts[i][0]) + ' ' + f(pts[i][1]) + ' ' + f(m[0]) + ' ' + f(m[1]);
    }
    return s + ' Q ' + f(pts[0][0]) + ' ' + f(pts[0][1]) + ' ' + f(m0[0]) + ' ' + f(m0[1]) + ' Z';
  }

  /* ---------- the eraser: is a point within r of a drawing? ---------- */
  /** Fabric path commands (absolute M L H V Q C Z) -> polylines [[x, y], …] (curves cut into short segments) */
  function flatten(path) {
    var out = [], cur = null, sx = 0, sy = 0, x = 0, y = 0, k, t, u;
    (path || []).forEach(function (c) {
      var op = c && c[0];
      if (op === 'M') { cur = [[c[1], c[2]]]; out.push(cur); x = sx = c[1]; y = sy = c[2]; return; }
      if (!cur) return;
      if (op === 'L') { x = c[1]; y = c[2]; cur.push([x, y]); }
      else if (op === 'H') { x = c[1]; cur.push([x, y]); }
      else if (op === 'V') { y = c[1]; cur.push([x, y]); }
      else if (op === 'Q') {
        for (k = 1; k <= 6; k++) { t = k / 6; u = 1 - t; cur.push([u * u * x + 2 * u * t * c[1] + t * t * c[3], u * u * y + 2 * u * t * c[2] + t * t * c[4]]); }
        x = c[3]; y = c[4];
      } else if (op === 'C') {
        for (k = 1; k <= 10; k++) {
          t = k / 10; u = 1 - t;
          cur.push([u * u * u * x + 3 * u * u * t * c[1] + 3 * u * t * t * c[3] + t * t * t * c[5], u * u * u * y + 3 * u * u * t * c[2] + 3 * u * t * t * c[4] + t * t * t * c[6]]);
        }
        x = c[5]; y = c[6];
      } else if (op === 'Z' || op === 'z') { cur.push([sx, sy]); cur.closed = true; x = sx; y = sy; }
    });
    return out;
  }
  function segDist(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy, t = l2 ? clamp(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1) : 0, ex = ax + t * dx - px, ey = ay + t * dy - py;
    return Math.sqrt(ex * ex + ey * ey);
  }
  /** winding number of a closed ring around the point (0 = outside) */
  function winding(poly, px, py) {
    var w = 0;
    for (var i = 0, n = poly.length; i < n; i++) {
      var a = poly[i], b = poly[(i + 1) % n], cross = (b[0] - a[0]) * (py - a[1]) - (px - a[0]) * (b[1] - a[1]);
      if (a[1] <= py) { if (b[1] > py && cross > 0) w++; }
      else if (b[1] <= py && cross < 0) w--;
    }
    return w;
  }
  /** hit(polylines, x, y, r, filled): the point is within r of a line, or (filled) inside the shape */
  function hit(polys, px, py, r, filled) {
    var i, j, p;
    for (i = 0; i < polys.length; i++) {
      p = polys[i];
      if (p.length === 1 && segDist(px, py, p[0][0], p[0][1], p[0][0], p[0][1]) <= r) return true;
      for (j = 1; j < p.length; j++) if (segDist(px, py, p[j - 1][0], p[j - 1][1], p[j][0], p[j][1]) <= r) return true;
    }
    if (filled) { var w = 0; for (i = 0; i < polys.length; i++) w += winding(polys[i], px, py); if (w !== 0) return true; }
    return false;
  }

  /* ---------- the board's background: squares, dots, ô li, ruled lines (board units) ---------- */
  /**
   * grid(kind, view {x, y, w, h}, zoom) -> { minor: [[x1, y1, x2, y2]…], major: […], dots: [[x, y]…] } for the part of
   * the board in view. Lines that would be closer than a few screen pixels are left out, so zooming far out never
   * turns the board grey.
   */
  function grid(kind, v, z) {
    var res = { minor: [], major: [], dots: [] };
    if (GRIDS.indexOf(kind) < 1 || !(z > 0) || !(v.w > 0) || !(v.h > 0)) return res;
    var x0 = v.x, y0 = v.y, x1 = v.x + v.w, y1 = v.y + v.h, i, c = CELL;
    var range = function (step, lo, hi) { var a = Math.ceil(lo / step), b = Math.floor(hi / step), out = []; if (b - a > 4000) return out; for (var k = a; k <= b; k++) out.push(k); return out; };
    var mod = function (k, m) { return ((k % m) + m) % m; };
    if (kind === 'square') {
      while (c * z < 9) c *= 5;   // far out: the big squares become the small ones, so the board never turns grey
      range(c, x0, x1).forEach(function (k) { (mod(k, 5) ? res.minor : res.major).push([k * c, y0, k * c, y1]); });
      range(c, y0, y1).forEach(function (k) { (mod(k, 5) ? res.minor : res.major).push([x0, k * c, x1, k * c]); });
    } else if (kind === 'dots') {
      var s = c;
      while (s * z < 12) s *= 2;
      while ((v.w / s) * (v.h / s) > 20000) s *= 2;
      var xs = range(s, x0, x1), ys = range(s, y0, y1);
      for (i = 0; i < ys.length; i++) for (var j = 0; j < xs.length; j++) res.dots.push([xs[j] * s, ys[i] * s]);
    } else if (kind === 'oli') {   // Vietnamese exercise book: squares, each row split into 4 "li" by 3 lighter lines
      var li = c / 4, bigOk = c * z >= 6;
      if (li * z >= 3) range(li, y0, y1).forEach(function (k) { if (mod(k, 4)) res.minor.push([x0, k * li, x1, k * li]); });
      if (bigOk) {
        range(c, y0, y1).forEach(function (k) { res.major.push([x0, k * c, x1, k * c]); });
        range(c, x0, x1).forEach(function (k) { res.major.push([k * c, y0, k * c, y1]); });
      }
    } else if (kind === 'lines') {
      var g = c;
      while (g * z < 8) g *= 2;
      range(g, y0, y1).forEach(function (k) { res.major.push([x0, k * g, x1, k * g]); });
    }
    return res;
  }

  /** the view transform [z, 0, 0, z, tx, ty] that shows the box bb (board units) in a vw × vh screen */
  function fit(bb, vw, vh, pad, zmin, zmax) {
    var z = Math.min((vw - 2 * pad) / Math.max(bb.width, 1), (vh - 2 * pad) / Math.max(bb.height, 1));
    z = clamp(isFinite(z) && z > 0 ? z : 1, zmin, zmax);
    return [z, 0, 0, z, r2(vw / 2 - (bb.left + bb.width / 2) * z), r2(vh / 2 - (bb.top + bb.height / 2) * z)];
  }

  /* ---------- coordinate grid with graphs ---------- */
  function num(v, def) {
    if (typeof v === 'string') v = parseFloat(v.replace(/\s/g, '').replace('−', '-').replace(',', '.'));
    return typeof v === 'number' && isFinite(v) ? v : def;
  }
  /** checked options of a coordinate grid, or null: whole-number ranges, at most 40 units each way */
  function axesOpts(o) {
    o = o || {};
    var r = {
      xmin: Math.round(num(o.xmin, -5)), xmax: Math.round(num(o.xmax, 5)), ymin: Math.round(num(o.ymin, -4)), ymax: Math.round(num(o.ymax, 4)),
      unit: [24, 36, 48].indexOf(+o.unit) >= 0 ? +o.unit : 36, grid: o.grid !== false,
      fns: (Array.isArray(o.fns) ? o.fns : []).map(function (s) { return String(s == null ? '' : s).trim().slice(0, 120); }).filter(Boolean).slice(0, 3)
    };
    if (!(r.xmin < r.xmax && r.ymin < r.ymax && r.xmax - r.xmin <= 40 && r.ymax - r.ymin <= 40)) return null;
    return r;
  }
  /** how often the numbers are written on the axes */
  function tickStep(unit) { return unit >= 28 ? 1 : unit >= 14 ? 2 : 5; }
  /** clip the segment p-q to the box; null when it is outside */
  function clipSeg(p, q, b) {
    var t0 = 0, t1 = 1, dx = q[0] - p[0], dy = q[1] - p[1], P = [-dx, dx, -dy, dy], Q = [p[0] - b.x0, b.x1 - p[0], p[1] - b.y0, b.y1 - p[1]];
    for (var i = 0; i < 4; i++) {
      if (P[i] === 0) { if (Q[i] < 0) return null; continue; }
      var t = Q[i] / P[i];
      if (P[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; } else { if (t < t0) return null; if (t < t1) t1 = t; }
    }
    return [[p[0] + t0 * dx, p[1] + t0 * dy], [p[0] + t1 * dx, p[1] + t1 * dy], t0 > 0, t1 < 1];
  }
  /**
   * axesModel(opts, samples, fmt) -> everything needed to draw a coordinate grid, in its own units (top left = 0, 0):
   * { w, h, fs, grid, axes, ticks: segments; heads: triangles; labels: [{ x, y, t, ax, ay, it }]; curves: [polylines] }.
   * samples: one LMX.sample result ({ xs, ys }) per function; fmt(number) writes a number for the labels.
   */
  function axesModel(r, samples, fmt) {
    fmt = fmt || function (v) { return String(v); };
    var u = r.unit, pad = Math.round(u * 0.9), X = function (x) { return r2(pad + (x - r.xmin) * u); }, Y = function (y) { return r2(pad + (r.ymax - y) * u); };
    var w = (r.xmax - r.xmin) * u + 2 * pad, h = (r.ymax - r.ymin) * u + 2 * pad, fs = Math.round(clamp(u * 0.4, 11, 17));
    var ax0 = r.xmin <= 0 && r.xmax >= 0 ? 0 : r.xmin, ay0 = r.ymin <= 0 && r.ymax >= 0 ? 0 : r.ymin;   // where the axes cross
    var m = { w: w, h: h, fs: fs, grid: [], axes: [], ticks: [], heads: [], labels: [], curves: [] }, k, ext = Math.round(pad * 0.75), hs = Math.max(6, Math.round(u * 0.22));
    if (r.grid) {
      for (k = r.xmin; k <= r.xmax; k++) m.grid.push([X(k), Y(r.ymax), X(k), Y(r.ymin)]);
      for (k = r.ymin; k <= r.ymax; k++) m.grid.push([X(r.xmin), Y(k), X(r.xmax), Y(k)]);
    }
    var xe = X(r.xmax) + ext, ye = Y(r.ymax) - ext;
    m.axes.push([X(r.xmin) - (r.xmin === ax0 ? 0 : Math.round(pad * 0.4)), Y(ay0), xe, Y(ay0)]);
    m.axes.push([X(ax0), Y(r.ymin) + (r.ymin === ay0 ? 0 : Math.round(pad * 0.4)), X(ax0), ye]);
    m.heads.push([[xe + 1, Y(ay0)], [xe - hs * 1.6, Y(ay0) - hs * 0.75], [xe - hs * 1.6, Y(ay0) + hs * 0.75]]);
    m.heads.push([[X(ax0), ye - 1], [X(ax0) - hs * 0.75, ye + hs * 1.6], [X(ax0) + hs * 0.75, ye + hs * 1.6]]);
    var st = tickStep(u), tk = Math.max(3, Math.round(u * 0.12)), gap = Math.round(fs * 0.45);
    for (k = r.xmin; k <= r.xmax; k++) {
      if (k === ax0) continue;
      m.ticks.push([X(k), Y(ay0) - tk, X(k), Y(ay0) + tk]);
      if (k % st === 0) m.labels.push({ x: X(k), y: Y(ay0) + tk + gap, t: fmt(k), ax: 'center', ay: 'top' });
    }
    for (k = r.ymin; k <= r.ymax; k++) {
      if (k === ay0) continue;
      m.ticks.push([X(ax0) - tk, Y(k), X(ax0) + tk, Y(k)]);
      if (k % st === 0) m.labels.push({ x: X(ax0) - tk - gap, y: Y(k), t: fmt(k), ax: 'right', ay: 'center' });
    }
    if (ax0 === 0 && ay0 === 0) m.labels.push({ x: X(0) - gap, y: Y(0) + gap, t: 'O', ax: 'right', ay: 'top', it: true });
    m.labels.push({ x: xe - 2, y: Y(ay0) + hs + gap, t: 'x', ax: 'right', ay: 'top', it: true });
    m.labels.push({ x: X(ax0) + hs + gap, y: ye + 2, t: 'y', ax: 'left', ay: 'top', it: true });
    var box = { x0: X(r.xmin), x1: X(r.xmax), y0: Y(r.ymax), y1: Y(r.ymin) };
    (samples || []).forEach(function (s) {
      var lines = [], cur = null;
      if (s && s.xs) for (var i = 1; i < s.xs.length; i++) {
        var a = [X(s.xs[i - 1]), Y(s.ys[i - 1])], b = [X(s.xs[i]), Y(s.ys[i])];
        if (!isFinite(a[1]) || !isFinite(b[1]) || !isFinite(a[0]) || !isFinite(b[0])) { cur = null; continue; }
        var c = clipSeg(a, b, box);
        if (!c) { cur = null; continue; }
        if (!cur || c[2]) { cur = [[r2(c[0][0]), r2(c[0][1])]]; lines.push(cur); }
        cur.push([r2(c[1][0]), r2(c[1][1])]);
        if (c[3]) cur = null;
      }
      m.curves.push(lines.filter(function (l) { return l.length > 1; }));
    });
    return m;
  }

  /* ---------- the saved board ---------- */
  var TYPES = { Path: 1, IText: 1, Text: 1, Textbox: 1, Image: 1, Group: 1 };
  var IMG_SRC = /^data:image\/(png|jpeg|webp|gif|svg\+xml)[;,]/, IMG_DATA = /^data:image\/(png|jpeg|webp|gif);base64,/, REF = /^lmimg:([\w-]{1,40})$/;
  /** one object from a file: only kinds the board makes, no outside links (pictures must be inside the file) */
  function cleanObj(x, depth) {
    if (!x || typeof x !== 'object' || Array.isArray(x) || !TYPES[x.type] || depth > 3) return null;
    var y = {};
    Object.keys(x).forEach(function (k) { if (['clipPath', 'filters', 'resizeFilter', 'shadow', 'styles', 'backgroundImage', 'crossOrigin'].indexOf(k) < 0) y[k] = x[k]; });
    ['fill', 'stroke', 'backgroundColor', 'textBackgroundColor'].forEach(function (k) { if (y[k] != null && typeof y[k] !== 'string') delete y[k]; });
    if (y.type === 'Image' && (typeof y.src !== 'string' || !(REF.test(y.src) || IMG_SRC.test(y.src)))) return null;
    if (y.type === 'Path' && !Array.isArray(y.path)) return null;
    if (y.type !== 'Path') delete y.path;   // text on a path is not something the board makes
    if (y.type === 'Group') {
      y.objects = (Array.isArray(y.objects) ? y.objects : []).map(function (c) { return cleanObj(c, depth + 1); }).filter(Boolean);
      if (!y.objects.length) return null;
    }
    return y;
  }
  function cleanVpt(v) {
    return Array.isArray(v) && v.length === 6 && v.every(function (n) { return typeof n === 'number' && isFinite(n); }) && v[0] > 0.01 && v[0] < 100 && v[1] === 0 && v[2] === 0 && v[3] === v[0] ? v.slice() : [1, 0, 0, 1, 0, 0];
  }
  /** a board read from a file or from this device, made safe; null if it is not a Lemonmath board */
  function cleanBoard(o) {
    if (!o || typeof o !== 'object' || o.app !== 'lemonmath-whiteboard' || !Array.isArray(o.pages) || !o.pages.length || o.pages.length > 200) return null;
    var imgs = {};
    if (o.imgs && typeof o.imgs === 'object') Object.keys(o.imgs).forEach(function (k) { var v = o.imgs[k]; if (/^[\w-]{1,40}$/.test(k) && typeof v === 'string' && IMG_DATA.test(v)) imgs[k] = v; });
    var pages = o.pages.map(function (p) {
      return { objects: (p && Array.isArray(p.objects) ? p.objects : []).slice(0, 20000).map(function (x) { return cleanObj(x, 0); }).filter(Boolean), vpt: cleanVpt(p && p.vpt) };
    });
    return { app: 'lemonmath-whiteboard', v: 1, theme: THEMES[o.theme] ? o.theme : 'white', grid: GRIDS.indexOf(o.grid) >= 0 ? o.grid : 'none', cur: clamp(Math.floor(num(o.cur, 0)), 0, pages.length - 1), pages: pages, imgs: imgs };
  }
  /** pictures are kept once in board.imgs; the objects carry "lmimg:<id>" (keeps undo steps and the saved board small) */
  function refsOut(objects, imgs) {
    (objects || []).forEach(function (o) {
      if (!o) return;
      if (o.type === 'Image' && o.lmImg && typeof o.src === 'string' && o.src.indexOf('data:') === 0) { imgs[o.lmImg] = o.src; o.src = 'lmimg:' + o.lmImg; }
      if (o.type === 'Group') refsOut(o.objects, imgs);
    });
    return objects;
  }
  function refsIn(objects, imgs) {
    return (objects || []).filter(function (o) {
      if (!o) return false;
      if (o.type === 'Image' && typeof o.src === 'string') { var m = REF.exec(o.src); if (m) { if (!imgs[m[1]]) return false; o.src = imgs[m[1]]; } }
      if (o.type === 'Group') o.objects = refsIn(o.objects, imgs);
      return true;
    });
  }
  /** the picture ids a board still uses */
  function usedImgs(pages) {
    var used = {};
    var walk = function (list) { (list || []).forEach(function (o) { if (!o) return; var m = o.type === 'Image' && typeof o.src === 'string' && REF.exec(o.src); if (m) used[m[1]] = 1; if (o.type === 'Group') walk(o.objects); }); };
    (pages || []).forEach(function (p) { walk(p && p.objects); });
    return used;
  }
  function fileName(lang, date, ext, page) {
    var dd = date || new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return (lang === 'vi' ? 'bang-viet-' : 'whiteboard-') + dd.getFullYear() + '-' + p(dd.getMonth() + 1) + '-' + p(dd.getDate()) + (page ? (lang === 'vi' ? '-trang-' : '-page-') + page : '') + '.' + (ext || 'json');
  }
  /** where a w × h picture goes on an A4 page (mm, 10 mm margins, turned to suit the picture) */
  function pdfLayout(w, h) {
    var land = w > h, pw = land ? 297 : 210, ph = land ? 210 : 297, m = 10, s = Math.min((pw - 2 * m) / Math.max(w, 1), (ph - 2 * m - 6) / Math.max(h, 1));
    var iw = w * s, ih = h * s;
    return { orient: land ? 'landscape' : 'portrait', pw: pw, ph: ph, x: r2((pw - iw) / 2), y: r2(m + (ph - 2 * m - 6 - ih) / 2), w: r2(iw), h: r2(ih) };
  }
  /** size to store a picture at: at most `max` pixels on the long side */
  function imageSize(w, h, max) {
    var s = Math.min(1, max / Math.max(w, h, 1));
    return { w: Math.max(1, Math.round(w * s)), h: Math.max(1, Math.round(h * s)), scaled: s < 1 };
  }

  return {
    THEMES: THEMES, GRIDS: GRIDS, PAL: PAL, GRID_COL: GRID_COL, CELL: CELL, SHAPES: SHAPES, hexRgba: hexRgba,
    shapePath: shapePath, strokeD: strokeD, flatten: flatten, segDist: segDist, winding: winding, hit: hit, grid: grid, fit: fit,
    axesOpts: axesOpts, axesModel: axesModel, tickStep: tickStep, clipSeg: clipSeg,
    cleanBoard: cleanBoard, cleanObj: cleanObj, refsOut: refsOut, refsIn: refsIn, usedImgs: usedImgs, fileName: fileName, pdfLayout: pdfLayout, imageSize: imageSize
  };
});

/* ======================================================================================================== */
/* the board in the browser                                                                                  */
/* ======================================================================================================== */
function wbUI(root, WB) {
  'use strict';
  var L = root.LMT, d = document;
  function script(src) { return new Promise(function (ok, no) { var s = d.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; d.head.appendChild(s); }); }
  var libs = null, mathjax = null, mathlive = null, pdflib = null;
  function loadLibs() {
    if (!libs) libs = Promise.all([script('/assets/vendor/fabric/fabric.min.js'), script('/assets/vendor/freehand/perfect-freehand.js')]).then(function () {
      if (!root.fabric || !root.fabric.Canvas || !root.PerfectFreehand) throw new Error('libs');
    }).catch(function (e) { libs = null; throw e; });
    return libs;
  }
  function loadMathJax() {
    if (!mathjax) {
      root.MathJax = {
        loader: { load: ['input/tex', 'output/svg'], paths: { mathjax: '/assets/vendor/mathjax', 'mathjax-newcm': '/assets/vendor/mathjax-newcm-font' } },
        startup: { typeset: false }, tex: { packages: { '[+]': ['ams'] } }, svg: { fontCache: 'none' }
      };
      mathjax = script('/assets/vendor/mathjax/startup.js').then(function () { return root.MathJax.startup.promise; }).catch(function (e) { mathjax = null; throw e; });
    }
    return mathjax;
  }
  function loadMathLive(vi) {
    if (!mathlive) mathlive = script('/assets/vendor/mathlive/mathlive.min.js').then(function () {
      var M = root.MathfieldElement;
      M.fontsDirectory = '/assets/vendor/mathlive/fonts'; M.soundsDirectory = null;
      if (vi) M.decimalSeparator = ',';
      return customElements.whenDefined('math-field');
    }).catch(function (e) { mathlive = null; throw e; });
    return mathlive;
  }
  function loadPdf() {
    if (!pdflib) pdflib = script('/assets/vendor/pdf/jspdf.umd.min.js').then(function () { if (!root.jspdf || !root.jspdf.jsPDF) throw new Error('pdf'); return root.jspdf.jsPDF; }).catch(function (e) { pdflib = null; throw e; });
    return pdflib;
  }

  var ICON = {
    select: '<path d="M6 3l12 9-5.4 1.3 2.9 5.6-2.6 1.3-2.8-5.7L6 18z"/>',
    hand: '<path d="M12 3v18M3 12h18M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>',
    pen: '<path d="M4 20l1.2-4.4L16 4.8a2.1 2.1 0 0 1 3 3L8.2 18.6z"/><path d="M14 7l3 3"/>',
    hl: '<path d="M9.5 13.5L6 17v3h4l3.5-3.5"/><path d="M9.5 13.5l7-8.5 3.5 3-7 9z"/><path d="M3 21.5h9" stroke-width="3.2" opacity=".45"/>',
    eraser: '<path d="M8.5 20H20"/><path d="M5.2 15.8l9.6-9.6a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 19.1H8.5z"/><path d="M9.5 11.5l5 5"/>',
    line: '<path d="M5 19L19 5"/>',
    arrow: '<path d="M5 19L19 5M10.5 5H19v8.5"/>',
    rect: '<rect x="4" y="6" width="16" height="12" rx="1"/>',
    ellipse: '<ellipse cx="12" cy="12" rx="8.5" ry="6.5"/>',
    tri: '<path d="M12 4.5l8.5 15h-17z"/>',
    rtri: '<path d="M5 4.5v15h14z"/><path d="M5 15.5h4v4"/>',
    text: '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',
    tex: '<path d="M17 5H7l5.5 7L7 19h10"/>',
    axes: '<path d="M4 20h16M4 20V4"/><path d="M2 7l2-3 2 3M17 18l3 2-3 2"/><path d="M6.5 17c2.5-8 6-10 11.5-11.5"/>',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 3.5 3 3-2.5L20 17"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
    zin: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M8 11h6M11 8v6"/>',
    zout: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M8 11h6"/>',
    fit: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>',
    dup: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
    front: '<path d="M4 15V4h11"/><rect x="8" y="8" width="12" height="12" rx="1.5" fill="currentColor" fill-opacity=".3"/>',
    back: '<rect x="4" y="4" width="12" height="12" rx="1.5" fill="currentColor" fill-opacity=".3"/><path d="M20 9v11H9"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    full: '<path d="M9 4H4v5M4 4l6 6M15 4h5v5M20 4l-6 6M9 20H4v-5M4 20l6-6M15 20h5v-5M20 20l-6-6"/>',
    unfull: '<path d="M4 9h5V4M4 4l6 6M20 9h-5V4M20 4l-6 6M4 15h5v5M4 20l6-6M20 15h-5v5M20 20l-6-6"/>',
    prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    file: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
    fill: '<path d="M4 18l8-12 8 12z" fill="currentColor" fill-opacity=".35"/>',
    dash: '<path d="M3 12h4M10 12h4M17 12h4"/>',
    caret: '<path d="M7 10l5 5 5-5"/>'
  };
  var icon = function (k) { return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICON[k] + '</svg>'; };
  var FONT = 'Arial, Helvetica, sans-serif', ZMIN = 0.1, ZMAX = 8;
  var SIZES = { ink: [2, 3.5, 6, 11], hl: [12, 18, 26, 40], shape: [1.5, 2.5, 4, 7], text: [20, 28, 40, 60], tex: [22, 30, 42, 60], eraser: [8, 14, 24, 40] };
  var PROPS = ['lmK', 'lmC', 'lmCol', 'lmF', 'lmTex', 'lmFs', 'lmTh', 'lmAx', 'lmImg'];

  L.tool('whiteboard', function (app, ctx) {
    var vi = ctx.vi, store = ctx.store, esc = L.esc, lang = vi ? 'vi' : 'en';
    var S = vi ? {
      tools: 'Công cụ', props: 'Màu và nét', board: 'Bảng viết. Dùng chuột, bút cảm ứng hoặc ngón tay để viết.',
      t: { select: 'Chọn, di chuyển (V)', hand: 'Kéo bảng (H, hoặc giữ phím cách)', pen: 'Bút (P)', hl: 'Bút dạ quang (M)', eraser: 'Tẩy (E)', shape: 'Hình', text: 'Chữ (T)', tex: 'Công thức (F)', axes: 'Hệ trục toạ độ, đồ thị (G)', image: 'Chèn ảnh (I)' },
      shapes: { line: 'Đoạn thẳng (L)', arrow: 'Mũi tên (A)', rect: 'Hình chữ nhật (R)', ellipse: 'Hình tròn, elip (O)', tri: 'Tam giác cân', rtri: 'Tam giác vuông' },
      pickShape: 'Chọn hình', colors: ['Màu mực', 'Đỏ', 'Xanh dương', 'Xanh lá', 'Cam', 'Tím', 'Vàng'], custom: 'Màu khác', sizes: ['Nét mảnh', 'Nét vừa', 'Nét đậm', 'Nét rất đậm'],
      fill: 'Tô màu bên trong hình', dash: 'Nét đứt', undo: 'Hoàn tác (Ctrl+Z)', redo: 'Làm lại (Ctrl+Y)', zin: 'Phóng to (+)', zout: 'Thu nhỏ (−)', zreset: 'Về 100% (0)', fitAll: 'Xem hết nội dung',
      del: 'Xoá (Delete)', dup: 'Nhân đôi (Ctrl+D)', front: 'Đưa lên trên cùng', back: 'Đưa xuống dưới cùng', edit: 'Sửa', theme: 'Nền', themes: { white: 'Trắng', chalk: 'Bảng xanh', black: 'Bảng đen' },
      grid: 'Kẻ', grids: { none: 'Không kẻ', square: 'Ô vuông', dots: 'Chấm', oli: 'Ô li', lines: 'Dòng kẻ' },
      page: function (i, n) { return 'Trang ' + i + '/' + n; }, prevP: 'Trang trước (PageUp)', nextP: 'Trang sau (PageDown)', addP: 'Thêm trang mới', delP: 'Xoá trang này', delSure: 'Bấm lần nữa để xoá trang', clearP: 'Xoá hết trang này',
      file: 'Lưu, xuất', saveF: '💾 Lưu bảng thành file (.json)', openF: '📂 Mở bảng đã lưu', png: '🖼 Tải ảnh PNG trang này', pdf: '📄 Tải PDF tất cả các trang', print: '🖨 In', full: 'Toàn màn hình', unfull: 'Thoát toàn màn hình',
      hint: {
        select: 'Bấm vào nét, chữ hay hình để chọn; kéo để di chuyển, kéo các chấm tròn để phóng to, xoay. Bấm đúp vào chữ, công thức, hệ trục để sửa.',
        hand: 'Kéo để di chuyển bảng. Lăn chuột để cuộn; Ctrl + lăn chuột hoặc chụm hai ngón tay để phóng to, thu nhỏ.',
        pen: 'Viết, vẽ tự do. Bút cảm ứng nhấn mạnh thì nét đậm hơn. Dùng hai ngón tay để kéo và phóng to bảng.',
        hl: 'Tô sáng chữ, hình như bút dạ quang (nét trong, không che chữ bên dưới).',
        eraser: 'Vuốt qua nét bút, hình, chữ, công thức để xoá. Ảnh và hệ trục không bị tẩy: chọn rồi bấm Xoá.',
        shape: 'Kéo để vẽ. Giữ Shift: đường ngang, dọc, chéo 45°, hình vuông, hình tròn, tam giác đều. Giữ Alt: vẽ từ tâm.',
        text: 'Bấm vào chỗ muốn viết rồi gõ. Bấm ra ngoài là xong.'
      },
      loading: 'Đang tải bảng viết…', fail: 'Chưa tải được bảng viết. Kiểm tra mạng rồi tải lại trang.', empty: 'Chọn bút rồi viết lên bảng. Bảng tự lưu trên máy này.',
      saved: 'Đã lưu trên máy ✓', tooBig: 'Bảng lớn quá nên không tự lưu trên máy được. Hãy bấm "Lưu, xuất" → "Lưu bảng thành file".', opened: 'Đã mở bảng.', restore: 'Lấy lại bảng cũ', restored: 'Đã lấy lại bảng cũ.',
      badFile: 'File này không phải bảng viết của Lemonmath.', bigFile: 'File lớn quá (tối đa 60 MB).', badImg: 'Không đọc được ảnh này (dùng ảnh PNG, JPG, WEBP hoặc GIF).', bigImg: 'Ảnh lớn quá (tối đa 25 MB).',
      making: 'Đang tạo file…', pdfFail: 'Chưa tạo được PDF. Kiểm tra mạng rồi thử lại.', done: 'Xong ✓', cleared: 'Đã xoá hết trang. Bấm Hoàn tác nếu muốn lấy lại.',
      texH: 'Công thức', texField: 'Gõ công thức (có bàn phím toán)', texCode: 'Mã LaTeX', texBad: 'Chưa vẽ được công thức này, bạn kiểm tra lại mã LaTeX.', texEmpty: 'Hãy gõ một công thức.', texLoading: 'Đang tải bộ gõ công thức…', texFail: 'Chưa tải được bộ gõ công thức. Kiểm tra mạng rồi thử lại.',
      tpl: [['a⁄b', '\\frac{a}{b}'], ['√', '\\sqrt{x}'], ['xⁿ', 'x^{2}'], ['xₙ', 'x_{1}'], ['|x|', '\\left|x\\right|'], ['{ hệ', '\\begin{cases} x + y = 3 \\\\ x - y = 1 \\end{cases}'], ['∫', '\\int_{a}^{b} f(x)\\,\\mathrm{d}x'], ['lim', '\\lim_{x \\to 0} f(x)'], ['→', '\\overrightarrow{AB}'], ['Δ', '\\Delta = b^2 - 4ac']],
      axH: 'Hệ trục toạ độ', from: 'từ', to: 'đến', unit: 'Một đơn vị dài', units: ['Nhỏ', 'Vừa', 'Lớn'], gridOn: 'Có lưới ô vuông', fns: 'Đồ thị (tuỳ chọn, tối đa 3 hàm, cách nhau bởi dấu ;)', fnPh: 'ví dụ: x^2 - 2x - 3; 2x + 1',
      axBad: 'Khoảng của x, y chưa hợp lệ: số đầu nhỏ hơn số cuối, mỗi chiều rộng tối đa 40 đơn vị.', fnBad: function (s) { return 'Chưa đọc được hàm số "' + s + '". Ví dụ cách gõ: 2x + 1, x^2 - 3, sqrt(x), 1/x, sin(x).'; }, fnVar: function (s) { return 'Hàm số "' + s + '" chỉ được dùng biến x.'; },
      insert: 'Chèn', update: 'Cập nhật', cancel: 'Huỷ'
    } : {
      tools: 'Tools', props: 'Colour and line', board: 'Whiteboard. Write with a mouse, a stylus or a finger.',
      t: { select: 'Select and move (V)', hand: 'Move the board (H, or hold Space)', pen: 'Pen (P)', hl: 'Highlighter (M)', eraser: 'Eraser (E)', shape: 'Shapes', text: 'Text (T)', tex: 'Formula (F)', axes: 'Coordinate grid and graphs (G)', image: 'Insert a picture (I)' },
      shapes: { line: 'Line segment (L)', arrow: 'Arrow (A)', rect: 'Rectangle (R)', ellipse: 'Circle or ellipse (O)', tri: 'Isosceles triangle', rtri: 'Right triangle' },
      pickShape: 'Choose a shape', colors: ['Ink', 'Red', 'Blue', 'Green', 'Orange', 'Purple', 'Yellow'], custom: 'Other colour', sizes: ['Thin', 'Medium', 'Thick', 'Extra thick'],
      fill: 'Fill the shape', dash: 'Dashed line', undo: 'Undo (Ctrl+Z)', redo: 'Redo (Ctrl+Y)', zin: 'Zoom in (+)', zout: 'Zoom out (−)', zreset: 'Back to 100% (0)', fitAll: 'Show everything',
      del: 'Delete (Delete)', dup: 'Duplicate (Ctrl+D)', front: 'Bring to front', back: 'Send to back', edit: 'Edit', theme: 'Board', themes: { white: 'White', chalk: 'Green board', black: 'Blackboard' },
      grid: 'Lines', grids: { none: 'Plain', square: 'Squares', dots: 'Dots', oli: 'Vietnamese ô li', lines: 'Ruled' },
      page: function (i, n) { return 'Page ' + i + '/' + n; }, prevP: 'Previous page (PageUp)', nextP: 'Next page (PageDown)', addP: 'Add a page', delP: 'Delete this page', delSure: 'Press again to delete the page', clearP: 'Clear this page',
      file: 'Save, export', saveF: '💾 Save the board as a file (.json)', openF: '📂 Open a saved board', png: '🖼 Download this page as PNG', pdf: '📄 Download all pages as PDF', print: '🖨 Print', full: 'Full screen', unfull: 'Exit full screen',
      hint: {
        select: 'Tap a stroke, text or shape to select it; drag to move it, drag the round handles to resize or turn it. Double-tap text, a formula or a grid to edit it.',
        hand: 'Drag to move the board. Scroll to pan; Ctrl + scroll or pinch with two fingers to zoom.',
        pen: 'Write and draw freely. With a stylus, pressing harder gives a thicker line. Use two fingers to move and zoom the board.',
        hl: 'Highlight text and shapes like a marker (see-through, never hides what is underneath).',
        eraser: 'Swipe over strokes, shapes, text and formulas to delete them. Pictures and grids are not erased: select them and press Delete.',
        shape: 'Drag to draw. Hold Shift for level, upright or 45° lines, squares, circles and equilateral triangles. Hold Alt to draw from the centre.',
        text: 'Tap where you want to write, then type. Tap outside when you are done.'
      },
      loading: 'Loading the whiteboard…', fail: 'The whiteboard could not load. Check the connection and reload the page.', empty: 'Pick the pen and write on the board. The board saves itself on this device.',
      saved: 'Saved on this device ✓', tooBig: 'The board is too big to save on this device. Use "Save, export" → "Save the board as a file".', opened: 'Board opened.', restore: 'Bring back the previous board', restored: 'The previous board is back.',
      badFile: 'This file is not a Lemonmath whiteboard.', bigFile: 'The file is too big (60 MB at most).', badImg: 'Could not read this picture (use PNG, JPG, WEBP or GIF).', bigImg: 'The picture is too big (25 MB at most).',
      making: 'Making the file…', pdfFail: 'Could not make the PDF. Check the connection and try again.', done: 'Done ✓', cleared: 'Page cleared. Press Undo to bring it back.',
      texH: 'Formula', texField: 'Type the formula (maths keyboard included)', texCode: 'LaTeX code', texBad: 'Could not draw this formula; check the LaTeX code.', texEmpty: 'Type a formula first.', texLoading: 'Loading the formula editor…', texFail: 'The formula editor could not load. Check the connection and try again.',
      tpl: [['a⁄b', '\\frac{a}{b}'], ['√', '\\sqrt{x}'], ['xⁿ', 'x^{2}'], ['xₙ', 'x_{1}'], ['|x|', '\\left|x\\right|'], ['{ system', '\\begin{cases} x + y = 3 \\\\ x - y = 1 \\end{cases}'], ['∫', '\\int_{a}^{b} f(x)\\,\\mathrm{d}x'], ['lim', '\\lim_{x \\to 0} f(x)'], ['→', '\\overrightarrow{AB}'], ['Δ', '\\Delta = b^2 - 4ac']],
      axH: 'Coordinate grid', from: 'from', to: 'to', unit: 'Length of one unit', units: ['Small', 'Medium', 'Large'], gridOn: 'Show the squares', fns: 'Graphs (optional, up to 3 functions separated by ;)', fnPh: 'e.g. x^2 - 2x - 3; 2x + 1',
      axBad: 'The x and y ranges are not valid: the first number must be smaller, and each range at most 40 units wide.', fnBad: function (s) { return 'Could not read "' + s + '". Examples: 2x + 1, x^2 - 3, sqrt(x), 1/x, sin(x).'; }, fnVar: function (s) { return '"' + s + '" may only use the letter x.'; },
      insert: 'Insert', update: 'Update', cancel: 'Cancel'
    };

    /* ---------------- the page ---------------- */
    var tb = function (k, label, extra) { return '<button type="button" class="wb-b' + (extra || '') + '" data-tool="' + k + '" aria-pressed="false" title="' + esc(label) + '" aria-label="' + esc(label) + '">' + icon(k) + '</button>'; };
    var ab = function (cls, ic, label) { return '<button type="button" class="wb-b ' + cls + '" title="' + esc(label) + '" aria-label="' + esc(label) + '">' + icon(ic) + '</button>'; };
    app.innerHTML =
      '<div class="wb" id="wb">' +
      '<div class="wb-bar" role="toolbar" aria-label="' + esc(S.tools) + '">' +
      tb('select', S.t.select) + tb('hand', S.t.hand) + '<span class="wb-sep"></span>' + tb('pen', S.t.pen) + tb('hl', S.t.hl) + tb('eraser', S.t.eraser) +
      '<span class="wb-shp">' + tb('shape', S.t.shape, ' wb-shape') + '<button type="button" class="wb-b wb-caret" aria-haspopup="true" aria-expanded="false" title="' + esc(S.pickShape) + '" aria-label="' + esc(S.pickShape) + '">' + icon('caret') + '</button>' +
      '<span class="wb-pop wb-shapes" role="menu" hidden>' + WB.SHAPES.map(function (k) { return '<button type="button" class="wb-b" role="menuitem" data-shape="' + k + '" title="' + esc(S.shapes[k]) + '" aria-label="' + esc(S.shapes[k]) + '">' + icon(k) + '</button>'; }).join('') + '</span></span>' +
      tb('text', S.t.text) + tb('tex', S.t.tex) + tb('axes', S.t.axes) + tb('image', S.t.image) +
      '<span class="wb-sep"></span>' + ab('wb-undo', 'undo', S.undo) + ab('wb-redo', 'redo', S.redo) +
      '<span class="wb-gap"></span>' +
      '<details class="wb-file"><summary class="wb-b wb-wide">' + icon('file') + '<span>' + esc(S.file) + '</span></summary><div class="wb-pop wb-menu" role="menu">' +
      '<button type="button" role="menuitem" data-act="save">' + esc(S.saveF) + '</button><button type="button" role="menuitem" data-act="open">' + esc(S.openF) + '</button>' +
      '<button type="button" role="menuitem" data-act="png">' + esc(S.png) + '</button><button type="button" role="menuitem" data-act="pdf">' + esc(S.pdf) + '</button><button type="button" role="menuitem" data-act="print">' + esc(S.print) + '</button>' +
      '<button type="button" role="menuitem" data-act="clear">🧹 ' + esc(S.clearP) + '</button></div></details>' +
      '<button type="button" class="wb-b wb-full" aria-pressed="false" title="' + esc(S.full) + '" aria-label="' + esc(S.full) + '">' + icon('full') + '</button>' +
      '</div>' +
      '<div class="wb-bar wb-props" role="toolbar" aria-label="' + esc(S.props) + '">' +
      '<span class="wb-colors">' + S.colors.map(function (n, i) { return '<button type="button" class="wb-sw" data-c="' + i + '" aria-pressed="false" title="' + esc(n) + '" aria-label="' + esc(n) + '"><i></i></button>'; }).join('') +
      '<label class="wb-sw wb-cust" title="' + esc(S.custom) + '"><input type="color" value="#E64980" aria-label="' + esc(S.custom) + '"><i></i></label></span>' +
      '<span class="wb-sep"></span><span class="wb-sizes">' + S.sizes.map(function (n, i) { return '<button type="button" class="wb-b wb-sz" data-s="' + i + '" aria-pressed="false" title="' + esc(n) + '" aria-label="' + esc(n) + '"><i style="width:' + [4, 7, 11, 16][i] + 'px;height:' + [4, 7, 11, 16][i] + 'px"></i></button>'; }).join('') + '</span>' +
      '<button type="button" class="wb-b wb-fill" aria-pressed="false" title="' + esc(S.fill) + '" aria-label="' + esc(S.fill) + '">' + icon('fill') + '</button>' +
      '<button type="button" class="wb-b wb-dash" aria-pressed="false" title="' + esc(S.dash) + '" aria-label="' + esc(S.dash) + '">' + icon('dash') + '</button>' +
      '<span class="wb-selbar" hidden><span class="wb-sep"></span>' + ab('wb-del', 'trash', S.del) + ab('wb-dup', 'dup', S.dup) + ab('wb-front', 'front', S.front) + ab('wb-back', 'back', S.back) + ab('wb-edit', 'edit', S.edit) + '</span>' +
      '<span class="wb-gap"></span>' +
      '<label class="wb-sel"><span class="wb-selt">' + esc(S.theme) + '</span> <select class="wb-theme" aria-label="' + esc(S.theme) + '">' + Object.keys(WB.THEMES).map(function (k) { return '<option value="' + k + '">' + esc(S.themes[k]) + '</option>'; }).join('') + '</select></label>' +
      '<label class="wb-sel"><span class="wb-selt">' + esc(S.grid) + '</span> <select class="wb-grid" aria-label="' + esc(S.grid) + '">' + WB.GRIDS.map(function (k) { return '<option value="' + k + '">' + esc(S.grids[k]) + '</option>'; }).join('') + '</select></label>' +
      '</div>' +
      '<div class="wb-stage" aria-label="' + esc(S.board) + '">' +
      '<canvas class="wb-bgc" aria-hidden="true"></canvas><canvas class="wb-c"></canvas>' +
      '<p class="wb-empty" hidden>' + esc(S.empty) + '</p><p class="wb-load">' + esc(S.loading) + '</p>' +
      '<div class="wb-float wb-pages">' + ab('wb-pprev', 'prev', S.prevP) + '<span class="wb-pno" aria-live="polite"></span>' + ab('wb-pnext', 'next', S.nextP) + ab('wb-padd', 'plus', S.addP) + ab('wb-pdel', 'trash', S.delP) + '</div>' +
      '<div class="wb-float wb-zoom">' + ab('wb-zout', 'zout', S.zout) + '<button type="button" class="wb-b wb-zl" title="' + esc(S.zreset) + '" aria-label="' + esc(S.zreset) + '">100%</button>' + ab('wb-zin', 'zin', S.zin) + ab('wb-fit', 'fit', S.fitAll) + '</div>' +
      '<div class="wb-dlg" hidden><div class="wb-dlg-in" role="dialog" aria-modal="true" aria-labelledby="wb-dlg-h"><h2 id="wb-dlg-h"></h2><div class="wb-dlg-b"></div><p class="tl-err wb-dlg-err" role="alert"></p>' +
      '<div class="wb-dlg-act"><button type="button" class="btn wb-ok"></button> <button type="button" class="wb-cancel">' + esc(S.cancel) + '</button></div></div></div>' +
      '</div>' +
      '<div class="wb-foot"><p class="wb-hint"></p><p class="wb-status" aria-live="polite"></p></div>' +
      '<input type="file" class="wb-imgf" accept="image/png,image/jpeg,image/webp,image/gif" hidden><input type="file" class="wb-boardf" accept=".json,application/json" hidden>' +
      '</div>';
    var $ = function (s) { return app.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(app.querySelectorAll(s)); };
    var wrap = $('.wb'), stage = $('.wb-stage'), bgc = $('.wb-bgc'), statusEl = $('.wb-status');
    var statusTimer = 0;
    function status(msg, keep, btn) {
      clearTimeout(statusTimer);
      statusEl.textContent = msg || '';
      if (btn) { var b = d.createElement('button'); b.type = 'button'; b.className = 'wb-link'; b.textContent = btn.text; b.addEventListener('click', btn.fn); statusEl.appendChild(d.createTextNode(' ')); statusEl.appendChild(b); }
      if (msg && !keep) statusTimer = setTimeout(function () { statusEl.textContent = ''; }, 5000);
    }

    /* ---------------- settings kept on this device ---------------- */
    var opt = store.get('opt', {});
    opt = {
      tool: ['select', 'hand', 'pen', 'hl', 'eraser', 'shape', 'text'].indexOf(opt.tool) >= 0 ? opt.tool : 'pen', shape: WB.SHAPES.indexOf(opt.shape) >= 0 ? opt.shape : 'line',
      c: typeof opt.c === 'number' && ((opt.c >= 0 && opt.c < 7) || (opt.c === -2 && /^#[0-9a-f]{6}$/i.test(opt.cust || ''))) ? opt.c : 0, cust: /^#[0-9a-f]{6}$/i.test(opt.cust || '') ? opt.cust : null,
      s: typeof opt.s === 'number' && opt.s >= 0 && opt.s < 4 ? opt.s : 1, fill: !!opt.fill, dash: !!opt.dash
    };
    var saveOpt = function () { store.set('opt', opt); };

    loadLibs().then(start).catch(function (e) {
      if (root.console) console.error(e);
      $('.wb-load').textContent = S.fail; $('.wb-load').classList.add('tl-err');
    });

    function start() {
      var F = root.fabric, PF = root.PerfectFreehand, X = root.LMX;
      F.FabricObject.customProperties = PROPS;
      F.IText.ownDefaults.hiddenTextareaContainer = wrap;   // typing still works when the board is full screen
      Object.assign(F.InteractiveFabricObject.ownDefaults, {
        cornerStyle: 'circle', cornerColor: '#FFFFFF', cornerStrokeColor: '#1971C2', borderColor: '#1971C2', transparentCorners: false,
        cornerSize: 13, touchCornerSize: 30, padding: 6, borderScaleFactor: 1.5
      });
      var W = Math.max(1, stage.clientWidth), H = Math.max(1, stage.clientHeight);
      var fc = new F.Canvas($('.wb-c'), {
        width: W, height: H, enablePointerEvents: true, preserveObjectStacking: true, stopContextMenu: true, targetFindTolerance: 8,
        includeDefaultValues: false, selectionColor: 'rgba(25,113,194,.08)', selectionBorderColor: '#1971C2', selectionLineWidth: 1, uniformScaling: true
      });
      fc.wrapperEl.classList.add('wb-fab');
      $('.wb-load').hidden = true;

      /* ---------- the board ---------- */
      var saved = WB.cleanBoard(store.get('board', null));
      var board = saved || { app: 'lemonmath-whiteboard', v: 1, theme: 'white', grid: 'square', cur: 0, pages: [{ objects: [], vpt: [1, 0, 0, 1, 0, 0] }], imgs: {} };
      if (saved) { var used = WB.usedImgs(board.pages); Object.keys(board.imgs).forEach(function (k) { if (!used[k]) delete board.imgs[k]; }); }
      var th = function () { return WB.THEMES[board.theme]; }, tkey = function () { return th().dark ? 'D' : 'L'; };
      var busy = false, lastSnap = '[]', hist = { u: [], r: [] }, tool = opt.tool, saveTimer = 0, dirty = false;

      var colorOf = function (c, col) { return typeof c === 'number' && c >= 0 ? WB.PAL[tkey()][c] : c === -1 ? WB.GRID_COL[tkey()] : col || WB.PAL[tkey()][0]; };
      var curColor = function () { return opt.cust && opt.c === -2 ? opt.cust : WB.PAL[tkey()][opt.c]; };
      var colorTag = function () { return opt.c === -2 && opt.cust ? { lmCol: opt.cust } : { lmC: opt.c }; };
      var zoom = function () { return fc.getZoom(); };
      var hlAlpha = function () { return th().dark ? 0.42 : 0.35; };

      /* ---------- the pen (perfect-freehand outline, filled) ---------- */
      class Ink extends F.BaseBrush {
        constructor(c) { super(c); this.pts = []; this.on = false; this.hl = false; this.pen = false; }
        opts(last) {
          var z = zoom(), hl = this.hl;
          return {
            size: (hl ? SIZES.hl : SIZES.ink)[opt.s] / z, thinning: hl ? 0 : this.pen ? 0.6 : 0.45, smoothing: 0.55, streamline: hl ? 0.6 : 0.42,
            simulatePressure: !this.pen && !hl, last: !!last, start: { cap: true, taper: 0 }, end: { cap: true, taper: 0 }
          };
        }
        add(e) {
          var list = e.getCoalescedEvents && e.getCoalescedEvents();
          if (!list || !list.length) list = [e];
          for (var i = 0; i < list.length; i++) {
            var p = fc.getScenePoint(list[i]), q = this.pts[this.pts.length - 1];
            if (q && Math.abs(q[0] - p.x) < 0.05 && Math.abs(q[1] - p.y) < 0.05) continue;
            this.pts.push([p.x, p.y, this.pen && list[i].pressure > 0 ? list[i].pressure : 0.5]);
          }
        }
        onMouseDown(p, ev) {
          var e = ev.e;
          if (!fc._isMainEvent(e) || busy) return;
          this.on = true; this.hl = tool === 'hl'; this.pen = e.pointerType === 'pen' && e.pressure > 0;
          this.pts = [[p.x, p.y, this.pen ? e.pressure : 0.5]];
          this._render();
        }
        onMouseMove(p, ev) { if (!this.on || !fc._isMainEvent(ev.e)) return; this.add(ev.e); this._render(); }
        onMouseUp() {
          if (!this.on) return false;
          this.on = false;
          var dstr = WB.strokeD(PF.getStroke(this.pts, this.opts(true)));
          fc.clearContext(fc.contextTop);
          if (!dstr) return false;
          var col = curColor(), obj = new F.Path(dstr, Object.assign({ fill: this.hl ? WB.hexRgba(col, hlAlpha()) : col, stroke: null, strokeWidth: 0, lmK: this.hl ? 'hl' : 'ink', perPixelTargetFind: true }, colorTag()));
          fc.add(obj); fc.requestRenderAll(); commit();
          return false;
        }
        cancel() { this.on = false; this.pts = []; fc.clearContext(fc.contextTop); }
        _render() {
          var c = fc.contextTop;
          fc.clearContext(c);
          if (!this.pts.length) return;
          var dstr = WB.strokeD(PF.getStroke(this.pts, this.opts(false)));
          if (!dstr) return;
          this._saveAndTransform(c);
          c.fillStyle = this.hl ? WB.hexRgba(curColor(), hlAlpha()) : curColor();
          c.fill(new Path2D(dstr));
          c.restore();
        }
      }
      var brush = new Ink(fc);
      fc.freeDrawingBrush = brush;

      /* ---------- history, autosave ---------- */
      function snap() { return JSON.stringify(WB.refsOut(fc.toObject().objects, board.imgs)); }
      function commit() {
        if (busy) return;
        var s = snap();
        if (s === lastSnap) return;
        hist.u.push(lastSnap);
        if (hist.u.length > 80) hist.u.shift();
        hist.r = [];
        lastSnap = s;
        changed();
      }
      function changed() { dirty = true; clearTimeout(saveTimer); saveTimer = setTimeout(persist, 700); syncUndo(); syncEmpty(); }
      function syncUndo() { $('.wb-undo').disabled = !hist.u.length || busy; $('.wb-redo').disabled = !hist.r.length || busy; }
      function pageNow() { if (busy) return; board.pages[board.cur] = { objects: JSON.parse(lastSnap), vpt: fc.viewportTransform.slice(), h: hist }; }
      function boardData(prune) {
        pageNow();
        var pages = board.pages.map(function (p) { return { objects: p.objects, vpt: p.vpt }; }), imgs = board.imgs;
        if (prune) { var u = WB.usedImgs(pages); imgs = {}; Object.keys(board.imgs).forEach(function (k) { if (u[k]) imgs[k] = board.imgs[k]; }); }
        return { app: 'lemonmath-whiteboard', v: 1, theme: board.theme, grid: board.grid, cur: board.cur, pages: pages, imgs: imgs, at: new Date().toISOString() };
      }
      function persist() {
        clearTimeout(saveTimer);
        if (!dirty) return;
        dirty = false;
        var data = boardData(true), s = JSON.stringify(data);
        if (s.length > 4500000 || !store.set('board', data)) { status(S.tooBig, true); return; }
        status(S.saved);
      }
      d.addEventListener('visibilitychange', function () { if (d.visibilityState === 'hidden') persist(); });
      root.addEventListener('pagehide', persist);

      /** put objects (saved form) on the board: pictures back in, colours for the current board */
      function loadObjects(objs) {
        busy = true; syncUndo();
        var list = WB.refsIn(JSON.parse(JSON.stringify(objs || [])), board.imgs);
        return fc.loadFromJSON({ objects: list }).catch(function (e) { if (root.console) console.error(e); return fc.loadFromJSON({ objects: [] }); }).then(function () {
          return recolor(fc.getObjects());
        }).then(function () {
          busy = false; fc.discardActiveObject(); fc.requestRenderAll(); syncUndo(); syncEmpty(); syncSel();
        });
      }
      function undo() {
        if (busy || !hist.u.length) return;
        brush.cancel();
        hist.r.push(lastSnap); lastSnap = hist.u.pop();
        loadObjects(JSON.parse(lastSnap)).then(function () { lastSnap = snap(); changed(); });
      }
      function redo() {
        if (busy || !hist.r.length) return;
        hist.u.push(lastSnap); lastSnap = hist.r.pop();
        loadObjects(JSON.parse(lastSnap)).then(function () { lastSnap = snap(); changed(); });
      }

      /* ---------- colours follow the board (black ink becomes white on a dark board) ---------- */
      function paint(o) {
        if (o instanceof F.Group) { o.getObjects().forEach(paint); o.set('dirty', true); return; }
        if (o.lmC === undefined && !o.lmCol) return;   // made elsewhere: left as it is
        var c = colorOf(o.lmC, o.lmCol);
        if (o.lmK === 'ink') o.set('fill', c);
        else if (o.lmK === 'hl') o.set('fill', WB.hexRgba(c, hlAlpha()));
        else if (o.lmK === 'shape') o.set({ stroke: c, fill: o.lmF ? WB.hexRgba(c, 0.18) : '' });
        else if (o.lmK === 'text' || o instanceof F.FabricText) o.set('fill', c);
        else if (o instanceof F.Path) { if (o.stroke) o.set('stroke', c); if (o.fill) o.set('fill', c); }
      }
      function recolor(objs) {
        var jobs = [];
        objs.forEach(function (o) {
          if (o.lmK === 'tex') { if ((o.lmTh || 'L') !== tkey() && !o.lmCol) jobs.push(retex(o, o.lmTex)); return; }
          if (o.lmK === 'img') return;
          paint(o);
        });
        return Promise.all(jobs).catch(function () {});
      }

      /* ---------- background: board colour and lines, on a canvas under the objects ---------- */
      var bgKey = '', bctx = bgc.getContext('2d');
      function paintGrid(c, m, view, scale) {
        var t = th(), g = WB.grid(board.grid, view, m[0] / scale), px = scale / m[0];
        c.save(); c.setTransform(m[0], 0, 0, m[3], m[4], m[5]);
        var lines = function (segs, col, w) {
          if (!segs.length) return;
          c.beginPath();
          segs.forEach(function (s) { c.moveTo(s[0], s[1]); c.lineTo(s[2], s[3]); });
          c.strokeStyle = col; c.lineWidth = w * px; c.stroke();
        };
        lines(g.minor, t.minor, 1); lines(g.major, t.major, board.grid === 'oli' ? 1.1 : 1.3);
        if (g.dots.length) { c.fillStyle = t.dot; var r = 1.6 * px; g.dots.forEach(function (p) { c.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); }); }
        c.restore();
      }
      function drawBg(force) {
        var v = fc.viewportTransform, dpr = root.devicePixelRatio || 1, key = v.join(',') + '|' + W + 'x' + H + '|' + dpr + board.theme + board.grid;
        if (!force && key === bgKey) return;
        bgKey = key;
        if (bgc.width !== Math.round(W * dpr) || bgc.height !== Math.round(H * dpr)) { bgc.width = Math.round(W * dpr); bgc.height = Math.round(H * dpr); bgc.style.width = W + 'px'; bgc.style.height = H + 'px'; }
        bctx.setTransform(1, 0, 0, 1, 0, 0);
        bctx.fillStyle = th().bg; bctx.fillRect(0, 0, bgc.width, bgc.height);
        var z = v[0];
        paintGrid(bctx, [z * dpr, 0, 0, z * dpr, v[4] * dpr, v[5] * dpr], { x: -v[4] / z, y: -v[5] / z, w: W / z, h: H / z }, dpr);
        $('.wb-zl').textContent = Math.round(z * 100) + '%';
      }
      fc.on('after:render', function () { drawBg(false); });
      wrap.setAttribute('data-board', board.theme);

      function resize() {
        var w = Math.max(1, Math.round(stage.clientWidth)), h = Math.max(1, Math.round(stage.clientHeight));
        if (w === W && h === H) return;
        W = w; H = h; fc.setDimensions({ width: W, height: H }); drawBg(true); fc.requestRenderAll();
      }
      if (root.ResizeObserver) new ResizeObserver(resize).observe(stage); else root.addEventListener('resize', resize);

      /* ---------- view: zoom and pan ---------- */
      function setVpt(v) { fc.setViewportTransform(v); fc.getObjects().forEach(function (o) { o.setCoords(); }); fc.requestRenderAll(); }
      function zoomAt(z, px, py) { z = Math.max(ZMIN, Math.min(ZMAX, z)); fc.zoomToPoint(new F.Point(px == null ? W / 2 : px, py == null ? H / 2 : py), z); fc.requestRenderAll(); }
      function fitAll() {
        var objs = fc.getObjects();
        if (!objs.length) { setVpt([1, 0, 0, 1, 0, 0]); return; }
        var bb = null;
        objs.forEach(function (o) { var b = o.getBoundingRect(); bb = bb ? { left: Math.min(bb.left, b.left), top: Math.min(bb.top, b.top), right: Math.max(bb.right, b.left + b.width), bottom: Math.max(bb.bottom, b.top + b.height) } : { left: b.left, top: b.top, right: b.left + b.width, bottom: b.top + b.height }; });
        setVpt(WB.fit({ left: bb.left, top: bb.top, width: bb.right - bb.left, height: bb.bottom - bb.top }, W, H, 30, ZMIN, 2));
      }
      stage.addEventListener('wheel', function (e) {
        if (e.target.closest && e.target.closest('.wb-dlg')) return;
        e.preventDefault();
        var r = stage.getBoundingClientRect(), k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1;
        if (e.ctrlKey || e.metaKey) zoomAt(zoom() * Math.exp(-e.deltaY * k * 0.0022), e.clientX - r.left, e.clientY - r.top);
        else { fc.relativePan(new F.Point(-(e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * k, -(e.shiftKey && !e.deltaX ? 0 : e.deltaY) * k)); fc.requestRenderAll(); }
      }, { passive: false });

      /* Two fingers move and zoom the board (pinch), whatever the tool; with a stylus in use, one finger moves the board
       * too (the hand resting on a tablet does not draw). The hand tool, Space + drag and the middle mouse button pan.
       * These run before Fabric sees the events (capture on window). */
      var touches = {}, nTouch = 0, gest = null, pan = null, penSeen = false, spaceHeld = false, overStage = false;
      var local = function (e) { var r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      var stop = function (e) { e.stopPropagation(); if (e.cancelable) e.preventDefault(); };
      function startGesture() {
        brush.cancel(); draft = null; erasing = null; textAt0 = null; fc.clearContext(fc.contextTop);
        var ids = Object.keys(touches), a = touches[ids[0]], b = touches[ids[1]] || a;
        gest = { v: fc.viewportTransform.slice(), mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), two: ids.length > 1 };
      }
      function moveGesture() {
        var ids = Object.keys(touches), a = touches[ids[0]], b = touches[ids[1]] || a, v = gest.v;
        if (!a) return;
        var mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, z = v[0];
        if (gest.two && ids.length > 1) z = Math.max(ZMIN, Math.min(ZMAX, v[0] * Math.hypot(a.x - b.x, a.y - b.y) / gest.dist));
        var wx = (gest.mid.x - v[4]) / v[0], wy = (gest.mid.y - v[5]) / v[0];
        fc.setViewportTransform([z, 0, 0, z, mid.x - wx * z, mid.y - wy * z]); fc.requestRenderAll();
      }
      root.addEventListener('pointerdown', function (e) {
        if (!stage.contains(e.target) || e.target.closest('.wb-float, .wb-dlg')) return;
        if (e.pointerType === 'pen') penSeen = true;
        if (e.pointerType === 'touch') {
          touches[e.pointerId] = local(e); nTouch++;
          var draws = tool !== 'select' && tool !== 'hand';
          if (nTouch >= 2) { startGesture(); stop(e); return; }
          if (penSeen && draws) { startGesture(); stop(e); return; }
        }
        if (busy) { stop(e); return; }
        if (tool === 'hand' || spaceHeld || e.button === 1) { pan = { x: e.clientX, y: e.clientY }; stage.classList.add('wb-panning'); stop(e); }
      }, true);
      root.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch' && touches[e.pointerId]) {
          touches[e.pointerId] = local(e);
          if (gest) { moveGesture(); stop(e); return; }
        }
        if (pan) { fc.relativePan(new F.Point(e.clientX - pan.x, e.clientY - pan.y)); pan = { x: e.clientX, y: e.clientY }; fc.requestRenderAll(); stop(e); }
      }, true);
      var up = function (e) {
        if (e.pointerType === 'touch' && touches[e.pointerId]) {
          delete touches[e.pointerId]; nTouch = Math.max(0, nTouch - 1);
          if (gest) { if (!nTouch) gest = null; else startGesture(); e.stopPropagation(); return; }
        }
        if (pan) { pan = null; stage.classList.remove('wb-panning'); e.stopPropagation(); }
      };
      root.addEventListener('pointerup', up, true); root.addEventListener('pointercancel', up, true);
      stage.addEventListener('pointerenter', function () { overStage = true; });
      stage.addEventListener('pointerleave', function () { overStage = false; if (tool === 'eraser') fc.clearContext(fc.contextTop); });

      /* ---------- tools ---------- */
      function setTool(t, keepSel) {
        if (fc.getActiveObject() && fc.getActiveObject().isEditing && t !== 'select') fc.getActiveObject().exitEditing();
        tool = t;
        if (['select', 'hand', 'pen', 'hl', 'eraser', 'shape', 'text'].indexOf(t) >= 0) { opt.tool = t; saveOpt(); }
        brush.cancel(); draft = null; erasing = null; fc.clearContext(fc.contextTop);
        fc.isDrawingMode = t === 'pen' || t === 'hl';
        var sel = t === 'select';
        fc.selection = sel; fc.skipTargetFind = !sel;
        if (!sel && !keepSel) fc.discardActiveObject();
        fc.defaultCursor = t === 'hand' ? 'grab' : sel ? 'default' : t === 'text' ? 'text' : 'crosshair';
        fc.hoverCursor = sel ? 'move' : fc.defaultCursor;
        fc.freeDrawingCursor = 'crosshair';
        $$('.wb-bar [data-tool]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tool') === t ? 'true' : 'false'); });
        $('.wb-hint').textContent = S.hint[t] || '';
        syncProps(); fc.requestRenderAll();
      }
      function syncShapeBtn() {
        var b = $('.wb-shape');
        b.innerHTML = icon(opt.shape); b.title = S.shapes[opt.shape]; b.setAttribute('aria-label', S.shapes[opt.shape]);
        $$('.wb-shapes [data-shape]').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-shape') === opt.shape ? 'true' : 'false'); });
      }
      function syncProps() {
        var pal = WB.PAL[tkey()];
        $$('.wb-sw[data-c]').forEach(function (b) { var i = +b.getAttribute('data-c'); b.querySelector('i').style.background = pal[i]; b.setAttribute('aria-pressed', opt.c === i ? 'true' : 'false'); });
        var cu = $('.wb-cust'); cu.querySelector('i').style.background = opt.cust || '#E64980'; cu.classList.toggle('on', opt.c === -2);
        $$('.wb-sz').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-s') === opt.s ? 'true' : 'false'); });
        $('.wb-fill').setAttribute('aria-pressed', opt.fill ? 'true' : 'false'); $('.wb-dash').setAttribute('aria-pressed', opt.dash ? 'true' : 'false');
        var shapeOpts = tool === 'shape' || (tool === 'select' && fc.getActiveObjects().some(function (o) { return o.lmK === 'shape'; }));
        $('.wb-fill').hidden = $('.wb-dash').hidden = !shapeOpts;
        brush.hl = tool === 'hl';
      }
      function syncSel() {
        var objs = fc.getActiveObjects(), one = objs.length === 1 ? objs[0] : null;
        $('.wb-selbar').hidden = !objs.length || tool !== 'select';
        $('.wb-edit').hidden = !(one && (one.lmK === 'tex' || one.lmK === 'axes' || one.lmK === 'text'));
        syncProps();
      }
      fc.on('selection:created', syncSel); fc.on('selection:updated', syncSel); fc.on('selection:cleared', syncSel);

      /* drawing shapes: the outline follows the drag on the top layer, the object is made when the drag ends */
      var draft = null, erasing = null, textAt0 = null;
      var shapeW = function () { return SIZES.shape[opt.s] / zoom(); };
      function draftPath(dr) { return WB.shapePath(dr.kind, dr.a, dr.b, { shift: dr.shift, center: dr.center, head: Math.max(12, shapeW() * 4.5) }); }
      function drawDraft() {
        var c = fc.contextTop, sp = draftPath(draft), v = fc.viewportTransform, col = curColor(), w = shapeW();
        fc.clearContext(c);
        if (!sp.d) return;
        c.save(); c.transform(v[0], v[1], v[2], v[3], v[4], v[5]);
        c.lineWidth = w; c.strokeStyle = col; c.lineCap = c.lineJoin = 'round'; c.setLineDash(opt.dash ? [w * 3, w * 2.6] : []);
        var p = new Path2D(sp.d);
        if (opt.fill && sp.closed) { c.fillStyle = WB.hexRgba(col, 0.18); c.fill(p); }
        c.stroke(p); c.restore();
      }
      function finishDraft() {
        var dr = draft;
        draft = null; fc.clearContext(fc.contextTop);
        var sp = draftPath(dr), w = shapeW();
        if (!sp.d || sp.size * zoom() < 4) return;
        var col = curColor(), fill = opt.fill && sp.closed;
        var obj = new F.Path(sp.d, Object.assign({
          fill: fill ? WB.hexRgba(col, 0.18) : '', stroke: col, strokeWidth: w, strokeUniform: true, strokeLineCap: 'round', strokeLineJoin: 'round',
          strokeDashArray: opt.dash ? [w * 3, w * 2.6] : null, lmK: 'shape', lmF: fill || undefined, perPixelTargetFind: true
        }, colorTag()));
        fc.add(obj); fc.requestRenderAll(); commit();
      }

      /* the eraser takes away whole strokes, shapes, text and formulas it touches (pictures and grids stay) */
      var eraseR = function () { return SIZES.eraser[opt.s]; };
      function hitObj(o, p, r) {
        var b = o.getBoundingRect();
        if (p.x < b.left - r || p.x > b.left + b.width + r || p.y < b.top - r || p.y > b.top + b.height + r) return false;
        if (o instanceof F.Path) {
          var m = F.util.invertTransform(o.calcTransformMatrix()), q = F.util.transformPoint(new F.Point(p.x, p.y), m), sc = Math.max(1e-6, Math.min(Math.abs(o.scaleX), Math.abs(o.scaleY)));
          var polys = o.__lmPolys || (o.__lmPolys = WB.flatten(o.path)), sw = o.stroke && o.strokeWidth ? (o.strokeUniform ? o.strokeWidth / sc : o.strokeWidth) / 2 : 0;
          return WB.hit(polys, q.x + o.pathOffset.x, q.y + o.pathOffset.y, r / sc + sw, o.lmK === 'ink' || o.lmK === 'hl' || !!o.lmF);
        }
        return o.containsPoint(new F.Point(p.x, p.y));
      }
      function eraseAt(p) {
        var r = eraseR() / zoom() / 2, last = erasing.last || p, steps = Math.max(1, Math.ceil(Math.hypot(p.x - last.x, p.y - last.y) / Math.max(r, 0.5)));
        erasing.last = p;
        var objs = fc.getObjects();
        for (var s = 1; s <= steps; s++) {
          var q = { x: last.x + (p.x - last.x) * s / steps, y: last.y + (p.y - last.y) * s / steps };
          for (var i = objs.length - 1; i >= 0; i--) {
            var o = objs[i];
            if (o.lmK === 'img' || o.lmK === 'axes' || o.isEditing) continue;
            if (hitObj(o, q, r)) { fc.remove(o); erasing.n++; objs = fc.getObjects(); }
          }
        }
        fc.requestRenderAll();
      }
      function eraserRing(vp) {
        var c = fc.contextTop;
        fc.clearContext(c);
        if (!vp) return;
        c.save(); c.beginPath(); c.arc(vp.x, vp.y, eraseR() / 2, 0, Math.PI * 2);
        c.lineWidth = 1.5; c.strokeStyle = th().dark ? 'rgba(255,255,255,.85)' : 'rgba(30,30,36,.75)'; c.fillStyle = th().dark ? 'rgba(255,255,255,.12)' : 'rgba(30,30,36,.08)';
        c.fill(); c.stroke(); c.restore();
      }

      fc.on('mouse:down', function (o) {
        if (busy || gest || pan) return;
        var p = o.scenePoint;
        if (tool === 'eraser') { erasing = { n: 0, last: null }; eraseAt(p); eraserRing(o.viewportPoint); }
        else if (tool === 'shape') { draft = { kind: opt.shape, a: { x: p.x, y: p.y }, b: { x: p.x, y: p.y }, shift: o.e.shiftKey, center: o.e.altKey }; }
        else if (tool === 'text') textAt0 = { x: p.x, y: p.y };
      });
      fc.on('mouse:move', function (o) {
        if (gest || pan) return;
        if (tool === 'eraser') { if (erasing) eraseAt(o.scenePoint); eraserRing(o.viewportPoint); }
        else if (draft) { draft.b = { x: o.scenePoint.x, y: o.scenePoint.y }; draft.shift = o.e.shiftKey; draft.center = o.e.altKey; drawDraft(); }
      });
      fc.on('mouse:up', function () {
        if (erasing) { var n = erasing.n; erasing = null; if (n) commit(); }
        if (draft) finishDraft();
        if (textAt0 && tool === 'text') { var q = textAt0; textAt0 = null; textAt(q); }
      });
      fc.on('object:modified', function () { commit(); });

      /* text: typed straight on the board (Vietnamese keyboards included); the tool hands over to Select afterwards */
      function textAt(p) {
        var t = new F.IText('', Object.assign({ left: p.x, top: p.y, originX: 'left', originY: 'top', fontSize: SIZES.text[opt.s] / zoom(), fill: curColor(), fontFamily: FONT, lmK: 'text', cursorColor: curColor(), editingBorderColor: '#1971C2' }, colorTag()));
        setTool('select');
        fc.add(t); fc.setActiveObject(t); t.enterEditing();
        if (t.hiddenTextarea) t.hiddenTextarea.focus();
      }
      fc.on('text:editing:exited', function (o) {
        var t = o.target;
        if (t && !String(t.text || '').trim()) fc.remove(t);
        fc.requestRenderAll(); commit();
      });
      fc.on('mouse:dblclick', function (o) {
        var t = o.target;
        if (!t || tool !== 'select') return;
        if (t.lmK === 'tex') openTex(t);
        else if (t.lmK === 'axes') openAxes(t);
      });

      /* ---------- formulas: MathJax SVG drawn into a sharp picture ---------- */
      function texPicture(latex, color, fs) {
        return loadMathJax().then(function () { return root.MathJax.tex2svgPromise(latex, { display: true }); }).then(function (node) {
          var svg = node.querySelector('svg');
          if (!svg || node.querySelector('[data-mjx-error], merror')) throw new Error('tex');
          var ex = fs * 0.442, w = parseFloat(svg.getAttribute('width')) * ex, h = parseFloat(svg.getAttribute('height')) * ex;
          if (!(w > 0 && h > 0)) throw new Error('tex');
          var pad = fs * 0.25, vb = svg.getAttribute('viewBox').split(/\s+/).map(Number), pu = vb[3] * pad / h, K = Math.max(1, Math.min(4, 4000 / Math.max(w + 2 * pad, h + 2 * pad)));
          var out = svg.cloneNode(true);
          out.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
          ['style', 'role', 'focusable', 'aria-hidden'].forEach(function (a) { out.removeAttribute(a); });
          out.setAttribute('viewBox', [vb[0] - pu, vb[1] - pu, vb[2] + 2 * pu, vb[3] + 2 * pu].join(' '));
          var PW = Math.ceil((w + 2 * pad) * K), PH = Math.ceil((h + 2 * pad) * K);
          out.setAttribute('width', PW); out.setAttribute('height', PH);
          var url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(out).replace(/currentColor/g, color));
          return new Promise(function (ok) {
            var img = new Image();
            img.onload = function () {
              try { var c = d.createElement('canvas'); c.width = PW; c.height = PH; c.getContext('2d').drawImage(img, 0, 0, PW, PH); ok({ url: c.toDataURL('image/png'), k: K }); }
              catch (e) { ok({ url: url, k: K }); }   // a browser that will not turn SVG into PNG keeps the SVG
            };
            img.onerror = function () { ok({ url: url, k: K }); };
            img.src = url;
          });
        });
      }
      function retex(o, latex) {
        return texPicture(latex, colorOf(o.lmC, o.lmCol), o.lmFs || 30).then(function (pic) {
          var keep = { sx: o.scaleX * (o.width || 1), sy: o.scaleY * (o.height || 1) };
          return o.setSrc(pic.url).then(function () { o.set({ scaleX: keep.sx / o.width, scaleY: keep.sy / o.height, lmTex: latex, lmTh: tkey() }); o.setCoords(); fc.requestRenderAll(); });
        });
      }

      /* ---------- dialogs (formula, coordinate grid) inside the board ---------- */
      var dlg = $('.wb-dlg'), dlgOk = null;
      function openDlg(title, body, okText, onOk) {
        $('#wb-dlg-h').textContent = title; $('.wb-dlg-b').innerHTML = body; $('.wb-dlg-err').textContent = ''; $('.wb-ok').textContent = okText; $('.wb-ok').disabled = false;
        dlgOk = onOk; dlg.hidden = false;
        brush.cancel(); draft = null; erasing = null; fc.clearContext(fc.contextTop);
      }
      function closeDlg() { dlg.hidden = true; $('.wb-dlg-b').innerHTML = ''; dlgOk = null; if (root.mathVirtualKeyboard && root.mathVirtualKeyboard.visible) root.mathVirtualKeyboard.hide(); }
      var dlgErr = function (m) { $('.wb-dlg-err').textContent = m || ''; };
      $('.wb-cancel').addEventListener('click', closeDlg);
      $('.wb-ok').addEventListener('click', function () { if (dlgOk) dlgOk(); });
      dlg.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); closeDlg(); } });

      function openTex(obj, at) {
        var center = at || null;
        openDlg(S.texH,
          '<p class="wb-dlg-l">' + esc(S.texField) + '</p><div class="wb-mf"><p class="tl-help">' + esc(S.texLoading) + '</p></div>' +
          '<div class="wb-tpl">' + S.tpl.map(function (t, i) { return '<button type="button" data-t="' + i + '">' + esc(t[0]) + '</button>'; }).join('') + '</div>' +
          '<label class="wb-dlg-l">' + esc(S.texCode) + '<textarea class="wb-tex" rows="2" spellcheck="false" autocapitalize="off"></textarea></label>',
          obj ? S.update : S.insert, done);
        var ta = $('.wb-tex'), mf = null;
        if (root.mathVirtualKeyboard) root.mathVirtualKeyboard.container = L.isFull(wrap) ? wrap : d.body;
        ta.value = obj ? obj.lmTex || '' : '';
        loadMathLive(vi).then(function () {
          if (dlg.hidden || !$('.wb-mf')) return;
          mf = d.createElement('math-field');
          mf.setAttribute('math-virtual-keyboard-policy', 'auto');
          mf.className = 'wb-mfield';
          if (root.mathVirtualKeyboard) root.mathVirtualKeyboard.container = L.isFull(wrap) ? wrap : d.body;
          $('.wb-mf').innerHTML = ''; $('.wb-mf').appendChild(mf);
          mf.value = ta.value;
          mf.addEventListener('input', function () { ta.value = mf.value; });
          setTimeout(function () { try { mf.focus(); } catch (e) {} }, 30);
        }).catch(function () { if ($('.wb-mf')) $('.wb-mf').innerHTML = '<p class="tl-help">' + esc(S.texFail) + '</p>'; ta.focus(); });
        ta.addEventListener('input', function () { if (mf) mf.value = ta.value; });
        $$('.wb-tpl button').forEach(function (b) {
          b.addEventListener('click', function () { var t = S.tpl[+b.getAttribute('data-t')][1]; if (mf) { mf.executeCommand(['insert', t]); ta.value = mf.value; mf.focus(); } else { ta.value += t; ta.focus(); } });
        });
        function done() {
          var latex = ta.value.trim();
          if (!latex) { dlgErr(S.texEmpty); return; }
          $('.wb-ok').disabled = true; dlgErr('');
          if (obj) { retex(obj, latex).then(function () { closeDlg(); commit(); }).catch(function () { $('.wb-ok').disabled = false; dlgErr(S.texBad); }); return; }
          var fs = SIZES.tex[opt.s] / zoom(), tag = colorTag();
          texPicture(latex, curColor(), fs).then(function (pic) {
            return F.FabricImage.fromURL(pic.url).then(function (img) {
              var c = center || viewCenter();
              img.set(Object.assign({ left: c.x, top: c.y, scaleX: 1 / pic.k, scaleY: 1 / pic.k, lmK: 'tex', lmTex: latex, lmFs: fs, lmTh: tkey() }, tag));
              closeDlg(); setTool('select'); fc.add(img); fc.setActiveObject(img); fc.requestRenderAll(); commit();
            });
          }).catch(function () { $('.wb-ok').disabled = false; dlgErr(S.texBad); });
        }
      }
      var viewCenter = function () { var v = fc.viewportTransform; return { x: (W / 2 - v[4]) / v[0], y: (H / 2 - v[5]) / v[0] }; };

      /* ---------- coordinate grid with graphs (expr.js reads the functions, no eval) ---------- */
      function buildAxes(r) {
        var fmt = function (v) { return X ? X.fmt(v, lang) : String(v); }, samples = [], i;
        for (i = 0; i < r.fns.length; i++) {
          var src = r.fns[i].replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=\s*/i, ''), f = X && X.tryCompile(src, { decimalComma: vi });
          if (!f) return { err: S.fnBad(r.fns[i]) };
          if (f.vars.some(function (v) { return v !== 'x'; })) return { err: S.fnVar(r.fns[i]) };
          samples.push(X.sample(function (x) { return f({ x: x }); }, r.xmin, r.xmax, r.ymin, r.ymax, 600));
        }
        var m = WB.axesModel(r, samples, fmt), objs = [], seg = function (list) { return list.map(function (s) { return 'M ' + s[0] + ' ' + s[1] + ' L ' + s[2] + ' ' + s[3]; }).join(' '); };
        if (m.grid.length) objs.push(new F.Path(seg(m.grid), { fill: '', stroke: colorOf(-1), strokeWidth: 1, lmC: -1 }));
        objs.push(new F.Path(seg(m.axes.concat(m.ticks)), { fill: '', stroke: colorOf(0), strokeWidth: 1.6, strokeLineCap: 'round', lmC: 0 }));
        objs.push(new F.Path(m.heads.map(function (t) { return 'M ' + t[0].join(' ') + ' L ' + t[1].join(' ') + ' L ' + t[2].join(' ') + ' Z'; }).join(' '), { fill: colorOf(0), stroke: '', lmC: 0 }));
        m.labels.forEach(function (l) {
          objs.push(new F.FabricText(l.t, { left: l.x, top: l.y, originX: l.ax, originY: l.ay, fontSize: m.fs, fill: colorOf(0), fontFamily: l.it ? 'Times New Roman, Times, serif' : FONT, fontStyle: l.it ? 'italic' : 'normal', lmC: 0 }));
        });
        var cc = [2, 1, 3];
        m.curves.forEach(function (polys, k) {
          if (!polys.length) return;
          objs.push(new F.Path(polys.map(function (pl) { return 'M ' + pl.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L '); }).join(' '), { fill: '', stroke: colorOf(cc[k]), strokeWidth: 2.5, strokeLineCap: 'round', strokeLineJoin: 'round', lmC: cc[k] }));
        });
        return { group: new F.Group(objs, { lmK: 'axes', lmAx: r, subTargetCheck: false, interactive: false, objectCaching: true }) };
      }
      function openAxes(obj, at) {
        var r = obj ? WB.axesOpts(obj.lmAx) || WB.axesOpts({}) : WB.axesOpts(store.get('axes', {})) || WB.axesOpts({});
        var n = function (cls, v) { return '<input type="text" inputmode="decimal" class="wb-n ' + cls + '" value="' + esc(String(v).replace('-', '−')) + '">'; };
        openDlg(S.axH,
          '<p class="wb-dlg-row"><b>x</b> ' + esc(S.from) + ' ' + n('wb-x0', r.xmin) + ' ' + esc(S.to) + ' ' + n('wb-x1', r.xmax) + '</p>' +
          '<p class="wb-dlg-row"><b>y</b> ' + esc(S.from) + ' ' + n('wb-y0', r.ymin) + ' ' + esc(S.to) + ' ' + n('wb-y1', r.ymax) + '</p>' +
          '<p class="wb-dlg-row">' + esc(S.unit) + ' <select class="wb-u">' + [24, 36, 48].map(function (u, i) { return '<option value="' + u + '"' + (u === r.unit ? ' selected' : '') + '>' + esc(S.units[i]) + '</option>'; }).join('') + '</select>' +
          ' <label><input type="checkbox" class="wb-g"' + (r.grid ? ' checked' : '') + '> ' + esc(S.gridOn) + '</label></p>' +
          '<label class="wb-dlg-l">' + esc(S.fns) + '<input type="text" class="wb-fns" spellcheck="false" autocapitalize="off" placeholder="' + esc(S.fnPh) + '" value="' + esc(r.fns.join('; ')) + '"></label>',
          obj ? S.update : S.insert, done);
        function done() {
          var q = WB.axesOpts({ xmin: $('.wb-x0').value, xmax: $('.wb-x1').value, ymin: $('.wb-y0').value, ymax: $('.wb-y1').value, unit: $('.wb-u').value, grid: $('.wb-g').checked, fns: $('.wb-fns').value.split(';') });
          if (!q) { dlgErr(S.axBad); return; }
          var b = buildAxes(q);
          if (b.err) { dlgErr(b.err); return; }
          var g = b.group;
          store.set('axes', { xmin: q.xmin, xmax: q.xmax, ymin: q.ymin, ymax: q.ymax, unit: q.unit, grid: q.grid });
          if (obj) {
            g.set({ left: obj.left, top: obj.top, originX: obj.originX, originY: obj.originY, angle: obj.angle, scaleX: obj.scaleX, scaleY: obj.scaleY });
            var idx = fc.getObjects().indexOf(obj);
            fc.remove(obj); fc.insertAt(Math.max(0, idx), g);
          } else {
            var c = at || viewCenter(), z = zoom();
            g.set({ left: c.x, top: c.y, scaleX: 1 / z, scaleY: 1 / z });
            fc.add(g);
          }
          g.setCoords(); closeDlg(); setTool('select'); fc.setActiveObject(g); fc.requestRenderAll(); commit();
        }
        setTimeout(function () { var f = $('.wb-x0'); if (f) f.focus(); }, 30);
      }

      /* ---------- pictures: file, paste, drag and drop ---------- */
      function addImage(file, at) {
        if (!file || !/^image\/(png|jpeg|webp|gif)$/.test(file.type)) { status(S.badImg); return; }
        if (file.size > 25 * 1024 * 1024) { status(S.bigImg); return; }
        var fr = new FileReader();
        fr.onerror = function () { status(S.badImg); };
        fr.onload = function () {
          var im = new Image();
          im.onerror = function () { status(S.badImg); };
          im.onload = function () {
            var sz = WB.imageSize(im.naturalWidth, im.naturalHeight, 2200), url = fr.result;
            if (sz.scaled || file.size > 1500000) {
              var c = d.createElement('canvas'); c.width = sz.w; c.height = sz.h; c.getContext('2d').drawImage(im, 0, 0, sz.w, sz.h);
              url = file.type === 'image/png' || file.type === 'image/gif' ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.88);
            }
            var id = Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
            board.imgs[id] = url;
            F.FabricImage.fromURL(url).then(function (img) {
              var z = zoom(), c2 = at || viewCenter(), s = Math.min(1 / z, (W * 0.6 / z) / img.width, (H * 0.6 / z) / img.height);
              img.set({ left: c2.x, top: c2.y, scaleX: s, scaleY: s, lmK: 'img', lmImg: id });
              setTool('select'); fc.add(img); fc.setActiveObject(img); fc.requestRenderAll(); commit();
            }).catch(function () { status(S.badImg); });
          };
          im.src = fr.result;
        };
        fr.readAsDataURL(file);
      }
      var imgF = $('.wb-imgf');
      imgF.addEventListener('change', function () { var f = imgF.files && imgF.files[0]; imgF.value = ''; if (f) addImage(f); });
      stage.addEventListener('dragover', function (e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) e.preventDefault(); });
      stage.addEventListener('drop', function (e) {
        var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (!f) return;
        e.preventDefault();
        var r = stage.getBoundingClientRect(), v = fc.viewportTransform;
        addImage(f, { x: (e.clientX - r.left - v[4]) / v[0], y: (e.clientY - r.top - v[5]) / v[0] });
      });
      var clip = null;
      d.addEventListener('paste', function (e) {
        if (!overStage && !L.isFull(wrap)) return;
        var t = e.target, tag = t && t.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable) || !dlg.hidden) return;
        var items = (e.clipboardData && e.clipboardData.items) || [];
        for (var i = 0; i < items.length; i++) if (items[i].kind === 'file' && /^image\//.test(items[i].type)) { e.preventDefault(); addImage(items[i].getAsFile()); return; }
        if (clip) { e.preventDefault(); pasteClip(); }
      });
      function copySel() {
        var objs = fc.getActiveObjects();
        if (!objs.length) return;
        Promise.all(objs.map(function (o) { return o.clone(PROPS); })).then(function (list) { clip = list; });
      }
      function pasteClip() {
        if (!clip) return;
        Promise.all(clip.map(function (o) { return o.clone(PROPS); })).then(function (list) {
          var off = 24 / zoom();
          fc.discardActiveObject();
          list.forEach(function (o) { o.set({ left: o.left + off, top: o.top + off }); fc.add(o); });
          clip = list;
          setTool('select', true);
          if (list.length === 1) fc.setActiveObject(list[0]); else fc.setActiveObject(new F.ActiveSelection(list, { canvas: fc }));
          fc.requestRenderAll(); commit();
        });
      }
      function duplicate() { var objs = fc.getActiveObjects(); if (!objs.length) return; Promise.all(objs.map(function (o) { return o.clone(PROPS); })).then(function (list) { clip = list; pasteClip(); }); }
      function deleteSel() {
        var objs = fc.getActiveObjects();
        if (!objs.length || objs.some(function (o) { return o.isEditing; })) return;
        fc.discardActiveObject(); objs.forEach(function (o) { fc.remove(o); }); fc.requestRenderAll(); commit();
      }

      /* ---------- the toolbar ---------- */
      $$('.wb-bar [data-tool]').forEach(function (b) {
        b.addEventListener('click', function () {
          var t = b.getAttribute('data-tool');
          if (t === 'image') { imgF.click(); return; }
          if (t === 'tex') { openTex(null); return; }
          if (t === 'axes') { openAxes(null); return; }
          setTool(t);
        });
      });
      var shp = $('.wb-shapes'), caret = $('.wb-caret');
      var shapesOpen = function (on) { shp.hidden = !on; caret.setAttribute('aria-expanded', on ? 'true' : 'false'); };
      caret.addEventListener('click', function (e) { e.stopPropagation(); shapesOpen(shp.hidden); });
      $$('.wb-shapes [data-shape]').forEach(function (b) { b.addEventListener('click', function () { opt.shape = b.getAttribute('data-shape'); saveOpt(); syncShapeBtn(); shapesOpen(false); setTool('shape'); }); });
      d.addEventListener('click', function (e) {
        if (!shp.hidden && !e.target.closest('.wb-shp')) shapesOpen(false);
        var fm = $('.wb-file');
        if (fm.open && !e.target.closest('.wb-file')) fm.open = false;
      });

      /* colours and sizes: for what comes next, and for what is selected */
      function applySel(fn) {
        var objs = fc.getActiveObjects();
        if (tool !== 'select' || !objs.length) return;
        var jobs = [];
        objs.forEach(function (o) { var j = fn(o); if (j && j.then) jobs.push(j); });
        fc.requestRenderAll();
        Promise.all(jobs).then(function () { fc.requestRenderAll(); commit(); });
      }
      function setColorOn(o) {
        delete o.lmC; delete o.lmCol;
        o.set(colorTag());
        if (o.lmK === 'tex') return retex(o, o.lmTex);
        if (o.lmK === 'img' || o.lmK === 'axes') return null;
        paint(o);
        return null;
      }
      $$('.wb-sw[data-c]').forEach(function (b) {
        b.addEventListener('click', function () { opt.c = +b.getAttribute('data-c'); saveOpt(); syncProps(); applySel(setColorOn); });
      });
      var cust = $('.wb-cust input');
      if (opt.cust) cust.value = opt.cust;
      cust.addEventListener('input', function () { opt.cust = cust.value; opt.c = -2; saveOpt(); syncProps(); });
      cust.addEventListener('change', function () { opt.cust = cust.value; opt.c = -2; saveOpt(); syncProps(); applySel(setColorOn); });
      $$('.wb-sz').forEach(function (b) {
        b.addEventListener('click', function () {
          opt.s = +b.getAttribute('data-s'); saveOpt(); syncProps();
          applySel(function (o) {
            if (o.lmK === 'shape') { var w = SIZES.shape[opt.s] / zoom(); o.set({ strokeWidth: w, strokeDashArray: o.strokeDashArray ? [w * 3, w * 2.6] : null }); }
            else if (o.lmK === 'text') o.set('fontSize', SIZES.text[opt.s] / zoom() / (o.scaleY || 1));
          });
        });
      });
      $('.wb-fill').addEventListener('click', function () {
        opt.fill = !opt.fill; saveOpt(); syncProps();
        applySel(function (o) { if (o.lmK === 'shape' && /Z\s*$/i.test(o.path.map(function (c) { return c[0]; }).join(''))) { o.lmF = opt.fill || undefined; paint(o); } });
      });
      $('.wb-dash').addEventListener('click', function () {
        opt.dash = !opt.dash; saveOpt(); syncProps();
        applySel(function (o) { if (o.lmK === 'shape') o.set('strokeDashArray', opt.dash ? [o.strokeWidth * 3, o.strokeWidth * 2.6] : null); });
      });
      $('.wb-undo').addEventListener('click', undo);
      $('.wb-redo').addEventListener('click', redo);
      $('.wb-del').addEventListener('click', deleteSel);
      $('.wb-dup').addEventListener('click', duplicate);
      $('.wb-front').addEventListener('click', function () { fc.getActiveObjects().forEach(function (o) { fc.bringObjectToFront(o); }); fc.requestRenderAll(); commit(); });
      $('.wb-back').addEventListener('click', function () { fc.getActiveObjects().slice().reverse().forEach(function (o) { fc.sendObjectToBack(o); }); fc.requestRenderAll(); commit(); });
      $('.wb-edit').addEventListener('click', function () {
        var o = fc.getActiveObject();
        if (!o) return;
        if (o.lmK === 'tex') openTex(o); else if (o.lmK === 'axes') openAxes(o);
        else if (o.lmK === 'text' && o.enterEditing) { o.enterEditing(); o.selectAll(); if (o.hiddenTextarea) o.hiddenTextarea.focus(); fc.requestRenderAll(); }
      });
      $('.wb-zin').addEventListener('click', function () { zoomAt(zoom() * 1.25); });
      $('.wb-zout').addEventListener('click', function () { zoomAt(zoom() / 1.25); });
      $('.wb-zl').addEventListener('click', function () { zoomAt(1); });
      $('.wb-fit').addEventListener('click', fitAll);

      var themeSel = $('.wb-theme'), gridSel = $('.wb-grid');
      themeSel.value = board.theme; gridSel.value = board.grid;
      themeSel.addEventListener('change', function () {
        board.theme = WB.THEMES[themeSel.value] ? themeSel.value : 'white';
        wrap.setAttribute('data-board', board.theme);
        syncProps(); drawBg(true);
        recolor(fc.getObjects()).then(function () { fc.requestRenderAll(); lastSnap = snap(); changed(); });
      });
      gridSel.addEventListener('change', function () { board.grid = WB.GRIDS.indexOf(gridSel.value) >= 0 ? gridSel.value : 'none'; drawBg(true); dirty = true; persist(); });

      /* full screen: the whole board, with its toolbars */
      var fullBtn = $('.wb-full');
      fullBtn.addEventListener('click', function () { L.fullscreen(wrap); });
      L.onFull(function () {
        var on = L.isFull(wrap);
        fullBtn.innerHTML = icon(on ? 'unfull' : 'full'); fullBtn.title = on ? S.unfull : S.full; fullBtn.setAttribute('aria-label', fullBtn.title); fullBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        setTimeout(resize, 60);
      });

      /* ---------- pages ---------- */
      function syncPages() {
        $('.wb-pno').textContent = S.page(board.cur + 1, board.pages.length);
        $('.wb-pprev').disabled = board.cur === 0; $('.wb-pnext').disabled = board.cur >= board.pages.length - 1;
      }
      function showPage(i) {
        board.cur = i;
        var p = board.pages[i];
        hist = p.h || { u: [], r: [] };
        return loadObjects(p.objects).then(function () { setVpt(p.vpt || [1, 0, 0, 1, 0, 0]); lastSnap = snap(); syncPages(); syncUndo(); drawBg(true); });
      }
      function goPage(i) {
        if (busy || i < 0 || i >= board.pages.length || i === board.cur) return;
        brush.cancel(); fc.discardActiveObject(); pageNow();
        showPage(i).then(function () { dirty = true; persist(); });
      }
      $('.wb-pprev').addEventListener('click', function () { goPage(board.cur - 1); });
      $('.wb-pnext').addEventListener('click', function () { goPage(board.cur + 1); });
      $('.wb-padd').addEventListener('click', function () {
        if (busy) return;
        fc.discardActiveObject(); pageNow();
        board.pages.splice(board.cur + 1, 0, { objects: [], vpt: [1, 0, 0, 1, 0, 0] });
        showPage(board.cur + 1).then(function () { dirty = true; persist(); });
      });
      var pdel = $('.wb-pdel'), delArmed = 0;
      pdel.addEventListener('click', function () {
        if (busy) return;
        if (!delArmed) { delArmed = setTimeout(function () { delArmed = 0; pdel.classList.remove('wb-armed'); status(''); }, 3500); pdel.classList.add('wb-armed'); status(S.delSure, true); return; }
        clearTimeout(delArmed); delArmed = 0; pdel.classList.remove('wb-armed'); status('');
        if (board.pages.length === 1) { fc.discardActiveObject(); fc.remove.apply(fc, fc.getObjects()); fc.requestRenderAll(); commit(); return; }
        board.pages.splice(board.cur, 1);
        showPage(Math.min(board.cur, board.pages.length - 1)).then(function () { dirty = true; persist(); });
      });

      /* ---------- files: save, open, PNG, PDF, print ---------- */
      function pageCanvas(objs) {
        var el = d.createElement('canvas'), sc = new F.StaticCanvas(el, { width: 10, height: 10, enableRetinaScaling: false, renderOnAddRemove: false });
        return sc.loadFromJSON({ objects: WB.refsIn(JSON.parse(JSON.stringify(objs || [])), board.imgs) }).then(function () { return recolor(sc.getObjects()); }).then(function () {
          var bb = null;
          sc.getObjects().forEach(function (o) { var b = o.getBoundingRect(); bb = bb ? { l: Math.min(bb.l, b.left), t: Math.min(bb.t, b.top), r: Math.max(bb.r, b.left + b.width), b: Math.max(bb.b, b.top + b.height) } : { l: b.left, t: b.top, r: b.left + b.width, b: b.top + b.height }; });
          var v = fc.viewportTransform, rect = bb ? { x: bb.l - 40, y: bb.t - 40, w: bb.r - bb.l + 80, h: bb.b - bb.t + 80 } : { x: -v[4] / v[0], y: -v[5] / v[0], w: W / v[0], h: H / v[0] };
          var s = Math.max(0.2, Math.min(2, 4000 / Math.max(rect.w, rect.h)));
          sc.viewportTransform = [1, 0, 0, 1, 0, 0];
          var objsCanvas = sc.toCanvasElement(s, { left: rect.x, top: rect.y, width: rect.w, height: rect.h });
          var out = d.createElement('canvas'); out.width = objsCanvas.width; out.height = objsCanvas.height;
          var c = out.getContext('2d');
          c.fillStyle = th().bg; c.fillRect(0, 0, out.width, out.height);
          paintGrid(c, [s, 0, 0, s, -rect.x * s, -rect.y * s], rect, 1);
          c.drawImage(objsCanvas, 0, 0);
          sc.dispose();
          return out;
        });
      }
      function allPages() { pageNow(); var list = board.pages.map(function (p) { return p.objects; }), out = []; return list.reduce(function (pr, objs) { return pr.then(function () { return pageCanvas(objs).then(function (c) { out.push(c); }); }); }, Promise.resolve()).then(function () { return out; }); }
      function act(a) {
        $('.wb-file').open = false;
        if (busy) return;
        if (a === 'save') { L.download(WB.fileName(lang), JSON.stringify(boardData(true)), 'application/json'); status(S.done); }
        else if (a === 'open') $('.wb-boardf').click();
        else if (a === 'png') {
          status(S.making, true); pageNow();
          pageCanvas(board.pages[board.cur].objects).then(function (c) {
            c.toBlob(function (b) {
              if (!b) { status(S.pdfFail); return; }
              var u = URL.createObjectURL(b), x = d.createElement('a'); x.href = u; x.download = WB.fileName(lang, null, 'png', board.pages.length > 1 ? board.cur + 1 : 0); d.body.appendChild(x); x.click();
              setTimeout(function () { URL.revokeObjectURL(u); x.remove(); }, 1000); status(S.done);
            }, 'image/png');
          }).catch(function () { status(S.pdfFail); });
        } else if (a === 'pdf') {
          status(S.making, true);
          Promise.all([loadPdf(), allPages()]).then(function (res) {
            var PDF = res[0], pages = res[1], doc = null;
            pages.forEach(function (c, i) {
              var lay = WB.pdfLayout(c.width, c.height);
              if (!doc) doc = new PDF({ orientation: lay.orient, unit: 'mm', format: 'a4', compress: true }); else doc.addPage('a4', lay.orient);
              doc.addImage(c.toDataURL('image/jpeg', 0.9), 'JPEG', lay.x, lay.y, lay.w, lay.h);
              doc.setFontSize(8); doc.setTextColor(140); doc.text('lemonmath.com  -  ' + (i + 1) + '/' + pages.length, lay.pw / 2, lay.ph - 5, { align: 'center' });
            });
            doc.save(WB.fileName(lang, null, 'pdf')); status(S.done);
          }).catch(function (e) { if (root.console) console.error(e); status(S.pdfFail); });
        } else if (a === 'print') {
          status(S.making, true);
          allPages().then(function (pages) {
            var land = pages.filter(function (c) { return c.width > c.height; }).length * 2 >= pages.length;
            var f = d.createElement('iframe');
            f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0';
            d.body.appendChild(f);
            var w = f.contentWindow, doc = w.document;
            doc.open();
            doc.write('<!doctype html><html><head><meta charset="utf-8"><title>' + esc(vi ? 'Bảng viết' : 'Whiteboard') + '</title><style>@page{size:A4 ' + (land ? 'landscape' : 'portrait') + ';margin:10mm}html,body{margin:0}div{height:' + (land ? '186mm' : '273mm') + ';display:flex;align-items:center;justify-content:center;page-break-after:always;break-after:page}div:last-child{page-break-after:auto;break-after:auto}img{max-width:100%;max-height:100%}</style></head><body>' +
              pages.map(function (c) { return '<div><img src="' + c.toDataURL('image/png') + '" alt=""></div>'; }).join('') + '</body></html>');
            doc.close();
            var go = function () { status(''); try { w.focus(); w.print(); } catch (e) {} setTimeout(function () { f.remove(); }, 60000); };
            var imgs = doc.images, left = imgs.length;
            if (!left) go(); else Array.prototype.forEach.call(imgs, function (im) { if (im.complete) { if (!--left) go(); } else im.onload = im.onerror = function () { if (!--left) go(); }; });
          }).catch(function () { status(S.pdfFail); });
        } else if (a === 'clear') {
          if (!fc.getObjects().length) return;
          fc.discardActiveObject(); fc.remove.apply(fc, fc.getObjects()); fc.requestRenderAll(); commit(); status(S.cleared);
        }
      }
      $$('.wb-menu [data-act]').forEach(function (b) { b.addEventListener('click', function () { act(b.getAttribute('data-act')); }); });
      var boardF = $('.wb-boardf');
      boardF.addEventListener('change', function () {
        var f = boardF.files && boardF.files[0];
        boardF.value = '';
        if (!f) return;
        if (f.size > 60 * 1024 * 1024) { status(S.bigFile); return; }
        var fr = new FileReader();
        fr.onload = function () {
          var nb = null;
          try { nb = WB.cleanBoard(JSON.parse(String(fr.result || ''))); } catch (e) { nb = null; }
          if (!nb) { status(S.badFile); return; }
          var prev = boardData(false);
          openBoard(nb).then(function () {
            status(S.opened, true, { text: S.restore, fn: function () { var b = WB.cleanBoard(prev); if (b) openBoard(b).then(function () { status(S.restored); }); } });
          });
        };
        fr.onerror = function () { status(S.badFile); };
        fr.readAsText(f, 'utf-8');
      });
      function openBoard(nb) {
        board = nb;
        themeSel.value = board.theme; gridSel.value = board.grid; wrap.setAttribute('data-board', board.theme);
        syncProps();
        return showPage(board.cur).then(function () { dirty = true; persist(); });
      }

      /* ---------- keys ---------- */
      d.addEventListener('keydown', function (e) {
        var t = e.target, tag = t && t.tagName, act0 = fc.getActiveObject();
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'MATH-FIELD' || (t && t.isContentEditable) || (act0 && act0.isEditing)) return;
        if (!dlg.hidden) return;
        var here = overStage || L.isFull(wrap) || wrap.contains(d.activeElement);
        if (!here) return;
        var k = (e.key || '').toLowerCase(), mod = e.ctrlKey || e.metaKey;
        if ((k === ' ' || k === 'enter') && (tag === 'BUTTON' || tag === 'SUMMARY' || tag === 'A' || tag === 'LABEL')) return;
        if (mod && k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
        if (mod && k === 'y') { e.preventDefault(); redo(); return; }
        if (mod && k === 'd') { e.preventDefault(); duplicate(); return; }
        if (mod && k === 'c') { if (fc.getActiveObjects().length) copySel(); return; }
        if (mod && k === 'a' && tool === 'select') { e.preventDefault(); var all = fc.getObjects(); if (all.length) { fc.setActiveObject(new F.ActiveSelection(all, { canvas: fc })); fc.requestRenderAll(); } return; }
        if (mod || e.altKey) return;
        if ((k === 'delete' || k === 'backspace') && fc.getActiveObjects().length) { e.preventDefault(); deleteSel(); return; }
        if (k === ' ') { e.preventDefault(); if (!spaceHeld) { spaceHeld = true; stage.classList.add('wb-space'); } return; }
        if (k === 'escape') { fc.discardActiveObject(); fc.requestRenderAll(); shapesOpen(false); return; }
        if (k === 'pagedown') { e.preventDefault(); goPage(board.cur + 1); return; }
        if (k === 'pageup') { e.preventDefault(); goPage(board.cur - 1); return; }
        if (k === '+' || k === '=') { zoomAt(zoom() * 1.25); return; }
        if (k === '-' || k === '_') { zoomAt(zoom() / 1.25); return; }
        if (k === '0') { zoomAt(1); return; }
        var map = { v: 'select', h: 'hand', p: 'pen', m: 'hl', e: 'eraser', t: 'text' }, sh = { l: 'line', a: 'arrow', r: 'rect', o: 'ellipse' };
        if (map[k]) { e.preventDefault(); setTool(map[k]); }
        else if (k === 'f') { e.preventDefault(); openTex(null); }
        else if (k === 'g') { e.preventDefault(); openAxes(null); }
        else if (sh[k]) { e.preventDefault(); opt.shape = sh[k]; saveOpt(); syncShapeBtn(); setTool('shape'); }
        else if (k === 'i') { e.preventDefault(); imgF.click(); }
      });
      d.addEventListener('keyup', function (e) { if (e.key === ' ' && spaceHeld) { spaceHeld = false; stage.classList.remove('wb-space'); } });

      function syncEmpty() { $('.wb-empty').hidden = !!fc.getObjects().length || board.pages.length > 1; }

      /* ---------- go ---------- */
      syncShapeBtn(); setTool(tool); syncSel();
      showPage(board.cur).then(function () { drawBg(true); syncEmpty(); });
      root.__lmWB = { fc: fc, board: function () { return boardData(false); }, setTool: setTool, undo: undo, redo: redo, page: goPage };   // for the automatic tests
    }
  });
}
