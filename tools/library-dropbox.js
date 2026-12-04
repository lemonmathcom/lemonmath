'use strict';

const { esc } = require('./render.js');
const files = require('../data/library-dropbox.json');
const reviewedDownloads = require('../data/library-dropbox-downloads.json');
const reviewedOrigin = 'https://kho-goc.lemonmath.com/tai-lieu/kho-dropbox-da-ra-soat-20261204/';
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
const dropboxLibraryDir = (lang) => lang === 'vi' ? 'vi/tai-lieu/kho-dropbox' : 'resources/dropbox-archive';
const dropboxExamDir = (lang) => dropboxLibraryDir(lang) + '/de-thi';
const url = (path) => '/' + path + '/';
const groups = new Map();
const paths = new Set();
const slug = (name) => name.toLowerCase().replaceAll('đ', 'd').normalize('NFD')
  .replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

for (const [path, bytes] of files) {
  const parts = path.split('/');
  const group = parts[0];
  const name = parts.at(-1);
  if (paths.has(path) || !Number.isSafeInteger(bytes) || bytes < 0 || parts.length < 2 ||
      parts.some((part) => !part || part === '.' || part === '..' || part.includes('\\')) ||
      !/\.(docx?|pdf|pptx?)$/i.test(name)) throw new Error('Tệp không hợp lệ trong kho Dropbox');
  paths.add(path);
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push({ path, name, bytes, folder: parts.slice(1, -1).join(' / '),
    reviewed: Object.hasOwn(reviewedTitles, path) ? reviewedTitles[path] : undefined });
}

if (new Set([...groups.keys()].map(slug)).size !== groups.size) throw new Error('Nhóm kho Dropbox bị trùng đường dẫn');
for (const [path, entry] of Object.entries(reviewedTitles)) {
  if (!paths.has(path) || !entry.title || !entry.description ||
      (entry.examCollection && !/^(?:lop-(?:[1-9]|1[0-2])|tuyen-sinh-(?:6|10)|tot-nghiep-thpt|kiem-tra-hoc-ki|de-luyen)$/.test(entry.examCollection)) ||
      (entry.companion && (!paths.has(entry.companion) || reviewedTitles[entry.companion]?.companion !== path))) {
    throw new Error('Thông tin tệp đã rà soát không hợp lệ: ' + path);
  }
}

const examFiles = new Map();
const examCollections = [
  { id: 'tuyen-sinh-10', vi: 'Đề và bộ đề tuyển sinh lớp 10', en: 'Grade 10 entrance papers', items: [],
    pattern: /\b(?:tuyen-sinh-(?:vao-)?(?:lop-)?10|vao-(?:lop-)?10)\b/ },
  { id: 'tuyen-sinh-6', vi: 'Đề tuyển sinh lớp 6 môn Toán', en: 'Grade 6 maths entrance papers', items: [] },
  { id: 'tot-nghiep-thpt', vi: 'Đề và bộ đề tốt nghiệp THPT', en: 'High school graduation papers', items: [],
    pattern: /\b(?:tot-nghiep-thpt|thpt-quoc-gia|thpt-qg|thi-thu-tn)\b/ },
  { id: 'kiem-tra-hoc-ki', vi: 'Đề kiểm tra giữa kỳ và cuối kỳ môn Toán', en: 'Midterm and end-of-term maths papers', items: [], byGrade: true },
  { id: 'de-luyen', vi: 'Đề luyện và đề khảo sát môn Toán', en: 'Maths practice and assessment papers', items: [], byGrade: true }
];
const learningCollections = [
  { id: 'chuyen-de', category: 'kho-tai-lieu', vi: 'Chuyên đề và đề cương môn Toán', en: 'Maths topics and revision guides', grades: new Map() },
  { id: 'phieu-bai-tap', category: 'kho-phieu', vi: 'Phiếu bài tập Toán theo lớp', en: 'Maths worksheets by grade', grades: new Map() }
];
for (const list of groups.values()) {
  for (const file of list) {
    const learning = learningCollections.find((entry) => entry.category === file.reviewed?.category);
    if (learning) {
      const grade = file.reviewed.grade || 0;
      if (!learning.grades.has(grade)) learning.grades.set(grade, []);
      learning.grades.get(grade).push(file);
    }
    const reviewedCollection = file.reviewed?.examCollection;
    const hsg = reviewedCollection ? /^lop-([1-9]|1[0-2])$/.exec(reviewedCollection)
      : /^\s*G\d+-HSG(10|11|12)-\d{2}-\d{2}-/i.exec(file.name);
    if (!hsg) {
      const title = slug(file.name);
      if (!reviewedCollection && (!/(?:^|-)(?:bo-de|de-thi|de-tham-khao|de-minh-hoa|de-on-thi|de-vao|thi-thu)(?:-|$)/.test(title)
        || /(?:^|-)(?:lich-su|ngu-van|tieng-anh|ma-tran|chuyen-de)(?:-|$)/.test(title))) continue;
      const collection = examCollections.find((entry) => reviewedCollection
        ? entry.id === reviewedCollection : entry.pattern?.test(title));
      if (collection) collection.items.push(file);
      continue;
    }
    const grade = Number(hsg[1]);
    if (!examFiles.has(grade)) examFiles.set(grade, []);
    examFiles.get(grade).push(file);
  }
}

function learningTitle(lang, collection, grade) {
  if (!grade) return lang === 'vi' ? 'Toán dùng chung nhiều lớp' : 'Maths for multiple grades';
  if (lang === 'en') return collection.id === 'phieu-bai-tap' ? `Grade ${grade} maths worksheets` : `Grade ${grade} maths revision guides`;
  return collection.id === 'phieu-bai-tap' ? `Bài tập Toán lớp ${grade} theo chủ đề` : `Chuyên đề và đề cương Toán lớp ${grade}`;
}

const learningGradeDir = (root, collection, grade) => `${root}/${collection.id}/${grade ? 'lop-' + grade : 'dung-chung'}`;
const byTitle = (a, b) => a.reviewed.title.localeCompare(b.reviewed.title, 'vi', { numeric: true });

function examGradeTitle(lang, collection, grade) {
  if (collection.id === 'kiem-tra-hoc-ki') {
    return lang === 'vi' ? `Đề kiểm tra giữa kỳ, cuối kỳ Toán lớp ${grade}` : `Grade ${grade} midterm and end-of-term maths papers`;
  }
  return lang === 'vi' ? `Đề luyện và đề khảo sát Toán lớp ${grade}` : `Grade ${grade} maths practice and assessment papers`;
}

function dropboxSourceUrl(path) {
  if (!paths.has(path)) throw new Error('Không tìm thấy tệp gốc: ' + path);
  return origin + path.split('/').map(encodeURIComponent).join('/');
}

function dropboxDownloadUrl(path) {
  const reviewed = reviewedDownloads[path];
  return reviewed ? reviewedOrigin + reviewed.path.split('/').map(encodeURIComponent).join('/') : dropboxSourceUrl(path);
}

function previewFor(path) {
  const reviewed = reviewedDownloads[path];
  return /^[a-z0-9-]+\.pdf$/i.test(reviewed?.path ?? '') ? reviewed.path : undefined;
}

function hasDropboxPreviews(page) {
  return page.files?.some((file) => previewFor(file.path)) ?? false;
}

function renderPreviewPanel(vi) {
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

function appendFilePages(pages, dir, info, items) {
  const count = Math.ceil(items.length / pageSize);
  for (let page = 1; page <= count; page++) {
    pages.push({
      ...info, dir: groupPage(dir, page), groupDir: dir, page, count, total: items.length,
      files: items.slice((page - 1) * pageSize, page * pageSize)
    });
  }
}

function dropboxPages(lang) {
  const root = dropboxLibraryDir(lang);
  const examRoot = dropboxExamDir(lang);
  const pages = [{ dir: root, root: true }, { dir: examRoot, examRoot: true }];
  for (const [name, items] of groups) {
    appendFilePages(pages, root + '/' + slug(name), { name }, items);
  }
  for (const [grade, items] of [...examFiles].sort(([a], [b]) => a - b)) {
    const name = lang === 'vi' ? 'Đề học sinh giỏi Toán ' + grade : 'Grade ' + grade + ' maths competition papers';
    appendFilePages(pages, examRoot + '/lop-' + grade, { name, exam: true }, items);
  }
  for (const collection of examCollections) {
    const dir = examRoot + '/' + collection.id;
    if (!collection.byGrade) {
      appendFilePages(pages, dir, { name: collection[lang], exam: true }, collection.items);
    } else if (collection.items.length) {
      const grades = [...new Set(collection.items.map((item) => item.reviewed.grade))].sort((a, b) => a - b);
      const children = grades.map((grade) => ({
        dir: dir + '/lop-' + grade, name: examGradeTitle(lang, collection, grade),
        files: collection.items.filter((item) => item.reviewed.grade === grade).sort(byTitle)
      }));
      pages.push({ dir, name: collection[lang], exam: true, examChildren: children });
      for (const child of children) {
        appendFilePages(pages, child.dir, { name: child.name, exam: true, learningDir: dir, learningName: collection[lang] }, child.files);
      }
    }
  }
  for (const collection of learningCollections.filter((entry) => entry.grades.size)) {
    const dir = root + '/' + collection.id;
    pages.push({ dir, name: collection[lang], learningRoot: collection });
    for (const [grade, items] of [...collection.grades].sort(([a], [b]) => a - b)) {
      appendFilePages(pages, learningGradeDir(root, collection, grade), {
        name: learningTitle(lang, collection, grade), learningDir: dir, learningName: collection[lang]
      }, [...items].sort(byTitle));
    }
  }
  return pages;
}

function dropboxPageDescription(lang, page) {
  if (lang === 'en') {
    if (page.exam || page.examRoot) return 'Find original Vietnamese maths exams, practice papers and available solutions.';
    if (page.learningDir || page.learningRoot) return `${page.name} from the Lemonmath archive, with topic-based downloads.`;
    return 'Browse original maths files by source folder, with exam papers and worksheets organised for study.';
  }
  if (page.exam) return `${page.name}. Tìm đề theo năm học và đơn vị ra đề, xem phần đáp án hoặc lời giải khi có.`;
  if (page.examRoot) return 'Tìm đề kiểm tra Toán theo học kỳ, đề thi vào lớp 10, đề tốt nghiệp THPT và đề học sinh giỏi từ kho gốc.';
  if (page.learningDir || page.learningRoot) return `${page.name}. Tìm tài liệu theo lớp, chủ đề và phần đáp án hoặc lời giải đã xác minh.`;
  if (page.root) return 'Tìm đề thi Toán, đề cương ôn tập, chuyên đề và phiếu bài tập theo lớp trong Kho tệp gốc Dropbox của Lemonmath.';
  return `Tải tài liệu từ thư mục ${page.name} trong Kho tệp gốc Dropbox của Lemonmath.`;
}

const groupPage = (dir, page) => page === 1 ? dir : dir + '/trang-' + page;

function renderDropboxPage(lang, page) {
  const vi = lang === 'vi';
  const root = dropboxLibraryDir(lang);
  const examRoot = dropboxExamDir(lang);
  const format = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-US');
  if (page.root) {
    return `<div class="prose"><p>${format.format(files.length)} ${vi ? 'tệp gốc theo thư mục nguồn.' : 'original files by source folder.'}</p>
      <ul><li><a href="${url(examRoot)}">${vi ? 'Đề thi Toán từ kho gốc' : 'Maths exam papers from the archive'}</a></li>
      ${learningCollections.filter((entry) => entry.grades.size).map((entry) =>
        `<li><a href="${url(root + '/' + entry.id)}">${esc(entry[lang])}</a></li>`).join('')}</ul>
      <ul>${[...groups].map(([name, list]) => `<li><a href="${url(root + '/' + slug(name))}" lang="vi">${esc(name)}</a>
        <span> (${format.format(list.length)})</span></li>`).join('')}</ul></div>`;
  }
  if (page.learningRoot) {
    const collection = page.learningRoot;
    return `<div class="prose"><ul>${[...collection.grades].sort(([a], [b]) => a - b).map(([grade, items]) =>
      `<li><a href="${url(learningGradeDir(root, collection, grade))}">${esc(learningTitle(lang, collection, grade))}</a>
      (${format.format(items.length)})</li>`).join('')}</ul></div>`;
  }
  if (page.examChildren) {
    return `<div class="prose"><ul>${page.examChildren.map((entry) =>
      `<li><a href="${url(entry.dir)}">${esc(entry.name)}</a> (${format.format(entry.files.length)})</li>`).join('')}</ul></div>`;
  }
  if (page.examRoot) {
    const total = [...examFiles.values(), ...examCollections.map((collection) => collection.items)]
      .reduce((sum, list) => sum + list.length, 0);
    return `<div class="prose"><p>${format.format(total)} ${vi ? 'tệp đề và hướng dẫn giải từ kho gốc.' : 'original papers and solution files.'}</p>
      <ul>${[...examFiles].sort(([a], [b]) => a - b).map(([grade, list]) =>
        `<li><a href="${url(examRoot + '/lop-' + grade)}">${vi ? 'Lớp' : 'Grade'} ${grade}</a> (${format.format(list.length)})</li>`).join('')}</ul>
      <ul>${examCollections.filter((collection) => collection.items.length).map((collection) =>
        `<li><a href="${url(examRoot + '/' + collection.id)}">${esc(collection[lang])}</a> (${format.format(collection.items.length)})</li>`).join('')}</ul></div>`;
  }
  const navigation = page.count > 1
    ? `<nav aria-label="${vi ? 'Các trang trong thư mục' : 'Pages in this folder'}"><ul>
      ${Array.from({ length: page.count }, (_, i) => i + 1).map((n) =>
        `<li><a href="${url(groupPage(page.groupDir, n))}"${n === page.page ? ' aria-current="page"' : ''}>${vi ? 'Trang' : 'Page'} ${n}</a></li>`).join('')}
      </ul></nav>` : '';
  return `<div class="prose"><p>${format.format(page.total)} ${vi ? 'tệp trong thư mục' : 'files in this folder'}</p>
    <ul>${page.files.map((file) => {
      const download = dropboxDownloadUrl(file.path);
      const digitized = digitizedBySource.get(file.path) || [];
      const online = digitized.map((sheet) => {
        const label = digitized.length === 1
          ? (vi ? 'Xem bản số hóa' : 'View digitized version')
          : sheet.tieu_de;
        return ' <a href="/' + (vi ? 'vi/tai-lieu/' : 'resources/') + sheet.slug + '/">' + esc(label) + '</a>';
      }).join('');
      const size = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-US', { maximumFractionDigits: 1 }).format((reviewedDownloads[file.path]?.bytes ?? file.bytes) / 1024);
      const folder = file.folder ? ` <small lang="vi">${esc(file.folder)}</small>` : '';
      const title = file.reviewed?.title || file.name;
      const description = file.reviewed ? ` <span lang="vi">${esc(file.reviewed.description)}</span>` : '';
      const companionPath = file.reviewed?.companion;
      const companion = companionPath
        ? ` <a href="${esc(dropboxDownloadUrl(companionPath))}" lang="vi">${esc(reviewedTitles[companionPath].title)}</a>`
        : '';
      const preview = previewFor(file.path);
      const pdf = preview ? ` data-dropbox-preview="${esc(preview)}"` : '';
      const button = preview
        ? ` <button type="button" class="dropbox-preview-trigger" aria-controls="dropbox-preview" aria-expanded="false" hidden>${vi ? 'Xem nhanh' : 'Quick preview'}</button>`
        : '';
      return `<li${pdf}><a href="${esc(download)}" lang="vi">${esc(title)}</a>${button} <span>(${size} KB)</span>${folder}${online}${description}${companion}</li>`;
    }).join('')}</ul>${navigation}</div>${hasDropboxPreviews(page) ? renderPreviewPanel(vi) : ''}`;
}

module.exports = { dropboxLibraryDir, dropboxExamDir, dropboxPages, dropboxPageDescription, dropboxSourceUrl, hasDropboxPreviews, renderDropboxPage };
