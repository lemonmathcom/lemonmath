(function () {
  'use strict';
  const key = 'lm-exam-dates-v1';
  const ids = ['sat-overview', 'v-act-huong-dan', 'apcalc-frq-strategies'];
  const pad = n => String(n).padStart(2, '0');
  function day(date, offset = 0) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset, 12);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function read(raw, now) {
    const dates = {};
    let data;
    try { data = JSON.parse(raw); } catch { return dates; }
    for (const id of ids) {
      const value = data?.[id];
      if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) continue;
      if (day(new Date(value + 'T12:00:00')) !== value) continue;
      if (value >= day(now, -30) && value <= day(now, 3)) dates[id] = value;
    }
    return dates;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { day, read };
    return;
  }
  const vi = document.documentElement.lang.startsWith('vi');
  const drill = document.getElementById('practice-ab');
  const hub = document.querySelector('[data-exam-hub]');
  if (!drill && !hub) return;
  const currentId = drill?.dataset.examId;
  const note = document.createElement('div');
  note.className = 'exam-reminders no-print';
  note.setAttribute('aria-live', 'polite');
  if (drill) drill.querySelector('.drill-b').before(note);
  else hub.querySelector('.level-head').after(note);

  const button = (label, action) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn-outline';
    b.textContent = label;
    b.addEventListener('click', action);
    return b;
  };
  const unavailable = () => {
    note.textContent = vi ? 'Trình duyệt không lưu được lịch. Bạn vẫn có thể làm lượt B bất cứ lúc nào.' :
      'This browser could not save your reminder. Round B is always available.';
  };
  function save(dates) {
    if (Object.keys(dates).length) localStorage.setItem(key, JSON.stringify(dates));
    else localStorage.removeItem(key);
  }
  function change(id, date) {
    try {
      const dates = read(localStorage.getItem(key), new Date());
      if (date) dates[id] = date;
      else delete dates[id];
      save(dates);
      offered = false;
      paint();
      if (!date) note.append(document.createTextNode(vi ? 'Đã xóa lịch nhắc.' : 'Reminder removed.'));
    } catch { unavailable(); }
  }
  let offered = false;
  function paint() {
    note.replaceChildren();
    const now = new Date();
    let dates;
    try {
      const raw = localStorage.getItem(key);
      dates = read(raw, now);
      if (raw && JSON.stringify(dates) !== raw) save(dates);
    } catch {
      if (offered) unavailable();
      return;
    }
    for (const id of ids) {
      if (!dates[id] || (drill && currentId !== id)) continue;
      const source = hub?.querySelector('[data-round="' + id + '"]');
      const suggestion = drill?.querySelector('[data-suggest-date]');
      if (suggestion) suggestion.hidden = true;
      const text = new Date(dates[id] + 'T12:00:00').toLocaleDateString(vi ? 'vi-VN' : 'en-GB');
      const row = document.createElement('p');
      row.dataset.due = dates[id] <= day(now) ? 'yes' : 'no';
      const name = source ? source.dataset.name + ' · ' : '';
      const link = document.createElement('a');
      link.href = (source ? source.href.split('#')[0] : '') + '#practice-b';
      link.className = 'btn';
      link.textContent = name + (row.dataset.due === 'yes' ? (vi ? 'Đến lúc làm lượt B' : 'Round B is due') :
        (vi ? 'Lượt B ngày ' : 'Round B on ') + text);
      const clear = button(vi ? 'Xóa nhắc' : 'Remove', () => change(id, null));
      clear.setAttribute('aria-label', name + clear.textContent);
      row.append(link, ' ', clear);
      note.append(row);
    }
    if (offered && ids.includes(currentId) && !dates[currentId]) {
      const invite = button(vi ? 'Nhắc ôn sau 3 ngày' : 'Remind me in 3 days', () => change(currentId, day(new Date(), 3)));
      const info = document.createElement('p');
      info.textContent = vi ? 'Chỉ lưu ngày hẹn trên máy này. Lời nhắc hiện khi bạn mở lại trang Ôn thi hoặc bài này.' :
        'Only the due date is saved on this device. Return to Exams or this lesson to see your reminder.';
      note.append(invite, info);
    }
  }
  function openRound() {
    if (drill && location.hash === '#practice-b') {
      const b = drill.querySelector('.drill-b');
      b.open = true;
      b.scrollIntoView({ block: 'start' });
    }
  }
  drill?.addEventListener('lm-review-offer', () => { offered = true; paint(); });
  drill?.addEventListener('lm-review-reset', () => { offered = false; paint(); });
  drill?.addEventListener('lm-review-complete', () => {
    offered = false;
    try {
      const dates = read(localStorage.getItem(key), new Date());
      if (dates[currentId]) change(currentId, null);
      else paint();
    } catch { paint(); }
  });
  window.addEventListener('hashchange', openRound);
  window.addEventListener('storage', e => { if (!e.key || e.key === key || e.key === 'lm-prof-cur') { offered = false; paint(); } });
  window.addEventListener('pageshow', paint);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) paint(); });
  paint();
  openRound();
  // Web fonts and formulas above a deep link can move the open round. Leave
  // the page alone if the learner has already started interacting with it.
  if (drill && location.hash === '#practice-b') {
    let touched = false;
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    const stop = () => { touched = true; };
    for (const type of events) window.addEventListener(type, stop, { passive: true });
    window.addEventListener('load', async () => {
      if (document.fonts) await document.fonts.ready;
      for (const type of events) window.removeEventListener(type, stop);
      if (touched || location.hash !== '#practice-b') return;
      const box = drill.querySelector('.drill-b');
      const offset = innerWidth <= 720 ? 180 : 130;
      window.scrollBy({ top: box.getBoundingClientRect().top - offset, behavior: 'instant' });
    }, { once: true });
  }
})();
