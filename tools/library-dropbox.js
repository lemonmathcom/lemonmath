'use strict';

const { esc } = require('./render.js');
const { renderPreviewPanel, fileSize } = require('./library-pdf-preview.js');
const files = require('../data/library-dropbox.json');
const extraPlacements = require('../data/library-dropbox-placements.json');
const reviewedDownloads = require('../data/library-dropbox-downloads.json');
const reviewedOrigin = 'https://kho-goc.lemonmath.com/tai-lieu/kho-dropbox-da-ra-soat-20261204/';
// 10/12/2026: cleaned copies (source-site headers/footers removed, readable names) uploaded from
// Dropbox\Lemonmath.com\nhap-kho-dropbox\phan-bo-tu-kho-web to R2 (lemonmath-tailieu, tai-lieu/kho-dropbox-sach/).
// The download link and quick preview of each listed original use the cleaned copy instead.
const cleanDownloads = require('../data/library-dropbox-clean.json');
const cleanOrigin = 'https://kho-goc.lemonmath.com/tai-lieu/kho-dropbox-sach/';
const editorialTitles = require('../data/library-dropbox-titles.json');
const classifiedTitles = require('../data/library-dropbox-classified.json');
const reviewedTitles = { ...classifiedTitles };
for (const [path, editorial] of Object.entries(editorialTitles)) {
  reviewedTitles[path] = { ...reviewedTitles[path], ...editorial };
}
const digitizedBySource = new Map();
for (const sheet of require('../data/library-online.json')) {
  if (!sheet.sourcePath) continue;
  if (!digitizedBySource.has(sheet.sourcePath)) digitizedBySource.set(sheet.sourcePath, []);
  digitizedBySource.get(sheet.sourcePath).push(sheet);
}

const origin = 'https://kho-goc.lemonmath.com/tai-lieu/kho-dropbox/';
const pageSize = 100;
const url = (path) => '/' + path + '/';
const paths = new Set();
const slug = (name) => name.toLowerCase().replaceAll('đ', 'd').normalize('NFD')
  .replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const archiveFiles = files.map(([path, bytes]) => {
  const parts = path.split('/');
  const name = parts.at(-1);
  if (paths.has(path) || !Number.isSafeInteger(bytes) || bytes < 0 || parts.length < 2 ||
      parts.some((part) => !part || part === '.' || part === '..' || part.includes('\\')) ||
      !/\.(docx?|pdf|pptx?)$/i.test(name)) throw new Error('Tệp không hợp lệ trong kho Dropbox');
  paths.add(path);
  // Dropbox names a clashing copy "<file> (<computer name>'s conflicted copy <date>)": the shown name drops that part,
  // shown as "<file> (bản 2)", so no computer or person's name reaches the page (24/12/2026); the path and download
  // address stay as they are.
  const shown = name.replace(/\s*\([^()]*conflicted copy[^()]*\)(?=\.[^.]+$)/i, ' (bản 2)');
  return { path, name: shown, bytes, reviewed: reviewedTitles[path] };
});

// a cleaned .doc is saved as .docx (LibreOffice), every other file keeps its format
const sameFormat = (from, to) => {
  const a = from.split('.').pop().toLowerCase(), b = to.split('.').pop();
  return a === b || (a === 'doc' && b === 'docx');
};
for (const [path, entry] of Object.entries(cleanDownloads)) {
  if (!paths.has(path)) continue;   // removed from the library after it was cleaned (the cleaner deletes it from R2)
  if (Object.hasOwn(reviewedDownloads, path) || !Number.isSafeInteger(entry.bytes) || entry.bytes <= 0 ||
      !/^kho-(?:de|phieu|tai-lieu)\/[a-z0-9][a-z0-9._/-]*\.(?:docx?|pdf|pptx?)$/.test(entry.path) || entry.path.includes('..') ||
      !sameFormat(path, entry.path)) {
    throw new Error('Bản sạch không hợp lệ trong kho Dropbox: ' + path);
  }
}

for (const [path, entry] of Object.entries(reviewedTitles)) {
  if (!paths.has(path) || !entry.title || !entry.description ||
      (entry.examCollection && !/^(?:lop-(?:[1-9]|1[0-2])|tuyen-sinh-(?:6|10)|tot-nghiep-thpt|kiem-tra-hoc-ki|de-luyen)$/.test(entry.examCollection)) ||
      (entry.companion && (!paths.has(entry.companion) || reviewedTitles[entry.companion]?.companion !== path))) {
    throw new Error('Thông tin tệp đã rà soát không hợp lệ: ' + path);
  }
}

const collections = [
  { id: 'tuyen-sinh-10', section: 'exam', vi: 'Đề tuyển sinh lớp 10', en: 'Grade 10 entrance papers' },
  { id: 'tuyen-sinh-6', section: 'exam', vi: 'Đề tuyển sinh lớp 6', en: 'Grade 6 entrance papers' },
  { id: 'tot-nghiep-thpt', section: 'exam', vi: 'Đề tốt nghiệp THPT', en: 'High school graduation papers' },
  { id: 'kiem-tra-hoc-ki', section: 'exam', vi: 'Đề kiểm tra giữa kì và cuối kì', en: 'Midterm and end-of-term papers', byGrade: true },
  { id: 'ma-tran-de-kiem-tra', section: 'exam', vi: 'Ma trận và bản đặc tả đề kiểm tra', en: 'Test blueprints and specifications', byGrade: true },
  { id: 'hoc-sinh-gioi', section: 'exam', vi: 'Đề học sinh giỏi', en: 'Maths competition papers', byGrade: true },
  { id: 'de-luyen', section: 'exam', vi: 'Đề luyện và đề khảo sát', en: 'Practice and assessment papers', byGrade: true },
  { id: 'tuyen-sinh-khac', section: 'exam', vi: 'Đề tuyển sinh khác', en: 'Other entrance papers' },
  { id: 'de-thi', section: 'library', vi: 'Bộ đề kiểm tra', en: 'Test collections', byGrade: true },
  { id: 'chuyen-de', section: 'library', vi: 'Chuyên đề và đề cương Toán', en: 'Maths topics and revision guides', byGrade: true },
  { id: 'phieu-bai-tap', section: 'library', vi: 'Phiếu bài tập Toán', en: 'Maths worksheets', byGrade: true },
  { id: 'giao-an-bai-giang', section: 'library', vi: 'Giáo án và bài giảng', en: 'Lesson plans and teaching materials', byGrade: true },
  { id: 'ke-hoach-day-hoc', section: 'library', vi: 'Kế hoạch dạy học và tài liệu giáo viên', en: 'Curriculum plans and teacher resources', byGrade: true },
  { id: 'sach-tham-khao', section: 'library', vi: 'Sách giáo khoa và sách tham khảo', en: 'Textbooks and reference books', byGrade: true },
  { id: 'tai-lieu-khac', section: 'library', vi: 'Tài liệu khác', en: 'Other resources', byGrade: true }
];
const collectionById = new Map(collections.map((collection) => [collection.id, collection]));
const folders = new Map(collections.map(({ id }) => [id, new Map()]));

function placementFor(file) {
  const title = slug(file.name.replace(/\.[^.]+$/, ''));
  const titleGrade = /(?:^|-)(?:lop|toan|hsg|k)-?(0?[1-9]|1[0-2])(?:-|$)/.exec(title)?.[1];
  const sourceGrade = /^Lớp (\d{2})\//.exec(file.path)?.[1];
  const grade = file.reviewed?.grade ?? Number(titleGrade || sourceGrade || 0);
  const reviewedExam = file.reviewed?.examCollection;
  if (reviewedExam?.startsWith('lop-')) return ['hoc-sinh-gioi', Number(reviewedExam.slice(4))];
  if (reviewedExam) return [reviewedExam, grade];
  // Editorial corrections must take precedence over the importer’s inferred category.
  if (file.reviewed?.libraryFolder) return [file.reviewed.libraryFolder, grade];
  if (/(?:Giáo án|Bài giảng) /.test(file.reviewed?.title || '')) return ['giao-an-bai-giang', grade];
  if (file.reviewed?.category === 'kho-phieu') return ['phieu-bai-tap', grade];
  if (file.reviewed?.category === 'kho-tai-lieu') return ['chuyen-de', grade];

  const extra = extraPlacements[file.path];
  if (extra) return [extra[0], extra[1] ?? grade];
  if (/(?:^|-)(?:sgk|sach-giao-khoa|sach-tham-khao|ebook)(?:-|$)/.test(title)) return ['sach-tham-khao', grade];
  if (/(?:^|-)(?:giao-an|bai-giang|ke-hoach-day-hoc|khbd|khdh|phan-phoi-chuong-trinh|ppct)(?:-|$)/.test(title) || /\.pptx?$/i.test(file.name)) {
    return ['giao-an-bai-giang', grade];
  }
  if (/(?:^|-)(?:de-cuong|chuyen-de|ly-thuyet|ma-tran)(?:-|$)/.test(title)) return ['chuyen-de', grade];
  if (/(?:^|-)(?:ngu-van|lich-su|tieng-anh|vat-ly|hoa-hoc)(?:-|$)/.test(title)) return ['tai-lieu-khac', grade];
  if (/(?:^|-)(?:hsg(?:-?(?:[1-9]|1[0-2]))?|hoc-sinh-gioi|olympic)(?:-|$)/.test(title)) return ['hoc-sinh-gioi', grade];
  if (/(?:^|-)(?:tuyen-sinh-(?:vao-)?(?:lop-)?10|vao-(?:lop-)?10)(?:-|$)/.test(title)) return ['tuyen-sinh-10', grade];
  if (/(?:^|-)(?:tuyen-sinh-(?:vao-)?(?:lop-)?6|vao-(?:lop-)?6)(?:-|$)/.test(title)) return ['tuyen-sinh-6', grade];
  if (/(?:^|-)(?:tot-nghiep-thpt|thpt-quoc-gia|thpt-qg|thi-thu-tn)(?:-|$)/.test(title)) return ['tot-nghiep-thpt', grade];
  if (/(?:^|-)(?:de-thi|bo-de|thi-thu|tuyen-sinh)(?:-|$)/.test(title) && /(?:^|-)(?:dai-hoc|cao-dang)(?:-|$)/.test(title)) {
    return ['tuyen-sinh-khac', grade];
  }
  if (/(?:^|-)(?:kiem-tra|ktgk[12]?|ktck[12]?|de-thi|bo-de|de-toan)(?:-|$)/.test(title) && /(?:^|-)(?:hoc-ky|hoc-ki|hk[12]|giua-ky|giua-ki|cuoi-ky|cuoi-ki)(?:-|$)/.test(title)) {
    return ['kiem-tra-hoc-ki', grade];
  }
  if (/(?:^|-)(?:de-thi|bo-de|de-kiem-tra|kiem-tra|ktgk[12]?|ktck[12]?|de-luyen|de-khao-sat|de-on-thi|de-tham-khao|de-minh-hoa|thi-thu)(?:-|$)/.test(title)) {
    return ['de-luyen', grade];
  }
  if (/(?:^|-)(?:bai-tap|phieu|trac-nghiem|cau-hoi)(?:-|$)/.test(title)) return ['phieu-bai-tap', grade];
  return ['tai-lieu-khac', grade];
}

for (const file of archiveFiles) {
  const [id, grade] = placementFor(file);
  const collection = collectionById.get(id);
  if (!collection || !Number.isInteger(grade) || grade < 0 || grade > 12) throw new Error('Thư mục tệp không hợp lệ: ' + file.path);
  const levels = folders.get(id);
  const key = collection.byGrade ? grade : 0;
  if (!levels.has(key)) levels.set(key, []);
  levels.get(key).push(file);
}

const fileTitle = (file) => file.reviewed?.title || file.name;
const byTitle = (a, b) => fileTitle(a).localeCompare(fileTitle(b), 'vi', { numeric: true });
const gradeDir = (grade) => grade ? 'lop-' + grade : 'dung-chung';

function gradeName(lang, grade) {
  if (!grade) return lang === 'vi' ? 'Dùng chung' : 'Multiple grades';
  return (lang === 'vi' ? 'Lớp ' : 'Grade ') + grade;
}

function dropboxSourceUrl(path) {
  return paths.has(path) ? origin + path.split('/').map(encodeURIComponent).join('/') : undefined;
}

function dropboxDownloadUrl(path) {
  const reviewed = reviewedDownloads[path];
  if (reviewed) return reviewedOrigin + reviewed.path.split('/').map(encodeURIComponent).join('/');
  const clean = cleanDownloads[path];
  return clean ? cleanOrigin + clean.path : dropboxSourceUrl(path);
}

function downloadBytes(file) {
  return reviewedDownloads[file.path]?.bytes ?? cleanDownloads[file.path]?.bytes ?? file.bytes;
}

// 10/12/2026: Word files are previewed through a PDF made from the file that is downloaded (the cleaned copy when
// there is one), by .github/workflows/xem-truoc-word.yml (tools/xem-truoc/). The R2 key carries the size of that
// file, so a newly cleaned copy gets a new preview. site/dropbox-preview.mjs builds the same key (wordPreviewKey).
const WORD_PREVIEW_ROOT = 'tai-lieu/kho-dropbox-xem/v2/';   // bump v2 → v3 to remake every Word preview
const wordPreviewKey = (id, bytes) => WORD_PREVIEW_ROOT + id + '.' + bytes + '.pdf';

function wordSource(file) {
  if (!/\.docx?$/i.test(file.path) || file.bytes <= 0 || Object.hasOwn(reviewedDownloads, file.path)) return undefined;
  const clean = cleanDownloads[file.path];
  const id = clean ? 'sach/' + clean.path : 'goc/' + file.path;
  return { id, bytes: clean ? clean.bytes : file.bytes, key: wordPreviewKey(id, clean ? clean.bytes : file.bytes) };
}

function previewFor(file) {
  const word = wordSource(file);
  if (word) return 'word/' + word.id;
  if (!/\.pdf$/i.test(file.path) || file.bytes <= 0) return undefined;
  const clean = cleanDownloads[file.path];
  return reviewedDownloads[file.path]?.path ?? (clean ? 'sach/' + clean.path : 'archive/' + file.path);
}

// Every Word file listed on the site: where to download it and where its preview PDF goes (tools/xem-truoc/).
function wordPreviewJobs() {
  return archiveFiles.map((file) => {
    const word = wordSource(file);
    return word && { id: word.id, url: dropboxDownloadUrl(file.path), key: word.key, bytes: word.bytes };
  }).filter(Boolean);
}

const fileKind = (file) => {
  const ext = (cleanDownloads[file.path]?.path ?? reviewedDownloads[file.path]?.path ?? file.path).split('.').pop().toLowerCase();
  return { doc: 'Word', docx: 'Word', pdf: 'PDF', ppt: 'PowerPoint', pptx: 'PowerPoint' }[ext] || ext.toUpperCase();
};

function hasDropboxPreviews(page) {
  return page.files?.some(previewFor) ?? false;
}

function appendFilePages(pages, dir, info, items) {
  const count = Math.ceil(items.length / pageSize);
  for (let page = 1; page <= count; page++) {
    pages.push({
      ...info, dir: groupPage(dir, page), groupDir: dir, page, count, total: items.length,
      files: items.slice((page - 1) * pageSize, page * pageSize)
    });
  }
}

function dropboxPages(lang, roots) {
  const pages = [];
  for (const collection of collections) {
    const levels = folders.get(collection.id);
    if (!levels.size) continue;
    const dir = roots[collection.section] + '/' + collection.id;
    const info = { name: collection[lang], section: collection.section };
    if (!collection.byGrade) {
      appendFilePages(pages, dir, info, [...levels.get(0)].sort(byTitle));
      continue;
    }
    const children = [...levels].sort(([a], [b]) => (a || 13) - (b || 13)).map(([grade, files]) => ({
      dir: dir + '/' + gradeDir(grade), name: gradeName(lang, grade), files
    }));
    pages.push({ ...info, dir, children });
    for (const child of children) {
      appendFilePages(pages, child.dir, { ...info, name: info.name + ' · ' + child.name,
        parentDir: dir, parentName: info.name }, [...child.files].sort(byTitle));
    }
  }
  // Retain bookmarked folders and page numbers that became empty after reclassification.
  for (const [id, grade, page] of [['phieu-bai-tap', 2, 1], ['chuyen-de', 12, 3], ['chuyen-de', 11, 2],
    ['chuyen-de', 10, 2], ['phieu-bai-tap', 9, 2]]) {
    const parentDir = roots.library + '/' + id;
    const dir = groupPage(parentDir + '/' + gradeDir(grade), page);
    if (pages.some(item => item.dir === dir)) continue;
    const parentName = collectionById.get(id)[lang];
    pages.push({ section: 'library', dir, parentName, parentDir, name: parentName + ' · ' + gradeName(lang, grade),
      movedTo: grade === 2 ? (lang === 'vi' ? 'vi/lop-2' : 'grade-2') : parentDir + '/' + gradeDir(grade) });
  }
  return pages;
}

function libraryArchive(lang) {
  const rows = [];
  for (const { id, section } of collections) {
    if (section !== 'library') continue;
    for (const [grade, files] of folders.get(id)) {
      for (const file of [...files].sort(byTitle)) {
        const title = fileTitle(file);
        const period = file.reviewed?.period || '';
        rows.push([grade, id, title, dropboxDownloadUrl(file.path), fileKind(file),
          previewFor(file) || '', fileSize(lang, downloadBytes(file)), period,
          file.reviewed?.libraryNote || '']);
      }
    }
  }
  return rows;
}

function dropboxPageDescription(lang, page) {
  // Says how many files the folder holds, so the search result tells a parent or teacher what they will find (22/12/2026).
  const n = page.total || (page.children ? page.children.reduce((a, c) => a + c.files.length, 0) : 0);
  const count = n ? new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US').format(n) : '';
  if (lang === 'en') return page.name + (count ? ': ' + count + ' Vietnamese maths files' : ': Vietnamese maths files') + ' to view and download for free, for self-study and class revision.';
  return page.name + (count ? ': ' + count + ' tài liệu Toán' : ': tài liệu Toán') + ' để xem và tải về miễn phí, dùng cho tự học và ôn tập trên lớp.';
}

const groupPage = (dir, page) => page === 1 ? dir : dir + '/trang-' + page;

function renderDropboxCollections(lang, root, section) {
  const format = new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US');
  const items = collections.filter(({ id, section: area }) => area === section && folders.get(id).size);
  return '<section class="prose"><h2>' + (lang === 'vi' ? 'Duyệt theo thư mục' : 'Browse by category') + '</h2><ul>' +
    items.map(({ id, [lang]: label }) => {
      const count = [...folders.get(id).values()].reduce((total, level) => total + level.length, 0);
      return '<li><a href="' + url(root + '/' + id) + '">' + esc(label) + '</a> (' + format.format(count) + ')</li>';
    }).join('') + '</ul></section>';
}

function renderDropboxPage(lang, page) {
  const vi = lang === 'vi';
  const format = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-US');
  if (page.movedTo) {
    const notice = vi ? 'Tài liệu ở trang này đã được phân loại lại.' : 'These resources have been reclassified.';
    const label = page.movedTo.endsWith('-2') ? (vi ? 'Học Toán lớp 2' : 'Grade 2 maths') : (vi ? 'Mở thư mục đã cập nhật' : 'Open updated folder');
    return '<p>' + notice + '</p><a class="btn" href="' + url(page.movedTo) + '">' + label + '</a>';
  }
  if (page.children) {
    return '<div class="prose"><ul>' + page.children.map((entry) =>
      '<li><a href="' + url(entry.dir) + '">' + esc(entry.name) + '</a> (' + format.format(entry.files.length) + ')</li>'
    ).join('') + '</ul></div>';
  }
  const navigation = page.count > 1
    ? `<nav aria-label="${vi ? 'Các trang trong thư mục' : 'Pages in this folder'}"><ul>
      ${Array.from({ length: page.count }, (_, i) => i + 1).map((n) =>
        `<li><a href="${url(groupPage(page.groupDir, n))}"${n === page.page ? ' aria-current="page"' : ''}>${vi ? 'Trang' : 'Page'} ${n}</a></li>`).join('')}
      </ul></nav>` : '';
  return `<div class="prose"><p>${format.format(page.total)} ${vi ? 'tệp trong thư mục' : 'files in this folder'}</p>
    <ul class="dropbox-archive-files">${page.files.map((file) => {
      const download = dropboxDownloadUrl(file.path);
      const digitized = digitizedBySource.get(file.path) || [];
      const updatedMidterm = vi && file.path.startsWith('Lớp 12/Bộ đề minh họa đề giữa kì 1 Toán 12.')
          ? ' <a href="/vi/giua-hk1/tai-ve/#minh-hoa-12">Bản hiệu chỉnh · 5 đề và lời giải có thang điểm</a>' : '';
        const secondPack = vi && ({
          'Lớp 06/bo-de-giua-hoc-ki-2-toan-6-ket-noi-tri-thuc-voi-cuoc-song-cau-truc-moi.pdf':'kn-6',
          'Lớp 09/TUYỂN TẬP ĐỀ GIỮA KÌ 2 TOÁN 9.pdf':'hn-9',
          'Lớp 10/10-de-kiem-tra-giua-hoc-ki-2-toan-10-ket-noi-tri-thuc-voi-cuoc-song.pdf':'kn-10'
        })[file.path.normalize('NFC')];
        const finalPack = vi && ({
          "Lớp 05/24-de-on-tap-mon-toan-cuoi-nam-lop-5_45202515.docx": "nam-5",
          "Lớp 07/thuvienhoclieu.com-Bo-10-de-on-tap-cuoi-HK2-Toan-7-nam-25-26.docx": "on-7",
          "Lớp 09/thuvienhoclieu.com-Bo-15-De-kiem-tra-cuoi-HK2-Toan-9-CTM-2025-co-dap-an-ma-tran-dac-ta.docx": "on-9",
          "Lớp 10/10-de-on-tap-cuoi-hoc-ki-2-toan-10-ket-noi-tri-thuc-voi-cuoc-song-70-tn-30-tl.pdf": "kn-10",
          "Lớp 10/bo-de-kiem-tra-cuoi-ky-2-toan-10-knttvcs-nam-hoc-2024-2025.pdf": "tt-10",
          "Lớp 10/thuvienhoclieu.com-Bo-10-de-kiem-tra-HK2-Toan-10-nam-25-26.docx": "on-10",
          "Lớp 11/thuvienhoclieu.com-Bo-10-de-kiem-tra-HK2-Toan-11-nam-25-26. Đăng.1.docx": "kt-11",
          "Lớp 11/thuvienhoclieu.com-Bo-10-de-kiem-tra-HK2-Toan-11-nam-25-26. Đăng.docx": "kt-11",
          "Lớp 11/thuvienhoclieu.com-Bo-10-de-on-tap-HK2-Toan-11-nam-25-26.docx": "on-11",
          "Lớp 11/thuvienhoclieu.com-Bo-de-kiem-tra-cuoi-HK2-Toan-11-CTM-2025.docx": "ct-11"
})[file.path.normalize('NFC')];
        const online = (finalPack ? ' <a href="/vi/cuoi-hk2/tai-ve/#'+finalPack+'">Tải đề và lời giải có thang điểm · Word, PDF</a>' : '') + (secondPack ? ' <a href="/vi/giua-hk2/tai-ve/#'+secondPack+'">Tải đề và lời giải có thang điểm · Word, PDF</a>' : '') + updatedMidterm + digitized.map((sheet) => {
        const label = digitized.length === 1
          ? (vi ? 'Xem bản số hóa' : 'View digitized version')
          : sheet.tieu_de;
        return ' <a href="/' + (vi ? 'vi/tai-lieu/' : 'resources/') + sheet.slug + '/">' + esc(label) + '</a>';
      }).join('');
      const size = fileSize(lang, downloadBytes(file));
      const title = fileTitle(file);
      const companionPath = file.reviewed?.companion;
      const companion = companionPath
        ? ` <a href="${esc(dropboxDownloadUrl(companionPath))}" lang="vi">${esc(reviewedTitles[companionPath].title)}</a>`
        : '';
      // hover = scrollable quick preview, click = the whole document with the download button (10/12/2026)
      // The row is the link alone, without size or description (24/12/2026); the viewer's download button shows the size.
      const preview = previewFor(file);
      const viewer = preview
        ? ` data-dropbox-preview="${esc(preview)}" data-preview-kind="${esc(fileKind(file))}" data-preview-size="${esc(size)}"` : '';
      return `<li${viewer}><a href="${esc(download)}"${preview ? ' data-preview-open' : ''} lang="vi">${esc(title)}</a>${online}${companion}</li>`;
    }).join('')}</ul>${navigation}</div>${hasDropboxPreviews(page) ? renderPreviewPanel(lang) : ''}`;
}

module.exports = { libraryArchive, dropboxPages, dropboxPageDescription, dropboxDownloadUrl, dropboxSourceUrl, hasDropboxPreviews, renderDropboxCollections, renderDropboxPage, wordPreviewJobs, wordPreviewKey };
