(function () {
  'use strict';
  const app = document.getElementById('exam-diagnostic');
  if (!app) return;
  const form = app.querySelector('form');
  const report = app.querySelector('.dx-report');
  const picks = app.querySelector('.dx-picks');
  const sets = Array.from(form.querySelectorAll('[data-track]'));
  const vi = document.documentElement.lang.startsWith('vi');
  const all = () => Array.from(form.querySelectorAll('[data-track]:not([hidden]) fieldset'));
  const answer = row => row.querySelector('input:checked')?.value;
  const progress = () => {
    const rows = all();
    form.querySelector('output').textContent = (vi ? 'Đã làm ' : 'Answered ') +
      rows.filter(row => answer(row) !== undefined).length + ' / ' + rows.length;
  };
  function clear() {
    report.hidden = true;
    report.replaceChildren();
    form.querySelectorAll('fieldset').forEach(row => {
      row.removeAttribute('data-mark');
      const details = row.querySelector('details');
      details.open = false;
      details.hidden = true;
      details.querySelector('summary').textContent = vi ? 'Xem lời giải' : 'Solution';
    });
    progress();
  }
  picks.addEventListener('click', event => {
    const pick = event.target.closest('[data-pick]');
    if (!pick || pick.getAttribute('aria-pressed') === 'true') return;
    picks.querySelectorAll('button').forEach(btn => btn.setAttribute('aria-pressed', String(btn === pick)));
    sets.forEach(s => { s.hidden = pick.dataset.pick !== 'all' && s.dataset.track !== pick.dataset.pick; });
    clear();
  });
  form.addEventListener('change', () => report.hidden ? progress() : clear());
  form.addEventListener('reset', event => {
    event.preventDefault();
    all().forEach(row => row.querySelectorAll('input').forEach(radio => { radio.checked = false; }));
    clear();
    picks.querySelector('[aria-pressed="true"]').focus();
    picks.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    clear();
    const rows = all();
    const skills = new Map();
    let correct = 0, skipped = 0;
    for (const row of rows) {
      const selected = answer(row);
      if (selected === undefined) {
        skipped++;
        row.dataset.mark = 'blank';
        continue;
      }
      const ok = selected === row.dataset.correct;
      const solution = row.querySelector('details');
      solution.hidden = false;
      solution.open = !ok;
      solution.querySelector('summary').textContent = ok ?
        (vi ? 'Đúng · Xem cách giải' : 'Correct · Show solution') :
        (vi ? 'Chưa đúng · Xem cách giải' : 'Incorrect · Show solution');
      row.dataset.mark = ok ? 'right' : 'wrong';
      if (ok) correct++;
      else if (!skills.has(row.dataset.skill)) skills.set(row.dataset.skill, solution.querySelector('a'));
    }
    const heading = document.createElement('h2');
    heading.textContent = vi ? 'Kết quả luyện tập' : 'Practice results';
    const totals = document.createElement('p');
    totals.textContent = correct + (vi ? ' đúng · ' : ' correct · ') +
      (rows.length - correct - skipped) + (vi ? ' sai · ' : ' incorrect · ') + skipped + (vi ? ' bỏ trống' : ' blank');
    report.append(heading, totals);
    if (skills.size) {
      const title = document.createElement('strong');
      title.textContent = vi ? 'Gợi ý nên ôn' : 'Suggested review';
      const list = document.createElement('ul');
      for (const link of skills.values()) {
        const item = document.createElement('li');
        item.append(link.cloneNode(true));
        list.append(item);
      }
      report.append(title, list);
    }
    if (skipped) {
      const go = document.createElement('button');
      go.type = 'button';
      go.className = 'btn btn-outline';
      go.textContent = vi ? 'Làm tiếp câu bỏ trống' : 'Continue with the first blank';
      go.onclick = () => form.querySelector('[data-mark="blank"] input').focus();
      report.append(go);
    }
    report.hidden = false;
    report.focus();
    report.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  picks.hidden = form.querySelector('.dx-tools').hidden = form.querySelector('.dx-end').hidden = false;
  clear();
})();
