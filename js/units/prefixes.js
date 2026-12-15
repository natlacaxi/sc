/* Préfixes SI (décimaux, de quetta à quecto) et binaires (CEI). */
(function () {
  'use strict';
  var TS = globalThis.TS;

  // [symbole, nom, exposant, lecture en français (échelle longue)]
  var SI_ROWS = [
    ['Q', 'quetta', 30, 'un quintillion'], ['R', 'ronna', 27, 'un quadrilliard'],
    ['Y', 'yotta', 24, 'un quadrillion'], ['Z', 'zetta', 21, 'un trilliard'],
    ['E', 'exa', 18, 'un trillion'], ['P', 'péta', 15, 'un billiard'],
    ['T', 'téra', 12, 'un billion'], ['G', 'giga', 9, 'un milliard'],
    ['M', 'méga', 6, 'un million'], ['k', 'kilo', 3, 'mille'],
    ['h', 'hecto', 2, 'cent'], ['da', 'déca', 1, 'dix'],
    ['d', 'déci', -1, 'un dixième'], ['c', 'centi', -2, 'un centième'],
    ['m', 'milli', -3, 'un millième'], ['µ', 'micro', -6, 'un millionième'],
    ['n', 'nano', -9, 'un milliardième'], ['p', 'pico', -12, 'un billionième'],
    ['f', 'femto', -15, 'un billiardième'], ['a', 'atto', -18, 'un trillionième'],
    ['z', 'zepto', -21, 'un trilliardième'], ['y', 'yocto', -24, 'un quadrillionième'],
    ['r', 'ronto', -27, 'un quadrilliardième'], ['q', 'quecto', -30, 'un quintillionième']
  ];
  var BIN_ROWS = [
    ['Ki', 'kibi', 10], ['Mi', 'mébi', 20], ['Gi', 'gibi', 30], ['Ti', 'tébi', 40],
    ['Pi', 'pébi', 50], ['Ei', 'exbi', 60], ['Zi', 'zébi', 70], ['Yi', 'yobi', 80]
  ];

  var SI = SI_ROWS.map(function (r) {
    return { id: r[0], name: r[1], exp: r[2], words: r[3], kind: 'si', mult: Number('1e' + r[2]) };
  });
  var BIN = BIN_ROWS.map(function (r) {
    return { id: r[0], name: r[1], exp: r[2], kind: 'bin', mult: Math.pow(2, r[2]) };
  });
  var all = SI.concat(BIN);
  var byId = {};
  all.forEach(function (p) { p.nameNorm = TS.u.norm(p.name); byId[p.id] = p; });
  byId['u'] = byId['µ'];       // alias ASCII
  byId['μ'] = byId['µ'];       // mu grec

  TS.Prefix = { SI: SI, BIN: BIN, all: all, byId: byId };
})();
