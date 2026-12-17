/* Lemonmath · Mức thành thạo (mastery level) for each lesson, worked out in this browser from the learning journal (lm-log).
 * Nothing new is stored: the level is read again from the tests the student already did, so it follows the learning code
 * to other devices too.
 *   0 Chưa làm   1 Đã thử   2 Quen   3 Thạo   4 Vững
 * - First try: all right → Thạo, at least 3/4 right → Quen, otherwise Đã thử.
 * - Then each try with at least 3/4 right moves up one level (all right goes straight to Thạo). Under half right moves
 *   down one level, never below Đã thử.
 * - Vững: once at Thạo, pass the chapter test with at least 3/4 right. A chapter with no chapter test: pass the lesson
 *   test again with at least 3/4 right on a later day.
 * - Thạo and Vững slip one level after 45 days without any test on the lesson (a nudge to review, not a punishment).
 * Shows a small level line on lesson pages, and the level of each lesson plus "thạo x/y bài" on chapter pages.
 * Idea learned from Khan Academy's mastery levels (17/12/2026); Lemonmath's own rules, words and code.
 */
(function () {
  'use strict';
  var DAY = 864e5, STALE = 45 * DAY;
  /* level of one lesson. review: the path of its chapter test page ('' when the chapter has none). Pure: tested in tools/test. */
  function level(entries, id, review, now) {
    var rows = entries.filter(function (e) { return e && e.m > 0 && (e.l === id || (review && !e.l && e.p === review)); })
      .sort(function (a, b) { return a.t - b.t; });
    var lv = 0, at = 0, last = 0;
    rows.forEach(function (e) {
      var r = e.g / e.m, chapterTest = e.l !== id;
      if (chapterTest) {
        if (lv >= 3 && r >= 0.75 - 1e-9) lv = 4;
        else if (lv === 4 && r < 0.5) lv = 3;
        if (lv >= 1) last = Math.max(last, e.t);
        return;
      }
      last = Math.max(last, e.t);
      if (lv === 0) lv = r >= 1 - 1e-9 ? 3 : r >= 0.75 - 1e-9 ? 2 : 1;
      else if (r < 0.5) lv = Math.max(1, lv - 1);
      else if (r >= 0.75 - 1e-9) {
        if (lv === 3 && !review && e.t - at >= DAY) lv = 4;
        else if (lv < 3) lv = r >= 1 - 1e-9 ? 3 : lv + 1;
      }
      if (lv === 3 && !at) at = e.t;
      if (lv < 3) at = 0;
    });
    var stale = lv >= 3 && now - last > STALE;
    if (stale) lv--;
    return { lv: lv, stale: stale };
  }
  if (typeof document === 'undefined') { if (typeof module === 'object') module.exports = { level: level }; return; }
  var d = document, vi = /^vi/i.test(d.documentElement.lang || '');
  var NAMES = vi ? ['Chưa làm', 'Đã thử', 'Quen', 'Thạo', 'Vững'] : ['Not started', 'Attempted', 'Familiar', 'Proficient', 'Mastered'];
  var T = vi ? {
    label: 'Mức thành thạo', next: [
      'Làm các câu luyện trong bài để bắt đầu.',
      'Lần tới đúng từ 3/4 số câu là lên mức Quen.',
      'Đúng từ 3/4 số câu thêm một lần nữa là lên mức Thạo.',
      'Làm bài kiểm tra chương, đúng từ 3/4 là đạt mức Vững.',
      'Bạn đã vững bài này rồi. Thỉnh thoảng ôn lại để giữ mức nhé.'],
    later: 'Hôm khác làm lại bài này, đúng từ 3/4 là đạt mức Vững.',
    stale: 'Lâu rồi bạn chưa ôn bài này, làm lại vài câu để giữ mức nhé.',
    up: 'Bạn vừa lên mức ', chapter: function (a, b) { return 'Đã thạo ' + a + '/' + b + ' bài trong chương'; },
    how: 'Cách tính mức'
  } : {
    label: 'Mastery level', next: [
      'Try the practice questions in this lesson to start.',
      'Get at least 3/4 right next time to reach Familiar.',
      'Get at least 3/4 right once more to reach Proficient.',
      'Take the chapter test and get at least 3/4 right to reach Mastered.',
      'You have mastered this lesson. Review it now and then to keep it.'],
    later: 'Come back on another day and get at least 3/4 right to reach Mastered.',
    stale: 'It has been a while since you practised this lesson. A few questions will keep your level.',
    up: 'You just reached ', chapter: function (a, b) { return 'Proficient in ' + a + ' of ' + b + ' lessons in this chapter'; },
    how: 'How levels work'
  };

  function log() { var x = window.lmJournal ? window.lmJournal.read('lm-log', []) : []; return Array.isArray(x) ? x : []; }
  window.lmMastery = { level: level, names: NAMES };
  if (!window.lmJournal) return;

  function dots(lv) {
    var s = d.createElement('span'); s.className = 'ms-dots'; s.setAttribute('aria-hidden', 'true');
    for (var i = 1; i <= 4; i++) { var b = d.createElement('i'); if (i <= lv) b.className = 'on'; s.appendChild(b); }
    return s;
  }

  /* lesson page: one line above "Đánh dấu đã học" */
  var acts = d.querySelector('.lesson-actions[data-mastery]'), lesson = window.lmJournal.lesson;
  if (acts && lesson && d.querySelector('[data-quiz]')) {
    var box = d.createElement('div'), review = acts.getAttribute('data-review') || '', shown = -1;
    box.className = 'ms-box'; box.setAttribute('role', 'status');
    acts.parentNode.insertBefore(box, acts);
    var paint = function (fresh) {
      var m = level(log(), lesson, review, Date.now()), lv = m.lv;
      box.textContent = '';
      var head = d.createElement('p'); head.className = 'ms-head';
      var b = d.createElement('b'); b.textContent = T.label + ': ';
      var nm = d.createElement('span'); nm.className = 'ms-name ms-' + lv; nm.textContent = NAMES[lv];
      head.appendChild(b); head.appendChild(nm); head.appendChild(dots(lv));
      var next = d.createElement('p'); next.className = 'ms-next';
      next.textContent = (fresh && lv > shown && shown >= 0 ? T.up + NAMES[lv] + '! ' : '') +
        (m.stale ? T.stale : lv === 3 && !review ? T.later : T.next[lv]);
      box.appendChild(head); box.appendChild(next);
      shown = lv;
    };
    paint(false);
    d.addEventListener('lm-quiz-marked', function () { setTimeout(function () { paint(true); }, 0); });
  }

  /* chapter page: the level of each lesson in the path, and how many are at Thạo or above */
  var list = d.querySelector('ol.path[data-review]');
  if (list) {
    var all = log(), now = Date.now(), rv = list.getAttribute('data-review') || '', links = list.querySelectorAll('a[data-lesson]'), good = 0, any = false;
    links.forEach(function (a) {
      var m = level(all, a.getAttribute('data-lesson'), rv, now);
      if (m.lv >= 3) good++;
      if (m.lv) any = true;
      if (!m.lv) return;
      var tag = d.createElement('small'); tag.className = 'ms-tag ms-' + m.lv;
      tag.appendChild(dots(m.lv));
      tag.appendChild(d.createTextNode(' ' + NAMES[m.lv]));
      var meta = a.querySelector('.ll-meta') || a; meta.appendChild(tag);
    });
    if (any && links.length) {
      var sum = d.createElement('p'); sum.className = 'ms-chapter';
      sum.appendChild(dots(Math.round(good / links.length * 4)));
      sum.appendChild(d.createTextNode(' ' + T.chapter(good, links.length)));
      list.parentNode.insertBefore(sum, list);
    }
  }
})();
