#!/usr/bin/env node
'use strict';
/*
 * Mỗi chương ra được bao nhiêu đề liên tiếp mà chưa có câu nào phải dùng lại (30/12/2026, chủ dự án: "các đề ở các lần
 * dễ có câu bị dùng lại do số lượng câu ở mỗi chủ đề không đủ lớn và đa dạng").
 *
 *   npm run build && node tools/qa/do-da-dang.js [--grade 9] [--md giao-viec/ngan-hang/THIEU-DANG.md]
 *
 * Đếm số DẠNG khác nhau (câu tự sinh cùng dạng, chỉ khác số, tính là một), rồi cho chính bộ chọn câu của công cụ tạo đề
 * (assets/question-pick.js) ra đề liên tiếp trong từng chương, tới khi thiếu câu, có câu y hệt đề trước hoặc hai câu cùng dạng
 * trong một đề. Câu được rải đều các bài, nên bài ít dạng nhất là chỗ cần soạn thêm trước. Một đề: lớp 10–12 là 12 nhiều lựa chọn, 4 đúng sai, 6 trả lời
 * ngắn; lớp 6–9 là 12, 2, 4; lớp 1–5 là 10, 0, 4.
 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), BANK = path.join(ROOT, 'dist', 'vi', 'giao-vien', 'bank');
const P = require(path.join(ROOT, 'assets', 'question-pick.js')), W = require(path.join(ROOT, 'assets', 'tools', 'worksheet-generator.js')), E = require(path.join(ROOT, 'assets', 'tools', 'exgen.js'));
const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : ''; };
const J = (f) => JSON.parse(fs.readFileSync(path.join(BANK, f), 'utf8'));
const KIND = { mc: 'nhiều lựa chọn', tf: 'đúng sai', sa: 'trả lời ngắn' }, MAX = 30;
const shape = (g) => (g >= 10 ? { mc: 12, tf: 4, sa: 6 } : g >= 6 ? { mc: 12, tf: 2, sa: 4 } : { mc: 10, tf: 0, sa: 4 });

const rows = [];
for (let g = 1; g <= 12; g++) {
  if (arg('--grade') && +arg('--grade') !== g) continue;
  const id = 'g' + g, idx = J('nh/' + id + '.json');
  const bank = W.merge(J(id + '.json'), { idx, files: idx.chapters.map((c, i) => (c.f ? J('nh/' + id + '-' + i + '.json') : null)) });
  for (const ch of idx.chapters) {
    if (/^(SGK|SBT) /.test(ch.t)) continue;   // bài tập của từng cuốn sách: không dùng để ra đề theo chương
    const on = new Set(ch.lessons.map((l) => l.i)), items = bank.items.filter((it) => on.has(it.l)), want = shape(g), n = {}, tests = {};
    for (const k of Object.keys(KIND)) {
      const list = items.filter((it) => it.y === k);
      n[k] = new Set(list.map((it) => P.fam(it) || it)).size;
      if (!want[k]) continue;
      const seen = new Set(), mem = P.memory('x', null), R = E.rng(7);
      let t = 0;
      for (; t < MAX; t++) {
        const got = P.take(list, want[k], { memory: mem, next: () => R.next() });
        if (got.length < want[k] || got.some((it) => seen.has(it)) || new Set(got.map((it) => P.fam(it) || it)).size < got.length) break;
        got.forEach((it) => seen.add(it)); mem.note(got);
      }
      tests[k] = t;
    }
    const least = Object.keys(tests).sort((a, b) => tests[a] - tests[b])[0];
    const per = ch.lessons.map((l) => ({ t: l.t, n: new Set(items.filter((it) => it.l === l.i && it.y === least).map((it) => P.fam(it) || it)).size })).sort((a, b) => a.n - b.n)[0];
    rows.push({ g, t: ch.t, n, tests, least, min: tests[least], thin: per });
  }
}
rows.sort((a, b) => a.min - b.min || a.g - b.g);
const cell = (r, k) => (r.tests[k] == null ? r.n[k] + ' dạng' : r.n[k] + ' dạng · ' + (r.tests[k] >= MAX ? MAX + '+' : r.tests[k]) + ' đề');
const out = ['| Lớp | Chương | Nhiều lựa chọn | Đúng sai | Trả lời ngắn | Thêm trước cho phần | Bài ít dạng nhất ở phần đó |', '|---|---|---|---|---|---|---|',
  ...rows.map((r) => `| ${r.g} | ${r.t} | ${cell(r, 'mc')} | ${cell(r, 'tf')} | ${cell(r, 'sa')} | ${r.min >= 10 ? '' : KIND[r.least]} | ${r.min >= 10 ? '' : r.thin.t + ' (' + r.thin.n + ')'} |`)].join('\n');
if (arg('--md')) {
  fs.writeFileSync(path.join(ROOT, arg('--md')), '# Chương nào sớm phải dùng lại câu khi ra đề\n\nSinh bằng `node tools/qa/do-da-dang.js --md ' + arg('--md') + '` (cách đếm ở đầu tệp đó), không sửa tay. "N đề" là số đề liên tiếp ra trong riêng chương ấy mà chưa có câu y hệt đề trước, cũng không có hai câu cùng dạng trong một đề. Chương thiếu nhất đứng đầu.\n\n' + out + '\n');
} else console.log(out);
const by = {};
rows.forEach((r) => { const x = by[r.g] || (by[r.g] = { n: 0, thin: 0, mc: 0, tf: 0, sa: 0 }); x.n++; if (r.min < 5) x.thin++; for (const k of Object.keys(KIND)) if (r.tests[k] != null && r.tests[k] < 5) x[k]++; });
console.error('Lớp | số chương | chưa đủ 5 đề | thiếu nhiều lựa chọn | thiếu đúng sai | thiếu trả lời ngắn');
Object.keys(by).forEach((g) => console.error([g, by[g].n, by[g].thin, by[g].mc, by[g].tf, by[g].sa].join(' | ')));
