(function () {
  'use strict';
  const sheet = document.querySelector('.ws-sheet');
  const button = document.querySelector('[data-ws-word]');
  const status = document.querySelector('[data-ws-feedback]');
  const tools = window.lmDocument;
  const print = document.querySelector('[data-ws-print]');
  print.after(tools.footerToggle());
  print.addEventListener('click', async () => {
    await Promise.all([document.fonts?.ready, tools.pageFooterReady()]);
    // lmPrint (assets/site.js) loads the lazy pictures first, so no figure prints as an empty box
    (window.lmPrint || window.print)();
  });
  const oldHeading = sheet.querySelector('.ws-head');
  const title = sheet.querySelector('h1');
  const kind = sheet.matches('.ws-paper, .ws-exam') ? 'test' : 'worksheet';
  const update = (settings) => {
    tools.applyHeader(sheet, settings, { kind, title: title.textContent, subtitle: oldHeading.querySelector('.ws-where').textContent, duration: sheet.dataset.examDuration });
    const count = sheet.querySelector('.lm-doc-page-count');
    if (count) count.remove();
  };
  document.querySelector('[data-ws-settings]').append(tools.editor(update));
  update(tools.settings());
  oldHeading.hidden = true;
  title.hidden = true;
  tools.removeSiteLinks(sheet);
  button.hidden = false;
  button.addEventListener('click', async () => {
    button.disabled = true;
    status.textContent = tools.text.wordBusy;
    status.hidden = false;
    try {
      const snapshot = sheet.cloneNode(true);
      const key = snapshot.querySelector(':scope > .ws-keys');
      key?.remove();
      const sections = [[...snapshot.children]];
      if (key) sections.push([key]);
      const filename = document.title.normalize('NFD').replace(/\p{M}/gu, '').replace(/[đĐ]/g, 'd')
        .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 72);
      await tools.downloadWord(sections, (filename || 'worksheet') + (key && document.documentElement.lang === 'vi' ? ' + đáp án' : ''), { exam: kind === 'test', credit: document.body.dataset.docCredit });
      status.hidden = true;
    } catch (error) {
      console.error(error);
      status.textContent = tools.text.wordError;
    } finally { button.disabled = false; }
  });
})();
