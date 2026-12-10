'use strict';

// Match questions whose requested answer is a value or count of the parameter m.
// Keep the original case so point M and the maximum M are not treated as m.
function asksForParameterM(value) {
  const raw = String(value || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ');
  const text = raw.replace(/\\(?:mathrm|text|operatorname)\s*\{\s*m\s*\}/g, 'm')
    .replace(/M/g, 'POINT').toLowerCase().replace(/\s+/g, ' ');
  const variable = '(?<![\\p{L}\\p{N}])m(?![\\p{L}\\p{N}])';
  const direct = new RegExp('(?:tìm|xác định|find|determine)\\s+(?:(?:tất cả|các|những|giá trị|nguyên|của|tham số|điều kiện|the|all|integer|values?|of|parameter)\\s+){0,7}' + variable, 'u');
  const count = new RegExp('(?:bao nhiêu|số|how many|number of)\\s+(?:(?:các|giá trị|nguyên|của|tham số|integer|values?|of|parameter)\\s+){0,7}' + variable, 'u');
  const extreme = new RegExp('(?:tìm|xác định)\\s+(?:số nguyên|giá trị nguyên)\\s+(?:nhỏ nhất|lớn nhất)\\s+' + variable, 'u');
  const when = new RegExp('(?:với|for)\\s+(?:giá trị nào|những giá trị nào|các giá trị|which values?)\\s+(?:của|of)\\s+' + variable + '\\s+(?:thì|does|is|are)', 'u');
  const degree = new RegExp('(?:bậc|degree)[^.!?]{0,35}(?:tìm|find)\\s+' + variable, 'u');
  const condition = new RegExp(variable + '[^.!?]{0,100}(?:để|sao cho|thỏa|thoả|such that|so that|for which|biết rằng)', 'u');
  const asks = direct.test(text) || count.test(text);
  const parameter = new RegExp('(?:tham số|parameter)\\s+' + variable, 'u').test(text);
  const imageParameter = /(?:tham số|parameter)[^.!?]{0,30}(?:<img\b|\[hình\])/i.test(String(value || '')) &&
    /(?:bao nhiêu|tìm|xác định|để|sao cho|thỏa|thoả|how many|find|determine|such that)/i.test(text);
  return ((asks || parameter || extreme.test(text)) && condition.test(text) &&
    !/\bm\s*=\s*-?\d/.test(text)) ||
    when.test(text) || degree.test(text) ||
    imageParameter;
}

module.exports = { asksForParameterM };
