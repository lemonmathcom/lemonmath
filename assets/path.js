/* One path per chapter, including the compact version on grade cards. */
(function () {
  'use strict';
  if (!window.lmJournal || !window.lmPlan) return;
  var vi = document.documentElement.lang === 'vi', T = vi ?
    { current: 'Đang học · Học tiếp', review: '🔁 Nên ôn hôm nay', done: '✓ Đã học', todo: 'Chưa học' } :
    { current: 'In progress · Continue', review: '🔁 Review today', done: '✓ Completed', todo: 'To do' };
  var doc = window.lmJournal.doc(), last, now = Date.now();
  try { last = JSON.parse(localStorage.getItem('lm-last')).u; } catch (_) {}
  document.querySelectorAll('#nav a[data-lesson]').forEach(function (a) {
    if (new URL(a.href).pathname === last) doc.last = a.dataset.lesson;
  });
  function states(ids) {
    return window.lmPlan.states(ids.map(function (id) { return { id: id }; }), doc, now);
  }
  var links = Array.from(document.querySelectorAll('.path a[data-lesson]'));
  var ready = document.querySelector('[data-ready]');
  if (ready) {
    var result = document.createElement('div');
    result.className = 'ready-result';
    result.setAttribute('role', 'status');
    ready.appendChild(result);
    ready.querySelector('.qz-retry').addEventListener('click', function () { result.textContent = ''; });
    document.addEventListener('lm-quiz-marked', function (ev) {
      if (ev.detail !== ready) return;
      var missed = Array.from(ready.querySelectorAll('.qz-item')).filter(function (it) {
        var answer = it.querySelector('input:checked');
        return !answer || answer.value !== it.dataset.key;
      });
      var pass = missed.length <= 1;
      result.textContent = pass ? (vi ? 'Bạn đã sẵn sàng! Bắt đầu bài 1 nhé.' : 'You’re ready! Let’s start lesson 1.') :
        (vi ? 'Dành khoảng 15 phút ôn lại những bài này, bạn sẽ vào chương mới nhẹ nhàng hơn nhiều.' : 'Take about 15 minutes to revisit these lessons for an easier start.');
      var seen = new Set();
      (pass ? [links[0]] : missed.map(function (it) { return it.querySelector('.qz-expl a:last-of-type'); })).forEach(function (a) {
        if (!a || seen.has(a.href)) return;
        seen.add(a.href);
        var link = document.createElement('a');
        link.href = a.href;
        link.textContent = pass ? (vi ? 'Học bài 1' : 'Start lesson 1') : a.textContent;
        result.appendChild(link);
      });
      result.scrollIntoView({ block: 'nearest' });
    });
  }
  var path = states(links.map(function (a) { return a.dataset.lesson; }));
  links.forEach(function (a) {
    var st = path[a.dataset.lesson].status;
    a.parentNode.dataset.state = st;
    if (st === 'todo') return;
    var label = document.createElement('small');
    label.className = 'path-label';
    label.textContent = T[st];
    a.querySelector('.ll-title').appendChild(label);
    if (st === 'current') a.setAttribute('aria-current', 'step');
  });
  document.querySelectorAll('.ccard[data-lessons]').forEach(function (card) {
    var ids = card.dataset.lessons.split(','), bar = card.querySelector('.bar');
    if (!bar || ids.length > 12) return;
    var dots = document.createElement('div'), map = states(ids);
    dots.className = 'path-dots';
    ids.forEach(function (id, i) {
      var dot = document.createElement('i'), st = map[id].status;
      dot.dataset.state = st;
      dot.setAttribute('role', 'img');
      dot.setAttribute('aria-label', (i + 1) + ' ' + T[st]);
      dot.title = T[st];
      dots.appendChild(dot);
    });
    bar.replaceWith(dots);
  });
})();
