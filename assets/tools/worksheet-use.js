/* Open a worksheet for self-study, with answers tucked away until the learner checks them. */
(function (root) {
  'use strict';
  const prefix = '#worksheet=';

  // Fingerprints let a shared bank worksheet survive insertions and reordering in the bank.
  function fingerprint(value) {
    const json = JSON.stringify(value);
    let a = 2166136261, b = 5381;
    for (let i = 0; i < json.length; i++) {
      const code = json.charCodeAt(i);
      a = Math.imul(a ^ code, 16777619);
      b = Math.imul(b, 33) ^ code;
    }
    return ((a >>> 0) * 2097152 + (b >>> 11)).toString(36);
  }

  function questionId(item) {
    return fingerprint([item.y, item.q, item.o, item.k, item.a, item.x]);
  }

  function makeHash(options, sheet) {
    const { src, seed, title, space, info, key, versions } = options;
    const shared = { v: 1, src, seed, title, space, info, key, versions, sig: sheet.signature };
    if (src === 'bank') {
      Object.assign(shared, { bg: options.bg, expl: options.expl, ids: sheet.ids.join('.') });
    } else {
      const { grade, topic, kind, level, count, max, cols, nice, lang } = options;
      Object.assign(shared, { grade, topic, kind, level, count, max, cols, nice, lang });
    }
    return prefix + encodeURIComponent(JSON.stringify(shared));
  }

  function readHash(hash, exercise) {
    if (!hash.startsWith(prefix)) return null;
    const invalid = () => { throw new Error('Invalid worksheet link'); };
    if (hash.length > 8000) invalid();
    const data = JSON.parse(decodeURIComponent(hash.slice(prefix.length)));
    const int = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
    const str = (value, pattern) => typeof value === 'string' && pattern.test(value);
    const bool = (value) => typeof value === 'boolean';
    if (!data || data.v !== 1 || !int(data.seed, 1, 999999999) || !int(data.space, 0, 3) ||
        !int(data.versions, 1, 4) || typeof data.title !== 'string' || data.title.length > 80 ||
        !bool(data.info) || !bool(data.key) || !str(data.sig, /^[a-z0-9]{1,11}$/)) invalid();
    const { src, seed, title, space, info, key, versions, sig } = data;
    const shared = { src, seed, title, space, info, key, versions, sig };
    if (src === 'bank') {
      if (!str(data.bg, /^[a-z0-9-]{1,40}$/) || !bool(data.expl) ||
          !str(data.ids, /^[a-z0-9]{1,11}(?:\.[a-z0-9]{1,11}){0,239}$/)) invalid();
      return { ...shared, bg: data.bg, expl: data.expl, ids: data.ids.split('.') };
    }
    const { grade, topic, kind, level, count, max, cols, nice, lang } = data;
    const generator = exercise.TOPICS.find((item) => item.id === topic);
    if (src !== 'gen' || !int(grade, 0, 12) || !generator ||
        (grade && (grade < generator.grades[0] || grade > generator.grades[1])) ||
        !(generator.kinds.includes(kind) || (kind === 'mix' && generator.kinds.length > 1)) ||
        !int(level, 1, 3) || !int(count, 1, 60) || ![10, 20, 50, 100, 1000, 10000, 100000].includes(max) ||
        !int(cols, 1, 4) || !bool(nice) || !['vi', 'en'].includes(lang)) invalid();
    return { ...shared, grade, topic, kind, level, count, max, cols, nice, lang };
  }

  function markQuestion(key, answers) {
    if (answers.every((value) => !value)) return 'blank';
    if (answers.some((value) => !value)) return 'incomplete';
    return answers.join('') === key ? 'correct' : 'incorrect';
  }

  function show(panel, sheet, vi, bankPage) {
    const d = panel.ownerDocument, esc = root.LMT.esc;
    const T = vi ? {
      version: 'Mã đề', question: 'Câu', answer: 'Đáp số', working: 'Bài làm của em',
      check: 'Xem đáp án', rightAnswer: 'Đáp án đúng', T: 'Đúng', F: 'Sai', explain: 'Lời giải', source: 'Nguồn',
      submit: 'Nộp bài', retry: 'Làm lại trắc nghiệm', score: 'Điểm trắc nghiệm',
      retryWrong: 'Làm lại các câu sai', practice: 'Luyện lại các câu sai', practiceScore: 'Điểm luyện lại', back: 'Về kết quả cả phiếu',
      correct: 'Đúng', incorrect: 'Sai', blank: 'Bỏ trống', incomplete: 'Chưa trả lời đủ các ý',
      practiceCount: (fixed, incorrect) => 'Đã sửa đúng ' + fixed + ' câu · Còn sai ' + incorrect + ' câu',
      unfinishedCount: (count) => 'Chưa hoàn thành ' + count + ' câu',
      practiceComplete: 'Em đã sửa đúng hết các câu trong lượt này!',
      correctCount: (right, total) => 'Đúng ' + right + '/' + total + ' câu trắc nghiệm.'
    } : {
      version: 'Version', question: 'Question', answer: 'Your answer', working: 'Your working',
      check: 'Show answer', rightAnswer: 'Correct answer', T: 'True', F: 'False', explain: 'Worked solution', source: 'Source',
      submit: 'Submit', retry: 'Retry quiz', score: 'Quiz score',
      retryWrong: 'Retry incorrect questions', practice: 'Practise incorrect questions', practiceScore: 'Practice score', back: 'Back to full results',
      correct: 'Correct', incorrect: 'Incorrect', blank: 'Unanswered', incomplete: 'Some statements unanswered',
      practiceCount: (fixed, incorrect) => fixed + (fixed === 1 ? ' question' : ' questions') + ' corrected · ' + incorrect + ' still incorrect',
      unfinishedCount: (count) => count + (count === 1 ? ' unfinished question' : ' unfinished questions'),
      practiceComplete: 'You corrected every question in this round!',
      correctCount: (right, total) => right + ' of ' + total + ' quiz questions correct.'
    };
    panel.innerHTML = '<header><h2 id="ws-study-title" tabindex="-1">' + esc(sheet.title) + '</h2><p>' + esc(sheet.subtitle) + '</p></header>';
    const picker = d.createElement('label');
    picker.className = 'ws-f ws-version-picker';
    picker.innerHTML = esc(T.version) + '<select>' + sheet.versions.map((version, i) =>
      '<option value="' + i + '">' + esc(version.label) + '</option>').join('') + '</select>';
    if (sheet.versions.length > 1) panel.append(picker);
    const pages = [];

    function question(item, version, part, number) {
      const id = 'ws-study-' + version + '-' + part + '-' + number;
      const label = T.question + ' ' + number;
      const gradable = Boolean(item.key);
      let fields;
      if (item.kind === 'mc') {
        fields = '<div class="mpb-choices">' + item.options.map((html, i) =>
          '<label class="mpb-choice"><input type="radio" name="' + id + '" value="' + 'ABCD'[i] + '"><b>' + 'ABCD'[i] +
          '.</b><span class="mpb-option">' + html + '</span></label>').join('') + '</div>';
      } else if (item.kind === 'tf') {
        fields = '<div class="mpb-choices">' + item.options.map((html, i) =>
          '<fieldset class="mpb-fields"><legend>' + 'abcd'[i] + ') ' + html + '</legend><div class="mpb-binary">' +
          ['T', 'F'].map((value) => '<label class="mpb-choice"><input type="radio" name="' + id + '-' + i + '" value="' + value + '"> ' +
            esc(T[value]) + '</label>').join('') + '</div></fieldset>').join('') + '</div>';
      } else if (item.kind === 'tl') {
        fields = '<label class="ws-f">' + esc(T.working) + '<textarea rows="3" spellcheck="false"></textarea></label>';
      } else {
        fields = '<label class="mpb-short">' + esc(T.answer) + '<input type="text" autocomplete="off" spellcheck="false"></label>';
      }
      const solution = item.solution && item.solution !== item.answer ? '<h4>' + esc(T.explain) + '</h4>' + item.solution : '';
      const source = item.source ? '<p class="tl-help">' + esc(T.source) + ' · ' + esc(item.source) + '</p>' : '';
      const answer = gradable ? '<p><b>' + esc(T.rightAnswer) + '</b> · <span>' + item.answer + '</span></p>' : item.answer;
      return '<section class="ws-study-question mpb-content" aria-labelledby="' + id + '"><p id="' + id + '"><b>' + esc(label) + '</b>' +
        (gradable ? ' <span class="ws-study-mark" hidden></span>' : '') + '</p>' +
        item.body + fields + '<details class="ws-study-answer"' + (gradable ? ' hidden' : '') + '><summary>' + esc(T.check) + '</summary><div>' +
        answer + solution + '</div></details>' + source + '</section>';
    }

    function addGrading(page, items) {
      const sections = Array.from(page.querySelectorAll('.ws-study-question'));
      const rows = sections.flatMap((section, index) => {
        const key = items[index].key;
        if (!key) return [];
        const groups = new Map();
        for (const radio of section.querySelectorAll('input[type=radio]')) {
          if (!groups.has(radio.name)) groups.set(radio.name, []);
          groups.get(radio.name).push(radio);
        }
        return [{ section, key, groups: [...groups.values()], mark: section.querySelector('.ws-study-mark'), answer: section.querySelector('details.ws-study-answer') }];
      });
      if (!rows.length) return;

      const review = d.createElement('div');
      review.className = 'ws-study-result';
      review.hidden = true;
      review.innerHTML = '<h3 class="ws-practice-title" tabindex="-1" hidden>' + esc(T.practice) + '</h3>' +
        '<div class="ws-study-score" role="status" tabindex="-1"></div><div class="ws-review-actions">' +
        '<button type="button" class="btn ws-retry-wrong" hidden>' + esc(T.retryWrong) + '</button>' +
        '<button type="button" class="btn btn-outline ws-review-full" hidden>' + esc(T.back) + '</button></div>';
      page.prepend(review);
      const result = review.querySelector('.ws-study-score');
      const heading = review.querySelector('.ws-practice-title');
      const retryWrong = review.querySelector('.ws-retry-wrong');
      const back = review.querySelector('.ws-review-full');
      const button = d.createElement('button');
      button.type = 'button';
      button.className = 'btn ws-study-submit';
      button.textContent = T.submit;
      page.append(button);
      const format = new Intl.NumberFormat(vi ? 'vi' : 'en', { maximumFractionDigits: 2 });
      let practice = null;
      let fullAttempt = null;
      let wrong = [];
      let graded = false;

      function showQuestions(selected) {
        const visible = selected && new Set(selected.map((row) => row.section));
        for (const section of sections) section.hidden = Boolean(visible && !visible.has(section));
        for (const part of page.querySelectorAll('.ws-study-part')) {
          part.hidden = !part.querySelector('.ws-study-question:not([hidden])');
        }
      }

      function startAttempt(selected) {
        graded = false;
        for (const row of selected) {
          row.mark.textContent = '';
          delete row.mark.dataset.result;
          row.mark.hidden = row.answer.hidden = true;
          row.answer.open = false;
          for (const radio of row.groups.flat()) {
            radio.disabled = false;
            radio.checked = false;
          }
        }
        result.textContent = '';
        retryWrong.hidden = true;
        heading.hidden = back.hidden = !practice;
        review.hidden = !practice;
        button.hidden = false;
        button.textContent = T.submit;
        if (practice) heading.focus();
        else rows[0].groups[0][0].focus();
      }

      function showResult(attempt) {
        graded = true;
        wrong = [];
        let correct = 0;
        for (const { row, answers, status } of attempt) {
          if (status === 'correct') correct++;
          if (status === 'incorrect') wrong.push(row);
          row.mark.textContent = T[status];
          row.mark.dataset.result = status;
          row.mark.hidden = row.answer.hidden = false;
          row.answer.open = status === 'incorrect';
          row.groups.forEach((group, index) => group.forEach((radio) => {
            radio.checked = radio.value === answers[index];
            radio.disabled = true;
          }));
        }
        const unfinished = attempt.length - correct - wrong.length;
        const count = practice ? T.practiceCount(correct, wrong.length) : T.correctCount(correct, attempt.length);
        result.innerHTML = '<p class="mpb-score">' + esc(practice ? T.practiceScore : T.score) + ' <strong>' +
          format.format(10 * correct / attempt.length) + ' / 10</strong></p><p>' + esc(count) + '</p>';
        if (practice && unfinished) result.insertAdjacentHTML('beforeend', '<p>' + esc(T.unfinishedCount(unfinished)) + '</p>');
        if (practice && correct === attempt.length) {
          result.insertAdjacentHTML('beforeend', '<p><strong>' + esc(T.practiceComplete) + '</strong></p>');
        }
        heading.hidden = true;
        back.hidden = !practice;
        retryWrong.hidden = !wrong.length;
        review.hidden = false;
        button.textContent = T.retry;
        button.hidden = Boolean(practice);
        result.focus();
      }

      button.onclick = () => {
        if (graded) { startAttempt(rows); return; }
        const attempt = (practice || rows).map((row) => {
          const answers = row.groups.map((group) => group.find((radio) => radio.checked)?.value || '');
          return { row, answers, status: markQuestion(row.key, answers) };
        });
        if (!practice) fullAttempt = attempt;
        showResult(attempt);
      };
      retryWrong.onclick = () => {
        practice = wrong;
        showQuestions(practice);
        startAttempt(practice);
      };
      back.onclick = () => {
        practice = null;
        showQuestions(null);
        showResult(fullAttempt);
      };
    }

    function open(index) {
      pages.forEach((page, i) => { page.hidden = i !== index; });
      if (pages[index]) return;
      const page = d.createElement('div');
      page.lang = sheet.language;
      const parts = sheet.versions[index].parts;
      page.innerHTML = parts.map((part, i) => '<div class="ws-study-part">' + (part.title ? '<h3>' + esc(part.title) + '</h3>' : '') +
        (part.instructions ? '<p>' + esc(part.instructions) + '</p>' : '') +
        part.questions.map((item, j) => question(item, index, i, j + 1)).join('') + '</div>').join('');
      if (bankPage) page.querySelectorAll('img[src], a[href]').forEach((node) => {
        const attr = node.matches('img') ? 'src' : 'href';
        const value = node.getAttribute(attr);
        if (value && !value.startsWith('#')) node.setAttribute(attr, new URL(value, bankPage).href);
      });
      if (root.katex) page.querySelectorAll('.tex').forEach((node) => {
        try {
          root.katex.render(node.textContent, node, { displayMode: node.hasAttribute('data-d'), throwOnError: false, strict: 'ignore' });
        } catch {
          // Leave the TeX readable if a formula cannot be rendered.
        }
      });
      addGrading(page, parts.flatMap((part) => part.questions));
      panel.append(page);
      pages[index] = page;
    }

    picker.querySelector('select').onchange = (event) => open(Number(event.target.value));
    open(0);
  }

  const api = { fingerprint, questionId, makeHash, readHash, markQuestion, show };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LMWorksheetUse = api;
})(typeof window === 'undefined' ? null : window);
