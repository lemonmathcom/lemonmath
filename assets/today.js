/* Lemonmath · "Hôm nay học gì?" on a grade page (Đợt 1, 16/12/2026).
 * At most three steps for this grade, worked out in the browser from the journal site.js keeps (window.lmJournal),
 * with the same rules as the "Hành trình học" page: a lesson whose latest test is under 8 points comes back after 1, 3,
 * then 7 days; a lesson ticked as done 1, 3 or 7 days ago (and not tested since) is worth a quick review; then the next
 * lesson after the last one touched; then practice on that lesson's chapter. The lesson list is the page's own side menu. */
(function () {
  'use strict';
  var d = document, box = d.getElementById('hom-nay'), J = window.lmJournal;
  if (!box || !J) return;
  var vi = d.documentElement.lang === 'vi', DAY = 864e5, VN = 7 * 3600e3, PASS = 5, WEAK = 6.5, GOOD = 8;
  var T = JSON.parse(box.getAttribute('data-t') || '{}');
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(x) { var t = (Math.round(x * 10) / 10).toString(); return vi ? t.replace('.', ',') : t; }
  function dayKey(t) { return Math.floor((t + VN) / DAY); }
  function midnight(t) { return dayKey(t) * DAY - VN; }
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

  var doc = J.doc(), now = Date.now(), dn = doc.done || {}, per = Object.create(null), lastT = 0, last = null;
  (Array.isArray(doc.log) ? doc.log : []).forEach(function (e) {
    if (!e || !idx[e.l] || !(e.m > 0) || !(e.t > 0) || e.t > now + 6e4) return;
    var r = { t: e.t, s: Math.min(10, e.g / e.m * 10) };
    (per[e.l] = per[e.l] || []).push(r);
    if (e.t > lastT) { lastT = e.t; last = idx[e.l]; }
  });
  Object.keys(dn).forEach(function (id) { if (idx[id] && dn[id] > lastT && dn[id] <= now + 6e4) { lastT = dn[id]; last = idx[id]; } });
  Object.keys(per).forEach(function (k) { per[k].sort(function (a, b) { return a.t - b.t; }); });
  function best(id) { var p = per[id]; return p ? Math.max.apply(null, p.map(function (x) { return x.s; })) : null; }
  function isDone(id) { var b = best(id); return dn[id] > 0 || (b != null && b >= PASS); }

  var steps = [], used = Object.create(null);
  function card(icon, label, title, why, url) {
    return '<a class="jr-step" href="' + esc(url) + '"><span class="jr-ico" aria-hidden="true">' + icon + '</span><span class="jr-st"><small>' + esc(label) + '</small><b>' + esc(title) + '</b><span>' + esc(why) + '</span></span><span class="jr-go" aria-hidden="true">→</span></a>';
  }
  // 1. a review that is due (a low score), or else a lesson ticked 1, 3 or 7 days ago and not tested since
  var due = [];
  Object.keys(per).forEach(function (id) {
    var p = per[id], z = p[p.length - 1];
    if (z.s >= GOOD) return;
    var low = 0; for (var i = p.length - 1; i >= 0 && p[i].s < WEAK; i--) low++;
    var gap = z.s >= WEAK ? 7 : low <= 1 ? 1 : low === 2 ? 3 : 7;
    if (midnight(z.t) + gap * DAY <= now) due.push({ id: id, s: z.s, due: midnight(z.t) + gap * DAY });
  });
  due.sort(function (a, b) { return a.due - b.due || a.s - b.s; });
  if (due.length) {
    var r = idx[due[0].id]; used[r.id] = 1;
    steps.push(card('🔁', T.review, r.title, fill(T.whyReview, fmt(due[0].s)), r.href + '#on-tap'));
  } else {
    var fresh = lessons.filter(function (x) {
      var t = dn[x.id]; if (!(t > 1)) return false;
      var n = dayKey(now) - dayKey(t), p = per[x.id];
      return (n === 1 || n === 3 || n === 7) && !(p && p[p.length - 1].t > t);
    });
    if (fresh.length) { var f = fresh[0]; used[f.id] = 1; var ago = dayKey(now) - dayKey(dn[f.id]); steps.push(card('🔁', T.review, f.title, ago === 1 ? T.whyFresh1 : fill(T.whyFresh, ago), f.href + '#on-tap')); }
  }
  // 2. the next lesson after the last one touched (or the first lesson of the grade)
  var nx = null, allDone = false;
  if (!last) nx = lessons[0];
  else {
    var free = function (x) { return !isDone(x.id) && !used[x.id]; };
    for (var i = last.i + 1; i < lessons.length && !nx; i++) if (free(lessons[i])) nx = lessons[i];
    for (i = 0; i < last.i && !nx; i++) if (free(lessons[i])) nx = lessons[i];
    if (!nx) allDone = lessons.every(function (x) { return isDone(x.id); });
  }
  if (nx) { used[nx.id] = 1; steps.push(card(last ? '📘' : '🚀', last ? T.next : T.start, nx.title, last ? nx.chName : T.whyStart, nx.href)); }
  // 3. practice on the chapter in hand
  var chOf = nx || last, practice = box.getAttribute('data-practice');
  if (chOf && practice && (last || nx)) steps.push(card('🎯', T.practise, chOf.chName, fill(T.whyPractise, chOf.chName), practice + '&chapter=' + encodeURIComponent(chOf.ch)));

  var me = window.lmMe ? window.lmMe.cur() : null;
  var html = '<div class="today-head"><h2 id="hom-nay-h">📅 ' + esc(T.h) + '</h2>' +
    (me ? '<button type="button" class="today-who" aria-label="' + esc(T.who) + '"><span aria-hidden="true">' + esc(me.av || '🍋') + '</span> ' + esc(me.name || T.who) + ' <span aria-hidden="true">⇄</span></button>' : '') + '</div>';
  if (allDone) html += '<p class="jr-done">🏆 ' + esc(T.allDone) + '</p>';
  html += '<div class="jr-steps">' + steps.join('') + '</div>';
  if (!last) html += '<p class="tool-mini">' + esc(T.empty) + '</p>';
  html += '<p class="today-more"><a href="' + esc(box.getAttribute('data-journey')) + '">' + esc(T.all) + ' →</a></p>';
  box.innerHTML = html;
  box.hidden = false;
  var who = box.querySelector('.today-who');
  if (who) who.addEventListener('click', function () { window.lmMe.open(who); });
  if (location.hash === '#hom-nay') box.scrollIntoView({ block: 'start' });
})();
