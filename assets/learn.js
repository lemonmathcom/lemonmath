/*
 * Learning helpers on lesson pages (Đợt 2, 16/12/2026). Everything works without it: the lesson is plain HTML.
 *   G4  a long lesson in three parts (Học, Ví dụ, Luyện tập) with a progress bar that stays at the top; examples 4 and 5
 *       folded for those who want to read more; "Tự làm trước" on each example hides its solution.
 *   G10 the bar is also the lesson's table of contents on a phone, and "Tập trung" hides the menus and the footer.
 *   N1  primary lessons (article.lesson-young) show one idea per screen, with Tiếp / Quay lại.
 *   T9  grades 1–3: 🔊 "Nghe đọc" reads a question aloud with the browser's own voice (nothing is sent anywhere).
 *   T12 "Sổ tay A-ha": at the end of a lesson the learner writes one line, kept on this device (lm-aha, per learner);
 *       the journey page (#aha-book) lists them.
 *   N4  the weekly puzzle page: last week's solution stays folded until its date (details.pz-sol[data-from]).
 */
(function () {
  'use strict';
  var d = document, w = window;
  var vi = (d.documentElement.lang || '').toLowerCase().indexOf('vi') === 0;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function get(k, def) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function day(t) { var x = t ? new Date(t) : new Date(); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function showDay(iso) {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!p) return iso || '';
    return vi ? +p[3] + '/' + +p[2] + '/' + p[1] : new Date(+p[1], +p[2] - 1, +p[3]).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  var T = vi ? {
    parts: ['Học', 'Ví dụ', 'Luyện tập'], partsLabel: 'Các phần của bài', toc: 'Mục lục', focus: '🎯 Tập trung', unfocus: '↩ Hiện menu',
    more: function (n) { return '➕ Xem thêm ' + n + ' ví dụ (cho em muốn đọc thêm)'; },
    tryFirst: '✋ Tự làm trước', showSol: '👀 Em làm xong rồi, xem lời giải', tryNote: 'Em thử tự làm ra giấy trước nhé. Làm xong, bấm nút bên dưới để so sánh.',
    listen: '🔊 Nghe đọc', stop: '⏹ Dừng đọc', listenScreen: '🔊 Nghe màn này',
    screen: function (i, n) { return 'Màn ' + i + '/' + n; }, prev: '← Quay lại', next: 'Tiếp →', all: 'Xem cả bài trên một trang', byScreen: 'Xem từng màn',
    ahaH: '💡 Sổ tay A-ha', ahaLead: 'Trước khi rời bài, em viết một dòng cho riêng mình. Dòng này chỉ lưu trên máy này.',
    ahaStart: 'Hôm nay mình đã hiểu vì sao…', ahaPh: 'Ví dụ: …vì sao 7 × 6 = 42: có 6 nhóm, mỗi nhóm 7.', ahaSave: 'Lưu vào sổ', ahaSaved: 'Đã lưu vào sổ tay của em.',
    ahaFail: 'Máy này chưa cho lưu. Em thử tắt chế độ ẩn danh nhé.', ahaOpen: 'Xem sổ tay', ahaEmpty: 'Em chưa viết dòng nào. Cuối mỗi bài học có một ô nhỏ để em ghi điều mình vừa hiểu.',
    ahaBookLead: 'Những điều em đã hiểu, viết bằng lời của em.', ahaDel: 'Xoá', ahaDelQ: 'Xoá dòng này khỏi sổ tay?',
    pzWait: function (x) { return '🔒 Lời giải sẽ mở vào ngày ' + x + '. Em cứ thử thêm vài cách, đúng hay sai đều đáng giá!'; }
  } : {
    parts: ['Learn', 'Examples', 'Practice'], partsLabel: 'Parts of this lesson', toc: 'Contents', focus: '🎯 Focus', unfocus: '↩ Show menus',
    more: function (n) { return '➕ Show ' + n + ' more examples (if you want to read more)'; },
    tryFirst: '✋ Try it first', showSol: '👀 Done, show the solution', tryNote: 'Have a go on paper first. When you are done, press the button below to compare.',
    listen: '🔊 Read aloud', stop: '⏹ Stop', listenScreen: '🔊 Read this screen',
    screen: function (i, n) { return 'Screen ' + i + ' of ' + n; }, prev: '← Back', next: 'Next →', all: 'See the whole lesson on one page', byScreen: 'One screen at a time',
    ahaH: '💡 A-ha notebook', ahaLead: 'Before you leave, write one line just for you. It stays on this device.',
    ahaStart: 'Today I understood why…', ahaPh: 'For example: …why 7 × 6 = 42: 6 groups of 7.', ahaSave: 'Save to my notebook', ahaSaved: 'Saved in your notebook.',
    ahaFail: 'This browser will not save it. Try leaving private mode.', ahaOpen: 'Open my notebook', ahaEmpty: 'Nothing here yet. At the end of every lesson there is a small box to write what you just understood.',
    ahaBookLead: 'Things you understood, in your own words.', ahaDel: 'Delete', ahaDelQ: 'Delete this line from your notebook?',
    pzWait: function (x) { return '🔒 The solution opens on ' + x + '. Keep trying a few more ways: right or wrong, every try counts!'; }
  };
  // The Vietnamese words above say "em" (grades 1–5). From grade 6 up, and on pages with no grade (journey, weekly puzzle),
  // Lemonmath says "bạn" (17/12/2026, UX2 BH4). Only the pronoun changes, never "xem", "kem"…
  var lessonEl = $('article.lesson[data-grade]'), gradeN = lessonEl ? +lessonEl.getAttribute('data-grade') : 0;
  if (vi && !(gradeN >= 1 && gradeN <= 5)) {
    var ban = function (s) { return String(s).replace(/(^|[\s(“"'])([Ee])m(?=$|[\s,.!?…:;)”"'])/g, function (m, pre, e) { return pre + (e === 'E' ? 'Bạn' : 'bạn'); }); };
    Object.keys(T).forEach(function (k) {
      var v = T[k];
      if (typeof v === 'string') T[k] = ban(v);
      else if (typeof v === 'function') T[k] = (function (f) { return function () { return ban(f.apply(null, arguments)); }; })(v);
    });
  }

  /* ---------- N4: weekly puzzle, the solution waits for its date ---------- */
  $$('details.pz-sol[data-from]').forEach(function (box) {
    var from = box.getAttribute('data-from');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || day() >= from) return;
    box.hidden = true;
    box.parentNode.insertBefore(el('p', 'pz-wait', T.pzWait(showDay(from))), box);
  });

  /* ---------- T12: the A-ha notebook on the journey page ---------- */
  var book = $('#aha-book');
  if (book) {
    var drawBook = function () {
      var list = get('lm-aha', []);
      if (!Array.isArray(list)) list = [];
      book.textContent = '';
      book.appendChild(el('h2', 'jr-h', T.ahaH));
      book.appendChild(el('p', 'aha-lead', list.length ? T.ahaBookLead : T.ahaEmpty));
      if (list.length) {
        var ul = el('ul', 'aha-list');
        list.forEach(function (x, i) {
          if (!x || !x.x) return;
          var li = el('li'), head = el('p', 'aha-src'), a = el('a', null, x.t || '');
          if (x.u && /^\//.test(x.u)) a.href = x.u;
          head.appendChild(a);
          head.appendChild(d.createTextNode(' · ' + showDay(day(x.at))));
          var del = el('button', 'aha-del', T.ahaDel);
          del.type = 'button';
          del.addEventListener('click', function () {
            if (!w.confirm(T.ahaDelQ)) return;
            var l = get('lm-aha', []); l.splice(i, 1); put('lm-aha', l); drawBook();
          });
          head.appendChild(d.createTextNode(' '));
          head.appendChild(del);
          li.appendChild(head);
          li.appendChild(el('blockquote', 'aha-q', x.x));
          ul.appendChild(li);
        });
        book.appendChild(ul);
      }
      book.hidden = false;
    };
    drawBook();
  }

  var art = $('article.lesson:not(.about)'), prose = art && $(':scope > .prose', art);
  if (!art || !prose) return;
  var young = art.classList.contains('lesson-young');
  var grade = +art.getAttribute('data-grade') || 0;
  var body = d.body;

  /* ---------- T12: the A-ha box at the end of the lesson ---------- */
  var actions = $('.lesson-actions', art), doneBtn = $('#done-btn'), h1 = $('h1', art);
  if (actions && doneBtn) {
    var lid = doneBtn.getAttribute('data-lesson'), jr = $('.jr-link', actions);
    var aha = el('section', 'aha');
    aha.setAttribute('aria-labelledby', 'aha-h');
    var h = el('h2', 'aha-h', T.ahaH); h.id = 'aha-h';
    var lab = el('label', 'aha-start', T.ahaStart); lab.htmlFor = 'aha-x';
    var ta = el('textarea'); ta.id = 'aha-x'; ta.rows = 2; ta.maxLength = 200; ta.placeholder = T.ahaPh;
    var row = el('p', 'aha-row'), save = el('button', 'btn btn-sm', T.ahaSave), msg = el('span', 'aha-msg');
    save.type = 'button'; msg.setAttribute('aria-live', 'polite');
    row.appendChild(save); row.appendChild(msg);
    if (jr) { var open = el('a', 'aha-open', T.ahaOpen); open.href = jr.getAttribute('href') + '#aha-book'; row.appendChild(open); }
    [h, el('p', 'aha-lead', T.ahaLead), lab, ta, row].forEach(function (x) { aha.appendChild(x); });
    var mine = (get('lm-aha', []) || []).filter(function (x) { return x && x.l === lid; })[0];
    if (mine) ta.value = mine.x;
    save.addEventListener('click', function () {
      var text = ta.value.replace(/\s+/g, ' ').trim().slice(0, 200), list = get('lm-aha', []);
      if (!Array.isArray(list)) list = [];
      list = list.filter(function (x) { return x && x.l !== lid; });
      if (text) list.unshift({ l: lid, t: (h1 ? h1.textContent : '').trim().slice(0, 120), u: location.pathname, x: text, at: Date.now() });
      msg.textContent = put('lm-aha', list.slice(0, 150)) ? (text ? T.ahaSaved : '') : T.ahaFail;
    });
    actions.parentNode.insertBefore(aha, actions);
  }

  /* ---------- G4: "Tự làm trước" hides an example's solution ---------- */
  var SOL = /^(Lời giải|Bài giải|Giải|Hiểu đề|Solution|Understand)\b/i;
  $$('.box-example', prose).forEach(function (box) {
    var bodyEl = $('.box-body', box), title = $('.box-title', box);
    if (!bodyEl || !title) return;
    var kids = Array.prototype.slice.call(bodyEl.children), at = -1;
    kids.some(function (k, i) { var s = k.firstElementChild; if (i > 0 && s && s.tagName === 'STRONG' && k.firstChild === s && SOL.test(s.textContent.trim())) { at = i; return true; } return false; });
    if (at < 1) return;
    var sol = kids.slice(at), tb = el('button', 'lm-try', T.tryFirst), note = el('p', 'lm-try-note', T.tryNote), show = el('button', 'btn btn-sm lm-show', T.showSol);
    tb.type = show.type = 'button';
    tb.setAttribute('aria-pressed', 'false');
    note.hidden = show.hidden = true;
    bodyEl.insertBefore(note, sol[0]);
    bodyEl.insertBefore(show, sol[0]);
    function set(hide) {
      sol.forEach(function (x) { x.classList.toggle('lm-hide', hide); });
      note.hidden = show.hidden = !hide;
      tb.setAttribute('aria-pressed', String(hide));
      tb.hidden = hide;
    }
    tb.addEventListener('click', function () { set(true); show.focus(); });
    show.addEventListener('click', function () { set(false); });
    title.appendChild(tb);
  });

  /* ---------- G4: examples 4 and 5 folded (not in primary lessons, which have few) ---------- */
  var exs = $$('.box-example', prose);
  if (!young && exs.length >= 4) {
    var extra = exs.slice(3), more = el('button', 'btn btn-outline btn-sm lm-more', T.more(extra.length));
    more.type = 'button';
    extra.forEach(function (x) { x.classList.add('lm-fold'); });
    extra[0].parentNode.insertBefore(more, extra[0]);
    var unfold = function () { extra.forEach(function (x) { x.classList.remove('lm-fold'); }); if (more.parentNode) more.remove(); };
    more.addEventListener('click', function () { unfold(); extra[0].scrollIntoView({ block: 'start' }); });
    var hashIn = function () { var t = location.hash && d.getElementById(decodeURIComponent(location.hash.slice(1))); if (t && extra.some(function (x) { return x.contains(t); })) { unfold(); t.scrollIntoView(); } };
    w.addEventListener('hashchange', hashIn);
  }

  /* ---------- the bar at the top: parts and progress (G4), contents and Focus (G10) ---------- */
  var topbar = $('.topbar');
  var bar = el('div', 'lp-bar');
  bar.setAttribute('role', 'navigation');
  bar.setAttribute('aria-label', T.partsLabel);
  var focus = el('button', 'lp-focus', T.focus);
  focus.type = 'button';
  focus.setAttribute('aria-pressed', 'false');
  focus.addEventListener('click', function () {
    var on = !body.classList.contains('lm-focus');
    body.classList.toggle('lm-focus', on);
    focus.textContent = on ? T.unfocus : T.focus;
    focus.setAttribute('aria-pressed', String(on));
    place();
  });
  function place() {   // the bar sits just under the sticky top bar
    var sticky = topbar && !body.classList.contains('lm-focus') && getComputedStyle(topbar).position === 'sticky';
    bar.style.top = (sticky ? topbar.offsetHeight : 0) + 'px';
    prose.style.setProperty('--lesson-bar-height', bar.offsetHeight + 'px');
  }
  w.addEventListener('resize', place);

  var heads = $$(':scope > h2[id]', prose);

  /* ---------- T9: read aloud (grades 1–3) ---------- */
  var synth = w.speechSynthesis, voice = null, speaking = null;
  var W = vi ? { times: ' nhân ', div: ' chia ', plus: ' cộng ', minus: ' trừ ', eq: ' bằng ', box: ' ô trống ', over: ' phần ', lt: ' bé hơn ', gt: ' lớn hơn ' }
    : { times: ' times ', div: ' divided by ', plus: ' plus ', minus: ' minus ', eq: ' equals ', box: ' blank ', over: ' over ', lt: ' is less than ', gt: ' is greater than ' };
  function texWords(t) {
    return String(t).replace(/\{,\}/g, ',').replace(/\\(?:text|mathrm|textbf|mathbf|operatorname)\s*\{([^{}]*)\}/g, ' $1 ')
      .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' $1' + W.over + '$2 ')
      .replace(/\\times|\\cdot/g, W.times).replace(/\\div|:/g, W.div)
      .replace(/\\square|\\Box|\\boxed\s*\{\s*\}|\\underline\s*\{\\quad\}|\?/g, W.box).replace(/\\[lc]?dots/g, ' … ')
      .replace(/\\lt\b|</g, W.lt).replace(/\\gt\b|>/g, W.gt)
      .replace(/=/g, W.eq).replace(/\+/g, W.plus).replace(/(^|[^a-zA-Z])[-−](?=\s*\d)/g, '$1' + W.minus)
      .replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}_^\\$]/g, ' ');
  }
  function sayText(node) {
    var c = node.cloneNode(true);
    $$('.katex', c).forEach(function (k) {
      var a = k.querySelector('annotation[encoding="application/x-tex"]');
      k.parentNode.replaceChild(d.createTextNode(' ' + texWords(a ? a.textContent : k.textContent) + ' '), k);
    });
    $$('.lm-m', c).forEach(function (m) { m.parentNode.replaceChild(d.createTextNode(' ' + texWords(m.textContent) + ' '), m); });
    $$('button, details, .qz-expl, .ex-sol, .ex-hint, .lm-hide, .lm-try-note, .qz-boxes, .box-kind, script, figure.objects', c).forEach(function (x) { x.remove(); });
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  /* a heading copied into a list: its formulas and powers stay drawn (textContent gave "ax=ba^x=bax=b") */
  function headInto(hh, a) {
    var c = hh.cloneNode(true);
    $$('button, script, .box-kind', c).forEach(function (x) { x.remove(); });
    $$('a', c).forEach(function (x) { while (x.firstChild) x.parentNode.insertBefore(x.firstChild, x); x.remove(); });
    $$('[id]', c).forEach(function (x) { x.removeAttribute('id'); });
    if (w.katex) $$('.lm-m', c).forEach(function (m) {
      try { m.outerHTML = w.katex.renderToString(m.textContent, { throwOnError: false, strict: 'ignore', trust: false, output: 'htmlAndMathml' }); } catch (e) { /* stays as typed */ }
    });
    a.textContent = '';
    while (c.firstChild) a.appendChild(c.firstChild);
  }
  function headText(hh) { return hh.querySelector('.katex, .lm-m') ? sayText(hh) : hh.textContent.trim(); }
  function stopTalk() { if (synth) synth.cancel(); if (speaking) { speaking.classList.remove('on'); speaking.textContent = speaking.getAttribute('data-l'); } speaking = null; }
  function talk(btn, text) {
    var again = speaking === btn;
    stopTalk();
    if (again || !text || !voice) return;
    var u = new w.SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = 0.85;
    u.onend = u.onerror = function () { if (speaking === btn) stopTalk(); };
    speaking = btn; btn.classList.add('on'); btn.textContent = T.stop;
    try { synth.speak(u); } catch (e) { stopTalk(); }
  }
  function sayBtn(label, getText) {
    var b = el('button', 'lm-say', label);
    b.type = 'button';
    b.setAttribute('data-l', label);
    b.addEventListener('click', function () { talk(b, getText()); });
    return b;
  }
  function addListen() {
    // per question: exercises, the check-yourself quiz, warm-ups and the statement of each example
    $$('.wl-question, .wl details > p, .wl-work li', art).forEach(function (q) { q.appendChild(sayBtn(T.listen, function () { return sayText(q); })); });
    $$('.ex-q', prose).forEach(function (q) { q.appendChild(sayBtn(T.listen, function () { return sayText(q); })); });
    $$('.qz-item', prose).forEach(function (it) {
      var q = $('.qz-q', it);
      if (q) q.appendChild(sayBtn(T.listen, function () { return sayText(q) + '. ' + $$('.qz-opts li', it).map(sayText).join('. '); }));
    });
    $$('.wu-q', prose).forEach(function (q) { q.appendChild(sayBtn(T.listen, function () { return sayText(q); })); });
    $$('.box-example .box-body', prose).forEach(function (b) {
      var first = b.firstElementChild;
      if (first && first.tagName === 'P') first.appendChild(sayBtn(T.listen, function () { return sayText(first); }));
    });
    if (screensApi) screensApi.listen();
  }
  function initVoice() {
    if (!synth || !w.SpeechSynthesisUtterance || !grade || grade > 3) return;
    var want = vi ? 'vi' : 'en', tried = false;
    function pick() {
      var vs = synth.getVoices() || [];
      voice = vs.filter(function (v) { return (v.lang || '').toLowerCase().replace('_', '-').indexOf(want) === 0; })[0] || null;
      if (voice && !tried) { tried = true; addListen(); }
      if (tried) $$('.lm-say', art).forEach(function (button) { button.hidden = !voice; });
    }
    pick();
    if ('onvoiceschanged' in synth) synth.addEventListener('voiceschanged', pick);
    w.addEventListener('pagehide', stopTalk);
  }

  /* ---------- N1: primary lessons, one idea per screen ---------- */
  var screensApi = null;
  if (young && heads.length >= 2) {
    var groups = [], cur = [];
    Array.prototype.slice.call(prose.children).forEach(function (x) {
      if (x.classList.contains('print-answers')) return;
      if (x.tagName === 'H2' && cur.length) { groups.push(cur); cur = []; }
      cur.push(x);
    });
    if (cur.length) groups.push(cur);
    var screens = groups.map(function (g, i) {
      var s = el('section', 'ly-screen');
      s.setAttribute('data-n', i + 1);
      g[0].parentNode.insertBefore(s, g[0]);
      g.forEach(function (x) { s.appendChild(x); });
      return s;
    });
    var n = screens.length, at = 0;
    var dots = el('ol', 'ly-dots');
    var nav = el('nav', 'ly-nav'), prev = el('button', 'btn btn-outline ly-prev', T.prev), pos = el('span', 'ly-pos'), next = el('button', 'btn ly-next', T.next);
    var allBtn = el('button', 'ly-all', T.all);
    prev.type = next.type = allBtn.type = 'button';
    nav.setAttribute('aria-label', T.partsLabel);
    [prev, pos, next].forEach(function (x) { nav.appendChild(x); });
    screens.forEach(function (s, i) {
      var hh = $('h2', s), li = el('li'), b = el('button', null, String(i + 1));
      b.type = 'button';
      b.title = hh ? headText(hh) : T.screen(i + 1, n);
      b.setAttribute('aria-label', T.screen(i + 1, n) + (hh ? ': ' + headText(hh) : ''));
      b.addEventListener('click', function () { show(i, true); });
      li.appendChild(b); dots.appendChild(li);
    });
    var show = function (i, scroll) {
      at = Math.max(0, Math.min(n - 1, i));
      stopTalk();
      screens.forEach(function (s, k) { s.hidden = k !== at; });
      $$('button', dots).forEach(function (b, k) { b.classList.toggle('on', k === at); b.classList.toggle('seen', k < at); if (k === at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      pos.textContent = T.screen(at + 1, n);
      prev.disabled = at === 0;
      next.hidden = at === n - 1;
      art.classList.toggle('ly-notlast', at < n - 1);
      if (scroll) {
        screens[at].scrollIntoView({ block: 'start', behavior: 'instant' });
        var hh = $('h2', screens[at]);
        if (hh) { hh.tabIndex = -1; hh.focus({ preventScroll: true }); }
      }
    };
    var whole = false;
    allBtn.addEventListener('click', function () {
      whole = !whole;
      art.classList.toggle('ly-whole', whole);
      allBtn.textContent = whole ? T.byScreen : T.all;
      if (whole) { stopTalk(); screens.forEach(function (s) { s.hidden = false; }); art.classList.remove('ly-notlast'); } else show(at, true);
    });
    prev.addEventListener('click', function () { show(at - 1, true); });
    next.addEventListener('click', function () { show(at + 1, true); });
    var toHash = function () {
      var t = /^#(on-tap|review)$/.test(location.hash) ? $('[data-quiz]', prose) :
        location.hash && d.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!t || whole) return;
      screens.some(function (s, k) { if (s.contains(t)) { show(k, false); t.scrollIntoView(); return true; } return false; });
    };
    w.addEventListener('hashchange', toHash);
    bar.classList.add('ly-bar');
    bar.appendChild(dots);
    prose.appendChild(nav);
    prose.appendChild(allBtn);
    art.classList.add('ly-on');
    show(0, false);
    screensApi = {
      listen: function () {
        var b = sayBtn(T.listenScreen, function () { return sayText(screens[at]); });
        bar.insertBefore(b, focus.parentNode === bar ? focus : null);
      }
    };
  } else if (!young && heads.length >= 3) {
    /* ---------- G4: three parts with progress ---------- */
    var top = function (x) { while (x && x.parentNode !== prose) x = x.parentNode; return x; };
    var startOf = function (x, after) {   // the part starts at the heading just before its first box, when there is one
      x = top(x);
      if (!x) return null;
      for (var p = x.previousElementSibling, k = 0; p && k < 4; p = p.previousElementSibling, k++) { if (p === after) break; if (p.tagName === 'H2') return p; }
      return x;
    };
    var exStart = startOf($('.box-example', prose), null);
    var prStart = startOf($('.box-exercise, .box-quiz', prose), exStart);
    if (exStart && prStart && exStart.compareDocumentPosition(prStart) & Node.DOCUMENT_POSITION_FOLLOWING && art.offsetHeight > w.innerHeight * 2.5) {
      var starts = [prose.firstElementChild, exStart, prStart];
      var parts = el('ol', 'lp-parts');
      var fills = starts.map(function (s, i) {
        var li = el('li'), a = el('a'), fill = el('i');
        if (!s.id) s.id = 'phan-' + (i + 1);
        a.href = '#' + s.id;
        a.appendChild(el('b', null, String(i + 1)));
        a.appendChild(d.createTextNode(' ' + T.parts[i]));
        fill.setAttribute('aria-hidden', 'true');
        li.appendChild(a); li.appendChild(fill); parts.appendChild(li);
        return li;
      });
      var toc = el('details', 'lp-toc'), sum = el('summary', null, T.toc), ol = el('ol');
      var links = heads.map(function (hh) { var li = el('li'), a = el('a'); headInto(hh, a); a.href = '#' + hh.id; li.appendChild(a); ol.appendChild(li); return a; });
      toc.addEventListener('toggle', function () { if (toc.open) heads.forEach(function (hh, i) { if ($('.lm-m', links[i])) headInto(hh, links[i]); }); });      // KaTeX came later than this list
      toc.appendChild(sum); toc.appendChild(ol);
      toc.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) toc.open = false; });
      bar.appendChild(parts);
      bar.appendChild(toc);
      var tick = false;
      var progress = function () {
        tick = false;
        var y = w.pageYOffset + w.innerHeight * 0.35, ys = starts.map(function (s) { return s.getBoundingClientRect().top + w.pageYOffset; });
        var end = prose.getBoundingClientRect().bottom + w.pageYOffset;
        ys.push(end);
        fills.forEach(function (li, i) {
          var f = Math.max(0, Math.min(1, (y - ys[i]) / Math.max(1, ys[i + 1] - ys[i])));
          li.lastChild.style.width = Math.round(f * 100) + '%';
          li.classList.toggle('on', y >= ys[i] && y < ys[i + 1]);
        });
      };
      w.addEventListener('scroll', function () { if (!tick) { tick = true; w.requestAnimationFrame(progress); } }, { passive: true });
      w.addEventListener('resize', progress);
      setTimeout(progress, 50);
    }
  }
  // the build may have kept the bar's place with a still copy (lp-wait): the real bar takes its place, or the copy goes
  var wait = $('.lp-wait', art);
  if (bar.firstChild || young) {
    bar.appendChild(focus);
    if (wait) wait.parentNode.replaceChild(bar, wait);
    else prose.parentNode.insertBefore(bar, prose);
  } else if (wait) wait.parentNode.removeChild(wait);
  // Gọn nút (18/12/2026): the long contents list (toc-nojs) is hidden while the bar's "Mục lục" holds the same headings
  var tocList = $('.toc-nojs', art);
  if (tocList && !(bar.parentNode && $('.lp-toc', bar))) tocList.classList.add('toc-show');
  initVoice();
  if (bar.parentNode) {
    place();
    if (w.ResizeObserver) new ResizeObserver(place).observe(bar);
  }
  if (hashIn) hashIn();
  if (toHash) toHash();
})();

/* Print the story even when it was folded for reading. */
(function () {
  document.querySelectorAll('.box-story, .wl details').forEach(function (story) {
    var closed = false;
    window.addEventListener('beforeprint', function () {
      if (!story.open) { closed = true; story.open = true; }
    });
    window.addEventListener('afterprint', function () {
      if (closed) story.open = false;
      closed = false;
    });
  });
})();
