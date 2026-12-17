/* Vietnamese lesson experiments. Without JS every setting and solution remains readable. */
(function () {
  'use strict';
  document.querySelectorAll('.lm-demo').forEach(function (demo) {
    var english = demo.closest('[lang]').lang.indexOf('en') === 0;
    var choices = Array.from(demo.querySelectorAll('input[type=radio]'));
    var frames = Array.from(demo.querySelectorAll('.lm-frame'));
    var field = demo.querySelector('fieldset');
    var status = demo.querySelector('.lm-notice');
    var progress = 1;

    function showSteps(panel) {
      var steps = Array.from(panel.querySelectorAll('li'));
      steps.forEach(function (item, i) { item.hidden = i >= progress; });
      var next = panel.querySelector('.lm-next-step');
      next.hidden = progress >= steps.length;
      next.textContent = (english ? 'Show step ' : 'Xem bước ') + (progress + 1) + ' / ' + steps.length + ' →';
      panel.querySelector('.lm-start-over').hidden = progress === 1;
    }
    function update(announce) {
      var index = choices.findIndex(function (c) { return c.checked; });
      if (index < 0) index = 0;
      var previous = frames.find(function (frame) { return !frame.hidden; });
      var keep = previous && previous.querySelector('.lm-reason').open;
      frames.forEach(function (frame, i) { frame.hidden = i !== index; });
      var frame = frames[index];
      var reason = frame.querySelector('.lm-reason');
      reason.open = !!keep;
      showSteps(reason);
      if (announce) status.textContent = frame.querySelector('figcaption').textContent;
    }
    frames.forEach(function (frame) {
      var panel = frame.querySelector('.lm-reason');
      var next = document.createElement('button');
      var restart = document.createElement('button');
      next.type = restart.type = 'button';
      next.className = 'lm-next-step';
      restart.className = 'lm-start-over';
      restart.textContent = english ? 'Start again' : 'Làm lại từ đầu';
      panel.append(next, restart);
      next.addEventListener('click', function () {
        progress++;
        showSteps(panel);
        var step = panel.querySelectorAll('li')[progress-1];
        step.tabIndex = -1;
        step.focus({preventScroll:true});
        step.scrollIntoView({block:'nearest'});
      });
      restart.addEventListener('click', function () {
        progress = 1;
        showSteps(panel);
        panel.querySelector('summary').focus();
      });
    });
    field.hidden = false;
    field.addEventListener('change', function () { update(true); });
    update(false);
    window.addEventListener('pageshow', function () { update(false); });
    var printed;
    window.addEventListener('beforeprint', function () {
      if (printed) return;
      var active = frames.find(function (frame) { return !frame.hidden; });
      var reason = active.querySelector('.lm-reason');
      printed = { demo:demo.open, panel:reason, open:reason.open };
      demo.open = reason.open = true;
      reason.querySelectorAll('li').forEach(function (step) { step.hidden = false; });
    });
    window.addEventListener('afterprint', function () {
      if (!printed) return;
      demo.open = printed.demo;
      printed.panel.open = printed.open;
      showSteps(printed.panel);
      printed = null;
    });
  });
})();
