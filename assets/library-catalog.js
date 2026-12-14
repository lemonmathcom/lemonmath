'use strict';

// The original cards remain usable without JavaScript. Folder files share their
// existing download URLs and preview IDs, and get a card only when displayed.
(() => {
  const form = document.getElementById('library-catalog');
  if (!form) return;
  const vi = document.documentElement.lang === 'vi';
  const { archive, grades, groups, types, periods } = JSON.parse(document.getElementById('library-data').textContent);
  const grid = document.getElementById('library-results');
  const count = document.querySelector('[data-library-count]');
  const empty = document.querySelector('[data-library-empty]');
  const originalEmpty = empty.textContent;
  const choices = form.querySelector('[data-choice]');
  const active = form.querySelector('.lc-active');
  const search = form.elements.q;
  const keys = ['lop', 'nhom', 'loai', 'dot', 'dinhdang', 'q'];
  const options = { lop: grades, nhom: groups, loai: types, dot: periods,
    dinhdang: { Word: 'Word', PDF: 'PDF', web: vi ? 'Trang web' : 'Web page' } };
  const kinds = { de: ['de-thi','de-luyen'], phieu: ['phieu-on-tap','phieu-bai-tap'],
    cd: ['de-cuong','chuyen-de'], gv: ['giao-an-bai-giang','ke-hoach-day-hoc'], sach: ['sach-tham-khao'] };
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const more = el('button', vi ? 'Xem thêm tài liệu' : 'Show more resources', 'btn btn-ghost lc-more');
  grid.after(more);
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ').replace(/hoc k[iy]/g, 'hk').replace(/hk *(ii|2)\b/g, 'hk2')
    .replace(/hk *(i|1)\b/g, 'hk1').replace(/(giua|cuoi) k[iy] *([12])\b/g, '$1 hk$2')
    .replace(/vao lop 10/g, 'vao 10').replace(/vec to/g, 'vecto').trim();
  const term = { gk1:'giua hk1', gk2:'giua hk2', ck1:'cuoi hk1', ck2:'cuoi hk2',
    'vao-10':'thi vao 10 tuyen sinh', tn:'tn thpt', hsg:'hsg' };
  function entry(grade, type, period, title, format, node, file) {
    const words = normalize([title, grades[grade], types[type], periods[period], term[period], period, format].join(' '));
    return { grade: String(grade), type, period, title, format, node, file, words };
  }
  const rows = Array.from(grid.children, card => {
    const d = card.dataset;
    return entry(d.libraryGrade, d.libraryType, d.libraryPeriod, card.querySelector('h2').textContent, d.format, card);
  });
  const initialCount = rows.length;
  for (const file of archive) rows.push(entry(file[0], file[1], file[7], file[2], file[4], null, file));
  function fileCard(row) {
    const [, , title, url, format, preview, size, , note] = row.file;
    const node = el('article', '', 'library-card lc-file');
    const heading = el('h2');
    const link = el('a', title);
    link.href = url;
    link.lang = 'vi';
    if (preview) {
      Object.assign(node.dataset, { dropboxPreview:preview, previewKind:format, previewSize:size });
      link.dataset.previewOpen = '';
    }
    heading.append(link);
    const body = el('div', '', 'library-card-body');
    body.append(heading, el('p', [grades[row.grade], types[row.type], size].join(' · '), 'library-meta'));
    if (note) body.append(el('p', note, 'library-description'));
    const action = el('a', (vi ? 'Tải ' : 'Download ') + format);
    action.href = format === 'PDF' && preview ? '/api/dropbox-preview/' + preview.split('/').map(encodeURIComponent).join('/') + '?download=1' : url;
    action.setAttribute('aria-label', action.textContent + ' · ' + title);
    action.dataset.previewDownload = '';
    const links = el('div', '', 'library-actions');
    links.append(action);
    body.append(links);
    node.append(el('span', format, 'lc-format'), body);
    return node;
  }
  let state, legacy, results, shown, current;
  const batch = 24;
  function append(n) {
    const frag = document.createDocumentFragment();
    const previews = [];
    for (const row of results.slice(shown, shown+n)) {
      if (!row.node) {
        row.node = fileCard(row);
        if (row.node.dataset.dropboxPreview) previews.push(row.node);
      }
      frag.append(row.node);
      shown++;
    }
    grid.append(frag);
    for (const node of previews) node.dispatchEvent(new Event('library:preview', { bubbles:true }));
    more.hidden = shown === results.length;
    more.textContent = (vi ? 'Xem thêm' : 'Show more') + ' (' + shown + '/' + results.length + ')';
  }
  function filter(limit = batch) {
    const query = normalize(state.q || '');
    const words = query.split(' ').filter(Boolean);
    const entrance = /\bvao 10\b/.test(query);
    const { lop, nhom, dot, loai, dinhdang } = state;
    results = rows.filter(row => {
      if (legacy && row.file) return false;
      if (lop && lop !== row.grade) return false;
      if (nhom && !kinds[nhom].includes(row.type)) return false;
      if (loai && loai !== row.type) return false;
      if (dot && dot !== row.period) return false;
      if (dinhdang && dinhdang !== row.format) return false;
      if (entrance && row.period !== 'vao-10') return false;
      if (!legacy && !dot && !entrance && (lop === '9' || lop === '10') && row.period === 'vao-10') return false;
      return words.every(w => /^\d+$/.test(w) ? row.words.split(' ').includes(w) : row.words.includes(w));
    });
    for (const button of form.querySelectorAll('[data-pick]')) {
      button.setAttribute('aria-pressed', String(state[button.dataset.pick] === button.value));
    }
    for (const key of ['dot','loai','dinhdang','q']) {
      if (form.elements[key].value !== (state[key] || '')) form.elements[key].value = state[key] || '';
    }
    for (const option of form.elements.loai.options) {
      option.hidden = Boolean(option.value && nhom && !kinds[nhom].includes(option.value));
    }
    choices.hidden = !/^de (lop )?10$/.test(query);
    active.replaceChildren();
    function chip(label, handler) {
      const b = el('button', label);
      b.type = 'button';
      b.onclick = () => { handler(); update(); (active.querySelector('button') || search).focus(); };
      active.append(b);
    }
    if (legacy) chip(vi ? 'Mở rộng ra toàn thư viện' : 'Include folder resources', () => { legacy = false; });
    for (const k of keys) if (state[k]) {
      const label = k === 'q' ? state.q : options[k][state[k]];
      chip(label + ' ×', () => { delete state[k]; });
    }
    if (dot === 'tn') {
      for (const q of ['chính thức','thi thử']) chip(vi ? 'Tìm “' + q + '”' : 'Find “' + q + '”', () => { state.q = q; });
    }
    if (dot === 'vao-10' && lop) chip(vi ? 'Xem cả hai lớp' : 'Show both grades', () => { delete state.lop; });
    const total = legacy ? initialCount : rows.length;
    count.textContent = results.length + (vi ? ' trên ' : ' of ') + total + (vi ? ' tài liệu' : ' resources');
    empty.hidden = results.length > 0;
    empty.textContent = originalEmpty + (vi ? ' Bỏ bớt một điều kiện ở trên.' : ' Remove a filter above.');
    if (!results.length && lop && lop !== '0') {
      const lesson = el('a', vi ? 'Học Toán lớp ' + lop : 'Grade ' + lop + ' maths');
      lesson.href = (vi ? '/vi/lop-' : '/grade-') + lop + '/';
      empty.append(' ', lesson);
    }
    shown = 0;
    grid.replaceChildren();
    append(limit);
  }
  function update(replace = false) {
    const url = new URL(location.href);
    for (const k of keys) {
      if (state[k]) url.searchParams.set(k, state[k]);
      else url.searchParams.delete(k);
    }
    if (legacy || !keys.some(k => state[k])) url.searchParams.delete('kho');
    else url.searchParams.set('kho','all');
    url.searchParams.delete('hien');
    current = url.search;
    history[replace ? 'replaceState' : 'pushState'](history.state, '', url);
    filter();
  }
  function read() {
    const params = new URLSearchParams(location.search);
    current = location.search;
    state = {};
    for (const key of keys) {
      const value = params.get(key);
      if (value && (key === 'q' || Object.hasOwn(options[key], value))) state[key] = value;
    }
    legacy = !params.has('kho') && !state.nhom && !state.q && !state.dinhdang &&
      (['lop','loai','dot'].some(k => state[k])) && (!state.lop || !['0','2','4','5'].includes(state.lop)) &&
      (!state.loai || ['de-thi','de-luyen','de-cuong','phieu-on-tap'].includes(state.loai));
    filter(Math.min(rows.length, Math.max(batch, parseInt(params.get('hien'),10) || 0)));
  }
  form.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || (!b.dataset.pick && !b.dataset.intent)) return;
    const k = b.dataset.pick;
    const v = b.value;
    legacy = false;
    if (b.dataset.intent) state = b.dataset.intent === 'grade' ? { lop:'10', nhom:'de' } : { dot:'vao-10' };
    else if (k === 'dot') state = state.dot === v ? {} : { dot:v };
    else {
      state[k] = state[k] === v ? '' : v;
      if (k === 'nhom') delete state.loai;
      if (k === 'lop' && ['tn','vao-10'].includes(state.dot)) delete state.dot;
    }
    update();
  });
  form.addEventListener('change', e => {
    if (!['dot','loai','dinhdang'].includes(e.target.name)) return;
    legacy = false;
    state[e.target.name] = e.target.value;
    if (e.target.name === 'dot' && ['tn','vao-10'].includes(state.dot)) delete state.lop;
    update();
  });
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('reset', e => { e.preventDefault(); legacy = false; state = {}; update(); search.focus(); });
  search.addEventListener('input', () => { legacy = false; state.q = search.value; update(true); });
  more.addEventListener('click', () => {
    const first = shown;
    append(batch);
    const url = new URL(location.href);
    url.searchParams.set('hien', shown);
    current = url.search;
    history.replaceState(history.state, '', url);
    grid.children[first]?.querySelector('a')?.focus();
  });
  window.addEventListener('popstate', () => { if (location.search !== current) read(); });
  read();
  form.hidden = false;
})();
