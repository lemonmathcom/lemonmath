'use strict';

const { esc } = require('./render.js');
const dir = lang => lang === 'vi' ? 'vi/vi-sao-can-hoc-toan' : 'why-learn-maths';
const title = { vi: 'Vì sao cần học Toán?', en: 'Why learn maths?' };

const challenges = [
  {
    id: 'boats', answer: 1, lesson: 'division-with-remainders',
    vi: {
      level: 'Tiểu học', heading: 'Ai còn đứng trên bến?',
      question: '14 bạn cùng sang sông một lượt. Mỗi thuyền có chỗ cho tối đa 4 bạn. Em cần ít nhất mấy thuyền?',
      choices: ['3 thuyền', '4 thuyền', '5 thuyền'],
      feedback: ['Ba thuyền chỉ có 12 chỗ. Hai bạn vẫn ở trên bến.', 'Đủ chỗ rồi! Thuyền cuối có hai bạn.', 'Đủ chỗ, nhưng nếu bớt một thuyền thì cả nhóm vẫn đi được.'],
      solution: '14 chia 4 được 3 dư 2. Em có thể xếp 4, 4, 4 và 2 bạn vào bốn thuyền. Máy tính hiện 3,5. Chính em biết vì sao phải lấy tròn lên để cả nhóm cùng đi.',
      experiment: 'Số bạn cùng đi', try: 'Đổi từ 16 lên 17 bạn. Khi nào phải thêm một thuyền?',
      link: 'Phép chia có dư'
    },
    en: {
      level: 'Primary', heading: 'Who’s left on the dock?',
      question: '14 friends want to cross a river together in one trip. Each boat has room for up to 4 of them. What’s the smallest number of boats they need?',
      choices: ['3 boats', '4 boats', '5 boats'],
      feedback: ['Three boats have just 12 seats. Two friends are still on the dock.', 'Everyone fits! Two friends can take the last boat.', 'Everyone fits, but you could leave one boat behind.'],
      solution: '14 divided by 4 is 3 with 2 left over. Seat 4, 4, 4 and 2 friends in four boats. A calculator gives you 3.5. You know why you need to round up to get everyone across.',
      experiment: 'Number of friends', try: 'Go from 16 friends to 17. When do you need another boat?',
      link: 'Division with remainders'
    }, min: 5, max: 32, value: 14
  },
  {
    id: 'price', answer: 0, lesson: 'ratio-percentage-problems',
    vi: {
      level: 'THCS', heading: 'Ba lô có về giá cũ?',
      question: 'Một chiếc ba lô giá 500.000 đồng được giảm 20%. Hôm sau, cửa hàng tăng 20% trên giá đã giảm. Bây giờ ba lô giá bao nhiêu?',
      choices: ['480.000 đồng', '500.000 đồng', '520.000 đồng'],
      feedback: ['Chính xác. Em vẫn tiết kiệm được 20.000 đồng.', 'Hai lần đều là 20%, nhưng 20% của số nào?', 'Lần tăng tính trên số tiền nhỏ hơn nên không thể bù hết lần giảm.'],
      solution: 'Giảm 20% của 500.000 đồng là bớt 100.000 đồng. Tăng 20% của 400.000 đồng chỉ thêm 80.000 đồng. Giá mới là 480.000 đồng. Lần sau thấy quảng cáo ghi phần trăm, em biết cần hỏi giá nào được dùng làm mốc.',
      experiment: 'Mức tăng sau khi giảm (%)', try: 'Thử tìm mức tăng để giá từ 400.000 đồng trở về 500.000 đồng.',
      link: 'Bài toán về tỉ số phần trăm'
    },
    en: {
      level: 'Lower secondary', heading: 'Back to the original price?',
      question: 'A shop takes 20% off a backpack priced at 500,000 đồng. The next day it puts the reduced price up by 20%. What does the backpack cost now?',
      choices: ['480,000 đồng', '500,000 đồng', '520,000 đồng'],
      feedback: ['Exactly. You still save 20,000 đồng.', 'Both changes are 20%, but 20% of what?', 'The rise is based on a smaller amount, so it cannot cover the full discount.'],
      solution: 'Taking 20% off 500,000 đồng saves you 100,000 đồng. Adding 20% to 400,000 đồng puts back just 80,000 đồng. The new price is 480,000 đồng. Next time you see a percentage in an advert, check which price it refers to.',
      experiment: 'Increase after the discount (%)', try: 'What increase would take the price from 400,000 đồng back to 500,000 đồng?',
      link: 'Problems with percentages'
    }, min: 0, max: 50, value: 20
  },
  {
    id: 'birthdays', answer: 2, lesson: 'events-classical-probability',
    vi: {
      level: 'THPT', heading: 'Hai bạn cùng sinh nhật?',
      question: 'Lớp có 23 bạn. Xác suất có ít nhất hai bạn trùng ngày và tháng sinh gần với số nào nhất? Giả sử ngày sinh của từng bạn độc lập với nhau, 365 ngày đều có khả năng như nhau và bỏ qua ngày 29/2.',
      choices: ['6%', '25%', '51%'],
      feedback: ['23 chia 365 chưa tính hết các cặp có thể trùng nhau.', 'Hãy thử đếm theo cách ngược lại. Nếu tất cả đều khác ngày sinh thì sao?', 'Đúng rồi! Cơ hội trùng ngày sinh còn nhỉnh hơn một nửa.'],
      solution: 'Có 23 × 22 ÷ 2 = 253 cặp để so sánh. Để không ai trùng, bạn đầu có thể sinh vào ngày bất kỳ, bạn thứ hai phải tránh 1 ngày, bạn thứ ba tránh 2 ngày và bạn cuối tránh 22 ngày.',
      formula: 'Xác suất không trùng là (364/365) × (363/365) × … × (343/365) ≈ 49,27%. Vậy xác suất có ít nhất một cặp trùng là 100% − 49,27% ≈ 50,73%.',
      experiment: 'Sĩ số lớp', try: 'Kéo từ 22 lên 23 bạn. Vì sao chỉ thêm một bạn mà có thêm tới 22 cặp?',
      link: 'Biến cố và xác suất cổ điển'
    },
    en: {
      level: 'Upper secondary', heading: 'A shared birthday?',
      question: 'In a class of 23, what is the chance that at least two students share a birthday, ignoring the year? Pick the closest estimate. Assume birthdays are independent, all 365 days are equally likely and ignore 29 February.',
      choices: ['6%', '25%', '51%'],
      feedback: ['Dividing 23 by 365 misses the many pairs that could match.', 'Try reversing the question. What if every birthday is different?', 'Yes! A shared birthday is slightly more likely than no match.'],
      solution: 'There are 23 × 22 ÷ 2 = 253 pairs to compare. For all birthdays to be different, the first student can have any birthday, the second must avoid one date, the third must avoid two and the last must avoid 22.',
      formula: 'The chance of no match is (364/365) × (363/365) × … × (343/365) ≈ 49.27%. So the chance of at least one match is 100% − 49.27% ≈ 50.73%.',
      experiment: 'Class size', try: 'Go from 22 students to 23. Why does just one more student add 22 pairs?',
      link: 'Events and classical probability'
    }, min: 2, max: 60, value: 23
  }
];

function render(lang, parent, lessonUrl) {
  const vi = lang === 'vi';
  const description = vi
    ? 'Thử xếp chỗ trên thuyền, tính giá ba lô và đoán xác suất trùng sinh nhật. Ba thử thách giúp em tự kiểm tra một đáp số có đáng tin hay không.'
    : 'Plan a boat trip, check a discount and predict a shared birthday. Try three challenges to see how maths helps you decide whether an answer makes sense.';
  const cards = challenges.map(({ id, lesson, answer, min, max, value, [lang]: c }, index) => `
    <section class="wm-card" id="${id}" aria-labelledby="${id}-title">
      <p class="wm-step">0${index + 1} · ${c.level}</p>
      <h2 id="${id}-title">${c.heading}</h2>
      <p id="${id}-question">${c.question}</p>
      <div role="group" aria-labelledby="${id}-question" class="wm-options" data-answer="${answer}">
        ${c.choices.map((choice,i) => `<button type="button" aria-pressed="false" data-feedback="${esc(c.feedback[i])}">${choice}</button>`).join('')}
      </div>
      <p class="wm-response" role="status"></p>
      <details open>
        <summary>${vi ? 'Xem cách tính' : 'See the working'}</summary>
        <p>${c.solution}</p>${c.formula ? '<p>' + c.formula + '</p>' : ''}
        <div class="wm-lab" hidden>
          <p>${c.try}</p>
          <label for="${id}-range">${c.experiment}</label>
          <input type="range" id="${id}-range" min="${min}" max="${max}" value="${value}">
          <output for="${id}-range"></output>
        </div>
        <a href="${lessonUrl(lesson)}">${c.link} →</a>
      </details>
    </section>`).join('');
  const body = `<article class="wm" data-pagefind-body>
    <h1>${title[lang]}</h1>
    <p class="wm-lead">${vi ? 'Máy tính bảo cần 3,5 chiếc thuyền. Em sẽ thuê mấy chiếc? Học Toán giúp em biết phải hỏi gì, kiểm tra câu trả lời và tự quyết định.' : 'Your calculator says you need 3.5 boats. How many would you hire? Maths helps you ask the right question, check the answer and decide what to do.'}</p>
    <nav aria-label="${vi ? 'Chọn cấp học' : 'Choose a level'}">${challenges.map(c => `<a href="#${c.id}">${c[lang].level}</a>`).join('')}</nav>
    <p class="wm-tip">${vi ? 'Chọn một đáp án, rồi kéo thanh trượt để thử với số khác.' : 'Pick an answer, then move the slider to try different numbers.'}</p>
    ${cards}
    <h2>${vi ? 'Nếu AI đã giải giúp em thì sao?' : 'What if AI does the maths for you?'}</h2>
    <p>${vi ? 'Giả sử AI trả lời “Giảm 20% rồi tăng 20% thì giá không đổi”. Em chỉ cần thử với 100 đồng. Còn 80 đồng, tăng thêm 16 đồng, thành 96 đồng. Một ví dụ nhỏ cũng đủ để em phát hiện lỗi và giải thích cho bạn khác hiểu.' : 'Suppose AI says “A 20% cut and a 20% rise cancel out.” Test it with 100 coins. You have 80 left, then gain 16 to reach 96. One small example lets you spot the mistake and explain it to a friend.'}</p>
    <a class="wm-parent" href="${parent}">${vi ? 'Dành cho bố mẹ · Học Toán để làm gì?' : 'For parents · What does research say about learning maths?'} →</a>
  </article>`;
  return { title: title[lang], description, body };
}

module.exports = { dir, title, render };
