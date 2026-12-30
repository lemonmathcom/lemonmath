'use strict';

// Short practice sets written by LemonMath supply question-bank entries only.
function bankOnly(doc) {
  return doc && [10, 11, 12].includes(Number(doc.grade)) &&
    /^Phiếu luyện\b/iu.test(doc.title || '') && /^LemonMath biên soạn/iu.test(doc.info || '') &&
    doc.parts?.length === 1 && /^Trả lời ngắn/iu.test(doc.parts[0][0]) && doc.parts[0][1] === 10;
}

function publicPapers(documents) {
  return Object.fromEntries(Object.entries(documents).filter(([, doc]) => !bankOnly(doc)));
}

// Omit even direct download URLs, but never hide a file used by another paper.
function privateDownloads(documents, downloads) {
  const skip = new Set(), keep = new Set();
  for (const [code, html] of Object.entries(downloads)) {
    const target = bankOnly(documents[code]) ? skip : keep;
    for (const [, url] of html.matchAll(/href="(\/assets\/de-kiem-tra\/[^"]+)"/g)) target.add(url);
  }
  for (const url of keep) skip.delete(url);
  return skip;
}
module.exports = { bankOnly, publicPapers, privateDownloads };
