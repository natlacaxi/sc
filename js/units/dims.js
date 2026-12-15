/* Analyse dimensionnelle : vecteurs d'exposants sur 9 dimensions de base.
   L longueur · M masse · T temps · I courant · Th température · N quantité de matière
   J intensité lumineuse · A angle · B information (bit)                              */
(function () {
  'use strict';
  var TS = globalThis.TS;
  var BASES = ['L', 'M', 'T', 'I', 'Th', 'N', 'J', 'A', 'B'];
  var SYMB = ['L', 'M', 'T', 'I', 'Θ', 'N', 'J', '∠', 'bit'];

  function zero() { return [0, 0, 0, 0, 0, 0, 0, 0, 0]; }

  /** "L T-1" · "M L-1 T-2" · "L^2" · "" (sans dimension) */
  function parse(str) {
    var d = zero();
    str = (str || '').trim();
    if (!str) return d;
    str.split(/\s+/).forEach(function (tok) {
      var m = /^(Th|[LMTINJAB])(?:\^?(-?\d+))?$/.exec(tok);
      if (!m) throw new Error('Dimension invalide : « ' + tok + ' »');
      d[BASES.indexOf(m[1])] += m[2] == null ? 1 : parseInt(m[2], 10);
    });
    return d;
  }

  function key(d) { return d.join(','); }
  function add(a, b, s) { return a.map(function (x, i) { return x + (s || 1) * b[i]; }); }
  function scale(a, n) { return a.map(function (x) { return x * n; }); }
  function isZero(d) { return d.every(function (x) { return x === 0; }); }

  function toString(d) {
    var out = [];
    d.forEach(function (e, i) {
      if (!e) return;
      out.push(SYMB[i] + (e === 1 ? '' : TS.u.sup(e)));
    });
    return out.length ? out.join('·') : '1';
  }

  TS.Dim = {
    BASES: BASES, zero: zero, parse: parse, key: key, add: add, scale: scale,
    isZero: isZero, toString: toString,
    names: {}   // clé de dimension → noms de grandeurs (rempli par le registre)
  };
})();
