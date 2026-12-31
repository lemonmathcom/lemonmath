'use strict';
/*
 * Bộ sinh câu tự động cho Ngân hàng câu hỏi (chủ dự án chốt 1/12/2026).
 * Mỗi bài học có hỗ trợ có một danh sách dạng; mỗi dạng là một hàm sinh câu
 * từ bộ số ngẫu nhiên có hạt giống cố định, nên cùng một mã câu luôn ra cùng một đề (link chia sẻ, phiếu đã lưu không đổi).
 * Mọi đáp án được TÍNH bằng mã, không viết tay; phương án nhiễu là kết quả của lỗi hay gặp.
 *
 *   const { generateLesson, LESSONS } = require('./question-gen');
 *   generateLesson('g3/six-times-table', 24) -> [{ type, level, dang, q, opts, key, expl }]
 *
 * Kiểm thử: node --test tools/test/question-gen.test.js
 */

const GEN_VERSION = 1; // đổi số này thì toàn bộ câu tự sinh đổi đề
const secondaryLessons = { ...require('./question-gen-secondary.js'), ...require('./question-gen-sparse.js') };
const advancedLessons = require('./question-gen-advanced.js');

// ---------------------------------------------------------------- số ngẫu nhiên có hạt giống
function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pick = (r, list) => list[Math.floor(r() * list.length)];
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const round = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d;

// ---------------------------------------------------------------- cách viết số (bản Việt)
// 6400 -> 6\,400 ; 2.5 -> 2{,}5 (trong công thức) ; 2,5 trong lời văn và ô đáp số
function N(x) {
  x = round(x);
  const neg = x < 0;
  const [int, dec] = String(Math.abs(x)).split('.');
  const grouped = int.length >= 4 ? int.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') : int;
  return (neg ? '-' : '') + grouped + (dec ? '{,}' + dec : '');
}
const M = (x) => '$' + N(x) + '$';
const plain = (x) => String(round(x)).replace('.', ',');
const fr = (a, b) => `\\dfrac{${a}}{${b}}`;
const T = '\\times';
const D = ':';

const NAMES = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Lan', 'Minh', 'Nam', 'Mai', 'Hùng', 'Linh', 'Khôi', 'Ngọc', 'Phúc'];
const THINGS = [['quyển vở', 'quyển'], ['cái kẹo', 'cái'], ['quả cam', 'quả'], ['bông hoa', 'bông'], ['viên bi', 'viên'],
  ['cây bút chì', 'cây'], ['nhãn vở', 'cái'], ['quả táo', 'quả'], ['cái bánh', 'cái'], ['tờ giấy màu', 'tờ']];
const two = (r) => { const a = pick(r, NAMES); let b = pick(r, NAMES); while (b === a) b = pick(r, NAMES); return [a, b]; };

/*
 * Mỗi hàm sinh trả về { dang, level, q, ans, ds, expl, sa } :
 *   q    đề (Markdown, công thức trong $…$), không gồm phương án
 *   ans  đáp án: số, hoặc chuỗi TeX (phân số…) thì chỉ ra câu trắc nghiệm
 *   ds   các phương án nhiễu (cùng kiểu với ans), lấy từ lỗi hay gặp
 *   expl lời giải
 *   sa   false nếu dạng này không hợp làm câu trả lời ngắn
 */
const G = {};

// ---- cộng, trừ
function addParts(r, lo, hi, carry, blo, bhi) {
  for (let k = 0; k < 200; k++) {
    const a = ri(r, lo, hi), b = ri(r, blo || lo, bhi || hi);
    if (a + b > hi * 1.0001 && hi >= 10) continue;
    const c = (a % 10) + (b % 10) >= 10;
    if (carry === undefined || carry === c) return [a, b];
  }
  return [lo, lo];
}
G.add = (r, o) => {
  const [a, b] = addParts(r, o.lo || 1, o.max, o.carry, o.blo, o.bmax);
  const s = a + b;
  const carried = a % 10 + b % 10 >= 10;
  return { dang: 'Tính tổng', q: `Tính: $${N(a)}+${N(b)}=$ ?`, ans: s, ds: carried ? [s - 10, s + 1, s - 1, s + 10] : [s + 1, s - 1, Math.abs(a - b), s + 2],
    expl: `Ta có $${N(a)}+${N(b)}=${N(s)}$.` + (carried && Math.max(a, b) >= 10 ? ` Cộng hàng đơn vị: $${a % 10}+${b % 10}=${a % 10 + b % 10}$, viết $${(a + b) % 10}$, nhớ $1$ sang hàng chục.` : '') };
};
G.sub = (r, o) => {
  for (let k = 0; k < 200; k++) {
    const a = ri(r, Math.max(o.lo || 2, 2), o.max), b = ri(r, Math.min(o.blo || 1, a - 1), Math.min(a - 1, o.bmax || a - 1));
    const borrow = a % 10 < b % 10;
    if (o.borrow !== undefined && o.borrow !== borrow) continue;
    const d = a - b;
    const wrong = borrow ? Number(String(Math.floor(a / 10) - Math.floor(b / 10)) + String(b % 10 - a % 10)) : d + 10;
    return { dang: 'Tính hiệu', q: `Tính: $${N(a)}-${N(b)}=$ ?`, ans: d, ds: borrow ? [wrong, d + 1, d - 1, d + 10, d - 10] : [d + 1, d - 1, a + b, d + 2],
      expl: `Ta có $${N(a)}-${N(b)}=${N(d)}$.` + (borrow ? ` Hàng đơn vị $${a % 10}$ không trừ được $${b % 10}$, ta lấy $${a % 10 + 10}-${b % 10}=${a % 10 + 10 - b % 10}$, nhớ $1$ sang hàng chục của số trừ.` : '') + ` Thử lại: $${N(d)}+${N(b)}=${N(a)}$.` };
  }
};
G.missingAdd = (r, o) => {
  const a = ri(r, 1, o.max - 1), b = ri(r, 1, o.max - a), s = a + b, first = r() < 0.5;
  return { dang: 'Tìm số hạng chưa biết', level: 'TH', q: first ? `Tìm $\\square$, biết $\\square+${N(b)}=${N(s)}$.` : `Tìm $\\square$, biết $${N(b)}+\\square=${N(s)}$.`,
    ans: a, ds: [s + b, a + 1, a - 1, s], expl: `Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng kia: $${N(s)}-${N(b)}=${N(a)}$.\n\nVậy $\\square=${N(a)}$.` };
};
G.missingSub = (r, o) => {
  const a = ri(r, 3, o.max), b = ri(r, 1, a - 1), d = a - b;
  if (r() < 0.5) return { dang: 'Tìm số bị trừ', level: 'TH', q: `Tìm $\\square$, biết $\\square-${N(b)}=${N(d)}$.`, ans: a, ds: [d - b > 0 ? d - b : a + 10, a + 1, a - 1, b],
    expl: `Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ: $${N(d)}+${N(b)}=${N(a)}$.\n\nVậy $\\square=${N(a)}$.` };
  return { dang: 'Tìm số trừ', level: 'TH', q: `Tìm $\\square$, biết $${N(a)}-\\square=${N(d)}$.`, ans: b, ds: [a + d, b + 1, b - 1, d],
    expl: `Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu: $${N(a)}-${N(d)}=${N(b)}$.\n\nVậy $\\square=${N(b)}$.` };
};

// ---- nhân, chia
G.table = (r, o) => {
  const k = o.k || ri(r, 2, 9), b = ri(r, 1, 10), p = k * b;
  if (r() < 0.55) return { dang: `Bảng nhân ${k}`, level: 'NB', q: `Tính: $${k}${T}${b}=$ ?`, ans: p, ds: [p + k, p - k, k + b, p + 1], expl: `Theo bảng nhân ${k}: $${k}${T}${b}=${p}$.` };
  return { dang: `Bảng chia ${k}`, level: 'NB', q: `Tính: $${p}${D}${k}=$ ?`, ans: b, ds: [b + 1, b - 1, p - k, b + 2], expl: `Vì $${k}${T}${b}=${p}$ nên $${p}${D}${k}=${b}$.` };
};
G.tableWord = (r, o) => {
  const k = o.k || ri(r, 2, 9), n = ri(r, 3, 10), [thing, unit] = pick(r, THINGS);
  if (r() < 0.5) return { dang: 'Bài toán nhóm bằng nhau', level: 'TH', q: `Mỗi hộp có $${k}$ ${thing}. Hỏi $${n}$ hộp như thế có tất cả bao nhiêu ${thing}?`, ans: k * n,
    ds: [k + n, k * n + k, k * n - k, k * (n + 1) + 1], expl: `Bài giải\n\n$${n}$ hộp có số ${thing} là: $${k}${T}${n}=${k * n}$ (${unit}).\n\nĐáp số: $${k * n}$ ${unit}.` };
  return { dang: 'Bài toán chia đều', level: 'TH', q: `Có $${k * n}$ ${thing} chia đều cho $${k}$ bạn. Hỏi mỗi bạn được bao nhiêu ${thing}?`, ans: n,
    ds: [k * n - k, n + 1, n - 1, k * n + k].filter((x) => x !== n), expl: `Bài giải\n\nMỗi bạn được số ${thing} là: $${k * n}${D}${k}=${n}$ (${unit}).\n\nĐáp số: $${n}$ ${unit}.` };
};
G.missingMul = (r) => {
  const a = ri(r, 2, 9), b = ri(r, 2, 10), p = a * b;
  const kind = ri(r, 0, 2);
  if (kind === 0) return { dang: 'Tìm thừa số chưa biết', level: 'TH', q: `Tìm $\\square$, biết $\\square${T}${a}=${p}$.`, ans: b, ds: [p * a, p - a, b + 1, b - 1].filter((x) => x > 0),
    expl: `Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số kia: $${p}${D}${a}=${b}$.\n\nVậy $\\square=${b}$.` };
  if (kind === 1) return { dang: 'Tìm số bị chia', level: 'TH', q: `Tìm $\\square$, biết $\\square${D}${a}=${b}$.`, ans: p, ds: [p + a, a + b, p - a, p + b],
    expl: `Muốn tìm số bị chia, ta lấy thương nhân với số chia: $${b}${T}${a}=${p}$.\n\nVậy $\\square=${p}$.` };
  return { dang: 'Tìm số chia', level: 'TH', q: `Tìm $\\square$, biết $${p}${D}\\square=${b}$.`, ans: a, ds: [p * b, a + 1, a - 1, p - b].filter((x) => x > 0),
    expl: `Muốn tìm số chia, ta lấy số bị chia chia cho thương: $${p}${D}${b}=${a}$.\n\nVậy $\\square=${a}$.` };
};
G.mul1 = (r, o) => {
  const a = ri(r, o.lo, o.hi), b = ri(r, 2, 9), p = a * b;
  // quên cộng phần nhớ ở một hàng: kết quả nhỏ hơn 10 hoặc 100 đơn vị
  return { dang: 'Nhân với số có một chữ số', level: o.level || 'NB', q: `Tính: $${N(a)}${T}${b}=$ ?`, ans: p, ds: [p - 10, p + 10, p - 100, p + b, p - b],
    expl: `Đặt tính rồi tính, nhân lần lượt từ hàng đơn vị sang trái, nhớ sang hàng tiếp theo khi tích một hàng từ $10$ trở lên.\n\nTa có $${N(a)}${T}${b}=${N(p)}$.` };
};
G.div1 = (r, o) => {
  const b = ri(r, 2, 9), q = ri(r, o.lo, o.hi), n = q * b;
  return { dang: 'Chia cho số có một chữ số', level: o.level || 'NB', q: `Tính: $${N(n)}${D}${b}=$ ?`, ans: q, ds: [q + 10, q - 10, q + 1, q - 1, Math.floor(q / 10)],
    expl: `Đặt tính rồi tính, chia lần lượt từ hàng cao nhất.\n\nTa có $${N(n)}${D}${b}=${N(q)}$. Thử lại: $${N(q)}${T}${b}=${N(n)}$.` };
};
G.mul2 = (r) => {
  const a = ri(r, 12, 399), b = ri(r, 11, 59), p = a * b, t = b % 10, h = Math.floor(b / 10);
  return { dang: 'Nhân với số có hai chữ số', level: 'TH', q: `Tính: $${N(a)}${T}${b}=$ ?`, ans: p, ds: [a * t + a * h, a * t + a * h * 100, p + a, p - a],
    expl: `Ta có $${N(a)}${T}${b}=${N(a)}${T}${h * 10}+${N(a)}${T}${t}=${N(a * h * 10)}+${N(a * t)}=${N(p)}$.\n\n*Nhận xét.* Khi đặt tính, tích riêng thứ hai ($${N(a)}${T}${h}=${N(a * h)}$) viết lùi sang trái một cột.` };
};
G.div2 = (r) => {
  const b = ri(r, 12, 64), q = ri(r, 12, 299), n = q * b;
  return { dang: 'Chia cho số có hai chữ số', level: 'TH', q: `Tính: $${N(n)}${D}${b}=$ ?`, ans: q, ds: [q + 10, q - 10, q + 1, q - 1],
    expl: `Đặt tính rồi tính, ước lượng thương ở mỗi lượt chia.\n\nTa có $${N(n)}${D}${b}=${N(q)}$. Thử lại: $${N(q)}${T}${b}=${N(n)}$.` };
};
G.remainder = (r) => {
  const b = ri(r, 3, 9), q = ri(r, 3, 15), rem = ri(r, 1, b - 1), n = q * b + rem;
  if (r() < 0.5) return { dang: 'Phép chia có dư', level: 'TH', q: `Trong phép chia $${n}${D}${b}$, số dư là bao nhiêu?`, ans: rem, ds: [q, rem + 1, b - rem === rem ? rem + 2 : b - rem, 0].filter((x) => x !== rem),
    expl: `Ta có $${n}${D}${b}=${q}$ (dư $${rem}$), vì $${q}${T}${b}=${q * b}$ và $${n}-${q * b}=${rem}$.\n\nSố dư $${rem}$ bé hơn số chia $${b}$.` };
  const [thing, unit] = pick(r, THINGS);
  return { dang: 'Bài toán chia có dư', level: 'VD', q: `Có $${n}$ ${thing}, xếp vào các hộp, mỗi hộp $${b}$ ${unit}. Cần ít nhất bao nhiêu hộp để xếp hết số ${thing} đó?`, ans: q + 1, ds: [q, q + 2, rem],
    expl: `Bài giải\n\nTa có $${n}${D}${b}=${q}$ (dư $${rem}$).\n\nXếp được $${q}$ hộp đầy, còn thừa $${rem}$ ${unit} nên cần thêm $1$ hộp nữa.\n\nSố hộp cần ít nhất là: $${q}+1=${q + 1}$ (hộp).\n\nĐáp số: $${q + 1}$ hộp.` };
};
G.expr = (r, o) => {
  const a = ri(r, 2, o.big ? 90 : 30), b = ri(r, 2, 9), c = ri(r, 2, 9), kind = ri(r, 0, 3);
  if (kind === 0) return { dang: 'Biểu thức có cộng và nhân', level: 'TH', q: `Tính giá trị của biểu thức $${a}+${b}${T}${c}$.`, ans: a + b * c, ds: [(a + b) * c, a + b + c, a * b + c],
    expl: `Trong biểu thức có phép cộng và phép nhân, ta thực hiện phép nhân trước:\n\n$${a}+${b}${T}${c}=${a}+${b * c}=${a + b * c}$.` };
  if (kind === 1) return { dang: 'Biểu thức có dấu ngoặc', level: 'TH', q: `Tính giá trị của biểu thức $(${a}+${b})${T}${c}$.`, ans: (a + b) * c, ds: [a + b * c, a * c + b, (a + b) * c + c],
    expl: `Biểu thức có dấu ngoặc, ta tính trong ngoặc trước:\n\n$(${a}+${b})${T}${c}=${a + b}${T}${c}=${(a + b) * c}$.` };
  const p = b * c, big = p + a;
  if (kind === 2) return { dang: 'Biểu thức có trừ và chia', level: 'TH', q: `Tính giá trị của biểu thức $${big}-${p}${D}${b}$.`, ans: big - c, ds: [Math.floor((big - p) / b), big - p, big - c + b].filter((x) => x >= 0),
    expl: `Ta thực hiện phép chia trước:\n\n$${big}-${p}${D}${b}=${big}-${c}=${big - c}$.` };
  return { dang: 'Biểu thức ba phép tính', level: 'VD', q: `Tính giá trị của biểu thức $${a}${T}${b}-${p}${D}${c}$.`, ans: a * b - b, ds: [(a * b - p) / c, a * b - p, a * b + b].filter((x) => Number.isInteger(x) && x >= 0),
    expl: `Ta thực hiện phép nhân, phép chia trước, phép trừ sau:\n\n$${a}${T}${b}-${p}${D}${c}=${a * b}-${b}=${a * b - b}$.` };
};
G.letters = (r) => {
  const a = ri(r, 10, 99), b = ri(r, 2, 9), c = ri(r, 2, 9);
  if (r() < 0.5) return { dang: 'Giá trị biểu thức chứa chữ', level: 'TH', q: `Tính giá trị của biểu thức $a+b${T}${c}$ với $a=${a}$, $b=${b}$.`, ans: a + b * c, ds: [(a + b) * c, a + b + c, a * c + b],
    expl: `Thay $a=${a}$, $b=${b}$ vào biểu thức, ta được:\n\n$${a}+${b}${T}${c}=${a}+${b * c}=${a + b * c}$.` };
  const m = ri(r, 2, 6), n = ri(r, 2, 9);
  return { dang: 'Chu vi bằng biểu thức chứa chữ', level: 'VD', q: `Một hình vuông có cạnh là $a$ (cm). Chu vi hình vuông được tính bằng biểu thức $P=a${T}4$. Tính chu vi hình vuông (cm) khi $a=${m * n}$.`, ans: m * n * 4, ds: [m * n * 2, m * n * m * n, m * n + 4],
    expl: `Thay $a=${m * n}$ vào biểu thức, ta được $P=${m * n}${T}4=${m * n * 4}$ (cm).\n\nVậy chu vi hình vuông là $${m * n * 4}$ cm.` };
};

// ---- số tự nhiên
function digitsOf(n) { return String(n).split('').map(Number); }
G.compare = (r, o) => {
  const lo = 10 ** (o.digits - 1), hi = 10 ** o.digits - 1;
  const base = ri(r, lo, hi), list = new Set([base]);
  while (list.size < 4) {
    const ds = digitsOf(base), i = ri(r, 1, ds.length - 1), j = ri(r, 0, ds.length - 1);
    const sw = ds.slice(); [sw[i], sw[j]] = [sw[j], sw[i]];
    const cand = r() < 0.5 && sw[0] !== 0 ? Number(sw.join('')) : base + (r() < 0.5 ? -1 : 1) * ri(r, 1, 10 ** ri(r, 0, o.digits - 2));
    if (cand >= lo && cand <= hi) list.add(cand);
  }
  const arr = [...list], max = r() < 0.5;
  const ans = max ? Math.max(...arr) : Math.min(...arr);
  return { dang: 'So sánh các số', level: 'NB', q: `Số ${max ? 'lớn' : 'bé'} nhất trong các số $${arr.map(N).join('$; $')}$ là số nào?`, ans, ds: arr.filter((x) => x !== ans), fixed: true, sa: false,
    expl: `So sánh các chữ số cùng hàng, lần lượt từ hàng cao nhất (các số đều có ${o.digits} chữ số).\n\nVậy số ${max ? 'lớn' : 'bé'} nhất là $${N(ans)}$.` };
};
G.placeValue = (r, o) => {
  const lo = 10 ** (o.digits - 1), n = ri(r, lo, 10 ** o.digits - 1), ds = digitsOf(n);
  const i = ri(r, 0, ds.length - 2), d = ds[i] || 1;
  const nn = Number(ds.map((x, k) => (k === i ? d : x)).join(''));
  const value = d * 10 ** (ds.length - 1 - i);
  const names = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu', 'chục triệu', 'trăm triệu'];
  return { dang: 'Giá trị của chữ số theo hàng', level: 'TH', q: `Trong số $${N(nn)}$, chữ số $${d}$ ở hàng ${names[ds.length - 1 - i]} có giá trị là bao nhiêu?`, ans: value,
    ds: [d, value * 10, value / 10].filter((x) => Number.isInteger(x) && x !== value),
    expl: `Chữ số $${d}$ đứng ở hàng ${names[ds.length - 1 - i]} nên có giá trị là $${d}${T}${N(10 ** (ds.length - 1 - i))}=${N(value)}$.` };
};
G.expand = (r) => {
  const h = ri(r, 1, 9), t = ri(r, 0, 9), u = ri(r, 0, 9), n = 100 * h + 10 * t + u;
  return { dang: 'Viết số từ các trăm, chục, đơn vị', level: 'NB', q: `Số gồm $${h}$ trăm, $${t}$ chục và $${u}$ đơn vị là số nào?`, ans: n,
    ds: [100 * h + 10 * u + t, 100 * t + 10 * h + u, h + t + u, 100 * h + t + u].filter((x) => x !== n && x > 0),
    expl: `Ta có $${h}$ trăm, $${t}$ chục, $${u}$ đơn vị viết là $${n}$, vì $${n}=${100 * h}+${10 * t}+${u}$.` };
};
G.rounding = (r, o) => {
  const p = o.place, n = ri(r, p * 3, p * 999 > 999999 ? 999999 : p * 99), lower = Math.floor(n / p) * p;
  if (n % p === 0) return G.rounding(r, o);
  const ans = n - lower >= p / 2 ? lower + p : lower, other = ans === lower ? lower + p : lower;
  const names = { 10: 'chục', 100: 'trăm', 1000: 'nghìn', 10000: 'chục nghìn', 100000: 'trăm nghìn' };
  const nextP = p * 10, alt = Math.round(n / nextP) * nextP;
  return { dang: `Làm tròn số đến hàng ${names[p]}`, level: 'TH', q: `Làm tròn số $${N(n)}$ đến hàng ${names[p]}, ta được số nào?`, ans, ds: [other, alt, n - (n % (p / 10 || 1))].filter((x) => x > 0 && x !== ans),
    expl: `Chữ số ngay sau hàng ${names[p]} là $${Math.floor((n % p) / (p / 10))}$ ${Math.floor((n % p) / (p / 10)) >= 5 ? '(lớn hơn hoặc bằng 5) nên ta làm tròn lên' : '(bé hơn 5) nên ta làm tròn xuống'}.\n\nVậy làm tròn $${N(n)}$ đến hàng ${names[p]} ta được $${N(ans)}$.` };
};
G.evenOdd = (r) => {
  const a = ri(r, 10, 60), b = a + ri(r, 8, 30), even = r() < 0.5;
  let c = 0; for (let x = a; x <= b; x++) if ((x % 2 === 0) === even) c++;
  return { dang: `Đếm số ${even ? 'chẵn' : 'lẻ'}`, level: 'VD', q: `Có bao nhiêu số ${even ? 'chẵn' : 'lẻ'} từ $${a}$ đến $${b}$?`, ans: c, ds: [b - a + 1 - c, c + 1, c - 1, b - a],
    expl: `Các số ${even ? 'chẵn' : 'lẻ'} từ $${a}$ đến $${b}$ cách đều nhau $2$ đơn vị, bắt đầu từ $${(a % 2 === 0) === even ? a : a + 1}$ và kết thúc ở $${(b % 2 === 0) === even ? b : b - 1}$.\n\nSố các số đó là: $(${(b % 2 === 0) === even ? b : b - 1}-${(a % 2 === 0) === even ? a : a + 1})${D}2+1=${c}$ (số).` };
};
const ROMAN = (n) => [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, c]) => { while (n >= v) { s += c; n -= v; } return s; }, '');
G.roman = (r) => {
  const n = ri(r, 4, 20), s = ROMAN(n);
  const wrong = s.includes('IV') || s.includes('IX') ? n + 2 : n + 1;
  return { dang: 'Đọc chữ số La Mã', level: 'NB', q: `Số La Mã $\\mathrm{${s}}$ có giá trị là bao nhiêu?`, ans: n, ds: [wrong, n - 1, n + 10].filter((x) => x !== n && x > 0),
    expl: `Ta có $\\mathrm{I}=1$, $\\mathrm{V}=5$, $\\mathrm{X}=10$; chữ số nhỏ đứng trước chữ số lớn thì trừ đi, đứng sau thì cộng vào.\n\nVậy $\\mathrm{${s}}=${n}$.` };
};

G.romanWrite = (r) => {
  const n = ri(r, 4, 20), s = ROMAN(n), rm = (x) => `\\mathrm{${x}}`;
  const wrong = [n === 4 ? 'IIII' : n === 9 ? 'VIIII' : ROMAN(n + 1), ROMAN(n - 1), s.split('').reverse().join('') !== s ? s.split('').reverse().join('') : ROMAN(n + 2)];
  return { dang: 'Viết số bằng chữ số La Mã', level: 'TH', q: `Số $${n}$ viết bằng chữ số La Mã là:`, ans: rm(s), ds: wrong.map(rm).filter((x) => x !== rm(s)), sa: false,
    expl: `Ta có $${n}=${s.split('').map((c) => ({ I: 1, V: 5, X: 10 })[c]).join('+').replace(/1\+5/g, '(5-1)').replace(/1\+10/g, '(10-1)')}$ nên số $${n}$ viết là $${rm(s)}$.` };
};

// ---- bài toán có lời văn
G.moreFewer = (r, o) => {
  const [p, q2] = two(r), [thing, unit] = pick(r, THINGS), a = ri(r, 8, o.max), b = ri(r, 2, Math.min(a - 1, o.max / 3));
  const more = r() < 0.5, ans = more ? a + b : a - b;
  return { dang: `Bài toán về ${more ? 'nhiều hơn' : 'ít hơn'}`, level: 'TH', q: `${p} có $${a}$ ${thing}. ${q2} có ${more ? 'nhiều' : 'ít'} hơn ${p} $${b}$ ${unit}. Hỏi ${q2} có bao nhiêu ${thing}?`,
    ans, ds: [more ? a - b : a + b, ans + 1, ans - 1, b],
    expl: `Bài giải\n\n${q2} có số ${thing} là: $${a}${more ? '+' : '-'}${b}=${ans}$ (${unit}).\n\nĐáp số: $${ans}$ ${unit}.` };
};
G.howManyMore = (r, o) => {
  const [p, q2] = two(r), [thing, unit] = pick(r, THINGS), a = ri(r, 10, o.max), b = ri(r, 3, a - 2);
  return { dang: 'Hơn, kém nhau bao nhiêu', level: 'TH', q: `${p} có $${a}$ ${thing}, ${q2} có $${b}$ ${thing}. Hỏi ${p} có nhiều hơn ${q2} bao nhiêu ${thing}?`, ans: a - b, ds: [a + b, a - b + 1, a - b - 1, b],
    expl: `Bài giải\n\n${p} có nhiều hơn ${q2} số ${thing} là: $${a}-${b}=${a - b}$ (${unit}).\n\nĐáp số: $${a - b}$ ${unit}.` };
};
G.scaling = (r) => {
  const [thing, unit] = pick(r, THINGS), a = ri(r, 2, 12), k = ri(r, 2, 9), up = r() < 0.5;
  if (up) return { dang: 'Gấp một số lên nhiều lần', level: 'TH', q: `${pick(r, NAMES)} có $${a}$ ${thing}. Số ${thing} của chị gấp $${k}$ lần số ${thing} đó. Hỏi chị có bao nhiêu ${thing}?`, ans: a * k, ds: [a + k, a * k + a, a * (k - 1)],
    expl: `Bài giải\n\nSố ${thing} của chị là: $${a}${T}${k}=${a * k}$ (${unit}).\n\nĐáp số: $${a * k}$ ${unit}.` };
  return { dang: 'Giảm một số đi nhiều lần', level: 'TH', q: `Có $${a * k}$ ${thing}. Số ${thing} đó giảm đi $${k}$ lần thì còn bao nhiêu ${thing}?`, ans: a, ds: [a * k - k, a + 1, a * k * k > 999 ? a + k : a * k * k],
    expl: `Bài giải\n\nGiảm $${a * k}$ đi $${k}$ lần, ta được: $${a * k}${D}${k}=${a}$ (${unit}).\n\nĐáp số: $${a}$ ${unit}.` };
};
G.timesLarger = (r) => {
  const b = ri(r, 2, 9), k = ri(r, 2, 9), a = b * k, [p, q2] = two(r);
  return { dang: 'Số lớn gấp mấy lần số bé', level: 'TH', q: `Sợi dây của ${p} dài $${a}$ cm, sợi dây của ${q2} dài $${b}$ cm. Hỏi sợi dây của ${p} dài gấp mấy lần sợi dây của ${q2}?`, ans: k, ds: [a - b, k + 1, a + b],
    expl: `Bài giải\n\nSợi dây của ${p} dài gấp sợi dây của ${q2} số lần là: $${a}${D}${b}=${k}$ (lần).\n\nĐáp số: $${k}$ lần.` };
};
G.twoStep = (r, o) => {
  const [thing, unit] = pick(r, THINGS), name = pick(r, NAMES), kind = ri(r, 0, 2);
  if (kind === 0) {
    const n = ri(r, 3, 9), each = ri(r, 4, 9), give = ri(r, 2, n * each - 2);
    const ans = n * each - give;
    return { dang: 'Bài toán hai bước: nhân rồi trừ', level: 'VD', q: `${name} có $${n}$ túi, mỗi túi $${each}$ ${thing}. ${name} cho bạn $${give}$ ${unit}. Hỏi ${name} còn lại bao nhiêu ${thing}?`, ans,
      ds: [n * each, n + each - give > 0 ? n + each - give : ans + 10, ans + each, give].filter((x) => x !== ans),
      expl: `Bài giải\n\nSố ${thing} ${name} có là: $${each}${T}${n}=${n * each}$ (${unit}).\n\n${name} còn lại số ${thing} là: $${n * each}-${give}=${ans}$ (${unit}).\n\nĐáp số: $${ans}$ ${unit}.` };
  }
  if (kind === 1) {
    const a = ri(r, 10, o.max || 60), b = ri(r, 3, Math.floor(a / 2)), more = a + b, total = a + more;
    return { dang: 'Bài toán hai bước: tìm số rồi tính tổng', level: 'VD', q: `Thùng thứ nhất có $${a}$ lít nước, thùng thứ hai có nhiều hơn thùng thứ nhất $${b}$ lít. Hỏi cả hai thùng có bao nhiêu lít nước?`, ans: total,
      ds: [a + b, more, total + b, total - b].filter((x) => x !== total),
      expl: `Bài giải\n\nThùng thứ hai có số lít nước là: $${a}+${b}=${more}$ ($l$).\n\nCả hai thùng có số lít nước là: $${a}+${more}=${total}$ ($l$).\n\nĐáp số: $${total}$ lít nước.` };
  }
  const k = ri(r, 2, 6), each = ri(r, 3, 9), groups = ri(r, 2, 5), total = k * each * groups;
  return { dang: 'Bài toán hai bước: nhân rồi chia', level: 'VD', q: `Mỗi hộp có $${each}$ ${thing}. Cô giáo mua $${k * groups}$ hộp rồi chia đều cho $${groups}$ tổ. Hỏi mỗi tổ được bao nhiêu ${thing}?`, ans: k * each,
    ds: [total, k * groups, each, k * each + each].filter((x) => x !== k * each),
    expl: `Bài giải\n\nSố ${thing} cô giáo mua là: $${each}${T}${k * groups}=${total}$ (${unit}).\n\nMỗi tổ được số ${thing} là: $${total}${D}${groups}=${k * each}$ (${unit}).\n\nĐáp số: $${k * each}$ ${unit}.` };
};
G.threeStep = (r) => {
  const price = pick(r, [3, 4, 5, 6, 8, 12, 15]), n = ri(r, 2, 6), price2 = pick(r, [2, 5, 7, 9, 10]), m = ri(r, 2, 5);
  const cost = price * n + price2 * m, pay = Math.ceil((cost + 1) / 10) * 10 + pick(r, [0, 10, 20]), ans = pay - cost;
  return { dang: 'Bài toán ba bước tính', level: 'VD', q: `Mẹ mua $${n}$ quyển vở, mỗi quyển giá $${price}$ nghìn đồng, và $${m}$ cây bút, mỗi cây giá $${price2}$ nghìn đồng. Mẹ đưa cô bán hàng $${pay}$ nghìn đồng. Hỏi cô bán hàng phải trả lại mẹ bao nhiêu nghìn đồng?`, ans,
    ds: [pay - price * n, pay - price - price2, cost, ans + 10].filter((x) => x > 0 && x !== ans),
    expl: `Bài giải\n\nMua vở hết số tiền là: $${price}${T}${n}=${price * n}$ (nghìn đồng).\n\nMua bút hết số tiền là: $${price2}${T}${m}=${price2 * m}$ (nghìn đồng).\n\nCô bán hàng trả lại mẹ số tiền là: $${pay}-${price * n}-${price2 * m}=${ans}$ (nghìn đồng).\n\nĐáp số: $${ans}$ nghìn đồng.` };
};
G.sumDiff = (r) => {
  const small = ri(r, 10, 200), diff = ri(r, 4, 120), big = small + diff, sum = big + small, askBig = r() < 0.5;
  const ans = askBig ? big : small;
  return { dang: 'Tìm hai số biết tổng và hiệu', level: 'VD', q: `Hai lớp 4A và 4B trồng được tất cả $${N(sum)}$ cây. Lớp 4A trồng được nhiều hơn lớp 4B $${diff}$ cây. Hỏi lớp ${askBig ? '4A' : '4B'} trồng được bao nhiêu cây?`, ans,
    ds: [askBig ? small : big, (sum + diff) / 2 === ans ? sum - diff : (sum + diff) / 2, sum / 2 | 0, ans + diff].filter((x) => Number.isInteger(x) && x > 0 && x !== ans),
    expl: `Bài giải\n\nSố cây lớp ${askBig ? '4A' : '4B'} trồng được là: $(${N(sum)}${askBig ? '+' : '-'}${diff})${D}2=${N(ans)}$ (cây).\n\nĐáp số: $${N(ans)}$ cây.\n\n*Nhận xét.* Số lớn bằng (tổng + hiệu) : 2, số bé bằng (tổng − hiệu) : 2.` };
};
G.sumRatio = (r) => {
  const m = ri(r, 1, 5); let n = m + ri(r, 1, 5); while (gcd(m, n) !== 1) n++; const unit = ri(r, 3, 30), a = m * unit, b = n * unit, bySum = r() < 0.5;
  if (bySum) return { dang: 'Tìm hai số biết tổng và tỉ số', level: 'VD', q: `Tổng của hai số là $${N(a + b)}$. Tỉ số của số bé và số lớn là $${fr(m, n)}$. Tìm số lớn.`, ans: b, ds: [a, Math.round((a + b) / 2), unit * (m + n)].filter((x) => x !== b),
    expl: `Bài giải\n\nTổng số phần bằng nhau là: $${m}+${n}=${m + n}$ (phần).\n\nGiá trị một phần là: $${N(a + b)}${D}${m + n}=${unit}$.\n\nSố lớn là: $${unit}${T}${n}=${N(b)}$.\n\nĐáp số: $${N(b)}$.` };
  return { dang: 'Tìm hai số biết hiệu và tỉ số', level: 'VD', q: `Hiệu của hai số là $${N(b - a)}$. Tỉ số của số bé và số lớn là $${fr(m, n)}$. Tìm số bé.`, ans: a, ds: [b, unit, (b - a) * m].filter((x) => x !== a),
    expl: `Bài giải\n\nHiệu số phần bằng nhau là: $${n}-${m}=${n - m}$ (phần).\n\nGiá trị một phần là: $${N(b - a)}${D}${n - m}=${unit}$.\n\nSố bé là: $${unit}${T}${m}=${N(a)}$.\n\nĐáp số: $${N(a)}$.` };
};
G.mean = (r) => {
  const k = ri(r, 3, 5), avg = ri(r, 12, 80), vals = [];
  let rest = avg * k;
  for (let i = 0; i < k - 1; i++) { const v = avg + ri(r, -10, 10); vals.push(v); rest -= v; }
  vals.push(rest);
  if (vals.some((v) => v <= 0)) return G.mean(r);
  const sum = avg * k;
  return { dang: 'Tìm số trung bình cộng', level: 'TH', q: `Tìm số trung bình cộng của các số: $${vals.join('$; $')}$.`, ans: avg, ds: [sum, avg + 1, Math.round(sum / (k + 1)), avg - 1].filter((x) => x !== avg),
    expl: `Muốn tìm số trung bình cộng của nhiều số, ta lấy tổng các số đó chia cho số các số hạng.\n\nTổng các số là: $${vals.join('+')}=${sum}$.\n\nSố trung bình cộng là: $${sum}${D}${k}=${avg}$.` };
};
G.unitary = (r) => {
  const per = ri(r, 3, 15), n = ri(r, 2, 9), m = ri(r, 2, 12), [thing, unit] = pick(r, THINGS);
  if (m === n) return G.unitary(r);
  return { dang: 'Rút về đơn vị', level: 'VD', q: `$${n}$ hộp như nhau có $${per * n}$ ${thing}. Hỏi $${m}$ hộp như thế có bao nhiêu ${thing}?`, ans: per * m, ds: [per * n + m, per * n * m, per * (m + 1)].filter((x) => x !== per * m),
    expl: `Bài giải\n\nMỗi hộp có số ${thing} là: $${per * n}${D}${n}=${per}$ (${unit}).\n\n$${m}$ hộp có số ${thing} là: $${per}${T}${m}=${per * m}$ (${unit}).\n\nĐáp số: $${per * m}$ ${unit}.` };
};

// ---- đo lường, hình học
const CONV = {
  length: [['mm', 1], ['cm', 10], ['dm', 100], ['m', 1000], ['km', 1000000]],
  mass: [['g', 1], ['kg', 1000], ['yến', 10000], ['tạ', 100000], ['tấn', 1000000]],
  capacity: [['ml', 1], ['l', 1000]],
  area: [['mm^2', 1], ['cm^2', 100], ['dm^2', 10000], ['m^2', 1000000], ['ha', 10000000000], ['km^2', 1000000000000]],
  time: [['giây', 1], ['phút', 60], ['giờ', 3600]],
  volume: [['cm^3', 1], ['dm^3', 1000], ['m^3', 1000000]]
};
const unitTex = (u) => (/\^/.test(u) ? `\\mathrm{${u.replace('^', '}^')}` : /^[a-z]+$/.test(u) ? `\\mathrm{${u}}` : `\\text{ ${u}}`);
G.convert = (r, o) => {
  const list = CONV[o.kind].filter(([u]) => !o.only || o.only.includes(u));
  for (let k = 0; k < 100; k++) {
    const i = ri(r, 1, list.length - 1), j = ri(r, 0, i - 1), [big, fb] = list[i], [small, fs] = list[j];
    const ratio = fb / fs;
    if (ratio > (o.maxRatio || 1000000) || (o.kind === 'time' && ratio > 3600)) continue;
    const n = ri(r, 2, ratio >= 1000 ? 9 : 25);
    const extra = o.kind === 'time' ? 0 : (r() < 0.5 ? ri(r, 1, Math.min(ratio - 1, 99)) : 0);
    const ans = n * ratio + extra;
    if (ans > 9999999) continue;
    const ratioWrong = o.kind === 'time' ? n * 100 + extra : n * ratio * 10 + extra;
    return { dang: 'Đổi đơn vị đo', level: extra ? 'TH' : 'NB',
      q: `Số thích hợp điền vào chỗ trống: $${n}${unitTex(big)}${extra ? ` \\; ${extra}${unitTex(small)}` : ''} = \\square${unitTex(small)}$.`,
      ans, ds: [n * (ratio / 10 >= 1 ? ratio / 10 : 10) + extra, ratioWrong, n + extra, n * ratio].filter((x) => Number.isInteger(x) && x !== ans),
      expl: `Ta có $1${unitTex(big)} = ${N(ratio)}${unitTex(small)}$ nên $${n}${unitTex(big)} = ${N(n * ratio)}${unitTex(small)}$.` + (extra ? `\n\nVậy $${n}${unitTex(big)} \\; ${extra}${unitTex(small)} = ${N(n * ratio)}${unitTex(small)} + ${extra}${unitTex(small)} = ${N(ans)}${unitTex(small)}$.` : '') };
  }
};
G.rect = (r, o) => {
  const a = ri(r, 4, o.max || 30), b = ri(r, 2, a - 1), kind = ri(r, 0, o.reverse ? 4 : 3);
  if (kind === 0) return { dang: 'Chu vi hình chữ nhật', level: 'TH', q: `Một hình chữ nhật có chiều dài $${a}$ cm, chiều rộng $${b}$ cm. Tính chu vi hình chữ nhật đó (cm).`, ans: 2 * (a + b), ds: [a + b, a * b, 2 * a + b], expl: `Chu vi hình chữ nhật là: $(${a}+${b})${T}2=${2 * (a + b)}$ (cm).\n\nĐáp số: $${2 * (a + b)}$ cm.` };
  if (kind === 1) return { dang: 'Diện tích hình chữ nhật', level: 'TH', q: `Một hình chữ nhật có chiều dài $${a}$ cm, chiều rộng $${b}$ cm. Tính diện tích hình chữ nhật đó ($\\mathrm{cm}^2$).`, ans: a * b, ds: [2 * (a + b), a + b, a * b + a].filter((x) => x !== a * b), expl: `Diện tích hình chữ nhật là: $${a}${T}${b}=${a * b}$ ($\\mathrm{cm}^2$).\n\nĐáp số: $${a * b}\\,\\mathrm{cm}^2$.` };
  if (kind === 2) return { dang: 'Chu vi hình vuông', level: 'TH', q: `Một hình vuông có cạnh $${a}$ cm. Tính chu vi hình vuông đó (cm).`, ans: 4 * a, ds: [a * a, 2 * a, a + 4].filter((x) => x !== 4 * a), expl: `Chu vi hình vuông là: $${a}${T}4=${4 * a}$ (cm).\n\nĐáp số: $${4 * a}$ cm.` };
  if (kind === 3) return { dang: 'Diện tích hình vuông', level: 'TH', q: `Một hình vuông có cạnh $${a}$ cm. Tính diện tích hình vuông đó ($\\mathrm{cm}^2$).`, ans: a * a, ds: [4 * a, 2 * a, a * a + a].filter((x) => x !== a * a), expl: `Diện tích hình vuông là: $${a}${T}${a}=${a * a}$ ($\\mathrm{cm}^2$).\n\nĐáp số: $${a * a}\\,\\mathrm{cm}^2$.` };
  return { dang: 'Tìm chiều rộng khi biết chu vi', level: 'VD', q: `Một mảnh vườn hình chữ nhật có chu vi $${2 * (a + b)}$ m, chiều dài $${a}$ m. Tính diện tích mảnh vườn đó ($\\mathrm{m}^2$).`, ans: a * b,
    ds: [a * (2 * (a + b) - a), a * (a + b), 2 * (a + b) - a].filter((x) => x !== a * b),
    expl: `Bài giải\n\nNửa chu vi mảnh vườn là: $${2 * (a + b)}${D}2=${a + b}$ (m).\n\nChiều rộng mảnh vườn là: $${a + b}-${a}=${b}$ (m).\n\nDiện tích mảnh vườn là: $${a}${T}${b}=${a * b}$ ($\\mathrm{m}^2$).\n\nĐáp số: $${a * b}\\,\\mathrm{m}^2$.\n\n*Nhận xét.* Lỗi hay gặp là lấy chu vi trừ chiều dài mà quên chia đôi chu vi.` };
};
G.perimeterPoly = (r) => {
  const sides = Array.from({ length: ri(r, 3, 4) }, () => ri(r, 3, 25)), s = sides.reduce((x, y) => x + y, 0);
  const name = sides.length === 3 ? 'tam giác ABC' : 'tứ giác ABCD';
  return { dang: 'Chu vi hình tam giác, tứ giác', level: 'NB', q: `Hình ${name} có độ dài các cạnh lần lượt là $${sides.join('$ cm, $')}$ cm. Tính chu vi hình đó (cm).`, ans: s, ds: [s - sides[0], s + sides[1], s * 2],
    expl: `Chu vi hình ${name} bằng tổng độ dài các cạnh: $${sides.join('+')}=${s}$ (cm).` };
};
G.triangleArea = (r) => {
  const a = ri(r, 4, 30), h = ri(r, 3, 20) * 2;
  if (r() < 0.5) return { dang: 'Diện tích hình tam giác', level: 'TH', q: `Tính diện tích hình tam giác có độ dài đáy $${a}$ cm và chiều cao $${h}$ cm ($\\mathrm{cm}^2$).`, ans: a * h / 2, ds: [a * h, a + h, a * h / 2 + a],
    expl: `Diện tích hình tam giác là: $${a}${T}${h}${D}2=${a * h / 2}$ ($\\mathrm{cm}^2$).` };
  const b = ri(r, 2, a - 1);
  return { dang: 'Diện tích hình thang', level: 'TH', q: `Tính diện tích hình thang có độ dài hai đáy là $${a}$ cm và $${b}$ cm, chiều cao $${h}$ cm ($\\mathrm{cm}^2$).`, ans: (a + b) * h / 2, ds: [(a + b) * h, a * b * h / 2, (a + b + h) * 2].filter((x) => Number.isInteger(x)),
    expl: `Diện tích hình thang là: $(${a}+${b})${T}${h}${D}2=${(a + b) * h / 2}$ ($\\mathrm{cm}^2$).` };
};
G.circle = (r) => {
  const rad = ri(r, 2, 15), kind = ri(r, 0, 2);
  if (kind === 0) return { dang: 'Chu vi hình tròn', level: 'TH', q: `Tính chu vi hình tròn có bán kính $${rad}$ cm (lấy $\\pi=3{,}14$, đơn vị cm).`, ans: round(rad * 2 * 3.14), ds: [round(rad * 3.14), round(rad * rad * 3.14), round(rad * 4 * 3.14)],
    expl: `Chu vi hình tròn là: $${rad}${T}2${T}3{,}14=${N(rad * 2 * 3.14)}$ (cm).` };
  if (kind === 1) return { dang: 'Diện tích hình tròn', level: 'TH', q: `Tính diện tích hình tròn có bán kính $${rad}$ cm (lấy $\\pi=3{,}14$, đơn vị $\\mathrm{cm}^2$).`, ans: round(rad * rad * 3.14), ds: [round(rad * 2 * 3.14), round(rad * 2 * rad * 2 * 3.14), round(rad * 3.14)],
    expl: `Diện tích hình tròn là: $${rad}${T}${rad}${T}3{,}14=${N(rad * rad * 3.14)}$ ($\\mathrm{cm}^2$).` };
  const d = rad * 2;
  return { dang: 'Chu vi hình tròn biết đường kính', level: 'TH', q: `Một chiếc bánh xe có đường kính $${d}$ dm. Bánh xe lăn trên mặt đất được $1$ vòng thì đi được quãng đường dài bao nhiêu đề-xi-mét (lấy $\\pi=3{,}14$)?`, ans: round(d * 3.14), ds: [round(d * 2 * 3.14), round(rad * rad * 3.14), round(rad * 3.14)],
    expl: `Quãng đường bánh xe lăn được $1$ vòng bằng chu vi bánh xe: $${d}${T}3{,}14=${N(d * 3.14)}$ (dm).` };
};
G.solid = (r, o) => {
  const a = ri(r, 2, 15), b = ri(r, 2, 12), c = ri(r, 2, 10);
  if (o.cube) {
    const kind = ri(r, 0, 2);
    if (kind === 0) return { dang: 'Diện tích xung quanh hình lập phương', level: 'TH', q: `Tính diện tích xung quanh của hình lập phương có cạnh $${a}$ cm ($\\mathrm{cm}^2$).`, ans: 4 * a * a, ds: [6 * a * a, a * a, 4 * a],
      expl: `Diện tích một mặt là: $${a}${T}${a}=${a * a}$ ($\\mathrm{cm}^2$).\n\nDiện tích xung quanh là: $${a * a}${T}4=${4 * a * a}$ ($\\mathrm{cm}^2$).` };
    if (kind === 1) return { dang: 'Diện tích toàn phần hình lập phương', level: 'TH', q: `Tính diện tích toàn phần của hình lập phương có cạnh $${a}$ cm ($\\mathrm{cm}^2$).`, ans: 6 * a * a, ds: [4 * a * a, a * a * a, 6 * a],
      expl: `Diện tích một mặt là: $${a}${T}${a}=${a * a}$ ($\\mathrm{cm}^2$).\n\nDiện tích toàn phần là: $${a * a}${T}6=${6 * a * a}$ ($\\mathrm{cm}^2$).` };
    return { dang: 'Thể tích hình lập phương', level: 'TH', q: `Tính thể tích hình lập phương có cạnh $${a}$ cm ($\\mathrm{cm}^3$).`, ans: a * a * a, ds: [a * a * 6, a * 3, a * a * 4].filter((x) => x !== a * a * a),
      expl: `Thể tích hình lập phương là: $${a}${T}${a}${T}${a}=${N(a * a * a)}$ ($\\mathrm{cm}^3$).` };
  }
  const kind = ri(r, 0, 2), L = Math.max(a, b) + 1, W = Math.min(a, b);
  if (kind === 0) return { dang: 'Diện tích xung quanh hình hộp chữ nhật', level: 'TH', q: `Hình hộp chữ nhật có chiều dài $${L}$ cm, chiều rộng $${W}$ cm, chiều cao $${c}$ cm. Tính diện tích xung quanh ($\\mathrm{cm}^2$).`, ans: 2 * (L + W) * c,
    ds: [(L + W) * c, 2 * (L + W) * c + 2 * L * W, L * W * c],
    expl: `Chu vi đáy là: $(${L}+${W})${T}2=${2 * (L + W)}$ (cm).\n\nDiện tích xung quanh là: $${2 * (L + W)}${T}${c}=${2 * (L + W) * c}$ ($\\mathrm{cm}^2$).` };
  if (kind === 1) return { dang: 'Diện tích toàn phần hình hộp chữ nhật', level: 'VD', q: `Hình hộp chữ nhật có chiều dài $${L}$ cm, chiều rộng $${W}$ cm, chiều cao $${c}$ cm. Tính diện tích toàn phần ($\\mathrm{cm}^2$).`, ans: 2 * (L + W) * c + 2 * L * W,
    ds: [2 * (L + W) * c, 2 * (L + W) * c + L * W, L * W * c].filter((x) => x !== 2 * (L + W) * c + 2 * L * W),
    expl: `Diện tích xung quanh là: $(${L}+${W})${T}2${T}${c}=${2 * (L + W) * c}$ ($\\mathrm{cm}^2$).\n\nDiện tích một đáy là: $${L}${T}${W}=${L * W}$ ($\\mathrm{cm}^2$).\n\nDiện tích toàn phần là: $${2 * (L + W) * c}+${L * W}${T}2=${2 * (L + W) * c + 2 * L * W}$ ($\\mathrm{cm}^2$).\n\n*Nhận xét.* Lỗi hay gặp là chỉ cộng diện tích một đáy.` };
  return { dang: 'Thể tích hình hộp chữ nhật', level: 'TH', q: `Một bể nước dạng hình hộp chữ nhật có chiều dài $${L}$ dm, chiều rộng $${W}$ dm, chiều cao $${c}$ dm. Bể chứa được nhiều nhất bao nhiêu lít nước?`, ans: L * W * c,
    ds: [2 * (L + W) * c, L * W + c, (L + W + c) * 2].filter((x) => x !== L * W * c),
    expl: `Thể tích bể là: $${L}${T}${W}${T}${c}=${N(L * W * c)}$ ($\\mathrm{dm}^3$).\n\nVì $1\\,\\mathrm{dm}^3=1$ lít nên bể chứa được nhiều nhất $${N(L * W * c)}$ lít nước.` };
};

// ---- thời gian, tiền, chuyển động
G.time = (r, o) => {
  if (o.clock) {
    const h = ri(r, 6, 20), m = pick(r, [0, 15, 30, 45]), add = pick(r, [15, 30, 45, 60, 75, 90, 120]);
    const t = h * 60 + m + add, H = Math.floor(t / 60), Mi = t % 60;
    const hm = (x, y) => (y ? `${x}\\text{ giờ }${y}\\text{ phút}` : `${x}\\text{ giờ}`);
    const wrongH = Math.floor((h * 60 + m + (add % 60) + Math.floor(add / 60) * 100) / 60), wrongM = (m + add) % 100;
    return { dang: 'Tính thời điểm', level: 'VD', q: `Buổi học bắt đầu lúc $${h}$ giờ $${m}$ phút và kéo dài $${add}$ phút. Hỏi buổi học kết thúc lúc mấy giờ?`,
      ans: hm(H, Mi), ds: [hm(h, (m + add) % 60), hm(H + 1, Mi), hm(H, (Mi + 30) % 60), hm(wrongH, wrongM % 60)].filter((x) => x !== hm(H, Mi)),
      expl: (add >= 60 ? `Ta có $${add}$ phút $=$ $${Math.floor(add / 60)}$ giờ${add % 60 ? ` $${add % 60}$ phút` : ''}.\n\n` : '') +
        `Lấy $${h}$ giờ $${m}$ phút cộng thêm $${add}$ phút; số phút từ $60$ trở lên thì đổi $60$ phút thành $1$ giờ.\n\nVậy buổi học kết thúc lúc $${H}$ giờ${Mi ? ` $${Mi}$ phút` : ''}.`, sa: false };
  }
  const h = ri(r, 1, 3), m = ri(r, 5, 55), h2 = ri(r, 1, 3), m2 = ri(r, 5, 55), tot = (h + h2) * 60 + m + m2;
  return { dang: 'Cộng số đo thời gian', level: 'TH', q: `Tính: $${h}$ giờ $${m}$ phút $+$ $${h2}$ giờ $${m2}$ phút. Kết quả bằng bao nhiêu phút?`, ans: tot, ds: [(h + h2) * 100 + m + m2, tot - 60, tot + 60],
    expl: `Ta có $${h}$ giờ $${m}$ phút $+$ $${h2}$ giờ $${m2}$ phút $=$ $${h + h2}$ giờ $${m + m2}$ phút.\n\nĐổi ra phút: $${h + h2}${T}60+${m + m2}=${tot}$ (phút).` };
};
G.money = (r) => {
  const price = pick(r, [2, 3, 5, 6, 8, 10, 12, 15, 20]), n = ri(r, 2, 9), pay = Math.ceil((price * n) / 50) * 50 + pick(r, [0, 50]);
  if (pay === price * n) return G.money(r);
  return { dang: 'Tính tiền mua hàng, tiền thừa', level: 'VD', q: `Một quyển truyện giá $${price}$ nghìn đồng. ${pick(r, NAMES)} mua $${n}$ quyển truyện và đưa cô bán hàng tờ tiền $${pay}$ nghìn đồng. Hỏi cô bán hàng trả lại bao nhiêu nghìn đồng?`, ans: pay - price * n,
    ds: [price * n, pay - price, pay - price * (n - 1)].filter((x) => x > 0 && x !== pay - price * n),
    expl: `Bài giải\n\nMua $${n}$ quyển truyện hết số tiền là: $${price}${T}${n}=${price * n}$ (nghìn đồng).\n\nCô bán hàng trả lại số tiền là: $${pay}-${price * n}=${pay - price * n}$ (nghìn đồng).\n\nĐáp số: $${pay - price * n}$ nghìn đồng.` };
};
G.speed = (r) => {
  const who = pick(r, [['Một người đi bộ', [4, 5]], ['Một người đi xe đạp', [12, 15]], ['Một xe máy', [36, 40, 45]], ['Một ô tô', [48, 50, 60]]]);
  const v = pick(r, who[1]), t = pick(r, [0.5, 1.5, 2, 2.5, 3, 4]), s = round(v * t), kind = ri(r, 0, 2);
  if (kind === 0) return { dang: 'Tính quãng đường', level: 'TH', q: `${who[0]} đi với vận tốc $${v}$ km/giờ trong $${N(t)}$ giờ. Tính quãng đường đi được (km).`, ans: s, ds: [round(v / t), round(v + t), round(s * 2)],
    expl: `Quãng đường đi được là: $${v}${T}${N(t)}=${N(s)}$ (km).` };
  if (kind === 1) return { dang: 'Tính vận tốc', level: 'TH', q: `${who[0]} đi được quãng đường $${N(s)}$ km trong $${N(t)}$ giờ. Tính vận tốc (km/giờ).`, ans: v, ds: [round(s * t), round(s - t), round(v * 2)],
    expl: `Vận tốc là: $${N(s)}${D}${N(t)}=${v}$ (km/giờ).` };
  return { dang: 'Tính thời gian', level: 'TH', q: `${who[0]} cần đi quãng đường dài $${N(s)}$ km với vận tốc $${v}$ km/giờ. Tính thời gian đi hết quãng đường đó (giờ).`, ans: t, ds: [round(s * v), t + 1, round(t * 2)],
    expl: `Thời gian đi hết quãng đường là: $${N(s)}${D}${v}=${N(t)}$ (giờ).` };
};
G.meet = (r) => {
  const v1 = pick(r, [30, 35, 40, 45]), v2 = pick(r, [40, 45, 50, 55, 60]), t = pick(r, [1, 1.5, 2, 2.5, 3]), s = round((v1 + v2) * t);
  return { dang: 'Hai chuyển động ngược chiều gặp nhau', level: 'VDC', q: `Hai thành phố A và B cách nhau $${N(s)}$ km. Cùng một lúc, một xe máy đi từ A về B với vận tốc $${v1}$ km/giờ và một ô tô đi từ B về A với vận tốc $${v2}$ km/giờ. Hỏi sau bao nhiêu giờ hai xe gặp nhau?`, ans: t,
    ds: [round(s / v1), round(s / v2), round(s / (v2 - v1 || 5))].filter((x) => x !== t),
    expl: `Bài giải\n\nSau mỗi giờ, hai xe đi được tổng cộng: $${v1}+${v2}=${v1 + v2}$ (km).\n\nThời gian để hai xe gặp nhau là: $${N(s)}${D}${v1 + v2}=${N(t)}$ (giờ).\n\nĐáp số: $${N(t)}$ giờ.\n\n*Nhận xét.* Hai xe đi ngược chiều nên khoảng cách giữa chúng giảm đi tổng hai vận tốc sau mỗi giờ.` };
};

// ---- phân số
const simp = (a, b) => { const g = gcd(a, b); return [a / g, b / g]; };
const frS = ([a, b]) => (b === 1 ? String(a) : fr(a, b));
G.unitFraction = (r) => {
  const n = ri(r, 2, 9), k = ri(r, 2, 10), x = n * k, [thing, unit] = pick(r, THINGS), name = pick(r, NAMES);
  return { dang: 'Tìm một phần mấy của một số', level: 'TH', q: `Có $${x}$ ${thing}. ${name} lấy $${fr(1, n)}$ số ${thing} đó. Hỏi ${name} lấy bao nhiêu ${thing}?`, ans: k, ds: [x * n, x - k, k + 1].filter((v) => v !== k && v > 0),
    expl: `$${fr(1, n)}$ của $${x}$ là: $${x}${D}${n}=${k}$ (${unit}).\n\nĐáp số: $${k}$ ${unit}.` };
};
G.fractionOf = (r) => {
  const b = ri(r, 3, 9), k = ri(r, 2, 12), x = b * k; let a = ri(r, 1, b - 1); while (gcd(a, b) !== 1) a = ri(r, 1, b - 1); const ans = a * k;
  return { dang: 'Tìm phân số của một số', level: 'TH', q: `Một lớp học có $${x}$ học sinh, trong đó $${fr(a, b)}$ số học sinh là học sinh nữ. Hỏi lớp học đó có bao nhiêu học sinh nữ?`, ans, ds: [k, x - ans, x * a].filter((v) => v !== ans),
    expl: `Số học sinh nữ của lớp là: $${x}${T}${fr(a, b)}=${ans}$ (học sinh).\n\nĐáp số: $${ans}$ học sinh nữ.` };
};
G.simplify = (r) => {
  let b = ri(r, 3, 12), a = ri(r, 1, b - 1); [a, b] = simp(a, b); const k = ri(r, 2, 6);
  return { dang: 'Rút gọn phân số', level: 'NB', q: `Rút gọn phân số $${fr(a * k, b * k)}$ được phân số tối giản nào?`, ans: fr(a, b), ds: [fr(a * k, b), fr(a, b * k), fr(a + 1, b + 1 === b ? b + 2 : b + 1), fr(b, a)].filter((s) => s !== fr(a, b)), sa: false,
    expl: `Chia cả tử số và mẫu số cho $${k}$: $${fr(a * k, b * k)}=${fr(`${a * k}:${k}`, `${b * k}:${k}`)}=${fr(a, b)}$.\n\nPhân số $${fr(a, b)}$ không rút gọn được nữa nên là phân số tối giản.` };
};
G.compareFractions = (r) => {
  const den = ri(r, 3, 12), list = new Set();
  while (list.size < 4) list.add(ri(r, 1, den * 2 - 1));
  const sameDen = r() < 0.5;
  const fracs = [...list].map((a, i) => (sameDen ? [a, den] : [i + 1, ri(r, i + 2, i + 9)]));
  const val = (f) => f[0] / f[1], max = fracs.reduce((x, y) => (val(y) > val(x) ? y : x));
  if (new Set(fracs.map(val)).size < 4) return G.compareFractions(r);
  return { dang: 'So sánh phân số', level: 'TH', q: `Phân số lớn nhất trong các phân số $${fracs.map((f) => fr(...f)).join('$; $')}$ là phân số nào?`, ans: fr(...max), ds: fracs.filter((f) => f !== max).map((f) => fr(...f)), fixed: true, sa: false,
    expl: sameDen ? `Các phân số có cùng mẫu số $${den}$, phân số nào có tử số lớn hơn thì lớn hơn.\n\nVậy phân số lớn nhất là $${fr(...max)}$.`
      : `Quy đồng mẫu số hoặc so sánh với $1$, $\\dfrac{1}{2}$ để so sánh. Ta có $${fracs.map((f) => `${fr(...f)}\\approx ${N(round(val(f), 2))}`).join('$; $')}$.\n\nVậy phân số lớn nhất là $${fr(...max)}$.` };
};
G.addFractions = (r, o) => {
  const b1 = ri(r, 2, 9); let b2 = o.same ? b1 : ri(r, 2, 9);
  if (!o.same && b2 === b1) b2 = b1 === 9 ? 4 : b1 + 1;
  const a1 = ri(r, 1, b1 - 1), a2 = ri(r, 1, b2 - 1), sub = r() < 0.4 && a1 / b1 > a2 / b2;
  const den = o.same ? b1 : b1 * b2, x1 = o.same ? a1 : a1 * b2, x2 = o.same ? a2 : a2 * b1;
  const num = sub ? x1 - x2 : x1 + x2, ans = frS(simp(num, den));
  const ds = [frS(simp(sub ? Math.abs(a1 - a2) || 1 : a1 + a2, b1 + b2)), frS(simp(sub ? x1 + x2 : Math.abs(x1 - x2) || 1, den)),
    frS(simp(num, den * 2)), frS(simp(num + 1, den))];
  const steps = o.same
    ? `Hai phân số cùng mẫu số, ta giữ nguyên mẫu số và ${sub ? 'trừ' : 'cộng'} các tử số:\n\n$${fr(a1, b1)}${sub ? '-' : '+'}${fr(a2, b2)}=${fr(`${a1}${sub ? '-' : '+'}${a2}`, b1)}=${fr(num, den)}`
    : `Quy đồng mẫu số hai phân số rồi ${sub ? 'trừ' : 'cộng'}:\n\n$${fr(a1, b1)}${sub ? '-' : '+'}${fr(a2, b2)}=${fr(x1, den)}${sub ? '-' : '+'}${fr(x2, den)}=${fr(num, den)}`;
  return { dang: o.same ? 'Cộng, trừ phân số cùng mẫu' : 'Cộng, trừ phân số khác mẫu', level: o.same ? 'NB' : 'TH', q: `Tính: $${fr(a1, b1)}${sub ? '-' : '+'}${fr(a2, b2)}$.`, ans, ds: ds.filter((x) => x !== ans), sa: false,
    expl: steps + (fr(num, den) === ans ? '$.' : `=${ans}$.`) + (o.same ? '' : '\n\n*Nhận xét.* Không được cộng tử số với tử số, mẫu số với mẫu số.') };
};
G.mulFractions = (r) => {
  const a = ri(r, 1, 8), b = ri(r, 2, 9), c = ri(r, 1, 8), d = ri(r, 2, 9), div = r() < 0.5;
  const ans = frS(simp(div ? a * d : a * c, div ? b * c : b * d));
  if (div && c === 0) return G.mulFractions(r);
  return { dang: div ? 'Chia phân số' : 'Nhân phân số', level: 'TH', q: `Tính: $${fr(a, b)}${div ? D : T}${fr(c, d)}$.`, ans,
    ds: [frS(simp(div ? a * c : a * d, div ? b * d : b * c)), frS(simp(a + c, b + d)), frS(simp(div ? b * c : a * c + 1, div ? a * d : b * d))].filter((s) => s !== ans), sa: false,
    expl: div ? `Muốn chia hai phân số, ta lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược:\n\n$${fr(a, b)}${D}${fr(c, d)}=${fr(a, b)}${T}${fr(d, c)}=${fr(a * d, b * c)}${fr(a * d, b * c) === ans ? '' : '=' + ans}$.`
      : `Muốn nhân hai phân số, ta lấy tử số nhân tử số, mẫu số nhân mẫu số:\n\n$${fr(a, b)}${T}${fr(c, d)}=${fr(a * c, b * d)}${fr(a * c, b * d) === ans ? '' : '=' + ans}$.` };
};
G.mixed = (r) => {
  const w = ri(r, 1, 9), b = ri(r, 2, 9), a = ri(r, 1, b - 1);
  return { dang: 'Chuyển hỗn số thành phân số', level: 'TH', q: `Chuyển hỗn số $${w}${fr(a, b)}$ thành phân số.`, ans: fr(w * b + a, b), ds: [fr(w * a + b, b), fr(w + a, b), fr(w * b + a, a)].filter((s) => s !== fr(w * b + a, b)), sa: false,
    expl: `Ta có $${w}${fr(a, b)}=${fr(`${w}${T}${b}+${a}`, b)}=${fr(w * b + a, b)}$.` };
};
G.decimalFraction = (r) => {
  const p = pick(r, [10, 100, 1000]), a = ri(r, 1, p - 1);
  return { dang: 'Viết phân số thập phân dưới dạng số thập phân', level: 'NB', q: `Viết phân số thập phân $${fr(a, p)}$ dưới dạng số thập phân.`, ans: a / p, ds: [a / (p * 10), a / (p / 10), a].filter((x) => x !== a / p),
    expl: `Mẫu số $${p}$ có ${String(p).length - 1} chữ số $0$ nên phần thập phân có ${String(p).length - 1} chữ số: $${fr(a, p)}=${N(a / p)}$.` };
};

// ---- số thập phân, phần trăm
G.decimal = (r, o) => {
  const A = ri(r, 11, 999) / pick(r, [10, 100]), B = ri(r, 11, 999) / pick(r, [10, 100]);
  if (o.op === 'add') return { dang: 'Cộng số thập phân', level: 'NB', q: `Tính: $${N(A)}+${N(B)}$.`, ans: round(A + B), ds: [round(A + B + 1), round(A + B - 0.1), round(A * 10 + B), round(A + B + 0.01)].filter((x) => x !== round(A + B)),
    expl: `Đặt tính sao cho các dấu phẩy thẳng cột, cộng như cộng số tự nhiên rồi đặt dấu phẩy thẳng cột ở kết quả: $${N(A)}+${N(B)}=${N(A + B)}$.` };
  if (o.op === 'sub') { const [x, y] = A > B ? [A, B] : [B, A]; return { dang: 'Trừ số thập phân', level: 'NB', q: `Tính: $${N(x)}-${N(y)}$.`, ans: round(x - y), ds: [round(x - y + 1), round(x - y - 0.1), round(x * 10 - y), round(x - y + 0.01)].filter((v) => v > 0 && v !== round(x - y)),
    expl: `Đặt tính sao cho các dấu phẩy thẳng cột, trừ như trừ số tự nhiên: $${N(x)}-${N(y)}=${N(x - y)}$.` }; }
  if (o.op === 'mul') { const a = ri(r, 11, 99) / 10, b = ri(r, 2, 9); const big = r() < 0.5 ? ri(r, 2, 9) / 10 : b; const p = round(a * big);
    return { dang: 'Nhân số thập phân', level: 'TH', q: `Tính: $${N(a)}${T}${N(big)}$.`, ans: p, ds: [round(p * 10), round(p / 10), round(a + big)].filter((x) => x !== p),
      expl: `Nhân như nhân số tự nhiên, rồi đếm tổng số chữ số ở phần thập phân của các thừa số để đặt dấu phẩy: $${N(a)}${T}${N(big)}=${N(p)}$.` }; }
  const b = pick(r, [2, 4, 5, 8, 0.5, 0.25, 1.5]), q = ri(r, 11, 99) / 10, n = round(q * b);
  return { dang: 'Chia số thập phân', level: 'TH', q: `Tính: $${N(n)}${D}${N(b)}$.`, ans: q, ds: [round(q * 10), round(q / 10), round(n * b)].filter((x) => x !== q),
    expl: `Ta có $${N(n)}${D}${N(b)}=${N(q)}$. Thử lại: $${N(q)}${T}${N(b)}=${N(n)}$.` };
};
G.powersOfTen = (r) => {
  const x = ri(r, 101, 9999) / pick(r, [10, 100]), f = pick(r, [10, 100, 1000, 0.1, 0.01]), mul = r() < 0.5;
  const ans = round(mul ? x * f : x / f), shift = f >= 1 ? String(f).length - 1 : String(f).length - 2;
  const right = (mul && f >= 1) || (!mul && f < 1);
  return { dang: 'Nhân, chia với 10; 100; 0,1; …', level: 'NB', q: `Tính: $${N(x)}${mul ? T : D}${N(f)}$.`, ans, ds: [round(ans * 10), round(ans / 10), round(mul ? x / f : x * f)].filter((v) => v !== ans),
    expl: `${mul ? 'Nhân với' : 'Chia cho'} $${N(f)}$: chuyển dấu phẩy sang ${right ? 'phải' : 'trái'} ${shift} chữ số.\n\nVậy $${N(x)}${mul ? T : D}${N(f)}=${N(ans)}$.` };
};
G.compareDecimals = (r) => {
  const base = ri(r, 1, 9) + ri(r, 1, 99) / 100, set = new Set([base, round(base + 0.1), round(base - 0.01), round(Math.floor(base) + (base % 1) / 10)]);
  if (set.size < 4) return G.compareDecimals(r);
  const arr = [...set], max = Math.max(...arr);
  return { dang: 'So sánh số thập phân', level: 'NB', q: `Số lớn nhất trong các số $${arr.map(N).join('$; $')}$ là số nào?`, ans: max, ds: arr.filter((x) => x !== max), fixed: true, sa: false,
    expl: `So sánh phần nguyên trước; phần nguyên bằng nhau thì so sánh lần lượt hàng phần mười, phần trăm.\n\nVậy số lớn nhất là $${N(max)}$.` };
};
G.percentOf = (r) => {
  const p = pick(r, [5, 10, 15, 20, 25, 30, 40, 50, 60, 75]), x = 20 * ri(r, 2, 40), ans = p * x / 100;
  return { dang: 'Tìm giá trị phần trăm của một số', level: 'TH', q: `Một cửa hàng có $${N(x)}$ kg gạo, đã bán được $${p}\\%$ số gạo đó. Hỏi cửa hàng đã bán được bao nhiêu ki-lô-gam gạo?`, ans, ds: [x - ans, round(x / p), p * x / 10].filter((v) => v !== ans),
    expl: `Số gạo đã bán là: $${N(x)}${T}${p}${D}100=${N(ans)}$ (kg).\n\nĐáp số: $${N(ans)}$ kg gạo.` };
};
G.ratioPercent = (r) => {
  const total = pick(r, [20, 25, 40, 50, 80, 200, 400]), p = pick(r, [10, 20, 25, 30, 40, 45, 60, 75, 80]), part = p * total / 100;
  if (!Number.isInteger(part)) return G.ratioPercent(r);
  return { dang: 'Tìm tỉ số phần trăm của hai số', level: 'TH', q: `${total <= 50 ? 'Một lớp' : 'Khối lớp 5 của một trường'} có $${total}$ học sinh, trong đó có $${part}$ học sinh đạt điểm giỏi. Số học sinh giỏi chiếm bao nhiêu phần trăm số học sinh ${total <= 50 ? 'của lớp' : 'của khối'}?`, ans: p,
    ds: [round(total / part * 100), round(part / total), 100 - p].filter((v) => v !== p),
    expl: `Tỉ số phần trăm của số học sinh giỏi và tổng số học sinh là: $${part}${D}${total}=${N(part / total)}=${p}\\%$.\n\nĐáp số: $${p}\\%$.` };
};

// ---------------------------------------------------------------- bài học → các dạng
// [tên hàm sinh, tuỳ chọn, mức (nếu hàm không tự đặt)]
const primaryLessons = {
  'g1/addition-within-10': [['add', { max: 10 }, 'NB'], ['missingAdd', { max: 10 }]],
  'g1/subtraction-within-10': [['sub', { max: 10 }, 'NB'], ['missingSub', { max: 10 }]],
  'g1/addition-subtraction-facts-to-10': [['add', { max: 10 }, 'NB'], ['sub', { max: 10 }, 'NB'], ['moreFewer', { max: 9 }]],
  'g1/add-1-digit-to-2-digit': [['add', { lo: 10, max: 99, carry: false, blo: 1, bmax: 9 }, 'NB']],
  'g1/add-2-digit-numbers': [['add', { lo: 10, max: 99, carry: false }, 'NB'], ['moreFewer', { max: 60 }]],
  'g1/subtract-1-digit-from-2-digit': [['sub', { lo: 11, max: 99, borrow: false, bmax: 9 }, 'NB']],
  'g1/subtract-2-digit-numbers': [['sub', { lo: 20, max: 99, borrow: false, blo: 10 }, 'NB'], ['howManyMore', { max: 90 }]],
  'g2/addition-crossing-10': [['add', { lo: 2, max: 18, carry: true, bmax: 9 }, 'NB'], ['missingAdd', { max: 20 }]],
  'g2/addition-facts-crossing-10': [['add', { lo: 2, max: 18, carry: true, bmax: 9 }, 'NB']],
  'g2/subtraction-crossing-10': [['sub', { lo: 11, max: 18, borrow: true, bmax: 9 }, 'NB'], ['missingSub', { max: 18 }]],
  'g2/how-many-more-or-fewer': [['howManyMore', { max: 99 }]],
  'g2/adding-on-taking-away-problems': [['moreFewer', { max: 90 }]],
  'g2/regroup-add-1-digit': [['add', { lo: 10, max: 99, carry: true, blo: 1, bmax: 9 }, 'NB'], ['moreFewer', { max: 90 }]],
  'g2/regroup-add-2-digit': [['add', { lo: 10, max: 99, carry: true, blo: 10 }, 'NB'], ['moreFewer', { max: 90 }]],
  'g2/regroup-subtract-1-digit': [['sub', { lo: 20, max: 99, borrow: true, bmax: 9 }, 'NB'], ['howManyMore', { max: 99 }]],
  'g2/regroup-subtract-2-digit': [['sub', { lo: 30, max: 99, borrow: true, blo: 10 }, 'NB'], ['howManyMore', { max: 99 }]],
  'g2/intro-to-multiplication': [['table', { k: 2 }], ['table', { k: 5 }], ['tableWord', { k: 5 }]],
  'g2/two-times-table': [['table', { k: 2 }], ['table', { k: 5 }], ['tableWord', { k: 2 }], ['tableWord', { k: 5 }]],
  'g2/intro-to-division': [['table', { k: 2 }], ['tableWord', { k: 2 }]],
  'g2/division-facts-for-2': [['table', { k: 2 }], ['table', { k: 5 }], ['tableWord', { k: 5 }]],
  'g2/three-digit-numbers': [['compare', { digits: 3 }], ['expand', {}]],
  'g2/partitioning-hundreds-tens-ones': [['expand', {}], ['placeValue', { digits: 3 }]],
  'g2/comparing-three-digit-numbers': [['compare', { digits: 3 }]],
  'g2/decimetres-metres-kilometres': [['convert', { kind: 'length', only: ['cm', 'dm', 'm', 'km'], maxRatio: 1000 }]],
  'g2/add-within-1000-no-regrouping': [['add', { lo: 100, max: 999 }, 'NB'], ['moreFewer', { max: 500 }]],
  'g2/subtract-within-1000-no-regrouping': [['sub', { lo: 200, max: 999 }, 'NB'], ['howManyMore', { max: 900 }]],
  'g3/missing-numbers-add-subtract': [['missingAdd', { max: 100 }], ['missingSub', { max: 100 }]],
  'g3/three-times-table': [['table', { k: 3 }], ['tableWord', { k: 3 }]],
  'g3/four-times-table': [['table', { k: 4 }], ['tableWord', { k: 4 }]],
  'g3/six-times-table': [['table', { k: 6 }], ['tableWord', { k: 6 }]],
  'g3/seven-times-table': [['table', { k: 7 }], ['tableWord', { k: 7 }]],
  'g3/eight-times-table': [['table', { k: 8 }], ['tableWord', { k: 8 }]],
  'g3/nine-times-table': [['table', { k: 9 }], ['tableWord', { k: 9 }]],
  'g3/missing-numbers-multiply-divide': [['missingMul', {}]],
  'g3/unit-fractions': [['unitFraction', {}]],
  'g3/multiply-2-digit-by-1-digit': [['mul1', { lo: 11, hi: 99 }]],
  'g3/scaling-up': [['scaling', {}]],
  'g3/division-with-remainders': [['remainder', {}], ['div1', { lo: 11, hi: 49 }]],
  'g3/two-step-problems': [['twoStep', { max: 60 }]],
  'g3/millimetres': [['convert', { kind: 'length', only: ['mm', 'cm', 'dm', 'm'], maxRatio: 1000 }], ['convert', { kind: 'mass', only: ['g', 'kg'] }]],
  'g3/millilitres': [['convert', { kind: 'capacity' }]],
  'g3/multiply-3-digit-by-1-digit': [['mul1', { lo: 101, hi: 999 }], ['div1', { lo: 101, hi: 199 }]],
  'g3/numerical-expressions': [['expr', {}]],
  'g3/how-many-times-larger': [['timesLarger', {}]],
  'g3/four-digit-numbers': [['compare', { digits: 4 }], ['placeValue', { digits: 4 }]],
  'g3/roman-numerals': [['roman', {}], ['romanWrite', {}]],
  'g3/rounding-to-tens-hundreds': [['rounding', { place: 10 }], ['rounding', { place: 100 }]],
  'g3/perimeter-of-shapes': [['perimeterPoly', {}], ['rect', { max: 30 }]],
  'g3/area-square-centimetres': [['rect', { max: 20 }]],
  'g3/addition-within-10000': [['add', { lo: 1000, max: 9999 }, 'NB'], ['sub', { lo: 2000, max: 9999 }, 'NB']],
  'g3/multiply-4-digit-by-1-digit': [['mul1', { lo: 1001, hi: 2499 }]],
  'g3/divide-4-digit-by-1-digit': [['div1', { lo: 101, hi: 1999 }]],
  'g3/five-digit-numbers': [['compare', { digits: 5 }], ['placeValue', { digits: 5 }]],
  'g3/rounding-thousands-ten-thousands': [['rounding', { place: 1000 }], ['rounding', { place: 10000 }]],
  'g3/addition-within-100000': [['add', { lo: 10000, max: 99999 }, 'NB'], ['sub', { lo: 20000, max: 99999 }, 'NB']],
  'g3/g3-vietnamese-money': [['money', {}]],
  'g3/multiply-5-digit-by-1-digit': [['mul1', { lo: 10001, hi: 19999 }], ['div1', { lo: 1001, hi: 9999 }]],
  'g4/review-numbers-to-100000': [['compare', { digits: 5 }], ['rounding', { place: 1000 }]],
  'g4/review-calculations-to-100000': [['add', { lo: 10000, max: 99999 }, 'NB'], ['mul1', { lo: 1001, hi: 9999 }], ['div1', { lo: 1001, hi: 9999 }]],
  'g4/odd-and-even-numbers': [['evenOdd', {}]],
  'g4/expressions-with-letters': [['letters', {}]],
  'g4/three-step-problems': [['threeStep', {}]],
  'g4/six-digit-numbers': [['compare', { digits: 6 }], ['placeValue', { digits: 6 }]],
  'g4/numbers-in-the-millions': [['compare', { digits: 7 }], ['placeValue', { digits: 8 }]],
  'g4/rounding-hundred-thousands': [['rounding', { place: 100000 }]],
  'g4/yen-ta-tonnes': [['convert', { kind: 'mass', only: ['kg', 'yến', 'tạ', 'tấn'] }], ['convert', { kind: 'time' }]],
  'g4/square-dm-m-mm': [['convert', { kind: 'area', only: ['mm^2', 'cm^2', 'dm^2', 'm^2'] }]],
  'g4/adding-large-numbers': [['add', { lo: 100000, max: 999999 }, 'NB'], ['sub', { lo: 200000, max: 999999 }, 'NB']],
  'g4/sum-and-difference-problems': [['sumDiff', {}]],
  'g4/multiply-by-1-digit': [['mul1', { lo: 10001, hi: 99999 }], ['div1', { lo: 1001, hi: 19999 }]],
  'g4/multiply-by-2-digit': [['mul2', {}]],
  'g4/divide-by-2-digit': [['div2', {}]],
  'g4/finding-the-mean': [['mean', {}]],
  'g4/unitary-method': [['unitary', {}]],
  'g4/fraction-of-an-amount': [['fractionOf', {}]],
  'g4/simplifying-fractions': [['simplify', {}]],
  'g4/g4-comparing-fractions': [['compareFractions', {}]],
  'g4/g4-adding-fractions': [['addFractions', { same: true }], ['addFractions', {}]],
  'g4/multiplying-fractions': [['mulFractions', {}]],
  'g5/review-natural-number-operations': [['expr', { big: true }], ['mul2', {}], ['div2', {}]],
  'g5/review-fraction-operations': [['addFractions', {}], ['mulFractions', {}]],
  'g5/add-subtract-unlike-fractions': [['addFractions', {}]],
  'g5/mixed-numbers': [['mixed', {}]],
  'g5/decimal-fractions': [['decimalFraction', {}]],
  'g5/introducing-decimals': [['compareDecimals', {}], ['decimalFraction', {}]],
  'g5/square-kilometres-hectares': [['convert', { kind: 'area', only: ['m^2', 'ha', 'km^2', 'dm^2'] }]],
  'g5/adding-decimals': [['decimal', { op: 'add' }]],
  'g5/subtracting-decimals': [['decimal', { op: 'sub' }]],
  'g5/multiplying-decimals': [['decimal', { op: 'mul' }]],
  'g5/dividing-decimals': [['decimal', { op: 'div' }]],
  'g5/decimals-by-powers-of-ten': [['powersOfTen', {}]],
  'g5/area-of-a-triangle': [['triangleArea', {}]],
  'g5/circumference-area-circle': [['circle', {}]],
  'g5/sum-and-ratio-problems': [['sumRatio', {}]],
  'g5/one-number-as-percentage': [['ratioPercent', {}]],
  'g5/percentage-of-an-amount': [['percentOf', {}]],
  'g5/volume-of-a-shape': [['convert', { kind: 'volume' }]],
  'g5/surface-area-of-a-cuboid': [['solid', {}]],
  'g5/surface-area-of-a-cube': [['solid', { cube: true }]],
  'g5/volume-of-a-cuboid': [['solid', {}]],
  'g5/volume-of-a-cube': [['solid', { cube: true }]],
  'g5/units-of-time': [['time', {}], ['time', { clock: true }]],
  'g5/speed-uniform-motion': [['speed', {}], ['meet', {}]],
  'g5/g5-review-decimals-percent': [['decimal', { op: 'add' }], ['decimal', { op: 'mul' }], ['percentOf', {}], ['ratioPercent', {}]],
  'g5/g5-review-motion-word-problems': [['speed', {}], ['meet', {}], ['sumRatio', {}], ['sumDiff', {}]]
};
const LESSONS = { ...primaryLessons, ...secondaryLessons };
const primaryCoverage = {
  ...require('./question-gen-primary-coverage.js')({ G, ri, pick, N, fr, round }),
  ...require('./question-gen-extension-coverage.js')({ ri, pick, N })
};

// ---------------------------------------------------------------- tạo câu
const LETTERS = 'ABCD';
// Cells of a short answer: the 2026 exam sheet has 4 (grades 6–12); primary papers may use longer numbers.
const saCells = (seed) => (/^g[1-5]\//.test(seed) ? 7 : 4);
function finish(raw, r, wantSa, cells = 7) {
  const numeric = typeof raw.ans === 'number';
  const fmt = (x) => (typeof x === 'number' ? M(x) : '$' + x + '$');
  const sa = wantSa && numeric && raw.sa !== false && String(plain(raw.ans)).length <= cells;
  if (sa) return { type: 'sa', key: plain(raw.ans), opts: [] };
  const seen = new Set([fmt(raw.ans)]), wrong = [];
  const ds = (raw.ds || []).slice(0, 1).concat((raw.ds || []).slice(1).sort(() => r() - 0.5));
  for (const d of ds) {
    if (numeric && (typeof d !== 'number' || !Number.isFinite(d) || (!raw.signed && d <= 0))) continue;
    const s = fmt(numeric ? round(d) : d);
    if (!seen.has(s) && wrong.length < 3) { seen.add(s); wrong.push(numeric ? round(d) : d); }
  }
  for (let k = 1; numeric && wrong.length < 3 && k < 60; k++) {
    const step = Number.isInteger(raw.ans) ? 1 : 0.1, y = round(raw.ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step);
    if ((raw.signed || y > 0) && !seen.has(fmt(y))) { seen.add(fmt(y)); wrong.push(y); }
  }
  if (wrong.length < 3) return null;
  let list = [raw.ans, ...wrong];
  if (numeric && !raw.fixed) list.sort((a, b) => a - b);
  else for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  const at = list.indexOf(raw.ans);
  return { type: 'mc', key: LETTERS[at], opts: list.map(fmt) };
}

function generateLesson(rel, count, seen) {
  const coverage = primaryCoverage[rel];
  if (coverage) return generateQuestions(rel, count, coverage, (make, r) => ({ raw: make(r) }), seen);
  const specs = LESSONS[rel];
  if (!specs) return [];
  const secondary = Object.hasOwn(secondaryLessons, rel);
  return generateQuestions(rel, count, specs, (spec, r) => ({
    raw: secondary ? spec[1](r) : G[spec[0]](r, spec[1] || {}),
    level: spec[secondary ? 0 : 2]
  }));
}

function generateAdvancedLesson(rel, level, count, { supplemental = false, batch = supplemental ? 'supplemental' : '', seen } = {}) {
  const lesson = advancedLessons[rel];
  const make = batch ? lesson?.[batch]?.[level] : lesson?.[level];
  if (!make) return [];
  const seed = rel + '|' + level + (batch ? '|' + batch : '');
  return generateQuestions(seed, count, [make], (spec, r) => ({ raw: spec(r), level }), seen);
}

function generateQuestions(seed, count, specs, create, seen = new Set()) {
  const out = [];
  for (let i = 0, tries = 0; out.length < count && tries < count * 20; tries++) {
    const r = rng(hash(`${GEN_VERSION}|${seed}|${tries}`));
    const { raw, level } = create(specs[tries % specs.length], r);
    if (!raw || seen.has(raw.q)) continue;
    // khoảng một phần ba là câu trả lời ngắn (không dùng cho mức NB)
    const lv = raw.level || level || 'TH';
    const item = finish(raw, r, lv !== 'NB' && out.length % 3 === 2, saCells(seed));
    if (!item) continue;
    seen.add(raw.q);
    let expl = raw.expl;
    if (item.type === 'mc') expl += `\n\nVậy chọn **${item.key}**.`;
    out.push({ ...item, level: lv, dang: raw.dang, q: raw.q, expl, n: ++i });
  }
  return out;
}

function generateLessonExpansion(rel, count, seen) {
  const specs = [];
  if (Object.hasOwn(secondaryLessons, rel)) {
    for (const [level, make] of secondaryLessons[rel]) specs.push({ make, level });
  } else {
    for (const [name, options, level] of primaryLessons[rel] || []) {
      specs.push({ make: (r) => G[name](r, options || {}), level });
    }
  }
  const advanced = advancedLessons[rel];
  for (const batch of [advanced, advanced?.supplemental, advanced?.additional]) {
    for (const level of ['VD', 'VDC']) {
      if (batch?.[level]) specs.push({ make: batch[level], level });
    }
  }
  if (!specs.length) return [];
  return generateQuestions(rel + '|tang-cuong', count, specs, ({ make, level }, r) => ({ raw: make(r), level }), seen);
}

module.exports = { generateLesson, generateAdvancedLesson, generateLessonExpansion, primaryCoverage, LESSONS, G, GEN_VERSION, N, plain, rng, hash };
