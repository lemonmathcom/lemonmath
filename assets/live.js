/*
 * Lemonmath, "join your class" (students' phones). The teacher starts a live test from the teachers' corner and
 * shows a 6-digit class code on the projector; a student enters the code and a name here, answers on the phone,
 * and every answer goes straight to the teacher's screen. See assets/teacher.js for the shape of the data.
 */
(function () {
  'use strict';
  var d = document, vi = d.documentElement.lang === 'vi', app = d.getElementById('jn-app');
  if (!app) return;
  var DB = app.getAttribute('data-db');
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fb(method, path, body, keepalive) {
    return fetch(DB + '/live/' + path + '.json', { method: method, body: body === undefined ? undefined : JSON.stringify(body), keepalive: !!keepalive }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function drawMath(root) {
    if (!window.katex) return;
    $$('.tex', root).forEach(function (s) { try { window.katex.render(s.textContent, s, { displayMode: s.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' }); s.classList.remove('tex'); } catch (e) {} });
  }
  var T = vi ? {
    code: 'Mã bài kiểm tra (6 chữ số trên màn chiếu)', name: 'Tên của bạn', go: 'Vào bài', needCode: 'Bạn nhập đủ 6 chữ số của mã bài kiểm tra nhé.', needName: 'Bạn nhập tên để thầy cô nhận ra bạn nhé.',
    noRoom: 'Chưa tìm thấy bài kiểm tra này. Bạn xem lại mã trên màn chiếu nhé.', over: 'Bài kiểm tra này đã kết thúc rồi.', err: 'Chưa kết nối được. Bạn kiểm tra mạng rồi thử lại nhé.',
    wait: 'Bạn đã vào bài! Chờ thầy cô bấm bắt đầu nhé.', hi: 'Chào', q: 'Câu', answered: 'đã làm', parts: ['Phần I. Chọn một phương án', 'Phần II. Mỗi ý chọn Đúng hoặc Sai', 'Phần III. Viết đáp số'], stT: 'Đúng', stF: 'Sai', ph: 'Đáp số', submit: 'Nộp bài', edit: 'Xem lại và sửa bài',
    sure: function (k) { return 'Bạn còn ' + k + ' câu chưa làm. Vẫn nộp bài chứ?'; }, sent: 'Bạn đã nộp bài. Chờ thầy cô kết thúc để xem kết quả nhé.', timeUp: 'Hết giờ',
    lost: 'Mất kết nối, đang thử lại… Câu trả lời của bạn vẫn được giữ trên máy.', result: 'Kết quả của bạn', yours: 'Bạn chọn', none: 'chưa trả lời', key: 'Đáp án đúng', closed: 'Thầy cô đã đóng lớp.', review: 'Xem lại từng câu',
    explOrder: function (letters) { return 'Các phương án A, B, C, D trong lời giải lần lượt là ' + letters + ' trong đề của bạn.'; },
    awayNote: 'Trong lúc làm bài, mỗi lần bạn rời trang (mở ứng dụng khác, chuyển thẻ, tải lại trang) đều được ghi lại cho thầy cô.',
    awayNow: function (n) { return 'Bạn vừa rời trang (lần ' + n + '). Thầy cô sẽ thấy số lần này.'; }
  } : {
    code: 'Test code (6 digits on the screen)', name: 'Your name', go: 'Join', needCode: 'Please enter all 6 digits of the test code.', needName: 'Please enter your name so your teacher knows who you are.',
    noRoom: 'This test was not found. Check the code on the screen.', over: 'This test has already finished.', err: 'Could not connect. Check your connection and try again.',
    wait: 'You are in! Wait for your teacher to press start.', hi: 'Hi', q: 'Question', answered: 'answered', parts: ['Part I. Choose one option', 'Part II. Mark each statement true or false', 'Part III. Write your answer'], stT: 'True', stF: 'False', ph: 'Answer', submit: 'Hand in', edit: 'Go back and change answers',
    sure: function (k) { return 'You still have ' + k + ' unanswered. Hand in anyway?'; }, sent: 'Handed in. Wait for your teacher to end the test to see your result.', timeUp: 'Time is up',
    lost: 'Connection lost, trying again… Your answers are kept on this device.', result: 'Your result', yours: 'You chose', none: 'no answer', key: 'Correct answer', closed: 'Your teacher has closed the class.', review: 'Go through each question',
    explOrder: function (letters) { return 'Options A, B, C, D in the explanation correspond to ' + letters + ' in your version.'; },
    awayNote: 'While you work, each time you leave the page (another app, another tab, reloading) is recorded for your teacher.',
    awayNow: function (n) { return 'You left the page (time ' + n + '). Your teacher will see this count.'; }
  };
  var pin = '', away = 0, me = null, version = null, roomAt = null, registered = false, original = null, items = null, A = {}, done = false, dirty = false, saving = false, endAt = 0, state = '', timer = 0, pollT = 0;
  var LAST = 'lm-live-last', PREFIX = 'lm-live:', LETTERS = 'ABCD';
  function saved(p) {
    try { return JSON.parse(localStorage.getItem(PREFIX + p) || 'null'); } catch (e) { return null; }
  }
  function store() {
    try {
      localStorage.setItem(PREFIX + pin, JSON.stringify({ id: me.id, n: me.n, a: A, d: done, o: away, v: version && version.code, roomAt: roomAt, registered: registered }));
      localStorage.setItem(LAST, pin);
    } catch (e) {}
  }

  app.hidden = false;
  app.innerHTML = '<form id="jn-form" class="jn-form"><label>' + T.code + '<input id="jn-pin" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="123 456"></label>' +
    '<label>' + T.name + '<input id="jn-name" maxlength="30" autocomplete="name"></label><button class="btn" type="submit">' + T.go + '</button><p id="jn-msg" class="tool-msg" aria-live="polite"></p></form><div id="jn-room" hidden></div>';
  var form = $('#jn-form'), box = $('#jn-room'), msg = $('#jn-msg'), join = $('button', form);
  var shortAnswer = window.lmShortAnswer;
  if (shortAnswer) shortAnswer.bind(box);
  var urlPin = (new URLSearchParams(location.search).get('m') || '').replace(/\D/g, ''), lastPin;   // "123 456" from the box on the home page
  try { lastPin = localStorage.getItem(LAST); } catch (e) {}
  var defaultPin = /^\d{6}$/.test(urlPin) ? urlPin : lastPin;
  var previous = /^\d{6}$/.test(defaultPin) ? saved(defaultPin) : null;
  if (/^\d{6}$/.test(defaultPin)) $('#jn-pin').value = defaultPin;
  if (previous) $('#jn-name').value = previous.n || '';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (join.disabled) return;
    var p = $('#jn-pin').value.replace(/\D/g, ''), n = $('#jn-name').value.replace(/\s+/g, ' ').trim().slice(0, 30);
    if (p.length !== 6) { msg.textContent = T.needCode; return; }
    if (!n) { msg.textContent = T.needName; return; }
    msg.textContent = '…'; join.disabled = true;
    fb('GET', p + '/meta').then(function (m) {
      if (!m || !m.ids) { msg.textContent = T.noRoom; return; }
      if (m.kind === 'arena') { location.href = (app.getAttribute('data-arena') || '../') + '?r=' + p; return; }   // a room of Lemon Arena, not a class
      pin = p;
      var old = saved(pin);
      if (old && old.roomAt != null && old.roomAt !== m.t) old = null;
      if (m.state === 'end' && !old) { msg.textContent = T.over; return; }
      var versions = m.versions || [];
      version = !m.assigned && old && versions.find(function (v) { return v.code === old.v; });
      if (!m.assigned && !version && versions.length) version = versions[Math.floor(Math.random() * versions.length)];
      return loadItems(m).then(function (questions) {
        original = questions;
        me = { id: old ? old.id : Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4), n: n };
        A = old ? old.a || {} : {}; done = !!(old && old.d); away = old && old.o > 0 ? old.o : 0;
        roomAt = m.t; registered = !!(old && old.registered !== false);
        var player = { n: n };
        if (!m.assigned && version) player.v = version.code;
        if (!registered) player.t = { '.sv': 'timestamp' };
        store();
        return fb('PATCH', pin + '/p/' + me.id, player).then(function () {
          registered = true; store(); form.hidden = true; box.hidden = false; msg.textContent = '';
          onMeta(m);
          if (old && items && state !== 'end') push();
          if (state !== 'end') poll();
        });
      });
    }).catch(function () { msg.textContent = T.err; }).finally(function () { join.disabled = false; });
  });
  if (urlPin === defaultPin && previous && previous.n) form.requestSubmit();

  function loadItems(m) {
    var b = m.lang === 'en' ? app.getAttribute('data-bank-en') : app.getAttribute('data-bank-vi'), refs = [].concat(m.ids), files = {};
    // A ref points into the lesson bank or into a question-bank chapter.
    refs.forEach(function (r) { files[typeof r === 'string' ? r.split('.')[0] : ''] = null; });
    return Promise.all(Object.keys(files).map(function (f) {
      return fetch(b + (f ? 'nh/' + m.bank + '-' + f.slice(1) : m.bank) + '.json').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (j) { files[f] = j.items; });
    })).then(function () {
      var original = refs.map(function (r) { if (typeof r === 'string') { var p = r.split('.'); return files[p[0]][+p[1]]; } return files[''][r]; });
      if (original.some(function (it) { return !it; })) throw new Error('Missing live question');
      return original;
    });
  }

  /* This student's own order of questions and options (meta.mix: q = questions, o = options A to D). It is worked out
     from the student id, so the same phone gets the same order after a reload and nothing more has to be sent. */
  function ownOrder(mix) {
    var h = 2166136261, perm = {};
    for (var c = 0; c < me.id.length; c++) h = Math.imul(h ^ me.id.charCodeAt(c), 16777619);
    function random() {   // mulberry32
      h = (h + 0x6D2B79F5) | 0;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    var ord = [].concat.apply([], ['mc', 'tf', 'sa'].map(function (kind) {   // the three parts stay in their places
      var part = original.map(function (_, i) { return i; }).filter(function (i) { return original[i].y === kind; });
      return mix.q ? shuffle(part) : part;
    }));
    // x marks options that name each other ("both A and B"): those keep their order
    if (mix.o) original.forEach(function (it, i) { if (it.y === 'mc' && !it.x) perm[i] = shuffle([0, 1, 2, 3]); });
    return { ord: ord, perm: perm };
  }

  function poll() {
    clearTimeout(pollT);
    fb('GET', pin + '/meta').then(function (m) { conn(true); onMeta(m); if (m) flush(); }, function () { conn(false); })
      .then(function () { if (state !== 'end') pollT = setTimeout(poll, 3000); });
  }
  function conn(ok) { var w = $('#jn-lost'); if (w) w.hidden = ok; }
  function push() { dirty = true; flush(); }
  function flush(keepalive) {
    if (saving || !dirty || !items) return;
    dirty = false;
    saving = true;
    var answers = {};
    items.forEach(function (it, i) {
      var a = A[i];
      if (a != null) answers[it.index] = it.optionOrder ? LETTERS[it.optionOrder[LETTERS.indexOf(a)]] : a;
    });
    fb('PATCH', pin + '/p/' + me.id, { a: answers, d: done, o: away }, keepalive).then(function () {
      saving = false; conn(true); flush();
    }, function () { saving = false; dirty = true; conn(false); });
  }
  function onMeta(m) {
    var next = !m ? 'end' : m.state;
    if (m && next !== 'lobby' && !items) {
      if (m.assigned) {
        var index = m.assignments && m.assignments[me.id];
        version = Number.isInteger(index) && m.versions[index];
        if (!version && next === 'run') next = 'lobby';
      } else if (m.mix) version = ownOrder(m.mix);
      if (next !== 'lobby' && (!m.assigned || version)) {
        items = (version ? version.ord : original.map(function (_, i) { return i; })).map(function (i) {
          var it = original[i], order = version && version.perm && version.perm[i];
          if (!order) return Object.assign({}, it, { index: i });
          return Object.assign({}, it, { index: i, optionOrder: order, o: order.map(function (j) { return it.o[j]; }), k: LETTERS[order.indexOf(LETTERS.indexOf(it.k))] });
        });
      }
    }
    if (m && m.state === 'run') { var e = Date.now() + (m.left || 0) * 1000; if (Math.abs(e - endAt) > 3000) endAt = e; }
    if (next === state) return;
    state = next;
    clearInterval(timer);
    if (state === 'lobby') lobby();
    else if (state === 'run') { run(); timer = setInterval(clock, 1000); clock(); }
    else if (items) result(!m);
    else box.innerHTML = head() + '<p>' + (m ? T.over : T.closed) + '</p>';
  }
  function head(extra) {
    return '<div class="jn-bar"><span class="jn-who">' + esc(me.n) + '</span>' + (extra || '') + '</div><p id="jn-lost" class="jn-lost" hidden>' + T.lost + '</p>';
  }
  function mascot() { var art = $('.foot-mark'), c = el('div', 'jn-art'); if (art) { var x = art.cloneNode(true); x.setAttribute('class', 'fb-mascot'); c.appendChild(x); } return c; }
  function lobby() {
    box.innerHTML = head() + '<div class="jn-wait"><p><b>' + T.hi + ' ' + esc(me.n) + '!</b><br>' + T.wait + '</p><p class="jn-away-note">' + T.awayNote + '</p></div>';
    $('.jn-wait', box).insertBefore(mascot(), $('.jn-wait', box).firstChild);
  }
  var MAXP = { mc: 0.25, tf: 1, sa: 0.5 };
  function num(s) { s = String(s).replace(/\s/g, '').replace(',', '.'); return s === '' ? NaN : Number(s); }
  function has(it, a) { a = a == null ? '' : String(a); return it.y === 'tf' ? /[TF]/.test(a) : a.trim() !== ''; }
  function tfRight(it, a) { var c = 0; for (var j = 0; j < 4; j++) if (String(a).charAt(j) === it.k.charAt(j)) c++; return c; }
  function pts(it, a) {
    if (!has(it, a)) return 0;
    if (it.y === 'mc') return a === it.k ? 0.25 : 0;
    if (it.y === 'tf') return [0, 0.1, 0.25, 0.5, 1][tfRight(it, a)];
    var v = num(a), w = num(it.k); return !isNaN(v) && Math.abs(v - w) < 1e-9 ? 0.5 : 0;
  }
  function partHead(i) { var j = ['mc', 'tf', 'sa'].indexOf(items[i].y), mixed = items.some(function (it) { return it.y !== items[0].y; }); return mixed && (i === 0 || items[i - 1].y !== items[i].y) ? '<h2 class="jn-part">' + T.parts[j] + '</h2>' : ''; }
  function count() { return items.filter(function (it, i) { return has(it, A[i]); }).length; }
  function clock() {
    var s = Math.max(0, Math.round((endAt - Date.now()) / 1000)), c = $('#jn-clock');
    if (c) { c.textContent = s > 0 ? (Math.floor(s / 60) < 10 ? '0' : '') + Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60) : T.timeUp; c.classList.toggle('low', s <= 60); }
  }
  function run() {
    if (done) { sent(); return; }
    box.innerHTML = head('<span id="jn-clock" class="jn-clock"></span><span id="jn-n" class="jn-n"></span>') +
      '<p class="jn-away-note" id="jn-away" role="status">' + (away ? T.awayNow(away) : T.awayNote) + '</p>' + items.map(function (it, i) {
      var a = A[i] == null ? '' : String(A[i]), inner;
      if (it.y === 'mc') inner = '<div class="jn-opts c' + (it.c || 1) + '">' + it.o.map(function (o, k) { var L = 'ABCD'[k]; return '<button type="button" data-a="' + L + '" aria-pressed="' + (a === L) + '"><b>' + L + '.</b> <span>' + o + '</span></button>'; }).join('') + '</div>';
      else if (it.y === 'tf') inner = '<div class="jn-tf">' + it.o.map(function (o, k) {
        return '<div class="jn-st" data-k="' + k + '"><div class="jn-stx"><b>' + 'abcd'[k] + ')</b> ' + o + '</div><div class="jn-stb"><button type="button" data-t="T" aria-pressed="' + (a.charAt(k) === 'T') + '">' + T.stT + '</button><button type="button" data-t="F" aria-pressed="' + (a.charAt(k) === 'F') + '">' + T.stF + '</button></div></div>';
      }).join('') + '</div>';
      else inner = shortAnswer ? shortAnswer.field(i + 1, T.q + ' ' + (i + 1) + ' ' + T.ph, T.ph, a, 12) :
        '<p class="jn-sa"><input type="text" inputmode="decimal" maxlength="12" autocomplete="off" aria-label="' + esc(T.q + ' ' + (i + 1) + ' ' + T.ph) + '" placeholder="' + esc(T.ph) + '" value="' + esc(a) + '"></p>';
      return partHead(i) + '<section class="jn-q" data-i="' + i + '"><div class="jn-stem"><b>' + T.q + ' ' + (i + 1) + '.</b> ' + it.q + '</div>' + inner + '</section>';
    }).join('') + '<p class="jn-end"><button type="button" class="btn" id="jn-submit">' + T.submit + '</button></p>';
    drawMath(box);
    var upd = function () { $('#jn-n').textContent = count() + '/' + items.length + ' ' + T.answered; };
    upd();
    var changed = function () { upd(); store(); dirty = true; clearTimeout(run.t); run.t = setTimeout(flush, 400); };
    box.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('.jn-opts button, .jn-st button') : null;
      if (!b || state !== 'run' || done) return;
      var q = b.closest('.jn-q'), i = +q.getAttribute('data-i');
      if (b.hasAttribute('data-a')) {
        var L = b.getAttribute('data-a');
        if (A[i] === L) delete A[i]; else A[i] = L;
        $$('button', q).forEach(function (x) { x.setAttribute('aria-pressed', String(A[i] === x.getAttribute('data-a'))); });
      } else {
        var row = b.closest('.jn-st'), k = +row.getAttribute('data-k'), cur = (A[i] ? String(A[i]) : '----').split(''), v = b.getAttribute('data-t');
        cur[k] = cur[k] === v ? '-' : v;
        if (/[TF]/.test(cur.join(''))) A[i] = cur.join(''); else delete A[i];
        $$('button', row).forEach(function (x) { x.setAttribute('aria-pressed', String(cur[k] === x.getAttribute('data-t'))); });
      }
      changed();
    };
    box.oninput = function (e) {
      var inp = e.target; if (!inp.closest || !inp.closest('.jn-sa') || state !== 'run' || done) return;
      var i = +inp.closest('.jn-q').getAttribute('data-i'), v = shortAnswer ? shortAnswer.read(inp) : inp.value.trim().replace(/−/g, '-').slice(0, inp.maxLength);
      if (v) A[i] = v; else delete A[i];
      changed();
    };
    $('#jn-submit').addEventListener('click', function () {
      var left = items.length - count();
      if (left && !window.confirm(T.sure(left))) return;
      done = true; store(); push(); sent();
    });
  }
  /* Leaving the page while the test runs (another app, another tab, reloading) is counted, as in a classroom test
     (assets/hw.js), and the count goes to the teacher's board as p.o. Students are told so on the lobby and test screens. */
  d.addEventListener('visibilitychange', function () {
    if (!me || !items || state !== 'run' || done) return;
    if (d.visibilityState === 'hidden') { away++; store(); dirty = true; flush(true); }
    else { var w = $('#jn-away'); if (w) w.textContent = T.awayNow(away); flush(); }
  });
  function sent() {
    box.onclick = null; box.oninput = null;
    box.innerHTML = head('<span id="jn-clock" class="jn-clock"></span>') + '<div class="jn-wait"><p><b>' + T.sent + '</b></p><p><button type="button" class="btn btn-outline" id="jn-edit">' + T.edit + '</button></p></div>';
    $('.jn-wait', box).insertBefore(mascot(), $('.jn-wait', box).firstChild);
    $('#jn-edit').addEventListener('click', function () { if (state !== 'run') return; done = false; store(); push(); run(); clock(); });
    window.scrollTo(0, 0);
  }
  function result(gone) {
    box.onclick = null; box.oninput = null; done = true; store(); if (!gone) push();
    var got = 0, max = 0, st = { n: items.length, blank: 0, wrong: [], tf: { pts: 0, max: 0 }, sa: { n: 0, ok: 0 }, written: [] };
    items.forEach(function (it, i) {
      var p = pts(it, A[i]); got += p; max += MAXP[it.y];
      if (p < MAXP[it.y]) st.wrong.push(String(i + 1));
      if (!has(it, A[i])) st.blank++;
      if (it.y === 'tf') { st.tf.max += 1; st.tf.pts += p; }
      if (it.y === 'sa') { st.sa.n++; if (p) st.sa.ok++; }
    });
    box.innerHTML = head() + (gone ? '<p class="jn-lost">' + T.closed + '</p>' : '') + '<h2 id="jn-res">' + T.result + '</h2><h2 class="jn-rev">' + T.review + '</h2>' + items.map(function (it, i) {
      var a = A[i] == null ? '' : String(A[i]), tfw = function (c) { return c === 'T' ? T.stT : c === 'F' ? T.stF : T.none; }, inner, mine, key;
      if (it.y === 'mc') { inner = it.o.map(function (o, k) { var L = 'ABCD'[k]; return '<div class="jn-o' + (L === it.k ? ' ok' : a === L ? ' no' : '') + '"><b>' + L + '.</b> <span>' + o + '</span></div>'; }).join(''); mine = a || T.none; key = it.k; }
      else if (it.y === 'tf') { inner = it.o.map(function (o, k) { var c = a.charAt(k); return '<div class="jn-o' + (c === it.k.charAt(k) ? ' ok' : ' no') + '"><b>' + 'abcd'[k] + ')</b> <span>' + o + ' <i>(' + tfw(c) + ' → ' + tfw(it.k.charAt(k)) + ')</i></span></div>'; }).join(''); mine = has(it, a) ? tfRight(it, a) + '/4' : T.none; key = it.k.split('').map(tfw).join(', '); }
      else { inner = ''; mine = a ? esc(a) : T.none; key = esc(it.k); }
      var letters = it.optionOrder && [0, 1, 2, 3].map(function (k) { return LETTERS[it.optionOrder.indexOf(k)]; });
      var explNote = letters && letters.join('') !== LETTERS ? '<p>' + T.explOrder(letters.join(', ')) + '</p>' : '';
      return partHead(i) + '<section class="jn-q"><div class="jn-stem"><b>' + T.q + ' ' + (i + 1) + '.</b> ' + it.q + '</div><div class="jn-opts c1">' + inner + '</div>' +
        '<p class="jn-mine">' + T.yours + ': <b>' + mine + '</b> · ' + T.key + ': <b>' + key + '</b></p>' + (it.e ? '<div class="jn-expl">' + explNote + it.e + '</div>' : '') + '</section>';
    }).join('');
    drawMath(box);
    if (window.lmFeedback) window.lmFeedback.show($('#jn-res'), got, max, st, '', { mode: 'live' });
    window.scrollTo(0, 0);
  }
})();
