'use strict';
const fs = require('node:fs');
const path = require('node:path');

function beacon(token) {
  if (!token) return '';
  if (!/^[a-f0-9]{32}$/.test(token)) throw new Error('Invalid analytics.cloudflare in data/curriculum.json');
  return `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${token}"}'></script>\n`;
}

// Also covers HTML copied from assets and standalone pages without an explicit </body>.
function ensureBeacon(html, snippet, file) {
  if (!snippet) return html;
  const tags = html.match(/<script\b[^>]*(?:data-cf-beacon\b|static\.cloudflareinsights\.com\/beacon\.min\.js)[^>]*>/gi) || [];
  if (tags.length) {
    if (tags.length !== 1 || !html.includes(snippet.trim())) {
      throw new Error('Duplicate or unexpected Cloudflare Analytics tag: ' + file);
    }
    return html;
  }
  const end = /(?:<\/body\s*>\s*)?(?:<\/html\s*>\s*)?$/i;
  return html.replace(end, tail => snippet + tail);
}

function checkPages(root, files, snippet) {
  if (!snippet) return;
  const added = [];
  for (const file of files) {
    const html = fs.readFileSync(file, 'utf8');
    const updated = ensureBeacon(html, snippet, file);
    if (updated === html) continue;
    fs.writeFileSync(file, updated);
    added.push(path.relative(root, file));
  }
  console.log('Cloudflare Analytics: ' + files.length + ' HTML pages checked, ' + added.length + ' added', added.join(', '));
}
module.exports = { beacon, ensureBeacon, checkPages };
