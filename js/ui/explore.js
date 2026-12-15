/* Écran « Explorer » : catalogue des unités par grandeur, avec explications. */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, ui = TS.ui, h = ui.h;

  function n(x) { return TS.fmt.number(x, { digits: 12, notation: 'auto' }); }

  ui.register('explorer', function (root) {
    var st = { qid: TS.store.get('explore.q', 'length'), pref: false, q: '' };
    if (!U.quantities[st.qid]) st.qid = 'length';
    var S = U.stats();

    var qsel = h('select', { 'aria-label': 'Grandeur' });
    U.domains.forEach(function (d) {
      var g = h('optgroup', { label: d.icon + '  ' + d.name });
      U.qlist.filter(function (q) { return q.domain === d.id; }).forEach(function (q) { g.appendChild(h('option', { value: q.id, text: q.name, selected: q.id === st.qid })); });
      qsel.appendChild(g);
    });
    var search = h('input.search', { type: 'search', placeholder: 'Chercher dans tout le catalogue (psi, cheval, µm…)', 'aria-label': 'Chercher dans le catalogue', autocomplete: 'off' });
    var prefBox = h('input', { type: 'checkbox', id: 'ex-pref' });
    var head = h('div.qhead'), body = h('div.exbody');

    function tile(v, l) { return h('div.stat', h('b', { text: v }), h('span', { text: l })); }
    var fam = h('details.card.fam', h('summary', { text: 'Familles d’unités composées (' + S.families.length + ')' }),
      h('p.hint', { text: 'Chaque famille combine des unités (et leurs préfixes) : par exemple vitesse = longueur ÷ temps. Toute combinaison valide est convertible.' }),
      h('ul.famlist', S.families.map(function (f) { return h('li', h('span', { text: f.name }), h('b', { text: TS.fmt.number(f.count, { digits: 12, notation: 'fixed' }).replace(/,.*$/, '') })); })));

    root.appendChild(h('div.wrap',
      h('div.view-head', h('h1', { text: 'Explorer les unités' }), h('p.sub', { text: 'Le catalogue complet, expliqué : chaque unité avec sa valeur en unités SI.' })),
      h('div.stats', tile(TS.fmt.number(S.total, { digits: 12, notation: 'fixed' }).replace(/,.*$/, ''), 'unités valides'),
        tile(TS.fmt.number(S.pairs, { digits: 3, notation: 'sci' }), 'paires convertibles'), tile(String(S.quantities), 'grandeurs'), tile(String(S.base), 'unités nommées')),
      h('div.card', h('div.form-row', h('label', 'Grandeur', qsel), h('div.sbox', ui.icon('search', 18), search)), h('label.check', { for: 'ex-pref' }, prefBox, ' Montrer aussi les variantes préfixées'), head),
      body, fam));

    function useBtn(id, q) {
      return h('button.btn.ghost.sm', { type: 'button', onclick: function () {
        var l = U.list(q).filter(function (x) { return x !== id; });
        ui.go('convertir', { qid: q, from: id, to: l[0] || id });
      } }, 'Convertir');
    }
    function drawQuantity() {
      var q = U.quantities[st.qid]; ui.clear(head); ui.clear(body);
      head.appendChild(h('p', { text: q.desc }));
      head.appendChild(h('p.hint', 'Dimension : ' + TS.Dim.toString(q.dim) + ' · Unité SI : ' + (q.si || '1') + (U.byDim[q.dimKey].length > 1 ? ' · Même dimension que : ' + U.byDim[q.dimKey].filter(function (i) { return i !== q.id; }).map(function (i) { return U.quantities[i].name; }).join(', ') : '')));
      var ids = q.units.slice();
      if (st.pref) q.units.forEach(function (id) { var u = U.base[id]; if (u.prefixable) TS.Prefix.SI.forEach(function (p) { ids.push(p.id + ':' + id); }); if (u.binary) TS.Prefix.BIN.forEach(function (p) { ids.push(p.id + ':' + id); }); });
      var rows = ids.map(function (id) { return U.get(id); });
      rows.sort(function (a, b) { return (a.linear && b.linear) ? a.factor - b.factor : 0; });
      var t = h('table.ptable', h('thead', h('tr', ['Symbole', 'Nom', 'Valeur en ' + (q.si || 'SI'), 'Explication', ''].map(function (x) { return h('th', { scope: 'col', text: x }); }))));
      var tb = h('tbody');
      rows.forEach(function (u) {
        var d = U.describe(u.id);
        tb.appendChild(h('tr', h('td.sy', { text: u.symbol }), h('td', { text: u.name }),
          h('td.num', { text: u.linear ? n(u.factor) : 'non proportionnelle' }), h('td.ds', { text: d.text }), h('td', useBtn(u.id, st.qid))));
      });
      t.appendChild(tb);
      body.appendChild(h('div.table-scroll', t));
    }
    function drawSearch(qv) {
      ui.clear(head); ui.clear(body);
      var res = U.search(qv, { limit: 60 });
      head.appendChild(h('p.hint', { text: res.length + ' résultat' + (res.length > 1 ? 's' : '') + (res.length === 60 ? ' (60 premiers)' : '') }));
      var cards = h('div.cards');
      res.forEach(function (r) {
        var d = U.describe(r.id);
        cards.appendChild(h('article.ucard', h('h3', h('code', { text: d.symbol }), ' ', d.name), h('p', { text: d.text }),
          h('p.hint', { text: (d.quantity ? d.quantity + ' · ' : '') + d.dimension + (d.relation[0] ? ' · ' + d.relation[0] : '') }),
          useBtn(r.id, U.get(r.id).q || (U.byDim[U.get(r.id).dimKey] || ['length'])[0])));
      });
      body.appendChild(cards);
    }
    function draw() { var v = search.value.trim(); if (v) drawSearch(v); else drawQuantity(); }
    qsel.addEventListener('change', function () { st.qid = qsel.value; TS.store.set('explore.q', st.qid); search.value = ''; draw(); });
    prefBox.addEventListener('change', function () { st.pref = prefBox.checked; draw(); });
    search.addEventListener('input', TS.u.debounce(draw, 120));
    draw();
  });
})();
