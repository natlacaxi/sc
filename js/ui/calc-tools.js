/* Sous-onglet « Outils » : mini-calculateurs du quotidien (pourcentages, TVA, dates, prêt, vitesse, IMC, addition, trajet). */
(function () {
  'use strict';
  var TS = globalThis.TS, ui = TS.ui, h = ui.h;

  function num(s) { var x = TS.fmt.parse(String(s)); return isNaN(x) ? NaN : x; }
  function f(x, d) { if (x == null || !isFinite(x)) return '—'; return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: d == null ? 4 : d }).format(x); }
  function eur(x) { return isFinite(x) ? new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(x) : '—'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dstr(d) { return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function dparse(s) {
    var m = /^\s*(\d{1,2})[\/.\- ](\d{1,2})[\/.\- ](\d{4})\s*$/.exec(s); if (!m) return null;
    var d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])); return d.getUTCDate() === +m[1] && d.getUTCMonth() === +m[2] - 1 ? d : null;
  }
  function dfmt(d) { return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full', timeZone: 'UTC' }).format(d); }
  var today = (function () { var n = new Date(); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); })();

  /* fabrique une carte-outil : champs → lignes de résultat recalculées en direct */
  function tool(title, desc, fields, compute) {
    var out = h('div.t-out', { 'aria-live': 'polite' }), els = {};
    var form = h('div.t-fields', fields.map(function (fl) {
      var i = h('input', { type: 'text', inputmode: fl.date ? 'numeric' : 'decimal', autocomplete: 'off', spellcheck: 'false', value: fl.def == null ? '' : fl.def, placeholder: fl.ph || '', 'aria-label': fl.label });
      els[fl.id] = i; i.addEventListener('input', run);
      return h('label', h('span', { text: fl.label }), fl.suffix ? h('span.t-in', i, h('span.t-suf', { text: fl.suffix })) : i);
    }));
    function run() {
      var v = {}; fields.forEach(function (fl) { var raw = els[fl.id].value; v[fl.id] = fl.date ? dparse(raw) : (raw.trim() === '' ? NaN : num(raw)); v[fl.id + '_raw'] = raw; });
      var lines; try { lines = compute(v); } catch (e) { lines = null; }
      ui.clear(out);
      if (!lines) { out.appendChild(h('p.hint', { text: 'Renseignez les champs.' })); return; }
      lines.forEach(function (l) { out.appendChild(h('div.t-line' + (l[2] ? '.big' : ''), h('span', { text: l[0] }), h('b', { text: l[1] }))); });
    }
    run();
    return h('section.card.tool', h('h2', { text: title }), desc ? h('p.hint', { text: desc }) : null, form, out);
  }
  var ok = function () { for (var i = 0; i < arguments.length; i++) if (!isFinite(arguments[i])) return false; return true; };

  ui.buildCalcTools = function (panel) {
    var grid = h('div.tools-grid');
    panel.appendChild(h('p.hint', { text: 'Mini-calculateurs : tapez dans les champs, le résultat se met à jour tout de suite. Virgule ou point acceptés.' }));
    panel.appendChild(grid);

    grid.appendChild(tool('Pourcentages', 'X % de Y · part · variation', [
      { id: 'p', label: 'Pourcentage', def: '15', suffix: '%' }, { id: 'y', label: 'de la valeur', def: '240' }, { id: 'a', label: 'Valeur de départ', def: '80' }, { id: 'b', label: 'Valeur d’arrivée', def: '100' }
    ], function (v) {
      var l = [];
      if (ok(v.p, v.y)) l.push([f(v.p) + ' % de ' + f(v.y), f(v.p / 100 * v.y), true], ['Valeur + ' + f(v.p) + ' %', f(v.y * (1 + v.p / 100))], ['Valeur − ' + f(v.p) + ' %', f(v.y * (1 - v.p / 100))]);
      if (ok(v.a, v.b) && v.a !== 0) l.push(['Variation de ' + f(v.a) + ' à ' + f(v.b), (v.b >= v.a ? '+' : '') + f((v.b - v.a) / Math.abs(v.a) * 100) + ' %']);
      if (ok(v.y, v.p) && v.p !== 0) l.push([f(v.y) + ' représente ' + f(v.p) + ' % de', f(v.y / v.p * 100)]);
      return l.length ? l : null;
    }));

    grid.appendChild(tool('TVA / remise', 'Prix HT ↔ TTC, prix soldé', [
      { id: 'm', label: 'Montant', def: '100', suffix: '€' }, { id: 't', label: 'Taux de TVA', def: '20', suffix: '%' }, { id: 'r', label: 'Remise', def: '30', suffix: '%' }
    ], function (v) {
      if (!ok(v.m, v.t)) return null;
      var l = [['HT → TTC', eur(v.m * (1 + v.t / 100)) + ' €', true], ['TVA incluse (si HT)', eur(v.m * v.t / 100) + ' €'], ['TTC → HT', eur(v.m / (1 + v.t / 100)) + ' €']];
      if (ok(v.r)) l.push(['Après remise de ' + f(v.r) + ' %', eur(v.m * (1 - v.r / 100)) + ' €'], ['Économie', eur(v.m * v.r / 100) + ' €']);
      return l;
    }));

    grid.appendChild(tool('Dates', 'Écart entre deux dates · ajouter des jours (JJ/MM/AAAA)', [
      { id: 'd1', label: 'Date de début', def: dstr(today), date: true, ph: 'JJ/MM/AAAA' }, { id: 'd2', label: 'Date de fin', def: dstr(new Date(today.getTime() + 100 * 864e5)), date: true, ph: 'JJ/MM/AAAA' }, { id: 'n', label: 'Ajouter des jours à la date de début', def: '90' }
    ], function (v) {
      var l = [];
      if (v.d1 && v.d2) {
        var days = Math.round((v.d2 - v.d1) / 864e5), a = days < 0 ? v.d2 : v.d1, b = days < 0 ? v.d1 : v.d2, y = b.getUTCFullYear() - a.getUTCFullYear(), mo = b.getUTCMonth() - a.getUTCMonth(), dd = b.getUTCDate() - a.getUTCDate();
        if (dd < 0) { mo--; dd += new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)).getUTCDate(); } if (mo < 0) { y--; mo += 12; }
        var wk = 0, cur = new Date(a.getTime()); for (var i = 0; i < Math.abs(days) && i < 40000; i++) { var wd = cur.getUTCDay(); if (wd !== 0 && wd !== 6) wk++; cur = new Date(cur.getTime() + 864e5); }
        l.push(['Écart', f(Math.abs(days), 0) + ' jours', true], ['Soit', y + ' an(s), ' + mo + ' mois, ' + dd + ' jour(s)'], ['Semaines', f(Math.abs(days) / 7, 2)], ['Jours ouvrés (lun–ven)', String(wk)], ['Heures', f(Math.abs(days) * 24, 0)]);
      }
      if (v.d1 && ok(v.n)) l.push(['Début + ' + f(v.n, 0) + ' jours', dfmt(new Date(v.d1.getTime() + v.n * 864e5))]);
      return l.length ? l : null;
    }));

    grid.appendChild(tool('Prêt / mensualité', 'Remboursement à taux fixe', [
      { id: 'c', label: 'Capital emprunté', def: '200000', suffix: '€' }, { id: 'r', label: 'Taux annuel', def: '3,5', suffix: '%' }, { id: 'n', label: 'Durée', def: '20', suffix: 'ans' }
    ], function (v) {
      if (!ok(v.c, v.r, v.n) || v.n <= 0) return null;
      var k = v.n * 12, i = v.r / 1200, m = i === 0 ? v.c / k : v.c * i / (1 - Math.pow(1 + i, -k));
      return [['Mensualité', eur(m) + ' €', true], ['Coût total', eur(m * k) + ' €'], ['Intérêts', eur(m * k - v.c) + ' €'], ['Nombre de mensualités', String(k)]];
    }));

    grid.appendChild(tool('Vitesse · distance · temps', 'Laissez vide le champ à calculer', [
      { id: 'd', label: 'Distance', def: '', ph: 'calculée', suffix: 'km' }, { id: 'v', label: 'Vitesse', def: '90', suffix: 'km/h' }, { id: 't', label: 'Durée', def: '2,5', suffix: 'h' }
    ], function (v) {
      var l = [];
      if (!ok(v.d) && ok(v.v, v.t)) l.push(['Distance', f(v.v * v.t) + ' km', true]);
      else if (!ok(v.v) && ok(v.d, v.t) && v.t) l.push(['Vitesse', f(v.d / v.t) + ' km/h', true], ['Soit', f(v.d / v.t / 3.6) + ' m/s · ' + f(v.d / v.t / 1.609344) + ' mph']);
      else if (!ok(v.t) && ok(v.d, v.v) && v.v) { var hh = v.d / v.v; l.push(['Durée', Math.floor(hh) + ' h ' + pad(Math.round((hh % 1) * 60)) + ' min', true], ['En heures', f(hh, 3)]); }
      else if (ok(v.d, v.v, v.t)) l.push(['Distance', f(v.v * v.t) + ' km', true]);
      if (ok(v.d, v.t) && v.d > 0) l.push(['Allure', Math.floor(v.t * 60 / v.d) + ':' + pad(Math.round(((v.t * 60 / v.d) % 1) * 60)) + ' min/km']);
      return l.length ? l : null;
    }));

    grid.appendChild(tool('Indice de masse corporelle', 'IMC = poids ÷ taille²', [
      { id: 'w', label: 'Poids', def: '70', suffix: 'kg' }, { id: 'h', label: 'Taille', def: '175', suffix: 'cm' }
    ], function (v) {
      if (!ok(v.w, v.h) || v.h <= 0) return null;
      var b = v.w / Math.pow(v.h / 100, 2), c = b < 16.5 ? 'dénutrition' : b < 18.5 ? 'maigreur' : b < 25 ? 'corpulence normale' : b < 30 ? 'surpoids' : b < 35 ? 'obésité modérée' : b < 40 ? 'obésité sévère' : 'obésité morbide';
      return [['IMC', f(b, 1), true], ['Catégorie (OMS)', c], ['Poids « normal » pour cette taille', f(18.5 * Math.pow(v.h / 100, 2), 1) + ' – ' + f(25 * Math.pow(v.h / 100, 2), 1) + ' kg']];
    }));

    grid.appendChild(tool('Addition au restaurant', 'Pourboire et partage', [
      { id: 'a', label: 'Addition', def: '84,50', suffix: '€' }, { id: 'p', label: 'Pourboire', def: '10', suffix: '%' }, { id: 'n', label: 'Nombre de personnes', def: '4' }
    ], function (v) {
      if (!ok(v.a, v.p, v.n) || v.n < 1) return null;
      var t = v.a * (1 + v.p / 100); return [['Total avec pourboire', eur(t) + ' €', true], ['Par personne', eur(t / v.n) + ' €'], ['Pourboire', eur(v.a * v.p / 100) + ' €']];
    }));

    grid.appendChild(tool('Coût d’un trajet', 'Carburant et émissions', [
      { id: 'd', label: 'Distance', def: '450', suffix: 'km' }, { id: 'c', label: 'Consommation', def: '6,2', suffix: 'L/100 km' }, { id: 'p', label: 'Prix du carburant', def: '1,85', suffix: '€/L' }
    ], function (v) {
      if (!ok(v.d, v.c, v.p)) return null;
      var L = v.d * v.c / 100; return [['Coût du trajet', eur(L * v.p) + ' €', true], ['Carburant', f(L, 2) + ' L'], ['Équivalent', f(235.215 / v.c, 1) + ' mpg (US) · ' + f(282.481 / v.c, 1) + ' mpg (UK)'], ['CO₂ (≈ 2,3 kg/L d’essence)', f(L * 2.31, 1) + ' kg']];
    }));
  };
})();
