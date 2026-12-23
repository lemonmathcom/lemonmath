/* Lemonmath · interactive graphs with JSXGraph.
 *
 * 1. Lesson pages: every :::graph picture of a function (tools/figures.js writes its description into data-graph) gets a
 *    button "Explore this graph". Pressing it loads JSXGraph from this site and swaps the printed picture for a live one:
 *    zoom, move, a point to slide along the curve with its coordinates, sliders for a, b, c … The printed picture stays
 *    in the page for printing and for when the live one is closed.
 * 2. window.LMGraph.mount(element, spec, options) draws the same kind of picture for the Graphing Calculator tool.
 *
 * Curves are worked out by assets/tools/expr.js (no eval) and drawn with gaps where the function is undefined or jumps
 * through infinity, so 1/x and tan x are never joined across their asymptotes.
 */
(function () {
  'use strict';
  var d = document, root = d.documentElement, vi = (root.lang || '').indexOf('vi') === 0;
  var T = vi ? {
    open: '🔍 Mở hình tương tác', close: 'Đóng hình tương tác', zin: 'Phóng to', zout: 'Thu nhỏ', home: 'Về khung ban đầu', full: 'Toàn màn hình',
    loading: 'Đang tải hình tương tác…', fail: 'Chưa tải được hình tương tác (cần có mạng). Hình in bên dưới vẫn dùng được.',
    help: 'Kéo điểm tròn trên đồ thị để đọc toạ độ. Kéo hai ngón tay (hoặc giữ Shift và lăn chuột) để phóng to, thu nhỏ, di chuyển.',
    point: 'Điểm trên đồ thị', sl: 'Thanh trượt'
  } : {
    open: '🔍 Explore this graph', close: 'Close the interactive graph', zin: 'Zoom in', zout: 'Zoom out', home: 'Back to the start view', full: 'Full screen',
    loading: 'Loading the interactive graph…', fail: 'The interactive graph could not load (it needs the internet). The printed picture still works.',
    help: 'Drag the round point on the graph to read its coordinates. Use two fingers (or hold Shift and scroll) to zoom and move.',
    point: 'Point on the graph', sl: 'Sliders'
  };
  var COLORS = ['#2563EB', '#DC2626', '#059669', '#9333EA', '#D97706', '#0891B2', '#DB2777', '#4B5563'];
  var loading = null, uid = 0;

  function script(src) { return new Promise(function (ok, no) { var s = d.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; d.head.appendChild(s); }); }
  function style(href) { if (d.querySelector('link[href="' + href + '"]')) return; var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = href; d.head.appendChild(l); }
  /** loads JSXGraph and the expression reader once; resolves when both are ready */
  function load() {
    if (window.JXG && window.LMX) return Promise.resolve();
    if (!loading) {
      style('/assets/vendor/jsxgraph/jsxgraph.css');
      loading = Promise.all([window.JXG ? 0 : script('/assets/vendor/jsxgraph/jsxgraphcore.js'), window.LMX ? 0 : script('/assets/tools/expr.js')])
        .catch(function (e) { loading = null; throw e; });
    }
    return loading;
  }
  function css(name, fallback) { var v = getComputedStyle(root).getPropertyValue(name).trim(); return v || fallback; }
  function num(v, dp) { return window.LMX ? window.LMX.fmt(v, vi ? 'vi' : 'en', dp) : String(v); }
  function pair(x, y) { return '(' + num(x, 2) + (vi ? '; ' : ', ') + num(y, 2) + ')'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  // ⁅5¦8⁆: a fraction from tools/figures.js, numerator above denominator
  function sub(t) { return esc(t).replace(/_(\w+)/g, '<sub>$1</sub>').replace(/\^(√?\w+)/g, '<sup>$1</sup>').replace(/⁅([^⁅⁆¦]*)¦([^⁅⁆¦]*)⁆/g, '<lm-fr><lm-n>$1</lm-n><lm-s>/</lm-s><lm-d>$2</lm-d></lm-fr>'); }
  var POS = { above: [0, 12, 'middle', 'bottom'], below: [0, -12, 'middle', 'top'], left: [-10, 0, 'right', 'middle'], right: [10, 0, 'left', 'middle'],
    'above-left': [-8, 8, 'right', 'bottom'], 'above-right': [8, 8, 'left', 'bottom'], 'below-left': [-8, -8, 'right', 'top'], 'below-right': [8, -8, 'left', 'top'] };

  /**
   * mount(el, spec, opt) -> api. spec = { x: [a, b], y: [c, d], free, plots: [{ f, dom, dash, color }], points, segs, vl, hl, labels, sliders }
   * opt = { lessonMode: true (one finger scrolls the page), trace: true, onParams(fn) }
   */
  function mount(el, spec, opt) {
    opt = opt || {};
    var X = window.LMX, cpt = css('--c-pt', '#E11D48'), ink = css('--ink', '#2B2A33'), muted = css('--muted', '#6B6A75'), line = css('--line', '#E5E1D0'), bg = css('--surface', '#ffffff');
    var params = {};
    (spec.sliders || []).forEach(function (s) { params[s.n] = s.v; });
    var box = d.createElement('div');
    box.id = 'lmg' + (++uid);
    box.className = 'lmg-board';
    el.appendChild(box);
    var free = !!spec.free;
    var axisOpt = function () {
      return { strokeColor: muted, highlightStrokeColor: muted, strokeWidth: 1.2, lastArrow: { type: 2, size: 7 },
        ticks: { strokeColor: line, strokeOpacity: 1, majorHeight: -1, minorTicks: 0, drawZero: false, insertTicks: true, ticksDistance: 1, minTicksDistance: 20,
          label: { display: 'internal', fontSize: 11, strokeColor: muted, highlightStrokeColor: muted, offset: [-4, -12], anchorX: 'right' },
          generateLabelText: function (tick, zero, value) {   // value is only given for fixed ticks; otherwise measure along this axis (works for x and y)
            if (value === undefined || value === null) value = this.getDistanceFromZero(zero, tick) / this.evalVisProp('scale');
            return num(Math.abs(value) < 1e-9 ? 0 : value, 4); } } };
    };
    var bbox = [spec.x[0], spec.y[1], spec.x[1], spec.y[0]];
    var board = window.JXG.JSXGraph.initBoard(box.id, {
      boundingbox: bbox, keepAspectRatio: !free, axis: true, showCopyright: false, showNavigation: false, showInfobox: false,
      pan: { enabled: true, needTwoFingers: !!opt.lessonMode, needShift: false },
      zoom: { enabled: true, wheel: true, needShift: !!opt.lessonMode, pinch: true, factorX: 1.25, factorY: 1.25, min: 0.0001, max: 10000 },
      defaultAxes: { x: axisOpt(), y: axisOpt() },
      text: { display: 'internal', strokeColor: ink, highlightStrokeColor: ink, fontSize: 14, cssStyle: 'font-family: inherit' },
      renderer: 'svg'
    });
    // y-axis labels sit left of the axis, x-axis labels under it
    try { board.defaultAxes.y.defaultTicks.setAttribute({ label: { offset: [-6, 0], anchorX: 'right', anchorY: 'middle' } }); board.defaultAxes.x.defaultTicks.setAttribute({ label: { offset: [0, -10], anchorX: 'middle', anchorY: 'top' } }); } catch (e) {}

    var scope = function (x) { var s = { x: x, y: 0 }; for (var k in params) s[k] = params[k]; return s; };
    var curves = [];
    function addPlot(p, i) {
      var f = X.compile(p.f), color = p.color || (i === 0 ? css('--c-curve', COLORS[0]) : COLORS[i % COLORS.length]);
      var c = board.create('curve', [[0], [0]], { strokeColor: color, highlightStrokeColor: color, strokeWidth: p.width || 2.5, dash: p.dash ? 2 : 0, fixed: true, highlight: false, name: '' });
      c.lmFn = function (x) { return f(scope(x)); };
      c.lmSrc = p.f; c.lmDom = p.dom;
      c.updateDataArray = function () {
        if (c.lmHidden) { this.dataX = []; this.dataY = []; return; }
        var bb = board.getBoundingBox(), a = bb[0], b = bb[2];
        if (p.dom) { a = Math.max(a, p.dom[0]); b = Math.min(b, p.dom[1]); }
        if (!(b > a)) { this.dataX = []; this.dataY = []; return; }
        var r = X.sample(c.lmFn, a, b, bb[3], bb[1], 700);
        this.dataX = r.xs; this.dataY = r.ys;
      };
      curves.push(c);
      return c;
    }
    (spec.plots || []).forEach(addPlot);
    var dash = function (v) { return v ? 2 : 0; };
    (spec.vl || []).forEach(function (l) { board.create('line', [[l[0], 0], [l[0], 1]], { strokeColor: ink, strokeWidth: 1.5, dash: dash(l[1]), fixed: true, highlight: false, name: '' }); });
    (spec.hl || []).forEach(function (l) { board.create('line', [[0, l[0]], [1, l[0]]], { strokeColor: ink, strokeWidth: 1.5, dash: dash(l[1]), fixed: true, highlight: false, name: '' }); });
    (spec.segs || []).forEach(function (g) { board.create('segment', [g[0], g[1]], { strokeColor: ink, strokeWidth: 1.8, dash: dash(g[2]), fixed: true, highlight: false, name: '' }); });
    var coord = function (v) {   // a number, or an expression of the sliders
      if (typeof v === 'number') return v;
      var f = X.compile(v);
      return function () { return f(scope(0)); };
    };
    (spec.points || []).forEach(function (pt) {
      var pos = POS[pt.pos] || POS['above-right'];
      board.create('point', [coord(pt.p[0]), coord(pt.p[1])], {
        name: pt.t ? sub(pt.t) : '', fixed: true, highlight: false, size: 3.5, face: 'o', strokeColor: pt.open ? cpt : bg, fillColor: pt.open ? bg : cpt, strokeWidth: pt.open ? 2.4 : 1.5,
        showInfobox: false, withLabel: !!pt.t, label: { display: 'html', offset: [pos[0], pos[1]], anchorX: pos[2], anchorY: pos[3], fontSize: 15, strokeColor: ink, cssStyle: 'font-style: italic' }
      });
    });
    (spec.labels || []).forEach(function (l) { board.create('text', [coord(l.p[0]), coord(l.p[1]), sub(l.t)], { display: 'html', anchorX: 'middle', anchorY: 'middle', fixed: true, fontSize: 15, strokeColor: ink }); });

    // a point to slide along a curve (the first one to start with), with its coordinates
    var glider = null, readout = null;
    function setTrace(c) {
      if (glider) { board.removeObject(readout); board.removeObject(glider); glider = readout = null; }
      if (!c || c.lmHidden) return;
      var bb = board.getBoundingBox(), x0 = (bb[0] + bb[2]) / 2 + (bb[2] - bb[0]) * 0.12, dom = c.lmDom;
      if (dom) x0 = Math.min(Math.max(x0, dom[0]), dom[1]);
      var y0 = c.lmFn(x0);
      for (var k = 0; k < 40 && !isFinite(y0); k++) { x0 = bb[0] + (bb[2] - bb[0]) * Math.random(); y0 = c.lmFn(x0); }
      if (!isFinite(y0)) return;
      var col = c.visProp.strokecolor;
      glider = board.create('glider', [x0, y0, c], { name: '', size: 6, face: 'o', strokeColor: col, fillColor: bg, strokeWidth: 3, showInfobox: false, highlight: true });
      readout = board.create('text', [function () { return glider.X() + 11 / board.unitX; }, function () { return glider.Y() + 9 / board.unitY; }, function () { return pair(glider.X(), glider.Y()); }],   // a few pixels up and right of the point
        { display: 'internal', anchorX: 'left', anchorY: 'bottom', fixed: true, fontSize: 13, strokeColor: col, cssStyle: 'font-weight: 700' });
    }
    board.update();
    if (opt.trace !== false && curves.length) setTrace(curves[0]);
    var marks = [];

    var api = {
      board: board, curves: curves, params: params,
      setParam: function (n, v) { params[n] = v; board.update(); },
      update: function () { board.update(); },
      home: function () { board.setBoundingBox(bbox, !free); board.update(); },
      zoom: function (k) { if (k > 1) board.zoomIn(); else board.zoomOut(); },
      addPlot: function (p) { var c = addPlot(p, curves.length); board.update(); return c; },
      removePlot: function (c) { if (glider && glider.slideObject === c) setTrace(null); board.removeObject(c); curves.splice(curves.indexOf(c), 1); },
      trace: setTrace,
      grid: function (on) { [board.defaultAxes.x, board.defaultAxes.y].forEach(function (ax) { ax.defaultTicks.setAttribute({ majorHeight: on ? -1 : 8 }); }); board.update(); },
      /** marks: [{ x, y, t }] small labelled points (roots, intersections); replaces the previous marks */
      marks: function (list) {
        marks.forEach(function (m) { board.removeObject(m); });
        marks = (list || []).map(function (m) { return board.create('point', [m.x, m.y], { name: m.t || '', fixed: true, size: 3.5, face: 'o', strokeColor: ink, fillColor: m.color || cpt, showInfobox: false, highlight: false, withLabel: !!m.t, label: { display: 'internal', offset: [6, 10], fontSize: 12, strokeColor: ink } }); });
      },
      vline: function (x, color, width) { return board.create('line', [[x, 0], [x, 1]], { strokeColor: color, strokeWidth: width || 2.5, fixed: true, highlight: false, name: '' }); },
      remove: function (o) { try { board.removeObject(o); } catch (e) {} },
      svg: function () {   // the picture as a stand-alone SVG file
        var s = board.renderer.svgRoot.cloneNode(true);
        s.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        s.setAttribute('width', board.canvasWidth); s.setAttribute('height', board.canvasHeight);
        return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(s);
      },
      destroy: function () { try { window.JXG.JSXGraph.freeBoard(board); } catch (e) {} box.remove(); }
    };
    return api;
  }

  /** the sliders under a picture */
  function sliders(host, spec, api) {
    if (!spec.sliders || !spec.sliders.length) return;
    var wrap = d.createElement('div');
    wrap.className = 'lmg-sliders';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', T.sl);
    spec.sliders.forEach(function (s) {
      var lab = d.createElement('label'), out = d.createElement('output'), inp = d.createElement('input');
      inp.type = 'range'; inp.min = s.min; inp.max = s.max; inp.step = s.step; inp.value = s.v;
      var show = function () { out.textContent = s.n + ' = ' + num(+inp.value, 3); };
      inp.addEventListener('input', function () { show(); api.setParam(s.n, +inp.value); });
      show(); lab.appendChild(out); lab.appendChild(inp); wrap.appendChild(lab);
    });
    host.appendChild(wrap);
  }

  /* ---------- lesson pictures ---------- */
  function enhance(fig) {
    var spec;
    try { spec = JSON.parse(fig.getAttribute('data-graph')); } catch (e) { return; }
    var bar = d.createElement('div');
    bar.className = 'lmg-open';
    var btn = d.createElement('button');
    btn.type = 'button'; btn.className = 'btn btn-outline lmg-btn'; btn.textContent = T.open;
    bar.appendChild(btn);
    fig.appendChild(bar);
    var live = null;
    btn.addEventListener('click', function () {
      if (live) return;
      btn.disabled = true; btn.textContent = T.loading;
      Promise.all([load(), spec.drag && !window.lmDrag ? script('/assets/drag.js') : null]).then(function () {
        var holder = d.createElement('div');
        holder.className = 'lmg-live';
        holder.innerHTML = '<div class="lmg-tools"><button type="button" data-z="1" title="' + T.zin + '" aria-label="' + T.zin + '">+</button><button type="button" data-z="-1" title="' + T.zout + '" aria-label="' + T.zout + '">−</button>' +
          '<button type="button" data-home title="' + T.home + '" aria-label="' + T.home + '">⟲</button><button type="button" data-full title="' + T.full + '" aria-label="' + T.full + '">⛶</button>' +
          '<button type="button" data-close title="' + T.close + '" aria-label="' + T.close + '">✕</button></div>';
        fig.insertBefore(holder, fig.firstChild);
        fig.classList.add('lmg-on');
        var api = mount(holder, spec, { lessonMode: true });
        if (spec.drag) window.lmDrag(holder, api, spec.drag, vi);
        else sliders(holder, spec, api);
        var help = d.createElement('p'); help.className = 'lmg-help'; help.textContent = T.help; if (!spec.drag) holder.appendChild(help);
        live = { api: api, holder: holder };
        holder.addEventListener('click', function (e) {
          var b = e.target.closest('button');
          if (!b) return;
          if (b.hasAttribute('data-z')) api.zoom(+b.getAttribute('data-z'));
          else if (b.hasAttribute('data-home')) api.home();
          else if (b.hasAttribute('data-full')) { var r = holder.requestFullscreen || holder.webkitRequestFullscreen; if (d.fullscreenElement) d.exitFullscreen(); else if (r) r.call(holder); }
          else if (b.hasAttribute('data-close')) { api.destroy(); holder.remove(); fig.classList.remove('lmg-on'); live = null; bar.hidden = false; btn.disabled = false; btn.textContent = T.open; btn.focus(); }
        });
        d.addEventListener('fullscreenchange', function () { if (live) setTimeout(function () { try { api.board.resizeContainer(holder.querySelector('.lmg-board').clientWidth, holder.querySelector('.lmg-board').clientHeight); api.home(); } catch (e) {} }, 60); });
        bar.hidden = true;
      }).catch(function () {
        var broken = fig.querySelector('.lmg-live');
        if (broken) broken.remove();
        fig.classList.remove('lmg-on');
        btn.disabled = false; btn.textContent = T.open;
        var p = d.createElement('p'); p.className = 'lmg-help'; p.textContent = T.fail; bar.appendChild(p);
      });
    });
  }

  window.LMGraph = { load: load, mount: mount, sliders: sliders };
  function start() { Array.prototype.forEach.call(d.querySelectorAll('figure[data-graph]'), enhance); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
