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
