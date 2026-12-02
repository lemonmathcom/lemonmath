/* Lemonmath · Math Practice */
(function (root) {
  'use strict';
  if (!root.LMT || !root.LMPracticeBank) return;
  root.LMT.tool('math-practice', function (app, ctx) {
    root.LMPracticeBank(app, ctx, app.dataset.bank);
  });
})(window);
