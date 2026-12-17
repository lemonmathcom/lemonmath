(() => {
  'use strict';
  const root = document.querySelector('.spot');
  if (!root) return;
  const vi = document.documentElement.lang === 'vi';
  const t = (v, e) => vi ? v : e;
  const sheets = [...root.querySelectorAll('.se-sheet')];
  const pick = root.querySelector('select');
  const share = root.querySelector('.se-share');
  const lang = document.querySelector('a.lang-btn');
  const topics = root.querySelector('[data-topics]');
  const extra = root.querySelector('[data-extra]');
  const status = root.querySelector('[data-loading]');
  const retryLoad = root.querySelector('[data-reload]');
  const shareButton = root.querySelector('[data-share]');
  const printButton = root.querySelector('[data-print]');
  const packs = new Map();
  let active, request = 0;
  const allSheets = () => sheets.concat([...extra.children]);
  function hideAll() {
    allSheets().forEach(s => { s.hidden = true; });
    share.replaceChildren();
    status.hidden = retryLoad.hidden = true;
    shareButton.disabled = printButton.disabled = true;
    active = null;
  }
  function start(sheet) {
    hideAll();
    active = sheet;
    active.hidden = false;
    shareButton.disabled = printButton.disabled = false;
    sheet.querySelector('[data-next]').hidden = topics.selectedIndex === topics.length - 1;
    sheet.querySelectorAll('.se-round').forEach((round, i) => {
      round.hidden = i !== 0;
      round.querySelector('.se-note').textContent = '';
      round.querySelector('.se-solution').hidden = true;
      // The solution lines must keep their order. Only vary the alternatives.
      if (i > 0) {
        const group = round.querySelector('.se-options');
        const list = [...group.children];
        while (list.length) group.append(list.splice(Math.floor(Math.random() * list.length), 1)[0]);
      }
      round.querySelectorAll('button').forEach(b => {
        b.disabled = false;
        b.removeAttribute('data-mark');
        b.querySelector('.se-flag')?.remove();
      });
    });
    sheet.querySelector('.se-result').hidden = true;
  }
  async function follow() {
    const version = ++request;
    const hash = location.hash.slice(1);
    const grade = hash.split('-')[0];
    const pilot = sheets.find(s => s.dataset.grade === grade) || sheets[0];
    pick.value = pilot.dataset.grade;
    if (topics.dataset.grade !== pick.value) {
      topics.replaceChildren(root.querySelector('template[data-index="' + pick.value + '"]').content.cloneNode(true));
      topics.dataset.grade = pick.value;
    }
    topics.value = [...topics.options].some(o => o.value === hash) ? hash : pilot.dataset.topic;
    if (lang) lang.hash = topics.value;
    if (topics.value === pilot.dataset.topic) return start(pilot);
    hideAll();
    status.textContent = t('Đang tải chủ đề…','Loading topic…');
    status.hidden = false;
    const file = pick.selectedOptions[0].dataset.pack;
    try {
      if (!packs.has(file)) {
        packs.set(file, fetch(file).then(r => {
          if (!r.ok) throw Error();
          return r.json();
        }).then(html => {
          // Only read the static, escaped chapter markup emitted by the site build.
          const tpl = document.createElement('template');
          tpl.innerHTML = html;
          const rows = [...tpl.content.querySelectorAll('section.se-sheet[data-topic]')];
          if (!rows.length) throw Error();
          return rows;
        }).catch(error => { packs.delete(file); throw error; }));
      }
      const rows = await packs.get(file);
      if (version !== request) return;
      const sheet = rows.find(s => s.dataset.topic === topics.value);
      if (!sheet) throw Error();
      extra.replaceChildren(sheet);
      start(sheet);
    } catch {
      if (version !== request) return;
      status.textContent = t('Chưa tải được chủ đề. Kiểm tra kết nối rồi thử lại.', 'Could not load this topic. Check your connection and try again.');
      retryLoad.hidden = false;
    }
  }
  window.addEventListener('hashchange', follow);
  retryLoad.addEventListener('click', follow);
  pick.addEventListener('change', () => { location.hash = pick.value; });
  topics.addEventListener('change', () => { location.hash = topics.value; });
  follow();
  root.classList.add('se-ready');
  root.querySelector('[data-print]').addEventListener('click', () => window.print());
  root.querySelector('[data-share]').addEventListener('click', async () => {
    const url = new URL(location.pathname, location.origin);
    url.hash = active.dataset.topic;
    try {
      await navigator.clipboard.writeText(url.href);
      if (url.hash === '#' + topics.value) share.textContent = t('Đã chép liên kết chủ đề.', 'Topic link copied.');
    } catch {
      if (url.hash !== '#' + topics.value) return;
      const field = document.createElement('input');
      field.readOnly = true;
      field.value = url.href;
      field.setAttribute('aria-label', t('Liên kết chủ đề', 'Topic link'));
      share.replaceChildren(t('Chọn và sao chép liên kết này.', 'Select and copy this link.'), field);
      field.select();
    }
  });
  root.addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b || !active?.contains(b) || b.disabled) return;
    if (b.hasAttribute('data-next')) {
      const next = topics.options[topics.selectedIndex + 1];
      if (next) { location.hash = next.value; topics.focus(); }
      return;
    }
    if (b.hasAttribute('data-reset')) {
      start(active);
      active.querySelector('h3').focus();
      return;
    }
    const round = b.closest('.se-round');
    if (!round || round.hidden) return;
    const note = round.querySelector('.se-note');
    const stage = Number(round.dataset.round);
    const buttons = [...round.querySelectorAll('button')];
    const ok = b.hasAttribute('data-key');
    b.dataset.mark = ok ? 'yes' : 'no';
    if (!ok) {
      b.disabled = true;
      const key = buttons.findIndex(x => x.hasAttribute('data-key'));
      note.textContent = stage === 0 ? (buttons.indexOf(b) < key ?
        t('Dòng này vẫn đúng. Thử kiểm tra bước sau nhé.', 'This line is correct. Check what happens next.') :
        t('Có một lỗi trước dòng này. Em xem lại từ đầu nhé.', 'An earlier line already has a mistake. Check from the top.')) :
        stage === 1 ? t('Thử kiểm tra lý do đó với dữ kiện của đề.', 'Test that reason against the given facts.') :
        t('Chưa đúng. Tính lại trên giấy rồi chọn lần nữa nhé.', 'Not quite. Work it out on paper and try again.');
      buttons.find(x => !x.disabled)?.focus({preventScroll:true});
      return;
    }
    buttons.forEach(x => { x.disabled = true; });
    if (stage === 0) {
      const flag = document.createElement('span');
      flag.className = 'se-flag';
      flag.textContent = t('Sai từ đây', 'First error');
      b.append(flag);
    }
    note.textContent = stage === 0 ? t('Em đã tìm ra dòng sai đầu tiên.', 'You found the first incorrect line.') : t('Đúng rồi!', 'Correct!');
    round.querySelector('.se-solution').hidden = false;
    const next = round.nextElementSibling;
    if (stage === 2) {
      const retry = [...active.querySelectorAll('.se-round')].filter(r => r.querySelector('[data-mark="no"]'))
        .map(r => Number(r.dataset.round) + 1);
      next.querySelector('[data-record]').textContent = retry.length ?
        t('Trong lượt này, em đã thử lại ở phần ', 'In this round, you retried part ') + retry.join(', ') + '.' :
        t('Em chọn đúng cả ba phần ngay lần đầu trong lượt này.', 'You chose correctly on the first try in all three parts of this round.');
    }
    next.hidden = false;
    next.querySelector('h3').focus({preventScroll:true});
    note.scrollIntoView({block:'start'});
  });
})();
