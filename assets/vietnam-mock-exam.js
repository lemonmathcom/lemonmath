(async () => {
  'use strict';

  function markSelection(key, steps, answer) {
    const correct = key.filter((choice) => answer.includes(choice)).length;
    if (correct !== answer.length) return 0;
    if (correct === key.length) return steps.at(-1);
    // Intermediate scores describe explicitly credited subsets. The last entry is the full score.
    return correct < steps.length - 1 ? steps[correct] : 0;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { markSelection };
    return;
  }

  const exam = document.querySelector('[data-mock-exam]');
  if (!exam) return;

  const vi = document.documentElement.lang === 'vi';
  const L = vi ? {
    result: 'Kết quả bài làm', submitted: 'Bạn đã nộp bài.', expired: 'Hết giờ. Hệ thống đã tự nộp bài.',
    progress: (done, total) => `${done}/${total} câu đã làm`,
    score: (points, total) => `Điểm chấm tự động: ${points}/${total}`,
    correct: (done, total) => `${done}/${total} câu được điểm tối đa`,
    blanks: (count) => `${count} câu chấm tự động còn bỏ trống`,
    confirm: (count) => `Còn ${count} câu chấm tự động chưa làm hoặc chưa hoàn tất. Bạn vẫn muốn nộp bài?`,
    full: 'Đúng', partial: 'Đúng một phần', wrong: 'Sai', empty: 'Bỏ trống',
    view: 'Xem lời giải', all: 'Xem đáp án và lời giải', retry: 'Làm lại đề',
    written: 'Tự đối chiếu phần tự luận với lời giải.',
    writtenNote: 'Điểm trên dành cho phần hệ thống chấm. Phần tự luận có tối đa 3 điểm để bạn tự đối chiếu với lời giải.',
    archived: 'Bài đã nộp', back: 'Quay lại trang làm đề', saved: 'Đã lưu vào lịch sử trên trình duyệt này.',
    saving: 'Đang lưu kết quả…', saveFailed: 'Trình duyệt chưa lưu được kết quả.', trySave: 'Thử lưu lại',
    missing: 'Không tìm thấy bài đã nộp. Hãy dùng mã học tập đã lưu bài này để đồng bộ.',
    unavailable: 'Trình duyệt hiện không mở được bài đã nộp.',
    syncing: 'Đã lưu trên trình duyệt, đang đồng bộ…', synced: 'Đã lưu và đồng bộ bằng mã học tập.',
    syncLater: 'Đã lưu trên trình duyệt. Mở Lịch sử làm đề để thử đồng bộ lại.',
    loading: 'Đang mở bài đã nộp…', date: 'Ngày nộp', elapsed: 'Thời gian làm bài', history: 'Xem lịch sử làm đề',
    retryMisses: 'Làm lại câu mất điểm', retryTitle: 'Luyện lại câu mất điểm',
    retryHint: 'Làm lại câu sai, câu được điểm một phần và câu bỏ trống. Lượt luyện này giữ nguyên điểm của bài đã nộp.',
    checkRetry: 'Chấm lượt luyện', retryAgain: 'Làm lại lượt luyện', retryBack: 'Xem bài đã nộp',
    retryUnavailable: 'Chưa thể chấm lại câu đã chọn. Bạn có thể mở bài đã nộp để xem lời giải.',
    topicTitle: 'Luyện theo dạng Toán', topicArchived: 'Bộ luyện đã nộp',
    topicHelp: 'Mỗi câu tối đa 1 điểm. Câu đúng/sai và ghép cặp tính điểm theo số ý đúng. Lượt luyện có điểm riêng.',
    topicSize: (n) => n + ' câu trong bộ này', topicNext: 'Tạo bộ mới',
    topicProgress: 'Tiến bộ ở dạng này', topicEmpty: 'Chưa có lượt luyện nào ở dạng này.',
    topicLatest: 'Gần nhất', topicBest: 'Cao nhất', topicChange: 'so với lượt trước',
    topicReview: 'Xem bài', topicList: 'Xem các dạng Toán', topicLoad: 'Đang ghép câu hỏi từ ngân hàng…',
    topicFailed: 'Chưa tải được bộ câu hỏi. Hãy thử lại.', topicRetryLoad: 'Tải lại bộ câu hỏi',
    roadmap: 'Xem lộ trình ôn', topicLevel: ['Củng cố', 'Nâng cao'],
    levelRule: 'Hai lượt củng cố liên tiếp đạt từ 80% sẽ mở bộ nâng cao cho dạng này.',
    advancedRule: 'Bộ luyện ưu tiên câu nâng cao. Nếu đạt dưới 65%, lượt sau sẽ quay về củng cố.',
    promoted: 'Bạn đã mở mức nâng cao cho dạng này.', resetLevel: 'Lượt tiếp theo sẽ củng cố lại dạng này.',
    generating: 'Đang ghép đề theo cấu trúc kì thi…', generated: 'Đề mới từ ngân hàng câu hỏi',
    generateFailed: 'Chưa tạo được đề. Hãy kiểm tra kết nối và thử lại.', generateAgain: 'Tạo đề khác',
    generateRetry: 'Thử tạo lại', fixedPaper: 'Mở đề mẫu'
  } : {
    result: 'Exam results', submitted: 'Your exam was submitted.', expired: 'Time is up. Your exam was submitted automatically.',
    progress: (done, total) => `${done}/${total} questions complete`,
    score: (points, total) => `Automatically marked score: ${points}/${total}`,
    correct: (done, total) => `${done}/${total} questions earned full marks`,
    blanks: (count) => `${count} automatically marked questions left blank`,
    confirm: (count) => `${count} automatically marked questions are blank or incomplete. Submit anyway?`,
    full: 'Correct', partial: 'Partly correct', wrong: 'Incorrect', empty: 'Unanswered',
    view: 'View solution', all: 'View answers and worked solutions', retry: 'Retake this exam',
    written: 'Compare your written response with the worked solution.',
    writtenNote: 'This score covers the automatically marked questions. Use the worked solutions to check the written section, worth up to 3 marks.',
    archived: 'Submitted work', back: 'Back to the mock exam', saved: 'Saved to the history in this browser.',
    saving: 'Saving your result…', saveFailed: 'This browser could not save your result.', trySave: 'Try saving again',
    missing: 'This attempt was not found. Sync with the learning code that saved it.',
    unavailable: 'This browser could not open the submitted attempt.',
    syncing: 'Saved in this browser. Syncing…', synced: 'Saved and synced with your learning code.',
    syncLater: 'Saved in this browser. Open exam history to try syncing again.',
    loading: 'Opening submitted work…', date: 'Submitted', elapsed: 'Time taken', history: 'View exam history',
    retryMisses: 'Retry missed questions', retryTitle: 'Retry missed questions',
    retryHint: 'Try incorrect, partially correct and unanswered questions again. This practice keeps your original score.',
    checkRetry: 'Check practice answers', retryAgain: 'Practise again', retryBack: 'View submitted work',
    retryUnavailable: 'This question cannot be marked again here. Open your submitted work to review the solution.',
    topicTitle: 'Practise by topic', topicArchived: 'Submitted practice set',
    topicHelp: 'Each question is worth one point. True/false and matching give credit for each correct part. Practice scores are saved separately.',
    topicSize: (n) => n + (n === 1 ? ' question in this set' : ' questions in this set'), topicNext: 'Generate a new set',
    topicProgress: 'Progress on this topic', topicEmpty: 'You have no practice results for this topic yet.',
    topicLatest: 'Latest', topicBest: 'Best', topicChange: 'since the previous set',
    topicReview: 'Review', topicList: 'View maths topics', topicLoad: 'Building a set from the question bank…',
    topicFailed: 'The question set could not load. Please try again.', topicRetryLoad: 'Reload question set',
    roadmap: 'View study plan', topicLevel: ['Consolidation', 'Advanced'],
    levelRule: 'Two consecutive consolidation sets at 80% or higher unlock advanced practice for this topic.',
    advancedRule: 'This set prioritises advanced questions. A score below 65% moves the next set back to consolidation.',
    promoted: 'You unlocked advanced practice for this topic.', resetLevel: 'The next set will consolidate this topic.',
    generating: 'Assembling a mock in the exam format…', generated: 'New mock from the question bank',
    generateFailed: 'Could not create the mock. Check your connection and try again.', generateAgain: 'Create another mock',
    generateRetry: 'Try again', fixedPaper: 'Open the sample mock'
  };
  const query = (name) => exam.querySelector(`[data-mock-${name}]`);
  const params = new URLSearchParams(location.search);
  const archiveId = params.get('lan-lam');
  const retryMode = params.get('luyen');
  const topicMode = params.get('dang');
  const generateMode = !archiveId && !topicMode && params.get('tao-de');
  function newMockUrl(another = false) {
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('tao-de', another ? 'moi' : '1');
    return url;
  }
  let generatedQuestions;
  if (generateMode) {
    const live = query('live');
    const status = query('generate-status');
    live.hidden = true;
    query('generate-link').hidden = true;
    status.hidden = false;
    status.textContent = L.generating;
    try {
      const generated = await window.lmMockGenerator.load(exam, generateMode);
      const paper = window.lmMockGenerator.render(generated.draw, vi, (html) => snapshotMarkup(html, false));
      const content = query('questions');
      const numberHint = document.getElementById('mock-number-hint');
      content.replaceChildren(numberHint, paper.questions);
      generatedQuestions = content.innerHTML;
      query('keys').textContent = JSON.stringify(paper.specs);
      query('review').content.replaceChildren(paper.review);
      query('intro').prepend(element('h2', L.generated));
      exam.dataset.revision = generated.revision;
      status.hidden = true;
      live.hidden = false;
    } catch (_) {
      status.replaceChildren(L.generateFailed, ' ', link(location.href, L.generateRetry), ' · ', link(location.pathname, L.fixedPaper));
      return;
    }
  }
  const form = query('form');
  const intro = query('intro');
  const startButton = query('start');
  const toolbar = query('toolbar');
  const clock = query('clock');
  const progress = query('progress');
  const result = query('result');
  const bottom = query('bottom');
  const review = query('review');
  const hint = document.getElementById('mock-number-hint');
  const duration = Number(exam.dataset.minutes) * 60000;
  const storageKey = `lm-mock:${location.pathname}:${exam.dataset.revision}`;
  const locale = vi ? 'vi-VN' : 'en';
  const scoreFormat = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  const points = (value) => scoreFormat.format(value / 100);
  const specs = JSON.parse(query('keys').textContent);
  const questions = bindQuestions(form, specs);
  const historyHref = exam.querySelector('a[href$="#lich-su"]')?.href;
  const roadmapHref = exam.querySelector('a[href$="#lo-trinh"]')?.href;
  const studyTopics = JSON.parse(query('study-topics')?.textContent || '{}');
  let attempt;
  let interval;

  function bindQuestions(container, questions) {
    return questions.map((spec) => {
      const card = container.querySelector('#cau-' + spec.no);
      return {
        ...spec,
        selectable: spec.type === 'mc' || spec.type === 'multi',
        fields: [...card.querySelectorAll('input, select, textarea')],
        feedback: card.querySelector('[data-mock-feedback]')
      };
    });
  }

  function save() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(attempt));
    } catch (_) {
      // The current attempt still works if the browser blocks session storage.
    }
  }

  function restore() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      if (saved && Number.isFinite(saved.deadline) && Array.isArray(saved.answers) &&
          saved.answers.length === questions.length &&
          saved.answers.every((answer) => Array.isArray(answer) && answer.every((value) => typeof value === 'string'))) {
        return saved;
      }
    } catch (_) {
      // A missing or damaged attempt leaves the exam ready to start.
    }
    return null;
  }

  function readAnswers(paperQuestions = questions) {
    return paperQuestions.map(({ selectable, fields }) => selectable
      ? fields.filter((field) => field.checked).map((field) => field.value)
      : fields.map((field) => field.value));
  }

  function complete(answer) {
    return answer.length > 0 && answer.every((value) => value.trim());
  }

  function readNumber(input) {
    const value = input.trim().replace(/\u2212/g, '-').replace(',', '.');
    const fraction = /^([+-]?\d+)\s*\/\s*(\d+)$/.exec(value);
    if (fraction && BigInt(fraction[2]) !== 0n) return [BigInt(fraction[1]), BigInt(fraction[2])];
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) return null;
    const decimals = value.split('.')[1] || '';
    return [BigInt(value.replace('.', '')), 10n ** BigInt(decimals.length)];
  }

  function sameNumber(value, key) {
    if (!value || value.length > 36) return false;
    const entered = readNumber(value);
    if (!entered) return false;
    const expected = readNumber(key);
    return entered[0] * expected[1] === expected[0] * entered[1];
  }

  function mark(question, answer) {
    const { type, key, steps, selectable } = question;
    const max = steps.at(-1);
    const blank = !answer.some((value) => value.trim());
    let earned = 0;
    if (selectable) {
      earned = markSelection(key, steps, answer);
    } else {
      const correct = key.filter((value, index) => type === 'sa' ? sameNumber(answer[index], value) : answer[index] === value).length;
      earned = steps.length === key.length + 1 ? steps[correct] : correct === key.length ? max : 0;
    }
    return { earned, max, blank };
  }

  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function link(hash, text) {
    const anchor = element('a', text);
    anchor.href = hash;
    return anchor;
  }

  function openSolution(hash) {
    if (!/^#loi-giai-\d+$/.test(hash)) return;
    const detail = document.getElementById(hash.slice(1));
    if (detail) detail.open = true;
  }

  function renderMarks(paperQuestions, marks) {
    paperQuestions.forEach((question, index) => {
      question.fields.forEach((field) => { field.disabled = true; });
      const score = marks[index];
      let message = L.written;
      if (score) {
        const status = score.blank ? L.empty : score.earned === score.max ? L.full : score.earned > 0 ? L.partial : L.wrong;
        message = `${status} · ${points(score.earned)}/${points(score.max)}`;
      }
      question.feedback.replaceChildren(element('strong', message), ' · ', link('#loi-giai-' + question.no, L.view));
      question.feedback.hidden = false;
    });
  }

  function renderSummary(container, title, record) {
    const scores = record.marks.filter(Boolean);
    const blanks = scores.filter((entry) => entry.blank).length;
    const full = scores.filter((entry) => entry.earned === entry.max).length;
    const timing = [L.date + ' ' + dateFormat.format(record.submittedAt)];
    if (Number.isFinite(record.elapsed)) {
      const seconds = Math.floor(record.elapsed / 1000);
      timing.push(L.elapsed + ' ' + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0'));
    }
    container.replaceChildren(element('h2', title), element('p', timing.join(' · ')),
      element('p', record.expired ? L.expired : L.submitted),
      element('strong', L.score(points(record.score), points(record.max))),
      element('p', [L.correct(full, scores.length), blanks ? L.blanks(blanks) : ''].filter(Boolean).join(' · ')));
    if (scores.length < record.marks.length) container.append(element('p', L.writtenNote));
  }

  function renderMath(container) {
    if (!window.katex) return;
    for (const formula of container.querySelectorAll('.lm-m')) {
      const output = document.createElement('span');
      window.katex.render(formula.textContent, output, {
        displayMode: formula.classList.contains('lm-d'), throwOnError: false, strict: 'ignore', trust: false
      });
      formula.replaceWith(...output.childNodes);
    }
    window.lmFitMath?.();
  }

  async function archiveAttempt(record, paper, status, onSaved) {
    status.replaceChildren(L.saving);
    try {
      if (!paper) throw new Error('Exam snapshot is unavailable');
      await window.lmMockHistory.put(record, paper);
      onSaved?.();
      if (window.lmMockHistory.linked()) {
        status.replaceChildren(L.syncing);
        const synced = await window.lmMockHistory.sync(true);
        status.replaceChildren(synced ? L.synced : L.syncLater);
      } else status.replaceChildren(L.saved);
    } catch (_) {
      const retry = element('button', L.trySave);
      retry.type = 'button';
      retry.className = 'btn btn-ghost';
      retry.addEventListener('click', () => archiveAttempt(record, paper, status, onSaved));
      status.replaceChildren(L.saveFailed + ' ', retry);
    }
  }

  function renderResult(focus) {
    toolbar.hidden = true;
    bottom.hidden = true;
    hint.hidden = true;
    const marks = questions.map((question, index) => question.type === 'tl' ? null : mark(question, attempt.answers[index]));
    const record = {
      id: attempt.id, exam: exam.dataset.mockExam, paper: exam.dataset.mockExam + ':' + locale + ':' + exam.dataset.revision,
      submittedAt: attempt.submittedAt,
      elapsed: Number.isFinite(attempt.startedAt) ? Math.max(0, attempt.submittedAt - attempt.startedAt) : null,
      expired: attempt.expired, answers: attempt.answers, marks,
      score: marks.reduce((sum, entry) => sum + (entry?.earned || 0), 0),
      max: marks.reduce((sum, entry) => sum + (entry?.max || 0), 0)
    };
    const questionContent = query('questions');
    let paper;
    if (questionContent) {
      const meta = document.createElement('template');
      meta.dataset.mockStudySpecs = '';
      meta.content.append(document.createTextNode(JSON.stringify(specs)));
      paper = {
        id: record.paper, lang: document.documentElement.lang,
        specs: specs.map(({ no, type }) => ({ no, type })),
        questions: (generatedQuestions ?? questionContent.innerHTML) + meta.outerHTML, solutions: review.innerHTML
      };
    }
    const status = element('p', '');
    status.setAttribute('role', 'status');
    archiveAttempt(record, paper, status);
    renderMarks(questions, marks);
    const actions = element('div', '');
    actions.className = 'mock-actions';
    const retry = element('button', L.retry);
    retry.type = 'button';
    retry.dataset.mockRetry = '';
    retry.className = 'btn btn-ghost';
    retry.addEventListener('click', start);
    actions.append(link('#dap-an', L.all), retry);
    if (generateMode) actions.append(link(newMockUrl(true), L.generateAgain));
    if (historyHref) actions.append(link(historyHref, L.history));
    if (roadmapHref) actions.append(link(roadmapHref, L.roadmap));
    if (marks.some(lostMarks)) actions.append(link(attemptUrl(attempt.id, 'tap'), L.retryMisses));
    renderSummary(result, L.result, record);
    result.append(status, actions);
    form.after(review.content.cloneNode(true));
    renderMath(query('solutions'));
    openSolution(location.hash);
    result.hidden = false;
    if (focus) {
      // After the submit control disappears, WebKit may keep the old scroll position.
      requestAnimationFrame(() => {
        if (result.hidden) return;
        result.focus({ preventScroll: true });
        result.scrollIntoView({ block: 'start', behavior: 'instant' });
      });
    }
  }

  function finish(expired, focus = true) {
    clearInterval(interval);
    attempt.submitted = true;
    attempt.expired = expired;
    attempt.id ||= crypto.randomUUID();
    attempt.submittedAt = expired ? attempt.deadline : Date.now();
    save();
    renderResult(focus);
  }

  function tick() {
    if (!attempt || attempt.submitted) return;
    const seconds = Math.max(0, Math.ceil((attempt.deadline - Date.now()) / 1000));
    clock.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    toolbar.classList.toggle('mock-time-low', seconds <= 60);
    if (seconds === 0) finish(true);
  }

  function showActive() {
    toolbar.hidden = false;
    bottom.hidden = false;
    hint.hidden = false;
    progress.textContent = L.progress(attempt.answers.filter(complete).length, questions.length);
    if (generateMode) renderMath(query('questions'));
    tick();
    if (!attempt.submitted) interval = setInterval(tick, 250);
  }

  function start() {
    query('solutions')?.remove();
    result.hidden = true;
    form.reset();
    questions.forEach(({ fields, feedback }) => {
      fields.forEach((field) => { field.disabled = false; });
      feedback.hidden = true;
    });
    const startedAt = Date.now();
    attempt = { id: crypto.randomUUID(), startedAt, deadline: startedAt + duration, answers: readAnswers(), submitted: false };
    save();
    intro.hidden = true;
    form.hidden = false;
    showActive();
    toolbar.focus();
  }

  form.addEventListener('input', () => {
    if (!attempt || attempt.submitted) return;
    if (Date.now() >= attempt.deadline) {
      // Restore the last in-time answer if an input event arrives after the deadline.
      fillAnswers(attempt.answers);
      finish(true);
      return;
    }
    attempt.answers = readAnswers();
    progress.textContent = L.progress(attempt.answers.filter(complete).length, questions.length);
    save();
  });

  form.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.isComposing && event.target.matches('input[type="text"]')) event.preventDefault();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!attempt || attempt.submitted) return;
    if (Date.now() >= attempt.deadline) return finish(true);
    const unanswered = questions.filter((question, index) => question.type !== 'tl' && !complete(attempt.answers[index])).length;
    if (unanswered && !window.confirm(L.confirm(unanswered))) {
      tick();
      return;
    }
    finish(Date.now() >= attempt.deadline);
  });

  function fillAnswers(answers, paperQuestions = questions) {
    paperQuestions.forEach(({ selectable, fields }, index) => {
      const answer = answers[index];
      fields.forEach((field, part) => {
        if (selectable) field.checked = answer.includes(field.value);
        else field.value = answer[part] || '';
      });
    });
  }

  function snapshotMarkup(html, fromCloud) {
    const markup = window.DOMPurify.sanitize(html, {
      RETURN_DOM_FRAGMENT: true,
      USE_PROFILES: { html: true, mathMl: true, svg: true }, ADD_TAGS: ['lm-fr', 'lm-n', 'lm-s', 'lm-d', 'lm-fb'],
      FORBID_TAGS: ['button', 'form', 'iframe', 'style', 'template', 'audio', 'video', 'source'],
      FORBID_ATTR: ['is', 'form', 'action', 'formaction', 'formmethod', 'ping', 'srcset', ...(fromCloud ? ['style'] : [])]
    });
    if (fromCloud) {
      for (const image of markup.querySelectorAll('img[src]')) {
        try {
          const source = new URL(image.getAttribute('src'), location.href);
          if (source.origin !== location.origin || !source.pathname.startsWith('/assets/')) image.removeAttribute('src');
        } catch (_) { image.removeAttribute('src'); }
      }
    }
    return markup;
  }

  const lostMarks = (score) => score && score.earned < score.max;

  function attemptUrl(id, retry) {
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('lan-lam', id);
    if (retry) url.searchParams.set('luyen', retry);
    return url;
  }

  function topicUrl(topic) {
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('dang', topic);
    return url;
  }

  function drawTopicScores(container, runs) {
    const title = element('h3', L.topicProgress);
    if (!runs.length) {
      container.replaceChildren(title, element('p', L.topicEmpty));
      return;
    }
    const percent = (entry) => Math.round(100 * entry.score / entry.max);
    const latest = percent(runs.at(-1));
    const best = runs.reduce((high, entry) => Math.max(high, percent(entry)), 0);
    const difference = runs.length > 1 ? latest - percent(runs.at(-2)) : null;
    const change = difference === null ? '' : ' · ' + (difference > 0 ? '+' : '') + difference + ' ' +
      (vi ? 'điểm phần trăm ' : 'percentage points ') + L.topicChange;
    const summary = element('p', L.topicLatest + ' ' + latest + '% · ' + L.topicBest + ' ' + best + '%' + change);
    const history = element('ol', '');
    history.reversed = true;
    for (const entry of [...runs].reverse()) {
      const row = element('li', dateFormat.format(entry.submittedAt) + ' · ' + L.topicLevel[(entry.level || 1) - 1] + ' · ' +
        points(entry.score) + '/' + points(entry.max) + ' (' + percent(entry) + '%) · ');
      row.append(link(attemptUrl(entry.id), L.topicReview));
      history.append(row);
    }
    container.replaceChildren(title, summary, history);
  }

  function chooseTopicQuestions(pool, runs, examId, previous, level) {
    const byRef = new Map(pool.map((item) => [item.ref, item.variant]));
    const used = new Map();
    for (const [index, run] of runs.entries()) {
      for (const ref of run.refs || []) used.set(byRef.get(ref), index + 1);
    }
    for (const item of previous) used.set(item.variant, runs.length + 1);
    const candidates = pool.filter((item) => !item.exclude.includes(examId)).map((item) => ({ item, order: Math.random() }));
    const own = (item) => item.ref.startsWith(examId + '/');
    const preferred = (item) => (item.level || 1) === level;
    candidates.sort((a, b) => (used.get(a.item.variant) || 0) - (used.get(b.item.variant) || 0) ||
      Number(preferred(b.item)) - Number(preferred(a.item)) || Number(own(b.item)) - Number(own(a.item)) || a.order - b.order);
    const chosen = new Map();
    for (const { item } of candidates) {
      if (preferred(item) && !chosen.has(item.variant)) chosen.set(item.variant, item);
      if (chosen.size === 3) break;
    }
    for (const { item } of candidates) {
      if (!chosen.has(item.variant)) chosen.set(item.variant, item);
      if (chosen.size === 5) break;
    }
    return [...chosen.values()].sort((a, b) => (a.level || 1) - (b.level || 1));
  }

  function topicBatch(batch, numberHint) {
    const qset = element('div', '');
    if (batch.some((item) => item.type === 'sa')) {
      const hint = element('p', numberHint);
      hint.id = 'mock-number-hint';
      qset.append(hint);
    }
    const solutions = element('section', '');
    solutions.id = 'dap-an';
    solutions.dataset.mockSolutions = '';
    const grading = batch.map(({ type, key, steps }, index) => ({ no: index + 1, type, key, steps }));
    grading.forEach(({ no }, index) => {
      const item = batch[index];
      const label = (vi ? 'Câu ' : 'Question ') + no;
      const card = element('section', '');
      card.id = 'cau-' + no;
      card.dataset.mockRef = item.ref;
      card.dataset.mockDifficulty = item.level || 1;
      card.className = 'box box-exercise';
      const heading = element('h3', label);
      heading.className = 'box-title';
      const body = element('div', '');
      body.className = 'box-body';
      body.append(snapshotMarkup(item.body, false));
      for (const field of body.querySelectorAll('[name]')) field.name = field.name.replace(/^q1\b/, 'q' + no);
      const feedback = element('p', '');
      feedback.dataset.mockFeedback = '';
      feedback.hidden = true;
      body.append(feedback);
      card.append(heading, body);
      qset.append(card);
      const detail = element('details', '');
      detail.id = 'loi-giai-' + no;
      detail.className = 'box box-solution';
      const explanation = element('div', '');
      explanation.className = 'box-body';
      explanation.append(snapshotMarkup(item.solution, false), link('#cau-' + no, label));
      detail.append(element('summary', label), explanation);
      solutions.append(detail);
    });
    return { grading, qset, solutions };
  }

  function showTopic(topic) {
    const target = query('archive');
    const numberHint = hint.textContent;
    query('live').remove();
    target.hidden = false;
    const overview = element('section', '');
    overview.className = 'mock-topic-scores';
    overview.id = 'tien-bo-dang';
    const activity = element('section', '');
    activity.dataset.mockTopicSet = '';
    const title = element('h2', L.topicTitle + ' · ' + (studyTopics[topic] || ''));
    const listUrl = historyHref?.replace('#lich-su', '#luyen-theo-dang');
    target.replaceChildren(title);
    if (listUrl) target.append(link(listUrl, L.topicList));
    if (roadmapHref) target.append(' · ', link(roadmapHref, L.roadmap));
    if (!Object.hasOwn(studyTopics, topic)) {
      target.append(element('p', L.topicFailed));
      return;
    }
    const help = element('p', L.topicHelp + ' ');
    help.append(link('#tien-bo-dang', L.topicProgress));
    target.append(help, activity, overview);
    const examId = exam.dataset.mockExam;
    let pool;
    let runs = [];
    let previous = [];
    let displayNumber = 0;
    const levelAfter = (runs) => window.lmMockRoadmap?.levelAfter(runs) || 1;

    async function refresh() {
      const current = ++displayNumber;
      const results = await window.lmMockHistory.topicRuns(examId, topic).catch(() => runs);
      if (current !== displayNumber) return;
      runs = results;
      drawTopicScores(overview, runs);
    }

    function generate(focus = false) {
      const level = levelAfter(runs);
      const batch = chooseTopicQuestions(pool, runs, examId, previous, level);
      previous = batch;
      if (!batch.length) {
        activity.replaceChildren(element('p', L.topicFailed));
        return;
      }
      const startedAt = Date.now();
      const panel = element('form', '');
      panel.dataset.mockForm = '';
      panel.autocomplete = 'off';
      const { grading, qset, solutions } = topicBatch(batch, numberHint);
      const check = element('button', L.checkRetry);
      check.type = 'submit';
      check.className = 'btn';
      panel.append(qset, check);
      const paperQuestions = bindQuestions(qset, grading);
      const summary = element('section', '');
      summary.className = 'box box-note mock-result';
      summary.hidden = true;
      summary.tabIndex = -1;
      panel.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (check.disabled) return;
        const answers = readAnswers(paperQuestions);
        const unanswered = answers.filter((answer) => !complete(answer)).length;
        if (unanswered && !window.confirm(L.confirm(unanswered))) return;
        check.disabled = true;
        const submittedAt = Date.now();
        const marks = paperQuestions.map((question, index) => mark(question, answers[index]));
        const fingerprint = JSON.stringify(['topic', examId, topic, locale, batch.map((item) => [item.ref, item.version])]);
        const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(fingerprint));
        const hash = Array.from(new Uint8Array(bytes).slice(0, 6), (byte) => byte.toString(16).padStart(2, '0')).join('');
        const paperId = [examId, locale, hash].join(':');
        const elapsed = Math.max(0, submittedAt - startedAt);
        const record = {
          id: crypto.randomUUID(), exam: examId, paper: paperId, topic, level, refs: batch.map((item) => item.ref),
          submittedAt, elapsed: elapsed <= 180 * 60000 ? elapsed : null,
          expired: false, answers, marks, score: marks.reduce((total, score) => total + score.earned, 0), max: marks.length * 100
        };
        const paper = {
          id: paperId, lang: document.documentElement.lang, specs: grading.map(({ no, type }) => ({ no, type })),
          questions: qset.innerHTML, solutions: solutions.outerHTML
        };
        const status = element('p', '');
        status.setAttribute('role', 'status');
        const next = element('button', L.topicNext);
        next.type = 'button';
        next.className = 'btn btn-ghost';
        next.addEventListener('click', async () => {
          next.disabled = true;
          await refresh();
          generate(true);
        });
        renderMarks(paperQuestions, marks);
        check.hidden = true;
        renderSummary(summary, L.result, record);
        const actions = element('div', '');
        actions.className = 'mock-actions';
        actions.append(link('#dap-an', L.all), next);
        if (roadmapHref) actions.append(link(roadmapHref, L.roadmap));
        const upcoming = levelAfter([...runs, record]);
        if (upcoming !== level) summary.append(element('p', upcoming === 2 ? L.promoted : L.resetLevel));
        summary.append(status, actions);
        summary.hidden = false;
        panel.after(solutions);
        renderMath(solutions);
        summary.focus();
        archiveAttempt(record, paper, status, refresh);
      });
      panel.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.isComposing && event.target.matches('input[type="text"]')) event.preventDefault();
      });
      const display = element('p', L.topicLevel[level - 1] + ' · ' + L.topicSize(batch.length));
      display.dataset.mockPracticeLevel = level;
      activity.replaceChildren(display, element('p', level === 2 ? L.advancedRule : L.levelRule), summary, panel);
      renderMath(qset);
      if (focus) {
        panel.tabIndex = -1;
        panel.focus();
      }
    }

    async function loadTopic() {
      activity.replaceChildren(element('p', L.topicLoad));
      try {
        const sync = window.lmMockHistory?.linked()
          ? Promise.race([window.lmMockHistory.sync(), new Promise((resolve) => setTimeout(resolve, 1800))])
          : Promise.resolve();
        const [response] = await Promise.all([fetch(exam.dataset.topicRoot + topic + '.json'), sync]);
        if (!response.ok) throw new Error('Question bank unavailable');
        pool = await response.json();
        await refresh();
        generate();
      } catch (_) {
        const retry = element('button', L.topicRetryLoad);
        retry.type = 'button';
        retry.className = 'btn btn-ghost';
        retry.addEventListener('click', loadTopic);
        activity.replaceChildren(element('p', L.topicFailed), retry);
      }
    }
    loadTopic();
    if (window.lmMockHistory?.linked()) window.lmMockHistory.sync().then(refresh);
  }

  function renderRetake(target, saved, currentPaper) {
    const { record, paper } = saved;
    const back = link(attemptUrl(record.id), L.retryBack);
    const archivedSpecs = window.lmMockHistory.savedStudySpecs(paper);
    const sameEdition = [exam.dataset.revision, exam.dataset.alternateRevision].includes(record.paper.split(':').at(-1));
    const grading = archivedSpecs || (sameEdition ? specs : null);
    const selected = grading?.filter((spec, index) => lostMarks(record.marks[index]) &&
      (retryMode === 'tap' || String(spec.no) === retryMode));
    if (!selected?.length) {
      target.replaceChildren(element('h2', L.retryTitle), element('p', L.retryUnavailable), back);
      return;
    }

    const useArchive = Boolean(archivedSpecs);
    const archiveLanguage = useArchive ? paper.lang : document.documentElement.lang;
    const questionsNode = element('div', '');
    questionsNode.lang = archiveLanguage;
    questionsNode.append(useArchive ? snapshotMarkup(paper.questions, record.local === false) : currentPaper.questions);
    const chosen = new Set(selected.map((spec) => 'cau-' + spec.no));
    const groups = [...questionsNode.querySelectorAll('[data-mock-group]')];
    for (const group of groups) {
      const cards = [...group.querySelectorAll('section[id^="cau-"]')];
      if (!cards.some((card) => chosen.has(card.id))) group.remove();
      else cards.filter((card) => !chosen.has(card.id)).forEach((card) => card.remove());
    }
    questionsNode.querySelectorAll(':scope > ul, :scope > h2').forEach((element) => element.remove());
    const retake = element('form', '');
    retake.dataset.mockForm = '';
    retake.autocomplete = 'off';
    retake.append(questionsNode);
    const check = element('button', L.checkRetry);
    check.type = 'submit';
    check.className = 'btn';
    retake.append(check);
    const retakeQuestions = bindQuestions(questionsNode, selected);
    retake.reset();
    const reviewNode = element('div', '');
    reviewNode.lang = archiveLanguage;
    reviewNode.dataset.mockSolutions = '';
    reviewNode.id = 'dap-an';
    reviewNode.hidden = true;
    const solutionMarkup = useArchive ? snapshotMarkup(paper.solutions, record.local === false) : currentPaper.solutions;
    for (const spec of selected) {
      const detail = solutionMarkup.querySelector('#loi-giai-' + spec.no);
      if (detail) reviewNode.append(detail);
    }
    const result = element('p', '');
    result.setAttribute('role', 'status');
    result.tabIndex = -1;
    const again = element('button', L.retryAgain);
    again.type = 'button';
    again.className = 'btn btn-ghost';
    again.hidden = true;
    again.addEventListener('click', () => {
      retake.reset();
      retakeQuestions.forEach(({ fields, feedback }) => {
        fields.forEach((field) => { field.disabled = false; });
        feedback.hidden = true;
      });
      reviewNode.hidden = true;
      check.hidden = false;
      again.hidden = true;
      result.textContent = '';
      retakeQuestions[0].fields[0]?.focus();
    });
    retake.addEventListener('submit', (event) => {
      event.preventDefault();
      if (check.hidden) return;
      const answers = readAnswers(retakeQuestions);
      const scores = retakeQuestions.map((spec, index) => mark(spec, answers[index]));
      renderMarks(retakeQuestions, scores);
      result.textContent = L.correct(scores.filter((score) => score.earned === score.max).length, scores.length);
      check.hidden = true;
      again.hidden = false;
      reviewNode.hidden = false;
      renderMath(reviewNode);
      result.focus();
    });
    target.replaceChildren(element('h2', L.retryTitle), element('p', L.retryHint), back, retake, result, again, reviewNode);
    renderMath(questionsNode);
    target.querySelector('h2').tabIndex = -1;
    target.querySelector('h2').focus();
  }

  async function showArchive(id) {
    const target = query('archive');
    const back = link(location.pathname, L.back);
    const currentPaper = retryMode && {
      questions: query('questions').cloneNode(true), solutions: review.content.cloneNode(true)
    };
    query('live').remove();
    query('generate-link').hidden = true;
    target.append(element('p', L.loading), back);
    target.hidden = false;
    try {
      let saved = await window.lmMockHistory.read(id);
      if (!saved && window.lmMockHistory.linked() && await window.lmMockHistory.sync()) {
        saved = await window.lmMockHistory.read(id);
      }
      if (!saved || saved.record.exam !== exam.dataset.mockExam) {
        target.replaceChildren(element('p', L.missing), back);
        return;
      }
      if (retryMode) {
        renderRetake(target, saved, currentPaper);
        return;
      }
      const { record, paper } = saved;
      const questionsNode = element('div', '');
      questionsNode.dataset.mockForm = '';
      questionsNode.lang = paper.lang;
      questionsNode.append(snapshotMarkup(paper.questions, record.local === false));
      const solutionsNode = element('div', '');
      solutionsNode.lang = paper.lang;
      solutionsNode.append(snapshotMarkup(paper.solutions, record.local === false));
      const paperQuestions = bindQuestions(questionsNode, paper.specs);
      fillAnswers(record.answers, paperQuestions);
      renderMarks(paperQuestions, record.marks);
      const details = element('section', '');
      details.className = 'box box-note mock-result';
      const label = record.topic && studyTopics[record.topic];
      renderSummary(details, label ? L.topicArchived + ' · ' + label + ' · ' + L.topicLevel[(record.level || 1) - 1] : L.archived, record);
      const actions = element('div', '');
      actions.className = 'mock-actions';
      actions.append(link('#dap-an', L.all), label ? link(topicUrl(record.topic), L.topicNext) : back);
      if (!label) actions.append(link(newMockUrl(true), L.generateAgain));
      if (!record.topic && record.marks.some(lostMarks)) actions.append(link(attemptUrl(record.id, 'tap'), L.retryMisses));
      details.append(actions);
      target.replaceChildren(details, questionsNode, solutionsNode);
      renderMath(target);
      openSolution(location.hash);
      if (/^#(?:loi-giai-\d+|cau-\d+|dap-an|phan-\d+)$/.test(location.hash)) {
        document.getElementById(location.hash.slice(1))?.scrollIntoView?.();
      }
    } catch (_) {
      target.replaceChildren(element('p', L.unavailable), back);
    }
  }

  exam.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#loi-giai-"]');
    if (anchor) openSolution(anchor.hash);
  });
  window.addEventListener('hashchange', () => openSolution(location.hash));
  document.addEventListener('visibilitychange', tick);
  window.addEventListener('pageshow', tick);
  window.addEventListener('online', () => window.lmMockHistory?.sync());
  startButton.addEventListener('click', start);

  if (archiveId) {
    showArchive(archiveId);
    return;
  }
  if (topicMode) {
    query('generate-link').hidden = true;
    showTopic(topicMode);
    return;
  }
  form.reset();
  attempt = restore();
  if (attempt) {
    fillAnswers(attempt.answers);
    intro.hidden = true;
    form.hidden = false;
    if (attempt.submitted) {
      attempt.id ||= crypto.randomUUID();
      attempt.submittedAt ||= attempt.expired ? attempt.deadline : Date.now();
      save();
      if (generateMode) renderMath(query('questions'));
      renderResult(false);
    } else if (Date.now() >= attempt.deadline) {
      if (generateMode) renderMath(query('questions'));
      finish(true, false);
    }
    else showActive();
  }
  startButton.hidden = false;
})();
