/* Lemonmath · LemonMath Tools · Graphing Calculator (JSXGraph through assets/graph.js; maths by assets/tools/expr.js).
 *
 * Several functions at once (y = …, or x = a number for an upright line), colour and thickness per line, letters other
 * than x become sliders, a point to trace along a chosen curve, a table of values, the roots of each function and the
 * points where two graphs meet (in the part of the plane on screen), grid on or off, PNG and SVG pictures.
 * Everything is worked out in the browser and kept on this device.
 */
(function (root) {
  'use strict';
  var L = root.LMT;
  if (!L) return;
  L.tool('graphing-calculator', function (app, ctx) {
    var vi = ctx.vi, X = null, G = null, esc = L.esc, store = ctx.store;
    var S = vi ? {
      fns: 'Hàm số', add: '+ Thêm hàm số', ph: 'ví dụ: x^2 - 2x - 3', show: 'Hiện', hide: 'Ẩn', del: 'Xoá', color: 'Màu', width: 'Độ dày', w: ['Mảnh', 'Vừa', 'Đậm'],
      params: 'Tham số', paramsHelp: 'Chữ cái nào khác x trong công thức sẽ thành một thanh trượt.', grid: 'Lưới toạ độ', zin: 'Phóng to', zout: 'Thu nhỏ', home: 'Khung chuẩn',
      full: 'Toàn màn hình', png: '🖼 Lưu ảnh PNG', svg: '📐 Lưu ảnh SVG', trace: 'Điểm dò trên', table: 'Bảng giá trị', from: 'Từ x =', to: 'đến', step: 'bước', make: 'Lập bảng',
      copy: '📋 Chép bảng', roots: 'Nghiệm và giao điểm', rootsHelp: 'Tìm trong phần mặt phẳng đang hiện trên màn hình.', find: 'Tìm', none: 'Không thấy điểm nào trong khung đang xem.',
      root: function (n, x) { return 'Nghiệm của ' + n + ': x = ' + x; }, meet: function (a, b, p) { return a + ' cắt ' + b + ' tại ' + p; },
      bad: 'Chưa đọc được công thức này. Ví dụ cách gõ: 2x + 1, x^2, sqrt(x), |x|, sin(x), 1/(x - 2).', loading: 'Đang tải bộ vẽ đồ thị…',
      fail: 'Chưa tải được bộ vẽ đồ thị. Kiểm tra mạng rồi tải lại trang.', examples: 'Ví dụ', tooMany: 'Tối đa 8 hàm số.', vline: 'đường thẳng đứng',
      help: 'Kéo để di chuyển, lăn chuột hoặc chụm hai ngón tay để phóng to. Kéo điểm tròn trên đồ thị để đọc toạ độ.', rows: 'Tối đa 201 dòng: hãy tăng bước.'
    } : {
      fns: 'Functions', add: '+ Add a function', ph: 'e.g. x^2 - 2x - 3', show: 'Show', hide: 'Hide', del: 'Delete', color: 'Colour', width: 'Thickness', w: ['Thin', 'Medium', 'Bold'],
      params: 'Parameters', paramsHelp: 'Any letter other than x in a formula becomes a slider.', grid: 'Grid', zin: 'Zoom in', zout: 'Zoom out', home: 'Standard view',
      full: 'Full screen', png: '🖼 Save PNG', svg: '📐 Save SVG', trace: 'Trace point on', table: 'Table of values', from: 'From x =', to: 'to', step: 'step', make: 'Make the table',
      copy: '📋 Copy the table', roots: 'Roots and intersections', rootsHelp: 'Looks in the part of the plane on screen.', find: 'Find', none: 'No points found in the current view.',
      root: function (n, x) { return 'Root of ' + n + ': x = ' + x; }, meet: function (a, b, p) { return a + ' meets ' + b + ' at ' + p; },
      bad: 'This formula cannot be read yet. Examples: 2x + 1, x^2, sqrt(x), |x|, sin(x), 1/(x - 2).', loading: 'Loading the graph drawer…',
      fail: 'The graph drawer could not load. Check the connection and reload the page.', examples: 'Examples', tooMany: 'At most 8 functions.', vline: 'upright line',
      help: 'Drag to move, scroll or pinch to zoom. Drag the round point on a graph to read its coordinates.', rows: 'At most 201 rows: make the step bigger.'
    };
    var COLORS = ['#2563EB', '#DC2626', '#059669', '#9333EA', '#D97706', '#0891B2', '#DB2777', '#4B5563'];
    var WIDTH = [1.6, 2.5, 4];
    var EXAMPLES = [['x^2 - 2x - 3'], ['a*x^2 + b*x + c'], ['1/x'], ['sqrt(x)', '-sqrt(x)'], ['sin(x)', 'cos(x)'], ['|x - 2| - 1'], ['2^x', 'log(2, x)'], ['x^3 - 3x', 'x + 1']];
    var HOME = [-10, 10, -7, 7];

    app.innerHTML =
      '<div class="gc-wrap">' +
      '  <div class="tl-stage gc-stage"><div class="gc-board" aria-label="' + esc(vi ? 'Đồ thị' : 'Graph') + '"><p class="tl-help gc-load">' + esc(S.loading) + '</p></div>' +
      '    <div class="gc-bar"><button type="button" class="btn btn-outline btn-sm" data-z="1" aria-label="' + esc(S.zin) + '">＋</button><button type="button" class="btn btn-outline btn-sm" data-z="-1" aria-label="' + esc(S.zout) + '">－</button>' +
      '      <button type="button" class="btn btn-outline btn-sm gc-home">⟲ ' + esc(S.home) + '</button><button type="button" class="btn btn-outline btn-sm gc-full"></button>' +
      '      <label class="tl-check"><input type="checkbox" class="gc-grid" checked> ' + esc(S.grid) + '</label>' +
      '      <button type="button" class="btn btn-outline btn-sm gc-png">' + esc(S.png) + '</button><button type="button" class="btn btn-outline btn-sm gc-svg">' + esc(S.svg) + '</button></div>' +
      '    <p class="tl-help">' + esc(S.help) + '</p></div>' +
      '  <div class="gc-side">' +
      '    <div class="tl-panel"><h2>' + esc(S.fns) + '</h2><div class="gc-fns"></div>' +
      '      <div class="tl-row"><button type="button" class="btn btn-outline btn-sm gc-add">' + esc(S.add) + '</button><label class="tl-row"><span class="tl-help">' + esc(S.examples) + '</span><select class="gc-ex"><option value="">…</option>' +
      EXAMPLES.map(function (e, i) { return '<option value="' + i + '">' + esc(e.join(' ; ')) + '</option>'; }).join('') + '</select></label></div>' +
      '      <p class="tl-err gc-msg" aria-live="polite"></p></div>' +
      '    <div class="tl-panel gc-keep"><div class="gc-saved"></div><p class="tl-row gc-share"><span class="tl-msg gc-lmsg" aria-live="polite"></span></p></div>' +
      '    <div class="tl-panel gc-params" hidden><h2>' + esc(S.params) + '</h2><p class="tl-help">' + esc(S.paramsHelp) + '</p><div class="gc-sl"></div></div>' +
      '    <div class="tl-panel"><label class="tl-row"><span>' + esc(S.trace) + '</span><select class="gc-trace"></select></label></div>' +
      '    <details class="tl-panel gc-roots"><summary><h2>' + esc(S.roots) + '</h2></summary><p class="tl-help">' + esc(S.rootsHelp) + '</p><button type="button" class="btn btn-outline btn-sm gc-find">' + esc(S.find) + '</button><ul class="gc-rlist"></ul></details>' +
      '    <details class="tl-panel gc-table"><summary><h2>' + esc(S.table) + '</h2></summary>' +
      '      <form class="tl-row gc-tform" novalidate><select class="gc-tfn"></select><label>' + esc(S.from) + ' <input type="text" class="gc-ta" value="-3" inputmode="decimal"></label><label>' + esc(S.to) + ' <input type="text" class="gc-tb" value="3" inputmode="decimal"></label>' +
      '      <label>' + esc(S.step) + ' <input type="text" class="gc-ts" value="1" inputmode="decimal"></label><button type="submit" class="btn btn-outline btn-sm">' + esc(S.make) + '</button></form>' +
      '      <div class="gc-tout"></div></details>' +
      '  </div>' +
      '</div>';

    var $ = function (s) { return L.$(s, app); };
    var fnBox = $('.gc-fns'), msg = $('.gc-msg'), slBox = $('.gc-sl');
    // opened from a "#s=…" link (22/12/2026): show exactly the graphs that were sent, keep the visitor's own for later
    L.useLinked(app, store, 'state', function (x) { return x && Array.isArray(x.rows) && x.rows.length && x.rows.length <= 8 && x.rows.every(function (r) { return r && typeof r.f === 'string' && r.f.length < 200; }); });
    var saved = store.get('state', null) || {};
    // a saved or linked row keeps only what this page makes itself: a formula, a #rrggbb colour, a thickness 0–2, hidden or not
    function safeRow(r) { return { f: String((r && r.f) || '').slice(0, 200), c: /^#[0-9a-f]{6}$/i.test(r && r.c) ? r.c : undefined, w: [0, 1, 2].indexOf(r && r.w) >= 0 ? r.w : undefined, off: !!(r && r.off) }; }
    var rows = Array.isArray(saved.rows) && saved.rows.length ? saved.rows.slice(0, 8).map(safeRow) : [{ f: 'x^2 - 2x - 3' }, { f: 'x + 1' }];
    var params = saved.params && typeof saved.params === 'object' ? saved.params : {};
    var api = null;
    L.note('graphing-calculator', label(now()));

    function name(i) { return ['f', 'g', 'h', 'p', 'q', 'r', 's', 't'][i] || 'f' + (i + 1); }
    function clean(src) { return String(src || '').replace(/^\s*(y|[a-z]\s*\(\s*x\s*\))\s*=\s*/i, '').trim(); }
    function isVline(src) { var m = /^\s*x\s*=\s*(-?[\d.,]+)\s*$/i.exec(src || ''); return m ? parseFloat(m[1].replace(',', '.')) : null; }
    function now() { return { rows: rows.map(function (r) { return { f: r.f, c: r.c, w: r.w, off: r.off }; }), params: params }; }
    function label(st) { return st.rows.map(function (r) { return clean(r.f); }).filter(Boolean).slice(0, 3).join(' ; '); }
    function save() { var st = now(); store.set('state', st); L.note('graphing-calculator', label(st)); }
    function openState(v) { rows = v.rows.slice(0, 8).map(safeRow); params = v.params && typeof v.params === 'object' ? v.params : {}; drawRows(); save(); redraw(); if (api) api.home(); }
    function lettersOf(r) { var f = X.tryCompile(clean(r.f), { decimalComma: vi }); return f ? f.vars.filter(function (v) { return v !== 'x'; }) : []; }

    function drawRows() {
      fnBox.innerHTML = rows.map(function (r, i) {
        var col = r.c || COLORS[i % COLORS.length];
        return '<div class="gc-row" data-i="' + i + '"><span class="gc-name">' + name(i) + '(x) =</span>' +
          '<input type="text" class="gc-f" value="' + esc(r.f) + '" placeholder="' + esc(S.ph) + '" aria-label="' + esc(name(i) + '(x)') + '" spellcheck="false" autocomplete="off">' +
          '<input type="color" class="gc-c" value="' + col + '" aria-label="' + esc(S.color) + '">' +
          '<select class="gc-w" aria-label="' + esc(S.width) + '">' + S.w.map(function (w, k) { return '<option value="' + k + '"' + ((r.w === undefined ? 1 : r.w) === k ? ' selected' : '') + '>' + esc(w) + '</option>'; }).join('') + '</select>' +
          '<button type="button" class="gc-eye" aria-pressed="' + (r.off ? 'false' : 'true') + '" aria-label="' + esc(r.off ? S.show : S.hide) + '">' + (r.off ? '🙈' : '👁') + '</button>' +
          '<button type="button" class="gc-del" aria-label="' + esc(S.del) + '">✕</button>' +
          '<p class="tl-err gc-rerr" hidden>' + esc(S.bad) + '</p></div>';
      }).join('');
    }
    function drawSliders() {
      var letters = [];
      rows.forEach(function (r) { lettersOf(r).forEach(function (v) { if (letters.indexOf(v) < 0) letters.push(v); }); });
      letters.sort();
      letters.forEach(function (v) { if (typeof params[v] !== 'number') params[v] = 1; });
      $('.gc-params').hidden = !letters.length;
      slBox.innerHTML = letters.map(function (v) {
        return '<label class="gc-slider"><span>' + v + ' = <input type="text" class="gc-pv" data-p="' + v + '" value="' + X.fmt(params[v], vi ? 'vi' : 'en', 3) + '" inputmode="decimal" aria-label="' + v + '"></span>' +
          '<input type="range" min="-10" max="10" step="0.1" value="' + params[v] + '" data-p="' + v + '" aria-label="' + v + '"></label>';
      }).join('');
      return letters;
    }
    function redraw() {
      if (!api) return;
      api.curves.slice().forEach(function (c) { api.removePlot(c); });
      (api.lines || []).forEach(function (l) { api.remove(l); });
      api.lines = [];
      var letters = drawSliders();
      Object.keys(params).forEach(function (k) { api.params[k] = params[k]; });
      var traceSel = $('.gc-trace'), tableSel = $('.gc-tfn'), prevTrace = traceSel.value, opts = '';
      rows.forEach(function (r, i) {
        var row = L.$('.gc-row[data-i="' + i + '"]', app), err = row && L.$('.gc-rerr', row);
        var src = clean(r.f), col = r.c || COLORS[i % COLORS.length], w = WIDTH[r.w === undefined ? 1 : r.w];
        r.curve = null;
        if (!src) { if (err) err.hidden = true; return; }
        var v = isVline(src);
        if (v !== null) { if (err) err.hidden = true; if (!r.off) api.lines.push(api.vline(v, col, w)); return; }
        var f = X.tryCompile(src, { decimalComma: vi });
        var ok = f && f.vars.every(function (n) { return n === 'x' || letters.indexOf(n) >= 0; });
        if (err) err.hidden = !!ok;
        if (!ok) return;
        r.curve = api.addPlot({ f: src.replace(/(\d),(\d)/g, '$1.$2'), color: col, width: w });
        r.curve.lmHidden = !!r.off;
        opts += '<option value="' + i + '">' + name(i) + '(x)</option>';
      });
      traceSel.innerHTML = opts;
      tableSel.innerHTML = opts;
      if (prevTrace && L.$('option[value="' + prevTrace + '"]', traceSel)) traceSel.value = prevTrace;
      var tr = rows[+traceSel.value];
      api.update();
      api.trace(tr && tr.curve && !tr.off ? tr.curve : null);
      api.marks([]);
      L.$('.gc-rlist', app).innerHTML = '';
    }
    var timer = 0;
    function later() { clearTimeout(timer); timer = setTimeout(function () { save(); redraw(); }, 350); }

    /* the table of values */
    function table(e) {
      if (e) e.preventDefault();
      var i = +$('.gc-tfn').value, r = rows[i], out = $('.gc-tout');
      if (!r || !r.curve) { out.innerHTML = ''; return; }
      var num = function (s) { var v = X.tryCompile(String(s).trim(), { decimalComma: vi }); return v && !v.vars.length ? v({}) : NaN; };
      var a = num($('.gc-ta').value), b = num($('.gc-tb').value), h = num($('.gc-ts').value);
      if (!(isFinite(a) && isFinite(b) && h > 0 && b >= a)) { out.innerHTML = '<p class="tl-err">' + esc(S.bad) + '</p>'; return; }
      var n = Math.floor((b - a) / h + 1e-9) + 1;
      if (n > 201) { out.innerHTML = '<p class="tl-err">' + esc(S.rows) + '</p>'; return; }
      var data = [];
      for (var k = 0; k < n; k++) { var x = a + k * h; data.push([x, r.curve.lmFn(x)]); }
      var lang = vi ? 'vi' : 'en';
      out.innerHTML = '<div class="gc-tscroll"><table class="gc-tab"><thead><tr><th scope="col">x</th><th scope="col">' + name(i) + '(x)</th></tr></thead><tbody>' +
        data.map(function (p) { return '<tr><td>' + X.fmt(p[0], lang, 4) + '</td><td>' + X.fmt(p[1], lang, 4) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p><button type="button" class="btn btn-outline btn-sm gc-tcopy">' + esc(S.copy) + '</button> <span class="tl-msg gc-tmsg" aria-live="polite"></span></p>';
      L.$('.gc-tcopy', out).addEventListener('click', function () {
        var txt = 'x\t' + name(i) + '(x)\n' + data.map(function (p) { return X.fmt(p[0], lang, 6) + '\t' + X.fmt(p[1], lang, 6); }).join('\n');
        L.copyText(txt).then(function () { L.$('.gc-tmsg', out).textContent = ctx.C.copied; });
      });
    }

    /* roots of each function and meeting points of every pair, in the current view */
    function findRoots() {
      var bb = api.board.getBoundingBox(), a = bb[0], b = bb[2], list = [], marks = [], lang = vi ? 'vi' : 'en';
      var live = rows.map(function (r, i) { return { r: r, i: i }; }).filter(function (o) { return o.r.curve && !o.r.off; });
      live.forEach(function (o) {
        X.roots(o.r.curve.lmFn, a, b, 1200).forEach(function (x) { list.push(S.root(name(o.i), X.fmt(x, lang, 4))); marks.push({ x: x, y: 0 }); });
      });
      for (var p = 0; p < live.length; p++) for (var q = p + 1; q < live.length; q++) {
        var f = live[p].r.curve.lmFn, g = live[q].r.curve.lmFn;
        X.roots(function (x) { return f(x) - g(x); }, a, b, 1200).forEach(function (x) {
          var y = f(x);
          if (!isFinite(y) || y < bb[3] - 1e-9 || y > bb[1] + 1e-9) return;
          list.push(S.meet(name(live[p].i) + '(x)', name(live[q].i) + '(x)', '(' + X.fmt(x, lang, 4) + (vi ? '; ' : ', ') + X.fmt(y, lang, 4) + ')'));
          marks.push({ x: x, y: y, color: '#111827' });
        });
      }
      L.$('.gc-rlist', app).innerHTML = list.length ? list.slice(0, 60).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') : '<li>' + esc(S.none) + '</li>';
      api.marks(marks.slice(0, 60));
    }

    function picture(kind) {
      var svg = api.svg();
      if (kind === 'svg') { L.download(vi ? 'do-thi.svg' : 'graph.svg', svg, 'image/svg+xml'); return; }
      var img = new Image(), w = api.board.canvasWidth, h = api.board.canvasHeight, k = 2;
      img.onload = function () {
        var c = document.createElement('canvas'); c.width = w * k; c.height = h * k;
        var g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (blob) { L.download(vi ? 'do-thi.png' : 'graph.png', blob, 'image/png'); }, 'image/png');
      };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace(/^<\?xml[^>]*>\s*/, ''));
    }

    /* events */
    fnBox.addEventListener('input', function (e) {
      var row = e.target.closest('.gc-row'); if (!row) return;
      var r = rows[+row.getAttribute('data-i')];
      if (e.target.classList.contains('gc-f')) { r.f = e.target.value; later(); }
      if (e.target.classList.contains('gc-c')) { r.c = e.target.value; later(); }
    });
    fnBox.addEventListener('change', function (e) {
      var row = e.target.closest('.gc-row'); if (!row) return;
      if (e.target.classList.contains('gc-w')) { rows[+row.getAttribute('data-i')].w = +e.target.value; save(); redraw(); }
    });
    fnBox.addEventListener('click', function (e) {
      var row = e.target.closest('.gc-row'); if (!row) return;
      var i = +row.getAttribute('data-i');
      if (e.target.closest('.gc-del')) { rows.splice(i, 1); if (!rows.length) rows.push({ f: '' }); drawRows(); save(); redraw(); }
      if (e.target.closest('.gc-eye')) { rows[i].off = !rows[i].off; drawRows(); save(); redraw(); }
    });
    /* named graphs kept on this device, and a link that opens exactly this graph (22/12/2026) */
    L.savedList($('.gc-saved'), { store: store, key: 'saved', get: now, open: openState, name: label });
    $('.gc-share').prepend(L.linkButton(now, $('.gc-lmsg')));
    $('.gc-add').addEventListener('click', function () {
      if (rows.length >= 8) { msg.textContent = S.tooMany; return; }
      msg.textContent = '';
      rows.push({ f: '' }); drawRows(); save(); redraw();
      var inputs = L.$$('.gc-f', app); inputs[inputs.length - 1].focus();
    });
    $('.gc-ex').addEventListener('change', function (e) {
      var ex = EXAMPLES[+e.target.value]; if (!ex) return;
      rows = ex.map(function (f) { return { f: f }; }); e.target.value = '';
      drawRows(); save(); redraw(); api.home();
    });
    slBox.addEventListener('input', function (e) {
      var p = e.target.getAttribute('data-p'); if (!p) return;
      var v = e.target.type === 'range' ? +e.target.value : (function () { var f = X.tryCompile(e.target.value, { decimalComma: vi }); return f && !f.vars.length ? f({}) : NaN; })();
      if (!isFinite(v)) return;
      params[p] = v; api.setParam(p, v);
      L.$$('[data-p="' + p + '"]', slBox).forEach(function (el) { if (el !== e.target) el.value = el.type === 'range' ? v : X.fmt(v, vi ? 'vi' : 'en', 3); });
      clearTimeout(timer); timer = setTimeout(save, 400);
    });
    $('.gc-trace').addEventListener('change', function (e) { var r = rows[+e.target.value]; api.trace(r && r.curve ? r.curve : null); });
    $('.gc-tform').addEventListener('submit', table);
    $('.gc-find').addEventListener('click', findRoots);
    app.addEventListener('click', function (e) {
      var z = e.target.closest('[data-z]'); if (z && api) api.zoom(+z.getAttribute('data-z'));
    });
    $('.gc-home').addEventListener('click', function () { if (api) api.home(); });
    $('.gc-grid').addEventListener('change', function (e) { if (api) api.grid(e.target.checked); });
    $('.gc-png').addEventListener('click', function () { if (api) picture('png'); });
    $('.gc-svg').addEventListener('click', function () { if (api) picture('svg'); });
    L.fullButton($('.gc-full'), $('.gc-stage'));
    document.addEventListener('fullscreenchange', function () {
      if (!api) return;
      setTimeout(function () { var b = $('.lmg-board'); api.board.resizeContainer(b.clientWidth, b.clientHeight); api.update(); }, 80);
    });

    drawRows();
    var boardBox = $('.gc-board');
    root.LMGraph.load().then(function () {
      X = root.LMX; G = root.LMGraph;
      boardBox.innerHTML = '';
      api = G.mount(boardBox, { x: [HOME[0], HOME[1]], y: [HOME[2], HOME[3]], plots: [] }, { lessonMode: false, trace: false });
      api.lines = [];
      redraw();
    }).catch(function () { boardBox.innerHTML = '<p class="tl-err">' + esc(S.fail) + '</p>'; });
  });
})(window);
