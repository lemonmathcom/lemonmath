#!/usr/bin/env node
'use strict';
/*
 * Số câu trong Ngân hàng câu hỏi (trang /vi/ngan-hang-cau-hoi/) theo từng bài học, và số câu còn thiếu so với mục tiêu.
 *
 *   node tools/qa/thieu-cau.js                    bảng theo lớp, mục tiêu 30 câu/bài
 *   node tools/qa/thieu-cau.js --target 40        đổi mục tiêu
 *   node tools/qa/thieu-cau.js --grade 7 --list   liệt kê từng bài của lớp 7 (thiếu nhiều nhất trước)
 *   node tools/qa/thieu-cau.js --json out.json    ghi danh sách bài + số câu + số thiếu (cho các gói giao việc)
 *
 * Đếm theo nhãn bài học của câu (một câu gắn hai bài thì tính cho cả hai), gồm câu đề thật, tài liệu,
 * câu trong bài học và câu Lemonmath soạn mới. Câu tự sinh (bộ sinh câu) KHÔNG tính.
 */
const path = require('path');
const fs = require('fs');
const ROOT = path.join(__dirname, '..', '..');
const { buildQuestionBank } = require(path.join(ROOT, 'tools', 'question-bank.js'));
const cur = require(path.join(ROOT, 'data', 'curriculum.json'));

const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : fallback; };
const target = Number(opt('--target', 30));
const onlyGrade = opt('--grade', '') ? Number(opt('--grade')) : 0;
const list = args.includes('--list');
const jsonOut = opt('--json', '');

const bank = buildQuestionBank(cur.grades);
const count = {};
const byLevel = {};
let generated = 0;
for (const q of bank.questions) {
  if (q.sourceKind === 'generated') { generated++; continue; }
  for (const t of q.tags) {
    count[t.lesson] = (count[t.lesson] || 0) + 1;
    const lv = byLevel[t.lesson] || (byLevel[t.lesson] = { NB: 0, TH: 0, VD: 0, VDC: 0 });
    // câu đúng sai: tính theo ý khó nhất, như công cụ tạo đề
    const top = ['VDC', 'VD', 'TH', 'NB'].find((x) => t.levels.includes(x));
    if (top) lv[top]++;
  }
}

const rows = [];
for (const g of cur.grades) {
  for (const ch of g.chapters) {
    for (const l of ch.lessons) {
      const rel = `g${g.n}/${l.id}`;
      const n = count[rel] || 0;
      rows.push({ grade: g.n, chapter: ch.id, chapterVi: ch.vi, lesson: rel, title: l.vi, n, levels: byLevel[rel] || { NB: 0, TH: 0, VD: 0, VDC: 0 }, thieu: Math.max(0, target - n) });
    }
  }
}

const grades = [...new Set(rows.map((r) => r.grade))].filter((g) => !onlyGrade || g === onlyGrade);
console.log(`Ngân hàng câu hỏi: ${bank.questions.length} câu (trong đó ${generated} câu tự sinh, không tính vào bảng dưới). Mục tiêu ${target} câu/bài.`);
console.log('Lớp | Số bài | Số câu | Trung vị/bài | Bài dưới mục tiêu | Còn thiếu');
let total = 0;
for (const g of grades) {
  const rs = rows.filter((r) => r.grade === g);
  const sorted = rs.map((r) => r.n).sort((a, b) => a - b);
  const thieu = rs.reduce((s, r) => s + r.thieu, 0);
  total += thieu;
  console.log(`${g} | ${rs.length} | ${rs.reduce((s, r) => s + r.n, 0)} | ${sorted[Math.floor(sorted.length / 2)]} | ${rs.filter((r) => r.thieu).length} | ${thieu}`);
}
console.log(`Tổng còn thiếu: ${total} câu`);
if (list) {
  for (const g of grades) {
    console.log(`\nLớp ${g}:`);
    rows.filter((r) => r.grade === g).sort((a, b) => b.thieu - a.thieu || a.lesson.localeCompare(b.lesson)).forEach((r) => {
      const lv = r.levels;
      console.log(`  ${String(r.n).padStart(4)} câu  thiếu ${String(r.thieu).padStart(3)}  NB ${lv.NB} TH ${lv.TH} VD ${lv.VD} VDC ${lv.VDC}  ${r.lesson}  ${r.title}`);
    });
  }
}
if (jsonOut) {
  fs.writeFileSync(jsonOut, JSON.stringify({ target, total, rows: rows.filter((r) => grades.includes(r.grade)) }, null, 1));
  console.log('Đã ghi ' + jsonOut);
}
