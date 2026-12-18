'use strict';

// Titles identify a few anchor topics. Descriptions cover complementary skills.
const grades = {
  1: ['đếm số, cộng trừ đến 100', 'đọc và so sánh số, nhận biết hình, đo độ dài và xem giờ',
      'Counting, addition and subtraction', 'compare numbers to 100, recognise shapes, measure length and tell the time'],
  2: ['cộng trừ có nhớ, nhân và chia', 'tính nhẩm, đọc số đến 1 000, xem lịch và đo độ dài',
      'Regrouping, multiplication and division', 'work with numbers to 1,000, read calendars and measure length'],
  3: ['bảng nhân chia, chu vi và diện tích', 'tính với số đến 100 000, đo hình phẳng và giải bài toán về thời gian',
      'Times tables, perimeter and area', 'calculate with numbers to 100,000, measure shapes and read clocks'],
  4: ['phân số, số tự nhiên và hình học', 'cộng trừ và nhân chia phân số, đo góc và nhận biết đường thẳng song song',
      'Fractions, whole numbers and angles', 'calculate with fractions, measure angles and identify parallel lines'],
  5: ['bài học và bài tập có lời giải', 'số thập phân, tỉ số, diện tích và thể tích',
      'Decimals, ratios and volume', 'calculate with decimals, solve ratio problems and find area, volume and speed'],
  6: ['số nguyên, phân số và số thập phân', 'xét tính chia hết, tính với phân số, nhận biết hình đối xứng và đọc dữ liệu',
      'Integers, fractions and decimals', 'test divisibility, calculate with fractions, explore symmetry and interpret data'],
  7: ['số hữu tỉ, đa thức và tam giác', 'lập tỉ lệ thức, tính với đa thức một biến và chứng minh hai tam giác bằng nhau',
      'Rational numbers and triangles', 'solve proportions, work with polynomials and prove triangle congruence'],
  8: ['hằng đẳng thức, phương trình và hình học', 'phân tích đa thức thành nhân tử, giải phương trình và chứng minh tam giác đồng dạng',
      'Algebraic identities and geometry', 'factorise polynomials, solve linear equations and prove triangles are similar'],
  9: ['phương trình, đường tròn và ôn thi vào 10', 'giải hệ phương trình, rút gọn căn thức và luyện đề thi vào lớp 10',
      'Quadratics and entrance exam practice', 'solve simultaneous equations, study circles and prepare for the Grade 10 entrance exam'],
  10: ['hàm số, vectơ và xác suất', 'vẽ đồ thị, giải tam giác, dùng tọa độ trong mặt phẳng và tính xác suất',
       'Functions, vectors and probability', 'plot graphs, solve triangles and use coordinates in the plane'],
  11: ['lượng giác, giới hạn và đạo hàm', 'giải phương trình lượng giác, tính giới hạn và đạo hàm',
       'Trigonometry, limits and derivatives', 'solve trigonometric equations, differentiate functions and study solid geometry'],
  12: ['khảo sát hàm số, tích phân và ôn thi THPT', 'tìm cực trị, tính tích phân, giải bài toán xác suất có điều kiện và luyện đề tốt nghiệp',
       'Calculus and graduation exam practice', 'sketch curves, evaluate integrals and solve conditional probability problems']
};

function gradeMeta(lang, g, total) {
  const row = grades[g.n];
  if (!row) return null;
  const n = g.n, count = g.chapters.length;
  if (lang === 'vi') return {
    title: `Toán lớp ${n}: ${row[0]}`,
    description: n === 5
      ? `Chọn trong ${total} bài học Toán lớp 5 theo ${count} chương. Ôn ${row[1]} qua ví dụ, bài tập và lời giải từng bước.`
      : `Toán lớp ${n} gồm ${total} bài học trong ${count} chương. Học cách ${row[1]} qua ví dụ.`
  };
  return {
    title: `Grade ${n} Maths: ${row[2]}`,
    description: `Grade ${n} Maths offers ${total} lessons in ${count} chapters. Learn to ${row[3]} with examples.`
  };
}

// Short topic names preserve the mathematical distinction between related chapters.
const topics = {
  'g1-flat-shapes': ['Hình vuông, tròn, tam giác và chữ nhật', 'Squares, circles, triangles and rectangles'],
  'g1-add-subtract-within-100': ['Cộng trừ không nhớ trong phạm vi 100', 'Adding and subtracting to 100 without regrouping'],
  'g2-review-and-extension': ['Ôn số đến 100 và tia số', 'Numbers to 100 and number lines'],
  'g2-add-subtract-regrouping': ['Cộng trừ có nhớ trong phạm vi 100', 'Regrouping in addition and subtraction to 100'],
  'g2-days-hours-months': ['Xem đồng hồ và lịch', 'Reading clocks and calendars'],
  'g2-length-and-money': ['Đơn vị đo độ dài và tiền Việt Nam', 'Length and Vietnamese money'],
  'g2-solid-shapes': ['Khối trụ và khối cầu', 'Cylinders and spheres'],
  'g3-review-and-extension': ['Ôn phép tính đến 1 000 và bảng nhân 3, 4', 'Numbers to 1,000 and the 3 and 4 times tables'],
  'g3-measures': ['Đo độ dài, khối lượng, dung tích và nhiệt độ', 'Length, mass, capacity and temperature'],
  'g3-operations-within-10000': ['Cộng, trừ, nhân, chia trong phạm vi 10 000', 'Four operations with numbers to 10,000'],
  'g3-clocks-calendar-money': ['Đồng hồ, lịch và tiền Việt Nam', 'Clocks, calendars and Vietnamese money'],
  'g4-review-and-extension': ['Ôn số đến 100 000, số chẵn và số lẻ', 'Numbers to 100,000 and odd and even numbers'],
  'g4-perpendicular-parallel': ['Đường thẳng vuông góc và song song', 'Perpendicular and parallel lines'],
  'g5-review-and-extension': ['Ôn phân số và hỗn số', 'Fractions and mixed numbers'],
  'g5-time-and-speed': ['Vận tốc, quãng đường và thời gian', 'Speed, distance and time'],
  'g5-ready-for-grade6': ['Ôn tập cuối cấp tiểu học', 'Primary maths revision for secondary school'],
  'g6-basic-geometry': ['Điểm, đường thẳng, tia, đoạn thẳng và góc', 'Basic geometric figures'],
  'g7-solids': ['Hình hộp, hình lập phương và lăng trụ đứng', 'Cuboids, cubes and right prisms'],
  'g7-algebraic-expressions': ['Biểu thức đại số và đa thức một biến', 'Algebraic expressions and polynomials'],
  'g7-triangle-relations': ['Quan hệ giữa các yếu tố trong tam giác', 'Sides, angles and lines in triangles'],
  'g8-pyramids': ['Hình chóp tam giác đều và tứ giác đều', 'Regular triangular and square pyramids'],
  'g8-special-identities': ['7 hằng đẳng thức đáng nhớ và ứng dụng', 'Seven algebraic identities and factorisation'],
  'g9-simultaneous-equations': ['Phương trình và hệ phương trình bậc nhất hai ẩn', 'Linear equations and systems in two variables'],
  'g9-linear-inequalities': ['Phương trình và bất phương trình bậc nhất một ẩn', 'Linear equations and inequalities in one variable'],
  'g9-quadratics': ['Hàm số y = ax² và phương trình bậc hai', 'Quadratic functions and equations'],
  'g9-probability-models': ['Xác suất của biến cố trong mô hình đơn giản', 'Probability with simple models'],
  'g9-solids': ['Hình trụ, hình nón và hình cầu', 'Cylinders, cones and spheres'],
  'exam-prep-grade10': ['Ôn thi vào lớp 10', 'Grade 10 entrance exam practice'],
  'linear-inequalities': ['Bất phương trình và hệ bậc nhất hai ẩn', 'Linear inequalities and systems in two variables'],
  'statistics': ['Thống kê mẫu số liệu không ghép nhóm', 'Summary statistics for ungrouped data'],
  'sequences': ['Dãy số, cấp số cộng và cấp số nhân', 'Arithmetic and geometric sequences'],
  'grouped-central': ['Trung bình, trung vị và mốt của dữ liệu ghép nhóm', 'Central tendency for grouped data'],
  'derivative-applications': ['Ứng dụng đạo hàm để khảo sát và vẽ đồ thị', 'Curve sketching with derivatives'],
  'grouped-spread': ['Độ phân tán của mẫu số liệu ghép nhóm', 'Measures of spread for grouped data'],
  'exam-prep-thpt': ['Ôn thi tốt nghiệp THPT', 'Graduation exam practice']
};

function chapterMeta(lang, ch, count) {
  const vi = lang === 'vi', n = ch.grade.n, lessons = ch.lessons.length;
  if (vi && n === 11 && ch.id === 'derivatives') return {
    title: 'Đạo hàm lớp 11: quy tắc tính, bài tập có lời giải',
    description: `Học định nghĩa đạo hàm, các quy tắc tính và đạo hàm cấp hai qua ${lessons} bài có ví dụ và lời giải.` +
      (count >= 5 ? ` Luyện ${count} câu hỏi theo mức độ.` : '')
  };
  const topic = topics[ch.id]?.[vi ? 0 : 1] || ch[lang];
  const grade = vi ? `Toán lớp ${n}` : `Grade ${n} Maths`;
  const compact = `${topic} | ${grade}`;
  const short = vi ? `Toán ${n}: ${topic}` : `Grade ${n}: ${topic}`;
  const practice = count >= 5;
  const detail = vi ? `${topic} lớp ${n}: bài học và bài tập` : `${topic}: lessons and practice | ${grade}`;
  const title = practice && detail.length <= 50 && !/lớp |grade |exam|ôn thi/i.test(topic)
    ? detail : compact.length <= 50 ? compact : short;
  const lessonText = vi ? `${lessons} bài học` : `${lessons} lesson${lessons === 1 ? '' : 's'}`;
  const questions = practice ? (vi ? ` và ${count} câu luyện tập` : ` and ${count} practice questions`) : '';
  const summary = ch.id === 'g8-special-identities'
    ? (vi ? 'Tra 7 hằng đẳng thức đáng nhớ và xem ví dụ phân tích đa thức thành nhân tử.'
      : 'Look up seven algebraic identities and see how to use them to factorise polynomials.')
    : ch.summary[lang].trim();
  const description = vi
    ? `${summary} Toán lớp ${n} có ${lessonText}${questions} về chủ đề này.`
    : `${summary} Explore ${lessonText}${questions} in Grade ${n} Maths.`;
  if (description.length > 160) return { title, description: `${summary} ${grade} – ${lessonText}.` };
  return { title, description };
}

module.exports = { gradeMeta, chapterMeta };
