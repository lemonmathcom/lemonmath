// Lấy các câu trắc nghiệm của một chương từ bản dựng (dist/) để soạn gợi ý ba nấc.
// node giao-viec/goi-y-ba-nac/lay-cau.js <lớp, ví dụ g10> <id chương> <tệp ra.json>
// Có tệp thu-tu-<id chương>.json thì giữ đúng số thứ tự đã soạn; câu mới thêm nằm cuối.
const fs = require('node:fs'), path = require('node:path');
const [grade, chapterId, out] = process.argv.slice(2);
const bank = path.join(__dirname, '../../dist/vi/giao-vien/bank'), files = {};
const read = (f) => files[f] ??= JSON.parse(fs.readFileSync(path.join(bank, f), 'utf8'));
const chapter = read('practice/' + grade + '.json').chapters.find((c) => c.id === chapterId), rows = new Map();
chapter.lessons.forEach((lesson, li) => lesson.items.forEach((ref) => {
  const it = read(ref.file === 'base' ? grade + '.json' : 'nh/' + grade + '-' + ref.file + '.json').items[ref.at];
  if (it.y === 'mc' && !rows.has(ref.key)) rows.set(ref.key, { li, ref, it });
}));
const orderFile = path.join(__dirname, 'thu-tu-' + chapterId + '.json');
const order = fs.existsSync(orderFile) ? JSON.parse(fs.readFileSync(orderFile, 'utf8')) : [];
const gone = order.filter((key) => !rows.has(key));
const keys = [...order.filter((key) => rows.has(key)), ...[...rows.keys()].filter((key) => !order.includes(key))];
if (gone.length) console.log('Không còn trong ngân hàng, số thứ tự sẽ lệch:', gone);
fs.writeFileSync(out, JSON.stringify(keys.map((key) => rows.get(key))));
console.log(keys.length + ' câu trắc nghiệm, trong đó ' + (keys.length - order.length + gone.length) + ' câu chưa có trong thứ tự');
