/* Conversion de bases (2 à 36) avec grands entiers (BigInt) et complément à deux. */
(function () {
  'use strict';
  var TS = globalThis.TS;
  var DIG = '0123456789abcdefghijklmnopqrstuvwxyz';

  function parse(str, base) {
    var s = String(str).trim().toLowerCase().replace(/[\s_ ]/g, '');
    var neg = false;
    if (s[0] === '-') { neg = true; s = s.slice(1); } else if (s[0] === '+') s = s.slice(1);
    if (base === 16) s = s.replace(/^0x/, ''); else if (base === 2) s = s.replace(/^0b/, ''); else if (base === 8) s = s.replace(/^0o/, '');
    if (!s) throw new Error('Nombre vide');
    var b = BigInt(base), v = 0n, i, d;
    for (i = 0; i < s.length; i++) {
      d = DIG.indexOf(s[i]);
      if (d < 0 || d >= base) throw new Error('Chiffre « ' + s[i] + ' » invalide en base ' + base);
      v = v * b + BigInt(d);
    }
    return neg ? -v : v;
  }

  function toBase(v, base) {
    if (v === 0n) return '0';
    var neg = v < 0n; if (neg) v = -v;
    var b = BigInt(base), out = '';
    while (v > 0n) { out = DIG[Number(v % b)] + out; v /= b; }
    return (neg ? '-' : '') + out;
  }

  /** valeur en complément à deux sur `bits` bits (représentation binaire non signée) */
  function twos(v, bits) {
    var mod = 1n << BigInt(bits);
    var u = ((v % mod) + mod) % mod;
    return u;
  }
  function inRange(v, bits) {
    var half = 1n << BigInt(bits - 1);
    return v >= -half && v < (1n << BigInt(bits));
  }
  function group(s, n, sep) {
    var neg = s[0] === '-'; if (neg) s = s.slice(1);
    var pad = (n - s.length % n) % n; s = new Array(pad + 1).join('0') + s;
    return (neg ? '-' : '') + s.replace(new RegExp('(.{' + n + '})', 'g'), '$1' + sep).trim();
  }

  TS.Bases = { parse: parse, toBase: toBase, twos: twos, inRange: inRange, group: group, digits: DIG };
})();
