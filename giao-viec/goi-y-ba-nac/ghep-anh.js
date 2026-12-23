// Ghép câu trắc nghiệm bản Việt với đúng câu ấy ở bản Anh (hai bản có mã câu khác nhau) để chuyển gợi ý ba nấc sang tiếng Anh.
// node giao-viec/goi-y-ba-nac/ghep-anh.js <lớp, ví dụ g10> <id chương> <tệp ra.json>
// Hai câu là một khi cùng đáp án, cùng công thức trong đề và trong từng phương án; ưu tiên cùng vị trí trong ngân hàng.
const fs = require('node:fs'), path = require('node:path');
const [grade, chapterId, out] = process.argv.slice(2);
const load = (bank) => {
  const files = {}, read = (f) => files[f] ??= JSON.parse(fs.readFileSync(path.join(__dirname, '../../dist', bank, f), 'utf8')), rows = new Map();
  read('practice/' + grade + '.json').chapters.find((c) => c.id === chapterId).lessons.forEach((lesson) => lesson.items.forEach((ref) => {
    const it = read(ref.file === 'base' ? grade + '.json' : 'nh/' + grade + '-' + ref.file + '.json').items[ref.at];
    if (it.y === 'mc' && !rows.has(ref.key)) rows.set(ref.key, { ref, it });
  }));
  return [...rows.values()];
};
const math = (h) => (String(h).match(/<span class="tex"[^>]*>[\s\S]*?<\/span>/g) || []).map((x) => x.replace(/<[^>]+>|\s/g, '').replace(/\{,\}|,/g, '.'));
const sign = (x) => JSON.stringify([x.it.k, math(x.it.q).sort(), x.it.o.map(math)]), place = (x) => x.ref.file + '@' + x.ref.at;
const vi = load('vi/giao-vien/bank'), en = load('teachers/bank'), at = new Map(en.map((x) => [place(x), x])), used = new Set(), rows = [];
for (const x of vi) {
  let m = at.get(place(x));
  if (!m || used.has(m.ref.key) || sign(m) !== sign(x)) m = en.find((y) => !used.has(y.ref.key) && sign(y) === sign(x));
  if (!m) { console.log('Không có câu tiếng Anh:', x.ref.key, x.it.q.replace(/<[^>]+>/g, ' ').slice(0, 120)); continue; }
  used.add(m.ref.key); rows.push({ key: x.ref.key, en: m.ref.key, it: m.it });
}
fs.writeFileSync(out, JSON.stringify(rows));
console.log(`${chapterId}: ${vi.length} câu Việt, ${en.length} câu Anh, ghép được ${rows.length}`);
