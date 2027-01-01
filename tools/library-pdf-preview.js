'use strict';

// Document viewer of the library pages (10/12/2026, chủ dự án yêu cầu): resting the mouse on a document link opens a
// small scrollable quick preview next to it; clicking a link that downloads a file opens the whole document in a
// window on the page, with the download button inside. Word and PDF alike (Word through a PDF made by
// .github/workflows/xem-truoc-word.yml). No "Xem nhanh" button any more. Script: assets/dropbox-pdf-preview.js.
// A row is any element with data-dropbox-preview="<id for /api/dropbox-preview/>"; inside it, the link with
// data-preview-open (or data-preview-download) opens the viewer on click; data-preview-hover / the first link shows
// the quick preview; data-preview-kind (Word, PDF…) and data-preview-size label the download button.
const PDF_PREVIEW_STYLES = ['assets/dropbox-pdf-preview.css'];
const PDF_PREVIEW_SCRIPT = 'assets/dropbox-pdf-preview.js';

function fileSize(lang, bytes) {
  const format = (n) => new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US', { maximumFractionDigits: 1 }).format(n);
  return bytes >= 1024 * 1024 ? format(bytes / 1024 / 1024) + ' MB' : format(bytes / 1024) + ' KB';
}

function renderPreviewPanel(lang) {
  const vi = lang === 'vi';
  return `<div class="dropbox-preview-backdrop" hidden></div>
  <section id="dropbox-preview" class="dropbox-preview" aria-labelledby="dropbox-preview-title" hidden
    data-page-label="${vi ? 'Trang' : 'Page'}"
    data-loading="${vi ? 'Đang mở tài liệu…' : 'Opening the document…'}"
    data-error="${vi ? 'Chưa xem trước được tài liệu này trên web. Bạn vẫn có thể tải về.' : 'This document cannot be previewed on the web yet. You can still download it.'}"
    data-download="${vi ? 'Tải về' : 'Download'}">
    <div class="dropbox-preview-header">
      <h2 id="dropbox-preview-title" lang="vi"></h2>
      <button type="button" class="dropbox-preview-close" aria-label="${vi ? 'Đóng' : 'Close'}">×</button>
    </div>
    <div class="dropbox-preview-body">
      <div class="dropbox-pdf-scroll" tabindex="0" role="region" aria-label="${vi ? 'Các trang tài liệu' : 'Document pages'}">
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
      <p class="dropbox-preview-hint">${vi ? 'Cuộn để xem tiếp · Bấm để mở toàn bộ' : 'Scroll to read on · Click to open it all'}</p>
      <div class="dropbox-preview-zoom">
        <button type="button" data-zoom="-1" aria-label="${vi ? 'Thu nhỏ' : 'Zoom out'}">−</button>
        <button type="button" data-zoom="1" aria-label="${vi ? 'Phóng to' : 'Zoom in'}">+</button>
      </div>
      <a class="dropbox-preview-online" hidden>${vi ? '✍ Làm bài trên web' : '✍ Do it on the web'}</a>
      <a class="dropbox-preview-download" rel="noopener"></a>
    </div>
  </section>`;
}

module.exports = { PDF_PREVIEW_STYLES, PDF_PREVIEW_SCRIPT, fileSize, renderPreviewPanel };
