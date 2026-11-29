'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');

// Bundle the browser entry from the same pinned qrcode package used for printed worksheets.
function browserQrcode() {
  const entry = require.resolve('qrcode/lib/browser.js');
  const resolve = createRequire(entry).resolve;
  const modules = [];
  const ids = new Map();

  function include(filename) {
    if (ids.has(filename)) return ids.get(filename);
    const id = ids.size;
    ids.set(filename, id);
    const requireFrom = createRequire(filename);
    const source = fs.readFileSync(filename, 'utf8').replace(/\brequire\((['"])([^'"]+)\1\)/g,
      (_, quote, name) => `load(${include(requireFrom.resolve(name))})`);
    modules[id] = `function (module, exports) {\n${source}\n}`;
    return id;
  }

  const main = include(entry);
  const packages = [['qrcode', 'license'], ['dijkstrajs', 'LICENSE.md']];
  const licenses = packages.map(([name, filename]) => fs.readFileSync(
    path.join(path.dirname(resolve(name + '/package.json')), filename), 'utf8'
  ).replace(/\*\//g, '* /')).join('\n');
  return `/*! ${licenses} */\nconst modules = [${modules.join(',\n')}];
const cache = [];
function load(id) {
  if (!cache[id]) {
    const module = { exports: {} };
    cache[id] = module;
    modules[id](module, module.exports);
  }
  return cache[id].exports;
}
export default load(${main});\n`;
}

module.exports = { browserQrcode };
