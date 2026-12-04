'use strict';

const PDF_PREVIEW_STYLES = ['assets/vendor/pdfjs/web/pdf_viewer.css', 'assets/dropbox-pdf-preview.css'];
const PDF_PREVIEW_SCRIPT = 'assets/dropbox-pdf-preview.js';

function previewButton(lang, solutions = false) {
  const label = lang === 'vi'
    ? (solutions ? 'Xem nhanh lời giải' : 'Xem nhanh')
    : (solutions ? 'Preview solutions' : 'Quick preview');
  return `<button type="button" class="dropbox-preview-trigger" aria-controls="dropbox-preview" aria-expanded="false" hidden>${label}</button>`;
}

function renderPreviewPanel(lang) {
  const vi = lang === 'vi';
  return `<section id="dropbox-preview" class="dropbox-preview" aria-labelledby="dropbox-preview-title" hidden
    data-page-label="${vi ? 'Trang' : 'Page'}"
    data-loading="${vi ? 'Đang mở tài liệu…' : 'Opening document…'}"
    data-error="${vi ? 'Không tải được bản xem nhanh. Bạn có thể mở PDF bên dưới.' : 'The preview could not load. You can open the PDF below.'}">
    <div class="dropbox-preview-header">
      <h2 id="dropbox-preview-title" lang="vi"></h2>
      <button type="button" class="dropbox-preview-close" aria-label="${vi ? 'Đóng xem nhanh' : 'Close quick preview'}">×</button>
    </div>
    <div class="dropbox-preview-body">
      <div class="dropbox-pdf-scroll" tabindex="0" role="region" aria-label="${vi ? 'Các trang PDF' : 'PDF pages'}">
        <div class="pdfViewer"></div>
      </div>
      <p role="status" class="dropbox-preview-status" hidden></p>
    </div>
    <div class="dropbox-preview-controls">
      <div class="dropbox-preview-pages">
        <button type="button" data-step="-1" aria-label="${vi ? 'Trang trước' : 'Previous page'}">‹</button>
        <span class="dropbox-preview-count" aria-live="polite"></span>
        <button type="button" data-step="1" aria-label="${vi ? 'Trang sau' : 'Next page'}">›</button>
      </div>
      <a class="dropbox-preview-download" target="_blank" rel="noopener">${vi ? 'Mở PDF' : 'Open PDF'}</a>
    </div>
  </section>`;
}

module.exports = { PDF_PREVIEW_STYLES, PDF_PREVIEW_SCRIPT, previewButton, renderPreviewPanel };
