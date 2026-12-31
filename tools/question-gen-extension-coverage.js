'use strict';

// Câu tự sinh cho 9 bài mở rộng (Common Core / England) thêm ngày 23/12/2026.
// Mỗi bài cần đủ 100 câu khác nhau, như các bài trong question-gen-primary-coverage.js.
// Lời văn của mỗi mẫu cố định, chỉ số thay đổi, nên bản tiếng Anh dùng chung một bản dịch.
module.exports = ({ ri, pick, N }) => {
  const n = (x) => '$' + N(x) + '$';
  const f = (a, b) => '$\\dfrac{' + a + '}{' + b + '}$';
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const frac = (a, b) => { const g = gcd(a, b); return b / g === 1 ? String(a / g) : '\\dfrac{' + a / g + '}{' + b / g + '}'; };
  const num = (dang, q, ans, expl, ds, level = 'TH', extra = {}) => ({ dang, q, ans, expl, ds, level, fixed: true, ...extra });
  const tex = (dang, q, ans, expl, ds, level = 'TH') => ({ dang, q, ans, expl, ds, level });

  const combining = [
    (r) => {
      const a = ri(r, 2, 5), k = ri(r, 2, Math.min(9, Math.floor(20 / a)));
      return num('Ghép nhiều hình giống nhau', 'Một hình lớn được ghép từ ' + n(a) + ' mảnh nhỏ. Cần bao nhiêu mảnh nhỏ để ghép ' + n(k) + ' hình lớn như thế?',
        a * k, 'Mỗi hình lớn cần ' + n(a) + ' mảnh. Đếm thêm ' + n(a) + ' cho mỗi hình lớn: ' + n(k) + ' hình lớn cần ' + n(a * k) + ' mảnh nhỏ.',
        [a + k, a * k - a, a * k + a], 'NB');
    },
    (r) => {
      const k = ri(r, 2, 9), s = ri(r, 2, 3);
      return num('Ghép hình còn thừa mảnh', 'Bạn ghép được ' + n(k) + ' hình vuông, mỗi hình vuông ghép từ ' + n(2) + ' hình tam giác. Bạn còn thừa ' + n(s) + ' hình tam giác. Lúc đầu bạn có bao nhiêu hình tam giác?',
        2 * k + s, 'Các hình vuông dùng ' + n(k) + ' lần ' + n(2) + ', tức ' + n(2 * k) + ' hình tam giác. Cộng thêm ' + n(s) + ' hình còn thừa: ' + n(2 * k) + ' + ' + n(s) + ' = ' + n(2 * k + s) + '.',
        [k + s, 2 * k, 2 * k + s + 2]);
    },
    (r) => {
      const a = ri(r, 2, 9), b = ri(r, 2, 9);
      return num('Đếm mảnh ghép của một hình', 'Một bức tranh ghép gồm ' + n(a) + ' hình vuông và ' + n(b) + ' hình tam giác. Bức tranh có tất cả bao nhiêu mảnh ghép?',
        a + b, 'Gộp hai loại mảnh: ' + n(a) + ' + ' + n(b) + ' = ' + n(a + b) + ' mảnh ghép.', [a + b - 1, a + b + 1, Math.abs(a - b) || a + b + 2], 'NB');
    },
    (r) => {
      const a = ri(r, 10, 20), b = ri(r, 2, 9);
      return num('Mảnh ghép còn lại', 'Hộp đồ chơi có ' + n(a) + ' mảnh ghép. Bạn đã dùng ' + n(b) + ' mảnh để ghép hình. Hộp còn lại bao nhiêu mảnh ghép?',
        a - b, 'Lấy số mảnh trong hộp trừ số mảnh đã dùng: ' + n(a) + ' − ' + n(b) + ' = ' + n(a - b) + '.', [a + b, a - b - 1, a - b + 1], 'NB');
    },
    (r) => {
      const k = ri(r, 2, 5);
      return num('Ghép hình vuông lớn', 'Bốn hình vuông nhỏ ghép thành một hình vuông lớn. Cần bao nhiêu hình vuông nhỏ để ghép ' + n(k) + ' hình vuông lớn rời nhau?',
        4 * k, 'Mỗi hình vuông lớn cần ' + n(4) + ' hình vuông nhỏ. Đếm thêm ' + n(4) + ': ' + n(k) + ' hình vuông lớn cần ' + n(4 * k) + ' hình vuông nhỏ.', [k + 4, 2 * k, 4 * k + 4]);
    }
  ];

  const linePlots = [
    (r) => {
      const d = pick(r, [4, 8]), a = ri(r, 1, d - 1), b = ri(r, 1, d - 1), c = ri(r, 1, d - 1), s = a + b + c;
      return tex('Cộng các số đo trên biểu đồ chấm', 'Biểu đồ chấm ghi ba độ dài ' + f(a, d) + ', ' + f(b, d) + ' và ' + f(c, d) + ' inch. Tổng ba độ dài là bao nhiêu inch?',
        frac(s, d), 'Ba phân số cùng mẫu số ' + n(d) + ' nên cộng các tử số: ' + n(a) + ' + ' + n(b) + ' + ' + n(c) + ' = ' + n(s) + '. Tổng là $' + frac(s, d) + '$ inch.',
        ['\\dfrac{' + s + '}{' + 3 * d + '}', frac(s + 1, d), frac(s - 1 || s + 2, d)]);
    },
    (r) => {
      const a = ri(r, 5, 7), b = ri(r, 1, a - 2);
      return tex('Hiệu của hai số đo', 'Trên một biểu đồ chấm, độ dài lớn nhất là ' + f(a, 8) + ' inch và độ dài nhỏ nhất là ' + f(b, 8) + ' inch. Hai độ dài này hơn kém nhau bao nhiêu inch?',
        frac(a - b, 8), 'Hai phân số cùng mẫu số ' + n(8) + ' nên trừ các tử số: ' + n(a) + ' − ' + n(b) + ' = ' + n(a - b) + '. Hiệu là $' + frac(a - b, 8) + '$ inch.',
        [frac(a + b, 8), '\\dfrac{' + (a - b) + '}{16}', frac(a - b + 1, 8)]);
    },
    (r) => {
      const p = ri(r, 2, 9), q = ri(r, 2, 9), s = ri(r, 2, 9);
      return num('Đếm số đo trên biểu đồ chấm', 'Một biểu đồ chấm có ' + n(p) + ' chấm ở mốc ' + f(1, 4) + ' inch, ' + n(q) + ' chấm ở mốc ' + f(1, 2) + ' inch và ' + n(s) + ' chấm ở mốc ' + f(3, 4) + ' inch. Biểu đồ ghi bao nhiêu số đo?',
        p + q + s, 'Mỗi chấm là một số đo. Cộng số chấm ở các mốc: ' + n(p) + ' + ' + n(q) + ' + ' + n(s) + ' = ' + n(p + q + s) + '.', [p + q + s - 1, p + q + s + 1, p + s], 'NB');
    },
    (r) => {
      const k = ri(r, 2, 9), a = pick(r, [1, 3]);
      return tex('Tổng các số đo giống nhau', 'Biểu đồ chấm có ' + n(k) + ' chấm, tất cả ở mốc ' + f(a, 4) + ' inch. Tổng các số đo là bao nhiêu inch?',
        frac(k * a, 4), 'Có ' + n(k) + ' số đo, mỗi số đo ' + f(a, 4) + ' inch: ' + n(k) + ' × ' + f(a, 4) + ' = ' + f(k * a, 4) + ' = $' + frac(k * a, 4) + '$ inch.',
        ['\\dfrac{' + (k * a) + '}{' + 4 * k + '}', frac(k * a + 1, 4), frac(k + a, 4)]);
    }
  ];

  const patterns = [
    (r) => {
      const a = ri(r, 2, 20), d = ri(r, 2, 9), k = ri(r, 5, 12), t = a + (k - 1) * d;
      return num('Tìm số hạng của dãy cộng đều', 'Một dãy số bắt đầu từ ' + n(a) + ', mỗi số sau hơn số liền trước ' + n(d) + ' đơn vị. Số thứ ' + n(k) + ' của dãy là bao nhiêu?',
        t, 'Từ số thứ nhất đến số thứ ' + n(k) + ' có ' + n(k - 1) + ' lần cộng thêm ' + n(d) + '. Số thứ ' + n(k) + ' là ' + n(a) + ' + ' + n(k - 1) + ' × ' + n(d) + ' = ' + n(t) + '.',
        [a + k * d, t - d, a * d + k]);
    },
    (r) => {
      const k = ri(r, 2, 45);
      return num('Quy luật của dãy hình que tính', 'Xếp que tính thành một hàng ' + n(k) + ' ô vuông liền nhau, hai ô cạnh nhau dùng chung một que. Cần tất cả bao nhiêu que tính?',
        3 * k + 1, 'Ô đầu cần ' + n(4) + ' que, mỗi ô sau cần thêm ' + n(3) + ' que. Số que: ' + n(4) + ' + ' + n(k - 1) + ' × ' + n(3) + ' = ' + n(3 * k + 1) + '.',
        [4 * k, 3 * k, 3 * k + 4], 'VD');
    },
    (r) => {
      const k = ri(r, 2, 45);
      return num('Quy luật của dãy hình que tính', 'Xếp que tính thành một hàng ' + n(k) + ' hình tam giác liền nhau, hai hình cạnh nhau dùng chung một que. Cần tất cả bao nhiêu que tính?',
        2 * k + 1, 'Hình đầu cần ' + n(3) + ' que, mỗi hình sau cần thêm ' + n(2) + ' que. Số que: ' + n(3) + ' + ' + n(k - 1) + ' × ' + n(2) + ' = ' + n(2 * k + 1) + '.',
        [3 * k, 2 * k, 2 * k + 3], 'VD');
    },
    (r) => {
      const a = ri(r, 2, 15), d = ri(r, 2, 9), k = ri(r, 4, 15), t = a + (k - 1) * d;
      return num('Vị trí của một số trong dãy', 'Dãy số ' + n(a) + ', ' + n(a + d) + ', ' + n(a + 2 * d) + ', … cứ thế cộng thêm ' + n(d) + '. Số ' + n(t) + ' là số thứ mấy của dãy?',
        k, 'Từ ' + n(a) + ' đến ' + n(t) + ' cộng thêm ' + n(t - a) + ', tức ' + n(t - a) + ' : ' + n(d) + ' = ' + n(k - 1) + ' lần cộng. Vậy ' + n(t) + ' là số thứ ' + n(k) + '.',
        [k - 1, k + 1, Math.floor(t / d)]);
    }
  ];

  const customary = [
    (r) => { const x = ri(r, 2, 60); return num('Đổi foot ra inch', n(x) + ' foot bằng bao nhiêu inch?', 12 * x,
      'Ta có ' + n(1) + ' foot = ' + n(12) + ' inch. Vậy ' + n(x) + ' foot = ' + n(x) + ' × ' + n(12) + ' = ' + n(12 * x) + ' inch.', [10 * x, x + 12, 3 * x], 'NB'); },
    (r) => { const x = ri(r, 2, 60); return num('Đổi yard ra foot', n(x) + ' yard bằng bao nhiêu foot?', 3 * x,
      'Ta có ' + n(1) + ' yard = ' + n(3) + ' foot. Vậy ' + n(x) + ' yard = ' + n(x) + ' × ' + n(3) + ' = ' + n(3 * x) + ' foot.', [12 * x, x + 3, 36 * x], 'NB'); },
    (r) => { const x = ri(r, 2, 9), y = ri(r, 2, 15); return num('Đổi pound và ounce', n(x) + ' pound ' + n(y) + ' ounce bằng bao nhiêu ounce?', 16 * x + y,
      'Ta có ' + n(1) + ' pound = ' + n(16) + ' ounce. ' + n(x) + ' pound = ' + n(16 * x) + ' ounce. Cộng thêm ' + n(y) + ' ounce được ' + n(16 * x + y) + ' ounce.', [10 * x + y, 16 * x, 12 * x + y]); },
    (r) => { const x = ri(r, 3, 6), y = ri(r, 2, 11); return num('Đổi foot và inch', 'Một bạn cao ' + n(x) + ' foot ' + n(y) + ' inch. Chiều cao đó bằng bao nhiêu inch?', 12 * x + y,
      n(x) + ' foot = ' + n(x) + ' × ' + n(12) + ' = ' + n(12 * x) + ' inch. Cộng thêm ' + n(y) + ' inch được ' + n(12 * x + y) + ' inch.', [10 * x + y, 12 * x, 12 * (x + y)]); },
    (r) => { const x = ri(r, 2, 40); return num('Đổi gallon ra quart', n(x) + ' gallon bằng bao nhiêu quart?', 4 * x,
      'Ta có ' + n(1) + ' gallon = ' + n(4) + ' quart. Vậy ' + n(x) + ' gallon = ' + n(x) + ' × ' + n(4) + ' = ' + n(4 * x) + ' quart.', [2 * x, x + 4, 8 * x], 'NB'); }
  ];

  const crossSections = [
    (r) => { const a = ri(r, 4, 15), b = ri(r, 3, a - 1), c = ri(r, 3, 12);
      return num('Mặt cắt song song với đáy của hình hộp', 'Một hình hộp chữ nhật dài ' + n(a) + ' cm, rộng ' + n(b) + ' cm, cao ' + n(c) + ' cm được cắt bằng một mặt phẳng song song với mặt đáy. Diện tích mặt cắt bằng bao nhiêu xăng-ti-mét vuông?',
        a * b, 'Mặt cắt song song với mặt đáy là hình chữ nhật bằng mặt đáy, kích thước ' + n(a) + ' cm và ' + n(b) + ' cm. Diện tích ' + n(a) + ' · ' + n(b) + ' = ' + n(a * b) + ' cm². Chiều cao không ảnh hưởng.',
        [a * c, b * c, 2 * (a + b)]); },
    (r) => { const a = ri(r, 4, 15), b = ri(r, 3, a - 1), c = ri(r, 3, 12);
      return num('Mặt cắt song song với mặt bên của hình hộp', 'Một hình hộp chữ nhật dài ' + n(a) + ' cm, rộng ' + n(b) + ' cm, cao ' + n(c) + ' cm được cắt bằng một mặt phẳng song song với mặt bên có hai cạnh là chiều rộng và chiều cao. Diện tích mặt cắt bằng bao nhiêu xăng-ti-mét vuông?',
        b * c, 'Mặt cắt là hình chữ nhật bằng mặt bên đó, kích thước ' + n(b) + ' cm và ' + n(c) + ' cm. Diện tích ' + n(b) + ' · ' + n(c) + ' = ' + n(b * c) + ' cm².',
        [a * b, a * c, a * b * c], 'VD'); },
    (r) => { const a = ri(r, 3, 30);
      return num('Mặt cắt của hình lập phương', 'Một hình lập phương cạnh ' + n(a) + ' cm được cắt bằng một mặt phẳng song song với một mặt. Chu vi mặt cắt bằng bao nhiêu xăng-ti-mét?',
        4 * a, 'Mặt cắt là hình vuông cạnh ' + n(a) + ' cm, bằng một mặt của hình lập phương. Chu vi ' + n(4) + ' · ' + n(a) + ' = ' + n(4 * a) + ' cm.',
        [a * a, 2 * a, 6 * a], 'NB'); },
    (r) => { const h = 2 * ri(r, 2, 12);
      return num('Mặt cắt của hình chóp tứ giác đều', 'Một hình chóp tứ giác đều có cạnh đáy ' + n(h) + ' cm. Cắt hình chóp bằng một mặt phẳng song song với đáy, đi qua trung điểm của chiều cao. Mặt cắt là hình vuông có diện tích bao nhiêu xăng-ti-mét vuông?',
        (h / 2) ** 2, 'Ở giữa chiều cao, cạnh mặt cắt bằng một nửa cạnh đáy: ' + n(h) + ' : ' + n(2) + ' = ' + n(h / 2) + ' cm. Diện tích ' + n(h / 2) + ' · ' + n(h / 2) + ' = ' + n((h / 2) ** 2) + ' cm².',
        [h * h / 2, h * h, h * 2], 'VD'); },
    (r) => { const a = ri(r, 3, 12), b = 2 * ri(r, 2, 8), c = ri(r, 5, 20);
      return num('Mặt cắt của hình lăng trụ tam giác', 'Một hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông ' + n(a) + ' cm và ' + n(b) + ' cm, chiều cao lăng trụ ' + n(c) + ' cm. Cắt bằng một mặt phẳng song song với đáy. Diện tích mặt cắt bằng bao nhiêu xăng-ti-mét vuông?',
        a * b / 2, 'Mặt cắt song song với đáy là tam giác vuông bằng đáy. Diện tích ' + n(a) + ' · ' + n(b) + ' : ' + n(2) + ' = ' + n(a * b / 2) + ' cm².',
        [a * b, a * b * c / 2, a + b]); }
  ];

  const samples = [
    (r) => { const n0 = pick(r, [20, 25, 40, 50]), N0 = 100 * ri(r, 4, 12), k = ri(r, 2, n0 - 2), e = N0 * k / n0;
      if (!Number.isInteger(e)) return null;
      return num('Ước lượng từ mẫu ngẫu nhiên', 'Một trường có ' + n(N0) + ' học sinh. Chọn ngẫu nhiên ' + n(n0) + ' học sinh thì có ' + n(k) + ' bạn thích bóng đá. Hãy ước lượng số học sinh thích bóng đá của cả trường.',
        e, 'Tỉ lệ trong mẫu là ' + n(k) + ' : ' + n(n0) + '. Ước lượng cả trường: ' + n(N0) + ' · ' + n(k) + ' : ' + n(n0) + ' = ' + n(e) + ' học sinh.',
        [N0 - e, k * n0, Math.round(e / 2)]); },
    (r) => { const n0 = pick(r, [50, 100, 200]), N0 = 1000 * ri(r, 1, 9), k = ri(r, 1, 9), e = N0 * k / n0;
      if (!Number.isInteger(e)) return null;
      return num('Ước lượng sản phẩm lỗi', 'Kiểm tra ngẫu nhiên ' + n(n0) + ' sản phẩm trong một lô ' + n(N0) + ' sản phẩm thì thấy ' + n(k) + ' sản phẩm lỗi. Hãy ước lượng số sản phẩm lỗi của cả lô.',
        e, 'Tỉ lệ lỗi trong mẫu là ' + n(k) + ' : ' + n(n0) + '. Ước lượng cả lô: ' + n(N0) + ' · ' + n(k) + ' : ' + n(n0) + ' = ' + n(e) + ' sản phẩm.',
        [e * 10, k * 10, e + k]); },
    (r) => { const n0 = pick(r, [20, 25, 50]), k = ri(r, 2, n0 - 1), p = 100 * k / n0;
      return num('Tỉ lệ phần trăm trong mẫu', 'Trong một mẫu ngẫu nhiên gồm ' + n(n0) + ' học sinh có ' + n(k) + ' bạn đeo kính. Tỉ lệ phần trăm số bạn đeo kính trong mẫu là bao nhiêu?',
        p, 'Tỉ lệ là ' + n(k) + ' : ' + n(n0) + ' = ' + n(k / n0) + ', tức ' + n(p) + '%.', [k, 100 - p, p / 2 === Math.floor(p / 2) ? p / 2 : p + 1]); },
    (r) => { const N0 = 100 * ri(r, 5, 15), n0 = pick(r, [20, 40, 50]), e = 10 * ri(r, 1, N0 / 10 - 1), k = e * n0 / N0;
      if (!Number.isInteger(k)) return null;
      return num('Dự đoán kết quả của mẫu', 'Một trường có ' + n(N0) + ' học sinh, trong đó khoảng ' + n(e) + ' bạn đi xe buýt. Nếu chọn ngẫu nhiên ' + n(n0) + ' học sinh thì dự đoán có khoảng bao nhiêu bạn đi xe buýt?',
        k, 'Tỉ lệ đi xe buýt là ' + n(e) + ' : ' + n(N0) + '. Trong mẫu ' + n(n0) + ' bạn có khoảng ' + n(n0) + ' · ' + n(e) + ' : ' + n(N0) + ' = ' + n(k) + ' bạn.',
        [k + 1, n0 - k, k + 2], 'VD'); }
  ];

  const zeros = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  const standard = [
    (r) => { const m = ri(r, 11, 99), k = ri(r, 4, 14), big = zeros(String(m) + '0'.repeat(k - 1));
      return num('Số mũ trong dạng chuẩn của số lớn', 'Viết số $' + big + '$ ở dạng chuẩn $a \\cdot 10^n$ với $1 \\le a < 10$. Số mũ $n$ bằng bao nhiêu?',
        k, 'Dời dấu phẩy sang trái ' + n(k) + ' chữ số để được $a = ' + N(m / 10) + '$. Vậy $' + big + ' = ' + N(m / 10) + ' \\cdot 10^{' + k + '}$, nên $n = ' + k + '$.',
        [k - 1, k + 1, k + 2]); },
    (r) => { const m = ri(r, 11, 99), k = ri(r, 3, 9), small = '0{,}' + '0'.repeat(k - 1) + String(m);
      return num('Số mũ âm trong dạng chuẩn', 'Viết số $' + small + '$ ở dạng chuẩn $a \\cdot 10^n$ với $1 \\le a < 10$. Số mũ $n$ bằng bao nhiêu?',
        -k, 'Dời dấu phẩy sang phải ' + n(k) + ' chữ số để được $a = ' + N(m / 10) + '$. Số đã cho nhỏ hơn ' + n(1) + ' nên số mũ âm: $n = -' + k + '$.',
        [k, -k + 1, -k - 1], 'VD', { signed: true }); },
    (r) => { const m = ri(r, 11, 99), k = ri(r, 4, 12), big = zeros(String(m) + '0'.repeat(k - 1));
      return num('Tìm a trong dạng chuẩn', 'Viết số $' + big + '$ ở dạng chuẩn $a \\cdot 10^n$ với $1 \\le a < 10$. Tìm $a$.',
        m / 10, 'Dạng chuẩn cần $1 \\le a < 10$. Dời dấu phẩy sang trái ' + n(k) + ' chữ số được $a = ' + N(m / 10) + '$.',
        [m, m / 100, m / 10 + 1], 'NB'); },
    (r) => { const a = ri(r, 1, 3), b = ri(r, 2, 3), p = ri(r, 2, 9), q = ri(r, 2, 9);
      return num('Nhân hai số ở dạng chuẩn', 'Tính $(' + a + ' \\cdot 10^{' + p + '}) \\cdot (' + b + ' \\cdot 10^{' + q + '})$ rồi viết kết quả ở dạng chuẩn $a \\cdot 10^n$. Số mũ $n$ bằng bao nhiêu?',
        p + q, 'Nhân hai phần số: $' + a + ' \\cdot ' + b + ' = ' + a * b + '$ (vẫn nhỏ hơn ' + n(10) + '). Nhân hai luỹ thừa: $10^{' + p + '} \\cdot 10^{' + q + '} = 10^{' + (p + q) + '}$. Vậy $n = ' + (p + q) + '$.',
        [p * q, p + q + 1, Math.abs(p - q) || p + q + 2], 'VD'); }
  ];

  const P = (a, b) => '$(' + N(a) + '; ' + N(b) + ')$';
  const transforms = [
    (r) => { const a = ri(r, -9, 9) || 4, b = ri(r, 2, 9) * pick(r, [1, -1]);
      return num('Đối xứng qua trục hoành', 'Lấy đối xứng điểm $A$' + P(a, b) + ' qua trục hoành được điểm $A\'$. Tung độ của $A\'$ bằng bao nhiêu?',
        -b, 'Đối xứng qua trục hoành giữ nguyên hoành độ, đổi dấu tung độ. Vậy $A\'$' + P(a, -b) + ', tung độ là ' + n(-b) + '.',
        [b, a, -a === -b ? b + 1 : -a], 'NB', { signed: true }); },
    (r) => { const a = ri(r, 2, 9) * pick(r, [1, -1]), b = ri(r, -9, 9) || 3;
      return num('Đối xứng qua trục tung', 'Lấy đối xứng điểm $B$' + P(a, b) + ' qua trục tung được điểm $B\'$. Hoành độ của $B\'$ bằng bao nhiêu?',
        -a, 'Đối xứng qua trục tung giữ nguyên tung độ, đổi dấu hoành độ. Vậy $B\'$' + P(-a, b) + ', hoành độ là ' + n(-a) + '.',
        [a, b, -b === -a ? a + 1 : -b], 'NB', { signed: true }); },
    (r) => { const a = ri(r, -9, 9), b = ri(r, -9, 9), p = ri(r, -6, 6) || 2, q = ri(r, -6, 6) || -3;
      return num('Tịnh tiến một điểm', 'Tịnh tiến điểm $M$' + P(a, b) + ' theo vectơ ' + P(p, q) + ' được điểm $M\'$. Hoành độ của $M\'$ bằng bao nhiêu?',
        a + p, 'Tịnh tiến theo vectơ ' + P(p, q) + ' thì cộng ' + n(p) + ' vào hoành độ và cộng ' + n(q) + ' vào tung độ. $M\'$' + P(a + p, b + q) + ', hoành độ là ' + n(a + p) + '.',
        [a - p, b + q === a + p ? a + p + 1 : b + q, a + p + (p > 0 ? 1 : -1)], 'TH', { signed: true }); },
    (r) => { const a = ri(r, -9, 9), b = ri(r, -9, 9), p = ri(r, -6, 6) || -2, q = ri(r, -6, 6) || 4;
      return num('Tịnh tiến một điểm', 'Tịnh tiến điểm $N$' + P(a, b) + ' theo vectơ ' + P(p, q) + ' được điểm $N\'$. Tung độ của $N\'$ bằng bao nhiêu?',
        b + q, 'Tịnh tiến theo vectơ ' + P(p, q) + ' thì cộng ' + n(q) + ' vào tung độ. $N\'$' + P(a + p, b + q) + ', tung độ là ' + n(b + q) + '.',
        [b - q, a + p === b + q ? b + q + 1 : a + p, b + q + (q > 0 ? 1 : -1)], 'TH', { signed: true }); },
    (r) => { const a = ri(r, 2, 9) * pick(r, [1, -1]), b = ri(r, 2, 9) * pick(r, [1, -1]);
      if (a + b === 0) return null;
      return num('Đối xứng qua gốc toạ độ', 'Lấy đối xứng điểm $C$' + P(a, b) + ' qua gốc toạ độ $O$ được điểm $C\'$. Tổng hoành độ và tung độ của $C\'$ bằng bao nhiêu?',
        -(a + b), 'Đối xứng qua gốc $O$ đổi dấu cả hai toạ độ: $C\'$' + P(-a, -b) + '. Tổng là ' + n(-a) + ' + (' + n(-b) + ') = ' + n(-(a + b)) + '.',
        [a + b, a - b === -(a + b) ? a + b + 1 : a - b, -(a + b) + 1], 'VD', { signed: true }); }
  ];

  const scatter = [
    (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 30), c = ri(r, 2, 15);
      return num('Dự đoán bằng đường xu hướng', 'Đường xu hướng của một biểu đồ phân tán là $y = ' + a + 'x + ' + b + '$. Dự đoán giá trị của $y$ khi $x = ' + c + '$.',
        a * c + b, 'Thay $x = ' + c + '$: $y = ' + a + ' \\cdot ' + c + ' + ' + b + ' = ' + (a * c + b) + '$.', [a + c + b, a * (c + b), a * c], 'TH'); },
    (r) => { const a = ri(r, 2, 9), b = ri(r, 2, 30), c = ri(r, 2, 15), y = a * c + b;
      return num('Dùng đường xu hướng tìm x', 'Đường xu hướng của một biểu đồ phân tán là $y = ' + a + 'x + ' + b + '$. Khi $y = ' + y + '$ thì $x$ bằng bao nhiêu?',
        c, 'Giải $' + a + 'x + ' + b + ' = ' + y + '$: $' + a + 'x = ' + (y - b) + '$, nên $x = ' + c + '$.', [c + 1, c - 1, y - b], 'VD'); },
    (r) => { const g = pick(r, [20, 25, 50]), k = ri(r, 2, g - 1), p = 100 * k / g;
      return num('Tỉ lệ theo hàng của bảng hai chiều', 'Bảng hai chiều cho biết lớp có ' + n(g) + ' bạn nữ, trong đó ' + n(k) + ' bạn nữ thích thể thao. Trong các bạn nữ, tỉ lệ phần trăm thích thể thao là bao nhiêu?',
        p, 'Chia cho tổng của hàng "nữ": ' + n(k) + ' : ' + n(g) + ' = ' + n(k / g) + ', tức ' + n(p) + '%.', [k, 100 - p, p + 2]); },
    (r) => { const a = ri(r, 2, 20), b = ri(r, 2, 20), c = ri(r, 2, 20), d = ri(r, 2, 20);
      return num('Đọc bảng hai chiều', 'Bảng hai chiều: nam thích thể thao ' + n(a) + ' bạn, nam không thích ' + n(b) + ' bạn, nữ thích thể thao ' + n(c) + ' bạn, nữ không thích ' + n(d) + ' bạn. Có tất cả bao nhiêu bạn thích thể thao?',
        a + c, 'Cộng cột "thích thể thao" của cả nam và nữ: ' + n(a) + ' + ' + n(c) + ' = ' + n(a + c) + '.', [a + b, a + b + c + d, c + d], 'NB'); }
  ];

  return {
    'g1/combining-shapes': combining,
    'g4/line-plots-fractions': linePlots,
    'g4/number-shape-patterns': patterns,
    'g4/us-customary-units': customary,
    'g7/cross-sections-of-solids': crossSections,
    'g7/random-samples': samples,
    'g7/standard-form': standard,
    'g8/coordinate-transformations': transforms,
    'g8/scatter-plots-two-way-tables': scatter
  };
};
