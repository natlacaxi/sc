/* Écran « Convertir ». */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, ui = TS.ui, h = ui.h;

  function opts() { return TS.Calc.fmtOpts(); }
  function fmt(x) { return isFinite(x) ? TS.fmt.number(x, opts()) : '—'; }

  ui.register('convertir', function (root, params) {
    var saved = TS.store.get('convert', null) || {};
    var st = { qid: saved.qid, from: saved.from, to: saved.to, value: saved.value == null ? '1' : saved.value, edited: 'from' };
    var recents = TS.store.get('recents', []);
    var pairs = TS.store.get('pairs', {});

    if (!U.quantities[st.qid]) st.qid = 'length';
    function valid(id) { try { return U.get(id).dimKey === U.quantities[st.qid].dimKey; } catch (e) { return false; } }
    function defaults() {
      var p = pairs[st.qid];
      if (p && valid(p[0]) && valid(p[1])) { st.from = p[0]; st.to = p[1]; return; }
      var l = U.list(st.qid); st.from = l[0]; st.to = l[1] || l[0];
    }
    if (!valid(st.from) || !valid(st.to)) defaults();

    // ---------- squelette ----------
    var qsel = h('select#qsel', { 'aria-label': 'Grandeur' });
    U.domains.forEach(function (d) {
      var g = h('optgroup', { label: d.icon + '  ' + d.name });
      U.qlist.filter(function (q) { return q.domain === d.id; }).forEach(function (q) { g.appendChild(h('option', { value: q.id, text: q.name })); });
      qsel.appendChild(g);
    });
    var gsearch = h('input.search', { type: 'search', placeholder: 'Chercher une unité dans les ' + TS.fmt.number(U.stats().total, { digits: 3, notation: 'auto' }).replace(/,.*/, '') + '… (ex. : cheval, psi, km/h)', 'aria-label': 'Recherche globale d\'unité', autocomplete: 'off', autocapitalize: 'off' });
    var gres = h('div.gres', { hidden: true, role: 'listbox' });

    var vFrom = h('input.num#v-from', { type: 'text', inputmode: 'decimal', 'aria-label': 'Valeur de départ', autocomplete: 'off', spellcheck: 'false' });
    var vTo = h('input.num#v-to', { type: 'text', inputmode: 'decimal', 'aria-label': 'Valeur convertie', autocomplete: 'off', spellcheck: 'false' });
    var bFrom = h('button.unit-btn', { type: 'button', 'aria-label': 'Choisir l\'unité de départ' });
    var bTo = h('button.unit-btn', { type: 'button', 'aria-label': 'Choisir l\'unité d\'arrivée' });
    var swap = h('button.swap', { type: 'button', 'aria-label': 'Inverser les unités', title: 'Inverser' }, ui.icon('swap', 22));
    var line = h('p.result-line', { 'aria-live': 'polite' });
    var err = h('p.err', { hidden: true, role: 'alert' });
    var quick = h('div.chips.recents');
    var favs = TS.store.get('favs', []);
    function pairKey() { return st.qid + '|' + st.from + '|' + st.to; }
    function isFav() { return favs.some(function (f) { return f.k === pairKey(); }); }
    var favBtn = h('button.btn.ghost.sm', { type: 'button', onclick: function () {
      if (isFav()) favs = favs.filter(function (f) { return f.k !== pairKey(); });
      else favs.unshift({ k: pairKey(), q: st.qid, f: st.from, t: st.to });
      favs = favs.slice(0, 30); TS.store.set('favs', favs); drawRecents(); drawFav();
      ui.toast(isFav() ? 'Conversion épinglée ★' : 'Épingle retirée');
    } });
    function drawFav() { var on = isFav(); favBtn.textContent = on ? '★ Épinglée' : '☆ Épingler'; favBtn.classList.toggle('on', on); }
    var shareBtn = h('button.btn.ghost.sm', { type: 'button', text: 'Partager le lien', onclick: function () {
      var url = location.href.split('#')[0] + '#convertir?q=' + encodeURIComponent(st.qid) + '&f=' + encodeURIComponent(st.from) + '&t=' + encodeURIComponent(st.to) + '&v=' + encodeURIComponent(vFrom.value);
      if (navigator.share) navigator.share({ title: 'TalcoScientis', text: line.textContent, url: url }).catch(function () {});
      else ui.copy(url, 'Lien copié');
    } });
    var steps = h('ol.steps'), infoFrom = h('div.uinfo'), infoTo = h('div.uinfo'), eqBody = h('div.eq');
    var eqMore = h('button.btn.ghost', { type: 'button', text: 'Voir toutes les unités' });
    var eqAll = false;

    var scrub = h('input', { type: 'range', min: -6, max: 9, step: 0.01, value: 0, 'aria-label': 'Curseur de valeur (échelle logarithmique)' });
    scrub.addEventListener('input', function () {
      var v = Math.pow(10, parseFloat(scrub.value)); vFrom.value = String(Number(v.toPrecision(3))).replace('.', ','); st.edited = 'from'; compute();
    });
    var scrubBox = h('div.scrub', h('span.hint', { text: '10⁻⁶' }), scrub, h('span.hint', { text: '10⁹' }));
    var cardFrom = h('div.conv-card', h('label.lbl', { for: 'v-from', text: 'De' }), vFrom, bFrom);
    var cardTo = h('div.conv-card.to', h('label.lbl', { for: 'v-to', text: 'Vers' }), vTo, bTo,
      h('button.copy', { type: 'button', 'aria-label': 'Copier le résultat', title: 'Copier', onclick: function () { ui.copy(vTo.value.replace(/ /g, ' '), 'Résultat copié'); } }, ui.icon('copy', 18)));

    var PILLS = ['length', 'mass', 'temperature', 'speed', 'volume', 'area', 'pressure', 'energy', 'power', 'time', 'info', 'angle', 'force', 'density', 'frequency', 'datarate', 'fuel', 'current', 'voltage', 'activity'].filter(function (q) { return U.quantities[q]; });
    var pills = h('div.qpills', { role: 'tablist', 'aria-label': 'Grandeurs courantes' }, PILLS.map(function (q) {
      return h('button.qpill', { type: 'button', role: 'tab', 'data-q': q, onclick: function () { qsel.value = q; qsel.dispatchEvent(new Event('change', { bubbles: true })); } }, U.quantities[q].name);
    }));
    var POP = [['length', 'mi', 'k:m', 1], ['mass', 'lb', 'k:g', 1], ['temperature', 'degC', 'degF', 21], ['speed', 'k:m/h', 'mi/h', 100], ['pressure', 'atm', 'psi', 1], ['power', 'hp', 'k:W', 1], ['volume', 'gal', 'L', 1], ['length', 'in', 'c:m', 1],
      ['length', 'ly', 'k:m', 1], ['energy', 'k:Wh', 'M:J', 1], ['info', 'Gi:byte', 'M:byte', 1], ['area', 'acre', 'm^2', 1], ['time', 'yr', 'd', 1], ['mass', 'oz', 'g', 1], ['angle', 'rad', 'deg', 1], ['fuel', 'mpg', 'L/100km', 30]];
    var popSec = h('section.card.popsec', h('h2', { text: 'Conversions populaires' }), h('div.poptiles', POP.map(function (p) {
      var v; try { v = U.convert(p[3], p[1], p[2]); var a = U.get(p[1]), b = U.get(p[2]); } catch (e) { return null; }
      return h('button.poptile', { type: 'button', onclick: function () { ui.go('convertir', { qid: p[0], from: p[1], to: p[2], value: String(p[3]) }); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
        h('span.pt-from', { text: TS.fmt.number(p[3], { digits: 6, notation: 'auto' }) + ' ' + a.symbol }), h('span.pt-eq', { text: '=' }), h('span.pt-to', { text: TS.fmt.number(v, { digits: 7, notation: 'auto' }) + ' ' + b.symbol }),
        h('span.pt-name', { text: a.name + ' → ' + b.name }));
    }).filter(Boolean)));
    root.appendChild(h('div.wrap.conv',
      h('div.view-head', h('h1', { text: 'Convertisseur universel' }),
        h('p.sub', { id: 'conv-stats' })),
      pills,
      h('div.card.chooser', h('label.lbl', { for: 'qsel', text: 'Grandeur' }), qsel, h('div.gsearch', ui.icon('search', 18), gsearch), gres),
      quick,
      h('div.conv-grid', cardFrom, swap, cardTo),
      scrubBox, err, line, h('div.actions', favBtn, shareBtn),
      h('div.cols',
        h('section.card', h('h2', { text: 'Comment ça se calcule ?' }), steps),
        h('section.card', h('h2', { text: 'Les unités expliquées' }), infoFrom, infoTo)),
      h('section.card.eqsec', h('h2', { text: 'Équivalences' }), h('p.hint', { text: 'La même valeur dans les autres unités de la grandeur — touchez une ligne pour la choisir comme unité d\'arrivée.' }), eqBody, eqMore), popSec));

    ui.$('#conv-stats', root).textContent = TS.fmt.number(U.stats().total, { digits: 3, notation: 'fixed' }).replace(/,.*$/, '') + ' unités reconnues · ' + U.stats().quantities + ' grandeurs · conversions entre toutes les unités de même dimension';

    // ---------- logique ----------
    function save() {
      TS.store.set('convert', { qid: st.qid, from: st.from, to: st.to, value: st.value });
      pairs[st.qid] = [st.from, st.to]; TS.store.set('pairs', pairs);
    }
    function remember() {
      var key = st.qid + '|' + st.from + '|' + st.to;
      recents = recents.filter(function (r) { return r.k !== key; });
      recents.unshift({ k: key, q: st.qid, f: st.from, t: st.to }); recents = recents.slice(0, 8);
      TS.store.set('recents', recents); drawRecents();
    }
    function drawRecents() {
      ui.clear(quick);
      var favKeys = {}; favs.forEach(function (f) { favKeys[f.k] = 1; });
      favs.concat(recents.filter(function (r) { return !favKeys[r.k]; })).forEach(function (r) {
        var isF = !!favKeys[r.k];
        try {
          var a = U.get(r.f), b = U.get(r.t);
          quick.appendChild(h('button.chip.recent' + (isF ? '.fav' : ''), { type: 'button', title: U.quantities[r.q].name, onclick: function () { st.qid = r.q; st.from = r.f; st.to = r.t; st.edited = 'from'; qsel.value = st.qid; refresh(); } }, a.symbol + ' → ' + b.symbol));
        } catch (e) { /* ignore */ }
      });
    }
    function label(btn, id) {
      var u = U.get(id); ui.clear(btn);
      btn.appendChild(h('span.us', { text: u.symbol })); btn.appendChild(h('span.un', { text: u.name })); btn.appendChild(h('span.caret', { text: '▾', 'aria-hidden': 'true' }));
    }
    function compute() {
      err.hidden = true;
      var a = U.get(st.from), b = U.get(st.to);
      if (st.edited === 'from') {
        var x = TS.fmt.parse(vFrom.value);
        if (vFrom.value.trim() === '') { vTo.value = ''; line.textContent = ''; return; }
        if (isNaN(x)) { err.textContent = 'Nombre invalide : utilisez des chiffres, une virgule ou 1e-3.'; err.hidden = false; vTo.value = ''; return; }
        st.value = vFrom.value; vTo.value = fmt(U.convert(x, st.from, st.to));
      } else {
        var y = TS.fmt.parse(vTo.value);
        if (vTo.value.trim() === '') { vFrom.value = ''; line.textContent = ''; return; }
        if (isNaN(y)) { err.textContent = 'Nombre invalide.'; err.hidden = false; return; }
        var back = U.convert(y, st.to, st.from); vFrom.value = fmt(back); st.value = vFrom.value;
      }
      var xv = TS.fmt.parse(vFrom.value);
      if (xv > 0 && isFinite(xv)) scrub.value = Math.max(-6, Math.min(9, Math.log10(xv)));
      if (!isNaN(xv)) {
        var res = U.convert(xv, st.from, st.to);
        line.textContent = fmt(xv) + ' ' + a.symbol + ' = ' + fmt(res) + ' ' + b.symbol;
        explain(xv);
        equivalents(xv);
      }
      save();
    }
    function explain(x) {
      ui.clear(steps);
      try {
        var ex = U.explain(x, st.from, st.to);
        ex.steps.forEach(function (s) { steps.appendChild(h('li', { text: s })); });
        steps.appendChild(h('li', { text: 'Résultat : ' + fmt(ex.value) + ' ' + U.get(st.to).symbol }));
      } catch (e) { steps.appendChild(h('li', { text: e.message })); }
    }
    function uinfo(box, id, role) {
      ui.clear(box);
      var d = U.describe(id);
      box.appendChild(h('h3', h('span.tag', { text: role }), ' ', d.name, ' ', h('code', { text: d.symbol })));
      box.appendChild(h('p', { text: d.text || 'Unité de la grandeur « ' + d.quantity + ' ».' }));
      var meta = [];
      if (d.quantity) meta.push('Grandeur : ' + d.quantity);
      meta.push('Dimension : ' + d.dimension);
      d.relation.forEach(function (r) { meta.push(r); });
      if (d.aliases.length) meta.push('Aussi : ' + d.aliases.slice(0, 4).join(', '));
      box.appendChild(h('ul.meta', meta.map(function (m) { return h('li', { text: m }); })));
    }
    function equivalents(x) {
      ui.clear(eqBody);
      var q = U.quantities[st.qid], idsList = eqAll ? q.units.slice() : U.list(st.qid), shown = 0;
      var table = h('div.eqgrid');
      idsList.forEach(function (id) {
        if (id === st.from) return;
        if (!eqAll && shown >= 24) return;
        var u; try { u = U.get(id); var v = U.convert(x, st.from, id); } catch (e) { return; }
        shown++;
        table.appendChild(h('button.eqi', { type: 'button', onclick: pick },
          h('span.eqv', { text: fmt(v) }), h('span.eqs', h('b', { text: u.symbol }), ' ', u.name)));
        function pick() { st.to = id; st.edited = 'from'; refresh(); ui.$('#v-to', root).focus(); }
      });
      eqBody.appendChild(table);
      eqMore.textContent = eqAll ? 'Afficher moins' : 'Voir toutes les unités (' + q.units.length + ' + préfixes)';
    }
    function refresh() {
      label(bFrom, st.from); label(bTo, st.to);
      qsel.value = st.qid;
      ui.$$('.qpill', pills).forEach(function (b) { var on = b.getAttribute('data-q') === st.qid; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
      if (st.edited === 'from') vFrom.value = st.value;
      uinfo(infoFrom, st.from, 'Départ'); uinfo(infoTo, st.to, 'Arrivée');
      compute(); remember(); drawFav();
    }

    // ---------- événements ----------
    vFrom.addEventListener('input', function () { st.edited = 'from'; compute(); });
    vTo.addEventListener('input', function () { st.edited = 'to'; compute(); });
    [vFrom, vTo].forEach(function (i) { i.addEventListener('focus', function () { if (!matchMedia('(pointer: coarse)').matches) i.select(); }); });
    qsel.addEventListener('change', function () { st.qid = qsel.value; defaults(); st.edited = 'from'; refresh(); });
    swap.addEventListener('click', function () { var t = st.from; st.from = st.to; st.to = t; st.edited = 'from'; refresh(); });
    eqMore.addEventListener('click', function () { eqAll = !eqAll; compute(); });
    function pickFor(which) {
      ui.pickUnit({ qid: st.qid, current: st[which], title: which === 'from' ? 'Unité de départ' : 'Unité d\'arrivée' }).then(function (id) {
        if (!id) return;
        var u = U.get(id);
        if (u.dimKey !== U.quantities[st.qid].dimKey) return;
        st[which] = id; st.edited = 'from'; refresh();
      });
    }
    bFrom.addEventListener('click', function () { pickFor('from'); });
    bTo.addEventListener('click', function () { pickFor('to'); });

    // recherche globale
    var gt = TS.u.debounce(function () {
      var qv = gsearch.value.trim(); ui.clear(gres);
      if (!qv) { gres.hidden = true; return; }
      var res = U.search(qv, { limit: 8 });
      if (!res.length) gres.appendChild(h('p.empty', { text: 'Aucun résultat.' }));
      res.forEach(function (r) {
        var u = r.unit, qn = U.quantityNames(u.dimKey)[0] || '';
        gres.appendChild(h('button.grow', { type: 'button', role: 'option', onclick: function () {
          var q2 = U.quantities[u.q] ? u.q : (U.byDim[u.dimKey] || [])[0];
          if (!q2) return;
          st.qid = q2; var l = U.list(q2);
          st.from = r.id; st.to = l.filter(function (x) { return x !== r.id; })[0] || r.id; st.edited = 'from';
          gsearch.value = ''; gres.hidden = true; refresh();
        } }, h('span.psym', { text: u.symbol }), h('span.pname', { text: u.name }), h('span.pdesc', { text: qn })));
      });
      gres.hidden = false;
    }, 90);
    gsearch.addEventListener('input', gt);
    gsearch.addEventListener('keydown', function (e) { if (e.key === 'Escape') { gsearch.value = ''; gres.hidden = true; } });
    document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.chooser')) gres.hidden = true; });

    function applyParams(p) {
      if (!p) return false;
      if (p.f && p.q && U.quantities[p.q]) { p = { qid: p.q, from: p.f, to: p.t, value: p.v }; }
      if (!p.from || !U.quantities[p.qid] || !valid2(p.qid, p.from)) return false;
      st.qid = p.qid; st.from = p.from; st.to = (p.to && valid2(p.qid, p.to)) ? p.to : p.from; st.edited = 'from';
      if (p.value != null && p.value !== '') st.value = p.value;
      return true;
    }
    function valid2(q, id) { try { return U.get(id).dimKey === U.quantities[q].dimKey; } catch (e) { return false; } }
    ui.onShow('convertir', function (p) {
      if (applyParams(p)) { refresh(); return; }
    });
    applyParams(params);
    drawRecents();
    refresh();
    if (location.hash === '#convertir' || !location.hash) { /* rien */ }
  });
})();
