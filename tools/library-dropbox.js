'use strict';

const { esc } = require('./render.js');
const files = require('../data/library-dropbox.json');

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
  groups.get(group).push({ path, name, bytes, folder: parts.slice(1, -1).join(' / ') });
}

if (new Set([...groups.keys()].map(slug)).size !== groups.size) throw new Error('Nhóm kho Dropbox bị trùng đường dẫn');

const examFiles = new Map();
for (const list of groups.values()) {
  for (const file of list) {
    const hsg = /^\s*G\d+-HSG(10|11|12)-\d{2}-\d{2}-/i.exec(file.name);
    if (!hsg) continue;
    const grade = Number(hsg[1]);
    if (!examFiles.has(grade)) examFiles.set(grade, []);
    examFiles.get(grade).push(file);
  }
}

function dropboxSourceUrl(path) {
  if (!paths.has(path)) throw new Error('Không tìm thấy tệp gốc: ' + path);
  return origin + path.split('/').map(encodeURIComponent).join('/');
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
  return pages;
}

const groupPage = (dir, page) => page === 1 ? dir : dir + '/trang-' + page;

function renderDropboxPage(lang, page) {
  const vi = lang === 'vi';
  const root = dropboxLibraryDir(lang);
  const examRoot = dropboxExamDir(lang);
  const format = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-US');
  if (page.root) {
    return `<div class="prose"><p>${format.format(files.length)} ${vi ? 'tệp gốc theo thư mục nguồn.' : 'original files by source folder.'}</p>
      <p><a href="${url(examRoot)}">${vi ? 'Đề học sinh giỏi Toán lớp 10–12' : 'Competition papers for grades 10–12'}</a></p>
      <ul>${[...groups].map(([name, list]) => `<li><a href="${url(root + '/' + slug(name))}" lang="vi">${esc(name)}</a>
        <span> (${format.format(list.length)})</span></li>`).join('')}</ul></div>`;
  }
  if (page.examRoot) {
    const total = [...examFiles.values()].reduce((sum, list) => sum + list.length, 0);
    return `<div class="prose"><p>${format.format(total)} ${vi ? 'tệp đề và hướng dẫn giải từ kho gốc.' : 'original papers and solution files.'}</p>
      <ul>${[...examFiles].sort(([a], [b]) => a - b).map(([grade, list]) =>
        `<li><a href="${url(examRoot + '/lop-' + grade)}">${vi ? 'Lớp' : 'Grade'} ${grade}</a> (${format.format(list.length)})</li>`).join('')}</ul></div>`;
  }
  const navigation = page.count > 1
    ? `<nav aria-label="${vi ? 'Các trang trong thư mục' : 'Pages in this folder'}"><ul>
      ${Array.from({ length: page.count }, (_, i) => i + 1).map((n) =>
        `<li><a href="${url(groupPage(page.groupDir, n))}"${n === page.page ? ' aria-current="page"' : ''}>${vi ? 'Trang' : 'Page'} ${n}</a></li>`).join('')}
      </ul></nav>` : '';
  return `<div class="prose"><p>${format.format(page.total)} ${vi ? 'tệp trong thư mục' : 'files in this folder'}</p>
    <ul>${page.files.map((file) => {
      const download = dropboxSourceUrl(file.path);
      const size = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-US', { maximumFractionDigits: 1 }).format(file.bytes / 1024);
      const folder = file.folder ? ` <small lang="vi">${esc(file.folder)}</small>` : '';
      return `<li><a href="${esc(download)}" lang="vi">${esc(file.name)}</a> <span>(${size} KB)</span>${folder}</li>`;
    }).join('')}</ul>${navigation}</div>`;
}

module.exports = { dropboxLibraryDir, dropboxExamDir, dropboxPages, dropboxSourceUrl, renderDropboxPage };
