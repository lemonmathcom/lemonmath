import * as pdfjs from './vendor/pdfjs/build/pdf.mjs';
import { EventBus, PDFLinkService, PDFViewer } from './vendor/pdfjs/web/pdf_viewer.mjs';

const vendor = new URL('./vendor/pdfjs/', import.meta.url);
pdfjs.GlobalWorkerOptions.workerSrc = new URL('build/pdf.worker.mjs', vendor).href;

export function openPdf(container, filename, version, update) {
  const listeners = new AbortController();
  const eventBus = new EventBus();
  const linkService = new PDFLinkService({ eventBus });
  const viewer = new PDFViewer({
    container,
    eventBus,
    linkService,
    abortSignal: listeners.signal,
    annotationMode: pdfjs.AnnotationMode.DISABLE,
    annotationEditorMode: pdfjs.AnnotationEditorType.DISABLE,
    maxCanvasPixels: 8000000
  });
  linkService.setViewer(viewer);

  const options = { signal: listeners.signal };
  let fitted = true;   // page width until the reader zooms; the window changes size between quick and full view
  eventBus.on('pagesinit', () => {
    viewer.currentScaleValue = 'page-width';
    update(1, viewer.pagesCount);
  }, options);
  eventBus.on('pagechanging', ({ pageNumber }) => update(pageNumber, viewer.pagesCount), options);
  const resize = new ResizeObserver(() => {
    if (viewer.pagesCount && fitted) viewer.currentScaleValue = 'page-width';
  });
  resize.observe(container);

  // a file of the site itself (starts with "/", 01/01/2027): open it where it is
  const url = filename.startsWith('/') ? new URL(filename, location.href)
    : new URL('/api/dropbox-preview/' + filename.split('/').map(encodeURIComponent).join('/'), import.meta.url);
  if (version) url.searchParams.set('v', version);
  const task = pdfjs.getDocument({
    url: url.href,
    disableAutoFetch: true,
    disableStream: true,
    rangeChunkSize: 524288,
    enableXfa: false,
    cMapUrl: new URL('cmaps/', vendor).href,
    cMapPacked: true,
    standardFontDataUrl: new URL('standard_fonts/', vendor).href,
    wasmUrl: new URL('wasm/', vendor).href,
    iccUrl: new URL('iccs/', vendor).href,
  });
  let pending;
  const firstRendered = new Promise((resolve, reject) => {
    pending = resolve;
    eventBus.on('pagerendered', ({ error }) => {
      if (error) reject(error);
      else resolve();
    }, options);
  });
  const ready = task.promise.then((pdf) => {
    if (listeners.signal.aborted) return;
    viewer.setDocument(pdf);
    linkService.setDocument(pdf);
    return firstRendered;
  });
  return {
    ready,
    step(direction) {
      if (viewer.pagesCount) viewer.currentPageNumber += direction;
    },
    zoom(direction) {
      if (!viewer.pagesCount) return;
      fitted = false;
      viewer.currentScale = Math.min(4, Math.max(0.4, viewer.currentScale * (direction > 0 ? 1.25 : 0.8)));
    },
    fit() {
      fitted = true;
      if (viewer.pagesCount) viewer.currentScaleValue = 'page-width';
    },
    destroy() {
      listeners.abort();
      resize.disconnect();
      viewer.setDocument(null);
      linkService.setDocument(null);
      pending();
      task.destroy().catch(() => {});
    }
  };
}
