'use strict';
// Prints, as JSON, every Word file of the library with its download address and the R2 key of its preview PDF
// (tools/xem-truoc/chuyen.py plan). Self-contained on purpose (only data/), so the conversion workflow does not depend
// on the site code; tools/test/word-preview.test.js checks it gives exactly the site's list
// (wordPreviewJobs in tools/library-dropbox.js) and the keys site/dropbox-preview.mjs serves.
const files = require('../../data/library-dropbox.json');
const clean = require('../../data/library-dropbox-clean.json');
const reviewed = require('../../data/library-dropbox-downloads.json');
const ARCHIVE = 'https://kho-goc.lemonmath.com/tai-lieu/kho-dropbox/';
const CLEAN = 'https://kho-goc.lemonmath.com/tai-lieu/kho-dropbox-sach/';
const ROOT = 'tai-lieu/kho-dropbox-xem/v2/';   // v2 (10/12/2026): formulas on tall lines placed as in Word

const jobs = [];
for (const [path, size] of files) {
  if (!(size > 0) || !/\.docx?$/i.test(path) || Object.hasOwn(reviewed, path)) continue;
  const copy = clean[path];
  const id = copy ? 'sach/' + copy.path : 'goc/' + path;
  const bytes = copy ? copy.bytes : size;
  const url = copy ? CLEAN + copy.path : ARCHIVE + path.split('/').map(encodeURIComponent).join('/');
  jobs.push({ id, url, key: ROOT + id + '.' + bytes + '.pdf', bytes });
}
process.stdout.write(JSON.stringify(jobs));
