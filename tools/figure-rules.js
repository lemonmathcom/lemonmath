'use strict';
/*
 * Câu hỏi thiếu hình (09/12/2026, chủ dự án: "nếu không tìm thấy hình minh họa thì cần loại bỏ câu đó ra khỏi web").
 *
 * Hai lỗi khác nhau, cùng một cách xử lí: câu bị bỏ khỏi Ngân hàng câu hỏi, công cụ tạo đề, Luyện tập, Đấu trường,
 * Lớp học (mọi chỗ lấy câu ra khỏi bài gốc của nó).
 *   1. Đề nhắc tới hình ("như hình vẽ", "hình bên", "theo biểu đồ trên", "as shown"…) mà trong đề và phương án
 *      không có hình, bảng nào (missingFigure, chạy đồng bộ, đọc được cả Markdown lẫn HTML đã dựng).
 *   2. Đề có <img> nhưng file hình không còn: hình trong repo (/assets/…) kiểm bằng ổ đĩa, hình ở nơi khác
 *      (tai-lieu.lemonmath.com, lemonmath.com/d/…) hỏi qua mạng một lần mỗi lượt dựng (checkImages, bất đồng bộ).
 *      Chỉ 404/410 hoặc trả về thứ không phải ảnh mới coi là mất; mất mạng thì giữ câu và cảnh báo, để một lần
 *      mạng chập chờn không xoá hàng trăm câu. LM_FIGURE_CHECK=0 thì bỏ bước hỏi qua mạng.
 *      Nhớ hình đã kiểm (23/12/2026, chủ dự án đồng ý): trước đây mỗi lượt dựng hỏi lại hơn 1.000 hình, 100 lượt một
 *      ngày thành hơn 100.000 yêu cầu "từ Mỹ" trong Cloudflare. Nay mỗi bản web đăng kèm danh sách hình còn tốt
 *      (CHECKED_FILE), lượt dựng sau, ở máy nào cũng vậy, tải danh sách đó và chỉ hỏi hình mới hoặc hình đã 3–6 ngày
 *      chưa kiểm. Hình mất không bao giờ được nhớ. Không tải được danh sách thì kiểm hết như cũ.
 *      LM_FIGURE_CHECK=full: kiểm lại mọi hình ngay.
 * Câu trong bài học vẫn ở nguyên trong bài (hình của bài nằm ngay phía trên), chỉ không được đưa đi chỗ khác.
 */
const fs = require('fs');
const path = require('path');
const { createHash } = require('crypto');

const ROOT = path.join(__dirname, '..');

// Hình, bảng hay đồ thị có ngay trong câu: ảnh Markdown/HTML, svg, bảng HTML hoặc bảng Markdown, khối :::graph.
const HAS_FIGURE = /<img\b|<svg\b|<table\b|<canvas\b|!\[[^\]]*\]\(|^[ \t]*\|.*\|[ \t]*$|^:::[ \t]*(?:graph|figure)/im;

// Đuôi của "như/theo/trong… hình": phải là một từ chỉ chính cái hình (vẽ, bên, dưới…) hoặc hết câu, để không bắt
// nhầm tên hình học ("trong hình bình hành", "theo hình thức lãi kép", "hình thứ hai").
// JavaScript's \b only knows ASCII letters: "là", "bên" end in a Vietnamese letter, so use a Unicode word end.
const END = String.raw`(?![\p{L}\p{N}_])`;
const TAIL = String.raw`(?: ?[.,;:)?]| ?$| (?:vẽ|bên|dưới|sau|trên|minh hoạ|minh họa|gốc|của đề|trong đề|đã cho|là|có|được|đã|gồm|thì|này|đó|ấy|kia|mở|cho|cho thấy|biểu diễn|thể hiện|mô tả|\d)${END})`;
const VI_FIGURE = new RegExp([
  String.raw`(?<!vẽ )hình vẽ`,
  String.raw`(?:như|theo|trong|ở|xem|quan sát|vào|từ|dựa vào|dựa trên|cho bởi) hình` + TAIL,
  String.raw`(?<!các )(?<!những )hình (?:bên|dưới đây|sau đây|minh hoạ|minh họa)${END}`,
  String.raw`(?:^|[.:] )cho hình sau`,
  String.raw`đồ thị (?:như hình|như sau|dưới đây|sau đây|bên dưới|ở hình|hình bên|trong hình)`,
  String.raw`(?:bảng biến thiên|bảng xét dấu|biểu đồ|sơ đồ|lưới ô vuông|tia số) (?:như hình|như sau|dưới đây|sau đây|bên dưới|bên)${END}`,
  // một biểu đồ, bảng số liệu… đặt ở chỗ khác (trong bài học, ở câu trước, trong đề gốc)
  String.raw`(?:theo|dựa vào|dựa trên|căn cứ vào|quan sát|nhìn vào|nhìn) (?:biểu đồ|đồ thị|sơ đồ|bảng)`,
  String.raw`xét (?:biểu đồ|sơ đồ|bảng (?:số liệu|thống kê|tần số|dữ liệu|biến thiên|xét dấu))`,
  String.raw`(?:biểu đồ|đồ thị|sơ đồ|bảng(?: số liệu| thống kê| tần số| dữ liệu)?) (?:ở |nói |đã cho )?(?:trên(?= ?[,.:;?)]| ?$)|dưới đây|bên dưới|sau đây)`,
  String.raw`(?:hình|biểu đồ|bảng|đồ thị|sơ đồ)[^.]{0,30}(?:trong|của|theo) (?:đề cương|đề gốc|tài liệu gốc)`,
  String.raw`hình gốc`
].join('|'), 'u');
const EN_FIGURE = new RegExp([
  String.raw`\bas shown\b`, String.raw`\bshown (?:below|above|in the|on the|here)\b`,
  String.raw`\b(?:in|on|from) the (?:figure|diagram|picture|drawing)\b`,
  String.raw`\bthe (?:figure|diagram|picture|drawing|chart|graph|table|pictogram|number line|grid|bar chart|pie chart|line graph) (?:below|above|shows|opposite)\b`,
  String.raw`\b(?:according to|use|using|look at|looking at|based on|read|reading|study) the (?:[a-z-]+ )?(?:chart|diagram|figure|picture|pictogram|tally chart|bar chart|pie chart|line graph|table)\b`,
  String.raw`\b(?:according to|look at|looking at|based on|read|reading|study) the graph\b(?! of)`
].join('|'), 'i');
// "Vẽ hình", "vẽ đồ thị": học sinh tự vẽ, chữ "hình vẽ" sau đó chỉ hình các em vừa vẽ.
const DRAW = /\bvẽ (?:hình|đồ thị|parabol|biểu đồ)|\bdraw\b|\bsketch\b/i;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
function plainText(source) {
  return String(source || '')
    .replace(/<annotation[^>]*>[\s\S]*?<\/annotation>/g, ' ')
    .replace(/<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (all, name) => name[0] === '#'
      ? String.fromCodePoint(name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1)))
      : ENTITIES[name.toLowerCase()] ?? all)
    .normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase();
}

/* '' when the question can stand on its own; otherwise the words that ask for a figure it does not have. */
function missingFigure(stem, options = []) {
  const parts = [stem, ...(options || [])].map((part) => String(part || ''));
  if (parts.some((part) => HAS_FIGURE.test(part))) return '';
  const text = plainText(stem);
  const match = VI_FIGURE.exec(text) || EN_FIGURE.exec(text);
  if (!match) return '';
  if (DRAW.test(text) && /hình vẽ|đồ thị/.test(match[0])) return '';
  return match[0].trim();
}

/* every <img src> / Markdown image in a piece of HTML or Markdown */
function imageSources(source) {
  const out = [];
  for (const m of String(source || '').matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/gi)) out.push(m[1]);
  for (const m of String(source || '').matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/g)) out.push(m[1]);
  return out;
}

const SITE = 'https://lemonmath.com';
/* 'ok' | 'missing' | 'remote' (needs a network check) for one image address */
function localImage(src) {
  if (/^data:image\//i.test(src)) return 'ok';
  if (/^https?:\/\//i.test(src)) return 'remote';
  if (src.startsWith('/d/')) return 'remote';                          // the document lookup (/d/…) is not built here
  if (!src.startsWith('/')) return 'ok';                               // relative: resolved and checked by the lesson build
  let file;
  try { file = decodeURIComponent(src.split(/[?#]/)[0]); } catch { return 'missing'; }
  const full = path.join(ROOT, file);
  if (!full.startsWith(ROOT + path.sep)) return 'missing';
  try { return fs.statSync(full).size > 0 ? 'ok' : 'missing'; } catch { return 'missing'; }
}
const remoteUrl = (src) => src.startsWith('/') ? SITE + src : src;

// Results of the network check of this build: url -> 'ok' | 'missing' | 'unknown'.
const remote = new Map();

// A CDN fallback can return an HTML error page with status 200, even for a .png.
function imageHeader(head, type) {
  const bytes = Buffer.from(head);
  const text = bytes.toString('utf8').replace(/^\uFEFF/, '').trimStart();
  if (/^(?:<\?xml[^>]*>\s*)?(?:<!--[\s\S]*?-->\s*)*<svg(?:\s|>)/i.test(text)) return true;
  if (!bytes.length || text.startsWith('<')) return false;
  if (bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a' ||
      bytes.subarray(0, 3).toString('hex') === 'ffd8ff' || /^GIF8[79]a/.test(text) ||
      (text.startsWith('RIFF') && bytes.toString('latin1', 8, 12) === 'WEBP')) return true;
  return /^image\/(?!png|jpeg|gif|webp|svg)/i.test(type);
}
async function probe(url, timeoutMs) {
  let last = 'unknown';
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, { headers: { Range: 'bytes=0-511', 'User-Agent': 'lemonmath-build' }, redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs) });
      if (response.status === 404 || response.status === 410) { await response.body?.cancel(); return 'missing'; }
      if (!response.ok) { last = 'unknown'; await response.body?.cancel(); continue; }
      const type = response.headers.get('content-type') || '';
      const head = new Uint8Array(await response.arrayBuffer()).subarray(0, 512);
      return imageHeader(head, type) ? 'ok' : 'missing';
    } catch { last = 'unknown'; }
    await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
  }
  return last;
}

/*
 * Images found good by an earlier build: { v: 1, ok: { <first 16 hex digits of sha256(url)>: <day checked> } }, a file
 * at the root of the published site. A day is a whole number of days since 1970 (UTC).
 */
const CHECKED_FILE = 'hinh-da-kiem.json';
const today = () => Math.floor(Date.now() / 86400000);
const imageKey = (url) => createHash('sha256').update(url).digest('hex').slice(0, 16);
// 3 to 6 days, fixed per image, so that the images are not all due on the same day
const keepDays = (key) => 3 + parseInt(key.slice(0, 2), 16) % 4;
const isFresh = (key, day, now) => Number.isInteger(day) && day <= now && now - day < keepDays(key);
const checkedOn = new Map();                                           // url -> day, only for images that are 'ok'

async function rememberedImages(timeoutMs) {
  try {
    const response = await fetch(SITE + '/' + CHECKED_FILE, { headers: { 'User-Agent': 'lemonmath-build' },
      signal: AbortSignal.timeout(timeoutMs) });
    if (!response.ok) { await response.body?.cancel(); return {}; }
    const list = await response.json();
    return list && list.v === 1 && list.ok && typeof list.ok === 'object' ? list.ok : {};
  } catch { return {}; }                                               // no list: every image is checked, as before
}

/* The list to publish with this build: the images it uses that are good, with the day each was last checked. */
function checkedImagesFile() {
  const rows = [...checkedOn].map(([url, day]) => [imageKey(url), day]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  return JSON.stringify({ v: 1, ok: Object.fromEntries(rows) });
}

/* Ask the network about the remote images that no recent build has checked (each at most once per build). */
async function checkImages(sources, { concurrency = 16, timeoutMs = 15000 } = {}) {
  const all = [...new Set([...sources].filter((src) => localImage(src) === 'remote').map(remoteUrl))].filter((url) => !remote.has(url));
  if (process.env.LM_FIGURE_CHECK === '0') { all.forEach((url) => remote.set(url, 'unknown')); return { checked: 0, remembered: 0, skipped: all.length }; }
  const known = all.length && process.env.LM_FIGURE_CHECK !== 'full' ? await rememberedImages(timeoutMs) : {};
  const now = today();
  const urls = all.filter((url) => {
    const key = imageKey(url), day = Object.hasOwn(known, key) ? known[key] : null;
    if (!isFresh(key, day, now)) return true;
    remote.set(url, 'ok');
    checkedOn.set(url, day);
    return false;
  });
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      const status = await probe(url, timeoutMs);
      remote.set(url, status);
      if (status === 'ok') checkedOn.set(url, now);
    }
  }));
  return { checked: urls.length, remembered: all.length - urls.length, skipped: 0 };
}

/* 'ok' | 'missing' | 'unknown' for one image address (after checkImages for remote ones) */
function imageStatus(src) {
  const local = localImage(src);
  return local === 'remote' ? remote.get(remoteUrl(src)) || 'unknown' : local;
}

/*
 * Why a question built for the bank cannot be shown on its own, or '' when it can.
 * q: { prompt, options, explanation, answerHtml } (HTML or Markdown).
 */
function figureProblem(q) {
  const cue = missingFigure(q.prompt, q.options);
  if (cue) return 'đề nhắc tới hình ("' + cue + '") nhưng không có hình';
  for (const part of [q.prompt, ...(q.options || []), q.explanation, q.answerHtml]) {
    for (const src of imageSources(part)) {
      if (imageStatus(src) === 'missing') return 'không tìm thấy hình ' + src;
    }
  }
  return '';
}

/* images of a list of questions whose network status is still unknown (to warn about) */
function uncheckedImages(questions) {
  const out = new Set();
  for (const q of questions) {
    for (const part of [q.prompt, ...(q.options || []), q.explanation, q.answerHtml]) {
      for (const src of imageSources(part)) if (imageStatus(src) === 'unknown') out.add(src);
    }
  }
  return out;
}

module.exports = { missingFigure, figureProblem, imageSources, imageStatus, checkImages, uncheckedImages, plainText,
  CHECKED_FILE, checkedImagesFile, imageKey, keepDays };
