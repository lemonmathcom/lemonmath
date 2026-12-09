'use strict';
// node --test tools/test/figure-rules.test.js — questions whose figure is missing (tools/figure-rules.js, 09/12/2026)
const test = require('node:test');
const assert = require('node:assert');
const { missingFigure, figureProblem, imageStatus, checkImages } = require('../figure-rules.js');

test('a question that names a figure it does not show is caught', () => {
  for (const stem of [
    'Cho A, B, C là ba tập hợp được minh họa bằng biểu đồ ven như hình vẽ. Phần gạch sọc là tập hợp nào?',
    '<p>Ở một sân bay, vị trí của máy bay được xác định bởi điểm <span class="tex">M</span> như hình vẽ.</p>',
    'Các vạch trên tia số được chia đều như hình. Điền số vào dấu hỏi 55 – 65 – ? – 85.',
    'Phần giấy của chiếc quạt trong hình là một vành quạt có góc ở tâm $120^\\circ$.',
    'Parabol trong hình mở lên, có đỉnh $(-1;0)$.',
    'Theo biểu đồ trên, câu lạc bộ Mĩ thuật có bao nhiêu học sinh?',
    'Dựa vào biểu đồ "Số lần xuất hiện mỗi mặt". Xét tính đúng sai của các mệnh đề sau:',
    'Cho hàm số $y=f(x)$ có bảng biến thiên như sau. Hàm số đồng biến trên khoảng nào?',
    'Hàm số nào có đồ thị như hình bên?',
    'Using the chart "Number of students in the school clubs", the club with the most students is',
    'Use the two-way table of club choices in this lesson.',
    'The figure below shows a right triangle. Find $x$.'
  ]) assert.ok(missingFigure(stem), stem);
});

test('shape names, "hình thức", drawing tasks and self-contained graphs are not figures', () => {
  for (const stem of [
    'Trong hình bình hành $ABCD$, hai đường chéo cắt nhau tại $O$.',
    'Ông An gửi 500 triệu vào ngân hàng theo hình thức lãi kép.',
    'Hai hình chữ nhật đồng dạng. Hình thứ hai có chu vi lớn hơn bao nhiêu?',
    'Trong các hình sau, hình nào có bốn góc bằng nhau?',
    'a) Vẽ hình và liệt kê các góc được tạo thành trong hình vẽ.',
    'Xét đồ thị $y=x^2$ và đường thẳng $y=3x-2$.',
    'Đồ thị trên $[-3;3]$ gồm các đoạn thẳng nối $(-3;-1),(1;0)$.',
    'Một biểu đồ cột kép ghi số quyển sách hai lớp đọc: tuần 1 là 12 và 19 quyển.',
    'Use the graph of $y = x^2$ to find the minimum.'
  ]) assert.strictEqual(missingFigure(stem), '', stem);
});

test('a figure in the question itself (picture, svg, table, Markdown) answers the cue', () => {
  assert.strictEqual(missingFigure('Như hình vẽ. <p class="img-p"><img src="/assets/x.png" alt="" width="200"></p>'), '');
  assert.strictEqual(missingFigure('Như hình.\n\n<svg viewBox="0 0 10 10"></svg>'), '');
  assert.strictEqual(missingFigure('Cho bảng biến thiên như sau:\n\n| x | 1 | 2 |\n|---|---|---|'), '');
  assert.strictEqual(missingFigure('Như hình vẽ.\n\n![hình](hinh/a.png)'), '');
  assert.strictEqual(missingFigure('Câu hỏi đúng sai như hình vẽ.', ['<img src="/assets/x.png">', 'b', 'c', 'd']), '');
});

test('a picture that does not exist removes the question', async () => {
  assert.strictEqual(imageStatus('/assets/icons/does-not-exist.png'), 'missing');
  assert.strictEqual(imageStatus('/assets/../../etc/passwd'), 'missing');
  assert.strictEqual(imageStatus('data:image/png;base64,AAAA'), 'ok');
  const q = { prompt: 'Cho hình chóp như hình vẽ. <img src="/assets/icons/does-not-exist.png" width="100">', options: ['a', 'b', 'c', 'd'], explanation: '' };
  assert.match(figureProblem(q), /không tìm thấy hình/);
  process.env.LM_FIGURE_CHECK = '0';
  await checkImages(['https://tai-lieu.lemonmath.com/kho-de-thi/x/hinh/khong-co.png']);
  delete process.env.LM_FIGURE_CHECK;
  // not checked (offline): kept, never dropped on a guess
  assert.strictEqual(imageStatus('https://tai-lieu.lemonmath.com/kho-de-thi/x/hinh/khong-co.png'), 'unknown');
  assert.strictEqual(figureProblem({ prompt: 'Như hình. <img src="https://tai-lieu.lemonmath.com/kho-de-thi/x/hinh/khong-co.png">', options: [] }), '');
});
