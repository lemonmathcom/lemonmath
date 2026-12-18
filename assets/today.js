/* Lemonmath · "Hôm nay học gì?" on a grade page (Đợt 1, 16/12/2026).
 * At most three steps for this grade, worked out in the browser from the journal site.js keeps (window.lmJournal),
 * with the same rules as the "Hành trình học" page: a lesson whose latest test is under 8 points comes back after 1, 3,
 * then 7 days; a lesson ticked as done 1, 3 or 7 days ago (and not tested since) is worth a quick review; then the next
 * lesson after the last one touched; then practice on that lesson's chapter. The lesson list is the page's own side menu. */
(function () {
  'use strict';
  var d = document, box = d.getElementById('hom-nay'), J = window.lmJournal;
  if (!box || !J) return;
  var vi = d.documentElement.lang === 'vi';
  var T = JSON.parse(box.getAttribute('data-t') || '{}');
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(x) { var t = (Math.round(x * 10) / 10).toString(); return vi ? t.replace('.', ',') : t; }
  function fill(s, x) { return String(s || '').replace('{x}', x); }

  // the lessons of this grade, in order, from the side menu
  var lessons = [], idx = Object.create(null);
  $$('#nav .nav-ch').forEach(function (ch) {
    var sum = ch.querySelector('summary'), num = sum.querySelector('.nav-num'), name = sum.textContent.replace(num ? num.textContent : '', '').trim();
    $$('a[data-lesson]', ch).forEach(function (a) {
      var href = a.getAttribute('href'), x = { id: a.getAttribute('data-lesson'), href: href, title: a.querySelector('.nav-title').textContent, ch: href.split('/')[0], chName: name, i: lessons.length };
      lessons.push(x); idx[x.id] = x;
    });
  });
  if (!lessons.length) return;

  var plan = window.lmPlan.schedule(lessons, J.doc(), Date.now()), steps = [];
  var last = plan.last, nx = plan.next, due = plan.review, allDone = plan.allDone;
  function card(icon, label, title, why, url) {
    return '<a class="jr-step" href="' + esc(url) + '"><span class="jr-ico" aria-hidden="true">' + icon + '</span><span class="jr-st"><small>' + esc(label) + '</small><b>' + esc(title) + '</b><span>' + esc(why) + '</span></span><span class="jr-go" aria-hidden="true">→</span></a>';
  }
  if (due) {
    var x = idx[due.id];
    steps.push(card('🔁', T.review, x.title, due.ago ? (due.ago === 1 ? T.whyFresh1 : fill(T.whyFresh, due.ago)) : fill(T.whyReview, fmt(due.s)), x.href + '#on-tap'));
  }
  if (nx) { steps.push(card(last ? '📘' : '🚀', last ? T.next : T.start, nx.title, last ? nx.chName : T.whyStart, nx.href)); }
  // 3. practice on the chapter in hand
  var chOf = nx || last, practice = box.getAttribute('data-practice');
  if (chOf && practice && (last || nx)) steps.push(card('🎯', T.practise, chOf.chName, fill(T.whyPractise, chOf.chName), practice + '&chapter=' + encodeURIComponent(chOf.ch)));

  // Gọn nút (18/12/2026): "Đổi người học" only when this device has two learners or more (the home page card adds learners)
  var me = window.lmMe && window.lmMe.list().length > 1 ? window.lmMe.cur() : null;
  var html = '<div class="today-head"><h2 id="hom-nay-h">📅 ' + esc(T.h) + '</h2>' +
    (me ? '<button type="button" class="today-who" aria-label="' + esc(T.who) + '"><span aria-hidden="true">' + esc(me.av || '🍋') + '</span> ' + esc(me.name || T.who) + ' <span aria-hidden="true">⇄</span></button>' : '') + '</div>';
  if (allDone) html += '<p class="jr-done">🏆 ' + esc(T.allDone) + '</p>';
  html += '<div class="jr-steps">' + steps.join('') + '</div>';
  if (!last) html += '<p class="tool-mini">' + esc(T.empty) + '</p>';
  var doc = J.doc(), whoText = T.young ? 'em' : 'bạn';
  doc.effort = J.read('lm-effort', {});
  var week = window.lmPlan.week(doc, Date.now()), parts = [];
  function add(n, icon, vn, en) {
    if (n) parts.push(icon + ' ' + n + ' ' + (vi ? vn : en.replace('(s)', n === 1 ? '' : 's')));
  }
  add(week.days, '🗓', 'ngày học', 'study day(s)');
  add(week.completed.length, '✅', 'bài xong', 'lesson(s) finished');
  add(week.hint, '💡', 'câu đúng sau gợi ý', 'correct after hints');
  add(week.improved, '↗', 'lần tăng điểm', 'improved score(s)');
  var line = parts.length ? (vi ? 'Tuần này của ' + whoText + ' · ' : 'Your week · ') + parts.join(' · ') :
    (vi ? 'Tuần mới bắt đầu rồi, ' + whoText + ' học một bài là đã có ngày đầu tiên!' : 'A fresh week! One lesson gives you your first study day.');
  html += '<a class="week-link" href="' + esc(box.dataset.journey) + '#jr-week">' + esc(line) + '</a>';
  box.innerHTML = html;
  box.hidden = false;
  if (!last && !(doc.log || []).length && !Object.keys(doc.done).length) window.lmSay(box.querySelector('.tool-mini'));
  var who = box.querySelector('.today-who');
  if (who) who.addEventListener('click', function () { window.lmMe.open(who); });
  if (location.hash === '#hom-nay') box.scrollIntoView({ block: 'start' });
})();
