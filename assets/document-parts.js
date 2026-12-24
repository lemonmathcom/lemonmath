(function () {
  'use strict';
  const types = ['mc', 'tf', 'sa', 'tl'];
  const numbers = ['I', 'II', 'III', 'IV'];
  const vi = {
    word: 'PHẦN',
    names: ['Trắc nghiệm nhiều phương án lựa chọn', 'Trắc nghiệm đúng sai', 'Trả lời ngắn', 'Tự luận'],
    range: (count) => count === 1 ? 'Trả lời câu 1.' : `Trả lời từ câu 1 đến câu ${count}.`,
    instructions: ['Mỗi câu hỏi chỉ chọn một phương án.', 'Trong mỗi ý a), b), c), d) ở mỗi câu, chọn đúng hoặc sai.',
      'Ghi đáp số vào chỗ trống.', 'Trình bày đầy đủ các bước giải.'],
    cells: 'Đáp số ghi vừa 4 ô của phiếu trả lời (dấu trừ, dấu phẩy mỗi dấu một ô). Câu nào cần làm tròn, đề nói rõ làm tròn đến hàng nào.'
  };
  const en = {
    word: 'PART',
    names: ['Multiple choice', 'True or false', 'Short answer', 'Written answers'],
    range: (count) => count === 1 ? 'Answer question 1.' : `Answer questions 1 to ${count}.`,
    instructions: ['Choose one option for each question.', 'For each statement a), b), c), d), choose true or false.',
      'Write the answer in the space provided.', 'Show all steps in your working.'],
    cells: 'Every answer fits the 4 boxes of the answer sheet (a minus sign and a decimal point take one box each). Where rounding is needed, the question says to which place.'
  };

  function part(language, type, count, instruction, position) {
    const labels = language === 'vi' ? vi : en;
    const index = types.indexOf(type);
    const number = `${labels.word} ${numbers[position ?? index]}`;
    return { number, title: `${number}. ${labels.names[index]}`,
      instructions: `${labels.range(count)} ${instruction || labels.instructions[index]}` };
  }

  function group(questions) {
    return types.map((type) => ({ type, items: questions.filter((question) => question.type === type) }))
      .filter(({ items }) => items.length);
  }

  function heading(language, type, count, instruction, position) {
    const section = part(language, type, count, instruction, position);
    const instructions = section.instructions.replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
    return `<h3 class="lm-doc-part" data-kwn>${section.title}<span>${instructions}</span></h3>`;
  }

  /* Part III of the papers of grades 6–12: the answers fill the 4 boxes of the graduation exam's sheet (tools/short-answer.js). */
  const cellNote = (language) => (language === 'vi' ? vi : en).cells;

  const validCode = (value) => typeof value === 'string' && /^(?=.*[A-Z])(?=.*[0-9])[A-Z0-9]{4}$/.test(value);

  function randomCode() {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code;
    do {
      code = Array.from({ length: 4 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
    } while (!validCode(code));
    return code;
  }

  const documentParts = { part, group, heading, cellNote, validCode, randomCode };
  if (typeof module === 'object' && module.exports) module.exports = documentParts;
  else window.lmDocumentParts = documentParts;
})();
