/* Écran « Calculatrice » : calcul scientifique, bases, statistiques, constantes. */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, ui = TS.ui, h = ui.h;

  var FN_KEYS = [
    ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['asin', 'asin('], ['acos', 'acos('], ['atan', 'atan('],
    ['sinh', 'sinh('], ['cosh', 'cosh('], ['tanh', 'tanh('], ['ln', 'ln('], ['log', 'log('], ['log₂', 'log2('],
    ['eˣ', 'exp('], ['10ˣ', '10^'], ['√', 'sqrt('], ['∛', 'cbrt('], ['x²', '^2'], ['xʸ', '^'],
    ['n!', '!'], ['nCr', 'ncr('], ['nPr', 'npr('], ['|x|', 'abs('], ['mod', ' mod '], ['%', '%'],
    ['π', 'π'], ['e', 'e'], ['φ', 'phi'], ['Ans', 'ans'], ['min', 'min('], ['max', 'max(']
  ];
  var PAD_KEYS = [
    ['AC', null, 'danger', 'clear'], ['⌫', null, 'op', 'back'], ['(', '(', 'op'], [')', ')', 'op'],
    ['7', '7'], ['8', '8'], ['9', '9'], ['÷', '/', 'op'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['×', '*', 'op'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['−', '-', 'op'],
    ['0', '0'], [',', '.'], ['EXP', 'e', 'op'], ['+', '+', 'op'],
    ['Ans', 'ans', 'op'], [';', ';', 'op'], ['→ u', ' → ', 'op'], ['=', null, 'eq', 'eval']
  ];

  function opts() { return TS.Calc.fmtOpts(); }

  ui.register('calculatrice', function (root) {
    var state = { vars: {}, angle: TS.settings.get('angle') };
    var hist = TS.store.get('calc.history', []);
    var mem = TS.store.get('calc.mem', 0);
    var coarse = matchMedia('(pointer: coarse)').matches;
    var sysKbd = !coarse;

    var tabsEl = h('div.subtabs', { role: 'tablist' });
    var panels = {};
    var order = [['calc', 'Calcul'], ['bases', 'Bases'], ['stats', 'Statistiques'], ['const', 'Constantes'], ['tools', 'Outils']];
    order.forEach(function (o, i) {
      panels[o[0]] = h('div.panel', { role: 'tabpanel', hidden: i !== 0 });
      tabsEl.appendChild(h('button.subtab' + (i === 0 ? '.active' : ''), { type: 'button', role: 'tab', 'data-p': o[0], 'aria-selected': String(i === 0), onclick: function () { show(o[0]); } }, o[1]));
    });
    function show(id) {
      ui.$$('.subtab', tabsEl).forEach(function (b) { var on = b.getAttribute('data-p') === id; b.classList.toggle('active', on); b.setAttribute('aria-selected', String(on)); });
      Object.keys(panels).forEach(function (k) { panels[k].hidden = k !== id; });
    }
    root.appendChild(h('div.wrap', h('div.view-head', h('h1', { text: 'Calculatrice professionnelle' }),
      h('p.sub', { text: 'Fonctions scientifiques, conversions d’unités intégrées (12 km → mi), bases, statistiques et constantes physiques.' })),
      tabsEl, panels.calc, panels.bases, panels.stats, panels.const, panels.tools));
    if (ui.buildCalcTools) ui.buildCalcTools(panels.tools);

    /* ------------------------------ CALCUL ------------------------------ */
    (function () {
      var inp = h('input#calc-in.calc-input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'ex. : 3*(4+5)   sin(30)   12 km → mi   x = 2^10', 'aria-label': 'Expression à calculer' });
      if (coarse) inp.setAttribute('inputmode', 'none');
      var out = h('div.calc-out', { 'aria-live': 'polite' }), alt = h('div.calc-alt');
      var angleBtn = h('button.pill', { type: 'button', title: 'Mode angulaire' });
      var kbdBtn = h('button.pill', { type: 'button', title: 'Clavier du téléphone / de l’ordinateur', 'aria-pressed': String(sysKbd) }, ui.icon('kbd', 16), ' clavier');
      var vars = h('div.chips.vars'), histEl = h('ul.history');
      var memBox = h('span.memv', { text: '' });

      function drawAngle() { angleBtn.textContent = { deg: 'DEG', rad: 'RAD', grad: 'GRAD' }[state.angle]; }
      function setKbd(on) { sysKbd = on; if (on) inp.removeAttribute('inputmode'); else inp.setAttribute('inputmode', 'none'); kbdBtn.setAttribute('aria-pressed', String(on)); if (on) inp.focus(); }
      angleBtn.addEventListener('click', function () { var a = ['deg', 'rad', 'grad']; state.angle = a[(a.indexOf(state.angle) + 1) % 3]; TS.settings.set('angle', state.angle); drawAngle(); preview(); });
      kbdBtn.addEventListener('click', function () { setKbd(!sysKbd); });

      function insert(text, back) {
        var s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, e = inp.selectionEnd == null ? s : inp.selectionEnd;
        inp.value = inp.value.slice(0, s) + text + inp.value.slice(e);
        var p = s + text.length - (back || 0); inp.setSelectionRange(p, p);
        if (sysKbd) inp.focus();
        preview();
      }
      function backspace() {
        var s = inp.selectionStart, e = inp.selectionEnd;
        if (s == null) { inp.value = inp.value.slice(0, -1); preview(); return; }
        if (s === e && s > 0) { inp.value = inp.value.slice(0, s - 1) + inp.value.slice(e); inp.setSelectionRange(s - 1, s - 1); }
        else inp.value = inp.value.slice(0, s) + inp.value.slice(e);
        if (sysKbd) inp.focus(); preview();
      }
      function altLine(v) {
        if (typeof v !== 'number' || !isFinite(v)) return '';
        var p = [];
        p.push('Sci. ' + TS.fmt.sci(v, 8, false)); p.push('Ing. ' + TS.fmt.sci(v, 8, true));
        if (Number.isInteger(v) && Math.abs(v) < 2 ** 53) p.push('Hex ' + (v < 0 ? '−' : '') + '0x' + Math.abs(v).toString(16).toUpperCase() + ' · Bin ' + (v < 0 ? '−' : '') + Math.abs(v).toString(2));
        return p.join('   ·   ');
      }
      function preview() {
        var src = inp.value.trim();
        if (!src) { out.textContent = '0'; out.className = 'calc-out muted'; alt.textContent = ''; return; }
        var r = TS.Calc.evaluate(src, { vars: Object.assign({}, state.vars), angle: state.angle });
        if (r.ok) { out.textContent = r.text; out.className = 'calc-out muted'; alt.textContent = r.kind === 'unit' ? r.detail : altLine(r.value); }
        else { out.textContent = '…'; out.className = 'calc-out muted'; alt.textContent = ''; }
      }
      function commit() {
        var src = inp.value.trim(); if (!src) return;
        var r = TS.Calc.evaluate(src, state);
        if (!r.ok) { out.textContent = r.error; out.className = 'calc-out error'; alt.textContent = ''; ui.toast(r.error); return; }
        out.textContent = r.text; out.className = 'calc-out'; alt.textContent = r.kind === 'unit' ? r.detail : altLine(r.value);
        hist.unshift({ e: src, r: r.text, v: r.value }); hist = hist.slice(0, 40); TS.store.set('calc.history', hist);
        drawHist(); drawVars();
        inp.value = ''; inp.dataset.last = r.text;
      }
      function drawVars() {
        ui.clear(vars);
        Object.keys(state.vars).filter(function (k) { return k !== 'ans'; }).forEach(function (k) {
          vars.appendChild(h('button.chip', { type: 'button', title: 'Insérer ' + k, onclick: function () { insert(k); } }, k + ' = ' + TS.fmt.number(state.vars[k], opts())));
        });
        vars.hidden = !vars.firstChild;
      }
      function drawHist() {
        ui.clear(histEl);
        if (!hist.length) histEl.appendChild(h('li.empty', { text: 'L’historique apparaîtra ici.' }));
        hist.forEach(function (it) {
          histEl.appendChild(h('li', h('button.hx', { type: 'button', title: 'Réutiliser l’expression', onclick: function () { inp.value = it.e; preview(); if (sysKbd) inp.focus(); } }, it.e),
            h('button.hr', { type: 'button', title: 'Insérer le résultat', onclick: function () { insert(typeof it.v === 'number' ? TS.fmt.raw(it.v, 15) : it.r); } }, '= ' + it.r)));
        });
      }
      function memOp(kind) {
        var cur = TS.Calc.evaluate(inp.value.trim() || 'ans', { vars: Object.assign({}, state.vars), angle: state.angle });
        if (kind === 'MC') mem = 0;
        else if (kind === 'MR') { insert(TS.fmt.raw(mem, 15)); return; }
        else if (!cur.ok) { ui.toast('Rien à mémoriser'); return; }
        else if (kind === 'M+') mem += cur.value; else mem -= cur.value;
        TS.store.set('calc.mem', mem); memBox.textContent = mem ? 'M = ' + TS.fmt.number(mem, opts()) : '';
      }
      function keyBtn(k, cls) {
        return h('button.key' + (k[2] ? '.' + k[2] : '') + (cls || ''), { type: 'button', onclick: function () {
          if (k[3] === 'clear') { inp.value = ''; preview(); if (sysKbd) inp.focus(); }
          else if (k[3] === 'back') backspace();
          else if (k[3] === 'eval') commit();
          else { var t = k[1]; var back = /\($/.test(t) && t.length > 1 ? 0 : 0; insert(t, back); }
        } }, k[0]);
      }
      var fnGrid = h('div.keys.fns'), padGrid = h('div.keys.pad');
      FN_KEYS.forEach(function (k) { fnGrid.appendChild(keyBtn([k[0], k[1], 'fn'])); });
      PAD_KEYS.forEach(function (k) { padGrid.appendChild(keyBtn(k)); });
      var memRow = h('div.memrow', ['MC', 'MR', 'M+', 'M−'].map(function (m) { return h('button.key.mem', { type: 'button', onclick: function () { memOp(m === 'M−' ? 'M-' : m); } }, m); }), memBox);
      memBox.textContent = mem ? 'M = ' + TS.fmt.number(mem, opts()) : '';
      var fnToggle = h('button.btn.ghost.fn-toggle', { type: 'button', 'aria-expanded': 'true', onclick: function () {
        var open = fnGrid.hidden; fnGrid.hidden = !open; fnToggle.setAttribute('aria-expanded', String(open)); fnToggle.textContent = open ? 'Masquer les fonctions' : 'Afficher les fonctions';
      } }, 'Masquer les fonctions');
      if (innerWidth < 720) { fnGrid.hidden = true; fnToggle.setAttribute('aria-expanded', 'false'); fnToggle.textContent = 'Afficher les fonctions'; }

      inp.addEventListener('input', preview);
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); commit(); }
        else if (e.key === 'Escape') { inp.value = ''; preview(); }
        else if (e.key === 'ArrowUp' && hist[0] && !inp.value) { inp.value = hist[0].e; preview(); e.preventDefault(); }
      });

      panels.calc.appendChild(h('div.calc-layout',
        h('div.calc-main',
          h('div.card.display', h('div.row-between', angleBtn, kbdBtn), inp, out, alt,
            h('div.row-between', h('button.btn.ghost.sm', { type: 'button', onclick: function () { var t = out.textContent; if (t && t !== '0' && t !== '…') ui.copy(t, 'Résultat copié'); } }, ui.icon('copy', 16), ' Copier'), memRow)),
          vars, fnToggle, fnGrid, padGrid),
        h('aside.card.hist', h('div.row-between', h('h2', { text: 'Historique' }), h('button.btn.ghost.sm', { type: 'button', onclick: function () { hist = []; TS.store.set('calc.history', hist); drawHist(); } }, ui.icon('trash', 16), ' Effacer')), histEl,
          h('details.help', h('summary', { text: 'Aide & exemples' }), h('ul', [
            '2(3+4)^2 → multiplication implicite', '200 + 10 % → 220', '5 km → mi, 72 °F → °C', 'x = 3 puis x^2 + ans', 'sin(30) en degrés (DEG), ncr(5;2), mean(2;4;9)',
            'pmt(0,05/12; 360; 200000) : mensualité de prêt', '0x1F + 0b101 : hexadécimal et binaire', 'Décimale : virgule ou point · arguments : « ; »'].map(function (t) { return h('li', { text: t }); }))))));
      drawAngle(); drawHist(); drawVars(); preview();
      ui.calcInsert = function (text) { show('calc'); insert(text); };
    })();

    /* ------------------------------- BASES ------------------------------- */
    (function () {
      var B = TS.Bases, bits = 32, val = 255n;
      var inp = h('input.num', { type: 'text', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Nombre à convertir', value: '255' });
      var baseSel = h('select', { 'aria-label': 'Base de saisie' }, [[10, 'Décimal (10)'], [16, 'Hexadécimal (16)'], [2, 'Binaire (2)'], [8, 'Octal (8)']].map(function (b) { return h('option', { value: b[0], text: b[1] }); }));
      var custom = h('input.num.sm', { type: 'number', min: 2, max: 36, value: 7, 'aria-label': 'Base personnalisée' });
      var widthSel = h('select', { 'aria-label': 'Largeur en bits' }, [8, 16, 32, 64].map(function (w) { return h('option', { value: w, text: w + ' bits', selected: w === 32 }); }));
      var tbl = h('div.btable'), grid = h('div.bitgrid'), msg = h('p.err', { hidden: true });
      var cur = 10;
      function draw() {
        ui.clear(tbl); ui.clear(grid); msg.hidden = true;
        var cb = Math.min(36, Math.max(2, parseInt(custom.value, 10) || 7));
        var rows = [['Binaire', B.group(B.toBase(val, 2), 4, ' ').replace(/^(0000 )+(?=\d)/, ''), 2], ['Octal', B.toBase(val, 8), 8], ['Décimal', TS.fmt.group(B.toBase(val, 10)), 10], ['Hexadécimal', B.toBase(val, 16).toUpperCase(), 16], ['Base ' + cb, B.toBase(val, cb).toUpperCase(), cb]];
        rows.forEach(function (r) {
          tbl.appendChild(h('div.brow', h('span.bl', { text: r[0] }), h('code', { text: r[1] }),
            h('button.mini', { type: 'button', 'aria-label': 'Copier ' + r[0], onclick: function () { ui.copy(r[1].replace(/[\s ]/g, ''), r[0] + ' copié'); } }, ui.icon('copy', 14))));
        });
        var inRange = B.inRange(val, bits);
        if (!inRange) { msg.textContent = 'Le nombre dépasse ' + bits + ' bits : la grille ci-dessous montre les ' + bits + ' bits de poids faible.'; msg.hidden = false; }
        var u = B.twos(val, bits), bin = B.toBase(u, 2); while (bin.length < bits) bin = '0' + bin;
        tbl.appendChild(h('div.brow', h('span.bl', { text: 'Complément à 2 (' + bits + ' bits)' }), h('code', { text: B.group(bin, 4, ' ').trim() })));
        var signed = u >= (1n << BigInt(bits - 1)) ? u - (1n << BigInt(bits)) : u;
        tbl.appendChild(h('div.brow', h('span.bl', { text: 'Signé / non signé' }), h('code', { text: TS.fmt.group(signed.toString()) + '  /  ' + TS.fmt.group(u.toString()) })));
        if (val >= 32n && val < 127n) tbl.appendChild(h('div.brow', h('span.bl', { text: 'Caractère ASCII' }), h('code', { text: String.fromCharCode(Number(val)) })));
        for (var i = bits - 1; i >= 0; i--) {
          (function (i) {
            var on = bin[bits - 1 - i] === '1';
            grid.appendChild(h('button.bit' + (on ? '.on' : '') + (i % 4 === 0 ? '.g' : ''), { type: 'button', 'aria-pressed': String(on), 'aria-label': 'Bit ' + i, onclick: function () { val = B.twos(val, bits) ^ (1n << BigInt(i)); inp.value = B.toBase(val, cur); draw(); } },
              h('small', { text: String(i) }), on ? '1' : '0'));
          })(i);
        }
      }
      function read() {
        try { val = B.parse(inp.value, cur); draw(); } catch (e) { msg.textContent = e.message; msg.hidden = false; }
      }
      inp.addEventListener('input', read);
      baseSel.addEventListener('change', function () { var old = val; cur = parseInt(baseSel.value, 10); inp.value = B.toBase(old, cur); read(); });
      widthSel.addEventListener('change', function () { bits = parseInt(widthSel.value, 10); draw(); });
      custom.addEventListener('input', draw);
      panels.bases.appendChild(h('div.card', h('div.form-row', h('label', 'Nombre', inp), h('label', 'Base de saisie', baseSel), h('label', 'Autre base (2–36)', custom), h('label', 'Largeur', widthSel)), msg, tbl,
        h('h2', { text: 'Bits (touchez pour inverser)' }), grid));
      draw();
    })();

    /* ---------------------------- STATISTIQUES ---------------------------- */
    (function () {
      var ta = h('textarea', { rows: 4, 'aria-label': 'Valeurs', placeholder: 'Valeurs séparées par des espaces, retours à la ligne ou « ; »\nex. : 12 15 9 22 18 15' });
      var tb = h('textarea', { rows: 3, 'aria-label': 'Valeurs y (optionnel)', placeholder: 'Optionnel — liste y de même longueur pour la régression linéaire' });
      var res = h('div.stats-out');
      ta.value = TS.store.get('stats.x', '12 15 9 22 18 15 11'); tb.value = TS.store.get('stats.y', '');
      function calc() {
        ui.clear(res); TS.store.set('stats.x', ta.value); TS.store.set('stats.y', tb.value);
        if (!ta.value.trim()) return;
        try {
          var x = TS.Stats.parseList(ta.value), d = TS.Stats.describe(x), f = function (v) { return isFinite(v) ? TS.fmt.number(v, opts()) : '—'; };
          var rows = [['Effectif n', d.n], ['Somme', d.sum], ['Moyenne', d.mean], ['Médiane', d.median], ['Mode', d.modes.length ? d.modes.map(f).join(', ') : 'aucun'], ['Minimum', d.min], ['Maximum', d.max], ['Étendue', d.range], ['Q1', d.q1], ['Q3', d.q3],
            ['Variance (population)', d.varP], ['Écart-type (population)', d.sdP], ['Variance (échantillon)', d.varS], ['Écart-type (échantillon)', d.sdS], ['Erreur standard', d.sem], ['Moyenne géométrique', d.geometric], ['Moyenne harmonique', d.harmonic], ['Moyenne quadratique', d.rms]];
          res.appendChild(h('table.eqt', rows.map(function (r) { return h('tr', h('td.l', { text: r[0] }), h('td.n', { text: typeof r[1] === 'string' ? r[1] : f(r[1]) })); })));
          if (tb.value.trim()) {
            var y = TS.Stats.parseList(tb.value);
            if (y.length !== x.length) throw new Error('Les listes x et y n’ont pas la même longueur (' + x.length + ' ≠ ' + y.length + ')');
            var lr = TS.Stats.linreg(x, y);
            res.appendChild(h('p.reg', 'Régression linéaire : y = ' + f(lr.a) + ' · x + ' + f(lr.b) + '   (r = ' + f(lr.r) + ', r² = ' + f(lr.r * lr.r) + ')'));
          }
        } catch (e) { res.appendChild(h('p.err', { text: e.message })); }
      }
      ta.addEventListener('input', calc); tb.addEventListener('input', calc);
      panels.stats.appendChild(h('div.card', h('label.lbl', 'Série x'), ta, h('label.lbl', 'Série y (facultatif)'), tb, res));
      calc();
    })();

    /* ---------------------------- CONSTANTES ---------------------------- */
    (function () {
      var q = h('input.search', { type: 'search', placeholder: 'Chercher une constante (vitesse, planck, avogadro…)', 'aria-label': 'Chercher une constante' });
      var grp = h('select', { 'aria-label': 'Groupe' }, [h('option', { value: '', text: 'Tous les groupes' })].concat(TS.Const.groups.map(function (g) { return h('option', { value: g, text: g }); })));
      var list = h('ul.consts');
      function draw() {
        ui.clear(list); var n = TS.u.norm(q.value);
        TS.Const.list.filter(function (c) { return (!grp.value || c.group === grp.value) && (!n || TS.u.norm(c.name + ' ' + c.id).indexOf(n) >= 0); }).forEach(function (c) {
          list.appendChild(h('li.const', h('div.cn', h('strong', { text: c.name }), c.exact ? h('span.tag', { text: 'exacte' }) : null, h('code', { text: c.id })),
            h('div.cv', h('span.v', { text: TS.fmt.number(c.value, { digits: 10, notation: 'auto' }) }), h('span.u', { text: ' ' + c.unit })),
            h('div.ca', h('button.btn.ghost.sm', { type: 'button', onclick: function () { ui.calcInsert(c.id); ui.toast(c.id + ' inséré'); } }, 'Insérer'),
              h('button.btn.ghost.sm', { type: 'button', onclick: function () { ui.copy(TS.fmt.raw(c.value, 15), 'Valeur copiée'); } }, 'Copier'))));
        });
        if (!list.firstChild) list.appendChild(h('li.empty', { text: 'Aucune constante.' }));
      }
      q.addEventListener('input', TS.u.debounce(draw, 80)); grp.addEventListener('change', draw);
      panels.const.appendChild(h('div.card', h('div.form-row', q, grp), list)); draw();
    })();
  });
})();
