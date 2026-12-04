'use strict';

(() => {
  const filters = document.querySelector('[data-library-filters]');
  if (!filters) return;
  const grade = filters.elements.lop;
  const type = filters.elements.loai;
  const period = filters.elements.dot;
  const search = filters.elements.q;
  const selects = [grade, type, period].filter(Boolean);
  const clear = filters.querySelector('[data-library-clear]');
  const cards = document.querySelectorAll('[data-library-grade]');
  const count = document.querySelector('[data-library-count]');
  const empty = document.querySelector('[data-library-empty]');
  const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
  const titles = search ? Array.from(cards, (card) => normalize(card.querySelector('h2').textContent)) : [];

  function render() {
    const words = search ? normalize(search.value).split(/\s+/).filter(Boolean) : [];
    let shown = 0;
    cards.forEach((card, index) => {
      const visible = (!grade.value || card.dataset.libraryGrade === grade.value) &&
        (!type?.value || card.dataset.libraryType === type.value) &&
        (!period?.value || card.dataset.libraryPeriod === period.value) &&
        words.every((word) => titles[index].includes(word));
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    count.textContent = count.dataset.libraryCount.replace('{shown}', shown);
    empty.hidden = shown > 0;
    clear.disabled = !search?.value && !selects.some((select) => select.value);
  }

  function readFilters() {
    const params = new URLSearchParams(location.search);
    for (const select of selects) {
      select.value = params.get(select.name) || '';
      if (select.selectedIndex === -1) select.value = '';
    }
    if (search) search.value = params.get('q') || '';
    render();
  }

  function updateFilters() {
    const url = new URL(location.href);
    for (const select of selects) {
      if (select.value) url.searchParams.set(select.name, select.value);
      else url.searchParams.delete(select.name);
    }
    if (search?.value.trim()) url.searchParams.set('q', search.value.trim());
    else if (search) url.searchParams.delete('q');
    history.replaceState(history.state, '', url);
    render();
  }

  filters.addEventListener('change', updateFilters);
  search?.addEventListener('input', updateFilters);
  filters.addEventListener('submit', (event) => event.preventDefault());
  clear.addEventListener('click', () => {
    filters.reset();
    updateFilters();
    grade.focus();
  });
  window.addEventListener('popstate', readFilters);
  readFilters();
  filters.hidden = false;
})();
