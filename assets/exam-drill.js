// Keep the written solution and numbered criteria usable without JavaScript.
(function () {
  'use strict';
  const drill = document.getElementById('practice-ab');
  if (!drill) return;
  const vi = document.documentElement.lang.startsWith('vi');
  function showReview(panel, missed, skipped) {
    panel.replaceChildren();
    panel.hidden = false;
    if (skipped) {
      const message = document.createElement('p');
      message.textContent = vi ? 'Còn câu bỏ trống. Hãy thử lại khi đủ thời gian. Câu bỏ trống không dùng để gợi ý bài ôn.' :
        'Some answers are blank. Try again when you have time. Blank answers do not count towards review suggestions.';
      panel.append(message);
    }
    const skills = new Map();
    for (const row of missed) {
      const mark = row.querySelector('[data-drill-skill]');
      if (mark && mark.dataset.reviewUrl) skills.set(mark.dataset.drillSkill, mark.dataset);
    }
    if (!skills.size) {
      if (!skipped) panel.textContent = vi ? 'Bạn đã hoàn thành lượt này. Bạn thử giải thích lại cách làm mà không nhìn lời giải nhé.' :
        'Round complete. Try explaining your method without looking at the solution.';
      return;
    }
    const heading = document.createElement('strong');
    heading.textContent = vi ? 'Gợi ý ôn lại' : 'Suggested review';
    const links = document.createElement('ul');
    for (const skill of skills.values()) {
      const li = document.createElement('li'), a = document.createElement('a');
      a.href = skill.reviewUrl;
      a.textContent = skill.reviewTitle;
      li.append(a);
      links.append(li);
    }
    panel.append(heading, links);
  }
  function makePanel(after) {
    const panel = document.createElement('div');
    panel.className = 'drill-review';
    panel.setAttribute('aria-live', 'polite');
    panel.hidden = true;
    after.after(panel);
    return panel;
  }
  drill.querySelectorAll('[data-quiz]').forEach(function (quiz) {
    const panel = makePanel(quiz.querySelector('.qz-submit').parentNode);
    document.addEventListener('lm-quiz-marked', function (event) {
      if (event.detail !== quiz) return;
      const rows = Array.from(quiz.querySelectorAll('.qz-item'));
      const attempted = rows.filter(row => row.dataset.type === 'sa' ?
        row.querySelector('input').value.trim() : row.querySelector('input:checked'));
      showReview(panel, attempted.filter(row => row.classList.contains('qz-no')), attempted.length < rows.length);
      if (attempted.length === rows.length) {
        if (roundB.contains(quiz)) finish();
        else suggestDate();
      }
    });
    quiz.querySelector('.qz-retry').addEventListener('click', function () {
      panel.hidden = true;
      panel.replaceChildren();
      if (!roundB.contains(quiz)) {
        note.hidden = true;
        drill.dispatchEvent(new Event('lm-review-reset'));
      }
    });
  });
  drill.querySelectorAll('.drill-mark ol').forEach(function (list) {
    const points = Array.from(list.children, function (item) {
      const label = document.createElement('label');
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.autocomplete = 'off';
      label.append(check, ...item.childNodes);
      item.appendChild(label);
      return check;
    });
    const result = document.createElement('output');
    result.setAttribute('aria-live', 'polite');
    const update = function () {
      result.textContent = (vi ? 'Điểm tự chấm ' : 'Your practice score ') +
        points.filter(p => p.checked).length + ' / ' + points.length;
    };
    list.after(result);
    const review = document.createElement('button');
    review.className = 'btn btn-outline';
    review.type = 'button';
    review.textContent = vi ? 'Gợi ý ôn các bước chưa tích' : 'Review unchecked steps';
    result.after(review);
    const panel = makePanel(review);
    const assess = function () {
      showReview(panel, points.filter(p => !p.checked).map(p => p.closest('li')), false);
      if (!roundB.contains(list)) suggestDate();
      else finish();
    };
    review.addEventListener('click', assess);
    list.addEventListener('change', function () { if (!panel.hidden) assess(); });
    list.addEventListener('change', update);
    update();
  });

  // Suggest a date on completion, without saving the learner's responses.
  const roundB = drill.querySelector('.drill-b');
  const note = document.createElement('p');
  note.dataset.suggestDate = '';
  note.setAttribute('role', 'status');
  note.hidden = true;
  roundB.before(note);
  function finish() {
    note.hidden = true;
    drill.dispatchEvent(new Event('lm-review-complete'));
  }
  function suggestDate() {
    const next = new Date();
    next.setDate(next.getDate() + 3);
    note.textContent = (vi ? 'Ngày gợi ý làm lượt B: ' : 'Suggested date for round B: ') +
      next.toLocaleDateString(vi ? 'vi-VN' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    note.hidden = false;
    drill.dispatchEvent(new Event('lm-review-offer'));
  }
  const first = drill.querySelector('.drill-mark ol');
  if (first) first.addEventListener('change', suggestDate, { once: true });
})();
