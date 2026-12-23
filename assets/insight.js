/* Lemonmath Insight */
(function () {
  'use strict';
  const app = document.getElementById('insight-app');
  if (!app) return;
  const vi = document.documentElement.lang === 'vi';
  const copy = vi ? {
    plan: 'Bài luyện của bạn', grade: 'Lớp', chooseGrade: 'Chọn lớp', topic: 'Chủ đề', any: 'Gợi ý cho bạn', missing: 'Hãy chọn lớp để bắt đầu.',
    goal: 'Mục tiêu hôm nay', goals: ['Ôn lại', 'Luyện tập', 'Thử sức'],
    goalNotes: ['Nhớ lại kiến thức', 'Bài vừa sức', 'Bài khó hơn'],
    length: 'Số câu', start: (n) => n ? 'Luyện ' + n + ' câu' : 'Bắt đầu luyện',
    progress: 'Tiến độ của bạn', answered: 'Câu đã luyện', accuracy: 'Trả lời đúng',
    saved: 'Lưu trên thiết bị này.', suggested: 'Chủ đề nên ôn',
    loading: 'Đang tải bài luyện…', retry: 'Tải lại', error: 'Chưa tải được bài luyện. Bạn thử lại nhé.',
    empty: 'Chưa có câu cho chủ đề này. Thử chọn chủ đề khác nhé.',
    levels: ['Nền tảng', 'Hiểu bài', 'Vận dụng', 'Thử thách'],
    position: (i, n) => 'Câu ' + i + ' / ' + n, change: 'Đổi bài luyện', quit: 'Về chọn bài luyện? Các câu đã chấm vẫn được lưu.',
    mc: 'Chọn một đáp án', tf: 'Chọn đúng hoặc sai cho từng ý', sa: 'Nhập đáp số', T: 'Đúng', F: 'Sai',
    verify: 'Kiểm tra', next: 'Câu tiếp theo', done: 'Xem kết quả', incomplete: 'Hãy hoàn thành câu trả lời trước.',
    decimal: 'Hãy nhập một số, ví dụ −2,5.', skip: 'Xem lời giải', skipNote: 'Xem lời giải sẽ kết thúc câu này và ghi là bỏ qua.', keep: 'Làm tiếp', reveal: 'Bỏ qua và xem', passed: 'Đã bỏ qua', reviewOnly: 'Chỉ xem câu sai hoặc bỏ qua', skipped: 'Đã bỏ qua. Bạn có thể thử lại ở lượt sau.', right: 'Đúng rồi!', wrong: 'Mình cùng xem lại nhé.',
    solution: 'Lời giải', answer: 'Đáp án', yours: 'Bạn trả lời', why: 'Xem lại chỗ này', source: 'Nguồn', hint: 'Gợi ý một bước', hintTitle: 'Gợi ý có sẵn', hintStep: (n) => 'Gợi ý ' + n, ai: 'Gợi ý từ AI',
    nextHint: 'Thêm một bước', feedback: 'Hiểu chỗ sai', aiFeedback: 'Nhận xét từ AI',
    hintLoading: 'Đang chuẩn bị…', feedbackFallback: 'Đặt bài làm cạnh lời giải. Hai cách bắt đầu khác nhau từ dòng nào? Thử kiểm tra dòng đó với dữ kiện trong đề.',
    sharing: 'Khi bạn dùng trợ giúp AI, OpenAI nhận đề bài, câu trả lời và kết quả gần đây.',
    fallback: {
      mc: 'Gạch dưới điều đề hỏi. Có đáp án nào trái với một dữ kiện bạn đã biết không?',
      tf: 'Đọc riêng từng ý. Nếu một ý khẳng định điều gì luôn đúng, thử tìm một trường hợp khiến nó sai.',
      sa: 'Viết tên đại lượng cần tìm. Dữ kiện nào trong đề giúp bạn tính đại lượng đó?'
    },
    second: {
      mc: 'Chọn hai phương án bạn còn phân vân. Chi tiết nào trong đề giúp bạn phân biệt chúng?',
      tf: 'Một ví dụ đúng đã đủ chưa? Với khẳng định đúng trong mọi trường hợp, bạn cần giải thích vì sao.',
      sa: 'Làm từng phép tính nhỏ. Kiểm tra dấu và đơn vị trước khi nhập số.'
    },
    finish: 'Xong lượt luyện!', score: (right, total) => right + '/' + total + ' câu đúng',
    review: 'Nên ôn lại', extend: 'Thử thêm một lượt để luyện vững hơn.',
    again: 'Luyện tiếp', reviewTopic: 'Ôn chủ đề này', history: 'Xem lại các câu'
  } : {
    plan: 'Your practice', grade: 'Grade', chooseGrade: 'Choose', topic: 'Topic', any: 'Suggest a topic', missing: 'Choose your grade to start.',
    goal: 'Today’s goal', goals: ['Review', 'Practise', 'Stretch'],
    goalNotes: ['Revisit the basics', 'At your pace', 'Harder problems'],
    length: 'Questions', start: (n) => n ? n + (n === 1 ? ' question' : ' questions') : 'Start practice',
    progress: 'Your progress', answered: 'Questions tried', accuracy: 'Correct answers',
    saved: 'Saved on this device.', suggested: 'Suggested review',
    loading: 'Loading practice…', retry: 'Try again', error: 'Practice could not load. Please try again.',
    empty: 'There are no questions for this topic yet. Try another topic.',
    levels: ['Foundations', 'Understanding', 'Application', 'Challenge'],
    position: (i, n) => 'Question ' + i + ' / ' + n, change: 'Change practice', quit: 'Return to practice settings? Graded answers will be saved.',
    mc: 'Choose one answer', tf: 'Mark each statement true or false', sa: 'Enter your answer', T: 'True', F: 'False',
    verify: 'Check answer', next: 'Next question', done: 'See results', incomplete: 'Complete your answer first.',
    decimal: 'Enter a number, for example −2.5.', skip: 'View solution', skipNote: 'Viewing the solution ends this question and marks it as skipped.', keep: 'Keep trying', reveal: 'Skip and view', passed: 'Skipped', reviewOnly: 'Only show incorrect or skipped questions', skipped: 'Skipped. You can try this skill again next round.', right: 'That’s right!', wrong: 'Let’s look at this one together.',
    solution: 'Solution', answer: 'Answer', yours: 'Your answer', why: 'Look at this again', source: 'Source', hint: 'Get a hint', hintTitle: 'Practice hint', hintStep: (n) => 'Hint ' + n, ai: 'AI hint',
    nextHint: 'One more step', feedback: 'Understand my mistake', aiFeedback: 'AI feedback',
    hintLoading: 'Preparing help…', feedbackFallback: 'Put your work next to the solution. Where do the methods first differ? Check that line against the question.',
    sharing: 'When you ask for AI help, OpenAI receives the question, your answer and recent results.',
    fallback: {
      mc: 'Underline what you need to find. Does any option contradict a fact in the question?',
      tf: 'Check each statement on its own. To test whether a claim is always true, look for one case where it fails.',
      sa: 'Name the quantity you need. Which facts in the question help you calculate it?'
    },
    second: {
      mc: 'Pick two options you are considering. Which detail in the question helps you tell them apart?',
      tf: 'Is one example enough? If a statement claims to hold in every case, explain why it must hold.',
      sa: 'Work one calculation at a time. Check the sign and units before entering your number.'
    },
    finish: 'Round complete!', score: (right, total) => right + ' of ' + total + ' correct',
    review: 'Worth revisiting', extend: 'Try another round to help it stick.',
    again: 'Practise again', reviewTopic: 'Review this topic', history: 'Review your answers'
  };

  const { hintSteps, withNote } = window.LMHintSteps || { hintSteps: () => [], withNote: (item) => item };
  const { topicsFor, choose, record, adapt, startingLevel, reviewFocus, gradeAnswer } = window.LMInsight;
  const goals = ['review', 'steady', 'stretch'];
  const lengths = [3, 5, 8];
  const letters = 'ABCD';
  const bank = new URL(app.dataset.bank, location.href);
  const bankPage = new URL('../', bank);
  const api = app.dataset.api;
  const cache = new Map();
  const storageKey = 'lm:insight:v1:' + (vi ? 'vi' : 'en');
  let profile = readProfile(), topicState, topicLoad = 0, session, current;
  let abortHint;
  // Grades 1–5 practise without AI help (23/12/2026); the hints come from the worked solution or are the general ones.
  const aiFor = (settings) => !!api && Number(settings.grade.slice(1)) > 5;

  app.innerHTML = [
    '<div class="in-layout"><div class="in-stage">',
    '<form class="in-card" id="in-setup" aria-labelledby="in-plan"><h2 id="in-plan">' + copy.plan + '</h2>',
    '<fieldset id="in-fields"><div class="in-selects">',
    '<label>' + copy.grade + '<span class="in-select"><select id="in-grade" aria-describedby="in-status" disabled></select></span></label>',
    '<label>' + copy.length + '<span class="in-select"><select id="in-length">' +
      lengths.map((n) => '<option' + (n === 5 ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></span></label>',
    '<label class="in-topic-label">' + copy.topic + '<span class="in-select"><select id="in-topic" disabled></select></span></label></div>',
    '<p id="in-topic-name" hidden></p>',
    '<fieldset class="in-goal"><legend>' + copy.goal + '</legend><div class="in-goals">',
    ...goals.map((goal, i) => '<label class="in-goal-choice"><input type="radio" name="goal" value="' + goal + '"><span><strong>' +
      copy.goals[i] + '</strong><small>' + copy.goalNotes[i] + '</small></span></label>'),
    '</div></fieldset></fieldset><p class="in-status" id="in-status" role="status"></p>',
    '<div class="in-actions"><button class="in-primary" type="submit" id="in-start" disabled>' + copy.start(0) + '</button>',
    '<button class="in-quiet" type="button" id="in-retry" hidden>' + copy.retry + '</button></div></form>',
    '<section class="in-card" id="in-work" aria-labelledby="in-position" hidden>',
    '<div class="in-work-head"><h2 id="in-position" tabindex="-1"></h2><span id="in-level"></span></div>',
    '<progress id="in-meter" class="in-meter" aria-labelledby="in-position"></progress>',
    '<p class="in-kicker" id="in-skill"></p><div class="in-question" id="in-question"></div>',
    '<form id="in-response"><fieldset id="in-answers"></fieldset><p class="in-status" id="in-remaining"></p>',
    '<p class="in-status" id="in-validation" role="status"></p>',
    '<div class="in-actions"><button class="in-primary" id="in-check" aria-describedby="in-remaining">' + copy.verify + '</button>',
    '<button type="button" class="in-quiet" id="in-hint" aria-controls="in-hint-box">' + copy.hint + '</button>',
    '<button type="button" class="in-subtle in-inline" id="in-skip" aria-controls="in-confirm" aria-expanded="false">' + copy.skip + '</button></div>',
    '<div class="in-hint" id="in-confirm" hidden><p id="in-consequence">' + copy.skipNote + '</p>',
    '<div class="in-actions"><button type="button" id="in-keep" class="in-quiet" aria-describedby="in-consequence">' + copy.keep + '</button>',
    '<button type="button" id="in-reveal" class="in-subtle in-inline">' + copy.reveal + '</button></div></div>',
    '</form><div class="in-hint" id="in-hint-box" role="status" hidden></div>',
    api ? '<p class="in-privacy" id="in-sharing">' + copy.sharing + '</p>' : '',
    '<div id="in-feedback" hidden><p id="in-outcome" class="in-outcome" role="status"></p><div id="in-comparison"></div><div id="in-solution"></div>',
    '<div class="in-actions"><button class="in-primary" type="button" id="in-next"></button>',
    api ? '<button class="in-quiet" type="button" id="in-ai-feedback" aria-controls="in-feedback-hint">' + copy.feedback + '</button>' : '',
    '</div><div class="in-hint" id="in-feedback-hint" role="status" hidden></div>',
    '<p class="in-status" id="in-work-status" role="status"></p></div>',
    '<button class="in-subtle" type="button" id="in-change">' + copy.change + '</button></section>',
    '<section class="in-card" id="in-finish" aria-labelledby="in-finish-title" hidden>',
    '<h2 id="in-finish-title" tabindex="-1">' + copy.finish + '</h2><p id="in-score" class="in-score"></p>',
    '<p id="in-recommend" class="in-recommend"></p><div class="in-actions">',
    '<button class="in-primary" type="button" id="in-again">' + copy.again + '</button>',
    '<button class="in-quiet" type="button" id="in-review-topic" hidden>' + copy.reviewTopic + '</button></div>',
    '<details class="in-history"><summary>' + copy.history + '<span id="in-review-count"></span></summary><label id="in-filter" hidden><input type="checkbox" id="in-missed"> ' + copy.reviewOnly + ' (<span id="in-missed-n"></span>)</label><div id="in-history"></div></details></section>',
    '</div><aside class="in-side"><section class="in-card in-progress" aria-labelledby="in-progress-title">',
    '<h2 id="in-progress-title">' + copy.progress + '</h2><p class="in-grade-active" id="in-grade-active" hidden></p>',
    '<dl><div><dt>' + copy.answered + '</dt><dd id="in-attempts">0</dd></div><div><dt>' + copy.accuracy + '</dt><dd id="in-accuracy">—</dd></div></dl>',
    '<p class="in-muted">' + copy.saved + '</p></section>',
    '<section class="in-card in-suggestion" id="in-suggestion" hidden><h2>' + copy.suggested + '</h2><p id="in-suggestion-topic"></p>',
    '<button class="in-quiet" type="button" id="in-suggestion-open">' + copy.reviewTopic + '</button></section>',
    '</aside></div>'
  ].join('');

  const $ = (id) => app.querySelector('#in-' + id);
  const grade = $('grade'), topic = $('topic'), setup = $('setup'), response = $('response');
  const answers = $('answers'), hintBox = $('hint-box'), next = $('next'), length = $('length');

  function readProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
    }
    catch { return {}; }
  }

  function persist(settings, result) {
    // Read again before writing, so a round opened in another tab is preserved.
    profile = { ...profile, ...readProfile(), settings };
    if (result) {
      const skills = profile.grades?.[settings.grade] || {};
      record(skills, result.ref, result.correct, result.usedHint);
      profile.grades = { ...profile.grades, [settings.grade]: skills };
      const recent = profile.recent?.[settings.grade] || [];
      const key = result.ref.key ?? result.ref.id;
      profile.recent = { ...profile.recent, [settings.grade]: [key, ...recent.filter((id) => id !== key)].slice(0, 24) };
    }
    try { localStorage.setItem(storageKey, JSON.stringify(profile)); } catch { /* memory still works */ }
  }

  function getJSON(file) {
    if (!cache.has(file)) {
      cache.set(file, fetch(new URL(file, bank)).then((res) => {
        if (!res.ok) throw new Error('Bank unavailable');
        return res.json();
      }).catch((error) => { cache.delete(file); throw error; }));
    }
    return cache.get(file);
  }

  function view(id, heading) {
    const intro = document.querySelector('.in-intro p');
    if (intro) intro.hidden = id !== 'setup';
    for (const panel of ['setup', 'work', 'finish']) $(panel).hidden = panel !== id;
    refreshSuggestion();
    if (heading) {
      $(heading).focus({ preventScroll: true });
      $(id).scrollIntoView({ block: 'start' });
    }
  }

  function showProgress(selected) {
    const skills = Object.values(profile.grades?.[selected] || {});
    const seen = skills.reduce((sum, skill) => sum + skill.seen, 0);
    const right = skills.reduce((sum, skill) => sum + skill.correct, 0);
    $('attempts').textContent = seen;
    $('accuracy').textContent = seen ? Math.round(100 * right / seen) + '%' : '—';
    $('grade-active').hidden = !selected;
    $('grade-active').textContent = selected ? grade.selectedOptions[0].textContent : '';
  }

  const pool = () => topicState?.topics.get(topic.value) || [];
  const count = () => Math.min(Number(length.value), new Set(pool().map((ref) => ref.id)).size);

  function suggestTopic(focus) {
    topic.value = focus.topic;
    setup.elements.goal.value = 'review';
    refreshSetup();
    view('setup', 'start');
  }

  function refreshSuggestion() {
    const available = topicState?.topics.get('') || [];
    const focus = $('setup').hidden ? null : reviewFocus(available, profile.grades?.[grade.value] || {});
    $('suggestion').hidden = !focus;
    if (!focus) return;
    $('suggestion-topic').textContent = focus.title;
    $('suggestion-open').onclick = () => suggestTopic(focus);
  }

  function refreshSetup() {
    const n = count();
    $('start').disabled = n === 0 && (grade.disabled || !!grade.value);
    $('topic-name').textContent = topic.value ? topic.selectedOptions[0].textContent : '';
    $('topic-name').hidden = !topic.value;
    const summary = n ? grade.selectedOptions[0].textContent + ' · ' + copy.start(n) : copy.empty;
    $('status').textContent = topicState ? summary : copy.missing;
    refreshSuggestion();
  }

  function retryLoad(action) {
    $('status').textContent = copy.error;
    $('retry').hidden = false;
    $('retry').onclick = async () => {
      await action();
      if (document.activeElement !== document.body) return;
      if (!$('retry').hidden) $('retry').focus();
      else if (!grade.value) grade.focus();
      else if (!topic.disabled) topic.focus();
    };
  }

  async function loadGrades() {
    $('retry').hidden = true;
    $('status').textContent = copy.loading;
    grade.replaceChildren(new Option(copy.chooseGrade, ''));
    try {
      const index = await getJSON('index.json');
      const grades = index.filter((row) => /^g(?:[1-9]|1[0-2])$/.test(row.id));
      grade.append(...grades.map((row) => new Option(row.name, row.id)));
      if (!grades.length) throw new Error('No grades');
      grade.disabled = false;
      const saved = profile.settings || {};
      grade.value = grades.some((row) => row.id === saved.grade) ? saved.grade : '';
      setup.elements.goal.value = goals.includes(saved.goal) ? saved.goal : 'steady';
      length.value = lengths.includes(saved.length) ? saved.length : 5;
      await loadTopics(saved.topic, saved.topicKey);
    } catch { retryLoad(loadGrades); }
  }

  async function loadTopics(selected = '', key) {
    const ticket = ++topicLoad;
    topicState = null;
    $('topic-name').hidden = true;
    topic.replaceChildren(new Option(copy.any, ''));
    $('retry').hidden = true;
    topic.disabled = $('start').disabled = true;
    showProgress(grade.value);
    refreshSuggestion();
    if (!grade.value) { refreshSetup(); return; }
    $('status').textContent = copy.loading;
    try {
      const data = await getJSON('practice/' + grade.value + '.json');
      if (ticket !== topicLoad) return;
      topicState = topicsFor(data);
      for (const group of topicState.groups) {
        const block = document.createElement('optgroup');
        block.label = group.title;
        block.append(new Option(group.title, group.id), ...group.lessons.map((lesson) => new Option(lesson.title, lesson.id)));
        topic.append(block);
      }
      const savedTopic = key === undefined ? selected : [...topicState.keys].find(([, value]) => value === key)?.[0];
      topic.value = topicState.topics.has(savedTopic) ? savedTopic : '';
      topic.disabled = !topicState.groups.length;
      refreshSetup();
    } catch {
      if (ticket === topicLoad) retryLoad(() => loadTopics(selected, key));
    }
  }

  function render(container, html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    template.content.querySelectorAll('img[src], a[href]').forEach((node) => {
      const attr = node.matches('img') ? 'src' : 'href';
      const value = node.getAttribute(attr);
      if (value && !value.startsWith('#')) node.setAttribute(attr, new URL(value, bankPage).href);
    });
    template.content.querySelectorAll('.tex').forEach((node) => {
      window.katex?.render(node.textContent, node, { displayMode: node.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' });
    });
    container.replaceChildren(template.content);
  }

  function plain(html, limit) {
    const template = document.createElement('template');
    template.innerHTML = html;
    template.content.querySelectorAll('p, li, .tex, br').forEach((node) => {
      node.before(' ');
      node.after(' ');
    });
    template.content.querySelectorAll('img').forEach((img) => img.replaceWith(img.alt || ''));
    return template.content.textContent.replace(/\s+/g, ' ').trim().slice(0, limit);
  }

  async function selectQuestion(round) {
    const skills = profile.grades?.[round.settings.grade] || {};
    const last = round.results.at(-1);
    const ref = choose(round.pool, round.used, round.difficulty, skills, {
      retrySkill: last && (!last.correct || last.usedHint) ? last.ref.skill : undefined,
      recent: profile.recent?.[round.settings.grade]
    });
    const file = ref.file === 'base' ? round.settings.grade + '.json' : 'nh/' + round.settings.grade + '-' + ref.file + '.json';
    const notes = round.hints ? await getJSON('practice/' + round.settings.grade + '-hints.json').catch(() => ({})) : {};
    const item = withNote((await getJSON(file)).items[ref.at], notes[ref.key]);
    if (!item?.e || !item.q) throw new Error('Question unavailable');
    const source = ref.file === 'base' || item.m ? '' : round.sources[item.s];
    return { item, ref, source, steps: hintSteps(item), graded: false, usedHint: false, hints: [] };
  }

  function showQuestion(question) {
    abortHint?.abort();
    toggleSkip(false);
    current = question;
    const { item, ref } = current;
    session.used.add(ref.id);
    $('position').textContent = copy.position(session.results.length + 1, session.size);
    $('level').textContent = copy.levels[ref.difficulty];
    $('meter').max = session.size;
    $('meter').value = session.results.length;
    $('skill').textContent = ref.title;
    $('validation').textContent = $('work-status').textContent = '';
    next.textContent = session.results.length + 1 === session.size ? copy.done : copy.next;
    hintBox.hidden = $('feedback').hidden = true;
    hintBox.replaceChildren();
    $('feedback-hint').hidden = true;
    $('feedback-hint').replaceChildren();
    $('hint').hidden = false;
    $('hint').textContent = copy.hint;
    if (api) $('ai-feedback').disabled = false;
    response.hidden = answers.disabled = $('check').hidden = $('hint').disabled = $('skip').hidden = false;
    if (api) $('sharing').hidden = !aiFor(session.settings) || current.steps.length > 0;
    render($('question'), item.q);
    const heading = '<legend>' + copy[item.y] + '</legend>';
    if (item.y === 'sa') {
      render(answers, heading + window.lmShortAnswer.field('insight', copy.sa, vi ? 'Ví dụ −2,5' : 'e.g. −2.5', '', 32));
    } else {
      const rows = item.o.map((html, i) => item.y === 'mc'
        ? '<label class="in-choice"><input type="radio" name="answer" value="' + letters[i] + '"><span class="in-letter">' +
          letters[i] + '</span><span class="in-option">' + html + '</span></label>'
        : '<div class="in-statement" role="group" aria-labelledby="in-statement-' + i + '"><div id="in-statement-' + i + '"><b>' +
          letters[i].toLowerCase() + ')</b> ' + html + '</div><div class="in-binary">' +
          ['T', 'F'].map((value) => '<label class="in-choice"><input type="radio" name="tf' + i + '" value="' + value + '"><span>' +
            copy[value] + '</span></label>').join('') + '</div></div>');
      render(answers, heading + '<div class="in-choices">' + rows.join('') + '</div>');
    }
    showRemaining();
    view('work', 'position');
  }

  function showRemaining() {
    const missing = current.item.y === 'tf' ? [...readAnswer()].flatMap((value, i) =>
      value === '-' ? letters[i].toLowerCase() : []) : [];
    $('remaining').textContent = missing.length ? (vi ? 'Chưa chọn ý ' : 'Still unanswered · ') + missing.join(', ') : '';
  }

  function resumeAnswer() {
    toggleSkip(false);
    const gap = current.item.y === 'tf' ? readAnswer().indexOf('-') : -1;
    const target = gap >= 0 ? answers.querySelector('[name="tf' + gap + '"]')
      : answers.querySelector('input:checked, input[type="text"]') || answers.querySelector('input');
    target?.focus({ preventScroll: true });
    (target?.closest('.in-statement') || target)?.scrollIntoView({ block: 'center' });
  }

  function readAnswer() {
    if (current.item.y === 'mc') return response.elements.answer?.value || '';
    if (current.item.y === 'tf') return [0, 1, 2, 3].map((i) => response.elements['tf' + i].value || '-').join('');
    return window.lmShortAnswer.read(answers.querySelector('input'));
  }

  function displayAnswer(item, answer) {
    if (item.y === 'mc') return answer + '. ' + item.o[letters.indexOf(answer)];
    if (item.y === 'tf') return [...answer].map((v, i) => letters[i].toLowerCase() + ') ' + copy[v]).join(' · ');
    const text = document.createElement('span');
    text.textContent = answer;
    return text.innerHTML;
  }

  function comparison({ item, answer, correct }, history = false) {
    if (item.y !== 'tf') {
      return answer && (!correct || history)
        ? '<p><strong>' + copy.yours + '</strong> · ' + displayAnswer(item, answer) + '</p>' + (!correct && item.why?.[answer]
          ? '<div class="in-why"><strong>' + copy.why + '</strong><div>' + item.why[answer] + '</div></div>' : '') : '';
    }
    const missed = item.o.flatMap((_, i) => answer && answer[i] !== item.k[i] ? [letters[i].toLowerCase()] : []);
    const title = missed.length ? (vi ? 'Xem lại ý ' : 'Review parts ') + missed.join(', ')
      : (vi ? 'Đối chiếu từng ý' : 'Review statements');
    return '<details class="in-compare"' + (missed.length && !history ? ' open' : '') + '><summary>' + title +
      '</summary><ol type="a">' + item.o.map((statement, i) => {
        const mismatch = answer && answer[i] !== item.k[i];
        const choice = answer ? (vi ? 'Bạn chọn “' : 'You chose “') + copy[answer[i]] + '”' : '';
        const key = copy.answer + ' “' + copy[item.k[i]] + '”';
        return '<li>' + statement + '<div>' + (mismatch ? '<strong>' + choice + ' · ' + key + '</strong>'
          : answer ? choice + (vi ? ' · Chính xác' : ' · Correct') : key) + '</div></li>';
      }).join('') + '</ol></details>';
  }

  function explanation(question, open = false) {
    const { item, source } = question;
    return '<details class="in-solution"' + (open ? ' open' : '') + '><summary>' + copy.solution +
      '</summary><div><p><strong>' + copy.answer + '</strong> · ' + displayAnswer(item, item.k) + '</p>' + item.e +
      (source && item.h ? '<p class="in-muted in-source">' + copy.source + ' · <a></a></p>' : '') + '</div></details>';
  }

  function addSource(container, question) {
    const link = container.querySelector('.in-source a');
    if (link) {
      link.textContent = question.source;
      link.href = new URL(question.item.h, bankPage).href;
    }
  }

  async function tutor(phase) {
    const feedback = phase === 'feedback';
    const question = current, { item, ref } = question;
    const button = $(feedback ? 'ai-feedback' : 'hint');
    if (button.disabled || question.graded !== feedback) return;
    const box = feedback ? $('feedback-hint') : hintBox;
    const step = question.hints.length + 1;
    const addHint = (heading, fill, total) => {
      const title = document.createElement('strong'), message = document.createElement('div');
      title.textContent = heading;
      fill(message);
      box.hidden = false;
      box.append(title, message);
      box.scrollIntoView({ block: 'nearest' });
      if (feedback) return;
      question.usedHint = true;
      question.hints.push(message.textContent);
      button.textContent = copy.nextHint;
      button.disabled = button.hidden = step >= total;
    };
    // Steps from the worked solution come first: they fit this question and nothing leaves the device.
    if (!feedback && question.steps.length) {
      addHint(copy.hintStep(step), (message) => render(message, question.steps[step - 1]), question.steps.length);
      return;
    }
    const previousHint = question.hints[0] || '';
    const skill = profile.grades?.[session.settings.grade]?.[ref.skill];
    const controller = new AbortController();
    abortHint = controller;
    let guess = '';
    button.disabled = true;
    box.hidden = false;
    const loading = document.createElement('p');
    loading.textContent = feedback ? copy.hintLoading : (vi ? 'Đang lấy gợi ý… Bạn vẫn có thể làm bài.' : 'Getting a hint… You can keep working.');
    box.append(loading);
    box.scrollIntoView({ block: 'nearest' });
    try {
      if (aiFor(session.settings)) {
        const result = await fetch(api + '/v1/insight/hint', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(14000)]),
          body: JSON.stringify({
            language: vi ? 'vi' : 'en', grade: Number(session.settings.grade.slice(1)), goal: session.settings.goal,
            level: ref.level, topic: ref.title.slice(0, 220), type: item.y, phase, step, previousHint,
            question: plain(item.q, 1600), options: (item.o || []).map((option) => plain(option, 500)),
            solution: plain(item.e, 1800), attempt: feedback ? question.answer : readAnswer(),
            support: skill?.seen && skill.score < 0.57 ? 'revisit' : 'standard',
            recentResults: (feedback ? session.results.slice(0, -1) : session.results).slice(-5).map((result) => result.correct)
          })
        });
        if (result.ok) guess = (await result.json()).hint || '';
      }
    } catch { /* the exercise remains usable with a local hint */ }
    loading.remove();
    if (current !== question || question.graded !== feedback || controller.signal.aborted) return;
    if (guess === previousHint) guess = '';
    addHint(guess ? (feedback ? copy.aiFeedback : copy.ai) : copy.hintTitle, (message) => {
      message.textContent = guess || (feedback ? copy.feedbackFallback : (step === 1 ? copy.fallback : copy.second)[item.y]);
    }, 2);
  }

  async function begin() {
    if (!grade.value && !grade.disabled) {
      $('status').textContent = copy.missing;
      grade.focus();
      grade.scrollIntoView({ block: 'center' });
      return;
    }
    if (!count() || $('fields').disabled) return;
    const settings = { grade: grade.value, topic: topic.value, topicKey: topicState.keys.get(topic.value),
      goal: setup.elements.goal.value, length: Number(length.value) };
    const selected = pool();
    const round = {
      settings, pool: selected, size: count(), results: [], used: new Set(), streak: 0,
      sources: topicState.sources, hints: topicState.hints,
      difficulty: startingLevel(settings.goal, selected, profile.grades?.[settings.grade] || {})
    };
    $('fields').disabled = $('start').disabled = true;
    $('status').textContent = copy.loading;
    try {
      const question = await selectQuestion(round);
      session = round;
      persist(settings);
      showQuestion(question);
      refreshSetup();
    } catch { $('status').textContent = copy.error; }
    finally { $('fields').disabled = false; $('start').disabled = !count(); }
  }

  function finish() {
    const { results } = session;
    const right = results.filter((result) => result.correct).length;
    const missed = new Map();
    for (const result of results) {
      if (!result.correct || result.usedHint) {
        const previous = missed.get(result.ref.topic);
        missed.set(result.ref.topic, { ref: result.ref, count: 1 + (previous?.count || 0) });
      }
    }
    const focus = [...missed.values()].sort((a, b) => b.count - a.count)[0]?.ref;
    $('score').textContent = copy.score(right, results.length);
    $('recommend').textContent = focus ? copy.review + ' · ' + focus.title : copy.extend;
    $('review-topic').hidden = !focus;
    $('review-topic').onclick = focus ? () => suggestTopic(focus) : null;
    $('history').parentNode.open = false;
    const reviewCount = results.length - right;
    $('review-count').textContent = reviewCount ? (vi ? ' · ' + reviewCount + ' câu cần ôn' : ' · ' + reviewCount + ' to review') : '';
    const history = $('history');
    $('filter').hidden = !right || right === results.length;
    $('missed-n').textContent = (results.length - right) + '/' + results.length;
    $('missed').checked = false;
    $('missed').onchange = () => results.forEach((result, i) => {
      history.children[i].hidden = $('missed').checked && result.correct;
    });
    render(history, results.map((result, i) => {
      const { item, correct, answer } = result;
      return '<article><h3>' + copy.position(i + 1, results.length) + ' · ' + (correct ? copy.right : answer ? copy.wrong : copy.passed) +
        '</h3><div class="in-question">' + item.q + '</div>' +
        comparison(result, true) + explanation(result) + '</article>';
    }).join(''));
    results.forEach((result, i) => addSource(history.children[i], result));
    view('finish', 'finish-title');
  }

  setup.onsubmit = (event) => { event.preventDefault(); begin(); };
  grade.onchange = () => loadTopics();
  topic.onchange = refreshSetup;
  length.onchange = () => { if (topicState) refreshSetup(); };
  $('hint').onclick = () => { toggleSkip(false); tutor('hint'); };
  if (api) $('ai-feedback').onclick = () => tutor('feedback');
  window.lmShortAnswer.bind(answers);
  response.oninput = () => { toggleSkip(false); showRemaining(); $('validation').textContent = ''; };
  response.onsubmit = (event) => {
    event.preventDefault();
    if (current.graded) return;
    const answer = readAnswer();
    const correct = gradeAnswer(current.item, answer);
    if (correct === null) {
      toggleSkip(false);
      const gap = current.item.y === 'tf' ? answer.indexOf('-') : -1;
      $('validation').textContent = (current.item.y === 'sa' ? copy.decimal : copy.incomplete) +
        (gap < 0 ? '' : ' (' + letters[gap].toLowerCase() + ')');
      const field = answers.querySelector(gap < 0 ? 'input' : '[name="tf' + gap + '"]');
      field?.focus();
      field?.closest('.in-statement')?.scrollIntoView({ block: 'center' });
      return;
    }
    completeAnswer(answer, correct);
  };
  function toggleSkip(open) {
    $('confirm').hidden = !open;
    $('skip').setAttribute('aria-expanded', String(open));
    if (open) $('keep').focus();
  }
  $('skip').onclick = () => toggleSkip($('confirm').hidden);
  $('keep').onclick = resumeAnswer;
  $('confirm').onkeydown = (event) => {
    if (event.key === 'Escape') { event.preventDefault(); resumeAnswer(); }
  };
  $('reveal').onclick = () => { if (!$('confirm').hidden) completeAnswer('', false); };

  function completeAnswer(answer, correct) {
    if (current.graded) return;
    current.answer = answer;
    current.correct = correct;
    current.graded = true;
    if (!current.usedHint) hintBox.hidden = true;
    abortHint?.abort();
    session.results.push(current);
    Object.assign(session, adapt(session.difficulty, session.streak, correct, current.usedHint, current.ref.difficulty));
    persist(session.settings, current);
    showProgress(grade.value);
    $('meter').value = session.results.length;
    response.hidden = answers.disabled = true;
    if (api) $('sharing').hidden = $('ai-feedback').hidden = correct || !answer || !!current.item.why?.[answer] || !aiFor(session.settings);
    $('outcome').classList.toggle('is-right', correct);
    $('feedback').hidden = false;
    $('outcome').textContent = correct ? copy.right : answer ? copy.wrong : copy.skipped;
    render($('comparison'), comparison(current));
    render($('solution'), explanation(current, !correct));
    addSource($('solution'), current);
    if (correct) next.focus();
    else {
      $('outcome').tabIndex = -1;
      $('outcome').focus({ preventScroll: true });
      $('outcome').scrollIntoView({ block: 'center' });
    }
  }

  next.onclick = async () => {
    if (session.results.length >= session.size) {
      abortHint?.abort();
      finish();
      return;
    }
    const round = session;
    next.disabled = true;
    $('work-status').textContent = copy.loading;
    try {
      const question = await selectQuestion(round);
      if (session === round) showQuestion(question);
    } catch {
      if (session === round) {
        $('work-status').textContent = copy.error;
        next.textContent = vi ? 'Tải lại câu tiếp theo' : 'Retry next question';
      }
    } finally { next.disabled = false; }
  };

  $('change').onclick = () => {
    if (!window.confirm(copy.quit)) return;
    abortHint?.abort();
    session = current = null;
    view('setup', 'grade');
  };
  $('again').onclick = () => view('setup', 'grade');
  loadGrades();
})();
