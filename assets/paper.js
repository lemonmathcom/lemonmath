/* Lemonmath paper: a test laid out on A4 pages exactly as its PDF will look, with "Download PDF" and "Print" buttons.
 * Used by the test builder in Teachers' corner (assets/teacher.js) and by My classes once an assignment is set (assets/classroom.js),
 * so that teachers see the whole test, page by page, the moment it is made (owner's request, 01/12/2026).
 *
 *   var p = lmPaper.make({
 *     docs: [ { blocks: ['<header class="tq-head">…', '<h3 class="tq-part">…', '<div class="tq-q">…', …], label: 'Mã đề 101' },
 *             { blocks: [ … ], label: 'Đáp án', key: true } ],   // each doc starts on a new page; "key" docs are left out of "test only"
 *     file: 'lemonmath-kiem-tra',                                  // PDF file name, without .pdf
 *     title: 'Kiểm tra ngày 1/12', site: 'lemonmath.com' });
 *   box.appendChild(p.el);                                         // toolbar + pages (p.ready resolves once the pages are laid out)
 *
 * Blocks are HTML strings; maths is written as <span class="tex">…</span> and drawn here with KaTeX. A block never splits across
 * two pages; a part heading (.tq-part, or any block with data-kwn) moves to the next page with the question after it.
 * The pages are laid out at full size off screen (so the page breaks are those of the PDF), then shown scaled to fit the screen.
 * The PDF is made in the browser: each page is drawn by html2canvas-pro and put into jsPDF (both served from this site,
 * assets/vendor/pdf/, loaded only when a teacher asks for a PDF). Printing prints the very same pages.
 */
(function () {
  'use strict';
  var d = document, vi = d.documentElement.lang === 'vi';
  var src = d.currentScript && d.currentScript.src, VENDOR = (src ? src.replace(/[^\/]*$/, '') : '') + 'vendor/pdf/';
  var SCALE = 2, JPEG = 0.8;            // about 190 dpi: sharp on paper, about 200–350 KB a page
  var T = vi ? {
    pdf: '⬇ Tải PDF', print: '🖨 In', both: 'Đề và đáp án', test: 'Chỉ đề', one: function (k) { return k === 'pdf' ? '⬇ Tải file PDF' : '🖨 In'; },
    laying: 'Đang dàn trang…', count: function (a, b) { return b ? 'Đề ' + a + ' trang · đáp án ' + b + ' trang (khổ A4)' : a + ' trang A4'; },
    page: function (i, n) { return 'Trang ' + i + '/' + n; }, making: function (i, n) { return 'Đang tạo file PDF: trang ' + i + '/' + n + '…'; },
    done: '✓ Đã tạo file PDF. Xem trong mục Tải xuống của máy.', fail: 'Chưa tạo được file PDF (có thể do mất mạng). Thầy cô bấm "In" rồi chọn "Lưu dưới dạng PDF" cũng được.',
    zoom: 'Trên điện thoại, chụm hai ngón tay để phóng to trang, hoặc tải file PDF về để xem rõ hơn.',
    odd: 'Step by step', even: 'Học với lòng hăng say và niềm phấn khởi', pagesL: 'Các trang của đề'
  } : {
    pdf: '⬇ Download PDF', print: '🖨 Print', both: 'Test and answers', test: 'Test only', one: function (k) { return k === 'pdf' ? '⬇ Download the PDF' : '🖨 Print'; },
    laying: 'Laying out the pages…', count: function (a, b) { return b ? 'Test ' + a + (a === 1 ? ' page' : ' pages') + ' · answers ' + b + (b === 1 ? ' page' : ' pages') + ' (A4)' : a + (a === 1 ? ' A4 page' : ' A4 pages'); },
    page: function (i, n) { return 'Page ' + i + ' of ' + n; }, making: function (i, n) { return 'Making the PDF: page ' + i + ' of ' + n + '…'; },
    done: '✓ PDF ready. Look in your Downloads.', fail: 'The PDF could not be made (perhaps you are offline). Press "Print" and choose "Save as PDF" instead.',
    zoom: 'On a phone, pinch to zoom into a page, or download the PDF to read it more easily.',
    odd: 'Step by step', even: 'Study with passion and excitement', pagesL: 'Pages of the test'
  };
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function drawMath(root) {
    if (!window.katex) return;
    Array.prototype.slice.call(root.querySelectorAll('.tex')).forEach(function (s) {
      try { window.katex.render(s.textContent, s, { displayMode: s.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' }); s.classList.remove('tex'); } catch (e) {}
    });
  }
  // fonts used for the first time (KaTeX's, the heading font) change line heights: lay out only once they are in
  function fontsReady() {
    var f = d.fonts;
    if (!f || !f.ready) return wait(400);
    return f.ready.then(function () { return wait(30); }).then(function () { return f.status === 'loaded' ? null : f.ready; });
  }
  function toNode(html) {
    var t = d.createElement('template'); t.innerHTML = String(html).trim();
    var kids = Array.prototype.slice.call(t.content.childNodes).filter(function (n) { return n.nodeType === 1 || (n.nodeType === 3 && n.textContent.trim()); });
    if (kids.length === 1 && kids[0].nodeType === 1) return kids[0];
    var w = el('div', 'lp-blk'); kids.forEach(function (n) { w.appendChild(n); }); return w;
  }
  function newPage(host) {
    var p = el('div', 'lp-page', '<div class="lp-body"></div><div class="lp-foot"></div>');
    host.appendChild(p); return p;
  }
  function over(body) { return body.scrollHeight > body.clientHeight + 1; }
  function keep(n) { return !!n && (n.classList.contains('tq-part') || n.hasAttribute('data-kwn')); }
  // one block taller than a whole page (very rare): shrink it rather than cut it off
  function shrink(b, body) {
    var room = body.clientHeight - b.offsetTop + body.offsetTop, h = b.offsetHeight;
    if (h > 0 && room > 0) b.style.zoom = Math.max(0.45, Math.floor(room / h * 98) / 100);
  }

  /* docs -> pages, laid out off screen at full size */
  function layout(docs, site) {
    var host = el('div', 'lp-host'); host.setAttribute('aria-hidden', 'true'); d.body.appendChild(host);
    var col = newPage(host), stage = col.firstChild;
    col.style.height = 'auto'; stage.style.height = 'auto';             // a staging column as wide as a page: draw the maths, load the fonts
    var nodes = docs.map(function (doc) { return doc.blocks.map(function (h) { var n = toNode(h); stage.appendChild(n); return n; }); });
    drawMath(stage);
    void stage.offsetHeight;
    return fontsReady().then(function () {
      col.remove();
      var all = [];
      docs.forEach(function (doc, di) {
        var mine = [], page = newPage(host), body = page.firstChild;
        nodes[di].forEach(function (b) {
          body.appendChild(b);
          if (!over(body)) return;
          if (body.children.length > 1) {
            body.removeChild(b);
            var carry = [];
            while (body.children.length > 1 && keep(body.lastElementChild)) carry.unshift(body.removeChild(body.lastElementChild));
            mine.push(page); page = newPage(host); body = page.firstChild;
            carry.concat([b]).forEach(function (x) { body.appendChild(x); });
          }
          if (over(body)) shrink(b, body);
        });
        mine.push(page);
        mine.forEach(function (p, i) { all.push({ p: p, key: !!doc.key, label: doc.label || '', i: i, n: mine.length }); });
      });
      all.forEach(function (x, g) {
        x.p.lastChild.innerHTML = '<span>' + esc(site) + '</span><i>' + (g % 2 ? T.even : T.odd) + '</i><span>' + (x.label ? esc(x.label) + ' · ' : '') + T.page(x.i + 1, x.n) + '</span>';
        if (x.key) x.p.setAttribute('data-key', '1');
      });
      return { host: host, pages: all.map(function (x) { return x.p; }) };
    });
  }

  /* the PDF, made in the browser */
  var libs = null;
  function loadScript(u) { return new Promise(function (ok, no) { var s = d.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; d.head.appendChild(s); }); }
  function loadLibs() {
    if (libs) return libs;
    libs = Promise.all([loadScript(VENDOR + 'html2canvas-pro.min.js'), loadScript(VENDOR + 'jspdf.umd.min.js')]).then(function () {
      var h = window.html2canvas; h = h && typeof h !== 'function' ? h.default || h.html2canvas : h;
      if (typeof h !== 'function' || !window.jspdf || !window.jspdf.jsPDF) throw new Error('pdf libraries');
      return { shot: h, PDF: window.jspdf.jsPDF };
    });
    libs.catch(function () { libs = null; });   // offline: try again next time
    return libs;
  }
  function makePdf(pages, o, say) {
    return loadLibs().then(function (L) {
      var doc = new L.PDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
      doc.setProperties({ title: o.title || o.file, creator: o.site, author: o.site });
      var host = el('div', 'lp-host lp-shot'); host.setAttribute('aria-hidden', 'true'); d.body.appendChild(host);
      var i = 0;
      var next = function () {
        if (i >= pages.length) return null;
        say(T.making(i + 1, pages.length));
        var pg = pages[i].cloneNode(true); pg.style.transform = 'none';
        host.textContent = ''; host.appendChild(pg);
        return L.shot(pg, {
          scale: SCALE, backgroundColor: '#ffffff', logging: false, useCORS: true, windowWidth: 1280, windowHeight: 1800, scrollX: 0, scrollY: 0,
          onclone: function (cd) { var h = cd.querySelector('.lp-shot'); if (h) { h.style.left = '0px'; h.style.top = '0px'; } }
        }).then(function (c) {
          if (i) doc.addPage('a4', 'portrait');
          doc.addImage(c.toDataURL('image/jpeg', JPEG), 'JPEG', 0, 0, 210, 297);
          c.width = c.height = 0;                  // let go of the memory now (phones keep big canvases around)
          i++;
          return wait(0).then(next);
        });
      };
      return Promise.resolve().then(next).then(function () { host.remove(); doc.save(o.file + '.pdf'); }, function (e) { host.remove(); throw e; });
    });
  }

  /* printing prints the same pages, one sheet each */
  function printPages(pages) {
    var area = el('div'); area.id = 'lp-print-area';
    pages.forEach(function (p) { var c = p.cloneNode(true); c.style.transform = 'none'; area.appendChild(c); });
    var st = el('style'); st.textContent = '@page { size: A4; margin: 0; }';
    var old = d.getElementById('lp-print-area'); if (old) old.remove();
    d.head.appendChild(st); d.body.appendChild(area); d.documentElement.classList.add('lp-printing');
    var done = function () { d.documentElement.classList.remove('lp-printing'); area.remove(); st.remove(); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(function () { window.print(); setTimeout(function () { if (d.documentElement.classList.contains('lp-printing') && !window.matchMedia('print').matches) done(); }, 1500); }, 50);
  }

  function make(o) {
    o = o || {};
    o.site = o.site || 'lemonmath.com'; o.file = o.file || 'lemonmath';
    var docs = (o.docs || []).filter(function (x) { return x && x.blocks && x.blocks.length; });
    var split = docs.some(function (x) { return x.key; }) && docs.some(function (x) { return !x.key; });
    var btn = function (k, w, label, main) { return '<button type="button" class="btn' + (main ? '' : ' btn-outline') + '" data-lp="' + k + '" data-w="' + w + '" disabled>' + label + '</button>'; };
    var group = function (k) {
      return split ? '<span class="lp-grp"><span class="lp-gl">' + T[k] + ':</span>' + btn(k, 'all', T.both, k === 'pdf') + btn(k, 'test', T.test) + '</span>' : btn(k, 'all', T.one(k), k === 'pdf');
    };
    var view = el('section', 'lp-view', '<div class="lp-bar">' + group('pdf') + group('print') + '</div><p class="lp-info" aria-live="polite">' + T.laying + '</p><p class="lp-zoom" hidden>' + T.zoom + '</p><div class="lp-pages" role="region" aria-label="' + esc(T.pagesL) + '"></div>');
    var box = view.querySelector('.lp-pages'), info = view.querySelector('.lp-info'), zoom = view.querySelector('.lp-zoom'), pages = [], pageW = 0, busy = false;
    var say = function (t) { info.textContent = t; };
    var summary = function () { var k = pages.filter(function (p) { return p.hasAttribute('data-key'); }).length; return T.count(pages.length - k, k); };
    var fit = function () {
      if (!pages.length) return;
      var cs = getComputedStyle(box), w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (!(w > 0)) return;                                   // hidden for now (a closed box): fitted when it opens
      pageW = pageW || pages[0].offsetWidth || 794;
      var s = Math.min(1, w / pageW);
      box.style.setProperty('--lp-s', s.toFixed(4));
      zoom.hidden = s > 0.62;
    };
    var ready = layout(docs, o.site).then(function (r) {
      pages = r.pages;
      pages.forEach(function (p) { var s = el('div', 'lp-slot'); s.appendChild(p); box.appendChild(s); });
      r.host.remove();
      if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener('resize', fit);
      fit();
      Array.prototype.slice.call(view.querySelectorAll('[data-lp]')).forEach(function (b) { b.disabled = false; });
      say(summary());
      return pages;
    });
    view.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-lp]') : null;
      if (!b || b.disabled || busy || !pages.length) return;
      var list = b.getAttribute('data-w') === 'test' ? pages.filter(function (p) { return !p.hasAttribute('data-key'); }) : pages;
      if (b.getAttribute('data-lp') === 'print') { printPages(list); return; }
      var bs = Array.prototype.slice.call(view.querySelectorAll('[data-lp]'));
      busy = true; bs.forEach(function (x) { x.disabled = true; });
      var f = { file: o.file + (split && b.getAttribute('data-w') === 'test' ? (vi ? '-chi-de' : '-test-only') : ''), title: o.title, site: o.site };
      makePdf(list, f, say).then(function () { say(T.done); setTimeout(function () { if (!busy) say(summary()); }, 6000); }, function () { say(T.fail); })
        .then(function () { busy = false; bs.forEach(function (x) { x.disabled = false; }); });
    });
    return { el: view, ready: ready };
  }
  // a file name from a title: no accents, no spaces ("Kiểm tra ngày 1/12" -> "kiem-tra-ngay-1-12")
  function slug(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  }
  window.lmPaper = { make: make, slug: slug };
})();
