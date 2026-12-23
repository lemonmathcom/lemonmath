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

  function bindChoices(group, onChoice) {
    const buttons = [...group.querySelectorAll('button')];
    const response = group.nextElementSibling;
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
      const correct = i === Number(group.dataset.answer);
      // HTML written by the build (tools/why-maths.js), so a fraction keeps its numerator above its denominator
      response.innerHTML = (correct ? '✓ ' : (vi ? 'Thử lại nhé. ' : 'Try again. ')) + button.dataset.feedback;
      if (onChoice) onChoice(correct);
    }));
  }

  // A row of four dots represents one boat. The output above gives the same counts in text.
  function showSeats(container, count) {
    container.replaceChildren();
    for (let start = 0; start < count; start += 4) {
      const boat = document.createElement('span');
      for (let seat = 0; seat < 4; seat++) {
        const dot = document.createElement('i');
        if (start + seat < count) dot.className = 'wm-filled';
        boat.append(dot);
      }
      container.append(boat);
    }
  }

  for (const card of document.querySelectorAll('.wm-card')) {
    const solution = card.querySelector('.wm-solution');
    const hints = [...card.querySelectorAll('.wm-hints details')];
    const slider = card.querySelector('input');
    const seats = card.querySelector('.wm-seats');
    const update = () => {
      card.querySelector('output').value = result(card.id, slider.valueAsNumber);
      if (seats) showSeats(seats, slider.valueAsNumber);
    };
    slider.addEventListener('input', update);
    update();
    card.querySelector('.wm-lab').hidden = false;
    solution.hidden = true;
    hints[1].hidden = hints[2].hidden = true;
    hints[1].addEventListener('toggle', () => {
      if (hints[1].open) hints[2].hidden = false;
    });
    bindChoices(card.querySelector('.wm-options'), correct => {
      solution.hidden = false;
      hints[1].hidden = false;
      if (correct) {
        for (const hint of hints) hint.open = false;
        solution.open = true;
      }
    });
    bindChoices(card.querySelector('.wm-check .wm-options'));
  }
  const stories = [...document.querySelectorAll('.wg-story')];
  const links = [...document.querySelectorAll('.wg-grades a')];
  const language = document.querySelector('.lang-btn');
  function chooseStory() {
    const target = stories.find(story => '#' + story.id === location.hash);
    const current = target || stories.find(story => !story.hidden);
    if (!current) return;
    stories.forEach(story => { story.hidden = story !== current; });
    links.forEach(link => {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    if (language) language.hash = (vi ? 'grade-' : 'lop-') + current.id.split('-').pop();
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }
  }
  for (const story of stories) {
    const solution = story.querySelector('.wg-working');
    bindChoices(story.querySelector('.wg-choices'), correct => {
      if (correct) solution.open = true;
    });
  }
  chooseStory();
  window.addEventListener('hashchange', chooseStory);
  document.querySelector('.wm').classList.add('wm-interactive');
})();
