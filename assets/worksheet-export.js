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
      // named after the sheet's own title, with its accents (25/12/2026)
      const filename = tools.fileName(title.textContent);
      await tools.downloadWord(sections, (filename || (document.documentElement.lang === 'vi' ? 'Phiếu bài tập' : 'Worksheet')) + (key && document.documentElement.lang === 'vi' ? ' + đáp án' : ''), { exam: kind === 'test', credit: document.body.dataset.docCredit });
      status.hidden = true;
    } catch (error) {
      console.error(error);
      status.textContent = tools.text.wordError;
    } finally { button.disabled = false; }
  });
})();
