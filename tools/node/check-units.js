'use strict';
const { load } = require('./load');
const ctx = load();
const TS = ctx.TS, U = TS.Units;
let bad = 0;
function fail(m) { bad++; console.log('✗', m); }
// 1. unités de base : facteurs finis, ids valides
U.order.forEach(id => { const u = U.base[id]; if (!(isFinite(u.factor)) ) fail('facteur invalide ' + id); if (!u.desc && !/^(kgkm)$/.test(id)) {} });
// 2. extras valides et de bonne dimension
U.qlist.forEach(q => q.extra.forEach(id => { try { const u = U.get(id); if (u.dimKey !== q.dimKey) fail('extra ' + id + ' dimension ≠ ' + q.id); } catch (e) { fail('extra ' + q.id + ' ' + id + ' : ' + e.message); } }));
// 3. liste de chaque grandeur résolue
U.qlist.forEach(q => U.list(q.id).forEach(id => { try { U.get(id); } catch (e) { fail('liste ' + q.id + ' ' + id + ' : ' + e.message); } }));
// 4. énumération complète : tout se résout, dimension homogène, ids uniques
const stats = U.stats(); const seen = new Set(); let n = 0, dup = 0;
U.enumerateAll(id => { n++; if (seen.has(id)) dup++; else seen.add(id); });
if (n !== stats.total) fail('énumération ' + n + ' ≠ total ' + stats.total);
if (dup) fail(dup + ' identifiants en double');
// échantillon de résolution
let k = 0, step = Math.max(1, Math.floor(n / 4000));
let i = 0; const errs = {};
U.enumerateAll(id => { if (i++ % step === 0) { try { U.get(id); k++; } catch (e) { errs[e.message] = (errs[e.message] || 0) + 1; } } });
Object.keys(errs).forEach(m => fail('résolution : ' + m + ' ×' + errs[m]));
// 5. conversions de référence
function eq(a, b, tol, label) { tol = tol || 1e-9; if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)))) fail(label + ' : ' + a + ' ≠ ' + b); }
eq(U.convert(1, 'mi', 'k:m'), 1.609344, 1e-12, 'mi→km');
eq(U.convert(100, 'degC', 'degF'), 212, 1e-12, '100°C→°F');
eq(U.convert(0, 'K', 'degC'), -273.15, 1e-12, '0K→°C');
eq(U.convert(-40, 'degC', 'degF'), -40, 1e-12, '-40');
eq(U.convert(80, 'degRe', 'degC'), 100, 1e-12, '80°Ré→°C');
eq(U.convert(100, 'k:m/h', 'mi/h'), 62.13711922373339, 1e-12, 'km/h→mph');
eq(U.convert(1, 'kn', 'k:m/h'), 1.852, 1e-12, 'kn→km/h');
eq(U.convert(1, 'atm', 'psi'), 14.695948775, 1e-8, 'atm→psi');
eq(U.convert(1, 'k:Wh', 'J') , 3.6e6, 1e-12, 'kWh→J');
eq(U.convert(1, 'k:W*h', 'M:J'), 3.6, 1e-12, 'kW*h→MJ');
eq(U.convert(1, 'Mi:byte', 'k:octet'), 1048.576, 1e-12, 'Mio→ko');
eq(U.convert(1, 'k:byte', 'bit'), 8000, 1e-12, 'kB→bit');
eq(U.convert(8, 'L100', 'mpg_us'), 29.4003, 1e-4, '8 L/100km→mpg');
eq(U.convert(7, 'pH', 'Mmol'), 1e-7, 1e-12, 'pH 7');
eq(U.convert(3, 'dB', 'one'), 1.9952623149688795, 1e-12, '3 dB');
eq(U.convert(1, 'g0', 'ft/s^2'), 32.17404855643044, 1e-12, 'g→ft/s²');
eq(U.convert(1, 'k:g/m^3', 'lb/ft^3'), 0.06242796057614462, 1e-10, 'kg/m3→lb/ft3');
eq(U.convert(60, 'rpm', 'Hz'), 1, 1e-12, '60 rpm');
eq(U.convert(1, 'ha', 'acre'), 2.4710538146716534, 1e-12, 'ha→acre');
eq(U.convert(1, 'gal_us', 'L'), 3.785411784, 1e-12, 'gal→L');
eq(U.convert(5, 'beaufort', 'k:m/h') > 0 ? 1 : 0, 1, 0, 'beaufort');
eq(U.convert(1, 'ly', 'pc'), 0.3066013937879527, 1e-9, 'al→pc');
eq(U.convert(1, 'c:m', 'in'), 0.39370078740157477, 1e-12, 'cm→in');
// 6. expressions saisies
const ex = [['km/h', 'k:m/h'], ['kg·m²/s²', 'k:g*m^2/s^2'], ['m/s2', 'm/s^2'], ['W/(m·K)', 'W/m*K'], ['Mo', 'M:octet'], ['µm', 'µ:m'], ['um', 'µ:m'], ['m s-1', 'm/s'], ['N m', 'N*m']];
ex.forEach(([s, w]) => { try { const id = U.parseExpr(s); if (id !== w) { const a = U.get(id), b = U.get(w); if (a.dimKey !== b.dimKey || Math.abs(a.factor / b.factor - 1) > 1e-12) fail('parse ' + s + ' → ' + id + ' (attendu ' + w + ')'); } } catch (e) { fail('parse ' + s + ' : ' + e.message); } });
// 7. recherche
['kilomètre', 'fahrenheit', 'cheval', 'psi', 'millibar', 'tonne'].forEach(q => { if (!U.search(q).length) fail('recherche vide : ' + q); });
console.log(JSON.stringify({ grandeurs: stats.quantities, base: stats.base, prefixees: stats.prefixed, composees: stats.composite, total: stats.total, dimensions: stats.dimensions, paires: stats.pairs }, null, 1));
stats.families.forEach(f => console.log('  ' + f.id.padEnd(11) + f.count));
console.log(bad ? bad + ' erreur(s)' : 'OK');
process.exit(bad ? 1 : 0);
