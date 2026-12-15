/* TalcoScientis — espace de noms global. Chargé en premier. */
(function (g) {
  'use strict';
  var TS = g.TS = g.TS || {};
  TS.name = 'TalcoScientis';
  TS.version = '1.0.0';
  TS.ready = [];            // callbacks exécutés au démarrage (UI)
  TS.onReady = function (fn) { TS.ready.push(fn); };
})(typeof globalThis !== 'undefined' ? globalThis : window);
