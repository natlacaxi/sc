/* Sélecteur d'unité (boîte de dialogue) : liste par grandeur, recherche, préfixes, expressions saisies. */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, ui = TS.ui, h = ui.h;

  function short(s, n) { s = s || ''; return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  /**
   * ui.pickUnit({ qid, dimKey, current, title }) → Promise<id | null>
   */
  ui.pickUnit = function (opts) {
    return new Promise(function (resolve) {
      var dlg = document.getElementById('picker'), done = false;
      var q = U.quantities[opts.qid], dimKey = opts.dimKey || (q && q.dimKey);
      var state = { query: '', all: false, open: null };
      var siblings = q ? U.sameDim(q.id) : [];

      var input = h('input.search', { type: 'search', placeholder: 'Nom, symbole ou expression (km/h, kg·m²/s²)…', 'aria-label': 'Rechercher une unité', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
      var list = h('div.plist', { role: 'listbox' });
      var info = h('p.hint');
      var allBox = h('input', { type: 'checkbox', id: 'pk-all' });
      var allLabel = h('label.check', { for: 'pk-all' }, allBox, ' Toutes les grandeurs de même dimension');
      allLabel.hidden = siblings.length < 2;

      function finish(val) {
        if (done) return; done = true;
        if (dlg.open) dlg.close();
        resolve(val);
      }

      function ids() {
        if (state.query.trim()) {
          return U.search(state.query, { qid: state.all ? null : opts.qid, dimKey: dimKey, limit: 60 })
            .map(function (r) { return r.id; });
        }
        if (state.all && siblings.length > 1) {
          var out = [], seen = {};
          siblings.forEach(function (s) { U.list(s.id).forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(id); } }); });
          return out;
        }
        return U.list(opts.qid);
      }

      function row(id) {
        var u = U.get(id), d = u.desc || (u.parent && u.parent.desc) || '';
        var selected = id === opts.current;
        var main = h('button.prow' + (selected ? '.sel' : ''), { type: 'button', role: 'option', 'aria-selected': selected ? 'true' : 'false', onclick: function () { finish(id); } },
          h('span.psym', { text: u.symbol }),
          h('span.pname', { text: u.name }),
          h('span.pdesc', { text: u.composite ? 'composée · ' + U.siSymbol(u.dim) : short(d, 80) }));
        var base = u.parent || u;
        var canPref = !u.prefix && !u.composite && (u.prefixable || u.binary) && u.linear;
        if (!canPref) return h('div.pitem', main);
        var chips = h('div.chips', { hidden: true });
        var btn = h('button.mini', { type: 'button', 'aria-expanded': 'false', title: 'Préfixes SI et binaires', onclick: function () {
          var open = chips.hidden; chips.hidden = !open; btn.setAttribute('aria-expanded', String(open));
          if (open && !chips.firstChild) {
            var list2 = (u.prefixable ? TS.Prefix.SI : []).concat(u.binary ? TS.Prefix.BIN : []);
            list2.forEach(function (p) {
              chips.appendChild(h('button.chip', { type: 'button', title: p.name + ' (' + (p.kind === 'si' ? '10' + TS.u.sup(p.exp) : '2' + TS.u.sup(p.exp)) + ')', onclick: function () { finish(p.id + ':' + base.id); } }, p.id));
            });
          }
        } }, 'préfixes ▾');
        return h('div.pitem', h('div.prow-wrap', main, btn), chips);
      }

      function render() {
        var items = ids(), frag = document.createDocumentFragment(), typed = null;
        ui.clear(list);
        items.forEach(function (id) { try { frag.appendChild(row(id)); } catch (e) { /* ignore */ } });
        list.appendChild(frag);
        if (!items.length) list.appendChild(h('p.empty', { text: 'Aucune unité ne correspond. Essayez un autre nom, un symbole ou une expression comme km/h.' }));
        info.textContent = items.length + ' unité' + (items.length > 1 ? 's' : '') + (state.query ? ' trouvée' + (items.length > 1 ? 's' : '') : '') +
          ' · préfixes ▾ pour milli-, kilo-, kibi-…';
      }

      input.addEventListener('input', TS.u.debounce(function () { state.query = input.value; render(); }, 80));
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          var first = ids()[0]; if (first) { e.preventDefault(); finish(first); }
        }
      });
      allBox.addEventListener('change', function () { state.all = allBox.checked; render(); });

      ui.clear(dlg);
      dlg.appendChild(h('form.dlg', { method: 'dialog', onsubmit: function (e) { e.preventDefault(); } },
        h('header.dlg-head', h('h2', { text: opts.title || 'Choisir une unité' }),
          h('button.icon-btn', { type: 'button', 'aria-label': 'Fermer', onclick: function () { finish(null); } }, ui.icon('close'))),
        h('div.dlg-tools', input, allLabel, info),
        list));
      dlg.addEventListener('close', function onc() { dlg.removeEventListener('close', onc); finish(null); });
      dlg.addEventListener('click', function onb(e) { if (e.target === dlg) { dlg.removeEventListener('click', onb); finish(null); } });
      render();
      dlg.showModal();
      if (!matchMedia('(pointer: coarse)').matches) input.focus();
      var sel = list.querySelector('.sel'); if (sel) sel.scrollIntoView({ block: 'center' });
    });
  };
})();
