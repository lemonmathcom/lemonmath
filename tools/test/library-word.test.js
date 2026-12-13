const assert = require('node:assert/strict');
const test = require('node:test');
const { renderLibrary, renderPastPapers } = require('../library');
const words = require('../../data/library-word.json');
const pdfs = require('../../data/library-pdf.json');

for (const lang of ['vi', 'en']) {
  test('Standalone Word downloads and PDF links in ' + lang, () => {
    const library = renderLibrary(lang, '', '', '', '', '');
    const exams = renderPastPapers(lang);
    for (const row of words) {
      const href = 'href="https://tai-lieu.lemonmath.com/' + row.tep_word + '?download=1"';
      for (const html of row.loai === 'de-thi' ? [library, exams] : [library]) {
        const card = html.split('<article ').find(x => x.includes('id="library-' + row.ma + '"')).split('</article>')[0];
        assert.equal(card.split(href).length - 1, 2);
        assert.ok(card.includes(href + ' download'));
        assert.ok(card.includes(lang === 'vi' ? 'Tải Word' : 'Download Word'));
        assert.doesNotMatch(card, /data-preview|data-dropbox|\/d\/|undefined|\.pdf/);
      }
    }
    for (const row of pdfs) assert.ok(library.includes(row.tep_pdf + '?download=1'));
  });
}
