'use strict';

/*
 * Lemonmath figures: turns small text descriptions into inline SVG at build time.
 *   :::graph    function graphs, points, lines, shaded regions
 *   :::diagram  geometry diagrams (triangles, vectors, circles, angles)
 * Both draw with CSS variables, so they follow light/dark mode.
 */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f = (n) => (Math.round(n * 100) / 100).toString();

/* ---------------- expressions: the same reader as the browser (assets/tools/expr.js) ---------------- */
const X = require('../assets/tools/expr.js');
const { fractionPieces } = require('./plain-fractions.js');
const { drawPieces } = require('./svg-fractions.js');
let PARAMS = {};   // slider values of the graph being drawn (static picture = the default values)
function compile(src, allowed) {
  let fn;
  try { fn = X.compile(src); } catch (e) { throw new Error('không đọc được biểu thức "' + src + '" (' + e.message + ')'); }
  const ok = ['x', 'y'].concat(allowed || Object.keys(PARAMS));
  const bad = fn.vars.filter((v) => ok.indexOf(v) < 0);
  if (bad.length) throw new Error('biểu thức "' + src + '" dùng chữ ' + bad.join(', ') + ' chưa khai báo (thêm dòng "slider: ' + bad[0] + ' = 1 ; -5..5")');
  return (x, y) => fn(Object.assign({}, PARAMS, { x, y }));
}

/* ---------------- shared drawing helpers ---------------- */
/* Every label records an estimated box, so the picture can grow to fit its words (no clipped labels). */
let BOXES = null;
const CHAR_W = { fl: 8.6, 'fl i': 8.2, ft: 6.4 };
const FONT_PX = { fl: 15, 'fl i': 17, ft: 11 };
function fitViewBox(W, H) {
  let a = 0, b = 0, c = W, d = H;
  (BOXES || []).forEach((r) => { a = Math.min(a, r[0]); b = Math.min(b, r[1]); c = Math.max(c, r[2]); d = Math.max(d, r[3]); });
  BOXES = null;
  const m = 6;
  if (a < 0) a -= m; if (b < 0) b -= m; if (c > W) c += m; if (d > H) d += m;
  return { vb: f(a) + ' ' + f(b) + ' ' + f(c - a) + ' ' + f(d - b), w: Math.round(c - a) };
}
/* the same label for the interactive picture: assets/graph.js draws ⁅5¦8⁆ as a stacked fraction */
function marked(text) {
  const pieces = text ? fractionPieces(text) : null;
  return pieces ? pieces.map((p) => (p.t != null ? p.t : '⁅' + p.n + '¦' + p.d + '⁆')).join('') : text && text.replace(/\\\//g, '/');
}
function label(text, x, y, cls, anchor, pos) {
  const stacked = fractionPieces(text);
  if (stacked) {                                            // 5/8 → tử trên, mẫu dưới (tools/svg-fractions.js)
    const size = FONT_PX[cls || 'fl'] || 15;
    // a stacked fraction is taller than a line of text: keep it clear of the point it names
    const dy = /^above/.test(pos || '') ? -0.5 * size : /^below/.test(pos || '') || (cls === 'ft' && anchor === 'middle') ? 0.42 * size : 0;
    const d = drawPieces(stacked, { x, y: y + dy, size, anchor: anchor || 'middle', attrs: 'class="' + (cls || 'fl').replace(' i', '') + ' ffrac"' });
    if (BOXES) BOXES.push(d.box);
    return d.svg;
  }
  text = String(text).replace(/\\\//g, '/').replace(/\^([n\d])(?!\w)/g, (q, c) => 'ⁿ⁰¹²³⁴⁵⁶⁷⁸⁹'['n0123456789'.indexOf(c)]);
  if (BOXES) {
    const k = cls || 'fl', plain = String(text).replace(/_/g, '');
    const w = plain.length * (CHAR_W[k] || 8.6), fp = FONT_PX[k] || 15;
    const al = anchor || 'middle';
    const left = al === 'start' ? x : al === 'end' ? x - w : x - w / 2;
    BOXES.push([left, y - fp * 0.8, left + w, y + fp * 0.3]);
  }
  // "A_1" -> subscript, "2^x", "2^√2" -> superscript, plain text otherwise
  const raise = (s) => esc(s).replace(/\^(√?\w+)/g, '<tspan dy="-6" font-size="72%">$1</tspan><tspan dy="6">\u200b</tspan>');
  const parts = String(text).split(/_(\w+)/);
  let inner = '';
  parts.forEach((p, k) => {
    if (!p) return;
    inner += k % 2 ? '<tspan class="sub" dy="4" font-size="70%">' + esc(p) + '</tspan><tspan dy="-4"> </tspan>' : raise(p);
  });
  return '<text class="' + (cls || 'fl') + '" x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '">' + inner + '</text>';
}

const POS = {
  above: [0, -9, 'middle'], below: [0, 17, 'middle'], left: [-9, 5, 'end'], right: [9, 5, 'start'],
  'above-left': [-8, -8, 'end'], 'above-right': [8, -8, 'start'], 'below-left': [-8, 16, 'end'], 'below-right': [8, 16, 'start']
};

function parseLabelText(s) {
  const m = /"([^"]*)"/.exec(s);
  return m ? m[1] : '';
}

function niceStep(span, target) {
  const raw = span / target;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const r = raw / p;
  return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p;
}

function wrap(svg, o, data) {
  const cap = o.caption ? '<figcaption>' + o.captionHtml + '</figcaption>' : '';
  return '<figure class="figure ' + o.cls + '"' + (data ? ' data-graph="' + esc(JSON.stringify(data)) + '"' : '') + '>' + svg + cap + '</figure>';
}

/* ---------------- :::graph ---------------- */
/** "(-b/(2a), c - 1) \"S\" above" -> ['-b/(2a)', 'c - 1']: the first bracket and its partner, split at the comma between them */
function splitPoint(s) {
  const i = s.indexOf('(');
  if (i < 0) return null;
  let d = 0, comma = -1;
  for (let k = i; k < s.length; k++) {
    if (s[k] === '(') d++;
    else if (s[k] === ')') { d--; if (!d) return comma > 0 ? [s.slice(i + 1, comma).trim(), s.slice(comma + 1, k).trim()] : null; }
    else if (s[k] === ',' && d === 1) comma = k;
  }
  return null;
}
function exploration(body) {
  const rows = body.split('\n').filter(l => /^\s*drag\s*:/.test(l));
  if (!rows.length) return null;
  const kind = rows[0].split(':').slice(1).join(':').trim();
  if (rows.length > 1 || !'half system trig sum scale dot sign line circle ellipse'.split(' ').includes(kind))
    throw Error('drag: cần đúng một kiểu hình hợp lệ, nhận được ' + rows.join(', '));
  const range = kind === 'trig' ? 1.4 : kind === 'line' ? 11 : 7;
  return { drag: kind, x: [-range, range], y: [-range, range], plots: [] };
}
function graph(body, o) {
  const drag = exploration(body);
  if (drag) body = body.replace(/^ *drag *:.*\n?/m, '');
  const cfg = { plots: [], points: [], hlines: [], vlines: [], segs: [], regions: [], fills: [], labels: [], sliders: [], alt: '' };
  let xr = null, yr = null;
  const lines = body.split('\n').map((l) => l.trim()).filter(Boolean);
  // sliders first: "slider: a = 1 ; -3..3 ; 0.5" (name = start value ; range ; step). The printed picture uses the start values;
  // the interactive picture (assets/graph.js) lets the reader move them.
  PARAMS = {};
  lines.forEach((line) => {
    const m = /^slider:\s*([a-df-wz])\s*=\s*(-?[\d.]+)\s*;\s*(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)\s*(?:;\s*([\d.]+))?\s*$/.exec(line);
    if (/^slider:/.test(line) && !m) throw new Error('slider phải có dạng "slider: a = 1 ; -3..3" hoặc "slider: a = 1 ; -3..3 ; 0.5" (một chữ cái, không dùng x, y, e): "' + line + '"');
    if (!m) return;
    const sl = { n: m[1], v: parseFloat(m[2]), min: parseFloat(m[3]), max: parseFloat(m[4]), step: m[5] ? parseFloat(m[5]) : 0 };
    if (!(sl.min < sl.max) || sl.v < sl.min || sl.v > sl.max) throw new Error('slider ' + sl.n + ': giá trị đầu phải nằm trong khoảng: "' + line + '"');
    if (!sl.step) sl.step = niceStep(sl.max - sl.min, 40);
    cfg.sliders.push(sl); PARAMS[sl.n] = sl.v;
  });
  lines.forEach((line) => {
    const m = /^([a-z]+):\s*(.*)$/.exec(line);
    if (!m) throw new Error('dòng không hiểu trong :::graph: "' + line + '"');
    const key = m[1], val = m[2];
    if (key === 'slider') return;
    const rng = () => { const r = /^(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)$/.exec(val); if (!r) throw new Error('khoảng phải có dạng "-4..4": "' + line + '"'); return [parseFloat(r[1]), parseFloat(r[2])]; };
    const pt = (s) => {
      const r = /\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/.exec(s);
      if (r) return [parseFloat(r[1]), parseFloat(r[2])];
      // with sliders a point may follow them: point: (-b/(2a), c - b^2/(4a)) "S"
      const xy = cfg.sliders.length ? splitPoint(s) : null;
      if (!xy) throw new Error('toạ độ điểm phải có dạng (1, 2): "' + line + '"');
      const fx = compile(xy[0]), fy = compile(xy[1]), p = [fx(0, 0), fy(0, 0)];
      if (!isFinite(p[0]) || !isFinite(p[1])) throw new Error('điểm không xác định với giá trị đầu của slider: "' + line + '"');
      p.src = xy;
      return p;
    };
    const dashed = /;\s*dashed\s*$/.test(val);
    const clean = val.replace(/;\s*dashed\s*$/, '');
    if (key === 'alt') cfg.alt = val;
    else if (key === 'x') xr = rng();
    else if (key === 'y') yr = rng();
    else if (key === 'plot') {
      const parts = clean.split(';').map((t) => t.trim());
      let dom = null;
      if (parts[1] && /\.\./.test(parts[1])) { const r = /^(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)$/.exec(parts[1]); if (r) dom = [parseFloat(r[1]), parseFloat(r[2])]; }
      cfg.plots.push({ fn: compile(parts[0]), src: parts[0], dom, dashed: dashed || parts.indexOf('dashed') > 0 });
    }
    else if (key === 'point' || key === 'open') cfg.points.push({ p: pt(val), text: parseLabelText(val), open: key === 'open', pos: (/"\s+([a-z-]+)\s*$/.exec(val) || [])[1] });
    else if (key === 'vline') cfg.vlines.push({ v: parseFloat(clean), dashed });
    else if (key === 'hline') cfg.hlines.push({ v: parseFloat(clean), dashed });
    else if (key === 'segment') { const ps = clean.match(/\([^)]*\)/g); if (!ps || ps.length < 2) throw new Error('segment cần hai điểm: "' + line + '"'); cfg.segs.push({ a: pt(ps[0]), b: pt(ps[1]), dashed }); }
    else if (key === 'region') {
      const r = /^(.*?)(<=|>=|<|>)(.*)$/.exec(val);
      if (!r) throw new Error('region cần dấu <=, >=, < hoặc >: "' + line + '"');
      const L = compile(r[1]), R = compile(r[3]);
      const g = (x, y) => L(x, y) - R(x, y);
      const c0 = g(0, 0), a = g(1, 0) - c0, b = g(0, 1) - c0; // a*x + b*y + c0 (op) 0
      cfg.regions.push({ a, b, c: c0, op: r[2] });
    }
    else if (key === 'fill') {
      const parts = clean.split(';').map((t) => t.trim());
      const dr = /^(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)$/.exec(parts[parts.length - 1] || '');
      if (parts.length < 2 || !dr) throw new Error('fill cần dạng "fill: f(x) ; g(x) ; a..b" (g(x) có thể là 0): "' + line + '"');
      cfg.fills.push({ top: compile(parts[0]), bot: compile(parts.length > 2 ? parts[1] : '0'), dom: [parseFloat(dr[1]), parseFloat(dr[2])] });
    }
    else if (key === 'label') cfg.labels.push({ p: pt(val), text: parseLabelText(val) });
    else if (key === 'shape') { if (!/^(free|equal)$/.test(val.trim())) throw new Error('shape chỉ nhận "free" (trục không cùng đơn vị, như biểu đồ dữ liệu) hoặc "equal": "' + line + '"'); cfg.shape = val.trim(); }
    else throw new Error('từ khoá không có trong :::graph: "' + key + '"');
  });
  if (!xr || !yr) throw new Error(':::graph cần có dòng "x: a..b" và "y: c..d"');
  if (!cfg.alt) throw new Error(':::graph cần có dòng "alt: mô tả hình" (cho người khiếm thị và Google)');

  BOXES = [];
  // number line: only points and segments on y = 0 -> draw just the x-axis, no y-axis or grid rows
  const nline = !cfg.plots.length && !cfg.regions.length && !cfg.fills.length && !cfg.hlines.length && !cfg.vlines.length && cfg.labels.every((l) => Math.abs(l.p[1]) <= 1) &&
    cfg.points.every((p) => p.p[1] === 0) && cfg.segs.every((g) => g.a[1] === 0 && g.b[1] === 0);
  if (nline) yr = [-1, 1];
  const padL = 30, padR = 14, padT = 12, padB = 26;
  // Graphs are drawn on a canvas 2/3 of the old 440 px (31/12/2026, chủ dự án: "Nhỏ đi 33.33% thay vì 25%, bảo đảm độ sắc nét cao").
  // Only the drawing area shrinks: labels and tick numbers keep their pixel size, so they stay readable and sharp.
  // Number lines keep the full width (they are not function graphs).
  const ks = nline ? 1 : 2 / 3;
  let pw = 440 * ks - padL - padR;
  const ratio = (yr[1] - yr[0]) / (xr[1] - xr[0]);
  let ph = pw * ratio;
  if (nline) { ph = 56; }
  else if (cfg.shape === 'free' || ratio > 4 || ratio < 0.2) { ph = 260 * ks; } // units of very different size (money vs km, height vs time): fixed shape
  else if (ph > 340 * ks) { pw = pw * 340 * ks / ph; ph = 340 * ks; } // keep the true shape: make the picture narrower, never stretch it
  const ph2 = nline ? ph : Math.max(120 * ks, ph);
  const W = Math.round(pw + padL + padR);
  const H = Math.round(ph2 + padT + padB);
  const X = (x) => padL + (x - xr[0]) / (xr[1] - xr[0]) * pw;
  const Y = (y) => padT + (yr[1] - y) / (yr[1] - yr[0]) * ph2;
  const clip = ' clip-path="url(#c' + o.uid + ')"';
  let s = '<clipPath id="c' + o.uid + '"><rect x="' + padL + '" y="' + padT + '" width="' + f(pw) + '" height="' + f(ph2) + '"/></clipPath>';
  const sx = niceStep(xr[1] - xr[0], 8), sy = niceStep(yr[1] - yr[0], 6);
  // boxes of the point labels, so tick numbers that would sit under them are left out
  const ptBoxes = cfg.points.filter((p) => p.text).map((p) => {
    const pp = POS[p.pos] || POS['above-right'], x = X(p.p[0]) + pp[0], y = Y(p.p[1]) + pp[1];
    const w = p.text.length * CHAR_W.fl, left = pp[2] === 'start' ? x : pp[2] === 'end' ? x - w : x - w / 2;
    return [left - 2, y - 13, left + w + 2, y + 5];
  });
  const freeAt = (x, y, anchor) => {
    const w = 18, left = anchor === 'end' ? x - w : x - w / 2;
    return !ptBoxes.some((b) => left < b[2] && left + w > b[0] && y - 9 < b[3] && y + 2 > b[1]);
  };
  // grid + ticks
  // tick numbers: as many decimals as the step needs; Vietnamese pages use a decimal comma
  const tick = (v, st) => { const dp = Math.max(0, -Math.floor(Math.log10(st) + 1e-9)); let t = (Math.abs(v) < 1e-12 ? 0 : v).toFixed(dp); return o.lang === 'vi' ? t.replace('.', ',') : t; };
  for (let x = Math.ceil(xr[0] / sx) * sx; x <= xr[1] + 1e-9; x += sx) {
    s += '<line class="fg" x1="' + f(X(x)) + '" y1="' + padT + '" x2="' + f(X(x)) + '" y2="' + (padT + ph2) + '"/>';
    if ((Math.abs(x) > 1e-9 || nline) && freeAt(X(x), Y(Math.min(Math.max(0, yr[0]), yr[1])) + 14, 'middle')) s += label(tick(x, sx), X(x), Y(Math.min(Math.max(0, yr[0]), yr[1])) + 14, 'ft');
  }
  for (let y = Math.ceil(yr[0] / sy) * sy; !nline && y <= yr[1] + 1e-9; y += sy) {
    s += '<line class="fg" x1="' + padL + '" y1="' + f(Y(y)) + '" x2="' + (padL + pw) + '" y2="' + f(Y(y)) + '"/>';
    if (Math.abs(y) > 1e-9 && freeAt(X(Math.min(Math.max(0, xr[0]), xr[1])) - 5, Y(y) + 4, 'end')) s += label(tick(y, sy), X(Math.min(Math.max(0, xr[0]), xr[1])) - 5, Y(y) + 4, 'ft', 'end');
  }
  const ox = X(Math.min(Math.max(0, xr[0]), xr[1])), oy = Y(Math.min(Math.max(0, yr[0]), yr[1]));
  s += '<line class="fa" x1="' + padL + '" y1="' + f(oy) + '" x2="' + (padL + pw) + '" y2="' + f(oy) + '"/>';
  if (!nline) s += '<line class="fa" x1="' + f(ox) + '" y1="' + padT + '" x2="' + f(ox) + '" y2="' + (padT + ph2) + '"/>';
  s += label('x', padL + pw - 4, oy - 6, 'fl', 'end') + (nline ? '' : label('y', ox + 9, padT + 10, 'fl', 'start'));
  if (!nline && freeAt(ox - 7, oy + 14, 'end')) s += label('O', ox - 7, oy + 14, 'ft', 'end');

  // shaded region: intersection of half-planes, clipped from the viewport rectangle
  if (cfg.regions.length) {
    let poly = [[xr[0], yr[0]], [xr[1], yr[0]], [xr[1], yr[1]], [xr[0], yr[1]]];
    cfg.regions.forEach((rg) => {
      const inside = (p) => { const v = rg.a * p[0] + rg.b * p[1] + rg.c; return rg.op[0] === '<' ? v <= 1e-9 : v >= -1e-9; };
      const out = [];
      for (let k = 0; k < poly.length; k++) {
        const A = poly[k], B = poly[(k + 1) % poly.length];
        const ia = inside(A), ib = inside(B);
        if (ia) out.push(A);
        if (ia !== ib) {
          const va = rg.a * A[0] + rg.b * A[1] + rg.c, vb = rg.a * B[0] + rg.b * B[1] + rg.c;
          const t = va / (va - vb);
          out.push([A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]);
        }
      }
      poly = out;
    });
    if (poly.length >= 3) s += '<polygon class="freg" points="' + poly.map((p) => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '"/>';
    cfg.regions.forEach((rg) => {
      const strict = rg.op.length === 1;
      let p1, p2;
      if (Math.abs(rg.b) > 1e-12) { p1 = [xr[0], -(rg.a * xr[0] + rg.c) / rg.b]; p2 = [xr[1], -(rg.a * xr[1] + rg.c) / rg.b]; }
      else { const x0 = -rg.c / rg.a; p1 = [x0, yr[0]]; p2 = [x0, yr[1]]; }
      s += '<line' + clip + ' class="fbound' + (strict ? ' dash' : '') + '" x1="' + f(X(p1[0])) + '" y1="' + f(Y(p1[1])) + '" x2="' + f(X(p2[0])) + '" y2="' + f(Y(p2[1])) + '"/>';
    });
  }
  // area between two curves (e.g. under a graph, for integrals)
  cfg.fills.forEach((fl) => {
    const N = 160, up = [], dn = [];
    const cl = (y) => Math.min(Math.max(y, yr[0]), yr[1]);
    for (let k = 0; k <= N; k++) {
      const x = fl.dom[0] + (fl.dom[1] - fl.dom[0]) * k / N;
      const t = fl.top(x, 0), b = fl.bot(x, 0);
      if (!isFinite(t) || !isFinite(b)) continue;
      up.push(f(X(x)) + ',' + f(Y(cl(t))));
      dn.push(f(X(x)) + ',' + f(Y(cl(b))));
    }
    if (up.length > 1) s += '<polygon class="freg" points="' + up.concat(dn.reverse()).join(' ') + '"/>';
  });
  cfg.vlines.forEach((l) => { s += '<line' + clip + ' class="fcurve' + (l.dashed ? ' dash' : '') + '" x1="' + f(X(l.v)) + '" y1="' + padT + '" x2="' + f(X(l.v)) + '" y2="' + (padT + ph2) + '"/>'; });
  cfg.hlines.forEach((l) => { s += '<line' + clip + ' class="fcurve' + (l.dashed ? ' dash' : '') + '" x1="' + padL + '" y1="' + f(Y(l.v)) + '" x2="' + (padL + pw) + '" y2="' + f(Y(l.v)) + '"/>'; });
  cfg.segs.forEach((g) => { s += '<line' + clip + ' class="fcurve' + (g.dashed ? ' dash' : '') + '" x1="' + f(X(g.a[0])) + '" y1="' + f(Y(g.a[1])) + '" x2="' + f(X(g.b[0])) + '" y2="' + f(Y(g.b[1])) + '"/>'; });
  // curves (broken into pieces where the function is undefined or leaves the picture)
  cfg.plots.forEach((pl) => {
    const a = pl.dom ? pl.dom[0] : xr[0], b = pl.dom ? pl.dom[1] : xr[1];
    const N = 400;
    let d = '', pen = false, prev = null;
    const lo = yr[0] - (yr[1] - yr[0]) * 2, hi = yr[1] + (yr[1] - yr[0]) * 2;
    for (let k = 0; k <= N; k++) {
      const x = a + (b - a) * k / N;
      const y = pl.fn(x, 0);
      if (!isFinite(y) || y < lo || y > hi || (prev !== null && Math.abs(y - prev) > (yr[1] - yr[0]) * 1.2)) { pen = false; prev = isFinite(y) ? y : null; continue; }
      d += (pen ? 'L' : 'M') + f(X(x)) + ' ' + f(Y(y));
      pen = true; prev = y;
    }
    s += '<path class="fcurve' + (pl.dashed ? ' dash' : '') + '"' + clip + ' d="' + d + '"/>';
  });
  cfg.points.forEach((p) => {
    s += '<circle class="' + (p.open ? 'fpt open' : 'fpt') + '" cx="' + f(X(p.p[0])) + '" cy="' + f(Y(p.p[1])) + '" r="4.5"/>';
    if (p.text) { const pp = POS[p.pos] || POS['above-right']; s += label(p.text, X(p.p[0]) + pp[0], Y(p.p[1]) + pp[1], 'fl', pp[2], p.pos || 'above-right'); }
  });
  cfg.labels.forEach((l) => { s += label(l.text, X(l.p[0]), Y(l.p[1]), 'fl'); });

  const fit = fitViewBox(W, H);
  const svg = '<svg class="fsvg" viewBox="' + fit.vb + '" style="max-width:' + fit.w + 'px" role="img" aria-label="' + esc(cfg.alt) + '">' + s + '</svg>';
  // function graphs can also be opened as an interactive picture (assets/graph.js + JSXGraph): zoom, move, read off points,
  // move the sliders. Shaded regions and areas stay printed pictures only.
  const live = cfg.plots.length && !cfg.regions.length && !cfg.fills.length && !nline;
  const data = live ? {
    x: xr, y: yr, free: cfg.shape === 'free' || undefined, alt: cfg.alt,
    plots: cfg.plots.map((p) => ({ f: p.src, dom: p.dom || undefined, dash: p.dashed || undefined })),
    points: cfg.points.length ? cfg.points.map((p) => ({ p: p.p.src || p.p, t: marked(p.text) || undefined, open: p.open || undefined, pos: p.pos || undefined })) : undefined,
    segs: cfg.segs.length ? cfg.segs.map((g) => [g.a, g.b, g.dashed ? 1 : 0]) : undefined,
    vl: cfg.vlines.length ? cfg.vlines.map((l) => [l.v, l.dashed ? 1 : 0]) : undefined,
    hl: cfg.hlines.length ? cfg.hlines.map((l) => [l.v, l.dashed ? 1 : 0]) : undefined,
    labels: cfg.labels.length ? cfg.labels.map((l) => ({ p: l.p.src || l.p, t: marked(l.text) })) : undefined,
    sliders: cfg.sliders.length ? cfg.sliders : undefined
  } : null;
  PARAMS = {};
  return wrap(svg, o, drag || data);
}

/* ---------------- :::diagram ---------------- */
function diagram(body, o) {
  const drag = exploration(body);
  if (drag) body = body.replace(/^ *drag *:.*\n?/m, '');
  const pts = {};
  const items = [];
  let alt = '', axes = false, grid = false;
  const extraPts = [];
  const need = (n, line) => { if (!pts[n]) throw new Error('điểm "' + n + '" chưa được khai báo trước dòng: "' + line + '"'); return pts[n]; };
  body.split('\n').map((l) => l.trim()).filter(Boolean).forEach((line) => {
    let m;
    if ((m = /^alt:\s*(.*)$/.exec(line))) { alt = m[1]; return; }
    if (line === 'axes') { axes = true; return; }
    if (line === 'grid') { grid = true; return; }
    if ((m = /^point\s+(\S+)\s+(-?[\d.]+)\s*,\s*(-?[\d.]+)(?:\s+([a-z-]+))?\s*(?:"([^"]*)")?\s*$/.exec(line))) {
      pts[m[1]] = { x: parseFloat(m[2]), y: parseFloat(m[3]), pos: m[4], text: m[5] != null ? m[5] : m[1] };
      items.push({ t: 'point', n: m[1] }); return;
    }
    if ((m = /^(segment|arrow)\s+(\S+)\s+(\S+)((?:\s+dashed)?)(?:\s+"([^"]*)")?\s*$/.exec(line))) {
      need(m[2], line); need(m[3], line);
      items.push({ t: m[1], a: m[2], b: m[3], dashed: !!m[4].trim(), text: m[5] }); return;
    }
    if ((m = /^polygon\s+([^"]+?)\s*$/.exec(line))) {
      const names = m[1].split(/\s+/); names.forEach((n) => need(n, line));
      items.push({ t: 'polygon', names }); return;
    }
    if ((m = /^circle\s+(\S+)\s+(-?[\d.]+)\s*$/.exec(line))) { need(m[1], line); items.push({ t: 'circle', c: m[1], r: parseFloat(m[2]) }); return; }
    if ((m = /^(angle|right)\s+(\S+)\s+(\S+)\s+(\S+)(?:\s+"([^"]*)")?\s*$/.exec(line))) {
      need(m[2], line); need(m[3], line); need(m[4], line);
      items.push({ t: m[1], a: m[2], v: m[3], b: m[4], text: m[5] }); return;
    }
    if ((m = /^mark\s+(\S+)\s+(\S+)\s+([123])\s*$/.exec(line))) { need(m[1], line); need(m[2], line); items.push({ t: 'mark', a: m[1], b: m[2], n: parseInt(m[3], 10) }); return; }
    if ((m = /^label\s+(-?[\d.]+)\s*,\s*(-?[\d.]+)\s+"([^"]*)"\s*$/.exec(line))) { items.push({ t: 'label', x: parseFloat(m[1]), y: parseFloat(m[2]), text: m[3] }); extraPts.push([parseFloat(m[1]), parseFloat(m[2])]); return; }
    throw new Error('dòng không hiểu trong :::diagram: "' + line + '"');
  });
  if (!alt) throw new Error(':::diagram cần có dòng "alt: mô tả hình" (cho người khiếm thị và Google)');
  const names = Object.keys(pts);
  if (!names.length) throw new Error(':::diagram chưa có điểm nào');

  // bounding box in math units (include circles and free labels)
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const grow = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
  names.forEach((n) => grow(pts[n].x, pts[n].y));
  extraPts.forEach((p) => grow(p[0], p[1]));
  items.filter((i) => i.t === 'circle').forEach((c) => { const P = pts[c.c]; grow(P.x - c.r, P.y - c.r); grow(P.x + c.r, P.y + c.r); });
  if (axes) grow(0, 0);
  const spanX = Math.max(x1 - x0, 1e-6), spanY = Math.max(y1 - y0, 1e-6);
  const maxW = 400, maxH = 300, pad = 34;
  const scale = Math.min((maxW - 2 * pad) / spanX, (maxH - 2 * pad) / spanY);
  const W = Math.round(spanX * scale + 2 * pad), H = Math.round(spanY * scale + 2 * pad);
  const X = (x) => pad + (x - x0) * scale;
  const Y = (y) => H - pad - (y - y0) * scale;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;

  BOXES = [];
  let s = '<defs><marker id="ah' + o.uid + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="farrowhead"/></marker></defs>';
  if (grid) {
    for (let x = Math.ceil(x0); x <= x1; x++) s += '<line class="fg" x1="' + f(X(x)) + '" y1="' + pad / 2 + '" x2="' + f(X(x)) + '" y2="' + (H - pad / 2) + '"/>';
    for (let y = Math.ceil(y0); y <= y1; y++) s += '<line class="fg" x1="' + pad / 2 + '" y1="' + f(Y(y)) + '" x2="' + (W - pad / 2) + '" y2="' + f(Y(y)) + '"/>';
  }
  if (axes) {
    s += '<line class="fa" x1="' + pad / 2 + '" y1="' + f(Y(0)) + '" x2="' + (W - pad / 2) + '" y2="' + f(Y(0)) + '"/>';
    s += '<line class="fa" x1="' + f(X(0)) + '" y1="' + pad / 2 + '" x2="' + f(X(0)) + '" y2="' + (H - pad / 2) + '"/>';
    s += label('x', W - pad / 2 - 4, Y(0) - 6, 'fl', 'end') + label('y', X(0) + 9, pad / 2 + 8, 'fl', 'start');
  }
  // fills first
  items.filter((i) => i.t === 'polygon').forEach((p) => {
    s += '<polygon class="fpoly" points="' + p.names.map((n) => f(X(pts[n].x)) + ',' + f(Y(pts[n].y))).join(' ') + '"/>';
  });
  items.forEach((it) => {
    if (it.t === 'polygon') {
      s += '<polygon class="fseg nofill" points="' + it.names.map((n) => f(X(pts[n].x)) + ',' + f(Y(pts[n].y))).join(' ') + '"/>';
    } else if (it.t === 'segment' || it.t === 'arrow') {
      const A = pts[it.a], B = pts[it.b];
      s += '<line class="' + (it.t === 'arrow' ? 'fvec' : 'fseg') + (it.dashed ? ' dash' : '') + '" x1="' + f(X(A.x)) + '" y1="' + f(Y(A.y)) + '" x2="' + f(X(B.x)) + '" y2="' + f(Y(B.y)) + '"' +
        (it.t === 'arrow' ? ' marker-end="url(#ah' + o.uid + ')"' : '') + '/>';
      if (it.text) {
        const mx = (X(A.x) + X(B.x)) / 2, my = (Y(A.y) + Y(B.y)) / 2;
        const dx = X(B.x) - X(A.x), dy = Y(B.y) - Y(A.y), len = Math.hypot(dx, dy) || 1;
        // push the label to the side of the line that faces away from the picture's centre
        let nx = -dy / len, ny = dx / len;
        if (nx * (mx - X(cx)) + ny * (my - Y(cy)) < 0) { nx = -nx; ny = -ny; }
        s += label(it.text, mx + nx * 13, my + ny * 13 + 4, 'fl i');
      }
    } else if (it.t === 'circle') {
      const C = pts[it.c];
      s += '<circle class="fseg nofill" cx="' + f(X(C.x)) + '" cy="' + f(Y(C.y)) + '" r="' + f(it.r * scale) + '"/>';
    } else if (it.t === 'angle' || it.t === 'right') {
      const A = pts[it.a], V = pts[it.v], B = pts[it.b];
      const a1 = Math.atan2(-(A.y - V.y), A.x - V.x), a2 = Math.atan2(-(B.y - V.y), B.x - V.x); // screen angles
      let da = a2 - a1; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      const vx = X(V.x), vy = Y(V.y);
      if (it.t === 'right') {
        const r = 12, u1 = [Math.cos(a1), Math.sin(a1)], u2 = [Math.cos(a2), Math.sin(a2)];
        const p1 = [vx + u1[0] * r, vy + u1[1] * r], p3 = [vx + u2[0] * r, vy + u2[1] * r], p2 = [p1[0] + u2[0] * r, p1[1] + u2[1] * r];
        s += '<polyline class="fang" points="' + [p1, p2, p3].map((p) => f(p[0]) + ',' + f(p[1])).join(' ') + '"/>';
      } else {
        const r = 22;
        const sx = vx + r * Math.cos(a1), sy = vy + r * Math.sin(a1), ex = vx + r * Math.cos(a1 + da), ey = vy + r * Math.sin(a1 + da);
        s += '<path class="fang" d="M' + f(sx) + ' ' + f(sy) + ' A' + r + ' ' + r + ' 0 0 ' + (da > 0 ? 1 : 0) + ' ' + f(ex) + ' ' + f(ey) + '"/>';
        if (it.text) { const am = a1 + da / 2; s += label(it.text, vx + (r + 12) * Math.cos(am), vy + (r + 12) * Math.sin(am) + 4, 'fl i'); }
      }
    } else if (it.t === 'mark') {
      const A = pts[it.a], B = pts[it.b];
      const mx = (X(A.x) + X(B.x)) / 2, my = (Y(A.y) + Y(B.y)) / 2;
      const dx = X(B.x) - X(A.x), dy = Y(B.y) - Y(A.y), len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len, tx = dx / len, ty = dy / len;
      for (let k = 0; k < it.n; k++) {
        const off = (k - (it.n - 1) / 2) * 5;
        s += '<line class="fseg" x1="' + f(mx + tx * off - nx * 5) + '" y1="' + f(my + ty * off - ny * 5) + '" x2="' + f(mx + tx * off + nx * 5) + '" y2="' + f(my + ty * off + ny * 5) + '"/>';
      }
    } else if (it.t === 'label') {
      s += label(it.text, X(it.x), Y(it.y) + 4, 'fl i');
    }
  });
  // points on top
  names.forEach((n) => {
    const P = pts[n];
    if (P.text !== '') s += '<circle class="fpt" cx="' + f(X(P.x)) + '" cy="' + f(Y(P.y)) + '" r="3.6"/>';
    if (P.text) {
      let pos = P.pos;
      if (!pos) {
        const dx = P.x - cx, dy = P.y - cy;
        const h = Math.abs(dx) * scale > 8 ? (dx > 0 ? 'right' : 'left') : '';
        const v = Math.abs(dy) * scale > 8 ? (dy > 0 ? 'above' : 'below') : '';
        pos = v && h ? v + '-' + h : (v || h || 'above');
      }
      const pp = POS[pos];
      if (!pp) throw new Error('vị trí nhãn không hợp lệ: "' + pos + '" (above, below, left, right, above-left...)');
      s += label(P.text, X(P.x) + pp[0], Y(P.y) + pp[1], 'fl i', pp[2], pos);
    }
  });
  const fit = fitViewBox(W, H);
  const svg = '<svg class="fsvg" viewBox="' + fit.vb + '" style="max-width:' + fit.w + 'px" role="img" aria-label="' + esc(alt) + '">' + s + '</svg>';
  return wrap(svg, o, drag);
}

module.exports = { graph, diagram, compile };
