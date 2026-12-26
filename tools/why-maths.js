'use strict';

const { esc } = require('./render.js');
const { stackWords } = require('./plain-fractions.js');
const dir = lang => lang === 'vi' ? 'vi/vi-sao-can-hoc-toan' : 'why-learn-maths';
const title = { vi: 'Vì sao cần học Toán?', en: 'Why learn maths?' };

const challenges = [
  {
    id: 'boats', answer: 1, lesson: 'division-with-remainders',
    vi: {
      level: 'Tiểu học', heading: 'Ai còn đứng trên bến?',
      question: '14 bạn cùng sang sông một lượt. Mỗi thuyền có chỗ cho tối đa 4 bạn. Em cần ít nhất bao nhiêu thuyền?',
      choices: ['3 thuyền', '4 thuyền', '5 thuyền'],
      feedback: ['Ba thuyền chỉ có 12 chỗ. Hai bạn vẫn ở trên bến.', 'Đủ chỗ rồi! Thuyền cuối có hai bạn.', 'Đủ chỗ, nhưng nếu bớt một thuyền thì cả nhóm vẫn đi được.'],
      hints: [
        'Vẽ 14 chấm, mỗi chấm là một bạn. Khoanh từng nhóm 4 chấm.',
        'Đếm các nhóm đủ 4 bạn. Ngoài những nhóm đó, còn bao nhiêu bạn chưa có chỗ?',
        '14 : 4 = 3 dư 2. Nếu chỉ thuê 3 thuyền, hai bạn còn lại sẽ ngồi đâu?'
      ],
      steps: [
        ['Tìm số chỗ trong 3 thuyền', '3 × 4 = 12 chỗ. Có 14 bạn nên còn 14 − 12 = 2 bạn trên bến.'],
        ['Xếp chỗ cho 2 bạn cuối', 'Hai bạn có thể ngồi chung một thuyền nữa. Em xếp lần lượt 4, 4, 4 và 2 bạn. Cả 14 bạn đều đi được.'],
        ['Kiểm tra từ “ít nhất”', '4 thuyền có 4 × 4 = 16 chỗ, thừa 2 chỗ. Bớt một thuyền thì thiếu chỗ. Vậy 4 là số thuyền ít nhất.']
      ],
      why: 'Nếu hỏi “Có bao nhiêu thuyền đầy?”, em trả lời 3. Nếu hỏi “Làm sao để ai cũng được đi?”, em cần 4. Cùng một phép chia, câu hỏi giúp em quyết định cách dùng số dư.',
      observe: '16 bạn ngồi vừa 4 thuyền. Chỉ thêm 1 bạn là em cần thuyền thứ 5, dù thuyền đó còn trống 3 chỗ.',
      check: {
        question: 'Lần này có 17 bạn. Mỗi thuyền có 5 chỗ cho các bạn. Cần ít nhất bao nhiêu thuyền để đi cùng một lượt?',
        choices: ['3 thuyền', '4 thuyền', '5 thuyền'], answer: 1,
        feedback: [
          '3 × 5 = 15. Hai bạn vẫn chưa có chỗ.',
          '3 thuyền chở 15 bạn. Hai bạn còn lại đi chung thuyền thứ 4.',
          'Hai bạn còn lại có thể ngồi chung thuyền. Em thử bớt một thuyền nhé.'
        ]
      },
      say: 'Nếu phép chia có dư, khi nào em phải lấy thêm một thuyền?',
      experiment: 'Số bạn cùng đi', try: 'Đổi từ 16 lên 17 bạn. Khi nào phải thêm một thuyền?',
      link: 'Phép chia có dư'
    },
    en: {
      level: 'Primary', heading: 'Who’s left on the dock?',
      question: '14 friends want to cross a river together in one trip. Each boat has room for up to 4 of them. What’s the smallest number of boats they need?',
      choices: ['3 boats', '4 boats', '5 boats'],
      feedback: ['Three boats have just 12 seats. Two friends are still on the dock.', 'Everyone fits! Two friends can take the last boat.', 'Everyone fits, but you could leave one boat behind.'],
      hints: [
        'Draw 14 dots, one per friend. Circle groups of 4.',
        'Count the full groups. How many friends are still waiting for a seat?',
        '14 ÷ 4 gives 3 with 2 left over. If you hire just 3 boats, where will those two friends sit?'
      ],
      steps: [
        ['Count the seats in 3 boats', '3 × 4 = 12 seats. That leaves 14 − 12 = 2 friends on the dock.'],
        ['Seat the last two friends', 'The two can share one more boat. Put 4, 4, 4 and 2 friends in the boats. All 14 can go.'],
        ['Check “smallest”', '4 boats give you 4 × 4 = 16 seats, with 2 to spare. One fewer boat would leave people behind. So 4 is the minimum.']
      ],
      why: 'How many boats are full? Three. How many do you need for everyone to go? Four. The question tells you what to do with the remainder.',
      observe: '16 friends fill 4 boats. Just one more friend means you need a fifth boat, even though it has 3 empty seats.',
      check: {
        question: 'This time 17 friends want to cross together. Each boat has room for 5 friends. What is the smallest number of boats they need?',
        choices: ['3 boats', '4 boats', '5 boats'], answer: 1,
        feedback: [
          '3 × 5 = 15. Two friends are still waiting.',
          '3 boats take 15 friends. The last two share the fourth boat.',
          'The last two friends can share a boat. Try using one fewer.'
        ]
      },
      say: 'When does a remainder mean you need one more boat?',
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
      hints: [
        'Viết hai dòng “Giảm 20% của …” và “Tăng 20% của …”. Hai chỗ trống có cùng một số không?',
        '20% là một phần năm. Chia 500.000 đồng cho 5 để tìm số tiền được giảm, rồi trừ đi số tiền đó.',
        'Giá sau khi giảm là 400.000 đồng. Muốn tính số tiền tăng thêm, em lấy một phần năm của giá nào?'
      ],
      steps: [
        ['Tính số tiền được giảm', '20% = 20/100 = 1/5. Một phần năm của 500.000 đồng là 100.000 đồng. Giá mới còn 500.000 − 100.000 = 400.000 đồng.'],
        ['Đổi mốc trước khi tính lần tăng', 'Bây giờ 100% là 400.000 đồng. Một phần năm của giá này là 80.000 đồng. Em phải trả 400.000 + 80.000 = 480.000 đồng.'],
        ['Kiểm tra bằng tiền chênh lệch', 'Bớt 100.000 rồi thêm 80.000 thì vẫn bớt 20.000 đồng. So với giá ban đầu, em tiết kiệm 20.000 ÷ 500.000 = 4%.']
      ],
      why: 'Cùng ghi 20% nhưng hai số tiền khác nhau vì giá làm mốc đã đổi. Khi so khuyến mãi, em hãy hỏi “Phần trăm của số nào?” rồi tính số tiền thực trả.',
      observe: 'Cần thêm 100.000 đồng trên mức 400.000 đồng. Vì 100.000 ÷ 400.000 = 1/4, mức tăng cần thiết là 25%.',
      check: {
        question: 'Vẫn là chiếc ba lô 500.000 đồng. Nếu tăng 20% trước, rồi giảm 20% trên giá vừa tăng, em trả bao nhiêu?',
        choices: ['500.000 đồng', '520.000 đồng', '480.000 đồng'], answer: 2,
        feedback: [
          'Sau lần tăng, giá là 600.000 đồng. Số tiền giảm có còn là 100.000 đồng không?',
          'Em thử tính lại 20% của 600.000 đồng. Lần giảm này lớn hơn lần tăng ban đầu.',
          'Giá tăng lên 600.000 đồng, rồi giảm 120.000 đồng. Hai thứ tự đều cho 480.000 đồng vì 1,2 × 0,8 = 0,8 × 1,2.'
        ]
      },
      say: 'Vì sao tăng 20% sau khi giảm 20% vẫn chưa đủ để về giá cũ?',
      experiment: 'Mức tăng sau khi giảm (%)', try: 'Thử tìm mức tăng để giá từ 400.000 đồng trở về 500.000 đồng.',
      link: 'Bài toán về tỉ số phần trăm'
    },
    en: {
      level: 'Lower secondary', heading: 'Back to the original price?',
      question: 'A shop takes 20% off a backpack priced at 500,000 đồng. The next day it puts the reduced price up by 20%. What does the backpack cost now?',
      choices: ['480,000 đồng', '500,000 đồng', '520,000 đồng'],
      feedback: ['Exactly. You still save 20,000 đồng.', 'Both changes are 20%, but 20% of what?', 'The rise is based on a smaller amount, so it cannot cover the full discount.'],
      hints: [
        'Write “20% off …” and “20% of … added back”. Do the gaps stand for the same amount?',
        '20% is one fifth. Divide 500,000 đồng by 5 to find the discount, then subtract it.',
        'The reduced price is 400,000 đồng. Which amount do you divide by five to find the increase?'
      ],
      steps: [
        ['Find the discount', '20% = 20/100 = 1/5. One fifth of 500,000 đồng is 100,000 đồng. The new price is 500,000 − 100,000 = 400,000 đồng.'],
        ['Change the starting amount', 'Now 100% means 400,000 đồng. One fifth of that is 80,000 đồng. You pay 400,000 + 80,000 = 480,000 đồng.'],
        ['Check the difference', 'You take off 100,000 and add back 80,000. You still save 20,000 đồng. As a fraction of the original price, that is 20,000 ÷ 500,000 = 4%.']
      ],
      why: 'Both labels say 20%, but the starting price has changed. When comparing offers, ask “What is this a percentage of?” and work out what you will actually pay.',
      observe: 'You need to add 100,000 đồng to 400,000 đồng. Since 100,000 ÷ 400,000 = 1/4, the price must rise by 25%.',
      check: {
        question: 'Start at 500,000 đồng again. What if the price rises by 20% first, then falls by 20% of the higher price?',
        choices: ['500,000 đồng', '520,000 đồng', '480,000 đồng'], answer: 2,
        feedback: [
          'The new price is 600,000 đồng. Is the discount still 100,000 đồng?',
          'Check 20% of 600,000 đồng. This discount is larger than the original increase.',
          'The price rises to 600,000 đồng and falls by 120,000 đồng. Both orders give 480,000 đồng because 1.2 × 0.8 = 0.8 × 1.2.'
        ]
      },
      say: 'Why does a 20% rise after a 20% cut leave you short of the original price?',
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
      feedback: ['Có thể em đã lấy 23 chia cho 365. Thử liệt kê các cặp trong nhóm 3 bạn, rồi đếm số cặp trong lớp 23 bạn.', 'Nếu xác suất trùng là 25% thì xác suất không trùng phải là 75%. Em thử tính con số thứ hai xem có đúng không.', 'Đúng rồi! Cơ hội trùng ngày sinh còn nhỉnh hơn một nửa.'],
      hints: [
        'Với ba bạn An, Bình, Chi, có ba cặp là An–Bình, An–Chi, Bình–Chi. Nếu chỉ so sinh nhật của An với các bạn, em bỏ sót cặp nào?',
        'Thử xét điều ngược lại. Để không ai trùng sinh nhật, mỗi bạn mới cần tránh những ngày nào?',
        'Nếu các bạn trước đều sinh khác ngày, bạn thứ hai có 364 ngày để tránh trùng, bạn thứ ba có 363 ngày. Đến bạn thứ 23 thì còn bao nhiêu ngày?'
      ],
      steps: [
        ['Xác định điều cần tìm', 'Chỉ cần một cặp bất kỳ trùng ngày sinh là đủ. Mỗi bạn có 22 bạn để so. Vì An–Bình và Bình–An là cùng một cặp, ta có 23 × 22 ÷ 2 = 253 cặp.'],
        ['Đổi sang câu hỏi dễ đếm hơn', 'Nếu ba bạn cùng sinh nhật, ta đếm được ba cặp trùng trong cùng một lớp. Cộng xác suất của từng cặp sẽ đếm lặp. Hãy tính xác suất cả lớp có ngày sinh khác nhau.'],
        ['Xét lần lượt từng bạn', 'Bạn đầu tiên sinh ngày nào cũng được. Bạn thứ hai phải tránh 1 ngày nên có xác suất 364/365 để khác bạn đầu. Nếu hai bạn đã khác ngày, bạn thứ ba phải tránh 2 ngày. Đến bạn thứ 23, còn 365 − 22 = 343 ngày phù hợp.'],
        ['Lấy phần còn lại', 'Muốn tất cả đều khác ngày, từng bạn phải lần lượt tránh các ngày đã có. Nhân các xác suất theo từng bước được (364/365) × (363/365) × … × (343/365) ≈ 49,27%. Hai khả năng “không trùng” và “có trùng” chiếm toàn bộ 100%. Vậy xác suất có trùng là khoảng 100% − 49,27% = 50,73%.']
      ],
      why: '“Có ai trùng sinh nhật với em?” chỉ xét 22 cặp có em. “Có hai bạn nào trùng sinh nhật?” xét cả 253 cặp. Trước khi tin một con số, hãy kiểm tra xem nó trả lời đúng câu hỏi chưa.',
      observe: 'Bạn mới có thể ghép với cả 22 bạn cũ. Số cặp tăng từ 231 lên 253 và xác suất tăng từ 47,57% lên 50,73%. Một lớp cụ thể vẫn có thể không có cặp nào trùng.',
      check: {
        question: 'Vẫn với giả định trên, lớp có 30 bạn. Xác suất có ít nhất một cặp trùng sinh nhật gần số nào nhất?',
        choices: ['71%', '8%', '100%'], answer: 0,
        feedback: [
          'Có 435 cặp. Xác suất không trùng là (364/365) × … × (336/365) ≈ 29,37%. Lấy phần còn lại được khoảng 70,63%.',
          '30 ÷ 365 không xét hết các cặp. Với 23 bạn, xác suất đã hơn 50%. Thêm bạn có làm mất cặp đã trùng không?',
          '30 bạn vẫn có thể sinh vào 30 ngày khác nhau. Thử kéo thanh trượt tới 30 để kiểm tra.'
        ]
      },
      say: 'Vì sao có thể tính xác suất có trùng bằng cách xét trường hợp không ai trùng?',
      experiment: 'Sĩ số lớp', try: 'Kéo từ 22 lên 23 bạn. Vì sao chỉ thêm một bạn mà có thêm tới 22 cặp?',
      link: 'Biến cố và xác suất cổ điển'
    },
    en: {
      level: 'Upper secondary', heading: 'A shared birthday?',
      question: 'In a class of 23, what is the chance that at least two students share a birthday, ignoring the year? Pick the closest estimate. Assume birthdays are independent, all 365 days are equally likely and ignore 29 February.',
      choices: ['6%', '25%', '51%'],
      feedback: ['Did you divide 23 by 365? List all the pairs in a group of 3, then count the pairs in a class of 23.', 'A 25% chance of a match would mean a 75% chance of no match. Can you check that second number?', 'Yes! A shared birthday is slightly more likely than no match.'],
      hints: [
        'With Alex, Bo and Charlie the pairs are Alex–Bo, Alex–Charlie and Bo–Charlie. Which pair would you miss if you only checked Alex’s birthday?',
        'Try the opposite event. For every birthday to be different, which dates must each new student avoid?',
        'If earlier birthdays are all different, the second student has 364 dates to avoid a match and the third has 363. How many are left for student 23?'
      ],
      steps: [
        ['Decide what counts as a match', 'Any pair will do. Each student can be compared with 22 others. Alex–Bo and Bo–Alex are the same pair, so there are 23 × 22 ÷ 2 = 253 pairs.'],
        ['Count the opposite event', 'If three students share a birthday, three pairs match in the same class. Adding the probabilities for all pairs would count some cases more than once. Instead, find the chance that all birthdays are different.'],
        ['Take one student at a time', 'The first birthday can be any day. The second student must avoid one date, a 364/365 chance of success. If those birthdays differ, the third student must avoid two dates. For student 23 there are 365 − 22 = 343 dates left.'],
        ['Find what remains', 'For all birthdays to differ, each student in turn must avoid the dates already taken. Multiply the chances at each step to get (364/365) × (363/365) × … × (343/365) ≈ 49.27%. No match and at least one match cover all possibilities. The chance of a match is about 100% − 49.27% = 50.73%.']
      ],
      why: '“Does anyone share my birthday?” checks only the 22 pairs that include you. “Do any two students share a birthday?” covers all 253 pairs. Before trusting a number, check which question it answers.',
      observe: 'The newcomer can pair up with each of the 22 others. The pair count rises from 231 to 253 and the chance rises from 47.57% to 50.73%. A particular class may still have no match.',
      check: {
        question: 'With the same assumptions, which estimate is closest to the chance of a shared birthday in a class of 30?',
        choices: ['71%', '8%', '100%'], answer: 0,
        feedback: [
          'There are 435 pairs. The chance of no match is (364/365) × … × (336/365) ≈ 29.37%. The remaining chance is about 70.63%.',
          '30 ÷ 365 misses many pairs. With 23 students the chance already exceeds 50%. Can adding students undo a match?',
          'All 30 students could still have different birthdays. Try moving the slider to 30.'
        ]
      },
      say: 'Why can you find the chance of a match by counting cases with no matches?',
      experiment: 'Class size', try: 'Go from 22 students to 23. Why does just one more student add 22 pairs?',
      link: 'Events and classical probability'
    }, min: 2, max: 60, value: 23
  }
];

function options(id, question, answer) {
  return `<div role="group" aria-labelledby="${id}-question" class="wm-options" data-answer="${answer}">
    ${question.choices.map((choice, i) => `<button type="button" aria-pressed="false" data-feedback="${esc(stackWords(esc(question.feedback[i])))}">${esc(choice)}</button>`).join('')}
  </div>
  <p class="wm-response" role="status"></p>`;
}

const stories = require('../data/why-grades.json');
const storyId = (lang, grade) => (lang === 'vi' ? 'lop-' : 'grade-') + grade;

function illustration(grade, vi) {
  if (grade === 1) {
    const face = '<circle cx="16" cy="16" r="14" fill="#ffdd65"/><path d="M11 12v2m10-2v2m-11 5q6 8 12 0" fill="none" stroke="#392b25" stroke-width="2" stroke-linecap="round"/>';
    const cups = Array.from({ length: 8 }, (_, i) => `<g transform="translate(${i * 36 + 2} 2)">${face}
      <path d="M5 40h22l-3 21H8Z" ${i < 5 ? 'fill="#179482" stroke="#116c60"' : 'fill="none" stroke="currentColor" stroke-dasharray="3 3"'} stroke-width="1.6"/></g>`).join('');
    return `<figure><svg viewBox="0 0 288 67" aria-hidden="true">${cups}</svg>
      <figcaption>${vi ? 'Nhìn dưới từng khuôn mặt. Đếm chỗ còn thiếu cốc nhé.' : 'Look below each face. Count the empty spaces for cups.'}</figcaption></figure>`;
  }
  if (grade === 2) {
    return `<figure class="wg-shop" aria-hidden="true"><div>${vi ? 'Vở ô li' : 'Notebook'}<b>${vi ? '8 nghìn' : '8 thousand'}</b></div><div>${vi ? 'Vở vẽ' : 'Sketchbook'}<b>${vi ? '7 nghìn' : '7 thousand'}</b></div></figure>`;
  }
  if (![3, 8, 12].includes(grade)) return '';
  const garden = grade === 12;
  const w = garden ? '20 − 2x' : grade === 3 ? '12 cm' : '8 m';
  const h = garden ? 'x' : grade === 3 ? '8 cm' : '6 m';
  return `<figure><svg viewBox="0 0 300 178" aria-hidden="true" font-size="17" text-anchor="middle" fill="currentColor">
    <rect x="61" y="29" width="178" height="118" rx="2" fill="var(--surface)" stroke="var(--link)" stroke-width="3"/>
    ${garden ? `<path d="M38 29H262" stroke="currentColor" stroke-width="7"/><text x="150" y="17">${vi ? 'Tường' : 'Wall'}</text>` : `<text x="150" y="20">${w}</text>`}
    <text x="150" y="170">${w}</text><text x="30" y="94">${h}</text><text x="270" y="94">${h}</text>
    ${grade === 8 ? '<path d="M61 29L239 147M61 132h15v15" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 3"/><text x="162" y="78">d</text>' : ''}
    ${grade === 3 ? '<circle cx="61" cy="29" r="6" fill="currentColor"/><path d="M140 22l16 7-16 7M232 81l7 16 7-16M160 140l-16 7 16 7M54 96l7-16 7 16" fill="currentColor"/>' : ''}
  </svg><figcaption>${grade === 3 ? (vi ? 'Bắt đầu ở chấm tròn. Đi theo mũi tên quanh mép thiệp.' : 'Start at the dot. Follow the arrows around the card.') :
    garden ? (vi ? 'Em rào hai cạnh bên và cạnh đối diện tường.' : 'Only the two sides and the bottom edge need fencing.') :
    (vi ? 'Dây nối hai góc đối diện. Hình minh họa không theo tỉ lệ.' : 'The rope joins opposite corners. Diagram not to scale.')}</figcaption></figure>`;
}

function gradeStories(lang, lessonUrl, chapterLinks) {
  const vi = lang === 'vi';
  const label = grade => (vi ? 'Lớp ' : 'Grade ') + grade;
  const picker = stories.map(({ grade }) => `<a href="#${storyId(lang, grade)}">${label(grade)}</a>`).join('');
  const pages = stories.map(({grade, lesson, answer, [lang]: c}) => {
    const id = storyId(lang, grade);
    return `<section id="${id}" class="wg-story${grade <= 3 ? ' wg-young' : ''}" tabindex="-1" aria-labelledby="${id}-heading">
      <a class="wg-back" href="#grades">${vi ? '↑ Chọn lớp khác' : '↑ Change grade'}</a>
      <h3 id="${id}-heading">${label(grade)} · ${esc(c.title)}</h3>
      ${chapterLinks(grade)}
      <p class="wg-prompt" id="${id}-question">${esc(c.question)}</p>
      ${illustration(grade, vi)}
      <div class="wg-choices" role="group" aria-labelledby="${id}-question" data-answer="${answer}">
        ${c.choices.map((choice,i) => `<button type="button" aria-pressed="false" data-feedback="${esc(stackWords(esc(c.feedback[i])))}">${esc(choice)}</button>`).join('')}
      </div>
      <p role="status" class="wm-response"></p>
      <details class="wg-hint"><summary>${vi ? 'Gợi ý cho em' : 'Give me a hint'}</summary><p>${esc(c.hint)}</p></details>
      <details class="wg-working"><summary>${vi ? 'Cùng làm từng bước' : 'Work through it together'}</summary>
        <ol>${c.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>
        <div class="wm-why"><strong>${vi ? 'Toán giúp em điều gì?' : 'How does maths help?'}</strong><p>${esc(c.why)}</p></div>
      </details>
      <div class="wm-check">
        <h4>${vi ? 'Em thử một bài nữa nhé' : 'Try one more'}</h4>
        <p>${esc(c.practice)}</p>
        <details><summary>${vi ? 'Xem cách làm và đáp số' : 'Check your reasoning'}</summary><p>${esc(c.solution)}</p></details>
      </div>
      <a class="wg-lesson" href="${lessonUrl(lesson)}">${vi ? 'Học tiếp bài liên quan' : 'Explore the related lesson'} →</a>
    </section>`;
  }).join('');
  return `<h2 id="grades" tabindex="-1">${vi ? 'Em học lớp mấy?' : 'Which grade are you in?'}</h2>
    <nav class="wg-grades" aria-labelledby="grades">${picker}</nav>
    ${pages}`;
}

function render(lang, parent, lessonUrl, chapterLinks = () => '') {
  const vi = lang === 'vi';
  const description = vi
    ? 'Vì sao cần học Toán? Chọn lớp từ 1 đến 12 và tìm hai tình huống thực tế trong mỗi chương. Có gợi ý, lời giải từng bước và bài cho em tự thử.'
    : 'Why learn maths? Choose your grade from 1 to 12 and explore two real-life problems per chapter with hints, worked solutions and practice.';
  const cards = challenges.map(({ id, lesson, answer, min, max, value, [lang]: c }, index) => `
    <section class="wm-card" id="${id}" aria-labelledby="${id}-title">
      <p class="wm-step">0${index + 1} · ${c.level}</p>
      <h2 id="${id}-title">${c.heading}</h2>
      <p id="${id}-question">${c.question}</p>
      ${options(id, c, answer)}
      <div class="wm-hints">
        ${c.hints.map((hint, n) => `<details>
          <summary>${vi ? 'Gợi ý' : 'Hint'} ${n + 1}</summary>
          <p>${esc(hint)}</p>
        </details>`).join('')}
      </div>
      <details class="wm-solution">
        <summary>${vi ? 'Xem lời giải từng bước' : 'See the step-by-step solution'}</summary>
        <ol>${c.steps.map(([label, text]) => `<li><strong>${esc(label)}</strong><p>${esc(text)}</p></li>`).join('')}</ol>
        <div class="wm-why"><strong>${vi ? 'Toán giúp em điều gì?' : 'How does maths help?'}</strong>
          <p>${esc(c.why)}</p>
        </div>
        <div class="wm-lab" hidden>
          <p>${c.try}</p>
          <label for="${id}-range">${c.experiment}</label>
          <input type="range" id="${id}-range" min="${min}" max="${max}" value="${value}">
          <output for="${id}-range"></output>
          ${id === 'boats' ? '<div class="wm-seats" aria-hidden="true"></div>' : ''}
          <details><summary>${vi ? 'Đối chiếu kết quả' : 'Check your prediction'}</summary>
            <p>${esc(c.observe)}</p>
          </details>
        </div>
        <div class="wm-check">
          <h3>${vi ? 'Đến lượt em' : 'Your turn'}</h3>
          <p id="${id}-check-question">${esc(c.check.question)}</p>
          ${options(id + '-check', c.check, c.check.answer)}
          <noscript><details><summary>${vi ? 'Đáp án' : 'Answer'}</summary>
            <p>${esc(c.check.feedback[c.check.answer])}</p>
          </details></noscript>
        </div>
        <p class="wm-say"><strong>${vi ? 'Giải thích cho bạn nghe' : 'Explain it to a friend'}</strong> ${esc(c.say)}</p>
        <a href="${lessonUrl(lesson)}">${c.link} →</a>
      </details>
    </section>`).join('');
  const body = `<article class="wm" data-pagefind-body>
    <h1>${title[lang]}</h1>
    <p class="wm-lead">${vi ? 'Em muốn chia đủ cốc cho các bạn? Hay muốn biết mình được trả lại bao nhiêu tiền? Chọn lớp, mở danh sách tình huống rồi chọn chương. Trong chương, em mở “Ứng dụng của từng bài học” để chọn bài. Trong mỗi bài, em có thể thử hai mô phỏng có hình và xem cách làm từng bước.' : 'Can you find enough cups for your friends or check the change you get at a shop? Choose a grade, open the list of problems and pick a chapter. Then open “Everyday uses of each lesson” to choose a lesson. Try the two interactive examples in each lesson and work through the steps at your own pace.'}</p>
    ${gradeStories(lang, lessonUrl, chapterLinks)}
    <h2>${vi ? 'Ba thử thách có thanh trượt' : 'Three more challenges with sliders'}</h2>
    <p>${vi ? 'Chọn một thử thách. Kéo thanh trượt trong lời giải để xem điều gì thay đổi.' : 'Choose a challenge and move the slider in the solution to see what changes.'}</p>
    <nav aria-label="${vi ? 'Chọn cấp học' : 'Choose a level'}">${challenges.map(c => `<a href="#${c.id}">${c[lang].level}</a>`).join('')}</nav>
    <p class="wm-tip">${vi ? 'Em thử chọn một đáp án. Nếu bí, mở gợi ý đầu tiên. Sau khi chọn, em có thể thử lại, xem từng bước và làm một câu mới.' : 'Make a guess or open the first hint. After you choose, try again, check each step and tackle a new question.'}</p>
    ${cards}
    <h2>${vi ? 'Nếu AI đã giải giúp em thì sao?' : 'What if AI does the maths for you?'}</h2>
    <p>${vi ? 'Giả sử AI trả lời “Giảm 20% rồi tăng 20% thì giá không đổi”. Em chỉ cần thử với 100 đồng. Còn 80 đồng, tăng thêm 16 đồng, thành 96 đồng. Một ví dụ nhỏ cũng đủ để em phát hiện lỗi và giải thích cho bạn khác hiểu.' : 'Suppose AI says “A 20% cut and a 20% rise cancel out.” Test it with 100 coins. You have 80 left, then gain 16 to reach 96. One small example lets you spot the mistake and explain it to a friend.'}</p>
    <p>${vi ? 'Lần tới, trước khi đọc lời giải của AI, em hãy viết ra điều cần tìm và dự đoán kết quả. Đọc xong, thử thay một dữ kiện, tự tính lại rồi giải thích vì sao kết quả đổi hoặc giữ nguyên.' : 'Next time, write down what you need to find and predict the answer before reading an AI solution. Then change one detail, work it out yourself and explain why the answer changes or stays the same.'}</p>
    <a class="wm-parent" href="${parent}">${vi ? 'Dành cho bố mẹ · Học Toán để làm gì?' : 'For parents · What does research say about learning maths?'} →</a>
  </article>`;
  return { title: title[lang], description, body };
}

module.exports = { dir, title, render, storyId };
