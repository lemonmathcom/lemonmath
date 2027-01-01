// Document viewer of the library pages (10/12/2026, chủ dự án yêu cầu; markup in tools/library-pdf-preview.js).
// Mouse resting on a document link → small quick preview beside it, scrollable with the wheel.
// Click / tap on a link that downloads a file → the whole document in a window, with the download button inside.
// Word files are shown through a PDF made in advance (.github/workflows/xem-truoc-word.yml).
(() => {
  'use strict';

  const panel = document.getElementById('dropbox-preview');
  if (!panel) return;

  const assetRoot = new URL('.', document.currentScript.src);
  const backdrop = document.querySelector('.dropbox-preview-backdrop');
  const title = panel.querySelector('h2');
  const closeButton = panel.querySelector('.dropbox-preview-close');
  const scroller = panel.querySelector('.dropbox-pdf-scroll');
  const status = panel.querySelector('.dropbox-preview-status');
  const count = panel.querySelector('.dropbox-preview-count');
  const download = panel.querySelector('.dropbox-preview-download');
  const previous = panel.querySelector('[data-step="-1"]');
  const next = panel.querySelector('[data-step="1"]');
  const HOVER_DELAY = 350;
  let active;          // { entry, mode: 'hover' | 'full', reader }
  let hovered;         // entry under the mouse
  let openTimer;
  let closeTimer;
  let readerModule;
  let pushedState = false;
  let lastFocus;
  let pointer = { x: -1, y: -1 };
  let hoverBlockedAt;  // after the window closes, the link under the cursor must not pop up again until it moves

  // ---------------------------------------------------------------- rows
  function downloadUrl(row, fileLink, id, kind) {
    const href = new URL(row.dataset.previewUrl || fileLink.href, document.baseURI);
    // the archive host has no rule that turns a PDF link into a download: send it through our endpoint instead
    if (kind === 'PDF' && (href.hostname === 'kho-goc.lemonmath.com' || href.pathname.startsWith('/api/dropbox-preview/'))) {
      const own = new URL('/api/dropbox-preview/' + id.split('/').map(encodeURIComponent).join('/'), document.baseURI);
      own.searchParams.set('download', '1');
      return own.href;
    }
    return href.href;
  }

  const bound = new WeakSet();
  function bind(row) {
    if (bound.has(row)) return;
    bound.add(row);
    // a single link can be its own row (download buttons all over the site, assets/doc-open.js, 01/01/2027)
    const self = row.matches('a') ? row : null;
    const hoverLink = self || row.querySelector('[data-preview-hover]') || row.querySelector('a');
    if (!hoverLink) return;
    const openLinks = self ? [self] : [...row.querySelectorAll('[data-preview-open]')];
    const fileLink = self || row.querySelector('[data-preview-download]') || openLinks[0] || hoverLink;
    const kind = row.dataset.previewKind || 'PDF';
    const id = row.dataset.dropboxPreview;
    const href = new URL(row.dataset.previewUrl || fileLink.href, document.baseURI);
    const entry = {
      row, id, kind, size: row.dataset.previewSize || '',
      title: row.dataset.previewTitle || hoverLink.textContent.trim(),
      url: downloadUrl(row, fileLink, id, kind),
      name: decodeURIComponent(href.pathname.split('/').pop() || ''),
      version: fileLink.dataset.previewVersion || href.searchParams.get('v'),
      online: row.dataset.previewOnline || ''
    };
    if (!('previewNoHover' in row.dataset)) for (const target of new Set([hoverLink, fileLink, ...openLinks])) {
      target.addEventListener('pointerenter', (event) => {
        if (hoverBlockedAt && Math.hypot(event.clientX - hoverBlockedAt.x, event.clientY - hoverBlockedAt.y) > 6) hoverBlockedAt = undefined;
        if (event.pointerType !== 'mouse' || active?.mode === 'full' || hoverBlockedAt) return;
        hovered = entry;
        clearTimeout(openTimer);
        clearTimeout(closeTimer);
        if (active?.entry !== entry) openTimer = setTimeout(() => reveal(entry, 'hover', target), HOVER_DELAY);
      });
      target.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'mouse') return;
        if (hovered === entry) hovered = undefined;
        clearTimeout(openTimer);
        scheduleClose();
      });
    }
    for (const link of openLinks) {
      link.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        lastFocus = link;
        reveal(entry, 'full', link);
      });
    }
  }

  document.querySelectorAll('[data-dropbox-preview]').forEach(bind);
  document.addEventListener('library:preview', event => {
    if (event.target.matches('[data-dropbox-preview]')) bind(event.target);
  });

  // ---------------------------------------------------------------- panel
  function position(anchor) {
    const link = anchor.getBoundingClientRect();
    const { width, height } = panel.getBoundingClientRect();
    const gap = 10;
    const viewport = document.documentElement;
    const right = link.right + gap;
    const left = link.left - width - gap;
    let x = right + width <= viewport.clientWidth - gap ? right : left;
    let y = link.top - 40;
    if (x < gap) {
      x = link.left;
      const above = link.top - height - gap;
      const below = link.bottom + gap;
      y = below + height <= viewport.clientHeight - gap || above < gap ? below : above;
    }
    panel.style.setProperty('--preview-left', `${Math.max(gap, Math.min(x, viewport.clientWidth - width - gap))}px`);
    panel.style.setProperty('--preview-top', `${Math.max(gap, Math.min(y, viewport.clientHeight - height - gap))}px`);
  }

  function showPageNumber(number, total) {
    count.textContent = `${panel.dataset.pageLabel} ${number} / ${total}`;
    previous.disabled = number === 1;
    next.disabled = number === total;
  }

  const online = panel.querySelector('.dropbox-preview-online');
  online?.addEventListener('click', (event) => {
    const target = online.getAttribute('href') || '';
    if (!target.startsWith('#')) return;
    event.preventDefault();
    dismiss();
    const place = document.querySelector(target);
    if (place) {
      if (place.tagName === 'DETAILS') place.open = true;
      place.scrollIntoView({ behavior: 'smooth', block: 'start' });
      place.querySelector('summary, button, a')?.focus({ preventScroll: true });
    }
  });

  function setDownload(entry) {
    if (online) {
      online.hidden = !entry.online;
      if (entry.online) online.href = entry.online; else online.removeAttribute('href');
    }
    download.href = entry.url;
    if (entry.name) download.setAttribute('download', entry.name);
    else download.removeAttribute('download');
    download.textContent = '⬇ ' + [panel.dataset.download, entry.kind, entry.size].filter(Boolean).join(' · ');
  }

  // PDF.js styles are only needed once a preview opens. Keep site overrides last.
  let viewerStyles;
  function loadViewerStyles() {
    if (!viewerStyles) viewerStyles = new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = new URL('vendor/pdfjs/web/pdf_viewer.css', assetRoot).href;
      link.onload = resolve;
      link.onerror = () => {
        link.remove();
        viewerStyles = undefined;
        reject(new Error('PDF stylesheet unavailable'));
      };
      const custom = document.querySelector('link[href$="dropbox-pdf-preview.css"]');
      document.head.insertBefore(link, custom);
    });
    return viewerStyles;
  }

  async function loadReader(state) {
    scroller.scrollTop = 0;
    status.textContent = panel.dataset.loading;
    status.hidden = false;
    count.textContent = '';
    previous.disabled = next.disabled = true;
    const update = (page, total) => {
      if (active === state) showPageNumber(page, total);
    };
    try {
      readerModule ||= import(new URL('dropbox-pdf-viewer.mjs', assetRoot)).catch((error) => {
        readerModule = undefined;
        throw error;
      });
      const [{ openPdf }] = await Promise.all([readerModule, loadViewerStyles()]);
      if (active !== state) return;
      state.reader = openPdf(scroller, state.entry.id, state.entry.version, update);
      await state.reader.ready;
      if (active === state) status.hidden = true;
    } catch {
      if (active === state) {
        status.textContent = panel.dataset.error;
        panel.dataset.failed = '';
      }
    }
  }

  function setMode(mode, anchor) {
    active.mode = mode;
    panel.dataset.mode = mode;
    const full = mode === 'full';
    panel.setAttribute('role', full ? 'dialog' : 'region');
    if (full) panel.setAttribute('aria-modal', 'true');
    else panel.removeAttribute('aria-modal');
    if (backdrop) backdrop.hidden = !full;
    document.documentElement.classList.toggle('lm-viewer-open', full);
    panel.hidden = false;
    if (full) {
      panel.style.removeProperty('--preview-left');
      panel.style.removeProperty('--preview-top');
      if (!pushedState) {
        history.pushState({ lmViewer: true }, '');
        pushedState = true;
      }
      closeButton.focus({ preventScroll: true });
      active.reader?.fit();
    } else {
      position(anchor || active.entry.row);
    }
  }

  function reveal(entry, mode, anchor) {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    if (active?.entry !== entry) {
      dismiss();
      active = { entry };
      delete panel.dataset.failed;
      title.textContent = entry.title;
      setDownload(entry);
      setMode(mode, anchor);
      loadReader(active);
    } else {
      setMode(mode, anchor);
    }
  }

  function dismiss(restoreFocus = false) {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    if (!active) return;
    const wasFull = active.mode === 'full';
    active.reader?.destroy();
    active = undefined;
    panel.hidden = true;
    if (backdrop) backdrop.hidden = true;
    document.documentElement.classList.remove('lm-viewer-open');
    if (wasFull) hoverBlockedAt = { ...pointer };
    if (wasFull && pushedState) {
      pushedState = false;
      history.back();
    }
    if (restoreFocus && lastFocus) lastFocus.focus({ preventScroll: true });
  }

  function scheduleClose() {
    clearTimeout(closeTimer);
    if (active?.mode === 'hover' && hovered !== active.entry) {
      closeTimer = setTimeout(() => {
        if (active?.mode === 'hover' && !panel.matches(':hover') && !panel.contains(document.activeElement)) dismiss();
      }, 260);
    }
  }

  // ---------------------------------------------------------------- events
  document.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    pointer = { x: event.clientX, y: event.clientY };
    if (hoverBlockedAt && Math.hypot(pointer.x - hoverBlockedAt.x, pointer.y - hoverBlockedAt.y) > 6) hoverBlockedAt = undefined;
  }, { passive: true });
  panel.addEventListener('pointerenter', () => {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
  });
  panel.addEventListener('pointerleave', scheduleClose);
  // a click on the quick preview opens the whole document
  panel.addEventListener('click', (event) => {
    if (active?.mode !== 'hover' || event.target.closest('button, a')) return;
    lastFocus = undefined;
    setMode('full');
  });
  closeButton.addEventListener('click', () => dismiss(true));
  backdrop?.addEventListener('click', () => dismiss(true));
  for (const button of [previous, next]) {
    button.addEventListener('click', () => active?.reader?.step(Number(button.dataset.step)));
  }
  for (const button of panel.querySelectorAll('[data-zoom]')) {
    button.addEventListener('click', () => active?.reader?.zoom(Number(button.dataset.zoom)));
  }
  window.addEventListener('popstate', () => {
    if (pushedState) {
      pushedState = false;
      if (active?.mode === 'full') dismiss(true);
    }
  });
  document.addEventListener('keydown', (event) => {
    if (!active || event.defaultPrevented) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dismiss(true);
    } else if (active.mode === 'full' && event.key === 'Tab') {
      // keep the keyboard inside the window
      const items = [...panel.querySelectorAll('button:not(:disabled), a[href], [tabindex="0"]')].filter((el) => el.offsetParent);
      const first = items[0], last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', () => {
    if (active?.mode === 'hover') dismiss();
  });
  window.addEventListener('scroll', () => {
    if (active?.mode === 'hover' && !panel.matches(':hover')) dismiss();
  }, { passive: true });
})();
