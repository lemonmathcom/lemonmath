/* Lemonmath · LemonMath Tools · Worksheet Generator.
 *
 * Printable maths worksheets from the shared generator (assets/tools/exgen.js): grade, topic, kind, level, number of
 * questions, number range, columns, working space, answers, language, title and a name/class/date line. Several
 * equivalent versions (same settings, different seeds), a separate answer page, preview page by page, PDF and printing
 * through the site's A4 paper module (assets/paper.js, the same one the test builder uses). The seed is shown, so the same
 * worksheet can be made again. The settings are kept on this device only.
 */
(function (root) {
  'use strict';
  var L = root.LMT, d = root.document, E = root.EXG;
  if (!L || !E) return;
  L.tool('worksheet-generator', function (app, ctx) {
    var vi = ctx.vi, esc = L.esc, store = ctx.store;
    var S = vi ? {
      grade: 'Lớp', all: 'Tất cả các lớp', topic: 'Chủ đề', kind: 'Dạng bài', level: 'Mức độ', levels: ['Dễ', 'Vừa', 'Khó'], count: 'Số câu', range: 'Các số không quá', cols: 'Số cột', space: 'Chỗ trống để làm bài',
      spaces: ['Không', 'Ít', 'Vừa', 'Nhiều'], nice: 'Chỉ ra bài có đáp số đẹp (số nguyên, số thập phân hữu hạn)', key: 'Kèm trang đáp án', lang: 'Ngôn ngữ của phiếu', title: 'Tiêu đề phiếu', info: 'Dòng Họ và tên, Lớp, Ngày',
      versions: 'Số mã đề', seed: 'Mã bộ câu hỏi', again: '🎲 Bộ câu khác', seedHelp: 'Nhập lại đúng mã này để tạo lại đúng phiếu này.', make: 'Tạo phiếu', settings: 'Tuỳ chỉnh phiếu', preview: 'Xem trước',
      defTitle: 'Phiếu bài tập', version: function (n) { return 'Mã đề ' + n; }, few: function (n, k) { return 'Phạm vi này chỉ có ' + n + ' câu khác nhau, nên có ' + (k - n) + ' câu được lặp lại.'; }, file: 'phieu-bai-tap'
    } : {
      grade: 'Grade', all: 'All grades', topic: 'Topic', kind: 'Question type', level: 'Level', levels: ['Easy', 'Medium', 'Hard'], count: 'Questions', range: 'Numbers up to', cols: 'Columns', space: 'Working space',
      spaces: ['None', 'A little', 'Some', 'Lots'], nice: 'Only nice answers (whole numbers, terminating decimals)', key: 'Add an answer page', lang: 'Worksheet language', title: 'Title', info: 'Name, class and date line',
      versions: 'Versions', seed: 'Question set code', again: '🎲 New questions', seedHelp: 'Type the same code again to make exactly this worksheet again.', make: 'Make worksheet', settings: 'Worksheet settings', preview: 'Preview',
      defTitle: 'Maths worksheet', version: function (n) { return 'Version ' + n; }, few: function (n, k) { return 'This range only has ' + n + ' different questions, so ' + (k - n) + ' are repeated.'; }, file: 'worksheet'
    };
    var P = { vi: { name: 'Họ và tên', cls: 'Lớp', date: 'Ngày', key: 'Đáp án', levels: ['Dễ', 'Vừa', 'Khó'], ver: 'Mã đề' }, en: { name: 'Name', cls: 'Class', date: 'Date', key: 'Answers', levels: ['Easy', 'Medium', 'Hard'], ver: 'Version' } };
    var RANGES = [10, 20, 50, 100, 1000, 10000, 100000];
    var o = Object.assign({ grade: 0, topic: 'add', kind: 'mix', level: 1, count: 20, max: 20, cols: 3, space: 0, nice: true, key: true, lang: vi ? 'vi' : 'en', title: '', info: true, versions: 1, seed: 0 }, store.get('opts', {}) || {});
    if (!o.seed) o.seed = 1000 + L.randInt(900000);
    function opt(v, t, on) { return '<option value="' + esc(v) + '"' + (on ? ' selected' : '') + '>' + esc(t) + '</option>'; }
    app.innerHTML = '<div class="ws-wrap"><form class="tl-panel ws-set" novalidate><h2>' + esc(S.settings) + '</h2><div class="ws-grid">' +
      '<label class="ws-f">' + esc(S.grade) + '<select id="ws-grade">' + opt(0, S.all, !o.grade) + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (g) { return opt(g, (vi ? 'Lớp ' : 'Grade ') + g, o.grade === g); }).join('') + '</select></label>' +
      '<label class="ws-f">' + esc(S.topic) + '<select id="ws-topic"></select></label>' +
      '<label class="ws-f">' + esc(S.kind) + '<select id="ws-kind"></select></label>' +
      '<div class="ws-f ws-wide"><span>' + esc(S.level) + '</span><div class="tl-seg" role="group" aria-label="' + esc(S.level) + '" id="ws-level">' + S.levels.map(function (t, i) { return '<button type="button" data-l="' + (i + 1) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>' +
      '<label class="ws-f">' + esc(S.count) + '<input type="number" id="ws-count" min="1" max="60" value="' + o.count + '"></label>' +
      '<label class="ws-f" id="ws-range-f">' + esc(S.range) + '<select id="ws-max">' + RANGES.map(function (r) { return opt(r, r.toLocaleString(vi ? 'vi-VN' : 'en-GB'), o.max === r); }).join('') + '</select></label>' +
      '<label class="ws-f">' + esc(S.cols) + '<select id="ws-cols">' + [1, 2, 3, 4].map(function (c) { return opt(c, String(c), o.cols === c); }).join('') + '</select></label>' +
      '<label class="ws-f">' + esc(S.space) + '<select id="ws-space">' + S.spaces.map(function (t, i) { return opt(i, t, o.space === i); }).join('') + '</select></label>' +
      '<label class="ws-f">' + esc(S.lang) + '<select id="ws-lang">' + opt('vi', 'Tiếng Việt', o.lang === 'vi') + opt('en', 'English', o.lang === 'en') + '</select></label>' +
      '<label class="ws-f">' + esc(S.versions) + '<select id="ws-versions">' + [1, 2, 3, 4].map(function (c) { return opt(c, String(c), o.versions === c); }).join('') + '</select></label>' +
      '<label class="ws-f ws-wide">' + esc(S.title) + '<input type="text" id="ws-title" maxlength="80" placeholder="' + esc(S.defTitle) + '"></label>' +
      '<div class="ws-f ws-wide ws-checks"><label class="tl-check"><input type="checkbox" id="ws-info"' + (o.info ? ' checked' : '') + '> ' + esc(S.info) + '</label><label class="tl-check"><input type="checkbox" id="ws-key"' + (o.key ? ' checked' : '') + '> ' + esc(S.key) + '</label><label class="tl-check"><input type="checkbox" id="ws-nice"' + (o.nice ? ' checked' : '') + '> ' + esc(S.nice) + '</label></div>' +
      '<div class="ws-f ws-wide"><span>' + esc(S.seed) + '</span><span class="ws-seed"><input type="number" id="ws-seed" min="1" max="999999999" value="' + o.seed + '"><button type="button" class="btn btn-outline btn-sm" id="ws-again">' + esc(S.again) + '</button></span><small class="tl-help">' + esc(S.seedHelp) + '</small></div>' +
      '</div><p class="tl-msg" id="ws-msg" role="status"></p></form>' +
      '<section class="ws-view" aria-label="' + esc(S.preview) + '"><div id="ws-paper"></div></section></div>';
    var $ = function (id) { return d.getElementById(id); };
    $('ws-title').value = o.title || '';
    function topics() { return E.TOPICS.filter(function (t) { return !o.grade || (o.grade >= t.grades[0] && o.grade <= t.grades[1]); }); }
    function fillTopic() {
      var list = topics(); if (!list.some(function (t) { return t.id === o.topic; })) o.topic = list[0].id;
      $('ws-topic').innerHTML = list.map(function (t) { return opt(t.id, E.NAMES[vi ? 'vi' : 'en'][t.id], t.id === o.topic); }).join('');
      var tp = E.topic(o.topic), kinds = tp.kinds.length > 1 ? ['mix'].concat(tp.kinds) : tp.kinds;
      if (kinds.indexOf(o.kind) < 0) o.kind = kinds[0];
      $('ws-kind').innerHTML = kinds.map(function (k) { return opt(k, E.kindName(o.topic, k, vi ? 'vi' : 'en'), k === o.kind); }).join('');
      $('ws-range-f').hidden = !tp.range;
      app.querySelectorAll('#ws-level button').forEach(function (b) { b.setAttribute('aria-pressed', Number(b.getAttribute('data-l')) === o.level); });
    }
    function read() {
      o.grade = Number($('ws-grade').value) || 0; o.topic = $('ws-topic').value || o.topic; o.kind = $('ws-kind').value || o.kind;
      o.count = Math.max(1, Math.min(60, Math.floor(Number($('ws-count').value) || 20))); o.max = Number($('ws-max').value) || 20;
      o.cols = Number($('ws-cols').value) || 2; o.space = Number($('ws-space').value) || 0; o.lang = $('ws-lang').value; o.versions = Number($('ws-versions').value) || 1;
      o.title = $('ws-title').value.trim(); o.info = $('ws-info').checked; o.key = $('ws-key').checked; o.nice = $('ws-nice').checked;
      o.seed = Math.max(1, Math.min(999999999, Math.floor(Number($('ws-seed').value) || 1)));
    }
    function html(q) {   // text with $…$ -> HTML with <span class="tex"> for the paper module
      return String(q).split('$').map(function (x, i) { return i % 2 ? '<span class="tex">' + esc(x) + '</span>' : esc(x); }).join('');
    }
    var SPACE = [0, 14, 26, 42];
    function docs() {
      var lang = o.lang, W = P[lang], tp = E.topic(o.topic), out = [], title = o.title || (lang === 'vi' ? 'Phiếu bài tập' : 'Maths worksheet');
      var sub = E.NAMES[lang][o.topic] + (tp.kinds.length > 1 ? ' · ' + E.kindName(o.topic, o.kind, lang) : '') + ' · ' + W.levels[o.level - 1];
      var keys = [];
      for (var v = 0; v < o.versions; v++) {
        var qs = E.set({ topic: o.topic, kind: o.kind, level: o.level, max: tp.range ? o.max : 0, nice: o.nice, lang: lang }, o.count, o.seed + v * 7919);
        var label = o.versions > 1 ? W.ver + ' ' + (101 + v) : '';
        var b = ['<header class="tq-head ws-h"><h2>' + esc(title) + '</h2><p>' + esc(sub) + (label ? ' · <b>' + esc(label) + '</b>' : '') + '</p></header>'];
        if (o.info) b.push('<p class="ws-info"><span>' + W.name + ': ' + '<i></i></span><span>' + W.cls + ': <i></i></span><span>' + W.date + ': <i></i></span></p>');
        b.push('<p class="ws-ins">' + esc(E.instruction(o.topic, o.kind, lang)) + '</p>');
        var sentence = qs.some(function (q) { return q.q.charAt(0) !== '$'; }), cols = sentence ? Math.min(o.cols, 2) : o.cols;
        for (var i = 0; i < qs.length; i += cols) {
          b.push('<div class="ws-row" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))">' + qs.slice(i, i + cols).map(function (q, j) {
            var body = q.q.indexOf('= \\,?$') > 0 ? html(q.q.replace(' = \\,?$', ' =$')) + ' <span class="ws-line"></span>' : html(q.q);
            return '<div class="ws-q" style="min-height:' + (SPACE[o.space] ? SPACE[o.space] + 'mm' : 'auto') + '"><b>' + (i + j + 1) + ')</b> ' + body + '</div>';
          }).join('') + '</div>');
        }
        out.push({ blocks: b, label: label || title });
        keys.push({ label: label, qs: qs });
      }
      if (o.key) keys.forEach(function (k) {
        var b = ['<header class="tq-head ws-h"><h2>' + esc(W.key) + '</h2><p>' + esc(title) + (k.label ? ' · <b>' + esc(k.label) + '</b>' : '') + '</p></header>'];
        var kc = k.qs.some(function (q) { return q.ans.length > 18; }) ? 2 : 4;   // long answers (two solutions) get wider columns
        for (var i = 0; i < k.qs.length; i += kc) b.push('<div class="ws-row" style="grid-template-columns:repeat(' + kc + ',minmax(0,1fr))">' + k.qs.slice(i, i + kc).map(function (q, j) { return '<div class="ws-q"><b>' + (i + j + 1) + ')</b> <span class="tex">' + esc(q.ans) + '</span></div>'; }).join('') + '</div>');
        out.push({ blocks: b, label: W.key + (k.label ? ' · ' + k.label : ''), key: true });
      });
      return { docs: out, title: title, first: keys[0] };
    }
    var timer = 0;
    function build() {
      read(); fillTopic();
      store.set('opts', o);
      var r = docs(), n = r.first.qs.length, uniq = {}; r.first.qs.forEach(function (q) { uniq[q.key] = 1; });
      var dup = n - Object.keys(uniq).length;
      $('ws-msg').textContent = dup > 0 ? S.few(n - dup, n) : '';
      var box = $('ws-paper'); box.innerHTML = '';
      var paper = root.lmPaper.make({ docs: r.docs, file: 'lemonmath-' + S.file + '-' + o.seed, title: r.title });
      box.appendChild(paper.el);
    }
    function soon() { clearTimeout(timer); timer = setTimeout(build, 350); }
    app.querySelector('.ws-set').addEventListener('change', function (e) { if (e.target.id === 'ws-grade') { read(); fillTopic(); } else if (e.target.id === 'ws-topic') { o.topic = e.target.value; o.kind = 'mix'; fillTopic(); } soon(); });
    app.querySelector('.ws-set').addEventListener('input', function (e) { if (e.target.matches('input[type=text], input[type=number]')) soon(); });
    app.querySelector('.ws-set').addEventListener('submit', function (e) { e.preventDefault(); build(); });
    $('ws-level').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; o.level = Number(b.getAttribute('data-l')); fillTopic(); if (E.topic(o.topic).range) { $('ws-max').value = String([20, 100, 1000][o.level - 1]); } soon(); };
    $('ws-again').onclick = function () { $('ws-seed').value = String(1000 + L.randInt(900000)); build(); };
    fillTopic(); build();
  });
})(window);
