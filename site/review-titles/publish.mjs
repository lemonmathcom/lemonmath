import { host, worker, titles, page, expected } from './check.mjs';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
if (!process.argv.includes('--publish')) throw Error('Explicit --publish required');
const token = process.env.CLOUDFLARE_API_TOKEN.trim().replace(/^"|"$/g, '');
const account = process.env.CLOUDFLARE_ACCOUNT_ID.trim().replace(/^"|"$/g, '');
async function cf(path, method = 'GET', body) {
  const headers = {Authorization:'Bearer ' + token};
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  const response = await fetch('https://api.cloudflare.com/client/v4' + path, { method, headers, body, signal: AbortSignal.timeout(40000) });
  const data = await response.json();
  if (!data.success) throw Error(method + ' failed: ' + data.errors.map(e => e.code + ' ' + e.message).join(', '));
  return data.result;
}
const [zone] = await cf('/zones?name=' + host);
const routes = '/zones/' + zone.id + '/workers/routes';
const existing = await cf(routes);
assert.ok(existing.some(r => r.pattern === host + '/d/*' && r.script === 'lemonmath-qr'));
const patterns = [...titles.keys()].map(p => 'https://' + host + p);
for (const r of existing) {
  if (patterns.includes(r.pattern) || patterns.includes('https://' + r.pattern)) assert.equal(r.script, worker);
  if (r.script === worker) assert.ok(patterns.includes(r.pattern));
}
const source = readFileSync(new URL('./index.mjs', import.meta.url), 'utf8') +
  '\nexport default reviewHandler(new Map(' + JSON.stringify([...titles]) + '));\n';
const form = new FormData();
form.append('metadata', JSON.stringify({
  main_module: 'index.mjs', compatibility_date: '2025-10-01',
  bindings: [{name:'QR',type:'service',service:'lemonmath-qr'}]
}));
form.append('index.mjs', new Blob([source], { type: 'application/javascript+module' }), 'index.mjs');
await cf('/accounts/' + account + '/workers/scripts/' + worker, 'PUT', form);
const added = [];
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function verify(path) {
  for (let i=0; i<10; i++) {
    await pause(3500);
    try {
      const actual = await page(path);
      if (actual === expected.get(path)) return;
      console.log(path, 'waiting for matching response', actual.length, expected.get(path).length);
    } catch (err) { console.log(path, 'waiting for HTTP 200', err.actual || err.name); }
  }
  throw Error('Unexpected document at ' + path);
}
try {
  for (const [i, pattern] of patterns.entries()) {
    if (!existing.some(r => r.pattern === pattern)) {
      const route = await cf(routes, 'POST', {pattern, script:worker});
      added.push(route.id);
    }
    if (i === 0) await verify([...titles.keys()][0]);
  }
  await Promise.all([...expected.keys()].map(verify));
  console.log('verified four titles, all other markup and the control page');
} catch (err) {
  const results = await Promise.allSettled(added.map(id => cf(routes + '/' + id, 'DELETE')));
  console.log('Removed new routes:', results.filter(r => r.status === 'fulfilled').length, 'of', added.length);
  throw err;
}
