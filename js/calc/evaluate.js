/* Évaluation de haut niveau : affectations, conversions d'unités (« 12 km → mi »), historique. */
(function () {
  'use strict';
  var TS = globalThis.TS;

  var ARROW = /(\s*(?:→|->|=>)\s*|\s+(?:en|in|to|vers)\s+)/gi;

  function plain(v) {
    if (typeof v !== 'number' || !isFinite(v)) return v;
    return TS.u.sig(v, 15);
  }

  function tryUnitConversion(input, ctx) {
    var m, spots = [];
    ARROW.lastIndex = 0;
    while ((m = ARROW.exec(input))) spots.push({ i: m.index, len: m[0].length });
    for (var s = 0; s < spots.length; s++) {
      var left = input.slice(0, spots[s].i).trim(), right = input.slice(spots[s].i + spots[s].len).trim();
      if (!left || !right) continue;
      var toId;
      try { toId = TS.Units.parseExpr(right); } catch (e) { continue; }
      // cherche la coupure nombre | unité dans la partie gauche
      for (var i = 0; i <= left.length; i++) {
        var numPart = left.slice(0, i).trim(), unitPart = left.slice(i).trim();
        if (!unitPart) continue;
        var fromId;
        try { fromId = TS.Units.parseExpr(unitPart); } catch (e) { continue; }
        var x;
        if (!numPart) x = 1;
        else { try { x = TS.Parser.evaluate(numPart, ctx); } catch (e) { continue; } }
        if (typeof x !== 'number' || isNaN(x)) continue;
        if (!TS.Units.compatible(fromId, toId)) {
          throw new Error('Conversion impossible : ' + TS.Units.get(fromId).name + ' et ' + TS.Units.get(toId).name + ' n\'ont pas la même dimension');
        }
        var y = TS.Units.convert(x, fromId, toId);
        return { value: y, unit: toId, from: fromId, input: x };
      }
    }
    return null;
  }

  /**
   * Évalue une ligne. state = { vars, angle }.
   * Retourne { ok, value, unit?, kind, text, error? }
   */
  function evaluate(input, state) {
    state = state || { vars: {}, angle: 'deg' };
    state.vars = state.vars || {};
    var src = String(input || '').trim();
    if (!src) return { ok: false, error: '' };
    try {
      var conv = tryUnitConversion(src, state);
      if (conv) {
        state.vars.ans = conv.value;
        var u = TS.Units.get(conv.unit), f = TS.Units.get(conv.from);
        return { ok: true, kind: 'unit', value: conv.value, unit: conv.unit, from: conv.from, input: conv.input,
          text: TS.fmt.number(conv.value, fmtOpts()) + ' ' + u.symbol,
          detail: TS.fmt.number(conv.input, fmtOpts()) + ' ' + f.symbol + ' = ' + TS.fmt.number(conv.value, fmtOpts()) + ' ' + u.symbol };
      }
      var asg = /^([A-Za-z_Ͱ-Ͽ][A-Za-z0-9_Ͱ-Ͽ]*)\s*=(?!=)\s*(.+)$/.exec(src);
      var name = null, expr = src;
      if (asg) { name = asg[1]; expr = asg[2]; }
      var v = TS.Parser.evaluate(expr, state);
      if (typeof v !== 'number') throw new Error('Résultat invalide');
      if (isNaN(v)) throw new Error('Résultat non défini (hors du domaine réel)');
      v = plain(v);
      if (name) {
        if (TS.CalcFn.table[name.toLowerCase()]) throw new Error('« ' + name + ' » est une fonction');
        state.vars[name] = v;
      }
      state.vars.ans = v;
      return { ok: true, kind: name ? 'assign' : 'number', value: v, name: name, text: TS.fmt.number(v, fmtOpts()) };
    } catch (e) {
      return { ok: false, error: e.message, pos: e.pos };
    }
  }

  function fmtOpts() {
    return { digits: TS.settings.get('digits'), notation: TS.settings.get('notation') };
  }

  TS.Calc = { evaluate: evaluate, fmtOpts: fmtOpts };
})();
