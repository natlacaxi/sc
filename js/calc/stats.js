/* Statistiques descriptives sur une liste de nombres. */
(function () {
  'use strict';
  var TS = globalThis.TS;

  function parseList(text) {
    var parts = String(text).replace(/ | /g, ' ').split(/[\s;]+/).filter(Boolean);
    var out = [], i, x;
    for (i = 0; i < parts.length; i++) {
      x = TS.fmt.parse(parts[i]);
      if (isNaN(x)) throw new Error('Valeur invalide : « ' + parts[i] + ' »');
      out.push(x);
    }
    return out;
  }
  function quantile(sorted, q) {
    var pos = (sorted.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
  }

  function describe(list) {
    var n = list.length;
    if (!n) throw new Error('Liste vide');
    var s = list.slice().sort(function (a, b) { return a - b; });
    var sum = list.reduce(function (t, x) { return t + x; }, 0), mean = sum / n;
    var ss = list.reduce(function (t, x) { return t + (x - mean) * (x - mean); }, 0);
    var counts = {}, best = 0, modes = [];
    list.forEach(function (x) { counts[x] = (counts[x] || 0) + 1; if (counts[x] > best) best = counts[x]; });
    Object.keys(counts).forEach(function (k) { if (counts[k] === best && best > 1) modes.push(Number(k)); });
    var geo = list.every(function (x) { return x > 0; }) ? Math.exp(list.reduce(function (t, x) { return t + Math.log(x); }, 0) / n) : NaN;
    return {
      n: n, sum: sum, mean: mean, median: quantile(s, 0.5), min: s[0], max: s[n - 1], range: s[n - 1] - s[0],
      q1: quantile(s, 0.25), q3: quantile(s, 0.75), modes: modes,
      varP: ss / n, sdP: Math.sqrt(ss / n), varS: n > 1 ? ss / (n - 1) : NaN, sdS: n > 1 ? Math.sqrt(ss / (n - 1)) : NaN,
      geometric: geo, harmonic: list.every(function (x) { return x > 0; }) ? n / list.reduce(function (t, x) { return t + 1 / x; }, 0) : NaN,
      rms: Math.sqrt(list.reduce(function (t, x) { return t + x * x; }, 0) / n),
      sem: n > 1 ? Math.sqrt(ss / (n - 1)) / Math.sqrt(n) : NaN
    };
  }

  /** régression linéaire y = a·x + b sur des paires */
  function linreg(xs, ys) {
    var n = xs.length, mx = xs.reduce(function (a, b) { return a + b; }, 0) / n, my = ys.reduce(function (a, b) { return a + b; }, 0) / n;
    var sxy = 0, sxx = 0, syy = 0, i;
    for (i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) * (xs[i] - mx); syy += (ys[i] - my) * (ys[i] - my); }
    var a = sxy / sxx;
    return { a: a, b: my - a * mx, r: sxy / Math.sqrt(sxx * syy) };
  }

  TS.Stats = { parseList: parseList, describe: describe, quantile: quantile, linreg: linreg };
})();
