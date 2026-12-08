(() => {
  'use strict';

  const panel = document.getElementById('dropbox-preview');
  if (!panel) return;

  const assetRoot = new URL('.', document.currentScript.src);
  const title = panel.querySelector('h2');
  const closeButton = panel.querySelector('.dropbox-preview-close');
  const scroller = panel.querySelector('.dropbox-pdf-scroll');
  const status = panel.querySelector('.dropbox-preview-status');
  const count = panel.querySelector('.dropbox-preview-count');
  const download = panel.querySelector('.dropbox-preview-download');
  const previous = panel.querySelector('[data-step="-1"]');
  const next = panel.querySelector('[data-step="1"]');
  let active;
  let hovered;
  let openTimer;
  let closeTimer;
  let readerModule;

  function position() {
    const link = active.link.getBoundingClientRect();
    const { width, height } = panel.getBoundingClientRect();
    const gap = 8;
    const viewport = document.documentElement;
    const right = link.right + gap;
    const left = link.left - width - gap;
    const side = right + width <= viewport.clientWidth - gap ? right : left;
    let x = side;
    let y = link.top;
    if (side < gap) {
      x = link.left;
      const above = link.top - height - gap;
      const below = link.bottom + gap;
      y = below + height <= viewport.clientHeight - gap || above < gap ? below : above;
    }
    panel.style.setProperty('--preview-left', `${Math.max(gap, Math.min(x, viewport.clientWidth - width - gap))}px`);
    panel.style.setProperty('--preview-top', `${Math.max(gap, Math.min(y, viewport.clientHeight - height - gap))}px`);
  }

  function center() {
    const viewport = window.visualViewport;
    const width = viewport?.width ?? document.documentElement.clientWidth;
    const height = viewport?.height ?? document.documentElement.clientHeight;
    panel.style.setProperty('--preview-viewport-width', width + 'px');
    panel.style.setProperty('--preview-viewport-height', height + 'px');
    panel.style.setProperty('--preview-center-x', ((viewport?.offsetLeft ?? 0) + width / 2) + 'px');
    panel.style.setProperty('--preview-center-y', ((viewport?.offsetTop ?? 0) + height / 2) + 'px');
  }

  function showPageNumber(number, total) {
    count.textContent = `${panel.dataset.pageLabel} ${number} / ${total}`;
    previous.disabled = number === 1;
    next.disabled = number === total;
  }

  function dismiss(restoreFocus = false) {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    if (!active) return;
    const { trigger, reader } = active;
    const focusWasInside = panel.contains(document.activeElement);
    active = undefined;
    reader?.destroy();
    trigger.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    if (restoreFocus && focusWasInside) trigger.focus({ preventScroll: true });
  }

  async function loadReader(entry) {
    scroller.scrollTop = 0;
    status.textContent = panel.dataset.loading;
    status.hidden = false;
    count.textContent = '';
    previous.disabled = next.disabled = true;
    const update = (page, total) => {
      if (active === entry) showPageNumber(page, total);
    };
    try {
      readerModule ||= import(new URL('dropbox-pdf-viewer.mjs', assetRoot))
        .catch((error) => {
          readerModule = undefined;
          throw error;
        });
      const { openPdf } = await readerModule;
      if (active !== entry) return;
      entry.reader = openPdf(scroller, entry.file, entry.version, update);
      await entry.reader.ready;
      if (active === entry) status.hidden = true;
    } catch {
      if (active === entry) status.textContent = panel.dataset.error;
    }
  }

  function reveal(entry, mode) {
    clearTimeout(closeTimer);
    const switched = active?.trigger !== entry.trigger;
    if (switched) {
      dismiss();
      active = { ...entry };
      entry.trigger.setAttribute('aria-expanded', 'true');
      title.textContent = entry.title;
      download.href = entry.url;
    }
    active.mode = mode;
    panel.dataset.mode = mode;
    panel.hidden = false;
    if (mode === 'hover') position();
    else {
      center();
      closeButton.focus({ preventScroll: true });
    }
    if (switched) loadReader(active);
  }

  function scheduleClose() {
    clearTimeout(closeTimer);
    if (active?.mode === 'hover' && hovered !== active.trigger) {
      closeTimer = setTimeout(() => {
        if (!panel.matches(':hover') && !panel.contains(document.activeElement)) dismiss();
      }, 240);
    }
  }

  for (const row of document.querySelectorAll('[data-dropbox-preview]')) {
    const trigger = row.querySelector('.dropbox-preview-trigger');
    const link = row.querySelector('[data-preview-hover]') || row.querySelector('a');
    const fileLink = row.querySelector('[data-preview-download]') || link;
    const url = new URL(row.dataset.previewUrl || fileLink.href, document.baseURI);
    url.searchParams.delete('download');
    const entry = {
      trigger, link, url: url.href, title: row.dataset.previewTitle || link.textContent,
      file: row.dataset.dropboxPreview, version: fileLink.dataset.previewVersion || url.searchParams.get('v')
    };
    trigger.hidden = false;
    trigger.addEventListener('click', () => {
      if (active?.trigger === trigger && active.mode === 'button') dismiss(true);
      else {
        clearTimeout(openTimer);
        reveal(entry, 'button');
      }
    });
    for (const target of new Set([link, fileLink, trigger])) {
      target.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse' || active?.mode === 'button' || panel.contains(document.activeElement)) return;
        hovered = trigger;
        clearTimeout(openTimer);
        clearTimeout(closeTimer);
        if (active?.trigger !== trigger) openTimer = setTimeout(() => reveal(entry, 'hover'), 300);
      });
      target.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'mouse') return;
        if (hovered === trigger) hovered = undefined;
        clearTimeout(openTimer);
        scheduleClose();
      });
    }
  }

  panel.addEventListener('pointerenter', () => {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
  });
  panel.addEventListener('pointerleave', scheduleClose);
  panel.addEventListener('focusout', (event) => {
    if (active && !panel.contains(event.relatedTarget) && event.relatedTarget !== active.trigger) dismiss();
  });
  closeButton.addEventListener('click', () => dismiss(true));
  for (const button of [previous, next]) {
    button.addEventListener('click', () => {
      scroller.focus({ preventScroll: true });
      active?.reader?.step(Number(button.dataset.step));
    });
  }
  document.addEventListener('pointerdown', (event) => {
    if (active && !panel.contains(event.target) && !active.trigger.contains(event.target)) dismiss();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || (!active && hovered === undefined) || event.defaultPrevented) return;
    event.preventDefault();
    dismiss(true);
  });
  window.addEventListener('resize', () => {
    if (active?.mode === 'hover') position();
    else if (active?.mode === 'button') center();
  });
  for (const change of ['resize', 'scroll']) {
    window.visualViewport?.addEventListener(change, () => {
      if (active?.mode === 'button') center();
    }, { passive: true });
  }
  window.addEventListener('scroll', () => {
    if (active?.mode === 'hover' && !panel.contains(document.activeElement)) dismiss();
  }, { passive: true });
})();
