// Short search labels for long lesson headings. The page heading stays intact.
const shortNames = {
  "apprecalc-rational-transformations": [null,"Rational functions and transformations"],
  "apcalc-contextual-applications": ["Đạo hàm, chuyển động và tốc độ liên quan",null],
  "apcalc-accumulation-ftc": ["Tổng Riemann và định lí cơ bản của giải tích","Riemann sums and the fundamental theorem"],
  "igcse-mensuration": ["Cung, hình quạt, diện tích bề mặt và thể tích",null],
  "oly-number-theory": [null,"Divisibility, remainders and last digits"],
  "evidence-based-revision": [null,"Research-backed revision methods"],
  "number-line-before-after": ["Tia số, số liền trước, số liền sau và phép cộng trừ","Number lines, neighbours and addition terms"],
  "adding-on-taking-away-problems": ["Bài toán thêm, bớt, nhiều hơn và ít hơn","Addition and subtraction word problems"],
  "subtraction-crossing-10": ["Phép trừ qua 10 trong phạm vi 20 và bảng trừ","Subtraction across 10 with numbers to 20"],
  "regroup-add-1-digit": ["Cộng có nhớ số hai chữ số với số một chữ số","Adding a single digit with regrouping"],
  "regroup-subtract-1-digit": ["Trừ có nhớ số một chữ số từ số hai chữ số","Subtracting one digit with regrouping"],
  "regroup-subtract-2-digit": ["Trừ hai số có hai chữ số có nhớ","Two-digit subtraction with regrouping"],
  "points-lines-curves": ["Điểm, đường thẳng, đoạn thẳng và đường cong","Points, line segments, lines and curves"],
  "add-within-1000-no-regrouping": ["Cộng có nhớ và không nhớ trong phạm vi 1 000","Addition to 1,000 with and without regrouping"],
  "subtract-within-1000-no-regrouping": ["Trừ có nhớ và không nhớ trong phạm vi 1 000","Subtraction to 1,000 with and without regrouping"],
  "scaling-up": ["Gấp và giảm một số đi nhiều lần","Scaling numbers up and down"],
  "division-with-remainders": ["Chia hết và chia có dư với số có hai chữ số","Two-digit division with and without remainders"],
  "multiply-3-digit-by-1-digit": ["Nhân, chia số có ba chữ số với số có một chữ số","Multiplying and dividing three-digit numbers"],
  "four-digit-numbers": ["Đọc và so sánh các số đến 10 000","Four-digit numbers and comparisons to 10,000"],
  "perimeter-of-shapes": ["Chu vi tam giác, tứ giác, hình chữ nhật và hình vuông","Perimeter of triangles and quadrilaterals"],
  "area-square-centimetres": ["Diện tích hình chữ nhật và hình vuông theo cm²","Area of rectangles and squares in cm²"],
  "addition-within-10000": ["Cộng và trừ trong phạm vi 10 000","Addition and subtraction to 10,000"],
  "five-digit-numbers": ["Đọc và so sánh các số đến 100 000","Five-digit numbers and comparisons to 100,000"],
  "addition-within-100000": ["Cộng và trừ trong phạm vi 100 000","Addition and subtraction to 100,000"],
  "multiply-5-digit-by-1-digit": ["Nhân, chia số có năm chữ số với số có một chữ số","Multiplying and dividing five-digit numbers"],
  "measuring-angles": ["Đo góc và nhận biết góc nhọn, góc tù, góc bẹt","Measuring acute, obtuse and straight angles"],
  "six-digit-numbers": ["Số có sáu chữ số, hàng và lớp, số 1 000 000","Place value in six-digit numbers and 1,000,000"],
  "numbers-in-the-millions": ["Đọc và so sánh các số đến lớp triệu","Reading and comparing numbers in the millions"],
  "rounding-hundred-thousands": ["Làm tròn đến hàng trăm nghìn và dãy số tự nhiên","Rounding to the nearest hundred thousand"],
  "yen-ta-tonnes": ["Yến, tạ, tấn và đơn vị đo thời gian","Vietnamese mass units, seconds and centuries"],
  "adding-large-numbers": ["Cộng và trừ các số có nhiều chữ số","Adding and subtracting large numbers"],
  "multiply-by-1-digit": ["Nhân và chia với số có một chữ số","Multiplying and dividing by one digit"],
  "commutative-associative-multiplication": ["Tính chất giao hoán, kết hợp và phân phối của phép nhân","Commutative, associative and distributive laws"],
  "add-subtract-unlike-fractions": ["Cộng, trừ hai phân số khác mẫu số","Adding and subtracting unlike fractions"],
  "multiply-divide-by-10-100-1000": ["Nhân, chia với 10, 100, 1 000","Multiplying and dividing by 10, 100 and 1,000"],
  "measures-as-decimals": ["Viết số đo và làm tròn số thập phân","Measurements and rounding with decimals"],
  "decimals-by-powers-of-ten": ["Nhân, chia số thập phân với 10, 100, 0,1 và 0,01","Multiplying and dividing decimals by powers of 10"],
  "area-of-a-triangle": ["Diện tích hình tam giác và hình thang","Area of triangles and trapeziums"],
  "sum-and-ratio-problems": ["Tìm hai số khi biết tổng hoặc hiệu và tỉ số","Finding two numbers from a ratio and sum or difference"],
  "volume-of-a-shape": ["Thể tích và cách đổi đơn vị cm³, dm³, m³","Volume in cubic centimetres, decimetres and metres"],
  "nets-of-solids": ["Hình khai triển của khối lập phương, hộp chữ nhật và trụ","Nets of cubes, cuboids and cylinders"],
  "surface-area-of-a-cuboid": ["Diện tích xung quanh và toàn phần hình hộp chữ nhật","Lateral and total surface area of a cuboid"],
  "surface-area-of-a-cube": ["Diện tích xung quanh và toàn phần hình lập phương","Lateral and total surface area of a cube"],
  "speed-uniform-motion": ["Vận tốc, quãng đường và thời gian của chuyển động đều","Speed, distance and time in uniform motion"],
  "g5-pie-charts": ["Biểu đồ hình quạt tròn và tỉ số lần xảy ra sự kiện","Pie charts and relative frequency"],
  "writing-natural-numbers": ["Cách ghi và sắp thứ tự số tự nhiên","Writing and ordering natural numbers"],
  "add-subtract-natural-numbers": ["Cộng, trừ, nhân, chia số tự nhiên","Four operations with natural numbers"],
  "add-subtract-integers": ["Cộng, trừ số nguyên và quy tắc dấu ngoặc","Adding and subtracting integers with brackets"],
  "multiplying-integers": ["Nhân, chia hết, ước và bội của số nguyên","Integer products, divisibility, factors and multiples"],
  "triangles-squares-hexagons": ["Tam giác đều, lục giác đều và các tứ giác đặc biệt","Equilateral triangles, hexagons and quadrilaterals"],
  "line-symmetry": ["Trục đối xứng và tâm đối xứng","Line and point symmetry"],
  "line-segments": ["Độ dài và trung điểm của đoạn thẳng","Length and midpoint of a line segment"],
  "data-collection": ["Thu thập dữ liệu, bảng thống kê và biểu đồ tranh","Collecting data, tables and pictograms"],
  "outcomes-and-events": ["Kết quả, sự kiện và xác suất thực nghiệm","Outcomes, events and experimental probability"],
  "rational-number-operations": ["Cộng, trừ, nhân, chia số hữu tỉ","Four operations with rational numbers"],
  "recurring-decimals": ["Số thập phân tuần hoàn, số vô tỉ và căn bậc hai","Recurring decimals, irrational numbers and square roots"],
  "identifying-parallel-lines": ["Đường thẳng song song và tiên đề Euclid","Parallel lines and Euclid’s parallel postulate"],
  "congruent-triangles-sss": ["Hai tam giác bằng nhau theo cạnh – cạnh – cạnh","Triangle congruence by side–side–side"],
  "isosceles-perpendicular-bisector": ["Tam giác cân và đường trung trực","Isosceles triangles and perpendicular bisectors"],
  "g7-add-subtract-polynomials": ["Cộng, trừ và nhân đa thức một biến","Adding, subtracting and multiplying polynomials"],
  "angles-and-opposite-sides": ["Góc và cạnh đối diện, đường vuông góc và đường xiên","Opposite sides and angles, perpendiculars and obliques"],
  "medians-angle-bisectors": ["Đồng quy của trung tuyến và phân giác trong tam giác","Medians and angle bisectors in a triangle"],
  "perpendicular-bisectors-altitudes": ["Đồng quy của đường trung trực và đường cao","Perpendicular bisectors and altitudes in a triangle"],
  "g7-cuboids-and-cubes": ["Hình hộp chữ nhật, hình lập phương và lăng trụ đứng","Cuboids, cubes and right prisms"],
  "g8-multiplying-polynomials": ["Nhân đa thức và chia đa thức cho đơn thức","Polynomial products and division by a monomial"],
  "squares-identities": ["Hiệu hai bình phương và bình phương của tổng, hiệu","Difference of squares and squaring binomials"],
  "cubes-of-sums-differences": ["Lập phương của tổng, hiệu và tổng, hiệu hai lập phương","Cubing binomials and sums and differences of cubes"],
  "g8-collecting-classifying-data": ["Thu thập và biểu diễn dữ liệu bằng bảng, biểu đồ","Collecting and displaying data in tables and charts"],
  "intro-algebraic-fractions": ["Phân thức đại số và tính chất cơ bản","Algebraic fractions and equivalent forms"],
  "possible-favourable-outcomes": ["Kết quả thuận lợi và cách tính xác suất bằng tỉ số","Favourable outcomes and probability as a ratio"],
  "experimental-theoretical-probability": ["Xác suất thực nghiệm và xác suất lí thuyết","Experimental and theoretical probability"],
  "regular-triangular-pyramids": ["Hình chóp tam giác đều và tứ giác đều","Regular triangular and square pyramids"],
  "simultaneous-equations-intro": ["Phương trình và hệ phương trình bậc nhất hai ẩn","Linear equations and systems in two variables"],
  "simplifying-root-expressions": ["Rút gọn biểu thức chứa căn bậc hai","Simplifying expressions with square roots"],
  "right-triangle-side-angle-relations": ["Hệ thức giữa cạnh và góc trong tam giác vuông","Sides and angles in right-angled triangles"],
  "arc-length-sector-area": ["Độ dài cung, diện tích quạt tròn và vành khuyên","Arc length and area of sectors and annuli"],
  "grouped-frequency-tables": ["Bảng tần số, tần số tương đối ghép nhóm và biểu đồ","Grouped frequency tables and charts"],
  "circumcircle-incircle": ["Đường tròn ngoại tiếp và nội tiếp tam giác","Circumcircle and incircle of a triangle"],
  "review-word-problems-equations": ["Giải toán bằng cách lập phương trình và hệ phương trình","Word problems with equations and systems"],
  "review-right-triangle-real-life": ["Hệ thức lượng và hình học thực tế","Right triangle trigonometry in real life"],
  "lines-angles-distances": ["Vị trí, góc và khoảng cách giữa hai đường thẳng","Relative positions, angles and distances of lines"],
  "orthogonal-projection-angle": ["Phép chiếu và góc giữa đường thẳng với mặt phẳng","Orthogonal projection and line–plane angles"],
  "derivative-real-problems": ["Ứng dụng đạo hàm trong bài toán thực tế","Derivatives in real-world problems"],
  "review-trig-exp-log-sequences": ["Ôn lượng giác, hàm mũ, lôgarit và cấp số","Revision of trigonometry, powers, logs and sequences"],
  "alevel-mech-kinematics-forces": ["Chuyển động có gia tốc không đổi và định luật Newton","Constant acceleration and Newton’s laws"],
  "ibaa-number-algebra": ["Cấp số, logarit, nhị thức và chứng minh","Sequences, logarithms and binomial expansion"],
  "ibaa-hl-further-calculus": ["Chuỗi Maclaurin và phương trình vi phân","Maclaurin series and differential equations"],
  "oly-logic": ["Logic, suy ngược và bất biến","Logic, working backwards and invariants"],
  "oly-congruences": ["Đồng dư, Fermat nhỏ và phương trình nghiệm nguyên","Congruences and Fermat’s little theorem"],
};

const programmes = {
  'a-level': ['A-level', 'A-level'],
  'ap-calculus': ['AP Calculus', 'AP Calculus'],
  'ib-aa': ['IB Math AA', 'IB Maths AA'],
  'ib-ai': ['IB Math AI', 'IB Maths AI'],
  igcse: ['IGCSE 0580', 'IGCSE 0580'],
  olympiad: ['Olympic Toán', 'Maths Olympiad'],
  sat: ['SAT Math', 'SAT Math'],
  'study-skills': ['Ôn thi', 'Study skills'],
  'algebra-1': ['Algebra 1', 'Algebra 1'],
  'toan-tu-duy': ['Toán tư duy', 'Thinking maths'],
  'hoc-sinh-gioi-thcs': ['Chuyên đề HSG', 'Gifted maths']
};

function lessonMeta(lang, ls) {
  const vi = lang === 'vi', i = vi ? 0 : 1, g = ls.grade;
  const { meta, rendered } = ls.content[lang];
  const name = shortNames[ls.id]?.[i] || meta.title;
  const examples = (rendered.html.match(/<aside class="box box-example"/g) || []).length;
  const duration = meta.minutes && (meta.minutes + (vi ? ' phút' : ' min'));
  let title;
  if (g.exam) {
    const label = programmes[g.id]?.[i] || g[lang];
    const named = (vi && /ôn thi/i.test(name)) || name.startsWith(label) || g.id === 'danh-gia-nang-luc' ||
      /\b(SAT|ACT|IGCSE|Olympic|Olympiad|A-level|AP|IB)\b/i.test(name);
    title = named ? name : label + ' – ' + name;
    if (!examples && meta.type !== 'guide' && duration && title.length + duration.length < 59) title += ' (' + duration + ')';
  } else {
    const grade = (vi ? 'Toán lớp ' : 'Grade ') + g.n;
    title = name + ' (' + grade + ')';
    if (title.length > 62) title = (vi ? 'Toán ' + g.n : grade) + ': ' + name;
  }

  let description = meta.description;
  if (vi) description = description.replace(/^Em học cách /, 'Cách ').replace(/^Em học /, 'Học ');
  else description = description.replace(/^Learn to ([a-z])/, (_, c) => c.toUpperCase());
  const detail = vi ? examples + ' ví dụ.' : examples + (examples === 1 ? ' example.' : ' examples.');
  if (meta.type === 'exam' || meta.type === 'test') {
    description = vi ? description.replace(/^Đề /, 'Làm thử đề ') : description.replace(/^(An?|The) /, word => 'Try ' + word.toLowerCase());
    if (description === meta.description) description = (vi ? 'Tự luyện – ' : 'Practice – ') + description;
  } else if (examples && !/ví dụ|examples?\b/i.test(description) && description.length + detail.length < 161) {
    description += ' ' + (description.length + detail.length < 156 ? (vi ? 'Xem ' : 'See ') : '') + detail;
  } else if (description === meta.description && duration) {
    const prefix = meta.type === 'guide' ? (vi ? 'Hướng dẫn' : 'Guide') : duration;
    description = prefix + ' – ' + description;
  }
  return { title, description };
}

module.exports = { lessonMeta };
