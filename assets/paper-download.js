/* "Tải đề về máy" at the end of each online practice paper (Thư viện → đề luyện, 18/12/2026, chủ dự án:
 * "Tạo ra các bộ đề thi đăng web và đính chân trang kêu gọi tải về").
 * The footer block (#tai-de, drawn by onlineWorksheetPage in tools/build.js) has one button. Pressing it loads
 * assets/paper.js and lays the paper out on A4 pages, built from the questions and solutions already on the page:
 * the test first, then the answers and worked solutions on pages of their own ("key" doc). The bar above the pages
 * downloads it as PDF (test and answers, or test only) or Word; every page carries the Lemonmath footer with a QR code
 * that leads back to this page. Nothing is sent anywhere: the files are made in the browser.
 */
(function () {
  'use strict';
  var d = document, box = d.getElementById('tai-de');
  if (!box) return;
  var vi = d.documentElement.lang === 'vi';
  var source = d.currentScript && d.currentScript.src;
  var T = vi ? {
    q: 'Câu', code: 'Mã đề', name: 'Họ, tên thí sinh', number: 'Số báo danh', minutes: function (m) { return m + ' phút'; },
    from: 'Nguồn', key: 'Đáp án và lời giải', answer: 'Đáp án', blank: 'Đáp số', tl: 'Bài làm',
    pupil: 'Họ và tên', form: 'Lớp', keyHead: 'ĐÁP ÁN VÀ LỜI GIẢI', scale: 'Thang điểm', end: 'HẾT',
    markHead: 'ĐÁP ÁN – THANG ĐIỂM', cols: ['Câu', 'Ý', 'Đáp án', 'Điểm'], pts: 'điểm', dec: ',',
    loading: 'Đang chuẩn bị bản tải về…', fail: 'Chưa mở được bản tải về (có thể do mất mạng). Bạn thử lại sau ít phút nhé.'
  } : {
    q: 'Question', code: 'Test code', name: 'Candidate name', number: 'Candidate number', minutes: function (m) { return m + ' minutes'; },
    from: 'Source', key: 'Answers and solutions', answer: 'Answer', blank: 'Answer', tl: 'Working',
    pupil: 'Name', form: 'Class', keyHead: 'ANSWERS AND SOLUTIONS', scale: 'Marks', end: 'END',
    markHead: 'ANSWER KEY AND MARK SCHEME', cols: ['Question', 'Part', 'Answer', 'Marks'], pts: 'points', dec: '.',
    loading: 'Getting the download ready…', fail: 'The download could not be prepared (perhaps you are offline). Please try again in a moment.'
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load(name) {
    return new Promise(function (resolve, reject) {
      var s = d.createElement('script');
      s.src = new URL(name, source || location.href).href;
      s.onload = resolve;
      s.onerror = function () { s.remove(); reject(new Error('Could not load ' + name)); };
      d.head.appendChild(s);
    });
  }
  // a copy of part of the page, with its formulas back as <span class="tex"> (paper.js draws them for the A4 pages)
  function copy(node) {
    var c = node.cloneNode(true);
    Array.prototype.slice.call(c.querySelectorAll('.katex-display, .katex')).forEach(function (k) {
      if (!k.isConnected && !c.contains(k)) return;
      if (k.matches('.katex') && k.parentElement && k.parentElement.closest('.katex-display')) return;
      var note = k.querySelector('annotation[encoding="application/x-tex"]');
      if (!note) return;
      var s = d.createElement('span');
      s.className = 'tex';
      if (k.matches('.katex-display')) s.setAttribute('data-d', '');
      s.textContent = note.textContent;
      k.replaceWith(s);
    });
    Array.prototype.slice.call(c.querySelectorAll('.lm-m')).forEach(function (m) {
      var s = d.createElement('span');
      s.className = 'tex';
      if (m.classList.contains('lm-d')) s.setAttribute('data-d', '');
      s.textContent = m.textContent;
      m.replaceWith(s);
    });
    Array.prototype.slice.call(c.querySelectorAll('img')).forEach(function (img) {
      img.loading = 'eager';
      img.removeAttribute('decoding');
      img.src = img.src;              // absolute address, whatever page the copy lands in
    });
    Array.prototype.slice.call(c.querySelectorAll('[id]')).forEach(function (n) { n.removeAttribute('id'); });
    return c;
  }
  // a short answer written as paragraphs ("4500", "a) x = −7; b) x = 2.") goes on the same line as "Câu 1. Đáp án:",
  // to save room on the answer pages (23/12/2026, chủ dự án: "ưu tiên đáp án ở cùng dòng để tiết kiệm số trang").
  // Paragraphs are joined with "; " unless one already ends in punctuation. A picture, a table, a list or a displayed
  // formula keeps the answer on lines of its own.
  function inlineAnswer(nodes) {
    var ps = nodes.filter(function (x) { return x.nodeType === 1; });
    if (!ps.length || ps.some(function (x) { return !x.matches('p') || x.querySelector('img, table, ol, ul, figure, div, [data-d], .katex-display'); })) return nodes;
    var html = '';
    nodes.forEach(function (x) {
      var part = x.nodeType === 1 ? x.innerHTML.trim() : esc(x.textContent.trim());
      if (!part) return;
      if (html) html += /[.;:,!?]$/.test(html.replace(/<[^>]*>/g, '').trim()) ? ' ' : '; ';
      html += part;
    });
    var span = d.createElement('span');
    span.innerHTML = html;
    return [span];
  }
  function inner(nodes) { return nodes.map(function (n) { return n.outerHTML || esc(n.textContent); }).join(''); }
  function kids(node, skip) {
    return Array.prototype.slice.call(node.childNodes).filter(function (n) {
      return (n.nodeType === 1 && !n.matches(skip)) || (n.nodeType === 3 && n.textContent.trim());
    });
  }

  /* Answer key as a mark scheme table, in the form of the Hà Nội 2026 grade 10 entrance key (24/12/2026, chủ dự án:
   * "Đáp án hãy trình bày theo hình thức, dàn trang đúng form đáp án, thang điểm chấm thi vào 10 năm 2026 của sở Hà Nội"):
   * columns Câu · Ý · Đáp án · Điểm, one step a line, solid rules between questions, dashed between parts.
   * Used when the page asks for it (data-key-table: Lemonmath papers of written questions only). The solution must
   * mark each part: it starts with "1)", "a)", "1) a)" and ends with "(0,5 điểm)". The part's marks are shared out in
   * quarters over its lines, the later lines first. Anything that does not add up keeps the ordinary key. */
  var PTS_END = /\(\s*([\d.,]+)\s*(?:điểm|points?)\s*\)\s*$/i, PTS_START = /^\(\s*([\d.,]+)\s*(?:điểm|points?)\s*\)/i;
  function plain(node) {
    var c = node.cloneNode(true);
    Array.prototype.slice.call(c.querySelectorAll('.katex-mathml, annotation, script')).forEach(function (n) { n.remove(); });
    Array.prototype.slice.call(c.querySelectorAll('.tex')).forEach(function (n) { n.textContent = n.textContent.replace(/\{,\}/g, ','); });
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  function num(t) { return parseFloat(String(t).replace(',', '.')); }
  // cuts an element back to its last "(" written as text (a formula's own brackets do not count); true if one was found
  function cutBack(el) {
    for (var i = el.childNodes.length - 1; i >= 0; i--) {
      var n = el.childNodes[i];
      if (n.nodeType === 3) {
        var at = n.textContent.lastIndexOf('(');
        if (at >= 0) { n.textContent = n.textContent.slice(0, at).replace(/\s+$/, ''); return true; }
      } else if (n.nodeType === 1 && !n.matches('.tex, .katex, .katex-display') && cutBack(n)) {
        if (!plain(n)) n.remove();
        return true;
      }
      n.remove();
    }
    return false;
  }
  function takePoints(el) {
    var m = PTS_END.exec(plain(el));
    if (!m) return '';
    var trial = el.cloneNode(true);
    cutBack(trial);
    // only the "(0,5 điểm)" itself may go: the text left must be the text before it
    var before = plain(el).slice(0, plain(el).length - m[0].length).trim();
    if (plain(trial) !== before) return '';
    while (el.firstChild) el.removeChild(el.firstChild);
    while (trial.firstChild) el.appendChild(trial.firstChild);
    return m[1];
  }
  function takeLabel(el, state) {
    var first = el.firstChild, number = '', letter = '';
    if (first && first.nodeType === 1 && first.matches('strong, b') && /^\d\)$/.test(first.textContent.trim())) {
      number = first.textContent.trim().charAt(0);
      first.remove();
    }
    var t = el.firstChild;
    if (t && t.nodeType === 3) {
      var m = /^\s*([a-d])\)\s*/.exec(t.textContent);
      if (m) { letter = m[1]; t.textContent = t.textContent.slice(m[0].length); } else if (number) t.textContent = t.textContent.replace(/^\s+/, '');
    }
    if (number) state.number = number;
    if (!number && !letter) return null;
    return letter ? (state.number || '') + letter : number;
  }
  function parts(nodes) {
    var out = [], cur = null, state = {};
    nodes.forEach(function (n) {
      var el = n.nodeType === 1 ? n : d.createElement('p');
      if (n.nodeType !== 1) el.textContent = n.textContent;
      var label = el.matches('p, div') ? takeLabel(el, state) : null;
      if (label != null || !cur || cur.pts) { cur = { label: label || '', steps: [], pts: '' }; out.push(cur); }
      var pts = takePoints(el);
      if (plain(el) || el.querySelector('img, svg, table')) cur.steps.push(el.outerHTML);
      if (pts) cur.pts = pts;
    });
    return out.every(function (p) { return p.pts && p.steps.length; }) && out.length ? out : null;
  }
  function share(units, lines) {             // quarters of a mark over the lines of one part
    var got = [];
    for (var i = 0; i < lines; i++) got.push(0);
    if (units >= lines) {
      for (i = 0; i < lines; i++) got[i] = Math.floor(units / lines);
      for (i = 0; i < units % lines; i++) got[lines - 1 - i]++;
    } else for (i = 0; i < units; i++) got[Math.round(lines * (i + 1) / units) - 1]++;
    return got;
  }
  // marks written the way the language writes decimals, whole marks with one decimal as in exam keys: 0,25; 0,5; 1,0
  function mark(v) { var t = String(+v.toFixed(2)); return (t.indexOf('.') < 0 ? t + '.0' : t).replace('.', T.dec); }
  var COLS = '<colgroup><col class="kt-c1"><col class="kt-c2"><col class="kt-c3"><col class="kt-c4"></colgroup>';
  function markTable(questions) {
    var blocks = ['<table class="lm-key-table kt-head" data-kwn>' + COLS + '<tr>' + T.cols.map(function (c) { return '<td><b>' + c + '</b></td>'; }).join('') + '</tr></table>'];
    questions.forEach(function (q, qi) {
      q.parts.forEach(function (p, pi) {
        var got = share(Math.round(num(p.pts) * 4), p.steps.length), last = pi === q.parts.length - 1;
        var rows = p.steps.map(function (step, i) {
          var lead = i ? '' : '<td rowspan="' + p.steps.length + '" class="kt-q">' + (pi ? '' : '<b>' + T.q + ' ' + (qi + 1) + '</b>' +
            (q.total ? '<br><i>(' + mark(num(q.total)) + ' ' + T.pts + ')</i>' : '')) + '</td><td rowspan="' + p.steps.length + '" class="kt-y">' + esc(p.label) + '</td>';
          return '<tr>' + lead + '<td class="kt-a">' + step + '</td><td class="kt-p">' + (got[i] ? '<i>' + mark(got[i] / 4) + '</i>' : '') + '</td></tr>';
        }).join('');
        blocks.push('<table class="lm-key-table ' + (last ? 'kt-endq' : 'kt-endy') + '">' + COLS + rows + '</table>');
      });
    });
    return blocks;
  }

  function docs() {
    var sheet = d.querySelector('.online-worksheet');
    var title = box.getAttribute('data-title') || d.title;
    var minutes = box.getAttribute('data-minutes'), credit = d.body.getAttribute('data-doc-credit') || '';
    var sub = credit ? T.from + ': ' + credit : '';   // the time goes in the paper's own heading (duration)
    // a Lemonmath review paper (data-heading): a plain heading without an <h2>, so paper.js adds no exam-board table
    var heading = box.getAttribute('data-heading'), scale = box.getAttribute('data-scale');
    // a paper with an exam heading of its own (data-exam: the papers of schoolPapers in tools/build.js, 28/12/2026): the
    // authority and the page count on the left, the paper, subject, grade and time on the right, candidate name and number,
    // and the test code in a box, as on the paper the school or the Sở hands out
    var exam = box.getAttribute('data-exam'), code = box.getAttribute('data-code') || '';
    var test = exam ? ['<header class="tq-head"><h2>' + esc(exam) + '</h2>' + (box.getAttribute('data-sub') ? '<p>' + esc(box.getAttribute('data-sub')) + '</p>' : '') +
      '<p class="tq-fields"><span>' + T.name + ': <i></i></span><span>' + T.number + ': <i></i></span>' +
      (code ? '<b class="tq-code">' + T.code + ' ' + esc(code) + '</b>' : '') + '</p></header>']
      : heading ? ['<header class="tq-head lm-practice-head"><p class="lm-ph-name">' + esc(heading) + '</p><p>' + esc(box.getAttribute('data-sub') || '') + '</p>' +
      '<p class="tq-fields"><span>' + T.pupil + ': <i></i></span><span>' + T.form + ': <i class="s"></i></span></p></header>']
      : ['<header class="tq-head"><h2>' + esc(title) + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') +
      '<p class="tq-fields"><span>' + T.name + ': <i></i></span><span>' + T.number + ': <i></i></span></p></header>'];
    var key = heading ? ['<header class="tq-head lm-practice-head"><p class="lm-ph-name">' + T.keyHead + '</p><p>' + esc(heading) + '</p>' +
      '<p>' + esc(box.getAttribute('data-sub') || '') + '</p>' + (scale ? '<p class="lm-ph-scale">' + T.scale + ': ' + esc(scale) + '</p>' : '') + '</header>']
      : ['<header class="tq-head"><h2>' + T.key + '</h2><p>' + esc(title) + '</p></header>'];
    var solutions = d.getElementById('loi-giai');
    var tableKey = heading && box.hasAttribute('data-key-table'), totals = [], marked = [];
    Array.prototype.slice.call(sheet.querySelectorAll('.library-paper-part')).forEach(function (part) {
      var n = 0, m = 0;   // numbered within each part, as on the page and in the THPT papers (Phần II: Câu 1–4)
      var isKey = solutions && (solutions.compareDocumentPosition(part) & Node.DOCUMENT_POSITION_FOLLOWING);
      var head = part.querySelector('.lm-doc-part');
      var list = isKey ? key : test;
      if (head) {
        var h = copy(head);
        if (isKey) { list.push('<p class="tq-kt" data-kwn><b>' + esc(h.firstChild ? h.firstChild.textContent : h.textContent) + '</b></p>'); }
        else list.push(h.outerHTML);
      }
      Array.prototype.slice.call(part.querySelectorAll('section')).forEach(function (sec) {
        var s = copy(sec), type = sec.getAttribute('data-question-type');
        if (isKey) {
          m++;
          var answer = s.querySelector(':scope > div');
          var a = answer ? kids(answer, 'strong') : [];
          if (answer) answer.remove();
          var label = s.querySelector('h4'); if (label) label.remove();
          var shownM = sec.getAttribute('data-label') || m;
          if (tableKey) {
            var found = parts(kids(s.cloneNode(true), 'script'));
            var sum = found && found.reduce(function (t, p) { return t + num(p.pts); }, 0);
            var total = totals[marked.length];
            marked.push(found && (!total || Math.abs(sum - num(total)) < 1e-6) ? { parts: found, total: total } : null);
          }
          a = inlineAnswer(a);
          var blocky = a.some(function (x) { return x.nodeType === 1 && x.matches('p, div, ol, ul, table, figure'); });
          key.push('<div class="tq-q lp-dl-key"><div class="tq-stem"><b>' + T.q + ' ' + shownM + '.</b> <b>' + T.answer + ':</b>' +
            (blocky ? '</div><div class="tq-ka-b">' + inner(a) + '</div>' : ' <span class="tq-ka">' + inner(a) + '</span></div>') +
            inner(kids(s, 'script, .no-print')) + '</div>');
          return;
        }
        n++;
        if (tableKey) { var tp = PTS_START.exec(plain(s.querySelector('h4') ? (function () { var c = s.cloneNode(true); c.querySelector('h4').remove(); return c; })() : s)); totals.push(tp ? tp[1] : ''); }
        var options = s.querySelector('ol');
        var stem = kids(s, 'h4, ol, .no-print');
        var body = '<div class="tq-stem"><b>' + T.q + ' ' + (sec.getAttribute('data-label') || n) + '.</b> ' + inner(stem) + '</div>';
        var items = options ? Array.prototype.slice.call(options.children) : [];
        if (type === 'mc' && items.length) {
          body += '<div class="tq-opts c' + (items.length === 4 ? 4 : 1) + '">' + items.map(function (li, i) {
            return '<span><b>' + 'ABCDEFGH'[i] + '.</b> ' + li.innerHTML + '</span>';
          }).join('') + '</div>';
        } else if (items.length) {
          body += '<div class="tq-statements">' + items.map(function (li, i) { return '<div><b>' + 'abcdefgh'[i] + ')</b> ' + li.innerHTML + '</div>'; }).join('') + '</div>';
        } else if (type === 'sa') body += '<p class="tq-ans">' + T.blank + ': <i></i></p>';
        test.push('<div class="tq-q' + (type === 'tl' ? ' tq-tlq' : '') + '">' + body + '</div>');
      });
    });
    if (heading) test.push('<p class="lm-doc-ending">' + T.end + '</p>');
    if (tableKey && marked.length && marked.length === totals.length && marked.every(Boolean)) {
      key = ['<header class="tq-head lm-practice-head"><p class="lm-ph-name">' + T.markHead + '</p><p>' + esc(heading) + '</p>' +
        '<p>' + esc(box.getAttribute('data-sub') || '') + '</p></header>'].concat(markTable(marked), ['<p class="lm-doc-ending">' + T.end + '</p>']);
    }
    return [{ blocks: test, duration: minutes ? T.minutes(minutes) : '', authority: exam ? box.getAttribute('data-authority') || '' : '', code: exam ? code : '' },
      { blocks: key, key: true, label: T.key }];
  }

  var button = box.querySelector('[data-paper-open]'), out = box.querySelector('.paper-dl-out'), note = box.querySelector('.paper-dl-note');
  // a page whose #tai-de only links to prepared Word and PDF files (tools/hki-downloads.js) has no button: the links work as plain links
  if (!button) return;
  var opened = false;
  // the "Tải đề về máy" link above the questions opens the pages straight away (28/12/2026)
  Array.prototype.slice.call(d.querySelectorAll('a[href="#tai-de"]')).forEach(function (link) {
    link.addEventListener('click', function (e) { e.preventDefault(); button.click(); });
  });
  button.addEventListener('click', function () {
    if (opened) { out.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    button.disabled = true;
    note.hidden = false;
    note.textContent = T.loading;
    var ready = window.lmPaper ? Promise.resolve() : load('paper.js');
    ready.then(function () {
      if (!window.lmPaper || !window.lmDocument) throw new Error('paper.js or document-settings.js missing');
      var title = box.getAttribute('data-title') || d.title;
      var paper = window.lmPaper.make({
        docs: docs(), title: title, language: vi ? 'vi' : 'en', kind: 'test',
        // the file is named after the paper itself, with its accents and no site name (25/12/2026)
        file: window.lmPaper.slug(title) || (vi ? 'Đề luyện' : 'Practice paper'),
        credit: d.body.getAttribute('data-doc-credit') || ''
      });
      out.hidden = false;
      out.appendChild(paper.el);
      opened = true;
      note.hidden = true;
      button.disabled = false;
      out.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }).catch(function (e) {
      console.error(e);
      note.textContent = T.fail;
      button.disabled = false;
    });
  });
})();
