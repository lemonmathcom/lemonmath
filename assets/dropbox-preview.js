(() => {
  'use strict';

  const panel = document.getElementById('dropbox-preview');
  if (!panel) return;

  const assetRoot = new URL('dropbox-previews/', document.currentScript.src);
  const title = panel.querySelector('h2');
  const closeButton = panel.querySelector('.dropbox-preview-close');
  const scroller = panel.querySelector('.dropbox-preview-body');
  const img = panel.querySelector('img');
  const error = panel.querySelector('.dropbox-preview-error');
  const count = panel.querySelector('.dropbox-preview-count');
  const download = panel.querySelector('.dropbox-preview-download');
  const previous = panel.querySelector('[data-step="-1"]');
  const next = panel.querySelector('[data-step="1"]');
  const entries = document.querySelectorAll('[data-dropbox-preview]');
  let active;
  let hovered;
  let openTimer;
  let closeTimer;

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

  function showPage(index) {
    active.index = index;
    const { file, width, height } = active.pages[index];
    const label = `${panel.dataset.pageLabel} ${index + 1}`;
    error.hidden = true;
    img.hidden = false;
    img.width = width;
    img.height = height;
    img.alt = `${label} · ${title.textContent}`;
    img.src = new URL(file, assetRoot).href;
    scroller.scrollTop = 0;
    count.textContent = `${label} / ${active.pages.length}`;
    previous.disabled = index === 0;
    next.disabled = index === active.pages.length - 1;
    previous.hidden = next.hidden = active.pages.length === 1;
  }

  function dismiss(restoreFocus = false) {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    if (!active) return;
    const { trigger } = active;
    const focusWasInside = panel.contains(document.activeElement);
    active = undefined;
    trigger.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    img.removeAttribute('src');
    if (restoreFocus && focusWasInside) trigger.focus({ preventScroll: true });
  }

  function reveal(entry, mode) {
    clearTimeout(closeTimer);
    if (active?.trigger !== entry.trigger) {
      dismiss();
      active = { ...entry, mode, index: 0 };
      entry.trigger.setAttribute('aria-expanded', 'true');
      title.textContent = entry.link.textContent;
      download.href = entry.link.href;
      showPage(0);
    }
    active.mode = mode;
    panel.dataset.mode = mode;
    panel.hidden = false;
    if (mode === 'hover') position();
    else closeButton.focus({ preventScroll: true });
  }

  function scheduleClose() {
    clearTimeout(closeTimer);
    if (active?.mode === 'hover' && hovered !== active.trigger) {
      closeTimer = setTimeout(() => {
        if (!panel.matches(':hover') && !panel.contains(document.activeElement)) dismiss();
      }, 240);
    }
  }

  entries.forEach((row) => {
    const trigger = row.querySelector('.dropbox-preview-trigger');
    const link = row.querySelector('a');
    const entry = { trigger, link, pages: JSON.parse(row.dataset.dropboxPreview) };
    trigger.hidden = false;
    trigger.addEventListener('click', () => {
      if (active?.trigger === trigger && active.mode === 'button') dismiss(true);
      else {
        clearTimeout(openTimer);
        reveal(entry, 'button');
      }
    });
    for (const target of [link, trigger]) {
      target.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse' || active?.mode === 'button' || panel.contains(document.activeElement)) return;
        hovered = trigger;
        clearTimeout(openTimer);
        clearTimeout(closeTimer);
        if (active?.trigger !== trigger) {
          openTimer = setTimeout(() => reveal(entry, 'hover'), 300);
        }
      });
      target.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'mouse') return;
        if (hovered === trigger) hovered = undefined;
        clearTimeout(openTimer);
        scheduleClose();
      });
    }
  });

  panel.addEventListener('pointerenter', () => {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
  });
  panel.addEventListener('pointerleave', scheduleClose);
  panel.addEventListener('focusout', (event) => {
    if (active && !panel.contains(event.relatedTarget) && event.relatedTarget !== active.trigger) dismiss();
  });
  closeButton.addEventListener('click', () => dismiss(true));
  img.addEventListener('error', () => {
    if (!active) return;
    img.hidden = true;
    error.hidden = false;
  });
  for (const button of [previous, next]) {
    button.addEventListener('click', () => {
      const index = active.index + Number(button.dataset.step);
      if (document.activeElement === button && (index === 0 || index === active.pages.length - 1)) {
        scroller.focus({ preventScroll: true });
      }
      showPage(index);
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
  });
  window.addEventListener('scroll', () => {
    if (active?.mode === 'hover' && !panel.contains(document.activeElement)) dismiss();
  }, { passive: true });
})();
