#!/usr/bin/env node
/*
 * IndexNow (GEO/AEO, 22/12/2026): after a deploy, tell Bing (and so Microsoft Copilot) and the other IndexNow engines
 * which pages are new or changed, so they are crawled again within hours instead of weeks.
 *
 *   node tools/indexnow.js dist/sitemap.xml <old sitemap file> [--dry]
 *
 * The old sitemap is the live one, saved by deploy.yml before the deploy. A page is sent when its address is not in the
 * old sitemap or its <lastmod> changed. With no old sitemap every page is sent (at most 10,000 per request).
 * The key is site.indexnow in data/curriculum.json; tools/build.js writes it to dist/<key>.txt. Never fails the deploy.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'curriculum.json'), 'utf8')).site;
const [newFile, oldFile] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const DRY = process.argv.includes('--dry');

function read(file) {
  const map = new Map();
  if (!file || !fs.existsSync(file)) return map;
  const xml = fs.readFileSync(file, 'utf8');
  const re = /<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g;
  let m;
  while ((m = re.exec(xml))) map.set(m[1].replace(/&amp;/g, '&'), m[2] || '');
  return map;
}

async function main() {
  if (!site.indexnow) { console.log('IndexNow: chưa có site.indexnow, bỏ qua.'); return; }
  const now = read(newFile), before = read(oldFile);
  if (!now.size) { console.log('IndexNow: không đọc được sitemap mới, bỏ qua.'); return; }
  const list = [...now].filter(([u, d]) => !before.has(u) || before.get(u) !== d).map(([u]) => u);
  list.push(site.url + '/llms.txt');
  console.log('IndexNow: ' + (list.length - 1) + ' trang mới hoặc đã đổi (sitemap cũ có ' + before.size + ' trang, mới có ' + now.size + ').');
  if (list.length === 1 && before.size) return;
  if (DRY) { console.log(list.slice(0, 20).join('\n')); return; }
  const host = new URL(site.url).host, keyLocation = site.url + '/' + site.indexnow + '.txt';
  // the key file must be live, or the engines reject the request
  try {
    const r = await fetch(keyLocation, { cache: 'no-store' });
    const t = (await r.text()).trim();
    if (!r.ok || t !== site.indexnow) { console.log('IndexNow: file khoá ' + keyLocation + ' chưa có trên trang (' + r.status + '), bỏ qua lần này.'); return; }
  } catch (e) { console.log('IndexNow: không mở được file khoá (' + e.message + '), bỏ qua.'); return; }
  for (let i = 0; i < list.length; i += 10000) {
    const urlList = list.slice(i, i + 10000);
    try {
      const r = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host, key: site.indexnow, keyLocation, urlList })
      });
      console.log('IndexNow: gửi ' + urlList.length + ' địa chỉ, trả lời ' + r.status + (r.status === 200 || r.status === 202 ? ' (đã nhận)' : ': ' + (await r.text()).slice(0, 200)));
    } catch (e) { console.log('IndexNow: lỗi mạng (' + e.message + ').'); }
  }
}

main().catch((e) => { console.log('IndexNow: ' + e.message); });
