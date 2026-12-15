/* Registre des unités : grandeurs (quantités) + unités de base.
   Les unités préfixées et composées sont dérivées à la demande (voir compose.js). */
(function () {
  'use strict';
  var TS = globalThis.TS, D = TS.Dim, P = TS.Prefix;

  var DOMAINS = [
    ['geo', 'Espace & géométrie', '📐'],
    ['mat', 'Matière', '⚖️'],
    ['mec', 'Mécanique & temps', '⚙️'],
    ['therm', 'Chaleur', '🌡️'],
    ['elec', 'Électricité & magnétisme', '⚡'],
    ['lum', 'Lumière & son', '💡'],
    ['rad', 'Radioactivité', '☢️'],
    ['chim', 'Chimie', '🧪'],
    ['info', 'Informatique', '💾'],
    ['log', 'Rapports & échelles', '📊']
  ];

  var U = TS.Units = {
    domains: DOMAINS.map(function (d) { return { id: d[0], name: d[1], icon: d[2] }; }),
    quantities: {},     // id → grandeur
    qlist: [],          // grandeurs dans l'ordre de déclaration
    base: {},           // id → unité de base
    order: [],          // ids des unités de base dans l'ordre de déclaration
    byDim: {}           // clé de dimension → [id de grandeur…]
  };

  var FLAGS_P = /p(?:\[([^\]]*)\])?/;

  function makeUnit(q, row) {
    var names = String(row[1]).split('|');
    var flags = row[5] || '';
    var pm = FLAGS_P.exec(flags);
    var rest = flags.replace(FLAGS_P, '');
    var pins = [];
    if (pm && pm[1]) pins = pm[1].split(',').filter(Boolean);
    var nl = row[7] || null;
    var u = {
      id: row[0], name: names[0], aliases: names.slice(1), symbol: row[2],
      factor: row[3], offset: row[6] || 0, desc: row[4] || '',
      prefixable: !!pm, pins: pins, binary: rest.indexOf('b') >= 0,
      common: rest.indexOf('c') >= 0,
      toBase: nl ? nl[0] : null, fromBase: nl ? nl[1] : null,
      q: q.id, dim: q.dim, dimKey: q.dimKey, composite: false
    };
    u.linear = !u.toBase && !u.offset;
    return u;
  }

  /**
   * Déclare une grandeur.
   * spec : { name, dim, domain, si, desc, rows:[[id,noms,symbole,facteur,description,flags,décalage,[to,from]]], extra:[ids composés] }
   *  noms     : "mètre|meter|metre"  (le premier est affiché, les autres servent à la recherche)
   *  facteur  : valeur de l'unité exprimée en unité SI cohérente (kg, m, s, …)
   *  flags    : p = préfixes SI · p[k,c,m] = + préfixes épinglés · b = préfixes binaires · c = courante
   */
  U.quantity = function (id, spec) {
    if (U.quantities[id]) throw new Error('Grandeur en double : ' + id);
    var dim = D.parse(spec.dim || '');
    var q = {
      id: id, name: spec.name, dim: dim, dimKey: D.key(dim), domain: spec.domain,
      si: spec.si || '', desc: spec.desc || '', extra: spec.extra || [], alias: spec.alias || '',
      units: []
    };
    U.quantities[id] = q; U.qlist.push(q);
    (U.byDim[q.dimKey] = U.byDim[q.dimKey] || []).push(id);
    (spec.rows || []).forEach(function (row) {
      var u = makeUnit(q, row);
      if (U.base[u.id]) throw new Error('Unité en double : ' + u.id);
      if (/[\/*^:\s]/.test(u.id)) throw new Error('Identifiant invalide : ' + u.id);
      U.base[u.id] = u; U.order.push(u.id); q.units.push(u.id);
    });
    return q;
  };


  /** Ajoute des unités à une grandeur déjà déclarée : U.extend(id, rows, extra) */
  U.extend = function (id, rows, extra) {
    var q = U.quantities[id];
    if (!q) throw new Error('Grandeur inconnue : ' + id);
    (rows || []).forEach(function (row) {
      var u = makeUnit(q, row);
      if (U.base[u.id]) throw new Error('Unité en double : ' + u.id);
      if (/[\/*^:\s]/.test(u.id)) throw new Error('Identifiant invalide : ' + u.id);
      U.base[u.id] = u; U.order.push(u.id); q.units.push(u.id);
    });
    (extra || []).forEach(function (e) { q.extra.push(e); });
    return q;
  };

  /** noms de toutes les grandeurs ayant cette dimension */
  U.quantityNames = function (dimKey) {
    return (U.byDim[dimKey] || []).map(function (id) { return U.quantities[id].name; });
  };

  /** symbole SI cohérent pour une dimension */
  var SI_BASE = ['m', 'kg', 's', 'A', 'K', 'mol', 'cd', 'rad', 'bit'];
  U.siSymbol = function (dim) {
    var key = D.key(dim), list = U.byDim[key];
    if (list) for (var i = 0; i < list.length; i++) if (U.quantities[list[i]].si) return U.quantities[list[i]].si;
    var out = [];
    dim.forEach(function (e, i) { if (e) out.push(SI_BASE[i] + (e === 1 ? '' : TS.u.sup(e))); });
    return out.length ? out.join('·') : '1';
  };

  U.domainOf = function (id) { return U.domains.filter(function (d) { return d.id === id; })[0]; };
})();
