'use strict';
const { load } = require('./load'); const TS = load().TS; let bad = 0;
const all = TS.Elements.all();
if (all.length !== 118) { bad++; console.log('✗ nombre', all.length); }
all.forEach((e, i) => { if (e.z !== i + 1) { bad++; console.log('✗ ordre', e.sym); } });
const seen = new Set(); all.forEach(e => { const k = e.row + ',' + e.col; if (seen.has(k)) { bad++; console.log('✗ case en double', e.sym, k); } seen.add(k); });
// configuration : total d'électrons = Z
all.forEach(e => { const n = e.configFull.split(' ').reduce((s, t) => s + parseInt(TS.u.unsup(t.slice(2)), 10), 0); if (n !== e.z) { bad++; console.log('✗ électrons', e.sym, n); } });
const cfg = { 1: '1s¹', 8: '[He] 2s² 2p⁴', 26: '[Ar] 3d⁶ 4s²', 29: '[Ar] 3d¹⁰ 4s¹', 47: '[Kr] 4d¹⁰ 5s¹', 79: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', 92: '[Rn] 5f³ 6d¹ 7s²', 46: '[Kr] 4d¹⁰', 118: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶' };
Object.keys(cfg).forEach(z => { if (all[z - 1].config !== cfg[z]) { bad++; console.log('✗ config', all[z - 1].sym, all[z - 1].config, '≠', cfg[z]); } });
const pos = { H: [1, 1], He: [1, 18], Li: [2, 1], Ne: [2, 18], Al: [3, 13], Fe: [4, 8], Kr: [4, 18], La: [9, 3], Lu: [6, 3], Th: [10, 4], Og: [7, 18], Lr: [7, 3] };
Object.keys(pos).forEach(s => { const e = TS.Elements.bySym(s); if (e.row !== pos[s][0] || e.col !== pos[s][1]) { bad++; console.log('✗ position', s, e.row, e.col); } });
if (TS.Elements.phaseAt(TS.Elements.bySym('Hg'), 293) !== 'liquid' || TS.Elements.phaseAt(TS.Elements.bySym('Br'), 293) !== 'liquid' || TS.Elements.phaseAt(TS.Elements.bySym('O'), 293) !== 'gas' || TS.Elements.phaseAt(TS.Elements.bySym('Fe'), 293) !== 'solid') { bad++; console.log('✗ phases'); }
const blocks = {}; all.forEach(e => blocks[e.block] = (blocks[e.block] || 0) + 1); console.log(JSON.stringify(blocks));
console.log(bad ? bad + ' erreur(s)' : 'OK éléments'); process.exit(bad ? 1 : 0);
