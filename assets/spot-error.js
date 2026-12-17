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
  let active;
  function start(sheet) {
    active = sheet;
    sheets.forEach(s => { s.hidden = s !== active; });
    pick.value = sheet.dataset.grade;
    if (lang) lang.hash = pick.value;
    share.replaceChildren();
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
  const follow = () => start(sheets.find(s => s.dataset.grade === location.hash.slice(1)) || sheets[0]);
  window.addEventListener('hashchange', follow);
  pick.addEventListener('change', () => { location.hash = pick.value; });
  follow();
  root.classList.add('se-ready');
  root.querySelector('[data-print]').addEventListener('click', () => window.print());
  root.querySelector('[data-share]').addEventListener('click', async () => {
    const url = new URL(location.pathname, location.origin);
    url.hash = active.dataset.grade;
    try {
      await navigator.clipboard.writeText(url.href);
      if (url.hash === '#' + pick.value) share.textContent = t('Đã chép liên kết lớp ', 'Copied link for grade ') + pick.value.slice(1) + '.';
    } catch {
      if (url.hash !== '#' + pick.value) return;
      const field = document.createElement('input');
      field.readOnly = true;
      field.value = url.href;
      field.setAttribute('aria-label', t('Liên kết lớp', 'Grade link'));
      share.replaceChildren(t('Chọn và sao chép liên kết này.', 'Select and copy this link.'), field);
      field.select();
    }
  });
  root.addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b || !active.contains(b) || b.disabled) return;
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
