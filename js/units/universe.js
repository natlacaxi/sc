/* L'« univers » des unités : base + préfixées + familles composées, énumération et statistiques. */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, D = TS.Dim, P = TS.Prefix;
  var atomCache = {}, statsCache = null;

  U.families = [];     // rempli par families.js
  U.family = function (id, name, num, den) { U.families.push({ id: id, name: name, num: num, den: den || [] }); };

  /** atomes (identifiants) d'un ensemble de grandeurs : unités linéaires + variantes préfixées */
  function atomsOf(qids) {
    var key = qids.join('+');
    if (atomCache[key]) return atomCache[key];
    var out = [];
    qids.forEach(function (qid) {
      var q = U.quantities[qid];
      if (!q) throw new Error('Grandeur inconnue dans une famille : ' + qid);
      q.units.forEach(function (id) {
        var u = U.base[id];
        if (!u.linear) return;
        out.push(id);
        if (u.prefixable) P.SI.forEach(function (p) { out.push(p.id + ':' + id); });
        if (u.binary) P.BIN.forEach(function (p) { out.push(p.id + ':' + id); });
      });
    });
    atomCache[key] = out;
    return out;
  }
  U.atomsOf = atomsOf;

  function parts(f) {
    return f.num.map(function (p) { return { side: 0, q: p[0], pow: p[1] || 1 }; })
      .concat(f.den.map(function (p) { return { side: 1, q: p[0], pow: p[1] || 1 }; }));
  }

  function famDim(f) {
    var dim = D.zero();
    parts(f).forEach(function (p) {
      var q = U.quantities[p.q[0]];
      dim = D.add(dim, q.dim, (p.side ? -1 : 1) * p.pow);
    });
    return dim;
  }

  function famSize(f) {
    return parts(f).reduce(function (n, p) { return n * atomsOf(p.q).length; }, 1);
  }

  /** énumère tous les identifiants d'une famille (cb(id)) */
  U.enumerateFamily = function (f, cb) {
    var ps = parts(f), lists = ps.map(function (p) { return atomsOf(p.q); });
    var idx = ps.map(function () { return 0; });
    var nNum = f.num.length;
    var total = famSize(f), k, j, i;
    for (k = 0; k < total; k++) {
      var num = [], den = [];
      for (j = 0; j < ps.length; j++) {
        var s = lists[j][idx[j]] + (ps[j].pow > 1 ? '^' + ps[j].pow : '');
        (j < nNum ? num : den).push(s);
      }
      cb((num.length ? num.join('*') : '1') + (den.length ? '/' + den.join('*') : ''));
      for (i = ps.length - 1; i >= 0; i--) {
        if (++idx[i] < lists[i].length) break;
        idx[i] = 0;
      }
    }
  };

  U.enumerateAll = function (cb) {
    U.order.forEach(function (id) {
      cb(id);
      var u = U.base[id];
      if (u.prefixable) P.SI.forEach(function (p) { cb(p.id + ':' + id); });
      if (u.binary) P.BIN.forEach(function (p) { cb(p.id + ':' + id); });
    });
    U.families.forEach(function (f) { U.enumerateFamily(f, cb); });
  };

  /** statistiques de l'univers (calculées sans tout énumérer) */
  U.stats = function () {
    if (statsCache) return statsCache;
    var base = U.order.length, prefixed = 0, composite = 0, byDim = {}, fams = [];
    U.order.forEach(function (id) {
      var u = U.base[id], n = 1;
      if (u.prefixable) n += P.SI.length;
      if (u.binary) n += P.BIN.length;
      prefixed += n - 1;
      byDim[u.dimKey] = (byDim[u.dimKey] || 0) + n;
    });
    U.families.forEach(function (f) {
      var n = famSize(f), key = D.key(famDim(f));
      composite += n; byDim[key] = (byDim[key] || 0) + n;
      fams.push({ id: f.id, name: f.name, count: n });
    });
    var pairs = 0;
    Object.keys(byDim).forEach(function (k) { pairs += byDim[k] * (byDim[k] - 1); });
    statsCache = {
      quantities: U.qlist.length, base: base, prefixed: prefixed, composite: composite,
      total: base + prefixed + composite, pairs: pairs, dimensions: Object.keys(byDim).length,
      families: fams, byDim: byDim
    };
    return statsCache;
  };
})();
