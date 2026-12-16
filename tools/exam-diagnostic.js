'use strict';
const { esc } = require('./render');

// Original questions. Both languages share the options and the correct index (zero-based).
const groups = [
  {
    id: 'sat', name: 'SAT Math', lesson: 'sat-overview',
    questions: [
      ['sat.bounds', 'A club has $56 for a trip. Booking costs $8, plus $7 per student. What is the greatest number of students who can go?', 'Một nhóm có 56 đô la để đi chơi. Phí đặt chỗ là 8 đô la, thêm 7 đô la cho mỗi bạn. Nhiều nhất bao nhiêu bạn có thể đi?',
        ['5', '6', '7', '8'], 1,
        'Sau phí đặt chỗ còn 48 đô la. Sáu bạn cần 42 đô la, còn bảy bạn cần 49 đô la, vượt số tiền còn lại.',
        'After the fee, $48 remains. Six places cost $42, while seven cost $49 and exceed the remaining budget.'],
      ['sat.base', 'After a 25% increase, a newsletter has 450 subscribers. How many subscribers did it have before the increase?', 'Sau khi tăng 25%, một bản tin có 450 người đăng ký. Trước khi tăng có bao nhiêu người đăng ký?',
        ['325', '350', '360', '425'], 2,
        '450 ứng với 125% số ban đầu. Chia 450 cho 1,25 được 360. Kiểm tra lại, 360 cộng thêm 90 bằng 450.',
        '450 is 125% of the original number. Divide 450 by 1.25 to get 360. Adding 25% of 360 gives 450.'],
      ['sat.bounds', 'A printer has already made 14 labels. Each new sheet adds 9 labels. What is the minimum number of whole sheets needed to have at least 60 labels in total?', 'Máy đã in 14 nhãn. Mỗi tờ mới có thêm 9 nhãn. Cần in ít nhất bao nhiêu tờ nguyên để có từ 60 nhãn trở lên?',
        ['4', '5', '6', '7'], 2,
        'Còn thiếu 46 nhãn. In 5 tờ chỉ được 59 nhãn tất cả. In 6 tờ được 68 nhãn, vừa đủ vượt ngưỡng.',
        'Another 46 labels are needed. Five sheets give 59 labels in total. Six sheets give 68, the first total that reaches the target.'],
      ['sat.base', 'After a 15% discount, a bag costs $68. What was the original price in dollars?', 'Giảm giá 15% thì một chiếc túi còn 68 đô la. Giá gốc là bao nhiêu đô la?',
        ['78.20', '80', '83', '85'], 1,
        'Giá sau giảm còn 85% giá gốc. Lấy 68 chia 0,85 được 80 đô la. Mức giảm là 12 đô la.',
        'The sale price is 85% of the original price. Divide 68 by 0.85 to get $80. The discount is $12.']
    ]
  },
  {
    id: 'vact', name: 'V-ACT', lesson: 'v-act-huong-dan',
    questions: [
      ['vact.rates', 'In a survey, 42 of 60 students in group A and 36 of 60 in B walked to school. By how many percentage points was the rate higher in A?', 'Trong một khảo sát, nhóm A có 42 trong 60 bạn đi bộ đến trường, nhóm B có 36 trong 60 bạn. Tỉ lệ đi bộ của A cao hơn B bao nhiêu điểm phần trăm?',
        ['6', '10', '14', '16'], 1,
        'Hai tỉ lệ là 42/60 = 70% và 36/60 = 60%. Hiệu là 10 điểm phần trăm. Số 6 chỉ là chênh lệch về số người.',
        'The rates are 42/60 = 70% and 36/60 = 60%. The difference is 10 percentage points. Six is the difference in counts.'],
      ['vact.evidence', 'Students chose whether to join a maths club. Members averaged 8 points and non-members 7 on the same test. Which conclusion is supported?', 'Học sinh tự chọn tham gia câu lạc bộ Toán. Trong cùng bài kiểm tra, nhóm tham gia đạt trung bình 8 điểm, nhóm còn lại 7 điểm. Kết luận nào có đủ căn cứ?',
        [['The club raised every score.', 'All members scored 8.', 'The club caused the gap.', 'Members averaged one more point.'],
         ['Câu lạc bộ giúp mọi bạn tăng điểm.', 'Mọi thành viên đều được 8.', 'Chênh lệch là do câu lạc bộ.', 'Nhóm tham gia cao hơn trung bình 1 điểm.']], 3,
        'Mức chênh trung bình là 8 − 7 = 1. Học sinh tự chọn nhóm nên có thể đã khác nhau về nền tảng từ trước.',
        'The difference in means is 8 − 7 = 1. The students chose their groups, so prior knowledge may also differ.'],
      ['vact.rates', 'Lab X passed 45 out of 50 samples. Lab Y passed 72 out of 90. By how many percentage points did X’s pass rate exceed Y’s?', 'Phòng X có 45 trong 50 mẫu đạt chuẩn. Phòng Y có 72 trong 90 mẫu đạt chuẩn. Tỉ lệ đạt của X cao hơn Y bao nhiêu điểm phần trăm?',
        ['10', '15', '20', '27'], 0,
        'Tại X, 45/50 = 90%. Tại Y, 72/90 = 80%. Lấy 90 − 80 được 10 điểm phần trăm, dù Y có nhiều mẫu đạt hơn.',
        'X passed 45/50 = 90% and Y passed 72/90 = 80%. The difference is 10 percentage points, even though Y passed more samples.'],
      ['vact.evidence', 'On rainy days, both umbrella sales and bus ridership increased. What can we infer from this observation alone?', 'Vào những ngày mưa, số ô bán ra và số lượt đi xe buýt đều tăng. Chỉ từ quan sát này, có thể suy ra điều gì?',
        [['Every passenger bought an umbrella.', 'Umbrella purchases caused more bus trips.', 'Both increased, but causation is unproven.', 'Bus travel caused more umbrella sales.'],
         ['Mọi hành khách đều mua ô.', 'Mua ô làm tăng lượt đi xe buýt.', 'Cả hai cùng tăng, chưa rõ quan hệ nhân quả.', 'Đi xe buýt khiến người ta mua ô.']], 2,
        'Mưa có thể tác động đến cả hai đại lượng. Dữ liệu chưa cho thấy việc mua ô làm thay đổi số lượt đi xe buýt hay ngược lại.',
        'Rain could affect both quantities. The data do not establish that either change caused the other.']
    ]
  },
  {
    id: 'calc', name: 'AP Calculus', lesson: 'apcalc-frq-strategies',
    questions: [
      ['calc.accumulate', 'A tank starts with 12 litres. Its net rate of change is 2t litres per minute for 0 ≤ t ≤ 3. How many litres are in the tank at t = 3?', 'Một bể ban đầu có 12 lít nước. Tốc độ thay đổi lượng nước là 2t lít/phút với 0 ≤ t ≤ 3. Lúc t = 3, bể có bao nhiêu lít?',
        ['6', '9', '18', '21'], 3,
        'Một nguyên hàm của 2t là t². Lượng tăng bằng 3² − 0² = 9 lít. Cộng 12 lít ban đầu được 21 lít.',
        'An antiderivative of 2t is t². The increase is 3² − 0² = 9 litres. Add the initial 12 litres to get 21.'],
      ['calc.extrema', 'For 0 ≤ x ≤ 5, f′(x) = 6 − 2x. Where does f attain its absolute maximum?', 'Trên đoạn 0 ≤ x ≤ 5, cho f′(x) = 6 − 2x. Hàm f đạt giá trị lớn nhất tại đâu?',
        ['x = 0', 'x = 2', 'x = 3', 'x = 5'], 2,
        'Đạo hàm dương trước 3 và âm sau 3. Hàm tăng rồi giảm trên đoạn đã cho nên lớn nhất tại x = 3.',
        'The derivative is positive before 3 and negative after 3. The function rises then falls, so the maximum is at x = 3.'],
      ['calc.accumulate', 'A particle starts at position 7 m and has velocity v(t) = t − 3 m/s. What is its position after 4 seconds, in metres?', 'Một chất điểm xuất phát tại vị trí 7 m, vận tốc v(t) = t − 3 m/s. Sau 4 giây, tọa độ của nó bằng bao nhiêu mét?',
        ['3', '4', '11', '12'], 0,
        'Độ dịch chuyển là 4²/2 − 3 × 4 = −4 m. Cộng với vị trí ban đầu được 7 − 4 = 3 m. Cần giữ dấu của vận tốc.',
        'Displacement is 4²/2 − 3 × 4 = −4 m. Add the signed displacement to the starting position to obtain 7 − 4 = 3 m.'],
      ['calc.extrema', 'A function has derivative g′(x) = (x − 1)(x − 4). Which statement is true?', 'Một hàm số có đạo hàm g′(x) = (x − 1)(x − 4). Khẳng định nào đúng?',
        [['Local minimum at 1', 'Local minimum at 4', 'Local maximum at 4', 'No local extrema'],
         ['Cực tiểu tại 1', 'Cực tiểu tại 4', 'Cực đại tại 4', 'Không có cực trị']], 1,
        'Dấu của g′ trên ba khoảng lần lượt là dương, âm, dương. Tại 4 đạo hàm đổi từ âm sang dương, nên g đạt cực tiểu.',
        'The signs of g′ are positive, negative and positive on the three intervals. At 4 the sign changes from negative to positive, giving a local minimum.']
    ]
  }
];

function diagnostic(lang, skills, href) {
  const vi = lang === 'vi';
  const choose = (v, e) => vi ? v : e;
  const heading = choose('Chẩn đoán kỹ năng ôn thi', 'Exam skills check');
  const html = groups.map(({ id, name, questions, lesson }) => {
    const rows = questions.map(([skill, en, vn, options, key, whyVi, whyEn], i) => {
      const choices = Array.isArray(options[0]) ? options[vi ? 1 : 0] : options;
      const code = id + '-' + i;
      const [target, titleVi, titleEn] = skills[skill];
      return '<fieldset class="dx-question" data-skill="' + skill + '" data-correct="' + key + '">' +
        '<legend><b>' + choose('Câu ', 'Question ') + (i + 1) + '.</b> ' + esc(choose(vn, en)) + '</legend>' +
        choices.map((text, n) => '<label><input type="radio" name="' + code + '" value="' + n + '"><span><b>' +
          'ABCD'[n] + '.</b> ' + esc(text) + '</span></label>').join('') +
        '<details><summary>' + choose('Xem lời giải', 'Solution') + '</summary><p><b>' +
        choose('Đáp án ', 'Answer ') + 'ABCD'[key] + '.</b> ' + esc(choose(whyVi, whyEn)) +
        '</p><a href="' + href(target) + '">' + esc(choose(titleVi, titleEn)) + '</a></details></fieldset>';
    }).join('');
    return '<section data-track="' + id + '"><h2>' + name + '</h2>' + rows +
      '<a class="dx-drill" href="' + href(lesson) + '#practice-ab">' + choose('Luyện tiếp ', 'Practise ') + name + ' →</a></section>';
  }).join('');
  const filters = [{ id: 'all', name: choose('Cả 12 câu', 'All 12') }, ...groups].map(({id, name}) =>
    '<button type="button" data-pick="' + id + '" aria-pressed="' + (id === 'all') + '">' + name + '</button>').join('');
  return '<article id="exam-diagnostic"><p class="eyebrow">Lemonmath · ' + choose('6 kỹ năng', '6 skills') + '</p><h1>' + heading + '</h1>' +
    '<p>' + choose('Chọn 4 câu của một kỳ thi hoặc làm cả 12 câu. Mỗi kỹ năng có hai câu để gợi ý bài ôn. Bài do Lemonmath biên soạn, không quy đổi sang điểm thi.', 'Choose four questions for one exam or try all twelve. Two questions per skill guide your review. This Lemonmath practice set does not predict exam scores.') + '</p>' +
    '<div class="dx-picks" role="group" aria-label="' + choose('Chọn đề', 'Select a set') + '" hidden>' + filters + '</div>' +
    '<form autocomplete="off"><div class="dx-tools" hidden><output></output><button type="submit" class="btn">' + choose('Xem kết quả', 'Check answers') + '</button></div>' +
    '<section tabindex="-1" class="dx-report" hidden></section>' + html +
    '<div class="dx-end" hidden><button type="submit" class="btn">' + choose('Xem kết quả', 'Check answers') + '</button>' +
    '<button type="reset" class="btn btn-outline">' + choose('Làm lại', 'Start over') + '</button></div></form></article>';
}
module.exports = { groups, diagnostic };
