/* Thème clair / sombre / auto. */
(function () {
  'use strict';
  var TS = globalThis.TS, ui = TS.ui;
  function effective(mode) {
    if (mode === 'light' || mode === 'dark') return mode;
    return globalThis.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  ui.applyTheme = function () {
    var mode = TS.settings.get('theme'), eff = effective(mode);
    document.documentElement.setAttribute('data-theme', eff);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', eff === 'light' ? '#f2f2f7' : '#000000');
  };
  ui.cycleTheme = function () {
    var order = ['auto', 'dark', 'light'], cur = TS.settings.get('theme');
    var next = order[(order.indexOf(cur) + 1) % order.length];
    TS.settings.set('theme', next); ui.applyTheme();
    ui.toast('Thème : ' + { auto: 'automatique', dark: 'sombre', light: 'clair' }[next]);
  };
  if (globalThis.matchMedia) {
    var mq = matchMedia('(prefers-color-scheme: light)');
    var cb = function () { if (TS.settings.get('theme') === 'auto') ui.applyTheme(); };
    if (mq.addEventListener) mq.addEventListener('change', cb); else if (mq.addListener) mq.addListener(cb);
  }
})();
