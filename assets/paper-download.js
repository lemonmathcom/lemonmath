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
    q: 'Câu', name: 'Họ, tên thí sinh', number: 'Số báo danh', minutes: function (m) { return m + ' phút'; },
    from: 'Nguồn', key: 'Đáp án và lời giải', answer: 'Đáp án', blank: 'Đáp số', tl: 'Bài làm',
    pupil: 'Họ và tên', form: 'Lớp', keyHead: 'ĐÁP ÁN VÀ LỜI GIẢI', scale: 'Thang điểm', end: 'HẾT',
    loading: 'Đang chuẩn bị bản tải về…', fail: 'Chưa mở được bản tải về (có thể do mất mạng). Bạn thử lại sau ít phút nhé.'
  } : {
    q: 'Question', name: 'Candidate name', number: 'Candidate number', minutes: function (m) { return m + ' minutes'; },
    from: 'Source', key: 'Answers and solutions', answer: 'Answer', blank: 'Answer', tl: 'Working',
    pupil: 'Name', form: 'Class', keyHead: 'ANSWERS AND SOLUTIONS', scale: 'Marks', end: 'END',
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

  function docs() {
    var sheet = d.querySelector('.online-worksheet');
    var title = box.getAttribute('data-title') || d.title;
    var minutes = box.getAttribute('data-minutes'), credit = d.body.getAttribute('data-doc-credit') || '';
    var sub = credit ? T.from + ': ' + credit : '';   // the time goes in the paper's own heading (duration)
    // a Lemonmath review paper (data-heading): a plain heading without an <h2>, so paper.js adds no exam-board table
    var heading = box.getAttribute('data-heading'), scale = box.getAttribute('data-scale');
    var test = heading ? ['<header class="tq-head lm-practice-head"><p class="lm-ph-name">' + esc(heading) + '</p><p>' + esc(box.getAttribute('data-sub') || '') + '</p>' +
      '<p class="tq-fields"><span>' + T.pupil + ': <i></i></span><span>' + T.form + ': <i class="s"></i></span></p></header>']
      : ['<header class="tq-head"><h2>' + esc(title) + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') +
      '<p class="tq-fields"><span>' + T.name + ': <i></i></span><span>' + T.number + ': <i></i></span></p></header>'];
    var key = heading ? ['<header class="tq-head lm-practice-head"><p class="lm-ph-name">' + T.keyHead + '</p><p>' + esc(heading) + '</p>' +
      '<p>' + esc(box.getAttribute('data-sub') || '') + '</p>' + (scale ? '<p class="lm-ph-scale">' + T.scale + ': ' + esc(scale) + '</p>' : '') + '</header>']
      : ['<header class="tq-head"><h2>' + T.key + '</h2><p>' + esc(title) + '</p></header>'];
    var solutions = d.getElementById('loi-giai');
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
          a = inlineAnswer(a);
          var blocky = a.some(function (x) { return x.nodeType === 1 && x.matches('p, div, ol, ul, table, figure'); });
          key.push('<div class="tq-q lp-dl-key"><div class="tq-stem"><b>' + T.q + ' ' + m + '.</b> <b>' + T.answer + ':</b>' +
            (blocky ? '</div><div class="tq-ka-b">' + inner(a) + '</div>' : ' <span class="tq-ka">' + inner(a) + '</span></div>') +
            inner(kids(s, 'script')) + '</div>');
          return;
        }
        n++;
        var options = s.querySelector('ol');
        var stem = kids(s, 'h4, ol');
        var body = '<div class="tq-stem"><b>' + T.q + ' ' + n + '.</b> ' + inner(stem) + '</div>';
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
    return [{ blocks: test, duration: minutes ? T.minutes(minutes) : '' }, { blocks: key, key: true, label: T.key }];
  }

  var button = box.querySelector('[data-paper-open]'), out = box.querySelector('.paper-dl-out'), note = box.querySelector('.paper-dl-note');
  var opened = false;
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
        file: 'lemonmath-' + (box.getAttribute('data-file') || window.lmPaper.slug(title) || (vi ? 'de-luyen' : 'practice-paper')),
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
