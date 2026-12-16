/* Démarrage de l'application. */
(function () {
  'use strict';
  var TS = globalThis.TS, ui = TS.ui;

  function boot() {
    ui.applyTheme();
    ui.enhanceControls();
    ui.buildNav();
    ui.$('#btn-theme').addEventListener('click', ui.cycleTheme);
    ui.initPwa();
    ui.$('#btn-cmd').addEventListener('click', function () { ui.palette.open(); });
    var ph = ui.parseHash();
    ui.go(ph.id || TS.store.get('lastView', 'convertir'), ph.params);
    window.addEventListener('hashchange', function () { var v = ui.currentView(); if (v) TS.store.set('lastView', v); });
    document.addEventListener('keydown', function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || '');
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (!typing && (e.key === '/' || e.key === ':'))) {
        e.preventDefault(); ui.palette.open();
        return;
      }
      if (e.altKey && /^[1-5]$/.test(e.key)) { e.preventDefault(); ui.go(ui.views[parseInt(e.key, 10) - 1].id); }
    });
    var splash = document.getElementById('splash'); if (splash) splash.remove();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
