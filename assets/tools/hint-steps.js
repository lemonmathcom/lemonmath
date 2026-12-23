/* Step-by-step hints (14/12/2026; shared file since 23/12/2026): the worked solution already in the bank, cut into steps
   (paragraphs, list items, line breaks, then sentences) and shown one at a time while practising. The hints stop before
   the first step that gives the answer away (the key letter or the correct option for multiple choice, the number for a
   short answer). A verdict on a true/false statement is taken out, so the full solution still waits for the review.
   A question may also carry hints written by hand (data/hints/, published as bank/practice/<grade>-hints.json): they come
   first, with a note on why each wrong option is wrong.
   Used by assets/tools/math-practice-bank.js and assets/insight.js. */
(function (root) {
  'use strict';
  const letters = 'ABCD';
  const MAX_HINTS = 3;
  const plain = (html) => String(html).replace(/<span class="tex"[^>]*>([\s\S]*?)<\/span>/g, ' $1 ').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  const squash = (s) => plain(s).replace(/[\s{}$\\]|\\,/g, '').replace(/,/g, '.').toLowerCase();
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Numbers in one form: no thousands spaces, a dot for the decimal mark, no degree sign, units out of \mathrm or \text.
  const numeric = (html) => plain(html).replace(/−/g, '-').replace(/\^\s*\{?\s*\\circ\s*\}?|°/g, ' ').replace(/\\[,;!]/g, '').replace(/\{,\}/g, ',')
    .replace(/\\(?:mathrm|text|rm)\s*\{([^}]*)\}/g, ' $1').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.');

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

  // a line that only names the part of the solution that follows
  const HEADING = /^(?:(?:bài|lời|cách)?\s*giải|(?:phương pháp|hướng dẫn)(?: giải)?|solution|method|working)\s*[:.]?$/iu;
  const VERDICT = /(^|[\s>(;,.])([a-d]\)\s*(?:<[^>]+>\s*)*)?(?:Đúng|Sai|True|False)(?![\p{L}\d])\s*((?:<\/[^>]+>\s*)*)(?:[:.,;–-]\s*)?(?:(?:vì|bởi vì|do|because|since)\s+)?/gu;
  const VERDICT_LEFT = /(?<!\p{L})(?:đúng|sai|true|false)(?!\p{L})(?!\s*(?:bằng|số|một|hai|ba|bốn|\d))/iu;
  // a step that names one of the options (the key or a distractor) belongs to the answer, not to a hint
  const NAMES_OPTION = /(?:câu|phương án|đáp án|chọn|lựa chọn|options?|answers?|choices?|choose)\s*\(?[A-D]\)?(?![\p{L}\d])|(?:^|[,;]\s)[A-D]\s+\p{Ll}|(?:ở|ý|khẳng định|mệnh đề|phát biểu|đẳng thức|statement|in)\s+[A-D]\s+(?:là\s+)?(?:không|sai|đúng|is|does|holds|fails)(?!\p{L})/iu;

  // "count the shapes" questions: naming the shapes to count is the answer
  const LISTS_SHAPES = /^(?:Các hình cần đếm mang chữ|Không có hình nào thuộc loại|The (?:figures|shapes)(?: that need)? to (?:be )?count|There are no (?:figures|shapes) of)/iu;

  /* The number the learner is asked for: a short answer, or an option that is a number, with or without a unit or a
     letter in front ("a = 64"). */
  function keyNumber(item) {
    const value = numeric(item.y === 'mc' ? item.o[letters.indexOf(item.k)] || '' : item.k).replace(/^\$|\$$/g, '').trim();
    const match = /^(?:[a-z]\s*=\s*)?([+-]?\d+(?:\.\d+)?)(?:\s*[^\d+\-*/^_=\\{}<>()]{0,25})$/i.exec(value);
    return match && match[1];
  }

  /* A step shows that number when it gives it as a result ("= 5", "bằng 5"), or when the number is new: it is in the
     step but not in the question. Powers and longer numbers do not count. */
  function givesNumber(item, step) {
    const key = keyNumber(item);
    if (!key) return false;
    const number = escapeRe(key) + '(?!\\.?\\d)', text = numeric(step);
    const result = new RegExp('(?:=|≈|\\\\approx|(?<!\\p{L})(?:bằng|là|được|is|equals|get|gives))\\s*' + number +
      '(?!\\s*(?:[+*/^-]|\\\\(?:cdot|times|d?frac|sqrt|pi))|[a-z](?![a-z]))', 'u');
    const token = new RegExp('(?<![\\d.^_])' + number);
    return result.test(text) || (token.test(text) && !token.test(numeric(item.q || '')));
  }

  /* A formula in one spelling, so that the same answer is recognised however the solution writes it: brackets with or
     without \left, a/b or \frac, "F_1, F_2" or "F_1 và F_2". */
  function loose(html) {
    let s = plain(html).replace(/−/g, '-').replace(/\\(?:left|right|displaystyle|limits|text|mathrm|rm)(?![a-z])|\\[,;! ]/gi, '')
      .replace(/\\[dt]frac/g, '\\frac').replace(/\\(?:overset\s*\{?\s*\\rightarrow\s*\}?|overrightarrow)/g, '\\vec').replace(/\\widehat/g, '\\hat')
      .replace(/\\sqrt\s*\[\s*\]/g, '\\sqrt').replace(/(\d)(?:,|\{,\})(?=\d)/g, '$1.');
    for (let i = 0; i < 4; i++) s = s.replace(/\\frac\s*(?:\{([^{}]*)\}|(\d))\s*(?:\{([^{}]*)\}|(\d))/g, (_, a, b, c, d) => (a || b || '') + '/' + (c || d || ''));
    return s.toLowerCase().replace(/(?<!\p{L})(?:và|hoặc|and|or)(?!\p{L})/gu, '').replace(/[\s{}$\\,]/g, '').replace(/[.;:]+$/, '');
  }

  /* The correct option is in the step, whole or as the result after its last "=" when the question has not shown that. */
  function givesFormula(item, step) {
    const option = loose(item.o[letters.indexOf(item.k)] || ''), said = loose(step);
    if (option.length >= 2 && said.includes(option)) return true;
    const result = option.split(/=|≈/).pop();
    return result !== option && result.length >= 2 && /\D/.test(result) && said.includes(result) && !loose(item.q || '').includes(result);
  }

  /* An option in words is given away by a step that uses all of its words, unless the question already does. */
  const words = (html) => new Set(plain(html).replace(/\\[a-z]+/gi, ' ').toLowerCase().match(/\p{L}{2,}/gu) || []);
  function givesWords(item, step) {
    const key = [...words(item.o[letters.indexOf(item.k)] || '')];
    if (key.length < 2) return false;
    const said = words(step), asked = words(item.q || '');
    return key.every((word) => said.has(word)) && !key.every((word) => asked.has(word));
  }

  function revealing(item, step) {
    const text = plain(step);
    if (LISTS_SHAPES.test(text) || givesNumber(item, step)) return true;
    if (item.y === 'mc') {
      if (NAMES_OPTION.test(text) || givesWords(item, step) || givesFormula(item, step)) return true;
      if (new RegExp('(?:^|[\\s(])' + item.k + '[.):]?\\s*(?:đúng|là đúng|is correct|is right)', 'u').test(text)) return true;
      const option = squash(item.o[letters.indexOf(item.k)] || '');
      return option.length >= 2 && squash(step).includes(option);
    }
    const key = String(item.k).trim().replace(/−/g, '-');
    const forms = [key, key.replace('.', ','), key.replace(',', '.'), key.replace(',', '{,}')];
    return forms.some((f) => new RegExp('(?:^|[^\\d.,])' + escapeRe(f) + '(?![\\d])').test(text.replace(/\s/g, '')));
  }

  /* note: the entry of this question in <grade>-hints.json, { h: hints, w: { A: why A is wrong, ... } } */
  const withNote = (item, note) => note ? { ...item, hints: note.h, why: note.w } : item;

  function hintSteps(item) {
    if (item?.hints?.length) return item.hints;
    if (!item || !item.e || !['mc', 'tf', 'sa'].includes(item.y)) return [];
    const steps = solutionSteps(item.e).map((step) => step.replace(/^::\w+\s+/, '')).filter((step) => !HEADING.test(plain(step)));
    let hints = [];
    if (item.y === 'tf') {
      // each statement stands on its own: a step that still says true or false is left out, the others stay
      hints = steps.map((step) => step.replace(VERDICT, '$1$2$3').trim()).filter((step) => !VERDICT_LEFT.test(plain(step)));
    } else {
      const answerAt = steps.findIndex((step) => revealing(item, step));
      hints = answerAt < 0 ? steps : steps.slice(0, answerAt);
      // The last working step before the answer usually holds the result itself: keep it for the review. When it is the
      // only step before a numeric answer, givesNumber has already checked it, so the learner still gets a first step.
      if (!(hints.length === 1 && answerAt === 1 && keyNumber(item))) hints = hints.slice(0, -1);
    }
    hints = hints.filter((h) => plain(h).replace(/^[a-d]\)\s*/, '').length >= 8);
    if (hints.length > MAX_HINTS) hints.splice(MAX_HINTS - 1, hints.length, hints.slice(MAX_HINTS - 1).join(' '));
    return hints;
  }

  const api = { hintSteps, solutionSteps, withNote };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LMHintSteps = api;
})(typeof window === 'undefined' ? globalThis : window);
