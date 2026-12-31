'use strict';

const { createHash } = require('node:crypto');
const { existsSync } = require('node:fs');
const path = require('node:path');
const { esc } = require('./render.js');
const { libraryArchive } = require('./library-dropbox.js');
const { catalogFilters } = require('./library-catalog.js');
const { mascot, icon } = require('./art.js');
const { renderPreviewPanel } = require('./library-pdf-preview.js');
const onlineWorksheets = require('../data/library-online.json');
const printWorksheets = require('../data/library-print.json');
const wordDocuments = require('../data/library-word.json').map(row => ({ ...row, wordOnly: true }));
const originalDocuments = [...wordDocuments, ...onlineWorksheets, ...require('../data/library.json'), ...require('../data/library-pdf.json').map(row => ({ ...row, pdfOnly: true }))];
const replacedPdfs = new Set(originalDocuments.map(row => row.thay_the_pdf).filter(Boolean));
const webPapers = require('../data/library-web-papers.json').filter(row => !replacedPdfs.has(row.storage?.key)).map((row) => ({ ...row, loai: row.loai ?? 'de-thi' }));
const { paper: hsgqg } = require('./hsgqg-2026');
const { paper: hsgqg2 } = require('./hsgqg-2026-day2');
const { paper: hsgqgBoth } = require('./hsgqg-2026-hub');
const documents = [hsgqgBoth, hsgqg2, hsgqg, ...originalDocuments, ...printWorksheets, ...webPapers];
const pastPapers = [hsgqgBoth, hsgqg2, hsgqg, ...webPapers, ...originalDocuments.filter((row) => row.loai === 'de-thi')];
const pastPapersText = {
  en: {
    lead: 'Find Vietnamese maths papers for grades 6–12, grade 10 entrance exams and high school graduation. Preview PDFs or open the source page.',
    search: 'Search by school, province or year',
    admissionGrade: 'Grade 10 entrance',
    count: (n) => `${n} exam ${n === 1 ? 'paper' : 'papers'}`,
    shown: (shown, total) => `${shown} of ${total} exam papers`
  },
  vi: {
    lead: 'Tổng hợp đề Toán lớp 6–12, đề vào lớp 10 và đề tốt nghiệp THPT để bạn xem nhanh PDF hoặc mở trang nguồn đối chiếu.',
    search: 'Tìm theo trường, tỉnh hoặc năm',
    admissionGrade: 'Tuyển sinh lớp 10',
    count: (n) => `${n} đề thi`,
    shown: (shown, total) => `${shown} trên ${total} đề thi`
  }
};

const footerVersions = require('../data/library-footer-versions.json');
for (const hash of Object.values(footerVersions)) {
  if (!/^[0-9a-f]{8}$/.test(hash)) throw new Error('Invalid library PDF version');
}
const PDF_ORIGIN = 'https://tai-lieu.lemonmath.com';
const validPdf = /^(kho-de-thi|tai-lieu)\/[A-Za-z0-9_/-]+\.pdf$/;
const validWorksheetWord = /^[a-z2-7]{6}\/[a-z0-9-]+\.docx$/;
const validWorksheetPdf = /^[a-z2-7]{6}\/[a-z0-9-]+\.pdf$/;
const libraryDir = (lang) => lang === 'vi' ? 'vi/tai-lieu' : 'resources';
const lookupUrl = (code) => '/d/' + code;
const onlineWorksheetDir = (lang, row) => libraryDir(lang) + '/' + row.slug;
const onlineWorksheetUrl = (lang, row) => '/' + onlineWorksheetDir(lang, row) + '/';
const worksheetDownload = (file) => '/assets/worksheets/' + file;
// Lemonmath's own papers (nguon_chan_trang "Lemonmath") have no source: their footer reads "Biên soạn bởi Lemonmath" (22/12/2026)
const onlineWorksheetCredit = (row) => row.nguon_chan_trang === 'Lemonmath' ? '' : row.nguon_chan_trang || (row.nguon ? row.tieu_de : '');
const termPaths = { 'giua-hk1': 'gk1', 'cuoi-hk1': 'ck1', 'giua-hk2': 'gk2', 'cuoi-hk2': 'ck2', 'tn-thpt': 'tn' };
const libraryText = {
  en: {
    nav: 'Library', title: 'Maths resource library',
    lead: 'Find Vietnamese maths papers, worksheets, topics and revision guides by grade or exam.',
    filters: 'Filter the library', grade: 'Grade', gradeName: (n) => 'Grade ' + n,
    allGrades: 'All grades', type: 'Resource type', allTypes: 'All types', clear: 'Clear filters',
    period: 'When to revise', allPeriods: 'Any time', purpose: 'Revision goal',
    periods: {
      gk1: 'Before the first-semester midterm', ck1: 'Before the first-semester final',
      gk2: 'Before the second-semester midterm', ck2: 'Before the second-semester final',
      'vao-10': 'Before the grade 10 entrance exam',
      tn: 'Before the high school graduation exam', hsg: 'Before maths competitions',
      start: 'Start of the school year', assessment: 'Before other assessments', topic: 'By lesson or topic'
    },
    afterTopic: 'After learning the topic', afterBasics: 'After practising the basics',
    duringReview: 'During a mixed-topic revision session',
    goals: {
      exam: 'Try a previously administered exam and use the answers to identify areas to revise.',
      practice: (minutes) => `Practise a complete test in ${minutes} minutes and work on time management.`,
      graduation: (minutes) => `Practise the graduation exam format in ${minutes} minutes.`,
      guide: (topic) => topic ? `Review key ideas and practise questions on “${topic}”.` : 'Summarise key ideas and practise the main question types before trying a full paper.',
      review: (topic) => topic ? `Consolidate understanding of “${topic}” through practice.` : 'Work through the main question types and check your understanding.',
      applied: (topic) => `Use maths to solve practical problems on “${topic}”.`,
      advanced: (topic) => `Practise multi-step reasoning in “${topic}”.`,
      mixed: (topic, minutes) => `Check your understanding of “${topic}” in ${minutes} minutes.`
    },
    count: (shown, total) => `${shown} of ${total} resources`,
    empty: 'No resources match these filters.', pdf: 'Download PDF', onlineExam: 'Open practice exam', solutions: 'Answers and solutions',
    practiceSolutions: 'Solutions for the related worksheet',
    types: { 'de-thi': 'Exam papers', 'de-cuong': 'Revision guides', 'phieu-on-tap': 'Worksheets', 'de-luyen': 'Practice tests' }
  },
  vi: {
    nav: 'Thư viện', title: 'Thư viện tài liệu Toán',
    lead: 'Tìm đề thi, phiếu bài tập, chuyên đề và đề cương sắp xếp gọn theo từng lớp và từng kì thi bạn cần ôn.',
    filters: 'Lọc tài liệu', grade: 'Lớp', gradeName: (n) => 'Lớp ' + n,
    allGrades: 'Tất cả', type: 'Loại tài liệu', allTypes: 'Tất cả', clear: 'Xóa bộ lọc',
    period: 'Thời điểm luyện tập', allPeriods: 'Tất cả', purpose: 'Mục đích ôn tập',
    periods: {
      gk1: 'Trước kiểm tra giữa học kì I', ck1: 'Trước kiểm tra cuối học kì I',
      gk2: 'Trước kiểm tra giữa học kì II', ck2: 'Trước kiểm tra cuối học kì II',
      'vao-10': 'Trước kì thi tuyển sinh vào lớp 10',
      tn: 'Trước kì thi tốt nghiệp THPT', hsg: 'Trước kì thi học sinh giỏi',
      start: 'Đầu năm học', assessment: 'Trước kiểm tra, khảo sát khác', topic: 'Theo bài học hoặc chuyên đề'
    },
    afterTopic: 'Sau khi học chủ đề', afterBasics: 'Sau khi làm được bài cơ bản',
    duringReview: 'Trong buổi ôn tập tổng hợp',
    goals: {
      exam: 'Làm thử đề đã ra và đối chiếu đáp án để tìm phần cần ôn thêm.',
      practice: (minutes) => `Làm đề tổng hợp trong ${minutes} phút để tự kiểm tra kiến thức và luyện phân bổ thời gian.`,
      graduation: (minutes) => `Luyện làm đề theo cấu trúc thi tốt nghiệp THPT trong ${minutes} phút.`,
      guide: (topic) => topic ? `Hệ thống kiến thức và luyện các dạng bài về “${topic}”.` : 'Hệ thống lại kiến thức và luyện các dạng bài trọng tâm trước khi làm đề.',
      review: (topic) => topic ? `Củng cố kiến thức và luyện các dạng bài về “${topic}”.` : 'Luyện các dạng bài trọng tâm và tự kiểm tra mức độ nắm bài.',
      applied: (topic) => `Vận dụng Toán vào các tình huống thực tế về “${topic}”.`,
      advanced: (topic) => `Luyện suy luận qua các bài nhiều bước về “${topic}”.`,
      mixed: (topic, minutes) => `Tự kiểm tra kiến thức về “${topic}” trong ${minutes} phút.`
    },
    count: (shown, total) => `${shown} trên ${total} tài liệu`,
    empty: 'Không có tài liệu phù hợp với bộ lọc.', pdf: 'Tải PDF', onlineExam: 'Mở đề luyện', solutions: 'Xem đáp án và lời giải',
    practiceSolutions: 'Xem lời giải phiếu ôn tập',
    types: { 'de-thi': 'Đề thi', 'de-cuong': 'Đề cương', 'phieu-on-tap': 'Phiếu ôn tập', 'de-luyen': 'Đề luyện' }
  }
};

const documentsByCode = new Map(originalDocuments.map((row) => [row.ma, row]));

if (documentsByCode.size !== originalDocuments.length) throw new Error('data/library.json contains duplicate document codes');
if (new Set(onlineWorksheets.map((row) => row.slug)).size !== onlineWorksheets.length) {
  throw new Error('data/library-online.json contains duplicate worksheet paths');
}
for (const row of originalDocuments) {
  const validFile = row.wordOnly
    ? Number.isInteger(row.lop) && row.lop >= 1 && row.lop <= 12 &&
      row.tep_word === `kho-de-thi/nguon-ngan-hang/lop-${String(row.lop).padStart(2, '0')}/${row.ma}/de-goc.docx` &&
      !row.slug && !row.tep_pdf && !row.tep_loi_giai && !row.pdfOnly
    : row.slug
    ? (row.loai === 'phieu-on-tap' || row.loai === 'de-luyen' && Number.isInteger(row.phut) && row.phut > 0) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug)
    : validPdf.test(row.tep_pdf) && (!row.tep_loi_giai || validPdf.test(row.tep_loi_giai));
  if (!/^[a-z2-7]{6}$/.test(row.ma) || !Object.hasOwn(libraryText.vi.types, row.loai) ||
      !validFile || (!row.wordOnly && row.tep_word != null && (!row.slug || !validWorksheetWord.test(row.tep_word))) ||
      (row.pdf_in != null && (!row.slug || !validWorksheetPdf.test(row.pdf_in))) ||
      (row.phien_ban_pdf != null && (!row.tep_pdf || !/^[a-f0-9]{8}$/.test(row.phien_ban_pdf)))) {
    throw new Error('Invalid library entry in data/library.json: ' + row.ma);
  }
  if (row.loai === 'de-cuong' && !row.tep_loi_giai) {
    const related = documentsByCode.get(row.phieu_on_cung_lop);
    if (related?.loai !== 'phieu-on-tap' || related.lop !== row.lop) {
      throw new Error('Revision guide has no matching worksheet: ' + row.ma);
    }
  }
}

const printCodes = new Set(documentsByCode.keys());
for (const row of printWorksheets) {
  if (printCodes.has(row.ma) || !/^[a-z2-7]{6}$/.test(row.ma) || !row.tieu_de?.trim() ||
      !Number.isInteger(row.lop) || row.lop < 1 || row.lop > 12 || row.loai !== 'phieu-on-tap' ||
      !validWorksheetPdf.test(row.pdf_in) || (row.pdf_dap_an != null && !validWorksheetPdf.test(row.pdf_dap_an))) {
    throw new Error('Invalid printable worksheet: ' + row.ma);
  }
  printCodes.add(row.ma);
}

const webUrls = new Set();
const importedKeys = new Set();
for (const row of webPapers) {
  const storage = row.storage;
  const validStorage = storage
    ? validPdf.test(storage.key) && /^[a-f0-9]{64}$/.test(storage.sha256) &&
      storage.key.endsWith('-' + storage.sha256.slice(0, 12) + '.pdf') && !importedKeys.has(storage.key)
    : row.loai === 'de-luyen';
  if (!Number.isInteger(row.lop) || row.lop < 6 || row.lop > 12 ||
      !Object.hasOwn(libraryText.vi.periods, row.dot) || !row.tieu_de?.trim() ||
      !/^https:\/\/(?:thcs\.)?toanmath\.com\/\d{4}\/\d{2}\/[a-z0-9-]+\.html$/.test(row.url) ||
      !['de-thi', 'de-luyen'].includes(row.loai) || webUrls.has(row.url) || !validStorage) {
    throw new Error('Invalid or duplicate web paper in data/library-web-papers.json: ' + row.url);
  }
  webUrls.add(row.url);
  if (storage) importedKeys.add(storage.key);
}

function studyPeriod(row) {
  if (row.url) return row.dot;
  const folder = row.tep_pdf?.split('/')[2];
  if (Object.hasOwn(termPaths, folder)) return termPaths[folder];

  // Use the same title rules for online worksheets, print sheets and PDFs.
  const title = row.tieu_de.normalize('NFC').toLowerCase();
  if (/(?:tuyển sinh(?: vào)?|vào) (?:lớp )?10\b/.test(title)) return 'vao-10';
  if (/tốt nghiệp/.test(title)) return 'tn';
  if (/học sinh giỏi|\bhsg\b|olympic|chọn đội (?:dự )?tuyển/.test(title)) return 'hsg';
  if (/đầu năm/.test(title)) return 'start';
  if (/cuối năm/.test(title)) return 'ck2';
  // A numbered classroom test is not necessarily a midterm or final.
  if (/^đề kiểm tra .*hk[12] lần /.test(title)) return 'assessment';
  const term = /(giữa|cuối)\s+(?:học\s+)?k[ìỳ]\s*(ii|i|[12])\b/.exec(title);
  if (term) return (term[1] === 'giữa' ? 'gk' : 'ck') + (/^(ii|2)$/.test(term[2]) ? '2' : '1');
  const semester = /(?:học k[ìỳ]|\bhk)\s*(ii|i|[12])\b/.exec(title);
  if (semester) return /^(ii|2)$/.test(semester[1]) ? 'ck2' : 'ck1';
  if (/^đề (khảo sát|đánh giá chất lượng|kiểm tra)/.test(title)) return 'assessment';
  return 'topic';
}

const thumbnailPath = (code) => 'assets/img/library/' + code + '.jpg';
// External papers have no catalogue code. Keep their filenames stable across sorting and filtering.
const thumbnails = new Map();
for (const row of documents) {
  const code = row.ma || createHash('sha256').update(row.url).digest('hex').slice(0, 16);
  const file = thumbnailPath(code);
  if (existsSync(path.join(__dirname, '..', file))) thumbnails.set(row, file);
}
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC'
});

function libraryThumbnail(row, title, lang) {
  if (thumbnails.has(row)) {
    return `<img class="library-thumbnail" src="/${thumbnails.get(row)}" alt="" loading="lazy" decoding="async">`;
  }
  const topics = (row.questions ?? []).slice(0, 4).map((question) => question.skill).filter(Boolean);
  const pdf = row.tep_pdf || row.pdf_in || row.storage;
  const detail = topics.length ? `<ol>${topics.map((topic) => `<li>${esc(topic)}</li>`).join('')}</ol>`
    : row.wordOnly ? '<span class="library-cover-format">DOCX</span>'
    : pdf ? '<span class="library-cover-format">PDF</span>' : '';
  return `<div class="library-thumbnail library-cover" aria-hidden="true">
    <p class="library-cover-type">${esc(libraryText[lang].types[row.loai])}</p>
    <p class="library-cover-title">${esc(title)}</p>
    ${detail}
  </div>`;
}

// A related practice sheet is not an answer key for the current document.
function resourceTitle(row, lang, title = row.tieu_de) {
  if (lang !== 'vi') return title;
  const marked = /\s*(?:[,·–-]\s*)?(?:có|\+)\s+đáp án\s*$/i;
  const answers = row.tep_loi_giai || row.pdf_dap_an || marked.test(title) ||
    (row.questions?.length && row.questions.every(q => String(q.answer ?? '').trim() || q.solution?.trim()));
  return answers ? title.replace(marked, '').trimEnd() + ' + đáp án' : title;
}

function renderLibraryCard(row, lang, { titleId, title = row.tieu_de, titleLang = 'vi',
  period, grade = libraryText[lang].gradeName(row.lop), href, preview = '', titlePreview = '', actions = '', details = '' }) {
  const T = libraryText[lang];
  title = resourceTitle(row, lang, title);
  const published = /^\d{4}-\d{2}-\d{2}$/.test(row.ngay_dang) ? new Date(row.ngay_dang) : null;
  const date = published && !Number.isNaN(published.getTime()) && published.toISOString().slice(0, 10) === row.ngay_dang
    ? `<span class="library-date">${icon('clock', 16)}<time datetime="${esc(row.ngay_dang)}" aria-label="${lang === 'vi' ? 'Ngày đăng' : 'Published'} ${dateFormat.format(published)}">${dateFormat.format(published)}</time></span>`
    : '';

  return `<article class="library-card" data-library-grade="${esc(row.lop)}" data-library-type="${esc(row.loai)}" data-library-period="${esc(period)}" data-format="${row.wordOnly ? 'Word' : row.tep_pdf || row.storage || (!row.slug && row.pdf_in) ? 'PDF' : 'web'}" aria-labelledby="${titleId}"${preview}>
    ${libraryThumbnail(row, title, lang)}
    <div class="library-card-body">
      <h2 id="${titleId}" lang="${titleLang}"><a href="${esc(href)}"${titlePreview}>${esc(title)}</a></h2>
      <p class="library-meta">${date}<span>${esc(period === 'vao-10' ? pastPapersText[lang].admissionGrade : grade)} · ${esc(T.types[row.loai])}</span></p>
      ${actions ? `<div class="library-actions">${actions}</div>` : ''}
      ${details}
    </div>
  </article>`;
}

function printWorksheetCard(row, lang) {
  const T = libraryText[lang];
  const titleId = 'library-' + row.ma;
  const pdf = worksheetDownload(row.pdf_in);
  const vi = lang === 'vi';
  const answers = row.pdf_dap_an
    ? `<a href="${esc(worksheetDownload(row.pdf_dap_an))}" download aria-describedby="${titleId}">${vi ? 'Tải PDF lời giải' : 'Download solutions PDF'}</a>`
    : '';
  return renderLibraryCard(row, lang, {
    titleId, period: 'topic', href: pdf,
    actions: `<a href="${esc(pdf)}" download aria-describedby="${titleId}">${esc(T.pdf)}</a>${answers}`,
    details: `<p class="library-description" lang="vi">${esc(row.tom_tat)}</p>`
  });
}


function libraryCard(row, lang, period, titles) {
  const T = libraryText[lang];
  const title = lang === 'en' && titles?.[row.ma] || row.tieu_de;
  const titleLang = lang === 'en' && titles?.[row.ma] ? 'en' : 'vi';
  const titleId = 'library-' + row.ma;
  if (row === hsgqg || row === hsgqg2 || row === hsgqgBoth) {
    const vi = lang === 'vi';
    return renderLibraryCard(row, lang, {
      titleId, period, grade: vi ? 'THPT' : 'High school', href: documentHref(row, lang),
      preview: ' data-formats="PDF Word"',
      actions: `<a href="${esc(row.word)}" download aria-describedby="${titleId}">${vi ? 'Tải Word' : 'Download Word'}</a>
        <a href="${esc(row.tep_pdf)}" download aria-describedby="${titleId}">${vi ? 'Tải PDF' : 'Download PDF'}</a>`,
      details: `<p class="library-description">${row === hsgqgBoth ? (vi ? 'Đề và lời giải cả hai ngày, 10 bài bình luận và 10 đề luyện có hướng dẫn chấm.' : 'Both days, suggested solutions, 10 commentaries and 10 practice papers with marking guides.') : vi ? 'Đề thi kèm lời giải và hướng dẫn chấm đề xuất.' : 'Exam with suggested solutions and marking guide.'}</p>`
    });
  }
  if (row.wordOnly) {
    const href = PDF_ORIGIN + '/' + row.tep_word + '?download=1';
    return renderLibraryCard(row, lang, {
      titleId, title, titleLang, period, href,
      actions: `<a href="${esc(href)}" download aria-describedby="${titleId}">${lang === 'vi' ? 'Tải Word' : 'Download Word'}</a>`,
    });
  }
  const lookup = row.pdfOnly ? PDF_ORIGIN + '/' + row.tep_pdf : row.slug ? onlineWorksheetUrl(lang, row) : lookupUrl(row.ma);
  const related = row.loai === 'de-cuong' && !row.tep_loi_giai;
  const solutions = related
    ? lookupUrl(row.phieu_on_cung_lop) + '#loi-giai'
    : lookup + (row.slug || row.tep_loi_giai ? '#loi-giai' : '');
  // The zone adds "Content-Disposition: attachment" only when the query is exactly "download=1" (08/12/2026), so
  // the version of a revised PDF travels in data-preview-version (fresh cache key for the quick preview), not in
  // the download address. Revised objects are stored with Cache-Control: no-store, so the download is never stale.
  const pdfQuery = '?download=1';
  const revision = footerVersions[row.tep_pdf] || row.phien_ban_pdf;
  const version = revision ? ` data-preview-version="${esc(revision)}"` : '';
  const primaryPreview = row.tep_pdf ? ` data-dropbox-preview="library/${esc(row.tep_pdf)}" data-preview-kind="PDF"` : '';
  const primary = !row.slug
    ? `<a href="${esc(PDF_ORIGIN + '/' + row.tep_pdf + pdfQuery)}" download aria-describedby="${titleId}" data-preview-download data-preview-open${version}>${esc(T.pdf)}</a>`
    : row.loai === 'de-luyen'
      ? `<a href="${lookup}" aria-describedby="${titleId}">${esc(T.onlineExam)}</a>`
      : '';
  const solutionVersion = footerVersions[row.tep_loi_giai];
  const solutionAttr = solutionVersion ? ` data-preview-version="${esc(solutionVersion)}"` : '';
  const solutionsLink = `<a${solutionAttr} href="${solutions}" aria-describedby="${titleId}">${esc(related ? T.practiceSolutions : T.solutions)}</a>`;
  const solutionsAction = row.tep_loi_giai ? `
    <span class="library-pdf-actions" data-dropbox-preview="library/${esc(row.tep_loi_giai)}" data-preview-kind="PDF"
        data-preview-url="${esc(PDF_ORIGIN + '/' + row.tep_loi_giai + pdfQuery)}"
        data-preview-title="${esc((lang === 'vi' ? 'Lời giải · ' : 'Solutions · ') + row.tieu_de)}">
      ${solutionsLink}
    </span>` : solutionsLink;
  const onlineWorksheet = row.slug && row.loai === 'phieu-on-tap';

  return renderLibraryCard(row, lang, {
    titleId, title, titleLang, period, href: lookup, preview: primaryPreview,
    titlePreview: row.tep_pdf ? ' data-preview-hover' : '',
    actions: (lang === 'vi' ? require('./hki-downloads').link(row.ma) : '') + (onlineWorksheet ? '' : primary + (row.pdfOnly ? '' : solutionsAction)),
  });
}

function webPaperCard(row, lang, index) {
  const T = libraryText[lang];
  const P = pastPapersText[lang];
  const titleId = 'web-paper-' + index;
  const grade = row.dot === 'vao-10' ? P.admissionGrade : T.gradeName(row.lop);
  // Keep the hash-addressed source intact. The printable copy has a stable URL for its own QR code.
  const source = row.storage?.key;
  const revised = source && footerVersions[source];
  const key = revised ? source.slice(0, -4) + '-qr7.pdf' : source;
  const preview = key ? 'library/' + key : '';
  const url = revised ? PDF_ORIGIN + '/' + key : preview ? '/api/dropbox-preview/' + preview : row.url;
  const previewAttr = preview ? ` data-dropbox-preview="${esc(preview)}" data-preview-kind="PDF"` : '';
  const actions = preview
    ? `<a href="${esc(url)}?download=1" download="${esc(key.split('/').at(-1))}" data-preview-download data-preview-open aria-describedby="${titleId}">${esc(T.pdf)}</a>`
    : `<a href="${esc(url)}" aria-describedby="${titleId}">${lang === 'vi' ? 'Mở tại TOANMATH' : 'Open on TOANMATH'}</a>`;
  return renderLibraryCard(row, lang, {
    titleId, grade, period: row.dot, href: url, preview: previewAttr, actions,
    titlePreview: preview ? ' data-preview-hover data-preview-open' : ''
  });
}

const option = (value, label) => `<option value="${esc(value)}">${esc(label)}</option>`;

function renderLibraryResults(lang, rows, count, searchLabel, titles) {
  const T = libraryText[lang];
  const grades = [...new Set(rows.map((row) => row.lop))].sort((a, b) => a - b);
  const types = [...new Set(rows.map((row) => row.loai))];
  const periods = rows.map(studyPeriod);
  const form = `<form class="library-filters" aria-label="${esc(T.filters)}" data-library-filters inert>
    ${searchLabel ? `<label class="library-search">${esc(searchLabel)} <input name="q" type="search" aria-controls="library-results"></label>` : ''}
    <label>${esc(T.grade)} <select name="lop" aria-controls="library-results">
      ${option('', T.allGrades)}${grades.map((n) => option(n, T.gradeName(n))).join('')}
    </select></label>
    ${types.length > 1 ? `<label>${esc(T.type)} <select name="loai" aria-controls="library-results">
      ${option('', T.allTypes)}${types.map((type) => option(type, T.types[type])).join('')}
    </select></label>` : ''}
    <label class="library-period">${esc(T.period)} <select name="dot" aria-controls="library-results">
      ${option('', T.allPeriods)}${Object.entries(T.periods).filter(([key]) => periods.includes(key)).map(([key, label]) => option(key, label)).join('')}
    </select></label>
    <button class="btn btn-ghost" type="button" data-library-clear>${esc(T.clear)}</button>
  </form>`;
  return `${searchLabel ? form : catalogFilters(lang, T, libraryArchive(lang))}
  <p class="library-count" role="status" data-library-count="${esc(count('{shown}', '{total}'))}">${esc(count(rows.length, rows.length))}</p>
  <p class="library-empty" data-library-empty hidden>${esc(T.empty)}</p>
  <div class="library-grid" id="library-results">
    ${rows.map((row, i) => ({ row, i }))
      .sort((a, b) => (b.row.ngay_dang || '').localeCompare(a.row.ngay_dang || ''))
      .map(({ row, i }) => {
        if (row.url) return webPaperCard(row, lang, i);
        return row.pdf_in && !row.slug ? printWorksheetCard(row, lang) : libraryCard(row, lang, periods[i], titles);
      }).join('\n')}
  </div>${rows.some((row) => row.tep_pdf || row.storage) ? renderPreviewPanel(lang) : ''}`;
}

function renderLibrary(lang, bankUrl, bankTitle, examUrl, examTitle, folders, titles) {
  const T = libraryText[lang];
  return `<header class="gradehead library-head"><div><h1>${esc(T.title)}</h1><p class="lead">${esc(T.lead)}</p>
    <p class="hero-actions"><a class="btn btn-ghost" href="${esc(bankUrl)}">${esc(bankTitle)}</a>
    <a class="btn btn-ghost" href="${esc(examUrl)}">${esc(examTitle)}</a></p></div>
    ${mascot({ cls: 'grade-mascot', mood: 'happy' })}</header>
  <details class="library-folders"><summary>${lang === 'vi' ? 'Duyệt thư mục gốc' : 'Browse file folders'}</summary>${folders}</details>
  ${renderLibraryResults(lang, documents, T.count, undefined, titles)}`;
}

/* The newest documents for the home page's "Mới bổ sung" box (20/12/2026): date, title and where the title link of the
 * library card goes (the same address as in libraryCard and webPaperCard). */
function documentHref(row, lang) {
  if (row === hsgqg || row === hsgqg2 || row === hsgqgBoth) return '/' + row.dir + '/';
  if (row.url) {
    const source = row.storage?.key, revised = source && footerVersions[source];
    const key = revised ? source.slice(0, -4) + '-qr7.pdf' : source;
    return revised ? PDF_ORIGIN + '/' + key : key ? '/api/dropbox-preview/library/' + key : row.url;
  }
  if (row.pdf_in && !row.slug) return worksheetDownload(row.pdf_in);
  if (row.wordOnly) return PDF_ORIGIN + '/' + row.tep_word + '?download=1';
  return row.pdfOnly ? PDF_ORIGIN + '/' + row.tep_pdf : row.slug ? onlineWorksheetUrl(lang, row) : lookupUrl(row.ma);
}
function latestDocuments(lang, n) {
  return documents.filter((row) => /^\d{4}-\d{2}-\d{2}$/.test(row.ngay_dang || '') && row.tieu_de)
    .map((row, i) => ({ row, i })).sort((a, b) => b.row.ngay_dang.localeCompare(a.row.ngay_dang) || a.i - b.i).slice(0, n)
    .map(({ row }) => ({ date: row.ngay_dang, title: resourceTitle(row, lang), titleLang: 'vi', href: documentHref(row, lang) }));
}

/* Ôn thêm (21/12/2026): a library document by its code, with the same link the library and the home page use. */
const libraryByCode = new Map(documents.filter((row) => row.ma && row.tieu_de).map((row) => [row.ma, row]));
function documentByCode(code, lang) {
  const row = libraryByCode.get(code);
  return row ? { title: resourceTitle(row, lang), href: documentHref(row, lang) } : null;
}

const renderPastPapers = (lang) => renderLibraryResults(lang, pastPapers, pastPapersText[lang].shown, pastPapersText[lang].search);

module.exports = { latestDocuments, documentByCode, libraryDir, libraryText, renderLibrary, onlineWorksheets, onlineWorksheetDir, onlineWorksheetUrl, onlineWorksheetCredit, worksheetDownload,
  pastPaperCount: pastPapers.length, pastPapersText, renderPastPapers };
