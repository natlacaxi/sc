/* Recherche d'unités (base + préfixées) et listes par grandeur. */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, P = TS.Prefix;
  var index = null;

  function entry(id, name, aliases, symbol, q, common, prefixed) {
    return {
      id: id, nm: TS.u.norm(name + ' ' + aliases.join(' ')), name: TS.u.norm(name),
      sy: TS.u.norm(symbol), sym: symbol, q: q, qn: TS.u.norm(U.quantities[q] ? U.quantities[q].name : ''),
      c: common, pre: prefixed
    };
  }

  function build() {
    index = [];
    U.order.forEach(function (id) {
      var u = U.base[id];
      index.push(entry(id, u.name, u.aliases, u.symbol, u.q, u.common, false));
    });
    U.order.forEach(function (id) {
      var u = U.base[id];
      if (u.prefixable) P.SI.forEach(function (p) {
        index.push(entry(p.id + ':' + id, p.name + u.name, u.aliases.map(function (a) { return p.name + a; }), p.id + u.symbol, u.q, false, true));
      });
      if (u.binary) P.BIN.forEach(function (p) {
        index.push(entry(p.id + ':' + id, p.name + u.name, u.aliases.map(function (a) { return p.name + a; }), p.id + u.symbol, u.q, false, true));
      });
    });
  }

  function score(e, toks, q) {
    var s = 0, i, t;
    if (e.sy === q) s += 120;
    if (e.name === q) s += 110;
    for (i = 0; i < toks.length; i++) {
      t = toks[i];
      if (e.nm.indexOf(t) >= 0 || e.sy.indexOf(t) >= 0 || e.qn.indexOf(t) >= 0) {
        if (e.name.indexOf(t) === 0 || e.sy.indexOf(t) === 0) s += 40;
        else if (e.nm.indexOf(t) === 0) s += 30;
        else if (e.nm.indexOf(' ' + t) >= 0) s += 25;
        else s += 12;
      } else return 0;
    }
    return s + (e.c ? 10 : 0) + (e.pre ? 0 : 5);
  }

  /**
   * U.search("kilo", { qid, dimKey, limit })  → [{ id, unit, score }]
   */
  U.search = function (query, opts) {
    opts = opts || {};
    var q = TS.u.norm(query), limit = opts.limit || 40, out = [];
    if (!q) return out;
    if (!index) build();
    var toks = q.split(' ');
    var i, e, s, seen = {};
    // expression typée (km/h, kg·m²/s²…)
    try {
      var xid = U.parseExpr(query);
      var xu = U.get(xid);
      if (!opts.dimKey || xu.dimKey === opts.dimKey) { out.push({ id: xid, unit: xu, score: 1000, typed: true }); seen[xid] = 1; }
    } catch (err) { /* pas une expression */ }
    var hits = [];
    for (i = 0; i < index.length; i++) {
      e = index[i];
      if (opts.qid && e.q !== opts.qid) continue;
      if (opts.dimKey && U.quantities[e.q].dimKey !== opts.dimKey) continue;
      s = score(e, toks, q);
      if (s) hits.push([s, e]);
    }
    hits.sort(function (a, b) { return b[0] - a[0]; });
    for (i = 0; i < hits.length && out.length < limit; i++) {
      if (seen[hits[i][1].id]) continue;
      out.push({ id: hits[i][1].id, unit: U.get(hits[i][1].id), score: hits[i][0] });
    }
    return out;
  };

  /** liste ordonnée des identifiants affichés pour une grandeur */
  U.list = function (qid) {
    var q = U.quantities[qid], out = [], rest = [];
    if (!q) return out;
    q.units.forEach(function (id) {
      var u = U.base[id];
      if (u.common) {
        out.push(id);
        u.pins.forEach(function (p) { out.push(p + ':' + id); });
      } else rest.push(id);
    });
    q.extra.forEach(function (id) { out.push(id); });
    rest.forEach(function (id) {
      out.push(id);
      U.base[id].pins.forEach(function (p) { out.push(p + ':' + id); });
    });
    return out;
  };

  /** toutes les grandeurs de même dimension (pour les conversions croisées) */
  U.sameDim = function (qid) {
    var q = U.quantities[qid];
    return (U.byDim[q.dimKey] || []).map(function (id) { return U.quantities[id]; });
  };
})();
