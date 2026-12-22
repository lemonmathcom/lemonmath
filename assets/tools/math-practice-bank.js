/* Self-paced practice using the automatically markable questions with worked solutions. */
(function (root) {
  'use strict';
  const letters = 'ABCD';
  const levels = ['NB', 'TH', 'VD', 'VDC'];
  const maxCount = 30;

  function selectQuestions(pool, count, previous, sampleIndexes) {
    const tiers = [[], [], [], []];
    for (const item of pool) {
      const generated = item.generated ? 2 : 0;
      const repeated = previous.has(item.id) ? 1 : 0;
      tiers[generated + repeated].push(item);
    }
    const selected = [];
    for (const tier of tiers) {
      if (selected.length === count) break;
      const indexes = sampleIndexes(tier.length, count - selected.length);
      selected.push(...indexes.map((i) => tier[i]));
    }
    return selected;
  }

  /* Step-by-step hints (14/12/2026): the worked solution already in the bank, cut into steps (paragraphs, list items,
     line breaks, then sentences) and shown one at a time while practising. The hints stop before the first step that
     gives the answer away (the key letter or the correct option for multiple choice, the number for a short answer,
     a verdict for true/false, which is masked inside the step), so the full solution still waits for the review. */
  const MAX_HINTS = 3;
  const plain = (html) => String(html).replace(/<span class="tex"[^>]*>([\s\S]*?)<\/span>/g, ' $1 ').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  const squash = (s) => plain(s).replace(/[\s{}$\\]|\\,/g, '').replace(/,/g, '.').toLowerCase();

  function splitSentences(inner) {
    const keep = [];
    const masked = inner.replace(/<span class="tex"[^>]*>[\s\S]*?<\/span>/g, (m) => '\u0000' + (keep.push(m) - 1) + '\u0001');
    if (/</.test(masked)) return [inner];   // other markup inside: keep the paragraph whole rather than break it
    return masked.split(/(?<=[.!?])\s+(?=[A-ZĐÀ-ỸÂÊÔƠƯĂ\u0000(“"]|[a-d]\)\s)/u)
      .map((s) => s.replace(/\u0000(\d+)\u0001/g, (_, i) => keep[Number(i)]).trim()).filter(Boolean);
  }

  function solutionSteps(html) {
    const steps = [];
    const blocks = String(html || '').match(/<(p|li|h\d)\b[^>]*>[\s\S]*?<\/\1>|<(table|figure|div|svg|ol|ul)\b[\s\S]*?<\/\2>|[^<]+/g) || [];
    for (const block of blocks) {
      const m = /^<(p|li|h\d)\b[^>]*>([\s\S]*)<\/\1>$/.exec(block.trim());
      if (!m) { if (block.trim()) steps.push(block.trim()); continue; }
      for (const line of m[2].split(/<br\s*\/?>/i)) for (const s of splitSentences(line.trim())) steps.push(s);
    }
    return steps;
  }

  const VERDICT = /^([a-d]\)\s*)?(?:Đúng|Sai|True|False)(?![\p{L}\d])\s*(?:[:.,;–-]\s*)?(?:(?:vì|bởi vì|do|because|since)\s+)?/iu;
  // a step that names one of the options (the key or a distractor) belongs to the answer, not to a hint
  const NAMES_OPTION = /(?:câu|phương án|đáp án|chọn|lựa chọn|options?|answers?|choices?|choose)\s*\(?[A-D]\)?(?![\p{L}\d])|(?:^|[,;]\s)[A-D]\s+\p{Ll}/iu;
  function revealing(item, step) {
    const text = plain(step);
    if (item.y === 'mc') {
      if (NAMES_OPTION.test(text)) return true;
      if (new RegExp('(?:^|[\\s(])' + item.k + '[.):]?\\s*(?:đúng|là đúng|is correct|is right)', 'u').test(text)) return true;
      const option = squash(item.o[letters.indexOf(item.k)] || '');
      return option.length >= 2 && squash(step).includes(option);
    }
    if (item.y === 'sa') {
      const key = String(item.k).trim().replace(/−/g, '-');
      const forms = [key, key.replace('.', ','), key.replace(',', '.'), key.replace(',', '{,}')];
      return forms.some((f) => new RegExp('(?:^|[^\\d.,])' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\d])').test(text.replace(/\s/g, '')));
    }
    return false;
  }

  function hintSteps(item) {
    if (!item || !item.e || !['mc', 'tf', 'sa'].includes(item.y)) return [];
    let hints = [];
    for (const step of solutionSteps(item.e)) {
      if (revealing(item, step)) break;
      hints.push(item.y === 'tf' ? step.replace(VERDICT, '$1') : step);
    }
    // the last working step before the answer usually holds the result itself: keep it for the review
    if (item.y !== 'tf') hints.pop();
    hints = hints.filter((h) => plain(h).replace(/^[a-d]\)\s*/, '').length >= 8);
    if (hints.length > MAX_HINTS) hints.splice(MAX_HINTS - 1, hints.length, hints.slice(MAX_HINTS - 1).join(' '));
    return hints;
  }

  if (typeof module === 'object' && module.exports) {
    selectQuestions.hintSteps = hintSteps;
    selectQuestions.solutionSteps = solutionSteps;
    module.exports = selectQuestions;
    return;
  }

  function numberAnswer(value) {
    const text = value.trim().replace(/−/g, '-').replace(',', '.');
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) ? Number(text) : NaN;
  }

  root.LMPracticeBank = function (panel, ctx, url) {
    const { esc, sampleIndexes } = root.LMT;
    const text = ctx.vi ? {
      grade: 'Lớp', pickGrade: 'Chọn lớp', topic: 'Chủ đề', allTopics: 'Tất cả chủ đề', mix: '🔀 Ôn trộn: các chương đã học',
      level: 'Độ khó', allLevels: 'Tất cả mức độ', levels: ['Nhận biết', 'Thông hiểu', 'Vận dụng', 'Vận dụng cao'],
      count: 'Số câu', start: 'Bắt đầu luyện', retry: 'Thử tải lại', selectFirst: 'Chọn lớp để xem các chủ đề có thể luyện.',
      loading: 'Đang tải ngân hàng câu hỏi…', loadingSet: 'Đang lấy bộ câu hỏi…',
      loadError: 'Chưa tải được ngân hàng câu hỏi. Kiểm tra kết nối rồi thử lại nhé.',
      noMatch: 'Chưa có câu phù hợp. Bạn hãy đổi chủ đề hoặc độ khó.',
      have: (n) => n + ' câu phù hợp có lời giải.', fewer: (n) => 'Chọn ' + n + ' câu',
      countError: 'Hãy nhập số câu từ 1 đến ' + maxCount + '.',
      missing: (n) => 'Bạn còn ' + n + ' câu chưa hoàn thành. Vẫn nộp bài chứ?',
      abandon: 'Bạn muốn bỏ bài đang làm và đổi thiết lập?', change: 'Đổi thiết lập',
      question: (i) => 'Câu ' + i, position: (i, n) => 'Câu ' + i + ' / ' + n,
      answered: (n, total) => 'Đã trả lời ' + n + '/' + total + ' câu', jump: 'Chuyển câu',
      back: 'Câu trước', next: 'Câu tiếp', submit: 'Nộp bài',
      mc: 'Chọn một phương án', tf: 'Chọn Đúng hoặc Sai cho từng ý', sa: 'Nhập đáp số',
      decimal: 'Ví dụ 12, −3 hoặc 2,5.', T: 'Đúng', F: 'Sai',
      result: 'Kết quả luyện tập', score: 'Điểm', review: 'Lời giải từng câu',
      correct: 'Đúng', wrong: 'Sai', incomplete: 'Chưa hoàn thành', blank: 'Chưa trả lời',
      yours: 'Bạn trả lời', key: 'Đáp án đúng', solution: 'Lời giải', more: 'Luyện tiếp', source: 'Nguồn',
      hints: 'Gợi ý', hintNo: (n) => 'Gợi ý ' + n, hint: (n, total) => (n ? 'Gợi ý tiếp' : '💡 Xem gợi ý') + ' (' + (n + 1) + '/' + total + ')',
      hintsDone: 'Bạn đã xem hết gợi ý. Thử tự làm tiếp nhé, lời giải đầy đủ có ở phần kết quả.',
      hintsUsed: (n, total) => '💡 Bạn đã xem ' + n + '/' + total + ' gợi ý ở câu này.',
      streak: (n) => '🔥 ' + n + ' ngày luyện liên tiếp', today: (n) => 'hôm nay đã làm ' + n + ' câu', todayNone: 'hôm nay chưa luyện câu nào',
      again: (n) => '🔁 Có ' + n + ' câu từng làm sai đến lúc ôn lại.', againBtn: (n) => 'Ôn lại ' + n + ' câu', againLater: (n) => '🔁 ' + n + ' câu sai đang chờ ôn lại vào những ngày tới.',
      againHelp: 'Câu làm sai sẽ quay lại sau 1 ngày, đúng thì 3 ngày, rồi 7 ngày. Đúng ba lần là thuộc.', againTitle: 'Ôn lại câu từng sai',
      againNote: (n) => n + ' câu sai chờ ôn lại', againDone: '🌟 Hôm nay bạn đã ôn hết các câu từng sai. Giỏi lắm!'
    } : {
      grade: 'Grade', pickGrade: 'Choose a grade', topic: 'Topic', allTopics: 'All topics', mix: '🔀 Mixed review: chapters you have studied',
      level: 'Difficulty', allLevels: 'All levels', levels: ['Recall', 'Understanding', 'Application', 'Advanced application'],
      streak: (n) => '🔥 ' + n + (n === 1 ? ' day' : ' days') + ' of practice in a row', today: (n) => n + (n === 1 ? ' question' : ' questions') + ' today', todayNone: 'no questions yet today',
      again: (n) => '🔁 ' + n + (n === 1 ? ' question you missed is' : ' questions you missed are') + ' ready to try again.', againBtn: (n) => 'Try ' + n + ' again', againLater: (n) => '🔁 ' + n + ' missed ' + (n === 1 ? 'question waits' : 'questions wait') + ' for the coming days.',
      againHelp: 'A question you miss comes back after 1 day; right, then after 3 days, then 7. Right three times and you have it.', againTitle: 'Missed questions, again',
      againNote: (n) => n + ' missed ' + (n === 1 ? 'question' : 'questions') + ' to review', againDone: '🌟 You have reviewed every missed question for today. Well done!',
      count: 'Questions', start: 'Start practice', retry: 'Try loading again', selectFirst: 'Choose a grade to see available topics.',
      loading: 'Loading the question bank…', loadingSet: 'Picking your questions…',
      loadError: 'The question bank could not load. Check your connection and try again.',
      noMatch: 'No questions match. Try changing the topic or difficulty.',
      have: (n) => n + (n === 1 ? ' matching question with a solution.' : ' matching questions with solutions.'),
      fewer: (n) => 'Choose ' + n, countError: 'Enter a number from 1 to ' + maxCount + '.',
      missing: (n) => n === 1 ? 'You have 1 unfinished question. Submit anyway?' : 'You have ' + n + ' unfinished questions. Submit anyway?',
      abandon: 'Leave this session and change your settings?', change: 'Change settings',
      question: (i) => 'Question ' + i, position: (i, n) => 'Question ' + i + ' / ' + n,
      answered: (n, total) => n + '/' + total + ' answered', jump: 'Jump to a question',
      back: 'Previous', next: 'Next', submit: 'Submit',
      mc: 'Choose one option', tf: 'Mark each statement true or false', sa: 'Enter your answer',
      decimal: 'For example, 12, −3 or 2.5.', T: 'True', F: 'False',
      result: 'Practice results', score: 'Score', review: 'Worked solutions',
      correct: 'Correct', wrong: 'Incorrect', incomplete: 'Unfinished', blank: 'Unanswered',
      yours: 'Your answer', key: 'Correct answer', solution: 'Solution', more: 'Practise again', source: 'Source',
      hints: 'Hints', hintNo: (n) => 'Hint ' + n, hint: (n, total) => (n ? 'Next hint' : '💡 Show a hint') + ' (' + (n + 1) + '/' + total + ')',
      hintsDone: 'That was the last hint. Have a go now, and the full solution is waiting in your results.',
      hintsUsed: (n, total) => '💡 You used ' + n + ' of ' + total + ' hints on this question.'
    };
    const bankUrl = new URL(url, root.location.href);
    const bankPage = new URL('../', bankUrl);
    const settings = ctx.store.get('bank-settings', {}) || {};
    // A link from a chapter page (13/12/2026) opens the tool on that chapter and level: ?grade=g10&chapter=<chapter id>&level=VD
    const linked = new URLSearchParams(root.location.search);
    const linkedChapter = linked.get('chapter') || '';
    if (/^g(?:[1-9]|1[0-2])$/.test(linked.get('grade') || '')) { settings.grade = linked.get('grade'); settings.topic = ''; }
    if (linked.has('seed')) settings.level = '';
    if (linked.has('level')) settings.level = levels.includes(linked.get('level')) ? linked.get('level') : '';
    // T2 "Ôn trộn" (Đợt 2, 16/12/2026): ?grade=g3&mix=1 starts 10 questions mixed from the chapters this learner has studied
    // (lessons ticked or tested on this device; all chapters when there is nothing yet), one chapter after another.
    const linkedMix = linked.get('mix') === '1';
    let mixStart = linkedMix;
    if (linkedMix) { settings.topic = 'mix'; settings.level = ''; settings.count = 10; }
    // Ôn thêm (21/12/2026): ?grade=g7&lesson=<lesson id> starts up to 10 questions of that one lesson
    const linkedLesson = !linkedMix && /^[a-z0-9-]+$/.test(linked.get('lesson') || '') ? linked.get('lesson') : '';
    let lessonStart = !!linkedLesson;
    // 5 câu mỗi ngày (Góc ôn thi, 22/12/2026): ?grade=g9&daily=1 starts the same 5 questions for everyone on the same
    // day (Vietnam time), one from each of 5 chapters picked by the date, so a class can talk about them together.
    const linkedDaily = !linkedMix && !linkedLesson && linked.get('daily') === '1';
    let dailyStart = linkedDaily;
    if (linkedDaily) { settings.topic = ''; settings.level = ''; settings.count = 5; }
    if (linkedLesson) { settings.level = ''; settings.count = 10; }
    const lessonOf = new Map();
    let setLessons = [];
    const studied = new Set();
    try {
      (JSON.parse(localStorage.getItem('lm-done') || '[]') || []).forEach((id) => studied.add(String(id)));
      (JSON.parse(localStorage.getItem('lm-log') || '[]') || []).forEach((x) => { if (x && x.l) studied.add(String(x.l)); });
    } catch { /* private mode: mix every chapter */ }
    const chapterOf = new Map();
    const cache = new Map();
    const fmt = new Intl.NumberFormat(ctx.vi ? 'vi' : 'en', { maximumFractionDigits: 2 });
    let topics = new Map(), index, pool = [], questions = [], answers = [], hints = [], hintsUsed = [], previous = new Set(), current = 0, topicLoad = 0;
    /* Coming back (22/12/2026): days practised (a streak, today's count) and the questions missed, which come back for
       review after 1, 3 and 7 days (LMT.againMiss / againRight). Kept on this device only. */
    let setRefs = [], setGrade = '', reviewing = false;
    const L = root.LMT, dayKey = (t) => { const x = new Date(t); return x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate(); };
    const againList = () => { const a = ctx.store.get('again', []); return Array.isArray(a) ? a : []; };

    panel.innerHTML = `
      <div class="tl-panel mpb-habit" id="mpb-habit" hidden></div>
      <form class="tl-panel" id="mpb-setup" novalidate>
        <fieldset class="mpb-fields"><div class="mp-grid">
          <label class="mp-f mpb-grade-field">${text.grade}<select id="mpb-grade" disabled><option value="">${text.pickGrade}</option></select></label>
          <label class="mp-f mpb-topic-field">${text.topic}<select id="mpb-topic" disabled><option value="">${text.allTopics}</option></select></label>
          <label class="mp-f">${text.level}<select id="mpb-level"><option value="">${text.allLevels}</option>
            ${levels.map((level, i) => '<option value="' + level + '">' + text.levels[i] + '</option>').join('')}</select></label>
          <label class="mp-f">${text.count}<input id="mpb-count" type="number" min="1" max="${maxCount}" step="1" inputmode="numeric" required></label>
        </div></fieldset>
        <label id="mpb-unlimited" hidden><input type="checkbox" id="mpb-vectors"> ${ctx.vi ? '🔁 Luyện không giới hạn (câu mới mỗi lần)' : '🔁 Unlimited practice (fresh questions every time)'}</label>
        <p class="tl-help" id="mpb-status" role="status"></p>
        <div class="tl-row">
          <button class="btn" id="mpb-start" disabled>${text.start}</button>
          <button class="btn btn-outline" type="button" id="mpb-fewer" hidden></button>
          <button class="btn btn-outline" type="button" id="mpb-retry" hidden>${text.retry}</button>
        </div>
      </form>
      <section class="tl-panel" id="mpb-work" aria-labelledby="mpb-heading" hidden>
        <div class="mpb-progress">
          <h2 id="mpb-heading" tabindex="-1"></h2>
          <p class="tl-help" id="mpb-progress" role="status"></p>
        </div>
        <div id="mpb-question"></div>
        <div class="mpb-actions">
          <div class="tl-row"><button type="button" class="btn btn-outline" id="mpb-back">${text.back}</button>
          <button type="button" class="btn btn-outline" id="mpb-next">${text.next}</button></div>
          <button type="button" class="btn" id="mpb-submit">${text.submit}</button>
        </div>
        <div class="mpb-jump" role="group" aria-label="${text.jump}"></div>
        <button type="button" class="btn btn-outline btn-sm" id="mpb-change">${text.change}</button>
      </section>
      <section class="tl-panel" id="mpb-result" aria-labelledby="mpb-result-heading" hidden>
        <h2 id="mpb-result-heading" tabindex="-1">${text.result}</h2>
        <div id="mpb-score"></div>
        <div class="tl-row">
          <button type="button" class="btn" id="mpb-more">${text.more}</button>
          <button type="button" class="btn btn-outline" id="mpb-settings">${text.change}</button>
        </div>
        <h3>${text.review}</h3><div id="mpb-review"></div>
      </section>`;

    const $ = (id) => panel.querySelector('#mpb-' + id);
    const setup = $('setup'), grade = $('grade'), topic = $('topic'), level = $('level'), count = $('count');
    const start = $('start'), fewer = $('fewer'), retry = $('retry'), work = $('work'), result = $('result');
    const status = $('status'), question = $('question'), jump = work.querySelector('.mpb-jump');
    level.value = levels.includes(settings.level) ? settings.level : '';
    count.value = Number.isInteger(settings.count) && settings.count >= 1 && settings.count <= maxCount ? settings.count : 10;
    const vectorMode = $('vectors'), recent = new Set();
    let shared = /^\d{1,10}$/.test(linked.get('seed')) ? Number(linked.get('seed')) >>> 0 : null;
    function generatedSet(wanted) {
      const seed = shared ?? (Math.random() * 4294967296 >>> 0);
      const types = level.value === 'NB' ? [0,1,2,3,5] : level.value === 'TH' ? [4,6,7,8] : [0,1,2,3,4,5,6,7,8];
      const list = [], seen = new Set();
      if (shared !== null && /^[0-8]$/.test(linked.get('type'))) {
        const one = root.lmVectorQuestion(shared, +linked.get('type'), ctx.vi);
        shared = null;
        return [one];
      }
      for (let i = 0; list.length < wanted && i < 5000; i++) {
        const item = root.lmVectorQuestion((seed + i) >>> 0, types[(seed+i) % types.length], ctx.vi);
        if (seen.has(item.q) || (shared === null && recent.has(item.q))) continue;
        seen.add(item.q);
        list.push(item);
      }
      if (list.length !== wanted) throw Error('Could not fill the set');
      for (const q of seen) recent.add(q);
      while (recent.size > 400) recent.delete(recent.values().next().value);
      shared = null;
      return list;
    }
    vectorMode.onchange = updatePool;
    const option = (label, value) => new Option(label, value);

    function getJSON(file) {
      if (!cache.has(file)) {
        cache.set(file, fetch(new URL(file, bankUrl)).then((response) => {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.json();
        }).catch((error) => {
          cache.delete(file);
          throw error;
        }));
      }
      return cache.get(file);
    }

    function notice(message, error) {
      status.textContent = message;
      status.classList.toggle('tl-err', Boolean(error));
    }

    async function loadGrades() {
      retry.hidden = true;
      notice(text.loading);
      try {
        const grades = await getJSON('index.json');
        const classes = grades.filter((item) => /^g(?:[1-9]|1[0-2])$/.test(item.id));
        grade.append(...classes.map((item) => option(item.name, item.id)));
        grade.disabled = !classes.length;
        grade.value = classes.some((item) => item.id === settings.grade) ? settings.grade : '';
        loadTopics(settings.topic);
      } catch {
        notice(text.loadError, true);
        retry.hidden = false;
        retry.onclick = loadGrades;
      }
    }

    async function loadTopics(preferred = '') {
      const selected = grade.value;
      const version = ++topicLoad;
      index = null;
      pool = [];
      topics = new Map();
      retry.hidden = fewer.hidden = start.disabled = topic.disabled = true;
      topic.replaceChildren(option(text.allTopics, ''));
      if (!selected) {
        notice(grade.disabled ? text.noMatch : text.selectFirst);
        return;
      }
      notice(text.loading);
      try {
        const data = await getJSON('practice/' + selected + '.json');
        if (version !== topicLoad) return;
        index = data;
        const all = [];
        topic.append(option(text.mix, 'mix'));
        data.chapters.forEach((chapter, ci) => {
          const block = document.createElement('optgroup');
          block.label = chapter.title;
          block.append(option(chapter.title, String(ci)));
          const chapterItems = [];
          chapter.lessons.forEach((lesson, li) => {
            const id = ci + '-' + li;
            lesson.items.forEach((item) => lessonOf.set(item, lesson));
            if (linkedLesson && lesson.id === linkedLesson && selected === settings.grade) preferred = id;
            block.append(option(lesson.title, id));
            topics.set(id, lesson.items);
            chapterItems.push(...lesson.items);
          });
          topic.append(block);
          topics.set(String(ci), chapterItems);
          all.push(...chapterItems);
        });
        topics.set('', all);
        // the mixed review: chapters with a studied lesson, or every chapter
        const seen = data.chapters.filter((chapter) => chapter.lessons.some((lesson) => lesson.id && studied.has(lesson.id)));
        const mixFrom = seen.length >= 2 ? seen : data.chapters;
        chapterOf.clear();
        mixFrom.forEach((chapter) => chapter.lessons.forEach((lesson) => lesson.items.forEach((item) => chapterOf.set(item, chapter.id))));
        topics.set('mix', Array.from(chapterOf.keys()));
        const linkedAt = linkedChapter && selected === settings.grade ? data.chapters.findIndex((chapter) => chapter.id === linkedChapter) : -1;
        if (linkedAt >= 0) preferred = String(linkedAt);
        topic.value = topics.has(preferred) ? preferred : '';
        topic.disabled = !all.length;
        vectorMode.checked = shared !== null && linkedChapter === 'vectors';
        updatePool();
        if (vectorMode.checked && shared !== null) { count.value = 1; updatePool(); startSet(); }
        if (mixStart && topic.value === 'mix' && !start.disabled) { mixStart = false; startSet(); }
        if (dailyStart && topic.value === '' && !start.disabled) { dailyStart = false; startSet(dailyPick(), true); }
        if (lessonStart && /^\d+-\d+$/.test(topic.value)) {
          lessonStart = false;
          if (pool.length && pool.length < count.valueAsNumber) { count.value = pool.length; updatePool(); }
          if (!start.disabled) startSet();
        }
      } catch {
        if (version !== topicLoad) return;
        notice(text.loadError, true);
        retry.hidden = false;
        retry.onclick = () => loadTopics(preferred);
      }
    }

    function updatePool() {
      if (!index) return;
      const canGenerate = grade.value === 'g10' && index.chapters[topic.value]?.id === 'vectors' && ['', 'NB', 'TH'].includes(level.value);
      $('unlimited').hidden = !canGenerate;
      if (!canGenerate) vectorMode.checked = false;
      const unique = new Map();
      for (const item of topics.get(topic.value)) {
      if (level.value && item.level !== level.value) continue;
      if (!unique.has(item.id) || unique.get(item.id).generated) unique.set(item.id, item);
      }
      pool = Array.from(unique.values());
      const wanted = count.valueAsNumber;
      const valid = Number.isInteger(wanted) && wanted >= 1 && wanted <= maxCount;
      if (vectorMode.checked) {
        start.disabled = !valid;
        fewer.hidden = true;
        notice(valid ? (ctx.vi ? 'Chọn số câu rồi bắt đầu nhé.' : 'Choose how many questions to try.') : text.countError);
        return;
      }
      start.disabled = !valid || wanted > pool.length;
      fewer.hidden = !(valid && pool.length && wanted > pool.length);
      if (!fewer.hidden) fewer.textContent = text.fewer(pool.length);
      notice(!pool.length ? text.noMatch : !valid && count.value ? text.countError : text.have(pool.length));
    }

    // one question from each chapter in turn, so the set mixes topics (interleaving) instead of grouping them
    function mixQuestions(items, wanted, seenBefore) {
      const groups = new Map();
      items.forEach((item) => { const c = chapterOf.get(item) || ''; if (!groups.has(c)) groups.set(c, []); groups.get(c).push(item); });
      const queues = Array.from(groups.values()).map((g) => selectQuestions(g, g.length, seenBefore, sampleIndexes));
      const order = sampleIndexes(queues.length, queues.length).map((i) => queues[i]);
      const out = [];
      while (out.length < wanted && order.some((q) => q.length)) order.forEach((q) => { if (q.length && out.length < wanted) out.push(q.shift()); });
      return out;
    }

    function dailyPick() {
      const day = Math.floor((Date.now() + 7 * 36e5) / 864e5);
      let h = (Math.imul(day, 2654435761) ^ Math.imul(Number(grade.value.slice(1)) || 1, 40503)) >>> 0 || 1;
      const rnd = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
      const shuffled = (list) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const groups = index.chapters.map((chapter) => {
        const unique = new Map();
        chapter.lessons.forEach((lesson) => lesson.items.forEach((item) => { if (!unique.has(item.id)) unique.set(item.id, item); }));
        return Array.from(unique.values());
      }).filter((items) => items.length);
      const out = [];
      shuffled(groups).forEach((items) => {
        if (out.length >= 5) return;
        const middle = items.filter((item) => item.level === 'TH' || item.level === 'VD');
        const from = middle.length ? middle : items;
        out.push(from[Math.floor(rnd() * from.length)]);
      });
      return out;
    }

    let dailyGrade = '';
    async function startSet(forced, daily) {
      dailyGrade = daily ? grade.value : '';
      if (start.disabled) return;
      const selected = grade.value, wanted = count.valueAsNumber;
      const config = { grade: selected, topic: topic.value, level: level.value, count: wanted };
      const source = index.sources;
      const seenBefore = settings.grade === selected ? previous : new Set();
      const refs = Array.isArray(forced) && forced.length ? forced : vectorMode.checked ? [] : topic.value === 'mix' ? mixQuestions(pool, wanted, seenBefore) : selectQuestions(pool, wanted, seenBefore, sampleIndexes);
      setLessons = refs.map((ref) => lessonOf.get(ref) || null);
      const formFields = setup.querySelector('fieldset');
      formFields.disabled = start.disabled = true;
      retry.hidden = true;
      notice(text.loadingSet);
      try {
        questions = vectorMode.checked ? generatedSet(wanted) : await Promise.all(refs.map(async ({ file, at }) => {
          const data = await getJSON(file === 'base' ? selected + '.json' : 'nh/' + selected + '-' + file + '.json');
          const item = data.items[at];
          if (!item?.e) throw new Error('Question unavailable');
          return { ...item, source: file !== 'base' && !item.m ? source[item.s] : '' };
        }));
        // a question is known by its grade and its content key (the same key after the bank grows), not by its position
        setRefs = vectorMode.checked ? [] : refs.map((r) => ({ id: selected + ':' + (r.key || r.file + '@' + r.at), k: r.key || '', f: r.file, a: r.at }));
        setGrade = selected; reviewing = false;
        answers = questions.map((item) => item.y === 'tf' ? ['-', '-', '-', '-'] : '');
        hints = questions.map(hintSteps);
        hintsUsed = questions.map(() => 0);
        jump.replaceChildren(...questions.map((_, i) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'mpb-jump-button';
          button.textContent = i + 1;
          button.onclick = () => showQuestion(i);
          return button;
        }));
        showQuestion(0);
        previous = new Set(refs.map((item) => item.id));
        ctx.store.set('bank-settings', Object.assign(settings, config));
        $('habit').hidden = setup.hidden = result.hidden = true;
        work.hidden = false;
        focusQuestion();
      } catch {
        notice(text.loadError, true);
      } finally {
        formFields.disabled = false;
        start.disabled = false;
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
      if (root.katex) {
        template.content.querySelectorAll('.tex').forEach((node) => {
          try {
            root.katex.render(node.textContent, node, { displayMode: node.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' });
          } catch {
            // Keep the original TeX available if the renderer cannot run.
          }
        });
      }
      container.replaceChildren(template.content);
    }

    function isComplete(item, answer) {
      return item.y === 'tf' ? answer.every((value) => value !== '-') : Boolean(answer.trim());
    }

    function radio(name, value, selected) {
      return '<input type="radio" name="' + name + '" value="' + value + '"' + (selected ? ' checked' : '') + '>';
    }

    function choices(item, answer) {
      if (item.y === 'sa') {
        return '<label class="mpb-short">' + text.sa + '<input type="text" id="mpb-answer" autocomplete="off" spellcheck="false" maxlength="60" value="' +
          esc(answer) + '" aria-describedby="mpb-decimal"></label><p class="tl-help" id="mpb-decimal">' + text.decimal + '</p>';
      }
      const rows = item.o.map((html, i) => item.y === 'mc'
        ? '<label class="mpb-choice">' + radio('mpb-pick', letters[i], answer === letters[i]) +
          '<b>' + letters[i] + '.</b><span class="mpb-option">' + html + '</span></label>'
        : '<div class="mpb-statement" role="group" aria-labelledby="mpb-statement-' + i + '"><div id="mpb-statement-' + i + '"><b>' +
          letters[i].toLowerCase() + ')</b> ' + html + '</div><div class="mpb-binary">' +
          ['T', 'F'].map((value) => '<label class="mpb-choice">' + radio('mpb-tf-' + i, value, answer[i] === value) + text[value] + '</label>').join('') +
          '</div></div>').join('');
      return '<fieldset class="mpb-fields"><legend>' + text[item.y] + '</legend><div class="mpb-choices">' + rows + '</div></fieldset>';
    }

    function syncProgress() {
      const complete = questions.map((item, i) => isComplete(item, answers[i]));
      $('progress').textContent = text.answered(complete.filter(Boolean).length, questions.length);
      Array.from(jump.children).forEach((button, i) => {
        button.setAttribute('aria-current', i === current ? 'step' : 'false');
        button.setAttribute('aria-label', text.question(i + 1) + ' · ' + text.answered(Number(complete[i]), 1));
        button.classList.toggle('is-answered', complete[i]);
      });
    }

    function showQuestion(i) {
      current = i;
      const item = questions[i];
      $('heading').textContent = text.position(i + 1, questions.length);
      render(question, '<div class="mpb-content">' + item.q + '</div>' + choices(item, answers[i]) + '<div id="mpb-hint-box"></div>');
      if (item.seed !== undefined) {
        const link = document.createElement('a');
        const url = new URL(root.location.pathname, root.location.origin);
        url.search = new URLSearchParams({ grade:'g10', chapter:'vectors', seed:item.seed, type:item.kind });
        link.href = url.href;
        link.textContent = ctx.vi ? 'Mở riêng câu này' : 'Open this question';
        question.appendChild(link);
      }
      showHints();
      $('back').disabled = i === 0;
      $('next').disabled = i === questions.length - 1;
      syncProgress();
      focusQuestion();
    }

    // Hints are opened one at a time and stay open for this question; only the hint box redraws, so an answer being typed keeps its focus.
    function showHints(focusLast) {
      const box = $('hint-box'), list = hints[current], used = hintsUsed[current];
      if (!box) return;
      if (!list.length) { box.replaceChildren(); return; }
      render(box, '<section class="mpb-hints" aria-label="' + text.hints + '">' +
        (used ? '<ol class="mpb-hint-list">' + list.slice(0, used).map((html, n) => '<li tabindex="-1"><span class="mpb-hint-no">' + text.hintNo(n + 1) +
          '</span><div class="mpb-content">' + html + '</div></li>').join('') + '</ol>' : '') +
        (used < list.length ? '<button type="button" class="btn btn-outline btn-sm" id="mpb-hint">' + text.hint(used, list.length) + '</button>'
          : '<p class="tl-help mpb-hint-done">' + text.hintsDone + '</p>') + '</section>');
      if (focusLast) {
        const last = box.querySelector('.mpb-hint-list li:last-child');
        last?.focus({ preventScroll: true });
        last?.scrollIntoView({ block: 'nearest' });
      }
    }

    function focusQuestion() {
      if (!work.hidden && !panel.hidden) {
        $('heading').focus({ preventScroll: true });
        work.scrollIntoView({ block: 'nearest' });
      }
    }

    function mark(item, answer) {
      if (!isComplete(item, answer)) return 'incomplete';
      if (item.y === 'tf') return answer.join('') === item.k ? 'correct' : 'wrong';
      if (item.y === 'mc') return answer === item.k ? 'correct' : 'wrong';
      const value = numberAnswer(answer), key = numberAnswer(item.k);
      return Number.isFinite(value) && Math.abs(value - key) < 1e-9 ? 'correct' : 'wrong';
    }

    function reviewAnswer(item, answer) {
      if (item.y === 'mc') return answer ? '<b>' + answer + '.</b> ' + item.o[letters.indexOf(answer)] : esc(text.blank);
      if (item.y === 'tf') return Array.from(answer, (value, i) => letters[i].toLowerCase() + ') ' + (text[value] || text.blank)).join(' · ');
      return esc(answer.trim() || text.blank);
    }

    function submit() {
      const marks = questions.map((item, i) => mark(item, answers[i]));
      const right = marks.filter((label) => label === 'correct').length;
      const unfinished = marks.filter((label) => label === 'incomplete').length;
      if (unfinished && !root.confirm(text.missing(unfinished))) return;
      if (work.hidden) return;
      const earned = marks.filter((m, i) => m === 'correct' && hintsUsed[i]).length;
      if (earned && root.lmPlan) {
        try {
          const effort = root.lmJournal.read('lm-effort', {});
          const week = root.lmPlan.week({ effort }, Date.now());
          root.localStorage.setItem('lm-effort', JSON.stringify({ w: week.w, hint: week.hint + earned }));
        } catch (_) { /* Private browsing can disable storage. */ }
      }
      record(marks);
      work.hidden = true;
      result.hidden = false;
      $('score').innerHTML = '<p class="mpb-score">' + text.score + ' <strong>' + fmt.format(10 * right / questions.length) + ' / 10</strong></p>' +
        '<p class="tl-help">' + text.correct + ' ' + right + '/' + questions.length + ' · ' +
        text.wrong + ' ' + (questions.length - right - unfinished) + ' · ' + text.incomplete + ' ' + unfinished + '</p>';
      const firstMiss = marks.findIndex((label) => label !== 'correct');
      reviewMore(marks);
      render($('review'), questions.map((item, i) => {
        const statements = item.y === 'tf' ? '<ol type="a">' + item.o.map((html) => '<li>' + html + '</li>').join('') + '</ol>' : '';
        const source = item.source ? '<p class="tl-help">' + text.source + ' · <a href="' + esc(item.h) + '">' + esc(item.source) + '</a></p>' : '';
        return '<details class="mpb-review"' + (i === Math.max(firstMiss, 0) ? ' open' : '') + '><summary>' + text.question(i + 1) +
          ' <span class="mpb-mark mpb-' + marks[i] + '">' + text[marks[i]] + '</span></summary><div class="mpb-content">' + item.q + statements +
          '<div class="mpb-answer"><b>' + text.yours + '</b><div>' + reviewAnswer(item, answers[i]) + '</div></div>' +
          '<div class="mpb-answer"><b>' + text.key + '</b><div>' + reviewAnswer(item, item.k) + '</div></div>' +
          (hintsUsed[i] ? '<p class="tl-help">' + text.hintsUsed(hintsUsed[i], hints[i].length) + '</p>' : '') +
          '<h4>' + text.solution + '</h4>' + item.e + source + '</div></details>';
      }).join(''));
      const help = marks.findIndex((m, i) => m === 'wrong' && hints[i].length && !hintsUsed[i]);
      if (help >= 0 && root.lmSay) {
        const box = $('review').querySelectorAll('.mpb-review')[help];
        box.open = true;
        const note = document.createElement('div'), btn = document.createElement('button');
        const who = /^g[1-5]$/.test(grade.value) ? 'em' : 'bạn';
        note.textContent = ctx.vi ? 'Sai câu này là bình thường, ' + who + ' xem gợi ý bước đầu nhé.' : 'Mistakes help us learn. Try the first hint.';
        btn.type = 'button';
        btn.className = 'btn btn-outline';
        btn.textContent = ctx.vi ? 'Xem gợi ý' : 'See hint';
        note.appendChild(btn);
        box.querySelector('.mpb-answer').before(note);
        root.lmSay(note);
        btn.onclick = () => {
          const step = document.createElement('div');
          btn.replaceWith(step);
          render(step, hints[help][0]);
          step.tabIndex = -1;
          step.focus();
        };
      }
      $('result-heading').focus({ preventScroll: true });
      result.scrollIntoView({ block: 'start' });
    }

    /* Ôn thêm (21/12/2026): above the review, up to 3 lessons with the most wrong answers, each with its links
       (lesson, 10 more questions, handbook, document) from the "o" of each lesson in practice/<grade>.json */
    function reviewMore(marks) {
      let box = $('onthem');
      if (!box) { box = document.createElement('section'); box.id = 'mpb-onthem'; box.className = 'mpb-onthem'; $('review').previousElementSibling.before(box); }
      const tally = new Map();
      marks.forEach((m, i) => { const ls = setLessons[i]; if (m !== 'correct' && ls && ls.o) tally.set(ls, (tally.get(ls) || 0) + 1); });
      const top = Array.from(tally).sort((a, b) => b[1] - a[1]).slice(0, 3);
      box.hidden = !top.length;
      if (!top.length) { box.replaceChildren(); return; }
      const a = (href, label) => '<a href="' + esc(href) + '">' + esc(label) + '</a>';
      box.innerHTML = '<h3>' + (ctx.vi ? 'Ôn thêm những bài còn sai' : 'Review the lessons with wrong answers') + '</h3>' + top.map(([ls, n]) => {
        const o = ls.o, links = [a(o.u, '📖 ' + ls.title)];
        if (o.pr && !(linkedLesson && ls.id === linkedLesson)) links.push(a(o.pr[0], '🎯 ' + (ctx.vi ? 'Luyện thêm ' + o.pr[1] + ' câu bài này' : 'Practise ' + o.pr[1] + ' more')));
        if (o.hb) links.push(a(o.hb[1], '📘 ' + (ctx.vi ? 'Cẩm nang: ' : 'Handbook: ') + o.hb[0]));
        if (o.doc) links.push(a(o.doc[1], '📄 ' + o.doc[0]));
        return '<p class="on-them"><b>' + (ctx.vi ? n + ' câu chưa đúng:' : n + ' not right yet:') + '</b> ' + links.join(' ') + '</p>';
      }).join('');
    }

    function record(marks) {
      const now = Date.now(), done = marks.filter((m) => m !== 'incomplete').length;
      // 5 câu mỗi ngày: the Góc ôn thi page ticks the Vietnam-time days on which today's 5 were handed in (lm-5cau-g9).
      if (dailyGrade && done) {
        try {
          const key = 'lm-5cau-' + dailyGrade, day = Math.floor((now + 7 * 36e5) / 864e5);
          let list = JSON.parse(root.localStorage.getItem(key) || '[]'); if (!Array.isArray(list)) list = [];
          if (!list.includes(day)) list.push(day);
          root.localStorage.setItem(key, JSON.stringify(list.slice(-150)));
        } catch (_) { /* Private browsing can disable storage. */ }
      }
      if (done) {
        let days = ctx.store.get('days', []); if (!Array.isArray(days)) days = [];
        const k = dayKey(now); if (days[days.length - 1] !== k) days.push(k);
        ctx.store.set('days', days.slice(-120));
        const t = ctx.store.get('today', {}) || {};
        ctx.store.set('today', { d: k, n: (t.d === k ? t.n || 0 : 0) + done });
      }
      let list = againList();
      marks.forEach((m, i) => {
        const ref = setRefs[i]; if (!ref || m === 'incomplete') return;
        list = m === 'correct' ? L.againRight(list, ref.id, now) : L.againMiss(list, Object.assign({ g: setGrade }, ref), now);
      });
      ctx.store.set('again', list);
      drawHabit();
    }
    function drawHabit() {
      const box = $('habit'), now = Date.now(), days = ctx.store.get('days', []), n = L.streak(days, now), t = ctx.store.get('today', {}) || {};
      const k = dayKey(now), todayN = t.d === k ? t.n || 0 : 0, list = againList(), due = L.againDue(list, now);
      let html = '';
      if (n || todayN) html += '<p class="mpb-streak">' + esc(n ? text.streak(n) : '') + (n ? ' · ' : '') + esc(todayN ? text.today(todayN) : text.todayNone) + '</p>';
      if (due.length) html += '<p>' + esc(text.again(due.length)) + ' <button type="button" class="btn btn-sm" id="mpb-again">' + esc(text.againBtn(Math.min(10, due.length))) + '</button></p><p class="tl-help">' + esc(text.againHelp) + '</p>';
      else if (list.length) html += '<p class="tl-help">' + esc(reviewing ? text.againDone + ' ' : '') + esc(text.againLater(list.length)) + '</p>';
      box.innerHTML = html; box.hidden = !html;
      const b = $('again'); if (b) b.onclick = startReview;
      L.note('math-practice', [n ? text.streak(n).replace(/^🔥 /, '') : '', list.length ? text.againNote(list.length) : ''].filter(Boolean).join(' · '));
    }
    /* "Try again": up to 10 missed questions that are due, from the grade files they came from */
    async function startReview() {
      const now = Date.now(), due = L.againDue(againList(), now).slice(0, 10);
      if (!due.length) return;
      notice(text.loadingSet);
      const got = await Promise.all(due.map(async (r) => {
        try {
          // where the question sits now: look its key up in the grade's practice index (positions move as the bank grows)
          const idx = await getJSON('practice/' + r.g + '.json');
          let ref = null;
          if (r.k) idx.chapters.some((c) => c.lessons.some((l) => l.items.some((x) => { if (x.key === r.k) { ref = x; return true; } return false; })));
          if (!ref) return null;
          const data = await getJSON(ref.file === 'base' ? r.g + '.json' : 'nh/' + r.g + '-' + ref.file + '.json');
          const item = data.items[ref.at];
          return item && item.e ? { r: Object.assign({}, r, { f: ref.file, a: ref.at }), item: { ...item, source: ref.file !== 'base' && !item.m && idx.sources ? idx.sources[item.s] || '' : '' } } : null;
        } catch { return null; }
      }));
      const ok = got.filter(Boolean), gone = due.filter((r, i) => !got[i]).map((r) => r.id);
      if (gone.length) ctx.store.set('again', againList().filter((x) => gone.indexOf(x.id) < 0));   // a question that changed or left the bank
      if (!ok.length) { notice(text.loadError, true); drawHabit(); return; }
      questions = ok.map((x) => x.item); setRefs = ok.map((x) => ({ id: x.r.id, k: x.r.k, f: x.r.f, a: x.r.a })); setGrade = ok[0].r.g; reviewing = true;
      setLessons = questions.map(() => null);
      answers = questions.map((item) => item.y === 'tf' ? ['-', '-', '-', '-'] : '');
      hints = questions.map(hintSteps);
      hintsUsed = questions.map(() => 0);
      jump.replaceChildren(...questions.map((_, i) => {
        const button = document.createElement('button');
        button.type = 'button'; button.className = 'mpb-jump-button'; button.textContent = i + 1;
        button.onclick = () => showQuestion(i);
        return button;
      }));
      showQuestion(0);
      $('habit').hidden = setup.hidden = result.hidden = true;
      work.hidden = false;
      focusQuestion();
    }
    function showSetup() {
      drawHabit();
      work.hidden = result.hidden = true;
      setup.hidden = false;
      updatePool();
      grade.focus({ preventScroll: true });
      setup.scrollIntoView({ block: 'nearest' });
    }

    grade.onchange = () => loadTopics();
    topic.onchange = level.onchange = count.oninput = updatePool;
    fewer.onclick = () => { count.value = pool.length; updatePool(); start.focus(); };
    setup.onsubmit = (event) => { event.preventDefault(); startSet(); };
    question.oninput = ({ target }) => {
      if (target.id === 'mpb-answer' || target.name === 'mpb-pick') answers[current] = target.value;
      else if (target.name?.startsWith('mpb-tf-')) answers[current][Number(target.name.slice(-1))] = target.value;
      else return;
      syncProgress();
    };
    question.onclick = ({ target }) => {
      if (!target.closest('#mpb-hint')) return;
      hintsUsed[current] = Math.min(hintsUsed[current] + 1, hints[current].length);
      showHints(true);
    };
    $('back').onclick = () => showQuestion(current - 1);
    $('next').onclick = () => showQuestion(current + 1);
    $('submit').onclick = submit;
    $('change').onclick = () => { if (root.confirm(text.abandon)) showSetup(); };
    $('settings').onclick = showSetup;
    $('more').onclick = () => { showSetup(); startSet(); };
    drawHabit();
    loadGrades();
  };
})(typeof window !== 'undefined' ? window : null);
