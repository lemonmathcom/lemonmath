'use strict';
/* Short answers ("Trả lời ngắn", Part III of the graduation exam) of grades 6–12 are filled into the 4 cells of the
 * answer sheet, so every one of them must (24/12/2026, chủ dự án yêu cầu)
 *   1. fit the 4 cells: digits, one decimal comma, a minus sign in front ("-2,5", "0,83", "2026"), nothing else;
 *   2. come with an exact rounding instruction ("làm tròn kết quả đến hàng phần trăm") whenever the value is not exact.
 * An exact result needs no such sentence. Primary grades have no such sheet and are not checked.
 * A question that breaks a rule is still published, as a self-checked question without the 4 cells; the build says so. */

const CELLS = 4;
const ROUNDING = /làm\s*tròn|lấy tròn|quy tròn|viết tròn|(?:chính xác|gần đúng) (?:đến|tới)|\bround(?:ed)?\b|\bnearest\b|decimal places?/i;
const APPROXIMATE = /\\approx|\\simeq|≈|xấp xỉ/;
const PLACES = [[/hàng phần (?:mười|chục)(?! ?ng)|(?:một|1|\$1\$) chữ số/i, 1], [/hàng phần trăm|(?:hai|2|\$2\$) chữ số/i, 2],
  [/hàng phần (?:nghìn|ngàn)|(?:ba|3|\$3\$) chữ số/i, 3], [/hàng (?:đơn vị|chục|trăm|nghìn)/i, 0]];

/* The answer as it is filled in: "$-2{,}50$." -> "-2,50"; '' when it is not a plain number. */
function sheetNumber(answer) {
  const s = String(answer ?? '').replace(/<[^>]*>/g, '').trim().replace(/^\$|\$$/g, '').replace(/\{,\}/g, ',')
    .replace(/[−–]/g, '-').replace(/\s/g, '').replace(/\.$/, '').replace(/\$$/, '').replace(/^(-?\d+)\.(\d+)$/, '$1,$2');
  return /^-?\d+(?:,\d+)?$/.test(s) ? s : '';
}

/* '' when the question can stand in Part III, otherwise the reason in Vietnamese for the build log. */
function shortAnswerProblem({ answer, prompt, explanation }) {
  const value = sheetNumber(answer);
  if (!value) return 'đáp số không phải một số viết được trên phiếu';
  if (value.length > CELLS) return `đáp số ${value} dài hơn ${CELLS} ô`;
  const text = String(prompt || '').normalize('NFC');
  if (!value.includes(',') || !APPROXIMATE.test(explanation || '')) return '';   // exact, or a whole number such as "ít nhất bao nhiêu xe"
  if (!ROUNDING.test(text)) return `đáp số ${value} là số gần đúng nhưng đề không nói làm tròn đến hàng nào`;
  const asked = text.slice(text.search(ROUNDING)).replace(/<[^>]*>/g, ' ').slice(0, 110);
  const place = Math.max(...PLACES.filter(([re]) => re.test(asked)).map(([, digits]) => digits), -1);
  const digits = value.split(',')[1].length;
  return place >= 0 && digits > place ? `đáp số ${value} có nhiều chữ số thập phân hơn hàng làm tròn nêu trong đề` : '';
}

module.exports = { CELLS, sheetNumber, shortAnswerProblem };
