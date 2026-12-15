/* Résolution d'un identifiant d'unité (de base, préfixée ou composée).
   Grammaire :  id := termes ['/' termes]      termes := atome ('*' atome)*
                atome := [préfixe ':'] base ['^' n]
   Exemples : m · k:m · k:m/h · N*m · k:g/m^3 · W*h · 1/s                  */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, D = TS.Dim, P = TS.Prefix;
  var cache = {};

  function parseAtom(tok) {
    var n = 1, i = tok.indexOf('^');
    if (i >= 0) { n = parseInt(tok.slice(i + 1), 10); tok = tok.slice(0, i); if (!(n >= 1 && n <= 9)) throw new Error('Exposant invalide'); }
    var pref = null, c = tok.indexOf(':');
    if (c >= 0) {
      pref = P.byId[tok.slice(0, c)]; tok = tok.slice(c + 1);
      if (!pref) throw new Error('Préfixe inconnu');
    }
    var u = U.base[tok];
    if (!u) throw new Error('Unité inconnue : ' + tok);
    if (pref) {
      if (pref.kind === 'si' && !u.prefixable) throw new Error('« ' + u.name + ' » n\'accepte pas de préfixe SI');
      if (pref.kind === 'bin' && !u.binary) throw new Error('« ' + u.name + ' » n\'accepte pas de préfixe binaire');
    }
    return { u: u, pref: pref, n: n };
  }

  function atomName(a, den) {
    var nm = (a.pref ? a.pref.name : '') + a.u.name;
    if (a.n === 2) return nm + (den ? ' au carré' : ' carré');
    if (a.n === 3) return nm + (den ? ' au cube' : ' cube');
    if (a.n > 3) return nm + ' puissance ' + a.n;
    return nm;
  }
  function atomSym(a, neg) {
    var e = neg ? -a.n : a.n;
    return (a.pref ? a.pref.id : '') + a.u.symbol + (e === 1 ? '' : TS.u.sup(e));
  }
  function atomFactor(a) { return Math.pow(a.u.factor * (a.pref ? a.pref.mult : 1), a.n); }

  function build(id) {
    var halves = id.split('/');
    if (halves.length > 2) throw new Error('Une seule barre de fraction est permise');
    var numTok = halves[0] === '1' || halves[0] === '' ? [] : halves[0].split('*');
    var denTok = halves[1] ? halves[1].split('*') : [];
    var num = numTok.map(parseAtom), den = denTok.map(parseAtom);
    var all = num.concat(den);

    // unité simple (un seul atome, exposant 1, sans dénominateur)
    if (num.length === 1 && !den.length && num[0].n === 1) {
      var a = num[0], b = a.u;
      if (!a.pref) return b;
      if (!b.linear) throw new Error('« ' + b.name + ' » n\'accepte pas de préfixe');
      var m = a.pref.mult;
      return {
        id: id, name: a.pref.name + b.name, aliases: b.aliases.map(function (x) { return a.pref.name + x; }),
        symbol: a.pref.id + b.symbol, factor: b.factor * m, offset: 0, desc: '',
        prefixable: false, pins: [], binary: false, common: false,
        toBase: null, fromBase: null, linear: true,
        q: b.q, dim: b.dim, dimKey: b.dimKey, composite: false, prefix: a.pref, parent: b
      };
    }
    all.forEach(function (x) {
      if (!x.u.linear) throw new Error('« ' + x.u.name + ' » ne peut pas entrer dans une unité composée');
    });

    var dim = D.zero(), factor = 1;
    num.forEach(function (x) { dim = D.add(dim, x.u.dim, x.n); factor *= atomFactor(x); });
    den.forEach(function (x) { dim = D.add(dim, x.u.dim, -x.n); factor /= atomFactor(x); });

    var name = num.length ? num.map(function (x) { return atomName(x, false); }).join('-') : 'un';
    if (den.length) name += (num.length ? ' par ' : ' par ') + den.map(function (x) { return atomName(x, true); }).join('-');
    var sym;
    if (!num.length) sym = den.map(function (x) { return atomSym(x, true); }).join('·');
    else {
      sym = num.map(function (x) { return atomSym(x, false); }).join('·');
      if (den.length) {
        var ds = den.map(function (x) { return atomSym(x, false); });
        sym += '/' + (ds.length > 1 ? '(' + ds.join('·') + ')' : ds[0]);
      }
    }
    var key = D.key(dim), qs = U.byDim[key];
    return {
      id: id, name: name, aliases: [], symbol: sym, factor: factor, offset: 0, desc: '',
      prefixable: false, pins: [], binary: false, common: false, toBase: null, fromBase: null, linear: true,
      q: qs ? qs[0] : null, dim: dim, dimKey: key, composite: true
    };
  }

  /** résout un identifiant en objet unité (mis en cache) ; lève une Error si invalide */
  U.get = function (id) {
    var u = cache[id];
    if (u) return u;
    u = build(id);
    cache[id] = u;
    return u;
  };
  U.has = function (id) { try { U.get(id); return true; } catch (e) { return false; } };

  /** identifiant préfixé */
  U.withPrefix = function (prefId, baseId) { return prefId + ':' + baseId; };

  /** explication complète d'une unité (objet prêt à afficher) */
  U.describe = function (id) {
    var u = U.get(id), lines = [], si = U.siSymbol(u.dim);
    var qnames = U.quantityNames(u.dimKey);
    var base = u.parent || u;
    var text = '';
    if (u.prefix) {
      var p = u.prefix;
      text = p.name[0].toUpperCase() + p.name.slice(1) + ' (' + p.id + ') = ' +
        (p.kind === 'si' ? '10' + TS.u.sup(p.exp) + ' (' + p.words + ')' : '2' + TS.u.sup(p.exp) + ' = ' + TS.fmt.number(p.mult, { digits: 20, notation: 'fixed' })) +
        '. 1 ' + u.name + ' = ' + TS.fmt.number(p.mult, { digits: 15 }) + ' ' + base.name + '. ' + (base.desc || '');
    } else if (u.composite) {
      text = 'Unité composée : ' + u.name + '. Elle exprime une grandeur de dimension ' + D.toString(u.dim) +
        (qnames.length ? ' (' + qnames.join(', ').toLowerCase() + ')' : '') + '.';
    } else {
      text = u.desc;
    }
    if (u.linear && !u.offset && isFinite(u.factor)) {
      lines.push('1 ' + u.symbol + ' = ' + TS.fmt.number(u.factor, { digits: 12 }) + ' ' + si);
    } else if (u.offset) {
      lines.push('x ' + u.symbol + ' = (x × ' + TS.fmt.number(u.factor, { digits: 10 }) + ' + ' + TS.fmt.number(u.offset, { digits: 10 }) + ') ' + si);
    }
    return {
      id: id, name: u.name, symbol: u.symbol, aliases: u.aliases || [], text: text,
      quantity: qnames.join(' · '), dimension: D.toString(u.dim), si: si,
      relation: lines, composite: !!u.composite, prefixed: !!u.prefix
    };
  };
})();
