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
    writtenNote: 'Điểm trên dành cho phần hệ thống chấm. Phần tự luận có tối đa 3 điểm để bạn tự đối chiếu với lời giải.'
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
    writtenNote: 'This score covers the automatically marked questions. Use the worked solutions to check the written section, worth up to 3 marks.'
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
  const scoreFormat = new Intl.NumberFormat(vi ? 'vi-VN' : 'en', { maximumFractionDigits: 2 });
  const points = (value) => scoreFormat.format(value / 100);
  const questions = JSON.parse(query('keys').textContent).map((spec) => {
    const card = document.getElementById('cau-' + spec.no);
    return {
      ...spec,
      selectable: spec.type === 'mc' || spec.type === 'multi',
      fields: [...card.querySelectorAll('input, select, textarea')],
      feedback: card.querySelector('[data-mock-feedback]')
    };
  });
  let attempt;
  let interval;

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

  function readAnswers() {
    return questions.map(({ selectable, fields }) => selectable
      ? fields.filter((field) => field.checked).map((field) => field.value)
      : fields.map((field) => field.value.trim()));
  }

  function complete(answer) {
    return answer.length > 0 && answer.every(Boolean);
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
    const blank = !answer.some(Boolean);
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

  function renderResult(focus) {
    toolbar.hidden = true;
    bottom.hidden = true;
    hint.hidden = true;
    const scores = [];
    questions.forEach((question, index) => {
      question.fields.forEach((field) => { field.disabled = true; });
      let message = L.written;
      if (question.type !== 'tl') {
        const score = mark(question, attempt.answers[index]);
        scores.push(score);
        const status = score.blank ? L.empty : score.earned === score.max ? L.full : score.earned > 0 ? L.partial : L.wrong;
        message = `${status} · ${points(score.earned)}/${points(score.max)}`;
      }
      question.feedback.replaceChildren(element('strong', message), ' · ', link('#loi-giai-' + question.no, L.view));
      question.feedback.hidden = false;
    });
    const score = scores.reduce((sum, entry) => sum + entry.earned, 0);
    const max = scores.reduce((sum, entry) => sum + entry.max, 0);
    const blanks = scores.filter((entry) => entry.blank).length;
    const full = scores.filter((entry) => entry.earned === entry.max).length;
    const actions = element('div', '');
    actions.className = 'mock-actions';
    const retry = element('button', L.retry);
    retry.type = 'button';
    retry.className = 'btn btn-ghost';
    retry.addEventListener('click', start);
    actions.append(link('#dap-an', L.all), retry);
    result.replaceChildren(element('h2', L.result), element('p', attempt.expired ? L.expired : L.submitted),
      element('strong', L.score(points(score), points(max))),
      element('p', [L.correct(full, scores.length), blanks ? L.blanks(blanks) : ''].filter(Boolean).join(' · ')));
    if (scores.length < questions.length) result.append(element('p', L.writtenNote));
    result.append(actions);
    form.after(review.content.cloneNode(true));
    openSolution(location.hash);
    result.hidden = false;
    if (focus) result.focus();
  }

  function finish(expired, focus = true) {
    clearInterval(interval);
    attempt.submitted = true;
    attempt.expired = expired;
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
    attempt = { deadline: Date.now() + duration, answers: readAnswers(), submitted: false };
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
      fillAnswers();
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

  function fillAnswers() {
    questions.forEach(({ selectable, fields }, index) => {
      const answer = attempt.answers[index];
      fields.forEach((field, part) => {
        if (selectable) field.checked = answer.includes(field.value);
        else field.value = answer[part] || '';
      });
    });
  }

  exam.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#loi-giai-"]');
    if (anchor) openSolution(anchor.hash);
  });
  window.addEventListener('hashchange', () => openSolution(location.hash));
  document.addEventListener('visibilitychange', tick);
  window.addEventListener('pageshow', tick);
  startButton.addEventListener('click', start);

  form.reset();
  attempt = restore();
  if (attempt) {
    fillAnswers();
    intro.hidden = true;
    form.hidden = false;
    if (attempt.submitted) renderResult(false);
    else if (Date.now() >= attempt.deadline) finish(true, false);
    else showActive();
  }
  startButton.hidden = false;
})();
