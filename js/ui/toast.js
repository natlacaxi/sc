/* Petit message temporaire (toast), annoncé aux lecteurs d'écran. */
(function () {
  'use strict';
  var ui = globalThis.TS.ui, timer;
  ui.toast = function (msg, ms) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { el.classList.remove('show'); }, ms || 2200);
  };
  ui.copy = function (text, label) {
    globalThis.TS.u.copy(text).then(function (ok) {
      ui.toast(ok === false ? 'Copie impossible sur ce navigateur' : (label || 'Copié') + ' ✓');
    });
  };
})();
