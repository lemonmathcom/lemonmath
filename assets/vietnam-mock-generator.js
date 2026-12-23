(() => {
  'use strict';

  function selectPaper(pool, previous = [], random = Math.random) {
    const old = new Set(previous);
    const available = new Map(pool.questions.map((q) => [q.ref, q]));
    const counts = new Map();
    const take = (q) => {
      available.delete(q.ref);
      counts.set(q.topic, (counts.get(q.topic) || 0) + 1);
      return q;
    };
    const deficit = (topic) => (pool.weights[topic] || 0) - (counts.get(topic) || 0);
    const ranked = (items) => items.map((q) => ({ q, order: random() })).sort((a, b) =>
      Number(old.has(a.q.ref)) - Number(old.has(b.q.ref)) ||
      deficit(b.q.topic) - deficit(a.q.topic) || a.order - b.order).map(({ q }) => q);
    const candidates = (type) => [...available.values()].filter((q) => q.spec.type === type);
    const sections = pool.sections.map(({ title, type, groups }) => ({
      title, groups: groups.map(({ shared, count, topics }) => ({ shared, count, type, topics, items: [] }))
    }));
    const work = sections.flatMap(({ groups }) => groups);
    // Reserve the most constrained slots first, so single questions cannot use up a linked group.
    const sharedGroups = work.filter((g) => g.shared).sort((a, b) => b.count - a.count);
    for (const group of sharedGroups) {
      const families = new Map();
      for (const q of ranked(candidates(group.type))) {
        if (!q.context) continue;
        if (!families.has(q.family)) families.set(q.family, []);
        families.get(q.family).push(q);
      }
      const eligible = [...families.values()].filter((q) => q.length >= group.count)
        .map((q) => q.slice(0, group.count));
      const overlap = (items) => items.filter((q) => old.has(q.ref)).length;
      eligible.sort((a, b) => overlap(a) - overlap(b) || deficit(b[0].topic) - deficit(a[0].topic));
      if (!eligible.length) throw new Error('Missing shared bank questions for ' + pool.exam);
      group.items = eligible[0].map(take);
    }
    // Cover formats with a small choice of topics before using the more flexible sections.
    const supply = Object.fromEntries([...new Set(work.map((g) => g.type))].map((type) =>
      [type, candidates(type).length - work.filter((g) => g.type === type && !g.shared).reduce((n, g) => n + g.count, 0)]));
    for (const group of work.filter((g) => !g.shared).sort((a, b) => supply[a.type] - supply[b.type])) {
      for (let i = 0; i < group.count; i++) {
        const question = ranked(candidates(group.type).filter((q) => !group.topics || group.topics.includes(q.topic)))[0];
        if (!question) throw new Error('Missing ' + group.type + ' bank questions for ' + pool.exam);
        group.items.push(take(question));
      }
    }
    return { sections, firstNumber: pool.firstNumber };
  }

  async function load(exam, mode) {
    const key = 'lm-mock-generated:' + location.pathname;
    let previous;
    let submitted = false;
    try {
      previous = JSON.parse(sessionStorage.getItem(key));
      const savedAttempt = previous && sessionStorage.getItem('lm-mock:' + location.pathname + ':' + previous.revision);
      submitted = Boolean(savedAttempt && JSON.parse(savedAttempt)?.submitted);
    } catch (_) { /* Storage is optional for the current exam. */ }
    const reuse = mode !== 'moi' && (mode !== 'mo' || !submitted) &&
      previous?.exam === exam.dataset.mockExam && previous?.draw;
    let saved = previous;
    if (!reuse) {
      const response = await fetch(exam.dataset.generatorUrl);
      if (!response.ok) throw new Error('Mock bank unavailable');
      const pool = await response.json();
      if (pool.exam !== exam.dataset.mockExam || pool.lang !== document.documentElement.lang) throw new Error('Unexpected mock bank');
      const draw = selectPaper(pool, previous?.refs);
      const refs = draw.sections.flatMap(({ groups }) => groups.flatMap(({ items }) => items.map(({ ref }) => ref)));
      saved = { exam: pool.exam, revision: crypto.randomUUID().replace(/-/g, '').slice(0, 12), refs, draw };
      try {
        sessionStorage.setItem(key, JSON.stringify(saved));
      } catch (_) { /* The current exam still works. */ }
    }
    if (mode !== '1') {
      const url = new URL(location.href);
      url.searchParams.set('tao-de', '1');
      history.replaceState(history.state, '', url);
    }
    return saved;
  }

  function render(draw, vi, parseMarkup) {
    const make = (tag, text, attrs = {}) => {
      const node = document.createElement(tag);
      if (text) node.textContent = text;
      for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
      return node;
    };
    const link = (url, text) => make('a', text, { href: url });
    const fragment = document.createDocumentFragment();
    const keyList = make('ul');
    const review = make('section', '', { 'data-mock-solutions': '', id: 'dap-an' });
    const answerKey = make('details', '', { class: 'box box-solution' });
    answerKey.append(make('summary', vi ? 'Bảng đáp án' : 'Answer key'), keyList);
    review.append(make('h2', vi ? 'Lời giải chi tiết' : 'Worked solutions'), answerKey);
    const nav = make('ul');
    const specs = [];
    let number = draw.firstNumber;
    for (const [index, { title, groups }] of draw.sections.entries()) {
      const heading = make('h2', title, { id: 'phan-' + (index + 1) });
      const menu = make('li');
      menu.append(link('#' + heading.id, title));
      nav.append(menu);
      fragment.append(heading);
      for (const { shared, items } of groups) {
        const group = make('div', '', { 'data-mock-group': '' });
        if (shared) {
          const headingText = (vi ? 'Dữ kiện dùng cho câu ' : 'Information for questions ') + number + '–' + (number + items.length - 1);
          const passage = make('aside', '', { class: 'box box-note' });
          const content = make('div', '', { class: 'box-body' });
          passage.append(make('div', headingText, { class: 'box-title' }), content);
          content.append(make('p', vi ? 'Các trường hợp dưới đây dùng cùng một dạng toán. Mỗi câu ghi rõ trường hợp cần dùng.'
            : 'The cases below use the same mathematical model. Each question identifies its case.'));
          for (const [i, item] of items.entries()) {
            content.append(make('h4', (vi ? 'Trường hợp ' : 'Case ') + 'ABC'[i]), parseMarkup(item.context));
          }
          group.append(passage);
        }
        for (const [i, item] of items.entries()) {
          const no = number++;
          const label = (vi ? 'Câu ' : 'Question ') + no;
          const card = make('section', '', { class: 'box box-exercise', id: 'cau-' + no });
          const head = make('h3', '', { class: 'box-title' });
          head.append(make('span', label, { class: 'box-kind' }));
          const body = make('div', '', { class: 'box-body' });
          if (shared) body.append(make('p', (vi ? 'Dùng dữ kiện trường hợp ' : 'Use the information from case ') + 'ABC'[i] + '.'));
          else body.append(parseMarkup(item.context));
          const fields = parseMarkup(item.fields);
          for (const field of fields.querySelectorAll('[name]')) field.name = field.name.replace(/^q0\b/, 'q' + no);
          body.append(parseMarkup(item.prompt), fields, make('p', '', { 'data-mock-feedback': '', hidden: '' }));
          card.append(head, body);
          group.append(card);
          specs.push({ ...item.spec, no, topic: item.topic });
          const detail = make('details', '', { class: 'box box-solution', id: 'loi-giai-' + no });
          const solution = make('div', '', { class: 'box-body' });
          const links = make('p');
          links.append(link('#' + card.id, label), ' · ', link(item.url, vi ? 'Xem câu trong ngân hàng' : 'View in question bank'));
          solution.append(parseMarkup(item.solution), links);
          detail.append(make('summary', label), solution);
          review.append(detail);
          const entry = make('li');
          entry.append(link('#' + detail.id, label), ' · ', item.spec.type === 'tl' ? (vi ? 'Tự luận' : 'Written response') : item.answerHtml ? parseMarkup(item.answerHtml) : item.answer);
          keyList.append(entry);
        }
        fragment.append(group);
      }
    }
    if (draw.sections.length > 1) fragment.prepend(nav);
    return { questions: fragment, review, specs };
  }

  const api = { selectPaper, load, render };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else window.lmMockGenerator = api;
})();
