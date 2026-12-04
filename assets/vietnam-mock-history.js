(() => {
  'use strict';

  const vi = document.documentElement.lang === 'vi';
  const L = vi ? {
    empty: 'Kỳ thi này chưa có bài đã nộp trên trình duyệt này.',
    emptyAll: 'Chưa có bài đã nộp trên trình duyệt này.',
    unavailable: 'Trình duyệt hiện không mở được lịch sử làm đề.',
    loading: 'Đang tải lịch sử…', attempts: (n) => n + ' lần nộp',
    latest: 'Điểm gần nhất', best: 'Điểm cao nhất theo tỷ lệ', score: 'Điểm chấm tự động',
    trend: 'Điểm qua các lần làm', charts: 'Biểu đồ hiển thị tỷ lệ điểm của tối đa 12 lần gần nhất. Bảng bên dưới có điểm của tất cả các lần.',
    columns: ['Lần', 'Kỳ thi', 'Thời điểm nộp', 'Điểm tự động', 'Bài đã nộp'],
    review: 'Xem bài', reviewLabel: (name, number) => 'Xem bài đã nộp lần ' + number + ' · ' + name
  } : {
    empty: 'There are no submitted attempts for this exam in this browser.',
    emptyAll: 'There are no submitted attempts in this browser.',
    unavailable: 'This browser could not open your mock exam history.',
    loading: 'Loading history…', attempts: (n) => n + (n === 1 ? ' submission' : ' submissions'),
    latest: 'Latest score', best: 'Highest percentage', score: 'Automatically marked score',
    trend: 'Scores over time', charts: 'The chart shows the percentage score for up to 12 recent attempts. The table lists every attempt.',
    columns: ['Attempt', 'Exam', 'Submitted', 'Auto-marked score', 'Submitted work'],
    review: 'View work', reviewLabel: (name, number) => 'View submitted attempt ' + number + ' · ' + name
  };
  const locale = vi ? 'vi-VN' : 'en';
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const scoreText = ({ score, max }) => number.format(score / 100) + '/' + number.format(max / 100);
  const idPattern = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
  let connection;

  function open() {
    if (connection) return connection;
    connection = new Promise((resolve, reject) => {
      const request = indexedDB.open('lemonmath-mock-exams', 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore('attempts', { keyPath: 'id' });
        request.result.createObjectStore('papers', { keyPath: 'id' });
      };
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('Mock exam history is blocked'));
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          connection = undefined;
        };
        resolve(db);
      };
    }).catch((error) => {
      connection = undefined;
      throw error;
    });
    return connection;
  }

  async function put(record, paper) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['attempts', 'papers'], 'readwrite');
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
      const papers = tx.objectStore('papers');
      const existing = papers.getKey(paper.id);
      existing.onsuccess = () => {
        if (existing.result === undefined) papers.add(paper);
      };
      const attempts = tx.objectStore('attempts');
      const prior = attempts.getKey(record.id);
      prior.onsuccess = () => {
        if (prior.result === undefined) attempts.add(record);
      };
    });
  }

  async function read(id) {
    if (!idPattern.test(id)) return null;
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['attempts', 'papers']);
      tx.onabort = () => reject(tx.error);
      const request = tx.objectStore('attempts').get(id);
      request.onsuccess = () => {
        const record = request.result;
        if (!record) return resolve(null);
        const linked = tx.objectStore('papers').get(record.paper);
        linked.onsuccess = () => resolve(linked.result ? { record, paper: linked.result } : null);
      };
    });
  }

  async function list() {
    const db = await open();
    return new Promise((resolve, reject) => {
      const request = db.transaction('attempts').objectStore('attempts').getAll();
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  window.lmMockHistory = { put, read };

  const hub = document.querySelector('[data-mock-history]');
  if (!hub) return;
  const filter = hub.querySelector('select');
  const items = hub.querySelector('[data-mock-history-items]');
  const exams = new Map([...filter.options].filter((option) => option.value).map((option) => [option.value, option]));
  const preset = new URLSearchParams(location.search).get('ky-thi');
  if (exams.has(preset)) filter.value = preset;
  filter.parentElement.hidden = false;
  let records = [];
  let hasLoaded = false;
  let loadNumber = 0;

  function element(tag, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function drawTrend(attempts) {
    const latest = attempts.at(-1);
    const best = attempts.reduce((high, next) => high.score * next.max < next.score * high.max ? next : high);
    const figure = element('figure');
    figure.className = 'mock-trend';
    const caption = element('figcaption');
    caption.append(element('h3', L.trend), element('p', L.attempts(attempts.length) + ' · ' +
      L.latest + ' ' + scoreText(latest) + ' · ' + L.best + ' ' + scoreText(best)), element('p', L.charts));
    const bars = element('div');
    bars.className = 'mock-bars';
    bars.setAttribute('aria-hidden', 'true');
    for (const attempt of attempts.slice(-12)) {
      const column = element('div');
      const bar = element('span');
      const percent = Math.round(attempt.score * 100 / attempt.max);
      bar.style.setProperty('--score', percent + '%');
      column.append(element('span', percent + '%'), bar, element('span', '#' + attempt.number));
      bars.append(column);
    }
    figure.append(caption, bars);
    return figure;
  }

  function drawTable(attempts) {
    const table = element('table');
    table.className = 'mock-history-table';
    table.setAttribute('aria-label', L.score);
    const head = table.createTHead().insertRow();
    for (const title of L.columns) {
      const col = element('th', title);
      col.scope = 'col';
      head.append(col);
    }
    const body = table.createTBody();
    for (const attempt of [...attempts].reverse()) {
      const option = exams.get(attempt.exam);
      const row = body.insertRow();
      row.insertCell().textContent = attempt.number;
      row.insertCell().textContent = option.textContent;
      const stamp = new Date(attempt.submittedAt);
      const time = element('time', date.format(stamp));
      time.dateTime = stamp.toISOString();
      row.insertCell().append(time);
      row.insertCell().append(element('strong', scoreText(attempt)));
      const review = element('a', L.review);
      const examUrl = new URL(option.dataset.url, location.href);
      examUrl.searchParams.set('lan-lam', attempt.id);
      review.href = examUrl;
      review.setAttribute('aria-label', L.reviewLabel(option.textContent, attempt.number));
      row.insertCell().append(review);
    }
    return table;
  }

  function draw() {
    const attempts = records.filter((entry) => !filter.value || entry.exam === filter.value);
    if (!attempts.length) {
      items.replaceChildren(element('p', filter.value ? L.empty : L.emptyAll));
      return;
    }
    const table = drawTable(attempts);
    items.replaceChildren(...(filter.value ? [drawTrend(attempts), table] : [table]));
  }

  async function load() {
    const current = ++loadNumber;
    if (!hasLoaded) items.replaceChildren(element('p', L.loading));
    try {
      const values = await list();
      if (current !== loadNumber) return;
      const numbers = new Map();
      records = values.filter((entry) => exams.has(entry.exam) && idPattern.test(entry.id) &&
        Number.isSafeInteger(entry.submittedAt) && entry.submittedAt > 0 && entry.submittedAt < 8640000000000000 &&
        Number.isSafeInteger(entry.score) && Number.isSafeInteger(entry.max) && entry.score >= 0 && entry.score <= entry.max && entry.max > 0)
        .sort((left, right) => left.submittedAt - right.submittedAt || left.id.localeCompare(right.id))
        .map((entry) => {
          const number = (numbers.get(entry.exam) || 0) + 1;
          numbers.set(entry.exam, number);
          return { ...entry, number };
        });
      hasLoaded = true;
      draw();
    } catch (_) {
      if (current === loadNumber) {
        hasLoaded = false;
        items.replaceChildren(element('p', L.unavailable));
      }
    }
  }

  filter.addEventListener('change', () => {
    const url = new URL(location.href);
    if (filter.value) url.searchParams.set('ky-thi', filter.value);
    else url.searchParams.delete('ky-thi');
    history.replaceState(null, '', url);
    if (hasLoaded) draw();
  });
  window.addEventListener('pageshow', (event) => { if (event.persisted) load(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
  load();
})();
