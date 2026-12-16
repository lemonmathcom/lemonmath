'use strict';

// The practice index already carries a file suffix and a zero-based position.
// Emit extra files only for large chapters. Never reorder the items: an ID in
// the practice index depends on its first appearance in the chapter.
module.exports = function practiceParts(files, write, limit = 2 * 1048576) {
  const out = [];
  const size = rows => Buffer.byteLength(JSON.stringify({ items: rows }));
  for (const [chapter, items] of files) {
    if (size(items) <= limit) {
      out.push([chapter, items]);
      continue;
    }
    let start = 0;
    const seen = new Set();
    while (start < items.length) {
      const lesson = items[start].l;
      if (!Number.isInteger(lesson) || seen.has(lesson)) throw new Error('Invalid lesson order in chapter ' + chapter);
      seen.add(lesson);
      let end = start + 1;
      while (end < items.length && items[end].l === lesson) end++;
      const group = items.slice(start, end);
      const step = size(group) <= limit ? group.length : 100;
      for (let i = 0; i < group.length; i += step) {
        const part = chapter + '-l' + lesson + '-' + i / step;
        const rows = group.slice(i, i + step);
        const json = JSON.stringify({ items: rows });
        if (Buffer.byteLength(json) > limit) throw new Error('Oversized practice part ' + part);
        write(part, json);
        out.push([part, rows]);
      }
      start = end;
    }
  }
  return out;
};
