/* Lemonmath paper: a test laid out on A4 pages exactly as its PDF will look, with "Download PDF" and "Print" buttons.
 * Used by the test builder in Teachers' corner (assets/teacher.js) and by My classes once an assignment is set (assets/classroom.js),
 * so that teachers see the whole test, page by page, the moment it is made (owner's request, 01/12/2026).
 *
 *   var p = lmPaper.make({
 *     docs: [ { blocks: ['<header class="tq-head">…', '<h3 class="tq-part">…', '<div class="tq-q">…', …], label: 'Mã đề 101' },
 *             { blocks: [ … ], label: 'Đáp án', key: true } ],   // each doc starts on a new page; "key" docs are left out of "test only", and are all of "answers only"
 *     file: 'kiem-tra', title: 'Kiểm tra ngày 1/12' });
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
  var SCALE = 2, JPEG = 0.8;            // about 190 dpi: sharp on paper, about 200–350 KB a page
  var T = vi ? {
    pdf: '⬇ Tải PDF', print: '🖨 In', both: 'Đề và đáp án', test: 'Chỉ đề', key: 'Chỉ đáp án', one: function (k) { return k === 'pdf' ? '⬇ Tải file PDF' : '🖨 In'; },
    laying: 'Đang dàn trang…', count: function (a, b) { return b ? 'Đề ' + a + ' trang · đáp án ' + b + ' trang (khổ A4)' : a + ' trang A4'; },
    making: function (i, n) { return 'Đang tạo file PDF: trang ' + i + '/' + n + '…'; },
    done: '✓ Đã tạo file PDF. Xem trong mục Tải xuống của máy.', fail: 'Chưa tạo được file PDF (có thể do mất mạng). Thầy cô bấm "In" rồi chọn "Lưu dưới dạng PDF" cũng được.',
    zoom: 'Trên điện thoại, chụm hai ngón tay để phóng to trang, hoặc tải file PDF về để xem rõ hơn.',
    pagesL: 'Các trang của đề',
    missing: function (list) { return '⚠ Chưa tải được hình của ' + list + '. Chưa thể tải PDF, Word hay in để đề không bị thiếu hình. Thầy cô kiểm tra mạng rồi bấm "Thử lại", hoặc bỏ câu đó khỏi đề.'; },
    retry: '↻ Thử lại', missingImg: 'Chưa tải được hình', question: 'câu', and: ' và '
  } : {
    pdf: '⬇ Download PDF', print: '🖨 Print', both: 'Test and answers', test: 'Test only', key: 'Answers only', one: function (k) { return k === 'pdf' ? '⬇ Download the PDF' : '🖨 Print'; },
    laying: 'Laying out the pages…', count: function (a, b) { return b ? 'Test ' + a + (a === 1 ? ' page' : ' pages') + ' · answers ' + b + (b === 1 ? ' page' : ' pages') + ' (A4)' : a + (a === 1 ? ' A4 page' : ' A4 pages'); },
    making: function (i, n) { return 'Making the PDF: page ' + i + ' of ' + n + '…'; },
    done: '✓ PDF ready. Look in your Downloads.', fail: 'The PDF could not be made (perhaps you are offline). Press "Print" and choose "Save as PDF" instead.',
    zoom: 'On a phone, pinch to zoom into a page, or download the PDF to read it more easily.',
    pagesL: 'Pages of the test',
    missing: function (list) { return '⚠ A picture of ' + list + ' could not be loaded. PDF, Word and printing are paused so the test is never missing a picture. Check your connection and press "Try again", or take that question out.'; },
    retry: '↻ Try again', missingImg: 'Picture not loaded', question: 'question', and: ' and '
  };
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function drawMath(root) {
    if (!window.katex) return;
    if (window.lmArrows) window.lmArrows.fix(root);   // vectors pasted from Word (assets/vec-arrows.js)
    Array.prototype.slice.call(root.querySelectorAll('.tex')).forEach(function (s) {
      try { window.lmDocument.renderExportMath(s); } catch (e) {}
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
  function newPage(host, kind) {
    var p = el('div', kind === 'test' ? 'lp-page lp-exam' : 'lp-page', '<div class="lp-body"></div><div class="lp-foot"></div>');
    host.appendChild(p); return p;
  }
  function overHeight(body) { return body.scrollHeight > body.clientHeight; }
  function overWidth(body) { return body.scrollWidth > body.clientWidth; }
  function pageBlocks(blocks) {
    var groups = [], pending = [];
    blocks.forEach(function (block) {
      if (block.matches('.lm-doc-ending') && groups.length && !pending.length) {
        groups[groups.length - 1].push(block);
        return;
      }
      pending.push(block);
      if (!block.matches('.tq-part, [data-kwn]')) {
        groups.push(pending);
        pending = [];
      }
    });
    if (pending.length) groups.push(pending);
    return groups;
  }
  /* Where the pages of one test break. Every block is measured once, in the staging column (as wide as a page), and the
     groups are shared out by those sizes; the caller then looks at the real pages. Appending block by block and asking for
     the height each time made the browser work out the whole site page again for every question: 24 versions took minutes
     (24/12/2026). */
  function measure(groups) {
    return groups.map(function (blocks) {
      var first = blocks[0], last = blocks[blocks.length - 1];
      return {
        top: first.getBoundingClientRect().top - (parseFloat(getComputedStyle(first).marginTop) || 0),
        bottom: last.getBoundingClientRect().bottom + (parseFloat(getComputedStyle(last).marginBottom) || 0)
      };
    });
  }
  // from: the first group to share out; returns the index of the group that opens each page
  function breaks(sizes, room, from) {
    var starts = [from];
    for (var i = from + 1; i < sizes.length; i++) if (sizes[i].bottom - sizes[starts[starts.length - 1]].top > room + 1) starts.push(i);
    return starts;
  }

  // A question that exceeds an empty page needs a smaller scale, including any heading it carries.
  function fitGroup(group, body) {
    var low = 0, high = 1;
    for (var i = 0; i < 12; i++) {
      var scale = (low + high) / 2;
      group.style.zoom = scale;
      if (overHeight(body) || overWidth(body)) high = scale;
      else low = scale;
    }
    group.style.zoom = low || 1 / 4096;
  }

  // A displayed formula wider than its box (a long chain of equalities in a table cell of the mark scheme) is
  // drawn smaller to fit, rather than running into the next column or off the page.
  function fitWideMath(root) {
    Array.prototype.slice.call(root.querySelectorAll('.katex-display > .katex')).forEach(function (k) {
      var room = k.parentElement.clientWidth, wide = k.scrollWidth;
      // a smaller font, not zoom: KaTeX measures in em, and the PDF copy (html2canvas) keeps the spacing right
      if (room && wide > room + 1) k.style.fontSize = (parseFloat(getComputedStyle(k).fontSize) * Math.max(.5, .98 * room / wide)).toFixed(2) + 'px';
    });
  }

  /* docs -> pages, laid out off screen at full size */
  // Four answer options on one line when they fit, else two per line, else one per line: measured on the
  // page itself (fonts, formulas and pictures drawn), so the guess made at build time (c4/c2/c1) is corrected.
  function fitOptions(root) {
    var lists = Array.prototype.slice.call(root.querySelectorAll('.tq-opts')).filter(function (list) { return list.children.length === 4; });
    var items = lists.map(function (list) {
      var kids = Array.prototype.slice.call(list.children);
      kids.forEach(function (k) { k.style.width = 'max-content'; k.style.maxWidth = 'none'; });
      return kids;
    });
    var sizes = lists.map(function (list, i) {
      return {
        room: list.clientWidth, gap: parseFloat(getComputedStyle(list).columnGap) || 0,
        widest: Math.max.apply(null, items[i].map(function (k) { return k.getBoundingClientRect().width; }))
      };
    });
    lists.forEach(function (list, i) {
      items[i].forEach(function (k) { k.style.width = ''; k.style.maxWidth = ''; });
      var x = sizes[i], cols = x.widest <= (x.room - 3 * x.gap) / 4 ? 4 : x.widest <= (x.room - x.gap) / 2 ? 2 : 1;
      list.classList.remove('c1', 'c2', 'c4');
      list.classList.add('c' + cols);
    });
  }

  /* Pictures. The PDF is a picture of each page (html2canvas), and html2canvas can only copy a picture its server lets
     other sites read (CORS). Questions taken from Word keep their figures on tai-lieu.lemonmath.com (R2, no CORS), so
     those figures came out as blank boxes in the PDF while the screen showed them (09/12/2026, ảnh chủ dự án gửi).
     Now every picture from another site is fetched through the site's API (/v1/worksheet-image, as the Question bank
     sheets do) and shown from a local blob: copy, and every picture must be fully loaded before a page is laid out,
     drawn, printed or put into Word. A picture that still fails after two tries pauses PDF, Word and printing and is
     marked on the page with its question named, instead of a file with a hole in it. */
  var copies = {};                       // address -> Promise of a blob: address, for the life of the page
  function apiBase() { var m = d.querySelector('meta[name="lm-api"]'); return m && m.content ? m.content.replace(/\/+$/, '') : ''; }
  function fetchPicture(src, tries) {
    return fetch(src, { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error('picture ' + r.status);
      return r.blob();
    }).then(function (b) {
      if (!b.size || !/^image\//.test(b.type || 'image/')) throw new Error('not a picture');
      return b;
    }).catch(function (e) {
      if (tries > 1) return wait(700).then(function () { return fetchPicture(src, tries - 1); });
      throw e;
    });
  }
  function localCopy(address) {
    if (!copies[address]) {
      var u = new URL(address, location.href), src = u.href, api = apiBase();
      if (u.hostname === 'tai-lieu.lemonmath.com' && api) src = api + '/v1/worksheet-image?path=' + encodeURIComponent(u.pathname);
      copies[address] = fetchPicture(src, 2).then(function (b) { return URL.createObjectURL(b); });
      copies[address].catch(function () { delete copies[address]; });   // asked again on "Try again"
    }
    return copies[address];
  }
  function decoded(image) {
    var ok = function () { return image.complete && image.naturalWidth > 0; };
    if (ok()) return Promise.resolve(true);
    var p = image.decode ? image.decode() : new Promise(function (res, rej) { image.onload = res; image.onerror = rej; });
    return p.then(ok, function () { return wait(30).then(ok); });
  }
  // resolves with the pictures that could not be loaded
  function loadPictures(images) {
    return Promise.all(images.map(function (image) {
      image.loading = 'eager';
      var raw = image.getAttribute('data-lp-src') || image.getAttribute('src') || '';
      if (!raw || /^(data|blob):/.test(raw)) return decoded(image).then(function (ok) { return ok ? null : image; });
      var u;
      try { u = new URL(raw, location.href); } catch (e) { return image; }
      var foreign = /^https?:$/.test(u.protocol) && u.origin !== location.origin;
      var ready = foreign ? localCopy(u.href).then(function (blob) {
        image.setAttribute('data-lp-src', u.href);
        image.removeAttribute('srcset');
        image.src = blob;
        return decoded(image);
      }) : decoded(image).then(function (ok) {
        if (ok) return true;
        image.src = u.href;                                   // one more try for a picture of this site
        return decoded(image);
      });
      return ready.then(function (ok) { return ok ? null : image; }, function () { return image; });
    })).then(function (failed) { return failed.filter(Boolean); });
  }
  // "câu 6 (phần I)": the question a picture belongs to, for the message (read before the blocks go onto pages)
  function questionOf(image, stage) {
    var block = image;
    while (block.parentElement && block.parentElement !== stage) block = block.parentElement;
    var m = /(?:Câu|Question)\s*(\d+)/i.exec((block.querySelector('.tq-stem b') || block).textContent);
    if (!m) return '';
    var part = '';
    for (var p = block.previousElementSibling; p && !part; p = p.previousElementSibling) {
      if (!p.matches('.tq-part, [data-kwn], .lm-doc-part, h3')) continue;
      var r = /(?:PHẦN|PART)\s+([IVX]+)/i.exec(p.textContent);
      part = r ? r[1] : ' ';
    }
    return T.question + ' ' + m[1] + (part.trim() ? ' (' + (vi ? 'phần ' : 'part ') + part + ')' : '');
  }
  function markMissing(image) {
    image.classList.add('lp-miss');
    image.alt = T.missingImg;
    image.title = T.missingImg;
  }

  function layout(docs, settings, options) {
    var language = options.language || d.documentElement.lang;
    var kind = options.kind || 'test';
    var host = el('div', 'lp-host'); host.setAttribute('aria-hidden', 'true'); d.body.appendChild(host);
    var documentTools = window.lmDocument;
    var info = (options.teacher ? settings.teacherFooter : true) && documentTools.footerInfo({ credit: options.credit, url: options.url, language: language, teacher: options.teacher });
    var col = newPage(host, kind), stage = col.firstChild;
    col.style.height = 'auto'; stage.style.height = 'auto';             // a staging column as wide as a page: draw the maths, load the fonts
    var nodes = docs.map(function (doc) {
      var blocks = doc.blocks.map(toNode);
      var first = blocks[0];
      var title = first.querySelector('h2');
      var subtitle = first.querySelector('p:not(.tq-fields)');
      if (!doc.key && title) {
        if (doc.code) first.setAttribute('data-exam-code', doc.code);
        // the page-count line names the same kind of document as the file name (25/12/2026): both come from options.title
        window.lmDocument.applyHeader(first, settings, { language: language, kind: kind, title: title.textContent,
          subtitle: subtitle && subtitle.textContent, duration: doc.duration, authority: doc.authority || '',
          noun: window.lmDocument.documentNoun(options.title || title.textContent, kind) });
        title.hidden = true;
        if (subtitle) subtitle.hidden = true;
        first.classList.add('lm-doc-paper-head');
        if (kind === 'test') blocks.push(el('p', 'lm-doc-ending', language === 'vi' ? 'HẾT' : 'END'));
      } else window.lmDocument.applyHeader(first, settings, { answerKey: doc.key, language: language });
      stage.append.apply(stage, blocks);
      return blocks;
    });
    drawMath(stage);
    var images = Array.from(stage.querySelectorAll('img'));
    void stage.offsetHeight;
    var missing = [];
    return Promise.all([fontsReady(), loadPictures(images)]).then(function (res) {
      missing = res[1];
      var names = [];
      missing.forEach(function (image) {
        var q = questionOf(image, stage);
        if (q && names.indexOf(q) < 0) names.push(q);
        markMissing(image);
      });
      fitOptions(stage);
      fitWideMath(stage);
      var papers = nodes.map(function (blocks) {
        var groups = pageBlocks(blocks);
        return { groups: groups, sizes: measure(groups), starts: [0], pages: [] };
      });
      var probe = newPage(host, kind).firstChild, inside = getComputedStyle(probe);
      var room = probe.clientHeight - parseFloat(inside.paddingTop) - parseFloat(inside.paddingBottom);
      probe.parentNode.remove();
      col.remove();
      // fill the pages of a test from page k on
      var fill = function (paper, k) {
        paper.starts = paper.starts.slice(0, k).concat(breaks(paper.sizes, room, paper.starts[k]));
        paper.pages.splice(k).forEach(function (page) { page.remove(); });
        for (var i = k; i < paper.starts.length; i++) {
          var page = newPage(paper.box, kind);
          page.firstChild.append.apply(page.firstChild, [].concat.apply([], paper.groups.slice(paper.starts[i], paper.starts[i + 1])));
          paper.pages.push(page);
        }
      };
      papers.forEach(function (paper) { paper.box = el('div'); fill(paper, 0); host.appendChild(paper.box); });
      // look at the real pages: margins can make one a little taller than the sum, then its last group moves on
      for (var again = true; again;) {
        var full = papers.map(function (paper) {
          return paper.pages.findIndex(function (page, i) { return overHeight(page.firstChild) && (paper.starts[i + 1] || paper.groups.length) - paper.starts[i] > 1; });
        });
        again = false;
        papers.forEach(function (paper, i) {
          var k = full[i];
          if (k < 0) return;
          paper.starts = paper.starts.slice(0, k + 1).concat((paper.starts[k + 1] || paper.groups.length) - 1);
          fill(paper, k + 1);
          again = true;
        });
      }
      // a group that is too wide, or taller than a whole page, is drawn smaller (its page is filled again to find it)
      papers.forEach(function (paper) {
        var tight = paper.pages.map(function (page) { return overHeight(page.firstChild) || overWidth(page.firstChild); });
        tight.forEach(function (over, i) {
          if (!over) return;
          var body = paper.pages[i].firstChild;
          body.replaceChildren();
          paper.groups.slice(paper.starts[i], paper.starts[i + 1]).forEach(function (blocks) {
            body.append.apply(body, blocks);
            if (!overHeight(body) && !overWidth(body)) return;
            var group = el('div', 'lp-fit');
            body.appendChild(group);
            group.append.apply(group, blocks);
            fitGroup(group, body);
          });
        });
      });
      var all = [];
      papers.forEach(function (paper, di) {
        window.lmDocument.pageCount(nodes[di][0], paper.pages.length, language);
        paper.pages.forEach(function (p, i) { all.push({ p: p, key: !!docs[di].key, code: docs[di].code, i: i, n: paper.pages.length }); });
      });
      var assets = all.map(function (x) {
        if (x.key) x.p.setAttribute('data-key', '1');
        if (!info) return null;
        var footer = documentTools.footerElement(info, x.i + 1, x.n, x.code);
        x.p.lastChild.appendChild(footer.foot);
        return footer.ready;
      });
      return Promise.all(assets).then(function () {
        return { host: host, pages: all.map(function (x) { return x.p; }), sections: nodes.map(function (blocks, i) { return { blocks: blocks, key: docs[i].key }; }),
          missing: missing.length ? (names.length ? names.slice(0, 4).join(', ') + (names.length > 4 ? '…' : '') : missing.length + ' ' + T.question) : '' };
      });
    });
  }

  /* the PDF, made in the browser */
  function makePdf(pages, o, say) {
    return window.lmDocument.pdfLibraries().then(function (L) {
      var doc = new L.PDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
      doc.setProperties({ title: o.title || o.file });
      var host = el('div', 'lp-host lp-shot'); host.setAttribute('aria-hidden', 'true'); d.body.appendChild(host);
      var i = 0;
      var next = function () {
        if (i >= pages.length) return null;
        say(T.making(i + 1, pages.length));
        var pg = pages[i].cloneNode(true); pg.style.transform = 'none';
        host.textContent = ''; host.appendChild(pg);
        var pictures = Array.from(pg.querySelectorAll('img'));
        return Promise.all(pictures.map(decoded)).then(function (loaded) {
          if (loaded.indexOf(false) >= 0) throw new Error('A picture of page ' + (i + 1) + ' is not loaded');
          return L.shot(pg, {
            scale: SCALE, backgroundColor: '#ffffff', logging: false, useCORS: true, windowWidth: 1280, windowHeight: 1800, scrollX: 0, scrollY: 0,
            ignoreElements: function (element) { return element.parentElement === d.body && element !== host; },
            onclone: function (cd) { var h = cd.querySelector('.lp-shot'); if (h) { h.style.left = '0px'; h.style.top = '0px'; } }
          });
        }).then(function (c) {
          if (i) doc.addPage('a4', 'portrait');
          doc.addImage(c.toDataURL('image/jpeg', JPEG), 'JPEG', 0, 0, 210, 297);
          var bounds = pg.getBoundingClientRect();
          pg.querySelectorAll('.lm-doc-footer a[href]').forEach(function (link) {
            var rect = link.getBoundingClientRect(), k = 210 / bounds.width;
            doc.link((rect.left - bounds.left) * k, (rect.top - bounds.top) * k, rect.width * k, rect.height * k, { url: link.href });
          });
          c.width = c.height = 0;                  // let go of the memory now (phones keep big canvases around)
          i++;
          return wait(0).then(next);
        });
      };
      return Promise.resolve().then(next).then(function () { host.remove(); doc.save(o.file + '.pdf'); }, function (e) { host.remove(); throw e; });
    });
  }

  /* printing prints the same pages, one sheet each */
  function printPages(pages, title) {
    if (d.documentElement.classList.contains('lp-printing')) return;
    var area = el('div'); area.id = 'lp-print-area';
    pages.forEach(function (p) { var c = p.cloneNode(true); c.style.transform = 'none'; area.appendChild(c); });
    window.lmDocument.removeSiteLinks(area);
    var st = el('style'); st.textContent = '@page { size: A4; margin: 0; }';
    var old = d.getElementById('lp-print-area'); if (old) old.remove();
    var previousTitle = d.title;
    d.title = title;
    d.head.appendChild(st); d.body.appendChild(area); d.documentElement.classList.add('lp-printing');
    var done = function () { d.title = previousTitle; d.documentElement.classList.remove('lp-printing'); area.remove(); st.remove(); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    // the copies' pictures (local blob: copies) must be drawn before the print dialog takes its snapshot
    Promise.all(Array.from(area.querySelectorAll('img')).map(function (image) { image.loading = 'eager'; return decoded(image); })).then(function () {
      setTimeout(function () { window.print(); setTimeout(function () { if (d.documentElement.classList.contains('lp-printing') && !window.matchMedia('print').matches) done(); }, 1500); }, 50);
    });
  }

  function make(o) {
    o = o || {};
    var documentTools = window.lmDocument;
    o.file = o.file || documentTools.fileName(o.title) || (vi ? 'Tài liệu' : 'Document');
    var docs = (o.docs || []).filter(function (x) { return x && x.blocks && x.blocks.length; });
    var split = docs.some(function (x) { return x.key; }) && docs.some(function (x) { return !x.key; });
    var btn = function (k, w, label, main) { return '<button type="button" class="btn' + (main ? '' : ' btn-outline') + '" data-lp="' + k + '" data-w="' + w + '" disabled>' + label + '</button>'; };
    var group = function (k) {
      var label = k === 'word' ? documentTools.text.word : T[k];
      return split ? '<span class="lp-grp" role="group" aria-label="' + esc(label) + '"><span class="lp-gl">' + label + '</span>' + btn(k, 'all', T.both, k === 'pdf') + btn(k, 'test', T.test) + btn(k, 'key', T.key) + '</span>' : btn(k, 'all', k === 'word' ? label : T.one(k), k === 'pdf');
    };
    var view = el('section', 'lp-view', '<div class="lp-bar">' + group('pdf') + group('word') + group('print') + '</div><p class="lp-info" aria-live="polite">' + T.laying + '</p><p class="lp-zoom" hidden>' + T.zoom + '</p><div class="lp-pages" role="region" aria-label="' + esc(T.pagesL) + '"></div>');
    var box = view.querySelector('.lp-pages'), info = view.querySelector('.lp-info'), zoom = view.querySelector('.lp-zoom');
    var pages = [], sections = [], pageW = 0, busy = false, updating = true, revision = 0, timer, missing = '';
    var buttons = Array.from(view.querySelectorAll('[data-lp]'));
    var syncButtons = function () { buttons.forEach(function (b) { b.disabled = busy || updating || !pages.length || !!missing; }); };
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
    function refresh(settings) {
      var request = ++revision;
      return layout(docs, settings, o).then(function (r) {
        if (request !== revision) { r.host.remove(); return pages; }
        pages = r.pages;
        sections = r.sections;
        missing = r.missing;
        box.replaceChildren();
        pages.forEach(function (p) { var s = el('div', 'lp-slot'); s.appendChild(p); box.appendChild(s); });
        r.host.remove();
        fit();
        updating = false;
        syncButtons();
        info.classList.toggle('lp-warn', !!missing);
        if (missing) {
          info.textContent = T.missing(missing) + ' ';
          var again = el('button', 'btn btn-outline lp-retry', T.retry);
          again.type = 'button';
          again.addEventListener('click', function () { again.disabled = true; queueRefresh(documentTools.settings()); });
          info.appendChild(again);
        } else if (!busy) say(summary());
        return pages;
      });
    }
    var queueRefresh = function (settings) {
      updating = true;
      revision++;
      syncButtons();
      clearTimeout(timer);
      timer = setTimeout(function () { refresh(settings); }, 160);
    };
    view.prepend(documentTools.editor(queueRefresh));
    // a test a teacher makes may leave out the Lemonmath footer (o.teacher); every other document keeps it
    if (o.teacher) {
      view.querySelector('.lp-bar').append(documentTools.footerToggle(undefined, true));
      window.addEventListener('lm-document-footer-change', function updateFooter() {
        if (view.isConnected) queueRefresh(documentTools.settings());
        else window.removeEventListener('lm-document-footer-change', updateFooter);
      });
    }
    var ready = refresh(documentTools.settings()).then(function (result) {
      if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener('resize', fit);
      return result;
    });
    view.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-lp]') : null;
      if (!b || b.disabled || busy || !pages.length || missing) return;
      var which = b.getAttribute('data-w'), testOnly = which === 'test', keyOnly = which === 'key';
      // "Chỉ đáp án": the answer pages alone, as their own file (23/12/2026, chủ dự án: "Xuất file đáp án")
      var keep = function (isKey) { return testOnly ? !isKey : keyOnly ? isKey : true; };
      var list = pages.filter(function (p) { return keep(p.hasAttribute('data-key')); });
      var action = b.getAttribute('data-lp');
      if (action === 'print') { printPages(list, o.title || o.file); return; }
      busy = true; syncButtons();
      var f = { file: documentTools.fileName(o.file, split && testOnly ? (vi ? 'Chỉ đề' : 'Test only') : split && keyOnly ? (vi ? 'Đáp án' : 'Answers') : ''), title: o.title };
      if (vi && !testOnly && !keyOnly && list.some(p => p.hasAttribute('data-key')) &&
          list.some(p => !p.hasAttribute('data-key')) && !/\+ đáp án$/i.test(f.file)) f.file += ' + đáp án';
      var pending;
      if (action === 'word') {
        say(documentTools.text.wordBusy);
        var content = sections.filter(function (section) { return keep(!!section.key); }).map(function (section) { return section.blocks; });
        pending = documentTools.downloadWord(content, f.file, { language: o.language, exam: (o.kind || 'test') === 'test', credit: o.credit, url: o.url, teacher: o.teacher });
      } else pending = makePdf(list, f, say);
      pending.then(function () { say(action === 'pdf' ? T.done : summary()); setTimeout(function () { if (!busy && !updating) say(summary()); }, 6000); }, function (error) {
        console.error(error);
        say(action === 'word' ? documentTools.text.wordError : T.fail);
      }).finally(function () { busy = false; syncButtons(); });
    });
    return { el: view, ready: ready };
  }
  // a file name from a title, with its accents (25/12/2026, chủ dự án: tên file có dấu, đồng bộ với tên tài liệu):
  // "Kiểm tra ngày 1/12" -> "Kiểm tra ngày 1-12"; the parts after it are joined with " - " ("Kiểm tra ngày 1-12 - AB12CD")
  function slug() {
    return window.lmDocument.fileName.apply(null, arguments);
  }
  window.lmPaper = { make: make, slug: slug };
})();
