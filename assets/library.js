'use strict';

function createLibraryPager(count, refresh) {
  const sizes = [12, 24, 36, 48];
  let pageSize = sizes[0];
  const vi = document.documentElement.lang.startsWith('vi');
  const grid = document.getElementById('library-results');
  const top = createControls(vi ? 'Phân trang đầu danh sách' : 'Resource pages above results');
  const bottom = createControls(vi ? 'Phân trang cuối danh sách' : 'Resource pages below results');
  grid.before(top.pager);
  grid.after(bottom.pager);
  count.tabIndex = -1;

  function createControls(label) {
    const pager = document.createElement('nav');
    pager.className = 'library-pages';
    pager.setAttribute('aria-label', label);
    pager.addEventListener('click', handlePageClick);

    const jump = document.createElement('form');
    jump.className = 'library-jump';
    const input = document.createElement('input');
    input.type = 'number';
    input.inputMode = 'numeric';
    input.min = '1';
    input.required = true;
    input.setAttribute('aria-label', vi ? 'Số trang' : 'Page number');
    input.addEventListener('focus', () => input.select());
    const total = document.createElement('span');
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.textContent = vi ? 'Đến trang' : 'Go to page';
    jump.append(input, total, submit);
    jump.addEventListener('submit', (event) => {
      event.preventDefault();
      navigate(pageUrl(input.valueAsNumber).href);
    });
    const sizeLabel = document.createElement('label');
    sizeLabel.className = 'library-page-size';
    const size = document.createElement('select');
    size.setAttribute('aria-controls', grid.id);
    for (const value of sizes) size.add(new Option(String(value), String(value)));
    sizeLabel.append(size, vi ? 'tài liệu mỗi trang' : 'items per page');
    size.addEventListener('change', () => navigate(pageUrl(1, Number(size.value)).href));
    return { pager, jump, input, total, sizeLabel, size };
  }

  function pageUrl(page, limit = pageSize) {
    const url = new URL(location.href);
    url.searchParams.delete('hien');
    if (limit === sizes[0]) url.searchParams.delete('pageSize');
    else url.searchParams.set('pageSize', limit);
    if (page > 1) url.searchParams.set('page', page);
    else url.searchParams.delete('page');
    return url;
  }

  function renderPager({ pager, jump, input, total, sizeLabel, size }, page, pages) {
    pager.replaceChildren();
    pager.hidden = pages === 0;
    size.value = String(pageSize);
    pager.append(sizeLabel);
    if (pages < 2) return;

    function addLink(number, text, label) {
      const link = document.createElement('a');
      link.href = pageUrl(number);
      link.textContent = text;
      link.setAttribute('aria-label', label);
      if (number === page) link.setAttribute('aria-current', 'page');
      pager.append(link);
    }

    if (page > 1) addLink(page - 1, '‹', vi ? 'Trang trước' : 'Previous page');
    for (let number = 1; number <= pages; number++) {
      const distance = Math.abs(number - page);
      if (number === 1 || number === pages || distance <= 1) {
        addLink(number, number, (vi ? 'Trang ' : 'Page ') + number);
      } else if (distance === 2) {
        pager.append('…');
      }
    }
    if (page < pages) addLink(page + 1, '›', vi ? 'Trang sau' : 'Next page');
    input.max = String(pages);
    input.value = String(page);
    total.textContent = '/ ' + pages;
    pager.append(jump);
  }

  function navigate(href) {
    if (href !== location.href) {
      history.pushState(null, '', href);
      refresh();
    }
    count.focus({ preventScroll: true });
    count.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function handlePageClick(event) {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.hasAttribute('aria-current')) return;
    navigate(link.href);
  }

  return function pageItems(matches) {
    const params = new URLSearchParams(location.search);
    const requestedSize = Number(params.get('pageSize'));
    pageSize = sizes.includes(requestedSize) ? requestedSize : sizes[0];
    const previousLimit = Number(params.get('hien'));
    const requestedPage = Number(params.get('page') || Math.ceil(previousLimit / pageSize) || 1);
    const pages = Math.ceil(matches.length / pageSize);
    const page = Number.isSafeInteger(requestedPage) ? Math.max(1, Math.min(requestedPage, pages)) : 1;
    const start = (page - 1) * pageSize;
    const items = matches.slice(start, start + pageSize);
    const range = items.length ? (start + 1) + '–' + (start + items.length) : '0';
    count.textContent = count.dataset.libraryCount.replace('{shown}', range).replace('{total}', matches.length);
    renderPager(top, page, pages);
    renderPager(bottom, page, pages);
    const url = pageUrl(page);
    if (url.href !== location.href) history.replaceState(history.state, '', url);
    return items;
  };
}


(() => {
  const filters = document.querySelector('[data-library-filters]');
  if (!filters) return;
  const grade = filters.elements.lop;
  const type = filters.elements.loai;
  const period = filters.elements.dot;
  const search = filters.elements.q;
  const selects = [grade, type, period].filter(Boolean);
  const clear = filters.querySelector('[data-library-clear]');
  const cards = Array.from(document.querySelectorAll('[data-library-grade]'));
  const count = document.querySelector('[data-library-count]');
  const empty = document.querySelector('[data-library-empty]');
  const pageItems = createLibraryPager(count, readFilters);
  const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
  const titles = search ? Array.from(cards, (card) => normalize(card.querySelector('h2').textContent)) : [];

  function render() {
    const words = search ? normalize(search.value).split(/\s+/).filter(Boolean) : [];
    const matches = cards.filter((card, index) =>
        (!grade.value || card.dataset.libraryGrade === grade.value) &&
        (!type?.value || card.dataset.libraryType === type.value) &&
        (!period?.value || card.dataset.libraryPeriod === period.value) &&
        words.every((word) => titles[index].includes(word)));
    const visible = new Set(pageItems(matches));
    for (const card of cards) card.hidden = !visible.has(card);
    empty.hidden = matches.length > 0;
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
    url.searchParams.delete('page');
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
  filters.removeAttribute('inert');
})();
