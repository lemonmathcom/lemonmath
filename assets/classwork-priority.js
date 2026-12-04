/* Shared deadline queue for the journey and the result of an assigned task. */
(function () {
  'use strict';
  var horizon = 48 * 60 * 60 * 1000;

  function prioritise(work, now, excludeCode) {
    var due = [], overdue = [], nextChange = Infinity;
    work.forEach(function (row) {
      if (!row || !/^[A-Z0-9]{6}$/.test(row.code || '') || row.code === excludeCode ||
          row.mode === 'free' || !Number.isFinite(row.close_at)) return;
      if (row.status === 'overdue') overdue.push(row);
      if (row.status !== 'pending' || row.close_at <= now) return;
      if (row.close_at <= now + horizon) {
        due.push(row);
        nextChange = Math.min(nextChange, row.close_at);
      } else nextChange = Math.min(nextChange, row.close_at - horizon);
    });
    due.sort(function (a, b) { return a.close_at - b.close_at; });
    overdue.sort(function (a, b) { return b.close_at - a.close_at; });
    return { due: due, overdue: overdue, nextChange: nextChange };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = prioritise;
  else window.lmClassworkPriority = prioritise;
})();
