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

  function show(panel, sheet, vi, bankPage) {
    const d = panel.ownerDocument, esc = root.LMT.esc;
    const T = vi ? {
      version: 'Mã đề', question: 'Câu', answer: 'Đáp số', working: 'Bài làm của em',
      check: 'Xem đáp án', T: 'Đúng', F: 'Sai', explain: 'Lời giải', source: 'Nguồn'
    } : {
      version: 'Version', question: 'Question', answer: 'Your answer', working: 'Your working',
      check: 'Show answer', T: 'True', F: 'False', explain: 'Worked solution', source: 'Source'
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
      let fields;
      if (item.kind === 'mc') {
        fields = '<div class="mpb-choices">' + item.options.map((html, i) =>
          '<label class="mpb-choice"><input type="radio" name="' + id + '"><b>' + 'ABCD'[i] +
          '.</b><span class="mpb-option">' + html + '</span></label>').join('') + '</div>';
      } else if (item.kind === 'tf') {
        fields = '<div class="mpb-choices">' + item.options.map((html, i) =>
          '<fieldset class="mpb-fields"><legend>' + 'abcd'[i] + ') ' + html + '</legend><div class="mpb-binary">' +
          ['T', 'F'].map((value) => '<label class="mpb-choice"><input type="radio" name="' + id + '-' + i + '"> ' +
            esc(T[value]) + '</label>').join('') + '</div></fieldset>').join('') + '</div>';
      } else if (item.kind === 'tl') {
        fields = '<label class="ws-f">' + esc(T.working) + '<textarea rows="3" spellcheck="false"></textarea></label>';
      } else {
        fields = '<label class="mpb-short">' + esc(T.answer) + '<input type="text" autocomplete="off" spellcheck="false"></label>';
      }
      const solution = item.solution && item.solution !== item.answer ? '<h4>' + esc(T.explain) + '</h4>' + item.solution : '';
      const source = item.source ? '<p class="tl-help">' + esc(T.source) + ' · ' + esc(item.source) + '</p>' : '';
      return '<section class="ws-study-question mpb-content" aria-labelledby="' + id + '"><p id="' + id + '"><b>' + esc(label) + '</b></p>' +
        item.body + fields + '<details class="ws-study-answer"><summary>' + esc(T.check) + '</summary><div>' +
        item.answer + solution + '</div></details>' + source + '</section>';
    }

    function open(index) {
      pages.forEach((page, i) => { page.hidden = i !== index; });
      if (pages[index]) return;
      const page = d.createElement('div');
      page.lang = sheet.language;
      page.innerHTML = sheet.versions[index].parts.map((part, i) => (part.title ? '<h3>' + esc(part.title) + '</h3>' : '') +
        (part.instructions ? '<p>' + esc(part.instructions) + '</p>' : '') +
        part.questions.map((item, j) => question(item, index, i, j + 1)).join('')).join('');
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
      panel.append(page);
      pages[index] = page;
    }

    picker.querySelector('select').onchange = (event) => open(Number(event.target.value));
    open(0);
  }

  const api = { fingerprint, questionId, makeHash, readHash, show };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LMWorksheetUse = api;
})(typeof window === 'undefined' ? null : window);
