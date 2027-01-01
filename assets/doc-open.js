// Bấm PDF hay Word là mở ra xem đề trước (01/01/2027, chủ dự án: "click vào pdf hay word thì cần mở ra một link xem đề và
// có lựa chọn làm đề trực tiếp trên web như bài kiểm tra mini"). Every link to a PDF or Word file of the site itself becomes
// a row of the document viewer (assets/dropbox-pdf-preview.js): a click opens the whole document in a window, with the
// download button inside; a Word file is shown through the PDF of the same name. When the page holds the paper to do
// online (the "Làm bài ngay" box, or any element marked data-online-test), the window also has "Làm bài trên web".
(() => {
  'use strict';
  if (!document.getElementById('dropbox-preview')) return;
  const online = document.querySelector('[data-online-test]') || document.getElementById('lam-bai');
  const onlineHref = online ? '#' + (online.id || (online.id = 'lam-bai-tren-web')) : '';
  const words = (el) => (el?.textContent || '').replace(/\s+/g, ' ').trim();
  for (const link of document.querySelectorAll('a[href]')) {
    if (link.closest('[data-dropbox-preview], #dropbox-preview, nav, header, footer, .no-viewer')) continue;
    let url;
    try { url = new URL(link.getAttribute('href'), document.baseURI); } catch { continue; }
    if (url.origin !== location.origin) continue;
    const word = /\.docx$/i.test(url.pathname), pdf = /\.pdf$/i.test(url.pathname);
    if (!word && !pdf) continue;
    const view = word ? url.pathname.replace(/\.docx$/i, '.pdf') : url.pathname;
    // the name of the paper: the card or section it sits in, then what the button says
    const aria = (link.getAttribute('aria-label') || '').replace(/^Tải \(Đề \+ Đáp Án\) · /, 'Đề và đáp án · ');
    const place = link.closest('[data-title], article, li, tr, section, .box, div');
    let head = aria ? '' : place?.dataset.title || words(place?.querySelector('h2, h3, h4, strong, b'));
    const label = aria || words(link);
    if (!head && label.length < 12) head = words(document.querySelector('main h1, h1'));
    link.dataset.dropboxPreview = view;
    link.dataset.previewKind = word ? 'Word' : 'PDF';
    link.dataset.previewTitle = [head, label].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).join(' · ') || decodeURIComponent(url.pathname.split('/').pop());
    link.dataset.previewNoHover = '';
    if (onlineHref) link.dataset.previewOnline = onlineHref;
    link.dispatchEvent(new CustomEvent('library:preview', { bubbles: true }));
  }
})();
