'use strict';

(() => {
  const root = document.querySelector('[data-question-bank]');
  if (!root) return;
  const T = JSON.parse(root.dataset.text);
  const lang = document.documentElement.lang === 'vi' ? 'vi' : 'en';
  const parts = window.lmDocumentParts;
  const form = root.querySelector('.qb-filters');
  const grade = form.elements.lop;
  const book = form.elements.sach;
  const recent = form.elements.moi;
  let latestKeys = new Set();
  const acceptsSource = q => (!recent?.checked || latestKeys.has(questionKey(q))) &&
    (!book?.value || (book.value === 'all' ? !!q.book : q.book === book.value));
  function syncBooks() {
    if (!book) return;
    for (const option of book.options) {
      option.hidden = !!(grade.value && option.dataset.grade && grade.value !== option.dataset.grade);
      if (option.hidden && option.selected) book.value = '';
    }
  }
  const clear = root.querySelector('[data-qb-clear]');
  const status = root.querySelector('[data-qb-status]');
  const results = root.querySelector('#qb-results');
  const more = root.querySelector('[data-qb-more]');
  const retry = root.querySelector('[data-qb-retry]');
  const printButton = root.querySelector('[data-qb-print]');
  const printHint = root.querySelector('[data-qb-print-limit]');
  const pickedCount = root.querySelector('[data-qb-picked-count]');
  const galleryButton = root.querySelector('[data-qb-pick-gallery]');
  const reviewPicked = root.querySelector('[data-qb-review-picked]');
  const clearPicked = root.querySelector('[data-qb-clear-picked]');
  const orderStatus = root.querySelector('[data-qb-order-status]');
  const dragHint = window.PointerEvent && root.querySelector('[data-qb-drag-hint]');
  const toolbar = root.querySelector('.qb-toolbar');
  const tray = root.querySelector('[data-qb-selection-tray]');
  const trayList = tray?.querySelector('[data-qb-tray-list]');
  const trayCount = tray?.querySelector('[data-qb-tray-count]');
  const quickDialog = root.querySelector('.qb-quick-dialog');
  const quickTitle = quickDialog?.querySelector('#qb-quick-title');
  const quickBody = quickDialog?.querySelector('[data-qb-quick-body]');
  const suggestButton = root.querySelector('[data-qb-suggest]');
  const suggestDialog = root.querySelector('.qb-suggest-dialog');
  const suggestForm = suggestDialog?.querySelector('form');
  const suggestGrade = suggestForm?.elements.namedItem('grade');
  const suggestOptions = suggestForm?.querySelectorAll('[name="preset"]') || [];
  const suggestApply = suggestForm?.querySelector('[data-qb-suggest-apply]');
  const suggestMode = suggestForm?.elements.namedItem('suggestMode');
  const suggestPresets = suggestForm?.querySelector('[data-qb-suggest-presets]');
  const suggestCustom = suggestForm?.querySelector('[data-qb-suggest-custom]');
  const suggestTotal = suggestCustom?.querySelector('[name="questionCount"]');
  const typeQuotas = [...(suggestCustom?.querySelectorAll('[data-qb-quota-type]') || [])];
  const levelQuotas = [...(suggestCustom?.querySelectorAll('[data-qb-quota-level]') || [])];
  const suggestFeedback = suggestForm?.querySelector('[data-qb-suggest-feedback]');
  const suggestTemplate = suggestForm?.querySelector('[data-qb-suggest-template]');
  const templateSaveDetails = suggestCustom?.querySelector('[data-qb-suggest-template-save]');
  const templateForm = suggestDialog?.querySelector('#qb-suggest-template-form');
  const templateName = templateForm?.elements.namedItem('templateName');
  const templateFeedback = suggestForm?.querySelector('[data-qb-suggest-template-feedback]');
  const importTemplateButton = suggestForm?.querySelector('[data-qb-suggest-import-template]');
  const exportTemplateButton = suggestForm?.querySelector('[data-qb-suggest-export-template]');
  const shareTemplateButton = suggestForm?.querySelector('[data-qb-share-template]');
  const templateLinkField = suggestForm?.querySelector('[data-qb-template-link]');
  const templateLinkUrl = suggestForm?.querySelector('[data-qb-template-link-url]');
  const sharedTemplate = suggestForm?.querySelector('[data-qb-shared-template]');
  const sharedTemplateName = suggestForm?.querySelector('[data-qb-shared-template-name]');
  const templateFile = suggestForm?.querySelector('[data-qb-suggest-template-file]');
  const templateConflict = suggestForm?.querySelector('[data-qb-suggest-template-conflict]');
  const printDialog = root.querySelector('.qb-print-dialog');
  const printForm = printDialog?.querySelector('form');
  const printFields = printForm?.elements;
  const previewSubmit = printForm?.querySelector('button[type="submit"]');
  const preview = printDialog?.querySelector('[data-qb-preview]');
  const previewContent = preview?.querySelector('[data-qb-preview-sheet]');
  const previewScroll = preview?.querySelector('[data-qb-preview-scroll]') || previewContent;
  const previewEditor = preview?.querySelector('[data-qb-preview-editor]');
  const previewFields = previewEditor?.querySelectorAll('[data-qb-preview-field]') || [];
  const previewOrder = previewEditor?.querySelector('[data-qb-preview-order]');
  const previewOrderStatus = previewEditor?.querySelector('[data-qb-preview-order-status]');
  const previewPrintButton = preview?.querySelector('[data-qb-preview-print]');
  const wordButton = preview?.querySelector('[data-qb-export-word]');
  const previewVariants = preview?.querySelector('[data-qb-preview-variants]');
  const previewVariantButtons = previewVariants?.querySelectorAll('[data-qb-preview-variant]') || [];
  const previewVariantStatus = preview?.querySelector('[data-qb-preview-variant-status]');
  const pdfExportButtons = preview?.querySelectorAll('[data-qb-export-pdf], [data-qb-export-pdf-pair]') || [];
  const studentView = root.querySelector('[data-qb-student-solutions]');
  const bankView = root.querySelector('[data-qb-bank-view]');
  const studentInfo = studentView?.querySelector('[data-qb-student-info]');
  const studentStatus = studentView?.querySelector('[data-qb-student-status]');
  const studentRetry = studentView?.querySelector('[data-qb-student-retry]');
  const studentAnswers = studentView?.querySelector('[data-qb-student-answers]');
  const studentPrintHint = printForm?.querySelector('#qb-student-print-hint');
  const draftsDialog = root.querySelector('.qb-drafts-dialog');
  const draftList = draftsDialog?.querySelector('[data-qb-draft-list]');
  const importDraftButton = draftsDialog?.querySelector('[data-qb-import-draft]');
  const draftFile = draftsDialog?.querySelector('[data-qb-draft-file]');
  const shareField = draftsDialog?.querySelector('[data-qb-draft-share]');
  const shareUrl = shareField?.querySelector('[data-qb-draft-share-url]');
  const sharedDraftStatus = root.querySelector('[data-qb-shared-draft-status]');
  const saveDraftButtons = printDialog?.querySelectorAll('[data-qb-save-draft]') || [];
  const printLimit = Number(root.dataset.printLimit);
  const pageSize = 20;
  const draftPrefix = 'lm-qb-draft-v1:';
  const templatePrefix = 'lm-qb-suggestion-template-v1:';
  const draftFormat = 'worksheet-draft';
  const knownDraftFormat = (format) => format === draftFormat || format === 'lemonmath-worksheet-draft';
  const draftVersion = 1;
  const maxDraftFileBytes = 256 * 1024;
  const templateFormat = 'lemonmath-worksheet-template';
  const templateVersion = 1;
  const maxTemplateFileBytes = 16 * 1024;
  const templateHash = '#mau-phieu=';
  const filterKey = 'lm-qb-filters-v1';
  const shareHash = '#phieu-nhap=';
  const studentHash = '#dap-an-phieu=';
  const compressedShare = 'z1.';
  const qrMediumCapacity = 2331;
  const qrLowCapacity = 2953;
  const qrScale = 8;
  const sheetFields = ['title', 'time', 'purpose'];
  let worksheetCode;
  const picked = new Set();
  const trayRows = new Map();
  let reviewing = false, selecting = false;
  let bank, matching, shown, configured, drag, activeDraft, pendingQr;
  let previewedWorksheet, pendingPdf, suggestionPools;
  let customPool, customPlan;
  let pendingTemplateFile, pendingTemplateReplacement;

  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function multiFilter(name, caption) {
    const select = form.elements.namedItem(name);
    const label = select.closest('label');
    const id = 'qb-filter-' + name;
    const field = document.createElement('div');
    field.className = label.className;
    field.classList.add('qb-multi-filter');
    field.dataset.qbFilter = name;
    field.innerHTML = `<span class="qb-filter-label" id="${id}">${esc(caption)}</span>
      <details class="qb-filter-menu">
        <summary aria-labelledby="${id} ${id}-selection"><span id="${id}-selection">${esc(T.all)}</span></summary>
        <div class="qb-filter-popup">
          <button type="button" data-qb-clear-choices disabled>${esc(T.clearChoices || T.clear)}</button>
          <div class="qb-filter-options" role="group" aria-labelledby="${id}"></div>
        </div>
      </details>`;
    const filter = {
      name,
      menu: field.querySelector('details'),
      summary: field.querySelector('summary span'),
      options: field.querySelector('.qb-filter-options'),
      clear: field.querySelector('[data-qb-clear-choices]')
    };
    setChoices(filter, [...select.options].filter(({ value }) => value).map(({ value, text }) => [value, text]));
    label.replaceWith(field);
    filter.clear.addEventListener('click', () => {
      selectChoices(filter, []);
      updateFilters();
      filter.menu.querySelector('summary').focus();
    });
    return filter;
  }

  const lesson = multiFilter('bai', T.lesson);
  const type = multiFilter('dang', T.type);
  const level = multiFilter('muc', T.level);
  const multiFilters = [lesson, type, level];

  function setChoices(filter, items) {
    filter.options.innerHTML = items.map(([value, label]) => `<label><input type="checkbox" name="${filter.name}"
      value="${esc(value)}" aria-controls="qb-results"><span>${esc(label)}</span></label>`).join('');
  }

  function selectChoices(filter, values) {
    const selected = new Set(values);
    for (const input of filter.options.querySelectorAll('input')) input.checked = selected.has(input.value);
  }

  const chosen = (filter) => [...filter.options.querySelectorAll('input:checked')];
  const filterValues = (filter) => chosen(filter).map(({ value }) => value);

  function summarize(filter) {
    const options = chosen(filter);
    const count = options.length;
    const labels = options.map((input) => input.nextElementSibling.textContent);
    filter.summary.textContent = count === 0 ? T.all : count === 1 ? labels[0] :
      (T.selected || '{count}').replace('{count}', count);
    filter.summary.title = labels.join(', ');
    filter.clear.disabled = count === 0;
  }

  function drawMath(scope) {
    if (!window.katex) return;
    for (const tex of scope.querySelectorAll('.tex')) {
      if (tex.closest('details:not([open])')) continue;
      window.katex.render(tex.textContent, tex, { displayMode: tex.hasAttribute('data-d'), throwOnError: false, strict: 'ignore', trust: false });
      tex.classList.remove('tex');
    }
  }

  function choices({ type, options }) {
    if (!options.length) return '';
    const choiceLabels = type === 'tf' ? ['a)', 'b)', 'c)', 'd)'] : ['A.', 'B.', 'C.', 'D.'];
    const optionList = options.map((option, i) => `<li><b>${choiceLabels[i]}</b><div>${option}</div></li>`).join('');
    return `<ul class="qb-options">${optionList}</ul>`;
  }

  function answerMarkup({ answers, answerHtml }) {
    return answerHtml || (answers.length > 1
      ? `<ul lang="${lang}">${answers.map((value) => `<li>${esc(value)}</li>`).join('')}</ul>`
      : `<p lang="${lang}">${esc(answers[0])}</p>`);
  }

  const sourceUrl = ({ code, anchor, sourceHref }) => sourceHref || `/d/${code}#${anchor}`;

  function questionPromptFragment(question) {
    const template = document.createElement('template');
    template.innerHTML = question.prompt;
    return template.content;
  }

  function questionPreviewText(question) {
    const text = questionPromptFragment(question).textContent.replace(/\s+/g, ' ').trim();
    return text.length > 180 ? text.slice(0, 177).trimEnd() + '…' : text || question.title;
  }

  function promptMarkup(question) {
    return `<div class="qb-prompt prose" lang="${lang}">${question.prompt}${choices(question)}</div>`;
  }

  function solutionMarkup(question) {
    return `<details class="qb-solution"><summary>${esc(T.reveal)}</summary>
      <div class="qb-worked prose"><h3>${esc(T.answer)}</h3>
        <div lang="${lang}">${answerMarkup(question)}</div>
        <h3>${esc(T.solution)}</h3><div lang="${lang}">${question.explanation}</div></div>
    </details>`;
  }

  function card(question, tags) {
    const { code, grade, type, title, anchor, sourceHref, sourceKind, originalSource } = question;
    const headingId = `${code}-${anchor}`;
    const classification = tags.map(({ marker, lesson, skill, levels }) => {
      const item = bank.lessons[lesson];
      const labels = [...new Set(levels)].map((key) => {
        const abbreviation = T.levelAbbreviations?.[key] ?? key;
        return `<abbr title="${esc(T.levels[key])}">${esc(abbreviation)}</abbr>`;
      }).join(' ');
      return `<li><a href="${esc(item.links[lang])}">${esc(item.title[lang])}</a> ${labels}
        <span lang="${lang}">${esc(marker)} · ${esc(skill)}</span></li>`;
    }).join('');
    // 'outline': a school outline whose original file is not online; its link opens the lesson
    const sourceLabel = lang === 'en' && sourceHref?.startsWith('/vi/tai-lieu/') ? 'Original document (Vietnamese)' : sourceKind === 'book' ? (lang === 'en' ? 'View this volume' : 'Xem cùng tập') : (sourceKind === 'lesson' || sourceKind === 'generated' || sourceKind === 'outline') && T.sourceLesson
      ? T.sourceLesson
      : sourceKind === 'worksheet' && T.sourceWorksheet
        ? T.sourceWorksheet
        : (sourceHref && T.sourceDocument) || T.source;
    const origin = esc(originalSource || bank.papers[code]);
    const inGallery = selecting && !reviewing;
    const compact = inGallery || (reviewing && Boolean(dragHint));
    const article = document.createElement('article');
    article.className = 'card qb-card';
    if (compact) article.classList.add('qb-card-compact');
    article.setAttribute('aria-labelledby', headingId);
    article.dataset.question = headingId;
    if (reviewing) article.dataset.qbOrderItem = '';
    const pick = pickedCount ? `<label class="qb-pick">
      <input type="checkbox" data-qb-pick aria-label="${esc(T.print.pick + ' · ' + title)}">
      <span class="qb-pick-caption">${esc(T.print.pick)}</span>
      ${inGallery ? '<span class="qb-pick-mark" aria-hidden="true"></span>' : ''}
    </label>` : '';
    const order = orderStatus && reviewing ? `<div class="qb-order">
      <span data-qb-position></span>
      ${compact ? '<span class="qb-drag-handle" data-qb-drag aria-hidden="true"></span>' : ''}
      <button class="btn btn-ghost" type="button" data-qb-move="-1">↑</button>
      <button class="btn btn-ghost" type="button" data-qb-move="1">↓</button>
    </div>` : '';
    const heading = `<h2 id="${headingId}" lang="${lang}" data-qb-order-title>${esc(title)}</h2>`;
    const contents = `${promptMarkup(question)}
      <ul class="qb-tags" aria-label="${esc(T.lesson)}">${classification}</ul>
      ${solutionMarkup(question)}
      <p class="qb-source"><a href="${esc(sourceUrl(question))}">${esc(sourceLabel)}</a><span lang="${lang}">${origin}</span></p>`;
    article.innerHTML = `<div class="qb-card-head">
      <div class="qb-meta"><span>${esc(T.grade)} ${grade}</span><span>${esc(T.types[type])}</span></div>
      <div class="qb-card-actions">${order}${pick}</div>
      </div>${compact ? `<details class="qb-review-details">
        <summary>${heading}<span class="qb-review-source" lang="${lang}">${origin}</span></summary>
        <div class="qb-review-content">${contents}</div>
      </details>` : heading + contents}
      ${inGallery ? `<div class="qb-card-snippet" lang="${lang}">${questionPromptFragment(question).firstElementChild?.outerHTML ||
        esc(questionPreviewText(question))}</div>` : ''}`;
    if (pickedCount) {
      const input = article.querySelector('[data-qb-pick]');
      input.checked = picked.has(question);
      if (inGallery) {
        article.addEventListener('click', (event) => {
          if (event.target.closest('a, button, input, label, summary, details[open]') ||
              document.getSelection()?.toString()) return;
          input.click();
        });
      }
      input.addEventListener('change', () => changePicked(question, input.checked, article));
    }
    for (const button of article.querySelectorAll('[data-qb-move]')) {
      button.addEventListener('click', () => moveWithButton(results, article, button, moveQuestion));
    }
    return article;
  }

  function changePicked(question, checked, origin) {
    cancelDrag();
    const added = checked && !picked.has(question) && picked.size < printLimit;
    if (added) picked.add(question);
    if (!checked) picked.delete(question);
    configured = null;
    if (!picked.size) activeDraft = null;
    if (reviewing && !checked) {
      if (!picked.size) {
        reviewing = false;
        renderResults();
        if (origin) focusResults();
        return;
      }
      const headingId = `${question.code}-${question.anchor}`;
      const article = origin || [...results.children].find((card) => card.dataset.question === headingId);
      const adjacent = article?.nextElementSibling || article?.previousElementSibling;
      article?.remove();
      if (origin) adjacent?.querySelector('[data-qb-pick]').focus();
    }
    updateWorksheetControls();
    if (added && tray && !tray.hidden) trayList.scrollLeft = trayList.scrollWidth;
  }

  function openQuickQuestion(question, label) {
    cancelDrag();
    quickTitle.textContent = label;
    quickBody.innerHTML = `<p class="qb-quick-source" lang="${lang}">${esc(question.title)} · ${esc(question.originalSource || bank.papers[question.code])}</p>
      ${promptMarkup(question)}${solutionMarkup(question)}`;
    quickDialog.showModal();
    quickDialog.scrollTop = 0;
    drawMath(quickBody);
  }

  function makeTrayRow(question) {
    const row = document.createElement('li');
    row.className = 'qb-tray-item';
    row.dataset.qbOrderItem = '';
    row.dataset.qbQuestion = questionKey(question);
    const paragraph = questionPromptFragment(question).querySelector('p');
    const snippet = paragraph?.textContent.trim()
      ? [...paragraph.childNodes].slice(0, 12).map((node) => node.nodeType === 1 && node.matches('.tex')
        ? `<span class="tex">${esc(node.textContent)}</span>`
        : esc(node.textContent.slice(0, 180))).join('')
      : esc(questionPreviewText(question));
    row.innerHTML = `<button class="qb-tray-preview" type="button" data-qb-tray-preview aria-haspopup="dialog">
        <span class="sr" data-qb-tray-label></span>
        <span class="qb-tray-number" data-qb-position aria-hidden="true"></span>
      <span class="qb-tray-look" aria-hidden="true">${esc(T.print.quick)}</span>
        <span class="qb-tray-snippet" lang="${lang}">${snippet}</span>
      </button>
      <span data-qb-order-title hidden>${esc(question.title)}</span>
      <div class="qb-tray-actions">
        ${dragHint ? '<span class="qb-drag-handle" data-qb-drag aria-hidden="true"></span>' : ''}
        <button type="button" data-qb-move="-1">←</button>
        <button type="button" data-qb-move="1">→</button>
        <button type="button" data-qb-tray-remove>×</button>
      </div>`;
    const quick = row.querySelector('[data-qb-tray-preview]');
    quick.addEventListener('click', () => openQuickQuestion(question, quick.title));
    row.querySelector('[data-qb-tray-remove]').addEventListener('click', () => {
      const adjacent = row.nextElementSibling || row.previousElementSibling;
      changePicked(question, false);
      if (adjacent) adjacent.querySelector('[data-qb-tray-remove]').focus();
      else focusResults();
    });
    for (const button of row.querySelectorAll('[data-qb-move]')) {
      button.addEventListener('click', () => moveWithButton(trayList, row, button, moveTrayQuestion));
    }
    drawMath(row);
    return row;
  }

  function updateTray() {
    if (!tray) return;
    tray.hidden = !selecting || !picked.size;
    if (tray.hidden) {
      trayRows.clear();
      trayList.replaceChildren();
      return;
    }
    for (const [question, row] of trayRows) {
      if (picked.has(question)) continue;
      row.remove();
      trayRows.delete(question);
    }
    trayCount.textContent = `${picked.size}/${printLimit}`;
    let next = trayList.firstElementChild;
    let number = 1;
    for (const question of picked) {
      let row = trayRows.get(question);
      if (!row) {
        row = makeTrayRow(question);
        trayRows.set(question, row);
      }
      if (row !== next) trayList.insertBefore(row, next);
      next = row.nextElementSibling;
      const quick = row.querySelector('[data-qb-tray-preview]');
      quick.title = T.print.quickQuestion.replace('{number}', number);
      row.querySelector('[data-qb-tray-label]').textContent = quick.title + '. ';
      const remove = row.querySelector('[data-qb-tray-remove]');
      remove.title = T.print.removeQuestion.replace('{number}', number);
      remove.setAttribute('aria-label', remove.title);
      number += 1;
    }
    updateOrderControls(trayList);
  }

  function updateOrderControls(list) {
    const cards = [...list.children];
    const horizontal = list === trayList;
    const { moveLeft, moveRight, moveUp, moveDown } = T.print;
    let number = 0;
    cards.forEach((article, index) => {
      const section = article.dataset.part;
      number = cards[index - 1]?.dataset.part === section ? number + 1 : 1;
      const position = horizontal ? number : T.print.position.replace('{number}', number);
      article.querySelector('[data-qb-position]').textContent = section ? `${parts.part(lang, section, 1).number} · ${position}` : position;
      const [up, down] = article.querySelectorAll('[data-qb-move]');
      up.disabled = index === 0 || Boolean(section && cards[index - 1].dataset.part !== section);
      down.disabled = index === cards.length - 1 || Boolean(section && cards[index + 1].dataset.part !== section);
      for (const [button, label] of [[up, horizontal ? moveLeft : moveUp], [down, horizontal ? moveRight : moveDown]]) {
        button.title = label.replace('{number}', number);
        button.setAttribute('aria-label', button.title);
      }
      const handle = article.querySelector('[data-qb-drag]');
      if (handle) {
        handle.hidden = up.disabled && down.disabled;
        handle.title = T.print.drag.replace('{number}', number);
      }
    });
  }

  function setPicked(questions) {
    picked.clear();
    for (const question of questions) picked.add(question);
  }

  function syncPickedOrder(questions) {
    setPicked(questions);
    if (reviewing) {
      const cards = new Map([...results.children].map((card) => [card.dataset.question, card]));
      let next = results.firstElementChild;
      for (const { code, anchor } of questions) {
        const card = cards.get(`${code}-${anchor}`);
        if (!card) continue;
        if (card !== next) results.insertBefore(card, next);
        next = card.nextElementSibling;
      }
    }
    updateWorksheetControls();
  }

  function moveOrderedQuestion(list, article, to, questions, apply, notice) {
    const cards = [...list.children];
    const from = cards.indexOf(article);
    if (from < 0 || to < 0 || to >= questions.length || to === from || cards[to]?.dataset.part !== article.dataset.part) return false;
    const ordered = [...questions];
    const [question] = ordered.splice(from, 1);
    ordered.splice(to, 0, question);
    list.insertBefore(article, cards[to + (to > from ? 1 : 0)] || null);
    apply(ordered);
    updateOrderControls(list);
    const section = article.dataset.part;
    const withinPart = section ? ordered.filter((item) => item.type === question.type) : ordered;
    notice.textContent = T.print.moved.replace('{number}', withinPart.indexOf(question) + 1).replace('{count}', withinPart.length);
    return true;
  }

  function moveQuestion(article, to) {
    return reviewing && moveOrderedQuestion(results, article, to, [...picked], syncPickedOrder, orderStatus);
  }

  function moveTrayQuestion(row, to) {
    return moveOrderedQuestion(trayList, row, to, [...picked], syncPickedOrder, orderStatus);
  }

  function moveWithButton(list, article, button, move) {
    cancelDrag();
    const to = [...list.children].indexOf(article) + Number(button.dataset.qbMove);
    if (move(article, to)) {
      const focus = article.querySelector(`[data-qb-move="${button.dataset.qbMove}"]:enabled`) ||
        article.querySelector('[data-qb-move]:enabled');
      focus.focus();
    }
  }

  function startDrag(event, list, move, scrollElement, horizontal) {
    const handle = event.target.closest('[data-qb-drag]');
    const article = handle?.closest('[data-qb-order-item]');
    if (article?.parentElement !== list || drag || !event.isPrimary || event.button !== 0 || list.children.length < 2) return;
    const targets = [...list.children].filter((card) => card !== article);
    drag = { list, move, scrollElement, horizontal, handle, article, targets, pointerId: event.pointerId,
      startX: event.clientX, startY: event.clientY };
    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  function moveDrag(event) {
    if (event.pointerId !== drag?.pointerId) return;
    drag.x = event.clientX;
    drag.y = event.clientY;
    if (drag.label || Math.hypot(drag.x - drag.startX, drag.y - drag.startY) < 6) return;
    drag.label = document.createElement('div');
    drag.label.className = 'qb-drag-label';
    drag.label.textContent = drag.article.querySelector('[data-qb-order-title]').textContent;
    drag.label.setAttribute('aria-hidden', 'true');
    (drag.scrollElement && !drag.horizontal ? printDialog : document.body).append(drag.label);
    drag.article.classList.add('qb-dragging');
    drag.list.classList.add('qb-dragging-list');
    paintDrag();
  }

  function dropPosition(x, y) {
    const index = drag.targets.findIndex((card) => {
      const bounds = card.getBoundingClientRect();
      return drag.horizontal ? x < bounds.left + bounds.width / 2 : y < bounds.top + bounds.height / 2;
    });
    return index < 0 ? drag.targets.length : index;
  }

  function dragEdgeSpeed(position, start, end) {
    const edge = Math.max(1, Math.min(72, (end - start) / 3));
    return position < start + edge ? Math.max(-1, (position - start - edge) / edge) :
      Math.min(1, Math.max(0, (position - end + edge) / edge));
  }

  function scrollDrag(bounds, height) {
    const { list, scrollElement, horizontal, x, y } = drag;
    if (horizontal) {
      const speed = dragEdgeSpeed(x, bounds.left, bounds.right);
      if (speed && y >= bounds.top && y <= bounds.bottom) list.scrollBy({ left: speed * 28, behavior: 'instant' });
      return;
    }
    const clip = scrollElement && previewScroll.getBoundingClientRect();
    const top = clip ? Math.max(bounds.top, clip.top, 0) :
      Math.max(0, Math.min(height / 2, toolbar.getBoundingClientRect().bottom));
    const bottom = clip ? Math.min(bounds.bottom, clip.bottom, height) : height;
    const scroll = dragEdgeSpeed(y, top, bottom);
    if (scroll) {
      const remaining = scrollElement ?
        (scroll < 0 ? scrollElement.scrollTop : scrollElement.scrollHeight - scrollElement.clientHeight - scrollElement.scrollTop) :
        (scroll < 0 ? top - bounds.top : bounds.bottom - height);
      const step = Math.abs(scroll) * 42;
      if (remaining > 0) {
        (scrollElement || window).scrollBy({ top: Math.sign(scroll) * Math.min(remaining, step), behavior: 'instant' });
      } else if (clip) {
        const hidden = scroll < 0 ? clip.top - bounds.top : bounds.bottom - clip.bottom;
        if (hidden > 0) previewScroll.scrollBy({ top: Math.sign(scroll) * Math.min(hidden, step), behavior: 'instant' });
      }
    }
  }

  function paintDrag() {
    const height = document.documentElement.clientHeight;
    scrollDrag(drag.list.getBoundingClientRect(), height);
    const to = dropPosition(drag.x, drag.y);
    if (to !== drag.to) {
      drag.marker?.classList.remove('qb-drop-before', 'qb-drop-after');
      const before = drag.targets[to];
      drag.marker = before || drag.targets.at(-1);
      drag.marker.classList.add(before ? 'qb-drop-before' : 'qb-drop-after');
      drag.to = to;
    }
    const width = document.documentElement.clientWidth;
    const left = Math.max(8, Math.min(drag.x + 12, width - drag.label.offsetWidth - 8));
    const labelTop = Math.max(4, Math.min(drag.y + 12, height - drag.label.offsetHeight - 8));
    drag.label.style.transform = `translate(${left}px, ${labelTop}px)`;
    drag.frame = requestAnimationFrame(paintDrag);
  }

  function dropDrag(event) {
    if (event.pointerId !== drag?.pointerId) return;
    const { article, label, list, move, horizontal } = drag;
    const { left, right, top, bottom } = list.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    const within = horizontal ? y >= top && y <= bottom : x >= left && x <= right;
    const to = label && within ? dropPosition(x, y) : -1;
    cancelDrag();
    if (to >= 0) move(article, to);
  }

  function cancelDrag() {
    if (!drag) return;
    const { frame, marker, label, list, article, handle, pointerId } = drag;
    drag = null;
    cancelAnimationFrame(frame);
    marker?.classList.remove('qb-drop-before', 'qb-drop-after');
    label?.remove();
    article.classList.remove('qb-dragging');
    list.classList.remove('qb-dragging-list');
    if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId);
  }

  const canPrint = (count) => count > 0 && count <= printLimit;
  const countLabel = (count) => T.count.replace('{count}', Number(count).toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-GB'));   // 51.284 câu, not 51284 (17/12/2026)

  function sheetQuestions() {
    if (!canPrint(picked.size || matching.length)) return [];
    return picked.size ? [...picked] : matching.map(({ question }) => question);
  }

  const questionKey = ({ code, anchor }) => `${code}#${anchor}`;
  const newDraftId = () => window.crypto?.randomUUID?.() ||
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

  function validDraft(draft) {
    return draft && Array.isArray(draft.questions) && canPrint(draft.questions.length) &&
      draft.questions.every((key) => typeof key === 'string') &&
      new Set(draft.questions).size === draft.questions.length &&
      sheetFields.every((name) => typeof draft[name] === 'string') &&
      typeof draft.solutions === 'boolean';
  }

  function draftContent(draft) {
    const info = Object.fromEntries(sheetFields.map((name) => [name, draft[name]]));
    return { ...info, questions: draft.questions, solutions: draft.solutions,
      ...(parts.validCode(draft.worksheetCode) && { worksheetCode: draft.worksheetCode }),
      ...(draft.numberByPart === true && { numberByPart: true }) };
  }

  const draftPayload = (draft) => ({ format: draftFormat, version: draftVersion, draft: draftContent(draft) });

  function writeDraft(draft, id) {
    const revision = newDraftId();
    const key = id || revision;
    localStorage.setItem(draftPrefix + key, JSON.stringify({
      ...draftContent(draft), revision, updated: Date.now()
    }));
    return { id: key, revision };
  }

  function readDraft(id) {
    const saved = localStorage.getItem(draftPrefix + id);
    try {
      const draft = JSON.parse(saved);
      if (validDraft(draft) && typeof draft.revision === 'string' &&
          Number.isFinite(draft.updated) && Number.isFinite(new Date(draft.updated).getTime())) return draft;
    } catch {
      // A malformed record can be left in storage without preventing other drafts from opening.
    }
    return null;
  }

  function setFeedback(message, text) {
    if (message) {
      message.textContent = text;
      message.hidden = !text;
    }
  }

  function draftFeedback(panel, text) {
    setFeedback(panel?.querySelector('[data-qb-draft-feedback]'), text);
  }

  function updateDraftActions() {
    for (const button of saveDraftButtons) {
      if (button.dataset.qbSaveDraft === 'copy') button.hidden = !activeDraft?.id;
      else button.textContent = activeDraft?.id ? T.draft.update : T.draft.save;
    }
  }

  function fillWorksheet(info) {
    for (const name of sheetFields) printFields.namedItem(name).value = info[name];
    worksheetCode = parts.validCode(info.worksheetCode) ? info.worksheetCode : parts.randomCode();
    printFields.solutions.checked = Boolean(info.solutions);
    if (printFields.shareQr) printFields.shareQr.checked = false;
    if (printFields.studentQr) {
      printFields.studentQr.checked = false;
      updateStudentPrintOptions();
    }
  }

  function updateStudentPrintOptions() {
    const enabled = printFields.studentQr.checked;
    for (const field of [printFields.solutions, printFields.shareQr]) {
      field.disabled = enabled;
      if (enabled) field.checked = false;
    }
    studentPrintHint.hidden = !enabled;
  }

  function saveDraft(event) {
    const questions = sheetQuestions();
    if (!questions.length) return;
    const button = event.currentTarget;
    const panel = button.closest('form, [data-qb-preview]');
    const updating = Boolean(activeDraft?.id && button.dataset.qbSaveDraft !== 'copy');
    const id = updating ? activeDraft.id : undefined;
    const info = Object.fromEntries(sheetFields.map((name) => [name, printFields.namedItem(name).value]));
    const keys = questions.map(questionKey);
    if (new Set(keys).size !== keys.length) {
      draftFeedback(panel, T.draft.saveError);
      return;
    }
    try {
      if (updating && readDraft(id)?.revision !== activeDraft.revision) {
        draftFeedback(panel, T.draft.conflict);
        return;
      }
      activeDraft = writeDraft({ ...info, questions: keys, solutions: printFields.solutions.checked,
        worksheetCode: worksheetCode ||= parts.randomCode() }, id);
    } catch {
      draftFeedback(panel, T.draft.saveError);
      return;
    }
    if (!picked.size) {
      for (const question of questions) picked.add(question);
      renderResults();
    }
    updateDraftActions();
    draftFeedback(panel, updating ? T.draft.updated : T.draft.saved);
  }

  function openDrafts() {
    cancelDrag();
    draftList.replaceChildren();
    if (shareField) shareField.hidden = true;
    draftFeedback(draftsDialog, '');
    try {
      const drafts = Object.keys(localStorage).filter((key) => key.startsWith(draftPrefix))
        .map((key) => key.slice(draftPrefix.length))
        .map((id) => [id, readDraft(id)]).filter(([, draft]) => draft)
        .sort((a, b) => b[1].updated - a[1].updated);
      const timestamp = new Intl.DateTimeFormat(lang, { dateStyle: 'short', timeStyle: 'short' });
      draftList.innerHTML = drafts.map(([id, draft]) => {
        const meta = [countLabel(draft.questions.length), draft.time.trim(), timestamp.format(draft.updated)].filter(Boolean);
        const title = draft.title.trim() || T.draft.untitled;
        const exportButton = draftFile ? `<button class="btn btn-ghost qb-draft-export" type="button"
          data-qb-export-draft="${esc(id)}" aria-label="${esc(T.draft.exportFile + ' · ' + title)}">${esc(T.draft.exportFile)}</button>` : '';
        const shareButton = shareField ? `<button class="btn btn-ghost" type="button"
          data-qb-share-draft="${esc(id)}" aria-label="${esc(T.draft.share + ' · ' + title)}">${esc(T.draft.share)}</button>` : '';
        const qrButton = T.draft.qrDownload ? `<button class="btn btn-ghost" type="button"
          data-qb-draft-qr="${esc(id)}" aria-label="${esc(T.draft.qrDownload + ' · ' + title)}">${esc(T.draft.qrDownload)}</button>` : '';
        return `<li><button type="button" data-qb-draft-id="${esc(id)}">
          <strong>${esc(title)}</strong><span>${esc(meta.join(' · '))}</span>
        </button>${exportButton || shareButton || qrButton ? `<div class="qb-draft-actions">${exportButton}${shareButton}${qrButton}</div>` : ''}</li>`;
      }).join('');
      if (!drafts.length) draftFeedback(draftsDialog, T.draft.empty);
    } catch {
      draftFeedback(draftsDialog, T.draft.unavailable);
    }
    draftsDialog.showModal();
  }

  function getSavedDraft(id) {
    let draft;
    try {
      draft = readDraft(id);
    } catch {
      draftFeedback(draftsDialog, T.draft.unavailable);
      return null;
    }
    if (!draft) draftFeedback(draftsDialog, T.draft.invalid);
    return draft;
  }

  function draftQuestions(draft) {
    const questionsById = new Map();
    for (const question of bank.questions.concat(bank.draftCopies || [])) {
      const key = questionKey(question);
      questionsById.set(key, questionsById.has(key) ? null : question);
    }
    const questions = draft.questions.map((key) => questionsById.get(key));
    return questions.every(Boolean) ? questions : null;
  }

  function openWorksheetDraft(draft, questions, saved, message) {
    if (printDialog.open) printDialog.close();
    picked.clear();
    for (const question of questions) picked.add(question);
    activeDraft = saved || { id: null };
    fillWorksheet(draft);
    reviewing = true;
    renderResults();
    if (draftsDialog.open) draftsDialog.close();
    openPrint();
    draftFeedback(printForm, message);
  }

  function restoreDraft(id) {
    const draft = getSavedDraft(id);
    if (!draft) return;
    const questions = draftQuestions(draft);
    if (!questions) {
      draftFeedback(draftsDialog, T.draft.missing);
      return;
    }
    openWorksheetDraft(draft, questions, { id, revision: draft.revision }, T.draft.opened);
  }

  // file names keep the worksheet's own title with its accents, then what the file is (25/12/2026, chủ dự án: tên tài liệu
  // xuất ra đồng bộ với tên tài liệu): "Ôn tập chương 2 - Bản học sinh.pdf"
  const FILE_LABELS = {
    vi: { phieu: '', 'phieu-nhap': 'Bản nháp', 'qr-phieu-nhap': 'Mã QR bản nháp', 'mau-phieu': 'Mẫu phiếu',
      'phieu-hoc-sinh': 'Bản học sinh', 'phieu-giao-vien': 'Bản giáo viên', 'phieu-hai-ban': 'Hai bản' },
    en: { phieu: '', 'phieu-nhap': 'Draft', 'qr-phieu-nhap': 'Draft QR code', 'mau-phieu': 'Worksheet template',
      'phieu-hoc-sinh': 'Student copy', 'phieu-giao-vien': 'Teacher copy', 'phieu-hai-ban': 'Both copies' }
  };
  function draftFilename(draft, prefix, extension) {
    const title = draft.title || (lang === 'vi' ? 'Phiếu' : 'Worksheet');
    const label = FILE_LABELS[lang][prefix] ?? prefix;
    if (window.lmDocument?.fileName) return `${window.lmDocument.fileName(title, label)}.${extension}`;
    const suffix = title.normalize('NFD').replace(/\p{M}/gu, '').replace(/[đĐ]/g, 'd').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').slice(0, 72).replace(/^-+|-+$/g, '');
    return `${prefix}${suffix ? '-' + suffix : ''}.${extension}`;
  }

  function downloadAsset(url, filename, panel) {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.hidden = true;
    panel.append(link);
    link.click();
    link.remove();
  }

  function downloadFile(file, filename, panel) {
    const url = URL.createObjectURL(file);
    downloadAsset(url, filename, panel);
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  function exportDraft(id) {
    const draft = getSavedDraft(id);
    if (!draft) return;
    const file = JSON.stringify(draftPayload(draft), null, 2) + '\n';
    downloadFile(new Blob([file], { type: 'application/json;charset=utf-8' }),
      draftFilename(draft, 'phieu-nhap', 'json'), draftsDialog);
    draftFeedback(draftsDialog, T.draft.exported);
  }

  const draftBytes = (draft) => new TextEncoder().encode(JSON.stringify(draftPayload(draft)));

  function shareLink(bytes, hash = shareHash, prefix = '') {
    const encoded = btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const link = new URL(location.href);
    link.search = '';
    link.hash = hash + prefix + encoded;
    return link.href;
  }

  async function shareDraft(id) {
    const draft = getSavedDraft(id);
    if (!draft) return;
    if (!draftQuestions(draft)) {
      draftFeedback(draftsDialog, T.draft.missing);
      return;
    }
    const link = shareLink(draftBytes(draft));
    shareField.hidden = true;
    try {
      await navigator.clipboard.writeText(link);
      draftFeedback(draftsDialog, T.draft.shared);
    } catch {
      if (!draftsDialog.open) return;
      shareUrl.value = link;
      shareField.hidden = false;
      shareUrl.focus();
      shareUrl.select();
      draftFeedback(draftsDialog, T.draft.copyManually);
    }
  }

  async function qrShareLink(draft, hash) {
    const bytes = draftBytes(draft);
    const plain = shareLink(bytes, hash);
    if (!window.CompressionStream || !window.DecompressionStream || bytes.length > maxDraftFileBytes) return plain;
    try {
      const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'));
      const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
      const compact = shareLink(compressed, hash, compressedShare);
      return compact.length < plain.length ? compact : plain;
    } catch {
      return plain;
    }
  }

  async function draftQr(draft, hash = shareHash) {
    const url = await qrShareLink(draft, hash);
    if (url.length > qrLowCapacity) return null;
    const moduleUrl = new URL('question-bank-qr.js', new URL(root.dataset.questionBank, location.href));
    const { default: QRCode } = await import(moduleUrl.href);
    const level = url.length <= qrMediumCapacity ? 'M' : 'L';
    const png = await QRCode.toDataURL([{ data: url, mode: 'byte' }], {
      errorCorrectionLevel: level, margin: 4, scale: qrScale
    });
    return { png, url };
  }

  async function downloadDraftQr(button) {
    const draft = getSavedDraft(button.dataset.qbDraftQr);
    if (!draft) return;
    if (!draftQuestions(draft)) {
      draftFeedback(draftsDialog, T.draft.missing);
      return;
    }
    button.disabled = true;
    draftFeedback(draftsDialog, T.draft.qrCreating);
    try {
      const qr = await draftQr(draft);
      if (!draftsDialog.open) return;
      if (!qr) {
        draftFeedback(draftsDialog, T.draft.qrTooLarge);
        return;
      }
      downloadAsset(qr.png, draftFilename(draft, 'qr-phieu-nhap', 'png'), draftsDialog);
      draftFeedback(draftsDialog, T.draft.qrReady);
    } catch {
      draftFeedback(draftsDialog, T.draft.qrError);
    } finally {
      button.disabled = false;
    }
  }

  async function readCompressedDraft(bytes) {
    const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
    const decoder = new TextDecoder('utf-8', { fatal: true });
    let size = 0;
    let text = '';
    try {
      for (let next = await reader.read(); !next.done; next = await reader.read()) {
        size += next.value.byteLength;
        if (size > maxDraftFileBytes) return null;
        text += decoder.decode(next.value, { stream: true });
      }
      return text + decoder.decode();
    } finally {
      await reader.cancel().catch(() => {});
    }
  }

  function decodeLinkBytes(encoded, limit) {
    if (encoded.length > Math.ceil(limit * 4 / 3) || !/^[A-Za-z0-9_-]+$/.test(encoded)) return null;
    const data = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(data, (byte) => byte.charCodeAt(0));
  }

  async function decodeSharedDraft(value) {
    const compressed = value.startsWith(compressedShare);
    const encoded = compressed ? value.slice(compressedShare.length) : value;
    try {
      const bytes = decodeLinkBytes(encoded, maxDraftFileBytes);
      if (!bytes) return null;
      const json = compressed ? await readCompressedDraft(bytes) : new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      const payload = JSON.parse(json);
      if (knownDraftFormat(payload?.format) && payload.version === draftVersion && validDraft(payload.draft)) return payload.draft;
    } catch {
      // A truncated link can be rejected before it reaches the worksheet editor.
    }
    return null;
  }

  async function openSharedDraft() {
    if (!sharedDraftStatus) return;
    sharedDraftStatus.hidden = true;
    const hash = location.hash;
    if (!hash.startsWith(shareHash)) return;
    const draft = await decodeSharedDraft(hash.slice(shareHash.length));
    if (location.hash !== hash) return;
    const questions = draft && draftQuestions(draft);
    if (!questions) {
      sharedDraftStatus.textContent = draft ? T.draft.linkMissing : T.draft.linkInvalid;
      sharedDraftStatus.hidden = false;
      return;
    }
    openWorksheetDraft(draft, questions, null, T.draft.linkOpened);
  }

  function renderStudentAnswers(draft, questions) {
    studentInfo.innerHTML = `<h2>${esc(draft.title)}</h2>${worksheetDetails(draft)}`;
    const groups = draft.numberByPart === true ? parts.group(questions) : [{ items: questions }];
    let position = 0;
    const options = groups.map(({ type, items }) => {
      const entries = items.map((_, i) => `<option value="${++position}">${esc(T.print.question)} ${i + 1}</option>`).join('');
      return type ? `<optgroup label="${parts.part(lang, type, items.length).title}">${entries}</optgroup>` : entries;
    }).join('');
    studentAnswers.innerHTML = `<div class="qb-student-nav">
      <span>${esc(countLabel(questions.length))}</span>
      <div class="qb-student-jump">
        <label for="qb-student-question">${esc(T.student.jump)}</label>
        <select id="qb-student-question"><option value="">—</option>${options}</select>
      </div>
    </div>
    <div class="qb-student-answers prose">${groups.map(answerPart).join('')}</div>`;
    const jump = studentAnswers.querySelector('select');
    const headings = studentAnswers.querySelectorAll('.qb-sheet-answer > h3');
    jump.addEventListener('change', () => {
      const heading = headings[Number(jump.value) - 1];
      if (!heading) return;
      heading.tabIndex = -1;
      heading.focus();
    });
    drawMath(studentAnswers);
  }

  async function openStudentAnswers() {
    const hash = location.hash;
    studentInfo.replaceChildren();
    studentAnswers.replaceChildren();
    studentStatus.textContent = T.loading;
    studentStatus.hidden = false;
    const draft = await decodeSharedDraft(hash.slice(studentHash.length));
    if (location.hash !== hash) return;
    const questions = draft && draftQuestions(draft);
    if (!questions) {
      studentStatus.textContent = draft ? T.student.missing : T.student.invalid;
      return;
    }
    renderStudentAnswers(draft, questions);
    studentStatus.hidden = true;
  }

  async function readJsonFile(file, maxBytes) {
    if (file.size > maxBytes) return null;
    try {
      return JSON.parse((await file.text()).replace(/^\uFEFF/, ''));
    } catch {
      return null;
    }
  }

  async function importDraft() {
    const file = draftFile.files[0];
    draftFile.value = '';
    if (!file || importDraftButton.disabled) return;
    importDraftButton.disabled = true;
    draftFeedback(draftsDialog, '');
    const payload = await readJsonFile(file, maxDraftFileBytes);
    importDraftButton.disabled = false;
    if (!draftsDialog.open) return;
    if (!knownDraftFormat(payload?.format)) {
      draftFeedback(draftsDialog, T.draft.fileInvalid);
      return;
    }
    if (payload.version !== draftVersion) {
      draftFeedback(draftsDialog, T.draft.fileVersion);
      return;
    }
    const draft = payload.draft;
    if (!validDraft(draft)) {
      draftFeedback(draftsDialog, T.draft.fileInvalid);
      return;
    }
    const questions = draftQuestions(draft);
    if (!questions) {
      draftFeedback(draftsDialog, T.draft.fileMissing);
      return;
    }
    let saved;
    try {
      saved = writeDraft(draft);
    } catch {
      draftFeedback(draftsDialog, T.draft.saveError);
      return;
    }
    openWorksheetDraft(draft, questions, saved, T.draft.imported);
  }

  function updateWorksheetControls() {
    const count = picked.size;
    const full = count === printLimit;
    const trayVisible = Boolean(tray && selecting && count);
    if (printButton) {
      printButton.hidden = selecting ? trayVisible || (!count && !matching.length) : !canPrint(count || matching.length);
      printButton.disabled = selecting && !count;
      printButton.textContent = selecting ? T.print.createFromPicked :
        count ? T.print.open : (T.print.openAll || T.print.open);
    }
    if (galleryButton) {
      galleryButton.hidden = !selecting && !matching.length;
      galleryButton.textContent = selecting ? T.print.finishGallery : T.print.selectGallery;
      galleryButton.setAttribute('aria-pressed', String(selecting));
    }
    if (suggestButton) suggestButton.hidden = !matching.length && !templateFile;
    if (printHint) {
      printHint.hidden = !full && (count > 0 || matching.length <= printLimit);
      printHint.textContent = (full ? T.print.full : T.print.limit).replace('{limit}', printLimit);
    }
    if (!pickedCount) return;
    pickedCount.hidden = !count && !matching.length;
    pickedCount.classList.toggle('sr', trayVisible);
    pickedCount.textContent = T.print.picked.replace('{count}', count).replace('{limit}', printLimit);
    reviewPicked.hidden = clearPicked.hidden = count === 0;
    clear.textContent = count ? T.clear + (lang === 'vi' ? ' · Giữ ' : ' · Keep ') + count +
      (lang === 'vi' ? ' câu đã chọn' : ' selected') : T.clear;
    reviewPicked.textContent = T.print.reviewPicked + ' (' + count + '/' + printLimit + ')';
    reviewPicked.setAttribute('aria-pressed', String(reviewing));
    status.hidden = reviewing;
    if (dragHint) dragHint.hidden = !reviewing || count < 2;
    const positions = new Map([...picked].map(({ code, anchor }, index) => [`${code}-${anchor}`, index + 1]));
    for (const article of results.children) {
      const position = positions.get(article.dataset.question);
      const input = article.querySelector('[data-qb-pick]');
      input.checked = Boolean(position);
      input.disabled = full && !position;
      const mark = article.querySelector('.qb-pick-mark');
      if (mark) mark.textContent = position || '';
    }
    if (orderStatus && reviewing) updateOrderControls(results);
    updateTray();
  }

  const countTotal = (counts) => counts.reduce((sum, count) => sum + (count ?? 0), 0);
  const suggestionText = (key, values) => Object.entries(values).reduce((message, [field, value]) =>
    message.replace(`{${field}}`, () => value), T.suggest[key]);

  function suggestionCandidates(rows, allowed) {
    const difficulty = Object.keys(T.levels);
    return rows.flatMap(({ question, tags }) => {
      const rank = difficulty.reduce((best, key, index) =>
        allowed.includes(key) && tags.some(({ levels }) => levels.includes(key)) ? index : best, -1);
      return rank >= 0 ? [{ question, rank }] : [];
    });
  }

  function planQuestionCounts(pools, total, typeCounts, levelCounts) {
    const graph = [];
    const node = () => graph.push([]) - 1;
    const source = node();
    const sink = node();
    const autoTypes = node();
    const autoLevels = node();
    const types = typeCounts.map(node);
    const levels = levelCounts.map(node);
    function connect(from, to, remaining) {
      const edge = { to, remaining };
      const reverse = { to: from, remaining: 0, reverse: edge };
      edge.reverse = reverse;
      graph[from].push(edge);
      graph[to].push(reverse);
      return edge;
    }

    // A full allocation must use every specified quota and exactly the remaining automatic slots on each side.
    connect(source, autoTypes, total - countTotal(typeCounts));
    connect(autoLevels, sink, total - countTotal(levelCounts));
    typeCounts.forEach((count, i) => connect(count === null ? autoTypes : source, types[i], count ?? total));
    levelCounts.forEach((count, i) => connect(levels[i], count === null ? autoLevels : sink, count ?? total));
    const cells = pools.map((row, i) => row.map((pool, j) => connect(types[i], levels[j], pool.length)));

    for (let selected = 0; selected < total; selected++) {
      const path = Array(graph.length).fill(null);
      const queue = [source];
      for (const from of queue) {
        // Prefer less-used groups. Reverse edges allow earlier allocations to move when a quota needs them.
        const available = graph[from].filter((edge) => edge.remaining > 0)
          .sort((a, b) => a.reverse.remaining - b.reverse.remaining);
        for (const edge of available) {
          if (edge.to === source || path[edge.to]) continue;
          path[edge.to] = edge;
          queue.push(edge.to);
        }
        if (path[sink]) break;
      }
      if (!path[sink]) return null;
      for (let to = sink; to !== source;) {
        const edge = path[to];
        edge.remaining--;
        edge.reverse.remaining++;
        to = edge.reverse.to;
      }
    }
    return cells.map((row) => row.map((edge) => edge.reverse.remaining));
  }

  function prepareCustomPool(rows) {
    const byType = new Map(typeQuotas.map((input) => [input.dataset.qbQuotaType, levelQuotas.map(() => [])]));
    for (const row of rows) byType.get(row.question.type)?.[row.rank].push(row);
    const pools = [...byType.values()];
    const typeCounts = pools.map((row) => countTotal(row.map((pool) => pool.length)));
    const levelCounts = levelQuotas.map((_, i) => countTotal(pools.map((row) => row[i].length)));
    customPool = { pools, typeCounts, levelCounts, count: countTotal(typeCounts) };
    const summary = suggestGrade.value ? suggestionText('poolSize', { count: customPool.count, limit: printLimit }) :
      suggestionText('maxTotal', { limit: printLimit });
    setFeedback(suggestCustom.querySelector('[data-qb-suggest-pool-size]'), summary);
    for (const [inputs, counts] of [[typeQuotas, typeCounts], [levelQuotas, levelCounts]]) {
      inputs.forEach((input, index) => {
        const hint = input.parentElement.querySelector('[data-qb-quota-available]');
        setFeedback(hint, suggestGrade.value ? suggestionText('available', { count: counts[index] }) : '');
      });
    }
  }

  function suggestionAllocationError(total, typeCounts, levelCounts) {
    if (!Number.isInteger(total) || total < 1 || total > printLimit) {
      return suggestionText('invalidTotal', { limit: printLimit });
    }
    if ([...typeCounts, ...levelCounts].some((count) =>
      count !== null && (!Number.isInteger(count) || count < 0 || count > printLimit))) {
      return suggestionText('invalidQuota', { limit: printLimit });
    }
    for (const [name, counts] of [[T.type, typeCounts], [T.level, levelCounts]]) {
      const count = countTotal(counts);
      const group = name.toLocaleLowerCase(lang);
      if (count > total) return suggestionText('sumOver', { group, count, total });
      if (count < total && !counts.includes(null)) return suggestionText('sumUnder', { group, count, total });
    }
    return '';
  }

  function customSuggestionError(total, typeCounts, levelCounts) {
    const allocationError = suggestionAllocationError(total, typeCounts, levelCounts);
    if (allocationError) return allocationError;
    for (const [counts, available, labels] of [
      [typeCounts, customPool.typeCounts, Object.values(T.types)],
      [levelCounts, customPool.levelCounts, Object.values(T.levels)]
    ]) {
      const missing = counts.findIndex((need, index) => need !== null && need > available[index]);
      if (missing >= 0) {
        return suggestionText('quotaGap', { label: labels[missing], count: available[missing], need: counts[missing] });
      }
    }
    return total > customPool.count ? suggestionText('gap', { count: customPool.count, total }) : '';
  }

  function suggestionAllocation() {
    const quota = (input) => input.value || input.validity.badInput ? input.valueAsNumber : null;
    return {
      total: suggestTotal.valueAsNumber,
      types: typeQuotas.map(quota),
      levels: levelQuotas.map(quota)
    };
  }

  function updateCustomSuggestion() {
    const { total, types, levels } = suggestionAllocation();
    const hasGrade = Boolean(suggestGrade.value);
    const error = hasGrade ? customSuggestionError(total, types, levels) : '';
    customPlan = hasGrade && !error ? planQuestionCounts(customPool.pools, total, types, levels) : null;
    suggestApply.disabled = !customPlan;
    const message = customPlan ? suggestionText('ready', { count: total }) : (error || T.suggest.incompatible);
    setFeedback(suggestFeedback, hasGrade ? message : '');
    typeQuotas.forEach((input, index) => { input.placeholder = customPlan ? countTotal(customPlan[index]) : '–'; });
    levelQuotas.forEach((input, index) => {
      input.placeholder = customPlan ? countTotal(customPlan.map((row) => row[index])) : '–';
    });
  }

  const suggestionTemplateKey = (name) => templatePrefix + name.toLocaleLowerCase('vi').normalize('NFC');

  function normalizeSuggestionTemplate(template) {
    const { name, total, types, levels } = template || {};
    if (typeof name !== 'string' || !name.trim() || name.length > templateName.maxLength ||
        ![types, levels].every((counts) => counts && typeof counts === 'object' && !Array.isArray(counts))) return null;
    const typeCounts = Object.keys(T.types).map((code) => types[code] ?? null);
    const levelCounts = Object.keys(T.levels).map((code) => levels[code] ?? null);
    if (suggestionAllocationError(total, typeCounts, levelCounts)) return null;
    return { name, total, types: typeCounts, levels: levelCounts };
  }

  function suggestionTemplateRecord({ name, total, types, levels }) {
    return {
      name, total,
      types: Object.fromEntries(Object.keys(T.types).map((code, i) => [code, types[i]])),
      levels: Object.fromEntries(Object.keys(T.levels).map((code, i) => [code, levels[i]]))
    };
  }

  function readSuggestionTemplate(key) {
    const saved = localStorage.getItem(key);
    if (saved === null) return null;
    try {
      const template = normalizeSuggestionTemplate(JSON.parse(saved));
      return template && suggestionTemplateKey(template.name) === key ? template : null;
    } catch {
      return null;
    }
  }

  function selectSuggestionTemplate(key) {
    if (!suggestTemplate) return;
    suggestTemplate.value = key;
    if (exportTemplateButton) exportTemplateButton.disabled = !suggestTemplate.value;
    if (shareTemplateButton) shareTemplateButton.disabled = !suggestTemplate.value;
    if (templateLinkField) templateLinkField.hidden = true;
    if (key) dismissSharedTemplate();
  }

  function refreshSuggestionTemplates(selected = suggestTemplate?.value) {
    if (!suggestTemplate) return;
    const templates = [];
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(templatePrefix)) continue;
        const entry = readSuggestionTemplate(key);
        if (entry) templates.push([key, entry.name]);
      }
    } catch {
      suggestTemplate.closest('label').hidden = true;
      selectSuggestionTemplate('');
      return;
    }
    templates.sort((a, b) => a[1].localeCompare(b[1], lang));
    suggestTemplate.replaceChildren(new Option(T.suggest.selectTemplate, ''),
      ...templates.map(([key, name]) => new Option(name, key)));
    selectSuggestionTemplate(templates.some(([key]) => key === selected) ? selected : '');
    suggestTemplate.closest('label').hidden = !templates.length;
  }

  function saveSuggestionTemplate(event) {
    event.preventDefault();
    clearTemplateConflict();
    const name = templateName.value.trim().normalize('NFC');
    if (!name || name.length > templateName.maxLength) {
      setFeedback(templateFeedback, suggestionText('invalidTemplateName', { limit: templateName.maxLength }));
      templateName.focus();
      return;
    }
    const { total, types, levels } = suggestionAllocation();
    const error = suggestionAllocationError(total, types, levels);
    if (error) {
      setFeedback(templateFeedback, error);
      return;
    }
    const key = suggestionTemplateKey(name);
    try {
      if (readSuggestionTemplate(key)) {
        setFeedback(templateFeedback, T.suggest.templateExists);
        templateName.focus();
        return;
      }
      localStorage.setItem(key, JSON.stringify(suggestionTemplateRecord({ name, total, types, levels })));
    } catch {
      setFeedback(templateFeedback, T.suggest.templateUnavailable);
      return;
    }
    refreshSuggestionTemplates(key);
    templateName.value = '';
    templateSaveDetails.open = false;
    templateSaveDetails.querySelector('summary').focus({ preventScroll: true });
    setFeedback(templateFeedback, suggestionText('templateSaved', { name }));
  }

  function loadSuggestionTemplate() {
    clearTemplateConflict();
    setFeedback(templateFeedback, '');
    const key = suggestTemplate.value;
    selectSuggestionTemplate(key);
    if (!key) return;
    let template;
    try {
      template = readSuggestionTemplate(key);
    } catch {
      setFeedback(templateFeedback, T.suggest.templateUnavailable);
      return;
    }
    fillSuggestionTemplate(template);
  }

  function fillSuggestionTemplate(template, update = true) {
    if (!template) {
      refreshSuggestionTemplates('');
      setFeedback(templateFeedback, T.suggest.templateMissing);
      return;
    }
    suggestTotal.value = template.total;
    typeQuotas.forEach((input, i) => { input.value = template.types[i] ?? ''; });
    levelQuotas.forEach((input, i) => { input.value = template.levels[i] ?? ''; });
    templateName.value = '';
    templateSaveDetails.open = false;
    suggestMode.value = 'custom';
    if (update) updateSuggestionMode();
  }

  function selectedTemplatePayload() {
    clearTemplateConflict();
    let template;
    try {
      template = readSuggestionTemplate(suggestTemplate.value);
    } catch {
      setFeedback(templateFeedback, T.suggest.templateUnavailable);
      return;
    }
    if (!template) {
      refreshSuggestionTemplates('');
      setFeedback(templateFeedback, T.suggest.templateMissing);
      return;
    }
    return { format: templateFormat, version: templateVersion, template: suggestionTemplateRecord(template) };
  }

  function exportSuggestionTemplate() {
    const payload = selectedTemplatePayload();
    if (!payload) return;
    const { template } = payload;
    const contents = JSON.stringify(payload, null, 2) + '\n';
    downloadFile(new Blob([contents], { type: 'application/json;charset=utf-8' }),
      draftFilename({ title: template.name }, 'mau-phieu', 'json'), suggestDialog);
    setFeedback(templateFeedback, suggestionText('templateExported', { name: template.name }));
  }

  async function shareSuggestionTemplate() {
    const payload = selectedTemplatePayload();
    if (!payload) return;
    const link = shareLink(new TextEncoder().encode(JSON.stringify(payload)), templateHash);
    const feedback = templateLinkField.querySelector('[data-qb-template-link-status]');
    setFeedback(templateFeedback, '');
    setFeedback(feedback, '');
    templateLinkUrl.value = link;
    templateLinkField.hidden = false;
    const visible = () => suggestDialog.open && !templateLinkField.hidden && templateLinkUrl.value === link;
    try {
      await navigator.clipboard.writeText(link);
      if (visible()) setFeedback(feedback, suggestionText('linkCopied', { name: payload.template.name }));
    } catch {
      if (!visible()) return;
      templateLinkUrl.focus();
      templateLinkUrl.select();
      setFeedback(feedback, T.suggest.linkManual);
    }
  }

  function readLinkedTemplate(encoded) {
    try {
      const bytes = decodeLinkBytes(encoded, maxTemplateFileBytes);
      if (!bytes) return null;
      const payload = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
      if (payload?.format !== templateFormat || payload.version !== templateVersion) return null;
      const { types, levels } = payload.template || {};
      if (!Object.keys(T.types).every((key) => types?.[key] !== undefined) ||
          !Object.keys(T.levels).every((key) => levels?.[key] !== undefined)) return null;
      return normalizeSuggestionTemplate(payload.template);
    } catch {
      return null;
    }
  }

  function dismissSharedTemplate() {
    if (!sharedTemplate || sharedTemplate.hidden) return;
    sharedTemplate.hidden = true;
    if (templateName.value === sharedTemplateName.textContent) templateName.value = '';
    setFeedback(sharedDraftStatus, '');
    if (location.hash.startsWith(templateHash)) history.replaceState(history.state, '', location.pathname + location.search);
  }

  function openLinkedTemplate() {
    const template = readLinkedTemplate(location.hash.slice(templateHash.length));
    for (const dialog of [printDialog, draftsDialog, quickDialog, suggestDialog]) {
      if (dialog?.open) dialog.close();
    }
    if (!template) {
      dismissSharedTemplate();
      setFeedback(sharedDraftStatus, T.suggest.linkInvalid);
      return;
    }
    // Keep the received template transient until the recipient explicitly saves it.
    selectSuggestionTemplate('');
    sharedTemplateName.textContent = template.name;
    sharedTemplate.hidden = false;
    openSuggestions(template);
  }

  function clearTemplateConflict() {
    pendingTemplateReplacement = null;
    if (templateConflict) templateConflict.hidden = true;
  }

  function acceptImportedTemplate(template, reviewedRecord) {
    clearTemplateConflict();
    const key = suggestionTemplateKey(template.name);
    const record = JSON.stringify(suggestionTemplateRecord(template));
    try {
      const current = readSuggestionTemplate(key);
      const currentRecord = current && JSON.stringify(suggestionTemplateRecord(current));
      if (currentRecord && currentRecord !== record && currentRecord !== reviewedRecord) {
        pendingTemplateReplacement = { template, reviewedRecord: currentRecord };
        templateConflict.hidden = false;
        setFeedback(templateFeedback, suggestionText('templateConflict', { name: template.name }));
        templateConflict.querySelector('[data-qb-suggest-template-keep]').focus({ preventScroll: true });
        return;
      }
      if (currentRecord !== record) localStorage.setItem(key, record);
    } catch {
      setFeedback(templateFeedback, T.suggest.templateUnavailable);
      return;
    }
    refreshSuggestionTemplates(key);
    fillSuggestionTemplate(template);
    setFeedback(templateFeedback, suggestionText('templateImported', { name: template.name }));
  }

  async function importSuggestionTemplate() {
    const file = templateFile.files[0];
    templateFile.value = '';
    if (!file || !suggestDialog.open) return;
    clearTemplateConflict();
    setFeedback(templateFeedback, '');
    pendingTemplateFile = file;
    importTemplateButton.disabled = true;
    const payload = await readJsonFile(file, maxTemplateFileBytes);
    if (pendingTemplateFile !== file) return;
    pendingTemplateFile = null;
    importTemplateButton.disabled = false;
    if (!suggestDialog.open) return;
    importTemplateButton.focus({ preventScroll: true });
    if (payload?.format !== templateFormat) {
      setFeedback(templateFeedback, T.suggest.templateFileInvalid);
      return;
    }
    if (payload.version !== templateVersion) {
      setFeedback(templateFeedback, T.suggest.templateFileVersion);
      return;
    }
    const template = normalizeSuggestionTemplate(payload.template);
    if (!template) {
      setFeedback(templateFeedback, T.suggest.templateFileInvalid);
      return;
    }
    acceptImportedTemplate(template);
  }

  function updateSuggestionMode() {
    const custom = suggestMode?.value === 'custom';
    if (suggestCustom) {
      suggestCustom.hidden = suggestCustom.disabled = !custom;
      suggestPresets.hidden = suggestPresets.disabled = custom;
    }
    if (custom) {
      updateCustomSuggestion();
      return;
    }
    selectSuggestionTemplate('');
    dismissSharedTemplate();
    clearTemplateConflict();
    setFeedback(templateFeedback, '');
    setFeedback(suggestFeedback, '');
    const checked = suggestForm.querySelector('[name="preset"]:checked');
    if (checked?.disabled) {
      const first = suggestForm.querySelector('[name="preset"]:enabled');
      if (first) first.checked = true;
    }
    suggestApply.disabled = !suggestGrade.value || !suggestForm.querySelector('[name="preset"]:checked:enabled');
  }

  function updateSuggestionChoices() {
    const gradeNumber = suggestGrade.value;
    const rows = matching.filter(({ question }) => String(question.grade) === gradeNumber);
    const filteredLevels = filterValues(level);
    const allowed = filteredLevels.length ? filteredLevels : Object.keys(T.levels);
    suggestionPools = new Map();
    for (const option of suggestOptions) {
      const candidates = suggestionCandidates(rows, option.dataset.levels.split(',').filter((key) => allowed.includes(key)));
      suggestionPools.set(option.value, candidates);
      option.disabled = Boolean(gradeNumber && !candidates.length);
      const count = Math.min(Number(option.dataset.limit), candidates.length);
      const label = option.closest('label').querySelector('[data-qb-suggest-count]');
      label.hidden = !gradeNumber;
      label.textContent = count ? T.suggest.count.replace('{count}', count).replace('{limit}', option.dataset.limit) : T.suggest.noQuestions;
    }
    if (suggestCustom) prepareCustomPool(suggestionCandidates(rows, allowed));
    updateSuggestionMode();
  }

  function openSuggestions(linkedTemplate) {
    cancelDrag();
    if (sharedTemplate && !sharedTemplate.hidden) {
      setFeedback(sharedDraftStatus, '');
      const captions = [T.lesson, T.type, T.level];
      sharedTemplate.querySelector('[data-qb-shared-filters]').textContent = multiFilters.map((filter, i) =>
        captions[i] + ' · ' + (filter.summary.title || T.all)).join('  /  ');
    }
    pendingTemplateFile = null;
    if (importTemplateButton) importTemplateButton.disabled = false;
    const grades = grade.value ? [Number(grade.value)] :
      [...new Set(matching.map(({ question }) => question.grade))].sort((a, b) => a - b);
    suggestGrade.replaceChildren(new Option(T.suggest.chooseGrade, ''), ...grades.map((n) => new Option(`${T.grade} ${n}`, n)));
    suggestGrade.value = grade.value || (grades.length === 1 ? String(grades[0]) : '');
    setFeedback(suggestForm.querySelector('[data-qb-suggest-replace]'), picked.size
      ? T.suggest.replace.replace('{count}', picked.size) : '');
    setFeedback(templateFeedback, '');
    clearTemplateConflict();
    refreshSuggestionTemplates();
    if (linkedTemplate) {
      fillSuggestionTemplate(linkedTemplate, false);
      templateName.value = linkedTemplate.name;
    }
    updateSuggestionChoices();
    suggestDialog.showModal();
    const body = suggestDialog.querySelector('.qb-suggest-body');
    if (body) body.scrollTop = 0;
  }

  function takeRandomQuestion(pool) {
    const index = Math.floor(Math.random() * pool.length);
    const selected = pool[index];
    const last = pool.pop();
    if (index < pool.length) pool[index] = last;
    return selected;
  }

  const orderSuggestions = (rows) => rows.sort((a, b) => a.rank - b.rank).map(({ question }) => question);

  function suggestQuestions(candidates, limit) {
    const pools = new Map();
    for (const row of candidates) {
      const key = `${row.question.type}:${row.rank}`;
      if (!pools.has(key)) pools.set(key, []);
      pools.get(key).push(row);
    }
    const selected = [];
    while (selected.length < limit && pools.size) {
      for (const [key, pool] of pools) {
        if (selected.length === limit) break;
        selected.push(takeRandomQuestion(pool));
        if (!pool.length) pools.delete(key);
      }
    }
    return orderSuggestions(selected);
  }

  function customSuggestionQuestions() {
    const selected = [];
    customPlan.forEach((row, i) => row.forEach((count, j) => {
      if (!count) return;
      const pool = customPool.pools[i][j].slice();
      for (let n = 0; n < count; n++) selected.push(takeRandomQuestion(pool));
    }));
    return orderSuggestions(selected);
  }

  function useSuggestion(event) {
    event.preventDefault();
    if (suggestApply.disabled) return;
    const custom = suggestMode?.value === 'custom';
    const option = suggestForm.querySelector('[name="preset"]:checked:enabled');
    if (custom ? !customPlan : !option) return;
    const questions = custom ? customSuggestionQuestions() :
      suggestQuestions(suggestionPools.get(option.value), Math.min(Number(option.dataset.limit), printLimit));
    if (!questions.length) return;
    setPicked(questions);
    selecting = true;
    reviewing = false;
    activeDraft = { id: null };
    const selectedGrade = suggestGrade.value;
    if (custom) {
      fillWorksheet(sheetDefaults(questions));
    } else {
      const preset = T.suggest[option.value];
      fillWorksheet({
        title: `${T.print.defaultTitle} · ${preset.name} · ${T.grade} ${selectedGrade}`,
        time: preset.time,
        purpose: preset.purpose
      });
    }
    suggestDialog.close();
    if (selectedGrade !== grade.value) {
      grade.value = selectedGrade;
      setLessonOptions(filterValues(lesson));
      updateFilters();
    } else {
      renderResults();
    }
    trayList.scrollLeft = 0;
    tray.querySelector('[data-qb-tray-create]').focus({ preventScroll: true });
  }

  function sheetDefaults(questions) {
    const lessonKeys = new Set(filterValues(lesson));
    const includesAll = questions.every(({ tags }) => tags.some((tag) => lessonKeys.has(tag.lesson)));
    const subjects = includesAll ? [...lessonKeys]
      .filter((key) => questions.some(({ tags }) => tags.some((tag) => tag.lesson === key)))
      .map((key) => bank.lessons[key].title[lang]) : [];
    const lessonList = subjects.join(' / ');
    const subject = lessonList.length <= 115 ? lessonList : T.print.lessonCount.replace('{count}', subjects.length);
    const grades = new Set(questions.map((question) => question.grade));
    const gradeName = grades.size === 1 ? `${T.grade} ${questions[0].grade}` : '';
    const kinds = new Set(questions.map((question) => question.type));
    const levels = filterValues(level).filter((key) => questions.every(({ tags }) =>
      tags.some((tag) => tag.levels.includes(key))));
    const focus = subject || (kinds.size === 1 ? T.types[questions[0].type] : '') ||
      (levels.length === 1 ? T.levels[levels[0]] : '');
    const oneLesson = subjects.length === 1;
    return {
      title: [T.print.defaultTitle, gradeName, focus].filter(Boolean).join(' · '),
      time: oneLesson ? T.print.afterLesson.replace('{lesson}', subjects[0]) :
        subject ? T.print.afterLessons : T.print.defaultTime,
      purpose: oneLesson ? T.print.review.replace('{lesson}', subjects[0]) :
        subject ? T.print.reviewLessons.replace('{lessons}', subject) : T.print.defaultPurpose
    };
  }

  function openPrint() {
    cancelDrag();
    const questions = sheetQuestions();
    if (!questions.length) return;
    if (quickDialog?.open) quickDialog.close();
    if (suggestDialog?.open) suggestDialog.close();
    if (!activeDraft && configured !== matching) {
      fillWorksheet(sheetDefaults(questions));
      configured = matching;
    }
    printDialog.querySelector('[data-qb-print-count]').textContent = countLabel(questions.length);
    showPrintForm();
    updateDraftActions();
    printDialog.showModal();
  }

  function worksheetSnapshot(questions) {
    const defaults = sheetDefaults(questions);
    const info = Object.fromEntries(sheetFields.map((name) =>
      [name, printFields.namedItem(name).value.trim() || defaults[name]]));
    const solutions = printFields.solutions.checked && !printFields.studentQr?.checked;
    return { ...info, questions: questions.map(questionKey), solutions, worksheetCode: worksheetCode ||= parts.randomCode() };
  }

  function worksheetDetails({ time, purpose }) {
    return `<dl>
      <div><dt>${esc(T.print.time)}</dt><dd>${esc(time)}</dd></div>
      <div><dt>${esc(T.print.purpose)}</dt><dd>${esc(purpose)}</dd></div>
    </dl>`;
  }

  function worksheetAnswers(questions) {
    return questions.map((question, i) => `<article class="qb-sheet-answer">
      <h3>${esc(T.print.question)} ${i + 1}</h3>
      <b class="qb-sheet-answer-label">${esc(T.answer)}</b>
      <div class="qb-sheet-result" lang="${lang}">${answerMarkup(question)}</div>
      <b class="qb-sheet-answer-label">${esc(T.solution)}</b>
      <span class="qb-sheet-explanation-divider" aria-hidden="true">·</span>
      <div class="qb-sheet-explanation" lang="${lang}">${question.explanation}</div>
    </article>`).join('');
  }

  function answerPart({ type, items }) {
    const label = type ? `<h3 class="lm-doc-part" data-kwn>${parts.part(lang, type, items.length).title}</h3>` : '';
    return label + worksheetAnswers(items);
  }

  function makeWorksheetSolutions(questions) {
    const solutions = document.createElement('section');
    solutions.className = 'qb-sheet-solutions';
    solutions.innerHTML = `<h2 data-kwn>${esc(T.print.answersHeading)}</h2>${parts.group(questions).map(answerPart).join('')}`;
    return solutions;
  }

  function layoutWorksheet(sheet) {
    const optionLists = [...sheet.querySelectorAll('.qb-sheet-question[data-question-type="mc"] .qb-sheet-content > .qb-options')]
      .filter((list) => list.childElementCount === 4);
    // Try the widest arrangement first, using the rendered text and math widths.
    optionLists.forEach((list) => { list.dataset.columns = '4'; });
    const needsTwo = optionLists.filter((list) => list.scrollWidth > list.clientWidth);
    needsTwo.forEach((list) => { list.dataset.columns = '2'; });
    const needsWrap = needsTwo.filter((list) => list.scrollWidth > list.clientWidth);
    needsWrap.forEach((list) => { list.dataset.columns = 'wrap'; });
    const wrappedHeights = needsWrap.map((list) => list.getBoundingClientRect().height);
    needsWrap.forEach((list) => { list.dataset.columns = '2-wrap'; });
    const preferWrap = needsWrap.filter((list, index) =>
      list.scrollWidth > list.clientWidth || list.getBoundingClientRect().height >= wrappedHeights[index]);
    preferWrap.forEach((list) => { list.dataset.columns = 'wrap'; });
  }

  // The on-screen preview uses the same option layout as the printed page: four options on one line
  // when they fit, otherwise two per line. Done again when fonts, formulas or pictures change the widths
  // and when the preview is resized (phone, rotated tablet, dialog).
  let previewLayoutFrame = 0;
  function layoutPreview() {
    cancelAnimationFrame(previewLayoutFrame);
    previewLayoutFrame = requestAnimationFrame(() => {
      const sheet = previewContent?.firstElementChild;
      if (!sheet || preview.hidden || document.body.classList.contains('qb-printing')) return;
      layoutWorksheet(sheet, { resizeFigures: false });
    });
  }
  function watchPreviewLayout(sheet) {
    layoutPreview();
    document.fonts?.ready.then(layoutPreview);
    for (const image of sheet.querySelectorAll('img')) {
      if (!image.complete) image.addEventListener('load', layoutPreview, { once: true });
    }
  }
  if (previewContent && window.ResizeObserver) {
    let lastWidth = 0;
    new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width);
      if (width && width !== lastWidth) { lastWidth = width; layoutPreview(); }
    }).observe(previewContent);
  }

  function makeSheet(questions, draft) {
    const questionMarkup = (question, i) => `<article class="qb-sheet-question" data-question-type="${question.type}">
      <div class="qb-sheet-content" lang="${lang}"><b>${esc(T.print.question)} ${i + 1}.</b> ${question.prompt}${choices(question)}</div>
      ${question.type === 'sa' ? '<div class="qb-sheet-short-line" aria-hidden="true"></div>' : ''}
      ${question.type === 'tl' ? '<div class="qb-sheet-writing-lines" aria-hidden="true"><i></i><i></i></div>' : ''}
    </article>`;
    const items = parts.group(questions).map(({ type, items }) =>
      parts.heading(lang, type, items.length) + items.map(questionMarkup).join('')).join('');
    const sheet = document.createElement('section');
    sheet.className = 'qb-print';
    sheet.innerHTML = `<header class="qb-sheet-head">
      <h1>${esc(draft.title)}</h1>
      <div class="qb-sheet-identification">
        <div class="qb-sheet-student">
          <span>${esc(T.print.name)} <i></i></span><span>${esc(T.print.className)} <i></i></span><span>${esc(T.print.date)} <i></i></span>
        </div>
        <b class="qb-sheet-code tq-code">${lang === 'vi' ? 'Mã phiếu' : 'Worksheet code'}: ${esc(draft.worksheetCode)}</b>
      </div>
    </header>
    ${items}`;
    applySheetHeading(sheet.firstElementChild, draft.title);
    if (draft.solutions) sheet.append(makeWorksheetSolutions(questions));
    window.lmDocument.removeSiteLinks(sheet);
    return sheet;
  }

  function applySheetHeading(header, title) {
    header.querySelector('h1').hidden = true;
    window.lmDocument.applyHeader(header, window.lmDocument.settings(), { title, kind: 'worksheet', showKind: false });
  }

  function cancelQrPreview() {
    if (!pendingQr) return;
    pendingQr = null;
    previewSubmit.disabled = false;
    draftFeedback(printForm, '');
  }

  async function worksheetQrFigure(draft, hash) {
    const qr = await draftQr(hash === studentHash ? { ...draft, numberByPart: true } : draft, hash);
    if (!qr) return null;
    const image = new Image();
    image.alt = '';
    image.src = qr.png;
    await image.decode();
    // Give dense codes more room on paper while keeping a quiet margin around each code.
    image.style.width = Math.max(36, image.naturalWidth / qrScale * 0.46) + 'mm';
    const figure = document.createElement('figure');
    figure.className = 'qb-sheet-qr';
    figure.dataset.wordSourceUrl = qr.url;
    const caption = document.createElement('figcaption');
    if (hash === studentHash) {
      const link = document.createElement('a');
      link.href = qr.url;
      link.textContent = T.student.qrCaption;
      caption.append(link);
    } else {
      caption.textContent = T.print.qrCaption;
    }
    figure.append(image, caption);
    return figure;
  }

  async function appendWorksheetQr(sheet, draft, hash) {
    if (!validDraft(draft) || !draftQuestions(draft)) {
      draftFeedback(printForm, T.draft.qrError);
      return false;
    }
    const request = Symbol();
    pendingQr = request;
    previewSubmit.disabled = true;
    draftFeedback(printForm, T.draft.qrCreating);
    let figure;
    let error = T.draft.qrError;
    try {
      figure = await worksheetQrFigure(draft, hash);
      if (!figure) error = T.print.qrTooLarge;
    } catch {
      // Keep the form open when generating the requested QR code fails.
    }
    if (pendingQr !== request) return false;
    cancelQrPreview();
    if (!printDialog.open) return false;
    if (!figure) {
      draftFeedback(printForm, error);
      return false;
    }
    sheet.append(figure);
    return true;
  }

  function cachedWorksheetQr(worksheet, hash) {
    if (!worksheet.qrs.has(hash)) {
      const { draft } = worksheet;
      if (!validDraft(draft) || !draftQuestions(draft)) throw new Error('The worksheet questions could not be identified');
      const payload = hash === studentHash ? { ...draft, solutions: false } : draft;
      const request = worksheetQrFigure(payload, hash).catch((error) => {
        worksheet.qrs.delete(hash);
        throw error;
      });
      worksheet.qrs.set(hash, request);
    }
    return worksheet.qrs.get(hash);
  }

  function previewQrHash(worksheet, variant) {
    return variant === 'teacher' ? '' : worksheet.configuredHash;
  }

  function previewIncludesSolutions(draft, variant) {
    return variant === 'teacher' || (variant === 'configured' && draft.solutions);
  }

  function selectPreviewVariant(variant) {
    for (const button of previewVariantButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.qbPreviewVariant === variant));
    }
  }

  async function switchPreviewVariant(variant, debounceQr = false) {
    const worksheet = previewedWorksheet;
    if (!worksheet) return;
    const request = Symbol();
    worksheet.previewRequest = request;
    worksheet.requestedVariant = variant;
    const { sheet, draft, questions } = worksheet;
    const previousQr = sheet.querySelector(':scope > .qb-sheet-qr');
    const hash = previewQrHash(worksheet, variant);
    if (variant === worksheet.variant && (!hash || previousQr)) {
      previewPrintButton.disabled = false;
      setFeedback(previewVariantStatus, '');
      return;
    }

    let qr;
    if (hash) {
      previewPrintButton.disabled = true;
      setFeedback(previewVariantStatus, T.draft.qrCreating);
      const current = () => previewedWorksheet === worksheet && worksheet.previewRequest === request;
      if (debounceQr) {
        await new Promise((resolve) => setTimeout(resolve, 180));
        if (!current()) return;
      }
      let error = hash === studentHash ? T.print.exportQrTooLarge : T.print.qrTooLarge;
      try {
        qr = await cachedWorksheetQr(worksheet, hash);
      } catch {
        error = T.draft.qrError;
      }
      if (!current()) return;
      if (!qr) {
        previewPrintButton.disabled = Boolean(previewQrHash(worksheet, worksheet.variant) && !previousQr);
        setFeedback(previewVariantStatus, error);
        return;
      }
    }
    previewPrintButton.disabled = false;
    setFeedback(previewVariantStatus, '');
    worksheet.solutions?.remove();
    previousQr?.remove();
    if (previewIncludesSolutions(draft, variant)) {
      worksheet.solutions ||= makeWorksheetSolutions(questions);
      window.lmDocument.removeSiteLinks(worksheet.solutions);
      sheet.append(worksheet.solutions);
      drawMath(worksheet.solutions);
    }
    if (qr) sheet.append(qr);
    worksheet.variant = variant;
    selectPreviewVariant(variant);
  }

  function fillPreviewEditor(worksheet) {
    if (!previewEditor) return;
    previewEditor.hidden = false;
    previewEditor.open = false;
    for (const input of previewFields) input.value = worksheet.draft[input.dataset.qbPreviewField];
    previewOrder.innerHTML = worksheet.questions.map((question) => `<li data-qb-order-item data-part="${question.type}">
      ${dragHint ? '<span class="qb-drag-handle" data-qb-drag aria-hidden="true"></span>' : ''}
      <div class="qb-preview-order-text">
        <strong data-qb-position data-qb-order-title></strong>
        <span lang="${lang}">${esc(questionPreviewText(question))}</span>
      </div>
      <div class="qb-order">
        <button class="btn btn-ghost" type="button" data-qb-move="-1">↑</button>
        <button class="btn btn-ghost" type="button" data-qb-move="1">↓</button>
      </div>
    </li>`).join('');
    updateOrderControls(previewOrder);
    previewOrderStatus.textContent = '';
  }

  function updateEditedPreview(questions, reordered = false) {
    const previous = previewedWorksheet;
    const draft = worksheetSnapshot(questions);
    if (!reordered && sheetFields.every((name) => draft[name] === previous.draft[name])) return;
    pendingPdf?.abort();
    draftFeedback(preview, '');

    let { sheet, solutions } = previous;
    if (reordered) {
      sheet = makeSheet(questions, { ...draft, solutions: previewIncludesSolutions(draft, previous.variant) });
      solutions = sheet.querySelector(':scope > .qb-sheet-solutions');
      previewContent.replaceChildren(sheet);
      drawMath(sheet);
      watchPreviewLayout(sheet);
    } else {
      const header = sheet.querySelector('.qb-sheet-head');
      header.querySelector('h1').textContent = draft.title;
      applySheetHeading(header, draft.title);
    }

    sheet.querySelector(':scope > .qb-sheet-qr')?.remove();
    previewedWorksheet = { ...previous, questions, draft, sheet, solutions, qrs: new Map() };
    switchPreviewVariant(previous.requestedVariant || previous.variant, true);
  }

  function movePreviewQuestion(row, to) {
    if (!previewedWorksheet) return false;
    return moveOrderedQuestion(previewOrder, row, to, previewedWorksheet.questions, (questions) => {
      syncPickedOrder(questions);
      updateEditedPreview(questions, true);
    }, previewOrderStatus);
  }

  function showPrintForm() {
    cancelDrag();
    cancelQrPreview();
    pendingPdf?.abort();
    previewedWorksheet = null;
    draftFeedback(printForm, '');
    draftFeedback(preview, '');
    setFeedback(previewVariantStatus, '');
    if (!preview) return;
    if (previewPrintButton) previewPrintButton.disabled = false;
    preview.hidden = true;
    previewContent.replaceChildren();
    printForm.hidden = false;
    printDialog.removeAttribute('data-qb-previewing');
    printDialog.setAttribute('aria-labelledby', 'qb-print-title');
    printDialog.scrollTop = 0;
  }

  async function previewWorksheet(event) {
    event.preventDefault();
    const questions = parts.group(sheetQuestions()).flatMap(({ items }) => items);
    if (pendingQr || !questions.length || document.body.classList.contains('qb-printing')) return;
    const draft = worksheetSnapshot(questions);
    const sheet = makeSheet(questions, draft);
    const qrHash = printFields.studentQr?.checked ? studentHash : printFields.shareQr?.checked ? shareHash : '';
    if (qrHash && !(await appendWorksheetQr(sheet, draft, qrHash))) return;
    if (!preview) {
      printSheet(sheet);
      return;
    }
    const originalQr = sheet.querySelector(':scope > .qb-sheet-qr');
    const variant = qrHash === studentHash ? 'student' : draft.solutions && !qrHash ? 'teacher' : 'configured';
    previewedWorksheet = {
      questions, draft, sheet, variant,
      configuredHash: qrHash,
      solutions: sheet.querySelector(':scope > .qb-sheet-solutions'),
      qrs: new Map(qrHash ? [[qrHash, Promise.resolve(originalQr)]] : [])
    };
    if (previewVariants) {
      previewVariants.hidden = false;
      previewVariants.querySelector('[data-qb-preview-variant="configured"]').hidden = variant !== 'configured';
      selectPreviewVariant(variant);
    }
    fillPreviewEditor(previewedWorksheet);
    previewContent.replaceChildren(sheet);
    printForm.hidden = true;
    preview.hidden = false;
    printDialog.setAttribute('data-qb-previewing', '');
    printDialog.setAttribute('aria-labelledby', 'qb-preview-title');
    previewScroll.scrollTop = 0;
    preview.querySelector('h2').focus();
    drawMath(sheet);
    watchPreviewLayout(sheet);
  }

  async function exportWorksheet(mode) {
    if (!previewedWorksheet || pendingPdf) return;
    const worksheet = previewedWorksheet;
    const { questions, draft } = worksheet;
    const hash = previewQrHash(worksheet, mode);
    const documentTools = window.lmDocument;
    const footer = documentTools.footerOn(true) ? documentTools.footerInfo({ teacher: true }) : null;
    const run = new AbortController();
    pendingPdf = run;
    for (const button of pdfExportButtons) button.disabled = true;
    draftFeedback(preview, T.print.exportPreparing);
    try {
      const qr = hash ? await cachedWorksheetQr(worksheet, hash) : null;
      run.signal.throwIfAborted();
      if (hash && !qr) {
        draftFeedback(preview, T.print.exportQrTooLarge);
        return;
      }
      const moduleUrl = new URL('question-bank-pdf.js?v=10', new URL(root.dataset.questionBank, location.href));
      const { worksheetPdfFile, worksheetPdfPair } = await import(moduleUrl.href);
      run.signal.throwIfAborted();
      const names = {
        student: draftFilename(draft, 'phieu-hoc-sinh', 'pdf'),
        teacher: draftFilename(draft, 'phieu-giao-vien', 'pdf').replace(/\.pdf$/, lang === 'vi' ? ' + đáp án.pdf' : '.pdf')
      };
      const options = {
        sheet: makeSheet(questions, { ...draft, solutions: mode !== 'student' }),
        mode, qr: qr?.cloneNode(true), title: draft.title, layoutWorksheet, signal: run.signal,
        imageProxy: root.dataset.pdfImageProxy, footer,
        onStage: (stage) => {
          if (!run.signal.aborted) draftFeedback(preview, stage === 'questions' ? T.print.exportQuestions : T.print.exportAnswers);
        }
      };
      const pair = mode === 'pair';
      const file = pair ? await worksheetPdfPair({ ...options, names }) : await worksheetPdfFile(options);
      run.signal.throwIfAborted();
      downloadFile(file, pair ? draftFilename(draft, 'phieu-hai-ban', 'zip') : names[mode], preview);
      draftFeedback(preview, pair ? T.print.exportDone : T.print.exportPdfDone);
    } catch (error) {
      if (!run.signal.aborted) {
        console.error('Worksheet PDF export failed', error);
        draftFeedback(preview, T.print.exportError);
      }
    } finally {
      pendingPdf = null;
      for (const button of pdfExportButtons) button.disabled = false;
    }
  }

  async function exportWord() {
    if (!previewedWorksheet || wordButton.disabled || previewPrintButton.disabled) return;
    const { sheet, draft } = previewedWorksheet;
    const settings = window.lmDocument;
    const filename = draftFilename(draft, 'phieu', 'docx').slice(0, -5);
    wordButton.disabled = true;
    draftFeedback(preview, settings.text.wordBusy);
    try {
      const snapshot = sheet.cloneNode(true);
      const solutions = snapshot.querySelector(':scope > .qb-sheet-solutions');
      solutions?.remove();
      const sections = [[...snapshot.children]];
      if (solutions) sections.push([solutions]);
      await settings.downloadWord(sections, filename + (solutions && lang === 'vi' ? ' + đáp án' : ''), { imageProxy: root.dataset.pdfImageProxy, teacher: true });
      draftFeedback(preview, '');
    } catch (error) {
      console.error(error);
      draftFeedback(preview, settings.text.wordError);
    } finally {
      wordButton.disabled = false;
    }
  }

  async function printSheet(sheet) {
    if (!sheet || document.body.classList.contains('qb-printing')) return;
    sheet = sheet.cloneNode(true);
    printDialog.close();
    printButton.disabled = true;
    const previousTitle = document.title;
    document.title = sheet.querySelector('h1').textContent;
    document.body.append(sheet);
    document.body.classList.add('qb-printing');
    drawMath(sheet);
    const tools = window.lmDocument;
    await tools.printFooter(sheet, tools.footerOn(true) ? tools.footerInfo({ teacher: true }) : null);
    window.addEventListener('beforeprint', () => layoutWorksheet(sheet), { once: true });
    window.addEventListener('afterprint', () => {
      sheet.remove();
      document.body.classList.remove('qb-printing');
      document.title = previousTitle;
      printButton.disabled = false;
    }, { once: true });
    (window.lmPrint || window.print)();
  }

  function addPage() {
    const rows = reviewing ? [...picked].map((question) => ({ question, tags: question.tags })) : matching;
    const page = document.createDocumentFragment();
    for (const { question, tags } of rows.slice(shown, reviewing ? rows.length : shown + pageSize)) page.append(card(question, tags));
    shown += page.childElementCount;
    drawMath(page);
    results.append(page);
    more.hidden = shown >= rows.length;
    updateWorksheetControls();
  }

  function renderResults() {
    cancelDrag();
    results.classList.toggle('qb-gallery', selecting && !reviewing);
    shown = 0;
    results.replaceChildren();
    addPage();
  }

  function focusResults() {
    (results.querySelector('[data-qb-pick]') || grade).focus();
  }

  function listQuestions() {
    if (printDialog?.open) printDialog.close();
    if (suggestDialog?.open) suggestDialog.close();
    const lessons = new Set(filterValues(lesson));
    const types = new Set(filterValues(type));
    const levels = new Set(filterValues(level));
    matching = [];
    for (const question of bank.questions) {
      if (!acceptsSource(question) || (grade.value && String(question.grade) !== grade.value) || (types.size && !types.has(question.type))) continue;
      const tags = question.tags.filter((tag) => (!lessons.size || lessons.has(tag.lesson)) &&
        (!levels.size || tag.levels.some((key) => levels.has(key))));
      if (tags.length) matching.push({ question, tags });
    }
    reviewing = false;
    status.textContent = matching.length ? countLabel(matching.length) : T.empty;
    clear.disabled = !recent?.checked && !grade.value && !book?.value && !lessons.size && !types.size && !levels.size;
    multiFilters.forEach(summarize);
    renderResults();
  }

  function setLessonOptions(values) {
    syncBooks();
    const keys = new Set();
    for (const question of bank.questions) {
      if (acceptsSource(question) && (!grade.value || String(question.grade) === grade.value)) {
        for (const tag of question.tags) keys.add(tag.lesson);
      }
    }
    const items = [...keys].map((key) => [key, bank.lessons[key].title[lang]]);
    items.sort((a, b) => a[1].localeCompare(b[1], lang));
    setChoices(lesson, items);
    selectChoices(lesson, values);
  }

  // Shared links carry no filters. A new tab can reuse the recipient's current bank selection.
  function rememberFilters() {
    const query = new URLSearchParams();
    if (grade.value) query.set(grade.name, grade.value);
    if (recent?.checked) query.set(recent.name, recent.value);
    if (book?.value) query.set(book.name, book.value);
    for (const filter of multiFilters) {
      for (const value of filterValues(filter)) query.append(filter.name, value);
    }
    try {
      localStorage.setItem(filterKey, query.toString());
    } catch {
      // The recipient can still choose filters manually when storage is disabled.
    }
  }

  function readFilters() {
    let query = new URLSearchParams(location.search);
    const explicit = (recent && query.has(recent.name)) || (book && query.has(book.name)) || [grade, ...multiFilters].some(({ name }) => query.has(name));
    if (!explicit && location.hash.startsWith(templateHash)) {
      try {
        query = new URLSearchParams(localStorage.getItem(filterKey) || '');
      } catch {
        // Start with an unfiltered bank.
      }
    }
    if (recent) recent.checked = latestKeys.size > 0 && query.get(recent.name) === '1';
    grade.value = query.get(grade.name) || '';
    if (grade.selectedIndex < 0) grade.value = '';
    if (book) {
      book.value = query.get(book.name) || '';
      if (book.selectedIndex < 0) book.value = '';
    }
    for (const filter of [type, level]) selectChoices(filter, query.getAll(filter.name));
    setLessonOptions(query.getAll(lesson.name));
    if (explicit) rememberFilters();
    listQuestions();
  }

  function updateFilters() {
    const url = new URL(location.href);
    if (grade.value) url.searchParams.set(grade.name, grade.value);
    else url.searchParams.delete(grade.name);
    if (recent?.checked) url.searchParams.set(recent.name, recent.value);
    else if (recent) url.searchParams.delete(recent.name);
    if (book?.value) url.searchParams.set(book.name, book.value);
    else if (book) url.searchParams.delete(book.name);
    for (const filter of multiFilters) {
      url.searchParams.delete(filter.name);
      for (const value of filterValues(filter)) url.searchParams.append(filter.name, value);
    }
    history.replaceState(history.state, '', url);
    rememberFilters();
    listQuestions();
  }

  function syncSharedView() {
    const showStudent = studentView && location.hash.startsWith(studentHash);
    if (studentView) {
      const entering = showStudent && studentView.hidden;
      bankView.hidden = showStudent;
      studentView.hidden = !showStudent;
      if (entering) {
        if (printDialog?.open) printDialog.close();
        if (draftsDialog?.open) draftsDialog.close();
        if (quickDialog?.open) quickDialog.close();
        if (suggestDialog?.open) suggestDialog.close();
        studentView.querySelector('h1').focus();
      }
    }
    if (!bank) return;
    if (!location.hash.startsWith(templateHash)) dismissSharedTemplate();
    if (showStudent) {
      openStudentAnswers();
      return;
    }
    if (form.hidden) {
      readFilters();
      form.hidden = false;
    }
    if (sharedTemplate && location.hash.startsWith(templateHash)) openLinkedTemplate();
    else openSharedDraft();
  }

  async function loadBank() {
    retry.hidden = true;
    status.hidden = false;
    status.textContent = T.loading;
    if (studentStatus) {
      studentRetry.hidden = true;
      studentStatus.hidden = false;
      studentStatus.textContent = T.loading;
    }
    syncSharedView();
    try {
      const response = await fetch(root.dataset.questionBank);
      if (!response.ok) throw new Error(response.status);
      const data = await response.json();
      if (data.questionFiles) {
        const groups = await Promise.all(data.questionFiles.map(async (filename) => {
          const group = await fetch(new URL(filename, response.url));
          if (!group.ok) throw new Error(group.status);
          return group.json();
        }));
        data.questions = groups.flat();
      }
      bank = data;
      latestKeys = new Set(data.latestKeys || []);
      if (recent) recent.parentElement.hidden = !latestKeys.size;
    } catch {
      status.textContent = T.error;
      retry.hidden = false;
      if (studentStatus) {
        studentStatus.textContent = T.error;
        studentRetry.hidden = false;
      }
      return;
    }
    syncSharedView();
  }

  form.addEventListener('change', (event) => {
    if (event.target === grade || event.target === book || event.target === recent) setLessonOptions(filterValues(lesson));
    updateFilters();
  });
  clear.addEventListener('click', () => {
    form.reset();
    setLessonOptions([]);
    updateFilters();
    grade.focus();
  });
  document.addEventListener('click', (event) => {
    for (const { menu } of multiFilters) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    }
  });
  form.addEventListener('keydown', (event) => {
    const menu = event.target.closest('.qb-filter-menu[open]');
    if (event.key !== 'Escape' || !menu) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });
  more.addEventListener('click', addPage);
  retry.addEventListener('click', loadBank);
  studentRetry?.addEventListener('click', loadBank);
  galleryButton?.addEventListener('click', () => {
    selecting = !selecting;
    reviewing = false;
    renderResults();
  });
  reviewPicked?.addEventListener('click', () => {
    reviewing = !reviewing;
    renderResults();
    results.scrollIntoView({ block: 'start' });
  });
  clearPicked?.addEventListener('click', () => {
    if (picked.size && !window.confirm(lang === 'vi' ? 'Bỏ toàn bộ ' + picked.size + ' câu đã chọn khỏi phiếu?'
      : 'Remove all selected questions (' + picked.size + ') from the worksheet?')) return;
    picked.clear();
    configured = null;
    activeDraft = null;
    if (reviewing) {
      reviewing = false;
      renderResults();
    } else {
      cancelDrag();
      updateWorksheetControls();
    }
    focusResults();
  });
  printButton?.addEventListener('click', openPrint);
  tray?.querySelector('[data-qb-tray-create]').addEventListener('click', openPrint);
  if (tray && window.ResizeObserver) {
    new ResizeObserver(() => document.body.style.setProperty('--qb-tray-height', `${tray.offsetHeight}px`)).observe(tray);
  }
  if (suggestDialog) {
    suggestButton.addEventListener('click', () => openSuggestions());
    suggestForm.addEventListener('change', (event) => {
      if (event.target === suggestGrade) updateSuggestionChoices();
      else if (event.target === suggestTemplate) loadSuggestionTemplate();
      else if (event.target.name === 'suggestMode' || event.target.name === 'preset') updateSuggestionMode();
    });
    suggestCustom?.addEventListener('input', (event) => {
      clearTemplateConflict();
      setFeedback(templateFeedback, '');
      if (event.target.type !== 'number') return;
      dismissSharedTemplate();
      selectSuggestionTemplate('');
      updateCustomSuggestion();
    });
    templateForm?.addEventListener('submit', saveSuggestionTemplate);
    exportTemplateButton?.addEventListener('click', exportSuggestionTemplate);
    shareTemplateButton?.addEventListener('click', shareSuggestionTemplate);
    templateLinkUrl?.addEventListener('click', () => templateLinkUrl.select());
    sharedTemplate?.querySelector('[data-qb-template-filters]').addEventListener('click', () => {
      suggestDialog.close();
      if (suggestGrade.value && grade.value !== suggestGrade.value) {
        grade.value = suggestGrade.value;
        setLessonOptions(filterValues(lesson));
        updateFilters();
      }
      setFeedback(sharedDraftStatus, suggestionText('returnToTemplate', { name: sharedTemplateName.textContent }));
      grade.focus();
    });
    importTemplateButton?.addEventListener('click', () => templateFile.click());
    templateFile?.addEventListener('change', importSuggestionTemplate);
    templateConflict?.querySelector('[data-qb-suggest-template-keep]').addEventListener('click', () => {
      clearTemplateConflict();
      setFeedback(templateFeedback, '');
      importTemplateButton.focus();
    });
    templateConflict?.querySelector('[data-qb-suggest-template-replace]').addEventListener('click', () => {
      if (!pendingTemplateReplacement) return;
      const { template, reviewedRecord } = pendingTemplateReplacement;
      acceptImportedTemplate(template, reviewedRecord);
      if (templateConflict.hidden) importTemplateButton.focus();
    });
    suggestDialog.addEventListener('close', () => {
      if (suggestDialog.open) return;
      pendingTemplateFile = null;
      clearTemplateConflict();
      if (importTemplateButton) importTemplateButton.disabled = false;
    });
    window.addEventListener('storage', (event) => {
      if (!suggestDialog.open || (event.key !== null && !event.key.startsWith(templatePrefix))) return;
      const changedSelection = event.key === null || event.key === suggestTemplate?.value;
      refreshSuggestionTemplates(changedSelection ? '' : suggestTemplate?.value);
    });
    suggestForm.addEventListener('submit', useSuggestion);
    suggestForm.querySelector('[data-qb-suggest-close]').addEventListener('click', () => suggestDialog.close());
  }
  if (draftsDialog) {
    root.querySelector('[data-qb-open-drafts]').addEventListener('click', openDrafts);
    draftsDialog.querySelector('[data-qb-close-drafts]').addEventListener('click', () => draftsDialog.close());
    draftList.addEventListener('click', (event) => {
      const exporting = event.target.closest('[data-qb-export-draft]');
      const sharing = event.target.closest('[data-qb-share-draft]');
      const qr = event.target.closest('[data-qb-draft-qr]');
      const opening = event.target.closest('[data-qb-draft-id]');
      if (exporting) exportDraft(exporting.dataset.qbExportDraft);
      else if (sharing) shareDraft(sharing.dataset.qbShareDraft);
      else if (qr) downloadDraftQr(qr);
      else if (opening) restoreDraft(opening.dataset.qbDraftId);
    });
    importDraftButton?.addEventListener('click', () => draftFile.click());
    draftFile?.addEventListener('change', importDraft);
    for (const button of saveDraftButtons) button.addEventListener('click', saveDraft);
  }
  printDialog?.querySelector('[data-qb-print-cancel]').addEventListener('click', () => printDialog.close());
  printDialog?.addEventListener('close', () => { if (!printDialog.open) showPrintForm(); });
  printForm?.addEventListener('input', (event) => {
    cancelQrPreview();
    if (event.target === printFields.studentQr) updateStudentPrintOptions();
  });
  printForm?.addEventListener('submit', previewWorksheet);
  printForm?.querySelector('[data-qb-document-settings]').append(window.lmDocument.footerToggle(undefined, true), window.lmDocument.editor(() => {}));
  preview?.querySelector('.qb-preview-exports').append(window.lmDocument.footerToggle(undefined, true));
  preview?.querySelector('[data-qb-preview-back]').addEventListener('click', () => {
    showPrintForm();
    printFields.namedItem('title').focus();
  });
  previewPrintButton?.addEventListener('click', () => printSheet(previewContent.firstElementChild));
  wordButton?.addEventListener('click', exportWord);
  for (const button of previewVariantButtons) {
    button.addEventListener('click', () => switchPreviewVariant(button.dataset.qbPreviewVariant));
  }
  for (const button of pdfExportButtons) {
    button.addEventListener('click', () => exportWorksheet(button.dataset.qbExportPdf || 'pair'));
  }
  previewEditor?.addEventListener('input', (event) => {
    const name = event.target.dataset.qbPreviewField;
    if (!name || !previewedWorksheet) return;
    printFields.namedItem(name).value = event.target.value;
    updateEditedPreview(previewedWorksheet.questions);
  });
  previewEditor?.addEventListener('change', (event) => {
    const name = event.target.dataset.qbPreviewField;
    if (name && previewedWorksheet && !event.target.value.trim()) {
      event.target.value = printFields.namedItem(name).value = previewedWorksheet.draft[name];
    }
  });
  previewEditor?.addEventListener('toggle', () => {
    if (!previewEditor.open && drag?.list === previewOrder) cancelDrag();
  });
  previewOrder?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-qb-move]');
    if (button) moveWithButton(previewOrder, button.closest('[data-qb-order-item]'), button, movePreviewQuestion);
  });
  window.addEventListener('popstate', () => {
    if (bank && !form.hidden && !location.hash.startsWith(studentHash)) readFilters();
  });
  window.addEventListener('hashchange', syncSharedView);
  function renderOpenedDetails(event) {
    if (event.target.open && event.target.matches('.qb-solution, .qb-review-details')) drawMath(event.target);
  }
  results.addEventListener('toggle', renderOpenedDetails, true);
  quickBody?.addEventListener('toggle', renderOpenedDetails, true);
  quickDialog?.addEventListener('close', () => { if (!quickDialog.open) quickBody.replaceChildren(); });
  if (dragHint) {
    const cancelPointer = (event) => { if (drag?.pointerId === event.pointerId) cancelDrag(); };
    function bindDrag(list, move, scrollElement, horizontal = false) {
      if (!list) return;
      list.addEventListener('pointerdown', (event) => startDrag(event, list, move, scrollElement, horizontal));
      list.addEventListener('pointermove', moveDrag);
      list.addEventListener('pointerup', dropDrag);
      list.addEventListener('pointercancel', cancelPointer);
      list.addEventListener('lostpointercapture', cancelPointer);
    }
    bindDrag(results, moveQuestion);
    bindDrag(previewOrder, movePreviewQuestion, previewOrder);
    bindDrag(trayList, moveTrayQuestion, trayList, true);
    window.addEventListener('blur', cancelDrag);
    document.addEventListener('keydown', (event) => {
      if (drag && event.key === 'Escape') {
        event.preventDefault();
        cancelDrag();
      }
    });
  }
  loadBank();
})();
