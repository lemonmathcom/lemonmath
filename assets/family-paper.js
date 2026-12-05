/* Family worksheets use the published question bank. Rebuild only the markup
   needed for maths and lists before showing content received from another device. */
(function () {
  'use strict';
  const tags = new Set(['p', 'span', 'strong', 'b', 'i', 'em', 'br', 'sub', 'sup', 'ol', 'ul', 'li',
    'table', 'thead', 'tbody', 'tr', 'th', 'td', 'blockquote', 'div']);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  function format(html) {
    const source = document.createElement('template');
    source.innerHTML = html;
    function node(n) {
      if (n.nodeType === 3) return esc(n.textContent);
      if (n.nodeType !== 1) return '';
      const name = n.localName;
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
  window.lmFamilyPaper = { format, questions, answers, print };
})();
