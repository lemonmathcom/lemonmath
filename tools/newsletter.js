#!/usr/bin/env node
/*
 * Lemonmath · Send the owner's mail about new materials to the confirmed sign-ups (13/12/2026).
 * Run by .github/workflows/newsletter.yml ("Gửi thư tài liệu mới"); the workflow sets NEWSLETTER_KEY first.
 *   node tools/newsletter.js --mode dem
 *   node tools/newsletter.js --mode thu --file newsletters/2026-12-20-on-tap.md --to ban@example.com
 *   node tools/newsletter.js --mode gui-that --file newsletters/2026-12-20-on-tap.md
 * File format and steps (Vietnamese): newsletters/README.md. The API part: newsletterAdmin in api/src/index.js.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

function args(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : '';
  return o;
}

/* --- a header between two "---" lines (subject, subject_en, grade), the Vietnamese text, then optionally
       a line "=== English ===" and the English text. */
function parseMail(text, name) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text.replace(/^﻿/, ''));
  if (!m) throw new Error(name + ': cần phần đầu nằm giữa hai dòng "---" (xem newsletters/README.md).');
  const meta = {};
  m[1].split(/\r?\n/).forEach((line) => { const k = /^([a-z_]+)\s*:\s*(.*)$/.exec(line.trim()); if (k) meta[k[1]] = k[2].replace(/^["']|["']$/g, '').trim(); });
  const parts = m[2].split(/^===\s*English\s*===\s*$/im);
  const mail = { subject_vi: meta.subject || '', body_vi: (parts[0] || '').trim(), subject_en: meta.subject_en || '', body_en: (parts[1] || '').trim(), grade: meta.grade ? Number(meta.grade) : null };
  const problems = [];
  if (!mail.subject_vi) problems.push('thiếu "subject:" (tiêu đề thư tiếng Việt)');
  if (!mail.body_vi) problems.push('thiếu nội dung tiếng Việt');
  if (mail.subject_vi.length > 150) problems.push('tiêu đề dài quá 150 kí tự');
  if (mail.body_vi.length > 20000 || mail.body_en.length > 20000) problems.push('nội dung dài quá 20.000 kí tự');
  if (!!mail.subject_en !== !!mail.body_en) problems.push('bản tiếng Anh cần cả "subject_en:" và phần sau dòng "=== English ==="');
  if (mail.grade !== null && !(Number.isInteger(mail.grade) && mail.grade >= 1 && mail.grade <= 12)) problems.push('"grade:" phải là số từ 1 đến 12, hoặc bỏ trống');
  if (/\]\(https?:|<a\s/i.test(mail.body_vi + mail.body_en)) problems.push('thư là chữ thường: viết thẳng đường dẫn https://..., không dùng [chữ](đường dẫn) hay thẻ <a>');
  if (problems.length) throw new Error(name + ': ' + problems.join('; ') + '.');
  return mail;
}

function apiUrl() {
  if (process.env.API_URL) return process.env.API_URL.replace(/\/+$/, '');
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'curriculum.json'), 'utf8'));
  return String((cfg.site && cfg.site.api) || '').replace(/\/+$/, '');
}

async function call(api, key, body) {
  // a new secret can take a few seconds to reach every Cloudflare location: try again on "not found" for a minute
  for (let i = 0; ; i++) {
    const r = await fetch(api + '/v1/admin/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.status === 404 && i < 12) { await new Promise((res) => setTimeout(res, 5000)); continue; }
    if (!r.ok) throw new Error('Máy chủ trả lỗi ' + r.status + ' ' + (j.error || '') + '.');
    return j;
  }
}

function summary(lines) {
  const text = lines.join('\n');
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n');
}

async function main() {
  const a = args(process.argv.slice(2)), mode = a.mode || 'dem', key = process.env.NEWSLETTER_KEY || '', api = apiUrl();
  if (!['dem', 'thu', 'gui-that'].includes(mode)) throw new Error('Chế độ phải là dem, thu hoặc gui-that.');
  if (!api) throw new Error('Chưa có địa chỉ máy chủ ("site" → "api" trong data/curriculum.json).');
  if (!key) throw new Error('Thiếu NEWSLETTER_KEY (workflow tự tạo; chạy bằng tay thì cần đặt biến này).');
  if (mode === 'dem') {
    const j = await call(api, key, { mode: 'count' });
    return summary(['## Số người đã đăng ký và xác nhận', '', '- Tiếng Việt: **' + j.reach.vi + '**', '- Tiếng Anh: **' + j.reach.en + '**', '- Chưa bấm xác nhận (tự xoá sau 7 ngày): ' + j.pending]);
  }
  const rel = String(a.file || '').trim().replace(/^\.?\/?(newsletters\/)?/, '');
  if (!rel) throw new Error('Cần tên tệp thư trong thư mục newsletters/, ví dụ 2026-12-20-on-tap.md.');
  if (!/^[a-z0-9][a-z0-9._-]*\.md$/i.test(rel) || /README/i.test(rel)) throw new Error('Tên tệp "' + rel + '" không dùng được: chọn một tệp .md trong newsletters/ (tệp mẫu bắt đầu bằng _ không gửi được).');
  const file = path.join(ROOT, 'newsletters', rel);
  if (!fs.existsSync(file)) throw new Error('Không thấy tệp newsletters/' + rel + '.');
  const mail = Object.assign({ ref: rel }, parseMail(fs.readFileSync(file, 'utf8'), 'newsletters/' + rel));
  const head = ['## ' + (mode === 'thu' ? 'Thư thử' : 'Gửi thư') + ': ' + mail.subject_vi, '', '- Tệp: newsletters/' + rel, '- Lớp: ' + (mail.grade ? 'lớp ' + mail.grade + ' (và người chọn "Mọi lớp")' : 'mọi người đăng ký'), '- Bản tiếng Anh: ' + (mail.body_en ? 'có' : 'không (người đăng ký tiếng Anh nhận bản tiếng Việt)')];
  if (mode === 'thu') {
    const to = String(a.to || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)) throw new Error('Chế độ thu cần email nhận thư thử (ô "to").');
    const j = await call(api, key, Object.assign({ mode: 'test', to }, mail));
    return summary(head.concat(['', 'Đã gửi **' + j.test + '** thư thử tới ' + to + ' (bản tiếng Việt' + (j.test > 1 ? ' và bản tiếng Anh' : '') + ').', 'Khi gửi thật, thư sẽ tới ' + (j.reach.vi + j.reach.en) + ' người (' + j.reach.vi + ' tiếng Việt, ' + j.reach.en + ' tiếng Anh).']));
  }
  const j = await call(api, key, Object.assign({ mode: 'send' }, mail));
  if (j.already) return summary(head.concat(['', 'Thư này đã gửi xong từ trước, lần này không gửi gì thêm. Muốn gửi thư mới, tạo tệp mới.']));
  return summary(head.concat(['', (j.continued ? 'Gửi tiếp thư đã bắt đầu trước đó. ' : '') + 'Đã gửi **' + j.sent + '** thư.' + (j.left ? ' Còn khoảng ' + j.left + ' người: máy chủ tự gửi tiếp mỗi sáng lúc 8 giờ, trong giới hạn gói Resend miễn phí.' : ' Đã gửi tới tất cả người đăng ký.')]));
}

if (require.main === module) main().catch((e) => { console.error('::error::' + e.message); process.exit(1); });
module.exports = { parseMail };
