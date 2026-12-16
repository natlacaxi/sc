/* Écran « À propos » : présentation, réglages, installation. */
(function () {
  'use strict';
  var TS = globalThis.TS, U = TS.Units, ui = TS.ui, h = ui.h;

  ui.register('apropos', function (root) {
    var S = U.stats();
    function sel(key, items, cb) {
      var s = h('select', { 'aria-label': key }, items.map(function (i) { return h('option', { value: i[0], text: i[1], selected: String(TS.settings.get(key)) === String(i[0]) }); }));
      s.addEventListener('change', function () { TS.settings.set(key, isNaN(s.value) || s.value === '' ? s.value : (key === 'digits' ? parseInt(s.value, 10) : s.value)); if (cb) cb(); ui.toast('Réglage enregistré'); });
      return s;
    }
    function digitsRow() {
      var lab = h('span.hint', { text: String(TS.settings.get('digits')) });
      var r = h('input', { type: 'range', min: 4, max: 15, step: 1, value: TS.settings.get('digits'), 'aria-label': 'Chiffres significatifs' });
      r.addEventListener('input', function () { TS.settings.set('digits', parseInt(r.value, 10)); lab.textContent = r.value; });
      return h('label', h('span.row-between', 'Chiffres significatifs', lab), r);
    }
    var installBox = h('div.card.install', h('h2', { text: 'Installer l’application' }),
      h('p', { text: 'TalcoScientis fonctionne comme une vraie application : icône sur l’écran d’accueil, plein écran, et utilisation hors connexion.' }),
      h('button.btn.primary', { type: 'button', onclick: function () { ui.install(); } }, ui.icon('download', 18), ' Installer TalcoScientis'),
      h('p.hint#offline-status', { text: '' }));

    var tools = [['tools/c/tsconv.c', 'C — convertisseur en ligne de commande'], ['tools/python/tsconv.py', 'Python — convertisseur et recherche'], ['tools/kotlin/TsConv.kt', 'Kotlin — convertisseur (JVM / Android)'], ['tools/python/build_precache.py', 'Python — génération du cache hors ligne'], ['tools/data/units.tsv', 'Données — table des unités (TSV)']];

    root.appendChild(h('div.wrap',
      h('div.hero', h('img', { src: 'favicon.svg', width: 88, height: 88, alt: '' }), h('div', h('h1', { text: 'TalcoScientis' }), h('p.sub', { text: 'Convertisseur d’unités universel, calculatrice professionnelle et tableau périodique interactif.' }))),
      h('div.stats', [[TS.fmt.number(S.total, { digits: 12, notation: 'fixed' }).replace(/,.*$/, ''), 'unités valides'], [TS.fmt.number(S.pairs, { digits: 3, notation: 'sci' }), 'paires convertibles'], [String(S.quantities), 'grandeurs'], ['118', 'éléments']].map(function (s) { return h('div.stat', h('b', { text: s[0] }), h('span', { text: s[1] })); })),
      h('div.cols',
        h('section.card', h('h2', { text: 'Réglages' }),
          h('div.form-col',
            h('label', 'Thème', sel('theme', [['auto', 'Automatique'], ['dark', 'Sombre'], ['light', 'Clair']], ui.applyTheme)),
            digitsRow(),
            h('label', 'Notation des nombres', sel('notation', [['auto', 'Automatique'], ['sci', 'Scientifique'], ['eng', 'Ingénieur'], ['fixed', 'Décimale']])),
            h('label', 'Angles (calculatrice)', sel('angle', [['deg', 'Degrés'], ['rad', 'Radians'], ['grad', 'Grades']])),
            h('button.btn.ghost', { type: 'button', onclick: function () { if (confirm('Effacer l’historique, les récents et les réglages ?')) { ['settings', 'convert', 'recents', 'pairs', 'calc.history', 'calc.mem', 'pt', 'stats.x', 'stats.y', 'explore.q'].forEach(TS.store.remove); ui.toast('Données locales effacées'); setTimeout(function () { location.reload(); }, 600); } } }, 'Effacer mes données locales'))),
        installBox),
      h('section.card', h('h2', { text: 'Comment ça marche' }), h('ul.feat', [
        'Chaque unité a une dimension (longueur, masse, temps…) : on peut convertir entre toutes les unités de même dimension.',
        'Les préfixes SI (de quecto à quetta) et binaires (kibi à yobi) s’appliquent automatiquement aux unités qui les acceptent.',
        'Les unités composées (km/h, N·m, kg/m³, kW·h…) se saisissent librement : tapez « km/h » dans la recherche d’unité.',
        'Les échelles non proportionnelles (°C, °F, dB, pH, magnitude, L/100 km…) sont gérées correctement.',
        'Tout est calculé dans votre navigateur : aucune donnée n’est envoyée, et l’application fonctionne hors connexion.'].map(function (t) { return h('li', { text: t }); }))),
      h('section.card', h('h2', { text: 'Précision' }), h('p', { text: 'Les calculs utilisent des nombres à virgule flottante double précision (≈ 15–16 chiffres significatifs). Les facteurs des unités exactes (pouce, livre, calorie thermochimique…) sont définis exactement ; les unités historiques ou régionales sont des valeurs usuelles. Les propriétés des éléments sont des valeurs de référence arrondies : vérifiez-les avant tout usage critique.' })),
      h('section.card', h('h2', { text: 'Code source & outils' }), h('p', { text: 'Le site est écrit en HTML, CSS et JavaScript (en nombreux petits fichiers). Des outils complémentaires en C, Python et Kotlin partagent la même table d’unités :' }),
        h('ul.feat', tools.map(function (t) { return h('li', h('a', { href: t[0], text: t[0] }), ' — ' + t[1]); }))),
      h('p.hint.center', { text: 'TalcoScientis v' + TS.version + ' · commandes : touche « / » ou Ctrl/Cmd+K · Alt+1 à Alt+5 pour changer d’écran' })));

    function status() { var el = ui.$('#offline-status', root); if (el) el.textContent = navigator.onLine ? 'Connecté. Une fois chargée, l’application fonctionne aussi hors ligne.' : 'Vous êtes hors ligne : l’application continue de fonctionner.'; }
    window.addEventListener('online', status); window.addEventListener('offline', status); status();
  });
})();
