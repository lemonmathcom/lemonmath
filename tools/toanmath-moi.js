#!/usr/bin/env node
/*
 * Lemonmath · Danh sách tài liệu mới trên toanmath.com (21/12/2026, chủ dự án chọn "Chỉ báo danh sách mới").
 * Run by .github/workflows/toanmath-moi.yml every morning.
 *
 * What it does: reads only the list of new posts (title, date, link) through the sites' public WordPress
 * list (/wp-json/wp/v2/posts) on toanmath.com and thcs.toanmath.com, sorts them by grade and kind, and mails
 * the list to the owner. It never downloads a file: robots.txt of toanmath.com forbids robots in
 * /toanmath-pdf/ and /toanmath-word/, so the script checks robots.txt first and stops if the list path is
 * forbidden too. One small request per site per day.
 *
 *   node tools/toanmath-moi.js --gio 24            # list posts of the last 24 hours, print only
 *   node tools/toanmath-moi.js --gio 24 --gui      # also mail it (needs RESEND_API_KEY and DANH_SACH_EMAIL)
 *   node tools/toanmath-moi.js --tu-tep posts.json # use a saved list instead of the internet (tests)
 */
'use strict';
const fs = require('fs');

const SITES = ['https://toanmath.com', 'https://thcs.toanmath.com'];
const LIST_PATH = '/wp-json/wp/v2/posts';
const UA = 'LemonmathDanhSach/1.0 (+https://lemonmath.com; mot lan moi ngay, chi doc danh sach bai)';

function args(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
  return o;
}

/* --- robots.txt: is `path` allowed for every robot ("User-agent: *")? Longest matching rule wins. */
function robotsAllows(text, path) {
  let inStar = false, sawAgent = false, best = { len: -1, allow: true };
  for (const raw of String(text || '').split(/\r?\n/)) {
    const line = raw.replace(/#.*/, '').trim();
    const m = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(line);
    if (!m) continue;
    const key = m[1].toLowerCase(), val = m[2].trim();
    if (key === 'user-agent') { if (sawAgent) { inStar = false; sawAgent = false; } inStar = inStar || val === '*'; continue; }
    sawAgent = true;
    if (!inStar || (key !== 'allow' && key !== 'disallow') || !val) continue;
    const rule = val.replace(/\*/g, '');
    if (path.startsWith(rule) && rule.length > best.len) best = { len: rule.length, allow: key === 'allow' };
  }
  return best.allow;
}

function decode(s) {
  return String(s || '')
    .replace(/<[^>]*>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

/* --- grade and kind from the title */
function gradeOf(title) {
  const t = title.toLowerCase();
  if (/(vào|tuyển sinh)\s*(lớp\s*)?10/.test(t)) return 'Thi vào lớp 10';
  if (/(tốt nghiệp|tn thpt|thpt quốc gia|thptqg|đánh giá năng lực|đánh giá tư duy|\bspt\b|\bhsa\b|\btsa\b)/.test(t)) return 'Thi tốt nghiệp, đánh giá năng lực';
  const m = /(?:toán|lớp)\s*(1[0-2]|[1-9])(?!\d)/.exec(t);
  if (m) return 'Lớp ' + m[1];
  return 'Chưa rõ lớp';
}

function kindOf(title) {
  const t = title.toLowerCase();
  const isPaper = /^(đề|bộ đề)(\s|$)/.test(t) && /(trường|sở\s*(gd|giáo dục)|phòng\s*(gd|giáo dục)|cụm|liên trường|đại học|thpt|thcs|chuyên)/.test(t);
  return isPaper ? 'de-truong' : 'tai-lieu';
}

const GRADE_ORDER = ['Lớp 1', 'Lớp 2', 'Lớp 3', 'Lớp 4', 'Lớp 5', 'Lớp 6', 'Lớp 7', 'Lớp 8', 'Lớp 9', 'Thi vào lớp 10', 'Lớp 10', 'Lớp 11', 'Lớp 12', 'Thi tốt nghiệp, đánh giá năng lực', 'Chưa rõ lớp'];

function toItems(posts, site) {
  return (Array.isArray(posts) ? posts : []).map((p) => {
    const title = decode(p.title && (p.title.rendered != null ? p.title.rendered : p.title));
    const when = p.date_gmt ? new Date(p.date_gmt + 'Z') : new Date(p.date);
    return { id: site + '#' + p.id, title, link: String(p.link || ''), when, grade: gradeOf(title), kind: kindOf(title) };
  }).filter((x) => x.title && /^https:\/\/([a-z0-9-]+\.)?toanmath\.com\//.test(x.link) && !isNaN(x.when));
}

async function fetchSite(site) {
  const robots = await fetch(site + '/robots.txt', { headers: { 'User-Agent': UA } }).then((r) => (r.ok ? r.text() : '')).catch(() => '');
  if (!robotsAllows(robots, LIST_PATH + '/')) return { site, error: 'robots.txt của trang không cho máy đọc danh sách bài, nên bỏ qua.' };
  const url = site + LIST_PATH + '?per_page=50&orderby=date&order=desc&_fields=id,date,date_gmt,link,title';
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
    if (!r.ok) return { site, error: 'Trang trả lỗi ' + r.status + '.' };
    return { site, items: toItems(await r.json(), site) };
  } catch (e) {
    return { site, error: 'Không đọc được trang (' + e.message + ').' };
  }
}

/* --- Saigon time without relying on the machine's locale data */
function saigon(d) {
  const x = new Date(d.getTime() + 7 * 3600e3), p = (n) => String(n).padStart(2, '0');
  return { day: p(x.getUTCDate()), month: p(x.getUTCMonth() + 1), year: x.getUTCFullYear(), hm: p(x.getUTCHours()) + ':' + p(x.getUTCMinutes()), wd: ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][x.getUTCDay()] };
}
function fmtDate(d) { const s = saigon(d); return s.hm + ' ngày ' + s.day + '/' + s.month; }

function buildMail(items, problems, hours, now) {
  const n = saigon(now), day = n.wd + ', ' + n.day + '/' + n.month + '/' + n.year;
  const papers = items.filter((x) => x.kind === 'de-truong').length;
  const subject = 'ToanMath và Siêu Giỏi có ' + items.length + ' tài liệu mới (' + n.day + '/' + n.month + ')';
  const lines = ['Chào bạn,', '', 'Đây là các bài mới đăng trên toanmath.com, thcs.toanmath.com và sieugioi.com trong ' + hours + ' giờ qua, tính đến sáng ' + day + ': ' + items.length + ' bài, trong đó ' + papers + ' đề của trường, Sở hay cụm trường.', ''];
  for (const g of GRADE_ORDER) {
    const inG = items.filter((x) => x.grade === g);
    if (!inG.length) continue;
    lines.push('== ' + g + ' ==');
    for (const k of ['de-truong', 'tai-lieu']) {
      const inK = inG.filter((x) => x.kind === k).sort((a, b) => b.when - a.when);
      if (!inK.length) continue;
      lines.push(k === 'de-truong' ? 'Đề của trường, Sở (đăng lại được, ghi rõ tên trường):' : 'Tài liệu thầy cô biên soạn, đề ôn (chỉ để tham khảo):');
      for (const x of inK) lines.push('- ' + x.title + ' (' + fmtDate(x.when) + ')', '  ' + x.link);
    }
    lines.push('');
  }
  if (problems.length) lines.push('Lưu ý: ' + problems.join(' '), '');
  lines.push('Thư này do Lemonmath tự gửi mỗi sáng. Phần mềm chỉ đọc tên bài, không tải tệp đính kèm.');
  return { subject, text: lines.join('\n') };
}

async function sendMail(mail) {
  const key = String(process.env.RESEND_API_KEY || '').trim();
  const to = String(process.env.DANH_SACH_EMAIL || '').trim();
  if (!key || !to) throw new Error('Thiếu RESEND_API_KEY hoặc DANH_SACH_EMAIL, nên chưa gửi thư.');
  const from = process.env.MAIL_FROM || 'Lemonmath <khong-tra-loi@lemonmath.com>';
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: to.split(/[,\s]+/).filter(Boolean), subject: mail.subject, text: mail.text })
  });
  if (!r.ok) throw new Error('Resend trả lỗi ' + r.status + ' ' + (await r.text()).slice(0, 200));
}

async function sieuGioi(since) {
  const site = 'https://sieugioi.com', items = [], failures = [];
  async function read(path) {
    const r = await fetch(site + path, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw Error('HTTP ' + r.status);
    return r;
  }
  try {
    const robots = await (await read('/robots.txt')).text();
    if (robotsAllows(robots, LIST_PATH + '/')) {
      for (let page = 1; page <= 30; page++) {
        const r = await read(LIST_PATH + '?categories=5&per_page=100&_fields=id,date_gmt,link,title&after=' + encodeURIComponent(since.toISOString().slice(0,19)) + '&page=' + page);
        for (const p of await r.json()) {
          if (!/^https:\/\/sieugioi\.com\/[\w-]+\/$/.test(p.link)) continue;
          const when = new Date(p.date_gmt + 'Z');
          if (!isNaN(when)) items.push({id:site+'#wp'+p.id, link:p.link, title:decode(p.title.rendered), when, grade:'Lớp 12', kind:'tai-lieu'});
        }
        if (page >= Number(r.headers.get('x-wp-totalpages') || 1)) break;
      }
    }
    if (robotsAllows(robots, '/docs/')) {
      const home = await (await read('/docs/')).text();
      const forums = new Set(Array.from(home.matchAll(/href="(\/docs\/forums\/(?:de-thi-toan-lop-|toan-)\d+\.\d+\/)"/g), m => m[1]));
      if (!forums.size) failures.push('Không thấy mục Toán');
      for (const f of forums) {
        if (!robotsAllows(robots, f)) continue;
        try {
          for (let n=1;n<=20;n++) {
            const html = await (await read(f+(n===1?'':'page-'+n))).text();
            let recent = false;
            for (const block of html.split('class="structItem-cell structItem-cell--main"').slice(1)) {
              const m = block.match(/href="(\/docs\/threads\/[\w-]+\.(\d+)\/)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?structItem-startDate[\s\S]*?datetime="([^"]+)"/);
              if (!m) continue;
              const when = new Date(m[4]), title = decode(m[3]);
              if (isNaN(when) || when < since) continue;
              recent = true;
              items.push({id:site+'#sg'+m[2],link:site+m[1],title,when,grade:'Lớp '+f.match(/(\d+)\./)[1],kind:f.includes('de-thi')?'de-truong':'tai-lieu'});
            }
            if (!recent || !html.includes(f+'page-'+(n+1)+'"')) break;
          }
        } catch(e) { failures.push(f+' '+e.message); }
      }
    }
  } catch(e) { failures.push(e.message); }
  return {site, items, error:failures.join(', ')};
}


async function main() {
  const a = args(process.argv.slice(2));
  const hours = Math.max(1, Number(a.gio) || 24);
  const now = a.luc ? new Date(a.luc) : new Date();
  const since = new Date(now.getTime() - hours * 3600e3);
  let results;
  if (a['tu-tep']) {
    const saved = JSON.parse(fs.readFileSync(String(a['tu-tep']), 'utf8'));
    results = Object.keys(saved).map((site) => ({ site, items: toItems(saved[site], site) }));
  } else {
    results = [];
    for (const site of SITES) results.push(await fetchSite(site));
    results.push(await sieuGioi(since));
  }
  const problems = results.filter((r) => r.error).map((r) => r.site.replace('https://', '') + ': ' + r.error);
  const seen = new Set();
  const items = [];
  for (const r of results) for (const x of r.items || []) {
    if (x.when < since || x.when > now || seen.has(x.link)) continue;
    seen.add(x.link);
    items.push(x);
  }
  const mail = buildMail(items, problems, hours, now);
  console.log(mail.subject + '\n\n' + mail.text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, '## ' + mail.subject + '\n\n```\n' + mail.text + '\n```\n');
  if (results.every((r) => r.error)) throw new Error('Không đọc được trang nào: ' + problems.join(' '));
  if (!a.gui) return;
  if (!items.length && !problems.length) return console.log('Không có bài mới, không gửi thư.');
  await sendMail(mail);
  console.log('Đã gửi thư.');
}

if (require.main === module) main().catch((e) => { console.error('::error::' + e.message); process.exit(1); });
module.exports = { robotsAllows, gradeOf, kindOf, toItems, buildMail, decode };
