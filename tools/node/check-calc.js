'use strict';
const { load } = require('./load');
const ctx = load(); const TS = ctx.TS;
let bad = 0;
function t(expr, expected, tol, angle) {
  const st = { vars: {}, angle: angle || 'deg' };
  const r = TS.Calc.evaluate(expr, st);
  if (!r.ok) { if (expected === 'ERR') return; bad++; console.log('✗', expr, '→ erreur', r.error); return; }
  if (expected === 'ERR') { bad++; console.log('✗', expr, 'devait échouer, donne', r.value); return; }
  if (!(Math.abs(r.value - expected) <= (tol || 1e-9) * Math.max(1, Math.abs(expected)))) { bad++; console.log('✗', expr, '=', r.value, 'attendu', expected); }
}
t('1+2*3', 7); t('(1+2)*3', 9); t('2^3^2', 512); t('-2^2', -4); t('2^-2', 0.25);
t('2pi', 2 * Math.PI); t('3(4+1)', 15); t('sin(30)', 0.5, 1e-12); t('cos(60)', 0.5, 1e-12); t('tan(45)', 1, 1e-12);
t('sin(pi/2)', 1, 1e-12, 'rad'); t('asin(1)', 90, 1e-12); t('sqrt(16)', 4); t('√16', 4); t('5!', 120); t('ncr(5;2)', 10);
t('npr(5,2)', 20); t('max(1,5,3)', 5); t('max(1;5;3)', 5); t('1,5+1,5', 3); t('200+10%', 220); t('200-10%', 180); t('50%', 0.5);
t('7 mod 3', 1); t('-7 mod 3', 2); t('log(100)', 2); t('log(8;2)', 3); t('ln(e)', 1); t('gamma(5)', 24, 1e-10); t('fact(0.5)', 0.886226925452758, 1e-10);
t('1/0', 'ERR'); t('sqrt(-1)', 'ERR'); t('2+', 'ERR'); t('foo+1', 'ERR'); t('0x1F+1', 32); t('0b101', 5);
t('c', 299792458); t('1e3', 1000); t('2e-3*5', 0.01); t('sin 30', 0.5, 1e-12); t('mean(1;2;3;4)', 2.5); t('stdev(2;4;4;4;5;5;7;9)', 2.138089935299395, 1e-10);
t('erf(1)', 0.8427007929497149, 1e-9); t('pmt(0.05/12;360;200000)', -1073.6432460242797, 1e-9);
t('round(2.567;1)', 2.6); t('hypot(3;4)', 5); t('gcd(12;18)', 6); t('lcm(4;6)', 12);
// variables et unités
const st = { vars: {}, angle: 'deg' };
let r = TS.Calc.evaluate('x = 3', st); if (!r.ok || st.vars.x !== 3) { bad++; console.log('✗ affectation'); }
r = TS.Calc.evaluate('x^2 + ans', st); if (!r.ok || r.value !== 12) { bad++; console.log('✗ variables', r); }
const u = [['12 km → mi', 7.456454309], ['100 degC en degF', 212], ['5 mi to km', 8.04672], ['1 atm → psi', 14.695948775], ['2*3 m → cm', 600], ['km/h → m/s', 1 / 3.6], ['60 rpm → Hz', 1], ['72 °F → °C', 22.22222222]];
u.forEach(([e, v]) => { const x = TS.Calc.evaluate(e, { vars: {}, angle: 'deg' }); if (!x.ok || Math.abs(x.value - v) > 1e-6 * Math.max(1, v)) { bad++; console.log('✗', e, x); } });
const e2 = TS.Calc.evaluate('5 kg → m', { vars: {} }); if (e2.ok) { bad++; console.log('✗ dimension'); }
// bases & stats
const B = TS.Bases; if (B.toBase(B.parse('ff', 16), 2) !== '11111111' || B.toBase(B.parse('-255', 10), 16) !== '-ff') { bad++; console.log('✗ bases'); }
if (B.toBase(B.parse('18446744073709551615', 10), 16) !== 'ffffffffffffffff') { bad++; console.log('✗ bigint'); }
const S = TS.Stats.describe([2, 4, 4, 4, 5, 5, 7, 9]); if (S.mean !== 5 || S.sdP !== 2 || S.median !== 4.5) { bad++; console.log('✗ stats', S); }
console.log(bad ? bad + ' erreur(s)' : 'OK calculatrice');
process.exit(bad ? 1 : 0);
