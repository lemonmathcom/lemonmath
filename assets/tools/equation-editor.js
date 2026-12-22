/* Lemonmath · LemonMath Tools · Math Equation Editor.
 *
 * Typing: MathLive (<math-field>, maths keyboard on phones and tablets), served from /assets/vendor/mathlive.
 * Pictures: MathJax turns the LaTeX into a true vector SVG (paths, no fonts needed), which opens in Word, PowerPoint,
 * Google Docs and image editors; the PNG is that SVG drawn on a canvas at 3× size. MathJax is loaded only when a picture
 * is asked for, and its font files come from /assets/vendor too (never from a CDN).
 * Recent formulas are kept on this device.
 */
(function (root) {
  'use strict';
  var L = root.LMT;
  if (!L) return;
  var d = document;

  function script(src) { return new Promise(function (ok, no) { var s = d.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; d.head.appendChild(s); }); }
  var mathlive = null, mathjax = null;
  function loadMathLive(vi) {
    if (!mathlive) mathlive = script('/assets/vendor/mathlive/mathlive.min.js').then(function () {
      var M = root.MathfieldElement;
      M.fontsDirectory = '/assets/vendor/mathlive/fonts';
      M.soundsDirectory = null;
      if (vi) M.decimalSeparator = ',';
      return customElements.whenDefined('math-field');
    });
    return mathlive;
  }
  function loadMathJax() {
    if (!mathjax) {
      root.MathJax = {
        loader: { load: ['input/tex', 'output/svg'], paths: { mathjax: '/assets/vendor/mathjax', 'mathjax-newcm': '/assets/vendor/mathjax-newcm-font' } },
        startup: { typeset: false },
        tex: { packages: { '[+]': ['ams'] } },
        svg: { fontCache: 'none' }
      };
      mathjax = script('/assets/vendor/mathjax/startup.js').then(function () { return root.MathJax.startup.promise; }).catch(function (e) { mathjax = null; throw e; });
    }
    return mathjax;
  }

  L.tool('equation-editor', function (app, ctx) {
    var vi = ctx.vi, esc = L.esc, store = ctx.store;
    var S = vi ? {
      field: 'Công thức', kb: '⌨ Bàn phím toán', code: 'Mã LaTeX (sửa trực tiếp được)', tpl: 'Mẫu nhanh', copyTex: '📋 Chép LaTeX', copyMml: '📋 Chép MathML',
      svg: '📐 Tải SVG', png: '🖼 Tải PNG', copyPng: '📋 Chép ảnh', size: 'Cỡ chữ', color: 'Màu chữ', bg: 'Nền', transparent: 'Trong suốt', prev: 'Ảnh sẽ lưu',
      hist: 'Công thức gần đây', noHist: 'Chưa có công thức nào. Mỗi lần bạn chép hoặc lưu ảnh, công thức được giữ lại ở đây.', clear: 'Xoá danh sách', sure: 'Bấm lần nữa để xoá',
      pins: 'Công thức ghim', pin: 'Ghim công thức này', unpin: 'Bỏ ghim', pinHelp: 'Bấm ☆ cạnh một công thức gần đây để ghim lại. Công thức ghim không mất khi xoá danh sách.',
      loading: 'Đang tải bộ gõ công thức…', fail: 'Chưa tải được bộ gõ công thức. Kiểm tra mạng rồi tải lại trang.', making: 'Đang tạo ảnh…', noPic: 'Chưa tạo được ảnh cho công thức này.',
      done: 'Đã lưu ảnh.', copiedPng: 'Đã chép ảnh, dán (Ctrl+V) vào Word, PowerPoint hay Zalo.', noClip: 'Trình duyệt này chưa cho chép ảnh; hãy dùng Tải PNG.',
      word: 'Dán vào Word: chép MathML rồi dán (Ctrl+V) là được công thức sửa được; hoặc chèn ảnh SVG để in sắc nét.', empty: 'Hãy gõ một công thức trước.'
    } : {
      field: 'Formula', kb: '⌨ Maths keyboard', code: 'LaTeX code (you can edit it here)', tpl: 'Quick templates', copyTex: '📋 Copy LaTeX', copyMml: '📋 Copy MathML',
      svg: '📐 Download SVG', png: '🖼 Download PNG', copyPng: '📋 Copy picture', size: 'Text size', color: 'Text colour', bg: 'Background', transparent: 'Transparent', prev: 'Picture to save',
      hist: 'Recent formulas', noHist: 'No formulas yet. Each time you copy or save a picture, the formula is kept here.', clear: 'Clear the list', sure: 'Press again to clear',
      pins: 'Pinned formulas', pin: 'Pin this formula', unpin: 'Unpin', pinHelp: 'Press ☆ next to a recent formula to pin it. Pinned formulas stay when you clear the list.',
      loading: 'Loading the formula editor…', fail: 'The formula editor could not load. Check the connection and reload the page.', making: 'Making the picture…', noPic: 'Could not make a picture of this formula.',
      done: 'Picture saved.', copiedPng: 'Picture copied: paste it (Ctrl+V) into Word, PowerPoint or a chat.', noClip: 'This browser cannot copy pictures yet; use Download PNG.',
      word: 'Into Word: copy MathML and paste (Ctrl+V) to get an editable equation, or insert the SVG picture for sharp printing.', empty: 'Type a formula first.'
    };
    var TPL = [
      ['a⁄b', '\\frac{#0}{#?}'], ['√', '\\sqrt{#0}'], ['ⁿ√', '\\sqrt[#?]{#0}'], ['xⁿ', '#0^{#?}'], ['xₙ', '#0_{#?}'], ['|x|', '\\left|#0\\right|'],
      ['log', '\\log_{#?}\\left(#0\\right)'], ['lim', '\\lim_{x\\to#?}#0'], ['∫', '\\int_{#?}^{#?}#0\\,\\mathrm{d}x'], ['∑', '\\sum_{k=1}^{n}#0'],
      ['{ hệ', '\\begin{cases}#0\\\\#?\\end{cases}'], ['[ ] ma trận', '\\begin{pmatrix}#0 & #?\\\\ #? & #?\\end{pmatrix}'], ['→ vectơ', '\\overrightarrow{#0}'], ['°', '^{\\circ}'],
      ['π', '\\pi'], ['∞', '\\infty'], ['±', '\\pm'], ['≠', '\\ne'], ['≤', '\\le'], ['≥', '\\ge'], ['∈', '\\in'], ['∅', '\\varnothing'], ['ℝ', '\\mathbb{R}'], ['⇔', '\\Leftrightarrow'], ['Δ', '\\Delta']
    ];
    if (!vi) TPL.forEach(function (t) { t[0] = t[0].replace(' hệ', ' system').replace(' ma trận', ' matrix').replace(' vectơ', ' vector'); });
    var START = 'x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}';

    app.innerHTML =
      '<div class="tl-panel">' +
      '  <div class="ee-host"><p class="tl-help ee-load">' + esc(S.loading) + '</p></div>' +
      '  <div class="tl-row" style="margin-top:8px"><button type="button" class="btn btn-outline btn-sm ee-kb">' + esc(S.kb) + '</button></div>' +
      '  <p class="tl-help" style="margin-bottom:0">' + esc(S.tpl) + '</p><div class="ee-tpl">' + TPL.map(function (t, i) { return '<button type="button" data-t="' + i + '">' + esc(t[0]) + '</button>'; }).join('') + '</div>' +
      '  <label class="tl-help" for="ee-code" style="display:block;margin-top:12px">' + esc(S.code) + '</label><textarea id="ee-code" class="ee-code" rows="2" spellcheck="false"></textarea>' +
      '  <div class="tl-row" style="margin-top:10px"><button type="button" class="btn btn-sm ee-tex">' + esc(S.copyTex) + '</button><button type="button" class="btn btn-outline btn-sm ee-mml">' + esc(S.copyMml) + '</button><span class="tl-msg ee-msg" aria-live="polite"></span></div>' +
      '  <p class="tl-help">' + esc(S.word) + '</p>' +
      '</div>' +
      '<div class="ee-out">' +
      '  <div class="tl-panel"><h2>' + esc(S.prev) + '</h2>' +
      '    <div class="tl-row"><label>' + esc(S.size) + ' <select class="ee-size"><option value="18">18 px</option><option value="24">24 px</option><option value="32" selected>32 px</option><option value="48">48 px</option><option value="72">72 px</option></select></label>' +
      '      <label>' + esc(S.color) + ' <input type="color" class="ee-color" value="#1f2937"></label>' +
      '      <label>' + esc(S.bg) + ' <input type="color" class="ee-bgc" value="#ffffff"></label><label class="tl-check"><input type="checkbox" class="ee-tr" checked> ' + esc(S.transparent) + '</label></div>' +
      '    <div class="ee-prev" aria-live="polite"></div>' +
      '    <div class="tl-row" style="margin-top:10px"><button type="button" class="btn btn-sm ee-png">' + esc(S.png) + '</button><button type="button" class="btn btn-outline btn-sm ee-svg">' + esc(S.svg) + '</button><button type="button" class="btn btn-outline btn-sm ee-cpng">' + esc(S.copyPng) + '</button><span class="tl-msg ee-pmsg" aria-live="polite"></span></div>' +
      '  </div>' +
      '  <div class="tl-panel ee-pins"><h2>⭐ ' + esc(S.pins) + '</h2><p class="tl-help ee-nopins">' + esc(S.pinHelp) + '</p><ol></ol></div>' +
      '  <div class="tl-panel ee-hist"><h2>🕘 ' + esc(S.hist) + '</h2><p class="tl-help ee-nohist">' + esc(S.noHist) + '</p><ol></ol><p><button type="button" class="btn btn-outline btn-sm ee-clear">' + esc(S.clear) + '</button></p></div>' +
      '</div>';

    var $ = function (s) { return L.$(s, app); };
    var code = $('#ee-code'), prev = $('.ee-prev'), msg = $('.ee-msg'), pmsg = $('.ee-pmsg'), mf = null;
    msg.before(L.linkButton(function () { var t = latex(); return t ? { t: t } : null; }, msg));
    var opt = { size: store.get('size', '32'), color: store.get('color', '#1f2937'), bg: store.get('bg', '#ffffff'), tr: store.get('tr', true) !== false };
    $('.ee-size').value = opt.size; $('.ee-color').value = opt.color; $('.ee-bgc').value = opt.bg; $('.ee-tr').checked = opt.tr;
    var hist = store.get('hist', []);
    if (!Array.isArray(hist)) hist = [];

    function latex() { return (mf ? mf.value : code.value).trim(); }
    function flash(el, t) { el.textContent = t; clearTimeout(el.t); el.t = setTimeout(function () { el.textContent = ''; }, 3000); }
    function remember() {
      var t = latex(); if (!t) return;
      hist = [t].concat(hist.filter(function (h) { return h !== t; })).slice(0, 30);
      store.set('hist', hist); drawHist();
    }
    /* pinned formulas (22/12/2026): the few a teacher types again and again, kept apart from the recent list */
    var pins = store.get('pins', []); if (!Array.isArray(pins)) pins = [];
    function short(h) { return esc(h.length > 90 ? h.slice(0, 88) + '…' : h); }
    function drawHist() {
      $('.ee-pins ol').innerHTML = pins.map(function (h, i) { return '<li><button type="button" data-p="' + i + '" title="' + esc(h) + '">' + short(h) + '</button><button type="button" class="ee-unpin" data-u="' + i + '" aria-label="' + esc(S.unpin) + '">✕</button></li>'; }).join('');
      $('.ee-nopins').hidden = pins.length > 0;
      $('.ee-hist ol').innerHTML = hist.map(function (h, i) { var on = pins.indexOf(h) >= 0; return '<li><button type="button" data-h="' + i + '" title="' + esc(h) + '">' + short(h) + '</button><button type="button" class="ee-pin" data-pin="' + i + '" aria-pressed="' + on + '" aria-label="' + esc(on ? S.unpin : S.pin) + '">' + (on ? '★' : '☆') + '</button></li>'; }).join('');
      L.note('equation-editor', pins[0] || hist[0] || '');
      $('.ee-nohist').hidden = hist.length > 0; $('.ee-clear').hidden = !hist.length;
    }

    /* the picture: MathJax SVG with the chosen size, colour and background */
    var picTimer = 0, lastSvg = null;
    function picture() {
      clearTimeout(picTimer);
      picTimer = setTimeout(function () {
        var t = latex();
        if (!t) { prev.innerHTML = ''; lastSvg = null; return; }
        loadMathJax().then(function () { return root.MathJax.tex2svgPromise(t, { display: true }); }).then(function (node) {
          var svg = node.querySelector('svg');
          if (!svg || node.querySelector('[data-mjx-error], merror')) throw new Error('tex');
          var px = +opt.size;
          svg.style.color = opt.color;
          svg.style.fontSize = px + 'px';
          prev.innerHTML = ''; prev.appendChild(svg);
          var r = svg.getBoundingClientRect(), padPx = Math.round(px * 0.3), w = Math.ceil(r.width) + 2 * padPx, h = Math.ceil(r.height) + 2 * padPx;
          var vb = svg.getAttribute('viewBox').split(/\s+/).map(Number), padU = vb[3] * padPx / Math.max(1, r.height);   // the margin in the SVG's own units
          var out = svg.cloneNode(true);
          out.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
          out.removeAttribute('style'); out.removeAttribute('role'); out.removeAttribute('focusable');
          out.setAttribute('viewBox', [vb[0] - padU, vb[1] - padU, vb[2] + 2 * padU, vb[3] + 2 * padU].join(' '));
          out.setAttribute('width', w); out.setAttribute('height', h);
          var s = new XMLSerializer().serializeToString(out).replace(/currentColor/g, opt.color);
          if (!opt.tr) s = s.replace(/(<svg[^>]*>)/, '$1<rect x="' + (vb[0] - padU) + '" y="' + (vb[1] - padU) + '" width="' + (vb[2] + 2 * padU) + '" height="' + (vb[3] + 2 * padU) + '" fill="' + opt.bg + '"/>');
          lastSvg = { text: s, w: w, h: h };
          prev.style.backgroundColor = opt.tr ? '' : opt.bg;
        }).catch(function () { prev.innerHTML = '<p class="tl-err">' + esc(S.noPic) + '</p>'; lastSvg = null; });
      }, 300);
    }
    function png() {
      return new Promise(function (ok, no) {
        if (!lastSvg) { no(new Error('none')); return; }
        var img = new Image(), k = 3;
        img.onload = function () {
          var c = d.createElement('canvas'); c.width = lastSvg.w * k; c.height = lastSvg.h * k;
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          c.toBlob(function (b) { if (b) ok(b); else no(new Error('blob')); }, 'image/png');
        };
        img.onerror = no;
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(lastSvg.text);
      });
    }
    function changed() { code.value = latex(); picture(); store.set('last', latex()); }

    /* events */
    $('.ee-tpl').addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'); if (!b || !mf) return;
      mf.executeCommand(['insert', TPL[+b.getAttribute('data-t')][1], { selectionMode: 'placeholder', focus: true }]);
      mf.focus(); changed();
    });
    code.addEventListener('input', function () { if (mf) mf.setValue(code.value, { silenceNotifications: true }); picture(); store.set('last', code.value.trim()); });
    $('.ee-kb').addEventListener('click', function () { if (!mf) return; mf.focus(); var k = root.mathVirtualKeyboard; if (k) { if (k.visible) k.hide(); else k.show(); } });
    $('.ee-tex').addEventListener('click', function () { if (!latex()) { flash(msg, S.empty); return; } L.copyText(latex()).then(function () { flash(msg, ctx.C.copied); remember(); }, function () { flash(msg, ctx.C.copyFail); }); });
    $('.ee-mml').addEventListener('click', function () {
      if (!latex() || !root.MathLive) { flash(msg, S.empty); return; }
      var m = root.MathLive.convertLatexToMathMl(latex());
      if (!/^<math/.test(m)) m = '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">' + m + '</math>';
      L.copyText(m).then(function () { flash(msg, ctx.C.copied); remember(); }, function () { flash(msg, ctx.C.copyFail); });
    });
    $('.ee-svg').addEventListener('click', function () { if (!lastSvg) { flash(pmsg, S.empty); return; } L.download(vi ? 'cong-thuc.svg' : 'formula.svg', lastSvg.text, 'image/svg+xml'); flash(pmsg, S.done); remember(); });
    $('.ee-png').addEventListener('click', function () { png().then(function (b) { L.download(vi ? 'cong-thuc.png' : 'formula.png', b, 'image/png'); flash(pmsg, S.done); remember(); }, function () { flash(pmsg, S.noPic); }); });
    $('.ee-cpng').addEventListener('click', function () {
      if (!root.ClipboardItem || !navigator.clipboard || !navigator.clipboard.write) { flash(pmsg, S.noClip); return; }
      png().then(function (b) { return navigator.clipboard.write([new root.ClipboardItem({ 'image/png': b })]); })
        .then(function () { flash(pmsg, S.copiedPng); remember(); }, function () { flash(pmsg, S.noClip); });
    });
    $('.ee-size').addEventListener('change', function (e) { opt.size = e.target.value; store.set('size', opt.size); picture(); });
    $('.ee-color').addEventListener('input', function (e) { opt.color = e.target.value; store.set('color', opt.color); picture(); });
    $('.ee-bgc').addEventListener('input', function (e) { opt.bg = e.target.value; store.set('bg', opt.bg); if (!opt.tr) picture(); });
    $('.ee-tr').addEventListener('change', function (e) { opt.tr = e.target.checked; store.set('tr', opt.tr); picture(); });
    function use(t) { if (mf) mf.setValue(t); code.value = t; picture(); store.set('last', t); }
    $('.ee-hist ol').addEventListener('click', function (e) {
      var p = e.target.closest('[data-pin]');
      if (p) { var h = hist[+p.getAttribute('data-pin')]; pins = pins.indexOf(h) >= 0 ? pins.filter(function (x) { return x !== h; }) : [h].concat(pins).slice(0, 20); store.set('pins', pins); drawHist(); return; }
      var b = e.target.closest('[data-h]'); if (!b) return; use(hist[+b.getAttribute('data-h')]);
    });
    $('.ee-pins ol').addEventListener('click', function (e) {
      var u = e.target.closest('[data-u]');
      if (u) { pins.splice(+u.getAttribute('data-u'), 1); store.set('pins', pins); drawHist(); return; }
      var b = e.target.closest('[data-p]'); if (b) use(pins[+b.getAttribute('data-p')]);
    });
    L.confirmButton($('.ee-clear'), S.sure, function () { hist = []; store.set('hist', hist); drawHist(); });
    drawHist();

    var lk = L.linked();   // a "#s=…" link opens this formula (22/12/2026)
    if (lk && typeof lk.t === 'string' && lk.t.length <= 2000) { store.set('last', lk.t); try { root.history.replaceState(null, '', root.location.pathname + root.location.search); } catch (e) {} }
    var first = store.get('last', '') || START;
    code.value = first;
    picture();
    loadMathLive(vi).then(function () {
      mf = new root.MathfieldElement();
      mf.className = 'ee-field';
      mf.setAttribute('aria-label', S.field);
      mf.mathVirtualKeyboardPolicy = 'auto';
      mf.smartFence = true;
      $('.ee-host').innerHTML = '';
      $('.ee-host').appendChild(mf);
      mf.value = first;
      mf.addEventListener('input', changed);
    }).catch(function () { $('.ee-host').innerHTML = '<p class="tl-err">' + esc(S.fail) + '</p>'; });
  });
})(window);
