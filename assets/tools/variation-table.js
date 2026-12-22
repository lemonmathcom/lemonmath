/* Lemonmath · LemonMath Tools · Variation Table & Sign Chart Maker.
 *
 * Build Vietnamese-textbook style variation tables (bảng biến thiên) and sign charts (bảng xét dấu) by hand: x marks,
 * sign rows (+, −, 0, ‖ undefined, | separator) and variation rows (values at the top, middle or bottom; arrows drawn
 * automatically from one value to the next; split values either side of an undefined point). Everything typed is TeX,
 * drawn with MathJax (self-hosted, loaded only here) so the picture is crisp; until it loads, a plain-text stand-in is shown.
 * layout() is pure and unit-tested; the page turns its shapes into one SVG used for the preview, SVG, PNG, PDF, copying and
 * printing. The table is kept on this device only.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (root.LMT) vtUI(root, api);
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  var SIGN_NODE = ['', '0', '||', '|'], SIGN_CELL = ['+', '-', ''], POS = ['t', 'm', 'b'];
  function s(x, n) { return String(x == null ? '' : x).slice(0, n || 60); }
  function vnode(x) { x = x || {}; return { v: s(x.v), p: POS.indexOf(x.p) >= 0 ? x.p : 'm' }; }
  /** a table with every value checked; at least 2 and at most 12 x marks, at most 8 rows */
  function clean(m) {
    m = m || {};
    var xs = (Array.isArray(m.xs) ? m.xs : []).slice(0, 12).map(function (x) { return s(x); });
    while (xs.length < 2) xs.push('');
    var n = xs.length;
    var rows = (Array.isArray(m.rows) ? m.rows : []).slice(0, 8).map(function (r) {
      r = r || {};
      if (r.t === 'var') {
        var nodes = []; for (var i = 0; i < n; i++) { var q = (r.nodes || [])[i] || {}; nodes.push(q.u ? { u: true, l: vnode(q.l), r: vnode(q.r) } : vnode(q)); }
        return { t: 'var', label: s(r.label), nodes: nodes };
      }
      var sn = [], sc = [];
      for (var j = 0; j < n; j++) sn.push(SIGN_NODE.indexOf((r.nodes || [])[j]) >= 0 ? r.nodes[j] : '');
      for (var k = 0; k < n - 1; k++) sc.push(SIGN_CELL.indexOf((r.cells || [])[k]) >= 0 ? r.cells[k] : '');
      return { t: 'sign', label: s(r.label), nodes: sn, cells: sc };
    });
    return { xlabel: s(m.xlabel == null ? 'x' : m.xlabel, 20), xs: xs, rows: rows };
  }
  /** add an x mark after position i (shifting the rows with it), or remove mark i */
  function addCol(m, i) {
    m = clean(m); if (m.xs.length >= 12) return m;
    m.xs.splice(i + 1, 0, '');
    m.rows.forEach(function (r) {
      if (r.t === 'var') r.nodes.splice(i + 1, 0, { v: '', p: 'm' });
      else { r.nodes.splice(i + 1, 0, ''); r.cells.splice(i + 1, 0, r.cells[i] || ''); }
    });
    return clean(m);
  }
  function delCol(m, i) {
    m = clean(m); if (m.xs.length <= 2) return m;
    m.xs.splice(i, 1);
    m.rows.forEach(function (r) { r.nodes.splice(i, 1); if (r.t === 'sign') r.cells.splice(Math.min(i, r.cells.length - 1), 1); });
    return clean(m);
  }
  /** direction of the arrow between var nodes i and i+1: 'up' | 'down' | 'flat' */
  function arrowDir(row, i) {
    var a = row.nodes[i], b = row.nodes[i + 1], pa = (a.u ? a.r : a).p, pb = (b.u ? b.l : b).p, R = { t: 0, m: 1, b: 2 };
    return R[pa] > R[pb] ? 'up' : R[pa] < R[pb] ? 'down' : 'flat';
  }
  /**
   * table -> { w, h, items } in pixels. measure(tex) -> { w, h } (MathJax in the page, an estimate in tests).
   * items: l line, a arrow, t formula { x, y (centre), tex, anchor 'c' | 'l' | 'r' }
   */
  function layout(input, measure) {
    var m = clean(input), n = m.xs.length, it = [], INK = '#111827';
    var M = function (tex) { return tex ? measure(tex) : { w: 0, h: 0 }; };
    var labels = [m.xlabel].concat(m.rows.map(function (r) { return r.label; }));
    var lw = Math.max(56, Math.max.apply(null, labels.map(function (t) { return M(t).w; })) + 30);
    function nodeW(i) {
      var w = M(m.xs[i]).w;
      m.rows.forEach(function (r) {
        var q = r.nodes[i];
        if (r.t === 'var') w = Math.max(w, q.u ? M(q.l.v).w + M(q.r.v).w + 18 : M(q.v).w);
        else w = Math.max(w, q === '0' ? M('0').w : 6);
      });
      return w;
    }
    var cw = []; for (var i = 0; i < n; i++) cw.push(nodeW(i));
    var X = [lw + Math.max(30, cw[0] / 2 + 16)];
    for (i = 0; i < n - 1; i++) {
      var signW = 0; m.rows.forEach(function (r) { if (r.t === 'sign') signW = Math.max(signW, M(r.cells[i] === '-' ? '-' : '+').w); });
      X.push(X[i] + Math.max(76, (cw[i] + cw[i + 1]) / 2 + 56, signW + 40));
    }
    var W = X[n - 1] + Math.max(30, cw[n - 1] / 2 + 16), y = 0, rowsY = [];
    var xh = Math.max(40, M(m.xs.reduce(function (a, b) { return M(b).h > M(a).h ? b : a; }, 'x')).h + 18);
    rowsY.push([0, xh]); y = xh;
    m.rows.forEach(function (r) {
      var h;
      if (r.t === 'var') { var vh = 18; r.nodes.forEach(function (q) { [q.u ? q.l : q, q.u ? q.r : q].forEach(function (z) { vh = Math.max(vh, M(z.v).h); }); }); h = Math.max(100, vh * 2 + 56); }
      else h = Math.max(40, M(r.label).h + 18);
      rowsY.push([y, h]); y += h;
    });
    var H = y;
    function L(x1, y1, x2, y2, w, dash) { it.push({ t: 'l', x1: x1, y1: y1, x2: x2, y2: y2, w: w || 1.2, c: INK, dash: dash || null }); }
    function T(x, yy, tex, anchor) { if (tex) it.push({ t: 't', x: x, y: yy, tex: tex, anchor: anchor || 'c' }); }
    // frame, the label column, row borders
    L(0, 0, W, 0); L(0, H, W, H); L(0, 0, 0, H); L(W, 0, W, H); L(lw, 0, lw, H);
    rowsY.forEach(function (ry, k) { if (k) L(0, ry[0], W, ry[0]); });
    // labels and x marks
    T(lw / 2, xh / 2, m.xlabel);
    m.xs.forEach(function (x, k) { T(X[k], xh / 2, x); });
    m.rows.forEach(function (r, k) {
      var top = rowsY[k + 1][0], h = rowsY[k + 1][1], mid = top + h / 2;
      T(lw / 2, mid, r.label);
      if (r.t === 'sign') {
        r.nodes.forEach(function (q, j) {
          if (q === '0') T(X[j], mid, '0');
          if (q === '||') { L(X[j] - 2.2, top, X[j] - 2.2, top + h); L(X[j] + 2.2, top, X[j] + 2.2, top + h); }
          if (q === '|') L(X[j], top, X[j], top + h, 0.8, [3, 3]);
        });
        r.cells.forEach(function (c, j) { if (c) T((X[j] + X[j + 1]) / 2, mid, c === '-' ? '-' : '+'); });
        return;
      }
      var pad = 10;
      function yOf(z) { var hh = M(z.v).h || 18; return z.p === 't' ? top + pad + hh / 2 : z.p === 'b' ? top + h - pad - hh / 2 : mid; }
      var ends = [];   // for each node: where an arrow may leave (right side) and arrive (left side)
      r.nodes.forEach(function (q, j) {
        if (q.u) {
          L(X[j] - 2.2, top, X[j] - 2.2, top + h); L(X[j] + 2.2, top, X[j] + 2.2, top + h);
          var wl = M(q.l.v).w, wr = M(q.r.v).w, yl = yOf(q.l), yr = yOf(q.r);
          T(X[j] - 7, yl, q.l.v, 'r'); T(X[j] + 7, yr, q.r.v, 'l');
          ends.push({ inX: X[j] - 7 - wl - 6, inY: yl, outX: X[j] + 7 + wr + 6, outY: yr });
        } else {
          var w = M(q.v).w, yy = yOf(q);
          T(X[j], yy, q.v);
          ends.push({ inX: X[j] - (w ? w / 2 + 6 : 4), inY: yy, outX: X[j] + (w ? w / 2 + 6 : 4), outY: yy });
        }
      });
      for (var j = 0; j < r.nodes.length - 1; j++) {
        var a = ends[j], b = ends[j + 1];
        if (b.inX - a.outX < 8) continue;
        var dir = arrowDir(r, j), dy = dir === 'flat' ? 0 : 6;
        it.push({ t: 'a', x1: a.outX, y1: a.outY + (dir === 'down' ? dy : dir === 'up' ? -dy : 0), x2: b.inX, y2: b.inY + (dir === 'down' ? -dy : dir === 'up' ? dy : 0), w: 1.3, c: INK, dir: dir });
      }
    });
    return { w: Math.ceil(W), h: Math.ceil(H), items: it, model: m, X: X };
  }
  var T0 = {   // ready-made tables
    cubic: { xlabel: 'x', xs: ['-\\infty', '-1', '1', '+\\infty'], rows: [
      { t: 'sign', label: "y'", nodes: ['', '0', '0', ''], cells: ['+', '-', '+'] },
      { t: 'var', label: 'y', nodes: [{ v: '-\\infty', p: 'b' }, { v: '3', p: 't' }, { v: '-1', p: 'b' }, { v: '+\\infty', p: 't' }] }] },
    quadratic: { xlabel: 'x', xs: ['-\\infty', '2', '+\\infty'], rows: [
      { t: 'sign', label: "y'", nodes: ['', '0', ''], cells: ['-', '+'] },
      { t: 'var', label: 'y', nodes: [{ v: '+\\infty', p: 't' }, { v: '-1', p: 'b' }, { v: '+\\infty', p: 't' }] }] },
    quartic: { xlabel: 'x', xs: ['-\\infty', '-1', '0', '1', '+\\infty'], rows: [
      { t: 'sign', label: "y'", nodes: ['', '0', '0', '0', ''], cells: ['-', '+', '-', '+'] },
      { t: 'var', label: 'y', nodes: [{ v: '+\\infty', p: 't' }, { v: '2', p: 'b' }, { v: '3', p: 't' }, { v: '2', p: 'b' }, { v: '+\\infty', p: 't' }] }] },
    homographic: { xlabel: 'x', xs: ['-\\infty', '1', '+\\infty'], rows: [
      { t: 'sign', label: "y'", nodes: ['', '||', ''], cells: ['-', '-'] },
      { t: 'var', label: 'y', nodes: [{ v: '1', p: 't' }, { u: true, l: { v: '-\\infty', p: 'b' }, r: { v: '+\\infty', p: 't' } }, { v: '1', p: 'b' }] }] },
    trinomial: { xlabel: 'x', xs: ['-\\infty', '1', '2', '+\\infty'], rows: [
      { t: 'sign', label: 'f(x)', nodes: ['', '0', '0', ''], cells: ['+', '-', '+'] }] },
    quotient: { xlabel: 'x', xs: ['-\\infty', '-2', '1', '+\\infty'], rows: [
      { t: 'sign', label: 'x-1', nodes: ['', '', '0', ''], cells: ['-', '-', '+'] },
      { t: 'sign', label: 'x+2', nodes: ['', '0', '', ''], cells: ['-', '+', '+'] },
      { t: 'sign', label: 'f(x)', nodes: ['', '||', '0', ''], cells: ['+', '-', '+'] }] }
  };
  /** a stand-in for a formula before MathJax arrives */
  function plain(tex) {
    return String(tex || '').replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/\\sqrt\{([^{}]*)\}/g, '√$1').replace(/\\infty/g, '∞').replace(/\\pm/g, '±')
      .replace(/\\(left|right|,|;|!)/g, '').replace(/\\pi/g, 'π').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '').replace(/-/g, '−').replace(/\^2/g, '²').replace(/\^3/g, '³');
  }
  return { clean: clean, addCol: addCol, delCol: delCol, arrowDir: arrowDir, layout: layout, templates: T0, plain: plain };
});

function vtUI(root, V) {
  'use strict';
  var L = root.LMT, d = root.document;
  L.tool('variation-table', function (app, ctx) {
    var vi = ctx.vi, esc = L.esc, store = ctx.store;
    var S = vi ? {
      tpl: 'Bắt đầu từ mẫu', tpls: { cubic: 'Hàm bậc ba có hai cực trị', quadratic: 'Hàm bậc hai (a > 0)', quartic: 'Hàm trùng phương y = x⁴ − 2x² + 3', homographic: 'Hàm phân thức y = (x + 1)/(x − 1)', trinomial: 'Xét dấu tam thức bậc hai', quotient: 'Xét dấu một thương' }, choose: '— chọn mẫu —',
      addCol: '+ Thêm mốc x', addSign: '+ Dòng xét dấu', addVar: '+ Dòng biến thiên', sign: 'Dòng dấu', vary: 'Biến thiên', del: 'Xoá', up: 'Lên', down: 'Xuống', delCol: 'Xoá cột này',
      pos: { t: 'trên', m: 'giữa', b: 'dưới' }, undef: 'Không xác định (‖)', left: 'bên trái', right: 'bên phải', nodeOpts: { '': '(trống)', '0': '0', '||': '‖ không xác định', '|': '| kẻ phân cách' },
      help: 'Gõ công thức kiểu LaTeX: -\\infty, +\\infty, \\dfrac{1}{2}, \\sqrt{3}, y\', f(x). Bấm vào một ô rồi bấm nút kí hiệu để chèn nhanh.', ins: 'Chèn vào ô đang chọn:',
      preview: 'Xem trước', png: 'Tải PNG', svg: 'Tải SVG', pdf: 'Tải PDF', copy: '📋 Chép ảnh (dán vào Word)', print: '🖨 In', copied: 'Đã chép ảnh. Mở Word rồi bấm Ctrl+V để dán.', made: function (n) { return 'Đã tạo ' + n + '.'; },
      noCopy: 'Trình duyệt này chưa cho chép ảnh, mình tải file PNG thay nhé.', loading: 'Đang tải bộ vẽ công thức…', file: 'bang-bien-thien', undo: 'Hoàn tác', xrow: 'Dòng x'
    } : {
      tpl: 'Start from a template', tpls: { cubic: 'Cubic with two turning points', quadratic: 'Quadratic (a > 0)', quartic: 'Quartic y = x⁴ − 2x² + 3', homographic: 'Rational y = (x + 1)/(x − 1)', trinomial: 'Sign chart of a quadratic', quotient: 'Sign chart of a quotient' }, choose: '— choose —',
      addCol: '+ Add an x mark', addSign: '+ Sign row', addVar: '+ Variation row', sign: 'Sign row', vary: 'Variation', del: 'Delete', up: 'Up', down: 'Down', delCol: 'Delete this column',
      pos: { t: 'top', m: 'middle', b: 'bottom' }, undef: 'Undefined (‖)', left: 'left', right: 'right', nodeOpts: { '': '(blank)', '0': '0', '||': '‖ undefined', '|': '| divider' },
      help: 'Type formulas as LaTeX: -\\infty, +\\infty, \\dfrac{1}{2}, \\sqrt{3}, y\', f(x). Click a box, then a symbol button to insert it.', ins: 'Insert into the selected box:',
      preview: 'Preview', png: 'Download PNG', svg: 'Download SVG', pdf: 'Download PDF', copy: '📋 Copy picture (paste into Word)', print: '🖨 Print', copied: 'Picture copied. Open Word and press Ctrl+V to paste.', made: function (n) { return n + ' is ready.'; },
      noCopy: 'This browser cannot copy pictures yet, so here is a PNG file instead.', loading: 'Loading the formula renderer…', file: 'variation-table', undo: 'Undo', xrow: 'x row'
    };
    L.useLinked(app, store, 'model', function (x) { return x && Array.isArray(x.xs) && Array.isArray(x.rows); });   // a "#s=…" link (22/12/2026)
    var model = V.clean(store.get('model', null) || V.templates.cubic), focus = null;
    function label(m) { return (m.rows[0] && V.plain(m.rows[0].label) ? V.plain(m.rows[0].label) + ' · ' : '') + m.xs.map(function (x) { return V.plain(x); }).join(', '); }
    var SYM = [['-\\infty', '−∞'], ['+\\infty', '+∞'], ['\\dfrac{}{}', 'a/b'], ['\\sqrt{}', '√'], ["'", "'"], ['\\pi', 'π']];
    app.innerHTML =
      '<div class="tl-panel vt-tools"><label class="vt-tpl">' + esc(S.tpl) + ' <select id="vt-tpl"><option value="">' + esc(S.choose) + '</option>' + Object.keys(V.templates).map(function (k) { return '<option value="' + k + '">' + esc(S.tpls[k]) + '</option>'; }).join('') + '</select></label> <button type="button" class="btn btn-outline btn-sm" id="vt-undo" hidden>↶ ' + esc(S.undo) + '</button>' +
      '<div class="vt-saved" id="vt-saved"></div>' +
      '<div class="vt-btns"><button type="button" class="btn btn-outline btn-sm" id="vt-addc">' + esc(S.addCol) + '</button><button type="button" class="btn btn-outline btn-sm" id="vt-adds">' + esc(S.addSign) + '</button><button type="button" class="btn btn-outline btn-sm" id="vt-addv">' + esc(S.addVar) + '</button></div>' +
      '<p class="vt-sym"><span>' + esc(S.ins) + '</span> ' + SYM.map(function (x, i) { return '<button type="button" class="vt-symb" data-i="' + i + '">' + esc(x[1]) + '</button>'; }).join(' ') + '</p><p class="tl-help">' + esc(S.help) + '</p></div>' +
      '<div class="tl-panel vt-edw"><div class="vt-ed" id="vt-ed"></div></div>' +
      '<div class="tl-panel"><h2>' + esc(S.preview) + '</h2><div class="vt-out" id="vt-out" role="img"></div><p class="tl-help" id="vt-note"></p>' +
      '<div class="vt-acts"><button type="button" class="btn btn-sm" id="vt-copy">' + esc(S.copy) + '</button><button type="button" class="btn btn-outline btn-sm" id="vt-png">' + esc(S.png) + '</button><button type="button" class="btn btn-outline btn-sm" id="vt-svg">' + esc(S.svg) + '</button><button type="button" class="btn btn-outline btn-sm" id="vt-pdf">' + esc(S.pdf) + '</button><button type="button" class="btn btn-outline btn-sm" id="vt-print">' + esc(S.print) + '</button><span id="vt-link"></span></div><p class="tl-msg" id="vt-msg" role="status"></p></div>';
    var $ = function (id) { return d.getElementById(id); };

    // ---------- formulas: MathJax, measured once each ----------
    var MJ = null, cache = {}, EX = 8.6;
    function loadMJ() {
      if (MJ) return MJ;
      root.MathJax = { loader: { load: ['input/tex', 'output/svg'], paths: { mathjax: '/assets/vendor/mathjax', 'mathjax-newcm': '/assets/vendor/mathjax-newcm-font' } }, startup: { typeset: false }, tex: { packages: { '[+]': ['ams'] } }, svg: { fontCache: 'none' } };
      MJ = new Promise(function (ok, no) { var s = d.createElement('script'); s.src = '/assets/vendor/mathjax/startup.js'; s.async = true; s.onload = ok; s.onerror = no; d.head.appendChild(s); })
        .then(function () { return root.MathJax.startup.promise; }).catch(function (e) { MJ = null; throw e; });
      return MJ;
    }
    function ready() { return root.MathJax && root.MathJax.tex2svg && root.MathJax.startup && root.MathJax.startup.document; }
    function fm(tex) {
      if (cache[tex]) return cache[tex];
      if (!ready()) { var p = V.plain(tex); return { w: Math.max(8, p.length * 9.2), h: 20, plain: p }; }
      var out;
      try {
        var node = root.MathJax.tex2svg(tex, { display: false }), sv = node.querySelector('svg');
        if (!sv || node.querySelector('[data-mjx-error], [data-mml-node="merror"], merror')) throw new Error('bad');
        var w = parseFloat(sv.getAttribute('width')) * EX, h = parseFloat(sv.getAttribute('height')) * EX;
        sv.removeAttribute('style'); sv.setAttribute('width', w.toFixed(2)); sv.setAttribute('height', h.toFixed(2));
        out = { w: w, h: h, svg: new XMLSerializer().serializeToString(sv).replace(/currentColor/g, '#111827') };
      } catch (e) { var q = V.plain(tex); out = { w: Math.max(8, q.length * 9.2), h: 20, plain: q }; }
      cache[tex] = out;
      return out;
    }
    function svgOf(doc) {
      var o = ['<svg xmlns="http://www.w3.org/2000/svg" width="' + doc.w + '" height="' + doc.h + '" viewBox="-2 -2 ' + (doc.w + 4) + ' ' + (doc.h + 4) + '"><rect x="-2" y="-2" width="' + (doc.w + 4) + '" height="' + (doc.h + 4) + '" fill="#fff"/>'];
      o.push('<defs><marker id="vt-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#111827"/></marker></defs>');
      doc.items.forEach(function (i) {
        if (i.t === 'l') o.push('<line x1="' + i.x1.toFixed(1) + '" y1="' + i.y1.toFixed(1) + '" x2="' + i.x2.toFixed(1) + '" y2="' + i.y2.toFixed(1) + '" stroke="' + i.c + '" stroke-width="' + i.w + '"' + (i.dash ? ' stroke-dasharray="' + i.dash.join(' ') + '"' : '') + '/>');
        else if (i.t === 'a') o.push('<line x1="' + i.x1.toFixed(1) + '" y1="' + i.y1.toFixed(1) + '" x2="' + i.x2.toFixed(1) + '" y2="' + i.y2.toFixed(1) + '" stroke="' + i.c + '" stroke-width="' + i.w + '" marker-end="url(#vt-ah)"/>');
        else if (i.t === 't') {
          var f = fm(i.tex), x = i.anchor === 'l' ? i.x : i.anchor === 'r' ? i.x - f.w : i.x - f.w / 2, y = i.y - f.h / 2;
          if (f.svg) o.push(f.svg.replace('<svg ', '<svg x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" '));
          else o.push('<text x="' + (x + f.w / 2).toFixed(1) + '" y="' + (i.y + 6).toFixed(1) + '" text-anchor="middle" font-size="17" font-family="\'Times New Roman\', serif" font-style="italic" fill="#111827">' + esc(f.plain) + '</text>');
        }
      });
      o.push('</svg>');
      return o.join('');
    }
    var doc = null;
    function render() {
      doc = V.layout(model, fm);
      $('vt-out').innerHTML = svgOf(doc);
      $('vt-out').setAttribute('aria-label', S.preview);
      $('vt-note').textContent = ready() ? '' : S.loading;
      store.set('model', model);
      L.note('variation-table', label(model));
    }

    // ---------- the editor grid ----------
    function inp(path, val, cls) { return '<input type="text" class="vt-in ' + (cls || '') + '" data-p="' + path + '" value="' + esc(val) + '" spellcheck="false" autocomplete="off">'; }
    function sel(path, val, opts) { return '<select data-p="' + path + '">' + Object.keys(opts).map(function (k) { return '<option value="' + esc(k) + '"' + (k === val ? ' selected' : '') + '>' + esc(opts[k]) + '</option>'; }).join('') + '</select>'; }
    var POSO = { t: '↑ ' + S.pos.t, m: '↔ ' + S.pos.m, b: '↓ ' + S.pos.b };
    function vcell(path, z) { return '<span class="vt-v">' + inp(path + '.v', z.v) + sel(path + '.p', z.p, POSO) + '</span>'; }
    function editor() {
      var n = model.xs.length, cols = 'var(--vt-col, minmax(150px, auto)) repeat(' + (2 * n - 1) + ', auto)', h = ['<div class="vt-grid" style="grid-template-columns:' + cols + '">'];
      h.push('<div class="vt-lab"><b>' + esc(S.xrow) + '</b>' + inp('xlabel', model.xlabel, 'vt-short') + '</div>');
      model.xs.forEach(function (x, i) {
        h.push('<div class="vt-node">' + inp('xs.' + i, x) + (n > 2 ? '<button type="button" class="vt-mini" data-delc="' + i + '" title="' + esc(S.delCol) + '" aria-label="' + esc(S.delCol) + '">×</button>' : '') + '<button type="button" class="vt-mini" data-addc="' + i + '" title="' + esc(S.addCol) + '" aria-label="' + esc(S.addCol) + '">+</button></div>');
        if (i < n - 1) h.push('<div class="vt-gap"></div>');
      });
      model.rows.forEach(function (r, k) {
        h.push('<div class="vt-lab"><b>' + esc(r.t === 'var' ? S.vary : S.sign) + '</b>' + inp('rows.' + k + '.label', r.label, 'vt-short') +
          '<span class="vt-rbtn"><button type="button" class="vt-mini" data-mv="' + k + ':-1" aria-label="' + esc(S.up) + '" title="' + esc(S.up) + '">↑</button><button type="button" class="vt-mini" data-mv="' + k + ':1" aria-label="' + esc(S.down) + '" title="' + esc(S.down) + '">↓</button><button type="button" class="vt-mini" data-delr="' + k + '" aria-label="' + esc(S.del) + '" title="' + esc(S.del) + '">×</button></span></div>');
        for (var i = 0; i < n; i++) {
          var base = 'rows.' + k + '.nodes.' + i;
          if (r.t === 'sign') h.push('<div class="vt-node">' + sel(base, r.nodes[i], S.nodeOpts) + '</div>');
          else {
            var q = r.nodes[i];
            h.push('<div class="vt-node vt-vnode">' + (q.u ? '<small>' + esc(S.left) + '</small>' + vcell(base + '.l', q.l) + '<small>' + esc(S.right) + '</small>' + vcell(base + '.r', q.r) : vcell(base, q)) +
              '<label class="vt-u"><input type="checkbox" data-u="' + base + '"' + (q.u ? ' checked' : '') + '> ' + esc(S.undef) + '</label></div>');
          }
          if (i < n - 1) h.push('<div class="vt-gap">' + (r.t === 'sign' ? sel('rows.' + k + '.cells.' + i, r.cells[i], { '+': '+', '-': '−', '': '·' }) : '<span class="vt-arr">' + ({ up: '↗', down: '↘', flat: '→' })[V.arrowDir(r, i)] + '</span>') + '</div>');
        }
      });
      h.push('</div>');
      $('vt-ed').innerHTML = h.join('');
    }
    function setPath(path, val) {
      var ks = path.split('.'), o = model;
      for (var i = 0; i < ks.length - 1; i++) o = o[ks[i]];
      o[ks[ks.length - 1]] = val;
    }
    function getPath(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, model); }
    function changed(full) { model = V.clean(model); if (full) editor(); else refreshArrows(); render(); }
    function refreshArrows() {
      var k = 0;
      model.rows.forEach(function (r) { if (r.t !== 'var') return; for (var i = 0; i < model.xs.length - 1; i++) { var el = app.querySelectorAll('.vt-arr')[k++]; if (el) el.textContent = ({ up: '↗', down: '↘', flat: '→' })[V.arrowDir(r, i)]; } });
    }
    var t = 0;
    $('vt-ed').addEventListener('input', function (e) {
      var p = e.target.getAttribute('data-p'); if (!p || e.target.tagName !== 'INPUT') return;
      setPath(p, e.target.value); clearTimeout(t); t = setTimeout(function () { changed(false); }, 150);
    });
    $('vt-ed').addEventListener('change', function (e) {
      var p = e.target.getAttribute('data-p'), u = e.target.getAttribute('data-u');
      if (p && e.target.tagName === 'SELECT') { setPath(p, e.target.value); changed(false); }
      if (u) {
        var q = getPath(u);
        setPath(u, e.target.checked ? { u: true, l: { v: q.v, p: q.p }, r: { v: '', p: q.p === 't' ? 'b' : 't' } } : { v: q.l.v, p: q.l.p });
        changed(true);
      }
    });
    $('vt-ed').addEventListener('focusin', function (e) { if (e.target.classList.contains('vt-in')) focus = e.target; });
    $('vt-ed').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-delc')) model = V.delCol(model, Number(b.getAttribute('data-delc')));
      else if (b.hasAttribute('data-addc')) model = V.addCol(model, Number(b.getAttribute('data-addc')));
      else if (b.hasAttribute('data-delr')) model.rows.splice(Number(b.getAttribute('data-delr')), 1);
      else if (b.hasAttribute('data-mv')) { var a = b.getAttribute('data-mv').split(':').map(Number), j = a[0] + a[1]; if (j >= 0 && j < model.rows.length) { var tmp = model.rows[a[0]]; model.rows[a[0]] = model.rows[j]; model.rows[j] = tmp; } }
      else return;
      changed(true);
    });
    app.querySelector('.vt-sym').addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });   // keep the cursor in the box
    app.querySelector('.vt-sym').onclick = function (e) {
      var b = e.target.closest('button'); if (!b || !focus) return;
      var x = SYM[Number(b.getAttribute('data-i'))][0], s0 = focus.selectionStart || 0, s1 = focus.selectionEnd || 0;
      focus.value = focus.value.slice(0, s0) + x + focus.value.slice(s1);
      var at = s0 + (x.indexOf('{}') >= 0 ? x.indexOf('{}') + 1 : x.length); focus.focus(); focus.setSelectionRange(at, at);
      focus.dispatchEvent(new Event('input', { bubbles: true }));
    };
    var before = null;   // the table a template replaced, for one undo
    $('vt-tpl').onchange = function () {
      var k = this.value; this.value = '';
      if (!k || !V.templates[k]) return;
      before = JSON.stringify(model);
      model = V.clean(JSON.parse(JSON.stringify(V.templates[k]))); changed(true);
      $('vt-undo').hidden = false;
    };
    $('vt-undo').onclick = function () { if (before) { model = V.clean(JSON.parse(before)); before = null; changed(true); } this.hidden = true; };
    /* named tables kept on this device, and a link that opens exactly this table (22/12/2026) */
    L.savedList($('vt-saved'), { store: store, key: 'saved', get: function () { return V.clean(model); }, open: function (v) { before = JSON.stringify(model); model = V.clean(v); $('vt-undo').hidden = false; changed(true); }, name: label });
    $('vt-link').appendChild(L.linkButton(function () { return V.clean(model); }, $('vt-msg')));
    $('vt-addc').onclick = function () { model = V.addCol(model, model.xs.length - 2); changed(true); };
    $('vt-adds').onclick = function () { var n = model.xs.length, sn = [], sc = []; for (var i = 0; i < n; i++) { sn.push(''); if (i < n - 1) sc.push('+'); } model.rows.push({ t: 'sign', label: "f'(x)", nodes: sn, cells: sc }); changed(true); };
    $('vt-addv').onclick = function () { var nodes = model.xs.map(function (x, i) { return { v: '', p: i % 2 ? 't' : 'b' }; }); model.rows.push({ t: 'var', label: 'f(x)', nodes: nodes }); changed(true); };

    // ---------- exports ----------
    var documentTools = root.lmDocument;
    app.querySelector('.vt-acts').append(documentTools.footerToggle());
    function say(x) { $('vt-msg').textContent = x; L.say(x); }
    function save(b, n) { var u = URL.createObjectURL(b), a = d.createElement('a'); a.href = u; a.download = n; d.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 1500); say(S.made(n)); }
    function canvas(scale) {
      return new Promise(function (ok, no) {
        var img = new Image(), u = URL.createObjectURL(new Blob([svgOf(doc)], { type: 'image/svg+xml' }));
        img.onload = function () { var c = d.createElement('canvas'); c.width = Math.round((doc.w + 4) * scale); c.height = Math.round((doc.h + 4) * scale); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c); };
        img.onerror = function (e) { URL.revokeObjectURL(u); no(e); };
        img.src = u;
      });
    }
    function png() { return canvas(3).then(function (c) { return new Promise(function (ok) { c.toBlob(ok, 'image/png'); }); }); }
    function whenReady(fn) { return function () { (ready() ? Promise.resolve() : loadMJ().then(render)).then(fn); }; }
    $('vt-svg').onclick = whenReady(function () { save(new Blob([svgOf(doc)], { type: 'image/svg+xml' }), S.file + '.svg'); });
    $('vt-png').onclick = whenReady(function () { png().then(function (b) { save(b, S.file + '.png'); }); });
    $('vt-copy').onclick = whenReady(function () {
      if (!(root.navigator.clipboard && root.ClipboardItem)) { png().then(function (b) { save(b, S.file + '.png'); say(S.noCopy); }); return; }
      root.navigator.clipboard.write([new root.ClipboardItem({ 'image/png': png() })]).then(function () { say(S.copied); }, function () { png().then(function (b) { save(b, S.file + '.png'); say(S.noCopy); }); });
    });
    $('vt-pdf').onclick = whenReady(async function () {
      var info = documentTools.settings().footer && documentTools.footerInfo({ teacher: true });
      try {
        var width = Math.min((doc.w + 4) * 25.4 / 96, 181.68);
        var [c, libraries] = await Promise.all([canvas(4), documentTools.pdfLibraries()]);
        var pdf = new libraries.PDF({ unit: 'mm', format: 'a4', compress: true });
        width = Math.min(width, 256 * c.width / c.height);
        pdf.addImage(c.toDataURL('image/jpeg', .95), 'JPEG', (210 - width) / 2, 19.75, width, width * c.height / c.width);
        if (info) await documentTools.addPdfFooters(pdf, info);
        save(pdf.output('blob'), S.file + '.pdf');
      } catch (error) {
        console.error(error);
        say(documentTools.text.pdfError);
      }
    });
    $('vt-print').onclick = whenReady(async function () {
      var info = documentTools.settings().footer && documentTools.footerInfo({ teacher: true });
      var f = d.createElement('iframe'); f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
      d.body.appendChild(f);
      var w = f.contentWindow; w.document.open();
      w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>' + esc(S.file) + '</title><style>@page{size:A4;margin:20mm}body{margin:0;position:relative;min-height:256mm}svg{max-width:100%;height:auto;max-height:238mm}</style></head><body>' + svgOf(doc) + '</body></html>');
      w.document.close();
      await documentTools.frameFooters(w.document, [w.document.body], info);
      setTimeout(function () { try { w.focus(); w.print(); } catch (e) { root.print(); } setTimeout(function () { f.remove(); }, 60000); }, 250);
    });
    editor(); render();
    loadMJ().then(function () { cache = {}; render(); }, function () { $('vt-note').textContent = ''; });
  });
}
