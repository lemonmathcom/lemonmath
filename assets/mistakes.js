/* lm-mistakes: up to 200 local {l,q,i,s,pick,t,why,fixed?} entries per learner.
   q and i are zero-based quiz and question positions. Never included in journal.doc(). */
(function (root) {
  'use strict';
  var key = 'lm-mistakes', limit = 200;
  function clean(rows, now) {
    return (Array.isArray(rows) ? rows : []).filter(function (x) {
      return x && typeof x.l === 'string' && typeof x.s === 'string' && Number.isInteger(x.q) &&
        Number.isInteger(x.i) && /^[A-D]$/.test(x.pick) && Number.isFinite(x.t) && x.t <= now &&
        (!x.fixed || now - x.fixed < 7 * 864e5);
    }).slice(-limit);
  }
  function same(a, b) { return a.l === b.l && a.q === b.q && a.i === b.i; }
  function record(rows, entry, right, now) {
    var list = clean(rows, now), prev = list.find(function (x) { return same(x, entry); });
    if (right && (!prev || prev.fixed)) return list;
    var next = right ? Object.assign({}, prev, { fixed: now }) :
      Object.assign({}, entry, { t: now, s: entry.s.slice(0, 140), why: prev && prev.why || '' });
    return list.filter(function (x) { return x !== prev; }).concat(next).slice(-limit);
  }
  if (typeof module === 'object') { module.exports = { clean: clean, record: record }; return; }
  var d = document, J = root.lmJournal, vi = d.documentElement.lang === 'vi';
  var T = vi ? ['📒 Sổ lỗi sai','Chỉ lưu trên máy này','Chưa có câu sai nào được ghi. Sai là một phần của việc học. Khi có câu cần xem lại, mình cùng ôn ở đây nhé!','Làm lại','Mình hiểu rồi','✓ Đã sửa','Đã chọn '] :
    ['📒 Mistake notebook','Only saved on this device','No mistakes recorded yet. Mistakes are part of learning. We can look at them together here.','Try again','I understand','✓ Fixed','Picked '];
  function read() { return clean(J.read(key, []), Date.now()); }
  function save(rows) { try { localStorage.setItem(key, JSON.stringify(rows)); } catch (_) {} }
  function add(parent, tag, text) {
    var el = d.createElement(tag);
    el.textContent = text || '';
    parent.appendChild(el);
    return el;
  }
  /* Ôn thêm (21/12/2026): under each lesson of the notebook, the lesson's review links (tools/build.js onThemData) */
  function onThem(parent, o) {
    if (!o) return;
    var p = add(parent, 'p'), links = [];
    p.className = 'on-them';
    add(p, 'b', vi ? 'Ôn thêm:' : 'Review more:');
    if (o.pr) links.push([o.pr[0], '🎯 ' + (vi ? 'Luyện thêm ' + o.pr[1] + ' câu bài này' : 'Practise ' + o.pr[1] + ' more from this lesson')]);
    if (o.hb) links.push([o.hb[1], '📘 ' + (vi ? 'Cẩm nang: ' : 'Handbook: ') + o.hb[0]]);
    if (o.doc) links.push([o.doc[1], '📄 ' + o.doc[0] + (vi ? '' : ' (in Vietnamese)')]);
    links.forEach(function (l) { p.appendChild(d.createTextNode(' ')); add(p, 'a', l[1]).href = l[0]; });
  }
  function mount(app, index) {
    var book = add(app, 'details');
    book.className = 'jr-sec mistake-book';
    book.id = 'mistakes';
    book.open = root.location.hash === '#mistakes';
    book.style.scrollMarginTop = '6rem';
    add(book, 'summary', T[0]);
    add(book, 'small', T[1]);
    var body = add(book, 'div');
    function draw() {
      var groups = Object.create(null), rows = read();
      body.textContent = '';
      save(rows);
      rows.reverse().forEach(function (x) {
        var lesson = index[x.l];
        if (!lesson) return;
        var group = groups[x.l];
        if (!group) {
          group = groups[x.l] = add(body, 'section');
          add(group, 'h3', lesson.title);
          onThem(group, lesson.on);
        }
        var item = add(group, 'div');
        add(item, 'p', x.s);
        add(item, 'small', [new Date(x.t).toLocaleDateString(vi ? 'vi-VN' : 'en-GB'), T[6] + x.pick, x.why, x.fixed && T[5]].filter(Boolean).join(' · '));
        var actions = add(item, 'div'), retry = add(actions, 'a', T[3]), remove = add(actions, 'button', T[4]);
        actions.className = 'tool-actions';
        retry.href = lesson.url + '#lm-quiz-' + x.q + '-' + x.i;
        retry.className = remove.className = 'btn btn-outline';
        remove.type = 'button';
        remove.onclick = function () {
          save(read().filter(function (e) { return !same(x, e); }));
          draw();
          book.querySelector('summary').focus();
        };
      });
      if (!body.firstChild) root.lmSay(add(body, 'p', T[2]));
    }
    draw();
  }
  root.lmMistakes = { mount: mount, read: read };
  if (!J || !J.lesson) return;
  var quizzes = Array.from(d.querySelectorAll('[data-quiz]'));
  function snippet(it) {
    var node = it.querySelector('.qz-q').cloneNode(true);
    node.querySelectorAll('.katex').forEach(function (k) {
      var tex = k.querySelector('annotation');
      k.replaceWith(tex ? tex.textContent : k.innerText);
    });
    return node.textContent.replace(/\s+/g, ' ').trim();
  }
  d.addEventListener('lm-quiz-marked', function (ev) {
    var box = ev.detail, q = quizzes.indexOf(box), now = Date.now(), rows = read();
    if (q < 0 || box.matches('[data-paper],[data-nolog]')) return;
    box.querySelectorAll('.qz-item').forEach(function (it, i) {
      var pick = it.querySelector('input:checked');
      if (it.dataset.type !== 'mc' || !pick) return;
      rows = record(rows, { l: J.lesson, q: q, i: i, s: snippet(it), pick: pick.value }, pick.value === it.dataset.key, now);
    });
    save(rows);
  });
  d.addEventListener('click', function (ev) {
    var b = ev.target.closest('.qz-why-row button');
    if (!b) return;
    var box = b.closest('[data-quiz]'), it = b.closest('.qz-item');
    var ref = { l: J.lesson, q: quizzes.indexOf(box), i: Array.from(box.querySelectorAll('.qz-item')).indexOf(it) };
    var rows = read();
    rows.forEach(function (x) { if (same(x, ref) && !x.fixed) x.why = b.textContent; });
    save(rows);
  });
  quizzes.forEach(function (box, q) {
    box.querySelectorAll('.qz-item').forEach(function (it, i) { it.id = 'lm-quiz-' + q + '-' + i; });
  });
  function locate() {
    if (!/^#lm-quiz-\d+-\d+$/.test(location.hash)) return;
    var it = d.getElementById(location.hash.slice(1));
    if (!it) return;
    for (var el = it.parentElement; el; el = el.parentElement) if (el.tagName === 'DETAILS') el.open = true;
    setTimeout(function () { it.scrollIntoView({ block: 'center' }); }, 200);
  }
  root.addEventListener('hashchange', locate);
  locate();
})(typeof window === 'object' ? window : null);
