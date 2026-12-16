/* Shared review schedule. Calendar days start at midnight in Vietnam. */
(function (root, make) {
  if (typeof module === 'object') module.exports = make();
  else root.lmPlan = make();
})(this, function () {
  'use strict';
  var DAY = 864e5, VN = 7 * 3600e3, PASS = 5, WEAK = 6.5, GOOD = 8;
  function dayKey(t) { return Math.floor((t + VN) / DAY); }
  function midnight(t) { return dayKey(t) * DAY - VN; }

  function valid(e, now) {
    return e && typeof e.l === 'string' && Number.isFinite(e.g) && e.g >= 0 &&
      Number.isFinite(e.m) && e.m > 0 && Number.isFinite(e.t) && e.t > 0 && e.t <= now + 60000;
  }
  function schedule(lessons, doc, now) {
    var idx = Object.create(null);
    lessons.forEach(function (x, i) { idx[x.id] = Object.assign({}, x, { i: i }); });
    doc = doc || {};
    var dn = Object.create(null);
    Object.keys(doc.done || {}).forEach(function (id) {
      var time = doc.done[id];
      if (idx[id] && Number.isFinite(time) && time > 0 && time <= now + 60000) dn[id] = time;
    });
    var used = Object.create(null), states = Object.create(null);
    var per = Object.create(null), lastT = 0, last = null;
    (Array.isArray(doc.log) ? doc.log : []).forEach(function (e) {
      if (!valid(e, now) || !idx[e.l]) return;
      var r = { t: e.t, s: Math.min(10, e.g / e.m * 10) };
      (per[e.l] = per[e.l] || []).push(r);
      if (e.t > lastT) { lastT = e.t; last = idx[e.l]; }
    });
    Object.keys(dn).forEach(function (id) { if (idx[id] && dn[id] > lastT && dn[id] <= now + 6e4) { lastT = dn[id]; last = idx[id]; } });
    Object.keys(per).forEach(function (k) { per[k].sort(function (a, b) { return a.t - b.t; }); });
    function best(id) { var p = per[id]; return p ? Math.max.apply(null, p.map(function (x) { return x.s; })) : null; }
    function isDone(id) { var b = best(id); return dn[id] > 0 || (b != null && b >= PASS); }

    var due = [];
    Object.keys(per).forEach(function (id) {
      var p = per[id], z = p[p.length - 1];
      if (z.s >= GOOD) return;
      var low = 0; for (var i = p.length - 1; i >= 0 && p[i].s < WEAK; i--) low++;
      var gap = z.s >= WEAK ? 7 : low <= 1 ? 1 : low === 2 ? 3 : 7;
      if (midnight(z.t) + gap * DAY <= now) due.push({ id: id, s: z.s, due: midnight(z.t) + gap * DAY });
    });
    due.sort(function (a, b) { return a.due - b.due || a.s - b.s; });

    due.forEach(function (r) { states[r.id] = { status: 'review', reason: 'score', due: r.due, s: r.s }; });
    var review = due[0];
    lessons.forEach(function (x) {
      var id = x.id, p = per[id], z = p && p[p.length - 1], ago = dayKey(now) - dayKey(dn[id]);
      if (states[id]) return;
      if (dn[id] > 1 && [1, 3, 7].indexOf(ago) >= 0 && !(z && z.t > dn[id])) {
        states[id] = { status: 'review', reason: 'tick', due: midnight(now), ago: ago };
        if (!review) review = { id: id, ago: ago };
      } else states[id] = { status: dn[id] || (z && z.s >= GOOD) ? 'done' : 'todo' };
    });
    if (review) used[review.id] = 1;
    // Preserve Today's original pass threshold (5) and cycling order.
    var nx = null, allDone = false;
    if (!last) nx = lessons[0];
    else {
      var free = function (x) { return !isDone(x.id) && !used[x.id]; };
      for (var i = last.i + 1; i < lessons.length && !nx; i++) if (free(lessons[i])) nx = lessons[i];
      for (i = 0; i < last.i && !nx; i++) if (free(lessons[i])) nx = lessons[i];
      if (!nx) allDone = lessons.every(function (x) { return isDone(x.id); });
    }

    var start = last ? last.i + 1 : 0;
    var current = lessons.slice(start).concat(lessons.slice(0, start)).find(function (x) {
      return states[x.id].status === 'todo';
    });
    if (doc.last && states[doc.last] && states[doc.last].status === 'todo') current = idx[doc.last];
    if (current) states[current.id].status = 'current';
    return { states: states, next: nx, last: last, review: review, allDone: allDone };
  }
  function states(lessons, doc, now) { return schedule(lessons, doc, now).states; }
  // lm-effort holds only the current ISO week and the number correct after hints.
  function week(doc, now) {
    doc = doc || {};
    var monday = dayKey(now) - (dayKey(now) + 3) % 7;
    var start = monday * DAY - VN, year = new Date((monday + 3) * DAY).getUTCFullYear();
    var w = year + '-W' + (1 + Math.floor((monday + 3 - Date.UTC(year, 0, 1) / DAY) / 7));
    var days = new Set(), previous = Object.create(null), improved = 0;
    var completed = Object.keys(doc.done || {}).filter(function (id) {
      var t = doc.done[id];
      if (!Number.isFinite(t) || t < start || t > now) return false;
      days.add(dayKey(t));
      return true;
    });
    (Array.isArray(doc.log) ? doc.log : []).filter(function (e) {
      return valid(e, now) && e.t <= now;
    }).sort(function (a, b) { return a.t - b.t; }).forEach(function (e) {
      var key = JSON.stringify([e.l, e.q, e.k]), score = e.g / e.m;
      if (e.t >= start) {
        days.add(dayKey(e.t));
        if (score > previous[key]) improved++;
      }
      previous[key] = score;
    });
    var n = doc.effort && doc.effort.w === w && doc.effort.hint;
    return { w: w, start: start, days: days.size, completed: completed, improved: improved,
      hint: Number.isSafeInteger(n) && n > 0 ? n : 0 };
  }
  return { schedule: schedule, states: states, week: week };
});
