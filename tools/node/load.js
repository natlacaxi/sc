/* Charge les scripts « moteur » de TalcoScientis dans Node, dans l'ordre d'index.html. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..', '..');

function scriptList(pattern) {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const re = /<script[^>]*\ssrc="([^"]+)"/g; const out = []; let m;
  while ((m = re.exec(html))) if (pattern.test(m[1])) out.push(m[1].replace(/\?.*$/, ''));
  return out;
}

function load(pattern) {
  const ctx = vm.createContext({ console, Math, Number, String, Array, Object, JSON, Date, Error, Set, Map, RegExp, Intl, isFinite, isNaN, parseInt, parseFloat, BigInt, navigator: {} });
  ctx.globalThis = ctx; ctx.window = ctx;
  scriptList(pattern || /^js\/(core|units|data|calc|periodic)\//).forEach(f => {
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  });
  return ctx;
}
module.exports = { load, scriptList, root };
