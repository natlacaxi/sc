/* Écran « Tableau périodique » interactif. */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, E = TS.Elements, ui = TS.ui, h = ui.h;

  var MODES = [
    ['cat', 'Catégorie'], ['block', 'Bloc (s, p, d, f)'], ['phase', 'État physique à la température T'],
    ['en', 'Électronégativité'], ['mass', 'Masse atomique'], ['density', 'Masse volumique'], ['melt', 'Température de fusion'],
    ['boil', 'Température d’ébullition'], ['ie', '1ʳᵉ énergie d’ionisation'], ['year', 'Année de découverte'], ['origin', 'Naturel / artificiel'], ['radio', 'Radioactivité']
  ];
  var NUM = { en: ['en', '', 2], mass: ['mass', ' u', 1], density: ['density', ' g/cm³', 3], melt: ['melt', ' K', 0], boil: ['boil', ' K', 0], ie: ['ie', ' eV', 2], year: ['year', '', 0] };
  var LOGMODES = { density: 1, melt: 0, boil: 0 };
  var BLOCK = { s: 'Bloc s', p: 'Bloc p', d: 'Bloc d', f: 'Bloc f' };
  var PHASE = { solid: 'Solide', liquid: 'Liquide', gas: 'Gaz', unknown: 'Indéterminé' };

  function fmtNum(v, d) { return v == null ? '—' : TS.fmt.number(v, { digits: d == null ? 6 : d, notation: 'auto' }); }
  function hue(t) { return Math.round(235 - 235 * t); }

  ui.register('periodique', function (root) {
    var st = TS.store.get('pt', { mode: 'cat', T: 293, tu: 'K', view: 'table', zoom: 1 });
    st.q = ''; st.cat = null;
    var all = E.all();

    var modeSel = h('select#pt-mode', { 'aria-label': 'Colorier selon' }, MODES.map(function (m) { return h('option', { value: m[0], text: m[1], selected: m[0] === st.mode }); }));
    var search = h('input.search', { type: 'search', placeholder: 'Rechercher : fer, Fe, 26…', 'aria-label': 'Rechercher un élément', autocomplete: 'off' });
    var zoomR = h('input', { type: 'range', min: 0.6, max: 1.8, step: 0.05, value: st.zoom, 'aria-label': 'Zoom du tableau' });
    zoomR.addEventListener('input', function () { st.zoom = parseFloat(zoomR.value); save(); render(); });
    var tRange = h('input', { type: 'range', min: 0, max: 6000, step: 1, value: st.T, 'aria-label': 'Température' });
    var tNum = h('input.num.sm', { type: 'text', inputmode: 'decimal', 'aria-label': 'Température' });
    var tUnit = h('select', { 'aria-label': 'Unité de température' }, [['K', 'K'], ['degC', '°C'], ['degF', '°F']].map(function (u) { return h('option', { value: u[0], text: u[1], selected: u[0] === st.tu }); }));
    var tBox = h('div.tbox', h('label', 'Température'), tRange, tNum, tUnit);
    var viewBtn = h('button.btn.ghost', { type: 'button' });
    var zin = h('button.icon-btn', { type: 'button', 'aria-label': 'Agrandir', title: 'Agrandir' }, ui.icon('plus', 18));
    var zout = h('button.icon-btn', { type: 'button', 'aria-label': 'Réduire', title: 'Réduire' }, ui.icon('minus', 18));
    var legend = h('div.legend');
    var scroll = h('div.pt-scroll', { tabindex: 0, 'aria-label': 'Tableau périodique' });
    var grid = h('div.pt-grid', { role: 'grid' });
    var listEl = h('div.pt-list', { hidden: true });
    var count = h('p.hint');
    scroll.appendChild(grid);

    root.appendChild(h('div.wrap.wide',
      h('div.view-head', h('h1', { text: 'Tableau périodique interactif' }), h('p.sub', { text: '118 éléments : touchez-en un pour sa fiche, son modèle de Bohr et ses propriétés convertibles.' })),
      h('div.card.pt-tools', h('div.form-row', h('label', 'Colorier selon', modeSel), h('div.sbox', ui.icon('search', 18), search), viewBtn, h('div.zoom', zout, zoomR, zin)), tBox),
      legend, count, scroll, listEl));

    // ---- utilitaires ----
    function save() { TS.store.set('pt', { mode: st.mode, T: st.T, tu: st.tu, view: st.view, zoom: st.zoom }); }
    function tFromUnit() { return U.convert(st.T, 'K', st.tu); }
    function drawT() { tRange.value = Math.min(6000, st.T); tNum.value = TS.fmt.number(Math.round(tFromUnit() * 100) / 100, { digits: 6 }); }
    function extent(key) {
      var lo = Infinity, hi = -Infinity;
      all.forEach(function (e) { var v = e[key]; if (v != null) { lo = Math.min(lo, v); hi = Math.max(hi, v); } });
      return [lo, hi];
    }
    function color(e) {
      var m = st.mode;
      if (m === 'cat') return { cls: 'cat-' + e.cat };
      if (m === 'block') return { cls: 'blk-' + e.block };
      if (m === 'phase') return { cls: 'ph-' + E.phaseAt(e, st.T) };
      if (m === 'origin') return { cls: e.natural ? 'or-nat' : 'or-art' };
      if (m === 'radio') return { cls: e.radioactive ? 'or-rad' : 'or-stab' };
      var n = NUM[m], v = e[n[0]];
      if (v == null) return { cls: 'unk' };
      var ex = extent(n[0]), t;
      if (LOGMODES[m]) { t = (Math.log(v) - Math.log(ex[0])) / (Math.log(ex[1]) - Math.log(ex[0])); }
      else t = (v - ex[0]) / (ex[1] - ex[0]);
      return { bg: 'hsl(' + hue(t) + ' 70% 38%)', cls: 'num' };
    }
    function valueText(e) {
      var n = NUM[st.mode]; if (!n) return fmtNum(e.mass, 5);
      var v = e[n[0]]; return v == null ? '' : fmtNum(v, n[2] === 3 ? 3 : 5);
    }
    function matches(e) {
      if (st.cat && e.cat !== st.cat && e.block !== st.cat && ('ph-' + E.phaseAt(e, st.T)) !== st.cat) return false;
      if (!st.q) return true;
      var q = TS.u.norm(st.q);
      return TS.u.norm(e.name).indexOf(q) >= 0 || TS.u.norm(e.sym) === q || String(e.z) === q || TS.u.norm(e.sym).indexOf(q) === 0;
    }

    // ---- légende ----
    function drawLegend() {
      ui.clear(legend);
      function chip(key, label, cls) {
        legend.appendChild(h('button.lchip' + (st.cat === key ? '.on' : ''), { type: 'button', 'aria-pressed': String(st.cat === key), onclick: function () { st.cat = st.cat === key ? null : key; render(); } }, h('span.sw.' + cls), label));
      }
      if (st.mode === 'cat') Object.keys(E.categories).forEach(function (k) { chip(k, E.categories[k], 'cat-' + k); });
      else if (st.mode === 'block') Object.keys(BLOCK).forEach(function (k) { chip(k, BLOCK[k], 'blk-' + k); });
      else if (st.mode === 'phase') Object.keys(PHASE).forEach(function (k) { chip('ph-' + k, PHASE[k], 'ph-' + k); });
      else if (st.mode === 'origin') { legend.appendChild(h('span.lchip', h('span.sw.or-nat'), 'Naturel')); legend.appendChild(h('span.lchip', h('span.sw.or-art'), 'Artificiel')); }
      else if (st.mode === 'radio') { legend.appendChild(h('span.lchip', h('span.sw.or-stab'), 'Isotope stable existant')); legend.appendChild(h('span.lchip', h('span.sw.or-rad'), 'Tous les isotopes radioactifs')); }
      else {
        var n = NUM[st.mode], ex = extent(n[0]);
        legend.appendChild(h('span.grad-lab', fmtNum(ex[0], 4) + n[1]));
        legend.appendChild(h('span.grad'));
        legend.appendChild(h('span.grad-lab', fmtNum(ex[1], 6) + n[1]));
        if (LOGMODES[st.mode]) legend.appendChild(h('span.hint', 'échelle logarithmique'));
        legend.appendChild(h('span.lchip', h('span.sw.unk'), 'inconnu'));
      }
    }

    // ---- rendu ----
    function render() {
      document.documentElement.style.setProperty('--zoom', st.zoom);
      tBox.hidden = st.mode !== 'phase';
      viewBtn.textContent = st.view === 'table' ? 'Vue liste' : 'Vue tableau';
      drawLegend();
      var shown = 0;
      scroll.hidden = st.view !== 'table'; listEl.hidden = st.view !== 'list';
      if (st.view === 'table') {
        ui.clear(grid);
        all.forEach(function (e) {
          var c = color(e), ok = matches(e); if (ok) shown++;
          var b = h('button.el.' + c.cls + (ok ? '' : '.dim') + (e.radioactive ? '.rad' : ''), {
            type: 'button', style: { gridRow: e.row, gridColumn: e.col, background: c.bg }, 'aria-label': e.name + ', numéro ' + e.z,
            onclick: function () { openEl(e.z); }
          }, h('span.z', { text: e.z }), h('span.sy', { text: e.sym }), h('span.nm', { text: e.name }), h('span.vl', { text: valueText(e) }));
          grid.appendChild(b);
        });
        grid.appendChild(h('div.flabel', { style: { gridRow: 9, gridColumn: '1 / 3' }, text: 'Lanthanides' }));
        grid.appendChild(h('div.flabel', { style: { gridRow: 10, gridColumn: '1 / 3' }, text: 'Actinides' }));
        [['6', 57, 71, 3], ['7', 89, 103, 3]].forEach(function () { /* repères */ });
      } else drawList();
      if (st.view === 'table') count.textContent = shown + ' élément' + (shown > 1 ? 's' : '') + ' en évidence · touchez un élément pour sa fiche';
      else count.textContent = '';
    }

    var sortKey = 'z', sortDir = 1;
    function drawList() {
      ui.clear(listEl);
      var cols = [['z', 'N°'], ['sym', 'Symbole'], ['name', 'Nom'], ['mass', 'Masse'], ['cat', 'Catégorie'], ['melt', 'Fusion (K)'], ['boil', 'Ébullition (K)'], ['density', 'ρ (g/cm³)'], ['en', 'χ'], ['year', 'Année']];
      var rows = all.filter(matches).slice().sort(function (a, b) {
        var x = a[sortKey], y = b[sortKey]; if (x == null) return 1; if (y == null) return -1;
        return (typeof x === 'string' ? x.localeCompare(y, 'fr') : x - y) * sortDir;
      });
      var thead = h('tr', cols.map(function (c) { return h('th', { scope: 'col', 'aria-sort': sortKey === c[0] ? (sortDir > 0 ? 'ascending' : 'descending') : 'none' }, h('button', { type: 'button', onclick: function () { if (sortKey === c[0]) sortDir = -sortDir; else { sortKey = c[0]; sortDir = 1; } drawList(); } }, c[1] + (sortKey === c[0] ? (sortDir > 0 ? ' ▲' : ' ▼') : ''))); }));
      var tbody = rows.map(function (e) {
        return h('tr', { tabindex: 0, onclick: function () { openEl(e.z); }, onkeydown: function (ev) { if (ev.key === 'Enter') openEl(e.z); } },
          h('td', { text: e.z }), h('td.sy', h('span.chipsym.cat-' + e.cat, { text: e.sym })), h('td', { text: e.name }), h('td', { text: fmtNum(e.mass, 5) }), h('td', { text: E.categories[e.cat] }),
          h('td', { text: fmtNum(e.melt, 5) }), h('td', { text: fmtNum(e.boil, 5) }), h('td', { text: fmtNum(e.density, 4) }), h('td', { text: fmtNum(e.en, 3) }), h('td', { text: e.year == null ? 'Antiquité' : e.year }));
      });
      listEl.appendChild(h('div.table-scroll', h('table.ptable', h('thead', thead), h('tbody', tbody))));
      count.textContent = rows.length + ' élément' + (rows.length > 1 ? 's' : '');
    }

    // ---- fiche d'un élément ----
    function bohr(e) {
      var NS = 'http://www.w3.org/2000/svg', n = e.shells.length, size = 220, c = size / 2, r0 = 22, step = (c - 12 - r0) / Math.max(n, 1);
      var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size); svg.setAttribute('class', 'bohr'); svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Modèle de Bohr : ' + e.shells.join(', ') + ' électrons par couche');
      function mk(tag, a) { var x = document.createElementNS(NS, tag); Object.keys(a).forEach(function (k) { x.setAttribute(k, a[k]); }); svg.appendChild(x); return x; }
      mk('circle', { cx: c, cy: c, r: 14, class: 'nuc' });
      var t = mk('text', { x: c, y: c + 4, 'text-anchor': 'middle', class: 'nuct' }); t.textContent = e.sym;
      e.shells.forEach(function (cnt, i) {
        var r = r0 + step * (i + 1) - 6; mk('circle', { cx: c, cy: c, r: r, class: 'orb', fill: 'none' });
        for (var k = 0; k < cnt; k++) {
          var a = (Math.PI * 2 * k) / cnt - Math.PI / 2;
          mk('circle', { cx: c + r * Math.cos(a), cy: c + r * Math.sin(a), r: 3.4, class: 'elec' });
        }
      });
      return svg;
    }
    function tempRows(label, k) {
      if (k == null) return [label, '—'];
      var c = U.convert(k, 'K', 'degC'), f = U.convert(k, 'K', 'degF');
      return [label, fmtNum(k, 6) + ' K  ·  ' + fmtNum(c, 6) + ' °C  ·  ' + fmtNum(f, 6) + ' °F'];
    }
    function openEl(z) {
      var dlg = document.getElementById('element-dialog'), e = E.byZ(z);
      var ie = e.ie == null ? '—' : fmtNum(e.ie, 5) + ' eV  ·  ' + fmtNum(U.convert(e.ie, 'eV', 'J') * 6.02214076e23 / 1000, 5) + ' kJ/mol';
      var dens = e.density == null ? '—' : fmtNum(e.density, 5) + ' g/cm³  ·  ' + fmtNum(e.density * 1000, 5) + ' kg/m³';
      var rows = [
        ['Catégorie', E.categories[e.cat]], ['Groupe · Période · Bloc', (e.group ? e.group : 'f') + '  ·  ' + e.period + '  ·  ' + e.block],
        ['Masse atomique', fmtNum(e.mass, 6) + ' u  (= g/mol)'], ['Configuration', e.config], ['Couches (K, L, M…)', e.shells.join(' · ')],
        ['Électronégativité (Pauling)', fmtNum(e.en, 3)], ['1ʳᵉ énergie d’ionisation', ie],
        tempRows('Fusion', e.melt), tempRows('Ébullition', e.boil), ['Masse volumique', dens],
        ['État à 20 °C', PHASE[E.phaseAt(e, 293.15)]], ['Découverte', e.year == null ? 'Connu depuis l’Antiquité' : e.year], ['Radioactivité', e.radioactive ? 'Tous les isotopes sont radioactifs' : 'Au moins un isotope stable']
      ];
      // mini-convertisseur masse ↔ moles ↔ atomes
      var qin = h('input.num.sm', { type: 'text', inputmode: 'decimal', value: '1', 'aria-label': 'Quantité' });
      var qun = h('select', { 'aria-label': 'Unité' }, [['g', 'g'], ['mol', 'mol'], ['at', 'atomes']].map(function (u) { return h('option', { value: u[0], text: u[1] }); }));
      var qout = h('div.qout');
      function calcQ() {
        var x = TS.fmt.parse(qin.value); ui.clear(qout);
        if (isNaN(x)) return;
        var NA = 6.02214076e23, mol = qun.value === 'mol' ? x : qun.value === 'g' ? x / e.mass : x / NA;
        [['g', mol * e.mass], ['mol', mol], ['atomes', mol * NA]].forEach(function (p) { qout.appendChild(h('span.qv', h('b', { text: TS.fmt.number(p[1], { digits: 8 }) }), ' ' + p[0])); });
      }
      qin.addEventListener('input', calcQ); qun.addEventListener('change', calcQ);
      var c = color(e);
      ui.clear(dlg);
      dlg.appendChild(h('div.dlg.el-dlg',
        h('header.dlg-head', h('h2', { text: e.name }),
          h('div.hbtns', h('button.icon-btn', { type: 'button', 'aria-label': 'Élément précédent', disabled: z === 1, onclick: function () { openEl(z - 1); } }, ui.icon('back')),
            h('button.icon-btn', { type: 'button', 'aria-label': 'Élément suivant', disabled: z === 118, onclick: function () { openEl(z + 1); } }, ui.icon('next')),
            h('button.icon-btn', { type: 'button', 'aria-label': 'Fermer', onclick: function () { dlg.close(); } }, ui.icon('close')))),
        h('div.el-body',
          h('div.el-card.cat-' + e.cat, h('span.z', { text: e.z }), h('span.sy', { text: e.sym }), h('span.nm', { text: e.name }), h('span.vl', { text: fmtNum(e.mass, 5) })),
          h('div.bohr-box', bohr(e)),
          h('p.fact', { text: e.fact }),
          h('dl.props', rows.map(function (r) { return [h('dt', { text: r[0] }), h('dd', { text: r[1] })]; })),
          h('div.qconv', h('h3', { text: 'Calculer avec ' + e.name }), h('div.form-row', qin, qun), qout))));
      calcQ();
      if (!dlg.open) dlg.showModal();
      dlg.onclick = function (ev) { if (ev.target === dlg) dlg.close(); };
    }

    // ---- événements ----
    modeSel.addEventListener('change', function () { st.mode = modeSel.value; st.cat = null; save(); render(); });
    search.addEventListener('input', TS.u.debounce(function () { st.q = search.value; render(); }, 90));
    search.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { var r = E.search(search.value)[0]; if (r) openEl(r.z); } });
    viewBtn.addEventListener('click', function () { st.view = st.view === 'table' ? 'list' : 'table'; save(); render(); });
    zin.addEventListener('click', function () { st.zoom = Math.min(1.8, Math.round((st.zoom + 0.15) * 100) / 100); zoomR.value = st.zoom; save(); render(); });
    zout.addEventListener('click', function () { st.zoom = Math.max(0.6, Math.round((st.zoom - 0.15) * 100) / 100); zoomR.value = st.zoom; save(); render(); });
    tRange.addEventListener('input', function () { st.T = parseFloat(tRange.value); drawT(); save(); render(); });
    tNum.addEventListener('input', function () { var x = TS.fmt.parse(tNum.value); if (!isNaN(x)) { st.T = Math.max(0, U.convert(x, st.tu, 'K')); tRange.value = Math.min(6000, st.T); save(); render(); } });
    tUnit.addEventListener('change', function () { st.tu = tUnit.value; drawT(); save(); });
    drawT(); render();
    ui.openElement = openEl;
  });
})();
