/* Conversion numérique entre deux unités de même dimension. */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, D = TS.Dim;

  function toBase(u, x) { return u.toBase ? u.toBase(x) : x * u.factor + u.offset; }
  function fromBase(u, b) { return u.fromBase ? u.fromBase(b) : (b - u.offset) / u.factor; }

  U.compatible = function (a, b) { return U.get(a).dimKey === U.get(b).dimKey; };

  U.convert = function (x, fromId, toId) {
    var a = U.get(fromId), b = U.get(toId);
    if (a.dimKey !== b.dimKey) {
      throw new Error('Dimensions incompatibles : ' + D.toString(a.dim) + ' ≠ ' + D.toString(b.dim));
    }
    var r;
    if (a.linear && b.linear) r = x * (a.factor / b.factor);
    else r = fromBase(b, toBase(a, x));
    return TS.u.sig(r, 14);
  };

  /** valeur exprimée dans l'unité SI cohérente */
  U.toSI = function (x, id) { return toBase(U.get(id), x); };

  /** explication pas à pas */
  U.explain = function (x, fromId, toId) {
    var a = U.get(fromId), b = U.get(toId), f = TS.fmt.number, steps = [];
    var y = U.convert(x, fromId, toId);
    if (a.linear && b.linear) {
      var ratio = a.factor / b.factor;
      steps.push('1 ' + a.symbol + ' = ' + f(TS.u.sig(ratio, 12), { digits: 12 }) + ' ' + b.symbol);
      steps.push(f(x, { digits: 12 }) + ' ' + a.symbol + ' × ' + f(TS.u.sig(ratio, 12), { digits: 12 }) + ' = ' + f(y, { digits: 12 }) + ' ' + b.symbol);
      steps.push('Via l\'unité SI (' + U.siSymbol(a.dim) + ') : ' + f(TS.u.sig(x * a.factor, 12), { digits: 12 }) + ' ' + U.siSymbol(a.dim));
    } else {
      steps.push('Conversion non proportionnelle : passage par l\'unité SI (' + U.siSymbol(a.dim) + ').');
      var s = toBase(a, x);
      steps.push(f(x, { digits: 12 }) + ' ' + a.symbol + ' → ' + f(TS.u.sig(s, 12), { digits: 12 }) + ' ' + U.siSymbol(a.dim));
      steps.push(f(TS.u.sig(s, 12), { digits: 12 }) + ' ' + U.siSymbol(a.dim) + ' → ' + f(y, { digits: 12 }) + ' ' + b.symbol);
    }
    return { value: y, steps: steps };
  };

  /** valeur équivalente dans les unités courantes de la grandeur */
  U.equivalents = function (x, fromId, qid, limit) {
    var a = U.get(fromId), q = U.quantities[qid || a.q], out = [];
    if (!q) return out;
    q.units.forEach(function (id) {
      var u = U.base[id];
      if (id === fromId || u.dimKey !== a.dimKey) return;
      if (limit && !u.common) return;
      try { out.push({ id: id, unit: u, value: U.convert(x, fromId, id) }); } catch (e) { /* ignore */ }
    });
    return out;
  };
})();
