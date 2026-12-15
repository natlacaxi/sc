/* Lecture d'expressions d'unités saisies : "km/h", "kg·m²/s²", "W/(m·K)", "m s-2", "kilometre/heure"… */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, P = TS.Prefix;
  var symIndex = null, nameIndex = null;
  var prefBySym = null;

  function build() {
    symIndex = {}; nameIndex = {};
    var pass;
    for (pass = 0; pass < 2; pass++) {
      U.order.forEach(function (id) {
        var u = U.base[id];
        if ((pass === 0) !== u.common) return;           // communes d'abord
        if (!(u.symbol in symIndex)) symIndex[u.symbol] = id;
        var ns = u.symbol.replace(/\s+/g, '');
        if (ns !== u.symbol && !(ns in symIndex)) symIndex[ns] = id;
        [u.name].concat(u.aliases).forEach(function (n) {
          var k = TS.u.norm(n); if (k && !(k in nameIndex)) nameIndex[k] = id;
        });
      });
    }
    prefBySym = P.all.slice().sort(function (a, b) { return b.id.length - a.id.length; });
  }

  function okPrefix(p, u) { return p.kind === 'si' ? u.prefixable : u.binary; }

  /** symbole ou nom simple → identifiant d'unité (ou null) */
  function symToId(sym) {
    if (!symIndex) build();
    if (symIndex[sym]) return symIndex[sym];
    var i, p, rest, b;
    for (i = 0; i < prefBySym.length; i++) {
      p = prefBySym[i];
      if (sym.length > p.id.length && sym.indexOf(p.id) === 0) {
        rest = sym.slice(p.id.length); b = symIndex[rest];
        if (b && okPrefix(p, U.base[b])) return p.id + ':' + b;
      }
    }
    if (sym[0] === 'u' && sym.length > 1) { b = symIndex[sym.slice(1)]; if (b && U.base[b].prefixable) return 'µ:' + b; }
    var n = TS.u.norm(sym);
    if (nameIndex[n]) return nameIndex[n];
    for (i = 0; i < prefBySym.length; i++) {
      p = prefBySym[i];
      if (p.kind === 'si' && n.length > p.nameNorm.length && n.indexOf(p.nameNorm) === 0) {
        b = nameIndex[n.slice(p.nameNorm.length)];
        if (b && U.base[b].prefixable) return p.id + ':' + b;
      }
    }
    return null;
  }

  function tokenize(s) {
    s = String(s).replace(/[·⋅×∙•]/g, '*').replace(/÷/g, '/').replace(/\bpar\b/gi, '/');
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, function (m) { return '^' + TS.u.unsup(m); });
    var re = /\s*([()*\/]|\^\s*[-+]?\d+|[^\s()*\/^]+)/g, m, out = [];
    while ((m = re.exec(s)) !== null) out.push(m[1].replace(/\s+/g, ''));
    return out;
  }

  function parseGroup(tk, st, depth) {
    var items = [], inDen = false;
    while (st.i < tk.length) {
      var t = tk[st.i];
      if (t === ')') { if (depth > 0) { st.i++; return items; } throw new Error('Parenthèse fermante inattendue'); }
      if (t === '*') { st.i++; continue; }
      if (t === '/') { inDen = true; st.i++; continue; }
      var sign = inDen ? -1 : 1;
      if (t === '(') {
        st.i++;
        var sub = parseGroup(tk, st, depth + 1), ge = 1;
        if (tk[st.i] && tk[st.i][0] === '^') { ge = parseInt(tk[st.i].slice(1), 10); st.i++; }
        sub.forEach(function (x) { items.push({ id: x.id, exp: x.exp * sign * ge }); });
        continue;
      }
      if (t[0] === '^') throw new Error('Exposant mal placé');
      st.i++;
      var exp = 1;
      if (tk[st.i] && tk[st.i][0] === '^') { exp = parseInt(tk[st.i].slice(1), 10); st.i++; }
      var id = symToId(t);
      if (!id) {
        var m = /^(.+?)(-?\d)$/.exec(t);
        if (m && !/^\d/.test(m[1]) && !(tk[st.i] && tk[st.i][0] === '^')) { id = symToId(m[1]); exp = parseInt(m[2], 10); }
      }
      if (!id) throw new Error('Unité non reconnue : « ' + t + ' »');
      items.push({ id: id, exp: exp * sign });
    }
    if (depth > 0) throw new Error('Parenthèse non fermée');
    return items;
  }

  /** expression saisie → identifiant canonique d'unité (lève une Error si invalide) */
  U.parseExpr = function (str) {
    var tk = tokenize(str);
    if (!tk.length) throw new Error('Expression vide');
    var items = parseGroup(tk, { i: 0 }, 0), map = {}, order = [];
    items.forEach(function (x) {
      if (!(x.id in map)) { map[x.id] = 0; order.push(x.id); }
      map[x.id] += x.exp;
    });
    var num = [], den = [];
    order.forEach(function (id) {
      var e = map[id]; if (!e) return;
      var s = id + (Math.abs(e) > 1 ? '^' + Math.abs(e) : '');
      (e > 0 ? num : den).push(s);
    });
    if (!num.length && !den.length) throw new Error('Expression sans unité');
    var out = (num.length ? num.join('*') : '1') + (den.length ? '/' + den.join('*') : '');
    U.get(out);               // validation
    return out;
  };

  U.symbolToId = function (s) { return symToId(s); };
})();
