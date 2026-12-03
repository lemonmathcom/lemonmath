(function () {
  'use strict';
  const sheet = document.querySelector('.ws-sheet');
  const button = document.querySelector('[data-ws-word]');
  const status = document.querySelector('[data-ws-feedback]');
  const tools = window.lmDocument;
  const update = (settings) => tools.applyHeader(sheet, settings);
  document.querySelector('[data-ws-settings]').append(tools.editor(update));
  update(tools.settings());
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
      await tools.downloadWord(sections, filename || 'worksheet');
      status.hidden = true;
    } catch (error) {
      console.error(error);
      status.textContent = tools.text.wordError;
    } finally { button.disabled = false; }
  });
})();
