/* Bibliothèque de fonctions mathématiques de la calculatrice. */
(function () {
  'use strict';
  var TS = globalThis.TS;

  var G = 7, GC = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];

  function gamma(z) {
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1;
    var x = GC[0], t = z + G + 0.5, i;
    for (i = 1; i < G + 2; i++) x += GC[i] / (z + i);
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  }
  function fact(n) {
    if (n < 0 || n !== Math.floor(n)) { if (n < 0 && n === Math.floor(n)) return NaN; return gamma(n + 1); }
    if (n > 170) return Infinity;
    var r = 1, i; for (i = 2; i <= n; i++) r *= i; return r;
  }
  function erf(x) {
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    // raffinement par série pour |x| < 3
    if (x < 3) {
      var sum = x, term = x, n = 0;
      while (Math.abs(term) > 1e-17 * Math.abs(sum) && n < 200) { n++; term *= -x * x / n; sum += term / (2 * n + 1); }
      y = 2 / Math.sqrt(Math.PI) * sum;
    }
    return s * y;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
  function nCr(n, r) {
    if (r < 0 || r > n || n !== Math.floor(n) || r !== Math.floor(r)) return NaN;
    r = Math.min(r, n - r); var x = 1, i;
    for (i = 1; i <= r; i++) x = x * (n - r + i) / i;
    return Math.round(x);
  }
  function nPr(n, r) {
    if (r < 0 || r > n || n !== Math.floor(n) || r !== Math.floor(r)) return NaN;
    var x = 1, i; for (i = 0; i < r; i++) x *= (n - i); return x;
  }
  function flat(args) {
    var out = []; args.forEach(function (a) { if (Array.isArray(a)) out = out.concat(a); else out.push(a); }); return out;
  }
  function mean(a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; }
  function variance(a, sample) {
    var m = mean(a), s = a.reduce(function (t, x) { return t + (x - m) * (x - m); }, 0);
    return s / (a.length - (sample ? 1 : 0));
  }
  function median(a) {
    var b = a.slice().sort(function (x, y) { return x - y; }), n = b.length;
    return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2;
  }
  function toI(x) { return Math.trunc(x); }
  function pmt(rate, n, pv, fv) {
    fv = fv || 0;
    if (rate === 0) return -(pv + fv) / n;
    var f = Math.pow(1 + rate, n);
    return -(rate * (pv * f + fv)) / (f - 1);
  }

  /** angle(x) convertit selon le mode : 'deg' | 'rad' | 'grad' vers radians (et inversement) */
  function toRad(x, m) { return m === 'deg' ? x * Math.PI / 180 : m === 'grad' ? x * Math.PI / 200 : x; }
  function fromRad(x, m) { return m === 'deg' ? x * 180 / Math.PI : m === 'grad' ? x * 200 / Math.PI : x; }

  // chaque fonction reçoit (args, ctx) ; ctx.angle = mode angulaire
  var F = {
    sin: function (a, c) { var x = toRad(a[0], c.angle); return Math.abs(Math.sin(x)) < 1e-16 ? 0 : Math.sin(x); },
    cos: function (a, c) { var x = toRad(a[0], c.angle); return Math.abs(Math.cos(x)) < 1e-16 ? 0 : Math.cos(x); },
    tan: function (a, c) { var x = toRad(a[0], c.angle); return Math.abs(Math.tan(x)) < 1e-16 ? 0 : Math.tan(x); },
    asin: function (a, c) { return fromRad(Math.asin(a[0]), c.angle); },
    acos: function (a, c) { return fromRad(Math.acos(a[0]), c.angle); },
    atan: function (a, c) { return fromRad(Math.atan(a[0]), c.angle); },
    atan2: function (a, c) { return fromRad(Math.atan2(a[0], a[1]), c.angle); },
    sinh: function (a) { return Math.sinh(a[0]); }, cosh: function (a) { return Math.cosh(a[0]); }, tanh: function (a) { return Math.tanh(a[0]); },
    asinh: function (a) { return Math.asinh(a[0]); }, acosh: function (a) { return Math.acosh(a[0]); }, atanh: function (a) { return Math.atanh(a[0]); },
    sec: function (a, c) { return 1 / Math.cos(toRad(a[0], c.angle)); },
    csc: function (a, c) { return 1 / Math.sin(toRad(a[0], c.angle)); },
    cot: function (a, c) { return 1 / Math.tan(toRad(a[0], c.angle)); },
    deg: function (a) { return a[0] * 180 / Math.PI; },
    rad: function (a) { return a[0] * Math.PI / 180; },
    ln: function (a) { return Math.log(a[0]); },
    log: function (a) { return a.length > 1 ? Math.log(a[0]) / Math.log(a[1]) : Math.log10(a[0]); },
    log10: function (a) { return Math.log10(a[0]); },
    log2: function (a) { return Math.log2(a[0]); },
    exp: function (a) { return Math.exp(a[0]); },
    expm1: function (a) { return Math.expm1(a[0]); },
    ln1p: function (a) { return Math.log1p(a[0]); },
    sqrt: function (a) { return Math.sqrt(a[0]); },
    cbrt: function (a) { return Math.cbrt(a[0]); },
    root: function (a) { var n = a[1]; return a[0] < 0 && n % 2 !== 0 ? -Math.pow(-a[0], 1 / n) : Math.pow(a[0], 1 / n); },
    pow: function (a) { return Math.pow(a[0], a[1]); },
    abs: function (a) { return Math.abs(a[0]); },
    sign: function (a) { return Math.sign(a[0]); },
    floor: function (a) { return Math.floor(a[0]); },
    ceil: function (a) { return Math.ceil(a[0]); },
    trunc: function (a) { return Math.trunc(a[0]); },
    frac: function (a) { return a[0] - Math.trunc(a[0]); },
    round: function (a) { var p = Math.pow(10, a[1] || 0); return Math.round(a[0] * p) / p; },
    mod: function (a) { return ((a[0] % a[1]) + a[1]) % a[1]; },
    hypot: function (a) { return Math.hypot.apply(null, a); },
    fact: function (a) { return fact(a[0]); },
    gamma: function (a) { return gamma(a[0]); },
    erf: function (a) { return erf(a[0]); },
    erfc: function (a) { return 1 - erf(a[0]); },
    ncr: function (a) { return nCr(a[0], a[1]); },
    npr: function (a) { return nPr(a[0], a[1]); },
    gcd: function (a) { return flat(a).reduce(gcd); },
    lcm: function (a) { return flat(a).reduce(function (x, y) { return Math.abs(x * y) / gcd(x, y); }); },
    min: function (a) { return Math.min.apply(null, flat(a)); },
    max: function (a) { return Math.max.apply(null, flat(a)); },
    sum: function (a) { return flat(a).reduce(function (s, x) { return s + x; }, 0); },
    prod: function (a) { return flat(a).reduce(function (s, x) { return s * x; }, 1); },
    mean: function (a) { return mean(flat(a)); },
    avg: function (a) { return mean(flat(a)); },
    median: function (a) { return median(flat(a)); },
    var: function (a) { return variance(flat(a), true); },
    varp: function (a) { return variance(flat(a), false); },
    stdev: function (a) { return Math.sqrt(variance(flat(a), true)); },
    stdevp: function (a) { return Math.sqrt(variance(flat(a), false)); },
    rand: function () { return Math.random(); },
    randint: function (a) { var lo = Math.ceil(a[0]), hi = Math.floor(a[1]); return lo + Math.floor(Math.random() * (hi - lo + 1)); },
    // bit à bit (entiers 32 bits signés)
    and: function (a) { return toI(a[0]) & toI(a[1]); },
    or: function (a) { return toI(a[0]) | toI(a[1]); },
    xor: function (a) { return toI(a[0]) ^ toI(a[1]); },
    not: function (a) { return ~toI(a[0]); },
    shl: function (a) { return toI(a[0]) << toI(a[1]); },
    shr: function (a) { return toI(a[0]) >> toI(a[1]); },
    // finance
    pmt: function (a) { return pmt(a[0], a[1], a[2], a[3]); },
    fv: function (a) { var r = a[0], n = a[1], p = a[2] || 0, pv = a[3] || 0; return r === 0 ? -(pv + p * n) : -(pv * Math.pow(1 + r, n) + p * (Math.pow(1 + r, n) - 1) / r); },
    pv: function (a) { var r = a[0], n = a[1], p = a[2] || 0; return r === 0 ? -p * n : -p * (1 - Math.pow(1 + r, -n)) / r; },
    pct: function (a) { return (a[1] - a[0]) / a[0] * 100; },
    // conversion d'unités : conv(valeur; "km"; "mi") est géré par le parseur (texte) — voir evaluate.js
    cel2fah: function (a) { return a[0] * 9 / 5 + 32; }
  };

  TS.CalcFn = { table: F, gamma: gamma, fact: fact, erf: erf, gcd: gcd, nCr: nCr, nPr: nPr, mean: mean, median: median, variance: variance };
})();
