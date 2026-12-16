/* Palette de commandes tapables au clavier (Ctrl/Cmd+K, « / » ou « : »). */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, ui = TS.ui, h = ui.h;
  var dlg, input, list, rows = [], sel = 0;

  var NAV = [
    ['convertir', 'Aller au convertisseur', 'convertir convertisseur conversion unite unites'],
    ['calculatrice', 'Aller à la calculatrice', 'calculatrice calcul calc scientifique'],
    ['periodique', 'Aller au tableau périodique', 'tableau periodique elements element chimie mendeleiev'],
    ['explorer', 'Aller au catalogue d’unités', 'explorer catalogue unites liste'],
    ['apropos', 'Aller à « À propos » et aux réglages', 'apropos propos reglages parametres settings aide']
  ];

  function run(fn) { return function () { close(); setTimeout(fn, 30); }; }

  function commands(q) {
    var n = TS.u.norm(q), out = [], m;
    function add(label, hint, fn, icon) { out.push({ label: label, hint: hint, fn: run(fn), icon: icon || 'next' }); }
    NAV.forEach(function (c) {
      if (!n || n.split(' ').every(function (w) { return c[2].indexOf(w) >= 0 || TS.u.norm(c[1]).indexOf(w) >= 0; })) add(c[1], 'Alt+' + (NAV.indexOf(c) + 1), function () { ui.go(c[0]); });
    });
    [['auto', 'automatique'], ['dark', 'sombre'], ['light', 'clair']].forEach(function (t) {
      if (!n || /theme|mode|sombre|clair|dark|light|auto/.test(n) && (n === 'theme' || n === 'mode' || n.indexOf(t[1].slice(0, 3)) >= 0 || n.indexOf(t[0]) >= 0))
        add('Thème ' + t[1], 'Apparence', function () { TS.settings.set('theme', t[0]); ui.applyTheme(); ui.toast('Thème ' + t[1]); }, 'sun');
    });
    if (!n || /install|appli/.test(n)) add('Installer l’application', 'PWA', function () { ui.install(); }, 'download');
    if (!n || /lien|copier|partag|url/.test(n)) add('Copier le lien de la page', 'Partage', function () { ui.copy(location.href, 'Lien copié'); }, 'copy');
    if ((m = /^(?:chiffres|digits|precision)\s*(\d{1,2})$/.exec(n))) { var d = Math.max(4, Math.min(15, +m[1])); add('Afficher ' + d + ' chiffres significatifs', 'Réglage', function () { TS.settings.set('digits', d); ui.toast(d + ' chiffres'); }, 'info'); }
    if ((m = /^angle\s*(deg|rad|grad)/.exec(n))) add('Angles en ' + { deg: 'degrés', rad: 'radians', grad: 'grades' }[m[1]], 'Calculatrice', function () { TS.settings.set('angle', m[1]); ui.toast('Angles : ' + m[1]); }, 'calc');
    return out;
  }

  function math(q) {
    if (!/[0-9]/.test(q) && !/^(pi|e|phi|ans)$/i.test(q)) return [];
    var r; try { r = TS.Calc.evaluate(q, { vars: {}, angle: TS.settings.get('angle') }); } catch (e) { return []; }
    if (!r || !r.ok) return [];
    var out = [];
    if (r.kind === 'unit') {
      var u = U.get(r.unit), q0 = u.q && U.quantities[u.q] ? u.q : (U.byDim[u.dimKey] || [])[0];
      out.push({ label: '= ' + r.text, hint: r.detail + ' · Entrée : ouvrir', icon: 'convert', big: true, fn: run(function () { ui.go('convertir', { qid: q0, from: r.from, to: r.unit, value: String(r.input).replace('.', ',') }); }) });
      out.push({ label: 'Copier « ' + r.text + ' »', hint: 'Presse-papiers', icon: 'copy', fn: run(function () { ui.copy(r.text, 'Résultat copié'); }) });
    } else {
      out.push({ label: '= ' + r.text, hint: 'Entrée : copier le résultat', icon: 'calc', big: true, fn: run(function () { ui.copy(r.text, 'Résultat copié'); }) });
      out.push({ label: 'Ouvrir dans la calculatrice', hint: q, icon: 'calc', fn: run(function () { ui.go('calculatrice'); setTimeout(function () { var i = document.getElementById('calc-in'); if (i) { i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); } }, 60); }) });
    }
    return out;
  }

  function elements(q) {
    if (q.length < 1) return [];
    return TS.Elements.search(q).slice(0, 4).map(function (e) {
      return { label: 'Élément : ' + e.name + ' (' + e.sym + ')', hint: 'n° ' + e.z + ' · ' + e.mass + ' u', icon: 'atom', fn: run(function () { ui.go('periodique'); setTimeout(function () { ui.openElement(e.z); }, 80); }) };
    });
  }

  function units(q) {
    if (q.length < 2) return [];
    var res; try { res = U.search(q, { limit: 5 }); } catch (e) { return []; }
    return res.map(function (r) {
      var u = r.unit || U.get(r.id), q0 = u.q && U.quantities[u.q] ? u.q : (U.byDim[u.dimKey] || [])[0];
      return { label: 'Unité : ' + u.name + ' (' + u.symbol + ')', hint: (U.quantities[q0] ? U.quantities[q0].name : '') + ' · Entrée : convertir', icon: 'convert', fn: run(function () {
        var l = U.list(q0).filter(function (x) { return x !== r.id; }); ui.go('convertir', { qid: q0, from: r.id, to: l[0] || r.id, value: '1' });
      }) };
    });
  }

  var HELP = [
    ['12 km en mi', 'conversion directe (aussi : 72 °F → °C, 5 psi vers bar)'],
    ['3*(4+5)^2', 'calcul scientifique (sin(30), sqrt(2), 200+10%)'],
    ['fer  ·  Au  ·  26', 'fiche d’un élément chimique'],
    ['cheval  ·  psi  ·  parsec', 'chercher une unité'],
    ['calculatrice  ·  tableau  ·  explorer', 'changer d’écran'],
    ['thème sombre  ·  chiffres 8  ·  angle rad', 'réglages'],
    ['installer  ·  lien', 'installer l’application · copier le lien']
  ];

  function compute() {
    var q = input.value.trim();
    rows = [];
    if (!q) { rows = commands(''); }
    else if (q === '?') { rows = []; }
    else { var mm = math(q); rows = mm.concat(commands(q), mm.length ? [] : elements(q), units(q)); }
    sel = 0; draw(q);
  }

  function draw(q) {
    ui.clear(list);
    if (q === '?' || (!q && !rows.length)) rows = [];
    if (!q || q === '?') {
      list.appendChild(h('div.pal-sect', { text: 'Exemples à taper' }));
      HELP.forEach(function (x) { list.appendChild(h('button.pal-help', { type: 'button', onclick: function () { input.value = x[0].split(/\s+·\s+/)[0]; compute(); input.focus(); } }, h('code', { text: x[0] }), h('span', { text: x[1] }))); });
      if (!q) list.appendChild(h('div.pal-sect', { text: 'Commandes' }));
    }
    if (!rows.length && q && q !== '?') list.appendChild(h('p.empty', { text: 'Aucune commande. Essayez « 12 km en mi », « fer » ou « calculatrice ».' }));
    rows.forEach(function (r, i) {
      r.el = h('button.pal-row' + (i === sel ? '.on' : '') + (r.big ? '.big' : ''), { type: 'button', role: 'option', onclick: r.fn, onmousemove: function () { if (sel !== i) { sel = i; mark(); } } },
        ui.icon(r.icon, 20), h('span.pal-label', { text: r.label }), h('span.pal-hint', { text: r.hint || '' }));
      list.appendChild(r.el);
    });
  }
  function mark() { rows.forEach(function (r, i) { r.el.classList.toggle('on', i === sel); if (i === sel) r.el.scrollIntoView({ block: 'nearest' }); }); }

  function build() {
    dlg = h('dialog#palette', { 'aria-label': 'Commandes' });
    input = h('input.pal-input', { type: 'text', placeholder: 'Tapez une commande, un calcul, « 12 km en mi », un élément…', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Commande', enterkeyhint: 'go' });
    list = h('div.pal-list', { role: 'listbox' });
    dlg.appendChild(h('div.pal', h('div.pal-top', ui.icon('search', 20), input, h('button.icon-btn', { type: 'button', 'aria-label': 'Fermer', onclick: close }, ui.icon('close'))), list,
      h('div.pal-foot', h('span', { text: '↑ ↓ choisir' }), h('span', { text: '⏎ valider' }), h('span', { text: 'Échap fermer' }), h('span', { text: '? exemples' }))));
    document.body.appendChild(dlg);
    input.addEventListener('input', compute);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (rows.length) { sel = (sel + 1) % rows.length; mark(); } }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (rows.length) { sel = (sel - 1 + rows.length) % rows.length; mark(); } }
      else if (e.key === 'Enter') { e.preventDefault(); if (rows[sel]) rows[sel].fn(); }
      else if (e.key === 'Tab') { e.preventDefault(); if (rows.length) { sel = (sel + (e.shiftKey ? -1 : 1) + rows.length) % rows.length; mark(); } }
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
  }
  function close() { if (dlg && dlg.open) dlg.close(); }

  ui.palette = {
    open: function () {
      if (!dlg) build();
      if (dlg.open) { input.focus(); return; }
      input.value = ''; compute(); dlg.showModal(); input.focus();
    },
    close: close
  };
})();
