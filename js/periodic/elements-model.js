/* Propriétés dérivées : position dans le tableau, bloc, configuration électronique, phase. */
(function () {
  'use strict';
  var TS = globalThis.TS, E = TS.Elements;

  E.categories = {
    alk: 'Métal alcalin', ae: 'Métal alcalino-terreux', tm: 'Métal de transition', ptm: 'Métal pauvre',
    md: 'Métalloïde', nm: 'Non-métal', hal: 'Halogène', ng: 'Gaz noble', lan: 'Lanthanide', act: 'Actinide'
  };

  var ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
  var CAP = { s: 2, p: 6, d: 10, f: 14 }, LORD = { s: 0, p: 1, d: 2, f: 3 };
  var EXC = {
    24: { '3d': 5, '4s': 1 }, 29: { '3d': 10, '4s': 1 }, 41: { '4d': 4, '5s': 1 }, 42: { '4d': 5, '5s': 1 },
    44: { '4d': 7, '5s': 1 }, 45: { '4d': 8, '5s': 1 }, 46: { '4d': 10, '5s': 0 }, 47: { '4d': 10, '5s': 1 },
    57: { '4f': 0, '5d': 1 }, 58: { '4f': 1, '5d': 1 }, 64: { '4f': 7, '5d': 1 }, 78: { '4f': 14, '5d': 9, '6s': 1 },
    79: { '5d': 10, '6s': 1 }, 89: { '5f': 0, '6d': 1 }, 90: { '5f': 0, '6d': 2 }, 91: { '5f': 2, '6d': 1 },
    92: { '5f': 3, '6d': 1 }, 93: { '5f': 4, '6d': 1 }, 96: { '5f': 7, '6d': 1 }, 103: { '5f': 14, '6d': 0, '7p': 1 }
  };
  var NOBLE = [86, 54, 36, 18, 10, 2];

  function fill(z, useExc) {
    var left = z, cfg = {}, i, sub, c;
    for (i = 0; i < ORDER.length && left > 0; i++) {
      sub = ORDER[i]; c = Math.min(CAP[sub[1]], left); cfg[sub] = c; left -= c;
    }
    if (useExc && EXC[z]) Object.keys(EXC[z]).forEach(function (k) { cfg[k] = EXC[z][k]; });
    return cfg;
  }
  function subSort(a, b) { return (a[0] - b[0]) || (LORD[a[1]] - LORD[b[1]]); }

  function position(z) {
    var p, g, f = null;
    if (z <= 2) { p = 1; g = z === 1 ? 1 : 18; }
    else if (z <= 10) { p = 2; g = z <= 4 ? z - 2 : z + 8; }
    else if (z <= 18) { p = 3; g = z <= 12 ? z - 10 : z; }
    else if (z <= 36) { p = 4; g = z - 18; }
    else if (z <= 54) { p = 5; g = z - 36; }
    else if (z <= 56) { p = 6; g = z - 54; }
    else if (z <= 70) { p = 6; f = z - 57; }
    else if (z <= 86) { p = 6; g = z - 68; }
    else if (z <= 88) { p = 7; g = z - 86; }
    else if (z <= 102) { p = 7; f = z - 89; }
    else { p = 7; g = z - 100; }
    if (f !== null) return { period: p, group: null, row: p + 3, col: f + 3, f: true };
    return { period: p, group: g, row: p, col: g, f: false };
  }

  function configOf(z) {
    var cfg = fill(z, true), core = null, i, base;
    for (i = 0; i < NOBLE.length; i++) if (NOBLE[i] < z) { core = NOBLE[i]; break; }
    var shown = Object.assign({}, cfg);
    if (core) { base = fill(core, false); Object.keys(base).forEach(function (k) { shown[k] = (shown[k] || 0) - base[k]; }); }
    var names = { 2: 'He', 10: 'Ne', 18: 'Ar', 36: 'Kr', 54: 'Xe', 86: 'Rn' };
    var parts = Object.keys(shown).filter(function (k) { return shown[k] > 0; })
      .sort(subSort).map(function (k) { return k + TS.u.sup(shown[k]); });
    var shells = {};
    Object.keys(cfg).forEach(function (k) { shells[k[0]] = (shells[k[0]] || 0) + cfg[k]; });
    var shellList = Object.keys(shells).sort().map(function (n) { return shells[n]; });
    var full = Object.keys(cfg).filter(function (k) { return cfg[k] > 0; }).sort(subSort).map(function (k) { return k + TS.u.sup(cfg[k]); });
    return {
      short: (core ? '[' + names[core] + '] ' : '') + parts.join(' '), full: full.join(' '), shells: shellList,
      outer: Object.keys(cfg).filter(function (k) { return cfg[k] > 0; }).sort(subSort)
    };
  }

  var computed = null;
  E.all = function () {
    if (computed) return computed;
    computed = E.rows.map(function (r) {
      var pos = position(r[0]), cf = configOf(r[0]);
      var block = r[0] === 2 ? 's' : pos.f ? 'f' : (pos.group <= 2 ? 's' : pos.group >= 13 ? 'p' : 'd');
      return {
        z: r[0], sym: r[1], name: r[2], mass: r[3], cat: r[4], melt: r[5], boil: r[6], density: r[7],
        en: r[8], ie: r[9], year: r[10], fact: r[11], period: pos.period, group: pos.group, row: pos.row, col: pos.col,
        block: block, config: cf.short, configFull: cf.full, shells: cf.shells,
        radioactive: r[0] === 43 || r[0] === 61 || r[0] >= 84,
        natural: r[0] <= 92 && r[0] !== 43 && r[0] !== 61
      };
    });
    return computed;
  };
  E.byZ = function (z) { return E.all()[z - 1]; };
  E.bySym = function (s) { return E.all().filter(function (e) { return e.sym === s; })[0]; };

  /** phase à la température T (kelvin) : 'solid' | 'liquid' | 'gas' | 'unknown' */
  E.phaseAt = function (e, T) {
    if (e.melt == null && e.boil == null) return 'unknown';
    if (e.melt != null && T < e.melt) return 'solid';
    if (e.boil != null && T >= e.boil) return 'gas';
    if (e.melt != null && e.boil != null) return 'liquid';
    return 'unknown';
  };

  E.search = function (q) {
    var n = TS.u.norm(q);
    if (!n) return [];
    var num = parseInt(n, 10);
    return E.all().filter(function (e) {
      return TS.u.norm(e.name).indexOf(n) >= 0 || TS.u.norm(e.sym) === n || e.z === num;
    });
  };
})();
