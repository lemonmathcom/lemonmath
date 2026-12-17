'use strict';

(() => {
  const vi = document.documentElement.lang.startsWith('vi');
  const number = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-US', { maximumFractionDigits: 2 });

  function result(id, n) {
    if (id === 'boats') {
      const boats = Math.ceil(n / 4);
      return vi ? `${n} bạn → ${boats} thuyền, còn ${boats * 4 - n} chỗ trống`
        : `${n} friends → ${boats} boats, ${boats * 4 - n} empty seat${boats * 4 - n === 1 ? '' : 's'}`;
    }
    if (id === 'price') return `+${n}% → ${number.format(400000 + 4000 * n)} đồng`;
    let distinct = 1;
    for (let i = 1; i < n; i++) distinct *= (365 - i) / 365;
    const pairs = n * (n - 1) / 2;
    const chance = number.format(100 * (1 - distinct));
    return vi ? `${n} bạn · ${pairs} cặp → ${chance}% có trùng sinh nhật`
      : `${n} students · ${pairs} pairs → ${chance}% chance of a match`;
  }

  for (const card of document.querySelectorAll('.wm-card')) {
    const group = card.querySelector('.wm-options');
    const buttons = [...group.querySelectorAll('button')];
    const details = card.querySelector('details');
    const response = card.querySelector('.wm-response');
    const slider = card.querySelector('input');
    const update = () => {
      card.querySelector('output').value = result(card.id, slider.valueAsNumber);
    };
    slider.addEventListener('input', update);
    update();
    card.querySelector('.wm-lab').hidden = false;
    details.open = false;
    details.hidden = true;
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
      const correct = i === Number(group.dataset.answer);
      response.textContent = (correct ? '✓ ' : (vi ? 'Thử lại nhé. ' : 'Try again. ')) + button.dataset.feedback;
      details.hidden = false;
      details.open = true;
    }));
  }
  document.querySelector('.wm').classList.add('wm-interactive');
})();
