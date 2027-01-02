'use strict';
/*
 * Picture folders kept in R2 (24/12/2026, chủ dự án đồng ý chuyển hình sang kho R2 để giảm số tệp của web).
 * Folders, bucket and address: site/r2-images.json. The pictures stay in this repository as before; only the copy
 * that Cloudflare Workers would hold as site files moves to R2, where site/image-store.mjs reads it.
 *
 *   node tools/r2-images.js upload <root>    send new or changed pictures of <root>/assets/… to R2, then check them all
 *   node tools/r2-images.js publish <dist>   upload, then point the "direct" folders in the HTML at the store and take
 *                                            the folders out of <dist> (run just before "wrangler deploy")
 *
 * Downloads (01/01/2027, same reason): with "publish", every PDF, Word and ZIP file of <dist> ("documents" in
 * site/r2-images.json) also goes to R2 under tep-web/<path> and leaves <dist>; site/document-store.mjs serves it at the
 * same address. They are made by the build (exam packs unzipped from tools/*-files, papers, worksheets), so "upload" on
 * the repository does not send them.
 *
 * Full-text search (02/01/2027, same reason, about 2,200 files): with "publish", <dist>/pagefind/ goes to R2 under
 * tim-kiem-web/pagefind/… and leaves <dist>; site/search-store.mjs serves it at /pagefind/… ("search" in r2-images.json).
 * Pagefind names most files by their content, so each build adds new names: files no longer in the build are deleted
 * from the store once they are older than "keepDays" (a reader in the middle of a search still finds the old ones).
 *
 * If a picture cannot be uploaded or checked, nothing is taken out of <dist> and the command fails, so the live site
 * stays as it is. Pictures deleted from the repository stay in the store at their old address (nothing links to them).
 * Needs CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID.
 */
const fs = require('fs');
const path = require('path');
const { createHash } = require('crypto');
const config = require('../site/r2-images.json');

const TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.gif': 'image/gif' };
const DOC_TYPES = { '.pdf': 'application/pdf', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', '.zip': 'application/zip' };
const DOCS = config.documents || { prefix: 'tep-web/', types: [] };
const SAFE_NAME = /^[A-Za-z0-9._/-]+$/;
const SEARCH = config.search || null;
const SEARCH_TYPES = { '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
const DAY_MS = 86400000;
const WORKERS = 6, GAP_MS = 320;   // Cloudflare's API takes about 1,200 requests in 5 minutes for the whole account
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function filesIn(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) filesIn(p, out); else out.push(p);
  }
  return out;
}

/* Pictures of <root> that belong in the store: [{ file, name: 'assets/img/…', md5 }] */
function pictures(root) {
  const rows = [];
  for (const folder of config.folders) {
    for (const file of filesIn(path.join(root, folder))) {
      const name = path.relative(root, file).split(path.sep).join('/');
      if (!TYPES[path.extname(name).toLowerCase()]) continue;   // anything else stays a file of the site
      if (!SAFE_NAME.test(name)) throw new Error('Tên hình chỉ dùng chữ không dấu, số, dấu chấm, gạch: ' + name);
      rows.push({ file, name, key: config.prefix + name, type: TYPES[path.extname(name).toLowerCase()], md5: createHash('md5').update(fs.readFileSync(file)).digest('hex') });
    }
  }
  return rows;
}

/* Downloads of a built site: [{ file, name: 'vi/…/x.pdf', key: 'tep-web/vi/…/x.pdf', type, md5 }] */
const isDocument = (name) => DOCS.types.includes(path.extname(name).slice(1).toLowerCase()) && !!DOC_TYPES[path.extname(name).toLowerCase()];
function documents(root) {
  const rows = [];
  for (const file of filesIn(root)) {
    const name = path.relative(root, file).split(path.sep).join('/');
    if (!isDocument(name) || name.startsWith('api/')) continue;
    if (!SAFE_NAME.test(name)) throw new Error('Tên tệp tải về chỉ dùng chữ không dấu, số, dấu chấm, gạch: ' + name);
    rows.push({ file, name, key: DOCS.prefix + name, type: DOC_TYPES[path.extname(name).toLowerCase()], md5: createHash('md5').update(fs.readFileSync(file)).digest('hex') });
  }
  return rows;
}

/* The search index of a built site: [{ file, name: 'pagefind/…', key: 'tim-kiem-web/pagefind/…', type, md5 }] */
function searchFiles(root) {
  if (!SEARCH) return [];
  return filesIn(path.join(root, SEARCH.folder)).map((file) => {
    const name = path.relative(root, file).split(path.sep).join('/');
    if (!SAFE_NAME.test(name)) throw new Error('Tên tệp tìm kiếm chỉ dùng chữ không dấu, số, dấu chấm, gạch: ' + name);
    return { file, name, key: SEARCH.prefix + name, type: SEARCH_TYPES[path.extname(name).toLowerCase()] || 'application/octet-stream', md5: createHash('md5').update(fs.readFileSync(file)).digest('hex') };
  });
}
const cacheFor = (key) => key.startsWith(DOCS.prefix) ? 'public, max-age=3600'
  : SEARCH && key.startsWith(SEARCH.prefix) ? (/\/(fragment|index)\/|\.pf_meta$/.test(key) ? 'public, max-age=86400' : 'public, max-age=300')
  : 'public, max-age=86400';

function api(token, account) {
  const base = 'https://api.cloudflare.com/client/v4/accounts/' + account + '/r2/buckets/' + config.bucket + '/objects';
  let next = 0;
  async function call(url, options, tries = 6) {
    for (let i = 1; ; i++) {
      const at = Math.max(Date.now(), next);
      next = at + GAP_MS;
      await wait(at - Date.now());
      let status = 0, text = '';
      try {
        const res = await fetch(url, { ...options, headers: { Authorization: 'Bearer ' + token, ...options.headers }, signal: AbortSignal.timeout(60000) });
        status = res.status;
        text = await res.text();
        if (res.ok) return JSON.parse(text);
      } catch (error) { text = error.message; }
      if (i >= tries || (status && status !== 429 && status < 500)) throw new Error('Cloudflare trả lời ' + (status || 'lỗi mạng') + ': ' + text.slice(0, 200));
      await wait(status === 429 ? 60000 : 1500 * i);
    }
  }
  return {
    async list(prefix = config.prefix) {
      const found = new Map();
      for (let cursor = ''; ;) {
        const page = await call(base + '?per_page=1000&prefix=' + encodeURIComponent(prefix) + (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''), {});
        for (const object of page.result) {
          found.set(object.key, String(object.etag).replace(/"/g, ''));
          if (object.last_modified) (found.dates || (found.dates = new Map())).set(object.key, Date.parse(object.last_modified));
        }
        const info = page.result_info || {};
        if (!info.is_truncated || !info.cursor) return found;
        cursor = info.cursor;
      }
    },
    put(row) {
      return call(base + '/' + row.key.split('/').map(encodeURIComponent).join('/'), {
        method: 'PUT',
        headers: { 'Content-Type': row.type, 'Cache-Control': cacheFor(row.key) },
        body: fs.readFileSync(row.file)
      });
    },
    remove(key) {
      return call(base + '/' + key.split('/').map(encodeURIComponent).join('/'), { method: 'DELETE' });
    }
  };
}

const missingFrom = (rows, found) => rows.filter((row) => found.get(row.key) !== row.md5);

async function listAll(store, withDocuments) {
  const found = await store.list(config.prefix);
  if (withDocuments) {
    for (const prefix of [DOCS.prefix].concat(SEARCH ? [SEARCH.prefix] : [])) {
      const part = await store.list(prefix);
      for (const [key, etag] of part) found.set(key, etag);
      if (part.dates) for (const [key, at] of part.dates) (found.dates || (found.dates = new Map())).set(key, at);
    }
  }
  return found;
}

/* withDocuments: also the PDF, Word and ZIP files of <root> (a built site) */
async function upload(root, store, withDocuments = false) {
  const shown = pictures(root), docs = withDocuments ? documents(root) : [], search = withDocuments ? searchFiles(root) : [];
  const rows = shown.concat(docs, search);
  const before = await listAll(store, withDocuments);
  const todo = missingFrom(rows, before);
  console.log('Hình trên kho R2: cần ' + shown.length + ', đã có đúng ' + (shown.length - missingFrom(shown, before).length) + ', phải tải lên ' + missingFrom(shown, before).length + '.');
  if (withDocuments) console.log('Tệp tải về (PDF, Word, ZIP) trên kho R2: cần ' + docs.length + ', đã có đúng ' + (docs.length - missingFrom(docs, before).length) + ', phải tải lên ' + missingFrom(docs, before).length + '.');
  if (search.length) console.log('Chỉ mục tìm kiếm trên kho R2: cần ' + search.length + ', đã có đúng ' + (search.length - missingFrom(search, before).length) + ', phải tải lên ' + missingFrom(search, before).length + '.');
  if (todo.length) {
    const queue = todo.slice();
    let done = 0;
    await Promise.all(Array.from({ length: WORKERS }, async () => {
      for (let row; (row = queue.shift());) {
        await store.put(row);
        if (++done % 250 === 0) console.log('  đã tải lên ' + done);
      }
    }));
    const left = missingFrom(rows, await listAll(store, withDocuments));
    if (left.length) throw new Error(left.length + ' tệp chưa đúng trên kho sau khi tải lên, ví dụ ' + left[0].name);
  }
  const names = new Set(rows.map((row) => row.key));
  const extra = [...before.keys()].filter((key) => !names.has(key) && !(SEARCH && key.startsWith(SEARCH.prefix)));
  if (extra.length) console.log('Trên kho còn ' + extra.length + ' tệp không còn trong dự án (để nguyên), ví dụ ' + extra[0]);
  return rows;
}

/* Old search files: in the store under the search prefix, not in this build, and older than keepDays. Only ever that
   prefix; an object with no date is kept. */
function staleSearchKeys(rows, found, now = Date.now()) {
  if (!SEARCH || !found.dates) return [];
  const names = new Set(rows.map((row) => row.key));
  const limit = now - (SEARCH.keepDays || 3) * DAY_MS;
  return [...found.keys()].filter((key) => key.startsWith(SEARCH.prefix) && key.slice(SEARCH.prefix.length).startsWith(SEARCH.folder)
    && !names.has(key) && found.dates.has(key) && found.dates.get(key) < limit);
}

async function pruneSearch(store, rows) {
  if (!SEARCH) return 0;
  const stale = staleSearchKeys(rows, await store.list(SEARCH.prefix));
  for (const key of stale) await store.remove(key);
  if (stale.length) console.log('Chỉ mục tìm kiếm: xoá ' + stale.length + ' tệp cũ (không còn trong bản dựng, quá ' + (SEARCH.keepDays || 3) + ' ngày) trên kho.');
  return stale.length;
}

/* In the HTML, src="/assets/img/library/x.jpg" -> the store's own address, cached near the reader and never counted as a
   Worker request. ?v= changes with the picture, so a new version is seen at once. */
function pointAtStore(html, versions) {
  return html.replace(/(\ssrc=")\/([^"?#]+)"/g, (all, start, name) =>
    versions.has(name) ? start + config.origin + config.prefix + name + '?v=' + versions.get(name) + '"' : all);
}

function takeOut(dist, rows) {
  const versions = new Map(rows.filter((row) => row.key.startsWith(config.prefix) && config.direct.some((folder) => row.name.startsWith(folder))).map((row) => [row.name, row.md5.slice(0, 8)]));
  let links = 0, pages = 0;
  for (const file of filesIn(dist)) {
    if (!file.endsWith('.html')) continue;
    const html = fs.readFileSync(file, 'utf8');
    if (!config.direct.some((folder) => html.includes('src="/' + folder))) continue;
    const next = pointAtStore(html, versions);
    if (next === html) continue;
    links += next.split(config.origin + config.prefix).length - html.split(config.origin + config.prefix).length;
    pages++;
    fs.writeFileSync(file, next);
  }
  for (const row of rows) fs.rmSync(row.file);
  return { links, pages };
}

async function main() {
  const [, , command, root] = process.argv;
  if (!['upload', 'publish'].includes(command) || !root) throw new Error('Cách dùng: node tools/r2-images.js upload|publish <thư mục>');
  const { CLOUDFLARE_API_TOKEN: token, CLOUDFLARE_ACCOUNT_ID: account } = process.env;
  if (!token || !account) throw new Error('Thiếu CLOUDFLARE_API_TOKEN hoặc CLOUDFLARE_ACCOUNT_ID.');
  const store = api(token, account);
  const rows = await upload(root, store, command === 'publish');
  if (command === 'upload') return;
  const { links, pages } = takeOut(root, rows);
  const docs = rows.filter((row) => row.key.startsWith(DOCS.prefix)).length;
  const search = SEARCH ? rows.filter((row) => row.key.startsWith(SEARCH.prefix)).length : 0;
  console.log('Đã bỏ ' + (rows.length - docs - search) + ' hình, ' + docs + ' tệp tải về và ' + search + ' tệp tìm kiếm khỏi bản đăng, trỏ thẳng ' + links + ' ảnh bìa ở ' + pages + ' trang sang kho. Bản đăng còn ' + filesIn(root).length + ' tệp.');
  await pruneSearch(store, rows);
}

module.exports = { config, pictures, documents, searchFiles, isDocument, upload, pointAtStore, takeOut, staleSearchKeys, pruneSearch };
if (require.main === module) main().catch((error) => { console.error('::error::' + error.message); process.exit(1); });
