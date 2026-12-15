// Exporte les unités linéaires de base vers tools/data/units.tsv (utilisé par les outils C, Python, Kotlin).
'use strict';
const fs = require('fs'), path = require('path');
const { load, root } = require('./load.js');
const TS = load().TS, U = TS.Units;
const clean = s => String(s == null ? '' : s).replace(/[\t\r\n]+/g, ' ');
const rows = [['# id', 'symbole', 'noms|alias', 'facteur_SI', 'decalage', 'dimension', 'grandeur', 'prefixable', 'binaire']];
let n = 0;
Object.keys(U.base).forEach(id => {
  const u = U.get(id);
  if (u.toBase || !isFinite(u.factor)) return;
  rows.push([id, u.symbol, [u.name].concat(u.aliases || []).join('|'), u.factor.toPrecision(17).replace(/\.?0+(e|$)/, '$1'), String(u.offset || 0), u.dim.join(','), u.q, u.prefixable ? 1 : 0, u.binary ? 1 : 0].map(clean));
  n++;
});
const out = path.join(root, 'tools', 'data', 'units.tsv');
fs.writeFileSync(out, rows.map(r => r.join('\t')).join('\n') + '\n');
console.log(n + ' unités exportées →', path.relative(root, out));
