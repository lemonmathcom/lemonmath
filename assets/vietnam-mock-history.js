(() => {
  'use strict';

  const vi = document.documentElement.lang === 'vi';
  const L = vi ? {
    empty: 'Kỳ thi này chưa có bài đã nộp.',
    emptyAll: 'Chưa có bài đã nộp.',
    unavailable: 'Trình duyệt hiện không mở được lịch sử làm đề.',
    loading: 'Đang tải lịch sử…', attempts: (n) => n + ' lần nộp',
    latest: 'Điểm gần nhất', best: 'Điểm cao nhất theo tỷ lệ', score: 'Điểm chấm tự động',
    trend: 'Điểm qua các lần làm', charts: 'Biểu đồ hiển thị tỷ lệ điểm của tối đa 12 lần gần nhất. Bảng bên dưới có điểm của tất cả các lần.',
    columns: ['Lần', 'Kỳ thi', 'Thời điểm nộp', 'Điểm tự động', 'Bài đã nộp'],
    review: 'Xem bài', reviewLabel: (name, number) => 'Xem bài đã nộp lần ' + number + ' · ' + name,
    local: 'Đang lưu trên trình duyệt này.', synced: 'Đã đồng bộ bằng mã học tập.',
    syncing: 'Đang đồng bộ lịch sử…', failed: 'Chưa kết nối được để đồng bộ. Bạn vẫn có thể xem các bài đã lưu trên máy này.',
    analysis: 'Phân tích câu sai', pickExam: 'Chọn một kỳ thi ở trên để xem dạng Toán thường mất điểm.',
    noMistakes: 'Chưa có câu mất điểm để luyện lại trong kỳ thi này.',
    noTopicData: 'Chưa có dữ liệu theo dạng Toán cho phiên bản đề đã nộp.',
    basis: 'Thống kê từ các lần nộp đề. Tỷ lệ mất điểm tính trên câu đã trả lời, gồm câu sai và câu được điểm một phần. Câu bỏ trống được đếm riêng.',
    misses: (missed, answered) => answered ? missed + '/' + answered + ' lượt trả lời mất điểm (' + Math.round(missed * 100 / answered) + '%)' : 'Chưa có lượt trả lời',
    blank: (n) => n + ' lượt bỏ trống', drills: 'Làm lại câu trong đề',
    retryQuestion: (n) => 'Làm lại câu ' + n, practice: 'Câu tương ứng từ ngân hàng', question: (n) => 'Câu ' + n,
    train: 'Luyện một bộ mới', topicProgress: 'Luyện theo dạng Toán',
    pickTopics: 'Chọn một kỳ thi để xem các dạng có thể luyện.',
    topicRuns: (n) => n + ' lượt luyện', topicLatest: 'gần nhất',
    roadmap: 'Lộ trình ôn của bạn', roadmapPick: 'Chọn kỳ thi ở trên để xem lộ trình riêng.',
    roadmapStart: 'Làm đề thi thử hoặc một bộ theo dạng để nhận gợi ý dựa trên điểm của bạn.',
    next: 'Nên luyện tiếp', due: (n) => n + ' dạng đến hạn ôn',
    allTopics: 'Lịch ôn theo dạng Toán', examScore: 'Điểm từ đề thi thử', practiceScore: 'Điểm lượt luyện',
    reviewAt: 'Ôn vào', dueNow: 'Đến hạn ôn', unseen: 'Chưa có điểm', level: ['Củng cố', 'Nâng cao'],
    reasons: {
      due: 'Đã đến lịch ôn lại dạng này.',
      weak: 'Điểm gần nhất dưới 65%. Luyện thêm rồi quay lại ôn vào ngày kế tiếp.',
      advance: 'Bạn đã có hai lượt củng cố liên tiếp đạt từ 80%.',
      reinforce: 'Luyện thêm dạng này để kết quả ổn định hơn.',
      unseen: 'Thử một bộ để xác định mức hiện tại.',
      maintain: 'Bạn đang làm tốt dạng này. Có thể luyện thêm hoặc đợi đến lịch ôn.'
    }
  } : {
    empty: 'There are no submitted attempts for this exam.',
    emptyAll: 'There are no submitted attempts yet.',
    unavailable: 'This browser could not open your mock exam history.',
    loading: 'Loading history…', attempts: (n) => n + (n === 1 ? ' submission' : ' submissions'),
    latest: 'Latest score', best: 'Highest percentage', score: 'Automatically marked score',
    trend: 'Scores over time', charts: 'The chart shows the percentage score for up to 12 recent attempts. The table lists every attempt.',
    columns: ['Attempt', 'Exam', 'Submitted', 'Auto-marked score', 'Submitted work'],
    review: 'View work', reviewLabel: (name, number) => 'View submitted attempt ' + number + ' · ' + name,
    local: 'Saved in this browser.', synced: 'Synced with your learning code.',
    syncing: 'Syncing mock exam history…', failed: 'Sync could not connect. Work saved on this device is still available.',
    analysis: 'Mistake analysis', pickExam: 'Choose an exam above to see the topics where you often lose marks.',
    noMistakes: 'There are no missed questions to retry for this exam.',
    noTopicData: 'Topic data is unavailable for this version of the paper.',
    basis: 'Based on submitted mocks. The rate counts incorrect and partially correct responses among answered questions. Unanswered questions are counted separately.',
    misses: (missed, answered) => answered ? missed + '/' + answered + ' answered with marks lost (' + Math.round(missed * 100 / answered) + '%)' : 'No answered questions',
    blank: (n) => n + ' left blank', drills: 'Retry questions from your mock',
    retryQuestion: (n) => 'Retry question ' + n, practice: 'Related question-bank practice', question: (n) => 'Question ' + n,
    train: 'Practise a new set', topicProgress: 'Practise by topic',
    pickTopics: 'Choose an exam to see the topics available for practice.',
    topicRuns: (n) => n + (n === 1 ? ' practice set' : ' practice sets'), topicLatest: 'latest',
    roadmap: 'Your study plan', roadmapPick: 'Choose an exam above to see your study plan.',
    roadmapStart: 'Take a mock exam or a topic set to get suggestions based on your scores.',
    next: 'Practise next', due: (n) => n + (n === 1 ? ' topic due for review' : ' topics due for review'),
    allTopics: 'Review schedule by topic', examScore: 'Mock exam score', practiceScore: 'Practice score',
    reviewAt: 'Review on', dueNow: 'Due for review', unseen: 'No score yet', level: ['Consolidation', 'Advanced'],
    reasons: {
      due: 'This topic is due for review.',
      weak: 'Your latest score was below 65%. Practise more, then review again the next day.',
      advance: 'You scored at least 80% in two consecutive consolidation sets.',
      reinforce: 'Practise this topic again to make your results more consistent.',
      unseen: 'Try a set to see how you are doing.',
      maintain: 'You are doing well on this topic. Practise again now or come back on the review date.'
    }
  };
  const locale = vi ? 'vi-VN' : 'en';
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const scoreText = ({ score, max }) => number.format(score / 100) + '/' + number.format(max / 100);
  const idPattern = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
  const api = document.querySelector('meta[name="lm-api"]')?.content;
  let connection;
  let running;
  let ownerCache;

  function open() {
    if (connection) return connection;
    connection = new Promise((resolve, reject) => {
      const request = indexedDB.open('lemonmath-mock-exams', 3);
      request.onupgradeneeded = ({ oldVersion }) => {
        if (oldVersion === 0) {
          request.result.createObjectStore('attempts', { keyPath: 'id' });
          request.result.createObjectStore('papers', { keyPath: 'id' });
        }
        if (oldVersion < 2) request.result.createObjectStore('sync', { keyPath: 'id' });
        request.result.createObjectStore('goals', { keyPath: 'id' });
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

  function codeNow() {
    if (!api) return '';
    try {
      const code = (localStorage.getItem('lm-code') || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
      return code.length === 12 ? code : '';
    } catch (_) {
      return '';
    }
  }

  async function ownerOf(code) {
    if (!code) return '';
    if (ownerCache?.code !== code) {
      const key = crypto.subtle.digest('SHA-256', new TextEncoder().encode('lm-mock:' + code))
        .then((bytes) => Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join(''));
      ownerCache = { code, key };
    }
    return ownerCache.key;
  }

  function visible(record, owner) {
    return owner ? (!record.owner || record.owner === owner) : record.local !== false;
  }

  const paperKey = (id, owner) => owner ? owner + ':' + id : id;

  async function storeAttempt(record, paper, fromCloud = false) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['attempts', 'papers'], 'readwrite');
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
      if (paper) {
        const papers = tx.objectStore('papers');
        const key = paperKey(paper.id, fromCloud ? record.owner : '');
        const existing = papers.getKey(key);
        existing.onsuccess = () => {
          if (existing.result === undefined) papers.add({ ...paper, id: key });
        };
      }
      const attempts = tx.objectStore('attempts');
      const prior = attempts.get(record.id);
      prior.onsuccess = () => {
        const entry = prior.result;
        if (!entry) attempts.add(record);
        else if (fromCloud && (!entry.owner || entry.owner === record.owner) && !entry.synced) {
          attempts.put({ ...entry, owner: record.owner, synced: true });
        }
      };
    });
  }

  async function put(record, paper) {
    const owner = await ownerOf(codeNow()).catch(() => '');
    return storeAttempt(owner ? { ...record, owner } : record, paper);
  }

  async function read(id) {
    if (!idPattern.test(id)) return null;
    const owner = await ownerOf(codeNow());
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['attempts', 'papers']);
      tx.onabort = () => reject(tx.error);
      const request = tx.objectStore('attempts').get(id);
      request.onsuccess = () => {
        const record = request.result;
        if (!record || !visible(record, owner)) return resolve(null);
        const linked = tx.objectStore('papers').get(paperKey(record.paper, record.local === false ? owner : ''));
        linked.onsuccess = () => resolve(linked.result ? { record, paper: linked.result } : null);
      };
    });
  }

  async function dataRequest(store, select) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const request = select(db.transaction(store).objectStore(store));
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  const list = () => dataRequest('attempts', (store) => store.getAll());
  async function localPaper(id, owner) {
    const paper = await dataRequest('papers', (store) => store.get(paperKey(id, owner)));
    return paper && { ...paper, id };
  }

  async function saveCursor(owner, after) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('sync', 'readwrite');
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
      const store = tx.objectStore('sync');
      const get = store.get(owner);
      get.onsuccess = () => {
        if ((get.result?.after || 0) < after) store.put({ id: owner, after });
      };
    });
  }

  async function request(code, body) {
    if (code !== codeNow()) throw new Error('Learning code changed');
    const response = await fetch(api + '/v1/journey/mocks', {
      method: 'POST', headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ ...body, code }), signal: AbortSignal.timeout(20000)
    });
    if (code !== codeNow()) throw new Error('Learning code changed');
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    return result;
  }

  const goalKey = (owner, exam) => owner + ':' + exam;
  const listGoals = () => dataRequest('goals', (store) => store.getAll());

  function goalsFor(records, owner) {
    const goals = new Map();
    for (const goal of records) {
      if (goal.owner !== owner && goal.owner !== '') continue;
      const prior = goals.get(goal.exam);
      if (!prior || prior.updatedAt < goal.updatedAt ||
          (prior.updatedAt === goal.updatedAt && goal.owner === owner)) goals.set(goal.exam, goal);
    }
    return goals;
  }

  async function saveGoal(code, owner, exam, date, target) {
    const db = await open();
    if (code !== codeNow()) throw new Error('Learning code changed');
    return new Promise((resolve, reject) => {
      const tx = db.transaction('goals', 'readwrite');
      const store = tx.objectStore('goals');
      const prior = store.getAll();
      let record;
      prior.onsuccess = () => {
        const last = goalsFor(prior.result, owner).get(exam);
        const updatedAt = Math.max(Date.now(), (last?.updatedAt || 0) + 1);
        record = { id: goalKey(owner, exam), owner, exam, date, target, updatedAt, pending: true };
        store.put(record);
      };
      tx.oncomplete = () => resolve(record);
      tx.onabort = () => reject(tx.error);
    });
  }

  async function syncGoals(code, owner) {
    const local = goalsFor(await listGoals(), owner);
    const edits = [...local.values()].filter((goal) => goal.pending)
      .map(({ exam, date, target, updatedAt }) => ({ exam, date, target, updatedAt }));
    const { goals } = await request(code, { action: 'goals', goals: edits });
    const db = await open();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('goals', 'readwrite');
      const store = tx.objectStore('goals');
      const current = store.getAll();
      current.onsuccess = () => {
        const existing = new Map(current.result.map((entry) => [entry.id, entry]));
        for (const goal of goals) {
          const id = goalKey(owner, goal.exam);
          if (!existing.has(id) || existing.get(id).updatedAt <= goal.updatedAt) store.put({ ...goal, id, owner, pending: false });
          const guest = goalKey('', goal.exam);
          if (existing.has(guest) && local.has(goal.exam) &&
              existing.get(guest).updatedAt <= local.get(goal.exam).updatedAt &&
              existing.get(guest).updatedAt <= goal.updatedAt) store.delete(guest);
        }
      };
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
    });
  }

  async function pull(code, owner) {
    let after = (await dataRequest('sync', (store) => store.get(owner)))?.after || 0;
    let page;
    do {
      page = await request(code, { action: 'list', after });
      for (const attempt of page.attempts) {
        const paper = await localPaper(attempt.paper, owner) || (await request(code, { action: 'paper', id: attempt.paper })).paper;
        await storeAttempt({ ...attempt, owner, synced: true, local: false }, paper, true);
      }
      after = page.after;
      await saveCursor(owner, after);
    } while (page.more);
  }

  function compactMath(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    for (const tex of template.content.querySelectorAll('.katex annotation[encoding="application/x-tex"]')) {
      const display = tex.closest('.katex-display');
      const formula = document.createElement('span');
      formula.className = display ? 'lm-m lm-d' : 'lm-m';
      formula.textContent = tex.textContent;
      (display || tex.closest('.katex')).replaceWith(formula);
    }
    return template.innerHTML;
  }

  function savedStudySpecs(paper) {
    if (typeof paper?.questions !== 'string') return null;
    const template = document.createElement('template');
    template.innerHTML = paper.questions;
    const meta = template.content.querySelector('template[data-mock-study-specs]');
    try {
      const specs = JSON.parse(meta?.content.textContent || 'null');
      return Array.isArray(specs) && specs.length > 0 && specs.length <= 50 &&
        specs.every((spec) => Number.isInteger(spec?.no) && spec.no > 0 && spec.no <= 120 &&
          typeof spec.topic === 'string' && (spec.type === 'tl' || Array.isArray(spec.key) && Array.isArray(spec.steps))) ? specs : null;
    } catch (_) {
      return null;
    }
  }

  async function uploadPaper(id) {
    const paper = await localPaper(id);
    return paper && { ...paper, questions: compactMath(paper.questions), solutions: compactMath(paper.solutions) };
  }

  async function push(code, owner) {
    const records = await list();
    const remotePapers = new Set(records.filter((record) => record.owner === owner && record.synced).map((record) => record.paper));
    for (const record of records) {
      if (!visible(record, owner) || record.synced) continue;
      const attempt = {
        id: record.id, exam: record.exam, paper: record.paper, submittedAt: record.submittedAt, elapsed: record.elapsed,
        expired: record.expired, answers: record.answers, marks: record.marks, score: record.score, max: record.max
      };
      if (record.topic) {
        attempt.topic = record.topic;
        attempt.refs = record.refs;
        attempt.level = record.level;
      }
      let paper = remotePapers.has(attempt.paper) ? undefined : await uploadPaper(attempt.paper);
      try {
        await request(code, { action: 'put', attempt, paper });
      } catch (error) {
        if (error.message !== 'need_mock_paper' || paper) throw error;
        paper = await uploadPaper(attempt.paper);
        await request(code, { action: 'put', attempt, paper });
      }
      remotePapers.add(attempt.paper);
      await storeAttempt({ ...attempt, owner, synced: true }, null, true);
    }
  }

  function sync(queue = false) {
    const code = codeNow();
    if (!code) return Promise.resolve(false);
    if (running?.code === code) {
      if (queue) running.again = true;
      return running.promise;
    }
    const current = { code, again: false };
    current.promise = (async () => {
      const owner = await ownerOf(code);
      do {
        current.again = false;
        await pull(code, owner);
        await push(code, owner);
        await syncGoals(code, owner);
      } while (current.again);
      return code === codeNow();
    })().catch(() => false).finally(() => {
      if (running === current) running = undefined;
    });
    running = current;
    return current.promise;
  }

  function validRecord(entry) {
    return idPattern.test(entry.id) && Number.isSafeInteger(entry.submittedAt) &&
      entry.submittedAt > 0 && entry.submittedAt < 8640000000000000 &&
      Number.isSafeInteger(entry.score) && Number.isSafeInteger(entry.max) && entry.score >= 0 && entry.score <= entry.max && entry.max > 0;
  }

  function chronological(a, b) {
    return a.submittedAt - b.submittedAt || a.id.localeCompare(b.id);
  }

  async function topicRuns(exam, topic) {
    const code = codeNow();
    const owner = await ownerOf(code);
    const records = await list();
    if (code !== codeNow()) return [];
    return records.filter((entry) => entry.exam === exam && entry.topic === topic && visible(entry, owner) && validRecord(entry))
      .sort(chronological);
  }

  window.lmMockHistory = { put, read, sync, savedStudySpecs, topicRuns, linked: () => Boolean(codeNow()) };

  const hub = document.querySelector('[data-mock-history]');
  if (!hub) return;
  const filter = hub.querySelector('select');
  const items = hub.querySelector('[data-mock-history-items]');
  const syncButton = hub.querySelector('[data-mock-sync]');
  const syncStatus = hub.querySelector('[data-mock-sync-status]');
  const diagnostics = hub.querySelector('[data-mock-diagnostics]');
  const topicOverview = hub.querySelector('[data-mock-topic-progress]');
  const roadmap = hub.querySelector('[data-mock-roadmap]');
  const weekly = hub.querySelector('[data-mock-weekly]');
  const renderWeekly = weekly && window.lmMockWeekly?.mount(weekly);
  const topicData = JSON.parse(hub.querySelector('[data-mock-topics]')?.textContent || 'null');
  const exams = new Map([...filter.options].filter((option) => option.value).map((option) => [option.value, option]));
  const preset = new URLSearchParams(location.search).get('ky-thi');
  if (exams.has(preset)) filter.value = preset;
  filter.parentElement.hidden = false;
  let records = [];
  let drills = [];
  let hasLoaded = false;
  let loadNumber = 0;
  let displayedCode;
  let goals = new Map();
  let goalOwner = '';
  let oldTopics = new Map();
  const scheduleDate = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });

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

  function topicLink(exam, topic, label, button = false) {
    const url = new URL(exams.get(exam).dataset.url, location.href);
    url.searchParams.set('dang', topic);
    const anchor = element('a', label);
    if (button) anchor.className = 'btn btn-ghost';
    anchor.href = url;
    return anchor;
  }

  function mockSpecs(attempt, exam) {
    const revision = attempt.paper?.split(':').at(-1);
    return exam.revisions.includes(revision) ? exam.questions : oldTopics.get(attempt.paper);
  }

  function roadmapInputs(attempts, exam) {
    const weights = {};
    const evidence = new Map();
    for (const q of exam.questions) {
      if (q.type !== 'tl') weights[q.topic] = (weights[q.topic] || 0) + 1;
    }
    for (const attempt of attempts) {
      const specs = mockSpecs(attempt, exam);
      if (!specs || specs.length !== attempt.marks?.length) continue;
      const totals = new Map();
      for (const [index, { topic }] of specs.entries()) {
        const grade = attempt.marks[index];
        if (!grade || grade.blank || !Object.hasOwn(weights, topic)) continue;
        if (!totals.has(topic)) totals.set(topic, { submittedAt: attempt.submittedAt, score: 0, max: 0 });
        const total = totals.get(topic);
        total.score += grade.earned;
        total.max += grade.max;
      }
      for (const [topic, score] of totals) evidence.set(topic, score);
    }
    return { weights, evidence };
  }

  function drawRoadmap(attempts) {
    const engine = window.lmMockRoadmap;
    if (!roadmap || !topicData || !engine) return;
    const title = element('h3', L.roadmap);
    const id = filter.value;
    if (weekly) weekly.hidden = !id || !renderWeekly;
    if (!id) return roadmap.replaceChildren(title, element('p', L.roadmapPick));
    const { weights, evidence } = roadmapInputs(attempts, topicData.exams[id]);
    const practice = drills.filter((entry) => entry.exam === id);
    const rows = engine.plan(weights, practice, evidence);
    if (renderWeekly) {
      const code = displayedCode;
      const owner = goalOwner;
      renderWeekly({
        exam: id, owner, max: topicData.exams[id].maxScore, goal: goals.get(id), rows,
        mocks: attempts, drills: practice, topics: topicData.topics, examUrl: exams.get(id).dataset.url,
        topicLink: (topic, label) => topicLink(id, topic, label),
        save: async (date, target) => {
          const saved = await saveGoal(code, owner, id, date, target);
          if (code === displayedCode) goals.set(id, saved);
          if (code && code === codeNow()) sync(true);
          return saved;
        }
      });
    }
    const first = rows[0];
    const due = rows.filter((row) => row.reason === 'due').length;
    const label = (row) => L.level[row.level - 1];
    const description = (row) => {
      if (!row.source) return L.unseen + ' · ' + label(row);
      const reminder = row.reason === 'due' ? L.dueNow : L.reviewAt + ' ' + scheduleDate.format(engine.dateAt(row.due));
      return (row.source === 'exam' ? L.examScore : L.practiceScore) + ' ' + Math.round(row.score) + '% · ' + label(row) + ' · ' + reminder;
    };
    const next = element('div');
    next.className = 'mock-roadmap-next';
    if (!first || (!evidence.size && !practice.length)) {
      const baseline = element('a', vi ? 'Làm đề thi thử' : 'Take a mock exam');
      baseline.className = 'btn btn-ghost';
      baseline.href = exams.get(id).dataset.url;
      next.append(element('p', L.roadmapStart), baseline);
    } else {
      next.dataset.topic = first.topic;
      next.dataset.reason = first.reason;
      next.dataset.level = first.level;
      next.append(element('h4', L.next + ' · ' + topicData.topics[first.topic]),
        element('p', description(first)), element('p', L.reasons[first.reason]),
        topicLink(id, first.topic, label(first) + ' · ' + L.train, true));
    }
    const schedule = element('details');
    schedule.className = 'mock-roadmap-schedule';
    schedule.open = due > 0;
    schedule.append(element('summary', L.allTopics + (due ? ' · ' + L.due(due) : '')));
    const list = element('ul');
    for (const row of rows) {
      const item = element('li');
      item.append(topicLink(id, row.topic, topicData.topics[row.topic]), element('small', description(row)));
      list.append(item);
    }
    schedule.append(list);
    roadmap.replaceChildren(title, next, schedule);
  }

  function drawTopicOverview() {
    if (!topicOverview || !topicData) return;
    const title = element('h3', L.topicProgress);
    if (!filter.value) return topicOverview.replaceChildren(title, element('p', L.pickTopics));
    const topics = element('ul');
    topics.className = 'mock-topic-overview';
    for (const topic of Object.keys(topicData.exams[filter.value].practice)) {
      const item = element('li');
      const runs = drills.filter((entry) => entry.exam === filter.value && entry.topic === topic);
      const recent = runs.at(-1);
      item.append(topicLink(filter.value, topic, topicData.topics[topic]));
      if (recent) item.append(element('small', L.topicRuns(runs.length) + ' · ' + L.topicLatest + ' ' + scoreText(recent)));
      topics.append(item);
    }
    topicOverview.replaceChildren(title, topics);
  }

  function drawDiagnostics(attempts) {
    if (!diagnostics || !topicData) return;
    const title = element('h3', L.analysis);
    if (!filter.value) return diagnostics.replaceChildren(title, element('p', L.pickExam));
    const exam = topicData.exams[filter.value];
    const rows = new Map();
    for (const attempt of attempts) {
      const revision = attempt.paper?.split(':').at(-1);
      const current = exam.revisions.includes(revision);
      const specs = mockSpecs(attempt, exam);
      if (!specs || specs.length !== attempt.marks?.length) continue;
      for (const [index, { no, topic }] of specs.entries()) {
        const grade = attempt.marks[index];
        if (!grade || !Object.hasOwn(topicData.topics, topic)) continue;
        if (!rows.has(topic)) rows.set(topic, { topic, answered: 0, missed: 0, blank: 0, questions: new Map() });
        const row = rows.get(topic);
        if (grade.blank) row.blank++;
        else {
          row.answered++;
          if (grade.earned < grade.max) row.missed++;
        }
        if (grade.earned < grade.max) row.questions.set((current ? 'current' : revision) + '/' + no, { no, attempt: attempt.id });
      }
    }
    const priorities = [...rows.values()].filter((row) => row.questions.size).sort((a, b) =>
      b.missed / (b.answered || 1) - a.missed / (a.answered || 1) || b.missed - a.missed || b.blank - a.blank);
    const entries = priorities.map((row) => {
      const details = element('details');
      details.className = 'box box-note mock-diagnostic';
      const stats = [L.misses(row.missed, row.answered), row.blank ? L.blank(row.blank) : ''].filter(Boolean).join(' · ');
      details.append(element('summary', topicData.topics[row.topic] + ' · ' + stats));
      const body = element('div');
      body.className = 'box-body';
      if (Object.hasOwn(exam.practice, row.topic)) body.append(topicLink(filter.value, row.topic, L.train, true));
      const retries = element('ul');
      for (const { no, attempt } of [...row.questions.values()].sort((a, b) => a.no - b.no)) {
        const url = new URL(exams.get(filter.value).dataset.url, location.href);
        url.searchParams.set('lan-lam', attempt);
        url.searchParams.set('luyen', no);
        const item = element('li');
        const anchor = element('a', L.retryQuestion(no));
        anchor.href = url;
        item.append(anchor);
        retries.append(item);
      }
      body.append(element('h4', L.drills), retries);
      const suggestions = exam.practice[row.topic] || [];
      if (suggestions.length) {
        const bank = element('ul');
        for (const suggestion of suggestions) {
          const item = element('li');
          const anchor = element('a', L.question(suggestion.no) + ' · ' + (exams.get(suggestion.exam)?.textContent || suggestion.exam.toUpperCase()));
          anchor.href = suggestion.url;
          item.append(anchor);
          bank.append(item);
        }
        body.append(element('h4', L.practice), bank);
      }
      details.append(body);
      return details;
    });
    if (entries.length) {
      entries[0].open = true;
      diagnostics.replaceChildren(title, element('p', L.basis), ...entries);
    } else {
      diagnostics.replaceChildren(title, element('p', rows.size || !attempts.length ? L.noMistakes : L.noTopicData));
    }
  }

  function draw() {
    const attempts = records.filter((entry) => !filter.value || entry.exam === filter.value);
    drawRoadmap(attempts);
    drawDiagnostics(attempts);
    drawTopicOverview();
    if (!attempts.length) {
      items.replaceChildren(element('p', filter.value ? L.empty : L.emptyAll));
      return;
    }
    const table = drawTable(attempts);
    items.replaceChildren(...(filter.value ? [drawTrend(attempts), table] : [table]));
  }

  async function load(refresh = true) {
    const current = ++loadNumber;
    const code = codeNow();
    if (displayedCode !== code) {
      displayedCode = code;
      hasLoaded = false;
      records = [];
      drills = [];
      goals = new Map();
      goalOwner = '';
      if (weekly) weekly.hidden = true;
      diagnostics?.replaceChildren();
      topicOverview?.replaceChildren();
      roadmap?.replaceChildren();
    }
    if (!hasLoaded) items.replaceChildren(element('p', L.loading));
    try {
      const owner = await ownerOf(code);
      const [submissions, savedGoals] = await Promise.all([list(), listGoals()]);
      const values = submissions.filter((entry) => visible(entry, owner) && exams.has(entry.exam) && validRecord(entry))
        .sort(chronological);
      if (current !== loadNumber || code !== codeNow()) return;
      if (topicData) {
        const versions = new Map(values.filter((entry) => !entry.topic && topicData.exams[entry.exam] &&
          typeof entry.paper === 'string' && !topicData.exams[entry.exam].revisions.includes(entry.paper.split(':').at(-1)))
          .map((entry) => [entry.paper, entry]));
        const loaded = await Promise.all([...versions].map(async ([id, record]) =>
          [id, savedStudySpecs(await localPaper(id, record.local === false ? owner : ''))]));
        if (current !== loadNumber || code !== codeNow()) return;
        oldTopics = new Map(loaded);
      }
      const numbers = new Map();
      goals = goalsFor(savedGoals, owner);
      goalOwner = owner;
      drills = values.filter((entry) => entry.topic);
      records = values.filter((entry) => !entry.topic)
        .map((entry) => {
          const number = (numbers.get(entry.exam) || 0) + 1;
          numbers.set(entry.exam, number);
          return { ...entry, number };
        });
      hasLoaded = true;
      draw();
      if (!syncStatus) return;
      syncButton.hidden = !code;
      if (!code) syncStatus.textContent = L.local;
      else if (refresh) {
        syncButton.disabled = true;
        syncStatus.textContent = L.syncing;
        const success = await sync();
        if (current !== loadNumber || code !== codeNow()) return;
        const render = load(false);
        const renderNumber = loadNumber;
        await render;
        if (renderNumber !== loadNumber || code !== codeNow()) return;
        syncButton.disabled = false;
        syncStatus.textContent = success ? L.synced : L.failed;
      }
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
  window.addEventListener('online', () => load());
  window.addEventListener('storage', (event) => { if (event.key === 'lm-code' || event.key === null) load(); });
  syncButton?.addEventListener('click', () => load());
  load();
})();
