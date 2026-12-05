/* Family worksheets use the published question bank. Rebuild only the markup
   needed for maths and lists before showing content received from another device. */
(function () {
  'use strict';
  const tags = new Set(['p', 'span', 'strong', 'b', 'i', 'em', 'br', 'sub', 'sup', 'ol', 'ul', 'li',
    'table', 'thead', 'tbody', 'tfoot', 'caption', 'tr', 'th', 'td', 'blockquote', 'div', 'figure', 'figcaption', 'small']);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  function format(html) {
    const source = document.createElement('template');
    source.innerHTML = html;
    function node(n) {
      if (n.nodeType === 3) return esc(n.textContent);
      if (n.nodeType !== 1) return '';
      const name = n.localName;
      if (name === 'img') {
        try {
          const url = new URL(n.getAttribute('src') || '', location.href);
          if (url.origin === location.origin && /^\/(?:assets\/|(?:vi\/)?(?:kho-de-thi|tai-lieu)\/)[a-z0-9/_.%-]+\.(?:svg|png|jpe?g|webp)$/i.test(url.pathname)) {
            return '<img src="' + esc(url.pathname) + '" alt="' + esc(n.getAttribute('alt') || '') + '" loading="lazy">';
          }
        } catch (error) { /* Omit invalid images. */ }
        return '';
      }
      if (!tags.has(name)) return '';
      if (name === 'span' && n.classList.contains('tex')) {
        try {
          if (window.katex) return window.katex.renderToString(n.textContent, {
            displayMode: n.dataset.d === '1', throwOnError: false, trust: false, maxExpand: 200, maxSize: 10
          });
        } catch (error) { /* Keep the formula readable even when it cannot be rendered. */ }
      }
      if (name === 'br') return '<br>';
      return '<' + name + '>' + Array.from(n.childNodes, node).join('') + '</' + name + '>';
    }
    return Array.from(source.content.childNodes, node).join('');
  }

  const reviewText = document.documentElement.lang === 'vi' ? {
    right: 'Đúng', partial: 'Đúng một phần', wrong: 'Sai', blank: 'Bỏ trống', mine: 'Con trả lời', key: 'Đáp án',
    explanation: 'Lời giải', missing: 'Chưa có lời giải được lưu cho câu này.', t: 'Đúng', f: 'Sai'
  } : {
    right: 'Correct', partial: 'Partly correct', wrong: 'Incorrect', blank: 'Unanswered', mine: 'Child’s answer', key: 'Answer',
    explanation: 'Solution', missing: 'No solution was saved for this question.', t: 'True', f: 'False'
  };
  const compareText = document.documentElement.lang === 'vi' ? {
    before: 'Trước khi ôn', after: 'Sau khi ôn', original: 'Câu trong bài trước',
    fixed: 'Đã sửa được', improved: 'Đã tiến bộ', unchanged: 'Điểm giữ nguyên', dropped: 'Điểm giảm', backWrong: 'Sai trở lại'
  } : {
    before: 'Before review', after: 'After review', original: 'Question in the previous submission',
    fixed: 'Corrected', improved: 'Improved', unchanged: 'Same score', dropped: 'Lower score', backWrong: 'Incorrect again'
  };
  const points = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 3 });
  const tf = (value) => value === 'T' ? reviewText.t : value === 'F' ? reviewText.f : reviewText.blank;
  const answer = (row, value) => {
    if (!value) return esc(reviewText.blank);
    const option = row.y === 'mc' && row.o?.['ABCD'.indexOf(value)];
    return option ? esc(value) + '. ' + format(option) : esc(value);
  };
  function reviewStatus(row) {
    if (!row.mine || (row.y === 'tf' && /^-+$/.test(row.mine))) return 'blank';
    if (row.pts >= row.max) return 'right';
    const hasCorrectStatement = row.y === 'tf' && [...row.k].some((key, i) => row.mine[i] === key);
    return row.pts > 0 || hasCorrectStatement ? 'partial' : 'wrong';
  }

  function review(rows, missesOnly) {
    const T = reviewText;
    return '<ol class="pa-questions pa-review-questions">' + rows.map((row, i) => {
      const status = reviewStatus(row);
      if (missesOnly && status === 'right') return '';
      const answers = row.y === 'tf' ? '<ol type="a" class="pa-review-statements">' + row.o.map((option, part) => {
        const mine = row.mine[part], key = row.k[part];
        const state = !mine || mine === '-' ? 'blank' : mine === key ? 'right' : 'wrong';
        return '<li>' + format(option) + '<p><span class="pa-state pa-review-' + state + '">' + T[state] + '</span> ' +
          T.mine + ' ' + tf(mine) + ' · ' + T.key + ' ' + tf(key) + '</p></li>';
      }).join('') + '</ol>' :
        (row.y === 'mc' ? '<ol type="A">' + row.o.map((o) => '<li>' + format(o) + '</li>').join('') + '</ol>' : '') +
        '<dl class="pa-review-answers"><div><dt>' + T.mine + '</dt><dd>' + answer(row, row.mine) + '</dd></div>' +
        '<div><dt>' + T.key + '</dt><dd>' + answer(row, row.k) + '</dd></div></dl>';
      const explanation = row.e ? format(row.e) : '';
      return '<li value="' + (i + 1) + '" class="pa-question"><div class="pa-between"><span class="pa-state pa-review-' +
        status + '">' + T[status] + '</span><strong>' + points.format(row.pts) + ' / ' + points.format(row.max) + '</strong></div>' +
        '<div>' + format(row.q) + '</div>' + answers +
        '<details><summary>' + T.explanation + '</summary>' + (explanation || '<p>' + T.missing + '</p>') + '</details></li>';
    }).join('') + '</ol>';
  }

  function comparisonStatus(before, after) {
    if (before.pts < after.max && after.pts >= after.max) return 'fixed';
    if (after.pts > before.pts) return 'improved';
    if (after.pts < before.pts) return 'dropped';
    return 'unchanged';
  }
  function comparison(rows, beforeRows, remainingOnly) {
    const T = compareText, R = reviewText;
    function cell(label, row, value) {
      const status = reviewStatus({ ...row, mine: value.mine, pts: value.pts });
      return '<div><dt>' + label + ' · ' + R[status] + '</dt><dd><strong>' + points.format(value.pts) + ' / ' +
        points.format(row.max) + '</strong>' + (row.y === 'tf' ? '' : '<div>' + answer(row, value.mine) + '</div>') + '</dd></div>';
    }
    return '<ol class="pa-questions pa-review-questions pa-comparison-questions">' + rows.map((row, i) => {
      if (remainingOnly && row.pts >= row.max) return '';
      const before = beforeRows[i], status = comparisonStatus(before, row);
      const explanation = row.e ? format(row.e) : '';
      const statements = row.y === 'tf' ? '<ol type="a" class="pa-review-statements">' + row.o.map((option, j) => {
        const a = before.mine[j], b = row.mine[j], k = row.k[j];
        const state = a !== k && b === k ? 'fixed' : a === k && b !== k ? 'dropped' : b === k ? 'right' : 'wrong';
        const change = state === 'fixed' ? T.fixed : state === 'dropped' ? T.backWrong : '';
        return '<li>' + format(option) + '<p class="pa-meta">' + T.before + ' ' + tf(a) + ' · ' + T.after + ' ' + tf(b) + ' · ' + R.key + ' ' + tf(k) +
          (change ? ' · <strong class="pa-compare-' + state + '">' + change + '</strong>' : '') + '</p></li>';
      }).join('') + '</ol>' : '<div>' + R.key + ' ' + answer(row, row.k) + '</div>';
      return '<li value="' + (i + 1) + '" class="pa-question" data-change="' + status + '"><div class="pa-between">' +
        '<span class="pa-state pa-compare-' + status + '">' + T[status] + '</span>' +
        '<small class="pa-meta">' + T.original + ' ' + before.number + (before.source_title ? ' · ' + esc(before.source_title) : '') +
        (row.lt ? ' · ' + esc(row.lt) : '') + '</small></div><div>' + format(row.q) + '</div>' +
        '<dl class="pa-review-answers">' + cell(T.before, row, before) + cell(T.after, row, row) + '</dl>' + statements +
        '<details><summary>' + R.explanation + '</summary>' + (explanation || '<p>' + R.missing + '</p>') + '</details></li>';
    }).join('') + '</ol>';
  }

  function questions(items, answers, editable) {
    const vi = document.documentElement.lang === 'vi';
    const radios = (name, choices, selected) => choices.map(([value, label]) => '<label><input type="radio" name="' +
      name + '" value="' + value + '"' + (value === selected ? ' checked' : '') + '><span>' + label + '</span></label>').join('');
    return '<ol class="pa-questions">' + items.map((item, i) => {
      const prompt = format(item.q), value = answers[i] || '';
      let controls = '';
      if (item.y === 'mc') {
        const options = item.o.map((x, k) => ['ABCD'[k], 'ABCD'[k] + '. ' + format(x)]);
        controls = editable ? radios('a' + i, options, value) : '<ol type="A">' + item.o.map((x) => '<li>' + format(x) + '</li>').join('') + '</ol>';
      } else if (item.y === 'tf') {
        controls = '<ol type="a">' + item.o.map((x, k) => '<li>' + format(x) + (editable ?
          '<div class="pa-tf" role="group" aria-label="' + (vi ? 'Ý ' : 'Statement ') + (k + 1) + '">' +
          radios('a' + i + '-' + k, [['T', vi ? 'Đúng' : 'True'], ['F', vi ? 'Sai' : 'False']], value[k]) + '</div>' : '') + '</li>').join('') + '</ol>';
      } else if (editable) {
        controls = '<label>' + (vi ? 'Trả lời' : 'Answer') + '<input name="a' + i + '" maxlength="20" autocomplete="off" value="' + esc(value) + '"></label>';
      } else {
        controls = '<p class="pa-writing-line">________________________________</p>';
      }
      return '<li class="pa-question"><div>' + prompt + '</div>' + controls + '</li>';
    }).join('') + '</ol>';
  }

  function answers(form, items) {
    const fields = new FormData(form);
    return Object.fromEntries(items.map((item, i) => [i, item.y === 'tf' ?
      [0, 1, 2, 3].map((k) => fields.get('a' + i + '-' + k) || '-').join('') : fields.get('a' + i) || '']));
  }

  function print(paper) {
    const host = document.createElement('section');
    host.id = 'pa-print';
    host.innerHTML = '<h1>' + esc(paper.title) + '</h1>' +
      (paper.summary ? '<p>' + esc(paper.summary) + '</p>' : '') +
      (paper.note ? '<p class="pa-preview-note">' + esc(paper.note) + '</p>' : '') + questions(paper.items, {}, false);
    document.body.append(host);
    window.addEventListener('afterprint', () => host.remove(), { once: true });
    window.print();
  }
  window.lmFamilyPaper = { format, questions, answers, print, review, reviewStatus, comparison, comparisonStatus };
})();
