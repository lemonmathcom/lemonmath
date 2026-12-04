(() => {
  'use strict';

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
    retryUnavailable: 'Chưa thể chấm lại câu đã chọn. Bạn có thể mở bài đã nộp để xem lời giải.'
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
    retryUnavailable: 'This question cannot be marked again here. Open your submitted work to review the solution.'
  };
  const query = (name) => exam.querySelector(`[data-mock-${name}]`);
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
  const archiveId = new URLSearchParams(location.search).get('lan-lam');
  const retryMode = new URLSearchParams(location.search).get('luyen');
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
      const correct = key.filter((choice) => answer.includes(choice)).length;
      if (correct === answer.length) earned = steps.length > 2 ? steps[correct] : correct === key.length ? max : 0;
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

  async function archiveAttempt(record, paper, status) {
    status.replaceChildren(L.saving);
    try {
      if (!paper) throw new Error('Exam snapshot is unavailable');
      await window.lmMockHistory.put(record, paper);
      if (window.lmMockHistory.linked()) {
        status.replaceChildren(L.syncing);
        const synced = await window.lmMockHistory.sync(true);
        status.replaceChildren(synced ? L.synced : L.syncLater);
      } else status.replaceChildren(L.saved);
    } catch (_) {
      const retry = element('button', L.trySave);
      retry.type = 'button';
      retry.className = 'btn btn-ghost';
      retry.addEventListener('click', () => archiveAttempt(record, paper, status));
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
        questions: questionContent.innerHTML + meta.outerHTML, solutions: review.innerHTML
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
    if (historyHref) actions.append(link(historyHref, L.history));
    if (marks.some(lostMarks)) actions.append(link(attemptUrl(attempt.id, 'tap'), L.retryMisses));
    renderSummary(result, L.result, record);
    result.append(status, actions);
    form.after(review.content.cloneNode(true));
    renderMath(query('solutions'));
    openSolution(location.hash);
    result.hidden = false;
    if (focus) result.focus();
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
      USE_PROFILES: { html: true, mathMl: true, svg: true },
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
      renderSummary(details, L.archived, record);
      const actions = element('div', '');
      actions.className = 'mock-actions';
      actions.append(link('#dap-an', L.all), back);
      if (record.marks.some(lostMarks)) actions.append(link(attemptUrl(record.id, 'tap'), L.retryMisses));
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
      renderResult(false);
    } else if (Date.now() >= attempt.deadline) finish(true, false);
    else showActive();
  }
  startButton.hidden = false;
})();
